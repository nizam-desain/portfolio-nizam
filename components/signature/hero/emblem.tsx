"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { ZMark } from "../../site/z-mark";

export function Emblem() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [side,setSide]=useState<"front"|"back"|null>(null);
  const [intro, setIntro] = useState(false);
  useEffect(() => {
    let closed = false, dispose: (() => void) | undefined;
    const reduced = document.documentElement.classList.contains("rm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && !location.hash && scrollY < 20) {
      try {
        if (!sessionStorage.getItem("nz-intro")) {
          sessionStorage.setItem("nz-intro","1");
          setIntro(true);
        }
      } catch {}
    }
    import("./sculpture").then(({ mount }) => {
      if (!closed && canvas.current) dispose = mount(canvas.current, setReady, setSide);
    }).catch(() => setReady(false));
    return () => { closed = true; dispose?.(); };
  }, []);
  return <>
    {intro && createPortal(<div className="nz-intro" aria-hidden="true" onAnimationEnd={e => {
      if (e.target === e.currentTarget) setIntro(false);
    }}><div><ZMark size={220}/></div></div>, document.body)}
    <div className="h41-stage nz-stage">
      {!ready && <div className="nz-still"><ZMark size={220}/></div>}
      <canvas ref={canvas} tabIndex={ready ? 0 : -1} role="img" aria-label="NZ sculpture. Drag or use arrow keys to rotate. Home resets the view." />
      {ready && <div className="nz-spin-controls">
        <span>↔ Drag to rotate</span>
        {side && <button type="button" onClick={()=>canvas.current?.dispatchEvent(new Event("nz-flip"))}>
          {side==="front"?"Show portrait":"Show NZ"} ↻
        </button>}
      </div>}
    </div>
  </>;
}
