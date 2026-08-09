import { lenses } from '../data/lenses';
import { useLens } from '../lib/lens';

/**
 * The signature element. A scoreboard-style segmented control that re-weights
 * the page: project order, hero line, experience emphasis and the site accent.
 * It never hides anything, and the page reads fine if it's never touched.
 */
export function LensSwitcher({ compact = false }: { compact?: boolean }) {
  const { lens, toggle, setLens } = useLens();

  return (
    <div className={compact ? '' : 'w-full'}>
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="kicker">Read this site as — nothing gets hidden</span>
        {lens && (
          <button
            type="button"
            onClick={() => setLens(null)}
            className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted underline decoration-line underline-offset-4 hover:text-accent"
          >
            Reset
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label="Re-weight this site for a role type"
        className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3"
      >
        {lenses.map((l) => {
          const active = lens === l.id;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => toggle(l.id)}
              aria-pressed={active}
              style={active ? { backgroundColor: `rgb(${l.accent})` } : undefined}
              className={[
                'group flex items-center gap-3 px-4 py-3 text-left transition-colors',
                active ? 'text-ink' : 'bg-pitch text-bone hover:bg-surface',
              ].join(' ')}
            >
              <span aria-hidden="true" className={`text-base leading-none ${active ? 'text-ink' : 'text-accent'}`}>
                {l.glyph}
              </span>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.13em]">{l.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
