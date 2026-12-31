import Image from 'next/image';
import { nav, social, policies, contact, company, moreServices } from '../content';
import { getServices } from '../../lib/site';

/* The studio at the end of the page: three real websites on their screens, side ones first. */
const SCREENS = [['kedari', 'left'], ['ai', 'right'], ['lotus', 'main']];

function Column({ id, title, items, away }) {
  return (
    <nav className="foot-col" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>{items.map((n) => <li key={n.href}><a href={n.href} {...(away && { rel: 'noopener', target: '_blank' })}>{n.label || n.name}</a></li>)}</ul>
    </nav>
  );
}

export default async function SiteFooter() {
  // The footer is on every page, so it still renders if the database cannot be reached.
  const services = await getServices().catch(() => []);
  return (
    <footer className="foot">
      <div className="wide">
        <div className="foot-top">
          <a className="foot-logo" href="/"><Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait home" sizes="220px" /></a>
          <p className="foot-line">We are an IT and digital solutions company in Dehradun, India. We design and develop websites, apps, AI solutions and automation that help your business grow.</p>
        </div>
        <div className="foot-links">
          <Column id="foot-explore" title="Explore" items={nav} />
          <Column id="foot-services" title="What we do" items={[...services, ...moreServices]} />
          <Column id="foot-social" title="Follow us" items={social} away />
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
        <div className="foot-desk" aria-hidden="true">
          <span className="ledge" />
          <div className="foot-set">
            {SCREENS.map(([site, place]) => (
              <div className={`mon mon-${place}`} key={site}>
                <i className="stand" />
                <div className="screen"><img src={`/screens/${site}.webp`} width={1800} height={1000} alt="" loading="lazy" /></div>
              </div>
            ))}
            <div className="phone phone-a"><img src="/screens/lotus-m.webp" alt="" loading="lazy" /></div>
            <div className="phone phone-b"><img src="/screens/ai-m.webp" alt="" loading="lazy" /></div>
          </div>
        </div>
        <div className="wide foot-base">
          <svg className="foot-word" viewBox="0 0 1000 152" aria-hidden="true"><text x="0" y="150" textLength="1000">AMIRAIT</text></svg>
          <div className="foot-legal">
            <p>© 2026 {company.legal}. Amirait is a brand of {company.legal}.</p>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
