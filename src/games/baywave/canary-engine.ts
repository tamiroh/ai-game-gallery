import * as T from "three";
import { Fx, Kit } from "./kit";
import { TAU } from "./map";
import { metal, gear, rivets, pipe, boss } from "./wind-up";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { canary, plumage } from "./tin-canary";
import { pistonPhase } from "./canary-song";
import { singingEngine } from "./machine";
import type { Scenery } from "./scenery";

const { navy, deep, patina, linen, edge, amber, copper, brass, red } = metal;
const { PI, sin, cos } = Math;
const stroke = 0.861,
  link = 3.176,
  spacing = 4.307,
  axis = 3.126,
  bar = 2.198;
function boiler(k: Kit, d: number) {
  k.post(0, 0.221, 0, 1.76, 4.967, patina, Fx.lacquer, 24);
  k.post(0, 0.225, 0, 1.887, 0.58, deep, Fx.chrome, 24, 1.781);
  k.oval(0, 5.113, 0, 3.493, 2.574, 3.493, copper, Fx.chrome, 24, 12);
  for (const y of [0.787, 1.543, 4.615, 5.142]) k.post(0, y, 0, 1.834, 0.12, brass, Fx.chrome, 24);
  for (const y of [1.109, 4.917]) rivets(k, y, 1.761, 25, 0.097, edge);
  for (const s of [-1, 1]) {
    k.post(s * 1.049, 2, 1.528, 0.077, 1.961, brass, Fx.chrome);
    k.post(s * 1.049, 2.19, 1.528, 0.101, s < 0 ? 1.293 : 0.931, amber, Fx.lamp, 9);
    for (const y of [1.959, 3.919]) k.rod([s * 1.049, y, 1.238], [s * 1.049, y, 1.563], 0.151, copper, Fx.chrome, 9);
  }
  k.rod([0, 3.234, 1.264], [0, 3.234, 1.847], 0.952, copper, Fx.chrome, 24);
  k.rod([0, 3.234, 1.836], [0, 3.234, 1.897], 0.865, navy, Fx.lacquer, 24);
  k.rod([0, 3.234, 1.889], [0, 3.234, 1.933], 0.784, linen, Fx.lamp, 24);
  for (let i = -8; i <= 8; i++) {
    const a = i * 0.264;
    k.rod(
      [sin(a) * 0.568, 3.234 + cos(a) * 0.568, 1.941],
      [sin(a) * 0.721, 3.234 + cos(a) * 0.721, 1.941],
      0.027,
      i > 4 ? red : navy,
      Fx.paint,
      6,
    );
  }
  k.post(0, 6.016, 0, 0.654, 0.614, brass, Fx.chrome, 16, 0.496);
  k.post(0, 6.549, 0, 0.609, 0.251, red, Fx.lacquer, 16);
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 0.729 * d,
      h = 11.465 - j * 1.53;
    k.rod([0, 6.627, 0], [x, 7.311, 0], 0.269, copper, Fx.chrome, 10);
    k.post(x, 7.211, 0, 0.287, h - 7.211, brass, Fx.chrome, 12);
    k.post(x, h - 0.373, 0, 0.318, 0.151, red, Fx.lacquer, 12);
    k.rod([x, h, 0], [x, h + 0.234, 0.686], 0.29, brass, Fx.chrome, 14, 0.319);
    k.rod([x, h + 0.216, 0.628], [x, h + 0.353, 1.36], 0.316, edge, Fx.chrome, 17, 0.644);
    k.rod([x, h + 0.353, 1.36], [x, h + 0.358, 1.396], 0.583, navy, Fx.lacquer, 18);
  }
  pipe(
    k,
    [
      [d * 1.578, 3.774, 0],
      [d * 2.213, 3.842, 0],
      [d * 2.389, 4.873, 0.014],
      [d * 2.077, 5.276, 0.148],
      [d * 0.213, 5.836, 0.428],
    ],
    0.104,
    0.104,
    copper,
  );
}
function housing(k: Kit) {
  k.box(0, 0.268, 0.187, 22.217, 0.536, 6.074, navy, Fx.lacquer);
  k.box(0, 0.527, 0.201, 22.122, 0.118, 6.011, brass, Fx.chrome);
  k.box(0, 4.192, -0.231, 13.135, 7.284, 3.171, deep, Fx.lacquer);
  k.box(0, 7.652, -0.923, 13.571, 14.562, 1.297, patina, Fx.panel);
  k.box(0, 7.558, 0.519, 13.876, 0.367, 4.61, copper, Fx.chrome);
  k.box(0, 7.316, 0.524, 14.027, 0.163, 4.789, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    k.local(8.719 * d, 0, 0.072, 0, () => boiler(k, d));
    k.post(d * 6.538, 0.594, 1.037, 0.231, 13.69, brass, Fx.chrome, 14);
    k.post(d * 6.521, 13.793, 1.043, 0.314, 1.487, red, Fx.lacquer, 12, 0.184);
    k.oval(d * 6.521, 15.325, 1.043, 0.547, 0.585, 0.547, amber, Fx.lamp, 10, 7);
    for (const y of [0.616, 6.912, 7.632, 13.318]) {
      k.post(d * 6.534, y, 1.039, 0.392, 0.344, navy, Fx.lacquer, 12, 0.29);
    }
  }
  k.box(0, 14.377, -0.63, 13.914, 1.783, 2.411, deep, Fx.lacquer);
  for (const h of [13.518, 15.253]) k.box(0, h, -0.62, 14.211, 0.187, 2.653, edge, Fx.chrome);
  raisedLetters(k, "STEAM CANARIES", 0, 14.385, 0.647, 0.968, linen, 0.911, Fx.lamp);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * spacing;
    k.rod([x, axis, 1.097], [x, axis, 1.469], 1.949, navy, Fx.lacquer, 30);
    k.ring(x, axis, 1.493, 1.817, 0.056, plumage[i], Fx.lamp, 30);
    k.rod([x, axis, 1.392], [x, axis, 1.686], 0.369, copper, Fx.chrome, 12);
    for (const s of [-1, 1]) {
      k.post(x + 0.587 * s, 4.414, 1.645, 0.109, 2.861, brass, Fx.chrome, 9);
      k.box(x + 0.633 * s, 6.132, 1.812, 0.316, 2.018, 0.317, copper, Fx.chrome);
      k.post(x + s * 1.517, 5.491, 1.711, 0.187, 1.824, navy, Fx.lacquer, 11);
      k.post(x + s * 1.517, 5.763, 1.711, 0.215, 1.367, plumage[i], Fx.lamp, 10);
      k.rod([x + s * 1.517, 5.622, 1.173], [x + s * 1.517, 5.622, 1.759], 0.168, copper, Fx.chrome, 8);
    }
    k.post(x, 7.513, bar, 0.564, 0.356, navy, Fx.lacquer, 15, 0.374);
    k.rod([x, 10.662, -0.528], [x, 10.662, 0.136], 1.936, navy, Fx.lacquer, 20);
    k.ring(x, 10.662, 0.136, 1.944, 0.073, brass, Fx.chrome, 24);
    for (let j = 0; j < 14; j++) {
      const a = (j * TAU) / 14;
      star(k, x + 1.659 * sin(a), 10.662 + 1.659 * cos(a), 0.171, j % 2 ? 0.211 : 0.126, amber, Fx.lamp);
    }
  }
}
function engine(s: Scenery, k: Kit, root: T.Group, i: number) {
  const x = (i - 1) * spacing;
  const mount = new T.Group();
  root.add(mount);
  mount.position.set(x, 0, bar);
  gear(k, 2.039, 24, i === 1 ? brass : edge);
  const wheel = s.view.mesh(k, mount);
  wheel.position.set(0, axis, 1.738 - bar);
  k.rod([0, 0, -0.212], [0, stroke, -0.212], 0.143, red, Fx.lacquer, 10);
  k.rod([0, 0, -0.347], [0, 0, -0.124], 0.343, copper, Fx.chrome, 10);
  k.rod([0, stroke, -0.364], [0, stroke, 0.214], 0.179, copper, Fx.chrome, 12);
  const crank = s.view.mesh(k, mount);
  crank.position.y = axis;
  k.box(0, link * 0.5, 0, 0.207, link, 0.161, red, Fx.lacquer);
  k.box(0, link * 0.5, 0.087, 0.081, link, 0.063, edge, Fx.chrome);
  for (const y of [0, link]) k.local(0, y, 0.211, 0, () => boss(k, 0.247, deep));
  const connector = s.view.mesh(k, mount);
  k.rod([0, 0, -0.341], [0, 0, 0.119], 0.233, navy, Fx.chrome, 12);
  k.post(0, 0, 0, 0.156, 2.664, brass, Fx.chrome, 12);
  k.box(0, 0, -0.353, 1.288, 0.298, 0.437, copper, Fx.chrome);
  k.post(0, 2.433, 0, 0.488, 0.179, edge, Fx.chrome, 15, 0.945);
  k.post(0, 2.572, 0, 1.049, 0.207, plumage[i], Fx.lacquer, 22, 1.118);
  k.post(0, 2.742, 0, 1.154, 0.084, edge, Fx.chrome, 22);
  const piston = s.view.mesh(k, mount);
  const sing = canary(s, k, mount, i);
  return (t: number) => {
    const a = pistonPhase(t, i);
    wheel.rotation.z = a + (i === 1 ? PI / 24 : 0);
    crank.rotation.z = a;
    const off = -stroke * sin(a),
      y = axis + stroke * cos(a);
    connector.position.set(off, y, 0);
    connector.rotation.z = Math.asin(off / link);
    piston.position.y = y + Math.sqrt(link * link - off * off);
    sing(a, piston.position.y + 2.827);
  };
}
export function canaries(s: Scenery, parent: T.Group) {
  const k = new Kit(),
    root = new T.Group();
  root.position.set(singingEngine.x - parent.position.x, 0, singingEngine.z - parent.position.z);
  root.rotation.y = -PI * 0.5;
  parent.add(root);
  housing(k);
  s.view.mesh(k, root);
  const gauges = [-1, 1].map((d) => {
    k.rod([0, -0.172, 0], [0, 0.637, 0], 0.057, red, Fx.lacquer, 7, 0.019);
    k.rod([0, 0, -0.06], [0, 0, 0.092], 0.129, brass, Fx.chrome, 8);
    const needle = s.view.mesh(k, root);
    needle.position.set(8.719 * d, 3.234, 2.062);
    s.view.lamps.lamp(singingEngine.x - 2.33, singingEngine.z + d * 8.371, 9.867, 0xffb84f, 0.478);
    return { d, needle };
  });
  s.city.solid(singingEngine.x - 0.143, singingEngine.z, 5.943, 22.087, 9.186, 0);
  const song = plumage.map((_, i) => engine(s, k, root, i));
  const center = root.position.clone().add(parent.position);
  return (t: number) => {
    root.visible = s.view.camera.position.distanceToSquared(center) < 105 ** 2;
    if (!root.visible) return;
    for (const sing of song) sing(t);
    for (const { needle, d } of gauges)
      needle.rotation.z = 0.723 * sin(PI * t + 0.415 * d) + 0.127 * sin(5 * PI * t + d) - 0.529;
  };
}
