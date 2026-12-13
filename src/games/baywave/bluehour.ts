export const brassRoom = { x: 1760, z: 1324 };
export const songLength = 32;
export const beat = 0.5;
export const jazzViews = ["Front row", "Saxophone", "Keys", "Bass", "Drums", "Balcony"];
export const jazzTitle = "Harbor After Dark";
type Measure = {
  bass: number[];
  chord: number[][];
  phrase: number[];
  reply: number[];
};
export const chorus: Measure[] = [
  { bass: [34, 38, 41, 44], chord: [[57, 60, 62, 65]], phrase: [0, 62, 4, 5, 65, 1, 6, 67, 5], reply: [0, 70, 6, 74] },
  {
    bass: [45, 43, 40, 37],
    chord: [[55, 58, 61, 65]],
    phrase: [2, 65, 1, 3, 64, 2, 5, 61, 1, 6, 60, 4, 11, 57, 1],
    reply: [3, 73, 9, 76],
  },
  {
    bass: [38, 41, 45, 42],
    chord: [[53, 57, 60, 64]],
    phrase: [0, 60, 2, 3, 62, 4, 9, 57, 3],
    reply: [0, 72, 3, 69, 9, 65],
  },
  {
    bass: [41, 44, 46, 38],
    chord: [
      [56, 60, 63, 67],
      [56, 60, 62, 67],
    ],
    phrase: [0, 56, 2, 2, 60, 3, 5, 63, 1, 6, 62, 5],
    reply: [3, 75, 6, 74, 9, 79],
  },
  {
    bass: [39, 43, 46, 38],
    chord: [[55, 58, 62, 65]],
    phrase: [0, 67, 5, 6, 65, 2, 9, 63, 3],
    reply: [0, 79, 6, 74, 9, 70],
  },
  { bass: [40, 43, 46, 37], chord: [[55, 58, 61, 64]], phrase: [0, 61, 2, 3, 58, 4, 9, 55, 3], reply: [0, 76, 6, 73] },
  {
    bass: [38, 41, 43, 47],
    chord: [
      [53, 58, 60, 62],
      [53, 56, 59, 62],
    ],
    phrase: [0, 53, 3, 5, 58, 1, 6, 59, 3, 9, 62, 2],
    reply: [0, 70, 3, 74, 8, 77],
  },
  {
    bass: [36, 39, 41, 45],
    chord: [
      [51, 55, 58, 62],
      [51, 55, 57, 62],
    ],
    phrase: [0, 63, 4, 5, 62, 1, 6, 60, 2, 9, 57, 2],
    reply: [0, 75, 6, 69, 9, 72],
  },
  {
    bass: [46, 45, 43, 41],
    chord: [[53, 57, 60, 62]],
    phrase: [0, 58, 5, 6, 53, 3, 11, 57, 1],
    reply: [0, 70, 5, 74, 9, 77],
  },
  {
    bass: [40, 43, 45, 37],
    chord: [
      [55, 58, 62, 65],
      [55, 58, 61, 65],
    ],
    phrase: [0, 58, 3, 3, 62, 2, 5, 65, 1, 6, 64, 3, 9, 61, 2],
    reply: [0, 76, 3, 79, 6, 76],
  },
  {
    bass: [38, 45, 43, 47],
    chord: [
      [53, 57, 60, 64],
      [53, 59, 63, 68],
    ],
    phrase: [0, 62, 3, 3, 65, 3, 6, 68, 4, 11, 67, 1],
    reply: [0, 77, 5, 72, 9, 71],
  },
  {
    bass: [36, 39, 43, 37],
    chord: [[51, 55, 58, 62]],
    phrase: [0, 67, 3, 3, 63, 2, 5, 62, 1, 6, 60, 5],
    reply: [0, 70, 3, 75, 8, 79],
  },
  {
    bass: [34, 38, 41, 40],
    chord: [[57, 60, 62, 65]],
    phrase: [2, 62, 1, 3, 65, 2, 5, 67, 1, 6, 69, 3, 9, 70, 3],
    reply: [0, 74, 6, 77, 9, 81],
  },
  {
    bass: [39, 43, 40, 37],
    chord: [
      [55, 58, 62, 65],
      [55, 58, 61, 64],
    ],
    phrase: [0, 67, 3, 3, 65, 2, 6, 64, 3, 9, 61, 2],
    reply: [0, 79, 3, 77, 6, 76, 9, 73],
  },
  {
    bass: [38, 43, 36, 41],
    chord: [
      [53, 58, 60, 62],
      [51, 55, 57, 62],
    ],
    phrase: [0, 62, 4, 5, 59, 1, 6, 60, 2, 9, 57, 2],
    reply: [0, 70, 5, 74, 9, 69],
  },
  {
    bass: [34, 41, 38, 33],
    chord: [
      [55, 58, 60, 62, 65],
      [51, 57, 61, 66],
    ],
    phrase: [0, 58, 7, 9, 53, 2],
    reply: [0, 70, 3, 74, 6, 79, 9, 77],
  },
];
export const shellBeats = [0, 3, 5, 6, 9, 11];
export function split(tick: number) {
  return Math.floor(tick / 3) * beat + [0, 0.154, 0.317][tick % 3];
}
export const compPattern = [
  [0, 5, 9],
  [2, 6, 11],
  [0, 3, 8],
  [2, 6, 9],
];
export function positionInSong(t: number) {
  const time = ((t % songLength) + songLength) % songLength;
  const bar = Math.floor(time * 0.5) % chorus.length;
  const beat = time * 2;
  const dt = time - bar * 2;
  return { bar, beat, dt, measure: chorus[bar] };
}
export function soloAt(t: number) {
  const { measure, dt } = positionInSong(t);
  const melody = measure.phrase;
  let i = 0;
  while (i + 3 < melody.length && split(melody[i + 3]) < dt) i += 3;
  const age = dt - split(melody[i]);
  return { age, key: melody[i + 1], active: age >= 0 && age < melody[i + 2] / 6 };
}

type Cue = { at: number; lane: number; key: number; grade: number };
export type Recap = { best: number; shows: number; chain: number };
export const solos = chorus.reduce((n, m) => n + m.reply.length / 2, 0);
export function recap(q?: Recap): Recap {
  const natural = (n = 0) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  return {
    best: Math.min(10000, natural(q?.best)),
    shows: natural(q?.shows),
    chain: Math.min(solos, natural(q?.chain)),
  };
}
export function nickname(n: number) {
  return n === 10000
    ? "Flawless"
    : n >= 9270
      ? "Standing ovation"
      : n >= 8100
        ? "Encore!"
        : n >= 6200
          ? "In the groove"
          : n >= 3800
            ? "Finding the beat"
            : "Sound check";
}
const limit = 0.201;
export const leadTime = 1.519;
export class JazzSet {
  private reference?: number;
  private hold = false;
  private epoch = 0;
  private penalty = 0;
  readonly cues: Cue[] = [];
  readonly strikes = [-5, -5, -5];
  phase: "listen" | "play" | "result" = "listen";
  time = 0;
  shift = 0;
  feedback = "";
  event = -10;
  good = 0;
  made = 0;
  points = 0;
  combo = 0;
  longest = 0;
  improved = false;
  record = recap();
  get playing() {
    return this.phase === "play";
  }
  get score() {
    return Math.round((1e4 * Math.max(0, this.points - this.penalty)) / solos);
  }
  get progress() {
    return Math.min(1, Math.max(0, this.elapsed / songLength));
  }
  get elapsed() {
    return this.time - this.epoch;
  }
  start() {
    this.phase = "listen";
    this.shift = this.time = 0;
    this.reference = undefined;
    this.hold = false;
    this.strikes.fill(-5);
    this.cues.length = 0;
  }
  pause() {
    this.hold = true;
  }
  join() {
    if (this.playing) return;
    this.phase = "play";
    this.epoch = Math.ceil((this.time + 1.52) * 0.5) * 2;
    this.cues.length = 0;
    this.improved = false;
    this.combo = this.longest = this.points = this.good = this.made = this.penalty = 0;
    this.feedback = "";
    this.event = -5;
    this.strikes.fill(-5);
    for (let i = 0; i < chorus.length; i++) {
      const bar = this.epoch + i * 2;
      const { reply } = chorus[(this.epoch * 0.5 + i) % chorus.length];
      const order = Array.from(new Set(reply.filter((_, j) => j % 2 === 1))).sort((a, b) => a - b);
      for (let j = 0; j < reply.length; j += 2) {
        const key = reply[j + 1];
        const lane = Math.round((2 * order.indexOf(key)) / Math.max(1, order.length - 1));
        this.cues.push({ at: bar + split(reply[j]), key, lane, grade: 0 });
      }
    }
  }
  update(clock: number) {
    if (this.reference !== undefined) {
      const diff = clock - this.reference;
      if (this.hold || diff > 0.492 || diff < 0) this.shift -= diff;
    }
    this.reference = clock;
    this.hold = false;
    this.time = clock + this.shift;
    if (!this.playing) return;
    for (const q of this.cues)
      if (!q.grade && this.time > q.at + limit) {
        q.grade = -1;
        this.combo = 0;
        this.feedback = "Miss";
        this.event = this.time;
      }
    if (this.elapsed >= songLength + 0.11) {
      this.phase = "result";
      this.improved = this.score > this.record.best;
      this.record.shows++;
      this.record.best = Math.max(this.score, this.record.best);
      this.record.chain = Math.max(this.longest, this.record.chain);
    }
  }
  strike(lane: number, clock: number) {
    if (!this.playing) return;
    const now = clock + this.shift;
    const hits = this.strikes;
    if (now - hits[lane] < 0.079) return;
    hits[lane] = now;
    this.event = now;
    let target: Cue | undefined,
      d = limit;
    for (const q of this.cues) {
      const delta = Math.abs(now - q.at);
      if (q.grade === 0 && q.lane === lane && delta <= d) {
        d = delta;
        target = q;
      }
    }
    if (target) {
      target.grade = d <= 0.081 ? 3 : d <= 0.143 ? 2 : 1;
      this.feedback = ["", "Close", "Great", "Perfect"][target.grade];
      this.points += [0, 0.472, 0.792, 1][target.grade];
      this.made++;
      if (target.grade === 3) this.good++;
      this.longest = Math.max(this.longest, ++this.combo);
      return { key: target.key, volume: 0.413 + target.grade * 0.053, pan: (lane - 1) * 0.317 };
    }
    const { measure, dt } = positionInSong(now);
    const chord = measure.chord[dt < 1 ? 0 : measure.chord.length - 1];
    if (now >= this.epoch - limit) {
      this.feedback = "Off beat";
      this.combo = 0;
      this.penalty += 0.343;
    }
    return { key: chord[lane] + 12, volume: 0.222, pan: (lane - 1) * 0.374 };
  }
}
export const jazzOrigin = { x: brassRoom.x, y: 1.117, z: brassRoom.z - 2 };
export function jazzSeat(t: number, index = 0) {
  const w = Math.sin(t * 0.3327),
    s = Math.sin(t * 0.5213),
    j = Math.cos(0.2829 * t);
  const frame = (x: number, y: number, z: number, u: number, v: number, d: number, fov: number) => {
    const yaw = Math.atan2(u - x, z - d);
    const pitch = Math.atan2(v - y, Math.hypot(u - x, z - d));
    return { x: jazzOrigin.x + x, y: jazzOrigin.y + y, z: jazzOrigin.z + z, yaw, pitch, fov };
  };
  switch (index) {
    case 1:
      return frame(0.98 + j * 0.19, 1.41 + s * 0.041, 2.81, -0.422, 1.126, 0.096, 43.45);
    case 2:
      return frame(-4.701 - 0.36 * j, 1.932 + 0.132 * s, 0.159, -3.831, 0.921, -1.718, 48.77);
    case 3:
      return frame(1.753 + 0.218 * w, 1.247, 1.156, 3.893, 1.078, -1.424, 41.827);
    case 4:
      return frame(-0.782 + 0.227 * s, 2.014 + 0.048 * j, -1.752, 0.879, 1.144, -3.742, 42.78);
    case 5:
      return frame(5.944 + 0.322 * s, 5.828, 11.933 + j * 0.516, 0, 1.183, 0, 55.473);
    default:
      return frame(-0.37 + 0.39 * w, 1.472 + Math.sin(t * 0.317) * 0.089, 8.843 + 0.187 * j, 0, 1.545, -0.261, 48.623);
  }
}
