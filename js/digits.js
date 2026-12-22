// Digits: 0–9 (default) or Khmer ០–៩. The choice works in both languages and is kept in localStorage ('kmt-digits').
// The content is always written with 0–9. When Khmer digits are on, every piece of text on the page, including the
// labels inside SVG drawings, is changed as it is shown. Pupils can type either kind of digit at any time (format.js).
const KEY = 'kmt-digits';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
let on = false;
if (browser) { try { on = localStorage.getItem(KEY) === 'km'; } catch { /* private mode */ } }

export const toKhmer = s => s.replace(/[0-9]/g, d => String.fromCharCode(0x17E0 + +d));
export const khmerDigitsOn = () => on;
// For text a script writes into an answer box, which the observer cannot see.
export const showDigits = s => (on ? toKhmer(String(s)) : String(s));

const original = new WeakMap(); // text node → { was, now }, so switching back restores text that has Khmer digits of its own
const SKIP = 'script,style,code,textarea,[data-keep-digits]';
function swap(node) {
  const p = node.parentElement;
  if (!p || p.closest(SKIP)) return;
  const v = node.nodeValue;
  if (on) {
    const now = toKhmer(v);
    if (now !== v) { original.set(node, { was: v, now }); node.nodeValue = now; }
  } else {
    const o = original.get(node);
    if (o && o.now === v) node.nodeValue = o.was;
  }
}
function sweep(root) {
  if (root.nodeType === Node.TEXT_NODE) { swap(root); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) swap(w.currentNode);
}
let watcher = null;
function apply() {
  document.documentElement.classList.toggle('kh-digits', on);
  if (watcher) watcher.disconnect();
  sweep(document.body);
  if (!on) return;
  watcher ||= new MutationObserver(list => {
    for (const m of list) { if (m.type === 'characterData') swap(m.target); else m.addedNodes.forEach(sweep); }
  });
  watcher.observe(document.body, { subtree: true, childList: true, characterData: true });
}
export function setKhmerDigits(v) {
  on = !!v;
  try { localStorage.setItem(KEY, on ? 'km' : 'en'); } catch { /* private mode: lasts until the page is reloaded */ }
  apply();
}
if (browser && on) apply();
