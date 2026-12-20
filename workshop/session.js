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
      'What to check when a Business Central count looks wrong',
      'A technician resolves one of three open incidents. Why does the count still show three?',
      'In Barista, the extension David uses to track faults, Resolved and Closed are distinct states. The formula may still count the resolved incident. Another incident may also have arrived while David worked. How could you tell these explanations apart?',
      ['Requirement · what should count', 'AL · conditions applied', 'Session · rows shown'],
      'Record the IDs before and after the change, each incident’s status and the technician filter. The same count of three fits both explanations. Which part can BCQuality help you investigate?',
    ],
    [
      'How agents, plugins and skills work together',
      'When you ask Copilot about AL, what does BCQuality contribute?',
      'Copilot CLI is one environment where the agent works. The agent receives your question and reads authorised files. The BCQuality plugin provides articles and skills. ALDC users can also pick a specialist role.',
      [
        'Environment · Copilot CLI',
        'Agent · interprets your request',
        'Skill · al-knowledge',
        'Article · the documented rule',
      ],
      'For a code change, you could select the ALDC role al-reviewer and request the BCQuality skill al-code-review. Both can run in one conversation. Look for an explicit handoff before claiming a separate review occurred.',
    ],
    [
      'How BCQuality selects a task',
      'What changes when you supply a diff showing the lines you changed in AL instead of asking a question?',
      'The public skill passes the goal and input type to Entry. These instructions select compatible actions. A question calls for a sourced answer. A diff lets the reviewer point to a specific change. One agent can follow the whole process.',
      [
        'Goal and input',
        'Entry · choose an action',
        'READ · find and read articles',
        'DO · apply the rules',
        'Answer or report',
      ],
      'If Entry returns no-match, check the inputs and enabled skills. If a knowledge search finds no applicable article, note which question remains open. Neither outcome certifies the code. WRITE guides people contributing articles.',
    ],
    [
      'How BCQuality organises development guidance',
      'Where would you look for a rule when reviewing an extension?',
      'Domains group articles by topic. Layers identify their source. For a field that would store an API key, start with Security and check whether you are reading Microsoft guidance or a local rule from your team.',
      [
        'Technical · Security, Testing',
        'Functional · Inventory, Finance',
        'Layers · Microsoft, Community, Custom',
      ],
      'One field can raise two questions. Privacy addresses data classification. Security covers credential storage. Across enabled layers, if two compatible actions share an ID, Entry gives priority to Custom, then Community, then Microsoft.',
    ],
    [
      'Reading a knowledge article',
      'A reviewer wants DataClassification on a calculated AL field. Which part of the article helps you decide if that change is needed?',
      'An article is a Markdown guide. Its metadata describes when it applies. The body explains the rule and its rationale. In the Privacy article, compare a FlowField, which computes a value, with fields that store data.',
      ['domain · privacy', 'technologies · al', 'bc-version · all', 'keywords · flowfield, flowfilter…'],
      'The platform automatically classifies FlowFields and FlowFilters as SystemMetadata. Review source data classification on the stored fields. This rule answers the review comment. If the field counts incidents, its CalcFormula determines which records qualify.',
    ],
    [
      'Setting up BCQuality in Copilot CLI',
      'What do you need to follow the demos?',
      'A browser is enough to study the examples. To repeat a query in Copilot CLI, install the plugin in a trusted environment, start a fresh session and check the available skills. Review permissions before sending files.',
      ['Optional installation', 'copilot plugin install microsoft/BCQuality', 'New session · check skills'],
      'Copilot CLI and Chat may show different skills. On a fresh install, Entry provides for generating knowledge-index.json in the plugin. This file is an article catalogue. If generation fails, discovery can use folders. Always open the article before citing it.',
    ],
    [
      'Choosing a BCQuality skill for an AL task',
      'Do you have a question, a plan, changed code or a feature request?',
      'Barista is an AL extension for coffee equipment incidents. All four labs use this extension. Choose the skill that fits the material you have and the decision you need to make.',
      [
        'Question → Knowledge',
        'Written plan → Planning',
        'AL change → Review',
        'Requirement → Feature Design',
      ],
      'Each lab stands on its own. Make a prediction before the video, check it against the code, then solve a variation of the case. The last lab explores experimental feature design.',
    ],
  ];
}

function slideList() {
  const slides = foundations();
  labs.forEach((a, k) => {
    const l = a[lang];
    slides.push([l.heading, l.intro, l.theory, l.flow, l.protocol]);
    slides.push([l.demoTitle, l.quiz[0], l.demo, [], l.quiz[4]]);
  });
  slides.push(
    t(
      [
        'Cómo comprobar una recomendación en tu propia extensión',
        '¿Qué pedirás al asistente al volver a tu proyecto?',
        'Elige una decisión pendiente y el archivo que permite investigarla. Al revisar la respuesta, separa la cita, la línea de AL y la prueba pendiente.',
        ['¿Qué regla se aplica?', '¿Qué demuestra el código?', '¿Qué falta por probar?'],
        'Si tienes un diff, usa al-code-review. Busca una línea que justifique el hallazgo. Luego cambia un supuesto, por ejemplo el usuario que ejecuta la tarea. ¿Seguirías recomendando lo mismo?',
      ],
      [
        'Checking a recommendation in your own extension',
        'What will you ask your assistant back on your project?',
        'Pick an open decision and the file that lets you investigate it. Separate the citation, the line of AL and the outstanding test in the response.',
        ['Which rule applies?', 'What does the code show?', 'What test is missing?'],
        'If you have a diff, use al-code-review. Locate the line that supports the finding. Now vary one assumption, such as the identity running the job. Would you still make the same recommendation?',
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
      'David pide ayuda. Se envía un aviso al turno. El sistema borra el aviso al entregarlo. ¿Qué información debe sobrevivir? Elige a quién se ofrece el relevo.',
      'David asks for help. A shift alert goes out. The system deletes it on delivery. What information must survive? Choose who can accept.',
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
 <p>${t('Aprende a consultar buenas prácticas de AL, revisar un plan y comprobar lo que te recomienda un asistente. Practicarás con Barista, una extensión de Business Central para gestionar averías.', 'Learn to look up AL practices, review a development plan and check an assistant’s recommendations. Practise with Barista, a Business Central extension for managing equipment faults.')}</p>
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
        'Barista es una extensión que usa un servicio técnico para gestionar averías de cafeteras. David acaba de resolver una incidencia y sigue viéndola en el contador. ¿Qué puede explicar una guía y qué tendrás que buscar en el código?',
      ],
      [
        'Qué comprobar cuando un contador de Business Central parece incorrecto',
        'Un técnico resuelve una de sus tres incidencias abiertas. ¿Por qué el contador sigue en tres?',
        'En Barista, la extensión que usa David para gestionar averías, Resolved y Closed son estados distintos. Puede que la fórmula todavía cuente la incidencia resuelta. También podría haber entrado otra mientras David trabajaba. ¿Qué observarías para distinguir esas hipótesis?',
        ['Requisito · qué debería contar', 'AL · qué condiciones aplica', 'Sesión · qué filas aparecen'],
        'Anota los identificadores antes y después, el estado de cada incidencia y el filtro de técnico. Un total de tres en ambas capturas admite explicaciones distintas. Ahora busca qué parte de la investigación puede ayudarte a resolver BCQuality.',
      ],
      [
        'En qué se diferencian el agente, el plugin y la skill',
        'Al pedir ayuda sobre AL en Copilot, ¿qué aporta BCQuality?',
        'Copilot CLI es uno de los entornos donde trabaja el agente. El agente recibe la pregunta y lee los archivos autorizados. El plugin de BCQuality le proporciona artículos y skills. Si usas ALDC, también puedes elegir un rol especializado.',
        [
          'Entorno · Copilot CLI',
          'Agente · interpreta la petición',
          'Skill · al-knowledge',
          'Artículo · qué dice la guía',
        ],
        'Al revisar un cambio puedes escoger al-reviewer como rol de ALDC y pedir al-code-review como skill de BCQuality. Eso puede ocurrir en la misma conversación. Para saber si hubo otra revisión, busca una delegación explícita.',
      ],
      [
        'Cómo elige BCQuality la tarea',
        '¿Qué cambia si entregas un diff, el conjunto de líneas que has modificado en AL, en lugar de formular una consulta?',
        'La skill pública comunica el objetivo y el tipo de entrada a Entry. Estas instrucciones seleccionan las acciones compatibles. Una consulta pide una respuesta fundada. Un diff permite señalar una línea que ha cambiado. El mismo agente puede seguir todo el proceso.',
        [
          'Objetivo y entrada',
          'Entry · elegir la acción',
          'READ · localizar y leer artículos',
          'DO · aplicar las reglas',
          'Respuesta o informe',
        ],
        'Si Entry devuelve no-match, revisa las entradas y las skills habilitadas. Si la consulta no encuentra un artículo aplicable, anota qué duda sigue abierta. Ninguno de los dos resultados certifica el código. WRITE orienta a quienes redactan artículos.',
      ],
      [
        'Cómo se organizan las buenas prácticas de BCQuality',
        '¿Dónde buscarías una regla para revisar una extensión?',
        'El dominio agrupa artículos por tema. La capa indica quién aporta la guía. Por ejemplo, ante un campo que guardaría una clave de API, busca en Security y comprueba si estás leyendo una recomendación de Microsoft o una norma de tu equipo.',
        [
          'Técnicos · Security, Testing',
          'Funcionales · Inventory, Finance',
          'Capas · Microsoft, Community, Custom',
        ],
        'Un mismo campo puede plantear dos preguntas. Privacy orienta la clasificación del dato. Security orienta dónde guardar una credencial. En las capas habilitadas, si dos acciones compatibles tienen el mismo identificador, Entry da prioridad a Custom, después a Community y por último a Microsoft.',
      ],
      [
        'Cómo leer un artículo de conocimiento',
        'Un revisor pide añadir la propiedad DataClassification a un campo calculado de AL. ¿Qué parte del artículo permite decidir si tiene razón?',
        'Un artículo es una guía en Markdown. La cabecera indica cuándo puede aplicarse. El texto explica la regla y su motivo. En el artículo de Privacy, busca el tipo de campo y compara un FlowField, que calcula un valor, con los campos que sí se guardan.',
        ['domain · privacy', 'technologies · al', 'bc-version · all', 'keywords · flowfield, flowfilter…'],
        'La plataforma clasifica automáticamente los FlowField y FlowFilter como SystemMetadata. La clasificación de los datos de origen se revisa en sus campos almacenados. Esta regla permite responder al comentario de revisión. Si el campo cuenta incidencias, su fórmula CalcFormula determina qué registros incluye.',
      ],
      [
        'Cómo preparar BCQuality en Copilot CLI',
        '¿Qué necesitas para seguir las demos?',
        'Para estudiar basta con el navegador. Si quieres repetir una consulta en Copilot CLI, instala el plugin en un entorno de confianza, abre una sesión nueva y comprueba qué skills aparecen. Revisa los permisos antes de enviar archivos.',
        [
          'Instalación opcional',
          'copilot plugin install microsoft/BCQuality',
          'Sesión nueva · comprobar skills',
        ],
        'Copilot CLI y Chat pueden ofrecer listas distintas de skills. Si falta knowledge-index.json en una instalación nueva, Entry prevé generarlo en el plugin. Es un catálogo de artículos. Si falla la generación, se pueden buscar por carpetas. Abre siempre el artículo antes de citarlo.',
      ],
      [
        'Qué skill de BCQuality elegir para cada tarea de AL',
        '¿Tienes una pregunta, un plan, cambios de código o una petición de mejora?',
        'Barista es una extensión AL para incidencias de cafeteras. En los cuatro laboratorios trabajarás sobre ella. Elige la skill según el material que tengas y la decisión que necesites tomar.',
        [
          'Duda → Knowledge',
          'Plan escrito → Planning',
          'Cambio en AL → Review',
          'Requisito → Feature Design',
        ],
        'Los cuatro laboratorios son independientes. En cada uno, haz una predicción antes del vídeo, contrástala con el código y resuelve una variación del caso. En el último explorarás un diseño experimental.',
      ],
    ],
    foundationsEN(),
  );
}
