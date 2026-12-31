/*
  The homepage opening. Behind the words a website is made from its own real parts: the layout
  is drawn, the picture, menu and heading settle into place, then the view pulls back to three
  finished sites. The drawing starts by itself; scrolling runs the rest, both ways.
  Site.js moves the scene ([data-cam]) and the words ([data-say]); hero.css places them.
  The studio around it is one plaster texture, lit and graded in hero.css.
  Without JavaScript, or with reduced motion, the finished scene sits still below the words.
*/
// Real pieces of the Kedari Adventure homepage: left, top and width on its 1800 by 1000 screen.
const PARTS = [
  ['bar', 0, 0, 1800],
  ['logo', 168.75, 12.5, 106.2],
  ['nav', 843, 23.6, 592],
  ['call', 1489.9, 27.4, 141.4],
  ['title', 624, 381.9, 552],
  ['sub', 670.3, 555.6, 459.5],
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-hero>
      <link rel="preload" as="image" href="/screens/build/room.webp" fetchPriority="high" />
      <div className="hero-stage">
        <div className="film" aria-hidden="true">
          <span className="ledge" />
          <div className="film-view" data-view>
            <span className="film-lines" data-lines />
            <div className="cam" data-cam>
              {['lotus', 'ai'].map((s) => (
                <div className={`mon mon-${s}`} key={s}>
                  <i className="stand" />
                  <div className="screen">
                    <img src={`/screens/build/${s}-ink.webp`} alt="" loading="lazy" />
                    <img src={`/screens/${s}.webp`} alt="" loading="lazy" data-fill />
                  </div>
                </div>
              ))}
              <div className="mon mon-main">
                <i className="stand" data-shell />
                <div className="screen">
                  <img src="/screens/build/kedari-ink.webp" alt="" data-draw />
                  <img src="/screens/build/photo.webp" alt="" data-photo />
                  {PARTS.map(([name, x, y, w]) => (
                    <img key={name} src={`/screens/build/${name}.webp`} alt="" data-part={name} style={{ left: `${x / 18}%`, top: `${y / 10}%`, width: `${w / 18}%` }} />
                  ))}
                  <span className="veil" data-veil />
                </div>
              </div>
              <div className="phone phone-a" data-phone><img src="/screens/kedari-m.webp" alt="" loading="lazy" /></div>
              <div className="phone phone-b" data-phone><img src="/screens/ai-m.webp" alt="" loading="lazy" /></div>
            </div>
          </div>
        </div>

        <div className="open">
          <span className="open-calm" aria-hidden="true" data-calm />
          <h1 id="hero-title"><span className="rise"><span>Building</span></span> <span className="rise"><span>what’s next.</span></span></h1>
          <div className="open-more" data-open-more>
            <p>We design and develop websites, apps, AI solutions and automation that help your business grow.</p>
            <div className="row">
              <a className="btn" href="#contact">Get a quote</a>
              <a className="btn btn-quiet" href="#work">See our work</a>
            </div>
          </div>
        </div>

        <div className="says">
          <p className="say" data-say="1"><span className="rise"><span>Websites, apps,</span></span> <span className="rise"><span>AI and automation</span></span></p>
          <div className="finale">
            <p className="finale-label" data-finale><span className="rise"><span>ONE TEAM. EVERY POSSIBILITY.</span></span></p>
            <p className="say" data-say="2"><span className="rise"><span>Designed and built</span></span> <span className="rise"><span>by one team</span></span></p>
            <p className="finale-text" data-finale><span className="rise"><span>From powerful websites to intelligent business automation.</span></span></p>
            <div className="finale-cta" data-finale-cta><a className="btn" href="#work">Explore our work</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
