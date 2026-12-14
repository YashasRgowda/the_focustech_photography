// The India outline, graticule and labels: static, so it stays a server component
// (the ~35 KB of path data never ships in the client bundle). Styles: .map__* in globals.css.
import { MAP_GEOMETRY as G, MAP_VIEWBOX as V } from "@/data/india-map";

export function IndiaMapSvg() {
  return (
    <svg
      className="map__svg"
      viewBox={`0 0 ${V.width} ${V.height}`}
      role="img"
      aria-label="Map of India marking the destinations we travel to, with our home studio in Bengaluru"
    >
      <defs>
        <pattern id="map-dots" className="map__dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.45" />
        </pattern>
      </defs>
      <path className="map__grid" d={G.grid} />
      <g className="map__tropic">
        <line x1="0" y1={G.tropic.y} x2={V.width} y2={G.tropic.y} />
        <text x={G.tropic.labelX} y={G.tropic.labelY}>
          Tropic of Cancer
        </text>
      </g>
      <g className="map__seas">
        {G.seas.map((s) => (
          <text key={s.name} x={s.x} y={s.y}>
            {s.name}
          </text>
        ))}
      </g>
      <g className="map__compass" transform={`translate(${G.compass.x} ${G.compass.y})`}>
        <circle r="25" />
        <path className="map__compass-ticks" d="M0,-33V-25M0,25V33M-33,0H-25M25,0H33" />
        <path className="map__needle" d="M0,-38L5.5,0H-5.5Z" />
        <path className="map__needle map__needle--s" d="M0,38L5.5,0H-5.5Z" />
        <text y="-44">N</text>
      </g>
      <path className="map__fill" d={G.mainland + G.isles} />
      <path className="map__isles" d={G.isles} />
      <g className="map__islets">
        {G.islets.map(([cx, cy]) => (
          <circle key={`${cx},${cy}`} cx={cx} cy={cy} r="1.9" />
        ))}
      </g>
      <path className="map__outline" pathLength={1} d={G.mainland} />
    </svg>
  );
}
