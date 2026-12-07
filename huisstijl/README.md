# Huisstijl Napoleons Nachtkastje

Alle bestanden van de huisstijl. De regels (kleurgebruik, typografie, logo, toon, componenten) staan in de online brand manual en in `markdown brand assets/brand-guide.md`.

| Map | Wat | Gebruik |
|---|---|---|
| `logo/svg/` | Beeldmerk in verloop, krijt en nacht, de tegel en de favicon als SVG | Website, drukwerk, alles wat scherp moet blijven |
| `logo/png/` | Beeldmerk in drie varianten op 256, 512, 1024 en 2048px (transparant), tegel en socialmedia-avatar | Word, PowerPoint, Canva, e-mail |
| `logo/combinaties/` | Beeldmerk met naam: horizontaal, op twee regels en gestapeld. Voor donker en voor licht (transparant), eenkleurig krijt en nacht, en op een vaste achtergrond (nacht, wit, merkverloop) | Flyers, presentaties, nieuwsbrieven, e-mailhandtekening |
| `favicons/` | Favicon als PNG in 16 t/m 1024px, plus `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-maskable-512.png` en `site.webmanifest` | Browsertabblad, beginscherm van telefoons |
| `favicons/transparant/` | Het beeldmerk zonder tegel in dezelfde maten | Plekken die zelf een achtergrond geven |
| `kleuren/` | `kleuren.ase` (Adobe, Affinity), `kleuren.gpl` (GIMP, Inkscape, Krita), `kleuren.json`, `tokens.css`, `contrast.json`, kleurenkaart en verlopen als PNG | Ontwerpprogramma's en code |
| `lettertypen/` | Bebas Neue, Literata en Inter (variabel, ook cursief) als TTF, met licenties (OFL) | Installeren voor drukwerk en presentaties |
| `iconen/` | De vijftien lijniconen van de site als SVG (`currentColor`) | Website en ontwerpen |
| `social/` | Deelafbeelding 1200 × 630 (en 2×), banner 1584 × 396, avatar 1024 × 1024 | Gedeelde links, profielen op sociale media |

**Logo-bestandsnamen:** `voor-donker` = witte (krijt) tekst, voor op een donkere achtergrond. `voor-licht` = donkere tekst, voor op wit of licht papier.

**CMYK:** de CMYK-waarden zijn omgerekend vanuit RGB en dus een indicatie. Vraag de drukker om een proefdruk.

**Opnieuw maken:** draai in de projectmap `node maak-huisstijl.mjs`. Het script leest het logo, de favicon en de kleuren uit `website/` en maakt alle PNG's en kleurbestanden opnieuw. De lettertypen in `lettertypen/` blijven staan.
