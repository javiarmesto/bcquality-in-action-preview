// The same lessons drive GitHub Markdown, the offline reader and the CLI.
const revision = 'f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7';
const pilot = '63d8cb1e909872e161bea39de2bd92a54fb92bd0';
const root = 'https://github.com/microsoft/BCQuality/blob/' + revision + '/';
const labs = [];
function add(id, slug, skill, area, article, refs, es, en) {
  labs.push({
    id,
    slug,
    skill,
    area,
    article: root + 'microsoft/knowledge/' + article + '.md',
    contract:
      'https://github.com/microsoft/BCQuality/blob/' +
      (id === '04' ? pilot : revision) +
      '/skills/' +
      skill +
      '/SKILL.md',
    refs,
    es,
    en,
  });
}
add(
  '01',
  '01-knowledge',
  'al-knowledge',
  'Privacy',
  'privacy/flowfield-flowfilter-classification-systemmetadata',
  [
    ['DataModel/BRIIncidentCue.Table.al', 13, 19],
    ['Pages/BRIIncidentActivities.Page.al', 70, 84],
    ['DataModel/BRIIncidentCue.Table.al', 34, 38],
    ['DataModel/BRIIncidentStatus.Enum.al', 6, 12],
    ['DataModel/BRIIncident.Table.al', 'field(14; "Assigned To"', 6],
    ['DataModel/BRISupportTechnician.Table.al', 'field(1; Code;', 27],
    ['Pages/BRIIncidentList.Page.al', 'view(MyOpen)', 6],
    ['Logic/BRIIncidentManagement.Codeunit.al', 33, 50],
    ['Pages/BRIIncidentActivities.Page.al', 22, 27],
  ],
  {
    title: '¿Qué cuenta «Mis incidencias abiertas»?',
    name: 'Consultar una regla',
    minutes: 15,
    intro: '¿Puede una guía explicar por qué David sigue viendo una incidencia resuelta en su contador?',
    theory:
      'Con al-knowledge haces una consulta concreta sobre AL y pides el artículo que respalda la respuesta. Aquí hay dos preguntas distintas. Una trata de cómo se clasifica un campo calculado. La otra depende de la fórmula de Barista y del usuario que abre la página.',
    flow: ['Pregunta sobre AL', 'Artículo aplicable', 'Cita y límite de la respuesta'],
    demo: 'Soporte quiere contar solo incidencias pendientes del técnico conectado. David resuelve una y el contador no baja. Lee la fórmula de My Open Incidents. Resolved y Closed son estados distintos. ¿Cuál de los dos queda fuera?',
    observe:
      'La primera consulta no encuentra una regla que identifique al usuario efectivo. Al preguntar por DataClassification sí aparece una cita. La fórmula excluye Closed y Cancelled, de modo que Resolved supera la condición de estado. OnOpenPage no asigna explícitamente el filtro. Aún hay que comprobar la correspondencia entre usuario y técnico en dos sesiones.',
    prompt:
      'Lee el ticket y sigue My Open Incidents desde la fórmula hasta OnOpenPage. ¿Qué estados admite? ¿Quién asigna User ID Filter? Busca una fuente sobre la clasificación de FlowField y FlowFilter y delimita qué explica. Distingue la regla de lo deducido del código. Propón una comprobación con dos usuarios.',
    quiz: [
      '¿Qué se deduce de la condición de estado?',
      'Resolved supera el filtro de estado. Falta comprobar la asignación.',
      'Resolved queda fuera porque ya se resolvió la incidencia.',
      0,
      'La fórmula excluye Closed y Cancelled. Un registro Resolved aún puede contar si también cumple el filtro de técnico.',
    ],
    task: 'Aplica la misma lectura a Unassigned Incidents. Para Soporte deben contar las incidencias sin técnico en New, In Progress, Pending Customer o Pending Internal. Trabaja solo con las cuatro filas de abajo. Cada una tiene un identificador ficticio.',
    extra: ['DataModel/BRIIncidentCue.Table.al', 20, 26],
    steps: [
      'Anota dos columnas por ID. Primero aplica el requisito de Soporte sin mirar AL. Luego aplica las dos condiciones de la fórmula.',
      'Predice el total de cada columna y cita la línea que explica cada desacuerdo.',
      'El contador solo muestra una cifra. Predice qué IDs deberían aparecer al pulsarlo y cómo compararías esa lista con las filas que calculaste.',
    ],
    output: 'Cuatro predicciones justificadas, dos totales y una prueba de navegación pendiente.',
    check: [
      'He evaluado estado y asignación por separado.',
      'He citado la condición que excluye una fila que Soporte necesita.',
      'Distingo una predicción de una lista observada en Business Central.',
    ],
    answer: [
      'Soporte espera U1 y U2 (2). La fórmula predice solo U1 (1). En BRIIncidentCue.Table.al, L24 exige Assigned To vacío y L25 limita el estado a New. U2 falla por estado, U3 por técnico y U4 por estado. La guía de Privacy no decide qué estados debería incluir Soporte.',
      'Con las cuatro filas aisladas, abriría el indicador y anotaría la cifra, los filtros y los IDs de la lista. Compararía la lista primero con {U1} y luego con {U1, U2}. DrillDownPageId identifica la página de destino. Falta comprobar sus filtros al abrirla.',
    ],
    bridge:
      'Has separado una regla documentada de una predicción sobre código existente. En Planning cambia el material. Encontrarás una propuesta escrita y tendrás que decidir si sus pruebas descubrirían un fallo.',
    focus:
      'En el vídeo, busca por qué se reformula la consulta. La guía de Privacy explica la clasificación del campo. Para saber qué filas cuenta, hay que leer AL.',
    basis:
      'Un FlowField calcula un valor mediante CalcFormula. El FlowFilter llamado User ID Filter aporta un criterio temporal. La clasificación automática SystemMetadata describe ambos campos. No identifica al técnico. En OnOpenPage busca si se fija ese filtro antes de CalcFields.',
    checkpoint: [
      '¿Serviría el artículo de Privacy para saber qué técnico ve David?',
      'Sí, porque el nombre del filtro es User ID Filter.',
      'Solo documenta la clasificación. Hay que comprobar el filtro efectivo.',
      1,
      'El nombre de un campo no lo rellena. Assigned To guarda un código de técnico. Compara los identificadores, además de las cifras, en dos sesiones.',
    ],
    fixture: [
      ['ID', 'Estado', 'Assigned To'],
      ['U1', 'New', 'Vacío'],
      ['U2', 'Pending Internal', 'Vacío'],
      ['U3', 'New', 'T01'],
      ['U4', 'Closed', 'Vacío'],
    ],
    depth:
      'Dos usuarios obtienen el mismo total. ¿Cómo demostrarías con dos conjuntos de IDs diferentes que esa coincidencia no basta para deducir que falta el filtro?',
    matrix: [
      ['ID', 'Soporte', 'AL', 'Motivo'],
      ['U1', 'Sí', 'Sí', 'New sin técnico'],
      ['U2', 'Sí', 'No', 'Pending Internal no es New'],
      ['U3', 'No', 'No', 'T01 asignado'],
      ['U4', 'No', 'No', 'Closed'],
    ],
    depthAnswer:
      'Dos listas con {U1, U2} y {U3, U4} tienen el mismo total. Las cifras no demuestran que los filtros sean iguales. Registra el código de técnico esperado para cada usuario y compara las filas devueltas con esa predicción.',
    transfer:
      'La demo investigaba «Mis incidencias abiertas». Para averiguar qué registros entran leímos la fórmula. El artículo de Privacy respondía a otra pregunta, cómo se clasifican los campos calculados. Ahora vas a aplicar esa distinción a un segundo contador.',
  },
  {
    title: 'What does “My Open Incidents” count?',
    name: 'Look up a rule',
    minutes: 15,
    intro: 'Can an article explain why David still sees a resolved incident in his count?',
    theory:
      'Use al-knowledge to ask a specific AL question and request the article behind the answer. There are two separate questions here. One concerns classification of a calculated field. The other depends on the Barista formula and the person opening the page.',
    flow: ['AL question', 'Relevant article', 'Citation and limits'],
    demo: 'Support wants to count only outstanding incidents for the signed-in technician. David resolves one and the count stays the same. Read My Open Incidents. Resolved and Closed are distinct states. Which one does the formula exclude?',
    observe:
      'The first lookup found no rule identifying the effective user. Asking about DataClassification surfaced a citation. The formula excludes Closed and Cancelled, so Resolved passes the status condition. OnOpenPage does not explicitly set the filter. Mapping user IDs to technicians still needs verification in two sessions.',
    prompt:
      'Read the ticket and trace My Open Incidents from the formula to OnOpenPage. Which states qualify? Who sets User ID Filter? Look up the classification of FlowField and FlowFilter. Explain what the article establishes and what you inferred from AL. Propose a check with two users.',
    quiz: [
      'What follows from the status condition?',
      'Resolved passes this condition. Assignment still needs checking.',
      'Resolved is excluded because the incident is over.',
      0,
      'Only Closed and Cancelled are excluded. A Resolved incident can still count if it meets the technician condition.',
    ],
    task: 'Apply the same reasoning to Unassigned Incidents. Support wants unassigned incidents in New, In Progress, Pending Customer or Pending Internal. Work only with these four fictional records.',
    extra: ['DataModel/BRIIncidentCue.Table.al', 20, 26],
    steps: [
      'Add two columns per ID. Apply the Support requirement before reading AL. Then apply both formula conditions.',
      'Predict both totals and cite the line behind each mismatch.',
      'The cue displays a number. Predict which IDs should appear when it opens and describe how to compare the list with your predicted rows.',
    ],
    output: 'Four justified predictions, two totals and one proposed drill-down test.',
    check: [
      'I checked status and assignment separately.',
      'I cited the condition excluding a row Support expects.',
      'I distinguish a prediction from observed Business Central behaviour.',
    ],
    answer: [
      'Support expects U1 and U2 (2). The formula predicts just U1 (1). In BRIIncidentCue.Table.al, L24 requires blank Assigned To and L25 restricts status to New. U2 fails on status, U3 on assignment and U4 on status. The Privacy article cannot decide which states Support wants.',
      'With the four records isolated, open the cue and note the count, list filters and IDs. Compare the list first with {U1} and then with {U1, U2}. DrillDownPageId identifies a destination page. Its effective filters still need verification.',
    ],
    bridge:
      'You separated a documented rule from a prediction about existing code. Planning gives you a different input, a written proposal. Would its tests catch a faulty implementation?',
    focus:
      'Watch why the query changes. The Privacy article explains field classification. To work out which rows count, you need to read AL.',
    basis:
      'A FlowField calculates a value using CalcFormula. The User ID Filter FlowFilter holds a temporary criterion. Both are automatically classified as SystemMetadata. That tells us nothing about technician identity. Look in OnOpenPage for a filter assignment before CalcFields.',
    checkpoint: [
      'Can the Privacy article tell you whose incidents David sees?',
      'Yes, the filter is called User ID Filter.',
      'It documents classification. We need to check the effective filter.',
      1,
      'Naming a field does not set it. Assigned To stores a technician code. Compare the record IDs as well as the counts in two sessions.',
    ],
    fixture: [
      ['ID', 'Status', 'Assigned To'],
      ['U1', 'New', 'Blank'],
      ['U2', 'Pending Internal', 'Blank'],
      ['U3', 'New', 'T01'],
      ['U4', 'Closed', 'Blank'],
    ],
    depth:
      'Two users get equal counts. Can you construct two different sets of IDs that show why the matching totals alone cannot prove the filter is missing?',
    matrix: [
      ['ID', 'Support', 'AL', 'Reason'],
      ['U1', 'Yes', 'Yes', 'New and unassigned'],
      ['U2', 'Yes', 'No', 'Pending Internal is not New'],
      ['U3', 'No', 'No', 'T01 assigned'],
      ['U4', 'No', 'No', 'Closed'],
    ],
    depthAnswer:
      'Lists {U1, U2} and {U3, U4} have the same size. Totals cannot prove identical filters. Record the expected technician code for each user and compare the returned rows with that prediction.',
    transfer:
      'The demo traced My Open Incidents. We read the formula to identify qualifying records. The Privacy article answered a different question about calculated field classification. Apply that distinction to a second cue.',
  },
);
add(
  '02',
  '02-planning',
  'al-plan-guidance',
  'Testing',
  'testing/ui-handlers-in-tests',
  [
    ['Pages/BRIIncidentCard.Page.al', 139, 143],
    ['Pages/BRIIncidentCard.Page.al', 207, 226],
    ['Logic/BRIIncidentManagement.Codeunit.al', 52, 55],
    ['DataModel/BRIIncidentComment.Table.al', 'key(PK;', 1],
    ['Logic/BRIIncidentManagement.Codeunit.al', 85, 97],
    ['DataModel/BRIIncidentComment.Table.al', 'trigger OnInsert()', 5],
  ],
  {
    title: '¿Aprobarías este plan?',
    name: 'Revisar un plan',
    minutes: 20,
    intro: '¿Cómo detectarías un fallo en un diálogo que aún no se ha programado?',
    theory:
      'al-plan-guidance revisa un plan escrito antes de desarrollar. En esta versión está en vista previa. Compara cada requisito con una comprobación observable. Una restricción dice qué debe conservarse. Una prueba describe cómo descubrirías que se ha incumplido.',
    flow: ['Plan existente', 'Requisito y guías', 'Restricción y prueba'],
    demo: 'En Barista, Add Comment solo muestra un mensaje. Un desarrollador propone que el técnico pueda escribir una nota, guardarla con Aceptar o descartarla con Cancelar. El paso 4 es toda la prueba funcional que propone para este cambio.',
    observe:
      'El agente encuentra el enlace del panel y detecta que falta Cancelar. Advierte que el informe es parcial. Solo leyó parte de las instrucciones del arquitecto. El diálogo sigue en el plan. Guardar al cancelar es un posible defecto que la prueba dejaría pasar.',
    prompt:
      'Usa plan.md íntegro como development-plan. Compara el paso 4 con el ticket y la ficha 50913. Describe una implementación incorrecta que pasaría esa prueba. Propón una restricción y una prueba observable. Verifica qué vínculo existe ya. Separa las reglas aplicables de las analogías y deja el plan intacto.',
    quiz: [
      '¿Qué defecto podría pasar inadvertido en el paso 4?',
      'Cancelar también guarda la nota.',
      'La nota confirmada desaparece al reabrir la ficha.',
      0,
      'El paso 4 comprueba la persistencia tras Aceptar. Una implementación que guardase con ambos botones también lo superaría.',
    ],
    task: 'Ahora hay dos incidencias del mismo cliente. Escribe «Falta una junta» en I1. El historial de I2 debe permanecer intacto. Empieza cada prueba con las dos filas ficticias de la tabla. Las dos son de tipo User y las horas corresponden al mismo día.',
    steps: [
      'Identifica cada fila mediante Incident No. y Line No. ¿Por qué pueden repetir el número de línea?',
      'Imagina un fallo que dé tres filas en total al confirmar y aun así deje una nota en la incidencia equivocada.',
      'Añade un paso 5 al plan. Comprueba Confirmar y Cancelar por separado. Tras reabrir ambas fichas, ¿qué claves, tipos, textos, fechas y autores compararías?',
    ],
    output: 'Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.',
    check: [
      'Compruebo las dos incidencias por separado.',
      'Comparo contenido e identidad además del total.',
      'Distingo el enlace de lectura de la ruta de escritura.',
    ],
    answer: [
      'Restricción. Solo Confirmar puede añadir una fila y solo en I1. Las dos filas existentes deben conservar todas sus propiedades. La clave combina incidencia y línea. Una nota nueva en I2 también daría tres filas en total.',
      'Dado el estado inicial, cuando Ana confirma «Falta una junta» en I1 y reabre ambas fichas, entonces I1 conserva su nota y contiene una nueva línea de tipo User con ese texto, Ana y una fecha y hora del intervalo de la prueba. I2 conserva su única fila original.',
      'Dadas las mismas dos filas iniciales, cuando Ana cancela la edición en I1 y reabre ambas fichas, entonces ambas colecciones coinciden campo por campo con el punto de partida. SubPageLink permite verlas. La llamada a AddComment decide dónde se escribe. Ambas pruebas quedan pendientes.',
    ],
    bridge:
      'Un plan permite anticipar fallos. Si ya hay código, el autor de la PR necesita saber qué línea cambiar y por qué.',
    focus:
      'Fíjate en dos preguntas distintas. ¿Qué hace ya la ficha? ¿Qué comportamiento se le ha olvidado probar al autor del plan?',
    basis:
      'El artículo de Testing recomienda comprobar el efecto de la acción. El ticket define el efecto que importa. SubPageLink filtra las notas que ves. AddComment recibe la incidencia en la que se escribe. Que el panel muestre las notas correctas no garantiza que la nueva se guarde en el sitio correcto.',
    checkpoint: [
      '¿Qué garantiza SubPageLink en la ficha?',
      'Qué comentarios se muestran al abrir la incidencia.',
      'Qué incidencia recibirá siempre la nueva nota.',
      0,
      'El panel filtra por Incident No. Para comprobar la escritura sigue el registro que se entrega a AddComment.',
    ],
    fixture: [
      ['Incidencia', 'Línea', 'Nota inicial', 'Autor', 'Hora'],
      ['I1', '10000', 'Llamada', 'Ana', '09:00'],
      ['I2', '10000', 'Revisión', 'Luis', '09:05'],
    ],
    depth:
      'Si al cancelar se borra una nota antigua y se inserta otra, el total no cambia. ¿Qué comparación de claves y valores lo detecta aunque se reutilice el número de línea?',
    matrix: [
      ['Acción sobre I1', 'I1', 'I2', 'Total'],
      ['Aceptar', 'Original + nueva', 'Original', '3'],
      ['Cancelar', 'Original', 'Original', '2'],
      ['Fallo al aceptar', 'Original', 'Original + nueva', '3'],
    ],
    depthAnswer:
      'Conserva una copia de cada fila por su clave compuesta y compara todos los valores. Si necesitas detectar un borrado seguido de una reinserción idéntica, comprueba también la identidad de sistema del registro o registra las operaciones durante la prueba.',
    transfer:
      'El paso 4 pide ver la nota después de confirmar. En AL hay dos recorridos distintos. SubPageLink relaciona el panel de comentarios con la ficha. AddComment recibe el registro en el que guardar la nota. Investiga qué puede fallar aunque el panel esté bien configurado.',
  },
  {
    title: 'Would you approve this plan?',
    name: 'Challenge a plan',
    minutes: 20,
    intro: 'How would you spot a flaw in a dialog before anyone builds it?',
    theory:
      'al-plan-guidance reviews a written plan before development. It is a preview in this workshop. Match each requirement to an observable check. A constraint describes what must hold. A test describes how to detect a violation.',
    flow: ['Existing plan', 'Requirement and guidance', 'Constraint and test'],
    demo: 'In Barista, Add Comment just shows a message. The plan would let a technician enter a note, save it with OK or discard it with Cancel. Step 4 is the entire functional test proposed for this change.',
    observe:
      'The agent finds the existing link and flags the missing Cancel test. It reports partial coverage, having read only part of the architect instructions. The dialog is still a proposal. Saving on Cancel is a possible defect this test would miss.',
    prompt:
      'Use the complete plan.md as development-plan. Compare step 4 with the ticket and page 50913. Describe a faulty implementation that would pass this test. Propose a constraint and an observable test. Check which link already exists. Distinguish applicable rules from analogies and leave the plan intact.',
    quiz: [
      'Which defect could slip through step 4?',
      'Cancel saves the note too.',
      'The confirmed note disappears after reopening.',
      0,
      'Step 4 checks persistence after OK. A dialog that saved on both buttons would also pass.',
    ],
    task: 'The same customer has two incidents. Enter “A seal is missing” in I1. The history of I2 must stay intact. Start each test from these fictional rows. Both have type User and the times refer to the same date.',
    steps: [
      'Identify each row by Incident No. and Line No. Why can both rows have the same line number?',
      'Imagine a defect that leaves three rows in total after confirmation but writes the new note to the wrong incident.',
      'Add step 5 to the plan. Check OK and Cancel separately. After reopening both cards, which keys, types, texts, dates and authors will you compare?',
    ],
    output: 'One constraint and two Given / When / Then tests. Leave the dialog unimplemented.',
    check: [
      'I check each incident separately.',
      'I compare identity and contents as well as counts.',
      'I distinguish display filtering from the write path.',
    ],
    answer: [
      'Constraint. Only OK can append a row and only to I1. Preserve every field of the two existing rows. The key combines incident and line. A new note on I2 would also give three rows in total.',
      'Given the initial rows, when Ana confirms “A seal is missing” on I1 and reopens both cards, then I1 retains its note and gains a new line of type User with that text, Ana and a timestamp within the test interval. I2 retains its single original row.',
      'Given the same starting rows, when Ana cancels on I1 and reopens both cards, then both collections match the baseline field for field. SubPageLink controls visibility. The record passed to AddComment determines the write. Both tests are proposals.',
    ],
    bridge:
      'Plans help anticipate defects. Once there is a pull request, the author needs to know which line to change and why.',
    focus:
      'Watch for two separate questions. What does the card already do? What behaviour did the author forget to test?',
    basis:
      'The Testing article recommends checking the outcome of an action. The ticket defines the outcome that matters. SubPageLink filters visible notes. AddComment receives the incident to write to. A correctly filtered pane cannot guarantee a correctly targeted write.',
    checkpoint: [
      'What does SubPageLink control on the card?',
      'Which comments appear when the incident opens.',
      'Which incident will always receive a new note.',
      0,
      'The pane filters on Incident No. To verify the write, trace the record passed to AddComment.',
    ],
    fixture: [
      ['Incident', 'Line', 'Original note', 'Author', 'Time'],
      ['I1', '10000', 'Call', 'Ana', '09:00'],
      ['I2', '10000', 'Inspection', 'Luis', '09:05'],
    ],
    depth:
      'Deleting an old note and inserting a new one on Cancel preserves the total. Which comparison would detect that even if the line number were reused?',
    matrix: [
      ['Action on I1', 'I1', 'I2', 'Total'],
      ['OK', 'Original + new', 'Original', '3'],
      ['Cancel', 'Original', 'Original', '2'],
      ['Fault on OK', 'Original', 'Original + new', '3'],
    ],
    depthAnswer:
      'Keep a snapshot of every row keyed by its composite key and compare all values. To detect deletion and reinsertion with identical values, also compare system record identity or capture the operations during the test.',
    transfer:
      'The plan checks that a confirmed note is visible. There are two paths in AL. SubPageLink connects the comments pane to the card. AddComment receives the record for the write. Investigate what might fail even with a correctly configured pane.',
  },
);
add(
  '03',
  '03-review',
  'al-code-review',
  'Security',
  'security/secrets-isolated-storage',
  [['DataModel/BRISalesSetupExt.TableExt.al', 1, 12]],
  {
    title: '¿Bloquearías esta PR de cinco líneas?',
    name: 'Revisar el código',
    minutes: 15,
    intro: '¿Qué parte de un informe de revisión defenderías ante quien propone el cambio?',
    theory:
      'Una pull request (PR) propone incorporar un cambio. Su diff muestra qué líneas cambiarían. al-code-review contrasta esas líneas con las prácticas aplicables. Pide la ubicación, la regla, el riesgo y una alternativa. Comprueba por separado cada afirmación sobre el entorno.',
    flow: ['Diff de la PR', 'Regla de Security', 'Comentario verificable'],
    demo: 'Barista necesita enviar incidencias a un proveedor. Esta propuesta de cambio (PR) guardaría su clave de API en la configuración de ventas. El envío aún no existe. Estas cinco líneas son todo el cambio. ¿Qué puedes demostrar al leerlas?',
    observe:
      'El agente acierta al cuestionar el campo y se equivoca al llamar global a la tabla. El ponente aporta los símbolos de BC 29. El agente rectifica. Cambia la explicación de a quién afectaría el riesgo. Sigue siendo necesario revisar dónde se guarda la clave.',
    prompt:
      'Usa labs/BRI-03.diff como pr-diff. Revisa solo las cinco líneas añadidas y el dominio Security. Lee la tabla base del ejercicio en main y distingue el estado propuesto del existente. Señala ubicación, regla, impacto y corrección si procede. ¿Qué falta para decidir el ámbito por empresa? No presupongas que se ha desplegado.',
    quiz: [
      '¿Qué comentario puedes justificar con estas cinco líneas?',
      'El proveedor ya ha sufrido una filtración.',
      'El diseño prevé guardar la clave en un campo Text[250].',
      1,
      'El diff declara una estructura. No muestra un valor de clave, ni un despliegue, ni quién ha leído el dato.',
    ],
    task: 'El autor propone ocultar el control en la página, mantener CustomerContent y dejar que un proceso en segundo plano lea la clave. Responde como revisor. El diff es una propuesta para la tabla de configuración de ventas. El proveedor aún no ha confirmado si comparte cuenta entre empresas.',
    steps: [
      'En el diff, la primera línea añadida sería la 11 del archivo propuesto. Explica qué protege cada medida y qué riesgo sigue presente.',
      'Para dos empresas, compara una cuenta por empresa con una cuenta común. ¿Qué preguntarías sobre la rotación antes de elegir el ámbito de almacenamiento?',
      'Diseña una prueba en segundo plano con dos empresas y valores ficticios. Incluye qué ocurriría si falta el de una empresa. No imprimas valores ni contactes con el proveedor.',
    ],
    output:
      'Un comentario de PR de hasta 100 palabras con decisión, línea, fuente, alternativa y pregunta abierta. Añade la prueba por separado.',
    check: [
      'Identifico el campo y el riesgo sin afirmar que hubo una filtración.',
      'Distingo clasificación, almacenamiento y ámbito.',
      'La prueba comprueba qué recupera el proceso sin mostrar secretos.',
    ],
    answer: [
      'Comentario de PR. Solicito cambios en BRISalesSetupExt.TableExt.al, línea 11 propuesta, campo 50901. Ocultar el control no protege el dato almacenado. CustomerContent lo clasifica. Según el artículo de Security sobre secretos, usaría IsolatedStorage en lugar de Text[250]. ¿Cada empresa rota su clave por separado o comparten la cuenta? Confirmemos eso antes de elegir el ámbito.',
      'Prueba propuesta. Con cuentas separadas, prepara valores ficticios distintos en A y B. Ejecuta la lectura de fondo bajo la identidad prevista en ambas empresas y compara internamente con su valor esperado. Retira el de A en los datos de prueba. A debe informar de que falta configuración y B seguir igual. Registra solo éxito o fallo.',
      'Si la cuenta es común, acuerda qué empresas están autorizadas y verifica el alcance de la rotación. La tabla por empresa no impone una política al proveedor. No se ha ejecutado ningún envío.',
    ],
    bridge:
      'Una conclusión correcta puede incluir una suposición equivocada. En el siguiente laboratorio decidiremos qué hacer antes de que exista código nuevo.',
    focus:
      'En la grabación, separa dos afirmaciones del agente. Cuestiona el lugar donde se guardaría la clave y afirma que todas las empresas verían el mismo dato. ¿Qué evidencia necesita cada una?',
    basis:
      'El artículo de Security recomienda IsolatedStorage para los secretos. CustomerContent clasifica el dato y ocultar un control cambia la presentación. La tabla base 311, Sales & Receivables Setup, no declara DataPerCompany en los símbolos de Base Application 29.0.54011.55644. El valor predeterminado es true. La tabla es por empresa. Queda decidir si el proveedor comparte una cuenta.',
    checkpoint: [
      'La tabla es por empresa. ¿Qué decisión sigue pendiente?',
      'Ninguna. La tabla decide quién comparte cuenta.',
      'Confirmar si el proveedor usa una cuenta por empresa o una común.',
      1,
      'La propiedad de la tabla describe cómo se separan sus filas. El contrato con el proveedor determina el alcance que debe tener el secreto.',
    ],
    depth:
      'El administrador rota la clave y la cola se ejecuta con otra identidad. ¿Qué fallaría si el almacenamiento estuviera ligado solo al usuario que la introdujo?',
    matrix: [
      ['Afirmación', 'Evidencia', 'Estado'],
      ['Se propone Text[250]', 'Diff, campo 50901', 'Comprobable'],
      ['La tabla es global', 'Símbolos y valor predeterminado', 'Refutada'],
      ['Comparten una cuenta', 'Contrato del proveedor', 'Pendiente'],
    ],
    depthAnswer:
      'La tarea de fondo podría no encontrar el valor del administrador. Prueba captura, lectura y rotación con identidades distintas, manteniendo el ámbito acordado y verificando también un acceso que debería fallar.',
    transfer:
      'La primera revisión cuestionaba guardar la clave en un campo normal. Después se corrigió una afirmación del agente sobre la tabla. Ahora debes responder a la alternativa del autor sin repetir aquella suposición.',
  },
  {
    title: 'Would you block this five-line PR?',
    name: 'Review code',
    minutes: 15,
    intro: 'Which parts of a review would you defend in front of the pull request author?',
    theory:
      'A pull request (PR) proposes a change. Its diff shows which lines would change. al-code-review checks those lines against relevant practices. Ask for the location, rule, risk and an alternative. Verify each claim about the environment separately.',
    flow: ['PR diff', 'Security rule', 'Verifiable review comment'],
    demo: 'Barista needs to send incidents to a provider. The pull request proposes storing its API key in sales setup. The five lines shown are the entire change. The export is still pending. What can you prove from this diff?',
    observe:
      'The agent correctly questions the field but mistakenly calls the table global. The presenter supplies BC 29 symbol evidence. The agent revises the scope. That changes who could be affected. The storage concern remains.',
    prompt:
      'Use labs/BRI-03.diff as pr-diff. Review only the five added lines in the Security domain. Read the original extension on main and distinguish the proposal from the current state. Identify location, rule, impact and correction if warranted. What information is missing to decide company scope? Do not assume deployment.',
    quiz: [
      'Which review comment can these five lines support?',
      'The provider has already suffered a leak.',
      'The design would store the key in a Text[250] field.',
      1,
      'The diff defines a structure. It shows no actual key, deployment or reader.',
    ],
    task: 'The author offers to hide the page control, keep CustomerContent and let a background job read the key. Respond as the reviewer. The diff proposes a sales setup field. The provider has yet to confirm whether companies share an account.',
    steps: [
      'The first added line would be line 11 of the proposed file. Explain what each measure protects and what risk remains.',
      'Compare separate accounts with a shared account across two companies. What would you ask about rotation before choosing storage scope?',
      'Design a background test with two companies and fictional values. Include a missing value in one company. Never print values or contact the provider.',
    ],
    output:
      'A PR comment of up to 100 words with a decision, line, source, alternative and open question. Add the test separately.',
    check: [
      'I identify the risk without claiming a leak.',
      'I distinguish classification, storage and scope.',
      'My test checks what the job retrieves without displaying secrets.',
    ],
    answer: [
      'PR comment. Request changes in BRISalesSetupExt.TableExt.al, proposed line 11, field 50901. Hiding a control does not protect stored data. CustomerContent classifies it. Following the Security article on secrets, use IsolatedStorage instead of Text[250]. Does each company rotate its own key or do they share an account? Confirm this before choosing the scope.',
      'Proposed test. For separate accounts, set distinct dummy values in A and B. Run the background lookup under the intended identity in each company. Compare internally against the expected value. Remove A’s test value. A should report missing setup and B should be unaffected. Record pass or fail only.',
      'For a shared account, agree which companies have access and verify the intended rotation scope. Per-company storage in a table cannot dictate provider policy. No external request has run.',
    ],
    bridge:
      'A sound recommendation can include a faulty assumption. Next we will make design decisions before any new code exists.',
    focus:
      'Separate two claims in the recording. The agent questions where the key would be stored and says all companies would see the same data. What evidence does each claim need?',
    basis:
      'The Security article recommends IsolatedStorage for secrets. CustomerContent classifies data and hiding a control affects presentation. Base table 311, Sales & Receivables Setup, omits DataPerCompany in Base Application 29.0.54011.55644 symbols. Its default is true. The table stores separate company data. A shared provider account remains an open question.',
    checkpoint: [
      'The table is per company. What decision remains?',
      'None. The table decides who shares an account.',
      'Confirm whether companies share the provider account.',
      1,
      'The table property explains how rows are separated. The agreement with the provider determines the scope the secret needs.',
    ],
    depth:
      'An administrator rotates the key. A job runs under a different identity. What breaks if storage belongs only to the user who entered it?',
    matrix: [
      ['Claim', 'Evidence', 'Status'],
      ['Text[250] proposed', 'Diff, field 50901', 'Verifiable'],
      ['The table is global', 'Symbols and default', 'Refuted'],
      ['One shared account', 'Provider agreement', 'Open'],
    ],
    depthAnswer:
      'The job may not see the administrator’s value. Test entry, retrieval and rotation under different identities within the agreed scope. Include a read that should fail.',
    transfer:
      'The first review questioned storing the key in an ordinary field. The agent then corrected a claim about the table. Respond to the author’s alternative without repeating that assumption.',
  },
);
add(
  '04',
  '04-feature',
  'al-feature-design',
  'Data modeling',
  'data-modeling/owning-table-must-delete-dependents-in-ondelete',
  [
    ['Logic/BRIIncidentManagement.Codeunit.al', 33, 50],
    ['DataModel/BRISupportTechnician.Table.al', 'field(1; Code;', 27],
    ['Logic/BRIIncidentManagement.Codeunit.al', 85, 97],
    ['Logic/BRIIncidentManagement.Codeunit.al', 57, 68],
    ['DataModel/BRIIncident.Table.al', 'field(14; "Assigned To"', 6],
  ],
  {
    title: '¿Quién se hace cargo de la llamada?',
    name: 'Diseñar una mejora',
    minutes: 20,
    intro: '¿Qué necesita decidir el equipo cuando todavía no hay plan ni código para una mejora?',
    theory:
      'al-feature-design parte de una petición y del repositorio. Propone qué objetos necesitarías, cómo cambiarían los datos y qué decisiones siguen abiertas. La grabación usa un piloto experimental separado de BCQuality 1.11. El resultado es una propuesta para discutir antes de planificar.',
    flow: ['Petición del usuario', 'Objetos y estados', 'Diseño y decisiones abiertas'],
    demo: 'David termina su turno y el cliente espera una llamada. Hoy AssignIncident cambia de técnico al instante. Soporte quiere que David siga a cargo hasta que otra persona acepte. Elige a quién se ofrece el relevo y piensa qué debería rechazar el servidor.',
    variants: ['A · Solo Carmen puede aceptar', 'B · Puede aceptar cualquier técnico autorizado del turno'],
    observe:
      'En el vídeo A, la repregunta final corrige una confusión entre reasignar hoy y aceptar en el diseño. En B, la prueba propuesta exige una sola aceptación y un comentario de asignación. Queda por implementar y comprobar el comportamiento en ambas sesiones.',
    prompt:
      'Usa el ticket como requisito y lee AssignIncident y BRI Support Technician. Separa el comportamiento actual del propuesto. Describe la identidad de quien acepta, la transición de estado, el historial y una prueba con dos sesiones. Señala las decisiones del equipo y las fuentes. No escribas la implementación ni generes archivos.',
    quiz: [
      '¿Qué cambia al introducir la aceptación?',
      'Entre la petición y la respuesta sigue habiendo un responsable.',
      'Basta con cambiar al técnico en cuanto se pide el relevo.',
      0,
      'La asignación inmediata no representa una petición pendiente. Hace falta definir quién sigue a cargo hasta que se acepte.',
    ],
    task: 'Usa un caso válido para las dos variantes. David está a cargo y Carmen está autorizada. Ella abre la petición pendiente. Antes de que pulse Aceptar, David resuelve la incidencia. La pantalla de Carmen todavía muestra la petición abierta. ¿Qué debe ocurrir al confirmar?',
    steps: [
      'Separa los estados de la incidencia y del relevo. Para cada transición indica la acción, la condición y el responsable. Incluye qué pasa si nadie acepta.',
      'Compara dos órdenes. Primero se confirma la resolución y luego la aceptación. Después parte del mismo estado inicial e invierte el orden. ¿Qué datos necesita releer el servidor en cada caso?',
      'Escribe dos pruebas con el historial esperado y una pregunta para Soporte. Distingue tu política de lo que ya hace Barista.',
    ],
    output:
      'Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.',
    check: [
      'Distingo asignar de aceptar.',
      'Incluyo una decisión del servidor ante una pantalla obsoleta.',
      'Separo mi política propuesta de lo que hace Barista hoy.',
    ],
    answer: [
      'Política propuesta. La solicitud conserva a David como responsable y registra quién pide el cambio. Al confirmar, el servidor debe validar conjuntamente el estado vigente, la identidad y los permisos. Una segunda sesión no puede confirmar la misma transición.',
      'Prueba 1. David resuelve primero. El relevo queda cancelado y se conserva la resolución. La aceptación tardía de Carmen informa del cambio. No reasigna ni crea un comentario de aceptación.',
      'Prueba 2. Carmen acepta primero. Se registra una aceptación y un cambio de técnico. En esta propuesta solo quien está a cargo puede resolver. Al releer la incidencia, el servidor rechaza la resolución de David y conserva la asignación a Carmen. Soporte debe confirmar esa política y el plazo para escalar un relevo sin respuesta.',
    ],
    bridge:
      'Elige una decisión de tu propia extensión. Escribe qué sabes, qué fuente puedes abrir y qué comprobación sigue pendiente.',
    focus:
      'Elige una grabación. En A observa a quién se permite aceptar. En B observa qué pasa si dos personas autorizadas lo intentan a la vez. Ninguna de las dos funciones está implementada.',
    basis:
      'AssignIncident verifica que el código de destino pertenezca a un técnico activo. El procedimiento no vincula por sí mismo al usuario conectado con el destinatario. ResolveIncident cambia el estado de la incidencia. La solicitud de relevo sería un registro nuevo. La guía de Data Modeling trata de qué hacer con registros dependientes al borrar su propietario. No determina los permisos ni resuelve la concurrencia.',
    checkpoint: [
      '¿Basta con comprobar que Carmen es una técnica activa?',
      'Sí, demuestra quién ha pulsado Aceptar.',
      'Falta comprobar que quien pulsa puede aceptar esa solicitud.',
      1,
      'Validar al técnico de destino y autorizar al usuario conectado son comprobaciones distintas. En B también hay que impedir una segunda aceptación.',
    ],
    matrix: [
      ['Inicio', 'Acción y condición', 'Relevo resultante', 'Responsable'],
      ['Sin solicitud', 'David pide relevo', 'Pendiente', 'David'],
      ['Pendiente', 'Aceptación válida', 'Aceptado', 'Carmen'],
      ['Pendiente', 'David resuelve', 'Cancelado', 'David al cierre'],
      ['Cancelado', 'Aceptación tardía', 'Cancelado', 'Sin cambio'],
      ['Pendiente', 'Se agota el plazo', 'Escalado', 'David hasta sustitución'],
    ],
    depth:
      '¿Podría alguien eludir tu regla usando la acción de reasignación que ya existe? Explica dónde aplicarías la misma política y cómo probarías las dos rutas.',
    depthAnswer:
      'Centraliza la condición en la lógica de negocio que autoriza el cambio. Intenta reasignar desde la acción existente con una petición pendiente y verifica que se aplique la misma decisión, o una excepción autorizada que deje rastro.',
    transfer:
      'Barista permite reasignar una incidencia al instante. El nuevo requisito separa pedir un relevo de aceptarlo. Da igual si la petición se ofrece solo a Carmen o a todo el turno. En este ejercicio ella puede aceptarla siempre que siga pendiente.',
  },
  {
    title: 'Who owns the callback?',
    name: 'Design a feature',
    minutes: 20,
    intro: 'What does the team need to decide before a new feature has a plan or a diff?',
    theory:
      'al-feature-design starts with a request and the repository. It proposes objects, data changes and open decisions. The recording uses an experimental pilot separate from BCQuality 1.11. Its output is a proposal to discuss before planning.',
    flow: ['User request', 'Objects and states', 'Design and open decisions'],
    demo: 'David’s shift is ending and a customer expects a call. Today AssignIncident changes technicians immediately. Support wants David to remain responsible until someone accepts. Choose who can take over and consider what the server should reject.',
    variants: ['A · Only Carmen may accept', 'B · Any authorised technician on shift may accept'],
    observe:
      'In A, the final follow-up corrects a mix-up between reassignment today and acceptance in the proposed design. In B, the proposed test expects a single acceptance and one assignment comment. Both scenarios still need implementation and runtime verification.',
    prompt:
      'Use the ticket as the requirement. Read AssignIncident and BRI Support Technician. Separate current and proposed behaviour. Explain the accepting user’s identity, state transition, history and a two-session test. List decisions for the team and supporting sources. Do not implement or generate files.',
    quiz: [
      'What changes when you introduce acceptance?',
      'Someone remains accountable while a request is pending.',
      'The technician should change as soon as the request is made.',
      0,
      'Immediate assignment cannot represent a pending request. Decide who remains responsible until acceptance.',
    ],
    task: 'Use a case that works under both policies. David owns the callback and Carmen is authorised. She opens the pending request. David resolves the incident before she presses Accept. Her screen still shows an open request. What should happen when she confirms?',
    steps: [
      'Distinguish incident state from handover state. For each transition give the action, condition and owner. Include the case where nobody accepts.',
      'Compare two orders. Commit resolution before acceptance. Then start again and reverse the order. What must the server read again each time?',
      'Write two tests with expected history and one question for Support. Distinguish your proposed policy from existing Barista behaviour.',
    ],
    output:
      'A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.',
    check: [
      'I distinguish assignment from acceptance.',
      'I specify a server decision for a stale screen.',
      'I distinguish my policy from current behaviour.',
    ],
    answer: [
      'Proposed policy. David remains responsible and the request records who initiated it. At confirmation the server must check current state, identity and permissions together. A second session cannot commit the same transition.',
      'Test 1. David resolves first. Cancel the request and preserve the resolution. Tell Carmen the state changed. Her late acceptance neither reassigns the incident nor creates an acceptance comment.',
      'Test 2. Carmen accepts first. Record one acceptance and one change of technician. Under this proposed policy only the current owner can resolve. The server rereads the incident, rejects David’s resolution and keeps Carmen assigned. Support must confirm that policy and decide when an unanswered request should escalate.',
    ],
    bridge:
      'Choose one decision in your own extension. Write down what you know, the source you can open and the check still outstanding.',
    focus:
      'Pick a recording. In A watch who may accept. In B consider two authorised technicians acting at the same time. Neither handover is implemented.',
    basis:
      'AssignIncident checks that the target code belongs to an active technician. The procedure itself does not tie the signed-in user to the recipient. ResolveIncident changes incident status. The handover request would be a new record. The Data Modeling article covers deleting dependent rows with an owning record. It cannot settle permissions or concurrency.',
    checkpoint: [
      'Is it enough to check that Carmen is an active technician?',
      'Yes, it proves who pressed Accept.',
      'We must also check that the caller may accept this request.',
      1,
      'Validating a target technician and authorising the current user are distinct checks. B must also prevent a second acceptance.',
    ],
    matrix: [
      ['Before', 'Action and condition', 'New request state', 'Owner'],
      ['No request', 'David asks', 'Pending', 'David'],
      ['Pending', 'Valid acceptance', 'Accepted', 'Carmen'],
      ['Pending', 'David resolves', 'Cancelled', 'David at resolution'],
      ['Cancelled', 'Late acceptance', 'Cancelled', 'Unchanged'],
      ['Pending', 'Deadline passes', 'Escalated', 'David until replaced'],
    ],
    depth:
      'Could someone bypass your rule by using the existing reassignment action? Where would you enforce the same policy and how would you test both routes?',
    depthAnswer:
      'Enforce the condition in the business logic that authorises reassignment. Try the existing action with a pending request and verify that it follows the same decision or records an authorised exception.',
    transfer:
      'Barista can reassign an incident immediately. The new requirement separates asking for a handover from accepting it. Whether the offer is for Carmen alone or the whole shift, assume she may accept while it remains pending.',
  },
);
module.exports = { labs, root, pilot, revision };
