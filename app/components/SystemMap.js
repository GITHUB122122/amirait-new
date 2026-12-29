import { automation } from '../content';

/* What each kind of automation connects. `step` is the item in the list that switches it on. */
const NODES = [
  { name: 'Website', x: 0, y: 20, step: 0, d: 'M170 62H290V230' },
  { name: 'Email', x: 0, y: 258, step: 2, d: 'M170 300H220' },
  { name: 'WhatsApp', x: 0, y: 496, step: 3, d: 'M170 538H290V370' },
  { name: 'Documents', x: 470, y: 20, step: 4, d: 'M470 62H350V230' },
  { name: 'CRM', x: 470, y: 258, step: 1, d: 'M470 300H420' },
  { name: 'Reports', x: 470, y: 496, step: 4, d: 'M470 538H350V370' },
];

export function MapDrawing() {
  return (
    <svg className="map" viewBox="-4 0 648 600" aria-hidden="true" focusable="false">
      {NODES.map((n) => (
        <g key={n.name} data-piece={n.step} className="map-node">
          <path className="map-bed" d={n.d} /><path className="map-route" d={n.d} pathLength="1" />
          <rect x={n.x} y={n.y} width="170" height="84" rx="8" />
          <text x={n.x + 85} y={n.y + 50} textAnchor="middle">{n.name}</text>
        </g>
      ))}
      <g data-piece="0" className="map-node map-hub">
        <rect x="220" y="230" width="200" height="140" rx="10" />
        <text x="320" y="322" textAnchor="middle">AI</text>
      </g>
    </svg>
  );
}

/*
  A capability map: outlines become solid, connected parts as each service is read.
  It describes what we offer and contacts no outside service.
*/
export default function SystemMap() {
  return (
    <div className="system" data-system>
      <div className="system-stage"><MapDrawing /></div>
      <ol className="system-steps">
        {automation.map((a) => <li key={a.name} data-step><h3 className="t2">{a.name}</h3><p>{a.text}</p></li>)}
      </ol>
    </div>
  );
}
