# Revisión de contenido de los tres pitches

## Resolución de la revisión final

Revisión del generador actualizado, cuatro guiones, manifiesto de imágenes, resultado nativo de B y los PowerPoint exportados. La comprobación final lee directamente B/C en `validated/r5`; A conserva la aprobación anterior de r4, sin repetir su revisión. Los hallazgos P1 de la primera revisión quedaron resueltos. Las observaciones históricas que siguen abajo se conservan como registro, no como pendientes vigentes.

Los tres decks están aprobados en contenido y trazabilidad para los hashes de la tabla siguiente. La exportación C-r5 incorpora las notas corregidas C2/C6: identifica consumo supuesto y separa el ensayo AWS sintético. B-r5 traslada la regresión al respaldo 13, oculto, y usa B6 para explicar cobertura, incumbente, cota y gap del caso público. No quedan P0/P1 ni residuos de notas que bloqueen esta aprobación. No se ejecutó nuevamente el solver ni se recalculó la instancia.

### Evidencia fresca contrastada

Fuente leída directamente: `B/results/road-competition-execution.json`, SHA-256 `6e9617e61c1e3d55082c495d84ae16489aa898808e52f5bf480f806a76a82deb`, `run_id=6018e0f3-7d95-4ceb-93f2-baa9ba977807`.

| Campo | Resultado comprobado | Uso en los decks |
|---|---|---|
| Entregas | 20 de 20; fase `optimal`, cota cardinal 20 | A4, B3/B6 y C4 dicen cobertura máxima probada. |
| Energía | 14,862896927466371 kWh estimados | 14,863 kWh en texto; la captura muestra 14,9 kWh por redondeo. Ambas cifras son coherentes. |
| Calidad energética | Cota 12,58485110246041 kWh; gap 15,327064677385824 %; estado `feasible`, terminación `timelimit`, sin óptimo probado | Los decks muestran gap 15,327 % y cierre por tiempo. No dicen que se alcanzó la meta de 0,5 %. |
| Flota | Dos vehículos; 24 kWh útiles, SoC 0,6 y reserva 2,4 kWh en ambos | La capacidad y reserva se identifican como supuestos. |
| Rutas | Dos activas, con 17 y 3 entregas; cero recargas | Captura `result` y notas C5 coinciden. No se inventa recarga en esta ejecución. |
| Fuente energética | Consumo supuesto de 0,2 kWh/km; margen 0 % | A4, B3 y C4 lo distinguen del ensayo histórico anterior. |
| Comprobaciones | `feasible=true`; sin violaciones; flota, topología, entregas, batería, carga, energía y expansión vial favorables | Afirmaciones limitadas a red y modelo de entrada. |
| AWS | Política estándar, estado `disabled`, cero llamadas y cero decisiones | Se conserva “sin AWS”; A5/C6 y B7 pertenecen a otro ensayo sintético. |
| Presupuesto | 10 s, un hilo, semilla 0 | No se presenta como duración del flujo completo. |
| Tiempos registrados | Solver 10,218811833 s; petición completa 136,046122709 s; preprocesamiento vial previo 272,550721167 s | Notas y guiones separan intervalos y usan una ejecución guardada. |

La captura `result.png` se inspeccionó: 2/2 vehículos, 20/20 entregas, reparto 17+3, 14,9 kWh y cero recargas. La captura `prepare.png` muestra dos vehículos, SoC 60 %, capacidad 24 kWh, reserva 2,4 kWh, consumo 0,2 kWh/km y margen 0 %. Los cuatro hashes de originales y los cuatro hashes de imágenes derivadas del manifiesto coinciden con los archivos en disco. Las cuatro entradas comparten el `run_id` y la energía del JSON.

### Resolución de observaciones anteriores

| Observación | Resolución comprobada |
|---|---|
| B2, gráfico y guion diferentes | Corregido. Las dos curvas nativas son `[6,10,6]` y `[6,2,8]`; el guion explica saturación y aclara que ambas respetan reserva 1. |
| B7, “Par real” ambiguo | Corregido. La tabla visible dice “Par sintético, 16 clientes, 60 s”. |
| CASE y utilidad ausentes en B/C | Corregido. CASE aparece en las portadas; B8 explicita tiempo de tarea, errores y costo como medidas de piloto. |
| Escalabilidad y transferencia débiles | Corregido. B8 resume el mismo motor en 16/24/40 clientes sintéticos y el holdout 39/40; B13 conserva la regresión detallada. B8 declara red y consumo propios para otra flota. C7 añade la variante histórica de 25 entregas, tres vehículos y supuestos distintos. |
| Riesgo de mezclar captura nueva y energía histórica | Resuelto para las imágenes activas. A4/B3/C4/C5 comparten F01; el fallback de C4 ya se corrigió a 14,863 kWh en el generador. |
| C4 sin etiqueta de procedencia | Corregido. Pie visible con ejecución guardada, Ann Arbor, consumo supuesto, estándar sin AWS y cierre por tiempo. |
| Cota energética sin cumplimiento fijado | Corregido en respaldo 10: la condición aparece explícita. |
| B6/B7 desalineados con la voz | Corregido en el guion final. B6 explica F01, su máximo 20/20 y energía sin óptimo; B7 explica primero el par AWS sintético y luego el protocolo futuro. La regresión tiene guion propio en B13. |
| Notas concatenadas | Corregidas las frases señaladas. Las notas conservan fuentes y límites legibles. |
| C5 podía sugerir una recarga inexistente | Corregido. “Recarga, si existe”; las notas dicen dos rutas activas y ninguna recarga. |
| Residuos de histórico en C2/C6 y respaldo común | Corregidos en generador, guiones y notas nativas de C-r5. La fuente de C2 es el caso fresco de consumo supuesto; C6 dice expresamente que corresponde a otro ensayo sintético. |

### Archivos PowerPoint leídos

| Archivo y revisión | SHA-256 | Resultado de contenido |
|---|---|---|
| `r4/Pitch-A-Impacto.pptx` | `81903e3c87f1a2538d7bfd8589d879aea5541fbfd13027be669d469bf25f79b2` | Aprobación anterior conservada. |
| `r5/Pitch-B-Innovacion.pptx` | `a446c9887e7e3c37c819749aca7922dacd75effafb7c758f2cdeb887942937f6` | Aprobado, incluidas numeración y notas del respaldo 13. |
| `r5/Pitch-C-Demo.pptx` | `186e07c6a5be669b2c0df89a09c3473105715fd75543d98bd04dacc64de63f83` | Aprobado, incluidas las notas corregidas C2/C6. |

A/C contienen doce diapositivas y doce páginas de notas, con 9–12 ocultas. B-r5 contiene trece diapositivas y trece páginas de notas, con 9–13 ocultas. Los tres tienen ocho principales visibles. Se leyó el texto real de OOXML, no solo el generador. En B se comprobaron los dos gráficos nativos: curvas de batería en B2 y barras antes/reparado `[15,21,12,11,17,12]` / `[16,24,40,16,24,40]` en B13. Las tablas AWS conservan 16/16, dos decisiones aplicadas y energía ligeramente mayor en el modo adaptativo.

B6 muestra correctamente 20/20 probado, plan 14,863 kWh, cota global 12,585 kWh, gap 15,327 % y cierre por tiempo, con consumo supuesto y sin AWS. Sus notas referencian F01 y remiten la regresión al respaldo 13. B13 conserva “sin LLM”, semilla 101, 20 s, regresión de desarrollo y holdout de semilla 202, sin convertirlo en resultado del caso público. El guion B y el respaldo común ya reflejan trece slides, cinco respaldos y la separación B6/B7/B13.

La revisión no convierte pruebas documentadas de Bedrock en llamadas nuevas del frente C. Tampoco certifica accesibilidad, calidad visual del render ni aceptación del respaldo AWS por la organización. Es una aprobación de contenido y trazabilidad dentro de la evidencia disponible.

## Registro de la primera revisión

16-10-2026. Solo lectura de `C/build/build-pitches.mjs` y los tres guiones de `C/drafts`. Se contrastó con `evidence-brief.md`, los documentos de `main@94a4e1d` y las fuentes oficiales ya verificadas online. No se modificó el generador ni los guiones.

Estado revisado del generador: SHA-256 `f16f6b990c05cf81534ff528bfc02c0164b00dc5009180e16b1a97c11f9bde9a`. Doce diapositivas por deck: ocho principales y cuatro respaldos. `C/assets/manifest.json` aún no existía, por lo que se revisó también el contenido que aparece sin capturas.

No encontré un P0 factual ya materializado. Hay cuatro correcciones P1 de contenido y una condición P1 de cierre al incorporar capturas. La revisión no aprueba todavía la correspondencia imagen/cifra/ejecución, porque las imágenes frescas siguen pendientes.

## Hallazgos concretos

| Prioridad | Diapositiva y ubicación | Defecto observado | Cambio preciso recomendado |
|---|---|---|---|
| P1 | B2. Generador, líneas 233–253; `GUION-B-INNOVACION-TECNICA.md`, B2, líneas 31–53 | El gráfico y el guion describen ejemplos diferentes. El gráfico usa batería `[6,10,6]` y `[6,2,8]`, capacidad 10, reserva 1 y consumos `[-6,+4]` / `[+4,-6]`: ambos recorridos son factibles y demuestran saturación/orden. El guion narra consumir 6 y recuperar 5, que produce `[6,0,5]` y viola la reserva. Al señalar el gráfico, el expositor afirmaría una caída a cero que no existe. | Conservar el gráfico actual y reescribir B2 oral: “Con seis kWh, regenerar seis primero satura en diez; consumir cuatro después deja seis. Invertir el orden baja a dos y termina en ocho. El saldo agregado es igual, pero la energía efectiva cambia”. Conservar la reserva como restricción general. Cambiar el texto lateral a “La saturación y el orden pueden cambiar la factibilidad y la energía efectiva”, porque este ejemplo no cambia la factibilidad. Alternativa válida: sustituir el gráfico por `[6,0,5]` y su línea de reserva, conservando el guion. |
| P1 | B7. Generador, línea 294 | El encabezado “Par real con Bedrock” no identifica en pantalla que el caso es sintético, de 16 clientes y 60 s por modo. “Real” puede leerse como operación o datos logísticos reales. La ejecución AWS sí fue real; la instancia no es el caso público. Las notas contienen el alcance, pero la tabla principal no. | Encabezado: “Caso sintético · 16 clientes”. Pie visible: “60 s por modo · llamadas reales a Bedrock · una ejecución por modo”. Mantener 16/16, 62,678/62,736 kWh y dos decisiones. No rotularlo solamente “datos reales”. |
| P1 | B1 y C1; B8. Portadas en líneas 232 y 308; cierre B en líneas 299–304 | En los cuerpos de B y C, CASE no aparece hasta el cierre. B tampoco identifica claramente al usuario beneficiario ni una mejora operacional que medir: su cierre propone auditoría, pero no explica qué tarea mejora para quién. La variante técnica puede concentrarse en innovación, pero la rúbrica mantiene impacto 25 % y respuesta al desafío como condición excluyente. C sí desarrolla la tarea del operador y métricas en su guion final; necesita anclar desde el inicio la institución y el problema. | B1, subtítulo: “Para CASE: planificar entregas y retorno de una flota eléctrica”. C1, subtítulo: “Una demostración para quien planifica una flota eléctrica en el desafío CASE”. En B8 añadir una frase oral y visible breve: “Piloto propuesto: medir tiempo de revisión y errores detectados por el operador”. Esto conserva la identidad técnica sin añadir una diapositiva. No atribuir mejoras ya medidas. |
| P1 | B8 y C7/C8; secuencia principal | La escalabilidad queda indirecta en B, donde se ven 16/24/40 casos sintéticos sin extraer el aprendizaje de reutilización; en C solo se muestran acciones de un caso. Ambos dejan condiciones de transferencia y mantenimiento principalmente en notas/backups. La pauta asigna 15 % a escalabilidad y 20 % a factibilidad/sustentabilidad; una interfaz configurable, por sí sola, no demuestra crecimiento ni continuidad. | B8 o pie de B6: “Mismo motor en 16, 24 y 40 clientes sintéticos; un caso nuevo quedó parcial”. En C7 o C8: “Mismo pipeline; variante documentada de 25 entregas con tres vehículos y supuestos distintos”. Acompañar con “Otra operación requiere red, energía y configuración verificadas”. Reservar una frase de cierre para responsable, cuenta AWS y costo por acordar. No convertir 20/25 en comparación pura de escalamiento o ahorro: cambiaron flota y supuestos. |
| P1, condición de cierre | A4 y C4 al crear `assets/manifest.json`. Generador, líneas 189–203 y 334–345 | A4 mantiene `20/20` y `13,531 kWh` fijos aunque se inserte cualquier imagen con clave `result`. C4, con la misma clave, retira sus cifras de texto pero conserva notas/guion del ensayo histórico. Si B entrega una ejecución nueva, una sola sustitución de imagen puede producir discrepancia entre captura, cifra, fuente y relato. Actualmente no hay manifiesto y el error todavía no está materializado. | Antes de exportar la versión final, cotejar imagen, `run_id`, revisión, instancia, política, energía y estado. Si la captura es nueva, actualizar de forma conjunta A4/C4, pies, notas y guiones. Si se conserva el ensayo histórico, rotular “Ejecución documentada anterior · estándar · sin AWS”. La evidencia de A5/C6 debe seguir con identidad propia. |
| P2 | C4, variante sin captura, líneas 335–344 | La pantalla muestra 20/20 y 13,531 kWh, pero su pie es una instrucción al expositor (“Si se usa el respaldo, anunciarlo…”), no una etiqueta de procedencia. El guion oral sí distingue el ensayo, pero la slide de respaldo puede verse aislada. | Sustituir el pie por información al jurado: “Ensayo documentado con histórico EV · Ann Arbor · estándar, sin AWS · máximo de entregas probado; energía sin óptimo exacto”. Mantener las instrucciones de uso en notas. Si entra captura nueva, usar su procedencia real. |
| P2 | Respaldo común 10, “Pricing, cotas y gap”, línea 142 | “Una solución factible aporta una cota superior de energía” omite que esa afirmación corresponde al nivel de entregas fijado. Una solución parcial de menor consumo no aporta automáticamente una cota superior para el problema que exige mayor cobertura. Las diapositivas 3/9 dan contexto, pero el respaldo puede abrirse directamente en preguntas. | Escribir “Para el cumplimiento fijado, una solución factible aporta una cota superior de energía”. Mantener la advertencia del pool restringido. La fórmula del gap con denominador `max(abs(U), 1e-10)` sí coincide con `route_solver.py`; no necesita corrección. |
| P2 | B6/B7 y sus guiones | B6 oral ya explica el par 16/16 con y sin LLM, mientras su slide solo muestra la regresión. B7 sí contiene la tabla del par, pero su guion se dedica enteramente al protocolo futuro de tres políticas. No es falsedad numérica; la voz y el objeto señalado quedan desplazados una diapositiva. | B6: terminar tras la regresión y el holdout 39/40. B7: dedicar primero una frase a la tabla (“Misma cobertura; ligeramente mayor energía con LLM en un par”) y después pasar a las tres políticas futuras. No duplicar la explicación del mismo par en ambas. |
| P2 | Notas nativas, especialmente C6/C7/C8; generador, líneas 362, 374 y 381; algunas entradas de `sources` | Hay frases concatenadas como “EnsayoAWSseparado: abrirregistrooriginaldelasdecisionesdocumentadas…”. Afectan la lectura de notas editables y pueden volver ambiguas cifras juntas, como “clustered20239/40”. Las fuentes están presentes, pero no todas son legibles como instrucciones de presentación. | Reponer espacios y puntuación en todas las notas y referencias antes de exportar. Ejemplo: “Ensayo AWS separado, 16 clientes sintéticos. Mostrar el registro original o una ejecución fresca identificada de B”. Mantener fuentes/alcances, sin agregar razonamiento privado ni credenciales. |
| P2 | C5, variante sin captura y texto lateral con captura, líneas 348–358 | “Visitas y recargas” y “batería y recarga” pueden parecer descripción de una recarga efectivamente presente en la ruta que se abre. El guion contempla que el caso público no recargue, pero la slide no conserva esa condición. | Mientras no se seleccione una ruta con recarga comprobada, usar “Visitas y batería” y “recarga, si existe”. Si se muestra el caso sintético de recarga de B, rotularlo como otra ejecución con datos propios. |

## Cobertura de rúbrica en el material actual

Esto es una revisión de cobertura, no una predicción de puntaje.

| Deck | Innovación y AWS | Impacto | Factibilidad y continuidad | Escalabilidad | Presentación y UX |
|---|---|---|---|---|---|
| A | A5 muestra una tarea concreta y dos decisiones; separa el caso AWS. | A2 identifica el usuario; A6 distingue resultado técnico y beneficio por medir. | A7 declara operación local y condiciones de piloto. | A7 explicita entradas reemplazables; tiene límite geográfico y de medición. | Flujo entendible, sujeto a capturas correctas y legibles. |
| B | B4–B7 son sólidos después de corregir la etiqueta del par. | Débil en la secuencia principal: falta usuario y mejora operacional medible. | Arquitectura y límites técnicos presentes; mantenimiento queda principalmente en notas. | Evidencia de tamaños visible en B6, pero falta explicar el alcance y transferencia. | Buen soporte técnico; falta al menos un resultado del operador que ancle la utilidad. |
| C | C6 conserva AWS como ensayo distinto del caso estándar. | C1 plantea una tarea; C8 oral ofrece medidas de piloto. CASE entra tarde. | C7 declara entorno local y red requerida; el guion añade condiciones. | No hay evidencia de mayor demanda/flota en la secuencia principal. | Es el deck más orientado al flujo; pendiente cotejo de estados y capturas frescas. |

## Aspectos correctos que no deben perderse

- A4 distingue energía estimada, ensayo histórico y ausencia de AWS. A5 indica caso sintético de 16 clientes/60 s y ausencia de mejora energética.
- B6 atribuye la ganancia al solver sin LLM, conserva el holdout 39/40 y declara que ninguno de los seis casos cerró energía al 0,5 %.
- La tabla del par LLM usa cifras coherentes. Redondear 62,678266 a 62,678 y 62,735580 a 62,736 kWh es correcto.
- Los respaldos distinguen factibilidad, máximo de entregas y energía, y rechazan que un pricing interrumpido pruebe ausencia de columnas.
- No se atribuye al equipo la invención de BPC/ALNS ni prioridad mundial en LLM + EVRP.
- No se publican ahorros de CO₂, tiempos, costos ni adopción inexistentes. Los pilotos se describen como propuestas.
- Los guiones mantienen cinco minutos como supuesto de trabajo y ofrecen recortes; no lo presentan como regla oficial.

## Cierre de la revisión

La prioridad es sincronizar B2, etiquetar B7 y dar a B/C un anclaje temprano en CASE y una evidencia breve de escalabilidad. Después, al recibir material de B, deben revisarse conjuntamente números, capturas, notas y guiones: una imagen fresca no hereda la validez de una cifra histórica.

Esta revisión evalúa exactitud y narrativa. No sustituye inspección visual del render, validación de archivos PowerPoint ni pruebas funcionales de las interacciones descritas.
