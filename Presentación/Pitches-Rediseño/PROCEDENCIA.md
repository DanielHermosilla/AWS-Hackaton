# Procedencia de recursos, cifras y datos

Versión final: `Pitch/index.html` (http://localhost:8765/Pitch) (V2 archivada en `_anteriores-html/V2/`). Las filas marcadas «archivo» se usan solo en `_anteriores-html/`.

Rediseño HTML del 16-10-2026. Los hashes de los 13 archivos usados están en `tools/assets-sha256.txt`. Todo se copió desde `Presentación/Handoff-Rediseño-Visual/` sin modificar los originales.

## Fotografías: contexto, no evidencia

| Archivo | Uso | Autor · licencia | Fuente | Límite |
|---|---|---|---|---|
| `assets/photos/T07.jpg` | V1 apertura | Chuq · CC BY-SA 4.0 | Wikimedia Commons: Nissan Leaf at an Evie Networks charging station in Campbell Town, Tasmania | Tasmania. No es la flota del caso ni un piloto ZMD. |
| `assets/photos/10-reparto-electrico-chile.jpg` | archivo | Igallards7 · CC BY 4.0 | Biblioteca chile-contexto-10 | Contexto chileno; sin relación con ZMD ni con CASE. La marca visible es solo identificación editorial. |
| `assets/photos/01-santiago-skyline.jpg` | V1 escala | Pablo García Saldaña · CC0 | Biblioteca chile-contexto-01 | Proyección. No se ejecutaron rutas en Santiago. |
| `assets/photos/T12.jpg` | archivo | Peter J Dunn, en nombre de la University of Warwick · CC BY-SA 4.0 | Biblioteca fotografia-transporte T12 | No corresponde a ZMD, CASE ni al escenario oficial. |

El crédito de cada foto también aparece en su slide. No se usaron imágenes generadas por IA en los decks.

## Capturas reales del producto

Todas provienen de `main@94a4e1d9fbaab94756b731661a30afb588a03061`, run `6018e0f3-7d95-4ceb-93f2-baa9ba977807`, modo estándar sin AWS (Biblioteca/producto). Se muestran completas o recortadas con `data-crop`; no se editaron píxeles ni cifras.

| Archivo | Slides |
|---|---|
| `ui-94a-mapa-20-20.png` | A6, C5 |
| `ui-94a-paradas-y-mapa.png` | C1, C7 (ampliación de la lista) |
| `ui-94a-historico-cargado.png` | C3 (ampliación de los supuestos) |
| `ui-94a-configuracion.png` | C4 (ampliación de los parámetros) |
| `ui-94a-datos-y-limites.png` | C8 (ampliación de la comprobación) |
| `ui-94a-inicio-resultados.png` | C10 |

Los mapas base de las capturas son © OpenStreetMap contributors y OpenMapTiles. La atribución se conserva.

## Dibujos nativos generados desde datos

`shared/data.js` se genera con `tools/prep_data.py` desde `Biblioteca/producto/datos/ui-94a-route-geometry-and-steps.json` (run 6018e0f3). Contiene:

- las coordenadas reales de 1 depósito, 20 locales y 60 cargadores (Ann Arbor);
- la geometría vial de las dos rutas, simplificada con Douglas–Peucker (tolerancia 0,0007 del lienzo normalizado);
- el perfil de batería por paso, con la distancia derivada de energía / 0,2 kWh/km (consumo supuesto de ese run);
- una muestra aleatoria (semilla 4) de 900 de los 1.994 cruces incluidos en la geometría guardada. Es decorativa e informativa, no la red completa.

Las animaciones del recorrido (A5, C6) reproducen ese resultado guardado. **No son cálculos en vivo** y así se rotulan.

## Cifras y su fuente

| Cifra | Fuente | Alcance |
|---|---|---|
| 20/20 · 14,863 kWh · 74,31 km · mínimo 2,88 kWh · gap 15,327 % · cota 12,585 · solver 10,2 s · petición 136 s · red en frío 273 s | `Biblioteca/producto/datos/ui-94a-result-summary.json` | run 6018e0f3, 94a4e1d, 0,2 kWh/km, sin AWS |
| 20/20 · 10,558 kWh · 67,34 km · greedy 14,026 kWh · 24,73 % · gap 0,227 % · 1 vehículo · ≈31,4 s desde CSV · 1,6075 kg CO₂ · USD 0,601 | `03-Repo-5d8745e/docs/benchmarks/2026-10-16/official-kpis.csv` y `resultados-presentacion.md` | main@5d8745e, 0,157 kWh/km por longitud, sin LLM; CO₂/USD con factores de Michigan |
| Evaluation 11,083 frente a 15,296 kWh · acceso 192,9 m | ídem | acceso supuesto, no verificado |
| 106.746 nodos → 81 servicios · 1,55 s | `resultados-presentacion.md` | Competition |
| Δ kWh AWS: +3,426 / +2,369 / −0,247 / −0,619 · 16/16 aceptadas · 0 respaldos · 11 ganan y 4 pierden frente a la fija | `resultados-presentacion.md`, tabla «AWS contra» | Cohorte C: 16 instancias sintéticas, 45 s |
| Caso 120 clientes: 4,07 s y 6,26 s de inferencia · window_waves → electric_local · 50,94 / 51,61 / 53,37 / 54,16 kWh · USD 0,02121 | `resultados-presentacion.md`, «Caso destacado» | Seleccionado a posteriori |
| Cobertura crossed: base 91,7 % (120) y 69,25 % (200); AWS solo ajuste 66,25 % (200) | `scalability.csv` | Dos instancias por tamaño |
| Pesos de la rúbrica | `Breaking_Barriers_ProcesoEvaluacion.pptx`, diap. 3–4 | Copia en la memoria (FUENTES.md) |

## Calles del mapa base

`shared/streets.js` lo genera `tools/prep_streets.py` a partir de calles de OpenStreetMap descargadas con Overpass (overpass-api.de, 16-10-2026 14:02 UTC). Hay 6.880 vías en cuatro clases: autopista, primaria/secundaria, terciaria y residencial. La respuesta cruda y la consulta están en `tools/raw/`. Licencia ODbL: © OpenStreetMap contributors, crédito visible en cada mapa. La proyección es idéntica a la de `shared/data.js`, y las rutas calzan sobre las calles con una mediana de 0,4–0,6 m (revisión en `revision/streets-check.png`).

## Matemática y caminos dominados

Las ecuaciones, restricciones, heurísticas y el criterio de dominancia vienen de `investigacion/MATEMATICA-PITCH.md`, extraído del motor (snapshot `5d8745e`), con su `archivo:línea`. Los valores de la animación de caminos (kWh y min) son de ejemplo, y así se rotula en la slide. Las cifras 106.746 cruces / 211.725 tramos → 81 servicios / 6.006 conexiones son del caso oficial documentado.

## La IA a escala (200, 400 y 800 clientes)

Fuente: `investigacion/datos/llm-escala-metrics.json`, entregado por Daniel el 16-10. Es un A/B pareado del motor estándar frente al guiado por Bedrock, con una instancia sintética por tamaño y 600 s de presupuesto. En cada corrida hubo 4 de 4 decisiones del LLM aplicadas. Cifras redondeadas en la slide:

- 200 clientes: 2,33 % menos energía con los mismos clientes.
- 400 clientes: primera cobertura total en 98,5 s frente a 184,5 s (1,9×).
- 800 clientes: 586 frente a 452 entregas (+29,6 %), es decir, cobertura de 73,25 % frente a 56,5 %.

Con n = 1 por tamaño, la conclusión «mientras más grande, más aporta» es una tendencia observada, no una prueba general. En 200 clientes, la primera cobertura total fue más lenta con LLM (21,3 s frente a 16,3 s); está en las notas del orador.

## Pricing animado

Los valores de rutas y de costo reducido son ilustrativos. La fórmula es la del motor: `route_solver.py:313-318`.

## Guías de pitch

`investigacion/GUIDELINES-PITCH.md` resume YC, Sequoia, Kawasaki, Duarte, Jobs/Gallo, TED, Presentation Zen y consejos de jueces de hackatones, con sus enlaces.

## Software de terceros (incluido para funcionar sin internet)

- **reveal.js 5.1.0** (MIT): `vendor/reveal/LICENSE`.
- **KaTeX 0.16.11** (MIT): `vendor/katex/LICENSE`, para renderizar las ecuaciones sin conexión.
- **Motion 14.2.0**: el mismo archivo que usa `webapp/vendor/motion/`; licencia en `vendor/motion/MOTION-LICENSE.md`.
- **Marca ZMD Mobility**, opción 44 «Batería en marcha»: SVG originales de `06-Memoria-Profunda/identidad-aprobada/svg/`, sin modificar.

## Código QR de la slide «Gracias»

`assets/brand/qr-zmd-app.svg` es un QR vectorial regenerado con la librería `qrcode` (corrección de errores M) a partir del contenido que se decodificó del QR entregado por Diego: `https://1arb0zuuwj.execute-api.us-east-1.amazonaws.com/login.html`. El original está en `tools/raw/qr-original.png`. El 16-10, la URL respondió HTTP 200 con la página «Acceso · ZMD Mobility». Se comprobó que el QR renderizado en el PDF decodifica a esa misma URL. Es un endpoint de Amazon API Gateway en us-east-1; no se verificó qué servicio corre detrás.
