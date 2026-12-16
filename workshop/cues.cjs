module.exports = {
  '01': [
    [
      0,
      'El técnico ve incidencias resueltas. Busca dos condiciones en la fórmula.',
      'A technician still sees resolved incidents. Look for two conditions in the formula.',
    ],
    [
      16,
      'El estado y la asignación al técnico se comprueban por separado.',
      'The status and the technician assignment are separate checks.',
    ],
    [
      38,
      'En OnOpenPage busca una asignación de User ID Filter antes de CalcFields.',
      'Look for an assignment to User ID Filter before CalcFields in OnOpenPage.',
    ],
    [
      69,
      'Busca qué parte del diagnóstico queda sin comprobar. Dos cifras iguales podrían representar incidencias distintas.',
      'Look for the unverified claim. Identical counts could represent different incidents.',
    ],
    [
      81,
      'La consulta se acota a la clasificación. ¿Qué puede responder una guía de Privacy?',
      'The next question narrows the scope to classification. What can Privacy guidance answer?',
    ],
    [
      96,
      'La cita respalda SystemMetadata. No identifica al usuario. Falta ver los IDs reales en ambas sesiones.',
      'The citation supports SystemMetadata. It cannot identify the user. Compare the actual record IDs in both sessions.',
    ],
  ],
  '02': [
    [
      0,
      'El paso 4 comprueba Aceptar. ¿Qué pasaría al cancelar?',
      'Step 4 covers OK. What would happen on Cancel?',
    ],
    [
      12,
      'ALDC y BCQuality trabajan en la misma conversación.',
      'ALDC and BCQuality work within the same conversation.',
    ],
    [
      26,
      'El agente busca otra ruta para leer la skill de planificación.',
      'The agent retries the planning instructions using a different path.',
    ],
    [
      47,
      'El agente está leyendo el proyecto. Distingue la ficha actual del diálogo que solo existe en el plan.',
      'The agent is reading project files. Distinguish the existing card from the proposed dialog.',
    ],
    [
      78,
      'SubPageLink ya filtra los comentarios. El paso 4 solo prueba Aceptar. ¿Qué pasaría al cancelar?',
      'SubPageLink already filters the comments. Step 4 tests only OK. What happens on Cancel?',
    ],
    [
      85,
      'El agente declara una revisión parcial. Comprueba qué ha leído y qué pruebas no ha ejecutado.',
      'The agent reports a partial review. Check what it read and which tests it did not run.',
    ],
  ],
  '03': [
    [
      0,
      'Solo se revisa el campo propuesto. No hay un valor de clave en el diff.',
      'Only the proposed field is under review. The diff contains no key value.',
    ],
    [
      10,
      'Pide ubicación, regla aplicable y una alternativa para el autor.',
      'Ask for a location, an applicable rule and an alternative for the author.',
    ],
    [
      19,
      'CustomerContent clasifica el dato. La guía recomienda IsolatedStorage.',
      'CustomerContent classifies the data. The article recommends IsolatedStorage.',
    ],
    [
      32,
      'El agente da por hecho que la tabla es global. ¿Qué lo demuestra?',
      'The agent assumes a global table. What evidence supports that?',
    ],
    [
      45,
      'El ponente aporta los símbolos de BC 29 y el valor predeterminado de DataPerCompany.',
      'The presenter supplies BC 29 symbol evidence and the default for DataPerCompany.',
    ],
    [
      53,
      'El agente rectifica. La tabla es por empresa. Sigue pendiente decidir el ámbito de la clave.',
      'The agent revises its claim. The table is per company. The scope of the key remains open.',
    ],
  ],
  '04-A': [
    [
      0,
      'Solo Carmen puede aceptar. La asignación actual es inmediata.',
      'Only Carmen may accept. Assignment today is immediate.',
    ],
    [
      12,
      '¿Cómo se relacionan el usuario y el código de técnico?',
      'How does the signed-in user map to a technician code?',
    ],
    [
      42,
      'El equipo decide quién tiene permiso y qué se conserva en el historial.',
      'The team must decide who may accept and what history to retain.',
    ],
    [
      61,
      'Comprobar que el técnico está activo no identifica al usuario que pulsa Aceptar.',
      'Checking that the technician is active does not identify the user clicking Accept.',
    ],
    [
      84,
      'El resumen mezcla la asignación actual con el futuro relevo. ¿Existe hoy una operación de aceptación?',
      'The summary mixes current assignment with the proposed handover. Does an acceptance operation exist today?',
    ],
    [
      93,
      'Rectificación. AssignIncident comprueba el destino. Autorizar a quien acepta forma parte de la propuesta.',
      'Correction. AssignIncident checks the target. Authorising the person accepting is a proposed change.',
    ],
  ],
  '04-B': [
    [
      0,
      'Dos técnicos ven el mismo relevo abierto en sesiones distintas.',
      'Two technicians see the same open handover in separate sessions.',
    ],
    [
      12,
      'La interfaz puede estar desactualizada. ¿Qué debe releer el servidor?',
      'The UI may be stale. What must the server read again?',
    ],
    [
      37,
      'Mientras lee el proyecto, piensa qué pasaría si las dos sesiones vieran el estado Pendiente.',
      'While the agent reads the project, consider what happens if both sessions see Pending.',
    ],
    [
      51,
      'El diseño propone una petición abierta. ¿Qué debe comprobar la segunda sesión al confirmar?',
      'The design introduces an open request. What should the second session check on confirmation?',
    ],
    [
      60,
      'Prueba propuesta con dos sesiones coordinadas, una asignación y un comentario.',
      'Proposed test with two coordinated sessions, one assignment and one comment.',
    ],
    [
      65,
      'El diseño sigue sin implementar. Falta ejecutar la prueba en BC.',
      'This is a proposed design. Implementation and runtime verification are pending.',
    ],
  ],
};
