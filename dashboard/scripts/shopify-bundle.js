'use strict';
// Maakt een Shopify-updatebestand voor het dashboard uit ruwe Admin-GraphQL-exports.
//   node scripts/shopify-bundle.js <uitvoer.json> <export1.json> [export2.json ...]
// Elke export is een GraphQL-antwoord ({data:{products:{nodes}}} of {data:{orders:{nodes}}}) of een
// losse array van nodes. Gebruikte velden staan in docs/shopify-export.md.
const fs = require('node:fs');
const { FORMAT } = require('../src/services/shopifySync');

const [out, ...inputs] = process.argv.slice(2);
if (!out || !inputs.length) { console.error('Gebruik: node scripts/shopify-bundle.js <uitvoer.json> <export.json> [...]'); process.exit(1); }

const products = new Map();
const orders = new Map();
const num = s => (s == null ? null : String(s).split('/').pop());
const money = x => x?.shopMoney?.amount ?? x?.amount ?? null;

for (const file of inputs) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const d = j.data || j;
  const pn = d.products?.nodes || (Array.isArray(d) && d[0]?.variants ? d : []);
  const on = d.orders?.nodes || (Array.isArray(d) && d[0]?.lineItems ? d : []);
  for (const p of pn) {
    products.set(num(p.id), {
      id: num(p.id), title: p.title, vendor: p.vendor, type: p.productType, status: p.status,
      tags: (p.tags || []).filter(t => /^(LUAR|OIFRA|DRIP|NRP|FRAG|FBS)/.test(t)),
      variants: (p.variants?.nodes || []).map(v => ({ id: num(v.id), title: v.title, sku: v.sku || '', price: v.price, cost: v.inventoryItem?.unitCost?.amount ?? null })),
    });
  }
  for (const o of on) {
    const ok = (o.fulfillments || []).filter(f => f.status === 'SUCCESS').map(f => f.createdAt).sort();
    orders.set(num(o.id), {
      id: num(o.id), name: o.name, createdAt: o.createdAt, test: !!o.test, cancelledAt: o.cancelledAt || null,
      source: o.sourceName, gateway: (o.paymentGatewayNames || [])[0] || '', country: o.shippingAddress?.countryCodeV2 || '',
      customerId: num(o.customer?.id), total: money(o.totalPriceSet),
      shipping: String((o.shippingLines?.nodes || []).reduce((a, s) => a + Number(money(s.discountedPriceSet) || 0), 0)),
      discountCodes: o.discountCodes || [], fulfilledAt: ok[0] || null,
      lines: (o.lineItems?.nodes || []).map(l => ({ id: num(l.id), sku: l.sku || '', name: l.name, qty: l.quantity, unitPrice: money(l.originalUnitPriceSet), variantId: num(l.variant?.id) })),
      transactions: (o.transactions || []).map(t => ({ kind: t.kind, status: t.status, processedAt: t.processedAt, amount: money(t.amountSet) })),
      refunds: (o.refunds || []).map(f => ({ createdAt: f.createdAt, amount: money(f.totalRefundedSet), lines: (f.refundLineItems?.nodes || []).map(x => ({ lineItemId: num(x.lineItem?.id), qty: x.quantity, restockType: x.restockType })) })),
    });
  }
}
const bundle = { format: FORMAT, version: 1, exportedAt: new Date().toISOString(), products: [...products.values()], orders: [...orders.values()] };
fs.writeFileSync(out, JSON.stringify(bundle));
console.log(`Shopify-update: ${bundle.products.length} producten, ${bundle.orders.length} bestellingen → ${out}`);
