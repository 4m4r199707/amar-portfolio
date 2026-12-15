// Regenerates app/data/landMask.js (one bit per Fibonacci-sphere point: land or sea).
// Not part of the build. Run from an empty scratch folder:
//   npm i world-atlas@2 topojson-client@3 d3-geo@3
//   node <path>/gen-land-mask.mjs 16000 > mask.b64
// then paste mask.b64 into LAND_MASK. N must match LAND_POINTS and DotGlobe.jsx
// rebuilds the sphere with exactly this formula — change both together.
import { readFileSync } from "node:fs";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";
const topo = JSON.parse(readFileSync("node_modules/world-atlas/land-110m.json", "utf8"));
const land = feature(topo, topo.objects.land);
const N = Number(process.argv[2] || 16000);
const GA = Math.PI * (3 - Math.sqrt(5));
const bits = new Uint8Array(Math.ceil(N / 8));
let count = 0;
for (let i = 0; i < N; i++) {
  const y = 1 - ((i + 0.5) * 2) / N;
  const th = GA * i;
  const lat = Math.asin(y) * 180 / Math.PI;
  const lon = ((th * 180 / Math.PI) % 360 + 540) % 360 - 180;
  if (geoContains(land, [lon, lat])) { bits[i >> 3] |= 1 << (i & 7); count++; }
}
console.error("N", N, "land", count);
process.stdout.write(Buffer.from(bits).toString("base64"));
