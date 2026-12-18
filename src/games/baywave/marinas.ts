import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { marinas, southSea, swell, waterLevel } from "./water";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { landings, pierFloor, pierPoint, type Landing } from "./pier-access";
import { lifering } from "./portside";
import { raisedLetters } from "./raised-letters";

const teal = 0x10aeac,
  foam = 0xd4fff2,
  coral = 0xff5c35,
  deep = 0x122e48;
export function waterScooter(k: Kit) {
  k.oval(0, 0.02, 0, 1.21, 0.641, 2.949, deep, Fx.white, 22, 10, 0.094, 0, 0, 0.684);
  k.oval(0, 0.196, -0.071, 1.321, 0.433, 3.01, cream, Fx.white, 22, 10, 0.09, 0, 0, 0.726);
  k.oval(0, 0.224, -0.067, 1.349, 0.124, 3.042, teal, Fx.white, 24, 8, 0.088, 0, 0, 0.753);
  k.oval(0, 0.36, -0.98, 1.239, 0.416, 1.277, teal, Fx.white, 22, 10, 0.182);
  k.oval(0, 0.407, -0.905, 0.941, 0.714, 1.116, teal, Fx.white, 18, 10, 0.173, 0, 0, 0.74);
  k.oval(0, 0.752, -0.711, 0.637, 0.257, 0.54, deep, Fx.glass, 14, 7, 0.17);
  k.oval(0, 0.586, 0.226, 0.526, 0.519, 1.54, teal, Fx.white, 20, 10, -0.087, 0, 0, 0.67);
  k.oval(0, 0.755, 0.435, 0.517, 0.231, 1.441, deep, Fx.rubber, 20, 10, -0.12, 0, 0, 0.63);
  k.oval(0, 0.813, 0.798, 0.533, 0.238, 0.669, coral, Fx.white, 20, 9, -0.127, 0, 0, 0.61);
  k.oval(0, 0.846, 0.855, 0.512, 0.167, 0.62, deep, Fx.rubber, 18, 10, -0.156, 0, 0, 0.533);
  k.rod([0, 0.521, -0.716], [0, 1.139, -0.477], 0.089, deep, Fx.paint, 9, 0.063);
  k.rod([-0.395, 1.135, -0.483], [0.395, 1.135, -0.483], 0.037, deep, Fx.paint, 8);
  k.oval(0, 1.136, -0.495, 0.397, 0.232, 0.245, coral, Fx.white, 16, 8);
  k.oval(0, 1.172, -0.398, 0.261, 0.108, 0.078, 0x72eeed, Fx.lamp, 12, 6, -0.527);
  for (const side of [-1, 1]) {
    const x = 0.44 * side;
    k.oval(x, 0.407, 0.297, 0.333, 0.074, 1.712, deep, Fx.rubber, 15, 8, 0.083, 0, 0, 0.49);
    k.oval(x * 1.307, 0.413, 0.181, 0.1, 0.198, 1.743, teal, Fx.white, 12, 7, 0.047);
    k.oval(x * 0.834, 0.569, -1.269, 0.334, 0.12, 0.211, 0xffea9a, Fx.lamp, 10, 6);
    k.oval(x, 0.21, 1.187, 0.181, 0.13, 0.153, coral, Fx.neon, 8, 6);
    k.rod([x * 0.59, 0.778, 0.866], [x * 0.62, 0.858, 1.259], 0.028, foam);
  }
  k.rod([-0.276, 0.858, 1.259], [0.276, 0.858, 1.259], 0.029, foam);
  k.rod([0, 0.13, 1.26], [0, 0.131, 1.523], 0.16, iron, Fx.chrome, 11);
  k.rod([0, 0.13, 1.522], [0, 0.131, 1.544], 0.122, deep, Fx.rubber, 11);
  k.box(0, 0.472, 1.136, 0.416, 0.146, 0.038, 0xff5b22, Fx.lamp);
  k.front(0, 0.531, 1.167, 0.348, 0.144, 0xffffff, Fx.sign + 24);
}
function gangway(k: Kit, p: Landing) {
  const { edge, ramp } = p;
  const at = (u: number, t: number, h = 0): V => [u, 0.027 + t * pierFloor + h, -edge - t * (ramp - edge)];
  const span = (x: number, v: number, h: number, c: number, fx: number) => {
    k.quad(at(x, 0, h), at(v, 0, h), at(v, 1, h), at(x, 1, h), c, fx);
  };
  span(-1.552, 1.552, 0, 0xae6a42, Fx.deck);
  span(1.555, -1.555, -0.218, deep, Fx.panel);
  k.box(0, 0.023, -edge + 0.112, 3.087, 0.069, 0.411, 0xbd9d74, Fx.deck);
  for (const d of [-1, 1]) {
    const x = d * 1.553;
    k.rod(at(x, 0, -0.096), at(x, 1, -0.096), 0.126, deep, Fx.paint, 6);
    k.rod(at(x, 0, 0.061), at(x, 1, 0.061), 0.064, cream, Fx.paint, 6);
    k.rod(at(x, 0, 1.096), at(x, 1, 1.096), 0.059, cream, Fx.chrome, 8);
    for (const y of [0.396, 0.711]) k.rod(at(x, 0, y), at(x, 1, y), 0.024, railColor, Fx.chrome, 5);
    for (let j = 0; j <= 4; j++) {
      k.rod(at(x, 0.25 * j, -0.121), at(x, 0.25 * j, 1.117), 0.053, teal, Fx.chrome, 6);
      k.rod(at(x, 0.25 * j, 1.081), at(x, 0.25 * j, 1.175), 0.074, 0xffefac, Fx.lamp);
    }
    span(x * 0.897 - 0.031, x * 0.897 + 0.031, 0.011, cream, Fx.marking);
  }
}
function dock(k: Kit, p: Landing) {
  const { edge, ramp, front } = p;
  const mid = (front + ramp) * 0.5,
    depth = front - ramp;
  const y = pierFloor;
  gangway(k, p);
  k.box(0, y - 0.444, -mid, 7.966, 0.581, depth, 0x66504b);
  k.box(0, y - 0.091, -mid, 8.034, 0.159, depth + 0.079, 0xb38153, Fx.deck);
  k.box(0, y + 0.017, -front, 8.043, 0.112, 0.138, cream);
  k.box(0, y + 0.024, -front + 0.209, 7.745, 0.024, 0.154, 0xffb92b, Fx.marking);
  for (const d of [-1, 1]) {
    k.post(d * 1.725, -3, -edge, 0.117, 8.612, iron);
    k.post(d * 1.725, 5.599, -edge, 0.191, 0.387, 0x86ffea, Fx.lamp, 7, 0.112);
    k.post(d * 1.725, -0.111, -edge, 0.191, 0.917, teal, Fx.lacquer);
    k.post(d * 1.725, 0.739, -edge, 0.208, 0.089, cream, Fx.lamp);
    k.rod([d * 1.725, 3.269, -edge], [d * 0.849, 4.279, -edge], 0.061, teal, Fx.chrome);
    for (const t of [front - 0.211, ramp + 0.242]) {
      const x = d * 3.794;
      k.post(x, -3.821, -t, 0.135, 4.11, teal);
      k.post(x, 0.214, -t, 0.143, 0.279, 0x84fff8, Fx.lamp);
      k.post(x, 0.494, -t, 0.19, 0.092, iron);
      k.post(x, -0.756, -t, 0.219, 0.173, coral);
    }
    for (const h of [0.503, 1.034]) {
      const a: V = [d * 3.794, y + h, -ramp - 0.242];
      k.rod(a, [d * 1.553, y + h, -ramp], 0.046, cream, Fx.chrome, 6);
      k.rod(a, [d * 3.794, y + h, -front + 0.211], 0.046, cream, Fx.chrome, 6);
    }
  }
  k.box(0, 5.079, -edge, 3.654, 1.271, 0.189, deep);
  k.front(0, 5.084, -edge + 0.111, 3.447, 1.174, 0xffffff, Fx.directory + 6);
  k.box(0, 5.72, -edge, 3.692, 0.106, 0.231, teal, Fx.neon);
  k.local(0, 5.079, -edge - 0.123, Math.PI, () => k.front(0, 0, 0, 3.447, 1.174, 0xffffff, Fx.directory + 6));
  k.box(0, 4.283, -edge, 3.802, 0.459, 0.174, 0x10475d, Fx.paint);
}
function mooring(k: Kit, p: Landing) {
  const { edge, front, ramp } = p;
  const name = marinas[p.i].name.toUpperCase();
  for (const a of [0, Math.PI])
    k.local(0, 4.283, -edge, a, () => {
      raisedLetters(k, name, 0, 0, 0.119, Math.min(0.229, 3.376 / name.length), cream, 1, Fx.lamp);
    });
  for (const d of [-1, 1]) {
    for (const u of [1.519, 3.116]) {
      k.post(u * d, pierFloor, -front + 0.23, 0.117, 0.231, iron, Fx.chrome);
      k.box(u * d, pierFloor + 0.218, -front + 0.23, 0.397, 0.091, 0.177, deep, Fx.chrome);
      k.rod([u * d, pierFloor - 0.26, -front], [u * d, pierFloor - 0.26, -front - 0.143], 0.302, deep, Fx.rubber, 12);
    }
    for (let i = 0; i < 5; i++) {
      const a = ramp + 0.431 + i * 0.612;
      k.post(4.089 * d, pierFloor - 0.843, -a, 0.146, 0.714, i % 2 ? teal : cream, Fx.porcelain, 9);
    }
    k.local(2.879 * d, pierFloor + 0.676, -ramp + 0.045, 0, () => lifering(k, 0, 0, 0, 0.337));
  }
}
function perimeter(s: Scenery, p: Landing) {
  const { edge, ramp, front } = p;
  const wall = (u: number, t: number, w: number, d: number, h: number, base = pierFloor) => {
    const { x, z } = pierPoint(p, t, u);
    s.city.solid(x, z, p.dx ? d : w, p.dx ? w : d, h, base);
  };
  wall(0, front, 8.076, 0.171, 0.603);
  for (const d of [-1, 1]) {
    wall(1.725 * d, edge, 0.37, 0.37, 5.74, 0);
    wall(1.564 * d, (edge + ramp) * 0.5, 0.137, ramp - edge + 0.348, 1.842);
    wall(2.761 * d, ramp, 2.457, 0.229, 1.146);
    wall(3.844 * d, (ramp + front) * 0.5, 0.344, front - ramp, 1.22);
  }
}
function buoy(k: Kit, x: number, z: number, to: V | null) {
  k.post(x, waterLevel - 0.17, z, 0.382, 0.42, coral, Fx.white, 9, 0.254);
  k.post(x, waterLevel + 0.25, z, 0.143, 0.617, cream);
  k.post(x, waterLevel + 0.73, z, 0.17, 0.325, 0xff7135, Fx.lamp);
  if (to) k.rod([x, waterLevel + 0.123, z], to, 0.04, coral, Fx.paint, 4, 0.04, false);
}
export function docks(s: Scenery) {
  const { kit: k } = s;
  const parked: T.Mesh[] = [];
  const body = new Kit();
  waterScooter(body);
  const model = body.mesh(s.view.material);
  for (const p of landings) {
    const { x, z, berth, heading } = marinas[p.i];
    k.local(x, 0, z, -heading, () => dock(k, p));
    perimeter(s, p);
    s.detail(x, z, 113, (k) => k.local(x, 0, z, -heading, () => mooring(k, p)));
    const glow = pierPoint(p, p.ramp);
    s.view.lamps.lamp(glow.x, glow.z, 8.48, 0xbaffec, 0.652);
    const jet = model.clone();
    jet.position.set(berth.x, waterLevel + 0.154, berth.z);
    jet.rotation.order = "YXZ";
    jet.rotation.y = -heading;
    s.view.scene.add(jet);
    parked.push(jet);
    s.flush(508);
  }
  for (let i = 0; i < 12; i++) {
    const x = 15 + i * 12;
    buoy(k, x, 317, [x + 12, waterLevel + 0.123, 317]);
    if (i < 4) buoy(k, x, -749, [x + 12, waterLevel + 0.123, -749]);
  }
  for (let i = 0; i < 9; i++) buoy(k, 161, 317 + i * 12, [161, waterLevel + 0.123, 329 + i * 12]);
  for (let i = 0; i < 3; i++) buoy(k, 161, 425 + i * 12, [161, waterLevel + 0.123, 437 + i * 12]);
  for (let i = 0; i < 22; i++) buoy(k, 161 - i * 12, 461, [149 - i * 12, waterLevel + 0.123, 461]);
  for (const x of [362, 384]) {
    for (const z of [426, 460]) {
      k.post(x, -3.37, z, 0.367, 4.821, cream);
      k.post(x, 0.743, z, 0.472, 0.724, x < 373 ? 0xfc5d32 : 0x3cfa93, Fx.neon);
      k.post(x, 1.467, z, 0.474, 0.633, iron, Fx.paint, 8, 0.03);
    }
  }
  for (let i = 0; i < 79; i++) {
    const x = (i / 78) * (southSea.east - southSea.west) + southSea.west;
    buoy(k, x, southSea.limit + 2, null);
  }
  for (let z = 646; z < 898; z += 36) {
    for (const x of [southSea.west - 2, southSea.east + 2]) buoy(k, x, z, null);
  }
  for (let x = 1175; x < southSea.east; x += 64) buoy(k, x, southSea.north - 2, null);
  for (let z = southSea.north; z < southSea.limit; z += 64) buoy(k, southSea.east + 1, z, null);
  s.flush();
  return (time: number, current: number) => {
    parked.forEach((jet, i) => {
      jet.visible = current < 0 && jet.position.distanceToSquared(s.view.camera.position) < 326 ** 2;
      jet.position.y =
        waterLevel + 0.137 + swell(jet.position.x, jet.position.z, time) + 0.078 * Math.sin(time * 1.873 + i * 4.371);
      jet.rotation.z = 0.073 * Math.sin(time * 1.474 + i * 3.912);
      jet.rotation.x = 0.043 * Math.sin(time * 1.936 + i);
    });
  };
}
