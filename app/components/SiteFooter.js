import Image from 'next/image';
import { nav, policies } from '../content';
import { getCompany, getMoreServices, getServices } from '../../lib/site';

function Column({ id, title, items, away }) {
  return (
    <nav className="foot-col" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>{items.map((n) => <li key={n.href}><a href={n.href} {...(away && { rel: 'noopener', target: '_blank' })}>{n.label || n.name}</a></li>)}</ul>
    </nav>
  );
}

export default async function SiteFooter() {
  const [services, moreServices, contact] = await Promise.all([getServices(), getMoreServices(), getCompany()]);
  return (
    <footer className="foot">
      <div className="wide">
        <div className="foot-top">
          <a className="foot-logo" href="/"><Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait home" sizes="220px" /></a>
          <p className="foot-line">{contact.footerText}</p>
        </div>
        <div className="foot-links">
          <Column id="foot-explore" title="Explore" items={nav} />
          <Column id="foot-services" title="What we do" items={[...services, ...moreServices]} />
          {contact.social.length > 0 && <Column id="foot-social" title="Follow us" items={contact.social} away />}
          <Column id="foot-policies" title="Policies" items={policies} />
          <address className="foot-col foot-reach">
            <h2>Get in touch</h2>
            <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p><a href={`tel:${contact.phones[0].tel}`}>{contact.phones[0].label}</a></p>
            <p className="foot-place">{contact.address.join(', ')}</p>
          </address>
        </div>
      </div>

      <div className="foot-end">
        <div className="wide foot-base">
          <svg className="foot-word" viewBox="0 0 1000 152" aria-hidden="true"><text x="0" y="150" textLength="1000">AMIRAIT</text></svg>
          <div className="foot-legal">
            <p>© {new Date().getFullYear()} {contact.legal}. Amirait is a brand of {contact.legal}.</p>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
