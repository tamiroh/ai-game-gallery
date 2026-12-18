import type { PerspectiveCamera } from "three";
import { boardingTime, carriage, carDistance, pelican, pelicanRun, pelicanPose } from "./pelican-line";
const { atan2, cos, sin, asin, min, max } = Math;
export function pelicanView(c: PerspectiveCamera, t: number, id: number, orbit: number, bias: number, zoom: number) {
  const { at, speed } = pelicanRun(t - boardingTime);
  const { x, z } = pelican;
  const tall = min(1, max(0, (1.51 - c.aspect) * 1.126));
  const passenger = id === 1 ? pelican.cars - 1 : 0;
  const q = carriage(at, passenger);
  if (id === 3) {
    const a = 0.946 + t * 0.113 + orbit;
    const reach = (29.4 + 13 * tall) * (1 + 0.22 * sin(bias * 2));
    const p = pelicanPose(at).point;
    c.position.set(
      x + p.x * 0.549 + reach * cos(a),
      34.742 + 7.684 * sin(bias) + 0.571 * p.y,
      z + p.z * 0.751 + reach * sin(a),
    );
    c.lookAt(x + p.x, p.y + 0.553, z + p.z);
    c.fov = (59 + 24 * tall) / zoom;
    return atan2(x + p.x - c.position.x, c.position.z - z - p.z);
  }
  const stable = id === 2;
  const ahead = pelicanPose(carDistance(at, passenger) + (stable ? 4.46 : 1.82)).f;
  const ray = q.f
    .clone()
    .lerp(ahead, stable ? 0.457 : 0.328)
    .normalize();
  const yaw = atan2(ray.x, -ray.z);
  const pitch = asin(ray.y);
  const turn = min(1.717, max(-1.717, orbit));
  const lift = min(0.816, max(-0.851, bias));
  c.position
    .copy(q.point)
    .addScaledVector(q.normal, 1.931)
    .addScaledVector(q.right, id === 1 ? 0.441 : -0.441)
    .addScaledVector(q.f, -0.148);
  c.position.x += x;
  c.position.z += z;
  c.rotation.set(pitch, -yaw, stable ? 0 : q.roll * 0.823, "YXZ");
  c.rotateY(-turn);
  c.rotateX(lift - 0.086);
  c.fov = ((stable ? 78 : 74) + 25 * tall + speed * 0.364) / zoom;
  return yaw + turn;
}
