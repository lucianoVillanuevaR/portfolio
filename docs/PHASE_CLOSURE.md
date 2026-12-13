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

# Revisión local de 0.3.0 — Project Case Studies

Revisión: 12.12.2026, rama `feature/project-case-studies`. Esta entrada conserva el informe histórico de 0.2.0 y registra la nueva implementación local; no supone merge, release ni despliegue.

## Implementación y contenido

- Modelo `Project` ampliado, con secciones tipadas y publicación explícita, repositorio real, evidencias fijadas a commits, estado y capturas con descripción, alt y dimensiones.
- Cuatro componentes Astro reutilizables para secciones, índice, diagramas HTML y galería. El índice se deriva de los mismos datos visibles; no enlaza a secciones ocultas.
- Tres casos completos con el contenido verificable disponible. Riquísimo se identifica como tesis de autoría individual y profundiza en arquitectura, integridad de pedidos y accesibilidad. Tuperno describe el flujo real hacia WhatsApp. Retro Terminal conserva el estado de candidato `1.0.0-rc.1` de la revisión consultada.
- Se conserva la portada compacta, la paleta, tipografía, pixel art y composición Classic Slate. No se modificó `profile.ts` ni se añadieron dependencias o JavaScript de cliente.
- Fuentes y límites editoriales registrados en `docs/PROJECT_CASE_STUDIES.md`. Las capturas y aprendizajes personales sin confirmación permanecen ausentes, sin mensajes provisionales públicos.

## Validación

- Node 24.21.0 según `.nvmrc`. `npm run validate`: comprobación de 32 archivos sin errores, advertencias ni sugerencias; build estático de portada y tres proyectos.
- Chrome headless con Playwright: las cuatro páginas responden 200 y no presentan desbordamiento horizontal del documento a 320, 375, 425, 768, 1024, 1366 y 1920 px. La navegación principal mantiene su desplazamiento interno en móvil.
- Axe: ocho análisis, uno a 320 y otro a 1366 px por página, sin infracciones detectadas con las etiquetas WCAG 2 A/AA, 2.1 A/AA y 2.2 AA. Esto no certifica conformidad integral.
- Teclado: el primer Tab muestra «Saltar al contenido». Las 27 anclas del índice de los tres casos se alcanzan con Tab, muestran contorno y se activan con Enter; el foco llega al h2 correspondiente. Un h1 por página, idioma español y sin saltos de nivel en los encabezados.
- Enlaces y recursos internos: 89 referencias comprobadas, incluidas rutas, anclas e imágenes, sin destinos ausentes ni IDs duplicados de destino. Los 26 destinos externos únicos se recuperaron correctamente mediante el conector de GitHub, incluyendo los tres repositorios y los archivos en commits fijos.
- Texto ampliado mediante tamaño raíz de fuente al 200 %: los tres proyectos sin desbordamiento del documento a 320 y 1366 px. Esta comprobación de ampliación tipográfica no sustituye pruebas de zoom de todos los navegadores.
- Contraste calculado para los tokens usados: texto/panel 11,56:1; secundario/panel 6,65:1; secundario/fondo interior 7,65:1; enlace/panel 7,43:1; enlace/fondo interior 8,56:1.
- Capturas de auditoría local a 320, 768 y 1366 px; inspección visual de portada y casos para comprobar lectura, composición y separación de secciones. Artefactos y scripts de auditoría en `.audit/`, excluidos del control de versiones. Playwright y Axe se instalaron fuera del proyecto como herramientas temporales de revisión.
- Salida pública sin etiquetas script. `git diff --check` sin problemas de espacios. No se ejecutaron suites ni instaladores de los repositorios de referencia.

`npm ci` informó cuatro vulnerabilidades moderadas en el árbol existente; esta fase no modificó versiones de dependencias ni aplicó correcciones automáticas. No se equipara la compilación satisfactoria con una auditoría de seguridad de dependencias.

## Pendientes

Aprendizajes personales, capturas auténticas y sus permisos; revisión manual con lector de pantalla; evidencia adicional para futuras afirmaciones de adopción o resultados reales. No se realizaron commits, push, merge ni despliegues. La implementación técnica puede revisarse localmente con esos contenidos opcionales ocultos.

# Evolución UX de 0.3.0

La iteración posterior conserva los casos técnicos y actualiza el perfil confirmado como egresado, cabecera, fichas, paneles profesionales y presentación de la Práctica Profesional I. Corrige además la visibilidad del foco en el menú móvil mediante CSS. La versión permanece en 0.3.0.

Informe completo y lista de archivos: `docs/UX_REVIEW.md`. Validación final: `npm run validate` con 34 archivos sin diagnósticos y cuatro rutas; siete anchuras entre 320 y 2560 px sin desbordamiento; ocho análisis Axe sin infracciones detectadas; 121 paradas de foco revisadas; 91 referencias internas y 30 destinos externos verificados; sin errores de consola. Salida estática de 114.072 bytes, sin JavaScript ni fuentes externas.

Las cuatro alertas moderadas siguen abiertas y su revisión está en `docs/DEPENDENCY_REVIEW.md`. Las comprobaciones automáticas no sustituyen la revisión con lector de pantalla. Los canales profesionales no confirmados, las capturas y los aprendizajes personales siguen pendientes y ocultos. No se realizaron operaciones de publicación ni integración.

## Ajuste posterior de cabecera y pie — 0.3.0

Se retiró «Personal Website» de la cabecera y se ajustó el espaciado del sello restante, conservando «Est. 2026», «LINUX USER», monitores, nombre y descripción. El pie muestra únicamente el nombre del propietario y la fecha, sin contenedor ni franja de banners. Tras comprobar sus referencias, se eliminaron `RetroBadge.astro`, sus estilos y los datos/tipo exclusivos de `siteExtras.ts`; no había archivos gráficos asociados.

`npm run validate`: 33 archivos, cero errores, advertencias o sugerencias; cuatro rutas compiladas. Las cuatro páginas se comprobaron a 320, 375, 768, 1024, 1366, 1920 y 2560 px, sin desbordamientos ni errores de consola. Se inspeccionaron capturas de cabecera y pie a 320 y 1366 px en `.audit/footer/`. El contenido de proyectos y los manifiestos se conservaron byte a byte respecto al inicio de este ajuste. La versión sigue en 0.3.0, sin commits, push ni despliegues.
