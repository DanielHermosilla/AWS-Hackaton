# Guion C · Demo

Archivo: `C-Demo.html` (respaldo `pdf/C-Demo.pdf`). Duración de trabajo: **5 minutos**, una hipótesis y no una regla confirmada. Cada paso tiene una captura real y, si hay tiempo y conexión, un equivalente en la aplicación.

**Idea central:** la herramienta responde las tres preguntas de una jefa de flota y deja escrito qué se cumple y qué no se sabe.

**Antes de exponer:** abrir la aplicación con el resultado guardado `6018e0f3-7d95-4ceb-93f2-baa9ba977807` ya cargado. **No calcular en vivo:** la petición completa tardó 136 s y la red en frío 273 s. El mapa base necesita internet; las capturas del deck no.

| Slide | Tiempo | Qué se ve | Qué se dice | Acción de demo |
|---|---|---|---|---|
| C1 Portada | 0:00–0:15 | Producto a gran escala | «Les vamos a mostrar ZMD Mobility funcionando: del caso de CASE a un plan que una jefa de flota puede revisar en una pantalla.» | — |
| C2 Necesidad | 0:15–0:40 | Tres preguntas | «Carla, un personaje ilustrativo del caso, tiene dos Nissan Leaf al 60 % y veinte locales. Antes de salir necesita tres respuestas: qué vehículo atiende cada entrega, en qué orden y con cuánta batería vuelve.» | — |
| C3 Preparar | 0:40–1:10 | Diálogo «Calcular rutas» y ampliación de supuestos | «Cargamos el caso de la hackatón. La flota y los supuestos quedan a la vista: capacidad, reserva y consumo no son oficiales, por eso son editables.» | «Cargar y calcular» → «Caso competition». |
| C4 Calcular | 1:10–1:35 | Parámetros y botón | «Con un clic, el motor busca, calcula la cota y verifica. Aquí el solver tuvo diez segundos; la petición completa, con validación sobre calles reales, tardó más. En la campaña posterior, el caso va de CSV a ruta validada en unos 31 segundos.» | No pulsar «Calcular rutas». |
| C5 Leer el plan | 1:35–2:00 | Mapa a pantalla completa | «Veinte de veinte entregas, dos rutas y ninguna recarga. Cada color es un vehículo y cada número, el orden de visita.» | «Abrir plan». |
| C6 Batería | 2:00–2:35 | Vehículo recorriendo la ruta | «Seguimos al vehículo azul: con cada entrega baja su batería, como en la tarjeta de la app. Vuelve con 2,88 kilowatt-hora, sobre la reserva.» | Dejar correr 8 s. Es una reproducción. |
| C7 Paradas | 2:35–3:00 | Lista de paradas ampliada | «Parada a parada: sale al 60 %, llega al cliente 12 con 57,9 % y al 3 con 55 %. Lista y mapa están vinculados.» | Pestaña «Paradas», vehículo 1. |
| C8 Comprobar | 3:00–3:30 | Comprobación independiente | «Un validador independiente revisa flota, retorno, entregas, batería, recarga y balance: todo cumple. Si falta información, como el CO₂ evitado, la herramienta lo dice en vez de inventar.» | «Ver resultados» → «Datos y límites». |
| C9 Bajo la interfaz | 3:30–4:10 | Propone · Construye · Acota · Verifica | «Lo que no se ve: un modelo en Amazon Bedrock propone estrategias; las heurísticas construyen; el método exacto acota y el validador revisa todo. En la campaña publicada mejora a una política fija; frente a reglas fuertes aún no, y lo decimos.» | — |
| C10 Cierre | 4:10–5:00 | 20/20, 24,7 % y siguiente paso | «En el caso oficial, veinte de veinte entregas con retorno y 24,7 % menos energía modelada que una referencia simple. El siguiente paso es probar este flujo con un operador real junto a CASE. Somos Diego, Daniel y Lucas. Gracias.» | Volver al deck. |

## Versiones

- **3 minutos:** C1, C3, C5, C6, C8 y C10, sin demo en vivo.
- **5 minutos:** la tabla completa, con capturas.
- **7 minutos:** demo en vivo en C3, C5, C7 y C8 (unos 2 min) y el respaldo «Evidencia AWS».

## Contingencia

Si la app o internet fallan, seguir con las capturas del deck: cada paso ya tiene su captura real ampliada. Si la animación falla, abrir con `?static` o usar el PDF.

## No decir

«Calculado en vivo», «todo en 10 segundos», «esta captura usa AWS» (corrió sin AWS), «Carla es clienta».

## Preguntas probables

1. **¿Funciona con otros datos?** Sí: «Cargar mis ubicaciones» acepta CSV/JSON, y la red vial la pone el servidor.
2. **¿Por qué 14,9 kWh aquí y 10,56 kWh al cierre?** Son ejecuciones distintas (ver respaldo).
3. **¿Accesibilidad?** Usa tema claro y oscuro, movimiento reducido, contraste alto y navegación por teclado (según la web en `webapp/`). No se auditó formalmente en este pitch.

## Datos pendientes

| Falta | Cómo | Quién | Afecta |
|---|---|---|---|
| Capturas del flujo actual de main@5d8745e (mapa Competition al inicio, variantes) | Copia aislada de main y captura trazable | Diego | C3–C5, si se afirma «flujo actual» |
| Prueba con un operador real | Sesión moderada con tareas cronometradas | Diego + CASE | C10 |
