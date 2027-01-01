import Image from 'next/image';
import SiteCompare, { Compare } from './Compare';
import { MapDrawing } from './SystemMap';

/*
  One picture per service, keyed by the service's `sketch` field in the database.
  Development shows real websites. Posters appear only under design, social and marketing.
  Anything drawn to explain an idea says so in its caption.
*/
const GROUND = { web: 'stone', app: 'sage', marketing: 'clay', google: 'ivory', meta: 'sage', graphic: 'slate', ai: 'slate', seo: 'ivory', social: 'clay', growth: 'sage' };
export const groundOf = (id) => GROUND[id] || GROUND.web;

const INK = '#26282c', BLUE = '#1746f5', STONE = '#e3ded4', IVORY = '#f2eee5';
const T = ({ s = 20, w = 500, f = INK, ...p }) => <text fontSize={s} fontWeight={w} fill={f} {...p} />;
const Tag = (p) => <text className="tag" {...p} />;

/* A concept app, drawn finished and as its layout. */
const AppShot = () => (
  <svg viewBox="0 0 390 780">
    <rect width="390" height="780" fill="#fff" />
    <T x="24" y="92" s="34" w="650">Overview</T>
    <rect x="24" y="120" width="342" height="214" rx="16" fill={BLUE} />
    <T x="44" y="160" s="18" f="#fff">Website visits</T>
    <path d="M44 296L104 262L160 274L220 222L280 236L346 178" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="346" cy="178" r="9" fill="#fff" />
    {['Orders', 'Messages', 'Reports', 'Settings'].map((n, i) => (
      <g key={n} transform={`translate(24 ${362 + i * 76})`}>
        <rect width="52" height="52" rx="12" fill={i === 0 ? INK : i === 1 ? BLUE : STONE} />
        <T x="70" y="33" s="21" w="600">{n}</T><path d="M328 18l8 8-8 8" fill="none" stroke={INK} strokeWidth="3" />
      </g>
    ))}
    <rect y="690" width="390" height="90" fill={IVORY} />
    {[70, 153, 237, 320].map((x, i) => <circle key={x} cx={x} cy="728" r="13" fill={i ? '#a9a598' : BLUE} />)}
  </svg>
);
const AppLines = () => (
  <svg viewBox="0 0 390 780" className="wire">
    <Tag x="28" y="54">Header</Tag><rect x="24" y="60" width="342" height="44" /><T x="24" y="92" s="34" w="650" f={BLUE}>Overview</T>
    <rect x="24" y="120" width="342" height="214" rx="16" /><Tag x="36" y="140">Chart</Tag><path d="M24 120L366 334M366 120L24 334" opacity="0.4" />
    {['Orders', 'Messages', 'Reports', 'Settings'].map((n, i) => (
      <g key={n} transform={`translate(24 ${362 + i * 76})`}><rect width="342" height="60" y="-4" /><rect width="52" height="52" rx="12" /><T x="70" y="33" s="21" w="600" f={BLUE}>{n}</T></g>
    ))}
    <rect y="690" width="390" height="90" /><Tag x="8" y="708">Navigation</Tag>
    {[70, 153, 237, 320].map((x) => <circle key={x} cx={x} cy="728" r="13" />)}
  </svg>
);

/* How Amirait itself could appear in a search result, as a paid ad or an organic listing. */
const SearchShot = ({ ad }) => (
  <svg viewBox="0 0 720 440">
    <rect width="720" height="440" fill="#fff" />
    <rect x="36" y="34" width="648" height="66" rx="33" fill={IVORY} />
    <T x="66" y="75" s="23">web development company in Dehradun</T>
    <circle cx="640" cy="64" r="11" fill="none" stroke={BLUE} strokeWidth="4" /><path d="M648 72l9 9" stroke={BLUE} strokeWidth="4" />
    {ad && <T x="36" y="150" s="18" w="650">Sponsored</T>}
    <g transform={`translate(0 ${ad ? 28 : 0})`}>
      <T x="36" y="156" s="20" w="600">Amirait</T><T x="36" y="182" s="17" f="#595b60">www.amirait.com</T>
      <T x="36" y="228" s="31" w="600" f={BLUE}>Website Development and Design</T>
      <T x="36" y="266" s="20" f="#595b60">We craft visually stunning and highly functional</T>
      <T x="36" y="294" s="20" f="#595b60">websites that resonate with your brand’s identity.</T>
      <T x="36" y="348" s="20" w="600" f={BLUE}>Services</T><T x="160" y="348" s="20" w="600" f={BLUE}>Testimonials</T><T x="320" y="348" s="20" w="600" f={BLUE}>Contact</T>
    </g>
  </svg>
);
const SearchLines = ({ ad }) => (
  <svg viewBox="0 0 720 440" className="wire">
    <rect x="36" y="34" width="648" height="66" rx="33" /><Tag x="66" y="28">Search term</Tag><T x="66" y="75" s="23" f={BLUE}>web development company in Dehradun</T>
    <g transform={`translate(0 ${ad ? 28 : 0})`}>
      <Tag x="560" y="156">{ad ? 'Display address' : 'Site name'}</Tag><rect x="30" y="134" width="654" height="56" /><T x="36" y="156" s="20" w="600" f={BLUE}>Amirait</T><T x="36" y="182" s="17" f={BLUE}>www.amirait.com</T>
      <Tag x="560" y="214">{ad ? 'Ad headline' : 'Page title'}</Tag><rect x="30" y="196" width="654" height="44" /><T x="36" y="228" s="31" w="600" f={BLUE}>Website Development and Design</T>
      <Tag x="560" y="262">{ad ? 'Ad text' : 'Description'}</Tag><rect x="30" y="246" width="654" height="58" /><T x="36" y="266" s="20" f={BLUE}>We craft visually stunning and highly functional</T><T x="36" y="294" s="20" f={BLUE}>websites that resonate with your brand’s identity.</T>
      <Tag x="560" y="344">{ad ? 'Ad links' : 'Site links'}</Tag><rect x="30" y="322" width="654" height="40" /><T x="36" y="348" s="20" w="600" f={BLUE}>Services</T><T x="160" y="348" s="20" w="600" f={BLUE}>Testimonials</T><T x="320" y="348" s="20" w="600" f={BLUE}>Contact</T>
    </g>
  </svg>
);

const SIZE = { 'kedari-kedarnath': [810, 810], 'yogatalk-event': [1100, 1556], 'yogatalk-inner-peace': [1100, 1556], 'tehri-watersports': [1100, 922] };
const Art = ({ src, alt = '', still }) => <Image src={`/work/${src}.webp`} width={SIZE[src]?.[0] ?? 1100} height={SIZE[src]?.[1] ?? 1100} alt={still ? '' : alt} sizes="(max-width: 900px) 46vw, 26vw" />;

const Growth = () => (
  <svg viewBox="0 0 640 470" className="wire growth" aria-hidden="true">
    <path d="M20 440V20M20 440H620" />
    <path className="growth-line" d="M20 440L210 330L400 210L600 60" />
    {[[210, 330, 'Key markets'], [400, 210, 'Partnerships'], [600, 60, 'Tailored strategy']].map(([x, y, n]) => (
      <g key={n}><path d={`M${x} ${y}V440`} strokeDasharray="6 7" /><circle cx={x} cy={y} r="11" fill="#fff" /><T x={x - 20} y={y - 14} s="25" w="600" f={INK} textAnchor="end">{n}</T></g>
    ))}
  </svg>
);

const VISUALS = {
  web: (still, first) => <div className="vis-web"><SiteCompare id="kedari" still={still} at={12} first={first} /><SiteCompare id="lotus" phone still at={0} sizes="16vw" /></div>,
  app: (still) => <Compare className="cmp-phone vis-app" still={still} at={22} label="Concept app: move between the layout and the finished screen" lines={<AppLines />} shot={<AppShot />} />,
  google: (still) => <Compare className="cmp-search" still={still} at={18} label="Example search ad: move between its parts and the finished ad" lines={<SearchLines ad />} shot={<SearchShot ad />} />,
  seo: (still) => <Compare className="cmp-search" still={still} at={18} label="Example search result: move between its parts and the finished result" lines={<SearchLines />} shot={<SearchShot />} />,
  ai: (still, first) => (still ? <MapDrawing /> : <SiteCompare id="ai" at={12} first={first} />),
  growth: () => <Growth />,
  marketing: (still) => <div className="vis-arts vis-three"><Art still={still} src="mountain-hikes-adventure" alt="Adventure campaign artwork for Mountain Hikes India" /><Art still={still} src="yogatalk-event" alt="Event artwork for Yoga Talk" /><Art still={still} src="kedari-kedarnath" alt="Kedarnath campaign artwork for Kedari Adventure" /></div>,
  social: (still) => <div className="vis-arts vis-two"><Art still={still} src="yogatalk-inner-peace" alt="Social media artwork for Yoga Talk" /><Art still={still} src="tehri-watersports" alt="Social media artwork for Tehri Adventure Watersports" /></div>,
  meta: (still) => (
    <div className="vis-post"><p><b>Mountain Hikes India</b>Sponsored</p><Art still={still} src="mountain-hikes-adventure" alt="Campaign artwork for Mountain Hikes India" /></div>
  ),
  graphic: (still) => <div className="vis-arts vis-two"><Art still={still} src="himachal-harmony-tour" alt="Tour artwork for Himachal Harmony Tours" /><Art still={still} src="khadak-raksha-bandhan" alt="Festival artwork for Khadak Singh Da Dhaba" /></div>,
};

const NOTES = {
  web: 'Kedari Adventure and Lotus Restaurant Berlin, both built by Amirait. Drag the line to see the page structure.',
  app: 'A concept screen drawn by us, not a client app. Drag the line to see its layout.',
  google: 'An example ad for Amirait. Drag the line to see its parts.',
  seo: 'An example search result for Amirait. Drag the line to see what we optimise.',
  ai: 'Our own AI services website, ai.amirait.com. Drag the line to see its structure.',
  meta: 'Our artwork for Mountain Hikes India, placed in an example post.',
  marketing: 'Artwork we made for Mountain Hikes India, Yoga Talk and Kedari Adventure.',
  social: 'Artwork we made for Yoga Talk and Tehri Adventure Watersports.',
  graphic: 'Artwork we made for Himachal Harmony Tours and Khadak Singh Da Dhaba.',
};

/* `still` is for places where the picture sits inside a link: no control, no caption.
   `first` is for a picture in view on arrival. */
export default function Visual({ id, still = false, first = false }) {
  const key = VISUALS[id] ? id : 'web';
  if (still) return <div className={`vis vis-is-${key}`} aria-hidden="true">{VISUALS[key](true)}</div>;
  return (
    <figure className={`vis vis-is-${key}`}>
      {VISUALS[key](false, first)}
      {NOTES[key] && <figcaption>{NOTES[key]}</figcaption>}
    </figure>
  );
}
