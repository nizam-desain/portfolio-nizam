"use client";

import Image from "next/image";
import { useId, useState } from "react";

/**
 * Before / after comparison. A native range input drives the split, so it
 * works with keyboard (arrow keys), touch and screen readers.
 */
export function Compare({ before, after, beforeLabel, afterLabel }: { before: string; after: string; beforeLabel: string; afterLabel: string }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure className="media">
      <div className="frame relative aspect-[10/7] w-full select-none overflow-hidden">
        <Image src={after} alt={`After: ${afterLabel}`} fill sizes="(min-width: 1240px) 900px, 92vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={`Before: ${beforeLabel}`} fill sizes="(min-width: 1240px) 900px, 92vw" className="object-cover" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <span className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" />
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#15181D] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)]">⟷</span>
        </div>
        <span className="absolute left-3 top-3 bg-[#15181D] px-2.5 py-1 text-meta text-white">Before · {beforeLabel}</span>
        <span className="absolute bottom-3 right-3 bg-white px-2.5 py-1 text-meta text-[#15181D]">After · {afterLabel}</span>
        <label className="sr-only" htmlFor={id}>
          Compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="ba-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          aria-valuetext={`${pos}% before`}
        />
      </div>
      <figcaption>
        <span>Conceptual reconstruction · drag or use the arrow keys to compare</span>
      </figcaption>
    </figure>
  );
}
