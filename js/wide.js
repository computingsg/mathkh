// Drawings and tables that are too wide for the screen. Each one gets a box of its own that scrolls sideways, with a
// fade at the edge and a line that says so. A drawing whose words would be tiny is enlarged first, then scrolls. A table
// first tries smaller gaps between its words (class snug), and scrolls only if that is not enough. A drawing in a row
// of small things (a side to compare) has no box to scroll in: it is only enlarged.
const SMALL = 8.5, GOOD = 10, MOST = 3; // px on the screen; at most 3 times the width it had
const SKIP = '[aria-hidden="true"], .explorer, .opt, a, button, .who';
const ROW = '.cmp-side';
const done = new WeakMap(); // drawing or table → the width it was checked at
const was = new WeakMap(); // enlarged drawing → the max-width it came with

const room = el => { const s = getComputedStyle(el); return el.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); };
const smallest = svg => {
  let px = Infinity;
  for (const x of svg.querySelectorAll('text')) {
    const m = x.textContent.trim() && x.getScreenCTM();
    if (m) px = Math.min(px, parseFloat(getComputedStyle(x).fontSize) * Math.hypot(m.b, m.d));
  }
  return px;
};
const edges = box => {
  const s = box.firstElementChild, over = s.scrollWidth - s.clientWidth;
  box.classList.toggle('can-slide', over > 2);
  box.classList.toggle('rest-hidden', over > 2 && s.scrollLeft < over - 2);
  if (over > 2) s.tabIndex = 0; else s.removeAttribute('tabindex');
};

export function mountWide(main, t = s => s) {
  const wrap = el => {
    const box = document.createElement('div'), s = document.createElement('div'), hint = document.createElement('p');
    box.className = 'sideways'; s.className = 'sideways-in'; hint.className = 'sideways-hint';
    s.setAttribute('role', 'group');
    s.setAttribute('aria-label', t('Slide sideways to see the rest'));
    hint.setAttribute('aria-hidden', 'true');
    hint.textContent = '↔ ' + t('Slide sideways to see the rest');
    el.before(box); s.append(el); box.append(s, hint);
    s.addEventListener('scroll', () => edges(box), { passive: true });
  };
  const sweep = () => {
    const jobs = [];
    for (const el of main.querySelectorAll('svg, table')) {
      const svg = el.localName === 'svg', boxed = el.parentElement.className === 'sideways-in';
      if (el.parentElement.closest('svg') || (svg ? el.closest(SKIP) || !el.querySelector('text') : el.parentElement.closest('table, .explorer'))) continue;
      const w = el.getBoundingClientRect().width, space = room(boxed ? el.closest('.sideways').parentElement : el.parentElement);
      if (!w || done.get(el) === space) continue;
      if (was.has(el)) { el.style.width = ''; el.style.maxWidth = was.get(el); }
      jobs.push([el, svg, boxed, space]);
    }
    const plans = jobs.map(([el, svg, boxed, space]) => {
      if (!svg) {
        const over = () => Math.max(el.getBoundingClientRect().width, el.scrollWidth) > space + 2;
        el.classList.remove('snug');
        if (over()) el.classList.add('snug');
        return [el, boxed, space, over(), 0];
      }
      const w = el.getBoundingClientRect().width, px = smallest(el);
      return [el, boxed, space, px < SMALL, Math.round(w * Math.min(GOOD / px, MOST))];
    });
    for (const [el, boxed, space, wide, width] of plans) {
      done.set(el, space);
      if (wide && !boxed && !el.closest(ROW)) wrap(el);
      if (width && wide) { if (!was.has(el)) was.set(el, el.style.maxWidth); el.style.maxWidth = 'none'; el.style.width = width + 'px'; }
      const box = el.closest('.sideways');
      if (box) edges(box);
    }
  };
  let due = 0;
  const soon = () => { if (!due) due = requestAnimationFrame(() => { due = 0; sweep(); }); };
  new MutationObserver(soon).observe(main, { childList: true, subtree: true });
  new ResizeObserver(soon).observe(main);
  main.addEventListener('toggle', soon, true); // a note that opens
  main.addEventListener('click', soon);
  document.fonts?.ready.then(soon);
}
