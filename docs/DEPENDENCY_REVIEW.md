# Revisión de dependencias

## Preparación de v1.0.0 — 13.12.2026

Se conserva íntegro el árbol instalado de la revisión siguiente: **Astro 7.5.1, TypeScript 6.0.3 y `@astrojs/check` 0.9.12**. La preparación de release cambia solo la versión de la aplicación a 1.0.0; no actualiza dependencias. La nueva ejecución de `npm audit --json` mantiene **cuatro paquetes moderados, cero altos y cero críticos**, con código de salida 1. La causa, exposición y decisión de no aplicar correcciones forzadas siguen siendo las descritas abajo. No hay commit, push, tag o release de v1.0.0; la auditoría final identifica las comprobaciones de esta preparación.

## Revisión de Astro 7.5.1 — realizada durante 0.4.0, 13.12.2026

**Resultado:** Astro se actualizó de **7.4.14 a 7.5.1**, última versión estable de la rama 7 publicada en npm en esta consulta y marcada como estable en las [releases oficiales](https://github.com/withastro/astro/releases/tag/astro%407.5.1). **Las alertas moderadas permanecen**. La aplicación sigue en 0.4.0; no se crearon commits ni se hizo push o despliegue de esta actualización.

### Alcance y compatibilidad

- Se cambió únicamente el rango directo de Astro a `^7.5.1`. **TypeScript 6.0.3 y `@astrojs/check` 0.9.12 se conservaron**, incluidos sus rangos anteriores en `devDependencies`. Se comprobó el lockfile y la instalación real.
- Astro 7.5.1 requiere Node `>=22.23.4`. El **Node 24.21.0** de `.nvmrc` y npm 11.19.0 son compatibles; no se cambiaron ni `.nvmrc` ni el workflow. Se corrigió `engines.node` del proyecto y su entrada raíz del lockfile de `>=22.12.0` a `>=22.23.4`, para no anunciar versiones de Node que Astro no admite.
- El lockfile incorpora los nuevos requisitos transitivos de Astro: compilador/bindings 0.6.0, helpers 0.14.0, markdown-satteri 0.5.0, runtime 0.1.4, plugin Astro/Vite 0.1.6, Rolldown 1.4.0, Vite 8.4.2, Shiki 4.6.1 y las utilidades requeridas por esos paquetes. No se ejecutó una actualización general del árbol. Las 51 entradas con cambios de versión incluyen Astro, transitivas, altas y variantes nativas/WASM opcionales de diversas plataformas; no representan 51 dependencias nuevas descargadas por el visitante.
- Se ejecutó `npm install 'astro@^7.5.1' --save` y después `npm ci` para comprobar la instalación reproducible. No se usaron `npm audit fix --force`, overrides, downgrades mayores ni modificaciones manuales de `node_modules`. No se modificaron código de aplicación, contenido, imágenes o estilos.

### Auditoría antes y después

| Severidad reportada por npm | Astro 7.4.14 | Astro 7.5.1 |
| --- | --- | --- |
| Crítica | 0 | 0 |
| Alta | 0 | 0 |
| Moderada | 4 paquetes | 4 paquetes |
| Baja / informativa | 0 / 0 | 0 / 0 |

Se ejecutaron `npm audit --json` y `npm ls astro svgo css-select css-what` antes y después. La consulta final de `npm ls` terminó correctamente, sin dependencias inválidas o extraneous. El árbol instalado permanece:

```text
astro@7.5.1
└── svgo@4.1.0
    ├── css-select@6.0.0
    │   └── css-what@7.0.0 (deduplicado)
    └── css-what@7.0.0
```

Las cuatro entradas de npm corresponden a **css-what, css-select, svgo y astro** por propagación de **tres avisos de css-what**. No son cuatro vulnerabilidades independientes. Los avisos, enlazados también en el registro histórico inferior, describen:

- [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4): análisis/serialización que permite alterar el alcance CSS al emitir selectores no confiables.
- [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942): agotamiento de pila al analizar selectores con anidamiento profundo.
- [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff): agotamiento de pila al serializar árboles de selectores profundamente anidados.

La corrección publicada está en **css-what 8.1.0**. Astro 7.5.1 sigue declarando SVGO `^4.1.0`; la versión más reciente de SVGO consultada sigue siendo 4.1.0, con css-select `^6.0.0` y css-what `^7.0.0`. css-select 7.0.0 declara css-what `^8.0.0`, pero introducir esa cadena dentro de SVGO excedería sus rangos declarados. Actualizar Astro no elimina esta causa. npm continúa proponiendo bajar Astro a 5.15.9; no se aplicó esa sugerencia. **`npm audit` devuelve código 1 por los avisos conocidos y no se registra como una comprobación de seguridad aprobada.**

### Exposición real observada

La salida es **estática para GitHub Pages**, sin servidor Node de Astro atendiendo a visitantes. Los scripts generados para el navegador no contienen SVGO, css-select ni css-what. Los recursos SVG de `public/` se sirven como archivos propios, y los diagramas/iconos en línea no reciben selectores de visitantes. Las capturas procesadas son archivos locales PNG/WebP autorizados. No hay una ruta pública de subida o transformación de SVG ni una API que pase selectores aportados por usuarios a esta cadena.

Se inspeccionó `node_modules/astro/dist/assets/svg/svgo.js`: SVGO se importa dinámicamente dentro de `optimize()`. La configuración del portafolio no activa `svgoOptimizer`, por lo que importar `astro/config` no carga por sí solo ese optimizador. No se habilitó para intentar resolver los avisos.

La exposición comprobada se concentra en las **herramientas de construcción/desarrollo**: procesar en el futuro SVG o selectores no confiables con esa cadena requeriría una nueva revisión. Que no exista un vector de entrada observado desde el visitante no elimina las dependencias afectadas ni acredita ausencia total de vulnerabilidades. Se mantiene el seguimiento hasta que Astro/SVGO adopten una cadena compatible corregida.

### Comprobaciones de regresión y GitHub Pages

| Comprobación ejecutada tras instalar | Resultado |
| --- | --- |
| `npm ci` | Instalación reproducible correcta con Node de `.nvmrc` |
| `npm ls astro svgo css-select css-what` | Árbol válido mostrado arriba |
| `npm run validate` | 41 archivos; cero errores, warnings e hints; compilación correcta |
| `npm run build`, ejecución adicional | Seis páginas Astro, endpoints y recursos generados correctamente |
| Huellas de salida | Los **155 archivos** del build anterior son idénticos byte a byte; entre ellos, **139 imágenes** PNG/WebP/SVG. No se modificaron originales ni variantes. |
| Recurso preexistente de Search Console | La salida actual tiene **156 archivos**: el adicional es la verificación HTML ya registrada en `public/` por el commit `76688c2`, posterior al build base usado para comparar. No fue añadida por esta actualización. |
| Rutas y recursos | Cinco rutas bajo `/portfolio/`, 156 archivos con 200 en preview, 76 destinos internos y sus anclas correctos, cuatro rutas inexistentes con 404 propia |
| Diseño y responsive | 65 combinaciones de las cinco páginas, incluidas veinte con texto al 200 %, sin desbordamientos; HTML, CSS y recursos anteriores sin cambios de bytes |
| Accesibilidad | 16 análisis Axe sin infracciones detectadas; se conservan los resultados incompletos y no se afirma conformidad WCAG completa |
| Flujos funcionales | 15 comprobaciones de panel/preferencias/visores, 219 paradas de teclado y 18 condiciones de carruseles sin fallos |
| LCP/CLS preservados | Siete contextos con una precarga activa y prioridad High solo para la portada crítica según viewport; CLS observado 0 en las seis cargas locales normales/con módulos retrasados |
| Navegador | Sin errores de consola ni respuestas HTTP fallidas en las rutas normales |
| Preparación de Pages | `site`, base `/portfolio`, canonical, Open Graph, sitemap, robots, 404 y archivo de verificación conservados. Workflow sin cambios: Node de `.nvmrc`, `npm ci`, validación/build y artefacto `dist/`. |

Se reinició preview con Astro 7.5.1 para estas pruebas. Se reutilizaron Chrome 159, Playwright local y Axe 4.10.3, sin añadir herramientas al proyecto. No se ejecutó el workflow remoto ni se atribuye esta actualización al sitio ya publicado: **no hubo commit, push o despliegue**. La compatibilidad de salida con Pages está comprobada localmente; la ejecución remota se verificará cuando se autorice publicar.

Evidencias locales ignoradas por Git: `.audit/dependencies/`, con manifiestos npm, versiones consultadas, `audit-before.json`, `audit-after.json`, árboles antes/después, `lock-changes.json`, logs de instalación/ci/validación/build, `artifact-comparison.json` y resultados de contratos, navegador, flujos, prioridad y CLS. El registro siguiente conserva la evaluación previa; este apartado es el estado vigente.

## Registro histórico — Astro 7.4.14, versión 0.3.0/0.4.0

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
