import { instruments, specialRoom } from "./visits";
import type { GameAudio } from "./audio";
import { venues } from "./map";
import { stations } from "./music";
import type { LoopNote } from "./simulation";

const keys = ["AWSEDFTGYHUJK", "ASDFGHJK"];
const mod = (n: number) => ((n % 32) + 32) % 32;
export class Jam {
  private audio?: GameAudio;
  private instrument = -1;
  private score: LoopNote[] = [];
  private steps: HTMLElement[];
  private buttons: HTMLButtonElement[] = [];
  private recording = false;
  private next = 0;
  private pulse = -1;
  private origin = -1;
  private touched = new Map<number, number>();
  private held = new Set<number>();
  private active = new Float64Array(13);
  private skip = new Map<LoopNote, number>();
  constructor(
    private root: HTMLElement,
    signal: AbortSignal,
    private persist: () => void,
  ) {
    this.steps = Array.from(root.querySelectorAll("#jam .steps i"));
    const keybed = this.el("jam");
    const strike = (e: PointerEvent) => {
      const button = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLButtonElement>("[data-key]");
      const index = button && keybed.contains(button) ? Number(button.dataset.key) : -1;
      if (this.touched.get(e.pointerId) === index) return;
      this.touched.set(e.pointerId, index);
      if (index >= 0) this.play(index);
    };
    keybed.addEventListener(
      "pointerdown",
      (e) => {
        if (!(e.target as Element).closest("[data-key]")) return;
        e.preventDefault();
        keybed.setPointerCapture(e.pointerId);
        strike(e);
      },
      { signal },
    );
    keybed.addEventListener(
      "pointermove",
      (e) => {
        if (this.touched.has(e.pointerId)) strike(e);
      },
      { signal },
    );
    for (const ev of ["lostpointercapture", "pointerup", "pointercancel"] as const) {
      keybed.addEventListener(ev, (e) => this.touched.delete(e.pointerId), { signal });
    }
    keybed.addEventListener(
      "click",
      (e) => {
        const key = (e.target as Element).closest<HTMLButtonElement>("[data-key]");
        if (key && e.detail === 0) this.play(Number(key.dataset.key));
      },
      { signal },
    );
    window.addEventListener(
      "keyup",
      (e) => {
        if (this.instrument >= 0) this.held.delete(this.index(e.code));
      },
      { signal },
    );
    window.addEventListener("blur", () => this.held.clear(), { signal });
    this.el("loop").addEventListener("click", () => this.record(), { signal });
    this.el("erase").addEventListener(
      "click",
      () => {
        this.recording = false;
        this.score.length = 0;
        this.skip.clear();
        this.refresh();
        this.persist();
      },
      { signal },
    );
  }
  private el(id: string) {
    return this.root.querySelector<HTMLElement>("#" + id)!;
  }
  begin(shop: number, sound: GameAudio, score: LoopNote[], station: number) {
    this.instrument = shop;
    this.audio = sound;
    this.score = score;
    this.origin = this.pulse = -1;
    const drums = shop === 2;
    this.el("piano").hidden = drums;
    this.el("pads").hidden = !drums;
    this.buttons = Array.from(this.el(drums ? "pads" : "piano").querySelectorAll("button"));
    this.buttons.forEach((key) => key.classList.remove("active"));
    this.el("studio-name").textContent = specialRoom(shop)?.name ?? venues[shop].name;
    this.el("instrument").textContent = instruments[shop];
    this.tune(station);
    this.refresh();
  }
  end() {
    this.audio = undefined;
    this.held.clear();
    this.touched.clear();
    this.active.fill(0);
    this.skip.clear();
    this.instrument = -1;
    this.recording = false;
  }
  tune(index: number) {
    this.el("jam-radio").querySelector("span")!.textContent = stations[index].band;
    this.el("tempo").textContent = (stations[index].bpm || 106) + " BPM";
    this.skip.clear();
  }
  private refresh() {
    this.el("loop").setAttribute("aria-pressed", String(this.recording));
    this.el("loop").querySelector("span")!.textContent = this.recording ? "Stop" : "Record";
    (this.el("erase") as HTMLButtonElement).disabled = !this.score.length;
    this.steps.forEach((el, i) =>
      el.classList.toggle(
        "logged",
        this.score.some((n) => n.beat === i),
      ),
    );
    this.el("jam-tip").textContent =
      this.score.length >= 192
        ? "Loop full. Clear it to start again."
        : this.recording
          ? "Recording in a two-bar loop. Keep playing to layer notes."
          : this.score.length
            ? "Loop saved. Play a different instrument to add another layer."
            : "Play along or record a two-bar loop. Try another instrument to layer sounds.";
  }
  private index(code: string) {
    return code.startsWith("Key") ? keys[this.instrument === 2 ? 1 : 0].indexOf(code.slice(3)) : -1;
  }
  key(code: string) {
    if (code === "Space") this.record();
    const i = this.index(code);
    if (i < 0) return;
    this.held.add(i);
    this.play(i);
  }
  private record() {
    this.recording = !this.recording;
    this.refresh();
    this.persist();
  }
  private play(key: number) {
    if (!this.audio || !this.buttons[key]) return;
    const { now, origin, length } = this.audio.clock;
    this.audio.playKey(this.instrument, key, now, true);
    this.active[key] = now + 0.137;
    this.buttons[key].classList.add("active");
    if (!this.recording || this.score.length >= 192) return;
    const tick = Math.round((now - origin) / length);
    const beat = mod(tick);
    if (this.score.some((n) => n.beat === beat && n.shop === this.instrument && n.key === key)) return;
    const note = { beat, shop: this.instrument, key };
    this.skip.set(note, tick);
    this.score.push(note);
    this.refresh();
  }
  tick(lights: Float32Array) {
    if (!this.audio) return;
    const { now, origin, length } = this.audio.clock;
    const beat = (now - origin) / length;
    if (origin !== this.origin || this.next < beat - 1) {
      this.origin = origin;
      this.next = Math.max(0, Math.ceil(beat));
    }
    while (origin + this.next * length <= now + 0.09) {
      const step = mod(this.next);
      for (const n of this.score) {
        if (n.beat === step && this.skip.get(n) !== this.next)
          this.audio.playKey(n.shop, n.key, origin + length * this.next);
      }
      this.next++;
    }
    const index = mod(Math.floor(beat));
    if (this.pulse !== index) {
      this.pulse = index;
      this.steps.forEach((el, i) => el.classList.toggle("now", index === i));
      for (const note of this.score)
        if (note.shop === this.instrument && note.beat === index) this.active[note.key] = now + 0.104;
    }
    lights.fill(0);
    for (const i of this.touched.values()) if (i >= 0) lights[i] = 1;
    this.buttons.forEach((button, i) => {
      if (this.held.has(i) || this.active[i] > now) lights[i] = 1;
      button.classList.toggle("active", lights[i] === 1);
    });
  }
}
