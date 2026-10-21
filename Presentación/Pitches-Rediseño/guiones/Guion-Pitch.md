# Guion · Pitch final ZMD Mobility

Archivo `Pitch/` (http://localhost:8765/Pitch), con respaldo en `pdf/Pitch.pdf`. Duración: **5 minutos**. Con `S` se abre la vista del orador, que muestra este texto en cada slide.

**Reparto**

| Orador | Slides | Tiempo |
|---|---|---|
| Diego | 1 → 5 (apertura → asistente y AWS) | 0:00–2:30 |
| Daniel | 6 → 9 (muchos caminos → la IA a escala) | 2:30–4:30 |
| Diego | 10 → 11 (piloto → gracias) | 4:30–5:00 |

**Idea central (inicio y cierre):** «La matemática comprueba que cada plan vuelve. La IA decide cómo buscar uno mejor.»

**Lo que el jurado tiene que llevarse:** funciona, está en AWS y la IA aporta más mientras más grande es el problema.

---

## Diego · 0:00–2:30

### 1 · ¿Alcanza la batería? (0:00–0:20)
> Son las siete y media de la mañana. Una jefa de flota eléctrica de reparto tiene veinte entregas, dos Nissan Leaf con sesenta por ciento de batería… y una sola pregunta: **¿alcanza la batería?**
> Somos ZMD Mobility, y respondemos esa pregunta.

*Pausa después de la pregunta.*

### 2 · La ruta más corta no necesariamente es la más verde (0:20–0:55)
> Este es el desafío de CASE, sobre las calles reales de Ann Arbor: un depósito, veinte locales y sesenta cargadores.
> Y aquí está el problema de **sostenibilidad**: cada tramo gasta batería, desviarse a cargar cuesta tiempo, y la ruta más corta no necesariamente es la más verde: puede gastar más energía o dejar un auto sin volver. Hoy esa decisión se toma a ojo.
> En ZMD Mobility, **la matemática comprueba que cada plan vuelve, y la IA decide cómo buscar uno mejor.**

### 3 · Demo: el plan en movimiento (0:55–1:30)
> Así se ve el plan del caso oficial. Sigan al auto azul: con cada entrega su batería baja en la tarjeta, igual que en nuestra aplicación.
> Hace diecisiete entregas, recorre cincuenta y siete kilómetros y vuelve con casi tres kilowatt-hora, sobre la reserva. El morado hace tres entregas cerca y vuelve con once.

*Dejar correr la animación. Es la reproducción de un plan guardado, no un cálculo en vivo.*

### 4 · Demo: en la aplicación (1:30–1:55)
> Y esto no es una maqueta: es nuestra aplicación. Quien planifica ve parada a parada cuánta batería queda: sale al sesenta por ciento, llega al cliente doce con cincuenta y ocho. Toca una parada y se marca en el mapa.

*Si hay demo en vivo: abrir la app publicada, pestaña «Paradas», con el plan ya cargado. No calcular en vivo.*

### 5 · El asistente y AWS (1:55–2:30)
> Y pensamos en la **accesibilidad**: no todos en una flota quieren llenar formularios. Se puede conversar con un asistente: basta escribir «usa el caso de la hackatón con tres autos al setenta por ciento», y el asistente carga el caso, cambia los parámetros y llama al motor. Las rutas siempre las calcula el motor; la IA solo traduce lo que se le pide y explica el resultado en palabras simples.
> Todo esto ya corre en AWS: la aplicación está publicada tras **Amazon API Gateway**, y la IA es **GPT-5.6 Luna sobre Amazon Bedrock**, la misma que guía la búsqueda del motor.
> ¿Y cómo encuentra el motor esos planes? Les cuenta Daniel.

*Decir «accesibilidad», «Amazon Bedrock» y «API Gateway» en voz alta: la accesibilidad es parte del criterio de presentación y UX, y el uso de GenAI sobre AWS es requisito excluyente. Pasar la palabra mirando a Daniel.*

---

## Daniel · 2:30–4:30

### 6 · Muchos caminos entre dos puntos (2:30–3:00)
> Gracias, Diego. Partimos del caso como un grafo: depósito, clientes y cargadores. Pero entre dos puntos hay muchísimos caminos por calles.
> Antes de optimizar descartamos los dominados: si un camino gasta más batería y además tarda más que otro, nunca conviene. Así, más de doscientos mil tramos de calle se convierten en seis mil conexiones útiles.

*Esperar a que los caminos dominados se apaguen. Si preguntan: el criterio es batería al salir, batería al llegar y tiempo; la distancia sola no decide.*

### 7 · El maestro elige rutas, el pricing propone mejores (3:00–3:40)
> Sobre ese grafo usamos Branch-and-Price. A la izquierda, el problema maestro: elige qué rutas usar, primero para cumplir todas las entregas y después para gastar menos energía, y le pone un precio a cada cliente.
> A la derecha, el pricing propone una ruta nueva y calcula su costo reducido: su energía menos el precio de los clientes que atiende. Si da negativo, mejora el plan y entra; si no, se descarta.
> Miren: esta entra… esta no… esta entra. Cuando ninguna ruta nueva mejora, llegamos al óptimo.

*Narrar las tres rondas a medida que aparecen. La energía baja de 14,9 a 13,4. Los valores son de ejemplo.*

### 8 · Resultado en el caso oficial (3:40–4:05)
> En el caso oficial, el motor cumple las veinte entregas y todos vuelven al depósito. Y usa un **24,7 % menos de energía** que una referencia simple que siempre va al local más cercano.
> Además sabemos cuánto falta: la cota del método exacto queda a solo 0,23 %. Es prácticamente el óptimo.

### 9 · Mientras más grande el problema, más aporta la IA (4:05–4:30)
> Y lo más interesante aparece al crecer. Mismo motor, mismo tiempo; la única diferencia es Amazon Bedrock eligiendo cómo buscar.
> Con doscientos clientes ahorra un 2 % de energía; con cuatrocientos cubre a todos el doble de rápido; y con ochocientos entrega un **30 % más de pedidos**. Mientras más grande el problema, más aporta la IA.
> Diego.

---

## Diego · 4:30–5:00

### 10 · Un piloto con una flota real (4:30–4:50)
> Por eso le pedimos a CASE un piloto con una flota real, para medir lo que todavía no sabemos: cuánto tiempo y cuánta energía ahorra en la operación diaria.
> Porque la matemática comprueba que cada plan vuelve, y **la IA decide cómo buscar uno mejor.**

### 11 · Gracias (4:50–5:00)
> Somos Diego, Daniel, Lucas y Máximo: ZMD Mobility. Gracias.

*Dejar esta slide en pantalla durante las preguntas.*

---

## Transiciones y ensayo

- **Diego → Daniel** (slide 5 → 6): «Les cuenta Daniel». Daniel empieza con «Gracias, Diego» mientras avanza.
- **Daniel → Diego** (slide 9 → 10): Daniel cierra con «Diego» y Diego retoma con «Por eso…».
- Si el tiempo aprieta, se puede recortar la slide 4 (Diego) y la frase de la cota en la 8 (Daniel).
- Si habrá demo en vivo, comprobar antes de subir que la aplicación publicada carga y tener las credenciales de acceso a mano.
- Ensayar con cronómetro: unas 130 palabras por minuto, con una pausa en cada animación.

## No decir

«ya tenemos clientes», «CASE ya lo usa», «ahorramos 24,7 % en la operación real», «lo calculamos en vivo», «la IA calcula las rutas», «funciona en Santiago», ni detalles de infraestructura detrás de API Gateway que no hayamos verificado (Lambda, EC2, VPC).

## Preguntas probables

- **¿Dónde está alojado?** — *Diego.* La aplicación está publicada en AWS, en us-east-1, tras Amazon API Gateway. La IA es Amazon Bedrock (API Converse con tool use) con GPT-5.6 Luna.
- **¿El LLM decide las rutas?** — *Daniel.* No. Elige estrategias de búsqueda; el motor y el validador deciden qué es factible. Si Bedrock no responde, el motor sigue con su política base.
- **¿Por qué 14,9 kWh en la animación y 10,56 en el resultado?** — *Daniel.* Son dos ejecuciones distintas: el plan guardado de la app, con 0,2 kWh/km, y la campaña de pruebas del 16-10, con 0,157 kWh/km. Ver el respaldo «Dos ejecuciones».
- **¿Gana siempre la IA?** — *Daniel.* En instancias grandes sí lo observamos (200, 400 y 800 clientes, una instancia por tamaño). Frente a reglas locales fuertes en instancias medianas, todavía empata o pierde (respaldo «Evidencia AWS»).
- **¿El CO₂ y el ahorro son reales?** — *Diego.* Son estimaciones del modelo con factores de Michigan. Medirlo en terreno es justo lo que pedimos con el piloto.
