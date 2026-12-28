// How numbers are typed in answer boxes. The rules are the same on every ComputingSG country site:
//   a whole number is digits only (20000), and a decimal has a point or a comma (0.5 or 0,5).
// A comma, point or space that groups the digits of a big number (20,000 / 20.000 / 20 000) is not accepted.
const G = '[1-9]\\d{0,2}', SP = '[ \\u00a0\\u202f]', NOT_AFTER = '(?<![\\d.,])', END = '(?!\\d|[.,]\\d)';
const re = s => new RegExp(NOT_AFTER + '(?:' + s + ')');
const SPACED = `${G}(?:${SP}\\d{3})+(?!\\d|\\s*\\/)`; // "1 125/200" is a mixed number
const DOTTED = `${G}(?:(?:\\.\\d{3}){2,}|\\.000)${END}`;
const SURE = re([SPACED, DOTTED, `${G}(?:(?:,\\d{3}){2,}|,000)${END}`, `${G}(?:,\\d{3})+\\.\\d`, `${G}(?:\\.\\d{3})+,\\d`].join('|'));
const SURE_LIST = re(`${SPACED}|${DOTTED}`), SURE_PAIR = re(DOTTED); // here a comma stands between two answers
const MAYBE = re(`${G}[.,]\\d{3}${END}`), MAYBE_PAIR = re(`${G}\\.\\d{3}${END}`);

// Is a big number typed with marks between its digits? "1,125" alone can also be the decimal 1.125,
// so it only counts as grouped when the answer is 1000 or more.
export function grouped(raw, b = {}) {
  const s = String(raw ?? ''), big = [].concat(b.answer).some(a => Math.abs(Number(a)) >= 1000);
  if (b.kind === 'text') return false;
  if (b.kind === 'pair') return SURE_PAIR.test(s) || (big && MAYBE_PAIR.test(s));
  return (b.kind === 'set' ? SURE_LIST : SURE).test(s) || (big && MAYBE.test(s));
}
// "1,200/3" → "1200/3"
export const ungroup = raw => String(raw ?? '').replace(new RegExp(MAYBE, 'g'), m => m.replace(/[.,]/, ''));
// "0,5" → "0.5". In a set or a pair the comma stands between two answers, so it is left alone.
export function pointDecimal(raw, b = {}) {
  return ['set', 'pair', 'text'].includes(b.kind) ? raw : String(raw ?? '').replace(/(?<![\d.,])(\d*),(\d+)(?![\d.,])/g, '$1.$2');
}

// The note for learners above the first questions of a topic that have a box to type in. t translates.
const KEY = 'typing-note:' + (typeof location === 'undefined' ? '' : location.pathname.split('/')[1]);
const eg = (...a) => a.map(x => `<code>${x}</code>`).join(' ');
export function mountNumberNote(main, t = s => s) {
  const list = [...main.querySelectorAll('.qlist')].find(l => l.querySelector('input.blank'));
  if (!list) return;
  const note = document.createElement('details');
  note.className = 'num-note card';
  note.innerHTML = `<summary>${t('How to type numbers')}</summary>
    <p>${t('Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.')}</p>
    <table><thead><tr><td></td><th scope="col" class="yes">✓ ${t('Accepted')}</th><th scope="col" class="no">✗ ${t('Not accepted')}</th></tr></thead><tbody>
      <tr><th scope="row">${t('Whole number')}</th><td>${eg('20000')}</td><td>${eg('20,000', '20.000', '20 000')}</td></tr>
      <tr><th scope="row">${t('Decimal')}</th><td>${eg('0.5', '0,5', '1250.5')}</td><td>${eg('1,250.5', '1.250,5')}</td></tr>
      <tr><th scope="row">${t('Fraction')}</th><td>${eg('3/4', '1 3/4')}</td><td>${eg('6/8', '1 6/8')}</td></tr></tbody></table>
    <p>${t('In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.')} ${t('A fraction must be in its simplest form.')}</p>`;
  // open until the learner closes it, then closed on every topic
  try { note.open = localStorage.getItem(KEY) !== 'closed'; } catch { note.open = true; }
  note.addEventListener('toggle', () => { try { localStorage.setItem(KEY, note.open ? 'open' : 'closed'); } catch { /* private window */ } });
  list.before(note);
}
