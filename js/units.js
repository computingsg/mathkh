// Units a pupil may type after (or, for money, before) a number.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box, or from `unit` on the blank.
// English and Khmer names are both understood in both languages, and so are Khmer digits.
import { khDigits } from './format.js';
import { t } from './i18n.js?v=20261224c';
const sq = w => [w + 'ការ៉េ', w + 'ការេ'];
export const UNITS = {
  $: ['$', 'us$', 'usd', 'dollar', 'dollars', 'ដុល្លារ'], cents: ['¢', 'cent', 'cents', 'សេន'], riel: ['riel', 'riels', 'khr', '៛', 'រៀល'], '%': ['%', 'percent', 'per cent', 'ភាគរយ'],
  mm: ['mm', 'millimetre', 'millimetres', 'មីលីម៉ែត្រ'], cm: ['cm', 'centimetre', 'centimetres', 'សង់ទីម៉ែត្រ'], dm: ['dm', 'ដេស៊ីម៉ែត្រ'], m: ['m', 'metre', 'metres', 'meter', 'meters', 'ម៉ែត្រ'], km: ['km', 'kilometre', 'kilometres', 'គីឡូម៉ែត្រ'],
  'mm²': ['mm²'], 'cm²': ['cm²', ...sq('សង់ទីម៉ែត្រ')], 'dm²': ['dm²', ...sq('ដេស៊ីម៉ែត្រ')], 'm²': ['m²', ...sq('ម៉ែត្រ')], 'km²': ['km²', ...sq('គីឡូម៉ែត្រ')], 'cm³': ['cm³', 'សង់ទីម៉ែត្រគូប'], 'dm³': ['dm³', 'ដេស៊ីម៉ែត្រគូប'], 'm³': ['m³', 'ម៉ែត្រគូប'],
  g: ['g', 'gram', 'grams', 'ក្រាម'], kg: ['kg', 'kilogram', 'kilograms', 'គីឡូក្រាម', 'គីឡូ'],
  ml: ['ml', 'millilitre', 'millilitres', 'មីលីលីត្រ'], l: ['l', 'litre', 'litres', 'លីត្រ'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'វិនាទី'], min: ['min', 'mins', 'minute', 'minutes', 'នាទី'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'ម៉ោង'],
  days: ['day', 'days', 'ថ្ងៃ'], weeks: ['week', 'weeks', 'សប្តាហ៍', 'សប្ដាហ៍'], months: ['month', 'months', 'ខែ'], years: ['year', 'years', 'ឆ្នាំ'],
  'km/h': ['km/h', 'kmh', 'kph'], 'm/s': ['m/s'], 'm/min': ['m/min'], 'cm/s': ['cm/s'], 'km/min': ['km/min'],
  '°': ['°', 'degree', 'degrees', 'ដឺក្រេ'], '°c': ['°c'],
};
const MONEY_BEFORE = /^([-−–]?)\s*(us\$|usd|khr|\$|៛)\s*/;
// Names shown to the pupil. Each one has a Khmer entry in js/i18n.js; units not listed here look the same in both languages.
export const SHOW = { l: 'litres', '°': 'degrees', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years', $: 'dollars', cents: 'cents', riel: 'riel' };
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u === 'ml' ? 'mL' : u === '°c' ? '°C' : u);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
// Khmer is written without spaces between words, so a unit is found by its spelling, longest name first (ម៉ែត្រការ៉េ before ម៉ែត្រ).
const KHMER = [...ALIAS.keys()].filter(n => /[\u1780-\u17B3]/.test(n)).sort((a, b) => b.length - a.length);
const khmerUnit = s => ALIAS.get(KHMER.find(n => s.startsWith(n))) || '';
const tidy = s => s.toLowerCase()
  .replace(/(?:sq\.?|square)\s+([cdkm]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([cdkm]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre)s?/g, (_, w) => ALIAS.get(w) + '²')
  .replace(/(?<![a-z])([cdkm]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "$4.50" -> { num: '4.50', unit: '$' }   "8 tins" -> { num: '8', word: 'tins' }
export function splitUnit(raw) {
  let s = tidy(khDigits(raw).trim()).replace(/(\d)\s*[.។]$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.។]+$/, ''), known = ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word };
  return { num: m[1], unit: known || '', word: known ? '' : word };
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// What is printed around each answer box: { before, after, unit } by blank number.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((t, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, t.index)), after = plain(tpl.slice(t.index + t[0].length, toks[k + 1]?.index ?? tpl.length));
    // Only a word right beside the box can be its unit: after a wide gap comes the next box's label ("g = "), and "five {0}s" is a plural.
    const near = after.split('\n')[0], beside = /^\s{2}/.test(near) ? '' : near.trim();
    const w = /^s(?![\w/])/.test(near) ? null : tidy(beside).match(/^([a-z°¢²³/%]+)/);
    const unit = /\$\s*$/.test(before) ? '$' : /៛\s*$/.test(before) ? 'riel' : (w && ALIAS.get(w[1])) || (/^៛/.test(beside) ? 'riel' : khmerUnit(beside));
    for (const i of t[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (!box) return typed.word ? 'word' : '';
  if (typed.word) {
    const one = s => s.toLowerCase().trim().split(/[^\p{L}\p{M}'-]+/u)[0].replace(/s$/, '');
    const after = (box.after || '').trim();
    if (/^[\u1780-\u17B3]/.test(typed.word)) return after.startsWith(typed.word) ? '' : 'word';
    return one(after) && one(typed.word) === one(after) ? '' : 'word';
  }
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}
