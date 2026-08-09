import { useEffect, useState } from 'react';
import { ContactIcons } from './Contact';

/** `mobile` links survive down to 375px; the rest appear from md up. */
const SECTIONS = [
  { href: '#experience', label: 'Experience', mobile: true },
  { href: '#work', label: 'Work', mobile: true },
  { href: '#how', label: 'How I work', mobile: false },
  { href: '#contact', label: 'Contact', mobile: false },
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

        {/* Kept on phones too — a screener must be able to reach Experience
            without scrolling the whole project section. */}
        <nav aria-label="Sections">
          <ul className="flex items-center gap-3.5 sm:gap-6">
            {SECTIONS.map((s) => (
              <li key={s.href} className={s.mobile ? '' : 'hidden md:block'}>
                <a
                  href={s.href}
                  className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted transition-colors hover:text-accent sm:text-[0.68rem] sm:tracking-[0.13em]"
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
