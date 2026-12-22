// Grade 3 "Maths in Life": squares in a checked krama.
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

export default { p3L5: L5 };
