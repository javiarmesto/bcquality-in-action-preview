'use strict';
function talk() {
  const slides = slideList(),
    [title, question, desc, steps, answer] = slides[page - 1];
  const end = page === slides.length;
  const k = page > 8 && !end ? Math.floor((page - 7) / 2) : 0;
  const lab = labs[k - 1],
    example = k && page % 2 === 0;
  const jump = slides
    .map(
      ([name], j) =>
        `<option value="${j + 1}" ${j === page - 1 ? 'selected' : ''}>${j + 1}. ${esc(name)}</option>`,
    )
    .join('');
  const direct = k ? `<a href="${url(k, 0)}">${t('Laboratorio', 'Lab')} ${lab.id}</a>` : '';
  let ref = '';
  if(page===4) ref=ext(root+'skills/entry.md', t('Cómo selecciona Entry', 'How Entry routes tasks'));
  if (page === 6) ref = ext(labs[0].article, t('Leer el artículo de Privacy', 'Read the Privacy article'));
  if (page === 7)
    ref = ext(
      project + '/blob/main/docs/setup.' + lang + '.md',
      t('Preparar el entorno', 'Set up your environment'),
    );
  if (k && !example) ref = ext(lab.contract, lab.skill);
  return `<section class="deck">
 <div class="rail"><span>Task Force · ${page} / ${slides.length}</span><select id="jump" aria-label="${t('Ir a la diapositiva', 'Jump to slide')}">${jump}</select>
 ${document.fullscreenEnabled ? `<button id="full">${document.fullscreenElement ? t('Salir', 'Exit') : t('Pantalla completa', 'Fullscreen')}</button>` : ''}</div>
 <div class="slide"><div class="narrative">${k ? `<div class="lesson-label">${skillNames[k-1]} · ${lab.skill} · ${example ? t('Ejemplo', 'Example') : t('Concepto', 'Concept')}</div>` : ''}<h1>${esc(title)}</h1>
 ${example ? '' : `<p class="ask">${question}</p>`}<p>${desc}</p>
 ${
   example
     ? `<div class="row"><button id="play" class="primary">${t('Ver demo', 'Watch demo')}${k === 4 ? (variant ? t(' abierta', ' · open') : t(' dirigida', ' · directed')) : ''}</button><a href="${url(k, 2)}">${t('Hacer el ejercicio', 'Try the exercise')} →</a></div>`
     : `<details class="reveal"><summary>${end ? t('Probar con mi código', 'Try with my code') : k ? t('Cómo leer el resultado', 'How to read the result') : t('Ver el razonamiento', 'Show the reasoning')}</summary><p>${answer}</p></details>${ref}`
 }
 </div>
 <div class="visual">${example ? examplePanel(k) : `<img class="horizon" alt="" src="workshop/art/${k || 1}.webp"><ol class="route ${[2, 3, 5, 6, 8, 17].includes(page) ? 'list' : ''}">${steps.map((s, j) => `<li>${page === 8 ? `<a href="${sessionURL(caseSlide(j + 1) - 1)}">${s}</a>` : esc(s)}</li>`).join('')}</ol>`}</div>
 </div>
 ${example ? challenge(lab[lang]) : ''}
 <div class="rail bottom"><a href="${page === 1 ? url() : sessionURL(page - 1)}">← ${page === 1 ? t('Inicio', 'Home') : t('Anterior', 'Previous')}</a>${direct}
 <a class="btn ${example ? '' : 'primary'}" href="${end ? labIndex() : sessionURL(page + 1)}">${end ? t('Elegir ejercicio', 'Choose an exercise') : example ? (skillNames[k] || slides[page][0]) : k ? t('Ver Barista', 'Barista demo') : t('Siguiente', 'Next')} →</a></div>
 </section>`;
}
function challenge(l) {
  return `<section class="challenge"><button id="fly">Arcade</button><h2>${l.quiz[0]}</h2><div class="lanes">
 <img src="workshop/art/0.webp" alt="">
 ${l.quiz
   .slice(1, 3)
   .map((text, j) => `<button class="target" data-aim="${j}"><b>${j ? 'B' : 'A'}</b>${esc(text)}</button>`)
   .join('')}
 </div><div id="result" aria-live="polite">${t('Elige con A o B, o pulsa una respuesta.', 'Choose A or B, or tap an answer.')}</div></section>`;
}
function choose(n) {
  const lane = $('.lanes');
  if (!lane) return;
  const q = labs[page / 2 - 5][lang].quiz;
  lane.dataset.selected = n;
  const targets = lane.querySelectorAll('button');
  targets.forEach((b, j) => b.setAttribute('aria-pressed', j === n));
  const shot = document.createElement('i');
  shot.className = 'shot';
  lane.append(shot);
  shot.onanimationend = () => shot.remove();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) shot.remove();
  $('#result').textContent =
    (n === q[3] ? t('Correcto. ', 'Correct. ') : t('Revisa la evidencia. ', 'Check the evidence. ')) + q[4];
}
function watch() {
  const l = labs[page / 2 - 5][lang],
    id = l.prompts[page === 16 ? variant : 0].stem;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'movieTitle');
  dialog.innerHTML = `<div class="rail"><strong id="movieTitle">${esc(l.demoTitle)}</strong><button autofocus>${t('Cerrar', 'Close')} ×</button></div>
 <div class="lesson-label">BRI-${id} · Copilot CLI · ${t('Vídeo en castellano', 'Spanish recording · English guide')}</div>
 <p class="purpose">${esc(l.focus)}</p><video playsinline controls src="recordings/BRI-${id}.mp4"></video><p class="watch" id="cue"></p>${segmentButtons(id)}<details><summary>${t('Qué demuestra la grabación', 'What the recording establishes')}</summary><p>${esc(l.observe)}</p><p>${esc(l.basis)}</p>${evidenceLinks(labs[page / 2 - 5])}</details>
 <div class="rail"><a href="${url(page / 2 - 4, 2)}">${t('Hacer el ejercicio', 'Try the exercise')} →</a><a href="${url(page / 2 - 4, 1)}">${t('Ver prompt y código', 'See prompt and code')} →</a></div>`;
  $('#reader').append(dialog);
  const video = dialog.querySelector('video');
  const sync = () =>
    (dialog.querySelector('#cue').textContent = cues[id].filter((r) => r[0] <= video.currentTime).at(-1)[
      lang === 'es' ? 1 : 2
    ]);
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclose = () => {
    video.ontimeupdate = video.onseeked = null;
    video.pause();
    dialog.remove();
  };
  video.ontimeupdate = sync;
  video.onseeked = sync;
  sync();
  video.onerror = () => {
    dialog.querySelector('#cue').textContent = t(
      'No se pudo abrir la grabación. Abre el código y el resumen del laboratorio.',
      'Recording unavailable. Open the code and lab summary.',
    );
  };
  dialog.showModal();
  video.play().catch(() => {});
}
function screenLabel() {
  const b = $('#full');
  if (b)
    b.textContent = document.fullscreenElement ? t('Salir', 'Exit') : t('Pantalla completa', 'Fullscreen');
}
document.addEventListener('fullscreenchange', screenLabel);
document.addEventListener('change', (e) => {
  if (e.target.id === 'jump') location.hash = sessionURL(+e.target.value);
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || !page) return;
  if (b.id === 'play') watch();
  if (b.id === 'fly') fly();
  if (b.dataset.aim !== undefined) choose(+b.dataset.aim);
  if (b.id === 'full')
    (document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen()
    ).catch(() => say(t('Pantalla completa no disponible', 'Fullscreen unavailable')));
});
document.addEventListener('keydown', (e) => {
  if (!page || e.altKey || e.ctrlKey || e.metaKey || $('dialog') || e.target.matches('select,textarea,input'))
    return;
  const key = e.key.toLowerCase();
  if (key === 'arrowleft' && page > 1) location.hash = sessionURL(page - 1);
  if (key === 'arrowright' && page < 17) location.hash = sessionURL(page + 1);
  if (key === 'a' || key === 'b') choose(key === 'a' ? 0 : 1);
  if (key === 'r' && $('.reveal')) $('.reveal').open = !$('.reveal').open;
});
