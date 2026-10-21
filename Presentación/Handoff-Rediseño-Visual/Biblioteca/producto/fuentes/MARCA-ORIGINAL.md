# ZMD Mobility · paquete de identidad 1.0

**Logo elegido: 44 · Batería en marcha. Aprobación de Diego Caballero: 15-10-2026.**

Una batería horizontal con un gesto de avance. El dibujo identifica a ZMD Mobility; no es un nivel de carga, un botón de reproducción ni un resultado energético. ZMD Mobility es la consultora; CASE es la empresa del desafío.

Abrir [index.html](index.html) para ver las variantes, sus usos y las descargas. El SVG es el formato principal para la web.

## Qué archivo usar

| Uso | Archivo | Tamaño del lienzo |
|---|---|---|
| Cabecera clara | `svg/logo.svg` | 272 × 64 |
| Cabecera oscura | `svg/logo-inverse.svg` | 272 × 64 |
| Firma original, documentos o portada | `svg/signature.svg` | 192 × 84 |
| Firma original sobre noche | `svg/signature-inverse.svg` | 192 × 84 |
| Sidebar o marca pequeña | `svg/symbol.svg` / `svg/symbol-mint.svg` | 96 × 96 |
| Una tinta | Sufijos `-black.svg` o `-white.svg` | Según composición |
| Símbolo tinta | `svg/symbol-ink.svg` | 96 × 96 |
| Símbolo inline que hereda el color | `svg/symbol-currentcolor.svg` | 96 × 96 |
| Programa que necesita imagen | `png/` | PNG sRGB transparentes |
| Presentaciones o intercambio vectorial | `pdf/zmd-mobility-artwork.pdf` | Cuatro páginas, RGB |
| Icono de pestaña | `icons/favicon.svg` y `icons/favicon.ico` | SVG; ICO 16/32/48 |
| Marcador Apple | `icons/apple-touch-icon.png` | 180 × 180 |
| Iconos de app | `icons/icon-192.png`, `icon-512.png` | 192 y 512 |
| Recortes de app | `icons/icon-maskable-192.png`, `icon-maskable-512.png` | 192 y 512 |
| Vista al compartir | `png/social-card-1200x630.png` | 1200 × 630 |
| Editar texto o composición | `source/*-text-editable.svg` y `source/fonts/` | Manrope original incluida |

Los PNG del logo compacto vienen en 544, 1088 y 2176 px de ancho; la firma, en 768 y 1536; el símbolo, en 256, 512 y 1024. Son transparentes salvo los iconos de app y la tarjeta social, cuyos fondos forman parte del uso.

Los SVG de publicación contienen trazados y formas reales, sin raster, scripts, fuentes enlazadas ni recursos remotos. `currentColor` hereda el color de la página cuando el SVG está insertado **inline**; un `<img>` no hereda el CSS del padre dentro del archivo.

## Composición y protección

La **firma** conserva la disposición de la candidata elegida, con el nombre en dos líneas y un lienzo ajustado. El **logo compacto** dispone el mismo nombre en una línea para cabeceras bajas; reutiliza los mismos trazados y el símbolo no se redibuja.

- Logo compacto: **204 × 48 px** recomendado; **170 × 40 px** como reducción prevista para cabecera. Por debajo, usar el símbolo y un nombre accesible.
- Firma: **192 × 84 px** recomendado; reducción prevista de **144 × 63 px**.
- Símbolo en interfaz: **24, 32 o 40 px**. En sidebar, usar 32 px dentro de un enlace de 48 × 48 px.
- Protección mínima: **un cuarto de la altura del cuerpo de la batería**, equivalente a 13 unidades del dibujo original. Medir desde el contorno visible. Las composiciones incluyen protección; revisar también el contenedor del símbolo. Los favicons son una excepción por su lienzo restringido.
- Mantener la relación de aspecto. Evitar estirar, rotar, recortar, añadir sombras, contornos o degradados, rellenar el hueco o separar el gesto de avance.

Estos tamaños son decisiones de producción verificadas en la vista de usos de este paquete, no una regla universal para cualquier soporte.

## Color

| Función | sRGB |
|---|---|
| Símbolo principal | `#08795F` |
| Nombre sobre claro | `#19332C` |
| Papel | `#F5F6F1` |
| Fondo noche | `#14251F` |
| Símbolo sobre noche | `#88E1BD` |
| Nombre inverso | `#F4F7F3` |
| Una tinta | `#000000` o `#FFFFFF` |

Elegir la versión según el **fondo real del componente**, no sólo la preferencia del sistema. El favicon SVG sí se adapta a `prefers-color-scheme`. Para una fotografía o un mapa, usar una superficie clara u oscura estable detrás de la marca.

La paleta de identidad no reemplaza automáticamente los colores de rutas, alertas, selección o estados del motor. El nombre en el logo usa Manrope convertida a trazados; la interfaz puede conservar su tipografía actual.

## Aplicación web

[integration/HTML.md](integration/HTML.md) contiene los fragmentos preparados para `explorations/webapp/`, nombres accesibles, favicon y ejemplos de fondo oscuro. [brand.css](integration/brand.css) añade sólo clases y variables `zmd-brand`. [brand-assets.js](integration/brand-assets.js) expone URLs para módulos JS sin introducir un framework.

`integration/manifest-icons.json` contiene **sólo las entradas de iconos** para fusionarlas con el manifest de la aplicación si existe. Las rutas del ejemplo suponen que ese manifest vive en `explorations/webapp/`; ajustarlas a la ubicación real y respetar el prefijo de despliegue. No reemplazar un manifest completo ni modificar `start_url`, alcance, identidad o comportamiento offline como efecto secundario del logo.

La tarjeta social requiere una URL pública absoluta al integrarla en los metadatos del sitio desplegado. El paquete entrega la imagen; no inventa el dominio ni la URL de producción.

## Fuente editable y procedencia

`source/original/` conserva los tres archivos de la candidata elegida sin modificar sus bytes. `source/symbol-master.svg` preserva la geometría canónica. `source/approved-concept.json` y `source/attribution.json` enlazan el dibujo a la respuesta efectiva de Opus.

Los archivos `*-text-editable.svg` requieren **Manrope**, incluida en `source/fonts/` con su licencia **SIL OFL 1.1**. Instalar esa fuente para editar texto en un editor vectorial. Para publicar o compartir el logo terminado, usar los SVG con letras en trazados de `svg/`; no dependen de que el receptor tenga la fuente.

Autor del concepto y símbolo: **Claude Opus 5.5, esfuerzo medium, mediante Kiro**. Codex preparó la composición compacta, archivos, ejemplos y comprobaciones. El símbolo aprobado permanece sin cambios.

## Verificación

El informe [qa/verification.json](qa/verification.json) registra los archivos finales comprobados: fidelidad geométrica, estructura vectorial, transparencia, resoluciones, ICO, área segura de los iconos maskable, PDF, recursos de la vista y sus tamaños. Las capturas permiten revisar las formas a escala real y sobre ambos fondos.

`asset-manifest.json` enumera cada archivo distribuido con SHA-256. `brand-tokens.json` conserva colores, proporciones y medidas para la integración.

## Fuentes técnicas

Consultadas el 15-10-2026. Estas fuentes describen formatos; la elección del logo procede de Diego.

- [MDN: rel=icon](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel#icon).
- [W3C: Web App Manifest, iconos y área segura maskable](https://www.w3.org/TR/appmanifest/).
- [Apple: web clip icons](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html).
- [W3C: alternativas para imágenes funcionales](https://www.w3.org/WAI/tutorials/images/functional/).
