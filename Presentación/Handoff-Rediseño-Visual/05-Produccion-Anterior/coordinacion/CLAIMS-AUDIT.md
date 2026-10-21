# Auditoría independiente de afirmaciones — main `94a4e1d`

16-10-2026. Revisión de documentación versionada, puntos de código y disponibilidad de artefactos. No ejecuta solver, pruebas ni AWS y no sustituye la demo nueva del frente B.

**Conclusión:** el producto actual integra el solver reparado, históricos por calle, editor y variantes. Hay ensayos reales con Bedrock documentados. **No hay evidencia favorable suficiente para afirmar que el LLM mejora energía, entregas o velocidad.** Los principales JSON originales de los ensayos nuevos no están accesibles en esta máquina.

## 1. Versión y capacidad implementada

La memoria en `Presentación/` describe la selección anterior `9f03027`. `94a4e1d` conserva esa historia e integra `7076e6b` (reparación), `297cdf1` (campaña de evidencias), `bc4609e` (históricos y UI) y `6da80e9` (carga del caso y variantes). Se comprobó la ascendencia de `bc4609e`. No atribuir las novedades a la vieja fotografía `9f03027`.

| Afirmación utilizable | Evidencia del código/documentación actual | Límite |
|---|---|---|
| El motor vigente usa SCIP/PySCIPOpt, maestro por rutas sin H, pricing y heurísticas de construcción/mejora. | `README.md`; `docs/dantzig-wolfe.md`; `src/ev_routing/route_solver.py`. | Pyomo posicional permanece como referencia; no describirlo como la ejecución principal de la demo actual. |
| El solver prioriza completar entregas y luego reducir energía conservando el cumplimiento. | `route_solver.py:813`: al aumentar cumplimiento invalida la antigua cota energética; `route_solver.py:115`: rechaza cotas incompatibles. | Una heurística genera candidatos; no certifica óptimo energético por sí sola. |
| Las reparaciones usan calendarios y LP de recarga, con validación física y respaldo del oráculo general. | `route_schedule.py:22`; `docs/solver-repair.md:43`. | `FixedPathRepair` se limita a energías no negativas y rama sin saturación; su fracaso no prueba infactibilidad ni recorta el pricing exacto. |
| Bedrock puede cambiar controles de búsqueda permitidos y registrar cuáles se aplicaron. | `llm_head.py:277`: `effective_changes`, `algorithm_changes`, `inactive_settings`; `locked_policy_fields`. | Una respuesta recibida o marcada `applied` no prueba beneficio; revisar cambios algorítmicos efectivos y etapa alcanzada. |
| El histórico EV calibra tramos con soporte y deja el consumo supuesto en el resto. | `historical_energy.py:963`; validación por viajes completos y entrenamiento separado en líneas 891–899. | No equivale a estimar bien todas las calles ni garantiza consumo futuro. La cobertura es parcial. |
| El análisis de formatos históricos con IA exige HIGH; el control del solver mantiene LOW en los ensayos citados. | `backend/bedrock_session.py:132`; `docs/solver-repair.md:197`; `backend/API_CONTRACT.md`. | No confundir estas dos funciones ni presentar el benchmark LOW como aceptación real del análisis histórico HIGH. |
| CSV histórico admite hasta 4 GiB y 20 millones de filas; JSON hasta 256 MiB. | Constantes en `historical_energy.py:30`; API y ensayos de carga documentados. | Límite implementado ≠ capacidad demostrada a 4 GiB. La prueba documentada es 300.186.836 bytes/170.000 filas y no garantiza memoria constante. |
| La web permite cargar el caso histórico y crear variantes de clientes/cargadores sobre la misma zona. | `backend/scenarios.py`, `webapp/shared/scenario-client.js`, `docs/historical-web-validation.md`. | Cambia demanda sobre Ann Arbor; no es prueba de generalización a otra ciudad ni demanda inferida desde trayectos. |

La consolidación documenta **948 pruebas Python + 37 subtests y 160 JS**. Son resultados del acta de integración, no nuevas pruebas ejecutadas por este auditor. No sumar ese total a suites parciales previas.

## 2. Números: ejecución documentada frente a plan

| Cifra | Naturaleza y condiciones | Cómo presentarla |
|---|---|---|
| **88/160 → 160/160; 0/6 → 6/6 casos completos** | Seis pares antes/después, redes sintéticas, familias clustered/crossed, 16/24/40 clientes, semilla de desarrollo 101, un hilo, 20 s, **sin LLM**. Acta `solver-repair.md:119`. | Regresión comparada del solver. Ningún caso llegó al gap energético 0,5%; no es ventaja de IA ni éxito universal. |
| **39/40 y 40/40** | Dos casos posteriores con semilla 202 y 40 clientes, 20 s, sin LLM. El caso incompleto tiene testigo factible 40/40. Acta `solver-repair.md:159`. | Mantener el fracaso visible. La búsqueda todavía puede no completar una instancia factible dentro del presupuesto. |
| **16/16; 62,678266 vs 62,735580 kWh** | Un par real estándar/adaptativo, misma instancia sintética, semilla 0, un hilo, 60 s. Energía adaptativa **+0,057314 kWh (~0,09%)**. Gap ~31% en ambos. Acta `solver-repair.md:181`. | Evidencia de integración real AWS, no de mejora. Un par tampoco prueba inferioridad general del LLM. |
| **20/20; 13,516047 vs 13,530784 kWh** | Web estándar con consumo supuesto vs histórico EV; 5 s solver, 2 vehículos, 24 kWh, 60%, reserva 2,4 kWh, respaldo 0,2 kWh/km. Acta `historical-web-validation.md:14`. | Dos modelos energéticos distintos: **no comparar estos kWh como ahorro o empeoramiento del algoritmo**. Sin AWS. |
| **25/25; 17,877058 kWh** | Variante: 25 clientes/65 cargadores, 3 vehículos, 30 kWh, 70%, reserva 3 kWh, margen 15%, 5 s. Acta `historical-web-validation.md:50`. | Demostración documentada de parametrización. No compararla con 20/20 como eficiencia por cambiar demanda y flota. |
| **20/20, 10,55774084 kWh; 40/40, 14,56660712 kWh** | Ensayos anteriores de integración `9f03027`, consumo supuesto uniforme 0,1567712473 kWh/km, gap 0,227424%/0,283813%; energía idéntica estándar/adaptativa. Acta `main-integration-validation.md:56`. | Mantener versión, método energético y fecha. No mezclar con el consumo por calle de los históricos nuevos. |
| **32 escenarios, 960 corridas, hasta 1.280 llamadas** | Matriz planificada en `benchmark-evidence.md:43`, no tabla de resultados de una campaña terminada. | Decir “protocolo preparado”. No decir “evaluamos 960 corridas”. |
| **4–200 clientes del generador** | Rango admitido por `benchmark-llm.md`, no validación computacional de todos los tamaños. | Parametrización disponible; máximo probado solo con evidencia de corridas. |
| **CO₂ evitado y proyección anual** | Fórmulas de escenario con 8 L/100 km supuestos; factor eléctrico/eficiencia vacíos en ejemplo. | No hay ahorro medido atribuible al algoritmo, CO₂e de ciclo de vida ni cliente CASE con consumo medido. |

## 3. Qué acredita exactamente AWS

El acta final `solver-repair.md:181–224` documenta:

- Modelo `us.openai.gpt-5.6-luna`, LOW, Bedrock, perfil `hackathon`, región `us-east-1`.
- Dos consultas reales aplicadas; primera a 5,555 s y segunda a 26,871 s del controlador. Modificaron reparación, columnas, pricing, épocas y recombinación.
- El estándar completó entregas a 1,194 s y el adaptativo a 1,315 s: **ambos antes de la primera respuesta**. No atribuir al LLM la mejora de cobertura.
- Inferencia acumulada 9,145 s, solapada con búsqueda; proceso completo 60,962 s estándar y 61,041 s adaptativo. No sumar de nuevo inferencia al tiempo total.
- La explicación del LLM confundió una diferencia en kWh con un porcentaje; usar métricas estructuradas del solver, no su explicación narrativa.

La integración anterior documentó una respuesta tardía no aplicada en 20 clientes y una decisión aplicada en 40; energía idéntica entre políticas. Ninguno de estos ensayos acredita por sí solo acceso AWS vigente desde esta máquina, la ventana nueva de credenciales o el análisis histórico HIGH. Una prueba con dobles tampoco lo acredita.

## 4. Disponibilidad de los originales

Inventario independiente con `rg --files --hidden --no-ignore`, excluyendo `.git` y `node_modules`, sobre `/Users/caballero/Documents/AWS-Hackaton` y `/Users/caballero/.codex/worktrees`:

| Evidencia | Acceso local al auditar |
|---|---|
| `solver-repair-final-pair/manifest.json`, `standard/result.json`, `adaptive/result.json`, decisiones | **No encontrada**. El acta versionada existe. |
| `solver-repair-final-before/`, `solver-repair-verified-after/` | **No encontradas**. No fue posible recalcular la tabla de seis pares. |
| `evidence-pilot/` | **No encontrada**. La guía contiene comandos con entradas `/Users/daniel/AWS-Amazon/...`; ese directorio no existe aquí. |
| `hackathon-ui-qa/live-audit.json`, `variant-audit.json` | **No encontrados**. Las cifras están en el acta de históricos. |
| Evidencia anterior `bc4609e`: `real-history-report.json`, `real-history-result.json`, `real-browser-report.json` | **Disponible**, en `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/.local/historical-energy-2026-10-16/`. |

No afirmar que los archivos faltantes existen actualmente en la máquina de Daniel: solo constan las rutas y la descripción del acta. Recuperarlos permitiría revisar hashes, telemetría y respuestas originales sin repetir campañas costosas.

El artefacto anterior disponible contiene 20/20 y **11,533798824 kWh**, 5.349/211.593 arcos calibrados (**2,528%**), con 476.308 muestras/504 viajes. El error holdout 0,135872 kWh corresponde **solo a porciones localizadas de viajes con cobertura**, no a rutas completas. Es otra configuración/revisión: no reemplaza ni confirma los 13,530784 kWh o 5.347 tramos del acta nueva.

## 5. Certificados y frases seguras para el pitch

| Usar | Evitar |
|---|---|
| “El solver propone rutas; una comprobación independiente revisa batería, continuidad, entregas y retorno según la red y consumo utilizados.” | “Garantizamos que el vehículo real nunca se queda sin batería.” |
| “Atender a todos prueba el máximo de entregas; la energía tiene su propia cota y gap.” | “20/20 significa solución óptima en todo.” |
| “Bedrock orienta controles permitidos de la búsqueda y deja trazabilidad.” | “La IA cambia la matemática, certifica la solución o ya la hace más rápida.” |
| “Los históricos ajustan las calles con soporte; el resto conserva un consumo supuesto visible.” | “Aprendemos con precisión el consumo de cada esquina.” |
| “En seis casos sintéticos de desarrollo, la reparación elevó los casos completos de cero a seis, sin IA.” | “Nuestra IA completa el 100% de cualquier instancia.” |
| “Tenemos un protocolo reproducible para medir escalabilidad, sensibilidad y efecto del LLM.” | “Probamos 960 corridas / superamos a la competencia.” |

La variante 25/25 tiene en su acta una diferencia ruta–cota de **5,78e-8 kWh**, dentro de tolerancias del modelo; la base histórica 20/20 termina con pricing incompleto y cota válida. No uniformar ambas como “óptimo exacto”. Un pricing interrumpido no acredita ausencia de columnas; la cota del maestro restringido no es automáticamente global.

**Recomendación al frente C:** sostener la historia en el problema, la integración visible y la validación. Usar la demo nueva de B como evidencia local de funcionamiento. Reservar las tablas documentadas del solver para respaldo técnico con su alcance visible, sin adjudicar beneficio al LLM.

## Fuentes internas revisadas

Raíz de fuentes: `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/main-94a4e1d/`.

- `docs/solver-repair.md` completo; `docs/benchmark-evidence.md` completo; `docs/benchmark-llm.md` completo; `docs/historical-web-validation.md` completo.
- `docs/main-integration-validation.md`, incluido anexo de consolidación; `README.md`; `docs/model.md`; `docs/dantzig-wolfe.md`; `docs/solver-source.json`.
- Puntos de código en `route_solver.py`, `route_schedule.py`, `llm_head.py`, `historical_energy.py`, `backend/bedrock_session.py` y `backend/API_CONTRACT.md`.
- Historia Git de `94a4e1d`; inventario independiente de artefactos; lectura de los tres JSON anteriores indicados.
