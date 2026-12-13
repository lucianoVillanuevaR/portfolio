import type { ImageMetadata } from 'astro';
import riqPos from '../assets/projects/riquisimo/portada.webp';
import riqEasy from '../assets/projects/riquisimo/facil.png';
import riqKitchen from '../assets/projects/riquisimo/cocina.png';
import riqAdmin from '../assets/projects/riquisimo/admin.png';
import riqInventory from '../assets/projects/riquisimo/invetario.png';
import riqCatalog from '../assets/projects/riquisimo/gestionProdcutos.png';
import riqEdit from '../assets/projects/riquisimo/editarProdudcto.png';
import riqOrders from '../assets/projects/riquisimo/pedidosActivos.png';
import riqHistory from '../assets/projects/riquisimo/historial.png';
import riqShift from '../assets/projects/riquisimo/resumen.png';
import tupernoLanding from '../assets/projects/tuperno/pract1.png';
import retroDark from '../assets/projects/retro-terminal/terminal-dark.png';
import retroAmber from '../assets/projects/retro-terminal/terminal-amber.png';
import retroForest from '../assets/projects/retro-terminal/terminal-forest.png';
import retroMidnight from '../assets/projects/retro-terminal/terminal-midnight.png';
import retroThemes from '../assets/projects/retro-terminal/theme-selector.png';
import retroControl from '../assets/projects/retro-terminal/control-center.png';
import retroSettings from '../assets/projects/retro-terminal/settings.png';
import retroWorkspace from '../assets/projects/retro-terminal/workspace.png';

export interface ProjectSource {
  label: string;
  href: `https://${string}`;
}

export interface CaseStudyEntry {
  title: string;
  body: string;
  evidence?: readonly ProjectSource[];
}

export interface ArchitectureDiagram {
  caption: string;
  width?: number;
  nodes: readonly { id: string; title: string; description: string; x: number; y: number }[];
  edges: readonly { from: string; to: string; label: string; path: string; x: number; y: number }[];
}

/** Las secciones vacías o no publicadas nunca generan contenido ni anclas. */
export interface CaseStudySection {
  published: boolean;
  paragraphs?: readonly string[];
  entries?: readonly CaseStudyEntry[];
  diagram?: ArchitectureDiagram;
}

export interface ProjectScreenshot {
  published: boolean;
  /** Portada preferida entre las capturas publicadas; no altera el orden de la galería. */
  cover?: boolean;
  /** Categoría de la evidencia auténtica; no genera espacios reservados. */
  kind?: 'pos' | 'easy-mode' | 'kitchen' | 'administration' | 'inventory' | 'wireframe' | 'prototype' | 'landing' | 'responsive' | 'terminal' | 'themes' | 'completion' | 'diagnostics';
  /** Procedencia y permiso registrados en docs/design/ASSETS.md. */
  provenance?: { origin: string; permission: string; credit?: string; licenseHref?: string };
  title: string;
  src: ImageMetadata;
  alt: string;
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  projectType: string;
  supportingTechnologies?: readonly string[];
  stack: readonly string[];
  status: string;
  repository: ProjectSource;
  caseStudy: {
    context: CaseStudySection;
    participation?: CaseStudySection;
    problem: CaseStudySection;
    solution: CaseStudySection;
    architecture: CaseStudySection;
    features: CaseStudySection;
    technologies: CaseStudySection;
    decisions: CaseStudySection;
    results: CaseStudySection;
    learnings?: CaseStudySection;
  };
  screenshots?: readonly ProjectScreenshot[];
}

const repository = (name: string): ProjectSource => ({
  label: 'Repositorio en GitHub',
  href: `https://github.com/lucianoVillanuevaR/${name}`,
});
const source = (repo: string, commit: string, path: string, label: string): ProjectSource => ({
  label,
  href: `https://github.com/lucianoVillanuevaR/${repo}/blob/${commit}/${path}`,
});
const riq = (path: string, label: string) => source('gestion-pedidos-accesible', 'b51a1974ff1cd65ece679c360a96aac8348b69fb', path, label);
const tup = (path: string, label: string) => source('tuperno-landing-page', '404da3e96d3698a9e52eb859e04a75582a314b95', path, label);
const retro = (path: string, label: string) => source('retro-terminal', '283b0da8975be658b426ab7b63bc29fac6c6ec66', path, label);

const localCapture = (
  src: ImageMetadata, title: string, alt: string, description: string, kind?: ProjectScreenshot['kind'],
): ProjectScreenshot => ({
  published: true, src, title, alt, description, kind,
  provenance: {
    origin: 'Captura original aportada por el propietario en src/assets/projects/',
    permission: 'Reproducción en este portafolio autorizada por el propietario; véase docs/design/ASSETS.md.',
  },
});
const retroScreenshotCommit = 'f4de33faa8f00d58cd325710df70afa7eebe62ea';
const retroCapture = (
  src: ImageMetadata, filename: string, title: string, alt: string, description: string, kind?: ProjectScreenshot['kind'],
): ProjectScreenshot => ({
  published: true, src, title, alt, description, kind,
  provenance: {
    origin: `https://github.com/lucianoVillanuevaR/retro-terminal/blob/${retroScreenshotCommit}/assets/screenshots/${filename}`,
    permission: 'MIT; texto íntegro en public/licenses/retro-terminal.txt.',
    credit: 'Retro Terminal contributors · MIT',
    licenseHref: '/licenses/retro-terminal.txt',
  },
});

export const projects: readonly Project[] = [
  {
    slug: 'riquisimo',
    name: 'Riquísimo',
    category: 'Gestión de pedidos',
    summary: 'Gestión de pedidos presenciales, preparación en cocina y stock básico, con modos normal y fácil.',
    projectType: 'Proyecto de título · Desarrollo individual',
    supportingTechnologies: ['Docker', 'Nginx', 'MinIO', 'SQL'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    status: 'Proyecto de título · demostración con pedidos simulados',
    repository: repository('gestion-pedidos-accesible'),
    screenshots: [
      localCapture(riqPos, 'Punto de venta', 'Punto de venta de Riquísimo con categorías, catálogo y un pedido en edición.', 'Selección de productos y revisión del pedido, sus personalizaciones y forma de pago en el mismo recorrido. Captura del entorno de demostración.', 'pos'),
      localCapture(riqEasy, 'Modo fácil', 'Primer paso del modo fácil: categorías con botones grandes y accesos a pedidos y preparación.', 'Selección guiada de categorías con controles amplios, opciones de ayuda y acceso directo a las tareas operativas.', 'easy-mode'),
      localCapture(riqKitchen, 'Vista de cocina', 'Tablero de cocina con cuatro pedidos pendientes y acciones para iniciar su preparación.', 'Organización de pedidos por estado, con detalle de productos, comentarios para cocina y acciones de preparación. Los pedidos son de demostración.', 'kitchen'),
      localCapture(riqAdmin, 'Administración', 'Panel de administración con filtros de período, tarjetas de resumen y gráfico de ventas.', 'Resumen operativo del período seleccionado y navegación hacia usuarios, catálogo, inventario y reportes. Los importes visibles pertenecen a la demostración.', 'administration'),
      localCapture(riqInventory, 'Inventario', 'Inventario de Riquísimo agrupado en bajo stock y disponible, con cantidades editables.', 'Consulta y ajuste del stock y del mínimo por producto, con búsqueda y filtros de disponibilidad.', 'inventory'),
      localCapture(riqCatalog, 'Gestión de productos', 'Catálogo organizado por categorías, con controles para añadir y editar productos.', 'Administración de productos, categorías, precios y visibilidad del catálogo desde una lista agrupada.'),
      localCapture(riqEdit, 'Edición de un producto', 'Diálogo de edición con imagen, precio, disponibilidad, categoría y componentes de stock.', 'Edición centralizada de los datos del producto, su imagen y los componentes que descuentan existencias.'),
      localCapture(riqOrders, 'Pedidos activos', 'Lista de pedidos pendientes con filtros de estado y acciones de consulta, cancelación y modificación.', 'Seguimiento de pedidos de demostración con sus productos, método de pago y acciones operativas.'),
      localCapture(riqHistory, 'Historial de turnos', 'Turno cerrado con resumen general, métodos de pago y productos vendidos.', 'Consulta de turnos cerrados con filtros por fecha, estado y método de pago. Las cantidades e importes mostrados son datos de demostración.'),
      localCapture(riqShift, 'Cierre de turno', 'Resumen del turno abierto con pedidos entregados, métodos de pago y productos vendidos.', 'Revisión de pedidos e importes antes de imprimir el resumen o cerrar el turno. La captura corresponde a una sesión de demostración.'),
    ],
    caseStudy: {
      context: { published: true, paragraphs: [
        'Riquísimo es mi tesis y proyecto de título: una aplicación web de gestión de pedidos presenciales para una pyme gastronómica, orientada a personas con baja alfabetización digital.',
        'El alcance técnico incluye venta, preparación, catálogo, stock básico y cierre de turno. La demostración permite recorrer estos procesos con pedidos ficticios; no constituye evidencia de ventas reales ni de adopción comercial.',
      ] },
      participation: { published: true, paragraphs: [
        'Realicé individualmente el desarrollo del proyecto, desde la interfaz y la API hasta la persistencia y la preparación del entorno de demostración.',
      ] },
      problem: { published: true, paragraphs: [
        'Necesitaba coordinar el registro de pedidos en caja, su preparación en cocina y el cierre del turno mediante una interfaz que también pueda utilizar una persona con poca experiencia digital.',
        'El dominio añade restricciones: los pedidos consumen existencias, pueden incluir variantes o componentes y cambian de estado. Una repetición del envío o una edición concurrente no debería duplicar operaciones ni sobrescribir cambios silenciosamente.',
      ] },
      solution: { published: true, paragraphs: [
        'Separé las tareas de Caja, Cocina y Administración y ofrecí recorridos normales y fáciles para las tareas operativas. El modo fácil adapta la presentación; la ayuda por voz y los sonidos son complementos de la información visual.',
        'Concentré en la API la validación de operaciones y las reglas de pedidos y stock. El despliegue con Docker Compose separa frontend, backend, base de datos y almacenamiento de imágenes, con un proceso explícito para preparar datos de demostración.',
      ] },
      architecture: { published: true, entries: [
        { title: 'Cliente por tareas', body: 'React y TypeScript organizan rutas, vistas y hooks. Los servicios del cliente concentran el acceso a la API; los diálogos disponen de un hook compartido para gestionar el foco.', evidence: [riq('frontend/src/hooks/useAccessibleDialog.ts', 'Gestión del foco en diálogos'), riq('frontend/package.json', 'Dependencias del cliente'), riq('frontend/src/routes/AppRoutes.tsx', 'Vistas y permisos por rol')] },
        { title: 'API y dominio', body: 'Express organiza rutas, controladores, validaciones y servicios. La escritura de pedidos recalcula importes a partir del catálogo y resuelve los componentes necesarios para consumir stock.', evidence: [riq('backend/src/services/pedidoWriteService.ts', 'Servicio de escritura de pedidos')] },
        { title: 'Persistencia e imágenes', body: 'Prisma modela los datos en PostgreSQL. MinIO almacena imágenes de productos; Nginx expone API e imágenes bajo el mismo origen mediante /api y /media.', evidence: [riq('backend/prisma/schema.prisma', 'Modelo de datos'), riq('docker-compose.yml', 'Servicios de Compose'), riq('frontend/nginx.conf', 'Rutas del proxy Nginx'), riq('backend/src/services/productImageService.ts', 'Gestión de imágenes')] },
      ], diagram: { caption: 'Nginx sirve el cliente y enruta las peticiones. La API escribe datos mediante Prisma y gestiona las imágenes en MinIO; /media permite leerlas desde el navegador.', width: 760, nodes: [
        { id: 'roles', title: 'Usuarios y roles', description: 'Caja · Cocina · Administración', x: 10, y: 10 },
        { id: 'react', title: 'Frontend React', description: 'Interfaz en el navegador', x: 10, y: 130 },
        { id: 'nginx', title: 'Nginx', description: 'Cliente estático y proxy', x: 260, y: 130 },
        { id: 'api', title: 'API Express', description: 'Validación y reglas del dominio', x: 510, y: 130 },
        { id: 'minio', title: 'MinIO', description: 'Imágenes de productos', x: 260, y: 365 },
        { id: 'prisma', title: 'Prisma', description: 'Acceso a datos', x: 510, y: 255 },
        { id: 'postgres', title: 'PostgreSQL', description: 'Pedidos · turnos · stock', x: 510, y: 365 },
      ], edges: [
        { from: 'roles', to: 'react', label: 'interactúan', path: 'M125 78 V130', x: 185, y: 108 },
        { from: 'react', to: 'nginx', label: 'HTTP · mismo origen', path: 'M240 164 H260', x: 340, y: 117 },
        { from: 'nginx', to: 'api', label: '/api', path: 'M490 164 H510', x: 505, y: 117 },
        { from: 'nginx', to: 'minio', label: '/media · lectura', path: 'M375 198 V365', x: 375, y: 300 },
        { from: 'api', to: 'prisma', label: 'consultas y escrituras', path: 'M625 198 V255', x: 625, y: 231 },
        { from: 'api', to: 'minio', label: 'gestiona imágenes', path: 'M560 198 V245 H430 V365', x: 475, y: 240 },
        { from: 'prisma', to: 'postgres', label: 'SQL', path: 'M625 323 V365', x: 625, y: 350 },
      ] } },
      features: { published: true, entries: [
        { title: 'Pedido y preparación', body: 'PDV con selección de productos, variantes y personalizaciones; seguimiento en cocina y gestión de estados del pedido.' },
        { title: 'Operación del local', body: 'Gestión de productos, categorías, inventario básico, usuarios y cierre de turno.' },
        { title: 'Accesibilidad configurable', body: 'Modo fácil, tamaño de texto y contraste ajustables, navegación por teclado y anuncios de estado. La voz depende del soporte del navegador y no sustituye un lector de pantalla.', evidence: [riq('ACCESSIBILITY.md', 'Capacidades y límites de accesibilidad')] },
        { title: 'Impresión interna', body: 'Tickets de cocina y cliente preparados para formato térmico de 80 mm. Son comprobantes internos: no boletas electrónicas ni integración con el SII.', evidence: [riq('README.md', 'Alcance de los tickets')] },
      ] },
      technologies: { published: true, entries: [
        { title: 'React + TypeScript + Vite', body: 'La interfaz requiere estado de pedidos, navegación por roles y recorridos alternativos. Los tipos describen sus contratos y Vite prepara el cliente para su distribución.', evidence: [riq('frontend/package.json', 'Dependencias frontend')] },
        { title: 'Node.js + Express', body: 'La API separa el acceso a datos y las reglas del dominio de la representación en el navegador.', evidence: [riq('backend/package.json', 'Dependencias backend')] },
        { title: 'Prisma + PostgreSQL', body: 'El modelo relacional representa pedidos, detalles, turnos e inventario; las transacciones agrupan escrituras que deben mantenerse consistentes.', evidence: [riq('backend/src/controllers/pedidos.controller.ts', 'Operaciones transaccionales')] },
        { title: 'MinIO + Docker Compose', body: 'Separan los archivos del catálogo de los registros relacionales y permiten describir servicios y entornos de demostración de forma explícita.', evidence: [riq('README.md', 'Infraestructura documentada')] },
      ] },
      decisions: { published: true, entries: [
        { title: 'Integridad antes de confirmar la venta', body: 'El servidor utiliza precios del catálogo para calcular totales. La creación emplea una clave de idempotencia y transacciones; la edición exige la versión esperada del pedido y rechaza conflictos con una respuesta 409. Esto aborda reenvíos y modificaciones concurrentes sin depender solo de la interfaz.', evidence: [riq('backend/src/controllers/pedidos.controller.ts', 'Idempotencia y concurrencia'), riq('backend/src/services/pedidoWriteService.ts', 'Importes y validación de edición')] },
        { title: 'Accesibilidad como comportamiento', body: 'El hook de diálogo mueve el foco al abrir, mantiene Tab dentro del diálogo, admite Escape y restaura el foco al cerrar. Se complementa con pruebas de componentes y recorridos de teclado; no se afirma conformidad WCAG completa.', evidence: [riq('frontend/src/hooks/useAccessibleDialog.ts', 'Implementación del diálogo'), riq('frontend/e2e/accessibility.spec.ts', 'Pruebas E2E de accesibilidad')] },
        { title: 'Demostración aislada', body: 'Los pedidos ficticios y usuarios de prueba se preparan explícitamente en un entorno separado. Los seeds de demostración no forman parte del arranque de producción.', evidence: [riq('docs/verification/demo-data-audit.md', 'Auditoría de datos demo')] },
      ] },
      results: { published: true, paragraphs: ['El resultado es un flujo de venta, preparación y cierre demostrable con datos ficticios. La evaluación manual con tecnologías de asistencia y personas representativas sigue pendiente.'], entries: [
        { title: 'Flujo demostrable con datos simulados', body: 'La demostración reúne 120 pedidos simulados en nueve turnos para recorrer Caja → Cocina → Caja. Son datos de prueba, no ventas ni indicadores comerciales.', evidence: [riq('docs/verification/demo-data-audit.md', 'Datos de la demostración')] },
        { title: 'Verificación automatizada disponible', body: 'Implementé pruebas de dominio, componentes y accesibilidad con Vitest, Playwright y Axe. Su presencia en el código no acredita una nueva ejecución durante la preparación de este caso.', evidence: [riq('ACCESSIBILITY.md', 'Verificación y revisión manual'), riq('frontend/e2e/accessibility.spec.ts', 'Recorridos automatizados')] },
      ] },
    },
  },
  {
    slug: 'ferreteria-tuperno',
    name: 'Ferretería Tuperno',
    category: 'Presencia digital',
    summary: 'Landing page comercial con presentación del negocio, publicaciones sociales y consultas por WhatsApp.',
    projectType: 'Práctica Profesional I',
    stack: ['Astro', 'Tailwind CSS', 'Git'],
    supportingTechnologies: ['JavaScript', 'HTML', 'CSS'],
    status: 'Práctica Profesional I · alcance académico y de portafolio',
    repository: repository('tuperno-landing-page'),
    screenshots: [
      localCapture(tupernoLanding, 'Landing page de Ferretería Tuperno', 'Portada de Tuperno con presentación comercial, botones de contacto y una publicación social.', 'Vista de escritorio de la landing: presentación del negocio, llamadas a la acción y contenido social integrado.', 'landing'),
    ],
    caseStudy: {
      context: { published: true, paragraphs: ['Landing page para Ferretería Tuperno desarrollada durante mi Práctica Profesional I. Su alcance es académico y de portafolio personal.'] },
      participation: { published: true, paragraphs: ['Me encargué del diseño de la interfaz y de su implementación en Astro durante mi Práctica Profesional I.'], entries: [
        { title: 'Diseño UX/UI y frontend', body: 'Trabajé la interfaz con un wireframe y prototipos, y la implementé mediante componentes Astro.', evidence: [tup('bosquejos/Wireframe/wireframe-v1.png', 'Wireframe de interfaz'), tup('bosquejos/Prototipos/Prototipo%20final%20Tuperno.pdf', 'Prototipo de interfaz (PDF)')] },
        { title: 'Control de versiones y documentación', body: 'Mantuve el trabajo en Git y documenté la estructura, los componentes, la configuración y los comandos de desarrollo y compilación.', evidence: [tup('README.md', 'Contexto y control de versiones'), tup('landing-v1/README.md', 'Documentación técnica de la landing')] },
      ] },
      problem: { published: true, paragraphs: ['Presentar la empresa y sus servicios en una página que reúna información comercial y vías de contacto. El recorrido conduce desde la presentación del negocio hacia una consulta directa.'] },
      solution: { published: true, paragraphs: ['Construí una página Astro con presentación, características, contenido social, contacto y cierre con llamadas a la acción. El formulario prepara una consulta y la abre en WhatsApp.'] },
      architecture: { published: true, entries: [
        { title: 'Composición con Astro', body: 'La ruta principal combina Layout, Hero, ProductCarousel, Features, ContactForm, Testimonials y CTAFooter. Los datos de contacto y testimonios se separan en archivos de configuración.', evidence: [tup('landing-v1/src/pages/index.astro', 'Composición de la página')] },
        { title: 'Interacciones en el navegador', body: 'El formulario valida campos y construye un enlace wa.me. El carrusel incorpora publicaciones de Instagram y Facebook mediante recursos externos; su disponibilidad depende de esos servicios.', evidence: [tup('landing-v1/src/components/ContactForm.astro', 'Formulario a WhatsApp'), tup('landing-v1/src/components/ProductCarousel.astro', 'Integraciones sociales')] },
      ] },
      features: { published: true, entries: [
        { title: 'Presentación y contacto', body: 'Secciones comerciales y llamadas a la acción organizadas en componentes Astro.' },
        { title: 'Consulta por WhatsApp', body: 'Validación de nombre, correo y teléfono opcional; preparación del mensaje con los datos ingresados. Abrir la ventana de WhatsApp no acredita el envío de una consulta.' },
        { title: 'Publicaciones sociales', body: 'Carrusel con controles para alternar publicaciones incrustadas de Instagram y Facebook.' },
      ] },
      technologies: { published: true, entries: [
        { title: 'Astro 5', body: 'Organiza el contenido de la landing en componentes y un layout compartido, sin dependencia declarada de un framework de interfaz.', evidence: [tup('landing-v1/package.json', 'Dependencias de la landing')] },
        { title: 'Tailwind CSS 4 + scripts de navegador', body: 'Tailwind define el estilo de este proyecto de referencia. Los scripts implementan la validación del formulario y el carrusel sobre el DOM.', evidence: [tup('landing-v1/package.json', 'Dependencias'), tup('landing-v1/src/components/ContactForm.astro', 'Interacción del formulario')] },
      ] },
      decisions: { published: true, entries: [
        { title: 'Contacto delegado a WhatsApp', body: 'El formulario evita un servicio propio de recepción: construye una URL con el mensaje y abre una ventana. La validación es de cliente; no hay evidencia en este flujo de almacenamiento de solicitudes ni de entrega confirmada.', evidence: [tup('landing-v1/src/components/ContactForm.astro', 'Flujo de contacto')] },
        { title: 'Contenido social externo', body: 'Las incrustaciones muestran publicaciones mediante scripts e iframe de terceros. Esa elección implica dependencia de red y de las plataformas; no equivale a un catálogo propio administrable.', evidence: [tup('landing-v1/src/components/ProductCarousel.astro', 'Carrusel y recursos externos')] },
      ] },
      results: { published: true, entries: [
        { title: 'Landing implementada', body: 'Completé una landing con presentación comercial, contenido social y preparación de consultas por WhatsApp. No dispongo de analítica que permita atribuirle visitas, conversiones o ventas.', evidence: [tup('README.md', 'Alcance y autoría'), tup('landing-v1/src/pages/index.astro', 'Página implementada')] },
      ] },
    },
  },
  {
    slug: 'retro-terminal',
    name: 'Retro Terminal',
    category: 'Configuración de terminal',
    summary: 'Entorno modular para Linux con Fish, Starship, temas y herramientas de configuración y recuperación.',
    projectType: 'Proyecto personal · Desarrollo individual',
    stack: ['Fish', 'Starship', 'Shell', 'Python', 'Git'],
    status: '1.0.0-rc.1 · candidato a lanzamiento, todavía sin versión estable',
    repository: repository('retro-terminal'),
    screenshots: [
      retroCapture(retroDark, 'terminal-dark.png', 'Terminal · Retro Dark', 'Terminal con tema Dark, información del entorno y prompt Fish y Starship de dos líneas.', 'Salida de retro-info y navegación en una sesión de demostración con tema Dark y emulador Kitty.', 'terminal'),
      retroCapture(retroControl, 'control-center.png', 'Control Center', 'Menú de ocho categorías para Workspace, proyectos, búsqueda, apariencia, módulos, sistema y respaldos.', 'Centro de control en tema Forest, con selección mediante flechas y accesos a configuración, diagnóstico y recuperación.', 'diagnostics'),
      retroCapture(retroSettings, 'settings.png', 'Retro Settings', 'Menú de ajustes con siete categorías de apariencia, prompt, experiencia e integración.', 'Configuración organizada por categorías: apariencia, prompt, terminales, productividad, sistema y respaldos.', 'diagnostics'),
      retroCapture(retroThemes, 'theme-selector.png', 'Selector de temas', 'Selector con las cuatro paletas Dark, Amber, Forest y Midnight; Forest figura como activa.', 'Selección de las cuatro paletas oficiales desde el menú de temas.', 'themes'),
      retroCapture(retroAmber, 'terminal-amber.png', 'Terminal · Retro Amber', 'Información del entorno y prompt de dos líneas con la paleta Amber.', 'La misma sesión de demostración con tonos ámbar, para comparar la presentación del entorno.', 'themes'),
      retroCapture(retroForest, 'terminal-forest.png', 'Terminal · Retro Forest', 'Información del entorno y prompt de dos líneas con la paleta Forest.', 'Vista del tema Forest aplicada al texto y al prompt de la terminal de demostración.', 'themes'),
      retroCapture(retroMidnight, 'terminal-midnight.png', 'Terminal · Retro Midnight', 'Información del entorno y prompt de dos líneas con la paleta Midnight.', 'Vista de la paleta Midnight en la misma configuración de terminal.', 'themes'),
      { ...retroCapture(retroWorkspace, 'workspace.png', 'Workspace de cuatro paneles', 'Workspace en Konsole dividido en Git, archivos, monitor y ejecución de pruebas de un proyecto de demostración.', 'Sesión de un proyecto temporal en Konsole, con paneles para Git, archivos, monitor y pruebas.'), cover: true },
    ],
    caseStudy: {
      context: { published: true, paragraphs: ['Entorno modular de terminal para Linux con estética retro, Fish y Starship. La versión de referencia es 1.0.0-rc.1, candidata a la primera versión estable y con publicación pendiente.'] },
      participation: { published: true, paragraphs: ['Realicé individualmente el desarrollo del proyecto: configuración del entorno y herramientas de instalación, personalización y recuperación.'] },
      problem: { published: true, paragraphs: ['Reunir una configuración consistente entre shell, prompt y herramientas de terminal, manteniendo las preferencias personales separadas del código y permitiendo activar integraciones de forma opcional. Los cambios de configuración también necesitan un camino de diagnóstico y recuperación.'] },
      solution: { published: true, paragraphs: ['Desarrollé un núcleo Fish/Starship con cuatro paletas, perfiles, menús y comandos de configuración. Las integraciones con emuladores y herramientas se organizan en módulos; Bash y Python gestionan instalación, preferencias y respaldos.'] },
      architecture: { published: true, entries: [
        { title: 'Núcleo y módulos', body: 'Fish expone comandos y abreviaciones; Starship representa el prompt. Los scripts Python organizan módulos y estado, y los scripts Bash coordinan instalación e integración con gestores de paquetes.', evidence: [retro('scripts/modules.py', 'Gestión de módulos'), retro('scripts/packages.sh', 'Gestores de paquetes'), retro('config/fish/functions/retro-theme.fish', 'Comando Fish y herramientas Python')] },
        { title: 'Configuración y estado XDG', body: 'Las paletas fuente se separan de archivos generados y preferencias personales. Los snapshots y marcadores de recuperación permiten identificar operaciones incompletas.', evidence: [retro('config/fish/config.fish', 'Inicio de Fish y Starship'), retro('scripts/preferences.py', 'Preferencias XDG'), retro('scripts/snapshot.py', 'Respaldos y restauración de preferencias'), retro('docs/state-integrity.md', 'Integridad del estado')] },
      ], diagram: { caption: 'Fish carga el tema activo desde XDG e inicializa Starship. Los comandos delegan la configuración en herramientas locales; los módulos se activan bajo demanda y los respaldos permiten recuperar el estado gestionado.', width: 760, nodes: [
        { id: 'user', title: 'Usuario', description: 'Comandos y menús', x: 10, y: 10 },
        { id: 'shell', title: 'Fish + Starship', description: 'Interacción y prompt', x: 10, y: 130 },
        { id: 'tools', title: 'Bash + Python', description: 'Instalación y configuración', x: 510, y: 130 },
        { id: 'modules', title: 'Módulos opcionales', description: 'Activación y uso explícitos', x: 510, y: 365 },
        { id: 'xdg', title: 'Configuración XDG', description: 'Preferencias y tema activo', x: 10, y: 365 },
        { id: 'backup', title: 'Respaldos y recuperación', description: 'Snapshots y marcadores de estado', x: 260, y: 255 },
      ], edges: [
        { from: 'user', to: 'shell', label: 'interactúa', path: 'M125 78 V130', x: 185, y: 108 },
        { from: 'shell', to: 'tools', label: 'comandos retro-*', path: 'M240 164 H510', x: 375, y: 154 },
        { from: 'tools', to: 'xdg', label: 'valida y configura', path: 'M550 198 V235 H125 V365', x: 265, y: 230 },
        { from: 'tools', to: 'modules', label: 'habilita / ejecuta', path: 'M625 198 V365', x: 625, y: 300 },
        { from: 'xdg', to: 'shell', label: 'carga el tema activo', path: 'M10 399 H2 V164 H10', x: 85, y: 285 },
        { from: 'tools', to: 'backup', label: 'crea / restaura', path: 'M580 198 V280 H490', x: 465, y: 250 },
        { from: 'backup', to: 'xdg', label: 'recupera preferencias', path: 'M375 323 V399 H240', x: 365, y: 353 },
      ] } },
      features: { published: true, entries: [
        { title: 'Personalización modular', body: 'Cuatro paletas, perfiles de abreviaciones, menús con fzf o alternativa numérica y herramientas opcionales.' },
        { title: 'Workspace y búsqueda', body: 'Espacios de trabajo con Tmux bajo demanda, marcadores y búsqueda local. Workspace utiliza un socket privado para separar sus sesiones.' },
        { title: 'Diagnóstico y recuperación', body: 'Comandos de diagnóstico, respaldo, importación, restauración y actualización explícita. El inicio de Fish no consulta la red.', evidence: [retro('README.md', 'Comandos y contratos de uso')] },
      ] },
      technologies: { published: true, entries: [
        { title: 'Fish + Starship', body: 'Separan la interacción de shell de la representación del prompt. El núcleo se puede instalar sin un emulador propio.', evidence: [retro('README.md', 'Núcleo y requisitos')] },
        { title: 'Bash + Python 3.11 o posterior', body: 'Bash coordina herramientas del sistema; Python valida datos y administra estado. tomllib permite leer las paletas TOML con la biblioteca estándar.', evidence: [retro('README.md', 'Dependencias y requisitos'), retro('scripts/atomic_state.py', 'Publicación de estado')] },
        { title: 'Git', body: 'La actualización sigue main con avance fast-forward y exige un clon limpio. No es un actualizador de releases estables.', evidence: [retro('docs/releases.md', 'Canales y actualización')] },
      ] },
      decisions: { published: true, entries: [
        { title: 'Instalación explícita', body: 'El instalador ofrece dry-run y separa la autorización de paquetes y el cambio de shell de login. Los conflictos con configuraciones ajenas requieren una opción explícita de reemplazo.', evidence: [retro('README.md', 'Contrato del instalador')] },
        { title: 'Estado recuperable', body: 'Los snapshots nuevos incluyen un inventario de hashes SHA-256. La escritura de estado usa temporales, sincronización y reemplazo atómico; los marcadores pendientes se conservan si la recuperación falla. Las pruebas con fallos inyectados no prueban pérdida eléctrica real.', evidence: [retro('scripts/atomic_state.py', 'Escritura atómica'), retro('docs/state-integrity.md', 'Validaciones y límites de recuperación')] },
      ] },
      results: { published: true, paragraphs: ['El entorno reúne personalización modular, diagnóstico y recuperación. Sigue siendo un candidato a lanzamiento con validaciones manuales pendientes.'], entries: [
        { title: 'Candidato identificado', body: 'VERSION declara 1.0.0-rc.1 y la política de releases mantiene separadas la preparación del candidato y su publicación. No se presenta como 1.0.0 estable.', evidence: [retro('VERSION', 'Versión revisada'), retro('docs/releases.md', 'Política de releases')] },
        { title: 'Verificación acotada por entorno', body: 'El workflow define pruebas en Debian 13 y Arch Linux, con HOME/XDG temporales. Esto no acredita una sesión gráfica real de Wayland ni la validación manual completa de CachyOS.', evidence: [retro('.github/workflows/tests.yml', 'Workflow de pruebas'), retro('README.md', 'Límites conocidos')] },
      ] },
    },
  },
];

/** Única regla de visibilidad de capturas para ficha y caso de estudio. */
export function getPublishedScreenshots(project: Project): ProjectScreenshot[] {
  return project.screenshots?.filter((image) => image.published && image.provenance?.origin.trim() && image.provenance.permission.trim() && image.src.src.trim() && image.title.trim() && image.alt.trim() && image.description.trim() && image.src.width > 0 && image.src.height > 0) ?? [];
}

export function getProjectTechnologies(project: Project): string[] {
  return [...new Set([...project.stack, ...(project.supportingTechnologies ?? [])])];
}
