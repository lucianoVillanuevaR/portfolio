export interface SiteLogEntry {
  slug: string;
  date: string;
  title: string;
  summary: string;
  paragraphs: readonly string[];
  published: boolean;
}

export const siteLogEntries: readonly SiteLogEntry[] = [];
export const publishedSiteLogEntries = siteLogEntries
  .map((entry) => ({
    ...entry,
    paragraphs: entry.paragraphs.filter((paragraph) => paragraph.trim().length > 0),
  }))
  .filter((entry) =>
    entry.published &&
    entry.slug.trim().length > 0 &&
    entry.date.trim().length > 0 &&
    entry.title.trim().length > 0 &&
    entry.summary.trim().length > 0 &&
    entry.paragraphs.length > 0
  );
