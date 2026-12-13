import { regatta } from "./shanty";
import { flock } from "./sheep-bells";
import { serenade } from "./mandolin";
import { falls, temple, glide } from "./mountain-song";
import { reef } from "./hydrophone";
import { jazz } from "./jazz-audio";
import { tennis } from "./athletics";
import { burner } from "./aerostat";
import { symphony } from "./symphony";
import { melody, pitches } from "./machine";
import { clamp, TAU } from "./map";
import { bronze, hz } from "./studio";
import type { Visit } from "./visits";

type Voice = (t: number, q: number) => number;
export type Score = {
  r: () => number;
  add: (at: number, length: number, pan: number, signal: Voice) => void;
  noise: (low: number, high: number, volume: Voice) => void;
  bell: (at: number, pitch: number, volume: number, decay: number, pan: number) => void;
};
const { sin, exp } = Math;
function bass({ add, r }: Score, at: number, key: number, v: number, pan: number, length = 0.464) {
  let rub = 0;
  const f = hz(key);
  add(at, length, pan, (t, q) => {
    const a = f * TAU * t + 0.137 * sin(23 * t) * exp(-t * 2.214);
    rub += 0.29 * (r() - 0.5 - rub);
    const wood = 0.35 * sin(a * 2.003) + 0.186 * sin(a * 3.013 + 0.433) + 0.072 * sin(a * 4.051);
    return v * clamp(t * 144) * exp(-2.4 * q) * (sin(a + wood * 0.7) + wood + rub * exp(-t * 43));
  });
}
function ivory({ add, r }: Score, at: number, key: number, v: number, pan: number, length: number) {
  const f = hz(key) * (1 + (r() - 0.5) * 0.001176);
  add(at, length, pan, (t, q) => {
    const a = t * f * TAU,
      bark = exp(-t * 9.17);
    const note =
      0.66 * sin(a + (0.091 + 0.592 * bark) * sin(a * 2.023)) +
      0.29 * sin(a * 1.0048) +
      0.29 * sin(a * 2.0031 + 0.2) * exp(-t * 4.971);
    return note * v * exp(-2.819 * q) * clamp(t * 266);
  });
}
function brush({ r, add }: Score, t: number, pan: number, volume: number, length: number) {
  let a = 0,
    b = 0;
  add(t, length, pan, (s, q) => {
    const x = r() - 0.5;
    a += 0.28 * (x - a);
    b += 0.75 * (x - b);
    return volume * (b - a) * exp(-5.6 * q) * (1.05 + 0.323 * sin(s * 136.1));
  });
}
function lounge(score: Score) {
  const { r, add, bell, noise } = score;
  const changes = [
    [55, 62, 65, 70],
    [51, 55, 62, 70],
    [56, 60, 63, 67],
    [56, 62, 67, 72],
  ];
  const pattern = [39, 46, 50, 47, 36, 43, 39, 40, 41, 48, 51, 47, 34, 41, 44, 38];
  const melody = [
    [0.01, 75, 0.291],
    [0.665, 79, 0.123],
    [1.15, 82, 0.139],
    [1.66, 86, 0.249],
    [2.33, 84, 0.226],
    [2.65, 82, 0.157],
    [3.492, 79, 0.131],
    [3.831, 75, 0.166],
    [4.024, 72, 0.273],
    [4.631, 75, 0.164],
    [4.834, 77, 0.17],
    [5.331, 80, 0.236],
    [6.046, 79, 0.227],
    [6.32, 74, 0.159],
    [6.839, 75, 0.165],
    [7.054, 77, 0.231],
    [7.83, 74, 0.121],
  ];
  for (const [at, key, v] of melody) {
    for (const [delay, level, pan] of [
      [0, 1, 0.151 + (key - 80) * 0.028],
      [0.059, 0.157, -0.546],
      [0.144, 0.079, 0.719],
    ]) {
      const hz0 = hz(key);
      add(at + delay, 1.99, pan, (t) => {
        const a = t * TAU * hz0;
        const bar = sin(a) + 0.1 * sin(4.0011 * a) * exp(-t * 8.4) + 0.083 * sin(9.796 * a) * exp(-t * 48);
        return bar * level * v * clamp(t * 357) * exp(-2.11 * t) * (0.813 + 0.179 * sin(32 * t + 0.31));
      });
    }
  }
  for (let beat = 0; beat < 16; beat++) {
    const at = beat * 0.5 + 0.018 * r();
    bass(score, at, pattern[beat], beat % 2 ? 0.319 : 0.381, -0.212);
    if (beat % 2 === 0 || beat === 7) {
      const chords = changes[beat >> 2];
      chords.forEach((key, i) =>
        ivory(score, at + i * 0.011 + (beat % 4 === 2 ? 0.338 : 0.018), key, 0.081, -0.761 + 0.105 * i, 0.89),
      );
    }
    brush(score, at + 0.01, 0.512, beat % 2 === 0 ? 0.131 : 0.231, 0.362);
    brush(score, at + 0.334, 0.431, 0.089, 0.197);
    if (beat % 2 === 1) add(at + 0.011, 0.137, -0.39, (t) => 0.051 * (sin(t * 1093) + sin(t * 2119)) * exp(-32 * t));
  }
  for (const t of [0.268, 3.962, 4.127, 6.694]) bell(t, 1793 + 69 * r(), 0.054, 11.2, 0.838);
  noise(0.03, 0.167, (t) => 0.032 + 0.012 * sin(t * TAU * 0.25));
}
function moat({ r, add, bell, noise }: Score) {
  noise(0.093, 0.029, (t) => 0.178 + 0.052 * sin(TAU * t * 0.5));
  const string = (start: number, key: number, lev: number, bend: number) => {
    const f = hz(key);
    const pan = clamp(0.52 - (key - 48) * 0.032, -0.8, 0.8);
    const depth = r() * 0.27 + 0.804;
    for (const [offset, side, gain] of [
      [0, pan, 1],
      [0.138, -pan, 0.144],
      [0.309, 0.49, 0.051],
    ]) {
      let phase = 0,
        bridge = 0;
      add(start + offset, 2.976, side, (t) => {
        const tension = 1 + (bend * 0.0595 * clamp((t - 0.168) * 6.27) + 0.0024 * sin(34 * t)) * exp(-t * 0.712);
        phase += (TAU * f * tension * (1 + 0.012 * exp(-11 * t))) / 24000;
        bridge += 0.62 * (r() - 0.5 - bridge);
        const strings =
          sin(phase) + 0.463 * sin(phase * 2.0027) * exp(-t * 1.44) + 0.223 * sin(phase * 2.985) * exp(-t * 2.361);
        const snap = sin(phase * 4.011) * exp(-t * 5.993) + 0.37 * sin(phase * 6.042) * exp(-t * 8.387);
        return (
          (strings + 0.31 * snap + 0.607 * bridge * exp(-36 * t)) *
          lev *
          gain *
          clamp(t * 331) *
          exp(-2.547 * t * depth)
        );
      });
    }
  };
  const phrases = [
    [0, 50, 0],
    [0.054, 57, 0],
    [0.427, 62, 0],
    [0.736, 63, 1.6],
    [1.291, 72, 0],
    [1.621, 69, -1],
    [2.054, 48, 0],
    [2.132, 55, 0],
    [2.58, 65, 0],
    [2.673, 69, 0],
    [2.821, 65, 1],
    [3.62, 63, 0],
    [4.032, 46, 0],
    [4.191, 53, 0],
    [4.411, 57, 0],
    [4.544, 62, 0],
    [4.766, 65, 0],
    [5.112, 69, 0],
    [5.613, 75, -0.87],
    [6.15, 45, 0],
    [6.226, 52, 0],
    [6.317, 62, 0],
    [6.714, 72, 0],
    [7.21, 69, 0],
    [7.481, 63, -0.7],
    [7.811, 57, 0],
  ];
  for (const [i, [at, key, bend]] of phrases.entries())
    string(at, key, (key < 60 ? 0.243 : i % 4 === 0 ? 0.286 : 0.166) * (0.857 + 0.361 * r()), bend);
  for (let i = 0; i < 4; i++) {
    const at = i * 2 + 0.227,
      side = i % 2 ? 0.85 : -0.81;
    let splash = 0;
    add(at, 0.986, side, (t, q) => {
      splash += 0.094 * (r() - 0.5 - splash);
      return 0.611 * splash * sin(Math.PI * q) * (0.714 + 0.17 * sin(37.492 * t));
    });
    for (let j = 0; j < 13; j++) {
      const f = 426 + r() * 698;
      add(at + 0.417 + r() * 0.647, 0.087, side, (t) => 0.032 * sin(TAU * t * f * (1 + t * 2.5)) * exp(-42 * t));
    }
  }
  bell(3.991, 293.664, 0.067, 1.413, 0.782);
}
function dragon(score: Score) {
  const { r, add, noise } = score;
  const drum = (at: number, root: number, v: number) => {
    const pan = 0.467 * r() - 0.258;
    add(at, 0.737, pan, (t) => {
      const theta = TAU * root * (t + 0.0161 * (1 - exp(-61 * t)));
      const head =
        sin(theta) + 0.498 * sin(theta * 1.527) * exp(-2.93 * t) + 0.313 * sin(theta * 2.148) * exp(-11.316 * t);
      const rim = 0.25 * sin(theta * 4.742) + 0.267 * sin(theta * 5.672) + 0.617 * (r() - 0.5);
      return v * (head + 0.853 * rim * exp(-53 * t)) * exp(-10.19 * t);
    });
  };
  const plates = (at: number, pan: number, v: number) => {
    let x = 0,
      a = 0,
      y = 0;
    add(at, 0.771, pan, (t) => {
      const hit = r() - 0.5;
      x += 0.582 * (hit - x);
      y += 0.228 * (x - y);
      a += 0.521 * (y - a);
      const clang = 0.157 * sin(16872 * t) + 0.151 * sin(26742.5 * t + 0.941 * sin(416.2 * t)) + 0.098 * sin(20402 * t);
      return v * (0.317 * (hit - x) + x - a + clang) * exp(-9.247 * t);
    });
  };
  for (let bar = 0; bar < 4; bar++) {
    const start = bar * 2;
    const pattern =
      bar === 3
        ? [0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 5.5, 6, 7]
        : bar % 2
          ? [0, 2, 3, 4, 5.5, 6, 7]
          : [0, 1.5, 3, 4, 5, 6, 6.5, 7];
    for (const n of pattern) {
      const main = n % 4 === 0;
      drum(start + n * 0.25 + r() * 0.012, main ? 93 : 121 + 37 * r(), main ? 0.492 : n % 1 ? 0.19 : 0.277);
    }
    for (const n of [0, 2, 3.5, 5, 6.5])
      plates(start + n * 0.25 + 0.009, n % 1 ? 0.692 : -0.605, n === 0 ? 0.458 : 0.221);
    if (bar % 2 === 0)
      for (const [f, amount] of [
        [224, 0.217],
        [332, 0.131],
        [446, 0.063],
        [501, 0.099],
        [604, 0.061],
        [768, 0.132],
        [771, 0.064],
        [914, 0.068],
        [1411, 0.046],
      ]) {
        const pitch = f * (1 + 0.062 * r());
        add(start, 2.418, -0.671, (t) => {
          const phase = TAU * pitch * (t - 0.0027 * (1 - exp(-5.113 * t)));
          return sin(phase + 0.184 * sin(phase * 2.523)) * amount * exp(-t * (1.376 + pitch * 0.001)) * clamp(t * 61);
        });
      }
  }
  for (const [at, key, duration] of [
    [0.32, 76, 0.15],
    [0.5, 79, 0.366],
    [0.921, 81, 0.616],
    [1.67, 79, 0.187],
    [1.88, 83, 0.29],
    [2.21, 84, 0.716],
    [3.09, 81, 0.38],
    [3.58, 76, 0.317],
    [4.167, 74, 0.221],
    [4.44, 76, 0.19],
    [4.68, 79, 0.517],
    [5.34, 81, 0.157],
    [5.528, 84, 0.573],
    [6.21, 86, 0.226],
    [6.56, 84, 0.288],
    [6.91, 79, 0.153],
    [7.16, 76, 0.479],
  ]) {
    const f = hz(key);
    for (const [delay, gain, pan] of [
      [0, 0.119, 0.48],
      [0.111, 0.026, -0.728],
    ]) {
      let phase = 0;
      add(at + delay, duration, pan, (t, q) => {
        phase += (TAU * f * (1 - 0.079 * exp(-t * 38) + 0.0062 * sin(34.4 * t))) / 24000;
        const reed =
          sin(phase + 0.413 * sin(phase)) + 0.241 * sin(2 * phase) + 0.261 * sin(3 * phase) + 0.139 * sin(5 * phase);
        return gain * reed * clamp(t * 37) * clamp((1 - q) * 6.737) * (0.86 + 0.117 * sin(35.7 * t));
      });
    }
  }
  noise(0.263, 0.032, (t) => 0.086 + 0.033 * sin(TAU * t * 0.25));
}
function carillon({ add, r, noise }: Score) {
  const tunes = [
    [0, 60],
    [0.36, 64],
    [0.77, 67],
    [1.321, 71],
    [2.062, 72],
    [2.511, 69],
    [3.081, 67],
    [3.52, 64],
    [4.032, 62],
    [4.386, 65],
    [4.779, 69],
    [5.336, 72],
    [6.05, 71],
    [6.633, 67],
    [7.292, 62],
  ];
  for (const [start, key] of tunes) {
    const f = hz(key);
    for (const [at, level, side] of [
      [0, 0.312, (key - 66) * 0.067],
      [0.087, 0.068, -0.53],
      [0.151, 0.052, 0.74],
      [0.231, 0.041, -0.74],
      [0.317, 0.028, 0.16],
    ]) {
      add(start + at, 3.833, side, (t) => bronze(t, TAU * f * t) * level);
    }
  }
  for (let i = 0; i < 8; i++) {
    let d = 0;
    add(i + 0.061, 0.346, i % 2 ? 0.372 : -0.489, (t) => {
      d += 0.373 * (r() - 0.5 - d);
      return d * 0.175 * exp(-46 * t) + 0.042 * sin(1494 * t) * exp(-37 * t);
    });
  }
  noise(0.117, 0.023, (t) => 0.133 + 0.012 * sin((TAU * t) / 8));
}
function butterfly({ r, add, noise }: Score) {
  noise(0.143, 0.041, (t) => 0.319 + 0.087 * sin(0.25 * TAU * t) + 0.026 * sin(8 * TAU * t));
  noise(0.52, 0.311, (t) => 0.057 + 0.015 * sin(0.5 * TAU * t));
  const chirp = (start: number, f: number, sweep: number, pan: number, length: number, v: number, bend: number) => {
    for (const [tail, level, side] of [
      [0, 1, pan],
      [0.082, 0.19, -pan],
      [0.217, 0.079, -0.3],
    ]) {
      let phase = 0;
      add(start + tail, length, side, (t, q) => {
        phase += (TAU / 24000) * (f + sweep * q + bend * sin(Math.PI * q) + 31 * sin(137 * t));
        const note = sin(phase + 0.083 * sin(phase * 2.121)) + 0.153 * sin(2 * phase + 0.1) + 0.041 * sin(3 * phase);
        return v * level * note * clamp(q * 16) * clamp((1 - q) * 9) * (0.549 + 0.371 * sin(q * Math.PI));
      });
    }
  };
  for (let i = 0; i < 3; i++) {
    const at = [0.067, 2.974, 5.541][i],
      f = [1281, 913, 1217][i],
      p = [-0.677, 0.831, -0.523][i];
    chirp(at, f, 917, p, 0.271, 0.258, 322);
    chirp(at + 0.391, f * 1.493, -731, p, 0.33, 0.277, 417);
    for (let j = 0; j < 4; j++) chirp(at + 0.93 + 0.184 * j, f * 1.52 - 67 * j, -477, p, 0.132, 0.151, 183);
    chirp(at + 1.83, f * 1.076, 477, p, 0.344, 0.188, -217);
  }
  for (let i = 0; i < 27; i++)
    chirp(
      8 * r(),
      2291 + 841 * r(),
      r() * 869 - 316,
      (r() - 0.5) * 1.86,
      0.078 + 0.079 * r(),
      0.037 + 0.047 * r(),
      316 * r(),
    );
}
function musicbox(score: Score) {
  const { add, r, noise } = score;
  melody.forEach((line, voice) => {
    for (const [at, i] of line) {
      const pitch = hz(pitches[i] + (voice ? -12 : 0));
      const volume = voice ? 0.327 : 0.463;
      const pan = (i - 5) * 0.145;
      for (const [offset, gain, side] of [
        [0, 1, pan],
        [0.062, 0.238, -pan * 0.46],
        [0.176, 0.132, 0.511],
        [0.223, 0.083, -0.716],
      ]) {
        let s = 0;
        add(at + offset, 1.773, side, (t) => {
          s += 0.456 * (r() - 0.5 - s);
          const phase = t * pitch * TAU;
          const thump = (0.592 * s + 0.293 * sin(1.471 * phase)) * exp(-t * 136);
          const sustain = sin(phase) + 0.256 * sin(phase * 1.997 + 0.36) * exp(-t * 3.97);
          const upper = voice
            ? sin(phase * 4.13) * 0.233 + sin(phase * 8.271) * 0.105
            : 0.347 * sin(phase * 2.714) + 0.193 * sin(phase * 5.898);
          return gain * volume * (sustain * exp(-t * (voice ? 4.234 : 4.748)) + upper * exp(-t * 14.17) + thump);
        });
      }
    }
  });
  const notes = [36, 43, 45, 43, 41, 48, 38, 43, 45, 52, 40, 47, 41, 48, 43, 38];
  for (let j = 0; j < 16; j++) {
    const at = j * 0.5;
    bass(score, at + 0.016, notes[j], j % 2 ? 0.242 : 0.38, -0.173, 0.414);
    add(at, 0.334, 0.025, (t) => 0.49 * sin(t * TAU * 61 + 6.414 * (1 - exp(-44 * t))) * exp(-t * 16.411));
    if (j % 2) {
      let d = 0;
      add(at, 0.249, 0.48, (t) => {
        const k = r() - 0.5;
        d += 0.29 * (k - d);
        return (0.241 * sin(t * 1240) + 0.837 * d) * exp(-t * 31) + 0.284 * (k - d) * exp(-17 * t);
      });
    }
    brush(score, at + 0.25, 0.231, 0.114, -0.49);
    for (let i = 0; i < 4; i++) {
      const beat = at + 0.125 * i;
      let prev = 0;
      add(beat, 0.064, 0.221 * sin(beat * 1.57), (t) => {
        const u = r() - 0.5,
          v = u - prev;
        prev = u;
        return (sin(t * TAU * (i === 0 ? 2742 : 1774)) + 0.567 * v) * exp(-t * 132) * (i === 0 ? 0.081 : 0.044);
      });
    }
  }
  noise(0.057, 0.013, (t) => 0.084 + 0.024 * sin(t * TAU * 4));
}
function departures({ r, add, bell, noise }: Score) {
  noise(0.187, 0.032, (t) => 0.147 + 0.311 * (0.5 + 0.5 * Math.cos((TAU * (t - 6.4)) / 8)) ** 2);
  for (const [at, key] of [
    [0.01, 76],
    [0.47, 79],
    [0.66, 83],
    [0.977, 81],
    [1.29, 88],
    [1.877, 86],
    [2.17, 83],
    [2.569, 79],
    [3.08, 81],
    [3.394, 86],
    [3.703, 88],
    [4.319, 83],
  ]) {
    const pitch = hz(key);
    bell(at, pitch, 0.323, 3.64, 0.211 * Math.sin(at));
    bell(at + 0.011, pitch * 0.5, 0.211, 4.129, -0.351);
    bell(at + 0.132, pitch, 0.11, 3.1, -0.69);
    bell(at + 0.198, pitch, 0.088, 3.68, 0.714);
  }
  let phase = 0,
    rub = 0;
  add(3.488, 4.6, -0.227, (t, q) => {
    phase += (TAU * (97 + 374 * q * q)) / 24000;
    rub += 0.217 * (r() - 0.5 - rub);
    return (
      (rub * 0.861 + 0.069 * sin(phase) + 0.042 * sin(phase * 2.001) + 0.025 * sin(phase * 3)) *
      Math.sin(q * Math.PI) *
      (0.682 + 0.312 * sin(16 * t))
    );
  });
  for (let i = 0; i < 9; i++) {
    const t = Math.sqrt(i + 0.1) * 1.128;
    let rustle = 0;
    add(4.431 + t, 0.161, 0.69 - 0.38 * t, (t) => {
      rustle += 0.28 * (r() - 0.5 - rustle);
      return (rustle + 0.077 * sin(t * 1021) + 0.16 * sin(t * 399)) * exp(-32.7 * t);
    });
  }
}
function balloon({ r, add, noise, bell }: Score) {
  noise(0.142, 0.047, (t) => 0.079 + 0.034 * sin(TAU * 0.25 * t));
  noise(0.073, 0.011, (t) => 0.612 * burner(t + 8));
  noise(0.578, 0.143, (t) => 0.142 * burner(t + 8));
  for (const onset of [0.576, 5.354]) {
    let tremor = 0;
    add(onset - 0.064, 0.116, 0.078, (t) => {
      tremor += 0.342 * (r() - 0.5 - tremor);
      return (sin(3714 * t) * 0.13 + sin(7364 * t) * 0.216 + tremor) * exp(-t * 73);
    });
    for (const a of [-0.26, 0.231]) {
      let low = 0;
      const f = TAU * (57.381 + r() * 16.533);
      add(onset, 2.45, a, (t) => {
        low += 0.131 * (r() - 0.5 - low);
        const flame = burner(onset + t);
        const p = t * f + 0.697 * sin(t * 17.3) + low * 0.27;
        return (
          (low * 0.824 + 0.037 * sin(p) + 0.027 * sin(2.39 * p) + 0.057 * sin(p * 0.714)) * (flame + 0.1 * exp(-t * 48))
        );
      });
    }
  }
  for (let i = 0; i < 16; i++) {
    const t = r() * 8;
    bell(t, [1289, 1529, 1718, 2039][i % 4], 0.0036 + r() * 0.006, 2.111, 0.48 * r() + 0.331);
    let c = 0;
    add(t, 0.194, -0.1 - r() * 0.52, (t) => {
      c += 0.19 * (r() - 0.5 - c);
      return c * 0.189 * exp(-t * 41) * (0.674 + 0.326 * sin(t * 3921));
    });
  }
}
function fishing({ r, add, noise, bell }: Score) {
  noise(0.21, 0.043, (t) => 0.219 + 0.071 * sin(t * TAU * 0.625) + 0.093 * Math.cos(t * TAU * 0.375));
  noise(0.045, 0.009, (t) => 0.553 + 0.156 * sin(t * TAU * 0.125));
  for (let i = 0; i < 36; i++) {
    let l = 0,
      m = 0;
    const far = i % 3 === 0;
    const pan = r() * 1.8 - 0.9;
    const frequency = 138 + 442 * r(),
      onset = 8 * r();
    const volume = 0.06 + r() * 0.27;
    add(onset, 0.146 + r() * 0.304, pan, (t, q) => {
      const signal = r() - 0.5;
      l += 0.76 * (signal - l);
      m += 0.083 * (signal - m);
      const a = frequency * TAU * t * (1 + q * 0.427);
      return ((l - m) * 0.26 + m * 0.816 + sin(a) * 0.113) * volume * (far ? 0.233 : 0.818) * exp(-q * 5.137);
    });
  }
  for (const [at, hz, duration, vol, pan] of [
    [0.51, 912, 0.832, 0.073, -0.468],
    [1.427, 1111, 0.381, 0.061, -0.361],
    [1.89, 1063, 0.406, 0.037, -0.274],
    [4.784, 834, 0.656, 0.042, 0.52],
    [5.564, 976, 0.266, 0.044, 0.691],
    [5.924, 972, 0.284, 0.031, 0.713],
  ]) {
    let phase = 0,
      rasp = 0;
    add(at, duration, pan, (t, q) => {
      rasp += 0.529 * (r() - 0.5 - rasp);
      const pitch = hz * (0.553 + 0.539 * (1 - exp(-q * 11)) - 0.384 * q * q + 0.033 * sin(t * 46) + 0.059 * rasp);
      phase += (pitch * TAU) / 24000;
      const w = sin(Math.PI * q) ** 0.667 * (0.853 + 0.123 * sin(t * 115) + 0.077 * rasp);
      return (sin(phase) + 0.563 * sin(2 * phase) + 0.246 * sin(3 * phase) + 0.186 * rasp) * w * vol;
    });
  }
  for (let i = 0; i < 4; i++) {
    const pan = i % 2 ? 0.512 : -0.793;
    const at = 2.862 + i * 0.326;
    bell(at, i === 0 ? 711 : 1423, i === 0 ? 0.055 : 0.029, 1.981, pan);
    bell(at + 0.017, 2114, 0.021, 1.521, pan);
    let prev = 0;
    add(at, 0.083, pan, (t) => {
      const u = r() - 0.5,
        v = u - prev;
      prev = u;
      return (sin(17851 * t) + sin(5483 * t) + v) * 0.042 * exp(-t * 61);
    });
  }
}
function circuit({ add, noise, r }: Score) {
  noise(0.136, 0.031, (t) => 0.34 + 0.153 * sin(TAU * t * 0.125));
  for (let i = 0; i < 17; i++) {
    const pitch = r() * 218 + 236;
    const duration = 0.367 + r() * 0.92;
    add(r() * 8, duration, 2 * r() - 1, (t, q) => {
      const v = pitch * TAU * t;
      return 0.0091 * sin(q * Math.PI) ** 1.5 * (sin(v + sin(44 * t)) + sin(2.143 * v) + 0.36 * sin(3.24 * v));
    });
  }
  for (const [start, scale, level] of [
    [0.21, 1, 0.243],
    [2.397, 0.876, 0.187],
    [4.441, 1.192, 0.271],
    [5.24, 0.924, 0.168],
  ]) {
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      let phase = 0,
        tire = 0,
        hum = 0;
      add(start + side * 0.012, 3.38, side * 0.813, (t, q) => {
        const d = (t - 1.647) * 3.261;
        const x = d / Math.hypot(1, d);
        const pitch = (149.8 + 51 * q) * (1 - 0.171 * x) * scale;
        phase += (TAU * pitch) / 24000;
        const grit = r() - 0.5;
        tire += 0.291 * (grit - tire);
        hum += 0.063 * (tire - hum);
        const motor =
          0.561 * sin(phase) +
          0.329 * sin(2 * phase) +
          0.187 * sin(4.014 * phase + sin(phase)) +
          0.095 * sin(7.91 * phase);
        const pan = 1 + 0.794 * side * x;
        return (
          ((level * pan * sin(q * Math.PI) ** 0.778) / (1 + d * d * 0.371)) *
          (motor + 1.317 * hum + 0.669 * tire + 0.257 * grit)
        );
      });
    }
  }
}
function azure(score: Score) {
  const { add, r, noise } = score;
  const harmony = [
    [38, 45, 54, 61, 64, 69],
    [38, 45, 54, 59, 64, 69],
    [35, 42, 54, 57, 62, 66],
    [35, 42, 57, 62, 66, 69],
    [40, 47, 55, 62, 66, 71],
    [45, 40, 55, 59, 62, 69],
    [42, 49, 57, 61, 64, 69],
    [47, 42, 57, 62, 66, 69],
  ];
  const notes = [
    [0, 71],
    [0.379, 69],
    [0.759, 66],
    [1.492, 62],
    [2.242, 64],
    [2.51, 66],
    [3.626, 69],
    [4, 71],
    [4.368, 74],
    [4.743, 73],
    [5.498, 69],
    [6.266, 66],
    [6.518, 62],
    [7.612, 64],
    [8.377, 66],
    [8.757, 67],
    [9.124, 71],
    [9.503, 74],
    [10.387, 76],
    [10.756, 74],
    [11.369, 71],
    [12.247, 69],
    [13.235, 64],
    [13.531, 61],
    [13.891, 62],
    [14.361, 66],
    [15.242, 69],
    [15.537, 71],
  ];
  for (const [i, [root, fifth, ...chord]] of harmony.entries()) {
    for (const [j, note] of [root, fifth, root, fifth].entries()) {
      const t = i * 2 + [0, 0.751, 1.01, 1.756][j];
      bass(score, t, note, j % 2 ? 0.18 : 0.279, -0.101, j % 2 ? 0.31 : 0.698);
    }
    for (const [j, accent] of (i % 2 ? [0.256, 0.636, 1.128, 1.613] : [0.012, 0.381, 0.882, 1.268, 1.637]).entries()) {
      for (const [v, n] of chord.entries()) {
        const at = i * 2 + accent + 0.0045 * v;
        const f = hz(n) * (1 + 0.001 * r());
        let brush = 0;
        const gain = (j % 3 === 0 ? 0.094 : 0.056) * (1.2 - 0.431 * r());
        add(at, 0.698, -0.422 + 0.091 * v, (t, q) => {
          const a = TAU * t * f * (1 + 0.00142 * exp(-14 * t));
          brush += 0.283 * (r() - 0.5 - brush);
          const nylon =
            sin(a) + sin(a * 2.003) * 0.438 + sin(3.012 * a) * 0.218 + 0.127 * sin(5.017 * a) * exp(-6.188 * t);
          return gain * clamp(t * 430) * exp(-4.18 * q) * (nylon + 2.312 * brush * exp(-137 * t));
        });
      }
    }
    for (let j = 0; j < 8; j++) {
      const at = i * 2 + 0.25 * j + 0.0081 * r();
      brush(score, at, 0.638, j % 2 ? 0.198 : 0.117, 0.251);
      brush(score, at + 0.124, 0.662, 0.066, 0.144);
      if (j % 4 === 2) {
        add(
          at,
          0.115,
          -0.58,
          (t) => 0.131 * (sin(5313 * t) + 0.545 * sin(9071 * t) + 0.216 * sin(1113 * t)) * exp(-93 * t),
        );
      }
    }
  }
  for (const [i, [at, midi]] of notes.entries()) {
    const len = ((notes[i + 1]?.[0] ?? 16) - at) * 0.829;
    const f = TAU * hz(midi);
    for (const [delay, gain, pan] of [
      [0, 0.131, 0.211],
      [0.076, 0.035, -0.516],
      [0.25, 0.024, 0.517],
    ]) {
      let breath = 0;
      add(at + delay, len + 0.124, pan, (t, q) => {
        breath += 0.36 * (r() - 0.5 - breath);
        const a = t * f + 0.193 * sin(31.471 * t) * clamp(t * 4.7);
        return (
          gain *
          clamp(t * 31) *
          clamp((1 - q) * 5.74) *
          (0.912 + 0.056 * sin(31.88 * t)) *
          (sin(a) + 0.194 * sin(2 * a) + 0.106 * sin(3 * a) + 0.176 * breath)
        );
      });
    }
  }
  for (let i = 0; i < 224; i++) {
    const f = TAU * (422 + 1543 * r()),
      v = 0.049 * r();
    add(
      r() * 16,
      0.097 + 0.037 * r(),
      r() < 0.491 ? -0.864 : 0.841,
      (t, q) => v * sin(f * t * (1 + 0.578 * q)) * exp(-4.61 * q),
    );
  }
  noise(0.131, 0.036, (t) => 0.081 + 0.053 * sin(TAU * t * 0.3125));
}
function windmill({ noise, r, add, bell }: Score) {
  const swish = (t: number) => 0.61 + 0.313 * sin((t * TAU * 10) / 16) + 0.14 * sin((t * TAU * 3) / 16 + 0.218);
  noise(0.074, 0.012, (t) => 0.69 * swish(t));
  noise(0.022, 0.004, (t) => 0.665 * swish(t + 0.223));
  noise(0.357, 0.097, (t) => 0.078 + 0.034 * sin(t * TAU * 0.75));
  for (let i = 0; i < 48; i++) {
    const at = i / 3;
    const gain = (i % 6 === 0 ? 0.48 : i % 2 ? 0.312 : 0.371) * (0.913 + 0.183 * r());
    const pan = -0.367 + 0.153 * sin(i * 8.41);
    let grit = 0;
    add(at, 0.464, pan, (t) => {
      grit += 0.177 * (r() - 0.5 - grit);
      const drum = 0.721 * sin(421 * t) + 0.417 * sin(892 * t) + 0.3 * sin(1508 * t) * exp(-23 * t);
      return Math.tanh(gain * 3.16 * exp(-14.283 * t) * (drum + grit * 3.57)) * 0.284;
    });
    bell(at + 0.046, 516 + r() * 89, 0.052, 13.5, 0.286);
    for (let j = 0; j < 2; j++) {
      const p = at + 0.061 + j / 6;
      const amp = (j ? 0.131 : 0.223) * (0.844 + 0.317 * r());
      add(
        p,
        0.174,
        0.641,
        (t) => amp * (sin(1036 * t) + 0.333 * sin(2613 * t) + 0.761 * (r() - 0.5)) * exp(-29.173 * t),
      );
    }
    if (i % 8 === 6) {
      const pitch = 174 + r() * 36;
      add(at + 0.031, 0.73, -0.19, (t, q) => {
        const a = TAU * t * (pitch + 18 * sin(t * 7.517) + 1.868 * sin(48 * t));
        return 0.067 * sin(q * Math.PI) ** 2 * (sin(a) + 0.586 * sin(a * 2.081) + 0.516 * sin(a * 3.059)) * sin(74 * t);
      });
    }
  }
  for (let i = 0; i < 10; i++) {
    let lo = 0,
      hi = 0;
    add(0.112 + 1.6 * i, 1.291, i % 2 ? -0.741 : 0.762, (_, q) => {
      const s = r() - 0.5;
      lo += 0.056 * (s - lo);
      hi += 0.191 * (s - hi);
      return 0.324 * (hi - lo) * sin(Math.PI * q) ** 2;
    });
  }
  for (let i = 0; i < 781; i++) {
    const f = 584 + 1817 * r();
    add(r() * 16, 0.052, 0.18 + r() * 0.786, (t) => 0.037 * (sin(TAU * f * t) + 0.71 * (r() - 0.5)) * exp(-t * 114));
  }
  for (const [t, f] of [
    [3.776, 1472],
    [3.941, 1828],
    [9.572, 2152],
    [9.761, 1714],
    [10.014, 2219],
  ]) {
    add(t, 0.191, -0.814, (s, q) => 0.038 * sin(q * Math.PI) * sin(TAU * s * (f + 97 * sin(21 * s))));
  }
}
function golf({ r, add, bell, noise }: Score) {
  noise(0.033, 0.164, (_, q) => 0.105 + 0.041 * sin(2 * TAU * q));
  for (const [t, a] of [
    [0.326, -0.51],
    [4.26, 0.396],
  ]) {
    for (let n = 0; n < 3; n++) {
      const f = [872, 1461, 3647][n] * (0.97 + 0.06 * r());
      add(t, 0.18, a, (s) => (0.107 - 0.022 * n) * sin(TAU * f * s) * exp(-s * (32 + n * 22)));
    }
    let low = 0;
    add(t + 0.017, 2.217, -a, (s, q) => {
      low += 0.13 * (r() - 0.5 - low);
      return low * (1 - q) ** 0.51 * (0.187 + 0.081 * sin(217 * s - 32 * s * s));
    });
    const pan = t < 2 ? -0.181 : 0.728;
    for (let j = 0; j < 4; j++) {
      const f = [519, 847, 751, 1289][j];
      add(t + 1.934 + 0.011 * j * j, 0.354, pan, (s) => 0.067 * exp(-s * 28) * sin(f * TAU * s));
    }
    for (let j = 0; j < 3; j++) bell(t + 2.341 + j * 0.149, hz((t < 2 ? 74 : 76) + [0, 3, 7][j]), 0.067, 4.721, pan);
  }
  for (const t of [3.421, 3.54, 3.676, 7.317, 7.501])
    add(t, 0.146, -0.841, (s, q) => 0.024 * sin(q * Math.PI) * sin(TAU * s * (2136 + 111 * sin(44 * s))));
}
function rosa({ noise, add, r, bell }: Score) {
  noise(0.052, 0.009, (t) => 0.091 + 0.049 * sin(t * TAU * 0.25));
  for (const [at, pitch] of [
    [0.197, 84],
    [0.41, 88],
    [0.73, 91],
    [1.332, 93],
    [1.667, 88],
    [3.114, 76],
    [3.603, 86],
    [4.117, 91],
    [4.921, 96],
    [5.247, 93],
    [5.928, 88],
    [7.216, 91],
  ]) {
    const pan = r() * 1.73 - 0.865,
      vol = 0.114 + r() * 0.121;
    const f = hz(pitch);
    bell(at, f, vol, 3.107, pan);
    bell(at + 0.089, f * 1.0074, vol * 0.421, 3.937, -pan);
    add(at, 1.584, pan, (t) => vol * 0.171 * clamp(1412 * t) * exp(-t * 5.149) * sin(f * TAU * 2.74 * t));
    if (at > 4) bell(at + 0.083, f * 0.5, vol * 0.53, 2.314, pan * 0.52);
  }
  for (let i = 0; i < 18; i++) {
    let last = 0;
    add(r() * 8, 0.223, r() - 0.5, (_, q) => {
      const n = r() - 0.5;
      last += 0.527 * (n - last);
      return 0.013 * (n - last) * sin(q * Math.PI);
    });
  }
}
export const performances: Record<Visit, (score: Score) => void> = {
  lounge,
  moat,
  dragon,
  carillon,
  butterfly,
  musicbox,
  departures,
  symphony,
  balloon,
  fishing,
  circuit,
  tennis,
  jazz,
  reef,
  falls,
  temple,
  glide,
  serenade,
  azure,
  windmill,
  golf,
  flock,
  rosa,
  regatta,
};
