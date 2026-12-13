import { getPublishedScreenshots, type Project } from '../content/projects';

/** Opciones compartidas por la imagen y su precarga para no descargar variantes diferentes. */
export function getProjectThumbnail(project: Project) {
  const screenshots = getPublishedScreenshots(project);
  const screenshot = screenshots.find((image) => image.cover) ?? screenshots[0];
  if (!screenshot) return undefined;
  const optimized = project.slug === 'riquisimo' || project.slug === 'ferreteria-tuperno';
  const widths = optimized
    ? [...new Set([160, 240, 320, 400, 480, 560, 640, 720, 800, 960, 1120, 1280, 1664, screenshot.src.width])]
      .filter((width) => width <= screenshot.src.width)
    : [240, 480, 720, 1200].filter((width) => width <= screenshot.src.width);
  // Ancho interior: marco, padding, bordes y columna del 35 % de Classic Slate.
  // rem conserva la relación con el texto ampliado; el mínimo evita tamaños negativos.
  const sizes = optimized
    ? '(max-width: 600px) calc(100vw - 3.95rem - 6px), (max-width: 640px) calc(100vw - 5.5rem - 6px), (max-width: 860px) calc(35vw - 2.03rem - 3.4px), max(1px, min(35vw - 9.345rem - 3.4px, 17.955rem - 3.4px))'
    : '(max-width: 640px) calc(100vw - 4rem), (max-width: 860px) 35vw, 285px';
  return {
    screenshot,
    options: { src: screenshot.src, widths, sizes, format: 'webp' as const, quality: 85 },
  };
}
