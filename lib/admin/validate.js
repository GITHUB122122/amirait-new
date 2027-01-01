import { emptyValue, isContent, isList, slugify } from './modules.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isHttps = (v) => {
  try { return new URL(v).protocol === 'https:'; } catch { return false; }
};
// Paths on this site only. store.js then checks the image really is in the media library.
const isImage = (v) => /^\/(?![/\\])[^\\]*$/.test(v);

function check(field, value) {
  if (isList(field)) {
    if (value.length > (field.maxItems ?? 50)) return `Use ${field.maxItems ?? 50} items or fewer.`;
    if (field.type === 'checks' && value.some((v) => !field.options.some((o) => o.id === v))) return 'Choose from the listed options.';
    if (field.type === 'images' && !value.every(isImage)) return 'Choose images from the media library.';
    if (field.type === 'lines' && value.some((v) => v.length > field.max)) return `Keep each line under ${field.max} characters.`;
    return null;
  }
  if (field.type === 'bool' || !value) return null;
  if (field.max && value.length > field.max) return `Keep this under ${field.max} characters.`;
  if (field.type === 'select' && !field.options.some((o) => o.id === value)) return 'Choose from the listed options.';
  if (field.phone && value.replace(/\D/g, '').length < 6) return 'Enter a full phone number.';
  if (field.type === 'email' && !EMAIL.test(value)) return 'Enter a valid email address.';
  if (field.type === 'url' && !isHttps(value)) return 'Enter a full link starting with https://';
  if (field.type === 'slug' && !SLUG.test(value)) return 'Use lowercase letters, numbers and single hyphens.';
  if (['image', 'upload'].includes(field.type) && !isImage(value)) return 'Choose an image from the media library.';
  return null;
}

function clean(field, value) {
  if (field.type === 'bool') return value === true;
  if (isList(field)) {
    return Array.isArray(value) ? value.filter((v) => typeof v === 'string').map((v) => v.trim()).filter(Boolean) : [];
  }
  return typeof value === 'string' ? value.trim() : emptyValue(field);
}

const ADD = { publish: 'Add this before publishing.', save: 'Add this before saving.' };

/* A locked field keeps its stored value, whatever was sent, until the field it follows changes. */
function keep(field, data, current) {
  const before = current?.[field.name] ?? emptyValue(field);
  const changed = field.follows && data[field.follows] !== (current?.[field.follows] ?? '');
  if (field.copy) return changed || !before ? data[field.follows] : before;
  return changed ? emptyValue(field) : before;
}

/* Cleans and checks one set of fields. Rows are checked the same way, with errors keyed like phones.0.number.
   `current` is what is stored now. */
function readFields(fields, input, current, { strict = true, always, hint = ADD.save, path = '' }, errors) {
  const data = {};
  for (const field of fields) {
    if (field.locked) {
      data[field.name] = keep(field, data, current);
      continue;
    }
    const key = path + field.name;
    if (field.type === 'rows') {
      const rows = Array.isArray(input[field.name]) ? input[field.name].filter((r) => r && typeof r === 'object' && !Array.isArray(r)) : [];
      const limit = field.maxItems ?? 50;
      if (rows.length > limit) errors[key] = `Use ${limit} or fewer.`;
      else if (field.required && !rows.length) errors[key] = `Keep at least one ${field.one}.`;
      const id = field.fields.find((f) => f.type === 'key')?.name;
      const stored = (row) => (id && row[id] ? current?.[field.name]?.find((r) => r[id] === row[id]) : undefined);
      data[field.name] = rows.slice(0, limit).map((row, i) => readFields(field.fields, row, stored(row), { strict, hint, path: `${key}.${i}.` }, errors));
      fillKeys(field, data[field.name]);
      continue;
    }
    const value = clean(field, input[field.name]);
    data[field.name] = value;
    const missing = isList(field) ? !value.length : !value;
    if (missing && field.required && (strict || field.name === always)) errors[key] = hint;
    else {
      const problem = check(field, value);
      if (problem) errors[key] = problem;
    }
  }
  return data;
}

/* A row's key names its place on the page, such as /work#kedari. It is made once from the row's name and then kept. */
function fillKeys(field, rows) {
  const key = field.fields.find((f) => f.type === 'key');
  if (!key) return;
  const used = new Set();
  const kept = new Set();
  for (const row of rows) {
    if (SLUG.test(row[key.name]) && !used.has(row[key.name])) {
      used.add(row[key.name]);
      kept.add(row);
    }
  }
  for (const row of rows) {
    if (kept.has(row)) continue;
    const base = slugify(row[key.from]) || field.one;
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(row[key.name] = id);
  }
}

const result = (data, errors) => ({ data, errors: Object.keys(errors).length ? errors : null });

/* Returns only known fields, cleaned, plus messages keyed by field name. `current` is the stored item, if there is one. */
export function validate(mod, input, current) {
  const errors = {};
  const status = input.status ?? mod.states[0].id;
  if (!mod.states.some((s) => s.id === status)) errors.status = 'Choose a valid status.';
  const publishing = isContent(mod) && status === 'published';
  const data = readFields(mod.fields, input, current, { strict: !isContent(mod) || publishing, always: mod.title, hint: publishing ? ADD.publish : ADD.save }, errors);
  return result({ status, ...data }, errors);
}

/* The same for a single form. It also checks the rows a page's layout depends on, whose number never changes. */
export function validateSection(section, input, current) {
  const errors = {};
  const data = readFields(section.fields, input, current, {}, errors);
  for (const f of section.fields) {
    if (f.fixed && data[f.name].length !== current[f.name].length) errors[f.name] = 'The number of items here is set by the page. Reload and try again.';
  }
  if (section.key === 'company' && Number(data.closes) <= Number(data.opens)) errors.closes ??= 'Choose a time after opening.';
  return result(data, errors);
}
