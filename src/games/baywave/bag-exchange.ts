import { dwell, stops, type BaggageRun } from "./baggage-run";
import { groundCrew } from "./ground-crew";
import { Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { mix, smooth, type Point } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor, type Scenery } from "./scenery";

const { PI } = Math;
const middle = (stops[0].x + stops[1].x) / 2,
  z = (stops[0].z + stops[1].z) / 2;
const ink = 0x273a55,
  amber = 0xffa826,
  red = 0xf44225,
  teal = 0x20899c;
const onTruck = 1.531,
  onBelt = 1.081,
  drop = 4.462;
function roller(g: Grounds) {
  g.draw((k) => {
    k.box(0, 0.504, 0, 1.624, 0.923, 10.743, ink, Fx.panel);
    k.box(0, 0.987, 0, 1.531, 0.118, 10.731, iron, Fx.rubber);
    for (const d of [-1, 1]) {
      k.box(d * 0.838, 0.909, 0, 0.183, 0.318, 10.891, railColor, Fx.chrome);
      k.box(d * 0.851, 0.77, 0, 0.186, 0.069, 10.741, amber, Fx.lamp);
      for (let i = -2; i <= 2; i++) {
        k.box(d * 0.826, 0.431, i * 2.219, 0.154, 0.753, 0.219, iron);
        k.box(d * 0.87, 0.521, i * 2.219, 0.083, 0.186, 0.146, cream);
      }
    }
  });
  g.solid(0, 0, 1.875, 10.771, 1.106);
  g.detail(0, 0, 84, (k) => {
    for (let i = -32; i <= 32; i++) {
      const v = i * 0.164;
      k.rod([-0.761, 1.001, v], [0.761, 1.001, v], 0.077, i % 2 ? 0x8d998e : 0xb5baa7, Fx.chrome, 10);
    }
    for (const d of [-1, 1])
      k.local(d * 0.926, 0.433, 0, (d * PI) / 2, () => {
        k.box(0, 0, 0, 2.884, 0.611, 0.079, teal, Fx.panel);
        raisedLetters(k, "TRANSFER", 0, 0.013, 0.074, 0.277, cream, 1.116);
        for (const j of [-3, 3])
          for (const h of [-1, 1]) k.box(j + h * 0.476, 0, 0.023, 0.798, 0.284, 0.034, 0xf0902c, Fx.panel);
      });
  });
}
function gantry(g: Grounds, d: number) {
  const entry = 3.056,
    exit = 11.451;
  g.draw((k) =>
    k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
      for (const side of [-1, 1]) {
        const u = side * 2.913;
        for (const v of [entry, 5.994]) {
          k.box(u, 0.147, v, 0.707, 0.334, 0.722, ink, Fx.panel);
          k.box(u, 2.317, v, 0.383, 4.462, 0.417, amber, Fx.panel);
          for (let i = 0; i < 4; i++) k.box(u, 0.522 + i * 0.25, v, 0.39, 0.128, 0.445, iron);
          k.box(u, 4.236, v, 0.445, 0.471, 0.491, ink);
        }
        k.rod([u, 3.091, 5.992], [u, 4.522, 8.348], 0.124, amber, Fx.chrome, 6);
        k.box(u, 4.645, (entry + exit) / 2, 0.414, 0.413, exit - entry + 0.446, amber, Fx.panel);
        k.box(u, 4.876, (entry + exit) / 2, 0.51, 0.097, exit - entry + 0.536, ink, Fx.panel);
        k.box(u, 4.444, (entry + exit) / 2, 0.507, 0.097, exit - entry + 0.536, ink, Fx.panel);
        k.box(u, 4.336, 9.684, 0.231, 0.078, 3.581, 0xffdf8a, Fx.lamp);
        k.post(u, 4.841, exit, 0.113, 0.388, red, Fx.lamp, 8);
      }
      k.box(0, 4.735, 3.052, 5.923, 0.378, 0.511, amber, Fx.panel);
      k.box(0, 4.544, exit, 6.427, 0.926, 0.261, ink, Fx.panel);
      k.box(0, 4.082, exit, 6.559, 0.132, 0.334, cream, Fx.lamp);
      k.box(0, 5.021, exit, 6.559, 0.109, 0.331, teal, Fx.lacquer);
    }),
  );
  for (const side of [-1, 1]) for (const v of [entry, 5.994]) g.solid(side * 2.913, d * v, 0.663, 0.669, 4.813);
  g.solid(0, d * 7.229, 6.373, 8.607, 1.119, 3.965);
  g.lamp(0, d * 8.461, 11.572, 0xffcf73, 0.692);
  g.detail(
    0,
    d * exit,
    124,
    (k) => {
      raisedLetters(k, d > 0 ? "BAG LOAD" : "BAG DROP", 0, 4.536, 0.163, 0.459, cream, 1.122, Fx.lamp);
      for (const i of [-1, 1])
        for (let j = 0; j < 3; j++)
          k.box(i * (2.354 + j * 0.271), 4.55, 0.154, 0.152, 0.518, 0.043, amber, Fx.lamp, 0, 0, i * 0.343);
    },
    d === 1 ? 0 : PI,
  );
}
function suitcase(k: Kit) {
  k.box(0, 0.222, 0, 0.753, 0.424, 0.937, red, Fx.lacquer);
  k.box(0, 0.248, 0, 0.768, 0.047, 0.951, ink, Fx.rubber);
  for (const d of [-1, 1]) {
    k.box(0, 0.221, d * 0.324, 0.783, 0.444, 0.089, cream, Fx.silk);
    for (const q of [-1, 1]) {
      k.rod([q * 0.314, 0.091, d * 0.461], [q * 0.314, 0.091, d * 0.532], 0.083, ink, Fx.rubber, 8);
      k.box(q * 0.382, 0.263, d * 0.326, 0.044, 0.133, 0.117, ink, Fx.chrome);
      k.box(q * 0.337, 0.398, d * 0.433, 0.101, 0.093, 0.103, amber, Fx.lacquer);
    }
    k.box(d * 0.399, 0.218, 0, 0.051, 0.068, 0.259, ink, Fx.rubber);
    k.box(0, 0.253, d * 0.476, 0.279, 0.081, 0.092, ink, Fx.paint);
  }
  for (const d of [-1, 1]) k.box(0.119 * d, 0.451, 0.111 * d, 0.294, 0.018, 0.126, 0xffeaa8, Fx.panel, 0, 0.12);
}
function picker(s: Scenery) {
  const k = new Kit();
  k.box(0, 0.226, 0, 5.873, 0.281, 0.337, teal, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(d * 2.704, 0.181, 0, 0.311, 0.596, 0.886, ink, Fx.panel);
    k.box(d * 2.683, -0.129, 0, 0.296, 0.082, 0.684, red, Fx.lamp);
  }
  const beam = s.view.mesh(k);
  k.box(0, 0.514, 0, 0.128, 1.018, 0.127, railColor, Fx.chrome);
  const shaft = s.view.mesh(k);
  k.box(0, 0.12, 0, 1.18, 0.243, 0.785, amber, Fx.panel);
  for (const h of [-1, 1]) {
    k.box(h * 0.287, 0.273, 0, 0.151, 0.079, 0.633, ink);
    k.box(0, 0.009, h * 0.36, 0.543, 0.107, 0.077, cream, Fx.lamp);
  }
  const head = s.view.mesh(k);
  k.box(0, -0.232, 0, 0.086, 0.463, 0.497, teal, Fx.panel);
  k.box(0, -0.413, 0, 0.097, 0.126, 0.583, iron, Fx.rubber);
  const left = s.view.mesh(k);
  const right = left.clone();
  s.view.scene.add(right);
  return { beam, head, left, right, shaft };
}

function travel(id: number, t: number) {
  const d = id ? 1 : -1,
    stop = stops[id];
  const u = t > 1 ? smooth(2, 1, t) : t < 0 ? smooth(0, -1, t) : smooth(0.337, 0.644, t);
  const lower = smooth(0.011, 0.154, t) - smooth(0.239, 0.362, t);
  const grip = smooth(0.153, 0.224, t) - smooth(0.789, 0.861, t);
  const place = smooth(0.633, 0.778, t) - smooth(0.865, 0.991, t);
  const y = 3.33 - (3.33 - onTruck - 0.444) * lower - (3.33 - onBelt - 0.444) * place;
  return { x: mix(stop.x, middle, u), z: mix(stop.z, z + drop * d, u), y, gap: 0.674 - 0.241 * grip };
}
export function transferPoint(train: BaggageRun) {
  const { stop, hold, elapsed, tow } = train;
  const t = hold > 0 ? 1 - hold / dwell : 1 + smooth(0, 2.169, elapsed - dwell);
  const pickers = [travel(0, stop === 0 ? t : 0), travel(1, stop === 1 ? 1 - t : 1)];
  const current = pickers[stop];
  if (t <= 1) {
    const at = stop ? 1 - t : t;
    const level = at < 0.163 ? onTruck : at > 0.791 ? onBelt : current.y - 0.444;
    return { pickers, x: current.x, y: level, z: current.z, yaw: 0 };
  }
  if (!stop)
    return { pickers, x: middle, z: z + drop * (2 * smooth(0.162, 8.624, elapsed - dwell) - 1), y: onBelt, yaw: 0 };
  return { pickers, x: tow[2].x, z: tow[2].z, y: onTruck, yaw: -tow[2].yaw - PI / 2 };
}
export function bagExchange(s: Scenery) {
  const g = new Grounds(s, middle, z);
  roller(g);
  for (const d of [-1, 1]) gantry(g, d);
  for (const d of [-1, 1]) groundCrew(g, d * 4.114, d * 4.737, d * 1.841);
  g.finish(343);
  const k = new Kit();
  suitcase(k);
  const bag = s.view.mesh(k);
  const arms = [picker(s), picker(s)];
  const parts = [bag, ...arms.flatMap((p) => Object.values(p))];
  return (train: BaggageRun, eye: Point) => {
    const near = (eye.x - middle) ** 2 + (eye.z - z) ** 2 < 217 ** 2;
    for (const m of parts) m.visible = near;
    if (!near) return;
    const where = transferPoint(train);
    bag.position.set(where.x, where.y, where.z);
    bag.rotation.y = where.yaw;
    for (const [id, arm] of arms.entries()) {
      const { x, y, z, gap } = where.pickers[id];
      arm.beam.position.set(middle, 4.451, z);
      arm.shaft.position.set(x, y + 0.128, z);
      arm.shaft.scale.y = 4.462 - y;
      arm.head.position.set(x, y, z);
      arm.left.position.set(x - gap, y, z);
      arm.right.position.set(x + gap, y, z);
    }
  };
}
