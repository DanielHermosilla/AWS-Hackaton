# ZMD Mobility · Pitch final (HTML)

El pitch final es **`Pitch/` (http://localhost:8765/Pitch)**. Su guion está en `guiones/Guion-Pitch.md` y el PDF de contingencia en `pdf/Pitch.pdf`. La versión 2 («El motor») y las A/B/C anteriores están archivadas en `_anteriores-html/`.

## Cómo presentar

1. Abrir `index.html` o `Pitch/` (http://localhost:8765/Pitch) en Chrome. Funciona sin internet: reveal.js, Motion, KaTeX, calles, imágenes y datos van incluidos.
2. Teclas: `F` pantalla completa, `S` vista del orador con el guion, `Esc` vista general.
3. Si una animación falla, añadir `?static` a la dirección. Como contingencia, usar los PDF de `pdf/`.
4. Si el navegador bloquea archivos locales, servir la carpeta: `python3 -m http.server 8765 --directory "Presentación/Pitches-Rediseño"`.

## Qué cambió en esta ronda (feedback de Diego y Dani)

- **Mapas:** se dibujan sobre las calles reales de OpenStreetMap, con el estilo del mapa de la aplicación (pines numerados, depósito con icono, tarjetas de vehículo y resumen superior). Ya no son nubes de puntos.
- **Dani:** la animación muestra el grafo de servicios, los muchos caminos entre dos puntos y cómo se descartan los dominados (por batería y tiempo, como en el motor). Hay una slide con las ecuaciones fundamentales de Branch-and-Price (maestro de entregas, maestro de energía, pricing y batería por tramo), las heurísticas con su nombre real y las demás restricciones soportadas en letra pequeña.
- **Equipo:** solo nombres, sin roles, y se agrega a Máximo Orellana.
- **Capturas:** «Captura real de la aplicación · plan guardado del caso oficial», en lugar de IDs de versión o de ejecución. Los IDs se mantienen solo en las notas del orador y en `PROCEDENCIA.md`.
- **Portada de pantalla completa del producto:** eliminada. El producto aparece recortado a lo que importa (lista de paradas y mapa).
- **Estructura:** sigue las guías de `investigacion/GUIDELINES-PITCH.md`: apertura sin jerga, una idea central repetida, la demo como clímax, cifras con su referencia y cierre con una petición.
- **Última ronda:** el modelo y el pricing quedaron en una sola slide animada (el maestro elige, el pricing propone y solo entran rutas con costo reducido negativo), con dos ecuaciones en negrita. Se agregó la slide «la IA a escala» (datos de Daniel) y un cierre «Gracias» animado antes de los respaldos.
- Las versiones A/B/C anteriores quedan archivadas en `_anteriores-html/`.

## Carpetas

| Ruta | Contenido |
|---|---|
| `pdf/` | PDF de cada versión (estado final de cada slide) |
| `guiones/` | Texto oral, tiempos, acciones de demo, versiones de 3 y 7 min, preguntas y datos pendientes |
| `investigacion/` | Guías de pitch y matemática del motor con fuentes |
| `revision/` | PNG por slide y hojas de contacto |
| `shared/` | `deck.css`, `deck.js` (mapa, batería, recorrido, movimiento), `parts.js` (diagramas, ecuaciones, respaldos), `data.js` y `streets.js` |
| `tools/` | `prep_data.py`, `prep_streets.py`, `export.sh` y `contact.sh` |

## Verificación

- Exporté los dos PDF y revisé cada slide en PNG.
- En el navegador comprobé que se dibujan las calles, que el recorrido animado avanza y que la animación de caminos dominados termina en su veredicto, sin errores de consola.
- **Pendiente:** ensayar en el proyector real y cronometrar en voz alta.
