# Leerhulpmiddel VMUZ-8 — Driehoek van Spelen en Begeleiden

Een interactieve, meerpagina-leerwebsite voor de module **VMUZ-8 (liedbegeleiding)**.
Studenten leren stap voor stap tegelijk **zingen** en **zichzelf begeleiden** op piano,
gitaar of ukelele, aan de hand van de *driehoek van spelen en begeleiden*.

Gebouwd met **plain HTML/CSS/JavaScript** — geen build-stap, geen frameworks, geen
afhankelijkheden. De navigatie werkt via een lichte hash-router (`#/route`) zodat het
aanvoelt als een echte site met meerdere klikbare pagina's, mét vloeiende overgangen.

## Bekijken

Twee manieren:

**1. Direct openen (makkelijkst)**
Dubbelklik op `index.html`, of open het bestand in je browser. Alle inhoud en
afbeeldingen zijn lokaal en relatief, dus dit werkt zonder server.

**2. Via een lokale server** (aan te raden bij twijfel over `file://`)
```bash
cd leerhulpmiddel-site
python3 -m http.server 5178
```
Open daarna <http://localhost:5178> in je browser.

De site is volledig **responsive** — prettig op desktop, tablet én telefoon, zodat je
'm naast je instrument kunt gebruiken.

## Structuur van de site

| Route | Pagina |
|-------|--------|
| `#/`               | Startpagina (hero + "Start") |
| `#/intro`          | Introductie: voor wie, beginsituatie, randvoorwaarden, opbouw, navigatie-uitleg |
| `#/hub`            | **De interactieve driehoek** (navigatiekern, SVG) |
| `#/zingen`         | Hoekpunt — 4-stappen zangmethode |
| `#/akkoorden`      | Hoekpunt — akkoordschema's (→ ukelele / gitaar / piano) |
| `#/cadans`         | Hoekpunt — stoïcijnse beweging / cadans |
| `#/neerleggen`     | Zijde — Zingen & Akkoorden neerleggen (→ instrumentkeuze → 5 oefenstappen) |
| `#/strummen`       | Zijde — Zingen & Strummen |
| `#/begeleiden`     | Zijde — Begeleiden / wisseloefeningen (→ instrumentkeuze → 3 oefenstappen) |
| `#/midden`         | Het einddoel — Zingen & jezelf begeleiden |

### Vaste navigatie
- **Driehoek-icoon** (linksboven): altijd terug naar de hub.
- **Broodkruimel**: laat zien waar je bent.
- **☰ Menu** (rechtsboven): sprong naar elk onderdeel.
- **Pijlen ‹ ›**: vorige/volgende binnen een oefenreeks (ook met ← → toetsen).

## Bestanden

```
leerhulpmiddel-site/
├── index.html      # shell: topbar, drawer, <main>
├── styles.css      # warm, rustig kleurenpalet + responsive layout
├── app.js          # hash-router + alle paginacontent + interactieve SVG-driehoek
└── assets/         # afbeeldingen uit de originele PowerPoint (hernoemd)
```

### Afbeeldingen (uit de PowerPoint, hernoemd voor leesbaarheid)

| Bestand | Herkomst / gebruik |
|---------|--------------------|
| `hero-gitaar-piano.png`        | Hero op de startpagina |
| `driehoek-icoon.png`           | Gradient-driehoek: hub-vlak + home-icoon |
| `driehoek-diagram.jpg`         | Volledig gelabelde driehoek (in de introductie) |
| `icon-piano.jpeg` / `icon-snaar.jpeg` / `icon-youtube.png` | Instrument- en video-iconen |
| `wissel-gitaar-1..3.jpg`       | Wisseloefeningen gitaar/ukelele (Begeleiden) |
| `wissel-piano-1..3.jpg`        | Wisseloefeningen piano (Begeleiden) |
| `neerleggen-slak-haasje.png`   | Oefenlied "De slak en het haasje" (Neerleggen) |
| `strummen-kikker.jpg`          | Oefenlied "Ik ben een kikker" (Strummen) |
| `zingen-lekker-bezig.jpg`      | Voorbeeldlied (Zingen) |
| `akkoorden-ukelele-1..2.jpg`, `akkoorden-gitaar.jpg`, `akkoorden-piano.jpg` | Akkoordschema's |

De originele PowerPoint-afbeeldingen staan (met hun oorspronkelijke namen
`image1.png` … `image22.JPG`) in `../leerhulpmiddel_afbeeldingen/`.

## Inhoud aanpassen

Alle tekst en de indeling van de pagina's staan in **`app.js`**, per pagina in een
eigen `page…()`-functie. De oefenreeksen zitten in de data-objecten `WISSEL_STEPS`
(Begeleiden) en `NEER_STEPS` (Neerleggen) bovenaan het bestand — daar pas je makkelijk
stappen, teksten of afbeeldingen aan.
