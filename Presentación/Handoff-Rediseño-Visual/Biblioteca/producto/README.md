# Recursos reales del producto

Esta carpeta reúne **19 recursos de interfaz y marca**, **8 gráficos publicados en SVG y PNG**, datos para reconstruir figuras y las fuentes editables de los pitches existentes. No contiene una nueva propuesta de presentación ni una ejecución nueva del solver.

El problema señalado por Diego es la **calidad visual y la forma de mostrar la información**. Estas imágenes son materiales de trabajo. Su disponibilidad no justifica pegar muchas capturas pequeñas en una diapositiva.

- [Catálogo visual](CATALOGO.html)
- [Diagnóstico visual y dirección de rediseño](DIAGNOSTICO-VISUAL.md)
- [Manifiesto con dimensiones, procedencia, usos y límites](manifest.json)
- [Consulta real a GPT en navegador](revision/CONSULTA-GPT.md)
- [Fuentes editables y datos](editables/LEEME.md)

## Elegir la evidencia correcta

| Familia | Qué acredita | Qué no se debe mezclar |
|---|---|---|
| `assets/ui-94a-*` y `recorte-94a-*` | Capturas de producto guardadas en la campaña de integración. El resultado vial principal es `6018e0f3-7d95-4ceb-93f2-baa9ba977807`, base `94a4e1d`: 20/20, dos rutas, 14,862896927466371 kWh, consumo supuesto 0,2 kWh/km, sin AWS. | No poner sobre ese mapa la cifra de 10,55774 kWh del benchmark posterior. No llamarlo cálculo en vivo ni energía medida en vehículos. |
| `assets/ui-be228a4-*` | Caso sintético guardado de 8 clientes, 2 vehículos y 5 recargas, sin geometría GPS. | No unir esos indicadores al mapa de Ann Arbor. |
| `benchmarks-5d8745e/` | Figuras de la campaña documentada de 436 corridas, publicada en `main@5d8745e`. Cada cohorte conserva su versión experimental. | Publicación no significa nueva medición sobre todo el código actual de `main`. Los pilotos, errores y repeticiones no son instancias independientes. |
| `assets/marca-*` | Logo 44, “Batería en marcha”, aprobado el 15-10-2026. | No redibujar el símbolo ni presentarlo como nivel de batería. |

En el run vial de la interfaz se comprobó el máximo de entregas. La energía terminó por tiempo, con gap 15,327 %. La batería útil de 24 kWh y la reserva de 2,4 kWh son supuestos. Ann Arbor es la localización de los datos, no Santiago ni una operación real de CASE.

El archivo `ui-94a-historico-cargado.png` prueba la carga y configuración del histórico. **La preparación posterior de ese ensayo no respondió en 900 s.** Su aspecto no acredita una corrida histórica finalizada.

## Selección para cada opción

**A, impacto:** fotografía contextual de la biblioteca general, un mapa grande y una comparación energética comprensible. Para el nuevo gráfico `official-energy`, conservar que la referencia es una inserción greedy para la misma demanda y que AWS no aplicó decisiones. Los ahorros de energía son del modelo. CASE todavía no aporta una medición de utilidad con operadores.

**B, innovación:** `competition-route-battery`, `llm-comparator-effect` y un ejemplo de decisión de AWS. Conservar comparadores fuertes y resultados adversos. C muestra ventaja frente a la política fija, pero no una ventaja media sobre las reglas locales. La demo D de 200 clientes se eligió a posteriori, las reglas igualan su energía y el gap final es 41,32 %.

**C, producto:** empezar por `ui-94a-mapa-20-20` o producir una captura nueva y trazada de la versión que realmente se demuestre. Usar un detalle legible por momento: configurar, revisar un plan, inspeccionar una parada, conservar el resultado. Las capturas no sustituyen una demo viva anunciada como tal.

## Marca y atribuciones

El SVG conserva trazados y proporciones; el PNG sirve para programas que no admiten SVG. La variante inversa requiere un fondo oscuro estable. No recortar ni estirar el logo. El nombre Manrope convertido a trazados no exige instalar la fuente para publicar el SVG.

Se conserva [la documentación original de marca](fuentes/MARCA-ORIGINAL.md) como antecedente. Su frase “CASE es la empresa del desafío” es imprecisa: **CASE es el Centro de Aceleración Sostenible de Electromovilidad de la FCFM de la Universidad de Chile**. No propagar esa frase al pitch.

Las capturas de mapas incorporan atribución a MapLibre, OpenFreeMap y OpenStreetMap. Si un recorte la elimina, restaurarla de manera legible en la slide o en el formato de créditos que corresponda. No presentar la cartografía como diseño propio.

## Alcance de la revisión

Se vieron los contactos de las 24 slides principales de A-r4, B-r5 y C-r5, cuatro slides ampliadas, capturas originales seleccionadas y los ocho gráficos nuevos a resolución legible. Los tres contactos son un instrumento de diagnóstico, no una versión editable de las slides. El PowerPoint nativo sigue en `Presentación/Pitches/`.

Esta carpeta pesa aproximadamente 8 MB. Se verificaron archivos, hashes, dimensiones, legibilidad de las fuentes elegidas y correspondencia de datos. No se llamó a AWS, no se ejecutó el solver y no se cambió software.
