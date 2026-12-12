import * as T from "three";
import { islands } from "./islands";
import { beacon, colors, lighting, random } from "./environment";

export const channel = (s: number) => 48 * Math.sin(s * 0.0048) + 25 * Math.sin(s * 0.008);
export const speed = 68;

type Point = [number, number, number];
const tau = Math.PI * 2;
let rng = random(2301);
const ivory = 0xfff0ce,
  red = 0xe14c31,
  dark = 0x223353;

class Batch {
  points: number[] = [];
  shades: number[] = [];
  tri(a: Point, b: Point, c: Point, col: number, k = 1) {
    this.points.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++)
      this.shades.push(((col >> 16) * k) / 255, (((col >> 8) & 255) * k) / 255, ((col & 255) * k) / 255);
  }
  quad(a: Point, b: Point, c: Point, d: Point, col: number, k = 1) {
    this.tri(a, b, d, col, k);
    this.tri(b, c, d, col, k);
  }
  pole(x: number, y: number, z: number, r: number, h: number, col: number, end = r, n = 8) {
    for (let j = 0; j < n; j++) {
      const at = (a: number, rad: number, H: number): Point => [
        x + Math.sin((a * tau) / n) * rad,
        y + H,
        z + Math.cos((a * tau) / n) * rad,
      ];
      this.quad(at(j, r, 0), at(j + 1, r, 0), at(j + 1, end, h), at(j, end, h), col);
      if (end > 0) this.tri(at(j, end, h), at(j + 1, end, h), [x, y + h, z], col);
    }
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, c: number) {
    const a = x - w * 0.5,
      b = a + w,
      u = z - d * 0.5,
      v = u + d,
      t = y + h;
    this.quad([a, y, v], [b, y, v], [b, t, v], [a, t, v], c);
    this.quad([b, y, u], [a, y, u], [a, t, u], [b, t, u], c);
    this.quad([a, y, u], [a, y, v], [a, t, v], [a, t, u], c);
    this.quad([b, y, v], [b, y, u], [b, t, u], [b, t, v], c);
    this.quad([a, t, v], [b, t, v], [b, t, u], [a, t, u], c);
  }
  mesh(mat: T.ShaderMaterial) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.points, 3));
    g.setAttribute("shade", new T.Float32BufferAttribute(this.shades, 3));
    g.computeVertexNormals();
    return new T.Mesh(g, mat);
  }
}

function tower(b: Batch, x: number, y: number, z: number) {
  b.pole(x, y, z, 5, 2, dark, 5, 16);
  for (let i = 0; i < 5; i++) b.pole(x, y + 2 + i * 5, z, 4 - i * 0.3, 5, i % 2 === 0 ? ivory : red, 3.7 - i * 0.3, 16);
  b.pole(x, y + 27, z, 3.7, 0.8, dark, 3.7, 16);
  b.pole(x, y + 27.8, z, 2.15, 3.6, 0xffea6c, 2.15, 12);
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12;
    b.pole(x + 3.45 * Math.sin(a), y + 27.8, z + 3.45 * Math.cos(a), 0.073, 1.2, dark, 0.073, 4);
    b.pole(x + 2.14 * Math.sin(a), y + 27.8, z + 2.14 * Math.cos(a), 0.13, 3.6, dark, 0.13, 4);
  }
  for (let j = 0; j < 24; j++) {
    const point = (k: number, h: number): Point => [
      x + Math.sin((k * tau) / 24) * 3.48,
      y + h,
      z + Math.cos((k * tau) / 24) * 3.48,
    ];
    b.quad(point(j, 29), point(j + 1, 29), point(j + 1, 29.13), point(j, 29.13), dark);
  }
  b.pole(x, y + 29.12, z, 2.14, 2.28, 0xffea6c, 2.14, 16);
  b.pole(x, y + 31.4, z, 3, 2.8, red, 0.25, 16);
  b.pole(x, y + 34, z, 0.18, 3, dark);
  for (let i = 0; i < 5; i++) {
    const h = y + 3 + 5 * i,
      r = 3.96 - 0.3 * i;
    b.box(x, h, z + r - 0.13, 0.78, 1.52, 0.23, dark);
    b.box(x, h - 0.14, z + r - 0.07, 1.1, 0.14, 0.38, ivory);
    b.box(x - r + 0.14, h, z, 0.25, 1.52, 0.79, dark);
    b.box(x - r + 0.03, h - 0.14, z, 0.38, 0.14, 1.1, ivory);
  }
}
function house(b: Batch, x: number, y: number, z: number) {
  const w = 3 + rng() * 3,
    h = 2.5 + Math.floor(rng() * 3) * 1.75;
  b.box(x, y, z, w, h, w, [0xfde5bd, 0xffb869, 0xfff8e5, 0xf19a76][Math.floor(rng() * 4)]);
  const r = w * 0.58,
    t = y + h;
  for (let i = 0; i < 4; i++) {
    const corner = (a: number): Point => [x + (a % 4 < 2 ? 1 : -1) * r, t, z + (a === 1 || a === 2 ? 1 : -1) * r];
    b.tri(corner(i + 1), corner(i), [x, t + 1.6, z], red);
  }
  b.box(x, t - 0.19, z, w + 0.35, 0.19, w + 0.35, 0x53332b);
  b.box(x - w * 0.24, t + 0.56, z + 0.55, 0.49, 0.92, 0.48, 0xb59274);
  for (let level = t - 1.81; level > y; level -= 2.13) {
    for (const s of [-1, 1]) {
      for (const d of [-1, 1]) {
        b.box(x + w * d * 0.24, level, z + w * s * 0.5, 0.71, 1.15, 0.1, 0x182849);
        b.box(x + w * s * 0.5, level, z + w * d * 0.24, 0.1, 1.15, 0.71, 0x182849);
        b.box(x + w * d * 0.24, level - 0.1, z + w * s * 0.5, 0.95, 0.1, 0.39, ivory);
        b.box(x + w * s * 0.5, level - 0.1, z + w * d * 0.24, 0.39, 0.1, 0.95, ivory);
      }
    }
  }
}
function arch(b: Batch, s: number) {
  const x = channel(s);
  const color = 0xd6b391;
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 5; i++) {
      const a = x + (64 + i * 34) * side;
      b.box(a, -1, -s, 8, 98, 11, color);
      b.box(a, 6, -s, 10, 2, 13, ivory);
      b.box(a, 78, -s, 10, 2, 13, ivory);
      b.box(a, 97, -s, 8, 5, 10, red);
    }
    for (let j = 0; j < 19; j++) {
      const at = (i: number, d: number, outer: boolean): Point => {
        const t = (tau * i) / 76;
        return [x + Math.sin(t) * side * 61, outer ? 97 : 55 + 38 * Math.cos(t), d - s];
      };
      b.quad(at(j, 5, false), at(j + 1, 5, false), at(j + 1, 5, true), at(j, 5, true), color);
      b.quad(at(j, 5, false), at(j, -5, false), at(j + 1, -5, false), at(j + 1, 5, false), dark);
      b.quad(at(j, -5, true), at(j + 1, -5, true), at(j + 1, -5, false), at(j, -5, false), color);
    }
  }
  b.box(x, 97, -s, 480, 1.7, 12, ivory);
  b.box(x, 100, -s, 480, 0.5, 8, red);
}

export function coast(scene: T.Scene) {
  rng = random(2301);
  const terrain = islands();
  function island(b: Batch, x: number, z: number, r: number, h: number, kind: number) {
    terrain.add(x, z, r, h, kind);
    if (kind === 0) {
      tower(b, x, h, z);
      const light = beacon(0xffc456, 28, z);
      light.position.set(x, h + 30, z);
      scene.add(light);
    }
    if (kind === 0 || kind === 1) {
      for (let j = 0; j < 8; j++) {
        const a = (tau * j) / 8;
        house(b, x + Math.sin(a) * r * 0.41, h - 0.18, z + Math.cos(a) * r * 0.41);
      }
    }
  }
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: lighting,
    vertexShader: `
   attribute vec3 shade;
   varying vec3 col,n,pos;
   void main(){
    pos=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    col=shade;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,
    fragmentShader:
      colors +
      `
   varying vec3 col,n,pos;
   void main(){
    vec3 N=gl_FrontFacing?n:-n;
    float l=dot(N,normalize(vec3(.77,.82,-.28)));
    float light=smoothstep(-.2,.36,l)*.35+max(l,0.)*.29;
    vec3 shadow=palette(vec3(.43,.59,.77),vec3(.52,.32,.51),vec3(.13,.15,.35));
    vec3 lit=palette(vec3(1.15,1.04,.86),vec3(1.28,.69,.42),vec3(.31,.38,.74));
    vec3 c=col*mix(shadow,lit,light*1.64);
    if(col.r>.84&&col.b<.22&&N.y>.3){
      float tiles=fract((pos.x+pos.z)*5.);
      c*=.71+.13*tiles+.16*step(.19,fract(pos.y*6.));
    }
    float illum=sunlight(pos+N*.45);
    c*=.64+.36*illum;
    if(col.g>.68&&col.b>.52){
      float seam=step(.965,fract(pos.y*1.5));
      c*=.84+.21*noise(pos.xz+pos.y)-seam*.09;
    }
    if(col.r>.99&&col.g>.9&&col.b<.49)c=vec3(1.,.92,.56);
    if(col.b>.28&&col.b<.29&&col.r<.1)c+=vec3(1.,.66,.19)*dusk;
    if(col.g<.73&&col.r>.17&&pos.y>.3){
     vec2 p=vec2(pos.x+pos.z,pos.y*2.);
     float stone=noise(p*.24)+.44*noise(p*1.19)+.2*noise(p*4.);
     c*=.88+.24*stone;
    }
    c+=.14*vec3(.12,.84,.89)*exp(-abs(pos.y)*.19);
    gl_FragColor=vec4(fog(c,pos),1.);
   }`,
  });
  const sections: T.Mesh[] = [];
  const rotors: T.Mesh[] = [];
  const balloons: T.Mesh[] = [];
  for (let j = 0; j <= 20; j++) {
    const b = new Batch();
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const s = j * 390 + i * 56 + rng() * 38;
        const r = rng() * 81 + 42;
        island(b, channel(s) + side * (r + 120 + rng() * 240), -s, r, (44 + rng() * 175) * (s < 440 ? 0.52 : 1), -1);
      }
      for (let i = 0; i < 3; i++) {
        const s = j * 390 + 130 * i + 65 + side * 25;
        const r = 30 + rng() * 31;
        const x = channel(s) + side * (r * 1.1 + 65 + rng() * 28);
        const kind = (j * 3 + i + (side === 1 ? 0 : 4)) % 7;
        if (j === 0 && i === 0 && side === 1) {
          island(b, 109, -158, 42, 28, 0);
        } else {
          island(
            b,
            j === 0 && i === 0 ? -118 : x,
            j === 0 && i === 0 ? -107 : -s,
            r,
            kind < 2 ? 12 + rng() * 24 : (25 + rng() * 98) * (s < 360 ? 0.48 : 1),
            kind,
          );
        }
        if (s > 100 && (kind === 3 || kind === 4)) {
          const X = channel(s) + side * 70;
          b.pole(X, -1, -s, 2.4, 47, ivory, 0.84);
          const rotor = new Batch();
          for (let k = 0; k < 3; k++) {
            const pt = (d: number, a: number): Point => [
              Math.cos((k * tau) / 3) * d - Math.sin((k * tau) / 3) * a,
              Math.sin((k * tau) / 3) * d + Math.cos((k * tau) / 3) * a,
              0,
            ];
            rotor.quad(pt(0, 0), pt(6, -1.45), pt(22, 0), pt(22, 0.69), ivory);
            rotor.tri(pt(22, 0.69), pt(22, 0), pt(25, 0.6), red);
          }
          rotor.box(0, -1, 0, 2, 2, 3, red);
          const mesh = rotor.mesh(material);
          mesh.position.set(X, 46, -s + 1.4);
          rotors.push(mesh);
          scene.add(mesh);
        }
      }
    }
    if ([3, 7, 9, 13, 15].includes(j)) arch(b, j * 390 + 220);
    sections.push(b.mesh(material));
    sections[j].layers.enable(2);
    sections[j].add(terrain.build());
    scene.add(sections[j]);
  }
  for (let j = 0; j < 44; j++) {
    const b = new Batch(),
      s = 290 + j * 157;
    const c = [red, 0xffaf29, 0x05b1ac][j % 3];
    const profile = [2, 4, 7, 9, 9.3, 8.7, 6.1, 0];
    const at = (i: number, k: number): Point => [
      Math.cos((tau * i) / 16) * profile[k],
      k * 3.35,
      Math.sin((tau * i) / 16) * profile[k],
    ];
    for (let i = 0; i < 16; i++)
      for (let k = 0; k < 7; k++)
        b.quad(at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k + 1), i % 2 || k === 3 ? c : ivory);
    b.box(0, -5, 0, 3, 2.3, 3, dark);
    for (const x of [-1, 1]) b.pole(x, -3, 0, 0.09, 3, ivory, 0.09, 4);
    const m = b.mesh(material);
    m.position.set(channel(s) + (j % 2 ? 1 : -1) * (50 + rng() * 110), 78 + rng() * 66, -s);
    balloons.push(m);
    scene.add(m);
  }
  return {
    dispose: terrain.dispose,
    update(s: number, time: number) {
      sections.forEach((part, i) => (part.visible = i * 390 - s < 1350 && i * 390 - s > -490));
      for (const rotor of rotors) {
        rotor.visible = Math.abs(s + rotor.position.z) < 880;
        if (rotor.visible) rotor.rotation.z = time * 0.68 + rotor.position.z;
      }
      for (const m of balloons) {
        m.visible = Math.abs(s + m.position.z) < 1220;
        if (m.visible) m.rotation.z = 0.07 * Math.sin(time * 0.7 + m.position.z);
      }
    },
  };
}
