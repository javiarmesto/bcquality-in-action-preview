'use strict';
const { labs, root, cues } = window.BRI;
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const t = (a, b) => (lang === 'es' ? a : b);
let lang,
  i,
  step,
  variant = 0,
  toast,
  volatile = false;
let state = {};
try {
  state = JSON.parse(localStorage.getItem('bcq.barista.preview.v1') || '{}');
} catch {
  volatile = true;
}
const save = () => {
  try {
    localStorage.setItem('bcq.barista.preview.v1', JSON.stringify(state));
  } catch {
    volatile = true;
  }
};
function say(s) {
  clearTimeout(toast);
  $('#status').textContent = s;
  toast = setTimeout(() => ($('#status').textContent = ''), 2900);
}
const url = (lab = 0, st = 0, l = lang, v = variant) =>
  '#' + l + (lab ? '/' + lab + '/' + st + (lab === 4 ? '/' + (v ? 'B' : 'A') : '') : '');
const stages = () =>
  t(['Concepto', 'Demo', 'Ejercicio', 'Contraste'], ['Concept', 'Demo', 'Exercise', 'Debrief']);
const ext = (u, s) => '<a target="_blank" rel="noopener noreferrer" href="' + u + '">' + esc(s) + ' ↗</a>';
function pathList() {
  return (
    '<div class="path">' +
    labs
      .map(
        (a, j) =>
          '<a class="stop" aria-current="' +
          (i === j + 1) +
          '" href="' +
          url(j + 1) +
          '"><img alt="" src="workshop/art/' +
          (j + 1) +
          '.webp"><span><strong>' +
          a.id +
          ' · ' +
          a[lang].name +
          '</strong><small>' +
          a.skill +
          ' · ' +
          a[lang].minutes +
          ' min</small></span><span class="go">' +
          (state[a.id]?.done ? '✓' : '→') +
          '</span></a>',
      )
      .join('') +
    '</div>'
  );
}
function flow(labels) {
  return (
    '<div class="flow">' +
    labels.map((x) => '<span>' + esc(x) + '</span>').join('<b aria-hidden="true">→</b>') +
    '</div>'
  );
}
function start() {
  const stars = Array.from(
    { length: 98 },
    (_, k) =>
      '<i style="left:' +
      ((k * 37.17) % 100) +
      '%;top:' +
      ((k * k * 5.31) % 100) +
      '%;height:' +
      ((k % 3) + 1) +
      'px;aspect-ratio:1;opacity:' +
      ((k % 7) + 1) / 10 +
      '"></i>',
  ).join('');
  const theory = t(
    [
      [
        '¿Qué aporta BCQuality?',
        'BCQuality es un proyecto abierto de Microsoft que reúne conocimiento sobre el desarrollo en Business Central. Ante una recomendación, el equipo puede abrir el artículo, comprobar si se aplica a su versión y discutir la misma línea de AL.',
      ],
      [
        '¿Qué hace el agente?',
        'Copilot es uno de los entornos en los que puedes elegir un agente. El agente lee tu encargo y los archivos permitidos. Una skill es un conjunto de instrucciones para una tarea. El plugin de BCQuality pone las skills y los artículos a disposición del agente. ALDC añade roles especializados de forma opcional.',
      ],
      [
        'Cómo se organiza el conocimiento',
        'El dominio indica el tema. Hay áreas técnicas como Privacy y Testing y áreas funcionales como Inventory. La capa indica quién aporta el contenido. Microsoft, Community y Custom permiten distinguir las guías del proyecto, las contribuciones de la comunidad y los criterios locales.',
      ],
      [
        'Cómo se usa un artículo',
        'En un artículo Markdown, la cabecera indica el dominio y el alcance. El cuerpo explica la práctica, el motivo y el error frecuente. El índice knowledge-index.json ayuda a localizar candidatos. Si no está disponible, pregunta qué fuentes se consultaron. Una búsqueda sin resultados deja la pregunta abierta.',
      ],
      [
        '¿Qué es Barista?',
        'Una extensión de soporte escrita en AL para Business Central 29. Los técnicos gestionan averías de cafeteras. En cada laboratorio cambia el encargo y seguimos trabajando con el mismo código. Puedes leerlo y hacer los ejercicios sin instalar la extensión.',
      ],
    ],
    [
      [
        'What does BCQuality add?',
        'BCQuality is an open Microsoft project for Business Central development knowledge. When an agent recommends a change, teammates can open the same article, check its scope and discuss the same line of AL.',
      ],
      [
        'What does the agent do?',
        'Copilot is one environment in which you can select an agent. The agent reads your request and the files you allow. A skill is a set of instructions for a task. The BCQuality plugin makes skills and articles available to the agent. ALDC adds optional specialist roles.',
      ],
      [
        'How is knowledge organised?',
        'A domain identifies a topic. It can be technical, like Privacy or Testing, or functional, like Inventory. The layer identifies the source. Microsoft, Community and Custom distinguish project guidance, community contributions and local conventions.',
      ],
      [
        'How do I use an article?',
        'A Markdown article starts with metadata describing its domain and scope. The body explains the practice, reasoning and common mistake. The knowledge-index.json catalogue helps find candidates. If it is unavailable, ask which sources were read. An empty search leaves a question unanswered.',
      ],
      [
        'What is Barista?',
        'A support extension written in AL for Business Central 29. Technicians handle faults in coffee equipment. Each lab asks a different question about the same code. You can read it and complete the exercises without installing the extension.',
      ],
    ],
  );
  const total = labs.filter((l) => state[l.id]?.done).length;
  const next = labs.findIndex((a) => !state[a.id]?.done) + 1 || 1;
  const intro = glossary
    ? '<section class="directory"><h1>' +
      t('Laboratorios de Barista', 'Barista labs') +
      '</h1><p>' +
      t('Elige un laboratorio o sigue la ruta completa.', 'Choose a lab or follow the full path.') +
      ' ' +
      total +
      '/4 · ' +
      t('70 minutos a tu ritmo', '70 minutes, self-paced') +
      '</p><a class="btn primary" href="' +
      url(next) +
      '">' +
      (total && total < 4 ? t('Continuar', 'Continue') : t('Empezar el taller', 'Start the workshop')) +
      ' →</a></section>'
    : cover(stars);
  return (
    intro +
    '<div class="home"><section><h2>' +
    t('Antes de empezar', 'Before you start') +
    '</h2>' +
    theory
      .map(
        ([q, a], j) =>
          '<details ' + (!j ? 'open' : '') + '><summary>' + q + '</summary><p>' + a + '</p></details>',
      )
      .join('') +
    '<p class="fine">' +
    t(
      'Sin cuenta ni sandbox. El código y los vídeos están incluidos. Los artículos externos requieren conexión.',
      'No account or sandbox required. Code and videos are included. External articles require a connection.',
    ) +
    '</p></section><section><h2>' +
    t('Ruta de laboratorios', 'Lab path') +
    '</h2>' +
    pathList() +
    '<p class="fine">' +
    t(
      'La cuarta skill es experimental. En cada parada encontrarás un ejercicio diferente de la demo.',
      'The fourth skill is experimental. Each exercise goes beyond the recorded demo.',
    ) +
    '</p></section></div>' +
    byline()
  );
}
function file(r, open = false) {
  return (
    '<details ' +
    (open ? 'open' : '') +
    '><summary>' +
    r.src.split('/').pop() +
    ' · L' +
    r.a +
    '–' +
    r.b +
    '</summary><pre>' +
    esc(r.text) +
    '</pre>' +
    ext(r.src, t('Abrir archivo', 'Open file')) +
    '</details>'
  );
}
function documentBlock(label, body, open = false) {
  return (
    '<details ' +
    (open ? 'open' : '') +
    '><summary>' +
    label +
    '</summary><pre class="wrap">' +
    esc(body) +
    '</pre></details>'
  );
}
function options(l) {
  return !l.variants
    ? ''
    : '<div class="choice">' +
        l.variants
          .map(
            (v, k) =>
              '<button data-variant="' +
              k +
              '" aria-pressed="' +
              (k === variant) +
              '">' +
              (k ? t('Abierto', 'Open') : t('Dirigido', 'Directed')) +
              ' · ' +
              v.slice(4) +
              '</button>',
          )
          .join('') +
        '</div>';
}
function render() {
  const parts = location.hash.slice(1).split('/');
  lang = ['en', 'es'].includes(parts[0]) ? parts[0] : navigator.language.startsWith('es') ? 'es' : 'en';
  i = [1, 2, 3, 4].includes(+parts[1]) ? +parts[1] : 0;
  step = [1, 2, 3].includes(+parts[2]) ? +parts[2] : 0;
  if (i === 4) variant = parts[3] === 'B' ? 1 : 0;
  page =
    parts[1] === 'talk'
      ? Number.isInteger(+parts[2]) && +parts[2] >= 1 && +parts[2] <= 17
        ? +parts[2]
        : 1
      : 0;
  glossary = parts[1] === 'labs';
  if (page === 16) variant = +(parts[3] === 'B');
  document.documentElement.lang = lang;
  document.body.className = page ? 'presenting' : i ? 'studying' : glossary ? 'browsing' : 'landing';
  $('dialog')?.close();
  $('#controls').innerHTML =
    '<a class="brand" href="' +
    url() +
    '"><i></i><span>BCQuality <b>in Action</b></span></a><div class="links"><a href="' +
    (i ? sessionURL(caseSlide(i)) : sessionURL()) +
    '">' +
    (i ? t('Volver a la presentación', 'Back to presentation') : t('Presentación', 'Presentation')) +
    '</a><a href="' +
    labIndex() +
    '">' +
    t('Laboratorios', 'Labs') +
    '</a>' +
    (i || glossary
      ? '<button id="export">' + t('Exportar notas', 'Export notes') + '</button>'
      : ext(project, 'GitHub')) +
    '</div><div class="switch">' +
    ['es', 'en']
      .map(
        (x) =>
          '<button data-lang="' +
          x +
          '" aria-pressed="' +
          (lang === x) +
          '">' +
          x.toUpperCase() +
          '</button>',
      )
      .join('') +
    '</div>';
  $('#credits').innerHTML =
    '<span>Barista · Business Central 29 · ' +
    t('Taller de la comunidad', 'Community workshop') +
    '</span>' +
    ext('https://github.com/microsoft/BCQuality', 'Microsoft BCQuality');
  $('#reader').innerHTML = page ? talk() : i ? chapter() : start();
  document.title =
    $('h1').innerText.replace(/\s+/g, ' ') +
    (page || i || glossary ? ' · BCQuality in Action' : ' · Barista');
  if (i && step === 1) {
    const k = labs[i - 1][lang].prompts[i === 4 ? variant : 0].stem;
    const cue = $('#cue'),
      v = $('video'),
      update = () => {
        const c = cues[k].filter((row) => row[0] <= v.currentTime).at(-1);
        cue.textContent = c[lang === 'es' ? 1 : 2];
      };
    $('#toVideo').onclick = (e) => {
      e.preventDefault();
      v.focus();
      v.scrollIntoView({ block: 'center' });
    };
    v.ontimeupdate = update;
    v.onseeked = update;
    update();
  }
  if (i && step === 2) bindNotes();
  if (i && step === 3) bindFinish();
  window.scrollTo(0, 0);
  if (i && innerWidth <= 900)
    $('aside [aria-current=true]').scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function grid(rows, caption) {
  if (!rows) return '';
  const line = (r, tag) =>
    '<tr>' +
    r
      .map((v, j) => '<' + tag + (tag === 'th' ? ' scope="col"' : '') + '>' + esc(v) + '</' + tag + '>')
      .join('') +
    '</tr>';
  return (
    '<div class="rows" tabindex="0"><table><caption>' +
    caption +
    '</caption><thead>' +
    line(rows[0], 'th') +
    '</thead><tbody>' +
    rows
      .slice(1)
      .map((r) => line(r, 'td'))
      .join('') +
    '</tbody></table></div>'
  );
}
function evidenceLinks(a) {
  return (
    '<div class="evidence">' +
    ext(a.article, t('Artículo de ', 'Article · ') + a.area) +
    (a.id === '03' ? window.BRI.evidence.map(([label, href]) => ext(href, label)).join('') : '') +
    '</div>'
  );
}
function segmentButtons(id) {
  const list = window.BRI.moments[id];
  return (
    '<div class="moments"><strong>' +
    t('Saltar y pausar', 'Jump and pause') +
    '</strong>' +
    list
      .map(
        (row) =>
          '<button data-moment="' +
          row[0] +
          '"><time>' +
          new Date(row[0] * 1000).toISOString().slice(14, 19) +
          '</time> ' +
          esc(row[lang === 'es' ? 1 : 2]) +
          '</button>',
      )
      .join('') +
    '</div>'
  );
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-moment]');
  if (!b) return;
  const player = b.closest('dialog,article').querySelector('video');
  player.pause();
  player.currentTime = +b.dataset.moment;
  player.scrollIntoView({ block: 'nearest' });
});
function practicePanel({ title, labels, rows }) {
  const choices = labels.map((label, j) => `<option value="${j}">${esc(label)}</option>`).join('');
  return `<section class="practice">
    <h3>${esc(title)}</h3>
    <p class="fine">${t('Haz tu predicción en cada caso. Puedes cambiarla y volver a comprobarla.', 'Predict each outcome. You can revise your choices and check them again.')}</p>
    ${rows
      .map(
        ([scenario], j) => `<div class="trial">
      <label for="trial-${j}">${j + 1}. ${esc(scenario)}</label>
      <select id="trial-${j}" aria-describedby="reason-${j}"><option value="">${t('Elegir respuesta', 'Choose an answer')}</option>${choices}</select>
      <p class="reason" id="reason-${j}"></p></div>`,
      )
      .join('')}
    <button id="reviewTrials">${t('Comprobar predicciones', 'Check predictions')}</button>
    <p id="trialSummary" role="status"></p></section>`;
}
function bindPractice(l, s) {
  const controls = [...document.querySelectorAll('.trial select')];
  const pred = (s.predictions ??= []);
  function show() {
    let completed = 0,
      right = 0;
    controls.forEach((select, j) => {
      const [, answer, why] = l.practice.rows[j];
      const reason = $('#reason-' + j);
      reason.textContent = '';
      if (!s.reviewed) return;
      if (select.value === '') {
        reason.textContent = t('Elige una opción para contrastarla.', 'Pick an answer to check it.');
        return;
      }
      completed++;
      const ok = +select.value === answer;
      if (ok) right++;
      reason.dataset.ok = ok;
      reason.textContent =
        (ok ? t('Correcto. ', 'Correct. ') : t('Revisa tu elección. ', 'Check your choice. ')) + why;
    });
    $('#trialSummary').textContent = !s.reviewed
      ? ''
      : t(
          `${right} de ${controls.length} correctas. ` +
            (completed < controls.length
              ? 'Quedan predicciones pendientes.'
              : 'Ahora explica tu decisión con tus palabras.'),
          `${right} of ${controls.length} correct. ` +
            (completed < controls.length
              ? 'Some predictions are missing.'
              : 'Now explain your decision in your own words.'),
        );
  }
  controls.forEach((select, j) => {
    select.value = pred[j] ?? '';
    select.onchange = () => {
      pred[j] = select.value === '' ? null : +select.value;
      s.reviewed = false;
      show();
      save();
    };
  });
  $('#reviewTrials').onclick = () => {
    s.reviewed = true;
    show();
    save();
    const first =
      controls.find((el, j) => el.value === '' || +el.value !== l.practice.rows[j][1]) || controls[0];
    first.focus({ preventScroll: true });
    first.closest('.trial').scrollIntoView({ block: 'center' });
  };
  show();
}
function chapter() {
  const a = labs[i - 1],
    l = a[lang],
    n = stages(),
    s = (state[a.id] ??= { checks: [], notes: '' });
  const stop = i === 4 ? variant : 0;
  const { prompt, stem } = l.prompts[stop];
  let body = '';
  if (step === 0) {
    body =
      '<p class="lead">' +
      l.intro +
      '</p><p>' +
      l.theory +
      '</p>' +
      flow(l.flow) +
      '<div class="evidence">' +
      ext(a.contract, a.skill) +
      '</div><p>' +
      l.protocol +
      '</p>';
    body +=
      '<h2>' +
      t('La pregunta en Barista', 'The question in Barista') +
      '</h2><p>' +
      l.demo +
      '</p>' +
      options(l);
  } else if (step === 1) {
    body =
      '<p>' +
      l.demo +
      '</p>' +
      options(l) +
      '<p class="lead">' +
      l.focus +
      '</p><p><button id="toVideo">' +
      t('Ir al vídeo', 'Jump to recording') +
      '</button></p>' +
      (l.plan ? documentBlock('1 · plan.md', l.plan, true) : '') +
      documentBlock(l.plan ? '2 · ticket.md' : 'ticket.md', l.ticket, !l.plan);
    if (i === 3) body += '<pre>' + esc(window.BRI.diff) + '</pre>';
    body += a.refs.map((r, j) => file(r, j === 0 && i !== 2 && i !== 3)).join('');
    body +=
      '<h2>' +
      t('Pruébalo con tu agente', 'Try it with your agent') +
      '</h2><p>' +
      t(
        'Abre la raíz del repositorio en una sesión nueva de Copilot CLI o Copilot Chat. Comprueba que aparece la skill. El prompt está adaptado al taller. Puedes seguir la grabación aunque no tengas el plugin.',
        'Open the repository root in a fresh Copilot CLI or Copilot Chat session. Check that the skill is listed. The prompt is adapted for this workshop. You can use the recording even without the plugin.',
      ) +
      '</p>' +
      documentBlock('Prompt · ' + a.skill, prompt) +
      '<p><button id="copy">' +
      t('Copiar prompt', 'Copy prompt') +
      '</button></p><p>' +
      esc(l.follow) +
      '</p><h2>' +
      t('Ejecución grabada', 'Recorded run') +
      ' · BRI-' +
      stem +
      '</h2><p class="fine">' +
      t(
        'Terminal original en castellano. La guía resume los pasos.',
        'Original Spanish terminal. The English guide below the video follows the key steps.',
      ) +
      '</p><video id="movie" preload="metadata" playsinline controls src="recordings/BRI-' +
      stem +
      '.mp4"></video><div id="cue" class="watch"></div>' +
      segmentButtons(stem) +
      '<p>' +
      l.basis +
      '</p>' +
      evidenceLinks(a) +
      '<details><summary>' +
      t('Qué ocurrió en el ensayo', 'What happened in the recording') +
      '</summary><p>' +
      l.observe +
      '</p></details>';
  } else if (step === 2) {
    body =
      '<p>' +
      l.transfer +
      '</p>' +
      (i === 2 ? documentBlock('Add Comment · plan.md', l.plan, false) : '') +
      '<details class="evidenceHelp"><summary>' +
      t('Consultar la evidencia del caso', 'Check the case evidence') +
      '</summary><p>' +
      l.basis +
      '</p>' +
      evidenceLinks(a) +
      a.refs
        .filter((r, j) =>
          [[0, 1, 2, 4, 8], [0, 2, 3, 4, 5, 6], [0], [0, 1, 3, 5, 6, 7, 8]][i - 1].includes(j),
        )
        .map((r) => file(r))
        .join('') +
      '</details><h2>' +
      t('De la demo al ejercicio', 'From demo to exercise') +
      '</h2><p>' +
      l.checkpoint[0] +
      '</p><div class="quiz">' +
      l.checkpoint
        .slice(1, 3)
        .map(
          (ans, j) =>
            '<button data-answer="' +
            j +
            '" aria-pressed="' +
            (s.quizVersion === 3 && s.answer === j) +
            '">' +
            'AB'[j] +
            ' · ' +
            ans +
            '</button>',
        )
        .join('') +
      '</div><p class="feedback" aria-live="polite"></p><h2>' +
      t('Tu ejercicio', 'Your exercise') +
      '</h2><p>' +
      l.task +
      '</p>' +
      grid(
        l.fixture,
        i === 3
          ? t('Cómo se separan los valores', 'How values are partitioned')
          : t('Datos de partida ficticios', 'Fictional starting data'),
      ) +
      (i === 3 ? '<pre class="wrap">' + esc(window.BRI.diff) + '</pre>' : '') +
      (l.extra ? file(l.extra, true) : '') +
      practicePanel(l.practice) +
      '<h3>' +
      t('Justifica tu decisión', 'Explain your decision') +
      '</h3><ol>' +
      l.steps.map((x) => '<li>' + x + '</li>').join('') +
      '</ol><p>' +
      l.output +
      '</p><details><summary>' +
      t('Para profundizar · opcional', 'Go further · optional') +
      '</summary><p>' +
      l.depth +
      '</p></details><label for="notes">' +
      t('Tu propuesta', 'Your proposal') +
      '</label><textarea id="notes" placeholder="' +
      t('Decisión, fuente, línea y prueba pendiente…', 'Decision, source, line and pending test…') +
      '">' +
      esc(s.notes) +
      '</textarea><p class="fine" id="saveInfo"></p>';
  } else {
    body =
      '<p>' +
      l.task +
      '</p>' +
      grid(l.fixture, t('Datos de partida', 'Starting data')) +
      '<h2>' +
      t('Revisa tu propuesta', 'Review your work') +
      '</h2><p>' +
      l.output +
      '</p>' +
      (s.notes ? '<pre class="wrap">' + esc(s.notes) + '</pre>' : '') +
      l.check
        .map(
          (x, j) =>
            '<label><input type="checkbox" data-mark="' +
            j +
            '" ' +
            (s.checks[j] ? 'checked' : '') +
            '>' +
            x +
            '</label>',
        )
        .join('') +
      '<details><summary>' +
      t('Ver una solución razonada', 'Reveal a worked solution') +
      '</summary>' +
      l.practice.rows
        .map(
          ([scenario, correct, reason], j) =>
            `<p>${esc(scenario)}<br><strong>${esc(l.practice.labels[correct])}</strong> · ${esc(reason)}</p>`,
        )
        .join('') +
      grid(l.matrix, t('Una posible respuesta', 'One possible answer')) +
      l.answer.map((x) => '<p>' + x + '</p>').join('') +
      '<h3>' +
      t('Para profundizar', 'Go further') +
      '</h3><p>' +
      l.depth +
      '</p><p>' +
      l.depthAnswer +
      '</p>' +
      '</details><p><button id="finish"></button></p><p class="lead">' +
      l.bridge +
      '</p>';
  }
  const next = step < 3 ? url(i, step + 1) : url(i % 4 === 0 ? 0 : i + 1);
  const label = step < 3 ? n[step + 1] : i === 4 ? t('Inicio', 'Home') : labs[i][lang].name;
  const bar =
    '<div class="stage">' +
    n
      .map(
        (s, k) =>
          '<a aria-current="' + (step === k) + '" href="' + url(i, k) + '">' + (k + 1) + ' · ' + s + '</a>',
      )
      .join('') +
    '</div>';
  return (
    '<div class="lesson"><aside>' +
    pathList() +
    '<p class="fine">' +
    t(
      'Avance por autoevaluación. Puedes volver a cualquier laboratorio.',
      'Self-assessed progress. Revisit any lab at any time.',
    ) +
    '</p></aside><article><h1>' +
    l.title +
    '</h1>' +
    bar +
    '<p class="study-context">' +
    t(
      'Barista gestiona incidencias de cafeteras en Business Central. En este laboratorio vas a ',
      'Barista tracks coffee machine incidents in Business Central. In this lab you will ',
    ) +
    l.name.toLowerCase() +
    ' · ' +
    a.skill +
    '</p>' +
    body +
    (step === 3
      ? '<p><a href="' +
        sessionURL(caseSlide(i) + 1) +
        '">' +
        t('Seguir con la presentación', 'Continue the presentation') +
        ' →</a></p>'
      : '') +
    '<div class="end"><a href="' +
    (step ? url(i, step - 1) : url()) +
    '">← ' +
    (step ? n[step - 1] : t('Inicio', 'Home')) +
    '</a><a class="btn primary" href="' +
    next +
    '">' +
    label +
    ' →</a></div></article></div>'
  );
}
function bindNotes() {
  const a = labs[i - 1],
    l = a[lang],
    s = state[a.id];
  const info = () =>
    ($('#saveInfo').textContent = volatile
      ? t('Almacenamiento bloqueado. Exporta antes de cerrar.', 'Storage blocked. Export before closing.')
      : t(
          'Notas locales compartidas entre idiomas. Exporta antes de cambiar de equipo.',
          'Local notes are shared across languages. Export before switching devices.',
        ));
  bindPractice(l, s);
  if (s.quizVersion !== 3) {
    s.answer = null;
    s.quizVersion = 3;
  }
  const feedback = () => {
    $('.feedback').textContent =
      s.answer == null
        ? ''
        : (s.answer === l.checkpoint[3]
            ? t('Correcto. ', 'Correct. ')
            : t('Revisa la evidencia. ', 'Check the evidence. ')) + l.checkpoint[4];
  };
  info();
  feedback();
  $('#notes').oninput = (e) => {
    s.notes = e.target.value;
    s.done = false;
    save();
    info();
    $('.stop[aria-current=true] .go').textContent = '→';
  };
  document.querySelectorAll('[data-answer]').forEach(
    (b) =>
      (b.onclick = () => {
        s.answer = +b.dataset.answer;
        document.querySelectorAll('[data-answer]').forEach((el) => el.setAttribute('aria-pressed', el === b));
        feedback();
        save();
      }),
  );
}
function bindFinish() {
  const a = labs[i - 1],
    s = state[a.id];
  const update = () => {
    $('#finish').textContent = s.done
      ? t('Reabrir ejercicio', 'Reopen exercise')
      : t('Marcar como revisado', 'Mark as reviewed');
    $('.stop[aria-current=true] .go').textContent = s.done ? '✓' : '→';
  };
  document.querySelectorAll('[data-mark]').forEach(
    (b) =>
      (b.onchange = () => {
        s.checks[+b.dataset.mark] = b.checked;
        s.done = false;
        save();
        update();
      }),
  );
  $('#finish').onclick = () => {
    if (!s.done && a[lang].check.some((_, k) => !s.checks[k]))
      return say(t('Revisa las tres condiciones.', 'Check all three criteria.'));
    s.done = !s.done;
    save();
    update();
  };
  update();
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.lang) {
    const next = location.hash.slice(1).split('/').slice(1);
    location.hash = [b.dataset.lang, ...next].join('/');
  }
  if (b.dataset.variant)
    location.hash = page
      ? sessionURL(page, lang, +b.dataset.variant)
      : url(i, step, lang, +b.dataset.variant);
  if (b.id === 'copy') {
    const value = labs[i - 1][lang].prompts[i === 4 ? variant : 0].prompt;
    try {
      await navigator.clipboard.writeText(value);
      say(t('Prompt copiado', 'Prompt copied'));
    } catch {
      const d = b.parentElement.previousElementSibling;
      d.open = true;
      const r = document.createRange();
      r.selectNodeContents(d.querySelector('pre'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      say(t('Texto seleccionado. Usa Ctrl+C o ⌘C.', 'Text selected. Press Ctrl+C or ⌘C.'));
    }
  }
  if (b.id === 'export') {
    const md =
      '# BCQuality in Action\n\n' +
      labs
        .map((a) => {
          const s = state[a.id] || {},
            l = a[lang];
          return (
            '## BRI-' +
            a.id +
            ' · ' +
            l.title +
            '\n\n' +
            l.practice.rows
              .map(
                ([scenario], j) => '- ' + scenario + ' → ' + (l.practice.labels[s.predictions?.[j]] ?? '…'),
              )
              .join('\n') +
            '\n\n' +
            (s.notes || '') +
            '\n\n' +
            l.check.map((v, j) => '- [' + (s.checks?.[j] ? 'x' : ' ') + '] ' + v).join('\n')
          );
        })
        .join('\n\n');
    const link = document.createElement('a');
    link.download = 'Barista-' + lang + '.md';
    link.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
});
window.addEventListener('hashchange', render);
render();
