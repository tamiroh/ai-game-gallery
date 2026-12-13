import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { TAU } from "./map";
import { cream, iron } from "./scenery";
import type { View } from "./renderer";
import type { Car } from "./junctions";

const rubber = 0x1d1e2c,
  rim = 0xc6c3c4,
  window = 0x23384b;
const radius = 0.348,
  wheelbase = 1.351;
type Belt = [number, number, number, number];
function loop([y, x, a, b]: Belt, bevel: number): V[] {
  const u = x - bevel;
  return [
    [-u, y, b],
    [u, y, b],
    [x, y, b - bevel],
    [x, y, a + bevel],
    [u, y, a],
    [-u, y, a],
    [-x, y, a + bevel],
    [-x, y, b - bevel],
  ];
}
function shell(k: Kit, from: V[], to: V[], color: number, fx: Fx) {
  for (let j = 0; j < 8; j++) {
    const n = (j + 1) % 8;
    const pillar = fx === Fx.motorGlass && j % 2 === 1;
    const front = fx === Fx.motorGlass && j === 4;
    k.quad(from[j], from[n], to[n], to[j], pillar ? rubber : color, pillar ? Fx.paint : front ? Fx.windshield : fx);
  }
}

function tires(k: Kit, s: number, parked: boolean) {
  for (const z of [-wheelbase, wheelbase]) {
    k.rod([s * 0.749, radius, z], [s * 1.009, radius, z], radius, rubber, Fx.rubber, 16);
    k.rod([s * 1.009, radius, z], [s * 1.018, radius, z], 0.225, iron, Fx.paint, 14);
    k.rod([s * 1.018, radius, z], [s * 1.022, radius, z], 0.136, rim, Fx.chrome, 10);
    if (parked) spokes(k, s * 1.024, radius, z);
    k.rod([s * 0.937, radius, z], [s * 0.983, radius, z], 0.392, rubber, Fx.rubber, 16);
  }
}
function spokes(k: Kit, x: number, y: number, z: number) {
  for (let i = 0; i < 5; i++) {
    const a = (TAU * i) / 5 + 0.198;
    k.box(x, y + 0.127 * Math.cos(a), z + 0.127 * Math.sin(a), 0.021, 0.183, 0.073, rim, Fx.chrome, a);
  }
  k.rod([x - 0.021, y, z], [x + 0.021, y, z], 0.071, 0x3d3c4d, Fx.chrome, 7);
}
function body(k: Kit, color: number, belt: Belt[], roof: number, parked: boolean) {
  let base = loop(belt[0], 0.176);
  const center = belt[3];
  for (let i = 1; i < belt.length; i++) {
    const band = loop(belt[i], i === 4 ? 0.09 : 0.17);
    const glass = i === 6;
    shell(
      k,
      base,
      band,
      glass ? window : i === 1 ? rubber : i === 5 ? iron : i >= 7 ? roof : color,
      glass ? Fx.motorGlass : i === 5 ? Fx.chrome : i === 1 ? Fx.rubber : Fx.lacquer,
    );
    base = band;
  }
  const top = belt.at(-1)!;
  for (let j = 0; j < 8; j++)
    k.tri([0, top[0] + 0.047, (top[2] + top[3]) * 0.5], base[j], base[(j + 1) % 8], roof, Fx.lacquer);
  for (const s of [-1, 1]) {
    tires(k, s, parked);
    const v = belt[5],
      b = belt[6];
    const line = (z: number, w: number, c: number) => {
      const a = (v[1] + 0.007) * s,
        h = (b[1] + 0.006) * s;
      k.quad([a, v[0], z + s * w], [a, v[0], z - s * w], [h, b[0], z - s * w], [h, b[0], z + s * w], c);
    };
    line(0.093, 0.089, rubber);
    line(0.152, 0.024, iron);
    if (b[3] > 1.167) line(1.212, 0.076, color);
    if (b[2] < -1.114) line(-0.976, 0.051, rubber);
    k.box(0.962 * s, 0.532, 0, 0.059, 0.127, 1.921, tone(color, 0.632), Fx.lacquer);
    k.box(s * 0.967, (center[0] + 0.417) * 0.5, 0.094, 0.011, center[0] - 0.413, 0.024, tone(color, 0.46));
    k.box(s * 0.967, (center[0] + 0.417) * 0.5, -0.921, 0.014, center[0] - 0.413, 0.026, tone(color, 0.46));
    for (const z of [-0.18, 1.036]) k.box(0.967 * s, center[0] - 0.029, z, 0.039, 0.062, 0.241, rim, Fx.chrome);
    const mz = v[2] + 0.394;
    k.rod([s * 0.844, v[0] + 0.063, mz], [s * 1.016, v[0] + 0.114, mz + 0.063], 0.041, rubber);
    k.oval(s * 1.057, v[0] + 0.138, mz + 0.072, 0.297, 0.156, 0.198, color, Fx.lacquer, 8, 4, 0, 0.192 * s, 0, 0.636);
    k.oval(s * 1.056, v[0] + 0.142, mz + 0.162, 0.248, 0.128, 0.043, 0x9ea4af, Fx.chrome, 7, 4, 0, 0.192 * s);
  }
}
function nose(k: Kit, color: number, van: boolean, parked: boolean, tag: number, sport: boolean) {
  const lamp = parked ? Fx.paint : Fx.lamp;
  k.local(0, 0, -2.228, Math.PI, () => {
    k.box(0, 0.477, -0.052, 1.761, 0.151, 0.228, tone(color, 0.711), Fx.lacquer);
    k.box(0, 0.545, 0.046, 1.312, 0.178, 0.104, rubber);
    k.box(0, 0.823, 0.021, van ? 0.713 : 0.878, sport ? 0.104 : 0.212, 0.121, rubber);
    for (let i = 0; i < (sport ? 1 : 3); i++)
      k.box(0, 0.757 + i * 0.064, 0.087, 0.772, 0.019, 0.021, i === 1 ? rim : iron, Fx.chrome);
    k.box(0, 0.83, 0.101, 0.091, 0.071, 0.022, rim, Fx.chrome);
    k.front(0, 0.561, 0.111, 0.457, 0.227, 0xffffff, Fx.plate + tag);
    for (const side of [-1, 1]) {
      k.box(side * 0.664, 0.862, -0.031, 0.517, 0.246, 0.155, iron, Fx.lacquer);
      k.box(side * 0.661, 0.878, 0.056, 0.473, 0.161, 0.034, 0xfff5d7, lamp);
      k.box(side * 0.873, 0.899, 0.063, 0.054, 0.163, 0.043, 0xf59735);
      k.box(side * 0.643, 0.784, 0.081, 0.375, 0.022, 0.049, 0xaff9ff, lamp);
      k.box(side * 0.772, 0.526, 0.061, 0.182, 0.056, 0.041, 0xfff3bc, lamp);
    }
  });
}
function rear(k: Kit, color: number, van: boolean, parked: boolean, tag: number, sport: boolean) {
  const light = parked ? Fx.paint : Fx.tail;
  k.local(0, 0, 2.228, 0, () => {
    k.box(0, 0.472, -0.094, 1.783, 0.164, 0.268, tone(color, 0.757), Fx.lacquer);
    k.box(0, 0.386, -0.094, 1.686, 0.077, 0.263, rubber);
    k.box(0, 0.842, 0.02, 1.411, 0.115, 0.085, sport ? rubber : iron, Fx.chrome);
    k.box(0, 0.636, 0.034, 0.516, 0.262, 0.091, rubber);
    k.front(0, 0.644, 0.086, 0.472, 0.232, 0xffffff, Fx.plate + tag);
    k.box(0, 0.797, 0.077, 0.427, 0.037, 0.053, rim, Fx.chrome);
    k.box(0, 0.963, 0.063, 0.146, 0.044, 0.041, rim, Fx.chrome);
    for (const side of [-1, 1]) {
      k.box(side * 0.644, 0.854, -0.055, 0.531, 0.266, 0.261, tone(color, 0.448));
      if (sport) {
        for (const x of [0.541, 0.803])
          k.rod([x * side, 0.857, 0.076], [x * side, 0.857, 0.109], 0.111, 0xff3224, light, 12);
      } else {
        k.box(side * 0.646, 0.884, 0.082, 0.495, 0.146, 0.047, 0xef1d1d, light);
        k.box(side * 0.685, 0.768, 0.079, 0.427, 0.072, 0.036, 0xc91f22, light);
        k.box(side * 0.518, 0.788, 0.108, 0.147, 0.046, 0.034, 0xffdac9);
        if (van) k.box(side * 0.832, 1.006, -0.093, 0.15, 0.227, 0.191, 0xf62122, light);
      }
      k.box(side * 0.761, 0.47, 0.047, 0.202, 0.051, 0.024, 0xb41f28);
      if (side === 1 || sport) {
        k.rod([side * 0.583, 0.322, -0.228], [side * 0.583, 0.322, 0.064], 0.081, iron, Fx.chrome, 8);
        k.rod([side * 0.583, 0.322, 0.063], [side * 0.583, 0.322, 0.071], 0.059, rubber, Fx.paint, 8);
      }
    }
  });
}
export function car(k: Kit, color: number, van: boolean, taxi: boolean, parked = false, tag = color % 8) {
  const sport = tag === 2 || tag === 7;
  const hatch = tag === 4 || tag === 1;
  const roof = van && tag === 6 ? cream : color;
  const shoulder = van ? 1.086 : sport ? 0.956 : 1.031;
  const roofline = van ? 1.993 : sport ? 1.344 : hatch ? 1.648 : 1.547;
  const rearWindow = van ? 2.062 : hatch ? 1.986 : sport ? 1.634 : 1.576;
  const topRear = van ? 1.957 : hatch ? 1.662 : sport ? 0.676 : 0.991;
  const frontWindow = van ? -1.712 : sport ? -1.258 : -1.187;
  const topFront = van ? -1.326 : sport ? -0.368 : -0.661;
  body(
    k,
    color,
    [
      [0.283, 0.863, -2.083, 2.081],
      [0.442, 0.958, -2.203, 2.194],
      [0.688, 0.966, -2.262, 2.263],
      [0.941, 0.964, -2.216, 2.211],
      [shoulder, 0.913, frontWindow, rearWindow],
      [shoulder + 0.036, 0.912, frontWindow + 0.016, rearWindow - 0.013],
      [roofline, 0.778, topFront, topRear],
      [roofline + 0.103, 0.724, topFront + 0.083, topRear - 0.083],
    ],
    roof,
    parked,
  );
  nose(k, color, van, parked, tag, sport);
  rear(k, color, van, parked, tag, sport);
  if (taxi) {
    for (const side of [-1, 1]) {
      k.box(side * 0.969, 0.723, 0, 0.033, 0.193, 3.879, cream);
      for (let i = 0; i < 9; i++)
        k.box(side * 0.989, 0.738 + ((i % 2) - 0.5) * 0.062, 0.134 * (i - 4), 0.019, 0.084, 0.074, rubber);
    }
    k.box(0, 1.819, 0.167, 0.785, 0.227, 0.274, 0xffc63c, Fx.lamp);
    k.front(0, 1.818, 0.317, 0.746, 0.212, cream, Fx.poster + 10);
  }
  if (van || hatch) {
    for (const sign of [-1, 1])
      k.box(0.554 * sign, roofline + 0.145, 0.164, 0.051, 0.069, van ? 2.831 : 1.439, iron, Fx.chrome);
    k.box(0, roofline + 0.063, topRear - 0.011, 1.56, 0.094, 0.486, color, Fx.lacquer);
    k.box(0, roofline + 0.013, topRear + 0.238, 0.63, 0.061, 0.072, 0xf33222, parked ? Fx.paint : Fx.tail);
    k.box(
      0.147,
      shoulder + 0.117,
      rearWindow - (van ? 0.011 : 0.047),
      0.733,
      0.038,
      0.052,
      rubber,
      Fx.paint,
      0,
      0,
      0.137,
    );
  } else if (sport) {
    for (const side of [-1, 1]) k.box(side * 0.598, 1.069, 1.914, 0.063, 0.227, 0.172, rubber);
    k.box(0, 1.18, 1.964, 1.618, 0.047, 0.221, iron, Fx.lacquer, 0.062);
  }
}

function turnDirection(c: Car) {
  const { index, route, u } = c;
  const onto = u < 8 ? index : (index + 1) % route.length;
  const next = route[onto],
    from = route[(onto + route.length - 1) % route.length];
  const side = from.dx * next.dz - from.dz * next.dx;
  if (onto === index || from.length - u < 31) return side;
  return 0;
}

export class TrafficDetails {
  private rims: T.InstancedMesh;
  private lamps: T.InstancedMesh;
  private item = new T.Matrix4();
  private placement = new T.Matrix4();
  constructor(view: View) {
    const k = new Kit();
    spokes(k, 0, 0, 0);
    this.rims = new T.InstancedMesh(k.build(), view.material, 356);
    k.box(0, 0, 0, 0.159, 0.103, 0.036, 0xff9416, Fx.neon);
    this.lamps = new T.InstancedMesh(k.build(), view.material, 184);
    for (const mesh of [this.lamps, this.rims]) {
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.frustumCulled = false;
      view.scene.add(mesh);
    }
  }
  reset() {
    this.lamps.count = this.rims.count = 0;
  }
  add(car: Car, d: number, t: number) {
    if (d > 93) return;
    const bus = car.bus;
    const blink = turnDirection(car);
    if (!blink && d > 47) return;
    const matrix = this.item.compose(car.model.position, car.model.quaternion, car.model.scale);
    const placement = this.placement;
    if (d < 47 && this.rims.count + 4 <= this.rims.instanceMatrix.count) {
      const size = bus ? 0.428 : radius;
      for (const x of [-1, 1])
        for (const z of [-1, 1]) {
          placement.makeRotationX(-car.travel / size);
          placement.setPosition(x * (bus ? 1.284 : 1.027), size, z * (bus ? 2.217 : wheelbase));
          this.rims.setMatrixAt(this.rims.count++, placement.premultiply(matrix));
        }
    }
    if (blink && (t * 1.426 + car.cruise) % 1 < 0.511 && this.lamps.count + 2 <= this.lamps.instanceMatrix.count) {
      for (const z of [-1, 1]) {
        placement.makeScale(bus ? 1.262 : 1, bus ? 1.294 : 1, 1);
        placement.setPosition(blink * (bus ? 1.011 : 0.853), bus ? 0.986 : 0.924, z * (bus ? 3.792 : 2.343));
        this.lamps.setMatrixAt(this.lamps.count++, placement.premultiply(matrix));
      }
    }
  }
  finish() {
    this.lamps.visible = this.lamps.count > 0;
    this.rims.visible = this.rims.count > 0;
    if (this.lamps.visible) this.lamps.instanceMatrix.needsUpdate = true;
    if (this.rims.visible) this.rims.instanceMatrix.needsUpdate = true;
  }
}
