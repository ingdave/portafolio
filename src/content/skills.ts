import bootstrapIcon from '../assets/icon/bootstrap.svg';
import css3Icon from '../assets/icon/css.svg';
import gitIcon from '../assets/icon/git-mark.svg';
import githubIcon from '../assets/icon/github.svg';
import gsapIcon from '../assets/icon/gsap.svg';
import html5Icon from '../assets/icon/html.svg';
import jsIcon from '../assets/icon/js.svg';
import laravelIcon from '../assets/icon/laravel.svg';
import nextjsIcon from '../assets/icon/nextjs.svg';
import nodejsIcon from '../assets/icon/node.svg';
import phpIcon from '../assets/icon/php.svg';
import pythonIcon from '../assets/icon/python.svg';
import reactIcon from '../assets/icon/react.svg';
import scssIcon from '../assets/icon/scss.svg';
import tailwindIcon from '../assets/icon/tailwind-mark.svg';
import vscodeIcon from '../assets/icon/vscode.svg';

export interface Technology {
  /** Nombre en la lista. */
  name: string;
  /** Título del modal, si es distinto del nombre de la lista (CSS → CSS3). */
  modalTitle?: string;
  icon: string;
  /** El logo es negro: en modo oscuro se invierte para que no desaparezca. */
  mono?: boolean;
  /** Descripción del modal. */
  description: string;
}

/**
 * Todas las tecnologías, por `id`.
 */
export const TECHNOLOGIES = {
  html5: {
    name: 'HTML5',
    icon: html5Icon,
    description: 'Lenguaje de marcado de hipertexto que define la estructura y el contenido de las páginas web.',
  },
  css3: {
    name: 'CSS',
    modalTitle: 'CSS3',
    icon: css3Icon,
    description: 'Lenguaje de diseño gráfico que permite estilizar y dar formato a documentos HTML o XML.',
  },
  scss: {
    name: 'SCSS',
    icon: scssIcon,
    description: 'Preprocesador de CSS que añade variables, anidación, mixins y módulos para escribir estilos más mantenibles.',
  },
  js: {
    name: 'JavaScript',
    icon: jsIcon,
    description: 'Lenguaje de programación que los desarrolladores utilizan para hacer páginas web interactivas.',
  },
  react: {
    name: 'React',
    icon: reactIcon,
    description: 'Biblioteca de JavaScript para crear interfaces de usuario basadas en componentes.',
  },
  nextjs: {
    name: 'Next.js',
    icon: nextjsIcon,
    mono: true,
    description: 'Framework de React que ofrece rutas, renderizado en el servidor y generación de páginas estáticas.',
  },
  nodejs: {
    name: 'Node.js',
    icon: nodejsIcon,
    description: 'Entorno de ejecución de código abierto que permite usar JavaScript fuera del navegador, en el lado del servidor.',
  },
  php: {
    name: 'PHP',
    icon: phpIcon,
    description: 'Permite generar contenido web dinámico, interactuar con bases de datos y construir aplicaciones complejas.',
  },
  tailwind: {
    name: 'Tailwind CSS',
    icon: tailwindIcon,
    description: 'Framework de CSS basado en clases de utilidad para construir diseños a medida.',
  },
  bootstrap: {
    name: 'Bootstrap',
    icon: bootstrapIcon,
    description: 'Es una herramienta que combina HTML, CSS y JavaScript para estilizar los elementos de una página.',
  },
  gsap: {
    name: 'GSAP',
    icon: gsapIcon,
    description: 'Biblioteca de JavaScript para animar elementos de la web con líneas de tiempo y efectos que responden al scroll.',
  },
  laravel: {
    name: 'Laravel',
    icon: laravelIcon,
    description: 'Es un framework de código abierto que se usa para desarrollar aplicaciones web con PHP.',
  },
  python: {
    name: 'Python',
    icon: pythonIcon,
    description:
      'Lenguaje de programación de alto nivel, interpretado y multiplataforma. Ampliamente utilizado en desarrollo web, análisis de datos e inteligencia artificial.',
  },
  git: {
    name: 'Git',
    icon: gitIcon,
    description: 'Sistema de control de versiones distribuido para registrar y combinar los cambios del código.',
  },
  vscode: {
    name: 'Visual Studio Code',
    icon: vscodeIcon,
    description: 'Editor de código fuente gratuito, de código abierto y altamente personalizable desarrollado por Microsoft.',
  },
  github: {
    name: 'GitHub',
    icon: githubIcon,
    mono: true,
    description: 'Plataforma en la nube que permite almacenar, compartir y trabajar en código fuente.',
  },
} as const satisfies Record<string, Technology>;

export type TechId = keyof typeof TECHNOLOGIES;

/** Devuelve la tecnología con el tipo ancho (`modalTitle` es opcional), que el literal `as const` no deja leer. */
export function getTechnology(id: TechId): Technology {
  return TECHNOLOGIES[id];
}

export interface SkillGroup {
  title: string;
  techs: readonly TechId[];
}

export interface SkillCategory {
  id: string;
  title: string;
  groups: readonly SkillGroup[];
}

/**
 * Las categorías, en el orden en que se leen. Cada una es una columna de la sección Habilidades, dividida en
 * grupos: para añadir una tecnología, suma su `id` al grupo que le toque (o crea otro grupo).
 */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    groups: [
      { title: 'Lenguajes', techs: ['html5', 'css3', 'scss', 'js'] },
      { title: 'Frameworks y librerías', techs: ['react', 'nextjs', 'tailwind', 'bootstrap', 'gsap'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    groups: [
      { title: 'Lenguajes y entorno', techs: ['nodejs', 'php', 'python'] },
      { title: 'Frameworks', techs: ['laravel'] },
    ],
  },
  {
    id: 'herramientas',
    title: 'Herramientas',
    groups: [{ title: 'Flujo de trabajo', techs: ['git', 'github', 'vscode'] }],
  },
];
