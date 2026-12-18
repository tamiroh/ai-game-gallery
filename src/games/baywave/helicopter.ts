import type { Contacts } from "./shade";
import * as T from "three";
import { surfaces } from "./light";
import { helipads } from "./airspace";
import { Fx, Kit, type V } from "./kit";
import { TAU, clamp, smooth } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const red = 0xf3452b,
  navy = 0x183350,
  white = 0xfff1d5,
  gold = 0xffbd21,
  frame = 0x252835,
  light = 0x67fff5;
function canopy(k: Kit) {
  const heights = [
    [-2.813, 0.122, 0.136, 1.447],
    [-2.656, 0.541, 0.52, 1.487],
    [-2.338, 0.851, 0.793, 1.56],
    [-1.771, 1.012, 0.984, 1.603],
    [-1.016, 1.074, 1.105, 1.647],
    [0.394, 1.046, 1.128, 1.665],
    [1.476, 0.892, 0.972, 1.701],
    [2.064, 0.494, 0.641, 1.836],
    [2.531, 0.241, 0.284, 1.948],
  ];
  const vertex = (i: number, j: number, offset = 0): V => {
    const [z, rx, ry, y] = heights[j];
    const a = (TAU * i) / 28;
    return [Math.sin(a) * (rx + offset), y + Math.cos(a) * (ry + offset), z];
  };
  for (let i = 0; i < 28; i++) {
    const idx = i < 14 ? i : 27 - i;
    for (let j = 0; j < heights.length - 1; j++) {
      const windshield =
        (j === 0 && idx <= 9) || (j === 1 && idx <= 7) || (j === 2 && idx <= 6) || (j === 3 && idx >= 2 && idx < 8);
      const door = j === 4 && idx >= 3 && idx < 8;
      const window = j === 5 && idx >= 4 && idx < 7;
      const glass = windshield || door || window;
      const paint = idx > 10 ? navy : idx === 10 ? gold : idx > 7 || j >= 6 ? white : red;
      k.quad(
        vertex(i, j),
        vertex(i, j + 1),
        vertex(i + 1, j + 1),
        vertex(i + 1, j),
        glass ? 0x185373 : paint,
        glass ? Fx.glass : Fx.white,
      );
      if ((j === 2 && idx < 8) || (j === 3 && idx < 10) || (j === 4 && idx < 11) || (j === 5 && idx < 8)) {
        k.rod(
          vertex(i, j + 1, 0.011),
          vertex(i + 1, j + 1, 0.011),
          j === 3 ? 0.069 : 0.047,
          j === 3 ? red : frame,
          Fx.paint,
          6,
          0.046,
          false,
        );
      }
      if ((i === 0 && j < 4) || ([8, 20].includes(i) && j < 5) || ([3, 25].includes(i) && j === 4)) {
        k.rod(vertex(i, j, 0.023), vertex(i, j + 1, 0.023), 0.041, navy, Fx.paint, 6);
      }
    }
  }
  k.oval(0, 1.448, -2.811, 0.248, 0.274, 0.034, 0x285d83, Fx.glass);
  k.oval(0, 1.021, -1.981, 1.64, 0.791, 1.472, red, Fx.white, 18, 8);
  k.oval(0, 0.882, -2.508, 0.638, 0.329, 0.324, navy, Fx.paint, 10, 6);
  for (const side of [-1, 1]) {
    k.oval(0.159 * side, 0.884, -2.623, 0.193, 0.195, 0.127, cream, Fx.neon, 8, 5);
    k.box(side * 0.991, 1.236, 0.149, 0.073, 0.053, 0.269, iron, Fx.chrome);
    k.box(side * 0.925, 1.249, 0.412, 0.046, 0.047, 0.057, red);
    k.rod([side * 0.868, 2.062, -2.112], [side * 1.192, 1.678, -1.963], 0.022, navy);
    k.oval(side * 1.204, 1.674, -1.961, 0.216, 0.347, 0.134, white, Fx.chrome, 9, 5);
    for (const z of [-0.911, 0.981]) {
      k.rod([side * 0.451, 0.769, z], [side * 0.926, 0.103, z + 0.021], 0.078, navy);
      k.rod([side * 0.509, 0.701, z], [side * 0.881, 0.196, z + 0.021], 0.084, white);
    }
    k.rod([side * 0.926, 0.093, -1.686], [side * 0.926, 0.093, 1.834], 0.092, navy);
    k.rod([side * 0.926, 0.093, -1.69], [side * 0.926, 0.182, -1.94], 0.089, navy);
    k.rod([side * 0.926, 0.182, -1.94], [side * 0.926, 0.351, -2.062], 0.087, white, Fx.paint, 7, 0.068);
    k.oval(side * 0.926, 0.36, -2.071, 0.143, 0.146, 0.139, red, Fx.paint, 7, 5);
    k.box(side * 0.981, 0.399, -0.361, 0.172, 0.044, 0.786, iron, Fx.chrome);
    k.oval(side * 0.307, 2.528, 0.758, 0.634, 0.691, 2.791, red, Fx.white, 14, 8, 0, 0, 0, 0.658);
    k.oval(side * 0.325, 2.598, -0.569, 0.536, 0.361, 0.221, frame, Fx.paint, 10, 6, 0, 0, 0, 0.633);
    for (let j = -1; j <= 1; j++) k.box(side * 0.324, 2.598 + 0.091 * j, -0.679, 0.366, 0.027, 0.034, iron);
    k.rod([0.326 * side, 2.402, 1.817], [0.326 * side, 2.502, 2.476], 0.239, 0x8d92a0, Fx.chrome, 14, 0.203);
    k.rod([0.326 * side, 2.502, 2.481], [0.326 * side, 2.515, 2.492], 0.163, 0x1a1428, Fx.paint, 14);
    k.box(side * 0.832, 1.956, 1.322, 0.249, 0.171, 0.214, navy);
    k.oval(side * 0.943, 1.964, 1.311, 0.143, 0.094, 0.119, side > 0 ? 0x53ff99 : 0xff2828, Fx.neon);
  }
}
function fuselage(k: Kit) {
  canopy(k);
  k.rod([0, 1.759, 1.277], [0, 2.388, 6.692], 0.463, red, Fx.white, 14, 0.147);
  k.rod([0, 1.667, 1.87], [0, 2.349, 6.682], 0.326, white, Fx.white, 14, 0.116);
  for (let i = 0; i < 3; i++) {
    const z = 4.831 + i * 0.321;
    k.rod(
      [0, 1.76 + 0.116 * (z - 1.277), z],
      [0, 1.772 + 0.116 * (z - 1.277), z + 0.125],
      0.47 - 0.058 * (z - 1.277),
      i === 1 ? gold : white,
      Fx.white,
      14,
    );
  }
  k.box(0, 2.629, 6.578, 0.134, 1.889, 0.68, red, Fx.white, 0.439);
  k.box(0, 3.421, 6.955, 0.14, 0.156, 0.717, white, Fx.white, 0.439);
  k.oval(0, 3.576, 6.993, 0.176, 0.175, 0.244, 0xff243f, Fx.neon);
  k.rod([0, 1.762, 6.184], [0, 1.136, 6.51], 0.057, navy);
  k.box(0, 2.17, 4.829, 2.542, 0.079, 0.471, red, Fx.white, 0.134);
  for (const side of [-1, 1]) {
    k.box(side * 1.238, 2.173, 4.862, 0.112, 0.119, 0.511, white);
    k.oval(side * 1.311, 2.171, 4.87, 0.131, 0.123, 0.17, side === 1 ? 0x4fffd5 : 0xff4949, Fx.neon);
    k.local(0, 0, 0, (side * Math.PI) / 2, () => {
      k.box(-3.176 * side, 1.956, 0.234, 1.968, 0.433, 0.147, navy, Fx.paint, 0, 0, -0.117 * side);
      k.front(-3.176 * side, 1.956, 0.316, 1.934, 0.422, white, Fx.directory + 12);
    });
  }
  k.post(0, 2.682, 0.103, 0.116, 0.592, iron, Fx.chrome, 12);
  k.post(0, 2.82, 0.103, 0.274, 0.091, white, Fx.chrome, 12);
  k.post(0, 3.162, 0.103, 0.174, 0.152, iron, Fx.chrome, 12);
  k.oval(0, 3.353, 0.103, 0.356, 0.214, 0.356, red, Fx.white, 10, 6);
  k.rod([0.309, 2.54, 6.578], [0.421, 2.54, 6.578], 0.05, white, Fx.chrome);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0.103, i * Math.PI * 0.5, () => {
      k.rod([0.225, 2.822, 0], [0.083, 3.191, 0.056], 0.019, white, Fx.chrome);
    });
  }
  k.rod([-0.107, 2.54, 6.578], [0.301, 2.54, 6.578], 0.089, navy);
}

function rotor(k: Kit, small = false) {
  if (small) k.oval(0, 0.081, 0, 0.372, 0.221, 0.372, red, Fx.white, 10, 6);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0.314, 0, 0, 0.364, 0.089, 0.112, iron, Fx.chrome);
      k.box(2.914, 0.018, 0, 4.958, 0.051, 0.298, small ? white : frame, Fx.paint, 0.096);
      k.box(4.936, 0.031, 0, 0.116, 0.062, 0.302, red);
      k.box(5.376, 0.029, 0, 0.368, 0.054, 0.283, gold);
    });
  }
}
function rotorBlur(parent: T.Group) {
  const uniforms = { speed: { value: 0 } };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms,
    vertexShader: `
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 p;
      uniform float speed;
      void main(){
        float r=length(p);
        float sweep=fract(atan(p.y,p.x)*.63662);
        float streak=1.-smoothstep(.012,.389,sweep);
        float alpha=(.047+.171*streak)*(.267+.773*speed)*smoothstep(.073,.143,r);
        vec3 color=mix(vec3(.052,.071,.084),vec3(1.,.591,.067),smoothstep(.911,.957,r));
        gl_FragColor=vec4(color,alpha);
      }`,
  });
  const disc = new T.Mesh(new T.CircleGeometry(5.57, 96), material);
  disc.rotation.x = -Math.PI * 0.5;
  disc.renderOrder = 5;
  parent.add(disc);
  return uniforms.speed;
}
function landingZone(s: Scenery, pad: (typeof helipads)[number]) {
  const { px: x, pz: z, y, heading } = pad;
  const k = s.kit;
  k.local(x, y, z, -heading, () => {
    const ring = (r: number, w: number, h: number, c: number) => {
      const at = (i: number, r: number): V => [r * Math.sin((i * TAU) / 64), h, r * Math.cos((i * TAU) / 64)];
      for (let i = 0; i < 64; i++) k.quad(at(i, r), at(i, r + w), at(i + 1, r + w), at(i + 1, r), c);
    };
    k.post(0, -0.199, 0, 10.816, 0.264, 0xb1abad, Fx.concrete, 40);
    k.post(0, 0.065, 0, 9.829, 0.019, 0x426465, Fx.concrete, 40);
    ring(9.142, 0.054, 0.094, navy);
    ring(8.514, 0.247, 0.095, cream);
    ring(6.422, 0.057, 0.091, navy);
    for (const d of [-1, 1]) {
      k.local(0, 0, 0, d === 1 ? 0 : Math.PI, () => {
        k.flat(0, 0.104, 7.266, 0.103, 1.448, cream, Fx.marking);
        for (const a of [-1, 1]) {
          k.local(a * 0.376, 0, 7.562, -a * 0.763, () => k.flat(0, 0.104, 0, 0.126, 1.188, cream, Fx.marking));
          k.flat(a * 3.497, 0.103, 0, 0.172, 2.264, gold, Fx.marking);
        }
      });
    }
    ring(5.542, 0.463, 0.095, gold);
    k.flat(0, 0.092, 0, 4.978, 1.108, navy);
    for (const d of [-1, 1]) k.flat(d * 1.985, 0.093, 0, 1.087, 6.261, navy);
    k.flat(0, 0.099, 0, 4.784, 0.898, white);
    for (const d of [-1, 1]) k.flat(d * 1.985, 0.1, 0, 0.873, 6.029, white);
    for (let i = 0; i < 20; i++) {
      const a = (TAU * i) / 20;
      k.local(9.426 * Math.sin(a), 0, 9.426 * Math.cos(a), a, () => {
        k.post(0, 0.081, 0, 0.216, 0.113, navy);
        k.oval(0, 0.198, 0, 0.292, 0.164, 0.292, light, Fx.neon, 7, 4);
        k.flat(0, 0.071, 0.884, 1.078, 0.29, i % 2 ? red : white);
      });
    }
    k.local(-8.724, 0, -7.641, Math.PI * 0.317, () => {
      k.post(0, 0, 0, 0.098, 5.941, iron);
      k.post(0, 0, 0, 0.19, 0.811, red);
      k.oval(0, 5.932, 0, 0.224, 0.262, 0.224, red, Fx.neon);
      k.local(0, 5.43, 0, heading - Math.PI * 0.317 - 0.28, () => {
        for (let i = 0; i < 6; i++) {
          k.sheet(
            2,
            10,
            (u, v) => {
              const t = (i + u) / 6,
                r = 0.384 - 0.237 * t;
              return [0.391 + t * 2.511, r * Math.cos(TAU * v) - 0.436 * t * t, r * Math.sin(TAU * v)];
            },
            () => (i % 2 ? white : red),
            Fx.flag,
            2,
            1 / 6,
            1,
            i / 6,
          );
        }
        for (let i = 0; i < 4; i++) {
          const a = (i * TAU) / 4;
          k.rod([0, 0, 0], [0.391, 0.386 * Math.cos(a), 0.386 * Math.sin(a)], 0.017, white, Fx.chrome, 5);
        }
      });
      k.box(0, 2.934, 0, 4.481, 1.687, 0.256, navy);
      k.front(0, 2.96, 0.149, 4.283, 1.482, white, Fx.directory + 12);
      k.local(0, 2.96, -0.149, Math.PI, () => k.front(0, 0, 0, 4.283, 1.482, white, Fx.directory + 12));
      k.box(0, 2.112, 0.143, 4.387, 0.081, 0.194, light, Fx.lamp);
    });
    const c = Math.cos(heading),
      b = Math.sin(heading);
    s.city.solid(x - c * 8.724 + b * 7.641, z - b * 8.724 - c * 7.641, 0.456, 0.456, 5.919);
    for (const u of [-1.62, 0, 1.31]) s.city.solid(x - b * u, z + c * u, 2.154, 2.154, 2.926);
  });
  s.view.lamps.lamp(x, z, 18.871, 0x94e2fb, 1.481);
  s.flush(451);
}
function build(s: Scenery) {
  const k = new Kit(),
    root = new T.Group(),
    blades = new T.Group(),
    tail = new T.Group();
  fuselage(k);
  root.add(k.mesh(surfaces(s.view.light, true)));
  rotor(k);
  const main = s.view.mesh(k, blades);
  rotor(k, true);
  const fan = s.view.mesh(k, tail);
  blades.position.set(0, 3.269, 0.103);
  tail.position.set(0.309, 2.54, 6.58);
  tail.rotation.z = -Math.PI / 2;
  tail.scale.setScalar(0.148);
  root.add(blades, tail);
  const parked = helipads.map((pad) => {
    landingZone(s, pad);
    const model = root.clone();
    model.position.set(pad.px, pad.y + 0.094, pad.pz);
    model.rotation.y = -pad.heading;
    s.view.scene.add(model);
    return model;
  });
  const disk = rotorBlur(blades),
    small = rotorBlur(tail);
  s.view.scene.add(root);
  return { root, parked, blades, tail, disk, small, main, fan };
}
export class Helicopter {
  private parts: ReturnType<typeof build>;
  constructor(s: Scenery) {
    this.parts = build(s);
  }
  shadows(contacts: Contacts, sim: Simulation) {
    const { parked, root } = this.parts;
    for (const p of parked) {
      if (p.visible) contacts.stamp(p.position.x, p.position.z, p.rotation.y, 3.65, 7.31, 0.587, p.position.y + 0.016);
    }
    if (sim.flight && root.visible) {
      const pad = helipads[sim.flight.landing >= 0 ? sim.flight.landing : sim.flight.from];
      const weight = 1 - smooth(0.2, 13, sim.flight.altitude - pad.y);
      if (weight > 0) contacts.stamp(sim.p.x, sim.p.z, -sim.yaw, 3.77, 7.49, weight * 0.573, pad.y + 0.113);
    }
  }
  update(sim: Simulation, time: number, visible: boolean) {
    const { p, yaw, flight: f } = sim;
    const { root, parked, blades, tail, disk, small, main, fan } = this.parts;
    root.visible = !!f && visible;
    parked.forEach((model, i) => {
      const { px, pz } = helipads[i];
      const d = (px - p.x) ** 2 + (pz - p.z) ** 2;
      model.visible = d < 453 ** 2 && (!f || (f.from !== i && f.landing !== i));
    });
    if (!f) return;
    const bob = 0.137 * Math.sin(time * 2.87) * smooth(1, 23, f.altitude);
    root.position.set(p.x, f.altitude + bob, p.z);
    const pitch = f.pitch + 0.008 * Math.sin(time * 3.4) * f.power;
    root.rotation.set(pitch, -yaw, f.roll + 0.016 * Math.sin(time * 1.829) * f.power, "YXZ");
    blades.rotation.y = f.spin;
    tail.rotation.y = f.spin * 5;
    const power = clamp(f.power);
    disk.value = power;
    small.value = power;
    main.visible = power < 0.743;
    fan.visible = power < 0.46;
  }
}
