# QA final · Frente A

**Cierre 16-10-2026: QA ejecutada y patches revisados, sin integrar.** No se confirmó un P0/P1 en los recorridos de A. Se confirmaron cuatro P2: tres de recuperación/cambio de entrada en frontend y un texto heredado del backend. El recorrido pequeño de demo funciona; esto no acredita rendimiento vial completo ni AWS, responsabilidad de B.

Base `94a4e1d9fbaab94756b731661a30afb588a03061`, verificada limpia al inicio. Worktree `/Users/caballero/.codex/worktrees/7090/AWS-Hackaton`, rama `codex/final-qa-20261016`. No merge, push ni cambios de backend/solver/contratos. La memoria histórica `9f03027` se conserva.

## Evidencia y entorno

[Evidencia privada A](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A): scripts, JSON nativos, logs y capturas. Chromium real mediante Playwright 1.62.1. Servidor 4351, [harness](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/scripts/serve.py) externo al producto que limita SCIP a **un hilo** y lee originales desde `data/raw`; GraphML referenciado en lectura, sin preparaciones viales completas por A. B conserva el único proceso pesado bajo la contención de memoria observada en la máquina.

Leídos AGENTS, README vigente de webapp, misión, coordinación, memoria esencial histórica y `modelamiento.pdf` completo. Aplicadas las skills locales `zmd-ui-qa`, depuración sistemática, regresión previa al patch y revisión independiente. Los resultados del motor se diferencian de ejemplos y de respuestas HTTP simuladas.

## Bugs confirmados

| ID | Severidad | Escenario | Reproducción | Causa | Corrección propuesta/probada | Evidencia | Estado |
|---|---|---|---|---|---|---|---|
| A-001 | P2 | Reimportar intento vial fallido | Importar intento que contiene `request.instance`, `prepared_instance_id` y `prepare_request` tras fallar `/solve` | El lector priorizaba request y rechazaba el identificador temporal, ignorando la preparación completa | Priorizar preparación, conservar solver, descartar instancia/handle efímeros. No cambia backend | [Red](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/failed-attempt-red.log), [browser](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/screenshots/30-recovered-road-attempt.png), regresión `native-input.test.mjs` | Corregido, revisado independientemente, commit **`cf61b82`** aislado |
| A-002 | P2 | Cambiar de caso histórico lento a sintético/archivo | Retener POST `/scenarios/hackathon`, elegir sintético, calcular; no sale `/prepare`; al fallar la petición vieja reemplaza el mensaje nuevo | `scenarioLoading` seguía apuntando a la promesa abandonada; catch no filtraba revisión | Soltar la referencia al cambiar fuente; resultado/error/finalización ligados a su revisión; descartar submit viejo | [Reproducción](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/adversarial-cases.json), [captura](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/screenshots/34-obsolete-history-error.png), [red](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/source-switch-red.log), [green](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/source-switch-green.log) | Corregido y revisado independientemente, commit **`15ce5b7`** aislado |
| A-003 | P2 | JSON nativo durante upload histórico | Retener `/history/upload`, cargar JSON nativo y calcular: dice esperar histórico y no envía `/solve` | Guard incondicional de `history.isPending`, aunque la instancia nativa no consume ese perfil | Limitar el guard a entradas que necesitan preparación; mantener bloqueo para CSV/sintético | [Captura](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/screenshots/35-native-upload-blocked.png), mismas regresiones red/green | Corregido y revisado independientemente, commit **`15ce5b7`** aislado |
| A-004 | P2 | Explicación de tiempo operacional ausente | Calcular sintético estándar y abrir Datos y límites/Resumen | El JSON nativo devuelve `H cuenta movimientos; no modela tiempo.` para scip-routes sin H | B/Dani deben corregir el texto de origen; A no lo oculta ni reinterpreta | [Envelope real](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/native/synthetic-first-envelope.json), [Resumen](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/16-summary.txt) | Abierto, comunicado a B |

Los casos A-002/A-003 usan transporte retenido de manera deliberada para reproducir la carrera; no son mediciones del tiempo del servidor. Los mocks no acreditan AWS ni rendimiento del solver.

## Recorridos ejecutados

[Campaña principal: 17/17 comprobaciones aprobadas](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/campaign-cases.json), con [script reproducible](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/scripts/browser-campaign.mjs). El primer pase tuvo errores del harness —asumir navegación a Plan, capturar POST tras recarga y mover un punto entre hemisferios—; se corrigieron, se repitió todo y se conservaron esos logs como instrumentación, no como defectos del producto.

| Recorrido | Resultado y alcance |
|---|---|
| Inicio e inventario | Ejemplo sintético rotulado; no presentado como resultado real |
| Cálculo sin entrada | Mensaje accionable; no petición al solver |
| Sintético 2 clientes/1 cargador/2 vehículos | `/prepare` y SCIP reales, 2/2, 0,481921002616 kWh, 0,481921002616 km; un vehículo activo |
| Exportaciones | Descarga nativa idéntica a `raw.result`; ejecución completa idéntica al envelope HTTP |
| Plan/vehículo/parada | Orden, entregas explícitas y batería corresponden a JSON; vehículo inactivo distinguido |
| Cargadores | Estación no usada permanece en lista; metadatos y disponibilidad no verificada visibles |
| Resumen | Energía, km, comprobación, secuencia, supuestos, fases y nulos con motivo visibles; botón de imprimir localizado |
| Tema | Tema oscuro persiste tras recargar |
| Móvil 390×844 | Sin overflow horizontal del documento; navegación y panel operables; diálogo 370 px |
| Editor/cancelar | Latitud 91 rechazada; cancelar conserva coordenada anterior |
| Editor/confirmar | Texto especial no ejecuta HTML; coordenada confirmada invalida cálculo y persiste al recargar |
| Recálculo | Nuevo run id y energía 0,555959516680 kWh para el punto editado, conserva 2/2 |
| Energía insuficiente | Capacidad 1 kWh, SoC 60 %, reserva 0,59 kWh, 100 kWh/km → cero entregas y vehículos en base; resultado parcial factible, no falsa entrega |
| Flota | Cero vehículos rechazado; cálculo real con tres vehículos conserva flota y 2 entregas |
| Credenciales | Modal/configuración temporal abierto y cerrado; ninguna credencial enviada por A |

[Campaña adversarial](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/adversarial-cases.json), [script](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/scripts/browser-adversarial.mjs): recuperación de intento (ya corregida), preparación tardía ignorada tras editar, detener espera y descartar respuesta posterior, error de transporte con reintento disponible, las dos carreras reproducidas, histórico vacío/extensión inválida rechazados y JSON nativo sin coordenadas calculado realmente. Sus nodos permanecen en listas; no se inventa geometría.

Pruebas iniciales de CSV vacío, solo encabezado, encabezado incorrecto, IDs duplicados, coordenadas nulas y JSON roto: mensajes precisos en [browser-cases.json](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/browser-cases.json). `Dejar de esperar` cancela la espera del navegador, **no el solver**; la prueba preservó esa distinción.

## Comprobaciones adicionales de cierre

- **CSV válido real**, UTF-8 con BOM/CRLF, comas entre comillas y Unicode/HTML literal: un vehículo, un cliente y cero cargadores. SCIP devuelve **1/1, 0,028963402009 kWh y 0,144817010043 km**. Se rechaza previamente una reserva superior a la energía inicial. [Registro](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/extra-cases.json), [captura sin cartografía remota](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/screenshots/42-csv-offline-map.png).
- **Mapa sin conexión**, bloqueando todas las peticiones HTTPS remotas: listas y detalle de parada operables, sin renderizar etiquetas como HTML. No se confunde un fallo cartográfico con un fallo del cálculo.
- **Teclado**: foco entra al modal, Escape lo cierra y vuelve al botón; ayuda de formato se abre con Enter y Escape cierra solo la ayuda. Revisión básica, no certificación de accesibilidad.
- **Límite de entrada**: 199 clientes + depósito = 200 ubicaciones editables; cero clientes y 201 ubicaciones rechazados. Búsqueda sin coincidencias conserva el seleccionado. No se ejecutó un solver de 200 servicios.
- **Infactibilidad real**: instancia pequeña sin cargadores, energía inicial 6 kWh y reserva final obligatoria 7 kWh. El motor devuelve `infeasible`; el API presenta `no_solution`, entrega y energía `null`, y conserva trazabilidad. [Log](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/final-reserve-native.log), [captura](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/screenshots/43-infeasible-native.png). El primer intento del harness usó incorrectamente `distance_km` en un arco nativo: el backend lo rechazó, se corrigió a `distance_m` y se repitió; no fue un defecto del producto.

## Coherencia numérica

El primer resultado real parte con 6 kWh por vehículo (10 kWh útiles × 60 %). El activo llega a C1 con 5,888666968496, a C2 con 5,658285985861 y regresa con 5,518078997384 kWh. Sin recargas, 6 − 5,518078997384 = **0,481921002616 kWh**, igual al total nativo. El segundo vehículo permanece con 6 kWh. La UI muestra 58,9 %, 56,6 % y 55,2 % y redondea el total principal a 0,5 kWh; el detalle conserva seis decimales.

Un comprobador separado verificó **7 resultados reales guardados**, comparando envelope/nativo, flota, servicio único, orden, retorno, energía inicial, cargas, transiciones de batería, distancia por arcos, totales y fases; incluye el caso sin solución. [Script](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/scripts/check-parity.py), [resultado](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/parity.json). Esta comprobación pequeña no sustituye la auditoría matemática completa del solver.

Se compararon estados y fases sin combinar gaps incompatibles. En este caso las cotas cierran hasta tolerancia numérica. La advertencia de gap energético distingue el criterio 0,5 % del óptimo exacto; no se extrapola este caso al vial completo.

## Revisión independiente y tests

Auditor `frontend_audit`, solo lectura de producto durante auditoría: encontró A-001/002/003 y no confirmó P0/P1. [Informe](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/audit-static.md). Autor de la regresión de A-001, implementación hecha por el responsable A, luego revisión independiente con **53 tests focalizados + 13 comprobaciones adversariales**: API antigua/malformada, parámetros desconocidos, ausencia de solver y preservación del intento nativo.

- Base: **160/160** tests JavaScript existentes.
- Después de cambios: **161/161** tests JavaScript, [log](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/node-final.log).
- Regresión A-001 falla antes y pasa después.
- Regresiones de navegador A-002/A-003: dos bloqueos fallaban antes y pasan después. La revisión encontró dos carreras residuales y fortaleció el harness: ambas fallaron con el comportamiento anterior y **4/4 comprobaciones finales pasan**, repetidas por el responsable A. Se prueba rechazo obsoleto, autoload iniciado por submit, cargas de escenarios superpuestas y nativo durante upload. [Revisión crítica](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/review-source-switch.md), [log final](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/A/logs/source-review-final.log).
- Ninguna prueba con dobles se presenta como prueba de acceso AWS.

## Demo y límites

Seguro para enseñar con la evidencia de A: cargar caso sintético pequeño, explicitar que no es vial, calcular estándar, explorar activo/inactivo, paradas/batería, cargadores y resumen. Descargas conservan datos nativos. El caso vial, eVED completo y asistencia efectiva Bedrock requieren la evidencia de B y su documento `DEMO-Y-CONTINGENCIA.md`.

No se ha auditado conformidad WCAG completa, Safari/Firefox, archivos de 4 GiB, flotas máximas bajo carga ni credenciales reales de AWS. No hay autorización de integración implícita: commits deben revisarse con Dani/madre antes de incorporarlos.

## Patches entregados y reanudación

| Commit aislado | Archivos | Aceptación |
|---|---|---|
| `cf61b82` | `webapp/shared/solver-input.js`, `webapp/tests/native-input.test.mjs` | Reimportar intento vial fallido reconstruye preparación y conserva solver; nativo sin preparación no cambia |
| `15ce5b7` | `webapp/run-panel.js` | Respuestas/catches viejos no bloquean ni sustituyen la fuente vigente; ningún submit abandonado calcula una fuente nueva |

Worktree limpio al cierre, HEAD `15ce5b7`, sin merge ni push. Ambos commits están basados en `94a4e1d`; revisar en este orden. No incluyen rediseño, dependencias, solver, backend ni contratos. Los scripts Playwright quedan en la evidencia privada para no añadir un framework a la app.

Para repetir: arrancar `scripts/serve.py` con el intérprete de `features-review` indicado en coordinación; después ejecutar `node scripts/browser-campaign.mjs`, `node scripts/source-switch-review.mjs green` y `node scripts/browser-extra.mjs`, usando sus rutas absolutas dentro de A. El script adversarial original conserva deliberadamente las reproducciones de bugs de la base: las expectativas de esos dos casos ya no deben cumplirse con el patch. Usar el script de revisión para su verificación final.

Se cerraron los navegadores propios al terminar cada campaña; servidor QA detenido al cierre para liberar recursos. No se detuvo ningún servidor ajeno. La única decisión pendiente de A es revisar/aprobar la integración de estos commits; A-004 corresponde a B/Dani. El resto de límites está explicitado arriba.

## Observación complementaria del frente D

D midió el resumen del resultado vial real de B (`6018e0f3…`) reproducido en la UI congelada: **2.166 pasos** de rutas (1.567 + 599), de ellos **2.142 de tránsito**; 2.168 filas contando fases y altura de scroll 137.011 px. Es un problema de extensión/uso del resumen, no una discrepancia matemática. [Observación D](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/OBSERVACION-UX.md), [resumen observado](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/D/18-resumen-actual-B.txt). A no repitió esa medición ni modifica ese flujo en estos commits. Mantenerlo como recomendación P2 coordinada: mostrar primero paradas relevantes y conservar acceso al detalle vial auditable. Para la demo vial, preferir mapa/listas y Datos y límites a recorrer o imprimir miles de filas. No sumar este hallazgo externo a los cuatro bugs confirmados directamente por A.
