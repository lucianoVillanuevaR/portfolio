# Arquitectura

## v1.0.0 — Stable, preparada sin publicar

La preparación de v1.0.0 conserva la arquitectura y funcionalidad descritas en este documento. Dependencias actuales: Astro 7.5.1, TypeScript 6.0.3 y `@astrojs/check` 0.9.12; no se actualizan para esta release. Se mantienen `site`, base `/portfolio`, workflow de Pages, cinco rutas de contenido, sitemap y verificación HTML de Search Console. La confirmación de Orca y la solicitud de indexación aportadas por el usuario se registran con sus límites en `FINAL_AUDIT.md`. Los apartados de 0.4.0 se conservan como historial de preparación y publicación de la arquitectura existente.

## Producción — 0.4.0

Destino confirmado: `https://lucianovillanuevar.github.io/portfolio/`. `astro.config.mjs` define el origen en `site`, `base: '/portfolio'` y `trailingSlash: 'always'`. `src/utils/paths.ts` aplica `BASE_URL` a rutas locales desde los componentes, sin alterar los datos editoriales ni los enlaces externos o de fragmento. Los recursos de Astro y las URLs CSS reciben el prefijo durante la compilación.

`BaseLayout.astro` genera canonical y Open Graph con una captura PNG autorizada y sus dimensiones/alt. `src/pages/sitemap.xml.ts` usa los proyectos y las mismas colecciones publicadas que las rutas opcionales; no incluye 404 ni la vista de diseño. `src/pages/robots.txt.ts` declara la URL del sitemap. El archivo robots del subdirectorio no controla el host raíz; esa limitación y las alternativas se explican en README.

`src/pages/404.astro` reutiliza layout, marco, cabecera, navegación, panel y pie. Se genera como `dist/404.html`, con `noindex, follow`, enlaces adaptados y sin canonical. No altera las cinco rutas de contenido existentes.

`.github/workflows/deploy.yml` compila desde `main` con Node de `.nvmrc`, `npm ci` y `npm run validate`, que incluye el build. Carga únicamente `dist/`; un job dependiente publica en el entorno `github-pages` con permisos Pages/OIDC y solo para `main`. La primera publicación se completó el 13.12.2026 desde `230cfab`, con build/deploy correctos y validación de la URL pública. Los resultados reales están en `FINAL_AUDIT.md`. Cada push posterior a `main` vuelve a ejecutar este flujo.

## Estado actual

La portada pública `src/pages/index.astro` compone cabecera, navegación, contenido principal, sidebar y pie. `src/dev/DesignSystemPreview.astro` es una página de laboratorio inyectada mediante `astro.config.mjs` solo con el comando `dev`; no se genera en `dist/`.

## Organización

- `src/layouts/BaseLayout.astro`: documento HTML, idioma, metadatos, salto al contenido y estilos globales.
- `src/components/AccessibilityPanel.astro`: control global fuera del marco, diálogo nativo y adaptación al espacio lateral disponible.
- `src/scripts/accessibility.ts`: preferencias tipadas, validación de localStorage, sincronización entre pestañas y movimiento reducido efectivo. El evento `portfolio:accessibility-change` actualiza panel y carruseles sin dependencias adicionales.
- `src/components/`: marco, cabecera, navegación, sidebar, pie y ficha de proyecto.
- `src/components/ui/`: encabezado de sección, etiqueta y enlace de acción reutilizables.
- `src/content/projects.ts`: proyectos tipados e independientes de las vistas.
- `src/content/profile.ts`: nombre, presentación, condición de egresado, carrera e institución, ubicación, experiencia confirmada, canales profesionales y fecha visible del pie.
- `src/content/technologyGroups.ts`: clasificación de las tecnologías presentes en los proyectos; `TechnologyGroups.astro` la muestra en la home y en cada página individual.
- `src/content/siteLog.ts`: entradas tipadas de bitácora; por ahora vacías.
- `src/content/siteExtras.ts`: páginas opcionales y entorno de desarrollo aún sin contenido público.
- `src/styles/tokens.css`: colores, tipografía, medidas y espaciado.
- `src/styles/global.css`: reset mínimo, tipografía de sistema y accesibilidad común.
- `public/`: solo recursos que usa el sitio público o la vista de desarrollo. Su origen se registra en `docs/design/ASSETS.md`.

## Convenciones

Astro representa estructura y contenido; el CSS de cada componente define su apariencia local. Los tokens son la única fuente para los valores compartidos. Los datos de proyectos provienen de `src/content/projects.ts`. `src/pages/proyectos/[slug].astro` genera una página por proyecto. `Breadcrumbs.astro` evita repetir la ruta de navegación en las páginas internas. `SiteLog.astro` recibe solo entradas publicadas; `src/pages/bitacora/[slug].astro` y `src/pages/[section].astro` no generan rutas cuando faltan contenido y activación. `HeaderIdentityStamp.astro` muestra «Est. 2026» y «LINUX USER»; `SiteFooter.astro` consume el nombre y la fecha de `profile.ts`, sin banners ni contenedor adicional. Los componentes reservan el JavaScript nativo para la navegación activa, el ajuste de sticky y la galería de capturas.

## Casos de estudio (0.3.0)

`Project` conserva `summary` y `stack` para la portada e incorpora estado, repositorio real y `caseStudy` con contexto, participación, problema, solución, arquitectura, funcionalidades, tecnologías, decisiones, resultados y aprendizajes opcionales. `CaseStudySection` admite párrafos, entradas con evidencias y un diagrama de relaciones. La procedencia de las afirmaciones está en `docs/PROJECT_CASE_STUDIES.md`; los enlaces de evidencia fijan un commit.

`src/components/case-study/` contiene `CaseStudySection.astro` (sección semántica), `CaseStudyNav.astro` (índice por anclas), `ArchitectureDiagram.astro` (SVG con conectores dirigidos y equivalente textual adaptable) y `ProjectGallery.astro` (galería con rotación opcional y diálogo nativo de ampliación). La ruta filtra por publicación y contenido antes de construir tanto el índice como las secciones; el índice sigue el orden visible, incluida la galería después del resumen. Los encabezados de destino admiten foco para navegación por teclado. La interacción usa JavaScript nativo sin dependencias de carrusel. Solo las galerías múltiples programan un único temporizador de diez segundos cuando están visibles, sin foco, cursor ni visor abierto, y la pestaña está activa. La navegación manual desactiva la rotación hasta su reactivación expresa. Un `IntersectionObserver` suspende la rotación fuera de la vista; `matchMedia` y CSS respetan movimiento reducido. El fade de 250ms usa CSS y la cuadrícula superpone las figuras para conservar dimensiones estables.

Las capturas exigen `published`, metadatos de una imagen local, título, alt, descripción y procedencia con permiso registrado. `astro:assets` optimiza la portada, el caso y el archivo de ampliación. Se integran diez capturas de Riquísimo, una de Tuperno y ocho de Retro Terminal, con su licencia MIT distribuida localmente. Los aprendizajes están ausentes hasta confirmación del propietario. La bitácora, historial, entorno y acerca del sitio conservan sus controles de publicación existentes.

## Próximo paso editorial

Incorporar aprendizajes personales confirmados y nueva evidencia visual auténtica cuando esté disponible; las capturas actuales y sus permisos están registrados en `docs/design/ASSETS.md`. La publicación externa y el canal de contacto siguen pendientes.

## Evolución UX de 0.3.0

`Project.projectType` centraliza el tipo y la participación resumidos en portada y cabecera del caso. `supportingTechnologies` añade infraestructura verificada sin alargar el stack principal de cada ficha; `getProjectTechnologies` compone el inventario sin duplicados. `getPublishedScreenshots` comparte la regla de publicación entre ficha y galería. La ausencia de imágenes elimina el contenedor de vista previa y activa una composición solo de texto.

`ProfessionalLinks.astro` consume exclusivamente canales publicados y con destino confirmado de `profile.ts`. GitHub está activo; LinkedIn, CV y correo no tienen destinos y permanecen ocultos. El CV admite el atributo download cuando se incorpore un recurso local confirmado. `ExperienceSummary.astro` muestra los datos centralizados de Práctica Profesional I y enlaza a la participación documentada en el caso de Tuperno. La vista de desarrollo consume el mismo perfil actualizado.

La cabecera y la navegación resuelven sus variaciones mediante CSS; no requieren JavaScript. Las fuentes técnicas del caso de Tuperno ahora incluyen su README técnico, wireframe y prototipo versionados.
