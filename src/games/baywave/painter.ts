import * as T from "three";
import { limb } from "./limb";
import { face } from "./citizens";
import { Grounds } from "./grounds";
import { Kit, Fx } from "./kit";
import { dice, smooth, TAU } from "./map";
import { cream, wood } from "./scenery";
import { works } from "./coastal-paintings";

const ink = 0x273351,
  blue = 0x1d6c88,
  yellow = 0xffc944,
  coral = 0xf14b3b;
const skin = 0xc67a50,
  hair = 0x3d2733;
const { cos, sin } = Math;
const paints = [0xeb254b, 0xffc326, 0xfff2cc, 0x0fb1a7, 0x2263bc, 0x152558, 0x813d8e];

function painter(k: Kit) {
  k.oval(0, 1.027, 0, 0.459, 0.662, 0.304, cream, Fx.paint, 10, 6, 0, 0, 0, 0.574);
  k.oval(0, 0.878, 0.012, 0.448, 0.548, 0.343, blue, Fx.paint, 10, 6, 0.039, 0, 0, 0.477);
  k.box(0, 1.132, -0.159, 0.351, 0.257, 0.044, blue, Fx.panel);
  k.box(0, 1.077, -0.189, 0.189, 0.116, 0.027, ink, Fx.panel);
  k.box(0, 1.007, 0.181, 0.419, 0.168, 0.046, blue, Fx.panel);
  for (let i = 0; i < 15; i++) {
    const a = i * 1.506;
    k.oval(
      0.147 * cos(a),
      1.007 + 0.061 * sin(a) * cos(i),
      0.207,
      0.031,
      0.046,
      0.023,
      paints[i % 7],
      Fx.paint,
      5,
      3,
      0,
      0,
      a,
    );
  }
  for (const side of [-1, 1]) {
    const x = side * 0.124;
    k.rod([x, 0.632, 0], [side * 0.151, 0.158, 0.037 * side], 0.093, ink, Fx.rubber, 8, 0.083);
    k.oval(side * 0.146, 0.123, 0.043 * side - 0.053, 0.193, 0.169, 0.336, cream, Fx.rubber, 9, 6, 0, 0, 0, 0.613);
    k.oval(side * 0.146, 0.077, 0.043 * side - 0.051, 0.204, 0.079, 0.344, ink, Fx.rubber, 8, 5, 0, 0, 0, 0.579);
    k.box(x, 1.286, -0.122, 0.072, 0.175, 0.047, blue, Fx.panel, -0.46);
    k.box(0.102 * side, 1.188, 0.126, 0.076, 0.311, 0.057, blue, Fx.panel, 0.179, 0, -side * 0.223);
    k.box(x, 1.348, 0.008, 0.077, 0.043, 0.266, blue);
    k.oval(x, 1.219, -0.178, 0.042, 0.043, 0.028, yellow, Fx.chrome, 6, 4);
  }
  k.rod([-0.178, 1.247, 0], [-0.308, 1.014, -0.122], 0.095, cream, Fx.paint, 8, 0.079);
  k.rod([-0.308, 1.014, -0.122], [-0.252, 1.131, -0.311], 0.069, skin, Fx.paint, 8, 0.047);
  k.oval(-0.265, 1.134, -0.328, 0.145, 0.126, 0.134, skin, Fx.paint, 8, 5);
  k.oval(-0.265, 1.178, -0.423, 0.401, 0.027, 0.303, wood, Fx.deck, 15, 5);
  for (const [i, c] of paints.entries()) {
    const a = (TAU * i) / 7;
    k.oval(-0.265 + 0.145 * cos(a), 1.196, -0.423 + 0.099 * sin(a), 0.057, 0.047, 0.062, c, Fx.lacquer, 7, 4);
  }
  k.oval(-0.271, 1.199, -0.431, 0.124, 0.022, 0.074, 0xfb9659, Fx.lacquer, 9, 4, 0.12);
  k.post(0, 1.319, 0, 0.142, 0.062, coral, Fx.paint, 10);
}
function portrait(k: Kit) {
  k.local(0, -1.357, 0, 0, () => face(k, dice(643), skin, hair, true, false, "stand"));
  k.oval(-0.047, 0.43, 0.037, 0.561, 0.236, 0.49, coral, Fx.paint, 14, 7, -0.132, 0.212, -0.179, 0.7);
  k.oval(0.018, 0.566, 0.026, 0.048, 0.103, 0.061, ink, Fx.paint, 6, 4, 0, 0, -0.324);
  k.post(0, 0.377, 0, 0.216, 0.054, 0x922538, Fx.paint, 16);
}
function brush(k: Kit) {
  k.oval(0, 0, 0, 0.129, 0.142, 0.13, skin, Fx.paint, 9, 5);
  k.rod([0, -0.157, 0], [0, 0.297, 0], 0.021, 0xe78324, Fx.lacquer, 8, 0.014);
  k.post(0, 0.264, 0, 0.021, 0.051, cream, Fx.chrome, 8);
  k.post(0, 0.312, 0, 0.024, 0.074, ink, Fx.paint, 8, 0.009);
  k.oval(0.052, 0.029, 0.01, 0.071, 0.091, 0.064, skin, Fx.paint, 8, 4);
}
function arm(g: Grounds, root: T.Group) {
  const kit = new Kit(),
    { view } = g.s;
  kit.post(0, 0, 0, 0.101, 1, cream, Fx.paint, 10, 0.078);
  kit.post(0, 0.612, 0, 0.091, 0.321, blue, Fx.paint, 9, 0.09);
  kit.oval(0, 0, 0, 0.211, 0.491, 0.187, cream, Fx.paint, 9, 5);
  const sleeve = view.mesh(kit, root);
  kit.post(0, 0, 0, 0.076, 1, skin, Fx.paint, 8, 0.052);
  kit.oval(0, 0.042, 0, 0.165, 0.449, 0.158, cream, Fx.paint, 8, 5);
  kit.post(0, 0.754, 0, 0.068, 0.136, yellow, Fx.chrome, 8);
  const wrist = view.mesh(kit, root);
  brush(kit);
  const pencil = view.mesh(kit, root);
  const joint = new T.Vector3(-0.204, 1.252, 0.661);
  const reach = limb(sleeve, wrist, 0.351);
  const hand = new T.Vector3(),
    dir = new T.Vector3(),
    axis = new T.Vector3(0, 1, 0);
  return (tip: T.Vector3) => {
    dir.subVectors(tip, joint).normalize();
    hand.copy(tip).addScaledVector(dir, -0.386);
    reach(joint, hand, 0.46, -1, 0.03);
    pencil.position.copy(hand);
    pencil.quaternion.setFromUnitVectors(axis, dir.subVectors(tip, hand).normalize());
  };
}

const pictureWidth = 0.984;
const pictureHeight = 0.615;
function canvas(texture: T.CanvasTexture) {
  const material = new T.ShaderMaterial({
    uniforms: {
      art: { value: texture },
      work: { value: new T.Vector2() },
      progress: { value: 0 },
      exposure: { value: 1 },
      wash: { value: 0 },
    },
    vertexShader: `
    varying vec2 tc;
    void main(){
      tc=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    varying vec2 tc;
    uniform sampler2D art;
    uniform vec2 work;
    uniform float progress,exposure,wash;
    void main(){
       vec3 source=texture2D(art,(work+mix(vec2(.005),vec2(.995),tc))/vec2(3.,2.)).rgb;
       float edge=(1.-tc.y)*11.+.096*sin(19.*tc.x)+.08*sin(74.*tc.x);
       float layer=clamp(floor(edge),0.,10.);
       float v=mix(tc.x,1.-tc.x,mod(layer,2.));
       float fuzz=.03*sin(189.*edge)+.026*cos(38.*edge);
       float stroke=smoothstep(-.068,.021,progress-layer-v+fuzz);
       float lightness=dot(source,vec3(.25,.62,.13));
       vec3 paper=vec3(.962,.919,.789)*(.849+.139*lightness);
       vec3 pigment=mix(paper,source,stroke*(1.-wash));
       gl_FragColor=vec4(pigment*exposure,1.);
    }`,
  });
  return new T.Mesh(new T.PlaneGeometry(pictureWidth, pictureHeight), material);
}

export function pleinAir(g: Grounds, texture: T.CanvasTexture, angle: number) {
  const root = new T.Group();
  root.position.set(g.x, 0.032, g.z);
  root.rotation.y = angle;
  g.s.view.scene.add(root);
  const panel = canvas(texture);
  panel.position.set(0, 1.351, 0.024);
  root.add(panel);
  const k = new Kit();
  painter(k);
  const body = g.s.view.mesh(k, root);
  body.position.set(-0.426, 0, 0.676);
  portrait(k);
  const head = g.s.view.mesh(k, root);
  head.position.set(-0.426, 1.357, 0.676);
  const reach = arm(g, root);
  const u = panel.material.uniforms;
  const tip = new T.Vector3(),
    rest = new T.Vector3(0.333, 1.128, 0.223);
  return (t: number, light: number) => {
    root.visible = g.s.view.camera.position.distanceToSquared(root.position) < 64 ** 2;
    if (!root.visible) return;
    const cycle = t % 36,
      id = Math.floor(t / 36) % works;
    const stroke = Math.min(cycle * 0.421, 10.9999),
      row = Math.floor(stroke),
      f = stroke - row;
    const phase = smooth(0.041, 0.931, f);
    const x = row % 2 === 0 ? phase : 1 - phase;
    const y =
      row +
      0.5 +
      0.086 * sin(TAU * x * 3) +
      0.053 * cos(TAU * x * 5) +
      0.5 * (smooth(0.827, 1, f) - smooth(0.16, 0, f));
    const stop = smooth(26.204, 27.637, cycle) * smooth(35.977, 34.541, cycle);
    u.work.value.set(id % 3, 1 - Math.floor(id / 3));
    u.exposure.value = light;
    u.progress.value = row + phase + (stroke >= 10.999 ? 0.182 : 0);
    u.wash.value = smooth(35.039, 35.986, cycle);
    tip.set((x - 0.5) * pictureWidth, 1.351 + (0.5 - y / 11) * pictureHeight, 0.025);
    if (cycle > 31) tip.set(-pictureWidth * 0.5, 1.351 + (0.5 - 0.053 / 11) * pictureHeight, 0.025);
    tip.lerp(rest, stop);
    reach(tip);
    head.rotation.order = "YXZ";
    head.rotation.y = -0.398 - 0.521 * tip.x - 0.521 * stop;
    head.rotation.x = -0.114 + 0.437 * (tip.y - 1.329) + 0.21 * stop;
    head.rotation.z = 0.029 * sin(0.881 * t);
  };
}
