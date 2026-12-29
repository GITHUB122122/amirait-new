import Shell from './components/Shell';
import VideoStories from './components/VideoStories';
import EnquiryForm from './components/EnquiryForm';
import SystemMap from './components/SystemMap';
import Hero from './components/Hero';
import Visual from './components/Visual';
import { Brands, ContactDetails, Projects, Steps, WebsiteStrip } from './components/Sections';
import { aiService, company, moreServices } from './content';
import { getReviews, getServices, getVideos, getWork } from '../lib/site';

export default async function Home() {
  const [allWork, services, allReviews, videos] = await Promise.all([getWork(), getServices(), getReviews(), getVideos()]);
  const work = allWork.slice(0, 4);
  const reviews = allReviews.filter((r) => r.home);

  return (
    <Shell home over>
      <Hero />

      {/* SERVICES: a list on the left, the picture for the one you click on the right (Site.js) */}
      <section className="band" id="services" aria-labelledby="services-title">
        <div className="wide">
          <div className="pair">
            <h2 id="services-title" className="t1">We solve IT problems with technology</h2>
            <p className="lead">We go beyond standard IT services, with tailored solutions that fit your business goals and help you grow.</p>
          </div>
          <ul className="index" data-index>
            {[...services, aiService, ...moreServices].map((s, i) => (
              <li key={s.id} className={i === 0 ? 'is-on' : undefined}>
                <a href={s.href}>
                  <span className="index-name">{s.name}</span>
                  <span className="index-more"><Visual id={s.sketch} still /><span className="index-text">{s.text}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="after"><a className="btn" href="/services">Compare all services</a></p>
        </div>
      </section>

      {/* AI AND AUTOMATION: the map connects as each service is read */}
      <section className="band on-navy" id="automation" aria-labelledby="auto-title">
        <div className="wide">
          <div className="pair">
            <h2 id="auto-title" className="t1">AI and automation that connect your business</h2>
            <p className="lead">We link the tools you already use, so routine work happens by itself and information is always where you need it.</p>
          </div>
          <SystemMap />
          <p className="after"><a className="btn" href="/ai-services">Explore AI services</a></p>
        </div>
      </section>

      {/* WORK: websites first, then campaign artwork, each labelled as what it is */}
      <section className="band on-ice" id="work" aria-labelledby="work-title">
        <div className="wide">
          <div className="pair">
            <h2 id="work-title" className="t1">Websites we have built</h2>
            <p className="lead">Drag the line on any screen to see the structure behind the finished website.</p>
          </div>
          <WebsiteStrip />
          <p className="after"><a className="btn" href="/work">See all our work</a></p>
        </div>
      </section>
      {work.length > 0 && (
        <section className="band" aria-labelledby="art-title">
          <div className="wide">
            <div className="pair">
              <h2 id="art-title" className="t1">Design for campaigns and social media</h2>
              <p className="lead">Posters, offers and social artwork our designers have made for clients.</p>
            </div>
            <Projects work={work} />
            <p className="after"><a className="link" href="/work#artwork">See all campaign artwork</a></p>
          </div>
        </section>
      )}

      {/* ABOUT */}
      <section className="band about on-ice" id="about" aria-labelledby="about-title">
        <div className="wide">
          <h2 id="about-title" className="vh">About Amirait</h2>
          <p className="say">
            We are a team of 12+ skilled experts in Dehradun, India. We have finished 200+ projects for 150+ clients, from
            websites and apps to digital marketing.
          </p>
          <p><a className="link" href="/about">More about Amirait</a></p>
          <Brands />
        </div>
      </section>
      <Steps className="band-tight on-ice" />

      {/* TESTIMONIALS */}
      <section className="band on-navy" id="reviews" aria-labelledby="reviews-title">
        <div className="wide">
          <div className="pair">
            <h2 id="reviews-title" className="t1">What clients say</h2>
            <p className="lead">Rated {company.rating.score} on average from {company.rating.count} Google reviews.</p>
          </div>
          <VideoStories items={videos} />
          {reviews.length > 0 && (
            <ul className="voices">
              {reviews.filter((r) => r.name !== videos[0]?.name).slice(0, 4).map((r) => (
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
        <div className="contact-lead on-blue">
          <h2 id="contact-title" className="t1">Tell us about your project</h2>
          <ContactDetails />
        </div>
        <div className="contact-body">
          <p className="lead">Share what you need in a few lines and our team will get back to you.</p>
          <EnquiryForm services={services} />
        </div>
      </section>
    </Shell>
  );
}
