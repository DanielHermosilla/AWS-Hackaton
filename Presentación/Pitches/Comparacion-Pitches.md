# Tres propuestas de pitch para ZMD Mobility

16 de octubre de 2026. Grupo 13. Base de producto: `94a4e1d9fbaab94756b731661a30afb588a03061`.

**Recomendación: presentar A ante el jurado mixto.** Parte de una tarea de CASE, muestra un resultado verificable y explica GenAI en el contexto de esa tarea. Permite hablar de impacto sin inventar beneficios operacionales ni depender de que el LLM haya superado al modo estándar. B es la opción para profundizar en la preevaluación técnica. C es la alternativa cuando la experiencia del producto sea el centro de la exposición.

Las tres propuestas están completas y comparten identidad visual; cambian el orden, la pregunta central y el énfasis. No conviene presentar los tres relatos seguidos ni añadir todas sus mejores slides a uno solo.

## Archivos y duración

| Propuesta | PowerPoint editable | Guion | PDF de revisión | Diapositivas |
|---|---|---|---|---|
| A · Impacto y CASE | [Pitch-A-Impacto.pptx](Pitch-A-Impacto.pptx) | [Guion-A.md](Guion-A.md) | [Pitch-A-Impacto.pdf](Pitch-A-Impacto.pdf) | 8 principales + 4 de respaldo |
| B · Innovación técnica | [Pitch-B-Innovacion.pptx](Pitch-B-Innovacion.pptx) | [Guion-B.md](Guion-B.md) | [Pitch-B-Innovacion.pdf](Pitch-B-Innovacion.pdf) | 8 principales + 5 de respaldo |
| C · Producto y demo | [Pitch-C-Demo.pptx](Pitch-C-Demo.pptx) | [Guion-C.md](Guion-C.md) | [Pitch-C-Demo.pdf](Pitch-C-Demo.pdf) | 8 principales + 4 de respaldo |

Cinco minutos es una hipótesis de trabajo, **no una duración oficial confirmada**. Cada guion contiene tiempos que suman 300 segundos, recorte a 180 segundos y ampliación a 420. Falta el ensayo con el expositor. Las diapositivas de respaldo están ocultas en el PPTX; los PDF las incluyen todas para revisión.

## Qué historia cuenta cada uno

**A: «Entregar y volver con energía».** El punto de entrada es una decisión de operación. Presenta el caso de CASE, el recorrido desde datos a plan, las 20 entregas de una ejecución actual, el controlador AWS y una propuesta de piloto. La matemática explica cómo se construye la solución. El cierre pide validar utilidad con una tarea y una referencia acordadas.

**B: «Buscar buenas rutas. Saber qué está probado».** Explica por qué importa el orden de los tramos, distingue cobertura de energía y reparte responsabilidades entre métodos exactos, heurísticas y Bedrock. La slide 6 demuestra qué permite concluir el resultado actual; la 7 contrasta el par AWS documentado. El benchmark de reparación del solver queda en el respaldo 13, identificado como regresión de desarrollo sin LLM.

**C: «Del caso al plan en una sola herramienta».** Recorre preparación, edición, resultado, inspección de una ruta, supervisor AWS y salida auditable. Usa capturas reales del producto y diagramas nativos donde no había una captura verificada. Puede exponerse con las imágenes incorporadas; abrir la aplicación es opcional y exige preparar exactamente el resultado guardado.

## Comparación editorial

Esta tabla es una evaluación de las propuestas, no una puntuación oficial ni una predicción del jurado.

| Criterio | A · Impacto | B · Innovación | C · Demo |
|---|---|---|---|
| Innovación técnica | Explicación suficiente del control acotado; detalles en respaldo. | Mayor profundidad: física, arquitectura, certificados y experimento AWS. | La tecnología aparece como parte del recorrido del operador. |
| Impacto | Mayor espacio para CASE, beneficiario y diseño del piloto. | Presente en apertura y cierre; el motor ocupa más tiempo. | Concreto para la tarea del operador; beneficio real aún por medir. |
| Factibilidad | Resultado comprobado, transferencia y condiciones de continuidad. | Prueba rigurosa de alcance y límites; evidencia adversa visible. | Flujo existente y salida auditable; depende de preparar el entorno si se abre la web. |
| Escalabilidad | Explica reutilización de entradas, red, responsables y costos pendientes. | Familias sintéticas 16/24/40 y holdout 39/40, con alcance explícito. No prueba escala industrial. | Muestra repetición del flujo; variante documental 25/25 con otra flota y supuestos, sin comparación de energía. |
| Claridad | Mejor equilibrio para audiencia mixta. | Exige explicar pocos términos con cuidado; mayor carga conceptual. | El recorrido más fácil de seguir visualmente. |
| Ritmo | Alterna problema, prueba, mecanismo y próximo paso. | Secuencia conceptual más densa; conviene respetar tiempos y no abrir respaldos sin necesidad. | Fluido con capturas; una navegación improvisada puede romper el ritmo. |
| Memorabilidad | La decisión de entregar y regresar sirve de hilo conductor. | La separación «orientar / comprobar» distingue responsabilidades. | El jurado recuerda el plan, el mapa y la inspección de una parada. |
| Calidad visual | Tipografía amplia, mapa y diagramas con bastante aire. | Diagramas, tablas y gráficos nativos para explicar mecanismos. | Mayor presencia del producto; mantiene títulos y cifras fuera de las capturas. |
| Riesgo durante la presentación | Bajo usando el resultado incorporado y la evidencia AWS documentada. | Bajo con slides; sube si se intenta improvisar una explicación del solver o prometer optimalidad. | Moderado si se navega en vivo; bajo usando el recorrido con capturas. |
| Dependencia de métricas ausentes | El impacto se formula como piloto, sin cifras de ahorro. | Mayor sensibilidad a la pregunta «¿cuánto mejora el LLM?». La ventaja no está demostrada. | Puede mostrar funciones sin prometer ahorros; sigue faltando medición con operadores. |

## Relación con la rúbrica

La presentación oficial de evaluación consultada asigna 25 % a innovación, 25 % a impacto social, 20 % a factibilidad y sustentabilidad, 15 % a escalabilidad y 15 % a presentación y UX. Usar GenAI sobre servicios AWS, presentar un prototipo funcional o demo mínima y responder al desafío son requisitos excluyentes. Fuente: O05 en `Presentación/FUENTES.md`; el archivo oficial fue verificado durante esta misión.

| Criterio oficial | A | B | C |
|---|---|---|---|
| Innovación, 25 % | A3 y A5 | B2-B7 | C4 y C6 |
| Impacto, 25 % | A2, A6 y A8 | B1 y B8 | C1 y C8 |
| Factibilidad y sustentabilidad, 20 % | A4 y A7 | B3, B6 y B7 | C2-C5 y C7 |
| Escalabilidad, 15 % | A7 y respaldo 12 | B8 y respaldo 13 | C7 y respaldo 12 |
| Presentación y UX, 15 % | Tarea, plan y cierre | Diagramas y responsabilidades | Recorrido y capturas reales |

Las slides de GenAI usan un ensayo documentado con llamadas reales Bedrock. **El resultado actual de 20/20 fue estándar, sin AWS.** No deben fusionarse. La última comprobación real de B llegó al proveedor con el perfil `bb` y devolvió `ExpiredTokenException`; la API informó sesión vencida. Una ejecución con `fallback` conserva dos intentos rechazados y cero decisiones aplicadas. No hay una nueva inferencia exitosa acreditada en esta campaña. Conviene renovar el acceso y preparar los registros originales. La pauta consultada no prescribe una llamada en vivo ni una mejora de energía: queda por confirmar qué evidencia AWS acepta la evaluación.

## Evidencia que sostienen los tres archivos

**Resultado actual seleccionado.** Ejecución del frente B del 16 de octubre, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`, base `94a4e1d`. Caso público de Ann Arbor: dos vehículos, 20 locales y 60 cargadores disponibles; capacidad útil supuesta 24 kWh, batería inicial 60 %, reserva 2,4 kWh y consumo supuesto 0,2 kWh/km. Atiende 20/20 en dos rutas, sin recargas; estima 14,862896927466371 kWh. Las comprobaciones viales y de batería pasan. El máximo de entregas está probado, pero la energía termina por tiempo: cota 12,58485110246041 kWh y gap 15,327064677385824 %. No es energía medida en vehículos ni óptimo energético probado.

La pantalla redondea energía a 14,9; las slides muestran 14,863. Es el mismo resultado. El presupuesto del solver fue 10 s; la petición completa duró 136,046 s y la preparación vial fría previa 272,551 s bajo carga. No se promete cálculo completo en diez segundos.

**AWS documentado, distinto del caso anterior.** `docs/solver-repair.md` registra un par sintético de 16 clientes y 60 s por modo. Estándar: 62,678266 kWh. Adaptativo: 62,735580 kWh, dos decisiones Bedrock aplicadas. Ambos atienden 16/16; la cobertura completa precedió a la primera respuesta LLM. Esto acredita el mecanismo documentado, no ventaja de energía ni causalidad general.

**Regresión de desarrollo, B13.** Seis instancias sintéticas de 16/24/40 clientes, semilla 101, solver 0, un hilo, 20 s, sin LLM: cobertura completa pasa de 0/6 a 6/6 tras reparar el motor. La instancia nueva clustered de 40 queda en 39/40. No se presenta como evaluación independiente de generalización ni mejora causada por IA.

El JSON actual está en `B/results/road-competition-execution.json`. El manifiesto `C/assets/manifest.json` registra las capturas, sus hashes, revisión y `run_id`; las notas del PPTX conservan la procedencia. El estado AWS local procede de `B/results/aws-connection.json`, `B/logs/aws-real/01/error.json` y `B/logs/aws-real/runs/f68dd709-6824-4fb8-aa75-f15f75b55700/logs/llm-decision.json`. La revisión de contenido está en `C/reviews/content-review.md`.

## Preparación de escenario

1. Elegir una sola propuesta y ensayar a tiempo real. Confirmar con la organización duración y preguntas.
2. Abrir el PPTX en el equipo de exposición, comprobar Arial, imágenes y gráficos, y ensayar pantalla externa. La validación de esta entrega importó y renderizó los PPTX finales; no fue una sesión en Microsoft PowerPoint.
3. Para una demo web, cargar antes el resultado identificado. Señalar 20/20, dos rutas, batería y una parada; evitar iniciar una preparación fría durante los cinco minutos. Si se abre Resumen, mostrar su cabecera: la ejecución contiene 2166 pasos viales y no conviene recorrer la lista entera.
4. Preparar evidencia original de AWS, identificada y sin secretos. Si se muestra el ensayo anterior, decir que es una ejecución documentada. Los errores y el fallback locales no acreditan llamadas nuevas exitosas; confirmar el acceso y el formato de evidencia aceptado.
5. Tener el PDF local abierto como respaldo. Las capturas son resultados reales guardados; nunca anunciarlas como cálculo en vivo.

## Pendientes por prioridad

| Prioridad | Dato o acción | Cómo cerrarlo | Responsable propuesto | Slides afectadas |
|---|---|---|---|---|
| Antes de exponer | Evidencia AWS y acceso local sin éxito acreditado | Resolver credenciales/sesión, revisar registros originales y confirmar evidencia aceptada; verificar acceso con presupuesto acordado. | B y Daniel | A5, B5/B7, C6, respaldo 11 |
| Antes de exponer | Duración y ensayo | Confirmar con organización; cronometrar el guion y la navegación. | Diego / coordinación | Todas |
| Antes de exponer | Apertura en equipo real | Comprobar PPTX, proyección y resultado guardado. | Diego | Todas |
| Alta para defender valor del LLM | Comparación repetida | Estándar, determinista y LLM; mismas instancias, cumplimiento, presupuesto y semillas nuevas; registrar fallos/costo. | Daniel y Lucas | B7 y respaldo 11 |
| Piloto | Beneficio del operador | Tiempo de preparar y revisar, errores y aceptación sobre una tarea acordada. | Diego y contraparte CASE, si se acuerda | A6/A8, B8, C8 |
| Piloto | Costos, energía y emisiones | Referencia equivalente, consumo y factores adecuados; incluir AWS y operación. | Equipo y CASE, por acordar | A6/A7 y respaldo 12 |
| Continuidad | Entrega y mantenimiento | Acordar datos autorizados, red, acceso, responsable y presupuesto. | Diego, Daniel y Lucas | A7, B8, C7/C8 |

## Validación de la entrega

Los tres PPTX conservan textos, formas, conexiones y tablas nativas. B incorpora dos gráficos nativos y dos hojas de datos incrustadas. Los logos y las capturas son imágenes. Las notas conservan alcance y fuentes.

Se verificaron importación, cantidad de diapositivas, ocho slides visibles por deck, respaldos ocultos, notas y editabilidad estructural. Los PPTX finales se renderizaron completos para revisión visual individual. Los PDF son copias rasterizadas de esos renders, destinadas a revisión y contingencia; la edición se realiza en el PPTX.

No se ejecutó un nuevo benchmark ni una llamada AWS desde C, ni se cambió el software. Quedan fuera de esta validación el ensayo oral y la apertura en la versión de PowerPoint del equipo de exposición.
