# Classic Slate — sistema de diseño

La versión 0.4.0 conserva esta identidad bajo `/portfolio/`. La vista de desarrollo se visita en `http://localhost:4321/portfolio/__design-system/` y no se genera en producción. La página 404 reutiliza el marco, superficies, bordes, tipografía, navegación y foco existentes; no añade una dirección visual nueva.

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
- Cabecera tipo banner: ilustración pixel art original de escritorio a la izquierda, nombre y subtítulo en HTML a la derecha. En móvil la ilustración compacta y el sello comparten una fila, con la identidad debajo. El único marco de la ilustración está dibujado en el SVG; el contenedor no añade otro. El componente mantiene el slot `banner` para posibles variantes.
- El extremo derecho de la cabecera muestra únicamente «Est. 2026» y el distintivo rectangular «LINUX USER», alineados a la derecha y visibles también en móvil.
- La familia de iconos pixel art originales de 16×16 se utiliza en navegación, sidebar y favicon. Los acentos puntuales verde salvia `#8FAE8C` y arcilla apagada `#B99B7E` se limitan a detalles de uno o dos píxeles; no cambian la paleta principal. Los iconos junto a texto son decorativos y tienen texto alternativo vacío. La vista `/portfolio/__design-system/` conserva una muestra ampliada de los recursos.
- Menú horizontal compacto y alineado a la izquierda, con divisores y estado activo rectangular. Hasta 420 px se distribuye en una cuadrícula de dos columnas que admite una sola columna al ampliar el texto, para mantener visibles los destinos al navegar con teclado.
- Módulos con fondo sólido, título visible y bordes de 1 px con relieve sutil. Los proyectos forman una lista continua con divisores; las áreas de captura permanecen separadas. Sin esquinas redondeadas.
- Fichas compactas de proyectos sin espacios vacíos: tipo de proyecto, resumen, tecnologías y enlaces al caso y repositorio. La distribución de imagen y texto se activa solo cuando existe una captura auténtica publicada.
- Perfil profesional con encabezado de módulo y enlaces de texto, sin tratamiento promocional.
- Iconos SVG locales de 16×16 píxeles en los encabezados laterales y favicon. Mantienen trazo y color consistentes; los de los módulos son decorativos porque el texto aporta el nombre accesible.
- `SiteLog.astro` representa una bitácora técnica a partir de entradas tipadas en `src/content/siteLog.ts`. Solo se publica una entrada cuando tiene texto y `published: true`. El módulo de entorno de desarrollo también permanece opcional y vacío.
- Los títulos de proyectos enlazan a páginas individuales que reutilizan la cabecera, la navegación y el pie. Las páginas usan únicamente los datos ya definidos en `src/content/projects.ts`.
- `src/content/siteExtras.ts` reserva historial, entorno y acerca del sitio. Las páginas opcionales exigen contenido y `published: true`.
- `TechnologyGroups.astro` agrupa las tecnologías ya presentes en los proyectos. La clasificación se mantiene en `src/content/technologyGroups.ts` y cualquier tecnología nueva aparece bajo «Otras» hasta su revisión.
- Pie compacto con el nombre del propietario y la fecha de actualización; sin banners ni franja decorativa adicional.
- Enlaces subrayados, controles rectangulares y foco de teclado visible.

## Accesibilidad y contenido

`AccessibilityPanel.astro` se monta desde el layout, fuera del marco central. Usa un SVG local de 24×24 con una figura humana de brazos extendidos dentro de un círculo: trazos simples de 1.5 px, monocromáticos con `currentColor`, y los tokens Classic Slate. El botón muestra solo el icono y se expande hacia la derecha con hover, foco o el panel abierto. Si el margen lateral no admite la expansión completa, ocupa una barra superior sticky con espacio reservado; los destinos de anclas y los índices descuentan su altura. El diálogo nativo ofrece texto al 100/125/150/200 %, alto contraste, enlaces destacados, reducción de movimiento, ayuda de teclado y restablecimiento. Admite teclado, Escape, foco contenido y devolución del foco al botón. Los controles táctiles tienen al menos 44 px a escala original.

Las preferencias se guardan bajo `portfolio.accessibility.v1` y se validan al leerlas. El almacenamiento bloqueado o corrupto no impide utilizar el panel. La reducción efectiva combina la opción personal con `prefers-reduced-motion`; ambas detienen autoplay y transiciones. Al quitar la reducción, el visitante debe reactivar la reproducción del carrusel. Restablecer elimina la preferencia guardada y respeta la configuración del sistema. Esta herramienta complementa la accesibilidad del sitio; no constituye una declaración de conformidad.

El texto principal y secundario se mantienen legibles sobre los paneles oscuros. Hay enlace para saltar al contenido y los controles de navegación mantienen estados de foco visibles. Los enlaces de contenido son subrayados. El contacto no aparece en el menú hasta disponer de un canal real. No se inventan imágenes, publicaciones, enlaces externos ni datos personales. Antes de publicar capturas o distintivos, documentar su origen y permiso en `docs/design/ASSETS.md`.

## Casos de estudio — 0.3.0

Las páginas individuales agrupan el contenido en resumen y participación, contexto y problema, solución y funcionalidades, arquitectura, tecnologías y decisiones, y resultados con aprendizajes solo cuando están confirmados. La evidencia visual se añade únicamente con capturas publicadas. Se conservan títulos h2 y entradas h3. El índice y los diagramas de relaciones usan bordes rectangulares y los tokens existentes de panel y fondo interior. Las fuentes son enlaces subrayados que se distribuyen en varias líneas en pantallas estrechas. La portada conserva sus fichas compactas. No se añaden colores, fuentes, iconos ni efectos. Las galerías se representan solo con capturas auténticas publicadas y descripción visible; no se muestran avisos de contenido pendiente.

## Evolución UX dentro de 0.3.0

La cabecera usa una cuadrícula con ilustración de 14rem en escritorio y 9rem en móvil. El nombre conserva el mayor peso y tamaño; tipo de sitio y descripción usan escalas secundarias. Los paneles laterales diferencian intereses, seis categorías de tecnologías, canales profesionales, formación y ubicación. La paleta y los recursos gráficos permanecen intactos.

Las tecnologías de las fichas son etiquetas rectangulares de texto sin comportamiento interactivo. Las acciones son enlaces subrayados, con foco visible; `focus-within` delimita la ficha activa. En los casos, los párrafos se limitan a 68ch. Las funcionalidades usan una cuadrícula adaptable, las decisiones un borde lateral y los resultados un panel reservado para evidencia. Los divisores se limitan a las secciones principales. La documentación secundaria y las referencias usan desplegables nativos. El índice está en la barra lateral en escritorio y en un desplegable compacto dentro del flujo en móvil; solo la variante visible participa en la navegación por teclado. La barra permanece sticky si cabe completa en la altura disponible, y pasa al flujo normal al ampliar texto o reducir la ventana. La sección activa se indica con borde, fondo y aria-current. Sin JavaScript, los enlaces y desplegables siguen funcionando. Los diagramas SVG incluyen una descripción de sus relaciones y una representación textual equivalente cuando el espacio de lectura es estrecho. Se ajustan escalas y márgenes locales; no se incrementa indiscriminadamente la tipografía global.


## Galerías de proyectos

`ProjectGallery.astro` se ubica después del resumen y la participación. Las galerías de varias capturas ofrecen Anterior/Siguiente, contador, indicadores numéricos y control accesible de pausa/reproducción. Rotan en bucle cada diez segundos con un fade de 250ms. El cursor, el foco y la ampliación pausan temporalmente; la navegación manual detiene la reproducción hasta pulsar Reproducir. Fuera del área visible o en una pestaña oculta no se programa la rotación. Cada reanudación inicia un período completo de diez segundos; no se recuperan avances acumulados. `prefers-reduced-motion` desactiva autoplay y transiciones, también si la preferencia cambia durante la visita. Al retirarla se requiere reactivar la reproducción. No hay desplazamiento programático. Tuperno muestra su única imagen y el enlace de ampliación, sin navegación de carrusel. El visitante puede seleccionar capturas mediante botones o flechas, Inicio y Fin. Todas las figuras reservan espacio en la misma celda de una cuadrícula: el pie más alto fija su altura, adaptada al ancho y al texto. Las figuras inactivas usan `inert` y `aria-hidden`; el contador no anuncia los avances automáticos. Un diálogo nativo ocupa la ventana para ampliar; Escape y Cerrar devuelven el foco al enlace que lo abrió. Los controles conservan colores, bordes rectangulares y foco de Classic Slate. Las proporciones originales se conservan dentro de un área estable mediante `contain`. Sin JavaScript, los enlaces permiten abrir las capturas individuales.

Las fichas de portada reutilizan una captura publicada de cada proyecto, optimizada con Astro: punto de venta para Riquísimo, la única captura de Tuperno y Workspace de cuatro paneles para Retro Terminal. La portada preferida se indica con `cover: true`; si no existe, se usa la primera captura publicada. Esa elección no altera el orden del carrusel. En escritorio, la miniatura ocupa el 35% del contenido de la ficha, se centra verticalmente y enlaza al caso. En móvil se dispone encima del texto; conserva sus proporciones completas en ambos formatos. No se agregan recursos decorativos ni dependencias.


La cabecera conserva su composición e ilustración; sus columnas permiten encogerse al ampliar texto y la identidad admite cortar palabras si no caben. Los títulos de caso y la barra lateral también admiten ese salto. Estos ajustes evitan desbordamientos con texto al 200% sin cambiar la escala o la composición de lectura habitual.
