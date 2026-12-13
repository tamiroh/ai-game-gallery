import { TAU, mix, wrap } from "../map";
import type { Kit, V } from "../kit";
import { Stage, Ink, fade, type Eye } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, butter, ink, label } from "./relics";

const { PI, sin, cos, round } = Math;
const radius = 42,
  high = 50.18,
  center = -83,
  count = 24,
  arc = TAU / count;
const red = 0xd53139,
  vermilion = 0xff4526,
  steel = 0x432741,
  aqua = 0x52ffeb;
const at = (r: number, theta: number, z: number): V => [r * sin(theta), -r * cos(theta), z];

function veranda(k: Kit, tint: number, trim: number) {
  k.box(0, -4.91, 0.951, 5.22, 0.23, 7.493, steel, Ink.bark);
  k.box(0, -5.014, 0.951, 5.38, 0.077, 7.643, trim, Ink.neon);
  k.box(0, -3.42, -0.468, 4.68, 2.84, 3.936, tint, Ink.bricks);
  for (const d of [-1, 1]) {
    k.box(d * 1.34, -1.476, -0.447, 3.18, 0.222, 4.601, steel, Ink.grille, 0, 0, -0.49 * d);
    k.box(d * 1.34, -1.39, 1.93, 3.28, 0.129, 0.113, trim, Ink.neon, 0, 0, -0.49 * d);
    k.box(2.47 * d, -3.197, 2.568, 0.104, 3.313, 0.106, tint, Ink.lacquer);
    k.tri(
      [-2.59, -2.04, -0.45 + 2.06 * d],
      [2.59, -2.04, -0.45 + 2.06 * d],
      [0, -0.747, -0.45 + 2.06 * d],
      tint,
      Ink.bark,
    );
    k.local(0, 0, d < 0 ? -0.94 : 0, d < 0 ? PI : 0, () => {
      k.front(0, -3.393, 1.514, 4.434, 2.286, trim, Ink.stalls, 2, 1);
      k.box(0, -3.371, 1.554, 0.123, 2.652, 0.199, steel);
      for (const x of [-2.191, 2.191]) k.box(x, -3.312, 1.52, 0.196, 2.82, 0.158, ivory, Ink.bark);
      k.box(0, -2.08, 1.658, 5, 0.141, 0.426, tint, Ink.bark);
      k.box(0, -2.19, 1.741, 4.61, 0.065, 0.067, trim, Ink.neon);
    });
    k.local(2.345 * d, -3.363, -0.469, (d * PI) / 2, () => {
      k.front(0, 0, 0.017, 3.746, 2.442, trim, Ink.windows, 2, 1);
      k.box(0, -1.11, 0.108, 3.872, 0.112, 0.318, steel);
    });
    k.box(2.488 * d, -3.758, 1.074, 0.079, 0.081, 7.023, steel, Ink.shine);
    for (const v of [3.511, 4.561]) k.box(d * 2.487, -4.265, v, 0.078, 1.07, 0.073, steel);
    k.box(2.49 * d, -4.283, -1.08, 0.066, 0.917, 2.571, tint, Ink.grille);
    k.rod([0, -0.064, 0], [d * 2.501, -1.899, 0], 0.073, steel, Ink.shine);
    k.box(d * 1.463, -4.052, 4.614, 2.043, 0.548, 0.111, tint, Ink.lacquer);
    for (let i = 0; i < 6; i++) k.box(d * (0.518 + 0.375 * i), -4.261, 4.615, 0.031, 1.031, 0.041, steel);
  }
  k.box(0, -3.738, 4.626, 5.043, 0.103, 0.127, steel, Ink.shine);
  k.box(0, -3.761, 4.699, 4.927, 0.065, 0.061, trim, Ink.neon);
  k.oval(0, -1.589, 1.747, 0.522, 0.521, 0.311, trim, Ink.neon, 8, 5);
  k.box(1.572, -1.036, -1.568, 0.623, 1.344, 0.612, red, Ink.bricks);
  k.box(1.572, -0.328, -1.568, 0.856, 0.137, 0.814, steel);
}
function spokes(k: Kit) {
  for (let i = 0; i < count; i++) {
    const t = arc * i;
    k.rod(at(radius, t, -2.77), at(radius, t, 2.77), 0.192, steel, Ink.shine);
    for (const d of [-1, 1]) {
      const z = d * 2.694;
      k.rod(at(4, t, 3.511 * d), at(radius, t, z), 0.131, red, Ink.lacquer, 6, 0.227, false);
      for (const j of [-1, 1])
        k.rod(at(8, t, 3.428 * d), at(radius - 2.98, t + arc * j, z), 0.062, steel, 0, 4, 0.069, false);
      k.rod(
        at(7.22, t, 3.644 * d),
        at(36, t, z + 0.418 * d),
        0.078,
        i % 3 ? vermilion : aqua,
        Ink.neon,
        4,
        0.105,
        false,
      );
      k.rod(at(37.6, t, z), at(radius, t + 0.5 * arc, z), 0.136, ivory, 0, 4, 0.177, false);
      k.rod(at(radius, t + 0.5 * arc, z), at(37.6, t + arc, z), 0.175, ivory, 0, 4, 0.138, false);
      k.rod(at(20.3, t, 3.245 * d), at(28.26, t + arc * 0.5, 3.17 * d), 0.088, butter, Ink.neon, 5, 0.061, false);
      k.rod(at(28.26, t + arc * 0.5, 3.17 * d), at(20.3, t + arc, 3.245 * d), 0.066, butter, Ink.neon, 5, 0.089, false);
      k.oval(...at(radius, t, z + 0.157 * d), 1.233, 1.233, 0.514, i % 3 ? aqua : butter, Ink.neon, 8, 5);
      for (let q = 1; q < 6; q++) {
        const r = q % 2 ? 42 : 37.6;
        k.oval(...at(r, t + (q * arc) / 6, z + d * 0.237), 0.433, 0.433, 0.283, q % 2 ? butter : aqua, Ink.neon, 6, 3);
      }
    }
  }
  for (const d of [-1, 1]) {
    for (const r of [37.6, radius]) {
      k.ring(0, 0, d * 2.694, r, 0.224, red, Ink.lacquer, 120);
      k.ring(0, 0, d * 2.923, r, 0.082, r === radius ? vermilion : butter, Ink.neon, 120);
    }
    k.ring(0, 0, d * 3.46, 7.31, 0.319, red, Ink.lacquer, 60);
    k.ring(0, 0, d * 3.696, 7.311, 0.117, aqua, Ink.neon, 60);
    k.ring(0, 0, d * 3.263, 20.312, 0.127, red, Ink.lacquer, 72);
  }
}
function struts(s: Stage) {
  const k = s.k;
  k.rod([0, high, center - 7.931], [0, high, center + 7.931], 5.32, steel, Ink.lacquer, 44);
  for (const d of [-1, 1]) {
    for (const side of [-1, 1]) {
      const x = 23.82 * side,
        z = center + 7.12 * d;
      k.post(x, -0.341, z, 2.127, 2.816, steel, Ink.bricks, 12, 1.87);
      k.post(x, 1.928, z, 2.049, 0.151, vermilion, Ink.neon, 12);
      s.post(x, z, 2.061);
      const leg = (u: number, v: number): V => [x * (1 - u) + v * 1.19 * side, high * u, center + 7.12 * d];
      for (const j of [-1, 1]) {
        k.rod(leg(0, j), leg(1, j), 0.456, red, Ink.lacquer, 8, 0.31);
        const base = leg(0.04, j),
          top = leg(0.934, j);
        base[2] += 0.413 * d;
        top[2] += 0.338 * d;
        k.rod(base, top, 0.086, butter, Ink.neon, 5);
      }
      for (let i = 0; i < 16; i++) {
        const u = i / 16,
          v = i % 2 === 0 ? 1 : -1;
        k.rod(leg(u, -v), leg(u + 1 / 16, v), 0.167, ivory, 0, 5, 0.167, false);
        k.rod(leg(u, 1), leg(u, -1), 0.127, steel, 0, 5, 0.127, false);
        k.oval(...leg(u, v), 1.042, 1.064, 1.042, butter, Ink.neon, 6, 4);
      }
      s.light(x, 3.313, z, 14.453, vermilion, 4.732);
    }
    k.oval(0, high, center + 7.411 * d, 12.214, 12.214, 2.716, red, Ink.lacquer, 38, 16);
    k.ring(0, high, center + 8.182 * d, 5.444, 0.241, butter, Ink.neon, 56);
    k.oval(0, high, center + 8.635 * d, 10.43, 6.752, 2.14, ivory, Ink.neon, 28, 16);
    const pupil = s.draw(0, high, center + 9.362 * d, (k) => {
      k.oval(0, 0, 0, 5.572, 5.671, 1.752, ink, Ink.lacquer, 24, 12);
      k.ring(0, 0, d * 0.714, 1.981, 0.095, aqua, Ink.neon, 32);
      k.oval(-0.877, 0.846, 0.917 * d, 0.971, 1.053, 0.392, ivory, Ink.neon, 9, 6);
    });
    s.each(({ p, t }) => {
      pupil.position.x = 1.943 * Math.tanh(p.x / 36) + 0.114 * cos(0.617 * t);
      pupil.position.y = high + 1.072 * Math.tanh((p.y - high) / 38);
    });
  }
}

type Trip = { start: Eye; at: number; angle: number; index: number; look?: number };
export function wheel(s: Stage) {
  struts(s);
  s.flush();
  const k = s.k;
  const frame = s.draw(0, high, center, spokes);
  const trim = [aqua, butter, 0xff8c9f, 0xffb561];
  const gondolas = trim.map(
    (col, i) => new Ensemble(s, count / trim.length, (k) => veranda(k, [0x147381, red, 0x743865, 0xad4b38][i], col)),
  );
  const z = center + 6.54;
  const plate = label(s, "SEA VIEW", "F U R N I S H E D    /    2 4   H O M E S", ink, butter, 3.8, true);
  for (const d of [-1, 1]) {
    k.box(d * 3.926, 1.599, z, 0.224, 3.341, 0.218, red, Ink.lacquer);
    k.oval(d * 3.926, 3.396, z, 0.351, 0.721, 0.351, aqua, Ink.neon, 8, 5);
    k.box(d * 3.926, 2.151, z, 3.256, 0.947, 0.293, steel);
    for (const side of [-1, 1])
      k.local(d * 3.926, 2.151, z + 0.152 * side, side < 0 ? PI : 0, () =>
        k.front(0, 0, 0, 3.214, 0.873, 0xffffff, plate),
      );
    k.box(d * 4.437, 0.534, z + 3.282, 0.164, 0.137, 5.962, red);
    for (let j = 0; j < 5; j++) k.post(d * 4.437, -0.03, z + 0.464 + 1.461 * j, 0.056, 0.624, steel, Ink.shine, 6);
    s.post(d * 3.926, z, 0.141);
    s.wall(d * 4.437, z + 3.282, 0.161, 5.962);
    s.light(d * 3.926, 2.157, z, 8.056, butter, 2.217);
  }
  s.flush();
  s.hum(0, z, 84, 41, "motor", 0.458);
  s.hum(0, z, 36, 53, "bell", 0.614);
  const wind = s.hum(0, z, 18, 60, "breath", 0);
  let trip: Trip | undefined,
    angle = 0,
    prior = 0;
  const land = s.note(
    0,
    z,
    1,
    "Step off",
    (a) => {
      if (!trip) return;
      Object.assign(a.p, { x: 0, z: z + 2.12, y: 1.78, yaw: PI, pitch: 0.13 });
      trip = undefined;
      s.seated = s.flying = false;
      a.sound("box", 0, z, 0.961, 0.693);
    },
    () => !!trip,
  );
  s.note(
    0,
    z,
    4.318,
    "Ride the wheel",
    (a) => {
      const index = round(-angle / arc);
      trip = { start: { ...a.p }, at: a.age, angle, index };
      s.seated = s.flying = true;
      a.sound("box", 0, z, 0.849, 0.873);
    },
    () => !s.seated,
  );
  s.each((a) => {
    const { p, dt, age } = a;
    wind.gain = 0;
    if (trip) {
      const ride = age - trip.at;
      const board = fade(0, 2.47, ride);
      const end = fade(45.48, 47.74, ride);
      const elapsed = Math.max(0, Math.min(43, ride - 2.47));
      const ramp = elapsed < 2 ? elapsed ** 2 / 4 : elapsed > 41 ? 41 - (43 - elapsed) ** 2 / 4 : elapsed - 1;
      const rideAngle = (TAU * ramp) / 41;
      const turn = ride < 2.47 ? mix(trip.angle + trip.index * arc, 0, board) : Math.min(TAU, rideAngle);
      angle = turn - trip.index * arc;
      const start = trip.start;
      const lift = board * (1 - end);
      p.x = mix(mix(start.x, 0, end), radius * sin(turn), lift);
      p.y = mix(mix(start.y, 1.786, end), high - radius * cos(turn) - 3.197, lift);
      p.z = mix(
        mix(start.z, z + 2.12, end),
        center + 4.036,
        fade(0.671, 2.514, ride) * (1 - fade(45.47, 47.146, ride)),
      );
      if (board < 1) {
        p.yaw = wrap(start.yaw + wrap(PI - start.yaw) * board);
        trip.look = p.pitch = mix(start.pitch, -0.096, board);
      } else if (trip.look !== undefined) {
        if (Math.abs(p.pitch - trip.look) > 0.0001) trip.look = undefined;
        else trip.look = p.pitch = -0.096 - 0.323 * fade(7, 88, p.y) * a.motion;
      }
      wind.x = land.x = p.x;
      wind.z = land.z = p.z;
      wind.gain = 0.186 + 0.581 * fade(2, 74, p.y);
      if (end === 1) land.use(a);
    } else {
      angle += dt * (0.047 + 0.023 * a.motion) * (1 - 0.33 * a.focus);
      angle %= TAU;
    }
    const now = round(angle / arc);
    if (now !== prior && Math.hypot(p.x, p.z - center) < 53)
      a.sound("box", 0, z, 2 ** ([0, 4, 7, 11, 12, 16, 14, 7][Math.abs(now) % 8] / 12), 0.633);
    prior = now;
    frame.rotation.z = angle;
    for (let i = 0; i < count; i++) {
      const [x, y] = at(radius, angle + i * arc, 0);
      gondolas[i % trim.length].put(x, high + y, center);
    }
    for (const batch of gondolas) batch.flush();
  });
}
