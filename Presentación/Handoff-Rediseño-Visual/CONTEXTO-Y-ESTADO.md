# Contexto y estado del relevo

Fecha: 16 de octubre de 2026, America/Santiago. Pedido vigente: preparar recursos y un handoff completo para que otra LLM mejore profundamente las tres presentaciones. No se rediseñan ni aprueban aquí los decks.

## Qué pidió Diego y qué cambió

Primero solicitó una memoria exhaustiva del desafío, evaluación, CASE, matemática, literatura y producto. Después autorizó cuatro frentes de convergencia: QA, integración, pitches y oportunidades de producto. La misión produjo tres presentaciones completas, pero **Diego rechazó su resultado visual**. Su feedback no rechaza la investigación ni pide sustituirla; exige mejorar cómo se muestra.

Por ello este paquete preserva los originales íntegros, memorias, PPTX/PDF/guiones, fuentes de producción y evidencia. Añade una biblioteca y un brief explícito de rediseño, sin atribuir al usuario preferencias nuevas inventadas por los agentes.

## Cronología que evita mezclar versiones

| Momento | Versión | Alcance |
|---|---|---|
| Memoria de investigación «ZMD Memory» | `9f030276d6c92502dafc66eccc2ea9150ce8116f` | Ocho documentos canónicos, bibliografía y formulaciones; una fotografía histórica |
| Misión final y tres pitches | `94a4e1d9fbaab94756b731661a30afb588a03061` | QA, integración, demo vial guardada, tres decks y propuestas |
| Checkout principal físico al preparar este relevo | `codex/webapp@a372d03efc270b0ac23769e5d4334c2d3f4144ff` | Antiguo; no es el main vigente |
| Remoto consultado durante este relevo | `5d8745e3faa90b9ae4aca541ad90f665c6974b3a` | Siete commits nuevos: benchmarks, mejoras del motor y mapa/variantes como flujo inicial |

Se ejecutó `git fetch origin main` para consultar fuentes; no se cambió la rama del checkout ni se integró software. El snapshot `03-Repo-5d8745e/` contiene los **351 archivos versionados** de ese commit. No contiene `.git`, entornos, credenciales, eVED original ni GraphML.

Las memorias anteriores se conservan sin falsificar sus fechas. Sus frases «fuera de main», «siguiente fase pendiente», «no hay estimaciones» o «sin ventaja LLM» deben leerse con su versión y contrastarse con fuentes posteriores.

## Qué se produjo en las tres opciones

| Opción | Relato anterior | Archivo | Estado |
|---|---|---|---|
| A | Entregar y volver con energía; impacto y CASE | `02-Pitches-Anteriores/Pitch-A-Impacto.pptx` | 8 slides principales + 4 respaldos |
| B | Buscar buenas rutas y saber qué está probado | `02-Pitches-Anteriores/Pitch-B-Innovacion.pptx` | 8 + 5; dos gráficos nativos con datos incrustados |
| C | Del caso al plan en una herramienta | `02-Pitches-Anteriores/Pitch-C-Demo.pptx` | 8 + 4; capturas y recorrido de producto |

Hay tres PDF, tres guiones y comparación. Se renderizaron 37 diapositivas y se revisaron estructura, contenido y cortes. Esa revisión técnica no equivale a aprobación estética: **el feedback posterior de Diego prevalece**. No se probaron en Microsoft PowerPoint ni en el proyector final durante esa misión.

Los guiones se prepararon para cinco minutos como hipótesis, con variantes de tres y siete. No se encontró una duración oficial confirmada. La recomendación previa de A era editorial, no aceptación del usuario.

## Evidencia antigua que permanece utilizable

Demo vial guardada `6018e0f3-7d95-4ceb-93f2-baa9ba977807`, base `94a4e1d`: 20/20 entregas, dos vehículos activos, 14,862896927466371 kWh, 74,31448463733186 km, regreso y validación favorables; sin recargas. Máximo de entregas probado, energía terminada por tiempo, gap 15,327 %. Modo estándar, sin AWS, consumo supuesto 0,2 kWh/km, capacidad útil supuesta 24 kWh, reserva 2,4 kWh y SoC 60 %.

No es energía medida en terreno. La captura 14,9 y la cifra de slides 14,863 redondean el mismo resultado. Diez segundos fue el presupuesto del motor; la petición completa tardó 136,046 s y la preparación fría previa 272,551 s. No anunciar «todo en diez segundos».

El paquete de contingencia previo permite reproducir el resultado guardado con un rótulo explícito. La cartografía interactiva requiere conectividad, pero las capturas incrustadas no. Su guía está conservada.

La prueba AWS local de la misión anterior falló por credenciales vencidas. La preparación completa de históricos excedió 900 s. Son condiciones observadas entonces, **no una comprobación del estado actual de otra sesión**.

## Evidencia posterior descubierta durante el handoff

El remoto ahora publica una campaña de **436 corridas**, incluidos pilotos y cuatro fallos. Los resultados, factores, decisiones, manifiestos, CSV y 11 pares de gráficos PNG/SVG están en `03-Repo-5d8745e/docs/benchmarks/2026-10-16/`. El resumen está en `docs/benchmark-results-2026-10-16.md`.

Estos datos son una publicación del equipo con procedencia por fase. Este handoff los recuperó; no volvió a ejecutar las corridas, validar todas las cifras desde sus originales ni probar el nuevo main extremo a extremo.

Distinciones decisivas:

- Oficiales Competition y evaluation_access250: resultados documentados 20/20, 10,55774 y 11,08282 kWh. Usan supuestos/insumos y procedimiento diferentes al mapa de 14,863. `evaluation_access250` incorpora acceso supuesto de 192,9 m, sin verificación en terreno.
- C: 16 instancias sintéticas, cinco políticas, 80 corridas de 45 s. AWS mejora fija en promedio, pero no reglas locales fuertes. Ninguna alcanza gap energético de 0,5 %.
- D: demo de 200 clientes elegida a posteriori; 11,04 % frente a fija, reglas igualan energía, gap 41,32 %. No extrapolar a ventaja general ni óptimo.
- CO₂/USD son aproximaciones operacionales para Michigan con factores y supuestos, no mediciones de campo o ciclo de vida. No trasladarlas a Chile.
- Los 960 ensayos mencionados en documentación anterior eran un plan; los 436 publicados son otra descripción de campaña. No sustituir automáticamente un contador por otro.
- Las cohortes congelan versiones diferentes; publicar en main no transforma sus resultados en mediciones nuevas de `5d8745e`.

El nuevo flujo de UI abre el mapa Competition, carga históricos al solicitar cálculo y permite variantes de clientes/cargadores. Las capturas anteriores pueden seguir ilustrando partes vigentes, pero deben rotular su versión; para una slide que afirme mostrar el flujo actual, capturar la copia actual y registrar estado.

## Qué sigue fuera de este encargo

Los tres patches de QA/integración (`cf61b82`, `15ce5b7`, `be228a4`) quedaron aislados en la misión previa. Este relevo no los fusiona ni certifica compatibilidad con el nuevo main. Los cinco defectos abiertos y recomendaciones para Dani permanecen en sus informes fechados.

No se renovaron credenciales, ejecutó AWS, procesó eVED ni corrió el solver para construir la biblioteca. No se modificó producto ni publicaron archivos en Git.

## Sesiones originales para recuperación en Codex

| Título real | ID |
|---|---|
| ZMD Memory | `01a142ab-a54f-7a93-9017-7cdf855345a6` |
| ZMD Features Implementation | `01a1415b-d61e-7a51-b306-2ef1441f7bf0` |
| ZMD Final A — QA y depuración | `01a14323-5337-7060-817c-0e2f98ca317b` |
| ZMD Final B — Integración y demo | `01a14323-9064-7b42-8855-adfe8bf5fc98` |
| ZMD Final C — Laboratorio de pitch | `01a14323-dbd3-7381-b8d2-ffa22758a0b9` |
| ZMD Final D — Producto y UX | `01a14324-2d4d-75f2-bb68-5673055cf51e` |

Los IDs ayudan a recuperar contexto en esta instalación; no conceden acceso desde otra LLM o cuenta. El paquete contiene los entregables necesarios para avanzar sin ese acceso.
