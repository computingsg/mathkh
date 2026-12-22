// Grade 1 "Maths in Life": Khmer number words count in fives (6 is "five-one").
import { svg, T, INK } from './draw.js';

// n mangoes with the first five of each ten boxed together, so the "five and some more" can be seen.
function fives(n, { ask = false } = {}) {
  let g = '';
  const groups = Math.ceil(n / 5), W = 300;
  for (let r = 0; r < groups; r++) {
    const y = 12 + r * 58, k = Math.min(5, n - r * 5), full = k === 5;
    g += `<rect x="10" y="${y}" width="280" height="50" rx="14" fill="${full ? '#d9f4f1' : '#fff6dc'}" stroke="${full ? '#0f9d94' : '#e0b84a'}" stroke-width="2.5"/>`;
    for (let i = 0; i < k; i++) {
      const x = 40 + i * 55;
      g += `<ellipse cx="${x}" cy="${y + 27}" rx="17" ry="14" transform="rotate(-20 ${x} ${y + 27})" fill="#ffc94a" stroke="${INK}" stroke-width="2.5"/><path d="M${x + 8} ${y + 14} q8 -8 14 -3 q-6 7 -14 3" fill="#3dbb6b" stroke="${INK}" stroke-width="2"/>`;
    }
  }
  return svg(`0 0 ${W} ${12 + groups * 58}`, g, ask ? 'Mangoes in rows of up to five' : `${n} mangoes in rows of up to five`, 'style="max-width:300px"');
}

// The first ten number words, with a five-and-some-more picture for 6 to 9.
const WORDS = [['muoy', 'មួយ'], ['pir', 'ពីរ'], ['bei', 'បី'], ['buon', 'បួន'], ['pram', 'ប្រាំ']];
function wordTable() {
  let g = '';
  WORDS.forEach(([en, km], i) => {
    const y = 10 + i * 50, n = i + 1;
    g += `<rect x="6" y="${y}" width="150" height="42" rx="10" fill="#fff6dc" stroke="#e0b84a" stroke-width="2"/>` + T(26, y + 28, n, { size: 20 }) + T(66, y + 28, km, { size: 17, font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 600 }) + T(122, y + 27, en, { size: 15 });
    const m = n + 5, ten = n === 5;
    g += `<rect x="166" y="${y}" width="228" height="42" rx="10" fill="${ten ? '#ffe3df' : '#d9f4f1'}" stroke="${ten ? '#ff6b5b' : '#0f9d94'}" stroke-width="2"/>` + T(188, y + 28, m, { size: 20 }) + T(242, y + 28, ten ? 'ដប់' : 'ប្រាំ' + km, { size: 17, font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 600 }) + T(336, y + 27, ten ? 'dab' : 'pram-' + en, { size: 15 });
  });
  return svg('0 0 400 262', g, 'Khmer number words from 1 to 10', 'style="max-width:400px"');
}

const L5 = {
  id: 'p1L5',
  title: 'Five and Some More',
  intro: 'Say the numbers from 1 to 10 in Khmer. After five, something clever happens: <b>6</b> is "five-one", <b>7</b> is "five-two", <b>8</b> is "five-three" and <b>9</b> is "five-four". Khmer number words do the adding for you!',
  skills: ['See 6, 7, 8 and 9 as 5 and some more', 'Use 5 to add quickly', 'Say numbers after 10 as ten and some more'],
  img: { src: 'img/p1/l5-banner.webp', alt: 'A teacher and her pupils counting mangoes on a mat under a mango tree in a village school yard' },
  explore: {
    setup: 'Sophea and Kan buy mangoes at the market. Grandma counts them into the basket in Khmer: "muoy, pir, bei, buon, pram, <b>pram-muoy, pram-pir</b>." How many mangoes are in the basket?',
    img: { src: 'img/p1/l5-explore.webp', alt: 'A grandmother at a market fruit stall putting mangoes into a basket for Kan and Sophea' },
    art: () => fives(7),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Grandma said "pram", and then "pram" again! Did she count wrongly?' },
      { who: 'chloe', mood: 'happy', text: 'No! <b>Pram</b> is 5. <b>Muoy</b> is 1. So <b>pram-muoy</b> means 5 and 1 more. That is 6.' },
      { who: 'leo', mood: 'teach', text: 'Look at the number words. The words for 6, 7, 8 and 9 all start with five.', art: wordTable },
      { who: 'arjun', mood: 'think', text: 'Pir is 2. So <b>pram-pir</b> is 5 + 2 = <b>7</b>.' },
      { who: 'chloe', mood: 'happy', text: 'There are 7 mangoes in the basket. It is like one full hand and 2 more fingers!' },
    ],
  },
  keys: [
    { title: 'Five and some more', text: '6 = 5 + 1, 7 = 5 + 2, 8 = 5 + 3 and 9 = 5 + 4.' },
    { title: 'Use your hands', text: 'One full hand is 5. Count on from 5 with the other hand.' },
    { title: 'Two fives make ten', text: '5 + 5 = 10. The word for 10 is <b>dab</b>.' },
    { title: 'After ten', text: '11 is "ten-one" and 15 is "ten-five". It is ten and some more.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many mangoes are there? Start from the full row of 5.',
      art: fives(8, { ask: true }),
      template: '{0} mangoes', blanks: [{ answer: 8 }],
      hint: 'One row has 5. Count on: 6, 7, …',
      solution: ['5 + 3 = <b>8</b> mangoes'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the missing numbers.',
      template: '6 = 5 + {0}<br>8 = 5 + {1}<br>9 = 5 + {2}', blanks: [{ answer: 1, label: '6 is 5 and' }, { answer: 3, label: '8 is 5 and' }, { answer: 4, label: '9 is 5 and' }],
      hint: 'Hold up one full hand. How many more fingers do you need?',
      solution: ['6 = 5 + <b>1</b>', '8 = 5 + <b>3</b>', '9 = 5 + <b>4</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: '"Pram" is 5 and "buon" is 4. Which number is <b>pram-buon</b>?',
      options: ['4', '5', '9', '10'], answer: 2,
      hint: 'It means 5 and 4 more.',
      solution: ['5 + 4 = <b>9</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Safiyah holds up all 5 fingers on one hand and 3 fingers on the other hand. How many <b>more</b> fingers must she hold up to show 10?',
      template: '{0} more', blanks: [{ answer: 2 }],
      hint: 'How many fingers on her second hand are still down?',
      solution: ['She shows 5 + 3 = 8 fingers.', '10 − 8 = <b>2</b> more'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Kan picks <b>pram-pir</b> rambutans. Sophea picks <b>pram-bei</b> rambutans. (Pir is 2 and bei is 3.) How many rambutans do they pick altogether?',
      template: '{0} rambutans', blanks: [{ answer: 15 }],
      hint: 'Put the two fives together first. That makes 10.',
      solution: ['Kan picks 5 + 2 = 7. Sophea picks 5 + 3 = 8.', 'The two fives make 10, and 2 + 3 = 5.', '10 + 5 = <b>15</b> rambutans'] },
    { id: 'f', level: 2, type: 'mcq', think: 'error', prompt: 'Dara says, "Six and one more is pram-muoy." Is he right?',
      options: ['Yes. Pram-muoy is 7.', 'No. Pram-muoy is 6. One more is 7, pram-pir.', 'No. One more than 6 is 8, pram-bei.'], answer: 1,
      hint: 'Pram-muoy is 5 and 1 more.',
      solution: ['Pram-muoy is 5 + 1 = 6. One more than 6 is 7, and 7 = 5 + 2.', 'So <b>he is not right: one more than six is 7, pram-pir</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '"Dab" is 10. After ten, Khmer says ten and some more: 11 is dab-muoy (ten-one). Which number is <b>dab-pram-bei</b> (ten-five-three)?',
      template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Add 10, 5 and 3.',
      solution: ['10 + 5 + 3 = <b>18</b>'] },
    { id: 'h', level: 3, type: 'blanks', think: 'explain', prompt: 'You want to count from 1 to 9 in Khmer. How many <b>different</b> small words must you learn?',
      template: '{0} words', blanks: [{ answer: 5 }],
      hint: 'The words for 6, 7, 8 and 9 use words that you know already.',
      solution: ['You learn muoy, pir, bei, buon and pram. That is <b>5</b> words.', 'The numbers 6, 7, 8 and 9 are made by joining "pram" with the first four words.'] },
  ],
  adult: '<b>Syllabus link:</b> counting, comparing and adding to 20 are MoEYS Grade 1 Number. Breaking numbers up as "5 and some more" is a strategy, not a separate syllabus topic.<br><b>Where the idea comes from:</b> spoken Khmer builds 6 to 9 from the word for five: ប្រាំមួយ (5 + 1), ប្រាំពីរ (5 + 2), ប្រាំបី (5 + 3) and ប្រាំបួន (5 + 4). In everyday speech, 7 is often said "pram-pel" or "pram-pil". The spellings in English letters are only a rough guide to the sound.<br><b>Common mistakes:</b> starting again from 1 instead of counting on from 5.<br><b>Tip:</b> count real things in Khmer while your child shows each number on two hands: one full hand, then the extra fingers.',
};

export default { p1L5: L5 };
