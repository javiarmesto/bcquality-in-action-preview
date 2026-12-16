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
