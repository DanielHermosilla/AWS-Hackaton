# Revisión visual independiente de los pitches ZMD

Fecha: 16 de octubre de 2026. Revisor independiente de la autoría.

## Estado y alcance

**Aprobación visual de las versiones finales A-r4, B-r5 y C-r5.** Se inspeccionaron individualmente las 37 imágenes finales importadas desde los PPTX: A-r4 tiene 12 diapositivas, B-r5 tiene 13 y C-r5 tiene 12. Todas tienen resolución 1920 × 1080. No quedan defectos bloqueantes de recorte, solape, visibilidad o ajuste. Se registra una observación menor de legibilidad sobre la captura de C5.

Cada PNG se abrió individualmente con detalle original. La aprobación no se basa en hojas de contacto. El inventario exacto con nombres, dimensiones y SHA-256 está en `visual-reviewed-final-manifest.json`, junto a este informe. A y C tienen ocho diapositivas principales y cuatro de respaldo; B añade como quinto respaldo la regresión de seis casos, en B13.

También se inspeccionaron A-r1, A-r2 y B-r2, con doce diapositivas por pase, y C-r3/1–8. Esos pases se conservan como historial de correcciones y no son los entregables aprobados. Los renders previos pudieron contener errores de GPU según la autoría.

Criterios: recortes, superposiciones involuntarias, saltos de línea, tamaño de texto, contraste, orden de lectura, conectores, legibilidad de capturas, márgenes, coherencia de Arial y de la identidad blanco/verde oscuro. Las capturas deben mostrar evidencia real sin cortar el contexto necesario ni exponer secretos. Las cifras y afirmaciones corresponden a la revisión de evidencia, no se revalidan visualmente.

## Alcance real del finalizador

Se leyeron `style_guidelines.md`, `references/finalization.md`, `references/implementation.md`, `references/native_evidence.md` y los helpers instalados de Presentations.

- `verifyArtifactToolImport` importa el PPTX, comprueba el número de diapositivas y confirma que los bytes importados no cambiaron. No renderiza ni demuestra fidelidad visual.
- Los validadores de tabla y gráfico editables son específicos para esos objetos. No hay una comprobación equivalente que certifique la editabilidad de los diagramas. Los diagramas deben conservar nodos, textos y conectores como objetos de la diapositiva; puede verificarse su presencia en OOXML y, si está disponible, en una copia abierta en la aplicación de destino.
- `render_slides.py` importa y renderiza mediante `@oai/artifact-tool`; no es un render independiente de PowerPoint o LibreOffice. No autoriza afirmar que el deck fue probado en PowerPoint.
- El helper `convert_to_pdf` compone un PDF a partir de los PNG renderizados. Ese PDF sirve como vista, pero no conserva texto o diagramas editables.
- La finalización debe usar los recuentos definitivos: A 12, B 13 y C 12. La política de fuentes debe declarar Arial con base `design`, porque la autoría eligió esta fuente; no se debe atribuir al usuario esa decisión.
- El candidato y el archivo final deben estar dentro de `workspaceDir`, con nombres distintos. El finalizador no sobrescribe el archivo final. El recibo privado debe quedar fuera del directorio de salidas.
- Toda corrección que afecte el deck requiere un nuevo render de las diapositivas afectadas y una revisión de coherencia del conjunto. Aprobar los validadores automáticos no aprueba la apariencia.

Fuentes locales inspeccionadas:

- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/style_guidelines.md`
- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/references/finalization.md`
- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/references/implementation.md`
- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/references/native_evidence.md`
- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/container_tools/artifact_tool_utils.mjs`
- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/container_tools/render_slides.py`
- `/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/container_tools/render_presentation.mjs`

## Registro de inspección

### A-r4: doce diapositivas finales

Inspección individual de `C/renders/A-r4/slide-01.png` a `slide-12.png`.

| Diapositiva | Inspección individual | Resultado final |
| --- | --- | --- |
| A1 | Portada, logo, titular, subtítulo y pie | Todo visible; jerarquía, contraste y márgenes correctos. |
| A2 | Tres cifras, contexto y retorno | Cifras y texto completos, sin recortes ni solapes. |
| A3 | Cuatro nodos del proceso, flechas y leyendas | Flechas hacia la derecha; leyendas simplificadas y legibles. C1 y P2 resueltos. |
| A4 | `20/20`, energía, captura real del mapa y límites | Cobertura mantiene el foco. Captura íntegra y leyenda de 14,863 kWh/gap 15,327 legible; pie de supuestos separado. P3 aplicado. |
| A5 | Dos decisiones Bedrock y momentos del controlador | Las dos decisiones dominan; tiempos secundarios. Texto y pie legibles. P1 aplicado. |
| A6 | Capacidad actual frente a medición de piloto | Columnas claras, texto completo y márgenes consistentes. |
| A7 | Entradas reemplazables y acuerdos del piloto | Numeración, columnas y texto legibles, sin solapes. |
| A8 | Cierre y equipo | Petición y nombres completos, con aire suficiente. |
| A9 | Objetivo lexicográfico y restricciones | Prioridades separadas, texto completo y legible. |
| A10 | Maestro, pricing, cortes y explicaciones | Conectores hacia la derecha y leyendas completas. C2 resuelto. |
| A11 | Tabla de comparación LLM y límites | Tabla y notas completas; densidad adecuada para respaldo. |
| A12 | Antecedentes y aporte aplicado | Columnas y referencias visualmente claras, sin recortes. |

### B-r5: trece diapositivas finales

Inspección individual de `C/renders/B-r5/slide-01.png` a `slide-13.png`.

| Diapositiva | Inspección individual | Resultado final |
| --- | --- | --- |
| B1 | Portada | Titular, subtítulo, logo, pie y número completos. C3 resuelto. |
| B2 | Gráfico de estados de batería, leyenda y explicación | Segmentos rectos, valores y leyenda legibles. P4 aplicado. |
| B3 | Prioridades de cobertura/energía y captura real | `20/20` visible, mapa íntegro y leyenda/valores separados. Sin solapes. |
| B4 | Flujo del motor y leyendas | Cuatro nodos completos; salida oscura “Plan revisable” visible. C4 resuelto. |
| B5 | Supervisor LLM | Diagrama, flechas y leyendas completos y legibles. |
| B6 | Resultado actual: cobertura, gap, plan, cota y límite | `20/20` y gap 15,327 claramente diferenciados; 14,863 kWh, cota 12,585 y límite de tiempo caben sin partir unidades. |
| B7 | Par sintético y próxima evaluación | Tabla y bloque de evaluación completos, sin solapes. |
| B8 | Cierre, escalabilidad y equipo | Petición principal, nota de escalabilidad y nombres separados; todo visible. |
| B9 | Objetivo y restricciones | Jerarquía clara, texto completo. |
| B10 | Pricing y gap | Flechas correctas, nodos y explicaciones legibles. |
| B11 | Comparación LLM | Tabla completa, sin recortes ni solapes. |
| B12 | Antecedentes y aporte | Columnas claras y contenido completo. |
| B13 | Regresión de seis casos | Barras, valores, leyenda y explicación legibles. La frase de gap > 0,5 % ya no deja una unidad aislada. C5 resuelto. |

### C-r5: doce diapositivas finales

Inspección individual de `C/renders/C-r5/slide-01.png` a `slide-12.png`.

| Diapositiva | Inspección individual | Resultado final |
| --- | --- | --- |
| C1 | Portada | Contenido completo, buen contraste y márgenes. |
| C2 | Preparación: cifras de entrada y captura de configuración | Captura completa; campos y valores legibles. Leve suavidad por ampliación, sin pérdida que impida entenderla. Pie separado de la imagen. |
| C3 | Cambiar, confirmar y recalcular | Diagrama íntegro, flechas a la derecha y leyendas claras. |
| C4 | Resultado: cobertura, energía, gap y captura del tablero | KPI principales legibles; captura conserva los resultados y retornos visibles. Sin recortes ni solapes. |
| C5 | Abrir una ruta: mapa, lista lateral y texto explicativo | Captura completa y composición correcta. La lista interna queda pequeña para lectura desde proyección; observación menor L1. |
| C6 | Dos decisiones Bedrock y detalle del controlador | Jerarquía clara, texto y pie completos. |
| C7 | Plan/supuestos, resumen y resultado | Diagrama completo y legible; pie separado. |
| C8 | Cierre | Petición, logo, equipo y número completos. |
| C9 | Objetivo y restricciones | Texto y jerarquía legibles, sin solapes. |
| C10 | Pricing y gap | Conectores y explicaciones completos. |
| C11 | Comparación LLM | Tabla y notas completas, sin recortes. |
| C12 | Antecedentes y aporte | Contraste, columnas y márgenes correctos. |

### Observación menor vigente

**L1 — C-r5, diapositiva 5: lectura del listado dentro de la captura.** La captura muestra la interfaz completa y permite entender mapa, orden y batería como conjunto. Los nombres y porcentajes de la lista lateral se reducen a un tamaño pequeño para leer desde proyección. No hay recorte ni pérdida de contenido. Si se espera que el público lea un porcentaje concreto, conviene acercar la lista durante la demo o incorporar un detalle ampliado de las primeras paradas. Es una limitación menor de lectura, no un bloqueo de la composición ni de la presentación.

Disposición comunicada por la autoría: el guion final de C presenta esta captura como vista general, sin pedir al público leer las filas pequeñas, e incluye un acercamiento opcional ensayado. Esta decisión cubre el uso previsto de la slide; no requiere modificar su composición.

## Historial de pases preliminares

### A-r1: composición preliminar

Se abrieron individualmente los doce PNG de `C/renders/A-r1/`, con detalle original. Es una versión previa a las capturas. La tipografía es legible, el contraste mantiene la identidad ZMD y los márgenes son consistentes. No se observan recortes de texto ni superposiciones involuntarias en estas doce imágenes.

| Diapositiva | Inspección individual | Resultado |
| --- | --- | --- |
| A1 | Portada, logo, titular de dos líneas, subtítulo y pie | Sin defecto de ajuste. La jerarquía y el contraste funcionan. |
| A2 | Tres cifras, explicación de retorno y pie | Sin defecto de ajuste. El salto final a “depósito.” es legible, aunque puede compactarse editorialmente. |
| A3 | Cuatro nodos del proceso, tres flechas y leyendas | Defecto de dirección: las flechas apuntan a la izquierda pese a que el flujo se presenta como datos, cálculo, comprobación y plan. |
| A4 | Resultado tipográfico, energía, comprobación y límites | Sin defecto de ajuste. `20/20` tiene el foco adecuado. Pendiente de revisar la composición con captura. |
| A5 | Dos momentos del controlador y explicación de decisiones | Sin recortes ni solapes. La jerarquía privilegia los segundos sobre la evidencia de dos decisiones aplicadas. Preferencia P1. |
| A6 | Comparación entre capacidad actual y medición de piloto | Sin defecto de ajuste. Los dos bloques se distinguen y el texto es legible. |
| A7 | Entradas reemplazables y tres acuerdos del piloto | Sin defecto de ajuste. Numeración, columnas y márgenes consistentes. |
| A8 | Cierre y equipo | Sin defecto de ajuste. Petición visible y nombres completos. |
| A9 | Objetivo lexicográfico y restricciones | Sin defecto de ajuste. Prioridades 1 y 2 claramente separadas. |
| A10 | Maestro, pricing, cortes y tres explicaciones | Sin defecto de ajuste. Las flechas apuntan a la izquierda: confirmar si representan realimentación deliberada. Véase C2. |
| A11 | Tabla de comparación y límites de interpretación | Sin defecto de ajuste. Es la slide más densa, pero el respaldo conserva texto y cifras legibles. |
| A12 | Antecedentes y aporte aplicado | Sin defecto de ajuste. Contraste y separación de columnas adecuados. |

### A-r2: reinspección completa

Se volvieron a abrir los doce PNG individuales. A3 y A10 ahora tienen las flechas hacia la derecha; C1 y C2 quedan resueltos en este render. A1, A2, A4, A5, A6, A7, A8, A9, A11 y A12 conservan el ajuste correcto. La observación P1 de jerarquía en A5 sigue siendo una preferencia pendiente; no bloquea la maqueta.

### B-r2: inspección completa

Se abrieron individualmente los doce PNG de `C/renders/B-r2/`, con detalle original.

| Diapositiva | Inspección individual | Resultado |
| --- | --- | --- |
| B1 | Portada | Solo se ve el logo y el fondo. Faltan titular, subtítulo, pie y número. C3. |
| B2 | Gráfico de estados de batería, leyenda y explicación | Etiquetas legibles y sin solapes. Recomendación P4 sobre curva suavizada. |
| B3 | Prioridades de cobertura y energía | Sin defecto de ajuste. |
| B4 | Flujo del motor y leyendas | El último nodo aparece vacío y blanco, sin “Plan revisable”. C4. Los tres nodos previos carecen del relleno pálido que se ve en el mismo sistema de A, aunque su texto sí es legible. |
| B5 | Supervisor LLM | Diagrama completo, flechas correctas, nodos y leyendas legibles. |
| B6 | Comparación de seis casos y límites | Barras, valores y leyenda legibles. El símbolo `%` queda aislado en la última línea de la explicación derecha. C5. |
| B7 | Par sintético y próxima evaluación | Tabla y texto legibles, sin solapes. |
| B8 | Cierre | Texto, logo, equipo y número completos. Sin defecto de ajuste. |
| B9 | Objetivo y restricciones | Sin defecto de ajuste. |
| B10 | Pricing y gap | Flechas a la derecha, texto completo, sin defecto de ajuste. |
| B11 | Comparación LLM | Tabla completa y legible, sin defecto de ajuste. |
| B12 | Antecedentes y aporte | Sin defecto de ajuste. |

### C-r3: pase interrumpido por nueva versión

Se abrieron C1–C8 individualmente. La composición preliminar es legible y C6 ya destaca las dos decisiones Bedrock por encima de los tiempos. Se detuvo el pase al recibir la instrucción de esperar la versión r4 con capturas y la importación final. C-r3 no recibe dictamen; C9–C12 no se contabilizan como inspeccionadas.

## Defectos históricos y resolución

**C1 — RESUELTO en A-r2. A-r1, diapositiva 3: dirección del proceso.** Las puntas de las tres flechas aparecían en el extremo izquierdo. El lector recibía visualmente `Plan → Comprobación → Búsqueda → Datos`, contrario al título y al orden de nodos. El nuevo render confirma la dirección corregida.

**C2 — RESUELTO en A-r2. A-r1, diapositiva 10: dirección por confirmar.** Las dos flechas también apuntaban a la izquierda. La autoría las corrigió a derecha en A-r2. El texto y los conectores permanecen legibles.

**C3 — RESUELTO en B-r5. B-r2, diapositiva 1: portada sin contenido.** Solo se veía el logo en la parte superior izquierda y el fondo verde. En el render final aparecen titular, subtítulo, pie de evento y número completos.

**C4 — RESUELTO en B-r5. B-r2, diapositiva 4: nodo final invisible.** La caja de salida del proceso aparecía blanca y vacía. El render final muestra el relleno oscuro y el texto “Plan revisable”; se ve todo el proceso.

**C5 — RESUELTO en B-r5, diapositiva 13. B-r2, diapositiva 6: porcentaje partido.** La regresión pasó al respaldo B13 y la frase se acortó. El número y la unidad ya no quedan separados en líneas diferentes.

**RESUELTO: capturas reales.** Se inspeccionaron las capturas incorporadas en A4, B3, C2, C4 y C5, además de los archivos de origen del manifiesto de assets. No se detecta un recorte que suprima el contexto de las afirmaciones visibles. La captura de ruta no muestra el retorno final; el texto de C5 se limita al contexto de las paradas y no atribuye ese retorno a la captura.

## Preferencias de composición

**P1 — APLICADO en A-r4/A5 y C-r5/C6: destacar las decisiones.** “2 decisiones Bedrock aplicadas” tiene la mayor jerarquía y los tiempos quedan como momentos secundarios del controlador.

**P2 — APLICADO en A-r4/A3: bajar el peso de la terminología interna.** La leyenda operacional simplificada facilita seguir el proceso; el detalle técnico permanece en el respaldo.

**P3 — APLICADO en A-r4/A4: preservar el foco al sumar la captura.** `20/20` sigue dominando, la energía queda subordinada y el mapa conserva su contexto.

**P4 — APLICADO en B-r5/B2: representar estados con segmentos rectos.** Las dos series usan segmentos rectos entre los estados discretos; los puntos, sus valores y la leyenda se leen correctamente.

## Dictamen

**A-r4, B-r5 y C-r5 quedan aprobados visualmente, con L1 como observación menor.** Las 37 diapositivas finales se inspeccionaron individualmente a resolución original. Las correcciones históricas están verificadas y no aparecen errores de contenido invisible en estos renders.

Este dictamen acredita la composición de los PNG importados revisados. No constituye una prueba de apertura en PowerPoint o Google Slides, no certifica por sí solo que los elementos sean editables y no sustituye la auditoría independiente de cifras, guiones, fuentes y afirmaciones. Si los PPTX o los PNG cambian después de este pase, deben reinspeccionarse las diapositivas afectadas.
