// Grade 4 "Maths in Life": the dot that means zero on an old Khmer stone.
import { svg, T, INK } from './p5/draw.js';
import { isKm } from '../i18n.js?v=20261224';

// Drawing labels in the page's language. Khmer needs a Khmer typeface.
const say = (en, km) => (isKm ? km : en);
const W = (x, y, txt, o = {}) => T(x, y, txt, isKm ? { font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 700, ...o } : o);

const KH = 'Kantumruy Pro, Noto Sans Khmer, sans-serif';
// Place-value boxes. A dot stands for an empty place. The shapes are ordinary digits, not a copy of the carving.
function places(digits, { names = true, label = '' } = {}) {
  const all = [say('Thousands', 'ខ្ទង់ពាន់'), say('Hundreds', 'ខ្ទង់រយ'), say('Tens', 'ខ្ទង់ដប់'), say('Ones', 'ខ្ទង់រាយ')].slice(-digits.length), w = 92;
  let g = '';
  [...digits].forEach((d, i) => {
    const x = 8 + i * w, dot = d === '•';
    g += `<rect x="${x}" y="8" width="${w - 8}" height="76" rx="12" fill="${dot ? '#ffe3df' : '#f3e7d3'}" stroke="${INK}" stroke-width="2.5"/>`;
    g += dot ? `<circle cx="${x + w / 2 - 4}" cy="46" r="9" fill="#d6453a" stroke="${INK}" stroke-width="2"/>` : T(x + w / 2 - 4, 60, d, { size: 40, font: 'Baloo 2, sans-serif' });
    if (names) g += W(x + w / 2 - 4, 104, all[i], { size: 13 });
  });
  return svg(`0 0 ${digits.length * w + 8} ${names ? 114 : 92}`, g, label || 'Digits in place-value boxes, with a dot in the empty place', `style="max-width:${digits.length * w + 8}px"`);
}

// Today's Khmer digits next to 0 to 9. data-keep-digits stops the digit button from changing the key.
function digitKey() {
  let g = '';
  for (let i = 0; i < 10; i++) {
    const x = 8 + (i % 5) * 72, y = 8 + Math.floor(i / 5) * 76;
    g += `<rect x="${x}" y="${y}" width="66" height="68" rx="12" fill="${i ? '#fff6dc' : '#ffe3df'}" stroke="${INK}" stroke-width="2"/>` + T(x + 20, y + 44, i, { size: 24 }) + T(x + 46, y + 44, String.fromCharCode(0x17E0 + i), { size: 26, font: KH, weight: 600, fill: '#0b7a73' });
  }
  return `<div data-keep-digits>${svg('0 0 374 160', g, 'The digits 0 to 9 and the Khmer digits that match them', 'style="max-width:374px"')}</div>`;
}
const kh = s => `<b data-keep-digits>${s}</b>`;

const L3 = {
  id: 'L3',
  title: 'The Dot That Means Zero',
  intro: 'More than 1,300 years ago, someone in Cambodia carved a date into a stone. In the middle of the date is a small <b>dot</b>. That dot is a <b>zero</b>, and it is one of the oldest known zeros in the world. Why did the carver need a sign for "nothing"?',
  skills: ['Use zero to hold an empty place', 'Read Khmer digits', 'Work out dates by adding and subtracting'],
  img: { src: 'img/p4/l3-banner.webp', alt: 'Pupils and their teacher walking towards old temples in a green forest' },
  explore: {
    setup: 'Dara and Sophea read about a stone found at <b>Sambor</b>, beside the Mekong River in Kratie. The carved date has a <b>6</b>, then a <b>dot</b>, then a <b>5</b>. It counts years in the old <b>Saka</b> calendar. What year is that in the calendar we use today?',
    img: { src: 'img/p4/l3-explore.webp', alt: 'Dara and Sophea looking closely at an old carved stone in a museum' },
    art: () => places('6•5', { label: 'A 6 in the hundreds place, a dot in the tens place and a 5 in the ones place' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'If the dot means nothing, can\'t we leave it out? Then the date is just 6 and 5.' },
      { who: 'chloe', mood: 'think', text: 'But then it looks like <b>65</b>! The 6 would slide into the tens place.' },
      { who: 'leo', mood: 'teach', text: 'That is why zero matters. The dot says, "There are <b>no tens</b> here, but keep the place." So the date is 600 + 0 + 5 = <b>605</b>.' },
      { who: 'weiming', mood: 'think', text: 'To change a Saka year to our calendar, we add <b>78</b>. 605 + 78 = <b>683</b>.' },
      { who: 'chloe', mood: 'happy', text: 'So the stone was carved in about the year 683. Today, Khmer writes zero as a small ring.', art: digitKey },
    ],
  },
  keys: [
    { title: 'Zero holds a place', text: 'In 605, the 0 shows that there are no tens. Without it, the number becomes 65.' },
    { title: 'Same places, new shapes', text: 'Khmer digits use hundreds, tens and ones just like 0 to 9 do. Only the shapes are different.' },
    { title: 'Saka to today', text: 'Add 78 to a Saka year. Subtract 78 to go back.' },
    { title: 'Zero at the front', text: 'A zero at the front of a whole number changes nothing: 065 is just 65.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `Use the chart to read this number: ${kh('៤៧២')}`,
      art: digitKey(),
      template: '{0}', blanks: [{ answer: 472 }],
      hint: 'Read one digit at a time, from left to right.',
      solution: ['The digits are 4, 7 and 2, so the number is <b>472</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Break up the number on the stone.',
      template: '605 = {0} hundreds + {1} tens + {2} ones', blanks: [{ answer: 6, label: 'Hundreds' }, { answer: 0, label: 'Tens' }, { answer: 5, label: 'Ones' }],
      hint: 'What does the zero tell you?',
      solution: ['605 = <b>6</b> hundreds + <b>0</b> tens + <b>5</b> ones'] },
    { id: 'c', level: 1, type: 'mcq', prompt: `Which number is ${kh('៣០៨')}?`,
      art: digitKey(),
      options: [`<span data-keep-digits>38</span>`, `<span data-keep-digits>380</span>`, `<span data-keep-digits>308</span>`, `<span data-keep-digits>803</span>`], answer: 2,
      hint: 'The small ring is zero. Which place is it in?',
      solution: ['3 hundreds, 0 tens and 8 ones make <b>308</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A carver uses a dot (•) for every zero. Write each number with digits.',
      template: '7•4 = {0}<br>5•3• = {1}<br>9••2 = {2}', blanks: [{ answer: 704, label: 'First number' }, { answer: 5030, label: 'Second number' }, { answer: 9002, label: 'Third number' }],
      hint: 'Put 0 wherever you see a dot.',
      solution: ['7•4 = <b>704</b>', '5•3• = <b>5,030</b>', '9••2 = <b>9,002</b>'] },
    { id: 'e', level: 2, type: 'mcq', think: 'error', prompt: 'Kan writes "four thousand and sixty" as <b>4,006</b>. What is wrong?',
      options: ['Nothing is wrong.', 'The 6 is in the ones place. It should be 4,060.', 'There is one zero too many. It should be 460.', 'The 6 is in the wrong place. It should be 4,600.'], answer: 1,
      hint: 'Sixty is 6 tens. Which place is for tens?',
      solution: ['4 thousands, 0 hundreds, 6 tens and 0 ones make <b>4,060</b>.', '4,006 is "four thousand and six".'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Imagine two more stones. One has the Saka year <b>713</b>. The other was carved in the year <b>900</b> of our calendar. Fill in the missing years. (Add 78 to change a Saka year to our calendar.)',
      template: 'Saka 713 → our year {0}<br>Our year 900 → Saka {1}', blanks: [{ answer: 791, unit: '', label: 'Our year' }, { answer: 822, label: 'Saka year' }],
      hint: 'Going back to Saka is the opposite, so subtract.',
      solution: ['713 + 78 = <b>791</b>', '900 − 78 = <b>822</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The stone was carved in the year <b>683</b>. How old was it in the year <b>2026</b>?',
      template: '{0} years', blanks: [{ answer: 1343 }],
      hint: '2,026 − 683. Try taking away 700 and then giving back 17.',
      solution: ['2,026 − 700 = 1,326', '1,326 + 17 = <b>1,343</b> years'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Use each of the digits <b>6, 0, 5 and 3</b> once to make 4-digit numbers. Find the largest, the smallest, and their difference.',
      template: 'Largest {0} &nbsp;&nbsp; Smallest {1} &nbsp;&nbsp; Difference {2}', blanks: [{ answer: 6530, label: 'Largest' }, { answer: 3056, label: 'Smallest' }, { answer: 3474, label: 'Difference' }],
      hint: 'A 4-digit number cannot start with 0.',
      solution: ['Largest: <b>6,530</b>', 'Smallest: start with 3, then use 0: <b>3,056</b>', '6,530 − 3,056 = <b>3,474</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A carver writes every number from <b>100 to 199</b>. How many of these numbers have <b>at least one zero</b>?',
      template: '{0} numbers', blanks: [{ answer: 19 }],
      hint: 'First count the numbers with 0 in the tens place. Then count the ones that only have 0 in the ones place.',
      solution: ['0 in the tens place: 100 to 109. That is 10 numbers.', '0 only in the ones place: 110, 120, … 190. That is 9 numbers.', '10 + 9 = <b>19</b> numbers'] },
  ],
  adult: '<b>Syllabus link:</b> place value and adding and subtracting large numbers are MoEYS Grade 4 Number. The history is enrichment.<br><b>About the stone:</b> it is known as K-127 and comes from Sambor in Kratie province. George Cœdès published his reading of the date, 605 Saka, in 1931. The stone went missing for a time, and the writer Amir Aczel found it again in a store near Angkor. It is one of the oldest known zeros written as part of a number. Other very old zeros are known, and experts still discuss which came first. The boxes on this page show ordinary digits, not the old carved shapes.<br><b>A detail:</b> the Saka year starts in spring, so for the first months of our year the difference is 79, not 78.<br><b>Common mistakes:</b> leaving out the zero (65 for 605), or writing extra zeros (6005 for "six hundred and five").<br><b>Tip:</b> press the ១២៣ button at the top to see the whole site in Khmer digits.',
};

export default { L3 };
