# ZMD Mobility · cierre de la misión final

**16 de octubre de 2026 · America/Santiago.** Base auditada: **`main@94a4e1d`**. La memoria anterior de `9f03027` se conserva. No se hizo merge, push ni cambio del motor; hay **tres commits aislados** para revisar.

**Decisión recomendada:** usar el **pitch A**, mostrar la ejecución vial guardada y renovar AWS antes de la evaluación. El producto produjo un plan comprobado de **20/20 entregas**; la preparación grande y el acceso AWS actual impiden prometer una demo completa en vivo.

## A. Estado del software

Funcionan los recorridos probados de carga, configuración, cálculo pequeño, mapa/listas, batería, flota, editor, resultados, exportaciones y recuperación. El caso vial actual obtuvo **20/20**, dos rutas, **14,863 kWh estimados** y validación favorable. Máximo de entregas probado; energía detenida por tiempo, con **gap 15,327 %**, sin óptimo energético probado.

La prueba usó consumo **supuesto de 0,2 kWh/km**, sin históricos ni AWS. No representa ahorro medido. Preparación fría: **272,6 s**; petición de cálculo: **136,0 s**, de los cuales el solver reportó **10,2 s**. Son intervalos distintos bajo carga; no convertir el presupuesto del solver en tiempo total.

El flujo completo con eVED agotó una espera de **15 minutos** en este equipo. La conexión real AWS devolvió **sesión vencida**; el fallback estándar sí funcionó. Estos riesgos quedan visibles, no resueltos mediante un cambio silencioso de datos o certificados.

## B. Bugs encontrados

**Diez defectos de software confirmados: nueve P2 y uno P3. Cinco tienen corrección probada en worktrees; cinco quedan abiertos.** Los riesgos operacionales de demo se contabilizan aparte, para no confundir credenciales vencidas o un ensayo lento con una causa de código demostrada.

| Área | Corregido en propuesta aislada | Abierto |
|---|---|---|
| QA · cuatro P2 | Recuperar intento vial fallido; cambiar de fuente durante carga histórica; calcular JSON nativo sin bloquearlo por un upload ajeno | Texto heredado sobre `H` en un motor que funciona sin ese límite |
| Integración · cinco P2 y un P3 | Límites históricos de `/health` por formato; cifra obsoleta de retención en documentación | Fallo temporal borra selección histórica; diagnóstico inválido puede quedar inaccesible; dos estados LLM sin traducción; trazas web AWS incompletas |

No se confirmó un defecto nuevo en las ecuaciones del solver en este alcance. Eso no certifica ausencia de defectos. Los detalles, reproducciones y límites están en [QA-FINAL](QA-FINAL.md) e [INTEGRACION-FINAL](INTEGRACION-FINAL.md).

## C. Integración y pruebas

- **QA:** 17 recorridos principales de Chromium, casos adversariales, móvil, teclado, CSV BOM/Unicode, mapa sin red y siete resultados reales contrastados independientemente. **161 pruebas JavaScript** aprobadas después de los patches.
- **Caso vial:** entrada pública → preparación → solver → comprobación → mapa. El JSON recuperado por GET conserva el resultado; energía, kilómetros, entregas y fases coinciden con el nativo. La madre verificó además [ocho propiedades de paridad](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/independent-demo-parity.json).
- **Recuperación y repetición:** error 409 visible; tras reiniciar el servidor de pruebas, la misma página obtuvo 2/2. Cambiar de ocho clientes/dos vehículos a tres clientes/tres vehículos generó otra ejecución y actualizó la UI.
- **LLM:** revisiones con dobles cubren propuestas válidas, inválidas, tardías, vencidas y fallback. La conexión real de esta máquina fue rechazada por credenciales vencidas: **no hubo una inferencia nueva exitosa**.

Los conteos de suites focalizadas se solapan; no se suman para inflar un total. El acta anterior de 948 pruebas Python es evidencia histórica de consolidación, no una nueva ejecución de esta misión. Cada recorrido real, simulado o estático está identificado en los informes.

## D. Tres presentaciones completas

| Propuesta | PowerPoint editable | Guion | PDF | Uso recomendado |
|---|---|---|---|---|
| **A · Impacto** | [Abrir A](../02-Pitches-Anteriores/Pitch-A-Impacto.pptx) | [Guion A](../02-Pitches-Anteriores/Guion-A.md) | [PDF A](../02-Pitches-Anteriores/Pitch-A-Impacto.pdf) | **Principal:** CASE, decisión operativa, evidencia y piloto |
| B · Innovación | [Abrir B](../02-Pitches-Anteriores/Pitch-B-Innovacion.pptx) | [Guion B](../02-Pitches-Anteriores/Guion-B.md) | [PDF B](../02-Pitches-Anteriores/Pitch-B-Innovacion.pdf) | Preevaluación técnica: física, BPC, heurísticas, LLM y certificados |
| C · Demo | [Abrir C](../02-Pitches-Anteriores/Pitch-C-Demo.pptx) | [Guion C](../02-Pitches-Anteriores/Guion-C.md) | [PDF C](../02-Pitches-Anteriores/Pitch-C-Demo.pdf) | Relato guiado por el producto y capturas reales |

Cada propuesta tiene ocho diapositivas principales y respaldos ocultos: 12/13/12 en total. Guiones de **5 minutos como hipótesis**, con versiones de 3 y 7; la duración oficial sigue sin confirmarse. Se revisaron individualmente **37 renders**, notas, cifras y fuentes. Textos y diagramas son editables; B contiene dos gráficos nativos con sus datos. Los PDF son vistas rasterizadas.

La madre verificó [estructura y métricas de los tres archivos finales](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/independent-pitch-package-check.json). Falta abrirlos en **la versión de PowerPoint y el proyector que se usarán**, y ensayar la voz. [Comparación completa y pendientes por diapositiva](../02-Pitches-Anteriores/Comparacion-Pitches.md).

## E. Evidencia faltante, por impacto

| Prioridad | Falta | Acción y responsable propuesto |
|---|---|---|
| **Antes de evaluar** | Acceso AWS vigente y originales del ensayo exitoso anterior | Daniel/Lucas: renovar sesión, verificar con presupuesto acotado y recuperar JSON/decisiones del ensayo documentado. La GenAI en AWS es condición excluyente; no asumir que el jurado aceptará solo un acta |
| **Antes de exponer** | Duración, preguntas y canal de entrega | Diego: confirmar con organización al llegar; los cinco minutos son sólo una estructura adaptable |
| Alta | Beneficio causal del LLM | Equipo de motor: comparación repetida estándar/determinista/LLM con recursos, demanda y presupuesto equivalentes. El par documentado no mejoró energía |
| Posterior al evento | Utilidad con operadores, costos y CO₂ | Acordar piloto y referencia con CASE. No hay ahorro operacional, económico ni ambiental demostrado |

La [auditoría de afirmaciones](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/CLAIMS-AUDIT.md) separa ensayos documentados, originales disponibles y planes. **Las 960 corridas son un protocolo previsto, no un benchmark terminado.**

## F. Recomendaciones de producto

El dashboard ya contiene los indicadores principales. La mejor oportunidad es hacer que el resultado sea fácil de reconocer y usar.

| Orden | Propuesta y estado | Esfuerzo estimado | Explicación breve y plan para Daniel |
|---|---|---|---|
| 1 | **Resumen operativo primero · parcial.** El caso actual muestra 2.166 pasos; 2.142 son tránsito. Priorizar las 24 paradas operativas y conservar detalle vial | 3–5 h para la selección de filas; cabecera/acción adicional 4–6 h | [D01](FICHAS-PRODUCTO.md#d01--entender-el-resultado-y-continuar) |
| 2 | **AWS junto a Búsqueda · parcial.** Conexión y trazabilidad existen, pero su ubicación confunde | 4–6 h | [D02](FICHAS-PRODUCTO.md#d02--aws-visible-donde-se-elige-la-búsqueda) |
| 3 | **Nombre, fecha y vigencia en Inicio · parcial** | 4–6 h | [D03](FICHAS-PRODUCTO.md#d03--reconocer-la-ejecución-seleccionada-en-inicio) |
| 4 | Comprobación previa de entrada/motor/red · parcial | 6–8 h | [D04](FICHAS-PRODUCTO.md#d04--saber-qué-falta-antes-de-calcular) |
| 5 | Comparar dos exportaciones · ausente como visor | 8–12 h mínimo; después del cierre | [D05](FICHAS-PRODUCTO.md#d05--comparar-dos-ejecuciones-guardadas) |
| 6 | Piloto de comprensión con CASE · todavía no medido | Preparación 1–2 jornadas; participación por acordar | [D06](FICHAS-PRODUCTO.md#d06--piloto-de-comprensión-y-utilidad-con-case) |

**Son recomendaciones sin implementar**, ordenadas por valor/factibilidad estimados. No conviene abrirlas antes de cerrar acceso, demo y ensayo. [Matriz completa de impacto, riesgo, dependencias y aprobación](MEJORAS-PARA-REVISION.md).

## G. Decisiones para Dani

Revisar tres commits, sin incorporarlos automáticamente:

| Commit | Cambio / archivos | Riesgo y aceptación |
|---|---|---|
| `cf61b82` | Recuperación de intento vial: `webapp/shared/solver-input.js`, test nativo | Preservar preparación y solver; no reutilizar ID temporal. Regresión falla antes y pasa después |
| `15ce5b7` | Cambio de fuente: `webapp/run-panel.js` | Ninguna respuesta antigua puede bloquear, reemplazar mensajes o disparar otro cálculo. Cuatro regresiones de navegador verificadas |
| `be228a4` | Límites: `backend/service.py`, `backend/API_CONTRACT.md`, test histórico | Cambio contractual aditivo; CSV 4 GiB y JSON 256 MiB explícitos. No acredita que 4 GiB se hayan probado |

[Patches exportados para revisión](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/patches) y worktrees en la sección I. A se aplica en el orden de sus dos commits; B toca archivos distintos. **No se probó ni publicó una rama que combine los tres.** Después de aprobar, integrar de forma revisable y repetir las regresiones relevantes.

Además: decidir tratamiento de los cinco defectos abiertos, investigar el costo de preparar/validar históricos y aprobar cualquier simplificación del resumen. No cambiar restricciones, certificados o datos para ocultar una demora.

## H. Escenario y contingencia

**Demo recomendada:** anunciar «ejecución guardada del caso público», abrir Plan, mostrar 20/20, dos vehículos, una parada y batería de retorno. Si se abre Resumen, quedarse en la cabecera; no recorrer miles de intersecciones.

Referencia: `6018e0f3-7d95-4ceb-93f2-baa9ba977807`, base `94a4e1d`, estándar sin AWS, dos vehículos, capacidad útil supuesta 24 kWh, SoC 60 %, reserva 2,4 kWh y consumo 0,2 kWh/km. La energía estimada y el certificado pertenecen sólo a esa configuración.

La [guía de demo y contingencia](DEMO-Y-CONTINGENCIA.md) reúne archivos, comandos, recuperación y visor de reproducción explícito. Las capturas y PDF incorporados permiten continuar sin resolver ni consultar AWS. El mapa interactivo puede requerir cartografía remota; la captura del deck ya está guardada. Un caso sintético pequeño sirve como cálculo en vivo adicional, rotulado como sintético.

No iniciar el preparado frío/eVED durante el pitch. «Dejar de esperar» no cancela el solver. Una grabación, captura o reproducción nunca debe anunciarse como cálculo en vivo.

## I. Sesiones y recursos que trabajaron

| Sesión | Trabajo efectivo y entrega | Directorio conservado |
|---|---|---|
| **ZMD Final A — QA y depuración** | Campañas de navegador, siete resultados y revisión crítica de patches; [QA](QA-FINAL.md) | `/Users/caballero/.codex/worktrees/7090/AWS-Hackaton`, `codex/final-qa-20261016` |
| **ZMD Final B — Integración y demo** | Contratos, recorridos reales, LLM/fallback, replay y parche de capacidades; [Integración](INTEGRACION-FINAL.md) | `/Users/caballero/.codex/worktrees/5dcc/AWS-Hackaton`, `codex/final-integration-20261016` |
| **ZMD Final C — Laboratorio de pitch** | Tres decks, guiones, PDF y revisores independientes de contenido/narrativa/visual | `/Users/caballero/Documents/Codex/2026-10-16/zmd-final-pitches` |
| **ZMD Final D — Producto y UX** | Inventario actual, navegación, revisión CASE/esfuerzo/UX y seis propuestas | `/Users/caballero/Documents/Codex/2026-10-16/zmd-final-producto` |
| Madre + auditor de afirmaciones | Versiones, fuentes oficiales, evidencia, paridad independiente, revisión de archivos y este reporte | `../.local/final-convergence-20261016/coordinacion/` |

Las cuatro sesiones fueron creadas como Astra Ultra. IDs y permisos están en [COORDINACION-FINAL](COORDINACION-FINAL.md). La evidencia pesada permanece en `.local/final-convergence-20261016/{A,B,C,D}/`; no se publicó. Se preservaron datos originales, credenciales, memorias y procesos de otros proyectos.

## J. Próximas acciones

1. **Daniel/Lucas:** renovar AWS y confirmar la evidencia de GenAI que se mostrará. Recuperar originales del ensayo exitoso; no prometer mejora del LLM.
2. **Diego:** elegir A, abrir PPTX/PDF en el equipo final y ensayar una versión cronometrada. Confirmar duración y formato con la organización.
3. **Equipo:** ensayar exactamente el resultado guardado y su contingencia, con el proyector/red reales. Mantener copias locales.
4. **Dani:** revisar los tres commits y los cinco defectos abiertos. Integrar sólo lo aprobado y con comprobaciones; conservar una versión congelada para exponer.
5. **Si sobra un bloque completo de trabajo y prueba:** evaluar únicamente la reducción del resumen a paradas operativas. Aplazar nuevas capacidades y campañas grandes.

La agenda oficial reconsultada mantiene **10:15 cierre de desarrollo, 12:00 preevaluación, 15:00 pitch y 16:30 ceremonia**. Se usa 10:15 como límite conservador ante la noticia menos precisa de «mediodía». [Fuentes y recibos de esta comprobación](/Users/caballero/Documents/AWS-Hackaton/.local/final-convergence-20261016/coordinacion/official-fetch.json). La duración del pitch y elegibilidad del bonus siguen abiertas.
