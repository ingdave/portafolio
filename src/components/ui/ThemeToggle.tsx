import { useEffect, useRef, useState } from 'react';
import { useIconHop } from '../../hooks/useIconHop.ts';
import { applyTheme, switchTheme, type Theme } from '../../lib/theme.ts';

/**
 * Botón del modo oscuro: solo un ícono, la luna en claro y el sol en oscuro. La página siempre arranca en claro:
 * no mira la preferencia del sistema ni guarda la elección.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dark = theme === 'dark';
  useIconHop(buttonRef);

  // Al volver con «atrás», el navegador puede restaurar la página de su caché tal como se dejó: vuelve al claro
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setTheme('light');
      applyTheme('light');
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  function toggle() {
    const next: Theme = dark ? 'light' : 'dark';
    setTheme(next);
    switchTheme(next);
  }

  return (
    <button ref={buttonRef} type="button" className="theme-toggle" aria-label="Modo oscuro" aria-pressed={dark} onClick={toggle}>
      <svg data-hop width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path className="theme-toggle-moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        <g className="theme-toggle-sun">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </g>
      </svg>
    </button>
  );
}
