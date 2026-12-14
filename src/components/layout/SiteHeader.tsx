import { MorphMenu } from './MorphMenu.tsx';
import { BrandName } from '../ui/BrandName.tsx';
import { ThemeToggle } from '../ui/ThemeToggle.tsx';
import { NAV_ITEMS, SECTION_ID } from '../../content/navigation.ts';
import { useScrollSpy } from '../../hooks/useScrollSpy.ts';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/** Marca (® David Tejada) arriba a la izquierda con el botón del modo oscuro, que se van con el scroll, y menú fijo arriba a la derecha. */
export function SiteHeader() {
  const activeId = useScrollSpy(SECTION_IDS);

  return (
    <header>
      <div className="brand">
        <a href={`#${SECTION_ID.about}`} className="wordmark">
          <BrandName />
        </a>
        <ThemeToggle />
      </div>
      <MorphMenu activeId={activeId} />
    </header>
  );
}
