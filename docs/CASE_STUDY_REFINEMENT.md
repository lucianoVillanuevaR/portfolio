# Refinamiento de Project Case Studies — 0.3.0

Implementación local del 13.12.2026 para Riquísimo, Ferretería Tuperno y Retro Terminal.

## Diagnóstico y resultado

Las páginas tenían diez secciones consecutivas, referencias intercaladas, un índice en el cuerpo y una barra lateral que terminaba pronto. La composición repetía títulos, párrafos y divisores. Los esquemas de arquitectura enumeraban capas sin mostrar conexiones.

La nueva lectura tiene seis grupos principales: resumen y participación, contexto y problema, solución y funcionalidades, arquitectura, tecnologías y decisiones técnicas, y resultados. Los aprendizajes se agregan al último grupo únicamente cuando existen datos publicados y confirmados. La evidencia visual constituye un séptimo grupo condicional.

Se conserva el contenido técnico: componentes de arquitectura, tecnologías de implementación y fuentes quedan disponibles en desplegables nativos. Las funcionalidades utilizan una cuadrícula adaptable; las decisiones, entradas con borde lateral; los resultados, un panel de evidencia. Los párrafos tienen un máximo de 68ch y los diagramas aprovechan el ancho de la columna. Los divisores se reservan para los grupos principales.

## Implementación

- `src/pages/proyectos/[slug].astro`: composición de los grupos a partir de los datos existentes, filtro de publicación y navegación derivada de las secciones visibles. Mantiene la cabecera, navegación, footer y módulos existentes.
- `src/components/case-study/CaseStudySection.astro`: variantes visuales y documentación secundaria; separa las referencias del discurso principal.
- `src/components/case-study/CaseStudyNav.astro`: índice lateral en escritorio, versión móvil dentro de un desplegable y sección activa con `aria-current="location"`. Actualiza el estado mediante un listener pasivo y `requestAnimationFrame`, sin dependencias. Al llegar al final de la página identifica el último grupo.
- La barra lateral usa sticky a 1rem cuando cabe completa en la ventana. Un `ResizeObserver` y el cambio de tamaño de ventana actualizan esa condición. Si no cabe, o la página está en móvil, permanece en el flujo normal: no hay una región de desplazamiento adicional ni controles inaccesibles por quedar fuera de la ventana. Sin JavaScript, la navegación y los desplegables conservan su comportamiento nativo.
- `src/components/case-study/ArchitectureDiagram.astro`: SVG en línea con flechas, acciones, título y descripción accesible. Con contenedores de hasta 540px muestra las mismas relaciones como origen → destino y acción en HTML, evitando reducir el texto del SVG hasta hacerlo ilegible.
- `src/content/projects.ts`: redacción profesional, relaciones tipadas, referencias a commits fijos y categorías de evidencia visual. Se mantiene la distinción entre pedidos simulados, suites disponibles y resultados comerciales. No se añadieron aprendizajes personales inferidos.
- `src/components/case-study/ProjectGallery.astro`: títulos para las trece categorías solicitadas, descripción, texto alternativo, dimensiones y carga diferida. La regla compartida de visibilidad exige publicación, contenido y procedencia/permiso. La galería y su ancla permanecen ausentes mientras no existan imágenes aptas.

## Relaciones verificadas

Riquísimo muestra usuarios de Caja, Cocina y Administración, React, Nginx, Express, Prisma, PostgreSQL y MinIO. Distingue `/api`, lectura por `/media`, gestión de imágenes desde el backend y acceso relacional mediante Prisma.

Retro Terminal muestra interacción, Fish/Starship, delegación a herramientas Bash/Python, módulos opcionales, carga y escritura de configuración XDG, y respaldos que recuperan preferencias gestionadas. La recuperación no se representa como restauración completa del sistema o del repositorio.

Las fuentes y archivos inspeccionados se registran en `docs/PROJECT_CASE_STUDIES.md`; el origen de los diagramas y las condiciones para publicar capturas están en `docs/design/ASSETS.md`. Las consultas fueron de solo lectura y no se ejecutaron instaladores ni suites de los repositorios de referencia.

## Validación

Se revisaron las tres páginas completas mediante capturas e inspección visual en Chrome, en escritorio y móvil. La comprobación de navegador se ejecutó también contra la salida estática servida con `astro preview`.

| Comprobación | Resultado |
| --- | --- |
| Tres páginas × anchos 1440, 1024, 390 y 320px, altura 900px | 12 combinaciones sin desbordamientos, incluso con todos los detalles abiertos |
| Jerarquía y anclas | Un h1 por página, seis h2 principales, sin IDs duplicados ni destinos internos ausentes |
| Teclado | Enlace de salto, acceso al índice, activación de anclas y apertura de desplegables con Enter correctos |
| Sección activa | Se actualiza al navegar y al llegar al final de la página |
| Sticky | Las tres barras permanecen a 16px del borde al desplazar en escritorio con altura suficiente |
| Ventana de 600px de alto | Sticky desactivado cuando la barra no cabe completa |
| Texto al 200%, ventana 720×450px | Sin desbordamiento horizontal en las tres páginas |
| Axe, reglas WCAG A/AA y WCAG 2.1 AA | Cero incidencias automáticas en las 12 combinaciones, con detalles abiertos |
| JavaScript | Sin errores de ejecución en las 12 combinaciones |
| 35 enlaces de evidencia y destino local comprobados por HTTP | Respuesta 200; los archivos de GitHub se comprobaron en su URL raw del mismo commit |
| `npm run validate` | Astro check: cero errores, advertencias o hints; build estático: cuatro páginas generadas |
| `git diff --check` | Sin errores de espacios en blanco |

Las comprobaciones automáticas y de teclado no sustituyen una evaluación con lector de pantalla. Las validaciones pendientes de los productos de referencia siguen descritas dentro de sus casos, sin convertirlas en resultados de esta implementación.

## Alcance conservado

No se modificaron la versión 0.3.0, manifiestos, dependencias, portada, cabecera, navegación global, footer, tokens ni recursos gráficos existentes durante esta tarea. Las herramientas de navegador y Axe se instalaron en `/tmp/portfolio-review`, fuera del proyecto. Se conservaron los cambios locales previos. No se generaron capturas ficticias ni se publicaron los archivos sin procedencia documentada. No se crearon commits ni se ejecutaron push, merge o despliegues.


## Integración posterior de capturas auténticas — 13.12.2026

El propietario confirmó y autorizó las capturas locales, por lo que la regla de publicación habilita ahora diez imágenes de Riquísimo y una de Tuperno. Se incorporan ocho imágenes estáticas de Retro Terminal desde el commit `f4de33faa8f00d58cd325710df70afa7eebe62ea`. Sus orígenes, autorización, licencia y hashes están registrados en `docs/design/ASSETS.md`; MIT se distribuye íntegra en `public/licenses/retro-terminal.txt`.

La galería aparece inmediatamente después del resumen y antes del contexto, y su destino ocupa la misma posición en el índice. La portada reutiliza la primera captura de cada proyecto; Riquísimo utiliza el punto de venta y Tuperno su única imagen proporcionada.

`ProjectGallery.astro` usa botones Anterior/Siguiente, contador e indicadores numéricos con estado accesible. Las flechas recorren capturas; Inicio/Fin seleccionan los extremos. No hay temporizadores, reproducción automática, animaciones ni llamadas de desplazamiento. Los indicadores se recorren con flechas y mantienen un único punto de entrada mediante Tab. Tuperno no genera controles ni contadores de carrusel.

La ampliación usa un diálogo nativo a tamaño de ventana. Permite cambiar de imagen, mantiene el foco dentro de sus controles y vuelve al enlace de ampliación al cerrar con Escape o Cerrar. El fondo queda inerte mientras está abierto. Sin JavaScript permanecen enlaces nativos a las imágenes, incluida una lista de todas las capturas en galerías múltiples.

Astro Image genera `srcset` y tamaños adaptables para portada y casos. `getImage` prepara derivados WebP a resolución original para la ampliación, que el navegador solicita al abrirla. La primera captura se carga de forma prioritaria respecto de sus compañeras (`eager`); todas las secundarias usan `lazy` y están ocultas hasta su selección. Se conservan dimensiones originales y se utiliza `contain`, sin recortar interfaces ni modificar originales.

La comprobación de navegador cubre tres proyectos × cuatro anchos (1440, 1024, 390 y 320px), ampliación a ventana completa, carga de las 19 imágenes, uso de teclado, selección directa, extremos y recorrido circular, ausencia de cambios al dejar la galería inactiva, restauración del foco, bloqueo y recuperación del desplazamiento del fondo, ausencia de navegación para una imagen y alternativa sin JavaScript. Axe no detectó incidencias en los estados normal y ampliado de esas 12 combinaciones. Las tres portadas tienen derivados de Astro y el punto de venta ocupa la primera ficha. Se verificó también la salida estática.

`npm run validate` finalizó con cero errores, advertencias o hints y cuatro páginas estáticas. No se añadieron dependencias al proyecto, no se cambió su versión y no se realizaron commits, push ni despliegues.


Una comprobación adicional en 640×360px y 320×568px detectó desbordamientos previos al ampliar únicamente el texto al 200%: la cabecera utilizaba una primera columna fija y algunos títulos no admitían cortar palabras largas. Se ajustaron los mínimos de las columnas de `SiteHeader.astro` y el salto de palabras en la identidad, los títulos de proyecto y la barra lateral. La distribución habitual, los recursos y los colores permanecen iguales. Se volvieron a comprobar las tres páginas en ambas ventanas, incluido el cierre por botón del visor y la ampliación de texto, sin desbordamiento horizontal. La navegación principal conserva su implementación existente.

## Rotación opcional en galerías múltiples — 13.12.2026

Por solicitud posterior, Riquísimo y Retro Terminal incorporan rotación automática en bucle cada diez segundos y fade de 250ms. Esta actualización sustituye el comportamiento exclusivamente manual descrito en la integración inicial. La galería de una sola captura de Tuperno conserva su comportamiento, sin temporizador, fade ni control de reproducción.

El componente separa la habilitación de autoplay de las pausas temporales por cursor, foco, visor, visibilidad de la captura y pestaña. Solo programa un `setTimeout` cuando todas las condiciones permiten rotar; al interrumpirse lo cancela y al reanudarse inicia diez segundos completos. Navegar con Anterior/Siguiente, indicadores, flechas, Inicio o Fin desactiva la reproducción hasta pulsar Reproducir. Pulsar ese control no omite las pausas por foco o cursor.

`prefers-reduced-motion` impide autoplay y elimina las transiciones en CSS. Se respeta desde la carga inicial y al cambiar durante la visita; retirar esa preferencia no reactiva automáticamente la reproducción. El control accesible explica el motivo de la desactivación. Los contadores dejan de anunciar los avances automáticos, y las figuras inactivas quedan fuera de la interacción y del árbol accesible con `inert` y `aria-hidden`.

Una cuadrícula superpone todas las figuras y reserva la altura del pie más alto sin medidas fijas en píxeles. El contador reserva el ancho de la numeración máxima y el control de reproducción mantiene su ancho entre estados. Las proporciones siguen conservándose mediante `contain`; la ampliación, Escape y la devolución del foco continúan disponibles.

Validación contra la salida estática con Chrome: ambas galerías múltiples en 1440, 390 y 320px; reloj controlado para comprobar diez segundos exactos, ciclo completo, todas las pausas, detención manual y reanudación, suspensión fuera de pantalla, movimiento reducido inicial y dinámico, teclado y ampliación. Cero errores de JavaScript e incidencias automáticas de Axe en las seis combinaciones. Tuperno también se verificó sin controles de autoplay. Se revisó adicionalmente el tamaño del componente al recorrer las diez escenas en 1440, 1024, 768, 641, 640, 390 y 320px. El fade real mostró una opacidad intermedia y una duración de 250ms; se comprobó un avance con reloj real después de diez segundos. `npm run validate`: cero errores, advertencias o hints y cuatro páginas estáticas.

No se añadieron dependencias, recursos gráficos ni cambios de versión. No se realizaron commits ni push.
