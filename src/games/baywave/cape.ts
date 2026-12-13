import * as T from "three";
import { Fx, Kit, pick, type V } from "./kit";
import { bluff, trail, trees, wildflowers } from "./landscape";
import { cape, dice, dist, height, TAU } from "./map";
import { bench, cream, foliage, iron, railColor, shrub, vending, type Scenery } from "./scenery";
import { person } from "./life";

const red = 0xbc3428,
  chalk = 0xfffae6,
  navy = 0x163e5b,
  copper = 0x477871;
const { x: cx, z: cz } = cape;
const stone = 0xaba49e;
const y = height(cx, cz);

function prism(s: Scenery) {
  const { view } = s;
  const lantern = new T.Group();
  view.scene.add(lantern);
  lantern.position.set(cx, y + 36.471, cz);
  const k = new Kit();
  k.oval(0, 0, 0, 1.881, 2.147, 1.881, 0xffe69d, Fx.neon, 18, 10);
  k.rod([0, 0, -0.93], [0, 0, 0.92], 1.072, copper, Fx.chrome, 18);
  for (const side of [-1, 1]) {
    k.rod([0, 0, 0.93 * side], [0, 0, 1.143 * side], 1.053, 0xfff6b8, Fx.neon, 18, 0.59);
    for (let j = -3; j <= 3; j++)
      k.rod([-0.597, 0.142 * j, side * 1.132], [0.615, 0.142 * j, side * 1.132], 0.035, cream, Fx.lamp, 5);
  }
  view.mesh(k, lantern);
  const geometry = new T.CylinderGeometry(16.472, 1.117, 226, 40, 1, true);
  geometry.rotateX(Math.PI * 0.5);
  geometry.translate(0, 0, 114);
  const shaft = new T.ShaderMaterial({
    uniforms: view.light,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.BackSide,
    vertexShader: `varying vec3 pos,normalV; varying float span;
      void main(){
        vec4 q=modelViewMatrix*vec4(position,1.);
        pos=q.xyz;
        span=position.z;
        normalV=normalMatrix*normal;
        gl_Position=projectionMatrix*q;
      }`,
    fragmentShader: `uniform float dark,wet;
      varying vec3 pos,normalV; varying float span;
      void main(){
        float radial=clamp(dot(normalize(pos),normalize(normalV))*1.27+.06,0.,1.);
        float haze=smoothstep(0.,.81,dark+wet*.391);
        float fade=1.-smoothstep(360.,938.,length(pos));
        gl_FragColor=vec4(1.,.82,.491,radial*radial*fade*haze*(.19+.183*wet)*(1.-smoothstep(20.,226.,span)));
      }`,
  });
  const beam = new T.Mesh(geometry, shaft);
  const other = beam.clone();
  other.rotation.y = Math.PI;
  lantern.add(beam, other);
  const halo = new T.Mesh(
    new T.PlaneGeometry(27, 27),
    new T.ShaderMaterial({
      uniforms: { ...view.light, glint: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec2 tc;
      void main(){
        tc=uv-.5;
        vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
        v.xy+=position.xy;
        gl_Position=projectionMatrix*v;
      }`,
      fragmentShader: `uniform float glint,dark;
      varying vec2 tc;
      void main(){
        float r=length(tc);
        float streak=exp(-78.*abs(tc.y)-10.*abs(tc.x));
        float glow=exp(-r*9.)+.27*streak+exp(-r*r*288.);
        gl_FragColor=vec4(1.,.788,.537,glow*(.093+glint)*(.293+dark));
      }`,
    }),
  );
  lantern.add(halo);
  return (time: number) => {
    const camera = view.camera.position;
    const a = (time * TAU) / 9.82;
    lantern.rotation.y = a;
    lantern.visible = dist(camera, cape) < 963;
    if (!lantern.visible) return;
    const along = Math.sin(a) * (camera.x - cx) + Math.cos(a) * (camera.z - cz);
    const power = Math.abs(along) / Math.max(1, camera.distanceTo(lantern.position));
    halo.material.uniforms.glint.value = power ** 84;
  };
}

function tower(s: Scenery) {
  const { kit: k, city } = s;
  k.local(cx, y, cz, Math.PI / 2, () => {
    k.post(0, -0.49, 0, 8.273, 0.661, stone, Fx.stone, 32);
    k.post(0, 0.173, 0, 7.291, 0.309, 0xb4b1af, Fx.concrete, 32);
    k.post(0, 0.481, 0, 6.12, 0.311, navy, Fx.stone, 32);
    for (let i = 0; i < 5; i++) {
      const sy = 0.787 + i * 6.211;
      const r = 5.713 - 0.598 * i;
      k.post(0, sy, 0, r, 6.212, i % 2 === 1 ? red : chalk, Fx.concrete, 32, r - 0.598);
      for (let j = 0; j < 4; j++)
        k.local(0, sy, 0, ((j + (i % 2) * 0.5) * Math.PI) / 2, () => {
          if (!i && !j) return;
          k.local(0, 3.051, r - 0.295, -0.093, () => {
            k.box(0, 0, 0.008, 1.211, 2.111, 0.239, 0xcbbeac);
            k.front(0, 0, 0.134, 1.047, 1.974, navy);
            k.front(0, 0, 0.139, 0.847, 1.771, 0xffc579, Fx.lamp);
            k.box(0, 0, 0.176, 0.061, 1.821, 0.081, iron);
            k.box(0, 0.163, 0.16, 0.989, 0.077, 0.081, iron);
            k.box(0, -1.061, 0.081, 1.47, 0.177, 0.827, stone);
          });
        });
    }
    k.box(0, 2.343, 5.536, 3.121, 4.717, 0.519, navy);
    k.box(0, 1.992, 5.847, 2.471, 3.611, 0.2, copper);
    k.front(0, 2.711, 5.953, 1.93, 1.424, 0xffbc55, Fx.lamp);
    k.box(0, 2.017, 5.992, 0.083, 3.63, 0.083, iron);
    k.front(0, 4.121, 5.823, 2.984, 0.843, cream, Fx.outing);
    k.box(0, 4.687, 6.114, 4.211, 0.249, 2.391, copper, Fx.roof, 0.13);
    for (const side of [-1, 1]) {
      k.post(side * 1.461, 0.16, 6.991, 0.093, 4.467, navy);
      k.box(side * 1.464, 4.497, 6.994, 0.366, 0.179, 0.37, cream, Fx.lamp);
    }
    k.post(0, 30.449, 0, 2.922, 2.163, navy, Fx.stone, 32, 5.346);
    k.post(0, 32.389, 0, 5.684, 0.427, chalk, Fx.concrete, 40);
    k.post(0, 32.784, 0, 5.657, 0.087, navy, Fx.paint, 40);
    k.post(0, 32.872, 0, 2.627, 1.71, copper, Fx.panel, 28);
    k.post(0, 34.52, 0, 2.782, 0.246, navy, Fx.chrome, 28);
    k.post(0, 38.346, 0, 3.318, 0.281, copper, Fx.chrome, 28);
    k.post(0, 38.599, 0, 3.72, 1.911, red, Fx.roof, 28, 1.194);
    k.post(0, 40.515, 0, 1.167, 0.746, navy, Fx.panel, 14, 0.838);
    k.post(0, 41.213, 0, 0.157, 3.62, railColor, Fx.chrome, 6, 0.069);
    k.oval(0, 44.918, 0, 0.433, 0.413, 0.428, 0xff5440, Fx.neon);
    for (let i = 0; i < 32; i++) {
      const a = (TAU * i) / 32;
      const point = (n: number, h: number): V => [5.47 * Math.sin(n), h, 5.47 * Math.cos(n)];
      k.post(5.463 * Math.sin(a), 32.83, 5.463 * Math.cos(a), 0.054, 1.124, iron);
      for (const h of [33.223, 33.611, 33.936])
        k.rod(point(a, h), point(a + TAU / 32, h), h === 33.936 ? 0.079 : 0.027, navy, Fx.paint, 5);
      if (i % 4 === 0) k.post(Math.sin(a) * 2.611, 34.764, Math.cos(a) * 2.611, 0.119, 3.68, iron);
      if (i % 2 === 0) {
        k.rod([Math.sin(a) * 2.871, 29.278, Math.cos(a) * 2.871], point(a, 32.579), 0.14, iron);
        k.oval(...point(a, 32.629), 0.322, 0.244, 0.351, 0xffcb77, Fx.lamp);
      }
    }
  });
  for (let i = 0; i < 20; i++) {
    const a = (TAU * i) / 20;
    city.solid(cx + 4.81 * Math.sin(a), cz + 4.81 * Math.cos(a), 1.749, 1.769, 32.811);
  }
  city.solid(cx, cz, 8.933, 8.933, 41.15);
  city.solid(cx + 6.25, cz, 1.651, 3.118, 4.61);
  city.footprints.push({ x: cx, z: cz, w: 11.311, d: 11.311 });
  s.view.lamps.lamp(cx, cz, 25.179, 0xffc478, 1.24);
  s.flush(1163);
}

export function westCape(s: Scenery) {
  tower(s);
  cliffGarden(s);
  keeper(s);
  bluff(s, { x: -1050, z: -708 }, { x: -1050, z: 346 }, 72, 83721);
  bluff(s, { x: -1050, z: 346 }, { x: -888, z: 346 }, 37, 1039);
  bluff(s, { x: -888, z: 346 }, { x: -888, z: 648 }, 39, 8913);
  return prism(s);
}

function cliffGarden(s: Scenery) {
  const k = s.kit;
  const path = trail(
    s,
    [
      [-778, 574],
      [-793, 568],
      [-812, 570],
      [-830, 575],
      [-847, 575],
    ],
    5.433,
    0xc8ae87,
    Fx.tile,
    cream,
    0.074,
  );
  const walk = trail(
    s,
    [
      [-799, 571],
      [-808, 595],
      [-837, 610],
      [-866, 602],
      [-880, 576],
      [-864, 541],
      [-837, 540],
      [-811, 554],
      [-801, 572],
    ],
    2.981,
    0xad8a6e,
    Fx.deck,
    0x524348,
    0.043,
  );
  trail(
    s,
    [
      [-847, 576],
      [-839, 589],
      [-845, 609],
    ],
    3.013,
    0xc8ae87,
    Fx.tile,
    cream,
    0.057,
  );
  trail(
    s,
    [
      [-851, 565],
      [-842, 555],
      [-841, 540],
    ],
    3.357,
    0xc8ae87,
    Fx.tile,
    cream,
    0.062,
  );
  const treeLine = [];
  const r = dice(9307);
  for (let i = 0; i < 10; i++)
    for (const side of [-1, 1]) {
      if (i === 2 || (i === 8 && side === 1)) continue;
      const t = 0.076 + i * 0.088;
      const sample = path(t, side * 4.836);
      const { x, z } = sample;
      treeLine.push({ x, z, h: 5 + r() * 5.2 });
      if (i % 2 === 0) {
        const { x, z } = path(t + 0.039, side * 3.311),
          h = height(x, z);
        k.post(x, h - 0.177, z, 0.079, 2.29, iron);
        k.post(x, h + 2.087, z, 0.228, 0.618, cream, Fx.lamp, 8, 0.301);
        k.post(x, h + 2.717, z, 0.443, 0.267, copper, Fx.paint, 8, 0.036);
        s.city.solid(x, z, 0.163, 0.163, 2.911);
        s.view.lamps.lamp(x, z, 9.65, 0xffc07b, 0.967);
      }
    }
  for (let j = 0; j < 36; j++) {
    const t = (j + 0.263) / 36;
    if (t < 0.045 || t > 0.971 || (t > 0.202 && t < 0.237) || (t > 0.75 && t < 0.818)) continue;
    const { x, z } = walk(t, -1.974),
      h = height(x, z);
    k.post(x, h - 0.182, z, 0.121, 1.032, iron);
    k.post(x, h + 0.852, z, 0.134, 0.122, cream, Fx.neon);
    k.post(x, h + 0.984, z, 0.149, 0.066, navy);
    s.city.solid(x, z, 0.203, 0.203, 1.05);
    if (j % 2 === 0) s.view.lamps.lamp(x, z, 8.35, 0xffcf8e, 0.664);
    if (j % 5 === 1) {
      const pt = walk(t + 0.013, 3.346);
      wildflowers(s, pt.x, pt.z, 1.672, 81280 + j, 0.628);
    }
  }
  for (const [px, pz] of [
    [-874, 561],
    [-827, 558],
    [-827, 589],
    [-866, 587],
    [-868, 546],
    [-811, 581],
    [-807, 620],
    [-834, 621],
  ]) {
    wildflowers(s, px, pz, 2.516 + r() * 0.78, Math.floor(r() * 7847), 1.096);
  }
  for (const [px, pz, angle] of [
    [-862.831, 588.19, -2.83],
    [-874.212, 579.198, -1.61],
    [-866.7, 554.76, 2.875],
    [-825.381, 580.32, 3.14],
  ]) {
    const base = height(px, pz) + 0.028;
    bench(k, px, base, pz, angle);
    const side = Math.abs(Math.sin(angle)) > 0.5;
    s.city.solid(px, pz, side ? 0.721 : 2.35, side ? 2.35 : 0.721, 1.171);
  }
  for (let i = 0; i < 282; i++) {
    const x = -881.7 + r() * 176,
      z = 351.24 + 287.4 * r();
    if ((x > -779 && z < 384) || (z > 531 && x < -791 && z < 615) || (x > -786 && x < -760 && z > 497)) continue;
    if (s.city.streets.some((road) => road.points.some((p) => Math.abs(p.x - x) < 10.7 && Math.abs(p.z - z) < 10.7)))
      continue;
    if (s.city.nearby(x, z).some((o) => Math.abs(x - o.x) < o.w * 0.5 + 2.5 && Math.abs(z - o.z) < o.d * 0.5 + 2.5))
      continue;
    if (i % 5 === 0) {
      const w = 2.513 + r() * 5.483;
      k.oval(
        x,
        height(x, z) - 0.346,
        z,
        w,
        w * 0.703,
        w * 1.29,
        pick(r, [0x918681, 0x736f65, 0xacc083]),
        Fx.stone,
        7,
        4,
        0.23,
        7 * r(),
        0.181,
        0.717,
      );
      s.city.solid(x, z, w * 0.927, w * 0.939, w * 0.416);
    } else treeLine.push({ x, z, h: 5.761 + r() * 8.237 });
  }
  trees(s, treeLine, 84693);
  s.flush(462);
}

function keeper(s: Scenery) {
  const k = s.kit,
    px = -853,
    pz = 552.774,
    base = height(px, pz);
  k.local(px, base, pz, 0, () => {
    k.box(0, 2.11, 0, 12.133, 4.611, 8.732, chalk, Fx.siding);
    k.box(0, 0.206, 0, 12.283, 0.533, 8.82, stone, Fx.stone);
    for (const d of [-1, 1]) {
      k.box(0, 5.667, d * 2.534, 14.366, 0.317, 5.894, red, Fx.roof, d * 0.534);
      k.box(0, 4.14, d * 5.072, 14.615, 0.321, 0.357, navy);
      k.tri([6.024 * d, 4.25, 4.49 * d], [6.024 * d, 4.25, -4.49 * d], [6.024 * d, 7.236, 0], cream);
      k.local(6.091 * d, 0, 0, (d * Math.PI) / 2, () => {
        k.box(0, 2.401, 0, 5.633, 2.147, 0.209, navy);
        k.front(0, 2.393, 0.112, 5.39, 1.938, 0x89aec0, Fx.glass);
        k.box(0, 2.397, 0.196, 5.614, 0.104, 0.089, cream);
        for (let j = -2; j <= 2; j++) k.box(j * 1.067, 2.394, 0.157, 0.071, 2.083, 0.091, cream);
        k.rod([0, 5.337, 0.012], [0, 5.337, 0.14], 0.657, navy, Fx.paint, 18);
        k.rod([0, 5.337, 0.142], [0, 5.337, 0.167], 0.542, 0xffcb87, Fx.lamp, 18);
      });
    }
    k.box(0, 7.19, 0, 14.76, 0.293, 0.35, copper);
    k.box(3.842, 6.521, -2.257, 1.216, 4.601, 1.221, red, Fx.brick);
    k.box(3.842, 8.833, -2.257, 1.382, 0.315, 1.392, navy);
    k.box(0, 1.793, 4.441, 1.953, 3.575, 0.313, navy);
    k.front(0, 2.493, 4.623, 1.542, 1.672, 0x80b7cf, Fx.glass);
    k.box(0, 3.621, 5.292, 11.934, 0.178, 2.328, copper, Fx.paint, 0.124);
    for (const side of [-1, 1]) {
      k.box(3.456 * side, 2.164, 4.374, 3.27, 2.157, 0.281, navy);
      k.front(3.456 * side, 2.164, 4.522, 3.027, 1.912, cream, Fx.shop + 2);
      k.box(3.456 * side, 1.156, 4.651, 3.145, 0.182, 0.639, red);
      for (let i = -2; i <= 2; i++) shrub(k, 3.456 * side + i * 0.622, 1.214, 4.691, 0.698, 0.372, 0.527);
      k.post(5.251 * side, 0, 6.123, 0.103, 3.479, navy);
      k.post(5.251 * side, 3.201, 6.123, 0.236, 0.289, 0xffdd99, Fx.lamp);
      s.city.solid(px + 5.251 * side, pz + 6.123, 0.211, 0.211, 3.491);
    }
    k.local(0, 2.236, -4.368, Math.PI, () => {
      for (let i = -1; i <= 1; i++) {
        k.box(i * 3.577, 0, 0.093, 2.65, 1.913, 0.192, navy);
        k.front(i * 3.577, 0, 0.197, 2.412, 1.722, 0xffdb95, Fx.lamp);
        k.box(i * 3.577, 0, 0.219, 0.114, 1.77, 0.101, navy);
        k.box(i * 3.577, 0, 0.219, 2.439, 0.091, 0.102, navy);
      }
    });
    k.box(0, 4.529, 4.909, 4.328, 1.679, 0.242, navy);
    k.front(0, 4.528, 5.039, 4.276, 1.555, chalk, Fx.sign + 2);
    k.box(0, 1.186, 6.242, 4.621, 0.138, 0.931, red);
    vending(k, -6.948, 0.024, 3.144);
    foliage(k, -11, 0, 1.32, 7.243, 71844);
  });
  s.city.solid(px, pz, 12.32, 9.076, 7.211);
  s.city.solid(px, pz + 6.241, 4.641, 0.957, 1.298);
  s.city.solid(px - 6.948, pz + 3.144, 1.311, 0.815, 2.08);
  s.city.solid(px - 11, pz + 1.32, 0.433, 0.432, 5.2);
  s.city.footprints.push({ x: px, z: pz, w: 12.31, d: 8.861 });
  s.view.lamps.lamp(px, pz + 6.442, 14.114, 0xffcd81, 1.163);
  s.detail(px, pz, 96, (k) => {
    k.local(px, base, pz, 0, () => {
      k.local(0.247, 0.038, 5.183, Math.PI, () => person(k, 271, "serve"));
      k.local(-1.889, 0.054, 7.068, 0.119, () => person(k, 71817, "stand"));
      for (let j = -3; j <= 3; j++) {
        k.post(j * 0.52, 1.251, 6.312, 0.181, 0.258, j % 2 ? chalk : 0x4e95b5, Fx.paint, 10);
        k.post(j * 0.52, 1.511, 6.312, 0.139, 0.026, 0x754632, Fx.paint, 10);
      }
    });
  });
  s.flush(444);
}
