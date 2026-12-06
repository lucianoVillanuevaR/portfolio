# Guía de trabajo del portafolio

- Proyecto Astro 7 con TypeScript estricto y CSS propio. No incorporar frameworks de interfaz por defecto.
- La identidad **Classic Slate** se define en `docs/DESIGN_SYSTEM.md`; conservarla en componentes nuevos.
- Datos de proyectos en `src/content/projects.ts` y datos personales confirmados en `src/content/profile.ts`. No inferir enlaces, experiencia, métricas o certificaciones.
- La portada pública está en `http://localhost:4321/`. La vista `http://localhost:4321/__design-system` existe solo en desarrollo.
- Cualquier recurso gráfico incorporado debe tener origen y licencia documentados en `docs/design/ASSETS.md`.
- Las secciones opcionales solo se publican con contenido real y `published: true`; no mostrar enlaces o mensajes provisionales al visitante.
- Antes de cerrar cambios, ejecutar `npm run validate`. No crear commits ni hacer push automáticamente.
