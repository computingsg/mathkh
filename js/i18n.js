// Language: English (default) or Khmer (ភាសាខ្មែរ).
//  - The choice is kept in localStorage ('kmt-lang'); ?lang=km or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Khmer version of a UI string in Khmer mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/km/catalog.json (English → Khmer), applied once at startup.
//  - Topic content: js/i18n/km/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Khmer]; a stale or missing entry leaves the English in place.
import { walk, hash } from './walk.js';

const KEY = 'kmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'km' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'km' ? 'km' : 'en';
}
export const LANG = detect();
export const isKm = LANG === 'km';
if (browser) document.documentElement.lang = isKm ? 'km' : 'en';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isKm && KM[s] !== undefined ? KM[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Kiri the elephant calf', 'Pupils and Kiri the elephant calf in a Cambodian town'];
export function artLabel(html) {
  if (!isKm) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${KM[s]}"`).split(`<title>${s}</title>`).join(`<title>${KM[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isKm) return;
  let d;
  try { const r = await fetch('i18n/km/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/km/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isKm || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Khmer into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isKm || done.has(id)) return;
  const [topic, map] = await Promise.all([loading, loadWords(id)]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  done.add(id);
}

// ---------- the Khmer dictionary for the site shell ----------
export const KM = {
  // top bar, footer, levels
  'Skip to content': 'រំលងទៅខ្លឹមសារ',
  'KH Maths Thinkers home': 'ទំព័រដើម KH Maths Thinkers',
  'Home': 'ទំព័រដើម',
  'My Stars': 'ផ្កាយរបស់ខ្ញុំ',
  'For Adults': 'សម្រាប់មនុស្សធំ',
  'Show digits in Khmer': 'បង្ហាញលេខខ្មែរ',
  'Show digits as 1, 2, 3': 'បង្ហាញលេខជា 1, 2, 3',
  'Grade 1 to 6': 'ថ្នាក់ទី 1 ដល់ទី 6',
  'Grade 1': 'ថ្នាក់ទី 1', 'Grade 2': 'ថ្នាក់ទី 2', 'Grade 3': 'ថ្នាក់ទី 3', 'Grade 4': 'ថ្នាក់ទី 4', 'Grade 5': 'ថ្នាក់ទី 5', 'Grade 6': 'ថ្នាក់ទី 6',
  'Free maths-thinking practice for Cambodian pupils from Grade 1 to Grade 6, built on the MoEYS mathematics curriculum. Questions and stories are set in Cambodia. Scene illustrations are AI-generated; Kiri and all maths diagrams are hand-drawn SVG.':
    'លំហាត់ហ្វឹកហាត់ការគិតបែបគណិតវិទ្យាដោយឥតគិតថ្លៃ សម្រាប់សិស្សកម្ពុជាពីថ្នាក់ទី 1 ដល់ថ្នាក់ទី 6 ផ្អែកលើកម្មវិធីសិក្សាគណិតវិទ្យារបស់ក្រសួងអប់រំ យុវជន និងកីឡា។ សំណួរ និងរឿងទាំងអស់កើតឡើងនៅប្រទេសកម្ពុជា។ រូបភាពទិដ្ឋភាពបង្កើតដោយ AI ចំណែកគិរី និងដ្យាក្រាមគណិតវិទ្យាទាំងអស់ គូរដោយដៃជា SVG។',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'កែសម្រួលពី {0} ដោយ ComputingSG · វឌ្ឍនភាពត្រូវបានរក្សាទុកតែនៅលើឧបករណ៍នេះប៉ុណ្ណោះ។',
  'Choose a grade': 'ជ្រើសរើសថ្នាក់',
  'All grades': 'គ្រប់ថ្នាក់',
  'Loading…': 'កំពុងផ្ទុក…',
  'Other countries: {0}': 'ប្រទេសផ្សេងទៀត៖ {0}',
  'This page did not load. Check the internet connection, then try again.': 'ទំព័រនេះមិនបានផ្ទុកទេ។ សូមពិនិត្យអ៊ីនធឺណិត រួចព្យាយាមម្ដងទៀត។',
  'Try again': 'ព្យាយាមម្ដងទៀត',
  // lists
  'Coming soon': 'ឆាប់ៗនេះ',
  '{0} of 3 stars': 'ផ្កាយ {0} ក្នុងចំណោម 3',
  'Unit {0}': 'ជំពូក {0}',
  'Part {0}': 'ផ្នែក {0}',
  'Topic {0}': 'ប្រធានបទ {0}',
  'Topic {0}: {1}': 'ប្រធានបទ {0}៖ {1}',
  'Maths in Life': 'គណិតវិទ្យាក្នុងជីវិត',
  'Maths Story': 'រឿងគណិតវិទ្យា',
  'Method': 'វិធីសាស្ត្រ',
  'Investigation': 'ការស្រាវជ្រាវ',
  'Challenge': 'លំហាត់ប្រឈម',
  // all-levels index
  'KH Maths Thinkers · Grade 1 to Grade 6': 'KH Maths Thinkers · ថ្នាក់ទី 1 ដល់ថ្នាក់ទី 6',
  'Choose where to ': 'ជ្រើសរើសកន្លែង',
  'start.': 'ចាប់ផ្តើម។',
  'Maths-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around Cambodia and built on the MoEYS curriculum. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.':
    'លំហាត់ការគិតបែបគណិតវិទ្យាពី <b>ថ្នាក់ទី 1</b> ដល់ <b>ថ្នាក់ទី 6</b> ដែលកើតឡើងនៅជុំវិញប្រទេសកម្ពុជា និងផ្អែកលើកម្មវិធីសិក្សារបស់ក្រសួងអប់រំ យុវជន និងកីឡា។ ជ្រើសរើសថ្នាក់ណាមួយ រួចចូលទៅប្រធានបទណាមួយភ្លាម៖ ប្អូនមិនចាំបាច់ចាប់ផ្តើមពីប្រធានបទ 1 ទេ។',
  'A weaver crosses red threads with white threads, and squares appear. How many are there, without counting every one?':
    'អ្នកតម្បាញខ្វែងអំបោះក្រហមជាមួយអំបោះស ហើយការ៉េក៏លេចឡើង។ តើមានការ៉េប៉ុន្មាន ដោយមិនបាច់រាប់ម្តងមួយៗ?',
  'Pick your grade': 'ជ្រើសរើសថ្នាក់របស់អ្នក',
  'Each grade has its own krama.': 'ថ្នាក់នីមួយៗមានក្រមាផ្ទាល់ខ្លួន។',
  'Or go straight to a topic': 'ឬទៅកាន់ប្រធានបទណាមួយដោយផ្ទាល់',
  'Maths from Cambodian life': 'គណិតវិទ្យាពីជីវិតរស់នៅកម្ពុជា',
  'Weaving, rice, rain, the New Year and the great lake: each story starts with something you can see around you.':
    'តម្បាញ ស្រូវ ភ្លៀង បុណ្យចូលឆ្នាំ និងបឹងទន្លេសាប៖ រឿងនីមួយៗចាប់ផ្តើមពីអ្វីដែលអ្នកអាចឃើញនៅជុំវិញខ្លួន។',
  'Grade': 'ថ្នាក់',
  'Topic': 'ប្រធានបទ',
  'Start here →': 'ចាប់ផ្តើមនៅទីនេះ →',
  'For parents & teachers': 'សម្រាប់មាតាបិតា និងគ្រូ',
  '{0} pages': '{0} ទំព័រ',
  'Open': 'បើក',
  // level homes
  'Start with Topic {0} →': 'ចាប់ផ្តើមពីប្រធានបទ {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'ពិនិត្យចម្លើយភ្លាមៗ ទទួលបានតម្រុយ និងមើលដំណោះស្រាយមួយជំហានម្តងៗ។',
  'Kiri the elephant calf': 'កូនដំរីគិរី',
  'Safiyah, Dara, Kan and Sophea walk along a path between green rice fields, with stilt houses, sugar palms and the towers of Angkor Wat behind':
    'សាហ្វីយ៉ា ដារ៉ា កាន និងសុភា ដើរតាមភ្លឺស្រែកណ្តាលវាលស្រែបៃតង មានផ្ទះឈើខ្ពស់ ដើមត្នោត និងកំពូលប្រាសាទអង្គរវត្តនៅខាងក្រោយ',
  'Pupils and Kiri the elephant calf in a Cambodian town': 'សិស្សៗ និងកូនដំរីគិរី នៅក្នុងទីក្រុងមួយនៃប្រទេសកម្ពុជា',
  "Hello, I'm ": 'សួស្តី ខ្ញុំឈ្មោះ',
  'Kiri!': 'គិរី!',
  "Let's think with ": 'តោះគិតជាមួយ',
  'Puzzle time with ': 'ដល់ម៉ោងល្បែងប្រាជ្ញាជាមួយ',
  'Think like a ': 'គិតដូច',
  'maths detective!': 'អ្នកស៊ើបអង្កេតគណិតវិទ្យា!',
  'Level up your ': 'លើកកម្រិត',
  'maths thinking!': 'ការគិតបែបគណិតវិទ្យារបស់ប្អូន!',
  'Ready for the ': 'ត្រៀមខ្លួនសម្រាប់',
  'big leagues?': 'បញ្ហាប្រឈមធំៗហើយឬនៅ?',
  'Grade 1 is here! Kiri the elephant calf brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Cambodia.':
    'ថ្នាក់ទី 1 មកដល់ហើយ! កូនដំរីគិរីនាំមកនូវខ្ទង់ដប់ និងខ្ទង់រាយ ជញ្ជីង និងការប្រណាំង រូបរាង និងលំនាំ ល្បែងប្រាជ្ញារាប់ចំនួន និងច្រើនទៀត ដែលកើតឡើងនៅជុំវិញប្រទេសកម្ពុជា។',
  'Grade 2 is here! Kiri the elephant calf brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Cambodia.':
    'ថ្នាក់ទី 2 មកដល់ហើយ! កូនដំរីគិរីនាំមកនូវចំនួនសេស និងចំនួនគូ ការេវេទមន្ត ល្បែងប្រាជ្ញាគូប លំហាត់ដាំដើមឈើ គំរូរបារ និងច្រើនទៀត ដែលកើតឡើងនៅជុំវិញប្រទេសកម្ពុជា។',
  'Grade 3 is here! Kiri the elephant calf brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Cambodia.':
    'ថ្នាក់ទី 3 មកដល់ហើយ! កូនដំរីគិរីនាំមកនូវវិធីឆ្លាតៗដើម្បីបូក និងគុណ រូបរាងលេខវេទមន្ត ការដេញតាមគ្នា ល្បិចរាប់ និងច្រើនទៀត ដែលកើតឡើងនៅជុំវិញប្រទេសកម្ពុជា។',
  'Join Kiri the elephant calf and friends for Grade 4 puzzles set around Cambodia: the market stall, the tuk-tuk ride, the Water Festival boat races and more.':
    'មកចូលរួមជាមួយកូនដំរីគិរី និងមិត្តភក្តិ ដោះស្រាយល្បែងប្រាជ្ញាថ្នាក់ទី 4 នៅជុំវិញប្រទេសកម្ពុជា៖ តូបលក់ដូរនៅផ្សារ ការជិះរ៉ឺម៉ក ការប្រណាំងទូកក្នុងបុណ្យអុំទូក និងច្រើនទៀត។',
  'Grade 5 is here! Kiri the elephant calf is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Cambodia.':
    'ថ្នាក់ទី 5 មកដល់ហើយ! កូនដំរីគិរីត្រឡប់មកវិញជាមួយល្បែងប្រាជ្ញាថ្មីៗអំពីកត្តា ផ្ទៃក្រឡា ការធ្វើដំណើរ ការរាប់ដ៏ឆ្លាតវៃ និងច្រើនទៀត ដែលកើតឡើងនៅជុំវិញប្រទេសកម្ពុជា។',
  'Grade 6 is here! Kiri the elephant calf brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Cambodia.':
    'ថ្នាក់ទី 6 មកដល់ហើយ! កូនដំរីគិរីនាំមកនូវចំនួនក្រោមសូន្យ វិធីកាត់ខ្លីឆ្លាតៗសម្រាប់រង្វង់ ការរៀបលំដាប់ ទ្រនិចនាឡិកា លំហាត់ធ្វើការជាក្រុម និងច្រើនទៀត ដែលកើតឡើងនៅជុំវិញប្រទេសកម្ពុជា។',
  'Dara, Safiyah, Kan and Sophea line up pebbles and sticks to compare lengths on the riverside promenade in Phnom Penh':
    'ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា តម្រៀបគ្រួស និងឈើដើម្បីប្រៀបធៀបប្រវែង នៅលើផ្លូវដើរលេងមាត់ទន្លេនៅភ្នំពេញ',
  'Dara, Safiyah, Kan and Sophea weigh and sort fruit at a stall outside the yellow dome of Central Market in Phnom Penh':
    'ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា ថ្លឹង និងរៀបចំផ្លែឈើតាមប្រភេទនៅតូបមួយ ខាងក្រៅដំបូលមូលពណ៌លឿងនៃផ្សារធំថ្មីនៅភ្នំពេញ',
  'Dara, Safiyah, Kan and Sophea draw shapes in their notebooks by a lotus pond, with the towers of Angkor Wat in the distance':
    'ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា គូររូបរាងក្នុងសៀវភៅរបស់ពួកគេក្បែរស្រះឈូក ដោយមានកំពូលប្រាសាទអង្គរវត្តនៅឆ្ងាយ',
  'Dara, Safiyah, Kan and Sophea study a map in a boat gliding through a floating village on the Tonle Sap lake':
    'ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា សិក្សាផែនទីនៅក្នុងទូកដែលកំពុងរសាត់កាត់ភូមិបណ្ដែតទឹកលើបឹងទន្លេសាប',
  'Dara, Safiyah, Kan and Sophea measure round a huge tree trunk on the green hills of Mondulkiri, with a waterfall behind':
    'ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា វាស់ជុំវិញគល់ឈើដ៏ធំមួយលើភ្នំបៃតងនៃមណ្ឌលគិរី ដោយមានទឹកធ្លាក់នៅខាងក្រោយ',
  'Dara, Safiyah, Kan and Sophea draw angles and circles on a picnic mat in the park by the Independence Monument in Phnom Penh':
    'ដារ៉ា សាហ្វីយ៉ា កាន និងសុភា គូរមុំ និងរង្វង់នៅលើកន្ទេលក្នុងសួនក្បែរវិមានឯករាជ្យនៅភ្នំពេញ',
  // topic page
  "That page isn't ready yet": 'ទំព័រនោះមិនទាន់រួចរាល់នៅឡើយទេ',
  'Back to all grades': 'ត្រឡប់ទៅគ្រប់ថ្នាក់វិញ',
  "Let's Explore": 'តោះស្វែងយល់',
  'Remember': 'ចងចាំ',
  'Practise': 'ហ្វឹកហាត់',
  'Next step ▶': 'ជំហានបន្ទាប់ ▶',
  'Show all': 'បង្ហាញទាំងអស់',
  'Step {0} of {1}': 'ជំហាន {0} នៃ {1}',
  'All done ✓': 'រួចរាល់ ✓',
  'Notes for parents & teachers': 'កំណត់សម្គាល់សម្រាប់មាតាបិតា និងគ្រូ',
  'Back to all topics': 'ត្រឡប់ទៅប្រធានបទទាំងអស់វិញ',
  'Start again': 'ចាប់ផ្តើមម្តងទៀត',
  'Clear your answers for this topic?': 'លុបចម្លើយរបស់ប្អូនសម្រាប់ប្រធានបទនេះឬ?',
  // progress page
  'My Stars · KH Maths Thinkers': 'ផ្កាយរបស់ខ្ញុំ · KH Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'ប្អូនបានប្រមូលផ្កាយ {0} ហើយ។ បន្តទៀត!',
  'You have collected {0} stars so far. Keep going!': 'ប្អូនបានប្រមូលផ្កាយ {0} ហើយ។ បន្តទៀត!',
  'Stars': 'ផ្កាយ',
  'Clear all my progress': 'លុបវឌ្ឍនភាពទាំងអស់របស់ខ្ញុំ',
  'Clear ALL progress on this device?': 'លុបវឌ្ឍនភាពទាំងអស់នៅលើឧបករណ៍នេះឬ?',
  // about page title
  'For Parents & Teachers · KH Maths Thinkers': 'សម្រាប់មាតាបិតា និងគ្រូ · KH Maths Thinkers',
  // engine.js: questions
  '<b>Choose all</b> that are correct.': '<b>ជ្រើសរើសចម្លើយទាំងអស់</b> ដែលត្រឹមត្រូវ។',
  'is less than': 'តូចជាង',
  'is equal to': 'ស្មើនឹង',
  'is greater than': 'ធំជាង',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'សរសេរការពន្យល់របស់ប្អូននៅទីនេះជាមុនសិន។ បន្ទាប់មក បង្ហាញចម្លើយគំរូ ហើយគូសធីកចំណុចដែលប្អូនបានសរសេររួច។',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'បើមានចម្លើយច្រើនជាងមួយ វាយបញ្ចូលទាំងអស់ ឧទាហរណ៍ <code>3 or -5</code>។',
  'Type a pair like <code>(2, -1)</code>.': 'វាយគូលេខដូចជា <code>(2, -1)</code>។',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'វាយវិសមភាពដូចជា <code>m &lt; 2</code> ឬ <code>-1 &lt;= x &lt; 3</code> (ប្រើ &lt;= ជំនួស ≤)។',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'វាយកន្សោមដូចជា <code>3x - 4</code> ឬ <code>a^2 + 2ab</code>។',
  'Reveal model answer': 'បង្ហាញចម្លើយគំរូ',
  'Check my answer': 'ពិនិត្យចម្លើយ',
  'Show me how': 'បង្ហាញរបៀបធ្វើ',
  '↻ Try it again': '↻ សាកម្តងទៀត',
  'Finish first!': 'បំពេញឱ្យចប់សិន!',
  'Pick an answer, then press <b>Check</b>.': 'ជ្រើសរើសចម្លើយមួយ រួចចុច <b>ពិនិត្យចម្លើយ</b>។',
  'Fill in every answer first.': 'បំពេញចម្លើយទាំងអស់ជាមុនសិន។',
  'Nearly there!': 'ជិតត្រូវហើយ!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'ប្រភាគរបស់ប្អូនមានតម្លៃត្រឹមត្រូវ ប៉ុន្តែមិនទាន់ជា<b>ប្រភាគសម្រួលបំផុត</b>នៅឡើយទេ។ ចែកភាគយក និងភាគបែងនឹងកត្តារួមមួយ រួចពិនិត្យម្តងទៀត។',
  '<b>Hint:</b> {0}': '<b>តម្រុយ៖</b> {0}',
  'Read the question again carefully.': 'អានសំណួរម្តងទៀតដោយយកចិត្តទុកដាក់។',
  'Model answer': 'ចម្លើយគំរូ',
  'Hide solution': 'លាក់ដំណោះស្រាយ',
  'Show solution': 'បង្ហាញដំណោះស្រាយ',
  "Let's look at it together": 'តោះមើលជាមួយគ្នា',
  "Here's how to do it": 'នេះជារបៀបធ្វើ',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'អានជំហាននីមួយៗ រួចចុច <b>សាកម្តងទៀត</b> ដើម្បីសាកល្បងម្តងទៀត។',
  'Worked solution': 'ដំណោះស្រាយលម្អិត',
  'Self-check': 'ពិនិត្យដោយខ្លួនឯង',
  'Not tried': 'មិនទាន់សាក',
  '✓ Self-checked': '✓ បានពិនិត្យដោយខ្លួនឯង',
  '✓ First try!': '✓ ត្រូវលើកទីមួយ!',
  // engine.js, marking.js, units.js, store.js: marking, units and what counts as solved
  '{0} of {1} questions solved': 'ដោះស្រាយបាន {0} ក្នុងចំណោម {1} សំណួរ',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.': 'ដោះស្រាយសំណួរ ដើម្បីទទួលបានផ្កាយ។ ចម្លើយត្រូវលើកទីមួយដោយខ្លួនឯងមានតម្លៃច្រើនជាងគេ ហើយការបើកមើលដំណោះស្រាយមិនបានផ្កាយទេ។ ★★★ = 90% ឬច្រើនជាងនេះ។',
  '{0} on your own': 'ដោយខ្លួនឯង {0}',
  '{0} with help': 'ដោយមានជំនួយ {0}',
  '{0} solution opened': 'បើកមើលដំណោះស្រាយ {0}',
  '{0} solutions opened': 'បើកមើលដំណោះស្រាយ {0}',
  '{0} left': 'នៅសល់ {0}',
  'Solved': 'ដោះស្រាយបាន',
  'This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.': 'នេះជាលទ្ធផលដែលរក្សាទុកក្នុងកម្មវិធីរុករកនេះ។ បើកុមារច្រើននាក់ប្រើឧបករណ៍នេះរួមគ្នា លទ្ធផលរបស់ពួកគេលាយឡំគ្នានៅទីនេះ ដូច្នេះសូមកុំប្រើផ្កាយជារបាយការណ៍អំពីសមត្ថភាពរបស់កុមារម្នាក់។',
  'Warm-up': 'កម្តៅខួរក្បាល',
  'Practice': 'អនុវត្ត',
  'Question {0}': 'សំណួរ {0}',
  'Question {0}, choices': 'សំណួរ {0} ជម្រើស',
  'whole number': 'ចំនួនគត់',
  'numerator': 'ភាគយក',
  'denominator': 'ភាគបែង',
  'answer': 'ចម្លើយ',
  'answer {0} of {1}': 'ចម្លើយ {0} នៃ {1}',
  'in {0}': 'គិតជា {0}',
  'Check what you typed': 'ពិនិត្យអ្វីដែលប្អូនបានវាយ',
  'That is the same answer as before': 'នេះជាចម្លើយដូចមុន',
  'It has not used up your second try. What would you like to do?': 'ប្អូននៅមានឱកាសលើកទីពីរ។ តើប្អូនចង់ធ្វើអ្វី?',
  'Try a different answer': 'សាកចម្លើយផ្សេង',
  'See the working': 'មើលរបៀបធ្វើ',
  'Have another go': 'សាកម្តងទៀត',
  '✓ Solved with help': '✓ ដោះស្រាយបានដោយមានជំនួយ',
  'Solution opened': 'បានបើកដំណោះស្រាយ',
  'Not solved yet': 'មិនទាន់ដោះស្រាយបាន',
  '{box} is not right yet.': '{box} មិនទាន់ត្រឹមត្រូវទេ។',
  '{typed} does not have the right value.': '{typed} មានតម្លៃមិនត្រឹមត្រូវទេ។',
  '{box}: {typed} does not have the right value.': '{box}៖ {typed} មានតម្លៃមិនត្រឹមត្រូវទេ។',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': '{box} មានតម្លៃត្រឹមត្រូវ ប៉ុន្តែមិនទាន់ជា<b>ប្រភាគសម្រួលបំផុត</b>ទេ។',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'ប្រភាគរបស់ប្អូនស្មើនឹងចម្លើយ ប៉ុន្តែសំណួរសួររកវាក្នុងទម្រង់ផ្សេង។ អានសំណួរម្តងទៀត។',
  '{box} is equal to the answer, but the question asks for another form.': '{box} ស្មើនឹងចម្លើយ ប៉ុន្តែសំណួរសួររកទម្រង់ផ្សេង។',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'កន្សោមរបស់ប្អូនស្មើនឹងចម្លើយ ប៉ុន្តែនៅមានវង់ក្រចក។ ពន្លាត និងសម្រួលវា។',
  '{box} is equal to the answer, but it still has brackets.': '{box} ស្មើនឹងចម្លើយ ប៉ុន្តែនៅមានវង់ក្រចក។',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'ពិនិត្យ<b>ខ្នាត</b>។ ចម្លើយនេះគិតជា <b>{unit}</b>។',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'ពិនិត្យ<b>ខ្នាត</b>របស់ {box}។ វាគិតជា <b>{unit}</b>។',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'ពិនិត្យ<b>ខ្នាត</b>។ ចម្លើយនេះមិនប្រើខ្នាតដែលប្អូនបានវាយទេ។',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'ពិនិត្យ<b>ខ្នាត</b>របស់ {box}។ វាមិនប្រើខ្នាតដែលប្អូនបានវាយទេ។',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'ភាគបែងមិនអាចស្មើ <b>0</b> ទេ៖ គ្មានអ្វីអាចចែកជាសូន្យចំណែកស្មើៗគ្នាបានទេ។',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}៖ ភាគបែងមិនអាចស្មើ <b>0</b> ទេ ព្រោះគ្មានអ្វីអាចចែកជាសូន្យចំណែកស្មើៗគ្នាបានទេ។',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'ខ្ញុំអានចម្លើយនេះមិនបានទេ។ វាយតែលេខ ដូចជា <b>12</b>, <b>0.5</b> ឬ <b>3/4</b>។',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'ខ្ញុំអាន {box} មិនបានទេ។ វាយតែលេខ ដូចជា <b>12</b>, <b>0.5</b> ឬ <b>3/4</b>។',
  'I cannot read that answer. Look at the example under the box.': 'ខ្ញុំអានចម្លើយនេះមិនបានទេ។ មើលឧទាហរណ៍នៅក្រោមប្រអប់។',
  'I cannot read {box}. Look at the example under the boxes.': 'ខ្ញុំអាន {box} មិនបានទេ។ មើលឧទាហរណ៍នៅក្រោមប្រអប់។',
  'Slide sideways to see the rest': 'អូសទៅចំហៀង ដើម្បីមើលផ្នែកដែលនៅសល់',
  'How to type numbers': 'របៀបវាយលេខ',
  'Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.': 'វាយចំនួនគត់ដោយប្រើតែតួលេខប៉ុណ្ណោះ។ កុំវាយក្បៀស ចំណុច ឬដកឃ្លា ដែលប្អូនឃើញនៅក្នុងចំនួនធំៗ។',
  'Accepted': 'ទទួលយក',
  'Not accepted': 'មិនទទួលយក',
  'Whole number': 'ចំនួនគត់',
  'Decimal': 'ទសភាគ',
  'Fraction': 'ប្រភាគ',
  'In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.': 'សម្រាប់ទសភាគ អាចប្រើចំណុច ឬក្បៀសក៏បាន៖ <b>0.5</b> និង <b>0,5</b> គឺជាចំនួនដូចគ្នា។',
  'A fraction must be in its simplest form.': 'ប្រភាគត្រូវតែជាប្រភាគសម្រួលបំផុត។',
  'Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'ពិនិត្យរបៀបដែលប្អូនវាយលេខ។ វាយ <b>20000</b> មិនមែន <b>20,000</b>, <b>20.000</b> ឬ <b>20 000</b> ទេ។',
  'Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'ពិនិត្យរបៀបដែលប្អូនវាយ {box}។ វាយ <b>20000</b> មិនមែន <b>20,000</b>, <b>20.000</b> ឬ <b>20 000</b> ទេ។',
  '{box} is right.': '{box} ត្រឹមត្រូវ។',
  'Answer {n}': 'ចម្លើយ {n}',
  'litres': 'លីត្រ',
  'degrees': 'ដឺក្រេ',
  'seconds': 'វិនាទី',
  'minutes': 'នាទី',
  'hours': 'ម៉ោង',
  'days': 'ថ្ងៃ',
  'weeks': 'សប្ដាហ៍',
  'months': 'ខែ',
  'years': 'ឆ្នាំ',
  'dollars': 'ដុល្លារ',
  'cents': 'សេន',
  'riel': 'រៀល',
  'On this page': 'នៅលើទំព័រនេះ',
  'Example': 'ឧទាហរណ៍',
  'Key idea': 'ចំណុចសំខាន់',
  'Question {0}: write your working or proof here': 'សំណួរ {0}៖ សរសេរការគណនា ឬការបង្ហាញហេតុផលរបស់ប្អូននៅទីនេះ',
  '<b>Check your own answer, or swap with a partner or your teacher.</b> Look for the claim, the reasons that justify it, and a conclusion that answers the question. Tick what is there. This is for discussion and does not change your stars.': '<b>ពិនិត្យចម្លើយដោយខ្លួនឯង ឬប្តូរគ្នាពិនិត្យជាមួយមិត្តភក្តិ ឬគ្រូ។</b> រកមើលសេចក្តីអះអាង ហេតុផលដែលគាំទ្រវា និងសេចក្តីសន្និដ្ឋានដែលឆ្លើយនឹងសំណួរ។ គូសធីកអ្វីដែលមាន។ នេះសម្រាប់ការពិភាក្សា ហើយមិនប៉ះពាល់ដល់ផ្កាយរបស់ប្អូនទេ។',
  // engine.js: thinking-skill labels
  'Spot the error': 'រកកំហុស',
  'Explain your thinking': 'ពន្យល់ពីការគិតរបស់ប្អូន',
  'Compare methods': 'ប្រៀបធៀបវិធីសាស្ត្រ',
  'Read the data': 'អានទិន្នន័យ',
  'Work it out together': 'ដោះស្រាយជាមួយគ្នា',
  'Around the world': 'ជុំវិញពិភពលោក',
  'Invent your own': 'បង្កើតលំហាត់ដោយខ្លួនឯង',
  'Does it make sense?': 'តើវាសមហេតុផលទេ?',
  // explorer.js
  'Explore': 'ស្វែងយល់',
  'Play with it': 'សាកលេងមើល',
  'Both {0}': 'ទាំងពីរ {0}',
  'School': 'សាលារៀន',
  'Graph': 'ក្រាប',
  'Track': 'ផ្លូវ',
  'Progress bar': 'របារវឌ្ឍនភាព',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isKm
  ? ['ពូកែណាស់!', 'ត្រូវហើយ!', 'គិតបានល្អណាស់!', 'អស្ចារ្យ! ប្អូនឆ្លើយត្រូវ!', 'ឆ្លាតណាស់!', 'ត្រឹមត្រូវ ធ្វើបានល្អណាស់!', 'ល្អណាស់! ត្រូវហើយ!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Super! You got it!', 'Brilliant!', 'Correct, great work!', 'Great job! Correct!'];
export const TRY = isKm
  ? ['មិនទាន់ត្រូវនៅឡើយទេ…', 'ជិតត្រូវហើយ! សាកម្តងទៀត។', 'អឺម ពិនិត្យម្តងទៀត។', 'ព្យាយាមបានល្អ! មើលតម្រុយ។']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
