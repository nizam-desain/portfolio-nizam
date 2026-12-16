import type { ChainStep } from "@/data/editorial";

export function Chain({ steps }: { steps: ChainStep[] }) {
  return (
    <ol className="chain" aria-label="Evidence trail">
      {steps.map((s) => (
        <li key={s.k} className={s.k === "Finding" ? "key" : undefined}>
          <span>{s.k}</span>
          <div>{s.t}</div>
        </li>
      ))}
    </ol>
  );
}
