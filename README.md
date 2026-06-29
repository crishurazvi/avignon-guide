# Avignon · Cité des Papes — ghid-documentar interactiv

Un site static, gata de urcat pe GitHub Pages: ghid narat al Avignonului, hartă interactivă cu traseul zilei, carusele de imagini care se populează automat, link-uri către site-urile oficiale și un planificator live care îți arată — în funcție de ora curentă — unde ar trebui să fii și cât timp ți-a mai rămas din zi.

## Ce conține

- **Hero + intro narativ** — povestea orașului papal
- **Hartă interactivă** (Leaflet + OpenStreetMap) cu cele 9 obiective numerotate în ordinea de vizitare și traseul de mers
- **9 secțiuni de obiectiv**, fiecare cu: poveste, „ce vei vedea”, info practic 2026, badge gratuit/bilet, link spre site oficial + bilete, și un **carusel** cu imagini încărcate automat din [Wikimedia Commons](https://commons.wikimedia.org)
- **Sidebar live „Unde ar trebui să fii”** — ceas, status în timp real, bară de progres prin zi, listă cu orele recomandate. Pe mobil apare ca buton flotant.
- **Strip cu trenul** Nîmes ↔ Avignon

## Cum îl pui online pe GitHub Pages

1. Creează un repository nou pe GitHub (ex. `avignon-ghid`).
2. Urcă toate fișierele din acest folder în rădăcina repo-ului:
   ```
   index.html
   styles.css
   app.js
   data.js
   .nojekyll
   README.md
   ```
   Fie prin interfața web (Add file → Upload files), fie din terminal:
   ```bash
   git init
   git add .
   git commit -m "Avignon guide"
   git branch -M main
   git remote add origin https://github.com/UTILIZATORUL-TAU/avignon-ghid.git
   git push -u origin main
   ```
3. În repo: **Settings → Pages**. La „Build and deployment”, alege **Source: Deploy from a branch**, branch **main**, folder **/ (root)**. Salvează.
4. După un minut, site-ul e live la `https://UTILIZATORUL-TAU.github.io/avignon-ghid/`.

Fișierul `.nojekyll` e inclus ca GitHub să servească fișierele așa cum sunt, fără procesare Jekyll.

## Note tehnice

- **Imaginile** se caută în timp real prin API-ul public Wikimedia Commons (`action=query&generator=search`, CORS activat). Nu trebuie să găzduiești tu nicio poză. Dacă un carusel rămâne gol, e fie o problemă temporară de rețea, fie o căutare fără rezultate — poți schimba termenii în `data.js`, câmpul `photoQueries`.
- **Personalizare program:** orele recomandate sunt în `data.js`, în `SCHEDULE_DEFAULT`. Modifică `start`/`end` cum vrei; sidebarul se recalculează automat.
- **Test cu altă oră:** adaugă `?now=14:30` la URL ca să vezi cum arată sidebarul la acea oră (util pentru verificare). În folosință reală, ia ora reală a vizitatorului.
- Pagina respectă `prefers-reduced-motion` și e responsive până la mobil.

## Surse & licențe

Imaginile aparțin autorilor lor de pe Wikimedia Commons (licențe CC / domeniu public — vezi creditul afișat în fiecare slide). Hărțile © OpenStreetMap & CARTO. Program și tarife: sezonul 2026 — verifică mereu site-urile oficiale înainte de plecare.
