# 0.3.0 — Project Case Studies

## Diagnóstico y alcance

La base 0.2.0 tenía una ruta estática por proyecto, resumen y stack; `details` y `screenshots` eran opcionales y no tenían contenido. La portada utiliza un componente independiente, que conserva su presentación compacta. La fase añade profundidad editorial y evidencia técnica sin cambiar identidad, datos personales o dependencias.

## Fuentes verificadas

Consulta en modo de solo lectura mediante el conector de GitHub. Se fijaron los siguientes commits de `main` para que las afirmaciones no dependan de futuros cambios. La fecha de esta revisión del portafolio es 12.12.2026; los SHA identifican el contenido efectivamente recibido del servicio, sin atribuirles una fecha de publicación.

| Proyecto | Revisión | Documentación, implementación y dependencias inspeccionadas |
| --- | --- | --- |
| Riquísimo | [b51a197](https://github.com/lucianoVillanuevaR/gestion-pedidos-accesible/tree/b51a1974ff1cd65ece679c360a96aac8348b69fb) | README, ACCESSIBILITY, manifiestos de frontend/backend, esquema Prisma, controlador de pedidos, servicio de escritura, hook de diálogos, contexto de accesibilidad, E2E de accesibilidad y auditoría de datos demo. |
| Tuperno | [404da3e](https://github.com/lucianoVillanuevaR/tuperno-landing-page/tree/404da3e96d3698a9e52eb859e04a75582a314b95) | README, package.json de landing-v1, página principal, ContactForm, ProductCarousel y configuración de testimonios. |
| Retro Terminal | [283b0da](https://github.com/lucianoVillanuevaR/retro-terminal/tree/283b0da8975be658b426ab7b63bc29fac6c6ec66) | README, VERSION, política de releases, integridad del estado, módulos, publicación atómica, gestores de paquetes y workflow de pruebas. |

Las evidencias públicas se enlazan desde cada caso al archivo y commit correspondiente. Las explicaciones de arquitectura y justificación describen el papel observable de cada tecnología, sin atribuir motivaciones históricas al autor. La autoría individual de Riquísimo y Retro Terminal y el carácter de tesis de Riquísimo fueron confirmados por el propietario en esta sesión. La autoría y contexto de práctica de Tuperno también constan en su README.

No se ejecutaron suites, instaladores ni seeds de los proyectos de referencia. La presencia de pruebas no se comunica como una nueva ejecución satisfactoria. No se modificó ninguno de esos repositorios.

## Criterios editoriales

- Los 120 pedidos y nueve turnos de Riquísimo son datos simulados documentados, sin interpretación comercial. No se publican credenciales, datos de usuarios ni imágenes del catálogo.
- El formulario de Tuperno abre WhatsApp; no prueba entrega del mensaje, almacenamiento de solicitudes ni conversiones. No se reproducen nombres, reseñas, teléfonos o afirmaciones comerciales de terceros.
- Retro Terminal sigue siendo un candidato `1.0.0-rc.1` en la revisión recibida. No se promete compatibilidad gráfica universal ni se trasladan mediciones de un equipo como garantías.
- Las capacidades de accesibilidad se describen con sus límites. No se afirma conformidad WCAG completa.
- Las secciones requieren `published: true` y contenido. El índice usa exactamente las secciones visibles y aparece desde cuatro destinos. Las capturas requieren además origen/permiso documentados, alt, descripción y dimensiones.

## Pendientes del propietario

- Capturas auténticas revisadas para eliminar datos sensibles, con origen y permiso de uso de cada recurso; Tuperno no declara una licencia de repositorio en los metadatos consultados. No se copió material gráfico de ningún proyecto.
- Aprendizajes personales concretos de cada proyecto. El modelo los admite, pero no se redactaron como vivencias inferidas.
- Evidencia adicional si se desea comunicar adopción real, validación con personas, resultados comerciales o tareas de práctica distintas de la landing. Nada de ello bloquea la lectura del caso técnico disponible.
- Revisión manual con lector de pantalla antes de una declaración más amplia de accesibilidad.

La validación de esta implementación se registra en `docs/PHASE_CLOSURE.md`.

## Confirmaciones e iteración UX

El propietario confirmó la condición de egresado y la denominación completa de carrera e institución, así como la identificación de Tuperno como Práctica Profesional I y Retro Terminal como proyecto personal individual. El perfil actualizado vive en `profile.ts`.

Para ampliar Tuperno se revisó también `landing-v1/README.md` y se comprobó e inspeccionó el wireframe `bosquejos/Wireframe/wireframe-v1.png` y del prototipo `bosquejos/Prototipos/Prototipo final Tuperno.pdf` en el mismo commit fijado. Se revisó visualmente el wireframe y la primera página del PDF. Se enlazan como evidencia de diseño de interfaz y documentación técnica, sin copiar sus gráficos. No se hallaron documentos de levantamiento de procesos o modelos de datos en el árbol revisado; esas responsabilidades no se publican.


## Refinamiento editorial y de navegación — 13.12.2026

La vista actual sustituye la secuencia de diez secciones por seis grupos y evidencia visual condicional. La documentación secundaria permanece accesible mediante `details` nativos; las referencias siguen enlazadas a los commits originales. Los aprendizajes personales continúan sin publicarse porque no existen testimonios confirmados; el título de resultados se adapta a la presencia de esos datos.

Se verificaron nuevamente, en modo de solo lectura, los siguientes archivos de los commits fijados arriba:

- Riquísimo: `frontend/src/App.tsx` y `frontend/src/routes/AppRoutes.tsx` (interfaz y roles); `docker-compose.yml` y `frontend/nginx.conf` (servicios y rutas `/api` y `/media`); `backend/src/services/productImageService.ts` (escritura y eliminación en MinIO, y referencia persistida mediante Prisma). Se conservan las evidencias del modelo y los servicios de pedidos.
- Retro Terminal: `config/fish/config.fish` (interacción, carga XDG e inicialización de Starship); `config/fish/functions/retro-theme.fish` (delegación a Python y recarga del tema); `scripts/preferences.py` y `scripts/modules.py` (preferencias y activación explícita); `scripts/snapshot.py` y `docs/state-integrity.md` (snapshot y recuperación del estado). No se ejecutaron los instaladores ni las suites de esos proyectos.

Los conectores de los diagramas representan solicitudes y operaciones, no una cronología de instalación ni garantías de disponibilidad. Nginx sirve el cliente React y expone los dos proxies. La API gestiona imágenes en MinIO y persiste registros mediante Prisma/PostgreSQL. Fish delega comandos a herramientas locales, los módulos son opcionales y la recuperación se limita al estado gestionado.

El informe de implementación y pruebas se conserva en `docs/CASE_STUDY_REFINEMENT.md`.


## Capturas incorporadas — 13.12.2026

Tras la confirmación y autorización explícita del propietario se publican las diez capturas locales de Riquísimo y la única imagen proporcionada de Tuperno. Retro Terminal reutiliza ocho PNG auténticos del commit `f4de33faa8f00d58cd325710df70afa7eebe62ea`: cuatro paletas, Control Center, Settings, selector de temas y Workspace. Son copias locales de solo lectura, con procedencia y licencia registradas en `docs/design/ASSETS.md`. El commit de las imágenes no reemplaza el commit histórico del análisis técnico. No se atribuyen nuevos resultados a la salida visible de sus terminales.

Las capturas se sitúan después del resumen y antes del contexto. Solo las galerías con varias imágenes tienen navegación; todas permiten ampliar la captura con un diálogo nativo. La primera imagen publicada se reutiliza como portada del proyecto mediante Astro Image.

## Competencias revisadas para la portada — 13.12.2026

Se incorporan HTML y CSS a «Desarrollo frontend», y JavaScript y SQL a «Lenguajes», a partir del código de los proyectos. Permanecen como tecnologías de apoyo para mantener compactas las etiquetas principales de cada ficha. No se atribuyen niveles de dominio, certificaciones ni experiencia adicional.

- Tuperno: [`ContactForm.astro`](https://github.com/lucianoVillanuevaR/tuperno-landing-page/blob/404da3e96d3698a9e52eb859e04a75582a314b95/landing-v1/src/components/ContactForm.astro) contiene estructura HTML, CSS propio y scripts de navegador que manipulan el DOM y validan el formulario. El script incluye anotaciones TypeScript y se ejecuta como JavaScript en el navegador. Las tres tecnologías se añaden a `supportingTechnologies` de Tuperno.
- Riquísimo: [`adminDashboard.controller.ts`](https://github.com/lucianoVillanuevaR/gestion-pedidos-accesible/blob/b51a1974ff1cd65ece679c360a96aac8348b69fb/backend/src/controllers/adminDashboard.controller.ts) usa SQL parametrizado con `Prisma.sql` y `$queryRaw`: agregaciones, uniones, filtros, agrupación y ordenación. La [migración de historial](https://github.com/lucianoVillanuevaR/gestion-pedidos-accesible/blob/b51a1974ff1cd65ece679c360a96aac8348b69fb/backend/prisma/migrations/20260720000000_pedido_historial/migration.sql) define tabla, índices y claves foráneas. SQL se añade a sus tecnologías de apoyo.

La portada de Retro Terminal utiliza ahora la captura existente de Workspace con cuatro paneles. Su selección mediante `cover: true` no altera el orden de la galería del caso y conserva la procedencia y licencia ya registradas.
