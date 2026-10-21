# Guion A · Impacto

Archivo: `A-Impacto.html` (respaldo `pdf/A-Impacto.pdf`). Duración de trabajo: **5 minutos**. Es una hipótesis heredada, no una regla oficial confirmada. Ritmo: 125–135 palabras por minuto. La vista del orador (tecla `S`) muestra este texto por slide.

**Idea central:** una flota eléctrica necesita prometer entregas y volver con batería. ZMD lo resuelve, lo verifica y deja claro qué falta medir con CASE.

| Slide | Tiempo | Qué se ve | Qué se dice (texto oral) | Énfasis / movimiento |
|---|---|---|---|---|
| A1 Portada | 0:00–0:20 | Leaf cargando de noche | «Cada mañana, alguien a cargo de una flota eléctrica tiene que prometer entregas sin saber si los autos volverán con batería suficiente. Somos ZMD Mobility, Grupo 13, y respondemos esa pregunta para el desafío de CASE.» | Pausa tras «batería suficiente». |
| A2 La decisión | 0:20–0:50 | Furgón eléctrico en Santiago y la pregunta | «Pensemos en Carla, jefa de flota; es un personaje ilustrativo, no una clienta. Su pregunta no es solo qué ruta es corta, sino qué vehículo atiende cada entrega y cómo vuelve con energía. La batería es limitada, recargar cuesta desvíos y la ruta más corta puede no ser viable.» | Las tres filas entran en secuencia. |
| A3 El caso | 0:50–1:20 | Mapa nativo: depósito, 20 locales, 60 cargadores | «Este es el caso que entrega CASE, dibujado con sus coordenadas reales: un depósito, veinte locales y sesenta cargadores en Ann Arbor, Michigan. Dos Nissan Leaf 2013 salen con sesenta por ciento de carga y ambos deben volver. La prioridad es cumplir entregas con rutas factibles; después, gastar menos energía.» | Las cifras cuentan 0→2, 20, 60. Señalar el depósito. |
| A4 Batería | 1:20–1:50 | Curva de batería con zona de reserva | «Esta es la batería de un plan calculado por nuestro motor. El vehículo 1 sale con 14,4 kilowatt-hora, el 60 % de 24 supuestos, visita 17 locales y vuelve con 2,88: justo sobre la reserva de 2,4. Si una ruta cruzara la reserva, el motor la rechaza o agrega una recarga.» | La línea se dibuja y los puntos de entrega aparecen. |
| A5 El plan, recorrido | 1:50–2:25 | Vehículo recorriendo la ruta; tarjeta descontando batería | «Así se ve el plan. El vehículo azul recorre 57 kilómetros y hace 17 entregas; miren cómo baja su batería en la tarjeta, igual que en la aplicación. El morado hace tres entregas cerca del depósito. Los dos vuelven sin recargar.» | Dejar correr 8 s. Es una reproducción del resultado guardado. |
| A6 Producto | 2:25–2:50 | Captura real del planificador | «Esto es la aplicación real. Carga el caso desde CSV o JSON, calcula qué vehículo atiende cada entrega, en qué orden y si conviene recargar, y lo muestra con la batería de cada vehículo. Un operador puede revisar el plan y ver qué se comprobó.» | **Demo opcional:** cambiar a la app con el run 6018e0f3 cargado. |
| A7 Resultado | 2:50–3:20 | 20/20 y barras de energía | «En la instancia oficial, el motor cumple las veinte entregas y vuelve al depósito. Frente a una referencia simple, que siempre va al local más cercano, usa 24,7 % menos energía modelada: 10,56 contra 14,03 kilowatt-hora. Bastó un vehículo, y el método exacto deja un margen de 0,23 % frente a la cota.» | Las barras crecen. Decir «mismos veinte clientes». |
| A8 Cómo funciona | 3:20–3:55 | Propone · Construye · Acota · Verifica | «¿Dónde entra la IA generativa? No dibuja rutas ni inventa la física. Un modelo en Amazon Bedrock mira la búsqueda y propone qué estrategia usar. Las heurísticas construyen y reparan rutas. Branch-Price-and-Cut calcula cuánto podría mejorar el plan. Y un validador independiente revisa batería, retorno y recargas antes de mostrar nada.» | Columnas en secuencia y luego la barra «Verifica». |
| A9 Evidencia | 3:55–4:25 | Escalera de tres niveles | «Separamos tres niveles. Demostrado en el modelo: entregas completas, retorno y menos energía. Estimado con factores: cerca de 1,6 kilos de CO₂ y 60 centavos de dólar menos por recorrido, con factores de Michigan. Y lo que solo un piloto puede medir: tiempo de planificación, errores evitados y adopción.» | La honestidad es una fortaleza. |
| A10 Réplica | 4:25–4:45 | Santiago y entradas reemplazables | «El mismo código corre con otra entrada: red vial de OpenStreetMap, CSV de locales y cargadores, y la flota con su consumo. Lo ensayamos en instancias sintéticas de 40 a 200 clientes. Llevarlo a Santiago requiere sus datos y calibrar el consumo.» | |
| A11 Cierre | 4:45–5:00 | Rutas dibujándose y equipo | «Proponemos un piloto de medición con un operador real: tiempo de planificación, energía frente a cómo se planifica hoy y errores detectados antes de salir. Somos Diego, en producto y experiencia, y Daniel y Lucas, en el motor de optimización. Gracias.» | Cerrar mirando al jurado. |

## Transiciones

- A2→A3: «Veamos el caso exacto que plantea CASE».
- A4→A5: «Ahora veamos ese plan en movimiento».
- A6→A7: «¿Y qué tan bueno es?».
- A7→A8: «¿Cómo lo logra?».
- A9→A10: «¿Sirve fuera de Ann Arbor?».

## Versiones

- **3 minutos:** A1, A3, A5, A7, A8 y A11. Omitir A2 (mencionar a Carla en A1), A4, A6, A9 y A10.
- **5 minutos:** la tabla completa.
- **7 minutos:** sumar la demo en vivo en A6 (60–90 s) y el respaldo «Evidencia AWS» después de A8.

## No decir

«Nuestra clienta Carla», «CASE ya usa ZMD», «ahorramos 24,7 % en la operación real», «óptimo garantizado», «funciona en Santiago», «la IA calcula la ruta», «todo en 10 segundos».

## Preguntas probables

1. **¿Por qué 14,9 kWh en la app y 10,56 kWh en el resultado?** Son ejecuciones distintas. La captura usa el run 6018e0f3 (94a4e1d, 0,2 kWh/km, 10 s, gap 15,3 %). El benchmark publicado usa main@5d8745e con 0,157 kWh/km y gap 0,23 %. Ver el respaldo «Dos ejecuciones».
2. **¿Dónde está la IA generativa?** En Amazon Bedrock, como controlador de la búsqueda. En la cohorte C, 16/16 corridas aceptaron cambios y hubo 0 respaldos. Mejora a una política fija, pero aún no a reglas locales fuertes.
3. **¿El CO₂ es real?** Es una aproximación operacional con factores de Michigan, no una medición de campo ni de Chile.
4. **¿24 kWh y la reserva son oficiales?** No, son supuestos configurables. Lo oficial es el 60 %, los dos Leaf 2013 y la instancia.
5. **¿Qué necesita CASE para un piloto?** Un operador, sus datos de red y flota, y una referencia de cómo planifica hoy.

## Datos pendientes

| Falta | Cómo medirlo | Quién podría | Afecta |
|---|---|---|---|
| Duración oficial del pitch | Confirmar con la organización | Diego | Versión 3/5/7 |
| Tiempo de planificación con operador | Piloto cronometrado con y sin ZMD | CASE + Diego | A9, A11 |
| Energía real frente a la planificación actual | Telemetría de una flota en piloto | CASE + Daniel/Lucas | A7, A9 |
| Ejecución AWS en la instancia oficial con decisión aplicada | Corrida adaptativa trazada | Daniel/Lucas | A8 (hoy usa la cohorte C) |
