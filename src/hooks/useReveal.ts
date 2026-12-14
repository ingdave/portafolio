import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/** Píxeles que sube cada bloque al cargar, y segundos entre uno y el siguiente cuando entran juntos. */
const RISE = 56;
const STEP = 0.14;

/** Distancia desde el inicio de la página, sin contar los `transform`: así el desplazamiento del bloque no mueve su marca. */
function pageTop(element: Element) {
  let top = 0;
  for (let node: Element | null = element; node instanceof HTMLElement; node = node.offsetParent) top += node.offsetTop;
  return top;
}

/** El scroll en el que el borde superior del bloque cruza `line` (fracción del alto de la ventana). */
function crossing(line: number) {
  // Nunca pasa del final de la página, para que los últimos bloques también carguen.
  return (self: ScrollTrigger) =>
    Math.min(pageTop(self.trigger!) - window.innerHeight * line, ScrollTrigger.maxScroll(window) - 1);
}

/**
 * Cada elemento con `data-reveal` sube y aparece al llegar a la pantalla; los que llegan a la vez lo hacen en
 * cascada, en el orden del marcado. Se repite cada vez que se baja hasta él. Se marca en el marcado de cada
 * componente: así este hook no necesita conocer la estructura de las secciones.
 *
 * Vive dentro de `gsap.matchMedia`: con `prefers-reduced-motion: reduce` no se crea nada y la página se
 * ve completa desde el principio; si la preferencia cambia con la página abierta, GSAP deshace o crea las
 * animaciones solo.
 *
 * Solo anima `opacity` y la posición (nunca `visibility`): lo que aún no se reveló sigue en el árbol de
 * accesibilidad y se puede leer y enfocar sin hacer scroll. Al terminar limpia sus estilos en línea, para
 * que no pisen los `transform` de otros efectos.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !ready) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const blocks = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
        const hidden = { y: RISE, opacity: 0 };
        gsap.set(blocks, hidden);

        ScrollTrigger.batch(blocks, {
          start: crossing(0.9),
          end: 'max',
          onEnter: (batch) => {
            // Lo que quedó por encima de la ventana (un salto o una recarga) no hace cola: la cascada es de lo que se ve.
            const onScreen = batch.filter((block) => block.getBoundingClientRect().bottom > 0);
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              stagger: (_: number, block: Element) => STEP * Math.max(onScreen.indexOf(block), 0),
              overwrite: true,
              clearProps: 'opacity,transform',
            });
          },
        });
        // Se vuelven a esconder cuando ya quedaron del todo debajo de la ventana: nadie los ve desaparecer.
        ScrollTrigger.batch(blocks, {
          start: crossing(1),
          end: 'max',
          onLeaveBack: (batch) => gsap.set(batch, { ...hidden, overwrite: true }),
        });

        return () => {
          gsap.killTweensOf(blocks);
          gsap.set(blocks, { clearProps: 'opacity,transform' });
        };
      });
    },
    { scope, dependencies: [ready] },
  );
}
