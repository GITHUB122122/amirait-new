import { readSettings } from '../settings.js';
import { getModule, getSection, imagesIn, sections } from './modules';

/* Where each image is used, as { src: [names] }, so deleting one can warn first. */
export async function findUsage(store) {
  const usage = {};
  const note = (srcs, name) => { for (const src of new Set(srcs)) (usage[src] ??= []).push(name); };
  for (const key of ['projects', 'video-testimonials']) {
    const mod = getModule(key);
    for (const item of await store.list(mod)) note(imagesIn(mod.fields, item).map(([, src]) => src), item[mod.title]);
  }
  const settings = await readSettings();
  for (const key of Object.keys(sections)) note(imagesIn(getSection(key).fields, settings[key]).map(([, src]) => src), getSection(key).label);
  return usage;
}
