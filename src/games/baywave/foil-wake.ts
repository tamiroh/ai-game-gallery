import * as T from "three";
import type { Scenery } from "./scenery";
import { dice, mix, smooth } from "./map";
import { spray, type Foil } from "./wind-line";
import { swell, waterLevel } from "./water";

const steps = 29;
const columns = 6;
const step = 0.0581;
const { hypot, floor, abs, max } = Math;
function strip(s: Scenery, parent: T.Group) {
  const size = (steps + 1) * (columns + 1);
  const geometry = new T.BufferGeometry();
  const point = new T.BufferAttribute(new Float32Array(size * 3), 3).setUsage(T.DynamicDrawUsage);
  const field = new T.BufferAttribute(new Float32Array(size * 4), 4).setUsage(T.DynamicDrawUsage);
  const index = [];
  for (let i = 0; i < steps; i++)
    for (let j = 0; j < columns; j++) {
      const a = i * (columns + 1) + j,
        b = a + columns + 1;
      index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  geometry.setAttribute("position", point);
  geometry.setAttribute("wash", field);
  geometry.setIndex(index);
  const material = new T.ShaderMaterial({
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    uniforms: s.view.light,
    vertexShader: `
    attribute vec4 wash;
    varying vec4 q;
    varying vec2 sea;
    void main(){
       sea=position.xz;
       q=wash;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    uniform sampler2D noiseImage;
    uniform float time,dark;
    varying vec4 q;
    varying vec2 sea;
    void main(){
      vec3 foam=texture2D(noiseImage,sea*.38+time*.072).rgb;
      float d=abs(q.x+.138*(foam.x-.5));
      float bow=abs(d-.629+.061*sin(8.*q.y+3.*foam.g));
      float fin=1.-smoothstep(.012,.144+.157*q.y,bow);
      float curl=.59+.28*(1.-smoothstep(.05,.26,d));
      float splash=smoothstep(.29,.717,foam.g+.214*q.w);
      float edge=(1.-smoothstep(.457,.972,d))*splash;
      float strength=fin*(.22+.737*foam.r)+edge*curl+q.w*(1.-smoothstep(.32,.942,d));
      vec3 tint=mix(vec3(.68,.868,.942),vec3(.23,.376,.508),dark);
      gl_FragColor=vec4(tint,clamp(strength*q.z*(1.-smoothstep(.07,1.,q.y)),0.,.943));
    }`,
  });
  material.forceSinglePass = true;
  const mesh = new T.Mesh(geometry, material);
  mesh.frustumCulled = false;
  parent.add(mesh);
  return { point, field };
}
function spindrift(s: Scenery, parent: T.Group, id: number) {
  const count = 172;
  const r = dice(825 + 8821 * id);
  const circles = Array.from({ length: count }, (_, j) => ({
    speed: r(),
    angle: r(),
    spread: r(),
    sign: j % 2 ? -1 : 1,
  }));
  const geometry = new T.BufferGeometry();
  const positions = new T.BufferAttribute(new Float32Array(3 * count), 3).setUsage(T.DynamicDrawUsage);
  const drops = new T.BufferAttribute(new Float32Array(2 * count), 2).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute("position", positions);
  geometry.setAttribute("drop", drops);
  const height = { value: 1 };
  const foam = new T.Points(
    geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { height, dark: s.view.light.dark },
      vertexShader: `
      attribute vec2 drop;
      uniform float height;
      varying float opacity;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(drop.x*height/gl_Position.w,1.,23.);
        opacity=drop.y;
      }`,
      fragmentShader: `
      varying float opacity;
      uniform float dark;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(mix(vec3(.694,.884,.967),vec3(.237,.392,.521),dark),opacity*(1.-smoothstep(.09,.49,r)));
      }`,
    }),
  );
  foam.frustumCulled = false;
  parent.add(foam);
  return (t: number, distance: number, trace: Trace[]) => {
    foam.visible = distance < 77;
    if (!foam.visible) return;
    const gain = smooth(77, 39, distance);
    height.value = s.view.renderer.domElement.height;
    for (const [j, { speed, angle, spread, sign }] of circles.entries()) {
      const age = (t * (1.146 + speed * 1.261) + angle) % 1;
      const offset = age * (9.46 - 3.81 * speed);
      const i = floor(offset),
        f = offset - i;
      const a = trace[i],
        b = trace[i + 1];
      const fire = mix(a.hit, b.hit, f);
      const wet = mix(a.wash, b.wash, f);
      const along = age * (0.472 + speed * 0.521);
      const out = sign * (0.044 + age * (0.312 + fire * 1.778) * (0.51 + spread));
      const x = mix(a.x, b.x, f) + a.dx * along - a.dz * out;
      const z = mix(a.z, b.z, f) + a.dz * along + a.dx * out;
      const y = mix(a.level, b.level, f) + 4 * age * (1 - age) * (0.12 + fire * 1.208) * (0.358 + 0.936 * spread);
      positions.setXYZ(j, x, y, z);
      drops.setXY(
        j,
        (0.026 + 0.047 * spread) * (1 + fire * 1.264),
        gain * wet * (0.557 + fire * 0.342) * smooth(1, 0.51, age),
      );
    }
    positions.needsUpdate = drops.needsUpdate = true;
  };
}
type Trace = { x: number; z: number; dx: number; dz: number; hit: number; wash: number; level: number };
export function foilWake(s: Scenery, parent: T.Group, id: number) {
  const group = new T.Group();
  parent.add(group);
  const { point, field } = strip(s, group);
  const sprayDrops = spindrift(s, group, id);
  const trace = Array.from({ length: steps + 1 }, () => ({ x: 0, z: 0, dx: 0, dz: 0, hit: 0, wash: 0, level: 0 }));
  return (t: number, q: Foil, distance: number) => {
    group.visible = distance < 136;
    if (!group.visible) return;
    let previous: { x: number; z: number } = q;
    const eye = s.view.camera.position;
    const sea = (x: number, z: number) =>
      waterLevel +
      0.028 +
      swell(x, z, t) * smooth(71, 42, max(abs(x - 1.5 * floor(eye.x / 1.5)), abs(z - 1.5 * floor(eye.z / 1.5))));
    const fade = smooth(136, 78, distance);
    for (let i = 0; i <= steps; i++) {
      const p = spray(t - 0.033 - step * i, id);
      const dx = previous.x - p.x,
        dz = previous.z - p.z;
      const row = trace[i],
        length = hypot(dx, dz);
      row.dx = dx / length;
      row.dz = dz / length;
      row.x = p.x;
      row.z = p.z;
      row.level = sea(p.x, p.z);
      row.hit = p.slap;
      row.wash = smooth(0.584, 0.258, p.height);
      const f = i / steps;
      const width = 0.097 + f * 2.778 + p.slap * (0.281 + f * 1.313);
      for (let j = 0; j <= columns; j++) {
        const side = (j * 2) / columns - 1;
        const x = p.x - width * side * row.dz;
        const z = p.z + width * side * row.dx;
        const a = i * (columns + 1) + j;
        point.setXYZ(a, x, j === columns / 2 ? row.level : sea(x, z), z);
        field.setXYZW(a, side, f, row.wash * fade, p.slap);
      }
      previous = p;
    }
    field.needsUpdate = point.needsUpdate = true;
    sprayDrops(t, distance, trace);
  };
}
