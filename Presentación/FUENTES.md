# Fuentes y trazabilidad

Consulta y consolidación: 16-10-2026, America/Santiago. Los IDs son estables. La existencia de un archivo o artículo no demuestra su ejecución ni todas las afirmaciones asociadas. Las páginas institucionales se reconsultaron por HTTP o navegador; las fuentes dinámicas se leyeron en un navegador real. Se indica expresamente cuándo una evidencia es histórica.

## Fuentes oficiales

| ID | Fuente | Verificación y alcance |
|---|---|---|
| O01 | [Taurus, Breaking Barriers Chile](https://www.taurusmkt.com/breakingbarrierschile) | HTTP 16-10; agenda, rúbrica, desafíos, orientación GenAI y traspaso. No identifica jurados ni minutos de pitch |
| O02 | [UChile, noticia 13-10-2026](https://uchile.cl/noticias/245755/u-de-chile-sera-sede-de-la-hackaton-global-de-amazon-web-services) | Revisitada 16-10; cierre al mediodía y rondas de pitch. Discrepa de agenda detallada |
| O03 | [UChile, agenda](https://uchile.cl/agenda/245231/hackaton-uchile--amazon-aws-breaking-barriers) | Revisitada 16-10; rúbrica y traspaso de prototipos ganadores con apoyo de créditos AWS |
| O04 | [Presentación CASE del portal](https://d78v2swml9yu2.cloudfront.net/api/challenges/c1/download?key=bb-assets-c1-presentation.pptx) | Copia local leída completa (8 diapositivas y 7 notas): `../.local/memoria-hackaton/00-evento/evidencia-case-pptx/bb-assets-c1-presentation.pptx`. Hash histórico cotejado: `76c955756fa77ca9a34ad6d2f4d119185110b500df2e70abb7530b9fa7d21502`. Escenario, cliente, KPI y entrada reservada |
| O05 | [AWS Builder, Proceso y criterios de Evaluación, Carla, 15-10](https://builder.aws.com/post/3KjZkx0m7haD6LJslPI5AL17Ufc_p/proceso-y-criterios-de-evaluacion) y [PPTX enlazado](https://dxt5re7ypebh7.cloudfront.net/workshops/Breaking_Barriers_ProcesoEvaluacion.pptx) | Descubierto en feed dinámico mediante navegador real el 16-10; descarga independiente por segundo investigador con hash idéntico. Diapositivas 3–4: exclusiones, 3 evaluadores/área, 1–2 finalistas, escala, bonificación y criterios. El SmartArt de diapositiva 2 anuncia 4–8 finalistas; se extrajo también `ppt/diagrams/data1.xml`. Copia en `referencias/proceso-evaluacion-oficial-2026-10-15.pptx`, 1.694.386 bytes, SHA-256 `acff373b68add3009099b1d7714c8f10d9e9abf870c11a48b0c3360f0fc2c0d0` |
| O06 | [AWS Builder, Elevator Pitch — tienes 20 segundos, Carla, 15-10](https://builder.aws.com/post/3Kkk946BVdouHmGMJQNGLnXsrC3_p/elevator-pitch-tienes-20-segundos) y [video eduCaixa](https://www.youtube.com/watch?v=2b3xG_YjgvI) | Post leído en navegador y URL verificada independientemente. Video de 3:01; transcripción automática recuperada el 16-10, sin audición cotejada. Consejos de claridad y petición concreta; no impone un tiempo de pitch al evento |
| O07 | [Directorio público](https://dxt5re7ypebh7.cloudfront.net/equipos-publico.html), [post AWS de validación, 14-10](https://builder.aws.com/post/3KhT4UBFhd2c6QZdLUz5Lzyn7zk_p/institucion-desafios-y-equipos-que-los-seleccionaron-greater-para-revision-y-validacion) y [espacio del evento](https://builder.aws.com/connect/space/2ae550db-b363-308e-9727-97cc44928f76/breaking-barriers-chile-2026) | Registro de equipos usado para informar a jueces; no es el canal de entrega ni una lista de jurados. Feed dinámico revisado el 16-10 |
| O08 | [CASE, Misión](https://centroelectromovilidad.cl/mision/), [Vectores](https://centroelectromovilidad.cl/vectores-de-aceleracion/), [Portafolio](https://centroelectromovilidad.cl/portafolio-de-proyectos/) e [imagen del portafolio](https://centroelectromovilidad.cl/wp-content/uploads/2024/11/portafolio_case_web.png) | Fuentes institucionales, sin fecha visible; consultadas el 16-10. Imagen inspeccionada visualmente. Misión y líneas de trabajo, gestión de flotas/carga, interoperabilidad y transferencia; no acreditan adopción de ZMD |
| O09 | [CASE, Equipo Directivo](https://centroelectromovilidad.cl/equipo/) | Consulta 16-10; presenta director y perfiles técnicos. No confirma jurado. No confundir este dominio con `case.cl` |
| O10 | [AWS Event Terms](https://aws.amazon.com/events/terms/) | Versión con actualización 07-01-2026, consultada 16-10. Condiciones generales y licencia sobre materiales; no prueba cesión exclusiva del código, publicación de datasets ni obligaciones específicas de traspaso |
| O11 | [AWS Promotional Credit Terms](https://aws.amazon.com/awscredits/) | Versión con actualización 24-09-2026, consultada 16-10. Elegibilidad, saldo y vencimiento; no acredita monto/beneficio concreto de CASE |

Los textos de O10–O11 se usan para delimitar lo que falta confirmar, no como asesoría jurídica ni prueba de términos particulares aceptados por el equipo.

## Fuentes de comunicación y pitch

| ID | Fuente primaria | Uso y límites |
|---|---|---|
| N01 | [AWS Public Sector, How to host a virtual hackathon, 2020](https://aws.amazon.com/blogs/publicsector/how-to-host-a-virtual-hackathon/) | Texto consultado 16-10; demo funcional y tiempo de preparación. Su ejemplo de video de 2–3 minutos no gobierna Chile 2026 |
| N02 | [AWS Startups, How to Organize Your Pitch Deck, 2018](https://aws.amazon.com/blogs/startups/how-to-organize-your-pitch-deck/) | Texto consultado 16-10; problema, destinatario y solución claros. Contexto de inversión, adaptado críticamente al hackathon social |

## Evidencia del proyecto

| ID | Ruta respecto del repositorio | Qué respalda |
|---|---|---|
| P01 | `a372d03:AGENTS.md`, `a372d03:README.md` | **Histórico, checkout antiguo:** web HTML/JS y SCIP Daniel. No usar su exclusión del preprocesador para describir main |
| P02 | `a372d03:docs/integration-beta.md`, `backend/API_CONTRACT.md`, `docs/contracts.md` | **Histórico:** API 3.0, contrato nativo 1.0, límites del puente, CSV sintético y política estándar de esa revisión |
| P03 | `a372d03:docs/solver-source.json` | **Histórico:** origen Daniel `624203573bffdeec334a9e07a64b361a515f9725`, exclusiones y huellas de la importación antigua |
| P04 | `a372d03:modelamiento.pdf`, `modelamiento.tex`, `docs/model.md`, `src/ev_routing/route_solver.py`, `src/ev_routing/route_policy.py` | **Histórico:** modelo y código del checkout físico; una localización no sustituye una prueba |
| P05 | `.local/CONTEXTO.md`, `webapp/README.md`, `.local/release-2026-10-15/release-verification.json` | Equipo, producto vigente y evidencia histórica con revisión identificada |
| P06 | `.local/archive/repository-docs/FUENTES.md`, `.local/archive/repository-docs/DATOS.md`, `.local/memoria-hackaton/10-planificacion/confirmaciones-20261014/local/AUDITORIA-LOCAL.md` | Memoria de aclaraciones, límites de los datos y discrepancia cobertura. Registro de una aclaración del usuario, no nueva regla publicada |
| P07 | `Presentación/referencias/modelo-matematico-branch-price-evrp-llm.pdf` | Copia íntegra de `/Users/caballero/Downloads/sistema-rutas-guia-simple.pdf`; 133.644 bytes; SHA-256 `9b9fc11f9d4e2ab433afdbbe9e706689696b3b429a13ec3f468856a6895125c0`; guía referida a `main@9f03027` |
| P08 | Git `origin/main@9f030276d6c92502dafc66eccc2ea9150ce8116f:docs/main-integration-validation.md`, `docs/webapp-integration.md`, `docs/llm-head-search.md` | Integración posterior, acta de 20/40 clientes con/sin LLM; evidencia documental de llamada aplicada, no repetida en esta misión |
| P09 | `/Users/caballero/.codex/worktrees/features-review/AWS-Hackaton/`, rama `codex/features-implementation@bc4609ea68c259ad5591aa9ab04bc915fc2da655` | Documentos `docs/implementation/ZMD-FULL-INTEGRATION.md`, `ZMD-HISTORICAL-ENERGY.md`; JSON inspeccionados en `.local/full-integration-2026-10-16/` y `.local/historical-energy-2026-10-16/`: resultado, tiempos, cobertura y fases. No se reejecutó esa calibración |
| P10 | `.local/presentation-research-20261016/{python-tests.txt,node-tests.txt,provenance-check.json,ui-synthetic-run.json}` | Evidencia nueva: 38 pruebas Python y 37 subpruebas, 101 JS, 46/46 hashes y recorrido CUA con SCIP real en `a372d03` |
| P11 | `.local/presentation-research-20261016/{main-ref-verification.json,main-python-tests.txt,main-node-tests.txt,main-ui-synthetic-run.json}` | Evidencia nueva de la versión elegida: remoto `main=9f03027`, 38 Python + 37 subpruebas, 105 JS y recorrido real sintético favorable, sin AWS. Snapshot Git local aislado, dependencias existentes reutilizadas |
| P12 | `9f03027:AGENTS.md`, `docs/solver-source.json`, `backend/API_CONTRACT.md`, `src/ev_routing/contracts.py`, `webapp/README.md` | **Vigente seleccionado:** motor `ab67dc6`, preparador `b14b976`, API 3.0, contratos 1.0/1.1 según representación, políticas y entradas. Se leen con `git show 9f03027:ruta` o en snapshot exacto |
| P13 | `Presentación/referencias/formulacion-main-9f03027.pdf` | Extraído de `9f03027:modelamiento.pdf`: 322.380 bytes, nueve páginas, SHA-256 `2c4f0981cf3a3c55d6baa72f8b7ba621bfd4f79e6fe972f2027ab63a7417e692`. Se leyó el texto y se inspeccionaron visualmente fórmulas de pp. 7–9 |
| M | [MODELO-MATEMATICO.md](MODELO-MATEMATICO.md), §2 | Mapa detallado de archivos, líneas y fórmulas. **B1–B16** corresponden a main, A1–A16 al historial y C1–C3 a la rama posterior no elegida; no son fuentes intercambiables |

Rutas abreviadas en P08/P12 después del primer commit heredan esa revisión. Copia exacta de main para esta misión: `/Users/caballero/Documents/AWS-Hackaton/.local/presentation-research-20261016/main-snapshot`. Las rutas técnicas pueden no existir o contener otra versión en el checkout físico; no leerlas sin comprobar rama.

## Referencias académicas focalizadas

Las fichas completas —autores, año, contribución, límites, relación con ZMD y profundidad de lectura— están en [INVESTIGACION-ACADEMICA.md](INVESTIGACION-ACADEMICA.md). Consulta y contraste: 16-10-2026. R01–R18 identifican referencias, no 18 reproducciones experimentales.

| ID | Referencia / identificador | Afirmación sustentada y límite principal |
|---|---|---|
| R01 | Schneider et al., 2014. [10.1287/trsc.2013.0490](https://doi.org/10.1287/trsc.2013.0490) | EVRPTW y heurística híbrida; el problema ya es conocido |
| R02 | Desaulniers et al., 2016. [10.1287/opre.2016.1535](https://doi.org/10.1287/opre.2016.1535) | BPC exacto para variantes EVRPTW; antecedente crítico, contrastado por segundo investigador |
| R03 | Montoya et al., 2017. [10.1016/j.trb.2017.02.004](https://doi.org/10.1016/j.trb.2017.02.004) | Recarga no lineal y formulación EV; evidencia de variantes físicas más ricas |
| R04 | Baum et al., 2019. [10.1287/trsc.2018.0889](https://doi.org/10.1287/trsc.2018.0889) | Caminos con restricciones de batería/recuperación; no equivale a distancia mínima |
| R05 | Pessoa et al., 2020. [10.1007/s10107-020-01523-z](https://doi.org/10.1007/s10107-020-01523-z) | Madurez de BPC en routing; no valida automáticamente la adaptación energética |
| R06 | Froger et al., 2022. [10.1287/trsc.2021.1111](https://doi.org/10.1287/trsc.2021.1111) | Pool de rutas heurístico y optimización exacta; su cota no se extiende sin más a todas las rutas |
| R07 | Ropke y Pisinger, 2006. [10.1287/trsc.1050.0135](https://doi.org/10.1287/trsc.1050.0135) | ALNS y adaptación; no es técnica inventada por ZMD |
| R08 | Vidal, 2022. [10.1016/j.cor.2021.105643](https://doi.org/10.1016/j.cor.2021.105643) | Búsqueda genética híbrida CVRP; recursos EV requieren adaptación |
| R09 | Rice, 1976. [10.1016/S0065-2458(08)60520-3](https://doi.org/10.1016/S0065-2458(08)60520-3) | Fundamento de selección de algoritmos |
| R10 | Hutter et al., 2009. [10.1613/jair.2861](https://doi.org/10.1613/jair.2861) | Configuración automática anterior a los LLM |
| R11 | Adriaensen et al., 2022. [10.1613/jair.1.13922](https://doi.org/10.1613/jair.1.13922) | Configuración dinámica según estado; antecedente directo del concepto |
| R12 | Bengio et al., 2021. [10.1016/j.ejor.2020.07.063](https://doi.org/10.1016/j.ejor.2020.07.063) | Aprendizaje en optimización combinatoria y puntos de intervención |
| R13 | Ye et al., 2024, ReEvo. [arXiv:2402.01145](https://arxiv.org/abs/2402.01145) | LLM como hiperheurística que genera código; diferente al controlador tipado local |
| R14 | Jacquillat y Lo, 2024, rev. 2026. [arXiv:2407.02640](https://arxiv.org/abs/2407.02640) | Generación por subcaminos EV; pricing exacto no basta para certificar el algoritmo entero |
| R15 | Luo et al., 2026, GRIMIP. [arXiv:2606.23299](https://arxiv.org/abs/2606.23299) | LLM + optimización bayesiana para configuración MIP; preprint |
| R16 | Huang et al., LLM4MIP, 2026. [Sitio](https://llm4mip.github.io/) y [repositorio](https://github.com/LLM4MIP/llm4mip.github.io) | Material técnico MIT, no integración lista Pyomo/SCIP/Bedrock. Commit inspeccionado `9335a69f446244f28d5b406eb66ddf13afa1d2e9`; atribución contrastada independientemente |
| R17 | Zafar y Bayhan, 2025. [10.1109/CPE-POWERENG63314.2025.11027311](https://doi.org/10.1109/CPE-POWERENG63314.2025.11027311) | Antecedente LLM + EVRP publicado; variante simplificada distinta de la física ZMD |
| R18 | Zafar et al., 2026. [10.2139/ssrn.7081500](https://doi.org/10.2139/ssrn.7081500) | Código iterativo para EVRP; working paper, lectura limitada al resumen |

No se infiere revisión por pares de la existencia de un DOI. Se usaron metadatos Crossref/DOI, páginas editoriales, resúmenes y textos completos donde estuvieron disponibles; cada ficha distingue el nivel alcanzado. La evidencia no sostiene “primero del mundo” ni superioridad empírica de ZMD.

## Método, herramientas y revisión cruzada

La skill [Literature Review de K-Dense](https://github.com/K-Dense-AI/scientific-agent-skills/tree/main/skills/literature-review) se inspeccionó y se instaló de forma acotada en `/Users/caballero/.codex/skills/literature-review`. No se ejecutaron sus scripts ni se instalaron dependencias opcionales. Se siguió su verificación de contenido/citas, adaptada a una revisión focalizada. Referencia metodológica: Kassis et al. (2026), [arXiv:2609.00065](https://arxiv.org/abs/2609.00065); no acredita rendimiento del producto.

Hubo tres frentes delegados: reglas/CASE, literatura y auditoría matemática. El integrador contrastó sus resultados con fuentes, código y pruebas. Un segundo investigador verificó el PPTX O05, la referencia crítica R02 y el material R16; el auditor matemático revisó después la memoria esencial y la matriz estratégica. Sus observaciones se incorporaron.

Agent Browser 0.39.1 estaba disponible en un entorno aislado, fuera de PATH; se consultó `skills get core`. No se encontró un servidor Playwright MCP independiente callable en la configuración/herramientas inspeccionadas. La navegación efectiva se hizo con el controlador conectado, que ya ofrece estado y locators Playwright observables. No se configuró otro navegador ni framework de agentes. PyAlex no se instaló: las fuentes editoriales, arXiv, DOI y Crossref resolvieron la búsqueda focalizada. Las búsquedas acotadas de correo del evento posteriores al 14-10 no devolvieron resultados; no equivalen a revisar todos los canales ni a demostrar ausencia de comunicaciones.

Los apoyos `crosscheck.md`, `doi-handle-verification.json`, `crossref-singleton-verification.json`, `llm4mip-fetch-log.json`, transcripción, extracciones y logs de pruebas permanecen en `.local/presentation-research-20261016/`. `main-plan-synthetic.png` conserva la comprobación visual del caso pequeño seleccionado; `final-verification.json` registra enlaces locales, hashes y ausencia de cambios en archivos de producto.

## Clasificación de afirmaciones

- **OFICIAL:** fuente primaria del evento, CASE u organizadores; indicar si es regla, descripción o comunicación.
- **VERIFICADO EN EL PROYECTO:** distinguir documento vigente, implementación localizada, comportamiento comprobado y resultado medido.
- **RESPALDADO ACADÉMICAMENTE:** el contenido de la referencia respalda la afirmación concreta; un DOI válido no basta.
- **INFERENCIA ESTRATÉGICA:** recomendación razonada, sin autoridad reglamentaria.
- **HIPÓTESIS:** efecto o capacidad que necesita prueba.
- **DESCONOCIDO:** no confirmado en las fuentes consultadas; no equivale a inexistente.

Las capturas y notas de investigación quedan en `.local/presentation-research-20261016/`; esta carpeta `Presentación/` contiene la síntesis utilizable.
