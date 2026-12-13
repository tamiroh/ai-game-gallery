import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { marinas, southSea, swell, waterLevel } from "./water";
import { cream, iron, wood, type Scenery } from "./scenery";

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
function dock(k: Kit, length: number) {
  k.box(0, -0.29, -length + 1.7, 3, 0.211, 4.95, wood, Fx.deck, -0.221);
  k.box(0, -1.212, -length - 3.16, 7.963, 0.514, 3.57, 0x66504b);
  k.box(0, -0.911, -length - 3.16, 8.014, 0.135, 3.586, 0xb38153, Fx.deck);
  k.box(0, -0.81, -length - 4.864, 8.043, 0.112, 0.138, cream);
  for (const side of [-1, 1]) {
    k.post(side * 1.725, -3, -length + 3.963, 0.102, 8.612, iron);
    k.rod([side * 1.586, 1.284, -length + 3.953], [side * 1.586, 0.234, -length - 1.39], 0.069, cream);
    k.post(side * 1.586, -1.897, -length - 1.39, 0.084, 2.17, cream);
    for (const z of [-4.643, -1.794]) {
      const x = side * 3.794;
      k.post(x, -3.821, -length + z, 0.135, 4.11, teal);
      k.post(x, 0.214, -length + z, 0.143, 0.279, 0x84fff8, Fx.lamp);
      k.post(x, 0.494, -length + z, 0.19, 0.092, iron);
      k.post(x, -0.756, -length + z, 0.219, 0.173, coral);
    }
    k.post(side * 1.725, 5.599, -length + 3.963, 0.191, 0.387, 0x86ffea, Fx.lamp, 7, 0.112);
  }
  k.box(0, 5.079, -length + 3.963, 3.58, 1.271, 0.189, deep);
  k.front(0, 5.084, -length + 4.074, 3.447, 1.174, 0xffffff, Fx.directory + 6);
  k.box(0, 5.72, -length + 3.963, 3.63, 0.106, 0.218, teal, Fx.neon);
  k.local(0, 5.079, -length + 3.84, Math.PI, () => k.front(0, 0, 0, 3.447, 1.174, 0xffffff, Fx.directory + 6));
}
function buoy(k: Kit, x: number, z: number, to: V | null) {
  k.post(x, waterLevel - 0.17, z, 0.382, 0.42, coral, Fx.white, 9, 0.254);
  k.post(x, waterLevel + 0.25, z, 0.143, 0.617, cream);
  k.post(x, waterLevel + 0.73, z, 0.17, 0.325, 0xff7135, Fx.lamp);
  if (to) k.rod([x, waterLevel + 0.123, z], to, 0.04, coral, Fx.paint, 4, 0.04, false);
}
export function docks(s: Scenery) {
  const { kit: k, city } = s;
  const parked: T.Mesh[] = [];
  const body = new Kit();
  waterScooter(body);
  const model = body.mesh(s.view.material);
  for (const m of marinas) {
    const { x, z, berth, heading } = m;
    const d = Math.hypot(x - berth.x, z - berth.z) - 6.836;
    k.local(x, 0, z, -heading, () => dock(k, d));
    for (const side of [-1, 1]) {
      const px = x + Math.sin(heading) * (d - 3.963) + Math.cos(heading) * side * 1.725;
      const pz = z - Math.cos(heading) * (d - 3.963) + Math.sin(heading) * side * 1.725;
      city.solid(px, pz, 0.22, 0.22, 3.67);
    }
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
