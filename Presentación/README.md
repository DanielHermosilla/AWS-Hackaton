# Memoria de presentación · ZMD Mobility · Grupo 13

**Actualización posterior: [handoff para el rediseño visual de las tres opciones](Handoff-Rediseño-Visual/README.md).** Diego no aprobó la calidad visual de los pitches. El relevo conserva prompts íntegros, memoria, preferencias, decks, skills y una [biblioteca visual navegable](Handoff-Rediseño-Visual/Biblioteca/INDICE.html). Incluye además una copia de `main@5d8745e` con benchmarks publicados después de la misión; no son nuevas corridas de esta sesión. [Paquete completo ZIP](ZMD-Handoff-Rediseño-Visual.zip).

**Empieza por el [reporte ejecutivo único](REPORTE-EJECUTIVO.md).** Reúne estado, bugs, pruebas, presentaciones, demo y decisiones para Dani. La misión final usa **`main@94a4e1d`**; la investigación anterior se conserva como fotografía de `9f03027`. Los cambios de software quedan aislados para revisión, sin merge ni push.

## Entrega de la misión final

| Necesidad | Abrir |
|---|---|
| Qué revisar al despertar | [Reporte ejecutivo A–J](REPORTE-EJECUTIVO.md) |
| Elegir pitch | [A · Impacto](Pitches/Pitch-A-Impacto.pptx) · [B · Innovación](Pitches/Pitch-B-Innovacion.pptx) · [C · Demo](Pitches/Pitch-C-Demo.pptx) |
| Guiones, PDF y diferencias | [Comparación de los tres pitches](Pitches/Comparacion-Pitches.md) |
| Preparar la demostración | [Demo y contingencia](DEMO-Y-CONTINGENCIA.md) |
| Bugs y patches | [QA](QA-FINAL.md) · [Integración](INTEGRACION-FINAL.md) |
| Mejoras en orden de valor/factibilidad | [Matriz de decisión](MEJORAS-PARA-REVISION.md) · [Explicaciones y plan para Daniel](FICHAS-PRODUCTO.md) |
| Versiones, sesiones y evidencia | [Coordinación](COORDINACION-FINAL.md) · [Auditoría de afirmaciones](../.local/final-convergence-20261016/coordinacion/CLAIMS-AUDIT.md) |

La ejecución actual guardada atiende 20/20 y pasa las comprobaciones, con energía estimada y cierre por tiempo. AWS devolvió sesión vencida y el preparado completo de históricos superó 15 minutos: usar la contingencia y revisar esas condiciones antes de exponer. El reporte distingue estas limitaciones de los defectos de software corregidos en worktrees.

## Investigación anterior conservada

Investigación consolidada el **16 de octubre de 2026**, America/Santiago, antes de la misión final. Su versión elegida expresamente por Diego fue **`origin/main@9f030276d6c92502dafc66eccc2ea9150ce8116f`**. No confundirla con el `main` actual ni con el checkout `codex/webapp`.

Esa fase se limitó a investigación: no modificó producto, creó diapositivas ni ejecutó la auditoría final. No invocó AWS. La memoria esencial se guardó primero y después se consolidó con los hallazgos.

## Qué leer

| Orden | Documento | Uso |
|---|---|---|
| 1 | [MEMORIA-ESENCIAL.md](MEMORIA-ESENCIAL.md) | Decisiones para competir: reglas, versión, evidencia y riesgos |
| 2 | [MEMORIA-MAESTRA.md](MEMORIA-MAESTRA.md) | Fuente canónica para retomar el proyecto sin repetir la investigación |
| 3 | [EVALUACION-Y-ESTRATEGIA.md](EVALUACION-Y-ESTRATEGIA.md) | Rúbrica, matriz de evidencia, jurado, pitch y traspaso |
| 4 | [PENDIENTES.md](PENDIENTES.md) | Incógnitas que cambian decisiones y orden propuesto de la siguiente fase |
| 5 | [MODELO-MATEMATICO.md](MODELO-MATEMATICO.md) | Defensa de formulación, preprocesamiento, BPC, heurísticas, LLM y certificados |
| 6 | [INVESTIGACION-ACADEMICA.md](INVESTIGACION-ACADEMICA.md) | 18 antecedentes relevantes, originalidad y límites |
| Consulta | [FUENTES.md](FUENTES.md) | URLs, revisiones, evidencia, hashes y límites de lectura |

## Referencias conservadas

- [Guía matemática simple](referencias/modelo-matematico-branch-price-evrp-llm.pdf): copia íntegra del archivo de Descargas, tres páginas; original conservado.
- [Formulación completa de main](referencias/formulacion-main-9f03027.pdf): nueve páginas, extraída del commit elegido. El PDF del checkout antiguo es diferente.
- [Proceso oficial de evaluación](referencias/proceso-evaluacion-oficial-2026-10-15.pptx): comunicación AWS del 15-10, cuatro diapositivas, incluidos el diagrama de selección y las condiciones excluyentes.

## Cómo continuar

Usar siempre **commit + instancia + configuración + modo + evidencia**. La documentación de un ensayo anterior no se convierte en una medición nueva. El código localizado no prueba que cada técnica se ejecutó en una corrida.

La clasificación común es: **OFICIAL**, **VERIFICADO EN EL PROYECTO** —documento, código, comportamiento o medición—, **RESPALDADO ACADÉMICAMENTE**, **INFERENCIA ESTRATÉGICA**, **HIPÓTESIS** y **DESCONOCIDO**.

Actualizar por consolidación, manteniendo estos documentos y sus fuentes. No añadir reportes por cada búsqueda. Los apoyos de investigación y pruebas quedan en `.local/presentation-research-20261016/`, ignorada por Git. No publicar datos, redes, resultados masivos ni credenciales.

La fase de investigación anterior terminó aquí. Su siguiente fase fue autorizada después mediante la misión final enlazada al comienzo; la selección de mejoras y la integración de patches siguen siendo decisiones de revisión.
