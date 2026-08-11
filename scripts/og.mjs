/**
 * Renders public/og.png (1200x630) in the site's own visual language.
 * Fonts are inlined from node_modules so the render is deterministic.
 *
 *   node scripts/og.mjs
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const b64 = (p) => fs.readFileSync(path.resolve(p)).toString('base64');
const archivo = b64('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2');
const mono = b64('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2');

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${archivo}) format('woff2-variations');font-weight:100 900;}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:500;}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0B0F0E;color:#E9EEEA;overflow:hidden;position:relative;
  background-image:linear-gradient(to right,rgba(255,255,255,.03) 1px,transparent 1px),
                   linear-gradient(to bottom,rgba(255,255,255,.03) 1px,transparent 1px);
  background-size:75px 75px;}
.scan{position:absolute;top:0;left:0;right:0;height:4px;
  background:linear-gradient(to right,#5AA9E6 0%,#5AA9E6 33.3%,#E8A33D 33.3%,#E8A33D 66.6%,#1FA463 66.6%,#1FA463 100%);}
.wrap{position:absolute;inset:0;padding:74px 80px;display:flex;flex-direction:column;justify-content:space-between}
.kicker{font-family:Mono;font-size:17px;letter-spacing:.2em;text-transform:uppercase;color:#9AACA3}
h1{font-family:Archivo;font-weight:800;font-size:112px;line-height:.9;letter-spacing:-.025em;
  text-transform:uppercase;position:relative;padding-left:26px;margin-top:34px}
h1::before{content:"";position:absolute;left:0;top:.09em;width:7px;height:1.83em;background:#1FA463}
p.lead{margin-top:34px;font-family:Archivo;font-weight:400;font-size:29px;line-height:1.42;color:rgba(233,238,234,.9);max-width:960px}
.foot{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #24312C;padding-top:24px}
.meta{font-family:Mono;font-size:15px;white-space:nowrap;letter-spacing:.13em;text-transform:uppercase;color:#9AACA3}
.lenses{display:flex;gap:10px}
.lens{font-family:Mono;font-size:15px;letter-spacing:.13em;text-transform:uppercase;
  padding:9px 15px;border:1px solid #24312C;color:#9AACA3;display:flex;align-items:center;gap:8px}
.g{font-size:16px}
.d .g{color:#5AA9E6}.p .g{color:#E8A33D}.b .g{color:#1FA463}
</style></head><body>
<div class="scan"></div>
<div class="wrap">
  <div>
    <div class="kicker">Product &amp; Delivery &middot; Sports Tech &middot; AI Builder</div>
    <h1>Cian<br>O&rsquo;Donovan</h1>
    <p class="lead">8+ years shipping enterprise platforms &mdash; and a shelf of self-built sports, AI and game projects to prove I don&rsquo;t just manage software.</p>
  </div>
  <div class="foot">
    <div class="meta">Irish &amp; Canadian &middot; Buenos Aires &amp; Vancouver &middot; Remote</div>
    <div class="lenses">
      <div class="lens d"><span class="g">&#9881;</span> Delivery</div>
      <div class="lens p"><span class="g">&#9670;</span> Product</div>
      <div class="lens b"><span class="g">&#9889;</span> Builds</div>
    </div>
  </div>
</div>
</body></html>`;

const tmp = path.resolve('.og.html');
fs.writeFileSync(tmp, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto('file://' + tmp.replace(/\\/g, '/'));
await page.waitForTimeout(1200);
await page.screenshot({ path: path.resolve('public/og.png') });
await browser.close();
fs.unlinkSync(tmp);
console.log('og.png written —', (fs.statSync('public/og.png').size / 1024).toFixed(0) + 'kB');
