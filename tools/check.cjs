const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
process.chdir(path.join(__dirname, '..'));
const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r/g, '');
const run = (file, ...args) => execFileSync(process.execPath, [file, ...args], { encoding: 'utf8' }).trim();
const app = JSON.parse(read('app/app.json'));
assert.equal(app.application, '29.0.0.0');
assert.equal(app.version, '1.0.0.1');
const al = fs.readdirSync('app/src', { recursive: true }).filter((x) => x.endsWith('.al'));
assert.equal(al.length, 25);
const source = read('app/src/DataModel/BRISalesSetupExt.TableExt.al');
if (source.includes('BRI Export API Key'))
  throw Error('Training branch detected. Return to main before running checks or building.');
const patch = read('labs/BRI-03.diff');
assert.equal(patch.split('\n').filter((x) => x.startsWith('+') && !x.startsWith('+++')).length, 5);
assert(patch.includes('field(50901; "BRI Export API Key"; Text[250])'));
assert(patch.includes('b/app/src/DataModel/BRISalesSetupExt.TableExt.al'));
assert(read('app/src/DataModel/BRIIncidentCue.Table.al').includes('Status = const(New)'));
assert(read('app/src/Pages/BRIIncidentCard.Page.al').includes('SubPageLink = "Incident No." = field("No.")'));
assert(read('app/src/Logic/BRIIncidentManagement.Codeunit.al').includes('procedure AssignIncident('));
console.log(run('tools/build.cjs', '--check'));
const { labs } = require('../workshop/content.cjs'),
  cues = require('../workshop/cues.cjs');
assert.equal(labs.length, 4);
// Check the workshop predictions against the stated fixtures, independently
// of the UI. These are models for discussion, not Business Central tests.
const management = read('app/src/Logic/BRIIncidentManagement.Codeunit.al');
const card = read('app/src/Pages/BRIIncidentCard.Page.al');
const cue = read('app/src/DataModel/BRIIncidentCue.Table.al');
assert.match(cue, /"Unassigned Incidents"[^]*?"Assigned To" = const\(''\),\s+Status = const\(New\)/);
assert.match(cue, /Status = filter\(<> Closed & <> Cancelled\)/);
assert.match(
  management,
  /SetRange\("Incident No\.", IncidentNo\);\s+if BRIComment.FindLast\(\) then\s+exit\(BRIComment."Line No." \+ 10000\)/,
);
assert.match(
  management,
  /procedure ResolveIncident[^]*?UpdateStatus\(Incident, [^\n]*::Resolved\);[^]*?::Resolution, ResolutionSummary\)/,
);
assert.match(management, /procedure UpdateStatus[^]*?::"Status Change"/);
assert.match(
  card,
  /action\(ChangeStatus\)[^]*?::Resolved;[^]*?BRIIncidentMgt.UpdateStatus\(Rec, NewStatus\)/,
);
assert.match(card, /action\(Resolve\)[^]*?BRIIncidentMgt.ResolveIncident/);
for (const lab of labs) {
  const keys = [];
  for (const lang of ['es', 'en']) {
    const lesson = lab[lang];
    const titles = [lesson.title, lesson.demoTitle, lesson.exerciseTitle, lesson.solutionTitle];
    assert.equal(new Set(titles).size, 4, lab.id + ' · distinct titles for direct links');
    assert(titles.every((t) => t && t.length >= 20));
    assert(lesson.goal.includes(lab.skill) && lesson.transfer && lesson.recap);
    const folder = 'labs/' + lang + '/' + lab.slug + '/';
    for (const [file, title] of [
      ['README.md', lesson.title],
      ['worksheet.md', lesson.exerciseTitle],
      ['solution.md', lesson.solutionTitle],
    ]) {
      assert(read(folder + file).includes('# BRI-' + lab.id + ' · ' + title));
    }
    const {
      practice: { title, labels, rows },
      protocol,
      follow,
    } = lab[lang];
    assert(title && protocol && follow && labels.length >= 3);
    assert.equal(new Set(labels).size, labels.length);
    for (const [scenario, correct, why] of rows)
      assert(scenario && Number.isInteger(correct) && labels[correct] && why.length > 35);
    keys.push(rows.map((row) => row[1]));
  }
  assert.deepEqual(...keys);
}
for (const lang of ['en', 'es']) {
  const [knowledge, planning, review, design] = labs.map((l) => l[lang]);
  const answers = (l) => l.practice.rows.map(([, j]) => l.practice.labels[j]);
  const ids = (fn) =>
    knowledge.fixture
      .slice(1)
      .filter(([, state, code]) => fn(state, code === knowledge.fixture[1][2]))
      .map(([id]) => id)
      .join(', ');
  assert.deepEqual(answers(knowledge), [
    ids((state, free) => free && state === 'New'),
    ids((state) => state === 'New'),
    ids((state, free) => free && !['Closed', 'Cancelled'].includes(state)),
  ]);
  const expected = ids(
    (state, free) => free && ['New', 'Pending Internal', 'Pending Customer', 'In Progress'].includes(state),
  );
  assert.equal(expected, 'U1, U2');
  assert.notEqual(expected, answers(knowledge)[1]);
  assert.equal(expected.split(',').length, answers(knowledge)[1].split(',').length);
  assert.deepEqual(
    planning.fixture.slice(1).map((r) => r.slice(0, 2)),
    [
      ['I1', '10000'],
      ['I2', '10000'],
    ],
  );
  assert.deepEqual(
    planning.practice.rows.map((r) => r[1]),
    [2, 1, 0],
  );
  assert.deepEqual(
    review.practice.rows.map(([prompt]) => prompt.match(/CompanyAndUser|Company|Module/)[0]),
    ['CompanyAndUser', 'Module', 'Company'],
  );
  assert.deepEqual(
    review.practice.rows.map((r) => r[1]),
    [2, 1, 0],
  );
  assert.deepEqual(
    design.practice.rows.map((r) => r[1]),
    [1, 1, 0, 2],
  );
  assert(!run('tools/lab.cjs', lang, '01').includes('app/'));
  assert(run('tools/lab.cjs', lang, '02').includes('development-plan'));
  assert(run('tools/lab.cjs', lang, '03').includes('pr-diff'));
  for (const branch of ['04-A', '04-B'])
    assert(run('tools/lab.cjs', lang, branch).includes('feature-request'));
}
console.log('OK · Barista source anchors and bilingual practice cases');
for (const f of [
  'workshop/workshop.js',
  'workshop/data.js',
  'workshop/session.js',
  'workshop/deck.js',
  'workshop/arcade.js',
])
  execFileSync(process.execPath, ['--check', f]);
for (const f of ['Barista.code-workspace', '.vscode/tasks.json']) JSON.parse(read(f));
for (let k = 0; k < 5; k++) assert(fs.statSync('workshop/art/' + k + '.webp').size > 1000);
for (const [id, rows] of Object.entries(cues)) {
  const fd = fs.openSync('recordings/BRI-' + id + '.mp4', 'r'),
    buf = Buffer.alloc(12);
  fs.readSync(fd, buf);
  fs.closeSync(fd);
  assert.equal(buf.toString('ascii', 4, 8), 'ftyp');
  const markers = require('../workshop/moments.cjs')[id];
  assert(
    markers.length >= 2 &&
      markers.every(([sec, es, en], index) => sec > 0 && es && en && (!index || markers[index - 1][0] < sec)),
  );
  assert(rows[0][0] === 0 && rows.every(([s, a, b], idx) => a && b && (!idx || s > rows[idx - 1][0])));
  for (const lang of ['en', 'es']) {
    const l = labs[Number(id.slice(0, 2)) - 1],
      obj = l[lang];
    const text = run('tools/lab.cjs', lang, id);
    assert(text.startsWith('/bcquality:' + l.skill));
    for (const match of text.matchAll(/^- (app\/.*|labs\/.*)$/gm))
      assert(fs.existsSync(match[1].trim()), match[1]);
    assert(run('tools/lab.cjs', lang, id, 'demo').includes('BRI-' + l.id));
    assert.equal(obj.check.length, 3);
    for (const key of ['focus', 'basis', 'depth', 'depthAnswer', 'transfer', 'observe'])
      assert(obj[key]?.length > 40, id + ' ' + lang + ' ' + key);
    assert([0, 1].includes(obj.checkpoint[3]) && obj.checkpoint[0] !== obj.quiz[0]);
    for (const m of [obj.matrix, obj.fixture].filter(Boolean))
      assert(m.every((row) => row.length === m[0].length));
    assert(obj.matrix.length >= 4);
    assert([0, 1].includes(obj.quiz[3]));
    assert(read('recordings/BRI-' + id + '.' + lang + '.vtt').includes('WEBVTT'));
  }
}
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => {
    if (
      ['.git', '.impeccable', '.preview', 'node_modules', '.local', 'answers', '.alpackages'].includes(f.name)
    )
      return [];
    const n = path.join(d, f.name);
    return f.isDirectory() ? walk(n) : [n];
  });
let links = 0;
for (const f of walk('.').filter((f) => f.endsWith('.md'))) {
  for (const m of read(f).matchAll(/\]\(([^)]+)\)/g)) {
    if (m[1].startsWith('https:')) continue;
    const to = path.resolve(path.dirname(f), m[1].split('#')[0]);
    assert(fs.existsSync(to), f + ' → ' + m[1]);
    links++;
  }
}
console.log('OK · ' + links + ' local links · 25 AL files · 4 labs × 2 languages · 5 videos · 10 prompts');
