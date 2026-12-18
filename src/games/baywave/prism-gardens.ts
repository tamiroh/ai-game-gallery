import { forecourt } from "./coast-hotel";
import { prismArt } from "./prism-art";
import { stream } from "./back-lanes";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { walkway } from "./landscape";
import { crossing, halfWidth, passageAxis, prismSites, type PrismSite } from "./prism-plan";
import type { Scenery } from "./scenery";

const { PI } = Math;
const white = 0xffe4b3;
const corner = 58.732;
function walk(g: Grounds, q: PrismSite) {
  const { x, z, dx, dz, index, ink, light, trim } = q;
  const u = x + dx * passageAxis,
    v = z + dz * passageAxis;
  const outside = crossing.x + dx * corner,
    back = crossing.z + dz * corner;
  const pave = (a: number, b: number, p: number, r: number, w: number, h: number) => {
    const len = Math.hypot(p - a, r - b);
    g.draw((k) =>
      k.local((a + p) / 2, 0, (b + r) / 2, Math.atan2(p - a, r - b), () => {
        k.flat(0, h, 0, w, len, index % 2 === 1 ? 0xe1bda5 : 0xc1cccd, Fx.stone);
        for (const sign of [-1, 1]) {
          k.flat((w * 0.5 - 0.134) * sign, h + 0.002, 0, 0.268, len, ink, Fx.marble);
          k.flat((w * 0.5 - 0.337) * sign, h + 0.003, 0, 0.112, len, white, Fx.tile);
          const n = Math.round(len / 2.47);
          for (let j = 0; j < n; j++) {
            k.flat(
              (w * 0.5 - 0.137) * sign,
              h + 0.004,
              len * ((j + 0.5) / n - 0.5),
              0.168,
              0.316,
              j % 3 ? trim : light,
              j % 3 ? Fx.bronze : Fx.lamp,
            );
          }
        }
      }),
    );
    g.s.city.promenade(a, b, p, r, w * 0.799, 1.38);
  };
  pave(outside, crossing.z + dz * 8.763, outside, back, 4.302, 0.042);
  pave(crossing.x + dx * 8.46, back, crossing.x + dx * 66.879, back, 4.883, 0.05);
  pave(x + halfWidth * dx, v, crossing.x + dx * 66.879, v, 5.312, 0.061);
  pave(u, z + halfWidth * dz, u, dz > 0 ? -490.383 : back, 5.312, 0.059);
  if (dz < 0) {
    const pass = dx > 0 ? -119.399 : -196.918;
    walkway(
      g.s,
      [
        [u, back],
        [u, -647.057],
        [pass + 0.641, -655.013],
        [pass + 0.173, -658.231],
        [pass, -663.117],
        [pass, -668],
        [pass, -677.715],
      ],
      2.277,
      Fx.cobble,
      0xb78564,
      0.039,
    );
  }
  for (const [a, b] of [
    [outside, back],
    [u, back],
    [outside, v],
  ]) {
    g.draw((k) => {
      k.post(a, 0.009, b, 2.663, 0.067, ink, Fx.marble, 32);
      k.post(a, 0.064, b, 2.401, 0.017, trim, Fx.marble, 32);
      k.post(a, 0.066, b, 2.197, 0.02, 0xf5e3c9, Fx.stone, 32);
      k.local(a, 0, b, PI / 4, () => {
        k.flat(0, 0.091, 0, 2.63, 2.63, ink, Fx.marble);
        k.flat(0, 0.094, 0, 2.198, 2.198, trim, Fx.marble);
        k.flat(0, 0.097, 0, 1.727, 1.727, ink, Fx.marble);
      });
      for (let i = 0; i < 4; i++)
        k.local(a, 0, b, (i * PI) / 2, () => k.flat(0, 0.099, 0.462, 0.127, 0.721, light, Fx.lamp));
    });
  }
}
function shade(g: Grounds, x: number, z: number, h: number, id: number, col: number) {
  if (!g.tree(x, z, h, id)) return;
  g.draw((k) => {
    k.post(x, 0, z, 1.076, 0.157, col, Fx.stone, 12);
    k.post(x, 0.157, z, 0.897, 0.038, 0x5d4932, Fx.rubble, 12);
  });
  g.detail(x, z, 68, (k) => {
    for (let j = 0; j < 10; j++)
      k.local(0, 0, 0, (j * PI) / 5, () => {
        k.oval(0, 0.344, 0.655, 0.691, 0.523, 0.549, j % 2 ? 0x4b933d : 0x6da43f, Fx.leaf, 6, 4);
        k.oval(0.141, 0.537, 0.667, 0.166, 0.165, 0.176, j % 3 === 2 ? 0xff9c53 : 0xff6c83, Fx.paint, 6, 3);
      });
  });
  g.solid(x, z, 1.831, 1.831, 0.48);
}
function avenue(g: Grounds, q: PrismSite) {
  const { dx, dz, ink, light, trim, index } = q;
  const x = crossing.x + dx * 63.634;
  const a = (-dx * PI) / 2;
  const colors = [4, 5, 6, 2];
  const z0 = crossing.z + 21.174 * dz;
  const z1 = crossing.z + 49.542 * dz;
  for (const [i, z] of [z0, (z0 * 2 + z1) / 3, (z0 + z1 * 2) / 3, z1].entries()) {
    if (index === 3 && i === 0) continue;
    shade(g, x, z, 6.466 + 0.418 * Math.sin(z * 5), colors[index], trim);
  }
  if (index !== 3) {
    g.seat(x, z0 + dz * 4.329, a);
    g.sitter(x, z0 + dz * 4.329, a);
    g.post(x, z0 + dz * 6.567, ink, light);
  }
  g.planter(x, z1 - dz * 4.462, 1.271, 4.265, trim, true);
  g.post(x, z1 - dz * 7.477, ink, light);
  const mid = crossing.x + dx * 29.183;
  const edge = crossing.z + dz * 65.414;
  const face = dz > 0 ? PI : 0;
  for (const i of [0, 1]) {
    const u = i ? mid + dx * 26.577 : mid;
    shade(g, u, edge, 6.737, colors[index], trim);
    const p = u - 3.47 * dx;
    g.seat(p, edge, face);
    if (i !== index % 2) g.sitter(p, edge, face);
    g.post(p - 2.235 * dx, edge, ink, light, 4.677);
  }
  g.planter(mid - 12.637 * dx, edge, 6.972, 1.311, ink, true);
  if (index === 3) shade(g, mid + dx * 15.081, edge, 6.437, colors[index], trim);
  for (const sign of [-1, 1]) {
    const u = q.x + dx * sign * 13.564;
    g.detail(u, edge, 83, (k) =>
      stream(k, [0, 5.187, -dz * 12.216], [0, 5.762, 5.977 * dz], light, 0.836, index % 2 === 0),
    );
  }
}
function shops(g: Grounds) {
  for (const [x, z, w, id] of [
    [-207.525, -655.875, 17.61, 6],
    [-173.845, -656.047, 20.94, 10],
    [-130.871, -655.824, 19.48, 19],
    [-97.07, -655.891, 18.81, 5],
    [-205.865, -511.839, 20.91, 15],
    [-173.11, -512.457, 19.42, 2],
    [-130.854, -511.948, 19.442, 14],
    [-98.527, -511.823, 21.7, 0],
  ]) {
    const south = z > crossing.z;
    const style = prismSites[south ? (x < crossing.x ? 2 : 3) : x < crossing.x ? 1 : 0];
    g.shop(x, z + (south ? -0.14 : 0.14), w, id, south ? PI : 0, style.ink);
  }
}
export function prismGardens(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  for (const site of prismSites) {
    walk(g, site);
    avenue(g, site);
  }
  shops(g);
  prismArt(g);
  forecourt(g);
  g.finish(373);
}
