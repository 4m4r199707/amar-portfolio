"use client";
import { useEffect, useRef, useState } from "react";

// "Decodes" a short label from random glyphs into its real text when it first scrolls
// into view — letters lock in left to right. Real text is rendered on the server, kept
// for screen readers, and shown as-is under prefers-reduced-motion.
// ASCII only, so the mono label font has every glyph (no fallback-font jitter).
const GLYPHS = "#%&*+=<>/?!01XZ";

export default function Scramble({ text, duration = 900 }) {
  const [shown, setShown] = useState(text);
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    let raf = 0;
    const rand = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    const scrambled = () => text.replace(/\S/g, rand);
    setShown(scrambled());

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        let last = 0;
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          if (now - last > 40 || t === 1) {
            last = now;
            const locked = Math.floor(t * text.length);
            setShown(
              text
                .split("")
                .map((c, i) => (i < locked || c === " " ? c : rand()))
                .join("")
            );
          }
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.8 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, duration]);

  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
