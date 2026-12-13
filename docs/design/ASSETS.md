# Recursos gráficos

## Open Graph — 0.4.0

Los metadatos sociales reutilizan las capturas ya autorizadas: `src/assets/projects/retro-terminal/workspace.png` para inicio, Sobre mí y 404; la portada publicada de cada proyecto para su caso (punto de venta de Riquísimo, landing de Tuperno y Workspace de Retro Terminal). No se añadieron ilustraciones ni archivos de terceros. `astro:assets` produce derivados PNG de hasta 1200 px de ancho, sin recorte, con dimensiones y texto alternativo en Open Graph. Conservan el origen, autoría, permiso y licencia registrados para cada captura en este documento, incluida MIT para Retro Terminal. Son imágenes sociales, no nuevos resultados o evidencia adicional de los proyectos.

## Estado de Classic Slate

La portada utiliza capturas auténticas de los proyectos, procesadas localmente con Astro. No incorpora ilustraciones generadas. Las fichas combinan captura, texto y enlaces; no se crean espacios de imagen cuando falta contenido publicado. El banner usa una ilustración SVG original; el nombre y subtítulo se mantienen en HTML. No se presenta una captura ficticia como si fuese el proyecto.

- `public/textures/slate-grid.svg`: patrón repetitivo de un píxel sobre mosaico de 8×8, creado en el proyecto para el fondo exterior; sin material externo.

## Pixel art en uso

- `public/art/programmer-desk-pixel.svg`: ilustración SVG original dibujada con rectángulos alineados a una cuadrícula de 160×72 y mostrada a 640×288. Representa dos monitores, teclado, ratón, taza y escritorio. Autoría: trabajo realizado en este proyecto; sin recurso externo, imagen generada ni licencia de terceros. Se utiliza en la cabecera pública.
- `public/icons/pixel/`: familia original de iconos SVG de 16×16 píxeles (`home`, `projects`, `experience`, `profile`, `code`, `book`, `terminal`, `link`), dibujados para este proyecto con colores de Classic Slate y pequeños acentos de `#8FAE8C` y `#B99B7E`. Autoría: trabajo realizado en el proyecto; sin material externo ni licencia de terceros. Se utiliza en la navegación, módulos laterales y favicon.

## Icono de accesibilidad

- SVG en línea local en `src/components/AccessibilityPanel.astro`, de 24×24 px: figura humana con brazos extendidos dentro de un círculo, trazos de 1.5 px y `currentColor`. Autoría y origen: dibujo original realizado en este proyecto. Sin material externo ni licencia de terceros aplicable; conserva las condiciones de uso del código del portafolio.

## Decisión histórica

La dirección Retro Editorial Graphite precedió a Classic Slate. Sus fuentes, iconos y textura se retiraron porque no tienen referencias en el sitio ni en la vista de diseño. Se conserva la descripción de esa dirección visual en la documentación del proyecto; no hay un archivo de imagen de referencia en esta rama ni en el historial de Git disponible.

## Capturas futuras

Para incorporar imágenes a las fichas, usar capturas auténticas de Riquísimo, Ferretería Tuperno y Retro Terminal. Registrar aquí origen, autoría y permiso de uso de cada archivo antes de incorporarlo. Proporcionar texto alternativo descriptivo para cada captura.


## Diagramas de los casos técnicos — 0.3.0

Los diagramas de Riquísimo y Retro Terminal se crean localmente con HTML y CSS en `src/components/case-study/ArchitectureDiagram.astro`, a partir de los datos tipados de proyectos. Son diagramas explicativos originales de relaciones, renderizados como SVG en línea con conectores dirigidos, etiquetas y pie de figura; no son capturas del producto. Autoría: trabajo realizado en este portafolio, sin archivos ni elementos gráficos de terceros y sin licencia de terceros aplicable. Las fuentes técnicas están registradas en `docs/PROJECT_CASE_STUDIES.md`. No se incorporaron capturas, logotipos, fotografías ni recursos de los repositorios de referencia.

La evolución UX de 0.3.0 conserva los mismos archivos gráficos. Los enlaces al wireframe y prototipo de Tuperno remiten al repositorio de origen; esos archivos no se copian, incrustan ni redistribuyen desde el portafolio.

Los banners decorativos del pie se retiraron junto con su componente, estilos y datos exclusivos. Se generaban con HTML/CSS y no tenían archivos gráficos asociados que eliminar. La ilustración de monitores, iconos y textura se conservan.


## Refinamiento de casos — 13.12.2026

Los diagramas se dibujan con coordenadas y relaciones tipadas en `src/content/projects.ts`; no usan imágenes generadas, bibliotecas ni recursos externos. Se ofrece la misma relación origen → destino y su acción en HTML cuando el contenedor es estrecho. La autoría y las condiciones de uso son las del esquema original del portafolio: trabajo local, sin material ni licencia de terceros aplicable.

Durante el refinamiento inicial, los archivos existentes en `src/assets/projects/riquisimo/` y `src/assets/projects/tuperno/` no se incorporaron a las páginas: su procedencia, autenticidad y permiso de uso individual aún no estaban registrados aquí. La autorización posterior y su incorporación se registran a continuación. No se han eliminado ni alterado. Para publicar una captura, registrar archivo, origen, autoría y permiso en este documento y completar `provenance`, texto alternativo, descripción, dimensiones y `published: true` en los datos. No se crean imágenes ni espacios de reserva.


## Integración de capturas auténticas — 13.12.2026

El propietario identificó expresamente los archivos de `src/assets/projects/` como capturas auténticas de sus proyectos y solicitó incorporarlos al portafolio. Esa instrucción autoriza su reproducción en este sitio. Se registra ese permiso específico, sin atribuir una licencia abierta a los archivos de Riquísimo o Tuperno ni cambiar las licencias de marcas o contenido representado dentro de sus interfaces. Los archivos originales se conservan sin editar, recortar ni regenerar.

### Archivos aportados por el propietario

Autoría/procedencia: capturas de los proyectos del propietario, aportadas en el espacio de trabajo. Permiso: uso en este portafolio autorizado expresamente en la conversación del 13.12.2026; no se declara licencia de redistribución general. Esta condición se aplica a todos los archivos de la tabla.

| Archivo bajo `src/assets/projects/` | Contenido inspeccionado y uso |
| --- | --- |
| `riquisimo/portada.webp` | Punto de venta; portada del proyecto en el inicio y primera captura del carrusel. El archivo original tiene contenido PNG pese a su extensión; Astro lo procesa y publica como WebP real. |
| `riquisimo/facil.png` | Selección de categorías en modo fácil. |
| `riquisimo/cocina.png` | Pedidos y estados de preparación en cocina. |
| `riquisimo/admin.png` | Resumen operativo de administración. |
| `riquisimo/invetario.png` | Stock, mínimos y filtros del inventario. Se conserva el nombre original. |
| `riquisimo/gestionProdcutos.png` | Catálogo agrupado por categorías. Se conserva el nombre original. |
| `riquisimo/editarProdudcto.png` | Diálogo de edición del producto. Se conserva el nombre original. |
| `riquisimo/pedidosActivos.png` | Seguimiento y gestión de pedidos activos. |
| `riquisimo/historial.png` | Historial y resumen de turnos cerrados. |
| `riquisimo/resumen.png` | Revisión y cierre del turno actual. |
| `tuperno/pract1.png` | Única imagen de Tuperno: portada del proyecto y evidencia visual en su caso, sin navegación de carrusel. |

Las cantidades, importes y nombres de las pantallas de Riquísimo se presentan como contenido del entorno de demostración. El reclamo comercial visible dentro de la captura de Tuperno pertenece a esa interfaz; no se convierte en una métrica confirmada del caso de estudio.

### Retro Terminal: capturas reutilizadas del repositorio

Origen: [retro-terminal, commit f4de33f](https://github.com/lucianoVillanuevaR/retro-terminal/tree/f4de33faa8f00d58cd325710df70afa7eebe62ea/assets/screenshots). Se descargaron únicamente las ocho capturas estáticas seleccionadas y el texto de licencia desde el archivo de fuentes de ese commit. Las imágenes locales son copias idénticas a sus originales. No se ejecutaron scripts, instaladores ni generadores del repositorio de referencia.

Licencia: [MIT del mismo commit](https://github.com/lucianoVillanuevaR/retro-terminal/blob/f4de33faa8f00d58cd325710df70afa7eebe62ea/LICENSE), Copyright (c) 2026 Retro Terminal contributors. El texto íntegro se distribuye en `public/licenses/retro-terminal.txt` y se enlaza desde la galería. Las escenas son capturas reales; su procedimiento y límites constan en [docs/screenshots.md](https://github.com/lucianoVillanuevaR/retro-terminal/blob/f4de33faa8f00d58cd325710df70afa7eebe62ea/docs/screenshots.md). Se eligieron las vistas técnicas estáticas del entorno y sus menús. No se incluyen los GIF ni se activa ninguna reproducción.

Todos los archivos de la tabla están bajo `src/assets/projects/retro-terminal/` y proceden del archivo del mismo nombre en `assets/screenshots/` del commit indicado. Autoría y licencia: Retro Terminal contributors, MIT.

| Archivo | Escena | SHA-256 del original local |
| --- | --- | --- |
| `terminal-dark.png` | Terminal y prompt con Dark; primera captura de la galería | `565d4cf88c7521ea0228dc98b9d870ff71069f05d7412d1c1132a41d55a49c47` |
| `control-center.png` | Centro de control | `f4630cd38c635d0f4a51d2bf544b6233866c7c952207d0034f590118edd3012a` |
| `settings.png` | Categorías de configuración | `de8249bca3940154be3d876f3e4178c530c683992d1051ea89a7fe80ca1a952c` |
| `theme-selector.png` | Selector de las cuatro paletas | `22e4dfe8e272be076d392bef08d31d8b7c455076ec12afe6fd1e744b7f8985ed` |
| `terminal-amber.png` | Terminal con Amber | `49256de619288571827d5acf8b6aae2ba6cd6cdc272694b960f6637029b9b6c1` |
| `terminal-forest.png` | Terminal con Forest | `5a6986601aca083c3aa03b7d1f52bb349d36a5d914fbcadfd278da40d9123265` |
| `terminal-midnight.png` | Terminal con Midnight | `77937d52c171b59c786da89ba584c1bbf2ae4d70f702eda4a45979e723f5a5bd` |
| `workspace.png` | Workspace de cuatro paneles sobre un proyecto temporal; portada actual de Retro Terminal | `defb0929c652b2c1cc57257c0871ca9eb1136e81d26db3fd5bdc0dc71e965142` |

Las nuevas capturas tienen un commit de origen propio; no reemplazan los commits de referencia del análisis técnico del caso. No se presenta su salida de pruebas como una ejecución nueva ni como validación universal de compatibilidad.

### Derivados publicados

`astro:assets` genera variantes WebP con tamaños adaptables y metadatos de dimensiones. La portada usa versiones pequeñas; la vista del caso utiliza `srcset`, y la ampliación carga un derivado a la resolución original únicamente al abrirse. Las imágenes secundarias usan `loading="lazy"` y permanecen ocultas hasta su selección. `object-fit: contain` conserva la captura completa dentro del marco. No se publican recortes ni composiciones de interfaces ficticias.
