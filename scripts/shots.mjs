/**
 * Capture live project screenshots and optimise them to WebP.
 * Local-only projects are served from a prebuilt dist by the caller.
 *
 *   node scripts/shots.mjs
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public/shots');
const TMP = path.resolve('.shots-tmp');

/** id -> url. ids must match `shot` filenames in src/data/projects.ts */
const TARGETS = [
  { id: 'pulse', url: 'https://pulse-broadcast.vercel.app', settle: 4000 },
  { id: 'fan-intelligence', url: 'https://fan-data.vercel.app', settle: 3500 },
  { id: 'xr-decision-lab', url: 'https://xr-decision-lab.vercel.app', settle: 3500 },
];

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 2,
  reducedMotion: 'reduce',
});

for (const t of TARGETS) {
  const page = await ctx.newPage();
  const png = path.join(TMP, `${t.id}.png`);
  try {
    await page.goto(t.url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(t.settle);
    await page.screenshot({ path: png });
    console.log(`captured ${t.id}`);
  } catch (e) {
    console.error(`FAILED ${t.id}: ${e}`);
  }
  await page.close();
}

await browser.close();

// Optimise every PNG sitting in the temp dir (captured or hand-placed).
for (const file of fs.readdirSync(TMP).filter((f) => f.endsWith('.png'))) {
  const id = path.basename(file, '.png');
  await sharp(path.join(TMP, file))
    .resize(1280, 800, { fit: 'cover', position: 'top' })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(OUT, `${id}.webp`));
  const kb = (fs.statSync(path.join(OUT, `${id}.webp`)).size / 1024).toFixed(0);
  console.log(`webp ${id}.webp — ${kb}kB`);
}
