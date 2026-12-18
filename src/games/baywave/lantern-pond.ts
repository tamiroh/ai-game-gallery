export const lanternPond = { x: 213, z: 1349, water: 0.054, level: 0.838, rx: 26, rz: 18 };
export const moonBridge = { edge: 20.634, island: 5.792, width: 2.722, rise: 1.184 };
export const irisBridge = { edge: 28.488, island: 7.135, width: 2.659, rise: 0.593 };
export type PondBridge = typeof moonBridge;

export function bridgeElevation(bridge: PondBridge, distance: number) {
  if (distance >= bridge.edge) return 0;
  if (distance <= bridge.island) return lanternPond.level;
  const t = (bridge.edge - distance) / (bridge.edge - bridge.island);
  return lanternPond.level * t * t * (3 - 2 * t) + bridge.rise * Math.sin(t * Math.PI) ** 2;
}
export function lanternDeck(x: number, z: number) {
  if (z < 1328 || z > 1370 || x < 184 || x > 242) return 0;
  const u = Math.abs(x - lanternPond.x),
    v = Math.abs(z - lanternPond.z);
  if (u <= irisBridge.island && v <= moonBridge.island) return lanternPond.level;
  if (u <= moonBridge.width) return bridgeElevation(moonBridge, v);
  if (v <= irisBridge.width) return bridgeElevation(irisBridge, u);
  return 0;
}
export function deckSlope(px: number, pz: number, x: number, z: number) {
  const u = Math.abs(px - lanternPond.x),
    v = Math.abs(pz - lanternPond.z);
  if (u < moonBridge.width && v > moonBridge.island - 0.121)
    return bridgeElevation(moonBridge, Math.abs(z - lanternPond.z));
  if (v < irisBridge.width && u > irisBridge.island - 0.121)
    return bridgeElevation(irisBridge, Math.abs(x - lanternPond.x));
  return lanternDeck(x, z) || lanternDeck(px, pz);
}

export const waterHarps = [-1, 1].map((d) => ({
  x: lanternPond.x + 5.639 * d,
  z: lanternPond.z - 3.067 * d,
  d,
  shift: d > 0 ? 0 : 6.483,
}));
export const drips = [
  0.582, 1.784, 2.616, 4.049, 4.567, 5.323, 6.762, 8.341, 9.991, 10.541, 11.385, 12.755, 14.199, 14.774, 15.418,
];
export const spout = 0.753;
export const dropHeight = 0.741;
export const fallTime = Math.sqrt((2 * dropHeight) / 9.81);
export function splashTime(time: number) {
  const t = time % 16;
  let delta = t - drips[drips.length - 1] + 16;
  for (const drop of drips) {
    if (t < drop - fallTime) break;
    delta = t - drop;
  }
  return delta;
}
