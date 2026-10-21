# Contexto local vigente · 15-10-2026

Ubicación principal solicitada por Diego el 15-10-2026: `/Users/caballero/Documents/AWS-Hackaton/`. La ruta anterior `/Users/caballero/Documents/ChatGPT/AWS` es un enlace directo a este repositorio, sin una segunda copia activa.

Diego solicitó consolidar el trabajo dentro de `AWS-Hackaton/`, repositorio compartido con Daniel y Lucas. Se actualizó desde `main` en `4750ac8`. La interfaz se publicó inicialmente en `bb08a4a`. Diego autorizó consolidar y subir sus mejoras de producto el 15-10-2026: `origin/codex/webapp` está en `a372d03efc270b0ac23769e5d4334c2d3f4144ff`, con SHA remoto verificado. Incluye integración nativa con Daniel, presentación y exportación completas y tema claro inicial. La investigación de features permanece local. No se fusionó el historial completo de exploraciones ni se modificaron las ramas del motor.

La fuente activa de la interfaz es **[webapp/README.md](../webapp/README.md)**. Integra el Plan Cristal + Esencial y el Inicio Consola elegido, con la identidad **44 · Batería en marcha** centrada en la cabecera. Comparte tema, Ajustes, organización editable y navegación. Se retiró la galería de inicios del código vigente. La interfaz se conecta al motor nativo de Daniel mediante API local 3.0; la autenticación sigue pendiente. Las guías ejecutables están en `webapp/README.md` y `docs/integration-beta.md`.

Los originales están en `../data/raw/`, ignorados por Git. La webapp conserva un escenario local ignorado y un ejemplo sintético compartible. Ann Arbor es la geografía de los datos, no una empresa cliente. El caso describe a Carla en una distribuidora sin nombre; no se verificó un cliente empresarial que pueda presentarse como usuario real.

Daniel y Lucas mantienen el motor. Tras la reorganización inicial, Diego solicitó usar el solver nativo de Daniel: se importó acotadamente `modelamiento@6242035`, con procedencia en `docs/solver-source.json`, conservando las ramas del equipo y excluyendo el preprocesador derivado de Lucas. ZMD Mobility es la consultora/producto; CASE es la entidad beneficiaria del desafío.

## Fuentes conservadas

- [Memoria](memoria-hackaton/README.md): originales y decisiones históricas; sus rutas anteriores describen la organización antigua.
- [Documentación del repo antes de consolidar](archive/repository-docs/CONTEXTO.md).
- [Archivo recuperable del worktree de UI](archive/ui-history-2026-10-15/README.md): incluye su contexto, investigación cartográfica, datos, exploraciones y cambios sin commit. Se verificaron 3.066 archivos antes de retirar el checkout antiguo.
- [Identidad aprobada](memoria-hackaton/11-identidad/README.md).
- [Organización local](README.md), inventario y verificación en `organization-2026-10-15/`.
- [Verificación de la entrega](release-2026-10-15/release-verification.json): pruebas de navegador, datos y revisión real Astra + Opus 5.5/xhigh mediante Kiro.
- [Contexto para mejoras](release-2026-10-15/mejoras-context.md): investigación de competencia y oportunidades para evaluación de Diego, sin implementar funciones automáticamente.

El worktree histórico fue retirado y su respaldo recuperable se conserva. Diego solicitó eliminar `codex/ui` el 15-10-2026: la rama local y remota fueron borradas tras verificar su bundle de historial. La siguiente investigación se hará en un worktree nuevo desde la versión publicada, rama `codex/mejoras`.

## Publicación de mejoras · 15-10-2026

Rama compartida: `origin/codex/webapp`; commit `a372d03efc270b0ac23769e5d4334c2d3f4144ff`. Se incorporaron los commits de producto de `codex/integracion-beta`, una actualización de las guías de entrega y el rechazo de claves JSON duplicadas. No se incorporó la investigación de `ZMD Features review`.

Verificación: 101 pruebas JavaScript aprobadas; 347 pruebas Python y 37 subtests aprobados, con una prueba omitida por falta del ejecutable externo SCIP. El flujo HTTP preparar→SCIP/PySCIPOpt→recuperar run_id pasó desde el checkout principal. Las 46 huellas del origen se verificaron, con adaptaciones declaradas. AWS, autenticación y despliegue siguen fuera de esta entrega.
