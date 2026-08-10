import { useEffect, useState } from 'react';
import { getEmail } from '../data/profile';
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

function Cats({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.categories.map((c) => (
        <span key={c} className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-accent">
          {c}
        </span>
      ))}
      {/* Bordered so it reads as state, not as another category. */}
      {p.status && (
        <span className="border border-accent/60 px-1.5 py-px font-mono text-[0.62rem] uppercase tracking-[0.12em] text-accent">
          {p.status}
        </span>
      )}
    </div>
  );
}

const ACTION =
  'inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.13em] text-bone transition-colors hover:text-accent';

/**
 * Every card offers something to do. Projects with no public URL offer a
 * walkthrough by email — the address is assembled after mount, same as
 * `EmailLink`, so it never sits in the served HTML.
 */
function Link({ p }: { p: Project }) {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => setEmail(getEmail()), []);

  if (p.href) {
    return (
      <a href={p.href} target="_blank" rel="noreferrer noopener" className={ACTION}>
        Open live <ArrowIcon />
        <span className="sr-only">— {p.name} (opens in a new tab)</span>
      </a>
    );
  }

  const subject = encodeURIComponent(`Walkthrough — ${p.name}`);
  return (
    <div className="flex flex-col gap-2">
      <a href={email ? `mailto:${email}?subject=${subject}` : '#contact'} className={ACTION}>
        Request a walkthrough <ArrowIcon />
        <span className="sr-only">— {p.name}, by email</span>
      </a>
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.13em] text-muted">
        Not publicly deployed
      </span>
    </div>
  );
}

export function FeaturedCard({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Shot p={p} />
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <Cats p={p} />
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
        {p.note && <p className="mt-4 font-mono text-[0.7rem] leading-relaxed text-muted">{p.note}</p>}
      </div>
    </article>
  );
}

export function CompactCard({ p }: { p: Project }) {
  return (
    <article className="panel flex h-full flex-col p-4">
      <Shot p={p} className="mb-4" />
      <Cats p={p} />
      <h3 className="mt-2 text-lg font-bold uppercase leading-tight tracking-[-0.01em]">{p.name}</h3>
      <p className="mt-2 text-sm text-bone/80">{p.what}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.soWhat}</p>
      <div className="mt-4">
        <Tags p={p} />
      </div>
      <div className="mt-auto pt-5">
        <Link p={p} />
      </div>
      {p.note && <p className="mt-3 font-mono text-[0.7rem] leading-relaxed text-muted">{p.note}</p>}
    </article>
  );
}
