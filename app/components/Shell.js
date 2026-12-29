import 'lenis/dist/lenis.css';
import '../site.css';
import '../hero.css';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Site from './Site';

/* Frame for every public page: header, main, footer and the shared behaviour script. */
export default function Shell({ current, home = false, over = false, children }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader current={current} home={home} over={over} />
      <main id="main">{children}</main>
      <SiteFooter />
      <Site />
    </div>
  );
}
