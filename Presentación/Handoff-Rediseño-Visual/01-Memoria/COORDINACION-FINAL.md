# Convergencia final · coordinación

Inicio: **16-10-2026, 02:11 America/Santiago**. Cierre: **03:02**. Responsable: sesión madre «ZMD Features Implementation». Las cuatro sesiones terminaron con entregables y evidencia. Entrada recomendada: [reporte ejecutivo único](REPORTE-EJECUTIVO.md).

## Versión y aislamiento

Base congelada: **`origin/main@94a4e1d9fbaab94756b731661a30afb588a03061`**, verificada por remoto y Git a las 02:14. Incluye `bc4609e`, la reparación del solver y la campaña de evidencias. La memoria anterior sigue describiendo expresamente `9f03027`: se conserva como antecedente, sin atribuirle funciones ni mediciones posteriores.

El checkout principal continúa en `codex/webapp@a372d03`, sin modificaciones de producto. El worktree anterior `features-review` continúa en `codex/features-implementation@bc4609e`. No se cambia su rama. El remoto ya no anuncia `master`; esta misión no recrea ni publica ramas principales.

Snapshot de consulta, sin edición de producto: `../.local/final-convergence-20261016/main-94a4e1d/`. A y B usarán worktrees propios desde la misma base; sus commits serán propuestas sin merge ni push. Solver, contratos, backend y comportamiento operacional requieren revisión de Dani antes de integrarse.

## Frentes y propiedad

| Frente | Objetivo y herramientas | Propiedad de archivos y entregables | Dependencias |
|---|---|---|---|
| A · QA | Navegador real, casos adversariales, coherencia visual y regresiones; parche frontend acotado si corresponde | Worktree A; `QA-FINAL.md`; evidencia privada `A/` | Comparte reproducciones con B; no modifica backend/solver |
| B · Integración | Cinco recorridos E2E, contratos, resultados, AWS/fallback y demo reproducible | Worktree B; `INTEGRACION-FINAL.md`, `DEMO-Y-CONTINGENCIA.md`; evidencia `B/` | Comparte datos/resultados seguros con C; no cambia el motor principal |
| C · Pitch | Tres PowerPoints editables, guiones, fuentes y revisión visual/narrativa/técnica | `Pitches/`; evidencia `C/` | Empieza con memoria y versión congelada; incorpora resultados de A/B |
| D · Producto | Inspección UX, valor CASE, impacto/factibilidad y recomendaciones sin implementación | `MEJORAS-PARA-REVISION.md`; fichas compactas y evidencia `D/` | Informa a C qué existe y qué es propuesta |
| Madre | Fuentes oficiales, arbitraje de alcance, revisión cruzada, síntesis ejecutiva | Este archivo, `REPORTE-EJECUTIVO.md`, índice README y adenda de versión | Consolida evidencia, no integra parches automáticamente |

Las cuatro sesiones Astra Ultra concluyeron su trabajo. Hubo revisiones independientes con hallazgos y correcciones verificadas; no se contabilizó la mera apertura de una sesión como entrega.

| Sesión | ID | Directorio |
|---|---|---|
| ZMD Final A — QA y depuración | `01a14323-5337-7060-817c-0e2f98ca317b` | `/Users/caballero/.codex/worktrees/7090/AWS-Hackaton` |
| ZMD Final B — Integración y demo | `01a14323-9064-7b42-8855-adfe8bf5fc98` | `/Users/caballero/.codex/worktrees/5dcc/AWS-Hackaton` |
| ZMD Final C — Laboratorio de pitch | `01a14323-dbd3-7381-b8d2-ffa22758a0b9` | `/Users/caballero/Documents/Codex/2026-10-16/zmd-final-pitches` |
| ZMD Final D — Producto y UX | `01a14324-2d4d-75f2-bb68-5673055cf51e` | `/Users/caballero/Documents/Codex/2026-10-16/zmd-final-producto` |

Madre: `01a1415b-d61e-7a51-b306-2ef1441f7bf0`. Host de todas: `local`. La misión autoriza coordinación interna. Preferir mensajes con hallazgos o dependencias concretas, sin duplicar preguntas ni informes.

## Recursos y coordinación

- Evidencia pesada: `../.local/final-convergence-20261016/{A,B,C,D,coordinacion}/`; documentos ejecutivos aquí. No publicar datos ni credenciales.
- Puertos propuestos A **4351**, B **4352**, previa comprobación. No detener servidores ajenos. Máximo dos procesos SCIP simultáneos, presupuestos acotados y un hilo en pruebas concurrentes.
- Red local reutilizable en lectura: `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/artifacts/network/competition_delivery.graphml`. Datos originales de `data/` o `data/raw/`, sin modificación.
- A corrige solo frontend; B corrige solo puentes/contratos en su rama si encuentra un caso reproducible. Todo defecto matemático se reduce y documenta para Dani. Coordinar antes de cruzar esa propiedad.
- Cada reporte distingue revisión estática, simulación, ejecución real, evidencia previa y prueba AWS efectiva. Nunca derivar mejora causal de una sola corrida.
- Si falta una decisión, registrar una alternativa reversible y continuar. No esperar respuestas del usuario dormido.

## Orden y puntos pendientes

P0: reproducibilidad de demo, errores de datos/integración, contingencia y un pitch completo. P1: otros dos pitches, guiones y respaldo técnico. P2: recomendaciones y acabado opcional.

Reverificar agenda oficial: cierre 10:15, preevaluación 12:00, pitch 15:00; conservar 10:15 como límite conservador mientras exista discrepancia con «mediodía». Duración de pitch aún desconocida: hipótesis de trabajo **5 minutos**, recortable a 3 y ampliable a 7; nunca presentarla como regla oficial.

Preguntas para despertar: protocolo/duración de entrega, elegibilidad de bonificación y aprobación de patches concretos. Ninguna detiene investigación, pruebas aisladas o creación de presentaciones.

## Comprobaciones de la madre

- **Fuentes oficiales reconsultadas a las 02:21:** Taurus mantiene 10:15 / 12:00 / 15:00 / 16:30; UChile conserva la referencia menos precisa al mediodía. El PPTX oficial AWS descargado de nuevo coincide exactamente con la copia de memoria (`acff373b…c0d0`). Confirma tres condiciones excluyentes —demo funcional, GenAI en AWS y respuesta al desafío—, pesos 25/25/20/15/15 y UX usable, accesible e inclusiva. No confirma duración del pitch ni elegibilidad del bonus. Evidencia: [registro HTTP](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/official-fetch.json) y [texto extraído](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/evaluacion-oficial.txt).
- **Auditor independiente de afirmaciones:** revisó actas actuales, código pertinente y disponibilidad de originales. [Ledger de evidencia](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/CLAIMS-AUDIT.md). El ensayo AWS documenta intervención, pero no una mejora del LLM; los originales de varios ensayos nuevos no están aquí. Las 960 corridas son un plan. La nueva demo B será evidencia local independiente.
- **Contención observada:** equipo con 8 GB y varias tareas externas activas. La preparación vial fría superó 240 s y terminó después del timeout del navegador de prueba. No atribuirlo automáticamente al solver. Priorizar un único preparado pesado (B), reducir navegadores propios ociosos y conservar tiempos frío/caliente por separado. No interrumpir procesos de otras tareas.
- **Primera demo vial actual comprobada:** B guardó `6018e0f3-7d95-4ceb-93f2-baa9ba977807`: 20/20, dos rutas, 14,862896927 kWh estimados, 74,314484637 km, consumo supuesto 0,2 kWh/km, sin AWS. Entregas máximas probadas; energía detenida por tiempo con gap 15,327 %. La madre contrastó ocho propiedades de proyección y aritmética, todas favorables, sin ejecutar otra resolución: [verificación independiente](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/independent-demo-parity.json). La captura del mapa y los datos coinciden.
- **A cerrado:** 17 recorridos principales, siete resultados reales contrastados, 161 tests JS, revisión crítica de carreras asíncronas. Tres P2 corregidos en `cf61b82` y `15ce5b7`; un texto heredado de tiempo operacional queda abierto. Worktree limpio, servidor QA detenido. No merge ni push. [Informe](QA-FINAL.md).
- **B cerrado:** cinco recorridos E2E ejecutados, siete resultados auditados, replay explícito y paquete de demo verificado. El histórico cargó, pero la preparación agotó 900 s; un intento Converse real devolvió token vencido. Parche aislado `be228a4` para capacidades/documentación; limpio, sin merge/push. Servidores propios detenidos. [Integración](INTEGRACION-FINAL.md) y [demo](DEMO-Y-CONTINGENCIA.md).
- **C cerrado:** tres PPTX editables, tres PDF y guiones completos; 37 diapositivas revisadas, ocho principales por propuesta, respaldos ocultos. A recomendada para jurado mixto. Verificación estructural independiente de la madre y referencias/cifras contrastadas; PowerPoint de exposición y ensayo oral quedan al equipo. [Comparación](../02-Pitches-Anteriores/Comparacion-Pitches.md).
- **D cerrado:** seis propuestas ordenadas, fichas para Diego/Dani, evidencia actual del resumen de 2.166 pasos y revisión independiente de valor/esfuerzo. Sin cambios del producto; servidor y navegador propios cerrados. [Matriz](MEJORAS-PARA-REVISION.md).
- **Cierre de integridad:** fuentes remotas siguen en `main@94a4e1d`; A/B conservan ramas limpias separadas. Presentación es el único directorio nuevo visible en el checkout principal. [Verificación de entregables y enlaces](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/delivery-verification.json). No se integraron los tres patches entre sí, ni se publicó software o datos.
