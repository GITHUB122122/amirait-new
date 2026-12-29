import Shell from '../components/Shell';
import Visual, { groundOf } from '../components/Visual';
import { Closing } from '../components/Sections';
import { aiService, moreCapabilities, moreServices } from '../content';
import { getServices } from '../../lib/site';

export const metadata = {
  title: 'Services',
  description: 'Web and app development, AI and automation, digital marketing, SEO, Google Ads, Meta Ads, graphic design and business development from Amirait.',
  alternates: { canonical: '/services' },
};

export default async function Services() {
  const services = await getServices();
  const [web, app, ...rest] = services;
  const all = [web, app, aiService, ...rest, ...moreServices].filter(Boolean);
  return (
    <Shell current="services">
      <section className="open" aria-labelledby="si-title">
        <div className="wide pair">
          <h1 id="si-title" className="t0">Our services</h1>
          <p className="lead">Development, AI, marketing and design from one team, tailored to your business goals.</p>
        </div>
      </section>

      <div className="rooms">
        {all.map((s) => (
          <section key={s.id} id={s.id} className="room" aria-labelledby={`${s.id}-t`}>
            <div className={`room-art on-${groundOf(s.sketch)}`}><Visual id={s.sketch} /></div>
            <div className="room-copy">
              <h2 id={`${s.id}-t`} className="t1">{s.name}</h2>
              <p className="lead">{s.text}</p>
              {s.scope.length > 0 && <ul className="scope">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>}
              {s.href.includes('#') ? <a className="btn" href="/contact">Ask our team<span className="vh"> about {s.name}</span></a> : <a className="btn" href={s.href}>Read more<span className="vh"> about {s.name}</span></a>}
            </div>
          </section>
        ))}
      </div>

      <section className="band on-navy" aria-labelledby="more-title">
        <div className="wide">
          <h2 id="more-title" className="t2">We also help with</h2>
          <ul className="names">{moreCapabilities.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      </section>

      <Closing title="Not sure what you need?" text="Describe the problem and we will recommend the right service." label="Ask our team" />
    </Shell>
  );
}
