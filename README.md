# Portafolio personal

**0.4.0 — Production Ready**. Astro 7, TypeScript estricto y CSS propio con identidad **Classic Slate + Pixel Art + Old Web**. Publicado en GitHub Pages y verificado el 13.12.2026.

URL de producción configurada: **https://lucianovillanuevar.github.io/portfolio/**.

## Requisitos y desarrollo

Node **24.21.0**, fijado en `.nvmrc`, y npm. Con nvm:

```sh
nvm use
npm ci
npm run dev
```

Portada local: `http://localhost:4321/portfolio/`. Vista de diseño: `http://localhost:4321/portfolio/__design-system/`, disponible solo con `npm run dev`. La configuración `base: '/portfolio'` se aplica también en desarrollo.

## Validación de producción

```sh
npm run validate
npm run build
npm run preview
```

`validate` ejecuta los diagnósticos de Astro/TypeScript y el build. La ejecución adicional de `build` permite reproducir la comprobación solicitada de la versión. Preview sirve `http://localhost:4321/portfolio/` salvo que se elija otro puerto; es una herramienta local, no el servidor que se publica.

Rutas públicas bajo `/portfolio/`: inicio, `sobre-mi/`, `proyectos/riquisimo/`, `proyectos/ferreteria-tuperno/` y `proyectos/retro-terminal/`. La compilación incluye también `404.html`, `sitemap.xml` y `robots.txt`. Las secciones opcionales no generan rutas sin contenido real y `published: true`.

La auditoría actual y sus límites están en [docs/FINAL_AUDIT.md](docs/FINAL_AUDIT.md). Se reutilizaron las herramientas locales de navegador y Axe sin añadir dependencias al proyecto. Lighthouse y la revisión con tecnologías de asistencia siguen pendientes; la primera ejecución real del workflow y la verificación pública ya se completaron. Las alertas moderadas conocidas se mantienen en [docs/DEPENDENCY_REVIEW.md](docs/DEPENDENCY_REVIEW.md); no ejecutar correcciones forzadas.

La publicación inicial corresponde al commit [`230cfab`](https://github.com/lucianoVillanuevaR/portfolio/commit/230cfabf94abad3a390aba1a965e1f6b38399699), integrado por fast-forward en `main`. [Actions #1](https://github.com/lucianoVillanuevaR/portfolio/actions/runs/49136329422) terminó con `build` y `deploy` correctos. Las cinco rutas públicas, recursos, enlaces, canonical, sitemap, 404, teclado, panel y carruseles fueron comprobados sobre la URL real. Los 137 archivos públicos cotejados coinciden con el build; la marca `.nojekyll` queda fuera de esa comprobación HTTP. El detalle y las limitaciones están en la auditoría.

## GitHub Pages

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) se activa con un push a `main` o manualmente desde Actions. Lee Node de `.nvmrc`, instala con `npm ci`, ejecuta `npm run validate` y carga únicamente `dist/`. El job de despliegue depende del build correcto, se limita a `main` y usa el entorno `github-pages` con permisos `pages: write` e `id-token: write`. No utiliza una rama `gh-pages` ni un token personal.

Pages ya está configurado con **Settings → Pages → Build and deployment → Source: GitHub Actions** y el entorno `github-pages` permitió publicar desde `main`. No se modificaron esos ajustes durante el despliegue. El flujo sigue la [guía oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Para futuras actualizaciones, revisar y preparar el commit con los cambios deseados, incluidos los archivos nuevos:

```sh
git status --short
git diff --check
git diff
# Después de revisar el contenido de cada archivo y los cambios previos existentes:
git add -- .github astro.config.mjs package.json package-lock.json src public docs README.md CHANGELOG.md
git diff --cached
git commit -m "docs(portfolio): describe the reviewed changes"
git push origin main
```

Este ejemplo es para futuras actualizaciones sobre una rama `main` revisada; adaptar el mensaje Conventional Commits al cambio real. En la publicación inicial se creó el commit de versión en `feature/project-case-studies`, se integró en `main` por fast-forward y se hizo push normal. Los siguientes pushes también activarán el despliegue automático. Se puede ejecutar el workflow manualmente desde Actions seleccionando `main`.

Después del primer despliegue: comprobar las cinco rutas, recursos, anclas, teclado, panel y carruseles sobre la URL pública; probar una ruta inexistente y verificar HTTP 404 y la página propia; comprobar HTTPS, caché y metadatos; ejecutar Lighthouse. GitHub Pages determina cabeceras y compresión; se verificaron los tipos MIME y `Cache-Control: max-age=600` de los recursos públicos. Queda pendiente un análisis completo de cabeceras, compresión y rendimiento de campo. No publicar `.audit/`, `.env`, `node_modules/` ni el código fuente como artefacto: el workflow publica solo `dist/`.

## URLs y SEO

`astro.config.mjs` declara `site: 'https://lucianovillanuevar.github.io'`, `base: '/portfolio'` y barras finales para las páginas. `src/utils/paths.ts` adapta las rutas locales desde `BASE_URL`, conserva anclas y enlaces externos y evita duplicar el prefijo. Astro adapta los imports de imágenes, los scripts y CSS; Vite reescribe la URL de la textura en el CSS generado. No anteponer la base manualmente a las URLs de `astro:assets`.

El layout genera canonical sin query ni fragmento y Open Graph con URL absoluta, título, descripción, tipo, idioma, nombre del sitio y PNG autorizado con dimensiones y alt. Los casos usan su portada publicada; inicio y Sobre mí reutilizan Workspace de Retro Terminal. La página 404 es `noindex, follow`, no tiene canonical y queda fuera del sitemap. No se añaden fechas, prioridades ni información profesional inferidas.

El sitemap se construye con las mismas colecciones publicadas que las rutas, sin plugins nuevos. `/portfolio/robots.txt` contiene su URL absoluta. **Los rastreadores consultan el robots de la raíz del host**, no el de un subdirectorio: este repositorio no puede colocar `https://lucianovillanuevar.github.io/robots.txt`. Si se administra el sitio raíz de la cuenta, se puede registrar allí la referencia a este sitemap; también se puede enviarlo en Search Console después de publicar. No se modificó otro repositorio. Véase la [documentación de ubicación de robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt).

## Estructura y contenido

- `src/pages/`: páginas y endpoints estáticos de sitemap/robots.
- `src/layouts/`: HTML y metadatos compartidos.
- `src/components/`: marco, navegación, módulos, accesibilidad y casos técnicos.
- `src/content/`: perfil, experiencia, proyectos, capturas y secciones opcionales tipadas.
- `src/utils/`: adaptación de rutas al subdirectorio.
- `src/styles/`: tokens Classic Slate y CSS global; estilos locales en cada componente.
- `src/dev/`: vista de diseño excluida de producción.
- `public/`: recursos originales, licencia MIT, textura y `.nojekyll`.
- `.github/workflows/`: compilación y publicación en Pages.

Origen y permisos de los recursos: [docs/design/ASSETS.md](docs/design/ASSETS.md). Arquitectura: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Identidad: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md). Evidencias de los casos: [docs/PROJECT_CASE_STUDIES.md](docs/PROJECT_CASE_STUDIES.md). Historial: [CHANGELOG.md](CHANGELOG.md).

Se mantienen ocultos los destinos profesionales no confirmados, sin enlaces provisionales. Las preferencias de accesibilidad se guardan en `localStorage`; el sitio no incorpora analítica ni servicios externos durante la carga. Las revisiones automatizadas no acreditan conformidad WCAG completa.
