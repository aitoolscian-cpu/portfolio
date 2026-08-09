import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DEFAULT_ACCENT, lensById, type LensId } from '../data/lenses';

interface LensState {
  lens: LensId | null;
  setLens: (id: LensId | null) => void;
  /** Toggles off if the same lens is picked again — the site must stay ignorable. */
  toggle: (id: LensId) => void;
}

const Ctx = createContext<LensState>({ lens: null, setLens: () => {}, toggle: () => {} });

export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLens] = useState<LensId | null>(null);

  useEffect(() => {
    const accent = lensById(lens)?.accent ?? DEFAULT_ACCENT;
    document.documentElement.style.setProperty('--accent', accent);
    if (lens) document.documentElement.setAttribute('data-lens', lens);
    else document.documentElement.removeAttribute('data-lens');
  }, [lens]);

  const toggle = useCallback((id: LensId) => setLens((cur) => (cur === id ? null : id)), []);

  const value = useMemo(() => ({ lens, setLens, toggle }), [lens, toggle]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLens = () => useContext(Ctx);
