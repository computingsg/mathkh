// Tiny maths markup → HTML.
//   [[f:7/4]]        stacked fraction
//   [[m:2 3/4]]      mixed number
//   [[r:0.1(6)]]     recurring decimal: dots over first and last digit inside ( )
//   **bold**
export function rec(s) {
  // "0.1(6)" -> 0.1 6̇ ; "0.(27)" -> 0.2̇7̇ ; "0.(142857)" -> dots on 1 and 7
  const m = s.match(/^([^()]*)\(([^()]+)\)$/);
  if (!m) return s;
  const [, pre, blk] = m;
  const d = [...blk];
  const inner = d.map((c, i) => (i === 0 || i === d.length - 1) ? `<span class="rd">${c}</span>` : c).join('');
  return `<span class="num-txt">${pre}${inner}</span>`;
}
export function frac(a, b) { return `<span class="frac"><span>${a}</span><span>${b}</span></span>`; }
export function fmt(str) {
  if (str == null) return '';
  return String(str)
    .replace(/\[\[f:([^\/\]]+)\/([^\]]+)\]\]/g, (_, a, b) => frac(a, b))
    .replace(/\[\[m:(\S+) ([^\/\]]+)\/([^\]]+)\]\]/g, (_, w, a, b) => `<span class="mixed">${w}${frac(a, b)}</span>`)
    .replace(/\[\[r:([^\]]+)\]\]/g, (_, s) => rec(s))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
}

// Parse what a child types: "0.625", ".5", "7/4", "1 3/4", "1,200", "$12", "12 cm"
// Khmer digits ០–៩ typed by a child count the same as 0–9.
export const khDigits = x => String(x ?? '').replace(/[\u17E0-\u17E9]/g, d => String(d.charCodeAt(0) - 0x17E0));
// Commas: "1,200" and "12,345.6" use them for thousands; "0,5" and "2,75" use one as the decimal mark, as many
// Cambodian (and French-style) books do. A comma counts as "thousands" only before exact groups of three digits.
export function readCommas(s) {
  return s.replace(/\d[\d,]*(?:\.\d+)?/g, n => {
    if (!n.includes(',')) return n;
    if (/^[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(n)) return n.replace(/,/g, '');
    return /^\d+,\d+$/.test(n) ? n.replace(',', '.') : n; // anything else (1,2,3) stays as typed and is not a number
  });
}
// Units a child may type after a number, in English and Khmer.
const UNITS = ['km\\/h', 'm\\/s', '(?:km|cm|mm|m)[²³23]?', 'kg', 'g', 'ml', 'l', 'hours?', 'hrs?', 'h', 'minutes', 'mins?', 'seconds?', 'secs?', 's', 'days?', 'weeks?', 'months?', 'years?',
  'pages?', 'riels?', 'khr', '៛', 'usd', 'dollars?', 'cents?', '¢', '%', 'percent', '°', 'degrees?',
  '(?:គីឡូម៉ែត្រ|សង់ទីម៉ែត្រ|មីលីម៉ែត្រ|ម៉ែត្រ)(?:ការ៉េ|គូប)?', 'គីឡូក្រាម', 'ក្រាម', 'មីលីលីត្រ', 'លីត្រ', 'ម៉ោង', 'នាទី', 'វិនាទី', 'ថ្ងៃ', 'សប្តាហ៍', 'សប្ដាហ៍', 'ខែ', 'ឆ្នាំ',
  'រៀល', 'ដុល្លារ', 'សេន', 'ភាគរយ', 'ដឺក្រេ', 'ទំព័រ', 'នាក់', 'ក្បាល', 'គ្រាប់'];
const UNIT = new RegExp(`\\s*(?:${UNITS.join('|')})$`);
export function parseNum(raw) {
  if (raw == null) return NaN;
  let s = khDigits(raw).trim().toLowerCase()
    .replace(/^(usd|khr|៛)\s*/, '').replace(/\$/g, '').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(UNIT, '')
    .replace(/[−–]/g, '-').replace(/÷/g, '/').trim();
  s = readCommas(s);
  if (s === '') return NaN;
  let m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) { const w = +m[1], n = +m[2], d = +m[3]; if (!d) return NaN; return w < 0 ? w - n / d : w + n / d; }
  m = s.match(/^(-?\d*\.?\d+)\s*\/\s*(\d*\.?\d+)$/);
  if (m) { const d = +m[2]; if (!d) return NaN; return +m[1] / d; }
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
  return NaN;
}
export function sameNum(a, b) {
  if (!isFinite(a) || !isFinite(b)) return false;
  return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
}
export const norm = s => khDigits(s).trim().toLowerCase().replace(/\s+/g, '').replace(/[×x*]/g, '×');

// ---------- Secondary answer kinds ----------
const clean = s => khDigits(s).trim().replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/≤|＜=|=</g, '<=').replace(/≥|=>/g, '>=').replace(/＜/g, '<').replace(/＞/g, '>').replace(/，/g, ',');

// Several values: "3 or 5", "5, 3", "x = 3 or x = 5". Order does not matter.
export function parseSet(raw) {
  const s = clean(raw).toLowerCase().replace(/\b[a-z]\s*=\s*/g, '');
  if (!s) return null;
  const parts = s.split(/\s*(?:,|;|\bor\b|\band\b|ឬ|និង)\s*/).filter(Boolean);
  const v = parts.map(parseNum);
  return v.some(x => !isFinite(x)) ? null : v.sort((a, b) => a - b);
}
export function sameSet(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  const x = [...a].sort((p, q) => p - q), y = [...b].sort((p, q) => p - q);
  return x.every((v, i) => sameNum(v, y[i]));
}

// Ordered pair / coordinates: "(2, -1)", "2,-1", "x=2, y=-1".
export function parsePair(raw) {
  const s = clean(raw).toLowerCase().replace(/[()（）\[\]]/g, '').replace(/\b[a-z]\s*=\s*/g, '');
  const parts = s.split(/\s*[,;]\s*|\s+and\s+|\s*និង\s*|\s+/).filter(Boolean);
  if (parts.length !== 2) return null;
  const v = parts.map(parseNum);
  return v.every(isFinite) ? v : null;
}

// Inequality or range in one letter: "m<2", "2>m", "-1<=x<3", "x >= -3/2".
// Returns { v, lo, loIn, hi, hiIn } with ±Infinity for open ends.
export function parseIneq(raw) {
  const s = clean(raw).replace(/\s+/g, '');
  const toks = s.split(/(<=|>=|<|>)/).filter(x => x !== '');
  if (toks.length !== 3 && toks.length !== 5) return null;
  const vi = toks.findIndex((t, i) => i % 2 === 0 && /^[a-zA-Z]$/.test(t));
  if (vi < 0) return null;
  const r = { v: toks[vi].toLowerCase(), lo: -Infinity, loIn: false, hi: Infinity, hiIn: false };
  for (let i = 1; i < toks.length; i += 2) {
    let [L, op, R] = [toks[i - 1], toks[i], toks[i + 1]];
    if (i + 1 === vi) { [L, R] = [R, L]; op = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[op]; } // number op var -> var op' number
    else if (i - 1 !== vi) return null;
    const n = parseNum(R); if (!isFinite(n)) return null;
    if (op[0] === '<') { r.hi = n; r.hiIn = op === '<='; } else { r.lo = n; r.loIn = op === '>='; }
  }
  if (toks.length === 5 && vi !== 2) return null;
  return r;
}
export function sameIneq(a, b) {
  if (!a || !b || a.v !== b.v) return false;
  const eq = (x, y) => (x === y) || sameNum(x, y);
  return eq(a.lo, b.lo) && eq(a.hi, b.hi) && (a.lo === -Infinity || a.loIn === b.loIn) && (a.hi === Infinity || a.hiIn === b.hiIn);
}
export function showIneq(r) {
  const n = x => String(x).replace('-', '−');
  if (r.lo > -Infinity && r.hi < Infinity) return `${n(r.lo)} ${r.loIn ? '≤' : '&lt;'} ${r.v} ${r.hiIn ? '≤' : '&lt;'} ${n(r.hi)}`;
  if (r.lo > -Infinity) return `${r.v} ${r.loIn ? '≥' : '&gt;'} ${n(r.lo)}`;
  return `${r.v} ${r.hiIn ? '≤' : '&lt;'} ${n(r.hi)}`;
}

// Algebraic expression → function of its letters, or null. Supports + − × ÷ ^ ( ), implicit
// multiplication (3x, 2(x+1), ab), decimals and fractions like 1/2.
export function parseExpr(raw) {
  const s = clean(raw).replace(/²/g, '^2').replace(/³/g, '^3').replace(/sqrt/gi, '√').replace(/cbrt/gi, '∛').replace(/π|pi/gi, 'π');
  const toks = s.match(/\d*\.?\d+|[a-zA-Zπ√∛]|[-+*/^()]|\S/g) || [];
  if (!toks.length || toks.some(t => !/^(\d*\.?\d+|[a-zA-Zπ√∛]|[-+*/^()])$/.test(t))) return null;
  let i = 0;
  const peek = () => toks[i], take = () => toks[i++];
  const vars = new Set();
  function expr() { let n = term(); while (peek() === '+' || peek() === '-') { const o = take(), r = term(), l = n; n = o === '+' ? e => l(e) + r(e) : e => l(e) - r(e); } return n; }
  function term() {
    let n = unary();
    for (;;) {
      const t = peek();
      if (t === '*' || t === '/') { take(); const r = unary(), l = n; n = t === '*' ? e => l(e) * r(e) : e => l(e) / r(e); }
      else if (t !== undefined && (/^[\d.a-zA-Zπ√∛]/.test(t) || t === '(')) { const r = power(), l = n; n = e => l(e) * r(e); }
      else return n;
    }
  }
  function unary() { if (peek() === '-') { take(); const u = unary(); return e => -u(e); } if (peek() === '+') { take(); return unary(); } return power(); }
  function power() { const b = primary(); if (peek() === '^') { take(); const x = unary(); return e => Math.pow(b(e), x(e)); } return b; }
  function primary() {
    const t = take();
    if (t === undefined) throw 0;
    if (t === '(') { const n = expr(); if (take() !== ')') throw 0; return n; }
    if (/^\d*\.?\d+$/.test(t)) { const v = parseFloat(t); return () => v; }
    if (t === 'π') return () => Math.PI;
    if (t === '√' || t === '∛') { const u = power(); return t === '√' ? e => Math.sqrt(u(e)) : e => Math.cbrt(u(e)); }
    if (/^[a-zA-Z]$/.test(t)) { const k = t.toLowerCase(); vars.add(k); return e => e[k]; }
    throw 0;
  }
  try { const f = expr(); if (i !== toks.length) return null; f.vars = vars; return f; } catch { return null; }
}
export function sameExpr(a, b) {
  const f = typeof a === 'function' ? a : parseExpr(a), g = typeof b === 'function' ? b : parseExpr(b);
  if (!f || !g) return false;
  const names = [...new Set([...f.vars, ...g.vars])];
  for (let k = 0; k < 6; k++) {
    const env = {}; names.forEach((v, j) => { env[v] = 0.37 + 1.13 * k + 0.71 * j + (k % 2 ? -3.1 : 0); });
    const x = f(env), y = g(env);
    if (!isFinite(x) || !isFinite(y) || Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(x), Math.abs(y))) return false;
  }
  return true;
}
