# Evolución UX — 0.3.0 Project Case Studies

Revisión local: 12.12.2026, rama `feature/project-case-studies`. La versión permanece en 0.3.0. Los cambios locales de casos de estudio existentes al inicio se conservaron; `package.json` y `package-lock.json` coinciden byte a byte con la copia de inicio de esta iteración. No se ejecutaron commits, push, merge, despliegues ni escrituras en los repositorios de referencia.

## Diagnóstico y decisiones

| Problema observado | Cambio implementado |
| --- | --- |
| Perfil de estudiante desactualizado, incluida una copia en la vista de desarrollo. | Perfil confirmado de egresado de Ingeniería en Ejecución en Computación e Informática de la Universidad del Bío-Bío; la vista de desarrollo consume el mismo dato central. No se atribuye condición de titulado. |
| Cabecera alta y sello Linux oculto en móvil. | Cuadrícula más compacta; nombre dominante, descripción y tipo de sitio separados. Ilustración y Linux User visibles en todas las anchuras auditadas. Altura de escritorio observada: aproximadamente 131 px. |
| Fichas con huecos de imagen y sin acciones externas explícitas. | Composición solo de texto cuando no hay capturas auténticas, tipo de proyecto, resumen específico, tecnologías delimitadas y enlaces al caso y repositorio. Foco visible y contorno de ficha activa. |
| Tecnologías y metadatos demasiado pequeños. | Ajustes locales de escala, interlineado y espaciado; se mantiene la tipografía base y la paleta. Las etiquetas son texto, no controles. |
| Barra lateral con información y enlaces internos mezclados. | Paneles de intereses, tecnologías, enlaces profesionales, formación académica y ubicación general. GitHub activo; LinkedIn, CV y correo preparados sin destinos publicados. |
| Experiencia demasiado genérica. | Práctica Profesional I con frontend, diseño de interfaz, Git y documentación técnica, enlazada al caso de Tuperno. |
| Lectura extensa en los casos. | Párrafos de hasta 70ch, mayor jerarquía h2/h3, separación de entradas e índice adaptable. Se preservan las secciones y sus evidencias. |
| En la auditoría de teclado, el último enlace del menú móvil recibía foco parcialmente fuera del área visible. | Hasta 420 px se usa una cuadrícula de dos columnas; la ampliación tipográfica permite una sola columna. Se conserva el menú horizontal de escritorio y se resuelve sin JavaScript. |

Riquísimo se identifica como proyecto de título de desarrollo individual; Retro Terminal como proyecto personal individual y todavía candidato a lanzamiento; Tuperno como Práctica Profesional I. La paleta Classic Slate, textura, monitores pixel art, bordes rectangulares, columnas, paneles y banners del pie permanecen.

## Evidencia editorial

La condición académica y la presentación fueron proporcionadas por el propietario en esta sesión. El caso de Tuperno enlaza al wireframe, prototipo y README técnico del commit ya fijado. Se inspeccionaron el wireframe y la primera página del PDF, además de la documentación, para confirmar que son artefactos de diseño de interfaz. Los archivos binarios no se incorporan al sitio. El árbol revisado no aporta evidencia de levantamiento de procesos ni modelamiento de datos; no se publican esas tareas.

Fuentes de los tres casos y sus límites: `docs/PROJECT_CASE_STUDIES.md`.

## Archivos modificados en esta iteración

| Área | Archivos |
| --- | --- |
| Datos | `src/content/profile.ts`, `src/content/projects.ts`, `src/content/technologyGroups.ts` |
| Cabecera y navegación | `src/components/SiteHeader.astro`, `src/components/HeaderIdentityStamp.astro`, `src/components/PrimaryNav.astro` |
| Fichas y paneles | `src/components/ProjectCard.astro`, `src/components/SidebarPanel.astro`, `src/components/TechnologyGroups.astro`, `src/components/ui/SectionHeading.astro` |
| Componentes nuevos | `src/components/ProfessionalLinks.astro`, `src/components/ExperienceSummary.astro` |
| Casos de estudio | `src/components/case-study/CaseStudySection.astro`, `src/components/case-study/CaseStudyNav.astro`, `src/pages/proyectos/[slug].astro` |
| Portada y vista de desarrollo | `src/pages/index.astro`, `src/dev/DesignSystemPreview.astro` |
| Documentación actualizada | `README.md`, `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/PHASE_CLOSURE.md`, `docs/PROJECT_CASE_STUDIES.md`, `docs/design/ASSETS.md` |
| Informes nuevos | `docs/UX_REVIEW.md`, `docs/DEPENDENCY_REVIEW.md` |

Los cambios de versión de los manifiestos y los otros componentes de casos de estudio que aparecían en el estado inicial de Git pertenecen al trabajo local anterior de 0.3.0. Esta iteración no los descarta ni incrementa la versión. `global.css`, los tokens y los archivos gráficos no requieren modificaciones.

## Auditoría del resultado final

Entorno: Node 24.21.0, Astro 7.4.14, Chrome headless, Playwright y Axe como herramientas temporales fuera de las dependencias del portafolio. Servidor de compilación local en `http://127.0.0.1:4321`. Scripts, resultados JSON y capturas de revisión en `.audit/`, excluidos de Git. La auditoría se repitió tras corregir el menú móvil.

| Comprobación | Resultado |
| --- | --- |
| `npm run validate` | 34 archivos comprobados, cero errores, advertencias o sugerencias; cuatro rutas estáticas compiladas. |
| Responsive | Portada y tres casos a 320, 375, 768, 1024, 1366, 1920 y 2560 px: sin desbordamiento horizontal del documento. |
| Teclado | 121 paradas de foco recorridas entre las cuatro páginas a 320 px; todos los enlaces visibles al enfocarse y con contorno. Retroceso con Shift+Tab comprobado. |
| Salto e índice | Primer Tab muestra el salto al contenido; las 27 anclas de los casos se alcanzan con teclado y Enter lleva el foco al h2 correcto. |
| Axe | Ocho análisis, a 320 y 1366 px en cada página, sin infracciones detectadas con etiquetas WCAG 2 A/AA, 2.1 A/AA y 2.2 AA. |
| Semántica | Un h1 por página, `lang="es"`, sin saltos de nivel de encabezado; sin anclas vacías o enlaces de canales pendientes. |
| Ampliación | Tamaño raíz de fuente al 200 %, tres casos a 320 y 1366 px, sin desbordamiento. Es una prueba de ampliación tipográfica, no de todos los mecanismos de zoom. |
| Contraste | Principal/panel 11,56:1; secundario/panel 6,65:1; secundario/interior 7,65:1; enlace/panel 7,43:1; enlace/interior 8,56:1. |
| Enlaces y recursos | 91 referencias internas comprobadas, con destinos de anclas únicos. 30 destinos externos únicos verificados: 27 recursos textuales mediante GitHub y tres destinos de perfil/binarios por HTTP 200. |
| Consola | Sin errores de consola ni excepciones de página durante el recorrido de las cuatro páginas. |
| Consistencia | Cabecera, navegación, módulos, fuentes, foco y pie compartidos. Capturas completas a 320, 768 y 1366 px; inspección visual de portada y los tres casos. |
| Integridad local | `git diff --check` sin problemas; ninguna dependencia nueva ni modificación adicional de manifiestos. |

Estas comprobaciones no acreditan conformidad WCAG completa. Sigue pendiente una revisión manual con lector de pantalla y pruebas con usuarios.

## Rendimiento y peso

- 16 archivos de salida; 114.072 bytes en total sin compresión. La suma de gzip por archivo, calculada localmente, es 26.489 bytes; no implica que el hosting esté configurado para servirlos comprimidos.
- Cero archivos JavaScript y cero fuentes en la compilación. Las cuatro páginas no contienen etiquetas script.
- Cero solicitudes a terceros al cargar el sitio. Las fuentes técnicas y GitHub solo se consultan al activar los enlaces.
- En el recorrido observado: 14 solicitudes de documento/estilos/imágenes en portada y 11 por caso. El recurso gráfico mayor sigue siendo el SVG de los monitores: 5.136 bytes.
- El ancho máximo del marco se conserva en 76rem para evitar líneas excesivas en monitores grandes. Las futuras capturas tendrán dimensiones explícitas y carga diferida; su visibilidad se comparte entre ficha y galería mediante `getPublishedScreenshots`.

Son observaciones de la compilación y navegación local, no puntuaciones Lighthouse ni garantías sobre redes o dispositivos de terceros.

## Dependencias y pendientes

La revisión de las cuatro alertas moderadas, la cadena afectada y el motivo para esperar una actualización compatible se detallan en `docs/DEPENDENCY_REVIEW.md`. Las alertas siguen abiertas; no se aplicaron soluciones forzadas.

Pendientes de confirmación o aporte del propietario:

- URL de LinkedIn, archivo de CV y correo profesional; permanecen ocultos.
- Capturas auténticas con origen y permiso de uso, sin datos sensibles; las fichas actuales no las necesitan para mantener una composición completa.
- Aprendizajes personales concretos para publicarlos en los casos.
- Evidencia adicional antes de atribuir levantamiento de procesos, modelamiento de datos, fechas o resultados comerciales a la práctica.

La condición de titulado solo se incorporará cuando sea confirmada. La versión continúa en 0.3.0 y el trabajo queda exclusivamente local.

## Ajuste posterior solicitado: cabecera y pie

La revisión anterior documenta el estado previo a este ajuste. Por solicitud del propietario se retiraron «Personal Website» y los cuatro banners del pie, incluido su contenedor y espacio. Se conservaron «Est. 2026», «LINUX USER» y la identidad principal; el pie ahora contiene solo nombre y fecha. El componente `RetroBadge.astro`, sus estilos y sus datos exclusivos fueron eliminados después de revisar referencias. La documentación vigente del sistema de diseño, arquitectura y recursos refleja este cambio.

Validación posterior: 33 archivos sin diagnósticos, cuatro rutas estáticas y comprobación de las cuatro páginas en las siete resoluciones originales, sin desbordamientos ni errores de consola. Inspección visual de cabecera y pie a 320 y 1366 px. No se modificaron proyectos, dependencias ni versión. Los pesos de la sección anterior corresponden a la compilación anterior a la retirada de los banners.
