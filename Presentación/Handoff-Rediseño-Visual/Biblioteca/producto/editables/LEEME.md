# Material editable y datos para reconstruir

## PowerPoint existente

Los tres originales editables permanecen en:

- `/Users/caballero/Documents/AWS-Hackaton/Presentación/Pitches/Pitch-A-Impacto.pptx`
- `/Users/caballero/Documents/AWS-Hackaton/Presentación/Pitches/Pitch-B-Innovacion.pptx`
- `/Users/caballero/Documents/AWS-Hackaton/Presentación/Pitches/Pitch-C-Demo.pptx`

El texto, las tablas, las formas y las conexiones son nativos. B conserva dos gráficos nativos con hojas XLSX. Los PNG de capturas son raster, aunque estén dentro de un PPTX.

## Código fuente de las slides

`build-pitches-original.mjs` es una copia íntegra de:

`/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/C/build/build-pitches.mjs`

Se incluye para recuperar datos y objetos, **no como plantilla visual obligatoria**. Contiene rutas absolutas que apuntan al trabajo anterior. Antes de ejecutarlo, copiarlo a otro directorio y cambiar todas las salidas para conservar los tres archivos originales. No ejecutar esta copia sin revisar esas rutas.

Funciones útiles:

- `engineDiagram`: diagrama de datos, motor, checker y salida.
- `timelineLLM`: dos decisiones del ensayo sintético anterior.
- `buildB`, gráfico `line`: batería del ejemplo didáctico.
- `buildB`, gráfico `bar`: regresión de desarrollo anterior.
- `table`, `chart`, `note`: tablas, gráficos y notas de procedencia nativos.

El runtime empleado fue `@oai/artifact-tool`, desde las dependencias de Codex. La skill de Presentations contiene la API y el flujo de revisión.

## Gráficos nativos extraídos del PPTX B

| Archivo | Contenido | Alcance |
|---|---|---|
| `chart1.xml` y `chart-data-snapshot-001.xlsx` | Saturación de batería. Serie primero regenerar: 6, 10, 6 kWh; primero consumir: 6, 2, 8 kWh. | Ejemplo didáctico. Capacidad 10 kWh, reserva 1 kWh. No es una corrida real ni un perfil de Leaf medido. |
| `chart2.xml` y `chart-data-snapshot-002.xlsx` | Regresión de cobertura C16/C24/C40/X16/X24/X40. Antes: 15/21/12/11/17/12. Reparado: 16/24/40/16/24/40. | Ensayo de desarrollo anterior, sin LLM. No atribuir a AWS ni mezclar con la campaña nueva de 436 corridas. |

Los XML son partes internas de OOXML. Para editar de forma normal, usar el PPTX. Las XLSX sirven como tablas compactas para reconstruir gráficos.

## Datos de las capturas reales

- `../datos/ui-94a-result-summary.json`: campos del resultado vial original, incluido run, fases y alcance.
- `../datos/ui-94a-routes.csv`: dos rutas, clientes atendidos, distancia y energía.
- `../datos/ui-94a-route-geometry-and-steps.json`: nodos y geometría, con los pasos de batería originales. Sirve para una visualización reproducible del resultado, no para volver a resolver.

La geometría de API se conserva sin transformación. Verificar el contrato antes de interpretarla; no asumir que el orden latitud/longitud de todos los campos equivale a GeoJSON.

## Benchmark nuevo

`../benchmarks-5d8745e/*.svg` mantiene la figura vectorial publicada. No equivale a un gráfico nativo de PowerPoint. Para cambiar jerarquía, fuentes o composición, reconstruir desde los CSV en `../datos/benchmark-5d8745e/` y la carpeta completa de evidencia que acompaña el handoff.

Cada figura conserva cohorte y comparador en `../manifest.json`. La publicación está en `5d8745e`, pero C fue medida sobre `a04a884` y D sobre el código congelado posteriormente identificado por `b38e5f2`. No describir esas mediciones como una nueva ejecución realizada al preparar la biblioteca.
