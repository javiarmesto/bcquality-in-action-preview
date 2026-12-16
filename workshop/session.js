'use strict';
function foundationsEN() {
  return [
    [
      'What is BCQuality?',
      'How do you judge a recommendation from your assistant?',
      'BCQuality is an open Microsoft project collecting Business Central development practices. AL is the language used to build extensions. An article explains a practice. A skill gives an assistant instructions for applying it to a task.',
      ['An AL question', 'A source you can read', 'A decision you can explain'],
      'In Barista, an extension for coffee machine repairs, a technician asks why a resolved incident still appears in a count. Can documentation explain it, or do we need to open the code?',
    ],
    [
      'What can a citation prove?',
      'David resolves an incident. Why does it still count as open?',
      'In Barista, Resolved means the technician has fixed the fault. Closed is a separate state. An article can explain how a calculated field works. To see what this extension means by “open”, inspect which states the code excludes.',
      ['Guide · how the field works', 'Code · which states count', 'Session · what David sees'],
      'The formula excludes Closed and Cancelled. Resolved passes the status condition. We still need to check the technician filter. Knowledge shows you how to investigate it.',
    ],
    [
      'Who does what?',
      'What does your assistant receive when you ask about the count?',
      'Copilot CLI is one environment where the agent works. The agent receives your question and reads authorised files. The BCQuality plugin provides articles and skills. ALDC users can also pick a specialist role.',
      [
        'Environment · Copilot CLI',
        'Agent · investigates the count',
        'Skill · al-knowledge',
        'Article · the documented rule',
      ],
      'For a code change, you could select the ALDC role al-reviewer and request the BCQuality skill al-code-review. Both can run in one conversation. Look for an explicit handoff before claiming a separate review occurred.',
    ],
    [
      'Tracing an answer',
      'What should a colleague be able to check without replaying the conversation?',
      'Start with the question and the file that could answer it. The skill guides the search. Check that the article covers the right object type and version. If it only answers part of the question, record what is missing.',
      [
        'Question and file',
        'Choose a skill',
        'Read the source',
        'Compare with AL',
        'Identify an outstanding test',
      ],
      'In the repository, Entry routes tasks. READ covers interpreting articles, DO covers applying rules and WRITE covers authoring knowledge. These instructions serve different purposes. Investigating the count does not require writing an article.',
    ],
    [
      'Domains and layers',
      'Where would you look for a rule when reviewing an extension?',
      'Domains group articles by topic. Layers identify their source. For a field that would store an API key, start with Security and check whether you are reading Microsoft guidance or a local rule from your team.',
      [
        'Technical · Security, Testing',
        'Functional · Inventory, Finance',
        'Layers · Microsoft, Community, Custom',
      ],
      'To test what happens on Cancel, look in Testing. For field classification, try Privacy. The same object can raise several different questions.',
    ],
    [
      'Reading an article',
      'Why does Privacy come up when investigating a count?',
      'David’s count is a FlowField, a calculated field. A Privacy article addresses a specific question about this field type. Do you need to declare its data classification? Compare the scope of the article with David’s question.',
      ['Metadata · Privacy', 'Rule · automatic classification', 'Limit · no technician identity'],
      'The platform automatically classifies FlowFields and FlowFilters as SystemMetadata. Articles use Markdown. The knowledge-index.json catalogue helps you find one. Read its text to see what it supports, then open the formula to explain the count.',
    ],
    [
      'Try it in your environment',
      'What do you need to follow the demos?',
      'A browser is enough to study the examples. To repeat a query in Copilot CLI, install the plugin in a trusted environment, start a fresh session and check the available skills. Review permissions before sending files.',
      ['Optional installation', 'copilot plugin install microsoft/BCQuality', 'New session · check skills'],
      'Copilot Chat and Copilot CLI may differ. The recordings used BCQuality 1.11 and a separate experimental pilot. Use the recordings if your installation differs.',
    ],
    [
      'One extension, four decisions',
      'What would you give the agent today?',
      'Barista is an AL extension for coffee equipment incidents. David handles faults and logs support calls. Your task changes depending on whether you have a question, a plan, a diff or just a feature request.',
      [
        'Question → Knowledge',
        'Written plan → Planning',
        'AL change → Review',
        'Requirement → Feature Design',
      ],
      'Start with the decision you need to make. The four tasks stand on their own. You can review the pull request without implementing the plan.',
    ],
  ];
}

function slideList() {
  const slides = foundations();
  labs.forEach((a, k) => {
    const l = a[lang];
    slides.push([
      skillNames[k] + (k === 3 ? t(' · experimental', ' · experimental') : ''),
      l.intro,
      l.theory,
      l.flow,
      l.demo,
    ]);
    slides.push([l.title, l.quiz[0], l.demo, [], l.quiz[4]]);
  });
  slides.push(
    t(
      [
        'Tu próxima revisión',
        '¿Qué pedirás al asistente al volver a tu proyecto?',
        'Elige una decisión pendiente y el archivo que permite investigarla. Al revisar la respuesta, separa la cita, la línea de AL y la prueba pendiente.',
        ['¿Qué regla se aplica?', '¿Qué demuestra el código?', '¿Qué falta por probar?'],
        'Prueba este encargo con un archivo que puedas compartir. «Localiza la regla aplicable. Señala la línea que la respalda y propón una prueba que podría refutar tu conclusión».',
      ],
      [
        'Your next review',
        'What will you ask your assistant back on your project?',
        'Pick an open decision and the file that lets you investigate it. Separate the citation, the line of AL and the outstanding test in the response.',
        ['Which rule applies?', 'What does the code show?', 'What test is missing?'],
        'Try this with a file you can share. “Find the applicable rule. Show me the line that supports it and propose a test that could disprove your conclusion.”',
      ],
    ),
  );
  return slides;
}
function examplePanel(k) {
  const l = labs[k - 1][lang];
  const code = [
    labs[0].refs[0].text
      .split('CalcFormula = ')[1]
      .replace(/\n\s+/g, '\n  ')
      .replace(' where(', ' where(\n  '),
    labs[1][lang].plan.split('\n').find((x) => x.startsWith('4. ')),
    window.BRI.diff
      .split('\n')
      .filter((x) => x.startsWith('+ '))
      .map((x) => x.slice(9))
      .join('\n'),
    t(
      'Elige la demo. En el relevo dirigido, Bob intenta aceptar antes que Carmen. En el abierto, ambos lo intentan a la vez.',
      'Choose a demo. For a directed handover, Bob tries before Carmen. For an open offer, both try at the same time.',
    ),
  ][k - 1];
  const file = [
    'My Open Incidents · CalcFormula',
    'Add Comment · plan.md',
    'BRISalesSetupExt.TableExt.al',
    t('Relevo de turno · piloto', 'Shift handover · pilot'),
  ][k - 1];
  return `<div class="exhibit"><strong>${file}</strong><pre class="wrap">${esc(code)}</pre>${options(l)}</div>`;
}
const project = 'https://github.com/javiarmesto/bcquality-in-action-preview';
const sessionURL = (n = 1, locale = lang, v = variant) =>
  '#' + locale + '/talk/' + n + (n === 16 ? (v ? '/B' : '/A') : '');
const labIndex = () => '#' + lang + '/labs';
const caseSlide = (n) => 8 + n * 2;
const skillNames = ['Knowledge', 'Planning', 'Review', 'Feature Design'];
let page = 0,
  glossary = false;

function cover(stars) {
  return `<section class="hero">
 <div class="stars">${stars}</div><img class="planet" src="workshop/art/1.webp" alt=""><img class="ship" src="workshop/art/0.webp" alt="">
 <div class="copy"><h1>BCQuality<br><em>in Action</em></h1>
 <p>${t('Aprende a comprobar las recomendaciones de un asistente en AL, el lenguaje de Business Central. Sigue la presentación desde cero o abre uno de los cuatro laboratorios de Barista.', 'Learn to check an assistant’s recommendations in AL, the language of Business Central. Start with the presentation or jump into one of four Barista labs.')}</p>
 <div class="row"><a class="btn primary" href="${sessionURL()}">${t('Ver presentación', 'Start presentation')} →</a><a class="btn" href="${labIndex()}">${t('Ir a los laboratorios', 'Browse labs')}</a></div>
 </div></section>`;
}
function byline() {
  return `<section class="byline"><h2>${t('Sobre el taller', 'About the workshop')}</h2><p>${t('Taller independiente para la comunidad de Business Central. Las grabaciones muestran Copilot CLI con Barista. Puedes resolver los ejercicios leyendo AL o usar tu propio asistente. Los roles de ALDC son opcionales.', 'An independent workshop for the Business Central community. The recordings show Copilot CLI working with Barista. Solve the exercises by reading AL or use your own assistant. ALDC roles are optional.')}</p>
 <div class="row">${ext('https://github.com/javiarmesto', 'Javier Armesto · @javiarmesto')} ${ext(project, 'GitHub')} ${ext(project + '/blob/main/docs/setup.' + lang + '.md', t('Preparar VS Code y ALDC', 'Set up VS Code and ALDC'))} <a href="${project}/archive/refs/heads/main.zip">${t('Descargar taller', 'Download workshop')} (ZIP · 40 MB)</a></div></section>`;
}

function foundations() {
  return t(
    [
      [
        '¿Qué es BCQuality?',
        '¿Con qué criterio revisas una sugerencia de tu asistente?',
        'BCQuality es un proyecto abierto de Microsoft que reúne buenas prácticas de Business Central. AL es el lenguaje con el que desarrollamos sus extensiones. Un artículo explica una práctica y una skill da al asistente instrucciones para aplicarla a una tarea.',
        ['Una duda sobre AL', 'Una fuente que puedes leer', 'Una decisión que puedes explicar'],
        'En Barista, una extensión para reparar cafeteras, un técnico pregunta por qué una incidencia resuelta sigue en su contador. ¿Lo explica la documentación o hay que abrir el código?',
      ],
      [
        '¿Qué puede demostrar una cita?',
        'David resuelve una incidencia. ¿Por qué sigue apareciendo como abierta?',
        'En Barista, Resolved significa que el técnico ha resuelto la avería. Closed es otro estado. Una guía puede explicar cómo se calcula un campo. Para saber qué entiende esta extensión por «abierta» hay que buscar qué estados excluye.',
        ['Guía · cómo funciona el campo', 'Código · qué estados incluye', 'Sesión · qué ve David'],
        'La fórmula excluye Closed y Cancelled. Resolved cumple la condición de estado. Falta comprobar si la incidencia también cumple el filtro de técnico. En Knowledge verás cómo investigarlo.',
      ],
      [
        '¿Quién hace qué?',
        '¿Qué le llega al asistente cuando preguntas por el contador?',
        'Copilot CLI es uno de los entornos donde trabaja el agente. El agente recibe la pregunta y lee los archivos autorizados. El plugin de BCQuality le proporciona artículos y skills. Si usas ALDC, también puedes elegir un rol especializado.',
        [
          'Entorno · Copilot CLI',
          'Agente · investiga el contador',
          'Skill · al-knowledge',
          'Artículo · qué dice la guía',
        ],
        'Al revisar un cambio puedes escoger al-reviewer como rol de ALDC y pedir al-code-review como skill de BCQuality. Eso puede ocurrir en la misma conversación. Para saber si hubo otra revisión, busca una delegación explícita.',
      ],
      [
        'Cómo seguir una respuesta',
        '¿Qué tendrías que poder comprobar sin repetir la conversación?',
        'Empieza por la pregunta y el archivo que puede responderla. La skill orienta la búsqueda. Antes de aplicar un artículo, comprueba si trata el mismo tipo de objeto y la misma versión. Si la guía solo responde a una parte, deja anotado lo que falta.',
        [
          'Duda y archivo',
          'Selección de la skill',
          'Lectura de la fuente',
          'Contraste con AL',
          'Prueba pendiente',
        ],
        'En el repositorio, Entry orienta la tarea. READ explica cómo interpretar artículos, DO cómo aplicar las reglas y WRITE cómo redactar conocimiento. Son instrucciones con funciones distintas. Para estudiar el contador no hace falta escribir un artículo.',
      ],
      [
        'Dominios y capas',
        '¿Dónde buscarías una regla para revisar una extensión?',
        'El dominio agrupa artículos por tema. La capa indica quién aporta la guía. Por ejemplo, ante un campo que guardaría una clave de API, busca en Security y comprueba si estás leyendo una recomendación de Microsoft o una norma de tu equipo.',
        [
          'Técnicos · Security, Testing',
          'Funcionales · Inventory, Finance',
          'Capas · Microsoft, Community, Custom',
        ],
        'Para comprobar qué pasa al cancelar un diálogo, busca en Testing. Si investigas la clasificación de un campo, prueba Privacy. Un mismo objeto puede suscitar varias preguntas.',
      ],
      [
        'Cómo leer un artículo',
        '¿Por qué aparece Privacy al investigar un contador?',
        'El contador de David es un FlowField, un campo calculado. El artículo de Privacy responde a una duda concreta sobre ese tipo de campo. ¿Hay que declarar su clasificación de datos? Abre la guía y compara su alcance con la pregunta de David.',
        ['Metadatos · Privacy', 'Regla · clasificación automática', 'Límite · no identifica al técnico'],
        'La plataforma clasifica automáticamente FlowField y FlowFilter como SystemMetadata. El artículo está en Markdown. El índice knowledge-index.json ayuda a localizarlo, pero hay que leer el texto para saber qué justifica. La cifra requiere abrir la fórmula.',
      ],
      [
        'Cómo probarlo en tu entorno',
        '¿Qué necesitas para seguir las demos?',
        'Para estudiar basta con el navegador. Si quieres repetir una consulta en Copilot CLI, instala el plugin en un entorno de confianza, abre una sesión nueva y comprueba qué skills aparecen. Revisa los permisos antes de enviar archivos.',
        [
          'Instalación opcional',
          'copilot plugin install microsoft/BCQuality',
          'Sesión nueva · comprobar skills',
        ],
        'Copilot Chat y Copilot CLI pueden tener configuraciones distintas. La referencia de las grabaciones es BCQuality 1.11 y un piloto experimental separado. Usa las grabaciones si tu instalación difiere.',
      ],
      [
        'Una extensión, cuatro decisiones',
        '¿Qué le entregarías al agente hoy?',
        'Barista es una extensión AL para incidencias de cafeteras. David atiende averías y registra llamadas. Verás cómo cambia el encargo según tengas una duda, un plan, un diff o solo una petición de mejora.',
        [
          'Duda → Knowledge',
          'Plan escrito → Planning',
          'Cambio en AL → Review',
          'Requisito → Feature Design',
        ],
        'Empieza por la decisión que necesitas tomar. Las cuatro tareas son independientes. No hace falta implementar el plan para poder revisar la PR.',
      ],
    ],
    foundationsEN(),
  );
}
