import type { WebGLRenderer } from "three";
import { wrap } from "../map";
import type { Settings } from "../simulation";
import { Viewfinder, type Splice } from "./camera";
import { Hands } from "./hands";
import { Undertone } from "./undertone";
import { type Entry, type Reel, type Memory, enter, heard, titles } from "./memory";
import { type Listener, Stage, blend, fade } from "./stage";
import { expose, visitFilm } from "./film";
import { Album, printStill } from "./album";
import { mail } from "./postage";
import { develop } from "./reels";

type Destination = { room: Reel | "wake"; via: string };
type Options = {
  root: HTMLElement;
  canvas: HTMLCanvasElement;
  renderer: WebGLRenderer;
  memory: Memory;
  first: Entry;
  settings: Settings;
  audio?: AudioContext;
  tapes: ReadonlySet<number>;
  recording: (id: number) => AudioBuffer | undefined;
  save: () => void;
  wake: () => void;
  mute: () => void;
};
const { cos, sin, max, min, round } = Math;
const two = (n: number) => String(Math.floor(n)).padStart(2, "0");

export class Dream {
  private eye: Viewfinder;
  private sound?: Undertone;
  private abort = new AbortController();
  private hands: Hands;
  private album: Album;
  private state: Listener;
  private hint = "";
  private until = 0;
  private photograph = false;
  private forward = 0;
  private frozenWidth = 0;
  private frozenHeight = 0;
  private lastFrame = 0;
  private slow = 0;
  private fast = 0;
  private economize = false;
  private turn = 0;
  private lateral = 0;
  private foot = 0;
  private scene!: Stage;
  private next?: Destination;
  private transition = 0.003;
  private since = 0;
  private paused = false;
  private moving = true;
  private cooldown = 0;
  private disposed = false;
  private readonly name: HTMLElement;
  private readonly prompt: HTMLElement;
  private readonly title: HTMLElement;
  private readonly portrait: HTMLElement;
  private readonly hintNode: HTMLElement;
  private readonly veil: HTMLElement;
  private readonly compact: boolean;
  private splice: Splice = { black: 1, slip: 0, gain: 0, beat: 0, motion: 1 };
  private node(name: string) {
    return this.opts.root.querySelector<HTMLElement>("#b-" + name)!;
  }
  constructor(readonly opts: Options) {
    this.state = {
      p: { x: 0, y: 1.641, z: 0, yaw: 0, pitch: 0, step: 0, pace: 0, lean: 0, fov: 68 },
      age: 0,
      t: 0,
      dt: 0,
      focus: 0,
      move: 0,
      motion: 1,
      beckon: false,
      cut: (to, via) => this.cut(to, via),
      sound: (...args) => this.sound?.sound(...args),
      hear: (id) => this.hear(id),
      mark: (id) => this.mark(id),
      save: () => opts.save(),
      send: () => this.cut("wake", "sent"),
      whisper: (text, duration) => this.whisper(text, duration),
      wake: () => this.cut("wake"),
      complete: () => this.cut("wake", "first-call"),
    };
    this.eye = new Viewfinder(opts.renderer);
    this.album = new Album(
      opts.root,
      opts.memory,
      (to) => this.jump(to),
      (id) => this.sound?.chime(2 ** ((mail[id].note - 12) / 12)),
      this.abort.signal,
    );
    this.hands = new Hands(
      opts.root,
      opts.canvas,
      {
        paused: () => this.paused,
        go: () => (this.album.open ? this.album.hide(true) : this.resume()),
        album: () => {
          if (this.album.open) this.album.hide(true);
          else {
            this.pause();
            this.album.show();
          }
        },
        pause: () => this.pause(),
        touch: () => this.touch(),
        photo: () => this.still(),
        rewind: () => this.jump("shore"),
        wake: () => {
          this.next = undefined;
          this.resume();
          this.cut("wake");
        },
        mute: () => {
          opts.mute();
          this.audio();
        },
        motion: () => {
          this.moving = !this.moving;
          this.motion();
        },
      },
      this.abort.signal,
    );
    this.node("darkroom").addEventListener("click", () => this.jump("darkroom"), { signal: this.abort.signal });
    this.portrait = this.node("portrait");
    this.portrait.addEventListener("click", () => this.still(), { signal: this.abort.signal });
    this.node("print").addEventListener(
      "click",
      () => {
        this.resume();
        this.still(false);
      },
      { signal: this.abort.signal },
    );
    this.node("lamp").addEventListener(
      "click",
      () => {
        const m = this.opts.memory;
        if (!m.lantern) return;
        m.lit = !m.lit;
        this.lamp();
        this.opts.save();
      },
      { signal: this.abort.signal },
    );
    this.prompt = this.node("touch");
    this.title = this.node("word");
    this.name = this.node("name");
    this.hintNode = this.node("hint");
    this.veil = this.node("flare");
    this.compact = matchMedia("(pointer:coarse), (max-width: 860px)").matches;
    this.moving = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.motion();
    try {
      if (opts.audio) this.sound = new Undertone(opts.audio, opts.settings, opts.recording);
      this.audio();
      opts.memory.nights++;
      this.load(opts.first, "call");
      this.since = 0;
      this.resume();
    } catch (e) {
      this.dispose();
      throw e;
    }
  }
  private lamp() {
    const lamp = this.node("lamp");
    const m = this.opts.memory;
    lamp.hidden = !m.lantern;
    lamp.setAttribute("aria-pressed", String(m.lit));
    lamp.querySelector("span")!.textContent = m.lit ? "Light on" : "Light off";
  }
  private motion() {
    this.frozenWidth = 0;
    this.splice.motion = this.moving ? 1 : 0.083;
    this.state.motion = Number(this.moving);
    this.node("motion").setAttribute("aria-pressed", String(this.moving));
    this.node("motion").querySelector("span")!.textContent = this.moving ? "Full motion" : "Low motion";
  }
  private audio() {
    this.sound?.refresh();
    this.node("audio").setAttribute("aria-pressed", String(!this.opts.settings.muted));
    this.node("audio").querySelector("span")!.textContent = this.opts.settings.muted ? "Sound off" : "Sound on";
  }
  private whisper(message: string, duration = 3.29) {
    this.hint = message;
    this.until = this.since + duration;
  }
  private hear(id: number) {
    const mem = this.opts.memory;
    if (heard(mem, id)) return;
    mem.heard |= 1 << id;
    this.opts.save();
    this.splice.beat = 1;
    this.splice.gain = 0.619;
    this.sound?.sound("glass", undefined, undefined, [0.61, 0.914, 0.723, 1.225, 0.521, 0.813][id], 0.66);
    this.sound?.sound("sing", undefined, undefined, 0.584, 1.12);
  }
  private mark(id: number) {
    const m = this.opts.memory;
    if (m.postmarks.includes(id)) return;
    m.postmarks.push(id);
    this.opts.save();
    this.splice.beat = 0.663;
    this.sound?.sound("stamp", undefined, undefined, 1, 1.06);
    this.sound?.sound("box", undefined, undefined, 2 ** ((mail[id].note - 12) / 12), 0.801);
  }
  private load(room: Reel, via: string) {
    const a = this.state,
      m = this.opts.memory;
    const serial = enter(m, room);
    const stage = new Stage(room, via, m, this.eye.material, 7199 + room.charCodeAt(0) * 913 + room.length * 713);
    try {
      stage.tapes = this.opts.tapes;
      develop(stage);
      stage.flush();
    } catch (e) {
      stage.dispose();
      throw e;
    }
    this.eye.use(stage);
    this.scene?.dispose();
    this.scene = stage;
    this.photograph = serial === 1 && room !== "darkroom";
    if (serial > 1 && room !== "darkroom")
      void visitFilm(room, (image) => {
        if (!this.disposed && this.scene === stage && !image) this.photograph = true;
      });
    this.sound?.use(stage);
    const point = stage.first;
    const y = point.y ?? stage.floor(point.x, point.z, 0) + 1.617;
    a.p = { ...point, y, pitch: point.pitch ?? 0, step: 0, pace: 0, lean: 0, fov: 67.7 };
    a.focus = a.age = a.move = 0;
    a.beckon = false;
    this.title.textContent = this.hint = "";
    this.prompt.hidden = true;
    this.lateral = this.forward = this.turn = 0;
    this.foot = 0;
    this.transition = 0;
    this.cooldown = 0.533;
    this.opts.save();
    if (via === "call" && room !== "line" && serial < 3) {
      let offered = false;
      stage.each((a) => {
        if (offered || a.age < 7.724) return;
        offered = true;
        if (Math.hypot(a.p.x - point.x, a.p.z - point.z) > 1.264 || this.since < this.until) return;
        this.whisper(
          this.compact ? "Move with the stick  ·  Drag to look" : "WASD to walk  ·  Drag to look  ·  F to interact",
          5.746,
        );
      });
    }
    if (room === "line" && serial < 3)
      this.whisper(
        this.compact ? "Move with the stick  ·  Drag to look" : "WASD to walk  ·  Drag to look  ·  Esc to pause",
        6.273,
      );
    if (room === "post") {
      this.sound?.sound("paper", undefined, undefined, 0.793, 0.85);
    }
    if (room === "shore" && serial < 3)
      this.whisper(this.compact ? "Hold the wave to listen" : "Hold Space to listen", 6.544);
    if (room === "line") this.sound?.sound("back", undefined, undefined, 0.82, 0.716);
  }
  private cut(room: Destination["room"], via?: string) {
    if (this.disposed || this.next || (this.transition < 0.628 && room !== "wake" && via !== "rewind")) return;
    this.next = { room, via: via ?? this.scene.reel };
    this.transition = 1;
    this.sound?.sound("hush", undefined, undefined, 0.71, 0.676);
    this.prompt.hidden = true;
  }
  private touch() {
    if (!this.paused && !this.next && this.cooldown <= 0) {
      const note = this.scene.closest(this.state);
      if (!note) return;
      note.use(this.state);
      this.cooldown = 0.346;
    }
  }
  jump(room: Reel) {
    this.next = undefined;
    this.resume();
    this.cut(room, "rewind");
  }
  private resume() {
    this.paused = false;
    this.frozenWidth = 0;
    this.lastFrame = 0;
    this.album.hide();
    this.opts.root.dataset.paused = "false";
    this.node("still").hidden = true;
    this.hands.clear();
    this.sound?.pause(false);
    this.opts.canvas.focus({ preventScroll: true });
  }
  pause() {
    if (this.paused || this.disposed) return;
    this.paused = true;
    this.album.pause(this.scene.reel);
    this.node("film").hidden = this.scene.reel === "darkroom";
    this.node("print").hidden = this.transition < 1 || !!this.next;
    this.node("print").title = "Replace the Darkroom print for " + titles[this.scene.reel];
    this.lamp();
    this.opts.root.dataset.paused = "true";
    this.node("still").hidden = false;
    this.name.textContent = titles[this.scene.reel];
    this.node("day").textContent = "Night " + two(this.opts.memory.nights);
    this.node("elapsed").textContent = two(this.since / 60) + " : " + two(this.since % 60);
    this.node("resume").focus({ preventScroll: true });
    this.hands.clear();
    this.sound?.pause(true);
    this.opts.save();
  }
  private still(download = true) {
    if (this.disposed) return;
    this.eye.render(this.state, this.splice, this.opts.settings.quality === 2);
    const file = "Baywave-B-" + two(this.opts.memory.nights) + "-" + this.scene.reel + "-" + round(this.since) + ".png";
    if (download) printStill(this.opts.canvas, file);
    if (!download && this.scene.reel !== "darkroom" && this.transition === 1 && !this.next) {
      expose(this.scene.reel, this.opts.canvas);
      this.photograph = false;
      this.whisper("Print replaced in the Darkroom.");
    }
    this.veil.style.opacity = ".36";
    this.sound?.sound("clack", undefined, undefined, 1.618, 0.46);
  }
  private walk(dt: number) {
    const a = this.state,
      p = a.p,
      s = this.scene;
    const input = this.hands.read(a);
    a.focus = blend(a.focus, input.listen ? 1 : 0, input.listen ? 3.316 : 4.7, dt);
    a.beckon = input.listen;
    const b = 1 - 0.537 * a.focus;
    const goal = (input.run ? 8.418 : 4.334) * b * s.stride;
    this.turn = blend(this.turn, input.turn * (1.911 - 0.68 * a.focus), 12.504, dt);
    p.yaw = wrap(p.yaw + dt * this.turn);
    p.lean = blend(p.lean, -this.turn * 0.014 * this.splice.motion, 5.418, dt);
    p.fov = blend(p.fov, 67.7 + min(4, max(0, p.pace - 4.71)) * 1.181 * this.splice.motion, 4.314, dt);
    if (s.seated) {
      this.forward = this.lateral = this.foot = a.move = p.pace = 0;
      return;
    }
    const d = max(1, Math.hypot(input.forward, input.lateral));
    this.forward = blend(this.forward, (goal * input.forward * (input.forward < 0 ? 0.676 : 1)) / d, 9.718, dt);
    this.lateral = blend(this.lateral, (goal * input.lateral * 0.86) / d, 10.835, dt);
    const u = sin(p.yaw),
      v = cos(p.yaw);
    const x = p.x,
      z = p.z;
    const count = Math.ceil(dt * max(58, goal * 6.2));
    for (let j = 0; j < count; j++) {
      const dx = u * this.forward + v * this.lateral,
        dz = -v * this.forward + u * this.lateral;
      s.move(p, (dt * dx) / count, (dt * dz) / count);
    }
    const travel = Math.hypot(p.x - x, p.z - z);
    p.pace = blend(p.pace, travel / max(0.0001, dt), 10, dt);
    p.step += travel * (input.run ? 2.989 : 4.511);
    this.foot += travel;
    if (this.foot > (input.run ? 2.102 : 1.393) && !s.flying) {
      this.foot = 0;
      const rate = 0.781 + 0.213 * sin(p.step * 0.512) + 0.18 * Number(input.run);
      if (s.reel === "solstice") s.ripple(p.x, p.z, a.t, -1);
      const wet = s.steps === "splash" || s.steps === "plop";
      if (
        (wet || s.reel === "line" || s.reel === "shore" || s.reel === "crossing") &&
        s.air.reflection !== undefined &&
        Math.abs(p.y - 1.617 - s.air.reflection) < 0.55
      ) {
        const side = 0.15 * sin(p.step);
        s.ripple(p.x + side * v, p.z + side * u, a.t, (input.run ? 1.274 : 0.898) * (wet ? 1 : 0.376));
      }
      this.sound?.sound(
        s.steps,
        p.x + v * 0.32 * sin(p.step),
        p.z + u * 0.32 * sin(p.step),
        rate,
        0.51 - 0.341 * a.focus,
      );
    }
    a.move = travel;
    const y = s.floor(p.x, p.z, p.y - 1.617) + 1.617;
    p.y = blend(p.y, y, y > p.y ? 16.77 : 10.614, dt);
  }
  private hud() {
    const a = this.state;
    const note = !this.next && this.transition > 0.68 ? this.scene.closest(a) : undefined;
    this.prompt.hidden = !note;
    this.portrait.hidden = !this.scene.portrait || !!this.next;
    const verb = note ? (typeof note.title === "string" ? note.title : note.title(a)) : "";
    if (this.title.textContent !== verb) this.title.textContent = verb;
    const text = this.until > this.since && this.transition > 0.912 ? this.hint : "";
    if (this.hintNode.textContent !== text) this.hintNode.textContent = text;
    const alpha = +this.veil.style.opacity;
    if (alpha > 0) this.veil.style.opacity = String(max(0, alpha - 2.46 * a.dt));
  }
  tick(dt: number) {
    if (this.disposed) return;
    const a = this.state;
    if (!this.paused) {
      this.since += dt;
      a.dt = dt;
      a.age += dt;
      a.t += dt * (1 - 0.473 * a.focus);
      this.cooldown = max(0, this.cooldown - dt);
      if (this.next) {
        this.transition = max(0, this.transition - dt * 1.887);
        if (!this.transition) {
          const { room, via } = this.next;
          this.next = undefined;
          if (room === "wake") {
            if (via === "first-call") this.opts.memory.finished++;
            if (via === "sent") this.opts.memory.returned++;
            this.opts.wake();
            return;
          }
          this.load(room, via);
        }
      } else {
        this.transition = min(1, this.transition + dt * (this.since < 2 ? 0.712 : 1.508));
        if (this.transition > 0.32) this.walk(dt);
      }
      const scene = this.scene;
      scene.aspect = this.eye.camera.aspect;
      for (const fn of scene.actions) fn(a);
      if (this.transition === 1 && !this.next && a.age > 0.954) {
        const door = scene.entrance(a);
        if (door) this.cut(door.to, door.via);
      }
      this.hud();
      this.sound?.tick(a);
      this.splice.black = 1 - fade(0.02, 0.985, this.transition);
      this.splice.slip = this.splice.motion * sin(Math.PI * this.transition);
      this.splice.gain = max(0, this.splice.gain - dt);
      this.splice.beat = max(0, this.splice.beat - dt * 0.631);
    }
    const { canvas, settings } = this.opts;
    if (this.paused) {
      if (this.frozenWidth === canvas.width && this.frozenHeight === canvas.height) return;
      this.frozenWidth = canvas.width;
      this.frozenHeight = canvas.height;
    } else if (settings.quality === 0) {
      const stamp = performance.now();
      const elapsed = stamp - this.lastFrame;
      if (this.lastFrame && elapsed < 160 && a.age > 1.11 && !this.next) {
        this.slow = max(0, this.slow + (elapsed > 34 ? elapsed : -elapsed * 0.83));
        this.fast = max(0, this.fast + (elapsed < 19.5 ? elapsed : -elapsed * 2.5));
        if (!this.economize && this.slow > 1780) {
          this.economize = true;
          this.fast = 0;
        } else if (this.economize && this.fast > 8760) {
          this.economize = false;
          this.slow = 0;
        }
      }
      this.lastFrame = stamp;
    }
    this.eye.render(a, this.splice, settings.quality === 2 || (settings.quality === 0 && this.economize));
    if (this.photograph && this.transition === 1 && !this.next) {
      this.photograph = false;
      expose(this.scene.reel, canvas);
    }
  }
  dispose() {
    this.disposed = true;
    this.abort.abort();
    this.hands.clear();
    this.sound?.dispose();
    this.scene?.dispose();
    this.eye.dispose();
    this.opts.root.hidden = true;
    this.opts.root.dataset.paused = "false";
    this.veil.style.opacity = "0";
  }
}
