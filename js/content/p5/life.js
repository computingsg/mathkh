// Grade 5 "Maths in Life": how the Tonle Sap lake grows every year, and the 24-hour clock.
import { svg, T, INK } from './draw.js';
import { dataTable } from '../../datatable.js';
import { isKm } from '../../i18n.js?v=20261224b';

// Drawing labels in the page's language. Khmer needs a Khmer typeface.
const say = (en, km) => (isKm ? km : en);
const W = (x, y, txt, o = {}) => T(x, y, txt, isKm ? { font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 700, ...o } : o);

const MONTHS = isKm ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] : ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DEPTH = [4, 3, 2, 1, 1, 2, 4, 6, 8, 9, 8, 6]; // invented, simplified readings in metres
function depthGraph() {
  const x0 = 46, y0 = 236, dx = 28, dy = 21, X = i => x0 + 16 + i * dx, Y = v => y0 - v * dy;
  let g = '';
  for (let v = 0; v <= 10; v++) g += `<path d="M${x0} ${Y(v)} H${x0 + 340}" stroke="#d5dbe5" stroke-width="1.2"/>` + T(x0 - 8, Y(v) + 5, v, { size: 13, anchor: 'end' });
  g += `<path d="M${x0} ${Y(10)} V${y0} H${x0 + 340}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<path d="M${DEPTH.map((v, i) => `${X(i)} ${Y(v)}`).join(' L')}" fill="none" stroke="#2f7fd6" stroke-width="3.5" stroke-linejoin="round"/>`;
  DEPTH.forEach((v, i) => { g += `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#fff" stroke="#2f7fd6" stroke-width="3"/>` + T(X(i), y0 + 20, MONTHS[i], { size: 14 }); });
  g += W(x0 + 170, 276, say('Month (January to December)', 'ខែ (មករា ដល់ ធ្នូ)'), { size: 13 }) + W(x0 + 170, 14, say('Depth of water (m)', 'ជម្រៅទឹក (m)'), { size: 13 });
  return svg('0 0 400 284', g, 'Line graph of water depth in metres for each month from January to December', 'style="max-width:460px"')
    + dataTable(['Month', 'Depth of water (m)'], DEPTH.map((v, i) => [MONTH_NAMES[i], v]));
}
// Two squares whose areas are in the ratio 2,500 : 16,000.
function lakeSquares() {
  const big = 150, small = big * Math.sqrt(2500 / 16000);
  const g = `<rect x="20" y="${170 - small}" width="${small}" height="${small}" fill="#4aa8ff" stroke="${INK}" stroke-width="2.5"/>` + W(20 + small / 2, 194, say('Dry season', 'រដូវប្រាំង'), { size: 14 }) + T(20 + small / 2 + 4, 212, '2,500 km²', { size: 14, fill: '#1f66b3' })
    + `<rect x="170" y="${170 - big}" width="${big}" height="${big}" fill="#8cc8ff" stroke="${INK}" stroke-width="2.5"/>` + W(245, 194, say('Rainy season', 'រដូវវស្សា'), { size: 14 }) + T(245, 212, '16,000 km²', { size: 14, fill: '#1f66b3' });
  return svg('-20 10 360 210', g, 'Two squares drawn to scale: a small one for the lake in the dry season and a large one for the lake in the rainy season', 'style="max-width:380px"');
}

const L4 = {
  id: 'p5L4',
  title: 'The Lake That Grows',
  intro: 'The <b>Tonle Sap</b> is Southeast Asia\'s largest lake, and it changes size every year. In the rainy season the Mekong River rises so high that the Tonle Sap River <b>flows backwards</b> and fills the lake. How much bigger does the lake get?',
  skills: ['Compare sizes using "how many times"', 'Read a line graph', 'Use averages, fractions and decimals with real measurements'],
  img: { src: 'img/p5/l4-banner.webp', alt: 'A floating village and fishing boats on the wide Tonle Sap lake in the rainy season' },
  explore: {
    setup: 'Kan and Safiyah visit a floating village. A fisher tells them that in the dry season the lake covers about <b>2,500 km²</b>. At the end of the rainy season it can cover about <b>16,000 km²</b>. How many times as large does it become?',
    img: { src: 'img/p5/l4-explore.webp', alt: 'Kan and Safiyah talking with a fisher on the deck of a floating house' },
    art: lakeSquares,
    steps: [
      { who: 'arjun', mood: 'think', text: 'I can subtract: 16,000 − 2,500 = <b>13,500 km²</b> more. But is that a lot for this lake?' },
      { who: 'aisyah', mood: 'think', text: '"How many times as large" means divide. 16,000 ÷ 2,500 is the same as 160 ÷ 25.' },
      { who: 'arjun', mood: 'happy', text: '160 ÷ 25 = <b>6.4</b>. The lake becomes more than 6 times as large!' },
      { who: 'leo', mood: 'teach', text: 'It gets deeper too. This graph shows a simple example: the water at one village post during a year.', art: depthGraph },
      { who: 'aisyah', mood: 'happy', text: 'The water is only 1 m deep in April and May, but 9 m in October. No wonder the houses float!' },
    ],
  },
  keys: [
    { title: 'How much more?', text: 'Subtract: 16,000 − 2,500 = 13,500 km² more.' },
    { title: 'How many times?', text: 'Divide: 16,000 ÷ 2,500 = 6.4 times.' },
    { title: 'Reading a line graph', text: 'Find the month along the bottom, go up to the line, then read across to the scale.' },
    { title: 'Average', text: 'Add all the values. Divide by how many values there are.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The graph shows the water at one village post. (The numbers are a simple example, not real readings.) How deep is the water in <b>August</b>? In how many months is the water <b>deeper than 5 m</b>?',
      art: depthGraph(),
      template: 'August: {0} m &nbsp;&nbsp; {1} months', blanks: [{ answer: 6, label: 'Depth in August' }, { answer: 5, label: 'Number of months' }],
      hint: 'August is the 8th month. Look for points above the line for 5.',
      solution: ['The point for August is at <b>6 m</b>.', 'August, September, October, November and December are above 5 m: <b>5</b> months.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Use the same graph. How much does the water <b>rise</b> from May to October?',
      art: depthGraph(),
      template: '{0} m', blanks: [{ answer: 8 }],
      hint: 'Read both depths, then subtract.',
      solution: ['May: 1 m. October: 9 m.', '9 − 1 = <b>8 m</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The Tonle Sap River joins the lake to the Mekong and is about <b>120 km</b> long. A boat travels <b>20 km</b> every hour. How long does the whole river take?',
      template: '{0} hours', blanks: [{ answer: 6 }],
      hint: 'How many groups of 20 are in 120?',
      solution: ['120 ÷ 20 = <b>6</b> hours'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write the dry-season area as a fraction of the rainy-season area, in its simplest form. (2,500 km² out of 16,000 km²)',
      template: '{f:0,1}', blanks: [{ answer: 5, label: 'Numerator' }, { answer: 32, label: 'Denominator' }],
      hint: 'Divide both numbers by 100 first. Then divide both by 5.',
      solution: ['[[f:2500/16000]] = [[f:25/160]] = <b>[[f:5/32]]</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Use the graph to find the <b>average</b> depth for the whole year.',
      art: depthGraph(),
      template: '{0} m', blanks: [{ answer: 4.5 }],
      hint: 'Add all 12 depths. The total is a multiple of 6.',
      solution: ['4 + 3 + 2 + 1 + 1 + 2 + 4 + 6 + 8 + 9 + 8 + 6 = 54', '54 ÷ 12 = <b>4.5 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A family lives in a <b>stilt house</b>. Its floor is <b>6.5 m</b> above the ground. The water around it is <b>4.8 m</b> deep and rises <b>0.4 m</b> more. How far is the water below the floor now?',
      template: '{0} m', blanks: [{ answer: 1.3 }],
      hint: 'Find the new depth of the water first.',
      solution: ['4.8 + 0.4 = 5.2 m', '6.5 − 5.2 = <b>1.3 m</b>'] },
    { id: 'g', level: 2, type: 'mcq', think: 'explain', prompt: 'Next to it is a <b>floating house</b>. Its floor is always 0.5 m above the water. When the water goes from 1 m deep to 9 m deep, what happens to the floor?',
      options: ['It stays 0.5 m above the lake bed.', 'It rises 8 m and is 9.5 m above the lake bed.', 'It rises 8.5 m and is 9 m above the lake bed.', 'It goes under the water.'], answer: 1,
      hint: 'The house goes up with the water. The gap of 0.5 m stays the same.',
      solution: ['Before: 1 + 0.5 = 1.5 m above the lake bed. After: 9 + 0.5 = 9.5 m.', '9.5 − 1.5 = 8, so <b>it rises 8 m and is 9.5 m above the lake bed</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At one post the water is <b>1 m</b> deep. It rises by the same amount every week and is <b>9 m</b> deep after <b>16 weeks</b>. After how many weeks is it <b>6 m</b> deep?',
      template: '{0} weeks', blanks: [{ answer: 10 }],
      hint: 'How much does the water rise in one week?',
      solution: ['It rises 9 − 1 = 8 m in 16 weeks. That is 8 ÷ 16 = 0.5 m each week.', 'To reach 6 m it must rise 5 m: 5 ÷ 0.5 = <b>10</b> weeks'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A family catches <b>45 kg</b> of fish. They keep [[f:1/5]] of it to eat and make <b>prahok</b> (fermented fish paste) from [[f:1/4]] of the <b>rest</b>. They sell what is left for <b>8,000 riel</b> per kilogram. How much money do they get?',
      template: '{0} riel', blanks: [{ answer: 216000 }],
      hint: 'Work in steps: keep, then rest, then prahok, then sell.',
      solution: ['They keep 45 ÷ 5 = 9 kg, so 36 kg is left.', 'Prahok: 36 ÷ 4 = 9 kg. To sell: 36 − 9 = 27 kg.', '27 × 8,000 = <b>216,000 riel</b>'] },
  ],
  adult: '<b>Syllabus link:</b> line graphs and averages are MoEYS Grade 5 content, together with decimals and fractions. "How many times as large" leads towards ratio.<br><b>About the numbers:</b> the lake\'s size changes from year to year. Estimates for the dry season are about 2,500 to 3,000 km², and up to about 16,000 km² in a very wet year. The river really does change direction. The monthly graph and the fish price are made up to give simple numbers.<br><b>Common mistakes:</b> subtracting when the question asks "how many times"; reading the wrong month; taking [[f:1/4]] of all the fish instead of the rest.<br><b>Tip:</b> ask an older relative how high the water came near your home in different years, and draw a graph together.',
};

// ---------- p5L5: the 24-hour clock ----------
// Words in these drawings and tables get their Khmer from js/i18n/labels.js.
const pad = n => String(n).padStart(2, '0');
function dayBar(marks = []) {
  const x0 = 22, w = 18, X = h => x0 + h * w;
  let g = `<rect x="${x0}" y="44" width="${12 * w}" height="30" fill="#ffe3a3" stroke="${INK}" stroke-width="2"/><rect x="${X(12)}" y="44" width="${12 * w}" height="30" fill="#b9c8f5" stroke="${INK}" stroke-width="2"/>`;
  g += T(X(6), 64, 'morning (a.m.)', { size: 14 }) + T(X(18), 64, 'afternoon and night (p.m.)', { size: 14 });
  for (let h = 0; h <= 24; h += 3) g += `<path d="M${X(h)} 74 V82" stroke="${INK}" stroke-width="2"/>` + T(X(h), 98, h, { size: 14 });
  marks.forEach(([h, m]) => { const x = X(h + m / 60); g += `<path d="M${x} 44 l-7 -12 h14 Z" fill="#e0483e" stroke="${INK}" stroke-width="1.5"/>` + T(x, 26, `${pad(h)}:${pad(m)}`, { size: 14, fill: '#b3261e' }); });
  return svg('0 8 476 98', g, 'A day drawn as a bar from 0 to 24 hours. The first half is a.m. and the second half is p.m.', 'style="max-width:480px"');
}
const pairTable = () => `<table class="tbl"><thead><tr><th>12-hour clock</th><th>24-hour clock</th></tr></thead><tbody><tr><td>12:00 midnight</td><td>00:00</td></tr><tr><td>4:48 in the morning</td><td>04:48</td></tr><tr><td>12:00 noon</td><td>12:00</td></tr><tr><td>1:00 in the afternoon</td><td>13:00</td></tr><tr><td>10:17 at night</td><td>22:17</td></tr></tbody></table>`;
const busTable = () => `<table class="tbl"><thead><tr><th>Bus</th><th>Leaves Phnom Penh</th><th>Reaches Siem Reap</th></tr></thead><tbody>${[['A', '07:45', '13:45'], ['B', '12:30', '18:45'], ['C', '22:30', '04:45'], ['D', '23:30', '05:15']].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`;

const L5 = {
  id: 'p5L5',
  title: 'The Minute the New Year Arrives',
  intro: 'Khmer New Year does not begin at midnight. Every year, the experts who make the Khmer calendar work out the exact <b>minute</b> when the New Year angel arrives. In 2024 it was <b>10:17 at night</b>. In 2025 it was <b>4:48 in the morning</b>. How can we write such times so that nobody mixes up morning and night?',
  skills: ['Change between 12-hour and 24-hour time', 'Find how long something takes, even past midnight', 'Read a bus timetable'],
  img: { src: 'img/p5/l5-banner.webp', alt: 'A Cambodian family beside a New Year offering table at night, looking up at a star lantern' },
  explore: {
    setup: 'In 2024 the New Year arrived on 13 April at <b>10:17 p.m.</b> In 2025 it arrived on 14 April at <b>4:48 a.m.</b> Dara and Sophea want to write both times with the <b>24-hour clock</b>. Then they will find how many hours and minutes there are from 10:17 p.m. to 4:48 the next morning.',
    img: { src: 'img/p5/l5-explore.webp', alt: 'Dara and Sophea waiting with their grandmother at a bus station at night' },
    art: () => dayBar([[4, 48], [22, 17]]),
    steps: [
      { who: 'weiming', mood: 'think', text: 'A day has 24 hours. The 24-hour clock counts them all, from 00:00 to 23:59. It does not start again after noon.' },
      { who: 'chloe', mood: 'happy', text: 'So 10:17 p.m. is 10 + 12 = 22 hours: <b>22:17</b>. And 4:48 a.m. is <b>04:48</b>.' },
      { who: 'leo', mood: 'teach', text: 'Take care at 12! Midnight is <b>00:00</b> and noon is <b>12:00</b>.', art: pairTable },
      { who: 'weiming', mood: 'think', text: 'From 22:17 to 04:48 goes past midnight. I will stop at midnight first. 22:17 → 23:00 is 43 minutes, and 23:00 → 24:00 is 1 hour. That makes 1 h 43 min.' },
      { who: 'chloe', mood: 'happy', text: 'After midnight there are 4 h 48 min more. 1 h 43 min + 4 h 48 min = 5 h 91 min = <b>6 h 31 min</b>.' },
    ],
  },
  keys: [
    { title: 'Afternoon and night', text: 'From 1:00 p.m., add 12 to the hour: 3:25 p.m. → 15:25.' },
    { title: 'Back to p.m.', text: 'If the hour is 13 or more, take away 12: 18:30 → 6:30 p.m.' },
    { title: 'Take care at 12', text: '12:15 a.m. is 00:15. 12:15 p.m. is 12:15.' },
    { title: 'Past midnight', text: 'Count up to 24:00 first. Then add the time after midnight.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write these times with the <b>24-hour clock</b>.',
      template: '3:25 p.m. = {0} : {1} &nbsp;&nbsp; 9:40 p.m. = {2} : {3}', blanks: [{ answer: 15, label: 'Hour' }, { answer: 25, label: 'Minutes' }, { answer: 21, label: 'Hour' }, { answer: 40, label: 'Minutes' }],
      hint: 'Add 12 to the hour. The minutes do not change.',
      solution: ['3 + 12 = 15, so 3:25 p.m. = <b>15:25</b>.', '9 + 12 = 21, so 9:40 p.m. = <b>21:40</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A TV programme starts at <b>18:30</b>. Write this time with the <b>12-hour clock</b>.',
      template: '{0} : {1} in the evening', blanks: [{ answer: 6, label: 'Hour' }, { answer: 30, label: 'Minutes' }],
      hint: '18 is more than 12. Take away 12.',
      solution: ['18 − 12 = 6, so 18:30 = <b>6:30 p.m.</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A phone shows <b>00:15</b>. What time is it?',
      options: ['15 minutes after midnight', '15 minutes after noon', '15 minutes before midnight', '1:15 in the morning'], answer: 0,
      hint: 'A new day starts at 00:00.',
      solution: ['00:00 is midnight. 00:15 is <b>15 minutes after midnight</b>, or 12:15 a.m.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Use this bus timetable. How long does <b>bus B</b> take to reach Siem Reap?',
      art: busTable(),
      template: '{0} h {1} min', blanks: [{ answer: 6, label: 'Hours' }, { answer: 15, label: 'Minutes' }],
      hint: '12:30 → 18:30 → 18:45',
      solution: ['12:30 to 18:30 is 6 hours. 18:30 to 18:45 is 15 minutes.', 'Bus B takes <b>6 h 15 min</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>Bus D</b> travels at night. How long does it take?',
      art: busTable(),
      template: '{0} h {1} min', blanks: [{ answer: 5, label: 'Hours' }, { answer: 45, label: 'Minutes' }],
      hint: 'How long is it from 23:30 to midnight? How long from midnight to 05:15?',
      solution: ['23:30 to 24:00 is 30 minutes. 00:00 to 05:15 is 5 h 15 min.', '30 min + 5 h 15 min = <b>5 h 45 min</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Sophea\'s family wants to be at <b>Angkor Wat</b> at <b>05:00</b> to wait for the sunrise. The tuk-tuk ride takes <b>35 minutes</b>. They need <b>40 minutes</b> to get ready. When must they wake up?',
      template: '{0} : {1}', blanks: [{ answer: 3, label: 'Hour' }, { answer: 45, label: 'Minutes' }],
      hint: 'Work backwards from 05:00.',
      solution: ['They must leave at 05:00 − 35 min = 04:25.', '04:25 − 40 min = <b>03:45</b>'] },
    { id: 'g', level: 2, type: 'mcq', think: 'explain', prompt: 'Bus C leaves at <b>22:30</b> and arrives at <b>04:45</b>. Dara says, "22:30 − 04:45 is 17 h 45 min, so the trip takes 17 h 45 min." What is wrong?',
      art: busTable(),
      options: ['Nothing. He is right.', 'He found the time from 04:45 to 22:30 on the same day. The trip takes 6 h 15 min.', 'He should add the two times. The trip takes 27 h 15 min.', 'He should change 22:30 to 10:30 first. The trip takes 5 h 45 min.'], answer: 1,
      hint: 'The bus arrives on the next day. How long is it to midnight?',
      solution: ['22:30 to 24:00 is 1 h 30 min. 00:00 to 04:45 is 4 h 45 min. Together that is 6 h 15 min.', 'Dara found the <b>rest</b> of the day: 24 h − 6 h 15 min = 17 h 45 min.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A New Year concert starts at <b>21:45</b> and lasts <b>155 minutes</b>. When does it end? Use the 24-hour clock.',
      template: '{0} : {1}', blanks: [{ answer: 0, label: 'Hour' }, { answer: 20, label: 'Minutes' }],
      hint: '155 minutes = 2 h 35 min. How long is it to midnight?',
      solution: ['21:45 to 24:00 is 2 h 15 min, which is 135 minutes.', '155 − 135 = 20 minutes after midnight. The concert ends at <b>00:20</b> on the next day.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Grandpa\'s old clock <b>loses 2 minutes every hour</b>. He sets it to the right time at <b>08:00</b>. What will it show when the right time is <b>20:00</b> on the same day? Use the 24-hour clock.',
      template: '{0} : {1}', blanks: [{ answer: 19, label: 'Hour' }, { answer: 36, label: 'Minutes' }],
      hint: 'How many hours pass? How many minutes does the clock lose?',
      solution: ['08:00 to 20:00 is 12 hours. The clock loses 12 × 2 = 24 minutes.', '20:00 − 24 min = <b>19:36</b>'] },
  ],
  adult: '<b>Syllabus link:</b> changing between 12-hour and 24-hour time is MoEYS Grade 5 content.<br><b>About the New Year:</b> the reported times were 13 April 2024 at 10:17 p.m., 14 April 2025 at 4:48 a.m. and 14 April 2026 at 10:48 a.m. From 2025 to 2026 the time moved 6 hours later, because the year used in this calendar is about a quarter of a day longer than 365 days. The bus timetable is a made-up example, but real buses take about as long.<br><b>Common mistakes:</b> writing 12:15 a.m. as 12:15; subtracting the times when a trip goes past midnight; forgetting that 60 minutes, not 100, make an hour.<br><b>Tip:</b> set a phone to 24-hour time for a week. Ask your child to say each time in the other way.',
};

export default { p5L4: L4, p5L5: L5 };
