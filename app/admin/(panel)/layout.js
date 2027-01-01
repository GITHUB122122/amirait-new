import { getModule, menu } from '../../../lib/admin/modules';
import { list } from '../../../lib/admin/store';
import { getSession } from '../../../lib/auth/session';
import Nav from '../_ui/Nav';

export default async function PanelLayout({ children }) {
  if (!(await getSession())) return children; // each page redirects to sign in
  const waiting = (await list(getModule('enquiries'))).filter((e) => e.status === 'new').length;
  const items = menu.map((m) => ({ label: m.label, hrefs: m.tabs.map((t) => t.href) }));

  return (
    <>
      <a className="adm-skip" href="#main">Skip to content</a>
      <div className="adm-shell">
        <Nav items={items} waiting={waiting} />
        <main id="main" className="adm-main">{children}</main>
      </div>
    </>
  );
}
