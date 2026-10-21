# Matemática del motor para la diapositiva técnica

Fuente: snapshot `Handoff-Rediseño-Visual/03-Repo-5d8745e/` (commit `5d8745e`).
Abreviaturas de las rutas: `docs/…` y `src/ev_routing/…` dentro de ese snapshot;
`MEM` = `Handoff-Rediseño-Visual/01-Memoria/MODELO-MATEMATICO.md`.

Backend vigente: `scip-routes`, un maestro por rutas en PySCIPOpt **sin H** (sin límite de movimientos). El modelo posicional Pyomo (1)–(24) con H sigue disponible solo como referencia. `docs/dantzig-wolfe.md:3-5`, `docs/model.md:3-6`

---

## 1. Ecuaciones de Branch-and-Price, tal como están implementadas

**Conjuntos y símbolos**

- \(K\): vehículos; \(C\): clientes; \(\mathcal R_k\): recorridos físicamente factibles del vehículo \(k\), sin límite de longitud, incluida la ruta inactiva si cumple la reserva final. `docs/dantzig-wolfe.md:9-12`
- \(\lambda_{kr}\ge 0\): peso continuo de la ruta \(r\) en \(k\). Es una columna que añade el pricer. `src/ev_routing/route_solver.py:270-282`
- \(z_{ki}\in\{0,1\}\): el vehículo \(k\) entrega al cliente \(i\). `route_solver.py:465-467`
- \(a_{ir}\in\{0,1\}\): la ruta \(r\) entrega a \(i\). Pasar por un nodo no implica entregar. `docs/dantzig-wolfe.md:13`, `docs/model.md:98-99`
- \(c_r=b^{ini}+Q_r-b^{final}_r\): energía neta efectiva de la ruta, con \(Q_r\) igual a la carga acumulada. `docs/dantzig-wolfe.md:14`, `src/ev_routing/route_resources.py:267`

**(E1) Maestro, fase 1: máximo de entregas**

\[
\max \sum_{k\in K}\sum_{i\in C} z_{ki}
\quad\text{s.a.}\quad
\sum_{r\in\mathcal R_k}\lambda_{kr}=1\;\;\forall k,\qquad
\sum_{r\in\mathcal R_k}a_{ir}\lambda_{kr}=z_{ki}\;\;\forall k,i
\]

El código minimiza \(-\sum z\) (coeficiente `obj=-1`). La convexidad (`vehicle_k`) y el enlace (`link_k_i`) son filas modificables. `route_solver.py:465`, `route_solver.py:472-475`, `docs/dantzig-wolfe.md:16-22`

**(E2) Cobertura (servicio único)**

\[
\sum_{k\in K} z_{ki}\le 1\qquad\forall i\in C
\]

Es un empaquetamiento (\(\le 1\)), no una partición: un cliente puede quedar sin atender, y por eso la fase 1 maximiza entregas. `route_solver.py:468-469`, `docs/dantzig-wolfe.md:19`

**(E3) Maestro, fase 2: mínima energía con el cumplimiento fijado (lexicográfico)**

\[
\min \sum_{k\in K}\sum_{r\in\mathcal R_k} c_r\,\lambda_{kr}
\quad\text{s.a. (E1), (E2) y}\quad
\sum_{k,i} z_{ki}=D^{*}
\]

\(D^{*}\) es la cantidad de entregas que alcanzó la fase 1. Se fija la cantidad, no los clientes concretos. `route_solver.py:470-471`, `docs/dantzig-wolfe.md:22-23`, `MEM:145`

**(E4) Corte subset-row opcional, para ternas \(S\subseteq C\), \(|S|=3\)**

\[
\sum_{k,r}\left\lfloor \tfrac{1}{2}\textstyle\sum_{i\in S}a_{ir}\right\rfloor \lambda_{kr}\le 1
\]

Cada columna futura recibe su coeficiente. `docs/dantzig-wolfe.md:63-71`, `route_solver.py:477-480`, `src/ev_routing/route_callbacks.py:186` (separador dinámico `SubsetRows`)

**(E5) Pricing: costo reducido y camino con recursos de batería**

\[
\bar c_{kr}=\theta\,c_r-\sigma_k-\sum_{i\in C}\pi_{ki}\,a_{ir}-\sum_{S}\mu_S\left\lfloor \tfrac{1}{2}\textstyle\sum_{i\in S}a_{ir}\right\rfloor,
\qquad
\min_{r\in\mathcal R_k}\bar c_{kr}<0\;\Rightarrow\;\text{nueva columna}
\]

\[
\text{tramo }e:\;\; b'=\min\!\big(U_e,\;b-e\big),\quad b\ge L_e\ (\ge \underline b);\qquad
\text{cargador compatible: } b\leftarrow b+q,\;\; 0\le q\le B-b
\]

- \(\theta=1\) en la fase energética y \(\theta=0\) en la fase de entregas o en el pricing de Farkas. `route_solver.py:313-318`
- \(\sigma_k\): dual de convexidad. \(\pi_{ki}\): dual de enlace. \(\mu_S\): dual del corte. `route_solver.py:314-317`
- \(B\): capacidad. \(\underline b\): reserva. \(L_e\) y \(U_e\): batería mínima de salida y techo de llegada del perfil del tramo (por calle: \(L=\max(R,R+e)\), \(U=\min(B,B-e)\)). `docs/resource-paths.md:37-50`, `route_resources.py:288-310`
- La carga es continua: no se discretiza el SoC ni se obliga a llenar. `docs/dantzig-wolfe.md:40-43`, `route_resources.py:277-287`

Implementación: etiquetas por (nodo, conjunto atendido) con un poliedro \((b,t,Q)\). Dominancia: más batería, no más tiempo y no más \(Q\). `route_resources.py:76-79`, `route_resources.py:204-218`, `docs/dantzig-wolfe.md:38-49`

**Matiz sobre "elemental" (fidelidad):** el subproblema es elemental en **servicio**, porque cada cliente se entrega como máximo una vez gracias a la máscara del conjunto atendido. **No** es elemental en nodos: el recorrido puede repetir calles, intersecciones, cargadores y retornos intermedios al depósito. `docs/dantzig-wolfe.md:9-12`, `docs/model.md:98-102`, `route_resources.py:205`

**Branch:** SCIP ramifica sobre las asignaciones \(z_{ki}\), no sobre las rutas. \(\lambda\) puede ser continua porque, con \(z\) entero, toda combinación convexa usa columnas con el mismo subconjunto. `docs/dantzig-wolfe.md:25-29`, `route_callbacks.py:129` (`CustomerBranching`)

**Límite honesto:** el maestro **no es ideal globalmente**, porque el acoplamiento entre vehículos puede dejar soluciones fraccionarias. Un pricing interrumpido no produce una cota global. `docs/dantzig-wolfe.md:31-34`, `docs/dantzig-wolfe.md:51-61`

---

## 2. Restricciones más importantes

1. **Batería ≥ reserva en cada tramo** (y reserva final \(\max(\underline b,\ \text{final\_reserve\_soc}\cdot B)\) al volver). `route_resources.py:262-265`, `route_resources.py:291-296`
2. **Retorno al depósito:** una ruta solo se completa al llegar al depósito con reserva final; la ruta inactiva solo es válida si cumple esa reserva. `route_resources.py:263-275`, `docs/dantzig-wolfe.md:12`
3. **Recarga solo en cargadores compatibles**, de forma parcial y continua \(0\le q\le B-b\). La compatibilidad sale del tipo de conector y excluye los cargadores deshabilitados. El depósito no carga. `route_resources.py:191`, `src/ev_routing/contracts.py:264-276`, `docs/model.md:104-105`
4. **Cobertura:** cada cliente se atiende como máximo una vez entre todos los vehículos (E2).
5. **Flota:** exactamente una ruta por vehículo, posiblemente inactiva (convexidad en E1). Usar toda la flota no es obligatorio. `route_solver.py:472`, `docs/service-graph.md:44-47`

**Otras restricciones soportadas (verificadas en código o doc):**

- **Regeneración con saturación:** \(b'=\min(B,b-e)\). La energía que no cabe se pierde y no cuenta como ahorro. `docs/model.md:108-130`, `route_resources.py:299-310`
- **Ventanas horarias** por cliente, con espera (`use_customer_time_windows`, `customer_time_windows`). `contracts.py:107-108`, `route_resources.py:226-246`
- **Jornada máxima** (`max_route_seconds`). `contracts.py:96`, `route_resources.py:316-317`
- **Tiempo de servicio**, global o por cliente. `contracts.py:94-95`
- **Tiempo de carga** según potencia (global o por estación) y eficiencia. `contracts.py:100-103`, `src/ev_routing/operations.py:38-41`
- **Margen de consumo** sobre cada descarga (`energy_margin_fraction`). `contracts.py:105`, `docs/resource-paths.md:38-39`
- **Cargadores deshabilitados** (`disabled_charger_ids`). `contracts.py:106`
- **Conectores:** los tipos del vehículo frente a los `connector_types` del cargador definen la compatibilidad estática. `contracts.py:33`, `contracts.py:144`, `contracts.py:273-276`
- **H (límite de movimientos):** existe **solo** en la referencia posicional Pyomo. El backend vigente no tiene H. `docs/model.md:29-31`, `docs/dantzig-wolfe.md:3-4`, `docs/dantzig-wolfe.md:142-145`

**No implementado (no anunciar):** capacidad de paquetes o carga transportada, colas u ocupación simultánea de puertos o conectores (la compatibilidad no reserva el conector en el tiempo), curvas de carga no lineales, tráfico dependiente de la hora y consumo auxiliar durante la espera. `docs/model.md:137-140`, `docs/resource-paths.md:108-111`, `docs/heuristics.md:27-28`. `Operations` no tiene ningún campo de capacidad. `contracts.py:91-108`

---

## 3. Heurísticas por su nombre real

| Nombre en código/doc | Qué hace | Fuente |
|---|---|---|
| `regret_insertion` / `cheapest_insertion` | Construcción inicial por inserción con arrepentimiento o más barata, con varios arranques | `route_policy.py:29-30`, `route_hybrid.py:212-282` |
| Inserción por cierres próximos | Con ventanas, inserta primero los clientes que cierran antes, en todos los vehículos | `docs/llm-head-search.md:40-43`, `docs/solver-repair.md:45-46` |
| `FixedPathRepair` | Repara un orden fijo con un LP pequeño de recargas parciales y horarios | `src/ev_routing/route_schedule.py:22`, `docs/solver-repair.md:49-51`, `docs/solver-repair.md:61-75` |
| `SequenceOracle` | Fija el orden de entregas y elige caminos, cargadores y recargas en el multigrafo completo | `src/ev_routing/route_pricing.py:98`, `docs/solver-repair.md:52-54` |
| `completion_insertion` | Intenta completar el incumbente antes de destruirlo | `route_hybrid.py:389`, `docs/solver-repair.md:55` |
| **ALNS** (`HybridRoutes`) | Destrucción y reparación con selección adaptativa de operadores y aceptación diversificada | `route_policy.py:53-57`, `docs/llm-head-search.md:49-50` |
| Operadores de destrucción `random`, `related`, `worst`, `route` | Quitan clientes al azar, cercanos a un ancla, los de mayor desvío o una ruta entera | `src/ev_routing/route_hybrid.py:342-366` |
| Reparación `greedy` / `regret` | Reinserta los pendientes | `route_policy.py:57`, `route_hybrid.py:178` |
| Búsqueda local `two_opt`, `relocate`, `swap` | Vecindarios clásicos | `route_policy.py:35-37` |
| **Búsqueda memética eléctrica** (`memetic_enabled`, `population_size`) | Población factible, cruce de órdenes sin duplicados, reparación física, elitismo y diversidad de aristas | `route_hybrid.py:321-340`, `route_hybrid.py:406-417`, `docs/llm-head-search.md:51-53` |
| **Sub-SCIP** `RouteRecombination` | Sub-MIP sobre el pool de rutas (`optimizeNogil`), que propone el incumbente con `trySol`. Su cota se descarta | `route_callbacks.py:232-291`, `docs/llm-head-search.md:54-55` |
| `rebuild_strategy`: `nearest`, `deadline`, `energy_blocks`, `window_blocks` | Reconstrucción completa: por cercanía, por plazos o por grupos de un árbol de expansión mínima de energía | `route_policy.py:66-67`, `src/ev_routing/route_portfolio.py:42-66`, `docs/benchmark-presentation.md:48-53` |
| `window_waves` | Asigna zonas a vehículos, coloca primero las ventanas estrechas y luego los clientes flexibles (hasta 16 posiciones prometedoras por cliente) | `src/ev_routing/route_wave_schedule.py:11-29`, `docs/benchmark-presentation.md:66-70`, `docs/overnight-benchmark-method.md:37-41` |
| `electric_local` | Sobre un incumbente factible: invierte segmentos dirigidos, recoloca clientes e intercambia colas entre vehículos, sin perder entregas | `src/ev_routing/route_electric_local.py:9`, `docs/benchmark-presentation.md:55-58` |
| `heuristic_then_exact` + `ReducedCostOracle` | Primero columnas heurísticas guiadas por duales y luego pricing exacto con cotas de completación | `route_policy.py:46`, `route_pricing.py:168`, `route_pricing.py:211-245`, `docs/llm-head-search.md:58-72` |
| Cortes `subset_row_triples` | Ternas subset-row con coeficientes para columnas futuras | `route_policy.py:18`, `route_callbacks.py:186` |
| Árbol: `tree_branching` (`resource`, `fractional`, `llm_priority`, `native`) y `node_selection` | Ramificación sobre clientes y selección de nodos | `route_policy.py:70-71`, `route_callbacks.py:129`, `route_callbacks.py:162` |
| `tour_relaxation` (cota) + reducción certificada DFJ | Relajación de tour para la cota inferior; si existe un tour que cabe en la batería inicial, resuelve DFJ con cortes de subtours | `route_policy.py:43`, `route_solver.py:163-218`, `docs/dantzig-wolfe.md:74-93` |

El LLM (Bedrock) solo elige y ajusta esta política (`RoutePolicy`). No toca la física, los objetivos ni los certificados. `docs/dantzig-wolfe.md:105-109`, `docs/llm-head-search.md:81-83`

**No implementado:** pricing bidireccional y ng-routes. `docs/llm-head-search.md:81`

---

## 4. Preprocesamiento: de la red vial al grafo de servicios

**Cifras reales (instancia de competición):** 106.746 nodos y 211.725 arcos viales pasan a **81 servicios** (1 depósito, 20 clientes y 60 cargadores) y **6.006 conexiones**. Los **474** pares ordenados sin camino no se conectan (81·80 = 6.480 = 6.006 + 474). `docs/service-graph.md:13-17`, `docs/service-graph.md:88-90`

- Tiempos: 44,00 s con NetworkX frente a **1,35 s** con SciPy; las 6.006 energías coinciden exactamente. `docs/service-graph.md:91-94`
- Escenario base actual: Dijkstra 1,282 s, selección automática 1,310 s y caché 0,715 s. `docs/resource-paths.md:206-216`
- Plantilla posicional con H=200: habría generado 127.610.712 binarias. `docs/service-graph.md:16-17`

**Escenario temporal supuesto** (8 h, ventanas [0, 28.800], 30 km/h): quedan 607 nodos (81 servicios + 526 intersecciones retenidas) y **6.333 conexiones**. Se eliminan 106.139 intersecciones en 4,374 s. No se resolvió el ruteo temporal completo. `docs/resource-paths.md:223-230`

**No documentado:** el número total de caminos viales "antes" de la reducción, porque no se enumeran, y el número de conexiones dominadas descartadas en la red real. El contador `dominated_connections` existe en el código, pero su valor no aparece en la doc. `src/ev_routing/resource_graph.py:260`

**Cómo se elige el preprocesador** (`resource_graph.prepare_service_graph`): `docs/resource-paths.md:16-28`

1. **Energías ≥ 0, sin jornada ni ventanas:** Dijkstra dirigido sobre CSR, con un camino de mínima energía por par. Ese camino domina para el objetivo actual. Es el caso de la instancia real. `docs/resource-paths.md:18-22`, `docs/service-graph.md:22-28`
2. **Regeneración o jornada/ventanas:** elimina intersecciones con perfiles exactos de batería y tiempo, y conserva **todas las alternativas no dominadas** (frente de Pareto) entre los mismos extremos. `docs/resource-paths.md:23-25`
3. **Intersección costosa o presupuesto agotado:** se conserva y el pricing la explora. No se trunca a k caminos. `docs/resource-paths.md:26-28`

**Perfil de un camino** \(P\): \(F_P(b)=\min(b-E_P,\,U_P)\) con dominio \(b\in[L_P,B]\). El consumo efectivo es \(b-F_P(b)\), no \(E_P\). Composición:

\[
E_{PQ}=E_P+E_Q,\quad L_{PQ}=\max(L_P,\,L_Q+E_P),\quad U_{PQ}=\min(U_P-E_Q,\,U_Q)
\]

La composición es inviable si \(U_P<L_Q\) o \(L_{PQ}>B\). `docs/resource-paths.md:41-62`, `resource_graph.py:35-54`

**Criterio exacto de dominancia estricta** (mismos extremos \(u\to v\)). \(P\) domina a \(Q\) si: `docs/resource-paths.md:75-85`, `resource_graph.py:57-69`, `resource_graph.py:109-113`

- **Dominio:** \(L_P\le L_Q\), es decir, admite salir con igual o menos batería.
- **Energía o batería de llegada:** \(F_P(b)\ge F_Q(b)\) para **todo** \(b\in[L_Q,B]\). Basta comparar en \(b=L_Q\) y \(b=B\), porque la diferencia es monótona.
- **Tiempo:** \(t_P\le t_Q\), solo si hay jornada (`max_route_seconds`). Si no hay plazo, el tiempo no cuenta.
- La comparación se hace **sin tolerancia**. Un ciclo que no mejora "quedarse quieto" se elimina; un ciclo que recupera batería se conserva. `docs/resource-paths.md:81-85`, `resource_graph.py:117-119`

**La distancia NO es criterio de dominancia.** Se informa, pero no se usa como peso ni en el objetivo. `docs/service-graph.md:36`, `docs/resource-paths.md:108-111`

**Eliminación:** las intersecciones se procesan por prioridad \(\text{entradas}\times\text{salidas}\), y en cada una se componen todas sus entradas con todas sus salidas. El depósito, los clientes y los cargadores nunca se eliminan. `docs/resource-paths.md:70-73`

**Garantía:** detenerse en cualquier punto **conserva el óptimo vial sin H** para el escenario configurado (`road_optimum_preserved`). No conserva cada recorrido, porque se descartan los dominados, y no significa que SCIP haya probado optimalidad. `docs/resource-paths.md:101-106`, `MEM:128`

En el pricing se aplica la misma idea a las etiquetas: con el mismo nodo y el mismo conjunto atendido, una etiqueta domina si tiene **más batería, no más tiempo y no más carga acumulada \(Q\)**. \(Q\) es necesario porque \(c_r=b^{ini}+Q-b^{final}\). `route_resources.py:76-79`, `docs/dantzig-wolfe.md:45-48`, `MEM:108`
