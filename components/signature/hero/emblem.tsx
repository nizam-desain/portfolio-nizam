"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { ZMark } from "../../site/z-mark";

export function Emblem() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [side,setSide]=useState<"front"|"back"|null>(null);
  const [intro, setIntro] = useState(0);
  useEffect(() => {
    let closed = false, dispose: (() => void) | undefined;
    // Reloading the home page should replay the opening, including a restored scroll position.
    const navigation=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const home=!location.hash || location.hash==="#top";
    const refresh=navigation?.type==="reload";
    if(!document.documentElement.classList.contains("rm") && (refresh || (home && scrollY<20))){
      setIntro(1);
    }
    const finish=(event:Event)=>{
      const enabled=(event as CustomEvent).detail==="full";
      setIntro(enabled && scrollY<window.innerHeight*.5 ? Date.now() : 0);
    };
    window.addEventListener("nz-motion",finish);
    import("./sculpture").then(({ mount }) => {
      if (!closed && canvas.current) dispose = mount(canvas.current, setReady, setSide);
    }).catch(() => setReady(false));
    return () => { closed = true; window.removeEventListener("nz-motion",finish); dispose?.(); };
  }, []);
  return <>
    {intro>0 && createPortal(<div key={intro} className="nz-intro" aria-hidden="true" onAnimationEnd={e => {
      if (e.target === e.currentTarget) setIntro(0);
    }}><div><ZMark size={220}/></div></div>, document.body)}
    <div className="h41-stage nz-stage">
      {!ready && <div className="nz-still"><ZMark size={220}/></div>}
      <canvas ref={canvas} tabIndex={ready ? 0 : -1} role="img" aria-label="NZ sculpture. Drag or use arrow keys to rotate. Home resets the view." />
      <div className="nz-spin-controls">
        {ready && <span>↔ Drag to rotate</span>}
        {ready && side && <button type="button" onClick={()=>canvas.current?.dispatchEvent(new Event("nz-flip"))}>
          {side==="front"?"Show portrait":"Show NZ"} ↻
        </button>}
        <button type="button" className="nz-replay" onClick={()=>setIntro(Date.now())}>Replay intro</button>
      </div>
    </div>
  </>;
}
