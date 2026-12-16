/* eslint-disable @next/next/no-img-element -- pre-optimised WebP renders with explicit sizes; next/image would re-encode them */
import { renderSize } from "@/data/renders";

const base = "/miniature-renders/";

/** An original pre-rendered miniature (three.js, offline) with day and night lighting.
 *  The night render has no src until night mode is first used (the runtime adds it), so day visitors never download it. */
export function Render({ name, alt = "", className = "", eager = false, sizes, small }: { name: string; alt?: string; className?: string; eager?: boolean; sizes?: string; small?: number }) {
  const [w, h] = renderSize[`${name}-day`] ?? [560, 400];
  const srcset = (mode: "day" | "night") => (small ? `${base}${name}-${mode}-${small}.webp ${small}w, ${base}${name}-${mode}.webp ${w}w` : undefined);
  return (
    <span className={`r3 ${className}`}>
      <img className="r3-d" src={`${base}${name}-day.webp`} srcSet={srcset("day")} sizes={small ? sizes : undefined} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" />
      <img className="r3-n" data-src={`${base}${name}-night.webp`} data-srcset={srcset("night")} sizes={small ? sizes : undefined} alt="" aria-hidden="true" width={w} height={h} loading="lazy" decoding="async" />
    </span>
  );
}
