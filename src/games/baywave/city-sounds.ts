import { fetchSounds } from "./fetch-sound";
import { poppyMusic } from "./poppy-music";
import { weddingPeal } from "./wedding-peal";
import { fireflySong, logFire } from "./camp-song";
import { otterSounds } from "./otter-sound";
import { foilRush, boardPolish, rigging } from "./sail-sound";
import { brakeFins, ratchet, coasting, wheelRumble } from "./pelican-sound";
import { cycleMotor, saltRun } from "./comet-sound";
import { stationAir } from "./station-air";
import { turntableDrive } from "./turntable-drive";
import { canarySong } from "./canary-song";
import { trumpet } from "./trumpet-calls";
import { playerPiano } from "./hammer-song";
import { tideBand } from "./tide-band";
import { cherryBop } from "./cherry-bop";
import { serve, hopStroke } from "./soda-sites";
import { postalMusic } from "./postal-music";
import { honeyBells } from "./honey-bells";
import { courtBeat } from "./court-beat";
import { teaService, hoistTimes } from "./square-sites";
import { horn, upright } from "./jazz-audio";
import { fountainSong } from "./fountain-song";
import { chimes } from "./kinetic-score";
import { flourish } from "./iris-cycle";
import { windowWaltz } from "./window-waltz";
import { spoolTurns } from "./prism-plan";
import { prismVinyl } from "./prism-vinyl";
import { drips } from "./lantern-pond";
import { claps } from "./lion-dance";
import { boomCheck } from "./rescue-arm";
import { ladderPose } from "./ladder-motion";
import { miniatureLine } from "./model-line";
import { glassBreaths } from "./glass-cycle";
import { jellyWalk } from "./moon-jellies";
import { kingfisher } from "./wing-link";
import { practiceDrives } from "./practice";
import { windNotes, windRanks } from "./wind-score";
import { sunsetGroove } from "./sunset-groove";
import { salonRecord } from "./salon-record";
import { filmScore } from "./film-score";
import type { Score } from "./east-audio";
import {
  rotorAngle,
  engineAngle,
  shipLift,
  radarEchoes,
  signalHouse,
  clamp,
  millsSite,
  pizzaRhythm,
  rookery,
  TAU,
} from "./map";
import type { Soundscape } from "./soundwalk";
import { hz } from "./studio";

const { exp, sin, cos } = Math;
export function citySounds(kind: Soundscape, { add, noise, bell, r }: Score) {
  const pan = () => r() * 1.58 - 0.79;
  const burst = (at: number, length: number, p: number, v: number, lo = 0.06, hi = 0.56, edge = 0.1) => {
    let a = 0,
      b = 0;
    add(at, length, p, (t, q) => {
      const x = r() - 0.5;
      a += hi * (x - a);
      b += lo * (x - b);
      return v * (a - b) * clamp(q / edge) * exp(-2.79 * q) * (0.813 + 0.189 * sin(t * 59));
    });
  };
  const impact = (at: number, f: number, v: number, p: number, tail = 0.19) => {
    add(at, tail, p, (t, q) => {
      const a = f * TAU * t;
      const ring = sin(a) + 0.381 * sin(a * 2.719) * exp(-4 * q) + 0.241 * sin(4.176 * a) * exp(-7 * q);
      return v * (ring * exp(-5.44 * q) + (r() - 0.5) * exp(-t * 146));
    });
  };
  const roll = (at: number, p: number, count: number, delay: number, f: number, v: number) => {
    for (let j = 0; j < count; j++) {
      const q = j / count;
      impact(
        at + j * delay * (1 + q * 0.539),
        f * (0.961 + 0.073 * r()),
        v * (0.311 + 0.689 * sin(q * Math.PI)) * (j % 2 ? 0.713 : 1),
        p * (1 - 0.4 * q),
        0.067,
      );
    }
  };
  const bubble = (at: number, p: number, f: number, v: number) => {
    add(at, 0.104, p, (t) => v * sin(TAU * t * f * (1 + 3.62 * t)) * exp(-59 * t) * clamp(t * 1406));
  };
  const pluck = (at: number, key: number, p: number, length: number, v: number) => {
    const f = hz(key);
    add(at, length, p, (t, q) => {
      const a = TAU * f * t + 0.018 * sin(23 * t);
      return (
        v *
        clamp(t * 638) *
        exp(-3.83 * q) *
        (sin(a) + 0.464 * sin(a * 2.011) + 0.263 * sin(3.002 * a) * exp(-7 * q) + 0.368 * sin(a * 1.008))
      );
    });
  };
  switch (kind) {
    case "fetchDog":
      fetchSounds({ add, r, noise, bell });
      break;
    case "poppyMusic":
      poppyMusic({ add, r, noise, bell });
      break;
    case "weddingPeal":
      weddingPeal({ add, r, noise, bell });
      break;
    case "fireflySong":
      fireflySong({ add, r, noise, bell });
      break;
    case "logFire":
      logFire({ add, r, noise, bell });
      break;
    case "seaOtters":
      otterSounds({ add, r, noise, bell });
      break;
    case "foilRush":
      foilRush({ add, r, noise, bell });
      break;
    case "boardPolish":
      boardPolish({ add, r, noise, bell });
      break;
    case "rigging":
      rigging({ add, r, noise, bell });
      break;
    case "wheelRumble":
      wheelRumble({ add, r, noise, bell });
      break;
    case "ratchet":
      ratchet({ add, r, noise, bell });
      break;
    case "coasting":
      coasting({ add, r, noise, bell });
      break;
    case "brakeFins":
      brakeFins({ add, r, noise, bell });
      break;
    case "cycleMotor":
      cycleMotor({ r, add, noise, bell });
      break;
    case "saltRun":
      saltRun({ r, add, noise, bell });
      break;
    case "stationAir":
      stationAir({ r, add, noise, bell });
      break;
    case "transferTable":
      turntableDrive({ r, add, noise, bell });
      break;
    case "canaries":
      canarySong({ add, r, noise, bell });
      break;
    case "elephant":
      trumpet({ add, r, noise, bell });
      break;
    case "pianola":
      playerPiano({ add, r, noise, bell });
      break;
    case "tideBand":
      tideBand({ add, r, noise, bell });
      break;
    case "cherryBop":
      cherryBop({ add, bell, r, noise });
      break;
    case "carhop": {
      noise(0.059, 0.733, (t) => 0.026 + 0.037 * hopStroke(t).force);
      for (let j = 0; j < 24; j++) {
        const t = (2 * j) / 3,
          p = j % 2 ? 0.12 : -0.12;
        const { force } = hopStroke(t);
        impact(t, 220, 0.154 * force, p, 0.062);
        impact(t + 0.034, 417, 0.106 * force, p, 0.036);
        burst(t + 0.138, 0.329, p, 0.337 * force, 0.196, 0.786, 0.293);
        if (j % 3 === 1) roll(t + 0.354, p, 4, 0.029, 770, 0.069);
      }
      break;
    }
    case "softServe": {
      noise(0.034, 0.128, (t) => 0.073 + 0.016 * sin(TAU * 0.5 * t));
      const { duration, start, stop, travel, settle } = serve;
      for (let i = 0; i < 4; i++) {
        const at = i * duration;
        impact(at + start, 206.5, 0.126, 0, 0.127);
        burst(at + start + 0.061, 0.192, -0.183, 0.129);
        add(at + start, stop - start, 0, (t, q) => {
          const valve = 0.017 * sin(109 * t) + 0.423 * sin(TAU * 3.442 * q);
          const f = TAU * (102 + 6 * q) * t + valve;
          return 0.082 * clamp(q * 17) * clamp(12 - 12 * q) * (sin(f) + 0.416 * sin(2 * f) + 0.113 * sin(7 * f));
        });
        for (let j = 0; j < 9; j++)
          bubble(at + start + 0.151 + 0.215 * j, 0.211 * sin(j * 2.413), 261 + r() * 193, 0.077 + 0.057 * r());
        impact(at + stop, 481, 0.113, 0.099, 0.056);
        burst(at + stop, 0.273, 0.103, 0.152);
        roll(at + travel, 0.242, 9, 0.064, 293, 0.117);
        impact(at + settle, 216, 0.165, 0.42, 0.181);
        bell(at + settle + 0.012, [784, 988, 1175, 988][i], 0.082, 6.136, 0.487);
      }
      break;
    }
    case "paperbacks": {
      noise(0.166, 0.025, (t) => 0.074 + 0.017 * sin(TAU * t * 0.5));
      for (let j = 0; j < 22; j++) {
        const f = r();
        const at = ((j + 0.494 * r()) * 16) / 22;
        const side = pan();
        const length = 0.198 + 0.267 * f;
        const power = 0.124 + 0.167 * r();
        for (let i = 0; i < 9; i++) {
          const u = i / 9;
          burst(
            at + u * u * length,
            0.069 + 0.038 * f,
            side * (1 - 0.261 * u),
            power * (0.411 + sin(TAU * u * 0.5)),
            0.218,
            0.922 - 0.31 * u,
            0.13,
          );
        }
        impact(at + length, 217 + r() * 61, 0.084, side, 0.096);
        if (j % 3 === 1) impact(at + length + 0.147, 136, 0.093, side, 0.136);
      }
      for (const t of [3.36, 12.231]) {
        bell(t, 1108, 0.148, 5.26, -0.471);
        roll(t + 0.071, -0.47, 5, 0.032, 279, 0.113);
        burst(t + 0.266, 0.407, -0.47, 0.142, 0.032, 0.317);
        impact(t + 0.631, 246, 0.138, -0.47);
      }
      break;
    }
    case "courier":
    case "pageWaltz":
      postalMusic({ add, noise, r, bell }, kind === "courier");
      break;
    case "angler": {
      noise(0.164, 0.021, (t) => 0.102 + 0.033 * sin(TAU * t * 0.25));
      const keys = [62, 69, 74, 81, 76, 71, 69, 64, 62, 66, 71, 74, 79, 81, 76, 69];
      for (const [i, key] of keys.entries()) {
        const at = i + 0.036 * r();
        const p = sin(i * 1.43) * 0.712;
        const note = hz(key);
        add(at, 1.254, p, (t, q) => {
          const a = TAU * note * t + 0.13 * sin(26 * t) + 9 * exp(-t * 42);
          return 0.133 * sin(a + 0.32 * exp(-t * 8) * sin(2 * a)) * exp(-q * 4) * clamp(65 * t);
        });
        for (let j = 0; j < 7; j++) {
          const time = at + 0.216 + j * 0.093 + r() * 0.056;
          bubble(time, p * (1 - j * 0.28), note * (0.517 + r()), 0.148 + 0.169 * r());
        }
        if (i % 2) bell(at + 0.47, note * 2, 0.111, 4.261, -p);
      }
      break;
    }
    case "airPump": {
      const [up, high, down, low] = hoistTimes;
      noise(0.271, 0.027, (t) => 0.071 + 0.018 * sin(TAU * 2 * t));
      for (const [a, b, dir] of [
        [up, high, 1],
        [down, low, -1],
      ]) {
        const length = b - a;
        impact(a, 244, 0.192, 0.219);
        add(a, length, 0.172, (t, q) => {
          const hum = TAU * (69 + 13 * dir + 5.61 * q * dir) * t + 0.12 * sin(86 * t);
          const swell = clamp(q * 9) * clamp((1 - q) * 14);
          return 0.117 * swell * (sin(hum) + 0.411 * sin(4.05 * hum) + 0.294 * sin(2 * hum));
        });
        burst(a + 0.163, length * 0.893, 0.199, 0.163);
        impact(b, 145, 0.231, 0.137);
        roll(b + 0.069, 0.194, 4, 0.037, 272, 0.134);
        burst(b + 0.016, 0.558, 0.288, 0.261);
      }
      for (const t of [0.289, 4.277, 5.741, 7.828, 9.136, 13.774, 15.413]) {
        roll(t, 0.347, 12, 0.024, 501, 0.164);
        burst(t + 0.373, 0.231, 0.58, 0.142, 0.171, 0.92);
        impact(t + 0.597, 1093, 0.128, -0.314, 0.119);
      }
      break;
    }
    case "hotPlate": {
      noise(0.781, 0.147, (t) => 0.057 + 0.017 * sin(TAU * t * 0.5) + 0.012 * sin(TAU * t * 0.25));
      noise(0.361, 0.031, (t) => 0.042 + 0.014 * cos(TAU * t * 0.125));
      for (let i = 0; i < 429; i++) {
        const t = r() * 16,
          p = pan(),
          v = 0.053 + 0.157 * r() ** 4;
        burst(t, 0.007 + 0.019 * r(), p, v, 0.12, 0.959, 0.067);
        if (i % 11 === 0) bubble(t, p, 767 + 534 * r(), 0.228 * v);
      }
      for (const t of [0.71, 4.156, 6.927, 11.517, 14.312]) {
        const p = pan(),
          f = 478 + r() * 326;
        for (let j = 0; j < 5; j++) {
          const start = t + 0.097 * j + 0.287 * r();
          const v = 0.061 + 0.091 * r();
          impact(start, f, v, p, 0.042);
          impact(start + 0.017, f * 2.132, v * 0.73, p, 0.064);
          burst(start + 0.196, 0.204, p, 0.117, 0.256, 0.841);
        }
        burst(t + 0.921, 0.613, p, 0.221, 0.064, 0.844, 0.081);
      }
      for (const t of [2.912, 9.168]) {
        bell(t, hz(81), 0.19, 6.14, -0.522);
        bell(t + 0.079, hz(88), 0.143, 7.67, -0.567);
        roll(t + 0.308, -0.547, 4, 0.047, 316, 0.161);
      }
      break;
    }
    case "floatSong": {
      noise(0.117, 0.018, (t) => 0.146 + 0.047 * sin((TAU * t) / 8));
      const chord = [61, 68, 73, 75, 77, 80, 82, 85, 87];
      for (let j = 0; j < 16; j++) {
        const at = j + 0.438 * r();
        const side = sin(j * 2.394) * 0.69;
        const key = chord[(j * 7 + Math.floor(r() * 3)) % chord.length];
        const f = hz(key);
        const volume = 0.142 + 0.171 * r();
        const length = 1.636 + 0.881 * r();
        add(at, length, side, (s, q) => {
          const a = s * f * TAU;
          const drift = 0.136 * sin(2.7 * s);
          const g = sin(a) + 0.638 * sin(a * 1.006 + drift) + 0.463 * sin(2.36 * a) * exp(-s * 6.9);
          return volume * clamp(s * 377) * exp(-q * 4.93) * g;
        });
        bell(at + 0.371, f * 0.998, 0.187 * volume, 2.71, -side);
        if (j % 3 === 0) bell(at + 0.217, hz(key + 5), volume * 0.4, 4.653, side * 0.64);
      }
      for (const t of [0.376, 3.647, 8.924, 12.141]) {
        const p = pan();
        add(t, 0.811, p, (s, q) => {
          const a = TAU * (s * 139.61 + 23.64 * s * s + 0.093 * sin(56 * s));
          const bow = 0.42 + 0.313 * sin(s * 61.417) + 0.112 * sin(s * 84.246);
          return (
            0.218 *
            bow *
            sin(Math.PI * q) ** 2 *
            (sin(a) + 0.493 * sin(a * 2.986) + 0.341 * sin(a * 6.731) + 0.628 * (r() - 0.5))
          );
        });
        burst(t + 0.191, 0.496, p, 0.315, 0.036, 0.326, 0.241);
        impact(t + 0.799, 236, 0.181, p, 0.121);
      }
      break;
    }
    case "honeyBell":
    case "orchidChord":
      return honeyBells({ add, noise, bell, r }, kind === "honeyBell");
    case "courtBeat":
      return courtBeat({ add, noise, bell, r });
    case "luckyBao": {
      noise(0.257, 0.044, (t) => 0.064 + 0.012 * sin((TAU * t) / 2));
      noise(0.815, 0.143, (t) => 0.042 + 0.024 * cos((TAU * (t - 2.88)) / 16) + 0.008 * sin(1.5 * TAU * t));
      for (const [t, p] of [
        [0.102, -0.181],
        [10.219, 0.071],
      ]) {
        roll(t, p, 5, 0.03, 341, 0.089);
        burst(t + 0.1, 2.893, p, 0.268, 0.22, 0.84, 0.199);
        burst(t + 0.26, 3.153, p, 0.232, 0.021, 0.242, 0.286);
        for (let j = 0; j < 86; j++) bubble(t + 0.108 + j * 0.027, p, 236 + 661 * r(), 0.061 * r() ** 1.421);
        impact(t + 3.83, 174, 0.152, p, 0.242);
        impact(t + 3.886, 617, 0.073, p, 0.088);
      }
      for (const t of [1.284, 5.336, 6.615, 9.13, 13.521, 14.982]) {
        const p = pan(),
          f = 991 + r() * 688;
        impact(t, f, 0.147, p, 0.31);
        impact(t + 0.035, f * 1.42, 0.057, p, 0.28);
        roll(t + 0.132, p, 3, 0.04, f * 0.483, 0.098);
      }
      for (let j = 0; j < 9; j++) {
        const t = 6.86 + 0.202 * j + 0.035 * sin(j * 1.19);
        impact(t, 223, 0.124, -0.53, 0.109);
        burst(t, 0.177, -0.471, 0.187, 0.041, 0.404);
      }
      break;
    }
    case "teaPour": {
      const { pour, stop, take, set, drink } = teaService;
      const porcelain = (t: number, p: number, v: number) => {
        impact(t, 574, 0.149 * v, p, 0.089);
        bell(t + 0.004, 1753, 0.196 * v, 14.936, p);
        bell(t + 0.015, 2419, 0.087 * v, 18.375, p);
        impact(t + 0.033, 1367, 0.083 * v, p, 0.202);
      };
      const water = (t: number, length: number, p: number, v: number) => {
        let a = 0,
          b = 0;
        add(t, length, p, (u, q) => {
          const x = r() - 0.5;
          a += 0.59 * (x - a);
          b += 0.104 * (x - b);
          return v * (a - b) * Math.min(1, q * 9, (1 - q) * 16) * (0.774 + 0.128 * sin(47 * u) + 0.145 * sin(19 * u));
        });
      };
      impact(0.528, 313, 0.072, -0.481, 0.129);
      roll(0.621, -0.411, 5, 0.058, 521, 0.032);
      water(pour, stop - pour, -0.244, 0.183);
      water(pour + 0.129, stop - pour + 0.018, 0.031, 0.237);
      for (let i = 0; i < 181; i++) {
        const u = i / 181;
        const t = pour + 0.117 + (stop - pour) * u + 0.017 * r();
        const f = 309 + 422 * u ** 2 + r() ** 2 * 881;
        bubble(t, 0.082 * pan(), f, 0.039 + 0.087 * r() ** 2);
        if (i % 14 === 3) bubble(t - 0.096, -0.348, 187 + 129 * r(), 0.078);
      }
      for (const u of [0.117, 0.304, 0.652]) bubble(stop + u, 0.018, 691 + 344 * r(), 0.132 - 0.087 * u);
      impact(5.485, 476, 0.085, -0.413, 0.211);
      burst(take - 0.446, 0.523, 0.411, 0.112, 0.035, 0.477, 0.501);
      porcelain(take, 0.044, 0.582);
      water(drink + 0.211, 0.843, 0.018, 0.172);
      for (let i = 0; i < 23; i++) bubble(drink + 0.259 + i * 0.031, 0, 443 + 128 * r(), 0.041 * r());
      burst(drink + 0.816, 0.476, 0.001, 0.134, 0.024, 0.386, 0.26);
      porcelain(set, 0.053, 0.683);
      burst(set + 0.205, 0.45, 0.513, 0.103, 0.041, 0.391, 0.38);
      break;
    }
    case "solarBell":
    case "vaneBell":
    case "koiBell":
    case "orbitBell":
    case "paperBell":
      chimes({ add, noise, bell, r }, kind);
      break;
    case "iris":
    case "rose":
      return windowWaltz({ add, noise, bell, r }, kind === "iris");
    case "hoist": {
      noise(0.119, 0.019, (t) => 0.076 + 0.012 * sin(3 * TAU * t));
      add(0, 16, 0, (t) => {
        const a = TAU * 87 * t + 0.168 * sin(TAU * t * 2);
        return 0.081 * (sin(a) + 0.317 * sin(a * 2) + 0.086 * sin(a * 6) + 0.195 * sin(a * 3.0625));
      });
      break;
    }
    case "roofSpray": {
      noise(0.224, 0.055, (t) => 0.244 + 0.051 * sin(TAU * t * 0.3125));
      noise(0.663, 0.213, (t) => 0.086 + 0.023 * sin(TAU * t * 0.25));
      for (let i = 0; i < 746; i++) {
        const t = r() * 16,
          p = pan();
        bubble(t, p, 412 + 2344 * r(), 0.021 + 0.057 * r() ** 3);
        if (i % 3 === 0) burst(t, 0.247, p, 0.094, 0.091, 0.418, 0.17);
      }
      break;
    }
    case "lunaCafe": {
      noise(0.229, 0.016, (t) => 0.068 + 0.023 * cos(TAU * t * 0.5625));
      add(0, 16, -0.14, (t) => 0.016 * sin(TAU * t * 99 + 0.221 * sin(TAU * t * 3)) + 0.012 * sin(TAU * t * 297));
      for (let i = 0; i < 9; i++) {
        const t = ((i + 0.671) * 16) / 9;
        const p = 0.321 + 0.016 * cos(i * 4.741);
        impact(t, 239, 0.044, p, 0.092);
        impact(t + 0.038, 412, 0.031, p, 0.076);
      }
      for (const t of [0.681, 4.827, 7.092, 12.096]) {
        const p = pan(),
          pitch = 1120 + 729 * r();
        for (let i = 0; i < 2; i++) {
          impact(t + i * 0.088, pitch * (1 + 0.104 * i), 0.097, p, 0.236);
          impact(t + 0.022 + i * 0.088, pitch * 1.421, 0.051, p, 0.189);
        }
        roll(t + 0.271, p, 4, 0.056, 744, 0.051);
      }
      for (const t of [1.559, 8.553]) {
        const p = pan();
        burst(t, 1.384, p, 0.143, 0.286, 0.881, 0.178);
        for (let i = 0; i < 45; i++) bubble(t + i * 0.026, p, 717 + 745 * r(), 0.039 * r());
        impact(t + 1.36, 317, 0.099, p);
      }
      break;
    }
    case "tapeDeck": {
      noise(0.238, 0.051, (t) => 0.085 + 0.011 * sin((TAU * 9 * t) / 16));
      noise(0.829, 0.312, (t) => 0.038 + 0.016 * cos((TAU * t * 11) / 16));
      for (const [i, turns] of spoolTurns.entries()) {
        const p = i ? 0.357 : -0.357;
        add(0, 16, p, (t) => {
          const a = (TAU * t * turns) / 16;
          return (
            (0.018 * sin(TAU * 60 * t) +
              0.041 * sin(TAU * 120 * t + 0.6 * sin(a)) +
              0.012 * sin(TAU * 360 * t + 0.35 * cos(a))) *
            (0.72 + 0.2 * cos(a))
          );
        });
        for (let j = 0; j < turns; j++) {
          const u = ((j + (i ? 0.44 : 0.17)) * 16) / turns;
          burst(u, 0.136, p, 0.179, 0.147, 0.529, 0.401);
          impact(u + 0.028, i ? 379 : 299, 0.031, p, 0.097);
        }
      }
      for (const t of [2.161, 2.595, 7.464, 9.36, 12.915]) {
        impact(t, 573, 0.088, 0.183, 0.071);
        burst(t + 0.01, 0.048, 0.219, 0.474);
        impact(t + 0.028, 276, 0.067, 0.211, 0.138);
      }
      break;
    }
    case "griddle": {
      noise(0.774, 0.231, (t) => 0.146 + 0.029 * sin(1.571 * t) + 0.018 * sin(7.854 * t));
      noise(0.156, 0.052, (t) => 0.172 + 0.085 * sin(1.571 * t));
      for (let i = 0; i < 343; i++) {
        const t = r() * 16,
          f = 923 + 2614 * r(),
          p = pan();
        const snap = 0.044 + 0.153 * r() ** 3;
        add(t, 0.055, p, (s) => snap * (sin(TAU * s * f * (1 + 3 * s)) + 0.381 * (r() - 0.5)) * exp(-211 * s));
      }
      for (const t of [1.133, 1.572, 6.412, 9.761, 10.139, 14.21]) {
        const p = pan();
        burst(t, 0.244, p, 0.337, 0.121, 0.866, 0.339);
        impact(t + 0.189, 689, 0.118, p, 0.158);
        impact(t + 0.194, 1592, 0.104, p, 0.151);
        burst(t + 0.314, 0.89, -p, 0.156, 0.181, 0.649, 0.191);
      }
      break;
    }
    case "iceBox": {
      for (const t of [1.241, 3.413, 6.95, 11.434, 12.24, 14.197]) {
        const p = pan();
        for (let j = 0; j < 5; j++) {
          const hit = t + 0.387 * r();
          const f = 1360 + r() * 1170;
          bell(hit, f, 0.124, 16 + r() * 11, p);
          impact(hit, f * 0.553, 0.104, p, 0.092);
          burst(hit, 0.084, p, 0.2, 0.149, 0.877, 0.029);
        }
        if (t > 5 && t < 12) {
          burst(t + 0.449, 0.262, p, 0.446, 0.223, 0.718, 0.176);
          for (let j = 0; j < 17; j++)
            bubble(t + 0.494 + j * 0.058 + 0.023 * r(), p, 953 - j * 25 + 176 * r(), 0.042 + 0.069 * r());
        }
      }
      break;
    }
    case "waterHarp": {
      noise(0.159, 0.029, (t) => 0.046 + 0.009 * sin((TAU * t) / 8));
      for (const [i, at] of drips.entries()) {
        const f = hz([81, 76, 79, 83, 86, 81, 78, 74][i % 8]),
          v = 0.177 + r() * 0.169;
        const p = pan() * 0.303;
        bubble(at, p, f * 0.728, v);
        burst(at + 0.004, 0.191, p, 0.291, 0.036, 0.479, 0.059);
        for (const [j, h] of [1, 1.48, 2.235, 2.817, 4.067].entries()) {
          const detune = 1 + 0.004 * r();
          add(at + 0.008 + 0.001 * j, 1.823 / (1 + 0.269 * j), p, (t, q) => {
            const a = TAU * f * h * t;
            return (
              (0.587 * v * (sin(a) + 0.751 * sin(detune * a)) * (1 - exp(-283 * t)) * exp(-5.924 * q)) / (1 + 0.488 * j)
            );
          });
        }
        if (i % 3 !== 2) bubble(at + 0.019, -p, f * 0.497, 0.27 * v);
        bell(at + 0.112, 2.27 * f, 0.136 * v, 4.073, -p);
      }
      break;
    }
    case "reedFrogs": {
      noise(0.057, 0.016, (t) => 0.139 + 0.017 * sin(TAU * t * 0.1875));
      for (let j = 0; j < 15; j++) {
        const at = r() * 15.316,
          p = pan(),
          f = 397 + r() * 307;
        const count = 2 + Math.floor(3 * r());
        for (let m = 0; m < count; m++) {
          add(at + m * 0.157, 0.14, p, (t, q) => {
            const a = TAU * (t * f * (0.853 + t * 1.169) + 0.041 * sin(77 * t));
            const pulse = 0.617 + 0.383 * cos(t * TAU * 38.7);
            return (
              0.123 *
              (sin(a) + 0.541 * sin(2 * a) + 0.871 * sin(3 * a) + 0.339 * sin(5 * a)) *
              pulse *
              sin(Math.PI * q) ** 0.83
            );
          });
        }
      }
      break;
    }
    case "shishi": {
      for (const [i, [time, v]] of claps.entries()) {
        const p = 0.14 * sin((3 * TAU * time) / 16);
        impact(time, 314 + 6 * r(), 0.34 * v, p, 0.224);
        impact(time + 0.007, 487, 0.21 * v, -p, 0.131);
        burst(time, 0.059, p, 0.478 * v, 0.108, 0.841, 0.029);
        burst(time - 0.228, 0.266, -p, 0.117, 0.139, 0.581, 0.414);
        if (i % 3 === 1)
          for (const f of [1448, 1755, 2196]) bell(time + 0.023 + r() * 0.019, f, 0.049 * v, 8.41, p + 0.209);
        if (v > 0.8)
          add(time + 0.009, 0.648, -0.281, (t, q) => {
            const a = TAU * (84 * t + 0.593 * (1 - exp(-53 * t)));
            return v * (0.243 * sin(a) + 0.115 * sin(1.51 * a) + 0.069 * sin(a * 2.143)) * exp(-5.133 * q);
          });
      }
      for (const [i, pitch] of [78, 81, 83, 78, 76, 73, 78, 81].entries()) {
        const offset = i < 4 ? 1.501 : 9.501;
        pluck(offset + (i % 4) * 0.253, pitch, 0.447, 0.81, 0.052);
      }
      break;
    }
    case "tenderLift":
    case "hydraulics": {
      const airport = kind === "tenderLift";
      const rate = 81;
      const power = Float32Array.from({ length: 32 * rate }, (_, i) => {
        if (airport) {
          const a = boomCheck(i / rate),
            b = boomCheck((i + 1) / rate);
          return clamp(
            rate *
              (0.488 * Math.abs(b.length - a.length) +
                3.311 * Math.abs(b.tilt - a.tilt) +
                1.104 * Math.abs(b.pan - a.pan) +
                0.277 * Math.abs(b.test - a.test)),
          );
        }
        const a = ladderPose(i / rate),
          b = ladderPose((i + 1) / rate);
        return clamp(
          rate *
            (0.294 * Math.abs(b.inner - a.inner) + 2.518 * Math.abs(b.tilt - a.tilt) + 2.734 * Math.abs(b.pan - a.pan)),
        );
      });
      const drive = (t: number) => power[Math.floor(((t + 32) % 32) * rate)];
      noise(0.135, 0.026, (t) => 0.093 + 0.148 * drive(t));
      noise(0.562, 0.134, (t) => 0.065 * drive(t));
      for (const d of [-1, 1]) {
        let a = 0;
        add(0, 32, 0.377 * d, (t) => {
          const speed = drive(t);
          a += (TAU * ((airport ? 57 : 79) + speed * (airport ? 41 : 22) + d * 0.626)) / 24000;
          return (
            (0.033 + 0.058 * speed) * (sin(a) + 0.29 * sin(2 * a) + 0.15 * speed * sin(5 * a) + 0.081 * sin(9 * a))
          );
        });
      }
      for (const roll of airport
        ? [2.61, 5.13, 10.903, 14.71, 18.961, 26.88, 30.997]
        : [0.413, 4.383, 12.647, 21.174, 29.927, 31.63]) {
        impact(roll, 227, 0.096, 0.18, 0.383);
        impact(roll + 0.066, 476, 0.056, -0.13, 0.254);
        burst(roll + 0.073, 0.561, 0.116, 0.197, 0.093, 0.499, 0.171);
      }
      break;
    }
    case "firePump": {
      noise(0.761, 0.086, (t) => 0.136 + 0.03 * sin(3.136 * t) + 0.016 * sin(12.971 * t));
      noise(0.13, 0.011, (t) => 0.271 + 0.066 * sin(12.21 * t));
      for (const d of [-1, 1]) {
        add(0, 16, d * 0.387, (t) => {
          const a = t * TAU * (66.75 + d * 0.4375) + 0.37 * sin(t * TAU * 0.875) + 0.61 * sin(t * TAU * 0.25);
          return (
            (0.057 * sin(a) + 0.026 * sin(2 * a) + 0.014 * sin(4 * a) + 0.021 * sin(a * 0.5)) *
            (0.813 + 0.167 * sin(t * TAU * 6.75))
          );
        });
      }
      for (let j = 0; j < 28; j++) burst(16 * r(), 0.144 + 0.526 * r(), pan(), 0.116, 0.158, 0.614, 0.254);
      break;
    }
    case "seaSpray": {
      noise(0.264, 0.032, (t) => 0.295 + 0.047 * sin(t * 4.31));
      noise(0.058, 0.002, (t) => 0.476 + 0.118 * cos(t * 2.71));
      for (let i = 0; i < 132; i++) {
        const t = r() * 16;
        burst(t, 0.211 + r() * 0.436, pan(), 0.331, 0.016, 0.59, 0.163);
        for (let n = 0; n < 5; n++) bubble(t + 0.28 * r(), pan(), 223 + 862 * r(), 0.056);
      }
      break;
    }
    case "paradeHall": {
      const taiko = (time: number, p: number, scale: number) => {
        add(time, 0.991, p, (t, q) => {
          const a = TAU * (76 * t + 0.417 * (1 - exp(-t * 72)));
          const skin =
            0.418 * sin(a) + 0.184 * sin(a * 1.392) * exp(-q * 1.773) + 0.097 * sin(a * 2.146) * exp(-q * 7.466);
          return scale * skin * exp(-q * 5.982);
        });
        burst(time, 0.081, p, 0.416 * scale, 0.011, 0.534, 0.01);
      };
      for (const [i, measure] of [
        [0, 1.17],
        [1, 8.889],
      ]) {
        const p = i === 1 ? 0.217 : -0.25;
        for (const [at, level] of [
          [0, 0.572],
          [1.113, 0.831],
          [1.699, 0.371],
          [2.241, 0.774],
          [3.673, 0.425],
          [3.981, 0.536],
          [4.243, 0.628],
          [4.72, 1],
        ])
          taiko(measure + at, p, level * 0.617);
        for (const j of [0, 1, 2, 3, 4, 5]) {
          const t = measure + 0.577 + 0.566 * j;
          impact(t, 243, 0.147, 0.381, 0.129);
          if (j % 2 === 0) bell(t + 0.033, 1093, 0.038, 5.122, -0.357);
        }
        for (let j = 0; j < 6; j++)
          pluck(measure + 5.114 + j * 0.237, [66, 69, 71, 73, 78, 73][j], -0.641, 0.934, 0.081);
      }
      break;
    }
    case "gardenRail": {
      const { period, turns } = miniatureLine;
      noise(0.048, 0.012, (t) => 0.119 + 0.058 * sin((t * TAU * turns) / period));
      for (let j = 0; j < turns * 2; j++) {
        const t = (period * (j + 0.146)) / (2 * turns),
          level = j % 2 ? 0.718 : 1;
        impact(t, 277 + r() * 16, 0.129 * level, -0.102, 0.091);
        impact(t + 0.064, 611 + r() * 35, 0.083 * level, 0.114, 0.147);
        burst(t + 0.018, 0.137, 0.027, 0.48 * level, 0.041, 0.506, 0.135);
      }
      for (const t of [0.579, 1.321, 2.041, 14.141, 14.817, 15.442]) {
        bell(t, 998, 0.085, 0.933, 0.109);
        bell(t + 0.026, 1664, 0.042, 1.771, -0.135);
      }
      for (const t of [6.283, 18.051]) {
        for (const [n, d] of [
          [0, 0.661],
          [0.828, 0.371],
        ]) {
          for (const f of [647.62, 821.15]) {
            add(t + n, d, 0.017, (t, q) => {
              const a = f * TAU * (t + 0.001576 * exp(-23 * t) + 0.000061 * sin(29 * t));
              return 0.048 * (sin(a) + 0.196 * sin(2.013 * a)) * clamp(q * 8) * clamp(3.12 * (1 - q));
            });
          }
          burst(t + n, d, 0, 0.107, 0.176, 0.536, 0.081);
        }
      }
      break;
    }
    case "locomotive": {
      noise(0.053, 0.007, (t) => 0.247 - 0.068 * cos((t * TAU) / 16));
      for (let j = 0; j < 32; j++) {
        const angle = ((j + 0.5) * TAU) / 4;
        let lo = 0,
          hi = 16;
        for (let i = 0; i < 24; i++) {
          const mid = (lo + hi) * 0.5;
          if (engineAngle(mid) < angle) lo = mid;
          else hi = mid;
        }
        const t = (lo + hi) * 0.5,
          p = j % 2 ? 0.227 : -0.227;
        const level = 0.751 + 0.381 * sin((t * Math.PI) / 16);
        impact(t, 74 + 8 * (j % 2), 0.147 * level, p, 0.259);
        impact(t + 0.031, 246, 0.121 * level, p, 0.109);
        burst(t + 0.017, 0.359, p, 0.674 * level, 0.012, 0.414, 0.149);
        burst(t + 0.087, 0.444, p, 0.216 * level, 0.044, 0.562, 0.209);
      }
      for (const t of [1.791, 2.341, 13.351, 14.076]) {
        bell(t, 534, 0.098, 2.678, 0.46);
        bell(t + 0.026, 1076, 0.045, 4.989, 0.41);
      }
      for (const [at, len] of [
        [4.3, 1.313],
        [5.954, 0.432],
      ]) {
        for (const f of [288.7, 363.6, 434.2]) {
          add(at, len, -0.586, (t, q) => {
            const a = TAU * f * (t + 0.0035 * exp(-16 * t) + 0.000133 * sin(26 * t));
            return (
              0.061 * (sin(a) + 0.293 * sin(1.991 * a) + 0.074 * sin(3.105 * a)) * clamp(q * 7) * clamp(3.43 * (1 - q))
            );
          });
        }
        burst(at, len, 0.061, 0.226, 0.05, 0.261, 0.113);
      }
      break;
    }
    case "roaster": {
      noise(0.107, 0.023, (t) => 0.137 + 0.063 * sin(0.7854 * t));
      add(0, 16, -0.276, (t) => {
        const a = TAU * t * 58 + 0.032 * sin(6 * TAU * t);
        return 0.059 * sin(a) + 0.021 * sin(2 * a) + 0.012 * sin(4 * a);
      });
      for (let j = 0; j < 4; j++) {
        const t = j * 4 + 0.143;
        burst(t, 1.476, 0.458, 0.249, 0.051, 0.471, 0.26);
        for (let i = 0; i < 41; i++) {
          const at = t + 0.81 * r();
          impact(at, 331 + 359 * r(), 0.021 + 0.037 * r(), 0.139 + 0.626 * r(), 0.052);
        }
      }
      for (const t of [0.251, 4.717, 9.635, 14.41]) {
        bell(t, 1538, 0.046, 7.84, -0.44);
        bell(t + 0.064, 2497, 0.023, 8.46, -0.38);
        impact(t, 228, 0.087, -0.56, 0.173);
      }
      for (const t of [2.858, 11.156]) {
        burst(t, 1.926, -0.721, 0.351, 0.051, 0.573, 0.171);
        burst(t + 0.489, 1.449, -0.389, 0.267, 0.091, 0.714, 0.071);
        for (let i = 0; i < 31; i++) bubble(t + 0.532 + r(), -0.61 + 0.176 * r(), 195 + r() * 362, 0.024);
      }
      break;
    }
    case "freight": {
      noise(0.076, 0.014, (t) => 0.167 + 0.041 * sin(0.7854 * t));
      for (let j = 0; j < 4; j++) {
        const p = j % 2 ? 0.61 : -0.537;
        const start = j * 4;
        for (const v of [0.294, 6.022]) {
          add(start + v, 1.712, p, (t, q) => {
            const f = 94 + (v < 1 ? 39 : 18) * sin(q * Math.PI);
            const a = TAU * f * t;
            return (
              (0.092 * sin(a) + 0.045 * sin(2.23 * a) + 0.019 * sin(4 * a) + 0.02 * (r() - 0.5)) * sin(Math.PI * q)
            );
          });
          roll(start + v + 0.014, p, 13, 0.072, 231, 0.064);
        }
        add(start + 1.941, 4.103, p * 0.726, (t, q) => {
          const a = TAU * (58 * t + 0.08 * sin(t * 9));
          return (0.078 * sin(a) + 0.053 * sin(2.08 * a) + 0.064 * (r() - 0.5)) * sin(q * Math.PI);
        });
        const stop = start + 7.713;
        impact(stop, 69, 0.266, p, 0.648);
        impact(stop + 0.046, 164, 0.161, p, 0.537);
        bell(stop + 0.063, 774, 0.061, 4.147, p);
        burst(stop + 0.071, 0.405, p, 0.421);
      }
      break;
    }
    case "welding": {
      noise(0.112, 0.021, (t) => 0.112 + 0.033 * sin(2.356 * t));
      for (const [i, [at, duration]] of shipLift.welds.entries()) {
        const p = i % 2 ? 0.163 : -0.195;
        impact(at - 0.121, 184, 0.103, p, 0.172);
        add(at, duration, p, (t, q) => {
          const a = TAU * 104 * t + 0.157 * sin(27 * t);
          const bed = 0.053 * sin(a) + 0.028 * sin(a * 2.189) + 0.023 * sin(a * 3.102);
          const crackle = (r() - 0.5) * (0.304 + 0.077 * sin(t * 77) + 0.094 * sin(t * 40));
          return (bed + crackle) * clamp(t * 27) * clamp((1 - q) * 29);
        });
        for (let j = 0; j < duration * 29; j++) {
          const a = at + r() * duration;
          burst(a, 0.018 + 0.04 * r(), p + 0.18 * r(), 0.193 + 0.411 * r(), 0.05, 0.878, 0.024);
        }
        impact(at + duration + 0.17, 311, 0.081, p, 0.347);
      }
      for (const t of [3.642, 3.997, 10.821, 14.411]) {
        impact(t, 116, 0.132, -0.583, 0.366);
        bell(t + 0.021, 903, 0.05, 4.991, -0.547);
      }
      break;
    }
    case "glassblower": {
      noise(0.137, 0.012, (t) => {
        const hush = clamp((t - 3.641) * 1.4) * clamp((10.261 - t) * 1.08);
        return (0.267 + 0.046 * sin(1.178 * t) + 0.033 * sin(4.71 * t)) * (1 - 0.349 * hush);
      });
      for (const at of [1.051, 2.774, 3.189, 12.913, 14.97]) {
        impact(at, 134, 0.108, -0.26, 0.247);
        burst(at, 0.137, 0.241, 0.321, 0.087, 0.671, 0.073);
        if (at === 1.051 || at === 14.97) {
          impact(at + 0.059, 1193, 0.091, 0.303, 0.415);
          roll(at + 0.208, -0.537, 6, 0.055, 441, 0.079);
        }
      }
      for (const [i, at] of glassBreaths.entries()) {
        const p = 0.347 - 0.061 * i;
        burst(at, 1.207, p, 0.626, 0.021, 0.329, 0.341);
        burst(at + 0.327, 0.613, p - 0.217, 0.184, 0.053, 0.587, 0.239);
        add(at, 1.084, p, (t, q) => {
          const f = 192 - 28 * i;
          const a = TAU * f * t * (1 - 0.226 * q);
          return (0.059 * sin(a) + 0.027 * sin(2.009 * a) + 0.012 * sin(3.014 * a)) * sin(Math.PI * q) ** 1.498;
        });
      }
      for (const i of [0, 1, 2]) bell(10.546 + i * 0.314, hz([76, 81, 86][i]), 0.064, 1.7, 0.5 - 0.353 * i);
      break;
    }
    case "moonJellies": {
      noise(0.062, 0.004, (t) => 0.147 - 0.048 * cos((TAU * t) / 4));
      const scale = [62, 66, 69, 74, 76, 78, 69, 78, 81, 86, 81, 78];
      for (let j = 0; j < 2; j++) {
        const offset = j * 8 + 0.683;
        for (let i = 0; i < jellyWalk.count; i++) {
          const time = offset + i * jellyWalk.clock;
          const pitch = j === 0 ? scale[i] : scale[scale.length - 1 - i] + 5;
          const p = (i % 2 ? -0.53 : 0.53) * (j ? 1 : -1);
          bell(time, hz(pitch), 0.093, pitch > 78 ? 3.271 : 2.198, p);
          bell(time + 0.187, hz(pitch - 12), 0.034, 2.618, -p);
          bubble(time + 0.112, p * 0.631, 394 + 48 * r(), 0.029);
          if (i % 3 === 0) {
            const root = hz([38, 42, 45, 40, 43, 47, 50, 45][j * 4 + i / 3]);
            add(time - 0.291, 3.714, p * 0.641, (t, q) => {
              const a = TAU * root * t;
              return (0.061 * sin(a) + 0.034 * sin(a * 1.502) + 0.019 * sin(a * 2.011)) * sin(q * Math.PI) ** 1.741;
            });
          }
        }
      }
      break;
    }
    case "kingfisher": {
      const { period, top, bottom } = kingfisher;
      for (let j = 0; j < 5; j++) {
        const start = j * period;
        for (const d of [-1, 1]) {
          const p = d * 0.657;
          for (const time of [top, bottom]) {
            const u = time === top;
            const tick = start + time + d * 0.006;
            impact(tick, u ? 266 : 149, 0.203, p, 0.229);
            impact(tick + 0.035, u ? 657 : 397, 0.097, p, 0.144);
            roll(tick + 0.087, p, 5, 0.041, u ? 386 : 183, 0.047);
            burst(tick, 0.143, p, 0.357, 0.211, 0.721, 0.093);
            burst(tick + 0.462, 0.954, p, u ? 0.266 : 0.143, 0.027, 0.217, 0.405);
            for (let i = 0; i < 4; i++) burst(tick + 0.766 + i * 0.031, 0.261, p, 0.061, 0.124, 0.782, 0.126);
          }
        }
        const key = [74, 69, 71, 66, 62][j];
        pluck(start + top + 0.061, key, -0.408, 1.231, 0.064);
        pluck(start + top + 0.298, key + 7, 0.408, 1.37, 0.047);
        add(start, period, 0, (t, q) => {
          const a = TAU * period * t * 25;
          return (0.021 * sin(a) + 0.009 * cos(3 * a) + 0.006 * sin(a * 4)) * (0.359 + 0.641 * cos(TAU * q) ** 2);
        });
      }
      break;
    }
    case "batting": {
      noise(0.062, 0.009, (t) => 0.043 + 0.012 * sin(t * 1.178));
      for (const [i, d] of practiceDrives.entries()) {
        const p = 0.318 - i * 0.037;
        const feed = d.hit - d.duration;
        const at = d.hit + d.flight;
        const spin = 81 + 8 * i;
        add(feed - 0.713, 1.318, -0.443, (t, q) => {
          const v = TAU * t * (spin + t * 12.13);
          return (0.021 * sin(v) + 0.011 * sin(v * 2.037) + 0.005 * sin(v * 7.013)) * sin(Math.PI * q) ** 0.7;
        });
        impact(feed - 0.248, 492, 0.048, -0.323, 0.063);
        burst(feed - 0.049, 0.343, -0.517, 0.317, 0.166, 0.828, 0.141);
        impact(feed, 177, 0.119, -0.398, 0.119);
        burst(d.hit - 0.114, 0.204, p, 0.292, 0.037, 0.348, 0.557);
        for (const delay of [0, 0.037, 0.094, 0.226, 0.398]) {
          const t = d.hit + delay;
          const gain = Math.exp(-8.14 * delay);
          const pan = delay ? p * Math.cos(delay * 47) : p;
          impact(t, 547 + 7 * i, gain * 0.391, pan, 0.159);
          impact(t, 174 + 8 * i, gain * 0.316, pan, 0.174);
          burst(t, 0.09, pan, 0.886 * gain, 0.051, 0.901, 0.008);
        }
        impact(at, 144 - 6 * i, 0.211, -0.273, 0.23);
        burst(at, 0.314, -0.371, 0.517, 0.09, 0.641, 0.014);
        roll(at + 0.012, -0.437, 5, 0.047, 1183, 0.084);
        for (const [offset, level] of [
          [d.drop, 0.117],
          [d.drop + d.skip, 0.074],
          [d.settle, 0.033],
        ]) {
          impact(at + offset, 228 + 13 * i, level, -0.16, 0.088);
          burst(at + offset, 0.041, -0.244, 0.887 * level, 0.068, 0.694, 0.028);
        }
        roll(at + d.drain, -0.151, 4, 0.073, 449, 0.072);
      }
      break;
    }
    case "coastRadio": {
      noise(0.054, 0.004, (t) => 0.292 + 0.087 * cos(0.982 * t));
      noise(0.366, 0.023, (t) => 0.041 + 0.012 * sin(1.767 * t));
      const period = signalHouse.sweep;
      for (let j = 0; j < 5; j++) {
        const sweep = j * period;
        add(sweep, period, j % 2 ? 0.366 : -0.284, (t, q) => {
          const phi = TAU * (t * 74 + sin(TAU * q) * 0.179);
          const gears = 0.027 * sin(phi) + 0.011 * sin(3.017 * phi) + 0.008 * cos(8.018 * phi);
          return gears * (0.68 - 0.32 * cos(4 * TAU * q));
        });
        for (const i of [
          [2, 6],
          [9, 10],
          [1, 5, 8],
          [0, 3],
          [7, 9],
        ][j]) {
          const q = radarEchoes[i];
          const when = sweep + q.delay;
          for (const echo of [0, 0.173, 0.359]) {
            const f = q.amber ? 537 : 808;
            add(when + echo, 0.524, q.x * 0.59, (t, u) => {
              const phi = f * TAU * t + 0.283 * sin(t * 16);
              const gain = 0.078 * clamp(t * 241) * exp(-5.846 * u - 6.833 * echo);
              return gain * (sin(phi) + 0.421 * sin(2.019 * phi) + 0.233 * sin(0.501 * phi));
            });
          }
        }
        burst(sweep + 0.864, 0.377, 0.427, 0.111, 0.065, 0.715, 0.158);
      }
      for (const [at, hz, p, amp, length] of [
        [5.743, 112, -0.574, 0.112, 2.594],
        [9.991, 112, -0.384, 0.094, 1.802],
        [23.613, 87, 0.45, 0.102, 3.787],
      ]) {
        for (const delay of [0, 0.266, 0.627, 1.172]) {
          add(at + delay, length, p * (delay ? -0.472 : 1), (t, q) => {
            const a = TAU * hz * t + 2.951 * exp(-8 * t) - 0.614 * t * t + 0.18 * sin(t * 18);
            const buzz =
              0.627 * sin(a * 1.004) + 0.492 * sin(a * 1.491) + 0.302 * sin(a * 1.989) + 0.158 * sin(a * 3.036);
            return buzz * amp * exp(-delay * 2.567) * sin(Math.PI * q) ** 0.465;
          });
        }
      }
      break;
    }
    case "hydrophone": {
      noise(0.071, 0.006, (t) => 0.178 + 0.047 * sin(0.393 * t) + 0.069 * cos(0.782 * t));
      for (const [start, length, pitch, target, bend, p, level] of [
        [0.721, 4.183, 88, 62, 47, -0.291, 0.144],
        [3.21, 1.192, 271, 337, 12, -0.44, 0.051],
        [4.296, 2.934, 176, 106, 139, 0.514, 0.077],
        [9.084, 1.877, 325, 94, -64, -0.17, 0.074],
        [11.231, 3.46, 93, 56, 3, 0.41, 0.139],
        [15.215, 2.673, 69, 104, 81, 0.241, 0.082],
        [17.458, 4.285, 184, 73, -31, -0.752, 0.132],
        [20.558, 1.886, 136, 216, 24, -0.162, 0.044],
        [23.254, 2.912, 227, 82, 57, 0.184, 0.102],
        [25.079, 1.28, 327, 286, 96, 0.516, 0.036],
        [27.451, 5.19, 66, 84, -21, 0.407, 0.142],
      ]) {
        for (const delay of [0, 0.116, 0.37, 0.879]) {
          let phase = 0;
          add(start + delay, length, delay ? -p * 0.631 : p, (t, q) => {
            const shape = sin(Math.PI * q);
            const hz = pitch + (target - pitch) * q + bend * shape;
            phase += (TAU * hz * (1 + 0.016 * sin(22 * t + sin(t * 4.1)) + 0.003 * sin(69 * t))) / 24000;
            const bloom = 0.46 + 0.514 * shape;
            const cry = sin(phase) + 0.52 * shape * sin(phase * 2.003) + 0.271 * bloom * sin(phase * 3.011);
            const harm = sin(phase * 5.016 + cos(t * 6.11)) * 0.146 * shape ** 2;
            return level * (cry + harm) * bloom * shape ** 0.834 * (delay ? 0.352 * exp(-1.714 * delay) : 1);
          });
        }
      }
      for (let j = 0; j < 3; j++) {
        const at = [6.92, 14.61, 22.903][j];
        for (let i = 0; i < 12; i++) {
          const h = i / 12;
          const when = at + h * (0.804 - 0.337 * h);
          burst(when, 0.085, j % 2 ? 0.59 : -0.49, 0.058 + 0.053 * h, 0.08, 0.39, 0.087);
          bubble(when, j % 2 ? 0.572 : -0.44, 272 + 416 * h, 0.036);
        }
      }
      break;
    }
    case "penguins": {
      const pitch = 0.966 + 0.082 * r();
      noise(0.162, 0.036, (t) => 0.043 + 0.014 * sin(t * 3.534));
      for (const [at, len, f] of rookery.calls) {
        const p = pan() * 0.368;
        let a = 0,
          b = 0,
          air = 0;
        add(at, len, p, (t, u) => {
          const frequency =
            f *
            pitch *
            (0.762 + 0.406 * sin(2.748 * u + 0.26) - 0.263 * u * u + 0.025 * sin(44 * t) + 0.024 * sin(76 * t));
          a += (TAU * frequency) / 24000;
          b += (TAU * (frequency * 1.034 + 4 * sin(33 * t))) / 24000;
          air += 0.323 * (r() - 0.5 - air);
          const push = Math.min(1, 17 * u, 9 * (1 - u)) * (0.738 + 0.085 * cos(137 * t) + 0.047 * sin(242 * t));
          return (
            0.183 *
            push *
            (sin(a) +
              0.437 * sin(b) +
              0.522 * sin(a * 2 + 0.74 * sin(b)) +
              0.331 * sin(a * 3) +
              0.177 * sin(b * 4) +
              0.673 * air)
          );
        });
        burst(at + 0.011, len, p, 0.191, 0.02, 0.47, 0.031);
        burst(at + len - 0.066, 0.227, p, 0.22, 0.009, 0.416, 0.039);
      }
      for (const at of [rookery.enter, rookery.leave]) {
        const gain = at === rookery.enter ? 1 : 0.693;
        burst(at, 0.738, 0.072, 0.883 * gain, 0.038, 0.787, 0.079);
        burst(at, 0.463, -0.256, 1.092 * gain, 0.021, 0.251, 0.035);
        for (let j = 0; j < 47; j++) {
          const t = at + r() ** 2 * 0.692;
          bubble(t, pan() * 0.568, 228 + r() * 1382, 0.134 * gain * (1.291 - t + at));
        }
      }
      break;
    }
    case "organ": {
      for (const [at, id, length, level] of windNotes) {
        const column = id % 9,
          bank = Math.floor(id / 9);
        const f = hz(windRanks[bank][column]);
        const stereo = (bank % 2 ? 1 : -1) * (0.211 + 0.064 * column);
        const mist = bank < 2 ? 0.048 : 0.077;
        const flutter = r() * TAU,
          gain = 1 + r() * 0.133;
        let low = 0,
          breath = 0;
        add(at, length, stereo, (t, q) => {
          const air = r() - 0.5;
          breath += 0.272 * (air - breath);
          low += 0.04 * (breath - low);
          const bend = 0.016 * sin(9.37 * t + flutter) + 0.023 * sin(1.79 * t + flutter);
          const h = TAU * f * t - 0.317 * (1 - exp(-11.39 * t)) + bend;
          const pipe =
            sin(h) + 0.222 * sin(h * 2 + 0.329) + 0.074 * sin(3 * h) + 0.077 * sin(3.998 * h + 0.131) * exp(-3.3 * q);
          const gust =
            (0.803 + 0.094 * sin(4.27 * t + flutter) + 0.097 * sin(2.78 * t + at)) * sin(Math.PI * q) ** 0.81;
          const attack = exp(-6 * t) * clamp(t * 14);
          return (
            level * gain * (gust * (pipe + mist * breath) + attack * (0.122 * sin(2.01 * h) + 0.587 * (breath - low)))
          );
        });
        for (const side of [-1, 1]) {
          const offset = side < 0 ? 0.132 : 0.214;
          add(at + offset, length * 1.139, -stereo * 0.67 + side * 0.291, (t, q) => {
            const echo = TAU * f * t * (1 + side * 0.00116);
            return 0.126 * level * (sin(echo) + 0.206 * sin(2 * echo)) * sin(q * Math.PI) ** 1.541;
          });
        }
      }
      break;
    }
    case "cycle": {
      for (const [at, p] of [
        [0.28, 0.531],
        [4.117, -0.612],
        [11.51, 0.46],
      ]) {
        const speed = 0.023 + 0.015 * r();
        roll(at, p, 72, speed, 1389, 0.253);
        burst(at, speed * 117, p, 0.421, 0.036, 0.224, 0.121);
        impact(at + 3.732, 351, 0.25, p);
      }
      for (const t of [3.45, 3.566, 9.709]) bell(t, 1451, 0.186, 4.734, -0.27);
      break;
    }
    case "sound": {
      noise(0.649, 0.251, (t) => 0.104 + 0.029 * sin(t * 2.212));
      for (const [at, p] of [
        [0.166, -0.49],
        [8.211, 0.331],
      ]) {
        impact(at, 277, 0.296, p);
        impact(at + 0.084, 625, 0.172, p);
        burst(at + 0.2, 3, p, 0.189, 0.142, 0.456, 0.11);
        for (let j = 0; j < 5; j++) {
          const base = (at < 1 ? [48, 55, 62, 64, 59] : [45, 52, 55, 60, 64])[j];
          const a = at + 0.612 + 0.75 * j;
          const f = hz(base);
          add(a, 2.656, p * 0.733, (t, q) => {
            const phase = f * TAU * t + 0.026 * sin(TAU * 3.79 * t) + 0.221 * sin(0.611 * t);
            return (
              0.071 * clamp(t * 22) * exp(-2.81 * q) * (sin(phase + 0.67 * sin(phase * 2.002)) + sin(phase * 1.005))
            );
          });
        }
        roll(at + 5.612, p, 17, 0.04, 652, 0.086);
        impact(at + 6.707, 343, 0.231, p);
      }
      break;
    }
    case "paper": {
      for (let j = 0; j < 16; j++) {
        const p = pan(),
          t = j + r() * 0.317;
        const lean = j % 3 === 1;
        burst(t, 0.41 + 0.34 * r(), p, 0.891, 0.058, 0.429, 0.479);
        for (let i = 0; i < (lean ? 7 : 3); i++) {
          burst(t + 0.196 + i * 0.035, 0.031, p, 0.44, 0.173, 0.812, 0.161);
        }
        if (j % 4 === 1) impact(t + 0.71, 124 + r() * 68, 0.069, p, 0.29);
      }
      break;
    }
    case "frame": {
      for (let j = 0; j < 6; j++) {
        const p = pan(),
          t = j * 2.667 + r() * 0.672;
        for (let i = 0; i < 4; i++) burst(t + 0.211 * i, 0.294, p, 0.718, 0.094, 0.537, 0.466);
        impact(t + 0.931, 271, 0.163, p);
        if (j % 2 === 0) {
          impact(t + 1.726, 583, 0.193, p, 0.247);
          bell(t + 1.764, 838, 0.082, 4.241, p);
        }
      }
      break;
    }
    case "flora": {
      for (let i = 0; i < 4; i++) {
        const at = i * 4 + r() * 0.355,
          p = pan();
        burst(at + 0.143, 2.356, p, 0.321, 0.061, 0.629, 0.55);
        burst(at + 0.641, 1.793, p, 0.34, 0.014, 0.219, 0.39);
        for (let j = 0; j < 42; j++)
          bubble(at + 0.113 + 2.145 * r(), p * 0.85 + 0.144 * pan(), 416 + 704 * r(), 0.053 + 0.079 * r());
        for (const d of [2.825, 2.976]) impact(at + d, 827, 0.13, p, 0.088);
      }
      break;
    }
    case "coffee": {
      for (const [at, p] of [
        [0.145, -0.336],
        [7.877, 0.481],
      ]) {
        burst(at + 0.257, 2.613, p, 0.722, 0.097, 0.824, 0.259);
        burst(at + 0.396, 2.881, p, 0.486, 0.034, 0.33, 0.457);
        for (let j = 0; j < 38; j++) bubble(at + 1.442 * r(), p, 349 + 347 * r(), 0.057);
        for (const d of [3.372, 3.498, 4.374, 5.71]) {
          impact(at + d, 517, 0.177, p);
          bell(at + d, 1624 + r() * 66, 0.126, 11.18, p);
        }
        burst(at + 4.117, 0.895, p, 0.79, 0.012, 0.128, 0.193);
        roll(at + 5.377, p, 8, 0.03, 1717, 0.066);
      }
      break;
    }
    case "motor": {
      noise(0.124, 0.018, (t) => 0.089 + 0.041 * sin(0.797 * t));
      for (let j = 0; j < 5; j++) {
        const t = 3.12 * j + 0.167,
          p = j % 2 ? 0.572 : -0.534;
        roll(t, p, 16, 0.024, 526, 0.118);
        burst(t, 0.722, p, 0.274, 0.013, 0.287, 0.351);
        impact(t + 0.81, 155, 0.114, p, 0.337);
        impact(t + 1.113, 649, 0.154, p, 0.377);
        if (j % 2)
          add(t + 1.517, 1.14, p, (t, q) => {
            const a = TAU * 128 * t * (1 + 0.728 * t - 0.489 * t * t);
            return (
              0.093 *
              clamp(t * 23) *
              (1 - q) ** 0.73 *
              (sin(a) + 0.491 * sin(2 * a) + 0.157 * sin(7 * a) + (r() - 0.5) * 0.241)
            );
          });
      }
      break;
    }
    case "kite": {
      noise(0.34, 0.032, (t) => 0.168 + 0.083 * sin(t * 2.16) * sin(t * 0.64));
      for (let i = 0; i < 7; i++) {
        const t = i * 2.143 + r() * 0.506,
          p = pan();
        burst(t, 1.112, p, 0.64, 0.058, 0.363, 0.389);
        const n = 22 + Math.round(28 * r());
        roll(t + 0.426, p, n, 0.017, 421, 0.092);
        roll(t + 0.491, p, n, 0.017, 1126, 0.04);
        impact(t + 1.76, 228, 0.087, p);
      }
      break;
    }

    case "band": {
      for (let i = 0; i < 8; i++) {
        const t = i * 2;
        const key = [50, 47, 43, 45, 50, 47, 43, 45][i];
        for (const d of [0, 0.764]) impact(t + d, 83, 0.127, 0.167, 0.324);
        for (const d of [0.512, 1.516]) {
          burst(t + d, 0.206, -0.446, 0.451, 0.053, 0.661, 0.032);
          impact(t + d, 204, 0.078, -0.392);
        }
        pluck(t + 0.035, key - 12, 0.19, 1.14, 0.181);
        pluck(t + 1.298, key, 0.27, 0.718, 0.089);
        for (let j = 0; j < 3; j++)
          pluck(t + 0.253 + j * 0.022, key + [12, i % 4 === 1 ? 15 : 16, 19][j], -0.38, 0.631, 0.071);
        for (const j of [1, 3, 4, 6, 7]) burst(t + j * 0.25, 0.11, 0.52, 0.324, 0.409, 0.952, 0.041);
      }
      break;
    }
    case "arcade": {
      noise(0.067, 0.021, () => 0.129);
      for (let i = 0; i < 14; i++) {
        const t = i * 1.112,
          p = pan(),
          root = [57, 62, 64, 57, 52, 50, 52][i % 7];
        const chord = i % 2 ? [0, 3, 7, 12] : [7, 5, 3, 0];
        for (const [j, offset] of chord.entries()) {
          const f = hz(root + offset);
          add(t + 0.129 * j, 0.143, p, (t, q) => {
            const a = TAU * f * t;
            return (
              0.053 *
              (sin(a) + sin(a * 3) / 3 + sin(a * 5) / 5 + sin(a * 7) / 7) *
              clamp(t * 266) *
              clamp(2.65 * (1 - q))
            );
          });
        }
        for (let j = 0; j < 6; j++) {
          const at = t + r() * 0.936;
          impact(at, 624 + 273 * r(), 0.146, -p, 0.063);
          impact(at + 0.041, 314, 0.094, -p, 0.121);
        }
      }
      break;
    }
    case "boat": {
      noise(0.11, 0.019, (t) => 0.131 + 0.061 * sin(1.673 * t));
      for (let i = 0; i < 8; i++) {
        const t = i * 2 + r() * 0.21,
          p = pan();
        for (let j = 0; j < 3; j++) {
          burst(t + j * 0.38, 0.346, p, 0.447, 0.016, 0.129, 0.377);
          impact(t + j * 0.38 + 0.244, 153, 0.068, p);
        }
        if (i % 3) bell(t + 1.512, 652 + i * 21, 0.044, 6.49, p);
      }
      break;
    }
    case "glass": {
      for (let i = 0; i < 11; i++) {
        const t = 1.442 * i + r() * 0.517,
          p = pan();
        const notes = [74, 76, 81, 83, 86, 88, 90];
        const n = Math.floor(5 * r());
        for (const j of [0, 1, 2]) {
          const f = hz(notes[n + j]);
          const at = t + j * (0.117 + 0.126 * r());
          bell(at, f, 0.17 - 0.044 * j, 1.957 + 0.262 * j, p);
          bell(at + 0.104, f * 1.006, 0.052, 1.738, -p);
        }
      }
      break;
    }
    case "lounge": {
      noise(0.114, 0.017, (t) => 0.122 + 0.049 * cos(t * 0.752));
      for (let j = 0; j < 6; j++) {
        const at = 0.152 + j * 2.687,
          p = pan();
        roll(at, p, 12, 0.042, 361, 0.092);
        burst(at, 0.764, p, 0.264, 0.016, 0.171, 0.442);
        impact(at + 0.726, 178, 0.144, p);
        if (j % 3 === 1) {
          bell(at + 1.168, hz(66), 0.131, 3.728, -0.327);
          bell(at + 1.517, hz(62), 0.126, 2.263, -0.357);
        }
      }
      break;
    }
    case "moorings": {
      noise(0.116, 0.009, (t) => 0.227 + 0.126 * cos(t * 1.21 + 0.71 * cos(t * 2.462)));
      for (let j = 0; j < 18; j++) {
        const at = j * 0.859 + r() * 0.311,
          p = pan();
        burst(at, 0.611, p, 0.544, 0.028, 0.179, 0.478);
        for (let i = 0; i < 21; i++) {
          bubble(at + 0.614 * r(), p, 166 + 411 * r(), 0.043 + 0.059 * r());
        }
        if (j % 4 === 2) {
          impact(at, 88, 0.105, p, 0.413);
          add(
            at + 0.061,
            0.627,
            p,
            (t, q) => 0.071 * sin(TAU * 141 * t * (1.072 - 0.231 * t) + 0.29 * sin(t * 37)) * sin(Math.PI * q) ** 2,
          );
          bell(at + 0.451, 1362, 0.053, 5.542, p);
        }
      }
      break;
    }
    case "airship": {
      for (let j = 0; j < 4; j++) {
        const p = (j % 2 ? 1 : -1) * (j < 2 ? 0.414 : 0.691);
        let wind = 0,
          wash = 0;
        add(0, 16, p, (t) => {
          const a = rotorAngle(t, j);
          const x = r() - 0.5;
          wind += 0.16 * (x - wind);
          wash += 0.036 * (x - wash);
          const rush = 0.529 + 0.461 * cos(a * 4);
          const tooth = TAU * t * 122 + sin(a * 4) * 0.364 + j * 1.812;
          return (wind - wash) * (0.096 + 0.193 * rush) + 0.017 * sin(tooth) + 0.006 * sin(tooth * 2.125);
        });
      }
      for (let j = 0; j < 32; j++) {
        const high = j % 2 === 0,
          v = high ? 0.083 : 0.068,
          t = j * 0.5 + 0.143;
        const f = high ? 1037 : 874,
          p = high ? 0.288 : -0.217;
        impact(t, f, v, p, 0.081);
        impact(t + 0.018, f * 0.462, v * 0.639, p, 0.173);
        impact(t + 0.134, f, 0.011, -p, 0.349);
      }
      for (const [begin, side] of [
        [0.559, 1],
        [6.212, -1],
        [11.882, 1],
      ]) {
        const n = 24 + Math.floor(r() * 9),
          stride = 0.126 + 0.046 * r();
        for (let j = 0; j < n; j++) {
          const u = j / n,
            t = begin + j * stride;
          const v = sin(Math.PI * u),
            p = (u - 0.5) * 1.689 * side;
          const f = 137 + 27 * r() - 19 * u;
          burst(t, 0.133, p, v * 0.144, 0.014, 0.236, 0.24);
          impact(t, f, 0.072 * v, p, 0.063);
          impact(t + 0.062, f * 1.459, 0.038 * v, p, 0.064);
          if (j % 3 === 0) {
            burst(t - 0.026, 0.221, p, 0.219 * v, 0.029, 0.187, 0.12);
            impact(t + 0.016, 88 + 27 * r(), 0.09 * v, p, 0.162);
          }
        }
      }
      break;
    }
    case "peacock": {
      const power = (t: number) => flourish(t).glow;
      noise(0.729, 0.083, (t) => 0.132 + 0.144 * power(t) + 0.023 * cos(t * TAU * 0.375));
      noise(0.962, 0.652, (t) => 0.116 + 0.098 * power(t));
      for (let j = 0; j < 413; j++) {
        const at = r() * 32,
          p = pan();
        const v = 0.214 + 0.209 * power(at);
        burst(at, 0.137 + 0.132 * r(), p, v, 0.111, 0.641, 0.34);
        bubble(at + 0.032, p, 423 + 977 * r(), v * 0.303);
      }
      for (const d of [-1, 1])
        for (let j = 0; j < 3; j++) {
          const at = (d > 0 ? 3.782 : 22.724) + 0.354 * j;
          for (let i = 0; i < 23; i++) {
            const phase = i / 22;
            const u = phase * 0.328 + 0.672 * (Math.asin(2 * phase - 1) / Math.PI + 0.5);
            const t = at + u * 4.076;
            const side = d * (j - 1) * 0.51;
            impact(t, 278 + 23 * j, 0.044, side, 0.134);
            if (i % 5 === 0)
              bell(t + 0.017, hz((d > 0 ? 64 : 76) + d * [0, 3, 5, 9, 12][i / 5] + j * 7), 0.037, 3.496, side);
          }
        }
      break;
    }
    case "saxGarden": {
      const score = { add, noise, bell, r };
      const solo = horn(score);
      for (const n of fountainSong) solo(n.at, n.key, n.length, n.power);
      const bass = [
        41, 48, 45, 43, 41, 40, 38, 41, 43, 50, 48, 46, 45, 48, 50, 45, 43, 46, 50, 51, 52, 48, 46, 45, 43, 46, 48, 49,
        50, 48, 41, 40,
      ];
      for (let i = 0; i < bass.length; i++) {
        upright(score, i * 0.5, bass[i], i % 4 ? 0.246 : 0.318);
        if (i % 2 === 1) burst(i * 0.5, 0.169, -0.419, 0.079, 0.188, 0.637, 0.27);
      }
      break;
    }
    case "parkWater": {
      const wave = (t: number) => 0.739 + 0.201 * sin(TAU * t * 0.5) + 0.206 * cos(TAU * t * 0.0625);
      noise(0.528, 0.132, (t) => 0.212 * wave(t));
      noise(0.847, 0.611, (t) => 0.129 * wave(t));
      for (let j = 0; j < 267; j++) {
        const at = r() * 16,
          p = pan();
        const m = 0.246 * wave(at);
        burst(at, 0.147 + 0.129 * r(), p, m, 0.142, 0.67, 0.347);
        if (j % 2) bubble(at + 0.032, p, 316 + r() * 976, m * 0.21);
      }
      break;
    }
    case "arcadeWater": {
      noise(0.657, 0.066, (t) => 0.339 + 0.048 * sin(t * 1.843) + 0.037 * cos(t * 2.349));
      noise(0.936, 0.503, (t) => 0.153 + 0.046 * sin(t * 3.467));
      for (let i = 0; i < 232; i++) {
        const t = r() * 16,
          p = pan();
        burst(t, 0.111 + r() * 0.143, p, 0.334, 0.095, 0.675, 0.143);
        bubble(t + 0.041, p, 361 + 1238 * r(), 0.052 + 0.088 * r());
      }
      break;
    }
    case "stoneware": {
      for (const [t, n, p] of [
        [0.446, 752, -0.413],
        [2.417, 1023, 0.324],
        [6.14, 815, 0.126],
        [10.21, 592, -0.516],
        [14.026, 892, 0.253],
      ]) {
        burst(t, 0.728, p, 0.234, 0.036, 0.314, 0.44);
        impact(t + 0.284, 173, 0.128, p);
        for (let j = 0; j < 3; j++) {
          const v = 0.117 * (j === 0 ? 1 : j === 1 ? 0.581 : 0.424);
          const at = t + 0.317 + j * (0.086 + 0.069 * r());
          const f = n * (0.937 + 0.113 * r());
          add(at, 0.718, p, (u, q) => {
            const a = TAU * f * u;
            return (
              v *
              clamp(u * 1354) *
              exp(-5.81 * q) *
              (sin(a) +
                0.692 * sin(a * 1.039) +
                0.341 * sin(a * 2.593) * exp(-8.77 * q) +
                0.176 * sin(a * 3.462) * exp(-13 * q))
            );
          });
        }
      }
      break;
    }
    case "pizzeria": {
      for (const { at, flight } of pizzaRhythm.tosses) {
        const start = at + pizzaRhythm.lift,
          caught = start + flight;
        burst(start - 0.19, 0.37, -0.176, 0.201, 0.034, 0.209, 0.27);
        burst(caught - 0.139, 0.28, 0.127, 0.126, 0.047, 0.23, 0.496);
        burst(caught, 0.174, -0.097, 0.467, 0.032, 0.428, 0.063);
        add(caught, 0.206, -0.094, (t) => {
          const a = TAU * (152 * t + 0.635 * (1 - exp(-62 * t)));
          return (0.14 * sin(a) + 0.091 * sin(a * 1.994) + 0.083 * sin(a * 3.672) * exp(-36 * t)) * exp(-34 * t);
        });
        burst(caught + 0.141, 0.224, -0.116, 0.199, 0.046, 0.28, 0.19);
      }
      for (const t of [0.041, 2.263, 4.971, 9.133, 12.226, 15.111]) {
        const p = 0.133 + 0.337 * r();
        const f = 1014 + 227 * r();
        impact(t, f, 0.047, p, 0.338);
        impact(t + 0.021, f * 0.736, 0.04, p, 0.318);
        impact(t + 0.193 + 0.226 * r(), f * 1.62, 0.034, p, 0.277);
      }
      break;
    }
    case "embers": {
      noise(0.413, 0.037, (t) => 0.338 + 0.064 * sin(TAU * t * 0.4375) + 0.058 * sin(TAU * t * 1.25));
      for (let j = 0; j < 142; j++) {
        const t = r() * 16;
        const a = r() ** 2;
        burst(t, 0.113 + 0.517 * r(), pan(), 0.066 + 0.136 * a, 0.118, 0.416, 0.066);
        if (r() < 0.46) impact(t + 0.038, 221 + 326 * r(), 0.014 + 0.085 * a, pan(), 0.041 + 0.047 * r());
      }
      break;
    }
    case "bathhouse": {
      noise(0.237, 0.009, (t) => 0.082 + 0.031 * sin(t * TAU * 0.75) + 0.027 * cos(t * TAU * 1.5));
      for (let j = 0; j < 230; j++) {
        const p = pan(),
          t = r() * 16;
        const f = 376 + 853 * r();
        bubble(t, p, f, 0.013 + 0.031 * r());
        bubble(t + 0.079, -p * 0.873, f, 0.014);
        burst(t, 0.223, p, 0.052, 0.028, 0.344);
      }
      for (const t of [2.542, 2.916, 10.358]) {
        const a = t > 8 ? 0.692 : -0.658;
        for (let j = 0; j < 5; j++) {
          const at = t + 0.112 * j,
            amp = 0.287 * 0.47 ** j;
          impact(at, 404, amp, j % 2 ? a : -a, 0.208);
          impact(at + 0.017, 764, amp * 0.37, -a * 0.577, 0.204);
        }
        burst(t + 0.261, 1.024, a, 0.43, 0.051, 0.323, 0.29);
        burst(t + 0.437, 0.924, -a * 0.754, 0.2, 0.073, 0.292, 0.28);
      }
      break;
    }
    case "sprinklers": {
      noise(0.376, 0.044, (t) => 0.079 + 0.029 * sin(TAU * t * 0.875));
      for (let i = 0; i < 32; i++) {
        const t = 0.5 * i;
        impact(t, 2389, 0.084, 0.391 * sin((t * TAU) / 4), 0.043);
        impact(t + 0.053, 1644, 0.06, -0.372 * cos((t * TAU) / 4), 0.031);
        burst(t + 0.081, 0.655, pan(), 0.089, 0.243, 0.621, 0.398);
        for (let j = 0; j < 16; j++) bubble(t + r() * 0.5, pan(), 437 + r() * 1633, 0.024);
      }
      break;
    }
    case "washer": {
      for (const side of [-1, 1]) {
        add(0, 16, side * 0.472, (t) => {
          const roll = (TAU * (11 + side) * t) / 16;
          const pitch = TAU * (99 + side * 21) * t + 0.44 * sin(roll);
          const hum = sin(pitch) + 0.36 * sin(pitch * 2) + 0.224 * sin(3 * pitch + sin(roll * 2));
          return (0.056 + 0.019 * sin(roll)) * hum;
        });
        for (let j = 0; j < 14; j++) {
          const at = (16 + (16 * j) / 14 + 0.32 * side + 0.121 * r()) % 16;
          burst(at, 0.883, side * 0.496, 0.407, 0.012, 0.121, 0.482);
          burst(at + 0.427, 0.42, side * 0.491, 0.235, 0.024, 0.244, 0.341);
          impact(at + 0.199, 113 + 11 * side, 0.088, side * 0.522, 0.36);
          for (let i = 0; i < 6; i++) bubble(at + r() * 0.818, side * 0.395, 233 + 538 * r(), 0.037);
        }
      }
      for (const [i, at] of [3.326, 3.442, 3.773, 3.952].entries()) impact(at, 1427 + i * 182, 0.102, -0.617, 0.157);
      impact(4.225, 324, 0.163, -0.611, 0.316);
      break;
    }
    case "classroom": {
      for (const at of [0.276, 2.147, 4.366, 9.286, 12.678]) {
        const p = pan() * 0.694;
        for (let j = 0; j < 4; j++) {
          const t = at + j * 0.266 + 0.065 * r(),
            length = 0.063 + 0.147 * r();
          impact(t, 919 + 81 * r(), 0.041, p, 0.041);
          burst(t, length, p, 0.263, 0.246, 0.784, 0.262);
          add(t, length, p, (u, q) => 0.032 * sin(u * TAU * (1747 + 56 * sin(58 * u))) * sin(TAU * q * 0.5) * (1 - q));
        }
      }
      for (const at of [6.424, 14.523]) {
        const p = pan();
        burst(at, 0.611, p, 0.337, 0.056, 0.374, 0.378);
        burst(at + 0.21, 0.377, p, 0.321, 0.104, 0.62, 0.29);
        impact(at + 0.503, 242, 0.123, p);
      }
      break;
    }
    case "skillet": {
      noise(0.832, 0.376, (t) => 0.053 + 0.132 * (0.5 + 0.49 * sin(0.785 * t)) ** 2);
      for (let i = 0; i < 266; i++) {
        const at = r() * 15.993;
        const v = 0.079 + 0.081 * r();
        burst(at, 0.024 + 0.058 * r(), pan(), v, 0.232, 0.88, 0.117);
        if (i % 3 === 0) bubble(at, pan(), 652 + r() * 613, v * 0.324);
      }
      for (let i = 0; i < 5; i++) {
        const p = pan(),
          start = i * 3.197 + 0.244 * r();
        burst(start, 1.316, p, 0.289, 0.028, 0.21, 0.237);
        for (const a of [0.46, 0.71, 0.82]) {
          impact(start + a, 1052, 0.131, p);
          impact(start + a + 0.032, 234, 0.111, p);
        }
        if (i % 2 === 1) bell(start + 2.337, 819.7, 0.094, 6.21, p);
      }
      break;
    }
    case "airMail":
      filmScore({ add, bell, noise, r });
      break;
    case "projector": {
      noise(0.373, 0.173, (t) => 0.134 + 0.046 * sin(TAU * 24 * t) + 0.027 * cos(t * TAU * 1.5));
      for (let i = 0; i < 384; i++) {
        const at = i / 24;
        const p = 0.247 * sin(i * 0.193);
        const amp = i % 8 === 2 ? 0.152 : 0.091;
        impact(at, 463 + 48 * r(), amp, p, 0.031);
        impact(at + 0.017, 1204 + 72 * r(), amp * 0.48, -p, 0.023);
        burst(at, 0.018, p, 0.396, 0.086, 0.631, 0.067);
      }
      break;
    }
    case "planetarium": {
      for (let i = 0; i < 7; i++) {
        const t = i * 2.317 + 0.63 * r(),
          p = pan();
        burst(t, 0.317, p, 0.916, 0.077, 0.537, 0.322);
        burst(t + 0.194, 0.244, p, 0.756, 0.189, 0.851, 0.477);
        for (let j = 0; j < 4; j++) burst(t + 0.324 + j * 0.017, 0.047, p, 0.309, 0.144, 0.813, 0.102);
        if (i % 3 === 1) impact(t + 0.872, 148, 0.134, p, 0.249);
      }
      for (const [t, key] of [
        [0.49, 71],
        [4.213, 78],
        [7.786, 76],
        [8.99, 74],
        [12.55, 66],
      ]) {
        bell(t, hz(key), 0.063, 1.679, pan());
        bell(t + 0.379, hz(key + 12), 0.034, 1.241, pan());
      }
      break;
    }
    case "marineEngine": {
      noise(0.124, 0.013, (t) => 0.081 + 0.038 * sin(t * TAU * 3) + 0.014 * cos(t * TAU * 0.5));
      for (let j = 0; j < 48; j++) {
        const at = j / 3,
          cylinder = (2 * j) % 3;
        const p = (1 - cylinder) * 0.218;
        const force = (j % 2 === 0 ? 1 : 0.69) * (1.026 - 0.12 * cylinder);
        burst(at + 0.012, 0.247, p, 0.419 * force, 0.026, 0.316, 0.139);
        impact(at + 0.008, 112 + 23 * cylinder, 0.172 * force, p, 0.197);
        impact(at + 0.019, 813 + 36 * cylinder, 0.031 * force, p, 0.083);
        burst(at + 0.203, 0.123, p, 0.136, 0.031, 0.518, 0.053);
        if (j % 6 === 0) impact(at + 0.076, 87, 0.077, p, 0.493);
      }
      break;
    }
    case "millworks": {
      const length = millsSite.length;
      noise(0.093, 0.008, (t) => 0.127 + 0.061 * cos(TAU * t * 4) + 0.037 * sin((TAU * t) / 3));
      for (let i = 0; i < 48; i++) {
        const t = (i * length) / 48,
          p = 0.107 * sin((i * TAU) / 24);
        impact(t + 0.011, 211 + 17 * r(), 0.061 + 0.024 * r(), p, 0.173);
        impact(t + 0.046, 557 + 97 * r(), 0.041, -p, 0.107);
        burst(t, 0.137, p, 0.236, 0.061, 0.333, 0.088);
      }
      for (const [count, offset, f, p] of [
        [4, 1.5, 91, -0.382],
        [6, 1.125, 134, 0.317],
      ]) {
        for (let i = 0; i < count; i++) {
          const at = offset + (i * length) / count;
          const v = i % 2 === 0 ? 0.163 : 0.118;
          impact(at, f, v, p, 0.296);
          impact(at + 0.056, 2.116 * f, v * 0.77, p, 0.161);
          burst(at + 0.025, 0.658, p, 0.427, 0.026, 0.372, 0.136);
          burst(at + 0.307, 0.813, p, 0.214, 0.063, 0.556, 0.367);
        }
      }
      break;
    }
    case "skyport": {
      noise(0.092, 0.011, (t) => 0.107 + 0.034 * sin(t * 1.579));
      for (const [i, key] of [74, 81, 78, 83].entries()) {
        const f = hz(key),
          t = 2.176 + i * 0.43,
          p = 0.08 + 0.023 * i;
        bell(t, f, 0.148, 2.41, p);
        bell(t + 0.096, f * 0.998, 0.051, 1.63, -0.583);
        bell(t + 0.191, f * 1.002, 0.021, 1.27, 0.698);
      }
      for (let j = 0; j < 5; j++) {
        const p = pan(),
          start = j * 3.114 + 0.153;
        roll(start, p, 6 + Math.floor(6 * r()), 0.038, 167, 0.156);
        impact(start + 0.443, 138, 0.117, -p, 0.137);
        burst(start + 0.14, 0.643, p, 0.34, 0.021, 0.219, 0.216);
      }
      for (const d of [-1, 1]) {
        for (let j = 0; j < 7; j++) {
          const t = 6.281 + d * 1.64 + j * 0.429,
            p = d * (0.732 - j * 0.093);
          impact(t, j % 2 ? 149 : 184, 0.094, p, 0.128);
          burst(t + 0.025, 0.167, p, 0.213, 0.086, 0.429);
        }
      }
      break;
    }
    case "maintenance": {
      noise(0.164, 0.032, (t) => 0.062 + 0.017 * sin(t * 6.456));
      for (const [at, p] of [
        [0.52, -0.45],
        [4.223, 0.697],
        [13.394, 0.164],
      ]) {
        const base = 361 + r() * 61;
        for (let i = 0; i < 3; i++) {
          const t = at + i * 0.379;
          roll(t, p, 6 + i, 0.011, 629, 0.24);
          impact(t, base, 0.13, p, 0.239);
          impact(t + 0.053, base * 2.378, 0.067, p, 0.27);
          burst(t, 0.137, p, 0.136, 0.209, 0.837);
          impact(t + 0.123, 192, 0.073, -p, 0.437);
        }
        impact(at + 1.472, 217, 0.14, p, 0.344);
        burst(at + 1.459, 0.286, p, 0.206, 0.041, 0.634);
      }
      for (let j = 0; j < 2; j++) {
        const at = 8.434 + j * 1.73;
        const p = -0.342 + j * 0.638;
        burst(at, 1.688, p, 0.618, 0.047, 0.847, 0.051);
        add(at, 1.293, p * 0.673, (t, q) => {
          const a = t * TAU * (214 + 33 * sin(q * 3.62));
          return (
            0.089 *
            clamp(t * 39) *
            (1 - q) *
            (sin(a) + 0.318 * sin(2 * a) + 0.193 * sin(5 * a)) *
            (0.64 + 0.379 * sin(t * 137))
          );
        });
        impact(at + 1.386, 76, 0.121, -p, 0.583);
      }
      break;
    }
    case "rollers":
      sunsetGroove({ add, bell, noise, r });
      break;
    case "skates":
      for (let i = 0; i < 9; i++) {
        const t = i * 1.787 + 0.23 * r(),
          p = pan();
        burst(t, 1.438, p, 0.557, 0.013, 0.231, 0.431);
        roll(t + 0.284, p, 26, 0.026, 179 + r() * 45, 0.034);
        for (const u of [t + 0.28, t + 0.97]) {
          impact(u, 373, 0.071, p, 0.091);
          burst(u + 0.014, 0.182, p, 0.339, 0.121, 0.591, 0.17);
        }
      }
      break;
    case "prismVinyl":
      return prismVinyl({ add, r, noise, bell });
    case "salon":
      return salonRecord({ add, r, noise, bell });
    case "furin": {
      const keys = [86, 90, 93, 95, 98, 97, 88, 83, 81];
      for (const [start, len] of [
        [0.31, 7],
        [3.746, 3],
        [5.07, 2],
        [7.901, 8],
        [9.916, 5],
        [12.667, 6],
        [15.841, 2],
      ]) {
        const side = pan();
        for (let j = 0; j < len; j++) {
          const t = start + 0.132 * j + 0.103 * r();
          const pitch = hz(keys[Math.floor(keys.length * r())]) * (1 + 0.004 * r());
          const p = side * 0.69 + pan() * 0.3;
          const gain = (0.066 + 0.121 * r()) * (1 - (0.467 * j) / len);
          const partial = (at: number, pan: number, v: number) =>
            add(at, 2.326, pan, (u, q) => {
              const a = TAU * pitch * u;
              const glass =
                sin(a) +
                0.361 * sin(a * 1.0042 + 0.016) +
                0.218 * sin(a * 2.568) * exp(-3.1 * u) +
                0.137 * sin(a * 4.117) * exp(-6.23 * u);
              return glass * v * clamp(u * 712) * exp(-6.133 * q);
            });
          partial(t, p, gain);
          partial(t + 0.176, -p * 0.415, gain * 0.234);
          if (j % 3 === 0) {
            burst(t - 0.021, 0.147, p, 0.121, 0.073, 0.711, 0.082);
            partial(t + 0.237, p, gain * 0.339);
          }
        }
      }
      break;
    }
    case "splashPark": {
      noise(0.834, 0.071, (t) => 0.192 + 0.038 * sin(t * 2.75) + 0.017 * sin(t * 7.46));
      for (let j = 0; j < 57; j++) {
        const p = pan(),
          t = 16 * r(),
          v = 0.224 + r() * 0.238;
        burst(t, 0.51 + 0.652 * r(), p, v, 0.011, 0.336, 0.237);
        for (let i = 0; i < 7; i++) {
          const at = t + 0.253 + 0.549 * r();
          burst(at, 0.061 + 0.063 * r(), p, 0.489, 0.191, 0.714);
          bubble(at + 0.015, p, 371 + 1178 * r(), v * (0.159 + r() * 0.166));
        }
      }
      break;
    }
    case "opal": {
      const keys = [69, 76, 85, 81, 73, 88, 78, 76, 83, 80, 71, 83, 85, 92, 88, 80];
      for (let i = 0; i < 24; i++) {
        const p = 0.523 * sin((i * TAU) / 6);
        const t = (i * 2) / 3;
        const key = keys[(i * 5 + Math.floor(i / 6)) % keys.length];
        impact(t, 273, 0.053, p, 0.091);
        if (i % 6 === 4) continue;
        bell(t + 0.036, hz(key), i % 3 === 0 ? 0.133 : 0.084, 2.292, p);
        bell(t + 0.167, hz(key) * 1.001, 0.038, 2.397, -p);
        if (i % 3 === 0) {
          pluck(t, key - 12, -p, 1.454, 0.096);
          bell(t + 0.371, hz(key + 7), 0.037, 3.892, p);
        }
      }
      for (const [t, p] of [
        [0.218, -0.663],
        [3.773, 0.662],
        [6.271, -0.171],
        [9.616, -0.683],
        [14.101, 0.456],
      ]) {
        roll(t, p, 6, 0.056, 371, 0.099);
        burst(t + 0.033, 0.531, p, 0.124, 0.05, 0.274, 0.126);
        impact(t + 0.573, 195, 0.137, p, 0.191);
      }
      break;
    }
    case "cloudliner": {
      noise(0.122, 0.013, (t) => 0.153 + 0.013 * sin(1.57 * t));
      for (const d of [-1, 1]) {
        add(0, 16, d * 0.473, (t) => {
          const a = t * TAU * (54 + 0.1875 * d) + 0.277 * sin(0.75 * t * TAU);
          return (0.057 + 0.009 * sin(2.75 * t * TAU)) * (sin(a) + 0.317 * sin(2 * a) + 0.152 * sin(4 * a));
        });
        for (const [i, key] of [73, 66, 71, 78].entries()) {
          const at = (i < 2 ? 1.153 : 10.53) + (i % 2) * 0.492;
          for (const [delay, amp] of [
            [0, 0.133],
            [0.077, 0.026],
            [0.211, 0.013],
          ])
            bell(at + delay + 0.017 * d, hz(key) * (1 + d * 0.0011), amp, 2.297, d * 0.322);
        }
      }
      for (const [at, p] of [
        [3.882, -0.373],
        [12.781, 0.483],
      ]) {
        impact(at, 312, 0.122, p, 0.085);
        burst(at + 0.053, 0.316, p, 0.164, 0.08, 0.628);
        for (let j = 0; j < 7; j++) {
          const t = at + 0.283 + j * 0.127;
          const f = 91 + 26 * r();
          add(t, 0.139, p, (t, q) => {
            const a = TAU * t * f;
            return (
              0.036 * (sin(a * 4) + 0.81 * sin(a * 5) + 0.19 * sin(a * 7) + 0.353 * (r() - 0.5)) * sin(Math.PI * q)
            );
          });
        }
        burst(at + 1.189, 0.181, p, 0.199, 0.09, 0.74);
        impact(at + 1.271, 616, 0.072, p, 0.135);
      }
      break;
    }
    case "carousel": {
      const reed = (at: number, key: number, hold: number, level: number, p: number) => {
        const f = hz(key);
        add(at, hold, p, (t, q) => {
          const a = TAU * t * f + 0.114 * sin(28.274 * t);
          const body = sin(a) + 0.271 * sin(3 * a) + 0.218 * sin(a * 2.003) + 0.135 * sin(4 * a) + 0.096 * sin(5 * a);
          return level * clamp(t * 17) * clamp((1 - q) * 6) * (0.876 + 0.124 * cos(24 * t)) * body;
        });
      };
      const bars = [
        [50, 66, 69, 74, 0, 78, 81, 83, 81],
        [47, 62, 66, 78, 0, 74, 0, 0, 69],
        [43, 62, 71, 71, 74, 79, 0, 83, 0],
        [45, 64, 73, 81, 0, 76, 0, 73, 69],
        [50, 66, 69, 74, 0, 78, 81, 86, 83],
        [42, 62, 69, 81, 0, 78, 0, 74, 0],
        [40, 62, 67, 76, 79, 83, 0, 81, 79],
        [45, 61, 67, 78, 0, 76, 0, 73, 69],
      ];
      for (let i = 0; i < bars.length; i++) {
        const [bass, low, high, ...tune] = bars[i];
        const time = i * 2;
        const p = 0.45 * cos(time * TAU * 0.125);
        reed(time, bass, 0.583, 0.064, -0.172);
        bell(time, hz(bass + 24), 0.042, 3.213, -p);
        for (const beat of [0.688, 1.331]) {
          reed(time + beat, low, 0.258, 0.033, 0.267);
          reed(time + beat + 0.013, high, 0.248, 0.031, -0.27);
          impact(time + beat, 287, 0.043, 0.143, 0.137);
        }
        for (let j = 0; j < tune.length; j++) {
          const key = tune[j];
          if (!key) continue;
          const at = time + j / 3 + (j % 2 ? 0.037 : 0);
          const length = tune[j + 1] === 0 ? 0.589 : 0.279;
          reed(at, key - 12, length, 0.057, p);
          bell(at + 0.017, hz(key), 0.069, 5.321, p);
          if (j === 0) bell(at + 0.133, hz(key + 12), 0.014, 5.82, -p);
        }
      }
      noise(0.097, 0.019, (t) => 0.085 + 0.027 * sin((t * 3 * TAU) / 4));
      break;
    }
    case "postbox": {
      const phrase = [76, 81, 85, 88, 83, 81, 76, 73, 74, 78, 81, 90, 88, 85, 83, 76];
      for (let i = 0; i < 32; i++) {
        const p = 0.459 * sin(i * 0.683);
        const t = 0.5 * i + 0.027 * sin(i * 1.669);
        impact(t, 277, 0.052, p, 0.087);
        if (i % 8 !== 7) {
          const key = phrase[i % 16] - (i >= 16 && i % 4 === 3 ? 12 : 0);
          pluck(t + 0.061, key, p, 1.37, 0.112);
          bell(t + 0.134, hz(key) * 2.012, 0.034, 5.421, -p * 0.789);
          if (i % 4 === 0) pluck(t, phrase[i % 16] - 24, p * 0.46, 1.711, 0.083);
        }
        if (i % 8 === 1) {
          const v = pan();
          burst(t + 0.231, 0.384, v, 0.391, 0.287, 0.936);
          burst(t + 0.469, 0.364, v, 0.218, 0.158, 0.674);
          impact(t + 0.741, 196, 0.121, -v, 0.213);
          roll(t + 0.77, -v, 4, 0.021, 642, 0.099);
        }
      }
      break;
    }
    case "towerRadio": {
      noise(0.129, 0.014, (t) => 0.114 + 0.009 * cos(TAU * t * 0.375));
      add(0, 16, 0.117, (t) => {
        const a = TAU * 61 * t + 0.218 * sin(TAU * t);
        return 0.023 * sin(a) + 0.019 * sin(2 * a) + 0.011 * sin(4 * a + 0.17 * sin(TAU * t * 0.8125));
      });
      for (const [start, steps, f, p] of [
        [1.24, 11, 142, -0.427],
        [4.81, 6, 186, 0.423],
        [10.83, 9, 165, -0.29],
      ]) {
        let at = start + 0.182;
        impact(start, 193, 0.113, p, 0.138);
        burst(start + 0.036, 0.276, p, 0.167, 0.16, 0.632);
        for (let i = 0; i < steps; i++) {
          const length = 0.105 + 0.121 * r();
          const pitch = f * (1.11 - (0.22 * i) / steps + 0.137 * (r() - 0.5));
          const vowel = Math.round(r() * 3) + 3;
          const weight = 0.046 + 0.031 * r();
          const drift = r() * 0.117 - 0.086;
          if (i % 3 !== 1) burst(at - 0.017, 0.116, p, 0.091, 0.197, 0.696, 0.162);
          add(at, length, p, (t, q) => {
            const a = TAU * pitch * t * (1 + drift * q) + 0.061 * sin(t * 46);
            const voice =
              sin(2 * a) * 0.764 +
              0.839 * sin(a * vowel) +
              0.426 * sin(a * (vowel + 1)) +
              0.267 * sin(a * (vowel + 6)) +
              0.18 * sin(13 * a);
            const air = sin(Math.PI * q) ** 0.611;
            return weight * air * Math.tanh(voice + 0.277 * (r() - 0.5));
          });
          at += length * (0.872 + r() * 0.236) + (i % 4 === 2 ? 0.158 : 0);
        }
        let bass = 0,
          treble = 0;
        add(start + 0.037, at - start, p, (t, q) => {
          const sample = r() - 0.5;
          bass += 0.073 * (sample - bass);
          treble += 0.654 * (sample - treble);
          return (0.055 + 0.021 * cos(53 * t)) * (treble - bass) * clamp(49 * q);
        });
        burst(at, 0.233, p, 0.256, 0.076, 0.729);
        impact(at + 0.121, 429, 0.073, p, 0.086);
      }
      for (const at of [0.238, 3.777, 6.843, 8.624, 13.156, 14.542]) {
        const p = pan();
        for (let j = 0; j < 3 + 4 * r(); j++) {
          const offset = at + 0.096 * j + r() * 0.043;
          impact(offset, 387 + r() * 160, 0.056, p, 0.067);
          impact(offset + 0.031, 787 + r() * 423, 0.044, p, 0.081);
          burst(offset, 0.062, p, 0.126);
        }
      }
      break;
    }
    case "tugMotor": {
      noise(0.133, 0.023, (t) => 0.054 + 0.008 * sin(TAU * 4 * t));
      add(0, 16, 0, (t) => {
        const a = TAU * t * 81 + 0.131 * sin(4 * TAU * t) + 0.047 * sin(0.75 * TAU * t);
        const body = sin(a) + 0.46 * sin(2 * a) + 0.193 * sin(3 * a) + 0.153 * sin(5 * a) + 0.106 * sin(8 * a);
        return 0.084 * body * (0.934 + 0.066 * sin(a / 4)) + 0.011 * sin(a * 10 + 0.4 * sin(TAU * 3 * t));
      });
      break;
    }
    case "towWheels": {
      noise(0.328, 0.062, (t) => 0.116 + 0.037 * sin(2.5 * TAU * t));
      for (let i = 0; i < 28; i++) {
        const start = (16 * (i + 0.064 + r() * 0.16)) / 28,
          p = pan() * 0.39;
        const bass = 131 + r() * 28;
        for (const axle of [0, 0.263]) {
          impact(start + axle, bass, 0.084, p, 0.184);
          burst(start + axle + 0.011, 0.072, -p, 0.129, 0.109, 0.657);
          if (i % 4 === 1) roll(start + axle + 0.025, p, 4, 0.023, 568, 0.071);
        }
      }
      break;
    }
    case "baggage": {
      noise(0.194, 0.039, (t) => 0.099 + 0.022 * sin(15.22 * t));
      for (const d of [-1, 1]) {
        add(0, 16, d * 0.382, (t) => {
          const a = TAU * t * (57 + d);
          return (0.036 + 0.008 * sin(t * 17.188)) * (sin(a) + 0.44 * sin(2 * a) + 0.162 * sin(5 * a));
        });
        for (let j = 0; j < 64; j++) {
          const t = (j + 0.352 + d * 0.298) * 0.25;
          impact(t, 94 + r() * 19, 0.107, d * 0.542, 0.162);
          burst(t + 0.024, 0.121, d * 0.464, 0.19, 0.042, 0.38);
          if (j % 15 === 7) {
            impact(t + 0.117, 271, 0.092, d * 0.247, 0.384);
            roll(t + 0.165, d * 0.449, 6, 0.033, 187, 0.099);
          }
        }
      }
      break;
    }
    case "clockwork": {
      for (let i = 0; i < 32; i++) {
        const t = i * 0.5,
          p = i % 2 ? 0.254 : -0.254;
        impact(t, i % 2 ? 419 : 337, 0.202, p, 0.109);
        impact(t + 0.037, i % 2 ? 759 : 587, 0.138, p, 0.083);
        burst(t, 0.091, p, 0.392, 0.238, 0.955, 0.046);
        if (i % 8 === 0) {
          roll(t + 0.092, p, 7, 0.022, 158, 0.142);
          impact(t + 0.35, 89, 0.138, p, 0.267);
        }
      }
      break;
    }
    case "songbirds": {
      noise(0.32, 0.044, (t) => 0.083 + 0.056 * sin(1.103 * t));
      for (let j = 0; j < 5; j++) {
        const at = j * 3.126 + 0.577 * r(),
          p = pan(),
          f = 1196 + 933 * r();
        for (let i = 0; i < 5; i++) {
          const duration = 0.117 + 0.111 * r();
          const rise = (i % 2 ? -0.131 : 0.233) + r() * 0.061;
          add(at + 0.211 * i, duration, p, (t, q) => {
            const a = TAU * f * t * (1 + rise * q) + 1.873 * sin(q * 8.116);
            return 0.121 * (sin(a) + 0.161 * sin(2 * a)) * sin(Math.PI * q) ** 2;
          });
        }
      }
      break;
    }
    case "crickets": {
      noise(0.248, 0.048, (t) => 0.093 + 0.048 * sin(t * 1.287));
      for (const p of [-0.67, 0.71]) {
        for (let j = 0; j < 18; j++) {
          const at = r() * 0.66 + 0.846 * j;
          const f = (p < 0 ? 2777 : 3401) + 128 * r();
          for (let i = 0; i < 4; i++) {
            add(
              at + 0.043 * i,
              0.032,
              p,
              (t, q) => 0.043 * sin(TAU * t * f + 0.54 * sin(933 * t)) * sin(q * Math.PI) ** 2,
            );
          }
        }
      }
      break;
    }
    case "rainfall": {
      noise(0.178, 0.03, (t) => 0.156 + 0.041 * cos(0.837 * t));
      for (let i = 0; i < 413; i++) {
        const t = 16 * r(),
          p = pan();
        impact(t, 199 + r() * 826, 0.04 + 0.027 * r(), p, 0.079 + r() * 0.203);
        burst(t, 0.042 + r() * 0.078, p, 0.169, 0.147, 0.792, 0.039);
        if (i % 7 === 0) bubble(t + 0.014, p, 571 + r() * 544, 0.054);
      }
      break;
    }
  }
}
