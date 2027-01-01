import Shell from '../components/Shell';
import JsonLd from '../components/JsonLd';
import SystemMap from '../components/SystemMap';
import Visual from '../components/Visual';
import { Closing } from '../components/Sections';
import { aiSite } from '../content';
import { getCompany, getSettings, pageMeta } from '../../lib/site';
import { questions, service } from '../../lib/schema';

export const generateMetadata = () => pageMeta('ai');

const answer = 'Amirait designs and develops websites and apps, builds AI solutions and automation, and runs digital marketing for businesses that want to grow.'.split(' ');
const stored = ['Web development services', 'App development', 'Digital marketing services'];

export default async function AiServices() {
  const [{ ai }, { phones: [phone] }] = await Promise.all([getSettings(), getCompany()]);
  const groups = [...new Set(ai.offers.map((o) => o.group))].map((name) => ({ name, items: ai.offers.filter((o) => o.group === name) }));
  return (
    <Shell current="ai" over>
      <section className="sheet on-ivory" aria-labelledby="ax-title">
        <div className="sheet-copy">
          <h1 id="ax-title" className="t0">{ai.title}</h1>
          <p className="lead">{ai.text}</p>
          <div className="row">
            <a className="btn" href="/contact?service=ai">Book a free consultation</a>
            <a className="btn btn-quiet" href={`tel:${phone.tel}`}>Call {phone.label}</a>
          </div>
        </div>
        <div className="sheet-art"><Visual id="ai" first /></div>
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
            {groups.map((g) => (
              <div key={g.name}><h3 className="t3">{g.name}</h3><dl>{g.items.map((o) => <div key={o.name}><dt>{o.name}</dt><dd>{o.text}</dd></div>)}</dl></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band on-sage" aria-labelledby="sol-title">
        <div className="wide">
          <h2 className="t2" id="sol-title">AI solutions we build</h2>
          <ul className="names">{ai.solutions.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="band" aria-labelledby="axp-title">
        <div className="wide">
          <div className="pair">
            <h2 className="t1" id="axp-title">How we build it</h2>
            <p className="lead">Nine stages, from the first conversation to looking after the system once it is live.</p>
          </div>
          <ol className="steps steps-nine">{ai.process.map((p) => <li key={p.name}><h3>{p.name}</h3><p>{p.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="band band-tight" aria-labelledby="why-title">
        <div className="wide pair pair-top">
          <h2 className="t1" id="why-title">Why businesses choose us for AI</h2>
          <div>
            <ul className="scope">{ai.why.map((w) => <li key={w}>{w}</li>)}</ul>
            <h3 className="t3 stack">Technology we work with</h3>
            <p>{ai.stack.join(', ')}</p>
          </div>
        </div>
      </section>

      <section className="band band-tight" aria-labelledby="faq-title">
        <div className="wide pair pair-top">
          <h2 className="t1" id="faq-title">Common questions</h2>
          <div className="faq">{ai.faq.map((f, i) => <details key={f.question} open={i === 0}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
        </div>
      </section>

      <Closing site="ai" title="Let’s build your AI solution." text="Tell us about your business and we will show you where AI can save time and cut costs." href="/contact?service=ai" label="Book a free consultation">
        <a className="btn btn-quiet" href={aiSite.url} rel="noopener">Visit ai.amirait.com</a>
      </Closing>
      <JsonLd data={[service({ name: 'AI and automation', description: ai.text, path: '/ai-services' }), ...(ai.faq.length ? [questions(ai.faq)] : [])]} />
    </Shell>
  );
}
