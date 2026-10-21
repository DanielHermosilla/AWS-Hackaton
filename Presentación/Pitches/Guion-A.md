# Pitch A. Impacto para CASE

Versión de entrega, 16-10-2026. Base de producto: `main@94a4e1d9fbaab94756b731661a30afb588a03061`. La memoria de `9f03027` es un antecedente. Esta base incluye editor, históricos y resumen. A4 usa una ejecución guardada hoy por el frente B, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`, con consumo supuesto y sin AWS. A5 conserva un ensayo sintético AWS documentado distinto.

Duración de trabajo: 5 minutos, no regla oficial. Ocho diapositivas principales, incluida portada. Cuatro backups comunes en el apéndice técnico de este guion. Ensayar a 125-135 palabras por minuto, con pausas para señalar y cambiar de pantalla. El guion es una base oral, no texto para pegar íntegro en slides.

Idea central: CASE puede recibir un prototipo que convierte datos y supuestos en un plan de entregas que un operador puede revisar. El impacto observado hoy es técnico; la utilidad operacional y ambiental debe medirse en un piloto.


## Preparación antes de exponer

La última comprobación real de B llegó a Bedrock mediante el perfil `bb` y devolvió `ExpiredTokenException`; la API informó sesión vencida. No existe una inferencia nueva exitosa acreditada en esta campaña. Las slides de AWS usan el ensayo anterior documentado de 16 clientes y dos decisiones aplicadas. Renovar acceso y preparar registros originales con B/Daniel; confirmar qué evidencia acepta la evaluación. No describir el fallback ni proveedores dobles como inferencias reales exitosas.

Para mostrar la aplicación, cargar antes el resultado `6018e0f3-7d95-4ceb-93f2-baa9ba977807`. Abrir Plan, un vehículo y una parada. Si se abre Resumen, mostrar la cabecera; la lista de pasos viales es extensa. El PPTX incluye capturas reales como contingencia y no requiere repetir el cálculo en vivo.

Abrir el archivo en el PowerPoint y pantalla que se usarán, y ensayar con cronómetro. La validación de autoría importó y renderizó los PPTX finales; no probó Microsoft PowerPoint instalado. Fuentes del estado AWS: `B/results/aws-connection.json` y `B/logs/aws-real/01/error.json`.

Las referencias B/ y C/ se resuelven desde `AWS-Hackaton/.local/final-convergence-20261016/`. Las fuentes O/R y memorias se encuentran en `AWS-Hackaton/Presentación/`. Los responsables de mediciones son propuestas, pendientes de acordar con el equipo.

## A1. Entregar y volver con energía

Tiempo: 0:00-0:25. Portada. ZMD Mobility, Grupo 13.

Texto visible: "Planificación de flotas eléctricas para el desafío CASE".

Guion oral:

"Una jefa de flota tiene que responder algo muy concreto: qué entrega hace cada vehículo y cómo vuelve con energía suficiente. ZMD Mobility convierte esa decisión en un plan que se puede revisar. Somos el Grupo 13 y trabajamos sobre el desafío de electromovilidad de CASE."

Visual existente: portada oscura con logo, título, subtítulo y Grupo 13. No requiere captura del producto.

Énfasis: pausa después de "energía suficiente". La apertura identifica una tarea, sin personificar a Carla como cliente real.

Transición: "Para CASE, la oportunidad está en llevar esa decisión desde los datos hasta una herramienta utilizable".

No decir: "CASE ya usa ZMD", "nuestro cliente Carla" o "garantizamos autonomía real".

Fuente: O04/O08 en `FUENTES.md`; necesidad resumida en `MEMORIA-MAESTRA.md`.

Pendiente antes de cerrar esta slide: confirmar nombre final de exposición y expositor. Responsable propuesto: Diego.

## A2. Una decisión útil para CASE

Tiempo: 0:25-1:00.

Texto visible: 2 Leaf 2013 y 60 % inicial; 20 locales por atender; 60 cargadores como opciones. Frase: "Cada entrega debe encajar en una ruta que pueda regresar al depósito".

Guion oral:

"El desafío plantea dos Nissan Leaf con sesenta por ciento de batería inicial. Ambos deben salir y regresar al depósito, y pueden recargar. La prioridad es cumplir las entregas con rutas factibles. Eso conecta con el trabajo de CASE en autonomía, carga y gestión de flotas. Nuestro usuario de referencia es quien prepara y revisa la operación; todavía no hemos medido su experiencia en un piloto."

Visual existente: tres cifras grandes, condición de retorno y pie que sitúa el caso en Ann Arbor. La slide no contiene un mapa ni un esquema de nodos.

Énfasis: "rutas factibles" antes de energía o rapidez. Presentar 24 kWh y reserva solo si hace falta explicar la configuración de la ejecución.

Transición: "Para apoyar esa tarea unimos la preparación, el cálculo y la revisión".

No decir: "24 kWh útiles y 10 % de reserva son obligatorios", "20 nodos totales", "20 locales equivalen a 20 beneficiarios medidos".

Fuente: O04; límites de reglas en `MEMORIA-ESENCIAL.md`.

Pendiente: confirmar protocolo de cobertura completa y duración oficial con organización. Responsable propuesto: coordinación del equipo. No bloquea el uso de esta descripción del enunciado.

## A3. Del dato al plan revisable

Tiempo: 1:00-1:35.

Texto visible: "Datos y supuestos → Búsqueda matemática → Comprobación independiente → Plan revisable". Debajo: "El operador puede revisar qué se atendió y con qué supuestos".

Guion oral:

"La herramienta permite cargar ubicaciones, completar la flota y revisar los supuestos. También incorpora históricos eléctricos donde hay evidencia suficiente; las calles restantes conservan un consumo de respaldo declarado. El mismo motor calcula desde la web y desde la línea de comandos. Después, un comprobador independiente revisa las rutas. El operador recibe un mapa, entregas, batería, recargas y un resumen de la ejecución."

Visual existente: diagrama editable de cuatro etapas, con entrada, búsqueda, comprobación y salida. El pie identifica históricos opcionales y consumo supuesto donde falta soporte. No incluye cuatro capturas.

Demo: abrir el panel de cálculo ya cargado, señalar flota y procedencia, sin iniciar un proceso largo.

Énfasis: "supuestos" y "comprobador independiente".

Transición: "Veamos qué significa eso en una ejecución concreta".

No decir: "el histórico predice perfectamente el futuro", "el mapa verifica por sí mismo la ruta", "cargadores en tiempo real".

Fuente: `main-94a4e1d/webapp/README.md`; `docs/historical-web-validation.md`.

Pendiente: si se abre el panel durante la demo, verificar que fuente y supuestos coinciden con la ejecución siguiente. Responsable: B/Diego. El diagrama de A3 no requiere otra captura.

## A4. 20 entregas. Rutas comprobadas

Tiempo: 1:35-2:30. Momento principal de demo, 35-40 segundos de navegación.

Texto visible: "20/20 entregas en el caso público", "14,863 kWh, energía neta estimada del plan" y "Máximo de entregas probado. Gap de energía: 15,327 %". Pie: Ann Arbor, consumo supuesto 0,2 kWh/km, estándar sin AWS y cierre por tiempo.

Guion oral:

"Esta es una ejecución guardada hoy del caso público en Ann Arbor, con consumo supuesto. Atiende veinte de veinte entregas en dos rutas y las comprobaciones de calles y batería pasan. No necesitó recargar. La energía estimada es de unos catorce coma nueve kilowatt-hora. La cobertura máxima quedó probada. La búsqueda energética terminó por tiempo, con una brecha de quince coma tres por ciento. El plan conserva esa diferencia para que el operador sepa qué está demostrado."

Visual existente: mapa recortado de esta ejecución a la derecha; cifras y estados a la izquierda y al pie. Acción opcional de demo: abrir el mismo resultado guardado, Inicio → Plan → un vehículo → una parada. Dos rutas activas atienden 17 y 3 entregas; ambas regresan y no hay recargas. No iniciar otra preparación en vivo.

Contingencia recomendada: usar el mapa ya incorporado y hacer el recorrido con puntero. La captura y el resultado comparten el `run_id` indicado; no dependen de una nueva petición.

Énfasis: mantener 20/20 y validación visibles más tiempo que el consumo.

Transición: "Sobre ese motor hay una segunda capacidad: orientar la búsqueda con GenAI".

No decir: "consumo calibrado con histórico", "14,863 kWh medidos en los vehículos", "20/20 gracias a GPT", "óptimo energético", "gap al 0,5 %" o "todo ocurrió en diez segundos".

Fuente primaria: `B/results/road-competition-execution.json`, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`; captura `map` en `C/assets/manifest.json`, mismo commit/run. Configuración: estándar, 2 vehículos, 24 kWh útiles supuestos, SoC 60 %, reserva 2,4 kWh, consumo supuesto 0,2 kWh/km, semilla 0, un hilo y 10 s de presupuesto solver, cero llamadas AWS. Energía sin redondear 14,862896927466371 kWh, 74,31448463733186 km, mínima batería 2,8800273554548754 kWh y cero recargas. Entregas: óptimo 20/20. Energía: factible, `timelimit`, cota 12,58485110246041 kWh y gap 15,327064677385824 %, sin óptimo exacto.

Tiempos documentados bajo carga: solver 10,219 s; petición completa 136,046 s; preparación vial previa 272,551 s. No sumarlos indiscriminadamente ni convertir el presupuesto de 10 s en tiempo total. La ejecución guardada evita depender de esa demora durante el pitch.

Verificación cumplida: JSON y manifiesto contrastados en C; identidad, energía, fases, política, supuestos y capturas coinciden. Pendiente: ensayo oral/navegación del resultado guardado. Responsable: Diego con B; Daniel revisa interpretación del certificado.

## A5. GenAI con una tarea concreta

Tiempo: 2:30-3:10.

Texto visible: "2 decisiones Bedrock aplicadas". Dos momentos del controlador, 5,555 s y 26,871 s, con sus cambios efectivos.

Guion oral:

"El supervisor GenAI funciona mediante AWS Bedrock. Observa el progreso y propone cómo dedicar el esfuerzo de búsqueda, dentro de acciones permitidas. El motor valida la propuesta y conserva las restricciones de batería y servicio. En una prueba documentada se aplicaron dos decisiones reales. Esa prueba demuestra que el mecanismo funciona. En ese mismo par, usar el LLM no mejoró la energía; todavía debemos medir cuándo aporta valor."

Visual existente: dos columnas que resumen las decisiones documentadas, sus momentos y los ajustes. El pie identifica instancia sintética de 16 clientes, 60 s, llamadas AWS reales y ausencia de mejora energética en ese par. No incluye un log original ni un diagrama de flujo.

Demo: señalar la línea de tiempo del ensayo documentado. Solo abrir un registro original si B lo entrega identificado y queda ensayado. No fusionar visualmente su energía con el caso A4.

Énfasis: "dos decisiones reales" y "debemos medir cuándo aporta valor".

Transición: "Esa misma disciplina es la que usamos para hablar de impacto".

No decir: "la IA genera el modelo", "la IA certifica", "la IA explica todo correctamente" o "reduce el consumo".

Fuente: `docs/solver-repair.md`, comparación final real con LLM, código v8. Dos consultas aplicadas; cobertura completa anterior a primera respuesta; 16/16 en ambos modos y ligera mayor energía con LLM.

Evidencia seleccionada: línea de tiempo del ensayo documentado en `solver-repair.md`, claramente separada de A4. Abrir logs originales sería opcional y requiere que B/Daniel los entregue identificados y sin secretos. La slide no depende de una llamada nueva.

## A6. Medir el beneficio, conservar los límites

Tiempo: 3:10-3:50.

Texto visible: dos columnas, "Hoy podemos revisar" y "El piloto debe medir". La segunda contiene tiempo de tarea, errores y energía frente a referencia equivalente.

Guion oral:

"Hoy podemos mostrar un resultado del modelo: entregas, energía estimada, retorno y trazabilidad. Para demostrar beneficio operacional proponemos medir cuánto tarda una persona en preparar y revisar un plan, qué errores detecta y qué costo tiene ejecutarlo. Para hablar de emisiones necesitamos una operación de referencia y factores adecuados. Esas métricas están pendientes. Tenerlas permitiría a CASE decidir si conviene continuar y qué ajustar."

Visual existente: dos columnas de evidencia y medición pendiente. El pie identifica al beneficiario propuesto y declara ahorros de CO2, costos y tiempo operacional aún no medidos.

Énfasis: "decidir si conviene continuar". Medir puede revelar ausencia de mejora.

Transición: "Por eso planteamos un piloto pequeño y transferible".

No decir: "reducimos CO2", "ahorramos tiempo del operador", "impactamos a miles de personas", "el benchmark planificado ya se ejecutó".

Fuente: `MEMORIA-MAESTRA.md`, impacto; `docs/benchmark-evidence.md`, protocolo y límites.

Pendiente: acordar operación de referencia y personas que evaluarán el prototipo. Responsable propuesto: Diego con contraparte CASE, si se acuerda el piloto.

## A7. Un piloto que CASE pueda continuar

Tiempo: 3:50-4:25.

Texto visible: "Código común, entradas reemplazables". Pasos: escenario y responsable; prueba con operadores; cuenta AWS y costo medido.

Guion oral:

"El siguiente paso que proponemos es entregar una versión reproducible, una guía de operación y un caso de prueba. Con CASE habría que acordar la red y los datos autorizados, una persona responsable y el presupuesto de AWS. El prototipo funciona hoy en un servidor local. Convertirlo en un servicio compartido requiere completar acceso, despliegue y mantenimiento. El código recibe nuevas instancias sin reescribir el modelo."

Visual existente: bloque de reutilización del código y tres pasos numerados. El pie declara prototipo local y medición pendiente de escala/costos. No hay un paquete de cuatro piezas ni checkmarks de compromisos.

Énfasis: "proponemos" y "habría que acordar".

Transición: "Queremos cerrar con una propuesta concreta".

No decir: "listo para producción", "operación gratuita", "CASE recibirá datos que no podemos distribuir", "escala a cualquier tamaño".

Fuente: `webapp/README.md`, límites operacionales; `docs/main-integration-validation.md`; O01-O03 sobre transferencia de prototipos ganadores.

Pendiente: inventario de entrega autorizable, licencias/datos, responsable y costo. Responsables propuestos: Diego coordina; Daniel/Lucas verifican entorno y red. Confirmar con equipo.

## A8. El siguiente paso: probar una operación con CASE

Tiempo: 4:25-5:00.

Texto visible: "El siguiente paso: probar una operación con CASE". Subtítulo: "Validar utilidad con un operador y una referencia comparable".

Guion oral:

"ZMD reúne una decisión de reparto, una comprobación física y un registro que permite revisar lo que ocurrió. La próxima prueba debe hacerse con una tarea y una referencia acordadas con CASE. Nuestra propuesta es validar juntos ese piloto: comprobar utilidad para el operador, medir el costo y decidir la continuidad con evidencia. Ese es el paso que queremos dar desde este prototipo."

Visual existente: cierre oscuro con logo, propuesta y nombres del equipo. No requiere otra captura de plan.

Énfasis: terminar en "evidencia". Dejar la propuesta visible para preguntas.

No decir: "ya tenemos un convenio", "ya transformamos la operación", "solo necesitamos desplegar".

Pendiente: confirmar quién toma la voz de cierre. Responsable propuesto: Diego.

## Recorte a 3 minutos

Mantener las ocho slides, con este presupuesto: A1 20 s, A2 20 s, A3 20 s, A4 45 s, A5 25 s, A6 20 s, A7 15 s, A8 15 s. Total 180 s.

- A2: conservar escenario y usuario; omitir contexto institucional.
- A3: decir solo cargar, calcular, comprobar y revisar.
- A4: una sola apertura de ruta, sin entrar a campos secundarios.
- A5: una frase de función y una de evidencia. Conservar que la ventaja del LLM no está demostrada.
- A6-A8: impacto por medir, condiciones de piloto y petición concreta. No repetirlos.

Frase corta para A6: "El piloto debe medir tiempo de tarea, errores y costo. Emisiones requiere una referencia adicional".

## Ampliación a 7 minutos

Mantener 5 minutos principales e insertar dos minutos:

1. Después de A4, 60 s del backup objetivo/física: mostrar batería por tramo y distinguir factibilidad, cobertura y energía.
2. Después de A6, 60 s del backup literatura/transferencia: concretar una tarea de piloto y responsables propuestos.

Si el jurado se orienta a IA, reemplazar el segundo minuto por el backup LLM/experimento, sin alargar el total.

## Preguntas y respuestas para A

1. ¿Qué mejoraron hoy para CASE?
   "Tenemos un prototipo y resultados factibles del modelo. La mejora en una operación de CASE necesita un piloto; no la hemos medido".
2. ¿Cuánto CO2 ahorra?
   "No tenemos una cifra atribuible al producto. Requiere la misma operación de referencia, consumo y factores de emisiones con alcance definido".
3. ¿Quién es su cliente?
   "CASE es la institución del desafío. El operador de flota es el usuario de referencia. Aún no presentamos adopción ni clientes comerciales".
4. ¿Qué hace la IA generativa?
   "Propone ajustes permitidos a la estrategia de búsqueda. Tenemos decisiones reales aplicadas por Bedrock; el motor mantiene física y certificados".
5. ¿La IA hace mejores rutas?
   "No hemos demostrado una ventaja general. El par final documentado no mejoró energía. El siguiente experimento compara políticas con igual presupuesto".
6. ¿Funciona fuera de Ann Arbor?
   "El código acepta otras entradas. Para una operación nueva necesita una red adecuada, consumo y supuestos verificados para esa geografía".
7. ¿Qué necesitan para continuar?
   "Una tarea de piloto, datos autorizados, responsable técnico, cuenta y presupuesto. Son acuerdos pendientes".
8. ¿Es seguro enviar estos vehículos?
   "La ruta pasa las comprobaciones para los datos y el modelo usados. La incertidumbre real de batería, consumo y disponibilidad requiere validación operacional".

## Sincronización con el deck

Revisado contra `C/build/build-pitches.mjs`, `C/reviews/content-review.md`, `C/assets/manifest.json` y el JSON seleccionado de B. A4 queda sincronizada con la ejecución guardada hoy de 20/20, 14,863 kWh estimados, consumo supuesto, estándar sin AWS y cierre energético por tiempo. A5 conserva su identidad de ensayo AWS sintético documentado separado.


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

