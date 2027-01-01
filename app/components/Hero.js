/*
  The homepage opening. Behind the words Amirait's own page is made from its parts: the layout
  is drawn, the picture, menu and heading settle into place, then the view pulls back to screens
  that introduce the company, its services, its AI work and its results. The pictures come from
  design-archive/hero-screens. The drawing starts by itself; scrolling runs the rest, both ways.
  Site.js moves the scene ([data-cam]) and the words ([data-say]); hero.css places them.
  The studio around it is one plaster texture, lit and graded in hero.css.
  Upright screens have their own scene: a phone ([data-hand]) drawn as a layout, built, then set
  down beside the other screens, always clear of the words.
  The small script below sizes the section for its scene before anything is painted, so nothing
  jumps when GSAP arrives.
  Without JavaScript, or with reduced motion, the finished scene sits still below the words.
*/
import { getSettings } from '../../lib/site';

// If the animation never arrives, the section returns to its still form.
const PREPARE = `(function(h){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;h.classList.add('is-live','is-wait');if(matchMedia('(max-aspect-ratio: 1/1)').matches)h.classList.add('is-tall');addEventListener('load',function(){setTimeout(function(){if(h.classList.contains('is-wait'))h.classList.remove('is-live','is-tall','is-wait')},8000)})})(document.currentScript.parentElement)`;
// Only wide screens show the large pictures at once. Lazy images and this pair keep them off phones.
const WIDE = '(min-aspect-ratio: 1001/1000)';

// The pieces of the middle screen: left, top and width on its 1800 by 1000 page.
const PARTS = [
  ['bar', 0, 0, 1800],
  ['logo', 104, 24, 226],
  ['nav', 790, 37, 667],
  ['call', 1506, 21, 208],
  ['title', 344, 200, 1111],
  ['sub', 591, 476, 618],
];

/* Amirait's page on a phone, laid out the same way as a drawing and as the finished thing. */
const PhonePage = ({ wire = false }) => (
  <div className={`hand-page ${wire ? 'is-wire' : 'is-made'}`} {...(wire ? { 'data-hand-wire': '' } : { 'data-hand-made': '' })}>
    <i className="hand-view" />
    <div className="hand-bar">{wire ? <i className="hand-logo" /> : <img className="hand-logo" src="/screens/hero/about-logo.webp" alt="" loading="lazy" />}<i className="hand-menu" /></div>
    <p className="hand-title">We help<br />businesses grow</p>
    <p className="hand-sub">Custom software, websites and digital marketing that actually work</p>
    <b className="hand-btn">Start a project</b>
  </div>
);

export default async function Hero() {
  const { homepage: t } = await getSettings();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-hero suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: PREPARE }} />
      <link rel="preload" as="image" href="/screens/build/room.webp" fetchPriority="high" />
      <link rel="preload" as="image" href="/screens/hero/about-ink.webp" media={WIDE} />
      <link rel="preload" as="image" href="/screens/hero/about-photo.webp" media={WIDE} />
      <div className="hero-stage">
        <div className="film" aria-hidden="true">
          <span className="ledge" />
          <div className="film-view" data-view>
            <span className="film-lines" data-lines />
            <div className="cam" data-cam>
              {[['lotus', 'web'], ['ai', 'ai']].map(([place, s]) => (
                <div className={`mon mon-${place}`} key={s}>
                  <i className="stand" />
                  <div className="screen">
                    <img src={`/screens/hero/${s}-ink.webp`} alt="" loading="lazy" />
                    <img src={`/screens/hero/${s}.webp`} alt="" loading="lazy" data-fill />
                  </div>
                </div>
              ))}
              <div className="mon mon-main">
                <i className="stand" data-shell />
                <div className="screen">
                  <img src="/screens/hero/about-ink.webp" alt="" loading="lazy" data-draw />
                  <img src="/screens/hero/about-photo.webp" alt="" loading="lazy" data-photo />
                  {PARTS.map(([name, x, y, w]) => (
                    <img key={name} src={`/screens/hero/about-${name}.webp`} alt="" loading="lazy" data-part={name} style={{ left: `${x / 18}%`, top: `${y / 10}%`, width: `${w / 18}%` }} />
                  ))}
                  <span className="veil" data-veil />
                  <img className="on-tall" src="/screens/hero/web.webp" alt="" loading="lazy" />
                </div>
              </div>
              <div className="phone phone-a" data-phone><img src="/screens/hero/phone-a.webp" alt="" loading="lazy" /></div>
              <div className="phone phone-b" data-phone><img src="/screens/hero/phone-b.webp" alt="" loading="lazy" /></div>
            </div>
            <div className="hand" data-hand><PhonePage wire /><PhonePage /><i className="hand-line" data-hand-line /></div>
          </div>
        </div>

        <div className="open">
          <span className="open-calm" aria-hidden="true" data-calm />
          <h1 id="hero-title"><span className="rise"><span>{t.heroLine1}</span></span> <span className="rise"><span>{t.heroLine2}</span></span></h1>
          <div className="open-more" data-open-more>
            <p>{t.heroText}</p>
            <div className="row">
              <a className="btn" href="#contact">{t.heroButton}</a>
              <a className="btn btn-quiet" href="#services">{t.heroButton2}</a>
            </div>
          </div>
        </div>

        <div className="says">
          <p className="say" data-say="1"><span className="rise"><span>{t.sceneLine1}</span></span> <span className="rise"><span>{t.sceneLine2}</span></span></p>
          <div className="finale">
            <p className="finale-label" data-finale><span className="rise"><span>{t.finalLabel}</span></span></p>
            <p className="say" data-say="2"><span className="rise"><span>{t.finalLine1}</span></span> <span className="rise"><span>{t.finalLine2}</span></span></p>
            <p className="finale-text" data-finale><span className="rise"><span>{t.finalText}</span></span></p>
            <div className="finale-cta" data-finale-cta><a className="btn" href="#contact">{t.finalButton}</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
