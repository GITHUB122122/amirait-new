import { requireAccess } from '../../../lib/admin/access';
import { formatDate, getModule, getSection, menu } from '../../../lib/admin/modules';
import * as store from '../../../lib/admin/store';
import { readSettings, sectionDates } from '../../../lib/settings';

export const metadata = { title: 'Dashboard' };

/* What one tab holds: how many are live, how many are drafts, and when it was last edited */
async function summary({ key, site, count }, settings, dates) {
  if (site) return { text: count && `${settings[key][getSection(key).fields[0].name].length} ${count}`, edited: dates[key] };
  const items = await store.list(getModule(key));
  const live = items.filter((i) => i.status === 'published').length;
  return { text: `${live} ${count}${items.length > live ? ` and ${items.length - live} in draft` : ''}`, edited: items.map((i) => i.updatedAt).filter(Boolean).sort().at(-1) };
}

export default async function Dashboard() {
  await requireAccess();
  const [settings, dates, enquiries] = await Promise.all([readSettings(), sectionDates(), store.list(getModule('enquiries'))]);
  const content = await Promise.all(menu.map(async (m) => {
    const parts = await Promise.all(m.tabs.map((t) => summary(t, settings, dates)));
    return { label: m.label, href: m.tabs[0].href, text: parts.map((p) => p.text).filter(Boolean).join(', '), edited: parts.map((p) => p.edited).filter(Boolean).sort().at(-1) };
  }));
  const waiting = enquiries.filter((e) => e.status === 'new');

  return (
    <>
      <header className="adm-head"><h1>Dashboard</h1></header>

      <section className="adm-over" aria-labelledby="ov-enq">
        <div>
          <h2 id="ov-enq">{waiting.length ? `${waiting.length} new ${waiting.length === 1 ? 'enquiry' : 'enquiries'}` : 'No new enquiries'}</h2>
          <p><a className="link" href="/admin/enquiries">All enquiries</a></p>
        </div>
        {waiting.length > 0 ? (
          <ul className="adm-inbox">
            {waiting.slice(0, 4).map((e) => (
              <li key={e.id}>
                <a href={`/admin/enquiries/${e.id}`}>{e.name}</a>
                <p>{e.message}</p>
                <small>{formatDate(e.createdAt)}</small>
              </li>
            ))}
          </ul>
        ) : <p className="adm-quiet">Messages from the website appear here as they arrive.</p>}
      </section>

      <section className="adm-over" aria-labelledby="ov-site">
        <h2 id="ov-site">Website</h2>
        <ul className="adm-index">
          {content.map((c) => (
            <li key={c.label}>
              <a href={c.href}>{c.label}</a>
              <span>{c.text || 'Contact details, hours and rating'}</span>
              <small>{c.edited ? `Edited ${formatDate(c.edited)}` : 'Not edited yet'}</small>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
