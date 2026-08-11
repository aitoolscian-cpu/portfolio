/**
 * Builds a crossfading slideshow preview from a folder of stills, for products
 * that can't be driven by a browser (desktop apps).
 *
 * Output matches scripts/demos.mjs, so the card player treats it identically.
 *
 *   node scripts/slideshow.mjs sf-forge
 */
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const W = 1280;
const H = 800;
const HOLD = 1.6; // seconds each still is fully visible
const FADE = 0.4; // crossfade length

const SETS = {
  'sf-forge': {
    dir: 'C:/Users/Cian/Documents/SF Forge  Ogham/Resume Assets/SF Forge',
    /** Ordered to mirror the card blurb: discovery -> design -> deliverable pack. */
    frames: [
      '00-setup-demo-ready.png',
      '04-fields-and-objects.png',
      '03-process-flows.png',
      '05-integration-architecture.png',
      '07-client-solution.png',
      '08-technical-specification.png',
      '09-architectural-reasoning.png',
      '10-user-stories.png',
      '11-effort-estimate.png',
      '06-risks-and-gotchas.png',
    ],
    /** Still used as the card's poster and its no-JS fallback. */
    poster: '00-setup-demo-ready.png',
  },
};

const id = process.argv[2];
const set = SETS[id];
if (!set) throw new Error(`usage: node scripts/slideshow.mjs <${Object.keys(SETS).join('|')}>`);

const files = set.frames.map((f) => path.join(set.dir, f));
for (const f of files) if (!fs.existsSync(f)) throw new Error(`missing frame: ${f}`);

fs.mkdirSync('public/demos', { recursive: true });
fs.mkdirSync('public/shots', { recursive: true });

// Poster: same crop as the video so the handover is invisible.
await sharp(path.join(set.dir, set.poster))
  .resize(W, H, { fit: 'cover', position: 'top' })
  .webp({ quality: 84, effort: 6 })
  .toFile(`public/shots/${id}.webp`);

const L = HOLD + FADE; // each input must carry material for its fade
const inputs = files.flatMap((f) => ['-loop', '1', '-t', String(L), '-i', f]);

// Normalise every still, then chain the crossfades. Offset for the k-th
// transition is k*HOLD, which is what keeps the cadence even.
const scale = files
  .map((_, i) => `[${i}:v]scale=${W}:-1,crop=${W}:${H}:0:(ih-${H})/2,setsar=1,format=yuv420p[s${i}]`)
  .join(';');

let chain = '';
let prev = '[s0]';
for (let k = 1; k < files.length; k++) {
  const out = k === files.length - 1 ? '[vout]' : `[x${k}]`;
  chain += `;${prev}[s${k}]xfade=transition=fade:duration=${FADE}:offset=${(k * HOLD).toFixed(2)}${out}`;
  prev = `[x${k}]`;
}
const filter = `${scale}${chain};[vout]fps=24[v]`;

const run = (args) => execFileSync('ffmpeg', args, { stdio: 'pipe' });

run([...inputs, '-filter_complex', filter, '-map', '[v]', '-an',
  '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', '-y', `public/demos/${id}.mp4`]);

run([...inputs, '-filter_complex', filter, '-map', '[v]', '-an',
  '-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '0', '-row-mt', '1',
  '-deadline', 'good', '-y', `public/demos/${id}.webm`]);

const kb = (p) => (fs.statSync(p).size / 1024).toFixed(0);
const total = (files.length * L - (files.length - 1) * FADE).toFixed(1);
console.log(`${id}: ${files.length} stills, ${total}s loop — mp4 ${kb(`public/demos/${id}.mp4`)}kB, webm ${kb(`public/demos/${id}.webm`)}kB, poster ${kb(`public/shots/${id}.webp`)}kB`);
