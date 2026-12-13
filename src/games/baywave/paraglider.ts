import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, smooth, mix } from "./map";
import { harness } from "./rider";
import type { Scenery } from "./scenery";
import { gateRadius, liftRoute, type Glider } from "./soaring";
import type { Simulation } from "./simulation";

const { sin, cos, sqrt, abs, PI, atan2 } = Math;
export const silk = [0xf84125, 0xffc14a, 0xfff3cf, 0x107778, 0x162442];
const other = [0x1873ae, 0x61ded4, 0xf7ffdb, 0xff903b, 0x2c2852];
type Stringer = (p: V, q: V, w: number) => void;
function aerofoil(u: number, v: number, t: number, side: number): V {
  const x = sin(u * 1.324) * 6.651;
  const chord = 3.64 * (1 - 0.537 * u ** 4);
  const smooth = sqrt(v) * (1 - v);
  const rib = sin(t * PI) ** 0.664;
  const arch = 7.757 - 2.272 * u * u - 0.814 * u ** 6;
  const depth = chord * (0.571 * v * (1 - v) - 0.117 * v + 0.167 + side * smooth * (0.159 + 0.089 * rib));
  const y = arch + depth * cos(u * 1.197);
  const z = chord * (v - 0.468) + 1.376 * u * u - 0.484;
  return [x + depth * sin(u * 1.197), y, z];
}
export function canopyWing(k: Kit, palette = silk, detailed = true, cord?: Stringer) {
  const n = detailed ? 32 : 16;
  const ribs = detailed ? 4 : 2;
  for (let i = 0; i < n; i++) {
    const a = (2 * i) / n - 1,
      b = (2 * (i + 1)) / n - 1;
    const tip = abs((a + b) * 0.5);
    const colors =
      tip > 0.921 ? [4, 4, 4, 3, 3] : tip > 0.803 ? [3, 2, 3, 3, 4] : tip > 0.761 ? [0, 1, 2, 2, 3] : [0, 1, 2, 3, 4];
    const r = (u: number, j: number) =>
      [
        0,
        0.686 - 0.42 * abs(u) ** 1.64,
        0.789 - 0.411 * abs(u) ** 1.83,
        0.841 - 0.39 * abs(u) ** 1.41,
        0.966 - 0.017 * abs(u),
        1,
      ][j];
    for (const side of [1, -1]) {
      for (let j = 0; j < 5; j++) {
        const color = palette[colors[j]];
        k.sheet(
          ribs,
          j === 0 || j === 3 ? (detailed ? 6 : 3) : 1,
          (t, q) => {
            const u = mix(a, b, side > 0 ? 1 - t : t);
            const v = mix(r(u, j), r(u, j + 1), q);
            return aerofoil(u, v, t, side);
          },
          (t) => tone(color, 0.929 + 0.088 * sin(t * PI)),
          Fx.wing,
          1,
          1,
          r(a, j + 1) - r(a, j),
          0,
          r(a, j),
        );
      }
    }
    if (detailed) {
      const mid = mix(a, b, 0.5),
        color = i % 2 ? palette[3] : palette[4];
      const inlet = (t: number, v: number) => aerofoil(mix(a, b, t), 0.005, t, v);
      k.quad(inlet(0.126, -1), inlet(0.872, -1), inlet(0.872, 1), inlet(0.126, 1), color, Fx.wing);
      const lower = aerofoil(mid, 0.201, 0.5, -1);
      const upper = aerofoil(mid, 0.201, 0.5, 1);
      k.rod(lower, upper, 0.012, color, Fx.paint, 4, 0.012, false);
    }
  }
  for (const d of [-1, 1]) {
    const center: V = [d * 0.408, 0.536, -0.356];
    const root: V = [d * 0.619, 1.481, -0.319];
    k.rod(center, root, 0.021, 0x272841, Fx.paint, 6);
    k.rod([center[0], center[1], center[2] - 0.07], [root[0], root[1], root[2] - 0.08], 0.012, palette[0], Fx.paint, 5);
    k.rod([root[0], 1.439, root[2]], [root[0], 1.522, root[2]], 0.037, 0xcd7541, Fx.chrome, 6);
    for (const v of [0.131, 0.746]) {
      for (let i = 0; i < 3; i++) {
        const point = (u: number) => aerofoil(u * d, v, 0, -1);
        const [x, y, z] = point((i + 0.45) / 3);
        const joint: V = [mix(root[0], x, 0.47), mix(root[1], y, 0.47), mix(root[2], z, 0.47)];
        if (cord) {
          cord(root, joint, 1);
          for (let j = 0; j < 3; j++) cord(joint, point((i * 3 + j + 0.19) / 9), 0.715);
        } else {
          k.rod(root, joint, 0.012, palette[4], Fx.paint, 4);
          k.rod(joint, point((i + 0.5) / 3), 0.011, palette[4], Fx.paint, 4);
        }
      }
    }
  }
}
function rigging(strings: number[]) {
  const g = new T.BufferGeometry();
  const data = new T.InterleavedBuffer(new Float32Array(strings), 8);
  g.setAttribute("position", new T.InterleavedBufferAttribute(data, 3, 0));
  g.setAttribute("finish", new T.InterleavedBufferAttribute(data, 3, 3));
  g.setAttribute("uv", new T.InterleavedBufferAttribute(data, 2, 6));
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
      attribute vec3 finish;
      varying float edge,alpha;
      void main(){
        vec4 a=modelViewMatrix*vec4(position,1.);
        vec4 b=modelViewMatrix*vec4(finish,1.);
        vec2 uvA=a.xy/max(.01,-a.z),uvB=b.xy/max(.01,-b.z);
        vec2 dir=normalize(uvB-uvA+vec2(.00001,.00001));
        vec2 normal=vec2(-dir.y,dir.x);
        edge=sign(uv.y);
        vec4 p=mix(a,b,uv.x);
        float width=max(.0054*abs(uv.y),-p.z*.00106);
        alpha=abs(uv.y)*(.886-.436*smoothstep(6.,31.,-p.z));
        p.xy+=edge*normal*width;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      varying float edge,alpha;
      void main(){
        gl_FragColor=vec4(.076,.058,.097,alpha*(1.-smoothstep(.18,1.,abs(edge))));
      }`,
  });
  const lines = new T.Mesh(g, m);
  lines.renderOrder = 4;
  return lines;
}
function rig(s: Scenery) {
  const k = new Kit(),
    root = new T.Group();
  harness(k, false);
  const athlete = s.view.mesh(k, root);
  harness(k, true);
  const head = s.view.mesh(k, root);
  const strings: number[] = [];
  canopyWing(k, silk, true, (p, q, w) => {
    for (const [v, d] of [
      [0, -1],
      [0, 1],
      [1, -1],
      [1, -1],
      [0, 1],
      [1, 1],
    ])
      strings.push(...p, ...q, v, d * w);
  });
  const wing = s.view.mesh(k, root);
  wing.add(rigging(strings));
  head.position.set(0, 0.694, -0.031);
  s.view.scene.add(root);
  return (q: Glider, visible: boolean, fp = false) => {
    root.visible = visible;
    if (!visible) return;
    root.position.set(q.x, q.y, q.z);
    root.rotation.set(q.pitch * 0.48, -q.yaw, -q.bank * 0.372, "YXZ");
    head.visible = !fp;
    head.rotation.y = -q.turn * 0.514;
    head.rotation.z = q.bank * 0.291;
    athlete.rotation.x = -0.061 + 0.341 * q.pitch;
    wing.rotation.z = -q.bank * 0.33 - q.slide * 0.033;
    wing.rotation.x = q.pitch * 0.381 + 0.023 * sin(q.clock * 2.783);
  };
}
function liftRibbon(s: Scenery) {
  const k = new Kit();
  const r = gateRadius;
  for (let j = 0; j < 64; j++) {
    const a = (j * TAU) / 64,
      b = ((j + 1) * TAU) / 64;
    const pos = (a: number, y: number): V => [r * sin(a), r * cos(a), y];
    const c = j % 8 < 4 ? 0x27e8d0 : 0xa8ffed;
    k.rod(pos(a, 0), pos(b, 0), 0.703, c, Fx.neon, 7, 0.703, false);
    if (j % 4 === 0) k.rod(pos(a, 0.04), [sin(a) * (r - 1.84), cos(a) * (r - 1.84), 0.04], 0.326, 0xfbffe3, Fx.lamp, 6);
  }
  for (let i = 0; i < 3; i++) {
    const y = r + 3.614 + 3.17 * i;
    for (const d of [-1, 1]) {
      const u = 5.951 - i * 0.319;
      k.rod([0, y, 0], [d * u, y + 3.469, 0], 0.827, 0xffbd36, Fx.neon, 6);
    }
  }
  const geometry = k.build();
  const layers = [0, 1, 2].map(() => {
    const hoop = new T.Mesh(geometry, s.view.material);
    s.view.scene.add(hoop);
    return hoop;
  });
  const uniforms = { ...s.view.light, intensity: { value: 0 } };
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
      uniform float time;
      varying vec2 flow;
      varying float gap;
      void main(){
        float a=uv.x*6.28318531;
        float y=uv.y*178.-98.;
        float r=36.23+2.32*sin(y*.044+time*1.112);
        vec3 p=vec3(r*sin(a),y,r*cos(a));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        flow=uv;
        gap=-mv.z;
      }`,
    fragmentShader: `
      uniform float time,dark,intensity;
      varying vec2 flow;
      varying float gap;
      void main(){
        float h=flow.y-time*.106;
        float v=fract(flow.x*16.-h*3.67);
        float w=.5+.5*sin(6.2831853*(flow.x*13.+h*3.));
        float streak=(1.-smoothstep(.002,.092,abs(v-.5)))*pow(max(.0,w),4.);
        float d=1.-smoothstep(.294,.491,abs(flow.y-.5));
        float a=(.063+streak*.423+.043*w)*d*smoothstep(1.,36.,gap)*intensity;
        vec3 rgb=mix(vec3(.147,.933,.928),vec3(.91,1.,.866),w*streak);
        gl_FragColor=vec4(rgb*(.853+.513*dark),a);
      }`,
  });
  const column = new T.Mesh(new T.CylinderGeometry(38, 38, 186, 43, 19, true), material);
  column.renderOrder = 3;
  s.view.scene.add(column);
  for (let j = 0; j < 42; j++) {
    const a = (j * TAU) / 42;
    const c = other[(j % 3) + 1];
    const u = 33 * sin(a),
      v = 33 * cos(a);
    k.rod([u, v, -1], [u * 0.972, v * 0.972, 1], 0.279, c, Fx.neon, 5);
  }
  const pulse = s.view.mesh(k);
  pulse.layers.disable(1);
  return (q: Glider, visible: boolean) => {
    const gate = q.target;
    column.visible = !!gate && visible;
    if (column.visible) {
      column.position.set(gate.x, q.y, gate.z);
      uniforms.intensity.value = 0.71 + 0.234 * smooth(451, 81, q.distance);
    }
    const elapsed = q.clock - q.lastGate;
    pulse.visible = visible && elapsed < 1.127;
    if (pulse.visible) {
      const last = liftRoute[q.next - 1];
      pulse.position.set(last.x, q.y, last.z);
      pulse.rotation.set(0, -q.yaw, elapsed * 0.587);
      pulse.scale.setScalar(1 + 0.881 * elapsed);
    }
    layers.forEach((mesh, i) => {
      const p = liftRoute[q.next + i];
      mesh.visible = visible && !!p && Math.hypot(q.x - p.x, q.z - p.z) < 919;
      if (!mesh.visible) return;
      const az = atan2(q.x - p.x, q.z - p.z);
      const base = s.airspace.floor(p.x, p.z);
      mesh.position.set(p.x, Math.max(q.y, base - 9), p.z);
      mesh.rotation.y = az;
      mesh.scale.setScalar(i === 0 ? 1 : 0.771);
    });
  };
}
export function paragliding(s: Scenery) {
  const pilot = rig(s);
  const trail = liftRibbon(s);
  return (sim: Simulation, photo: boolean, show: boolean) => {
    const active = sim.gliding;
    pilot(sim.glider, active && show, sim.seat === 1 && !photo);
    trail(sim.glider, active && !photo);
  };
}
