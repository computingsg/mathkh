// Grade 5 "Maths in Life": how the Tonle Sap lake grows every year.
import { svg, T, INK } from './draw.js';
import { isKm } from '../../i18n.js';

// Drawing labels in the page's language. Khmer needs a Khmer typeface.
const say = (en, km) => (isKm ? km : en);
const W = (x, y, txt, o = {}) => T(x, y, txt, isKm ? { font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 700, ...o } : o);

const MONTHS = isKm ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] : ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const DEPTH = [4, 3, 2, 1, 1, 2, 4, 6, 8, 9, 8, 6]; // invented, simplified readings in metres
function depthGraph() {
  const x0 = 46, y0 = 236, dx = 28, dy = 21, X = i => x0 + 16 + i * dx, Y = v => y0 - v * dy;
  let g = '';
  for (let v = 0; v <= 10; v++) g += `<path d="M${x0} ${Y(v)} H${x0 + 340}" stroke="#d5dbe5" stroke-width="1.2"/>` + T(x0 - 8, Y(v) + 5, v, { size: 13, anchor: 'end' });
  g += `<path d="M${x0} ${Y(10)} V${y0} H${x0 + 340}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<path d="M${DEPTH.map((v, i) => `${X(i)} ${Y(v)}`).join(' L')}" fill="none" stroke="#2f7fd6" stroke-width="3.5" stroke-linejoin="round"/>`;
  DEPTH.forEach((v, i) => { g += `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#fff" stroke="#2f7fd6" stroke-width="3"/>` + T(X(i), y0 + 20, MONTHS[i], { size: 14 }); });
  g += W(x0 + 170, 276, say('Month (January to December)', 'ខែ (មករា ដល់ ធ្នូ)'), { size: 13 }) + W(x0 + 170, 14, say('Depth of water (m)', 'ជម្រៅទឹក (m)'), { size: 13 });
  return svg('0 0 400 284', g, 'Line graph of water depth in metres for each month from January to December', 'style="max-width:460px"');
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

export default { p5L4: L4 };
