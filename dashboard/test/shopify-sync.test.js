'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { freshDb, admin, U } = require('./helpers');
const SY = require('../src/services/shopifySync');
const S = require('../src/services/sales');
const R = require('../src/services/reports');
const inv = require('../src/services/inventory');

const product = (over = {}) => ({ id: '100', title: 'Lattafa Test EDP', vendor: 'Lattafa', type: 'Eau de Parfum', status: 'ACTIVE', tags: ['LUAR'],
  variants: [{ id: '1001', title: '100ml', sku: 'EAN-1', price: '35.95', cost: '20.00' }, { id: '1002', title: 'Sample', sku: 'EAN-1S', price: '15.95', cost: '3.00' }], ...over });
const order = (over = {}) => ({ id: '9001', name: '#2001', createdAt: '2026-11-20T10:00:00Z', test: false, cancelledAt: null, source: 'web', gateway: 'Mollie - iDeal', country: 'NL', customerId: '555',
  total: '40.90', shipping: '4.95', discountCodes: [], fulfilledAt: '2026-11-21T08:00:00Z',
  lines: [{ id: 'L1', sku: 'EAN-1', name: 'Lattafa Test EDP - 100ml', qty: 1, unitPrice: '35.95', variantId: '1001' }],
  transactions: [{ kind: 'SALE', status: 'SUCCESS', processedAt: '2026-11-20T10:00:00Z', amount: '40.90' }], refunds: [], ...over });
const bundle = (products, orders) => ({ format: SY.FORMAT, version: 1, exportedAt: '2026-11-30T09:00:00Z', products, orders });

function setup() { const db = freshDb(); admin(db); return db; }

test('nieuwe producten, bestelling met dropshipping-voorraad, betaling en kostprijs', () => {
  const db = setup();
  const r = SY.apply(db, bundle([product()], [order()]), U);
  assert.equal(r.productsNew, 1); assert.equal(r.variantsNew, 2); assert.equal(r.ordersNew, 1); assert.equal(r.stockBooked, 1);
  const s = db.get("SELECT * FROM sales WHERE external_ref = 'Shopify #2001'");
  assert.equal(s.status, 'completed');
  const k = R.summary(db, '2026-11-01', '2026-11-30');
  assert.equal(k.revenue.net, Math.round(3595 * 10000 / 12100) + Math.round(495 * 10000 / 12100));
  assert.equal(k.cogs.cogs, 2000, 'kostprijs = Syncee-inkoopprijs');
  assert.equal(k.inventoryValue, 0, 'dropshipping: voorraad eindigt op 0');
  assert.equal(k.cash.salesIn, 4090);
});

test('zelfde update twee keer = niets dubbel; preview wijzigt niets', () => {
  const db = setup();
  const b = bundle([product()], [order()]);
  const pre = SY.apply(db, b, U, { dryRun: true });
  assert.equal(pre.ordersNew, 1);
  assert.equal(db.get('SELECT COUNT(*) n FROM sales').n, 0, 'preview is teruggedraaid');
  SY.apply(db, b, U);
  const again = SY.apply(db, b, U);
  assert.equal(again.ordersNew, 0); assert.equal(again.variantsNew, 0);
  assert.equal(db.get('SELECT COUNT(*) n FROM sales').n, 1);
  assert.equal(db.get("SELECT COUNT(*) n FROM payments WHERE kind = 'sale'").n, 1);
});

test('bestaande producten op SKU herkend; prijs- en kostprijswijziging bijgewerkt met historie', () => {
  const db = setup();
  SY.apply(db, bundle([product()], []), U);
  db.run('UPDATE variants SET shopify_variant_id = NULL');
  const r = SY.apply(db, bundle([product({ variants: [{ id: '1001', title: '100ml', sku: 'EAN-1', price: '39.95', cost: '21.50' }, { id: '1002', title: 'Sample', sku: 'EAN-1S', price: '15.95', cost: '3.00' }] })], []), U);
  assert.equal(r.variantsNew, 0); assert.equal(r.pricesChanged, 1); assert.equal(r.costsChanged, 1);
  assert.equal(db.get("SELECT price_incl_cents p FROM variants WHERE sku = 'EAN-1'").p, 3995);
  assert.equal(db.get("SELECT shopify_variant_id s FROM variants WHERE sku = 'EAN-1'").s, '1001');
});

test('eerst niet verzonden, later verzonden; daarna terugbetaling van een regel', () => {
  const db = setup();
  SY.apply(db, bundle([product()], [order({ fulfilledAt: null })]), U);
  let s = db.get("SELECT * FROM sales WHERE external_ref = 'Shopify #2001'");
  assert.equal(s.fulfillment_status, 'unfulfilled');
  const r2 = SY.apply(db, bundle([product()], [order()]), U);
  assert.equal(r2.ordersFulfilled, 1);
  const refund = { createdAt: '2026-11-25T12:00:00Z', amount: '35.95', lines: [{ lineItemId: 'L1', qty: 1, restockType: 'NO_RESTOCK' }] };
  const r3 = SY.apply(db, bundle([product()], [order({ refunds: [refund], transactions: [...order().transactions, { kind: 'REFUND', status: 'SUCCESS', processedAt: refund.createdAt, amount: '35.95' }] })]), U);
  assert.equal(r3.refunds, 1, JSON.stringify(r3.warnings));
  assert.equal(db.get("SELECT SUM(amount_cents) s FROM payments WHERE kind = 'refund'").s, 3595);
  const r4 = SY.apply(db, bundle([product()], [order({ refunds: [refund] })]), U);
  assert.equal(r4.refunds, 0, 'terugbetaling niet dubbel');
});

test('geannuleerde of testbestelling, onbekend product met waarschuwing', () => {
  const db = setup();
  const r = SY.apply(db, bundle([product()], [
    order({ name: '#2002', id: '9002', test: true }),
    order({ name: '#2003', id: '9003', fulfilledAt: null, cancelledAt: '2026-11-21T09:00:00Z' }),
    order({ name: '#2004', id: '9004', lines: [{ id: 'L9', sku: 'OUD-1', name: 'Oude geur - 100ml', qty: 1, unitPrice: '35.95', variantId: null }] }),
  ]), U);
  assert.equal(r.skippedTest, 1); assert.equal(r.ordersCancelled, 1); assert.equal(r.ordersNew, 2);
  assert.ok(r.warnings.some(w => /niet meer in Shopify/.test(w)));
  assert.equal(db.get("SELECT status FROM sales WHERE external_ref = 'Shopify #2003'").status, 'cancelled');
  assert.equal(inv.stockOverview(db).filter(x => x.qty !== 0).length, 0);
});

test('ongeldig bestand wordt geweigerd; verwerkt bestand niet opnieuw', () => {
  const db = setup();
  assert.throws(() => SY.createSync(db, 'x.json', Buffer.from('{"a":1}'), U), /geen Shopify-updatebestand/);
  const buf = Buffer.from(JSON.stringify(bundle([product()], [order()])));
  const id = SY.createSync(db, 'u.json', buf, U);
  SY.commit(db, id, U);
  assert.throws(() => SY.createSync(db, 'u.json', buf, U), /al verwerkt/);
});

test('gearchiveerde dubbeling met dezelfde SKU kaapt het actieve product niet', () => {
  const db = setup();
  SY.apply(db, bundle([product()], []), U);
  db.run('UPDATE variants SET shopify_variant_id = NULL');
  const old = product({ id: '50', status: 'ARCHIVED', variants: [{ id: '501', title: '100ml', sku: 'EAN-1', price: '29.99', cost: null }] });
  const r = SY.apply(db, bundle([old, product()], []), U);
  assert.equal(r.variantsNew, 0); assert.equal(r.archived, 0); assert.equal(r.pricesChanged, 0);
  assert.equal(db.get("SELECT shopify_variant_id s FROM variants WHERE sku = 'EAN-1'").s, '1001');
  assert.equal(db.get('SELECT COUNT(*) n FROM products').n, 1);
});

test('bestelling achteraf gewijzigd in Shopify: extra regel + extra betaling, geannuleerde regel genegeerd', () => {
  const db = setup();
  const p2 = product({ id: '200', title: 'Riiffs Test Gold', variants: [{ id: '2001', title: '100ml', sku: 'EAN-2', price: '42.95', cost: '33.99' }] });
  const base = order({ fulfilledAt: null, total: '35.95', shipping: '0', transactions: [{ kind: 'SALE', status: 'SUCCESS', processedAt: '2026-11-20T10:00:00Z', amount: '35.95' }] });
  SY.apply(db, bundle([product(), p2], [base]), U);
  const edited = order({ total: '121.85', shipping: '0', fulfilledAt: '2026-11-23T08:00:00Z',
    lines: [...base.lines, { id: 'L2', sku: 'EAN-2', name: 'Riiffs Test Gold - 100ml', qty: 1, unitPrice: '42.95', variantId: '2001' }, { id: 'L3', sku: 'EAN-2', name: 'Riiffs Test Gold - 100ml', qty: 1, unitPrice: '42.95', variantId: '2001' }],
    refunds: [{ createdAt: '2026-11-21T09:00:00Z', amount: '0.0', lines: [{ lineItemId: 'L2', qty: 1, restockType: 'CANCEL' }] }],
    transactions: [...base.transactions, { kind: 'SALE', status: 'SUCCESS', processedAt: '2026-11-22T12:00:00Z', amount: '42.95' }] });
  const r = SY.apply(db, bundle([product(), p2], [edited]), U);
  assert.deepEqual(r.warnings, []);
  const s = S.getSale(db, db.get("SELECT id FROM sales WHERE external_ref = 'Shopify #2001'").id);
  assert.equal(s.lines.length, 2);
  assert.equal(s.totals.total, 3595 + 4295);
  assert.equal(s.paid, 3595 + 4295);
  assert.equal(s.fulfillment_status, 'fulfilled');
  const again = SY.apply(db, bundle([product(), p2], [edited]), U);
  assert.equal(again.orders.length, 0);
});
