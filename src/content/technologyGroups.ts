export interface TechnologyGroup {
  title: string;
  items: readonly string[];
}

const categories = [
  { title: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { title: 'Desarrollo frontend', items: ['HTML', 'CSS', 'React', 'Astro', 'Tailwind CSS'] },
  { title: 'Desarrollo backend', items: ['Node.js', 'Express', 'Prisma'] },
  { title: 'Bases de datos', items: ['PostgreSQL'] },
  { title: 'Infraestructura y herramientas', items: ['Git', 'Docker', 'Nginx', 'MinIO'] },
  { title: 'Linux y automatización', items: ['Shell', 'Fish', 'Starship'] },
] as const;

export function groupTechnologies(technologies: readonly string[]): TechnologyGroup[] {
  const available = new Set(technologies);
  const groups: TechnologyGroup[] = categories
    .map((category) => ({
      title: category.title,
      items: category.items.filter((item) => available.delete(item)),
    }))
    .filter((category) => category.items.length > 0);

  if (available.size > 0) groups.push({ title: 'Otras', items: [...available] });
  return groups;
}
