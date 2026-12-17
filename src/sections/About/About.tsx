import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const AboutModelScene = lazy(() => import('../../three/AboutModelScene').then(({ AboutModelScene: Scene }) => ({ default: Scene })));

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearViewport(true);
      observer.disconnect();
    }, { rootMargin: '240px 0px' });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="about about--model" id="about" aria-labelledby="about-title">
      <h2 id="about-title" className="about-model__sr-only">Engineering What’s Next — EL2 Labs interactive 3D model</h2>
      {nearViewport ? (
        <Suspense fallback={<div className="about-model-loading" role="status">Loading 3D model…</div>}>
          <AboutModelScene />
        </Suspense>
      ) : (
        <div className="about-model-loading" aria-hidden="true" />
      )}
    </section>
  );
}
