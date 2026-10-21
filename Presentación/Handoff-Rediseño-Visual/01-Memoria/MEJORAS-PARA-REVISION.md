# Mejoras para revisión · ZMD Mobility

**Recomendación para Diego y Dani:** asegurar la demo y ensayar las funciones existentes antes de abrir capacidades nuevas. Si QA/Integración cierran los riesgos prioritarios y queda un bloque completo para implementar y comprobar, elegir **D01a —resumen compacto, 3–5 h— o D02**, no todo el backlog. D01b/D03 pueden compartir trabajo posterior; D04–D06 quedan para después. **D no implementó ninguna propuesta ni modificó el producto.**

Base examinada: **`main@94a4e1d9fbaab94756b731661a30afb588a03061`**, 16-10-2026. Incluye editor, históricos y resumen de `bc4609e`; las memorias de `9f03027` se conservaron como antecedentes y no se usaron como inventario vigente. La agenda consultada mantiene cierre de desarrollo **10:15**. Las horas de abajo son estimaciones con comprobaciones acotadas, no tareas de minutos ni promesas para ese corte.

## Lo que ya existe y conviene demostrar

| Capacidad actual | Estado y evidencia | Límite para explicarla |
|---|---|---|
| **Inicio: flota, batería de salida/regreso, entregas, pendientes, energía y recargas** | Implementado y observado en navegador; también accesos al Plan y cargadores | Falta identidad más reconocible de la ejecución, no otro conjunto de tarjetas. Las entregas son planificadas. |
| **Resumen e impresión/PDF** | Implementado; observado nombre/fecha, vigencia, validación, rutas/batería y supuestos. En el caso vial actual incluye **2.166 pasos; 2.142 son tránsito** | Conviene separar las **24 paradas operativas** del detalle vial. D no imprimió PDF. El ejemplo no se convierte en resultado. |
| **CSV/JSON, caso histórico y variantes** | Implementado en código y controles observados; histórico por calle y variantes respaldados por actas actuales | D no volvió a cargar eVED ni a ejecutar solver. Cobertura histórica parcial, supuestos y simulación deben seguir visibles. |
| **Editor y protección de la instancia** | Editor observado; referencias/coordenadas, confirmación/cancelación. JSON con grafo conserva campos físicos bloqueados | D probó apertura/cierre, no arrastre/guardado. Cambiar ubicaciones necesita nueva preparación y cálculo. |
| **Resultado anterior, errores y recuperación** | Observado error de entrada con foco; al cambiar semilla, resumen «anterior · no vigente» | No falta un sistema de vigencia desde cero. «Dejar de esperar» no cancela el solver. |
| **Detalle técnico y exportaciones** | Observados KPIs, motivos de ausencia, checker, fases, tiempos y AWS; descargas localizadas en código | Resultados temporales por pestaña/servidor; no hay historial empresarial persistente ni telemetría en vivo. |
| **Accesibilidad y motion de base** | Escape/restauración de foco observados; ancho móvil 390 px sin desborde horizontal en la vista revisada; movimiento reducido disponible | Comprobación acotada, no certificación WCAG ni prueba con lectores de pantalla. No justifica añadir animaciones decorativas. |

**Alcance de la evidencia visual:** D navegó la UI actual sin ejecutar solver ni AWS. Primero reprodujo una respuesta sintética real anterior de `9f03027` (capturas 08–15); luego recuperó el resultado actual de B **`6018e0f3-7d95-4ceb-93f2-baa9ba977807`** del caso vial de 20 clientes (16–19), sin recalcular. Este último muestra 20/20, checker favorable y límite de tiempo; no demuestra óptimo global ni ahorro LLM. La ejecución fresca pertenece a B; D comprobó su representación. [Registro, capturas y límites](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/OBSERVACION-UX.md).

## Matriz de decisión · ordenada por impacto y factibilidad

Impacto y prioridad son juicio de producto, no puntos de jurado ni mejoras medidas. **Las mejoras de interfaz son P2 frente a QA/demo; el orden expresa su precedencia dentro de producto.** «Parcial» se refiere a la mejora propuesta: su capacidad y datos base ya existen. Presentación y UX **comparten 15%**; innovación 25%, impacto 25%, factibilidad/sustentabilidad 20%, escalabilidad 15%.

| Orden / categoría | Estado actual | Propuesta, problema y beneficiario | Criterio / KPI relacionado | Impacto · prioridad | Explicación |
|---|---|---|---|---|---|
| **D01 · A. Quick win acotado + UX** | Parcial: resumen y estados existen; detalle vial domina la lectura | **Entender el resultado y continuar.** D01a: paradas operativas primero, tránsito desplegable. D01b: síntesis y siguiente acción. Resuelve densidad real para operador/jurado. | UX/presentación 15%; factibilidad 20%. Entregas factibles, batería, retorno y energía | **Alto · P2, primero** | [Qué es y cómo se haría; nota para Daniel](FICHAS-PRODUCTO.md#d01--entender-el-resultado-y-continuar) |
| **D02 · A. Quick win relativo** | Parcial: conexión y trazabilidad AWS implementadas, poco visibles | **AWS donde se elige búsqueda.** El acceso está bajo históricos; aclarar sesión configurada y asistencia efectiva en esta ejecución. | Innovación 25%; evidencia de GenAI AWS, condición excluyente. No promete ganancia del LLM | **Alto para demo · P2** | [Qué es y cómo se haría; nota para Daniel](FICHAS-PRODUCTO.md#d02--aws-visible-donde-se-elige-la-búsqueda) |
| **D03 · B. UX/UI** | Parcial: dashboard y franja existen; identidad genérica | **Reconocer la ejecución en Inicio.** Operador que regresa necesita nombre, fecha y vigencia, además de cifras. | UX/presentación 15%; factibilidad 20%. Coherencia de escenario/resultado | **Medio–alto · P2** | [Qué es y cómo se haría; nota para Daniel](FICHAS-PRODUCTO.md#d03--reconocer-la-ejecución-seleccionada-en-inicio) |
| **D04 · B. UX/UI** | Parcial: valida al enviar y tiene `/health`; no preflight visible | **Saber qué falta antes de calcular.** Orientar entrada, supuestos y disponibilidad con lenguaje simple; preservar las reglas actuales. | Factibilidad 20%; UX/presentación 15%. Tiempo de preparación separado de búsqueda | **Medio · P2** | [Qué es y cómo se haría; nota para Daniel](FICHAS-PRODUCTO.md#d04--saber-qué-falta-antes-de-calcular) |
| **D05 · C. Capacidad adicional** | Ausente como visor/comparador; exportaciones existentes | **Comparar dos ejecuciones guardadas.** Analista necesita distinguir diferencias de escenario antes de interpretar energía/tiempo. | Innovación 25%; factibilidad 20%; escalabilidad 15%. Cobertura/energía/tiempo comparables | **Medio–alto posterior · P3** | [Qué es y cómo se haría; nota para Daniel](FICHAS-PRODUCTO.md#d05--comparar-dos-ejecuciones-guardadas) |
| **D06 · D. Futuro / validación** | Ausente en la evidencia: utilidad medida con operadores | **Piloto con CASE.** Medir una tarea y sus errores antes de decidir otra función grande. Propuesta de validación, no feature ya construida. | Impacto 25%; factibilidad/sustentabilidad 20%. Tiempo/errores de tarea por medir | **Alto potencial · P3 hoy** | [Qué es y cómo se haría; nota para Daniel](FICHAS-PRODUCTO.md#d06--piloto-de-comprensión-y-utilidad-con-case) |

## Factibilidad y decisión técnica · mismos IDs y orden

| ID | Esfuerzo estimado | Riesgo / dependencia principal | Archivos o módulos potenciales | Aprobación de Dani |
|---|---|---|---|---|
| D01 | **D01a: 3–5 h; D01b: +4–6 h**; total **7–11 h** | Medio: filtrar por tipo, conservar visitas/retornos, teclado e impresión; no alterar datos/KPIs. Cabecera conserva precedencia de estados | `plan-summary.js/.css`, `shared/plan-summary-model.js`; D01b añade `run-panel.js/.css`, `shared/solver-output.js` | **Sí**, alcance de tabla/impresión y mensajes de estados; Diego valida composición |
| D02 | **4–6 h** | Bajo–medio: confundir conexión con efecto. Reutilizar diálogo y `tuning`; sin llamadas automáticas | `run-panel.js`, `shared/history-panel.js`, `shared/solver-output.js`; contrato de `backend/bedrock_session.py` | **Sí**, mensajes de asistencia y evidencia efectiva |
| D03 | **4–6 h**; D01b+D03 **6–10 h** conjuntos, sin D01a | Bajo: evitar un segundo estado de vigencia. Usar nombre/fecha nativos y selección de pestaña | `home.js/.css`, `shared/plan-summary-model.js`, `shared/data.js`, estado de `run-panel.js` | Revisión de identidad/vigencia; sin cambio de contrato |
| D04 | **6–8 h** | Medio: estado de disponibilidad puede cambiar. Reusar validadores y precisar límite histórico de `/health` | `run-panel.js/.css`, `shared/solver-input.js`, `shared/solver-client.js`; `backend/service.py` y contrato si se corrige semántica | **Sí**, especialmente cualquier ajuste contractual o bloqueo del envío |
| D05 | **8–12 h mínimo** | Medio: comparabilidad y esquema. `config_hash` no sirve como igualdad estricta porque incluye UUID de logs | Nueva vista; `shared/solver-adapter.js`, `shared/solver-output.js`, `shared/solver-input.js`, exportaciones del panel | **Obligatoria**, alcance separado y reglas de comparación |
| D06 | **1–2 jornadas** de preparación; piloto por acordar | Medio organizativo: usuarios, referencia, datos y responsable CASE. Potencial sin validar | Protocolo posterior en `Presentación/`, exportaciones; sin cambios de producción iniciales | **Sí** y acuerdo con CASE; no se contactó a terceros |

Las rutas abreviadas de frontend pertenecen a `webapp/`. Las fichas detallan aceptación y alcance. Se recomienda reservar el cierre para integrar sólo los patches validados por A/B y ensayar la demo; ninguna fila autoriza por sí sola una implementación o merge.

## Decisiones concretas y exclusiones

1. **Antes de tocar UI:** fijar con B una ejecución actual reproducible, sus datos/supuestos y la evidencia real de AWS. Variantes y pruebas sintéticas no sustituyen el escenario oficial, pero pueden usar AWS realmente. Registrar llamada y, por separado, si se aplicó una decisión; un mock no acredita invocación.
2. **Si se aprueba D01a:** conservar paradas operativas, posiciones y valores nativos; dejar tránsito en detalle auditable e impresión compacta. **D01b** es otra decisión de alcance: reutilizar el resumen y acordar vigente, anterior, parcial, sin solución y validación fallida. No cambiar física, tolerancias ni certificados.
3. **Si se aprueba D02:** acercar el diálogo actual a Búsqueda; separar «configurado», «llamada comprobada» y «decisión aplicada». No añadir consumo AWS automático.
4. **No añadir por ahora:** otro dashboard de KPIs, otro resumen/PDF, editor nuevo, autenticación, base de datos, disponibilidad de cargadores en vivo, copiloto conversacional ni motion ornamental. La necesidad de esas ampliaciones no quedó demostrada en este recorrido.
5. **No publicar como impacto:** ahorro energético entre estimadores distintos, ahorro causal del LLM, CO₂, costo o tiempo operacional sin referencia comparable. El valor actual es una decisión revisable dentro de sus supuestos.

## Evidencia y crítica independiente

- [Observación UX: pasos, capturas, qué se probó y qué no](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/OBSERVACION-UX.md).
- [Revisor de valor CASE y fuentes oficiales](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/review-case.md): prioriza demo auténtica, AWS, procedencia y medición de utilidad; rechaza ampliar infraestructura antes del corte.
- [Revisor técnico: capacidades existentes, referencias y estimaciones](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/review-feasibility.md): descarta reconstruir editor/resumen/históricos; compara dos exportaciones sólo como alcance posterior.
- [Revisor UX independiente](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/review-ux.md): considera los ajustes P2, conserva recorridos existentes y rechaza duplicar resúmenes, KPI o confirmaciones obligatorias.
- [Rúbrica conservada, PPTX oficial del 15-10](referencias/proceso-evaluacion-oficial-2026-10-15.pptx), redescargada y hash cotejado por el revisor; [fuentes del proyecto](FUENTES.md). Agenda de Taurus consultada el 16-10.

Se comunicaron a B dos discrepancias de límites —`/health` histórico y una sección de retención en `API_CONTRACT.md`— para su tratamiento propio. D no las convirtió en un arreglo de producto ni confirmó un P0 nuevo. La confianza es alta en el inventario; las necesidades y el impacto esperado siguen siendo inferencias hasta probarlas con operadores.
