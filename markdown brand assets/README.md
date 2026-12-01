# Napoleons Nachtkastje: logo- en websitepakket

Alles wat je nodig hebt om het logo en de huisstijl op je website te zetten. De regels staan in `brand-guide.md`.

## Mappen

### `logo/`: het beeldmerk (steek op een stapel boeken)
| Bestand | Wanneer |
|---|---|
| `beeldmerk-verloop.svg` / `-512.png` | Standaardversie, op een donkere of witte achtergrond |
| `beeldmerk-krijt.svg` / `-512.png` | Lichte versie, op het merkverloop of op een foto |
| `beeldmerk-nacht.svg` / `-512.png` | Donkere eenkleurige versie, op licht of voor print |
| `beeldmerk-tegel-verloop.svg` | Beeldmerk op een tegel met het merkverloop |
| `avatar-socials-1024.png` | Profielfoto voor Instagram, Facebook, LinkedIn enzovoort |

Gebruik op de website bij voorkeur de **SVG**: die is op elk scherm scherp en heel klein. De PNG's zijn voor plekken waar SVG niet werkt.

### `favicon/`: icoontjes voor browser en telefoon
Zet **alle** bestanden uit deze map in de hoofdmap (root) van je website, dus naast je `index.html`. Daar zoeken browsers ze.

- `favicon.ico`: oudere browsers (16, 32 en 48 px in één bestand)
- `favicon.svg`: moderne browsers
- `apple-touch-icon.png`: als iemand de site op het beginscherm van een iPhone zet
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` en `site.webmanifest`: Android en "app installeren"

### `code/`: om in je website te plakken
- `head-snippet.html`: plak dit in de `<head>` van elke pagina. Het koppelt de favicons, lettertypes, huisstijl en deelafbeelding. Vervang `{{JOUWDOMEIN}}` door je domein.
- `tokens.css`: alle kleuren, lettertypes en afstanden als CSS-variabelen, plus de lichte variant. Zet hem in `/css/tokens.css`.
- `logo-header.html`: het logo voor de koptekst. Het beeldmerk staat er als SVG in, de naam is echte tekst in Bebas Neue. Op mobiel valt de naam vanzelf op twee regels.

## Wat staat er op het ontwerpcanvas (niet in deze map)?
Op het canvas *Naam en logo* staan twee artboards die je zelf als PNG exporteert, omdat ze het lettertype Bebas Neue gebruiken:
- **Logovarianten**: horizontaal donker, horizontaal licht, gestapeld op het verloop. Voor nieuwsbrieven, presentaties en flyers.
- **Deelafbeelding** (1200 × 630): de afbeelding die verschijnt als iemand een link naar je site deelt. Sla hem op als `/img/og-image.png` en vervang eerst `[JOUWDOMEIN.NL]` door je domein.

## Voor Claude (of een andere bouwer)
Bouw elke pagina met `tokens.css` en volg `brand-guide.md`. Gebruik voor het logo altijd `logo-header.html` en teken het logo niet opnieuw.
