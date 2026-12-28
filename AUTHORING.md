# Authoring guide: KH Maths Thinkers

Read this whole file before writing a unit. **`js/content/unit1.js` is the gold standard.** Read it fully and match its depth, tone, structure and polish.

## 1. What we are building
An interactive, self-checking web version of a maths-thinking course for Cambodian pupils from Grade 1 to Grade 6 (this section and sections 2–7 describe Grade 4, age 9–10; later sections add the other grades). English first, with a full Khmer version (see §16 and `LOCALISE.md`).
- The topic list comes from a copyrighted Chinese workbook. **Do not translate or copy its text, questions, numbers, stories or pictures.** Use its pages (`/home/claude/bookpages/NNN.jpg`) only to understand **which skills and problem types** each topic covers and how hard they get. Then write **your own** explanations, stories and questions with **different numbers and situations**, set in Cambodia.
- Maths Story pages must be **original Cambodian stories** too (the owner's decision): Sports Day relay plan (S1), counting the Independence Day parade (S2), and house numbers on numbered Phnom Penh streets as "two numbers, one place" (S3). Do not retell foreign history or legends.

## 2. Files you may touch
(Your lead tells you which file is yours, e.g. `unit4b.js`. Use that file name for the verify script too: `tools/verify/unit4b.py`.)
- **Only** your own `js/content/unitN.js` (it currently exports `{}`) and your own verification script `tools/verify/unitN.py`.
- Do **not** edit `js/art.js`, `js/engine.js`, `js/app.js`, `css/style.css`, `js/content/catalog.js`, `index.js` or other units. Other authors are working in parallel. Unit-specific SVG helpers go **inside your unit file** (build on the exports of `js/art.js`).
- Do **not** run git commands (no commit/push). The lead integrates.
- If you truly need an engine or CSS change, don't make it. Describe it in your final report and use a workaround.

## 3. Topic object (see unit1.js)
```js
const t05 = {
  id: 't05',                // must match catalog.js
  title: '…',               // may refine the catalog title, keep it short and child-friendly
  intro: '…',               // 1–2 sentences, inviting
  skills: ['…','…','…'],    // 3 chips
  img: { src: 'img/p4/t05-banner.webp', alt: '…' },  // AI banner (all levels now, see §8 and §13)
  art: () => svg(...),      // SVG banner: fallback only when there is no img (~360×220 viewBox)
  explore: {
    setup: '…',             // the situation
    art: () => svg(...),    // a DIFFERENT scene from the banner (~340×300 viewBox)
    steps: [ { who: 'leo'|'weiming'|'aisyah'|'arjun'|'chloe', mood?: 'happy'|'think'|'teach', text: '…', art?: () => html/svg }, … ]  // 4–7 steps, a dialogue that teaches (code keys: leo = Kiri, weiming = Dara, aisyah = Safiyah, arjun = Kan, chloe = Sophea)
  },
  keys: [ {title, text} ×4 ],   // exactly 4 "Remember" cards
  practice: [ … 7–9 questions … ],
  adult: '…',               // notes for parents/teachers: MoEYS curriculum link (within Grade 4 / Grades 5–6 / enrichment), common mistakes, a tip
};
export default { t05, t06 };    // export every topic of your unit by id
```
Topic ids come from `js/content/catalog.js` (e.g. Unit 3 = t07, t08, L2; Unit 4 = t09–t13, S1; Unit 6 = t16–t19, S2; Unit 8 = t21, t22, S3; Unit 13 = CZ).

## 4. Question types (engine.js)
Every question has `id` ('a','b',… unique within the topic), `level` 1–3, `prompt`, `hint`, `solution` (string or array of steps), and optionally `art` (an SVG string, **not** a function) and `explain`.
- `mcq`: `options: [...]`, `answer: 2` (single) or `answer: [0,3]` (choose all). Options may contain HTML/markup. Make distractors **plausible**: each should be a typical mistake.
- `compare`: `pairs: [[left, right, '<'|'='|'>'], …]`
- `blanks`: `template` with `{0}` input, `{f:0,1}` fraction (numerator, denominator), `{m:0,1,2}` mixed number; `blanks: [{answer, size?:'sm', kind?:'text', label?}]`. Number answers accept equivalent typed forms (0.5 = 1/2), but a typed fraction must be in its **simplest form** (10/24 is rejected with a "simplify" nudge). Store fraction answers in simplest form. `answer` may be an array of acceptable values. Use `kind:'text'` only for short words/letters (case-insensitive, spaces ignored).
- The checker needs **one unambiguous answer**. Avoid open-ended questions, or questions where several answers are correct but only one is accepted. If several are correct, list them all in `answer: [..]`, or rephrase (e.g. "the smallest possible…").

Markup in any text: `[[f:3/4]]` fraction · `[[m:2 1/3]]` mixed number · `[[r:0.1(6)]]` recurring decimal · `**bold**` · plain HTML (`<b>`, `<i>`, tables with `class="tbl"`, `<span class="hl">` highlight). Inside `[[f:..]]` do not put HTML containing `/`. Use `frac(a,b)` from `../format.js` instead.

## 5. Quality bar (non-negotiable)
**Maths accuracy**
- Every answer must be correct. Write `tools/verify/unitN.py`, which **independently recomputes** every numeric answer (brute force or simulation where possible: digit puzzles by search, pigeonhole and Venn by formula plus a check, scheduling by enumeration). Print each question id with the computed and the stored answer. All must match.
- Check that every puzzle has a **unique** solution (search all possibilities).
- Run `node tests.mjs` (all answer keys must pass the site's own checker).
- Units, money (`$12.50` or `2,000 riel`; see `LOCALISE.md` §2), time (24-h or a.m./p.m. used consistently) and measurement must be realistic.

**Pedagogy**
- Explore: a short story dialogue that **builds** the idea (problem → attempt → insight → method → check). Use worked visuals: bar models, tables, number lines, diagrams.
- Practice difficulty: about 3 × ★, 3 × ★★, 2–3 × ★★★. Start gentle, end with a genuine challenge.
- Hints nudge without giving the answer. Solutions are clear numbered steps that a 10-year-old can follow, ending with the answer in **bold**.
- Use these methods and terms: **bar model** (គំរូរបារ), **supposition** (ការសន្មត), **working backwards** (ធ្វើការថយក្រោយ), **remainder** (សំណល់), "units and parts".
- Mark honestly in `adult` whether the topic is within the MoEYS Grade 4 curriculum or enrichment (Grades 5–6, beyond primary, or olympiad style). `LOCALISE.md` §5 summarises the curriculum for Grades 1–6.

**Cambodian localisation** (full detail, with names, places, food, festivals and money rules, in `LOCALISE.md`)
- British spelling (colour, metre, litre, practise as a verb, centre). Metric units. Money in **riel** for small everyday buys (no decimal riel, notes not coins) and **US dollars and cents** for bigger things; 4,000 riel = $1.
- Contexts: the market (phsar) and Central Market, noodle and num pang stalls, the school gate snack stalls, morning and afternoon school shifts, tuk-tuks, motos, the Phnom Penh city bus, boats on the Tonle Sap and the Mekong, rice fields and stilt houses, Angkor Wat, Kep, Kampot, Kratie, Mondulkiri and Ratanakiri. Festivals: Khmer New Year, Pchum Ben, the Water Festival, Independence Day, Chinese New Year for Sino-Khmer families, Eid for Cham families. Food: bai sach chrouk, nom banh chok, kuy teav, fish amok, num ansom, sugarcane juice, mangoes, rambutans, palm sugar.
- Names: a respectful mix of Khmer, Sino-Khmer, Cham and Indigenous highland names (e.g. Sokha, Bopha, Chenda, Rithy, Heng, Mrs Lim, Ahmad, Fatimah, Prou), with Teacher Sokha, Mr Sok, Mrs Channy, Grandpa (Ta) Sambath. The recurring cast: **Kiri** (an elephant calf from Mondulkiri in a red-and-white checked krama, the teacher voice), **Dara** (Khmer boy, Phnom Penh), **Safiyah** (Cham girl, Kampong Cham, wears a headscarf), **Kan** (Bunong boy, Sen Monorom), **Sophea** (Khmer girl, Siem Reap).
- Keep it warm and inclusive, and follow the "be respectful" rules in `LOCALISE.md` (monks and pagodas only in calm settings, no pork or alcohol for Cham characters, no war history, no jokes about the royal family).

**Cambodia adaptation checklist (the user's top priority; check every topic before reporting)**
- [ ] The explore story and the banner/explore art are set somewhere recognisably Cambodian.
- [ ] At least 6 of the 7–9 practice questions have a Cambodian setting (place, food, transport, school life, festival or national event). Bare-number drills only where the skill is pure technique.
- [ ] Names cover a mix across the topic (not all one group); titles like Mr/Mrs/Teacher/Grandpa/Grandma are used naturally.
- [ ] Money is in riel or $/cents at realistic Cambodian prices. Units are metric. Spelling is British.
- [ ] Nothing reads as translated from another country (no yuan/jin/li, no ringgit, no Singapore or Malaysian places or school customs) (this applies to Maths Story pages too).
- [ ] The adult notes link to the MoEYS mathematics curriculum (Grade 4 / Grades 5–6 / enrichment / beyond primary) and use the terms above (bar model, units and parts, supposition).
- [ ] Every English string has its Khmer translation in `i18n/km/` (§16).

**Visual quality**
- Every topic needs a **unique banner** and a **different explore scene** (at every level these are now AI pictures, see §8 and §13; the SVG rules below apply to Kiri and the diagrams), plus question diagrams wherever a picture helps (geometry **must** have accurate diagrams drawn to match the numbers: angles look like their size, lengths in proportion).
- Use `js/art.js` exports: `svg, leo, leoFace, kid(key,{x,y,s,mood,pose:'stand'|'wave'|'cheer'|'think',flip}), kidFace, cloud, tree, hdb, mrt (old names kept for code; draw Cambodian buildings), heroScene, fractionCircle(s), prata, cup, bottle, matchSquares, matchPattern, bars (bar models), balance, kopi, kayaToast, eggs, mysteryBox, KUEH, kuehBox, table, puddle, ink, stroke`. Build new unit-specific helpers inside your unit file in the **same style**: flat colours, `stroke="#23304a" stroke-width="3"`, rounded joins, palette teal `#0f9d94`, coral `#ff6b5b`, sun `#ffc94a`, grape `#7b61ff`, leaf `#3dbb6b`, sky `#4aa8ff`. Text in SVG: `font-family="Baloo 2, sans-serif"` (headings) or `Nunito, sans-serif`, weight 800.
- Kids are about 150 units tall at s=1 (head centre at y=0, feet at about y=115). Kiri (`leo` in code) is similar.
- SVG `viewBox` is required. For question diagrams add `style="max-width:NNNpx"` so small diagrams are not blown up (pass it as the 4th arg of `svg()`).

## 6. Workflow (take your time, quality over speed)
1. Read `AUTHORING.md` and `js/content/unit1.js` in full. Skim `js/art.js` and `js/engine.js`.
2. Look at the book pages for your topics (Read the jpgs) **only to understand the skills and the difficulty ladder**. Then close them and design your own.
3. Plan each topic: the key idea, the explore story, 4 keys, and a question list with answers. Solve every question yourself.
4. Write `unitN.js`. Write `tools/verify/unitN.py` and run it. Run `node tests.mjs`.
5. Render: a server is already running on port 8765 at the repo root (if `curl -s localhost:8765 >/dev/null` fails, start `cd /home/user/mathkh && nohup python3 -m http.server 8765 &`). Run `python3 tools/pages.py <ids> 1100 1 uN_` and also at width 390 (scale 2) for mobile. Use `python3 tools/crop.py` to split tall screenshots, and **Read the images**. Check every illustration, diagram, fraction and table. Fix anything ugly, overlapping, cut off or mismatched with the numbers.
6. Click through at least two questions per topic with Playwright (wrong answer → hint, wrong again → solution; right answer → praise) to make sure the template inputs work.
7. Final self-review: re-read every prompt, hint and solution for typos, ambiguity, spelling and maths. Then report back.

## 7. Final report (your last message)
Topic ids done, number of questions, a one-line summary per topic, the verify output summary, any requested engine/CSS changes, and anything you're unsure about.

## 8. Grade 5 (added 2026-11-30)
Everything above applies to Grade 5 too, with these differences.
- **Files:** `js/content/p5/catalog.js` (course map), `js/content/p5/index.js` (imports the unit files), `js/content/p5/unitN.js`, and `tools/verify/p5/unitN.py`. Images go in `img/p5/`.
- **Ids** carry a `p5` prefix (`p5t01`, `p5S1`, `p5L1`, `p5CZ`), because progress is stored by topic id and Grade 4 already uses `t01`, `S1` and so on. Each unit file exports `{ p5t01: t01, … }`.
- **Routes:** `#/` is the all-grades index, Grade 4 home is `#/p4`, Grade 5 home is `#/p5`, and topic pages are `#/t/<id>` for every grade. Route and id prefixes keep `p1`…`p6`; every label says Grade.
- **Source pages:** `/home/claude/bookpages5/NNN.jpg`. Book page p is image p + 8 (book p.2 = `010.jpg`). Use them only for the skill list and the difficulty ladder, never for text, numbers or pictures.
- **Pupils' age:** 10–11. The curriculum fit in `adult` refers to the MoEYS Grade 5 curriculum (and says honestly when a topic is Grade 6, beyond primary or enrichment).
- **Illustrations:** the owner asked for AI-generated scene illustrations for Grade 5. Each topic has `img` (banner) and `explore.img` (a different scene that matches the explore story): `{ src: 'img/p5/tNN-banner.webp', alt: '…' }`. Kiri stays the hand-drawn SVG mascot, used in the dialogue and the hero. **Maths diagrams stay hand-coded SVG** so that they match the numbers exactly. An AI picture must never carry numbers or facts that a question depends on.
- **AI image pipeline** (Canva connector): `generate-image` (16:9, soft coloured pencil on cream paper (see LOCALISE.md, "Look and feel"), Cambodian setting, Khmer, Cham and Indigenous pupils in Cambodian school uniform (white shirt, dark-blue shorts or skirt), "no text") → `create-design` with the media ids as references ("each page contains only the referenced illustration, edge to edge") → `export-design` as PNG, width 1300 → open each export URL in the cloud browser at 1600×992 → `python3 tools/grab_ai.py <screenshot> img/p5/<name>.webp` crops the backdrop and saves WebP. The sandbox cannot download from Canva directly. Check every image: no garbled text, no wrong flags or uniforms, characters drawn respectfully, and it matches the story.

## 9. Grade 6 (added 2026-11-30)
Same as Grade 5 (section 8), with these differences.
- **Files:** `js/content/p6/` (catalog, index, `draw.js`, `unitN.js`) and `tools/verify/p6/unitN.py`. Images in `img/p6/`. Ids use the `p6` prefix (`p6t01`, `p6S1`, `p6L1`, `p6CZ`). Home is `#/p6`.
- **Source pages:** `/home/claude/bookpages6/NNN.jpg` (book page p = image p + 8). Topic sequence only.
- **Pupils' age:** 11–12; `adult` notes refer to the MoEYS Grade 6 curriculum and say honestly when a topic is beyond primary (Grade 7 or later) or enrichment.
- **Negative answers:** add `signed: true` to a blank so the phone keyboard can type a minus sign.
- **`p6/draw.js`** adds `numberLine(a, b, {…})` on top of the Grade 5 helpers.
- **Image pipeline (faster):** generate images, then `insert_fill` each media id onto one of the 10 pages of the scratch Canva design `DAHcXslrzrY` (left 0, top 0, 1920 × 1080), commit, export PNG width 1300, open each URL in the cloud browser and run `grab_ai.py`. If Canva adds a small sparkle mark in a corner, run `python3 tools/desparkle.py img/p6/<name>.webp [r0 b0 r1 b1]` and check `/home/claude/scratch/corner.png`.
- **Diagram check:** `python3 tools/svgsheet.py <ids> out.png` makes one contact sheet of every diagram; also check that no page is wider than 390 px.

## 10. Grade 3 (added 2026-11-30)
Same as Grades 5 and 6 (sections 8–9), with these differences.
- **Files:** `js/content/p3/` (catalog, index, `draw.js`, `unit1.js` … `unit12.js`) and `tools/verify/p3/` (`unit1.py` … `unit7.py`, `unit8_12.py`). Images in `img/p3/`. Ids use the `p3` prefix (`p3t01`–`p3t26`, `p3S1`–`p3S3`, `p3L1`–`p3L4`, `p3CZ`). Home is `#/p3`.
- **Source pages:** `/home/claude/bookpages3/NNN.jpg`. Topic sequence only.
- **Pupils' age:** about 9. Keep sentences short, numbers small and contexts familiar (school, home, the market, noodle stalls, parks). `adult` notes refer to the MoEYS Grade 3 curriculum and say honestly when a topic is enrichment.
- **Fractions:** only answers in simplest form count.
- **`p3/draw.js`** re-exports the Grade 6 helpers; unit files keep their own small helpers (`bars`, `beads`, `piles`, `graph`, `grid`, `venn` and so on).
- **Stories and pictures:** every explore setup must agree with its picture (who is in it, the setting, the time of day). Rewrite the story, or regenerate the picture, when they disagree.
- **Downloading exports:** first try `curl -sS -o out.png "<export url>"` in the workspace, then convert it straight to WebP with PIL (resize to width 1200 if wider, quality 84). Don't use `grab_ai.py` on it, because that script crops a browser backdrop. Gi has asked for `export-download.canva.com` to be allowed. If curl gets a 403 from the proxy, fall back to opening each URL in the cloud browser. Don't export many pages as one combined image for the browser route, because the browser shrinks it to fit the window.

## 11. Grade 2 (added 2026-12-01)
Same as Grade 3 (section 10), with these differences.
- **Files:** `js/content/p2/` (catalog, index, `draw.js`, `unit1.js` … `unit10.js`) and `tools/verify/p2/` (`unit1_4.py`, `unit5_10.py`). Images in `img/p2/`. Ids use the `p2` prefix (`p2t01`–`p2t24`, `p2S1`–`p2S3`, `p2L1`–`p2L5`, `p2CZ`). Home is `#/p2`.
- **Source:** the second-level workbook scans (`p2a.pdf` on Gi's PC; page images in `/home/claude/bookpages2/`). Topic sequence only.
- **Pupils' age:** about 8. Use whole numbers within 1000, times tables to 10, and very short sentences.
- **Cube drawings:** `unit5.js` has its own oblique `isoCubes` (`towers`, rows[0] = back row, column 0 = left) so that no cube is hidden. Say "no cubes are hidden behind" in the setup when it matters.
- **Pictures decide the numbers:** when a picture shows a countable amount (books in a stack, cakes left on a tray, fruit on a balance), change the story's numbers to match it, then update the verifier. In Grade 2 this changed t03 (3 oranges = 1 mango), t22 (4 times, 9 more) and t23 (4 cakes left).
- **Canva page limit:** Canva refuses to edit a design with 102 pages or more. Keep each scratch design to about 35 pages and start a new one (copy a blank design) when it fills up.
- **Signs and menus:** AI pictures sometimes add prices or poster words. Paint them out with PIL (fill with the nearby colour, then blur lightly) and check a zoomed crop.

## 12. Grade 1 (added 2026-12-01)
Same as Grade 2 (section 11), with these differences.
- **Files:** `js/content/p1/` (catalog, index, `draw.js` re-exporting `../p6/draw.js`, `unit1.js` … `unit10.js`) and `tools/verify/p1/all.py`. Images in `img/p1/`. Ids use the `p1` prefix (`p1t01`–`p1t25`, `p1S1`–`p1S2`, `p1L1`–`p1L4`, `p1CZ`). Home is `#/p1`.
- **Source:** the first-level workbook scans (`p1a.pdf` on Gi's PC; page images in `/home/claude/bookpages1/`). Topic sequence only.
- **Pupils' age:** about 7. Use whole numbers within 100 (place value to 3 digits only in unit 1 and the digit-card page), adding and taking away only, and very short sentences.
- **Shared drawings:** Grade 1 borrows `isoCubes`, `towers`, `wall`, `gridShape`, `column`, `bars`, `queue` and `flow` from the Grade 2 units instead of copying them.
- **Getting pictures out of Canva:** downloads from `export-download.canva.com` are blocked in the workspace. The reliable route is the desktop browser pane: open the export URL, run a script in the page that draws the PNG on a canvas, saves it as a 1200-px WebP download, then copy it from Downloads into the connected WDY folder and stage it. Export links expire after a few hours, so export again (one page at a time is fine) if a link returns 403.
- **Painting out text:** use OpenCV inpainting (`cv2.inpaint`, Telea) for small marks on plain or patterned areas, and a feathered patch copied from just beside the mark for larger areas such as the corner sparkle watermark. Keep the untouched originals in a scratch folder so each fix starts clean.


## 13. Grade 4 illustrations (added 2026-12-06)
Grade 4 now matches the other levels: each topic has an AI `img` banner and `explore.img` scene in `img/p4/` (plus `img/p4/hero.webp`), made with the same Canva pipeline as section 12.
- The old SVGs are backed up in `img/p4/svg-backup/` (see its README). Banner `art()` code is kept as a fallback.
- Explore SVGs that carry maths (menus, prices, number cards, diagrams, the relay board, the attendance clues) still show next to the story as `explore.art`. Purely decorative scenes were renamed `explore.svgArt` and no longer render.
- Downloads from `export-download.canva.com` are blocked both in the cloud workspace and in the device shell. Export the pages as one PDF and have a Remote Control session on Gi's PC save it into the WDY folder, then extract the page images with PyMuPDF.

## 14. Engaging pages: opening puzzle, try-first, explorers (added 2026-12-06)
These features came from the secondary pages of the original Singapore site; any topic can adopt them one at a time, and nothing changes for a page that leaves the new fields out.
- **Opening puzzle (`hook`):** a real decision a pupil might face (class T-shirt prices, pocket money and a savings box, bus or tuk-tuk fares, sports day, games), never adult-only settings such as parking fees. Fields: `kicker`, `title`, `story`, optional `cards` (quotes or facts shown as cards) and `talk` (cast lines that disagree), then `try`, `explorer`, `build` (expressions the pupil types, checked live with `kind: 'expr'`), `decide` (a normal question, not counted in the stars) and `wrap` (cast lines; show good values through what they do).
- **Try it first (`master.try`):** `{ template, blanks, hint? | nudge?(values) }`. The worked steps stay hidden until the pupil checks an attempt or presses "I've had a go, show me"; two wrong tries open them anyway. A `nudge` function should say which way to adjust (more/fewer, higher/lower), never the answer. Attempts are not scored.
- **Explorers (`type.explorer`, `hook.explorer`):** `{ title, intro, slider: { min, max, step, value, label, unit }, view: x => ({ svg, readout, note }) }` using `lineGraph`, `track` and `fillBar` from `js/explorer.js`. Graphs can be dragged as well as slid. Use `note` to mark the moment worth noticing (the crossing, the catch-up), and pick numbers so that moment lands on a slider step. Explorer labels go through `t()`, so add any new UI string to the `KM` dictionary in `js/i18n.js`.
- **Checks:** `tests.mjs` checks every `try` and `hook` answer; add them to the unit's verify script too.

## 15. Thinking skills (`think` labels, added 2026-12-06)
Build thinking skills in through the tasks themselves, never as a lecture or a moral.
- **The `think` label.** Any practice question may set `think` to one of the keys of `THINK` in `js/engine.js`. It shows as a small chip above the prompt (in Khmer in Khmer mode). Use it only where the task really asks for that kind of thinking.

  | `think` | Chip | Strand | Typical task |
  |---|---|---|---|
  | `error` | 🔍 Spot the error | Critical thinking | A cast member's working with one slip: find the line, or give the correct answer |
  | `explain` | 💬 Explain your thinking | Communication | A `proof` self-check (counterexample, "why does this always work?"), or an MCQ of reasons |
  | `compare` | ⚖️ Compare methods | Adaptive thinking | Two or more methods or formulas: which are right, which is quicker and why |
  | `data` | 📊 Read the data | Information skills | A table or record to read and question (market sales, rainfall, bus timetables, binary) |
  | `team` | 🤝 Work it out together | Collaboration | Each person holds part of the answer or does part of the job; combine them |
  | `world` | 🌏 Around the world | Global and cross-cultural literacy | Partner schools abroad, time zones, exchange rates (4,000 riel = $1), cities elsewhere |
  | `create` | 💡 Invent your own | Inventive thinking | Design an operation, equation or pattern with a given property, then test it |
  | `check` | ✅ Does it make sense? | Critical thinking | Is the answer sensible in context: round up for tuk-tuks or fencing, test a pattern, distrust an impossible record |

- **Still checkable.** Each task is a normal `mcq`, `blanks` or `proof` item with one unambiguous answer (or a self-check checklist), a hint and a solution, and goes into the unit's verify script. Open-ended "explain" and "invent" tasks use `type: 'proof'` with a 3-point `checklist`.
- **Values through actions.** Let the cast show values in what they do: Kan owns up to a copying mistake, Sophea posts the class-fund receipt, the class rechecks a receipt instead of rounding an impossible answer, a river clean-up on the Mekong, a gift and a sampeah for Teachers' Day, helping the family at rice harvest, Khmer, Cham and Indigenous friends working together. Never add a closing moral.

## 16. Khmer translation (added 2026-12-06)
The English in the `.js` files is the source; Khmer lives in JSON files, so English edits never break the site.
- **Topic content:** `node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/p1-unit1.en.json`, translate every value into `i18n/km/p1-unit1.json` (Grade 4 files: `i18n/km/p4-unit4b.json`), then `node tools/i18n/build.mjs --check i18n/km/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING line. The build writes `js/i18n/km/<level>.json`; each entry stores a hash of the English, so a string whose English changed falls back to English until it is translated again.
- **Course catalogs:** every part/unit/topic title, blurb, tag, kicker and chapter in `js/content/**/catalog.js` needs an entry in `i18n/km/catalog.json` (English → Khmer). Keep the feature prefixes as `រឿងគណិតវិទ្យា៖ ` (Maths Story) and `គណិតវិទ្យាក្នុងជីវិត៖ ` (Maths in Life).
- **Site shell:** every string passed to `t()`/`tr()` in `js/app.js`, `js/engine.js` and `js/explorer.js` (plus the `THINK` labels, the `ART` labels and the level-home `HEROES` text) needs a `KM` entry in `js/i18n.js` whose key is the exact English.
- **Rules:** standard Khmer as in the MoEYS textbooks, warm and simple, Western digits 0–9, every placeholder, markup tag, `$` amount and unit abbreviation kept exactly; see `LOCALISE.md` §3 for the glossary and names.
- **Check:** `node tools/i18n/test.mjs` must report 0 problems.

## 17. Marking and saved progress (December 2026, ported from mathsg section 17a)

- **Where:** `js/marking.js` decides what is wrong with an answer and holds every feedback sentence (`SAY`). `js/units.js` holds the units in English and Khmer. `js/store.js` holds what counts as solved alone, solved with help, or solution opened. `js/engine.js` only draws the question.
- **Units:** the engine reads the unit from the text beside the box, in the English or the Khmer template: `{0} cm`, `${0}`, `{0} riel`, `{0} រៀល`. A bare number or that unit is accepted, any other unit is not. If the unit is not printed beside the box, set `unit: 'cm'` on the blank. If the next word only looks like a unit (`five {0}s`), set `unit: ''`. `tests.mjs` fails when the two languages give a box different units.
- **Labels:** a screen reader hears the question number, the blank's `label` (or the words before the box) and the unit.
- **Tries:** only a wrong value uses up a try. An equal but unsimplified fraction, another unit, a zero denominator or an unreadable answer gets its own message.
- **Khmer:** every line in `SAY` and `SHOW` needs an entry in `js/i18n.js`; `tools/i18n/test.mjs` checks this.
- **After changing `engine.js`, `store.js` or `i18n.js`:** change the `?v=` date in every import (`grep -rn "?v=2026" js index.html`), or returning visitors may get a mix of old and new files.
- **After adding, moving or renaming a topic, a question id or a topic picture:** run `node tools/summary.mjs`. The site first loads only `js/content/summary.js` (topic ids, question ids, pictures) and fetches a topic's own unit file when a pupil opens it (`js/content/load.js`). `tests.mjs` fails while the summary is out of date. The local words are built the same way, one file per topic, in `js/i18n/km/topics/`.

## 18. Lesson pages: section links and data tables (December 2026, ported from mathsg section 17b)

- **Section links:** `js/lesson.js` draws the strip that stays in view (example, key idea, current question). They are buttons, not `#` links, because the router uses the part after `#`.
- **Graphs:** `dataTable()` in `js/datatable.js` adds "Read this graph as a table" under a graph. Put in it only what the graph shows, never the answer. Its words need Khmer in `js/i18n/labels.js`.
- **Picture descriptions:** say what is drawn, with its numbers, and leave the reasoning to the pupil.
- **Narrow phones:** check 320, 360 and 390 px in both languages. Nothing should be wider than the screen.
- **After a deploy with new file addresses** (a new file or a new `?v=`): wait about a minute after GitHub reports success before opening the site, or Cloudflare may keep a "missing file" answer.
