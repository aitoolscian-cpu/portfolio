import type { Project } from '../data/projects';
import { ArrowIcon } from './Icons';

function Shot({ p, className = '' }: { p: Project; className?: string }) {
  return (
    <img
      src={p.shot}
      alt={p.alt}
      width={1280}
      height={800}
      loading="lazy"
      decoding="async"
      className={`w-full border border-line bg-pitch object-cover ${className}`}
    />
  );
}

function Tags({ p }: { p: Project }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {p.stack.map((s) => (
        <li key={s} className="tag">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Cats({ p, matched }: { p: Project; matched: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.categories.map((c) => (
        <span key={c} className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-accent">
          {c}
        </span>
      ))}
      {matched && (
        <span className="border border-accent/60 px-1.5 py-px font-mono text-[0.6rem] uppercase tracking-[0.12em] text-accent">
          Match
        </span>
      )}
    </div>
  );
}

function Link({ p }: { p: Project }) {
  if (!p.href) {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.13em] text-muted/80">
        Local build · not publicly deployed
      </span>
    );
  }
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.13em] text-bone transition-colors hover:text-accent"
    >
      Open live <ArrowIcon />
      <span className="sr-only">— {p.name} (opens in a new tab)</span>
    </a>
  );
}

export function FeaturedCard({ p, matched, flip }: { p: Project; matched: boolean; flip: boolean }) {
  return (
    <article className="grid items-center gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Shot p={p} />
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <Cats p={p} matched={matched} />
        <h3 className="mt-3 text-[clamp(1.3rem,2.6vw,1.8rem)] font-bold uppercase leading-[1.05] tracking-[-0.01em]">
          {p.name}
        </h3>
        <p className="mt-3 text-base text-bone/85">{p.what}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.soWhat}</p>
        <div className="mt-5">
          <Tags p={p} />
        </div>
        <div className="mt-6">
          <Link p={p} />
        </div>
        {p.note && <p className="mt-4 font-mono text-[0.62rem] leading-relaxed text-muted/70">{p.note}</p>}
      </div>
    </article>
  );
}

export function CompactCard({ p, matched }: { p: Project; matched: boolean }) {
  return (
    <article className="panel flex h-full flex-col p-4">
      <Shot p={p} className="mb-4" />
      <Cats p={p} matched={matched} />
      <h3 className="mt-2 text-lg font-bold uppercase leading-tight tracking-[-0.01em]">{p.name}</h3>
      <p className="mt-2 text-sm text-bone/80">{p.what}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.soWhat}</p>
      <div className="mt-4">
        <Tags p={p} />
      </div>
      <div className="mt-auto pt-5">
        <Link p={p} />
      </div>
      {p.note && <p className="mt-3 font-mono text-[0.62rem] leading-relaxed text-muted/70">{p.note}</p>}
    </article>
  );
}
