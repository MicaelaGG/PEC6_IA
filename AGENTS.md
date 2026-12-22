# AGENTS.md — Guía para agentes y colaboradores

## Contexto

Repositorio del sitio estático de **AURA°** (proyecto académico PEC6_IA). No tiene build, dependencias ni framework. Todo el comportamiento está en `css/main.css` y `js/main.js`; las páginas son HTML independientes que comparten cabecera, footer y símbolos SVG inline.

## Mapa rápido

- `index.html`: inicio y experiencia con anotaciones `.annot` dentro de `#experiencia`.
- `product.html`: catálogo con grids de 3 columnas (Home y Studio).
- `innovation.html`: tecnología y materiales.
- `brand.html`: anatomía `.xray` con etiquetas, sección `.film` con `<video>` y galería.
- `community.html`: lista de espera (`#newsletter`), stats de prototipo y feedback.
- `css/main.css`: estilos globales, temas, media queries y componentes.
- `js/main.js`: interacciones sin librerías.
- `images/`: SVG de producto, PNG, JPG de galería y `aura-film.mp4`.

## Convenciones obligatorias

1. **Idioma**: todo el contenido visible y la documentación del proyecto se escriben en español.
2. **Encoding**: UTF-8 sin BOM. Prohibido introducir el carácter de reemplazo (U+FFFD). Usar guiones largos `—` y símbolos `°`, `€`, `¿`, `ñ` correctamente.
3. **Saltos de línea**: LF. `.gitattributes` fuerza `eol=lf`; no guardar CRLF.
4. **Sin tienda activa**: no usar «Comprar», carrito, envíos, unidades vendidas ni prensa real. El CTA de header es siempre `Lista de espera` → `community.html#newsletter`. Los precios son orientativos de prototipo.
5. **Breakpoint**: la navegación y los ajustes de tema usan `900px`. No reintroducir `980px` ni breakpoints de navegación duplicados.
6. **Hero móvil**: mantener `.hero__visual .speaker { width: min(100%, 520px); max-width: 100%; }` en `@media (max-width: 900px)`.
7. **Anotaciones**: `.annot__card` debe poder envolver texto (`white-space: normal`) y limitar su ancho con `clamp(118px, 24vw, 230px)` para no salir a 360–390 px.
8. **Recursos**: los seis productos usan SVG propios en `images/`; no volver a referenciar imágenes retiradas ni enlazar los SVG de Home/Studio a PNG antiguos.
9. **Vídeo**: mantener `<video class="film__video" controls playsinline poster="images/aura-film-poster.jpg">` con `images/aura-film.mp4`. No recrear el antiguo reproductor decorativo `.video`, `.eq` ni `data-video`.
10. **CSS/JS muertos**: antes de añadir una clase o handler, verificar que exista en el HTML. Tras eliminar un componente, borrar sus estilos y lógica.
11. **Estilo**: código limpio, indentación de 2 espacios en HTML/CSS/JS, sin comentarios nuevos innecesarios. Respetar el sistema de variables CSS (`--ink`, `--accent`, `--serif`, etc.).
12. **Accesibilidad**: mantener `aria-expanded` en menú y FAQ, `aria-controls`, textos alternativos descriptivos y foco visible. Respetar `prefers-reduced-motion`.

## Flujo de trabajo

1. Inspeccionar el HTML y el CSS/JS relacionado antes de editar.
2. Cambiar solo lo necesario y mantener el patrón existente (BEM aproximado, utilidades `data-*`).
3. Verificar sintaxis: `node --check js/main.js`.
4. Verificar encoding/EOL de los archivos tocados.
5. Probar 360, 390, 768, 900 y 1440 px; comprobar `document.documentElement.scrollWidth <= innerWidth`.
6. Actualizar la documentación solo si cambia estructura, comandos o convenciones.
7. No hacer commit salvo que el usuario lo pida expresamente.

## Comandos útiles

```powershell
# Servidor local con soporte Range para el vídeo
python -m http.server 8000
npx serve .

# Sintaxis JS
node --check js/main.js

# Revisar BOM, CRLF y U+FFFD en archivos de texto
node -e "const fs=require('fs');for(const f of ['index.html','product.html','innovation.html','brand.html','community.html','css/main.css','js/main.js','README.md','PLAN.md','AGENTS.md','SKILLS.md','.gitignore','.gitattributes']){const s=fs.readFileSync(f,'utf8');console.log(f,'FFFD='+(s.match(/\uFFFD/g)||[]).length,'CRLF='+s.includes('\r\n'),'BOM='+(s.charCodeAt(0)===0xFEFF))}"
```

## Git

Si `git` no está disponible, indicar al usuario que lo instale. Archivos de configuración:

- `.gitignore`: sistema, editores, `node_modules`, logs y `_audit/`.
- `.gitattributes`: `* text=auto eol=lf`; binarios para imágenes y vídeo.

Comandos de publicación (solo si el usuario lo solicita):

```powershell
git init
git add .
git status
git commit -m "Sitio AURA°: páginas, estilos, interacciones y documentación"
```
