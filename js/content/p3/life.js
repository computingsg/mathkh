// Grade 3 "Maths in Life": squares in a checked krama, timetables, chance.
// The words in the p3L6 and p3L7 drawings and tables get their Khmer from js/i18n/labels.js.
import { svg, T, INK } from './draw.js';

const DARK = '#c62f2f', MIX = '#ee9a94', WHITE = '#fffdf8';
// A checked cloth. Stripes going down and stripes going across both alternate red, white, starting with red.
function krama(cols, rows, { s = 34, marks = true, label = '' } = {}) {
  const x0 = marks ? 28 : 8, y0 = marks ? 28 : 8;
  let g = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const red = (r % 2 === 0) + (c % 2 === 0);
    g += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${[WHITE, MIX, DARK][red]}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  if (marks) {
    for (let c = 0; c < cols; c++) g += `<rect x="${x0 + c * s + 5}" y="8" width="${s - 10}" height="14" rx="4" fill="${c % 2 ? WHITE : DARK}" stroke="${INK}" stroke-width="1.5"/>`;
    for (let r = 0; r < rows; r++) g += `<rect x="8" y="${y0 + r * s + 5}" width="14" height="${s - 10}" rx="4" fill="${r % 2 ? WHITE : DARK}" stroke="${INK}" stroke-width="1.5"/>`;
  }
  const W = x0 + cols * s + 8, H = y0 + rows * s + 8;
  return svg(`0 0 ${W} ${H}`, g, label || `Checked cloth with ${cols} stripes going down and ${rows} stripes going across`, `style="max-width:${Math.min(W * 1.25, 380)}px"`);
}

const STRIPE = { R: '#c62f2f', W: WHITE, B: '#3b6fc4' };
function stripes(seq) {
  let g = '';
  [...seq].forEach((k, i) => {
    g += `<rect x="${8 + i * 36}" y="8" width="36" height="60" fill="${STRIPE[k]}" stroke="${INK}" stroke-width="2"/>` + T(26 + i * 36, 88, i + 1, { size: 15 });
  });
  return svg(`0 0 ${seq.length * 36 + 16} 98`, g, 'Coloured stripes in a repeating pattern', 'style="max-width:380px"');
}

const L5 = {
  id: 'p3L5',
  title: 'The Squares in a Krama',
  intro: 'The <b>krama</b> is Cambodia\'s checked cotton scarf. A weaver crosses coloured threads going <b>down</b> with coloured threads going <b>across</b>, and squares appear. If you know the stripes, you can work out every square with multiplication.',
  skills: ['Multiply rows and columns', 'Continue a repeating pattern', 'Count one colour without counting every square'],
  img: { src: 'img/p3/l5-banner.webp', alt: 'A weaver making a red and white krama on a wooden loom under a stilt house' },
  explore: {
    setup: 'Sophea and Safiyah visit a weaver. Her small sample has <b>6 stripes going down</b> and <b>4 stripes going across</b>. Both start with red, then white, red, white and so on. How many squares are there, and how many are dark red?',
    img: { src: 'img/p3/l5-explore.webp', alt: 'A weaver holding up a checked krama for Sophea and Safiyah to look at' },
    art: () => krama(6, 4),
    steps: [
      { who: 'chloe', mood: 'think', text: 'There are 4 rows with 6 squares in each row. 4 × 6 = <b>24 squares</b>.' },
      { who: 'aisyah', mood: 'think', text: 'But I see three colours: dark red, pink and white. She only used red and white threads!' },
      { who: 'leo', mood: 'teach', text: 'Red crossing red looks <b>dark red</b>. White crossing white is <b>white</b>. Red crossing white looks <b>pink</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'So dark red needs a red stripe going down <b>and</b> a red stripe going across. There are 3 red stripes down and 2 across: 3 × 2 = <b>6 dark red squares</b>.' },
      { who: 'chloe', mood: 'happy', text: 'White is also 3 × 2 = 6. The rest are pink: 24 − 6 − 6 = <b>12</b>. Half of the krama is pink!' },
    ],
  },
  keys: [
    { title: 'All the squares', text: 'Stripes going down × stripes going across = number of squares.' },
    { title: 'One colour only', text: 'Dark red squares = red stripes going down × red stripes going across.' },
    { title: 'Repeating patterns', text: 'Find the part that repeats. Divide by its length and use the remainder.' },
    { title: 'Check with the total', text: 'Dark red + white + pink must equal all the squares.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A piece of krama has <b>8</b> stripes going down and <b>5</b> stripes going across. How many squares does it have?',
      template: '{0} squares', blanks: [{ answer: 40 }],
      hint: 'There are 5 rows of 8 squares.',
      solution: ['8 × 5 = <b>40</b> squares'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at this piece of krama. How many squares are <b>dark red</b>?',
      art: krama(4, 4),
      template: '{0} squares', blanks: [{ answer: 4 }],
      hint: 'There are 2 red stripes going down and 2 red stripes going across.',
      solution: ['2 × 2 = <b>4</b> dark red squares'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A weaver repeats the stripes <b>red, white, blue</b>. Which colour is the <b>10th</b> stripe?',
      art: stripes('RWBRWB'),
      options: ['Red', 'White', 'Blue'], answer: 0,
      hint: 'The pattern repeats every 3 stripes. What is 10 ÷ 3?',
      solution: ['10 ÷ 3 = 3 remainder 1.', 'The 10th stripe is the first one in a new group, so it is <b>red</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A krama is <b>150 cm</b> long. Every stripe is <b>5 cm</b> wide. How many stripes fit along its length?',
      template: '{0} stripes', blanks: [{ answer: 30 }],
      hint: '15 tens ÷ 5',
      solution: ['150 ÷ 5 = <b>30</b> stripes'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A cloth has <b>8</b> stripes going down and <b>6</b> going across. Both take turns: red, white, red, white… How many squares are dark red, and how many are pink?',
      template: 'Dark red: {0} &nbsp;&nbsp; Pink: {1}', blanks: [{ answer: 12, label: 'Dark red' }, { answer: 24, label: 'Pink' }],
      hint: 'There are 4 red stripes going down and 3 red stripes going across.',
      solution: ['Dark red: 4 × 3 = <b>12</b>. White is also 4 × 3 = 12.', 'All squares: 8 × 6 = 48. Pink: 48 − 12 − 12 = <b>24</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A weaver sews a gold thread around the edge of a cloth that is <b>10 squares long</b> and <b>6 squares wide</b>. How many squares touch the edge?',
      template: '{0} squares', blanks: [{ answer: 28 }],
      hint: 'Take away the squares in the middle: 8 long and 4 wide.',
      solution: ['All squares: 10 × 6 = 60. Middle squares: 8 × 4 = 32.', '60 − 32 = <b>28</b> squares'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The stripes on another krama repeat <b>red, white, white</b>. How many of the first <b>20</b> stripes are red?',
      art: stripes('RWWRWW'),
      template: '{0} stripes', blanks: [{ answer: 7 }],
      hint: 'How many full groups of 3 are in 20? What colour comes next?',
      solution: ['20 ÷ 3 = 6 remainder 2. Six full groups have 6 red stripes.', 'The next 2 stripes are red and white, so there is 1 more red: 6 + 1 = <b>7</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'This cloth has <b>5</b> stripes going down and <b>5</b> going across. Both start and end with red. How many squares of each colour are there?',
      art: krama(5, 5, { s: 30 }),
      template: 'Dark red: {0} &nbsp;&nbsp; White: {1} &nbsp;&nbsp; Pink: {2}', blanks: [{ answer: 9, label: 'Dark red' }, { answer: 4, label: 'White' }, { answer: 12, label: 'Pink' }],
      hint: 'There are 3 red stripes and 2 white stripes each way.',
      solution: ['Dark red: 3 × 3 = <b>9</b>. White: 2 × 2 = <b>4</b>.', 'Pink: 25 − 9 − 4 = <b>12</b>'] },
    { id: 'i', level: 3, type: 'blanks', think: 'create', prompt: 'A weaver wants a cloth with exactly <b>36</b> squares. It must have at least 2 rows, and more columns than rows. How many different sizes can she choose from?',
      template: '{0} sizes', blanks: [{ answer: 3 }],
      hint: 'Which pairs of numbers multiply to 36?',
      solution: ['2 × 18, 3 × 12 and 4 × 9 all work. In 6 × 6 the rows and columns are equal, so it does not fit.', 'She can choose from <b>3</b> sizes.'] },
  ],
  adult: '<b>Syllabus link:</b> multiplication and division facts, remainders and patterns are MoEYS Grade 3 content. Counting one colour by multiplying is enrichment, and it prepares pupils for area.<br><b>About the krama:</b> UNESCO added Cambodia\'s krama to its list of living heritage in 2024. It is used as a scarf, a belt, a blanket and even a hammock for a baby. A real krama has many fine threads and more kinds of pattern than these simple drawings show.<br><b>Common mistakes:</b> thinking that dark red and pink always have the same number of squares; counting the corner squares twice in question f.<br><b>Tip:</b> look for a krama at home. Find the part of the pattern that repeats, then count how many times it repeats.',
};

// ---------- p3L6: timetables ----------
const table = (head, rows, cls = '') => `<table class="tbl${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
const DAY = [['7:00', '7:40', 'Khmer'], ['7:40', '8:20', 'Maths'], ['8:20', '8:40', 'Break'], ['8:40', '9:20', 'Science'], ['9:20', '10:00', 'Khmer'], ['10:00', '10:20', 'Break'], ['10:20', '11:00', 'Art']];
const dayTable = () => table(['Lesson', 'Starts', 'Ends'], DAY.map(([a, b, s]) => [s, a, b]));
const WEEK = {
  Mon: ['Khmer', 'Maths', 'Science', 'Khmer', 'Art'],
  Tue: ['Maths', 'Khmer', 'Khmer', 'Social', 'PE'],
  Wed: ['Khmer', 'Maths', 'Khmer', 'Science', 'Art'],
  Thu: ['Maths', 'Khmer', 'Social', 'Maths', 'PE'],
  Fri: ['Khmer', 'Khmer', 'Maths', 'Science', 'PE'],
};
const weekTable = () => table(['Day', '1', '2', '3', '4', '5'], Object.entries(WEEK).map(([d, l]) => [d, ...l]), ' tight');
const vanTable = () => table(['Van', 'Leaves the village', 'Reaches the town'], [['A', '6:30', '8:00'], ['B', '7:15', '8:45'], ['C', '8:30', '10:15']]);

const L6 = {
  id: 'p3L6',
  title: 'A Morning at School',
  intro: 'In many Cambodian primary schools, two groups of pupils share the same classrooms. One group comes in the <b>morning</b> and the other comes in the <b>afternoon</b>. A <b>timetable</b> tells everyone where to be, and when.',
  skills: ['Read a timetable', 'Work out how long something takes', 'Use rows and columns to find facts'],
  img: { src: 'img/p3/l6-banner.webp', alt: 'Pupils in white shirts arriving at a Cambodian school while the morning group goes home' },
  explore: {
    setup: 'Kan goes to school in the morning. This is his class timetable for <b>Monday</b>. How long is one lesson? How long is Kan at school?',
    img: { src: 'img/p3/l6-explore.webp', alt: 'Kan and Safiyah looking at a chart on the classroom wall' },
    art: dayTable,
    steps: [
      { who: 'arjun', mood: 'think', text: 'Maths starts at 7:40 and ends at 8:20. How long is that? I can\'t just do 820 − 740!' },
      { who: 'leo', mood: 'teach', text: 'Right! An hour has <b>60</b> minutes, not 100. Go to the next full hour first, then go on.' },
      { who: 'arjun', mood: 'happy', text: 'From 7:40 to 8:00 is 20 minutes. From 8:00 to 8:20 is 20 more. The lesson is <b>40 minutes</b> long.' },
      { who: 'aisyah', mood: 'think', text: 'School starts at 7:00 and ends at 11:00. That is <b>4 hours</b>.' },
      { who: 'leo', mood: 'teach', text: 'Let\'s check. There are 5 lessons of 40 minutes: 200 minutes. The 2 breaks are 20 minutes each: 40 minutes. 200 + 40 = <b>240 minutes</b> = 4 hours ✓' },
    ],
  },
  keys: [
    { title: 'Read across', text: 'Find the row you need. Then look across to the start and end times.' },
    { title: 'How long?', text: 'Count on to the next full hour, then count the rest. 7:40 → 8:00 → 8:20 is 20 + 20 = 40 minutes.' },
    { title: '60, not 100', text: '1 hour = 60 minutes. So 90 minutes = 1 hour 30 minutes.' },
    { title: 'Between two times', text: 'At 9:00 you are inside the lesson that starts at 8:40 and ends at 9:20.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Look at the Monday timetable. When does <b>Art</b> start?',
      art: dayTable(),
      template: '{0} : {1}', blanks: [{ answer: 10, label: 'Hour' }, { answer: 20, label: 'Minutes' }],
      hint: 'Find Art in the first column. Then look across.',
      solution: ['The row for Art shows that it starts at <b>10:20</b> and ends at 11:00.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'What is Kan\'s class doing at <b>9:00</b> on Monday?',
      art: dayTable(),
      options: ['Maths', 'Break', 'Science', 'Khmer'], answer: 2,
      hint: 'Which row starts before 9:00 and ends after 9:00?',
      solution: ['Science starts at 8:40 and ends at 9:20. 9:00 is between these times, so the class is learning <b>Science</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many minutes of <b>break</b> does the class have on Monday altogether?',
      art: dayTable(),
      template: '{0} minutes', blanks: [{ answer: 40 }],
      hint: 'There are two breaks.',
      solution: ['8:20 to 8:40 is 20 minutes. 10:00 to 10:20 is 20 minutes.', '20 + 20 = <b>40</b> minutes'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This table shows the <b>5 lessons</b> of each day in one week. How many <b>Maths</b> lessons are there? How many <b>more Khmer</b> lessons than Maths lessons are there?',
      art: weekTable(),
      template: 'Maths: {0} &nbsp;&nbsp; {1} more Khmer lessons', blanks: [{ answer: 6, label: 'Maths lessons' }, { answer: 3, label: 'How many more Khmer lessons' }],
      hint: 'Count one row at a time. One day has two Maths lessons.',
      solution: ['Maths: 1 + 1 + 1 + 2 + 1 = <b>6</b>', 'Khmer: 2 + 2 + 2 + 1 + 2 = 9. So there are 9 − 6 = <b>3</b> more.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Kan must bring his sports shoes on every day that has <b>PE</b>. Which days are they?',
      art: weekTable(),
      options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], answer: [1, 3, 4],
      hint: 'Look down the last column.',
      solution: ['PE is lesson 5 on <b>Tuesday, Thursday and Friday</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Safiyah\'s aunt goes to the town by van. She must be there <b>by 9:00</b>. She wants to leave as <b>late</b> as she can. Which van should she take?',
      art: vanTable(),
      options: ['Van A', 'Van B', 'Van C'], answer: 1,
      hint: 'First find the vans that reach the town before 9:00.',
      solution: ['Van A arrives at 8:00 and van B at 8:45. Van C arrives at 10:15, which is too late.', 'Van B leaves later than van A, so she should take <b>van B</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: '<b>Van C</b> makes the longest trip. How many <b>minutes</b> does it take?',
      art: vanTable(),
      template: '{0} minutes', blanks: [{ answer: 105 }],
      hint: '8:30 → 9:00 → 10:00 → 10:15',
      solution: ['8:30 to 9:00 is 30 minutes. 9:00 to 10:00 is 60 minutes. 10:00 to 10:15 is 15 minutes.', '30 + 60 + 15 = <b>105</b> minutes. Vans A and B take 90 minutes each.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The afternoon group starts at <b>1:00</b>. Its lessons and breaks have the same lengths and the same order as Kan\'s Monday. When does its <b>Science</b> lesson start?',
      art: dayTable(),
      template: '{0} : {1}', blanks: [{ answer: 2, label: 'Hour' }, { answer: 40, label: 'Minutes' }],
      hint: 'How long after the start of school does Kan\'s Science lesson begin?',
      solution: ['Kan starts at 7:00 and has Science at 8:40. That is 1 hour 40 minutes later.', '1:00 + 1 hour 40 minutes = <b>2:40</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A school wants <b>6 lessons</b> of <b>40 minutes</b> and <b>2 breaks</b> of <b>15 minutes</b>. School starts at <b>7:00</b>. When does it end?',
      template: '{0} : {1}', blanks: [{ answer: 11, label: 'Hour' }, { answer: 30, label: 'Minutes' }],
      hint: 'Find all the minutes first. Then change them into hours and minutes.',
      solution: ['Lessons: 6 × 40 = 240 minutes. Breaks: 2 × 15 = 30 minutes.', '240 + 30 = 270 minutes = 4 hours 30 minutes. 7:00 + 4 hours 30 minutes = <b>11:30</b>'] },
  ],
  adult: '<b>Syllabus link:</b> reading simple timetables is MoEYS Grade 3 content. Adding many minutes and changing them into hours goes a little further.<br><b>About the timetables:</b> many public primary schools teach about four hours a day, with one group in the morning and another in the afternoon. The school and van timetables here are made-up examples. Your child\'s school may use other times.<br><b>Common mistakes:</b> subtracting times like ordinary numbers (820 − 740 = 80); reading the wrong row; giving the end time instead of the start time.<br><b>Tip:</b> copy your child\'s real timetable onto paper. Take turns asking: "What are you doing at 9:30?"',
};

// ---------- p3L7: chance ----------
const COL = { r: '#e0483e', w: '#fffdf8', b: '#3b82d6', y: '#ffc94a' };
// A cloth bag with marbles. s is a string of colour letters.
function bag(s, x = 0, name = '') {
  let g = `<path d="M${x + 38} 30 Q${x + 4} 60 ${x + 10} 116 Q${x + 14} 150 ${x + 70} 150 Q${x + 126} 150 ${x + 130} 116 Q${x + 136} 60 ${x + 102} 30 Z" fill="#f3e3cf" stroke="${INK}" stroke-width="2.5"/><path d="M${x + 34} 30 H${x + 106}" stroke="#c62f2f" stroke-width="7" stroke-linecap="round"/>`;
  [...s].forEach((c, i) => {
    const row = Math.floor(i / 4), n = Math.min(4, s.length - row * 4);
    g += `<circle cx="${x + 70 + (i % 4 - (n - 1) / 2) * 25}" cy="${128 - row * 25}" r="11" fill="${COL[c]}" stroke="${INK}" stroke-width="2"/>`;
  });
  return g + (name ? T(x + 70, 172, name, { size: 16 }) : '');
}
const oneBag = (s, label) => svg('0 14 140 144', bag(s), label, 'style="max-width:170px"');
const threeBags = () => svg('0 14 440 166', bag('rrrwww', 0, 'Bag A') + bag('rrrrrw', 150, 'Bag B') + bag('rrwwww', 300, 'Bag C'), 'Three bags of six marbles. Bag A: 3 red, 3 white. Bag B: 5 red, 1 white. Bag C: 2 red, 4 white', 'style="max-width:440px"');
function chanceLine() {
  const words = [['Impossible', '#d9dee8'], ['Unlikely', '#a9d8ff'], ['Equal chance', '#ffd98a'], ['Likely', '#a8e6c1'], ['Certain', '#3dbb6b']];
  let g = `<path d="M44 34 H436" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  words.forEach(([w, c], i) => { g += `<circle cx="${44 + i * 98}" cy="34" r="13" fill="${c}" stroke="${INK}" stroke-width="2.5"/>` + T(44 + i * 98, 70, w, { size: 14 }); });
  return svg('0 10 480 72', g, 'A line from impossible, through unlikely, equal chance and likely, to certain', 'style="max-width:480px"');
}
// One small calendar per month, side by side in pairs. The rainy days (blue) are spread evenly through the month.
const RAIN = [['January', 1, 31], ['May', 14, 31], ['September', 22, 30], ['December', 3, 31]];
const rainDays = (x, y, wet, days, perRow = 7) => Array.from({ length: days }, (_, d) => `<rect x="${x + (d % perRow) * 18}" y="${y + Math.floor(d / perRow) * 18}" width="16" height="16" rx="3" fill="${Math.floor((d + 1) * wet / days) > Math.floor(d * wet / days) ? COL.b : COL.w}" stroke="${INK}" stroke-width="1.5"/>`).join('');
const rainCalendars = () => svg('0 0 320 306', RAIN.map(([m, wet, days], i) => {
  const x = 18 + (i % 2) * 158, y = 28 + Math.floor(i / 2) * 154;
  return T(x + 62, y - 10, m, { size: 16 }) + rainDays(x, y, wet, days) + T(x + 62, y + 108, `${wet} of ${days} days`, { size: 16 });
}).join(''), `Four calendars with the rainy days coloured blue. ${RAIN.map(([m, wet, days]) => `${m}: ${wet} of ${days} days`).join('. ')}`, 'style="max-width:380px"');
const twoRecords = () => svg('0 0 300 126', [['Village A', 4, 5], ['Village B', 5, 10]].map(([v, wet, days], i) => T(52, 34 + i * 60, v, { size: 16 }) + rainDays(108, 20 + i * 60, wet, days, 10)).join(''), 'Two rows of days with the rainy days coloured blue. Village A: 4 of 5 days. Village B: 5 of 10 days', 'style="max-width:380px"');

const L7 = {
  id: 'p3L7',
  title: 'Will It Rain Today?',
  intro: 'In September, many people in Cambodia keep a raincoat on their motorbike. In January, they leave it at home. Nobody knows exactly when it will rain, but we can say how <b>likely</b> it is. Maths has words for this.',
  skills: ['Use the words certain, likely, unlikely and impossible', 'Compare chances by counting', 'Use a table to decide what is likely'],
  img: { src: 'img/p3/l7-banner.webp', alt: 'Children and motorbike riders hurrying through heavy rain on a Cambodian street' },
  explore: {
    setup: 'Sophea puts <b>6 red</b> marbles and <b>2 white</b> marbles in a cloth bag. Dara closes his eyes and takes out one. Which colour do you think he will get?',
    img: { src: 'img/p3/l7-explore.webp', alt: 'Dara with his eyes closed, reaching into a cloth bag that Sophea holds' },
    art: () => oneBag('rrrrrrww', 'A bag with 6 red marbles and 2 white marbles'),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I think I will get red. There are more red marbles than white ones.' },
      { who: 'chloe', mood: 'think', text: 'But it could be white. There are 2 white marbles, so white <b>can</b> happen.' },
      { who: 'leo', mood: 'teach', text: 'You are both right! Red is <b>likely</b> and white is <b>unlikely</b>. "Unlikely" does not mean "never".', art: chanceLine },
      { who: 'weiming', mood: 'happy', text: 'There are no blue marbles, so blue is <b>impossible</b>. And getting red or white is <b>certain</b>!' },
      { who: 'chloe', mood: 'happy', text: 'If I add 4 more white marbles, there will be 6 of each. Then red and white have an <b>equal chance</b>.' },
    ],
  },
  keys: [
    { title: 'Certain and impossible', text: '<b>Certain</b>: it must happen. <b>Impossible</b>: it cannot happen.' },
    { title: 'Likely and unlikely', text: '<b>Likely</b>: it happens more often than not. <b>Unlikely</b>: it can happen, but not often.' },
    { title: 'Count to compare', text: 'More red than white in one bag? Then red is more likely. Comparing two bags? Count <b>all</b> the marbles in each bag too.' },
    { title: 'No memory', text: 'If you put the marble back, the next turn is just like the first. The bag does not remember.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these is <b>impossible</b>?',
      options: ['It rains in Phnom Penh in September.', 'You roll one ordinary dice, numbered 1 to 6, and get 7.', 'Next week has a Sunday.', 'Someone in your class has a birthday in May.'], answer: 1,
      hint: 'Impossible means it can never happen.',
      solution: ['An ordinary dice shows only 1, 2, 3, 4, 5 or 6. <b>Getting 7 is impossible.</b>', 'The other three can happen. One of them, Sunday next week, is even certain.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'You take one marble from this bag without looking. Getting a <b>white</b> marble is …',
      art: oneBag('rrrrrrrw', 'A bag with 7 red marbles and 1 white marble'),
      options: ['certain', 'likely', 'unlikely', 'impossible'], answer: 2,
      hint: 'How many white marbles are there? How many red ones?',
      solution: ['There is 1 white marble and there are 7 red ones. White can happen, but it is <b>unlikely</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You want a <b>red</b> marble. Each bag has 6 marbles. Which bag should you choose?',
      art: threeBags(),
      options: ['Bag A', 'Bag B', 'Bag C'], answer: 1,
      hint: 'Count the red marbles in each bag.',
      solution: ['All the bags have 6 marbles. Bag A has 3 red, bag B has 5 red and bag C has 2 red.', '<b>Bag B</b> gives the best chance of red.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'A pupil coloured the <b>rainy days</b> blue in four months. (The numbers are a made-up example.) We pick one day from each month without looking. Which month gives the <b>best chance</b> of picking a rainy day?',
      art: rainCalendars(),
      options: ['January', 'May', 'September', 'December'], answer: 2,
      hint: 'Look at the rainy days and at all the days in the month. Which month is the most blue?',
      solution: ['Rainy days out of all the days: January 1 of 31, May 14 of 31, September 22 of 30, December 3 of 31.', 'In September more than half of the days are rainy. In the other months less than half are rainy. <b>September</b> gives the best chance.'] },
    { id: 'j', level: 2, type: 'mcq', think: 'explain', prompt: 'Village A wrote down the weather for <b>5</b> days, and <b>4</b> of them had rain. Village B wrote it down for <b>10</b> days, and <b>5</b> of them had rain. We pick one day from each record without looking. Which record gives the better chance of a rainy day?',
      art: twoRecords(),
      options: ['Village A', 'Village B', 'The chances are equal.'], answer: 0,
      hint: 'Do not only count the blue squares. Is half of each row blue, or more than half?',
      solution: ['Village A: 4 of 5 days had rain. That is more than half. Only 1 day was dry.', 'Village B: 5 of 10 days had rain. That is exactly half.', 'Village B has more rainy days, but <b>Village A</b> gives the better chance.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A dice has the numbers 1 to 6. How many of the 6 numbers are <b>more than 4</b>? How many are <b>4 or less</b>?',
      template: 'More than 4: {0} &nbsp;&nbsp; 4 or less: {1}', blanks: [{ answer: 2, label: 'More than 4' }, { answer: 4, label: '4 or less' }],
      hint: 'Write the six numbers and draw a ring around those more than 4.',
      solution: ['More than 4: 5 and 6, so <b>2</b> numbers.', '4 or less: 1, 2, 3 and 4, so <b>4</b> numbers. "4 or less" is more likely.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A bag has <b>9 blue</b> marbles and <b>4 yellow</b> marbles. How many yellow marbles must you add so that blue and yellow have an <b>equal chance</b>?',
      template: '{0} yellow marbles', blanks: [{ answer: 5 }],
      hint: 'Equal chance means the same number of each colour.',
      solution: ['9 − 4 = <b>5</b>. Now there are 9 blue and 9 yellow marbles.'] },
    { id: 'g', level: 2, type: 'mcq', think: 'explain', prompt: 'A bag has 5 red and 5 blue marbles. Dara mixes them well, takes one without looking and <b>puts it back</b>. He gets red three times in a row. What about his next turn?',
      art: oneBag('rrrrrbbbbb', 'A bag with 5 red marbles and 5 blue marbles'),
      options: ['It must be blue now.', 'It will be red again, because he is lucky.', 'Red and blue still have an equal chance.', 'Red is impossible now.'], answer: 2,
      hint: 'What is in the bag before his next turn?',
      solution: ['He put every marble back, so the bag still has 5 red and 5 blue marbles.', '<b>Red and blue still have an equal chance.</b> The bag does not remember.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A bag has <b>10</b> marbles. They are all red or blue. Getting blue is <b>possible</b>, but <b>less likely</b> than red. What is the <b>greatest</b> number of blue marbles in the bag?',
      template: '{0} blue marbles', blanks: [{ answer: 4 }],
      hint: 'Try 5 blue marbles. Is blue less likely than red?',
      solution: ['With 5 blue there are 5 red, and the chances are equal.', 'With 4 blue there are 6 red, so blue is less likely. The greatest number is <b>4</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A bag has <b>4 red</b> and <b>3 white</b> marbles. You take marbles without looking and do <b>not</b> put them back. How many must you take to be <b>certain</b> of getting at least one red?',
      art: oneBag('rrrrwww', 'A bag with 4 red marbles and 3 white marbles'),
      template: '{0} marbles', blanks: [{ answer: 4 }],
      hint: 'Think of the unluckiest case. Which marbles come out first?',
      solution: ['In the unluckiest case, the first 3 marbles are all white.', 'Then only red marbles are left, so the 4th must be red. You must take <b>4</b> marbles.'] },
  ],
  adult: '<b>Syllabus link:</b> the language of chance (certain, likely, unlikely, impossible) is MoEYS Grade 3 content. The last question looks ahead to "Think About the Worst Case" in Grade 5.<br><b>About the rain:</b> Cambodia\'s rainy season runs from about May to October, and September and October are usually the wettest months. The rainy-day numbers in questions 4 and 5 are made up.<br><b>Common mistakes:</b> choosing the biggest count without looking at the total (question 5); thinking that "unlikely" means "impossible"; thinking that after three reds a blue is "due".<br><b>Tip:</b> put coloured bottle caps in a krama. Mix the caps well and draw without looking. Guess before each turn, put the cap back, and keep a tally of 20 turns. Then play again <b>without</b> putting the caps back, as in the last question. What changes?',
};

export default { p3L5: L5, p3L6: L6, p3L7: L7 };
