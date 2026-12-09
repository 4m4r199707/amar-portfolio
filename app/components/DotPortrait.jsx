"use client";
import { useEffect, useRef, useState } from "react";

// Renders a photo as a dot-matrix halftone (white dots on black, red where the
// photo is red), booting up dot by dot. Hovering reveals the real photo.
export default function DotPortrait({ src, alt }) {
  const canvasRef = useRef(null);
  const [real, setReal] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let dots = [];
    let start = 0;

    const img = new window.Image();
    img.src = src;

    const build = () => {
      const size = canvas.clientWidth;
      if (!size || !img.complete) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = size < 360 ? 46 : 64;
      const step = size / cols;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = cols;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(img, 0, 0, cols, cols);
      const data = octx.getImageData(0, 0, cols, cols).data;

      // Auto-levels: stretch the 4th–97th percentile range so mid-tones (face,
      // white sweater) read clearly as dots.
      const lums = [];
      for (let i = 0; i < data.length; i += 4) {
        lums.push((0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255);
      }
      const sorted = [...lums].sort((a, b) => a - b);
      const lo = sorted[Math.floor(sorted.length * 0.04)];
      const hi = sorted[Math.floor(sorted.length * 0.97)];

      dots = [];
      for (let y = 0; y < cols; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          let lum = (lums[y * cols + x] - lo) / (hi - lo || 1);
          lum = Math.pow(Math.min(1, Math.max(0, lum)), 0.8);
          const red = r > 150 && r > g * 1.7 && r > b * 1.8;
          const radius = (step / 2) * (red ? 0.9 : Math.max(0.14, lum));
          dots.push({
            x: x * step + step / 2,
            y: y * step + step / 2,
            r: radius,
            red,
            a: red ? 1 : 0.25 + lum * 0.75,
            delay: (y / cols) * 700 + Math.random() * 500,
          });
        }
      }
      start = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const draw = (now) => {
      const t = reduce ? Infinity : now - start;
      const size = canvas.clientWidth;
      ctx.clearRect(0, 0, size, size);
      let pending = false;
      for (const d of dots) {
        const p = Math.min(1, Math.max(0, (t - d.delay) / 260));
        if (p < 1) pending = true;
        if (p <= 0) continue;
        ctx.globalAlpha = d.a * p;
        ctx.fillStyle = d.red ? "#ff2a1f" : "#f2f2f2";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * (0.4 + 0.6 * p), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (pending) raf = requestAnimationFrame(draw);
    };

    img.onload = build;
    if (img.complete) build();
    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [src]);

  return (
    <button
      type="button"
      className={`portrait ${real ? "is-real" : ""}`}
      onClick={() => setReal((r) => !r)}
      aria-pressed={real}
      aria-label="Toggle between dot-matrix and real photo"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="portrait-photo" />
      <canvas ref={canvasRef} className="portrait-dots" aria-hidden="true" />
    </button>
  );
}
