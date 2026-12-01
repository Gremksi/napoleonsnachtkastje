# CLAUDE.md — Regels voor frontend-websites

## Altijd eerst doen
1. **Roep de `frontend-design`-skill aan** voordat je frontendcode schrijft, elke sessie, zonder uitzondering.
2. **Bekijk de map `brand_assets/`.** Staan er logo's, kleuren, stijlgidsen of afbeeldingen in, gebruik die dan in plaats van placeholders en neem kleurwaarden exact over — verzin geen merkkleuren.
3. **Stel vast of er een referentieafbeelding is:**
   - **Referentiemodus:** neem layout, witruimte, typografie en kleur exact over. Vervang alleen de inhoud door placeholders (afbeeldingen via `https://placehold.co/`, algemene tekst). Voeg niets toe en verbeter niets; de vangrails hieronder gelden dan niet.
   - **Vrije ontwerpmodus:** ontwerp vanaf nul met veel vakmanschap, volgens de vangrails hieronder.

## Controleren met screenshots
- Start `node serve.mjs` op de achtergrond als de server nog niet draait (controleer eerst `http://localhost:3000`). Maak screenshots altijd via localhost, nooit via `file:///`.
- Screenshot maken: `node screenshot.mjs http://localhost:3000` of met label `node screenshot.mjs http://localhost:3000 label` → opgeslagen als `temporary screenshots/screenshot-N.png` of `screenshot-N-label.png`. Bekijk de PNG met de Read-tool.
- Ontbreekt `serve.mjs` of `screenshot.mjs`, meld het en vraag of je het mag aanmaken. Ontbreekt Puppeteer: `npm i -D puppeteer`.
- Doe minimaal 2 rondes: screenshot → vergelijken → herstellen → opnieuw screenshot. Controleer mobiel (~375px) én desktop (~1440px); kan het script geen breedte instellen, vraag dan of je het mag uitbreiden.
- Wees specifiek ("kop is 32px, referentie toont ~24px") en controleer witruimte, lettergrootte/-gewicht/regelhoogte, exacte hex-kleuren, uitlijning, border-radius, schaduwen en afmetingen van afbeeldingen.
- Stop pas als er geen zichtbare verschillen meer zijn (referentiemodus), als het resultaat aan de vangrails voldoet (vrije ontwerpmodus), of als de gebruiker het zegt.

## Standaard output
- Eén `index.html` met alle styles erin, tenzij de gebruiker iets anders zegt. Mobile-first responsive.
- Tailwind CSS v3 via CDN: `<script src="https://cdn.tailwindcss.com"></script>` — alleen voor ontwikkeling; meld bij livegang dat Tailwind gecompileerd moet worden.
- Placeholder-afbeeldingen: `https://placehold.co/BREEDTExHOOGTE` (bijvoorbeeld `https://placehold.co/1200x600`).
- `<html lang="nl">` en Nederlandse teksten, tenzij de gebruiker een andere taal vraagt.
- In de `<head>`: `<title>`, `<meta name="description">`, `<meta name="viewport" content="width=device-width, initial-scale=1">` en Open Graph-tags (`og:title`, `og:description`, `og:image`). Laad Google Fonts met `<link rel="preconnect">` en `&display=swap`.
- Semantische HTML (`header`, `nav`, `main`, `section`, `footer`), één `h1` per pagina, beschrijvende `alt`-teksten (decoratieve afbeeldingen: `alt=""`) en tekstcontrast minimaal WCAG AA. Wijkt een referentie af in contrast, neem de referentie over en meld het.

## Vangrails (vrije ontwerpmodus)
- **Kleuren:** nooit het standaardpalet van Tailwind (indigo-500, blue-600, enz.). Kies een eigen merkkleur en leid de rest daarvan af. Leg die vast via `tailwind.config = { theme: { extend: { colors: { … } } } }` in een `<script>` direct na de Tailwind-CDN.
- **Typografie:** een ander lettertype voor koppen dan voor broodtekst (display- of schreeflettertype + strak schreefloos). Grote koppen: letterspatiëring `-0.03em`. Broodtekst: regelhoogte `1.7`.
- **Witruimte:** één vaste reeks spacing-tokens (bijvoorbeeld 4 – 8 – 16 – 24 – 40 – 64 – 96px), geen willekeurige Tailwind-stappen.
- **Diepte:** gelaagd systeem (basis → verhoogd → zwevend) met gelaagde, licht ingekleurde schaduwen met lage dekking — nooit een vlakke `shadow-md`.
- **Interactie:** elk klikbaar element krijgt een hover-, focus-visible- en active-state. Geen uitzonderingen.
- **Animaties:** alleen `transform` en `opacity`, nooit `transition-all`. Verende easing, bijvoorbeeld `cubic-bezier(0.34, 1.56, 0.64, 1)`. Respecteer `prefers-reduced-motion` (in Tailwind: `motion-reduce:`).
- **Sfeereffecten — alleen waar het bij de stijl past, niet standaard:** gestapelde radiale verlopen, korrel via een SVG-ruisfilter, en bij hero- en sfeerbeelden een overlay (`bg-gradient-to-t from-black/60`) met een kleurlaag (`mix-blend-multiply`). Nooit bij logo's, productfoto's of afbeeldingen met tekst.
