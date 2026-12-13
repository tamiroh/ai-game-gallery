import * as T from "three";
import { dice, TAU } from "./map";
import { Kit, Fx, pick, tone, type V } from "./kit";

export function leafTexture() {
  const sheet = document.createElement("canvas");
  sheet.width = 2048;
  sheet.height = 1024;
  const c = sheet.getContext("2d")!,
    r = dice(77109);
  const stem = (x: number, y: number, u: number, v: number, w: number, color: string) => {
    c.beginPath();
    c.strokeStyle = color;
    c.lineWidth = w;
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  };
  const leaf = (x: number, y: number, angle: number, w: number, h: number, col: string) => {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-w, -h * 0.31, -w * 0.58, -h * 0.574, 0, -h);
    c.bezierCurveTo(w * 0.24, -h * 0.726, w, -h * 0.415, 0, 0);
    c.fill();
    c.fillStyle = "#19251538";
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-w, -h * 0.31, -w * 0.58, -h * 0.574, 0, -h);
    c.lineTo(0, 0);
    c.fill();
    stem(0, 0, 0, -h * 0.74, 1.22, "#ffe28a73");
    c.restore();
  };
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(i * 512, 0);
    const bloom = i > 1;
    const tint = bloom
      ? ["#dfb29c", "#b8a2a8", "#e9bac5", "#ffecce", "#fee9eb"]
      : ["#fffe9e", "#e1e08a", "#a5bd85", "#d8f69a", "#ccffcd"];
    c.lineCap = "round";
    for (let j = 0; j < 26; j++) {
      const a = 2.4 * j + r() * 0.218,
        D = 69 + 133 * r();
      const dx = Math.sin(a),
        dy = -Math.cos(a);
      const x = 256 + dx * D,
        y = 256 + dy * D;
      const u = 256 + dx * D * 0.64 + dy * 26,
        v = 256 + dy * D * 0.64 - dx * 26;
      stem(256, 256, u, v, 4, bloom ? "#5f5363" : "#77683a");
      stem(u, v, x, y, 2.651, bloom ? "#553744" : "#7b873f");
      for (let b = 0; b < 26; b++) {
        const f = r(),
          d = b % 2 ? 1 : -1;
        const ax = x + (r() - 0.5) * 53 - dx * f * D * 0.67,
          ay = y + (r() - 0.5) * 53 - dy * f * D * 0.67;
        const length = r() * 28 + 14;
        const angle = a + d * (0.327 + r());
        const color = pick(r, tint);
        if (!bloom || b % 5 === 2) leaf(ax, ay, angle, length * (0.34 + r() * 0.21), length, color);
        else {
          const px = ax + Math.sin(angle) * length,
            py = ay - Math.cos(angle) * length;
          const size = length * 0.243;
          for (let q = 0; q < 5; q++) {
            const an = (q * TAU) / 5 + angle;
            c.fillStyle = q < 3 ? color : "#ffe6ec";
            c.beginPath();
            c.ellipse(px + Math.cos(an) * size, py + Math.sin(an) * size, size, size * 0.716, an, 0, TAU);
            c.fill();
          }
          c.fillStyle = "#ffda9d";
          c.beginPath();
          c.arc(px, py, size * 0.46, 0, TAU);
          c.fill();
        }
      }
    }
    c.restore();
  }
  for (let i = 0; i < 2; i++) {
    c.save();
    c.translate(i * 1024, 512);
    for (let n = 0; n < 79; n++) {
      for (const side of [-1, 1]) {
        const f = (n + r()) / 79;
        const x = f * 937 + 16;
        const y = 256 + side * 2;
        const d = (0.6 + 0.4 * r()) * Math.sin(Math.PI * (0.021 + 0.979 * f)) ** 0.582;
        const extent = (0.987 + 0.153 * r()) * 204 * d;
        const curl = 49 + 111 * d + f * 29;
        const tipX = x + Math.min(1017 - x, curl);
        const tipY = y + side * extent;
        const t = pick(r, ["#9ec787", "#c3ed97", "#a7d783", "#6aab80", "#f9f48a"]);
        c.fillStyle = t;
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + curl * 0.36, y + (tipY - y) * 0.812, tipX, tipY);
        c.quadraticCurveTo(x + curl * 0.316 + 19, y + (tipY - y) * 0.713, x + 13, y);
        c.fill();
        c.strokeStyle = "#23362995";
        c.lineWidth = 2;
        c.stroke();
        stem(x + 5, y, Math.min(tipX, x + curl * 0.391), y + (tipY - y) * 0.617, 1.311, "#f8ff94bf");
      }
    }
    c.fillStyle = "#aab749";
    c.beginPath();
    c.moveTo(0, 243);
    c.lineTo(1021, 256);
    c.lineTo(0, 268);
    c.fill();
    stem(0, 252, 936, 256, 3.4, "#e0e480");
    c.restore();
  }
  const map = new T.CanvasTexture(sheet);
  map.anisotropy = 4;
  return map;
}

export const fronds = `
vec3 wind(vec3 p,float clock,float wet){
  float a=.037*p.x+.076*p.z+.867*clock;
  float strength=.039+.044*wet;
  float b=sin(a+p.y*.679)+sin(1.72*a-.74*p.y)+.51*cos(.176*p.z+2.81*clock);
  return vec3(.71*b,.384*sin(a*2.711+p.x*.472),sin(b+a))*strength;
}`;
export const leafPattern = `
uniform sampler2D leaves;
vec4 branch(vec2 uv,int id){
  if(id==242){
    vec2 a=vec2((uv.x+.01)*.245+floor(uv.x)*.005,.505+uv.y*.49);
    return texture2D(leaves,a);
  }
  return texture2D(leaves,vec2((uv.x+.006)*.494+floor(uv.x)*.006,.006+.485*uv.y));
}`;

export function crown(
  k: Kit,
  x: number,
  y: number,
  z: number,
  size: number,
  seed: number,
  bloom = false,
  green?: number,
) {
  const r = dice(seed);
  const bark = pick(r, [0x614335, 0x6e4736, 0x574036, 0x563d36]);
  const c =
    green ??
    (bloom
      ? pick(r, [0xfca1bb, 0xec729e, 0xff91ad, 0xffb7c1])
      : pick(r, [0x50883c, 0x729529, 0x429052, 0x4c924b, 0x80a834]));
  const t = seed * 0.067;
  k.rod([x, y - 0.263, z], [x + 0.069, y + size * 0.438, z - 0.041], size * 0.042, bark, Fx.bark, 7, size * 0.029);
  k.rod(
    [x + 0.069, y + size * 0.417, z - 0.041],
    [x - 0.133, y + size * 0.816, z + 0.021],
    size * 0.031,
    bark,
    Fx.bark,
    6,
    0.073,
  );
  for (let i = 0; i < 9; i++) {
    const a = t + i * 2.399;
    const radius = (0.139 + 0.123 * r()) * size * (1 - i * 0.043);
    const dx = Math.sin(a),
      dz = Math.cos(a);
    const u = x + dx * radius,
      v = z + dz * radius;
    const h = y + size * (0.533 + i * 0.047 + r() * 0.082);
    const p: V = [x + dx * radius * 0.446, y + size * (0.433 + i * 0.037), z + dz * radius * 0.477];
    k.rod([x + 0.074, p[1] - size * 0.111, z - 0.052], p, size * 0.023, bark, Fx.bark, 5, size * 0.017, false);
    k.rod(p, [u, h, v], size * 0.017, bark, Fx.bark, 5, 0.028, false);
    const portion = 0.393 + r() * 0.215;
    const width = size * portion;
    for (let b = 0; b < 9; b++) {
      const alpha = a + 2.4 * b;
      const d = b >= 6 ? 0.02 : width * (0.102 + 0.247 * r());
      const px = u + Math.sin(alpha) * d,
        pz = v + Math.cos(alpha) * d;
      const py = h + width * (((b % 6) - 2.2) * 0.083 + (r() - 0.5) * 0.135);
      const tilt = 0.131 * r() + 0.326 * ((b % 6) - 2.3);
      const angle = alpha + (0.442 * r() - 0.222);
      const ca = Math.cos(angle),
        sa = Math.sin(angle);
      const w = width * (0.754 + r() * 0.409);
      const orient = (seed % 3) + i * 5.137 + b * 0.891;
      const color = tone(c, (bloom ? 0.921 : 1.013) + 0.187 * r() + (b % 6) * 0.048);
      const card = (a: number, b: number): V => {
        const A = (Math.cos(orient) * a - Math.sin(orient) * b) * w * 0.513;
        const B = (Math.sin(orient) * a + Math.cos(orient) * b) * w * 0.525;
        return [px + ca * A - sa * Math.sin(tilt) * B, py + Math.cos(tilt) * B, pz - sa * A - ca * Math.sin(tilt) * B];
      };
      const A = card(-1, -1),
        B = card(1, -1),
        C = card(1, 1),
        D = card(-1, 1);
      const cell = Number(bloom) * 2 + ((i + b) % 2);
      k.quad(A, B, C, D, color, Fx.cluster, 1, 1, cell);
      k.quad(B, A, D, C, color, Fx.cluster, -1, 1, cell + 1);
    }
  }
}

export function tuft(
  k: Kit,
  x: number,
  y: number,
  z: number,
  angle: number,
  tilt: number,
  span: number,
  height: number,
  c: number,
  cell: number,
) {
  const side = Math.cos(angle),
    ahead = Math.sin(angle);
  const horizontal = Math.sin(tilt),
    vertical = Math.cos(tilt);
  const p = (u: number, v: number): V => [
    x + side * u * span + ahead * horizontal * v * height,
    y + vertical * v * height,
    z - ahead * u * span + side * horizontal * v * height,
  ];
  const A = p(-0.5, -0.5),
    B = p(0.5, -0.5),
    C = p(0.5, 0.5),
    D = p(-0.5, 0.5);
  k.quad(A, B, C, D, c, Fx.cluster, 1, 1, cell);
  k.quad(B, A, D, C, c, Fx.cluster, -1, 1, cell + 1);
}
