"use client";
import { useEffect, useRef, useState } from "react";
import { LAND_MASK, LAND_POINTS } from "../data/landMask";

// A 3D dot-matrix Earth in the site's palette: land as off-white dots, the
// back of the planet fading out, a red beacon on Bengaluru, and the dots under
// the cursor lighting up red (the same "glyph light" idea as the cards).
// Drag to spin; it drifts slowly on its own.
//
// three.js is only downloaded when the globe is about to scroll into view, and
// the render loop pauses while it's off screen or the tab is hidden.

const HOME = { lat: 12.97, lon: 77.59 }; // Bengaluru
const RED = 0xff2a1f;
const INK = 0xf2f2f2;

// Same Fibonacci sphere as scripts/gen-land-mask.mjs — must stay identical.
function landLatLons() {
  const bytes = Uint8Array.from(atob(LAND_MASK), (c) => c.charCodeAt(0));
  const ga = Math.PI * (3 - Math.sqrt(5));
  const out = [];
  for (let i = 0; i < LAND_POINTS; i++) {
    if (!(bytes[i >> 3] & (1 << (i & 7)))) continue;
    const y = 1 - ((i + 0.5) * 2) / LAND_POINTS;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = ((((ga * i * 180) / Math.PI) % 360) + 540) % 360 - 180;
    out.push(lat, lon);
  }
  return out;
}

// lon 0 faces the camera (+z), north is +y.
function toXYZ(lat, lon, r = 1) {
  const a = (lat * Math.PI) / 180;
  const b = (lon * Math.PI) / 180;
  return [r * Math.cos(a) * Math.sin(b), r * Math.sin(a), r * Math.cos(a) * Math.cos(b)];
}

const VERT = /* glsl */ `
  uniform float uSize;
  uniform vec3 uHover;
  uniform float uHoverOn;
  varying float vFace;
  varying float vGlow;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFace = normalize(normalMatrix * position).z;
    vGlow = (1.0 - smoothstep(0.0, 0.32, distance(position, uHover))) * uHoverOn;
    gl_PointSize = uSize * (1.0 + vGlow * 0.9) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uRed;
  varying float vFace;
  varying float vGlow;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    if (dot(p, p) > 0.25) discard;
    float a = mix(0.18, 1.0, smoothstep(-0.1, 0.55, vFace));
    gl_FragColor = vec4(mix(uInk, uRed, vGlow), a);
  }
`;

export default function DotGlobe() {
  const host = useRef(null);
  const label = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cleanup = () => {};
    let cancelled = false;

    const start = async () => {
      let THREE;
      try {
        THREE = await import("three");
      } catch {
        if (!cancelled) setFailed(true);
        return;
      }
      if (cancelled) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        setFailed(true);
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
      camera.position.set(0, 0, 4.2);

      const globe = new THREE.Group();
      scene.add(globe);

      // Dark core: hides the far side's dots and reads as the planet's body.
      globe.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.985, 48, 48),
          new THREE.MeshBasicMaterial({ color: 0x060606 })
        )
      );

      const ll = landLatLons();
      const pos = new Float32Array((ll.length / 2) * 3);
      for (let i = 0; i < ll.length; i += 2) pos.set(toXYZ(ll[i], ll[i + 1]), (i / 2) * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const uniforms = {
        uSize: { value: 0 },
        uHover: { value: new THREE.Vector3(9, 9, 9) },
        uHoverOn: { value: 0 },
        uInk: { value: new THREE.Color(INK) },
        uRed: { value: new THREE.Color(RED) },
      };
      const dots = new THREE.Points(
        geo,
        new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false })
      );
      globe.add(dots);

      // Faint equator and tropic rings, dotted like the rest of the site.
      const ringMat = new THREE.PointsMaterial({ color: 0x3a3a3a, size: 0.012 });
      for (const lat of [0, 23.4, -23.4]) {
        const ring = [];
        for (let lon = -180; lon < 180; lon += 3) ring.push(...toXYZ(lat, lon, 1.004));
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(ring, 3));
        globe.add(new THREE.Points(g, ringMat));
      }

      // Bengaluru: a red dot standing slightly proud of the surface, plus a
      // pulsing ring lying flat on the globe.
      const home = new THREE.Vector3(...toXYZ(HOME.lat, HOME.lon, 1.012));
      const beacon = new THREE.Mesh(new THREE.CircleGeometry(0.026, 24), new THREE.MeshBasicMaterial({ color: RED }));
      beacon.position.copy(home);
      beacon.lookAt(home.clone().multiplyScalar(2));
      globe.add(beacon);
      const pulseMat = new THREE.MeshBasicMaterial({ color: RED, transparent: true, side: THREE.DoubleSide });
      const pulse = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.038, 40), pulseMat);
      pulse.position.copy(home);
      pulse.lookAt(home.clone().multiplyScalar(2));
      globe.add(pulse);

      // Start with India facing the viewer.
      const base = { x: (HOME.lat * Math.PI) / 180 * 0.8, y: (-HOME.lon * Math.PI) / 180 };
      let spin = base.y;
      let tiltX = base.x;
      let vel = 0;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let lean = { x: 0, y: 0 };
      let needsFrame = true;

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // Dot size in px at distance 1, scaled with the canvas so the matrix
        // looks the same at every size.
        uniforms.uSize.value = (w * dpr) / 58;
        needsFrame = true;
      };

      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const hitSphere = new THREE.Sphere(new THREE.Vector3(), 1);
      const hit = new THREE.Vector3();
      const hover = (e) => {
        const r = el.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        lean = { x: ndc.y * 0.08, y: ndc.x * 0.12 };
        ray.setFromCamera(ndc, camera);
        if (ray.ray.intersectSphere(hitSphere, hit)) {
          uniforms.uHover.value.copy(globe.worldToLocal(hit.clone()));
          uniforms.uHoverOn.value = 1;
        } else uniforms.uHoverOn.value = 0;
        needsFrame = true;
      };

      const onDown = (e) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        vel = 0;
        el.setPointerCapture?.(e.pointerId);
        el.classList.add("is-dragging");
      };
      const onMove = (e) => {
        if (e.pointerType === "mouse") hover(e);
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        const k = 4 / el.clientWidth;
        spin += dx * k;
        tiltX = Math.max(-1, Math.min(1, tiltX + dy * k));
        vel = dx * k;
        needsFrame = true;
      };
      const onUp = () => {
        dragging = false;
        el.classList.remove("is-dragging");
      };
      const onLeave = () => {
        uniforms.uHoverOn.value = 0;
        lean = { x: 0, y: 0 };
        needsFrame = true;
      };
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", onUp);
      el.addEventListener("pointerleave", onLeave);

      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const projected = new THREE.Vector3();
      const normal = new THREE.Vector3();
      let raf = 0;
      let visible = true;
      let last = performance.now();
      const frame = (now) => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!visible) return;
        if (!dragging) {
          vel *= 0.94;
          spin += vel + (reduce ? 0 : dt * 0.06);
          if (!reduce) needsFrame = true;
        }
        if (!reduce) {
          const t = (now / 1600) % 1;
          pulse.scale.setScalar(1 + t * 2.6);
          pulseMat.opacity = 1 - t;
        } else pulseMat.opacity = 0.6;
        if (!needsFrame && !dragging && Math.abs(vel) < 1e-5) return;
        needsFrame = false;
        globe.rotation.set(tiltX + lean.x, spin + lean.y, 0, "XYZ");
        renderer.render(scene, camera);

        // Keep the HTML label next to the beacon; hide it on the far side.
        if (label.current) {
          globe.updateMatrixWorld();
          projected.copy(home).applyMatrix4(globe.matrixWorld);
          normal.copy(projected).normalize();
          const front = normal.z > 0.15;
          projected.project(camera);
          const x = ((projected.x + 1) / 2) * el.clientWidth;
          const y = ((1 - projected.y) / 2) * el.clientHeight;
          label.current.style.transform = `translate(${x + 14}px, ${y - 10}px)`;
          label.current.style.opacity = front ? "1" : "0";
        }
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && !document.hidden;
        if (visible) needsFrame = true;
      });
      io.observe(el);
      const onVis = () => {
        visible = !document.hidden;
        needsFrame = true;
      };
      document.addEventListener("visibilitychange", onVis);

      resize();
      raf = requestAnimationFrame(frame);
      el.classList.add("is-ready");

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        el.removeEventListener("pointerleave", onLeave);
        scene.traverse((o) => {
          o.geometry?.dispose();
          o.material?.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Only fetch three.js when the globe is close to the viewport.
    const lazy = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        lazy.disconnect();
        start();
      },
      { rootMargin: "400px" }
    );
    lazy.observe(el);

    return () => {
      cancelled = true;
      lazy.disconnect();
      cleanup();
    };
  }, []);

  if (failed) return null;

  return (
    <div className="globe" ref={host} role="img" aria-label="Dot-matrix globe with Bengaluru marked in red. Drag to spin.">
      <span className="globe-label" ref={label} aria-hidden="true">
        <span className="dot-live" /> BENGALURU
      </span>
      <span className="globe-hint" aria-hidden="true">
        DRAG ▸ SPIN
      </span>
    </div>
  );
}
