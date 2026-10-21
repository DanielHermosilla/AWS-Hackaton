# Recursos, memoria, skills y acceso al código

Raíz del paquete local: `/Users/caballero/Documents/AWS-Hackaton/Presentación/Handoff-Rediseño-Visual/`. Los enlaces siguientes son relativos para que funcionen después de extraer el ZIP. Los archivos históricos conservan también enlaces a evidencia local que no se redistribuye íntegra; el inventario distingue ambas cosas.

## Lectura y edición inmediata

| Necesidad | Recurso incluido |
|---|---|
| Encargo listo para otra LLM | [Prompt principal](PROMPT-PARA-LA-SIGUIENTE-LLM.md) |
| Cronología y versión actual | [Contexto](CONTEXTO-Y-ESTADO.md) |
| Comprobar que no se perdieron requisitos | [Matriz de conservación](REQUISITOS-CONSERVADOS.md) y [originales íntegros](00-Originales/) |
| Memoria ZMD Memory completa consolidada | [Memoria esencial](01-Memoria/MEMORIA-ESENCIAL.md), [maestra](01-Memoria/MEMORIA-MAESTRA.md), [evaluación](01-Memoria/EVALUACION-Y-ESTRATEGIA.md), [modelo](01-Memoria/MODELO-MATEMATICO.md), [literatura](01-Memoria/INVESTIGACION-ACADEMICA.md), [fuentes](01-Memoria/FUENTES.md), [pendientes](01-Memoria/PENDIENTES.md) |
| Entrega anterior y límites | [Reporte](01-Memoria/REPORTE-EJECUTIVO.md), [demo](01-Memoria/DEMO-Y-CONTINGENCIA.md), [QA](01-Memoria/QA-FINAL.md), [integración](01-Memoria/INTEGRACION-FINAL.md) |
| Decks para rehacer | [A](02-Pitches-Anteriores/Pitch-A-Impacto.pptx), [B](02-Pitches-Anteriores/Pitch-B-Innovacion.pptx), [C](02-Pitches-Anteriores/Pitch-C-Demo.pptx), [comparación](02-Pitches-Anteriores/Comparacion-Pitches.md) |
| Biblioteca navegable | [Galería](Biblioteca/INDICE.html), [catálogo](Biblioteca/CATALOGO.md) y manifiestos por colección |
| Código actual para inspección | [Snapshot completo](03-Repo-5d8745e/), [webapp](03-Repo-5d8745e/webapp/README.md), [contexto técnico](03-Repo-5d8745e/docs/ZMD-MASTER-CONTEXT.md) |
| Nuevos resultados, gráficos y datos | [Benchmark publicado](03-Repo-5d8745e/docs/benchmarks/2026-10-16/README.md), [resumen](03-Repo-5d8745e/docs/benchmark-results-2026-10-16.md), [método](03-Repo-5d8745e/docs/overnight-benchmark-method.md) |
| Fuentes de producción anteriores | [Generador](05-Produccion-Anterior/C/build/build-pitches.mjs), [revisión visual](05-Produccion-Anterior/C/reviews/visual-review.md), [contenido](05-Produccion-Anterior/C/reviews/content-review.md) |
| Identidad aprobada íntegra | [Paquete de marca](06-Memoria-Profunda/identidad-aprobada/README.md), [galería original](06-Memoria-Profunda/identidad-aprobada/index.html), [elección del usuario](06-Memoria-Profunda/DECISION-identidad.md) |
| Enunciado y referencias formales | [CASE original](01-Memoria/referencias/desafio-case-original.pptx), [pauta oficial](01-Memoria/referencias/proceso-evaluacion-oficial-2026-10-15.pptx), [guía simple](01-Memoria/referencias/modelo-matematico-branch-price-evrp-llm.pdf), [formulación histórica](01-Memoria/referencias/formulacion-main-9f03027.pdf), [formulación del snapshot](03-Repo-5d8745e/modelamiento.pdf) |

## Skills incluidas, sin depender de recordar su nombre

Se copiaron los paquetes completos pertinentes, con referencias y scripts disponibles. Consultar selectivamente, no ejecutar todas sus recetas por defecto. Una skill describe un método; no acredita que la herramienta, cuenta o dependencia exista en otra LLM.

| Skill | Archivo | Uso en este relevo |
|---|---|---|
| Presentations | [SKILL](04-Skills/presentations/SKILL.md) | Diseño, herramientas de presentaciones, edición y validación |
| pptx | [SKILL](04-Skills/pptx/SKILL.md) | OOXML/PPTX, editabilidad, gráficos, render y QA |
| zmd-apple-design | [SKILL](04-Skills/zmd-apple-design/SKILL.md) | Claridad y sobriedad adaptadas a ZMD |
| apple-design | [SKILL](04-Skills/apple-design/SKILL.md) | Tipografía, jerarquía y movimiento cuando aporte |
| impeccable | [SKILL](04-Skills/impeccable/SKILL.md) | Crítica de diseño, composición y refinamiento |
| zmd-project-context | [SKILL](04-Skills/zmd-project-context/SKILL.md) | Recuperar contexto sin confundir planes con acuerdos |
| zmd-map-ui | [SKILL](04-Skills/zmd-map-ui/SKILL.md) | Mapas, selección y sentido operativo |
| zmd-logo-creator | [SKILL](04-Skills/zmd-logo-creator/SKILL.md) | Comprender identidad/exportaciones; no reemplazar el logo aprobado |
| imagegen | [SKILL](04-Skills/imagegen/SKILL.md) | Material conceptual original si la capacidad está disponible |
| literature-review | [SKILL](04-Skills/literature-review/SKILL.md) | Verificar alguna afirmación académica nueva, sin repetir toda la revisión |
| pdf | [SKILL](04-Skills/pdf/SKILL.md) | Lectura y revisión visual de exportaciones |
| copywriting | [SKILL](04-Skills/copywriting/SKILL.md) | Titulares y concisión; no convertir el pitch en publicidad sin evidencia |

Las ubicaciones originales verificadas están en [origins.json](04-Skills/origins.json). Las instrucciones del usuario y de la herramienta anfitriona prevalecen ante recetas históricas incompatibles. No reinstalar skills solo porque el paquete está en una nueva carpeta.

## Acceso a la memoria extensa en esta máquina

La consolidación de **ZMD Memory** está íntegra dentro de `01-Memoria/`. Además existe una memoria histórica más extensa con clases, decisiones, transcripciones, investigaciones y exploraciones:

`/Users/caballero/Documents/AWS-Hackaton/.local/memoria-hackaton/`

Se inventariaron **1.510 archivos**, con ruta absoluta, tema y tamaño, en [inventario-memoria-completa.csv](06-Memoria-Profunda/inventario-memoria-completa.csv). Se conserva acceso a todos; no se copiaron indiscriminadamente datos y transcripciones al ZIP.

Rutas útiles del archivo histórico:

- `00-evento/`: presentación CASE, reglas, evidencias y aclaraciones.
- `01-electromovilidad/`: antecedentes energéticos.
- `02-aws/` y `03-kiro-aidlc/`: contexto AWS/herramientas.
- `06-transcripciones/GUIA.md`: clases y procedencia; no se debe asumir verificación acústica total.
- `10-planificacion/`: decisiones, confirmaciones y evaluaciones previas.
- `11-identidad/`: aprobación de la marca; su paquete final sí está incluido completo.
- `12-integracion-despliegue/`: investigación histórica de hosting e integración.

Los README históricos mencionan checkouts que fueron archivados y describen fases antiguas. La ruta principal vigente es `/Users/caballero/Documents/AWS-Hackaton`. No desarrollar sobre `.local/archive/` ni convertir recomendaciones antiguas en una nueva arquitectura.

Si la otra LLM funciona fuera de esta máquina, el CSV no le da acceso mágico a esos archivos. Tiene la memoria consolidada y los recursos copiados; para profundizar en una transcripción concreta se debe adjuntar solo el archivo pertinente. No subir el historial privado completo a una sesión pública.

## Repositorio y evidencia técnica local

| Recurso | Ruta absoluta original |
|---|---|
| Repositorio principal | `/Users/caballero/Documents/AWS-Hackaton` |
| Evidencia misión final | `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/` |
| Snapshot antiguo auditado | `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/main-94a4e1d/` |
| Investigación ZMD Memory | `/Users/caballero/Documents/AWS-Hackaton/.local/presentation-research-20261016/` |
| Producción completa de pitches | `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/C/` |
| Workspace de autoría anterior | `/Users/caballero/Documents/Codex/2026-10-16/zmd-final-pitches/` |
| Demo/visor guardado | `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/demo/` |
| Run vial de captura anterior | `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/results/road-competition-execution.json` |
| Worktree QA, no integrar por este encargo | `/Users/caballero/.codex/worktrees/7090/AWS-Hackaton` |
| Worktree integración, no integrar por este encargo | `/Users/caballero/.codex/worktrees/5dcc/AWS-Hackaton` |
| CSV originales | `/Users/caballero/Documents/AWS-Hackaton/data/raw/` |
| GraphML usado previamente | `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/artifacts/network/competition_delivery.graphml` |

Los originales masivos de la campaña nueva no se incluyen en Git. Los `source_path`/`result_path` de los CSV publicados pueden apuntar a archivos de la máquina del autor que no existen aquí. El paquete conserva tablas, figuras, decisiones seleccionadas y manifiestos publicados; no afirmar que contiene todos los logs crudos.

## Herramientas y reproducción

El generador anterior usa `@oai/artifact-tool` y rutas absolutas del runtime de Codex. Está incluido como fuente legible, **no como ejecutable portátil listo para otra máquina**. Hay que adaptar rutas y comprobar la dependencia, o reconstruir con la herramienta de presentaciones disponible. No necesitas reproducir su layout para conservar su contenido.

En esta instalación se usaron:

- Node: `/Users/caballero/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`
- Python: `/Users/caballero/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3`
- Python del solver anterior: `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/.venv/bin/python`

Verifica disponibilidad antes de ejecutar. Para una captura basta muchas veces la demo guardada. Para código nuevo, lee el README del snapshot y prepara un entorno aislado; abrir archivos no equivale a levantar el backend. No iniciar una campaña de 436 corridas ni llamadas AWS como parte automática del rediseño.

El snapshot no contiene credenciales. Los ejemplos de perfiles en documentos son configuración, no prueba de sesión autenticada. La cuenta del navegador tampoco equivale a acceso Bedrock.

## Qué contiene y qué no contiene el ZIP

Incluye el prompt, originales de los encargos, memoria consolidada completa, entregables previos, código versionado de `5d8745e`, benchmarks publicados, skills seleccionadas, identidad, biblioteca y manifiestos.

Conserva acceso local, pero no redistribuye íntegros: 1.510 archivos históricos, redes completas, eVED, entornos virtuales, cachés, credenciales, todo `.git`, logs masivos ni conversaciones privadas completas.

Las licencias y atribuciones de recursos se entregan con ellos. El archivo ZIP es un paquete de trabajo para el relevo; no constituye una publicación web ni una autorización para reutilizar cualquier imagen sin sus condiciones.
