'use client';

import { useRef, useState } from 'react';
import { formatDate, getSection } from '../../../lib/admin/modules';
import { call } from './client';
import Tabs, { headingFor } from './Tabs';
import { Parts, showErrors, useLeaveWarning, without } from './Form';

/* A single form, such as Client logos or Business settings. Saving puts it on the website straight away. */
export default function SectionEditor({ sectionKey, initial }) {
  const section = getSection(sectionKey);
  const [data, setData] = useState(initial.value);
  const [saved, setSaved] = useState(initial);
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);
  const form = useRef(null);
  const dirty = JSON.stringify(data) !== JSON.stringify(saved.value);
  useLeaveWarning(dirty);

  function set(patch) {
    setData((d) => ({ ...d, ...patch }));
    setErrors((e) => without(e, patch));
    setNote(null);
  }

  async function save(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setNote(null);
    try {
      const next = await call('PUT', `site/${section.key}`, data);
      setSaved(next);
      setData(next.value);
      setErrors({});
      setNote({ text: 'Saved. The website now shows these changes.' });
    } catch (err) {
      setNote({ error: true, text: err.message });
      showErrors(form.current, setErrors, err.errors);
    }
    setBusy(false);
  }

  return (
    <>
      <header className="adm-head">
        <div>
          <h1>{headingFor(section)}</h1>
          <p>{section.intro}</p>
        </div>
        <a className="link" href={section.page} target="_blank" rel="noopener">View on the website</a>
      </header>
      <Tabs current={section.key} />
      <form ref={form} className="adm-form is-wide" noValidate onSubmit={save}>
        <Parts mod={section} data={data} errors={errors} set={set} />
        <div className="adm-save">
          <p className={note?.error ? 'is-error' : undefined} role="status">
            {note?.text || (dirty ? 'You have unsaved changes.' : saved.updatedAt ? `Edited ${formatDate(saved.updatedAt)}` : 'Not edited yet.')}
          </p>
          <div className="adm-save-acts">
            {dirty && <button type="button" className="adm-act" disabled={busy} onClick={() => { setData(saved.value); setErrors({}); setNote(null); }}>Discard changes</button>}
            <button type="submit" className="btn" disabled={busy}>Save changes</button>
          </div>
        </div>
      </form>
    </>
  );
}
