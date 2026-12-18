import { type Entry, entryNames, reverseEntry } from "./side-b/memory";
import { clearFilm } from "./side-b/film";
import type { Dream } from "./side-b/dream";
import { printCanvas } from "./postcards";
import { animals, type Dive } from "./reef";
import { durationOf } from "./field";
import { helipads } from "./airspace";
import { marinas } from "./water";
import type { Progress } from "./districts";
import { Opening } from "./opening";
import { World } from "./world";
import { GameAudio } from "./audio";
import { stations, sideBStation } from "./music";
import { Controls } from "./controls";
import { Jam } from "./jam";
import { Hud } from "./hud";
import { clamp, dist, places, type Point } from "./map";
import { sights, sightFromHash } from "./sights";
import { mapPin, sightIndex, destinations, shopIndex, firstTransit, firstBus } from "./guide";
import { read, save, skies, times, type Save, type Settings, type Action } from "./simulation";

type Mode = "dream" | "menu" | "play" | "guide" | "pause" | "map" | "jam" | "photo" | "reset" | "finished" | "error";
const panels: Partial<Record<Mode, string>> = {
  jam: "jam",
  guide: "guide-page",
  pause: "pause-page",
  map: "map-page",
  photo: "photos",
  reset: "reset-page",
  finished: "finished",
  error: "error",
};
const idle = { steer: 0, throttle: 0, fast: false, brake: false, look: 0 };
const quality = ["Auto", "High", "Performance"];
const launchKey = "baywave.starting";
function preloadLimit() {
  try {
    const interrupted = sessionStorage.getItem(launchKey) === "1";
    sessionStorage.setItem(launchKey, "1");
    if (interrupted) return 0;
  } catch {}
  return 60;
}
const clickKey = new Map([
  ["KeyE", "change"],
  ["KeyC", "view"],
  ["KeyM", "map"],
  ["KeyF", "interact"],
  ["KeyR", "tune"],
  ["KeyT", "clock"],
  ["KeyP", "camera"],
  ["KeyH", "horn"],
  ["KeyV", "audio"],
  ["Escape", "pause"],
]);
class BaywaveCity extends HTMLElement {
  private readonly touch = navigator.maxTouchPoints > 0 || matchMedia("(any-pointer: coarse)").matches;
  private mode: Mode = "menu";
  private linkedDestination = -1;
  private previous: Mode = "menu";
  private controller = new AbortController();
  private frame = 0;
  private loading = false;
  private last = 0;
  private lastSave = 0;
  private lastMeasure = 0;
  private frameCount = 0;
  private scale = 1;
  private dirty = true;
  private played = false;
  private previewPaused = false;
  private opening?: Opening;
  private autoplay = false;
  private nextTape = 0;
  private finishAt = -1;
  private watch?: ResizeObserver;
  private dream?: Dream;
  private game!: World;
  private controls!: Controls;
  private hud!: Hud;
  private jam!: Jam;
  private state?: Save;
  private settings!: Settings;
  private sound?: GameAudio;
  private canvas!: HTMLCanvasElement;
  private get button() {
    return (name: string) => this.querySelector<HTMLButtonElement>("#" + name)!;
  }
  async connectedCallback() {
    if (this.frame || this.loading) return;
    this.loading = true;
    this.dataset.ready = "false";
    this.dataset.mode = this.mode = "menu";
    this.dirty = true;
    this.last = 0;
    this.controller = new AbortController();
    const { signal } = this.controller;
    const link = () => {
      const sight = sightFromHash(location.hash);
      const tape = Number(location.hash.match(/^#tape-(\d+)$/)?.[1] ?? 0) - 1;
      this.linkedDestination = sight >= 0 ? sightIndex + sight : places[tape] ? tape : -1;
      if (!this.hud) return;
      const entry = reverseEntry(location.hash);
      if (this.mode === "menu" || (this.mode === "guide" && this.previous === "menu")) this.refreshTitle();
      else if (entry && this.mode === "dream") this.dream?.jump(entry);
      else if (this.mode === "map" || this.mode === "play" || this.mode === "pause") {
        if (entry) void this.answer(entry);
        else this.showLinkedDestination();
      }
    };
    link();
    window.addEventListener("hashchange", link, { signal });
    this.canvas = this.querySelector("#street")!;
    const label = this.querySelector<HTMLElement>("#stage")!;
    const level = this.querySelector<HTMLProgressElement>("#progress")!;
    const interruption = "The graphics context was interrupted. Reload to continue from your last save.";
    this.canvas.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        if (this.played) this.persist();
        this.fail(interruption);
      },
      { signal },
    );
    const limit = this.touch ? preloadLimit() : Infinity;
    let resumed = performance.now();
    const progress: Progress = async (...step) => {
      signal.throwIfAborted();
      if (step.length) {
        if (step[1] >= limit && this.opening?.active) await this.opening.waitForClose();
        signal.throwIfAborted();
        label.textContent = step[0];
        level.value = step[1];
      } else if (!document.hidden && performance.now() - resumed < 64) return;
      const delay = step.length && this.touch && this.opening?.active ? 80 : 4;
      await new Promise<void>((resolve) => setTimeout(resolve, delay));
      if (document.hidden && !signal.aborted) {
        await new Promise<void>((resolve) => {
          const resume = () => {
            signal.removeEventListener("abort", resume);
            resolve();
          };
          signal.addEventListener("abort", resume, { once: true });
          document.addEventListener("visibilitychange", resume, { once: true, signal });
        });
      }
      signal.throwIfAborted();
      if (this.mode === "error") throw new Error(interruption);
      resumed = performance.now();
    };
    this.button("reload").addEventListener("click", () => window.location.reload(), { signal });
    const { settings, state } = read();
    this.settings = settings;
    this.state = state;
    this.opening = new Opening(
      this,
      signal,
      () => this.settings.muted || !this.settings.music,
      (active) => {
        if (active) {
          this.sound?.suspend();
          if (this.touch && !this.loading) this.game.scenery.suspend();
        } else if (!signal.aborted && !document.hidden) this.sound?.resume();
        this.dirty = true;
        this.last = 0;
      },
    );
    try {
      await progress("Finding the coast", 2);
      this.game = await World.create(this.canvas, (event, id) => this.event(event, id), progress);
      await progress("Catching the first light", 97);
      this.jam = new Jam(this, signal, () => this.persist());
      this.controls = new Controls(this, signal, this.game, {
        mode: () => this.mode,
        trigger: (key) => this.trigger(key),
      });
      this.hud = new Hud(this, this.game, signal, (id, pin) => this.select(id, pin));
    } catch (error) {
      if (signal.aborted || this.dataset.mode === "error") return;
      console.error(error);
      this.fail("The city needs WebGL 2. Turn on hardware acceleration in your browser, then try again.");
      return;
    }
    this.watch = new ResizeObserver(() => this.resize());
    this.watch.observe(this);
    this.bind();
    this.updateLabels();
    this.resize();
    this.menu();
    window.addEventListener(
      "pagehide",
      () => {
        this.persist();
        this.sound?.suspend();
      },
      { signal },
    );
    window.addEventListener(
      "pageshow",
      () => {
        this.dirty = true;
        this.last = 0;
      },
      { signal },
    );
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) {
          this.dream?.pause();
          if (this.mode === "play" || this.mode === "photo" || this.mode === "jam") this.setMode("pause");
          this.persist();
          this.sound?.suspend();
          if (this.touch && this.mode !== "dream") this.game.scenery.suspend();
        } else {
          this.last = 0;
          if (!this.opening?.active) this.sound?.resume();
          this.dirty = true;
        }
      },
      { signal },
    );
    this.frame = requestAnimationFrame(this.renderFrame);
  }
  disconnectedCallback() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.loading = false;
    this.watch?.disconnect();
    this.controller.abort();
    this.dream?.dispose();
    this.dream = undefined;
    this.sound?.dispose();
    this.sound = undefined;
    this.game?.dispose();
  }
  private fail(reason: string) {
    this.opening?.close();
    this.hud?.search.close();
    this.mode = "error";
    this.dataset.mode = "error";
    this.querySelector<HTMLElement>("#reason")!.textContent = reason;
    this.querySelector<HTMLElement>("#error")!.hidden = false;
    this.sound?.suspend();
    cancelAnimationFrame(this.frame);
  }
  private resize() {
    const w = this.clientWidth,
      h = this.clientHeight;
    if (w === 0 || h === 0) return;
    const level = this.settings.quality;
    this.game.view.resize(w, h, level === 1 ? 1.12 : level === 2 ? 0.725 : this.scale);
    if (this.mode === "map") this.hud.redraw();
    this.dirty = true;
    this.lastMeasure = 0;
  }
  private audio() {
    if (!this.sound) {
      if (!("AudioContext" in window)) return;
      try {
        this.sound = new GameAudio(this.settings, this.mode === "menu" && this.state ? this.state : this.game.sim.p);
        this.sound.updateMode(this.mode);
      } catch (error) {
        console.warn(error);
        this.settings.muted = true;
        this.updateLabels();
      }
    }
    this.sound?.resume();
    return this.sound;
  }
  private persist() {
    if (this.played) this.state = this.game.sim.toSave();
    save(this.state, this.settings);
  }
  private event(action: Action, id?: number) {
    if (action === "takeoff" || action === "touchdown") {
      this.game.resetCamera();
      this.game.scenery.prepare(this.game.sim.p, true);
      this.hud.clear();
      this.sound?.effect("mount");
      if (action === "takeoff") this.hud.toast("Fly to any heliport", "Lift off");
      else this.hud.toast(helipads[id!].name, "Touchdown");
      this.persist();
      return;
    }
    if (action === "launch" || action === "land") {
      this.game.resetCamera();
      this.game.scenery.prepare(this.game.sim.p, true);
      this.hud.clear();
      this.sound?.effect("mount");
      this.hud.toast(
        action === "launch" ? "Land at any marina" : marinas[id!].name,
        action === "launch" ? "Water scooter" : "Back on shore",
      );
      this.persist();
      return;
    }
    this.sound?.effect(action, id);
    if ((action === "tape" || action === "complete") && id !== undefined) {
      this.hud.toast(
        places[id].sound,
        "Tape recorded  ·  " + this.game.sim.collected.size + " / " + places.length,
        3.43,
      );
      if (action === "complete") this.finishAt = this.game.sim.seconds + 3.53;
      this.persist();
    }
  }
  private setMode(mode: Mode) {
    if (this.mode === "map") this.hud.search.close();
    if (mode !== "menu") this.removeAttribute("data-arrival");
    if (this.mode === "play" && this.game.sim.inClub) this.game.sim.jazz.pause();
    if (this.mode === "jam") {
      this.jam.end();
      this.game.jam = -1;
      this.game.view.light.pressed.value.fill(0);
      this.game.resetCamera();
    }
    if (this.mode === "play" || this.mode === "jam") this.persist();
    if (mode !== "map") {
      this.autoplay = false;
      this.nextTape = 0;
      this.hud.hitPlayback(-1);
    }
    this.mode = mode;
    this.dataset.mode = mode;
    for (const [id, panel] of Object.entries(panels)) this.hud.el(panel).hidden = mode !== id;
    this.controls.clear();
    if (this.game.photo && this.game.sim.diving && mode !== "photo") this.game.resetCamera();
    this.game.photo = mode === "photo";
    if (mode === "jam") this.canvas.focus({ preventScroll: true });
    this.sound?.updateMode(mode);
    this.dirty = true;
    this.last = 0;
    this.lastMeasure = 0;
    if (mode === "play") {
      this.game.photoZoom = 1;
      this.game.photoSubject = true;
      this.canvas.focus({ preventScroll: true });
    }
    if (mode === "pause") {
      this.hud.text(
        "travelled",
        (this.game.sim.meters / 1000).toFixed(2) +
          " km  ·  " +
          this.game.sim.collected.size +
          " of " +
          places.length +
          " tapes",
      );
      this.button("resume").focus({ preventScroll: true });
    }
    if (mode === "menu") this.refreshTitle();
    if (mode === "guide") {
      if (this.previous !== "menu") this.hud.el("guide-page").removeAttribute("data-night");
      this.button("guide-done").focus({ preventScroll: true });
    }
    if (mode === "map") this.button("map-close").focus({ preventScroll: true });
    if (mode === "photo") {
      this.hud.el("hide-rider").hidden =
        this.game.sim.trip !== "none" &&
        !this.game.sim.paddling &&
        !this.game.sim.racing &&
        !this.game.sim.floating &&
        !this.game.sim.sailing;
      this.button("hide-rider").setAttribute("aria-pressed", "true");
    }
    if (mode === "finished") this.button("replay").focus({ preventScroll: true });
    if (mode === "reset") {
      this.hud.el("reset-film").hidden = !this.game.sim.reverse.nights;
      this.button("cancel-reset").focus({ preventScroll: true });
    }
  }
  private refreshTitle() {
    const entry = reverseEntry(location.hash);
    this.hud.text("city-name", entry ? entryNames[entry] : "Hibiki City");
    this.hud.text("launch", entry ? "Enter Side B" : this.state ? "Continue" : "Start ride");
    this.hud.el("guide-page").toggleAttribute("data-night", !!entry);
  }
  private menu() {
    this.played = false;
    this.game.resetCamera();
    this.game.sim.start();
    this.finishAt = -1;
    this.hud.clear();
    this.button("start").disabled = false;
    this.setMode("menu");
  }
  private begin(restart = false) {
    const playIntro = this.mode === "menu" && (restart || !this.state);
    this.previewPaused = false;
    if (restart) {
      clearFilm();
      this.game.football.reset();
    }
    this.game.sim.start(restart ? undefined : this.state);
    if (!this.game.sim.reverse.finished && this.settings.station === sideBStation) {
      this.settings.station = 0;
      this.updateLabels();
    }
    this.game.first = false;
    this.game.resetCamera(playIntro);
    this.game.sim.wet = this.settings.sky;
    this.game.scenery.prepare(this.game.sim.p, true);
    this.finishAt = -1;
    this.played = true;
    this.hud.clear();
    this.setMode("play");
    this.audio()?.configure(this.settings);
    this.sound?.effect("start");
    this.persist();
    const entry = reverseEntry(location.hash);
    if (!restart && entry) void this.answer(entry);
    else if (!restart) this.showLinkedDestination();
    else this.linkedDestination = -1;
  }
  private showLinkedDestination() {
    if (this.linkedDestination < 0) return;
    this.openMap(this.linkedDestination);
    this.linkedDestination = -1;
  }
  private updateLabels() {
    const opts = this.settings,
      track = stations[opts.station];
    this.dataset.sound = String(!opts.muted);
    this.button("jam-sound").setAttribute("aria-pressed", String(!opts.muted));
    this.button("audio").setAttribute("aria-pressed", String(!opts.muted));
    this.hud.text("station", track.band);
    this.hud.text("song", track.name);
    this.hud.text("track", stations[opts.station === 3 ? 0 : opts.station].name);
    this.hud.el("tune").dataset.off = String(opts.station === 3 || opts.music === 0);
    this.hud.el("pause-tune").querySelector("b")!.textContent = track.band;
    this.hud.el("day").querySelector("b")!.textContent = times[opts.time];
    this.hud.el("weather").querySelector("b")!.textContent = skies[opts.sky];
    this.hud.el("detail").querySelector("b")!.textContent = quality[opts.quality];
    (this.hud.el("music-level") as HTMLInputElement).value = String(opts.music);
    (this.hud.el("sfx-level") as HTMLInputElement).value = String(opts.effects);
    const preview = !!this.sound && !this.previewPaused && !opts.muted && opts.station !== 3 && opts.music > 0;
    this.button("preview").setAttribute("aria-pressed", String(preview));
    this.hud.text("preview-status", preview ? "Now playing" : "Play soundtrack");
    this.button("fullscreen").hidden = !document.fullscreenEnabled;
  }
  private change() {
    this.sound?.configure(this.previewPaused ? { ...this.settings, muted: true } : this.settings);
    this.updateLabels();
    this.persist();
  }
  private toggleAudio() {
    this.previewPaused = false;
    this.settings.muted = !this.settings.muted;
    if (!this.settings.muted) this.audio();
    this.change();
  }
  private radio() {
    const i = this.settings.station;
    this.settings.station =
      i === 2 && this.game.sim.reverse.finished ? sideBStation : i === sideBStation ? 3 : (i + 1) % sideBStation;
    this.settings.muted = false;
    this.change();
  }
  private async answer(first: Entry = "line") {
    const signal = this.controller.signal;
    const section = this.hud.el("side-b");
    const line = this.hud.el("line-in");
    this.game.sim.speed = this.game.sim.steering = 0;
    this.hud.clear();
    this.setMode("dream");
    if (this.touch) this.game.scenery.suspend();
    this.canvas.focus({ preventScroll: true });
    section.hidden = line.hidden = false;
    section.dataset.connecting = "true";
    const previous = this.game.sim.reverse.finished;
    const letters = this.game.sim.reverse.returned;
    const wake = () => {
      this.dream?.dispose();
      this.dream = undefined;
      section.hidden = true;
      const s = this.game.sim;
      const morning = s.reverse.finished > previous;
      if (morning && !this.settings.time) s.hour = 6.671;
      if (s.reverse.returned > letters) {
        if (!this.settings.time) s.hour = 4.067;
        this.hud.toast("Night Post", "Returned to sender", 4.3);
      }
      this.game.resetCamera();
      this.setMode("play");
      if (morning) {
        if (this.settings.station !== 3 && !this.settings.muted && this.settings.music > 0) {
          this.settings.station = sideBStation;
          this.sound?.configure(this.settings);
          this.updateLabels();
        }
        this.hud.toast("Side B FM", previous ? "First Call" : "New radio station", 6);
      }
      this.persist();
      this.showLinkedDestination();
    };
    try {
      const [{ Dream }] = await Promise.all([
        import("./side-b/dream"),
        new Promise((resolve) => setTimeout(resolve, 623)),
      ]);
      if (signal.aborted) return;
      this.dream = new Dream({
        first,
        root: section,
        canvas: this.canvas,
        renderer: this.game.view.renderer,
        memory: this.game.sim.reverse,
        settings: this.settings,
        audio: this.sound?.ctx,
        tapes: this.game.sim.collected,
        recording: (id) => this.sound?.recording(id),
        save: () => this.persist(),
        wake,
        mute: () => this.toggleAudio(),
      });
      section.dataset.connecting = "false";
      line.hidden = true;
      if (document.hidden) this.dream.pause();
    } catch (e) {
      if (signal.aborted) return;
      console.error(e);
      wake();
      this.hud.toast("The call was cut off", "No signal");
    }
  }
  private interact() {
    if (this.game.sim.canAnswer || this.game.sim.canPost) {
      void this.answer(this.game.sim.canPost ? "post" : "line");
      return;
    }
    const w = this.game,
      s = w.sim;
    const room = s.instrument;
    if (room < 0) {
      const boat = s.paddling,
        racing = s.racing,
        diving = s.diving,
        gliding = s.gliding,
        floating = s.floating,
        sailing = s.sailing;
      s.board(w.time);
      if (
        boat !== s.paddling ||
        racing !== s.racing ||
        diving !== s.diving ||
        gliding !== s.gliding ||
        floating !== s.floating ||
        sailing !== s.sailing
      )
        w.resetCamera();
      return;
    }
    const audio = this.audio();
    if (!audio) {
      this.hud.toast("Audio unavailable", "Music room");
      return;
    }
    this.settings.muted = false;
    if (!this.settings.effects) this.settings.effects = 76;
    this.change();
    s.speed = s.steering = 0;
    s.recordVisit();
    w.jam = room;
    this.jam.begin(room, audio, s.loop, this.settings.station);
    this.setMode("jam");
  }
  private openMap(id?: number) {
    this.setMode("map");
    const s = this.game.sim;
    const index =
      id ??
      (s.trip === "transit"
        ? s.scheduledExit >= 0
          ? s.route.target
          : firstTransit + s.transit.current.next
        : s.trip === "bus"
          ? firstBus + (s.bus?.service?.next ?? s.stop)
          : s.route.target);
    const local = places.reduce((best, p, i) => (dist(p, s.p) < dist(places[best], s.p) ? i : best), 0);
    this.select(index >= 0 ? index : local);
  }
  private select(index: number, pin?: Point) {
    if (this.mode !== "map") return;
    if (this.hud.listening !== -1) {
      this.sound?.playTape(-1);
      this.hud.hitPlayback(-1);
    }
    this.autoplay = false;
    this.nextTape = 0;
    this.hud.select(index, pin);
    this.sound?.preload(index);
  }
  private playTape(id: number, all = false) {
    this.autoplay = all;
    this.nextTape = id >= 0 ? (all ? 8 : durationOf(id)) : 0;
    if (id >= 0) {
      this.settings.muted = false;
      if (!this.settings.effects) this.settings.effects = 72;
      this.change();
    }
    this.sound?.playTape(id);
    if (all) this.sound?.preload(id + 1);
    this.hud.hitPlayback(id, this.sound?.preparing);
  }
  private switchMode() {
    const w = this.game;
    if (w.sim.trip !== "none" || w.sim.afloat || w.sim.flying) return;
    w.sim.toggle();
    w.resetCamera();
  }
  private captureDive(q: Dive) {
    const result = q.expose(() => {
      const image = document.createElement("canvas"),
        ctx = image.getContext("2d")!;
      const { width, height } = this.canvas;
      const w = Math.min(width, height * 1.5),
        h = w / 1.5;
      const x = clamp(width * (1 + q.aimX) * 0.5 - w * 0.5, 0, width - w);
      const y = clamp(height * (1 + q.aimY) * 0.5 - h * 0.5, 0, height - h);
      image.width = 384;
      image.height = 256;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(this.canvas, x, y, w, h, 0, 0, 384, 256);
      const web = image.toDataURL("image/webp", 0.876);
      return web.length < 180000 ? web : image.toDataURL("image/jpeg", 0.863);
    });
    this.sound?.exposure(result);
    if (result >= 2) this.persist();
  }
  private snap() {
    const w = this.game;
    w.tick(0, false, false, idle, this.settings);
    this.sound?.effect("camera");
    this.download(this.canvas, "Baywave-Hibiki.png");
    this.hud.el("photos").animate([{ background: "#fffffff0" }, { background: "transparent" }], { duration: 256 });
  }
  private download(canvas: HTMLCanvasElement, name: string) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const el = document.createElement("a");
      el.href = URL.createObjectURL(blob);
      el.download = name;
      el.click();
      const url = el.href;
      setTimeout(() => URL.revokeObjectURL(url), 15000);
    }, "image/png");
  }
  private bind() {
    const on = (id: string, fn: () => void) => {
      this.button(id).addEventListener(
        "click",
        () => {
          if (id !== "audio" && id !== "jam-sound" && id !== "preview") this.sound?.effect("click");
          fn();
          if (this.mode === "play") this.canvas.focus({ preventScroll: true });
        },
        { signal: this.controller.signal },
      );
    };
    on("start", () => this.begin());
    on("preview", () => {
      if (this.button("preview").getAttribute("aria-pressed") === "true") {
        this.previewPaused = true;
      } else {
        this.previewPaused = false;
        if (this.settings.station === 3) this.settings.station = 0;
        if (!this.settings.music) this.settings.music = 57;
        this.settings.muted = false;
        this.audio();
      }
      this.change();
    });
    on("audio", () => this.toggleAudio());
    on("fullscreen", () => {
      const action = document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen();
      void action.catch(() => this.hud.toast("Full screen unavailable", "Display", 1.6));
    });
    for (const id of ["guide", "controls"])
      on(id, () => {
        this.previous = this.mode;
        this.setMode("guide");
      });
    for (const id of ["guide-done", "guide-close"]) on(id, () => this.setMode(this.previous));
    on("pause", () => this.setMode("pause"));
    on("resume", () => this.setMode("play"));
    on("restart", () => this.setMode("reset"));
    on("cancel-reset", () => this.setMode("pause"));
    on("confirm-reset", () => this.begin(true));
    on("home", () => {
      this.persist();
      this.menu();
      this.updateLabels();
    });
    on("clock", () => {
      this.settings.time = (this.settings.time + 1) % times.length;
      this.change();
      this.hud.toast(times[this.settings.time], "Time of day", 1.14);
    });
    on("day", () => {
      this.settings.time = (this.settings.time + 1) % times.length;
      this.change();
    });
    on("weather", () => {
      this.settings.sky = 1 - this.settings.sky;
      this.change();
    });
    on("detail", () => {
      this.settings.quality = (this.settings.quality + 1) % 3;
      this.scale = 1;
      this.resize();
      this.change();
    });
    for (const [id, key] of [
      ["music-level", "music"],
      ["sfx-level", "effects"],
    ] as const) {
      const slider = this.hud.el(id) as HTMLInputElement;
      slider.addEventListener(
        "input",
        () => {
          this.settings.muted = false;
          this.settings[key] = Number(slider.value);
          this.change();
        },
        { signal: this.controller.signal },
      );
    }
    for (const id of ["view", "switch-view", "switch-seat"])
      on(id, () => {
        if (this.game.sim.trip === "transit" || this.game.sim.viewpoints) {
          this.game.seatView();
          return;
        }
        if (this.game.sim.trip !== "none" && !this.game.sim.paddling) return;
        this.game.first = !this.game.first;
        this.game.resetCamera();
      });
    for (const id of ["change", "switch-ride"]) on(id, () => this.switchMode());
    for (const id of ["tune", "pause-tune"]) on(id, () => this.radio());
    on("interact", () => this.interact());
    on("sail-auto", () => {
      const s = this.game.sim;
      if (s.sailing && !s.regatta.finished) s.regatta.steer();
    });
    on("soaring-guide", () => {
      const s = this.game.sim;
      if (s.gliding) s.glider.guide();
    });
    on("shutter", () => {
      const s = this.game.sim;
      if (s.diving && !s.seat) s.dive.pending = true;
    });
    on("track-fish", () => {
      const q = this.game.sim.dive;
      q.locked = !q.locked;
    });
    animals.forEach((_, i) =>
      on("species-" + i, () => {
        const s = this.game.sim;
        if (!s.diving || !s.seat) return;
        s.dive.track(i);
        this.game.seatView();
      }),
    );
    on("lap-retry", () => {
      const sim = this.game.sim;
      if (sim.racing && sim.trial.phase === "finish") {
        this.persist();
        sim.trial.start();
        this.game.resetCamera();
      }
    });
    on("jam-sound", () => this.toggleAudio());
    on("leave-jam", () => this.setMode("play"));
    on("jam-radio", () => {
      this.radio();
      this.jam.tune(this.settings.station);
    });
    for (const id of ["map", "collection", "target"]) on(id, () => this.openMap());
    on("map-close", () => this.setMode("play"));
    on("tape-tab", () => this.select(this.hud.selected < places.length ? this.hud.selected : 0));
    on("tour-tab", () =>
      this.select(
        this.hud.selected >= places.length && this.hud.selected < firstBus ? this.hud.selected : places.length,
      ),
    );
    on("bus-tab", () =>
      this.select(this.hud.selected >= firstBus && this.hud.selected < shopIndex ? this.hud.selected : firstBus),
    );
    on("shop-tab", () =>
      this.select(this.hud.selected >= shopIndex && this.hud.selected < sightIndex ? this.hud.selected : shopIndex),
    );
    on("sight-tab", () => {
      const { selected } = this.hud;
      const p = this.game.sim.p;
      const nearest = sights.reduce((best, q, i) => (dist(p, q) < dist(p, sights[best]) ? i : best), 0);
      this.select(selected >= sightIndex && selected < mapPin ? selected : sightIndex + nearest);
    });
    on("pin", () => {
      const id = this.hud.selected,
        s = this.game.sim;
      s.setTarget(this.hud.sameRoute ? -1 : id, this.hud.pin);
      this.setMode("play");
      this.persist();
    });
    on("travel", () => {
      const s = this.game.sim,
        id = this.hud.selected;
      const cab = !s.collected.has(id);
      if (cab) {
        if (s.taxi(id) === undefined) return;
        this.game.first = false;
        this.hud.text("stop-name", destinations[id].name);
        this.sound?.effect("station");
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          this.hud.el("cab").animate(
            [
              { visibility: "visible", opacity: 1 },
              { visibility: "visible", opacity: 1, offset: 0.712 },
              { visibility: "visible", opacity: 0 },
            ],
            { duration: 1216, easing: "ease-in" },
          );
          this.hud
            .el("cab-car")
            .animate(
              [
                { transform: "translateX(-220%)" },
                { transform: "translateX(-11%)", offset: 0.381 },
                { transform: "translateX(13%)", offset: 0.677 },
                { transform: "translateX(220%)" },
              ],
              { duration: 1025, easing: "ease-in-out" },
            );
        }
      } else s.visit(id);
      this.game.resetCamera();
      this.game.scenery.prepare(this.game.sim.p, true);
      this.hud.clear();
      this.setMode("play");
      this.persist();
    });
    on("playback", () => this.playTape(this.hud.listening === -1 ? this.hud.selected : -1));
    on("camera", () => this.setMode("photo"));
    on("photo-back", () => this.setMode("play"));
    on("zoom-in", () => this.game.zoom(1.23));
    on("zoom-out", () => this.game.zoom(1 / 1.23));
    on("hide-rider", () => {
      this.game.photoSubject = !this.game.photoSubject;
      this.button("hide-rider").setAttribute("aria-pressed", String(this.game.photoSubject));
    });
    on("snap", () => this.snap());
    on("print", () => {
      const s = this.game.sim;
      if (s.trip === "rosa" && s.seat >= 1 && s.seat <= 8) {
        this.download(printCanvas(s.seat - 1), "Baywave-Rosa-" + s.seat + ".png");
        this.sound?.effect("camera");
      }
    });
    on("keep", () => this.setMode("play"));
    on("replay", () => {
      this.openMap(0);
      this.playTape(0, true);
    });
  }
  private trigger(key: string) {
    if (this.mode === "error") return;
    if (key === "KeyV") {
      this.toggleAudio();
      return;
    }
    if (this.mode === "menu") {
      if (key === "Enter") this.begin();
    } else if (this.mode === "play") {
      if (key === "Space" && this.game.sim.trip === "rosa" && !this.button("print").hidden) {
        this.button("print").click();
        return;
      }
      if (this.game.sim.sailing) {
        if (key === "KeyG") {
          this.button("sail-auto").click();
          return;
        }
        if (key === "KeyH") return;
      }
      if (this.game.sim.gliding) {
        if (key === "KeyG") {
          this.button("soaring-guide").click();
          return;
        }
        if (key === "KeyH") return;
      }
      if (this.game.sim.inClub) {
        const live = this.game.sim.jazz;
        if (key === "Space") {
          live.join();
          return;
        }
        const lane = ["KeyA", "KeyS", "KeyD"].indexOf(key);
        if (lane !== -1) {
          const note = live.strike(lane, this.sound?.clock.now ?? this.game.time);
          if (note) this.sound?.playVibes(note);
          return;
        }
      }
      if (this.game.sim.diving) {
        if (key === "KeyG" && !this.game.sim.seat) {
          this.button("track-fish").click();
          return;
        }
        if (key === "KeyH") return;
        if (this.game.sim.seat) {
          const i = "1234567890".indexOf(key.replace("Digit", ""));
          if (i >= 0) {
            this.button("species-" + i).click();
            return;
          }
        }
      }
      const id = clickKey.get(key);
      if (id === "horn" && this.game.sim.flying) return;
      if (id === "horn") this.sound?.effect(this.game.sim.riding ? "horn" : "bell");
      else if (id === "interact") this.interact();
      else if (id) this.button(id).click();
    } else if (this.mode === "jam") {
      if (key === "Escape") this.setMode("play");
      else if (key === "KeyR") this.button("jam-radio").click();
      else this.jam.key(key);
    } else if (this.mode === "photo") {
      if (key === "Escape" || key === "KeyP") this.setMode("play");
      if (key === "Enter") this.snap();
    } else if (this.mode === "map") {
      if (key === "Slash") this.hud.search.open();
      if (key === "KeyM" || key === "Escape") this.setMode("play");
    } else if (key === "Escape") {
      this.setMode(this.mode === "guide" ? this.previous : this.mode === "reset" ? "pause" : "play");
    }
  }
  private measure(now: number) {
    if (this.settings.quality !== 0 || this.mode !== "play") return;
    if (this.lastMeasure === 0) {
      this.frameCount = 0;
      this.lastMeasure = now;
    }
    this.frameCount++;
    const elapsed = now - this.lastMeasure;
    if (elapsed < 2600) return;
    const fps = (this.frameCount * 1000) / elapsed;
    const next = clamp(this.scale + (fps < 33 ? -0.156 : fps > 55 ? 0.057 : 0), 0.583, 1);
    if (next !== this.scale) {
      this.scale = next;
      this.game.view.resolution(next);
    }
    this.lastMeasure = 0;
  }
  private renderFrame = (now: number) => {
    if (!this.isConnected || this.mode === "error") return;
    this.frame = requestAnimationFrame(this.renderFrame);
    if (document.hidden || (this.touch && this.opening?.active)) return;
    const w = this.game,
      s = w.sim,
      play = this.mode === "play",
      menu = this.mode === "menu" || (this.mode === "guide" && this.previous === "menu");
    if (menu && !this.dirty && (this.opening?.active || now - this.last < 31)) return;
    const dt = this.last ? clamp((now - this.last) / 1000, 0, 0.094) : 0.016;
    this.last = now;
    if (this.mode === "dream") {
      if (this.dream) {
        try {
          this.dream.tick(dt);
        } catch (e) {
          console.error(e);
          this.dream.dispose();
          this.dream = undefined;
          this.game.resetCamera();
          this.setMode("play");
          this.hud.toast("The call was cut off", "No signal");
        }
      }
      return;
    }
    if (this.mode === "photo") {
      const input = this.controls.values();
      if (input.look || input.tilt || input.steer || input.throttle)
        w.look((input.look + input.steer * 1.65) * dt, (input.throttle + (input.tilt ?? 0)) * dt);
    }
    if (this.mode === "jam") {
      this.jam.tick(w.view.light.pressed.value);
      if (now - this.lastSave > 3146) {
        this.lastSave = now;
        this.persist();
      }
    }
    if (this.dirty || play || menu || this.mode === "photo" || this.mode === "jam") {
      this.measure(now);
      try {
        w.tick(dt, play, menu, this.controls.values(), this.settings, this.sound?.clock.now);
      } catch (error) {
        console.error(error);
        if (this.played) this.persist();
        this.fail("The city could not be drawn. Reload to continue from your last save.");
        return;
      }
      this.dirty = false;
      if (this.loading) {
        if (this.touch) {
          try {
            sessionStorage.removeItem(launchKey);
          } catch {}
        }
        this.loading = false;
        this.dataset.ready = "true";
      }
    }
    if (play) {
      if (s.diving && !s.seat && s.dive.pending) this.captureDive(s.dive);
      this.hud.draw();
      if (now - this.lastSave > 3670) {
        this.lastSave = now;
        this.persist();
      }
      if (
        this.finishAt > 0 &&
        s.seconds >= this.finishAt &&
        (s.trip === "none" || (s.racing && s.trial.aftermath > 3))
      ) {
        this.finishAt = -1;
        this.setMode("finished");
      }
    }
    if (this.hud.buffering && !this.sound?.preparing) this.hud.hitPlayback(this.hud.listening);
    if (this.mode === "map" && this.nextTape && this.sound && this.sound.playbackTime >= this.nextTape) {
      if (this.autoplay && this.hud.listening < places.length - 1) {
        const id = this.hud.listening + 1;
        this.select(id);
        this.playTape(id, true);
      } else this.playTape(-1);
    }
    this.sound?.tick(w, play);
  };
}

if (!customElements.get("baywave-city")) customElements.define("baywave-city", BaywaveCity);
