/** Añade la base a rutas locales sin alterar anclas, URLs externas o rutas ya adaptadas. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!base || path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
