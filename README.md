# cianodonovan.vercel.app

Personal portfolio — one link for job applications. Vite + React 18 + TypeScript + Tailwind, static, no backend.

**Live:** https://cianodonovan.vercel.app

## Editing content

All copy lives in typed data files. Nothing else needs touching.

| I want to change… | Edit |
| --- | --- |
| Hero line, location, email, LinkedIn, GitHub | `src/data/profile.ts` |
| A job title, dates, or a bullet | `src/data/experience.ts` |
| A project card, or add a new one | `src/data/projects.ts` |
| The three lens one-liners / accent colours | `src/data/lenses.ts` |
| "How I work" items | `src/data/experience.ts` (bottom) |

### Adding a project

1. Add a block to `projects` in `src/data/projects.ts`.
2. Drop a 1280×800 screenshot at `public/shots/<id>.webp`.
3. `featured: true` promotes it to the large tier.
4. `boost` sets which lens leads with it (0–4 per lens).

`href: null` is fine at any tier — the card then offers a walkthrough by email
instead of a live link. Before adding a real `href`, check the rendered page and
its JS bundle for client names; a few of these demos were built as application
artifacts and must stay unlinked until they're scrubbed.

## Redeploy

```bash
npm run build
npx vercel deploy --prod --yes
```

## Regenerating assets

```bash
node scripts/shots.mjs   # capture live project screenshots -> WebP
node scripts/og.mjs      # rebuild the 1200x630 social card
node scripts/demos.mjs   # record the looping card previews (all)
node scripts/demos.mjs pulse   # ...or just one
```

`demos.mjs` drives each product with Playwright and encodes the session to MP4 +
WebM, so the previews are real footage. Add a recipe there, then point the
project's `demo` field at the two files. Needs `ffmpeg` on PATH.

`scripts/shots.mjs` captures the URLs listed in `TARGETS`. Any PNG hand-placed in
`.shots-tmp/` is optimised to WebP in the same run — that's how the local-only
projects get their card art.

## The lens switcher

Three buttons re-weight the page rather than filtering it: project order, the
hero's supporting sentence, which experience bullet leads, and the site accent.
Nothing is ever hidden, and the site reads correctly if it's never touched.
