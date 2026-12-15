# David Tejada · Portafolio · v2.0

Hola, soy David Tejada, ingeniero de software y desarrollador web. Me interesa aprender nuevas tecnologías, experimentar con ellas y poner en práctica mis conocimientos mediante proyectos propios. Este portafolio es una muestra de ese proceso y reúne algunos de los trabajos, habilidades y tecnologías con los que he venido trabajando. Su segunda versión surge de la necesidad de actualizarlo y representar mejor mi evolución como desarrollador.

La primera versión fue construida con JavaScript vanilla. Cumplía con su objetivo, pero con el tiempo dejó de representar lo que había aprendido y la manera en que quería desarrollar. Decidí reconstruirla utilizando React, replantear su diseño y darle mayor atención a las interacciones de cada sección. Durante el desarrollo también tuve presentes el rendimiento y la accesibilidad, procurando que las animaciones no afectaran la experiencia de navegación.

## En pocas palabras

El portafolio está construido como una landing page de una sola página y cuenta con cuatro secciones: **Acerca de mí**, **Habilidades**, **Proyectos** y **Hablemos**. Todo el desarrollo corresponde al frontend. React se encarga de la interfaz y Vite de generar los archivos estáticos que posteriormente se publican en GitHub Pages. No requiere una base de datos, autenticación ni una API propia.

## Proyectos

<p>
  <a href="https://ingdave.github.io/encryptmaster/">
    <img src="src/assets/icon/favicon.svg" alt="Logo de EncryptMaster" width="160">
  </a>
  <br>
  <a href="https://ingdave.github.io/encryptmaster/">EncryptMaster</a>: encriptador de textos.
</p>

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Interfaz | **React 19** y **TypeScript 7**, configurado en modo estricto. |
| Compilación | **Vite 8**, encargado de generar los archivos estáticos que se publican en GitHub Pages. |
| Estilos | **SCSS**, organizado mediante tokens, mixins y un parcial por componente. |
| Animaciones | **GSAP**, con ScrollTrigger y SplitText, integrado mediante `@gsap/react`. **Lenis** se utiliza para el desplazamiento suave. |
| Tipografía | **Inter Tight**, alojada localmente en dos pesos, con un tamaño total de 44 KB. |
| Calidad | **oxlint** para el análisis del código y `tsc` para comprobar los tipos. También realicé verificaciones de funcionamiento en Chrome. |
| Paquetes | **pnpm** como gestor de paquetes. La instalación mediante npm está bloqueada intencionalmente. |

## Documentación

La documentación técnica del proyecto está organizada en los siguientes archivos:

- `docs/design-system.md`: paleta de colores, tipografía, contraste y movimientos.
- `docs/conventions.md`: convenciones utilizadas durante el desarrollo.
- `docs/security.md`: consideraciones de seguridad.
- `docs/design-patterns.md`: patrones de diseño aplicados en el proyecto.

## Contacto

Puedes encontrar más información sobre mi trabajo y otros proyectos en [LinkedIn](https://www.linkedin.com/in/datejad/) y [GitHub](https://github.com/IngDave).