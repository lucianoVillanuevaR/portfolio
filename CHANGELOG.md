# Historial de versiones

## 1.0.0 — Stable (preparada el 2026-12-13; sin publicar)

- Consolidación del portafolio existente con Classic Slate, cinco rutas de contenido, casos de estudio, capturas autorizadas, galerías, preferencias de accesibilidad y metadatos para Pages. Esta preparación no cambia diseño, contenido público ni funcionalidades.
- Versión 1.0.0 en `package.json` y las dos entradas raíz del lockfile; Astro 7.5.1, TypeScript 6.0.3 y todas las demás dependencias conservadas.
- Auditoría actualizada con la verificación HTML de Search Console, sitemap de cinco URLs, indexación solicitada según información del usuario y funcionamiento general de Orca confirmado por el usuario. No se inventan recorridos manuales específicos, resultados de indexación o conformidad WCAG completa.
- Cuatro paquetes con alertas moderadas pendientes en la cadena Astro/SVGO/css-what, sin correcciones forzadas; exposición y seguimiento en `docs/DEPENDENCY_REVIEW.md`.
- Preparación local de release: sin commit, push, tag, GitHub Release ni despliegue de v1.0.0. Resultados de validación y comprobaciones en `docs/FINAL_AUDIT.md`.

## 0.4.0 — Production Ready (2026-12-13)

- Preparación de GitHub Pages para `https://lucianovillanuevar.github.io/portfolio/`, con `site`, base `/portfolio` y rutas locales adaptadas sin cambiar Classic Slate.
- Canonical y Open Graph por página con imágenes autorizadas existentes; sitemap y robots generados sin dependencias nuevas; 404 propia con `noindex`.
- Workflow desde `main` con Node de `.nvmrc`, `npm ci`, validación y build antes de cargar el artefacto y desplegarlo en Pages.
- Revalidación de rutas, recursos, anclas, responsive, Axe, teclado, preferencias y carruseles bajo el subdirectorio. Se mantienen documentadas las alertas moderadas de construcción y los límites de accesibilidad.
- Publicada desde `main` el 13.12.2026, conservando el historial mediante fast-forward y sin force push. Commit de versión: `230cfab`; [Actions #1](https://github.com/lucianoVillanuevaR/portfolio/actions/runs/49136329422) completó build y deploy correctamente. Verificación pública de las cinco rutas, 137 archivos, enlaces, metadatos, sitemap, 404, accesibilidad y carruseles registrada en `docs/FINAL_AUDIT.md`. En aquel despliegue se mantuvo la versión 0.4.0.

## 0.3.0 — Project Case Studies

- Casos de estudio con participación, arquitectura, decisiones, resultados y referencias técnicas; contenido profesional centralizado y confirmado.
- Capturas auténticas autorizadas, galerías accesibles, preferencias de accesibilidad y página Sobre mí.
- Auditoría final de la compilación estática; correcciones de enlaces y foco, sin declaración de conformidad WCAG completa.

## 0.2.0 — Visual Foundation (2026-12-06)

- Portada y páginas estáticas de Riquísimo, Ferretería Tuperno y Retro Terminal.
- Identidad Classic Slate + Pixel Art + Old Web con componentes Astro, CSS propio y recursos SVG locales.
- Contenido confirmado separado de la presentación; secciones pendientes ocultas hasta su publicación.
- Auditoría de rutas, accesibilidad base, responsive, recursos, dependencias y documentación.
