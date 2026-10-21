# Guía de pitch · ZMD Mobility · 5 minutos ante jurado mixto

Investigación del 16-10-2026. Jurado previsto: universidad, AWS, sostenibilidad y producto. Rúbrica oficial (ver `../../EVALUACION-Y-ESTRATEGIA.md`): innovación técnica 25 %, impacto social 25 %, factibilidad y sustentabilidad 20 %, escalabilidad 15 %, presentación y UX 15 %. Requisitos excluyentes: prototipo funcional y GenAI sobre AWS. **La duración oficial del pitch sigue sin confirmarse.** Los 5 minutos son una hipótesis.

Sobre las fuentes: Sequoia y Kawasaki se consultaron en su sitio original. YC (Seibel y Hale), Duarte, Gallo/Jobs, TED y Reynolds se verificaron mediante el video oficial o resúmenes secundarios. Las páginas oficiales de YC no devolvieron texto. No existe una guía oficial de MLH para jurados. Se usaron reglamentos derivados de MLH y relatos de jueces. Las cifras ZMD citadas abajo provienen de `docs/benchmark-results-2026-10-16.md`. Daniel y Lucas deben confirmarlas antes de mostrarlas.

---

## 1. Reglas priorizadas (16)

Cada regla incluye: **Regla**, fuente y su aplicación a ZMD.

### P0: deciden si el jurado entiende y nos cree

**R1. Dos frases que respondan qué hacemos, sin tecnología al inicio.**
Fuente: [Seibel, *How to Pitch Your Company* (YC)](https://www.ycombinator.com/library/4b-how-to-pitch-your-company) · [resumen](https://www.indiehackers.com/post/how-to-pitch-your-startup-tips-from-michael-seibel-yc-ceo-5df8fc0bee) · [Hale, *How to Pitch Your Startup*](https://www.startupschool.org/videos/77) («empieza por el problema, no por la tecnología»).
ZMD: los primeros 15 s dicen qué recibe la jefa de flota: «ZMD planifica las rutas de una flota eléctrica para entregar a todos los clientes con la batería justa y explica cada decisión». Bedrock, SCIP y el E-VRP llegan después.

**R2. Una sola idea central que el jurado pueda repetir.**
Fuente: [Chris Anderson, *TED's secret to great public speaking*](https://www.ted.com/talks/chris_anderson_ted_s_secret_to_great_public_speaking) · [resumen de sus 4 consejos](https://ethos3.com/if-you-want-to-deliver-a-great-speech-learn-from-chris-anderson/).
ZMD: la idea es **«la matemática garantiza que el plan es factible; la IA decide cómo buscar mejor»**. Cada slide la refuerza o se elimina. Hay que construirla con algo conocido, como el GPS que no sabe cuánta batería te queda.

**R3. La demo es el clímax, no un anexo.**
Fuentes: [Gallo sobre Jobs](https://prnewsonline.com/pitch-your-ideas-the-steve-jobs-way) (iPhone 2007: anuncia, crea expectativa y muestra) · [reglas derivadas de MLH](https://github.com/UHCodeRED/rules) (la demo se valora más que el pitch) · [MLH: demos de API](https://blog.mlh.com/best-practices-for-giving-an-api-demo-at-a-hackathon-01-23-2023).
ZMD: reservar entre 75 y 90 s para la demo en el centro del pitch. Mostrar un solo recorrido: cargar escenario → calcular → mapa con ruta y batería al llegar → decisión de Bedrock visible. Sin menús ni ajustes.

**R4. Demo blindada: guion fijo, datos precalculados y respaldo grabado.**
Fuente: [HackerEarth, 10 tips to win a hackathon](https://www.hackerearth.com/blog/10-tips-win-hackathon) (guion de demo, ruta fija y capturas de respaldo) · [MLH: demos de API](https://blog.mlh.com/best-practices-for-giving-an-api-demo-at-a-hackathon-01-23-2023).
ZMD: la preparación en frío tomó 272 s y la conexión AWS ya devolvió «sesión vencida». Hay que llevar la corrida ya resuelta y un video de 60 s con la llamada real a Bedrock, y anunciar «resultado precalculado». Nunca se debe esperar al solver en escena.

**R5. Evidencia honesta: comparar con un baseline nombrado y declarar los límites.**
Fuentes: [Sequoia, *Writing a Business Plan*](https://www.sequoiacap.com/article/writing-a-business-plan/) (información concreta y defendible) · [Hale](https://www.startupschool.org/videos/77) (sin ambigüedad ni palabras de marketing).
ZMD: cada cifra lleva tres datos: contra qué se compara, con qué supuestos y en cuántas instancias. Ejemplo válido: «frente a una política fija, Bedrock bajó 2,37 kWh de media en 16/16 instancias con los mismos clientes. Las reglas locales fuertes empatan o ganan». Si el jurado de la universidad descubre una cifra inflada, perdemos todo el criterio de innovación.

**R6. Problema primero: «lo que es» antes que «lo que podría ser».**
Fuente: [Nancy Duarte, *Resonate*](https://www.duarte.com/resources/books/resonate/) · [resumen del sparkline](https://tomtunguz.com/storytelling-duarte/).
ZMD: alternar al menos dos veces. *Hoy*: Carla arma rutas a mano y no sabe si el furgón llega con batería. *Mañana*: un plan verificado con la batería de llegada por parada. *Hoy*: las flotas posponen electrificarse por miedo a quedarse sin carga. *Mañana*: rutas eléctricas que cumplen la entrega a una fracción del CO₂. Terminar en «lo que podría ser».

### P1: claridad y ritmo

**R7. Una idea por slide, con 6 a 10 palabras visibles y letra de 30 pt o más.**
Fuentes: [Kawasaki, regla 10/20/30](https://guykawasaki.com/the_102030_rule/) · [Garr Reynolds, Presentation Zen](https://www.presentationzen.com/) · [IEEE ProComm sobre señal/ruido](https://procomm.ieee.org/?p=5801).
ZMD: un titular-afirmación por slide («Llega con 18 % de batería»), no un título-tema («Resultados»). Nada de viñetas. Los detalles van al guion o a slides de respaldo ocultas.

**R8. Entre 8 y 10 slides para 5 minutos, con un promedio de 30 s cada una.**
Fuente: [Kawasaki](https://guykawasaki.com/the_102030_rule/) (10 conceptos como máximo; escalar los 20 minutos a 5).
ZMD: las propuestas actuales tienen 8 principales y respaldos ocultos, lo que está bien. Si una slide necesita más de 40 s, hay que dividirla o eliminarla.

**R9. Regla de tres para lo que el jurado debe recordar.**
Fuente: [Gallo sobre Jobs y la regla de tres](https://www.carminegallo.com/?p=13494).
ZMD: tres beneficios, «todos entregados · batería garantizada · cada decisión explicada», o tres piezas, «mapa vial real · optimizador exacto · controlador Bedrock». Repetir la misma tríada en la apertura y el cierre.

**R10. Parte técnica para no técnicos: qué hace, por qué importa y una analogía. El cómo va a las preguntas.**
Fuentes: [Hale](https://www.startupschool.org/videos/77) (evitar jerga y misterio) · [Anderson](https://www.ted.com/talks/chris_anderson_ted_s_secret_to_great_public_speaking) (partir de conceptos conocidos) · [Devpost: muchos jueces no son técnicos](https://dev.to/jacklyn/how-to-make-your-devpost-submissions-not-suck-37i0).
ZMD: «Bedrock actúa como un jefe de obra: no maneja el camión ni dibuja la ruta. Elige qué estrategia de búsqueda usar y cuánto tiempo darle. El checker matemático rechaza cualquier plan infactible». Mostrar un diagrama de tres cajas. Términos como DFJ, pricing, branch-and-price o gap se reservan para el jurado universitario en las preguntas.

**R11. Liderar con lo más fuerte y mostrar tracción con plazos.**
Fuente: [Seibel vía SaaStr](https://www.saastr.com/the-y-combinator-guide-to-perfectly-pitching-your-seed-stage-startup-with-michael-seibel).
ZMD: lo más fuerte es el caso oficial resuelto: 20/20 entregas, 10,56 kWh y gap de energía de 0,23 % sobre calles reales. Como tracción: «en 72 h, 436 corridas reproducibles y 970 pruebas». La tracción con usuarios no existe y no debe insinuarse.

**R12. Responder a la rúbrica en su propio lenguaje.**
Fuentes: [criterios AWS en HackerEarth](https://www.hackerearth.com/challenges/hackathon/aws-hackathon/custom-tab/judging-criteria/) (calidad de la idea, implementación con servicios AWS, impacto) · [notas de un juez](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l) (los jueces puntúan con prisa y las demos se mezclan).
ZMD: cada bloque nombra el criterio que cubre sin decirlo en voz alta. Innovación: LLM como controlador del solver. Impacto: kWh, CO₂ y entregas cumplidas. Factibilidad: costo de tokens y ejecución local. Escalabilidad: de 20 a 200 clientes y de 2 a 8 vehículos. UX: el mapa que entiende Carla.

**R13. Un «por qué ahora» y un «por qué nosotros».**
Fuente: [Sequoia](https://www.sequoiacap.com/article/writing-a-business-plan/) (*why now*, equipo) · [Kawasaki](https://guykawasaki.com/the_102030_rule/) («underlying magic», equipo).
ZMD: *ahora*, porque las flotas de última milla se electrifican y los LLM en Bedrock ya pueden orquestar solvers a un costo de centavos por corrida. *Nosotros*: modelamiento matemático (Daniel), datos y preprocesamiento vial (Lucas), producto e interfaz (Diego). Basta con 10 a 15 s y una foto con roles, sin currículos.

### P2: cierre y pulido

**R14. Cerrar con el ask y la visión, nunca con «¿preguntas?».**
Fuente: [Kawasaki](https://guykawasaki.com/the_102030_rule/) (resumen y llamado a la acción) · [Sequoia](https://www.sequoiacap.com/article/writing-a-business-plan/) (visión a 5 años).
ZMD: el ask es concreto: «Un piloto de 4 semanas con una flota de CASE para medir el ahorro real frente a su planificación actual». La última frase repite la idea de R2 y la última slide queda fija con el logo y la tríada.

**R15. Sincronizar la emoción con los datos, sin manipular.**
Fuentes: [Anderson](https://ethos3.com/if-you-want-to-deliver-a-great-speech-learn-from-chris-anderson/) (el abuso de historia y emoción resulta manipulador) · [Duarte](https://www.duarte.com/resources/books/resonate/).
ZMD: Carla es un personaje ilustrativo y debe presentarse así: «Imaginemos a Carla». No es una clienta real. Ann Arbor es la geografía de los datos, no un cliente.

**R16. Ensayar con cronómetro hasta que sobren 15 s.**
Fuentes: [Seibel: Demo Day como función forzante](https://techcrunch.com/podcast/yc-ceo-michael-seibel-opens-up-about-his-accelerators-first-online-only-demo-day/) · [HackerEarth](https://www.hackerearth.com/blog/10-tips-win-hackathon).
ZMD: hacer al menos 5 ensayos completos con el cambio de orador y la demo. Hay que tener lista una versión de 3 minutos (se omite técnica/equipo) y otra de 7 (se agrega benchmark), por si la organización cambia la duración al llegar.

---

## 2. Checklist rápido antes de subir al escenario

- [ ] La apertura de 15 s explica qué hacemos sin mencionar tecnología (R1).
- [ ] La idea central cabe en una frase y se repite al inicio y al cierre (R2, R14).
- [ ] La demo está en el centro, dura entre 75 y 90 s, sigue un recorrido único y tiene un video de respaldo probado (R3, R4).
- [ ] Cada cifra declara su baseline, supuestos y número de instancias (R5).
- [ ] Ninguna slide supera ~10 palabras visibles. Letra ≥ 30 pt. Sin viñetas (R7).
- [ ] Hay entre 8 y 10 slides principales. Ninguna supera 40 s (R8).
- [ ] La parte técnica se explica con una analogía y un diagrama de tres cajas. La jerga queda para las preguntas (R10).
- [ ] Se nombra el uso de Bedrock y se muestra la evidencia: modelo, decisión aceptada y efecto (requisito excluyente).
- [ ] El cierre plantea un ask concreto. La última slide no es «¿Preguntas?» (R14).
- [ ] Hay 5 respuestas preparadas: ¿mejora la IA el resultado? ¿cuánto cuesta? ¿qué pasa sin AWS? ¿escala? ¿quién lo usa?
- [ ] La duración real se confirmó con la organización y hay versiones de 3 y 7 minutos.

---

## 3. Estructura A · Impacto + producto/demo (300 s)

Orden de pesos: impacto 25 %, presentación/UX 15 %, factibilidad 20 %.

| t (s) | Dur. | Sección | Qué se dice / muestra | Slide (texto visible) |
|---|---|---|---|---|
| 0–20 | 20 | Apertura | Imagen de un furgón detenido sin batería. «Imaginemos a Carla: 20 entregas hoy, dos furgones eléctricos y una pregunta: ¿alcanza la batería?» | «¿Alcanza la batería?» |
| 20–60 | 40 | Problema («lo que es») | Hoy se planifica a mano o con herramientas pensadas para diésel. Riesgo de quedarse sin carga, entregas perdidas y flotas que no se electrifican | «Planificar eléctrico hoy es adivinar» |
| 60–85 | 25 | Solución + «lo que podría ser» | Frase de R1 + tríada: todos entregados · batería garantizada · cada decisión explicada | Tríada, 3 iconos |
| 85–175 | 90 | **Demo (clímax)** | Escenario precargado → resultado → mapa con rutas reales → batería al llegar a cada parada → tarjeta «Bedrock decidió X; el checker validó» | Pantalla en vivo / video |
| 175–215 | 40 | Evidencia | Caso oficial: 20/20, 10,56 kWh, gap de 0,23 %. Ahorro frente a inserción greedy, con supuestos declarados. kWh → USD → kg CO₂ | Un número grande + su baseline en letra pequeña |
| 215–245 | 30 | Factibilidad y escala | Funciona local, Bedrock cuesta centavos por corrida y probamos de 20 a 200 clientes y de 2 a 8 vehículos. Otra flota solo cambia el CSV | «De 20 a 200 clientes, sin cambiar código» |
| 245–260 | 15 | Equipo | Tres roles, una línea cada uno | Foto + roles |
| 260–300 | 40 | Cierre / ask | «Lo que podría ser» de Carla + ask del piloto con CASE + repetir la idea central | Tríada + ask |

---

## 4. Estructura B · Técnica/innovación (300 s)

Orden de pesos: innovación 25 %, factibilidad 20 %, escalabilidad 15 %. Va dirigida a la universidad y a AWS sin perder al jurado de producto.

| t (s) | Dur. | Sección | Qué se dice / muestra | Slide (texto visible) |
|---|---|---|---|---|
| 0–15 | 15 | Apertura | «Un furgón eléctrico no es un furgón diésel con otro motor: la pendiente, la carga y la recarga cambian la ruta óptima» | «La ruta más corta no es la más barata en batería» |
| 15–45 | 30 | Problema | El ruteo eléctrico (E-VRP) combina entregas, batería y recargas sobre calles reales. Las heurísticas fijas no se adaptan a cada instancia | Mapa con dos rutas: corta vs. eficiente |
| 45–95 | 50 | Arquitectura (la «magia») | Tres cajas: mapa vial → optimizador matemático con checker → controlador LLM en Bedrock. «El LLM no dibuja rutas: elige estrategia y presupuesto. La matemática valida todo» | Diagrama de 3 cajas, sin texto extra |
| 95–170 | 75 | **Demo (clímax)** | Corrida precalculada: log de la decisión de Bedrock (modelo, propuesta, aceptada/rechazada) → cambio de estrategia → ruta y batería validadas | Pantalla / video |
| 170–225 | 55 | Evidencia honesta | Benchmark: 436 corridas. Frente a la política fija: −2,37 kWh de media en 16/16 instancias. Frente a reglas locales fuertes: empate. Lo decimos: «la IA aporta adaptación, no magia» | Una barra comparativa con 3 baselines |
| 225–255 | 30 | Factibilidad, costo y escala | Costo de tokens descontado del ahorro, fallback sin AWS y escala a 200 clientes y 8 vehículos. Reproducible con un script | «Centavos por corrida · reproducible» |
| 255–270 | 15 | Equipo | Matemática · datos viales · producto | Foto + roles |
| 270–300 | 30 | Cierre / ask | Siguiente paso: piloto con CASE para medir con datos reales + repetir la idea central | Idea central + ask |

Nota para B: el «−2,37 kWh» y el «empate con reglas» deben leerse exactamente como en el benchmark. No se deben mezclar las cohortes B, C y D ni presentar demos elegidas a posteriori (10,83 %, 11,04 %) como mejora general. Si se usan, hay que decir «caso ilustrativo, elegido a posteriori».

---

## 5. Errores comunes que hay que evitar

1. **Abrir con la tecnología** («Usamos Bedrock con branch-and-price…»). El jurado de producto se desconecta en 10 s (Hale).
2. **Slides-documento**: párrafos, tablas de 8 columnas o letra pequeña que el jurado lee en vez de escuchar (Reynolds, Kawasaki).
3. **Demo en vivo sin respaldo** o esperando al solver o a AWS en escena. Una sesión vencida arruina el clímax (HackerEarth, MLH).
4. **Tour por la interfaz**: abrir menús y ajustes en lugar de seguir un único recorrido con su desenlace.
5. **Cifras sin baseline** o atribuir al LLM una mejora que las reglas locales igualan. Ante un jurado universitario esto destruye la credibilidad (Sequoia, R5).
6. **Inventar tracción**: presentar a Carla o a Ann Arbor como clientes, o hablar de «ahorro operacional demostrado» sin piloto.
7. **Confundir tiempos**: decir «resuelve en 10 s» cuando el flujo completo toma minutos. Hay que separar el tiempo del solver del tiempo total.
8. **Ocultar el requisito excluyente**: no mostrar de forma explícita que la GenAI corre sobre AWS y qué decide.
9. **Equipo largo**: currículos en lugar de roles relevantes. El equipo ocupa como máximo 15 s.
10. **Cierre débil**: terminar con «gracias, ¿preguntas?» sin ask ni repetir la idea central (Kawasaki).
11. **Saturar de emoción**: historias o tono dramático sin datos. Anderson advierte que resulta manipulador.
12. **No ensayar los cambios de orador** ni el paso de slide a demo. Ahí se pierden de 10 a 20 s por transición.
13. **No preparar las preguntas obvias**: costo, ¿y sin internet?, ¿por qué un LLM y no reglas?, ¿quién mantiene el sistema?

---

## Fuentes

- Y Combinator: [Seibel, How to Pitch Your Company](https://www.ycombinator.com/library/4b-how-to-pitch-your-company) · [resumen Indie Hackers](https://www.indiehackers.com/post/how-to-pitch-your-startup-tips-from-michael-seibel-yc-ceo-5df8fc0bee) · [Seibel vía SaaStr](https://www.saastr.com/the-y-combinator-guide-to-perfectly-pitching-your-seed-stage-startup-with-michael-seibel) · [Seibel sobre Demo Day (TechCrunch)](https://techcrunch.com/podcast/yc-ceo-michael-seibel-opens-up-about-his-accelerators-first-online-only-demo-day/) · [Hale, How to Pitch Your Startup (Startup School)](https://www.startupschool.org/videos/77) · [resumen Hale](https://allcancode.com/blog/pitch-your-startup)
- Sequoia: [Writing a Business Plan](https://www.sequoiacap.com/article/writing-a-business-plan/)
- Guy Kawasaki: [The 10/20/30 Rule](https://guykawasaki.com/the_102030_rule/)
- Nancy Duarte: [Resonate](https://www.duarte.com/resources/books/resonate/) · [resumen del sparkline (Tunguz)](https://tomtunguz.com/storytelling-duarte/)
- Steve Jobs / Carmine Gallo: [PR News](https://prnewsonline.com/pitch-your-ideas-the-steve-jobs-way) · [Gallo, regla de tres](https://www.carminegallo.com/?p=13494)
- TED: [Chris Anderson, TED's secret to great public speaking](https://www.ted.com/talks/chris_anderson_ted_s_secret_to_great_public_speaking) · [resumen Ethos3](https://ethos3.com/if-you-want-to-deliver-a-great-speech-learn-from-chris-anderson/)
- Garr Reynolds: [Presentation Zen](https://www.presentationzen.com/) · [IEEE ProComm, señal/ruido](https://procomm.ieee.org/?p=5801)
- Hackatones: [MLH, demos de API](https://blog.mlh.com/best-practices-for-giving-an-api-demo-at-a-hackathon-01-23-2023) · [MLH Guide, Devpost](https://guide.mlh.com/general-information/judging-and-submissions/hackathon-submission-portal/using-devpost) · [reglas derivadas de MLH (CodeRED)](https://github.com/UHCodeRED/rules) · [Devpost submissions (dev.to)](https://dev.to/jacklyn/how-to-make-your-devpost-submissions-not-suck-37i0) · [notas de un juez (dev.to)](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l) · [HackerEarth, 10 tips](https://www.hackerearth.com/blog/10-tips-win-hackathon) · [criterios hackatón AWS (HackerEarth)](https://www.hackerearth.com/challenges/hackathon/aws-hackathon/custom-tab/judging-criteria/)
- Internas: `Presentación/EVALUACION-Y-ESTRATEGIA.md` (rúbrica oficial del 15-10) · `docs/benchmark-results-2026-10-16.md` (cifras ZMD).
