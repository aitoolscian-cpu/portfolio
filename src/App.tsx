import { Suspense, lazy } from 'react';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { LensProvider } from './lib/lens';

// Below the fold — kept out of the initial bundle.
const Projects = lazy(() => import('./components/Projects').then((m) => ({ default: m.Projects })));
const Experience = lazy(() => import('./components/Experience').then((m) => ({ default: m.Experience })));
const HowIWork = lazy(() => import('./components/HowIWork').then((m) => ({ default: m.HowIWork })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));

const Fallback = () => <div className="py-24" aria-hidden="true" />;

export default function App() {
  return (
    <LensProvider>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Suspense fallback={<Fallback />}>
          <Experience />
          <Projects />
          <HowIWork />
          <Footer />
        </Suspense>
      </main>
    </LensProvider>
  );
}
