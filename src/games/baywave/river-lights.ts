import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { lanternPond } from "./lantern-pond";
import { TAU, dice } from "./map";
import type { Scenery } from "./scenery";

const { sin, cos } = Math;
const inks = [0xb21f25, 0x263e67, 0x156460, 0x91213d];
const pigments = [0xff7759, 0xffba55, 0xffdc8a, 0xff9279];
const count = 13;
const shapes = 4;
function paperLight(k: Kit, style: number) {
  const ink = inks[style],
    paper = pigments[style];
  k.box(0, 0.007, 0, 0.596, 0.097, 0.611, 0x8e4a32, Fx.woodgrain);
  k.box(0, 0.068, 0, 0.603, 0.059, 0.615, ink, Fx.lacquer);
  k.box(0, 0.114, 0, 0.477, 0.061, 0.459, 0xd68d39, Fx.woodgrain);
  k.box(0, 0.343, 0, 0.422, 0.486, 0.418, paper, Fx.ricePaper);
  for (const h of [0.161, 0.582]) k.box(0, h, 0, 0.47, 0.029, 0.466, ink, Fx.lacquer);
  for (let i = 0; i < 4; i++)
    k.local(0, 0.364, 0, (TAU * i) / 4, () => {
      k.box(0.212, 0, 0.215, 0.024, 0.47, 0.026, ink, Fx.woodgrain);
      if (style % 2 === 0) {
        k.box(0, 0, 0.214, 0.19, 0.19, 0.012, ink, Fx.lacquer, 0, 0, 0.785);
        k.box(0, 0, 0.222, 0.124, 0.124, 0.012, paper, Fx.ricePaper, 0, 0, 0.785);
      } else {
        k.rod([0, 0, 0.211], [0, 0, 0.221], 0.119, ink, Fx.lacquer, 12);
        k.rod([0, 0, 0.221], [0, 0, 0.229], 0.087, paper, Fx.ricePaper, 10);
      }
    });
  k.flat(0, 0.599, 0, 0.411, 0.408, 0xffd862, Fx.ricePaper);
  k.oval(0, 0.611, 0, 0.109, 0.056, 0.114, 0xffdb82, Fx.lamp, 7, 4);
}
export function riverLight(i: number, t: number) {
  const sector = Math.floor(i / count),
    n = i % count;
  const side = sector % 2 ? -1 : 1,
    bank = sector < 2 ? -1 : 1;
  const u = ((n + 0.16 * cos(sector * 1.873)) * TAU) / count;
  const a = u + sector * 1.67 + t * (0.041 + 0.0034 * sector) * side * bank;
  const p = i * 2.4 + 0.491 * t;
  const x = side * (11.68 + 6.83 * cos(a) + 0.096 * sin(p));
  const z = bank * (8.491 + 3.082 * sin(a) - 2.448 * cos(a) + 0.077 * cos(p * 0.863));
  const roll = 0.028 * sin(1.217 * p);
  const y = 0.009 + 0.013 * sin(t * 2.127 + u);
  const spin = 0.171 * sin(0.624 * p) + u + 0.274 * cos(0.169 * p);
  return { x, z, y, spin, roll };
}
function shimmer(s: Scenery) {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { dark: s.view.light.dark, reflected: s.view.light.reflected, time: s.view.light.time },
    vertexShader: `
   varying vec2 p;
   varying float phase;
   void main(){
    p=uv*2.-1.;
    phase=instanceMatrix[3].x*1.713;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
    fragmentShader: `
   uniform float time;
   uniform float reflected;
   uniform float dark;
   varying vec2 p;
   varying float phase;
   void main(){
    float a=atan(p.y,p.x);
    float r=length(p)+.015*sin(a*5.+time*1.7+phase);
    if(r>1.||reflected>.5)discard;
    float q=fract(r*2.1-time*.453+phase);
    float ring=(1.-smoothstep(.0,.091,abs(q-.21)))*(1.-r);
    float glow=(1.-smoothstep(.0,.88,r))*(.84+.17*sin(time*2.4+phase));
    gl_FragColor=vec4(vec3(.47,.273,.071)*glow*(.153+.847*dark)+vec3(.226,.232,.199)*ring,1.);
   }`,
  });
  const lights = new T.InstancedMesh(new T.PlaneGeometry(2.61, 2.61).rotateX(-Math.PI / 2), material, count * 4);
  lights.renderOrder = 4;
  lights.frustumCulled = false;
  lights.instanceMatrix.setUsage(T.DynamicDrawUsage);
  return lights;
}
function blossoms(k: Kit) {
  const r = dice(181812);
  for (let i = 0; i < 447; i++) {
    const x = (r() - 0.5) * 14.822 - 3.847,
      z = (r() - 0.5) * 17.693;
    const a = TAU * r(),
      radius = 0.058 + r() * 0.047;
    const h = 8.197 + r() * 1.731,
      dx = radius * sin(a),
      dz = radius * cos(a);
    const b: V = [x + dx, h, z + dz],
      c: V = [x + dz * 0.573, h + 0.031, z - dx * 0.573],
      d: V = [x - dx, h - 0.03, z - dz],
      e: V = [x - dz * 0.578, h + 0.036, z + dx * 0.578];
    const u = r(),
      v = r(),
      ink = [0xff9aac, 0xffdbde, 0xffbec4][i % 3];
    k.quad(b, c, d, e, ink, Fx.petal, 0, 0, u, v);
    k.quad(e, d, c, b, ink, Fx.petal, 0, 0, u, v);
  }
}
export function riverLights(s: Scenery) {
  const { x, z, water } = lanternPond;
  const k = new Kit(),
    root = new T.Group(),
    shape = new T.Object3D();
  root.position.set(x, water, z);
  s.view.scene.add(root);
  const glyphs = Array.from({ length: shapes }, (_, style) => {
    paperLight(k, style);
    const mesh = new T.InstancedMesh(k.build(), s.view.material, count);
    root.add(mesh);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    return mesh;
  });
  const ripples = shimmer(s);
  root.add(ripples);
  blossoms(k);
  const petals = s.view.mesh(k, root);
  petals.layers.disable(1);
  return (t: number) => {
    const range = s.view.camera.position.distanceToSquared(root.position);
    root.visible = range < 148 ** 2;
    if (!root.visible) return;
    ripples.visible = range < 83 ** 2;
    petals.visible = range < 72 ** 2;
    for (let i = 0; i < 4 * count; i++) {
      const { x, z, y, spin, roll } = riverLight(i, t);
      shape.position.set(x, y, z);
      shape.rotation.set(-roll * 0.797, spin, roll, "YXZ");
      shape.updateMatrix();
      glyphs[i % shapes].setMatrixAt(Math.floor(i / shapes), shape.matrix);
      if (ripples.visible) ripples.setMatrixAt(i, shape.matrix.makeTranslation(x, 0.011, z));
    }
    if (ripples.visible) ripples.instanceMatrix.needsUpdate = true;
    for (const batch of glyphs) batch.instanceMatrix.needsUpdate = true;
  };
}
