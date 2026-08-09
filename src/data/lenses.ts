/**
 * The Lens switcher. Three ways of reading the same person.
 * A lens never hides anything — it re-orders projects, swaps the hero's
 * supporting line, and marks the most relevant bullet in each role.
 */

import type { Category } from './projects';

export type LensId = 'delivery' | 'product' | 'builds';

export interface Lens {
  id: LensId;
  glyph: string;
  label: string;
  /** Replaces the hero's supporting sentence when this lens is active. */
  line: string;
  /** Project categories to float to the top, in priority order. */
  favours: Category[];
  /** CSS accent, as an "R G B" triplet for Tailwind's alpha syntax. */
  accent: string;
}

export const lenses: Lens[] = [
  {
    id: 'delivery',
    glyph: '⚙',
    label: 'Delivery',
    line: 'I run enterprise implementations end to end — discovery, build coordination, UAT, launch, hypercare — for programs up to $2M and teams of fifteen.',
    favours: ['Enterprise'],
    accent: '90 169 230',
  },
  {
    id: 'product',
    glyph: '◆',
    label: 'Product',
    line: 'I turn business goals into journeys, requirements and prioritised backlogs — then use adoption data to decide what gets built next.',
    favours: ['Enterprise', 'AI'],
    accent: '232 163 61',
  },
  {
    id: 'builds',
    glyph: '⚡',
    label: 'Sports & AI Builds',
    line: 'I build working sports and AI products in my own time — real data, real interfaces, shipped and playable, not slide decks.',
    favours: ['Sports', 'AI', 'Games'],
    accent: '31 164 99',
  },
];

/** Accent used when no lens is selected. */
export const DEFAULT_ACCENT = '31 164 99';

export const lensById = (id: LensId | null) => lenses.find((l) => l.id === id) ?? null;
