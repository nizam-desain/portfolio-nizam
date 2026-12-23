"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile, sections } from "@/data/content";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { ZMark } from "@/components/site/z-mark";
import { MotionPreference } from "@/components/site/motion-toggle";

const navItems = sections.filter((s) => s.nav);
const spyIds = sections.map((s) => s.id);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const hdr = useRef<HTMLElement>(null);

  // Reading progress with the original car riding along the header edge.
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      hdr.current?.style.setProperty("--sp", p.toFixed(4));
      if (window.scrollY > 8) hdr.current?.classList.add("prog-on");
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Active section on the homepage: the section crossing a line 30% down
  // the visible area below the sticky header. None while above the first section.
  useEffect(() => {
    if (pathname !== "/") {
      setActive(null);
      return;
    }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const header = document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 0;
      const line = header + (window.innerHeight - header) * 0.3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let cur: string | null = null;
      for (const id of spyIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      if (atBottom && window.scrollY > 0) cur = "contact";
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) requestAnimationFrame(() => menuBtn.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const onWork = pathname.startsWith("/work");
  const current = (id: string) => (pathname === "/" ? active === id : id === "work" && onWork);

  return (
    <header className="hdr" ref={hdr}>
      <div className="wrap in">
        <Link href="/" className="wm" aria-label={`${profile.name}, home`}>
          <ZMark size={32} />
          <span>{profile.name}</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {navItems.map((s) => (
            <Link key={s.id} href={`/#${s.id}`} aria-current={current(s.id) ? (pathname === "/" ? "true" : "page") : undefined}>
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="hdr-r">
          <MotionPreference />
          <ThemeToggle />
          <a className="btn btn-s" href={profile.resumeUrl}>
            Résumé
          </a>
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div className="prog" aria-hidden="true">
        <span className="prog-bar" />
        <span className="prog-car" />
      </div>
      {open ? (
        <nav id="mobile-nav" className="mnav" aria-label="Primary (mobile)">
          <ul className="wrap">
            {navItems.map((s) => (
              <li key={s.id}>
                <Link href={`/#${s.id}`} onClick={() => close(false)} aria-current={current(s.id) ? "true" : undefined}>
                  {s.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={profile.resumeUrl} onClick={() => close(false)}>
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
