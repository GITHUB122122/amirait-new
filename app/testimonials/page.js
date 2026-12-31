import Shell from '../components/Shell';
import VideoStories from '../components/VideoStories';
import { Closing } from '../components/Sections';
import { testimonialTags, company } from '../content';
import { getReviews, getVideos } from '../../lib/site';

export const metadata = {
  title: 'Testimonials',
  description: `What clients say about Amirait: rated ${company.rating.score} from ${company.rating.count} Google reviews, plus video reviews from clients.`,
  alternates: { canonical: '/testimonials' },
};

export default async function Testimonials() {
  const [reviews, videos] = await Promise.all([getReviews(), getVideos()]);
  return (
    <Shell current="testimonials">
      <section className="open on-clay" aria-labelledby="ts-title">
        <div className="wide">
          <div className="pair">
            <h1 id="ts-title" className="t0">In our clients’ words</h1>
            <p className="lead">
              Rated {company.rating.score} on average from {company.rating.count} Google reviews.{' '}
              <a className="link" href={company.googleReviews} rel="noopener" target="_blank">Read them on Google</a>
            </p>
          </div>
          <VideoStories items={videos} />
        </div>
      </section>

      <section className="band" aria-labelledby="gr-title">
        <div className="wide">
          <div className="pair">
            <h2 id="gr-title" className="t1">In writing</h2>
            <div>
              <div className="picks" role="group" aria-label="Filter reviews by what the client hired us for">
                {testimonialTags.map((t, i) => <button key={t.id} type="button" aria-pressed={i === 0} data-filter={t.id}>{t.label}</button>)}
              </div>
              <p aria-live="polite" data-filter-count>{reviews.length} reviews shown</p>
            </div>
          </div>
          <ul className="voices">
            {reviews.map((t) => (
              <li key={t.id} data-tags={t.tags.join(' ')}>
                <figure><blockquote><p>&ldquo;{t.quote}&rdquo;</p></blockquote><figcaption>{t.name}, Google review, {t.when}</figcaption></figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="Ready to start your project?" text="Tell us what you need and our team will get back to you." />
    </Shell>
  );
}
