# Klaviyo – overdracht (stand 21-12-2026)

## Gedaan
- Pop-up WELKOM10: v3 (form `Te8kCb`) live en gecontroleerd op desktop/mobiel. Oude versies `TrJ5jq` en `Ue9UPM` offline (concept, niet verwijderd).
  - Let op bij Klaviyo-knoppen: `styles.color` = knopkleur, `styles.background_color` = rand eromheen (op null laten). Elk blok in een eigen rij.
- Kerstcampagne `01M9ND3JK4649M11JBMKCM51GX`: tekst aangepast ("uiterlijk vrijdag 18 december", "normaal tot €95,70"), ingepland 17-12 18:00 (NL). **Nog controleren of hij verstuurd is.**
- Template vertragingsmail: `WLR7mB` ("Kerst 2026 – Update levertijden (feestdagen)"). Voorbeeld: `mail-levertijden-voorbeeld.png`.

## Nog te doen: vertragingsmail
De eigenaar heeft akkoord gegeven op klaarzetten + versturen. Omdat 18 december voorbij is, moet eerst de tekst aangepast:
- Blok "Nog iets bestellen voor kerst?" vervangen door: "Bestellingen die nu binnenkomen versturen we zo snel mogelijk, maar door de drukte kunnen we levering vóór kerst helaas niet meer garanderen." (ook in de platte tekst).
- Segment maken (één conditiegroep, OR): Placed Order (`YyDCva`) in laatste 30 dagen OF Checkout Started (`XVCzSx`) in laatste 14 dagen OF lid van lijst `TFJL6r`.
- Campagne: onderwerp "Een kleine update over je bestelling rond de feestdagen", preview "Door de kerstdrukte kan je pakket iets langer onderweg zijn.", afzender daralscents@gmail.com, reply-to info@daralscents.nl, smart sending uit (throttling_type NONE).
- Verzendmoment: zo snel mogelijk; eerst bevestigen met de eigenaar nu de datum verschoven is.

## Overig open
- DNS-records voor send.daralscents.nl (sending domain 3493279) staan er nog niet in.

## Update 21 december 2026
- Kerstcampagne "Kerst 1" is op 17 dec 18:00 verstuurd: 10 ontvangers, 3 opens, 0 kliks/conversies.
- Levertijdenmail: template WLR7mB aangepast (deadline 18 dec vervangen door "Nu nog bestellen? … levering vóór kerst niet meer garanderen").
- Segment S8dQpe "Kerst 2026 – besteld, checkout of ingeschreven" (16 profielen bij aanmaak).
- Campagne 01MAC4BZ37F0E3ADPYJNPCGANW "Kerst 2026 – Update levertijden" ingepland op 21 dec 18:00 (NL), smart sending uit.
