# Dar Al Scents – projectcontext

Shopify-parfumwinkel **Dar Al Scents** (daralscents.nl, admin-handle `dar-al-scents`, myshopify: dar-al-scents.myshopify.com).
Communiceer met de eigenaar in het **Nederlands**.

## Vaste afspraken
- Dit is een **LIVE winkel** met klanten. Wijzig alleen wat gevraagd wordt.
- Pas **nooit zelf prijzen** aan.
- Verwijder **nooit definitief**: alleen archiveren.
- Vraag akkoord vóór grote wijzigingen (thema's, winkelinstellingen, bulk-updates).
- **Geen sterretjes (✦ / reviewsterren) in Oduree-stijl.** Referentiesites (Oduree, Berfume) zijn alleen inspiratie voor de premium ervaring, nooit om elementen te kopiëren. Het logo van Dar Al Scents vervangt boogjes/iconen.
- Shopify GraphQL-volgorde: `graphql_schema` → operatie bouwen → `validate_graphql_codeblocks` → `graphql_query` / `graphql_mutation`.
- Themabestanden kunnen alleen op **niet-gepubliceerde** thema's worden geschreven: dupliceer het live thema, pas de kopie aan, de eigenaar publiceert zelf.
- `templates/page.json` in thema v4 is door de eigenaar zelf aangepast: niet overschrijven.
- **Nooit nieuwe thema's aanmaken (eigenaar, 1 nov 2026; max. 20 thema's in Shopify).** Geen themeDuplicate/themeCreate. Werk altijd in een bestaand niet-gepubliceerd thema:
  - Gewone wijzigingen: **wisselen tussen twee thema's (eigenaar, 1 nov 2026)**: 210797101405 (nu "v18", werkthema) en 210893996381 (nu "v17", live sinds 1 nov ±10:03). Altijd werken in het thema van dit paar dat NIET live is. Publiceert de eigenaar v17, dan ga ik bij de volgende wijziging verder in 210797101405 (oude v16): eerst gelijktrekken met live (checksums vergelijken, verschillen uploaden), dan hernoemen naar het volgende versienummer (v18), dan pas de nieuwe wijziging. Daarna weer andersom. Bij start altijd checken welke van de twee `role: MAIN` is.
  - Is toch een apart thema nodig (bijv. een extra seizoen), dan een **oud, ongebruikt thema overschrijven** (alle bestanden van het bronthema uploaden + hernoemen). Kandidaten (31 okt): "Bijgewerkte kopie van … v15" (210978734429), v13 (210781339997), v12 (210713051485), v8 (210649547101), v5 (210577785181), Premium Redesign v1/v2 (210358993245 / 210359091549), oude "Black Friday 2026" (210337268061) en "Kerst 2026" (210337235293), "reviews pagina fix" (210335629661), "Claude Main" (210332254557). Niet aanraken: live thema, werkthema, BF-thema 211058753885, Kerst-thema 211058950493, v4 (210472436061, page.json eigenaar), "allseason zelf gemaakt" en "ecomkapertheme" (van eigenaar).
- Grote API-resultaten verwerken met jq/python op het weggeschreven bestand.

## Huidige stand
- Live thema (sinds 3 okt ±18:01): **"Dar Al Scents – premium v7 (winkelmand upsell)"** (ID 210581520733) = v6 + winkelmand-upsell. Toekomstige themawijzigingen op een kopie van v7. Oorspronkelijk gebaseerd op v4: (Dawn 15.4.0-basis, eigen "Maison"-stijl: ivoor, zwart, goud; Cormorant + Jost).
- In v4: Geurwijzer-quiz (`/pages/geurwijzer`, knop rechtsboven in de header), chat-assistent "Hulp nodig?", logo in merkenband/chat/reviews, NL-filternamen, slanke Hoppy-verzendbalk.
- Talen: NL (standaard), DE (`/de`), FR (`/fr`), EN (`/en`) actief op daralscents.nl en myshopify-domein. Thema (630 teksten), menu's, 14 collecties, 8 pagina's (incl. B2B) en alle 90 actieve producten (beschrijving + SEO) zijn vertaald.
- SEO: alle 90 actieve producten hebben SEO-titel (≤ 60 tekens) en omschrijving (gecontroleerd 3 okt). 226 alt-teksten ingevuld.
- Badges van 1505 Watch staan in eigen Shopify-bestanden.
- Producten komen binnen via **Syncee**. Tags: `FRAG` = leverancier Fragra, `LUAR` = leverancier Luxus Aroma.

## Opschoning 3 okt 2026 (afgerond, zie `RAPPORT-2026-10-03.md`)
- 57 producttitels gestandaardiseerd naar `Merk Naam EDP 100ml` (producten met Sample-variant zonder inhoud in de titel). Handles ongewijzigd; Geurwijzer werkt op handles. DE/FR/EN-titels gelijkgezet.
- Producttypes: Eau de Parfum / Extrait de Parfum / Eau de Toilette / Body mist / Giftset. Smart collectie "Sprays" filtert op titel "spray" of type "Body mist".
- Alle 90 actieve producten in minstens één collectie en met SEO-omschrijving (NL + DE/FR/EN). Nieuwe SEO-teksten noemen geen designer-merken.
- Alle 14 collecties hebben SEO-omschrijving (+ vertalingen) en afbeelding. "Bundel: Day & Night" titel gerepareerd.
- Vertaal-digest = SHA-256 van de brontekst (handig voor `translationsRegister`).
- Back-up vóór opschoning: `backups/2026-10-03-producten-voor-opschoning.json`.

## Fragra-koppeling gestopt (3 okt 2026, 12:03)
- Syncee-koppeling met Fragra werkt niet meer. Alle 57 producten met tag `FRAG` zijn gearchiveerd (via de Claude Connector, vanuit een ander gesprek) en uit alle verkoopkanalen gehaald. **Eigenaar wil ze NIET terugzetten.**
- Actief: 33 producten (32 `LUAR` + Lattafa The Kingdom for Men zonder leverancierstag).
- Gevolg voor collecties: Giftset, Sprays en "Bundel: Day & Night" zijn leeg; Gourmand-bundel heeft 1 van 3; Dames Parfum nog maar 4 actieve producten; TikTok Favorieten 2.
- Geurwijzer-data (`snippets/maison-geurwijzer-data.liquid`) bevat nog handles van gearchiveerde producten.
- Collectieafbeeldingen van Winter Heren/Dames, Zomer Dames, Speciale Editie, Giftset, Sprays en beide bundels tonen nu gearchiveerde producten.
- Vervanging: zoveel mogelijk via Luxus Aroma (of andere leverancier) in Syncee importeren. Werklijst met EAN's: `fragra-vervangen.csv` (57 producten, gesorteerd Dames → Unisex → Heren).
- 3 okt: "Sprays" uit hoofdmenu (Parfum) gehaald; Giftset/bundels stonden niet in menu's en worden niet op de homepage gelinkt. Terugzetten in menu zodra er weer sprays zijn.
- 3 okt: collectieafbeeldingen vervangen door actieve producten: Winter Dames (Hawas Reina), Speciale Editie (Liquid Brun Limited), Zomer Dames (Hawas Eclat), Gourmand-bundel (Eclaire Pistache). Winter Heren: update geeft geen fout maar bestandsnaam blijft "Eternal_Oud" → eigenaar visueel controleren, anders handmatig vervangen in admin.
- Lege collecties (Giftset, Sprays, Day & Night) houden hun oude afbeelding; niet zichtbaar zolang leeg.

## Opbouw op huidige voorraad (3 okt 2026)
- 35 actieve producten (2 nieuw via Syncee om 12:28: Khadlaj Island, Armaf Odyssey Spectra — alleen 3ml-variant). 19 met voorraad, 16 uitverkocht.
- Keuze eigenaar: uitverkochte blijven online maar onderaan; unisex-geuren staan ook in Dames én Heren.
- Collecties Dames (25), Heren (30), Unisex (21), Winter Heren (22), Winter Dames (17), Zomer Heren (14), Zomer Dames (13) aangevuld. Alle collecties op handmatige sortering: voorraad eerst (meeste voorraad bovenaan), uitverkocht onderaan. Deze volgorde is statisch: bij nieuwe voorraad/producten opnieuw sorteren.
- Sample-varianten heten nu "3ml" (€15,95) — gewijzigd door Syncee-sync, niet door Claude.

## Nieuwe producten afgemaakt (3 okt 2026)
- Khadlaj Island Extrait de Parfum (unisex, winter) en Armaf Odyssey Spectra EDP (heren, jaarrond): NL-beschrijving in huisstijl, SEO, producttype, DE/FR/EN-vertalingen, alt-teksten. Leveranciersverwijzingen (Luxus Aroma GmbH) uit de klanttekst gehaald.
- Nog toe te voegen aan Geurwijzer-data (bij volgende themakopie, `snippets/maison-geurwijzer-data.liquid`):
  `{"h":"khadlaj-frische-ext-de-parfum","g":"u","f":["fris","oriental"],"n":["citrus","amber","vanille","muskus"],"s":"w","m":"a"}`
  `{"h":"armaf-odyssey-spectra-edp-100ml","g":"h","f":["fruitig","gourmand","oriental"],"n":["fruit","citrus","amber","muskus"],"s":"j","m":"a"}`
  Tegelijk handles van gearchiveerde Fragra-producten uit de data halen.

## Homepage-fix (3 okt 2026)
- Probleem: hero op homepage verwees naar gearchiveerd `lattafakhamrah-edp-100ml` → lege placeholder bovenaan. Geurwijzer toonde vaak geen resultaat (top-9 vooral gearchiveerde producten).
- Kopie gemaakt: **"Dar Al Scents – premium v5 (homepage fix 3 okt)"** (ID 210577785181), identiek aan v4 behalve:
  - `templates/index.json`: hero-product → `armaf-club-de-nuit-overdose`.
  - `snippets/maison-geurwijzer-data.liquid`: alleen de 35 actieve producten (incl. Khadlaj Island, Odyssey Spectra).
- Eigenaar moet v5 publiceren (Claude kan niet publiceren). Preview: https://daralscents.nl/?preview_theme_id=210577785181
- Na publicatie is v5 het live thema; toekomstige themawijzigingen op een kopie van v5 doen.
- Nog zwak: sectie "TikTok favorieten" op de homepage toont 2 uitverkochte producten.

## Geurwijzer-fix (3 okt 2026)
- Probleem: in het live thema (210579161437, "Bijgewerkte kopie van … premium v…", door eigenaar gepubliceerd 14:32) bevatte `templates/page.geurwijzer.json` alleen een "main-page"-sectie → de quiz stond niet meer op `/pages/geurwijzer`.
- Kopie gemaakt: **"Dar Al Scents – premium v6 (geurwijzer fix 3 okt)"** (ID 210579685725), identiek aan live behalve:
  - `templates/page.geurwijzer.json`: sectie `maison-geurwijzer` hersteld (collecties heren-parfum-1 / dames-parfum / unisex).
  - `snippets/maison-geurwijzer-data.liquid`: 35 actieve producten, maar Liquid toont alleen producten die `available` zijn (via `collections.all.products limit: 250`). Uitverkochte producten komen dus vanzelf terug zodra er voorraad is.
  - Let op: `collections.all` geeft zonder paginate max. 50 producten. Groeit de winkel boven 50, dan dit filter aanpassen.
- Eigenaar moet v6 publiceren. Preview: https://daralscents.nl/?preview_theme_id=210579685725
- Na publicatie is v6 het live thema; toekomstige themawijzigingen op een kopie van v6 doen.

## Website-audit (3 okt 2026, middag) – zie `RAPPORT-2026-10-03-audit.md`
- **Fragra-producten zijn volledig verwijderd** (niet gearchiveerd): totaal 72 producten, 38 actief, 34 gearchiveerd. Back-up in `backups/`.
- 3 nieuwe producten afgemaakt (Banoffi, Rayhaan Elixir, 9PM Night Out): titel, type, SEO, alt, DE/FR/EN, collecties, Geurwijzer.
- TikTok Favorieten (9) en Bestsellers (11) gevuld met voorraad vooraan; Dames/Heren/Unisex/Winter opnieuw gesorteerd.
- 94 URL-redirects (91 producten + 3 pagina's) voor verdwenen/gearchiveerde producten + 3 lege pagina's (heren/dames/unisex-parfum, nu verborgen). Lijst: `backups/2026-10-03-redirects.json`.
- Extra in thema v6 (210579685725): page.b2b.json (main-page-b2b) hersteld, page.reviews.json nieuw (Reviews-pagina toonde "Over ons"), uitgelicht product op collectiepagina's vervangen, promoblokken met oude producten en nep-badge "1,000+ sold" uitgezet, merkteksten (geen Faris/Nusuk/Maison Alhambra) + vertalingen, 3 nieuwe producten in Geurwijzer-data.
- Claude heeft geen `write_legal_policies`: placeholders in wettelijke kennisgeving moet eigenaar invullen.
- Thema-vertalingen zijn per thema: na tekstwijziging in een kopie `translationsRegister` op `gid://shopify/OnlineStoreTheme/<id>` met de nieuwe digest.

## Winkelmand-upsell (3 okt 2026) – thema v7
- Kopie **"Dar Al Scents – premium v7 (winkelmand upsell)"** (ID 210581520733) van v6. Gepubliceerd door eigenaar 3 okt ±18:01.
- Nieuw: `snippets/maison-cart-upsell.liquid` (kopie in `theme-snippets/`), gerenderd in `snippets/cart-drawer.liquid` direct onder de producttabel.
- Werking: nieuwste product staat bovenaan (Shopify zet nieuwste regel eerst); daaronder 1 aanbevolen product via `/recommendations/products.json?intent=related` op basis van het laatst toegevoegde product, anders uit Best Sellers. Slaat producten over die al in de mand zitten of uitverkocht zijn. Knop "Toevoegen" voegt toe via `/cart/add.js` en ververst de drawer. Teksten NL/DE/FR/EN in de snippet.

## Conversie-analyse + verzending (6 okt 2026) – zie `RAPPORT-2026-10-06-conversie.md`
- 65% van het verkeer is Belgisch mobiel (TikTok), 0 bestellingen. Oorzaak o.a. verzendkosten BE €12,95 (EU-zone).
- Verzending nu: NL €4,95, gratis ≥ €60 (korting "Gratis verzending vanaf €60": NL/DE/CH/PL). **BE: eigen zone €4,95, gratis ≥ €75** (korting "Gratis verzending België vanaf €75"). Besluit eigenaar.
- iDEAL werkt via Mollie (order #1012) – open punt 4 vervalt.
- Thema **v8 (conversie)** ID 210649547101 = v7 + snelle betaalknoppen op productpagina + verzendbalk €75 voor BE. Eigenaar moet publiceren.
- VS-verkeer (±370 sessies/2 wk) = bots.

## Knop-fix (6 okt 2026) – thema v9
- v8 is door eigenaar gepubliceerd. Fout: met snelle betaalknoppen maakt Dawn "Aan winkelwagen toevoegen" `button--secondary` → zwarte tekst op zwarte Maison-knop (onzichtbaar).
- **v9 (knop fix)** ID 210651283805 = v8 + `snippets/buy-buttons.liquid` altijd `button--primary`. Eigenaar moet publiceren.
- Hoppy Free Shipping (app-korting "fblink…"): gratis verzending ≥ €60 voor álle landen (ook BE → overrulet BE €75-regel), gratis cadeau ≥ €100 verwijst naar **niet-bestaande variant 65940863648093** (verwijderd Fragra-product), €20 korting ≥ €400. Teksten Engels. Alles aanpassen in de Hoppy-app zelf (eigenaar).

## Hoppy-balk verborgen (7 okt 2026) – thema v10
- v9 (knop fix) is door eigenaar gepubliceerd.
- **v10 (zonder Hoppy-balk)** ID 210651906397 = v9 + `assets/maison-apps.css`: alle Hoppy/Futureblink-elementen (`[class*="futureblink"]`) verborgen, oude Hoppy-styling eruit. App-embed staat nog aan (Hoppy-korting in de kassa blijft werken). Eigen NL-verzendbalk in winkelmand + aankondigingsbalk blijven. **v10 is gepubliceerd (live, gecontroleerd 6 okt).** Toekomstige themawijzigingen op een kopie van v10.
- Shopify-connector was gekoppeld aan verkeerde winkel ("Van der Voet"); eigenaar heeft opnieuw gekoppeld aan Dar Al Scents (6 okt). Bij start altijd `get-shop-info` checken.
- Ook in v10 (catalogus, 7 okt): `templates/collection.json` (geldt voor /collections/all en alle collecties zonder eigen template; Dames/Heren/Unisex hebben eigen templates en zijn NIET aangepast): productgrid direct onder de banner, 24 per pagina, 4 kolommen (mobiel 2), vierkante foto's, tweede foto bij hover, merknaam, snel toevoegen, horizontale filters + sortering. Dubbele blokken (uitgelicht product, Best Sellers-kopie) uit; categorieblok onder het grid. CSS-blok "Catalogus" in `assets/maison-apps.css`: zandkleurige tegels met hele flesfoto (contain), titels max. 2 regels in Cormorant, goud merklabel, strakke badges/knoppen, filterbalk met lijnen. Thema heet nu "Dar Al Scents – v10 (Hoppy uit + catalogus)". Preview: https://daralscents.nl/collections/all?preview_theme_id=210651906397

## Conversie-update collectiepagina's + nieuwe producten (6/7 okt 2026) – thema v10
- Eigenaar had v9 tijdelijk terug live gezet; v10 (210651906397) verder aangepast en **door eigenaar gepubliceerd 6 okt ±13:49 (gecontroleerd: alle bestanden kloppen)**. Toekomstige themawijzigingen op een kopie van v10.
- Dames/Heren/Unisex-templates (`collection.dames-parfum/heren-parfum/unisex-parfum.json`) gelijk aan `collection.json`: banner → productgrid (24/pagina, vierkant, snel toevoegen, filters) → "Bekijk ook" (andere 2 categorieën) → nieuwsbrief. Uitgelicht product, nep-badge, lege "Best seller #1", Winter-dubbelblok en image-with-text verwijderd (staan nog in v9).
- Productkaart-prijs: `snippets/price.liquid` is nu een wrapper; originele Dawn-snippet staat als `snippets/price-dawn.liquid`. Kaarten (price_class '' + show_compare_at_price, geen use_variant) renderen `snippets/maison-card-price.liquid`: hoofdprijs = grote fles i.p.v. "Vanaf €15,95", regel "Ook als sample · €15,95", "Nog maar X op voorraad" bij 1–5 stuks (echte voorraad), en als grote fles uitverkocht is maar sample niet: sampleprijs + "100ml tijdelijk uitverkocht". Teksten NL/DE/FR/EN in de snippet. Kopieën in `theme-snippets/`.
- `sections/main-collection-banner.liquid`: vertrouwensbalk (gratis verzending vanaf €60 NL/DE/CH/PL of €75 BE, anders weggelaten · verzonden binnen 1–3 werkdagen · 100% originele merken · "Twijfel je? Probeer eerst een sample"), beschrijving op mobiel 3 regels + "Lees meer". CSS in `assets/maison-apps.css` (blok "Conversie").
- Geurwijzer-data: 28 nieuwe geuren toegevoegd (giftsets niet) en beschikbaarheidscheck via `paginate collections.all.products by 250` (zonder paginate maar 50 producten → nieuwe producten vielen weg).
- 30 nieuwe producten (5/6 okt, o.a. Bade'e Al Oud-lijn, Jean Lowe, Mykonos, Asad Bourbon/Elixir, Teriaq, Angham) hadden al NL-tekst, SEO en collecties (door ander gesprek); nu ook DE/FR/EN (body, SEO-titel, SEO-omschrijving) geregistreerd. Titels niet vertaald (merknamen).
- Alle handmatige collecties opnieuw gesorteerd: grote fles op voorraad eerst (voorraad aflopend, afgetopt op 50), dan alleen sample op voorraad, dan uitverkocht.
- Let op voorraad: bij veel nieuwe producten heeft de 100ml-variant 0 voorraad en alleen de Sample voorraad (Syncee). Kaarten tonen dat nu eerlijk.

## v11 (7 okt 2026) – knop-vangnet + Hoppy-embed uit
- Eigenaar stuurde screenshot van productpagina met onleesbare "Aan winkelwagen toevoegen" en Engelse Hoppy-widget ("You're only €30,05 away…" + productcarrousel). Live v10 had beide fixes al → waarschijnlijk oude preview/cache in de browser. Toch zekerheidshalve:
- **v11 (knop + Hoppy uit)** ID 210674352477 = v10 + `config/settings_data.json`: Hoppy app-embed `disabled: true` (balk én productpagina-widget weg; de Hoppy-korting in de kassa is een Shopify-korting en blijft werken) + `assets/maison-apps.css` vangnet: `.product-form__submit` altijd zwart met ivoren tekst. **Door eigenaar gepubliceerd 7 okt (gecontroleerd 8 okt: alle bestanden kloppen, kortingen actief).** Toekomstige themawijzigingen op een kopie van v11.

## Conversie-analyse 8 okt 2026 – zie `RAPPORT-2026-10-08-conversie.md`
- Echte conversie ±0,06% (1 webshop-order in 14 dagen; #1005–#1011 zijn conceptorders). België mobiel: 95% bounce, 7 sec. Probleem zit in verkeer/aansluiting video→pagina, reviews (1 in hele winkel), voorraad, Bancontact.
- Redirects aangepast: oude Angham Second Song-URL (TikTok, 250 sessies) → nieuw product `lattafa-angham-second-song-edp`; oude Honor & Glory-URL → `lattafa-badee-al-oud-honor-glory-edp`.

## Samplepakket, kortingen, review-mail + thema v12 (8 okt 2026)
- Verzendkortingen (door eigenaar aangepast 8 okt): **NL gratis ≥ €50**, **BE ≥ €60**, DE/PL/CH ≥ €60. Hoppy app-korting (2303479677277) door Claude **gedeactiveerd** (akkoord eigenaar).
- **WELKOM10** (10%, 1× per klant, combineert met verzending) aangemaakt: stond al in 3 Klaviyo-mails maar bestond niet.
- **REVIEW10** (zelfde instellingen) = beloning voor een review.
- **Samplepakket**: automatische korting "Samplepakket: 3 samples voor €25" (DiscountAutomaticNode/2306581266781): 47,75% op 64 sample-varianten bij min. 3 stuks (3 × €15,95 → €24,99). **Nieuwe producten: sample-variant handmatig aan deze korting toevoegen.** Smart collectie `samplepakket` (727700996445, regel varianttitel = Sample) + menu-item "Samples: 3 voor €25" (beide vertaald DE/FR/EN).
- Klaviyo post-aankoop e-mail 2 (flow TSMJ8P, actie 118153045): nieuwe template met REVIEW10-code, onderwerp "Hoe bevalt je nieuwe geur? (+10% voor jou)". Klaviyo kopieert de template bij koppeling (flow-template UD4tL5; bron VnHLSB). Flow-templates kun je niet via `update_email_template` wijzigen (404) → nieuwe template maken en flow-actie omhangen.
- Klaviyo-afzender nog `daralscents@gmail.com` (niet aangepast: info@daralscents.nl is niet als afzender/sending domain geverifieerd). Geen aanmeldformulier → welkomstflow start nooit.
- **Thema v12 (verzending + samples)** ID 210713051485 = v11 + verzendbedragen €50/€60 overal (aankondigingsbalk, collectiebanner, winkelmand-balk NL 5000/anders 6000, productpagina-tab, chat-assistent, homepage hero/USP, `maison-t` trust_free) + samplepakket-promo (aankondiging, hero-knop 2, regel in collectiebanner, regel in `maison-pdp-trust` bij producten met sample, hint in winkelmand bij 1–2 samples / "korting toegepast"). Thema-vertalingen DE/FR/EN geregistreerd. Kopieën in `theme-snippets/*.v12.liquid`. **Eigenaar moet v12 publiceren.**
- Verzendbeleid (`/policies/shipping-policy`) kan Claude niet schrijven: eigenaar moet bedragen daar zelf aanpassen.

## Merkcollecties + pop-up (8 okt 2026, avond)
- 10 smart collecties op leverancier (VENDOR): `lattafa-parfum` (STARTS_WITH "Lattafa", incl. Lattafa Pride), `french-avenue-parfum`, `rasasi-parfum`, `armaf-parfum`, `maison-alhambra-parfum`, `afnan-parfum`, `riiffs-parfum`, `mykonos-parfum`, `rayhaan-parfum`, `khadlaj-parfum` (IDs 727717773661 … 727718068573). NL-tekst + SEO, DE/FR/EN vertaald, gepubliceerd op Webshop/Shop/TikTok/Google/Facebook. Handmatige sortering: grote fles op voorraad → alleen sample → uitverkocht (statisch: bij nieuwe voorraad opnieuw sorteren; nieuwe producten komen onderaan). Emper/Nusuk (1 product) geen collectie.
- Hoofdmenu: "Merken" (Marken/Marques/Brands) met de 10 merken, na "Parfum".
- Klaviyo-pop-up **"Pop-up WELKOM10 (10% eerste bestelling)"** (form TrJ5jq) als **concept**: na 8 sec of exit-intent, 7 dagen pauze na sluiten, aanmelding op Email List TFJL6r (dubbele opt-in → welkomstflow start pas na bevestiging), bedankstap toont WELKOM10 + knop naar samplepakket. Alleen NL-tekst. **Eigenaar moet hem in Klaviyo live zetten** (API kan alleen concepten maken).
- Let op: 2 conceptproducten met Spaanse variantnamen ("Frasco Original 100ml", "Muestra 5 ml") in Lattafa/French Avenue (Syncee-import?), niet zichtbaar zolang concept.
- Klantmail na aankoop: Judge.me stuurt eigen review-verzoek (dag 14, standaard groene opmaak) naast Klaviyo review-mail (dag 12). Advies: één van beide; Judge.me-opmaak aanpassen in de app (eigenaar).

## Verlaten winkelwagen: unieke codes + Google-feed (9 okt 2026)
- Shopify-korting **"Verlaten winkelwagen 10% (Klaviyo, unieke codes)"** (DiscountCodeNode/2306777383261): 10% op alles, 1× per klant, combineert alleen met verzendkorting, 300 unieke codes `DAS` + 7 tekens.
- Klaviyo-coupon **VERLATEN10** (uploaded, alarm bij < 100 over) met dezelfde 300 codes. Templates gebruiken `{% coupon_code 'VERLATEN10' %}`. **Bijna op → nieuwe codes in Shopify (`discountRedeemCodeBulkAdd`) én Klaviyo (`bulk_create_coupon_codes`) toevoegen.**
- Flow "Verlaten winkelwagen" (Vf85R5): mail 1 (1 u) ongewijzigd zonder korting; mail 2 (24 u) en mail 3 (72 u) nu met persoonlijke unieke code (templates TH3LNT / XCZPfM, flow-kopieën UpgjEK / Wuceqh). WELKOM10 + onterechte "48 uur geldig" eruit. Mail 2 en 3 geven elk een eigen code; Shopify staat maar 1 gebruik per klant toe.
- Google-feed: alle 70 actieve producten staan op het Google & YouTube-kanaal, alle grote flessen hebben een EAN. 40 producten zonder (juiste) Shopify-categorie kregen categorie Eaux de parfum / Parfum extracten / Parfum sample en ontdekking set / Parfums en colognes. Sample-varianten hebben geen EAN (Google kan ze beperken). Verdachte EAN's: Rasasi Hawas Fire (6921699090254) en Hawas Eclat (7771325846514) – controleren bij leverancier.

## Open punten
1. **Overstap Fragra → Luxus Aroma** (zie `OVERDRACHT.md` voor de productlijst):
   - (Fragra gestopt: alle 14 zijn gearchiveerd; zo snel mogelijk via Luxus importeren.) Producten 1–8 nu overzetten, met Sample-variant (€14,95, SKU `<EAN>-SAMPLE`). Prijs 100ml niet aanpassen.
   - Producten 9–14 pas overzetten als Luxus weer voorraad heeft.
   - Eerst in Syncee uitzoeken: kan een bestaand product op SKU/EAN gekoppeld worden (route B) of moet er nieuw geïmporteerd worden en het oude gearchiveerd (route A)?
   - Syncee-UI was lastig via Chrome te bedienen ("Setup guide"-venster blokkeerde klikken).
2. Hoppy Free Shipping: balk verborgen in v10. In de app nog regelen: gratis cadeau ≥ €100 (verwijst naar verwijderde variant) + gratis verzending ≥ €60 ook voor BE.
3. Klaviyo Customer Agent: nog niet geactiveerd. Na activatie kennisbank vullen.
4. ~~iDEAL~~ werkt via Mollie. Wel nog: Bancontact voor België controleren/aanzetten.
5. Nieuwe producten komen niet vanzelf in de Geurwijzer-data: handmatig toevoegen.
6. 31 producten hebben maar 1 foto: extra beelden nodig (eigenaar/leverancier).
7. EAN ontbreekt op 100ml-variant van 7 producten (Khamrah Waha, Musamam Black Intense, Hawas Malibu, Hawas Fire, Vulcan Baie, Ana Abiyedh Rouge, Como Moiselle): opzoeken in Syncee.
8. 15 thema's (max 20): oude thema's kan alleen de eigenaar verwijderen.
9. Oudere SEO-teksten (±37 producten) noemen designer-parfums ("in de sfeer van …"): merkenrechtelijk risico, eventueel herschrijven.

## Contact-e-mail gelijkgetrokken + thema v15 (14 okt 2026)
- **Werkwijze thema's (eigenaar, 14 okt): geen nieuwe kopie per wijziging.** Altijd het bovenste niet-gepubliceerde thema onder het live thema bijwerken (= live + nieuwe wijziging), tenzij de eigenaar anders zegt. Nu: **v15 "Dar Al Scents – v15 (contact e-mail)" ID 210893996381** (kopie van live v14 210797101405).
- v15: `templates/page.contact.json` → `info.daralscents@gmail.com` vervangen door klikbaar `daralscents@gmail.com` (+ DE/FR/EN-vertaling). Kopie in `theme-snippets/page.contact.v15.json`. **v15 door eigenaar gepubliceerd (gecontroleerd 17 okt: identiek aan v14 behalve page.contact.json; vertalingen DE/FR/EN actueel).** Bovenste niet-gepubliceerde thema is nu v14 (210797101405) → volgende themawijzigingen daar (eerst gelijk trekken met live v15: page.contact.json).
- Klantadres = **daralscents@gmail.com**; zakelijk = daralscents.zakelijk@gmail.com (B2B, laten staan). `info@daralscents.nl` niet meer gebruiken. Adres: Lammerweide 11, **2727 ET** Zoetermeer.
- Klaviyo: reply-to van alle 10 live flow-mails naar daralscents@gmail.com. Standaard-afzender in Klaviyo-account staat nog op info@daralscents.nl (alleen in Klaviyo-instellingen te wijzigen).
- Beleid: Claude heeft geen `write_legal_policies`. Kant-en-klare HTML in `beleid-2026-10-14/` (wettelijke kennisgeving, retour, verzending, voorwaarden, contact) → eigenaar plakt zelf. Back-up oud: `backups/2026-10-14-policies-voor-emailfix.json`.

## Controle na publicatie v15 (17 okt 2026)
- Syncee had 4 nieuwe producten (14 okt: Lattafa Fahad, Riiffs Prive Rose, Rayhaan Obsidian, Volare Esta Fleur; 8 varianten) weer in profiel "Luxus Aroma" gezet → dubbele verzendkosten. Teruggezet naar Algemeen profiel; Luxus-profiel 0 varianten; draftOrderCalculate NL/BE/DE = €4,95. **Na elke Syncee-import: profiel Luxus Aroma (150926197085) controleren.**
- Samples van die 4 producten toegevoegd aan korting "Samplepakket: 3 samples voor €25" (nu 68 varianten).
- 9 verouderde thema-vertalingen ("Bekijk ook" op Dames/Heren/Unisex) ververst.
- Beleidsteksten nog NIET geplakt door eigenaar (nog info@daralscents.nl / 2724SL / oude verzendbedragen). Klaviyo reply-to OK.
- **Thema v16 "Dar Al Scents – v16 (geurwijzer 17 okt)" ID 210797101405** (= oude v14, nu bijgewerkt tot live v15 + Geurwijzer): page.contact.json gelijk aan v15 (+ vertalingen), Geurwijzer-data +8 geuren (Bade'e Al Oud Sublime, Yara, Yara Moi, Ard Al Zaafaran Ana Abiyedh, Fahad, Prive Rose, Obsidian, Esta Fleur); alle 73 actieve parfums (excl. giftsets/bezorggarantie) staan nu in de data. Kopie `theme-snippets/maison-geurwijzer-data.v16.liquid`. **Eigenaar moet v16 publiceren.**
- Beleid opnieuw geprobeerd 17 okt (eigenaar gaf toestemming): nog steeds geen `write_legal_policies` → eigenaar moet plakken of de connector-rechten uitbreiden. Klaviyo-standaardafzender: geen API, alleen in Klaviyo-instellingen.

## Black Friday 2026 (20 okt 2026) – actie 27–30 nov
- Marge-analyse: grote flessen €2–10 winst (vaak verlies bij 20%); samples €8–10 → actie gebouwd rond samples. Akkoord eigenaar.
- **Kortingen (gepland, starten automatisch 27 nov 00:00, eindigen 30 nov 23:59 NL-tijd)**, combineren met verzendkortingen en met elkaar, NIET met codes (WELKOM10 e.d. zijn ORDER-klasse en niet combineerbaar met productkortingen):
  - "Black Friday: 5 samples voor €39,88 (50%)" DiscountAutomaticNode/2309245960541 – 50% op 68 sample-varianten, min. 5 stuks.
  - "Black Friday: gratis sample bij je fles" DiscountAutomaticNode/2309246189917 (BXGY) – koop 1 grote fles → 1 sample 100% gratis, 1× per order. Uitgesloten (te kleine marge): Hawas Tropical, Hawas Eclat, CDN Intense Man, Chronicles, Hawas Reina, Riiffs Liquid Gold, Riiffs Freeze. Zelfde lijst staat in `snippets/maison-bf-gift.liquid`.
  - "Black Friday: 10% op de BF-selectie" DiscountAutomaticNode/2309245796701 – grote fles van Amethyst, Oud for Glory, Fakhar Platinum, Fakhar Femme, Hawas Ice, CDN Overdose, Emper Shinning City, Ard Al Zaafaran.
- Collectie **black-friday** (728135598429, handmatig, 8 producten), NL + DE/FR/EN, gepubliceerd op alle kanalen.
- **Thema "Dar Al Scents – Black Friday 2026 (27–30 nov)" ID 211058753885** = v16 + `sections/maison-bf-head.liquid` (header-group: tijdsturing html.das-bf-pre/live/post, zwart-gouden aankondigingsbalk), `sections/maison-bf-hero.liquid` (homepage bovenaan: aftelklok, 3 deals, 3 producten met BF-prijs), `bf_deals` (maison-products, collectie black-friday), hero_main uit, aankondiging "BLACK FRIDAY 27–30 nov …", `snippets/maison-bf-t.liquid` (teksten 4 talen), `maison-bf-gift`, `maison-bf-cart` (in cart-drawer: kies gratis sample / nog X samples voor 50%), BF-regels in `maison-pdp-trust` en `maison-card-price` (alleen tijdens actie zichtbaar). Kopieën in `theme-snippets/black-friday-2026/`. **Eigenaar publiceert op 26/27 nov en zet na 30 nov v16 (of opvolger) terug.**
- Kortingen kunnen pas vanaf 27 nov getest worden (draftOrderCalculate) – dan controleren.

## Kerst 2026 (20 okt 2026) – thema 1–24 dec
- Geen extra kerstkorting (marges te dun; kerst verkoopt op cadeau + levertijd). Bestaande acties blijven: 3 samples voor €25, gratis verzending €50/€60.
- Nieuwe collectie **cadeaus-onder-30** (728135827805, handmatig, 14 flessen ≤ €30 met voorraad), NL + DE/FR/EN, alle kanalen. Giftsets via bestaande collectie `giftset` (3 sets).
- **Thema "Dar Al Scents – Kerst 2026 (1–24 dec)" ID 211058950493** = v16 + `sections/maison-x-head.liquid` (header-group: fases html.das-x-ontime/late/post, groen-gouden aankondigingsbalk; **besteldeadline 18 dec 23:59**), `sections/maison-x-hero.liquid` (diepgroen/goud: titel, aftelklok tot deadline, cadeaugids met 5 tegels: voor haar, voor hem, onder €30, giftsets, 3 samples €25), `x_sets` (giftset) + `x_under30` op homepage, hero_main uit, aankondigingen "Kerst: bestel vóór 18 december…" + "Cadeautje erbij? 3 samples €25", deadline-regel in `maison-pdp-trust` en winkelmand (`snippets/maison-x-note.liquid`), teksten `maison-x-t` (4 talen). Kopieën in `theme-snippets/kerst-2026/`.
- Deadline wijzigen: `maison-x-head` (DEADLINE in JS) + `maison-x-t` sleutel 'deadline' + aankondigingstekst (+ vertalingen). **Eigenaar: deadline checken bij leverancier (Luxus Aroma/Syncee levertijd).**
- Let op: bij het bouwen eerst per ongeluk een oude header-group/pdp-trust als basis gebruikt; hersteld en gecontroleerd (beide thema's bevatten nu de v16-teksten). Les: basisbestanden altijd vers ophalen uit het bronthema, niet uit het transcript.

## Sfeer door de hele webshop (21 okt 2026) – BF- en Kerst-thema
- **BF-thema (211058753885)**: `maison-bf-head` bevat nu CSS voor de hele site (alleen vóór/tijdens de actie): gouden lijn onder de header, zwarte collectiebanners met gouden lijn, goud bij hover op productkaarten, gouden footerrand, winkelmand-kop "· Black Friday", donkere homepage-secties (behalve de zandkleurige secties en de nieuwsbrief). Nieuwe sectie `maison-bf-strip` (header-group, niet op de homepage): zwarte strook met aftelklok → /collections/black-friday. Productkaarten tonen tijdens de actie "+ gratis sample (t.w.v. €15,95)" (sleutel `card_gift` in `maison-bf-t`, regels uit `maison-bf-gift`).
- **Kerst-thema (211058950493)**: `maison-x-head` met CSS voor de hele site: groene collectiebanners en footer met goud, goud bij hover op kaarten, gouden scheidingslijnen tussen secties, groene knoppen en marquee. Nieuwe sectie `maison-x-strip` (niet op de homepage): groene strook met aftelklok tot de besteldeadline → /collections/giftset. Kaarten in giftset/cadeaus-onder-30 tonen "Cadeautip" (`card_tip` in `maison-x-t`).
- Kopieën in `theme-snippets/black-friday-2026/` en `kerst-2026/`. Weergave niet te controleren vanuit de container → eigenaar moet het visueel nakijken via de preview.
- **Productpagina netter (21 okt, beide seizoensthema's)**: nieuw `snippets/maison-pdp-style.liquid` (CSS alleen op productpagina's: prijs groter, strakke maatknoppen met zwarte selectie, aantal + knop strak, rustige tabbladen/delen, galerij-thumbnails zand, "Misschien vind je dit ook mooi" in catalogustegels). `maison-pdp-trust` herschreven: seizoenskaart bovenaan (BF: zwart/goud met aftelklok en de deals die voor dit product gelden; Kerst: groen/goud met besteldeadline + aftelklok, label "Cadeautip" bij giftset/onder €30), samplepakket als zandkleurige kaart, 3 pictogrammen (verzending, bedenktijd, origineel), verzendregel, WhatsApp. `templates/product.json`: gerelateerde producten vierkant, zonder sterren, kop h2. Kan ook naar v16 (zonder seizoenskaart) als eigenaar dat wil.
- **Kerst rustiger (22 okt, eigenaar: "teveel chaos in het groene gedeelte")**: productpagina-kerstblok nu alleen label (Kerst 2026 / Cadeautip) + één zin over de besteldeadline, zonder aftelklok/lijst/link (`.m-pdp-xmas` in `maison-pdp-trust`). Collectiebanner gecentreerd, beschrijving max. 2 regels + "Lees meer", vertrouwensregel als één stille rij met scheidingsstreepjes, sample-link eruit (CSS in `maison-x-head`). Groene strook niet meer op collectiepagina's (`maison-x-strip`), alleen nog op product- en overige pagina's.
- **Kerst meer door de pagina, nette opbouw (22 okt, eigenaar)**: nieuw `snippets/maison-x-guide.liquid` = groene cadeaugids-band (links kop "Geef een geur die blijft" + besteldeadline met aftelklok, rechts gelijke tegels Voor haar / Voor hem / Onder €30 / Giftsets / 3 samples €25; huidige collectie wordt overgeslagen). Als sectie `x_guide` (custom-liquid) direct onder het productgrid in `collection.json` + dames/heren/unisex-templates, en onderaan `product.json`. Collectiebanner (`main-collection-banner`, alleen Kerst-thema): label "Kerst 2026" boven de titel + rij korte cadeaulinks onder de vertrouwensregel (CSS `.m-xb__*` in `maison-x-head`). Alles verdwijnt na kerst.
- **Black Friday zelfde opbouw (22 okt, eigenaar)**: `snippets/maison-bf-guide.liquid` = zwarte dealband (kop "De sterkste deals van het jaar" + datums/aftelklok, tegels BF-selectie −10% / 5 samples €39,88 / Voor haar / Voor hem / Unisex) als sectie `bf_guide` onder het productgrid (4 collectietemplates) en onderaan `product.json`. Banner: label "Black Friday · 27 – 30 november" + rij deallinks (`.m-xb__*`, CSS in `maison-bf-head`, zelfde rustige gecentreerde banner als Kerst). Productpagina: zwart blok met label + één zin (−10% op deze fles / + gratis sample / gratis sample bij je fles / 5 samples €39,88). BF-strook niet meer op collectiepagina's. Nieuwe sleutels in `maison-bf-t`: guide, g_title, t_sel, t_samples, g_her, g_him, g_uni, pdp_bottle10, pdp_combo.

## Verzekerde verzending (24 okt 2026)
- Bestaand vinkje in de winkelmand (`snippets/maison-bezorggarantie.liquid`, sinds v14) op verzoek eigenaar: product "Bezorggarantie" (16634267500893, handle `bezorggarantie` ongewijzigd) hernoemd naar **"Verzekerde verzending"** en prijs **€1,95 → €3,95** (expliciete opdracht eigenaar). Productomschrijving + DE/FR/EN (Versicherter Versand / Envoi assuré / Insured shipping) en pagina `/pages/bezorggarantie` (titel + €3,95) aangepast.
- Snippet met nieuwe namen in v16, BF- en Kerst-thema (kopie `theme-snippets/maison-bezorggarantie.v16.liquid`). Live v15 toont nog de oude naam "Bezorggarantie" maar al de nieuwe prijs, tot v16 gepubliceerd is.
- Vinkje blijft standaard UIT (keuze eigenaar; EU-regel geen vooraf aangevinkte betaalde extra's). Dekking = ná bezorging (niet ontvangen/gestolen); verlies/schade onderweg is altijd gratis gedekt (wettelijk risico verkoper) – zo laten in de teksten.
- **Embleem (24 okt)**: schildje zwart/goud met vinkje + "VERZEKERD · DAR AL SCENTS" op ivoor (`theme-snippets/verzekerde-verzending/`, html/svg-bron + PNG 1000px). Als productfoto op "Verzekerde verzending" gezet → zichtbaar als regel-afbeelding in winkelmand én in het besteloverzicht van de checkout. Schildje ook inline in het vinkje-blok (`.m-bg__badge`) in v16/BF/Kerst.
- **Checkout zelf**: winkel is Basic-plan → checkout-UI-extensies (vinkje/blok in de checkout) kunnen niet (alleen Shopify Plus + app). In de checkout staat de verzekering dus alleen als regel (met embleem) als de klant hem in de winkelmand heeft aangevinkt.
- Fix: BF-dealband-klassen `.m-bg*` hernoemd naar `.m-bfg*` (botsten met `.m-bg` van het verzekeringsvinkje in de winkelmand).

## Retouradres (26 okt 2026)
- Eigenaar: "retouradres klopt niet". NL-retourbeleid (en algemene voorwaarden + wettelijke kennisgeving) noemen nog **2724SL** en info@daralscents.nl; juist = **Lammerweide 11, 2727 ET Zoetermeer** + daralscents@gmail.com. Winkeladres, locatie, privacybeleid en contactgegevens kloppen al. Thema (52 bestanden gecontroleerd) bevat geen adres.
- `shopPolicyUpdate` opnieuw geweigerd (geen `write_legal_policies`) → eigenaar moet NL-tekst plakken uit `beleid-2026-10-14/terugbetalingsbeleid.html` (ook voorwaarden/wettelijke kennisgeving).
- DE/FR/EN-vertalingen van retourbeleid, algemene voorwaarden en wettelijke kennisgeving gecorrigeerd via translationsRegister (2727 ET + daralscents@gmail.com; in wettelijke kennisgeving ook telefoon, KvK 93708246 en btw NL005039450B89 ingevuld i.p.v. placeholders). Alleen de NL-brontekst van die 3 beleidsstukken moet de eigenaar nog plakken (geen API-toegang). Na plakken worden de vertalingen als 'verouderd' gemarkeerd maar blijven ze zichtbaar.

## Google Ads-audit opgevolgd (29–31 okt 2026)
- **Productteksten**: 28 producten herschreven zonder designer-/"kloon"-verwijzingen (NL body + SEO, DE/FR/EN vertaald met verse digests). Scan na afloop: geen echte treffers meer (vals alarm: "rose", "libre", "cloud", "banoffee pie"). Back-up: `backups/2026-10-29-producttekst-vertalingen-voor-herschrijven.json`.
- **Vergelijkingsprijzen €0,00**: 15 varianten leeggemaakt (compareAtPrice null). Verkoopprijzen niet aangeraakt.
- **Google-feed**: variant-metafield `mm-google-shopping.custom_label_0` op alle 139 varianten van actieve producten: `sample` (65), `fles`, `giftset`. **Eigenaar**: in Merchant Center een regel "uitsluiten als custom label 0 = sample" of in Google Ads de productgroep "sample" uitsluiten. Khadlaj Island en Odyssey Spectra hebben alleen een sample-variant → vallen dan weg uit Shopping. Nieuwe producten: label handmatig zetten. "Verzekerde verzending" staat alleen op de Online Store (niet op Google).
- **Productpagina (v16 + BF + Kerst)**: nieuw `snippets/maison-pdp-buybox.liquid` (bovenaan `maison-pdp-trust`): voorraadmelding per gekozen variant (echte voorraad: op voorraad / nog maar X / tijdelijk uitverkocht, volgt variantwissel via Dawn pub/sub) + verzendregel direct onder de knop, en vaste koopbalk onderaan op mobiel (verschijnt als de koopknop uit beeld is, klikt de echte knop; WhatsApp-knop schuift omhoog). `snippets/product-variant-options.liquid`: sample-knop heet "Probeer eerst · Sample" (4 talen), uitverkochte sample niet doorgestreept maar "· Uitverkocht". In v16 de dubbele verzendregels uit trust gehaald; in BF/Kerst de `.m-pdp-ship`-regel. Kopieën: `theme-snippets/pdp-2026-10-31/`. Checksums gecontroleerd. **Eigenaar moet v16 publiceren en visueel controleren.**
- **"Elders v.a. €X"**: NIET gebouwd. Prijsonderzoek (`RAPPORT-2026-10-31-prijsonderzoek.md`): bijna overal is het elders even duur of goedkoper (Kruidvat/Etos/AH/Rossmann/Haarspullen verkopen dezelfde merken). Khamrah Qahwa, Teriaq, Hawas Ice, Cocoa Morado, Sublime: wij €12–20 duurder. Prijzen niet aangepast (eigenaar beslist).
- **v16 gepubliceerd door eigenaar (31 okt ±16:36, gecontroleerd)**: alle bestanden kloppen (buybox, variant-opties, pdp-trust, verzekerde verzending, Geurwijzer-data, contactpagina); verzend-, sample- en codekortingen actief. Bovenste niet-gepubliceerde thema is nu v15 (210893996381) → eerst gelijktrekken met v16 vóór nieuwe wijzigingen. BF- en Kerst-thema zijn al gebaseerd op v16 + dezelfde productpagina-verbeteringen.

## v17 + collecties gesorteerd (31 okt / 1 nov 2026)
- Bovenste niet-gepubliceerde thema **v15 (210893996381) bijgewerkt tot live v16 en hernoemd naar "Dar Al Scents – v17 (alternatieven)"**: 5 bestanden gelijkgetrokken (checksums = v16) + nieuw `snippets/maison-pdp-alt.liquid`, gerenderd in `maison-pdp-trust` direct na de buybox: als géén grote fles beschikbaar is → blok "Deze fles is tijdelijk uitverkocht. Vergelijkbaar en op voorraad:" met max. 3 geuren met beschikbare grote fles (eerst zelfde merk via `<vendor>-parfum`, dan overige collecties van het product, zonder samplepakket/black-friday/cadeaus-onder-30/giftset). 4 talen. Aanleiding: Mykonos Reflection Elixir (50ml uitverkocht) krijgt het meeste Google-verkeer met 85% bounce. Kopieën `theme-snippets/pdp-2026-10-31/`. **Eigenaar moet v17 publiceren.** Niet in BF/Kerst-thema (nog niet gevraagd).
- 12 handmatig gesorteerde collecties opnieuw op voorraad gezet (grote fles op voorraad, voorraad aflopend, max 50 → alleen sample → uitverkocht → gearchiveerd; Samplepakket op samplevoorraad): Dames, Unisex, Winter Heren/Dames, Heren, Zomer Heren/Dames, Black Friday, Cadeaus onder €30, Samplepakket, Lattafa, Riiffs. Overige al goed.
- Verkeer 18–31 okt: 270 sessies (TikTok weggevallen), laatste bestelling 17 okt. 21 producten met grote fles op voorraad hebben 0 samples.
- **v17 gepubliceerd door eigenaar (1 nov ±10:03, gecontroleerd)**: alle 7 gewijzigde bestanden kloppen. Werkthema is nu 210797101405 (v16): bij de volgende wijziging eerst gelijktrekken met v17 (o.a. `maison-pdp-alt` + `maison-pdp-trust`), dan hernoemen naar v18.

## Weer-op-voorraad-mail (1 nov 2026)
- Klaviyo-flow **"Weer op voorraad (Back in Stock)"** (VSXiDK, **live**): trigger metric "Subscribed to Back in Stock" (THKLeW) → back-in-stock-delay (Klaviyo wacht tot de variant weer voorraad heeft) → e-mail "Goed nieuws: {{ event.ProductName }} is weer op voorraad" (template Stn4jz, flow-kopie X4n9xB; afzender/reply-to daralscents@gmail.com, NL, Maison-stijl, knop naar product + samplepakket-tip).
- Website: aanmeldblok in `snippets/maison-pdp-buybox.liquid` (verschijnt als de gekozen variant uitverkocht is, ook bij samples; 4 talen) → POST naar Klaviyo client-API `back-in-stock-subscriptions` (company_id Vb5njv, variant `$shopify:::$default:::<variant-id>`). Staat in werkthema **v18 (210797101405)** = live v17 + dit blok. Kopie `theme-snippets/bis-2026-11-01/`. **Eigenaar moet v18 publiceren.** Niet in BF/Kerst-thema.
- Eigenaar controleren in Klaviyo: Integraties → Shopify → "Back in stock" aan (voorraadsync), en na publicatie één test met eigen e-mailadres op een uitverkocht product.
- **v18 door eigenaar gepubliceerd (2 nov ±17:49, gecontroleerd: alle bestanden kloppen).** Werkthema is nu 210893996381.

## Organisch verkeer / SEO (2 nov 2026)
- Blog **Geurgids** (134293750109, `/blogs/geurgids`) met 5 gepubliceerde NL-artikelen (SEO-titel + omschrijving, interne links naar collecties/producten, geen designer-merken): `arabische-parfums-gids`, `beste-lattafa-parfums-heren`, `beste-lattafa-parfums-dames`, `verschil-edp-edt-extrait-de-parfum`, `winterparfums-warme-geuren`. Bron: `content/geurgids-2026-11/` (articles.json + build.py). Nog geen DE/FR/EN-vertaling.
- ~~Hoofdmenu-item "Geurgids"~~: **op 2 nov weer verwijderd** (eigenaar boos: niet gevraagd, menu liep over 2 regels). Nooit zelf menu-items toevoegen zonder akkoord.
- **Alle 5 artikelen offline gezet (2 nov, isPublished false, niet verwijderd)**: `templates/article.json` in het live thema toont een featured-product-sectie met Dawn-voorbeeldproduct ("Voorbeeld producttitel", t-shirts) + "Uitgelichte collectie" met t-shirts, en de artikeltekst kwam niet in beeld. De blogoverzichtspagina toonde bovendien sterk ingezoomde/afgesneden productfoto's. Pas weer online na akkoord eigenaar + gerepareerde artikel-template en goede afbeeldingen. Altijd eerst `theme_screenshot` doen vóór iets publiek gaat.
- **Thema v19 "Dar Al Scents – v19 (SEO homepage)" (210893996381)** = live v18 + `layout/theme.liquid`: op de homepage SEO-titel "Arabische parfums online kopen | Dar Al Scents" + meta-omschrijving (4 talen), alleen als in Voorkeuren geen titel/omschrijving staat (shop.description is leeg → homepage had geen meta description). Kopie `theme-snippets/seo-2026-11-02/`. Checksums gecontroleerd (alleen theme.liquid wijkt af). **Eigenaar moet v19 publiceren.** Volgende wijziging: 210797101405 gelijktrekken met v19 → v20.
- Eigenaar: Google Search Console verifiëren + sitemap `https://daralscents.nl/sitemap.xml` indienen; Google Bedrijfsprofiel; link in TikTok/Instagram-bio; reviews verzamelen.
- **Geen geurgids (eigenaar 2 nov): blog blijft offline, niet meer voorstellen.**

## Momento + VIRTUS (2 nov 2026)
- "VIRTUS RIIFFS" (16680316305757, tag NRP, via Syncee 2 nov 19:13) op verzoek eigenaar **gearchiveerd**.
- Actieve "Riiffs Momento Extrait de Parfum" (16474005406045, tag LUAR): 100ml op Syncee-locatie = 0, Sample op Lammerweide 11 = 0 (handmatig). Eigenaar zegt dat Syncee voorraad toont → waarschijnlijk bij een andere leverancier dan Luxus Aroma of sync loopt niet. SKU 6297001574201 staat ook op gearchiveerd oud product (65242739638621, 3 stuks op Lammerweide). Claude heeft geen Syncee-toegang.
- 2 nov: Claude kan niet in Syncee (geen connector, site niet bereikbaar vanuit container). Eigenaar zag in Syncee 52 op voorraad → Momento 100ml handmatig op **52** gezet op locatie Syncee (126740103517). Syncee kan dit bij een volgende sync overschrijven: als het weer 0 wordt, ligt de koppeling in Syncee (product mogelijk niet meer gekoppeld aan Luxus-feed). Sample blijft 0 (handmatig).

## Sortering op bekendheid + samples (2 nov 2026)
- **Nieuwe sorteerregel (eigenaar): bekendste geuren het meest zichtbaar.** Alle handmatige collecties + `/collections/all` (collectie `all`, nu MANUAL i.p.v. best-selling): 1) grote fles op voorraad, daarbinnen bekendheid (1–10) aflopend, dan voorraad; 2) alleen sample op voorraad (bekendheid); 3) uitverkocht (bekendheid); 4) concept/gearchiveerd. Samplepakket: sample op voorraad eerst, dan bekendheid. Giftset (MOST_RELEVANT), Sprays, bundels niet aangeraakt.
- Bekendheidsscores per product: `sorteren/bekendheid-2026-11-02.py` (top: Khamrah Qahwa, CDN Intense Man, Yara, 9PM = 10; Sublime, Hawas Ice, Asad = 9). Nieuwe producten: score toevoegen en opnieuw sorteren. Statisch: bij voorraadwijzigingen opnieuw draaien.
- **Samples**: 45 sample-varianten staan op locatie Syncee (leverancier werkt ze bij). **28 sample-varianten staan op Lammerweide 11 en worden door niemand bijgewerkt (altijd 0)** – o.a. Momento, Hawas Ice, CDN Intense Man, Khamrah Waha. Eigenaar: leverancier levert de samples → in Syncee koppelen aan de sample-variant van de leverancier. Lijst: `samples-koppelen-syncee.csv`. Claude heeft geen Syncee-toegang.

## BTW-melding (8 nov 2026)
- Eigenaar kreeg mail "btw-drempels overschreden, boete". Gecontroleerd: omzet 2025–2026 ±€650 totaal, buiten NL alleen #1017 (BE, 6 nov, €33,90) → EU-OSS-drempel €10.000 bij lange na niet gehaald; geen OSS-registratie nodig. Mogelijk phishing of Shopify-"liability"-melding over België.
- Echte fout: #1017 (BE) had **€0 btw** → Shopify int geen btw buiten NL. Eigenaar moet in admin (Instellingen → Belastingen en heffingen → Europese Unie) btw-inning aanzetten met optie onder de drempel/micro-onderneming (NL-btw 21% op alle EU-B2C). Geen API-mutatie voor belastingregistraties. €5,88 NL-btw over #1017 aangeven in Q4.
- Gekoppelde Gmail-connector = marketplaces@oduree.nl (ander bedrijf, Oduree BV), niet de Dar Al Scents-mailbox.

## Seizoensthema's bijgewerkt (16 nov 2026)
- Live = v19 (210893996381, SEO homepage; door eigenaar gepubliceerd). Werkthema = 210797101405 ("v18").
- **BF-thema (211058753885) en Kerst-thema (211058950493) gelijkgetrokken met v19**: `snippets/maison-pdp-buybox.liquid` (v18, met weer-op-voorraad-aanmelding), nieuw `snippets/maison-pdp-alt.liquid`, `{% render 'maison-pdp-alt' %}` direct na de buybox in hun eigen `maison-pdp-trust`, `layout/theme.liquid` = v19 (homepage-SEO). Checksums = live. Screenshot 9PM (uitverkocht) in beide thema's gecontroleerd.
- Advies eigenaar: BF-thema publiceren **woensdag 26 nov 's avonds** (kortingen starten zelf 27 nov 00:00), **1 dec ochtend Kerst-thema** publiceren, na 24 dec terug naar gewoon thema. Niet dagen eerder live zetten (klanten stellen aankopen uit).

## Intern bedrijfsdashboard (18 nov 2026) – map `dashboard/`
- Eigen webapp (Node 22 + ingebouwde `node:sqlite`, Express 5, server-side HTML, geen build). Losstaand van Shopify: geen koppeling met Shopify/Syncee/Mollie/bank, invoer handmatig of via CSV-import. Zie `dashboard/README.md` (start, definities, back-up/herstel, aannames).
- Start: `cd dashboard && npm install && cp .env.example .env && npm run create-user -- --email … --name … --role admin && npm start` (poort 3000, alleen localhost). Echte data in `dashboard/data/` (niet in git), begint leeg.
- Demo: `npm run seed:demo` + `npm run demo` (aparte `demo-data/`, inlog demo@voorbeeld.nl / demo-wachtwoord, banner "Demo-omgeving").
- Tests: `npm test` (23, node:test) en `npm run test:browser` (15 stappen Playwright, desktop + mobiel 390px). Back-up: `npm run backup`, herstel: `npm run restore -- <map>`.
- Rekenregels: centen als integers, btw in basispunten, omzet bij uitlevering, COGS gewogen gemiddelde, inkoop niet als kosten (alleen via COGS), financiering buiten omzet. Mutaties/betalingen onveranderlijk (triggers); idempotentiesleutels + controle op identieke invoer binnen 10 min.
- Eigen formulierparser (`src/formparser.js`): express.urlencoded(extended) maakte van `qty[<regel-id>]` een ingedikte array → regel-id's kwijt. Niet terugzetten.

## Checkout-analyse + verzending gelijkgetrokken (25 nov 2026)
- Live thema = **Black Friday-thema (211058753885)**, door eigenaar gepubliceerd 23 nov ±18:55. Niet bewerken (live). Kerst-thema en v19 wel.
- Checkout-funnel (90 dgn): 52 sessies in checkout → 15 afgerond; **mobiel 28 → 3 (11%)**, desktop 24 → 12 (50%); België 10 → 1. 17 verlaten checkouts, o.a. 4× één sample (€19,45–20,90 incl. €4,95 verzending), BE/HR met €0 btw.
- **Luxus Aroma-verzendprofiel had weer 6 varianten** (4 kerst-giftsets + Marwa) → €9,45 verzending bij combinatie. Teruggezet naar Algemeen profiel (akkoord eigenaar); Luxus-profiel 0. Gecontroleerd met draftOrderCalculate: NL/BE/DE €4,95.
- **Overige EU: €12,95 → €6,95** (eigenaar), en automatische korting 2247121305949 heet nu "Gratis verzending DE, overige EU en CH vanaf €60" met alle EU-landen + CH. Buiten EU (€19,95, CH gratis vanaf €60) blijft zoals het is (keuze eigenaar), hoewel Luxus/OrientFragance niet buiten de EU leveren.
- Regels nu: NL €4,95 gratis ≥€50 · BE/DE €4,95 gratis ≥€60 · overige EU €6,95 gratis ≥€60 · CH €19,95 gratis ≥€60 · overige landen €19,95.
- Kerst-thema + v19: `main-collection-banner`, `maison-hero-showcase`, `cart-drawer` (EU-lijst `das_eu`/`hs_eu`, winkelmandregel "Verzending €6,95 · gratis vanaf €60") en `product.json` verzendtab ("Overige EU-landen: €6,95, gratis vanaf €60.") + DE/FR/EN-vertalingen geregistreerd. **Live BF-thema toont in de verzendtab nog "Overige EU-landen: €12,95"** tot Kerst-thema live gaat (1 dec).
- Leverancier-verzendkosten (Syncee-profielen): Luxus Aroma €4,50 NL/BE/EU, €4,20 DE/AT (geen levering buiten EU); **OrientFragance (OIFRA, 15 producten) €14,50–21,50 NL, €14,88+ BE** → verlies ±€10 per OIFRA-bestelling bij €4,95; Dripswag (DRIP, 6) NL €7, EU €10, Amerika €20; FBS NL/BE €8,20. Prijzen niet aangepast (eigenaar beslist).
- Beleid: nog steeds geen `write_legal_policies`. Nieuwe set in `beleid-2026-11-25/` (verzendbeleid met nieuwe tarieven + GLS). Live beleid noemt nog BE €6,95/€75, NL gratis €60, 2724SL, info@daralscents.nl. Na plakken DE/FR/EN-vertalingen bijwerken.
- Na elke Syncee-import blijft het nodig: Luxus- (en andere app-)profielen op 0 varianten controleren.
- Live checkout-doorloop in aparte sessie (omgeving "dar-al-scents" met toegang tot daralscents.nl); Shopify blokkeert geautomatiseerde checkout-bezoeken.
- Live BF-thema: verzendtekst-wijzigingen (EU €6,95) zijn opgeslagen als versie (commit bc7c5a7…) maar **nog niet gepubliceerd** (theme_publish vraagt expliciet ja van eigenaar; vraag stond open op 29 nov). Kerst-thema en v19 bevatten ze al.
- 30 nov: publiceren van de BF-wijzigingen geweigerd door Shopify ("changed_on_shopify" op config/settings_data.json en templates/page.json; versie op Shopify gewijzigd na de werkkopie). Niet geforceerd; BF eindigt 30 nov, Kerst-thema (met dezelfde verzendteksten) gaat 1 dec live.
- Verzendmethoden DE en "International" hernoemd van "Standard" naar "Standaard" (alle zones nu "Standaard").
- Live checkout-rapport: `checkout-analyse/LIVE-2026-11-25.md` + screenshots. Goed: tarieven/drempels kloppen, 21% btw ook voor BE/DE, Bancontact zichtbaar voor BE, WELKOM10 en samplepakket werken. Open: beleid plakken (eigenaar), iDEAL als eerste betaalmethode i.p.v. Klarna en **fooi uitzetten** (beide alleen in admin: Instellingen → Betalingen / Afrekenen), upsell verschijnt niet bij eerste toevoeging aan lege mand (script niet geladen bij lege mand), mobiele winkelmand: productregel afgesneden door verzekeringsblok, mobiele productpagina: geen titel/prijs boven de vouw (BF-strook), EN/DE-winkelmandteksten nog NL, BF-aftelklok "1dagen".

## Dashboard: wekelijkse Shopify-update (30 nov 2026)
- Nieuw in dashboard: migratie `002_shopify_sync.sql` (variants.shopify_variant_id, sale_lines.shopify_line_id, tabellen shopify_syncs en shopify_seen), service `src/services/shopifySync.js`, scherm *Importeren → Shopify-update* (upload → voorbeeld via dryRun → verwerken), script `scripts/shopify-bundle.js`, werkwijze `dashboard/docs/shopify-export.md`. 32 tests + browsertest groen.
- Matching: Shopify-variant-ID, anders SKU (alleen als die SKU niet ook bij een ACTIEF Shopify-product hoort: Shopify heeft gearchiveerde Fragra-dubbelingen met dezelfde SKU), anders `SHOP-<id>`. Actieve producten eerst. Bestellingen op extern ordernummer "Shopify #xxxx". Dropshipping: voorraad wordt bij uitlevering automatisch ingeboekt tegen voorkeursinkoopprijs.
- Eerste update `shopify-update-2026-11-30.json`: #1018 (Momento, betaald, nog niet verzonden) en #1019 (Liquid Gold, uitgeleverd), 9 prijsverlagingen in Shopify sinds 18 nov. Getest op kopie van de op 18 nov opgeleverde database; tweede keer verwerken = 0 wijzigingen.
- Eigenaar moet de nieuwe dashboardcode downloaden en zijn map `dashboard/data` meenemen (migratie draait automatisch bij start).

## Voorraadsynchronisatie Syncee (30 nov 2026)
- Eigenaar wil dat Claude de voorraadsync Syncee → Shopify bijhoudt. Claude heeft geen Syncee-toegang (geen connector in register, geen API; site niet bereikbaar vanuit container). Controle dus via Shopify-inventoryLevels.updatedAt.
- **Bevinding 30 nov: Luxus Aroma-voorraad (LUAR, 58 producten) is sinds 3 okt ±22:30 niet meer door Syncee bijgewerkt** (daarvoor bijna elke nacht ±22:30); latere updates alleen door eigen bestellingen. OrientFragance (OIFRA) synchroniseert nog (18 en 28 nov ±06:15). Eigenaar moet in Syncee de Luxus-koppeling/voorraadsync controleren.
- Locatie 'Lammerweide 11' (108656886109): 28 actieve samples + 15 grote flessen op 0, niet bijgewerkt sinds 3 sep/3 okt (Syncee werkt deze locatie niet bij).
- Wekelijkse taak trig_01XuiwtkQe48q1XQLqvqp6qf (ma 07:43 NL) doet nu ook de voorraadcontrole per leverancier. Voorraad alleen zelf zetten (inventorySetQuantities op Syncee-locatie) als de eigenaar een voorraadlijst/feed van de leverancier aanlevert en akkoord geeft.

## Wekelijkse update 7 dec 2026
- Bestand `dashboard/updates/shopify-update-2026-12-07.json` (bestellingen sinds 18 nov + alle 123 producten). Proefverwerking: 1 nieuwe bestelling (#1020, 3 dec, web, €48,85: CDN Intense Man + 9PM Night Out sample), #1018 (Momento) nu verzonden (6 dec). Geen nieuwe producten, dubbelingen of archiveringen. De database van 18 nov/update 30 nov was niet meer in de container: voortaan elke update in `dashboard/updates/` bewaren (basis voor de volgende proefverwerking).
- Voorraad: Luxus-feed draait wél ('s nachts ±22:30: kerst-giftsets LA-XMAS26-* bijgewerkt 4–6 dec), maar de ±50 oudere LUAR-producten zijn sinds 3 okt niet meer door Syncee bijgewerkt (alleen bij eigen bestellingen) → waarschijnlijk in Syncee losgekoppeld van de Luxus-feed. OIFRA laatste wijziging 28 nov, DRIP 29 nov, FBS 21 nov (bij weinig voorraadwijziging normaal). 15 actieve producten volledig uitverkocht; 28 samples op Lammerweide 11 nog steeds 0. Verzendprofielen: Luxus/OIFRA/DRIP/FBS 0 varianten; NR Perfumes 1 (gearchiveerde VIRTUS, onschadelijk).

## Kerst-thema live + kerstacties (7 dec 2026)
- Eigenaar heeft het Kerst-thema (211058950493) op 3 dec gepubliceerd; gecontroleerd 7 dec (homepage desktop/mobiel, productpagina, Dames-collectie, verzendteksten): in orde. BF-kortingen vanzelf beëindigd.
- Marge per stuk (netto − inkoop − 3% betaalkosten, excl. verzending leverancier): samples ±€9,70; grote flessen meestal €2–6; kerst-giftsets ≤€1 (Luxe Giftbox −€0,85); OIFRA kost €14,50+ verzending per zending → buiten acties.
- **Kortingen (akkoord eigenaar), 8 dec 00:00 – 24 dec 23:59:**
  - "Kerst: 6 samples voor €39,95" (DiscountAutomaticNode/2319507423581): 58,25% op 53 sample-varianten (geen OIFRA), min. 6 stuks; combineert alleen met verzending (Shopify kiest de beste van samplepakket/samplebox). Marge ±€13,80 per box.
  - "Kerst: gratis sample vanaf €60" (DiscountAutomaticNode/2319507915101, BXGY): koop voor €60 aan flessen (59 varianten: LUAR/DRIP/FBS, geen OIFRA, geen giftsets) → 1 sample (zelfde 53) 100% gratis, 1× per bestelling; combineert met product- en verzendkortingen. Klant moet de sample zelf in de mand leggen.
- **Live Kerst-thema aangepast en gepubliceerd (7 dec ±13:00, akkoord eigenaar)**: `snippets/maison-x-t.liquid` nieuwe sleutels promo_on (alleen 8–24 dec, op 'now'), box, box_s, box_unsure, box_need, box_ok, gift_need, gift_pick, gift_ok, gift_note; g_samples/g_samples_s/unsure tonen tijdens de actie de samplebox (cadeaugids-tegel, hero). `snippets/cart-drawer.liquid`: blok "Kerstacties" vóór de besteldeadline (nog X samples tot 6 / samplebox toegepast; nog €X aan flessen tot gratis sample / kies je gratis sample / toegepast; zelfde regels als de korting). `sections/header-group.json` aankondiging announcement_x2: "Kerst: 6 samples voor €39,95 · gratis sample bij €60 aan flessen" (DE/FR/EN geregistreerd; staat al vanaf 7 dec middag zichtbaar). Getest met tijdelijk vervroegde startdatum + screenshot.
- Nieuwe producten tot 24 dec: sample-variant ook aan beide kerstkortingen toevoegen (en fles aan de 'koop'-lijst van de gratis-sample-korting).
- **Test 8 dec (draftOrderCalculate, `acceptAutomaticDiscounts: true` nodig, anders worden automatische kortingen genegeerd)**: beide kerstkortingen ACTIVE. Samplebox: 6 × €15,95 gaf eerst €39,96 (Shopify rondt korting per regel naar beneden af) → percentage 0,5825 → **0,5831**: nu €39,90. Gratis sample: Asad Elixir + Yara (€61,90) + sample → sample €0 ✓. Giftset + fles (€22,95 telt) → geen gratis sample ✓. 2 OIFRA-flessen (€79,90) → geen gratis sample ✓. 3 samples → samplepakket **€25,02** (0,4775 met afronding; eerder €24,99) → op verzoek eigenaar naar **0,4778**: 3 samples nu €24,99 (getest, ook 3× dezelfde sample).

## Analyse + kerstmail + sample-melding (12 dec 2026)
- Analyse 1–12 dec: 80–175 sessies/week; 3 orders (#1020–#1022, alle NL, ±€50); kerstkortingen nog niet gebruikt. NL mobiel 7% conversie; BE mobiel 54 sessies, 0 add-to-cart (landen vaak op FR Mykonos-pagina's met grote fles "uitverkocht" door stilstaande Luxus-sync). Social 8 sessies. /en/pages/b2b + /en ±29 bot-sessies (VS/Maleisië). BF-mails in Klaviyo zijn nooit verstuurd (concept).
- **Sample-melding (live Kerst-thema, gepubliceerd 12 dec, akkoord eigenaar)**: `snippets/maison-pdp-alt.liquid` toont bij uitverkochte grote fles + beschikbare sample een blok "Leer de geur eerst kennen" + knop "Kies de sample · €15,95" (`?variant=`) en tijdens 8–24 dec een link "Kerstsamplebox: 6 samples voor €39,95" (4 talen). Op 13 dec (verzoek eigenaar) ook in **v19 (210893996381, gewone thema, niet live)** opgeslagen, zonder kerstlink maar met link "3 samples naar keuze voor €25" (4 talen); screenshot Mykonos gecontroleerd. Na kerst v19 weer publiceren → melding blijft.
- **Kerstmail als concept in Klaviyo**: campagne 01M9ND3JK4649M11JBMKCM51GX "Kerst 2026 – Kerstsamplebox + gratis sample (concept)", lijst Email List TFJL6r, afzender/reply-to daralscents@gmail.com, template Sm68UZ (groen/goud, samplebox + gratis sample + cadeaulinks + deadline 18 dec, UTM kerst2026). Onderwerp "🎄 6 samples voor €39,95 – het perfecte kerstcadeau". **Eigenaar verstuurt zelf.**

## Wekelijkse update 14 dec 2026
- Bestand `dashboard/updates/shopify-update-2026-12-14.json` (bestellingen gewijzigd sinds 5 dec + 123 producten). Proefverwerking op basis van update 7 dec: 4 nieuw (#1017 BE volledig terugbetaald → geannuleerd; #1021 Hawas Ice €54,94 en #1022 Yara Giftset €49,90 uitgeleverd; #1023 CDN Intense Man + Rayhaan Elixir €57,90, betaald, nog niet verzonden), geen nieuwe producten/prijswijzigingen/waarschuwingen.
- **Voorraad: 13 dec ±07:45 heeft Syncee de oudere Luxus-producten (LUAR) voor het eerst sinds 3 okt weer bijgewerkt** (niet door bestellingen): o.a. Momento 51→0, CDN Intense Man 12→0 (net besteld in #1023!), Limoni, Eclaire Pistache, Emper, Hawas Eclat, Mykonos Dreamscape 50ml, Royal Blend Sequoia en sample Reflection Elixir → 0; Rayhaan Elixir 10, Jean Lowe Vibe 5, Nusuk Raheeq 5, Obsidian 5, sample Marwa 5. Kerst-giftsets nog steeds nachtelijk (±22:30). OIFRA laatste wijziging 28 nov, DRIP 29 nov, FBS 21 nov. ±22 actieve producten volledig uitverkocht. Verzendprofielen: alleen NR Perfumes 1 (gearchiveerde VIRTUS).

## Collecties opnieuw gesorteerd + Yara Elixir (17 dec 2026)
- 24 handmatige collecties opnieuw gesorteerd (regel van 2 nov: grote fles op voorraad → bekendheid → voorraad; dan alleen sample; dan uitverkocht; dan concept/gearchiveerd; Samplepakket op samplevoorraad). Niet aangeraakt: giftset, sprays, bundels.
- **Yara Elixir (DRIP, 16630229107037)** weer ACTIVE + gepubliceerd op 6 kanalen (Online Store, POS, Shop, Inbox, Headless, TikTok). Stond sinds 14 okt op concept (door Claude Connector in ander gesprek, waarschijnlijk wegens 0 voorraad); heeft sinds 29 nov 2 op voorraad. Enige Yara Elixir met voorraad + leverancier; LUAR-versie (16473997050205, betere marge) gearchiveerd met 0 voorraad. Regel eigenaar: bij dubbele producten de versie met leverancier/voorraad en hoogste marge laten staan. Marge DRIP ±€3,45 vóór DRIP-verzendkosten (€7 NL).
- Bekendheidsscore Yara Elixir = 8.

## Verzending tijdelijk €9,95 / gratis vanaf €75 (17 dec 2026)
- Aanleiding: Luxus Aroma rekent **tot januari €12,89 verzending per zending** (was €4,50). Eigenaar wilde eerst prijzen verhogen; berekening (`prijzen/luxus-minimale-marge-2026-12-17.csv`): voor dezelfde marge +€10,50 per stuk, voor minimale marge +€5–10 per fles. Eigenaar: "doe wat jij denkt beste is" → **productprijzen NIET aangepast**, verzending verhoogd (kost per bestelling, niet per product).
- Algemeen profiel: NL, BE, DE en EU-zone **€9,95** (waren €4,95 / €4,95 / €4,95 / €6,95). International (€19,95) ongewijzigd.
- Gratis-verzendkortingen naar **€75**: NL (2306575794525), BE (2306181759325), DE/overige EU/CH (2247121305949); titels aangepast.
- Gecontroleerd met draftOrderCalculate: NL en BE 1 fles → €9,95; 3 flessen €83,85 → verzending €0.
- Live Kerst-thema (211058950493) aangepast + gepubliceerd: aankondigingsbalk, collectiebanner, hero-showcase, winkelmand (drempel 7500; let op: `das_xb >= 6000` in cart-drawer is de kerst-gratis-sample-drempel, NIET verzending), `maison-t` trust_free, homepage hero-meta + service-tekst, homepage-SEO-omschrijving, chat-assistent (footer-group), productpagina-verzendtab. DE/FR/EN-vertalingen geregistreerd.
- Marge bij €9,95/€75: losse fles ±€0 (minimaal), samples +€4,75, orders €75–95 ±−€2,44 tot +€0,77.
- **Terugzetten zodra Luxus weer €4,50 rekent (januari)**: tarieven €4,95 (NL/BE/DE) en €6,95 (EU), kortingen NL €50 / BE+DE+EU+CH €60, en dezelfde themateksten + vertalingen terug. Beleid (verzendbeleid) noemt dit niet; eigenaar plakt nog steeds zelf.
- Ook **v19 (210893996381, gewone thema)** heeft dezelfde verzendteksten + vertalingen (commit 3304295…), zodat het na kerst klopt. Herinnering ingepland: 4 jan 2027 09:17 (trig_01VbtawCY955bqbL6rRdUTbN) om te vragen of Luxus weer €4,50 rekent en dan terug te zetten.

## Eigen stijl na kerst (17 dec 2026) – thema v19 (210893996381), niet live
- Eigenaar koos na 3 voorproefjes (artifact "Dar Al Scents – homepage na kerst", RCJcdbagpsbqdgPzpseXp1) de **eigen stijl**: ivoor #F6F1E8, zand #ECE4D6, oudbruin #2E211A, saffraan #D9A55B, label-goud #7A5219; Marcellus (koppen, gewone schrijfwijze; HOOFDLETTERS alleen grote openingskop/labels) + Jost. **Niet lijken op Oduree** (geen schuine accentwoorden, geen actielabels, geen sterren). **Geen Arabische tekst** buiten het logo. Zie `DESIGN.md` in het thema.
- Nieuwe geurfamilie-collecties (handmatig, gesorteerd, op Webshop + Shop; nog geen DE/FR/EN): `oud-kruiden` 730324500829 (38), `zoet-gourmand` 730324533597 (28), `fris-fruitig` 730324566365 (43), `bloemig` 730324435293 (17). Indeling uit Geurwijzer-families (oriental/kruidig, gourmand, fris/fruitig, bloemig). Nieuwe producten handmatig toevoegen.
- Thema v19: `assets/das-eigen.css` (geladen in `maison-head`, + Marcellus-font), nieuwe secties `das-hero` (Probeer eerst. Kies dan je fles.), `das-families`, `das-products` (fles- en sampleknop, voegt direct toe aan winkelmand; producten met leverbare sample eerst; collectie `all`), snippet `das-t` (4 talen). Homepage: das_hero → das_fam → das_prod → story ("Alleen originele parfums.") → service; oude secties uitgezet (niet verwijderd). Header zonder land/taalkeuze. Footer oudbruin, "Volgen op Shop" uit, nieuwsbrief in footer, kolom Shop = geurfamilies. "Powered by Shopify" uit `footer.liquid`.
- **Iconen i.p.v. emoji's** (eigenaar): `maison-icon` + mail/instagram/form/box/shield/check; `multicolumn` kreeg instelling "Icoon"; contactpagina en page.json gebruiken iconen; 🎉 in winkelmand → vinkje; ❄️/✨ weg.
- Menu (hoofdmenu) NIET aangepast (gedeeld met live site). Open: DE/FR/EN-vertalingen van nieuwe homepageteksten/collecties; product- en overige pagina's nog in oude opmaak met nieuwe kleuren/letters. Eigenaar publiceert v19 na 24 dec.

## Wekelijkse update 21 dec 2026
- Bestand `dashboard/updates/shopify-update-2026-12-21.json` (bestellingen gewijzigd sinds 12 dec + 123 producten). Proefverwerking op basis van 7 + 14 dec: #1024 nieuw (19 dec, Jean Lowe Vibe, €39,90 incl. €9,95 verzending, betaald, fulfilment ON_HOLD in Shopify), #1023 achteraf gewijzigd in Shopify (+1 Riiffs Liquid Gold €42,95, extra betaling 15 dec; een dubbel toegevoegde regel geannuleerd) en uitgeleverd 14 dec → nu €100,85. Yara Elixir (weer actief) als product toegevoegd; kostprijs Ana Abiyedh (FBS) 18,88 → 20,56.
- **Dashboardcode**: `shopifySync.addNewLines` voegt regels toe die na de bestelling in Shopify zijn bijgekomen (zolang de verkoop niet is uitgeleverd) + extra betaling; geannuleerde regels die nooit geboekt waren geven geen waarschuwing meer. Test toegevoegd (33/33 groen). Werkwijze: padding-alias om antwoorden als bestand te krijgen (`docs/shopify-export.md`).
- Voorraad 21 dec: Luxus (LUAR) synchroniseert weer (laatste niet-bestelling-update 20 dec 10:52, Khamrah Waha → 0); OIFRA laatste wijziging 28 nov, DRIP 29 nov (kan ook betekenen: geen voorraadwijziging). 47 actieve varianten op Lammerweide 11, allemaal 0. 23 actieve producten volledig uitverkocht. App-verzendprofielen leeg (alleen NR Perfumes: gearchiveerde VIRTUS).

## Wekelijkse update 28 dec 2026
- Bestand `dashboard/updates/shopify-update-2026-12-28.json` (bestellingen gewijzigd sinds 19 dec + 123 producten). Proefverwerking op basis van 7/14/21 dec: #1025 nieuw (24 dec, Rayhaan Elixir, €38,90, betaald, ON_HOLD), #1024 uitgeleverd (23 dec). Geen nieuwe producten, prijs-/kostprijswijzigingen of waarschuwingen.
- Voorraad: LUAR laatste sync 26 dec 18:25, FBS 26 dec 20:05; DRIP 29 nov (11 dec alleen bestelling), OIFRA 28 nov. Rayhaan Elixir 100ml → 0 direct na #1025 (leverancier mogelijk uitverkocht: eigenaar #1025 controleren). Vulcan Feu 100ml en Obsidian → 0. 24 actieve producten volledig uitverkocht; 47 varianten op Lammerweide 11 allemaal 0. App-verzendprofielen leeg (alleen NR Perfumes: gearchiveerde VIRTUS).

## Eigen stijl: productpagina's + vertalingen (29 dec 2026) – v19 (210893996381), niet live
- Productpagina in eigen stijl (`assets/das-eigen.css`, blok "Productpagina"): titel in Marcellus, prijs groter, ronde maatknoppen (oudbruin geselecteerd), ronde aantal-/koopknop (hover saffraan), zandkleurige foto's/thumbnails, tabbladen in Marcellus, Judge.me-vakjes zand i.p.v. groen + sterren saffraan. `sections/main-product.liquid` (description-blok): 💡 in productteksten wordt bij weergave vervangen door lampje-icoon (`maison-icon` 'tip'); productdata zelf niet gewijzigd (80 producten hebben "💡 Dar Al Scents tip"). Menu desktop altijd op één regel (DE/FR liepen over 2 regels). Commits 3e723fa…, + menu-fix.
- Vertalingen DE/FR/EN geregistreerd: 28 themateksten (homepage das_hero/das_fam/das_prod/story, footer shop-kolom met /de|/fr|/en-links + nieuwsbriefkop, contact- en page.json-titels) en de 4 geurfamilie-collecties (titel, tekst, SEO; handles NL). Gecontroleerd: /de homepage, /fr/collections/oud-kruiden.
- Niet vertaald: aankondiging "Gratis tester bij elke bestelling" (announcement_pcRaNC, niet in gebruik).

## Collectiepagina's strak + livegang v19 gepland (29–31 dec 2026)
- Eigenaar: "doe het 1 januari … vanaf 00:00" → herinnering trig_0172bko7YH2DAwu2WwZwugZx (1 jan 2027 00:00 NL) publiceert v19 (210893996381) na laatste screenshots. Daarna werkthema = 210797101405.
- Eigenaar: "pagina van parfums echt super clean". In v19, `collection.json` + dames/heren/unisex-templates: snelknoppen uit (quick_add none), "Bekijk ook"-collectielijst en nieuwsbrief uit (nieuwsbrief zit al in footer), nieuwe sectie `das_fam` (geurfamilies, kop "Zoek verder op geurfamilie") direct onder het grid. CSS-blok "Collectiepagina's" in `das-eigen.css`: titel Marcellus, rustige beschrijving, vertrouwensregel als één rij met dunne saffraan streepjes, kaarten zand met hele flesfoto, merklabel goud, naam max. 2 regels (gelijke hoogte), notities klein/grijs, alleen "Uitverkocht"-badge. Rasterafstand via Dawn-variabelen (`--grid-desktop-horizontal-spacing`), niet met gap (gaf 3 kolommen). Commit 3d9bc12…. DE/FR/EN van das_fam in de 4 templates geregistreerd (max. 100 sleutels per translationsRegister-call).

## v19 (eigen stijl) live – 1 jan 2027
- 31 dec (eigenaar: "homepage, b2b en elke andere pagina ook zo strak"): B2B-/reviewpagina (`sections/main-page-b2b.liquid` vervangt bij weergave de inline stijl van de pagina-inhoud: oudbruin kopblok zonder schuine tekst, zandkleurige vakken, 📧/📞 → iconen, merkenlijst zonder Faris/Nusuk; paginadata zelf niet gewijzigd), Over ons (`templates/page.json`: koppen niet vet, foto zonder overlap, merken Lattafa/Rasasi/Armaf/French Avenue/RIIFS, slotfoto Momento i.p.v. blauw logoblok), zwevende knoppen (WhatsApp + assistent) klein en rond zonder tekst, koppen/kaarten overal Marcellus/zand. Commits cf38e31…, 05d0d30…. Contactpagina 1 jan afgemaakt in live v19 (nieuwsbrief uit, kaartkoppen Marcellus, ronde oudbruine verzendknop; commit 2d1a375…, gepubliceerd na akkoord eigenaar). Vertalingen van gewijzigde page.json-koppen kunnen als 'verouderd' staan.
- **1 jan 2027 ±00:00: v19 (210893996381) gepubliceerd door Claude (opdracht eigenaar 29 dec). Live = v19. Werkthema is nu 210797101405**: eerst gelijktrekken met v19 vóór nieuwe wijzigingen. Kerst-thema 211058950493 staat weer unpublished.

## Verzending tussentarief €6,95 / gratis vanaf €60 (1 jan 2027)
- Analyse 17 dec–1 jan (bij €9,95/€75): 469 sessies, add-to-cart 3,8% (was 6,9% bij €4,95), 8 checkouts, 2 orders (beide ±€30, betaalden €9,95); 3 verlaten checkouts Yara Elixir €31,95 → €41,90. BE 80 sessies 0 checkout, FR 62 sessies 4 checkouts 0 orders, VS 79 = bots. Eigenaar koos tussentarief.
- Algemeen profiel NL/BE/DE/EU-zone **€6,95**; gratis-verzendkortingen NL/BE/DE+EU+CH naar **€60** (titels aangepast). Getest: 1 fles NL en BE → €6,95.
- Live v19: alle verzendteksten (aankondiging, banner, hero-showcase, winkelmand drempel 6000 + notitie, maison-t, homepage meta/service/SEO, assistent, productpagina-tab) → €6,95 / €60, commit 9b30423…, gepubliceerd; DE/FR/EN-vertalingen (15) geregistreerd.
- Herinnering 4 jan (trig_01VbtawCY955bqbL6rRdUTbN) blijft: als Luxus weer €4,50 rekent → €4,95, gratis NL €50 / rest €60.
- Judge.me-reviewvakjes (1–2 jan 2027, live v19, commit bd2b5d3…): widget gebruikt nu `jm-`-klassen (`.jm-review-widget .jm-product-variant-card` enz.), niet `jdgm-rev__…`. CSS-blok "Reviews" in `das-eigen.css`: productvakje zand zonder ronding, koppen Marcellus, sterren saffraan, geverifieerd-badge saffraan rand, knoppen oudbruin rond, `--jdgm-*`-variabelen overschreven (ook schrijf-review-venster). Groen (#108474) staat nog in de Judge.me-app-instellingen: kan de eigenaar daar ook op oudbruin zetten.
- Mobiele productpagina gecontroleerd (2 jan 2027, live v19, commit afe59ad…): vaste koopbalk onderaan (`m-sbb`, sinds 31 okt) kwam nooit in beeld doordat Dawn's `scroll-trigger animate--slide-in` een transform op `.product__info-wrapper` achterlaat (fixed-element zit dan vast aan die wrapper) → in `das-eigen.css` transform/animatie uit op die wrapper. Koopknop nu oudbruin (`body .product-form__submit.button`, won eerst het zwarte vangnet uit `maison-apps.css`), knop in koopbalk rond/oudbruin, WhatsApp- en assistentknop schuiven omhoog zodra de koopbalk zichtbaar is. Getest met Playwright (iPhone 13) op de live site.
- Let op: Klaviyo-pop-up (WELKOM10) staat live en verschijnt op mobiel na een paar seconden over de productpagina.
