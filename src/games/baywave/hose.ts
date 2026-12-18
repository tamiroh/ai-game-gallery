import { fireboat, smooth, TAU, type Point } from "./map";
import { waterLevel } from "./water";

const { sin, cos, sqrt } = Math;
export const fireMonitors = [
  { x: -19.343, y: 0.032, side: -1, c: 0xff7e55 },
  { x: 3.839, y: 7.187, side: 0, c: 0x54dfff },
  { x: 18.276, y: 0.032, side: 1, c: 0xffce40 },
];
export const pivotHeight = 2.116,
  nozzleLength = 2.013;
export function monitorPose(side: number, time: number) {
  const a = (time * TAU) / 32;
  const beat = (time + 32 + (side === 1 ? 3.037 : side === -1 ? 1.44 : 6.682)) % 32;
  const flow =
    smooth(0, 0.28, beat) * smooth(15.5, 14.93, beat) + smooth(17.692, 18.024, beat) * smooth(29.07, 28.715, beat);
  const pan = side ? side * (0.517 + 0.306 * cos(a * 2) + 0.096 * sin(a * 3)) : 0.151 * sin(a * 2);
  const tilt = side ? 0.779 + 0.211 * sin(2 * a + side * 0.921) : 1.054 + 0.132 * cos(a * 3);
  const speed = side ? 22.84 + 1.168 * cos(2 * a - side * 0.936) : 25.951 + 0.911 * sin(a * 3);
  return { flow, pan, tilt, speed };
}
export function jetSample(m: (typeof fireMonitors)[number], time: number, age: number) {
  const { pan, tilt, flow, speed } = monitorPose(m.side, time - age);
  const vy = sin(tilt) * speed;
  const drop = m.y + pivotHeight + nozzleLength * sin(tilt) - waterLevel;
  const contact = (vy + sqrt(vy * vy + 19.62 * drop)) / 9.81;
  const dt = Math.min(contact, age);
  const distance = (nozzleLength + dt * speed) * cos(tilt);
  return {
    x: m.x + distance * sin(pan),
    z: distance * cos(pan),
    y: drop + waterLevel + dt * (vy - 4.905 * dt),
    splash: age - contact,
    flow,
  };
}

export function impactPoint(m: (typeof fireMonitors)[number], time: number) {
  let lo = 0,
    hi = 6;
  for (let i = 0; i < 14; i++) {
    const age = (lo + hi) / 2;
    if (jetSample(m, time, age).splash < 0) lo = age;
    else hi = age;
  }
  return jetSample(m, time, hi);
}
export function jetSound(p: Point, lift: number, time: number, reach: number, splash: boolean) {
  const dx = p.x - fireboat.x,
    dz = p.z - fireboat.z;
  if (Math.abs(dx) > reach + (splash ? 83 : 20) || Math.abs(dz) > reach + (splash ? 79 : 0)) return;
  let sum = 0,
    x = 0,
    z = 0;
  for (const m of fireMonitors) {
    const hit = splash ? impactPoint(m, time) : null;
    const u = hit?.x ?? m.x,
      v = hit?.z ?? 0;
    const dy = lift - (hit ? 0 : m.y + pivotHeight);
    const strength = hit?.flow ?? 0.071 + 0.929 * monitorPose(m.side, time).flow;
    const level = strength * smooth(reach, 2.791, Math.hypot(dx - u, dy, dz - v));
    sum += level * level;
    x += level * level * u;
    z += level * level * v;
  }
  if (sum < 0.000036) return;
  return { point: { x: fireboat.x + x / sum, z: fireboat.z + z / sum }, power: Math.min(1.27, sqrt(sum)) };
}
