/**
 * Designed card art for projects that can't be screenshotted (desktop apps).
 * Rendered in the site's own visual language, not stock imagery.
 *
 *   node scripts/placeholder.mjs <id> "<Title>" "<subtitle>"
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [id, title, subtitle] = process.argv.slice(2);
if (!id) throw new Error('usage: node scripts/placeholder.mjs <id> "<Title>" "<subtitle>"');

const b64 = (p) => fs.readFileSync(path.resolve(p)).toString('base64');
const archivo = b64('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2');
const mono = b64('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${archivo}) format('woff2-variations');font-weight:100 900;}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:500;}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:800px;background:#0B0F0E;color:#E9EEEA;overflow:hidden;position:relative;
 background-image:linear-gradient(to right,rgba(255,255,255,.028) 1px,transparent 1px),
                  linear-gradient(to bottom,rgba(255,255,255,.028) 1px,transparent 1px);
 background-size:80px 80px;}
.scan{position:absolute;top:0;left:0;right:0;height:5px;background:#1FA463;opacity:.85}
.wrap{position:absolute;inset:0;padding:88px 92px;display:flex;flex-direction:column;justify-content:center}
.kicker{font-family:Mono;font-size:19px;letter-spacing:.2em;text-transform:uppercase;color:#9AACA3;margin-bottom:30px}
h1{font-family:Archivo;font-weight:800;font-size:88px;line-height:.94;letter-spacing:-.025em;text-transform:uppercase;
 position:relative;padding-left:30px;max-width:1000px}
h1::before{content:"";position:absolute;left:0;top:.1em;width:8px;height:calc(100% - .2em);background:#1FA463}
p{margin-top:34px;font-family:Archivo;font-size:30px;line-height:1.45;color:rgba(233,238,234,.82);max-width:880px}
.foot{position:absolute;left:92px;right:92px;bottom:70px;display:flex;gap:12px}
.chip{font-family:Mono;font-size:16px;letter-spacing:.13em;text-transform:uppercase;padding:10px 16px;
 border:1px solid #24312C;color:#9AACA3}
</style></head><body>
<div class="scan"></div>
<div class="wrap">
  <div class="kicker">Desktop application</div>
  <h1>${title}</h1>
  <p>${subtitle}</p>
</div>
<div class="foot">
  <div class="chip">Python</div><div class="chip">Local RAG</div><div class="chip">Claude API</div>
  <div class="chip">Salesforce Metadata API</div>
</div>
</body></html>`;

const tmp = path.resolve(`.ph-${id}.html`);
fs.writeFileSync(tmp, html);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
await page.goto('file://' + tmp.replace(/\\/g, '/'));
await page.waitForTimeout(900);
const buf = await page.screenshot();
await browser.close();
fs.unlinkSync(tmp);

await sharp(buf).resize(1280, 800).webp({ quality: 84, effort: 6 }).toFile(`public/shots/${id}.webp`);
console.log(`public/shots/${id}.webp written`);
