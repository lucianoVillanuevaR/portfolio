# Classic Slate — sistema de diseño

## Referencia histórica

Retro Editorial Graphite fue la primera dirección propuesta: composición editorial oscura con grafito, marfil y bronce. Se descartó para la implementación pública al aprobar Classic Slate + Pixel Art + Old Web. Esta nota conserva el origen de la decisión sin cargar estilos ni recursos de esa propuesta.

## Dirección visual

La portada conserva la estructura de una web personal de informática de principios de los 2000: sitio centrado, cabecera tipo banner, menú horizontal, columna principal, sidebar con módulos y pie. La inspiración procede de foros, blogs técnicos y comunidades de software libre de 2000–2008. La segunda iteración separa con claridad el fondo exterior, el fondo interior y los paneles. Se usan superficies sólidas, textura exterior tenue y bordes rectangulares de 1 px con variación clara y oscura. No se usan degradados ni sombras difusas.

## Tokens

| Rol | Valor | Uso |
| --- | --- | --- |
| Fondo exterior | `#101215` | lienzo texturizado |
| Fondo interior | `#171B20` | marco, banner y pie |
| Paneles | `#22272E` | contenido y fichas |
| Cabeceras de módulos | `#343F4C` | menú y títulos |
| Bordes | `#4A515B` | marco, divisores y módulos |
| Enlaces | `#9CBAD4` | enlaces y detalles de identidad |
| Texto principal | `#DFE2E6` | lectura principal |
| Texto secundario | `#A7ADB5` | descripciones y metadatos |
| Selección activa | `#52728E` | elemento actual del menú |

El estado hover usa `#C1D7E8`; los bordes de relieve usan `#626D79` y `#0C0F13`. La selección activa y la selección de texto usan blanco para mantener el contraste. Los tokens están en `src/styles/tokens.css`.

## Tipografía

Verdana es la fuente principal por su legibilidad en interfaces densas y su asociación con la web de escritorio de la época. Tahoma se usa en títulos y navegación porque sus formas compactas funcionan bien en cabeceras de módulos; Arial es respaldo. Los metadatos pueden usar Courier New. La jerarquía distingue nombre del sitio, título de página, títulos de sección, títulos de proyecto y texto secundario. Este último se mantiene ligeramente más grande en fichas y sidebar. No se descargan fuentes para la portada. La antigua EB Garamond ya no se carga.

## Componentes

- Marco central de máximo `76rem` y sidebar de `20rem`; el ancho se adapta a pantallas menores.
- Cabecera tipo banner: ilustración pixel art original de escritorio a la izquierda, nombre y subtítulo en HTML a la derecha. En móvil la ilustración se sitúa encima del texto. El único marco de la ilustración está dibujado en el SVG; el contenedor no añade otro. El componente mantiene el slot `banner` para posibles variantes.
- El extremo derecho de la cabecera muestra «Personal Website», «Est. 2026» y el distintivo rectangular «LINUX USER». `HeaderIdentityStamp.astro` lo oculta por debajo de 900 px para dejar espacio al banner y al nombre.
- La familia de iconos pixel art originales de 16×16 se utiliza en navegación, sidebar y favicon. Los acentos puntuales verde salvia `#8FAE8C` y arcilla apagada `#B99B7E` se limitan a detalles de uno o dos píxeles; no cambian la paleta principal. Los iconos junto a texto son decorativos y tienen texto alternativo vacío. La vista `/__design-system` conserva una muestra ampliada de los recursos.
- Menú horizontal compacto y alineado a la izquierda, con divisores y estado activo rectangular. En móvil se puede desplazar horizontalmente.
- Módulos con fondo sólido, título visible y bordes de 1 px con relieve sutil. Los proyectos forman una lista continua con divisores; las áreas de captura permanecen separadas. Sin esquinas redondeadas.
- Fichas horizontales de proyectos con un espacio neutro para capturas reales, sin mensaje provisional visible.
- Bienvenida con encabezado de módulo y enlaces de texto, sin tratamiento promocional.
- Iconos SVG locales de 16×16 píxeles en los encabezados laterales y favicon. Mantienen trazo y color consistentes; los de los módulos son decorativos porque el texto aporta el nombre accesible.
- `SiteLog.astro` representa una bitácora técnica a partir de entradas tipadas en `src/content/siteLog.ts`. Solo se publica una entrada cuando tiene texto y `published: true`. El módulo de entorno de desarrollo también permanece opcional y vacío.
- Los títulos de proyectos enlazan a páginas individuales que reutilizan la cabecera, la navegación y el pie. Las páginas usan únicamente los datos ya definidos en `src/content/projects.ts`.
- `src/content/siteExtras.ts` reserva historial, entorno y acerca del sitio. Las páginas opcionales exigen contenido y `published: true`. También define los cuatro distintivos textuales del footer.
- `RetroBadge.astro` dibuja distintivos de 88×31 px con HTML y CSS, borde de 1 px y colores sólidos. Los distintivos «Built with Astro», «Made on Linux», «Powered by HTML + CSS» e «Inspired by Old Web» se centran bajo la línea existente del pie. Sus fondos respectivos son `#544069`, `#535D40`, `#3D526D` y `#605442`.
- `TechnologyGroups.astro` agrupa las tecnologías ya presentes en los proyectos. La clasificación se mantiene en `src/content/technologyGroups.ts` y cualquier tecnología nueva aparece bajo «Otras» hasta su revisión.
- Enlaces subrayados, controles rectangulares y foco de teclado visible.

## Accesibilidad y contenido

El texto principal y secundario se mantienen legibles sobre los paneles oscuros. Hay enlace para saltar al contenido y los controles de navegación mantienen estados de foco visibles. Los enlaces de contenido son subrayados. El contacto no aparece en el menú hasta disponer de un canal real. No se inventan imágenes, publicaciones, enlaces externos ni datos personales. Antes de publicar capturas o distintivos, documentar su origen y permiso en `docs/design/ASSETS.md`.
