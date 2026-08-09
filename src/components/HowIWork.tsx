import { howIWork } from '../data/experience';
import { SectionHeader } from './SectionHeader';

export function HowIWork() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-b border-line py-20 sm:py-28">
      <div className="shell">
        <SectionHeader id="how-title" kicker="How I work" title="Three things that are actually true" />

        <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {howIWork.map((item, i) => (
            <div key={item.title} className="bg-pitch p-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-lg font-bold uppercase leading-tight tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
