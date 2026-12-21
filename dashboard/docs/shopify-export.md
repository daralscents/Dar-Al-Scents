# Wekelijkse Shopify-update maken (voor Claude)

Doel: één bestand `shopify-update-JJJJ-MM-DD.json` dat de eigenaar uploadt via *Importeren → Shopify-update*.
Het dashboard voegt alleen toe/werkt bij (idempotent); eigen invoer blijft ongewijzigd.

1. Producten (2 pagina's van 100) met Admin GraphQL:
   ```graphql
   query($first:Int!,$after:String){ products(first:$first, after:$after){ pageInfo{hasNextPage endCursor}
     nodes{ id title vendor productType status tags
       variants(first:10){ nodes{ id title sku price inventoryItem{ unitCost{amount} } } } } } }
   ```
2. Bestellingen sinds de vorige update (filter `updated_at:>=JJJJ-MM-DD`, 1 week + 2 dagen marge):
   ```graphql
   query{ orders(first:100, sortKey:CREATED_AT, query:"updated_at:>=2026-11-23"){ nodes{ id name createdAt cancelledAt test sourceName
     paymentGatewayNames discountCodes customer{id} shippingAddress{countryCodeV2} totalPriceSet{shopMoney{amount}}
     shippingLines(first:3){ nodes{ discountedPriceSet{shopMoney{amount}} } } fulfillments{ createdAt status }
     lineItems(first:20){ nodes{ id sku name quantity variant{id} originalUnitPriceSet{shopMoney{amount}} } }
     refunds{ createdAt totalRefundedSet{shopMoney{amount}} refundLineItems(first:20){ nodes{ quantity restockType lineItem{id} } } }
     transactions{ kind status processedAt amountSet{shopMoney{amount}} } } } }
   ```
3. Sla elk antwoord ongewijzigd op als JSON-bestand (groot antwoord staat al in een tool-results-bestand). Is een antwoord te klein om in een bestand te landen, voeg dan een extra alias toe (bijv. `padding: products(first:60){ nodes{ descriptionHtml } }`) en haal die er daarna met `jq 'del(.data.padding)'` weer af. Let op: `descriptionHtml` in de productquery zelf beperkt de pagina tot 10 producten.
4. `node scripts/shopify-bundle.js shopify-update-JJJJ-MM-DD.json products-1.json products-2.json orders.json`
5. Controleer op een lege database waarin eerst alle eerdere updates uit `dashboard/updates/` zijn verwerkt, met
   `SY.apply(db, bundle, user, { dryRun: true })`: geen onverwachte nieuwe producten/archiveringen.
   Bewaar het nieuwe bestand daarna in `dashboard/updates/` (bevat geen namen of e-mailadressen), zodat de
   volgende controle een basis heeft (de werkmap van een sessie wordt opgeruimd).
6. Stuur het bestand naar de eigenaar met een korte samenvatting (nieuwe bestellingen, prijswijzigingen, waarschuwingen).
