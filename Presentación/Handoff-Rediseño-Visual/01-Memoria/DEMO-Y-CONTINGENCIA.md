# Demo y contingencia · ZMD Mobility

**Recomendación para esta máquina:** mostrar el mapa de una ejecución real guardada, identificado como reproducción, y acompañarlo con un cálculo vivo pequeño. El intento vial completo con eVED excedió 15 minutos de preparación y las credenciales AWS disponibles están vencidas. No iniciar esos dos caminos durante el pitch sin un ensayo previo exitoso.

Paquete local verificado: [demo-local.zip](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/demo-local.zip), aproximadamente **0,81 MB comprimido**. Referencia el checkout y Python existentes; no empaqueta el GraphML de 83 MB ni eVED de 102 MB. No contiene credenciales y no se publicó en Git. [Informe de integración](INTEGRACION-FINAL.md) conserva límites y evidencias.

## 1. Abrir la evidencia vial guardada

En una terminal, con 4355 libre:

```sh
cd /Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/demo
./start-replay.sh
```

Abrir `http://127.0.0.1:4355/` y pulsar **Abrir resultado guardado**. La página inicial y el banner permanente indican **REPRODUCCIÓN**. No ejecuta SCIP ni AWS; rechaza los cálculos con HTTP 405. Es un visor de contingencia externo a la webapp de producto.

Secuencia breve:

1. Mostrar Plan: Ann Arbor, **20/20 entregas**, dos vehículos y 60 estaciones del escenario.
2. Señalar las dos rutas: 17 y 3 entregas. Ambos regresan sobre la reserva configurada. Hay **cero recargas** en esta solución; tener estaciones no significa utilizarlas.
3. Abrir una ruta/paradas y explicar batería de salida y regreso. El mapa muestra calles expandidas y verificadas sobre la red local.
4. Abrir **Ver resultados → Datos y límites de la ejecución**. Mostrar entregas, energía, fases y tiempos.
5. Usar **Descargar ejecución completa** o **Descargar resultado nativo**. Las exportaciones se comprobaron iguales a los originales guardados.

Frase defendible:

> Esta es una ejecución real guardada de nuestro motor sobre la red de Ann Arbor. Atiende los 20 destinos y comprueba retorno y batería. Consume 14,86 kWh estimados bajo un supuesto de 0,2 kWh por kilómetro. Probamos el máximo de entregas; esta corrida no prueba la energía óptima.

Run **`6018e0f3-7d95-4ceb-93f2-baa9ba977807`**, código **94a4e1d**. Datos exactos: 14,862896927 kWh, 74,314484637 km, mínimo de batería 2,880027 kWh frente a reserva 2,4. Capacidad útil 24 kWh y SoC inicial 60 % son parámetros del ensayo. Energía terminó por tiempo, gap **15,327 %**, no 0,5 %.

SCIP incluyendo modelo empleó 10,219 s; el servicio completo 136,046 s; la preparación fría 272,551 s. No decir «todo se resuelve en diez segundos». Esta corrida no usó eVED ni LLM.

El visor fue probado en Chromium: banner, mapa, resultado, origen local, históricos deshabilitados, exportación íntegra y cálculo rechazado. Evidencia: `B/results/replay-browser-audit.json` y `B/screenshots/replay-explicit-map.png`.

## 2. Cálculo vivo pequeño y reproducible

En otra terminal, con 4352 libre:

```sh
cd /Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/demo
./start-live.sh
```

Abrir `http://127.0.0.1:4352/`. El lanzador limita SCIP a un hilo, conserva la API y física del producto y usa solo las entradas locales indicadas en el manifiesto. No instala dependencias ni modifica los originales. Si el puerto está ocupado, usar el servidor propio existente o detener únicamente el proceso conocido; nunca matar servidores por nombre genérico.

**Opción mínima con recarga:**

1. **Cargar y calcular → Cargar mis ubicaciones**.
2. Elegir `native-recharge-request.json` del paquete.
3. Confirmar **Estándar**, presupuesto 3 s y calcular.
4. Mostrar 2/2 entregas, 14 kWh netos de batería, 9 kWh incorporados a batería, 10 kWh de red y 3.580 s de ruta bajo supuestos temporales ilustrativos. Un vehículo queda inactivo.

Es una **instancia sintética**, sin coordenadas. La interfaz conserva listas y métricas; no inventa trazados. El ensayo fresco de recuperación produjo estos valores en el run `597fc241-d136-456e-8f1e-5c45c33d7df9`.

**Opción compleja acotada:** cargar `native-complex-request.json`, política **Estándar**, presupuesto 5 s, semilla 0 y gap energético 0,5 %. Tiene 8 clientes, 8 cargadores, dos vehículos y opciones temporales explícitas. El ensayo fresco `dad7ee81-6fad-4636-8444-db226bed59cf` obtuvo **8/8**, ambos vehículos activos, cinco recargas y **46,744611 kWh**; energía no óptima (pricing incompleto, gap 11,278 %). No dar esos valores como garantía de toda repetición bajo cualquier carga del equipo.

Para demostrar edición y actualización: abrir **Preparar cálculo → Crear un caso de prueba por distancia**, elegir 3 clientes/2 cargadores, cambiar flota a 3 y calcular. Se ve primero la marca de resultado anterior y después un run_id nuevo. El caso generado es geodésico sintético, separado del mapa vial guardado.

Al finalizar cada servidor, usar Ctrl+C en su propia terminal. Los resultados temporales expiran al reiniciar; exportarlos antes. El paquete ya conserva la ejecución vial y dos fixtures pequeñas.

## 3. Calles en vivo, solo después de ensayar

Con el servidor 4352 del lanzador anterior:

1. Cargar el archivo original `/Users/caballero/Documents/AWS-Hackaton/data/raw/competition_routing_nodes.csv`.
2. Configurar 2 vehículos, SoC 60 %, capacidad útil 24 kWh, reserva 2,4 kWh, consumo supuesto 0,2 kWh/km y margen 0 %.
3. Seleccionar **Calles del servidor**, **Estándar**, 10 s, semilla 0 y gap energético 0,5 %.
4. Calcular, esperar preparación/validación, revisar fases, mapa y exportar la ejecución.

La red se lee en `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/artifacts/network/competition_delivery.graphml`; no se descarga. Esta ruta y los hashes están en `demo/manifest.json`. El presupuesto de SCIP no limita la preparación ni toda la validación. La primera preparación observada superó cuatro minutos bajo carga concurrente.

No pulsar «Cargar caso histórico» como parte de esta demo corta: esa acción añade eVED. La carga de 476.308 muestras/504 viajes sí pasó, pero la preparación posterior no terminó en 900 s en esta campaña. No presentar las cifras de una corrida con consumo supuesto como calibración histórica.

## 4. AWS: qué falta y cómo verificarlo después

Perfil heredado disponible: **`bb`**, región `us-east-1`, modelo **`us.openai.gpt-5.6-luna`**. El 16-10 la comprobación real devolvió **`ExpiredTokenException`**. `hackathon` y el perfil literal `default` no están presentes en este equipo. El responsable debe renovar la cadena autorizada antes de una aceptación nueva. No cambiar IAM ni escoger otro modelo para sortear el error.

La campaña hizo **un intento Converse real**, sin respuesta válida. Los resultados siguientes usaron fallback estándar y mantuvieron factibilidad; no acreditan IA efectiva. Los cuatro escenarios con proveedores dobles verifican integración, pero tampoco son aceptación AWS. Si se muestra el antecedente de Daniel, atribuirlo expresamente a su documentación y versión, sin afirmar que esta sesión acaba de repetirlo.

Después de renovar credenciales, se puede ejecutar el harness ya preparado, con 4354 libre:

```sh
AWS_PROFILE=bb AWS_DEFAULT_REGION=us-east-1 AWS_EC2_METADATA_DISABLED=true \
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 \
/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/.venv/bin/python -u \
/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/B/scripts/aws-server.py
```

En `http://127.0.0.1:4354/`, abrir **Cargar y calcular → Conectar con AWS**, perfil `bb`, modelo/región indicados, y **Conectar y comprobar**. Si el proveedor rechaza, detener la aceptación y conservar el mensaje. Si conecta, cargar `B/fixtures/aws-native-request.json` y calcular en modo **GPT rápido · Bedrock**. El harness permite **como máximo tres intentos Converse en total**: una comprobación y hasta dos del solver. Registra cuerpo y respuesta final en una carpeta nueva `B/logs/aws-acceptance-*`, sin sobrescribir la prueba anterior y sin secretos, cabeceras ni razonamiento interno. No cargar o analizar históricos en ese ensayo, para mantener ese alcance y presupuesto.

Confirmar en el resultado: modelo, política solicitada/activa, propuestas, campos inactivos, decisiones que cambian algoritmo, revisiones consumidas en callbacks y tokens devueltos. Una propuesta válida o una respuesta «AWS conectado» no demuestran mejora del solver; una respuesta tardía puede quedar inactiva. No sumar tiempo LLM al tiempo de resolución si están solapados.

## 5. Contingencias visibles

| Situación | Acción concreta |
|---|---|
| Preparación lenta o equipo con presión de memoria | Dejar de esperar indica solo abandono del navegador, no cancelación del solver. Pasar al visor 4355 ya rotulado. Si se necesita liberar el proceso, detener únicamente el servidor propio y anunciar el reinicio. |
| AWS vencido/no disponible | Mostrar error y fallback. Continuar estándar; no describirlo como búsqueda adaptativa efectiva. Renovación queda a cargo del responsable. |
| Mapa de fondo sin Internet | Mantener listas, batería, entregas y JSON; usar la captura real guardada si hace falta contexto cartográfico. No reemplazar calles por líneas inventadas. |
| HTTP 409 por cálculo ocupado | Esperar que termine el otro trabajo o reiniciar conscientemente el servidor propio si se abandonó. Reintentar; el flujo fue probado. |
| Resultado/ID temporal expirado | Abrir reproducción guardada para mostrar evidencia. Para recalcular, volver a cargar la entrada y preparar. Una importación de ejecución en el panel recupera entradas, no reproduce automáticamente el resultado. |
| Editar flota o datos con un resultado visible | Señalar «Resultado anterior · cambios sin calcular». Calcular de nuevo y comprobar nuevo run_id antes de atribuirle métricas. |
| Histórico no recuperable | Volver a adjuntarlo o elegir explícitamente consumo supuesto. Revisar la fuente energética: hay un riesgo abierto de pérdida de referencia tras fallo temporal de recuperación. |

## 6. Material y validación del paquete

- `recorded-execution.json`: sobre íntegro del run vial, descargado mediante la UI.
- `recorded-native-result.json`: resultado nativo íntegro, descargado mediante la UI.
- `road-input.json`: entrada de preparación exportada; necesita el GraphML local.
- `native-recharge-request.json` y `native-complex-request.json`: casos sintéticos vivos pequeños.
- `manifest.json` y `files.sha256.json`: procedencia, parámetros, tamaños y hashes.
- Lanzadores `start-replay.sh`/`start-live.sh`: rutas explícitas de este equipo.

Paquete ZIP revisado con `testzip`, sin archivos corruptos. Las descargas fueron comparadas con el JSON original. El código de cálculo y la interfaz se conservan en el worktree; no son un despliegue autónomo ni un instalador para otra máquina. Para trasladarlo hacen falta el proyecto y su entorno sincronizado, y solo para calles en vivo, los originales locales referenciados.

Evidencia completa: `B/results/verified-manifest.json`, `B/results/replay-browser-audit.json`, `B/reviews/real-result-and-replay.md` y `B/logs/`. Ningún dato real, credencial, log pesado o paquete se añadió al commit de producto.
