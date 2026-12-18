import { Mesh, ShaderMaterial, DoubleSide } from "three";
import type { Grounds } from "./grounds";
import { Kit, Fx, type V, tone } from "./kit";
import { sodaTints } from "./soft-serve";
import { palette } from "./light";
import { person } from "./citizens";
import { mix, TAU } from "./map";
import { lunch, malt, fries } from "./diner-booth";

const { PI, sin, cos } = Math;
const { steel, ink, pearl, berry, cherry, mint, gold } = sodaTints;
const glass = (u: number, v: number): V => {
  const a = 2 * u - 1;
  return [mix(0.919, 0.808, v) * a, 1.073 + 0.633 * v - 0.058 * a ** 6, -0.919 + 0.477 * v + 0.208 * a ** 4];
};
function framework(k: Kit) {
  for (let i = 0; i < 16; i++) {
    for (const v of [0, 1]) {
      k.rod(glass(i / 16, v), glass((i + 1) / 16, v), 0.031, steel, Fx.chrome, 7, 0.031, false);
    }
  }
  for (const u of [0, 1]) {
    k.rod(glass(u, 0), glass(u, 1), 0.043, steel, Fx.chrome, 8);
    const d = 2 * u - 1;
    k.rod([d * 0.897, 1.012, -0.651], [d * 1.103, 1.188, -0.577], 0.024, steel, Fx.chrome);
    k.oval(d * 1.103, 1.206, -0.579, 0.232, 0.178, 0.103, steel, Fx.chrome, 13, 8, 0, -d * 0.34);
    k.oval(d * 1.123, 1.211, -0.539, 0.181, 0.141, 0.033, 0x59aac9, Fx.glass, 13, 6, 0, -d * 0.34);
    k.rod(glass(0.5 + 0.319 * d, 0.067), glass(0.369 + 0.287 * d, 0.194), 0.011, ink, Fx.rubber, 5);
    k.rod(glass(0.455 + 0.274 * d, 0.142), glass(0.264 + 0.274 * d, 0.272), 0.009, ink, Fx.rubber, 5);
  }
  k.rod([0, 1.631, -0.498], [0, 1.62, -0.369], 0.022, steel, Fx.chrome, 6);
  k.oval(0, 1.619, -0.361, 0.333, 0.142, 0.072, ink, Fx.rubber, 12, 6, 0, 0, 0, 0.471);
  k.oval(0, 1.619, -0.325, 0.293, 0.11, 0.036, mint, Fx.chrome, 12, 6, 0, 0, 0, 0.479);
}
function seats(k: Kit, c: number) {
  for (const z of [0, 0.762]) {
    k.oval(0, 0.521, z, 1.506, 0.26, 0.767, c, Fx.lacquer, 18, 8, 0, 0, 0, 0.353);
    k.oval(0, 0.905, z + 0.247, 1.503, 0.694, 0.183, c, Fx.lacquer, 19, 9, 0.118, 0, 0, 0.328);
    k.rod([-0.693, 1.237, z + 0.284], [0.693, 1.237, z + 0.284], 0.037, pearl, Fx.lacquer);
    for (let i = -5; i <= 5; i++) {
      const d = Math.abs(i) > 4 || i === 0 ? c : pearl;
      k.oval(i * 0.128, 0.94, z + 0.169, 0.143, 0.485, 0.116, d, Fx.lacquer, 7, 6, 0.118, 0, 0, 0.542);
      k.oval(i * 0.128, 0.64, z - 0.137, 0.144, 0.047, 0.517, d, Fx.lacquer, 7, 5, 0, 0, 0, 0.566);
    }
  }
  for (let i = 0; i < 4; i++)
    k.oval(
      0,
      1.102 - i * 0.016,
      1.185 + i * 0.091,
      1.536,
      0.161,
      0.131,
      i === 0 ? steel : tone(c, 0.458),
      i === 0 ? Fx.chrome : Fx.washi,
      16,
      7,
      0,
      0,
      0,
      0.512,
    );
}
function cockpit(k: Kit, c: number) {
  k.oval(0, 0.871, -0.726, 1.524, 0.431, 0.352, c, Fx.lacquer, 18, 8, 0, 0, 0, 0.419);
  k.rod([-0.751, 0.754, -0.631], [0.744, 0.754, -0.631], 0.035, pearl, Fx.chrome);
  k.box(0.219, 0.887, -0.547, 0.836, 0.173, 0.059, pearl, Fx.lacquer);
  k.box(0.071, 0.886, -0.512, 0.257, 0.127, 0.044, ink, Fx.mesh);
  k.box(0.068, 0.912, -0.484, 0.178, 0.032, 0.013, gold, Fx.lamp);
  for (const side of [-1, 1]) {
    k.rod([0.077 + 0.08 * side, 0.859, -0.489], [0.077 + 0.08 * side, 0.859, -0.467], 0.017, steel, Fx.chrome);
    k.rod([side * 0.748, 0.794, -0.067], [side * 0.685, 0.781, 0.08], 0.024, steel, Fx.chrome);
  }
  k.rod([-0.356, 0.754, -0.606], [-0.356, 1.011, -0.411], 0.046, ink, Fx.rubber);
  k.local(-0.356, 1.011, -0.411, 0, () => {
    k.pitch(0, -0.468, () => {
      k.ring(0, 0, 0, 0.221, 0.026, pearl, Fx.lacquer, 24);
      for (let j = 0; j < 3; j++) {
        const t = (TAU * j) / 3;
        k.rod([0, 0, 0], [0.22 * sin(t), -0.22 * cos(t), 0], 0.017, steel, Fx.chrome, 6);
      }
      k.rod([0, 0, -0.03], [0, 0, 0.032], 0.053, c, Fx.lacquer, 12);
    });
  });
  for (let j = -1; j <= 1; j++) {
    const x = -0.373 + 0.157 * j,
      r = j ? 0.064 : 0.097;
    k.rod([x, 0.947, -0.646], [x, 0.947, -0.487], r, steel, Fx.chrome, 13);
    k.rod([x, 0.947, -0.491], [x, 0.947, -0.474], r * 0.861, ink, Fx.rubber, 13);
    k.rod([x, 0.947, -0.469], [x + 0.42 * r, 0.947 + 0.583 * r, -0.465], 0.007, pearl, Fx.lamp, 5);
  }
}
export function interior(k: Kit, c: number, d: number) {
  framework(k);
  cockpit(k, c);
  seats(k, d < 0 ? cherry : 0x149f9e);
  k.local(-0.356, -0.118, 0.057, 0, () => person(k, d < 0 ? 1476 : 18859, "seated"));
  if (d < 0) k.local(0.355, -0.127, 0.051, 0.025, () => person(k, 5701, "seated"));
  if (d > 0) return;
  k.local(1.36, 1.059, 0.035, PI / 2, () => {
    k.box(0, -0.046, 0, 1.263, 0.092, 0.722, steel, Fx.chrome);
    k.box(0, 0.004, 0, 1.202, 0.014, 0.679, pearl, Fx.porcelain);
    for (const s of [-1, 1]) {
      k.box(s * 0.361, -0.071, -0.477, 0.082, 0.061, 0.534, steel, Fx.chrome);
      k.rod([0.361 * s, -0.044, 0.184], [0.361 * s, -0.423, -0.372], 0.021, steel, Fx.chrome, 6);
    }
    k.local(-0.277, 0.011, 0, 0.47, () => lunch(k));
    k.local(0.318, 0.012, 0.106, -0.14, () => fries(k));
    for (const s of [-1, 1]) k.local(0.316 + s * 0.134, 0.012, -0.144, s * 1.887, () => malt(k, s > 0 ? berry : mint));
  });
}
export function windshields(g: Grounds) {
  const k = new Kit();
  for (const d of [-1, 1])
    k.local(g.x - 13.291, 0.045, g.z + 5.683 * d, d * PI * 0.5, () => {
      k.sheet(18, 5, glass, () => mint, Fx.paint, 1);
    });
  const m = new Mesh(
    k.build(),
    new ShaderMaterial({
      uniforms: g.s.view.light,
      side: DoubleSide,
      transparent: true,
      depthWrite: false,
      vertexShader: `
    varying vec3 P,N;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      P=p.xyz;
      N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
      fragmentShader:
        palette +
        `
     varying vec3 P,N;
     void main(){
       vec3 n=normalize(N);
       vec3 viewRay=normalize(P-cameraPosition);
       vec3 r=reflect(viewRay,n);
       float d=distance(P,cameraPosition);
       float rim=pow(sat(1.-abs(dot(n,viewRay))),3.);
       float spot=pow(sat(dot(r,sun)),186.)*(1.-dark);
       vec3 tint=vec3(.056,.238,.279)*(.91-.313*dark);
       vec3 sky=skyBase(r);
       vec3 color=mix(tint,sky,.229+.626*rim)+spot*vec3(1.917,1.243,.883);
       gl_FragColor=vec4(fog(color,viewRay,d,P.y),(.261+.41*rim+.327*spot)*(1.-smoothstep(47.,97.,d)));
     }`,
    }),
  );
  m.name = "Curved windshields";
  g.s.view.scene.add(m);
}
