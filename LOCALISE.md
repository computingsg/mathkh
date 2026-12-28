# Localising KH Maths Thinkers (Cambodia, Grade 1 to 6)

This repo started as a copy of `computingsg/mathmy` (the Malaysian edition of `computingsg/mathsg`, Singapore). We are
turning its Year 1 to 6 content into a **Cambodian** site for **Grade 1 to Grade 6** (ថ្នាក់ទី១ ដល់ ថ្នាក់ទី៦): English
first, with a full **Khmer** (ភាសាខ្មែរ) toggle in Khmer script. The English you will edit is currently **Malaysian**
(ringgit, mamak stalls, Hari Raya, Rimau the tiger...). Read `AUTHORING.md` for how a topic object is built.

Why: Cambodia's primary pupils are improving (SEA-PLM 2024: 62% of Grade 5 pupils at high proficiency in maths, up from
39% in 2019), but one in five are still at the lowest levels and the poorest pupils lag 20 points (UNICEF Cambodia,
22 Dec 2025). These pages are problem solving that builds understanding, set in everyday Cambodian life.

## 1. The cast (already changed in `js/art.js`; keep the `who:` keys and code keys)
| code key | name (Khmer) | who they are |
|---|---|---|
| `leo` | **Kiri** (គិរី) | the mascot, an elephant calf from Mondulkiri who wears a red-and-white checked krama. Replace every "Rimau" with "Kiri", "tiger cub" with "elephant calf", "tiger" (when it means the mascot) with "elephant". |
| `weiming` | **Dara** (ដារ៉ា) | Khmer boy from Phnom Penh (was Wei Ming) |
| `aisyah` | **Safiyah** (សាហ្វីយ៉ា) | Cham girl from Kampong Cham; she wears a headscarf (was Aisyah). The Cham are Muslim. |
| `arjun` | **Kan** (កាន) | Bunong boy from Sen Monorom, Mondulkiri (was Arjun). The Bunong are an Indigenous highland people. |
| `chloe` | **Sophea** (សុភា) | Khmer girl from Siem Reap (was Dayang) |

Replace possessives too (Aisyah's → Safiyah's, Wei Ming's → Dara's, Dayang's → Sophea's, Arjun's → Kan's).

## 2. Localise the English (edit the unit `.js` files in place)
Do **not** change question ids, option order, the maths, or the structure. Change words and settings. Numbers change
only for money (below); if any number changes, you must update every place that depends on it and re-verify (§4).

### Money: riel and US dollars
Cambodia uses the **riel** (៛, KHR) and the **US dollar** side by side. Riel has no usable subunit and there are no coins
in use: notes are 100, 200, 500, 1,000, 2,000, 5,000, 10,000, 20,000, 50,000 and 100,000 riel. Small everyday buys
(snacks, drinks, a bowl of noodles, a bus or tuk-tuk ride, market vegetables) are usually in riel; bigger things
(clothes, a bicycle, books, school trips, tickets, phones) are usually priced in dollars. Use **4,000 riel = $1**.

1. **Amounts with cents/sen (decimals, e.g. RM15.10, 50 sen, RM1.80) → US dollars and cents, same numbers**:
   `$15.10`, `50 cents`. Decimal-money maths stays intact. Never write decimal riel.
2. **Whole amounts → choose one, per question:**
   - **US dollars, same numbers** (`RM12` → `$12`, "ringgit" → "dollars"). This is the default and is always safe.
   - **Riel, scaled ×1,000** (`RM2` → `2,000 riel`, `RM15` → `15,000 riel`) for small everyday buys, where it reads
     naturally. Use it for a good share of the market/food/transport questions so pupils meet riel, but **only when every
     money amount in that question (prompt, options, answer, hint, solution, art labels, the explore/master too) scales
     together**, and you update the stored answer and the verify script. Counts (how many items, how many notes) do
     not change when every price scales. In Grade 1 and 2 prefer riel amounts that stay simple (100, 200, 500, 1,000-riel
     notes; ×100 scaling is fine there, e.g. `RM5` → `500 riel`) or dollars if the numbers would leave the grade's range.
   - Do not mix riel and dollars in one question unless it is an exchange question (then use 4,000 riel = $1).
3. Write riel as `2,000 riel` in English prose (number, space, "riel"; plural stays "riel"). Do not put `៛` right next to
   an answer box. Coins → notes ("coins" in Malaysia/Singapore contexts become "notes", or "riel notes").
4. Answer boxes ignore `$`, `riel`, `៛`, `រៀល`, `ដុល្លារ`, so `2000 riel` and `2000` are both accepted. `2,000`, `2.000` and
   `2 000` are not: big numbers are typed with digits only.

### Levels, school, names, places
- **Levels:** Year 4 / Tahun 4 / Primary 4 → **Grade 4**. Form 1 / Secondary → **Grade 7** / lower secondary. KSSR → the
  MoEYS curriculum. KPM → MoEYS (Ministry of Education, Youth and Sport). "End of Year 6 / UPSR" → end of Grade 6.
  Cikgu Rahman → Teacher Sokha (or Teacher Bopha). School: many primary schools run a morning and an afternoon shift;
  white shirt and dark-blue shorts or skirt; the school year runs roughly November to August; sports day, recess snacks
  from stalls by the school gate.
- **Names** (keep the mix, keep it respectful): Khmer: Sokha, Bopha, Chenda, Rithy, Piseth, Visal, Sreymom, Vanna,
  Sovann, Leakhena, Kosal, Chanthou, Rachana, Pheakdey, Theary, Makara, Sophal, Nary, Ratha, Mr Sok, Mrs Channy,
  Grandpa (Ta) Sambath, Grandma (Yeay) Kim. Sino-Khmer: Heng, Meng, Ly, Mrs Lim. Cham: Ahmad, Fatimah, Musa, Halimah,
  Ismael, Zakariya, Mariam. Indigenous highland peoples (Bunong in Mondulkiri; Kreung, Tampuan and Jarai in Ratanakiri):
  short names such as Prou, Kan's sister Ny, Phan, Ly; say where they live ("Prou, from a Bunong village near Sen
  Monorom"). Malay/Chinese/Indian Malaysian names → one of these (Siti → Sreymom, Mei Ling → Chenda, Kavitha → Leakhena,
  Ganesh → Piseth, Puan Zainab → Mrs Channy, Auntie Ong → Auntie Heng ...). Names already neutral can stay.
- **Places:** Malaysia → Cambodia. Kuala Lumpur → Phnom Penh. KLCC / Petronas Twin Towers → Independence Monument or
  the Royal Palace riverside. Other Malaysian towns → Siem Reap, Battambang, Kampot, Kep, Sihanoukville, Kampong Cham,
  Kratie, Takeo, Kampong Thom, Pursat, Sen Monorom (Mondulkiri), Banlung (Ratanakiri), Koh Kong, Stung Treng.
  Sights: Angkor Wat, the Bayon, Tonle Sap lake and its floating villages, the Mekong riverside (Sisowath Quay), Central
  Market (Phsar Thmei), the Russian Market, Wat Phnom, Kratie's Irrawaddy dolphins, Bokor Mountain, Kep crab market,
  Koh Rong beaches, the Battambang bamboo train, Yeak Laom crater lake, Bou Sra waterfall, Phnom Kulen, Phnom Tamao
  wildlife centre (for "the zoo"), Kizuna Bridge. Langkawi/Redang → Koh Rong / Kep. Zoo Negara → Phnom Tamao.
  Petrosains → "the science museum". KLIA → Phnom Penh airport.
- **Homes:** flats/taman → a flat, a borey (gated housing estate), a shophouse on Street 271, a wooden stilt house in
  the village. Malaysian unit numbers "B-05-12" → "house No. 12, Street 63" (Phnom Penh streets are numbered).
- **Transport:** LRT/MRT/Rapid KL → city bus (Phnom Penh City Bus), tuk-tuk (remork), moto; KTM/ETS → the train to
  Sihanoukville or Battambang; ferry across the Mekong; boat on the Tonle Sap. Touch 'n Go → bus card / ABA mobile
  payment (or just "pay").
- **Food:** roti canai → num pang (Khmer baguette sandwich) or nom banh chok; mamak stall → noodle stall / kuy teav
  stall; nasi lemak → bai sach chrouk (prefer chicken) or fried rice; teh tarik → iced coffee with milk; kuih → num
  akor / num kom; cendol/ais kacang → sugarcane juice / iced dessert; satay → grilled skewers; durian (Kampot), mango,
  rambutan, lotus seeds, palm sugar (from the sugar palm, the national tree), num ansom (sticky-rice cake for festivals),
  fish amok, lok lak, Kampot pepper, Kep crab, fried bananas. Pasar malam → night market; kedai runcit → small shop /
  grocery; tamu → village market (phsar).
- **Festivals and events:** Hari Merdeka → **Independence Day (9 November)**; Malaysia Day → Constitution Day (24 Sep)
  or a class "friendship day". Hari Raya → **Khmer New Year (Choul Chnam Thmey, mid-April; games such as bos angkunh
  and chol chhoung, sand stupas at the pagoda, water splashing)** for most stories; keep Hari Raya Aidilfitri (Eid) only
  for a Cham family. Chinese New Year stays (Sino-Khmer families; ang pao → red envelopes). Deepavali/Thaipusam/Gawai/
  Kaamatan → **Water Festival (Bon Om Touk, November; long-boat races on the Tonle Sap in Phnom Penh, lantern boats)**,
  **Pchum Ben** (September/October; families visit pagodas and offer food for ancestors), Visak Bochea, the Royal
  Ploughing Ceremony, or a Bunong harvest celebration. Open house → family gathering / festival visit. Green packets →
  red envelopes / New Year money.
- **Values (light touch, never preachy):** respect for elders and teachers (sampeah greeting), helping the family at
  rice harvest, sharing, saving money in a box, honesty, caring for rivers, forests and the Tonle Sap, kindness to
  neighbours, Khmer, Cham and Indigenous friends learning together.
- **Be respectful:** monks and pagodas only in calm, respectful settings (no monks shopping, racing or handling money in
  puzzles); no pork or alcohol for Cham characters; no Khmer Rouge history, wars, landmines or border disputes; no
  jokes about the King or royal family; the flag only as a flag. Indigenous people are not "exotic": they go to school,
  shop and use phones like everyone else.
- **Weather:** tropical. Rainy season (May to October), dry season (November to April), floods, very hot April. No snow.
- **Adult notes (`adult`):** replace KSSR references with the MoEYS curriculum using §5: e.g. "Within the MoEYS Grade 4
  curriculum (Number: whole numbers to 100,000)" or "Enrichment: beyond the MoEYS Grade 4 content" or "Beyond primary
  (Grade 7 in Cambodia)". Keep the common-mistakes and tip parts. Bar model stays "bar model".
- **Images:** each `img` has `alt` text describing an AI picture (originally drawn for Singapore). Update the alt to the
  new names/places when the picture still fits (a girl, a classroom, a market, a school, a park, a row of buildings).
  **Delete the whole `img` property** (the SVG `art` fallback then shows) when the picture shows something that only
  Singapore or Malaysia has (Merlion, Marina Bay, Petronas Towers, MRT/LRT trains or signage, SG/MY flags, Hari Raya
  ketupat decorations, snow) or the old lion/tiger mascot. You may look at an image with the Read tool if the alt text
  leaves you unsure. Don't delete images just for a block of flats, a food court or a playground.
- **SVG text** inside drawings: change only words and symbols that are place-specific (`RM` → `$` or `riel`, "HDB",
  "Merdeka"...). Keep numbers unless you scaled money in that question.
  The drawing code stays in English. When the site is in Khmer, `js/labels.js` swaps each label for the Khmer in
  `js/i18n/labels.js`, so a new or changed label needs a line there: `node tools/i18n/labels.mjs` lists what is missing.

## 3. Translate to Khmer (a JSON file, not the JS)
After your English edits, for each of your unit files run
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<name>.en.json`
and write `i18n/km/<level>-<unitfile>.json` (e.g. `i18n/km/p1-unit1.json`; Grade 4 files are `i18n/km/p4-unit4b.json`)
with **the same keys** and the Khmer text as values. Translate every key. Then check it with
`node tools/i18n/build.mjs --check i18n/km/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING line.
Read the NUMBERS DIFFER lines too: a number should only differ if it was written in words on one side.
If you edit the English again later, re-extract and update the Khmer for the keys whose English changed.

Rules:
- Standard Khmer as in the MoEYS primary maths textbooks, warm and simple for children. Prefer imperative or neutral
  phrasing ("រកចំនួន…", "តើ…ប៉ុន្មាន?"); when you must address the pupil, use "ប្អូន".
- Keep **Western digits 0–9** in the Khmer text (answer boxes and checks use them; the site accepts Khmer digits typed
  by children). Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**`
  pairs, every HTML tag and attribute, digits, `$` amounts, symbols (+ − × ÷ = < >), and unit abbreviations next to
  answer boxes (cm, m, km, kg, g, l, ml, km/h). In prose you may write units in Khmer (សង់ទីម៉ែត្រ, គីឡូក្រាម...).
  Riel: "2,000 riel" → "2,000 រៀល"; dollars stay "$12" (or "12 ដុល្លារ" in prose).
- End sentences with "។". Khmer has no spaces between words; use a space only between phrases or around numbers and
  markup, as Khmer writers do. Do not insert zero-width spaces.
- Names in Khmer script: Kiri គិរី, Dara ដារ៉ា, Safiyah សាហ្វីយ៉ា, Kan កាន, Sophea សុភា. Other names: write them in
  Khmer script by sound (Sokha សុខា, Bopha បុប្ផា, Chenda ចិន្តា, Rithy រិទ្ធី, Visal វិសាល, Ahmad អាហ្មាត់,
  Fatimah ហ្វាទីម៉ះ, Prou ព្រូ). Places: ភ្នំពេញ, សៀមរាប, បាត់ដំបង, កំពត, កែប, ក្រចេះ, កំពង់ចាម, មណ្ឌលគិរី,
  រតនគិរី, សែនមនោរម្យ, ព្រះសីហនុ, អង្គរវត្ត, បឹងទន្លេសាប, ទន្លេមេគង្គ, ផ្សារធំថ្មី. Festivals: បុណ្យចូលឆ្នាំខ្មែរ,
  បុណ្យភ្ជុំបិណ្ឌ, បុណ្យអុំទូក (Water Festival), ទិវាឯករាជ្យ.
- Maths terms (MoEYS textbooks): ចំនួន, ចំនួនគត់, ខ្ទង់ (ខ្ទង់រាយ ខ្ទង់ដប់ ខ្ទង់រយ ខ្ទង់ពាន់), តម្លៃតាមខ្ទង់, ចំនួនគូ,
  ចំនួនសេស, ផលបូក, ផលដក, ផលគុណ, ផលចែក, សំណល់, ប្រភាគ, ភាគយក, ភាគបែង, ចំនួនចម្រុះ, ប្រភាគសមមូល, ទសភាគ,
  ភាគរយ, កត្តា, ពហុគុណ, ចំនួនបឋម, បរិមាត្រ, ផ្ទៃក្រឡា, មាឌ, មុំ, មុំកែង, ការេ, ចតុកោណកែង, ត្រីកោណ, រង្វង់, ផ្ចិត, កាំ,
  អង្កត់ផ្ចិត, បរិមាត្ររង្វង់, គូប, ប្រលេពីប៉ែតកែង, ស៊ីឡាំង, កោណ, ពីរ៉ាមីត, ស្វ៊ែ, មធ្យមភាគ, ផលធៀប, សមាមាត្រ,
  ល្បឿន, ចម្ងាយ, រយៈពេល, លំនាំ, ប៉ាន់ស្មាន, បង្គត់, ក្រាបរបារ / ដ្យាក្រាមសសរ (bar chart), ដ្យាក្រាមរង្វង់ (pie chart),
  គំរូរបារ (bar model), ធ្វើការថយក្រោយ (work backwards), ឧបមាថា / ការសន្មត (supposition), គោលការណ៍ទ្រុងព្រាប
  (pigeonhole principle), ដ្យាក្រាមវ៉េន (Venn diagram), ករណីអាក្រក់បំផុត (worst case), ចំនួនអវិជ្ជមាន (negative number).
- Story titles and topic titles: short and child-friendly. Keep the value of every string the same kind of thing: a hint
  stays a hint (no answer), an option stays short.
- A `kind: 'text'` answer (a word typed in a box) is checked against the English answer. If you see one whose answer is
  an English word (not a symbol or letter), add the Khmer word to the JS answer as an array, e.g.
  `answer: ['even', 'genap', 'គូ']` (keep any existing entries).

## 4. Check, then report
- `node tests.mjs` must print no FAIL lines for your topics (another helper may be mid-edit in other files; ignore theirs).
- Run your level's verify script (Grade 1–3, 5, 6: `python3 tools/verify/p1/*.py | grep -v "^OK" | tail`; Grade 4:
  `python3 tools/verify/unit4b.py | grep -v "^OK" | tail`). If you scaled money, update the matching `chk(...)` lines
  (computed and stored values) so the script recomputes the new answers. The Grade 1 to 3, 5 and 6 verify files are
  shared by several helpers: change only your own units' lines with small exact edits, and re-read the file first.
- `grep -niE "malaysia|ringgit|\\bRM ?[0-9]|\\bsen\\b|rimau|tiger|kssr|kpm|tahun|mamak|pasar|hari raya|merdeka|kampung|kuala|lrt|gawai|kaamatan|aisyah|wei ming|arjun|dayang|cikgu|singapore|hdb|leo\\b|chloe" <your files>`
  should only show things you decided to keep on purpose (e.g. Hari Raya for a Cham family).
- Write `docs/moeys/<level>-<unitfile>.md`: one table row per topic:
  `| topic id | English title | MoEYS grade and strand (or "Enrichment") | fit: Core / Partly / Enrichment / Beyond primary | note |`
  Note anything taught in a different grade in Cambodia, or not in the Grades 1–6 curriculum at all.
- Do not edit `catalog.js`, `app.js`, `engine.js`, `art.js`, `i18n.js`, `css`, other people's files, and do not run git.

## 5. MoEYS mathematics curriculum, Grades 1 to 6 (at a glance)
Source: MoEYS *Basic Education Curriculum: Mathematics, Grades 1–9* (strands: Number, Measurement, Geometry, Statistics,
Patterns and Algebra; 7 lessons a week in Grades 1–3, 6 in Grades 4–6). Textbooks were revised from 2018 with Japanese
(JICA) support; this summary follows the curriculum document.
- **Grade 1:** whole numbers to 100 (Khmer numerals), compare with < > =, ordinals to tenth, tens and ones; add with sums
  to 20, subtract within 20; halves and quarters of shapes; compare length/mass/capacity with non-standard units; money
  role-play with 50 and 100-riel notes; hours on a clock, days of the week, months; lines, 2D shapes, square, circle,
  cube, sphere; sorting and picture records; repeating patterns.
- **Grade 2:** numbers to 1,000 (Khmer and Arabic numerals, words), odd/even, place value, skip counting by 2, 3, 4, 5,
  10, rounding to 10 and 100; add/subtract within 1,000 (with and without carrying); multiplication as repeated addition,
  tables to 5 × 10; division as sharing and repeated subtraction; ½, ¼, ¾; m, kg, l; notes up to 1,000 riel; hour and
  half hour, calendar; cube, cuboid, cylinder; picture graphs; number patterns; "=" as "is the same as".
- **Grade 3:** numbers to 10,000, rounding to 10/100/1,000; written + − within 10,000; × up to 3-digit by 1-digit, tables
  to 10 × 10; ÷ 2-digit by 1-digit with remainders; factors; fractions 1/10 to 1, numerator/denominator, comparing
  (denominators 2, 4, 8), fraction of a whole number; money to 10,000 riel; m, dm, cm; kg, g; l, ml; conversions; time to
  the minute, timetables; regular/irregular shapes, triangles, perimeter of triangles/squares/rectangles, area of
  rectangles by counting squares; pyramids, cones, cylinders, nets; picture graphs; chance language; two-step problems.
- **Grade 4:** numbers to 100,000; + − within 100,000; × up to 4-digit by 1-digit and 3-digit by 2-digit; ÷ up to 4-digit
  by 1-digit and by 10; estimation; equivalent fractions (denominators 2, 4, 8), comparing like fractions; decimals with
  one place (+ − and ordering); money to 10,000 riel notes, profit and loss role-play; km, m, cm, mm; l, ml; kg, g;
  h/min/s; right angles, parallel lines, angles in degrees with a protractor; tallies and tables; missing numbers
  (3 + □ = 7).
- **Grade 5:** numbers to seven digits; × 4-digit by 2-digit; ÷ by 2-digit; brackets; divisibility by 2, 3, 5;
  fractions: + − like denominators, simplifying, × and ÷ by whole numbers, mixed ↔ improper, comparing; fractions →
  decimals → percentages; decimals to 2 places (+ −, × by whole numbers, rounding); percentages of amounts; ratio
  notation and simplifying; averages of costs, currency exchange; unit conversions with decimals; 12/24-hour time; map
  scales; acute/right/obtuse/straight angles; right-angled, isosceles, equilateral triangles; circles (centre, radius,
  diameter, circumference) with compasses; tables, line graphs, bar graphs, simple pie charts; the mean; missing numbers
  with all four operations (3 × □ = 21); explaining methods.
- **Grade 6:** whole numbers of any size; decimals to 3 places, all four operations, rounding; primes and composites,
  common factors and multiples; direct proportion; fractions with unlike denominators, × and ÷ of fractions and mixed
  numbers; fraction ↔ percentage, percentage of a quantity, profit and loss, simple interest; receipts and bills;
  distance-speed-time; volume with unit cubes, 1 l = 1,000 cm³, the hectare; angle sum of a triangle (180°),
  constructions with ruler and compasses; prisms, cones, pyramids, cylinders (models, nets); perimeter and area;
  choosing scales for bar and line graphs; letters for numbers, substituting, simplifying 4x + 2x.
- **Not in Grades 1–6 (say "Beyond primary" or "Enrichment"):** negative numbers, recurring decimals, area and
  circumference formulas for circles (Grade 5 only names the parts), volume of cylinders and cones, powers beyond
  squares/cubes, equations beyond simple unknowns and 4x + 2x, permutations and combinations, the pigeonhole principle,
  chickens-and-rabbits supposition, clock-hand angle problems, work-rate problems, defined operations, area of
  triangles/parallelograms by formula (only counting squares is listed), coordinates (not listed in Grades 1–6).

## Look and feel (since December 2026)

The site has its own look, different from the sister sites in other countries.

- **Motif:** krama checks. Any element with a `--k` colour can wear them: `background-color:var(--k); background-image:var(--checks)`. The fringe is `var(--fringe)`. Each grade has its own krama colour (`KRAMA` in `js/app.js`).
- **Colours:** sandstone paper, sugar-palm green, lotus pink, krama red, palm sugar and Tonle Sap blue, all in `:root` in `css/style.css`. Unit colours in the catalogs come from the same set and are dark enough for white or paper-coloured text.
- **Lettering:** Bree Serif for headings and Andika (made for new readers) for text. In Khmer, Moul for page titles and Battambang for text. Drawings keep Nunito, Baloo 2 and Kantumruy Pro, because their labels are placed for those widths.
- **Pictures:** soft coloured pencil on cream paper. The home page, grade pages, Cambodian-life pages and some others were redrawn in Canva; the rest were given the same finish with `python3 tools/pictures/pencil.py OUT_DIR/ img/p1/x.webp`. Run it once only, on a picture that is not yet in pencil.
- After changing `css/style.css` or `js/app.js`, raise the `?v=` in `index.html` so that visitors get both at once. After changing picture files, raise `PV` in `js/app.js`.
