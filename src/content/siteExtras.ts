export interface SitePageEntry {
  label: string;
  detail?: string;
  date?: string;
}

export interface SitePage {
  slug: 'historial' | 'entorno' | 'acerca';
  title: string;
  description: string;
  paragraphs: readonly string[];
  entries: readonly SitePageEntry[];
  published: boolean;
}

export const sitePages: readonly SitePage[] = [
  {
    slug: 'historial',
    title: 'Historial de actualizaciones',
    description: 'Cambios publicados en el sitio.',
    paragraphs: [],
    entries: [],
    published: false,
  },
  {
    slug: 'entorno',
    title: 'Mi entorno de desarrollo',
    description: 'Herramientas y configuración del entorno de desarrollo.',
    paragraphs: [],
    entries: [],
    published: false,
  },
  {
    slug: 'acerca',
    title: 'Acerca de este sitio',
    description: 'Información sobre este portafolio.',
    paragraphs: [],
    entries: [],
    published: false,
  },
];

export const publishedSitePages = sitePages
  .map((page) => ({
    ...page,
    paragraphs: page.paragraphs.filter((paragraph) => paragraph.trim().length > 0),
    entries: page.entries.filter((entry) => entry.label.trim().length > 0),
  }))
  .filter((page) =>
    page.published &&
    page.title.trim().length > 0 &&
    page.description.trim().length > 0 &&
    (page.paragraphs.length > 0 || page.entries.length > 0)
  );

export const developmentEnvironment: readonly string[] = [];
export const visibleDevelopmentEnvironment = developmentEnvironment.filter((item) => item.trim().length > 0);
