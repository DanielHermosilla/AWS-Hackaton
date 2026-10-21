# Pendientes y decisiones siguientes

Actualizado el 16-10-2026. Referencia seleccionada: **main remoto `9f03027`**. Esta lista prepara la siguiente fase; no autoriza implementaciones, llamadas AWS, mensajes externos ni una nueva investigación indefinida.

## P0 · Cambian admisión, entrega o veracidad

| Pregunta o comprobación | Evidencia actual | Acción propuesta y responsable sugerido |
|---|---|---|
| ¿Qué se entrega, por qué canal y a qué hora se congela? | Taurus: 10:15; noticia UChile: mediodía; pauta: preevaluación 12:00–14:00 | Diego/organización: obtener instrucción concreta. Preparar antes de 10:15 mientras no haya aclaración |
| ¿Cuánto dura pitch/demo/preguntas y cómo prueban el software? | 4–8 finalistas y horario confirmados; minutos, conectividad y ambiente de ejecución desconocidos | Organización: confirmar duración, proyección, internet y si aceptan respaldo de ejecución grabada |
| ¿Dónde están los artefactos originales de la ejecución main con AWS aplicado? | Acta Git registra una llamada/decisión aplicada en 40 clientes; logs de esa corrida no localizados | Daniel/responsable de ejecución: recuperar `artifacts/merge-validation/` y decisiones por `run_id`; si hace falta repetir, hacerlo en la fase autorizada con cuenta/presupuesto definidos |
| ¿Se acredita la condición GenAI con evidencia anterior si AWS falla en vivo? | Uso de GenAI AWS es excluyente; la pauta no especifica prueba aceptada | Organización/equipo: confirmar mecanismo de evidencia. El fallback demuestra motor, no por sí solo uso AWS |
| ¿El paquete elegido corre con datos/red/configuración disponibles? | Main comprobado sintéticamente; acta de GraphML y caso público. Exportación vial no contiene necesariamente toda la red | Auditoría siguiente: ejecutar desde main congelado, verificar cobertura/entradas/caché y reapertura del resultado |

No pedir de nuevo qué rama presentar: Diego ya eligió main. No solicitar claves secretas para responder estas preguntas.

## P1 · Afectan puntaje y defensa

| Pendiente | Por qué importa | Evidencia o decisión necesaria |
|---|---|---|
| Bonificación +0,5 de Grupo 13 | Modifica puntaje ponderado | Confirmar si el equipo optó por desafío asignado por organización; no inferirlo del registro |
| Pauta completa y jurado nominal | Permite priorizar defensa | Pedir la pauta mencionada en el archivo y nombres/roles confirmados; no convertir mentores en jurados |
| Protocolo CASE para instancia reservada | Cambios de geografía pueden exigir otra cobertura vial | Formato exacto, red disponible, límites de cómputo y cómo se evalúa energía |
| Cobertura completa versus maximización | Un plan parcial puede ser factible y no cumplir aceptación | Conservar aclaración de Diego como criterio de preparación; documentar confirmación oficial cuando exista |
| Beneficiario e impacto medible | Impacto social pesa 25% | Identificar operación/población concreta y prueba con CASE; no usar “20 locales” como número de personas beneficiadas |
| Evidencia de utilidad y accesibilidad | UX forma parte del 15% | En la auditoría autorizada: teclado, claridad de estados, errores, lectura de batería/recarga y resultados desactualizados |
| Continuidad después del hackathon | Factibilidad/sustentabilidad pesa 20% | Responsable, cuenta AWS, red/datos, presupuesto y condiciones de traspaso |
| Límite de las afirmaciones de ahorro | No hay referencia comparable de costos/CO₂ | Mantener valores ausentes hasta contar con baseline, demanda equivalente, factores y fuentes |

## P2 · Investigación que puede esperar

- Comparación repetida, con varias semillas/instancias y presupuesto total comparable, de estándar, reglas adaptativas sin LLM y LLM. Separar obtención de incumbente, gap, costo/latencia y tasa de respuestas aplicadas. No convertir el acta de cuatro ensayos en causalidad.
- Curvas de escalabilidad sobre tamaños y dificultad distintos; incluir preparación de red, memoria, recargas y casos donde la búsqueda general realmente intervenga.
- Modelos de energía para trayectos futuros: evitar fuga de señales observadas, separar viajes/vehículos/períodos y registrar cobertura/fallback e incertidumbre.
- Tarifas, colas, disponibilidad de cargadores, curvas no lineales, degradación y replanificación en vivo: posibles extensiones, no requisitos oficiales encontrados ni capacidades ya acreditadas.
- Recuperar textos completos de referencias leídas solo por resumen si una defensa científica más profunda lo requiere. No bloquea la síntesis competitiva.

## Contradicciones y decisiones ya resueltas

| Tema | Resolución |
|---|---|
| Tres versiones de producto | Se presenta `origin/main@9f03027`; no la web antigua ni features posterior |
| Exclusión histórica del preparador | Main integra preprocesamiento con recursos; su AGENTS reemplaza la exclusión previa |
| Pyomo/Streamlit/HiGHS de la arquitectura inicial | No describen el flujo principal seleccionado: web HTML/JS y SCIP/PySCIPOpt |
| API 3.0 frente a instancia 1.0/1.1 | Son contratos distintos; perfiles `resource_paths` requieren 1.1 |
| GenAI obligatorio | Confirmado como excluyente por pauta AWS del 15-10 |
| “20 segundos” | Recurso pedagógico, no límite oficial del pitch |
| “20 nodos” | Descripción precisa y entradas: 1 base + 20 visitas + 60 cargadores |
| PDF de Descargas y PDF de checkout | Guía simple corresponde a main; se copió también la formulación completa de ese commit |
| Gap 0,5% | Meta condicionada a cota válida; no garantía universal ni sinónimo de óptimo exacto |

## Secuencia propuesta para la próxima fase

1. **Confirmar protocolo decisivo** de entrega/pitch y reunir evidencia AWS ya existente.
2. **Auditar la versión elegida:** entrada nueva, preparación vial, solución/timeout, comprobación, resultados vigentes, recarga, exportación y participación GenAI. Auditar contra reglas y contratos, sin mezclar ramas.
3. **Seleccionar pocas mejoras por impacto:** primero fallos que comprometen ejecución o veracidad; después comprensión/UX y evidencia de transferencia. Evaluar costo y riesgo antes de implementarlas.
4. **Congelar un resultado verificable:** commit, instancia permitida, configuración, supuestos, logs, estado/cotas y respaldo de demo. No ocultar si se muestra una ejecución anterior.
5. **Crear el pitch** con duración confirmada, narrativa CASE y métricas justificadas; preparar respuestas técnicas y de impacto.

La investigación solicitada termina con esta memoria. La secuencia anterior permanece propuesta hasta que Diego autorice la fase siguiente.
