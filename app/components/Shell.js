import 'lenis/dist/lenis.css';
import '../site.css';
import '../hero.css';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Site from './Site';

// Arriving at a place further down, by link, reload or Back, needs every section at its real height.
const LAID = `if(location.hash||(performance.getEntriesByType('navigation')[0]||{}).type!=='navigate')document.currentScript.parentElement.classList.add('is-laid')`;

/* Frame for every public page: header, main, footer and the shared behaviour script. */
export default function Shell({ current, home = false, over = false, children }) {
  return (
    <div className="site" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: LAID }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader current={current} home={home} over={over} />
      <main id="main">{children}</main>
      <SiteFooter />
      <Site />
    </div>
  );
}
