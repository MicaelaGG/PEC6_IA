# SKILLS.md — Habilidades y evidencias del proyecto

## Habilidades trabajadas

| Habilidad | Qué se hizo | Evidencia |
| --- | --- | --- |
| Maquetación HTML5 semántica | Páginas independientes con cabecera, footer y sprite SVG compartido; landmarks y atributos ARIA | `index.html`, `product.html`, `innovation.html`, `brand.html`, `community.html` |
| CSS moderno y sistema de diseño | Variables (`--ink`, `--accent`, `--serif`), `clamp()`, grid, flexbox, animaciones y `prefers-reduced-motion` | `css/main.css` |
| Diseño responsive | Pruebas y ajustes en 360, 390, 768, 900 y 1440 px; breakpoint unificado en `900px`; sin scroll horizontal | `css/main.css`, auditoría con `scrollWidth === innerWidth` |
| JavaScript sin dependencias | Header con estado de scroll, menú móvil accesible, cursor personalizado, reveal con `IntersectionObserver`, parallax, botones magnéticos, FAQ y formulario validado | `js/main.js` |
| Ilustración vectorial | Creación de SVG propios para seis productos: Home One, Mini, Max, Studio, Studio Pro y Studio Duo | `images/home-*.svg`, `images/studio*.svg` |
| Diseño de producto conceptual | Catálogo reorganizado en dos familias de tres modelos; anatomía etiquetada de Keychain (anilla, driver IA, batería, carcasa) | `product.html`, `brand.html` |
| Producción audiovisual web | Generación de vídeo MP4 H.264/AAC (20,5 s, 1280×720) y póster; integración con `<video controls playsinline>` | `images/aura-film.mp4`, `images/aura-film-poster.jpg` |
| Edición y etalonaje fotográfico | Versiones `-grade.jpg` más oscuras, desaturadas y con tono cálido/oliva para cohesión visual | `images/gallery/*-grade.jpg`, `brand.html` |
| Accesibilidad | `aria-expanded`, `aria-controls`, foco visible, alternativas textuales descriptivas, respeto a movimiento reducido | HTML y `js/main.js` |
| Auditoría técnica | Detección y corrección de U+FFFD, BOM, CRLF, breakpoints duplicados, overflow y código muerto | Todos los archivos de texto |
| Higiene de repositorio | `.gitignore`, `.gitattributes` con EOL LF y binarios declarados; documentación en Markdown | Raíz del proyecto |
| Redacción y coherencia de marca | Copy en español sin lenguaje de tienda activa; enfoque en prototipo, lista de espera y validación | `community.html`, `index.html`, `product.html` |
| Verificación automatizada | Scripts con Node y navegador headless (CDP) para medir overflow, anotaciones, dimensiones y reproducción de vídeo | Auditoría local |

## Herramientas utilizadas

- **Node.js** para comprobación de sintaxis, normalización de encoding/EOL y scripts de auditoría.
- **Chrome/Edge headless** vía DevTools Protocol para medir layout y generar canvas/MediaRecorder.
- **Python** o **`npx serve`** para servir el sitio en local con soporte `Range`.
- **Git** (pendiente de instalación en el entorno para el commit inicial).

## Competencias transversales

- **Resolución de problemas**: identificación de la causa real de fallos (p. ej., vídeo que solo mostraba 4 s por falta de soporte `Range` en el servidor de pruebas).
- **Atención al detalle**: revisión de encoding, saltos de línea, jerarquía visual y textos alternativos.
- **Pensamiento de producto**: coherentizar narrativa, catálogo y métricas con la naturaleza académica y conceptual del proyecto.
- **Documentación**: registro de decisiones, convenciones y checklist de verificación para futuros colaboradores.
