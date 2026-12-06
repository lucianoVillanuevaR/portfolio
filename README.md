# Portafolio personal

Versión **0.2.0 — Visual Foundation** del portafolio, construida con Astro, TypeScript estricto y CSS propio. El sistema visual **Classic Slate + Pixel Art + Old Web** está documentado en `docs/DESIGN_SYSTEM.md`; la auditoría técnica de la fase está en `docs/PHASE_CLOSURE.md`.

## Requisitos

- Node.js 22.12 o superior (`.nvmrc` fija la versión usada en este proyecto).
- npm.

Si usas nvm, ejecuta `nvm use` antes de los comandos siguientes.

## Desarrollo

```sh
npm ci
npm run dev
```

La portada pública está disponible en `http://localhost:4321/`. La vista de prueba del sistema está disponible en `http://localhost:4321/__design-system` solo durante `npm run dev`.

Cada proyecto tiene una página en `/proyectos/<slug>/`. Las páginas opcionales de bitácora, historial, entorno y acerca del sitio se generan solo cuando hay contenido aprobado y marcado como publicado.

## Validación

```sh
npm run check     # Diagnósticos de Astro y TypeScript
npm run build     # Generación del sitio estático en dist/
npm run validate  # Ambas comprobaciones
```

`npm run preview` sirve la compilación localmente.

## Estructura

- `src/pages/`: rutas del sitio.
- `src/layouts/`: estructura HTML compartida y metadatos.
- `src/styles/`: CSS global propio.
- `src/components/`: piezas visuales reutilizables.
- `src/content/`: proyectos, perfil y secciones opcionales tipadas. Publicar solo datos confirmados.
- `src/dev/`: vista de prueba excluida de la compilación pública.
- `public/`: ilustración, iconos pixel art y textura usados por el sitio.

Los recursos gráficos activos y su procedencia están registrados en `docs/design/ASSETS.md`. El contacto público permanece oculto hasta disponer de un canal confirmado.
