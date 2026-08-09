import { useState } from 'react';
import { roles } from '../data/experience';
import { profile } from '../data/profile';
import { useLens } from '../lib/lens';
import { SectionHeader } from './SectionHeader';

const VISIBLE = 3;

function Role({ role }: { role: (typeof roles)[number] }) {
  const { lens } = useLens();
  const [open, setOpen] = useState(false);

  // With a lens on, the matching bullet leads. Order is otherwise as authored.
  const bullets = lens
    ? [...role.bullets].sort((a, b) => Number(b.lens.includes(lens)) - Number(a.lens.includes(lens)))
    : role.bullets;

  const shown = open ? bullets : bullets.slice(0, VISIBLE);
  const hidden = bullets.length - VISIBLE;

  return (
    <article className="grid gap-4 border-t border-line py-8 sm:grid-cols-12 sm:gap-8">
      <div className="sm:col-span-4">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-accent">
          {role.start} — {role.end}
        </p>
        <h3 className="mt-2 text-lg font-bold uppercase leading-tight tracking-[-0.01em]">{role.title}</h3>
        <p className="mt-1 text-sm text-bone/80">
          {role.company}
          {role.note && <span className="text-muted"> ({role.note})</span>}
        </p>
      </div>

      <div className="sm:col-span-8">
        <ul className="space-y-3">
          {shown.map((b) => {
            const hit = Boolean(lens && b.lens.includes(lens));
            return (
              <li
                key={b.text}
                className={[
                  'border-l-2 pl-4 text-[0.95rem] leading-relaxed transition-colors',
                  hit ? 'border-accent text-bone' : 'border-line text-muted',
                ].join(' ')}
              >
                {b.text}
              </li>
            );
          })}
        </ul>

        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent"
          >
            {open ? 'Less' : `+${hidden} more`}
          </button>
        )}
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="border-b border-line py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          id="exp-title"
          kicker="Experience"
          title="Eight years of enterprise delivery"
          lead="Consulting-side product and delivery leadership: programs up to $2M, distributed teams, media and public-sector clients."
        />

        <div>
          {roles.map((r) => (
            <Role key={r.id} role={r} />
          ))}
        </div>

        <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-4">
            <p className="kicker">Certifications &amp; education</p>
          </div>
          <div className="sm:col-span-8">
            <ul className="flex flex-wrap gap-1.5">
              {profile.certifications.map((c) => (
                <li key={c} className="tag">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.95rem] text-muted">{profile.education}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
