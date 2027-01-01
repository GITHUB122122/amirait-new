'use client';

import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import Field from './Fields';

/* The form itself: fields grouped under the titled parts set in lib/admin/modules.js. */
export function Parts({ mod, data, errors, set }) {
  const parts = [];
  for (const field of mod.fields) {
    if (field.locked) continue;
    if (field.part || !parts.length) parts.push({ title: field.part, note: field.note, fields: [] });
    parts.at(-1).fields.push(field);
  }
  return parts.map((p, i) => {
    const fields = p.fields.map((f) => <Field key={f.name} field={f} data={data} errors={errors} set={set} />);
    if (!p.title) return <div key={i} className="adm-part is-plain"><div className="adm-fields">{fields}</div></div>;
    return (
      <section key={p.title} className="adm-part" aria-labelledby={`part-${i}`}>
        <div><h2 id={`part-${i}`}>{p.title}</h2>{p.note && <p>{p.note}</p>}</div>
        <div className="adm-fields">{fields}</div>
      </section>
    );
  });
}

/* Warns before leaving with unsaved edits. Set the returned ref to true before leaving on purpose. */
export function useLeaveWarning(dirty) {
  const leaving = useRef(false);
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { if (!leaving.current) e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  return leaving;
}

/* Puts the messages on screen, then moves to the first field with a problem, opening the group it sits in. */
export function showErrors(form, setErrors, errors = {}) {
  flushSync(() => setErrors(errors));
  const field = form?.querySelector('.adm-error')?.closest('.adm-field');
  if (!field) return;
  for (let d = field.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
  field.querySelector('input, textarea, select, button')?.focus();
}

/* Errors for everything except the fields just changed */
export const without = (errors, patch) =>
  Object.fromEntries(Object.entries(errors).filter(([k]) => !Object.keys(patch).some((p) => k === p || k.startsWith(`${p}.`))));
