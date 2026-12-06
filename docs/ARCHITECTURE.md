# Arquitectura

## Estado actual

La portada pública `src/pages/index.astro` compone cabecera, navegación, contenido principal, sidebar y pie. `src/dev/DesignSystemPreview.astro` es una página de laboratorio inyectada mediante `astro.config.mjs` solo con el comando `dev`; no se genera en `dist/`.

## Organización

- `src/layouts/BaseLayout.astro`: documento HTML, idioma, metadatos, salto al contenido y estilos globales.
- `src/components/`: marco, cabecera, navegación, sidebar, pie y ficha de proyecto.
- `src/components/ui/`: encabezado de sección, etiqueta y enlace de acción reutilizables.
- `src/content/projects.ts`: proyectos tipados e independientes de las vistas.
- `src/content/profile.ts`: nombre, presentación, estudios, ubicación, experiencia confirmada y fecha visible del pie.
- `src/content/technologyGroups.ts`: clasificación de las tecnologías presentes en los proyectos; `TechnologyGroups.astro` la muestra en la home y en cada página individual.
- `src/content/siteLog.ts`: entradas tipadas de bitácora; por ahora vacías.
- `src/content/siteExtras.ts`: páginas opcionales y entorno de desarrollo aún sin contenido público; cuatro distintivos textuales del pie.
- `src/styles/tokens.css`: colores, tipografía, medidas y espaciado.
- `src/styles/global.css`: reset mínimo, tipografía de sistema y accesibilidad común.
- `public/`: solo recursos que usa el sitio público o la vista de desarrollo. Su origen se registra en `docs/design/ASSETS.md`.

## Convenciones

Astro representa estructura y contenido; el CSS de cada componente define su apariencia local. Los tokens son la única fuente para los valores compartidos. Los datos de proyectos provienen de `src/content/projects.ts`. `src/pages/proyectos/[slug].astro` genera una página por proyecto. `Breadcrumbs.astro` evita repetir la ruta de navegación en las páginas internas. `SiteLog.astro` recibe solo entradas publicadas; `src/pages/bitacora/[slug].astro` y `src/pages/[section].astro` no generan rutas cuando faltan contenido y activación. `HeaderIdentityStamp.astro` y `RetroBadge.astro` encapsulan los elementos de cabecera y pie; sus textos y colores vienen de `src/content/siteExtras.ts` en el caso de los distintivos. Los componentes evitan JavaScript en cliente.

Las fichas de proyecto admiten párrafos `details` y capturas `screenshots` opcionales. No se muestran cuando faltan. La bitácora se completa en `src/content/siteLog.ts`; el historial, el entorno de desarrollo y la sección acerca del sitio se completan en `src/content/siteExtras.ts`. Las entradas se publican solo con contenido real y `published: true`. Los distintivos actuales se dibujan con HTML/CSS en 88×31 píxeles; cualquier recurso gráfico futuro requiere registro previo de origen y permiso en `docs/design/ASSETS.md`.

## Próximo paso arquitectónico

Integrar capturas auténticas de los proyectos cuando se disponga de ellas y añadir enlaces externos o contacto solo tras confirmar sus destinos.
