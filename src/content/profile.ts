/** Información confirmada por el propietario; no atribuir condición de titulado. */
export const profile = {
  name: 'Luciano Villanueva',
  siteType: 'Portafolio personal · Informática',
  descriptor: 'Desarrollo de software · Bases de datos · Linux y automatización',
  introduction: 'Egresado de Ingeniería en Ejecución en Computación e Informática de la Universidad del Bío-Bío. Me interesan el desarrollo de software, las bases de datos, Linux y la automatización.',
  about: 'Me interesa desarrollar software, trabajar con bases de datos y crear herramientas para Linux y automatización. Documento aquí mis proyectos y las decisiones técnicas detrás de ellos.',
  studies: 'Ingeniería en Ejecución en Computación e Informática',
  academicStatus: 'Egresado',
  institution: 'Universidad del Bío-Bío',
  location: 'Chile',
  experience: {
    type: 'Práctica Profesional I',
    project: 'Ferretería Tuperno',
    projectSlug: 'ferreteria-tuperno',
    description: 'Desarrollo frontend de una landing page comercial con Astro y Tailwind CSS, con diseño de interfaz documentado mediante wireframe y prototipos.',
    highlights: ['Diseño UX/UI y desarrollo frontend', 'Control de versiones con Git', 'Documentación técnica de componentes y configuración'],
  },
  updated: '12.12.2026',
} as const;

export interface ProfessionalLink {
  kind: 'github' | 'linkedin' | 'cv' | 'email';
  label: string;
  href?: string;
  published: boolean;
  download?: boolean;
}

/** Los canales sin destino confirmado no se representan en el sitio. */
export const professionalLinks: readonly ProfessionalLink[] = [
  { kind: 'github', label: 'GitHub · lucianoVillanuevaR', href: 'https://github.com/lucianoVillanuevaR', published: true },
  { kind: 'linkedin', label: 'LinkedIn', published: false },
  { kind: 'cv', label: 'Currículum descargable', published: false, download: true },
  { kind: 'email', label: 'Correo profesional', published: false },
];
export const visibleProfessionalLinks = professionalLinks.filter(
  (link): link is ProfessionalLink & { href: string } => link.published && Boolean(link.href?.trim()),
);

export interface AboutSection {
  id: string;
  title: string;
  published: boolean;
  paragraphs: readonly string[];
  entries: readonly {
    title: string;
    detail: string;
    evidence?: { label: string; href: string };
  }[];
}

/**
 * Formación e intereses: perfil confirmado por el propietario.
 * Competencias: participación documentada en projects.ts.
 * Aprendizaje y entorno personal: confirmados por el propietario el 13.12.2026.
 * Intereses en BI/análisis de datos y filosofía: indicaciones del propietario para Sobre mí.
 * No atribuir niveles de dominio ni convertir una preparación en certificación.
 */
export const aboutSections: readonly AboutSection[] = [
  {
    id: 'presentacion', title: 'Presentación e intereses', published: true,
    paragraphs: [
      `Soy ${profile.name}, de ${profile.location}, egresado de ${profile.studies} de la ${profile.institution}.`,
      'Me interesan el desarrollo de software, las bases de datos, Business Intelligence y el análisis de datos, además de Linux y la automatización. En este portafolio comparto mis proyectos y las decisiones técnicas detrás de ellos.',
    ],
    entries: [],
  },
  {
    id: 'competencias', title: 'Competencias', published: true,
    paragraphs: ['He aplicado estas competencias en los proyectos que documento aquí.'],
    entries: [
      {
        title: 'Desarrollo de aplicaciones web y bases de datos',
        detail: 'Desarrollé Riquísimo de forma individual: la interfaz con React y TypeScript, la API con Node.js y Express, y la persistencia con PostgreSQL y Prisma.',
        evidence: { label: 'Ver Riquísimo', href: '/proyectos/riquisimo/' },
      },
      {
        title: 'Diseño de interfaces, frontend y documentación',
        detail: 'Durante mi Práctica Profesional I en Ferretería Tuperno diseñé el wireframe y los prototipos e implementé la interfaz con Astro y Tailwind CSS. Utilicé Git para el control de versiones y documenté los componentes y la configuración.',
        evidence: { label: 'Ver Ferretería Tuperno', href: '/proyectos/ferreteria-tuperno/' },
      },
      {
        title: 'Herramientas para Linux y automatización',
        detail: 'Desarrollé Retro Terminal de forma individual con Fish, Starship, Bash y Python, con herramientas de instalación, personalización, diagnóstico y recuperación de configuración.',
        evidence: { label: 'Ver Retro Terminal', href: '/proyectos/retro-terminal/' },
      },
    ],
  },
  {
    id: 'aprendizaje', title: 'Aprendizaje actual', published: true,
    paragraphs: [
      'Actualmente estoy aprendiendo Power BI, Business Intelligence, Power Query, DAX y modelado de datos, con el objetivo de preparar la certificación Microsoft PL-300.',
      'También continúo profundizando en Linux, automatización y buenas prácticas de desarrollo de software.',
    ],
    entries: [],
  },
  {
    id: 'filosofia', title: 'Filosofía de trabajo', published: true,
    paragraphs: [
      'Busco resolver problemas concretos con soluciones que pueda comprender, mantener y mejorar. Para ello, procuro organizar el código con claridad y documentar las decisiones y la configuración.',
      'Me interesa incorporar la accesibilidad al desarrollo y revisar cómo se utiliza lo que construyo. Entiendo el aprendizaje continuo como parte del trabajo: probar, reconocer límites y ajustar las soluciones a medida que aprendo.',
    ],
    entries: [],
  },
  {
    id: 'linux', title: 'Entorno Linux', published: true,
    paragraphs: ['Utilizo Debian 13 como sistema principal de trabajo y CachyOS como sistema secundario.'],
    entries: [
      { title: 'Escritorio y terminal', detail: 'Trabajo con KDE Plasma, Konsole, Kitty, Fish, Bash y Starship.' },
      { title: 'Desarrollo y datos', detail: 'Utilizo VS Code, Git, GitHub, Docker, Docker Compose, PostgreSQL y pgAdmin.' },
      { title: 'Organización y asistencia', detail: 'Complemento mi entorno con Obsidian y Codex CLI.' },
    ],
  },
  {
    id: 'certificaciones', title: 'Certificaciones', published: false,
    paragraphs: [], entries: [],
  },
];

/** Exigir contenido real y publicación explícita, también para el índice. */
export const visibleAboutSections = aboutSections
  .map((section) => ({
    ...section,
    paragraphs: section.paragraphs.filter((paragraph) => paragraph.trim().length > 0),
    entries: section.entries.filter((entry) => entry.title.trim().length > 0 && entry.detail.trim().length > 0),
  }))
  .filter((section) => section.published && (section.paragraphs.length > 0 || section.entries.length > 0));
