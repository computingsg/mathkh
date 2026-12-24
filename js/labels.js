// Khmer labels inside the drawings and tables. The art functions draw their labels in English; when the site is in
// Khmer, app.js calls startLabels() and each label is replaced as it appears, using js/i18n/labels.js.
// A label that comes out wider than the English one is made a little smaller, so that it still fits its place.
import { LABELS, labelKey } from './i18n/labels.js?v=20261224c';

const FONT = "'Kantumruy Pro','Noto Sans Khmer','Nunito',sans-serif";
const PLACES = '.art,.art-inline,.q-art,svg';
const SKIP = 'script,style,title,desc,textarea,button';
const SMALLEST = 0.72; // never shrink a label below this share of its size
const toLatin = s => s.replace(/[\u17E0-\u17E9]/g, d => d.charCodeAt(0) - 0x17E0);
const width = el => { try { return el.getComputedTextLength(); } catch { return 0; } };

function khmerFor(text) {
  if (!/[A-Za-z]{2}/.test(text)) return null;
  const { key, nums } = labelKey(toLatin(text));
  // A label that stays as it is must not be written back: with Khmer digits on, digits.js would change it again, for ever.
  if (!Object.hasOwn(LABELS, key) || LABELS[key] === key) return null;
  let i = 0;
  const [, before, after] = text.match(/^(\s*)[\s\S]*?(\s*)$/);
  return before + LABELS[key].replace(/#/g, () => nums[i++]) + after;
}

function translate(node) {
  const p = node.parentElement;
  if (!p || !p.closest(PLACES) || p.closest(SKIP)) return;
  const km = khmerFor(node.nodeValue);
  if (km === null || km === node.nodeValue) return;
  const label = p.closest('svg text');
  const was = label ? width(label) : 0;
  node.nodeValue = km;
  if (!label) return;
  p.style.fontFamily = FONT;
  const now = width(label);
  if (was && now > was * 1.1) {
    const scale = Math.max(SMALLEST, (was * 1.1) / now);
    p.style.fontSize = `${(parseFloat(getComputedStyle(p).fontSize) * scale).toFixed(1)}px`;
  }
}

function sweep(root) {
  if (root.nodeType === Node.TEXT_NODE) { translate(root); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) translate(w.currentNode);
}

export function startLabels() {
  sweep(document.body);
  new MutationObserver(list => {
    for (const m of list) { if (m.type === 'characterData') translate(m.target); else m.addedNodes.forEach(sweep); }
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
}
