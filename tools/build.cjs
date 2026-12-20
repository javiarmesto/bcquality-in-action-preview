const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const { labs, root, revision, pilot } = require('../workshop/content.cjs');
const cues = require('../workshop/cues.cjs');
process.chdir(path.join(__dirname, '..'));
const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r/g, '').trimEnd();
const check = process.argv.includes('--check');
function put(f, s) {
  s = s.trimEnd() + '\n';
  if (check) assert.equal(read(f) === s.trimEnd(), true, 'Stale file: ' + f);
  else fs.writeFileSync(f, s);
}
function extract([file, a, b]) {
  const src = 'app/src/' + file,
    rows = read(src).split('\n');
  if (typeof a === 'string') {
    a = rows.findIndex((r) => r.includes(a)) + 1;
    b += a - 1;
  }
  assert(a >= 1 && b <= rows.length, src + ' ' + a + '-' + b);
  const chunk = rows.slice(a - 1, b),
    indent = Math.min(...chunk.filter((r) => r.trim()).map((r) => r.search(/\S/)));
  return { src, a, b, text: chunk.map((r) => r.slice(indent)).join('\n') };
}
const diff = read('labs/BRI-03.diff');
const moments = require('../workshop/moments.cjs');
const evidence = [
  [
    'DataScope',
    'https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/datascope/datascope-option',
  ],
  [
    'DataPerCompany',
    'https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/properties/devenv-datapercompany-property',
  ],
  [
    'IsolatedStorage',
    'https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-isolated-storage',
  ],
];
const data = { labs: [], root, pilot, revision, cues, diff, moments, evidence };
function table(rows) {
  if (!rows) return '';
  const row = (cells) => '| ' + cells.join(' | ') + ' |';
  return [row(rows[0]), row(rows[0].map(() => '---')), ...rows.slice(1).map(row)].join('\n') + '\n\n';
}
for (const lab of labs) {
  const { id, slug, skill, contract, article, area } = lab;
  const refs = lab.refs.map(extract);
  const out = { id, slug, skill, contract, article, area, refs };
  for (const lang of ['en', 'es']) {
    const es = lang === 'es',
      t = (a, b) => (es ? a : b),
      l = lab[lang],
      dir = 'labs/' + lang + '/' + slug;
    const checkpoint = l.checkpoint;
    const drill = l.practice;
    const choices =
      '**' + drill.title + '**\n\n' + t('Opciones', 'Choices') + ' · ' + drill.labels.join(' / ') + '\n\n';
    const trial =
      choices +
      drill.rows
        .map(
          ([scenario], j) =>
            j +
            1 +
            '. ' +
            scenario +
            '<br>\n   ' +
            t('Predicción y motivo', 'Prediction and reason') +
            ' · …',
        )
        .join('\n') +
      '\n\n';
    const key =
      '**' +
      drill.title +
      '**\n\n' +
      drill.rows
        .map(([, correct, why], j) => j + 1 + '. **' + drill.labels[correct] + '**. ' + why)
        .join('\n') +
      '\n\n';
    const caseProof =
      id === '03'
        ? evidence.map(([label, href]) => '[' + label + '](' + href + ')').join(' · ') + '\n\n'
        : '';
    const files = [dir + '/ticket.md'];
    if (id === '02') files.unshift(dir + '/plan.md');
    if (id === '03') files.push('labs/BRI-03.diff');
    const ticket = read(dir + '/ticket.md'),
      plan = id === '02' ? read(files[0]) : '';
    const extra = l.extra ? extract(l.extra) : null;
    const stems = id === '04' ? ['04-A', '04-B'] : [id];
    const sources = [...files, ...(id === '03' ? [] : ['app/app.json']), ...refs.map((r) => r.src)];
    const scope = t(
      'Trabaja en castellano. Mantén el taller en solo lectura. Usa las fuentes indicadas y el plugin instalado. No consultes soluciones ni ejecutes pruebas. El índice y los informes temporales de la skill se gestionan fuera del taller. Respeta el formato de salida de la skill. Si no está disponible, indícalo y detente.',
      'Work in English. Keep the workshop read-only. Use the listed sources and installed plugin. Do not read solutions or run tests. Keep the skill index and temporary reports outside the workshop. Preserve the skill output format. If the skill is unavailable, state that and stop.',
    );
    const prompts = [];
    for (const [idx, stem] of stems.entries()) {
      const variant = l.variants
        ? t('Para este diseño usa solo esta variante. ', 'For this design use only this variant. ') +
          l.variants[idx] +
          '. '
        : '';
      const input = t('Archivos', 'Files') + '\n' + [...new Set(sources)].map((f) => '- ' + f).join('\n');
      const prompt =
        '/bcquality:' +
        skill +
        '\n\n' +
        variant +
        l.prompt +
        (id === '01' ? '' : '\n\n' + input + '\n\n' + scope);
      const file = 'prompt' + (id === '04' ? '-' + stem.slice(-1) : '') + '.txt';
      put(dir + '/' + file, prompt);
      prompts.push({ file, stem, prompt });
      // Also provide portable subtitle files for desktop players.
      const stamp = (sec) => new Date(sec * 1000).toISOString().slice(11, 23);
      put(
        'recordings/BRI-' + stem + '.' + lang + '.vtt',
        'WEBVTT\n\n' +
          cues[stem]
            .map(
              ([time, sp, en], j) =>
                stamp(time) +
                ' --> ' +
                stamp(Math.min(time + 9, cues[stem][j + 1]?.[0] ?? time + 9)) +
                '\n' +
                (es ? sp : en),
            )
            .join('\n\n'),
      );
    }
    out[lang] = { ...l, ticket, plan, prompts, extra };
    const link = (r) =>
      '[' +
      path.basename(r.src) +
      ' · L' +
      r.a +
      '–' +
      r.b +
      '](../../../' +
      r.src +
      '#L' +
      r.a +
      '-L' +
      r.b +
      ')';
    const head = (a, b) => '## ' + t(a, b) + '\n\n';
    const list = (a) => a.map((v, i) => i + 1 + '. ' + v).join('\n');
    const prefix = 'BRI-' + id + ' · ';
    const title = prefix + l.title;
    const solution =
      '# ' +
      prefix +
      l.solutionTitle +
      '\n\n' +
      l.recap +
      '\n\n' +
      head('Una solución posible', 'One possible solution') +
      key +
      table(l.matrix) +
      l.answer.join('\n\n') +
      '\n\n' +
      head('Para profundizar', 'Go further') +
      l.depth +
      '\n\n' +
      l.depthAnswer +
      '\n\n' +
      t('Respuesta a la pregunta de control', 'Checkpoint answer') +
      ' · **' +
      'AB'[checkpoint[3]] +
      '**. ' +
      checkpoint[4] +
      '\n\n' +
      t('Evidencia', 'Evidence') +
      ' · ' +
      (extra ? link(extra) : link(refs[0])) +
      ' · [' +
      area +
      '](' +
      article +
      ')\n\n[' +
      t('Volver', 'Back') +
      '](README.md)';
    put(dir + '/solution.md', solution);
    const next =
      +id < 4
        ? '[' + t('Siguiente', 'Next') + ' · ' + labs[+id].skill + '](../' + labs[+id].slug + '/README.md)'
        : '[' + t('Volver al inicio', 'Home') + '](../../../README' + (es ? '.es' : '') + '.md)';
    const links = prompts
      .map(
        (o, j) =>
          '- ' +
          (l.variants ? l.variants[j] + ' · ' : '') +
          '[Prompt](' +
          o.file +
          ') · [Copilot CLI · MP4](../../../recordings/BRI-' +
          o.stem +
          '.mp4) · [VTT](../../../recordings/BRI-' +
          o.stem +
          '.' +
          lang +
          '.vtt)',
      )
      .join('\n');
    const pauseGuide = stems
      .flatMap((stem) =>
        moments[stem].map(
          (r) =>
            '- BRI-' +
            stem +
            ' · ' +
            new Date(1000 * r[0]).toISOString().slice(14, 19) +
            ' · ' +
            r[es ? 1 : 2],
        ),
      )
      .join('\n');
    const hook = t(
      'Antes de mirar la solución, trabaja en papel o en una copia de',
      'Before opening the solution, work on paper or copy',
    );
    const doc =
      '[' +
      t('Taller', 'Workshop') +
      '](../../../README' +
      (es ? '.es' : '') +
      '.md) · [' +
      t('English', 'Castellano') +
      '](../../' +
      (es ? 'en' : 'es') +
      '/' +
      slug +
      '/README.md)\n\n# ' +
      title +
      '\n\n' +
      l.goal +
      '\n\n' +
      head(l.heading, l.heading) +
      '[' +
      skill +
      '](' +
      contract +
      ') · ' +
      l.minutes +
      ' min · ' +
      area +
      '\n\n' +
      l.theory +
      '\n\n**' +
      l.flow.join(' → ') +
      '**\n\n' +
      l.protocol +
      '\n\n' +
      head(l.demoTitle, l.demoTitle) +
      l.demo +
      '\n\n' +
      '**' +
      t('Antes de reproducir', 'Before watching') +
      '** · ' +
      l.focus +
      '\n\n' +
      pauseGuide +
      '\n\n' +
      (plan ? '[1 · Plan](plan.md) → ' : '') +
      '[' +
      t('Petición', 'Ticket') +
      '](ticket.md)' +
      (id === '03' ? ' · [Diff](../../BRI-03.diff)' : '') +
      '\n\n' +
      refs.map((r) => '- ' + link(r)).join('\n') +
      '\n- [' +
      t('Artículo de referencia', 'Reference article') +
      '](' +
      article +
      ')\n\n' +
      links +
      '\n\n' +
      t(
        'Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.',
        'Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.',
      ) +
      '\n\n' +
      l.follow +
      '\n\n<details><summary>' +
      t('Qué ocurrió en el ensayo', 'What happened in the recorded run') +
      '</summary>\n\n' +
      l.basis +
      '\n\n' +
      caseProof +
      l.observe +
      '\n\n</details>\n\n' +
      head(l.exerciseTitle, l.exerciseTitle) +
      l.transfer +
      '\n\n' +
      '### ' +
      l.checkpointLabel +
      '\n\n' +
      checkpoint[0] +
      '\n\n- A. ' +
      checkpoint[1] +
      '\n- B. ' +
      checkpoint[2] +
      '\n\n' +
      '### ' +
      t('Tu ejercicio', 'Your exercise') +
      '\n\n' +
      l.task +
      '\n\n' +
      table(l.fixture) +
      (extra ? link(extra) + '\n\n' : '') +
      trial +
      list(l.steps) +
      '\n\n**' +
      t('Entrega', 'Deliverable') +
      '** · ' +
      l.output +
      '\n\n' +
      '**' +
      t('Para profundizar', 'Go further') +
      '** · ' +
      l.depth +
      '\n\n' +
      hook +
      ' [worksheet.md](worksheet.md).\n\n' +
      l.check.map((k) => '- [ ] ' + k).join('\n') +
      '\n\n[' +
      t('Comparar con una solución', 'Compare with a solution') +
      '](solution.md)\n\n' +
      l.bridge +
      '\n\n' +
      next;
    put(dir + '/README.md', doc);
    put(
      dir + '/worksheet.md',
      '# ' +
        prefix +
        l.exerciseTitle +
        '\n\n' +
        skill +
        '\n\n' +
        l.transfer +
        '\n\n' +
        l.task +
        '\n\n' +
        l.output +
        '\n\n' +
        table(l.fixture) +
        t('Material para consultar', 'Reference material') +
        ' · [BRI-' +
        id +
        '](README.md)\n\n' +
        (extra ? link(extra) + '\n\n' : '') +
        trial +
        l.steps.map((v, i) => '## ' + (i + 1) + '. ' + v + '\n\n…').join('\n\n') +
        '\n\n' +
        t('Ampliación opcional', 'Optional challenge') +
        ' · ' +
        l.depth +
        '\n\n' +
        head('Fuente, línea y límites', 'Source, line and limits') +
        t(
          'Artículo y sección ·\n\nArchivo AL y línea ·\n\nLo que falta comprobar ·',
          'Article and section ·\n\nAL file and line ·\n\nStill to verify ·',
        ) +
        '\n\n' +
        l.check.map((k) => '- [ ] ' + k).join('\n'),
    );
  }
  data.labs.push(out);
}
put('workshop/data.js', '// Generated by node tools/build.cjs\nwindow.BRI=' + JSON.stringify(data, null, 2));
console.log(check ? 'ES + EN up to date' : 'ES + EN built');
