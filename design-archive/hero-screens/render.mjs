/* Saves the homepage hero stills. Run from the project folder with Playwright available:
   node design-archive/hero-screens/render.mjs <folder that has playwright-core> [out folder] [scene] */
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve, extname } from 'node:path';
import sharp from 'sharp';
import { drawing, shade } from './scenes.mjs';
const { chromium } = createRequire(resolve(process.argv[2], 'x.js'))('playwright-core');
const out = process.argv[3] || 'public/screens/hero', pick = process.argv[4];
await mkdir(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = http.createServer(async (req, res) => { try { const p = decodeURIComponent(req.url.split('?')[0]); res.setHeader('Content-Type', types[extname(p)] || 'application/octet-stream'); res.end(await readFile(join(process.cwd(), p))); } catch { res.statusCode = 404; res.end(); } }).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const b = await chromium.launch({ channel: 'chrome' });
const shot = async (s, q = '', phone = false) => {
  const p = await b.newPage({ viewport: phone ? { width: 780, height: 1560 } : { width: 1800, height: 1000 } });
  p.on('pageerror', (e) => console.log('error', s, q, e.message)); p.on('console', (m) => m.type() === 'error' && console.log(s, m.text().slice(0, 300)));
  await p.goto(`http://127.0.0.1:${server.address().port}/design-archive/hero-screens/screens.html?s=${s}${q}`);
  await p.waitForFunction('window.ready', null, { timeout: 240000 });
  const png = await p.screenshot({ omitBackground: true }), rects = await p.evaluate('window.rects'); await p.close(); return { png, rects };
};
const save = (png, name, quality = 84) => sharp(png).webp({ quality, alphaQuality: 90, effort: 6 }).toFile(join(out, `${name}.webp`));
const still = async (s, W, H) => { const { px, over } = shade(s, W, H); return sharp(px, { raw: { width: W, height: H, channels: 3 } }).composite([{ input: Buffer.from(over) }]).png().toBuffer(); };
const lay = (a, b) => sharp(a).composite([{ input: b }]).png().toBuffer();
const lines = (s) => sharp(Buffer.from(drawing(s, 1800, 1000)), { unlimited: true }).png().toBuffer();
const want = (s) => !pick || pick.split(',').includes(s);
if (want('main')) {
  // a soft shade where the heading sits, so white words stay clear
  const calm = Buffer.from('<svg width="1800" height="1000"><radialGradient id="g"><stop offset="0" stop-color="#16243f" stop-opacity=".62"/><stop offset=".55" stop-color="#16243f" stop-opacity=".4"/><stop offset="1" stop-color="#16243f" stop-opacity="0"/></radialGradient><ellipse cx="900" cy="440" rx="820" ry="270" fill="url(#g)"/></svg>');
  await save(await lay(await still('main', 1800, 1000), calm), 'about-photo');
  await save(await lay(await lines('main'), (await shot('main', '&ink')).png), 'about-ink', 60);
  for (const part of ['bar', 'logo', 'nav', 'call', 'title', 'sub']) {
    const { png, rects } = await shot('main', `&only=${part}`), [x, y, w, h] = rects[part], pad = part === 'bar' ? 0 : 6;
    const box = { left: Math.max(0, Math.floor(x) - pad), top: Math.max(0, Math.floor(y) - pad), width: Math.min(1800, Math.ceil(w) + pad * 2), height: Math.ceil(h) + pad * 2 };
    await save(await sharp(png).extract(box).toBuffer(), `about-${part}`, 92); console.log(`['${part}', ${box.left}, ${box.top}, ${box.width}],`);
  }
}
for (const s of ['web', 'ai']) if (want(s)) { await save(await lay(await still(s, 1800, 1000), (await shot(s)).png), s); await save(await lay(await lines(s), (await shot(s, '&ink')).png), `${s}-ink`, 60); }
for (const s of ['phone-a', 'phone-b']) if (want(s)) await save(await lay(await still(s, 780, 1560), (await shot(s, '', true)).png), s);
await b.close(); server.close();
