import Image from 'next/image';
import { nav, social, policies, contact, company } from '../content';

export default function SiteFooter() {
  return (
    <footer className="foot on-navy">
      <div className="wide">
        <div className="foot-top">
          <p className="foot-line">Let’s build what’s next.</p>
          <p className="foot-reach">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phones[0].tel}`}>{contact.phones[0].label}</a>
          </p>
        </div>
        <div className="foot-links">
          <Image src="/brand/amirait-logo-light.png" width={640} height={170} alt="Amirait" sizes="200px" />
          <nav aria-label="Footer"><ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul></nav>
          <ul aria-label="Follow us">{social.map((s) => <li key={s.label}><a href={s.href} rel="noopener" target="_blank">{s.label}</a></li>)}</ul>
          <ul aria-label="Policies">{policies.map((p) => <li key={p.label}><a href={p.href}>{p.label}</a></li>)}</ul>
        </div>
        <p className="foot-legal">© 2026 {company.legal}. Amirait is a brand of {company.legal}.</p>
      </div>
    </footer>
  );
}
