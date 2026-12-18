import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { TAU, smooth, clamp } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";
import { lapLength, trackPose } from "./circuit";
import { surfaces } from "./light";
import { badge } from "./signs";
import { numberPlate } from "./speedway";

const lacquer = Fx.lacquer,
  carbon = 0x161727,
  ink = 0x292941,
  ivory = 0xfff4d6;
const orange = 0xff461c,
  red = 0xbd1430,
  aqua = 0x27dbce,
  gold = 0xffb531,
  titanium = 0x91a4b6;
const tireWidth = 0.351,
  axle = 0.911;
const power = (u: number, f: number) => Math.sign(u) * Math.abs(u) ** f;
const bump = (t: number, scale: number) => Math.exp((-t * t) / (scale * scale));
function chassis(k: Kit, c: number, details: boolean) {
  const stripe = c === orange ? ivory : gold;
  k.oval(0, 0.173, -0.04, 2.072, 0.183, 4.586, carbon, Fx.rubber, 20, 9, 0, 0, 0, 0.263);
  k.oval(0, 0.129, -2.17, 2.228, 0.092, 0.693, ink, lacquer, 16, 7, 0.047, 0, 0, 0.32);
  k.oval(0, 0.122, -2.29, 2.178, 0.044, 0.43, aqua, Fx.lamp, 16, 7, 0.047, 0, 0, 0.32);
  const spine = (u: number, v: number): V => {
    const z = u * 4.63 - 2.382;
    const m = (1 - Math.abs(2 * u - 1) ** 6) ** 0.391;
    const w = 0.633 * m + 0.137 * bump(z - 0.473, 0.852);
    const y = 0.227 + 0.273 * m + 0.146 * bump(z - 1.383, 0.662);
    const height = 0.101 + 0.19 * m - 0.129 * bump(z + 2.403, 0.617) - 0.176 * bump(z, 0.436);
    return [w * power(Math.sin(v * TAU), 0.633), y + height * power(Math.cos(v * TAU), 0.649), z];
  };
  k.sheet(
    details ? 52 : 24,
    details ? 36 : 18,
    spine,
    (u, v) => {
      const p = Math.abs(Math.sin(v * TAU));
      if (Math.cos(v * TAU) < -0.24) return ink;
      if (u < 0.12) return p < 0.19 ? ivory : carbon;
      if (p < 0.233 || (p > 0.361 && p < 0.467)) return stripe;
      return c;
    },
    lacquer,
    1,
  );
  k.oval(0, 0.577, 0.081, 0.881, 0.277, 1.318, carbon, Fx.rubber, 17, 10, 0, 0, 0, 0.631);
  k.oval(0, 0.958, 0.862, 0.611, 0.589, 0.726, c, lacquer, 14, 10, -0.134, 0, 0, 0.627);
  k.oval(0, 1.157, 0.921, 0.452, 0.383, 0.622, carbon, Fx.rubber, 12, 8, 0.234, 0, 0, 0.742);
  k.oval(0, 1.183, 0.871, 0.522, 0.39, 0.578, c, lacquer, 16, 10, 0.287, 0, 0, 0.658);
  k.oval(0, 1.204, 0.618, 0.398, 0.284, 0.112, carbon, Fx.rubber, 12, 8, 0.274, 0, 0, 0.725);
  k.oval(0, 0.871, 0.46, 0.674, 0.668, 0.244, ink, Fx.paint, 13, 9, 0.28, 0, 0, 0.53);
  k.sheet(
    18,
    9,
    (u, v) => {
      const z = 0.908 + u * 1.217;
      const h = 1.312 - 0.446 * u;
      return [0, h - 0.522 * v, z];
    },
    (u, v) => (v < 0.119 ? gold : u < 0.42 ? c : ivory),
    lacquer,
  );
  for (const sign of [-1, 1]) {
    const pod = (u: number, v: number): V => {
      const z = -2.396 + u * 4.623;
      const nose = bump(z + 1.424, 0.542),
        tail = bump(z - 1.424, 0.806);
      const m = (1 - Math.abs(u * 2 - 1) ** 8) ** 0.312;
      const base = 0.352 + 0.093 * nose + 0.102 * tail + 0.081 * bump(z, 0.834);
      const w = (0.344 + 0.028 * nose + 0.072 * tail) * m;
      const top = 0.17 + 0.253 * nose + 0.297 * tail + 0.19 * bump(z - 0.061, 0.712);
      const center = 0.738 + 0.058 * nose - 0.034 * tail + 0.046 * bump(z + 2.217, 0.474);
      const x = center * sign + w * power(Math.sin(TAU * v), 0.624);
      const y = base + m * top * power(Math.cos(TAU * v), 0.623);
      const dz = z < 0 ? z + 1.42 : z - 1.453;
      const rim = Math.hypot(y - 0.376, dz);
      const uArch = smooth(0.469, 0.373, rim) * smooth(0.576, 0.771, Math.abs(x));
      return [x * (1 - 0.423 * uArch), y, z];
    };
    k.sheet(
      details ? 92 : 36,
      details ? 32 : 16,
      pod,
      (u, v) => {
        const y = Math.cos(v * TAU),
          edge = Math.sin(v * TAU) * sign;
        if (y < -0.31 || u < 0.043) return carbon;
        if (edge > 0.929 && u > 0.36 && u < 0.674) return y > 0.142 ? stripe : ink;
        if (edge < -0.8 && u > 0.187 && u < 0.51) return ink;
        if (u > 0.147 && u < 0.241 && edge < -0.382) return carbon;
        if (edge > 0.522 && edge < 0.828) return stripe;
        return c;
      },
      lacquer,
      1,
    );
    k.oval(sign * 0.917, 0.198, 0.061, 0.321, 0.137, 2.419, ink, Fx.paint, 13, 7, 0.023, 0, 0, 0.48);
    k.oval(sign * 0.976, 0.217, 0.041, 0.216, 0.034, 2.343, aqua, Fx.lamp, 12, 6, 0.023, 0, 0, 0.48);
    k.oval(sign * 0.844, 0.449, -2.093, 0.539, 0.247, 0.564, carbon, lacquer, 12, 8, -0.518, 0, 0, 0.534);
    k.oval(sign * 0.855, 0.542, -2.111, 0.416, 0.102, 0.515, 0xb4ffff, Fx.lamp, 12, 6, -0.426, 0, 0, 0.467);
    k.oval(sign * 0.861, 0.562, -2.176, 0.431, 0.047, 0.242, ivory, Fx.lamp, 9, 5, -0.438, 0, 0, 0.638);
    k.rod([sign * 0.376, 0.765, -0.487], [sign * 0.711, 0.919, -0.539], 0.023, ink);
    k.oval(sign * 0.738, 0.942, -0.527, 0.273, 0.156, 0.183, c, lacquer, 12, 7, -0.099, sign * 0.197, 0, 0.656);
    k.oval(sign * 0.734, 0.947, -0.455, 0.221, 0.111, 0.052, titanium, Fx.chrome, 12, 6, 0, sign * 0.197, 0, 0.641);
    if (!details) continue;
    for (let j = 0; j < 4; j++) {
      const dz = j * 0.091;
      k.oval(
        sign * 0.761,
        0.841 - 0.267 * dz,
        -1.306 + dz,
        0.304,
        0.064,
        0.102,
        carbon,
        Fx.rubber,
        10,
        6,
        0.38,
        0,
        0,
        0.482,
      );
      k.oval(
        sign * 0.713,
        0.908 - 0.162 * dz,
        1.578 + dz,
        0.443,
        0.054,
        0.097,
        ink,
        Fx.chrome,
        10,
        6,
        0.469,
        0,
        0,
        0.425,
      );
    }
    for (const z of [-1.42, 1.453]) {
      k.rod([sign * 0.783, 0.38, z], [sign * 0.792, 0.38, z], 0.418, ink, Fx.rubber, 26);
      k.oval(0.997 * sign, 0.379, z - 0.451, 0.097, 0.511, 0.081, carbon, Fx.rubber, 9, 5, -0.047, 0, 0, 0.52);
    }
    k.oval(sign * 1.078, 0.499, -0.166, 0.112, 0.459, 1.131, stripe, lacquer, 12, 6, 0.095, 0, 0, 0.497);
    k.local(sign * 1.142, 0.492, -0.101, sign * Math.PI * 0.5, () => numberPlate(k, 7, 0, 0, 0, 0.291, ink));
    k.box(sign * 0.354, 1.019, 0.574, 0.073, 0.256, 0.219, ink, Fx.paint, 0.236);
    k.rod([sign * 0.338, 1.03, 0.587], [sign * 0.393, 0.862, -0.126], 0.027, ink, Fx.chrome);
  }
  k.oval(0, 0.639, -1.816, 0.526, 0.051, 0.46, carbon, lacquer, 16, 5, -0.278, 0, 0, 0.75);
  k.oval(0, 0.653, -1.856, 0.423, 0.064, 0.232, gold, Fx.lamp, 13, 5, -0.278, 0, 0, 0.771);
}
function spoiler(k: Kit, c: number, details: boolean) {
  k.oval(0, 0.459, 2.117, 2.164, 0.557, 0.223, carbon, lacquer, 18, 9, 0.074, 0, 0, 0.364);
  k.oval(0, 0.25, 2.238, 1.927, 0.277, 0.193, ink, Fx.rubber, 16, 9, 0, 0, 0, 0.464);
  k.oval(0, 0.66, 2.127, 2.167, 0.248, 0.208, c, lacquer, 18, 8, 0.133, 0, 0, 0.451);
  k.box(0, 0.523, 2.238, 1.946, 0.037, 0.041, red, Fx.lamp);
  k.box(0, 0.494, 2.254, 0.614, 0.207, 0.047, carbon);
  k.front(0, 0.472, 2.282, 0.48, 0.096, ivory, Fx.plate + 7);
  for (let j = -5; j <= 5; j++) {
    k.box(j * 0.173, 0.171, 2.174, 0.027, 0.177, 0.479, carbon, Fx.paint, -0.314);
  }
  for (const sign of [-1, 1]) {
    k.rod([sign * 0.377, 0.51, 2.103], [sign * 0.441, 1.142, 2.326], 0.056, carbon, Fx.chrome, 5);
    k.rod([sign * 0.377, 0.641, 1.885], [sign * 0.441, 1.126, 2.251], 0.036, ink, Fx.chrome, 5);
    k.oval(sign * 0.79, 0.561, 2.212, 0.557, 0.171, 0.127, 0x651832, lacquer, 11, 8, 0, 0, sign * 0.181, 0.453);
    k.oval(sign * 0.803, 0.558, 2.242, 0.471, 0.118, 0.123, 0xff2542, Fx.lamp, 11, 6, 0, 0, sign * 0.181, 0.636);
    k.oval(sign * 0.81, 0.557, 2.265, 0.348, 0.052, 0.119, 0xffb474, Fx.lamp, 9, 5, 0, 0, sign * 0.181, 0.613);
    for (let j = 0; j < 2; j++) {
      const x = sign * (0.494 + j * 0.243);
      k.rod([x, 0.319, 2.222], [x, 0.324, 2.359], 0.108, titanium, Fx.chrome, 14);
      k.rod([x, 0.323, 2.36], [x, 0.323, 2.377], 0.082, carbon, Fx.paint, 14);
      k.rod([x, 0.323, 2.379], [x, 0.323, 2.382], 0.049, aqua, Fx.lamp, 14);
    }
    k.oval(sign * 1.064, 1.108, 2.245, 0.067, 0.39, 0.517, c, lacquer, 10, 9, 0.183, 0, 0, 0.477);
    if (details) {
      for (let j = 0; j < 3; j++)
        k.box(sign * (0.597 + 0.138 * j), 0.684, 2.231, 0.067, 0.106, 0.026, ivory, Fx.paint, 0, 0, -sign * 0.395);
    }
  }
  for (let j = 0; j < 2; j++) {
    k.oval(0, 1.018 + j * 0.154, 2.174 + 0.143 * j, 2.145, 0.085, 0.297, carbon, lacquer, 16, 7, 0.31, 0, 0, 0.367);
  }
  k.oval(0, 1.224, 2.419, 2.168, 0.074, 0.113, aqua, Fx.lamp, 16, 7, 0.311, 0, 0, 0.423);
  k.box(0, 1.182, 2.474, 0.696, 0.126, 0.017, ink);
  badge(k, 0, 1.182, 2.487, 0.652, 0.113, "volt");
}

function wheel(k: Kit, sign: number, details: boolean) {
  const width = tireWidth / 2;
  const rim = (a: number, b: number, r: number, c: number, fx = Fx.paint, n = details ? 26 : 14) => {
    k.rod([a * sign, 0, 0], [b * sign, 0, 0], r, c, fx, n);
  };
  rim(-width, width, 0.376, 0x242433, Fx.rubber);
  rim(width - 0.009, width + 0.012, 0.34, ink);
  rim(width + 0.012, width + 0.023, 0.32, gold, lacquer);
  rim(width + 0.023, width + 0.027, 0.307, carbon, Fx.rubber);
  rim(width + 0.027, width + 0.036, 0.257, titanium, Fx.chrome);
  rim(width + 0.036, width + 0.041, 0.228, ink);
  if (!details) return;
  const p = (a: number, r: number, x: number): V => [(width + x) * sign, r * Math.sin(a), r * Math.cos(a)];
  for (let i = 0; i < 10; i++) {
    const a = (TAU * i) / 10;
    k.rod(p(a, 0.058, 0.111), p(a + 0.22, 0.29, 0.051), 0.028, titanium, Fx.chrome, 5, 0.013, false);
    if (i % 2 === 0) k.rod(p(a, 0.062, 0.116), p(a - 0.16, 0.29, 0.051), 0.03, ivory, lacquer, 5, 0.018, false);
    for (let j = 0; j < 3; j++)
      k.rod(
        p(a + j * 0.19, 0.375, 0.01),
        p(a + j * 0.19 + 0.038, 0.373, -0.146),
        0.009,
        0x151727,
        Fx.rubber,
        4,
        0.009,
        false,
      );
  }
  rim(width + 0.061, width + 0.129, 0.1, 0x323b51, Fx.chrome, 11);
  rim(width + 0.127, width + 0.14, 0.077, orange, lacquer, 9);
  rim(width + 0.14, width + 0.158, 0.046, ivory, Fx.chrome, 6);
}
function pilot(k: Kit, c: number, details: boolean) {
  k.oval(0, 0.784, 0.147, 0.613, 0.616, 0.439, c, Fx.paint, 15, 9, 0.209, 0, 0, 0.676);
  for (const d of [-1, 1]) {
    k.rod([d * 0.19, 0.962, 0.196], [d * 0.114, 0.711, -0.139], 0.043, ink, Fx.rubber, 5);
    k.rod([d * 0.223, 0.842, 0.14], [d * 0.282, 0.703, -0.122], 0.091, c, Fx.paint, 9, 0.077);
    k.rod([d * 0.282, 0.703, -0.122], [d * 0.163, 0.778, -0.317], 0.076, ivory, Fx.paint, 8, 0.059);
  }
  k.oval(0, 1.157, 0.158, 0.537, 0.549, 0.547, ivory, lacquer, 19, 12, -0.122, 0, 0, 0.812);
  k.oval(0, 1.212, 0.138, 0.553, 0.315, 0.576, 0x1dc9c0, lacquer, 18, 10, -0.092, 0, 0, 0.613);
  k.oval(0, 1.171, -0.011, 0.557, 0.229, 0.388, 0x164054, Fx.chrome, 18, 9, -0.092, 0, 0, 0.632);
  k.oval(0, 1.359, 0.145, 0.409, 0.145, 0.525, ivory, lacquer, 18, 9, -0.172, 0, 0, 0.746);
  if (details) {
    k.oval(0, 1.347, 0.111, 0.051, 0.194, 0.544, c, lacquer, 15, 9, -0.143, 0, 0, 0.806);
    for (const d of [-1, 1]) {
      k.rod([d * 0.271, 1.166, 0.055], [d * 0.295, 1.166, 0.055], 0.057, ink, Fx.chrome, 11);
      k.rod([d * 0.294, 1.166, 0.055], [d * 0.299, 1.166, 0.055], 0.029, aqua, Fx.lamp, 9);
    }
    k.oval(0, 1.071, 0.408, 0.231, 0.087, 0.036, ink, Fx.rubber, 11, 7, 0.172);
    for (const j of [-1, 0, 1])
      k.box(j * 0.044, 1.071, 0.429, 0.032, 0.046, 0.008, j === 0 ? ivory : aqua, Fx.paint, 0, 0, -0.302);
  }
}
function dashboard(k: Kit) {
  k.oval(0, 0.727, -0.564, 0.72, 0.34, 0.326, ink, Fx.rubber, 16, 9, -0.124, 0, 0, 0.614);
  k.oval(0, 0.787, -0.486, 0.476, 0.164, 0.211, carbon, Fx.paint, 13, 7, 0.314, 0, 0, 0.421);
  k.rod([0, 0.731, -0.563], [0, 0.798, -0.324], 0.071, ink, Fx.chrome);
  for (const d of [-1, 1]) {
    k.oval(d * 0.302, 0.811, -0.366, 0.145, 0.119, 0.489, ink, Fx.rubber, 11, 7, -0.129, d * 0.179);
    for (let j = 0; j < 3; j++)
      k.oval(d * (0.276 + 0.029 * j), 0.874, -0.432, 0.022, 0.017, 0.031, [gold, 0x7effcd, orange][j], Fx.lamp);
  }
}
function steeringWheel(k: Kit) {
  k.oval(0, 0, 0, 0.389, 0.213, 0.068, ink, Fx.rubber, 16, 8, 0, 0, 0, 0.44);
  k.oval(0, 0, 0.017, 0.213, 0.189, 0.078, 0x435260, Fx.chrome, 14, 7, 0, 0, 0, 0.701);
  k.oval(0, 0.012, 0.042, 0.202, 0.153, 0.039, carbon, Fx.paint, 14, 9, 0, 0, 0, 0.439);
  for (const d of [-1, 1]) {
    k.oval(0.192 * d, 0, 0, 0.086, 0.251, 0.091, carbon, Fx.rubber, 12, 7, 0, 0, -0.131 * d, 0.58);
    k.oval(0.209 * d, 0.026, 0.014, 0.12, 0.154, 0.142, ivory, Fx.paint, 11, 8, 0, 0, -0.274 * d, 0.65);
    k.oval(0.149 * d, 0.023, 0.032, 0.072, 0.099, 0.086, orange, Fx.paint, 11, 7, 0, 0, -0.631 * d);
    for (let i = 0; i < 3; i++) {
      k.rod(
        [d * 0.116, -0.068 + 0.042 * i, 0.038],
        [d * 0.116, -0.068 + 0.042 * i, 0.051],
        0.014,
        [red, gold, aqua][i],
        Fx.lamp,
        9,
      );
    }
  }
  badge(k, 0, -0.03, 0.064, 0.119, 0.031, "volt");
  k.box(0, -0.096, 0.039, 0.041, 0.019, 0.017, gold);
}
function stunt(k: Kit, c: number, driver = true) {
  chassis(k, c, false);
  spoiler(k, c, false);
  if (driver) pilot(k, c, false);
  for (const d of [-1, 1])
    for (const z of [-1.42, 1.453]) {
      k.local(axle * d, 0.376, z, 0, () => wheel(k, d, false));
    }
}
export function showroom(k: Kit, color = orange) {
  stunt(k, color, false);
}
function afterburner(k: Kit) {
  for (const d of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const x = d * (0.494 + i * 0.243);
      k.rod([x, 0.323, 0], [x, 0.326, 1.176], 0.073, 0x40dfff, Fx.neon, 13, 0);
      k.rod([x, 0.323, 0], [x, 0.321, 0.468], 0.092, 0xcaffff, Fx.neon, 14, 0);
    }
}
function bestGhost(s: Scenery) {
  const k = new Kit();
  stunt(k, aqua);
  const material = new T.ShaderMaterial({
    uniforms: { opacity: { value: 0 } },
    vertexShader: `varying vec3 vNormal;
    varying vec3 view;
    varying float level;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      vNormal=normalMatrix*normal;
      view=p.xyz;
      level=position.y;
    }`,
    fragmentShader: `varying vec3 vNormal;
    varying vec3 view;
    varying float level;
    uniform float opacity;
    void main(){
      float rim=pow(1.-abs(dot(normalize(view),normalize(vNormal))),1.4);
      float beam=.45+.55*sin(level*91.);
      gl_FragColor=vec4(.21+rim*.69,.86+.14*beam,1.,opacity*(.198+.673*rim+.097*beam));
    }`,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new T.Mesh(k.build(), material);
  s.view.scene.add(mesh);
  return mesh;
}

export function speedster(s: Scenery) {
  const material = surfaces(s.view.light, true);
  const car = new T.Group();
  const sprung = new T.Group();
  s.view.scene.add(car);
  car.add(sprung);
  const k = new Kit();
  const part = (parent = sprung) => {
    const mesh = k.mesh(material);
    parent.add(mesh);
    return mesh;
  };
  chassis(k, orange, true);
  spoiler(k, orange, true);
  dashboard(k);
  part();
  pilot(k, orange, true);
  const driver = part();
  const wheels: T.Mesh[] = [];
  for (const sign of [-1, 1]) {
    wheel(k, sign, true);
    const mesh = part(car);
    const other = mesh.clone();
    mesh.position.set(sign * axle, 0.376, -1.42);
    other.position.set(sign * axle, 0.376, 1.453);
    car.add(other);
    wheels.push(mesh, other);
  }
  for (const sign of [-1, 1]) {
    k.box(sign * 0.754, 0.604, 2.323, 0.468, 0.074, 0.014, 0xff4c39, Fx.neon, 0, 0, sign * 0.167);
  }
  k.box(0, 0.628, 2.291, 0.531, 0.043, 0.019, 0xff2a34, Fx.neon);
  const brake = part();
  steeringWheel(k);
  const wheelBox = part();
  wheelBox.position.set(0, 0.821, -0.344);
  for (let i = -6; i <= 6; i++) {
    k.box(i * 0.024, 0.921, -0.491, 0.019, 0.013, 0.018, i < 1 ? aqua : i < 5 ? gold : 0xff4539, Fx.lamp);
  }
  const revs = part();
  const display = Array.from({ length: 3 }, (_, column) =>
    Array.from({ length: 10 }, (_, digit) => {
      numberPlate(k, digit, (column - 1) * 0.038, 0.029, 0.065, 0.049, 0x91ffdc, Fx.lamp);
      const element = k.mesh(material);
      element.layers.disable(1);
      wheelBox.add(element);
      return element;
    }),
  );
  afterburner(k);
  const wake = part(car);
  wake.layers.disable(1);
  wake.position.z = 2.383;
  const ghost = bestGhost(s);
  const fleet = [0x14adab, 0xf42b40, 0x7486ff, 0xfccc2c, 0x3874ef, 0xff653b, 0x65ce28].map((c) => {
    stunt(k, c);
    return s.view.mesh(k);
  });
  const source = { x: 0, z: 0, pan: 0, speed: 0, distance: Infinity };
  function tick(sim: Simulation, t: number, show: boolean, photo: boolean) {
    const { trial: q, seat, racing } = sim;
    const contact = s.view.contacts;
    const eye = s.view.camera.position;
    source.distance = Infinity;
    for (let i = 0; i < fleet.length; i++) {
      const rival = fleet[i];
      rival.visible = false;
      if (racing || eye.x < 2594 || eye.z < -509 || eye.z > 630) continue;
      const d = (t * 37.149 + (i * lapLength) / fleet.length + (i % 2) * 141.49) % lapLength;
      const p = trackPose(d, Math.sin(i * 17 + d * 0.027) * 1.679 + 2.213 * Math.tanh(trackPose(d - 9).curve * 77));
      const range = (p.x - eye.x) ** 2 + (p.z - eye.z) ** 2;
      if (range > 213 ** 2) continue;
      rival.visible = true;
      rival.rotation.y = -p.yaw;
      rival.position.set(p.x, 0.043, p.z);
      contact.stamp(p.x, p.z, -p.yaw, 3.032, 5.839, 0.891, 0.092);
      if (range < source.distance) {
        source.distance = range;
        source.x = p.x;
        source.z = p.z;
        source.speed = 37.149;
        source.pan = ((p.x - eye.x) * Math.sin(p.yaw) - (p.z - eye.z) * Math.cos(p.yaw)) / Math.sqrt(range + 2);
      }
    }
    car.visible = racing && show;
    ghost.visible = false;
    if (!car.visible) return;
    const { x, z, yaw, curve } = q.pose;
    car.position.set(x, 0.046, z);
    car.rotation.y = -yaw;
    contact.stamp(x, z, -yaw, 3.041, 5.941, 0.891, 0.086);
    driver.visible = seat !== 1 || photo;
    const rumble = clamp((Math.abs(q.offset) - 6.6) * 1.46) * smooth(5, 22, q.speed);
    sprung.position.y = rumble * (0.013 + 0.013 * Math.sin(q.wheel * 4.926));
    sprung.rotation.set(q.pitch, 0, q.lean);
    brake.visible = q.braking;
    revs.visible = q.speed > 14;
    const speed = String(Math.round(q.speed * 3.6)).padStart(3, "0");
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 10; i++) display[j][i].visible = seat === 1 && Number(speed[j]) === i;
    for (const part of wheels) {
      part.rotation.order = "YXZ";
      part.rotation.x = -q.wheel / 0.376;
      if (part.position.z < 0) part.rotation.y = -clamp(curve * 3.49 + q.steer * 0.21, -0.38, 0.38);
    }
    wheelBox.rotation.set(-0.462, 0, -clamp(curve * 10.3 + q.steer * 0.533, -0.863, 0.863), "XYZ");
    wake.visible = q.boost;
    if (q.boost) wake.scale.z = 1.034 + 0.186 * Math.sin(t * 118.961) + 0.341 * Math.abs(Math.sin(t * 29.88));
    const replay = q.replay;
    if (replay && !photo) {
      const gap = Math.hypot(x - replay.x, z - replay.z);
      const fade = smooth(3.432, 7.21, gap) * smooth(213, 131, gap);
      if (fade > 0.011) {
        ghost.visible = true;
        ghost.position.set(replay.x, 0.046, replay.z);
        ghost.rotation.y = -replay.yaw;
        ghost.material.uniforms.opacity.value = fade * 0.534;
      }
    }
  }
  return { tick, source };
}
