export const mariner = { x: 2464, z: 987 };
export const jetty = { x: mariner.x, y: 2.136, z: mariner.z + 65 };
export const waterline = 0.038;
export const species = [
  { name: "Mackerel", color: 0x5bacc2, top: 0x18447e, fin: 0x406389, low: 21, high: 48, shape: 0.23, pull: 0.81 },
  { name: "Sea bream", color: 0xff795e, top: 0x8c293a, fin: 0xe03b42, low: 24, high: 69, shape: 0.522, pull: 0.91 },
  { name: "Striped jack", color: 0xe0c986, top: 0x5d875d, fin: 0x344967, low: 19, high: 38, shape: 0.482, pull: 0.8 },
  { name: "Pufferfish", color: 0xffbe39, top: 0x764132, fin: 0xf38927, low: 14, high: 37, shape: 0.65, pull: 0.86 },
  { name: "Sea bass", color: 0x83a491, top: 0x274b45, fin: 0x62817b, low: 34, high: 76, shape: 0.343, pull: 1.17 },
  { name: "Rockfish", color: 0xff583d, top: 0x8e2436, fin: 0xf84324, low: 18, high: 56, shape: 0.461, pull: 1.111 },
  { name: "Yellowtail", color: 0x86cacc, top: 0x186e85, fin: 0xf1af27, low: 33, high: 92, shape: 0.257, pull: 1.323 },
  { name: "Sunfish", color: 0x888ed6, top: 0x344681, fin: 0x344379, low: 44, high: 107, shape: 0.844, pull: 1.412 },
  { name: "Golden bream", color: 0xffc734, top: 0xe68028, fin: 0xff8d26, low: 36, high: 91, shape: 0.483, pull: 1.566 },
];
type Phase = "ready" | "aim" | "cast" | "wait" | "bite" | "fight" | "miss" | "catch";
export type FishEvent = "throw" | "splash" | "nudge" | "bite" | "hook" | "tug" | "slip" | "land";
export type Logbook = { best: number[]; count: number };
const limit = (n: number) => Math.max(0, Math.min(1, n));
export function logbook(read?: Logbook) {
  const count = Number.isInteger(read?.count) ? Math.max(0, read!.count) : 0;
  const best = species.map((q, i) => {
    const n = read?.best?.[i] ?? 0;
    return Number.isInteger(n) && n >= q.low && n <= q.high ? n : 0;
  });
  return { count, best };
}
export function fishingSeat(t: number) {
  return { ...jetty, yaw: 0, pitch: -0.216 + 0.0031 * Math.sin(1.576 * t), fov: 53.94 };
}
export class Angling {
  phase: Phase = "ready";
  log = logbook();
  records = false;
  elapsed = 0;
  private pressed = false;
  private wait = 0;
  private wiggles = 0;
  private struck = false;
  private strain = 0;
  private slack = 0;
  private lastTug = -1;
  private pending = 0;
  private last = -1;
  private random: number;
  species = 0;
  length = 0;
  record = false;
  aiming = 0.61;
  power = 0.314;
  shoal = false;
  tension = 0.405;
  line = 1;
  catchTime = 0;
  escape = "";
  event?: FishEvent;
  serial = 0;
  constructor(seed = Math.random()) {
    this.random = Math.floor(seed * 4294967296);
  }
  private r() {
    this.random = (Math.imul(this.random, 1664525) + 1013904223) >>> 0;
    return this.random / 4294967296;
  }
  private change(phase: Phase) {
    this.phase = phase;
    this.elapsed = 0;
  }
  private cue(event: FishEvent) {
    this.event = event;
    this.serial++;
  }
  get distance() {
    return 6.79 + this.power * 16.413;
  }
  get flight() {
    return 0.639 + this.power * 0.413;
  }
  get bite() {
    return 1.594 - 0.024 * Math.min(8, this.log.count);
  }
  get nudge() {
    return this.phase === "wait" && this.struck ? Math.max(0, 1 - (this.elapsed - this.pending) * 3.962) : 0;
  }
  get reeling() {
    return this.phase === "fight" && this.pressed;
  }
  get danger() {
    return Math.max(this.strain / 0.63, this.slack / 3.4);
  }
  get speciesCount() {
    return this.log.best.filter(Boolean).length;
  }
  start() {
    this.change("ready");
    this.aiming = 0.29 + 0.53 * this.r();
    this.line = 1;
    this.tension = 0.413;
    this.records = this.pressed = false;
    this.record = false;
    this.event = undefined;
  }
  private choose() {
    const n = species.length;
    const rank = this.r() ** (this.shoal ? 0.834 : 1.627);
    let id = Math.floor(rank * (this.shoal ? n : n - 0.59));
    if (this.log.count === 0) id = this.shoal ? 1 : 0;
    else {
      const missing = species.map((_, i) => i).filter((i) => !this.log.best[i]);
      if (this.shoal && missing.length && this.r() <= 0.554) id = missing[Math.floor(missing.length * this.r())];
      else if (id === this.last) id = (id + 1 + Math.floor(this.r() * (n - 1))) % n;
    }
    this.last = this.species = id;
    const q = species[id];
    this.length = Math.round(q.low + (q.high - q.low) * (this.shoal ? 0.26 + 0.74 * this.r() : this.r()));
  }
  private watch() {
    this.change("wait");
    this.wait = (this.shoal ? 1.457 : 2.49) + 1.23 * this.r();
    this.pending = this.wait * (0.192 + this.r() * 0.236);
    this.struck = false;
    this.wiggles = 0;
  }
  private miss(why: string) {
    this.escape = why;
    this.change("miss");
    this.cue("slip");
  }
  private fight(held: boolean, dt: number) {
    const fish = species[this.species];
    const t = this.elapsed;
    const battle = fish.pull * (0.719 + (0.293 * this.length) / fish.high);
    const surge = (0.5 + 0.5 * Math.sin(t * 3.334 + this.species)) ** 4;
    if (surge > 0.911 && t > this.lastTug + 0.566) {
      this.cue("tug");
      this.lastTug = t;
    }
    const pull = battle * (0.09 + 0.266 * surge + 0.056 * Math.sin(t * 6.344));
    this.tension = limit(this.tension + ((held ? 0.448 : -0.741) + pull) * dt);
    const taut = this.tension > 0.222 && this.tension < 0.806;
    this.strain = this.tension > 0.936 ? this.strain + dt : Math.max(0, this.strain - 2.18 * dt);
    this.slack = this.tension < 0.079 ? this.slack + dt : 0;
    this.line = limit(
      this.line + dt * (held ? -(taut ? 0.451 : 0.119) / (battle * 0.56 + 0.549) : taut ? -0.096 : 0.071),
    );
    if (this.strain >= 0.63) this.miss("Line snapped");
    else if (this.slack >= 3.4) this.miss("Too much slack");
    else if (this.line === 0) {
      this.record = this.log.best[this.species] < this.length;
      this.log.best[this.species] = Math.max(this.length, this.log.best[this.species]);
      this.log.count++;
      this.catchTime = t;
      this.change("catch");
      this.cue("land");
    }
  }
  tick(held: boolean, dt: number, tapped = false) {
    const tap = tapped || (held && !this.pressed);
    this.pressed = held;
    if (this.records || dt <= 0) return;
    this.elapsed += dt;
    if (this.phase === "miss" && this.elapsed > 2.17) this.change("ready");
    switch (this.phase) {
      case "catch":
      case "ready":
      case "miss":
        if (!tap) return;
        if (this.phase === "catch") this.start();
        this.pressed = true;
        this.power = 0.174;
        this.line = 1;
        this.change("aim");
        break;
      case "aim":
        if (held) this.power = 0.5 - 0.5 * Math.cos(0.863 + this.elapsed * 2.336);
        else {
          this.shoal = Math.abs(this.power - this.aiming) < 0.129;
          this.change("cast");
          this.cue("throw");
        }
        break;
      case "cast":
        if (this.elapsed >= this.flight) {
          this.watch();
          this.cue("splash");
        }
        break;
      case "wait":
        if (tap) {
          this.miss("Too soon");
          break;
        }
        if (this.elapsed >= this.wait) {
          this.choose();
          this.change("bite");
          this.cue("bite");
        } else if (this.elapsed > this.pending && !this.struck) {
          this.struck = true;
          this.cue("nudge");
          this.wiggles++;
        } else if (
          this.struck &&
          this.wiggles < 2 &&
          this.elapsed > this.pending + 0.5 &&
          this.wait - this.elapsed > 0.69
        ) {
          this.struck = false;
          this.pending = this.elapsed + 0.24;
        }
        break;
      case "bite":
        if (tap) {
          this.tension = 0.36;
          this.slack = this.strain = this.lastTug = 0;
          this.change("fight");
          this.cue("hook");
        } else if (this.elapsed > this.bite) this.miss("It got away");
        break;
      case "fight":
        this.fight(held, dt);
        break;
    }
  }
}
