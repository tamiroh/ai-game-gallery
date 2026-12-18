import { Group } from "three";
import { face } from "./citizens";
import { type Scenery } from "./scenery";
import { Kit, Fx, type V } from "./kit";
import { clamp, dice, type Point } from "./map";
import { skatingLeg } from "./skaters";
import { fries } from "./diner-booth";
import { sodaTints } from "./soft-serve";
import { carhopLane, hopStroke } from "./soda-sites";

const { sin, cos, sqrt, atan2, hypot } = Math;
const { pearl, steel, mint, berry, cherry, ink, soda, gold } = sodaTints;
const clothes = { pants: ink, skin: 0xef9f72, out: cherry, trim: soda };
const { x, z, w, d } = carhopLane;

function server(k: Kit) {
  k.local(0, -0.879, 0, 0, () => face(k, dice(92824), clothes.skin, 0x532535, true, false, "serve"));
  k.oval(0, 0.259, 0, 0.453, 0.544, 0.349, pearl, Fx.washi, 13, 9, 0, 0, 0, 0.68);
  k.post(0, -0.079, 0, 0.219, 0.204, soda, Fx.paint, 14, 0.213);
  k.oval(0, 0.038, 0, 0.426, 0.215, 0.349, ink, Fx.paint, 13, 7, 0, 0, 0, 0.613);
  k.post(0, 0.034, 0, 0.226, 0.053, cherry, Fx.lacquer, 12);
  k.oval(0, 0.491, 0, 0.292, 0.076, 0.263, cherry, Fx.washi, 10, 5);
  k.box(0.107, 0.351, -0.163, 0.083, 0.058, 0.023, gold, Fx.chrome, 0, -0.253);
  k.box(0, 0.246, -0.171, 0.019, 0.312, 0.011, soda);
  for (let j = 0; j < 3; j++) k.oval(-0.026, 0.192 + 0.073 * j, -0.174, 0.029, 0.028, 0.021, cherry, Fx.lacquer, 6, 4);
  for (const dir of [-1, 1]) {
    const shoulder: V = [dir * 0.184, 0.427, 0],
      elbow: V = [dir * 0.302, 0.155, -0.128],
      hand: V = [dir * 0.195, 0.147, -0.426];
    k.oval(...shoulder, 0.18, 0.178, 0.181, cherry, Fx.paint, 9, 5);
    k.rod(shoulder, elbow, 0.087, cherry, Fx.washi, 9, 0.063);
    k.rod([dir * 0.253, 0.299, -0.086], [dir * 0.27, 0.267, -0.106], 0.086, pearl, Fx.paint, 8, 0.077);
    k.oval(...elbow, 0.146, 0.146, 0.146, cherry, Fx.washi, 8, 5);
    k.rod(elbow, hand, 0.068, clothes.skin, Fx.paint, 8, 0.052);
    k.oval(...hand, 0.138, 0.115, 0.17, clothes.skin, Fx.paint, 9, 6);
  }
}
function order(k: Kit) {
  k.oval(0, 0, 0, 0.838, 0.056, 0.473, steel, Fx.chrome, 19, 7, 0, 0, 0, 0.413);
  k.oval(0, 0.026, 0, 0.816, 0.027, 0.439, cherry, Fx.lacquer, 19, 6, 0, 0, 0, 0.396);
  k.local(0, 0.044, 0, 0, () => fries(k));
  for (const d of [-1, 1]) {
    const x = 0.276 * d,
      c = d > 0 ? berry : mint;
    k.post(x, 0.046, 0, 0.076, 0.231, c, Fx.lacquer, 12, 0.107);
    k.post(x, 0.129, 0, 0.092, 0.043, pearl, Fx.paint, 12, 0.095);
    k.post(x, 0.271, 0, 0.112, 0.039, pearl, Fx.lacquer, 12, 0.093);
    k.rod([x, 0.302, 0], [x + 0.067 * d, 0.461, 0.013], 0.012, cherry, Fx.paint, 7);
  }
}
function route(a: number, h: number, bend: number) {
  const s = sin(a),
    c = cos(a),
    u = sin(h),
    v = cos(h);
  const shift = 0.5 * bend * (1 + s * u + c * v);
  const turn = 0.5 * bend * (c * u - s * v);
  return { x: x + w * s + shift * u, z: z + d * c + shift * v, yaw: atan2(-w * c - turn * u, d * s - turn * v) };
}
export function carhop(s: Scenery) {
  const v = s.view,
    root = new Group(),
    k = new Kit();
  root.name = "Skating server";
  v.scene.add(root);
  server(k);
  const body = v.mesh(k, root);
  body.name = "Carhop";
  const left = skatingLeg(s, k, root, body, 1, clothes, false);
  const right = skatingLeg(s, k, root, body, -1, clothes, false);
  order(k);
  const tray = v.mesh(k, root);
  tray.name = "Soda tray";
  let last = -1;
  let bend = 0;
  let detour = 1;
  let bearing = 0;
  return (t: number, p: Point) => {
    const eye = v.camera.position;
    root.visible = (x - eye.x) ** 2 + (z - eye.z) ** 2 + eye.y ** 2 < 103 ** 2;
    if (!root.visible) return;
    const dx = p.x - x,
      dz = p.z - z;
    const h = atan2(dx / w, dz / d);
    const scale = hypot(dx / w, dz / d);
    const diff = hypot(dx - w * sin(h), dz - d * cos(h));
    if (t < last || t - last > 0.411 || diff > 0.17) detour = scale >= 1 ? -1 : 1;
    const target = detour * clamp(1.282 - 0.68 * diff, 0, 1.282);
    const alpha = t < last || t - last > 0.411 ? 1 : 1 - Math.exp(-8 * (t - last));
    bend += (target - bend) * alpha;
    bearing += alpha * atan2(sin(h - bearing), cos(h - bearing));
    last = t;
    const { angle, stride, force } = hopStroke(t);
    const pos = route(angle, bearing, bend);
    const yaw = pos.yaw;
    const lean = 0.066 + 0.201 * sin(angle) ** 2;
    root.position.set(pos.x, 0.046, pos.z);
    root.rotation.y = yaw;
    body.position.set(-0.343 * lean + 0.051 * force * cos(stride), 0.898 + 0.019 * cos(2 * stride), 0);
    body.rotation.set(
      -0.067 - 0.047 * force,
      0.081 * force * cos(stride + 0.536),
      lean * 0.517 + 0.039 * cos(stride),
      "ZXY",
    );
    const limit = Math.min(left.push(stride, force, 0), right.push(stride, force, 0));
    const a = body.position.y - limit;
    body.position.y -= (a + sqrt(a * a + 0.000289)) * 0.5;
    left.bend();
    right.bend();
    tray.position.set(0, 0.222, -0.484).applyQuaternion(body.quaternion).add(body.position);
    tray.rotation.set(-0.013 * force, body.rotation.y, 0.021 * sin(stride));
    v.contacts.stamp(pos.x, pos.z, yaw, 0.966, 1.284, 0.463, 0.057);
    return root.position;
  };
}
