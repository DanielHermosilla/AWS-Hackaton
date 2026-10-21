# ZMD Mobility · Grupo 13 · Memoria esencial

Primera consolidación y actualización: 16-10-2026, America/Santiago. **Versión de evaluación elegida expresamente por Diego: `main` remoto, commit `9f030276d6c92502dafc66eccc2ea9150ce8116f`**, contrastado mediante `git ls-remote`. El `main` local de este checkout está atrasado en `4750ac8`; no confundirlos. Este documento está disponible desde la primera etapa y se actualiza por consolidación.

## Decisión estratégica inmediata

La demostración defendible es un planificador de entregas eléctricas con restricciones de batería, recarga, retorno, comprobación independiente y una interfaz que conserva los resultados del motor. **Hay tres revisiones relevantes, con evidencia diferente:** la web de este checkout `a372d03` usa política estándar sin AWS; `main@9f03027` integra el motor avanzado y documenta una invocación Bedrock aplicada; `codex/features-implementation@bc4609e` añade editor, resultados e históricos. No se deben atribuir a main las limitaciones de la web antigua ni las funciones posteriores. [P01–P04, P08–P09]

**Decisión resuelta: se presenta `main@9f03027`.** Las capacidades adicionales de `bc4609e` quedan fuera de la versión elegida. No se han fusionado ni cambiado ramas durante esta misión.

**Hallazgo oficial del 15-10, recuperado ahora:** son condiciones excluyentes presentar prototipo funcional o demo mínima, usar IA generativa sobre servicios AWS y responder al desafío. La demostración debe acreditar la integración GenAI de `main`; no basta la web antigua ni una ejecución sin LLM. [O05]

La innovación candidata combina optimización por rutas, heurísticas y un supervisor LLM acotado. Su valor competitivo debe probarse en el problema CASE; los algoritmos y la combinación general no bastan para atribuir originalidad ni una mejora de rendimiento.

## Equipo, cliente y necesidad

- **Equipo:** ZMD Mobility, Grupo 13, según el encargo de Diego. Diego Caballero conduce producto, UI/UX, mapa y experiencia; Daniel Hermosilla y Lucas Zulueta trabajan en motor/optimización/backend. Main integra el motor de Daniel, el preprocesamiento con recursos y la web, conservando sus historias. Su instrucción vigente reemplaza la exclusión del preprocesador de la rama antigua. [P05, P08]
- **Cliente del desafío:** CASE, Centro de Aceleración Sostenible de Electromovilidad, FCFM, Universidad de Chile. Su presentación vincula pronóstico de autonomía y salud de baterías con planificación de rutas y recargas. [O04, diap. 2]
- **Usuario ilustrativo:** Carla, jefa de flota de una distribuidora sin nombre. No es un cliente real entrevistado ni un testimonio comercial. Los datos de conducción son de Ann Arbor; eso tampoco identifica un cliente empresarial. [O04, diap. 3 y notas; P05]
- **Problema:** decidir qué vehículo atiende cada entrega y cómo regresa con energía suficiente, considerando oportunidades de recarga. Una ruta corta en distancia puede ser inadecuada si no respeta batería, compatibilidad o consumo por tramo. [O04]

## Desafío y reglas de aceptación

**OFICIAL, presentación CASE:** dos Nissan Leaf 2013, 60% de SoC inicial, ambos salen y vuelven al depósito; recarga permitida; metodología libre. KPI principal: entregas cumplidas con rutas factibles. Desempate anunciado: energía y tiempo de cómputo, sin fórmula exacta publicada. Un mismo código debe ejecutarse en una instancia reservada cambiando los archivos de entrada. [O04, diap. 5–7]

La instancia pública descrita contiene **1 depósito, 20 locales y 60 cargadores**, 81 ubicaciones de servicio. La frase “20 nodos” de otras diapositivas es inconsistente con ese detalle. Los CSV de ubicaciones no proporcionan por sí solos un grafo vial o perfiles energéticos. [O04; P06]

**Discrepancia conservada:** la diapositiva y el objetivo implementado permiten maximizar cobertura; una aclaración de Diego del 14-10, conservada en la memoria local y apoyada por la transcripción de sala, exige atender todos los pedidos. Para preparar la entrega se adopta cobertura completa como objetivo de aceptación; una solución parcial factible del motor no se presentará como cumplimiento del concurso. No se cambia aquí la formulación ni se atribuye a una diapositiva una regla que no contiene. [P06]

No están fijados en el material consultado la capacidad útil de batería, una reserva porcentual obligatoria, jornada, ventanas horarias, ocupación de cargadores, límite numérico de cómputo ni criterio automático para evaluar la energía de rutas nuevas. Son supuestos/configuración o preguntas de protocolo, no reglas que podamos inventar. [O04; P06]

## Horarios y evaluación

Verificación pública del 16-10: Taurus mantiene estos horarios para hoy, en Chile. [O01]

| Hito | Hora |
|---|---:|
| Cierre del desarrollo | 10:15 |
| Preevaluación técnica | 12:00 |
| Pitch de finalistas | 15:00 |
| Ceremonia de cierre | 16:30 |

La noticia UChile del 13-10 sigue diciendo “al mediodía” y menciona tres rondas de pitch. Eso no demuestra una prórroga. El documento AWS del 15-10 confirma **preevaluación de 12:00–14:00**, cuatro áreas, **tres evaluadores por área**, puntuación independiente y **uno o dos finalistas por área**: pasa el mejor y un segundo solo con puntaje destacado. Su diagrama anuncia **4 a 8 soluciones finalistas**. ZMD compite en sostenibilidad. Duración de pitch, canal/paquete de entrega y nombres de jurados aún no confirmados. [O01–O05]

| Criterio oficial | Peso | Evidencia que conviene demostrar |
|---|---:|---|
| Innovación técnica | 25% | Originalidad del enfoque y uso creativo de GenAI sobre AWS; mostrar una decisión efectivamente aplicada |
| Impacto social | 25% | Beneficio real, medible y significativo para población objetivo; separar resultado del modelo y beneficio aún no medido |
| Factibilidad y sustentabilidad | 20% | Realismo de implementación y mantenimiento; ejecución, dependencias, costos y responsable |
| Escalabilidad | 15% | Crecimiento más allá del piloto y réplica en otras instituciones; evidencia técnica y condiciones de transferencia |
| Presentación y experiencia de usuario | 15% | Claridad del pitch/demo, interfaz usable, accesible e inclusiva |

Cada criterio se puntúa de **0 a 10, con decimales**. Existe **+0,5 sobre el promedio ponderado** para equipos que optaron por desafío asignado por organización; no está confirmado que corresponda a Grupo 13. La guía da un ejemplo de impacto: 5 puntos exige grupo identificable, magnitud y mejora concreta; 10, transformación del servicio con métricas y efecto multiplicador. La pauta completa no se enlaza en el archivo. El 60% corresponde a impacto, factibilidad/sustentabilidad y escalabilidad. [O05]

## Estado real del producto

Esta tabla describe **`main@9f03027`**. Distingue implementación, prueba fresca pequeña y mediciones anteriores declaradas.

| Capacidad | Estado confirmado en esta primera consolidación |
|---|---|
| Entrada JSON nativa y CSV/formulario | API `3.0`; admite `ProblemInstance 1.0` y `1.1`. La representación `resource_paths` requiere `1.1`, `arc_id` único y `battery_profile` |
| CSV a red | Calles mediante GraphML local y preprocesamiento con recursos; alternativa geodésica **sintética** explícita |
| Resolución | SCIP/PySCIPOpt `scip-routes`, rutas sin H, pricing, cortes, ALNS, búsqueda memética y sub-SCIP |
| CLI y web | Comparten pipeline y contratos |
| Retorno, batería, regeneración y recargas | Motor y comprobador independiente localizados; ejemplos pequeños documentados |
| Interfaz | Inicio y Plan, mapa/listas, batería, entregas, fases, tiempos y datos ausentes |
| Exportación | Instancia, resultado nativo íntegro y ejecución completa. La instancia vial exportada requiere el GraphML del servidor para reconstruirse; no es un paquete vial autónomo |
| Ejemplo de diseño | Separado del modo motor; cifras ilustrativas no son benchmark |
| Bedrock/LLM | `LLMHead` asíncrono, JSON acotado, validación y fallback; una aplicación real documentada en el caso de 40 |
| Guía avanzada | Corresponde a la versión seleccionada `main@9f03027` |
| Despliegue/operación | Local, sin autenticación ni base de datos; no acredita entrega desplegada a CASE |

Fuentes: [P07–P08, P11]. No se modifica el producto durante esta investigación.

**Fuera de la versión elegida:** editor de ubicaciones, resumen imprimible, carga histórica y conexión AWS desde el panel de `bc4609e`. No presentarlos como funciones de `main`. [P09]

## Evidencia disponible y límites

La documentación reporta ejemplos sintéticos con cuentas manuales: recarga, 2 entregas/14 kWh netos/9 kWh recargados; regeneración, 1 entrega/2 kWh. Sirven para explicar consistencia del motor, no para afirmar desempeño en la instancia oficial. El resultado conserva fases, validación, procedencia y métricas desconocidas como `null`. [P02]

Pruebas frescas de **`main@9f03027`**: **38 pruebas Python, 37 subpruebas y 105 JavaScript aprobadas**. Recorrido visible sintético: **2/2 entregas, 0,602102 kWh**, validación favorable y cero llamadas LLM. Se ejecutó desde una copia exacta aislada de Git; no es un benchmark oficial ni una nueva aceptación AWS. [P11]

El acta de `main` compara estándar/adaptativo: **20/20, 10,557741 kWh y gap 0,227424%**; **40/40, 14,566607 kWh y gap 0,283813%**. En 20, el solver termina antes de aplicar la respuesta; en 40 se documenta una decisión aplicada, pero la energía es idéntica. Una corrida por combinación no demuestra aceleración general ni causalidad. Los JSON originales de esas corridas no se localizaron en esta revisión; las cifras se atribuyen al acta Git. [P08]

El PDF solicitado ya está copiado en `referencias/modelo-matematico-branch-price-evrp-llm.pdf`, íntegro: **133.644 bytes**, SHA-256 `9b9fc11f9d4e2ab433afdbbe9e706689696b3b429a13ec3f468856a6895125c0`. El original en Descargas se conserva.

## Riesgos y narrativa inicial

1. **Confundir revisiones:** el commit elegido ya quedó fijado; preparar y presentar sus funciones y su PDF, sin mezclar artefactos de otras ramas.
2. **Condición excluyente GenAI:** acreditar uso real sobre AWS en la versión seleccionada. En el caso de 20 clientes documentado, la respuesta no alcanza a aplicarse.
3. **Geometría sin validez vial:** no mostrar líneas sintéticas como recorridos viales ejecutables.
4. **Certificado excesivo:** factibilidad, optimalidad en un conjunto de rutas y optimalidad global son afirmaciones distintas.
5. **Impacto no medido:** no publicar ahorro de emisiones, energía, costo o tiempo sin referencia comparable y alcance.
6. **Entrega incierta:** formato, ejecución del evaluador, conectividad y duración siguen pendientes. El uso de GenAI sobre AWS ya quedó confirmado como excluyente.

**INFERENCIA ESTRATÉGICA:** empezar por la decisión de la jefa de flota, demostrar entregas y retorno, explicar batería/recarga y después la tecnología que permite buscar y verificar. La contribución potencial es convertir una búsqueda matemática compleja en una decisión operativa trazable. Su efecto real en adopción, costos o emisiones necesita validación.

La siguiente fase requerirá autorización: auditoría final, selección/implementación de mejoras y creación del pitch. Esta carpeta prepara esas decisiones; no las ejecuta.
