import Shell from './components/Shell';
import JsonLd from './components/JsonLd';
import VideoStories from './components/VideoStories';
import EnquiryForm from './components/EnquiryForm';
import SystemMap from './components/SystemMap';
import Hero from './components/Hero';
import SiteCompare from './components/Compare';
import Visual from './components/Visual';
import { Brands, ContactDetails, Projects, Steps } from './components/Sections';
import { getCompany, getMoreServices, getReviews, getServices, getSettings, getVideos, getWebsites, getWork, pageMeta } from '../lib/site';
import { organization } from '../lib/schema';

export const generateMetadata = () => pageMeta('home');

export default async function Home() {
  const [allWork, services, allReviews, videos, { homepage, about }, company, moreServices, websites] = await Promise.all([
    getWork(), getServices(), getReviews(), getVideos(), getSettings(), getCompany(), getMoreServices(), getWebsites(),
  ]);
  const work = allWork.slice(0, 4);
  const sites = websites.filter((w) => w.home).slice(0, 2);
  const reviews = allReviews.filter((r) => r.home && r.name !== videos[0]?.name).slice(0, 2);

  return (
    <Shell home over>
      <Hero />

      {/* The order below follows amirait.com. Artificial intelligence sits after the achievements by choice. */}

      {/* ABOUT, then the one row of client logos */}
      <section className="band about on-ivory" id="about" aria-labelledby="about-title">
        <div className="wide">
          <div className="pair">
            <h2 id="about-title" className="t1">{homepage.aboutTitle}</h2>
            <div>
              <p className="lead">{homepage.aboutText}</p>
              <p><a className="link" href="/about">More about Amirait</a></p>
            </div>
          </div>
          <dl className="purpose">
            {about.purpose.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
          </dl>
          <Brands />
        </div>
      </section>

      {/* SERVICES: a list on the left, the picture for the one you click on the right (Site.js) */}
      <section className="band" id="services" aria-labelledby="services-title">
        <div className="wide">
          <h2 id="services-title" className="t1">We solve IT problems with technology</h2>
          <ul className="index" data-index>
            {services.map((s, i) => (
              <li key={s.id} className={i === 0 ? 'is-on' : undefined}>
                <a href={s.href}>
                  <span className="index-name">{s.name}</span>
                  <span className="index-more"><Visual id={s.sketch} still /><span className="index-text">{s.text}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="index-end">
            <a className="btn" href="/services">Compare all services</a>
            {moreServices.length > 0 && <p>We also offer {moreServices.map((s, i) => <span key={s.id}>{i > 0 && (i === moreServices.length - 1 ? ' and ' : ', ')}<a className="link" href={s.href}>{s.name === 'SEO' ? s.name : s.name.toLowerCase()}</a></span>)}.</p>}
          </div>
        </div>
      </section>

      {/* GET A QUOTE */}
      <section className="quote on-clay" aria-labelledby="quote-title">
        <div className="wide">
          <h2 id="quote-title" className="t2">{homepage.quoteTitle}</h2>
          <p className="quote-call">Call us now {company.phones.slice(0, 2).map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</p>
          <a className="btn" href="#contact">Start a project</a>
        </div>
      </section>

      <Steps title="Standard work process" />

      {/* ACHIEVEMENTS */}
      <section className="band results on-ivory" id="achievements" aria-labelledby="results-title">
        <div className="wide">
          <h2 id="results-title" className="t2">We are increasing business success</h2>
          <dl>
            {about.achievements.map((a) => <div key={a.label}><dt>{a.label}</dt><dd>{a.value}</dd></div>)}
          </dl>
        </div>
      </section>

      {/* AI AND AUTOMATION: the map connects as each service is read */}
      <section className="band on-slate" id="automation" aria-labelledby="auto-title">
        <div className="wide">
          <div className="pair">
            <h2 id="auto-title" className="t1">Let routine work run itself</h2>
            <p className="lead">We use AI and automation to link the tools you already have, so information is always where you need it.</p>
          </div>
          <SystemMap />
          <p className="after"><a className="btn" href="/ai-services">Explore AI services</a></p>
        </div>
      </section>

      {/* SELECTED WORK: two websites and a few campaign pieces. Everything else is on the work page. */}
      <section className="band on-ivory" id="work" aria-labelledby="work-title">
        <div className="wide">
          <div className="pair">
            <h2 id="work-title" className="t1">Selected work</h2>
            <p className="lead">Drag the line on a website to see the structure behind it.</p>
          </div>
          <ul className="picked">
            {sites.map((w, i) => (
              <li key={w.id}>
                <SiteCompare site={w} at={[10, 14][i]} sizes="(max-width: 640px) 92vw, 56vw" />
                <h3 className="t3"><a href={`/work#${w.id}`}>{w.name}</a></h3>
                <p>{w.kind}</p>
              </li>
            ))}
          </ul>
          {work.length > 0 && <Projects work={work} row />}
          <p className="after"><a className="btn" href="/work">See all our work</a></p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="band on-clay" id="reviews" aria-labelledby="reviews-title">
        <div className="wide">
          <div className="pair">
            <h2 id="reviews-title" className="t1">In our clients’ words</h2>
            <p className="lead">Rated {company.rating.score} on average from {company.rating.count} Google reviews.</p>
          </div>
          <VideoStories items={videos} />
          {reviews.length > 0 && (
            <ul className="voices">
              {reviews.map((r) => (
                <li key={r.id}>
                  <figure><blockquote><p>&ldquo;{r.homeQuote}&rdquo;</p></blockquote><figcaption>{r.name}, Google review</figcaption></figure>
                </li>
              ))}
            </ul>
          )}
          <p className="after"><a className="link" href="/testimonials">Read all testimonials</a></p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-lead on-stone">
          <h2 id="contact-title" className="t1">Tell us about your project</h2>
          <ContactDetails />
        </div>
        <div className="contact-body">
          <p className="lead">Share what you need in a few lines and our team will get back to you.</p>
          <EnquiryForm services={services} />
        </div>
      </section>
      <JsonLd data={await organization()} />
    </Shell>
  );
}
