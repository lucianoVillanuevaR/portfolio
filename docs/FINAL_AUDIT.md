# Auditoría técnica final para producción

## Preparación de release estable v1.0.0 — estado vigente

**13.12.2026 · LISTO CON OBSERVACIONES para formalizar la release cuando se autorice.** Se prepara **v1.0.0**, con Astro **7.5.1**, TypeScript **6.0.3** y `@astrojs/check` **0.9.12**, manteniendo el diseño Classic Slate, contenido, funcionalidades, rutas y árbol de dependencias existentes. `package.json`, la versión superior de `package-lock.json` y la entrada raíz de `packages` declaran **1.0.0**. No se creó commit, push, tag, GitHub Release ni despliegue de v1.0.0. Los apartados siguientes son registros anteriores y no sustituyen el estado de esta preparación.

### Search Console, sitemap y accesibilidad: origen de la evidencia

| Aspecto | Estado y alcance |
| --- | --- |
| Astro y dependencias | Instalación actual de Astro 7.5.1 y TypeScript 6.0.3 comprobada; sin actualizaciones de dependencias en esta preparación. Los resultados detallados de la actualización previa están en `DEPENDENCY_REVIEW.md`. |
| Search Console | Se conserva el archivo de verificación HTML de Google, presente en `public/`, en el build y accesible con HTTP 200 en la URL pública. Search Console se registra como estado comunicado por el usuario; no se consultó su cuenta ni sus informes privados. La presencia del archivo por sí sola no demuestra el estado de propiedad o procesamiento en la consola. |
| Sitemap | `https://lucianovillanuevar.github.io/portfolio/sitemap.xml` contiene las cinco URLs de contenido, tanto en el build como en la respuesta pública comprobada. Robots referencia esa URL absoluta. No incluye 404, vista de desarrollo o páginas opcionales sin publicar. No se infiere un estado de envío/aceptación en Search Console a partir de que el XML exista. |
| Indexación solicitada | **Solicitud comunicada por el usuario para esta preparación.** No se afirma que Google haya completado la indexación ni se inventan fechas, cobertura o resultados de la inspección de URLs. Queda al propietario seguir su procesamiento en Search Console. |
| Orca | **El usuario confirma el funcionamiento general con Orca.** No se documentan como realizadas pruebas manuales específicas de menú, panel, Escape, carruseles o retorno del foco con ese lector; tampoco se atribuyen versiones de Orca, navegador, plataforma o una matriz de resultados no aportada. |
| Alcance de accesibilidad | Las comprobaciones automatizadas históricas y la confirmación general de Orca son evidencias distintas. La preparación no repite una auditoría WCAG completa ni declara conformidad completa a partir de puntuaciones PSI o de esa confirmación. Ampliar cobertura manual sigue siendo seguimiento, no una ausencia de funcionamiento confirmado. |

### Validación ejecutada para v1.0.0

| Comprobación | Resultado real |
| --- | --- |
| `npm run validate` | 41 archivos; cero errores, warnings e hints. Compilación estática correcta: seis páginas Astro, sitemap, robots y recursos públicos. |
| `npm audit --json` | **Cuatro paquetes moderados, cero altos, cero críticos**, código de salida **1**. Los avisos permanecen y no se presentan como una auditoría de seguridad aprobada. |
| Manifiestos y dependencias | Tres campos de versión sincronizados en 1.0.0. Todas las entradas no raíz de `packages` son idénticas a las del lockfile anterior; también se conservan rangos, scripts, motores y configuración. |
| Diseño, imágenes y funcionalidades | **Los 156 archivos del build son idénticos byte a byte** a la compilación anterior a cambiar la versión. No se modificó código, estilos, originales, variantes ni comportamiento. Esta comparación no se presenta como una nueva sesión manual o una nueva ejecución de Lighthouse/Axe. |
| Rutas, metadatos y enlaces | Cinco rutas de contenido con 200 en preview bajo `/portfolio/`; títulos/descripciones, canonical y Open Graph comprobados. **76 destinos locales**, incluidos recursos y anclas, correctos. Los **43 destinos externos del DOM**, incluidos canonical públicos, respondieron 200 a consultas sin autenticación. Sin errores JavaScript o de consola en el recorrido de las cinco páginas. |
| Contrato de publicación | 156 archivos con 200; HTML, `srcset`, recursos y CSS bajo la base correcta; sitemap con cinco URLs, robots y cuatro rutas inexistentes con 404 propia. La verificación HTML de Google se sirve como recurso estático y no se trata como página editorial. |
| Lectura pública, sin despliegue | Las cinco rutas actuales, sitemap, robots y archivo de verificación de Google respondieron 200 en HTTPS; canonical y URLs del sitemap coinciden con el origen configurado. Son comprobaciones del sitio ya publicado, **no evidencia de que v1.0.0 esté desplegada**. |
| GitHub Pages | `site`, base `/portfolio` y workflow sin cambios. Se verificaron push desde `main`, Node de `.nvmrc`, `npm ci`, `npm run validate`, carga de `dist/` y dependencia del job de publicación. No se ejecutó una nueva acción remota. |
| Documentación | README, CHANGELOG, roadmap, arquitectura y revisión de dependencias distinguen preparación de v1.0.0 de los hitos publicados de 0.4.0. Los enlaces relativos comprobados existen; no se cambia el historial de versiones ya publicadas por un estado ficticio de release. |

Los recorridos actuales se automatizaron con el Chrome/Playwright local ya disponible. La documentación de PSI, Axe y flujos funcionales anteriores se conserva con sus fechas y límites; **no se inventan pruebas manuales específicas** para esta release. Evidencias locales, ignoradas por Git: `.audit/release-1.0.0/validate.log`, `npm-audit.json`, `contracts.json`, `checks.json`, `external.json`, `public-readonly.json`, inventario de artefactos y copias de los manifiestos anteriores.

### Observaciones y bloqueos

- **No se detectaron bloqueos funcionales o de compilación para preparar v1.0.0.** La formalización de la release y su publicación requieren una autorización posterior y no se realizaron aquí.
- **Cuatro alertas moderadas pendientes:** corresponden a Astro, SVGO, css-select y css-what por propagación de tres avisos de css-what. La cadena instalada sigue en SVGO 4.1.0 → css-select 6.0.0 / css-what 7.0.0; la corrección de css-what 8.1.0 no entra en esos rangos. La exposición observada está en construcción/desarrollo, sin esas bibliotecas en los scripts públicos ni entrada de SVG/selectores de visitantes. Esto limita el vector observado pero no elimina los avisos. Seguimiento y fuentes en `DEPENDENCY_REVIEW.md`; no se usaron correcciones forzadas, overrides o downgrades.
- **Indexación:** la solicitud no acredita inclusión en Google ni es una garantía de plazos. La limitación del robots en un subdirectorio se conserva; su estado no se convierte en un bloqueo del sitemap público.
- **Accesibilidad y rendimiento:** Orca tiene confirmación general del usuario; sigue siendo útil ampliar cobertura manual sin afirmar conformidad completa. Las puntuaciones PSI anteriores no son métricas de campo ni una nueva medición de v1.0.0. GitHub Pages mantiene el TTL de 600 s documentado; no se cambia la política de caché.

## Verificación PSI posterior al despliegue de optimizaciones — 0.4.0

**13.12.2026 · Despliegue confirmado; diagnósticos PSI de producción revisados.** URL: [Inicio](https://lucianovillanuevar.github.io/portfolio/). El commit [8de19db](https://github.com/lucianoVillanuevaR/portfolio/commit/8de19dbbe0bd1b743e326746b6634bcb79edcad9) incorporó los ajustes descritos en el apartado siguiente a `main`. La [ejecución 49139478248 de GitHub Actions](https://github.com/lucianoVillanuevaR/portfolio/actions/runs/49139478248) terminó correctamente en los jobs `build` y `deploy`. Los apartados locales anteriores se conservan como antecedentes históricos.

### Comparación de diagnósticos de laboratorio

Fuente: extractos de PageSpeed Insights móvil y escritorio aportados por el propietario, antes y después de la publicación. No se dispone de los informes completos exportados ni se ejecutó una medición independiente para este registro.

| Indicador | Móvil antes | Móvil después | Escritorio antes | Escritorio después |
| --- | ---: | ---: | ---: | ---: |
| Transferencia de recursos señalados por caché | 98 KiB | 87 KiB | 62 KiB | 46 KiB |
| Ahorro potencial por caché | 90 KiB | 80 KiB | 57 KiB | 42 KiB |
| Transferencia de imágenes señaladas por PSI | 63,8 KiB | 52,5 KiB | 21,1 KiB | No reportado |
| Ahorro potencial en imágenes | 49,3 KiB | 37,4 KiB | 14,6 KiB | No reportado |
| Ahorro estimado por CSS bloqueante | 130 ms | 130 ms | 0 ms | 0 ms |
| Latencia máxima de ruta crítica | 258 ms | 267 ms | 97 ms | 280 ms |
| Advertencia de descubrimiento LCP | Presente | No reportada | Presente | No reportada |
| Advertencia de cambios de diseño (CLS) | No consta | No reportada | Presente | No reportada |

Los recursos señalados por caché redujeron su transferencia un 11,2 % en móvil y un 25,8 % en escritorio. En móvil, las dos imágenes señaladas pasaron de 63,8 a 52,5 KiB (17,7 % menos): Riquísimo de 40,5 a 32,5 KiB y Tuperno de 23,3 a 20,0 KiB. Los extractos posteriores muestran ambas imágenes con `loading="eager"`, nuevos `srcset/sizes` y variantes de 640 px en móvil. Estas cifras corresponden a los recursos de cada diagnóstico, no al peso total de la página ni a ahorros garantizados. Los ahorros estimados por caché e imágenes no deben sumarse, pues pueden solaparse.

### Puntuaciones y métricas posteriores al despliegue

Fuente adicional: dos capturas de PageSpeed Insights del 13.12.2026 aportadas por el propietario, correspondientes a Inicio en escritorio y móvil. Se registran los valores distinguibles; la resolución de las capturas no permite transcribir con certeza todas las cifras.

| Categoría Lighthouse | Escritorio | Móvil |
| --- | ---: | ---: |
| Rendimiento | 100/100 | 99/100 |
| Accesibilidad | 100/100 | 100/100 |
| Buenas prácticas | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |

| Métrica de laboratorio | Escritorio | Móvil |
| --- | ---: | ---: |
| FCP | 0,2 s | No legible con precisión |
| LCP | 0,2 s | 1,1 s |
| TBT | 0 ms | 0 ms |
| CLS | 0,042 | Aprox. 0,06–0,07 |
| Speed Index | 0,3 s | 0,5 s |

Las cinco métricas aparecen en verde en ambos informes. El CLS de escritorio posterior coincide con el valor previo comunicado; no se reproduce el cero de las muestras locales. El CLS móvil también es distinto de cero. No se atribuye una reducción del CLS público a los cambios sin más evidencia. El valor exacto de FCP y CLS móvil queda pendiente de transcripción desde el informe original. Las puntuaciones corresponden a la página de Inicio y a pruebas de laboratorio, no a todo el sitio ni a datos de usuarios reales.

### Decisiones y limitaciones

- **LCP y CLS:** las advertencias no aparecen en los extractos de diagnósticos posteriores, pero ello no implica un CLS cero. Las capturas posteriores permiten registrar las métricas de la tabla anterior; el cero sigue siendo un resultado de las muestras locales documentadas debajo.
- **Imágenes:** se mantienen las variantes responsivas, los originales y la calidad WebP actual. Las miniaturas móviles de 640 px se muestran en cajas de 343 px CSS; se debe considerar el DPR antes de reducir su resolución. No se justifica sacrificar nitidez para eliminar la estimación restante de 37,4 KiB.
- **Caché:** GitHub Pages conserva un TTL de 600 s. Se acepta la limitación del proveedor; no se introduce un Service Worker ni se cambia el alojamiento para eliminar esta advertencia.
- **CSS y red:** se mantienen los 5,1 KiB de CSS bloqueante. No hay candidatos adicionales de preconnect en el extracto de escritorio. El aumento de latencia de ruta crítica, especialmente en escritorio, se registra sin atribuirlo a una regresión del código: se requieren mediciones repetidas y comparables para determinar su causa.

### Estado y pendientes

**Optimización técnica: lista con observaciones no bloqueantes.** Las puntuaciones posteriores al despliegue quedan registradas (escritorio 100/100/100/100; móvil 99/100/100/100). No se recomiendan más cambios de código únicamente para eliminar las advertencias restantes. Queda pendiente precisar FCP y CLS móvil a partir del informe original y conservar los informes completos si están disponibles. No se dispone de métricas de campo ni se declara conformidad WCAG completa.

En aquel registro quedaban pendientes la validación manual con tecnologías de asistencia, el seguimiento de dependencias y Search Console/indexación. La preparación de v1.0.0 actualiza esos estados al inicio de este documento con la confirmación general de Orca y la solicitud de indexación aportadas por el usuario; no implica indexación completada ni pruebas manuales específicas nuevas. La versión de este registro histórico era **0.4.0**.

## Ajuste local de LCP móvil/escritorio y CLS — 0.4.0

**13.12.2026 · Validado localmente, sin commit, push ni despliegue.** Se incorpora la nueva identificación aportada por el propietario: Riquísimo como LCP móvil y Tuperno como LCP de escritorio, y un CLS de aproximadamente 0,042. No se dispone de los informes PSI exportados y no se atribuyen nuevas puntuaciones PSI ni métricas de campo a estos cambios. Este apartado sustituye la política de prioridad solo móvil del ajuste anterior, que se conserva debajo como antecedente.

### Imágenes críticas y prioridad según viewport

- Las portadas de **Riquísimo y Tuperno en Inicio son eager**. Retro Terminal y las miniaturas de la vista de desarrollo conservan lazy; las galerías y sus imágenes secundarias mantienen su política anterior.
- Inicio declara dos precargas de imagen con medios complementarios: **`(width <= 860px)` para Riquísimo** y **`(width > 860px)` para Tuperno**, conforme al salto de columnas existente. Solo la que coincide con el viewport participa en la precarga con `fetchpriority="high"`. Las etiquetas `img` mantienen prioridad automática; no se asigna high a ambas imágenes ni se usa JavaScript tardío para decidir cuál priorizar.
- Las opciones de miniatura se comparten entre tarjeta y precarga en `src/utils/projectThumbnail.ts`. `imagesrcset`/`imagesizes` coinciden con `srcset`/`sizes`, evitando solicitar una variante distinta al consumir la precarga. El slot de cabecera del layout solo recibe estas precargas en Inicio.
- Se conservan WebP al **85 %**, los anchos de variantes ya ajustados, los `sizes` derivados de dimensiones reales y los límites originales de 1920 px en Riquísimo y 1632 px en Tuperno. Las **48 combinaciones** de viewport/DPR del ajuste anterior se repitieron: mismo ancho CSS, variante elegida y número de bytes, con resolución suficiente hasta el límite de cada original. No se recortaron ni ampliaron artificialmente las capturas; sus SHA-256 permanecen idénticos.
- En **siete contextos nuevos de Chrome**, cubriendo 390, 640, 860, 861, 1366 y 1920 px y dos DPR en 860 px, hubo **una precarga activa** por contexto. CDP registró prioridad inicial **High** para la imagen correspondiente y **Medium** para la otra. La variante crítica se pidió una sola vez; ambos `img` fueron eager y Retro Terminal siguió lazy. Estos resultados verifican descubrimiento/prioridad, no prometen una reducción de tiempo de LCP para todos los visitantes. Se siguió la recomendación de [descubrir y priorizar la imagen LCP](https://web.dev/articles/optimize-lcp).

### Causa de CLS reproducida y corrección

Se observaron eventos `layout-shift` antes de modificar la colocación del panel, en contextos nuevos a 390, 1366 y 1920 px de ancho y 900 px de alto. Cada ancho se probó con carga normal y retrasando los módulos JavaScript 350 ms para separar el primer pintado de su inicialización. La entrada de la barra superior de accesibilidad, inicialmente con `hidden`, modificaba el flujo del documento después del primer pintado. El origen reportado era `BODY`; en escritorio estrecho se reprodujo **0,04113**, consistente con el 0,042 comunicado. Las imágenes ya reservaban dimensiones y no se identificaron como causa de estos eventos.

Un control de diagnóstico que mantuvo la herramienta fuera del flujo eliminó el desplazamiento en las seis cargas; ese control solo se usó en la prueba y **no se aplica al producto**. La corrección real mantiene la misma herramienta y posiciones: `AccessibilityPlacement.astro`, al final del cuerpo, realiza su colocación inicial síncronamente antes del primer pintado observado. El módulo del panel reutiliza esa rutina mediante un evento y hace visibles los controles al terminar de enlazarlos. La franja superior conserva su espacio desde el inicio; en vista exterior sigue siendo fija y fuera del flujo. Sin JavaScript, la herramienta continúa oculta y el contenido permanece disponible.

| Ancho | CLS anterior, normal / módulos retrasados | CLS posterior, normal / módulos retrasados | Posición y altura finales conservadas |
| --- | --- | --- | --- |
| 390 px | 0,06243 / 0,06243 | **0 / 0** | Superior, 56,1875 px |
| 1366 px | 0,04113 / 0,04113 | **0 / 0** | Superior, 56,1875 px |
| 1920 px | 0 / 0 | **0 / 0** | Exterior, 44 px |

Se corrigió únicamente esta causa demostrada, sin cambiar márgenes, fuentes, cuadrículas ni estilos de las páginas. El cero corresponde a estas **seis cargas locales sin preferencias previamente guardadas**, no a una garantía de CLS cero durante toda una sesión o en campo. Las preferencias, el retorno del foco y el movimiento reducido se verificaron además con los flujos funcionales existentes. Referencia metodológica: [investigar el origen de los desplazamientos antes de corregir CLS](https://web.dev/articles/optimize-cls).

### Regresiones, CSS y caché

`npm run validate` y el build adicional terminaron correctamente: **41 archivos**, cero errores, warnings e hints. Se comprobaron las cinco rutas, **155 archivos con respuesta 200**, 76 destinos internos con sus anclas, canonical, Open Graph, sitemap y robots, y cuatro respuestas 404 propias. La matriz de **65 combinaciones responsive**, incluidas veinte con texto al 200 %, no mostró desbordamientos. Los **16 análisis Axe** no detectaron infracciones; se mantienen sus resultados incompletos y no se declara conformidad WCAG completa. Pasaron 15 comprobaciones de panel/preferencias/visores, 219 paradas de teclado y 18 condiciones de los carruseles con reloj controlado. No se detectaron errores de consola o respuestas HTTP fallidas en los recorridos normales.

**Las hojas CSS se conservaron**, incluidos nombres versionados y tamaños; no hay un beneficio demostrado que justifique cambiar su carga. Sigue documentado el **TTL de 600 segundos (10 minutos)** observado en GitHub Pages, que controla el proveedor incluso para recursos con hash. No se añadieron dependencias, Service Workers, preconnect, analítica, cambios de contenido o rutas. Las únicas precargas nuevas son las dos declaraciones complementarias de LCP descritas arriba, con una sola activa por viewport.

Evidencias locales ignoradas por Git: `.audit/pagespeed-both/cls-before.json`, `cls-control.json`, `cls-after.json`, `priority.json`, `final.json` (48 combinaciones de miniaturas), `browser.json`, `interactions.json`, `flows.json`, `contracts.json`, `validate.log` y `build.log`. La versión continúa en **0.4.0**. Las comprobaciones públicas y una nueva medición PSI quedan para una publicación futura autorizada; no se confunden con los resultados del despliegue anterior.

## Ajuste anterior de PageSpeed Insights móvil — 0.4.0 (antecedente)

**13.12.2026 · Validada localmente, sin commit, push ni despliegue de esta optimización.** Referencia aportada por el propietario: PageSpeed Insights móvil con rendimiento **99/100** y accesibilidad, buenas prácticas y SEO **100/100**, más una observación de **5,1 KiB de CSS bloqueante**. No se recibió un informe exportado ni se ejecutó una nueva medición PSI: esas puntuaciones no se atribuyen a esta compilación. La versión permanece en 0.4.0 y el despliegue público anterior se describe debajo.

### Cambios limitados a las miniaturas de Inicio

- Se midió la caja real de Riquísimo y Tuperno en Chrome: 320,81 px a viewport de 390 px; 342,81 px a 412; 546,03 px a 640; 188,47 px a 641; 148,44 px a 861; 205,48 px a 1024 y 283,88 px a 1920. El `sizes` anterior utilizaba 285 px para todo el escritorio y no descontaba correctamente márgenes, bordes y columnas en otros anchos.
- `ProjectCard.astro` calcula `sizes` por los mismos saltos de 600/640/860 px y por el límite del marco de Classic Slate. Las expresiones en `rem` conservan la relación con el texto ampliado. Si cambian los márgenes o la cuadrícula, será necesario volver a medir esta declaración.
- Se añadieron variantes intermedias WebP únicamente para Riquísimo y Tuperno, manteniendo **quality 85**, proporciones, dimensiones HTML y originales. Riquísimo ofrece 160/240/320/400/480/560/640/720/800/960/1120/1280/1664/1920 px; Tuperno usa la misma escala hasta 1280 y termina en su ancho original de 1632 px. No se generan ampliaciones artificiales. La miniatura de Retro Terminal conserva sus variantes y `sizes` anteriores.
- Inicio pasa una opción explícita a su tarjeta de Riquísimo: solo esa imagen lleva `loading="eager"` y `fetchpriority="high"`. Las otras dos miniaturas continúan lazy; la vista de diseño no recibe prioridad alta. No se alteraron las galerías, sus imágenes secundarias, carruseles, diálogos, contenido ni rutas. La prioridad se aplica a la imagen identificada como LCP por el propietario; no se inventa una mejora temporal de LCP a partir de esta inspección.

### Selección y transferencia medidas antes/después

Se probaron **48 combinaciones** en contextos nuevos, tanto antes como después: viewports de 320, 390, 412, 600, 640, 641, 768, 860, 861, 1024, 1248 y 1920 px, con DPR 1 / 1,75 / 2 / 3. Se registraron `currentSrc`, ancho real, ancho físico del WebP y tamaño del archivo solicitado para las dos imágenes. Los tamaños no proceden de estimaciones de PSI.

| Viewport / DPR | Variante Riquísimo antes → después | Bytes Riquísimo antes → después | Variante Tuperno antes → después | Bytes Tuperno antes → después |
| --- | --- | --- | --- | --- |
| 390 / 1 | 480 → 400 px | 21.570 → 15.840 | 480 → 400 px | 13.544 → 10.322 |
| 412 / 1,75 | 720 → 640 px | 41.434 → 33.242 | 720 → 640 px | 23.848 → 20.498 |
| 390 / 2 | 720 → 720 px | 41.434 → 41.434 | 720 → 720 px | 23.848 → 23.848 |
| 861 / 2 | 720 → 320 px | 41.434 → 11.150 | 720 → 320 px | 23.848 → 7.600 |
| 1024 / 2 | 720 → 480 px | 41.434 → 21.570 | 720 → 480 px | 23.848 → 13.544 |
| 1920 / 2 | 720 → 640 px | 41.434 → 33.242 | 720 → 640 px | 23.848 → 20.498 |
| 640 / 3 | 1200 → 1664 px | 86.250 → 139.818 | 1200 → 1632 px | 50.320 → 74.558 |

A 412 px / DPR 1,75 se ahorran **8 KiB en Riquísimo** y **3,27 KiB en Tuperno**, aproximadamente 19,8 % y 14,0 % de esas descargas. No hay ahorro en todas las combinaciones: a 600/640 px con DPR 3 se solicita una imagen mayor para cubrir los píxeles físicos que antes excedían el máximo de 1200 px. A 640 / DPR 3, Tuperno llega al límite de su original de 1632 px frente a unos 1638 px físicos de la caja; se conserva toda la resolución disponible, sin inventar detalle mediante ampliación. Los anchos CSS anteriores y posteriores se mantuvieron iguales y se comprobó resolución suficiente hasta el límite de cada original.

### CSS y caché: revisión sin cambios de política

Las dos hojas externas iniciales conservan exactamente los mismos nombres versionados y tamaños: **9.794 y 4.959 bytes sin comprimir**. Se consultó la respuesta pública con gzip: **2.616 y 1.174 bytes de cuerpo** (3.790 bytes, aproximadamente 3,70 KiB, sin cabeceras). Esta medida tiene un alcance distinto a los 5,1 KiB señalados en PSI y no representa una reducción producida por esta tarea. El CSS está minificado y contiene la presentación inicial, responsive y estados del panel; no se demostró una mejora que justifique dividirlo, duplicarlo en HTML o diferirlo arriesgando contenido sin estilo. **No se modificaron reglas CSS ni el orden o carácter bloqueante de las hojas.**

GitHub Pages devolvió **`Cache-Control: max-age=600`**, es decir, **TTL de 10 minutos**, también para los CSS con nombre versionado. Esa política la controla el alojamiento: el repositorio no puede prometer caché larga/inmutable mediante una configuración propia de cabeceras. Los hashes cambian la URL al cambiar el recurso, pero no amplían su TTL. No se añadieron Service Workers, preconnect, preloads manuales ni servicios externos para eludir esta limitación.

### Verificaciones de esta compilación

- `npm run validate`: **39 archivos, cero errores, warnings e hints**, build correcto. `npm run build`: ejecución adicional correcta.
- **155 archivos** de la compilación respondieron 200 en preview bajo `/portfolio/`; se comprobaron los `srcset`, las imágenes ampliadas, HTML y CSS sin rutas fuera del prefijo, canonical, Open Graph, sitemap con cinco URLs y robots. Las cuatro rutas inexistentes de control conservaron su 404 propia.
- **65 combinaciones responsive** en las cinco páginas, incluidas veinte con texto al 200 %, sin desbordamientos. Los 76 destinos internos y sus anclas siguen correctos.
- **16 análisis Axe nuevos** sin infracciones detectadas: diez sobre las cinco páginas y seis en estados de panel/visores. Se mantienen los resultados incompletos y los límites de accesibilidad ya documentados; no se declara conformidad completa.
- **15 pruebas funcionales** del panel, preferencias, visores y movimiento reducido sin fallos; **219 paradas de teclado** y **18 condiciones de los carruseles** correctas con reloj controlado. No se cambiaron los scripts de esas funcionalidades.
- La inspección de los seis HTML generados encontró una sola imagen con prioridad alta, en Inicio y con eager. Las otras miniaturas permanecen lazy. No se detectaron errores de consola o respuestas HTTP fallidas en los recorridos; algunos cambios rápidos de navegación cancelaron solicitudes de imágenes/favicon del arnés, cuyos recursos respondieron correctamente en la comprobación individual.
- Los SHA-256 de `src/assets/projects/riquisimo/portada.webp` y `src/assets/projects/tuperno/pract1.png` permanecen idénticos a los del inicio de la tarea. No se modificaron licencias, originales, dependencias o versiones.

Evidencias locales, ignoradas por Git: `.audit/pagespeed/before.json`, `after.json`, `comparison.json`, `originals.json`, `css-before.json`, `browser.json`, `interactions.json`, `flows.json`, `contracts.json`, `validate.log` y `build.log`. No se atribuyen los resultados locales al sitio público, que aún sirve la versión anterior a este ajuste. La nueva puntuación PSI deberá comprobarse después de una publicación futura autorizada.

## Publicación verificada: 0.4.0 — Production Ready

**13.12.2026 · PUBLICADO Y VERIFICADO, con observaciones conocidas.** URL: [https://lucianovillanuevar.github.io/portfolio/](https://lucianovillanuevar.github.io/portfolio/). La versión de `package.json` y del lockfile permanece en **0.4.0**. Esta sección registra resultados públicos reales y prevalece sobre las etapas locales e históricas que siguen.

### Git, revisión y despliegue

- Rama inicial: `feature/project-case-studies`, sobre `8437086`. Se revisaron `git status`, diff, archivos nuevos, remoto y commits anteriores; se actualizó la información remota con `git fetch`. `origin/main` estaba en `fd907b6`, antecesor del trabajo local.
- Se creó [`230cfab`](https://github.com/lucianoVillanuevaR/portfolio/commit/230cfabf94abad3a390aba1a965e1f6b38399699), `feat(portfolio): prepare 0.4.0 production release for GitHub Pages`, que incorpora la versión preparada y las funcionalidades previamente revisadas. `main` se actualizó mediante **fast-forward** desde la rama de trabajo, conservando `fd907b6`, `9e17e45` y `8437086`. El push a `origin/main` fue normal: no se reescribió historial ni se utilizó force push.
- Se revisaron 90 archivos candidatos (aproximadamente 4.89 MB), los dos commits locales anteriores y los archivos staged. El escaneo por patrones no encontró claves privadas, tokens reconocibles ni literales de credenciales; no detectó archivos temporales o de entorno entre los candidatos. Las 19 capturas autorizadas no contenían entradas EXIF. La revisión anterior de su contenido visual sigue aplicando. No se publicaron `.audit/`, `dist/`, `node_modules/`, `.astro/`, logs ni `.env` como código del repositorio. El artefacto de Pages contiene exclusivamente `dist/`.
- Se repitieron `npm run validate` (39 archivos, cero errores, warnings e hints) y `npm run build`, ambos correctos antes del push. El lockfile conserva exactamente las mismas entradas de dependencias; solo cambió la versión raíz de la aplicación.
- [GitHub Actions #1, ejecución 49136329422](https://github.com/lucianoVillanuevaR/portfolio/actions/runs/49136329422): **completed / success**. Jobs `build` y `deploy`: **success**, incluidas instalación con `npm ci`, Node de `.nvmrc`, validación/build, carga del artefacto, configuración y publicación en Pages. Pages ya estaba configurado con Actions; no se cambiaron ajustes de la cuenta ni repositorios externos.
- Tras comprobar producción se prepara un segundo commit documental Conventional Commits. Su push vuelve a activar el mismo workflow. Este informe identifica el commit funcional y la ejecución inicial que sustentan las pruebas; el estado de ejecuciones posteriores se puede consultar en [Actions](https://github.com/lucianoVillanuevaR/portfolio/actions).

### Verificación sobre la URL pública

La comprobación se realizó después de que Actions confirmara el despliegue, usando Chrome 159/Playwright local y solicitudes HTTPS al dominio real, sin sustituirlo por preview ni interceptar respuestas. Evidencias locales ignoradas por Git: `.audit/deployment/`, con las pruebas públicas en `public/` dentro de ese directorio. Las pruebas automatizadas no se presentan como una sesión humana con lector de pantalla.

| Comprobación real | Resultado |
| --- | --- |
| `/portfolio/` | 200, canonical y `og:url` correctos |
| `/portfolio/sobre-mi/` | 200, canonical y `og:url` correctos |
| `/portfolio/proyectos/riquisimo/` | 200, canonical y `og:url` correctos |
| `/portfolio/proyectos/ferreteria-tuperno/` | 200, canonical y `og:url` correctos |
| `/portfolio/proyectos/retro-terminal/` | 200, canonical y `og:url` correctos |
| Archivos públicos | **137 respuestas 200**, con bytes idénticos al build local: HTML, JS, CSS, imágenes, favicon, textura, licencia, robots y sitemap. La marca `.nojekyll`, incluida en el artefacto, no se intenta servir como recurso público. |
| Recursos y prefijo | HTML, `srcset`, imágenes de ampliación, CSS y navegación sin URLs locales fuera de `/portfolio/`. Tipos MIME de HTML, JS, CSS, PNG, SVG, WebP, XML y texto verificados. Cache observada: `max-age=600`, gestionada por Pages. |
| Enlaces y anclas | **76 destinos internos** comprobados, con 200 y anclas existentes; **38 enlaces externos** consultados sin autenticación, todos con 200. |
| SEO | Canonical absoluto por cada ruta, Open Graph con PNG existente autorizado y dimensiones/alt; sitemap XML con las cinco URLs públicas, sin 404 o páginas opcionales no publicadas. Robots contiene la referencia absoluta al sitemap. |
| 404 reales | Cuatro rutas inexistentes devuelven **HTTP 404** y contenido Classic Slate propio, incluida una ruta profunda, la vista de diseño y una sección no publicada. `404.html` tiene `noindex, follow` y no tiene canonical. |
| Responsive | 45 combinaciones de las cinco páginas entre 320 y 1920 px y 20 comprobaciones con texto al 200 %, sin desbordamiento horizontal. |
| Axe | **18 análisis sin infracciones detectadas**: cinco páginas a dos anchos, seis estados del panel/visores y 404 a dos anchos. Se conservan los resultados incompletos conocidos. |
| Teclado y accesibilidad | 219 paradas de teclado; salto al contenido con foco; panel con Enter, Tab/Mayús+Tab, Escape y restauración; controles y foco visibles; persistencia, restablecimiento y almacenamiento bloqueado/corrupto correctos. Visores de los tres proyectos correctos. |
| Carruseles | 18 condiciones de avance, pausa y reanudación con reloj controlado en Riquísimo y Retro Terminal; movimiento reducido y navegación manual correctos. Un control adicional con reloj real confirmó el avance de Punto de venta a Modo fácil tras 10.5 s. |
| Consola y carga | Sin errores JavaScript o de consola ni respuestas HTTP fallidas en los recorridos de las cinco páginas. Un favicon se abortó al cambiar rápidamente de navegación en el arnés; su comprobación individual respondió 200 y coincidió con el archivo local. La barra de desarrollo de Astro está ausente. |

Evidencias: `security.json`, `validate.log`, `build.log`, `actions-release-runs.json`, `actions-release-jobs.json`, `npm-audit.json` y, bajo `public/`, `browser.json`, `contracts.json`, `interactions.json`, `flows.json`, `extras.json`, `realtime.json`, `external.json` y capturas. La igualdad byte a byte coteja la salida remota con los archivos de `dist/` sin incorporarlos a Git.

### Observaciones y pendientes después de publicar

- **Media — dependencias:** la nueva consulta de `npm audit --json` mantiene cuatro paquetes moderados, cero altos y cero críticos; código de salida 1 esperado por los avisos conocidos. No se ejecutaron correcciones forzadas. Detalle en `DEPENDENCY_REVIEW.md`.
- **Media — alcance de accesibilidad:** falta revisión con lectores de pantalla, Firefox/Safari y móviles físicos; los resultados incompletos de Axe no se convierten en aprobaciones. No se declara conformidad completa WCAG 2.2 AA.
- **Baja — rendimiento y cabeceras:** queda pendiente Lighthouse y una evaluación completa de compresión, cabeceras y métricas de usuarios. Las mediciones locales históricas no se presentan como Core Web Vitals públicos. No se cambiaron las políticas de caché que controla Pages.
- **Baja — robots del host:** `https://lucianovillanuevar.github.io/robots.txt` respondió 404 durante la revisión. El archivo de `/portfolio/robots.txt` existe, pero no sustituye al de la raíz. Se puede enviar el sitemap en Search Console o referenciarlo desde el sitio raíz si su propietario lo administra; no se modificó otro repositorio.
- La ejecución adicional causada por el commit documental debe monitorizarse como cualquier push posterior a `main`. El código funcional y la versión no cambian con esa documentación.

No aparecieron conflictos ni fallos funcionales relevantes en la publicación inicial. La integración preserva el historial y se mantiene **0.4.0**. La publicación está completada; las observaciones anteriores son límites o seguimientos conocidos, no resultados inventados.

## Preparación local anterior: 0.4.0 — Production Ready

**13.12.2026 · LISTO CON OBSERVACIONES para la primera publicación en GitHub Pages.** Destino confirmado: `https://lucianovillanuevar.github.io/portfolio/`. La versión está preparada localmente; no se ejecutaron commit, push, merge, cambios de configuración remota ni despliegue. El informe de 0.3.0 que sigue se conserva como evidencia histórica; los resultados nuevos de este apartado prevalecen para 0.4.0.

### Correcciones y configuración

- Astro usa `site: 'https://lucianovillanuevar.github.io'`, `base: '/portfolio'` y `trailingSlash: 'always'`. El helper `withBase` compartido adapta navegación, fichas, breadcrumbs, enlaces de experiencia, datos de Sobre mí, recursos públicos, favicon, licencia, enlaces opcionales y vista de desarrollo, sin cambiar los datos editoriales. Los imports de imágenes y scripts los adapta Astro; la textura CSS se verificó como `/portfolio/textures/slate-grid.svg` en la salida de Vite.
- Canonical y `og:url` absolutos por página, sin query ni fragmento, con el dominio real; Open Graph incluye título, descripción, tipo, idioma, nombre del sitio, imagen PNG autorizada, URL segura, tipo, dimensiones y alt. Se reutiliza la portada de cada caso y Workspace de Retro Terminal como imagen general. Origen y permisos de los derivados registrados en `design/ASSETS.md`.
- Sitemap estático sin dependencias nuevas: usa proyectos y las mismas colecciones publicadas que las rutas; contiene exactamente las cinco páginas de contenido. No inventa fechas ni incluye 404, vista de desarrollo o secciones no publicadas. Robots referencia su URL absoluta.
- `404.astro` genera `dist/404.html`, con Classic Slate, navegación y recursos bajo la base, enlaces de recuperación, foco accesible, `noindex, follow` y sin canonical. Las rutas inexistentes no se convierten en respuestas 200 de la portada.
- Workflow local `.github/workflows/deploy.yml`: push a `main` o ejecución manual; Node de `.nvmrc`, `npm ci` y `npm run validate` antes de cargar `dist/`. El job de publicación depende del build, está restringido a `main` y usa Pages/OIDC en `github-pages`. Se verificó sintaxis YAML, dependencia entre jobs, comando de instalación, versión de Node y directorio del artefacto. La configuración sigue las guías oficiales de [Astro para Pages](https://docs.astro.build/en/guides/deploy/github/) y [workflows de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). No se ejecutó en GitHub.
- `package.json` y las dos versiones raíz de `package-lock.json` están en **0.4.0**. No se cambiaron versiones de dependencias. README, CHANGELOG, roadmap, arquitectura, sistema de diseño y registro de recursos reflejan la preparación de producción.

### Pruebas nuevas bajo `/portfolio/`

Se reutilizaron Chrome 159, Playwright local 1.66.0 y Axe 4.10.3, sin añadir paquetes. La compilación se sirvió desde `http://127.0.0.1:4323/portfolio/`. Evidencias y scripts: `.audit/production-ready/`, ignorado por Git y fuera del artefacto publicado.

| Prueba | Resultado nuevo | Evidencia local |
| --- | --- | --- |
| `npm ci` con Node 24.21.0 | Instalación reproducible correcta desde el lockfile | `npm-ci.log` |
| `npm run validate`, después de `npm ci` | 39 archivos revisados; cero errores, warnings e hints; build correcto | `validate.log` |
| `npm run build`, ejecución adicional | Seis páginas HTML, más sitemap y robots, generadas correctamente | `build.log` |
| Cinco rutas de contenido | 200 en inicio, Sobre mí y tres proyectos, siempre bajo `/portfolio/` | `browser.json` |
| Responsive | 45 combinaciones a 320–1920 px y 20 con texto al 200 %; sin desbordamiento | `browser.json` |
| Axe en las cinco rutas | 10 análisis a 320 y 1920 px; cero infracciones detectadas | `browser.json` |
| Panel y tres visores | 15 comprobaciones funcionales y seis análisis Axe; sin fallos ni infracciones detectadas | `interactions.json` |
| Teclado | 219 paradas en diez recorridos; foco visible, sin controles cubiertos en las cajas inspeccionadas | `flows.json` |
| Carruseles | 18 condiciones con reloj controlado en Riquísimo y Retro Terminal, todas correctas; avance, pausa por puntero/foco/visor/fuera de vista, control manual y reanudación | `flows.json` |
| Temporización real | Riquísimo avanzó de Punto de venta a Modo fácil tras esperar 10.5 s reales | `realtime.json` |
| Anclas y recursos del DOM | 76 destinos locales y sus anclas, sin fallos | `browser.json` |
| Contrato de publicación | 138 archivos servidos con 200; HTML, `srcset`, imágenes ampliadas y CSS sin rutas locales fuera de `/portfolio/`; canonical, Open Graph, cinco URLs XML y robots verificados | `contracts.json` |
| 404 | Sin desbordamientos a 320 y 1920 px; dos análisis Axe sin infracciones; salto con foco en contenido; aspecto inspeccionado | `extras.json`, `404-*.png` |
| Rutas inexistentes | Cuatro pruebas con estado 404 y página propia: dirección desconocida, dirección anidada, vista de diseño y sección no publicada | `contracts.json` |
| Navegación activa | Inicio, Sobre mí y Proyectos conservan `aria-current` correcto bajo la base; no hay peticiones fuera del prefijo en este recorrido | `extras.json` |
| Seguridad de dependencias | Cuatro alertas moderadas; ninguna alta ni crítica. `npm audit` sale con código 1 | `npm-audit.json` |

No se detectaron errores de JavaScript ni respuestas HTTP fallidas durante los recorridos de las cinco páginas. Hubo un aborto de petición del favicon entre navegaciones consecutivas del arnés; el favicon y los demás archivos responden 200 al verificarlos individualmente. La barra de desarrollo no está en la salida. Se conservaron las pruebas de Escape, foco contenido y restaurado, persistencia/restablecimiento, almacenamiento bloqueado o corrupto, movimiento reducido y fallback sin JavaScript.

Los 18 análisis Axe nuevos incluyen cinco páginas a dos anchos, seis estados de panel/visores y 404 a dos anchos. Persisten los `incomplete` del diálogo cerrado y del contraste SVG/figuras descritos en la revisión histórica; cero infracciones no equivale a conformidad completa. Las simulaciones de pestaña oculta usan eventos/estado controlado, no una sesión real prolongada en segundo plano.

### Pendientes vigentes por gravedad

| ID | Gravedad | Estado actual |
| --- | --- | --- |
| P01 | Media | Continúan cuatro paquetes moderados de la cadena Astro/SVGO/css-what. `npm ci` y auditoría repetidos, sin actualizaciones forzadas. Ver `DEPENDENCY_REVIEW.md`. |
| P02 | Media, anterior | **Resuelto localmente**: dominio confirmado, `site`, base, canonical, URL social y sitemap implementados y comprobados. Su disponibilidad pública se verificará tras desplegar. |
| P03 | Media | **Pendiente remoto**: seleccionar GitHub Actions como fuente de Pages y revisar protecciones de `main`/`github-pages`; primera ejecución del workflow, HTTPS, cabeceras, caché, compresión, rutas y 404 reales. Nada se cambió en la cuenta. |
| P04 | Media | Sigue pendiente la revisión con lector de pantalla, otros navegadores y móviles físicos antes de afirmar conformidad WCAG completa. No se instaló Lighthouse ni se inventan puntuaciones o métricas de campo nuevas. |
| P05 | Baja, anterior | **Resuelto localmente**: imágenes sociales PNG derivadas de capturas existentes autorizadas, con metadatos verificados. |
| P06 | Baja | La mejora opcional de reservar espacio inicial para la barra conserva el análisis histórico. No se rediseñó su comportamiento ni se repitieron métricas de rendimiento sin necesidad. |
| P07 | Baja | Robots se publica en `/portfolio/robots.txt`, pero no es el robots autoritativo del host. Los rastreadores lo buscan en `/robots.txt`; registrar el sitemap allí requiere administrar el sitio raíz de la cuenta, o enviarlo en Search Console. No es un bloqueo de rastreo por sí mismo ni autoriza modificar otro repositorio. [Ubicación oficial de robots](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt). |

Astro preview con `trailingSlash: 'always'` puede devolver su 404 propia de validación de barras si se pide una ruta desconocida sin `/` final. La página personalizada se comprobó como archivo `404.html` y como fallback de rutas desconocidas con barra, incluidas rutas profundas. GitHub Pages servirá el archivo de error del artefacto según su plataforma; falta comprobarlo allí tras la primera publicación. Véase [404 en Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

**Veredicto vigente: LISTO CON OBSERVACIONES para publicar 0.4.0 cuando el propietario lo decida.** No hay bloqueos locales confirmados del subdirectorio ni se modifica la identidad o el contenido profesional. Los pendientes remotos no se presentan como pruebas ya aprobadas. Los comandos de publicación futura y la configuración necesaria están en README; esta preparación no realizó despliegue.

## Revisión histórica: 0.3.0, antes de configurar GitHub Pages

Fecha: **13.12.2026**. Versión del portafolio: **0.3.0**. Veredicto: **LISTO CON OBSERVACIONES**.

La compilación estática es funcional en el entorno local de producción. No se encontraron problemas críticos o altos confirmados en el alcance revisado. Quedan observaciones de dependencias, SEO dependiente del dominio y validación del alojamiento y de tecnologías de asistencia. No se acredita conformidad completa con WCAG 2.2 AA ni aprobación de Core Web Vitals en producción.

## Alcance y entorno

- Se conservaron Classic Slate, Astro, TypeScript estricto, CSS propio, datos profesionales y funcionalidades. No se instalaron dependencias ni se modificaron versiones, repositorios externos, commits, ramas o despliegues.
- El árbol de trabajo ya contenía cambios y archivos nuevos al comenzar. La auditoría evalúa ese estado más las correcciones enumeradas aquí; no atribuye todos los cambios existentes a esta revisión.
- Node **24.21.0**, coincidente con `.nvmrc`; npm **11.19.0**; Astro **7.4.14**; TypeScript **6.0.3**; `@astrojs/check` **0.9.12**.
- Chrome **159.0.8154.58**, Playwright **1.66.0** precargado en la caché local y Axe **4.10.3**, reutilizado desde `/tmp/portfolio-axe.min.js`. No se añadieron estas herramientas al proyecto.
- Se sirvió `dist/` con `npm run preview -- --host 127.0.0.1 --port 4322`. Se usó 4322 para distinguir producción del servidor de desarrollo de 4321.
- Los JSON, scripts, logs y capturas de esta ejecución están en `.audit/final/`, ignorado por Git y fuera de `dist/`. El presente documento conserva los resultados esenciales sin depender de esos archivos temporales. Las pruebas históricas no se contabilizaron como evidencia nueva.

## Hallazgos clasificados por gravedad

| ID | Gravedad | Estado | Hallazgo y acción |
| --- | --- | --- | --- |
| A01 | Media | Corregido | El enlace de experiencia apuntaba a `#participacion`, inexistente tras agrupar el caso. `ExperienceSummary.astro` apunta ahora a `#resumen`; se comprobó destino y respuesta HTTP. |
| A02 | Media | Corregido | El enlace de salto desplazaba la vista, pero el foco no quedaba en `main`. Se añadió `tabindex="-1"` a los destinos `contenido` de las páginas y la vista de desarrollo. Las cinco rutas públicas reciben ahora el foco al activar el salto con teclado. |
| A03 | Media | Corregido | Los encabezados de Sobre mí no recibían foco al activar los enlaces del índice. `SectionHeading.astro` añade `tabindex="-1"` cuando tiene ID. Se verificaron los seis destinos del índice. No se añaden paradas a Tab. |
| A04 | Baja | Corregido | Faltaban metadatos Open Graph básicos y `robots.txt`. El layout comparte título y descripción individuales con `og:title` y `og:description`; declara tipo `website` e idioma `es_CL`. `public/robots.txt` permite rastreo sin inventar un dominio o sitemap. |
| A05 | Baja | Corregido | `src/components/ui/Badge.astro` no tenía referencias en páginas, componentes ni vista de desarrollo. Se eliminó. No se encontraron imports sin uso en la revisión estática de los restantes componentes. |
| A06 | Baja | Corregido | Discordancia «Separé … y ofrece recorridos» en Riquísimo: se corrigió a «Separé … y ofrecí recorridos», sin cambiar el contenido técnico. |
| A07 | Baja | Corregido | README sin procedimiento de despliegue estático. Se añadieron instrucciones para publicar únicamente `dist/`, HTTPS, caché, errores 404, cabeceras, dominio y comprobaciones posteriores. |
| P01 | Media | Pendiente | `npm audit` informa cuatro paquetes afectados de severidad moderada en la cadena Astro → SVGO → css-select/css-what. Requiere seguimiento de una actualización compatible; no se aplicaron downgrades, overrides ni `audit fix --force`. |
| P02 | Media | Requiere decisión | No hay dominio de producción confirmado. Faltan `site`, canonical, `og:url` y sitemap con origen real. Confirmar dominio y alojamiento, implementar esos elementos y agregar la referencia al sitemap en robots. El SEO básico funciona sin ellos, pero la preparación SEO no está completa. |
| P03 | Media | Pendiente de entorno | HTTPS, cabeceras, compresión, caché, redirecciones, 404 del proveedor y rendimiento de red reales no pueden aprobarse en un preview local. Verificarlos al elegir el alojamiento y antes de abrir la publicación. |
| P04 | Media | Limitación de validación | Falta revisión con lectores de pantalla y navegadores/móviles reales distintos de Chrome. Axe deja comprobaciones incompletas que se revisaron parcialmente por DOM, contraste y capturas. No hay evidencia para declarar conformidad WCAG completa. |
| P05 | Baja | Requiere decisión | Open Graph no incluye imagen: elegir un recurso y documentar su permiso antes de incorporarlo. No se inventó una imagen, una URL pública ni información profesional. |
| P06 | Baja | Mejora opcional | La aparición inicial de la barra de accesibilidad produce un desplazamiento de diseño medido localmente de aproximadamente 0.041–0.062. Está por debajo de 0.1 en estas muestras; considerar reservar su espacio inicial solo si mediciones posteriores justifican cambiar ese comportamiento. |

## Arquitectura, código y mantenibilidad

La organización separa rutas, layout HTML, componentes, estilos y datos tipados. `BaseLayout`, cabecera, navegación, pie, fichas, enlaces profesionales y componentes de casos se reutilizan. `profile.ts` centraliza los datos personales; `projects.ts` concentra proyectos, evidencias y diagramas. Los filtros compartidos de capturas y tecnologías evitan duplicar esas reglas. Las páginas opcionales exigen publicación y contenido real.

No se encontraron frameworks de interfaz añadidos, dependencias directas sin función o imports innecesarios en el alcance revisado. Astro se usa para construir; `@astrojs/check` y TypeScript respaldan la validación. `tsconfig.json` extiende la configuración estricta de Astro. Los tres scripts funcionales se concentran en preferencias/panel, índice y galería; no hay hidratación de un framework.

Se conserva la composición repetida del marco en las rutas: es pequeña y explícita, y no justifica una refactorización de arquitectura en esta auditoría. `projects.ts` es extenso por sus datos editoriales; dividirlo sería una decisión futura de mantenimiento. Los archivos opcionales y la vista de desarrollo tienen un propósito documentado, por lo que no se trataron como obsoletos.

## Diseño, responsive y navegación

Las cinco rutas se probaron a **320, 375, 420, 600, 768, 860, 1024, 1366 y 1920 px**, con altura de 900 px: **45 combinaciones sin desbordamiento horizontal del documento**. Se añadieron **20 comprobaciones con texto al 200 %** a 320, 768, 1366 y 1920 px, también sin desbordamiento. La inspección visual de capturas de cada página a 320 y 1920 px conserva paleta, bordes rectangulares, jerarquía y espaciado Classic Slate.

La navegación usa dos columnas o una columna en el ancho menor. El índice móvil está en un `details`; el índice de escritorio se oculta en móvil. Las barras laterales pasan al flujo cuando no caben en altura: Riquísimo permanece en flujo a 1366×900 y puede usar sticky a 1920×900; Sobre mí y los casos más cortos usan sticky cuando caben. Los diagramas presentan relaciones equivalentes en HTML en contenedores estrechos.

El control de accesibilidad conserva su posición exterior a 1920 px y cambia a barra superior cuando falta margen. Se verificaron expansión hacia la derecha manteniendo la coordenada izquierda, contracción tras retirar el puntero, expansión por foco y adaptación al texto al 200 %. El foco o el diálogo abierto conservan la expansión deliberadamente. El icono local sigue midiendo 24 px y usa `currentColor`; el botón mide 44×44 px a escala original.

## Accesibilidad y flujos críticos

### Automatización con Axe

Se ejecutó Axe sobre las cinco páginas a 320 y 1920 px, con etiquetas `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa`: **10 análisis, sin infracciones detectadas**. Se añadieron **6 análisis sin infracciones**: panel de accesibilidad abierto en escritorio, panel con alto contraste y texto al 200 %, panel a 320 px con texto al 200 %, y los tres visores de imágenes abiertos.

Los resultados `incomplete` se conservan en la evidencia; no equivalen a comprobaciones aprobadas:

- `aria-valid-attr-value`: Axe no resuelve el `aria-controls` del botón cuando el diálogo está cerrado. El DOM contiene exactamente un `#accessibility-panel`, y las pruebas de apertura/cierre verifican que ese es el diálogo controlado.
- `color-contrast`: algunos textos SVG, figuras superpuestas del carrusel y fondos del visor necesitan revisión adicional. Se inspeccionaron estilos y capturas y se calcularon los contrastes de los tokens usados. No se interpreta el resultado automático como una revisión de cada píxel de las capturas.

Contrastes calculados según luminancia relativa: texto principal sobre panel **11.56:1**, texto secundario sobre panel **6.65:1**, texto secundario sobre cabecera elevada **4.74:1**, enlace sobre panel **7.43:1** y texto blanco sobre selección activa **5.05:1**. Las imágenes decorativas tienen alt vacío; las capturas tienen alt descriptivo y dimensiones. Hay un `h1` y un `main` por página pública y no se encontraron IDs duplicados.

### Recorridos de teclado y comprobación guiada en navegador

Se revisaron capturas y estados del DOM al ejecutar secuencias explícitas de teclado y puntero en Chrome. Los recorridos están automatizados con Playwright; no se presentan como una sesión humana con tecnología de asistencia.

- **219 paradas de teclado** en diez recorridos de las cinco páginas a 320 y 1366 px: foco visible, dentro de la ventana y sin controles cubiertos en la comprobación del centro de su caja. Se verificó el salto al contenido con foco real en el destino.
- El panel abre con Enter, enfoca Cerrar, contiene Tab y Mayús+Tab, cierra con Escape, actualiza `aria-expanded` y devuelve el foco al botón exterior.
- Tamaño al 200 %, alto contraste, enlaces destacados y movimiento reducido persisten tras recargar. Restablecer elimina la clave guardada, devuelve los valores originales y sigue respetando movimiento reducido del sistema. El almacenamiento corrupto vuelve a valores seguros; el almacenamiento bloqueado permite aplicar opciones durante la visita e informa del fallo de guardado.
- Los tres visores abren desde Ampliar imagen, contienen el foco y lo devuelven al enlace al cerrar con Escape. Los indicadores, flechas, Inicio y Fin cambian las capturas y mantienen un único slide activo sin `inert`.
- En ambos carruseles múltiples se comprobaron **18 condiciones** de avance y pausa: intervalo de diez segundos, hover, foco, Pausar, Reproducir, fuera de pantalla, visor abierto y evento de pestaña oculta. Se usó reloj controlado; la pestaña oculta se simuló con `document.hidden` y `visibilitychange`, sin acreditar suspensión real del navegador en segundo plano.
- Una comprobación adicional con reloj real esperó 10.5 segundos en Riquísimo y observó el avance de «Punto de venta» a «Modo fácil», sin interacción durante el intervalo.
- Movimiento reducido desactiva rotación y transiciones. Retirarlo exige reactivar la reproducción expresamente. La navegación manual detiene autoplay. Los anuncios de los avances automáticos se desactivan en el contador mientras rota.
- Sin JavaScript permanece el contenido y los enlaces a las diez capturas de Riquísimo; los controles que dependen de scripts no se muestran.

La referencia normativa consultada para la pausa es [WCAG 2.2, criterio 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). Para objetivos de puntero se consultó [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html): el mínimo AA es 24 CSS px o las excepciones previstas, no 44 px para todos los enlaces. Esta revisión no cubre exhaustivamente todos los criterios A/AA.

## Rendimiento e imágenes

Las 19 capturas son locales. Astro genera **90 variantes WebP** con `srcset`; las imágenes publicadas tienen dimensiones y conservan proporción mediante `contain`. Las fichas usan carga diferida; la primera imagen de cada galería es eager y las restantes lazy. La versión ampliada se asigna al abrir el visor. No se agregaron imágenes, fuentes remotas ni servicios de terceros.

Se midieron diez cargas nuevas en Chrome, con contextos independientes, a 375 y 1366 px. Sin limitación artificial de red/CPU, se esperó `networkidle` y 1.2 s adicionales. Son observaciones de laboratorio local, no puntuaciones Lighthouse ni percentiles de usuarios:

| Ruta | LCP 375 px | LCP 1366 px | Recursos codificados 375 / 1366 px, sin HTML |
| --- | --- | --- | --- |
| `/` | 212 ms | 148 ms | 54,658 / 54,658 bytes |
| `/sobre-mi/` | 64 ms | 68 ms | 8,399 / 8,399 bytes |
| `/proyectos/riquisimo/` | 104 ms | 116 ms | 127,632 / 264,680 bytes |
| `/proyectos/ferreteria-tuperno/` | 84 ms | 120 ms | 27,010 / 41,826 bytes |
| `/proyectos/retro-terminal/` | 96 ms | 116 ms | 102,612 / 162,280 bytes |

El observador de desplazamientos registró una suma sin interacción reciente de **0.06243** en móvil y **0.04113** en escritorio; no es una medición de campo del CLS de toda una sesión. La barra inicialmente oculta explica el desplazamiento común observado. La cuadrícula del carrusel reserva la altura de sus pies para evitar saltos entre capturas.

Los módulos externos de accesibilidad suman aproximadamente **3.7 KB sin comprimir**; la galería añade unos **3.7 KB**, y el índice usa aproximadamente **1.1 KB** en línea en las páginas que lo necesitan. El CSS externo total de un caso es de unos **20.4 KB**, más estilos en línea. La cobertura inicial deja reglas sin ejecutar para diálogos, estados, otras resoluciones y contenido oculto; no se eliminaron como si fueran código muerto. No hay bibliotecas de interfaz descargadas por el visitante.

**Lighthouse no estaba instalado** entre las herramientas disponibles y no se añadieron dependencias para obtenerlo. No se publica una puntuación. Tampoco hay datos suficientes de INP ni mediciones de campo/CrUX para aprobar Core Web Vitals; repetir en el alojamiento real.

## SEO, rutas y recursos

Las cinco páginas tienen títulos y descripciones individuales, `lang="es"`, favicon SVG local, semántica de navegación y Open Graph básico. Los destinos internos corresponden al contenido existente. No hay enlaces vacíos de contacto, CV o certificaciones.

Se verificaron **76 destinos locales únicos** de enlaces y recursos del DOM, incluyendo sus anclas: todos respondieron 200 y las anclas existían después de A01. Se consultaron **38 enlaces externos únicos mediante HEAD sin autenticación**: todos respondieron 200 durante la auditoría. Los recursos principales de versión y tecnologías se contrastaron además en modo de solo lectura con GitHub. Un estado 200 no prueba por sí solo la veracidad editorial del archivo.

Se solicitaron los **132 archivos de `dist/`**: todos respondieron 200. Las cinco rutas públicas son:

| Ruta | HTTP | Astro dev toolbar | Errores JS/HTTP en la matriz |
| --- | --- | --- | --- |
| `/` | 200 | Ausente | Ninguno |
| `/sobre-mi/` | 200 | Ausente | Ninguno |
| `/proyectos/riquisimo/` | 200 | Ausente | Ninguno |
| `/proyectos/ferreteria-tuperno/` | 200 | Ausente | Ninguno |
| `/proyectos/retro-terminal/` | 200 | Ausente | Ninguno |

`/__design-system`, `/historial/`, `/entorno/`, `/acerca/`, una entrada no publicada de bitácora y una ruta inexistente devolvieron **404** en preview. La generación de secciones opcionales sigue condicionada a contenido y `published: true`. Canonical, sitemap, URL social e imagen social quedan delimitados en P02/P05.

## Seguridad, privacidad y contenido profesional

`npm audit --json` volvió a registrar **4 paquetes con alertas moderadas**, **0 altas** y **0 críticas**; su código de salida es 1, no un éxito de seguridad. Se reutiliza el análisis de exposición de [DEPENDENCY_REVIEW.md](DEPENDENCY_REVIEW.md): son dependencias de construcción ligadas a SVGO/css-what, no un servidor incluido en `dist/`. El sitio estático no acepta selectores ni SVG de visitantes. Esto reduce la exposición observada sin eliminar el aviso. [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) describe uno de los problemas y su corrección en css-what 8.1.0; los otros avisos de la misma cadena constan en el informe de npm y en la revisión de dependencias. La sugerencia automática implicaba bajar Astro a 5.15.9, por lo que no se aplicó.

Un escaneo por patrones de claves privadas, tokens GitHub, AWS, Google y asignaciones literales de contraseñas/secretos en fuentes y artefactos de texto no encontró coincidencias. No hay `.env` ni source maps en `dist/`. No es una auditoría forense del historial Git ni garantiza detectar cualquier secreto posible. Los enlaces externos publicados son HTTPS y no utilizan `target="_blank"`; no se añadió una apertura de ventanas que requiera cambiar `rel`.

Se inspeccionaron visualmente las **19 capturas**, en hojas de contacto y ampliando las pantallas de administración/pedidos. No se observaron contraseñas, tokens, claves, documentos de identidad o datos bancarios completos. Riquísimo muestra nombres de pila, correos de cuentas demo y montos; los textos de los casos y el registro de recursos los identifican como demostración. Tuperno contiene identidad y reclamos comerciales dentro de su captura; no se trasladan a resultados profesionales. Retro Terminal muestra usuario/rutas de demostración. La revisión visual no sustituye verificar con el propietario la procedencia de cada dato ni una revisión forense de las imágenes.

Las páginas no hacen peticiones externas al cargar en las diez muestras de rendimiento. No se encontraron analítica, fuentes remotas, formularios de captura de datos ni cookies del sitio. La única persistencia funcional observada es la preferencia de accesibilidad en `localStorage`, que Restablecer elimina. El alojamiento futuro puede añadir registros o servicios y necesitará su propia revisión.

Se revisó la coherencia entre inicio, experiencia y Sobre mí: se mantiene «egresado», Práctica Profesional I, autoría documentada y preparación de PL-300 sin presentarla como certificación obtenida. Las tecnologías se comparten desde los datos; no se añadieron métricas, experiencia o enlaces inferidos. Las repeticiones de nombre y resumen sirven a la portada y al caso y no justifican eliminar información contextual.

Se contrastaron de nuevo fuentes puntuales fijadas por commit: [VERSION de Retro Terminal](https://github.com/lucianoVillanuevaR/retro-terminal/blob/283b0da8975be658b426ab7b63bc29fac6c6ec66/VERSION), que sigue documentando `1.0.0-rc.1`; [manifiesto de Tuperno](https://github.com/lucianoVillanuevaR/tuperno-landing-page/blob/404da3e96d3698a9e52eb859e04a75582a314b95/landing-v1/package.json), con Astro/Tailwind; y [manifiesto de Riquísimo](https://github.com/lucianoVillanuevaR/gestion-pedidos-accesible/blob/b51a1974ff1cd65ece679c360a96aac8348b69fb/frontend/package.json), con React/TypeScript y pruebas declaradas. No se ejecutaron esas pruebas externas ni se auditó de nuevo la totalidad de su código. Los diagramas se cotejaron con los datos y referencias ya registrados en [PROJECT_CASE_STUDIES.md](PROJECT_CASE_STUDIES.md); las capturas y licencias, con [ASSETS.md](design/ASSETS.md). Los distintos commits de análisis y de capturas permanecen distinguidos.

## Pruebas ejecutadas y reproducción

| Comprobación | Resultado | Evidencia local |
| --- | --- | --- |
| `npm run validate` | Diagnósticos sin errores, warnings ni hints; build correcto | `.audit/final/validate.log` |
| `npm run build`, ejecución adicional | Generación estática correcta, cinco páginas | `.audit/final/build.log` |
| Matriz responsive, Axe, salto, enlaces y consola | 65 combinaciones; 10 análisis; sin fallos confirmados al finalizar | `browser.cjs`, `browser.json` |
| Panel, preferencias, visores, movimiento y fallback | 15 comprobaciones y 6 análisis Axe sin infracciones | `interactions.cjs`, `interactions.json` |
| Teclado y temporización de carruseles | 219 paradas; 18 condiciones con reloj controlado | `flows.cjs`, `flows.json` |
| Intervalo real de reproducción | Avance de Riquísimo tras esperar 10.5 segundos | `realtime.cjs`, `realtime.json` |
| DOM, IDs y resultados incompletos de Axe | Sin IDs duplicados; revisión de excepciones registrada | `structure.cjs`, `structure.json` |
| Rendimiento local, recursos y cobertura inicial | Diez cargas; sin recursos externos | `performance.cjs`, `performance.json` |
| Enlaces externos | 38 respuestas 200 sin autenticación | `external.py`, `external.json` |
| Todos los archivos y rutas excluidas | 132 respuestas 200; seis 404 esperados | `routes.json` |
| Dependencias y patrones de secretos | Cuatro moderadas; sin patrones de secretos detectados | `npm-audit.json`, `security.json` |

Para repetir las comprobaciones del proyecto: `nvm use`, `npm run validate`, `npm run build` y `npm run preview -- --host 127.0.0.1 --port 4322`. Los scripts locales de navegador requieren el Playwright precargado y el archivo Axe indicados arriba; no forman una suite portable instalada en el repositorio. Las capturas `home-*`, `sobre-mi-*`, nombres de proyecto y `accessibility-*` registran la revisión visual. Las primeras ejecuciones de los scripts se ajustaron para esperar los eventos asíncronos de cierre/media y para controlar foco/reloj correctamente; no se confundieron fallos del arnés con defectos del sitio.

## Límites y decisión final

La revisión cubre el estado local y Chrome, con viewports simulados, capturas inspeccionadas y secuencias de teclado/puntero automatizadas. No cubre una sesión humana con lector de pantalla, Safari/Firefox, móviles físicos, el historial completo de secretos, una nueva auditoría integral de los repositorios fuente ni un alojamiento de producción. Las métricas no representan usuarios reales. Los avisos incompletos de Axe y los pendientes no se convierten en resultados aprobados.

**LISTO CON OBSERVACIONES** para preparar su publicación estática. No se identificó un fallo funcional bloqueante en las rutas auditadas. Antes de completar la configuración pública, resolver P02/P03 con el dominio y proveedor reales; mantener el seguimiento P01 y ampliar la validación P04 antes de afirmar conformidad de accesibilidad. No se realizó publicación, commit, push ni merge.
