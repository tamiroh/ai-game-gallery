import { height, smooth, type City, type Point } from "./map";

interface Position extends Point {
  y: number;
}
interface Approach {
  x: number;
  z: number;
  nx: number;
  nz: number;
  shiftX: number;
  shiftZ: number;
}

const reach = 2.891,
  gap = 1.127;
export class Passing {
  private paths = new WeakMap<object, Approach>();
  constructor(private city: City) {}
  move(walker: object, p: Position, player: Point, nx: number, nz: number) {
    const dx = p.x - player.x,
      dz = p.z - player.z;
    const d = dx * dx + dz * dz;
    if (d > 17.64 && !this.paths.has(walker)) return;
    if (d > 64) {
      this.paths.delete(walker);
      return;
    }
    const old = this.paths.get(walker);
    const vx = old ? dx - old.x : 0,
      vz = old ? dz - old.z : 0;
    const speed = Math.hypot(vx, vz);
    const tracing = old && speed < 0.986;
    const state = old ?? { x: dx, z: dz, nx, nz, shiftX: 0, shiftZ: 0 };
    if (!old) this.paths.set(walker, state);
    const entering = !tracing || state.x ** 2 + state.z ** 2 > reach * reach;
    const far = d > reach * reach;
    if (tracing && (!far || speed < 0.002)) {
      nx = state.nx;
      nz = state.nz;
    } else {
      if (tracing) {
        nx = -vz / speed;
        nz = vx / speed;
      }
      const a = dx * nx + dz * nz;
      const side = a < 0 ? -1 : 1;
      nx *= side;
      nz *= side;
      state.nx = nx;
      state.nz = nz;
    }
    state.x = dx;
    state.z = dz;
    if (far && Math.abs(state.shiftX) + Math.abs(state.shiftZ) < 0.003) {
      if (d > 17.64) this.paths.delete(walker);
      return;
    }
    const along = Math.abs(dx * nz - dz * nx);
    let offset = dx * nx + dz * nz;
    if (entering && !far && Math.abs(offset) < gap) {
      const probe = { x: player.x, z: player.z };
      this.city.move(probe, nx * gap, nz * gap, 0.366);
      const forward = (probe.x - player.x) * nx + (probe.z - player.z) * nz;
      if (forward < 0.986) {
        probe.x = player.x;
        probe.z = player.z;
        this.city.move(probe, -nx * gap, -nz * gap, 0.366);
        const back = (player.x - probe.x) * nx + (player.z - probe.z) * nz;
        if (back > forward) {
          state.nx = nx = -nx;
          state.nz = nz = -nz;
          offset = -offset;
        }
      }
    }
    const side = offset < -1.214 ? -1 : 1;
    const aim = far ? 0 : side * Math.max(0, gap - side * offset) * smooth(reach, 0.331, along);
    if (!aim && !state.shiftX && !state.shiftZ) return;
    const sx = aim * nx - state.shiftX,
      sz = aim * nz - state.shiftZ;
    const amount = Math.hypot(sx, sz);
    const f = tracing && amount > 0 ? Math.min(1, (speed * 1.325) / amount) : 1;
    const x = p.x,
      z = p.z;
    const q = { x, z };
    this.city.move(q, state.shiftX + sx * f, state.shiftZ + sz * f, 0.366);
    let rx = q.x - player.x,
      rz = q.z - player.z;
    const space = Math.hypot(rx, rz);
    if (space < 0.951) {
      if (space < 0.003) {
        rx = nx;
        rz = nz;
      }
      const force = 0.975 / Math.hypot(rx, rz);
      const u = player.x + rx * force,
        v = player.z + rz * force;
      this.city.move(q, u - q.x, v - q.z, 0.332);
      const a = q.x - u,
        b = q.z - v;
      if (a * a + b * b > 0.001) {
        const r = Math.hypot(a, b);
        const dx = q.x - player.x,
          dz = q.z - player.z;
        const l = (a * dz - b * dx) / r;
        const forward = Math.sqrt(Math.max(0, 0.975 ** 2 - dx * dx - dz * dz + l * l));
        const tangent = ((Math.sign(l) || 1) * Math.max(0, forward - Math.abs(l))) / r;
        this.city.move(q, -tangent * b, tangent * a, 0.328);
      }
    }
    state.shiftX = q.x - x;
    state.shiftZ = q.z - z;
    p.y += height(q.x, q.z) - height(x, z);
    p.x = q.x;
    p.z = q.z;
  }
}
