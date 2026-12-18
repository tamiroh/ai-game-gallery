import { mountainInn } from "./sunrise";
import type { BufferGeometry } from "three";
import { approach, clamp, height, mix, smooth, wrap, type City, type Point } from "./map";
import type { Flight as Airliner } from "./airport";
import type { Control } from "./simulation";

const helipad = (name: string, px: number, pz: number, heading: number) => {
  const y = height(px, pz);
  return {
    name: name + " Heliport",
    px,
    pz,
    y,
    heading,
    x: px + Math.cos(heading) * 4.76,
    z: pz + Math.sin(heading) * 4.76,
    action: "Fly helicopter",
    detail: "Lift off for a free flight over Hibiki. Land at any of the marked heliports.",
  };
};
export const helipads = [
  helipad("Sunset", -130, 360, 0.474),
  helipad("Coral", -432, 601, 0.141),
  helipad("Canal", -22, -740, Math.PI),
  helipad("Harbor", 405, -97, -1.34),
  helipad("Skyport", 840, -454, -1.711),
  helipad("Marine", 628, 175, -1.318),
  helipad("Island", -18, 1245, 0.381),
  helipad("Stadium", 628, 1228, -1.046),
  helipad("Springs", -652, -1212, -2.067),
  helipad("Lake", 154, -1203, 0.241),
  helipad("Valley", 482, -1222, -1.411),
  helipad("Castle", 1504, -1134, 0.861),
  helipad("Sailfront", 1504, 141, 0.374),
  helipad("Docklands", 1504, 910, 2.221),
  helipad("College", 2756, -1233, -2.48),
  helipad("East Station", 2837, -155, -1.862),
  helipad("Pearl", 2829, 991, -0.627),
  helipad("Circle", 3444, 192, -0.921),
  helipad("Jade", 2104, 818, 2.372),
  helipad("Sunrise", mountainInn.x + 18, mountainInn.z, 0.12),
];
export function nearestPad(p: Point) {
  let distance = Infinity,
    id = 0;
  for (let i = 0; i < helipads.length; i++) {
    const { px, pz } = helipads[i],
      d = Math.hypot(p.x - px, p.z - pz);
    if (d < distance) {
      distance = d;
      id = i;
    }
  }
  return { id, distance };
}
const west = -1081,
  east = 3544,
  north = -1746,
  south = 2274;
const cell = 10,
  cols = 491,
  rows = 433,
  x0 = -1220,
  z0 = -1890;
const col = (x: number) => Math.round((x - x0) / cell);
const row = (z: number) => Math.round((z - z0) / cell);
export class Airspace {
  private ceiling = new Float32Array(cols * rows);
  aircraft?: Airliner;
  reserve(px: number, pz: number, top: number) {
    const x = col(px),
      z = row(pz);
    if (x < 0 || x >= cols || z < 0 || z >= rows) return;
    const i = x + z * cols;
    this.ceiling[i] = Math.max(this.ceiling[i], top);
  }
  add(geometry: BufferGeometry) {
    const p = geometry.attributes.position.array;
    let top = 8;
    for (let i = 0; i < p.length; i += 3) {
      const y = p[i + 1];
      if (y < 8) continue;
      this.reserve(p[i], p[i + 2], y);
      if (y > top) top = y;
    }
    return top;
  }
  prepare(city: City) {
    const data = this.ceiling;
    for (const q of city.obstacles) {
      if (q.top < 8) continue;
      for (let z = row(q.z - q.d / 2); z <= row(q.z + q.d / 2); z++) {
        for (let x = col(q.x - q.w / 2); x <= col(q.x + q.w / 2); x++) {
          const id = x + z * cols;
          data[id] = Math.max(data[id], q.top);
        }
      }
    }
    for (let i = 0; i < data.length; i++) {
      const ground = height((i % cols) * cell + x0, Math.floor(i / cols) * cell + z0);
      data[i] = Math.max(data[i], ground + 5) + 27;
    }
    const slope = cell * 0.46;
    for (let id = 0; id < data.length; id++) {
      if (id >= cols) data[id] = Math.max(data[id], data[id - cols] - slope);
      if (id % cols) data[id] = Math.max(data[id], data[id - 1] - slope);
    }
    for (let id = data.length - 1; id >= 0; id--) {
      if (id + cols < data.length) data[id] = Math.max(data[id], data[id + cols] - slope);
      if (id % cols !== cols - 1) data[id] = Math.max(data[id], data[id + 1] - slope);
    }
  }
  floor(x: number, z: number) {
    const u = clamp((x - x0) / cell, 0, cols - 1.001),
      v = clamp((z - z0) / cell, 0, rows - 1.001);
    const a = Math.floor(u),
      b = Math.floor(v);
    const id = a + cols * b,
      data = this.ceiling;
    return mix(mix(data[id], data[id + 1], u - a), mix(data[id + cols], data[id + cols + 1], u - a), v - b);
  }
}

export interface FlightSave {
  from: number;
  altitude: number;
  level: number;
}
export function validFlight(p: Point, q?: FlightSave) {
  return (
    !!q &&
    Number.isInteger(q.from) &&
    !!helipads[q.from] &&
    Number.isFinite(q.altitude) &&
    Number.isFinite(q.level) &&
    p.x >= west &&
    p.x <= east &&
    p.z >= north &&
    p.z <= south
  );
}
type Motion = { p: Point; yaw: number; speed: number; steering: number; meters: number };
export class Flight {
  altitude = 0;
  level = 113;
  roll = 0;
  pitch = 0;
  spin = 0;
  power = 0;
  lift = 0;
  private vx = 0;
  private vz = 0;
  private timer = 0;
  private passing = 0;
  private depart = true;
  private touchdown = -1;
  private descent = 0;
  private landingHeight = 0;
  private initialYaw = 0;
  constructor(
    private field: Airspace,
    readonly from: number,
    private actor: Motion,
    saved?: FlightSave,
  ) {
    const pad = helipads[from];
    actor.speed = actor.steering = 0;
    if (saved) {
      this.level = clamp(saved.level, 34, 348);
      this.altitude = Math.max(field.floor(actor.p.x, actor.p.z), clamp(saved.altitude, 0, 348));
      this.depart = false;
      this.timer = 9;
      this.power = 1;
    } else {
      actor.p = { x: pad.px, z: pad.pz };
      actor.yaw = pad.heading;
      this.altitude = pad.y + 0.095;
    }
  }
  get landing() {
    return this.touchdown;
  }
  get takingOff() {
    return this.depart;
  }
  get boundary() {
    const { x, z } = this.actor.p;
    return Math.min(x - west, east - x, z - north, south - z) < 13;
  }
  save(): FlightSave {
    return { from: this.from, altitude: this.altitude, level: this.level };
  }
  land(id: number) {
    this.touchdown = id;
    this.depart = false;
  }
  private tilt(speed: number, turn: number, dt: number) {
    const v = clamp(speed / 31, -1, 1);
    this.pitch = approach(this.pitch, -0.103 * v, 2.7, dt);
    this.roll = approach(this.roll, -turn * (0.054 + 0.352 * Math.abs(v)), 3.21, dt);
  }
  private velocity(speed: number, angle: number, dt: number, brake: boolean) {
    const m = this.actor,
      p = m.p;
    const rate = brake ? 4.469 : 1.073;
    this.vx = approach(this.vx, Math.sin(angle) * speed, rate, dt);
    this.vz = approach(this.vz, -Math.cos(angle) * speed, rate, dt);
    const x = clamp(p.x + this.vx * dt, west, east),
      z = clamp(p.z + this.vz * dt, north, south);
    const d = Math.hypot(x - p.x, z - p.z);
    m.meters += d;
    m.speed = dt ? d / dt : 0;
    p.x = x;
    p.z = z;
    this.tilt(this.vx * Math.sin(angle) - this.vz * Math.cos(angle), m.steering, dt);
  }
  private cruise(dt: number) {
    const { x, z } = this.actor.p;
    const current = this.field.floor(x, z);
    const ahead = this.field.floor(x + this.vx * 1.34, z + this.vz * 1.34);
    let low = current,
      high = 348;
    const jet = this.field.aircraft;
    if (jet) {
      const d = Math.hypot(x - jet.x, z - jet.z);
      if (d > 212) this.passing = 0;
      else {
        if (!this.passing) this.passing = jet.y > current + 54 && jet.y > this.altitude + 1 ? -1 : 1;
        if (current + 16 > jet.y) this.passing = 1;
        const gap = Math.max(0, d - 54) * 0.324;
        if (this.passing > 0) low = Math.max(low, jet.y + 25 - gap);
        else high = jet.y - 19 + gap;
      }
    }
    const target = Math.min(Math.max(this.level, low + 7, ahead), high < 348 ? high - 3 : 348);
    const next = approach(this.altitude, target, target > this.altitude ? 1.73 : 0.781, dt);
    this.altitude = clamp(this.altitude + clamp(next - this.altitude, -23.41 * dt, 31.14 * dt), low, high);
  }
  tick(input: Control, dt: number) {
    const old = this.altitude;
    this.timer += dt;
    this.power = smooth(0.036, 1.784, this.timer);
    this.spin = (this.spin + this.power * 34.87 * dt) % (Math.PI * 2);
    const landed = this.step(input, dt);
    this.lift = approach(this.lift, dt ? (this.altitude - old) / dt : 0, 6.214, dt);
    return landed;
  }
  private step(input: Control, dt: number) {
    const m = this.actor,
      p = m.p;
    if (this.touchdown >= 0) {
      const pad = helipads[this.touchdown];
      const dx = pad.px - p.x,
        dz = pad.pz - p.z,
        d = Math.hypot(dx, dz);
      if (!this.descent && d > 1.522) {
        const bearing = Math.atan2(dx, -dz);
        const turn = clamp(wrap(bearing - m.yaw) * 1.673, -1, 1);
        m.steering = approach(m.steering, turn, 5, dt);
        m.yaw = wrap(m.yaw + turn * 1.24 * dt);
        this.velocity(Math.min(39, d * 0.938), bearing, dt, d < 63);
        this.cruise(dt);
        return false;
      }
      if (!this.descent) {
        this.landingHeight = this.altitude;
        this.initialYaw = m.yaw;
      }
      this.descent += dt;
      const q = clamp(this.descent / clamp(1.762 + this.landingHeight * 0.021, 1.71, 7.91));
      this.velocity(0, m.yaw, dt, true);
      p.x = approach(p.x, pad.px, 5, dt);
      p.z = approach(p.z, pad.pz, 5, dt);
      m.yaw = this.initialYaw + wrap(pad.heading - this.initialYaw) * smooth(0, 0.937, q);
      m.steering = 0;
      this.altitude = mix(this.landingHeight, pad.y + 0.095, smooth(0.03, 1, q));
      return q >= 1;
    }
    if ((input.lift ?? 0) > 0) this.level = Math.max(this.level, this.altitude);
    this.level = clamp(this.level + (input.lift ?? 0) * dt * 41, 34, 348);
    if (this.depart) {
      const pad = helipads[this.from];
      const takeoff = this.field.floor(p.x, p.z) + 8;
      const q = smooth(1.072, 2.411 + takeoff * 0.015, this.timer);
      this.altitude = mix(pad.y + 0.095, takeoff, q);
      if (q >= 1) this.depart = false;
      return false;
    }
    m.steering = approach(m.steering, input.steer, 4.256, dt);
    m.yaw = wrap(m.yaw + m.steering * (1.031 - 0.48 * clamp(m.speed / 39)) * dt);
    const speed = input.brake ? 0 : input.throttle * (input.throttle < 0 ? 13.8 : input.fast ? 47 : 29);
    this.velocity(speed, m.yaw, dt, input.brake);
    this.cruise(dt);
    return false;
  }
}
