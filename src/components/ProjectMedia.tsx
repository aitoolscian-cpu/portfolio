import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/projects';

/**
 * Card art. A still by default; where a project has a recorded preview, the
 * still becomes the poster for a short muted loop.
 *
 * Nothing downloads until the card is near the viewport, playback stops once it
 * leaves, and `prefers-reduced-motion` never starts it — the poster stays put
 * and the control is there if someone wants it anyway.
 */
export function ProjectMedia({ p, className = '' }: { p: Project; className?: string }) {
  const frame = 'w-full border border-line bg-pitch object-cover';

  if (!p.demo) {
    return (
      <img
        src={p.shot}
        alt={p.alt}
        width={1280}
        height={800}
        loading="lazy"
        decoding="async"
        className={`${frame} ${className}`}
      />
    );
  }

  return <Preview p={p} className={className} frame={frame} />;
}

function Preview({ p, className, frame }: { p: Project; className: string; frame: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false); // sources mounted
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [manual, setManual] = useState(false); // user took control

  const reduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Arm when the card gets close; track visibility separately so playback is
  // decided by state rather than by whichever observer happened to fire first.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    const arm = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true);
          arm.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    arm.observe(el);

    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    seen.observe(el);

    return () => {
      arm.disconnect();
      seen.disconnect();
    };
  }, []);

  // <source> children only exist once armed, so the element needs a nudge.
  // Must run before the playback effect below.
  useEffect(() => {
    if (armed) video.current?.load();
  }, [armed]);

  useEffect(() => {
    const v = video.current;
    if (!v || !armed) return;
    if (visible && !reduced && !manual) v.play().catch(() => {});
    else if (!visible) v.pause();
  }, [armed, visible, reduced, manual]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    setManual(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <video
        ref={video}
        poster={p.shot}
        width={1280}
        height={800}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`Screen recording — ${p.alt}`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={frame}
      >
        {armed && (
          <>
            <source src={p.demo!.webm} type="video/webm" />
            <source src={p.demo!.mp4} type="video/mp4" />
          </>
        )}
      </video>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause the ${p.name} preview` : `Play the ${p.name} preview`}
        className="absolute bottom-3 right-3 flex items-center gap-2 border border-line bg-ink/85 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-bone backdrop-blur transition-colors hover:border-accent hover:text-accent"
      >
        <span aria-hidden="true">{playing ? '❙❙' : '▶'}</span>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}
