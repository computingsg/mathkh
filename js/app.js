import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it everywhere (grep for it) whenever engine.js, store.js or i18n.js changes.
import { renderQuestion } from './engine.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { t as tr, isKm, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import { khmerDigitsOn, setKhmerDigits } from './digits.js';
import * as A from './art.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
fitLabels(main);
mountWide(main, tr);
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
if (isKm) (await import('./labels.js?v=20261229a')).startLabels(); // Khmer words inside the drawings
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
  // Digit switch: the button shows the digits it changes to.
  const dig = document.createElement('button');
  dig.type = 'button';
  dig.className = 'digit-toggle';
  dig.dataset.keepDigits = '';
  const label = () => {
    dig.textContent = khmerDigitsOn() ? '123' : '១២៣';
    dig.title = khmerDigitsOn() ? tr('Show digits as 1, 2, 3') : tr('Show digits in Khmer');
    dig.setAttribute('aria-label', dig.title);
  };
  label();
  dig.addEventListener('click', () => { setKhmerDigits(!khmerDigitsOn()); label(); });
  nav.append(dig);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Cambodian pupils from Grade 1 to Grade 6, built on the MoEYS mathematics curriculum. Questions and stories are set in Cambodia. Scene illustrations are AI-generated; Kiri and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://computing.sg/mathsg/" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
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
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

// Picture version: raise it when picture files change, so that browsers fetch the new ones.
const PV = '?v=pencil9';

// Section icons, drawn like the pictures: a palm-leaf fan of rays (explore), a lotus (remember), a pencil (practise)
const ICO = {
  explore: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="#fbedcb" stroke="#33291f" stroke-width="3"/><path d="M30 30 L42 42" stroke="#a05d0c" stroke-width="6" stroke-linecap="round"/><path d="M13 20 a7 7 0 0 1 7 -7" fill="none" stroke="#d08a12" stroke-width="3" stroke-linecap="round"/></svg>`,
  keys: `<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#33291f" stroke-width="2.5" stroke-linejoin="round"><path d="M24 40 C8 40 3 30 4 20 C14 22 22 28 24 40Z" fill="#e79fbf"/><path d="M24 40 C40 40 45 30 44 20 C34 22 26 28 24 40Z" fill="#e79fbf"/><path d="M24 40 C12 32 11 20 15 12 C22 17 26 28 24 40Z" fill="#f3c3d6"/><path d="M24 40 C36 32 37 20 33 12 C26 17 22 28 24 40Z" fill="#f3c3d6"/><path d="M24 40 C15 28 18 14 24 6 C30 14 33 28 24 40Z" fill="#fbe1ea"/></g></svg>`,
  practise: `<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#33291f" stroke-width="2.5" stroke-linejoin="round"><path d="M6 42 L10 30 L18 38Z" fill="#f3d9b1"/><path d="M10 30 L32 8 L40 16 L18 38Z" fill="#4c8a2f"/><path d="M32 8 L36 4 Q40 2 43 5 Q46 8 44 12 L40 16Z" fill="#b23a3f"/></g></svg>`,
};
// Marks for the feature pages: a sugar palm (life), a palm-leaf book (story), crossed threads (method), a magnifier (investigation)
const mark = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const FEAT = {
  Life: mark('<path d="M12 22 V11"/><path d="M12 11 C9 5 4 6 3 10 M12 11 C15 5 20 6 21 10 M12 11 C10 7 10 4 12 2 C14 4 14 7 12 11 M12 11 C8 10 6 12 6 15 M12 11 C16 10 18 12 18 15"/>'),
  Story: mark('<rect x="2" y="6" width="20" height="5" rx="1"/><rect x="2" y="13" width="20" height="5" rx="1"/><path d="M8 4 V20 M16 4 V20"/>'),
  Method: mark('<path d="M8 3 V21 M16 3 V21 M3 8 H21 M3 16 H21"/>'),
  Explore: mark('<circle cx="10" cy="10" r="6"/><path d="M15 15 L21 21"/>'),
  Challenge: '★',
};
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
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|រឿងគណិតវិទ្យា|គណិតវិទ្យាក្នុងជីវិត|វិធីសាស្ត្រ|ការស្រាវជ្រាវ) ?[:៖] ?/, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = () => `<a class="btn alt" href="#/about">${tr('For parents & teachers')}</a>`;

// Krama colour of each grade: the cloth on the home page and the trim of its grade page.
const KRAMA = { p1: '#b23a3f', p2: '#2f7043', p3: '#b0447a', p4: '#2a6f86', p5: '#a05d0c', p6: '#5b7a1c' };
// Topics that grow out of Cambodian life, shown on the home page; the first gets the wide place.
const TALES = ['p3L5', 'p5L4', 'L3', 'p2L6', 'p1L5', 'p3L7', 'p6L5', 'p3L6', 'p5L5'];
const kiri = () => `<div class="hero-leo">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Kiri the elephant calf'))}</div>`;

// The home page: pick a grade, jump to any topic, or start from a story of Cambodian life.
function renderIndex() {
  document.title = tr('KH Maths Thinkers · Grade 1 to Grade 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  const tales = TALES.map(id => allTopics.find(t => t.id === id)).filter(t => t && TOPICS[t.id]);
  main.innerHTML = `
  <section class="scene" style="--k:${KRAMA.p1}">
    <img class="scene-pic" src="img/home-ricefields.webp${PV}" width="1200" height="675" alt="${tr('Safiyah, Dara, Kan and Sophea walk along a path between green rice fields, with stilt houses, sugar palms and the towers of Angkor Wat behind')}">
    <div class="panel">
      <h1>${tr('Choose where to ')}<span>${tr('start.')}</span></h1>
      <p>${tr('Maths-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around Cambodia and built on the MoEYS curriculum. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.')}</p>
      ${btnAdults()}
      ${kiri()}
    </div>
  </section>
  <h2 class="home-h">${tr('Pick your grade')}</h2>
  <p class="home-p">${tr('Each grade has its own krama.')}</p>
  <ul class="cloths">${ready.map(({ L, topics }) => {
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<li><a class="cloth" href="${L.home}" style="--k:${KRAMA[L.key]}" aria-label="${L.label}"><span><b>${L.key.slice(1)}</b><i>${L.label}</i><small>${tr('{0} pages', topics.length)}</small><small>${stars}/${topics.length * 3} ★</small></span></a></li>`;
  }).join('')}</ul>
  <section class="jump">
    <h2>${tr('Or go straight to a topic')}</h2>
    <form class="picker" id="picker">
      <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
      <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
      <button class="btn coral" type="submit">${tr('Start here →')}</button>
    </form>
  </section>
  <h2 class="home-h">${tr('Maths from Cambodian life')}</h2>
  <p class="home-p">${tr('Weaving, rice, rain, the New Year and the great lake: each story starts with something you can see around you.')}</p>
  <div class="tales">${tales.map((t, i) => `<a class="tale" href="#/t/${t.id}"><img src="${TOPICS[t.id].img.src}${PV}" width="1200" height="675" alt="" loading="lazy" decoding="async"><span><small>${LEVELS[t.level].label}</small><b>${bareTitle(t.title)}</b>${i ? '' : `<p>${tr('A weaver crosses red threads with white threads, and squares appear. How many are there, without counting every one?')}</p>`}</span></a>`).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Level home heroes. img: an AI scene of the four pupils in a Cambodian place (Kiri, the SVG mascot, is floated on top).
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Kiri!'], p: 'Grade 1 is here! Kiri the elephant calf brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Cambodia.',
    img: { src: 'img/p1/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea line up pebbles and sticks to compare lengths on the riverside promenade in Phnom Penh' } },
  p2: { h: ["Let's think with ", 'Kiri!'], p: 'Grade 2 is here! Kiri the elephant calf brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Cambodia.',
    img: { src: 'img/p2/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea weigh and sort fruit at a stall outside the yellow dome of Central Market in Phnom Penh' } },
  p3: { h: ['Puzzle time with ', 'Kiri!'], p: 'Grade 3 is here! Kiri the elephant calf brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Cambodia.',
    img: { src: 'img/p3/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea draw shapes in their notebooks by a lotus pond, with the towers of Angkor Wat in the distance' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Kiri the elephant calf and friends for Grade 4 puzzles set around Cambodia: the market stall, the tuk-tuk ride, the Water Festival boat races and more.',
    img: { src: 'img/p4/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea study a map in a boat gliding through a floating village on the Tonle Sap lake' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Grade 5 is here! Kiri the elephant calf is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Cambodia.',
    img: { src: 'img/p5/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea measure round a huge tree trunk on the green hills of Mondulkiri, with a waterfall behind' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Grade 6 is here! Kiri the elephant calf brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Cambodia.',
    img: { src: 'img/p6/hero.webp', h: 675, alt: 'Dara, Safiyah, Kan and Sophea draw angles and circles on a picnic mat in the park by the Independence Monument in Phnom Penh' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const hero = `
  <section class="scene" style="--k:${KRAMA[L.key]}">
    <img class="scene-pic" src="${H.img.src}${PV}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">
    <div class="panel">
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
      ${btnAdults()}
      ${kiri()}
    </div>
  </section>`;
  main.innerHTML = `${levelSwitch()}${hero}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color}">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit" style="--k:${u.color}">
        <div class="unit-top">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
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
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="--k:${u.color}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico">${ICO.explore}</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico">${ICO.keys}</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#2f7043', '#b23a3f', '#b0447a', '#a05d0c'][j % 4]; return `<div class="key" style="--k:${c}"><h4>${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico">${ICO.practise}</div><h2>${tr('Practise')}</h2></div>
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
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  // links that stay in view: does a question on the page still need an answer?
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key idea'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status));
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}${PV}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · KH Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--sun);font-size:clamp(15px,4.4vw,22px);white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Kiri the elephant calf'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr('This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.')}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl stars-tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Khmer versions) ----------
const SEAPLM_LINK = 'https://www.unicef.org/cambodia/press-releases/cambodias-primary-schools-show-strong-improvements-learning-outcomes-inequality';
const ALIGN_DOC = 'https://github.com/computingsg/mathkh/blob/main/docs/MOEYS-ALIGNMENT.md';
const ORIGINAL = 'https://computing.sg/mathsg/';
const MY = 'https://computing.sg/mathmy/';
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
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Fit with the Cambodian curriculum</h3>
  <p>The topics are built on the <b>Ministry of Education, Youth and Sport (MoEYS) mathematics curriculum</b> for Grades 1 to 6: numbers and operations; fractions, decimals and percentages; money (riel); measurement and time; geometry; statistics; and patterns and algebra. Many pages are <b>enrichment</b>: they use the grade's content in non-routine problems. Some go <b>beyond the primary curriculum</b> on purpose for curious pupils, for example recurring decimals, negative numbers, the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. Each topic has a "Notes for parents &amp; teachers" box saying where it fits, common mistakes and a tip. The full topic-by-topic map, with the gaps, is in <a href="${ALIGN_DOC}" rel="noopener">docs/MOEYS-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>), typed with ordinary digits or Khmer digits (<code>១២៣</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. The decimal mark can be a point or a comma (<code>0.5</code> or <code>0,5</code>). To see every number on the page in Khmer digits, press <b data-keep-digits>១២៣</b> at the top. Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, in English or in Khmer, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres.</p>
  <h3>Credits and licence</h3>
  <p>KH Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1, by way of its Malaysian edition <a href="${MY}" rel="noopener">MY Maths Thinkers</a>. Its Primary 1 to 6 pages were localised for Cambodia and translated into Khmer. Each level's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Kiri the elephant calf and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. The Khmer translation was machine-assisted; corrections from Cambodian teachers are very welcome. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
// ABOUT_KM: the Khmer version of ABOUT_EN (same links and markup), written by the shell translator.
const ABOUT_KM = `
  <h1>សម្រាប់មាតាបិតា និងគ្រូ</h1>
  <p><b>KH Maths Thinkers</b> គឺជាលំហាត់ហ្វឹកហាត់ការគិតបែបគណិតវិទ្យាដោយឥតគិតថ្លៃ និងមានអន្តរកម្ម សម្រាប់សិស្សពី<b>ថ្នាក់ទី 1</b> ដល់<b>ថ្នាក់ទី 6</b> នៅប្រទេសកម្ពុជា។ គេហទំព័រនេះជាភាសាអង់គ្លេស ហើយទំព័រនីមួយៗមានជា<b>ភាសាខ្មែរ</b>ផងដែរ៖ ចុច <b>ខ្មែរ</b> នៅខាងលើ។ សំណួរ និងរឿងទាំងអស់កើតឡើងក្នុងជីវិតប្រចាំថ្ងៃនៅកម្ពុជា ចាប់ពីផ្សារ និងតូបគុយទាវ រហូតដល់បុណ្យចូលឆ្នាំខ្មែរ បុណ្យភ្ជុំបិណ្ឌ បុណ្យអុំទូក អង្គរវត្ត ទន្លេមេគង្គ និងជនបទ។ សិស្សនឹងបានជួបកូនដំរីគិរី និងមិត្តភក្តិបួននាក់៖ ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា។</p>
  <h3>ហេតុអ្វីបង្កើតគេហទំព័រនេះ</h3>
  <p>សិស្សបឋមសិក្សានៅកម្ពុជាកំពុងរីកចម្រើនយ៉ាងឆាប់រហ័ស។ ក្នុងការវាយតម្លៃលទ្ធផលសិក្សាថ្នាក់បឋមសិក្សានៅអាស៊ីអាគ្នេយ៍ (<b>SEA-PLM 2024</b>) សិស្សថ្នាក់ទី 5 ចំនួន <b>62%</b> បានឈានដល់កម្រិតសមត្ថភាពខ្ពស់ក្នុងមុខវិជ្ជាគណិតវិទ្យា កើនឡើងពី 39% ក្នុងឆ្នាំ 2019 ប៉ុន្តែសិស្សម្នាក់ក្នុងចំណោមប្រាំនាក់នៅតែស្ថិតក្នុងកម្រិតទាបបំផុត ហើយសិស្សមកពីគ្រួសារក្រីក្របំផុតទទួលបានពិន្ទុទាបជាង 20 ពិន្ទុ (<a href="${SEAPLM_LINK}" rel="noopener">UNICEF កម្ពុជា ថ្ងៃទី 22 ខែធ្នូ ឆ្នាំ 2025</a>)។ ទំព័រទាំងនេះជាការដោះស្រាយបញ្ហាដែលជួយឱ្យយល់ច្បាស់ មិនមែនការទន្ទេញជំហាននោះទេ៖ កុមារវែកញែក គូរគំរូរបារ ទស្សន៍ទាយ ហើយសាកល្បង ធ្វើការថយក្រោយ និងពន្យល់។</p>
  <h3>របៀបប្រើប្រាស់</h3>
  <ul>
    <li><b>តោះស្វែងយល់</b>៖ ឧទាហរណ៍ដោះស្រាយខ្លីមួយ ដែលបង្ហាញម្តងមួយជំហាន ដើម្បីឱ្យកុមារគិតជាមុន មុននឹងឃើញជំហានបន្ទាប់។</li>
    <li><b>ចងចាំ</b>៖ គំនិតសំខាន់ៗក្នុងប្រយោគពីរបី។</li>
    <li><b>ហ្វឹកហាត់</b>៖ សំណួរមានបីកម្រិត៖ កម្តៅខួរក្បាល អនុវត្ត និងលំហាត់ប្រឈម។ ពេលឆ្លើយខុសលើកទីមួយ កុមារនឹងទទួលបាន<i>តម្រុយ</i> ពេលឆ្លើយខុសលើកទីពីរដោយចម្លើយផ្សេង នឹងឃើញ<i>ដំណោះស្រាយលម្អិត</i> ហើយកុមារអាចសាកម្តងទៀតបាន។ កុមារក៏អាចចុច "បង្ហាញរបៀបធ្វើ" នៅពេលណាក៏បាន។</li>
    <li><b>ផ្កាយ</b>៖ ទទួលបានតាមប្រធានបទនីមួយៗ សម្រាប់សំណួរដែលដោះស្រាយបាន (★★★ សម្រាប់ 90% ឬច្រើនជាងនេះ ដោយចម្លើយត្រូវនៅលើកទីមួយមានតម្លៃច្រើនជាងគេ)។ ការបើកមើលដំណោះស្រាយមិនផ្តល់ផ្កាយទេ ហើយសំណួរដែលដោះស្រាយបានក្រោយមើលតម្រុយ ឬដំណោះស្រាយ ត្រូវបានរាប់ដាច់ដោយឡែកថា «ដោយមានជំនួយ»។ ផ្កាយគឺជាការលើកទឹកចិត្ត មិនមែនជាការវាយតម្លៃទេ៖ ដើម្បីដឹងថាកូនយល់ឬអត់ សូមឱ្យកូនពន្យល់ចម្លើយ ឬដោះស្រាយសំណួរស្រដៀងគ្នាដែលមានលេខថ្មី។ វឌ្ឍនភាពត្រូវបានរក្សាទុកតែនៅក្នុងកម្មវិធីរុករកនេះប៉ុណ្ណោះ ដូច្នេះគ្មានទិន្នន័យណាមួយត្រូវបានផ្ញើទៅកន្លែងផ្សេងទេ ហើយកុមារដែលប្រើឧបករណ៍រួមគ្នា មានកំណត់ត្រារួមគ្នា។</li>
  </ul>
  <h3>ភាពស៊ីគ្នាជាមួយកម្មវិធីសិក្សាកម្ពុជា</h3>
  <p>ប្រធានបទទាំងអស់ផ្អែកលើ<b>កម្មវិធីសិក្សាគណិតវិទ្យារបស់ក្រសួងអប់រំ យុវជន និងកីឡា</b> សម្រាប់ថ្នាក់ទី 1 ដល់ទី 6៖ ចំនួន និងប្រមាណវិធី ប្រភាគ ទសភាគ និងភាគរយ ប្រាក់ (រៀល) រង្វាស់ និងពេលវេលា ធរណីមាត្រ ស្ថិតិ និងលំនាំ និងពិជគណិត។ ទំព័រជាច្រើនជា<b>ការពង្រឹងបន្ថែម</b>៖ ពួកវាប្រើខ្លឹមសាររបស់ថ្នាក់នោះក្នុងបញ្ហាដែលមិនមែនជាលំហាត់ធម្មតា។ ទំព័រខ្លះ<b>លើសពីកម្មវិធីសិក្សាបឋមសិក្សា</b>ដោយចេតនា សម្រាប់សិស្សដែលចង់ដឹងចង់ឃើញ ឧទាហរណ៍ ទសភាគខួប ចំនួនអវិជ្ជមាន មាឌនៃស៊ីឡាំង និងកោណ ការរៀបលំដាប់ គោលការណ៍ទ្រុងព្រាប និងលំហាត់ទ្រនិចនាឡិកា។ ប្រធានបទនីមួយៗមានប្រអប់ "កំណត់សម្គាល់សម្រាប់មាតាបិតា និងគ្រូ" ដែលប្រាប់ថាវាស្ថិតនៅត្រង់ណាក្នុងកម្មវិធីសិក្សា កំហុសដែលកើតមានញឹកញាប់ និងគន្លឹះមួយ។ ផែនទីពេញលេញតាមប្រធានបទនីមួយៗ រួមទាំងចន្លោះខ្វះខាត មាននៅក្នុង <a href="${ALIGN_DOC}" rel="noopener">docs/MOEYS-ALIGNMENT.md</a>។</p>
  <h3>ការវាយបញ្ចូលចម្លើយ</h3>
  <p>ប្រអប់ចម្លើយទទួលយកចំនួនគត់ ទសភាគ (<code>0.625</code>) ប្រភាគ (<code>7/4</code>) ចំនួនចម្រុះ (<code>1 3/4</code>) និងចំនួនអវិជ្ជមាន (<code>-5</code>) ដែលវាយដោយលេខធម្មតា ឬលេខខ្មែរ (<code>១២៣</code>)។ ចំនួនគត់ត្រូវវាយដោយប្រើតែតួលេខប៉ុណ្ណោះ៖ <code>20000</code> មិនមែន <code>20,000</code>, <code>20.000</code> ឬ <code>20 000</code> ទេ។ សញ្ញាទសភាគអាចជាចំណុច ឬក្បៀស (<code>0.5</code> ឬ <code>0,5</code>)។ ដើម្បីឱ្យលេខទាំងអស់លើទំព័របង្ហាញជាលេខខ្មែរ សូមចុច <b data-keep-digits>១២៣</b> នៅខាងលើ។ ប្រភាគត្រូវតែជា<b>ប្រភាគសម្រួលបំផុត</b>៖ ប្រភាគដែលស្មើគ្នា តែមិនទាន់សម្រួល ដូចជា <code>10/24</code> នឹងទទួលបានការរំលឹកថ្នមៗឱ្យ "សម្រួលវា"។ កូនអាចមិនសរសេរខ្នាតក៏បាន។ បើកូនវាយខ្នាត ជាភាសាអង់គ្លេស ឬភាសាខ្មែរ វាត្រូវតែជាខ្នាតដែលសំណួរសួររក ដូច្នេះ <code>80 kg</code> មិនត្រូវបានទទួលយកទេ សម្រាប់ប្រវែងគិតជាសង់ទីម៉ែត្រ។</p>
  <h3>ឥណទាន និងអាជ្ញាប័ណ្ណ</h3>
  <p>KH Maths Thinkers ត្រូវបានកែសម្រួលពី <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> របស់ ComputingSG ដែលជាគេហទំព័រសិង្ហបុរីសម្រាប់ថ្នាក់បឋមសិក្សាទី 1 ដល់មធ្យមសិក្សាទី 1 តាមរយៈកំណែម៉ាឡេស៊ីរបស់វា <a href="${MY}" rel="noopener">MY Maths Thinkers</a>។ ទំព័រថ្នាក់បឋមសិក្សាទី 1 ដល់ទី 6 ត្រូវបានកែសម្រួលឱ្យស្របនឹងប្រទេសកម្ពុជា និងបកប្រែជាភាសាខ្មែរ។ លំដាប់ប្រធានបទនៃថ្នាក់នីមួយៗធ្វើតាមបញ្ជីមាតិកានៃសៀវភៅលំហាត់ការគិតបែបគណិតវិទ្យាមួយ ប៉ុន្តែគ្មានអត្ថបទ ឬរូបភាពណាមួយពីសៀវភៅទាំងនោះត្រូវបានចម្លងមកទេ។ <b>រូបភាពទិដ្ឋភាពត្រូវបានបង្កើតដោយ AI</b> ចំណែកកូនដំរីគិរី និងដ្យាក្រាមគណិតវិទ្យាទាំងអស់ត្រូវបានសរសេរកូដដោយដៃជា SVG ហើយដ្យាក្រាមនីមួយៗត្រូវបានគូរឱ្យត្រូវនឹងចំនួនក្នុងសំណួររបស់វា។ ការបកប្រែជាភាសាខ្មែរធ្វើឡើងដោយមានជំនួយពីម៉ាស៊ីន៖ យើងស្វាគមន៍យ៉ាងខ្លាំងចំពោះការកែតម្រូវពីលោកគ្រូ អ្នកគ្រូកម្ពុជា។ ខ្លឹមសារ និងរូបភាពត្រូវបានចែករំលែកក្រោមអាជ្ញាប័ណ្ណ <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a> ហើយកូដស្ថិតក្រោមអាជ្ញាប័ណ្ណ MIT។</p>
  <p class="note">ឃើញកំហុស ឬមានគំនិតថ្មី? សូមប្រាប់យើងតាមរយៈ <a href="${ISSUES}" rel="noopener">ទំព័រគម្រោង GitHub</a>។</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · KH Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isKm ? 'km' : 'en'}">${isKm ? ABOUT_KM : ABOUT_EN}</div>`;
}

route();
