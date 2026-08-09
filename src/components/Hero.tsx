import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { lensById } from '../data/lenses';
import { profile } from '../data/profile';
import { useLens } from '../lib/lens';
import { ArrowIcon } from './Icons';
import { LensSwitcher } from './LensSwitcher';

export function Hero() {
  const { lens } = useLens();
  const reduce = useReducedMotion();
  const active = lensById(lens);
  const line = active?.line ?? profile.headline;

  return (
    <section id="top" className="relative overflow-hidden border-b border-line pt-28 sm:pt-32">
      {/* Broadcast scan bar */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />

      <div className="shell pb-14 sm:pb-20">
        <p className="kicker mb-5">Product &amp; Delivery · Sports Tech · AI Builder</p>

        <h1 className="max-w-4xl text-[clamp(2.6rem,8vw,5.4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]">
          Cian
          <br />
          O&rsquo;Donovan
        </h1>

        <div className="mt-7 min-h-[7.5rem] max-w-2xl sm:min-h-[6rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={lens ?? 'default'}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="text-lg leading-relaxed text-bone/85 sm:text-xl"
            >
              {line}
            </motion.p>
          </AnimatePresence>
        </div>

        <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.11em] text-muted">
          {profile.locationLine.map((item, i) => (
            <li key={item} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="text-line">·</span>}
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#work" className="btn-primary">
            See the work <ArrowIcon />
          </a>
          <a href="#experience" className="btn-ghost">
            Experience
          </a>
        </div>

        <div className="mt-14 max-w-2xl border-t border-line pt-8">
          <LensSwitcher />
        </div>
      </div>
    </section>
  );
}
