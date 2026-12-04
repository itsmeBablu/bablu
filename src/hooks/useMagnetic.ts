import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useIsTouch } from './useIsTouch';
import { useReducedMotion } from './useReducedMotion';

/** Optional pointer attraction for a button or link. */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const touch = useIsTouch();
  const reduced = useReducedMotion();
  useGSAP(() => {
    const element = ref.current;
    if (!element || touch || reduced) return;
    const x = gsap.quickTo(element, 'x', { duration: 0.55, ease: 'power3.out' });
    const y = gsap.quickTo(element, 'y', { duration: 0.55, ease: 'power3.out' });
    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      x((event.clientX - bounds.left - bounds.width / 2) * 0.16);
      y((event.clientY - bounds.top - bounds.height / 2) * 0.16);
    };
    const leave = () => { x(0); y(0); };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    return () => {
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', leave);
    };
  }, { scope: ref, dependencies: [touch, reduced], revertOnUpdate: true });
  return ref;
}
