# Minimale prijs per Luxus-variant bij leveranciersverzending €12,89 (tot jan 2027)
# Aanname: losse bestelling van 1 stuk, NL, 21% btw, 3% betaalkosten;
# klant betaalt €4,95 verzending onder €50 (gratis vanaf €50 NL).
import math, csv
S=12.89; MIN=1.00  # minimaal €1 winst per bestelling
rows = """French Avenue Liquid Brun EDP|100ml|34.95|20.99|0
French Avenue Liquid Brun EDP|Sample|15.95|2.99|0
Riiffs Momento Extrait|100ml|31.95|16.99|0
Lattafa Ana Abiyedh Passion|60ml|27.95|14.99|0
French Avenue Azzure Aoud|100ml|29.99|17.99|0
Lattafa Pride Art of Arabia I|100ml|39.95|26.99|0
Armaf Odyssey Mega|100ml|27.95|18.99|0
FA Liquid Brun Limited|150ml|47.95|29.99|0
FA Vulcan Black Friday Ed.|100ml|44.99|24.99|0
FA Vulcan Feu|100ml|40.95|24.99|11
Rasasi Hawas Ice|100ml|49.99|29.99|32
Lattafa Khamrah Waha|100ml|42.95|29.99|6
Lattafa Musamam Black Intense|100ml|38.95|27.99|0
Rasasi Hawas Malibu|100ml|33.95|20.99|6
Armaf Odyssey Limoni|100ml|27.95|14.99|0
Rasasi Hawas Kobra|100ml|37.95|25.99|0
Rayhaan Pacific Men|100ml|27.95|15.99|16
Rasasi Hawas Tropical|100ml|36.95|26.99|11
Rasasi Hawas Fire|100ml|37.95|26.99|0
Riiffs Freeze|100ml|27.95|18.99|259
Rasasi Hawas Eclat|100ml|30.95|22.99|0
Armaf CDN Intense Man|105ml|28.95|20.99|0
Afnan 9PM|100ml|29.99|20.99|0
FA Chronicles|80ml|34.95|25.99|9
Rasasi Hawas Reina|100ml|38.95|28.99|37
MA Mysterious Amber|80ml|28.95|12.65|0
Lattafa Eclaire Pistache|100ml|29.95|18.99|0
Afnan 9PM Elixir|100ml|37.95|26.99|0
Emper Shinning City|100ml|29.95|11.99|0
Armaf CDN Overdose|105ml|49.95|29.99|15
Armaf CDN Bling|75ml|32.95|20.99|31
FA Vulcan Baie|100ml|35.95|22.99|0
Lattafa Eclaire Banoffi|100ml|40.95|28.99|0
Rayhaan Elixir|100ml|28.95|16.99|10
Afnan 9PM Night Out|100ml|44.95|32.99|0
MA Jean Lowe Azure|100ml|29.95|17.99|11
FA Essence De Blanc|100ml|31.95|19.99|0
Mykonos Reflection Elixir|50ml|40.95|28.99|0
Mykonos Dreamscape|50ml|40.95|28.99|0
FA Royal Blend Sequoia|100ml|32.95|20.99|0
Mykonos Inception|50ml|40.95|28.99|0
MA Jean Lowe Vibe|100ml|29.95|17.99|5
MA Jean Lowe Verde Aura|100ml|30.95|18.99|0
MA Jean Lowe Summer Vibes|100ml|30.95|18.99|0
Nusuk Raheeq|100ml|29.95|17.99|5
Khadlaj Vanilla Dunes|100ml|25.95|13.99|0
Lattafa Nebras Elixir|100ml|41.95|29.99|0
Riiffs Liquid Gold|100ml|42.95|33.99|87
Lattafa Fahad|80ml|35.95|23.99|71
Riiffs Prive Rose|100ml|29.95|17.99|0
Rayhaan Obsidian|100ml|29.95|17.99|3
Volare Esta Fleur|100ml|30.95|18.99|0
Arabiyat Marwa|100ml|41.95|29.99|16
Giftset Gourmand Winter Unisex|set|50.95|38.99|8
Giftset Winteravond Heren|set|49.95|37.99|1
Luxe Giftbox|set|62.95|50.99|6
Giftset Dames Duo|set|53.95|41.99|12
Samples (alle, 2,99 inkoop)|Sample|15.95|2.99|-
Samples Banoffi/Elixir/9PM NO|Sample|14.95|2.99|-
Riiffs Liquid Gold|Sample|15.95|3.99|60""".splitlines()
def profit(p,c,ship=S):
    fee = 4.95 if p<50 else 0
    rev=(p+fee)/1.21 - 0.03*(p+fee)
    return rev - c - ship
def minprice(c):
    p=9.95
    while profit(p,c) < MIN: p+=1
    return p
out=[]
for r in rows:
    t,v,p,c,st=r.split('|'); p=float(p); c=float(c)
    mp=minprice(c)
    out.append((t,v,p,c,st,round(profit(p,c,4.50),2),round(profit(p,c),2),max(mp,p),round(max(mp,p)-p,2)))
w=csv.writer(open('luxus-minimale-marge-2026-12-17.csv','w'))
w.writerow(['product','variant','prijs nu','inkoop','voorraad','winst nu (4,50)','winst bij 12,89','minimale prijs (>= €1 winst)','verhoging'])
w.writerows(out)
for o in out: print(f"{o[0][:30]:30} {o[1]:6} {o[2]:6.2f} nu {o[5]:6.2f} straks {o[6]:6.2f} -> {o[7]:6.2f} (+{o[8]})")
