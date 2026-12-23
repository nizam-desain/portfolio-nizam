"use client";

import { useEffect, useState } from "react";

/** Full / Reduced motion. Stored in localStorage "nz-motion"; the default follows the
 *  operating-system setting. The html.rm class is set before paint by the inline script in the layout. */
export function MotionToggle() {
  const [full, setFull] = useState(true);
  useEffect(() => {
    setFull(!document.documentElement.classList.contains("rm"));
    const pref=matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>{
      if(new URLSearchParams(location.search).get("motion")==="full")return;
      try { if(localStorage.getItem("nz-motion"))return; } catch {}
      document.documentElement.classList.toggle("rm",pref.matches);
      setFull(!pref.matches);
      window.dispatchEvent(new CustomEvent("nz-motion"));
    };
    pref.addEventListener("change",update);
    return ()=>pref.removeEventListener("change",update);
  }, []);
  const toggle = () => {
    const next = !full;
    const url=new URL(location.href);
    if(url.searchParams.has("motion")){
      url.searchParams.delete("motion");
      history.replaceState(history.state,"",url);
    }
    setFull(next);
    document.documentElement.classList.toggle("rm", !next);
    try {
      localStorage.setItem("nz-motion", next ? "full" : "reduced");
    } catch {}
    window.dispatchEvent(new CustomEvent("nz-motion", { detail: next ? "full" : "reduced" }));
  };
  return (
    <button type="button" className="mo-b" aria-pressed={full} onClick={toggle} title={full ? "Reduce motion" : "Enable full motion"} aria-label="Full motion">
      <i aria-hidden="true" />
      <span>Motion {full ? "on" : "off"}</span>
    </button>
  );
}
