import Image from 'next/image';
import { websites } from '../content';

/*
  The brand's one recurring device: a build line. On its left is the page structure, on its
  right the finished product. The structure views are captured from the real websites, so
  both sides line up exactly. Visitors drag the line; components/Site.js moves it once when
  it first comes into view. `still` leaves out the control where the picture is decoration.
*/
export function Compare({ lines, shot, label, still = false, at = 24, className = '' }) {
  return (
    <div className={`cmp ${className}`} data-build={still ? undefined : ''} style={{ '--at': `${at}%` }}>
      <div className="cmp-lines" aria-hidden="true">{lines}</div>
      <div className="cmp-shot">{shot}</div>
      <i className="cmp-edge" aria-hidden="true" />
      {!still && <input type="range" min="0" max="100" defaultValue={at} aria-label={label} />}
    </div>
  );
}

/*
  One of the real websites, on a desktop screen or a phone. `site` is a website from the admin;
  `id` is one of the originals, used where the picture illustrates a page. Without a structure
  drawing the finished screen stands alone.
*/
export default function SiteCompare({ id, site = websites.find((w) => w.id === id), phone = false, still, at, sizes, first = false, className = '' }) {
  const file = `/screens/${id}${phone ? '-m' : ''}`;
  const [shot, lines] = id ? [`${file}.webp`, `${file}-lines.webp`] : phone ? [site.phone, site.phoneLines] : [site.shot, site.shotLines];
  const size = phone ? { width: 780, height: 1560 } : { width: 1800, height: 1000 };
  const fit = sizes || (phone ? '(max-width: 640px) 70vw, 28vw' : '(max-width: 900px) 94vw, 60vw');
  const load = first ? { loading: 'eager', fetchPriority: 'high' } : { 'data-early': true }; // `first`: in view on arrival
  return (
    <Compare
      still={still || !lines}
      at={lines ? at : 0}
      className={`${phone ? 'cmp-phone' : 'cmp-desk'} ${className}`}
      label={`${site.name}: move between the page structure and the finished website`}
      lines={lines && <Image src={lines} {...size} alt="" sizes={fit} {...load} />}
      shot={<Image src={shot} {...size} alt={still ? '' : `${site.name} website${phone ? ' on a phone' : ''}`} sizes={fit} {...load} />}
    />
  );
}
