import { bridgeElevation, moonBridge, irisBridge, type PondBridge } from "./lantern-pond";
import { type Kit, Fx, type V } from "./kit";
import type { Grounds } from "./grounds";
import { cream } from "./scenery";

const red = 0xc52a21,
  teal = 0x105354,
  ink = 0x212242,
  gold = 0xf4a33b;
const { PI } = Math;
function finial(k: Kit, x: number, y: number, z: number, c: number, lamp: boolean) {
  k.box(x, y + 0.557, z, 0.179, 1.238, 0.184, c, Fx.lacquer);
  for (const h of [0.173, 0.941, 1.141]) k.box(x, y + h, z, 0.209, 0.055, 0.211, h < 1 ? ink : gold, Fx.lacquer);
  k.post(x, y + 1.146, z, 0.121, 0.106, ink, Fx.chrome, 10, 0.145);
  k.oval(x, y + 1.303, z, 0.211, 0.219, 0.206, gold, Fx.chrome, 9, 5);
  if (!lamp) {
    k.post(x, y + 1.347, z, 0.107, 0.212, gold, Fx.chrome, 8, 0.003);
    return;
  }
  k.box(x, y + 1.427, z, 0.483, 0.086, 0.485, c, Fx.lacquer);
  k.box(x, y + 1.749, z, 0.323, 0.573, 0.317, 0xffb661, Fx.ricePaper);
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) k.box(x + dx * 0.174, y + 1.769, z + dz * 0.174, 0.037, 0.636, 0.04, ink, Fx.woodgrain);
  k.box(x, y + 2.037, z, 0.481, 0.067, 0.479, c, Fx.lacquer);
  k.post(x, y + 2.067, z, 0.398, 0.208, ink, Fx.roof, 4, 0.041);
  k.oval(x, y + 2.315, z, 0.115, 0.146, 0.115, gold, Fx.chrome, 7, 4);
}
function arch(g: Grounds, bridge: PondBridge, side: number) {
  const { island, edge, width } = bridge;
  const moon = bridge === moonBridge;
  const heading = moon ? (side < 0 ? PI : 0) : side < 0 ? -PI / 2 : PI / 2;
  const c = moon ? red : teal;
  const bays = moon ? 6 : 8,
    count = 8 * bays;
  const at = (i: number) => island + ((edge - island) * i) / count;
  const point = (i: number, x: number, y: number): V => [x, bridgeElevation(bridge, at(i)) + y, at(i)];
  g.draw((k) =>
    k.local(0, 0, 0, heading, () => {
      for (let i = 0; i < count; i++) {
        const deck = (u: number, v: number, h: number, col: number, fx: Fx) => {
          k.quad(point(i + 1, u, h), point(i + 1, v, h), point(i, v, h), point(i, u, h), col, fx);
        };
        const b = width + 0.097;
        deck(-b, b, 0.027, i % 5 === 1 ? 0xcd8751 : 0xc3804f, Fx.deck);
        if (i % 2 === 0) k.rod(point(i, -b, 0.029), point(i, b, 0.029), 0.006, 0x7c5142, Fx.woodgrain, 4);
        for (const f of [-1, 1]) {
          const u = width * f;
          deck(u - 0.166, u + 0.166, 0.052, ink, Fx.lacquer);
          const x = u - f * 0.247;
          deck(x - 0.046, x + 0.046, 0.051, gold, Fx.chrome);
          if (i % 8 === 0) finial(k, ...point(i, u, 0.027), c, i % 24 === 0 && i !== 0);
          for (const y of [0.17, 0.491, 0.996])
            k.rod(
              point(i, u, y),
              point(i + 1, u, y),
              y < 0.9 ? 0.053 : 0.083,
              c,
              Fx.lacquer,
              7,
              y < 0.9 ? 0.053 : 0.083,
              false,
            );
          if (i % 2 === 1) k.rod(point(i, u, 0.166), point(i, u, 1.016), 0.032, c, Fx.lacquer, 6);
          const a = i + (f < 0 ? 1 : 0),
            q = i + (f > 0 ? 1 : 0);
          k.quad(
            point(a, f * b, -0.311),
            point(a, f * b, 0.03),
            point(q, f * b, 0.03),
            point(q, f * b, -0.311),
            c,
            Fx.lacquer,
          );
          k.rod(point(i, f * b, -0.236), point(i + 1, f * b, -0.236), 0.037, gold, Fx.chrome, 6, 0.037, false);
          if (i % 8 === 0) {
            const [x, y, z] = point(i, u, 0.026);
            k.box(x, y - 0.162, z, 0.531, 0.378, 0.292, c, Fx.lacquer);
            k.box(x, y - 0.147, z, 0.556, 0.157, 0.188, gold, Fx.chrome);
            k.box(x, y - 0.155, z, 0.566, 0.119, 0.123, ink, Fx.lacquer);
          }
          if (i % 16 === 8) {
            const [x, y, z] = point(i, u - f * 0.167, -0.031);
            k.post(x, -0.05, z, 0.147, y + 0.07, ink, Fx.woodgrain, 8);
            k.box(x, y - 0.314, z, 0.388, 0.187, 0.769, c, Fx.lacquer);
          }
        }
      }
      for (const sign of [-1, 1]) {
        finial(k, width * sign, 0.021, edge, c, true);
        k.box(width * sign, 0.229, edge, 0.334, 0.452, 0.337, ink, Fx.basalt);
        k.box(width * sign, 0.481, edge, 0.385, 0.058, 0.387, gold, Fx.chrome);
      }
      k.box(0, 0.024, edge + 0.015, 2 * width, 0.036, 0.236, ink, Fx.lacquer);
      k.box(0, 0.046, edge + 0.029, 2 * width, 0.019, 0.063, cream, Fx.porcelain);
    }),
  );
  for (const d of [-1, 1]) {
    const v = (edge + island) * 0.5 * side;
    const u = (width + 0.022) * d;
    const w = 0.223,
      l = edge - island + 0.112;
    g.solid(moon ? u : v, moon ? v : u, moon ? w : l, moon ? l : w, 1.971);
    const z = (edge - 0.47) * side;
    g.lamp(moon ? u : z, moon ? z : u, 7.59, 0xffa65d, 0.634);
  }
}
export function moonBridges(g: Grounds) {
  for (const side of [-1, 1]) {
    arch(g, moonBridge, side);
    arch(g, irisBridge, side);
  }
}
