# Pitch C. Demo del producto

Versión de entrega, 16-10-2026. Producto: `main@94a4e1d9fbaab94756b731661a30afb588a03061`. Incluye editor de ubicaciones, históricos y resumen. C2/C4/C5 usan capturas de la ejecución guardada hoy por B, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`, con consumo supuesto y sin AWS. C6 conserva otro ensayo AWS sintético documentado. C7 menciona una variante histórica distinta.

Duración de trabajo: 5 minutos, no regla oficial. Ocho slides principales, incluida portada; cuatro backups comunes. La presentación funciona como una secuencia de estados del producto. Cambiar al navegador una sola vez y volver al cierre; las slides intermedias son respaldo visual del mismo recorrido.

Idea central: un operador puede preparar, revisar y compartir una decisión coherente con los datos y el motor. La demo debe demostrar claridad de uso y trazabilidad sin disfrazar escenarios sintéticos ni resultados guardados.

Preparación: abrir antes de presentar la ejecución guardada indicada y conservar sus capturas. Tener el panel de entrada preparado en otra pestaña si evita invalidar el resultado. Esta demo usa consumo supuesto 0,2 kWh/km. No hacer depender cinco minutos de preparar la red, subir un histórico, descargar mapas o esperar una inferencia. La preparación y petición de esta ejecución demoraron varios minutos bajo carga.


## Preparación antes de exponer

La última comprobación real de B llegó a Bedrock mediante el perfil `bb` y devolvió `ExpiredTokenException`; la API informó sesión vencida. No existe una inferencia nueva exitosa acreditada en esta campaña. Las slides de AWS usan el ensayo anterior documentado de 16 clientes y dos decisiones aplicadas. Renovar acceso y preparar registros originales con B/Daniel; confirmar qué evidencia acepta la evaluación. No describir el fallback ni proveedores dobles como inferencias reales exitosas.

Para mostrar la aplicación, cargar antes el resultado `6018e0f3-7d95-4ceb-93f2-baa9ba977807`. Abrir Plan, un vehículo y una parada. Si se abre Resumen, mostrar la cabecera; la lista de pasos viales es extensa. El PPTX incluye capturas reales como contingencia y no requiere repetir el cálculo en vivo.

Abrir el archivo en el PowerPoint y pantalla que se usarán, y ensayar con cronómetro. La validación de autoría importó y renderizó los PPTX finales; no probó Microsoft PowerPoint instalado. Fuentes del estado AWS: `B/results/aws-connection.json` y `B/logs/aws-real/01/error.json`.

Las referencias B/ y C/ se resuelven desde `AWS-Hackaton/.local/final-convergence-20261016/`. Las fuentes O/R y memorias se encuentran en `AWS-Hackaton/Presentación/`. Los responsables de mediciones son propuestas, pendientes de acordar con el equipo.

## C1. Del caso al plan en una sola herramienta

Tiempo: 0:00-0:20. Portada.

Texto visible: "Una demostración para quien planifica flotas en el desafío CASE".

Guion oral:

"En el desafío CASE vamos a mostrar la tarea de quien planifica una flota eléctrica: preparar el caso, revisar rutas y dejar un resultado que otra persona pueda entender. ZMD Mobility reúne ese recorrido en una herramienta, conectada al mismo motor de cálculo."

Visual existente: portada oscura con logo, título, subtítulo que identifica CASE y Grupo 13. Las capturas empiezan en la siguiente slide.

Transición: "Partimos por los datos y los supuestos".

No decir: "operación real de CASE" para una ejecución de aceptación.

Pendiente: abrir ventana, tamaño de fuente y pestañas definitivas. Responsable: Diego/B.

## C2. Preparar la operación

Tiempo: 0:20-1:00.

Texto visible: "Caso público Ann Arbor" y 2 vehículos/20 entregas/60 cargadores. El pie declara SoC 60 %, capacidad útil 24 kWh, reserva 2,4 kWh y consumo supuesto 0,2 kWh/km, sin calibración histórica aplicada en esta ejecución.

Guion oral:

"En Cargar y calcular revisamos las ubicaciones públicas, dos vehículos y sesenta por ciento de batería inicial. Esta demo usa capacidad útil de veinticuatro kilowatt-hora, reserva de dos coma cuatro y consumo supuesto de cero coma dos kilowatt-hora por kilómetro. Son parámetros visibles de la prueba. La herramienta también puede incorporar un histórico eléctrico, pero esta ejecución se calculó con el consumo supuesto."

Acción: mostrar "Cargar y calcular", origen `competition`, dos vehículos/60 %, capacidad/reserva y consumo supuesto 0,2 kWh/km. Mantener `evaluation` sin seleccionar. No señalar un histórico como fuente de este resultado.

Visual existente: captura real `prepare` a la derecha y cifras del caso a la izquierda.

Énfasis: "supuestos editables".

Transición: "Antes del cálculo podemos corregir las ubicaciones".

No decir: "24 kWh es la capacidad útil oficial", "todas las calles están medidas", "el histórico descubre nuevos pedidos", "datos en Santiago".

Fuente de capacidad: `webapp/README.md` y `docs/historical-web-validation.md`; reglas O04. Fuente de esta entrada: `B/results/road-competition-execution.json`, configuración efectiva, y captura `prepare` de `C/assets/manifest.json`.

Verificación cumplida: captura de configuración identificada y coherente con el resultado. Pendiente: ensayar apertura del panel sin modificar los valores. Responsable: Diego/B. La cobertura histórica es una capacidad opcional que no se usa en esta corrida.

## C3. Editar y confirmar el escenario

Tiempo: 1:00-1:35.

Texto visible: diagrama "Cambio de ubicación → Confirmación del borrador → Nuevo cálculo".

Guion oral:

"En Editar ubicaciones podemos revisar referencias y coordenadas, o mover un punto en el mapa. El formulario también permite trabajar sin cartografía. Al confirmar un cambio, el resultado anterior queda marcado como anterior al borrador y necesitamos calcular de nuevo. Ese detalle evita presentar una ruta como vigente cuando sus entradas ya cambiaron."

Acción en cinco minutos: explicar el diagrama. Abrir el editor en CSV/caso sintético solo en la ampliación ensayada, seleccionar un punto y mostrar campos. Cancelar para conservar los datos; demostrar invalidación requiere una copia separada.

Visual existente: el manifiesto seleccionado no tiene clave `editor`, por lo que esta slide muestra el diagrama de tres etapas. Abrir el editor en vivo es opcional y exige ensayo; no señalar una captura inexistente.

Énfasis: "calcular de nuevo".

Transición: "Con el caso confirmado pasamos al plan".

No decir: "geocodificación de cualquier dirección", "podemos mover libremente un JSON con grafo", "el motor recalcula instantáneamente mientras arrastro".

Fuente: `webapp/README.md`, editor y protección de JSON nativo.

Pendiente: comprobar los textos y el comportamiento final de esta interacción. Responsables: A/B; Diego presenta.

## C4. Calcular y revisar el plan

Tiempo: 1:35-2:20.

Texto visible: 20/20 entregas comprobadas, 14,863 kWh y gap de energía 15,327 %. La captura `result` pertenece a la misma ejecución. El pie la identifica como guardada, con consumo supuesto, estándar sin AWS y cierre por tiempo.

Guion oral:

"Abrimos una ejecución guardada hoy para revisar el flujo sin esperar otra preparación. Atiende veinte de veinte entregas y las comprobaciones pasan. La energía estimada es de unos catorce coma nueve kilowatt-hora, usando el consumo supuesto. La cobertura máxima está probada; energía terminó por tiempo con una brecha de quince coma tres por ciento. Sus fases y supuestos quedan disponibles en el detalle."

Acción: pasar a la pestaña/ejecución guardada → Inicio → señalar 20/20, energía y batería de retorno. Si se permanece en el deck, señalar los mismos datos en la captura de Inicio.

Etiquetado: "ejecución guardada hoy". Conservar `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`. No mezclar su imagen con los 13,531 kWh del ensayo histórico anterior, ni con la evidencia AWS sintética.

Énfasis: "ya calculada" y "estimados".

Transición: "La siguiente revisión es de una ruta concreta".

No decir: "nueva ejecución en vivo", "histórico calibrado en esta prueba", "diez segundos de extremo a extremo", "óptimo energético" o "gap 0,5 % alcanzado".

Fuente primaria: `B/results/road-competition-execution.json` y `C/assets/manifest.json`, base 94a4e1d, mismo run. 20/20, 14,862896927466371 kWh estimados. Entregas con máximo probado; energía factible por `timelimit`, cota 12,58485110246041 kWh y gap 15,327064677385824 %. Política estándar, cero llamadas AWS. Dos vehículos, 24 kWh útiles supuestos, SoC 60 %, reserva 2,4 kWh, consumo supuesto 0,2 kWh/km, semilla 0, un hilo y presupuesto solver 10 s.

Tiempos bajo carga: solver 10,219 s, petición completa 136,046 s y preparación vial previa 272,551 s. La demo no vuelve a ejecutarlos ni presenta 10 s como latencia total.

Verificación cumplida: resultado y manifiesto cotejados; cifras y estados coinciden. Pendiente: ensayo con resultado guardado. Responsable: Diego/B; Daniel valida interpretación.

## C5. Abrir una ruta y entenderla

Tiempo: 2:20-3:05.

Texto visible: "Cada parada conserva su contexto" y "Orden de visita, batería y recarga, si existe", junto a la captura real del mapa y primeras paradas. El retorno está en el resultado; no es una parada visible en este recorte.

Guion oral:

"En Plan vemos dos rutas activas: una atiende diecisiete entregas y la otra tres. Elegimos un vehículo y seguimos sus paradas en la lista y el mapa. Ambas rutas regresan y este caso no necesitó recargar. La batería mínima fue de unos dos coma ochenta y ocho kilowatt-hora, sobre la reserva configurada de dos coma cuatro. Los cargadores siguen disponibles para revisar como parte del escenario."

Acción: Plan → Vehículo 1 (17 entregas) → una parada y retorno. La segunda ruta atiende 3 entregas. Usar la captura `route` como vista general de contingencia; sus filas pequeñas no se leen una por una desde la proyección. Acercar solo una parada durante la demo ensayada; no reintentar red durante la exposición. Cargadores es una ampliación opcional, no prueba de una recarga usada.

Énfasis: "dos rutas activas" y "no necesitó recargar". La batería mínima es KPI del resultado; no atribuirla a una parada concreta sin identificarla.

Transición: "También podemos revisar cómo funciona el supervisor de inteligencia artificial".

No decir: "cada vehículo necesariamente recarga", "los cargadores están libres", "número del marcador equivale al orden de visita" o "una línea del mapa acredita una calle válida".

Fuente: `B/results/road-competition-execution.json`, rutas y KPIs: Vehículo 1 sirve 17, Vehículo 2 sirve 3; cero paradas de carga, energía recargada 0 y mínima batería 2,8800273554548754 kWh. Validación vial/física favorable. Captura `route` del manifiesto, mismo run.

Pendiente: ensayar selección de Vehículo 1 y retorno. Responsable: Diego/B. Si se pregunta por recarga, usar un caso sintético separado e identificado; la ejecución principal no recarga.

## C6. Ver qué hizo la IA

Tiempo: 3:05-3:45.

Texto visible: "2 decisiones Bedrock aplicadas". Dos momentos del controlador, 5,555 s y 26,871 s, y cambios efectivos. El pie identifica otro ensayo sintético de 16 clientes y 60 s.

Guion oral:

"El supervisor de búsqueda usa AWS Bedrock y el motor registra qué ajustes permitidos se aplican. Esta línea de tiempo resume otra ejecución documentada, con dieciséis clientes sintéticos y dos decisiones reales aplicadas. Algunas recomendaciones para etapas terminadas quedaron inactivas. Así distinguimos una llamada de una intervención efectiva. En este par no hubo mejora energética con LLM; su beneficio general sigue pendiente de una comparación repetida."

Acción: señalar la línea de tiempo existente. Solo abrir un registro original si B lo entrega identificado y queda ensayado. La slide no contiene una captura del panel AWS. No dar a entender que corresponde al caso estándar abierto en C4.

Contingencia vigente: la comprobación AWS nueva devolvió sesión vencida y no acredita una inferencia exitosa. Conservar la evidencia anterior documentada y explicar su procedencia. Una evidencia posterior solo sustituye esta slide tras sincronizar fuente, cifras, notas y guion.

Énfasis: "otra ejecución documentada", "clientes sintéticos" y "decisiones reales aplicadas".

Transición: "El último paso es conservar el resultado para revisarlo y compartirlo".

No decir: "si dice adaptive, el LLM mejoró la ruta", "el caso estándar consultó AWS", "el resumen del LLM certifica el plan".

Fuente: acta integrada en `docs/solver-repair.md`. Los registros originales de Daniel son un respaldo por recuperar con B; no se presentan aquí como archivos inspeccionados por C.

Evidencia seleccionada: línea de tiempo documental de `solver-repair.md`, separada de la ejecución principal. Logs originales serían una ampliación opcional, identificada y sin secretos, a cargo de B/Daniel. La demo no depende de una llamada AWS nueva.

## C7. Compartir un resultado trazable

Tiempo: 3:45-4:25.

Texto visible actual: el manifiesto no contiene `summary`, por lo que la slide muestra "Plan y supuestos → Resumen imprimible → Resultado nativo". El pie incorpora una variante documentada de 25 entregas y 3 vehículos con otros supuestos.

Guion oral:

"Ver resumen reúne esta ejecución y permite imprimirla o guardarla como PDF. El resultado nativo conserva fases y comprobaciones. Para recalcular hacen falta la instancia, red y entorno. El mismo pipeline resolvió una variante documentada de veinticinco entregas con tres vehículos y supuestos distintos. Esa prueba muestra reutilización del flujo. La transferencia requiere responsables, cuenta AWS y costo acordados."

Acción en cinco minutos: señalar el diagrama y el pie de la variante documentada. En la ampliación de siete minutos, abrir Ver resumen y mostrar solo cabecera, procedencia y datos clave; no recorrer sus 2166 pasos viales. Señalar descargas sin producir diálogos. La variante de 25 entregas es otra ejecución, sin captura incorporada.

Énfasis: "esta ejecución" y "para recalcular".

Transición: "Con esto tenemos un flujo que ya puede ponerse a prueba con un operador".

No decir: "el resultado JSON incluye toda la red", "exportar vuelve la ejecución portátil a cualquier equipo", "25 frente a 20 mide ahorro o escalamiento a igualdad de condiciones" o "ya hay cuentas de usuarios".

Fuente: `webapp/README.md`; `docs/main-integration-validation.md`; `docs/historical-web-validation.md`, variante con 25 clientes, 65 cargadores, 3 vehículos, capacidad 30 kWh, SoC 70 %, reserva 3 kWh y margen 15 %. Son supuestos distintos del caso original. Ese resultado documentado obtuvo 25/25 y 17,877058 kWh, pero la slide no compara energías.

Pendiente si se abre en vivo: comprobar resumen con cifras idénticas a Inicio/Plan y descarga reabierta. Responsable: A/B. El deck conserva el diagrama; no contiene una captura fresca del resumen. Mantener la variante como evidencia documentada separada.

## C8. El siguiente paso: probarlo con CASE

Tiempo: 4:25-5:00.

Texto visible: "El siguiente paso: probarlo con CASE". Subtítulo: "Medir cuánto ayuda a preparar, revisar y explicar una operación real".

Guion oral:

"Acabamos de recorrer una tarea completa: preparar entradas, revisar un plan y conservar su evidencia. La propuesta es probar ese flujo con una tarea acordada con CASE. Mediremos tiempo de preparación y revisión, errores detectados y costo de ejecución. Con esos resultados podremos decidir qué falta para un uso compartido y si conviene continuar. Esa es la siguiente validación del producto."

Visual existente: cierre oscuro con logo, propuesta de piloto y nombres del equipo. No contiene tres tarjetas de preguntas.

Énfasis: "propuesta" y "por medir".

No decir: "usabilidad ya validada", "accesibilidad certificada", "despliegue productivo listo".

Fuente: inferencia estratégica fundada en O05 y capacidades verificadas.

Pendiente: proponer tarea y contraparte sin presentar acuerdo inexistente. Responsable propuesto: Diego con CASE.

## Secuencia operativa ensayable

Antes: navegador con dos pestañas identificadas, panel de entrada y resultado guardado. Las capturas reales de C2/C4/C5 sirven como contingencia del recorrido. C3 y C7 usan diagramas nativos. La línea de tiempo de C6 tiene su propia procedencia documental. Mapa local/cache disponible cuando corresponda.

Durante: seguir C2 y C3 en el deck; opcionalmente abrir la web una vez en C4-C5 para resultado → Plan/vehículo/parada; volver al deck para AWS documentado, resumen y cierre. El editor, el resumen web, cargadores y registros originales pertenecen a la ampliación ensayada de siete minutos.

Topes: entrada 40 s, editor 35 s, resultado 45 s, ruta 45 s, AWS 40 s, resumen 40 s. Portada/cierre completan 300 s.

Contingencias:

- Más de 8 s sin respuesta del navegador: pasar a la captura correspondiente y continuar el relato. Ese umbral es una decisión de ensayo, no un comportamiento del producto.
- Mapa sin fondo: usar la lista; la validación de la ruta procede del resultado.
- AWS sin decisión aplicada: explicar `fallback` o respuesta tardía y mostrar el ensayo anterior como anterior.
- Resultado distinto al guion: leer su estado real, no forzar los números preparados. Si no está verificado, usar el resultado guardado identificado.
- Datos de ejemplo visibles: no usarlos como evidencia. Abrir la ejecución del motor preparada.
- Editor deja resultado obsoleto: conservar el aviso y regresar a la pestaña de resultado original, sin ocultarlo.

## Recorte a 3 minutos

Presupuesto: C1 15 s, C2 25 s, C3 15 s, C4 35 s, C5 25 s, C6 25 s, C7 20 s, C8 20 s. Total 180 s.

- C3: usar captura del editor, sin modificar ni arrastrar.
- C4-C5: una ruta, una parada, una validación.
- C6: una decisión real con etiqueta de procedencia.
- C7: mostrar resumen sin abrir impresión.

Frase corta para C2: "Cargamos ubicaciones y revisamos flota, batería y fuente energética. Los supuestos quedan visibles".

## Ampliación a 7 minutos

Añadir después de C3 un minuto de editor y recuperación de borrador en una copia preparada. Añadir después de C7 un minuto para comparar pantalla, resumen y JSON del mismo resultado.

Si se pide más matemática, usar en lugar del editor el backup objetivo/física. Si se pide AWS, usar el backup LLM/experimento. La ampliación no debe iniciar otra preparación de 50 segundos ni depender de una llamada nueva.

## Preguntas y respuestas para C

1. ¿Acaban de calcularlo o estaba preparado?
   "La ejecución mostrada estaba preparada y conserva su procedencia. Usamos ese estado para poder revisar el flujo completo en el tiempo de la demo".
2. ¿Cuánto tarda todo?
   "Separamos carga, preparación, resolución y proceso total. El presupuesto del solver no es el tiempo total. Los tiempos de esta ejecución están en el resultado".
3. ¿Puedo cargar mis ubicaciones?
   "Sí, con el formato admitido y los supuestos necesarios. La red vial debe cubrir la zona; el sistema no inventa calles fuera de ella".
4. ¿Puedo editar un archivo nativo?
   "Los datos físicos de un JSON con grafo se conservan protegidos. Las ubicaciones se editan en las entradas que el backend puede preparar de nuevo".
5. ¿Qué pasa si cambia un dato?
   "El borrador queda separado del resultado anterior y hay que preparar y calcular de nuevo para tener un resultado vigente".
6. ¿Se puede usar sin mapa?
   "Las listas y formularios siguen disponibles. Eso no reemplaza la necesidad de una red adecuada para calcular rutas viales".
7. ¿Qué muestra un vehículo sin ruta?
   "Que puede permanecer inactivo según el modelo. No significa que perdió su batería o que faltan sus datos".
8. ¿El histórico es una operación logística real?
   "Es evidencia de conducción usada para estimar consumo. La demanda corresponde a las ubicaciones del caso; no inferimos pedidos desde los trayectos".
9. ¿Qué puedo compartir?
   "El resumen y las exportaciones permiten revisar. Para recalcular hacen falta datos, red y entorno correspondientes; la transferencia debe respetar sus autorizaciones".
10. ¿Ya está listo para una flota?
    "Es un prototipo local. El piloto debe validar la tarea del operador y definir despliegue, accesos, responsables y mantenimiento".

## Sincronización con el deck

Revisado contra `C/build/build-pitches.mjs`, `C/reviews/content-review.md`, `C/assets/manifest.json` y el resultado de B. C2/C4/C5 quedan sincronizadas con la ejecución guardada hoy, 20/20, 14,863 kWh estimados, dos rutas 17+3, cero recargas, consumo supuesto y estándar sin AWS. C6 mantiene la línea de tiempo de otro ensayo AWS sintético. C7 añade una variante histórica 25/25 con tres vehículos y otros supuestos, separada de la ejecución mostrada.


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

