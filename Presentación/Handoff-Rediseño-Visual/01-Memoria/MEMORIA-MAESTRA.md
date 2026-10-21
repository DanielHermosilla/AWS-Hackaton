# Memoria maestra · ZMD Mobility · Grupo 13

Consolidada el **16-10-2026**, America/Santiago. Esta es la entrada canónica para retomar investigación, auditoría y presentación. La versión de evaluación fue elegida expresamente por Diego durante esta misión: **`origin/main@9f030276d6c92502dafc66eccc2ea9150ce8116f`**. El remoto se verificó a las 03:13 UTC; esta memoria describe ese commit, no cualquier estado futuro llamado main.

Las fuentes están registradas en [FUENTES.md](FUENTES.md). Para preparar una intervención inmediata, leer primero [MEMORIA-ESENCIAL.md](MEMORIA-ESENCIAL.md); para tareas pendientes, [PENDIENTES.md](PENDIENTES.md).

## 1. Conclusión que debe sobrevivir al cambio de sesión

ZMD ofrece una decisión operativa revisable: asignar entregas a vehículos eléctricos y planificar retorno/recarga respetando el modelo de batería. Main integra un motor SCIP por rutas, preprocesamiento con recursos, heurísticas y un controlador LLM mediante AWS Bedrock. La interfaz consume sus resultados, sin construir otra versión de los KPIs. **Se comprobó la integración en un caso pequeño y se localizaron ensayos anteriores mayores; no se demostró una mejora causal del LLM.** [P08, P11–P12, M]

La defensa competitiva debe unir tres evidencias: un plan físicamente validado dentro de sus supuestos, una participación real de GenAI en AWS y una utilidad concreta para el problema de CASE. La complejidad matemática respalda la tecnología, pero no demuestra por sí sola impacto social, adopción o sustentabilidad. Esta última conclusión es **INFERENCIA ESTRATÉGICA**, apoyada en una rúbrica donde impacto, factibilidad y escalabilidad suman 60%. [O05]

La nueva pauta del 15-10 hace excluyentes **prototipo funcional/demo mínima, GenAI sobre servicios AWS y respuesta al desafío**. Ya no corresponde tratar la obligación GenAI como desconocida. La pauta no exige una ganancia porcentual por tuning ni prescribe Bedrock: Bedrock es la implementación elegida por el proyecto. [O05, P12]

## 2. Equipo, CASE y problema

**VERIFICADO EN EL PROYECTO:** el equipo se identifica como ZMD Mobility, Grupo 13. La memoria de trabajo atribuye producto/UI/UX a Diego Caballero y trabajo de optimización/backend a Daniel Hermosilla y Lucas Zulueta. La investigación no redefine responsabilidades ni omite integrantes por decisiones históricas de integración. [P05, O07]

**OFICIAL:** CASE es el Centro de Aceleración Sostenible de Electromovilidad de la FCFM, Universidad de Chile. Busca acelerar adopción mediante investigación, desarrollo e innovación, articulando academia y sectores público/privado. Su sitio agrupa trabajo en cuatro vectores: regional, residencial, industrial/comercial y transferencia tecnológica/vinculación. Su portafolio incluye carga óptima, flotas, desempeño, interoperabilidad e información para decisiones. No se interpreta un listado institucional como prueba de implementación de ZMD ni de alianza comercial. [O04, O08]

La presentación CASE conecta su investigación en autonomía y salud de baterías con una necesidad de planificación: qué entregar, con qué vehículo, por dónde y cuándo recargar. Carla es una jefa de flota **ilustrativa**, no una cliente entrevistada; CASE no es una distribuidora de paquetes. Los históricos de Ann Arbor tampoco acreditan un piloto logístico de ZMD. [O04]

| Necesidad | Qué aporta main | Qué sigue fuera de evidencia |
|---|---|---|
| Planificar con autonomía limitada | SoC inicial, capacidad/reserva configurables y seguimiento energético | Pronóstico calibrado de autonomía para una flota real, envejecimiento e incertidumbre |
| Coordinar reparto y carga | Asignación, rutas, compatibilidad y recarga parcial del modelo | Ocupación/colas reales, disponibilidad en vivo, tarifas y curvas reales de carga |
| Revisar una decisión de operación | Mapa/listas, estados, batería, cobertura, exportaciones | Validación de usabilidad con operadores CASE |
| Repetir sobre nueva demanda | CSV/JSON, configuración y pipeline compartido | Disponibilidad automática de una red vial correcta para cualquier geografía |
| Adoptar y mantener una herramienta | Prototipo local reproducible y contratos | Servicio desplegado, responsables, soporte, costos y piloto acordado |

Las rutas convencionales basadas solo en distancia o tiempo no responden por sí solas a batería limitada, saturación regenerativa, compatibilidad y carga. Eso explica el problema, **no prueba que los competidores o la literatura ignoren esos factores**: EVRP tiene antecedentes consolidados. [R01–R06]

El impacto defendible tiene niveles distintos: resultado del modelo —cobertura, retorno, energía—; utilidad operacional por medir —tiempo de preparar/revisar un plan y errores—; contribución potencial a adopción; impacto ambiental por estimar con referencia y factores. No se encontraron mediciones de usuarios, ahorro financiero, adopción o CO₂ atribuibles al equipo. No reutilizar las cifras ilustrativas del deck como métricas propias.

## 3. Enunciado, reglas y evaluación

**OFICIAL, desafío CASE:** dos Nissan Leaf 2013, SoC inicial 60%, salida y regreso al depósito, recarga permitida, metodología libre. Se priorizan entregas factibles; el enunciado menciona consumo energético y tiempo de cómputo como desempate sin publicar una fórmula completa. La instancia reservada debe resolverse sustituyendo entradas con el mismo código. La rúbrica del jurado no se convierte en pesos del objetivo matemático. [O04]

La descripción precisa y CSV actuales corresponden a 81 ubicaciones —1 base, 20 locales, 60 cargadores—, aunque otras diapositivas dicen “20 nodos”. Ubicaciones de servicio no equivalen a intersecciones y calles de una red vial. El caso reservado puede cambiar más que los locales: no depender de coordenadas o IDs concretos. [O04, P06]

**Aclaración del proyecto, no nueva fuente oficial publicada:** Diego indicó el 14-10 que se debe cumplir toda la demanda y que la reserva final debe ser no negativa. Se conserva la discrepancia con “maximizar entregas” del deck. Preparar la aceptación con cobertura completa; si el motor devuelve un plan parcial factible, informar ambos hechos sin llamarlo cumplimiento del concurso. Capacidad útil, reserva porcentual, jornada y tiempos de servicio no quedan fijados por ese enunciado. [P06]

La pauta oficial del 15-10 establece:

- Innovación técnica 25%: originalidad y uso creativo de GenAI/AWS.
- Impacto social 25%: beneficio real, medible y significativo para la población objetivo.
- Factibilidad y sustentabilidad 20%: implementar y mantener en el tiempo.
- Escalabilidad 15%: crecer más allá del piloto y replicar en otras instituciones.
- Presentación **y UX** 15%: claridad de pitch/demo e interfaz usable, accesible e inclusiva. [O05]

La preevaluación es por cuatro áreas, con **tres evaluadores independientes por área**. Avanza el primero y puede avanzar un segundo con puntaje destacado: el diagrama oficial indica **4–8 finalistas**. Cada criterio se puntúa de 0 a 10 con decimales. Hay **+0,5 sobre el promedio ponderado** para quienes optaron por desafío asignado por organización; la elegibilidad de Grupo 13 es desconocida. No se encontró la pauta detallada a la que el documento remite ni un umbral para el segundo puesto. [O05]

Para hoy viernes 16, Taurus mantiene cierre de desarrollo **10:15**, preevaluación **12:00**, pitch finalistas **15:00**, deliberación **16:00** y ceremonia **16:30**. El documento nuevo precisa **12:00–14:00** para preevaluación. UChile dice cierre “al mediodía” y tres rondas de pitch: no se infiere una extensión a partir de esa noticia. Adoptar 10:15 para preparación es una decisión conservadora pendiente de confirmar, no una resolución oficial de la contradicción. [O01–O05]

**DESCONOCIDOS:** nombres de preevaluadores/jurado final, duración de exposición/preguntas, canal y contenido de entrega, corte efectivo y condiciones de ejecución con instancia reservada. Los contactos y autoridades no se presentan como jueces. Las preguntas por perfil y su evidencia están en [EVALUACION-Y-ESTRATEGIA.md](EVALUACION-Y-ESTRATEGIA.md).

## 4. Versión y arquitectura reales

| Referencia | Papel |
|---|---|
| `origin/main@9f03027` | **Versión elegida.** Motor avanzado `ab67dc6`, preprocesador `b14b976`, web integrada y sus historias |
| `codex/webapp@a372d03` | Checkout físico de esta investigación. Importación anterior `6242035`; limita preparación y AWS en web. No es la evaluación seleccionada |
| `main` local `4750ac8` | Referencia local atrasada; no representa el main remoto elegido |
| `codex/features-implementation@bc4609e` | Rama posterior inspeccionada, no seleccionada; añade editor/históricos/resumen. Sus mediciones no se atribuyen a main |

Se trabajó sin cambiar ramas ni fusionar. Para ejecutar main se exportó exactamente ese commit a `.local/presentation-research-20261016/main-snapshot`; se reutilizaron dependencias existentes. El antiguo AGENTS de este checkout contiene decisiones reemplazadas en main. Leer `git show 9f03027:AGENTS.md` y sus documentos, no aplicar la exclusión histórica del preprocesador a la nueva referencia. [P08, P11–P12]

Flujo seleccionado:

```text
CSV + configuración + GraphML, o JSON nativo
  → preparación/validación de instancia y perfiles
  → pipeline compartido CLI/API
  → SCIP por rutas + heurísticas + política standard/adaptive
  → checker y expansión vial cuando corresponde
  → resultado nativo versionado
  → interfaz, mapa/listas y exportaciones
```

La web es HTML/CSS/JavaScript, con servidor local y mapa MapLibre; no es la propuesta histórica Streamlit. El motor principal es SCIP/PySCIPOpt `scip-routes` sin H; no describir el flujo vigente como una implementación principal Pyomo/HiGHS. Otros componentes heredados o LP auxiliares no cambian esa decisión. [P12, M]

API `3.0` y `ProblemInstance` son versiones diferentes. Main admite `1.0` y `1.1`; `resource_paths` requiere `1.1`, arcos identificables mediante `arc_id` y `battery_profile`. Una instancia vial exportada contiene entradas para reconstrucción con el GraphML del servidor, no necesariamente toda la red en un archivo autónomo. [P12; M/B6]

| Capacidad | Evidencia de main | Límite |
|---|---|---|
| Cargar CSV o JSON y configurar flota | UI/código, tests y acta previa; caso sintético fresco | No se repitió una importación vial completa en esta misión |
| Construir red y perfiles | Implementación `resource_graph`/`service_graph`; acta 20/40 | GraphML y cobertura requeridos; modo sintético no es una ruta vial |
| Optimizar y validar | Pipeline, tests y nueva ejecución pequeña | No prueba tiempos de una instancia reservada |
| Consultar mapa, entregas y batería | Inicio/Plan observados en navegador | Caso fresco sintético sin recargas; pruebas físicas de recarga se distinguen del recorrido visual |
| Ver fases, tiempos y participación LLM | Código y acta HTTP previa | No es una comparación experimental repetida en la UI |
| Exportar | Implementación/tests y acta histórica de reapertura | Verificar portabilidad de datos/red antes de entregar |
| Usar datos eVED | Calibración descriptiva global documentada en CLI/pipeline | No atribuir el estimador histórico por calle de otra rama ni llamarlo predictor futuro validado |
| Operación de producción | No acreditada | Sin autenticación ni servicio público desplegado |

El modo de datos de ejemplo está separado del resultado del motor. Las métricas oficiales se copian del resultado nativo; tiempos operacionales y CO₂ ausentes deben conservar `null`/motivo. No inferir duración del reparto a partir del tiempo del solver.

## 5. Qué hace la innovación y qué garantiza

La guía de tres páginas corresponde a main y se contrastó con la formulación completa de nueve páginas, código y documentos. [P07, P13, M]

**Preprocesamiento:** conserva perfiles físicos y alternativas relevantes. El consumo firmado agregado no basta con regeneración: importa cuándo llega cada descarga y cuándo se satura la batería. La representación `(L,E,U)` resume el dominio factible y la transformación `F(b)=min(b−E,U)` bajo sus hipótesis; la composición y dominancia tienen condiciones explícitas. Dijkstra solo procede en los casos compatibles con sus supuestos. La compresión preserva lo que se demuestra dentro de esos supuestos, no convierte cualquier camino fijado en equivalente a toda la red. [M, R04]

**BPC:** columnas representan rutas físicamente factibles. El maestro asigna rutas/servicios, primero maximiza entregas y luego fija ese cumplimiento para minimizar energía efectiva. El pricing busca columnas de costo reducido favorable usando duales y recursos; branching y cortes refuerzan la búsqueda. La cota de un pool limitado de rutas no es automáticamente una cota global. Un pricing interrumpido no demuestra ausencia de columnas útiles. La solución también puede certificarse con una relajación global válida independiente, cuando se cumplen sus hipótesis. [M, R02, R05]

**Heurísticas:** ALNS destruye/repara, la búsqueda memética combina población y mejora local, y sub-SCIP recombina rutas. Sirven para obtener incumbentes; sus resultados siguen necesitando validación y no certifican por sí solos optimalidad global. Un caso fácil puede terminar antes de recorrer todos esos mecanismos. [M, R06–R08]

**LLM:** `LLMHead` observa un resumen de búsqueda, propone cambios en un catálogo controlado y recibe validación. La consulta Bedrock ocurre en otro hilo; la aplicación de cambios corresponde al hilo del solver y rechaza propuestas inválidas/vencidas. Puede repartir esfuerzos internos de reparación, pricing, operadores y cortes; no debe confundirse con cambiar el presupuesto global, las restricciones, física, objetivos o criterios de certificado. No genera ni ejecuta código arbitrario. AWS fallido o respuesta tardía no autoriza afirmar que hubo control efectivo. El fallback conserva el incumbente si existe, y el estado real si no existe. [M/B10–B12]

**Certificación:** separar factibilidad, máximo de entregas probado y calidad de energía condicionada a ese cumplimiento. El objetivo de gap energético 0,5% exige cota global válida y guardas numéricas; no garantiza que toda corrida lo alcance. Alcanzar un gap positivo tolerado no es probar óptimo exacto. Una corrida con gap cero puede tener prueba exacta según sus campos/cotas: no inferir el certificado solo del nombre de terminación. Factibilidad se refiere al modelo energético, no a una garantía de consumo en la calle. [M]

**RESPALDADO ACADÉMICAMENTE:** BPC para EVRP, ALNS, búsqueda híbrida, configuración automática/dinámica y control mediante aprendizaje tienen antecedentes fuertes. También existen LLM + optimización y LLM + EVRP. La contribución defendible es una **integración concreta para CASE, con control de búsqueda acotado, perfiles físicos y evidencia verificable**, no inventar esos algoritmos ni ser el primero por combinar IA y rutas. [R01–R18]

La revisión académica deja 18 fichas prioritarias con autores, venue, DOI/URL, contribución, límites y profundidad de lectura. Es focalizada, no una revisión sistemática exhaustiva ni una reproducción de los experimentos. LLM4MIP aporta materiales MIT de diagnóstico/experimentación adaptados; no se atribuye al equipo su infraestructura ni sus resultados. [R16, P12]

## 6. Evidencia experimental y afirmaciones permitidas

**Ejecución nueva, pequeña, de esta misión:** 38 tests Python + 37 subpruebas y 105 tests JavaScript aprobados en el snapshot seleccionado. Recorrido real en navegador de entrada sintética estándar: `run_id=facf48da-5efd-4d41-945e-e38ec30fed68`, **2/2 entregas, 0,6021021686 kWh, validación favorable, cero llamadas LLM**. Inicio/Plan muestran el aviso de red no vial y un vehículo sin recorrido. No es el caso oficial ni una prueba AWS. [P11]

Comandos ejecutados, desde el snapshot exacto, reutilizando el intérprete de un entorno existente:

```bash
PYTHONPATH=src /Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/.venv/bin/python -m pytest -q tests/test_daniel_pipeline.py tests/test_native_output_parity.py tests/test_web_bridge.py
/Users/caballero/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node --test webapp/tests/*.test.mjs
```

**Resultados anteriores documentados en Git, no repetidos:** el acta de main informa 715 tests Python + 37 subcasos, 105 JavaScript y cuatro ensayos HTTP. Los JSON/logs originales de esos cuatro ensayos no se localizaron durante esta misión; atribuir las cifras al acta, no a una reproducción nueva. [P08]

Configuración del acta: dos vehículos; capacidad útil **supuesta** 24 kWh; reserva 2,4 kWh; SoC 0,6; coeficiente explícito 0,15677124732025158 kWh/km; 120 segundos máximos SCIP; un hilo; semilla 0; gap objetivo 0,005; sin jornada ni ventanas activas.

| Caso | Preparación compartida | Solver nativo | Petición `/solve` | Entregas | Energía |
|---|---:|---:|---:|---:|---:|
| 20 públicos, estándar | 11,9206 s | 0,0464 s | 1,7241 s | 20/20 | 10,55774084 kWh |
| 20 públicos, adaptativo | 11,9206 s | 0,1842 s | 1,4067 s | 20/20 | 10,55774084 kWh |
| 40 —20 públicos + 20 sintéticos—, estándar | 13,8721 s | 15,4966 s | 16,8659 s | 40/40 | 14,56660712 kWh |
| 40 —20 públicos + 20 sintéticos—, adaptativo | 13,8721 s | 14,9502 s | 16,2934 s | 40/40 | 14,56660712 kWh |

El acta registra máximo de entregas probado y `energy_gap_limit`, sin óptimo energético exacto: gap 0,227424% para 20 y 0,283813% para 40. En 20 la respuesta LLM llega después del cierre y no se aplica. En 40 se registra una llamada, respuesta a 6,6852 s y aplicación a 6,7914 s. **La energía es idéntica entre políticas.** El modelo/perfil figura como GPT-5.6 Luna low servido por Bedrock; es configuración documentada, no acceso renovado en esta misión.

No sumar latencia LLM a solver si están solapadas; `/solve` ya contiene etapas de resolución. Preparación se compartió y no incluye descarga inicial de OSM ni entrenamiento. Una corrida por combinación no permite atribuir diferencias temporales al LLM, comparar distribuciones o prometer aceleración general. El caso 40 tampoco es un segundo dataset puramente real.

Los resultados posteriores de `bc4609e`, con carga histórica por tramo, fueron inspeccionados como antecedentes y quedan **fuera de la evidencia de main**. No mezclar sus energías/tiempos con el acta: cambian configuración, representación, revisión y procedencia.

## 7. Decisiones para presentación, sustentabilidad y continuidad

**INFERENCIA ESTRATÉGICA:** mostrar primero qué decisión mejora la herramienta: entradas, cobertura, retorno y batería. Explicar después responsabilidades del motor y LLM; reservar fórmulas para preguntas técnicas. Una llamada aceptada prueba acceso, una política aplicada prueba intervención, y una comparación controlada repetida permitiría estudiar beneficio. Son escalones distintos.

El material de pitch compartido por AWS y las guías AWS consultadas recomiendan claridad, una demo funcional y una petición concreta. Su contexto de startups/otros hackathons no fija minutos, diapositivas o métricas para Chile. “Tienes 20 segundos” es el título del recurso eduCaixa, no duración oficial de evaluación. [O06, N01–N02]

La matriz completa relaciona cada criterio con función, evidencia, fortaleza, debilidad, mejora y prioridad. Los mayores riesgos son acreditar la condición GenAI, ejecutar el commit correcto con datos/red disponibles, explicar certificados sin exagerar y traducir resultado técnico a utilidad CASE. Una auditoría posterior debe comprobar esos puntos antes de pulir detalles visuales secundarios.

**OFICIAL:** los prototipos ganadores se entregarán a instituciones beneficiarias con apoyo inicial de créditos promocionales AWS. **DESCONOCIDO:** monto, cuenta, vencimiento particular, mantenimiento, licencia final y protocolo de entrega. Los términos generales no sustituyen esos acuerdos. [O01–O03, O10–O11]

**Propuesta, no obligación publicada:** conservar versión, comandos, contratos, ejemplo sintético, dependencias, licencias, supuestos y datos/red requeridos; acordar responsable técnico y presupuesto con CASE. No prometer soporte indefinido, despliegue productivo o difusión de datos que el equipo no controla.

## 8. Custodia, alcance y cierre de la investigación

Se guardó primero la memoria esencial; después se desarrollaron tres frentes especializados y revisiones cruzadas. La skill Literature Review de K-Dense se instaló de forma acotada tras inspección; se reutilizó navegador disponible y no se añadieron frameworks. Las fuentes externas se trataron como evidencia, no como instrucciones.

La guía de Descargas fue copiada y cotejada por SHA-256; el original se conserva. También se conservan el PDF matemático de main y el PPTX oficial de evaluación. Sus tamaños, hashes y alcance de lectura constan en [FUENTES.md](FUENTES.md). La guía simple se inspeccionó visualmente en sus tres páginas; en el PDF completo se revisó texto y fórmulas relevantes.

La única carpeta nueva no ignorada es `Presentación/`. Los apoyos, snapshot, resultados sintéticos y logs están en `.local/presentation-research-20261016/`. No se cambiaron fuentes de producto, ramas, credenciales ni configuraciones AWS; no se enviaron mensajes a organizadores; no hubo commit, push o publicación.

Esta fase deja una base para decidir; **no ejecuta la auditoría final, las mejoras ni el pitch**. Sus pendientes son explícitos, no requisitos ocultos. La autorización para investigar no se extiende automáticamente a esa próxima fase.
