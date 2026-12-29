import Image from 'next/image';
import { nav, contact } from '../content';

/*
  Shared header. It slides away while reading down and returns on the way up.
  `over` lets the first section run beneath it: the header is clear at the top of the page,
  with the light logo on dark grounds (`over`) or the dark logo on pale ones (`over="light"`),
  then turns white.
*/
export default function SiteHeader({ current, home = false, over = false }) {
  return (
    <header className={`head${over ? ' head-over' : ''}${over === 'light' ? ' head-pale' : ''}`} data-header>
      <div className="wide head-row">
        <a href={home ? '#top' : '/'} className="head-logo" aria-label={home ? 'Amirait, back to top' : 'Amirait home'}>
          <Image className="logo-dark" src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait" priority sizes="180px" />
          <Image className="logo-light" src="/brand/amirait-logo-light.png" width={640} height={170} alt="" priority sizes="180px" />
        </a>
        <nav id="site-nav" className="head-nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} aria-current={current === n.id ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
          <p className="head-reach">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phones[0].tel}`}>{contact.phones[0].label}</a>
          </p>
        </nav>
        <a className="btn head-cta" href={home ? '#contact' : '/contact'}>Get a quote</a>
        <button className="head-menu" type="button" aria-expanded="false" aria-controls="site-nav" data-menu>Menu</button>
      </div>
    </header>
  );
}
