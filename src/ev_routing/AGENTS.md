# Implementación de esta rama

Consulta el [modelo](../../modelamiento.pdf) y el [contrato del servidor](../../backend/API_CONTRACT.md). Las políticas adaptativas tienen [reglas propias](llm/AGENTS.md). El [asistente](../../docs/assist/integracion.md) se integra por separado.

- Seguir `modelamiento.pdf`: red vial elemental y entregas separadas del tránsito.
- Comentar ecuaciones Pyomo con su número (1)–(16), unidades y significado.
- El flujo predeterminado es `scip-routes`, maestro por rutas sin H con
  PySCIPOpt. Preservar batería, carga continua, regeneración, tiempos y revisitas.
  Pyomo y GCG posicional siguen como referencia seleccionable explícitamente.
- Bedrock orquesta etapas y callbacks mediante eventos asíncronos y presupuestos
  explícitos. No pasar objetos SCIP al hilo remoto. Conservar el oráculo exacto y no acreditar pricing completo
  después de interrumpirlo. Una cota del maestro restringido no es global.
- Contratos compartidos en `contracts.py`; coordinar cambios antes de editarlo.
- El validador no usa restricciones ni valores auxiliares de Pyomo para decidir
  factibilidad: reproduce la física desde la instancia y el resultado.
- Nunca presentar fixtures, distancias geodésicas o red recortada como una
  solución validada del grafo vial completo.
