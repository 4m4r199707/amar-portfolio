"use client";
import { useEffect, useRef } from "react";

// Page-wide effects, mounted once:
//  1. A thin red scroll-progress bar fixed to the top of the viewport.
//  2. Cursor "glyph light": for any card matching SPOT, sets --mx/--my to the pointer
//     position so CSS can light up the card's dot matrix around the cursor.
// One passive listener each; no work at all on touch-only devices for the spotlight.
const SPOT = ".project, .widget, .stack-col, .off-card, .logo-strip, .ride-card, .la-card";

export default function Effects() {
  const bar = useRef(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e) => {
      const card = e.target.closest?.(SPOT);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (fine) document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
