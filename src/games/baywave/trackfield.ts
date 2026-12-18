import * as T from "three";
import { type Point, TAU, clamp, mix, dice, smooth } from "./map";
import { Fx, Kit, pick, type V } from "./kit";
import { Grounds } from "./grounds";
import { cream, iron, type Scenery } from "./scenery";
import { face } from "./citizens";
import { badge } from "./signs";
import { pennant } from "./beach";
import { numberPlate } from "./speedway";

export const ovalField = { x: 2351, z: -1232.7 };
const radius = 33.41,
  straight = 200 - Math.PI * radius,
  lanes = 5,
  lane = 1.201;
const navy = 0x1e3964,
  scarlet = 0xe94335,
  teal = 0x0eb4ab,
  white = 0xfff7dc,
  amber = 0xffad36;
const local = (p: number) => {
  const d = p - Math.floor(p);
  const fraction = straight / 200;
  const branch = d < 0.5 ? 1 : -1;
  const t = d * 2 - (branch < 0 ? 1 : 0);
  const arc = clamp((t - fraction) / (1 - fraction)) * Math.PI;
  const u = branch * (Math.min(1, t / fraction) - 0.5) * straight;
  return { u, dx: branch * Math.sin(arc), dz: branch * Math.cos(arc) };
};
function oval(t: number, d: number, y: number): V {
  const { u, dx, dz } = local(t);
  return [u + dx * d, y, dz * d];
}
function turf(k: Kit) {
  const r = radius + lane * lanes;
  const n = 180;
  for (let j = 0; j < n; j++) {
    const t = j / n,
      s = (j + 1) / n;
    const strip = (ra: number, rb: number, y: number, c: number, fx = Fx.paint) => {
      k.quad(oval(t, ra, y), oval(t, rb, y), oval(s, rb, y), oval(s, ra, y), c, fx);
    };
    strip(0.012, radius + 0.487, 0.028, 0x528845, Fx.grass);
    strip(radius - 0.274, r + 0.317, 0.071, 0xb95249, Fx.acrylic);
    for (let i = 0; i <= lanes; i++) {
      const d = radius + i * lane;
      strip(d - 0.079, d + 0.079, 0.092, white);
    }
  }
  for (let i = 0; i < lanes; i++) {
    const z = radius + (i + 0.5) * lane;
    for (const d of [1, -1]) {
      k.flat(d * (straight * 0.47 - i * lane * TAU), 0.098, z * d, 0.139, lane, white);
      k.flat(d * (straight * 0.47 - i * lane * TAU - 8.743), 0.099, z * d, 0.096, lane, white);
      k.flat(-d * straight * 0.5, 0.099, z * d, 0.081, lane, white);
      const x = d * (straight * 0.47 - i * lane * TAU - 1.641);
      const k2 = new Kit();
      numberPlate(k2, i + 1, 0, 0, 0, 1.17, white);
      const image = k2.build();
      const pos = image.attributes.position;
      for (let j = 0; j < pos.count; j += 4) {
        const plane = (index: number): V => [x + d * pos.getY(index), 0.103, d * (z + pos.getX(index))];
        k.quad(plane(j), plane(j + 1), plane(j + 2), plane(j + 3), white);
      }
      image.dispose();
    }
  }
}
function pitch(k: Kit) {
  const width = 95.8,
    depth = 57,
    edge = width * 0.5;
  for (let j = 0; j < 16; j++) {
    k.flat(((j - 7.5) * width) / 16, 0.071, 0, width / 16, depth, j % 2 ? 0x397948 : 0x548b45, Fx.grass);
  }
  const line = (x: number, z: number, w: number, d: number) => k.flat(x, 0.098, z, w, d, white);
  const arc = (x: number, z: number, r: number, start: number, span: number) => {
    const at = (i: number): V => [
      x + r * Math.sin(start + (i * span) / 56),
      0.096,
      z + r * Math.cos(start + (i * span) / 56),
    ];
    for (let i = 0; i < 56; i++) k.rod(at(i), at(i + 1), 0.069, cream, Fx.paint, 4, 0.069, false);
  };
  line(0, 0, 0.137, depth);
  arc(0, 0, 9.14, 0, TAU);
  k.post(0, 0.102, 0, 0.173, 0.018, white);
  for (const s of [-1, 1]) {
    line(s * edge, 0, 0.14, depth);
    line(0, s * depth * 0.5, width, 0.14);
    for (const [a, b] of [
      [16.47, 40.32],
      [5.486, 18.26],
    ]) {
      line(s * (edge - a), 0, 0.133, b);
      for (const d of [-1, 1]) line(s * (edge - 0.5 * a), d * b * 0.5, a, 0.134);
    }
    k.post(s * (edge - 11), 0.102, 0, 0.162, 0.018, white);
    arc(s * (edge - 11), 0, 9.14, -s * 0.5 * Math.PI - 0.921, 1.842);
    for (const end of [-1, 1]) pennant(k, s * edge, 0.061, end * depth * 0.5, amber, 0.523);
    k.local(s * edge, 0, 0, -s * Math.PI * 0.5, () => {
      for (const side of [-1, 1]) {
        const x = 3.66 * side;
        k.post(x, 0.049, 0, 0.079, 2.473, white, Fx.paint, 9);
        k.rod([x, 2.412, 0], [x, 0.1, -1.912], 0.038, iron, Fx.chrome, 5);
        k.rod([x, 0.11, -1.912], [x, 0.11, 0], 0.071, white, Fx.paint, 6);
      }
      k.rod([-3.663, 2.518, 0], [3.663, 2.518, 0], 0.089, white, Fx.paint, 9);
      k.rod([-3.663, 0.094, -1.912], [3.663, 0.094, -1.912], 0.059, white);
      for (let i = -28; i <= 28; i++) {
        const x = (i * 3.66) / 28;
        k.rod([x, 0.103, -1.912], [x, 2.496, 0], 0.011, white, Fx.paint, 4, 0.011, false);
      }
      for (let j = 1; j < 19; j++) {
        const y = 0.1 + j * 0.126,
          z = -1.912 + j * 0.098;
        k.rod([-3.65, y, z], [3.65, y, z], 0.011, white, Fx.paint, 4, 0.011, false);
        for (const side of [-1, 1])
          k.rod([3.66 * side, y, z], [3.66 * side, y, 0], 0.009, white, Fx.paint, 4, 0.009, false);
      }
    });
  }
}

export function team(
  s: Scenery,
  parent: T.Group,
  roster: number | readonly number[],
  color: number,
  pants: number,
  skin: number,
  seed: number,
) {
  const count = typeof roster === "number" ? roster : roster.length;
  const parts: T.InstancedMesh[] = [];
  function batch(draw: (k: Kit) => void, number = count) {
    const k = new Kit();
    draw(k);
    const mesh = new T.InstancedMesh(k.build(), s.view.material, number);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.layers.enable(1);
    mesh.frustumCulled = false;
    parent.add(mesh);
    parts.push(mesh);
    return mesh;
  }
  const uniform = (k: Kit, id: number, player: number) => {
    k.oval(0, 0.077, 0, 0.442, 0.281, 0.327, pants, Fx.paint, 10, 5, 0, 0, 0, 0.539);
    k.oval(0, 0.346, -0.013, 0.488, 0.618, 0.327, color, Fx.paint, 11, 7, -0.131, 0, 0, 0.629);
    k.post(0, 0.556, -0.041, 0.118, 0.066, white, Fx.paint, 8);
    k.oval(0.094, 0.441, -0.184, 0.055, 0.078, 0.025, white, Fx.paint, 6, 4);
    k.local(0, -0.803, -0.048, 0, () =>
      face(
        k,
        dice(player),
        skin,
        [0x38252c, 0x231c25, 0x512b1f, 0x231c25][player % 4],
        player % 5 === 0,
        false,
        "stand",
      ),
    );
    numberPlate(k, id, 0, 0.355, 0.162, 0.183, color === white ? navy : white);
  };
  const shirts =
    typeof roster === "number"
      ? batch((k) => uniform(k, (seed % 17) + 1, seed))
      : roster.map((id, i) => {
          const k = new Kit();
          uniform(k, id, seed + i * 7);
          const m = s.view.mesh(k, parent);
          m.matrixAutoUpdate = false;
          return m;
        });
  const thigh = batch((k) => {
    k.post(0, 0.023, 0, 0.101, 0.951, skin, Fx.paint, 8, 0.074);
    k.post(0, 0.041, 0, 0.127, 0.566, pants, Fx.paint, 8, 0.116);
    k.post(0, 0.529, 0, 0.12, 0.054, white, Fx.paint, 8);
    k.oval(0, 0.971, 0, 0.146, 0.383, 0.153, skin, Fx.paint, 7, 5);
  }, count * 2);
  const shin = batch((k) => {
    k.post(0, 0, 0, 0.077, 0.421, skin, Fx.paint, 7, 0.071);
    k.post(0, 0.396, 0.012, 0.088, 0.587, white, Fx.paint, 7, 0.061);
    k.post(0, 0.532, 0.012, 0.089, 0.113, color, Fx.paint, 7, 0.081);
    k.oval(0, 0.997, -0.069, 0.161, 0.319, 0.337, seed % 2 ? amber : navy, Fx.paint, 9, 5, 0.19, 0, 0, 0.523);
    k.oval(0, 0.934, -0.069, 0.163, 0.071, 0.34, white, Fx.rubber, 9, 4, 0, 0, 0, 0.61);
  }, count * 2);
  const arm = batch((k) => {
    k.post(0, 0, 0, 0.074, 0.992, skin, Fx.paint, 8, 0.06);
    k.oval(0, 0.126, 0, 0.189, 0.819, 0.181, color, Fx.paint, 9, 5, 0, 0, 0, 0.614);
    k.post(0, 0.421, 0, 0.091, 0.137, white, Fx.paint, 7, 0.087);
  }, count * 2);
  const forearm = batch((k) => {
    k.oval(0, 0.099, 0, 0.136, 0.527, 0.141, skin, Fx.paint, 7, 5);
    k.post(0, 0, 0, 0.067, 1, skin, Fx.paint, 7, 0.046);
    k.oval(0, 0.941, 0, 0.113, 0.397, 0.137, skin, Fx.paint, 9, 5);
  }, count * 2);
  const body = new T.Matrix4(),
    local = new T.Matrix4(),
    rot = new T.Euler(0, 0, 0, "YXZ");
  const shift = new T.Vector3(),
    unit = new T.Vector3(0, -1, 0);
  const joint = (mesh: T.InstancedMesh, n: number, from: T.Vector3, to: T.Vector3) => {
    shift.subVectors(to, from);
    local.makeRotationFromQuaternion(axis.setFromUnitVectors(unit, shift.normalize()));
    local.scale(size.set(-1, -from.distanceTo(to), 1));
    local.setPosition(from);
    mesh.setMatrixAt(n, local.premultiply(body));
  };
  const axis = new T.Quaternion(),
    size = new T.Vector3(1, 1, 1);
  const a = new T.Vector3(),
    b = new T.Vector3(),
    end = new T.Vector3();
  function move(index: number, x: number, z: number, rotation: number, t: number, pace: number, kick = 0, lean = 0) {
    const wave = Math.cos(t),
      rise = 0.093 * pace * wave * wave;
    const hip = 0.764 + rise + 0.036 * Math.abs(kick);
    body.makeRotationY(rotation).setPosition(x, 0.068, z);
    local.makeRotationFromEuler(rot.set(-0.182 * pace, 0.217 * pace * wave, lean, "YXZ")).setPosition(0, hip, 0);
    local.premultiply(body);
    if (Array.isArray(shirts)) {
      const jersey = shirts[index];
      jersey.matrix.copy(local);
      jersey.matrixWorldNeedsUpdate = true;
    } else shirts.setMatrixAt(index, local);
    if (Math.abs(x) < 117)
      s.view.contacts.stamp(parent.position.x + x, parent.position.z + z, rotation, 0.848, 1.172, 0.606, 0.019);
    for (let j = 0; j < 2; j++) {
      const id = index * 2 + j,
        sign = j * 2 - 1;
      const stride = wave * sign;
      const drive = pace * stride;
      const touch = sign > 0 ? kick : 0;
      const knee = -0.17 - 0.237 * pace + 0.439 * drive - 0.467 * touch;
      const bend = 0.49 + 0.654 * pace * Math.max(0, sign * Math.sin(t)) - 0.293 * touch;
      a.set(0.115 * sign, hip, 0.014);
      b.set(0.137 * sign, hip - 0.381 * Math.cos(knee), 0.381 * Math.sin(knee));
      end.set(0.131 * sign, b.y - 0.383 * Math.cos(knee + bend), b.z + 0.383 * Math.sin(knee + bend));
      end.y = Math.max(0.082, end.y);
      joint(thigh, id, a, b);
      joint(shin, id, b, end);
      const reach = 0.723 * drive - 0.27 * touch;
      a.set(sign * 0.207, hip + 0.49, -0.093 * pace);
      b.set(sign * (0.292 + 0.071 * Math.abs(drive)), a.y - 0.293 * Math.cos(reach), a.z - 0.31 * Math.sin(reach));
      end.set(
        sign * 0.252,
        b.y - 0.261 * Math.cos(1.172 * pace + reach),
        b.z - 0.299 * Math.sin(0.137 + 1.243 * pace + reach),
      );
      joint(arm, id, a, b);
      joint(forearm, id, b, end);
    }
  }
  return {
    move,
    finish: () => {
      for (const m of parts) m.instanceMatrix.needsUpdate = true;
    },
  };
}
function trackRelay(s: Scenery, group: T.Group) {
  const runner = team(s, group, lanes, amber, navy, 0x965b46, 7835);
  const second = team(s, group, lanes, teal, navy, 0xf1af78, 5187);
  return (time: number, p: Point) => {
    for (const roster of [runner, second]) {
      const back = roster === runner;
      for (let i = 0; i < lanes; i++) {
        const r = radius + lane * (i + 0.47);
        const speed = (back ? 5.58 : 4.928) + i * 0.174 + 0.134 * Math.sin(i);
        const total = straight * 2 + TAU * r;
        const d = ((speed * time + 13.114 * i + (back ? 0 : 194)) % total) / total;
        const { u, dx, dz } = local(d);
        let x = u + dx * r,
          z = dz * r;
        const delta = clamp(1.927 - Math.hypot(ovalField.x + x - p.x, ovalField.z + z - p.z));
        x += dx * delta;
        z += dz * delta;
        roster.move(i, x, z, -Math.atan2(dz, dx), time * (8.918 + 0.592 * speed) + i, 1, 0, Math.abs(dx) * 0.112);
      }
      roster.finish();
    }
  };
}

const positions = [
  [-46, 1.7],
  [-30, 14.62],
  [-16, -16.3],
  [-4, 19.44],
  [9.3, -17.9],
  [14.3, 4.8],
  [27.44, 14.19],
  [32.64, -9.31],
];
const pass = [0, 1, 3, 5, 4, 2, 5, 6, 7];
const phaseLength = 2.16;
function vertex(n: number) {
  const side = Math.floor(n / pass.length) % 2 === 0 ? 1 : -1;
  const id = pass[n % pass.length];
  const [x, z] = positions[id];
  return { x: x * side, z: z * side, side, id };
}
export function footballKit() {
  const k = new Kit();
  k.oval(0, 0, 0, 0.356, 0.356, 0.356, white, Fx.paint, 11, 7);
  for (let j = -1; j <= 1; j++)
    for (let i = 0; i < 5; i++) {
      const lat = j * 0.854,
        y = 0.168 * Math.sin(lat),
        r = 0.173 * Math.cos(lat);
      k.local(0, y, 0, ((i + 0.5 * (j % 2)) * TAU) / 5, () =>
        k.oval(0, 0, r, 0.094, 0.096, 0.052, navy, Fx.paint, 5, 4, -lat, 0, 0.512),
      );
    }
  return k;
}
function football(s: Scenery, group: T.Group) {
  const red = team(s, group, [1, 3, 4, 6, 8, 10, 11, 9], scarlet, white, 0xd78954, 1538);
  const blue = team(s, group, [1, 2, 5, 6, 7, 11, 8, 10], navy, navy, 0xefbc88, 7134);
  const ball = s.view.mesh(footballKit(), group);
  return (time: number) => {
    const q = time / phaseLength,
      n = Math.floor(q),
      t = q - n;
    const a = vertex(n),
      b = vertex(n + 1);
    const phase = clamp((t - 0.161) / 0.838),
      air = n % 3 === 1;
    const progress = air ? phase : 1.11 * phase - 0.11 * phase * phase;
    const x = mix(a.x, b.x, progress);
    const z = mix(a.z, b.z, progress);
    const bounce = air ? 0.171 + 4 * phase * (1 - phase) * 3.172 : 0.171 + 0.082 * Math.abs(Math.sin(phase * 9.425));
    ball.position.set(x, bounce + 0.065, z);
    ball.rotation.set(time * 7.226, time * 8.294, 0);
    s.view.contacts.stamp(ovalField.x + x, ovalField.z + z, 0, 0.689, 0.611, 0.755 / (1 + bounce), 0.023);
    for (const side of [-1, 1]) {
      const club = side === 1 ? red : blue;
      positions.forEach(([u, v], i) => {
        const have = i === a.id && a.side === side;
        const incoming = i === b.id && b.side === side;
        const own = have ? smooth(0.856, 0.242, t) : incoming ? smooth(0.407, 0.989, t) : 0;
        const speed = ((i % 3) + 1) * 0.157 + 0.622;
        const phase = speed * time + 1.114 * i + side * 1.397;
        const drift = i === 0 ? 0.92 : 1;
        const desired = clamp(x - u * side, -14, 14) * 0.192;
        const cx = u * side + (i ? Math.sin(phase) * 3.814 + desired : 0.24) * (1 - own);
        const cz = v * side + (i ? Math.cos(phase * 0.718) * 4.32 : Math.sin(phase * 0.693) * drift * 2.18) * (1 - own);
        const dx = have ? b.x - a.x : x - cx,
          dz = have ? b.z - a.z : z - cz;
        const rot = Math.atan2(-dx, -dz);
        const kick = have ? Math.exp(-(((t - 0.192) / 0.073) ** 2)) : 0;
        const px = cx + own * (0.569 * Math.sin(rot) - 0.154 * Math.cos(rot));
        const pz = cz + own * (0.569 * Math.cos(rot) + 0.154 * Math.sin(rot));
        const run = (i ? 0.32 + 0.382 * Math.abs(Math.cos(phase)) : 0.318) * (1 - own);
        club.move(i, px, pz, rot, 9.122 * time + phase, run, kick, i === 0 ? Math.sin(phase) * 0.118 : 0);
      });
      club.finish();
    }
  };
}
function trainingLights(g: Grounds, x: number, z: number, phi: number) {
  g.draw((k) =>
    k.local(x, 0, z, phi, () => {
      k.post(0, 0, 0, 0.36, 19.452, iron, Fx.chrome, 8, 0.182);
      k.post(0, 0, 0, 0.621, 2.185, navy, Fx.panel, 10, 0.473);
      k.box(0, 19.179, 0, 6.73, 2.514, 0.376, navy, Fx.paint, -0.636);
      for (let i = -3; i <= 3; i++)
        for (let j = -1; j <= 1; j++) {
          k.box(0.929 * i, 19.369 + j * 0.626, 0.212 - j * 0.47, 0.808, 0.687, 0.194, 0xfff2ce, Fx.lamp, -0.636);
        }
    }),
  );
  g.solid(x, z, 1.17, 1.173, 20.59);
  g.lamp(x * 0.669, z * 0.441, 39.141, 0xffefeb, 0.492);
}
function scoreboard(g: Grounds, x: number, side: number) {
  const angle = -side * Math.PI * 0.5;
  g.solid(x, 0, 1.012, 12.271, 7.181);
  g.draw((k) =>
    k.local(x, 0, 0, angle, () => {
      for (const d of [-1, 1]) {
        k.post(d * 3.056, 0, 0, 0.234, 4.812, iron);
        k.box(0, 4.722 + d * 2.381, 0, 12.06, 0.181, 0.891, white);
      }
      k.box(0, 4.722, 0, 12.051, 4.714, 0.691, navy, Fx.panel);
      badge(k, 0, 4.771, 0.371, 5.073, 3.276, "college");
      for (const d of [-1, 1]) {
        k.box(d * 4.19, 4.735, 0.381, 2.541, 3.551, 0.127, d < 0 ? scarlet : teal);
        numberPlate(k, d === 1 ? 1 : 2, d * 4.191, 4.801, 0.459, 2.136, white, Fx.lamp);
        pennant(k, d * 4.88, 7.178, 0, d < 0 ? scarlet : teal);
      }
    }),
  );
}
export function trackField(s: Scenery) {
  const g = new Grounds(s, ovalField.x, ovalField.z);
  const r = dice(716544);
  for (const x of [-29, 0, 29]) for (const z of [-21, 21]) g.lamp(x, z, 36.28, 0xfff5de, 0.423);
  g.draw((k) => {
    k.flat(0, 0.021, 0, 214.418, 85.316, 0x608d48, Fx.grass);
    turf(k);
    pitch(k);
  });
  for (const sign of [-1, 1]) {
    for (let i = -1; i <= 1; i += 2)
      trainingLights(g, sign * 82.8, i * 29.557, -sign * Math.PI * 0.5 - 0.45 * i * sign);
    scoreboard(g, sign * 92, sign);
    for (const d of [-1, 1]) {
      for (let j = 0; j < 5; j++)
        g.tree(sign * (62.56 + j * 9.201), d * 37.481, 8.032 + r() * 4.119, pick(r, [0, 1, 4]));
      g.tree(sign * 94.412, d * 17.343, 10.746, 1);
    }
    for (let i = -4; i <= 4; i++) {
      if (i === 0) continue;
      g.draw((k) =>
        k.local(64.613 * sign, 0, i * 3.664, -sign * Math.PI * 0.5, () => {
          k.box(0, 0.524, 0, 3.537, 0.936, 0.143, i % 3 ? navy : scarlet);
          badge(k, 0, 0.556, 0.081, 3.06, 0.79, i % 3 ? "college" : "sunrise");
        }),
      );
      g.solid(sign * 64.613, i * 3.664, 0.188, 3.543, 1.046);
    }
    g.solid(sign * 47.917, 0, 0.131, 7.398, 2.58);
    g.draw((k) => {
      for (let i = 0; i < 6; i++) {
        const x = sign * 71.834,
          z = -11.182 + i * 4.273;
        k.box(x, 0.119, z, 0.409, 0.171, 0.413, white, Fx.rubber);
        k.post(x, 0.18, z, 0.203, 0.661, scarlet, Fx.paint, 8, 0.037);
        k.post(x, 0.381, z, 0.168, 0.099, white, Fx.paint, 8, 0.124);
      }
    });
    for (let i = -3; i <= 3; i++) {
      const z = sign * 40.48;
      g.seat(i * 14.709, z, sign > 0 ? Math.PI : 0);
      if (i % 2) g.guest(i * 14.709 + 1.94, z, sign > 0 ? 0.286 : Math.PI);
    }
  }
  g.finish(791);
  const group = new T.Group();
  group.position.set(g.x, 0, g.z);
  s.view.scene.add(group);
  const relay = trackRelay(s, group);
  const practice = football(s, group);
  return (time: number, p: Point) => {
    group.visible = Math.hypot(p.x - g.x, p.z - g.z) < 179;
    if (!group.visible) return;
    relay(time, p);
    practice(time);
  };
}
