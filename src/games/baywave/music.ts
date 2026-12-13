import { dice } from "./map";
import type { Studio, Timbre } from "./studio";

export const stations = [
  { band: "Baywave FM", name: "Tangerine Drive", bpm: 106 },
  { band: "Night Line", name: "Last Sky Train", bpm: 118 },
  { band: "Pearl Radio", name: "Balcony Weather", bpm: 81 },
  { band: "Radio off", name: "City sounds", bpm: 0 },
  { band: "Side B FM", name: "First Call", bpm: 96 },
];
const chords = [
  [
    [31, 54, 57, 59, 62, 66],
    [33, 55, 59, 61, 64, 66],
    [30, 52, 57, 61, 64, 69],
    [35, 54, 57, 61, 62, 66],
    [28, 55, 59, 62, 66, 71],
    [33, 55, 59, 61, 64, 66],
    [38, 54, 57, 61, 64, 69],
    [38, 54, 60, 64, 69, 71],
    [31, 54, 57, 59, 62, 66],
    [32, 54, 59, 62, 65, 68],
    [33, 54, 57, 61, 64, 69],
    [35, 51, 57, 62, 66, 71],
    [28, 52, 55, 59, 62, 66],
    [30, 52, 57, 61, 64, 69],
    [31, 54, 57, 59, 62, 66],
    [33, 55, 59, 61, 64, 66],
  ],
  [
    [30, 54, 57, 61, 64, 68],
    [30, 54, 57, 61, 64, 71],
    [38, 54, 57, 61, 64, 69],
    [38, 52, 54, 57, 61, 64],
    [33, 52, 57, 59, 61, 64],
    [33, 52, 57, 61, 64, 69],
    [28, 52, 56, 59, 64, 68],
    [28, 52, 56, 59, 62, 66],
    [35, 54, 57, 61, 62, 66],
    [38, 54, 57, 61, 64, 69],
    [30, 54, 57, 61, 64, 68],
    [28, 52, 56, 59, 64, 68],
    [35, 54, 57, 61, 62, 66],
    [38, 54, 57, 61, 64, 69],
    [37, 52, 56, 59, 61, 64],
    [37, 53, 56, 59, 61, 68],
  ],
  [
    [36, 51, 55, 58, 62, 67],
    [29, 51, 55, 57, 60, 63],
    [34, 50, 53, 57, 60, 62],
    [31, 53, 56, 59, 62, 65],
    [36, 51, 55, 58, 62, 67],
    [29, 51, 55, 57, 60, 63],
    [34, 50, 53, 57, 60, 62],
    [34, 53, 56, 60, 62, 65],
    [39, 50, 53, 55, 58, 62],
    [32, 51, 55, 58, 60, 63],
    [38, 53, 57, 60, 62, 65],
    [31, 53, 57, 59, 62, 64],
    [36, 51, 55, 58, 62, 67],
    [29, 51, 55, 57, 60, 63],
    [34, 50, 53, 57, 60, 62],
    [31, 53, 56, 59, 62, 65],
  ],
];
type Phrase = [number, number, number][];
const coast: Phrase[] = [
  [
    [1, 74, 2],
    [3, 78, 2],
    [6, 81, 3],
    [10, 83, 3],
    [14, 81, 2],
  ],
  [
    [1, 78, 4],
    [6, 76, 2],
    [9, 73, 3],
    [13, 71, 2],
  ],
  [
    [0, 69, 3],
    [4, 73, 1.5],
    [6, 76, 4],
    [12, 78, 2],
    [15, 76, 1],
  ],
  [
    [1, 74, 5],
    [8, 73, 2],
    [10, 71, 4],
  ],
  [
    [0, 71, 2],
    [3, 74, 2],
    [6, 78, 3],
    [11, 76, 2],
    [14, 74, 1.5],
  ],
  [
    [1, 73, 3],
    [5, 71, 2],
    [7, 69, 4],
    [13, 64, 1.5],
    [15, 66, 1],
  ],
  [
    [1, 69, 5],
    [8, 73, 2],
    [11, 76, 3],
  ],
  [
    [0, 78, 4],
    [7, 76, 1],
    [9, 74, 2],
    [13, 72, 2],
  ],
  [
    [0, 71, 6],
    [8, 69, 2],
    [11, 71, 1.5],
    [13, 74, 3],
  ],
  [
    [0, 77, 4],
    [6, 74, 2],
    [9, 71, 1.5],
    [11, 74, 4],
  ],
  [
    [0, 73, 3],
    [5, 76, 2],
    [7, 78, 6],
  ],
  [
    [0, 75, 4],
    [5, 71, 2],
    [9, 69, 4],
  ],
  [
    [0, 67, 1],
    [2, 69, 1],
    [4, 71, 2],
    [6, 74, 6],
    [14, 71, 2],
  ],
  [
    [1, 69, 2],
    [4, 73, 2],
    [7, 76, 3],
    [12, 73, 3],
  ],
  [
    [0, 71, 6],
    [8, 74, 3],
    [12, 78, 1],
    [14, 81, 1],
  ],
  [
    [0, 83, 3],
    [5, 81, 4],
    [10, 76, 3],
    [14, 73, 2],
  ],
];
const night: Phrase[] = [
  [
    [0, 78, 7],
    [8, 76, 2],
    [11, 73, 5],
  ],
  [
    [3, 69, 3],
    [7, 71, 3],
    [11, 73, 2],
    [14, 76, 2],
  ],
  [
    [0, 78, 5],
    [7, 81, 5],
    [13, 76, 2],
  ],
  [
    [0, 74, 8],
    [11, 73, 3],
  ],
  [
    [0, 76, 7],
    [8, 73, 2],
    [11, 69, 4],
  ],
  [
    [3, 71, 2],
    [7, 73, 3],
    [11, 76, 2],
    [14, 81, 2],
  ],
  [
    [0, 80, 5],
    [6, 76, 2],
    [9, 71, 6],
  ],
  [
    [0, 68, 4],
    [6, 71, 2],
    [9, 76, 6],
  ],
];
const jazz: Phrase[] = [
  [
    [2, 67, 1],
    [4, 70, 2],
    [7, 74, 4],
    [12, 72, 1],
    [14, 70, 2],
  ],
  [
    [3, 69, 3],
    [7, 67, 3],
    [12, 63, 2],
  ],
  [
    [1, 62, 5],
    [8, 65, 2],
    [10, 69, 3],
  ],
  [
    [0, 68, 4],
    [6, 65, 3],
    [12, 62, 1],
    [14, 59, 2],
  ],
  [
    [1, 63, 5],
    [8, 67, 1],
    [10, 70, 2],
    [13, 74, 2],
  ],
  [
    [1, 75, 2],
    [4, 72, 3],
    [7, 69, 3],
    [13, 67, 2],
  ],
  [
    [0, 65, 4],
    [7, 62, 2],
    [10, 60, 3],
  ],
  [
    [0, 58, 5],
    [8, 62, 2],
    [11, 65, 2],
    [14, 68, 2],
  ],
];

const morning = [
  [35, 50, 54, 57, 61, 64],
  [31, 50, 54, 57, 59, 62],
  [38, 54, 57, 61, 64, 69],
  [33, 52, 55, 59, 62, 64],
  [35, 50, 54, 57, 61, 66],
  [30, 52, 57, 61, 64, 68],
  [28, 50, 55, 59, 62, 66],
  [33, 52, 55, 59, 61, 64],
  [31, 50, 54, 57, 59, 62],
  [33, 52, 55, 59, 61, 66],
  [30, 52, 57, 61, 64, 69],
  [35, 54, 57, 61, 62, 66],
  [28, 50, 54, 55, 59, 62],
  [31, 50, 54, 57, 59, 62],
  [33, 52, 55, 59, 62, 64],
  [38, 54, 57, 61, 64, 69],
];
const call: Phrase[] = [
  [
    [0, 78, 6],
    [7, 76, 2],
    [10, 73, 4],
    [14, 71, 2],
  ],
  [
    [2, 69, 4],
    [7, 71, 3],
    [12, 74, 5],
  ],
  [
    [3, 73, 2],
    [6, 69, 4],
    [10, 66, 2],
    [13, 64, 3],
  ],
  [
    [0, 62, 8],
    [9, 64, 3],
    [13, 69, 4],
  ],
  [
    [1, 71, 4],
    [5, 73, 3],
    [10, 78, 6],
  ],
  [
    [0, 76, 3],
    [6, 73, 2],
    [9, 69, 4],
    [13, 66, 3],
  ],
  [
    [0, 67, 6],
    [7, 71, 4],
    [11, 74, 2],
    [14, 78, 3],
  ],
  [
    [2, 76, 8],
    [11, 73, 3],
    [14, 69, 1.9],
  ],
];
export const sideBStation = 4;

export class Music {
  private index = 0;
  private step = 0;
  private origin = 0;
  private length = 1;
  private rand = dice(914);
  energy = 0.25;
  constructor(readonly studio: Studio) {}
  get clock() {
    return { now: this.studio.ctx.currentTime, origin: this.origin, length: this.length };
  }
  tune(i: number) {
    this.studio.stopMusic();
    this.index = i;
    this.step = 0;
    this.origin = this.studio.ctx.currentTime + 0.073;
    this.length = (60 / (stations[i].bpm || 106)) * 0.25;
    this.rand = dice(52 + i);
    this.studio.delay(this.length * 4);
    this.tick();
  }
  tick(horizon = 0.218) {
    if (this.index === 3) return;
    const now = this.studio.ctx.currentTime;
    const s = this.length;
    if (this.origin + this.step * s < now - 0.31) this.step = Math.ceil((now - this.origin) / s);
    while (this.origin + this.step * s < now + horizon) {
      const t = this.origin + this.step * s;
      if (this.index === sideBStation) this.afterHours(this.step, t);
      else {
        const swing = [0.078, 0.014, 0.239][this.index] * s;
        this.schedule(this.step, t + (this.step % 2 === 1 ? swing : 0));
      }
      this.step++;
    }
  }
  private afterHours(step: number, t: number) {
    const bar = Math.floor(step / 16) % 64,
      p = step % 16;
    const phase = Math.floor(bar / 8);
    const row = bar % 16,
      h = morning[row],
      now = h[0],
      next = morning[(row + 1) % 16][0];
    const offset = p % 2 ? this.length * 0.145 : 0;
    const tempo = this.length,
      time = t + offset;
    const breathing = phase === 0 || phase === 4 || (phase === 7 && row >= 12);
    const broad = phase === 2 || phase === 3 || phase === 6;
    const note = (id: Timbre, n: number, length: number, gain: number, pan = 0, fx = 1, delay = 0) => {
      this.studio.note(id, n, time + delay, tempo * length, gain * (0.869 + 0.199 * this.rand()), pan, fx);
    };
    if (!p) {
      for (let i = 1; i < 6; i++) {
        const pan = (i % 2 ? -1 : 1) * (0.181 + i * 0.074);
        if (i % 2) note("mist", h[i], 17, 0.101, pan, 1, 0.014 * i);
        note("ep", h[i], 8 + i, 0.096, -pan, 1, 0.021 * i);
      }
      note("bass", now, breathing ? 10 : 5, 0.239, 0, 0);
    }
    if (!breathing) {
      if ([6, 10, 14].includes(p))
        note("bass", p === 6 ? now + 7 : p === 14 ? next + 12 : now, 2.81, p === 10 ? 0.22 : 0.154, 0, 0);
      if ([0, 6, 10].includes(p)) this.studio.hit("kick", time, p === 0 ? 0.411 : 0.332, 0, 0.891);
      if (p === 4 || p === 12) {
        this.studio.hit("rim", time + 0.013, 0.191, 0.181, 1.162, 1);
        if (broad) this.studio.hit("snare", time, 0.129, -0.176, 0.821);
      }
      if (p % 4 === 2) this.studio.hit(p === 14 && bar % 2 ? "open" : "hat", time, 0.052, -0.392, 0.844, 1);
      if (p % 2 === 1)
        this.studio.hit("shake", time + 0.028, 0.029 + 0.019 * this.energy, 0.443, 0.981 + 0.13 * this.rand());
      if (row % 4 === 3 && p === 15) this.studio.hit("tom", time, 0.137, -0.37, 0.858);
      if (p === 3 || p === 7 || p === 11) {
        note("pluck", h[1 + ((bar + p) % 4)], 1.121, 0.107, 0.524, 1);
        note("pluck", h[3 + ((bar + p) % 3)], 0.93, 0.067, 0.616, 1, 0.011);
      }
    }
    if (p === 0 || p === 8) note("swell", h[p === 8 ? 5 : 3], 8.441, 0.112, p === 8 ? 0.67 : -0.67, 2);
    if (phase === 4 || (row === 15 && phase === 7)) {
      if ([0, 5, 8, 11, 14].includes(p))
        note("bell", h[1 + ((p + row) % 5)] + 12, 5.147, 0.059, Math.sin(p * 2.7) * 0.57, 2);
      return;
    }
    const melody = phase % 2 ? coast[row] : call[row % 8];
    for (const [start, n, len] of melody) {
      if (p !== start) continue;
      note(broad ? "vibes" : "glass", n, len + 0.774, 0.148, -0.056, 2);
      if (broad) note("glass", n - 12, len + 1.8, 0.135, 0.23, 1, 0.037);
      if (len > 3) note("bell", n + 12, 3.53, 0.03, 0.349, 1, 0.117);
    }
  }
  private schedule(step: number, time: number) {
    const studio = this.studio;
    const bar = Math.floor(step / 16) % 64;
    const p = step % 16;
    const section = Math.floor(bar / 8);
    const bridge = section === 2 || section === 5;
    const m = (bar % 8) + (bridge ? 8 : 0);
    const syn = this.index === 1,
      jazzy = this.index === 2;
    const intro = section === 0 && bar % 8 < 4;
    const quiet = section === 4 || (section === 7 && bar % 8 >= 4);
    const chorus = section === 1 || section === 3 || section === 6;
    const chord = chords[this.index][m];
    const root = chord[0];
    const l = this.length;
    const roll = bar % 8 === 7;
    const r = this.rand;
    const play = (id: Timbre, n: number, length: number, volume: number, pan = 0, echo = 1, d = 0) => {
      studio.note(id, n, time + d, l * length, volume * (0.9 + r() * 0.131), pan, echo);
    };
    const drums = !quiet || bar % 8 > 5;
    if (drums) {
      const kick = syn ? [0, 4, 8, 12] : jazzy ? [0, 6, 10] : bar % 2 ? [0, 6, 8, 11] : [0, 3, 8, 10];
      if (kick.includes(p) && (!intro || p % 4 === 0 || bar > 0)) studio.hit("kick", time, jazzy ? 0.37 : 0.462);
      if (p === 4 || p === 12) {
        if (jazzy || intro) studio.hit("rim", time + 0.013, 0.227, -0.14, 0.896, 1);
        else {
          studio.hit("snare", time, 0.243, -0.053, syn ? 0.92 : 1.09);
          studio.hit("clap", time + 0.009, 0.153, 0.128, 0.945, 1);
        }
      }
      if (roll && !jazzy && p > 11 && p % 2 === 1)
        studio.hit(p === 13 ? "snare" : "tom", time, 0.131, 0.243, 1.38 - 0.062 * (p - 11));
      else if ((p === 3 || p === 10) && bar % 2 && r() < 0.431) studio.hit("snare", time + 0.008, 0.042, -0.175, 1.113);
      if (p % 2 === 0 && (!intro || p % 4 === 2))
        studio.hit(
          (p === 14 && bar % 2) || (syn && p % 4 === 2) ? "open" : "hat",
          time + 0.009,
          p % 4 === 0 ? 0.044 : 0.075,
          -0.34,
          0.928 + 0.139 * r(),
        );
      if (p % 2 === 1 && !intro && (!jazzy || p === 7))
        studio.hit("shake", time + 0.014, 0.029 + this.energy * 0.029, 0.447, 1.039 + r() * 0.183);
      if (bar % 8 === 0 && p === 0) studio.hit("crash", time, 0.124, 0.186, 0.966, 1);
    } else if (p % 4 === 2) studio.hit("hat", time, 0.049, -0.216, 0.82, 1);
    const nextRoot = chords[this.index][(m + 1) % 16][0];
    if (quiet) {
      if (p === 0 || p === 10) play("bass", p === 0 ? root : root + 12, p === 0 ? 8 : 4, 0.213, 0, 0);
    } else if (syn) {
      if (p % 2 === 0 || (roll && p === 15))
        play("bass", root + (p % 8 === 6 ? 12 : 0), p % 4 === 0 ? 1.37 : 1.93, p % 4 === 0 ? 0.166 : 0.293, 0, 0);
    } else if (jazzy) {
      if ([0, 6, 9, 14].includes(p))
        play("bass", p === 14 ? nextRoot - 1 : p === 6 ? root + 7 : root, p === 0 ? 5.7 : 2.47, 0.278, 0, 0, 0.012);
    } else {
      const hits = bar % 2 ? [0, 3, 6, 8, 11, 14] : [0, 3, 6, 8, 10, 14];
      const notes = [root, root + 12, root + 7, root, root + 12, nextRoot + (root > nextRoot ? 1 : -1)];
      const i = hits.indexOf(p);
      if (i >= 0) play("bass", notes[i], [2.84, 1.37, 1.74, 2, 2.087, 1.46][i], i === 0 ? 0.335 : 0.274, 0, 0);
    }
    if (p === 0 && (syn || chorus || quiet || bridge)) {
      for (let i = 1; i <= 4; i++) play("mist", chord[i], 18, 0.078, i % 2 ? -0.48 : 0.479, 1, i * 0.009);
    }
    const hits = quiet ? [0, 9] : jazzy ? [0, 7, 10] : syn ? [2, 6, 10, 14] : bar % 2 ? [0, 6, 11] : [0, 3, 7, 10, 14];
    if (hits.includes(p)) {
      for (let j = 1; j < chord.length; j++) {
        if (p > 0 && j === 1) continue;
        const level = syn ? 0.045 : p === 0 ? 0.121 : 0.074;
        const length = p === 0 ? (quiet ? 11 : jazzy ? 7 : 4.27) : syn ? 2.37 : jazzy ? 3.8 : 1.92;
        play(
          syn ? "wave" : "ep",
          chord[j] + (syn && p === 14 && j === 2 ? 12 : 0),
          length,
          level,
          (j - 3) * 0.114,
          1,
          0.008 * j + r() * 0.009,
        );
      }
    }
    if (!quiet && !jazzy && ([2, 5, 8, 13].includes(p) || (chorus && p === 15))) {
      const index = 2 + ((bar + Math.floor(p / 3)) % 4);
      play(
        "pluck",
        chord[index] + (index < 4 ? 12 : 0),
        1.57,
        (syn ? 0.073 : 0.071) + 0.047 * this.energy,
        0.391,
        p === 13 ? 2 : 1,
        0.012,
      );
      if (!syn) play("pluck", chord[2 + (index % 3)], 1.31, 0.067, -0.47, 0, 0.023);
    }
    const phrase = [coast, night, jazz][this.index][syn || jazzy ? bar % 8 : m];
    if ((section === 2 && this.index > 0) || (section === 5 && this.index > 0) || (quiet && bar % 8 < 4)) {
      if ([2, 7, 10, 14].includes(p)) {
        const i = 1 + ((p + bar) % 5);
        play("vibes", chord[i] + (i < 4 ? 12 : 0), 4.66, 0.089, -0.21, 2);
      }
    } else {
      for (const [when, note, duration] of phrase) {
        if (when !== p) continue;
        const lead = jazzy ? "vibes" : syn ? "wave" : intro || bridge ? "ep" : "lead";
        play(lead, note, duration + 0.385, lead === "ep" ? 0.161 : 0.136, 0.047, 2, 0.008);
        if (chorus && !jazzy) {
          play("vibes", note - 12, duration + 0.39, 0.117, -0.253, 1, 0.023);
          if (duration > 3) play("bell", note, 4, 0.052, 0.34, 1, 0.013);
        }
      }
    }
  }
}
