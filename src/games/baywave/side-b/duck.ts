import * as T from "three";
import type { Kit } from "../kit";
import { TAU } from "../map";
import { type Stage, Ink, fade } from "./stage";
import { ink, ivory } from "./relics";
import { Ensemble } from "./ensemble";

const { PI, sin, cos, hypot } = Math;
const yellow = 0xffcc29,
  orange = 0xf74e14,
  apricot = 0xf09b16;

function bathToy(k: Kit, large: boolean) {
  const n = large ? 28 : 8,
    m = large ? 16 : 5;
  k.oval(0, 0.473, -0.287, 1.913, 1.287, 2.317, yellow, Ink.porcelain, n, m, 0, 0, 0, 0.814);
  k.oval(0, 1.311, 0.376, 1.538, 1.456, 1.494, yellow, Ink.porcelain, n, m);
  k.oval(0, 0.786, -1.143, 1.137, 0.648, 0.897, yellow, Ink.porcelain, n, m, 0.718);
  k.oval(0, 1.172, 1.063, 0.93, 0.242, 0.717, orange, Ink.lacquer, n, m, -0.079, 0, 0, 0.727);
  k.oval(0, 1.084, 1.041, 0.862, 0.177, 0.661, orange, Ink.porcelain, n, m, -0.033);
  for (const d of [-1, 1]) {
    k.oval(d * 0.788, 0.583, -0.268, 0.487, 0.616, 1.389, apricot, Ink.lacquer, n, m, 0.214, 0, 0, 0.86);
    k.oval(d * 0.479, 1.464, 0.918, 0.216, 0.232, 0.216, ink, Ink.lacquer, large ? 16 : 5, large ? 10 : 3);
    if (!large) continue;
    k.oval(d * 0.495 - 0.024, 1.503, 1.011, 0.051, 0.056, 0.047, ivory, Ink.neon, 8, 5);
    k.oval(d * 0.147, 1.282, 1.126, 0.043, 0.02, 0.074, 0x742d17, Ink.lacquer, 10, 5);
    k.oval(d * 0.688, 1.224, 0.701, 0.033, 0.098, 0.253, 0xfe7434, Ink.porcelain, 14, 8, 0, d * 0.436);
    for (let j = 0; j < 3; j++) {
      k.oval(
        d * (0.948 + 0.053 * j),
        0.512,
        -0.652 + 0.211 * j,
        0.091,
        0.27,
        0.646,
        yellow,
        Ink.porcelain,
        12,
        6,
        0.397,
      );
    }
  }
}
function district(k: Kit) {
  const colors = [0x56364d, 0xa54642, 0x226376, 0x64364d];
  for (let i = 0; i < 12; i++) {
    const angle = (i * TAU) / 12;
    const h = 0.411 + 0.193 * cos(4 * angle) + 0.176 * cos(3 * angle + 0.349);
    const x = 0.391 * sin(angle),
      z = -0.633 + 0.27 * cos(angle);
    const c = colors[i % 4];
    k.local(x, 1.073, z, angle, () => {
      k.box(0, h * 0.5 - 0.091, 0, 0.187, h + 0.154, 0.194, c, Ink.wall);
      for (let j = 0; j < 4; j++)
        k.local(0, 0, 0, j * PI * 0.5, () => {
          k.front(0, h * 0.51, 0.099, 0.169, h * 0.797, c, Ink.skyline, 3, Math.ceil(h * 10), i * 2, 0);
        });
      k.box(0, h - 0.008, 0, 0.205, 0.019, 0.209, ink);
      k.post(0, h, 0, 0.008, 0.139, ink, Ink.shine, 5);
      k.oval(0, h + 0.14, 0, 0.028, 0.028, 0.028, 0xff4a25, Ink.neon, 6, 4);
    });
  }
  k.post(0, 0.94, -0.684, 0.058, 1.382, 0xba2e37, Ink.lacquer, 8, 0.008);
  k.post(0, 1.923, -0.684, 0.132, 0.093, ivory, Ink.neon, 12);
  k.post(0, 2.064, -0.684, 0.081, 0.082, ink, Ink.shine, 12);
}

function bubbles(s: Stage, x: number, z: number) {
  const vertices = `
  varying vec3 side,toEye;
  uniform float time;
  void main(){
    float age=fract(position.y+time*.063);
    float size=position.z*(.42+.58*sin(age*3.14159));
    vec3 local=vec3(position.x+sin(time*.534+position.z*3.)*.86,17.*age,normal.x+sin(position.z*27.+time*.24));
    vec4 view=modelViewMatrix*vec4(local,1.);
    toEye=-view.xyz;
    side=vec3(uv,sqrt(max(0.,1.-dot(uv,uv))));
    view.xy+=uv*size;
    gl_Position=projectionMatrix*view;
  }`;
  const fragment = `
  varying vec3 side,toEye;
  uniform float time;
  void main(){
    float d=length(side.xy);
    if(d>1.)discard;
    float edge=pow(d,5.);
    vec3 pearl=.5+.5*cos(vec3(.6,2.9,5.4)+d*11.+sin(side.x*5.+time*1.41)+.161*toEye.z);
    float shine=1.-smoothstep(.04,.19,length(side.xy-vec2(-.447,.613)));
    float haze=smoothstep(1.,2.,length(toEye))*(1.-smoothstep(34.,93.,length(toEye)));
    vec3 color=mix(vec3(.271,.635,.83),vec3(1.),pearl*.742+shine);
    gl_FragColor=vec4(color,haze*(.061+edge*.74+shine*.845));
  }`;
  const shape = new T.BufferGeometry();
  const points: number[] = [],
    offsets: number[] = [],
    uv: number[] = [];
  for (let i = 0; i < 128; i++) {
    const a = s.rng() * 58 - 29,
      b = s.rng(),
      r = 0.127 + 0.671 * s.rng() ** 2,
      w = s.rng() * 18 - 9;
    for (const n of [0, 1, 3, 1, 2, 3]) {
      points.push(a, b, r);
      offsets.push(w, 0, 0);
      uv.push(n === 0 || n === 3 ? -1 : 1, n < 2 ? -1 : 1);
    }
  }
  shape.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  shape.setAttribute("normal", new T.Float32BufferAttribute(offsets, 3));
  shape.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  shape.boundingSphere = new T.Sphere(new T.Vector3(0, 8, 0), 36);
  const time = { value: 0 };
  const soap = s.effect(
    shape,
    new T.ShaderMaterial({
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      vertexShader: vertices,
      fragmentShader: fragment,
      uniforms: { time },
    }),
  );
  soap.position.set(x, 0, z);
  s.each((a) => {
    time.value = a.t;
    soap.visible = hypot(a.p.x - x, a.p.z - z) < 120;
  });
}

export function floatingBath(s: Stage, x: number, z: number) {
  bubbles(s, x, z);
  const giant = s.draw(x, 5.393, z, (k) => {
    bathToy(k, true);
    district(k);
  });
  giant.scale.setScalar(5.744);
  const small = new Ensemble(s, 22, (k) => bathToy(k, false)).noShadow();
  const song = s.hum(x, z, 43, 57, "tube", 0.686);
  const gleam = s.light(x, 5, z, 16.472, 0xffcd6a, 5.762);
  s.hum(x - 25, z - 11, 24, 64, "hiss", 0.573);
  s.hum(x + 25, z + 11, 24, 60, "reed", 0.372);
  let phase = 0.517,
    last = -1;
  s.each(({ t, p, sound, dt, focus }) => {
    const d = hypot(x - p.x, z - p.z);
    const amount = fade(39, 11, d);
    phase += dt * (0.157 - 0.06 * focus);
    for (let i = 0; i < 22; i++) {
      const a = phase * 1.18 + (i * TAU) / 22;
      const size = 0.243 + 0.159 * sin(14.449 * i);
      const u = 27.34 * sin(a),
        w = 6.472 * cos(a);
      small.put(
        x + u,
        0.044 + 0.023 * sin(t * 3.461 + i),
        z + w,
        size,
        size,
        size,
        Math.atan2(27.34 * cos(a), -6.472 * sin(a)),
        0.12 * sin(t * 2.74 + i),
        0.087 * sin(t * 3.53 - i),
      );
    }
    small.flush();
    gleam.x = song.x = giant.position.x = x + 17.52 * sin(phase);
    gleam.z = song.z = giant.position.z = z + 1.941 * cos(phase);
    gleam.y = giant.position.y = 4.128 + 0.842 * sin(0.712 * t) + 1.31 * focus;
    giant.rotation.y = -PI / 2 + 1.211 * sin(phase + 2.64) + 0.447 * sin(2 * phase);
    giant.rotation.z = 0.06 * cos(t * 0.858);
    giant.rotation.x = 0.092 * sin(t * 0.647);
    const beat = Math.floor(t * 0.873);
    if (beat !== last && d < 39) {
      last = beat;
      sound(
        "plop",
        x + 28 * sin(beat),
        z + 9 * cos(beat),
        2 ** ([7, 4, 11, 7, 0, 12, 7][beat % 7] / 12),
        amount * 0.381,
      );
    }
  });
}
