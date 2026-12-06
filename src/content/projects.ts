export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  stack: readonly string[];
  details?: readonly string[];
  screenshots?: readonly {
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
}

export const projects: readonly Project[] = [
  {
    slug: 'riquisimo',
    name: 'Riquísimo',
    category: 'Gestión de pedidos',
    summary: 'Sistema web accesible para gestión de pedidos presenciales.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
  },
  {
    slug: 'ferreteria-tuperno',
    name: 'Ferretería Tuperno',
    category: 'Presencia digital',
    summary: 'Landing page comercial y actividades de apoyo digital realizadas durante mi práctica profesional.',
    stack: ['Astro', 'Tailwind CSS', 'Git'],
  },
  {
    slug: 'retro-terminal',
    name: 'Retro Terminal',
    category: 'Configuración de terminal',
    summary: 'Proyecto modular de personalización y configuración de entornos de terminal para Linux.',
    stack: ['Fish', 'Starship', 'Shell', 'Python', 'Git'],
  },
];
