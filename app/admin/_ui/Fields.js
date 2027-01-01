'use client';

import { useEffect, useState } from 'react';
import { blankRow, PAGES } from '../../../lib/admin/modules';
import { call } from './client';
import { Dialog } from './Dialogs';

export const Arrow = ({ down }) => <svg className="adm-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d={down ? 'M3 6l5 5 5-5' : 'M3 10l5-5 5 5'} /></svg>;

const moved = (list, from, to) => {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

/* Up, Down and Remove for one entry of a list inside a form. Nothing changes on the website until the form is saved. */
function Order({ i, list, name, onChange }) {
  return (
    <span className="adm-order">
      <button type="button" disabled={i === 0} onClick={() => onChange(moved(list, i, i - 1))}><Arrow /><span className="vh">Move {name} earlier</span></button>
      <button type="button" disabled={i === list.length - 1} onClick={() => onChange(moved(list, i, i + 1))}><Arrow down /><span className="vh">Move {name} later</span></button>
      <button type="button" className="adm-act is-delete" onClick={() => onChange(list.filter((_, n) => n !== i))}>Remove<span className="vh"> {name}</span></button>
    </span>
  );
}

function Picker({ onPick, onClose }) {
  const [state, setState] = useState({ items: null, error: '' });
  const [query, setQuery] = useState('');
  useEffect(() => {
    call('GET', 'media')
      .then(({ items }) => setState({ items: items.filter((i) => i.status === 'published'), error: '' }))
      .catch((err) => setState({ items: [], error: err.message }));
  }, []);
  const q = query.trim().toLowerCase();
  const shown = state.items?.filter((m) => !q || `${m.name} ${m.alt}`.toLowerCase().includes(q));
  return (
    <Dialog title="Choose an image" className="is-wide" onClose={onClose}>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} placeholder="Search images" aria-label="Search images" />
      {state.error && <p className="adm-form-error" role="alert">{state.error}</p>}
      {!state.items && <p className="adm-quiet">Loading images</p>}
      {shown?.length === 0 && !state.error && <p className="adm-quiet">No images match.</p>}
      <ul className="adm-picker">
        {shown?.map((m) => (
          <li key={m.id}><button type="button" onClick={() => onPick(m)}><img src={m.src} alt="" loading="lazy" /><span>{m.alt || m.name}</span></button></li>
        ))}
      </ul>
      <div className="adm-dialog-acts">
        <a className="link" href="/admin/media/new" target="_blank" rel="noopener">Upload a new image in another tab</a>
        <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
      </div>
    </Dialog>
  );
}

/* How a page reads as a search result */
const Listing = ({ row, page: [key, , path] }) => (
  <div className="adm-listing" aria-hidden="true">
    <span>www.amirait.com{path === '/' ? '' : path}</span>
    <b>{row.title || 'Title'}{key !== 'home' && ' | Amirait'}</b>
    <p>{row.description || 'The standard description is used.'}</p>
  </div>
);

function Rows({ field, rows, id, errors, onChange }) {
  const title = field.fields.find((f) => f.type !== 'key' && f.type !== 'select').name;
  const edit = (i) => (patch) => onChange(rows.map((r, n) => (n === i ? { ...r, ...patch } : r)));
  const [added, setAdded] = useState(-1);
  return (
    <>
      <ol className={`adm-rows${field.fold ? ' is-fold' : ''}`}>
        {rows.map((row, i) => {
          const name = field.listing ? PAGES[i][1] : row[title] || `New ${field.one}`;
          const body = (
            <div className="adm-fields">
              {field.fields.filter((f) => !f.locked).map((f) => <Field key={f.name} field={f} data={row} errors={errors} set={edit(i)} path={`${id}.${i}.`} />)}
              {field.listing && <Listing row={row} page={PAGES[i]} />}
            </div>
          );
          const order = !field.fixed && <Order i={i} list={rows} name={name} onChange={(next) => { setAdded(-1); onChange(next); }} />;
          if (field.fold) {
            return (
              <li key={i}>
                <details open={added === i || undefined}>
                  <summary>{row.shot && <img src={row.shot} alt="" />}<span>{name}</span></summary>
                  {body}
                </details>
                {order}
              </li>
            );
          }
          return <li key={i}>{field.listing ? <h3>{name}</h3> : <span className="adm-num" aria-hidden="true">{i + 1}</span>}{body}{order}</li>;
        })}
      </ol>
      {!field.fixed && rows.length < (field.maxItems ?? 50) && (
        <button type="button" className="btn btn-quiet" onClick={() => { setAdded(rows.length); onChange([...rows, blankRow(field)]); }}>Add {field.one}</button>
      )}
    </>
  );
}

/* One form control. `set` merges a patch into the item, so a field can also fill a related one.
   `path` places a field that sits inside rows, such as phones.0. */
export default function Field({ field, data, errors, set, path = '' }) {
  const [picking, setPicking] = useState(false);
  const [upload, setUpload] = useState({ busy: false, error: '' });
  const { name, label, type } = field;
  const value = data[name];
  const [locked] = useState(type === 'upload' && Boolean(data.id && value)); // judged on the item as it was opened
  if (type === 'key') return null;

  const key = path + name;
  const id = `f-${key.replaceAll('.', '-')}`;
  const problem = upload.error || errors[key];
  const describedBy = [field.help && `${id}-help`, problem && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const common = { id, name: key, 'aria-invalid': problem ? true : undefined, 'aria-describedby': describedBy };
  const change = (e) => set({ [name]: e.target.value });
  const grouped = ['checks', 'image', 'images', 'rows'].includes(type);

  async function send(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUpload({ busy: true, error: '' });
    try {
      const body = new FormData();
      body.append('file', file);
      const saved = await call('POST', 'upload', body);
      set({ ...saved, name: data.name || file.name.slice(0, 160) });
      setUpload({ busy: false, error: '' });
    } catch (err) {
      setUpload({ busy: false, error: err.message });
    }
  }

  function pick(image) {
    if (type === 'images') set({ [name]: [...new Set([...value, image.src])] });
    else set({ [name]: image.src, ...(field.altField && { [field.altField]: image.alt }) });
    setPicking(false);
  }

  let control;
  if (type === 'rows') control = <Rows field={field} rows={value} id={key} errors={errors} onChange={(rows) => set({ [name]: rows })} />;
  else if (type === 'textarea') control = <textarea {...common} rows={field.rows} value={value} onChange={change} />;
  else if (type === 'lines') control = <textarea {...common} rows={field.rows} value={value.join('\n')} onChange={(e) => set({ [name]: e.target.value ? e.target.value.split('\n') : [] })} />;
  else if (type === 'slug') control = <div className="adm-slug"><span>{field.prefix}</span><input {...common} value={value} onChange={change} spellCheck={false} autoCapitalize="none" /></div>;
  else if (type === 'checks') {
    control = (
      <div className="adm-checks">
        {field.options.map((o) => (
          <label key={o.id}>
            <input type="checkbox" checked={value.includes(o.id)} onChange={(e) => set({ [name]: e.target.checked ? [...value, o.id] : value.filter((v) => v !== o.id) })} />
            {o.label}
          </label>
        ))}
      </div>
    );
  } else if (type === 'images') {
    control = (
      <>
        {value.length > 0 && (
          <ol className="adm-images">
            {value.map((src, i) => <li key={src}><img src={src} alt="" /><Order i={i} list={value} name={`image ${i + 1}`} onChange={(next) => set({ [name]: next })} /></li>)}
          </ol>
        )}
        <button id={id} type="button" className="btn btn-quiet" aria-describedby={describedBy} onClick={() => setPicking(true)}>Add image<span className="vh"> to {label.toLowerCase()}</span></button>
      </>
    );
  } else if (type === 'image') {
    control = (
      <div className="adm-image">
        {value ? <img src={value} alt="" /> : <span aria-hidden="true">No image</span>}
        <div>
          <button id={id} type="button" className="adm-act" aria-describedby={describedBy} onClick={() => setPicking(true)}>{value ? 'Change' : 'Choose image'}<span className="vh"> for {label.toLowerCase()}</span></button>
          {value && <button type="button" className="adm-act is-delete" onClick={() => set({ [name]: '' })}>Remove<span className="vh"> {label.toLowerCase()}</span></button>}
        </div>
      </div>
    );
  } else if (type === 'upload') {
    control = locked ? <p className="adm-quiet">The file stays the same because other content may be using it. To replace it, add a new image.</p> : <input {...common} type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={send} disabled={upload.busy} />;
  } else if (type === 'select') {
    control = (
      <select {...common} value={value} onChange={change}>
        <option value="">Choose one</option>
        {field.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    );
  } else if (type === 'bool') {
    control = <label><input {...common} type="checkbox" checked={value} onChange={(e) => set({ [name]: e.target.checked })} />{label}</label>;
  } else control = <input {...common} type={type} value={value} onChange={change} />;

  const optional = !field.required && type !== 'rows' && <span className="adm-opt"> (optional)</span>;
  // Shown once the limit is close, so short fields such as headlines never come as a surprise.
  const count = field.max && typeof value === 'string' && value.length > field.max * 0.8 ? `${value.length} of ${field.max} characters` : '';
  const Wrap = grouped ? 'fieldset' : 'div';
  return (
    <Wrap className={`adm-field${field.half ? ' is-half' : ''}${type === 'bool' ? ' adm-checks' : ''}`}>
      {type !== 'bool' && (grouped ? <legend>{label}{optional}</legend> : <label htmlFor={id}>{label}{optional}</label>)}
      {control}
      {upload.busy && <p className="adm-help" role="status">Uploading</p>}
      {(field.help || count) && <p className="adm-help"><span id={`${id}-help`}>{field.help}</span>{count && <span className="adm-tally">{count}</span>}</p>}
      {type === 'upload' && !locked && <p className="adm-help">JPG, PNG, WebP or AVIF, up to 4 MB. Large images are resized.</p>}
      {problem && <p className="adm-error" id={`${id}-error`}>{problem}</p>}
      {picking && <Picker onPick={pick} onClose={() => setPicking(false)} />}
    </Wrap>
  );
}
