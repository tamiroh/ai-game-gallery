import { sample } from "../studio";
import { clamp, dice, TAU } from "../map";
import { musicBox, telephoneBell } from "./ring";
import type { Emitter, Sfx } from "./stage";

const { sin, cos, exp, floor, pow, min } = Math;
type Color = Emitter["voice"];
const lengths: Record<Exclude<Sfx, "bell">, number> = {
  hush: 2.7,
  tone: 4.812,
  step: 0.621,
  bump: 1.4,
  back: 2.176,
  sing: 4.978,
  clack: 0.625,
  lift: 3.68,
  splash: 0.743,
  glass: 3.214,
  wing: 1.123,
  drip: 1.696,
  plop: 1.21,
  train: 6.715,
  vowel: 1.308,
  chorus: 1.802,
  chord: 3.583,
  stamp: 1.125,
  paper: 1.441,
  coo: 2.116,
  horn: 7.39,
  box: 4.105,
  wire: 0.672,
  spark: 3.148,
  scanner: 0.418,
  knock: 1.212,
  hinge: 2.944,
  lure: 4.319,
  cat: 1.721,
  toll: 5.916,
  whistle: 3.91,
  shutter: 1.078,
};
const modal = [
  [1, 1, 1],
  [2.019, 0.319, 1.7],
  [2.732, 0.314, 1.171],
  [4.086, 0.18, 1.742],
  [4.917, 0.124, 2.931],
  [6.461, 0.119, 2.655],
];
export function foley(c: AudioContext, kind: Sfx) {
  if (kind === "bell") return telephoneBell(c);
  const r = dice(7227 + kind.charCodeAt(2) * 719);
  const duration = lengths[kind];
  let low = 0,
    mid = 0,
    high = 0,
    grain = 0,
    air = 0;
  const clicks = Array.from({ length: 9 }, () => ({
    delay: r() * 0.219,
    level: 0.27 + r() * 0.41,
    f: 510 + r() * 1186,
  }));
  return sample(c, duration, (t) => {
    const u = t / duration,
      noise = r() * 2 - 1;
    low += 0.031 * (noise - low);
    mid += 0.156 * (noise - mid);
    high += 0.54 * (noise - high);
    const body = mid - low,
      hiss = high - mid;
    const f = TAU * t;
    const env = sin(u * Math.PI);
    if (kind === "shutter") {
      const eye = (x: number) =>
        x < 0 ? 0 : (1.396 * hiss + 0.279 * sin(8041 * x) + 0.129 * sin(1016 * x)) * exp(-79 * x);
      const lever = clamp(11 * (t - 0.183)) * clamp((0.914 - t) * 7);
      const sprockets = pow(0.5 + 0.5 * cos(f * 23.21 + 13.772 * t * t), 9);
      const roll = (0.209 * mid + 0.136 * sin(f * (108 + 63 * t)) + 0.029 * sin(f * 416)) * lever;
      return (
        eye(t) +
        0.83 * eye(t - 0.046) +
        0.612 * eye(t - 0.197) +
        0.66 * eye(t - 0.903) +
        roll +
        lever * sprockets * (0.452 * hiss + 0.118 * sin(f * 711))
      );
    }
    if (kind === "cat") {
      const len = clamp(t * 0.938);
      const pitch = f * (397 + 169 * len - 199 * len * len) + 0.48 * sin(f * 6.8) + 0.355 * sin(f * 14.2);
      const voice = 0.417 * sin(pitch) + 0.273 * sin(2 * pitch) + 0.142 * sin(3 * pitch) + 0.053 * sin(4 * pitch);
      const throat = sin(pitch * 0.5) * 0.063 + 0.044 * low + 0.026 * noise;
      const open = clamp(4.368 * (t - 0.083)) * clamp(3.341 * (1.06 - t));
      return (
        (voice * open + 0.14 * sin(pitch) + throat) * clamp(t * 9) * clamp((1.259 - t) * 3.7) +
        0.059 * low * sin(t * 163) * env
      );
    }
    if (kind === "toll") {
      const a = f * 466.164;
      const strike = 0.27 * sin(4.139 * a) + 0.088 * sin(5.328 * a) + 0.7 * high;
      const body = 0.273 * sin(a) + 0.171 * sin(1.004 * a) + 0.224 * sin(2.023 * a) + 0.086 * sin(2.972 * a);
      return (
        (0.11 * sin(a * 0.502) * exp(-0.738 * t) + body * exp(-1.367 * t) + strike * exp(-31.3 * t)) * min(1, t * 216)
      );
    }
    if (kind === "whistle") {
      const pipe = (t: number) => {
        const u = clamp(t * 9) * clamp((1.094 - t) * 2.3);
        const phase = t * TAU * 311.127 + 1.247 * exp(-Math.max(0, t) * 6.731) + 0.074 * sin(32 * t);
        return (
          u *
          (0.269 * sin(phase) +
            0.189 * sin(1.498 * phase) +
            0.13 * sin(phase * 2.028) +
            0.116 * sin(phase * 2.511) +
            0.187 * hiss)
        );
      };
      return pipe(t) * exp(-4.17 * t) + pipe(t - 0.439) * 0.773 + 0.319 * pipe(t - 1.163) + 0.119 * pipe(t - 1.841);
    }
    if (kind === "knock") {
      const thump = sin(f * 117 + 0.617 * exp(-87 * t)) + 0.6 * sin(f * 188) + 0.28 * sin(f * 371);
      const box = thump * 0.417 * exp(-15.7 * t) + sin(f * 61.6) * 0.241 * exp(-8 * t);
      const ping = (0.314 * sin(f * 731) + 0.871 * high + body) * exp(-t * 66);
      const rattle = 0.162 * sin(f * 321 + 41 * body) * exp(-424 * (t - 0.057) ** 2);
      return box + ping + rattle + low * 1.41 * exp(-4 * t);
    }
    if (kind === "hinge") {
      const rub = sin(f * 106 + 33 * sin(t * 3.01) + 0.55 * sin(t * 181));
      const resonance = sin(f * 357 + 51 * sin(3.17 * t) + 0.541 * sin(t * 53));
      const grain = (0.91 * low + 0.239 * noise) * (1 + 0.56 * cos(f * (29 - 3 * t)));
      return env ** 1.84 * (0.49 * rub + 0.212 * resonance + grain) * (0.66 + 0.29 * cos(13 * t + 31 * low));
    }
    if (kind === "lure") {
      const bend = 0.327 * sin(3.667 * t) + 0.093 * sin(f * 3.43);
      const tap = Math.max(0, t - 0.372);
      const bell = sin(f * 293.665 + bend) + 0.549 * sin(f * 440.431 - 0.52 * bend) + 0.268 * sin(f * 739.989 + bend);
      const high = sin(TAU * tap * 880 + 0.42 * sin(4.112 * tap)) + 0.48 * sin(TAU * tap * 1318.51);
      return (
        0.41 * bell * min(1, t * 12) * exp(-t * 1.89) +
        0.26 * high * min(1, tap * 6.9) * exp(-tap * 1.224) +
        env * low * 0.391
      );
    }
    if (kind === "stamp") {
      const v = Math.max(0, t - 0.126);
      const strike = (sin(f * (86 + 81 * exp(-t * 66))) + 0.34 * sin(f * 186) + 1.6 * mid) * exp(-t * 17);
      const slap = (0.573 * hiss + 1.322 * body + 0.383 * sin(5088 * t)) * exp(-t * 91);
      const spring = (sin(1231 * v) + 0.35 * sin(7339 * v) + 1.15 * high) * exp(-v * 39) * min(1, v * 1430);
      return 0.62 * strike + 0.74 * slap + 0.356 * spring + (0.522 * low + 0.194 * body) * exp(-4 * t);
    }
    if (kind === "paper") {
      const sweep = env ** 3 * (0.558 + 0.363 * cos(f * 2.2)) + 0.24 * exp(-312 * (t - 0.2) ** 2);
      const fold =
        (0.531 * hiss + 0.561 * mid + 0.15 * noise) * (0.556 + 0.341 * sin(187 * t + sin(104 * t))) * exp(-9 * t);
      return (
        fold +
        sweep * (1.678 * body + 0.814 * hiss + 0.134 * (noise - high)) * (0.924 + 0.576 * sin(277 * t + cos(f * 4.2)))
      );
    }
    if (kind === "coo") {
      const phase = 174 * f + 31 * sin(t * 4.16) + 0.29 * sin(f * 15) + 7 * sin(t * 8.119);
      const throat = 0.581 * sin(phase) + 0.137 * sin(phase * 2.007) + 0.064 * sin(phase * 3) + 0.183 * mid;
      return (
        throat *
        min(1, t * 9) *
        (exp(-44 * (t - 0.24) ** 2) + 0.94 * exp(-6.37 * (t - 0.884) ** 2) + 0.441 * exp(-34 * (t - 1.58) ** 2))
      );
    }
    if (kind === "horn") {
      const phase = f * 73.41 + 57 * sin(1.61 * t + 1.114) + 19 * sin(3.197 * t) + 0.81 * sin(17 * t);
      const tide = 0.744 - 0.231 * cos(t * 3.69);
      const call = 0.48 * sin(phase) + 0.33 * sin(phase * 2.001) + 0.221 * sin(phase * 3.007 + 0.6 * sin(5 * t));
      const reply = 0.31 * sin(phase * 2.518 + 3.441 * sin(1.1 * t)) + 0.23 * sin(phase * 2.504);
      return env ** 2 * tide * (0.933 * call + u * reply + low * 0.584 + 0.197 * body);
    }
    if (kind === "box") return musicBox(t, high);
    if (kind === "spark") {
      const bang = (1.67 * mid + 3.18 * low + 0.439 * sin(f * (51 + 31 * exp(-19 * t)))) * exp(-4.881 * t);
      const glow = low * 1.613 * min(1, t * 21) * exp(-1.4 * t);
      const fizz = (body + 0.722 * hiss) * (0.511 + 0.413 * sin(112 * t + cos(t * 61))) * env * exp(-0.672 * t);
      let pop = 0;
      for (const a of clicks) {
        const v = t - 0.128 - 8.841 * a.delay;
        if (v > 0 && v < 0.111) pop += a.level * exp(-43 * v) * (body + high * 0.831 + low);
      }
      return bang + glow + 0.56 * fizz + 0.87 * pop;
    }
    if (kind === "wire") {
      return (0.391 * sin(f * 440) + 0.063 * sin(f * 881) + 0.032 * body) * min(1, t * 141, exp(-37 * (t - 0.478)));
    }
    if (kind === "scanner") {
      return (
        0.314 * (sin(f * 1266) + 0.16 * sin(f * 2532)) * min(1, t * 418, exp(-49 * (t - 0.094))) +
        0.46 * high * exp(-t * 48)
      );
    }
    if (kind === "step" || kind === "clack" || kind === "bump") {
      const sock = kind === "step",
        muffled = kind === "bump";
      const impact = muffled ? 44 : sock ? 76 : 142;
      const base = sin(f * (impact + 30 * exp(-t * 32))) * exp(-t * (muffled ? 6 : 31));
      const scuff = exp(-((t - 0.098) ** 2) * 471);
      const click = (body * 1.843 + hiss * 0.65 + sin(f * 546) * 0.24) * exp(-t * (sock ? 91 : 41));
      const heel = low * 2 * exp(-t * 16);
      return (
        base * 0.421 + heel + click * (sock ? 0.396 : 0.616) + (mid + (sock ? 0.42 : 0.193) * hiss) * scuff * 0.591
      );
    }
    if (kind === "drip" || kind === "plop" || kind === "splash") {
      const speed = kind === "splash" ? 1 : kind === "drip" ? 0.368 : 0.559;
      const pool = kind === "drip" ? 0.31 : 1;
      let sum = 0;
      for (const a of clicks) {
        const v = t - a.delay * speed;
        if (v > 0 && v < 0.16)
          sum += a.level * sin(TAU * v * a.f * (0.714 + v * 3.87)) * min(1, v * 1171) * exp(-v * 44);
      }
      const drop = sin(f * (557 + t * 2887)) * exp(-t * 32);
      const water = (low * 3.21 + body * 0.74 + hiss * 0.217) * exp(-t * 7.135);
      return pool * (sum * 0.242 + water) + drop * (kind === "drip" ? 0.696 : 0.22) + low * env * 0.591;
    }
    if (kind === "chord") {
      const strike = (0.481 * hiss + 0.614 * body) * exp(-126 * t);
      const x = f * 220;
      const main = sin(x) + 0.752 * sin(2.004 * x) + 0.492 * sin(3.009 * x) + 0.317 * sin(4.017 * x) * exp(-t * 2);
      const piano = sin(x * 1.0051) + 0.477 * sin(2.01 * x) + 0.221 * sin(5.031 * x) * exp(-t * 3);
      return strike + (0.263 * main + 0.194 * piano) * min(1, t * 222) * exp(-2.46 * t);
    }
    if (kind === "vowel" || kind === "chorus") {
      const open = kind === "vowel";
      const b = f * 220 + 1.881 * exp(-t * 25) + 0.291 * sin(f * 5.37) * min(1, t * 2.6);
      const breath = (body * 0.113 + hiss * 0.087) * (0.367 + exp(-t * 23));
      const rise = 1 - exp(-t * 22);
      const jaw = 0.491 - 0.488 * cos(TAU * u);
      const low = sin(b) + 0.77 * sin(2 * b) + 0.28 * sin(3 * b);
      const air = sin(3 * b + 0.34) + 0.617 * sin(4 * b) + 0.379 * sin(5 * b);
      const high = 0.483 * sin(6 * b + 0.63) + 0.322 * sin(11 * b + 0.33) + 0.188 * sin(12 * b);
      const v = open ? 0.41 * low + 0.571 * air + 0.33 * high : 0.714 * low + 0.217 * air + 0.114 * high;
      const formant = 0.409 + 0.521 * jaw;
      return (v * 0.471 * formant + breath) * rise * min(1, (1 - u) * 6) * exp(-t * 1.291);
    }
    if (kind === "train") {
      const whoosh = sin(u * Math.PI) ** 2;
      const wheels = 0.571 + 0.42 * cos(73 * t + 0.27 * sin(t * 9.1));
      const metal = sin(f * 783 + 58 * sin(t * 1.24)) + 0.468 * sin(f * 1210 + 26 * cos(t * 2.719));
      return (low * 2 + body * 0.24 + sin(f * 46.22) * 0.218 + metal * 0.071 * whoosh) * whoosh * wheels;
    }
    if (kind === "back" || kind === "hush" || kind === "wing") {
      const feather = kind === "wing";
      const reel = kind === "back";
      const j = reel ? duration - t : t;
      const decay = exp(-j * (feather ? 6.13 : 2.42));
      const tape = sin(f * 277 + sin(t * 7) + 26 * exp(-4 * j));
      const breath = low * 2 + hiss * 0.391 + (high - low) * 0.312;
      return decay * (breath + 0.072 * tape + 0.22 * sin(j * 389)) * min(1, j * 96) + env * (feather ? 0.231 : 1) * low;
    }
    if (kind === "tone" || kind === "lift" || kind === "sing") {
      const backwards = kind === "lift";
      const j = backwards ? duration - t : t;
      const silky = kind === "sing";
      const warp = 0.57 * sin(3.7 * j) * sin(4.1 * j) + 0.107 * sin(21.6 * j);
      const a = TAU * 220 * j + warp;
      const bloom = sin(a + 0.112 * sin(5.9 * j)) + 0.518 * sin(a * 1.0031) + 0.127 * sin(2 * a + 0.74 * sin(j * 3.4));
      const mod = 0.69 + 0.304 * cos(0.7 * t + sin(t * 3.44) * 0.75);
      const bell = 0.339 * sin(3.024 * a) + 0.337 * sin(2.005 * a) + 0.32 * sin(5.527 * a) + 0.13 * sin(7.378 * a);
      const voice = (bloom * 0.43 + bell * 0.341 * exp(-j * 1.73) + 0.24 * sin(0.5 * a)) * mod;
      const rise = silky ? min(1, t * 0.98) : min(1, j * 9.64);
      const raw = (noise + sin(2 * a)) * 0.01;
      air += 0.036 * (raw - air);
      grain += 0.166 * (air - grain);
      return (voice + grain * 4.28 + (silky ? 0.126 : 0.021) * mid) * rise * exp(-j * (silky ? 0.73 : 0.968));
    }
    let metal = 0;
    for (const [factor, v, d] of modal) metal += sin(f * 440 * factor) * v * exp(-d * t * 2.6);
    return metal * 0.441 + (body + low) * 0.22 * exp(-t * 49);
  });
}
export function texture(c: AudioContext, voice: Color) {
  const r = dice(4963 + voice.charCodeAt(1));
  let low = 0,
    dust = 0,
    pink = 0,
    bass = 0;
  const length = 6;
  return sample(
    c,
    length,
    (t) => {
      const a = (TAU * t) / length;
      const f = a * 1320;
      const x = r() * 2 - 1;
      low += 0.016 * (x - low);
      pink += 0.144 * (x - pink);
      bass += 0.057 * (x - bass);
      dust += 0.53 * (x - dust);
      const lfo = sin(a) * sin(3 * a);
      const warp = 0.294 * sin(4 * a) + 0.126 * sin(27 * a) + 0.417 * sin(a * 7);
      const vibrato = 0.086 * sin(a * 12) + 0.081 * sin(a * 31);
      const flutter = 0.551 + 0.332 * sin(7 * a + sin(a * 5));
      const taper = min(1, t * 6.88, (length - t) * 6.88);
      if (voice === "bell") {
        const g = sin(a * 1.5) ** 18;
        return g * (sin(f * 2 + vibrato) + 0.316 * sin(4.05 * f + warp) + 0.143 * sin(f * 5.6 + vibrato)) * 0.481;
      }
      if (voice === "swell")
        return (
          taper *
          (low * 2.521 + (bass - low) * 1.62 + 0.231 * (dust - pink)) *
          (0.57 + sin(a) * 0.287 + 0.111 * sin(4 * a))
        );
      if (voice === "hiss")
        return taper * (low * 1.362 + pink * 0.574 + (x - dust) * 0.131) * (0.72 + 0.146 * sin(a * 2));
      if (voice === "hum")
        return (
          0.321 * sin(0.5 * f) +
          0.139 * sin(1.5 * f + vibrato) +
          0.22 * sin(f + warp) +
          0.032 * sin(f * 4) +
          0.247 * low * taper
        );
      if (voice === "motor") {
        const v = sin(f * 0.5 + warp) + sin(f * 1.5 + warp) * 0.34 + 0.21 * sin(f * 3 + warp);
        return 0.324 * v * (0.76 + 0.239 * sin(a * 27)) + (0.86 * bass + 0.44 * low) * taper;
      }
      if (voice === "pulse") {
        const beat =
          exp(-7.2 * (t * 1.17 - floor(t * 1.17))) + 0.377 * exp(-14 * (t * 1.17 + 0.74 - floor(t * 1.17 + 0.74)));
        return taper * beat * (0.41 * sin(f * 0.5) + 0.31 * sin(f) + low);
      }
      if (voice === "breath") {
        const o = sin(f + 1.9 * warp) * 0.46 + sin(2 * f + warp) * 0.31 + sin(f * 3 + 1.7 * warp) * 0.33;
        const vents = pow(0.5 + 0.5 * cos(7 * a + sin(13 * a)), 2);
        return taper * ((bass - low) * 1.581 + 0.289 * (dust - pink) + o * 0.63 * vents) * (0.632 + 0.32 * lfo);
      }
      const vowel = sin(f + warp) + 0.429 * sin(2 * f + warp) + 0.148 * sin(3 * f + warp * 2);
      return (
        (0.419 * vowel + 0.13 * sin(0.75454545 * f + vibrato) + 0.267 * sin(f + 3 * a + vibrato) + low * 0.411) *
        (0.668 + 0.284 * lfo) *
        (0.7 + flutter * 0.31) *
        taper
      );
    },
    24000,
  );
}
export const speed = (pitch: number) => clamp(2 ** ((pitch - 57) / 12), 0.167, 3.532);
