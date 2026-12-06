# Auditoría técnica de 0.2.0 — Visual Foundation

Revisión: 06.12.2026, rama `feature/visual-identity`. La identidad visual Classic Slate + Pixel Art + Old Web se conservó. Este informe registra la auditoría previa a la consolidación de 0.2.0.

## Hallazgos y correcciones

| Gravedad | Hallazgo | Corrección |
| --- | --- | --- |
| Media | «Contacto» apuntaba a un pie sin canal público. | Se retiraron la entrada del menú, el texto provisional del pie y el icono de contacto sin uso. El contacto podrá añadirse cuando exista un destino confirmado. |
| Baja | Las fichas anunciaban una vista previa ausente. | Se conservó el marco para futuras capturas reales y se quitó el aviso provisional. |
| Baja | Nombre, presentación, estudios, ubicación, experiencia y fecha estaban dispersos. | Se centralizaron los datos confirmados en `src/content/profile.ts` y se consumen desde cabecera, portada, páginas internas y pie. |
| Baja | La selección de texto usaba una combinación de contraste insuficiente y el foco del menú podía recortarse. | Se asignó blanco a la selección activa y se situó el contorno de foco dentro de cada enlace del menú. |
| Baja | Había archivos de una dirección visual descartada y un `.gitignore` genérico. | Se retiraron fuentes, iconos y textura heredados sin referencias; se redujo `.gitignore` a rutas relevantes de Astro y archivos locales. |

No se detectaron componentes duplicados que justifiquen otra abstracción. `ActionLink` y la vista de sistema de diseño siguen justificados para desarrollo. Las páginas opcionales y la bitácora se conservan por el roadmap, pero no generan rutas cuando faltan datos reales.

## Recursos retirados

- `docs/design/archive/fonts/`: dos archivos EB Garamond y su licencia local, sin referencias ni carga en el sitio.
- `docs/design/archive/icons/`: cinco iconos de la propuesta anterior, sin referencias en páginas, componentes, CSS ni vista de diseño.
- `docs/design/archive/textures/graphite-grain.svg`: textura anterior, sustituida por la textura actual.
- `public/icons/pixel/contact.svg`: recurso usado solo en la muestra de desarrollo y sin función pública tras ocultar «Contacto».

La referencia histórica Retro Editorial Graphite queda descrita en `docs/DESIGN_SYSTEM.md`; no había un archivo de imagen de referencia en esta rama ni en el historial de Git consultado. No se eliminaron dependencias: las tres directas declaradas se utilizan.

## Comprobaciones

- `npm run check`: 28 archivos, cero errores, advertencias o sugerencias.
- `npm run build` y `npm run validate`: compilación estática correcta de cuatro rutas: portada y tres proyectos. La segunda orden repite check y build.
- `npm ls --depth=0`: Astro, `@astrojs/check` y TypeScript instalados según lo declarado.
- `npm audit --audit-level=high`: cero vulnerabilidades reportadas al momento de la consulta.
- HTML de `dist/`: 34 enlaces internos comprobados; ninguna ruta, ancla o imagen ausente. Las cuatro páginas tienen un `h1`, `lang="es"` y atributos `alt` en imágenes.
- Navegador Chrome headless sobre el servidor de producción: anchuras 320, 375, 425, 768, 1024, 1366 y 1920 px, sin desbordamiento horizontal del documento; la barra de navegación se desplaza internamente en 320 y 375 px. El sidebar ocupa una columna en móvil, dos en tablet y la columna lateral en escritorio. Los distintivos se distribuyen en dos filas a 320 px. Se revisaron capturas de 320, 768 y 1366 px.
- Navegador sobre las tres rutas de proyecto: títulos, `h1` y estado activo «Proyectos» correctos. El primer tabulador enfoca y muestra el enlace «Saltar al contenido».
- Servidor de desarrollo: `/`, `/__design-system` y un proyecto responden 200; ruta inexistente, 404. Servidor de producción: portada y proyecto, 200; ruta inexistente y `/__design-system`, 404.
- Contraste calculado: texto principal/panel 11,56:1; secundario/panel 6,65:1; secundario/cabecera de módulo 4,74:1; enlace/panel 7,43:1; distintivos entre 5,37:1 y 6,98:1. La selección activa usa texto blanco sobre `#52728E`.
- Salida estática: 60.272 bytes sin compresión; sin archivos JavaScript, fuentes externas ni ruta de desarrollo. El SVG mayor, el banner, pesa 5.136 bytes.
- Búsqueda de credenciales en archivos fuente y documentación: ninguna coincidencia que represente una credencial. La búsqueda textual no sustituye una revisión de secretos en todo el historial.

La revisión toma [WCAG 2.2](https://www.w3.org/TR/WCAG22/) como objetivo. Las comprobaciones de HTML, contraste, foco inicial y reflujo no demuestran conformidad completa; falta una prueba manual con lector de pantalla y tecnologías de asistencia. Las cifras de tamaño no equivalen a métricas de red ni puntuaciones Lighthouse.

## Contenido y siguiente fase

Siguen pendientes las capturas reales de proyectos, publicaciones de bitácora, historial, entorno, página acerca del sitio y un canal de contacto confirmado. Se mantienen ocultos cuando corresponde. Antes de desplegar, verificar las capturas y sus permisos, probar con lector de pantalla y completar el contenido aprobado.

La integración de la versión y su historial de Git se registran en el commit de consolidación.
