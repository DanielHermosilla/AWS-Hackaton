# Investigación académica · ZMD Mobility

Fecha de corte y consulta: **16 de octubre de 2026**. Revisión narrativa focalizada; no es una revisión sistemática ni una auditoría del código del motor.

## Conclusión que cambia el pitch

La contribución defendible es **adaptar y evaluar un supervisor LLM acotado para un planificador eléctrico verificable, con trazabilidad del alcance de cada resultado**. La literatura ya contiene ruteo eléctrico exacto con recargas parciales, generación de columnas, heurísticas híbridas, configuración automática de solvers, LLM para configurar MIP y LLM aplicados directamente a EVRP. Por ello, no se sostiene presentar como invención propia BPC, la combinación general LLM + optimización, ni la primera aplicación LLM + ruteo eléctrico. [R02, R05, R10, R13, R15–R18]

La búsqueda **no establece que la combinación concreta de ZMD sea inédita**. Sí identifica una contribución aplicada defendible: delimitar las decisiones que puede recomendar la IA; conservar formulación, factibilidad y reglas de certificación; medir la utilidad neta frente a alternativas sin LLM; y ofrecer a CASE una ejecución comprensible y reproducible. La implementación y su aceptación funcional tienen evidencia local; la mejora atribuible al supervisor todavía requiere evaluación comparativa.

**Alcance actualizado por elección del usuario:** se evalúa `main@9f030276d6c92502dafc66eccc2ea9150ce8116f`, identificado por la verificación remota del agente integrador. Se leyó mediante `git show` los documentos `docs/integration-beta.md`, `docs/webapp-integration.md` y `docs/main-integration-validation.md` de ese commit. Sustituyen la descripción histórica de `codex/webapp@a372d03` sin AWS. La integración vigente incluye un controlador asíncrono mediante Bedrock, búsqueda especializada, preparación vial y validación independiente; la confirmación de implementación y ejecución procede de la auditoría del integrador y del acta, no de un nuevo experimento realizado durante esta revisión académica.

El acta documenta una llamada y una decisión LLM **aplicada** en el escenario de 40 clientes —20 públicos y 20 sintéticos—. Las políticas `standard` y `adaptive` completaron 40 entregas y obtuvieron la misma energía, **14,56660712 kWh**, en una corrida por variante. La fase de entregas probó su máximo y la energética terminó por `energy_gap_limit`, sin certificar óptimo energético exacto. En el escenario de 20 clientes, el solver terminó antes de recibir la respuesta y no aplicó una decisión LLM. Estas pruebas acreditan integración operativa y aceptación funcional bajo los supuestos registrados; no establecen aceleración general, mejora energética ni un efecto causal del LLM.

**Redacción útil hoy:** «ZMD Mobility integra un motor de optimización eléctrica con un supervisor LLM mediante AWS Bedrock. El supervisor recomienda acciones de búsqueda autorizadas; la factibilidad de las rutas se comprueba de forma independiente y el motor determina las cotas y el alcance de cada resultado».

**Evidencia que puede acompañarla:** «En la prueba de aceptación de 40 clientes se aplicó una decisión del supervisor y se conservaron las 40 entregas y la misma energía que con la política estándar. Estamos pendientes de un benchmark con repeticiones para estimar si el supervisor aporta mejoras y a qué costo». Fuente: `git show 9f030276d6c92502dafc66eccc2ea9150ce8116f:docs/main-integration-validation.md`.

Evitar «la IA garantiza la mejor ruta», «inventamos un algoritmo BPC» y «reducimos el tiempo gracias al LLM» sin prueba específica.

## Método y cobertura

**Pregunta:** ¿qué antecedentes sustentan o debilitan la originalidad de un planificador EV con BPC/heurísticas y un supervisor LLM limitado, y qué evidencia requiere afirmar factibilidad, optimalidad y mejora?

Se eligieron 18 referencias temáticas por relevancia directa, valor fundacional o cercanía a la propuesta. La selección comprende 14 publicaciones científicas —incluidos un capítulo fundacional, una revisión metodológica y actas—, dos preprints arXiv recientes, un working paper SSRN y un sitio de investigación con código. No se presentan como 18 experimentos independientes.

**Criterios aplicados:**

- Incluir métodos EVRP con batería/recarga, pricing y BPC; heurísticas reutilizables; configuración/selección/control de algoritmos; y trabajos LLM suficientemente próximos para cuestionar la originalidad.
- Priorizar originales editoriales, repositorios de autores, arXiv, actas oficiales y registro DOI. Las páginas agregadoras sirvieron para descubrir fuentes, no para sostener los hallazgos.
- No inferir equivalencia entre variantes: VRP con visitas obligatorias, EVRP con ventanas, shortest path de un vehículo y maximización de entregas son problemas diferentes.
- Conservar antecedentes negativos o que limitan la propuesta. No elegir solo resultados favorables.
- Excluir como apoyo científico blogs, resúmenes automáticos y páginas comerciales; no interpretar una mención «inspirado en LLM» como una llamada real a un LLM.

**Recuperación:** búsquedas web por títulos y por conceptos; rastreo retrospectivo de referencias en Jacquillat–Lo y GRIMIP; fichas arXiv; consultas Crossref por título y DOI; verificación de registro mediante DOI Handle API. La búsqueda web es una muestra ordenada por relevancia, no una exportación exhaustiva de Scopus/Web of Science. No se realizó una búsqueda de citas hacia delante completa ni un cribado por dos revisores. Se registra por referencia si hubo texto completo, secciones seleccionadas o solo resumen.

**Control bibliográfico:** los 17 DOI del corpus temático —LLM4MIP no declara DOI— y el DOI de atribución metodológica K-Dense devolvieron `responseCode = 1` y el identificador coincidente en Handle. Crossref confirmó 14 fichas temáticas de publicaciones/SSRN: dos mediante búsqueda por título y doce mediante consulta individual. Para arXiv se contrastaron ficha, autores y versión; para LLM4MIP, sitio y commit. DOI registrado confirma identidad, no validez del método ni de una afirmación.

Hubo HTTP 429 en búsquedas Crossref iniciales; las consultas individuales posteriores recuperaron las fichas pendientes. Varias aperturas editoriales devolvieron 403/error; se usaron copias de autor o fichas primarias y se mantiene la limitación de lectura. No se auditó exhaustivamente retractaciones/correcciones. No se ejecutó un metaanálisis ni se combinaron porcentajes de estudios con diferentes instancias, objetivos o presupuestos.

La evaluación de evidencia considera cuatro dimensiones, sin una puntuación artificial: identidad verificable, nivel de lectura, relación con el problema de ZMD y alcance de la afirmación. Una publicación revisada por pares no prueba transferencia al caso local; un preprint cercano sí puede refutar una afirmación de prioridad demasiado amplia.

## Síntesis técnica

### Ruteo eléctrico, recarga y energía

La literatura separa decisiones de secuencia y servicio, cantidad de carga, tiempo de carga y estado energético. Schneider et al. establecen una formulación y heurística EVRPTW; Desaulniers et al. muestran BPC para cuatro variantes, incluidas recargas múltiples y parciales. Montoya et al. incorporan una aproximación por tramos de la carga no lineal. Estas fuentes respaldan modelar los recursos relevantes; no convierten ventanas, demanda de carga o jornadas en requisitos oficiales de CASE. [R01–R03]

Baum et al. proporcionan una razón técnica para conservar perfiles energéticos: con regeneración y capacidad finita, el estado de batería a lo largo de un camino importa, y sumar un consumo neto no caracteriza toda su factibilidad. Su problema es un trayecto de un vehículo, por lo que su resultado no resuelve automáticamente la asignación de entregas a una flota. [R04]

**Consecuencia aplicada:** si se agregan calles en caminos, hay dos verificaciones diferentes: que el perfil reproduce el comportamiento energético del camino elegido y que la reducción conserva todas las alternativas relevantes. La primera no demuestra la segunda. La garantía debe nombrar grafo, perfiles, supuestos y restricciones realmente utilizados.

### BPC, pool de rutas y certificados

BPC/BCP es una familia consolidada: un maestro selecciona rutas; el pricing encuentra columnas con coste reducido favorable o establece que no existen; cortes válidos y branching apropiado completan la resolución entera. La ingeniería del pricing y de los recursos es sustantiva; no equivale a ejecutar un MIP sobre rutas precalculadas. [R02, R05]

Jacquillat y Lo son especialmente útiles: su preprint demuestra exactitud del pricing por subcaminos y convergencia de las relajaciones, pero **§3.3 declara que el procedimiento global se evalúa como heurístico porque no implementa branching**. Por su parte, Froger et al. construyen un pool mediante ILS y ensamblan soluciones con branch-and-cut: una matheurística pertinente, sin que el nombre de su componente exacto certifique el problema completo. [R06, R14]

Distinciones necesarias para el discurso y la UI:

| Evidencia disponible | Afirmación admisible | Lo que todavía falta |
|---|---|---|
| Una ruta supera el comprobador | Factible para el modelo y datos declarados | Prueba de mejor calidad o cobertura completa del espacio |
| El MIP selecciona óptimamente dentro de un pool limitado | Óptimo del problema restringido | Demostrar suficiencia del pool o usar cotas válidas para el problema completo |
| El pricing exhaustivo cierra la generación de columnas | Relajación del maestro resuelta, bajo sus hipótesis | Resolver la integralidad, salvo que una solución entera cierre una cota válida |
| Pricing se interrumpe o poda sin justificación exacta | Puede haber una solución factible útil | No se ha demostrado ausencia de columnas mejorantes |
| Incumbente y cota global válida coinciden | Optimalidad bajo tolerancias y alcance declarados | No extiende por sí sola el resultado a otra red o energía real |
| Las dos fases lexicográficas se prueban | Óptimo lexicográfico del modelo | No es equivalente a agotar el presupuesto en ambas fases |

La tabla es una derivación metodológica de R02/R05/R14, no una certificación del código de Daniel. En minimización, el óptimo de un maestro restringido puede estar por encima del óptimo completo; usarlo automáticamente como cota inferior global es incorrecto. En maximización se invierte la orientación correspondiente. Una solución entera del pool puede aportar un incumbente válido si cada ruta y el ensamblaje son factibles.

### Heurísticas reutilizables y control

ALNS ya adapta el uso de operadores; HGS ya combina evolución, búsqueda local y manejo de diversidad. La integración de búsqueda heurística y programación matemática tiene antecedentes directos en EVRP. Se puede aportar ingeniería relevante con estas técnicas, pero nombrarlas o combinarlas no demuestra por sí solo novedad. [R06–R08]

Conviene distinguir cuatro tareas: **selección** elige un algoritmo de un portafolio; **configuración** fija parámetros; **configuración dinámica** cambia decisiones según el estado de ejecución; **generación de heurísticas** produce nuevos procedimientos. Rice, ParamILS, DAC y ReEvo cubren respectivamente esas líneas. Un LLM que propone un preset antes de resolver no debe presentarse como un controlador que interviene durante todo el árbol. [R09–R11, R13]

Bengio et al. sitúan el aprendizaje dentro de algoritmos combinatorios y resaltan la distribución de instancias relevante. Para ZMD, la pregunta empírica es si una política ayuda a esta familia de instancias fuera de las usadas para elegirla. Que funcione en CVRP sin batería o en MIPLIB no implica que ayude al grafo energético del concurso. [R12]

### Los antecedentes que más cuestionan la originalidad

| Antecedente | Cercanía a la idea | Diferencia que puede delimitar ZMD, pendiente de demostrar |
|---|---|---|
| GRIMIP [R15] | Configuración MIP específica de instancia mediante LLM y optimización bayesiana | Un catálogo cerrado de acciones EV, una política explícita de fallback y evaluación con costo total |
| LLM4MIP [R16] | Análisis estructural, experimentos, mejoras primales y duales con solvers y verificaciones | Adaptación a familia fija EV y servicio reproducible; no reproducción literal del estudio |
| Zafar–Bayhan 2025 [R17] | LLM aplicado directamente a EVRP | Su abstracción requiere pasar por nodo EV; no acredita el mismo balance energético y alcance de certificados |
| Zafar et al. 2026 [R18] | Bucle de generación, ejecución y reparación de código para charging/routing | El controlador documentado de ZMD opera sobre un motor preservado y decisiones tipadas; evaluar su desempeño requiere otro protocolo |
| ReEvo [R13] | LLM como hiperheurística con feedback experimental | Genera código de heurísticas; no es lo mismo que seleccionar parámetros permitidos |

No trasladar cifras de estos estudios al pitch como ahorro de ZMD. GRIMIP reporta además resultados inconsistentes de recomendaciones LLM de una sola llamada frente al default (tabla 1), una razón concreta para medir y conservar una alternativa estándar. LLM4MIP advierte en el README del commit inspeccionado que sus resultados agregados son comparaciones descriptivas contra baselines fijos, no una comparación causal a igual presupuesto. [R15, R16]

## Experimento mínimo propuesto para sustentar la contribución

Esta sección propone ampliar la aceptación funcional ya documentada en `main@9f03027` hacia un estudio comparativo. La llamada aplicada en 40 clientes prueba que el controlador participa en una ejecución; una corrida por variante con igual energía no sustituye el benchmark siguiente.

1. **Congelar el problema:** misma instancia, formulación, energía, red, objetivos, tolerancias, recursos y reglas de certificación. Separar desarrollo de evaluación; no elegir prompts mirando la instancia reservada.
2. **Comparar alternativas pertinentes:** configuración estándar; política determinista o configuración sin LLM; política LLM acotada. Para atribuir una diferencia al LLM, mantener el resto del pipeline igual. Un configurador clásico puede servir de comparación adicional si su costo cabe en el protocolo. [R10–R12]
3. **Contabilizar todo el costo:** llamadas, preparación del perfil, experimentos, arranques y búsqueda. Informar por separado tiempo del solver, tiempo total y tokens/costo cuando la tarifa esté verificada. En el controlador asíncrono, no sumar intervalos de inferencia y búsqueda que se solapan. Comparar tanto calidad a presupuesto total fijo como costo para alcanzar una meta.
4. **Registrar fallos y decisiones:** propuesta recibida, aceptación/rechazo, fallback, cambios efectivos, semilla, versión de modelo/solver, hashes, solución y prueba por fase. Un JSON bien formado no demuestra que la opción sea válida para esa versión.
5. **Medir conforme al objetivo:** primero factibilidad y entregas; después energía al mismo cumplimiento. No promediar kWh entre alternativas que entregan cantidades diferentes como si fueran equivalentes. Para certificados, informar cota y estado por fase.
6. **Evaluar varias instancias y repeticiones:** tamaños, cargadores, escasez energética, regeneración y casos sin incumbente. Mostrar dispersión, degradaciones y costo de configuración; conservar comparaciones pareadas. No reportar solo la mejor semilla.
7. **Comprobar la contribución de cada parte:** si mejoran warm starts o heurísticas, evaluar esas mismas opciones con selección determinista. Así se distingue el beneficio del catálogo de acciones del beneficio de que el LLM las elija.

«Seguro» debería significar aquí **acciones admitidas y validación independientes de la recomendación**, no ausencia garantizada de errores operacionales. La factibilidad matemática se limita al modelo energético y a los datos. El LLM no debe autorizar eliminar rutas, cambiar restricciones o declarar completo el pricing.

## Referencias anotadas

Los límites de transferencia que siguen son evaluaciones de esta revisión, salvo donde se identifica una limitación declarada por el propio artículo. “Resumen” significa que no se auditó todo el método ni se reprodujeron sus resultados.

### R01 — EVRP fundacional

Schneider, M.; Stenger, A.; Goeke, D. (2014). **The Electric Vehicle-Routing Problem with Time Windows and Recharging Stations.** *Transportation Science*, 48(4), 500–520. DOI: [10.1287/trsc.2013.0490](https://doi.org/10.1287/trsc.2013.0490).

- **Evidencia:** formulación EVRPTW y heurística híbrida VNS–tabu; la recarga forma parte de la planificación.
- **Límite:** variantes, objetivos y restricciones no coinciden automáticamente con maximizar entregas de CASE; no acredita realismo de nuestra red.
- **Uso en pitch:** ubicar la base de investigación del problema, sin reclamar creación de EVRP.
- **Comprobación:** ficha y resumen editorial; identidad Crossref y DOI verificados. Texto integral no evaluado.

### R02 — BPC exacto y recarga parcial

Desaulniers, G.; Errico, F.; Irnich, S.; Schneider, M. (2016). **Exact Algorithms for Electric Vehicle-Routing Problems with Time Windows.** *Operations Research*, 64(6), 1388–1405. DOI: [10.1287/opre.2016.1535](https://doi.org/10.1287/opre.2016.1535).

- **Evidencia:** algoritmos branch-price-and-cut para recarga única/múltiple y completa/parcial, con labeling y funciones de extensión de recursos.
- **Límite:** su exactitud corresponde a esas formulaciones; no se transfiere por usar también SCIP o la palabra BPC.
- **Uso en pitch:** atribución clara del método y justificación de pricing especializado.
- **Comprobación:** resumen editorial y metadatos Crossref; DOI verificado. No auditoría independiente de todas las demostraciones.

### R03 — Recarga no lineal

Montoya, A.; Guéret, C.; Mendoza, J. E.; Villegas, J. G. (2017). **The electric vehicle routing problem with nonlinear charging function.** *Transportation Research Part B: Methodological*, 103, 87–110. DOI: [10.1016/j.trb.2017.02.004](https://doi.org/10.1016/j.trb.2017.02.004).

- **Evidencia:** aborda la carga no lineal mediante aproximación por tramos y un método de resolución específico.
- **Límite:** representar esa relación exige información y supuestos de carga; no demuestra que el `max_power_kw` del CSV sea potencia constante aceptada por un Leaf.
- **Uso en pitch:** explicar por qué recargar no es un tiempo universal fijo.
- **Comprobación:** metadatos Crossref y extractos editoriales; acceso al artículo falló en aperturas directas. No se atribuyen cifras ni una lectura integral.

### R04 — Shortest path, batería y regeneración

Baum, M.; Dibbelt, J.; Gemsa, A.; Wagner, D.; Zündorf, T. (2019). **Shortest Feasible Paths with Charging Stops for Battery Electric Vehicles.** *Transportation Science*, 53(6), 1627–1655. DOI: [10.1287/trsc.2018.0889](https://doi.org/10.1287/trsc.2018.0889). [Copia de autor](https://arxiv.org/abs/1910.09812).

- **Evidencia:** shortest path con recursos, perfiles de SoC, regeneración saturada y decisiones de recarga; §2 define factibilidad durante el camino.
- **Límite:** resuelve trayectos de un vehículo, no el problema completo de servicio de una flota; depende del modelo de consumo.
- **Uso en pitch:** fundamentar validación por segmentos y perfiles.
- **Comprobación:** ficha editorial, Crossref y texto completo accesible; lectura focalizada de introducción/modelo (§2). DOI verificado.

### R05 — BPC genérico para routing

Pessoa, A.; Sadykov, R.; Uchoa, E.; Vanderbeck, F. (2020). **A generic exact solver for vehicle routing and related problems.** *Mathematical Programming*, 183, 483–523. DOI: [10.1007/s10107-020-01523-z](https://doi.org/10.1007/s10107-020-01523-z).

- **Evidencia:** solver BCP genérico que integra relajación ng-path, cortes, enumeración y branching para una amplia clase de VRP.
- **Límite:** la adaptación exige que recursos y representación del problema encajen; no asegura factibilidad energética de una adaptación.
- **Uso en pitch:** mostrar que se construye sobre investigación consolidada y reutilizable.
- **Comprobación:** resumen y ficha Springer, Crossref y DOI. Texto de suscripción no evaluado íntegramente.

### R06 — Matheurística EV mediante pool y ensamblaje

Froger, A.; Jabali, O.; Mendoza, J. E.; Laporte, G. (2022). **The Electric Vehicle Routing Problem with Capacitated Charging Stations.** *Transportation Science*, 56(2), 460–482. DOI: [10.1287/trsc.2021.1111](https://doi.org/10.1287/trsc.2021.1111).

- **Evidencia:** combina ILS para generar rutas con branch-and-cut para ensamblarlas, considerando carga no lineal y capacidad de estaciones.
- **Límite:** el componente exacto opera sobre rutas generadas; no debe reinterpretarse como prueba global automática. Capacidad temporal de cargadores es una variante, no una regla acreditada de CASE.
- **Uso en pitch:** antecedente directo del enfoque pool + optimización.
- **Comprobación:** resumen editorial y Crossref; DOI verificado. Año del volumen 2022; publicación online 2021.

### R07 — ALNS

Ropke, S.; Pisinger, D. (2006). **An Adaptive Large Neighborhood Search Heuristic for the Pickup and Delivery Problem with Time Windows.** *Transportation Science*, 40(4), 455–472. DOI: [10.1287/trsc.1050.0135](https://doi.org/10.1287/trsc.1050.0135).

- **Evidencia:** marco ALNS con varias estrategias de destrucción/reparación y adaptación según desempeño.
- **Límite:** se evalúa en pickup-and-delivery con ventanas; sus operadores no son automáticamente factibles para batería y recarga.
- **Uso en pitch:** atribuir la búsqueda adaptativa y describir qué adaptación concreta aporta ZMD.
- **Comprobación:** ficha/resumen editorial y Crossref; DOI verificado. No se reimplementó ni reprodujo el experimento.

### R08 — Búsqueda genética híbrida/memética

Vidal, T. (2022). **Hybrid genetic search for the CVRP: Open-source implementation and SWAP* neighborhood.** *Computers & Operations Research*, 140, 105643. DOI: [10.1016/j.cor.2021.105643](https://doi.org/10.1016/j.cor.2021.105643). [Copia de autor](https://arxiv.org/abs/2012.10384).

- **Evidencia:** HGS combina evolución y búsqueda local; documenta una implementación abierta y SWAP*.
- **Límite:** está especializado en CVRP, sin los recursos EV del proyecto; buen desempeño heurístico no certifica optimalidad.
- **Uso en pitch:** referencia para describir búsqueda híbrida y distinguir la combinación propia de una reproducción exacta de HGS.
- **Comprobación:** resumen del autor, referencia editorial y Crossref; DOI verificado. Se usa año de revista 2022, no depósito arXiv 2020.

### R09 — Selección de algoritmos

Rice, J. R. (1976). **The Algorithm Selection Problem.** *Advances in Computers*, 15, 65–118. DOI: [10.1016/S0065-2458(08)60520-3](https://doi.org/10.1016/S0065-2458(08)60520-3).

- **Evidencia:** encuadra la selección de algoritmos usando características del problema y medidas de desempeño.
- **Límite:** es un fundamento conceptual, no evidencia empírica sobre LLM, EVRP o SCIP.
- **Uso en pitch:** precisar el papel del supervisor como selección entre opciones, evitando confundirlo con crear un solver.
- **Comprobación:** resumen editorial recuperado en búsqueda y ficha Crossref; DOI verificado. Apertura del texto editorial denegada.

### R10 — Configuración automática anterior a los LLM

Hutter, F.; Hoos, H. H.; Leyton-Brown, K.; Stützle, T. (2009). **ParamILS: An Automatic Algorithm Configuration Framework.** *Journal of Artificial Intelligence Research*, 36, 267–306. DOI: [10.1613/jair.2861](https://doi.org/10.1613/jair.2861).

- **Evidencia:** configuración por búsqueda local, evaluación adaptativa y experimentos con SAT y CPLEX.
- **Límite:** sus mejoras son específicas de configuraciones/instancias; tampoco justifican prometer mejora universal por autotuning.
- **Uso en pitch:** reconocer que el baseline debe incluir estrategias razonables sin LLM.
- **Comprobación:** ficha y resumen JAIR, Crossref y DOI. Se sigue orden de autores editorial; la ficha arXiv presenta otro orden y un depósito posterior.

### R11 — Configuración dinámica

Adriaensen, S.; Biedenkapp, A.; Shala, G.; Awad, N.; Eimer, T.; Lindauer, M.; Hutter, F. (2022). **Automated Dynamic Algorithm Configuration.** *Journal of Artificial Intelligence Research*, 75, 1633–1699. DOI: [10.1613/jair.1.13922](https://doi.org/10.1613/jair.1.13922). [Copia de autor](https://arxiv.org/abs/2205.13881).

- **Evidencia:** formaliza DAC y revisa métodos/casos donde la configuración cambia durante la ejecución.
- **Límite:** DAC es un problema de control; no basta una recomendación previa para afirmar control dinámico.
- **Uso en pitch:** nombrar correctamente el alcance del supervisor.
- **Comprobación:** resumen arXiv, ficha institucional de autores y Crossref; DOI verificado. No se reproduce su evaluación.

### R12 — ML dentro de optimización combinatoria

Bengio, Y.; Lodi, A.; Prouvost, A. (2021). **Machine learning for combinatorial optimization: A methodological tour d’horizon.** *European Journal of Operational Research*, 290(2), 405–421. DOI: [10.1016/j.ejor.2020.07.063](https://doi.org/10.1016/j.ejor.2020.07.063). [Copia de autor](https://arxiv.org/abs/1811.06128).

- **Evidencia:** revisión metodológica de roles del aprendizaje dentro de algoritmos, con atención a la distribución de problemas.
- **Límite:** es una síntesis conceptual, no un ensayo que pruebe rendimiento de ZMD ni de LLM recientes.
- **Uso en pitch:** situar «IA orienta decisiones del algoritmo» como una línea establecida y evaluar generalización.
- **Comprobación:** resumen del artículo y Crossref; DOI verificado.

### R13 — LLM como hiperheurística

Ye, H.; Wang, J.; Cao, Z.; Berto, F.; Hua, C.; Kim, H.; Park, J.; Song, G. (2024). **ReEvo: Large Language Models as Hyper-Heuristics with Reflective Evolution.** *Advances in Neural Information Processing Systems*, 37. [Actas y artículo](https://proceedings.neurips.cc/paper_files/paper/2024/hash/4ced59d480e07d290b6f29fc8798f195-Abstract-Conference.html). DOI del preprint: [10.48550/arXiv.2402.01145](https://doi.org/10.48550/arXiv.2402.01145).

- **Evidencia:** evolución de código heurístico con feedback y reflexión LLM para varios problemas combinatorios.
- **Límite:** generación de procedimientos no equivale a configuración tipada de un motor fijo; no aporta certificado global para EVRP.
- **Uso en pitch:** antecedente fuerte contra «primera IA que diseña/adapta heurísticas».
- **Comprobación:** actas oficiales y PDF; lectura focalizada de método (§3–4). DOI arXiv verificado; no se inventa DOI para las actas.

### R14 — Pricing exacto, procedimiento global heurístico

Jacquillat, A.; Lo, S. (2024; revisión 2026). **Subpath-Based Column Generation for Electric Vehicle Routing Problems.** Preprint arXiv:2407.02640, versión consultada v3, 22-09-2026. DOI: [10.48550/arXiv.2407.02640](https://doi.org/10.48550/arXiv.2407.02640). [Texto v3](https://arxiv.org/html/2407.02640v3).

- **Evidencia:** pricing por subcaminos y pruebas de dominancia/convergencia para EVRP con carga no lineal.
- **Límite declarado:** §3.3 indica ausencia de branching; la evaluación del método completo es heurística.
- **Uso en pitch:** ejemplo especialmente claro para delimitar certificados.
- **Comprobación:** ficha y texto completo accesible; lectura focalizada de §1, §3.3 y descripción del maestro restringido. No se encontró referencia editorial en la ficha consultada.

### R15 — Configuración MIP con LLM, antecedente inmediato

Luo, Y.; Chen, X.; Wang, C.; Zhu, F.; Zhong, T.; Yu, T. (2026). **GRIMIP: A General Framework for Instance-Specific Configuration of MIP Solvers Using LLMs.** Preprint arXiv:2606.23299, versión consultada v2, 05-08-2026. DOI: [10.48550/arXiv.2606.23299](https://doi.org/10.48550/arXiv.2606.23299). [Texto v2](https://arxiv.org/html/2606.23299v2).

- **Evidencia:** combina LLM y optimización bayesiana para configuración específica de instancia; presenta baselines y ablaciones.
- **Límite:** preprint no replicado aquí, benchmarks ajenos a CASE. La tabla 1 desaconseja asumir que one-shot mejora el default.
- **Uso en pitch:** delimitar la contribución a adaptación y evidencia local.
- **Comprobación:** ficha, DOI y secciones seleccionadas del texto. La portada HTML usa una variante del título; la referencia conserva la ficha arXiv.

### R16 — LLM4MIP

Huang, Y.; Gao, W.; Ge, D.; Udell, M.; Ye, Y. (2026). **How Much Can LLMs Help Solve MIPs?** Sitio de investigación LLM4MIP, actualización 07-10-2026. [Sitio](https://llm4mip.github.io/). [Repositorio en commit inspeccionado](https://github.com/LLM4MIP/llm4mip.github.io/tree/9335a69f446244f28d5b406eb66ddf13afa1d2e9). **Sin DOI declarado**; el sitio indica informe técnico pendiente.

- **Evidencia:** workflows de diagnóstico primal/dual, experimentación y verificación; materiales públicos reutilizables.
- **Límite declarado:** el README distingue comparación descriptiva de comparación causal a presupuesto igual. No valida resultados de ZMD.
- **Uso en pitch:** procedencia de la adaptación, con atribución; distinguir qué se reutilizó y qué se excluyó.
- **Comprobación:** sitio y lectura de README, skills primal/dual y plantillas del SHA. No se ejecutaron sus experimentos.

### R17 — LLM + EVRP ya publicado

Zafar, U.; Bayhan, S. (2025). **Using Large Language Models to Solve the Electric Vehicle Routing Problem with Advanced Prompting Techniques.** *2025 IEEE 19th International Conference on Compatibility, Power Electronics and Power Engineering (CPE-POWERENG)*, 1–6. DOI: [10.1109/CPE-POWERENG63314.2025.11027311](https://doi.org/10.1109/CPE-POWERENG63314.2025.11027311). [Ficha de los autores](https://elmi.hbku.edu.qa/en/publications/using-large-language-models-to-solve-the-electric-vehicle-routing/).

- **Evidencia:** experimenta con prompting explícito y self-checks para EVRP.
- **Límite declarado en resumen:** abstrae EVRP como VRP con paso por un nodo EV; self-check no equivale a comprobación energética independiente.
- **Uso en pitch:** impide afirmar primera combinación LLM/EVRP, manteniendo diferencias concretas.
- **Comprobación:** resumen institucional de autores y Crossref; DOI verificado. Texto integral no recuperado.

### R18 — Desarrollo iterativo de solvers EV mediante LLM

Zafar, U.; Bayhan, S.; Abdul Jabbar, A.; Jovanovic, R. (2026). **An Evaluation-Driven Iterative Refinement Framework for Human-in-the-Loop EV Charging and Routing Solvers.** Working paper SSRN, publicado en el repositorio el 08-07-2026. DOI: [10.2139/ssrn.7081500](https://doi.org/10.2139/ssrn.7081500).

- **Evidencia:** el resumen describe generación, prueba y reparación de código con feedback, en tareas charging/routing.
- **Límite:** preprint; solo resumen primario recuperado. Usa también juez LLM e inspección manual, que no equivalen a certificado matemático global.
- **Uso en pitch:** antecedente próximo para acotar la originalidad a un supervisor de acciones sobre un motor preservado.
- **Comprobación:** Crossref, DOI y resumen SSRN indexado; apertura directa bloqueada. Título normalizado separando el error tipográfico `forHuman`.

## Registro de búsqueda

Todas las consultas siguientes se realizaron el **16-10-2026**. No se asigna un «total de artículos» a búsquedas web ordenadas; la herramienta entrega muestras variables. Los fallos de acceso no se cuentan como exclusiones científicas.

| Grupo | Consultas exactas de descubrimiento/verificación | Resultado utilizado |
|---|---|---|
| Batería/red | `Baum Dibbelt Gemsa Wagner Zundorf Shortest Feasible Paths Battery Electric Vehicles 2017` | Distingue artículos 2017 de la versión de revista 2019 elegida |
| BPC | `Pessoa Sadykov Uchoa Vanderbeck generic exact solver vehicle routing 2020 DOI`; `"A generic exact solver for vehicle routing and related problems" DOI 2020` | R05 y ficha Springer |
| Heurísticas | `Ropke Pisinger 2006 adaptive large neighborhood search DOI`; `Vidal Hybrid genetic search capacitated vehicle routing problem 2022 SWAP DOI` | R07–R08 |
| EV no lineal | `Liang Dabia Luo 2021 electric vehicle routing nonlinear charging branch price cut DOI`; `"Liang" "Dabia" "Luo" "Nonlinear Charging" DOI`; `"The electric vehicle routing problem with nonlinear charging function" "Montoya"` | R03; Liang quedó como antecedente adicional no incluido por foco y solapamiento |
| Control/ML | `Adriaensen Biedenkapp Shala Awad Eimer Lindauer Hutter 2022 Automated Dynamic Algorithm Configuration DOI`; `"Automated Dynamic Algorithm Configuration" "10.1613"`; `Bengio Lodi Prouvost 2021 Machine learning combinatorial optimization methodological tour horizon doi` | R11–R12 |
| Selección/configuración | `"ParamILS: An Automatic Algorithm Configuration Framework"`; `"The Algorithm Selection Problem" Rice 1976 DOI` | R09–R10 |
| LLM hiperheurísticas | `ReEvo Large Language Models Hyper Heuristics Reflective Evolution NeurIPS 2024 authors`; `"Mathematical discoveries from program search with large language models"` | R13; FunSearch descubierto, no incluido para priorizar antecedentes EV/control más cercanos |
| Originalidad EV/LLM | `"7081500" "Zafar"`; `"LLM" "electric vehicle" "Zafar" "routing"`; `"large language models" "electric vehicle routing"`; `"large language model" "branch-and-price"` | R17–R18, y candidatos adyacentes |
| Verificación SSRN | `site:papers.ssrn.com "7081500" "Abstract"`; `"An Evaluation-Driven Iterative Refinement Framework"`; misma frase con `"July"` y con `"code"` | Resumen primario y fecha de R18 |
| Método | `"Scientific Agent Skills" "literature-review" "core_workflow.md"` | Referencias metodológicas de K-Dense |

Consultas Crossref por título, `GET /works?query.title=...&rows=2`, guardadas en `crossref-title-queries.json`:

1. `The Electric Vehicle-Routing Problem with Time Windows and Recharging Stations`
2. `Exact Algorithms for Electric Vehicle-Routing Problems with Time Windows`
3. `The electric vehicle routing problem with nonlinear charging function`
4. `The Electric Vehicle Routing Problem with Nonlinear Charging Functions`
5. `A generic exact solver for vehicle routing and related problems`
6. `Automated Dynamic Algorithm Configuration`
7. `ParamILS: An Automatic Algorithm Configuration Framework`
8. `The Electric Vehicle Routing Problem with Capacitated Charging Stations`

También hubo accesos directos a arXiv para R04/R08/R10/R11/R12/R14/R15, actas NeurIPS para R13, artículos editoriales para R01/R02/R05/R06/R07, LLM4MIP y el SHA especificado. El rastreo de referencias de R14 permitió comprobar la diferencia entre pricing y branching; R15 sirvió para contrastar configuración por instancia y referencias a configuradores previos. No se afirma un rastreo exhaustivo de sus bibliografías.

**Selecciones negativas relevantes:** no se usaron páginas de ResearchGate, agregadores ni resúmenes de modelos como evidencia final; no se usaron porcentajes de estudios externos para prometer rendimiento local. Un artículo `TErouting` descubierto en la búsqueda declara que no invoca LLM en runtime: no se lo incluyó como demostración de una integración LLM ejecutada. Los candidatos ajenos al alcance —p. ej. planificación ferroviaria con B&P— no se desarrollaron.

## Archivos de verificación y atribución metodológica

Evidencia de verificación en `../.local/presentation-research-20261016/`:

- `doi-handle-verification.json`: respuestas registrales para los 18 DOI comprobados.
- `crossref-title-queries.json`: respuestas y errores de las ocho búsquedas por título.
- `crossref-singleton-verification.json`: doce fichas individuales.
- `llm4mip-fetch-log.json`: URLs exactas de los cinco recursos recuperados del commit.
- `llm4mip-README.md`, skills primal/dual y plantillas: copias locales de investigación, sin ejecución ni incorporación al producto.
- `literature-skill.txt`, `literature-core_workflow.md`, `literature-search_and_citation.md`: guía metodológica consultada.

Se aplicó la skill **literature-review** de K-Dense para delimitar preguntas, registrar búsquedas, separar metadatos de evidencia y declarar límites de acceso. No se instalaron dependencias ni se generaron figuras o un PRISMA artificial. Su atribución se conserva fuera del corpus temático:

Kassis, T.; Agarwal, V.; He, Y.; Patel, D.; Brueckner, A. M. (2026). **Scientific Agent Skills: A Library of Procedural Knowledge for Research Agents.** Preprint arXiv:2609.00065. DOI: [10.48550/arXiv.2609.00065](https://doi.org/10.48550/arXiv.2609.00065). La ficha consultada muestra v2 del 02-09-2026; autores, título y DOI coinciden. El propio resumen declara que no presenta evaluación por tareas: se cita como procedencia del procedimiento, no como aval empírico de calidad de esta revisión.

La revisión focalizada cumple el alcance de esta misión. Para una revisión académica publicable quedaría: recuperar textos completos faltantes, ampliar bases bibliográficas y rastreo de citas, revisar elegibilidad con una segunda persona, verificar correcciones, y reproducir los experimentos que sustenten cualquier afirmación de superioridad de ZMD.
