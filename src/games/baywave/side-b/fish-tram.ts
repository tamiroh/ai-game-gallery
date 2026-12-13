import type { Kit, V } from "../kit";
import { TAU, clamp, wrap } from "../map";
import { Stage, Ink, fade, blend, type Listener } from "./stage";
import { midnight, trimmings, stops, medallion, bronze } from "./market-signs";
import { Ensemble } from "./ensemble";
import { ivory, ink, label } from "./relics";
import { gold } from "./postage";

const { PI, cos, sin, atan2, floor, abs, min, max } = Math;
const navy = 0x124463,
  hull = 0xe93632,
  lemon = 0xffc644,
  cream = 0xffdf9a,
  ice = 0x64edff;

const stations = [
  { x: 0, z: 45, nx: 0, nz: 1, look: -0.987 },
  { x: -32.5, z: 0, nx: -1, nz: 0, look: -0.836 },
  { x: 0, z: -45, nx: 0, nz: -1, look: 0 },
  { x: 32.5, z: 0, nx: 1, nz: 0, look: 2.306 },
];
const radius = 8,
  turn = PI * 0.5 * radius;
const quarter = 32.5 + 45 - 2 * radius + turn;
const tints = [0, 1, 3, 2];

function track(index: number, u: number) {
  const { x, z, nx, nz } = stations[index % 4];
  const straight = abs(nx) > 0 ? 45 - radius : 32.5 - radius;
  const d = u * quarter;
  const f = clamp(d - straight, 0, turn) / radius;
  const side = min(straight, d) + radius * sin(f);
  const inward = radius * (1 - cos(f)) + max(0, d - straight - turn);
  return {
    x: x - side * nz - inward * nx,
    z: z + side * nx - inward * nz,
    yaw: atan2(-nz, nx) - f,
  };
}

function irons(s: Stage) {
  const k = s.k;
  const at = (i: number, j: number, r: number): V => {
    const { x, z, yaw } = track(i, j / 60);
    return [x + cos(yaw) * r, 0.042, z - sin(yaw) * r];
  };
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 60; j++) {
      for (const d of [-1, 1]) {
        k.rod(at(i, j, d * 0.863), at(i, j + 1, d * 0.863), 0.041, bronze, Ink.shine, 5, 0.041, false);
        k.rod(at(i, j, d * 0.774), at(i, j + 1, d * 0.774), 0.018, lemon, Ink.luminous, 4, 0.018, false);
      }
      if (j % 4 === 1) {
        const { x, z, yaw } = track(i, j / 60);
        for (const d of [-1, 1])
          k.box(
            x + cos(yaw) * d * 0.161,
            0.048,
            z - sin(yaw) * d * 0.161,
            0.432,
            0.014,
            0.071,
            cream,
            Ink.luminous,
            0,
            yaw - 0.717 * d,
          );
      }
    }
  }
  stations.forEach(({ x, z, nx, nz }, i) => {
    const tint = trimmings[tints[i]],
      yaw = atan2(nx, nz);
    const px = x + 2.71 * nz - 3.491 * nx,
      pz = z - 2.71 * nx - 3.491 * nz;
    k.local(px, 0.03, pz, yaw, () => {
      k.post(0, 0, 0, 0.307, 0.176, bronze, Ink.shine);
      k.post(0, 0.13, 0, 0.106, 3.414, navy, Ink.lacquer);
      k.post(0, 0.529, 0, 0.121, 0.92, tint, Ink.luminous);
      k.box(0, 2.391, 0, 2.461, 0.938, 0.183, navy, Ink.lacquer);
      const sign = label(s, stops[i].toUpperCase(), "N I G H T   T R A M", midnight, tint, 2.716, true);
      const icon = medallion(s, tints[i]);
      for (const h of [0, PI])
        k.local(0, 0, 0, h, () => {
          k.front(0, 2.393, 0.106, 2.341, 0.862, 0xffffff, sign);
          k.front(0, 3.348, 0.137, 1.069, 1.069, 0xffffff, icon);
        });
    });
    s.post(px, pz, 0.137);
    k.local(x - nx * 2.613, 0, z - nz * 2.613, yaw, () => {
      k.flat(0, 0.037, 0, 4.207, 1.921, navy, Ink.lacquer);
      for (const d of [-1, 1]) {
        k.flat(d * 2.079, 0.041, 0, 0.057, 1.89, tint, Ink.luminous);
        k.flat(0, 0.041, d * 0.916, 4.166, 0.062, tint, Ink.luminous);
      }
      k.flat(0, 0.051, 0, 1.524, 1.524, 0xffffff, medallion(s, 5));
    });
    s.light(px, 3.071, pz, 9.63, tint, 3.76);
  });
  s.flush()!.layers.set(1);
}

function carriage(k: Kit, plate: number, disk: number) {
  k.oval(0, -0.499, 0, 2.178, 1.311, 7.17, navy, Ink.lacquer, 21, 12, 0, 0, 0, 0.569);
  k.box(0, -0.167, 0, 2.311, 0.283, 6.448, hull, Ink.lacquer);
  k.box(0, 0.024, -0.629, 2.29, 0.183, 5.091, lemon, Ink.shine);
  k.box(0, 0.489, -0.651, 2.067, 1.124, 4.946, midnight, Ink.grille);
  k.box(0, 1.131, -0.664, 2.433, 0.103, 5.317, lemon, Ink.luminous);
  k.oval(0, 1.231, -0.661, 2.451, 0.417, 5.321, navy, Ink.lacquer, 14, 8, 0, 0, 0, 0.367);
  k.box(0, 1.463, -1.011, 1.328, 0.207, 2.873, hull, Ink.lacquer);
  for (const d of [-1, 1]) {
    k.local(1.089 * d, 0, -0.672, PI * 0.5 * d, () => {
      for (let j = 0; j < 4; j++) {
        const u = (j - 1.5) * 1.212;
        k.box(u, 0.564, 0.033, 1.123, 1.053, 0.086, hull, Ink.lacquer);
        k.front(u, 0.594, 0.092, 0.981, 0.781, cream, Ink.stalls);
        k.box(u, 0.099, 0.118, 1.111, 0.06, 0.087, lemon, Ink.shine);
        k.box(u, 0.96, 0.129, 1.072, 0.073, 0.116, ivory, Ink.luminous);
      }
      k.front(0, -0.471, 0.079, 2.937, 0.487, 0xffffff, plate);
      for (const j of [-1, 1]) k.front(1.891 * j, -0.521, 0.072, 0.463, 0.463, 0xffffff, disk);
    });
    k.box(1.138 * d, -0.052, 0, 0.038, 0.067, 6.428, cream, Ink.neon);
    k.box(d * 0.991, 0.4, 2.08, 0.049, 0.863, 0.071, lemon, Ink.shine);
    k.box(d * 0.991, 0.4, 3.226, 0.049, 0.863, 0.071, lemon, Ink.shine);
    k.box(d * 0.991, 0.836, 2.537, 0.061, 0.057, 1.402, lemon, Ink.shine);
    k.box(d * 0.931, 0.568, 1.814, 0.132, 1.162, 0.116, hull, Ink.lacquer);
  }
  k.front(0, 0.567, 1.854, 1.691, 0.876, 0x479ee0, Ink.stalls, 2);
  k.local(0, 0.477, -3.166, PI, () => k.front(0, 0, 0, 1.747, 0.971, cream, Ink.stalls, 2));
  k.box(0, 0.827, 3.211, 2.04, 0.069, 0.062, gold, Ink.shine);
  k.box(0, 0.371, 3.211, 2.037, 0.069, 0.062, gold, Ink.shine);
  k.oval(0, -0.31, 3.296, 2.333, 1.973, 2.001, hull, Ink.lacquer, 26, 13);
  k.oval(0, -0.676, 3.421, 2.318, 1.329, 1.892, cream, Ink.porcelain, 24, 12);
  k.oval(0, -0.356, 4.333, 0.872, 0.259, 0.367, bronze, Ink.lacquer, 13, 8);
  k.oval(0, -0.282, 4.384, 0.698, 0.137, 0.416, lemon, Ink.luminous, 13, 7);
  for (const d of [-1, 1]) {
    k.oval(0.861 * d, 0.066, 3.843, 0.661, 0.693, 0.523, midnight, Ink.lacquer, 13, 9);
    k.oval(0.917 * d, 0.091, 3.937, 0.542, 0.536, 0.511, gold, Ink.neon, 13, 9);
    k.oval(0.954 * d, 0.116, 4.141, 0.281, 0.359, 0.201, ink, Ink.black, 12, 7);
    k.oval(0.99 * d, 0.196, 4.194, 0.111, 0.132, 0.146, ivory, Ink.neon, 8, 5);
    for (let i = 0; i < 3; i++)
      k.oval(1.082 * d, -0.341, 2.431 + 0.184 * i, 0.171, 0.857, 0.136, lemon, Ink.shine, 10, 5, 0.188);
    const whisker = (u: number): V => [
      d * (0.291 + 1.642 * u),
      -0.318 - 0.214 * sin(PI * u) + 0.59 * u * u,
      4.389 - 0.839 * u * u,
    ];
    for (let j = 0; j < 12; j++)
      k.rod(whisker(j / 12), whisker((j + 1) / 12), 0.027, lemon, Ink.luminous, 6, 0.024, false);
    k.oval(...whisker(1), 0.114, 0.154, 0.137, ice, Ink.neon, 8, 6);
  }
  k.box(0, -0.168, -3.476, 1.994, 0.194, 0.087, lemon, Ink.shine);
  k.rod([0, 1.482, -1.317], [0, 2.091, -0.926], 0.044, gold, Ink.shine, 6);
  k.oval(0, 2.113, -0.921, 0.229, 0.26, 0.238, ice, Ink.neon, 9, 6);
}
function fluke(k: Kit) {
  for (const d of [-1, 1]) {
    const point = (u: number, v: number): V => [
      0.101 * sin(v * PI),
      d * u * (0.312 + v * 1.217),
      -u * (0.861 + 1.477 * v) + 0.076 * v,
    ];
    k.sheet(7, 6, point, (_, v) => (v > 0.796 ? cream : hull), Ink.lacquer);
    for (let j = 0; j < 5; j++) {
      const v = 0.154 + j * 0.194;
      for (let i = 0; i < 4; i++)
        k.rod(point(i * 0.25, v), point((i + 1) * 0.25, v), 0.026, lemon, Ink.luminous, 5, 0.021, false);
    }
  }
}
function fin(k: Kit) {
  const point = (u: number, v: number): V => [
    0.33 + u * 1.761 * (1 - v * 0.714),
    0.221 * sin(u * PI),
    0.231 - u * (0.991 + v * 0.858),
  ];
  k.sheet(7, 7, point, (_, v) => (v > 0.793 ? ice : 0xff4b26), Ink.lacquer);
  for (let j = 0; j <= 5; j++) {
    const v = j * 0.2;
    k.rod(point(0, v), point(0.98, v), 0.021, gold, Ink.luminous, 5, 0.013, false);
  }
}

type Trip = {
  index: number;
  high: boolean;
  at: number;
  from: number;
  start: { x: number; y: number; z: number; yaw: number; pitch: number };
  look: number;
  stop: boolean;
  rolling: boolean;
  duration: number;
};

function roll(u: number) {
  const f = clamp(u);
  const ramp = 0.181;
  return (
    (f < ramp ? (0.5 * f * f) / ramp : f > 1 - ramp ? 1 - ramp - (0.5 * (1 - f) * (1 - f)) / ramp : f - 0.5 * ramp) /
    (1 - ramp)
  );
}

export function fishTram(s: Stage) {
  irons(s);
  const plate = label(s, "N I G H T   T R A M", "", ivory, midnight, 6, true);
  const disk = medallion(s, 0);
  const car = new Ensemble(s, 4, (k) => carriage(k, plate, disk));
  const sides = new Ensemble(s, 8, fin);
  const tail = new Ensemble(s, 4, fluke);
  const sound = s.hum(0, 0, 19, 35, "motor", 0.44);
  const wind = s.hum(0, 0, 19, 41, "swell", 0.29);
  const locations = stations.map(({ x, z }) => s.light(x, 2.161, z, 9.156, lemon, 4.831));
  const signal = stations.map(({ x, z }) => s.hum(x, z, 17, 46, "tube", 0.277));
  let trip: Trip | undefined,
    phase = 0.936,
    wait = 0;
  const skip = s.note(
    0,
    0,
    1,
    () => (trip?.high ? "Return to the clock" : "Next stop"),
    () => {
      if (trip) trip.stop = true;
    },
    () => !!trip,
  );
  function leave(a: Listener, it: Trip) {
    const j = (it.index + 1) % 4;
    const stop = stations[j];
    a.p.x = it.high ? 0 : stop.x - stop.nx * 1.863;
    a.p.z = it.high ? -53.324 : stop.z - stop.nz * 1.863;
    a.p.y = 1.656;
    a.p.yaw = it.high ? 0 : stop.look;
    a.p.pitch = it.high ? 0.493 : 0.117;
    s.seated = s.flying = false;
    phase = 0;
    wait = 3.284;
    a.sound("toll", undefined, undefined, it.high ? 0.749 : 1.122, 0.81);
    a.whisper(it.high ? "The clock still reads thirteen." : stops[j], 2.71);
    trip = undefined;
  }
  function depart(a: Listener, index: number, high = false) {
    if (trip) return;
    a.sound("whistle", undefined, undefined, high ? 0.844 : 1.12, 0.781);
    const { p } = a;
    trip = {
      index,
      high,
      at: a.age,
      from: phase,
      start: { ...p },
      look: p.yaw,
      rolling: false,
      duration: high ? 32.61 : 9.773,
      stop: false,
    };
    s.seated = true;
    s.flying = true;
    if (!a.motion) leave(a, trip);
  }
  stations.forEach(({ x, z, nx, nz }, i) => {
    s.note(
      x - 1.94 * nx,
      z - 1.94 * nz,
      4.241,
      "Tram · " + stops[(i + 1) % 4],
      (a) => depart(a, i),
      () => !s.seated,
    );
  });
  const camera = { x: 0, z: 0, y: 0, yaw: 0 };
  s.each((a) => {
    const { p } = a;
    let height = 0,
      slide = 0,
      rise = 0,
      join = 0,
      out = 0;
    if (trip && (trip.stop || !a.motion)) leave(a, trip);
    if (trip) {
      const time = a.age - trip.at;
      const dock = trip.from < 0.013 ? 0 : 1.141;
      const boarding = 1.346 + dock;
      join = fade(dock, boarding, time);
      const u = clamp((time - boarding) / trip.duration);
      slide = roll(u);
      out = fade(boarding + trip.duration, boarding + trip.duration + 1.217, time);
      if (out >= 1) leave(a, trip);
      else {
        if (time < dock) phase = trip.from + (1 - trip.from) * fade(0, dock, time);
        else phase = slide;
        if (join === 1 && !trip.rolling) {
          a.sound("train", undefined, undefined, 1.34, 0.493);
          trip.rolling = true;
        }
        if (trip.high) {
          const arc = fade(0.0, 0.114, u) * fade(1, 0.882, u);
          height = arc * (30.811 + 6.614 * sin(PI * u) + 3.667 * sin(TAU * u * 2));
          rise = arc;
        }
      }
    } else if (wait > 0) {
      wait -= a.dt;
    } else {
      phase += a.dt / 12.814;
      if (phase > 1) {
        phase = 0;
        wait = 3.186;
        for (const it of stations)
          if (Math.hypot(it.x - p.x, it.z - p.z) < 17.67) a.sound("whistle", it.x, it.z, 1.178, 0.316);
      }
    }
    for (let i = 0; i < 4; i++) {
      const riding = trip?.index === i;
      const cruise = riding && trip?.high && join === 1;
      const u = cruise ? phase * 4 : phase;
      const route = track(i + floor(u), u % 1);
      const x = route.x,
        z = route.z,
        yaw = route.yaw;
      const j = i * 1.61 + a.t;
      const y = 3.641 + 0.148 * sin(1.517 * j) + (riding ? height : 0);
      const f = sin(yaw),
        g = cos(yaw);
      const d = Math.hypot(x - p.x, z - p.z);
      if (riding) {
        camera.x = x + 2.279 * f;
        camera.z = z + 2.279 * g;
        camera.y = y + 1.692;
        camera.yaw = wrap(PI - yaw);
      }
      car.put(x, y, z, 1, 1, 1, yaw);
      tail.put(x - 3.473 * f, y - 0.217, z - 3.473 * g, 1, 1, 1, yaw + 0.464 * sin(3.181 * j));
      for (const side of [-1, 1]) {
        const cx = x + 1.066 * f + 0.797 * side * g,
          cz = z + 1.066 * g - 0.797 * side * f;
        sides.put(cx, y - 0.613, cz, side, 1, 1, yaw, 0, side * (0.232 + 0.318 * sin(2.716 * j)));
      }
      const glow = locations[i],
        hum = signal[i];
      glow.x = hum.x = x;
      glow.z = hum.z = z;
      glow.y = y - 0.819;
      hum.gain = 0.471 * fade(19, 6, d);
      hum.key = 41 + 2.367 * sin(j * 0.327);
    }
    car.flush();
    tail.flush();
    sides.flush();
    if (trip) {
      const { start, high, index } = trip;
      const stop = stations[(index + 1) % 4];
      const dx = high ? 0 : stop.x - stop.nx * 1.863;
      const dz = high ? -53.324 : stop.z - stop.nz * 1.863;
      const x = start.x + (camera.x - start.x) * join;
      const z = start.z + (camera.z - start.z) * join;
      const h = start.y + (camera.y - start.y) * join;
      p.x = x + (dx - x) * out;
      p.z = z + (dz - z) * out;
      p.y = h + (1.656 - h) * out;
      if (join < 1) {
        p.yaw = wrap(start.yaw + wrap(camera.yaw - start.yaw) * join);
        p.pitch = start.pitch + (-0.139 - start.pitch) * join;
      } else {
        p.yaw = wrap(p.yaw + wrap(camera.yaw - trip.look));
        if (high && slide < 0.158) p.pitch = blend(p.pitch, -0.097 - rise * 0.294, 2.146, a.dt);
        if (out > 0) {
          p.yaw = wrap(p.yaw + wrap((high ? 0 : stop.look) - p.yaw) * out * a.dt * 14);
          p.pitch = blend(p.pitch, high ? 0.493 : 0.117, out * 15, a.dt);
        }
      }
      trip.look = camera.yaw;
      skip.x = p.x;
      skip.z = p.z;
    }
    sound.x = wind.x = p.x;
    sound.z = wind.z = p.z;
    const ride = join * (1 - out);
    sound.gain = ride * 0.676;
    wind.gain = ride * (0.437 + 0.911 * rise);
    sound.key = 39 + ride * 3 + rise * 5;
  });
  return (a: Listener) => depart(a, 2, true);
}
