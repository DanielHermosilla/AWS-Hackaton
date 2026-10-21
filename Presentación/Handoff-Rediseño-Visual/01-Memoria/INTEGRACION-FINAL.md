# Integración final · frente B

Campaña cerrada el **16-10-2026**. Se completaron los cinco recorridos con casos acotados, navegador Chromium, HTTP y SCIP reales. **La variante completa con histórico eVED no terminó su preparación en 15 minutos; AWS devolvió credenciales vencidas.** No se declara integración perfecta ni aceptación AWS válida en este equipo.

Evidencia privada: [B](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B). Demo y comandos: [DEMO-Y-CONTINGENCIA.md](DEMO-Y-CONTINGENCIA.md). El paquete pequeño [demo-local.zip](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/demo-local.zip) separa reproducción y cálculo vivo.

## Versión, aislamiento y fuentes

Base verificada limpia: `94a4e1d9fbaab94756b731661a30afb588a03061`, posterior a `bc4609e` y a la reparación del solver. La memoria anterior referida a `9f03027` y las cifras documentales de Daniel corresponden a otras revisiones y no se presentaron como mediciones nuevas.

Worktree `/Users/caballero/.codex/worktrees/5dcc/AWS-Hackaton`, rama `codex/final-integration-20261016`. El único cambio de producto es **`be228a4a8c7df9e698f9f458255fc7f06fa6aee8`**, metadata de capacidades HTTP y documentación. No cambia frontend, solver, formulación, tolerancias, estimador ni validador. No hubo merge, push, despliegue ni alteración de main. Requiere revisión de Dani antes de integrar.

Se leyeron AGENTS, README web, modelo PDF completo, contratos actuales, `solver-repair.md`, `historical-web-validation.md`, `benchmark-evidence.md` y memoria esencial. Dos revisores independientes auditaron contratos, LLM, parche y resultado real. Informes en `B/reviews/`.

Servidor principal de ensayo: puerto 4352, un hilo SCIP. Harness externo limita recursos y redirige lectura de originales a `data/raw`; no altera decisiones físicas. Los dobles LLM usaron 4354 secuencialmente, luego ese puerto sirvió el ensayo AWS real. Reproducción explícita: 4355. Los servidores de A y demás sesiones no se detuvieron.

## Cinco recorridos ejecutados

| Recorrido | Ejecución y resultado | Evidencia principal |
|---|---|---|
| **1. CSV → configuración → solver → mapa → métricas** | Competition original, 20 clientes/60 cargadores/2 vehículos, calles de Ann Arbor. 20/20, ambos activos, validación vial favorable, mapa y baterías revisados. GET conserva el resultado. Primer intento frío agotó espera de 240 s; reintento cacheado pasó. | `results/road-browser-audit.json`, `road-competition-execution.json`, `road-competition-get.json`; `screenshots/road-competition-map.png`, `road-home.png` |
| **2. Caso complejo** | JSON sintético: 8 clientes, 8 cargadores, dos vehículos activos, tiempos/ventanas y recargas. Carga real desde UI, estándar, 5 s, 8/8, cinco recargas, 46,744611 kWh. Energía no óptima. Se inspeccionan listas y baterías porque no hay coordenadas; no se inventa mapa. | `results/repeat-complex-execution.json`, `repeat-complex-get.json`; `screenshots/repeat-complex-home.png`, `repeat-complex-plan.png` |
| **3. Error y recuperación** | Segundo cálculo durante preparación recibe HTTP **409**, texto accionable y botón habilitado. Tras terminar el ensayo pesado mediante reinicio explícito de nuestro servidor, **la misma página** reintenta y obtiene HTTP 200, 2/2, validación favorable. | `results/error-busy.json`, `error-recovery-browser-audit.json`, `error-recovered-execution.json`; capturas `error-busy-recoverable.png`, `error-recovered-results.png` |
| **4. Cambio y repetición** | Del caso anterior de 8 clientes/2 vehículos a otro sintético de 3 clientes/2 cargadores/3 vehículos, margen 15 %, semilla 17. La UI marca «Resultado anterior · cambios sin calcular». Nuevo run_id, 3/3, flota 3, IDs antiguos ausentes y marca stale=false después del cálculo. | `results/repeat-browser-audit.json`, `repeat-changed-execution.json`; `screenshots/repeat-stale-flag.png`, `repeat-fresh-three-vehicles.png` |
| **5. LLM y fallback** | Cuatro recorridos completos con **proveedores dobles**: válido aplicado y consumido por callbacks; inválido/tardío/no disponible conservan política estándar. Todos 8/8 factibles. Separadamente, un Converse AWS real devuelve token vencido; UI informa el error y la resolución adaptativa conserva fallback. Desconexión explícita también conserva fallback. | `logs/llm-e2e-browser/summary.json`, cuatro respuestas/capturas; `results/aws-browser-audit.json`, `aws-connection.json`, `aws-real-execution.json`, `aws-disconnected-execution.json`; `logs/aws-real/` |

El error de navegación inicial del harness de concurrencia (timeout de 30 s) y una carrera al capturar el cuerpo después de recargar la página quedaron guardados. Se ajustó únicamente la captura de pruebas: recuperación por el GET normal del run_id. No se clasifican como bugs del producto.

### Medición vial fresca

Run HTTP **`6018e0f3-7d95-4ceb-93f2-baa9ba977807`**, código base 94a. Supuestos: 24 kWh útiles, reserva 2,4 kWh, SoC 60 %, consumo constante **0,2 kWh/km**, margen cero. Política estándar, semilla 0, presupuesto solver 10 s, gap energético objetivo 0,005. **Sin eVED y sin LLM** en esta corrida.

- 20/20 entregas: vehículo 1 atiende 17 y vehículo 2 atiende 3.
- Energía neta de batería **14,862896927 kWh**; distancia **74,314484637 km**; cero recargas.
- Batería mínima **2,880027 kWh**, sobre la reserva 2,4. Retornos aproximados 12 % y 46,1 %.
- Entregas: máximo probado, incumbente=cota=20.
- Energía: `timelimit`, cota 12,584851102 kWh, gap **15,327 %**. No alcanzó 0,5 % ni acredita óptimo energético.
- Resolución incluyendo modelo:10,219 s; servicio:136,046 s; validación nativa:69,904 s; preparación fría:272,551 s. Los intervalos son distintos y varios se solapan. El tiempo externo del navegador incluye renderizado, GET y escritura de evidencia.

La máquina tenía 8 GiB y otras cargas concurrentes. Estos tiempos no son benchmark controlado ni promesa de latencia. No se compara esta energía con cifras históricas basadas en otra estimación física.

### Ensayo histórico completo que falló

El botón «Cargar caso histórico» sí cargó el archivo original de 101.576.571 bytes y mostró estado `ready`: **476.308 muestras, 504 viajes, 3 vehículos históricos**. No son los vehículos operacionales de la flota. El histórico conservó energía recuperada y advertencias de intervalos; no se usó IA para reconocer eVED.

La siguiente preparación para 20 clientes/60 cargadores/3 vehículos **no entregó respuesta dentro de 900 s**. No llegó a una resolución comprobada, ni hay una nueva medición de cobertura vial calibrada. Se detuvo solo el servidor B después de conservar captura, error y muestreo. Una muestra de 1 s mostró recolección de memoria y huella aproximada 1,8 GB (máximo 2,1 GB); no prueba que esa fuera la única causa de toda la demora. No se repitió otra campaña pesada.

Evidencia: `results/historical-02-scenarioshackathon.json`, `historical-failure.txt`, `historical-aborted.json`, `screenshots/historical-FAILURE.png`, `logs/server-historical-sample.txt`. Las cifras previas de `historical-web-validation.md` permanecen como evidencia documental de otro ensayo.

### AWS real y límites

La cadena heredada del equipo usa **perfil `bb`**, `us-east-1`, modelo configurado `us.openai.gpt-5.6-luna`. `hackathon` y un perfil literalmente llamado `default` no existen aquí. La inspección inicial «default» significaba cadena implícita; esa etiqueta se corrigió en `aws-chain.json`. Un intento inicial con perfil mal seleccionado falló localmente y no invocó Converse; se conserva como diagnóstico del harness.

El ensayo con `bb` hizo **un intento Converse real**, de un máximo permitido de tres. AWS respondió **`ExpiredTokenException`** en 1,959 s. No hay respuesta de inferencia válida, propuestas reales aplicadas ni tokens de inferencia acreditados. No se renovaron credenciales, cambiaron permisos IAM o eligió otro modelo.

Después, la resolución de 30 s atendió 8/8, conservó 46,744611 kWh y `tuning.status=fallback`, sin cambios algorítmicos. Las tentativas del controlador no equivalen a solicitudes remotas: el contador del wrapper de Converse confirma **un único intento total**, la comprobación de conexión. La desconexión posterior y otra resolución de 5 s también mantuvieron fallback sin AWS.

Los cuatro proveedores dobles acreditan caminos de integración, no conectividad ni ventaja causal de IA. El caso válido registró revisión 1 consumida por callbacks. Una propuesta aceptada sin cambios efectivos no debe contarse como mejora. La evidencia AWS anterior de Daniel puede mostrarse atribuida a su acta, no sustituye esta limitación actual.

## Datos, certificados y verificación

`B/scripts/audit-results.py` verificó **siete resultados reales conservados**: KPIs, fases, operaciones y tuning iguales al nativo; GET igual al sobre guardado; entregas explícitas únicas; inicio/retorno; reserva/capacidad; balances de energía y recarga de los pasos. La corrida vial además tiene `road_validation.feasible=true`. Los revisores hicieron 11 comprobaciones adicionales de la corrida vial y verificaron la captura.

El caso de recarga recuperado confirma 2/2, 14 kWh netos, 9 kWh a batería, 10 kWh de red y 3.580 s operacionales bajo sus supuestos sintéticos. Son magnitudes distintas de energía y tiempo. Sin opciones temporales, duración permanece null. No se inventaron ahorros, CO₂ o tiempos de viaje.

También se ejecutaron 99 pruebas JS de contratos, 11 Python de frontera, 56 Python focalizadas de LLM, 16 casos controlados, 4 Node de estados y 2 pruebas del parche. Son grupos parcialmente solapados, no un total de pruebas únicas. Las pruebas con dobles bloquearon AWS y construcción de SCIP; los recorridos de navegador registran separadamente actividad nativa de SCIP. No se volvió a ejecutar la suite completa ni benchmarks.

No existe base de datos: resultados, contextos e históricos son almacenes temporales locales. IDs pueden expirar por reinicio/reemplazo. Cerrar la página no cancela SCIP. El sobre API conserva la revisión base del proveedor `ab67dc6`; **ese campo no identifica por sí solo el commit del checkout**, por eso la campaña agrega manifiesto externo.

## Hallazgos y decisiones para Dani

| ID | Prioridad | Hallazgo | Estado |
|---|---|---|---|
| B-P01 | P0 demo | Preparación/validación vial puede superar ampliamente presupuesto de SCIP; histórico completo no termina en 15 min en este entorno. | Evidencia real; usar reproducción o ensayo vivo acotado. Perfilar aisladamente antes de prometer latencia. Sin parche de motor. |
| B-AWS01 | P0 demo GenAI | Credenciales disponibles vencidas; no hay inferencia real válida fresca. | Renovación por responsable antes de aceptación AWS. No intervenir IAM. |
| B-C01 | P2 | Error temporal al recuperar histórico puede quitar su referencia y permitir consumo manual. | Reproducción focalizada; pendiente frontend, descrita en `reviews/contracts.md`. |
| B-C02 | P2 | Algunos `validation_failed` se rechazan en el adaptador cliente antes de conservar diagnóstico. | Respuesta deliberadamente inválida, no observada en SCIP real; pendiente frontend. |
| B-C03 | P2 | `/health` anunciaba 256 MiB indistintamente. | **Corregido solo en be228a4**, CSV 4 GiB/JSON 256 MiB y mapa aditivo por formato. Roja/verde, revisión independiente y HTTP real posterior. |
| B-C04 | P3 | Contrato decía 32 MiB para resultados, implementación 256 MiB. | Corregido en el mismo commit. |
| B-L01 | P2 | UI no etiqueta `partial_fallback`/`deterministic` en todas las vistas. | Reproducción focalizada; abierto. |
| B-L02 | P2 | Proveedor web compartido no guarda solicitudes/respuestas originales como la CLI. | Reproducido con doble; abierto. El harness AWS de esta campaña sí las registra sin secretos ni razonamiento interno. |
| A-004 compartido | P2 | Motivo heredado «H cuenta movimientos; no modela tiempo» aparece en flujo sin H. | Confirmado en resultado vial; no se cambió el módulo del motor. |

Reproducciones y líneas están en `reviews/contracts.md` y `reviews/llm.md`. No se mezclaron parches frontend de A en este worktree. La propuesta B es pequeña y revisable; no acredita ni requiere cambios matemáticos.

## Reproducción y trazabilidad

`B/results/verified-manifest.json` registra hashes de entradas/resultados y recursos. Los originales permanecen fuera de Git:

| Entrada | SHA-256 |
|---|---|
| competition CSV | `b3ffd2a57d7c89cef820bcdada8b9a75f56cd0c97610f632a2c381dfad6c5b37` |
| GraphML | `e69d9385d82a6fee0c0c34dd1d353281377da192e4046f672b93100a9d622041` |
| eVED EV | `bbb94ee4af7491d02ff75c11eb74ff3d3ed42c41155da5cf52e26c5f36c10f86` |

Scripts de navegador, servidores de prueba y sus instrucciones se conservan en `B/scripts/` y `B/reviews/llm-e2e-harness.md`. Los archivos `*-execution.json` son resultados reales; `logs/llm-e2e*` rotulan el proveedor doble; `demo/recorded-*` reproducen el run vial guardado. La reproducción tiene banner permanente, rechaza POST con 405 y fue verificada en navegador con exportaciones exactas. Sus históricos están deshabilitados y respeta origen local.
