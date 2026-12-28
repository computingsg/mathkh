# KH Maths Thinkers · Grade 1 to Grade 6

Free, interactive maths-thinking practice for Cambodian pupils from Grade 1 to Grade 6 (ថ្នាក់ទី១ ដល់ ថ្នាក់ទី៦), built
on the MoEYS primary mathematics curriculum. In English, with a full **Khmer** (ភាសាខ្មែរ) toggle on every page.
**Live site:** https://computingsg.github.io/mathkh/ (once GitHub Pages is enabled; the home page lists every grade)

- 🔍 **Let's Explore**: worked examples revealed one step at a time
- 💡 **Remember**: the key ideas in a few sentences
- ✏️ **Practise**: questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage)

## Why
Cambodia's primary pupils are improving fast: in SEA-PLM 2024, 62% of Grade 5 pupils reached high proficiency in
mathematics, up from 39% in 2019, but one in five were still at the lowest levels and the poorest pupils scored 20
points lower ([UNICEF Cambodia, 22 Dec 2025](https://www.unicef.org/cambodia/press-releases/cambodias-primary-schools-show-strong-improvements-learning-outcomes-inequality)).
These pages are problem solving that builds understanding, set in everyday Cambodian life: the market and the noodle
stall, riel and dollars, Khmer New Year, Pchum Ben and the Water Festival, Angkor Wat, the Mekong and the Tonle Sap.
Pupils meet Kiri the elephant calf from Mondulkiri and four friends: Dara (Khmer, Phnom Penh), Safiyah (Cham, Kampong
Cham), Kan (Bunong, Mondulkiri) and Sophea (Khmer, Siem Reap).

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG (Singapore, Primary 1 to
Secondary 1), by way of its Malaysian edition [MY Maths Thinkers](https://github.com/computingsg/mathmy): the Primary 1
to 6 pages were localised for Cambodia and translated into Khmer (machine-assisted; corrections from Cambodian teachers
are welcome). Questions and stories are **original**. Each grade's topic sequence is modelled on the contents list of a
maths-thinking workbook; no text or images from those books are reproduced. Scene illustrations are **AI-generated**;
Kiri the mascot and all maths diagrams are hand-coded SVG drawn to match each question.

## Contents
Routes keep the original level keys (`#/p1` … `#/p6`), and progress is stored by topic id.

| Grade | Route | Pages | Questions | Topics include |
|---|---|---|---|---|
| Grade 1 | `#/p1` | 32 | 262 | place value to 100, comparing length, mass and speed, missing signs, < and >, making tens, solids and flat shapes, patterns, counting shapes, queues, sum and difference, undoing number sentences |
| Grade 2 | `#/p2` | 33 | 297 | odd and even, length and mass, the meaning of × and ÷, brackets, perimeter and area on grids, cube puzzles, missing digits, patterns, trees and intervals, sum and times, difference and times, working backwards |
| Grade 3 | `#/p3` | 34 | 306 | decimals and fractions, units of area and volume, grouping to calculate, perimeters and areas, magic shapes, table reasoning, calendars, meeting and catching up, bar models, age problems, counting, overlapping groups |
| Grade 4 | `#/p4` | 32 | 283 | number sense, calculation power, seeing shapes, logical thinking, maths modelling, draw a model, work backwards, make a supposition, addition and multiplication principles, overlapping groups, the worst case |
| Grade 5 | `#/p5` | 34 | 299 | factors and primes, area and surface area, logical thinking, journey graphs, diagrams, supposition, equations, counting routes, colouring maps, overlapping, the worst case and the pigeonhole principle |
| Grade 6 | `#/p6` | 29 | 261 | clever calculation, recurring decimals, defined operations, inequalities, powers, negative numbers, circles, cylinders and cones, arrangements, clock hands, work problems, equations, biggest and smallest |

Each grade ends with a Challenge Zone, and has Maths Stories and Maths in Life pages along the way.

**Curriculum fit.** Topics are mapped to the MoEYS *Basic Education Curriculum: Mathematics* for Grades 1 to 6. Most
pages are enrichment that stretches the grade's content, and some deliberately go beyond primary (recurring decimals,
negative numbers, cylinders and cones, the pigeonhole principle, clock-hand problems); several topics sit a grade earlier
than in Cambodia. Each topic's "Notes for parents & teachers" says where it fits; the map and the gaps are in
[docs/MOEYS-ALIGNMENT.md](docs/MOEYS-ALIGNMENT.md) (per-unit tables in `docs/moeys/`).

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where
possible, and checks that each puzzle has exactly one solution. Money moved to riel was re-verified there.

## English and Khmer
The **EN | ខ្មែរ** switch in the top bar saves the choice in `localStorage` (`kmt-lang`) and reloads the page; a link with
`?lang=km` (or `?lang=en`) sets it once. Khmer text uses Kantumruy Pro / Noto Sans Khmer (Google Fonts) with a taller
line height. Numbers are stored in Western digits. The **១២៣ / 123** button in the header shows every number on the page,
including diagram labels, in Khmer digits (`js/digits.js`, kept in localStorage `kmt-digits`, off by default, works in both
languages). Children may type Western or Khmer digits, and a decimal point or a decimal comma, at any time. A big number is
typed with digits only: `20000`, not `20,000`, `20.000` or `20 000` (`js/numbers.js`).
Answer checking is the same in both languages. A bare number is always fine; a typed unit, in English or Khmer (`$`, `riel`, `៛`, `រៀល`, `cm`, `នាទី`), must be the one the question asks for (`js/units.js`).

How the Khmer text gets to the page:

1. **Site shell** (buttons, headings, feedback, the For Adults page): the dictionary in `js/i18n.js`; `t('English')`
   returns the Khmer in Khmer mode.
2. **Catalog** (grade, part and unit titles, blurbs, topic titles): `i18n/km/catalog.json`, English → Khmer.
3. **Topic content**: translators write `i18n/km/<level>-<unitfile>.json` (keys from `node tools/i18n/extract.mjs <unit file>`),
   then
   ```
   node tools/i18n/build.mjs --check i18n/km/p1-unit1.json   # check one file (markup, numbers, missing keys)
   node tools/i18n/build.mjs                                  # build js/i18n/km/p1.json … p6.json
   ```
   Each built entry is `"<topicId>|<path>": [hash of the English, Khmer]`. A missing or stale translation (the English
   changed since) simply stays in English.

See `LOCALISE.md` for the localisation and translation rules.

## Develop
A plain static site, with no build step (only the Khmer content files are built, see above).
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every answer key against the site's own checker
node tools/i18n/test.mjs   # Khmer layer: walker copies agree, catalog.json complete, built files have valid keys, every t() string has Khmer
node tools/i18n/labels.mjs # every English word inside a drawing or table has a Khmer label in js/i18n/labels.js
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js` (Grade 4) and `js/content/p1/` … `js/content/p6/` (the other grades); each folder
has a `catalog.js` course map. SVG drawings (Kiri, the pupils and the maths diagrams) are in `js/art.js` and the unit
files; AI illustrations are in `img/p1/` … `img/p6/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG, adapted from
[computingsg/mathsg](https://github.com/computingsg/mathsg).
