import type { Score } from "./east-audio";

const { sin, exp, min, PI } = Math;
const rate = 24000,
  tau = PI * 2;
function lamb(frequency: number, volume: number, depth: number) {
  let phase = 0;
  return (t: number, q: number) => {
    const wobble = sin(t * 36.217 + 0.69 * sin(t * 9.717));
    const bend = 0.721 + 0.233 * (1 - exp(-26 * q)) + 0.177 * sin(q * PI) - 0.148 * q ** 7;
    const pitch = frequency * (bend + 0.021 * wobble + 0.011 * sin(17.167 * t) + 0.003 * sin(164.82 * t));
    phase += (pitch * tau) / rate;
    const open = sin(PI * q) ** 0.391;
    const vowel = phase + 0.097 * sin(phase * 2.004 + 0.27 * sin(phase));
    const throat = 0.576 * sin(vowel) + 0.568 * sin(2 * vowel) + 0.236 * sin(3 * vowel + 0.29);
    const voice =
      open * (0.37 * sin(4 * vowel - 0.92) + 0.23 * sin(5 * vowel) + 0.147 * sin(6 * vowel) + 0.071 * sin(9 * vowel));
    const tremolo = 1 + depth * (0.24 * wobble + 0.107 * sin(71.221 * t));
    const fade = min(1, t * 24, (1 - q) * 6);
    return volume * fade * tremolo * (throat + voice) * (1 - 0.18 * q);
  };
}

function clapper(pitch: number, volume: number) {
  return (t: number) => {
    const phase = pitch * tau * t;
    return (
      volume *
      min(1, t * 957) *
      (0.6 * sin(phase) * exp(-t * 8.842) +
        0.57 * sin(phase * 1.492) * exp(-t * 11.428) +
        0.323 * sin(phase * 2.079) * exp(-t * 15.1) +
        0.357 * sin(phase * 3.214) * exp(-t * 22.79) +
        0.167 * sin(phase * 4.617) * exp(-t * 93.436))
    );
  };
}
export function flock({ noise, r, add }: Score) {
  noise(0.036, 0.0021, (t) => 0.175 + 0.039 * sin(t * 1.571) + 0.02 * sin(t * 3.1415));
  noise(0.47, 0.159, (t) => 0.016 + 0.014 * sin(t * 0.786));
  for (const [at, pitch, len, pan, level] of [
    [0.492, 311, 0.787, 0.262, 0.124],
    [1.851, 225, 1.142, -0.648, 0.088],
    [4.743, 387, 0.61, -0.146, 0.144],
    [5.192, 426, 0.317, 0.051, 0.059],
    [6.758, 189, 0.904, 0.793, 0.075],
    [9.224, 291, 0.913, 0.083, 0.119],
    [10.631, 407, 0.864, 0.756, 0.057],
    [12.972, 262, 0.974, -0.367, 0.124],
    [14.653, 326, 0.73, -0.717, 0.089],
  ])
    add(at, len, pan, lamb(pitch, level, 0.947 + r() * 0.6));
  for (let i = 0; i < 41; i++) {
    const start = r() * 16,
      pan = r() * 1.72 - 0.86;
    const pitch = [704, 887, 1054, 1319, 1582][i % 5] * (0.984 + 0.036 * r());
    const level = 0.028 + 0.036 * r();
    add(start, 0.612, pan, clapper(pitch, level));
    if (i % 3 !== 0) add(start + 0.073 + r() * 0.14, 0.592, pan, clapper(pitch, 0.686 * level));
  }
  for (let i = 0; i < 112; i++) {
    let a = 0;
    const level = 0.037 + 0.035 * r();
    add(r() * 16, 0.218, r() * 1.77 - 0.885, (t) => {
      a += 0.09 * (r() - 0.5 - a);
      return level * exp(-18 * t) * a * (1.2 + sin(117 * t));
    });
  }
  for (let j = 0; j < 7; j++) {
    const pitch = 3100 + 410 * r();
    add(
      (j < 4 ? 3 : 11) + 0.16 * j,
      0.148,
      j < 4 ? 0.794 : -0.621,
      (t, q) => 0.013 * sin(tau * t * (pitch + 338 * sin(q * 2.866))) * sin(q * PI),
    );
  }
}

const phrases = new WeakMap<BaseAudioContext, AudioBuffer[]>();
export function callSheep(ctx: BaseAudioContext, out: AudioNode, food: boolean) {
  let bank = phrases.get(ctx);
  if (!bank) {
    bank = [true, false].map((dinner) => {
      const length = dinner ? 4.623 : 1.353;
      const clip = ctx.createBuffer(2, Math.ceil(length * rate), rate);
      const left = clip.getChannelData(0),
        right = clip.getChannelData(1);
      const play: Score["add"] = (delay, seconds, pan, note) => {
        const start = Math.round(delay * rate),
          samples = Math.floor(seconds * rate);
        for (let i = 0; i < samples; i++) {
          const y = note(i / rate, i / samples) * min(1, (samples - i) / 793);
          left[start + i] += y * Math.sqrt(0.5 - 0.5 * pan);
          right[start + i] += y * Math.sqrt(0.5 + 0.5 * pan);
        }
      };
      for (let i = 0; i < 2; i++) {
        let phase = 0;
        const hz = dinner ? (i ? 1415 : 1123) : i ? 1162 : 1462;
        play(i * 0.234, 0.224 + i * 0.134, 0.081, (t, q) => {
          phase += (tau / rate) * hz * (1 - 0.15 * exp(-28 * t) + 0.014 * sin(37 * t) - 0.067 * q ** 5);
          return 0.152 * sin(q * PI) ** 0.552 * (sin(phase) + 0.117 * sin(phase * 2));
        });
      }
      play(0.619, 0.622, 0.158, lamb(dinner ? 343 : 289, 0.21, 1.2));
      if (dinner) {
        play(1.162, 0.938, -0.67, lamb(207, 0.132, 0.99));
        for (let j = 0; j < 16; j++)
          play(0.381 + 0.202 * j, 0.689, 0.73 * sin(j * 8.817), clapper([882, 1326, 1061, 703][j % 4], 0.132));
      }
      return clip;
    });
    phrases.set(ctx, bank);
  }
  const voice = ctx.createBufferSource();
  voice.buffer = bank[food ? 0 : 1];
  voice.connect(out);
  voice.start();
}
