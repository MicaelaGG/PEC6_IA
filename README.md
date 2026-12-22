# AURA° — Sonido Invisible

Sitio web estático de marca para **AURA°**, un proyecto académico de altavoces portátiles que explora el sonido invisible, el diseño de producto y la inteligencia artificial adaptativa. El sitio presenta el concepto, la familia de productos, la tecnología, la marca y la comunidad alrededor de un prototipo en desarrollo.

> AURA° es un proyecto en fase de prototipo: no hay tienda activa ni ventas reales. Las reservas se canalizan mediante la lista de espera.

## Páginas

| Archivo | Sección | Contenido principal |
| --- | --- | --- |
| `index.html` | Inicio | Hero, manifiesto, colección, anatomía interactiva, tecnología, experiencia y FAQ |
| `product.html` | Colección | Catálogo conceptual Home (One, Mini, Max) y Studio (Studio, Pro, Duo) |
| `innovation.html` | Tecnología | Driver IA, materiales, sonido adaptativo y proceso de ingeniería |
| `brand.html` | Marca | Identidad, anatomía etiquetada, pieza audiovisual AURA Film y galería fotográfica |
| `community.html` | Comunidad | Lista de espera, validación del prototipo, feedback y canales sociales |

## Estructura

```text
PEC6_IA/
├── index.html
├── product.html
├── innovation.html
├── brand.html
├── community.html
├── css/main.css
├── js/main.js
├── images/
│   ├── favicon.svg            # Icono del sitio
│   ├── aura-film.mp4          # Pieza audiovisual (20,5 s, 1280×720, H.264/AAC)
│   ├── aura-film-poster.jpg   # Póster del vídeo
│   ├── home-one.svg           # Altavoz Home One
│   ├── home-mini.svg          # Altavoz Home Mini
│   ├── home-max.svg           # Altavoz Home Max
│   ├── studio.svg             # Altavoz Studio
│   ├── studio-pro.svg         # Altavoz Studio Pro
│   ├── studio-duo.svg         # Altavoz Studio Duo
│   ├── keychain-cutout.png    # Recursos gráficos de producto
│   └── gallery/               # Galería original y versiones con etalonaje (_grade)
├── .gitattributes             # Normalización de saltos de línea (LF)
├── .gitignore
├── AGENTS.md
├── PLAN.md
├── SKILLS.md
└── README.md
```

## Cómo ejecutar

Es un sitio sin build ni dependencias. Sirve la carpeta con un servidor local para que el vídeo y las rutas funcionen correctamente (el servidor debe admitir peticiones `Range` para permitir desplazarse por el vídeo):

```powershell
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node
npx serve .
```

Abre `http://localhost:8000/index.html`.

## Tecnología

- **HTML5 semántico**: cinco páginas, metadatos descriptivos, landmarks y atributos ARIA en menús y controles.
- **CSS**: sistema de diseño con variables, tipografía fluida con `clamp()`, grid/flexbox, animaciones con `prefers-reduced-motion`, estilos por tema y breakpoint unificado en `900px`.
- **JavaScript sin dependencias** (`js/main.js`): estado del header, menú móvil, cursor personalizado, reveal con `IntersectionObserver`, parallax, botones magnéticos, acordeón FAQ, validación de la lista de espera y vista anatómica guiada por scroll.
- **Recursos**: ilustraciones SVG propias para los seis altavoces, fotografía etalonada y una pieza de vídeo generada con canvas + `MediaRecorder`.

## Encoding y Git

Todos los archivos de texto usan **UTF-8 sin BOM** y saltos de línea **LF**. Las reglas de `.gitattributes` fuerzan `eol=lf` en texto y tratan imágenes y vídeo como binarios.

Si Git no está instalado, instálalo (por ejemplo, [Git for Windows](https://git-scm.com/download/win)) y ejecuta:

```powershell
git init
git check-ignore -v .vscode/ 2>$null
git add .
git status
git commit -m "Sitio AURA°: páginas, estilos, interacciones y documentación"
```

## Estado de validación

- [x] Sin caracteres corruptos (U+FFFD) ni BOM en HTML, CSS, JS y Markdown
- [x] Saltos de línea LF en todos los archivos de texto
- [x] Sin desbordamiento horizontal en 360, 390, 768, 900 y 1440 px en las cinco páginas
- [x] Altavoz del hero y anotaciones `.annot` contenidos en móvil (≤900 px)
- [x] Breakpoint unificado en 900 px
- [x] CTA de header unificado a «Lista de espera»
- [x] Copy sin lenguaje de tienda activa
- [x] Código muerto eliminado (antiguo reproductor `.video`, `[data-video]`, `.eq`)
- [x] Documentación de proyecto, plan, guía de agentes y habilidades

## Limitaciones conocidas

- El formulario de la lista de espera valida en cliente y muestra confirmación simulada; no envía datos a un servidor.
- El vídeo de marca es una pieza generada proceduralmente, no material de producto real.
- Los SVG de producto son ilustraciones conceptuales, no renders del prototipo final.
