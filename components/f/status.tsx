import { statusLabel, type StatusKind } from "@/data/editorial";

export function Shape({ k }: { k: StatusKind }) {
  return <span aria-hidden="true" className={`shp shp-${k}`} />;
}

/** Status marker: shape + text, so it never relies on colour alone. */
export function Status({ k, text }: { k: StatusKind; text?: string }) {
  return (
    <span className="st">
      <Shape k={k} />
      {text ?? statusLabel[k]}
    </span>
  );
}

export function Legend({ kinds = ["conf", "val", "dev", "prop", "out"] as StatusKind[] }: { kinds?: StatusKind[] }) {
  return (
    <ul className="legend" aria-label="Status legend">
      {kinds.map((k) => (
        <li key={k}>
          <Status k={k} />
        </li>
      ))}
    </ul>
  );
}

export function MyPart({ label = "My part" }: { label?: string }) {
  return <span className="mp">{label}</span>;
}
