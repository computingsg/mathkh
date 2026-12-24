// Grade 2 "Maths in Life": games played at Khmer New Year.
import { svg, T, INK } from './draw.js';
import { isKm } from '../../i18n.js?v=20261224c';

// Drawing labels in the page's language. Khmer needs a Khmer typeface.
const say = (en, km) => (isKm ? km : en);
const W = (x, y, txt, o = {}) => T(x, y, txt, isKm ? { font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 700, ...o } : o);

// A bay khom board: an end hole on each side and two rows of four holes. Counts are the seeds in each hole.
const SPOTS = { 4: [[-7, -7], [7, -7], [-7, 7], [7, 7]], 5: [[-9, -9], [9, -9], [0, 0], [-9, 9], [9, 9]] };
function board({ ends = 5, holes = 4, label = 'Bay khom board: 2 end holes with 5 seeds each and 8 small holes with 4 seeds each' } = {}) {
  let g = `<rect x="6" y="8" width="408" height="134" rx="60" fill="#c98b55" stroke="${INK}" stroke-width="3"/>`;
  const hole = (x, y, r, n) => {
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a5a30" stroke="${INK}" stroke-width="2.5"/>`;
    (SPOTS[n] || []).forEach(([dx, dy]) => { g += `<circle cx="${x + dx}" cy="${y + dy}" r="5" fill="#ffe9b3" stroke="${INK}" stroke-width="1.5"/>`; });
  };
  hole(48, 75, 29, ends); hole(372, 75, 29, ends);
  for (let i = 0; i < 4; i++) { hole(114 + i * 64, 44, 24, holes); hole(114 + i * 64, 106, 24, holes); }
  return svg('0 0 420 150', g, label, 'style="max-width:420px"');
}

function scoreTable() {
  const rows = [[say('Throw', 'លើកទី'), '1', '2', '3'], [say('Red team', 'ក្រុមក្រហម'), '3', '5', '4'], [say('Blue team', 'ក្រុមខៀវ'), '4', '4', '?']];
  let g = '';
  rows.forEach((r, i) => r.forEach((c, j) => {
    const w = j ? 62 : 120, x = j ? 126 + (j - 1) * 62 : 6, y = 6 + i * 40;
    g += `<rect x="${x}" y="${y}" width="${w}" height="40" fill="${i === 0 ? '#eef1f6' : i === 1 ? '#ffe3df' : '#e0f0ff'}" stroke="${INK}" stroke-width="2"/>` + W(x + w / 2, y + 26, c, { size: j ? 18 : 15 });
  }));
  return svg('0 0 318 132', g, 'Scores for three throws. Red team: 3, 5, 4. Blue team: 4, 4 and a missing score', 'style="max-width:320px"');
}

const L6 = {
  id: 'p2L6',
  title: 'Games at Khmer New Year',
  intro: 'In April, families all over Cambodia celebrate <b>Khmer New Year</b> with games: tug-of-war, throwing a rolled-up krama, tossing angkunh seeds, and the seed game <b>bay khom</b>. Every game needs maths, for making fair teams, counting seeds and keeping score.',
  skills: ['Count equal groups quickly', 'Share a total between two players', 'Compare scores'],
  img: { src: 'img/p2/l6-banner.webp', alt: 'Two rows of children playing chol chhoung, throwing a rolled-up krama, in a village at Khmer New Year' },
  explore: {
    setup: 'Dara and Chenda set up a <b>bay khom</b> board. They put <b>4 seeds</b> in each of the <b>8 small holes</b> and <b>5 seeds</b> in each of the <b>2 end holes</b>. How many seeds do they need?',
    img: { src: 'img/p2/l6-explore.webp', alt: 'Dara and Chenda playing a seed game on a long wooden board under a stilt house' },
    art: () => board(),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I could count every seed one by one, but that is slow. Let me look for equal groups.' },
      { who: 'chloe', mood: 'think', text: 'Each row has 4 small holes with 4 seeds in each hole: 4 × 4 = 16. There are two rows, so 16 + 16 = <b>32</b>.' },
      { who: 'weiming', mood: 'happy', text: 'The two end holes have 5 seeds each: 2 × 5 = <b>10</b>.' },
      { who: 'leo', mood: 'teach', text: '32 + 10 = <b>42 seeds</b>. Now check for fairness: half of 42 is 21, so if each player ends with 21 seeds, the game is a draw.' },
      { who: 'weiming', mood: 'happy', text: 'So I need at least <b>22 seeds</b> to win!' },
    ],
  },
  keys: [
    { title: 'Find equal groups', text: 'Look for holes, rows or teams with the same number. Then multiply.' },
    { title: 'One total, two players', text: 'If you know the total and one player\'s seeds, subtract to find the other player\'s seeds.' },
    { title: 'Fair teams', text: 'Two equal teams need an even number of players.' },
    { title: 'Compare scores', text: 'Add each team\'s points first. Then find the difference.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'One row of the bay khom board has <b>4 holes</b> with <b>4 seeds</b> in each hole. How many seeds are in the row?',
      template: '{0} seeds', blanks: [{ answer: 16 }],
      hint: '4 + 4 + 4 + 4',
      solution: ['4 × 4 = <b>16</b> seeds'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In <b>chol chhoung</b>, two rows of children face each other and throw a rolled-up krama. Each row has <b>10</b> children. How many children are playing?',
      template: '{0} children', blanks: [{ answer: 20 }],
      hint: 'There are 2 groups of 10.',
      solution: ['2 × 10 = <b>20</b> children'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A bay khom game has <b>42</b> seeds. At the end, Dara has <b>24</b> seeds and Chenda has all the others. How many seeds does Chenda have?',
      template: '{0} seeds', blanks: [{ answer: 18 }],
      hint: 'Take Dara\'s seeds away from 42.',
      solution: ['42 − 24 = <b>18</b> seeds'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In <b>bos angkunh</b>, players toss big round angkunh seeds at a line of target seeds. A team has <b>4</b> players, and each player has <b>5</b> seeds to toss. The team has already tossed <b>13</b> seeds. How many seeds are left to toss?',
      template: '{0} seeds', blanks: [{ answer: 7 }],
      hint: 'First find how many seeds the whole team has.',
      solution: ['The team has 4 × 5 = 20 seeds.', '20 − 13 = <b>7</b> seeds left'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>23</b> children want to play tug-of-war in two equal teams. How many children are in each team? How many are left to be the referee?',
      template: '{0} in each team, {1} left over', blanks: [{ answer: 11, label: 'In each team' }, { answer: 1, label: 'Left over' }],
      hint: 'Which even number is just below 23?',
      solution: ['22 is even, and half of 22 is 11.', 'Each team has <b>11</b> children, and <b>1</b> child is left over.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Kan and Sophea play with <b>42</b> seeds. Kan ends with <b>19</b> seeds and Sophea has the rest. By how many seeds does Sophea win?',
      template: '{0} seeds', blanks: [{ answer: 4 }],
      hint: 'Find Sophea\'s seeds first. Then find the difference.',
      solution: ['Sophea has 42 − 19 = 23 seeds.', '23 − 19 = <b>4</b> seeds more'] },
    { id: 'g', level: 3, type: 'blanks', think: 'data', prompt: 'Two teams score points in bos angkunh. The blue team wins by <b>1 point</b>. What is the blue team\'s missing score?',
      art: scoreTable(),
      template: '{0} points', blanks: [{ answer: 5 }],
      hint: 'Find the red team\'s total. The blue team has 1 more than that.',
      solution: ['Red team: 3 + 5 + 4 = 12. So the blue team has 12 + 1 = 13.', '13 − 4 − 4 = <b>5</b> points'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Dara and Chenda play again with <b>42</b> seeds. This time Chenda ends with <b>6 more</b> seeds than Dara. How many seeds does each of them have?',
      template: 'Chenda: {0} &nbsp;&nbsp; Dara: {1}', blanks: [{ answer: 24, label: 'Chenda' }, { answer: 18, label: 'Dara' }],
      hint: 'Put Chenda\'s 6 extra seeds aside. Then share the others equally.',
      solution: ['Without the 6 extra seeds there are 42 − 6 = 36. Half of 36 is 18, so Dara has <b>18</b>.', 'Chenda has 18 + 6 = <b>24</b>. Check: 24 + 18 = 42.'] },
  ],
  adult: '<b>Syllabus link:</b> adding and subtracting within 100, equal groups and simple tables are MoEYS Grade 2 content. The last question (sum and difference) is a stretch.<br><b>About the games:</b> rules change from village to village. This page uses a bay khom board with 42 seeds, five in each end hole and four in each of the eight small holes, and gives one point for each angkunh seed that is hit. Use your own family\'s rules if they are different.<br><b>Common mistakes:</b> answering "how many more" with a player\'s total.<br><b>Tip:</b> make a board from an egg box and use dried beans. Ask your child to check that all 42 are back in place before each game.',
};

export default { p2L6: L6 };
