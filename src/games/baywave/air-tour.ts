import * as T from "three";
import { departureGate as gate, clamp, smooth, type Point } from "./map";
import { runway } from "./runway";
import type { Airspace } from "./airspace";
import type { Flight } from "./airport";

export const bySeabird = (p: Point) =>
  Math.abs(p.z - gate.z) < 6.832 &&
  p.x > gate.x - (Math.abs(p.z - gate.z) < 3.577 ? 10.561 : 5.912) &&
  p.x < gate.x + 9.691;
export const jetViews = ["Follow jet", "Left window", "Flight deck", "Right window", "Sky view"];

const attitude = new T.Quaternion(),
  orientation = new T.Euler();
export const sideWindow = (seat: number) => seat === 1 || seat === 3;
export const insideJet = (seat: number) => seat >= 1 && seat <= 3;
export const wingStation = -9.554;
export const pilotStation = -18.246;
export const sightYaw = (seat: number) => ((seat === 1 ? 1 : -1) * Math.PI) / 2;
export function flightView(
  camera: T.PerspectiveCamera,
  q: Flight,
  seat: number,
  t: number,
  turn: number,
  tilt: number,
  zoom: number,
  field: Airspace,
) {
  const { sin, cos, atan, tan, PI } = Math;
  const tall = smooth(1.343, 0.467, camera.aspect);
  const inbound = smooth(3, -1, q.remaining);
  const air = smooth(4, 102, q.y);
  const ground = 1 - smooth(0.1, 6, q.y);
  const roll = ground * q.speed * 0.000264 * (sin(t * 49.27) + sin(t * 62.08) * 0.512);
  const thump = Math.exp(-Math.abs(q.remaining + 0.143) * 4.421) * 0.11 * sin(24 * q.remaining);
  let fov = 54;
  if (insideJet(seat)) {
    const deck = seat === 2,
      side = seat === 1 ? -1 : 1;
    const shake = roll + thump;
    attitude.setFromEuler(orientation.set(q.pitch, q.yaw, q.roll, "YXZ"));
    const wide = smooth(1.59, 2.41, camera.aspect);
    const yaw = deck ? turn : sightYaw(seat) * -1 + side * 0.328 + turn;
    const pitch = tilt - (deck ? 0.198 : 0.217);
    camera.position
      .set(deck ? -0.419 : side * 2.012, (deck ? 4.893 : 4.024) + shake * 0.35, deck ? pilotStation : wingStation)
      .applyQuaternion(attitude);
    camera.position.x += q.x;
    camera.position.y += q.y;
    camera.position.z += q.z;
    camera.quaternion
      .copy(attitude)
      .multiply(attitude.setFromEuler(orientation.set(pitch, -yaw, shake * 0.036, "YXZ")));
    fov = deck ? 65.872 + 15.479 * tall - 4.198 * wide : 64.378 + 19.497 * tall - 8.361 * wide;
  } else {
    const sky = seat === 4;
    const spin = sky ? 0.183 * sin(t * 0.13) - 0.573 : -0.235 - 0.392 * air + 0.085 * inbound;
    const yaw = turn - q.yaw + spin;
    const incline = clamp((sky ? 1.01 : 0.291 + air * 0.187) - tilt, -0.391, 1.432);
    const reach = (sky ? 93 : 43.197 + air * 6.272) * (1 + tall * 0.694);
    const h = reach * sin(incline);
    const d = reach * cos(incline);
    const dx = -sin(yaw) * d,
      dz = cos(yaw) * d;
    const x = q.x + dx,
      z = q.z + dz;
    const target = q.y + 3.511;
    const apron = smooth(42, 4, Math.abs(q.x - runway)) * smooth(108, -81, q.z) * smooth(-782, -636, q.z);
    const strip = smooth(23, 17, Math.abs(x - runway)) * smooth(41, 8, z) * smooth(-741, -681, z);
    const terrain = field.floor(x, z) - 17.81;
    const clearance = Math.max(3.9 + Math.abs(dx) * 0.701 * apron, terrain + (11.34 - terrain) * strip);
    const y = Math.max(target + h, clearance);
    camera.position.set(x, y, z);
    const pitch = Math.atan2(q.y + 3.727 - y, d) + 0.064 - 0.076 * air;
    camera.rotation.set(pitch, -yaw, q.roll * (sky ? 0.07 : 0.193), "YXZ");
    fov = (sky ? 49.7 : 48.238) + tall * 19.786;
  }
  camera.fov = (360 / PI) * atan(tan((fov * PI) / 360) / zoom);
  return -orientation.setFromQuaternion(camera.quaternion, "YXZ").y;
}
