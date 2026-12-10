"use client";
import { useEffect, useRef, useState } from "react";

// Counts the number inside a stat ("07+", "75%", "~400", "69K") up from zero the first
// time it scrolls into view, keeping prefix/suffix and zero-padding. Server render and
// reduced-motion users get the final value straight away.
export default function CountUp({ value, duration = 1400 }) {
  const m = String(value).match(/^(\D*)(\d+)(.*)$/);
  const [text, setText] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, digits, post] = m;
    const target = parseInt(digits, 10);
    const pad = digits.length;
    const fmt = (n) => `${pre}${String(n).padStart(pad, "0")}${post}`;
    const el = ref.current;
    let raf = 0;
    setText(fmt(0));

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setText(fmt(Math.round(target * eased)));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
