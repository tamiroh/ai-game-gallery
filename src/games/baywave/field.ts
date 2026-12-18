import { poppyPeriod } from "./poppy-music";
import { brassDuration } from "./tide-swing";
import { teaService } from "./square-sites";
import { revolution } from "./prism-plan";
import { skyScore, showDuration } from "./fireworks";
import { drumAccent } from "./bon-odori";
import { miniatureLine } from "./model-line";
import { ambienceFor, rideField } from "./soundwalk";
import { citySounds } from "./city-sounds";
import { courtyard } from "./mandolin";
import { tarantellaLength } from "./tarantella";
import { songLength } from "./bluehour";
import { smallRoom } from "./jazz-audio";
import { auditorium } from "./symphony";
import { overtureDuration } from "./waltz";
import { performances } from "./east-audio";
import { eastRecordings, firstEasternTape } from "./visits";
import { cinemaCourt, millsSite, clamp, dice, mix, TAU } from "./map";
import { mountainSounds } from "./upland-audio";
import { hz } from "./studio";

export const festivalRhythm = -2;
const rate = 24000;
const sin = Math.sin,
  exp = Math.exp;
type Generator = (t: number, q: number) => number;
export function durationOf(id: number) {
  if (id === 23) return showDuration;
  const voice = ambienceFor(id);
  if (rideField(id)) return 8;
  if (voice === "poppyMusic") return poppyPeriod;
  if (voice === "tideBand" || voice === "pianola") return brassDuration;
  if (voice === "teaPour") return teaService.cycle;
  if (voice === "prismVinyl") return revolution * 16;
  if (voice === "gardenRail") return miniatureLine.period;
  if (voice)
    return voice === "fireflySong" ||
      voice === "weddingPeal" ||
      voice === "cherryBop" ||
      voice === "peacock" ||
      voice === "iris" ||
      voice === "rose" ||
      voice === "salon" ||
      voice === "rollers" ||
      voice === "organ" ||
      voice === "hydrophone" ||
      voice === "hydraulics" ||
      voice === "tenderLift" ||
      voice === "coastRadio"
      ? 32
      : voice === "airMail"
        ? cinemaCourt.length
        : voice === "millworks"
          ? millsSite.length
          : 16;
  const key = eastRecordings[id - firstEasternTape]?.id;
  return key === "serenade"
    ? tarantellaLength
    : key === "symphony"
      ? overtureDuration
      : key === "jazz"
        ? songLength
        : key === "reef" ||
            key === "temple" ||
            key === "azure" ||
            key === "windmill" ||
            key === "flock" ||
            key === "regatta"
          ? 16
          : 8;
}
export function compose(id: number) {
  const duration = durationOf(id);
  const r = dice(82 + id * 1337);
  const left = new Float32Array(rate * duration),
    right = new Float32Array(rate * duration);
  const add = (start: number, length: number, pan: number, signal: Generator) => {
    const from = Math.round(start * rate),
      size = Math.floor(length * rate);
    const l = Math.sqrt(0.5 - 0.5 * pan),
      h = Math.sqrt(0.5 + 0.5 * pan);
    for (let i = 0; i < size; i++) {
      const t = i / rate;
      const y = signal(t, i / size) * Math.min(1, t * 1200, (length - t) * 34);
      const k = (i + from) % left.length;
      left[k] += y * l;
      right[k] += y * h;
    }
  };
  const noise = (filter: number, filter2: number, volume: Generator) => {
    for (const p of [-0.82, 0.82]) {
      let a = 0,
        b = 0;
      add(0, duration, p, (t, q) => {
        const x = r() * 2 - 1;
        a += filter * (x - a);
        b += filter2 * (x - b);
        return (a - b) * volume(t + p * 0.27, q);
      });
    }
  };
  const bell = (t: number, f: number, v: number, decay: number, pan: number) => {
    add(t, Math.min(4, 6 / decay), pan, (s) => {
      const a = s * f * TAU;
      return (
        v *
        (0.67 * sin(a) +
          0.24 * sin(a * 1.003) +
          0.273 * sin(a * 2.709) * exp(-s * 4.2) +
          0.147 * sin(a * 4.051) * exp(-s * 6.23)) *
        exp(-decay * s) *
        clamp(s * 460)
      );
    });
  };
  const local = ambienceFor(id);
  if (local) citySounds(local, { r, add, noise, bell });
  else if (id >= firstEasternTape) {
    performances[eastRecordings[id - firstEasternTape].id]({ r, add, noise, bell });
  } else
    switch (id) {
      case 26:
      case 27:
      case 28:
      case 29:
        mountainSounds(id, r, add, noise, bell);
        break;
      case festivalRhythm: {
        noise(0.149, 0.026, (t) => 0.083 + 0.035 * sin(t * TAU * 0.25));
        for (let i = 0; i < 32; i++) {
          const at = 0.25 * i;
          const accent = drumAccent(i),
            accented = accent === 2;
          const pitch = accented ? 83 : 127;
          const pan = i % 2 ? 0.254 : -0.322;
          if (accent) {
            add(at, 0.647, pan, (t) => {
              const a = TAU * pitch * t + 4.7 * (1 - exp(-48 * t));
              const skin = 0.72 * sin(a) + 0.38 * sin(1.476 * a) + 0.28 * sin(1.918 * a);
              const snap = (r() - 0.5) * exp(-t * 71);
              return (skin * exp(-t * 10) + snap) * clamp(t * 630) * (accented ? 0.634 : 0.28);
            });
          }
          if (i % 2 === 1)
            add(at + 0.024, 0.149, -0.28, (t) => ((r() - 0.5) * 0.526 + 0.073 * sin(t * TAU * 547)) * exp(-t * 26));
          if (i % 4 === 2 || i % 8 === 7) bell(at, 1190, 0.062, 16, 0.666);
        }
        const flute = [81, 83, 86, 88, 86, 83, 81, 76, 79, 81, 79, 76, 74, 76, 81, 79];
        flute.forEach((key, i) => {
          const span = [0.446, 0.414, 0.658, 0.187][i % 4];
          const f = hz(key),
            at = i * 0.5 + (i % 4 === 3 ? 0.247 : 0);
          add(at, span, 0.22, (t, q) => {
            const angle = TAU * f * (t - 0.000388 * (1 - exp(-37 * t))) + 0.394 * sin(t * 31.3);
            return (
              (0.62 * sin(angle) + 0.23 * sin(2 * angle) + 0.126 * sin(3 * angle) + 0.123 * (r() - 0.5)) *
              Math.sin(q * Math.PI) ** 0.54 *
              0.207
            );
          });
        });
        break;
      }
      case 0: {
        const swell = (t: number) =>
          0.47 + 0.27 * sin(t * TAU * 0.25) + 0.17 * sin(t * TAU * 0.125) + 0.072 * sin(t * TAU * 0.875);
        noise(0.091, 0.012, (t) => 1.646 * swell(t));
        noise(0.381, 0.048, (t) => 0.776 * swell(t - 0.37) ** 2);
        noise(0.903, 0.211, (t) => 0.217 * swell(t - 0.75) ** 3);
        for (let i = 0; i < 180; i++) {
          const start = r() * 8,
            peak = 640 + r() * 2316;
          add(
            start,
            0.048 + r() * 0.235,
            r() * 2 - 1,
            (t) => sin(TAU * peak * t * (1 + 0.32 * t)) * 0.026 * swell(start - 0.47) * exp(-t * 30),
          );
        }
        break;
      }
      case 1: {
        noise(0.446, 0.09, (t) => 0.101 + 0.036 * sin(t * TAU * 0.625));
        for (let i = 0; i < 442; i++) {
          const f = 105 + r() * 103,
            speed = 1 + r() * 0.61,
            pan = r() * 2 - 1;
          add(r() * 8, 0.086 + r() * 0.35, pan, (t, q) => {
            const a = t * TAU * f * (1 + 0.038 * sin(t * 23 * speed));
            return (
              (0.4 * sin(a) +
                0.26 * sin(2 * a) +
                0.171 * sin(3 * a) +
                0.136 * sin(4 * a) +
                0.096 * sin(6 * a) +
                0.084 * sin(9 * a)) *
              0.056 *
              sin(q * Math.PI)
            );
          });
        }
        for (const t of [0.62, 0.79, 1.362, 3.317, 4.876, 5.134, 6.589, 6.703]) {
          const f = 633 + 61 * r();
          add(
            t,
            0.426,
            0.62,
            (t) =>
              ((r() - 0.5) * exp(-t * 104) +
                (0.38 * sin(t * TAU * f) + 0.266 * sin(t * TAU * f * 2.721)) * exp(-t * 21)) *
              0.175,
          );
        }
        break;
      }
      case 2: {
        noise(0.046, 0.013, () => 0.28);
        for (let i = 0; i < 2; i++) {
          const t = 0.191 + i * 3.932;
          for (const [off, n] of [
            [0, 78],
            [0.44, 74],
            [1.01, 81],
            [1.46, 78],
          ]) {
            bell(t + off, hz(n), 0.264, 2.06, 0.225);
            bell(t + off + 0.134, hz(n), 0.084, 1.73, -0.43);
          }
          add(
            t + 2.36,
            0.582,
            -0.51,
            (t, q) =>
              (r() - 0.5) * sin(q * Math.PI) ** 2 * 0.081 +
              0.112 * sin(t * TAU * (212 - 43 * q)) * sin(q * Math.PI) ** 2,
          );
        }
        break;
      }
      case 3: {
        noise(0.115, 0.035, (t) => 0.101 + 0.066 * sin(t * 0.785));
        const notes = [78, 81, 85, 88, 90, 93];
        for (let i = 0; i < 31; i++) {
          const start = (i * 0.578 + Math.floor(i / 6) * 0.746) % duration;
          bell(
            start + r() * 0.116,
            hz(notes[Math.floor(r() * 6)]) * (1 + r() * 0.004),
            0.036 + 0.091 * r(),
            1.4 + r() * 2.6,
            r() * 1.92 - 0.96,
          );
        }
        break;
      }
      case 4: {
        noise(0.057, 0.013, (t) => 0.147 + 0.091 * sin(t * 1.571));
        for (const a of [0.16, 1.482, 2.41, 4.75, 6.29]) {
          const p = r() * 1.72 - 0.86,
            f = 1520 + r() * 756;
          for (let i = 0; i < 4; i++) {
            const up = i !== 2;
            const dur = i === 2 ? 0.274 : 0.102 + r() * 0.077;
            const start = f * (up ? 0.88 : 1.37) * (1 + 0.064 * i);
            let angle = 0;
            add(a + i * 0.226, dur, p, (_t, q) => {
              angle += ((TAU * start) / rate) * (1 + (up ? 0.35 : -0.36) * q + 0.042 * sin(q * 11));
              return (0.137 * sin(angle) + 0.016 * sin(2 * angle)) * sin(q * Math.PI) ** 1.41;
            });
          }
        }
        break;
      }
      case 5: {
        noise(0.881, 0.218, (t) => 0.131 + 0.045 * sin(t * 1.571));
        noise(0.132, 0.038, () => 0.354);
        for (let i = 0; i < 830; i++) {
          const peak = 830 + r() ** 2 * 3903,
            level = 0.072 * r() ** 2;
          add(
            r() * 8,
            0.112,
            r() * 2 - 1,
            (t) => (sin(t * TAU * peak) + 0.316 * sin(t * TAU * peak * 1.917) + (r() - 0.5)) * exp(-t * 65) * level,
          );
        }
        break;
      }
      case 6: {
        const notes = [62, 66, 69, 74, 78, 81, 86, 81, 69, 74, 78, 81, 83, 81, 78, 74];
        for (let i = 0; i < 32; i++) {
          const note = notes[i % notes.length] - (i >= 16 ? 5 : 0);
          const f = hz(note),
            t = 0.162 + (i % 16) * 0.16 + (i >= 16 ? 4 : 0);
          add(t, 0.224, ((i % 4) - 2) * 0.26, (t, q) => {
            const p = t * TAU * f;
            return Math.tanh(2.42 * sin(p) + 0.283 * sin(p * 2)) * exp(-q * 2.33) * 0.163;
          });
          bell(t + 0.124, f * 0.5, 0.058, 6, -0.331);
        }
        break;
      }
      case 7: {
        noise(0.248, 0.041, (t) => 0.53 + 0.046 * sin(t * TAU * 0.875));
        noise(0.856, 0.118, () => 0.132);
        for (let k = 0; k < 1002; k++) {
          const f = 441 + 1724 * r() ** 3;
          const volume = 0.12 * r() ** 2;
          add(r() * 8, 0.204, 2 * r() - 1, (t) => volume * exp(-t * 38) * sin(t * TAU * f * (1 + 1.56 * t)));
        }
        break;
      }
      case 8: {
        const tune = [74, 78, 81, 78, 83, 81, 78, 74, 73, 76, 81, 76, 78, 76, 73, 69, 71, 74, 78, 74, 81, 78, 76, 74];
        const chords = [
          [38, 54, 57, 62],
          [35, 54, 59, 62],
          [40, 52, 55, 61],
          [33, 52, 57, 61],
          [35, 54, 59, 62],
          [42, 54, 57, 61],
          [31, 55, 59, 62],
          [33, 52, 55, 61],
        ];
        chords.forEach(([bass, ...keys], bar) => {
          add(bar + 0.072, 0.609, -0.12, (t, q) => {
            const phase = TAU * t * hz(bass);
            return (
              0.102 *
              (sin(phase) + 0.489 * sin(phase * 2) + 0.218 * sin(phase * 3)) *
              Math.min(1, t * 40) *
              exp(-4.5 * q)
            );
          });
          for (let j = 1; j <= 2; j++)
            keys.forEach((m, n) => {
              const f = hz(m);
              add(bar + 0.083 + j / 3 + n * 0.006, 0.281, n * 0.246 - 0.178, (t, q) => {
                const a = TAU * f * t + 0.023 * sin(37 * t);
                return (
                  0.029 *
                  (sin(a) + 0.365 * sin(1.998 * a) + 0.259 * sin(3.006 * a)) *
                  Math.min(1, t * 61) *
                  exp(-1.364 * q) *
                  (1 - q ** 4)
                );
              });
            });
        });
        tune.forEach((m, i) => {
          bell(0.11 + i / 3, hz(m), 0.178, 3.41, Math.sin(i * 0.78) * 0.36);
          if (i % 3 === 0) bell(0.117 + i / 3, hz([62, 59, 59, 57, 57, 54, 55, 57][i / 3]), 0.144, 2.71, -0.27);
        });
        break;
      }
      case 9: {
        noise(0.058, 0.019, () => 0.264);
        for (const [start, len, f, p] of [
          [0.25, 2.27, 92, -0.42],
          [3.61, 1.274, 109, 0.374],
          [5.239, 1.842, 109, 0.374],
        ]) {
          add(start, len, p, (t, q) => {
            const a = TAU * t * f + 0.118 * sin(t * 10.73);
            const v = clamp(q * 11) * clamp((1 - q) * 4);
            return (
              v *
              (sin(a) +
                0.53 * sin(2.009 * a) +
                0.481 * sin(3.002 * a) +
                0.161 * sin(4.031 * a) +
                0.066 * sin(7.04 * a)) *
              mix(0.169, 0.257, v)
            );
          });
        }
        break;
      }
      case 10: {
        noise(0.113, 0.023, (t) => 0.317 + 0.126 * sin(t * TAU * 0.375));
        for (let j = 0; j < 3; j++) {
          const off = 0.421 + j * 2.73,
            f = 806 + 167 * r(),
            pan = j * 0.671 - 0.66;
          for (let m = 0; m < 3; m++) {
            let a = 0;
            add(off + m * 0.486, m === 0 ? 0.52 : 0.334, pan, (t, q) => {
              const h = 1 - 0.167 * q + 0.309 * sin(q * Math.PI) ** 1.55 + 0.039 * sin(t * 58);
              a += (TAU * f * h) / rate;
              return (
                (sin(a + 0.11 * sin(2 * a)) + 0.27 * sin(2 * a) + 0.14 * sin(3 * a)) * 0.121 * sin(q * Math.PI) ** 1.71
              );
            });
          }
        }
        break;
      }
      case 11: {
        noise(0.146, 0.056, () => 0.117);
        for (let j = 0; j < 13; j++) {
          const f = 291 + 388 * r(),
            pan = r() * 1.85 - 0.91;
          for (let m = 0; m < 4; m++) {
            add(r() * 8, 0.319, pan, (t, q) => {
              const v = sin(q * Math.PI) ** 1.43 * (0.537 + 0.46 * sin(t * TAU * (26 + 4 * q)));
              const a = TAU * f * t * (1 + 0.069 * q);
              return v * 0.104 * (sin(a) + 0.44 * sin(2.102 * a) + 0.29 * sin(3.121 * a));
            });
          }
        }
        break;
      }
      case 12: {
        noise(0.34, 0.049, (t) => 0.19 + 0.104 * sin(t * 1.571) + 0.071 * sin(t * 3.93));
        noise(0.077, 0.026, (t) => 0.33 + 0.16 * sin(t * 0.786));
        for (let j = 0; j < 6; j++) {
          const f = 2826 + 402 * r(),
            flutter = 49 + 19 * r(),
            p = r() * 1.901 - 0.951;
          const speed = 1.12 + 0.368 * r();
          add(j * 1.431, 2.33, p, (s, q) => {
            const trill = sin(s * TAU * flutter + 0.754 * sin(s * 7.483));
            const e = sin(q * Math.PI) ** 0.85 * (0.646 + 0.352 * sin(TAU * s * speed));
            const a = s * TAU * f + 4 * sin(s * 14);
            return e * (0.5 + 0.5 * trill) * (0.057 * sin(a) + 0.021 * sin(a * 1.2) + 0.034 * (r() - 0.5));
          });
        }
        break;
      }
      case 13: {
        noise(0.103, 0.019, () => 0.177);
        for (const [start, len, pitch, p] of [
          [0.38, 1.81, 143, -0.71],
          [2.81, 1.26, 177, 0.362],
          [4.94, 2.36, 119, 0.87],
        ]) {
          let f = 0,
            friction = 0;
          add(start, len, p, (s, q) => {
            const pace = sin(q * Math.PI) ** 0.447;
            f += (TAU * (13 + 10 * pace)) / rate;
            friction += 0.22 * (r() * 2 - 1 - friction);
            const tooth = 0.23 + 0.61 * Math.abs(sin(f)) ** 6;
            return (
              pace *
              tooth *
              (friction * 0.61 + 0.076 * sin(TAU * pitch * s + sin(f)) + 0.043 * sin(TAU * 3.1 * pitch * s))
            );
          });
          for (const stop of [start, start + len]) {
            bell(stop, pitch, 0.317, 11.4, p);
            add(stop, 0.224, p, (s) => 0.585 * (r() - 0.5) * exp(-39 * s));
            bell(stop + 0.067, 2.06 * pitch, 0.127, 12, p);
          }
        }
        break;
      }
      case 14: {
        noise(0.218, 0.021, (t) => 0.192 + 0.106 * sin(t * TAU * 0.375));
        for (let i = 0; i < 6; i++) {
          const start = 0.103 + 1.293 * i,
            pan = i % 2 ? 0.511 : -0.786;
          for (const [off, pitch, length] of [
            [0, 1155, 0.124],
            [0.169, 866, 0.23],
          ]) {
            for (const echo of [0, 1]) {
              add(start + off + echo * 0.114, length, pan * (echo ? -0.44 : 1), (s, q) => {
                const a = s * TAU * pitch * (1 - 0.061 * q);
                return (sin(a) + 0.158 * sin(2.01 * a)) * (echo ? 0.026 : 0.143) * sin(q * Math.PI) ** 0.671;
              });
            }
          }
        }
        break;
      }
      case 15: {
        noise(0.077, 0.009, (t) => 0.976 + 0.114 * sin(t * TAU * 0.625));
        noise(0.483, 0.088, (t) => 0.452 + 0.092 * sin(t * TAU * 0.375));
        noise(0.907, 0.196, (t) => 0.147 + 0.056 * sin(t * TAU * 0.5));
        for (let i = 0; i < 2017; i++) {
          const peak = 210 + 1844 * r() ** 2;
          add(r() * 8, 0.146, r() * 2 - 1, (t) => sin(t * TAU * peak * (1 + 2.215 * t)) * 0.063 * exp(-t * 34));
        }
        break;
      }
      case 16: {
        const pass = (t: number) => 1 / (1 + ((t - 4.37) * 0.675) ** 2);
        noise(0.061, 0.006, (t) => 0.53 + 1.93 * pass(t));
        noise(0.225, 0.043, (t) => 0.77 * pass(t - 0.12));
        noise(0.773, 0.233, (t) => 0.31 * pass(t + 0.071) ** 2);
        for (const p of [-1, 1]) {
          let a = 0;
          add(0.027, 7.95, p * 0.91, (t, q) => {
            const d = t - 4.19;
            const shift = 1 - (0.178 * d) / Math.sqrt(d * d + 0.668);
            a += (TAU * (109 + 19 * clamp(q * 3) + p * 1.18) * shift) / rate;
            const vol = pass(t) * clamp(q * 6) * clamp((1 - q) * 4) * clamp(1 + 0.249 * p * d, 0.06, 1.44);
            return vol * (0.108 * sin(a) + 0.053 * sin(a * 2.027) + 0.048 * sin(a * 6.219) + 0.021 * sin(a * 12.417));
          });
        }
        break;
      }
      case 17: {
        noise(0.118, 0.019, (t) => 0.231 + 0.124 * sin(t * 1.571));
        for (let i = 0; i < 4; i++) {
          const f = [472, 698, 1101, 862][i],
            p = i * 0.537 - 0.854;
          for (let j = 0; j < 12; j++) {
            const start = (i * 0.691 + j * 0.71 + r() * 0.21) % 8;
            const level = 0.07 + 0.185 * r() ** 2;
            bell(start, f, level, 5.76, p);
            bell(start + 0.021, f * 1.562, level * 0.263, 8.52, p);
            add(start, 0.086, p, (s) => (r() - 0.5) * level * 2.097 * exp(-s * 69));
          }
        }
        break;
      }
      case 18: {
        noise(0.089, 0.011, (t) => 0.37 + 0.124 * sin(t * 0.785));
        for (let lane = 0; lane < 3; lane++) {
          const p = lane * 0.792 - 0.78,
            f = [69.3, 104.26, 156.5][lane];
          add(0, 8, p, (s, q) => {
            const a = s * TAU * f + 0.526 * sin(s * 3.2);
            const e = 0.084 * (0.6 + 0.4 * sin(TAU * q * (2 + lane) + lane)) ** 2;
            return (sin(a) + 0.517 * sin(a * 2.018) + 0.221 * sin(a * 4.007) + 0.114 * sin(a * 7.03)) * e;
          });
          for (const h of [0, 0.19]) {
            const start = 0.824 + 2.421 * lane + h;
            add(start, 0.818, p, (s) => (0.27 * sin(TAU * s * 83) + 0.24 * (r() - 0.5)) * exp(-s * (h ? 26 : 19)));
          }
        }
        break;
      }
      case 19: {
        noise(0.207, 0.019, (t) => 0.143 + 0.066 * sin(t * TAU * 0.25));
        for (let j = 0; j < 32; j++) {
          const start = j * 0.25 + 0.016 * r();
          if ([0, 3, 6, 10, 12].includes(j % 16)) {
            add(
              start,
              0.543,
              -0.47,
              (t) =>
                0.41 *
                (sin(562 * t + 4.31 * (1 - exp(-t * 48))) + 0.563 * sin(1016 * t) * exp(-t * 7.3)) *
                exp(-t * 8.91),
            );
          }
          if ([2, 5, 7, 9, 11, 14, 15].includes(j % 16)) {
            const f = j % 3 ? 193 : 157;
            add(start + 0.028, 0.432, 0.513, (t) => {
              const a = TAU * f * t + 1.472 * (1 - exp(-t * 75));
              return (
                0.216 *
                (sin(a) + 0.58 * sin(1.611 * a) + 0.25 * sin(2.32 * a) + (r() - 0.5) * 1.717 * exp(-t * 74)) *
                exp(-t * 13.9)
              );
            });
          }
          let last = 0;
          add(start + 0.068, 0.116, 0.11, (_t, q) => {
            const x = r() - 0.5,
              v = x - last;
            last = x;
            return v * 0.147 * sin(q * Math.PI) ** 2 * (j % 2 ? 0.584 : 1);
          });
        }
        break;
      }
      case 20: {
        noise(0.042, 0.002, (t) => 0.844 + 0.284 * sin(t * TAU * 0.25));
        for (const [start, pan] of [
          [0.058, -0.571],
          [4.063, 0.543],
        ]) {
          add(start, 3.36, pan, (t, q) => {
            const phase = TAU * (52 * t + 6.732 * t * t - 1.369 * t * t * t);
            const drive =
              0.057 * sin(phase) +
              0.032 * sin(2.008 * phase) +
              0.022 * sin(9.361 * phase) +
              0.015 * sin(10.774 * phase);
            return drive * (1 - exp(-t * 6.2)) * sin(Math.PI * q) ** 0.366;
          });
          for (let i = 0; i < 23; i++) {
            const u = i / 23;
            bell(start + u * 3.126, 514 + r() * 89, 0.038, 41, pan);
            add(start + 0.041 + u * 3.126, 0.09, pan, (t) => 0.041 * (r() - 0.5) * exp(-t * 37));
          }
          for (const [off, f, amp] of [
            [0, 161, 0.231],
            [0.026, 273, 0.272],
            [0.013, 88, 0.312],
            [0.18, 482, 0.128],
            [0.149, 127, 0.183],
            [0.354, 319, 0.132],
          ]) {
            bell(start + 3.221 + off, f, amp, 4.138 + off * 6.816, pan * 0.764);
          }
          for (const delay of [0, 0.236, 0.576]) {
            add(
              start + 3.232 + delay,
              0.83,
              -pan,
              (t) => (sin(TAU * 58 * t + sin(t * 118)) + (r() - 0.5) * 1.215) * 0.396 * exp(-t * 12 - delay * 4),
            );
          }
        }
        break;
      }
      case 21: {
        noise(0.117, 0.007, (t) => 0.581 + 0.291 * sin(t * TAU * 0.25));
        noise(0.034, 0.004, (t) => 1.718 + 0.61 * sin(t * TAU * 0.125));
        for (let i = 0; i < 114; i++) {
          const f = 218 + 1906 * r() ** 2;
          const len = 0.084 + 0.173 * r();
          add(r() * 8, len, r() * 1.8 - 0.9, (t, q) => {
            const a = TAU * f * t * (1 + 0.135 * q);
            return 0.117 * (sin(a) + 0.211 * sin(2.216 * a)) * sin(Math.PI * q) * exp(-q * 4.17);
          });
        }
        for (const [t, f, p] of [
          [0, 157, -0.43],
          [2.118, 264, 0.236],
          [4.047, 175, 0.631],
          [6.781, 393, -0.118],
        ]) {
          add(t, 3.972, p, (u, q) => {
            const a = TAU * f * (u + 0.061 * sin(u * 1.58)) + 0.63 * sin(u * 13.13);
            return 0.058 * (sin(a) + 0.38 * sin(2.006 * a) + 0.14 * sin(a * 3)) * sin(Math.PI * q) ** 2;
          });
        }
        break;
      }
      case 22: {
        const surge = (t: number) => {
          const dt = (t + 6.272) % 8;
          return 0.137 + 0.874 * (1 - exp(-dt * 3.6)) * exp(-dt * 0.629);
        };
        noise(0.344, 0.023, (t) => 0.358 * surge(t));
        noise(0.114, 0.037, (t) => 1.471 * surge(t + 0.124));
        for (let i = 0; i < 207; i++) {
          const f = 124 + r() * 264,
            at = r() * 8,
            slide = r() * 6.6 - 2.4;
          add(at, 0.327 + r() * 1.394, r() * 2 - 1, (t, q) => {
            const a = TAU * t * (f + slide * sin(t * 8.396) + 19 * sin(t * 2.7));
            return (
              (0.043 * sin(a) + 0.027 * sin(2 * a) + 0.021 * sin(3 * a) + 0.017 * sin(a * 6.129)) *
              sin(q * Math.PI) *
              surge(at + t)
            );
          });
        }
        for (let i = 0; i < 237; i++) {
          const at = r() * 8,
            pan = r() * 2 - 1;
          add(at, 0.157, pan, (t) => 0.37 * (r() - 0.5) * exp(-t * 56) * surge(at));
        }
        for (const delay of [0, 0.077, 0.237, 0.357, 0.513, 0.819]) {
          const pan = delay ? sin(delay * 31) * 0.782 : 0.047;
          add(1.427 + delay, 0.265, pan, (t) => {
            const a = t * TAU * 619;
            return (
              0.873 *
              (0.359 * sin(a) + 0.235 * sin(a * 2.812) + sin(a * 0.33) * 0.512 + 0.884 * (r() - 0.5)) *
              exp(-t * 28 - delay * 5)
            );
          });
        }
        for (const at of [2.66, 3.019, 4.559])
          add(at, 0.258, 0.573, (t, q) => 0.094 * sin(TAU * 2013 * t + 9 * sin(t * 94)) * sin(q * Math.PI));
        break;
      }
      case 23: {
        noise(0.106, 0.019, (t) => 0.189 + 0.077 * sin(t * TAU * 0.5));
        for (const { time, pan, shape, rise, r: radius } of skyScore) {
          const size = clamp(radius / 39, 0.623, 1.253);
          const pitch = 980 + 344 * size + 81 * sin(rise * 67.63);
          const power = shape === "palm" ? 0.583 * size : shape === "willow" ? 1.093 * size : 0.923 * size;
          add(time - rise, rise - 0.037, pan, (t, q) => {
            const a = TAU * t * (pitch + 148 * q) + 6.123 * sin(t * 48);
            return (sin(a) * 0.051 + 0.167 * (r() - 0.5)) * sin(Math.PI * q) ** 0.598 * power;
          });
          for (const [delay, volume] of [
            [0, 1],
            [0.13, 0.431],
            [0.39, 0.249],
            [0.702, 0.14],
          ]) {
            let low = 0;
            add(time + delay, 1.622, pan * (delay ? -0.24 : 1), (t) => {
              low += (r() * 2 - 1 - low) * 0.091;
              return (
                (low * 1.617 +
                  sin((301 * t) / size + 9 * (1 - exp(-17 * t))) * 0.486 +
                  (r() - 0.5) * 0.78 * exp(-t * 23)) *
                exp((-3.827 * t) / size) *
                volume *
                power
              );
            });
          }
          const cascade = shape === "willow";
          const pops = cascade ? 199 : shape === "palm" ? 45 : 77;
          for (let j = 0; j < pops; j++) {
            const u = r();
            const offset = time + 0.107 + u * (cascade ? 2.48 : 1.037);
            const p = clamp(pan + (r() - 0.5) * size, -1, 1);
            const tone = 1509 + 1468 * r();
            const v = power * (1 - 0.811 * u);
            add(offset, 0.176, p, (t) => ((r() - 0.5) * 0.437 + 0.063 * sin(TAU * t * tone)) * v * exp(-97 * t));
          }
        }
        break;
      }
      case 24: {
        noise(0.072, 0.012, (t) => 0.742 + 0.39 * sin(t * TAU * 0.25) + 0.134 * sin(t * TAU * 0.875));
        noise(0.281, 0.082, (t) => 0.124 + 0.061 * sin(t * TAU * 0.5));
        for (const [at, power] of [
          [0.315, 1],
          [1.611, 0.73],
          [5.127, 0.814],
        ]) {
          for (const [delay, level, pan] of [
            [0, 0.86, -0.327],
            [0.091, 0.217, 0.812],
            [0.356, 0.133, -0.94],
            [0.499, 0.091, 0.459],
          ]) {
            const volume = level * power;
            const f = 236.14 + 0.851 * sin(at * 4);
            add(at + delay, 5.16, pan, (t) => {
              const a = f * TAU * t;
              const body = 0.421 * sin(0.503 * a) + 0.442 * sin(a) + 0.215 * sin(1.0021 * a);
              const partials = 0.313 * sin(1.193 * a) + 0.18 * sin(2.045 * a) + 0.113 * sin(3.041 * a);
              const strike = 0.681 * (r() - 0.5) * exp(-141 * t) + 0.243 * sin(4.712 * a) * exp(-4.63 * t);
              return volume * (body * exp(-0.764 * t) + partials * exp(-1.933 * t) + strike);
            });
          }
        }
        break;
      }
      case 25: {
        const pan = (at: number, midi: number, volume: number, side: number, bass = false) => {
          const fundamental = hz(midi) * (1 + (r() - 0.5) * 0.00131);
          const sound = (t: number) => {
            const a = TAU * fundamental * t + 0.243 * (1 - exp(-52 * t));
            const over = 0.51 * sin(a * 1.997) + 0.194 * sin(a * 3.004) + 0.087 * sin(a * 3.997);
            const noise = 0.221 * (r() - 0.5) * exp(-91 * t);
            return (
              volume *
              ((0.677 * sin(a) + 0.27 * sin(1.0028 * a)) * exp(-t * (bass ? 4.114 : 6.069)) +
                over * exp(-t * 8.841) +
                0.146 * sin(a * 5.467) * exp(-t * 19.47) +
                noise)
            );
          };
          add(at, 1.315, side, sound);
          add(at + 0.063, 1.393, -side * 0.63, (t) => sound(t) * 0.159);
        };
        const chords = [
          [41, 57, 60, 64],
          [43, 59, 62, 65],
          [40, 55, 59, 62],
          [45, 60, 64, 67],
        ];
        const melody = [
          76, 0, 81, 79, 0, 76, 72, 0, 71, 74, 0, 79, 81, 0, 79, 77, 76, 0, 71, 0, 74, 71, 67, 0, 72, 76, 0, 81, 0, 84,
          83, 79,
        ];
        for (let i = 0; i < 32; i++) {
          const [root, ...harmony] = chords[i >> 3];
          const at = i * 0.25;
          const step = i % 8;
          if ([0, 3, 6].includes(step)) pan(at + 0.004, root + (step === 3 ? 7 : 0), 0.316, -0.572, true);
          if ([1, 3, 5, 7].includes(step))
            harmony.forEach((key, j) => pan(at + 0.009 + j * 0.006, key, 0.099, 0.419 + j * 0.147));
          if (melody[i]) pan(at, melody[i], step === 3 ? 0.321 : 0.272, -0.104);
          const gain = i % 2 ? 0.092 : 0.036;
          let low = 0;
          add(at + 0.012, 0.092, 0.676, (t) => {
            const click = r() * 2 - 1;
            low += 0.44 * (click - low);
            return (click - low) * gain * exp(-t * 36);
          });
          if (i % 4 === 2)
            add(
              at + 0.013,
              0.091,
              -0.719,
              (t) => 0.14 * (sin(3923 * t) + 0.526 * sin(6912 * t) + (r() - 0.5)) * exp(-48 * t),
            );
        }
        noise(0.124, 0.021, (t) => 0.079 + 0.024 * sin(t * TAU * 0.375));
        break;
      }
    }
  if (eastRecordings[id - firstEasternTape]?.id === "serenade") courtyard(left, right);
  if (eastRecordings[id - firstEasternTape]?.id === "symphony") auditorium(left, right);
  if (eastRecordings[id - firstEasternTape]?.id === "jazz") smallRoom(left, right);
  let energy = 0,
    peak = 0;
  for (let i = 0; i < left.length; i++) {
    energy += left[i] ** 2 + right[i] ** 2;
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  }
  const scale = energy > 0 ? Math.min(0.117 / Math.sqrt(energy / (left.length * 2)), 0.933 / peak) : 0;
  for (let i = 0; i < left.length; i++) {
    left[i] *= scale;
    right[i] *= scale;
  }
  return { id, rate, left, right };
}

export function soundOfPlace(ctx: BaseAudioContext, data: ReturnType<typeof compose>) {
  const buffer = ctx.createBuffer(2, data.left.length, data.rate);
  buffer.copyToChannel(data.left, 0);
  buffer.copyToChannel(data.right, 1);
  return buffer;
}
