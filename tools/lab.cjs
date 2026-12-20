const fs = require('node:fs'),
  path = require('node:path');
process.chdir(path.join(__dirname, '..'));
const [lang, code, mode = 'prompt'] = process.argv.slice(2);
const ids = ['01', '02', '03', '04-A', '04-B'];
const name = ['01-knowledge', '02-planning', '03-review', '04-feature', '04-feature'][ids.indexOf(code)];
if (!['es', 'en'].includes(lang) || !name || !['prompt', 'worksheet', 'demo'].includes(mode)) {
  console.error('node tools/lab.cjs es|en 01|02|03|04-A|04-B [prompt|demo|worksheet]');
  process.exit(2);
}
const dir = 'labs/' + lang + '/' + name + '/';
const read = (f) => fs.readFileSync(f, 'utf8').trim();
if (mode === 'worksheet') {
  fs.mkdirSync('answers', { recursive: true });
  const out = 'answers/BRI-' + code + '-' + lang + '.md';
  if (!fs.existsSync(out)) {
    const worksheet = read(dir + 'worksheet.md')
      .replace('](README.md)', '](../' + dir + 'README.md)')
      .replaceAll('](../../../app/', '](../app/');
    fs.writeFileSync(out, worksheet + '\n', { flag: 'wx' });
  }
  console.log(out);
} else if (mode === 'demo') {
  if (code === '02') console.log(read(dir + 'plan.md') + '\n');
  console.log(read(dir + 'ticket.md'));
  if (code === '03') console.log(read('labs/BRI-03.diff'));
  if (code.startsWith('04'))
    console.log(require('../workshop/content.cjs').labs[3][lang].variants[code === '04-A' ? 0 : 1]);
} else console.log(read(dir + 'prompt' + code.slice(2) + '.txt'));
