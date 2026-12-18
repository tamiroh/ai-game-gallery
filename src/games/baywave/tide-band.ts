import { type Score } from "./east-audio";
import { hz } from "./studio";
import { TAU, clamp } from "./map";
import { ride, upright } from "./jazz-audio";
import { tromboneLine, bassNotes, rideBeat, snareRoll, kicks } from "./tide-swing";

const { sin, exp } = Math;
function brass(score: Score) {
  const { add, r } = score;
  for (const [index, note] of tromboneLine.entries()) {
    const prev = tromboneLine[(index + tromboneLine.length - 1) % tromboneLine.length];
    const { key, at, length, extension } = note;
    const touch = index > 0 && at - prev.at - prev.length < 0.061;
    const delta = clamp((extension - prev.extension) * 0.184, -0.079, 0.078);
    const f = hz(key) * (1 + 0.0021 * (r() - 0.5));
    const vibrato = TAU * (5.054 + 0.663 * r());
    let phase = r(),
      wind = 0,
      breath = 0;
    const strength = (index % 3 === 0 ? 0.243 : 0.213) + 0.041 * r();
    add(at, length + 0.079, 0.018, (t, q) => {
      const noise = r() - 0.5;
      wind += 0.021 * (noise - wind);
      breath += 0.29 * (noise - breath);
      const warble = clamp((t - 0.079) * 4) * sin(vibrato * t);
      const start = (touch ? delta : -0.029) * exp(-t * 53);
      const drop = length > 0.37 ? 0.053 * clamp((q - 0.793) * 5.185) ** 2 : 0;
      phase += ((TAU * f) / 24000) * (1 + start - drop + 0.007 * warble + 0.022 * wind);
      const push = clamp(1 - exp(-t * (touch ? 139 : 72))) * clamp((1 - q) * 6.37);
      const force = push * (0.947 + 0.207 * exp(-t * 17) + 0.178 * wind - 0.087 * q + 0.039 * warble);
      const a = phase + 0.038 * sin(2.001 * phase);
      const low = sin(a) + 0.711 * sin(2 * a + 0.118) + 0.496 * sin(3 * a + 0.376);
      const bright =
        0.42 * sin(4 * a + 0.597) + 0.223 * sin(5 * a + 2.7) + 0.138 * sin(6 * a + 2.66) + 0.092 * sin(7 * a);
      const air = (breath - wind) * (0.157 + 0.347 * exp(-61 * t));
      return strength * force * (low + force ** 2 * bright + air);
    });
  }
}
export function tideBand(score: Score) {
  const { add, r } = score;
  brass(score);
  for (const { at, key } of bassNotes) upright(score, at, key, 0.421 + 0.076 * r());
  for (const { at, level, fill } of rideBeat) ride(score, at, (fill ? 0.352 : 0.28) * level, level > 0.96);
  for (const { at } of kicks)
    add(at, 0.339, -0.251, (t, q) => {
      const p = TAU * (t * 64 + 0.787 * (1 - exp(-t * 42)));
      return 0.321 * (sin(p) + 0.343 * exp(-t * 32) * sin(2.14 * p)) * exp(-q * 5.959);
    });
  for (const { at, level, fill } of snareRoll) {
    let head = 0,
      noise = 0;
    const pitch = fill ? 173 + r() * 72 : 211;
    add(at, 0.278, -0.288, (t, q) => {
      const x = r() - 0.5;
      head += 0.17 * (x - head);
      noise += 0.851 * (x - noise);
      const p = TAU * (pitch * t + 0.216 * (1 - exp(-t * 77)));
      return (
        0.398 *
        level *
        (0.677 * (noise - head) + (0.427 * sin(p) + 0.23 * sin(p * 1.517)) * exp(-q * 2.84)) *
        exp(-q * 5.105)
      );
    });
  }
}
