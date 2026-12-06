import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS } from './content/index.js';
import { fmt } from './format.js';
import { renderQuestion } from './engine.js';
import { topicScore, resetTopic, resetAll } from './store.js';
import { t as tr, isKm, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js';
import * as A from './art.js';

const main = document.getElementById('main');
const SITE = 'KH Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Grade (ថ្នាក់ទី).
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Khmer titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('KH Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isKm ? 'ភាសា / Language' : 'Language / ភាសា');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['km', 'ខ្មែរ', 'ភាសាខ្មែរ (Khmer)', 'km']].map(([code, short, name, lang]) => {
    const on = (code === 'km') === isKm;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Cambodian pupils from Grade 1 to Grade 6, built on the MoEYS mathematics curriculum. Questions and stories are set in Cambodia. Scene illustrations are AI-generated; Kiri and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://github.com/computingsg/mathsg" rel="noopener">SG Maths Thinkers</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a year')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All years')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !isTranslated(arg)) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      await translateTopic(arg, TOPICS[arg], m ? m.level : (arg.match(/^(p[1-6])/) || [, 'p4'])[1]);
      main.removeAttribute('aria-busy');
      if (no !== routeNo) return; // the reader has moved on
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Khmer).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|Kisah Matematik|Matematik dalam Kehidupan|Kaedah|Penyiasatan): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// The all-levels index: pick any level and any topic to start from.
function renderIndex() {
  document.title = tr('KH Maths Thinkers · Grade 1 to Grade 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="hero hero-index">
    <div>
      <h1>${tr('Choose where to ')}<span>${tr('start.')}</span></h1>
      <p>${tr('Maths-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around Cambodia and built on the MoEYS curriculum. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.')}</p>
      <form class="picker" id="picker">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn coral" type="submit">${tr('Start here →')}</button>
      </form>
      ${btnAdults()}
    </div>
    <div class="hero-art">${artLabel(A.heroScene())}</div>
  </section>
  <div class="level-grid">${ready.map(({ L, topics }) => {
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<details class="level-card" data-level="${L.key}">
      <summary><span class="lc-name">${L.label}</span><span class="lc-meta">${tr('{0} pages', topics.length)} · ${stars}/${topics.length * 3} ★</span><a class="btn small" href="${L.home}">${tr('Open')}</a></summary>
      ${L.units.map(u => `<section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon] ? A.UNIT_ICONS[u.icon]() : ''}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol></section>`).join('')}
    </details>`; }).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Level home heroes. img: an AI scene (P1 and P2 scenes showed the old lion mascot, so they use the SVG scene instead).
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Kiri!'], p: 'Grade 1 is here! Kiri the elephant calf brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Cambodia.' },
  p2: { h: ["Let's think with ", 'Kiri!'], p: 'Grade 2 is here! Kiri the elephant calf brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Cambodia.' },
  p3: { h: ['Puzzle time with ', 'Kiri!'], p: 'Grade 3 is here! Kiri the elephant calf brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Cambodia.',
    img: { src: 'img/p3/hero.webp', h: 676, alt: 'Four pupils in school uniform playing hopscotch on a grid of coloured shapes in a park beside some buildings' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Kiri the elephant calf and friends for Grade 4 puzzles set around Cambodia: the market stall, the tuk-tuk ride, the Water Festival boat races and more.',
    img: { src: 'img/p4/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea solving maths puzzles together at a picnic table under a tree' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Grade 5 is here! Kiri the elephant calf is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Cambodia.',
    img: { src: 'img/p5/hero.webp', h: 676, alt: 'Four pupils in school uniform solving number puzzles at a round stone table' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Grade 6 is here! Kiri the elephant calf brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Cambodia.',
    img: { src: 'img/p6/hero.webp', h: 676, alt: 'Four pupils in school uniform solving shape puzzles at a round table in a sunny rooftop garden' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const kiri = `<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Kiri the elephant calf'))}</div>`;
  const art = H.img
    ? `<div class="hero-art hero-photo"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">${kiri}</div>`
    : `<div class="hero-art">${artLabel(A.heroScene())}</div>`;
  const hero = `
  <section class="hero hero-${L.key}">
    <div>
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
      ${btnAdults('margin-left:6px')}
    </div>
    ${art}
  </section>`;
  main.innerHTML = `${levelSwitch()}${hero}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color}">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all years')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="background:linear-gradient(135deg, ${u.color}, ${shade(u.color)})">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico" style="background:var(--sun-l)">🔍</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico" style="background:var(--grape-l)">💡</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#0f9d94', '#ff6b5b', '#7b61ff', '#f2a516'][j % 4]; return `<div class="key" style="border-color:${c};background:${c}10"><h4 style="color:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--leaf-l)">✏️</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions done', sc.done, sc.total)}</b><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Get it right on your first try to earn the most stars. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  update();
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.max(0, Math.round(c * 0.72)).toString(16).padStart(2, '0');
  return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255);
}

function renderProgress() {
  document.title = tr('My Stars · KH Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}</td><td style="color:var(--sun);font-size:22px">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Kiri the elephant calf'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Done')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Khmer versions) ----------
const SEAPLM_LINK = 'https://www.unicef.org/cambodia/press-releases/cambodias-primary-schools-show-strong-improvements-learning-outcomes-inequality';
const ALIGN_DOC = 'https://github.com/computingsg/mathkh/blob/main/docs/MOEYS-ALIGNMENT.md';
const ORIGINAL = 'https://github.com/computingsg/mathsg';
const MY = 'https://github.com/computingsg/mathmy';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathkh/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>KH Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Grade 1</b> to <b>Grade 6</b> in Cambodia. It is in English, with a <b>Khmer</b> version of every page: press <b>ខ្មែរ</b> at the top. Questions and stories are set in everyday Cambodian life, from the market and the noodle stall to Khmer New Year, Pchum Ben, the Water Festival, Angkor Wat, the Mekong and the countryside. Pupils meet Kiri the elephant calf and four friends: Dara, Safiyah, Kan and Sophea.</p>
  <h3>Why this site</h3>
  <p>Cambodia's primary pupils are improving fast. In the Southeast Asia Primary Learning Metrics (<b>SEA-PLM 2024</b>), <b>62%</b> of Grade 5 pupils reached high proficiency in mathematics, up from 39% in 2019, but one in five were still at the lowest levels and pupils from the poorest families scored 20 points lower (<a href="${SEAPLM_LINK}" rel="noopener">UNICEF Cambodia, 22 December 2025</a>). These pages are problem solving that builds understanding, not memorised steps: children reason, draw a bar model, make a guess and test it, work backwards and explain.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions rated ★ to ★★★. A wrong first try gives a <i>hint</i>; a second wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic (★★★ for 90% or more, with first-try answers counting most). Progress is stored only in this browser, so nothing is sent anywhere.</li>
  </ul>
  <h3>Fit with the Cambodian curriculum</h3>
  <p>The topics are built on the <b>Ministry of Education, Youth and Sport (MoEYS) mathematics curriculum</b> for Grades 1 to 6: numbers and operations; fractions, decimals and percentages; money (riel); measurement and time; geometry; statistics; and patterns and algebra. Many pages are <b>enrichment</b>: they use the grade's content in non-routine problems. Some go <b>beyond the primary curriculum</b> on purpose for curious pupils, for example recurring decimals, negative numbers, the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. Each topic has a "Notes for parents &amp; teachers" box saying where it fits, common mistakes and a tip. The full topic-by-topic map, with the gaps, is in <a href="${ALIGN_DOC}" rel="noopener">docs/MOEYS-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>), typed with ordinary digits or Khmer digits (<code>១២៣</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. Units such as <code>cm</code>, <code>riel</code>, <code>៛</code> or <code>$</code> are ignored, so answers work the same in English and in Khmer.</p>
  <h3>Credits and licence</h3>
  <p>KH Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1, by way of its Malaysian edition <a href="${MY}" rel="noopener">MY Maths Thinkers</a>. Its Primary 1 to 6 pages were localised for Cambodia and translated into Khmer. Each level's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Kiri the elephant calf and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. The Khmer translation was machine-assisted; corrections from Cambodian teachers are very welcome. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
// ABOUT_KM: the Khmer version of ABOUT_EN (same links and markup), written by the shell translator.
const ABOUT_KM = ABOUT_EN;
function renderAbout() {
  document.title = tr('For Parents & Teachers · KH Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isKm ? 'km' : 'en'}">${isKm ? ABOUT_KM : ABOUT_EN}</div>`;
}

route();
