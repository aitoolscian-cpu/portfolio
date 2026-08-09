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

function useOrdered(list: Project[]) {
  const { lens } = useLens();
  return useMemo(() => {
    const active = lensById(lens);
    if (!active || !lens) return { items: list, matched: new Set<string>() };
    const scored = list.map((p, i) => ({ p, i, s: score(p, lens, active.favours) }));
    scored.sort((a, b) => b.s - a.s || a.i - b.i);
    const top = scored[0]?.s ?? 0;
    return {
      items: scored.map((x) => x.p),
      // Only flag genuinely strong answers, not everything that scrapes a point.
      matched: new Set(scored.filter((x) => x.s >= Math.max(20, top)).map((x) => x.p.id)),
    };
  }, [list, lens]);
}

export function Projects() {
  const { items: feat, matched: featMatched } = useOrdered(featured);
  const { items: exps, matched: expMatched } = useOrdered(experiments);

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
            <FeaturedCard key={p.id} p={p} matched={featMatched.has(p.id)} flip={i % 2 === 1} />
          ))}
        </div>

        {exps.length > 0 && (
          <div className="mt-20">
            <p className="kicker mb-6 border-t border-line pt-8">
              {exps.length > 1 ? 'More experiments' : 'Also built'}
            </p>
            <div className={`grid gap-5 ${exps.length > 1 ? 'sm:grid-cols-2' : 'sm:max-w-xl'}`}>
              {exps.map((p) => (
                <CompactCard key={p.id} p={p} matched={expMatched.has(p.id)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
