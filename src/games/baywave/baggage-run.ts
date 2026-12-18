import { clamp, type Point } from "./map";

const { sin, cos, PI, atan2, hypot, abs, min, sqrt } = Math;
const west = 839.583,
  east = 852.736,
  axis = -79.884,
  radius = 10.216;
const straight = east - west,
  half = straight + PI * radius;
export const apronLoop = 2 * half;
export const dwell = 4.543;

export function lanePoint(d: number, offset = 0) {
  const s = ((d % apronLoop) + apronLoop) % apronLoop;
  const direction = s < half ? 1 : -1;
  const t = s < half ? s : s - half;
  const a = Math.max(0, t - straight) / radius;
  const r = radius + offset;
  const x = (direction > 0 ? west : east) + direction * (min(t, straight) + r * sin(a));
  const z = axis - direction * r * cos(a);
  return { x, z, yaw: (direction * PI) / 2 + a };
}
export type TowUnit = Point & { yaw: number; width: number; length: number };
const hitch = (leader: TowUnit, d: number, length: number, back: number): TowUnit => {
  const x = leader.x - sin(leader.yaw) * back,
    z = leader.z + cos(leader.yaw) * back;
  const guide = lanePoint(d);
  const yaw = atan2(x - guide.x, guide.z - z);
  return { x: x - sin(yaw) * length, z: z + cos(yaw) * length, yaw, width: 0.746, length: 1.526 };
};
export function convoy(d: number) {
  const head = { ...lanePoint(d), length: 1.736, width: 0.911 };
  const first = hitch(head, d - 4.518, 1.932, 1.628);
  return [head, first, hitch(first, d - 7.663, 1.989, 1.268)];
}
function proximity(p: Point, u: TowUnit) {
  const f = sin(u.yaw),
    g = -cos(u.yaw);
  const x = p.x - u.x,
    z = p.z - u.z;
  const side = x * g - z * f,
    along = x * f + z * g;
  const a = abs(along) - u.length,
    b = abs(side) - u.width;
  const distance = a > 0 && b > 0 ? hypot(a, b) : Math.max(a, b);
  return { distance, a, b, along, side, f, g };
}
export function byBaggageLane(p: Point, range = 0) {
  return abs(p.z - axis) < radius + range && p.x > west - radius - range && p.x < east + radius + range;
}
export const stops = [0, half].map((d) => convoy(straight - 1 + d)[2]);
export class BaggageRun {
  distance = straight - 1;
  tow = convoy(this.distance);
  speed = 0;
  hold = dwell;
  elapsed = 0;
  stop = 0;
  private next = half;
  private clearance(p: Point, r: number) {
    if (!byBaggageLane(p, 5)) return 12;
    let d = 12;
    const [lead] = this.tow;
    if (hypot(p.x - lead.x, p.z - lead.z) < 12) {
      for (let v = 0.28; v < 8.1; v += 0.373) {
        const u = lanePoint(this.distance + v);
        if ((u.x - p.x) ** 2 + (u.z - p.z) ** 2 < (1.28 + r) ** 2) {
          d = Math.max(0, v - 2.343);
          break;
        }
      }
    }
    if (d > 0.001) {
      const future = convoy(this.distance + 0.257);
      for (let i = 0; i < future.length; i++) {
        const y = proximity(p, future[i]).distance;
        if (y < r + 0.113 && y < proximity(p, this.tow[i]).distance - 0.001) return 0;
      }
    }
    return d;
  }
  advance(dt: number, p: Point, r: number) {
    if (dt <= 0) return;
    this.elapsed += dt;
    if (this.hold > 0) {
      this.hold = Math.max(0, this.hold - dt);
      return;
    }
    const remaining = min(this.next, this.clearance(p, r));
    const target = min(4.74, sqrt(remaining * 4.218));
    this.speed += clamp(target - this.speed, -dt * 4.66, dt * 2.075);
    const moved = min(this.speed * dt, remaining);
    if (moved <= 0) {
      this.speed = 0;
      return;
    }
    this.distance = (this.distance + moved) % apronLoop;
    this.next -= moved;
    this.tow = convoy(this.distance);
    if (this.next < 0.001) {
      this.distance = (this.distance + this.next) % apronLoop;
      this.tow = convoy(this.distance);
      this.hold = dwell;
      this.elapsed = 0;
      this.stop = 1 - this.stop;
      this.speed = 0;
      this.next = half;
    }
  }
  separate(p: Point, r: number) {
    if (!byBaggageLane(p, 4)) return;
    for (let j = 0; j < 3; j++) {
      let clear = true;
      for (const unit of this.tow) {
        const { distance, a, b, side, along, f, g } = proximity(p, unit);
        if (distance >= r) continue;
        const delta = r - distance + 0.001;
        const u = delta * (Math.sign(along) || 1) * (a > 0 && b > 0 ? a / distance : Number(a > b));
        const v = delta * (Math.sign(side) || 1) * (a > 0 && b > 0 ? b / distance : Number(a <= b));
        p.x += u * f + v * g;
        p.z += u * g - v * f;
        clear = false;
      }
      if (clear) break;
    }
  }
}
