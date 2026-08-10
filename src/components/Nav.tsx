import { useEffect, useState } from 'react';
import { ContactIcons } from './Contact';

/**
 * Every section link is reachable at every width — there is no menu to open,
 * so anything hidden here is simply unreachable on a phone. Contact is not in
 * this list because `ContactIcons` sits beside it at all widths.
 */
const SECTIONS = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#how', label: 'How I work' },
];

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
        solid ? 'border-line bg-ink/92 backdrop-blur' : 'border-transparent bg-transparent',
      ].join(' ')}
    >
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a href="#top" className="hidden font-mono text-[0.72rem] uppercase tracking-[0.16em] text-bone sm:block">
          C. O&rsquo;Donovan
        </a>

        <nav aria-label="Sections">
          <ul className="flex items-center gap-3 sm:gap-6">
            {SECTIONS.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-accent sm:tracking-[0.13em]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ContactIcons />
      </div>
    </header>
  );
}
