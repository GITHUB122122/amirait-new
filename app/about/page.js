import Shell from '../components/Shell';
import { Brands, Closing, Steps } from '../components/Sections';
import { aiService, moreCapabilities, moreServices } from '../content';
import { getReviews, getServices } from '../../lib/site';

export const metadata = {
  title: 'About us',
  description: 'Amirait is a team of web, AI, marketing and design specialists in Dehradun, India, building tailored solutions for growing businesses.',
  alternates: { canonical: '/about' },
};

export default async function About() {
  const [services, reviews] = await Promise.all([getServices(), getReviews()]);
  const quote = reviews.find((r) => r.name === 'Artistic World Of Leather') || reviews[0];

  return (
    <Shell current="about" over>
      <section className="open open-over on-sage" aria-labelledby="ab-title">
        <div className="wide">
          <h1 id="ab-title" className="t0">We deliver solutions, not just services.</h1>
          <p className="say">
            We provide tailored solutions that align with your business goals and drive growth. Our team of 12+ experts
            has finished 200+ projects for 150+ clients.
          </p>
          <div className="pair notes">
            <div>
              <h2 className="t3">Digital strategy that works</h2>
              <p>Our expert team crafts digital strategies that transform businesses, from websites to apps, with seamless performance and user engagement.</p>
            </div>
            <div>
              <h2 className="t3">Helping businesses evolve</h2>
              <p>We are committed to helping businesses move forward through modern website design, development and digital marketing.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band on-ivory" aria-labelledby="cap-title">
        <div className="wide">
          <h2 id="cap-title" className="t1">What we do</h2>
          <ul className="names">
            {services.map((s) => <li key={s.id}><a href={s.href}>{s.name}</a></li>)}
            {[aiService, ...moreServices].map((s) => <li key={s.id}><a href={s.href}>{s.name}</a></li>)}
            {moreCapabilities.map((c) => <li key={c}>{c}</li>)}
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
    </Shell>
  );
}
