# Diagnóstico visual para el siguiente diseñador

Diego rechazó la calidad visual de las tres propuestas. La corrección debe cambiar **composición, representación de información y ritmo**. La información puede actualizarse y afinarse, pero no es razonable reducir la tarea a reescribir títulos o cambiar la paleta.

## Qué se observó

Revisión directa de los contactos de las ocho slides principales de A-r4, B-r5 y C-r5. Inspección ampliada de A4, B2, B6 y C5. Se revisaron también las capturas originales y ocho figuras del benchmark publicado después.

Los tres decks comparten casi exactamente el mismo sistema: portada verde oscura, títulos alineados arriba, párrafos o dos columnas, cajas de flujo, cifras verdes, pie pequeño y cierre oscuro. Son tres relatos con una sola ejecución visual. La comparación anterior que hablaba de “calidad visual” describe estructura y legibilidad; no representa aceptación del usuario.

1. **El contenido ocupa cajas, pero no se convierte suficientemente en una escena visual.** A3, B4 y C3/C7 son flujos de rectángulos muy similares. El lector debe leer para entender casi todo.
2. **El espacio vacío no produce tensión ni foco.** Los márgenes son amplios, pero varias slides se sienten como un informe con mucho interlineado. Falta una relación deliberada entre sujeto, escala, recorte, movimiento de la mirada y significado.
3. **El mapa es la mejor materia visual y está contenido demasiado pronto.** A4 tiene una evidencia sólida, pero compite con grandes cifras y una cabecera dominante. C5 reduce toda la interfaz y luego explica en texto lo que una ampliación de la parada podría mostrar.
4. **La opción de impacto carece de un contexto humano o físico convincente.** A2 muestra tres cifras y A6 dos columnas. Es correcto, pero no acerca al jurado a la decisión de una flota. Una foto contextual bien elegida debe situar el problema, con su carácter ilustrativo explícito.
5. **La opción técnica presenta mecanismos distintos con una gramática indistinta.** Datos, búsqueda, checker y control AWS parecen cajas equivalentes. Se debería ver quién propone, quién resuelve y quién comprueba mediante un ejemplo concreto.
6. **B6 no hace visible qué es una cota.** El dato 15,327 % aparece grande, pero sigue siendo una definición verbal. Un intervalo de energía, con solución factible y límite inferior señalados, comunica la incertidumbre de forma directa.
7. **C no aprovecha el lenguaje del producto.** La captura debería ser protagonista. Sus textos pequeños dejan de servir como demostración al proyectar la slide. Las cajas abstractas de edición y exportación interrumpen la experiencia que se prometió mostrar.
8. **Los cierres son institucionales y repetidos.** No dejan un objeto visual memorable: una decisión, un recorrido, una comparación o un próximo experimento que el jurado pueda recordar.

Esto no requiere llenar las slides de adornos. Requiere que cada una tenga una imagen o relación visual dominante, y que el texto cumpla una función breve junto a ella.

## Tres direcciones diferenciadas

Son propuestas de dirección, no nuevas preferencias confirmadas por Diego. El siguiente diseñador puede superarlas.

| Opción | Lenguaje visual | Composición principal | Material prioritario |
|---|---|---|---|
| A · Impacto | Reportaje editorial sobre una decisión de operación | Fotografía amplia, mapas y pocas anotaciones, variación de escala | Fotos verificadas de contexto, mapa de una ejecución identificada, una comparación equivalente |
| B · Innovación | Atlas científico contemporáneo | Figuras que expliquen física, búsqueda y evidencia mediante un caso | Ruta y batería, intervalo de cotas, evolución de búsqueda, comparaciones pareadas |
| C · Demo | Presentación de producto | Pantallas reales grandes y secuencias de detalle | Capturas limpias de una misma versión/run, ampliaciones de controles, mapa y parada |

### A: una operación que necesita decidir

Abrir con contexto físico o humano, sin fingir un piloto de CASE. Reservar una composición amplia para el mapa. La escala de las cifras debe responder a una pregunta, no llenar tres columnas por costumbre. Una escena de “antes de salir” puede combinar la localización de destinos con la batería disponible; una siguiente escena muestra el plan calculado. El cierre propone una tarea concreta para probar con un operador, sin inventar testimonios.

### B: una figura que enseñe el mecanismo

Sustituir diagramas genéricos por un ejemplo visual que conserve identidad entre slides: el mismo problema y cómo cambian sus rutas, recursos y límites. Mostrar la saturación con datos correctos y el intervalo entre la mejor solución y la cota. Separar en la composición las decisiones de AWS y las comprobaciones físicas. El benchmark nuevo permite una gráfica central sobre la dependencia del comparador; no elegir únicamente el caso favorable.

### C: la pantalla hace la demostración

Una captura grande establece el producto. Luego una ampliación enfoca un control o parada, conservando su relación espacial con el mapa. Evitar mockups de portátiles o móviles que vuelven a reducir la interfaz. Si se usan transiciones, deben conectar estados reales y seguir funcionando en PDF. El espectador debe poder explicar la acción del usuario y su resultado con una sola mirada.

## Actualización de evidencia que exige cuidado

El benchmark publicado en `5d8745e` es posterior a los pitches. Aporta figuras mejores como materia informativa: ruta y batería, comparadores, demanda, flota y decisiones AWS. Son gráficos de informe, todavía no una dirección de arte para una presentación.

El nuevo Competition informa 10,55774 kWh y una ruta activa; nuestra captura de integración informa 14,862896927466371 kWh y dos rutas. **Ambos pueden ser correctos en sus respectivos ensayos. No superponer los nuevos números sobre las capturas antiguas.** Si la opción C quiere mostrar los datos nuevos en el producto, hay que cargar el resultado correspondiente y capturarlo de forma trazable. Si ese original no está disponible, usar la figura publicada y explicarlo.

El gráfico de ahorro oficial necesita una nota externa: Evaluation incorpora un acceso supuesto de 192,9 m. El gráfico de flota usa PAR2, que penaliza intentos sin cobertura; no representa tiempo de conducción. El gráfico de dinero depende de factores operacionales de Michigan y tokens, no beneficios financieros ya observados en CASE.

## Reglas de aceptación del rediseño

- El contacto debe mostrar prioridades narrativas distintas para A, B y C. Pueden compartir identidad y lenguaje de diseño: el original no exige estilos artificialmente diferentes.
- En cada slide, una sola relación visual debe dominar antes de leer el cuerpo.
- Una cifra, tabla o gráfico conserva unidad, comparador, cohorte y límite relevante.
- Las capturas se ven legibles a escala de proyección. Si importa una fila, ampliarla.
- La fotografía sitúa el relato, no aporta falsa evidencia de un piloto.
- Los mapas mantienen atribución y geografía correcta.
- Texto, gráficos, tablas y diagramas permanecen editables cuando se solicita edición. Un PNG de una slide no cumple esa función.
- Una página sin desbordamientos no prueba calidad editorial. Revisar historia, ritmo, escala y memorabilidad, además de errores técnicos.

## Evidencia de revisión

- [Contacto A](revision/contacto-A-r4.jpg)
- [Contacto B](revision/contacto-B-r5.jpg)
- [Contacto C](revision/contacto-C-r5.jpg)
- [Contacto de biblioteca](revision/contacto-biblioteca.jpg)
- [Consulta adicional a GPT en navegador](revision/CONSULTA-GPT.md)

La asesoría GPT se usó como contraste de dirección artística. No recibió las presentaciones ni verificó el producto. Sus imágenes sugeridas no se incorporaron como fuentes aprobadas.
