// Maakt het huisstijlpakket van Napoleons Nachtkastje opnieuw aan in de map huisstijl/.
// Gebruik: node maak-huisstijl.mjs
// Bronnen: website/logo/*.svg, website/favicon.svg, website/css/stijl.css en huisstijl/lettertypen/.
import puppeteer from 'puppeteer';
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { join } from 'node:path';

const UIT = 'huisstijl';
const map = async (...p) => { const d = join(UIT, ...p); await mkdir(d, { recursive: true }); return d; };
const lees = (p) => readFile(p, 'utf8');

// ---------- Bronnen ----------
const svg = {
  verloop: await lees('website/logo/beeldmerk-verloop.svg'),
  krijt: await lees('website/logo/beeldmerk-krijt.svg'),
  nacht: await lees('website/logo/beeldmerk-nacht.svg'),
  tegel: await lees('website/logo/beeldmerk-tegel-verloop.svg'),
  favicon: await lees('website/favicon.svg'),
};
const dataSvg = (s) => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const font = async (f) => 'data:font/ttf;base64,' + (await readFile(join(UIT, 'lettertypen', f))).toString('base64');
const FONTS = `
@font-face{font-family:"Bebas Neue";src:url(${await font('BebasNeue-Regular.ttf')}) format("truetype");font-weight:400}
@font-face{font-family:"Inter";src:url(${await font('Inter-Variabel.ttf')}) format("truetype");font-weight:100 900}
@font-face{font-family:"Literata";src:url(${await font('Literata-Variabel.ttf')}) format("truetype");font-weight:200 900}
@font-face{font-family:"Literata";src:url(${await font('Literata-Italic-Variabel.ttf')}) format("truetype");font-weight:200 900;font-style:italic}`;

// ---------- Kleuren (exact uit website/css/stijl.css) ----------
const KLEUREN = [
  { groep: 'Basis (donker, standaard)', naam: 'Nacht', token: 'kleur-nacht', hex: '#100E16', gebruik: 'Paginaachtergrond' },
  { groep: 'Basis (donker, standaard)', naam: 'Vlak', token: 'kleur-vlak', hex: '#1C1926', gebruik: 'Kaarten, panelen, afwisselende secties' },
  { groep: 'Basis (donker, standaard)', naam: 'Hoog vlak', token: 'kleur-vlak-hoog', hex: '#272236', gebruik: 'Hover, tags, statuslabels' },
  { groep: 'Basis (donker, standaard)', naam: 'Lijn', token: 'kleur-lijn', hex: '#3A3449', gebruik: 'Scheidingslijnen, kaartranden' },
  { groep: 'Basis (donker, standaard)', naam: 'Veldrand', token: 'kleur-veldrand', hex: '#6E6782', gebruik: 'Randen van invoervelden' },
  { groep: 'Basis (donker, standaard)', naam: 'Krijt', token: 'kleur-krijt', hex: '#F2EFF7', gebruik: 'Tekst, koppen, logo' },
  { groep: 'Basis (donker, standaard)', naam: 'Leigrijs', token: 'kleur-grijs', hex: '#ABA5BA', gebruik: 'Bijschriften, metadata' },
  { groep: 'Merkkleuren', naam: 'Zonnegeel', token: 'kleur-zonnegeel', hex: '#FEBE00', gebruik: 'Kickers, focusrand, cijfers' },
  { groep: 'Merkkleuren', naam: 'Oranje', token: 'kleur-oranje', hex: '#FE8900', gebruik: 'Verloop, accenten' },
  { groep: 'Merkkleuren', naam: 'Koraal', token: 'kleur-koraal', hex: '#FB372D', gebruik: 'Verloop' },
  { groep: 'Merkkleuren', naam: 'Licht koraal', token: 'kleur-koraal-licht', hex: '#FF6B5E', gebruik: 'Foutmeldingen (donker)' },
  { groep: 'Merkkleuren', naam: 'Magenta', token: 'kleur-magenta', hex: '#D11AB6', gebruik: 'Primaire knop' },
  { groep: 'Merkkleuren', naam: 'Magenta hover', token: 'kleur-magenta-hover', hex: '#B3149B', gebruik: 'Hover primaire knop' },
  { groep: 'Merkkleuren', naam: 'Licht magenta', token: 'kleur-magenta-licht', hex: '#F472E0', gebruik: 'Links (donker)' },
  { groep: 'Merkkleuren', naam: 'Paars', token: 'kleur-paars', hex: '#7E55A8', gebruik: 'Alleen in het verloop' },
  { groep: 'Merkkleuren', naam: 'Lichtpaars', token: 'kleur-paars-licht', hex: '#B99AE8', gebruik: 'Tags (donker)' },
  { groep: 'Merkkleuren', naam: 'Cyaan', token: 'kleur-cyaan', hex: '#03BBFB', gebruik: 'Leesclubaccent' },
  { groep: 'Merkkleuren', naam: 'Cyaan hover', token: 'kleur-cyaan-hover', hex: '#5DD3FF', gebruik: 'Hover leesclubknop' },
  { groep: 'Lichte weergave', naam: 'Wit', token: 'licht-nacht', hex: '#FFFFFF', gebruik: 'Achtergrond (licht)' },
  { groep: 'Lichte weergave', naam: 'Licht vlak', token: 'licht-vlak', hex: '#F6F4F9', gebruik: 'Kaarten (licht)' },
  { groep: 'Lichte weergave', naam: 'Licht hoog vlak', token: 'licht-vlak-hoog', hex: '#ECE8F3', gebruik: 'Hover, tags (licht)' },
  { groep: 'Lichte weergave', naam: 'Licht lijn', token: 'licht-lijn', hex: '#E4E0EC', gebruik: 'Lijnen (licht)' },
  { groep: 'Lichte weergave', naam: 'Licht veldrand', token: 'licht-veldrand', hex: '#8F899C', gebruik: 'Veldranden (licht)' },
  { groep: 'Lichte weergave', naam: 'Inkt', token: 'licht-krijt', hex: '#1A1625', gebruik: 'Tekst (licht)' },
  { groep: 'Lichte weergave', naam: 'Donker leigrijs', token: 'licht-grijs', hex: '#5F5A6B', gebruik: 'Metadata (licht)' },
  { groep: 'Lichte weergave', naam: 'Diep magenta', token: 'licht-magenta-licht', hex: '#A3128C', gebruik: 'Links (licht)' },
  { groep: 'Lichte weergave', naam: 'Diep cyaan', token: 'licht-leesclub', hex: '#00699A', gebruik: 'Leesclubknop en -accent (licht)' },
  { groep: 'Lichte weergave', naam: 'Diep cyaan hover', token: 'licht-leesclub-hover', hex: '#005580', gebruik: 'Hover leesclubknop (licht)' },
  { groep: 'Lichte weergave', naam: 'Amber', token: 'licht-accent-geel', hex: '#8A5A00', gebruik: 'Kickers, cijfers (licht)' },
  { groep: 'Lichte weergave', naam: 'Steenrood', token: 'licht-fout', hex: '#B3261E', gebruik: 'Foutmeldingen (licht)' },
];
const VERLOOP_MERK = 'linear-gradient(120deg, #FEBE00 0%, #FE8900 22%, #FB372D 42%, #D11AB6 68%, #7E55A8 85%, #03BBFB 100%)';
const VERLOOP_LEESCLUB = 'linear-gradient(120deg, #D11AB6 0%, #7E55A8 45%, #03BBFB 100%)';

const rgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const lum = (hex) => { const [r, g, b] = rgb(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const cmyk = (hex) => { const [r, g, b] = rgb(hex).map(v => v / 255); const k = 1 - Math.max(r, g, b); if (k >= 1) return [0, 0, 0, 100]; return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map(v => Math.round(v * 100)); };
const hsl = (hex) => { const [r, g, b] = rgb(hex).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60 + 360) % 360; } return [h, Math.round(s * 100), Math.round(l * 100)]; };
for (const k of KLEUREN) { k.rgb = rgb(k.hex); k.cmyk = cmyk(k.hex); k.hsl = hsl(k.hex); }

// Contrast van de combinaties die de site echt gebruikt
const PAREN = [
  ['donker', 'Krijt op Nacht (lopende tekst)', '#F2EFF7', '#100E16', 'tekst'],
  ['donker', 'Krijt op Vlak', '#F2EFF7', '#1C1926', 'tekst'],
  ['donker', 'Krijt op Hoog vlak', '#F2EFF7', '#272236', 'tekst'],
  ['donker', 'Leigrijs op Nacht (metadata)', '#ABA5BA', '#100E16', 'tekst'],
  ['donker', 'Leigrijs op Vlak', '#ABA5BA', '#1C1926', 'tekst'],
  ['donker', 'Zonnegeel op Nacht (kicker)', '#FEBE00', '#100E16', 'tekst'],
  ['donker', 'Zonnegeel op Vlak (links in footer)', '#FEBE00', '#1C1926', 'tekst'],
  ['donker', 'Oranje op Nacht', '#FE8900', '#100E16', 'tekst'],
  ['donker', 'Cyaan op Nacht', '#03BBFB', '#100E16', 'tekst'],
  ['donker', 'Cyaan op Vlak (leesclubsectie)', '#03BBFB', '#1C1926', 'tekst'],
  ['donker', 'Licht magenta op Nacht (links)', '#F472E0', '#100E16', 'tekst'],
  ['donker', 'Licht magenta op Vlak', '#F472E0', '#1C1926', 'tekst'],
  ['donker', 'Lichtpaars op Hoog vlak (tags)', '#B99AE8', '#272236', 'tekst'],
  ['donker', 'Licht koraal op Vlak (fout)', '#FF6B5E', '#1C1926', 'tekst'],
  ['donker', 'Wit op Magenta (primaire knop)', '#FFFFFF', '#D11AB6', 'tekst'],
  ['donker', 'Wit op Magenta hover', '#FFFFFF', '#B3149B', 'tekst'],
  ['donker', 'Nacht op Cyaan (leesclubknop)', '#100E16', '#03BBFB', 'tekst'],
  ['donker', 'Veldrand op Vlak (rand invoerveld)', '#6E6782', '#1C1926', 'rand'],
  ['donker', 'Zonnegeel focusrand op Nacht', '#FEBE00', '#100E16', 'rand'],
  ['donker', 'Magenta als tekst op Nacht', '#D11AB6', '#100E16', 'tekst'],
  ['donker', 'Paars als tekst op Nacht', '#7E55A8', '#100E16', 'tekst'],
  ['licht', 'Inkt op Wit (lopende tekst)', '#1A1625', '#FFFFFF', 'tekst'],
  ['licht', 'Inkt op Licht vlak', '#1A1625', '#F6F4F9', 'tekst'],
  ['licht', 'Donker leigrijs op Wit', '#5F5A6B', '#FFFFFF', 'tekst'],
  ['licht', 'Donker leigrijs op Licht vlak', '#5F5A6B', '#F6F4F9', 'tekst'],
  ['licht', 'Diep magenta op Wit (links)', '#A3128C', '#FFFFFF', 'tekst'],
  ['licht', 'Paars op Licht hoog vlak (tags)', '#7E55A8', '#ECE8F3', 'tekst'],
  ['licht', 'Amber op Wit (kicker)', '#8A5A00', '#FFFFFF', 'tekst'],
  ['licht', 'Amber op Licht vlak', '#8A5A00', '#F6F4F9', 'tekst'],
  ['licht', 'Diep cyaan op Licht vlak (leesclubaccent)', '#00699A', '#F6F4F9', 'tekst'],
  ['licht', 'Wit op Diep cyaan (leesclubknop)', '#FFFFFF', '#00699A', 'tekst'],
  ['licht', 'Steenrood op Wit (fout)', '#B3261E', '#FFFFFF', 'tekst'],
  ['licht', 'Wit op Magenta (primaire knop)', '#FFFFFF', '#D11AB6', 'tekst'],
  ['licht', 'Licht veldrand op Licht vlak', '#8F899C', '#F6F4F9', 'rand'],
  ['licht', 'Amber focusrand op Wit', '#8A5A00', '#FFFFFF', 'rand'],
  ['licht', 'Amber focusrand op Licht hoog vlak', '#8A5A00', '#ECE8F3', 'rand'],
];
const oordeel = (r, soort) => soort === 'rand' ? (r >= 3 ? 'voldoet (≥ 3:1)' : 'te laag (< 3:1)') : r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'alleen grote tekst' : 'niet voor tekst';
const CONTRAST = PAREN.map(([thema, combinatie, voor, achter, soort]) => { const r = contrast(voor, achter); return { thema, combinatie, voor, achter, ratio: Math.round(r * 10) / 10, oordeel: oordeel(r, soort) }; });

// ---------- Puppeteer ----------
const browser = await puppeteer.launch();
const page = await browser.newPage();
const BASIS = `<style>${FONTS}html,body{margin:0;background:transparent}*{box-sizing:border-box}</style>`;
async function render(html, { w, h, schaal = 1, pad, element, transparant = true }) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: schaal });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8">${BASIS}</head><body>${html}</body></html>`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (element) { const el = await page.$(element); await el.screenshot({ path: pad, omitBackground: transparant }); }
  else await page.screenshot({ path: pad, omitBackground: transparant });
}

// ---------- Favicons ----------
const fav = await map('favicons');
const favT = await map('favicons', 'transparant');
for (const n of [16, 32, 48, 64, 96, 128, 180, 192, 256, 512, 1024]) {
  await render(`<img src="${dataSvg(svg.favicon)}" width="${n}" height="${n}" style="display:block">`, { w: n, h: n, pad: join(fav, `favicon-${n}.png`) });
  await render(`<img src="${dataSvg(svg.verloop)}" width="${n}" height="${n}" style="display:block">`, { w: n, h: n, pad: join(favT, `beeldmerk-${n}.png`) });
}
await render(`<img src="${dataSvg(svg.favicon)}" width="180" height="180" style="display:block">`, { w: 180, h: 180, pad: join(fav, 'apple-touch-icon.png') });
for (const f of ['favicon.ico', 'favicon.svg', 'icon-maskable-512.png', 'site.webmanifest']) await copyFile(join('website', f), join(fav, f));

// ---------- Logo ----------
const logoSvg = await map('logo', 'svg');
const logoPng = await map('logo', 'png');
const logoCombi = await map('logo', 'combinaties');
for (const [k, f] of [['verloop', 'beeldmerk-verloop.svg'], ['krijt', 'beeldmerk-krijt.svg'], ['nacht', 'beeldmerk-nacht.svg'], ['tegel', 'beeldmerk-tegel-verloop.svg']]) await writeFile(join(logoSvg, f), svg[k]);
await writeFile(join(logoSvg, 'favicon.svg'), svg.favicon);
for (const k of ['verloop', 'krijt', 'nacht']) for (const n of [256, 512, 1024, 2048])
  await render(`<img src="${dataSvg(svg[k])}" width="${n}" height="${n}" style="display:block">`, { w: n, h: n, pad: join(logoPng, `beeldmerk-${k}-${n}.png`) });
await render(`<img src="${dataSvg(svg.tegel)}" width="1024" height="1024" style="display:block">`, { w: 1024, h: 1024, pad: join(logoPng, 'beeldmerk-tegel-1024.png') });
await copyFile('website/logo/avatar-socials-1024.png', join(logoPng, 'avatar-socials-1024.png'));

// Combinaties van beeldmerk en woordmerk. Maten zoals op de site (koptekst: beeldmerk 48px, naam 30px Bebas Neue),
// met de vrije ruimte uit de brand guide: rondom de helft van de breedte van het beeldmerk.
const INKT = { krijt: '#F2EFF7', nacht: '#100E16' };
const VORMEN = {
  horizontaal: { s: 8, mark: 48, font: 30, gap: 12, html: (k) => `<span>Napoleons Nachtkastje</span>`, dir: 'row', align: 'left' },
  'twee-regels': { s: 10, mark: 40, font: 24, gap: 12, html: () => `<span>Napoleons</span><span>Nachtkastje</span>`, dir: 'row', align: 'left' },
  gestapeld: { s: 4, mark: 120, font: 56, gap: 16, html: () => `<span>Napoleons</span><span>Nachtkastje</span>`, dir: 'column', align: 'center' },
};
const lockup = (vorm, merk, inkt, achtergrond = 'transparent') => {
  const v = VORMEN[vorm], s = v.s;
  return `<div id="l" style="display:inline-flex;flex-direction:${v.dir};align-items:center;gap:${v.gap * s}px;padding:${v.mark * s / 2}px;background:${achtergrond}">
    <img src="${dataSvg(svg[merk])}" width="${v.mark * s}" height="${v.mark * s}" style="display:block">
    <div style="font:400 ${v.font * s}px/0.9 'Bebas Neue';letter-spacing:.02em;text-transform:uppercase;color:${inkt};display:flex;flex-direction:${vorm === 'horizontaal' ? 'row' : 'column'};text-align:${v.align};padding-top:${0.08 * v.font * s}px">${v.html()}</div></div>`;
};
for (const vorm of Object.keys(VORMEN)) {
  const w = 4000, h = 2400;
  await render(lockup(vorm, 'verloop', INKT.krijt), { w, h, element: '#l', pad: join(logoCombi, `logo-${vorm}-voor-donker.png`) });
  await render(lockup(vorm, 'verloop', INKT.nacht), { w, h, element: '#l', pad: join(logoCombi, `logo-${vorm}-voor-licht.png`) });
  await render(lockup(vorm, 'krijt', INKT.krijt), { w, h, element: '#l', pad: join(logoCombi, `logo-${vorm}-eenkleurig-krijt.png`) });
  await render(lockup(vorm, 'nacht', INKT.nacht), { w, h, element: '#l', pad: join(logoCombi, `logo-${vorm}-eenkleurig-nacht.png`) });
  await render(lockup(vorm, 'verloop', INKT.krijt, '#100E16'), { w, h, element: '#l', transparant: false, pad: join(logoCombi, `logo-${vorm}-op-nacht.png`) });
  await render(lockup(vorm, 'verloop', INKT.nacht, '#FFFFFF'), { w, h, element: '#l', transparant: false, pad: join(logoCombi, `logo-${vorm}-op-wit.png`) });
}
// Gestapeld op het merkverloop, met de sluier en het Krijt-beeldmerk
await render(`<div id="l" style="display:inline-block;background:${VERLOOP_MERK}"><div style="background:rgb(16 14 22 / 0.4)">${lockup('gestapeld', 'krijt', INKT.krijt)}</div></div>`, { w: 4000, h: 2400, element: '#l', transparant: false, pad: join(logoCombi, 'logo-gestapeld-op-verloop.png') });

// ---------- Kleuren ----------
const kl = await map('kleuren');
await writeFile(join(kl, 'kleuren.json'), JSON.stringify({ naam: 'Napoleons Nachtkastje', kleuren: KLEUREN.map(({ groep, naam, token, hex, rgb, hsl, cmyk, gebruik }) => ({ groep, naam, token, hex, rgb, hsl, cmyk_indicatief: cmyk, gebruik })), verlopen: { merk: VERLOOP_MERK, leesclub: VERLOOP_LEESCLUB }, contrast: CONTRAST }, null, 2));
await writeFile(join(kl, 'contrast.json'), JSON.stringify(CONTRAST, null, 2));
// GIMP / Inkscape / Krita
await writeFile(join(kl, 'kleuren.gpl'), `GIMP Palette\nName: Napoleons Nachtkastje\nColumns: 6\n#\n` + KLEUREN.map(k => `${k.rgb.map(v => String(v).padStart(3)).join(' ')}\t${k.naam} ${k.hex}`).join('\n') + '\n');
// Adobe Swatch Exchange (Illustrator, InDesign, Photoshop, Affinity)
{
  const blokken = [];
  const naamBuf = (s) => { const b = Buffer.alloc((s.length + 1) * 2); for (let i = 0; i < s.length; i++) b.writeUInt16BE(s.charCodeAt(i), i * 2); return b; };
  const groepen = [...new Set(KLEUREN.map(k => k.groep))];
  for (const g of groepen) {
    const gn = naamBuf(g); const start = Buffer.alloc(6); start.writeUInt16BE(0xC001, 0); start.writeUInt32BE(2 + gn.length, 2);
    const gl = Buffer.alloc(2); gl.writeUInt16BE(g.length + 1); blokken.push(Buffer.concat([start, gl, gn]));
    for (const k of KLEUREN.filter(x => x.groep === g)) {
      const nb = naamBuf(k.naam); const kop = Buffer.alloc(8); kop.writeUInt16BE(0x0001, 0); kop.writeUInt32BE(2 + nb.length + 4 + 12 + 2, 2); kop.writeUInt16BE(k.naam.length + 1, 6);
      const kleur = Buffer.alloc(18); kleur.write('RGB ', 0, 'ascii'); k.rgb.forEach((v, i) => kleur.writeFloatBE(v / 255, 4 + i * 4)); kleur.writeUInt16BE(0, 16);
      blokken.push(Buffer.concat([kop, nb, kleur]));
    }
    const eind = Buffer.alloc(6); eind.writeUInt16BE(0xC002, 0); eind.writeUInt32BE(0, 2); blokken.push(eind);
  }
  const kop = Buffer.alloc(12); kop.write('ASEF', 0, 'ascii'); kop.writeUInt16BE(1, 4); kop.writeUInt16BE(0, 6); kop.writeUInt32BE(blokken.length, 8);
  await writeFile(join(kl, 'kleuren.ase'), Buffer.concat([kop, ...blokken]));
}
// CSS-variabelen, letterlijk uit de site
{
  const css = await lees('website/css/stijl.css');
  const blok = css.slice(css.indexOf(':root {'), css.indexOf('/* ---------- Basis'));
  await writeFile(join(kl, 'tokens.css'), `/* Napoleons Nachtkastje: design tokens, overgenomen uit website/css/stijl.css */\n${blok.trim()}\n`);
}
// Kleurenkaart en verlopen als afbeelding
{
  const kaart = (k) => { const donker = lum(k.hex) < 0.35; return `<div style="background:${k.hex};color:${donker ? '#F2EFF7' : '#100E16'};border-radius:12px;padding:22px 22px 18px;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end;${k.hex === '#FFFFFF' ? 'box-shadow:inset 0 0 0 2px #E4E0EC;' : ''}${k.hex === '#100E16' ? 'box-shadow:inset 0 0 0 2px #3A3449;' : ''}">
    <div style="font:400 34px/1 'Bebas Neue';letter-spacing:.03em">${k.naam}</div>
    <div style="font:600 17px/1.4 Inter;margin-top:6px">${k.hex}</div>
    <div style="font:400 14px/1.45 Inter;opacity:.8">RGB ${k.rgb.join(' ')} · CMYK ${k.cmyk.join(' ')}</div></div>`; };
  const groep = (g) => `<h2 style="font:400 44px/1 'Bebas Neue';letter-spacing:.03em;color:#FEBE00;margin:44px 0 18px">${g}</h2><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:14px">${KLEUREN.filter(k => k.groep === g).map(kaart).join('')}</div>`;
  const html = `<div id="p" style="width:2000px;padding:64px;background:#100E16;color:#F2EFF7">
    <div style="height:10px;border-radius:5px;background:${VERLOOP_MERK};margin-bottom:40px"></div>
    <div style="font:400 88px/0.95 'Bebas Neue';letter-spacing:.02em">Kleuren · Napoleons Nachtkastje</div>
    ${[...new Set(KLEUREN.map(k => k.groep))].map(groep).join('')}
    <h2 style="font:400 44px/1 'Bebas Neue';letter-spacing:.03em;color:#FEBE00;margin:44px 0 18px">Verlopen</h2>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:14px"><div style="height:160px;border-radius:12px;background:${VERLOOP_MERK}"></div><div style="height:160px;border-radius:12px;background:${VERLOOP_LEESCLUB}"></div></div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:14px;font:400 16px/1.5 Inter;color:#ABA5BA;margin-top:10px"><div>Merkverloop, 120°: FEBE00 0% · FE8900 22% · FB372D 42% · D11AB6 68% · 7E55A8 85% · 03BBFB 100%</div><div>Leesclubverloop: D11AB6 0% · 7E55A8 45% · 03BBFB 100%</div></div>
    <div style="font:400 15px/1.5 Inter;color:#ABA5BA;margin-top:36px">CMYK-waarden zijn een indicatie, omgerekend vanuit RGB. Vraag de drukker om een proefdruk.</div></div>`;
  await render(html, { w: 2000, h: 1000, element: '#p', transparant: false, pad: join(kl, 'kleurenkaart.png') });
  await render(`<div style="width:3000px;height:1000px;background:${VERLOOP_MERK}"></div>`, { w: 3000, h: 1000, transparant: false, pad: join(kl, 'verloop-merk-3000x1000.png') });
  await render(`<div style="width:3000px;height:1000px;background:${VERLOOP_LEESCLUB}"></div>`, { w: 3000, h: 1000, transparant: false, pad: join(kl, 'verloop-leesclub-3000x1000.png') });
}

// ---------- Iconen (lijniconen van de site, 24 x 24, lijn 1,5px, kleur via currentColor) ----------
{
  const ICONEN = {
    'maan': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'zon': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'envelop': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'stapel': '<path d="M4 19h16M5 15h14M6 11h12M5 7h14"/>',
    'stembus': '<path d="M4 12h16v8H4z"/><path d="M8 12V5h8v7"/><path d="M10 8h4"/>',
    'bladwijzer': '<path d="M6 3h12v18l-6-4-6 4z"/>',
    'vinkje': '<path d="m5 12 5 5L20 7"/>',
    'fout': '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'chevron-omlaag': '<path d="m6 9 6 6 6-6"/>',
    'open-boek': '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
    'gesprek': '<path d="M7 10h10M7 14h6"/><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.4A8 8 0 1 1 21 12Z"/>',
    'lamp': '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z"/>',
    'mensen': '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14.5 20a4.5 4.5 0 0 1 6.5-4"/>',
  };
  const ic = await map('iconen');
  for (const [naam, inhoud] of Object.entries(ICONEN))
    await writeFile(join(ic, `${naam}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inhoud}</svg>\n`);
}

// ---------- Social ----------
const soc = await map('social');
{
  const gloed = `<div style="position:absolute;right:-180px;top:-260px;width:980px;height:980px;filter:blur(80px);opacity:.5;background:radial-gradient(circle at 30% 35%,#FEBE00 0,transparent 38%),radial-gradient(circle at 60% 50%,#D11AB6 0,transparent 42%),radial-gradient(circle at 75% 25%,#03BBFB 0,transparent 35%)"></div>`;
  const og = `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#100E16;color:#F2EFF7">${gloed}
    <div style="position:absolute;inset:0 0 auto 0;height:8px;background:${VERLOOP_MERK}"></div>
    <img src="${dataSvg(svg.verloop)}" width="330" height="330" style="position:absolute;right:80px;top:150px">
    <div style="position:absolute;left:80px;top:96px;width:680px">
      <div style="font:400 28px/1.2 'Bebas Neue';letter-spacing:.08em;color:#FEBE00">Gratis leesclub · Geschiedenisboeken · Amsterdam</div>
      <div style="font:400 112px/0.95 'Bebas Neue';letter-spacing:.01em;text-transform:uppercase;margin-top:14px">Geschiedenis die je wilt uitlezen</div>
      <div style="font:italic 400 26px/1.45 Literata;color:#ABA5BA;margin-top:22px">Leesvoer voor lange avonden op Sint-Helena.</div></div>
    <div style="position:absolute;left:80px;bottom:56px;display:flex;align-items:center;gap:14px">
      <span style="font:400 34px/1 'Bebas Neue';letter-spacing:.02em;text-transform:uppercase">Napoleons Nachtkastje</span>
      <span style="font:500 20px/1 Inter;color:#ABA5BA">napoleonsnachtkastje.nl</span></div></div>`;
  await render(og, { w: 1200, h: 630, transparant: false, pad: join(soc, 'og-image-1200x630.png') });
  await render(og, { w: 1200, h: 630, schaal: 2, transparant: false, pad: join(soc, 'og-image-2400x1260.png') });
  await copyFile('website/logo/avatar-socials-1024.png', join(soc, 'avatar-socials-1024.png'));
  // Omslagfoto / banner voor Facebook en LinkedIn (1584 x 396 past op beide)
  const banner = `<div style="position:relative;width:1584px;height:396px;overflow:hidden;background:#100E16;color:#F2EFF7">${gloed.replace('right:-180px;top:-260px', 'right:-100px;top:-420px')}
    <div style="position:absolute;inset:0 0 auto 0;height:6px;background:${VERLOOP_MERK}"></div>
    <div style="position:absolute;left:420px;top:118px"><div style="font:400 26px/1.2 'Bebas Neue';letter-spacing:.08em;color:#FEBE00">Napoleons Nachtkastje</div>
    <div style="font:400 92px/0.95 'Bebas Neue';text-transform:uppercase;margin-top:8px">Geschiedenis die je wilt uitlezen</div></div></div>`;
  await render(banner, { w: 1584, h: 396, transparant: false, pad: join(soc, 'banner-1584x396.png') });
}

await browser.close();
console.log(JSON.stringify(CONTRAST.map(c => `${c.thema.padEnd(6)} ${String(c.ratio).padStart(5)}  ${c.oordeel.padEnd(18)} ${c.combinatie}`), null, 0).replace(/","/g, '\n').replace(/^\["|"\]$/g, ''));
console.log('\nKlaar: alles staat in huisstijl/');
