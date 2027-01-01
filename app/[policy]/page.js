import { notFound } from 'next/navigation';
import Shell from '../components/Shell';
import { policyDocs, policies } from '../content';
import { describe, getCompany } from '../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(policyDocs).map((policy) => ({ policy }));
}

export async function generateMetadata({ params }) {
  const { policy } = await params;
  const doc = policyDocs[policy];
  if (!doc) return {};
  return describe({ title: doc.title, description: doc.intro, path: `/${policy}` });
}

const id = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default async function Policy({ params }) {
  const { policy } = await params;
  const doc = policyDocs[policy];
  if (!doc) notFound();
  const company = await getCompany();
  return (
    <Shell>
      <article aria-labelledby="pl-title">
        <header className="open on-ivory">
          <div className="wide pair">
            <h1 id="pl-title" className="t0">{doc.title}</h1>
            <div><p className="lead">{doc.intro}</p><p>Effective {doc.effective}</p></div>
          </div>
        </header>
        <div className="wide policy">
          <nav className="toc" aria-label="On this page" data-toc>
            <ol>{doc.sections.map(([t]) => <li key={t}><a href={`#${id(t)}`}>{t}</a></li>)}</ol>
          </nav>
          <div className="policy-body">
            {doc.sections.map(([t, paras]) => (
              <section key={t} id={id(t)} data-section><h2 className="t3">{t}</h2>{paras.map((p) => <p key={p}>{p}</p>)}</section>
            ))}
            <p>Questions about this policy? Email <a className="link" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>.</p>
            <ul className="row" aria-label="Other policies">
              {policies.filter((p) => p.href !== `/${policy}`).map((p) => <li key={p.href}><a className="link" href={p.href}>{p.label}</a></li>)}
            </ul>
          </div>
        </div>
      </article>
    </Shell>
  );
}
