import Image from 'next/image';
import { nav } from '../content';
import { getCompany } from '../../lib/site';

/*
  Shared header. It slides away while reading down and returns on the way up.
  `over` lets the first section run beneath it, clear at the top of the page.
  Below 1140px it is the logo and a menu icon; the project button waits inside the menu.
*/
export default async function SiteHeader({ current, home = false, over = false }) {
  const contact = await getCompany();
  const start = home ? '#contact' : '/contact';
  return (
    <header className={`head${over ? ' head-over' : ''}`} data-header>
      <div className="wide head-row">
        <a href={home ? '#top' : '/'} className="head-logo" aria-label={home ? 'Amirait, back to top' : 'Amirait home'}>
          <Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait" priority sizes="180px" />
        </a>
        <nav id="site-nav" className="head-nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} aria-current={current === n.id ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
          <a className="btn head-start" href={start}>{contact.headerButton}</a>
          <p className="head-reach">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phones[0].tel}`}>{contact.phones[0].label}</a>
          </p>
        </nav>
        <a className="btn head-cta" href={start}>{contact.headerButton}</a>
        <button className="head-menu" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu" data-menu><span /><span /><span /></button>
      </div>
    </header>
  );
}
