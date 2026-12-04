import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

/** Apply data-reveal to children of the returned ref for scoped, cleaned-up reveals. */
export function useReveal<T extends HTMLElement>() {
  const scope = useRef<T>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope.current ?? undefined);
      if (!elements.length) return;
      // Only animate content below the fold; above-fold content is visible immediately.
      const targets = elements.filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.9);
      if (!targets.length) return;
      gsap.set(targets, { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch(targets, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'expo-soft', overwrite: true }),
      });
    });
    return () => media.revert();
  }, { scope });
  return scope;
}
