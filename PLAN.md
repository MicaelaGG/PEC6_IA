# Plan del proyecto — AURA°

## 1. Objetivo

Consolidar el sitio estático de AURA° como una pieza coherente de marca conceptual: cinco páginas navegables, responsive de 360 a 1440 px, con recursos propios, copy alineado con un proyecto en fase de prototipo y una base técnica limpia lista para versionar en Git.

## 2. Alcance

### En alcance

- Maquetación y contenido de `index.html`, `product.html`, `innovation.html`, `brand.html` y `community.html`.
- Hoja de estilos única `css/main.css` y lógica sin dependencias `js/main.js`.
- Recursos gráficos SVG propios para las familias Home y Studio.
- Pieza audiovisual de marca en `brand.html`.
- Galería fotográfica con etalonaje más oscuro y cohesionado.
- Correcciones de encoding, responsive, accesibilidad básica y limpieza de código muerto.
- Documentación del repositorio y configuración de Git.

### Fuera de alcance

- Backend real para la lista de espera.
- Pasarela de pago, carrito o tienda activa.
- CMS o compilación con bundlers.
- Material fotográfico o de vídeo de un producto físico real.

## 3. Fases y estado

| Fase | Trabajo | Estado |
| --- | --- | --- |
| 1. Catálogo | Tres modelos Home (One, Mini, Max) y tres Studio (Studio, Pro, Duo) con SVG propios; grid de producto a 3 columnas; retirada de Aura Duo; corrección de alt «portátil» | Completado |
| 2. Marca | Anatomía etiquetada de 4 partes en el hero de marca; vídeo real al final de la página; retirada de la etiqueta «Vídeo de demostración»; póster | Completado |
| 3. Galería | Versiones `-grade.jpg` con tono más oscuro, desaturado y cálido/oliva; uso en `brand.html`; originales conservados | Completado |
| 4. Auditoría técnica | Encoding UTF-8 sin BOM; normalización LF; breakpoint único 900 px; hero y anotaciones contenidos en móvil; overflow horizontal a 360/390/768/900/1440 | Completado |
| 5. Coherencia de marca | CTA de header «Lista de espera» en las cinco páginas; copy de comunidad y FAQ sin tienda activa; nota de precios orientativos en producto | Completado |
| 6. Limpieza | Eliminadas reglas CSS del antiguo reproductor `.video`, animación `.eq` y handler `[data-video]` | Completado |
| 7. Documentación y Git | `.gitignore`, `.gitattributes` (EOL LF), `README.md`, `PLAN.md`, `AGENTS.md`, `SKILLS.md` | Completado |
| 8. Verificación final | Revisión en DevTools y commit inicial | Pendiente de Git local |

## 4. Decisiones clave

- **Breakpoint único en 900 px** para cabecera, navegación móvil, hero y ajustes de tema; se elimina la discrepancia previa con `980px`.
- **Hero móvil**: el altavoz pasa a `width: min(100%, 520px); max-width: 100%` para no desbordar ni invadir márgenes a 360–390 px.
- **Anotaciones**: `.annot__card` usa `width: max-content`, `max-width: clamp(118px, 24vw, 230px)`, `white-space: normal` y `overflow-wrap: break-word`; en móvil se reduce el padding y se mantienen dentro del viewport.
- **Marca conceptual**: se sustituye el lenguaje de e-commerce («Comprar», unidades vendidas, países con envío, prensa) por validación de prototipo, métricas de proyecto y lista de espera.
- **Vídeo**: se usa `<video controls playsinline>` con MP4 H.264/AAC y póster; el antiguo botón decorativo desaparece junto con su CSS/JS.
- **Codificación**: todos los textos se guardan en UTF-8 sin BOM y con salto LF; `.gitattributes` lo garantiza.

## 5. Criterios de aceptación

1. Las cinco páginas cargan sin errores de consola y comparten cabecera, navegación y footer coherentes.
2. No aparece scroll horizontal en 360, 390, 768, 900 ni 1440 px.
3. El altavoz del hero y las tres anotaciones de anatomía quedan dentro del viewport en 360 y 390 px.
4. El vídeo de `brand.html` se reproduce, muestra póster y permite búsqueda cuando el servidor admite `Range`.
5. El CTA del header dice «Lista de espera» y enlaza a `community.html#newsletter` en las cinco páginas.
6. No existe copy que afirme ventas, envíos o tienda activa.
7. No quedan referencias a `.video`, `.eq`, `video__` ni `[data-video]`.
8. Los archivos de texto no contienen U+FFFD, BOM ni CRLF.

## 6. Verificación manual sugerida (DevTools)

- [ ] Abrir cada página en Chrome/Edge con consola limpia.
- [ ] Activar modo dispositivo y comprobar 360, 390, 768, 900 y 1440 px.
- [ ] Probar menú móvil a 360 y 390 px (abrir, cerrar, clic en enlace).
- [ ] Verificar hero de inicio a 360/390 px: altavoz centrado sin recortes laterales.
- [ ] Revisar anotaciones `.annot` en `#experiencia` a 360 y 390 px: sin solapes ni corte.
- [ ] Reproducir `images/aura-film.mp4` en `brand.html`, arrastrar la barra y comprobar póster.
- [ ] Revisar galería de marca: seis fotos con tono oscuro homogéneo.
- [ ] Comprobar foco de teclado en menú, FAQ, enlaces y formulario.
- [ ] Enviar el formulario con email inválido y válido.
- [ ] Verificar que los textos con acentos y «°» se muestran bien (sin caracteres de reemplazo).
