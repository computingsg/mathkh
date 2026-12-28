// Writes js/content/summary.js, the short list of topics that the home, level and My Stars pages need.
// Usage: node tools/summary.mjs           after adding, moving or renaming a topic, a question id or a topic picture
//        node tools/summary.mjs --check   writes nothing and fails if the list is out of date (tests.mjs runs this)
// The browser reads the list first and fetches a topic's own file
// only when a pupil opens that topic (js/content/load.js), so a phone does not download every level to show one page.
import fs from 'fs';
import { execFileSync } from 'child_process';
import { createHash } from 'crypto';
const CONTENT = new URL('../js/content/', import.meta.url);

/** Every unit file that an index.js brings in, with the address it is imported by: [address, topics, their own pictures]. */
async function unitFiles(index = 'index.js', dir = '') {
  const out = [];
  for (const [, from] of fs.readFileSync(new URL(index, CONTENT), 'utf8').matchAll(/^import .*? from '\.\/([^']+)'/gm)) {
    if (/^[\w-]+\/index\.js/.test(from)) { out.push(...await unitFiles(from.split('?')[0], from.split('/')[0] + '/')); continue; }
    const topics = (await import(new URL(dir + from, CONTENT))).default;
    if (topics) out.push([dir + from, topics, new Map(Object.entries(topics).map(([id, t]) => [id, t.img]))]);
  }
  return out;
}

async function build() {
  const files = await unitFiles(); // before index.js, which gives some topics their picture
  const { TOPICS } = await import(new URL('index.js', CONTENT));
  const units = files.map(([address]) => [address, []]), topics = [];
  for (const [id, t] of Object.entries(TOPICS)) {
    const at = files.findIndex(([, unit]) => unit[id] === t);
    if (at < 0) throw new Error(`${id} is in index.js but in no unit file`);
    units[at][1].push(id);
    const ids = [...(t.types || []).flatMap(ty => ty.practice || []), ...(t.practice || [])].filter(q => q.type !== 'proof').map(q => q.id);
    if (ids.some(x => /\s/.test(x))) throw new Error(`${id} has a question id with a space in it`);
    const img = t.img && (t.img === files[at][2].get(id) ? { src: t.img.src } : t.img);
    topics.push([id, [ids.join(' '), ...(img ? [img] : [])]]);
  }
  const lines = o => o.map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n');
  return `// Written by tools/summary.mjs. Do not edit.
// unit file → the topics in it
export const FILES = {
${lines(units.filter(([, ids]) => ids.length))}
};
// topic → [the ids of the questions that count towards its stars, its picture (all of it if the unit file has none)]
export const SUMMARY = {
${lines(topics)}
};
`;
}

const file = new URL('summary.js', CONTENT), mode = process.argv[2];
// Some drawings give their clip path a random name, so those names are left out.
const text = topic => JSON.stringify(topic, (k, v) => (typeof v === 'function' ? String(v) : v)).replace(/(<clipPath id=\\"|url\(#)[\w-]+/g, '$1');
const hash = topic => createHash('md5').update(text(topic)).digest('hex');
const problem = message => { console.log(message); process.exit(1); };

if (mode === '--loaded') { // what the browser gets: used by --check, in a process of its own so that index.js has not touched the topics
  const { TOPICS, loadTopic } = await import(new URL('load.js', CONTENT));
  const out = {};
  for (const id of Object.keys(TOPICS)) out[id] = hash(await loadTopic(id));
  console.log(JSON.stringify(out));
} else if (mode === '--check') {
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== await build()) problem('js/content/summary.js is out of date: run node tools/summary.mjs');
  const loaded = JSON.parse(execFileSync(process.execPath, [new URL(import.meta.url).pathname, '--loaded'], { encoding: 'utf8' }));
  const { TOPICS } = await import(new URL('index.js', CONTENT));
  const differ = Object.keys(TOPICS).filter(id => loaded[id] !== hash(TOPICS[id]));
  if (differ.length) problem('js/content/load.js gives a different topic from index.js: ' + differ.join(' '));
} else {
  fs.writeFileSync(file, await build());
  console.log('js/content/summary.js written');
}
