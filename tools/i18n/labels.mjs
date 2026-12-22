// Lists the English words drawn inside diagrams and tables (SVG <text> and HTML in `art`), and checks that
// js/i18n/labels.js has Khmer for each. Usage: node tools/i18n/labels.mjs   (--list prints them all)
import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { TOPICS } = await import(ROOT + '/js/content/index.js');
const { labelKey, needsKhmer, LABELS } = await import(ROOT + '/js/i18n/labels.js');
const seen = new Map();
const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&times;/g, '×').replace(/&amp;/g, '&');
function scan(id, html, all) {
  const h = html.replace(/<title>[\s\S]*?<\/title>/g, '');
  const parts = all ? [h] : h.match(/<svg[\s\S]*?<\/svg>/g) || [];
  for (const p of parts) for (const s of p.split(/<[^>]*>/)) {
    const k = labelKey(decode(s)).key;
    if (needsKhmer(k) && !seen.has(k)) seen.set(k, `${id}: ${decode(s).trim()}`);
  }
}
function walk(id, v, key) {
  if (typeof v === 'function') { if (key === 'art') scan(id, v(), true); return; }
  if (typeof v === 'string') { if (key === 'art' || v.includes('<svg')) scan(id, v, key === 'art'); return; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(id, x, k);
}
for (const [id, t] of Object.entries(TOPICS)) walk(id, t, '');
if (process.argv.includes('--list')) for (const [k, w] of seen) console.log(`${k}\t${w}`);
const holes = s => (s.match(/#/g) || []).length;
let bad = 0;
for (const [k, w] of seen) if (!LABELS[k]) { bad++; console.log(`MISSING  ${k}   (${w})`); }
for (const [k, km] of Object.entries(LABELS)) {
  if (!seen.has(k)) console.log(`note: not used in a page's static drawings: ${k}`);
  if (holes(k) !== holes(km)) { bad++; console.log(`NUMBERS  ${k} → ${km}`); }
}
console.log(`diagram labels: ${seen.size} needed, ${Object.keys(LABELS).length} in the dictionary, ${bad} problems`);
process.exit(bad ? 1 : 0);
