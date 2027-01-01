/* The single forms of the admin (sections in lib/admin/modules.js): stored values over the built in ones. */
import { connect } from './db/connect.js';
import { Setting } from './db/models.js';
import { defaults } from './defaults.js';
import { blankRow, getSection, sections } from './admin/modules.js';

function merge(key, stored = {}) {
  return Object.fromEntries(getSection(key).fields.map((f) => {
    const start = defaults[key][f.name];
    const value = stored[f.name] ?? start;
    if (f.type !== 'rows') return [f.name, value];
    // A field added to the form later starts out empty in rows saved before it.
    const rows = f.fixed ? start.map((row, i) => value[i] ?? row) : value;
    return [f.name, rows.map((row) => ({ ...blankRow(f), ...row }))];
  }));
}

/* { homepage: {…}, company: {…}, … } */
export async function readSettings() {
  await connect();
  const saved = new Map((await Setting.find().lean()).map((d) => [d._id, d.value]));
  return Object.fromEntries(Object.keys(sections).map((key) => [key, merge(key, saved.get(key))]));
}

export async function readSection(key) {
  await connect();
  const doc = await Setting.findById(key).lean();
  return { value: merge(key, doc?.value), updatedAt: doc?.updatedAt?.toISOString() ?? null };
}

export async function writeSection(key, value) {
  await connect();
  await Setting.updateOne({ _id: key }, { $set: { value } }, { upsert: true });
  return readSection(key);
}

/* { company: '2027-01-01T…' } for the forms that have been saved */
export async function sectionDates() {
  await connect();
  return Object.fromEntries((await Setting.find().select('updatedAt').lean()).map((d) => [d._id, d.updatedAt?.toISOString()]));
}
