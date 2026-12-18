import * as T from "three";
import { Kit, Fx } from "./kit";
import { clamp, lake, smooth, TAU, wrap, lakeRadius, type Point } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

function model(k: Kit, hatchling: boolean, mallard: boolean) {
  const feathers = hatchling ? 0xffd751 : mallard ? 0xb8ac92 : 0xa16c43;
  const chest = hatchling ? 0xffea94 : mallard ? 0x78402b : 0xd29d60;
  const plumage = hatchling ? 0xe69731 : mallard ? 0x166858 : 0x81503c;
  const tips = hatchling ? 0x986031 : 0x3d313e;
  k.oval(0, 0.124, 0.012, 0.454, 0.414, 0.799, feathers, Fx.paint, 13, 8, -0.078);
  k.oval(0, 0.157, -0.236, 0.411, 0.389, 0.414, chest, Fx.paint, 12, 7);
  k.oval(0, 0.179, 0.297, 0.312, 0.174, 0.437, tips, Fx.paint, 8, 5, -0.442);
  k.oval(0, 0.282, 0.369, 0.261, 0.072, 0.329, hatchling ? feathers : 0xf9ecce, Fx.paint, 9, 4, -0.45);
  k.post(0, 0.281, -0.239, 0.127, 0.18, chest, Fx.paint, 9, 0.106);
  k.post(0, 0.358, -0.239, 0.121, 0.066, hatchling ? 0xffcd64 : 0xf8e3bf, Fx.paint, 9, 0.117);
  for (const d of [-1, 1]) {
    k.oval(d * 0.193, 0.163, 0.077, 0.147, 0.231, 0.573, chest, Fx.paint, 10, 5, -0.17, -d * 0.184, 0.17 * d);
    k.oval(
      d * 0.231,
      0.171,
      0.103,
      0.062,
      0.135,
      0.429,
      hatchling ? plumage : mallard ? 0x4c6070 : 0x755448,
      Fx.paint,
      10,
      5,
      -0.193,
      -d * 0.226,
      0,
    );
    k.oval(
      d * 0.244,
      0.159,
      0.133,
      0.063,
      0.057,
      0.289,
      hatchling ? chest : 0x5874ae,
      Fx.paint,
      8,
      5,
      -0.189,
      -d * 0.223,
      0,
    );
  }
  const body = k.build();
  k.oval(0, 0.126, -0.014, 0.308, 0.316, 0.356, plumage, Fx.paint, 12, 8, 0.16, 0, 0, 0.849);
  if (!mallard || hatchling)
    k.oval(0, 0.116, -0.033, 0.326, 0.238, 0.351, hatchling ? 0xffda5b : 0xc18e59, Fx.paint, 12, 8, 0.17);
  for (const d of [-1, 1]) {
    if (!mallard) k.oval(d * 0.144, 0.141, 0.004, 0.041, 0.057, 0.216, tips, Fx.paint, 8, 5, -0.119);
    k.oval(d * 0.133, 0.157, -0.119, 0.047, 0.064, 0.048, 0x1b1c2c, Fx.paint, 8, 6);
    k.oval(d * 0.147, 0.169, -0.131, 0.018, 0.024, 0.023, 0xfff4d6, Fx.paint, 6, 4);
  }
  k.oval(0, 0.061, -0.237, 0.173, 0.076, 0.238, 0xb45421, Fx.paint, 12, 5, -0.065, 0, 0, 0.713);
  const head = k.build();
  k.oval(0, 0.089, -0.074, 0.18, 0.066, 0.259, hatchling ? 0xff942b : 0xffb627, Fx.paint, 11, 5, 0.086, 0, 0, 0.724);
  for (const d of [-1, 1]) k.oval(d * 0.043, 0.114, -0.086, 0.017, 0.014, 0.029, 0x803e28, Fx.paint, 5, 3);
  return { body, head, beak: k.build() };
}
export function ripple(s: Scenery) {
  const k = new Kit();
  k.flat(0, 0.012, 1.51, 3.174, 4.978, 0xffffff);
  const g = k.build();
  const mat = new T.ShaderMaterial({
    uniforms: s.view.light,
    transparent: true,
    depthWrite: false,
    vertexShader: `
    varying vec2 q;
    varying float depth;
    void main(){
      q=position.xz;
      vec4 p=modelViewMatrix*vec4(position,1.);
      depth=-p.z;
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader: `
    varying vec2 q;
    varying float depth;
    uniform float time,dark,reflected;
    void main(){
      if(reflected>.5)discard;
      float l=length(q*vec2(1.,.813));
      float v=abs(q.x)-max(0.,q.y)*.366;
      float d=mix(l,abs(v),smoothstep(.021,.873,q.y));
      float e=sin(d*27.-time*5.31-.951*q.y);
      float a=(1.-smoothstep(.51,.879,d))*(1.-smoothstep(.56,3.92,q.y));
      a*=.36*smoothstep(-.15,1.,e)*(1.-smoothstep(14.,49.,depth));
      vec3 c=mix(vec3(.682,.91,.856),vec3(.353,.424,.617),dark);
      gl_FragColor=vec4(c*.72,a);
    }`,
  });
  return new T.Mesh(g, mat);
}
const ponds = [
  [-37, -1235, 12.62, 7.1, 0.121, 4],
  [-17, -1224, 9.94, 3.25, 0.113, 2],
  [-57, -1222, 8.17, 3.16, 0.096, 2],
  [-52, -1322, 14.18, 9.49, 0.117, 3],
  [-16, -1278, 6.31, 9.29, 0.087, 4],
  [44, -1417, 26.42, 8.62, 0.068, 3],
  [-124, -1301, 22.15, 12.61, 0.076, 4],
  [149, -1335, 21.44, 13.25, 0.083, 5],
  [-108, -1421, 13.71, 19.84, 0.113, 4],
];
const calls = [0.454, 0.764, 1.074, 1.384, 2.484, 2.794, 4.083, 4.393, 4.703, 5.013, 5.323, 6.923, 7.233];
type Bird = { frame: T.Group; head: T.Mesh; bill: T.Mesh; course: number; dx: number; dz: number };
export class Waterfowl {
  location: Point = { x: -37, z: -1235 };
  private flocks: Bird[][] = [];
  private last = 0;
  constructor(private s: Scenery) {
    const k = new Kit();
    const wake = ripple(s);
    const types = [model(k, false, false), model(k, false, true), model(k, true, false)];
    ponds.forEach((pond, i) => {
      const flock: Bird[] = [];
      for (let j = 0; j < pond[5]; j++) {
        const male = (i + j) % 2 === 1;
        const baby = j > 0 && pond[5] !== 2;
        const frame = new T.Group();
        const { body, head, beak } = types[baby ? 2 : male ? 1 : 0];
        const chest = new T.Mesh(body, s.view.material);
        const face = new T.Mesh(head, s.view.material);
        const bill = new T.Mesh(beak, s.view.material);
        for (const m of [chest, face, bill]) m.layers.enable(1);
        face.position.set(0, 0.363, -0.246);
        bill.position.set(0, 0, -0.141);
        face.add(bill);
        frame.add(chest, face, wake.clone());
        frame.scale.setScalar(baby ? 0.513 + 0.044 * j : male ? 1.179 : 1.057);
        s.view.scene.add(frame);
        flock.push({ frame, head: face, bill, course: 0, dx: 0, dz: 0 });
      }
      this.flocks.push(flock);
    });
  }
  tick(sim: Simulation, time: number, clock: number) {
    const p = sim.p;
    const dt = clamp(time - this.last, 0, 0.11);
    this.last = time;
    const eye = this.s.view.camera.position;
    let nearest = Infinity;
    for (let i = 0; i < ponds.length; i++) {
      const [x, z, w, h, speed] = ponds[i];
      const flock = this.flocks[i];
      const close = Math.hypot(x - eye.x, z - eye.z, eye.y - lake.level) < 96;
      if (!close) {
        for (const bird of flock) bird.frame.visible = false;
        continue;
      }
      let a = TAU * (0.079 + i * 0.318) + time * speed;
      for (let j = 0; j < flock.length; j++) {
        const bird = flock[j];
        const { frame, head, bill } = bird;
        const stride = flock.length === 2 ? 1.568 : j === 1 ? 1.143 : 0.895;
        if (j) for (let q = 0; q < 4; q++) a -= (0.25 * stride) / Math.hypot(w * Math.cos(a), h * Math.sin(a));
        const wobble = j ? 0.398 * Math.sin(0.87 * time + j * 2.459) : 0;
        const u = x + (w + wobble) * Math.sin(a);
        const v = z + (h + wobble) * Math.cos(a);
        const range = Math.hypot(u - p.x, v - p.z);
        const flee = sim.paddling ? 1 - smooth(2.71, 7.913, range) : 0;
        const rad = Math.max(0.001, range);
        const f = dt * (flee > 0 ? 8.711 : 1.466);
        bird.dx += (((u - p.x) / rad) * 4.121 * flee - bird.dx) * f;
        bird.dz += (((v - p.z) / rad) * 4.121 * flee - bird.dz) * f;
        const t = clock + i * 2.09 - j * 0.169;
        const beat = t % 8;
        const bob = Math.sin(4.11 * t) * 0.019;
        const dip = smooth(0.173, 0, Math.abs(((time + 2.384 * i + j * 0.826) % 6.831) - 4.114));
        let call = 0;
        for (const at of calls) call = Math.max(call, smooth(0.106, 0.011, Math.abs(beat - at - 0.091)));
        const yaw = Math.atan2(-Math.cos(a) * w * 0.117 - bird.dx, Math.sin(a) * h * 0.117 - bird.dz);
        const change = wrap(yaw - bird.course);
        bird.course = frame.visible ? bird.course + change * dt * 6 : yaw;
        const pos = frame.position;
        pos.set(u + bird.dx, lake.level + 0.026, v + bird.dz);
        for (let m = 0; m < j; m++) {
          const other = flock[m].frame;
          const dx = pos.x - other.position.x,
            dz = pos.z - other.position.z;
          const display = (other.scale.y + frame.scale.y) * 0.473;
          const actual = Math.hypot(dx, dz);
          if (actual > 0 && actual < display) {
            pos.x += (display / actual - 1) * dx;
            pos.z += (display / actual - 1) * dz;
          }
        }
        const shore = lakeRadius(pos.x, pos.z);
        if (shore > 0.975) {
          pos.x = lake.x + ((pos.x - lake.x) * 0.975) / shore;
          pos.z = lake.z + ((pos.z - lake.z) * 0.975) / shore;
        }
        frame.rotation.set(0, bird.course, 0, "YXZ");
        frame.visible = true;
        frame.children[0].position.y = bob;
        frame.children[0].rotation.x = 0.031 * Math.sin(t * 4.51) - dip * 0.627;
        head.position.y = 0.363 + bob - 0.296 * dip;
        head.rotation.set(
          0.186 * call + 0.064 * Math.sin(3 * t) - dip * 1.13,
          0.28 * Math.sin(t * 1.787),
          0.091 * Math.cos(t * 2.267),
          "YXZ",
        );
        bill.rotation.x = call * 0.377;
        if (!j && range < nearest) {
          nearest = range;
          this.location = frame.position;
        }
      }
    }
  }
}
