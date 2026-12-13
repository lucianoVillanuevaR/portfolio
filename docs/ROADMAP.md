# Hoja de ruta

## v1.0.0 — Stable · preparación local

La versión 1.0.0 está preparada en los manifiestos y documentación, sin alterar Classic Slate, código funcional, contenido o dependencias. Astro se mantiene en 7.5.1 y TypeScript en 6.0.3. La validación y el estado de la release se registran en `FINAL_AUDIT.md`. No se ha creado commit, push, tag ni release de v1.0.0.

El usuario comunica Search Console e indexación solicitada y confirma el funcionamiento general con Orca. El sitemap y la verificación HTML se conservan; no se afirma que Google haya indexado las páginas ni se inventan pruebas manuales específicas de Orca. Las cuatro alertas moderadas siguen pendientes, con su causa y exposición documentadas en `DEPENDENCY_REVIEW.md`.

Pendientes: decisión de publicar/taguear v1.0.0, seguimiento de indexación por el propietario, cobertura adicional de accesibilidad y una corrección compatible de la cadena SVGO/css-what. Los hitos siguientes describen el historial anterior.

## 0.4.0 — Production Ready · publicada el 13.12.2026

Preparación local completada para `https://lucianovillanuevar.github.io/portfolio/`: Astro con origen y base, rutas y recursos adaptados, canonical y Open Graph, sitemap, robots y página 404 Classic Slate. La versión de `package.json` y del lockfile es 0.4.0, sin cambiar versiones de dependencias.

Se preparó el workflow de GitHub Pages desde `main`, con Node de `.nvmrc`, `npm ci`, validación/build y publicación del artefacto `dist/` solo después de una compilación correcta. El workflow y las comprobaciones del subdirectorio se documentan en `FINAL_AUDIT.md` y README. La publicación desde `main` se completó con el commit `230cfab` y Actions #1 (build y deploy correctos). Se verificaron las cinco rutas y sus recursos, anclas, metadatos y funcionalidades en producción; resultados en `FINAL_AUDIT.md`.

### Seguimiento después de publicar

- Publicación autorizada completada con commit Conventional Commits, integración fast-forward y push normal, conservando el historial. Las actualizaciones futuras requieren revisión y el mismo flujo de validación.
- GitHub Actions ya era la fuente de Pages y el entorno permitió publicar desde `main`; no se modificaron estos ajustes.
- Rutas, recursos, anclas, 404, HTTPS, metadatos, tipos MIME y caché básica verificados en el alojamiento real. Mantener las comprobaciones tras cada actualización; completar Lighthouse y una revisión de cabeceras, compresión y rendimiento de campo.
- Search Console e indexación solicitada se registran ahora según la información del usuario; queda seguir su procesamiento. El robots alojado en `/portfolio/` no sustituye al robots del host; no se modifica otro repositorio.
- Orca cuenta con confirmación general del usuario; ampliar la revisión con lectores de pantalla y otros navegadores/dispositivos antes de afirmar conformidad completa WCAG 2.2 AA.
- Mantener el seguimiento de las cuatro alertas moderadas de construcción descritas en `DEPENDENCY_REVIEW.md`; adoptar una corrección compatible cuando esté disponible, sin downgrades ni overrides forzados.

## 0.3.0 — Project Case Studies

Hito local completado: tres casos técnicos con participación confirmada, arquitectura, decisiones y referencias, capturas auténticas autorizadas, galerías con ampliación y pausa, preferencias de accesibilidad y página Sobre mí. Perfil centralizado como egresado y Práctica Profesional I documentada. La auditoría local corrigió enlaces y foco y delimitó los pendientes SEO ahora resueltos en 0.4.0.

Las fuentes se conservan en `PROJECT_CASE_STUDIES.md`; los permisos, en `design/ASSETS.md`. Los informes históricos de implementación siguen disponibles en `PHASE_CLOSURE.md`, `UX_REVIEW.md` y `CASE_STUDY_REFINEMENT.md`. Ninguno acredita una ejecución de las suites de los repositorios externos.

## 0.2.0 — Visual Foundation

Hito histórico completado: Astro y TypeScript estricto, CSS propio, marco, cabecera, navegación, sidebar, pie, fichas y rutas de proyectos con identidad Classic Slate + Pixel Art + Old Web y vista de diseño solo en desarrollo. La revisión técnica inicial se conserva en `PHASE_CLOSURE.md`.

## Contenido opcional futuro

Aprendizajes personales de cada caso, bitácora, historial, entorno y acerca del sitio solo se publicarán con datos reales y `published: true`. LinkedIn, correo y CV siguen ocultos hasta disponer de destinos confirmados. Estas ampliaciones no son requisitos para publicar el contenido real ya disponible, ni autorizan inventar experiencia, certificaciones o métricas.
