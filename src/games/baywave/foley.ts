import { clamp, dice, dist, height, inside, TAU, type City, type Point } from "./map";
import { sample, type Studio } from "./studio";
import type { Surface } from "./surfaces";

const surfaces: Surface[] = ["wood", "grass", "sand", "stone", "road"];
export function footsteps(studio: Studio) {
  const ctx = studio.ctx;
  const r = dice(334464);
  const clips = new Map<Surface, AudioBuffer[]>();
  for (const surface of surfaces) {
    const wood = surface === "wood",
      grass = surface === "grass",
      sand = surface === "sand";
    const soft = sand || grass;
    const frequency = wood ? 127 : soft ? 74 : surface === "road" ? 91 : 155;
    clips.set(
      surface,
      Array.from({ length: 4 }, () => {
        let low = 0,
          mid = 0,
          high = 0,
          rustle = 0;
        const f = frequency * (0.921 + 0.155 * r());
        const sole = 0.072 + 0.022 * r();
        return sample(ctx, 0.408, (t) => {
          const u = Math.max(0, t - sole);
          const heel = Math.exp(-(soft ? 24 : 56) * t);
          const body = clamp(u * 177) * Math.exp(-u * (soft ? 15 : 29));
          const x = r() * 2 - 1;
          low += 0.046 * (x - low);
          mid += 0.142 * (x - mid);
          high += 0.553 * (x - high);
          const phase = t * TAU * f;
          const thud = low * (1.78 * heel + body) + 0.233 * Math.sin(phase) * Math.exp(-t * 34);
          if (wood) {
            const boards = Math.sin(phase) + 0.46 * Math.sin(2.613 * phase) + 0.238 * Math.sin(4.41 * phase);
            return (
              0.617 * thud +
              0.204 * boards * (Math.exp(-t * 17) + body * 0.4) +
              0.29 * (high - mid) * (heel + body * 0.41)
            );
          }
          if (!soft)
            return thud + 0.704 * (mid - low) * (heel + body * 0.72) + 0.228 * (high - mid) * (heel + body * 0.461);
          const grain = grass ? 0.063 : 0.035;
          if (r() < grain) rustle = r();
          rustle *= grass ? 0.947 : 0.976;
          const stress = clamp(t * 65) * Math.exp(-t * 8.3) * (0.185 + rustle);
          const bed = sand ? 0.821 * (mid - low) + 0.164 * (high - mid) : 0.387 * (mid - low) + 0.511 * (high - mid);
          return thud * 0.567 + bed * (stress * 1.52 + body * 0.312);
        });
      }),
    );
  }
  const splash = sample(ctx, 0.293, (t) => {
    const grit = 0.311 * (r() * 2 - 1) + 0.256 * Math.sin(TAU * 553 * t * (1 + t * 4.23));
    return grit * Math.exp(-t * 19) * clamp(t * 89);
  });
  const play = (clip: AudioBuffer, t: number, pan: number, volume: number, rate: number) => {
    const src = ctx.createBufferSource();
    const gain = ctx.createGain(),
      p = ctx.createStereoPanner();
    src.buffer = clip;
    src.playbackRate.value = rate;
    gain.gain.value = volume;
    p.pan.value = pan;
    src.connect(gain).connect(p).connect(studio.route);
    src.start(t);
  };
  return (
    ground: Surface,
    wet: number,
    step: number,
    speed: number,
    gain = 1,
    pan = step % 2 === 0 ? 0.188 : -0.188,
  ) => {
    const t = ctx.currentTime;
    const rate = 0.938 + 0.086 * r() + 0.051 * clamp(speed / 6);
    const volume = gain * (0.49 + 0.207 * clamp(speed / 6));
    play(clips.get(ground)![step % 4], t, pan, volume, rate);
    if (wet > 0.051) play(splash, t + 0.043, pan, volume * wet * 0.551, 0.813 + 0.62 * r());
  };
}
export function combustion(ctx: BaseAudioContext) {
  const rng = dice(1791);
  let filter = 0;
  return sample(ctx, 2, (t) => {
    const x = TAU * 67 * t + 0.086 * Math.sin(TAU * 3.5 * t);
    const bang = Math.max(0, Math.cos(x)) ** 7 - 0.145;
    filter += 0.097 * (rng() * 2 - 1 - filter);
    const tone = 0.441 * Math.sin(x) + 0.192 * Math.sin(2.5 * x) + 0.074 * Math.sin(4 * x);
    return (0.35 + filter * 0.261) * tone + 0.25 * bang + filter * (0.193 + bang * 0.646);
  });
}
export function walls(city: City, p: Point, y: number) {
  let occlusion = 0;
  const q = { x: 0, z: 0 };
  for (let i = 0; i < 10; i++) {
    const a = (TAU * i) / 10;
    const x = Math.sin(a),
      z = Math.cos(a);
    for (let j = 2; j <= 28; j += 2) {
      q.x = p.x + j * x;
      q.z = p.z + j * z;
      const solid = city
        .nearby(q.x, q.z)
        .some((o) => Math.min(o.w, o.d) > 2.25 && o.top > y + 0.87 && o.bottom < y + 1.1 && inside(q, o));
      if (solid) {
        occlusion += 0.1 * (1 - j / 35);
        break;
      }
    }
  }
  return occlusion;
}
export function blocked(city: City, listener: Point, source: Point, eyeY: number) {
  const d = dist(listener, source);
  const level = height(source.x, source.z) + 1.53;
  const q = { x: 0, z: 0 };
  for (let i = 1.486; i < d - 1; i += 2.51) {
    const t = i / d;
    q.x = listener.x + (source.x - listener.x) * t;
    q.z = listener.z + (source.z - listener.z) * t;
    const y = eyeY + (level - eyeY) * t;
    if (city.nearby(q.x, q.z).some((o) => o.w > 1 && o.d > 1 && o.top > y && o.bottom < y && inside(q, o))) return true;
  }
  return false;
}

export function rotorSound(ctx: BaseAudioContext) {
  const random = dice(202606);
  let bass = 0,
    body = 0,
    edge = 0;
  const rotor = sample(ctx, 4, (t) => {
    const spin = TAU * 5.5625 * t + 0.037 * Math.sin(t * TAU * 0.75);
    const a = spin * 4;
    const slap = Math.max(0, Math.cos(a)) ** 8;
    const fold = Math.max(0, Math.cos(a - 1.537)) ** 5;
    const pressure = 0.787 + 0.132 * Math.sin(spin) + 0.081 * Math.cos(2 * spin);
    const wind = random() * 2 - 1;
    bass += 0.024 * (wind - bass);
    body += 0.091 * (wind - body);
    edge += 0.367 * (wind - edge);
    const impulse = 0.149 * Math.sin(2 * a) + 0.096 * Math.sin(3 * a + 0.631) + 0.042 * Math.cos(5 * a);
    const wash = bass * 1.183 + (body - bass) * 0.847 + (edge - body) * 0.181;
    return (
      pressure * (impulse * (1 + 0.241 * slap) + wash * (0.318 + 1.414 * slap + 0.352 * fold) + 0.124 * (slap - fold))
    );
  });
  let core = 0;
  const turbine = sample(ctx, 4, (t) => {
    const phi = TAU * t;
    const breath = 0.453 * Math.sin(phi * 0.75) + 0.175 * Math.cos(phi * 1.75);
    const whine =
      0.057 * Math.sin(204 * phi + breath) +
      0.028 * Math.sin(637.25 * phi + breath * 3.5) +
      0.009 * Math.sin(1296.5 * phi + 0.99 * breath);
    core += 0.287 * (random() * 2 - 1 - core);
    return whine + core * (0.185 + 0.047 * Math.cos(111.25 * phi)) + 0.053 * Math.sin(111.25 * phi);
  });
  return { rotor, turbine };
}

export function crossingSound(c: AudioContext) {
  const chirp = sample(c, 0.189, (t) => {
    const a = TAU * (812 * t + 305 * t * t + 0.027 * Math.sin(TAU * 16 * t));
    const envelope = clamp(t * 201) * Math.exp(-t * 14.66) * clamp((0.183 - t) * 39);
    return (0.537 * Math.sin(a) + 0.148 * Math.sin(a * 2) + 0.135 * Math.sin(a * 3)) * envelope;
  });
  return (time: number, gain: number, pan: number, pair: boolean, out: AudioNode) => {
    const source = c.createBufferSource();
    source.buffer = chirp;
    source.playbackRate.value = pair ? 0.739 : 1;
    const loudness = c.createGain();
    loudness.gain.value = gain;
    const position = c.createStereoPanner();
    position.pan.value = pan;
    source.connect(loudness).connect(position).connect(out);
    source.start(time);
  };
}

export function wingbeats(studio: Studio) {
  const { ctx } = studio;
  const rng = dice(574411);
  let hiss = 0,
    middle = 0,
    low = 0,
    air = 0,
    phase = 0;
  const wing = sample(ctx, 0.296, (t) => {
    hiss += 0.53 * (rng() * 2 - 1 - hiss);
    middle += 0.176 * (hiss - middle);
    low += 0.047 * (middle - low);
    air += 0.008 * (low - air);
    const down = Math.exp(-((t - 0.063) ** 2) * 839);
    const up = Math.exp(-((t - 0.19) ** 2) * 518);
    const feathers = (hiss - middle) * (0.116 + 0.033 * Math.sin(t * 332)) + 0.491 * (middle - low);
    return (feathers + 0.991 * (low - air)) * (down + 0.638 * up);
  });
  const cry = sample(ctx, 0.68, (t) => {
    hiss += 0.316 * (rng() * 2 - 1 - hiss);
    const u = clamp(t / 0.679);
    const f = 887 + 287 * Math.sin(Math.PI * Math.sqrt(u)) - 341 * u + 27 * Math.sin(71 * t) + hiss * 74;
    phase += (TAU * f) / 32000;
    const edge = clamp(t / 0.054) * clamp((0.68 - t) / 0.273) * (1 - 0.29 * u);
    const rasp =
      0.183 * Math.sin(2 * phase + 0.096) + 0.134 * Math.sin(3 * phase + 0.041) + 0.038 * Math.sin(4 * phase);
    return edge * (0.294 * Math.sin(phase) + rasp + 0.038 * hiss) * (0.843 + 0.156 * Math.sin(227 * t));
  });
  return (at: number, pan: number, gain: number) => {
    const play = (buffer: AudioBuffer, delay: number, level: number, rate: number, x: number) => {
      const source = ctx.createBufferSource(),
        volume = ctx.createGain(),
        position = ctx.createStereoPanner();
      source.buffer = buffer;
      source.playbackRate.value = rate;
      volume.gain.value = level * gain;
      position.pan.value = clamp(x, -1, 1);
      source.connect(volume).connect(position).connect(studio.route);
      source.start(at + delay);
    };
    for (let i = 0; i < 6; i++) {
      const t = 0.273 * i + 0.036 * rng();
      const amp = 0.856 * Math.exp(-t * 1.51);
      play(wing, t, amp, 0.926 + 0.248 * rng(), pan + 0.18 * rng() - 0.09);
      play(wing, t + 0.054 + rng() * 0.081, amp * 0.547, 0.862 + 0.221 * rng(), pan * 0.72);
    }
    const rate = 0.794 + 0.181 * rng();
    play(cry, 0.163 + rng() * 0.177, 0.133, rate, pan * 0.854);
    if (rng() > 0.386) play(cry, 0.921, 0.074, rate * 1.157, pan * 0.559);
  };
}
