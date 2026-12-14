import type { RefObject } from 'react';
import { gsap, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/** Altura del brinco, en píxeles, y segundos de pausa entre uno y otro. */
const HOP = 5;
const REST = 1.4;

/**
 * El elemento con `data-hop` dentro de `scope` brinca y rebota en bucle: se estira al subir y se aplasta al caer.
 * Con `prefers-reduced-motion: reduce` queda quieto.
 */
export function useIconHop(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const icon = scope.current?.querySelector('[data-hop]');
      if (!icon || !ready) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set(icon, { transformOrigin: '50% 100%' });
        gsap
          .timeline({ repeat: -1, repeatDelay: REST, delay: 1 })
          .to(icon, { y: -HOP, scaleX: 0.9, scaleY: 1.12, duration: 0.24, ease: 'power2.out' })
          .to(icon, { y: 0, duration: 0.7, ease: 'bounce.out' })
          .to(icon, { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'power1.in' }, '<')
          .to(icon, { scaleX: 1.14, scaleY: 0.84, duration: 0.07, ease: 'power1.out' }, '<0.2')
          .to(icon, { scaleX: 1, scaleY: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      });
    },
    { scope, dependencies: [ready] },
  );
}
