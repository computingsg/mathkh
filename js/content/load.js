// Fetches a topic's own file when a pupil opens the topic. Until then TOPICS holds an outline of it: its id, its
// picture and the ids of its questions, which is all that the home, level and My Stars pages use.
// tests.mjs checks that every topic loaded this way is the same as in index.js.
import { FILES, SUMMARY } from './summary.js';

export const TOPICS = {};
for (const [id, [ids, img]] of Object.entries(SUMMARY)) TOPICS[id] = { id, img, practice: ids ? ids.split(' ').map(q => ({ id: q })) : [] };

const fileOf = {};
for (const [file, ids] of Object.entries(FILES)) for (const id of ids) fileOf[id] = file;

const loaded = new Set();
export const isLoaded = id => loaded.has(id);

/** Resolves to the whole topic. Rejects if its file does not arrive. */
export async function loadTopic(id) {
  if (!loaded.has(id)) {
    const topic = (await import('./' + fileOf[id])).default[id];
    if (!topic) throw new Error(`${id} is not in ${fileOf[id]}`);
    if (SUMMARY[id][1]?.alt) topic.img = SUMMARY[id][1]; // a picture that index.js adds
    TOPICS[id] = topic;
    loaded.add(id);
  }
  return TOPICS[id];
}
