# Pitch B. Innovación técnica verificable

Versión de entrega, 16-10-2026. Producto: `main@94a4e1d9fbaab94756b731661a30afb588a03061`. Las referencias de memoria y formulación escritas para `9f03027` aportan contexto; `solver-repair.md` y la consolidación en `main-integration-validation.md` actualizan el comportamiento. B3 y B6 muestran la ejecución guardada hoy por integración, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`, estándar sin AWS. B7 conserva el ensayo AWS sintético documentado; la regresión sintética sin LLM queda en B13 oculto. Este frente no ejecutó solver ni AWS.

Duración de trabajo: 5 minutos, no regla del evento. Ocho slides principales con portada, cuatro backups comunes B9-B12 y un respaldo exclusivo B13 oculto. Total 13 slides, cinco de respaldo. Público previsto: jurado con interés técnico. El objetivo es que entienda qué hace cada parte y qué prueba cada evidencia.

Idea central: la contribución es adaptar un supervisor LLM acotado a una búsqueda de rutas eléctricas con física, comprobación y certificados separados. BPC, ALNS y configuración dinámica tienen antecedentes; la ventaja del LLM sigue siendo una hipótesis experimental.


## Preparación antes de exponer

La última comprobación real de B llegó a Bedrock mediante el perfil `bb` y devolvió `ExpiredTokenException`; la API informó sesión vencida. No existe una inferencia nueva exitosa acreditada en esta campaña. Las slides de AWS usan el ensayo anterior documentado de 16 clientes y dos decisiones aplicadas. Renovar acceso y preparar registros originales con B/Daniel; confirmar qué evidencia acepta la evaluación. No describir el fallback ni proveedores dobles como inferencias reales exitosas.

Para mostrar la aplicación, cargar antes el resultado `6018e0f3-7d95-4ceb-93f2-baa9ba977807`. Abrir Plan, un vehículo y una parada. Si se abre Resumen, mostrar la cabecera; la lista de pasos viales es extensa. El PPTX incluye capturas reales como contingencia y no requiere repetir el cálculo en vivo.

Abrir el archivo en el PowerPoint y pantalla que se usarán, y ensayar con cronómetro. La validación de autoría importó y renderizó los PPTX finales; no probó Microsoft PowerPoint instalado. Fuentes del estado AWS: `B/results/aws-connection.json` y `B/logs/aws-real/01/error.json`.

Las referencias B/ y C/ se resuelven desde `AWS-Hackaton/.local/final-convergence-20261016/`. Las fuentes O/R y memorias se encuentran en `AWS-Hackaton/Presentación/`. Los responsables de mediciones son propuestas, pendientes de acordar con el equipo.

## B1. Buscar buenas rutas. Saber qué está probado

Tiempo: 0:00-0:25. Portada.

Texto visible: "Tecnología del planificador eléctrico para CASE".

Guion oral:

"Para CASE, una buena ruta eléctrica debe atender entregas, respetar la batería y regresar al depósito. Además, quien planifica necesita saber qué tan buena es y qué parte está demostrada. ZMD Mobility integra búsqueda matemática, heurísticas y un supervisor GenAI con esa separación. Cada resultado conserva sus comprobaciones y sus límites."

Visual existente: portada oscura con logo, título, subtítulo que nombra CASE y Grupo 13. Los estados se explican en las siguientes slides; no hay una captura en portada.

Énfasis: "qué parte está demostrada".

Transición: "La primera dificultad aparece antes de optimizar: representar bien la batería".

No decir: "optimizador exacto instantáneo", "todas las corridas son óptimas".

Fuente: O04; `MODELO-MATEMATICO.md`; `docs/main-integration-validation.md`.

Pendiente: ensayar la apertura técnica con anclaje en CASE y el usuario planificador. Responsable: expositor técnico.

## B2. La batería se respeta en cada tramo

Tiempo: 0:25-1:00.

Texto visible: "Mismo saldo de tramos. Distinta batería final". Ejemplo didáctico: capacidad 10 kWh, salida 6 kWh, reserva 1 kWh; consumos `[-6,+4]` y `[+4,-6]`.

Guion oral:

"Con seis kilowatt-hora, regenerar seis primero satura la batería en diez. Consumir cuatro después la deja en seis. Al invertir el orden, baja primero a dos y termina en ocho. Ambos recorridos respetan la reserva de una unidad. El saldo agregado de los tramos es igual, pero la saturación cambia la energía efectiva. Por eso conservamos el perfil y comprobamos la batería durante el recorrido."

Visual existente: gráfico editable con dos series, "Primero regenerar" `[6,10,6]` y "Primero consumir" `[6,2,8]`. El pie declara capacidad, salida, reserva y consumos. No existe una línea de reserva dibujada; no señalarla como elemento gráfico. Las dos curvas son factibles.

Énfasis: "ambos recorridos respetan la reserva" y "la saturación cambia la energía efectiva". Señalar el techo de 10 y los finales 6 y 8. No narrar una caída a cero.

Transición: "Con esa física definida, el objetivo tiene dos prioridades".

No decir: "una curva agota la batería", "este ejemplo vuelve una ruta infactible", "menos distancia siempre implica menos energía" o "el consumo real está garantizado".

Fuente: `MODELO-MATEMATICO.md` §4; guía matemática, ejemplo de orden y saturación; R04 como antecedente.

Pendiente: Daniel revisa ejemplo, unidades y alcance. El ejemplo no corresponde a una ruta del concurso.

## B3. Primero entregas, después energía

Tiempo: 1:00-1:35.

Texto visible: "1. Cobertura. Buscar el máximo de entregas factibles". "2. Energía. Reducir consumo sin perder esas entregas". A la derecha, mapa del caso público y "Ann Arbor: 20/20 entregas comprobadas". Pie: 14,863 kWh, gap energético 15,327 %, cierre por tiempo y consumo supuesto.

Guion oral:

"El motor maximiza primero las entregas factibles. Después fija ese nivel de servicio y busca menor energía. A la derecha vemos una ejecución guardada hoy del caso público: veinte de veinte entregas comprobadas, con consumo supuesto y sin AWS. La cobertura máxima está probada; energía terminó por tiempo, con una brecha de quince coma tres por ciento. Son dos estados distintos que el resultado conserva."

Visual existente: dos etapas numeradas a la izquierda, mapa de la ejecución nueva a la derecha y estado cuantitativo al pie. Señalar primero 20/20 y después el gap de 15,327 %. La meta 0,5 % no se alcanzó; la cifra del mapa no corresponde al ensayo AWS de B7 ni a la regresión sintética de B13.

Énfasis: "conservando ese cumplimiento".

Transición: "Resolver ese problema exige combinar búsqueda rápida y cotas válidas".

No decir: "un gap de 0,5 % es error de batería", "timeout significa infactible", "un gap único resume las dos fases".

Fuente: formulación y `MODELO-MATEMATICO.md` §5; corrección de conservación en `docs/solver-repair.md`. Para mapa/resultado: `B/results/road-competition-execution.json` y `C/assets/manifest.json`, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`, base 94a4e1d, estándar sin AWS. Máximo 20/20 probado; 14,862896927466371 kWh estimados, cota 12,58485110246041 y gap 15,327064677385824 %; energía `timelimit`.

Verificación cumplida: mapa/manifiesto y resultado pertenecen al mismo run. Pendiente: Daniel confirma el relato de cardinalidad fijada y estados por fase. No prometer el tiempo total a partir de los 10 s configurados de solver.

## B4. Rutas, heurísticas y cotas

Tiempo: 1:35-2:20.

Texto visible: "Heurísticas encuentran candidatos. Las cotas delimitan su calidad". El diagrama une datos, búsqueda matemática, comprobación independiente y plan revisable.

Guion oral:

"La búsqueda trabaja con rutas físicamente factibles. Las heurísticas construyen y mejoran candidatos; usamos reparación, ALNS, búsqueda memética y recombinación. El maestro decide cómo combinarlos entre vehículos. El pricing busca nuevas rutas que pueden mejorar el modelo, y branching y cortes refuerzan la búsqueda. Un conjunto limitado de rutas puede dar una buena solución, pero su óptimo no demuestra por sí solo el óptimo de todo el problema."

Visual existente: cuatro nodos del flujo general. Bajo búsqueda aparecen BPC, ALNS y búsqueda memética; el pie nombra pricing, cortes y branching. El maestro y sus entradas se explican oralmente, sin señalar un nodo que la slide no contiene.

Demo técnica opcional: enseñar estados del resultado nativo y una decisión validada, sin abrir código largo. Máximo 15 s de los 45 s.

Énfasis: "por sí solo". Es el límite que el jurado técnico puede preguntar.

Transición: "El supervisor GenAI interviene en cómo dedicar esta búsqueda".

No decir: "inventamos BPC", "todas estas etapas se ejecutan en todo caso", "más columnas prueba optimalidad" o "Pyomo/HiGHS es el motor principal vigente".

Fuente: `MODELO-MATEMATICO.md` §5-6; `docs/solver-repair.md`; R02/R05/R07/R08.

Pendiente: Daniel confirma nombres finales y un caso que ejercite las etapas mostradas. Si se utiliza el caso fácil, describir arquitectura, sin atribuirle cada etapa.

## B5. Un supervisor LLM con límites

Tiempo: 2:20-3:05. Mecanismo GenAI.

Texto visible: "Estado de la búsqueda → AWS Bedrock, propuesta JSON → Validación y aplicación local". El pie conserva física, objetivos, tolerancias y certificados en el motor.

Guion oral:

"El LLM recibe un resumen del estado y un catálogo de acciones. Mediante AWS Bedrock propone ajustes de esfuerzo y operadores. El motor valida lo que todavía corresponde a etapas activas. Las propuestas inválidas, tardías o dirigidas a etapas terminadas quedan fuera de la aplicación efectiva. Si AWS falla, el motor conserva su política válida. Así podemos auditar tanto lo propuesto como lo que realmente cambió, manteniendo las reglas físicas y de certificación."

Acción: señalar los tres nodos y el pie de límites. La evidencia cuantitativa de intervención se muestra en B7 y en el respaldo LLM. Esta slide no contiene los tiempos 5,555 s y 26,871 s ni un registro original.

Énfasis: "etapas activas" y "lo que realmente cambió".

Transición: "Antes de evaluar al supervisor, veamos exactamente qué acredita el resultado actual".

No decir: "el LLM genera código", "cambia la capacidad", "garantiza óptimo", "su explicación calcula el gap" o "todas las recomendaciones tuvieron efecto".

Fuente: `docs/solver-repair.md`, comparación final código v8; `locked_policy_fields`, `finished_stages`, `inactive_settings`.

Pendiente: Daniel revisa el alcance del catálogo y fallback. Los artefactos del par se revisan para B7 y el respaldo, sin presentarlos como parte visual de este diagrama.

## B6. Lo que prueba un resultado

Tiempo: 3:05-3:45.

Texto visible: 20/20 y "Máximo de entregas probado"; calles, retorno y batería comprobados. A la derecha, gap 15,327 %, plan 14,863 kWh, cota global 12,585 kWh y búsqueda detenida por tiempo. Pie: ejecución guardada en Ann Arbor, consumo supuesto 0,2 kWh/km, estándar sin AWS y energía sin óptimo exacto probado.

Guion oral:

"En la ejecución actual probamos cobertura completa y factibilidad para el modelo. Para esas veinte entregas tenemos un plan de unos catorce coma nueve kilowatt-hora y una cota global de unos doce coma seis. La brecha energética es de quince coma tres por ciento: la búsqueda terminó por tiempo y no probó el óptimo energético. Esta corrida fue estándar, sin AWS. El resultado mantiene separados esos hechos para que el operador pueda revisarlos."

Visual existente: dos bloques de texto y cifras, cobertura a la izquierda y calidad energética a la derecha. No contiene gráfico de regresión ni comparación AWS. Señalar 20/20, luego plan/cota y finalmente gap/cierre por tiempo.

Datos de respaldo: mismo F01 de B3, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`. Energía 14,862896927466371 kWh, cota 12,58485110246041 y gap 15,327064677385824 %. Entregas `optimal`; energía factible con `timelimit`. Validación vial y física favorable; cero llamadas AWS. La regresión anterior está en B13, oculta.

Énfasis: "para esas veinte entregas", "no probó el óptimo energético" y "sin AWS".

Transición: "La comparación con Bedrock tiene su propia evidencia".

No decir: "20/20 gracias al LLM", "energía óptima", "se alcanzó 0,5 %" o "15,327 % es error de la estimación de consumo".

Fuente: `B/results/road-competition-execution.json` y manifiesto de capturas F01. Alcance de cotas/objetivos en `MODELO-MATEMATICO.md` y documentación vigente. El par AWS corresponde a B7; la regresión sintética a B13.

Verificación cumplida: cifras y fases contrastadas con F01. Pendiente: ensayo de la distinción entre cobertura y energía. Responsable: expositor técnico; Daniel revisa interpretación.

## B7. La siguiente prueba debe ser comparable

Tiempo: 3:45-4:25.

Texto visible: tabla "Par sintético, 16 clientes, 60 s", con entregas 16/16 en ambos modos, 62,678/62,736 kWh y 0/2 decisiones AWS. Después: comparación futura de estándar, reglas locales y LLM.

Guion oral:

"Este par usa una instancia sintética de dieciséis clientes y sesenta segundos por modo. Ambos completan las entregas. Con Bedrock se aplicaron dos decisiones reales y la energía fue ligeramente mayor. Una sola ejecución por modo no demuestra una ventaja ni una desventaja general. La siguiente evaluación compara estándar, reglas locales y LLM con iguales entradas y presupuesto, múltiples semillas, fallos y costo total. Así podremos medir cuándo aporta valor el supervisor."

Visual existente: tabla del par documentado y dos frases debajo sobre interpretación y próximo experimento. No hay una tabla de resultados de tres políticas; la tercera política forma parte de la evaluación propuesta.

Énfasis: "instancia sintética", "dos decisiones reales" y "una sola ejecución por modo". Separar presupuesto global de reparto interno.

Transición: "Esa es la innovación aplicada que proponemos a CASE".

No decir: "960 corridas ejecutadas" por leer una matriz de plan, "costo AWS cero", "sumar inferencia y solver aunque se solapen" o "seleccionar solo corridas con LLM efectivo".

Fuente: `docs/benchmark-evidence.md`, protocolo; investigación §experimento mínimo.

Datos y fuente del par: `docs/solver-repair.md`, código v8. Estándar 62,678266 kWh; LLM 62,735580 kWh, diferencia 0,057314 kWh (cerca de 0,09 %). Gap cercano al 31 % en ambos; no certificó óptimo energético. Misma instancia, semilla solver 0 y un hilo; 60 s por modo. Las llamadas AWS fueron reales; los clientes son sintéticos.

Pendiente: acordar subconjunto, presupuesto de dinero/tiempo, separación desarrollo/evaluación y tarifa verificada. Responsable propuesto: Daniel/Lucas con coordinación del equipo.

## B8. Innovación que se puede auditar

Tiempo: 4:25-5:00.

Texto visible: "Innovación que se puede auditar". Subtítulo: "Próximo piloto con CASE: tiempo de tarea, errores y costo. Otra flota requiere su red y su modelo de consumo". Línea adicional: "Mismo motor en 16, 24 y 40 clientes sintéticos. Un caso nuevo quedó en 39/40".

Guion oral:

"ZMD aporta una integración verificable para CASE. El mismo motor se probó con dieciséis, veinticuatro y cuarenta clientes sintéticos; un caso nuevo quedó en treinta y nueve de cuarenta. Proponemos un piloto con quien planifica para medir tiempo de tarea, errores y costo. Otra flota necesita su red y consumo verificados. Responsable, cuenta AWS y mantenimiento siguen por acordar."

Visual existente: cierre oscuro, logo, título, frase de piloto/transferencia, referencia breve a tamaños sintéticos y holdout, y equipo. No incluye captura ni gráfico; el detalle experimental está oculto en B13.

Énfasis: "quien planifica", "medir" y "por acordar".

No decir: "primero del mundo", "superamos el estado del arte", "la literatura avala el rendimiento de ZMD".

Fuente: `INVESTIGACION-ACADEMICA.md`; `docs/main-integration-validation.md`; `docs/solver-repair.md` para tamaños y holdout.

Pendiente: elegir expositor técnico y cerrar reparto de preguntas. Responsables propuestos: Daniel para matemática; Diego para piloto/UX; Lucas para datos/red, sujeto a confirmación.

## Recorte a 3 minutos

Presupuesto: B1 15 s, B2 20 s, B3 20 s, B4 25 s, B5 20 s, B6 25 s, B7 30 s, B8 25 s. Total 180 s. B9-B13 siguen ocultas.

- B2: explicar saturación y distinto final, manteniendo que ambas curvas son factibles.
- B4: conservar las tres responsabilidades; omitir los nombres de todas las heurísticas.
- B5: señalar el diagrama y explicar validación de acciones activas. Las dos decisiones reales corresponden a la tabla de B7.
- B6: señalar 20/20 probado, plan/cota y gap 15,327 % sin óptimo energético; conservar "estándar, sin AWS".
- B7: señalar la tabla del par sintético, dos decisiones y ausencia de ventaja demostrada; terminar con el experimento futuro.
- B8: una frase de tamaños/holdout y una de piloto. El detalle de regresión no entra en tres minutos.

Frase corta de B4: "Las heurísticas encuentran candidatos, el pricing amplía las rutas y las cotas delimitan lo que puede certificarse".

## Ampliación a 7 minutos

Insertar dos respaldos ocultos de un minuto, para 420 s totales:

1. Tras B4, abrir B10 "Pricing, cotas y gap": cota válida y alcance de certificados.
2. Tras B6, abrir B13 "Construcción de rutas: regresión comparada": seis casos sin LLM y holdout. Luego volver a B7, que corresponde a otro experimento.

Si el jurado prefiere GenAI, reemplazar el minuto B13 por B11 "LLM: mecanismo probado, ventaja pendiente". Se agregan solo dos minutos y se conserva el cierre CASE.

## B13. Construcción de rutas: regresión comparada

Respaldo exclusivo de B, oculto. Se usa en preguntas o en la ampliación de siete minutos. Duración prevista al abrirlo: 60 s. No forma parte de los 300 s principales.

Texto visible: seis pares de barras C16/C24/C40 y X16/X24/X40; 6/6 casos completos en la regresión, sin LLM; caso nuevo 39/40 y gap energético superior a 0,5 %. Pie: desarrollo sintético, 20 s por caso; ningún caso cerró el gap objetivo.

Guion de respaldo:

"Este gráfico es una regresión sintética documentada, separada del caso público que mostramos antes. Compara el solver anterior y el reparado en dieciséis, veinticuatro y cuarenta clientes de dos familias. Con veinte segundos y sin LLM, los seis casos de desarrollo quedaron completos; antes ninguno lo estaba. La cobertura acumulada pasó de ochenta y ocho a ciento sesenta entregas sobre ciento sesenta. Ninguno cerró el gap energético. Con una semilla nueva, clustered obtuvo treinta y nueve de cuarenta y crossed cuarenta de cuarenta. Esa limitación se conserva en la evidencia."

Datos para defender: antes `[15,21,12,11,17,12]`; reparado `[16,24,40,16,24,40]`. Instancia semilla 101, solver semilla 0, un hilo, 20 s por caso, política estándar. Holdout semilla 202: clustered 39/40 y crossed 40/40. Todas las soluciones pasan validación vial sobre su red sintética.

Énfasis: "sin LLM", "regresión de desarrollo" y "ninguno cerró el gap energético". No atribuir la reparación a GenAI ni usar esta prueba como garantía de generalización.

Transición de vuelta a B7: "Ese experimento mide cambios del solver. El ensayo con Bedrock tiene condiciones y resultados distintos".

Fuente: `docs/solver-repair.md`, comparación de versiones e instancia de semilla nueva. No usar el `run_id` F01 para identificar estas corridas.

## Preguntas y respuestas para B

1. ¿Es un algoritmo exacto?
   "Tiene componentes de búsqueda exacta y usa cotas válidas. El certificado se informa por corrida y fase. Tiempo agotado o pricing incompleto no prueba optimalidad".
2. ¿El pricing interrumpido invalida todo?
   "No invalida una solución que pasa el checker. Impide usar sin más la cota del maestro restringido; puede existir una cota global alternativa válida".
3. ¿Qué aporta el LLM frente a ALNS?
   "Propone controles de varios mecanismos a partir del estado observado. ALNS ya adapta operadores. La ventaja adicional del LLM aún debe compararse con un control determinista".
4. ¿Qué cambió realmente en el ensayo?
   "Entre otros ajustes, cambió columnas por ronda, esfuerzo de reparación y pricing, duración de épocas y recombinación. Los campos de arranque terminados quedaron inactivos".
5. ¿Hay ventaja medida del LLM?
   "No generalizable. En el par final tuvo ligeramente mayor energía con las mismas entregas. Es una ejecución por modo y no permite concluir efecto general".
6. ¿Por qué no usar solo un solver comercial o heurísticas?
   "El diseño adapta recursos eléctricos y rutas al caso. Esas alternativas son comparaciones pertinentes. La evaluación debe justificar el costo adicional de cada mecanismo".
7. ¿Qué garantiza el checker?
   "Continuidad, arcos, retorno, servicio, carga y batería para la red y el modelo recibidos. No verifica disponibilidad en vivo ni consumos futuros inciertos".
8. ¿Hay novedad científica?
   "No reclamamos prioridad de BPC, ALNS ni LLM con EVRP. La contribución presentada es una adaptación funcional y trazable a este problema; el rendimiento exige evidencia propia".
9. ¿Qué pasa si el LLM se equivoca?
   "El validador rechaza acciones fuera del catálogo o fuera de etapa. Las cotas y KPIs las calcula el motor. Se registra fallback o inactividad según el caso".
10. ¿Cómo escalan?
    "Se reemplazan entradas y se conserva el pipeline. El costo del pricing puede crecer mucho y un caso nuevo quedó parcial. La parametrización no garantiza latencia constante".

## Sincronización con el deck

Revisado contra el último `C/build/build-pitches.mjs`, revisión de contenido, manifiesto y resultado fresco. B2 conserva las curvas factibles `[6,10,6]` y `[6,2,8]`. B3/B6 usan F01, 20/20, 14,863 kWh estimados, cota 12,585, gap 15,327 %, cierre energético por tiempo, estándar sin AWS. B7 conserva el par AWS sintético 16/60 s. La regresión sin LLM pasa a B13 oculto; B8 menciona tamaños/holdout brevemente. Son 8 principales, 5 respaldos y 13 slides totales. Guion principal 300 s, recorte 180 s y ampliación 420 s.


# Apéndice técnico para preguntas

Este material no se lee completo durante los cinco minutos. Corresponde a las diapositivas ocultas 9 a 12. En B, la regresión adicional está en la diapositiva 13 y en su sección específica del guion.

## Respaldo 9. Objetivo y restricciones

Título en pantalla: "Objetivo y restricciones".

Contenido visible existente:

- Primero maximizar entregas.
- Después minimizar energía manteniendo esas entregas.
- Salida y retorno, servicio único, batería y reserva por tramo, recarga parcial compatible.
- Ventanas y jornada, si se configuran. El pie limita factibilidad a datos/modelo y presenta capacidad/reserva como supuestos.

La slide no contiene un gráfico de batería. El gráfico de saturación de B2 usa dos recorridos factibles `[6,10,6]` y `[6,2,8]`; no volver a describirlo como una caída a cero.

Guion oral, 50-60 s:

"El objetivo tiene dos fases. Primero buscamos el máximo de entregas factibles; después fijamos ese nivel de servicio y reducimos energía. El checker revisa físicamente la solución con los datos del modelo: salida, retorno, entregas, batería y recarga compatible. La reserva debe respetarse durante el recorrido, y con capacidad finita importa la saturación. Por eso el resultado informa factibilidad, máximo de entregas y calidad energética por separado. Las ventanas y la jornada solo aplican cuando están configuradas. El alcance corresponde a los datos y supuestos de la ejecución."

Matemática opcional para notas:

- Al salir de un nodo, batería de llegada más recarga compatible, limitada por capacidad.
- En un tramo de energía firmada `e`, batería siguiente `min(B, batería_salida - e)`.
- Exigir reserva durante los segmentos, conservar regeneración y energía que se pierde por saturación.
- Consumo efectivo de ruta: batería inicial + energía incorporada en recargas - batería final.
- Ese consumo no es automáticamente electricidad comprada ni CO2.

Precisión importante: la segunda fase fija la cantidad servida; no necesariamente fija el mismo conjunto de clientes en soluciones parciales. Una comparación de impacto entre rutas parciales necesita considerar la misma demanda, además del conteo.

Qué puede activar este backup: dudas sobre batería, regeneración, reglas del concurso, óptimo, energía o dos vehículos.

Fuentes: O04; `MODELO-MATEMATICO.md` §4-5; `docs/solver-repair.md` conservación de objetivos.

Pendiente/responsable: revisión final de restricciones por Daniel. Capacidad útil y reserva siempre identificadas como supuestos del ensayo.

## Respaldo 10. Pricing, cotas y gap

Título en pantalla: "Pricing, cotas y gap".

Contenido visible existente:

1. Diagrama maestro, pricing, cortes y branching.
2. Incumbente: con el cumplimiento fijado, una solución factible aporta cota superior de energía.
3. Cota global válida: el pool restringido por sí solo no certifica todas las rutas.
4. Gap energético y meta configurada 0,5 %.

Texto de límite visible: "Pricing interrumpido no demuestra ausencia de rutas mejorantes".

Guion oral, 50-60 s:

"El maestro parte con algunas rutas y el pricing busca otras que pueden mejorarlo. Las heurísticas ayudan a conseguir buenas soluciones y el motor comprueba su factibilidad. El óptimo de un pool limitado no es automáticamente el óptimo global. Para cerrar una prueba necesitamos completar el pricing y la búsqueda que corresponda, o disponer de otra cota global válida bajo sus hipótesis. Si se interrumpe, la solución puede seguir siendo útil y factible, pero debemos conservar el límite de su certificado."

Notas para respuesta profunda:

- `road_optimum_preserved` informa suficiencia de representación bajo supuestos; no informa que se resolvió el óptimo.
- Una cota del maestro restringido no es automáticamente cota inferior global en minimización.
- Un sub-SCIP sobre rutas conocidas propone incumbentes, no certifica el conjunto de rutas desconocidas.
- Una relajación global válida puede acotar aun con pricing incompleto. Indicar cuál y sus hipótesis.
- Gap energético 0,5 % es objetivo configurado; no significa 0,5 % de error físico ni asegura alcanzarlo.
- Una solución con 20/20 prueba máximo de entregas por cota cardinal de 20. Energía requiere su propia prueba.
- "Sin H ni discretización de SoC" no implica crecimiento moderado del costo de búsqueda.
- Un caso que cierra por relajación/tour no acredita rendimiento de todas las etapas de BPC.

Qué puede activar este backup: "¿es exacto?", "¿por qué SCIP?", "¿pricing incompleto?", "¿qué significa el gap?".

Fuentes: `MODELO-MATEMATICO.md` §5; `docs/solver-repair.md`; R02/R05/R14.

Pendiente/responsable: Daniel revisa formulación y cota del resultado elegido. C no modifica matemáticas ni certificados.

## Respaldo 11. LLM: mecanismo probado, ventaja pendiente

Título en pantalla: "LLM: mecanismo probado, ventaja pendiente".

Contenido visible existente:

- Tabla del par sintético de 60 s: entregas, energía neta, gap energético y decisiones aplicadas.
- 16/16 en ambos; estándar 62,678266 kWh; Bedrock 62,735580 kWh; 0/2 decisiones.
- Frase: el LLM observa progreso y propone JSON autorizado; física, objetivos, tolerancias y certificados permanecen en el motor.
- Pie: una pareja sin conclusión general y cobertura completa anterior a primera respuesta.

La comparación futura de tres políticas se explica oralmente o en B7; esta slide contiene resultados de dos modos, no de tres.

Guion oral, 50-60 s:

"El supervisor consulta Bedrock de forma asíncrona. El motor aplica una propuesta válida sobre campos todavía activos y conserva restricciones, objetivos y reglas de certificado. El ensayo final documentado tuvo dos respuestas aplicadas, y registra como inactivos los cambios tardíos de arranque. La cobertura completa ocurrió antes de la primera respuesta. Ambos modos terminaron con dieciséis entregas y el LLM tuvo ligeramente mayor energía. Eso prueba funcionamiento del control, pero todavía no una ventaja. Para medirla necesitamos comparar con estándar y control determinista, contando también fallos, latencias y costo."

Datos exactos para preguntas, sin necesidad de poner todos en pantalla:

- Instancia sintética original, semilla 100; semilla solver 0; un hilo; 60 s por modo; sin arranque externo.
- Estándar: 16/16, primera cobertura 1,194 s, 62,678266 kWh, gap 31,036 %, solver 60,009 s.
- LLM: 16/16, primera cobertura 1,315 s, 62,735580 kWh, gap 31,099 %, solver 60,008 s.
- Cota global compartida: 43,225293 kWh. Ambas validaciones viales pasan.
- Decisiones aplicadas a 5,555 s y 26,871 s del controlador.
- Inferencia acumulada: 9,145 s, solapados con búsqueda. No sumar al tiempo solver.
- Proceso completo: 60,962 s estándar y 61,041 s adaptativo.
- La explicación textual del LLM cometió un error de interpretación de porcentaje. El solver calcula los gaps; el texto del LLM no es fuente de verdad.
- No afirmar inferioridad general del LLM por un único par.

Protocolo de siguiente medición:

1. Congelar instancias, energía, red, código, tolerancias y presupuesto.
2. Separar semillas de desarrollo y nuevas instancias.
3. Comparar estándar, control determinista y LLM. No filtrar solo decisiones exitosas.
4. Factibilidad y entregas primero; energía al mismo cumplimiento; tiempo total y costo.
5. Informar rangos, fallos, casos peores, respuestas tardías y decisiones inactivas.
6. La campaña definida en un script es un plan hasta que existan manifiesto y resultados.

Qué puede activar este backup: utilidad del LLM, diferencia con ALNS, AWS, costo, fallos, causalidad.

Fuentes: `docs/solver-repair.md` par final; `docs/benchmark-evidence.md`; `INVESTIGACION-ACADEMICA.md` experimento mínimo.

Pendiente/responsable: Daniel/Lucas proponen campaña acotada y presupuesto. B conserva evidencia AWS sin secretos. Tarifa/modelo/acceso se verifican para la cuenta y fecha antes de dar costo monetario.

## Respaldo 12. Diferenciación y continuidad

Título en pantalla: "Diferenciación y continuidad".

Contenido visible existente, dos bloques:

Antecedentes: BPC para EVRP (2016), ALNS (2006), configuración dinámica (2022) y LLM con ruteo eléctrico (2025).

Aporte aplicado de ZMD: control acotado, perfiles de batería/checker independiente e interfaz/archivos trazables para CASE. El pie propone operador y tarea, referencia comparable, red/energía válidas y responsable.

La versión y entorno reproducibles, el ejemplo autorizado, la guía, la cuenta AWS y el presupuesto se desarrollan oralmente. No aparecen como una segunda lista de entrega en la slide.

Guion oral, 50-60 s:

"El ruteo eléctrico, BPC, ALNS y la configuración dinámica tienen antecedentes consolidados. También existen trabajos que combinan LLM y optimización o EVRP. Nuestra contribución es la adaptación concreta y verificable al problema de CASE; no atribuimos novedad a esos métodos ni copiamos cifras de otros estudios. Para continuar proponemos una entrega reproducible y un piloto con datos autorizados, responsable técnico y presupuesto acordados. Esa transferencia permite evaluar el producto y sus costos en una tarea real."

Referencias para notas o bibliografía:

- R02: Desaulniers et al. (2016), *Exact Algorithms for Electric Vehicle-Routing Problems with Time Windows*, DOI `10.1287/opre.2016.1535`.
- R07: Ropke y Pisinger (2006), *An Adaptive Large Neighborhood Search Heuristic for the Pickup and Delivery Problem with Time Windows*, DOI `10.1287/trsc.1050.0135`.
- R11: Adriaensen et al. (2022), *Automated Dynamic Algorithm Configuration*, DOI `10.1613/jair.1.13922`.
- R16: Huang et al., LLM4MIP, materiales de diagnóstico/experimentación MIT, commit de referencia `9335a69f446244f28d5b406eb66ddf13afa1d2e9`.
- R17: Zafar y Bayhan (2025), LLM + EVRP, DOI `10.1109/CPE-POWERENG63314.2025.11027311`.

Todas las fichas, sus fuentes y límites de lectura están en `INVESTIGACION-ACADEMICA.md` y `FUENTES.md`. No presentar la revisión focalizada como revisión sistemática exhaustiva.

Qué puede activar este backup: originalidad, trabajos previos, propiedad de datos, continuidad o adopción.

Pendiente/responsable: Diego coordina propuesta de piloto; Daniel/Lucas revisan paquete técnico y datos. CASE aún debe aceptar responsabilidades y presupuesto. No incluir una licencia o cesión no acordadas.

## Registro de fuentes que gobierna los guiones

Los IDs oficiales O y académicos R se resuelven en `Presentación/FUENTES.md`.

- F01: `B/results/road-competition-execution.json` y `C/assets/manifest.json`, ejecución nueva seleccionada. Las cuatro capturas de configuración, Inicio, mapa y paradas comparten `run_id` y base 94a4e1d. Gobierna A4, B3/B6 y C2/C4/C5.
- O04: presentación CASE. Escenario, prioridad y entrada reservada.
- O05: evaluación oficial. GenAI sobre AWS, prototipo y respuesta al desafío son excluyentes; duración de pitch no confirmada.
- O08: misión y trabajo de CASE. No acredita adopción de ZMD.
- `COORDINACION-FINAL.md`: fija `94a4e1d` y la hipótesis de cinco minutos, tres y siete.
- `main-94a4e1d/webapp/README.md`: funciones actuales, modos, límites y descargas.
- `main-94a4e1d/docs/historical-web-validation.md`: histórico EV, caso público anterior y variante 25/25. Es antecedente de funciones y la variante de C7; no es la fuente de la energía de F01. Diferentes parámetros/estimadores no constituyen ahorro.
- `main-94a4e1d/docs/solver-repair.md`: regresión sin LLM, holdout y par sintético con llamadas AWS reales; evidencia favorable y adversa.
- `main-94a4e1d/docs/benchmark-evidence.md`: protocolo de medición; no convertir campañas planificadas en ejecutadas.
- `main-94a4e1d/docs/main-integration-validation.md`: integración actual y suite de 948 pruebas/37 subtests y 160 JS reportadas. Es evidencia documental, no prueba ejecutada por C.
- `MODELO-MATEMATICO.md`: física, maestro, pricing, cotas y lenguaje. Describe antecedentes 9f03027 y ramas históricas; leer alcance.
- `INVESTIGACION-ACADEMICA.md`: antecedentes, límites de originalidad y experimento.

## Ejecución fresca seleccionada

Fuente primaria: `B/results/road-competition-execution.json`. API run `6018e0f3-7d95-4ceb-93f2-baa9ba977807`; run nativo `239e6200ac89439d82bceab7ad65120e`; base de ejecución 94a4e1d según el manifiesto de capturas.

- Caso público `competition`, Ann Arbor. Red vial local.
- 2 vehículos, capacidad útil supuesta 24 kWh cada uno, SoC inicial 60 %, reserva 2,4 kWh.
- Consumo supuesto 0,2 kWh/km. No calibración histórica aplicada en esta corrida.
- Política estándar, cero llamadas y decisiones AWS; semilla solver 0, un hilo y 10 s de presupuesto.
- 20/20 entregas y máximo probado por testigo/cota cardinal. Dos rutas activas de 17 y 3 entregas.
- Energía neta estimada 14,862896927466371 kWh; mostrar 14,863 kWh.
- Distancia 74,31448463733186 km. Cero recargas; mínima batería 2,8800273554548754 kWh, sobre reserva configurada.
- Comprobaciones físicas y expansión vial aprobadas, sin violaciones.
- Energía factible con `timelimit`, cota 12,58485110246041 kWh, gap 15,327064677385824 %. No alcanzó la meta 0,5 % ni probó óptimo energético.
- Tiempos bajo carga: solver 10,218811833 s; petición completa 136,046122709 s; preparación vial previa 272,550721167 s. La fase solver no representa el extremo a extremo. No prometer latencia de 10 s.

Las capturas `prepare`, `result`, `map` y `route` del manifiesto pertenecen a F01. El manifiesto actual no aporta `editor` ni `summary`; esas slides conservan sus diagramas. La demo recomendada usa el resultado guardado y estas capturas; no depende de repetir preparación o resolución.

## Regla para cambios posteriores de evidencia

Conservar por ejecución: commit/cambios aplicados, `run_id`, archivo y red, flota/capacidad/reserva/SoC, fuente de energía, política, presupuesto/semilla/hilos, entregas, kWh y definición, comprobaciones, cotas/gap/estados, tiempos y llamadas efectivas.

Actualizar juntos captura, número visible, pie de fuente, oral y notas. No usar una captura de una corrida con la energía o certificado de otra. Un resultado estándar y un log LLM distinto requieren dos etiquetas de procedencia.

Si la evidencia fresca tiene limitaciones adicionales, conservarlas. "Ejecución guardada", "Evidencia documental", "Ejemplo sintético" y "Simulación sobre el caso histórico" son categorías diferentes.

## Pendientes de medición y responsables propuestos

Estas asignaciones organizan el trabajo; deben confirmarse con el equipo.

1. Resultado y capturas actuales del caso de demo: recibidos y contrastados con F01. Afecta A4, B3/B6, C2/C4-C5, R1. C sincronizó relato; queda ensayo oral/navegación por Diego y revisión de certificado por Daniel.
2. Evidencia GenAI real y campos efectivos/inactivos. Afecta A5, B5/B7, C6, R3. B/Daniel. F01 en B3/B6 es estándar sin AWS.
3. Tiempos de F01 recibidos y separados: preparación vial 272,551 s, solver 10,219 s y petición completa 136,046 s, bajo carga. Afecta A4/B3/B6/C4. B registra intervalos; Daniel valida interpretación. No convertirlos en promesa de latencia.
4. Costo AWS con tarifa, tokens y cuenta vigentes. Afecta A7, B7, R3-R4. Responsable de cuenta y experimentación, por confirmar. No reemplazar dato faltante por cero.
5. Comparación repetida estándar/determinista/LLM, desarrollo separado. Afecta B7, R3. Daniel/Lucas, con presupuesto acordado. La regresión sin LLM ya documentada queda en B13 y no mide esta hipótesis.
6. Tarea de operador, tiempo de preparar/revisar y errores. Afecta A6-A8, C8, R4. Diego con contraparte CASE si se acuerda.
7. Referencia de energía, costos y emisiones con misma demanda y factores adecuados. Afecta A6, R1/R4. Equipo de datos y CASE; por acordar. No publicar ahorro mientras falte.
8. Entorno, datos autorizados, red, acceso, responsables y mantenimiento. Afecta A7, C7-C8, R4. Diego coordina; Daniel/Lucas revisan.
9. Duración, preguntas, formato/canal y protocolo oficial. Afecta todos los tiempos. Coordinación del equipo con organización. Cinco minutos sigue siendo hipótesis.

