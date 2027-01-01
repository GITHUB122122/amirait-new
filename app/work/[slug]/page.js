import { notFound } from 'next/navigation';
import Image from 'next/image';
import Shell from '../../components/Shell';
import JsonLd from '../../components/JsonLd';
import { Closing } from '../../components/Sections';
import { describe, getServices, getWebsites, getWork } from '../../../lib/site';
import { breadcrumbs } from '../../../lib/schema';

// Projects published after the build are rendered on their first visit.
export async function generateStaticParams() {
  return (await getWork()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const w = (await getWork()).find((x) => x.slug === slug);
  if (!w) return {};
  return describe({
    title: w.seo.title || `${w.client} campaign artwork`,
    description: w.seo.description || `${w.made} for ${w.client}, ${w.sector.toLowerCase()}. Artwork by Amirait.`,
    path: `/work/${w.slug}`,
    image: { url: w.img.src, width: w.img.w, height: w.img.h, alt: w.img.alt },
  });
}

export default async function Project({ params }) {
  const { slug } = await params;
  const [work, services, websites] = await Promise.all([getWork(), getServices(), getWebsites()]);
  const design = services.find((s) => s.id === 'graphic');
  const i = work.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = work[i];
  const site = websites.find((x) => x.artwork === `/work/${slug}`);
  const arts = [w.img, ...w.more];
  const prev = work[(i + work.length - 1) % work.length];
  const next = work[(i + 1) % work.length];

  return (
    <Shell current="work">
      <section className="open on-ivory" aria-labelledby="pj-title">
        <div className="wide piece">
          <div className="piece-info">
            <nav className="crumbs" aria-label="Breadcrumb"><a href="/work#artwork">Campaign and brand design</a><span aria-hidden="true">/</span><span aria-current="page">{w.client}</span></nav>
            <h1 id="pj-title" className="t1">{w.client}</h1>
            <p className="lead">{w.made}</p>
            <dl className="facts">
              <div><dt>Client</dt><dd>{w.sector}</dd></div>
              {design && <div><dt>Service</dt><dd><a href={design.href}>{design.name}</a></dd></div>}
              <div><dt>Shown here</dt><dd>{arts.length === 1 ? '1 piece' : `${arts.length} pieces`}</dd></div>
            </dl>
            {site && <p className="after-tight"><a className="link" href={`/work#${site.id}`}>We also built their website</a></p>}
          </div>
          <ul className="piece-art">
            {arts.map((a, n) => (
              <li key={a.src}><Image src={a.src} width={a.w} height={a.h} alt={a.alt} priority={n === 0} sizes="(max-width: 900px) 92vw, 56vw" /></li>
            ))}
          </ul>
        </div>
      </section>

      {work.length > 1 && (
        <nav className="turn turn-plain on-stone" aria-label="More design work">
          <a href={`/work/${prev.slug}`} rel="prev"><span><small>Previous client</small>{prev.client}</span></a>
          <a href={`/work/${next.slug}`} rel="next"><span><small>Next client</small>{next.client}</span></a>
        </nav>
      )}
      <Closing title="Want artwork like this?" text="Tell us what you are promoting and where people will see it." href="/contact?service=graphic" />
      <JsonLd data={breadcrumbs([['Our work', '/work'], [w.client, `/work/${w.slug}`]])} />
    </Shell>
  );
}
