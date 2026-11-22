import { lazy, Suspense, useEffect, useState } from 'react';
import heroVisual from '../../assets/el2-hero-visual-transparent.png';

const HeroScene = lazy(() => import('../../three/HeroScene').then(({ HeroScene: Scene }) => ({ default: Scene })));

function HeroVisualFallback() {
  return (
    <figure className="hero-scene hero-scene--deferred" aria-label="EL2 Square connected industrial systems">
      <img className="hero-scene__fallback" src={heroVisual} alt="Connected industrial systems with EL2 Square hardware, dashboard, factories, energy, and cloud infrastructure" />
    </figure>
  );
}

function DeferredHeroScene() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return <HeroVisualFallback />;

  return (
    <Suspense fallback={<HeroVisualFallback />}>
      <HeroScene />
    </Suspense>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__content container">
        <div className="hero__copy">
          <p className="hero__eyebrow">HARDWARE <span>•</span> SOFTWARE <span>•</span> CONNECTED INTELLIGENCE</p>
          <h1 id="hero-title">We build the<br />hardware. We develop<br />the software.</h1>
          <p className="hero__intro">From industrial IoT devices and embedded systems to cloud platforms and enterprise integration, EL2 LABS delivers complete connected solutions—from concept to deployment.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#contact">Contact us</a>
            <a className="button button--secondary" href="#solutions">Explore Our Solutions <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <DeferredHeroScene />
      </div>
    </section>
  );
}
