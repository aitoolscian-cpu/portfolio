/**
 * Records the short looping previews used on project cards.
 *
 * Playwright drives the real product and captures the session, so the clips are
 * genuine footage rather than a mockup. Each recipe returns the moment the
 * interesting part starts; everything before it is trimmed off.
 *
 *   node scripts/demos.mjs           # all
 *   node scripts/demos.mjs pulse     # one
 */
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public/demos');
const TMP = path.resolve('.demos-tmp');
const SIZE = { width: 1280, height: 800 };

/** Clip length in seconds. Long enough to read, short enough to loop. */
const CLIP = 9;

const RECIPES = {
  cosaint: {
    url: 'http://localhost:3000/',
    async run(page) {
      await page.addStyleTag({
        content: 'nextjs-portal,[data-nextjs-dev-tools-button],#__next-build-watcher{display:none !important}',
      });
      await page.waitForTimeout(1200);
      const mark = Date.now();
      // Walk the compliance bar and the member list the way a Children's
      // Officer would read it.
      await page.mouse.move(640, 400);
      await page.evaluate(() => window.scrollTo({ top: 240, behavior: 'smooth' }));
      await page.waitForTimeout(2600);
      await page.evaluate(() => window.scrollTo({ top: 470, behavior: 'smooth' }));
      await page.waitForTimeout(3200);
      await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'smooth' }));
      await page.waitForTimeout(3400);
      return mark;
    },
  },

  pulse: {
    url: 'https://pulse-broadcast.vercel.app',
    async run(page) {
      // Put the court surface in frame, then start play.
      await page.evaluate(() => window.scrollTo({ top: 620, behavior: 'instant' }));
      await page.waitForTimeout(1400);
      const start = page.getByRole('button', { name: /start broadcast/i }).first();
      await start.click();
      const mark = Date.now();
      await page.waitForTimeout(9600);
      return mark;
    },
  },

  'xr-decision-lab': {
    url: 'https://xr-decision-lab.vercel.app/demo',
    async run(page) {
      await page.waitForTimeout(1800);
      // The scenario picker is static — the simulation itself is the demo.
      // "Start Simulation" is an anchor, not a button.
      await page.getByRole('link', { name: /start simulation/i }).first().click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1200);
      // The simulation sits behind a scenario briefing card.
      const enter = page.getByRole('button', { name: /enter simulation/i }).first();
      if (await enter.count()) {
        await enter.click();
        await page.waitForTimeout(900);
      }
      const mark = Date.now();
      await page.waitForTimeout(9600);
      return mark;
    },
  },
};

const only = process.argv[2];
const names = only ? [only] : Object.keys(RECIPES);
fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

const browser = await chromium.launch();

for (const name of names) {
  const r = RECIPES[name];
  if (!r) throw new Error(`no recipe for "${name}"`);
  const dir = path.join(TMP, name);
  const ctx = await browser.newContext({
    viewport: SIZE,
    recordVideo: { dir, size: SIZE },
  });
  const page = await ctx.newPage();
  const t0 = Date.now();
  let mark = t0;
  try {
    await page.goto(r.url, { waitUntil: 'networkidle', timeout: 60000 });
    mark = await r.run(page);
  } catch (e) {
    console.error(`  ! ${name}: ${String(e).slice(0, 160)}`);
  }
  await ctx.close(); // flushes the .webm

  const raw = fs.readdirSync(dir).find((f) => f.endsWith('.webm'));
  if (!raw) {
    console.error(`  ! ${name}: no video produced`);
    continue;
  }
  const src = path.join(dir, raw);
  const offset = Math.max(0, (mark - t0) / 1000);

  // H.264 for universal playback (iOS included), VP9 for the smaller file.
  const common = ['-ss', String(offset), '-t', String(CLIP), '-i', src, '-an', '-vf', `scale=${SIZE.width}:${SIZE.height},fps=24`];
  execFileSync('ffmpeg', [...common, '-c:v', 'libx264', '-crf', '28', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-y', path.join(OUT, `${name}.mp4`)], { stdio: 'pipe' });
  execFileSync('ffmpeg', [...common, '-c:v', 'libvpx-vp9', '-crf', '40', '-b:v', '0',
    '-row-mt', '1', '-deadline', 'good', '-y', path.join(OUT, `${name}.webm`)], { stdio: 'pipe' });

  const kb = (f) => (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0);
  console.log(`${name}: trimmed at ${offset.toFixed(1)}s — mp4 ${kb(`${name}.mp4`)}kB, webm ${kb(`${name}.webm`)}kB`);
}

await browser.close();
fs.rmSync(TMP, { recursive: true, force: true });
