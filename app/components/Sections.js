import Image from 'next/image';
import SiteCompare from './Compare';
import { getCompany, getLogos, getSettings, getWebsites } from '../../lib/site';

/* Websites on phone screens, for the homepage and the web development page. */
export async function WebsiteStrip() {
  const websites = (await getWebsites()).slice(0, 3);
  return (
    <ul className="strip">
      {websites.map((w, i) => (
        <li key={w.id}>
          <SiteCompare site={w} phone at={[12, 9, 15][i]} />
          <h3 className="t3">{w.name}</h3>
          <p>{w.kind}</p>
          <a className="link" href={w.url} target="_blank" rel="noopener">Visit the website<span className="vh"> of {w.name}</span></a>
        </li>
      ))}
    </ul>
  );
}

/* The same websites in full, for the work page. */
export async function Websites() {
  const websites = await getWebsites();
  return (
    <div className="sites">
      {websites.map((w, i) => (
        <article key={w.id} id={w.id} className="site-row" aria-labelledby={`${w.id}-n`}>
          <div className="site-screens"><SiteCompare site={w} at={[9, 7, 11][i % 3]} sizes="(max-width: 900px) 94vw, 72vw" /><SiteCompare site={w} phone still at={0} sizes="18vw" /></div>
          <div className="site-info">
            <div><h3 id={`${w.id}-n`} className="t2">{w.name}</h3><p className="site-kind">{w.kind}</p></div>
            <div>
              <p className="lead">{w.text}</p>
              {w.quote && <figure className="site-quote"><blockquote><p>&ldquo;{w.quote}&rdquo;</p></blockquote>{w.quoteBy && <figcaption>{w.quoteUrl ? <a href={w.quoteUrl} target="_blank" rel="noopener">{w.quoteBy}</a> : w.quoteBy}</figcaption>}</figure>}
              <p className="row"><a className="btn" href={w.url} target="_blank" rel="noopener">Visit the website</a>{w.artwork && <a className="link" href={w.artwork}>See their campaign artwork</a>}</p>
            </div>
            {w.parts.length > 0 && <ul className="scope">{w.parts.map((p) => <li key={p}>{p}</li>)}</ul>}
          </div>
        </article>
      ))}
    </div>
  );
}

/* How much of its row a piece takes, so both pictures in a pair come out the same height. */
const ratio = (w) => (w ? w.img.w / w.img.h : 1);
const share = (work, i) => { const a = ratio(work[i]); return (a / (a + ratio(work[i ^ 1]))).toFixed(4); };

/* `row` sets every piece side by side at one height, two by two on smaller screens. */
export function Projects({ work, detail = false, row = false }) {
  return (
    <ul className={`works${row ? ' works-row' : ''}`}>
      {work.map((w, i) => (
        <li key={w.slug} style={{ '--w': share(work, i), '--r': ratio(w).toFixed(4) }}>
          <a href={`/work/${w.slug}`}>
            <Image src={w.img.src} width={w.img.w} height={w.img.h} alt={w.img.alt} sizes={row ? '(max-width: 900px) 46vw, 24vw' : '(max-width: 760px) 90vw, 50vw'} data-early />
            <span className="works-name">{w.client}</span>
            <span className="works-made">{w.made}{detail && `. ${w.sector}.`}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export async function Steps({ title = 'From first idea to final solution', className = '' }) {
  const { steps } = (await getSettings()).about;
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

/* A continuous row of client logos. The list is laid four times and moves by one length, so it
   has no visible start; only the first is read aloud. Each logo is given the same area rather
   than the same height, so wide and round marks look equally large. */
export async function Brands() {
  const brands = await getLogos();
  if (!brands.length) return null;
  return (
    <div className="brands">
      <h2>Brands that trust us</h2>
      <div className="brands-view">
        <div className="brands-track">
          {[0, 1, 2, 3].map((n) => (
            <ul key={n} aria-hidden={n > 0 || undefined}>
              {brands.map((b) => <li key={b.src} style={{ '--k': Math.sqrt(b.w / b.h).toFixed(3) }}><Image src={b.src} width={192} height={Math.round((192 * b.h) / b.w)} alt={n ? '' : b.name} data-early /></li>)}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function ContactDetails() {
  const contact = await getCompany();
  const main = contact.phones.filter((p) => !p.place);
  return (
    <dl className="facts">
      <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
      {main.length > 0 && <div><dt>Call</dt><dd>{main.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd></div>}
      {contact.phones.filter((p) => p.place).map((p) => <div key={p.tel}><dt>{p.place}</dt><dd><a href={`tel:${p.tel}`}>{p.label}</a></dd></div>)}
      <div><dt>Hours</dt><dd>{`${contact.days}, ${contact.hours}`}<span data-open-now={contact.open}></span></dd></div>
      <div><dt>Office</dt><dd>{contact.address.map((l) => <span key={l}>{l}</span>)}<a href={contact.maps} rel="noopener" target="_blank">Open in Google Maps</a></dd></div>
    </dl>
  );
}

/* The last word on inner pages. Reaching for the button finishes the website beside it. */
export function Closing({ title, text, href = '/contact', label = 'Start a project', site = 'lotus', children }) {
  return (
    <section className="closing on-ivory" aria-label="Get in touch">
      <div className="wide">
        <div>
          <h2 className="t1">{title}</h2>
          {text && <p className="lead">{text}</p>}
          <div className="row"><a className="btn" href={href}>{label}</a>{children}</div>
        </div>
        <SiteCompare id={site} still at={46} sizes="55vw" />
      </div>
    </section>
  );
}
