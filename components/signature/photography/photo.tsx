/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { photos, type PhotoId } from "@/data/signature";

/** Server-side check: a personal photo is shown only when it is approved for publication
 *  AND its file is present in public/approved-assets/photos. Otherwise the original illustration
 *  (fallback) is rendered, so nothing changes in the layout when a photo is activated later. */
export function isPhotoAvailable(id: PhotoId) {
  const p = photos[id];
  return p.approved && fs.existsSync(path.join(process.cwd(), "public", "approved-assets", "photos", p.file));
}

export function ApprovedPhoto({ id, sizes, className = "", fallback, priority = false }: { id: PhotoId; sizes: string; className?: string; fallback: ReactNode; priority?: boolean }) {
  if (!isPhotoAvailable(id)) return <>{fallback}</>;
  const p = photos[id];
  return <img className={className} src={`/approved-assets/photos/${p.file}`} alt={p.alt} width={p.width} height={p.height} sizes={sizes} loading={priority ? "eager" : "lazy"} decoding="async" />;
}
