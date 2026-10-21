# Guion · Versión 2 · El motor

`V2-Motor.html`, con respaldo en `pdf/V2-Motor.pdf`. Duración de trabajo: **5 minutos**; es una hipótesis. La vista del orador (`S`) muestra este texto.

**Idea central, al inicio del aporte y al cierre:** «La IA decide cómo buscar. La matemática decide qué es posible.»

**Arco:** qué hacemos (sin jerga) → física → preprocesamiento → modelo → aporte → demo (clímax, 2:20–3:25) → resultado y cota → evidencia honesta → producto → petición. Prioriza innovación (25 %), factibilidad (20 %) y escalabilidad (15 %) sin perder al jurado de producto.

| # | Tiempo | Pantalla | Texto oral | Movimiento / acción |
|---|---|---|---|---|
| 1 | 0:00–0:15 | Rutas dibujándose sobre calles | «Un auto eléctrico de reparto no es un furgón diésel con otro motor: si la ruta no cuadra con la batería, no vuelve. ZMD Mobility planifica qué auto hace cada entrega y cómo regresa, y lo comprueba antes de que salga.» | |
| 2 | 0:15–0:45 | Curva de batería con la reserva | «El caso de CASE: dos Nissan Leaf al sesenta por ciento, veinte locales y sesenta cargadores. Primero entregas factibles; después, menos energía. Esta es la batería de un plan real: baja con cada entrega y termina sobre la reserva.» | |
| 3 | 0:45–1:15 | Animación de caminos dominados | «Entre cada par de puntos hay muchos caminos por calles. Si un camino necesita más batería, llega con menos y no es más rápido, está dominado y se descarta antes de optimizar. En el caso oficial, 211 mil tramos se vuelven 6 mil conexiones.» | Esperar al veredicto. |
| 4 | 1:15–2:05 | **Branch-and-Price animado** | «El maestro elige rutas —primero entregas, después energía— y pone un precio a cada cliente. El pricing propone rutas nuevas y calcula su costo reducido: energía menos los precios que cubre. Solo entran las negativas, y la energía del plan baja. Cuando ninguna mejora, la relajación está resuelta y SCIP ramifica si hace falta.» | Tres rondas: entra, se descarta, entra. Valores de ejemplo. |
| 5 | 2:05–2:20 | Propone · Construye · Acota · Verifica | «Nuestro aporte: un controlador de IA generativa en Amazon Bedrock que observa la búsqueda y elige estrategias de un menú permitido. Las heurísticas construyen, Branch-and-Price acota y el validador revisa todo. La IA decide cómo buscar; la matemática decide qué es posible.» | Analogía: un jefe de obra elige cómo trabajar, no qué es seguro. |
| 6 | 2:20–2:50 | **Demo:** plan recorrido con la tarjeta de batería | «Así queda el plan del caso oficial. El auto azul hace diecisiete entregas y vuelve con 2,9 kilowatt-hora; el morado hace tres y vuelve con once.» | Reproducción del plan guardado. |
| 7 | 2:50–3:25 | **Demo:** línea de tiempo de Bedrock | «Una decisión real: antes de buscar, el modelo vio cuatro grupos de energía con ventanas superpuestas y eligió buscar por oleadas. Con los 120 clientes cubiertos, pasó a búsqueda local eléctrica. Terminó con menos energía que las otras políticas. Es un caso elegido para mostrar cómo decide.» | |
| 8 | 3:25–3:55 | 20/20, 24,7 % y gap | «En la instancia oficial: veinte de veinte entregas y 24,7 % menos energía modelada que una referencia simple. La cota queda a 0,23 %: prácticamente probado.» | |
| 9 | 3:55–4:25 | **La IA a escala** (200 / 400 / 800) | «Mismo motor, mismo tiempo; la única diferencia es Bedrock eligiendo cómo buscar. Con 200 clientes ahorra 2 % de energía; con 400 cubre a todos el doble de rápido; con 800 entrega 30 % más pedidos. Mientras más grande el problema, más aporta la IA.» | La comparación completa contra reglas fuertes queda en el respaldo «Evidencia AWS». |
| 10 | 4:25–4:40 | Captura real de la aplicación | «Todo esto cabe en una pantalla: Carla carga sus CSV, calcula y ve parada a parada cuánta batería queda.» | Demo en vivo opcional, sin calcular. |
| 11 | 4:40–5:00 | Siguiente paso y equipo | «Proponemos medirlo con una flota real junto a CASE: un piloto con un operador, consumo por calle con históricos y un controlador que supere a las reglas fuertes. La IA decide cómo buscar; la matemática decide qué es posible. Somos Diego, Daniel, Lucas y Máximo. Gracias.» | |
| 12 | preguntas | **Fin:** «Gracias» con las rutas recorriéndose | Sin texto. Dejarla en pantalla durante las preguntas. | |

## Versiones de otra duración

- **3 min:** slides 1, 3, 5, 6, 7, 9, 11 y 12.
- **7 min:** sumar el respaldo «Dos ejecuciones» y una demo en vivo en la slide 10.

## Preguntas técnicas probables

1. **¿Es set partitioning?** No. Es un empaquetamiento (cada cliente ≤ 1 vez) con variables de asignación z; SCIP ramifica sobre z. Fuente: `route_solver.py:465-475`.
2. **¿El pricing es elemental?** Lo es en servicio, no en nodos: una ruta puede repetir calles, cargadores y volver al depósito a mitad de recorrido.
3. **¿Cómo se definen los caminos dominados?** Mismos extremos: necesita igual o menos batería al salir, llega con igual o más y, si hay jornada, no tarda más. La distancia no es criterio. Sin regeneración ni ventanas basta el camino de menor energía.
4. **¿Por qué no gana a las reglas?** Las reglas locales ya capturan buena parte de la estructura. El siguiente experimento amplía el portafolio del controlador.
5. **¿Cuánto cuesta Bedrock?** Unos USD 0,021 en tokens en el caso de 120 clientes. Bastaba ahorrar 0,122 kWh para pagarlos.
6. **¿Qué no está implementado?** Capacidad de paquetes, colas en cargadores, curvas de carga, tráfico por hora y ng-routes.

Detalle y fuentes: `investigacion/MATEMATICA-PITCH.md`.
