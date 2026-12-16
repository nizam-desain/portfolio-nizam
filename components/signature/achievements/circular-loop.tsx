/** Conceptual waste-to-biochar loop for TERRA-REVIVE. Labels only; no figures from the proposal. */
export function CircularLoop() {
  const nodes: [string, number, number][] = [
    ["Empty fruit bunches", 160, 34],
    ["Mill-integrated processing", 286, 160],
    ["Biochar", 160, 286],
    ["Healthier soil, less chemical fertilizer", 34, 160],
  ];
  return (
    <figure className="loop" data-amb>
      <svg viewBox="0 0 320 320" role="img" aria-label="Conceptual loop: empty fruit bunches from the mill are processed into biochar, which returns to the soil and reduces reliance on chemical fertilizers">
        <circle className="loop-ring" cx="160" cy="160" r="126" />
        <circle className="loop-run" cx="160" cy="160" r="126" pathLength="100" />
        <circle className="loop-dot" r="6" />
        {nodes.map(([t, x, y], i) => (
          <g key={t} className={`loop-n n${i}`}>
            <circle cx={x} cy={y} r="15" />
            <text x={x} y={y + 4} textAnchor="middle">{i + 1}</text>
          </g>
        ))}
      </svg>
      <ol className="loop-l">{nodes.map(([t]) => <li key={t}>{t}</li>)}</ol>
      <figcaption>Conceptual illustration</figcaption>
    </figure>
  );
}
