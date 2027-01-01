'use client';

import { useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

/* Plain links on purpose: every page loads fresh data, and unsaved edits trigger the browser's own warning. */
export default function Nav({ items, waiting }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signOut() {
    const res = await fetch('/api/admin/session', { method: 'DELETE' }).catch(() => null);
    if (res?.ok) window.location.assign('/admin/login');
    else setFailed(true);
  }

  const current = (hrefs) => (path === hrefs[0] ? 'page' : hrefs.some((h) => h !== '/admin' && `${path}/`.startsWith(`${h}/`)) ? 'true' : undefined);
  const link = ({ hrefs, label, count = 0 }) => (
    <li key={label}>
      <a href={hrefs[0]} aria-current={current(hrefs)}>{label}{count > 0 && <b>{count}<span className="vh"> new</span></b>}</a>
    </li>
  );

  return (
    <header className="adm-side" data-open={open} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="adm-side-top">
        <a href="/admin" className="adm-brand" aria-label="Amirait admin, dashboard">
          <Image src="/brand/amirait-logo.png" width={640} height={170} alt="" priority sizes="140px" />
        </a>
        <button type="button" className="adm-menu" aria-expanded={open} aria-controls="adm-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="adm-nav" className="adm-nav" aria-label="Admin">
        <ul>
          {link({ hrefs: ['/admin'], label: 'Dashboard' })}
          {link({ hrefs: ['/admin/enquiries'], label: 'Enquiries', count: waiting })}
          {items.map(link)}
        </ul>
        <ul className="adm-nav-foot">
          <li><a href="/" target="_blank" rel="noopener">View website<span className="vh"> in a new tab</span></a></li>
          <li><button type="button" onClick={signOut}>{failed ? 'Could not sign out. Try again' : 'Sign out'}</button></li>
        </ul>
      </nav>
    </header>
  );
}
