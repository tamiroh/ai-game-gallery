import * as T from "three";
import { approach, clamp, mix, smooth, TAU, wrap } from "./map";
import { dogPose, dogYard } from "./dog-course";
import { dogYardStage } from "./dog-yard";
import { Fx, Kit, type V } from "./kit";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const { sin, cos, atan2, abs, hypot, PI } = Math;
const gold = 0xc97632,
  honey = 0xecac5f,
  shoe = 0xffe1a1,
  dark = 0x332932,
  mask = 0x473439,
  black = 0x191a25;
const vest = 0xff6c1e,
  navy = 0x153252,
  silk = 0xfff4d3;

function snout(k: Kit) {
  k.oval(0, 0.018, 0, 0.427, 0.386, 0.406, gold, Fx.paint, 16, 10);
  k.oval(0, 0.107, -0.027, 0.369, 0.228, 0.367, dark, Fx.paint, 14, 8);
  for (const d of [-1, 1]) {
    const x = 0.132 * d;
    k.oval(x, 0.217, -0.041, 0.191, 0.352, 0.142, dark, Fx.paint, 11, 8, -0.29, 0, -d * 0.262, 0.812);
    const a: V = [d * 0.067, 0.184, 0.071],
      b: V = [d * 0.231, 0.197, 0.042],
      c: V = [d * 0.184, 0.449, -0.108],
      f: V = [d * 0.147, 0.109, -0.194];
    const face = (a: V, b: V, c: V, color: number) => {
      k.tri(a, b, c, color);
      k.tri(b, a, c, color);
    };
    face(a, b, c, dark);
    face(a, c, f, dark);
    face(f, c, b, mask);
    face([d * 0.096, 0.206, 0.077], [d * 0.208, 0.214, 0.052], [d * 0.176, 0.37, -0.042], 0xd78967);
    k.oval(d * 0.148, -0.043, 0.076, 0.144, 0.18, 0.202, honey, Fx.paint, 12, 7, 0, -d * 0.326);
    k.oval(d * 0.091, 0.033, 0.153, 0.147, 0.149, 0.103, dark, Fx.paint, 12, 7, 0.084, d * 0.433);
    k.oval(d * 0.109, 0.115, 0.154, 0.103, 0.052, 0.054, honey, Fx.paint, 10, 6, 0, d * 0.384, -d * 0.237);
    k.oval(d * 0.128, -0.103, 0.161, 0.127, 0.101, 0.095, shoe, Fx.paint, 10, 5, 0.084, d * 0.325);
  }
  k.oval(0, 0.071, 0.169, 0.052, 0.131, 0.084, honey, Fx.paint, 11, 6, -0.371);
  k.oval(0, -0.031, 0.21, 0.225, 0.168, 0.262, mask, Fx.paint, 12, 8, 0.242);
  k.oval(0, -0.112, 0.241, 0.218, 0.117, 0.195, black, Fx.paint, 12, 7);
  for (const d of [-1, 1]) k.oval(d * 0.047, -0.078, 0.261, 0.148, 0.119, 0.18, mask, Fx.paint, 10, 6);
  k.oval(0, -0.026, 0.333, 0.151, 0.086, 0.089, black, Fx.rubber, 12, 8, 0.15, 0, 0, 0.726);
  k.oval(-0.019, -0.007, 0.368, 0.049, 0.013, 0.018, 0xccccbc, Fx.chrome, 7, 4);
}
function eyes(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 0.105;
    k.oval(x, 0, 0.188, 0.092, 0.104, 0.065, black, Fx.paint, 12, 7, 0, d * 0.441);
    k.oval(x, 0, 0.199, 0.069, 0.083, 0.046, 0xae6321, Fx.lacquer, 12, 7, 0, d * 0.441);
    k.oval(d * 0.101, 0.007, 0.211, 0.051, 0.071, 0.032, black, Fx.paint, 10, 7);
    k.oval(d * 0.101 - 0.013, 0.025, 0.227, 0.02, 0.02, 0.013, silk, Fx.lamp, 8, 5);
  }
}
function mantle(k: Kit) {
  k.oval(0, 0, -0.017, 0.416, 0.483, 0.941, gold, Fx.paint, 15, 9, -0.069);
  k.oval(0, 0.08, -0.148, 0.414, 0.37, 0.715, dark, Fx.paint, 12, 9, -0.089);
  k.oval(0, -0.016, 0.252, 0.457, 0.56, 0.478, gold, Fx.paint, 12, 8, 0.12);
  k.oval(0, 0.031, 0.373, 0.344, 0.472, 0.223, honey, Fx.paint, 12, 7, 0.219);
  k.oval(0, 0.149, 0.076, 0.491, 0.277, 0.632, vest, Fx.lacquer, 15, 9, -0.152, 0, 0, 0.618);
  k.oval(0, 0.151, 0.136, 0.496, 0.283, 0.071, silk, Fx.white, 15, 9, -0.152, 0, 0, 0.589);
  k.oval(0, 0.125, -0.183, 0.455, 0.257, 0.086, navy, Fx.rubber, 13, 9, -0.152);
  for (const d of [-1, 1]) {
    k.box(d * 0.21, 0.021, 0.059, 0.057, 0.316, 0.441, vest, Fx.paint);
    k.box(d * 0.231, 0.032, 0.06, 0.038, 0.174, 0.297, navy, Fx.paint);
    k.box(d * 0.252, 0.028, 0.021, 0.014, 0.114, 0.039, silk, Fx.white);
    k.box(d * 0.254, 0.028, 0.021, 0.012, 0.041, 0.121, silk, Fx.white);
    k.box(d * 0.239, 0.011, 0.161, 0.026, 0.26, 0.048, 0xffff4f, Fx.white);
    k.rod([d * 0.175, 0.013, -0.161], [d * 0.148, -0.196, -0.139], 0.035, navy, Fx.rubber, 6);
    k.rod([d * 0.158, 0.179, 0.324], [d * 0.136, 0.049, 0.441], 0.039, vest, Fx.paint, 7);
  }
  k.rod([0, 0.256, -0.103], [0, 0.332, -0.045], 0.027, navy, Fx.rubber, 7);
  k.rod([0, 0.332, -0.045], [0, 0.343, 0.129], 0.027, navy, Fx.rubber, 7);
  k.rod([0, 0.343, 0.129], [0, 0.239, 0.231], 0.027, navy, Fx.rubber, 7);
}

function limbs(s: Scenery, body: T.Object3D, k: Kit) {
  const high = 0.317,
    low = 0.316;
  return [-1, 1].flatMap((d) =>
    [-1, 1].map((side) => {
      const front = d === 1;
      const z = d * (front ? 0.298 : 0.31),
        x = (front ? 0.164 : 0.142) * side;
      k.oval(
        0,
        -0.061,
        0,
        front ? 0.158 : 0.221,
        front ? 0.223 : 0.319,
        front ? 0.178 : 0.266,
        front ? gold : dark,
        Fx.paint,
        11,
        7,
      );
      k.rod([0, -0.094, 0], [0, -high, 0], front ? 0.073 : 0.086, gold, Fx.paint, 9, 0.054);
      k.oval(0, -high, 0, 0.108, 0.114, 0.119, gold, Fx.paint, 9, 5);
      const thigh = s.view.mesh(k, body);
      thigh.position.set(x, 0, z);
      const ankle: V = [0, -0.163, front ? 0.008 : -0.053];
      k.rod([0, 0, 0], ankle, 0.052, gold, Fx.paint, 8, 0.047);
      k.oval(...ankle, 0.091, 0.101, 0.098, honey, Fx.paint, 8, 5);
      k.rod(ankle, [0, -low, 0], 0.047, honey, Fx.paint, 8, 0.039);
      const leg = s.view.mesh(k, thigh);
      leg.position.y = -high;
      k.oval(0, -0.013, 0.037, 0.121, 0.099, 0.206, shoe, Fx.paint, 10, 6, 0, 0, 0, 0.718);
      k.oval(0, -0.036, 0.044, 0.116, 0.064, 0.192, dark, Fx.rubber, 9, 5);
      k.oval(0, 0.031, 0, 0.09, 0.113, 0.092, honey, Fx.paint, 8, 5);
      const paw = s.view.mesh(k, leg);
      paw.position.y = -low;
      return (yaw: number, phase: number, running: number, arc: number, bob: number) => {
        const p = (phase / TAU + (d === side ? 0.5 : 0)) % 1;
        const up = clamp((p - 0.486) / 0.514);
        const tread = p < 0.486 ? 0.5 - p / 0.486 : smooth(0, 1, up) - 0.5;
        const travel = (tread * 0.549 * running + (front ? 0.047 : -0.126)) * (1 - arc);
        const stride = mix(travel, d * 0.257, arc);
        const down = 0.603 + bob - sin(yaw) * z - 0.068 - 0.163 * running * sin(up * PI) * (1 - arc) - 0.159 * arc;
        const bend =
          -d * Math.acos(clamp((stride * stride + down * down - high * high - low * low) / (2 * high * low), -1, 1));
        const a = atan2(-stride, down) - atan2(low * sin(bend), high + low * cos(bend));
        thigh.rotation.x = a - yaw;
        leg.rotation.x = bend;
        paw.rotation.x = -a - bend + 0.154 * arc;
      };
    }),
  );
}

export function searchDog(s: Scenery) {
  dogYardStage(s);
  const { view } = s,
    k = new Kit(),
    root = new T.Group();
  view.scene.add(root);
  mantle(k);
  const body = view.mesh(k, root);
  const step = limbs(s, body, k);
  k.rod([0, 0, 0], [0, 0, 0.342], 0.198, gold, Fx.paint, 12, 0.154);
  k.rod([0, 0.023, 0.078], [0, 0.021, 0.326], 0.19, dark, Fx.paint, 11, 0.146);
  k.rod([0, 0, 0.149], [0, 0, 0.242], 0.189, navy, Fx.rubber, 13, 0.177);
  k.rod([0, 0, 0.172], [0, 0, 0.21], 0.19, 0x37d6c5, Fx.white, 13, 0.187);
  k.oval(0, -0.196, 0.173, 0.082, 0.049, 0.086, 0xffde58, Fx.chrome, 10, 6);
  const neck = view.mesh(k, body);
  neck.position.set(0, 0.107, 0.313);
  snout(k);
  const head = view.mesh(k, neck);
  head.position.z = 0.349;
  eyes(k);
  const lids = view.mesh(k, head);
  lids.position.y = 0.047;
  k.oval(0, -0.02, 0.107, 0.193, 0.079, 0.179, mask, Fx.paint, 12, 6, 0.201);
  k.oval(0, -0.033, 0.128, 0.108, 0.168, 0.054, 0xff7c65, Fx.paint, 10, 6, -0.537);
  k.oval(0, -0.092, 0.172, 0.113, 0.111, 0.041, 0xf07477, Fx.paint, 11, 8, -0.449);
  const jaw = view.mesh(k, head);
  jaw.position.set(0, -0.113, 0.134);
  let parent: T.Object3D = body;
  const tail: T.Mesh[] = [];
  for (let j = 0; j < 5; j++) {
    const r = 0.069 + 0.039 * sin(j * 0.812) - j * 0.004;
    const c = j === 4 ? honey : j === 0 ? gold : dark;
    k.oval(0, 0, -0.065, 2 * r, 2.2 * r, 0.267, c, Fx.paint, 9, 6);
    const m = view.mesh(k, parent);
    tail.push(m);
    m.position.set(0, j ? 0 : 0.093, j ? -0.121 : -0.41);
    parent = m;
  }
  const call = { id: 0, x: dogYard.x, z: dogYard.z };
  const stepSound = { id: 0, x: dogYard.x, z: dogYard.z, jump: false };
  let stride = -1,
    wasUp = false;
  let hello = -12,
    interested = false,
    looking = 0;
  function tick(sim: Simulation, dt: number, t: number) {
    const eye = view.camera.position;
    root.visible = (eye.x - dogYard.x) ** 2 + (eye.z - dogYard.z) ** 2 + (eye.y - 0.64) ** 2 < 84 ** 2;
    if (!root.visible) {
      interested = false;
      return;
    }
    const q = dogPose(t);
    const x = dogYard.x + q.x,
      z = dogYard.z + q.z;
    root.position.set(x, 0.073 + q.jump, z);
    root.rotation.y = q.yaw;
    const dx = sim.p.x - x,
      dz = sim.p.z - z,
      dist = hypot(dx, dz);
    const angle = wrap(atan2(dx, dz) - q.yaw);
    const free = sim.trip === "none" && !sim.flying && abs(sim.speed) < 7.827 && abs(angle) < 2.186;
    const notice = free ? smooth(6.867, 2.13, dist) * (1 - q.sniff) * (1 - q.arc) : 0;
    if (dt) {
      const beat = Math.floor(q.stride / PI);
      const inAir = q.jump > 0.061;
      if (!inAir && (wasUp || (q.speed > 0.692 && stride !== beat))) {
        stepSound.id++;
        stepSound.x = x;
        stepSound.z = z;
        stepSound.jump = wasUp;
      }
      wasUp = inAir;
      stride = beat;
      looking = approach(looking, notice, 9.127, dt);
      if (sim.trip !== "none" || sim.flying || hypot(sim.p.x - call.x, sim.p.z - call.z) > 8.109) interested = false;
      if (free && q.stance > 0.612 && dist < 5.047 && !interested) {
        if (t - hello > 10.991) {
          hello = t;
          call.x = x;
          call.z = z;
          call.id++;
        }
        interested = true;
      }
    }
    const bark = sin(PI * clamp((t - hello) / 0.386));
    const run = smooth(0.146, 3.185, q.speed);
    const gait = run * (1 - q.arc);
    const bob = gait * (-0.017 - 0.024 * cos(2 * q.stride)) + 0.012 * sin(t * 3.121) * (1 - run) - q.sniff * 0.038;
    const pitch = q.lean + 0.106 * q.sniff + 0.034 * gait * sin(q.stride);
    body.position.y = 0.603 + bob;
    body.rotation.x = pitch;
    for (const leg of step) leg(pitch, q.stride, run, q.arc, bob);
    const wiggle = 0.064 * sin(t * 13.362) + 0.041 * cos(t * 19.531);
    const nod = q.sniff * (1.047 + wiggle * 0.62) - 0.081 * gait * sin(q.stride);
    neck.rotation.x = -0.792 + nod - 0.112 * looking;
    const lookUp = -atan2(0.671, dist) * looking;
    const turn =
      clamp(angle * looking, -1.031, 1.031) + q.sniff * (0.179 * sin(t * 6.491)) - 0.076 * gait * sin(q.stride);
    head.rotation.set(
      0.112 + 0.191 * q.sniff - 0.206 * bark + lookUp - neck.rotation.x - pitch * 0.64,
      turn,
      0.043 * sin(t * 3.523) + 0.137 * looking,
      "YXZ",
    );
    lids.scale.y = 0.082 + 0.918 * smooth(0.998, 0.974, cos(2.16 * t + 0.934 * sin(t * 1.44)));
    jaw.rotation.x = 0.161 + 0.342 * bark + 0.071 * sin(t * 14.38);
    jaw.scale.y = 1 - 0.69 * q.sniff;
    for (const [i, m] of tail.entries()) {
      const wag = sin(t * 10.214 - i * 0.582);
      m.rotation.y = wag * (i ? 0.126 : 0.261) * (1.151 + 0.852 * looking);
      m.rotation.x = i === 0 ? -0.528 + 0.237 * run + 0.373 * looking : 0.153 + 0.052 * sin(t * 6.116 - i * 0.612);
    }
    const power = smooth(1.684, 0.046, q.jump);
    view.contacts.stamp(x, z, -q.yaw, 1.061, 1.684, 0.416 * power, 0.054);
  }
  return { tick, call, stepSound };
}
