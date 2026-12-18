export const battingLane = {
  x: 486.521,
  z: 1091.633,
  net: 3.584,
  back: -21.537,
  front: 2.641,
  height: 6.647,
  drain: 3.295,
};
export const backstop = { x: 1.176, y: 4.089, z: -20.39 };
export const pitchPeriod = 4,
  firstContact = 1.48;
export const practiceDrives = [
  [0.984, 4.246, 0.468, 0.608],
  [1.973, 3.692, 0.602, 0.534],
  [0.776, 4.986, 0.545, 0.655],
  [1.408, 3.139, 0.416, 0.581],
].map(([x, y, duration, flight], i) => {
  const hit = firstContact + pitchPeriod * i;
  const gravity = 9.81;
  const drop = (Math.sqrt(4 + 2 * gravity * (y - 0.071)) - 2) / gravity;
  const rise = (2 + gravity * drop) * 0.276;
  const skip = (2 * rise) / gravity;
  const settle = drop + skip * 1.277;
  return { x, y, hit, duration, flight, drop, rise, skip, settle, drain: Math.max(settle + 0.126, 1.824) };
});
export type Drive = (typeof practiceDrives)[number];
export function returnHeight(d: Drive, t: number) {
  if (t < d.drop) return d.y - 2 * t - 4.905 * t * t;
  const u = t - d.drop;
  const v = u - d.skip;
  const hop = u <= d.skip ? u * (d.rise - 4.905 * u) : v * (d.rise * 0.277 - 4.905 * v);
  return 0.071 + Math.max(hop, 0);
}
