import { useMemo } from 'react';
import { lensById, type LensId } from '../data/lenses';
import { experiments, featured, type Project } from '../data/projects';
import { useLens } from '../lib/lens';
import { CompactCard, FeaturedCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

/**
 * Hand-set boost dominates; category overlap only breaks ties. Higher floats
 * to the top, and equal scores keep the authored order.
 */
function score(p: Project, lens: LensId, favours: readonly string[]) {
  let s = (p.boost?.[lens] ?? 0) * 10;
  favours.forEach((cat, i) => {
    if (p.categories.includes(cat as Project['categories'][number])) s += favours.length - i;
  });
  return s;
}

/** Order is the only signal a lens sends here — nothing is flagged or hidden. */
function useOrdered(list: Project[]) {
  const { lens } = useLens();
  return useMemo(() => {
    const active = lensById(lens);
    if (!active || !lens) return list;
    return list
      .map((p, i) => ({ p, i, s: score(p, lens, active.favours) }))
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .map((x) => x.p);
  }, [list, lens]);
}

export function Projects() {
  const feat = useOrdered(featured);
  const exps = useOrdered(experiments);

  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-line py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          id="work-title"
          kicker="Selected builds"
          title="Things I built because I wanted them to exist"
          lead="Side projects, built end to end. Some are live and playable; a couple run locally. Every one of them started as a question I couldn't answer with a document."
        />

        <div className="space-y-14">
          {feat.map((p, i) => (
            <FeaturedCard key={p.id} p={p} flip={i % 2 === 1} />
          ))}
        </div>

        {exps.length > 0 && (
          <div className="mt-20">
            <p className="kicker mb-6 border-t border-line pt-8">
              {exps.length > 1 ? 'More experiments' : 'Also built'}
            </p>
            <div className={`grid gap-5 ${exps.length > 1 ? 'sm:grid-cols-2' : 'sm:max-w-xl'}`}>
              {exps.map((p) => (
                <CompactCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
