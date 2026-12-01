// Gebruik: node screenshot.mjs <url> [label] [--breedte=1440] [--hoogte=900] [--thema=licht] [--viewport]
// Standaard: volledige pagina. Met --viewport alleen het zichtbare deel.
// Opslag: temporary screenshots/screenshot-N[-label].png
import puppeteer from 'puppeteer';
import { mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opties = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [url = 'http://localhost:3000', label] = args.filter(a => !a.startsWith('--'));
const breedte = Number(opties.breedte || 1440);
const hoogte = Number(opties.hoogte || 900);

const map = 'temporary screenshots';
await mkdir(map, { recursive: true });
const nummers = (await readdir(map)).map(f => Number(f.match(/^screenshot-(\d+)/)?.[1])).filter(Boolean);
const n = (nummers.length ? Math.max(...nummers) : 0) + 1;
const bestand = join(map, `screenshot-${n}${label ? '-' + label : ''}.png`);

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: breedte, height: hoogte, deviceScaleFactor: 1 });
if (opties.thema === 'licht') await page.evaluateOnNewDocument(() => localStorage.setItem('nn-thema', 'licht'));
await page.goto(url, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
// Alles wat bij scrollen verschijnt direct tonen
await page.evaluate(() => document.querySelectorAll('.verschijn').forEach(el => el.classList.add('in-beeld')));
await new Promise(r => setTimeout(r, 1200));
await page.screenshot({ path: bestand, fullPage: !opties.viewport });
await browser.close();
console.log(bestand);
