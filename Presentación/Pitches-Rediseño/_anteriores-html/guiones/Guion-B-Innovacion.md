# Guion B · Innovación

Archivo: `B-Innovacion.html` (respaldo `pdf/B-Innovacion.pdf`). Duración de trabajo: **5 minutos**, una hipótesis y no una regla confirmada. La vista del orador (`S`) contiene el texto de cada slide.

**Idea central:** el aporte no es un algoritmo nuevo, sino un reparto verificable. El LLM propone cómo buscar, las heurísticas construyen, el método exacto acota y el validador decide qué es posible. Mostramos también los resultados en los que no ganamos.

| Slide | Tiempo | Qué se ve | Qué se dice | Énfasis / movimiento |
|---|---|---|---|---|
| B1 Portada | 0:00–0:20 | Rutas reales dibujándose sobre la red | «Una flota eléctrica no solo necesita rutas cortas: necesita rutas que vuelvan con batería. Nuestro aporte es cómo buscamos esas rutas: un método exacto, heurísticas rápidas y un controlador de IA generativa en Amazon Bedrock que decide cómo buscar, sin tocar la física.» | Las rutas se trazan durante 3,6 s. |
| B2 Del mapa al problema | 0:20–0:50 | Cruces viales → 81 servicios | «El mapa de Ann Arbor tiene más de cien mil cruces. Nuestro preprocesamiento calcula los caminos mínimos entre los 81 puntos que importan. El optimizador decide sobre 81 lugares, pero cada tramo conserva su calle real.» | Los dos paneles aparecen en secuencia. |
| B3 Física | 0:50–1:20 | Restricciones y curva de batería | «Estas reglas ningún componente puede relajar: batería sobre la reserva en cada tramo, retorno, recarga compatible y orden lexicográfico. Primero entregas, después energía. La curva es la batería real de un plan.» | Explicar que la caída es lineal porque el estimador solo usa distancia. |
| B4 Arquitectura | 1:20–2:00 | Propone · Construye · Acota · Verifica | «El LLM lee un resumen estructurado y elige estrategias de un menú permitido. Las heurísticas construyen y reparan. Branch-Price-and-Cut genera rutas por pricing y entrega una cota. Un validador independiente revisa todo. El LLM no puede cambiar el problema ni certificar optimalidad.» | |
| B5 Decisión real | 2:00–2:40 | Línea de tiempo con dos consultas | «En este caso real, antes de buscar, el modelo vio cuatro grupos de energía con ventanas superpuestas y eligió una estrategia por oleadas. Cuando cubrió los 120 clientes, notó que la reconstrucción no mejoraba y pasó a una búsqueda local eléctrica. Terminó con menos energía que las otras políticas. Lo elegimos después de ver los resultados: muestra cómo decide, no una ganancia típica.» | Leer en voz alta los cambios del chip. |
| B6 Cota | 2:40–3:10 | Intervalo cota–plan | «Un plan sin cota es una apuesta. El método exacto da un límite inferior. En la ejecución guardada de diez segundos, el plan quedó 15 % sobre la cota. En la campaña publicada de Competition, el margen es 0,23 %.» | La franja ámbar crece. |
| B7 Evidencia | 3:10–3:45 | Barras divergentes | «Frente a la base y a una política fija, el controlador AWS ahorra energía en promedio. Frente a reglas locales fuertes, todavía no. Esto define el siguiente experimento.» | No esconder las barras rojas. |
| B8 Escala | 3:45–4:10 | Cobertura de 40 a 200 clientes | «Con 200 clientes y ventanas cruzadas, la base estándar cubre 69 %; el controlador AWS mantiene el 100 %. La política fija y las reglas también lo hacen. La lección es la robustez, no la superioridad.» | |
| B9 Aporte | 4:10–4:35 | Literatura frente a aporte | «No inventamos Branch-Price-and-Cut, ALNS, el control de algoritmos ni la idea de usar LLM para heurísticas. Nuestro aporte es la combinación acotada, aplicada a rutas eléctricas y llevada a una herramienta.» | |
| B10 Cierre | 4:35–5:00 | Siguiente experimento y equipo | «El siguiente paso es darle al controlador mejores opciones hasta superar a las reglas fuertes, usar consumo por calle con históricos y medirlo con una flota real junto a CASE. Somos Diego, Daniel y Lucas. Gracias.» | |

## Versiones

- **3 minutos:** B1, B4, B5, B7 y B10.
- **5 minutos:** la tabla completa.
- **7 minutos:** sumar una demo breve del producto después de B3 y el respaldo «Dos ejecuciones».

## No decir

«Somos los primeros», «la IA siempre gana», «óptimo probado» (salvo entregas en 6018e0f3 y el gap de 0,23 % en Competition), «ahorro real».

## Preguntas probables

1. **¿Qué pasa si Bedrock falla o tarda?** La búsqueda sigue y existe un respaldo a la política base. En la cohorte C hubo 0/16 respaldos. Una respuesta que llega después del cierre no cuenta como ayuda.
2. **¿Por qué no gana a las reglas?** Las familias se diseñaron para que la selección importe. Las reglas locales ya capturan buena parte. El siguiente experimento amplía el portafolio.
3. **¿Cuánto cuesta el LLM?** En el caso de 120 clientes, unos USD 0,021 de tokens por corrida. Bastaba ahorrar 0,122 kWh para pagarlos.
4. **¿Qué es el gap?** Es (plan − cota) / plan: lo máximo que podría mejorar la energía.
5. **¿Cuál es el modelo?** `us.openai.gpt-5.6-luna` en Bedrock, región us-east-1, con hasta dos consultas asíncronas.

## Datos pendientes

| Falta | Cómo | Quién | Afecta |
|---|---|---|---|
| Ventaja frente a reglas fuertes | Ampliar portafolio y más instancias, comparar con el mejor control | Daniel/Lucas | B7, B10 |
| Consumo por calle con eVED en el caso oficial | Ejecutar con históricos y medir el gap | Daniel/Lucas | B3 |
| Decisión AWS aplicada en la instancia oficial | Corrida adaptativa trazada (hoy 0 decisiones aplicadas en las oficiales) | Daniel/Lucas | B5 |
