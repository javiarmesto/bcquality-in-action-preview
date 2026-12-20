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
    intro: '¿Por qué aparece un artículo sobre privacidad cuando preguntas por un contador?',
    theory:
      'al-knowledge responde a una pregunta de desarrollo a partir de los artículos disponibles. Prueba a preguntar si un campo calculado necesita una clasificación de datos explícita. Luego abre la cita. ¿Te permite explicar también el valor que ve un usuario?',
    flow: ['Pregunta concreta', 'Artículo y alcance', 'Respuesta con fuentes'],
    demo: 'En Barista, David acaba de resolver la avería de una cafetera. Soporte espera que desaparezca de «Mis incidencias abiertas». La cifra sigue igual. Antes de buscar un fallo en la página, lee las dos condiciones que usa My Open Incidents para contar una fila.',
    observe:
      'La primera consulta no encuentra una regla que identifique al usuario efectivo. Al preguntar por DataClassification sí aparece una cita. La fórmula excluye Closed y Cancelled, de modo que Resolved supera la condición de estado. OnOpenPage no asigna explícitamente el filtro. Aún hay que comprobar la correspondencia entre usuario y técnico en dos sesiones.',
    prompt:
      'En AL para Business Central 29, ¿debo declarar DataClassification explícitamente en un FlowField de tipo Count y en el FlowFilter que utiliza? ¿Qué implica la regla para la clasificación de los campos almacenados de origen?',
    quiz: [
      'Supón que el filtro de técnico coincide. ¿Qué cambio haría bajar este contador en una unidad, sin tocar otras filas?',
      'Pasar de In Progress a Resolved.',
      'Pasar de Resolved a Closed.',
      1,
      'La condición excluye Closed y Cancelled. In Progress y Resolved la cumplen. Solo la segunda transición saca la fila del recuento. En la sesión real aún queda verificar la coincidencia del técnico.',
    ],
    task: 'Soporte pide contar las filas sin técnico en New, In Progress, Pending Customer o Pending Internal. Usa solo estas cinco filas y ningún filtro adicional. Primero anota los IDs que espera Soporte. Después contrasta la fórmula actual y dos propuestas.',
    extra: ['DataModel/BRIIncidentCue.Table.al', 20, 26],
    steps: [
      'Explica qué fila falta en la fórmula actual y por qué. Identifica el cambio que da la cifra correcta con los IDs equivocados.',
      'Escribe una condición para Assigned To y otra para Status que cumplan el requisito.',
      'Diseña la comprobación al pulsar el indicador. ¿Qué compararías si la lista muestra la cifra esperada?',
    ],
    output: 'Entrega los IDs esperados, tu regla de selección y una prueba de navegación.',
    check: [
      'He evaluado estado y asignación por separado.',
      'He citado la condición que excluye una fila que Soporte necesita.',
      'Distingo una predicción de una lista observada en Business Central.',
    ],
    answer: [
      'Soporte espera U1 y U2 (2). La fórmula predice solo U1 (1). En BRIIncidentCue.Table.al, L24 exige Assigned To vacío y L25 limita el estado a New. U2 falla por estado, U3 por técnico y tanto U4 como U5 por estado. La guía de Privacy no decide qué estados debería incluir Soporte.',
      'Exigiría Assigned To vacío y uno de los cuatro estados acordados. Con las cinco filas aisladas, abriría el indicador y compararía sus filtros y los IDs de la lista con {U1, U2}. La propuesta A devuelve {U1, U3}. Ambas cifras son 2. DrillDownPageId identifica la página, pero hay que comprobar los filtros que recibe.',
    ],
    bridge:
      'Has separado una regla documentada de una predicción sobre código existente. En Planning cambia el material. Encontrarás una propuesta escrita y tendrás que decidir si sus pruebas descubrirían un fallo.',
    focus:
      'Busca el momento en que cambia la pregunta. Antes de leer la respuesta, di qué dato necesitarías observar para identificar al técnico conectado.',
    basis:
      'Un FlowField calcula el valor con CalcFormula. Un FlowFilter aporta un filtro temporal a la variable de registro. La plataforma clasifica ambos como SystemMetadata. Si la fórmula lee datos personales, revisa la clasificación del campo almacenado. Para explicar el recuento, sigue Assigned To hasta el código de técnico y comprueba el filtro efectivo antes de CalcFields.',
    checkpoint: [
      'Dos sesiones muestran un total de 2 en My Open Incidents. ¿Qué comprobarías para saber si el filtro distingue a los técnicos?',
      'Recalcular el total tras actualizar ambas páginas.',
      'Comparar los códigos esperados, el filtro efectivo y los IDs incluidos.',
      1,
      'Dos conjuntos diferentes pueden tener el mismo tamaño. Usa dos técnicos con incidencias conocidas y distintas. Comprueba también los filtros de la lista al abrir el indicador.',
    ],
    fixture: [
      ['ID', 'Estado', 'Assigned To'],
      ['U1', 'New', 'Vacío'],
      ['U2', 'Pending Internal', 'Vacío'],
      ['U3', 'New', 'T01'],
      ['U4', 'Closed', 'Vacío'],
      ['U5', 'Resolved', 'Vacío'],
    ],
    depth:
      'En estas cinco filas, ¿qué diferencia hay entre admitir únicamente los cuatro estados acordados y excluir Closed, Cancelled y Resolved? ¿Y si mañana se añade On Hold?',
    matrix: [
      ['ID', 'Soporte', 'AL', 'Motivo'],
      ['U1', 'Sí', 'Sí', 'New sin técnico'],
      ['U2', 'Sí', 'No', 'Pending Internal no es New'],
      ['U3', 'No', 'No', 'T01 asignado'],
      ['U4', 'No', 'No', 'Closed'],
      ['U5', 'No', 'No', 'Resolved'],
    ],
    depthAnswer:
      'Ambas condiciones dan el mismo resultado hoy. La lista de exclusión admitiría On Hold automáticamente. Añade U6 sin técnico con ese estado hipotético y acuerda con Soporte si debe contar antes de cambiar la regla.',
    transfer:
      'Cambia de indicador. En «Incidencias sin asignar», Soporte quiere saber qué trabajo sigue esperando técnico. Una corrección puede dar la cifra esperada y seguir ocultando una incidencia urgente.',
    heading: 'Knowledge · ¿Qué respalda la cita?',
    protocol:
      'La skill recibe el texto exacto de tu pregunta como knowledge-query. Busca la regla, lee el artículo completo y devuelve una respuesta con sus fuentes. Si la colección no cubre la duda, conserva ese límite. La investigación del código empieza después, contigo.',
    follow:
      'Después de leer la respuesta, abre BRIIncidentCue y BRIIncidentActivities. Sigue el campo desde CalcFormula hasta OnOpenPage. Anota qué valor necesitaría User ID Filter para David y dónde podrías observarlo. La consulta del vídeo se reformuló. El prompt retoma la segunda pregunta y añade la revisión de los campos de origen.',
    practice: {
      title: '¿Qué filas entrarían en el contador?',
      labels: ['U1', 'U1, U2', 'U1, U3', 'U1, U2, U5'],
      rows: [
        [
          'Fórmula actual de Unassigned Incidents, líneas 24 y 25.',
          0,
          'U2 y U5 están libres, pero el estado exigido es New. U3 tiene técnico.',
        ],
        [
          'Propuesta A. Conservar solo la condición de estado New.',
          2,
          'Al eliminar la condición sobre Assigned To entra U3. El total coincide con el de Soporte por casualidad.',
        ],
        [
          'Propuesta B. Exigir técnico vacío y copiar la condición de estado de My Open Incidents.',
          3,
          'La exclusión de Closed y Cancelled deja pasar U5. Soporte ya no considera pendiente una incidencia Resolved.',
        ],
      ],
    },
  },
  {
    title: 'What does “My Open Incidents” count?',
    name: 'Look up a rule',
    minutes: 15,
    intro: 'Why would a question about a counter lead you to a privacy article?',
    theory:
      'al-knowledge answers a development question using the available articles. Ask whether a calculated field needs an explicit data classification. Then open the citation. Does it also explain the value a particular user sees?',
    flow: ['Focused question', 'Article and scope', 'Sourced answer'],
    demo: 'David has just resolved a coffee machine fault in Barista. Support expects it to drop out of My Open Incidents. The count stays the same. Before blaming the page, read the two conditions a row must meet to be counted.',
    observe:
      'The first lookup found no rule identifying the effective user. Asking about DataClassification surfaced a citation. The formula excludes Closed and Cancelled, so Resolved passes the status condition. OnOpenPage does not explicitly set the filter. Mapping user IDs to technicians still needs verification in two sessions.',
    prompt:
      'In AL for Business Central 29, should I explicitly declare DataClassification on a Count FlowField and the FlowFilter it uses? What does that rule imply for the classification of the underlying stored fields?',
    quiz: [
      'The technician filter matches. Which change would reduce this count by one, with all other rows unchanged?',
      'Moving from In Progress to Resolved.',
      'Moving from Resolved to Closed.',
      1,
      'The condition excludes Closed and Cancelled. Both In Progress and Resolved pass. Only the second transition removes the row. The actual technician match still needs checking in the session.',
    ],
    task: 'Support wants unassigned rows in New, In Progress, Pending Customer or Pending Internal. Use only these five rows with no other filters. Write down the IDs Support expects before comparing the current formula with two proposals.',
    extra: ['DataModel/BRIIncidentCue.Table.al', 20, 26],
    steps: [
      'Identify the row missing from the current formula and explain why. Find the change that gives the right count with the wrong IDs.',
      'Write one condition for Assigned To and another for Status that satisfy the requirement.',
      'Design a drill-down check. What would you compare if the list showed the expected count?',
    ],
    output: 'Submit the expected IDs, your selection rule and a drill-down test.',
    check: [
      'I checked status and assignment separately.',
      'I cited the condition excluding a row Support expects.',
      'I distinguish a prediction from observed Business Central behaviour.',
    ],
    answer: [
      'Support expects U1 and U2 (2). The formula predicts just U1 (1). In BRIIncidentCue.Table.al, L24 requires blank Assigned To and L25 restricts status to New. U2 fails on status, U3 on assignment and both U4 and U5 on status. The Privacy article cannot decide which states Support wants.',
      'Require a blank Assigned To and one of the four agreed statuses. With the five rows isolated, open the cue and compare the list filters and IDs with {U1, U2}. Proposal A returns {U1, U3}. Both counts are 2. DrillDownPageId identifies the page, but the filters it receives still need checking.',
    ],
    bridge:
      'You separated a documented rule from a prediction about existing code. Planning gives you a different input, a written proposal. Would its tests catch a faulty implementation?',
    focus:
      'Listen for the change of question. Before reading the answer, identify the value you would need to observe to establish which technician is signed in.',
    basis:
      'A FlowField uses CalcFormula to compute its value. A FlowFilter supplies a temporary filter on the record variable. Both are classified as SystemMetadata automatically. If the formula reads personal data, check the classification of the stored field. To explain the count, trace Assigned To to the technician code and inspect the effective filter before CalcFields.',
    checkpoint: [
      'Two sessions both show 2 under My Open Incidents. How would you check whether the filter distinguishes the technicians?',
      'Recalculate the total after refreshing both pages.',
      'Compare expected codes, effective filters and included IDs.',
      1,
      'Different sets can have the same size. Use two technicians with distinct, known assignments. Also check the list filters when opening the cue.',
    ],
    fixture: [
      ['ID', 'Status', 'Assigned To'],
      ['U1', 'New', 'Blank'],
      ['U2', 'Pending Internal', 'Blank'],
      ['U3', 'New', 'T01'],
      ['U4', 'Closed', 'Blank'],
      ['U5', 'Resolved', 'Blank'],
    ],
    depth:
      'On these five rows, what differs between allowing the four agreed statuses and excluding Closed, Cancelled and Resolved? What if On Hold is added tomorrow?',
    matrix: [
      ['ID', 'Support', 'AL', 'Reason'],
      ['U1', 'Yes', 'Yes', 'New and unassigned'],
      ['U2', 'Yes', 'No', 'Pending Internal is not New'],
      ['U3', 'No', 'No', 'T01 assigned'],
      ['U4', 'No', 'No', 'Closed'],
      ['U5', 'No', 'No', 'Resolved'],
    ],
    depthAnswer:
      'Both predicates give the same result today. The exclusion list would automatically include On Hold. Add a hypothetical unassigned U6 in that state and agree with Support whether to count it before changing the rule.',
    transfer:
      'Switch to Unassigned Incidents. Support wants to see work still waiting for a technician. A proposed fix could show the expected count and still hide an urgent incident.',
    heading: 'Knowledge · What does the source establish?',
    protocol:
      'The skill takes your exact question as its knowledge-query, looks for a rule, reads the full article and returns a response with its sources. If the collection cannot answer the question, record that gap. You investigate the code separately.',
    follow:
      'After reading the response, open BRIIncidentCue and BRIIncidentActivities. Trace the field from CalcFormula to OnOpenPage. Note what value David needs in User ID Filter and where you could observe it. The recording reformulates the query. The prompt builds on the second question by asking about the stored fields too.',
    practice: {
      title: 'Which rows would the cue count?',
      labels: ['U1', 'U1, U2', 'U1, U3', 'U1, U2, U5'],
      rows: [
        [
          'Current Unassigned Incidents formula, lines 24 and 25.',
          0,
          'U2 and U5 have no technician, but the required status is New. U3 has an assignee.',
        ],
        [
          'Proposal A. Keep only the New status condition.',
          2,
          'Dropping the Assigned To condition lets U3 in. The total happens to match what Support expects.',
        ],
        [
          'Proposal B. Require a blank technician and reuse the status condition from My Open Incidents.',
          3,
          'Excluding Closed and Cancelled still lets U5 in. Support considers Resolved incidents finished.',
        ],
      ],
    },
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
    ['Logic/BRIIncidentManagement.Codeunit.al', 75, 83],
  ],
  {
    title: '¿Aprobarías el plan de Add Comment?',
    name: 'Revisar un plan',
    minutes: 20,
    intro:
      'El desarrollador ha incluido una prueba funcional en el plan. ¿Qué necesitas para dar el visto bueno antes de escribir AL?',
    theory:
      'al-plan-guidance analiza un plan de desarrollo existente. Lee la propuesta completa, busca las prácticas aplicables y señala riesgos y comprobaciones que faltan. En la versión del taller está en vista previa. Tú decides qué cambiar en el plan.',
    flow: ['Plan existente', 'Requisito y guías', 'Restricción y prueba'],
    demo: 'En la ficha de Barista, Add Comment muestra un mensaje. Un técnico quiere dejar una nota durante la llamada y poder descartarla si se equivoca. El plan explica cómo guardar la nota con Aceptar. El ticket también pide poder cancelar. Lee el paso 4, la única prueba funcional prevista.',
    observe:
      'El agente encuentra el enlace del panel y detecta que falta Cancelar. Advierte que el informe es parcial. Solo leyó parte de las instrucciones del arquitecto. El diálogo sigue en el plan. Guardar al cancelar es un posible defecto que la prueba dejaría pasar.',
    prompt:
      'Revisa plan.md íntegro como development-plan para la extensión de app/. Contrasta el plan con el ticket y con la ficha 50913. Evalúa si la prueba funcional detectaría incumplimientos del requisito. Distingue restricciones justificadas, recomendaciones por analogía y comprobaciones pendientes. Conserva el plan original.',
    quiz: [
      '¿Qué defecto podría pasar inadvertido en el paso 4?',
      'Cancelar también guarda la nota.',
      'La nota aceptada desaparece al reabrir la ficha.',
      0,
      'El paso 4 comprueba la persistencia tras Aceptar. Una implementación que guardase con ambos botones también lo superaría.',
    ],
    task: 'Ana escribe «Falta una junta» en I1 a las 10:00. I2 es otra incidencia del mismo cliente. Al aceptar se debe añadir una sola nota de tipo User a I1. Al cancelar, ambas deben quedar intactas. En cada ensayo parte de estas dos notas de tipo User del mismo día, sin otras sesiones activas.',
    steps: [
      'Identifica cada fila mediante Incident No. y Line No. ¿Por qué pueden repetir el número de línea?',
      'Imagina un fallo que dé tres filas en total al confirmar y aun así deje una nota en la incidencia equivocada.',
      'Añade un paso 5 al plan. Comprueba Aceptar y Cancelar por separado. Tras reabrir ambas fichas, ¿qué claves, tipos, textos, fechas y autores compararías?',
    ],
    output: 'Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.',
    check: [
      'Compruebo las dos incidencias por separado.',
      'Comparo contenido e identidad además del total.',
      'Distingo el enlace de lectura de la ruta de escritura.',
    ],
    answer: [
      'Solo Aceptar puede añadir una fila y solo en I1. Las originales deben conservar sus propiedades. La clave combina incidencia y línea. Una nota nueva en I2 también daría tres filas en total.',
      'Dado el estado inicial, cuando Ana confirma «Falta una junta» en I1 y reabre ambas fichas, entonces I1 conserva su nota y contiene una nueva línea de tipo User con ese texto, Ana y una fecha y hora del intervalo de la prueba. I2 conserva su única fila original. Sin concurrencia, GetNextLineNo predice la clave (I1, 20000).',
      'Dadas las mismas dos filas iniciales, cuando Ana cancela la edición en I1 y reabre ambas fichas, entonces ambas colecciones coinciden campo por campo con el punto de partida. SubPageLink permite verlas. La llamada a AddComment decide dónde se escribe. Ambas pruebas quedan pendientes.',
    ],
    bridge:
      'Un plan permite anticipar fallos. Si ya hay código, el autor de la PR necesita saber qué línea cambiar y por qué.',
    focus:
      'Fíjate en dos preguntas distintas. ¿Qué hace ya la ficha? ¿Qué comportamiento se le ha olvidado probar al autor del plan?',
    basis:
      'El artículo de Testing habla de pruebas automatizadas. Un handler simula una interacción con la interfaz. Que se ejecute demuestra que hubo interacción. Para saber si la acción guardó una nota hay que inspeccionar el historial. En nuestra prueba manual aplicamos ese mismo criterio. El comportamiento de Cancelar viene del ticket.',
    checkpoint: [
      'Al reabrir la ficha ves la nueva nota. ¿Qué evidencia separaría un fallo del panel de un error al guardar?',
      'Comparar las filas persistidas por clave con las que muestra el panel.',
      'Actualizar la ficha y comprobar si la nota aparece dos veces.',
      0,
      'SubPageLink filtra la vista. AddComment recibe la incidencia y pasa su número a InsertComment. Una captura de la ficha por sí sola no distingue una escritura equivocada de un filtro equivocado.',
    ],
    fixture: [
      ['Incidencia', 'Línea', 'Nota inicial', 'Autor', 'Hora'],
      ['I1', '10000', 'Llamada', 'Ana', '09:00'],
      ['I2', '10000', 'Revisión', 'Luis', '09:05'],
    ],
    depth:
      'Dos sesiones añaden una nota a I1. Ambas leen 10000 como última línea antes de insertar. ¿Qué pasaría si solo comprobaras el número final de filas? ¿Cómo probarías la colisión sin darla por demostrada?',
    matrix: [
      ['Acción sobre I1', 'I1', 'I2', 'Total'],
      ['Aceptar', 'Original + nueva', 'Original', '3'],
      ['Cancelar', 'Original', 'Original', '2'],
      ['Fallo al aceptar', 'Original', 'Original + nueva', '3'],
    ],
    depthAnswer:
      'Con ese orden, ambas calcularían la clave (I1, 20000). La clave primaria impide dos filas iguales. En una prueba controlada usa dos textos diferentes, registra éxito o error por sesión y contrasta cada confirmación con su fila. Comprueba si hay bloqueo, error o reintento. El fragmento por sí solo no demuestra qué orden permitirá el entorno.',
    transfer:
      'En el plan de Add Comment, el paso 4 pide ver la nota después de aceptar. En AL hay dos recorridos distintos. SubPageLink relaciona el panel de comentarios con la ficha. AddComment recibe el registro en el que guardar la nota. Investiga qué puede fallar aunque el panel esté bien configurado.',
    heading: 'Planning · ¿Qué fallo pasaría la prueba?',
    protocol:
      'Entrega el plan completo como development-plan. La carpeta de la aplicación permite distinguir lo que ya existe de lo que se propone. En el informe, busca una restricción que puedas convertir en prueba. Si una regla trata de pruebas automatizadas y el plan propone una prueba manual, explica qué principio puedes trasladar.',
    follow:
      'Lee el paso 4 de nuevo. Busca una implementación que pase la prueba e incumpla el ticket. Si usas ALDC, comprueba en el registro qué instrucciones leyó el arquitecto antes de valorar su informe.',
    practice: {
      title: '¿Qué prueba cada resultado hipotético?',
      labels: ['Cumple lo pedido', 'Incumple el requisito', 'Faltan datos'],
      rows: [
        [
          'Aceptar. Ves el texto nuevo en I1 y hay tres filas en total. Solo dispones de esa información.',
          2,
          'Podría haberse modificado otra nota. No conoces las claves, el autor ni los valores anteriores después del cambio.',
        ],
        [
          'Cancelar. Se conservan las dos claves y los textos. La hora de I1 ahora es 10:00.',
          1,
          'El historial ha cambiado aunque el número de filas y sus textos coincidan.',
        ],
        [
          'Aceptar. Siguen intactas ambas filas. Solo se añade (I1, 20000), tipo User, texto solicitado, Ana, 10:00. Al reabrir, cada ficha muestra sus filas.',
          0,
          'GetNextLineNo busca la última línea de I1 y suma 10000. La línea 10000 de I2 pertenece a otra clave.',
        ],
      ],
    },
  },
  {
    title: 'Would you approve the Add Comment plan?',
    name: 'Challenge a plan',
    minutes: 20,
    intro:
      'The developer included a functional test in the plan. What would you need before signing off on the work?',
    theory:
      'al-plan-guidance examines an existing development plan. It reads the full proposal, looks for applicable practices and flags risks or missing checks. The workshop version is in preview. You decide what to change in the plan.',
    flow: ['Existing plan', 'Requirement and guidance', 'Constraint and test'],
    demo: 'On the Barista card, Add Comment displays a message. A technician wants to write a note during a call and discard it if needed. The plan describes saving with OK. The ticket also requires a way to cancel. Read step 4, the only planned functional test.',
    observe:
      'The agent finds the existing link and flags the missing Cancel test. It reports partial coverage, having read only part of the architect instructions. The dialog is still a proposal. Saving on Cancel is a possible defect this test would miss.',
    prompt:
      'Review all of plan.md as the development-plan for the extension in app/. Compare the plan with the ticket and page 50913. Assess whether the functional test would catch violations of the requirement. Distinguish grounded constraints, analogies and outstanding checks. Preserve the original plan.',
    quiz: [
      'Which defect could slip through step 4?',
      'Cancel saves the note too.',
      'The confirmed note disappears after reopening.',
      0,
      'Step 4 checks persistence after OK. A dialog that saved on both buttons would also pass.',
    ],
    task: 'At 10:00 Ana enters “A seal is missing” on I1. I2 belongs to the same customer. OK must append a single User note to I1. Cancel must leave both histories unchanged. Reset to these two User notes from the same day for each trial, with no other sessions active.',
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
      'Given the initial rows, when Ana confirms “A seal is missing” on I1 and reopens both cards, then I1 retains its note and gains a new line of type User with that text, Ana and a timestamp within the test interval. I2 retains its single original row. Without concurrent writes, GetNextLineNo predicts the key (I1, 20000).',
      'Given the same starting rows, when Ana cancels on I1 and reopens both cards, then both collections match the baseline field for field. SubPageLink controls visibility. The record passed to AddComment determines the write. Both tests are proposals.',
    ],
    bridge:
      'Plans help anticipate defects. Once there is a pull request, the author needs to know which line to change and why.',
    focus:
      'Watch for two separate questions. What does the card already do? What behaviour did the author forget to test?',
    basis:
      'The Testing article covers automated tests. A handler simulates a UI interaction. Its execution shows that the interaction took place. To learn whether the action saved a note, inspect the history. We apply that principle to the manual test here. The ticket defines what Cancel should do.',
    checkpoint: [
      'You reopen the card and see the new note. What would distinguish a display issue from a write to the wrong record?',
      'Compare stored rows by key with the rows shown in the pane.',
      'Refresh the card and check for a duplicate note.',
      0,
      'SubPageLink filters the view. AddComment takes the incident and passes its number to InsertComment. A screenshot cannot distinguish an incorrect write from an incorrect filter.',
    ],
    fixture: [
      ['Incident', 'Line', 'Original note', 'Author', 'Time'],
      ['I1', '10000', 'Call', 'Ana', '09:00'],
      ['I2', '10000', 'Inspection', 'Luis', '09:05'],
    ],
    depth:
      'Two sessions add notes to I1. Both read 10000 as the last line before inserting. What could a final count miss? How would you test for a collision without assuming one occurred?',
    matrix: [
      ['Action on I1', 'I1', 'I2', 'Total'],
      ['OK', 'Original + new', 'Original', '3'],
      ['Cancel', 'Original', 'Original', '2'],
      ['Fault on OK', 'Original', 'Original + new', '3'],
    ],
    depthAnswer:
      'Under that ordering both would calculate (I1, 20000). The primary key prevents duplicate keys. In a controlled test use two distinct texts, record success or failure per session and match each confirmation to its row. Check for blocking, errors or retries. The snippet alone cannot establish the runtime ordering.',
    transfer:
      'Step 4 of the Add Comment plan checks that a confirmed note is visible. There are two paths in AL. SubPageLink connects the comments pane to the card. AddComment receives the record for the write. Investigate what might fail even with a correctly configured pane.',
    heading: 'Planning · Which bug would pass the test?',
    protocol:
      'Supply the full development-plan. The app folder helps distinguish existing behaviour from the proposal. Look for a constraint in the report that you can turn into a test. When a rule covers automated tests and the plan proposes a manual one, explain which principle carries over.',
    follow:
      'Read step 4 again. Find an implementation that would pass the test while violating the ticket. If using ALDC, check the trace for the instructions the architect read before assessing the report.',
    practice: {
      title: 'What does each hypothetical result establish?',
      labels: ['Meets the requirement', 'Violates it', 'Insufficient evidence'],
      rows: [
        [
          'OK. The new text appears on I1 and there are three rows in total. That is all you know.',
          2,
          'An older note might have changed. The keys, author and final contents of the old rows are unknown.',
        ],
        [
          'Cancel. Both keys and texts are unchanged. The time on I1 is now 10:00.',
          1,
          'The history changed even though the count and texts match.',
        ],
        [
          'OK. Both rows are intact. The only addition is (I1, 20000), type User, requested text, Ana, 10:00. Each reopened card shows its own rows.',
          0,
          'GetNextLineNo finds the last line for I1 and adds 10000. Line 10000 on I2 belongs to a different key.',
        ],
      ],
    },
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
    intro: 'El asistente pide bloquear una propuesta de cambio. ¿Cómo decidirías si tiene razón?',
    theory:
      'al-code-review contrasta un cambio en AL con las prácticas aplicables. Una pull request (PR) propone integrar código. Su diff muestra qué líneas añade o elimina. Para defender un hallazgo, identifica la línea, explica el efecto y comprueba la regla citada.',
    flow: ['Diff de la PR', 'Línea y regla aplicable', 'Hallazgo que puedes verificar'],
    demo: 'Barista necesita enviar incidencias a un proveedor. Esta propuesta de cambio (PR) guardaría su clave de API en la configuración de ventas. El envío aún no existe. Estas cinco líneas son todo el cambio. ¿Qué puedes demostrar al leerlas?',
    observe:
      'El agente acierta al cuestionar el campo y se equivoca al llamar global a la tabla. El ponente aporta los símbolos de BC 29. El agente rectifica. Cambia la explicación de a quién afectaría el riesgo. Sigue siendo necesario revisar dónde se guarda la clave.',
    prompt:
      'Revisa labs/BRI-03.diff como pr-diff de AL para Business Central 29. Limita la revisión a Security y a las cinco líneas añadidas. El ticket describe la intención. El archivo .TableExt.al es la extensión antes del cambio. Justifica cualquier hallazgo con ubicación, fuente, impacto y alternativa. Distingue lo comprobable de lo que requiera evidencia adicional.',
    quiz: [
      'El autor propone ocultar el control de la página. ¿Qué comentario puedes mantener con este diff?',
      'El campo seguiría almacenando la clave como texto ordinario.',
      'La clave seguiría compartida por todas las empresas.',
      0,
      'La declaración Text[250] está en el cambio. Para determinar si se comparten filas necesitas la definición de la tabla base. Ocultar un control solo cambia la interfaz.',
    ],
    task: 'Nueva información para el ejercicio. A y B rotan sus claves por separado. Ana configura solo A. La tarea en segundo plano de Job Queue se ejecuta como Luis y debe poder leer la configuración de su empresa. Compara tres diseños de IsolatedStorage en el mismo módulo, con la misma clave lógica y un valor ficticio. Supón que ambos usuarios tienen permiso para ejecutar la prueba y que cada diseño parte de un almacén vacío.',
    steps: [
      'Localiza el campo en la línea 11 propuesta. Responde a quien ofrece ocultar el control y mantener CustomerContent.',
      'Elige un ámbito con los nuevos requisitos. Explica qué romperían las otras dos opciones. Separa el ámbito de los permisos para rotar la clave.',
      'Diseña la prueba sin imprimir valores ni llamar al proveedor. Empieza sin clave en B. Después configura B, rota A y verifica ambas lecturas en segundo plano.',
    ],
    output:
      'Redacta un comentario de PR de hasta 100 palabras con decisión, ubicación, regla y alternativa. Añade la prueba por separado.',
    check: [
      'Identifico el campo y el riesgo sin afirmar que hubo una filtración.',
      'Distingo clasificación, almacenamiento y ámbito.',
      'La prueba comprueba qué recupera el proceso sin mostrar secretos.',
    ],
    answer: [
      'Pediría cambios en BRISalesSetupExt.TableExt.al, línea 11 propuesta, campo 50901. Ocultar el control afecta a la interfaz y CustomerContent clasifica el dato. El artículo de Security recomienda IsolatedStorage para credenciales. Con rotación independiente y lectura por otra identidad usaría DataScope::Company. Restringiría la operación de rotación a personal autorizado.',
      'Prueba propuesta. Con A configurada y B vacía, Luis debe recuperar el valor ficticio esperado en A y detectar la falta de configuración en B. Tras configurar B y rotar A, comprobar internamente que A devuelve el valor nuevo y B conserva el suyo. Registrar solo el resultado de cada comparación. No se ha ejecutado ningún envío.',
    ],
    bridge:
      'Una conclusión correcta puede incluir una suposición equivocada. En el siguiente laboratorio decidiremos qué hacer antes de que exista código nuevo.',
    focus:
      'En la grabación, separa dos afirmaciones del agente. Cuestiona el lugar donde se guardaría la clave y afirma que todas las empresas verían el mismo dato. ¿Qué evidencia necesita cada una?',
    basis:
      'BRISalesSetupExt amplía la tabla 311. En los símbolos consultados de Base Application 29.0.54011.55644, Sales & Receivables Setup omite DataPerCompany. El valor predeterminado es true. Sus filas se separan por empresa. Eso corrige una afirmación del agente. Sigue en pie la recomendación de Security de usar IsolatedStorage para credenciales. CustomerContent clasifica el dato.',
    checkpoint: [
      'Si eliminamos del informe la afirmación «la tabla es global», ¿qué cambia en la revisión?',
      'Podemos aceptar el campo si cada empresa tiene una cuenta.',
      'Cambia la explicación del alcance. Se mantiene la objeción al campo.',
      1,
      'Una tabla por empresa separa registros. Aún hay que justificar cómo se almacena una credencial y qué identidad puede recuperarla.',
    ],
    depth:
      'El proveedor ofrece una cuenta común para A y B. Mañana se añade una empresa C sin contrato. ¿Qué prueba impediría elegir Module por comodidad?',
    matrix: [
      ['Ámbito', 'Luis en A', 'Luis en B', 'Decisión'],
      ['CompanyAndUser', 'Falta', 'Falta', 'Falla en A'],
      ['Module', 'Valor A', 'Valor A', 'Mezcla empresas'],
      ['Company', 'Valor A', 'Falta', 'Cumple'],
    ],
    depthAnswer:
      'Ejecuta la misma operación desde C. Debe rechazarse antes de usar la credencial. Module por sí solo no distingue C de A o B. Define la autorización de las empresas y verifica también quién puede rotar la credencial común.',
    transfer:
      'Esta PR propone guardar la clave de API del proveedor en un campo Text[250]. El autor sugiere ocultar el control de la página y mantener CustomerContent. El agente cuestiona el almacenamiento y dice que la tabla comparte filas entre empresas. Los símbolos de BC 29 contradicen esa última afirmación.',
    heading: 'Review · ¿Qué demuestra el diff?',
    protocol:
      'Delimita el encargo. Con pr-diff entregas el cambio concreto. Con file-path o folder-path pides revisar un archivo o una carpeta. Si el agente infiere algo de una tabla que no está en el diff, pídele la definición de esa tabla y la versión de sus símbolos antes de aceptar esa parte del informe.',
    follow:
      'Comprueba por separado la recomendación de almacenamiento y el alcance por empresa. La ficha de evidencia de esta demo resume los símbolos de la tabla 311. El paquete de símbolos no se distribuye con el taller.',
    fixture: [
      ['DataScope', 'Qué separa dentro del módulo'],
      ['Company', 'Empresa'],
      ['CompanyAndUser', 'Empresa y usuario'],
      ['Module', 'Ni empresa ni usuario'],
    ],
    practice: {
      title: '¿Dónde encontraría Luis el valor que Ana guardó en A?',
      labels: ['Solo en A', 'En A y B', 'En ninguna'],
      rows: [
        [
          'Escritura y lectura con CompanyAndUser.',
          2,
          'Incluso en A, Luis consulta su propio espacio de usuario. Ana escribió en el suyo.',
        ],
        [
          'Escritura y lectura con Module.',
          1,
          'La misma clave lógica se resuelve en todo el módulo. B podría recibir la configuración de A.',
        ],
        [
          'Escritura y lectura con Company.',
          0,
          'La empresa delimita el valor. Al cambiar la identidad dentro de A se conserva el ámbito. En B falta configuración.',
        ],
      ],
    },
  },
  {
    title: 'Would you block this five-line PR?',
    name: 'Review code',
    minutes: 15,
    intro: 'The assistant wants to block a proposed change. How would you judge the finding?',
    theory:
      'al-code-review checks an AL change against relevant practices. A pull request (PR) proposes merging code. Its diff shows which lines were added or removed. To defend a finding, identify the line, explain its effect and verify the cited rule.',
    flow: ['PR diff', 'Line and applicable rule', 'Verifiable finding'],
    demo: 'Barista needs to send incidents to a provider. The pull request proposes storing its API key in sales setup. The five lines shown are the entire change. The export is still pending. What can you prove from this diff?',
    observe:
      'The agent correctly questions the field but mistakenly calls the table global. The presenter supplies BC 29 symbol evidence. The agent revises the scope. That changes who could be affected. The storage concern remains.',
    prompt:
      'Review labs/BRI-03.diff as an AL pr-diff for Business Central 29. Focus on Security in the five added lines. The ticket gives the intent. The .TableExt.al file is the pre-change extension. Support any finding with a location, source, impact and alternative. Separate what can be checked here from claims requiring further evidence.',
    quiz: [
      'The author offers to hide the page control. Which comment can you defend from this diff?',
      'The field would still store the key as ordinary text.',
      'The key would still be shared across all companies.',
      0,
      'The diff contains the Text[250] declaration. You need the base table definition to establish whether rows are shared. Hiding a control only changes the UI.',
    ],
    task: 'New information for this exercise. A and B rotate keys independently. Ana configures A only. The job queue runs as Luis and must read its own company’s configuration. Compare three IsolatedStorage designs within one module using the same logical key and a dummy value. Both users can run the test. Start with empty storage for each design.',
    steps: [
      'Locate the field on proposed line 11. Respond to the suggestion to hide the control and keep CustomerContent.',
      'Choose a scope under the new requirements. Explain how each alternative would fail. Distinguish storage scope from permission to rotate the key.',
      'Design a test without printing values or contacting the provider. Start with B unconfigured. Then configure B, rotate A and check both background reads.',
    ],
    output:
      'Write a PR comment of up to 100 words with your decision, location, rule and alternative. Add the test separately.',
    check: [
      'I identify the risk without claiming a leak.',
      'I distinguish classification, storage and scope.',
      'My test checks what the job retrieves without displaying secrets.',
    ],
    answer: [
      'Request changes to BRISalesSetupExt.TableExt.al, proposed line 11, field 50901. Hiding a control affects the UI and CustomerContent classifies the data. The Security article recommends IsolatedStorage for credentials. Independent rotation and a different reader identity call for DataScope::Company. Restrict the rotation operation to authorised staff.',
      'Proposed test. With A configured and B empty, Luis must retrieve the expected dummy value in A and detect missing configuration in B. Configure B and rotate A. Compare internally to verify A reads the new value and B keeps its own. Log only the comparison outcomes. No export was run.',
    ],
    bridge:
      'A sound recommendation can include a faulty assumption. Next we will make design decisions before any new code exists.',
    focus:
      'Separate two claims in the recording. The agent questions where the key would be stored and says all companies would see the same data. What evidence does each claim need?',
    basis:
      'BRISalesSetupExt extends table 311. In the inspected Base Application 29.0.54011.55644 symbols, Sales & Receivables Setup omits DataPerCompany. Its default is true. Rows are company-specific. This corrects one claim by the agent. The Security guidance to use IsolatedStorage for credentials still stands. CustomerContent classifies the data.',
    checkpoint: [
      'After removing the claim “the table is global”, what changes in the review?',
      'We can accept the field if each company has its own account.',
      'Revise the scope explanation. Keep the objection to the field.',
      1,
      'Company-specific tables separate records. You still need to justify the storage mechanism and the identity that can retrieve a credential.',
    ],
    depth:
      'The provider offers one shared account for A and B. Company C joins tomorrow without a contract. What test would challenge a convenient choice of Module?',
    matrix: [
      ['Scope', 'Luis in A', 'Luis in B', 'Decision'],
      ['CompanyAndUser', 'Missing', 'Missing', 'Fails in A'],
      ['Module', 'Value A', 'Value A', 'Crosses companies'],
      ['Company', 'Value A', 'Missing', 'Meets requirement'],
    ],
    depthAnswer:
      'Run the same operation from C. It must be rejected before the credential is used. Module alone cannot distinguish C from A or B. Define company authorisation and check who may rotate the shared credential.',
    transfer:
      'This PR proposes storing a provider API key in a Text[250] field. The author suggests hiding the page control and retaining CustomerContent. The agent challenges the storage choice and claims that the table shares rows across companies. The BC 29 symbols contradict the latter claim.',
    heading: 'Review · What does the diff prove?',
    protocol:
      'Set the scope. Use pr-diff for a particular change, file-path for one file or folder-path for a directory. If the agent makes a claim about a table outside the diff, ask for the table definition and symbol version before accepting that part of the report.',
    follow:
      'Check the storage recommendation and company scope separately. This demo’s evidence note summarises the symbols for table 311. The workshop does not distribute the symbol package.',
    fixture: [
      ['DataScope', 'Partition within the module'],
      ['Company', 'Company'],
      ['CompanyAndUser', 'Company and user'],
      ['Module', 'Neither company nor user'],
    ],
    practice: {
      title: 'Where would Luis find the value Ana stored in A?',
      labels: ['Only in A', 'In both A and B', 'In neither'],
      rows: [
        [
          'Write and read with CompanyAndUser.',
          2,
          'Even in A, Luis reads his own user partition. Ana wrote to hers.',
        ],
        [
          'Write and read with Module.',
          1,
          'The same logical key resolves across the module. B could receive A’s configuration.',
        ],
        [
          'Write and read with Company.',
          0,
          'Company partitions the value. Changing identity within A keeps the scope. B has no configuration.',
        ],
      ],
    },
  },
);
add(
  '04',
  '04-feature',
  'al-feature-design',
  'Data modeling',
  'data-modeling/business-state-must-have-a-domain-owner',
  [
    ['Logic/BRIIncidentManagement.Codeunit.al', 33, 50],
    ['DataModel/BRISupportTechnician.Table.al', 'field(1; Code;', 27],
    ['Logic/BRIIncidentManagement.Codeunit.al', 85, 97],
    ['Logic/BRIIncidentManagement.Codeunit.al', 57, 68],
    ['DataModel/BRIIncident.Table.al', 'field(14; "Assigned To"', 6],
    ['Logic/BRIIncidentManagement.Codeunit.al', 18, 31],
    ['Logic/BRIIncidentManagement.Codeunit.al', 99, 115],
    ['Pages/BRIIncidentCard.Page.al', 163, 184],
    ['Pages/BRIIncidentCard.Page.al', 227, 246],
  ],
  {
    title: '¿Quién se hace cargo de la llamada?',
    name: 'Diseñar una mejora',
    minutes: 20,
    intro:
      'El equipo quiere que alguien acepte el relevo. ¿Qué necesitas decidir antes de estimar el cambio?',
    theory:
      'al-feature-design parte de una petición y del repositorio. Propone objetos AL, cambios de estado, flujo de datos y pruebas. Señala preguntas que debe responder el equipo. La grabación utiliza el piloto experimental de la PR 293, aparte de la revisión de BCQuality 1.11 que usamos para las otras demos.',
    flow: ['Petición del usuario', 'Objetos y estados', 'Diseño y decisiones abiertas'],
    demo: 'David termina su turno y el cliente espera una llamada. Hoy AssignIncident cambia de técnico al instante. Soporte quiere que David siga a cargo hasta que otra persona acepte. Elige a quién se ofrece el relevo y piensa qué debería rechazar el servidor.',
    variants: ['A · Solo Carmen puede aceptar', 'B · Puede aceptar cualquier técnico autorizado del turno'],
    observe:
      'En el vídeo A, la repregunta final corrige una confusión entre reasignar hoy y aceptar en el diseño. En B, la prueba propuesta exige una sola aceptación y un comentario de asignación. Queda por implementar y comprobar el comportamiento en ambas sesiones.',
    prompt:
      'Usa el ticket completo como feature-request y app/ como repositorio AL. Diseña el relevo para la variante elegida. Traza cómo cambia hoy la asignación y qué tendría que ocurrir con la solicitud, la persona responsable y el historial en dos sesiones. Expón decisiones abiertas, objetos, pruebas y límites de las fuentes. No implementes la mejora.',
    quiz: [
      'El aviso al turno se entregó y se borró. Nadie ha aceptado aún. ¿Qué permitiría reconstruir el relevo pendiente?',
      'La asignación actual y el último comentario de asignación.',
      'Una solicitud vinculada a la incidencia con estado, solicitante y fecha.',
      1,
      'David podría seguir asignado tanto si ha pedido ayuda como si no. Necesitas distinguir esos dos casos después de borrar el aviso. La solicitud puede persistir en la incidencia o en una tabla propia.',
    ],
    task: 'Parte de una incidencia In Progress asignada a David, con un relevo pendiente que Carmen puede aceptar en ambas variantes. Para este ejercicio Soporte propone dos reglas. Solo quien está a cargo puede resolver y resolver cancela cualquier relevo pendiente. David tiene un resumen de resolución válido. Ambos abrieron la ficha antes del primer cambio. Reinicia el caso en cada ensayo.',
    steps: [
      'Separa estado de incidencia y estado de relevo. Dibuja las transiciones con actor, condición, responsable y rastro que queda.',
      'Invierte el orden de aceptación y resolución. Indica qué releer y cómo evitar que dos sesiones confirmen basándose en el mismo estado anterior.',
      'Escribe dos pruebas. Predice los tipos de comentario de cada una siguiendo AssignIncident, ResolveIncident y UpdateStatus. Deja una decisión abierta a Soporte.',
    ],
    output:
      'Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.',
    check: [
      'Distingo asignar de aceptar.',
      'Incluyo una decisión del servidor ante una pantalla obsoleta.',
      'Separo mi política propuesta de lo que hace Barista hoy.',
    ],
    answer: [
      'Propuesta. Guardaría una solicitud con la incidencia, el responsable inicial, el destino, el estado, las identidades y las fechas. Al confirmar, dentro de una transacción corta, protegería y releería primero la incidencia y después la solicitud, siempre en ese orden. Validaría actor, estado y responsable antes de actualizar ambos registros y el historial. Si algo falla, se revierte el conjunto. No mantendría bloqueos mientras alguien lee el diálogo.',
      'David resuelve primero. ResolveIncident llama a UpdateStatus. Esperamos un comentario Status Change y otro Resolution. La solicitud pasa a Cancelado en el diseño. La aceptación tardía de Carmen no añade Assignment.',
      'Carmen acepta primero. La solicitud pasa a Aceptado y AssignIncident registra un único Assignment. David ya no puede resolver. No se añade Status Change ni Resolution. En la variante B, si Bob también intenta aceptar, solo la primera aceptación válida debe tener efecto.',
      'La política de resolución es un supuesto del ejercicio. Consultaría a Soporte quién puede intervenir si nadie responde. Estas pruebas describen el diseño propuesto.',
    ],
    bridge:
      'Elige una decisión de tu propia extensión. Escribe qué sabes, qué fuente puedes abrir y qué comprobación sigue pendiente.',
    focus:
      'Elige una grabación. En A observa a quién se permite aceptar. En B observa qué pasa si dos personas autorizadas lo intentan a la vez. Ninguna de las dos funciones está implementada.',
    basis:
      'AssignIncident comprueba que el técnico de destino existe y está activo. El fragmento no vincula ese código con el usuario conectado. El artículo de Data Modeling usa el ejemplo de una tarea de Job Queue que puede desaparecer al terminar. Aplicamos esa idea al aviso de turno. Su eliminación no debería decidir el estado del relevo. La autorización y el control de concurrencia requieren decisiones propias.',
    checkpoint: [
      'Variante A. Bob envía el código de Carmen, que está activa. ¿Qué validación le impediría aceptar en su nombre?',
      'Buscar el código en BRI Support Technician y comprobar Active.',
      'Obtener el técnico de la sesión mediante un vínculo fiable y contrastarlo con el destinatario.',
      1,
      'AssignIncident ya hace la primera comprobación. El diseño debe explicar cómo asociar al usuario autenticado con un técnico y qué hacer si falta el vínculo.',
    ],
    matrix: [
      ['Acción', 'Incidencia', 'Relevo', 'Responsable'],
      ['David solicita', 'In Progress', 'Pendiente', 'David'],
      ['Carmen acepta primero', 'In Progress', 'Aceptado', 'Carmen'],
      ['David resuelve primero', 'Resolved', 'Cancelado', 'David'],
      ['Se rechaza la segunda acción obsoleta', 'Sin cambio', 'Sin cambio', 'Sin cambio'],
    ],
    depth:
      'Busca las acciones Resolve y ChangeStatus en la ficha 50913. Si solo modificas ResolveIncident, ¿qué recorrido podría dejar un relevo pendiente en una incidencia resuelta?',
    depthAnswer:
      'ChangeStatus permite elegir Resolved y llama directamente a UpdateStatus. Desde In Progress la transición es válida. Centraliza la condición en una operación común o redirige esa opción al flujo de resolución. Prueba ambas entradas y verifica también que haya resumen y un solo comentario de cada tipo previsto.',
    transfer:
      'Hoy AssignIncident cambia al responsable en el acto. Soporte quiere que David siga a cargo hasta que otra persona acepte. En la variante A solo puede aceptar Carmen. En B puede hacerlo cualquier técnico autorizado del turno, incluidos Carmen y Bob.',
    heading: 'Feature Design · Antes de escribir el plan',
    protocol:
      'Busca en el diseño quién conserva el estado, qué operación puede cambiarlo y qué se registra al confirmar. Anota qué decisiones se apoyan en una fuente y cuáles necesitan acuerdo del equipo. Un diseño aprobado serviría para preparar el plan que revisarías con Planning.',
    follow:
      'Traza la operación desde la ficha hasta la codeunit. Comprueba si el informe atribuye a AssignIncident una validación de identidad que no aparece en su código. Después compara la política elegida con la otra variante.',
    practice: {
      title: '¿Qué debería ocurrir con la segunda operación?',
      labels: ['Aceptar la operación', 'Rechazarla', 'Falta decidir una regla'],
      rows: [
        [
          'David resuelve con ResolveIncident. Carmen intenta aceptar desde la ficha antigua.',
          1,
          'La resolución ya canceló el relevo. La pantalla de Carmen no representa el estado vigente.',
        ],
        [
          'Carmen acepta. Después David intenta resolver desde su ficha antigua.',
          1,
          'David ya no está a cargo. Hay que volver a comprobar la asignación también al resolver.',
        ],
        [
          'Carmen acepta y a continuación ella misma resuelve con un resumen válido.',
          0,
          'Es la responsable actual. La aceptación previa debe quedar registrada.',
        ],
        [
          'Nadie responde y vence el plazo de guardia. Un supervisor intenta forzar la reasignación.',
          2,
          'Falta acordar si existe una excepción, qué permiso exige y qué rastro debe dejar.',
        ],
      ],
    },
  },
  {
    title: 'Who owns the callback?',
    name: 'Design a feature',
    minutes: 20,
    intro:
      'The team wants someone to accept a handover. What must be decided before you can estimate the change?',
    theory:
      'al-feature-design starts from a request and the repository. It proposes AL objects, state changes, data flow and tests, and identifies questions for the team. The recording uses the experimental PR 293 pilot separately from the BCQuality 1.11 snapshot used in the other demos.',
    flow: ['User request', 'Objects and states', 'Design and open decisions'],
    demo: 'David’s shift is ending and a customer expects a call. Today AssignIncident changes technicians immediately. Support wants David to remain responsible until someone accepts. Choose who can take over and consider what the server should reject.',
    variants: ['A · Only Carmen may accept', 'B · Any authorised technician on shift may accept'],
    observe:
      'In A, the final follow-up corrects a mix-up between reassignment today and acceptance in the proposed design. In B, the proposed test expects a single acceptance and one assignment comment. Both scenarios still need implementation and runtime verification.',
    prompt:
      'Use the full ticket as the feature-request and app/ as the AL repository. Design the selected handover variant. Trace the current assignment and explain how the request, assignee and history would change across two sessions. Identify open decisions, objects, tests and limits of the sources. Do not implement the feature.',
    quiz: [
      'The shift alert was delivered and removed. Nobody has accepted yet. What would let you reconstruct the pending handover?',
      'The current assignee and the last assignment comment.',
      'A linked request with status, requester and time.',
      1,
      'David could still be assigned whether he asked for help or not. You must distinguish these two cases after alert cleanup. The request may live on the incident or in its own table.',
    ],
    task: 'Start with an In Progress incident assigned to David and a pending handover Carmen can accept under either variant. For this exercise Support proposes two rules. Only the current assignee may resolve, and resolving cancels a pending handover. David has a valid resolution summary. Both opened the card before the first change. Reset for each trial.',
    steps: [
      'Separate the incident state from handover state. Map transitions with actor, guard, assignee and audit trail.',
      'Reverse the order of acceptance and resolution. Identify what to reread and how to prevent two sessions committing against the same earlier state.',
      'Write two tests. Trace AssignIncident, ResolveIncident and UpdateStatus to predict the comment types. Leave one decision for Support.',
    ],
    output:
      'A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.',
    check: [
      'I distinguish assignment from acceptance.',
      'I specify a server decision for a stale screen.',
      'I distinguish my policy from current behaviour.',
    ],
    answer: [
      'Proposal. Persist the incident, initial assignee, target, status, identities and timestamps on a request. At confirmation, in a short transaction, protect and reread the incident first and the request second, always in that order. Check actor, state and assignee before updating both records and history. Roll back together on failure. Hold no locks while a person reads the dialog.',
      'David resolves first. ResolveIncident calls UpdateStatus. Expect one Status Change and one Resolution comment. The proposed request becomes Cancelled. Carmen’s late acceptance adds no Assignment.',
      'Carmen accepts first. The request becomes Accepted and AssignIncident records a single Assignment. David may no longer resolve. No Status Change or Resolution is added. In variant B, if Bob also tries to accept, only the first valid acceptance may take effect.',
      'The resolution policy is an exercise assumption. Ask Support who can intervene if nobody responds. These tests describe a proposal.',
    ],
    bridge:
      'Choose one decision in your own extension. Write down what you know, the source you can open and the check still outstanding.',
    focus:
      'Pick a recording. In A watch who may accept. In B consider two authorised technicians acting at the same time. Neither handover is implemented.',
    basis:
      'AssignIncident checks that the target technician exists and is active. The snippet does not map that code to the signed-in user. The Data Modeling article describes a Job Queue entry that may disappear when a task finishes. Apply that idea to the shift alert. Deleting it should not determine handover state. Authorisation and concurrency need separate decisions.',
    checkpoint: [
      'Variant A. Bob submits Carmen’s active technician code. What would prevent him from accepting as Carmen?',
      'Look up the code in BRI Support Technician and check Active.',
      'Resolve the signed-in user to a technician through a trusted mapping and compare with the recipient.',
      1,
      'AssignIncident already performs the first check. The design must explain how to map a signed-in user to a technician and handle missing mappings.',
    ],
    matrix: [
      ['Action', 'Incident', 'Handover', 'Assignee'],
      ['David requests', 'In Progress', 'Pending', 'David'],
      ['Carmen accepts first', 'In Progress', 'Accepted', 'Carmen'],
      ['David resolves first', 'Resolved', 'Cancelled', 'David'],
      ['Reject stale second action', 'Unchanged', 'Unchanged', 'Unchanged'],
    ],
    depth:
      'Find Resolve and ChangeStatus on page 50913. If you only change ResolveIncident, which path could leave a pending handover on a resolved incident?',
    depthAnswer:
      'ChangeStatus allows Resolved and calls UpdateStatus directly. From In Progress this transition is valid. Centralise the guard in a shared operation or route that option through resolution. Test both entry points, including the summary and exactly one of each expected comment type.',
    transfer:
      'Today AssignIncident immediately changes the assignee. Support wants David to remain responsible until another technician accepts. In variant A only Carmen may accept. In B any authorised technician on shift may accept, including Carmen and Bob.',
    heading: 'Feature Design · Before writing a plan',
    protocol:
      'In the design, find the owner of the state, the operation that may change it and the record left when it succeeds. Separate sourced decisions from those needing team agreement. An approved design can inform the plan you would review with Planning.',
    follow:
      'Trace the operation from the card to the codeunit. Check whether the report credits AssignIncident with an identity check absent from its code. Then compare the selected policy with the other variant.',
    practice: {
      title: 'What should happen to the second operation?',
      labels: ['Allow it', 'Reject it', 'Policy undecided'],
      rows: [
        [
          'David resolves via ResolveIncident. Carmen tries to accept from the stale card.',
          1,
          'Resolution already cancelled the handover. Carmen’s screen is out of date.',
        ],
        [
          'Carmen accepts. David then tries to resolve from his stale card.',
          1,
          'David is no longer responsible. Resolution also needs to check the current assignment.',
        ],
        [
          'Carmen accepts and then resolves the issue herself with a valid summary.',
          0,
          'She is now responsible. The earlier acceptance must remain in the history.',
        ],
        [
          'Nobody responds before the shift deadline. A supervisor tries to force reassignment.',
          2,
          'Support must decide whether an exception exists, who may use it and what to log.',
        ],
      ],
    },
  },
);
module.exports = { labs, root, pilot, revision };
