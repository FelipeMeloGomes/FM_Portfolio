const ARCS = [
  "M382 550 C400 437 480 339 579 284",
  "M959 281 C1062 335 1141 436 1163 550",
];

const SPARKS: [number, number][] = [
  [407, 478],
  [453, 375],
  [530, 348],
  [505, 437],
  [568, 296],
  [973, 308],
  [1022, 369],
  [1080, 357],
  [1077, 444],
  [1142, 470],
];

export function HeroArcs() {
  return (
    <svg
      className="hero-arcs"
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {ARCS.map((d, index) => (
        <g key={d} className={index === 1 ? "hero-arc-right" : "hero-arc-left"}>
          <path d={d} pathLength={100} className="hero-arc-glow" />
          <path d={d} pathLength={100} className="hero-arc-line" />
          <path d={d} pathLength={100} className="hero-arc-core" />
        </g>
      ))}
      {SPARKS.map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={index % 3 === 0 ? 1.7 : 1}
          style={{ animationDelay: `-${index * 1.63}s` }}
        />
      ))}
    </svg>
  );
}
