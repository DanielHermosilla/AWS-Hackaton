# ZMD Mobility · relevo para un rediseño visual profundo de tres pitches

Eres responsable de dirección de arte, narrativa visual y producción de las tres presentaciones de **ZMD Mobility, Grupo 13**, para **AWS Breaking Barriers Chile 2026**, desafío de CASE. Trabaja sobre los archivos reales adjuntos a este paquete y entrega tres PowerPoints editables completos, sus guiones y PDF de revisión. No termines con consejos, un moodboard o una propuesta de trabajo.

Al comenzar, comprueba la hora en **America/Santiago** y el tiempo disponible. La agenda conservada para el viernes 16-10-2026 indica cierre de desarrollo 10:15, preevaluación 12:00–14:00, pitch de finalistas 15:00 y ceremonia 16:30; verifica si hay instrucciones oficiales posteriores. No confundas cierre de desarrollo con una duración de pitch. Si el reloj compromete la entrega, asegura primero una opción completamente utilizable y sigue con las otras dos; conserva avances y declara qué no alcanzaste, sin fingir tres versiones terminadas.

## 1. La corrección decisiva del usuario

**Diego no quedó conforme con los resultados visuales de las tres opciones anteriores. El problema principal NO es la información que contienen —aunque puede mejorarse— sino la calidad visual y cómo mostramos, organizamos y representamos esa información.**

Debes mejorar enormemente la composición, jerarquía, selección y tratamiento de imágenes, diagramas, gráficos, presentación del producto, ritmo y memorabilidad. Cambiar colores o tipografías en las mismas cajas no satisface el encargo. Tampoco sirve volver a investigar durante horas y entregar los mismos slides con más texto.

Conserva la investigación y evidencia útil. Tienes libertad para reconstruir las diapositivas, modificar su orden, agrupar o separar ideas, diseñar nuevas representaciones y extraer recursos del repositorio. No estás obligado a conservar las composiciones anteriores ni su número exacto de slides. Conserva las **tres estrategias narrativas** y su capacidad de funcionar individualmente.

La dirección artística buscada es **premium, sobria, memorable y propia de este proyecto**. Ni PowerPoint escolar lleno de viñetas, ni decoración excesiva. Claridad, aire, escala, contraste, tipografía y selección editorial exigentes. Apple es una referencia de criterio y cuidado, no una obligación de poner vidrio, blur, degradados o modo oscuro.

## 2. Dónde está todo y qué leer

Directorio original del paquete:

`/Users/caballero/Documents/AWS-Hackaton/Presentación/Handoff-Rediseño-Visual/`

Si recibes el ZIP, usa su raíz como equivalente. Empieza por:

1. Este prompt y `CONTEXTO-Y-ESTADO.md`: objetivo vigente, cronología y nueva evidencia.
2. **Los originales íntegros** `00-Originales/01-Prompt-ZMD-Memory-INTEGRO.txt` y `00-Originales/02-Prompt-Convergencia-Final-INTEGRO.txt`. Son parte del encargo conservado, no resúmenes. El segundo detalla especialmente presentación, imágenes, guiones, comparaciones y estándares de revisión en sus secciones 6–9.
3. `00-Originales/05-Pedido-Actual-INTEGRO.txt`: corrección más reciente y principal criterio del relevo.
4. `01-Memoria/MEMORIA-ESENCIAL.md`, `MEMORIA-MAESTRA.md`, `EVALUACION-Y-ESTRATEGIA.md`, `MODELO-MATEMATICO.md`, `INVESTIGACION-ACADEMICA.md`, `FUENTES.md` y `PENDIENTES.md`.
5. `02-Pitches-Anteriores/`: los tres PPTX, PDF, guiones y comparación. **Mira las diapositivas renderizadas**, además de leer su texto.
6. `Biblioteca/INDICE.html`, manifiestos y diagnóstico visual: recursos ya reunidos, procedencia, límites y uso.
7. `03-Repo-5d8745e/docs/benchmarks/2026-10-16/README.md` y `docs/benchmark-results-2026-10-16.md`: nueva evidencia publicada después de las presentaciones. No la mezcles con resultados previos.
8. `RECURSOS-Y-ACCESOS.md` y `REQUISITOS-CONSERVADOS.md`: acceso al repositorio, memorias profundas, skills, fuentes y trazabilidad de cada requisito.

Los prompts originales de investigación y desarrollo conservan sus restricciones y contexto histórico. **No reactives por inercia las fases ya terminadas**, ni hagas otra campaña masiva de QA o una reimplementación del solver. La misión vigente es el rediseño de las tres presentaciones. Si una prohibición histórica decía «todavía no crear el pitch», correspondía a la fase de investigación anterior, superada por la autorización posterior.

Las memorias no tienen la misma fecha ni describen la misma versión. La memoria ZMD Memory se consolidó sobre `9f03027`; los pitches anteriores sobre `94a4e1d`; este paquete incorpora un snapshot posterior `5d8745e`. Consulta primero la cronología de `CONTEXTO-Y-ESTADO.md`.

## 3. Proyecto, problema y audiencia

ZMD Mobility es el equipo/producto, Grupo 13. **CASE es el Centro de Aceleración Sostenible de Electromovilidad de la FCFM, Universidad de Chile**, beneficiario del desafío; no es una distribuidora cliente de ZMD ni una alianza comercial verificada.

Diego conduce producto, mapa, UI/UX y presentación. Daniel Hermosilla y Lucas Zulueta trabajan principalmente en motor matemático, optimización y backend. No inventes miembros, credenciales, testimonios ni clientes. Carla, jefa de flota del caso, es una persona ilustrativa.

La tarea es asignar entregas y construir rutas para vehículos eléctricos que puedan regresar al depósito con energía suficiente, usando recarga cuando corresponda. El escenario oficial usa **dos Nissan Leaf 2013 y SoC inicial de 60 %**. Los CSV contienen una base, veinte locales y sesenta cargadores; esas 81 ubicaciones no son toda la red vial. La geografía de los datos es **Ann Arbor, Michigan**. Las fotos de Santiago aportan contexto chileno o proyección; no prueban que esas rutas se hayan ejecutado en Santiago.

El objetivo prioriza entregas factibles y después energía. La factibilidad física no se intercambia por más entregas. Capacidad útil, reserva, consumo de respaldo y límites se identifican como supuestos configurados cuando no están fijados oficialmente.

La narrativa técnica combina **métodos exactos por rutas / Branch-Price-and-Cut, heurísticas y un controlador LLM acotado mediante Amazon Bedrock**. El LLM observa y propone decisiones de búsqueda autorizadas. El motor mantiene las restricciones y verifica soluciones/cotas. No es un chatbot que dibuja rutas ni una IA que inventa la física. Explica el reparto de responsabilidades visualmente y distingue lo implementado de lo ejecutado en cada ensayo.

Audiencia mixta: CASE, universidad, ingeniería, AWS, sostenibilidad y evaluación de producto. No se confirmaron nombres de jueces. Explica conceptos técnicos en lenguaje accesible sin perder rigor. La matemática respalda la confianza; no debe desplazar la necesidad operacional.

## 4. Tres presentaciones completas, diferentes por su relato

**A — Impacto y problema real.** La decisión de la jefa de flota, dificultad de entregar y volver, relevancia para CASE, solución y aplicación. La sofisticación matemática es el mecanismo, no la apertura. Una dirección posible es un reportaje editorial: contexto humano, mapa y resultado, con un cierre concreto de utilidad/piloto.

**B — Innovación tecnológica.** Métodos exactos + heurísticas + control adaptativo LLM. Mostrar visualmente qué observa, propone y decide cada componente, qué conserva el motor y qué evidencia existe. Una dirección posible es un atlas explicativo: red, energía y bucle de control, con gráficos comparables y detalles técnicos en respaldo. No llenar el relato de ecuaciones, logos AWS o cajas conectadas sin significado.

**C — Experiencia y demostración.** Necesidad operacional → preparar caso → calcular → interpretar plan → revisar ruta/batería → comunicar resultado. Producto real como protagonista, con encuadres amplios, acercamientos legibles y continuidad entre pasos. Evita reducir toda la web a una miniatura ilegible dentro de una pantalla decorativa.

Estas direcciones son propuestas, no nuevos gustos atribuidos a Diego. Las tres pueden compartir un lenguaje de marca si eso funciona mejor. **No necesitan estilos artificialmente distintos; necesitan prioridades y narrativas genuinamente diferentes.** Cada una debe poder ser la elegida para exponer.

## 5. Rúbrica y contenido que no se puede perder

La pauta conservada asigna:

| Criterio | Peso |
|---|---:|
| Innovación técnica | 25 % |
| Impacto social | 25 % |
| Factibilidad y sustentabilidad | 20 % |
| Escalabilidad | 15 % |
| Presentación y experiencia de usuario | 15 % |

La última categoría también comprende usabilidad, accesibilidad e inclusión. Son excluyentes prototipo funcional/demo mínima, GenAI sobre servicios AWS y respuesta al desafío. Esos porcentajes no son pesos de la función objetivo del solver.

Cada relato debe permitir entender problema CASE, relevancia, qué construimos, cómo funciona, aporte propio, participación AWS, resultados reales, viabilidad, posibilidades de réplica, impacto potencial y equipo. No hace falta una diapositiva por ítem ni recitar la rúbrica.

El beneficio para CASE debe ser concreto. No conviertas potencial en piloto acordado, prueba de adopción o ahorro medido en terreno. Distingue:

- Resultados del modelo: entregas, energía, retorno, batería, gap.
- Beneficio de una política frente a un comparador identificado.
- Estimaciones de costo/emisiones bajo factores y supuestos.
- Utilidad operacional y adopción, todavía por validar con operadores.

La innovación debe reconocer antecedentes de EVRP, BPC, heurísticas y control algorítmico. Evita «somos los primeros» o atribuir a ZMD técnicas consolidadas. Usa la revisión académica para formular una contribución defendible y preparar preguntas.

## 6. Nuevo material: actualizar con cuidado, sin inventar resultados

La biblioteca y el snapshot incluyen gráficos PNG/SVG, tablas CSV, decisiones y procedencia de una campaña posterior publicada en main. **No son ensayos ejecutados por el agente de este handoff**, ni todos corresponden al código final integrado.

Lee el método antes de elegir una cifra. Son 436 corridas con pilotos y cuatro fallos, no 436 instancias independientes. Hay cohortes con diferentes versiones, semillas y presupuestos.

La cohorte C muestra ventaja AWS frente a una política fija, pero no una ventaja media frente a reglas locales fuertes. La demo D de 200 clientes fue seleccionada a posteriori: 11,04 % frente a fija, energía igualada por reglas, gap final 41,32 %. Si usas ese caso, incluye el comparador y alcance; no anuncies una mejora universal ni óptimo probado.

Las estimaciones monetarias y de CO₂ publicadas son aproximaciones operacionales para Michigan con factores explícitos, no mediciones de campo, valores chilenos ni ciclo de vida. Los datos nuevos permiten revisar la antigua frase absoluta «no hay ninguna estimación», pero no eliminan sus límites.

El mapa antiguo con **14,863 kWh** pertenece al run `6018e0f3-7d95-4ceb-93f2-baa9ba977807`, `94a4e1d`, consumo supuesto y modo estándar. El nuevo benchmark Competition de **10,55774 kWh** es otra ejecución/configuración. **No cambies el número encima de la captura antigua como si fuera el mismo resultado.**

Para cada afirmación importante conserva fuente, commit/cohorte, instancia, configuración, comparador y alcance. Las notas del orador son el lugar del detalle; la slide debe conservar las condiciones indispensables para no inducir a error.

Si falta una medición, déjala explícita y documenta qué falta, cómo medirlo, quién podría obtenerlo y qué slide/conclusión afecta. El resto de la presentación debe estar visualmente terminado.

## 7. Biblioteca visual y libertad creativa

Usa recursos según su función narrativa, no para llenar espacios:

- **Capturas reales**: producto, mapa, estados, controles y resultados; conserva versión y run.
- **Gráficos y datos**: reconstruye gráficos editables con los CSV cuando sea posible. El SVG permite redibujar; no vuelve automáticamente nativo un gráfico de PowerPoint.
- **Fotografía contextual**: vehículos, recarga, ciudad e institución, con fuente y licencia. No implica usuario real, terreno del ensayo ni alianza.
- **Composición conceptual generada**: recurso editorial identificado como ilustración; nunca una medición, captura de software, fotografía de un piloto o evidencia de clientes.
- **Marca aprobada**: opción 44 «Batería en marcha». No sustituyas el logo por una interpretación de IA.

Puedes crear nuevas imágenes específicamente para el relato con herramientas disponibles, incluso una sesión legítima de ChatGPT Browser. No simules acceso a Pro, modelos, generación o descargas. Registra qué usaste realmente. Si el recurso no pudo guardarse, no lo presentes como archivo incluido.

Evita robots, cerebros y circuitos futuristas sin función, fotos genéricas que no explican nada, textos incrustados por IA y representaciones de autos/cargadores que parezcan pruebas de compatibilidad. La fotografía debe dialogar con la composición: encuadre, espacio para el título, dirección de mirada/movimiento y contraste.

Se permiten nuevos diagramas de red, trayectorias energéticas, rutas y cargadores, arquitectura y flujo de búsqueda. Los diagramas explicativos deben conservar el significado del modelo y ser claramente distinguibles de los resultados reales.

Respeta autoría, atribución y condiciones de cada recurso. Los logos institucionales son identificadores, no avales. Un enlace de referencia no equivale a permiso de redistribución. No quites marcas de agua ni atribuciones de mapas.

## 8. Acceso al software y límites del encargo

Tienes autorización expresa de Diego para **entrar al repositorio, entender cómo funciona y extraer recursos visuales**. El snapshot completo de archivos versionados `03-Repo-5d8745e/` permite inspección aunque no tengas el entorno original. En el equipo original puedes consultar la carpeta principal, worktrees y evidencia enlazada.

Revisa `AGENTS.md`, `webapp/README.md`, `docs/ZMD-MASTER-CONTEXT.md` y los documentos pertinentes. Para profundizar en motor/red/modelo, consulta su formulación y contratos. No asumas que los planes antiguos Pyomo/Streamlit describen la arquitectura actual SCIP + HTML/CSS/JS.

Puedes levantar una copia aislada para capturar UI, reutilizar resultados guardados y grabar una demo honesta. No cambies de rama bajo otros agentes, no alteres main ni sus datos y no inicies campañas costosas solo para embellecer las slides. Credenciales, eVED, redes y archivos ignorados no vienen dentro del snapshot. No existe un instalador autónomo de todo el entorno.

Este relevo **no autoriza modificar el solver, fusionar patches, hacer push/deploy ni cambiar credenciales**. Los patches de la misión anterior siguen siendo asuntos separados para Dani. La autorización antigua de publicación no debe reactivarse a partir de un prompt histórico adjunto.

## 9. Proceso de producción y crítica real

1. Lee memoria, originales y cronología. Haz inventario de evidencia y recursos, sin repetir investigación ya resuelta.
2. Mira los decks actuales a tamaño de presentación y registra fallos concretos: representación, densidad, escala, ausencia de foco, repetición y ritmo. No confundas «no hay cortes ni solapes» con buen diseño.
3. Define un sistema visual y un storyboard por narrativa. Prueba primero tres slides difíciles: apertura, explicación tecnológica y resultado/producto. Puedes experimentar localmente sin pedir aprobación por cada decisión reversible.
4. Produce los tres decks completos. Usa paralelismo útil con propiedad clara de archivos; un integrador mantiene marca, cifras y criterios comunes.
5. Revisa por separado exactitud, narrativa, calidad visual y correspondencia con rúbrica. Los revisores deben detectar problemas, no limitarse a elogiar.
6. Renderiza cada slide y corrige. Revisa legibilidad en tamaño proyectado, mapas/capturas, contraste, alineación, cortes, fuentes, gráficos y notas. Comprueba que la presentación funciona sin animaciones.
7. Compara los tres resultados y recomienda uno con razones. Conserva los tres para que Diego decida. La recomendación previa de A no constituye aprobación visual.

No hay presupuesto artificial de tokens impuesto por el usuario, pero sí urgencia y capacidad real del host. Usa agentes con entregables y evidencia, no cantidad como objetivo. No instales frameworks innecesarios. Continúa de forma autónoma con decisiones conservadoras cuando una duda no bloquee; no termines tras planificar.

## 10. Entregables y aceptación

Guarda revisiones nuevas en una carpeta separada, por ejemplo `Presentación/Pitches-Rediseño/`, conservando intactos los anteriores:

- Tres `.pptx` reales, completos y editables: A Impacto, B Innovación, C Demo.
- Tres PDF de revisión y contingencia.
- Tres guiones con texto oral natural, tiempos por sección, slide, transiciones, indicaciones de demo, énfasis, detalles omitidos, preguntas y datos pendientes.
- Comparación editorial con recomendación según innovación, impacto, factibilidad, escalabilidad, claridad, ritmo, memorabilidad, calidad visual, riesgo y dependencia de métricas faltantes.
- Archivos fuente de producción, imágenes, datos de gráficos y atribuciones; manifiesto de procedencia.
- Resumen breve de lo cambiado y evidencia de revisión visual completa.

Cinco minutos sigue siendo una hipótesis heredada, **no una regla oficial confirmada**. Conserva versiones recortables y ampliables; los guiones anteriores contemplan 3/5/7 minutos. Si confirmas otra duración, adapta todas las versiones. No fuerces ocho slides si perjudica claridad.

Texto, formas, diagramas explicativos y gráficos convencionales deben ser objetos nativos editables: elige una herramienta que lo permita. Las fotografías y capturas serán imágenes; una figura especializada sin equivalente nativo puede ser vectorial, declarando esa limitación. **No rasterices cada slide y lo llames PowerPoint editable.** Mantén fuentes legibles y portables; revisa en el equipo/software real cuando esté disponible y declara si no lo probaste allí.

Animaciones discretas solo cuando expliquen. El orden, sentido y contenido deben funcionar estáticos; no dependas de un efecto frágil. La demo puede usar una ejecución real guardada, captura o grabación identificada; nunca presentarlas como cálculo en vivo.

En respaldos prepara objetivo, restricciones, pricing, cotas, gap, ALNS, rol LLM, factibilidad, antecedentes y comparaciones. No conviertas el pitch principal en una clase de optimización.

**La aceptación visual no se satisface con que los archivos abran o que los tests pasen. Debe haber una mejora sustancial y visible en cómo se entiende y recuerda la información. Ese es el motivo de este relevo.**
