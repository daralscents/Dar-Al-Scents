'use strict';
// Shopify-update: verwerkt een export-bestand (zie scripts/shopify-bundle.js) in de bestaande administratie.
// - Voegt nieuwe producten/varianten toe, werkt verkoopprijs en inkoopprijs (Syncee-kostprijs) bij.
// - Voegt nieuwe bestellingen toe (idempotent via extern ordernummer "Shopify #1234"), levert uit en
//   registreert de betaling. Dropshipping: ontbrekende voorraad wordt bij uitlevering automatisch
//   tegen inkoopprijs ingeboekt, zodat de kostprijs klopt en de voorraad op 0 eindigt.
// - Latere terugbetalingen en annuleringen worden verwerkt waar dat eenduidig kan; de rest komt als
//   waarschuwing in het rapport om handmatig te controleren.
// Eigen invoer in het dashboard (uitgaven, notities, handmatige verkopen) wordt nooit gewijzigd.
const crypto = require('node:crypto');
const C = require('./common');
const catalog = require('./catalog');
const inv = require('./inventory');
const S = require('./sales');
const pay = require('./payments');
const M = require('../money');

const FORMAT = 'dar-al-scents-shopify-bundle';
const SUPPLIER_BY_TAG = { LUAR: 'Luxus Aroma (via Syncee)', OIFRA: 'Syncee-leverancier OIFRA', DRIP: 'Syncee-leverancier DRIP', NRP: 'Syncee-leverancier NRP' };
const GATEWAYS = { 'Mollie - iDeal': 'iDEAL', shopify_payments: 'Shopify Payments', manual: 'Handmatig (Shopify)', paypal: 'PayPal' };
const EU = new Set('AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK'.split(' '));

class Rollback extends Error {}

function parseBundle(text) {
  let b;
  try { b = JSON.parse(String(text).replace(/^﻿/, '')); } catch { throw new M.ValidationError('Dit is geen geldig Shopify-updatebestand (geen JSON).'); }
  if (!b || b.format !== FORMAT || !Array.isArray(b.products) || !Array.isArray(b.orders)) throw new M.ValidationError('Dit is geen Shopify-updatebestand van Dar Al Scents.');
  return b;
}

function createSync(db, filename, buffer, user) {
  const text = buffer.toString('utf8');
  const b = parseBundle(text);
  const sha = crypto.createHash('sha256').update(buffer).digest('hex');
  const done = db.get("SELECT id FROM shopify_syncs WHERE sha256 = ? AND status = 'done'", [sha]);
  if (done) throw new M.ValidationError(`Dit bestand is al verwerkt (update #${done.id}).`);
  return db.insert('INSERT INTO shopify_syncs(filename, sha256, exported_at, content, user_id) VALUES (?, ?, ?, ?, ?)', [String(filename || 'shopify.json').slice(0, 200), sha, b.exportedAt || null, text, user?.id || null]);
}
function getSync(db, id) {
  const s = db.get('SELECT * FROM shopify_syncs WHERE id = ?', [id]);
  if (s) s.reportObj = s.report ? JSON.parse(s.report) : null;
  return s;
}

const cents = v => (v == null || v === '' ? null : Math.round(Number(v) * 100));
const eur = c => M.centsToInput(c);
const amsterdam = iso => M.todayIso(new Date(iso));
const ml = t => { const m = /(\d+)\s*ml/i.exec(t || ''); return m ? m[1] : ''; };
const vname = t => (t === 'Default Title' ? 'Standaard' : String(t || '').replace(/^Frasco Original /, ''));

function supplierFor(db, tags, cache) {
  const tag = (tags || []).find(t => SUPPLIER_BY_TAG[t]) || ((tags || []).find(t => String(t).startsWith('FBS')) ? 'FBS' : null);
  const name = tag === 'FBS' ? 'Syncee-leverancier FBS' : SUPPLIER_BY_TAG[tag] || 'Onbekende leverancier (Syncee)';
  if (cache[name]) return cache[name];
  const cur = db.get('SELECT id FROM suppliers WHERE name = ?', [name]);
  cache[name] = cur ? cur.id : catalog.saveSupplier(db, { name, notes: 'Aangemaakt door Shopify-update.' }, cache.user);
  return cache[name];
}

// Zoek de dashboardvariant bij een Shopify-variant: eerst op Shopify-ID, dan op SKU (alleen als die SKU
// niet ook bij een actief Shopify-product hoort: Shopify bevat oude gearchiveerde dubbelingen met dezelfde SKU).
function findVariant(db, v, { skuAllowed = true } = {}) {
  return db.get('SELECT * FROM variants WHERE shopify_variant_id = ?', [String(v.id)])
    || (v.sku && skuAllowed ? db.get('SELECT * FROM variants WHERE sku = ? COLLATE NOCASE AND shopify_variant_id IS NULL', [String(v.sku).trim()]) : null)
    || db.get('SELECT * FROM variants WHERE sku = ? AND shopify_variant_id IS NULL', [`SHOP-${v.id}`]);
}

// Kern: past de bundel toe; met dryRun wordt alles in een transactie uitgevoerd en teruggedraaid (preview).
function apply(db, bundle, user, { dryRun = false } = {}) {
  const r = { productsNew: 0, variantsNew: 0, pricesChanged: 0, costsChanged: 0, archived: 0, ordersNew: 0, ordersFulfilled: 0, ordersCancelled: 0, refunds: 0, stockBooked: 0, skippedTest: 0, warnings: [], orders: [] };
  const run = () => {
    const cache = { user };
    const L = (t, n) => C.lookupId(db, t, n, { create: true });

    // 1. Producten (actieve eerst, zodat zij de SKU-koppeling krijgen)
    const activeSkus = new Set(bundle.products.filter(p => p.status === 'ACTIVE').flatMap(p => (p.variants || []).map(v => String(v.sku || '').trim().toLowerCase())).filter(Boolean));
    const products = [...bundle.products].sort((a, b) => (a.status === 'ACTIVE' ? 0 : 1) - (b.status === 'ACTIVE' ? 0 : 1));
    for (const p of products) {
      const vars = p.variants || [];
      const found = vars.map(v => ({ v, row: findVariant(db, v, { skuAllowed: p.status === 'ACTIVE' || !activeSkus.has(String(v.sku || '').trim().toLowerCase()) }) }));
      const known = found.filter(x => x.row);
      let productId = known[0]?.row.product_id;
      const missing = p.status === 'ACTIVE' ? found.filter(x => !x.row) : []; // geen nieuwe varianten bij gearchiveerde/concept-producten
      if (!productId && p.status !== 'ACTIVE') continue; // gearchiveerd/concept en nooit gekend: niet importeren
      const cat = p.type === 'Giftset' ? L('product_category', 'Giftsets') : p.type === 'Bezorggarantie' ? L('product_category', 'Overig') : L('product_category', 'Parfumflessen');
      const newRows = missing.map(({ v }) => {
        let sku = String(v.sku || '').trim() || `SHOP-${v.id}`;
        if (db.get('SELECT 1 FROM variants WHERE sku = ? COLLATE NOCASE', [sku])) sku = `${sku}-${String(v.id).slice(-5)}`;
        return { v, row: { sku, name: vname(v.title), size_ml: ml(v.title) || ml(p.title), price_incl: eur(cents(v.price)), vat: '21', min_stock: '0' } };
      });
      if (newRows.length) {
        if (productId) catalog.saveProduct(db, { ...productInput(db, productId), variants: newRows.map(x => x.row) }, user, productId);
        else { productId = catalog.saveProduct(db, { name: p.title, category_id: cat, brand: p.vendor, description: 'Toegevoegd door Shopify-update.', variants: newRows.map(x => x.row) }, user); r.productsNew++; }
        r.variantsNew += newRows.length;
        for (const x of newRows) {
          const vr = db.get('SELECT * FROM variants WHERE sku = ?', [x.row.sku]);
          db.run('UPDATE variants SET shopify_variant_id = ? WHERE id = ?', [String(x.v.id), vr.id]);
          known.push({ v: x.v, row: vr });
        }
      }
      for (const { v, row } of known) {
        if (!row.shopify_variant_id) db.run('UPDATE variants SET shopify_variant_id = ? WHERE id = ?', [String(v.id), row.id]);
        const price = cents(v.price);
        if (price != null && price !== row.price_incl_cents) { catalog.updatePrices(db, [{ variant_id: row.id, price_incl: eur(price) }], user); r.pricesChanged++; }
        const cost = cents(v.cost);
        if (cost != null) {
          const sid = supplierFor(db, p.tags, cache);
          const cur = db.get('SELECT price_cents FROM supplier_items WHERE supplier_id = ? AND variant_id = ?', [sid, row.id]);
          if (!cur || cur.price_cents !== cost) {
            catalog.saveSupplierItem(db, { supplier_id: sid, variant_id: row.id, price: eur(cost), currency: 'EUR', preferred: '1', quote_date: (bundle.exportedAt || '').slice(0, 10) || M.todayIso(), notes: 'Kostprijs per artikel uit Shopify' }, user);
            if (cur) r.costsChanged++;
          }
        }
      }
      const prod = db.get('SELECT status FROM products WHERE id = ?', [productId]);
      const want = p.status === 'ACTIVE' ? 'active' : 'archived';
      if (prod && prod.status !== want) { catalog.setProductStatus(db, productId, want, user); if (want === 'archived') r.archived++; }
    }

    // 2. Bestellingen (oudste eerst)
    const orders = [...bundle.orders].sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    for (const o of orders) {
      if (o.test) { r.skippedTest++; continue; }
      const ref = `Shopify ${o.name}`;
      const sale = db.get('SELECT * FROM sales WHERE external_ref = ?', [ref]);
      if (!sale) createOrder(db, o, ref, user, r, L);
      else updateOrder(db, o, sale, user, r);
    }
  };
  try {
    db.tx(() => { run(); if (dryRun) throw new Rollback(); });
  } catch (e) { if (!(e instanceof Rollback)) throw e; }
  return r;
}

function productInput(db, id) {
  const p = db.get('SELECT * FROM products WHERE id = ?', [id]);
  return { name: p.name, category_id: p.category_id, brand: p.brand, description: p.description };
}

function lineVariant(db, l, user, r) {
  if (l.variantId) { const v = db.get('SELECT id FROM variants WHERE shopify_variant_id = ?', [String(l.variantId)]); if (v) return v.id; }
  if (l.sku) { const v = db.get('SELECT id FROM variants WHERE sku = ? COLLATE NOCASE', [String(l.sku).trim()]); if (v) return v.id; }
  // Product bestaat niet (meer) in Shopify: als gearchiveerd product vastleggen, inkoopprijs onbekend.
  const sku = `GONE-${String(l.sku || l.id).trim()}`;
  const ex = db.get('SELECT id FROM variants WHERE sku = ?', [sku]);
  if (ex) return ex.id;
  const name = String(l.name || 'Onbekend product').replace(/\s+-\s+\d+ml$/i, '');
  const pid = catalog.saveProduct(db, { name: `${name} (verwijderd uit Shopify)`, category_id: C.lookupId(db, 'product_category', 'Parfumflessen'), description: 'Verkocht product dat niet meer in Shopify staat. Inkoopprijs onbekend.', variants: [{ sku, name: ml(name) ? `${ml(name)} ml` : 'Standaard', size_ml: ml(name), price_incl: eur(cents(l.unitPrice)), vat: '21', min_stock: '0' }] }, user);
  catalog.setProductStatus(db, pid, 'archived', user);
  r.warnings.push(`${name}: product staat niet meer in Shopify; inkoopprijs onbekend (kostprijs € 0). Vul de inkoopprijs aan via een voorraadcorrectie als je die weet.`);
  return db.get('SELECT id FROM variants WHERE sku = ?', [sku]).id;
}

// Dropshipping: zorg dat er genoeg voorraad is om uit te leveren, tegen de (voorkeurs)inkoopprijs.
function ensureStock(db, saleId, date, user, r, orderName) {
  for (const l of db.all('SELECT variant_id, SUM(qty) AS qty FROM sale_lines WHERE sale_id = ? GROUP BY variant_id', [saleId])) {
    const have = inv.stockOf(db, l.variant_id).qty;
    const need = l.qty - have;
    if (need <= 0) continue;
    const cost = catalog.preferredPrice(db, l.variant_id);
    const unit = cost?.price_cents ?? 0;
    if (cost == null) r.warnings.push(`${orderName}: geen inkoopprijs bekend voor ${db.get('SELECT sku FROM variants WHERE id = ?', [l.variant_id]).sku}; kostprijs € 0 geboekt.`);
    const input = { variant_id: l.variant_id, qty: String(need), unit_cost: eur(unit), date, reason: `Dropshipping: ingekocht voor ${orderName}`, idem: `shopify-stock-${orderName}-${l.variant_id}` };
    if (db.get("SELECT 1 FROM stock_movements WHERE variant_id = ? AND type = 'opening'", [l.variant_id])) inv.recordManual(db, { ...input, type: 'correction' }, user);
    else inv.recordOpening(db, input, user);
    r.stockBooked += need;
  }
}

function successful(o, kind) { return (o.transactions || []).filter(t => t.kind === kind && t.status === 'SUCCESS'); }

function createOrder(db, o, ref, user, r, L) {
  const cancelLines = new Set((o.refunds || []).flatMap(f => (f.lines || []).filter(x => x.restockType === 'CANCEL').map(x => String(x.lineItemId))));
  const lines = (o.lines || []).filter(l => !cancelLines.has(String(l.id)) && l.qty > 0);
  const paidIn = successful(o, 'SALE').concat(successful(o, 'CAPTURE')).reduce((a, t) => a + cents(t.amount), 0);
  const refunded = successful(o, 'REFUND').reduce((a, t) => a + cents(t.amount), 0);
  const fullyRefunded = paidIn > 0 && refunded >= paidIn;
  const cancelled = !!o.cancelledAt || (!o.fulfilledAt && fullyRefunded) || !lines.length;
  const ship = cents(o.shipping) || 0;
  const lineSum = (o.lines || []).reduce((a, l) => a + cents(l.unitPrice) * l.qty, 0);
  const disc = Math.max(0, lineSum + ship - cents(o.total));
  const custRef = o.customerId ? `Shopify-klant ${String(o.customerId).slice(-6)}` : '';
  const isNew = custRef ? !db.get('SELECT 1 FROM sales WHERE customer_ref = ?', [custRef]) : null;
  const input = {
    sale_date: amsterdam(o.createdAt), external_ref: ref,
    channel_id: L('sales_channel', o.source === 'shopify_draft_order' || o.source === 'draft' ? 'Handmatige order (Shopify)' : 'Webshop'),
    payment_method_id: L('payment_method', GATEWAYS[o.gateway] || 'Betaalprovider'),
    customer_ref: custRef, new_customer: isNew == null ? '' : isNew ? '1' : '0',
    marketing_source: (o.discountCodes || []).length ? `Kortingscode ${o.discountCodes.join(', ')}` : '',
    shipping: ship ? eur(ship) : '', shipping_vat: '21',
    notes: [`Geïmporteerd uit Shopify (${o.country || '?'}).`, cancelLines.size ? 'Eén of meer regels zijn vóór verzending geannuleerd en terugbetaald; alleen het netto bedrag is geboekt.' : '', cancelled ? 'Geannuleerd of volledig terugbetaald in Shopify.' : ''].filter(Boolean).join(' '),
    lines: (lines.length ? lines : o.lines || []).map((l, i) => ({ variant_id: String(lineVariant(db, l, user, r)), qty: String(l.qty), unit_price: eur(cents(l.unitPrice)), vat: '21', discount: i === 0 && disc > 0 && !cancelLines.size ? eur(disc) : '' })),
    idem: `shopify-${o.id || o.name}`, confirm_duplicate: '1',
  };
  if (!input.lines.length) { r.warnings.push(`${o.name}: bestelling zonder regels overgeslagen.`); return; }
  const res = S.createSale(db, input, user);
  const saleLines = db.all('SELECT id FROM sale_lines WHERE sale_id = ? ORDER BY id', [res.id]);
  (lines.length ? lines : o.lines).forEach((l, i) => { if (saleLines[i]) db.run('UPDATE sale_lines SET shopify_line_id = ? WHERE id = ?', [String(l.id), saleLines[i].id]); });
  for (const f of o.refunds || []) db.run('INSERT OR IGNORE INTO shopify_seen(key) VALUES (?)', [refundKey(o, f)]);
  r.ordersNew++;
  if (cancelled) {
    S.cancelSale(db, res.id, `Geannuleerd of volledig terugbetaald in Shopify (${o.name}).`, user);
    r.ordersCancelled++;
    r.orders.push(`${o.name}: nieuw, geannuleerd`);
    return;
  }
  if (o.fulfilledAt) {
    const d = amsterdam(o.fulfilledAt);
    ensureStock(db, res.id, d, user, r, o.name);
    S.fulfill(db, res.id, { date: d, idem: `shopify-ff-${o.name}` }, user);
  }
  const s = S.getSale(db, res.id);
  if (paidIn > 0 && s.outstanding > 0) {
    const first = successful(o, 'SALE').concat(successful(o, 'CAPTURE'))[0];
    pay.recordPayment(db, { kind: 'sale', ref_id: res.id, date: amsterdam(first.processedAt || o.createdAt), amount: eur(s.outstanding), method_id: input.payment_method_id, reference: ref, idem: `shopify-pay-${o.name}` }, user);
  }
  r.orders.push(`${o.name}: nieuw${o.fulfilledAt ? ', uitgeleverd' : ', nog niet verzonden'}${paidIn ? ', betaald' : ''}`);
}

const refundKey = (o, f) => `refund:${o.id || o.name}:${f.createdAt}`;

const cancelledLineIds = o => new Set((o.refunds || []).flatMap(f => (f.lines || []).filter(x => x.restockType === 'CANCEL').map(x => String(x.lineItemId))));

// Bestelling achteraf gewijzigd in Shopify (regel toegevoegd): nieuwe regels toevoegen zolang de verkoop
// nog niet is uitgeleverd, plus de extra betaling. Daarna kan dat niet meer (uitgeleverd = vergrendeld).
function addNewLines(db, o, sale, user, r) {
  const cancel = cancelledLineIds(o);
  const cur = db.all('SELECT * FROM sale_lines WHERE sale_id = ? ORDER BY id', [sale.id]);
  const known = new Set(cur.map(l => l.shopify_line_id).filter(Boolean));
  if (!known.size) return; // oude verkoop zonder Shopify-regelkoppeling: niet raden
  const added = (o.lines || []).filter(l => l.qty > 0 && !cancel.has(String(l.id)) && !known.has(String(l.id)));
  if (!added.length) return;
  if (sale.fulfillment_status !== 'unfulfilled') {
    r.warnings.push(`${o.name}: in Shopify toegevoegde regel(s) (${added.map(l => l.name).join(', ')}) niet verwerkt, want de verkoop is al uitgeleverd; voeg ze handmatig toe.`);
    return;
  }
  const pct = bp => String(bp / 100);
  const input = {
    sale_date: sale.sale_date, external_ref: sale.external_ref, channel_id: sale.channel_id, payment_method_id: sale.payment_method_id,
    campaign_id: sale.campaign_id || '', marketing_source: sale.marketing_source || '', customer_ref: sale.customer_ref || '',
    new_customer: sale.new_customer == null ? '' : String(sale.new_customer),
    shipping: sale.shipping_gross_cents ? eur(sale.shipping_gross_cents) : '', shipping_vat: pct(sale.shipping_vat_bp),
    notes: [sale.notes, 'Na de bestelling in Shopify aangevuld met extra regel(s).'].filter(Boolean).join(' '),
    lines: [
      ...cur.map(l => ({ variant_id: String(l.variant_id), qty: String(l.qty), unit_price: eur(l.unit_price_incl_cents), vat: pct(l.vat_rate_bp), discount: l.discount_cents ? eur(l.discount_cents) : '' })),
      ...added.map(l => ({ variant_id: String(lineVariant(db, l, user, r)), qty: String(l.qty), unit_price: eur(cents(l.unitPrice)), vat: '21', discount: '' })),
    ],
  };
  S.updateSale(db, sale.id, input, user);
  const ids = [...cur.map(l => l.shopify_line_id), ...added.map(l => String(l.id))];
  db.all('SELECT id FROM sale_lines WHERE sale_id = ? ORDER BY id', [sale.id]).forEach((row, i) => { if (ids[i]) db.run('UPDATE sale_lines SET shopify_line_id = ? WHERE id = ?', [ids[i], row.id]); });
  const payments = successful(o, 'SALE').concat(successful(o, 'CAPTURE'));
  const paidIn = payments.reduce((a, t) => a + cents(t.amount), 0);
  const s = S.getSale(db, sale.id);
  const extra = Math.min(s.outstanding, paidIn - s.received);
  if (extra > 0) {
    const last = payments[payments.length - 1];
    pay.recordPayment(db, { kind: 'sale', ref_id: sale.id, date: amsterdam(last.processedAt || o.createdAt), amount: eur(extra), method_id: sale.payment_method_id, reference: `Shopify ${o.name}`, idem: `shopify-pay-extra-${o.name}-${last.processedAt}` }, user);
  }
  r.orders.push(`${o.name}: ${added.length} regel(s) toegevoegd (gewijzigd in Shopify)`);
}

function updateOrder(db, o, sale, user, r) {
  if (sale.status === 'cancelled') return;
  addNewLines(db, o, sale, user, r);
  // Verzonden in Shopify, nog niet in het dashboard → uitleveren.
  if (sale.fulfillment_status === 'unfulfilled' && o.fulfilledAt && !o.cancelledAt) {
    const d = amsterdam(o.fulfilledAt);
    ensureStock(db, sale.id, d, user, r, o.name);
    S.fulfill(db, sale.id, { date: d, idem: `shopify-ff-${o.name}` }, user);
    r.ordersFulfilled++; r.orders.push(`${o.name}: nu uitgeleverd`);
  }
  // Geannuleerd in Shopify vóór verzending.
  const refundedTotal = successful(o, 'REFUND').reduce((a, t) => a + cents(t.amount), 0);
  if (sale.fulfillment_status === 'unfulfilled' && !o.fulfilledAt && (o.cancelledAt || refundedTotal >= cents(o.total))) {
    S.cancelSale(db, sale.id, `Geannuleerd in Shopify (${o.name}).`, user);
    const s = S.getSale(db, sale.id);
    if (s.paid > 0) pay.recordPayment(db, { kind: 'refund', ref_id: sale.id, date: amsterdam((o.refunds || [])[0]?.createdAt || o.cancelledAt), amount: eur(s.paid), reference: `Shopify ${o.name}`, idem: `shopify-cancelrefund-${o.name}` }, user);
    for (const f of o.refunds || []) db.run('INSERT OR IGNORE INTO shopify_seen(key) VALUES (?)', [refundKey(o, f)]);
    r.ordersCancelled++; r.orders.push(`${o.name}: geannuleerd`);
    return;
  }
  // Nieuwe terugbetalingen.
  for (const f of o.refunds || []) {
    const key = refundKey(o, f);
    if (db.get('SELECT 1 FROM shopify_seen WHERE key = ?', [key])) continue;
    const s = S.getSale(db, sale.id);
    const qty = {};
    let unmatched = false;
    for (const x of f.lines || []) {
      const sl = s.lines.find(l => l.shopify_line_id === String(x.lineItemId));
      if (sl) qty[sl.id] = (qty[sl.id] || 0) + x.qty; else if (x.restockType !== 'CANCEL') unmatched = true; // geannuleerde regel die nooit is geboekt
    }
    const date = amsterdam(f.createdAt);
    try {
      if (Object.keys(qty).length && s.fulfillment_status !== 'unfulfilled') {
        const restock = (f.lines || []).some(x => x.restockType === 'RETURN');
        S.processReturn(db, sale.id, { date, quantities: Object.fromEntries(Object.entries(qty).map(([k, v]) => [k, String(v)])), restock: restock ? '1' : '', reason: `Retour/terugbetaling in Shopify (${o.name})`, idem: `shopify-ret-${key}` }, user);
      }
      const amount = cents(f.amount);
      const after = S.getSale(db, sale.id);
      const room = Math.max(0, -after.outstanding);
      if (amount > 0 && room >= amount) pay.recordPayment(db, { kind: 'refund', ref_id: sale.id, date, amount: eur(amount), reference: `Shopify ${o.name}`, idem: `shopify-refund-${key}` }, user);
      else if (amount > 0) r.warnings.push(`${o.name}: terugbetaling van ${M.formatMoney(amount)} op ${M.formatDate(date)} kon niet automatisch worden toegewezen; controleer deze verkoop.`);
      if (unmatched) r.warnings.push(`${o.name}: terugbetaling bevat regels die niet in het dashboard staan; controleer deze verkoop.`);
      db.run('INSERT OR IGNORE INTO shopify_seen(key) VALUES (?)', [key]);
      r.refunds++; r.orders.push(`${o.name}: terugbetaling verwerkt`);
    } catch (e) {
      if (!(e instanceof M.ValidationError)) throw e;
      r.warnings.push(`${o.name}: terugbetaling niet verwerkt (${e.message}).`);
    }
  }
}

function commit(db, id, user) {
  const s = getSync(db, id);
  if (!s || s.status !== 'pending') throw new M.ValidationError('Deze update is al verwerkt of geannuleerd.');
  const report = apply(db, parseBundle(s.content), user);
  db.run("UPDATE shopify_syncs SET status = 'done', report = ?, applied_at = datetime('now') WHERE id = ?", [JSON.stringify(report), id]);
  C.audit(db, user, 'shopify_sync', id, 'apply', { ordersNew: report.ordersNew, variantsNew: report.variantsNew });
  return report;
}

module.exports = { FORMAT, EU, parseBundle, createSync, getSync, apply, commit };
