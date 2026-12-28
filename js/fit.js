// Translated labels are often longer than the English ones they replace. After anything is drawn, any
// diagram label that runs past the edge of its picture is made a little smaller, then moved inside.
const MIN = 0.78, PAD = 3;

function fitSvg(svg) {
  const box = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  if (!box.width || !vb || !vb.width) return; // hidden for now: seen again when it opens
  const k = vb.width / box.width;             // picture units per screen pixel
  for (const t of svg.querySelectorAll('text')) {
    if (t.dataset.fit) continue;
    t.dataset.fit = '1';
    let r = t.getBoundingClientRect();
    const left = box.left - 1, right = box.right + 1;
    if (!r.width || (r.left >= left && r.right <= right)) continue;
    const anchor = getComputedStyle(t).textAnchor;
    const mid = (r.left + r.right) / 2;
    const room = anchor === 'middle' ? 2 * Math.min(mid - box.left, box.right - mid)
      : anchor === 'end' ? r.right - box.left : box.right - r.left;
    const scale = Math.max(MIN, Math.min(1, (room - 2 * PAD / k) / r.width));
    t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * scale + 'px';
    r = t.getBoundingClientRect();
    const over = r.right > right ? box.right - r.right - PAD / k : r.left < left ? box.left - r.left + PAD / k : 0;
    if (over) t.setAttribute('transform', `translate(${(over * k).toFixed(1)} 0) ${t.getAttribute('transform') || ''}`.trim());
  }
}

export function fitLabels(root) {
  let due = false;
  const run = () => { due = false; root.querySelectorAll('svg').forEach(fitSvg); };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(run); } };
  new MutationObserver(ask).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] });
  root.addEventListener('toggle', ask, true);
  document.fonts?.ready.then(ask);
}
