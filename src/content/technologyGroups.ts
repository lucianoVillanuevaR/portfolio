export interface TechnologyGroup {
  title: string;
  items: readonly string[];
}

const categories = [
  { title: 'Lenguajes y shells', items: ['TypeScript', 'Python', 'Shell', 'Fish'] },
  { title: 'Interfaz', items: ['React', 'Astro', 'Tailwind CSS'] },
  { title: 'Servidor y datos', items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma'] },
  { title: 'Herramientas', items: ['Git', 'Starship'] },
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
