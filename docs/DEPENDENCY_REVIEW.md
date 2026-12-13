# Revisión de dependencias — 0.3.0

Seguimiento en **0.4.0 — Production Ready (13.12.2026)**: se mantuvieron las versiones y rangos del árbol de dependencias. Se repitieron `npm ci` y `npm audit --json`; continúan cuatro paquetes con alertas moderadas, sin altas ni críticas. La preparación de GitHub Pages no incorpora dependencias nuevas ni aplica `audit fix --force`. El detalle del alcance y la decisión de no forzar la cadena permanece abajo. El workflow valida y compila antes de publicar; no interpreta las alertas como una auditoría de seguridad aprobada.

Consulta: 12.12.2026, Node 24.21.0 / npm 11.19.0. No se cambió ninguna versión de dependencias ni la versión 0.3.0 del portafolio durante esta iteración UX.

## Resultado

`npm audit --json` mantiene cuatro paquetes con severidad moderada y ninguno con severidad alta o crítica. Las cuatro entradas no representan cuatro fallos independientes: hay tres avisos sobre `css-what`, propagados a sus consumidores.

```text
astro@7.4.14
└── svgo@4.1.0
    ├── css-select@6.0.0
    │   └── css-what@7.0.0 (deduplicado)
    └── css-what@7.0.0
```

| Aviso | Alcance descrito por el mantenedor | Corrección publicada |
| --- | --- | --- |
| [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | Delimitadores CSS sin escapar al analizar y serializar selectores no confiables. | css-what 8.1.0 |
| [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | Agotamiento de pila al analizar selectores profundamente anidados. | css-what 8.1.0 |
| [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | Agotamiento de pila al serializar árboles de selectores profundamente anidados. | css-what 8.1.0 |

## Decisión y exposición observada

El registro npm consultado declara SVGO 4.1.0 como última versión, con `css-what: ^7.0.0` y `css-select: ^6.0.0`. css-select 7.0.0 ya declara css-what `^8.0.0`, pero cambiarlo dentro de SVGO supondría saltarse su rango de compatibilidad. Astro 7.5.1, también consultado, sigue declarando SVGO `^4.1.0`; actualizar solo Astro no resuelve esta cadena según esos manifiestos.

La solución sugerida por `npm audit` es bajar Astro a 5.15.9, un cambio de versión mayor que contradice la arquitectura del proyecto. No se ejecutaron `npm audit fix --force`, downgrades, overrides ni cambios manuales en `node_modules`.

El sitio se genera estáticamente y no incorpora estas bibliotecas en la salida pública. La configuración no activa `svgoOptimizer`; las ilustraciones e iconos son archivos propios bajo `public/`, servidos como recursos estáticos. El adaptador de SVGO en Astro carga el paquete dentro de su operación de optimización. No hay formularios, endpoints de recepción ni selectores proporcionados por visitantes que lleguen a ese analizador en el sitio generado.

Esta inspección acota la exposición observada, pero no elimina los avisos del árbol ni certifica ausencia de vulnerabilidades. La optimización futura de SVG de terceros requerirá revisar esta dependencia antes de procesar material no confiable.

## Seguimiento

Actualizar cuando Astro/SVGO adopten una cadena compatible con la versión corregida. Repetir auditoría, comprobación de tipos, build y revisión de los SVG y del navegador tras el cambio. Los rangos y versiones anteriores describen la consulta de esta fecha, no una garantía sobre publicaciones futuras.

Comandos de reproducción:

```sh
npm audit --json
npm ls astro svgo css-select css-what
npm view svgo version dependencies --json
npm view css-select version dependencies --json
npm view astro version dependencies.svgo --json
```

`npm audit` termina con código 1 mientras existan estas alertas; no se registra como una comprobación de seguridad satisfactoria.
