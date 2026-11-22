import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from './gsap';

export function useLenis() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.25, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1 });
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);
    return () => { lenis.off('scroll', onScroll); lenis.destroy(); };
  }, []);
}
