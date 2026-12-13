import type { APIRoute } from 'astro';
import { projects } from '../content/projects';
import { publishedSitePages } from '../content/siteExtras';
import { publishedSiteLogEntries } from '../content/siteLog';
import { withBase } from '../utils/paths';

export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/', '/sobre-mi/',
    ...projects.map((project) => `/proyectos/${project.slug}/`),
    ...publishedSitePages.map((page) => `/${page.slug}/`),
    ...publishedSiteLogEntries.map((entry) => `/bitacora/${entry.slug}/`),
  ];
  const urls = paths.map((path) => {
    const url = new URL(withBase(path), site).href.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    return `  <url><loc>${url}</loc></url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
