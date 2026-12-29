import Image from 'next/image';
import SiteCompare from './Compare';
import { brands, contact, company, steps, websites } from '../content';

/* Websites on phone screens, for the homepage and the web development page. */
export function WebsiteStrip() {
  return (
    <ul className="strip">
      {websites.map((w, i) => (
        <li key={w.id}>
          <SiteCompare id={w.id} phone at={[34, 22, 46][i]} />
          <h3 className="t3">{w.name}</h3>
          <p>{w.kind}</p>
          <a className="link" href={w.url} target="_blank" rel="noopener">Visit the website<span className="vh"> of {w.name}</span></a>
        </li>
      ))}
    </ul>
  );
}

/* The same websites in full, for the work page. */
export function Websites() {
  return (
    <div className="sites">
      {websites.map((w, i) => (
        <article key={w.id} id={w.id} className="site-row" aria-labelledby={`${w.id}-n`}>
          <div className="site-screens"><SiteCompare id={w.id} at={[28, 20, 36][i]} sizes="(max-width: 900px) 94vw, 72vw" /><SiteCompare id={w.id} phone still at={0} sizes="18vw" /></div>
          <div className="site-info">
            <div><h3 id={`${w.id}-n`} className="t2">{w.name}</h3><p className="site-kind">{w.kind}</p></div>
            <div>
              <p className="lead">{w.text}</p>
              {w.quote && <figure className="site-quote"><blockquote><p>&ldquo;{w.quote}&rdquo;</p></blockquote><figcaption><a href={w.quoteUrl} target="_blank" rel="noopener">{w.quoteBy}</a></figcaption></figure>}
              <p className="row"><a className="btn" href={w.url} target="_blank" rel="noopener">Visit the website</a>{w.artwork && <a className="link" href={w.artwork}>See their campaign artwork</a>}</p>
            </div>
            <ul className="scope">{w.parts.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Projects({ work, detail = false }) {
  return (
    <ul className="works">
      {work.map((w) => (
        <li key={w.slug}>
          <a href={`/work/${w.slug}`}>
            <Image src={w.img.src} width={w.img.w} height={w.img.h} alt={w.img.alt} sizes="(max-width: 760px) 90vw, 50vw" />
            <span className="works-name">{w.client}</span>
            <span className="works-made">{w.made}{detail && `. ${w.sector}.`}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ title = 'How we work', className = '' }) {
  return (
    <section className={`band ${className}`} aria-labelledby="steps-title">
      <div className="wide">
        <h2 id="steps-title" className="t1">{title}</h2>
        <ol className="steps">
          {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <div className="brands">
      <h2>Brands that trust us</h2>
      <ul>{brands.map((b) => <li key={b.name}><Image src={b.src} width={b.w} height={b.h} alt={b.name} sizes="150px" /></li>)}</ul>
    </div>
  );
}

export function ContactDetails() {
  const nz = contact.phones.find((p) => p.tel.startsWith('+64'));
  return (
    <dl className="facts">
      <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
      <div><dt>Call</dt><dd>{contact.phones.filter((p) => p !== nz).map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd></div>
      {nz && <div><dt>New Zealand</dt><dd><a href={`tel:${nz.tel}`}>{nz.label}</a></dd></div>}
      <div><dt>Hours</dt><dd>{contact.hours}<span data-open-now></span></dd></div>
      <div><dt>Office</dt><dd>{contact.address.map((l) => <span key={l}>{l}</span>)}<a href={company.maps} rel="noopener" target="_blank">Open in Google Maps</a></dd></div>
    </dl>
  );
}

/* The last word on inner pages. Reaching for the button finishes the website behind it. */
export function Closing({ title, text, href = '/contact', label = 'Get a quote', site = 'lotus', children }) {
  return (
    <section className="closing on-blue" aria-label="Get in touch">
      <div className="wide">
        <div>
          <h2 className="t1">{title}</h2>
          {text && <p className="lead">{text}</p>}
          <div className="row"><a className="btn" href={href}>{label}</a>{children}</div>
        </div>
        <SiteCompare id={site} still at={100} sizes="55vw" />
      </div>
    </section>
  );
}
