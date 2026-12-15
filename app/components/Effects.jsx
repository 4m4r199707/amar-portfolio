"use client";
import { useEffect, useRef } from "react";

// Page-wide effects, mounted once:
//  1. A thin red scroll-progress bar fixed to the top of the viewport.
//  2. Cursor "glyph light": for any card matching SPOT, sets --mx/--my to the pointer
//     position so CSS can light up the card's dot matrix around the cursor.
//  3. 3D tilt: cards in TILT (and the hero portrait frame) lean a few degrees toward the
//     cursor via --rx/--ry (the transform itself is in globals.css), and settle back
//     when the cursor leaves. Skipped for reduced motion.
// One passive listener each; no work at all on touch-only devices for the spotlight.
const SPOT = ".project, .widget, .stack-col, .off-card, .logo-strip, .ride-card, .la-card";
const TILT = ".project, .la-card, .glyph-frame";
const MAX_TILT = 5; // degrees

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
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilted = null;
    const settle = () => {
      if (!tilted) return;
      tilted.style.setProperty("--rx", "0deg");
      tilted.style.setProperty("--ry", "0deg");
      tilted = null;
    };
    const onMove = (e) => {
      const card = e.target.closest?.(SPOT);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (still) return;
      const t = e.target.closest?.(TILT);
      if (t !== tilted) settle();
      if (!t) return;
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      // Wide cards tilt less so their far edge doesn't swing too much.
      const k = Math.min(1, 520 / r.width) * MAX_TILT * 2;
      t.style.setProperty("--rx", `${(-py * k).toFixed(2)}deg`);
      t.style.setProperty("--ry", `${(px * k).toFixed(2)}deg`);
      tilted = t;
    };
    const onLeave = (e) => {
      if (!e.relatedTarget) settle();
    };
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onLeave, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
