# Convenciones

## Idioma

- **Interfaz y contenido:** español.
- **Código** (variables, funciones, clases CSS, IDs de componentes): inglés.
- **IDs de sección y anclas:** español en kebab-case ASCII, porque son parte de la URL visible (`#acerca-de-mi`). Es la única excepción.
- **Comentarios:** español, solo para el *porqué*. Si el comentario explica *qué* hace el código, el código necesita un mejor nombre.
- **Commits:** español, en primera persona, prefijo de tipo en inglés. Detalle completo en [Git](#git).

## Estructura de carpetas

```
/
├── docs/                    # este directorio
├── public/                  # solo lo que necesita una URL fija: el favicon
├── src/
│   ├── main.tsx             # monta <App />
│   ├── App.tsx              # compone header, secciones y pie; engancha los efectos globales
│   ├── components/
│   │   ├── layout/          # SiteHeader, MorphMenu, SiteFooter, IntroLoader
│   │   ├── sections/        # About, Skills, Projects (el pie es SiteFooter)
│   │   ├── skills/          # SkillPanel, TechModal
│   │   ├── projects/        # ProjectRow
│   │   └── ui/              # piezas sueltas: Typewriter, PhaseRotator, BackToTop, ExternalLink, CursorDot
│   ├── hooks/               # un hook por efecto (useHeroTitle, useReveal, useParallax…), useScrollSpy, useMotionReady
│   ├── lib/                 # gsap.ts (registro único de GSAP), media.ts (condiciones), shapes.ts (formas orgánicas), intro.ts, magneticLetters.ts, magneticButtons.ts
│   ├── content/             # navigation, about, roles, social, skills, projects (datos tipados)
│   ├── assets/              # imágenes (WebP) y fuentes: Vite las procesa
│   └── styles/              # SCSS: main.scss + abstracts, base, shared y un parcial por componente
├── index.html
├── vite.config.ts           # React y la precarga de fuentes
└── tsconfig*.json           # app (src) y node (vite.config.ts)
```

- Un componente por archivo, con su nombre en PascalCase. El estado vive en el componente que lo usa; sin store global ni router (es una sola página).
- Los textos, los enlaces y los datos van en `src/content/`, no dentro de los componentes.
- Un comportamiento reutilizable que toca el navegador (observar el scroll, leer una preferencia) va en un hook de `src/hooks/`.

## Nombres

| Qué | Formato | Ejemplo |
|---|---|---|
| Archivos que no son componentes ni hooks (`content/`, SCSS) | kebab-case; los parciales SCSS empiezan con `_` | `navigation.ts`, `_morph-menu.scss` |
| Funciones y variables | camelCase | `getTechnology` |
| Constantes de módulo | UPPER_SNAKE | `ABOUT` |
| Componentes y hooks (React) | PascalCase / `use…` | `ProjectRow.tsx`, `useScrollSpy.ts` |
| Clases CSS propias | kebab-case, por rol | `.btn`, `.menu-link`, `.skill-panel` |
| Atributos que enganchan CSS o un hook con el marcado | `data-*` | `data-reveal`, `data-magnetic`, `data-project-row` |
| Imágenes en `src/assets/` | kebab-case, sin espacios ni mayúsculas, el ícono con el nombre de su tecnología | `cluck-sys-logo.webp`, `laravel.svg` |

## HTML

- Semántico: `header`, `nav`, `main`, `section`, `footer`, `h1`–`h3` en orden, un solo `h1`.
- Navegación = `<a>`. Acciones = `<button type="button">`. Nunca un `<div>` clicable.
- Todo enlace externo: `target="_blank" rel="noopener noreferrer"`.
- Todo `<img>`: `alt`, `width`/`height` (evita saltos de layout) y `loading="lazy"` si está bajo el pliegue.
- Sin `onclick`, `style="…"` ni `<script>` inline.

## Imágenes

- **Formato:** WebP (con transparencia si la lleva) o SVG si es vectorial. No se agregan PNG ni JPG nuevos a `src/assets/`.
- **Tamaño:** el máximo con que se muestra la imagen, multiplicado por 2 si debe verse nítida en pantallas densas. Un ícono que se muestra a 44 px (y a 144 px en el modal): 160 px; el retrato, que llega a unos 450 px: 640 px. Una imagen que se muestra a 75 px no debe pesar 180 KB.
- **Calidad:** alrededor de 80. Se prepara con la herramienta que prefieras (Squoosh, sharp…) **antes** de agregarla: el proyecto no tiene optimizador de imágenes y no lo necesita.
- **Dónde:** `public/` es solo para lo que necesita una URL fija (el favicon). Todo lo demás se importa desde `src/assets/`, para que Vite le ponga hash y respete la ruta base.
- **Medidas:** `width` y `height` en el `<img>`, con la proporción real, para que la página no salte al cargar. Las imágenes bajo el pliegue llevan `loading="lazy"`.
- **La foto de la pantalla de carga es el LCP de la primera visita:** entra quieta y a su tamaño final (si creciera o se moviera, el navegador contaría como LCP el instante en que termina de asentarse) y no se precarga (se probó y no mejora el LCP medido). Vite deja todas las imágenes como archivos (`assetsInlineLimit: 0`): no se meten en el JavaScript.

## Estilos (SCSS)

Todo vive en `src/styles/`. [`main.scss`](../src/styles/main.scss) es el único punto de entrada y el índice: su orden es el orden de la cascada.

| Carpeta | Qué va |
|---|---|
| `abstracts/` | Lo reutilizable, sin CSS propio: valores (`_tokens`), `_functions` y `_mixins` |
| `base/` | El documento: orden de capas, fuentes, custom properties, reset, barra de desplazamiento, scroll suave, movimiento reducido |
| `shared/` | Piezas que usan varios componentes: escala tipográfica, ancho de página, botón, utilidades |
| `layout/`, `sections/`, `skills/`, `projects/`, `ui/` | Un parcial por componente, con su mismo nombre y en la misma carpeta que en `src/components/` |

- **Componente nuevo:** crea su parcial (`ui/_mi-pieza.scss`), empieza con `@use '../abstracts' as *;`, envuelve las reglas en `@layer components` y agrégalo a `main.scss`.
- **Reutiliza antes de escribir:** colores con `token()`, `fade()` y `blend()`; cortes con `from()` y `below()`; condiciones con `motion-ok`, `fine-pointer` y `pointer-effects`; cajas y texto con `fill`, `cover`, `square`, `grid-center`, `flex-center`, `hairline`, `text`, `button-reset`. Un patrón que aparece 3 veces se vuelve mixin.
- Colores, radios y fuentes salen **solo** de `abstracts/_tokens.scss`. Un `#hex` fuera de ese archivo es un error de revisión. Excepciones: `<meta name="theme-color">` del HTML, que no admite `var()` y debe coincidir con el `paper` claro (al cambiar de tema lo actualiza `lib/theme.ts`), y el blanco puro del punto del cursor, que solo existe para que `mix-blend-mode: difference` lo invierta.
- **Clases por rol**, no utilidades en el marcado. La única utilidad es `.sr-only`.
- Anida solo estados y descendientes (`&:hover`, `&.is-open`, `img`). No armes nombres con `&-sufijo`: la clase completa tiene que poder buscarse.
- Estados con atributos accesibles cuando existen: `[aria-current]`, `[aria-expanded]`, `[disabled]`. Clases de estado solo si no hay un atributo ARIA o nativo equivalente: el modal usa `dialog[open]`.
- Mobile-first: estilos base para móvil, `from(md)` y `from(lg)` para ampliar.
- El reset pone `margin: 0` a todos los elementos, también al `<dialog>`: un diálogo modal necesita `margin: auto` para quedar centrado (ver `skills/_tech-modal.scss`).
- No usar `!important`. Excepciones: el reset de `prefers-reduced-motion`, las reglas que pide Lenis y `.cursor-dot.is-hidden`, que debe ganarle al estilo en línea.
- Prohibido `@import url(...)` a orígenes externos (Google Fonts, CDN): las fuentes son locales con `@font-face` (ver [design-system.md](design-system.md#autoalojamiento-regla)).

## JavaScript

- Módulos ES, sin globales (`window.x = …` prohibido).
- Sin librerías para lo que el navegador ya resuelve (visibilidad → `IntersectionObserver`, `<dialog>` en vez de un modal casero (como `TechModal`)). La excepción justificada es el scroll suave: **Lenis** solo suaviza la posición del scroll nativo (no lo reemplaza) y se apaga con `prefers-reduced-motion`.
- Toda animación respeta `prefers-reduced-motion`: las de GSAP van dentro de `gsap.matchMedia` con `MOTION_OK` de `src/lib/media.ts` (con `reduce` no se crea nada y la página se ve completa); las demás, con el hook `usePrefersReducedMotion` o con la regla global del CSS. Los efectos de puntero usan `POINTER_EFFECTS`: solo con ratón y en pantalla ancha.
- **GSAP:** se importa solo desde `src/lib/gsap.ts`. Cada efecto es un hook de `src/hooks/` con `useGSAP`, que se llama desde `App` (efectos de toda la página) o desde el componente de su sección; los hooks buscan marcadores `data-*` dentro de su alcance y los componentes no llevan lógica de animación. Se anima `opacity` y la posición, **nunca `visibility` ni `display`** (lo que aún no se reveló debe seguir en el árbol de accesibilidad), se limpian los estilos en línea al terminar (`clearProps`) para no pisar los `transform` de otros efectos, y la foto de la pantalla de carga no se mueve al entrar (es el LCP). Lo que no hace falta para el primer pintado espera a `useMotionReady`.
- Los datos (roles del typewriter, fases, tecnologías, proyectos) van en constantes al inicio del módulo o en un archivo de contenido; no incrustados en la lógica.
- TypeScript en modo estricto (`strict: true`), sin `any`. `import type` para los tipos (`verbatimModuleSyntax`) y sin `enum` (`erasableSyntaxOnly`).
- Calidad: `pnpm lint` (oxlint) y `pnpm typecheck` (`tsc -b`) deben pasar antes de cada commit; el `build` no revisa tipos.

## Dependencias

- Cada dependencia nueva se justifica en el commit (qué problema resuelve y por qué no basta el navegador).
- `devDependencies` para build/estilos; `dependencies` solo para lo que llega al navegador.
- Gestor de paquetes: **pnpm**, con su versión fijada en `packageManager` (`package.json`). Las dependencias se agregan con `pnpm add` (y `pnpm add -D` las de desarrollo). `devEngines` bloquea los demás gestores: `npm install` falla a propósito, y no se versiona ningún `package-lock.json`.
- Versiones con `^` y `pnpm-lock.yaml` siempre versionado. Ver [security.md](security.md#dependencias).

## Git

- Rama `master` siempre construye (`pnpm build` sin errores). El trabajo largo va en ramas (`refactor/…`, `feat/…`).
- Un commit = un cambio con sentido, y el proyecto compila después de cada uno. No mezclar renombres masivos con cambios de lógica.
- No se versionan: `node_modules`, `dist`, `.env*` (salvo `.env.example`), `*.local`.

### Mensajes de commit

- **Formato:** `tipo: mensaje`. Tipos: `feat`, `fix`, `refactor`, `style`, `perf`, `build`, `chore`, `docs`, `test`.
- **Asunto:** primera persona y presente (agrego, muevo, quito, arreglo, paso a…), minúscula, sin punto, hasta 72 caracteres. Ejemplo: `feat: agrego el menú anclado con seguimiento de sección`.
- **Cuerpo:** primera persona, palabras normales, una a tres frases con **qué cambié y por qué**. Sin listas de archivos.
- **Sin marcas de agua:** ningún `Co-Authored-By`, ningún "Generated with", ningún emoji. Los commits son del autor.
- Los commits los hace el autor: el historial de `git log` es el registro de lo que se hizo y por qué.
