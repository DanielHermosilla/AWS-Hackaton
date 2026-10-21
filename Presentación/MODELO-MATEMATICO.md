# Modelo matemático y motor de main · ZMD Mobility

Fecha: 16 de octubre de 2026. Defensa técnica de `main@9f03027`. Inspección preliminar, sin cambios de producto ni nuevas llamadas AWS. Las fuentes B son las vigentes; A explica el historial y C no está seleccionada para evaluación.

## 1. Versión seleccionada y conclusión principal

**El usuario precisó que se evalúa “el que está ahora mismo en main”. La referencia principal de este informe es B: `origin/main@9f030276d6c92502dafc66eccc2ea9150ce8116f`.** El integrador comprobó ese SHA mediante `git ls-remote origin refs/heads/main` durante esta conversación. La rama local llamada `main` está atrasada en `4750ac8`; el nombre local no debe sustituir a la referencia remota confirmada. La auditoría no cambió ramas ni hizo merges.

**Main sí integra lo descrito por la guía:** preprocesamiento vial con perfiles y alternativas, maestro SCIP sin H, pricing por coste reducido con recursos continuos, ALNS, población memética, sub-SCIP de recombinación, callbacks de árbol/cortes y `LLMHead` asíncrono mediante Bedrock. Tiene parada energética al 0,5 % cuando existe cota global válida y mantiene la validación física independiente. La inspección confirma implementación; los documentos de main reportan ejecuciones reales y límites. Todavía no permiten afirmar una mejora causal de tiempo o energía gracias al LLM. [B2–B14]

La descripción principal defendible es: **“planificador eléctrico con heurísticas para encontrar buenas rutas y búsqueda matemática para medir su calidad; la IA puede ajustar la estrategia sin cambiar física, objetivos ni certificados”**. Las garantías quedan condicionadas al escenario y red, a una cota válida, a la cardinalidad de entregas fijada y a la evidencia de la corrida concreta. Una función implementada puede no ejecutarse si el caso termina antes por una reducción o relajación suficiente. [B5, B10, B12–B14]

El mapa de revisiones evita atribuir evidencia cruzada:

| Código | Revisión y papel en la memoria |
|---|---|
| **B, principal** | `origin/main@9f030276d6c92502dafc66eccc2ea9150ce8116f`. Versión elegida expresamente. Guía de tres páginas, PDF matemático de nueve páginas, motor `ab67dc6`, preparador `b14b976` y web A fusionados con historia. |
| A, histórica | Checkout físico de esta auditoría: `codex/webapp@a372d03efc270b0ac23769e5d4334c2d3f4144ff`, importación acotada de Daniel `6242035`. Web estándar, sin AWS, sin preprocesador general, gap 0. Se conserva como contraste y no representa la evaluación seleccionada. |
| C, posterior no seleccionada | `codex/features-implementation@bc4609ea68c259ad5591aa9ab04bc915fc2da655`, worktree `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton`. Desciende de B y está 53 commits por delante de A. Añade producto/históricos; hereda el núcleo matemático de B. No se recomienda fusionarla ni se atribuyen sus resultados a B. |

La guía fue creada para B (`Creator: ReportLab; verificado contra main 9f03027`). El encabezado AGENTS de B reemplaza expresamente la exclusión antigua del preparador y la política web sin AWS. Esa discrepancia histórica está resuelta por la versión seleccionada: **no es un bloqueo pendiente ni una solicitud nueva de autorización**. [B1, B2, B15, B16]

## 2. Fuentes y convenciones de evidencia

La raíz de todas las rutas relativas siguientes es `/Users/caballero/Documents/AWS-Hackaton`. Los rangos indican líneas verificadas con `nl -ba`. Las fuentes `B` se leen sin cambiar de rama con `git show 9f030276d6c92502dafc66eccc2ea9150ce8116f:ruta`; **no existen necesariamente como archivos en el checkout actual**.

| ID | Fuente y localización |
|---|---|
| A1 | `AGENTS.md`, encabezado vigente, líneas 3–22; `src/ev_routing/AGENTS.md`, líneas 1–15. |
| A2 | `docs/solver-source.json:2–16`: origen, exclusiones y adaptaciones. |
| A3 | `docs/model.md:3–38`: alcance importado, ecuaciones (25)–(29), ausencia de H y exclusión de expansión. |
| A4 | `docs/integration-beta.md:83–145`: entradas, supuestos, certificados, política estándar y fixtures. |
| A5 | `backend/service.py:158–219`; `backend/daniel_adapter.py:291–309`: contrato 1.0, rechazo de representación excluida, configuración efectiva y `standard`. |
| A6 | `modelamiento.tex:294–370`; `modelamiento.pdf`, páginas 6–7: maestro, pricing, cotas, reducción a tour y LLM previo. |
| A7 | `src/ev_routing/route_solver.py:209–423`: pricer, maestro, cortes, recuperación de rutas y cotas. |
| A8 | `src/ev_routing/route_resources.py:24–111, 162–302`: poliedros, dominancia, servicio, recarga, saturación y completitud. |
| A9 | `src/ev_routing/route_solver.py:59–206, 426–556`: reducción certificada, fases y resultados. |
| A10 | `src/ev_routing/route_heuristics.py:16–141`: inserción sin recargas y pricing heurístico acotado. |
| A11 | `src/ev_routing/route_policy.py:17–35, 90–190`; `src/ev_routing/scip_tuning.py:23–82, 103–117`: política previa, validación y aplicación. |
| A12 | `src/ev_routing/validation.py:15–161, 164–228`; `src/ev_routing/pipeline.py:21–108`: reproducción física, estado y JSON. |
| A13 | `src/ev_routing/contracts.py:44–57, 122–212, 248–275`: arcos, escenario, límites de representación y gaps. |
| A14 | `modelamiento.tex:82–120, 122–230, 254–291`: formulación de referencia, operaciones y exclusiones físicas. |
| A15 | `tests/test_daniel_pipeline.py:14–40`; `tests/test_validation.py:85–271`; `tests/test_model.py:412–701`: pruebas presentes, no ejecución nueva acreditada aquí. |
| A16 | `docs/llm4mip-adaptation.md:9–52`: materiales adaptados y diferencia de alcance local. |
| B1 | `/Users/caballero/Downloads/sistema-rutas-guia-simple.pdf`, páginas 1–3; metadata: `Creator: ReportLab; verificado contra main 9f03027`, creado 15-10-2026 22:35:29 -03. |
| B2 | `9f03027:docs/webapp-integration.md:3–7, 48–67, 89–125`; commit de Daniel “Merge webapp with resource preprocessing and GPT-guided SCIP”, fecha Git 15-10-2026 21:51:27 -03; padres `2cf5895` y `a372d03`. |
| B3 | `9f03027:docs/resource-paths.md`, secciones “Perfil de una conexión”, “Eliminación y dominancia”, “Presupuestos, caché y auditoría”, “Comprobaciones y medidas locales”. |
| B4 | `9f03027:src/ev_routing/resource_graph.py:23–68, 109–132, 160–211, 280–344`: dependencia de `service_graph`, composición, dominancia, retención y selección del preparador. |
| B5 | `9f03027:modelamiento.tex:453–521`: perfiles y composición (30)–(31), supuestos y alcance. |
| B6 | `9f03027:src/ev_routing/contracts.py:44–71, 161–205, 289, 324`: `BatteryProfile`, `arc_id`, schema 1.1 y objetivo de gap. |
| B7 | `9f03027:src/ev_routing/route_pricing.py:37–99, 99–161`: red indexada, reparación por secuencia y pricing por coste reducido. |
| B8 | `9f03027:src/ev_routing/route_hybrid.py:63–107, 234–329`: reparación, población, ALNS y cruce. |
| B9 | `9f03027:src/ev_routing/route_callbacks.py:129–229, 232–294, 297–313`: branching, nodos, separador y sub-SCIP. |
| B10 | `9f03027:src/ev_routing/route_solver.py:116–144, 446–584, 588–620, 683–789`: gap, maestro restringido, cotas, controlador y ejecución. |
| B11 | `9f03027:src/ev_routing/route_policy.py:17–72, 75–140`; `9f03027:src/ev_routing/llm_head.py:92–378`: acciones y controlador. |
| B12 | `9f03027:docs/llm-head-search.md:38–71, 100–151, 153–245`: implementación, límites, pruebas declaradas y mediciones históricas. |
| B13 | `9f03027:modelamiento.tex:362–450`: relajación energética, orquestación y cotas del pricing. |
| B14 | `9f03027:docs/main-integration-validation.md:44–87, 109–121`: acta de pruebas y cuatro corridas HTTP. |
| B15 | `9f03027:docs/main-integration-validation.md:10–23`: relata el cambio de alcance e integración en esa revisión. |
| B16 | `9f03027:AGENTS.md:3–17`; `9f03027:docs/solver-source.json:2–12`: integración vigente y procedencia completa, sin módulos excluidos. |
| C1 | `bc4609e:docs/implementation/ZMD-FULL-INTEGRATION.md:3–5, 60–108`; `bc4609e:README.md:3–17, 24–48`: integración posterior, pruebas declaradas y límites. |
| C2 | `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/.local/full-integration-2026-10-16/real-csv-report.json:1–57`; logs hermanos `final-python.log:21`, `final-node.log:147–152`: evidencia local efectivamente leída, sin volver a ejecutar. |
| C3 | `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/.local/historical-energy-2026-10-16/real-history-report.json:208–255, 412–438, 478–557`: calibración/alcance, supuesto de orden, resultado y fases de una corrida histórica posterior. |

Definiciones de las columnas de la matriz:

- **Documentado**: una fuente explica o declara la capacidad.
- **Implementado**: hay código invocable y conexiones observables en esa revisión.
- **Comprobado**: esta auditoría inspeccionó la correspondencia, o identifica expresamente pruebas históricas declaradas. No significa demostración formal del programa.
- **Medido**: existe una cifra experimental localizada; se distingue medición histórica declarada de medición reproducida.
- **Pendiente**: evidencia que falta para sostener una afirmación más amplia.

## 3. Matriz de realidad técnica

**B es la versión evaluada.** En la columna de implementación, “solo B” significa “presente en B y ausente en A”; C hereda esas capacidades pero queda fuera del alcance seleccionado. El contraste con A explica la discrepancia de los documentos locales y no reduce lo que main tiene implementado.

| Capacidad | Documentado | Implementado | Comprobado en esta auditoría | Medido | Pendiente / límite |
|---|---|---|---|---|---|
| Maximizar entregas y después minimizar energía efectiva | A6, A14 | Ambas revisiones | Maestro y dos fases inspeccionados, A7/A9 | Fixtures esperadas 2/14/9 y 1/2/0 en A15; sin nueva ejecución propia | No confundir cierre de energía con máximo de entregas probado. |
| Motor sin H | A3, A6 | `scip-routes` en ambas | `movement_limit_used=None`, oracle sin límite de pasos; A8/A9 | No benchmark nuevo | La enumeración puede crecer mucho; ausencia de H no implica tiempo acotado ni polinomial. |
| Batería, reserva, recarga parcial continua y regeneración saturada | A6/A8 | Ambas | Poliedros y ramas afines, reproducción independiente A12 | Pruebas sintéticas presentes; no ejecutadas aquí | Factibilidad del modelo, no predicción infalible del consumo real. |
| Separación tránsito / entrega y revisitas | A6/A14 | Ambas | `_service` produce variante sin servicio y con servicio; máscara impide duplicación; A8 | Casos existentes A15 | No forzar entrega al atravesar un cliente. |
| Preprocesamiento Dijkstra | B1/B3 | B4, **no importado en A** | Lectura de selección bajo hipótesis; B4 | B3 declara tiempos locales de preparación | Main ya lo incorpora; no se modifica el checkout histórico A. |
| Perfiles `(L,E,U)`, alternativas y retención de intersecciones | B1/B3/B5 | **Solo B** | Fórmulas y funciones inspeccionadas; B4 | B3 declara 14.820 estados contrastados y redes pequeñas | Pruebas físicas históricas declaradas; main usa contrato 1.1, A usaba 1.0. |
| Maestro por rutas + branching de asignaciones | A6/B1 | Ambas | `z` binarias y `lambda` continuas, A7 | Sin medidas propias de árbol | El maestro completo no es globalmente ideal; puede requerir branching. |
| Pricing exacto con poliedros continuos | A6/B12 | Ambas, algoritmos de búsqueda distintos | A: enumeración física reutilizable; B: consultas específicas por dual y podas conservadoras | B12 declara callbacks y etiquetas podadas en 40 clientes | “Exacto” exige terminar el oráculo; timeout no es certificado de ausencia de columnas. |
| Cortes subset-row de ternas | A6/B12 | A: predefinidos; B: separación dinámica opcional | A7 agrega coeficientes a cada columna; B9 implementa `Sepa` | Contadores en resultados; no ejecutados aquí | No decir que A tiene separador dinámico. |
| Reducción certificada a tour dirigido | A6 | Ambas | Hipótesis comprobadas antes de modelo de grados + DFJ, A9 | Casos simples pueden resolver por esta vía | No demuestra ejecución del maestro general ni rendimiento en recarga/ventanas. |
| ALNS y población memética | B1/B12/B13 | **Solo B**, B8 | Destrucción, reparación, selección adaptativa y cruce presentes | B12/B14: registros históricos de ejecución | No están en A; ninguna ventaja causal frente a estándar demostrada. |
| Sub-SCIP de recombinación de rutas | B1/B12 | **Solo B**, B9 | Pool finito, propuestas a `trySol`, sin transferir cota | B12 declara cuatro sub-MIP en una corrida | Su cota no certifica la familia completa de rutas. |
| Política LLM previa | A6/A11 | Núcleo A y B | A permite una llamada antes de ambas fases; A5 desactiva web | No AWS ejecutado por esta auditoría | Capacidad del núcleo no equivale a LLM utilizado por la web A. |
| `LLMHead` asíncrono y callbacks | B1/B12 | **Solo B**, B10/B11 | JSON, hilo remoto, recogida local, vencimientos y campos activos inspeccionados | B12/B14 declaran llamadas reales, cambios y fallos | No se repitieron AWS ni logs de cuenta; no atribuir mejora por mera aplicación. |
| Parada energética al 0,5 % | B1/B2 | **Solo B** con `energy_relative_gap=.005` | Fórmula y guardas B10; A5 fuerza gap 0 | B14 declara cuatro corridas `energy_gap_limit` | Un gap positivo tolerado no prueba óptimo exacto; puede ser condicionado a entregas sin probar. Leer también cotas y `proven_optimal`. |
| Validación de calles tras expansión | B3/B12 | **Solo B** para caminos comprimidos | A no expande: `road_validation=None`; B conserva PathArchive | B14 declara validación vial | A valida los arcos recibidos; eso basta solo si representan correctamente los tramos. |
| Mejora por IA | Objetivo de experimentación, A16/B12 | Instrumentación y políticas | Existe mecanismo de aplicación en B | Energía igual en control/adaptativo, B12/B14 | A/B repetidos con misma revisión, instancia, semilla, presupuesto y latencias. |
| Escalabilidad operacional | A4/B3/B12 | Parametrización, presupuestos, caché B | Sin hardcode de 20 clientes en maestro | B: 40 clientes y red de 106.746 nodos documentados | No garantía de latencia constante; escenarios difíciles aún pueden agotar presupuesto. |

## 4. Física que hay que explicar correctamente

La energía nominal de una calle puede ser positiva (descarga) o negativa (regeneración potencial). Con batería de salida \(\bar b\), el modelo utiliza \(b'=\min(B,\bar b-e)\), exige reserva en cada transición y contabiliza consumo efectivo \(\bar b-b'\). La porción regenerativa que excede la capacidad se pierde. No se suman energías firmadas como sustituto de la evolución física. [A13, A14, A8:123–150, A12:121–143]

Ejemplo de la guía, revisado visualmente: \(B=10\), reserva \(1\), salida \(6\). Las calles \([-6,+4]\) producen \(6\to10\to6\); \([+4,-6]\), \(6\to2\to8\). Las dos suman \(-2\), pero consumos efectivos y llegada difieren por saturación. Asimismo \([+6,-5]\) no es factible saliendo con \(6\): antes de regenerar la batería caería a \(0\), bajo reserva. El saldo final por sí solo no acredita factibilidad. [B1 p.1; B3 “Perfil de una conexión”; A12:121–128]

### 4.1 Base física del pricing, común a ambas revisiones

Una etiqueta conserva nodo, clientes atendidos y un poliedro de puntos \((b,t,Q)\): batería, tiempo y carga acumulada. Cada punto lleva un testigo de las recargas que permite reconstruir la ruta. La recarga añade la envolvente entre no cargar y llenar, representando cantidades parciales continuas. Antes de propagar una recuperación que satura se separan las regiones `b <= B+e` y `b >= B+e`; antes de aplicar espera de ventana se separan llegada temprana y tardía. Así las transformaciones de cada región son afines. [A8:24–68, 201–229, 256–296]

La dominancia compara etiquetas del **mismo nodo y mismo conjunto servido**. Un estado domina si permite al menos la misma batería, no más tiempo y no más carga acumulada. \(Q\) es necesario porque la energía neta de una ruta es \(b^{ini}+Q-b^{final}\): comparar solo batería/tiempo podría perder la ruta de menor energía. El código comprueba dominancia de poliedros mediante vértices, combinaciones convexas y LP HiGHS con testigo revalidado; si la comprobación falla conserva etiquetas. Esta llamada a HiGHS es auxiliar para dominancia, no un reemplazo del solver SCIP del maestro. [A8:70–111, 185–199, 244–255]

La precisión de la descripción es **“sin discretización del SoC y sin límite artificial de movimientos o etiquetas”**. No es “todas las rutas se enumeran rápidamente”: la cola puede ser costosa y solo queda completa cuando se agota. La geometría y las comprobaciones usan punto flotante y tolerancias numéricas; no se ha realizado una verificación formal del programa. [A8:231–302; A6:329–346; A12:15–37]

### 4.2 Preprocesamiento de main y de la guía

Para un camino \(P\) sin actividades interiores, el perfil \(F_P(b)=\min(b-E_P,U_P)\), \(b\in[L_P,B]\), conserva la batería mínima de salida, la suma firmada antes de saturación y el techo de llegada. El consumo objetivo es \(b-F_P(b)\), **no \(E_P\)**. En la fuente matemática B, con sumas prefijas \(S_j\), \(M=\max_jS_j\), \(m=\min_jS_j\), se define \(L_P=R+M,\ E_P=S_n,\ U_P=B-E_P+m\), verificando además que ninguna caída de prefijos exceda \(B-R\). [B1 p.1; B5:463–473]

La composición exacta sin actividad en la unión es:

\[
E_{PQ}=E_P+E_Q,\qquad
L_{PQ}=\max(L_P,L_Q+E_P),\qquad
U_{PQ}=\min(U_P-E_Q,U_Q).
\]

Es inviable si \(U_P<L_Q\) o \(L_{PQ}>B\). B aplica el margen energético a cada descarga antes de construir los perfiles; no lo aplica dos veces después. [B4:35–54; B5:474–484]

Entre caminos con iguales extremos, \(P\) domina a \(Q\) si contiene su dominio factible, llega con batería no menor para todo ese dominio y, cuando importa el tiempo, no tarda más. Para esta familia de funciones basta comparar batería de llegada en los extremos del dominio. Eliminar una intersección combina todas sus entradas con todas sus salidas; depósito, clientes y cargadores se conservan. Los ciclos regenerativos útiles permanecen. Si hay demasiadas combinaciones, vence el presupuesto o aparece ambigüedad de redondeo, se retiene la intersección; detener compresión no trunca la búsqueda vial futura. [B4:57–68, 109–132, 160–211; B5:486–506]

La garantía declarada de esta reducción es **preservar el óptimo bajo el modelo y escenario**, no preservar literalmente cada recorrido: se descartan recorridos dominados. Depende de tiempos constantes, espera sin consumo, carga parcial y actividades solo en servicios; no cubre tráfico dependiente de hora, consumo por carga transportada, objetivos de distancia ni consumo auxiliar al esperar. `road_optimum_preserved=True` describe la suficiencia de la representación; no dice que el solver haya cerrado el gap. [B3 “Eliminación y dominancia”; B5:494–521]

Dijkstra basta en B para energías no negativas sin jornada/ventanas, porque el camino de mínima energía domina respecto de factibilidad de batería y objetivo energético en ese caso. Al activar regeneración o recursos temporales se necesitan perfiles y alternativas. El código B depende de `service_graph.py` y usa schema 1.1 con `arc_id` para paralelos; A exige schema 1.0, no acepta paralelos sin subdividir y no tiene los campos de perfiles. **Main ya integró el contrato ampliado; no se requiere importar el preparador a A para evaluar B.** [B4:23–29, 280–344; B6; A13:147–175; A5:158–182; B16]

## 5. Maestro, pricing, branching, cortes y garantías

### 5.1 Qué optimiza el maestro

Para vehículo \(k\), cliente \(i\) y ruta físicamente factible \(r\), \(a_{ir}=1\) si la ruta atiende al cliente y \(c_r=b^{ini}+Q_r-b_r^{final}\). El maestro impone:

\[
\sum_r\lambda_{kr}=1,\qquad
\sum_r a_{ir}\lambda_{kr}=z_{ki},\qquad
\sum_k z_{ki}\le1,\qquad
z_{ki}\in\{0,1\},\quad\lambda_{kr}\ge0.
\]

La primera fase maximiza \(\sum_{ki}z_{ki}\); la segunda fija su cardinalidad alcanzada \(D\) y minimiza \(\sum_{kr}c_r\lambda_{kr}\). Se fija **la cantidad de entregas**, no necesariamente los mismos clientes o las mismas rutas. [A6:302–316; A7:337–347]

SCIP ramifica sobre las asignaciones binarias de clientes. Cuando \(z_k\) es entero, una combinación convexa de vectores binarios de servicio solo mezcla el mismo subconjunto; elegir la ruta de menor energía de ese subconjunto recupera una ruta entera sin empeorar el objetivo. Esto justifica \(\lambda\) continuas y evita ramificar en rutas todavía desconocidas. No prueba idealidad global del LP: el acoplamiento entre vehículos puede seguir siendo fraccionario. [A6:312–324; A7:379–390]

### 5.2 Por qué se generan rutas durante la búsqueda

El maestro restringido solo conoce algunas rutas. En fase energética, el coste reducido incluye energía, dual de convexidad del vehículo, duales de las entregas atendidas y duales de cortes. La guía omite expresamente el último término para enseñar:

\[
\bar c_r=c_r-\sum_i\pi_i a_{ir}-\sigma.
\]

Una columna mejorante puede reducir el LP. En A el pricer evalúa rutas conocidas y amplía oráculos físicos reutilizables entre duales y fases; utiliza la energía más baja conocida por subconjunto. En B `ReducedCostOracle` genera una consulta propia para cada dual y usa cotas optimistas para podar, sin reutilizar podas ligadas a duales anteriores. [B1 p.2; A7:252–311; A8:244–255; B7:99–161; B13:423–443]

**Matiz para el discurso:** el algoritmo no necesita encontrar el mínimo coste reducido en cada ronda; puede devolver pronto una columna mejorante y volver a resolver. Lo que sí necesita para certificar el LP completo es demostrar que no queda ninguna columna mejorante, mediante pricing completo o una cota válida equivalente. En A el comentario y control de la ronda devuelven pronto columnas; la ausencia de columna heurística conduce a la búsqueda exacta. [A7:280–311]

SCIP dispone aquí tanto de callback de coste reducido como de Farkas para recuperar factibilidad de LP cuando faltan columnas. La física sigue en el oráculo y las restricciones de asignación/cortes siguen en el maestro. [A7:252–259, 325–329]

### 5.3 Cortes y árbol

Para una terna \(S\) de clientes, el corte
\[
\sum_{kr}\left\lfloor\frac{\sum_{i\in S}a_{ir}}2\right\rfloor\lambda_{kr}\le1
\]
es compatible con servicio único. Toda columna futura debe recibir su coeficiente y el pricing su término dual. A crea las primeras ternas hasta `max_subset_rows` antes de resolver; B tiene un separador `SubsetRows` que busca ternas violadas y agrega restricciones modificables. A ya contiene branch-and-price reforzado con cortes; sería exagerado describirlo como toda la infraestructura dinámica de B. [A6:318–327; A7:245–248, 271, 349–352; B9:186–229]

Los parámetros nativos de presolve/separación genérica se bloquean en el maestro de columnas futuras, y las tolerancias, semillas, hilos, recursos globales y criterios de certificación quedan fuera del espacio del LLM. El adaptador permite opciones de búsqueda presentes en la instalación y valida tipos y dominios mediante SCIP. En la reducción a un tour finito puede admitir más ajustes. [A11; `src/ev_routing/route_solver.py:30–42`; B12:91–98]

### 5.4 Cotas y parada

Un incumbente factible da una cota superior para minimizar energía. El LP de un **conjunto restringido de rutas**, sin pricing completo, no es por sí solo una cota inferior global del maestro de todas las rutas. A invalida la cota nativa cuando se interrumpe o falla su pricer y conserva cotas analíticas: entregas \(\le |C|\); energía \(\ge0\) si no hay regeneración; en general energía \(\ge |K|(b^{ini}-B)\), porque \(Q\ge0\) y batería final \(\le B\). La interrupción puede seguir dejando una solución factible. [A6:342–346; A7:370–405]

B es más explícito al aceptar una cota nativa: exige que no sea un pool restringido, que no haya pricing incompleto y que la última consulta exacta quede completa. Un sub-SCIP sobre rutas ya conocidas únicamente busca incumbentes; descarta su cota como certificado del problema entero. [B10:515–546; B9:232–294]

En B, la cota optimista de continuación de una etiqueta usa \(b^{ini}+\min(Q-b)+d(v,0)\) sin regeneración; en general usa \(b^{ini}+\min Q-B\). Resta una sobreestimación de premios duales pendientes y acota los coeficientes subset-row según el signo del dual; añade un margen conservador de cálculo. Son cotas del pricing, no estimaciones físicas para sustituir la ruta. [B7:120–159; B13:423–443]

**El 0,5 % pertenece a B.** Requiere solución energética \(U\), cota inferior global válida \(L\) y
\[
g=\frac{|U-L|}{\max(|U|,10^{-10})}\le0.005.
\]
El código rechaza valores no finitos o una cota mayor al incumbente fuera de tolerancia. `energy_gap_limit` identifica una condición de cierre distinta de timeout, pero ese nombre por sí solo no prueba ni descarta óptimo exacto: con un gap positivo tolerado no hay prueba exacta; con cotas coincidentes puede haberla y deben leerse los campos de fase y `proven_optimal`. Si las entregas no probaron máximo, el certificado energético sigue condicionado a su cardinalidad fijada. A tiene un `relative_gap` general, por defecto 0, y la API web lo fija en 0; no tiene el campo separado `energy_relative_gap`. [B1 p.3; B10:116–144, 779–789; B2:120–125; A13:248–275; A5:205–218]

La optimalidad lexicográfica de A exige que ambas fases tengan `proven_optimal=True`. El checker decide factibilidad por separado y el pipeline reemplaza el estado global por `invalid_solution` si falla. El certificado siempre se refiere al grafo y modelo energético recibidos, no a calles omitidas, cierres actuales ni consumo real incierto. [A9:532–543; A12:55–85; A3:22–27]

### 5.5 Un buen caso simple puede no ejecutar branch-and-price

A tiene una reducción certificada a un solo tour. Exige energías no negativas, métrica dirigida, ausencia de intersecciones, jornada/ventanas y reserva final adicional, más un testigo que sirva a todos y consuma como máximo \(b^{ini}-R\). Al concatenar rutas y atajar bajo esas hipótesis, existe un óptimo de flota representable por un tour sin recargar. Resuelve entonces grados y cortes DFJ, dejando el resto de la flota inactiva válida. Conserva el óptimo, no cada recorrido posible. [A9:59–206; A6:348–359]

B añade otra vía: una relajación de tour que elimina batería, recarga, tiempos y reparto entre vehículos puede aportar una cota inferior con servicio completo y energías no negativas. Solo una ruta reparada y validada puede actuar como incumbente. Si testigo y cota cierran la energía o su tolerancia, puede terminar antes de necesitar el maestro general. **Una corrida muy rápida de este tipo no prueba rapidez del pricing difícil ni de todos los callbacks.** El propio documento B reconoce que el caso temporal auditado de 20 clientes se resolvió así. [B13:362–381; B12:168–177]

## 6. Heurísticas y LLM: función real y límites

En A la heurística propia integrada es `InsertionRoutes`: inserción más barata o por arrepentimiento, varios arranques y construcción guiada por duales. Solo actúa en el caso no negativo, sin restricciones temporales y sin recargas; el pricing continuo conserva los casos generales. Los presets de heurísticas nativas de SCIP no equivalen a una implementación propia ALNS/memética. [A10:16–32, 55–141; A9:426–495]

En B, `HybridRoutes` destruye grupos aleatorios, relacionados, de mayor desvío o de una ruta y repara órdenes de entrega por greedy/regret. Usa selección adaptativa de operadores, aceptación diversificada, población, cruce de órdenes sin duplicar clientes y diversidad de aristas. `SequenceOracle` fija el orden de servicio pero elige caminos y recargas sobre el multigrafo; un timeout de reparación no se memoriza como infactibilidad. Los candidatos pasan validación independiente. [B8:63–107, 234–329; B7:70–99]

El sub-SCIP de B combina rutas del pool con binarias, unicidad de clientes, una ruta por vehículo y cardinalidad fijada en la fase energética. Propone la solución al maestro mediante `trySol(completely=True)` y registra aceptación; no cambia el problema ni aporta una cota global. [B9:232–294]

En A, `choose_route_policy` devuelve inmediatamente la política estándar si no se pide `adaptive`. En modo adaptativo del núcleo hace una llamada estratégica previa compartida por ambas fases y valida JSON/SCIP. La web actual pasa explícitamente `standard`; por ello presentar “el LLM decide cómo buscar durante esta demo” sería falso para ese checkout. Sí hay un adaptador Bedrock importado y un punto de integración futuro, pero no uso efectivo en el flujo web A. [A11:90–165; A5:291–309; A16:49–52]

En B, `LLMHead` recibe estructura, recursos, progreso, rutas, duales y acciones permitidas. Puede enviar un extracto declarado del grafo y texto MPS si existe y cabe. El MPS describe el **maestro restringido actual**, no todas las rutas futuras ni la física del pricing. El modelo propone JSON; las decisiones se validan y aplican en el hilo del solver. Otro hilo gestiona la inferencia, con llamadas/tokens/bytes/timeout y presupuesto acotados. Se mantiene la última política válida; las respuestas vencidas no se aplican y las etapas terminadas no se retocan. [B11; B12:100–151]

El cambio a `optimizeNogil()` en B tiene una razón documentada: evitar que la llamada nativa retenga el GIL y retrase recoger una respuesta remota. El hilo AWS no manipula objetos SCIP. La consulta puede seguir costando aunque haya vencido localmente; vencer una decisión no demuestra cancelación remota. [B10:506–510; B12:108–134]

La frase pedagógica correcta es **“el LLM propone cómo dedicar la búsqueda; el motor conserva física, objetivos, verificación y certificados”**. Una política recibida no demuestra que sus campos se aplicaran, que ejecutaran una etapa ni que mejoraran el resultado. Hay que mostrar evento, revisión observada, cambios efectivos y resultado comparado. [B1 p.3; B11:75–140; B2:89–110; B12:120–124]

## 7. Evidencia experimental: qué se puede reutilizar

Esta auditoría **no reprodujo** benchmarks, resultados grandes ni AWS. Se inspeccionaron documentos y código de las tres revisiones. Los artefactos `artifacts/llm-head/`, `artifacts/resource-graph/` y `artifacts/merge-validation/` que sustentan las cifras B no se localizaron en los lugares inspeccionados. La documentación Git es evidencia de lo reportado, no sustituto de los JSON originales ni de una repetición. En C sí se localizaron y leyeron JSON/logs de corridas posteriores; se separan abajo y no certifican automáticamente B.

| Evidencia localizada | Qué declara | Lectura defendible |
|---|---|---|
| A4:140–145 y A15:14–40 | Fixtures con 2 entregas, 14 kWh efectivos, 9 kWh recargados; regeneración con 1 entrega, 2 kWh, 0 recarga. El test exige óptimo lexicográfico y cero llamadas LLM. | Cuentas sintéticas y prueba ejecutable presentes. No afirmar que este subagente las ejecutó. |
| B3, “Comprobaciones y medidas locales” | 607 pruebas históricas; 14.820 estados físicos, doce redes pequeñas y ciclos/perfiles/ventanas; preparación general de red 106.746 → 607 nodos y 6.333 conexiones. | Evidencia histórica declarada del preparador B; no de esta rama ni de velocidad general. |
| B3, comparación de preparación | En la red base, medianas Dijkstra 1,282 s; selección nueva 1,310 s; caché 0,715 s. En el caso mínimo sintético la preparación nueva empeora el total. | No ocultar que comprimir añade coste y no siempre acelera. |
| B12:165–184 | 40 clientes: 14,56660712 kWh, cota 14,52526525, gap 0,2838 %, pricing incompleto; caso temporal 20: 10,55774084 kWh, cierre por relajación. | Separar factibilidad, cota válida independiente y completitud del pricing. |
| B12:230–244 | Dos respuestas reales históricas, una cambia algoritmo, 31.382 tokens; misma energía y gap sin cerrar respecto al estándar. | Prueba de integración y trazabilidad; no beneficio demostrado. |
| B14:64–87 | Cuatro corridas HTTP, 20 y 40 clientes, estándar/adaptativa; mismo consumo en ambos modos; 0,5 % alcanzado con cota; 40 clientes recibió GPT a los 6,6852 s y aplicó a los 6,7914 s. | Una corrida por combinación; no A/B estadístico. En 20 clientes terminó antes del LLM: fallback y cero decisiones. |

Los tiempos B de solver, petición HTTP, preparación e inferencia son intervalos distintos. La inferencia se solapa con búsqueda; la preparación puede reutilizarse. No sumar indiscriminadamente ni comparar un tiempo nativo de un caso con total de otro. Los valores de batería de 24 kWh, reserva 2,4 kWh, velocidad 30 km/h, jornada de ocho horas o potencia 3 kW en esos ensayos son supuestos de escenario, no reglas ni mediciones oficiales. [B12:168–174, 239; B14:58–75; A4:100–119]

### 7.1 Evidencia posterior C: localizada, útil como antecedente, no seleccionada

`git merge-base --is-ancestor origin/main codex/features-implementation` terminó correctamente. La comparación de árboles no muestra diferencias en `route_solver.py`, `route_resources.py`, `route_pricing.py`, `route_hybrid.py`, `route_callbacks.py`, `route_policy.py`, `llm_head.py`, `resource_graph.py`, `modelamiento.pdf`, `modelamiento.tex` ni `docs/main-integration-validation.md`. Sí hay nuevos módulos `historical_energy.py`, `llm/history.py`, cambios del cliente Bedrock y paso opcional de `policy_provider` por pipeline/solve. Por eso la frase del acta C “sin cambios a src respecto de main” describe su ola de integración y no todo el HEAD posterior C.

Los JSON C efectivamente leídos confirman:

| Fuente | Resultado observado en archivo | Límite |
|---|---|---|
| C2 `real-csv-report.json` | 20 clientes y 60 cargadores; 20 entregas; 10,77518080233746 kWh; comprobador vial favorable; energía `energy_gap_limit`, cota 10,750675421592572 y gap 0,2274243114 %. 8 hilos, semilla 17, presupuesto 10 s. Preparación 73,9039 s y petición 4,2772 s. | Corrida histórica C, coeficiente 0,16 supuesto. No A/B ni prueba exacta de energía. |
| C2 logs finales | `716 passed, 10 skipped, 37 subtests passed in 25.80s`; 146 JavaScript, cero fallos. | Logs históricos leídos; no ejecutados por este subagente ni prueba del último estado de B. |
| C3 `real-history-report.json` | 20 entregas, 11,533798824454612 kWh; comprobador vial favorable; energía cerrada con cota 11,533798785615657, diferencia 3,88e-8, por `validated_route_and_relaxation_bound`. `llm=0` y análisis IA `not_requested`. | No demuestra ejecución difícil de BPC ni uso AWS en esa corrida. Cambió el modelo energético: no comparar sus kWh como ahorro frente a C2. |

La calibración posterior C identifica cobertura de 2,528 % de arcos y 3,577 % de distancia; el holdout declara MAE 0,13587 kWh **solo sobre porciones localizadas y con soporte**, no sobre rutas completas. También declara que en intervalos de signos mixtos se supone descarga antes de recuperación y que eso **no reconstruye el orden real ni garantiza una envolvente conservadora con saturación**. Es una limitación relevante de esa extensión, no del álgebra de perfiles: un preparador exacto conserva la física que se le entrega, no convierte una hipótesis de estimación en un hecho observado. Esta funcionalidad y evidencia C quedan fuera de main seleccionado. [C3:208–255, 412–438]

## 8. Contradicciones y cómo resolverlas en la memoria

| Tensión | Resolución editorial y técnica |
|---|---|
| AGENTS histórico habla de Pyomo, H, HiGHS/Streamlit y `master`; hay encabezados distintos por revisión. | Para evaluación aplicar main B, cuyo encabezado integra preprocesamiento y Bedrock. Pyomo posicional es referencia disponible, no motor predeterminado. [B16] |
| Guía cita sección 8 y fórmulas de perfiles; PDF local A tiene siete páginas y termina en sección 7.3, ecuación 29. | Citar dos revisiones de formulación. Sección 8, ecuaciones 30–31 y nueve páginas corresponden a B. No añadirles fecha/origen de A. |
| Guía describe BPC con LLM; integración A dice “sin AWS”. | Ambas son coherentes en su revisión. La selección expresa de main B resuelve el alcance de evaluación; no concluir que el producto elegido carece de AWS. |
| Guía habla de alternativas paralelas con perfiles; A acepta solo arcos elementales 1.0. | Main B ya integra contrato 1.1 y expansión. Mantener A como referencia histórica, sin mezclar snapshots. |
| B depende de `service_graph.py`, excluido en A por decisión expresa anterior. | Main B documenta el reemplazo de esa exclusión. No es una integración pendiente para esta memoria. |
| “Cortes” puede sugerir separador adaptativo completo. | A: ternas precreadas y coeficientes futuros; B: callback separador dinámico. |
| “Exacto” puede sugerir prueba de optimalidad en toda corrida. | La formulación/oráculo pueden ser exactos, pero el resultado conserva estados, cotas y completitud. Timeout deja incertidumbre. |
| “0,5 %” puede sonar a error en batería o demanda. | Es brecha de energía frente a una cota global, con entregas fijadas. No tolerancia física y no regla oficial. |
| “Dos vehículos” puede interpretarse como ambos obligados a entregar. | Ambos necesitan ruta válida; uno puede permanecer inactivo si las reservas lo permiten. No forzar uso para que la demo parezca equilibrada. |
| “Red preservada” puede sonar a cobertura vial real verificada. | Preservar óptimo de una representación no prueba cobertura, accesos, cierres ni consumos reales. |
| “LLM aplicado” puede sonar a mejora medida. | Pedir cambios efectivos y A/B; los resultados B publicados conservan la misma energía. |

## 9. Lenguaje recomendado para explicar la matemática

Para la versión elegida B, main `9f03027`:

> Primero resumimos calles sin borrar lo que cambia la factibilidad eléctrica. Después buscamos rutas útiles y las incorporamos al modelo. Las heurísticas encuentran candidatos; las cotas miden cuánto falta. El LLM puede ajustar la estrategia de búsqueda dentro de acciones permitidas, mientras el motor conserva las reglas y comprueba las rutas.

Para añadir el resultado operacional:

> Maximizamos entregas con retorno y batería suficiente. Después reducimos energía manteniendo ese nivel de servicio. El resultado separa factibilidad, cumplimiento probado y brecha energética; llegar al 0,5 % no se presenta como óptimo exacto.

La primera cita describe componentes implementados, no afirma que todos se ejecutaron en cada corrida ni que la IA ya mostró ventaja de rendimiento. La revisión A solo necesita mencionarse si se explica el origen histórico de la web.

No usar sin evidencia adicional:

- “La IA garantiza la ruta óptima”, “la IA calcula la batería” o “el LLM certifica el gap”.
- “0,5 % de error” sin nombrar la energía, la cota y la cardinalidad fijada.
- “Branch-price-and-cut completo demostrado en la red temporal” basándose solo en el caso resuelto por relajación.
- “Más rápido gracias al LLM”, “menor energía gracias al LLM” o porcentajes de ahorro deducidos de una sola corrida.
- “La web main carece de AWS” por haber inspeccionado solamente `a372d03`; tampoco mostrar una corrida estándar como si hubiera aplicado decisiones LLM.
- “Al preservar el óptimo vial, ya probamos óptimo” o “sin H significa instantáneo”.

## 10. Trabajo realizado, integridad y pendientes concretos

Se verificaron rama, HEAD y estado Git inicial; se leyeron AGENTS y fuentes pertinentes; se extrajeron los PDF y se inspeccionaron visualmente las tres páginas completas de la guía, las páginas 6–7 del modelo histórico A y las páginas 7–9 del modelo principal B. Se consultaron refs locales y el worktree C sin `fetch`, sin cambiar de rama, sin tocar código y sin usar AWS. El integrador aportó además la comprobación remota fresca de main.

Huellas SHA-256 verificadas:

| Archivo | SHA-256 |
|---|---|
| Guía original `/Users/caballero/Downloads/sistema-rutas-guia-simple.pdf` | `9b9fc11f9d4e2ab433afdbbe9e706689696b3b429a13ec3f468856a6895125c0` |
| `modelamiento.pdf` de A | `b6624a75af7b2fe102bce4ee7b954332183efc3008118436ff161105ecb8b5aa` |
| `modelamiento.tex` de A | `98c0153a67b02f207e6d07f60e53d2af027aeab05bd7e5b6343da60fca744be7` |
| `9f03027:modelamiento.pdf`, nueve páginas | `2c4f0981cf3a3c55d6baa72f8b7ba621bfd4f79e6fe972f2027ab63a7417e692` |

**Verificación fresca de esta investigación:** sobre un snapshot exportado del main seleccionado B `9f03027`, **38 pruebas Python, 37 subtests y 105 pruebas JavaScript aprobadas**, sin llamadas AWS. Son pruebas actuales y acotadas, no repetición del benchmark ni suite completa histórica de 715 pruebas. Comandos y logs: `../.local/presentation-research-20261016/main-python-tests.txt`, `main-node-tests.txt` y `main-ui-synthetic-run.json`. El recorrido de navegador obtuvo 2/2 entregas, 0,6021021686 kWh y validación favorable con cero llamadas LLM.

Pendientes que cambian las afirmaciones:

1. **Revisión de demo:** resuelto por el usuario: main B `9f03027`. Registrar esa referencia y ejecutar desde ella, no desde el `main` local atrasado ni desde C. Responsable: integración/presentación.
2. **Evidencia original B:** recuperar JSON/manifiestos de las corridas documentadas si se desean mostrar esas cifras; mantenerlas como históricas hasta entonces. Responsable: motor/integración.
3. **Aceptación AWS del flujo elegido:** main documenta llamadas reales; para una afirmación reproducida hoy se necesitan los logs originales o una nueva corrida autorizada con política válida y campos efectivos. No se requiere volver a implementar AWS ni fusionar C. Responsable: AWS/motor.
4. **Beneficio del LLM:** experimento pareado repetido y controlado; los documentos actuales demuestran mecanismo, no ventaja. Responsable: experimentación.
5. **Escenario difícil:** validar y medir una instancia que realmente ejercite carga/revisitas/ventanas y pricing/árbol, separándola de casos cerrados por tour/relajación. Responsable: motor/validación.
6. **Impacto operacional:** referencias de tiempo, energía y emisiones comparables. La matemática actual no convierte energía neta en ahorro monetario o CO₂ sin entradas adicionales. Responsable: datos/negocio.

Comando de reproducción de cualquier fuente B sin modificar el checkout:

```sh
git show 9f030276d6c92502dafc66eccc2ea9150ce8116f:docs/llm-head-search.md
git show 9f030276d6c92502dafc66eccc2ea9150ce8116f:src/ev_routing/resource_graph.py
```

Esta auditoría es un insumo para la memoria estratégica. No modifica contratos, formulación, parámetros, solver ni decisión de integración.
