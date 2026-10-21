# CASE — información esencial de la presentación en sala

**Vigencia, 14-10-2026:** la presentación y sus originales se conservan como evidencia. Para fase y pendientes actuales usar [CONTEXTO](../../AWS-Hackaton/docs/CONTEXTO.md) y para datos [DATOS](../../AWS-Hackaton/docs/DATOS.md). Los archivos CASE y accesos ya se recibieron; recomendaciones técnicas de este informe son históricas, no decisiones aprobadas.

Actualización 14-10-2026. Fuente: fotos 2–7 y transcripción aportadas por Diego; originales en `evidencia-sala-14oct/`. Refina el alcance anteriormente propuesto. La foto 1 es HLF/oftalmología y no pertenece a CASE. No se contrastó el texto con audio.

## Problema y usuario

Una jefa de flota de reparto necesita decidir qué vehículo visita cada local y en qué orden, incorporando energía y recargas. La incertidumbre de autonomía la lleva a acortar rutas, dejar entregas o volver al diésel. El consumo depende de ruta, pendiente, velocidad y auxiliares. La solución debe dar confianza operativa y hacer visible la factibilidad.

## Instancia presentada por CASE

- **Flota:** dos Nissan Leaf 2013; SOC inicial **60% cada uno**. La capacidad útil, SOH y curva de carga no se especifican en estas fotos; no deducirlos del modelo/año.
- **Inicio y término:** ambos vehículos en el mismo centro de distribución; retorno requerido.
- **Clientes:** 20 locales por visitar. El grafo público muestra además **60 puntos de recarga**: 12 rápidos (>=50 kW) y 48 lentos (<50 kW), con potencias de 6,2 a 400 kW. La potencia del cargador no equivale a potencia absorbida por un Leaf.
- **Objetivo principal:** maximizar entregas cumplidas con rutas factibles; ningún vehículo queda sin batería.
- **Desempate:** menor energía total y menor tiempo de cómputo. Confirmar orden/regla exacta entre ambos; no inventar una suma ponderada como criterio oficial.
- **Metodología libre:** modelos y algoritmos a elección. No se impone machine learning, reinforcement learning ni un solver específico.

“Red de 20 nodos” en una diapositiva no equivale a 20 vértices totales: otra detalla 20 locales, 60 cargadores y un depósito. Confirmar esquema/IDs reales en los archivos, no crear una matriz 20x20 por esa frase.

## Datos y evaluación: lo que cambia el desarrollo

**Archivos recibidos el 14-10:** ver [perfil vigente](../../AWS-Hackaton/docs/DATOS.md) (schema, conteos y discrepancias). **eVED**, registros reales de Ann Arbor, Michigan: GPS, velocidad, SOC, corriente, voltaje, pendiente y entorno vial; más nodos de la instancia y características del vehículo. La frase anterior de “archivos todavía no aportados” correspondía a la etapa previa a la recepción y queda superada.

Dos grafos: **público** para desarrollar/calibrar/probar y **reservado** para evaluación final, con el mismo formato y distinta ubicación de depósito, clientes y cargadores. La organización ejecutará **el mismo código cambiando únicamente archivos de entrada**. Por tanto, rutas, coordenadas, IDs y ubicaciones deben venir de datos; no ajustar el algoritmo solo al dibujo público.

**Penaliza o invalida:** no retornar al depósito o llegar a batería insuficiente para continuar. Debe comprobarse energía a lo largo de la ruta, incluido retorno. El umbral/reserva exacto no aparece; no fijar 20% como regla CASE.

**Ambigüedad por confirmar:** diapositivas priorizan máximo de entregas, pero la transcripción oral insiste en visitar todos los locales. Mantener todos como objetivo y no habilitar descartes silenciosos; preguntar si entregas incompletas son puntuación parcial o invalidación. Ventanas de tiempo, costes de carga y contingencias aparecen como contexto/ampliaciones; no agregarlos como restricciones obligatorias sin ficha.

## Métricas y alcance

Reportar entregas factibles, retorno de ambos vehículos, violaciones/insuficiencia de batería, energía total (kWh) y tiempo de cálculo (segundos). Escalabilidad: mismo código con más locales/vehículos. Incertidumbre y replanificación en línea son crecimiento futuro, no mínimo demostrado. La contingencia puede ser extra de demo después de resolver la instancia base.

Rúbrica mostrada: innovación 25%, impacto social 25%, factibilidad/sustentabilidad 20%, escalabilidad 15%, presentación 15%. Distinguir KPI del algoritmo de esta rúbrica general.

## Mensaje AWS

Elegir en AWS la herramienta adecuada al desafío y preferir una solución simple que funcione. Ofrecen apoyo de mentores/voluntarios y tecnología; invitan a experimentar e iterar rápido durante los tres días. No se prescribe un servicio específico. Este mensaje refuerza la expectativa de AWS, pero no establece un uso mínimo contractual, exclusividad ni obligatoriedad de Kiro, ni confirma entrega efectiva de cuentas/créditos.

## Preguntas que faltan y sí cambian el modelo

1. ¿Todos los locales son obligatorios? ¿Cómo puntúan una ruta parcial y cómo ordenan energía/tiempo en desempates?
2. ¿Cuál es el SOC mínimo/reserva, capacidad útil del vehículo y potencia/curva compatible de carga? ¿Qué modelo energético evalúa la organización?
3. ¿Qué archivos, schema, unidades, arcos y duraciones incluye la instancia? ¿Hay horizonte, duración de servicio, ventanas, capacidad logística o puestos compartidos obligatorios?
4. ¿Cuál es el comando/formato de salida, entorno de ejecución y límite de tiempo para el grafo reservado?

Contacto mostrado: Diego Troncoso (expositor) y Jorge García Bustos. Consultar foto 7 para canales exactos; no se enviaron mensajes.

## Presentación oficial CASE (pptx) — 14-10-2026

Fuente: `evidencia-case-pptx/bb-assets-c1-presentation.pptx` (8 diapositivas, aportada por Diego; sha256 76c95575…21502; texto y notas del orador en `texto-extraido.md`; mapa en `grafo-publico-ann-arbor.png`). Coincide con las fotos y agrega:

- **Recarga permitida:** nota de la diapositiva 5, "los vehículos pueden usar los puntos de recarga cuando sea necesario". Permitida, no obligatoria.
- **Desempate:** entre soluciones con el mismo cumplimiento se privilegia menor energía total y un tiempo de cómputo compatible con operación real (nota 5). Sigue sin regla numérica ni orden estricto entre ambos.
- **Qué alimenta la nota:** sobre el grafo reservado se miden factibilidad, cumplimiento de entregas, energía total, tiempo de cómputo y **adaptación a cambios en la red**; son insumos objetivos sobre todo para Factibilidad y Escalabilidad (nota 6). La adaptación sugiere robustez ante cargadores o arcos distintos; su forma exacta no se explica.
- **KPI (diap. 7):** principal = entregas cumplidas con rutas factibles (ambos vuelven, nunca sin batería); energía total kWh (mínimo); tiempo de cómputo s (mínimo); escalabilidad = mismo código con 20+ nodos y 2+ vehículos.
- **Enfoque de CASE (diap. 2):** su investigación es pronóstico de autonomía y salud de batería con incertidumbre; "el paso pendiente" es integrarlo a la planificación. Diferenciador probable para Innovación; no es requisito.
- **Escala del grafo público (estimación propia desde la barra de 2 km del mapa):** ≈18 × 12 km; locales a pocos km del centro, cargadores rápidos repartidos. Aproximación visual, no dato del archivo.
- **Discrepancias que siguen:** "red de 20 nodos" (diap. 1 y 5) frente a 1 + 20 + 60 (diap. 6); expositor Bruno Masserano (diap. 1) y Diego Troncoso (diap. 8). Capacidad útil, reserva, schema y obligatoriedad de cubrir todos los locales siguen pendientes.

## Estado histórico comunicado por Diego — antes de recibir datos y accesos, 14-10-2026

En ese momento faltaban: (1) archivos CASE/eVED y schema; (3) capacidad útil, reserva/modelo energético y recarga; (4) restricciones operativas adicionales; (5) protocolo técnico de evaluación y desempates; (6) cuentas/créditos/región/permisos y condiciones de plataforma/entrega. **Actualización:** datos y accesos fueron entregados después; no usar esta lista histórica como inventario actual.

Sobre (2), el equipo cree provisionalmente que visitar todos los locales no sería obligatorio y avisará si recibe una aclaración. **Supuesto de trabajo, no regla confirmada:** maximizar entregas factibles; mostrar locales no atendidos y sus motivos, sin ocultarlos ni afirmar aceptación oficial de rutas parciales. Conservar la discrepancia discurso/diapositivas y permitir ajustar cobertura obligatoria cuando se confirme.
