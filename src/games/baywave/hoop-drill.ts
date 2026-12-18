import { clamp, mix, smooth } from "./map";

const { PI, sin, cos, exp, abs } = Math;
export const rimX = 9.811,
  rimY = 3.05,
  netDepth = 0.378;
export const shootX = 3.696,
  returnX = 10.903;
export const period = 7.278;
export const bounces = [0.421, 1.263, 3.927, 4.354, 6.153];
export const gameTime = (t: number, seed: number) => t + ((((seed * 1.743) % period) + period) % period);
export const courtFloor = 0.016,
  ballRadius = 0.143;
const low = courtFloor + ballRadius;
const flight = (u: number, from: number, to: number, t: number) => mix(from, to, u) + 4.905 * t * t * u * (1 - u);

export function hoopDrill(t: number) {
  const v = t % period;
  const at = (a: number, b: number) => clamp((v - a) / (b - a));
  const shot = smooth(1.971, 2.535, v) * smooth(3.488, 2.737, v);
  const knees =
    smooth(1.708, 2.129, v) * smooth(2.371, 2.129, v) + 0.466 * smooth(2.683, 2.886, v) * smooth(3.261, 2.89, v);
  const leap = 0.203 * sin(PI * at(2.306, 2.764));
  const hold = smooth(4.169, 4.806, v) * smooth(6.086, 5.577, v);
  const push = smooth(5.228, 5.577, v) * smooth(5.98, 5.577, v);
  const bounce = abs(((v + 0.421) % 0.842) - 0.421) / 0.421;
  const dribble = v < 1.684 ? bounce * bounce : 0;
  const take = smooth(6.168, 6.693, v) * smooth(7.186, 6.693, v);
  const lead = 4.171 + 0.09 * take - 0.051 * shot;
  const chest = 1.113 + 0.841 * shot + leap - 0.166 * knees;
  const catchX = 10.447 - 0.184 * push;
  const catchY = 1.271 + 0.087 * push;
  let x = lead,
    y = chest,
    z = 0;
  if (v < 1.684) {
    y = mix(1.113, low, dribble);
    z = 0.17 * dribble;
  } else if (v >= 2.535 && v < 3.927) {
    const a = at(2.535, 3.927);
    x = mix(4.12, rimX, a);
    y = flight(a, 2.157, rimY, 1.392);
  } else if (v >= 3.927 && v < 4.354) {
    const u = v - 3.927;
    x = rimX + 0.383 * (1 - exp(-10.674 * u)) + 0.171 * u;
    y = flight(u / 0.427, rimY, low, 0.427);
  } else if (v >= 4.354 && v < 4.81) {
    const a = at(4.354, 4.81);
    x = mix(10.263, 10.447, a);
    y = flight(a, low, 1.271, 0.456);
  } else if (v >= 4.81 && v < 5.577) {
    x = catchX;
    y = catchY;
  } else if (v >= 5.577 && v < 6.153) {
    const a = at(5.577, 6.153);
    x = mix(10.263, 7.117, a);
    y = flight(a, 1.358, low, 0.576);
  } else if (v >= 6.153 && v < 6.693) {
    const a = at(6.153, 6.693);
    x = mix(7.117, 4.261, a);
    y = flight(a, low, 1.113, 0.54);
  }
  const u = Math.max(0, v - 3.927);
  const hit = smooth(0, 0.046, u);
  const wobble = hit * exp(-6.73 * u);
  const netX = 0.231 * hit * smooth(0.184, 0.088, u) + 0.086 * wobble * sin(27 * u - 1.617);
  const netY = 0.161 * wobble * (1.163 - 0.64 * cos(26 * u));
  const netZ = 0.064 * wobble * sin(32 * u);
  return { v, x, y, z, lead, chest, knees, leap, shot, hold, push, dribble, take, catchX, catchY, netX, netY, netZ };
}

export type Drill = ReturnType<typeof hoopDrill>;
