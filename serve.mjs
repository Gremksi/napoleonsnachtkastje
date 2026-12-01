// Eenvoudige lokale server voor de map website/ op http://localhost:3000
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('website');
const PORT = 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon',
  '.webp': 'image/webp', '.woff2': 'font/woff2'
};

createServer(async (req, res) => {
  try {
    let pad = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let bestand = normalize(join(ROOT, pad));
    if (!bestand.startsWith(ROOT)) { res.writeHead(403).end('Verboden'); return; }
    if ((await stat(bestand).catch(() => null))?.isDirectory()) bestand = join(bestand, 'index.html');
    const data = await readFile(bestand);
    res.writeHead(200, { 'Content-Type': TYPES[extname(bestand).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Niet gevonden');
  }
}).listen(PORT, () => console.log(`Server draait op http://localhost:${PORT}`));
