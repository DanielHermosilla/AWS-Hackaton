# Evaluación y estrategia · ZMD Mobility · Grupo 13

Actualizado el 16-10-2026. Versión elegida por Diego: **`main@9f03027`**, verificada contra el remoto. Las recomendaciones son **INFERENCIAS ESTRATÉGICAS**; las reglas proceden del documento AWS del 15-10, descubierto durante esta misión. IDs y enlaces en [FUENTES.md](FUENTES.md).

## Lo que exige la evaluación

El archivo oficial [Proceso de evaluación](referencias/proceso-evaluacion-oficial-2026-10-15.pptx), diapositivas 3–4, aporta información que faltaba en las páginas generales. [O05]

| Aspecto | Regla publicada |
|---|---|
| Condiciones excluyentes | Prototipo funcional o demo mínima; uso de IA generativa sobre servicios AWS; solución que responde al desafío |
| Áreas | Salud, Educación, Ciudadanía Digital y Sostenibilidad; competencia dentro del área |
| Evaluadores | Tres por área, con puntuación independiente |
| Finalistas | Pasa el mejor de cada área; un segundo solo si alcanza puntaje destacado. El diagrama de la diapositiva 2 anuncia 4 a 8 soluciones |
| Escala | 0–10 por criterio, admite decimales |
| Bonificación | +0,5 sobre promedio ponderado para equipos que optaron por desafío asignado por organización |
| Preevaluación | Día 3, 12:00–14:00 |

La bonificación de Grupo 13 es **DESCONOCIDA**. No deducirla del número de grupo ni del registro en C-1. Tampoco inventar promedio entre jueces, redondeo, tope después de bonificación, umbral para el segundo finalista o desempate general: el archivo no los especifica.

La condición AWS exige uso de GenAI sobre sus servicios. **No dice literalmente que deba mejorar energía ni que una decisión de tuning deba aplicarse.** Mostrar una llamada y sus efectos reales es nuestra recomendación para acreditar un uso sustantivo. El tipo concreto de evidencia aceptada sigue siendo una cuestión de protocolo.

Taurus conserva cierre de desarrollo 10:15, pitch finalistas 15:00 y ceremonia 16:30. La noticia UChile mantiene “mediodía”; el documento nuevo precisa preevaluación, pero no resuelve ese corte. La duración del pitch sigue sin confirmar. El recurso “Tienes 20 segundos” es un video pedagógico compartido por AWS, **no un nuevo límite del pitch**. [O01–O03, O05–O06]

## Cómo competir con la rúbrica

| Criterio y peso | Interpretación oficial del 15-10 | Traducción al desafío CASE |
|---|---|---|
| Innovación técnica · 25% | Originalidad del enfoque y uso creativo de GenAI sobre AWS | Explicar la adaptación de control LLM a un motor EV y demostrar qué decide, con qué límites |
| Impacto social · 25% | Beneficio real, medible y significativo para población objetivo | Identificar al operador y beneficiarios finales; distinguir plan factible de mejora social medida |
| Factibilidad y sustentabilidad · 20% | Realismo de implementar y mantener en el tiempo | Ejecución transferible, infraestructura/datos requeridos, costo y responsabilidad de continuidad |
| Escalabilidad · 15% | Crecer más allá del piloto y replicar en otras instituciones | Variar instancias sin cambiar código y explicar qué debe adaptar otra flota |
| Presentación y experiencia de usuario · 15% | Pitch/demo claros e interfaz usable, accesible e inclusiva | Un operador entiende estado, supuestos, límites y próximos pasos; la claridad es evidencia evaluable |

La pauta ofrece un ejemplo de impacto: 0 sin beneficiario/impacto concreto; 5 con grupo identificable, magnitud y mejora concreta; 10 con transformación del servicio, métricas y efecto multiplicador. No extrapolar una escala inventada a los otros criterios. Los niveles intermedios y pauta detallada se mencionan, pero no aparecen completos. [O05]

La suma ponderada anunciada permite razonar sobre prioridades:

`0,25·innovación + 0,25·impacto + 0,20·factibilidad + 0,15·escalabilidad + 0,15·presentación/UX`.

Subir un punto en impacto vale lo mismo que subir uno en innovación. Es una derivación aritmética, no una predicción del puntaje. No asignamos una “nota ZMD” sin evaluación independiente.

## Matriz de capacidad, evidencia y prioridad

P0: puede comprometer admisión o veracidad de la demo. P1: alto valor antes de presentar. P2: mejora posterior si el tiempo permite. **No es un encargo de implementación.**

| Criterio | Funcionalidad de main | Evidencia | Fortaleza | Debilidad | Mejora potencial | Prioridad |
|---|---|---|---|---|---|---|
| Innovación | `LLMHead`, políticas validadas, BPC/heurísticas y checker | Código inspeccionado; acta 40 clientes con una decisión aplicada [P08, M] | GenAI tiene un papel concreto sin cambiar la física | Falta recuperar logs originales; no hay ventaja causal | Preparar evidencia de una llamada válida, campos efectivos y comparación honesta | P0 |
| Impacto | Plan de entregas, batería, recargas, mapa y salida reproducible | Flujo fresco pequeño; acta pública 20/20 [P08, P11] | Responde a una decisión que CASE plantea explícitamente | Sin prueba con operadores ni ahorro observado | Identificar beneficiario y medir tarea/errores con CASE; hoy delimitar resultado y potencial | P1 |
| Factibilidad | Retorno, validación por tramos, fallback, CLI/API compartidos | Tests y código; cuatro corridas documentadas [P08, P11] | Casos factibles y fallos conservan estados | Entorno local, dependencia GraphML/AWS, protocolo evaluador incompleto | Ensayar desde el commit elegido; preparar dependencias, datos permitidos y contingencia | P0 |
| Escalabilidad | Instancias parametrizadas, compresión, caché y 40 clientes | Acta 20/40; lógica sin IDs fijos [P08, M] | Misma implementación cambia demanda | 40 incluye 20 puntos sintéticos; no es estudio de flotas grandes | Mostrar alcance exacto y costo de preparar red; reservar curvas de rendimiento para después | P1 |
| Presentación/UX | Inicio/Plan, unidades, rutas, datos ausentes y exportación | Recorrido real, 105 pruebas JS [P11] | Unifica decisión y trazabilidad | No se certificó accesibilidad; algunos mensajes técnicos pueden confundir | Ensayo con teclado, lectura de batería/estado y una secuencia corta de demo | P1 |

## Qué mostrar, qué evitar y cómo responder

| Criterio | Momento de demo recomendado | Afirmación que debe evitarse | Pregunta difícil | Historia competitiva |
|---|---|---|---|---|
| Innovación | Evento de búsqueda, propuesta LLM, cambios aceptados y estado del solver | “Inventamos BPC”, “primera IA para EVRP”, “LLM garantiza óptimo” | ¿Qué aporta frente a ALNS adaptativo o presets sin LLM? | El aporte es la adaptación controlada, trazable y medible al problema CASE |
| Impacto | Cobertura y una decisión de recarga/retorno que el operador puede revisar | “Reducimos X% CO₂/costo” sin referencia; Carla como cliente real | ¿Quién se beneficia y qué mejoró hoy? | Hoy hay un resultado del modelo; el siguiente piloto mide utilidad y adopción |
| Factibilidad | Mismo `run_id`, checker, red y supuestos; resultado exportado | “Listo para producción”, “batería real garantizada” | ¿Qué pasa sin AWS, sin internet, con otra red o con timeout? | Conserva el incumbente si existe y declara cuando no encontró solución, junto con sus límites |
| Escalabilidad | Otra instancia o resultado documentado 40 con su procedencia | “Escala a cualquier tamaño”, “4 s totales” omitiendo preparación | ¿Qué crece en memoria/tiempo y qué necesita otra institución? | Código reutilizable, datos reemplazables y límites explícitos |
| Presentación/UX | Recorrido de un vehículo, batería de llegada, pendiente y descarga | “Accesibilidad certificada” por pasar tests | ¿Una persona no técnica detecta un resultado obsoleto o incompleto? | La interfaz hace comprensible lo que el optimizador sabe y lo que no sabe |

En `main` no están el editor de ubicaciones, la nueva carga histórica ni el resumen imprimible de `bc4609e`. No prepararlos como parte de la demo seleccionada. La calibración descriptiva eVED del pipeline/CLI de main tampoco equivale al estimador por calle desarrollado posteriormente. [P08–P09]

## GenAI: evidencia de admisión y diferenciación

El acta de main registra una diferencia útil para escoger evidencia: en 20 clientes la resolución terminó antes de aplicar la respuesta; en 40 se aplicó una decisión. En ambos tamaños estándar y adaptativo obtuvieron la misma energía. No ocultar el caso pequeño ni presentar el uso del LLM como causa de la calidad alcanzada. [P08]

La evidencia ideal para la revisión posterior combina: commit e instancia, proveedor AWS/modelo configurado, respuesta validada, cambios aceptados/rechazados, momento de aplicación, etapas efectivamente ejecutadas, resultado, cotas, latencia y costo cuando exista tarifa verificada. Una captura del código Bedrock acredita integración localizada; una llamada aceptada acredita acceso; una política aplicada acredita efecto en el mecanismo. **Ninguna de las tres, sola, demuestra mejora.**

Si la cuenta falla en la demo, el fallback permite seguir mostrando el motor, pero esa ejecución por sí sola no acredita la condición excluyente de uso GenAI. Conviene conservar evidencia real anterior y confirmar que la organización la acepta. No se invocó AWS ni se modificaron credenciales durante esta investigación.

## Jurado y perspectivas

**Confirmado:** tres evaluadores por área en preevaluación; no se localizaron sus nombres. No se conoce si los jueces finalistas son los mismos. Las personas citadas como autoridades, organizadores, representantes CASE o empleados AWS no se anuncian como jurados. [O02, O05, O07]

El PPTX CASE identifica a Diego Troncoso como expositor y a Jorge García Bustos y Bruno Masserano como contactos. El sitio institucional presenta a Marcos Orchard como director con experiencia en baterías/autonomía/ruteo. Son interlocutores relevantes, **no jueces confirmados**. [O04, O09]

| Perspectiva posible, no identidad confirmada | Pregunta para preparar | Evidencia/respuesta necesaria |
|---|---|---|
| Investigación operativa | ¿La cota sigue siendo válida con pricing incompleto? | Diferenciar maestro restringido, cota global alternativa y estado de cada fase |
| Electromovilidad | ¿Qué pasa con regeneración, carga parcial, degradación e incertidumbre? | Perfiles y checker; capacidad/energía deterministas como supuestos; incertidumbre no resuelta |
| AWS/nube | ¿Dónde ocurre la inferencia y qué pasa cuando falla? | Converse/Bedrock, trazabilidad, límites, fallback y cuenta habilitada |
| IA | ¿Por qué un LLM y no reglas o un configurador clásico? | Hipótesis aplicada, catálogo de acciones, prueba funcional y experimento pendiente |
| Software | ¿Se ejecuta el mismo código con entradas nuevas? | CLI/contrato, dependencias, red y configuración identificadas; exportación reproducible |
| Impacto social | ¿Qué mejora para quién y cuántas personas? | Beneficiario identificable; no extrapolar 20 locales de una instancia a población beneficiada |
| Industria | ¿Quién mantiene datos, accesos, cuenta y costos? | Plan de responsabilidades y presupuesto de continuidad por acordar |
| UX | ¿Puede detectar un plan inválido, viejo o incompleto? | Estados visibles, lectura de resultados, listas útiles si falla el mapa |

## Investigación de pitch: decisiones posibles

Se revisaron tres fuentes pertinentes:

1. **Recurso compartido en este evento:** video eduCaixa *Elevator pitch. Tienes 20 segundos*, enlazado por Carla el 15-10. Transcripción automática recuperada, no audición cotejada. Recomienda ir al punto, captar atención y formular una petición concreta. Su contexto es financiación: **no trasladar** la presión por sonar seguro a funciones pendientes ni adoptar sus cifras de ejemplo. No fija tiempo de exposición aquí. [O06]
2. **AWS Public Sector, cómo organizar un hackathon virtual:** recomienda reservar tiempo para preparar el resultado y una demo que funcione. Su ejemplo de video de 2–3 minutos pertenece a otros eventos; no es regla de Chile 2026. [N01]
3. **AWS, organización de un pitch deck:** recomienda aclarar problema, destinatario y solución en términos simples. La parte de inversión, mercado y petición de capital no gobierna este hackathon social. [N02]

**Síntesis adaptada, no pitch definitivo:**

- Abrir con la decisión concreta: asignar entregas y regresar con energía suficiente. El problema se entiende antes de nombrar algoritmos.
- Mostrar pronto un resultado auténtico de la revisión elegida: entregas, batería, recarga y estado. Etiquetar cualquier respaldo grabado como ejecución anterior.
- Explicar la tecnología por responsabilidades: heurísticas proponen rutas, búsqueda matemática aporta cotas, IA propone estrategias y checker comprueba física.
- Dedicar espacio al beneficio para CASE y a lo necesario para continuar. La complejidad del solver no sustituye impacto ni mantenibilidad.
- Separar dos niveles: jurado generalista ve decisión/resultado/beneficio; técnico puede examinar formulación, pricing, dominancia, cotas y control LLM.
- Preparar una secuencia modular, recortable cuando se confirme la duración. No diseñar todavía una cantidad de diapositivas ni un guion definitivo.
- Ante una limitación, explicar el alcance y la prueba necesaria. No convertir “no medido” en cero ni en promesa.

Una demo útil puede cubrir entrada → resultado → una ruta/batería → participación AWS → estado/cota → utilidad y continuidad. Es un criterio de selección de evidencia, no una implementación ni una presentación ya producida.

## Traspaso y sustentabilidad

Los prototipos ganadores serán entregados a las instituciones, con apoyo inicial de créditos AWS. No se publican monto, cuenta receptora, vigencia particular, mantenimiento ni licencia del repositorio. Los términos generales de créditos tienen saldo, elegibilidad y vencimiento; no equivalen a operación gratuita indefinida. Los términos del evento no prueban por sí solos obligación de repositorio público ni autorización para distribuir datos. [O01–O03, O10–O11]

**Propuesta para la fase siguiente:** versión congelada, instrucciones reproducibles, esquema de entrada/salida, ejemplo sintético, dependencias, origen/licencias, datos/red requeridos y registro de supuestos. Acordar con CASE responsable técnico, cuenta y presupuesto. No prometer despliegue productivo, soporte indefinido ni cesión de derechos que el equipo no controla.

Las preguntas pendientes y el orden de auditoría están en [PENDIENTES.md](PENDIENTES.md). No se enviaron consultas a terceros ni se ejecutó la fase siguiente.
