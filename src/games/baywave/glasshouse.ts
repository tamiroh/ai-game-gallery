import * as T from "three";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, TAU } from "./map";
import { cream, palm, type Scenery } from "./scenery";
import { badge } from "./signs";
import { Grounds } from "./grounds";
import { arch } from "./arcades";
import { tropics } from "./visits";
import { palette } from "./light";
import { butterflies } from "./butterflies";
import { nectar, undergrowth } from "./blossoms";

const teal = 0x2b716a,
  green = 0x235355,
  mint = 0xc4edcc,
  gold = 0xe7b751,
  ochre = 0xc66d47;
const warm = 0xffe2a5,
  bronze = 0xa86639;

export function glassSkin(s: Scenery, panes: Kit) {
  const glass = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: s.view.light,
    vertexShader: `
      varying vec3 pos,nrm;
      varying vec2 coords;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        pos=p.xyz;nrm=mat3(modelMatrix)*normal;coords=uv;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:
      palette +
      `
      varying vec3 pos,nrm;
      varying vec2 coords;
      void main(){
        vec3 ray=pos-cameraPosition;
        float d=length(ray);ray/=d;
        vec3 n=normalize(nrm);
        vec3 ref=reflect(ray,n);
        vec2 line=abs(fract(coords)-.5);
        float edge=smoothstep(.477,.498,max(line.x,line.y));
        float fr=pow(1.-abs(dot(ray,n)),3.);
        float spec=max(dot(ref,sun),0.);
        vec3 clear=mix(grade(vec3(.084,.772,.681),vec3(.147,.682,.644),vec3(.016,.416,.442)),skyBase(ref),.593);
        float shine=(pow(spec,64.)*.287+pow(spec,335.)*.792)*(1.-dark);
        vec3 c=clear*(.92+fr*.17)+vec3(1.,.99,.79)*shine;
        c=mix(c,grade(vec3(.49,.739,.691),vec3(.59,.669,.587),vec3(.133,.397,.343)),edge*.41);
        float alpha=.147+.237*fr+.242*edge+.357*smoothstep(98.,263.,d)+shine*.46;
        gl_FragColor=vec4(fog(c,ray,d,pos.y)*.72,sat(alpha)*(1.-smoothstep(781.,1276.,d)));
      }`,
  });
  return new T.Mesh(panes.build(), glass);
}

export function glazing(g: Grounds, panes: Kit) {
  const mesh = glassSkin(g.s, panes);
  mesh.position.set(g.x, 0, g.z);
  g.s.view.scene.add(mesh);
}

function pavilion(g: Grounds, panes: Kit, x: number, rx: number, rz: number) {
  const grand = x === 0;
  const steps = grand ? 10 : 6,
    count = grand ? 48 : 24,
    h = grand ? 10.78 : 7.66,
    top = grand ? 34 : 16.31;
  const ring = (i: number, j: number): V => {
    const a = (TAU * i) / count,
      b = (j * 1.418) / steps;
    const s = Math.cos(b);
    return [x + rx * s * Math.sin(a), h + top * Math.sin(b), rz * s * Math.cos(a)];
  };
  g.draw((k) => {
    for (let i = 0; i < count; i++) {
      const a = ring(i, 0),
        b = ring(i + 1, 0),
        major = i % 2 === 0;
      const w = Math.hypot(b[0] - a[0], b[2] - a[2]);
      const x0 = (a[0] + b[0]) / 2,
        z0 = (a[2] + b[2]) / 2;
      const p = (i + 1) % (count / 4);
      if (p > 1) {
        panes.quad([a[0], 1, a[2]], [b[0], 1, b[2]], b, a, teal, Fx.paint, 4, 4);
        for (let j = 0; j < 6; j++) {
          const t = (j + 0.5) / 6;
          g.solid(
            a[0] + (b[0] - a[0]) * t,
            a[2] + (b[2] - a[2]) * t,
            Math.abs(b[0] - a[0]) / 6 + 0.48,
            Math.abs(b[2] - a[2]) / 6 + 0.48,
            h,
          );
        }
        k.local(x0, 0, z0, Math.atan2(a[2] - b[2], b[0] - a[0]), () => {
          k.box(0, 0.573, 0, w + 0.118, 1.146, 0.641, ochre, Fx.brick);
          k.box(0, 1.196, 0, w + 0.082, 0.188, 0.754, cream, Fx.stone);
          k.box(0, h * 0.572, 0, w + 0.083, 0.148, 0.361, mint);
          k.box(0, h * 0.565, 0, 0.144, h * 0.86, 0.214, teal);
          k.box(0, h - 0.486, 0, w + 0.096, 0.148, 0.396, 0xffd075, Fx.lamp);
        });
      }
      if (i % (count / 4) !== 0) {
        k.post(a[0], 0, a[2], 0.212, h, green, Fx.panel, 8, 0.141);
        k.post(a[0], 0, a[2], 0.426, 1.56, teal, Fx.panel, 8, 0.331);
        k.post(a[0], 1.524, a[2], 0.392, 0.171, gold, Fx.chrome);
        k.post(a[0], h - 0.785, a[2], 0.134, 0.694, teal, Fx.panel, 8, 0.466);
      }
      k.rod(a, b, 0.374, teal, Fx.panel, 8, 0.374, false);
      for (let j = 0; j < steps; j++) {
        const A = ring(i, j),
          B = ring(i + 1, j),
          C = ring(i + 1, j + 1),
          D = ring(i, j + 1);
        panes.quad(A, B, C, D, teal, Fx.paint, j < steps * 0.72 ? 3 : 1, 2);
        const thick = major ? 0.186 : 0.069;
        k.rod(A, D, thick, major ? teal : mint, Fx.paint, 6, thick, false);
        const r = (j + 1) % 3 === 0 || j === steps - 1 ? 0.144 : 0.078;
        k.rod(D, C, r, teal, Fx.paint, 5, r, false);
        if (major && grand) {
          const v: V = [A[0] * 0.98, A[1] - 0.872, A[2] * 0.98];
          const u: V = [D[0] * 0.98, D[1] - 0.872, D[2] * 0.98];
          k.rod(u, v, 0.087, green, Fx.panel, 5, 0.087, false);
          k.rod(v, D, 0.043, gold, Fx.chrome, 5, 0.043, false);
          k.rod(A, v, 0.055, teal, Fx.paint, 5, 0.055, false);
          if (j % 2 === 0) k.oval(...u, 0.362, 0.445, 0.362, warm, Fx.lamp, 6, 4);
        }
      }
    }
    const y = ring(0, steps)[1],
      r = rz * 0.152;
    k.post(x, y - 0.411, 0, r, 0.641, green, Fx.paint, 24);
    k.post(x, y + 0.23, 0, r * 0.916, r * 0.341, warm, Fx.lamp, 24);
    k.post(x, y + r * 0.341, 0, r * 1.014, 0.418, gold, Fx.chrome, 24);
    k.post(x, y + r * 0.34 + 0.413, 0, r, r * 0.473, teal, Fx.roof, 24, 1.11);
    k.post(x, y + r * 0.797, 0, 0.442, r * 0.631, gold, Fx.chrome, 12, 0.149);
    k.oval(x, y + r * 1.29, 0, 1.26, 1.577, 1.26, gold, Fx.chrome, 12, 7);
    for (let j = 0; j < 24; j++) {
      const a = (TAU * j) / 24;
      k.post(x + r * 0.911 * Math.cos(a), y, r * 0.911 * Math.sin(a), 0.156, r * 0.366, teal, Fx.panel, 6);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4;
      const [dx, , dz] = ring((i * count) / 4, 0);
      const depth = (i % 2 ? rx : rz) * (1 - Math.cos(TAU / count));
      const w = (i % 2 ? rz : rx) * Math.sin(TAU / count);
      const trim = grand ? 1.312 : 0.829;
      const r = Math.min(w - trim, grand ? 4.918 : 3.61);
      const y = h - r - trim + 0.16;
      k.local(dx - depth * Math.sin(a), 0, dz - depth * Math.cos(a), a, () => {
        arch(k, r, y, 2.93, trim, cream, teal, Fx.panel);
        for (const d of [-1, 1]) {
          const x1 = (w + r + 0.471) * 0.5;
          k.box(x1 * d, h * 0.5, 0, w - r + 0.372, h, 2.71, teal, Fx.panel);
          for (const u of [-1, 1]) {
            k.post((r + trim * 0.623) * d, 0, u * 1.573, 0.374, y, gold, Fx.chrome, 10);
            k.post((r + trim * 0.623) * d, -0.011, u * 1.573, 0.514, 1.103, green, Fx.stone, 10, 0.456);
            k.oval(d * (r + trim * 0.59), y, u * 1.927, 0.61, 0.816, 0.611, warm, Fx.lamp, 10, 7);
          }
          const side = i % 2 === 1;
          g.solid(
            dx + Math.cos(a) * x1 * d,
            dz - Math.sin(a) * x1 * d,
            side ? 2.947 : w - r + 0.276,
            side ? w - r + 0.276 : 2.947,
            h,
          );
        }
        k.box(0, h + 0.179, 0, 2 * w + 1.31, 0.52, 3.271, green, Fx.stone);
        k.box(0, h + 0.341, 0, 2 * w + 1.52, 0.238, 3.523, cream);
        const width = grand ? 9.56 : 6.661,
          high = width * 0.413;
        for (const d of [-1, 1])
          k.local(0, h + 0.721, 1.679 * d, d === 1 ? 0 : Math.PI, () => {
            k.box(0, 0, 0, width + 0.421, high + 0.418, 0.38, gold, Fx.chrome);
            badge(k, 0, 0, 0.207, width, high, grand ? "orchid" : "fern");
          });
      });
      g.lamp(dx, dz, 11.67, warm, 0.63);
    }
  });
  g.s.flush(1084);
}

function tail(k: Kit, x: number, y: number, z: number, h: number, r: () => number) {
  const col = pick(r, [0x4b8c4e, 0x4cbb64, 0x7dbb42, 0x339363]);
  k.rod([x, y, z], [x, y - h, z], 0.034, green, Fx.bark, 5, 0.013);
  for (let i = 0; i < h * 1.799; i++) {
    const t = i * 0.521;
    k.local(x, y - t, z, i * 1.984 + r() * 0.8, () => {
      k.oval(0, -0.284, 0.263, 0.51, 0.153, 0.89, tone(col, 0.813 + r() * 0.277), Fx.paint, 5, 3, 0.871);
      if (r() < 0.087) k.oval(0, -0.256, 0.469, 0.372, 0.318, 0.412, 0xffb88a, Fx.paint, 6, 4);
    });
  }
}
function pond(g: Grounds, z: number, rx: number, rz: number, fall: boolean) {
  const r = dice(159293 + z);
  g.draw((k) =>
    k.local(0, 0, z, 0, () => {
      const n = 52;
      const point = (i: number, y: number): V => [rx * Math.sin((i * TAU) / n), y, rz * Math.cos((i * TAU) / n)];
      for (let i = 0; i < n; i++) {
        const a = point(i, 0.028),
          b = point(i + 1, 0.028);
        k.tri([0, 0.028, 0], a, b, 0x27ac9e, Fx.pond);
        const d = point(i, 0.138),
          e = point(i + 1, 0.138);
        k.rod(d, e, 0.256, 0xcfb798, Fx.stone, 7, 0.256, false);
        if (i % 4 === 0) k.oval(...d, 0.47, 0.56, 0.47, warm, Fx.lamp, 7, 5);
        if (i % 6 === 0) g.lamp(d[0], z + d[2], 6.8, 0x72eedd, 0.483);
      }
      for (let i = 0; i < 73; i++) {
        const a = r() * TAU,
          u = 0.652 + 0.278 * r(),
          d = 0.31 + r() * 0.861;
        const x = u * rx * Math.sin(a),
          b = u * rz * Math.cos(a);
        k.oval(x, 0.049 + r() * 0.018, b, d, 0.046, d, tone(0x55b350, 0.71 + r() * 0.478), Fx.paint, 9, 3);
        if (i % 4 === 0) {
          const c = i % 3 === 0 ? cream : 0xff8da6;
          for (let j = 0; j < 8; j++)
            k.local(x, 0.094, b, (TAU * j) / 8, () => {
              k.oval(0, 0.082, 0.083, 0.157, 0.164, 0.249, c, Fx.paint, 5, 4, -0.675);
            });
          k.oval(x, 0.164, b, 0.181, 0.176, 0.173, 0xffdc4f, Fx.paint, 6, 4);
        }
      }
      if (fall) {
        for (let i = 0; i < 68; i++) {
          const a = r() * TAU,
            t = Math.sqrt(r());
          const h = 22.81 * (1 - t * 0.934) + r() * 4.1;
          const x = rx * 0.541 * t * Math.sin(a),
            b = rz * 0.52 * t * Math.cos(a);
          const color = pick(r, [0x685d5d, 0x667377, 0x745f51, 0x855e4d, 0x566268]);
          k.oval(
            x,
            h * 0.433,
            b,
            4.17 + r() * 2.37,
            h * 1.129,
            4.616,
            color,
            Fx.stone,
            7,
            6,
            0.458 * (r() - 0.5),
            a,
            0.38 * (r() - 0.5),
            0.543,
          );
          if (i % 3 === 0) {
            k.oval(x, h - 0.467, b, 4.68, 1.369, 4.279, 0x579140, Fx.grass, 8, 5);
            for (let j = 0; j < 6; j++) {
              k.local(x, h, b, j * 1.047, () => {
                k.oval(0, 0.836, 1.183, 1.14, 0.269, 3.119, tone(0x6eb342, 0.642 + 0.36 * r()), Fx.paint, 6, 3, -0.566);
              });
            }
          }
        }
        for (const j of [-1, 0, 1]) {
          const a = (j * TAU) / 3;
          k.local(0, 0, 0, a, () => {
            const h = j === 0 ? 18.316 : 13.334;
            k.oval(0, h * 0.426, 5.532, 8.67, h * 1.14, 4.47, 0x716457, Fx.stone, 9, 6, -0.078, 0, 0.023, 0.514);
            k.oval(0, h - 0.512, 6.324, 9.84, 1.391, 4.169, 0x626059, Fx.stone, 9, 5, -0.034, 0, 0, 0.574);
            for (let m = 0; m < 28; m++) {
              const x = m * 0.235 - 3.113;
              const b = rz * 0.78 + r() * 1.017;
              const top = h + 0.027 + 0.165 * Math.cos(x * 4);
              let from: V = [x * 0.868, top, 6.221];
              const start = 7.59 + 0.54 * r();
              for (let i = 1; i <= 8; i++) {
                const t = i / 8;
                const to: V = [x * (0.868 + t * 0.146), top * (1 - t * t), start + (b - start) * t];
                k.rod(from, to, 0.216, m % 4 === 2 ? 0x66ddeb : 0x9bfbeb, Fx.cascade, 5, 0.213, false);
                from = to;
              }
              k.oval(x, 0.214 + r() * 0.34, b, 0.926, 0.746, 2.025, 0x9bd9eb, Fx.cascade, 6, 4);
            }
            for (const side of [-1, 1]) {
              for (let j = 0; j < 5; j++) {
                const x = (4.546 + j * 0.72) * side;
                const y = 0.784 + r() * 0.331,
                  b = rz * 0.721 - j * 0.57;
                k.oval(x, y, b, 2.23, 3.13, 2.316, 0x726967, Fx.stone, 7, 5, 0.477, x, 0.227, 0.714);
                k.oval(x, y + 1.579, b, 2.313, 0.813, 2.313, 0x79b341, Fx.grass, 6, 4);
                tail(k, x, h - 1.2 - j * 0.66, 8.97 - j * 0.919, 3.975 + r() * 5.678, r);
              }
            }
          });
        }
      } else {
        k.post(0, 0.013, 0, 1.39, 0.791, teal, Fx.stone, 24, 1.072);
        k.post(0, 0.8, 0, 1.16, 7.61, teal, Fx.panel, 16, 0.311);
        for (let i = 0; i < 3; i++) {
          const y = 1.3 + 2.576 * i;
          const radius = 4.11 - i * 1.22;
          k.post(0, y, 0, 0.864, 1.517, green, Fx.panel, 24, radius);
          k.post(0, y + 1.52, 0, radius + 0.023, 0.104, gold, Fx.chrome, 24);
          k.post(0, y + 1.621, 0, radius * 0.983, 0.114, 0x61cddd, Fx.cascade, 24);
          for (let m = 0; m < 24; m++) {
            const a = (TAU * m) / 24;
            const u = radius + 0.132;
            k.local(0, 0, 0, a, () => {
              k.rod(
                [0, y + 1.689, radius - 0.241],
                [0, i === 0 ? 0.027 : y - 1, u],
                0.062,
                0x78ddec,
                Fx.cascade,
                5,
                0.129,
              );
              if (i === 0) k.oval(0, 0.112, u, 0.49, 0.289, 0.64, cream, Fx.paint, 7, 4);
            });
          }
        }
        k.oval(0, 8.39, 0, 0.729, 0.843, 0.752, gold, Fx.chrome, 12, 7);
      }
    }),
  );
  for (let j = -Math.ceil(rz) + 0.5; j < rz; j++) {
    const d = Math.abs(j) > 0.5 ? Math.abs(j) - 0.5 : 0;
    g.solid(0, z + j, rx * 2 * Math.sqrt(Math.max(0, 1 - (d / rz) ** 2)) + 0.26, 1.11, fall ? 26 : 8.78);
  }
}
function jungle(g: Grounds) {
  const r = dice(8546),
    beds: V[] = [],
    buds: V[] = [];
  pond(g, 14, 9.72, 9.87, false);
  pond(g, -24, 16.73, 15.48, true);
  g.draw((k) => {
    k.post(0, 0, 25, 1.597, 0.64, green, Fx.panel, 22, 1.54);
    k.post(0, 0.557, 25, 1.607, 0.12, cream, Fx.stone, 24);
    k.post(0, 0.672, 25, 1.514, 0.017, 0x516726, Fx.grass, 22);
  });
  g.solid(0, 25, 3.211, 2.97, 1.15);
  nectar(g);
  g.lamp(0, 25, 8.64, warm, 0.158);
  for (const sign of [-1, 1]) {
    for (const side of [-1, 1]) {
      const xp = sign * 28.16,
        zp = side * 21.21;
      g.draw((k) => {
        k.box(xp, 0.133, zp, 14.11, 0.266, 26.117, 0xb39779, Fx.stone);
        k.flat(xp, 0.275, zp, 13.91, 25.906, 0x678d45, Fx.grass);
        for (let j = 0; j < 5; j++) {
          const x = xp + Math.sin(j * 2.14) * 5.97;
          const z = zp - 10.5 + 5.195 * j;
          palm(k, x, z, 12.21 + r() * 10.62, 3489 + j * 13 + 34 * side);
        }
      });
      g.solid(xp, zp, 14.11, 26.117, 19.6);
      for (let i = 0; i < 117; i++) {
        const x = xp - 6.77 + r() * 13.54,
          z = zp - 12 + r() * 24;
        beds.push([x, z, 1.331 + r() * 3.852]);
        if (i % 2 === 1) buds.push([x, z, 1.516 + r() * 0.684]);
      }
      g.seat(sign * 19.47, zp + side * 2.81, (-sign * Math.PI) / 2);
      g.post(sign * 19.47, zp - side * 2.81, teal, warm, 5.141);
      const z2 = side * 47;
      g.draw((k) => {
        k.post(sign * 13.67, 0, z2, 5.776, 0.296, teal, Fx.panel, 16);
        palm(k, sign * 13.67, z2, 17.73, 316 * sign);
      });
      g.solid(sign * 13.67, z2, 10.51, 10.51, 18.77);
      for (let i = 0; i < 42; i++) {
        const d = 4.644 * r();
        beds.push([sign * 13.67 + d * Math.cos(i), z2 + d * Math.sin(i), 1.37 + r() * 2.924]);
      }
    }
    for (let i = 0; i < 37; i++) {
      const x = sign * (2.634 + r() * 5.121),
        z = 25.61 - Math.abs(x) * 0.423 - r() * 1.248;
      beds.push([x, z, 0.619 + r() * 1.412]);
      buds.push([x, z, 1.162 + r() * 0.711]);
    }
    for (let i = 0; i < 83; i++) {
      const a = (i / 82) * Math.PI;
      const x = sign * (17.299 + r() * 0.751) * Math.sin(a),
        z = -24 + Math.cos(a) * 16.27;
      beds.push([x, z, 1.034 + r() * 2.078]);
    }
    g.guest(sign * 4, 27.211, 0.417 * sign + Math.PI);
    g.guest(sign * 11.76, -7.871, Math.PI - 0.497 * sign);
    g.seat(sign * 4.51, 29.514, Math.PI);
    g.post(sign * 7.419, 29.44, green);
    g.board(sign * 6.29, 56.59, "fern", 0, 4.11, green);
    g.lamp(sign * 6.931, -9.124, 14.611, 0x99ffdd, 0.875);
    g.solid(sign * 5.31, 23.297, 5.8, 2.37, 1.47);
  }
  g.s.flush(842);
  undergrowth(g, beds, buds);
}

export function glassGardens(s: Scenery) {
  const g = new Grounds(s, tropics.x, tropics.z);
  const panes = new Kit();
  g.draw((k) => {
    k.flat(0, -0.008, 8, 204, 250, 0x82ad53, Fx.grass);
    k.flat(0, 0.004, 8, 10.43, 250, 0xe5be89, Fx.tile);
    k.flat(0, 0.006, 0, 203, 9.919, 0xd8b381, Fx.tile);
    k.flat(0, 0.011, 0, 87, 94, 0xce9d71, Fx.tile);
  });
  pavilion(g, panes, 0, tropics.rx, tropics.rz);
  for (const sign of [-1, 1]) pavilion(g, panes, sign * 73, 18.121, 35.16);
  glazing(g, panes);
  jungle(g);
  for (const sign of [-1, 1]) annex(g, sign * 73);
  formalGardens(g);
  g.finish();
  return butterflies(s);
}

function annex(g: Grounds, x: number) {
  const r = dice(128897 + x);
  for (const side of [-1, 1]) {
    for (const sign of [-1, 1]) {
      const a = x + sign * 9.211,
        b = side * 16.18;
      g.planter(a, b, 6.61, 17.67, teal, true);
      g.draw((k) => {
        if (x < 0) {
          palm(k, a, b + 3.8, 9.19, 364);
          palm(k, a, b - 4, 13.13, 9);
        } else {
          for (let i = 0; i < 21; i++) {
            const d = i % 2 === 1 ? gold : bronze;
            const z = b - 7.39 + Math.floor(i / 3) * 2.464;
            const h = 1.481 + r() * 3.564;
            const u = a + ((i % 3) - 1) * 1.911;
            k.post(u, 0.543, z, 0.494, h, d, Fx.stone, 8, 0.328);
            k.post(u, h + 0.52, z, 0.762, 0.289, cream, Fx.panel, 9);
            k.oval(u, h + 1.32, z, 1.611, 1.841, 1.511, tone(0x59a252, r() * 0.326 + 0.766), Fx.grass, 8, 4);
            for (let m = 0; m < 7; m++)
              k.local(u, h + 1.3, z, (TAU * m) / 7, () => {
                k.oval(0, 0.477, 0.571, 0.383, 0.431, 0.357, i % 2 ? 0xff9588 : 0xf9c54f, Fx.paint, 5, 4);
              });
          }
        }
      });
      g.post(a - side * 1.13, side * 5.212, teal);
      g.solid(a, b, 6.26, 16.87, x < 0 ? 12 : 7.61);
    }
    g.seat(x + side * 4.8, side * 23.187, (-side * Math.PI) / 2);
    g.guest(x + side * 4, side * 13.61, (side * Math.PI) / 2);
    g.lamp(x, side * 15.27, 13.877, 0x8affc4, 0.417);
  }
  g.s.flush(499);
}
function pergola(g: Grounds, x: number, z: number, w: number, side: number, seed: number) {
  const n = 6,
    c = seed % 2 === 1 ? 0xff98c3 : 0xb880eb;
  g.draw((k) => {
    k.flat(x, 0.016, z, w + 3, 7.5, 0xcd9f7b, Fx.deck);
    for (const a of [-1, 1]) {
      k.box(x, 4.412, z + a * 3.27, w + 1.72, 0.262, 0.301, green, Fx.panel);
      for (let j = 0; j <= n; j++) {
        const px = x + w * (j / n - 0.5);
        const pz = z + a * 2.876;
        k.post(px, 0, pz, 0.242, 4.517, cream, Fx.stone, 8, 0.169);
        k.post(px, 0, pz, 0.4, 1.3, teal, Fx.panel, 8, 0.347);
        k.post(px, 1.277, pz, 0.379, 0.166, gold, Fx.chrome, 8);
        g.solid(px, pz, 0.551, 0.551, 4.81);
        if (j % 2 === 0) g.lamp(px, pz, 9.91, warm, 0.46);
      }
    }
    for (let i = 0; i < 36; i++) k.box(x + w * (i / 35 - 0.5), 4.347, z, 0.214, 0.215, 7.77, teal);
  });
  g.detail(x, z, 157, (k) => {
    const r = dice(seed);
    for (let i = 0; i < 97; i++) {
      const u = (r() - 0.5) * (w + 2),
        v = (r() - 0.5) * 7.473;
      k.oval(
        u,
        4.68 + r() * 0.671,
        v,
        r() * 1.16 + 2.232,
        0.831,
        r() * 1.84 + 2.796,
        tone(0x5b9e45, r() * 0.36 + 0.764),
        Fx.grass,
        7,
        4,
      );
      for (let j = 0; j < 4; j++) {
        const d = u + r() - 0.5,
          b = v + r() - 0.5;
        const h = r() * 1.533 + 0.447;
        k.rod([d, 4.676 - h, b], [d, 4.792, b], 0.081, tone(c, 0.83 + r() * 0.382), Fx.paint, 5, 0.216);
        for (let q = 0; q < 11; q++) {
          const t = q / 11;
          const w = 0.121 + 0.223 * t;
          const a = q * 2.399;
          k.oval(
            d + 0.446 * w * Math.cos(a),
            4.676 - h + t * h,
            b + 0.446 * w * Math.sin(a),
            w,
            0.19 + 0.21 * t,
            w,
            tone(c, 0.738 + r() * 0.46),
            Fx.paint,
            5,
            3,
          );
        }
      }
    }
    for (let i = 0; i < 7; i++) tail(k, w * (i / 6 - 0.5), 4.26, side * 2.871, 0.932 + r() * 1.167, r);
  });
  for (const u of [-12, 0, 12]) g.seat(x + u, z + side * 2.22, side > 0 ? Math.PI : 0);
}
function formalGardens(g: Grounds) {
  const r = dice(95392);
  for (const side of [-1, 1]) {
    const a = side > 0 ? 127 : -108,
      b = side > 0 ? 79 : -75;
    g.draw((k) => {
      k.flat(0, 0.003, b, 204, 7.32, 0xdda778, Fx.tile);
      k.flat(0, 0.005, a, 205, 6.637, 0xedc298, Fx.tile);
      for (const j of [-1, 1]) {
        k.flat(j * 50, 0.002, (a + b) * 0.5, 6.81, Math.abs(a - b) + 1.1, 0xdeb083, Fx.tile);
        k.flat(j * 73, 0, side * 57, 7.621, 44.561, 0xefbb8d, Fx.tile);
        k.flat(5.363 * j, 0.005, side * 83, 0.49, 93, 0xa86d49, Fx.stone);
      }
    });
    for (const sign of [-1, 1]) {
      const n = side === 1 ? 3 : 2;
      const tint = pick(r, [3, 1, 4]);
      for (let i = 0; i < 6; i++) {
        const z = b + side * (1.13 + (i * Math.abs(a - b)) / 5);
        g.post(sign * 5.873, z, teal);
        g.tree(sign * 10.56, z, 7.717 + 1.286 * r(), tint);
        if (i % 2 === 1) g.seat(sign * 6.731, z - 4, (-sign * Math.PI) / 2);
      }
      for (let i = 0; i < n; i++) {
        const z = b + ((a - b) * (i + 1)) / (n + 1);
        g.planter(sign * 30.287, z, 28.34, 3.964, 0xc98362, true);
        for (let j = 0; j < 6; j++) {
          const x = sign * (18.236 + j * 4.771);
          if (i === 0) g.tree(x, b + side * 5.397, 5.737 + r() * 1.362, 3);
          if (i === n - 1) g.tree(x, a - side * 4.097, 6.49 + r() * 2.18, 1);
        }
      }
      g.board(sign * 10.62, side < 0 ? -114.977 : 131, "orchid", side === 1 ? 0 : Math.PI, 6.826, green, 2.21);
      pergola(g, sign * 73.26, side * 65, 39.13, side, 3672 + sign + side + (side === 1 ? 0 : 1));
      for (const dz of [46, 83])
        for (let i = 0; i < 4; i++) {
          const x = sign * (41.184 + i * 6.554);
          g.tree(x, side * dz, 7.877 + r() * 3.371, sign === 1 ? 0 : 3);
        }
      for (let i = 0; i < 11; i++) {
        const angle = (i + 0.297) * 0.626;
        g.tree(sign * (40 + Math.cos(angle) * 4.617), side * (56 + Math.sin(angle) * 4.823), 7.411 + r() * 3.991, 4);
      }
      for (let i = 0; i < 10; i++) {
        const z = side * (10.77 + 11.227 * i);
        g.tree(sign * 96.311, z, r() * 3.1 + 9.748, 1);
        if (i % 3 === 1) g.post(sign * 99.391, z, teal);
      }
      const row = side < 0 ? -102 : 112;
      g.structure(sign * 74, row, 36, 12.217, 8.13);
      g.draw((k) =>
        k.local(sign * 74, 0, row, side === 1 ? Math.PI : 0, () => {
          k.box(0, 2.776, 0, 36, 5.552, 12.217, ochre, Fx.brick);
          k.box(0, 5.431, 0, 36.628, 0.326, 12.528, cream);
          for (const d of [-1, 1]) {
            k.box(0, 6.776, d * 3.121, 37.144, 0.391, 7.345, teal, Fx.roof, d * 0.374);
            k.local(8.871 * d, 2.782, -6.127, Math.PI, () => k.front(0, 0, 0, 15, 3.776, teal, Fx.window, 3, 1));
          }
          k.box(0, 8.157, 0, 37.349, 0.326, 0.422, green, Fx.panel);
        }),
      );
      const offset = row - side * 6.124;
      for (let i = 0; i < 3; i++) {
        const x = sign * 74 + (i - 1) * 12;
        g.shop(x, offset, 11.92, (side === 1 ? [17, 2, 6] : [10, 14, 1])[i], side < 0 ? 0 : Math.PI, green);
        g.guest(x + 0.986, offset - side * 3.64, side === 1 ? 0.297 : Math.PI);
      }
      g.post(sign * 53, offset, teal);
      g.post(sign * 93, offset, teal);
      g.s.flush(769);
    }
  }
}
