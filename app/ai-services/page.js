import Shell from '../components/Shell';
import SystemMap from '../components/SystemMap';
import Visual from '../components/Visual';
import { Closing } from '../components/Sections';
import { aiSite, contact } from '../content';

export const metadata = {
  title: 'AI and automation',
  description: 'AI chatbots, custom assistants, email and WhatsApp automation and workflow automation from Amirait, tailored to your business.',
  alternates: { canonical: '/ai-services' },
};

const answer = 'Amirait designs and develops websites and apps, builds AI solutions and automation, and runs digital marketing for businesses that want to grow.'.split(' ');
const stored = ['Web development services', 'App development', 'Digital marketing services'];
const phone = contact.phones[0];

export default function AiServices() {
  return (
    <Shell current="ai" over>
      <section className="sheet on-ivory" aria-labelledby="ax-title">
        <div className="sheet-copy">
          <h1 id="ax-title" className="t0">AI solutions for your business</h1>
          <p className="lead">We build intelligent automation, AI chatbots, content generation and custom AI solutions tailored to your business.</p>
          <div className="row">
            <a className="btn" href="/contact?service=ai">Book a free consultation</a>
            <a className="btn btn-quiet" href={`tel:${phone.tel}`}>Call {phone.label}</a>
          </div>
        </div>
        <div className="sheet-art"><Visual id="ai" /></div>
      </section>

      <section className="band on-slate" aria-labelledby="flow-title">
        <div className="wide">
          <div className="pair">
            <h2 id="flow-title" className="t1">What we can automate</h2>
            <p className="lead">Five ways to bring AI and automation into your business. Start with one, or connect them all.</p>
          </div>
          <SystemMap />
        </div>
      </section>

      {/* Retrieve versus create: an illustration of the difference, not a live model */}
      <section className="band on-ivory" aria-labelledby="what-title">
        <div className="wide pair pair-top">
          <div>
            <h2 id="what-title" className="t1">What makes generative AI different?</h2>
            <p className="lead">Traditional systems match a question to records that already exist. Generative AI understands the context, then creates something new.</p>
          </div>
          <div className="gen" data-gen data-state="create">
            <div className="gen-modes" role="group" aria-label="Compare two systems">
              <button type="button" aria-pressed="false" data-mode="retrieve">Traditional search</button>
              <button type="button" aria-pressed="true" data-mode="create">Generative AI</button>
            </div>
            <p className="gen-ask"><span>The question</span>What does Amirait do?</p>
            <div className="gen-out" data-gen-out aria-live="polite">
              <div className="gen-retrieve">
                <p>It returns pages that already exist:</p>
                <ul>{stored.map((s, i) => <li key={s} className={i === 0 ? 'is-pick' : ''}>{s}</li>)}</ul>
              </div>
              <div className="gen-create">
                <p>It reads the same pages and writes an answer:</p>
                <p className="gen-text">{answer.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}</p>
              </div>
            </div>
            <p className="gen-note">An illustration of the difference, not a live AI.</p>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="axs-title">
        <div className="wide">
          <h2 className="t1" id="axs-title">AI services we offer</h2>
          <div className="groups">
            {aiSite.groups.map((g) => (
              <div key={g.name}><h3 className="t3">{g.name}</h3><dl>{g.items.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band on-sage" aria-labelledby="sol-title">
        <div className="wide">
          <h2 className="t2" id="sol-title">AI solutions we build</h2>
          <ul className="names">{aiSite.solutions.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="band" aria-labelledby="axp-title">
        <div className="wide">
          <div className="pair">
            <h2 className="t1" id="axp-title">How we build it</h2>
            <p className="lead">Nine stages, from the first conversation to looking after the system once it is live.</p>
          </div>
          <ol className="steps steps-nine">{aiSite.process.map(([n, t]) => <li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ol>
        </div>
      </section>

      <section className="band band-tight" aria-labelledby="why-title">
        <div className="wide pair pair-top">
          <h2 className="t1" id="why-title">Why businesses choose us for AI</h2>
          <div>
            <ul className="scope">{aiSite.why.map((w) => <li key={w}>{w}</li>)}</ul>
            <h3 className="t3 stack">Technology we work with</h3>
            <p>{aiSite.stack.join(', ')}</p>
          </div>
        </div>
      </section>

      <section className="band band-tight" aria-labelledby="faq-title">
        <div className="wide pair pair-top">
          <h2 className="t1" id="faq-title">Common questions</h2>
          <div className="faq">{aiSite.faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <Closing site="ai" title="Let’s build your AI solution." text="Tell us about your business and we will show you where AI can save time and cut costs." href="/contact?service=ai" label="Book a free consultation">
        <a className="btn btn-quiet" href={aiSite.url} rel="noopener">Visit ai.amirait.com</a>
      </Closing>
    </Shell>
  );
}
