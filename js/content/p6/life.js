// Grade 6 "Maths in Life": riel, dollars, and interest on savings.
import { svg, T, INK } from './draw.js';
import { dataTable } from '../../datatable.js';
import { isKm } from '../../i18n.js?v=20261224c';

// Drawing labels in the page's language. Khmer needs a Khmer typeface.
const say = (en, km) => (isKm ? km : en);
const W = (x, y, txt, o = {}) => T(x, y, txt, isKm ? { font: 'Kantumruy Pro, Noto Sans Khmer, sans-serif', weight: 700, ...o } : o);

// Pie chart. parts: [label, percent, colour, line 2]. Labels come from the same values as the slices.
function pie(parts, { label, hide = [] } = {}) {
  const cx = 150, cy = 130, r = 112;
  let a = -90, g = '';
  parts.forEach(([name, pc, color]) => {
    const b = a + pc * 3.6, P = (t, q = r) => `${(cx + q * Math.cos(t * Math.PI / 180)).toFixed(1)} ${(cy + q * Math.sin(t * Math.PI / 180)).toFixed(1)}`;
    g += `<path d="M${cx} ${cy} L${P(a)} A${r} ${r} 0 ${pc > 50 ? 1 : 0} 1 ${P(b)} Z" fill="${color}" stroke="${INK}" stroke-width="2.5"/>`;
    const [x, y] = P((a + b) / 2, r * (pc < 15 ? 0.71 : 0.64)).split(' ').map(Number);
    g += W(x, y, name, { size: 14 }) + T(x, y + 18, hide.includes(name) ? '?' : pc + '%', { size: 15 });
    a = b;
  });
  return svg('30 10 240 240', g, label, 'style="max-width:300px"') + dataTable(['Part', 'Share'], parts.map(([name, pc]) => [name, hide.includes(name) ? '?' : pc + '%']));
}
const MONTH = [[say('Food', 'អាហារ'), 50, '#ffd98a'], [say('School', 'សាលារៀន'), 20, '#a9d8ff'], [say('Travel', 'ធ្វើដំណើរ'), 18, '#ffb9b0'], [say('Savings', 'សន្សំ'), 12, '#a8e6c1']];

function growth() {
  const rows = [[say('Start', 'ដំបូង'), 500], [say('Year 1', 'ឆ្នាំទី 1'), 520], [say('Year 2', 'ឆ្នាំទី 2'), 540], [say('Year 3', 'ឆ្នាំទី 3'), 560]];
  let g = '';
  rows.forEach(([n, v], i) => {
    const y = 12 + i * 40;
    g += W(64, y + 20, n, { size: 14, anchor: 'end' }) + `<rect x="74" y="${y}" width="200" height="28" fill="#0f9d94" stroke="${INK}" stroke-width="2"/>`;
    for (let k = 0; k < i; k++) g += `<rect x="${274 + k * 16}" y="${y}" width="16" height="28" fill="#ffc94a" stroke="${INK}" stroke-width="2"/>`;
    g += W(334, y + 20, v + say(',000 riel', ',000 រៀល'), { size: 14, anchor: 'start' });
  });
  return svg('0 0 430 172', g, 'Savings of 500,000 riel growing by 20,000 riel each year for three years. The bars are not drawn to scale', 'style="max-width:460px"');
}

const L5 = {
  id: 'p6L5',
  title: 'Riel, Dollars and Savings',
  intro: 'In Cambodia, people pay with <b>riel</b> and with <b>US dollars</b>, sometimes in the same shop. To check your change, you must turn one kind of money into the other. And when you <b>save</b> money, a bank can pay you a little extra, called <b>interest</b>.',
  skills: ['Change between riel and dollars', 'Find simple interest', 'Read a pie chart'],
  img: { src: 'img/p6/l5-banner.webp', alt: 'A busy covered market in Phnom Penh with stalls of fruit, cloth and baskets' },
  explore: {
    setup: 'Sophea buys a notebook set for <b>$2.50</b>. She pays with a <b>20,000-riel</b> note. The shop uses <b>$1 = 4,000 riel</b>. How much change should she get, in riel?',
    img: { src: 'img/p6/l5-explore.webp', alt: 'Sophea paying a friendly shopkeeper for notebooks while Dara waits beside her' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'The price is in dollars, but my note is in riel. I need the <b>same kind of money</b> first.' },
      { who: 'weiming', mood: 'think', text: '$2.50 is 2.5 × 4,000 = <b>10,000 riel</b>.' },
      { who: 'chloe', mood: 'happy', text: '20,000 − 10,000 = <b>10,000 riel</b> change. The shopkeeper is right!' },
      { who: 'weiming', mood: 'think', text: 'I want to save. If I put <b>500,000 riel</b> in a bank that pays <b>4% a year</b>, what do I get?' },
      { who: 'leo', mood: 'teach', text: '4% of 500,000 = [[f:4/100]] × 500,000 = <b>20,000 riel</b> every year. With <b>simple interest</b>, the same amount is added each year.', art: growth },
    ],
  },
  keys: [
    { title: 'Dollars to riel', text: 'Multiply by the rate. At 4,000 riel to $1, $3 = 12,000 riel.' },
    { title: 'Riel to dollars', text: 'Divide by the rate: 12,000 ÷ 4,000 = $3.' },
    { title: 'Simple interest', text: 'Interest = savings × rate for one year × number of years.' },
    { title: 'Pie chart', text: 'The whole circle is 100%, or 360°. So 10% is a slice of 36°.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use <b>$1 = 4,000 riel</b>. Change these prices.',
      template: '$4.50 = {0} riel<br>26,000 riel = ${1}', blanks: [{ answer: 18000, label: '$4.50 in riel' }, { answer: 6.5, label: '26,000 riel in dollars' }],
      hint: 'Multiply to get riel. Divide to get dollars.',
      solution: ['4.5 × 4,000 = <b>18,000 riel</b>', '26,000 ÷ 4,000 = 6.5, so it is <b>$6.50</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Chenda\'s family spends and saves <b>1,500,000 riel</b> in one month. The pie chart shows how. How much do they spend on <b>food</b>?',
      art: pie(MONTH, { label: 'Pie chart: food 50%, school 20%, travel 18%, savings 12%' }),
      template: '{0} riel', blanks: [{ answer: 750000 }],
      hint: '50% is one half.',
      solution: ['1,500,000 ÷ 2 = <b>750,000 riel</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Kan puts <b>300,000 riel</b> in a bank that pays <b>5%</b> simple interest a year. How much interest does he get after <b>1 year</b>?',
      template: '{0} riel', blanks: [{ answer: 15000 }],
      hint: 'Find 1% of 300,000 first.',
      solution: ['1% of 300,000 = 3,000', '5 × 3,000 = <b>15,000 riel</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Safiyah buys fruit for <b>13,000 riel</b> and pays with a <b>$5</b> note. The stall uses <b>$1 = 4,000 riel</b>. How much change should she get in riel?',
      template: '{0} riel', blanks: [{ answer: 7000 }],
      hint: 'Change $5 to riel first.',
      solution: ['$5 = 5 × 4,000 = 20,000 riel', '20,000 − 13,000 = <b>7,000 riel</b>'] },
    { id: 'e', level: 2, type: 'mcq', think: 'compare', prompt: 'The same T-shirt costs <b>$4.75</b> at stall A and <b>18,500 riel</b> at stall B. With <b>$1 = 4,000 riel</b>, which stall is cheaper?',
      options: ['Stall A, by 500 riel', 'Stall B, by 500 riel', 'Stall B, by 250 riel', 'Both cost the same'], answer: 1,
      hint: 'Write both prices in riel.',
      solution: ['Stall A: 4.75 × 4,000 = 19,000 riel. Stall B: 18,500 riel.', '19,000 − 18,500 = 500, so the answer is <b>stall B, by 500 riel</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Sophea\'s mother saves <b>600,000 riel</b> at <b>4%</b> simple interest a year. How much money does she have altogether after <b>3 years</b>?',
      template: '{0} riel', blanks: [{ answer: 672000 }],
      hint: 'Find the interest for 1 year, then for 3 years. Then add the savings.',
      solution: ['One year: 4% of 600,000 = 24,000 riel', 'Three years: 3 × 24,000 = 72,000 riel', '600,000 + 72,000 = <b>672,000 riel</b>'] },
    { id: 'g', level: 2, type: 'blanks', think: 'data', prompt: 'Dara plans how to use his New Year money. He draws a pie chart. What percentage does he <b>save</b>, and how many degrees is the angle of that slice?',
      art: pie([[say('Gifts', 'អំណោយ'), 35, '#ffb9b0'], [say('Books', 'សៀវភៅ'), 25, '#a9d8ff'], [say('Snacks', 'ចំណី'), 10, '#ffd98a'], [say('Save', 'សន្សំ'), 30, '#a8e6c1']], { label: 'Pie chart: gifts 35%, books 25%, snacks 10%, and an unknown part for saving', hide: [say('Save', 'សន្សំ')] }),
      template: '{0}% &nbsp;&nbsp; {1}°', blanks: [{ answer: 30, label: 'Percentage saved' }, { answer: 108, label: 'Angle in degrees' }],
      hint: 'The whole pie is 100%, or 360°.',
      solution: ['100 − 35 − 25 − 10 = <b>30%</b>', '30% of 360° = <b>108°</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Dara has <b>500,000 riel</b> in a bank. It pays <b>4%</b> simple interest a year. After how many years will he have <b>600,000 riel</b>?',
      template: '{0} years', blanks: [{ answer: 5 }],
      hint: 'How much interest does he need? How much does he get each year?',
      solution: ['Each year: 4% of 500,000 = 20,000 riel', 'He needs 600,000 − 500,000 = 100,000 riel more.', '100,000 ÷ 20,000 = <b>5</b> years'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A money changer gives <b>4,000 riel</b> for each dollar you bring, but asks for <b>4,100 riel</b> for each dollar you want to buy. Aunt Bopha changes <b>$41</b> into riel. Then she changes all of the riel back into dollars. How many dollars has she lost?',
      template: '${0}', blanks: [{ answer: 1 }],
      hint: 'Find how much riel she gets. Then divide by 4,100.',
      solution: ['41 × 4,000 = 164,000 riel', '164,000 ÷ 4,100 = 40, so she gets $40 back.', '41 − 40 = <b>$1</b> lost. The changer earns money from the difference.'] },
  ],
  adult: '<b>Syllabus link:</b> simple interest is MoEYS Grade 6 content. Changing money and pie charts are Grade 5, so they are good revision here. The money changer question is a stretch.<br><b>About the numbers:</b> 4,000 riel to $1 is an easy rate that many shops use. The bank rate changes a little every day, and it was close to 4,000 in 2025. The interest rates here are only examples: a real bank\'s rates change and depend on the account.<br><b>Common mistakes:</b> subtracting riel from dollars without changing one of them; finding the interest for one year only; forgetting to add the savings.<br><b>Tip:</b> next time you shop, ask your child to work out the change in both kinds of money before the shopkeeper does.',
};

export default { p6L5: L5 };
