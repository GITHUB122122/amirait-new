import Image from 'next/image';

/*
  The homepage opening. Behind the words, one continuous shot shows a website being made:
  its layout is drawn, its real parts drop into place, then the camera pulls back to the
  finished sites. The drawing starts by itself; scrolling runs the rest, both ways.
  Site.js loads and moves the film ([data-film]) and the words ([data-say]); hero.css places them.
  Without JavaScript, or with reduced motion, still pictures from the film stand in.
*/
export default function Hero() {
  return (
    <section className="hero on-blue" id="top" aria-labelledby="hero-title" data-hero>
      <div className="hero-stage">
        <div className="film" aria-hidden="true" data-film>
          <picture>
            <source media="(prefers-reduced-motion: reduce) and (max-aspect-ratio: 1/1)" srcSet="/videos/build-plan-m.webp" />
            <source media="(prefers-reduced-motion: reduce)" srcSet="/videos/build-plan.webp" />
            <source media="(max-aspect-ratio: 1/1)" srcSet="/videos/build-start-m.webp" />
            <img src="/videos/build-start.webp" alt="" width="1440" height="810" fetchPriority="high" />
          </picture>
          <div className="film-view" data-view>
            <video muted playsInline preload="none" tabIndex={-1} data-wide="/videos/build.mp4" data-tall="/videos/build-m.mp4" />
            <span className="film-lines" data-lines />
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

        <Image className="hero-done" src="/videos/build-done.webp" width={1440} height={510} alt="" sizes="100vw" />
      </div>
    </section>
  );
}
