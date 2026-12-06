# Portafolio personal

Base del portafolio construida con Astro, TypeScript estricto y CSS propio. La dirección visual **Retro Editorial Graphite** se implementará cuando esté disponible la referencia.

## Requisitos

- Node.js 22.12 o superior (`.nvmrc` fija la versión usada en este proyecto).
- npm.

Si usas nvm, ejecuta `nvm use` antes de los comandos siguientes.

## Desarrollo

```sh
npm ci
npm run dev
```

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
- `public/`: archivos estáticos futuros, si se necesitan.
