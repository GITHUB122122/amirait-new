import Shell from './components/Shell';
import SiteCompare from './components/Compare';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <Shell over>
      <section className="sheet on-ivory sheet-lost" aria-labelledby="nf-title">
        <div className="sheet-copy">
          <h1 id="nf-title" className="t0">This page has not been built.</h1>
          <p className="lead">It may have moved, or the address may have a typing mistake.</p>
          <div className="row"><a className="btn" href="/">Go to the homepage</a><a className="btn btn-quiet" href="/services">Browse services</a></div>
        </div>
        <div className="sheet-art"><SiteCompare id="kedari" still at={60} /></div>
      </section>
    </Shell>
  );
}
