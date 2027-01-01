import { notFound } from 'next/navigation';
import Shell from '../../components/Shell';
import JsonLd from '../../components/JsonLd';
import Visual, { groundOf } from '../../components/Visual';
import { Projects, Steps, WebsiteStrip } from '../../components/Sections';
import { describe, getServices, getWork } from '../../../lib/site';
import { breadcrumbs, service } from '../../../lib/schema';

// Services published after the build are rendered on their first visit.
export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) return {};
  return describe({ title: s.seo.title, description: s.seo.description || `${s.title}. ${s.text}`, path: s.href });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const [services, work] = await Promise.all([getServices(), getWork()]);
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const prev = services[(i + services.length - 1) % services.length];
  const next = services[(i + 1) % services.length];

  const ground = groundOf(s.sketch);
  const quoteHref = `/contact?service=${encodeURIComponent(s.id)}`;

  return (
    <Shell current="services" over>
      <section className={`sheet on-${ground}`} aria-labelledby="sd-title">
        <div className="sheet-copy">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/services">Services</a><span aria-hidden="true">/</span><span aria-current="page">{s.name}</span></nav>
          <h1 id="sd-title" className="t0">{s.name}</h1>
          <p className="lead">{s.intro}</p>
          <div className="row"><a className="btn" href={quoteHref}>Start a project</a></div>
        </div>
        <div className="sheet-art"><Visual id={s.sketch} first /></div>
      </section>

      {/* The ticked items travel to the contact form */}
      {s.scope.length > 0 && (
        <section className="band" aria-labelledby="brief-title">
          <div className="wide pair pair-top">
            <div>
              <h2 id="brief-title" className="t1">{s.title}</h2>
              <p className="lead">Tick what you need and we will add it to your enquiry.</p>
            </div>
            <div>
              <fieldset className="brief" data-scope={s.id}>
                <legend className="vh">What do you need from {s.name}?</legend>
                {s.scope.map((item) => <label key={item}><input type="checkbox" value={item} /><span>{item}</span></label>)}
              </fieldset>
              <div className="row"><a className="btn" href={quoteHref} data-brief-link>Continue to the form</a><p aria-live="polite" data-brief-count></p></div>
            </div>
          </div>
        </section>
      )}

      <Steps className={s.scope.length > 0 ? 'band-tight' : ''} />

      {/* Development is shown with websites, never with posters */}
      {s.sketch === 'web' && (
        <section className="band on-ivory" aria-labelledby="sd-sites-title">
          <div className="wide">
            <h2 id="sd-sites-title" className="t1">Websites that feel like the brands behind them</h2>
            <WebsiteStrip />
            <p className="after"><a className="btn" href="/work">See all our work</a></p>
          </div>
        </section>
      )}
      {s.work && ['marketing', 'meta', 'graphic'].includes(s.sketch) && work.length > 0 && (
        <section className="band on-ivory" aria-labelledby="sd-work-title">
          <div className="wide">
            <h2 id="sd-work-title" className="t1">Artwork by our designers</h2>
            <Projects work={work.slice(0, 2)} />
            <p className="after"><a className="btn" href="/work#artwork">See all campaign artwork</a></p>
          </div>
        </section>
      )}

      {services.length > 1 && (
        <nav className="turn" aria-label="Other services">
          {[['Previous service', prev, 'prev'], ['Next service', next, 'next']].map(([label, x, rel]) => (
            <a key={rel} href={x.href} rel={rel} className={`on-${groundOf(x.sketch)}`}>
              <Visual id={x.sketch} still />
              <span><small>{label}</small>{x.name}</span>
            </a>
          ))}
        </nav>
      )}
      <JsonLd data={[service({ name: s.name, description: s.intro, path: s.href }), breadcrumbs([['Services', '/services'], [s.name, s.href]])]} />
    </Shell>
  );
}
