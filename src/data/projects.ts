/**
 * Selected builds.
 *
 * To add a project: copy a block, fill it in, drop a 1280x800 WebP in
 * /public/shots, and it appears. `featured: true` promotes it to the large
 * tier. A null `href` is fine at any tier — the card then offers a walkthrough
 * by email instead of a live link.
 */

import type { LensId } from './lenses';

export type Category = 'Sports' | 'AI' | 'Enterprise';

export interface Project {
  id: string;
  name: string;
  /** One line: what the thing is. */
  what: string;
  /** Two or three lines: what it demonstrates. Written for recruiters. */
  soWhat: string;
  stack: string[];
  categories: Category[];
  /**
   * Live URL, or null for projects that aren't publicly deployed. Before
   * adding one, check the rendered page and JS bundle for client names — a
   * few of these demos were built as application artifacts and must stay
   * unlinked until they're scrubbed.
   */
  href: string | null;
  shot: string;
  alt: string;
  featured: boolean;
  /** Build state, e.g. "Work in progress". Omit for finished work. */
  status?: string;
  /** Non-affiliation note rendered under the card. */
  note?: string;
  /**
   * Which lens this project answers best, 0–4. Categories alone are too blunt
   * here — most of the work is "Sports", so the lens order is hand-set.
   */
  boost?: Partial<Record<LensId, number>>;
}

const CONCEPT_NOTE = 'Independent concept demo. Fictional data. Not affiliated with any company.';

export const projects: Project[] = [
  {
    id: 'sf-forge',
    name: 'SF Forge — AI Solution Design Platform',
    what: 'Desktop app that turns discovery notes into Salesforce architecture, specs and deployable metadata.',
    soWhat:
      'A 15,000-line Python application with a local retrieval layer built over the Salesforce Metadata API, Apex and SOQL documentation — so the generated XML follows the actual spec instead of guessing at it. It connects to a live org, validates against it and deploys what it designs. This is my consulting job, automated end to end.',
    stack: ['Python', 'Claude API', 'Local RAG', 'Salesforce Metadata API', 'customtkinter'],
    categories: ['AI', 'Enterprise'],
    href: null,
    shot: '/shots/sf-forge.webp',
    alt: 'SF Forge desktop application showing the Salesforce solution design workspace.',
    featured: true,
    boost: { delivery: 4, product: 4, builds: 3 },
  },
  {
    id: 'cosaint',
    name: 'Cosaint — Safeguarding Compliance for Irish Clubs',
    what: 'Tracks Garda vetting, safeguarding certs and first aid for clubs and kids’ activity providers.',
    soWhat:
      'Chases renewals by magic-link email, builds the Child Safeguarding Statement required under the Children First Act 2015, and produces a one-tap compliance pack. It deliberately stores status and dates only — never vetting disclosures — with that rule enforced in the schema, the server and the UI, so a volunteer Children’s Officer carries the smallest possible GDPR footprint.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Postgres RLS', 'Playwright'],
    categories: ['Enterprise'],
    href: null,
    shot: '/shots/cosaint.webp',
    alt: 'Cosaint dashboard preview: a club compliance bar reading 20 valid, 3 renewing soon, 1 expired, above a member list with vetting and safeguarding status chips.',
    featured: true,
    boost: { delivery: 3, product: 3, builds: 2 },
  },
  {
    id: 'pulse',
    name: 'PULSE — Multi-Sensory Sports Broadcast',
    what: 'A live basketball game you can follow without looking at it.',
    soWhat:
      'One event stream, four parallel sensory channels: a tactile-style visual surface, phone haptics, sonification and spoken play-by-play. An accessibility-first fan experience taken all the way to something you can actually use in a browser, rather than a concept deck about one.',
    stack: ['React', 'TypeScript', 'Web Audio', 'Vibration API', 'Canvas'],
    categories: ['Sports', 'AI'],
    href: 'https://pulse-broadcast.vercel.app',
    shot: '/shots/pulse.webp',
    alt: 'PULSE broadcast interface showing a dot-matrix court surface, score and an audio mixer.',
    featured: true,
    note: CONCEPT_NOTE,
    boost: { builds: 3, product: 2 },
  },
  {
    id: 'fan-intelligence',
    name: 'Fan Intelligence Platform',
    what: 'Turns fan data into commercial decisions for rights holders.',
    soWhat:
      'Segments a fan base, models sponsorship and partnership value, and projects revenue twelve months out under different strategies. This is the discipline I do for a living — CRM, data models, commercial stakeholders — pointed at sport.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Data viz'],
    categories: ['Sports', 'Enterprise'],
    href: 'https://fan-data.vercel.app',
    shot: '/shots/fan-intelligence.webp',
    alt: 'Fan Intelligence Platform landing screen with revenue simulation call to action and summary statistics.',
    featured: true,
    boost: { delivery: 3, product: 2 },
  },
  {
    id: 'xr-decision-lab',
    name: 'XR Decision Lab',
    what: 'Scores how fast and how well athletes decide under match pressure.',
    soWhat:
      'Adaptive session difficulty, decision-quality scoring and a coach-facing analytics layer. The loop I run in enterprise delivery — instrument it, measure it, feed the findings back into the next phase — applied to athlete performance.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    categories: ['Sports', 'AI'],
    href: 'https://xr-decision-lab.vercel.app',
    shot: '/shots/xr-decision-lab.webp',
    alt: 'XR Decision Lab dashboard showing pressure window, decision quality and session confidence metrics.',
    featured: true,
    status: 'Work in progress',
    note: 'Concept demo. Simulated data.',
    boost: { product: 3, builds: 2, delivery: 1 },
  },
  {
    id: 'nba-intelligence',
    name: 'NBA Intelligence Platform',
    what: 'Front-office decision support across trades, draft, contracts and workload.',
    soWhat:
      'A full league file — thirty teams, roster imports, career totals, contracts, scouting and staff — with day-to-day operations built on top. The heaviest data model of anything here.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    categories: ['Sports', 'AI'],
    href: null,
    shot: '/shots/nba-intelligence.webp',
    alt: 'NBA Intelligence Platform command centre with season, roster and league file summary panels.',
    featured: false,
    boost: { builds: 2, delivery: 1 },
  },
];

export const featured = projects.filter((p) => p.featured);
export const experiments = projects.filter((p) => !p.featured);
