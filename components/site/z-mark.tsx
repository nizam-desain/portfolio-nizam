import { letters } from "../signature/hero/mark";

export function ZMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-1.2 -1.2 2.4 2.4" fill="currentColor" aria-hidden="true">
      {letters.map((letter,i) => <polygon key={i} points={letter.map(([x,y]) => x+","+(-y)).join(" ")} />)}
    </svg>
  );
}
