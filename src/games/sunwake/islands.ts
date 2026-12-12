import * as T from "three";
import marble from "./marble.webp?url";
import meadow from "./meadow.webp?url";
import { colors, lighting, random } from "./environment";

const tau = Math.PI * 2;
const fract = (x: number) => x - Math.floor(x);
function hash(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const mix = T.MathUtils.lerp;
const fade = (x: number) => x * x * (3 - 2 * x);
function noise(x: number, y: number) {
  const u = Math.floor(x),
    v = Math.floor(y),
    f = fade(fract(x));
  return mix(mix(hash(u, v), hash(u + 1, v), f), mix(hash(u, v + 1), hash(u + 1, v + 1), f), fade(fract(y))) - 0.5;
}
function cliffRadius(x: number, z: number, r: number, h: number, a: number, t: number, village: boolean) {
  const u = Math.sin(a),
    v = Math.cos(a);
  const b = x + u * 5 + t * 0.73,
    c = z + v * 5 + t * 1.3;
  const worn =
    0.247 * noise(b * 0.36, c * 0.36) +
    0.16 * noise(b, c) +
    0.089 * noise(b * 2.42 + t * 4, c * 2.42) +
    0.049 * noise(b * 4 + t * 11, c * 4) +
    0.028 * noise(b * 9 + t * 24, c * 9);
  const ledge = 0.037 * noise(u * 4 + t * h * 0.2, v * 4 + t * 5);
  const width = 1 - (village ? 0.19 : 0.42) * t - (village ? 0.14 : 0.39) * t ** 7;
  return r * width * (1 + worn + ledge);
}

function leaves() {
  const sheet = document.createElement("canvas");
  sheet.width = 768;
  sheet.height = 256;
  const c = sheet.getContext("2d")!;
  const rng = random(837);
  for (let variant = 0; variant < 3; variant++) {
    const origin = variant * 256;
    c.fillStyle = "#363228";
    c.fillRect(origin + 125, 114, 6, 142);
    for (let j = 0; j < 99; j++) {
      const branch = rng();
      const angle = j * 2.4;
      const width = variant === 1 ? 0.19 + 0.81 * branch : Math.sin((branch + 0.025) * Math.PI) ** 0.62;
      const x = 128 + Math.sin(angle) * width * (55 + 33 * rng());
      const y = 18 + branch * 181;
      const light = 0.34 + rng() * 0.43 + 0.24 * width * Math.cos(angle) + 0.34 * (1 - branch);
      const radius = variant === 1 ? 10 + branch * 15 : 15 + rng() * 14;
      for (let k = 0; k < 17; k++) {
        const a = rng() * tau,
          r = rng() * radius;
        const X = x + Math.cos(a) * r,
          Y = y + Math.sin(a) * r;
        for (let i = 0; i < 30; i++) {
          const b = rng() * tau,
            l = rng() * 8;
          const tone =
            light * (0.42 + rng() * 0.96 + 0.52 * Math.max(0, Math.cos(a + 0.85)) + 0.45 * Math.cos(b + 1.1));
          const green = variant === 2 ? [83, 114, 43] : variant === 1 ? [58, 93, 47] : [69, 99, 38];
          c.fillStyle = "rgb(" + green.map((v) => Math.round(v * tone)).join(",") + ")";
          c.fillRect(origin + X + Math.cos(b) * l, Y + Math.sin(b) * l, 1 + rng() * 3, 1 + rng() * 2);
        }
      }
    }
  }
  const texture = new T.CanvasTexture(sheet);
  texture.anisotropy = 4;
  return texture;
}

export function islands() {
  const rock = new T.TextureLoader().load(marble);
  const grass = new T.TextureLoader().load(meadow);
  for (const texture of [rock, grass]) {
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.anisotropy = 4;
  }
  const trees = leaves();
  const depths = new Uint8Array(384 * 4096);
  const shore = new T.DataTexture(depths, 384, 4096, T.RedFormat);
  shore.minFilter = shore.magFilter = T.LinearFilter;
  lighting.shore.value = shore;
  const stone = new T.ShaderMaterial({
    uniforms: { ...lighting, rock: { value: rock }, grass: { value: grass } },
    side: T.DoubleSide,
    vertexShader: `
  attribute float height;
  varying vec3 pos,N;
  varying float above;
  void main(){
   pos=position;
   above=height;
   N=normal;
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }`,
    fragmentShader:
      colors +
      `
  varying vec3 pos,N;
  varying float above;
  uniform sampler2D rock,grass;
  void main(){
   vec3 n=normalize(N);
   vec3 w=pow(abs(n),vec3(3.));
   w/=dot(w,vec3(1.));
   vec3 p=pos/32.;
   p.y+=.12*sin(p.x*1.2+p.z*.48);
   vec3 a=texture2D(rock,p.zy).rgb;
   vec3 b=texture2D(rock,p.xy).rgb;
   vec3 c=texture2D(rock,p.xz).rgb;
   vec3 detail=texture2D(rock,(p.xy+p.zy)*vec2(3.,1.7)).rgb;
   float albedo=dot(vec3(a.b,c.b,b.b),w)*1.54+.45*detail.b;
   vec2 bump=(a.rg*w.x+b.rg*w.z+c.rg*w.y)-.5;
   bump+=(detail.rg-.5)*.4;
   vec3 basalt=mix(vec3(.24,.237,.218),vec3(.77,.72,.649),noise(pos.xz*.038+pos.y*.066));
   float mesa=smoothstep(1980.,2320.,-pos.z)*(1.-smoothstep(4130.,4500.,-pos.z));
   basalt=mix(basalt,vec3(.71,.42,.27)*(.84+.112*sin(pos.y*.84+p.x+2.7*noise(pos.xz*.1))),mesa);
   vec3 turf=texture2D(grass,p.xz*.78+p.y*.39).rgb*vec3(.62,.88,.46);
   float slope=n.y+albedo*.5+noise(pos.xz*.18)*.51;
   float shrub=smoothstep(1.11,1.43,slope+smoothstep(.64,1.,above)*.43)*smoothstep(1.5,7.,pos.y);
   shrub*=1.-mesa*.7;
   vec3 surface=mix(basalt*albedo,turf*(.95+.55*albedo),shrub);
   surface*=.60+.40*smoothstep(.0,3.6,pos.y);
   vec3 normal=normalize(n+vec3(bump.x*(w.y+w.z),bump.y,bump.x*w.x)*1.52);
   float ao=.52+.48*smoothstep(.46,1.23,albedo);
   float exposure=max(0.,dot(normal,keyLight))*sunlight(pos+n*.38);
   vec3 ambient=palette(vec3(.45,.55,.65),vec3(.50,.38,.48),vec3(.16,.24,.45));
   vec3 direct=palette(vec3(.80,.71,.52),vec3(1.3,.6,.24),vec3(.31,.42,.66));
   vec3 lit=surface*ao*(ambient*(.87+.24*normal.y)+direct*exposure);
   lit+=vec3(.035,.18,.17)*exp(-abs(pos.y)*.09)*(1.-dusk*.7);
   gl_FragColor=vec4(fog(lit,pos),1.);
  }`,
  });
  const leafMat = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { ...lighting, trees: { value: trees } },
    vertexShader: `
   varying vec2 st;varying vec3 pos;
   void main(){
    st=uv;
    pos=position;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,
    fragmentShader:
      colors +
      `
    varying vec2 st;varying vec3 pos;uniform sampler2D trees;
    void main(){
     vec4 tex=texture2D(trees,st);
     if(tex.a<.34)discard;
     vec3 tinted=tex.rgb*mix(.57,1.43,st.y)*(.66+.42*sunlight(pos));
     gl_FragColor=vec4(fog(tinted*palette(vec3(.81,.95,.78),vec3(1.,.6,.29),vec3(.16,.24,.41)),pos),1.);
    }`,
  });
  const points: number[] = [],
    heights: number[] = [],
    indices: number[] = [],
    foliage: number[] = [],
    uv: number[] = [];
  const rng = random(32);
  function add(x: number, z: number, r: number, h: number, kind: number) {
    const near = kind >= 0,
      village = kind === 0 || kind === 1;
    const segments = near ? 88 : 36,
      steps = near ? 23 : 11;
    const start = points.length / 3;
    const base: number[] = [];
    function tree(X: number, Y: number, Z: number, size: number) {
      const U = Math.floor(rng() * 3) / 3,
        V = U + 1 / 3;
      for (let j = 0; j < 2; j++) {
        const theta = j * 1.57 + 0.5;
        const u = size * 0.41 * Math.cos(theta),
          v = size * 0.41 * Math.sin(theta);
        const a = [X - u, Y, Z - v],
          b = [X + u, Y, Z + v],
          c = [X + u, Y + size, Z + v],
          d = [X - u, Y + size, Z - v];
        foliage.push(...a, ...b, ...c, ...c, ...d, ...a);
        uv.push(U, 0, V, 0, V, 1, V, 1, U, 1, U, 0);
      }
    }
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      for (let j = 0; j < segments; j++) {
        const a = (j * tau) / segments;
        const radius = cliffRadius(x, z, r, h, a, t, village);
        if (k === 0) base.push(radius);
        const X = x + Math.sin(a) * radius,
          Z = z + Math.cos(a) * radius;
        const y =
          k === 0
            ? -1.5
            : h * t +
              (village ? 1 - t : 1) * t * (noise(X * 0.039, Z * 0.039) * h * 0.29 + noise(X * 0.19, Z * 0.19) * 2.8);
        points.push(X, y, Z);
        heights.push(t);
        const i = start + k * segments + j,
          next = start + k * segments + ((j + 1) % segments);
        if (k) indices.push(i - segments, next - segments, i, i, next - segments, next);
        if (k === steps) indices.push(i, next, start + segments * (steps + 1));
        if (y > 5 && k > 2) {
          const density = 0.4 + noise(X * 0.07, Z * 0.07);
          const trees = near ? (0.016 + t ** 5 * 0.86) * density : 0.09 * density;
          if (rng() < trees * (village ? 0.37 : 1)) tree(X, y - 1.03, Z, 2.3 + 3.6 * rng() ** 1.7);
        }
      }
    }
    points.push(x, h + (village ? 0 : h * 0.08), z);
    heights.push(1);
    if (near && !village) {
      for (let j = 0; j < 22; j++) {
        const a = rng() * tau,
          d = rng() * r * 0.16;
        tree(x + Math.cos(a) * d, h - 1.1, z + Math.sin(a) * d, rng() * 4 + 3);
      }
    }
    if (near) {
      for (let l = 0; l < 43; l++) {
        const a = rng() * tau;
        const j = Math.floor((a * segments) / tau);
        const size = 1 + rng() ** 2 * 4;
        const spread = base[j] + rng() ** 3 * 8;
        const X = x + Math.sin(a) * spread,
          Z = z + Math.cos(a) * spread;
        const origin = points.length / 3;
        const H = size * (0.41 + rng() * 0.7);
        for (let k = 0; k < 3; k++) {
          for (let n = 0; n < 8; n++) {
            const theta = (tau * n) / 8;
            const span = (1.15 - 0.19 * k * k) * size * (0.71 + rng() * 0.48);
            const level = k === 0 ? -1 : H * (k * 0.48 + rng() * 0.19);
            points.push(X + span * Math.sin(theta), level, Z + span * Math.cos(theta));
            heights.push(0);
            const v = origin + 8 * k + n,
              w = origin + 8 * k + ((n + 1) % 8);
            if (k) indices.push(v - 8, w - 8, v, v, w - 8, w);
            if (k === 2) indices.push(v, w, origin + 24);
          }
        }
        points.push(X, H, Z);
        heights.push(0);
      }
    }
    const range = r * 1.37 + 34;
    for (
      let row = Math.max(0, Math.floor((-z + 200 - range) / 2));
      row <= Math.min(4095, (-z + 200 + range) / 2);
      row++
    ) {
      for (
        let col = Math.max(0, Math.floor((x + 384 - range) / 2));
        col <= Math.min(383, (x + 384 + range) / 2);
        col++
      ) {
        const dx = col * 2 - 383 - x,
          dz = 199 - row * 2 - z;
        const j = ((Math.atan2(dx, dz) / tau + 1) * segments) % segments;
        const rad = mix(base[Math.floor(j)], base[(Math.floor(j) + 1) % segments], fract(j));
        const value = 255 - Math.max(0, Math.hypot(dx, dz) - rad + 1.15) * 7;
        const offset = row * 384 + col;
        if (value > depths[offset]) depths[offset] = value;
      }
    }
  }
  function build() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setAttribute("height", new T.Float32BufferAttribute(heights, 1));
    g.setIndex(indices);
    g.computeVertexNormals();
    const land = new T.Mesh(g, stone);
    land.layers.enable(2);
    const f = new T.BufferGeometry();
    f.setAttribute("position", new T.Float32BufferAttribute(foliage, 3));
    f.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    const forest = new T.Mesh(f, leafMat);
    land.add(forest);
    points.length = indices.length = heights.length = foliage.length = uv.length = 0;
    shore.needsUpdate = true;
    return land;
  }
  return {
    add,
    build,
    dispose() {
      rock.dispose();
      grass.dispose();
      trees.dispose();
      shore.dispose();
    },
  };
}
