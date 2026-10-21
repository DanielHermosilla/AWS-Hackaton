# Fichas de producto para Diego y Dani

Base: `main@94a4e1d`, 16-10-2026. Son **propuestas sin implementar**. El estado «parcial» significa que existe la capacidad o sus datos, pero falta la mejora concreta descrita. Las horas son estimaciones de un desarrollador familiarizado con el código, incluyendo comprobaciones acotadas; no son compromisos ni ganancias medidas. Snapshot de referencia: `/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/main-94a4e1d/`.

## D01 · Entender el resultado y continuar

**Para Diego.** Al terminar el cálculo, una persona debería reconocer si el plan está comprobado, cuántas entregas incluye y qué hacer después. El resumen ya existe, pero en el caso vial actual de B enumera **2.166 pasos, incluidos 2.142 de tránsito por intersecciones**, para explicar 20 entregas. Hay dos ajustes separables: **D01a**, mostrar primero las paradas operativas y dejar el detalle vial desplegable; **D01b**, llevar una síntesis al comienzo del resultado con un botón que conduzca al paso adecuado.

**Así se vería, con valores de esa ejecución:** «Plan comprobado para el modelo · X/Y entregas planificadas · Z kWh netos de batería» y «Abrir plan». Si quedan destinos: «Revisar pendientes». Si cambió la entrada: «Resultado anterior; vuelve a calcular». Si el checker falla o no hay solución: mostrar ese estado y conducir a las comprobaciones o a la entrada, sin un éxito verde. El detalle técnico permanece accesible.

**Para Daniel.** Reutilizar `buildPlanSummary`, `resultSections` y el estado de ejecución. No sumar energías por cuenta propia, inferir servicio a partir de visitas ni mezclar factibilidad con optimalidad. Un timeout con incumbente puede conservar un plan; «no encontró solución» no demuestra infactibilidad. Los pendientes no tienen causa individual demostrada y la UI no debe inventarla.

**D01a, alcance concreto.** La tabla compacta conserva todas las apariciones de depósito, cliente y cargador: pasos sin entrega, recarga cero, revisitas y retornos incluidos. En el caso actual son **24 filas: 19 y 5 por vehículo**, sin renumerar sus posiciones originales. Exponer el tipo de nodo al modelo de presentación; no filtrar por la palabra traducida «Tránsito» ni deduplicar IDs. Las baterías, los tiempos, los mínimos y los KPIs siguen viniendo de la ejecución completa, no de sumar o revisar sólo filas visibles. La impresión sería compacta por defecto; la exportación nativa conserva todo.

- **Estado/evidencia:** parcial. Resumen y datos existen; falta compactación operacional y mejor siguiente acción. Capturas 16–19 usan el resultado actual B `6018e0f3-7d95-4ceb-93f2-baa9ba977807`, recuperado sin recalcular por D. Capturas 09–10 aportan un caso sintético anterior separado.
- **Usuario/problema:** operador de flota y jurado generalista; necesitan interpretar una decisión antes de explorar certificados.
- **Criterio/KPI:** presentación y UX (15% compartido); factibilidad (20%); entregas factibles, batería/retorno y energía. Beneficio de comprensión esperado, todavía sin medir.
- **Impacto/esfuerzo/riesgo:** alto / **D01a: 3–5 h; D01b: 4–6 h adicionales; total 7–11 h** / medio. Rango revisado técnicamente; no presentar el conjunto como un quick win de cuatro horas.
- **Dependencias/archivos:** `webapp/plan-summary.js/.css`, `webapp/shared/plan-summary-model.js`; para D01b también `webapp/run-panel.js/.css` y `webapp/shared/solver-output.js`. Sin cambio del solver ni del contrato.
- **Aprobación Dani:** sí, mensajes de factibilidad/certificado y criterios de selección de la acción; Diego valida jerarquía visual.
- **Aceptación D01a:** comprobar 24 filas contra el archivo B y una fixture con revisitas, paso sin entrega y recarga; conservar `raw` y exportaciones; revisar móvil y teclado. El manejo actual de Tab enumera sólo botones: un nuevo `<summary>` requiere adaptar foco o usar botón accesible. El artículo se reconstruye al imprimir: comprobar botón y atajo, con impresión compacta independiente de desplegables abiertos. PDF con detalle completo opcional queda fuera de estas 3–5 h.
- **Aceptación D01b:** vigente, parcial, obsoleto, sin solución, validación fallida y timeout muestran el estado correcto; los desconocidos siguen desconocidos; un enlace lleva al Plan o a la revisión adecuada; teclado/foco conservados.
- **Motion:** si se introduce una transición, sólo un cambio breve de opacidad, sin contar cifras desde cero ni retrasar la acción. Movimiento reducido conserva el mismo estado de forma inmediata. No requiere una biblioteca nueva.
- **Prioridad/confianza:** P2 en la misión; D01a es la primera oportunidad de producto si A/B cierran los riesgos de demo y quedan 3–5 h completas. Confianza alta en la densidad medida; media en el beneficio para operadores sin ensayo con ellos.

## D02 · AWS visible donde se elige la búsqueda

**Para Diego.** Hoy «Conectar con AWS» está dentro de históricos, aunque AWS también puede orientar la búsqueda de rutas. Acercar ese acceso a «Búsqueda» evita que parezca una función ajena. Después del cálculo, una frase debe aclarar qué se pidió y qué ocurrió realmente.

**Así se implementaría:** reutilizar el diálogo existente desde el selector de búsqueda y mostrar, cuando existan datos, «Solicitada: adaptativa · Utilizada: … · N consultas · M decisiones aplicadas». «Configurado» describe la sesión; «se utilizó» describe una ejecución concreta. Una respuesta que llegó tarde o un fallback se presentan como tales.

**Para Daniel.** Usar los campos ya proyectados de `tuning` (`requested_policy`, `active_policy`, estado, consultas y decisiones). Reutilizar el único estado de sesión saneado. `GET /bedrock/session` no prueba invocación; no ejecutar llamadas nuevas al abrir el panel, cambiar preferencias o entrar en Inicio. No mostrar credenciales. Una decisión aplicada no acredita que mejoró el resultado ni que se ejecutaron todas las técnicas sugeridas.

- **Estado/evidencia:** parcial. Conexión y detalle de asistencia existen. La ubicación del botón se observó en la UI; se consultó el estado local sin probar conexión ni llamar AWS.
- **Usuario/problema:** operador que configura y jurado que necesita entender el papel real de GenAI.
- **Criterio/KPI:** innovación (25%) y condición excluyente GenAI en AWS. La UI ayuda a explicar la evidencia, pero un cambio de texto no reemplaza una invocación real.
- **Impacto/esfuerzo/riesgo:** alto para la demo / **4–6 h** / bajo–medio.
- **Dependencias/archivos:** `webapp/run-panel.js`, `webapp/shared/history-panel.js`, `webapp/shared/solver-output.js`; contrato existente de `backend/bedrock_session.py`. No requiere modificar IAM, proveedor ni política del solver.
- **Aprobación Dani:** sí, semántica de estados y afirmaciones sobre participación. La evidencia real la validan B/C.
- **Aceptación:** configuración sin comprobar, acceso comprobado, estándar, adaptativo sin aplicación, decisiones aplicadas y fallback no se confunden. Una sesión actual no reescribe lo ocurrido en una ejecución anterior.
- **Prioridad/confianza:** P2 en la misión; segunda opción del backlog. Confianza alta en ubicación/datos existentes; el valor para el jurado es una inferencia vinculada a la rúbrica.

## D03 · Reconocer la ejecución seleccionada en Inicio

**Para Diego.** Inicio ya muestra flota, batería, entregas, energía y recargas. Lo que falta es reconocer con facilidad a qué cálculo pertenecen. Proponemos una línea compacta con el nombre del escenario, fecha/hora y vigencia, aprovechando lo que ya muestra «Ver resumen».

**Así se implementaría:** «Ejecución seleccionada: [nombre] · calculada [fecha/hora con zona] · [vigente/anterior]». Conservar los gráficos. Mantener accesos a «Continuar plan» y «Ver resumen» sin repetirlos en cada tarjeta. Si no hay fecha, decir que no está informada; si es un ejemplo o variante, mantener esa etiqueta.

**Para Daniel.** Reutilizar `native.instance_name`, `created_at_utc`, `RAW_RESPONSE` y `readExecution` mediante una proyección compartida con el resumen. Fecha de generación del resultado, nunca una fecha inventada de reparto. No llamarlo «última optimización de la empresa»: la selección es de la pestaña y el almacén del servidor es temporal.

- **Estado/evidencia:** parcial. La franja ya comunica estado/cobertura; el contexto observado repite «Resultado del motor · 2 vehículos · Resultado del motor». El resumen sí muestra la identidad real.
- **Usuario/problema:** operador que vuelve a Inicio o alterna escenarios y necesita reconocer qué está mirando.
- **Criterio/KPI:** presentación/UX (15%) y factibilidad (20%). Evita confusión entre entradas; no añade un KPI operativo nuevo.
- **Impacto/esfuerzo/riesgo:** medio–alto / **4–6 h** / bajo. Comparte trabajo con la cabecera D01b; estimación conjunta **D01b+D03: 6–10 h**, sin incluir D01a ni prometer que quepan antes del corte.
- **Dependencias/archivos:** `webapp/home.js`, `webapp/home.css`, `webapp/shared/plan-summary-model.js`, `webapp/shared/data.js`, estado actual de `webapp/run-panel.js`.
- **Aprobación Dani:** revisión de semántica de identidad/vigencia; no hace falta ampliar backend. Diego decide composición.
- **Aceptación:** ejemplo, cálculo vigente, borrador, ejecución expirada, nombre largo y fecha ausente se leen correctamente a escritorio y móvil; no aparece un segundo estado que contradiga la franja.
- **Prioridad/confianza:** P2, después de D01/D02. Confianza alta en la brecha concreta; beneficio no medido con usuarios.

## D04 · Saber qué falta antes de calcular

**Para Diego.** Las validaciones funcionan al enviar. Una comprobación previa breve podría explicar si hay entrada, supuestos completos, motor disponible y calles configuradas, sin convertir la carga en un asistente largo con pasos obligatorios.

**Así se implementaría:** mostrar estados informativos cerca de «Calcular rutas», usando las reglas que ya existen. Conservar el botón para que explique lo que falta. Una consulta fallida diría «No se pudo comprobar», y una red configurada no diría «Ruta garantizada». Mejorar dos rótulos: «Presupuesto de búsqueda», aclarando que puede haber sobrecostos y que preparación/validación son adicionales; y «Tolerancia de energía» con explicación breve del gap. No prometer un porcentaje de avance del solver ni un techo estricto de espera.

**Para Daniel.** Consultar `/health` al abrir el panel, reutilizar validadores actuales y mantener validación final en servidor. `provider_available` es carga de dependencias; `road_preparation` sólo informa configuración de GraphML. No certifican una instancia ni permiten cambiar silenciosamente a geodesia. Resolver primero la ambigüedad del límite de históricos publicado por `/health` si ese campo se usa.

- **Estado/evidencia:** parcial. Hay validación en envío, feedback, foco en error y fases de preparación/resolución; no hay este preflight visible. Observado el error sin entrada y localizado `/health`.
- **Usuario/problema:** persona nueva que no sabe qué aporta un CSV ni por qué «5 s de solver» no son 5 s de espera total.
- **Criterio/KPI:** factibilidad (20%), presentación/UX (15%) y tiempo de cómputo del desafío, con fases separadas.
- **Impacto/esfuerzo/riesgo:** medio / **6–8 h** / medio por asincronía y estados que pueden cambiar.
- **Dependencias/archivos:** `webapp/run-panel.js`, `webapp/run-panel.css`, `webapp/shared/solver-input.js`, `webapp/shared/solver-client.js`; `/health` en `backend/service.py` y contrato documentado.
- **Aprobación Dani:** sí si se precisa semántica del contrato; no bloquear el cálculo por una consulta informativa sin acordarlo.
- **Aceptación:** API caída/incompatible, red ausente, JSON nativo, histórico pendiente y cambios posteriores a consulta muestran recuperación específica; no se duplican reglas ni se invoca AWS automáticamente.
- **Prioridad/confianza:** P2, después del cierre o de una revisión de alcance. Confianza alta en existencia de validaciones; media en el beneficio del preflight.

## D05 · Comparar dos ejecuciones guardadas

**Para Diego.** Permitir abrir dos archivos de ejecución y ver qué cambió en entregas, energía, tiempo y validación. Serviría para discutir escenarios o políticas con evidencia. Hoy se puede exportar; importar una ejecución recupera su entrada para recalcular, no abre un comparador.

**Así se implementaría:** visor local de dos exportaciones API 3.0, sólo lectura, con una tabla. Identifica diferencias de demanda, batería, red, margen, semilla y presupuesto antes de interpretar diferencias. No necesita mapa superpuesto, nube, historial empresarial ni ejecutar de nuevo dos cálculos.

**Para Daniel.** Reutilizar adaptadores y validación de sobres. Contrastar instancia, red y parámetros físicos; presentar aparte configuración del solver y tiempos con solapamientos. No exigir igualdad de `config_hash`: contiene una ruta de logs con UUID por ejecución. Menor energía con menos entregas no se etiqueta «ahorro»; dos corridas no demuestran causalidad del LLM.

- **Estado/evidencia:** ausente como UI. Exportaciones existentes; comportamiento del importador contrastado en código.
- **Usuario/problema:** Daniel, Diego y analista CASE al comparar un supuesto o una estrategia sin confundir escenarios.
- **Criterio/KPI:** innovación (25%), factibilidad (20%), escalabilidad (15%); cobertura, energía y tiempo comparables.
- **Impacto/esfuerzo/riesgo:** medio–alto posterior / **8–12 h mínimo** para tabla y comprobaciones / medio.
- **Dependencias/archivos:** nueva vista local; `webapp/shared/solver-adapter.js`, `webapp/shared/solver-output.js`, `webapp/shared/solver-input.js`, exportaciones de `webapp/run-panel.js`. Sin cambios del motor.
- **Aprobación Dani:** obligatoria para reglas de comparabilidad y alcance separado.
- **Aceptación:** datos ausentes, sobres inválidos, distinta demanda, distinta red, validación fallida y ejecución sin solución se distinguen. Sin ganador automático ni porcentajes de ahorro cuando no procede.
- **Prioridad/confianza:** P3, posterior al evento. Confianza media: estimación estática revisada independientemente, no prototipo implementado.

## D06 · Piloto de comprensión y utilidad con CASE

**Para Diego.** Antes de añadir otro sistema, comprobar con operadores si la herramienta les permite preparar y revisar un plan con menos errores. Es una propuesta de validación futura, no una función vendida como existente ni una cita con CASE ya acordada.

**Cómo se haría:** elegir una tarea —cargar una demanda, revisar cobertura/retorno y detectar un plan anterior—, una referencia comparable y un protocolo breve. Registrar tiempo, errores, dudas y si el operador encuentra el siguiente paso. Usar las funciones existentes. El resultado decidiría si hacen falta historial persistente, incidentes en ruta, disponibilidad de cargadores u otra capacidad.

**Para Daniel.** Congelar instancia, revisión, supuestos y resultado para que la medición no cambie a la vez de interfaz y motor. Separar tiempo de uso, tiempo de cálculo y calidad del plan. Acordar con CASE permisos sobre datos, responsable técnico y criterio de aceptación antes de instrumentar; no introducir telemetría en esta misión.

- **Estado/evidencia:** ausente en la evidencia revisada: no hay ensayo documentado con operadores ni ahorro operacional atribuible. La persona «Carla» del desafío es ilustrativa.
- **Usuario/problema:** CASE y responsables de flota; necesidad de demostrar utilidad real antes de invertir en una operación productiva.
- **Criterio/KPI:** impacto social (25%) y factibilidad/sustentabilidad (20%); tiempo de tarea y errores, aún sin valores.
- **Impacto/esfuerzo/riesgo:** alto potencial, incierto / **1–2 jornadas para preparar protocolo y materiales**, ejecución y análisis por acordar con CASE / riesgo organizativo medio.
- **Dependencias/archivos:** acceso a usuarios, tarea/referencia comparables y responsable; protocolo posterior en `Presentación/` y exportaciones existentes. Ningún archivo de producción debe cambiar en esta etapa.
- **Aprobación Dani:** sí para validez del experimento y continuidad; CASE debe acordar participación. No se contactó a terceros.
- **Aceptación:** definir de antemano tarea, métrica y comparación; informar también errores y resultados sin mejora. No publicar ahorro de CO₂, costo o batería a partir de una prueba de usabilidad.
- **Prioridad/confianza:** futuro, P3 para esta misión. Confianza alta en la ausencia de medición localizada; potencial no validado.
