import { getCompany, getSettings } from '../../lib/site';

const PAPER = '#faf9f6', INK = '#26282c', BLUE = '#1746f5', LINE = '#cfcabd', QUIET = '#5f6168';
const T = ({ s = 14, w = 500, f = INK, ...p }) => <text fontSize={s} fontWeight={w} fill={f} {...p} />;
/* Lines of writing too small to read, drawn as bars */
const Bars = ({ at, h = 6, f = LINE }) => at.map(([x, y, w]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={f} />);

/*
  The parts our automation connects, drawn as the things themselves. `step` is the service in the
  list that fills each one in, `wire` its outline, `done` the finished part, `d` its route to the core.
  Everything here is an example: opening hours are ours, from the admin, and nothing else stands for real data.
*/
const nodes = ({ days, hours }) => [
  {
    name: 'Documents', x: 0, y: 262, w: 150, h: 156, step: 0, d: 'M150 340H306',
    wire: 'M18 30H98M18 50H132M18 66H132M18 82H110M18 100H132V138H18Z',
    done: <><T x="18" y="33" w="650">Agreement</T><Bars at={[[18, 48, 114], [18, 62, 114], [18, 76, 88]]} /><rect x="12" y="96" width="126" height="46" rx="5" fill="#e3e8fb" /><T x="22" y="115" s="13" w="650" f={BLUE}>Summary</T><Bars at={[[22, 124, 96]]} f="#9fb2f5" /></>,
  },
  {
    name: 'Website', x: 20, y: 28, w: 196, h: 172, step: 1, d: 'M216 112H322Q340 112 340 130V278',
    wire: 'M16 38H180V66H16ZM16 76H180V104H16ZM16 124H96V154H16Z',
    done: <><T x="16" y="25" w="650">Get in touch</T><rect x="16" y="38" width="164" height="28" rx="4" fill="#fff" stroke={LINE} /><T x="26" y="57" s="13" f={QUIET}>Your name</T><rect x="16" y="76" width="164" height="28" rx="4" fill="#fff" stroke={LINE} /><T x="26" y="95" s="13" f={QUIET}>How can we help?</T><rect x="16" y="124" width="80" height="32" rx="5" fill={BLUE} /><T x="56" y="145" w="650" f="#fff" textAnchor="middle">Send</T></>,
  },
  {
    name: 'CRM', x: 552, y: 54, w: 196, h: 134, step: 1, d: 'M552 120H438Q420 120 420 138V278',
    wire: 'M16 18H180V46H16ZM16 60H180M16 88H180M16 114H120',
    done: <><rect x="10" y="12" width="176" height="44" rx="5" fill="#e3e8fb" /><circle cx="27" cy="34" r="6" fill={BLUE} /><T x="42" y="39" w="650">New enquiry</T><T x="16" y="80" s="13" f={QUIET}>From</T><T x="80" y="80" s="13">Your website</T><path d="M16 92H180" stroke={LINE} /><T x="16" y="114" s="13" f={QUIET}>Next</T><T x="80" y="114" s="13">Call back</T></>,
  },
  {
    name: 'Email', x: 584, y: 286, w: 176, h: 112, step: 2, out: true, d: 'M584 340H454',
    wire: 'M0 24H176M16 46H150M16 66H160M16 82H130',
    done: <><path d="M0 8a8 8 0 0 1 8-8H168a8 8 0 0 1 8 8V26H0Z" fill={INK} /><T x="14" y="18" s="12" f="#fff" w="600">Sent just now</T><T x="14" y="50" w="650">Thank you, we have</T><T x="14" y="68" w="650">your enquiry.</T><Bars at={[[14, 82, 142], [14, 94, 104]]} h={5} /></>,
  },
  {
    name: 'WhatsApp', x: 24, y: 486, w: 220, h: 168, step: 3, out: true, d: 'M244 566H322Q340 566 340 548V402',
    wire: 'M12 14H162V50H12ZM58 62H208V116H58ZM12 130H130V154H12Z',
    done: <><path d="M12 22a8 8 0 0 1 8-8H168a8 8 0 0 1 8 8V42a8 8 0 0 1-8 8H12Z" fill="#fff" stroke={LINE} /><T x="24" y="37" s="13">When are you open?</T><path d="M52 70a8 8 0 0 1 8-8H200a8 8 0 0 1 8 8V112H60a8 8 0 0 1-8-8Z" fill="#dcefe0" /><T x="64" y="83" s="13">{days.length < 20 ? `${days},` : 'We are open from'}</T><T x="64" y="101" s="13">{`${hours}.`}</T><rect x="52" y="124" width="156" height="30" rx="5" fill="none" stroke="#2c7a4b" strokeWidth="1.5" /><T x="130" y="144" s="13" w="650" f="#23663e" textAnchor="middle">Talk to a person</T></>,
  },
  {
    name: 'Reports', x: 528, y: 486, w: 220, h: 160, step: 4, out: true, d: 'M528 566H438Q420 566 420 548V402',
    wire: 'M16 18H120M16 140H204M28 140V104H52V140M68 140V88H92V140M108 140V96H132V140M148 140V66H172V140',
    done: <><T x="16" y="29" w="650">Weekly report</T><path d="M16 140H204" stroke={INK} strokeWidth="1.5" />{[[28, 36], [68, 52], [108, 44], [148, 74]].map(([x, h], i) => <rect key={x} x={x} y={140 - h} width="24" height={h} fill={i === 3 ? BLUE : '#c4bfb2'} />)}</>,
  },
];
const LINES = [76, 152, 228, 304, 380, 456, 532, 608, 684];

export async function MapDrawing() {
  const company = await getCompany();
  return (
    <svg className="map" viewBox="-6 -4 772 668" aria-hidden="true" focusable="false">
      <g className="map-set">
        <path d={LINES.map((x) => `M${x} 0V664`).join('') + [36, 112, 188, 264, 340, 416, 492, 568, 644].map((y) => `M0 ${y}H760`).join('')} />
        {[112, 178, 252, 324].map((r) => <circle key={r} cx="380" cy="340" r={r} />)}
      </g>
      {nodes(company).map((n) => (
        <g key={n.name} data-piece={n.step} className="map-node">
          <path className="map-bed" d={n.d} /><path className="map-route" d={n.d} pathLength="1" />
          <path className="map-pulse" d={n.d} pathLength="1" style={n.out ? { animationDirection: 'reverse' } : undefined} />
          <text className="map-name" x={n.x} y={n.y - 11}>{n.name}</text>
          <g transform={`translate(${n.x} ${n.y})`}>
            <g className="map-wire"><rect width={n.w} height={n.h} rx="8" /><path d={n.wire} /></g>
            <g className="map-done"><rect width={n.w} height={n.h} rx="8" fill={PAPER} />{n.done}</g>
          </g>
        </g>
      ))}
      <g className="map-core"><circle cx="380" cy="340" r="74" /><text x="380" y="362" textAnchor="middle">AI</text></g>
    </svg>
  );
}

/*
  Each part starts as an outline and becomes the real thing as its service is read.
  It describes what we offer and contacts no outside service.
*/
export default async function SystemMap() {
  const { automation } = (await getSettings()).ai;
  return (
    <div className="system" data-system>
      <div className="system-stage"><div><MapDrawing /><p className="system-note">An example of how the parts can connect.</p></div></div>
      <ol className="system-steps">
        {automation.map((a) => <li key={a.name} data-step><h3 className="t2">{a.name}</h3><p>{a.text}</p></li>)}
      </ol>
    </div>
  );
}
