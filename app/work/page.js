import Shell from '../components/Shell';
import { Closing, Projects, Websites } from '../components/Sections';
import { getWork } from '../../lib/site';

export const metadata = {
  title: 'Our work',
  description: 'Websites designed and developed by Amirait, plus campaign and brand artwork for restaurants, tour operators and adventure companies.',
  alternates: { canonical: '/work' },
};

export default async function Work() {
  const work = await getWork();
  return (
    <Shell current="work">
      <section className="open open-work on-stone" aria-labelledby="wk-title">
        <div className="wide pair">
          <h1 id="wk-title" className="t0">Built for real businesses</h1>
          <p className="lead">Websites we have designed and developed, and campaign artwork from our design team.</p>
        </div>
      </section>
      <section className="band on-ivory" id="websites" aria-labelledby="ws-title">
        <div className="wide">
          <h2 id="ws-title" className="t1">Websites</h2>
          <Websites />
        </div>
      </section>
      <section className="band" id="artwork" aria-labelledby="aw-title">
        <div className="wide">
          <div className="pair">
            <h2 id="aw-title" className="t1">Campaign and brand design</h2>
            <p className="lead">Graphic design and social media artwork. Open a client to see every piece.</p>
          </div>
          {work.length > 0 ? <Projects work={work} detail /> : <p className="lead">New artwork is being prepared.</p>}
        </div>
      </section>
      <Closing title="Start your project with us." text="Websites, apps, campaigns and brand design from one team." />
    </Shell>
  );
}
