import Image from 'next/image';
import Shell from '../components/Shell';
import JsonLd from '../components/JsonLd';
import { Brands, Closing, Steps } from '../components/Sections';
import { getAiService, getMoreServices, getReviews, getServices, getSettings, pageMeta } from '../../lib/site';
import { organization } from '../../lib/schema';

export const generateMetadata = () => pageMeta('about');

const size = (a) => parseInt(a.value.replace(/\D/g, ''), 10) || 0;

export default async function About() {
  const [services, reviews, aiService, moreServices, { about }] = await Promise.all([getServices(), getReviews(), getAiService(), getMoreServices(), getSettings()]);
  // Smallest first, so the blocks in the opening step up
  const facts = [...about.achievements].sort((a, b) => size(a) - size(b));
  const quote = reviews.find((r) => r.about) || reviews.find((r) => r.name === 'Artistic World Of Leather') || reviews[0];

  return (
    <Shell current="about" over>
      <section className="who" aria-labelledby="ab-title">
        <div className="wide">
          <div className="who-copy">
            <h1 id="ab-title" className="t0">{about.title}</h1>
            <p className="lead">{about.text}</p>
            <div className="who-notes">
              {about.notes.map((n) => <div key={n.title}><h2>{n.title}</h2><p>{n.text}</p></div>)}
            </div>
          </div>
          <div className="who-view"><div><Image src="/screens/hero/about-photo.webp" width={1800} height={1000} alt="" priority sizes="(max-width: 900px) 100vw, 60vw" /></div></div>
          <dl className="who-facts">
            {facts.map((f, i) => <div key={f.label} style={{ '--i': i }}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="band on-ivory" aria-labelledby="cap-title">
        <div className="wide">
          <h2 id="cap-title" className="t1">What we do</h2>
          <ul className="names">
            {services.map((s) => <li key={s.id}><a href={s.href}>{s.name}</a></li>)}
            {[aiService, ...moreServices].map((s) => <li key={s.id}><a href={s.href}>{s.name}</a></li>)}
            {about.capabilities.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <Steps />

      <section className="band band-tight about" aria-label="Clients">
        <div className="wide">
          {quote && <figure className="big-quote"><blockquote><p>&ldquo;{quote.quote}&rdquo;</p></blockquote><figcaption>{quote.name}, Google review</figcaption></figure>}
          <Brands />
        </div>
      </section>

      <Closing site="ai" title="Tell us about your business." text="We will recommend the right solution for your goals.">
        <a className="btn btn-quiet" href="/work">See our work</a>
      </Closing>
      <JsonLd data={await organization()} />
    </Shell>
  );
}
