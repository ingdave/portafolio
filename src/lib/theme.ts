import { MOTION_OK } from './media.ts';

export type Theme = 'light' | 'dark';

/** Pone el tema en `<html>`, de donde leen los estilos, y en el color de la barra del navegador. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const paper = getComputedStyle(root).getPropertyValue('--color-paper').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper);
}

/**
 * Cambia de tema con un fundido corto de toda la página (View Transitions). Sin soporte o con
 * `prefers-reduced-motion: reduce`, el cambio es inmediato.
 */
export function switchTheme(theme: Theme) {
  if ('startViewTransition' in document && window.matchMedia(MOTION_OK).matches) {
    document.startViewTransition(() => applyTheme(theme));
  } else {
    applyTheme(theme);
  }
}
