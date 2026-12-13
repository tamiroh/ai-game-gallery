import { clamp } from "../map";
import type { Listener } from "./stage";

type Actions = {
  pause: () => void;
  go: () => void;
  album: () => void;
  touch: () => void;
  photo: () => void;
  rewind: () => void;
  wake: () => void;
  mute: () => void;
  motion: () => void;
  paused: () => boolean;
};

export class Hands {
  private keys = new Set<string>();
  private down = new Map<number, HTMLElement>();
  private pointer = -1;
  private pad = -1;
  private head = 0;
  private tilt = 0;
  private side = 0;
  private forward = 0;
  private knob: HTMLElement;
  constructor(section: HTMLElement, canvas: HTMLCanvasElement, actions: Actions, signal: AbortSignal) {
    const el = (id: string) => section.querySelector<HTMLElement>("#b-" + id)!;
    const click = (id: string, fn: () => void) => el(id).addEventListener("click", fn, { signal });
    click("pause", actions.pause);
    click("resume", actions.go);
    click("return", actions.wake);
    click("shore", actions.rewind);
    click("motion", actions.motion);
    click("photo", actions.photo);
    click("audio", actions.mute);
    click("touch", actions.touch);
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
        const code = e.code;
        if (code === "KeyM" && !e.repeat) {
          e.preventDefault();
          actions.album();
          return;
        }
        if (actions.paused()) {
          if (!e.repeat && code === "Escape") {
            e.preventDefault();
            actions.go();
          }
          if (!e.repeat && code === "KeyV") actions.mute();
          return;
        }
        if (code === "Tab") return;
        if (/^Key|^Arrow|^Shift|Escape|Space|Enter/.test(code)) e.preventDefault();
        if (e.repeat) return;
        if (code === "Escape") actions.pause();
        else if (code === "KeyV") actions.mute();
        else if (code === "KeyP") actions.photo();
        else if (code === "KeyF" || code === "Enter") actions.touch();
        else this.keys.add(code);
      },
      { signal },
    );
    window.addEventListener("keyup", (e) => this.keys.delete(e.code), { signal });
    window.addEventListener("blur", () => this.clear(), { signal });
    let lastX = 0,
      lastY = 0;
    canvas.addEventListener(
      "pointerdown",
      (e) => {
        if (this.pointer >= 0 || actions.paused()) return;
        this.pointer = e.pointerId;
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        canvas.focus({ preventScroll: true });
      },
      { signal },
    );
    canvas.addEventListener(
      "pointermove",
      (e) => {
        if (this.pointer !== e.pointerId || actions.paused()) return;
        const scale =
          (e.pointerType === "touch" ? 2.663 : 2.269) /
          Math.max(388, Math.min(canvas.clientWidth, canvas.clientHeight));
        this.head += (lastX - e.clientX) * scale;
        this.tilt += (e.clientY - lastY) * scale;
        lastX = e.clientX;
        lastY = e.clientY;
      },
      { signal },
    );
    const stick = el("left");
    this.knob = stick.querySelector("i")!;
    const turn = (e: PointerEvent) => {
      if (this.pad !== e.pointerId || actions.paused()) return;
      const r = stick.getBoundingClientRect(),
        scale = 2.764 / r.width;
      const x = (e.clientX - r.left - r.width * 0.5) * scale,
        y = (e.clientY - r.top - r.height * 0.5) * scale;
      const n = Math.max(1, Math.hypot(x, y));
      this.side = Math.sign(x) * clamp((Math.abs(x) - 0.147) / 0.853);
      this.forward = -Math.sign(y) * clamp((Math.abs(y) - 0.104) / 0.896);
      this.knob.style.transform = "translate(" + x / (n * scale) + "px," + y / (n * scale) + "px)";
    };
    stick.addEventListener(
      "pointerdown",
      (e) => {
        if (this.pad >= 0 || actions.paused()) return;
        this.pad = e.pointerId;
        stick.setPointerCapture(e.pointerId);
        turn(e);
      },
      { signal },
    );
    stick.addEventListener("pointermove", turn, { signal });
    for (const name of ["listen", "run"]) {
      const button = el(name);
      button.addEventListener(
        "pointerdown",
        (e) => {
          if (actions.paused()) return;
          e.preventDefault();
          button.setPointerCapture(e.pointerId);
          button.classList.add("held");
          this.down.set(e.pointerId, button);
        },
        { signal },
      );
    }
    const end = (e: PointerEvent) => {
      if (this.pointer === e.pointerId) this.pointer = -1;
      if (this.pad === e.pointerId) this.drop();
      this.down.get(e.pointerId)?.classList.remove("held");
      this.down.delete(e.pointerId);
    };
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"] as const)
      window.addEventListener(event, end, { signal });
  }
  private drop() {
    this.pad = -1;
    this.forward = this.side = 0;
    this.knob.style.transform = "";
  }
  clear() {
    this.drop();
    this.pointer = -1;
    this.head = this.tilt = 0;
    this.keys.clear();
    this.down.forEach((el) => el.classList.remove("held"));
    this.down.clear();
  }
  read(a: Listener) {
    const key = (...names: string[]) => Number(names.some((n) => this.keys.has(n)));
    let run = !!key("ShiftLeft", "ShiftRight"),
      listen = !!key("Space");
    for (const el of this.down.values()) {
      if (el.id === "b-listen") listen = true;
      else run = true;
    }
    const turn = clamp(this.side + (key("ArrowRight", "KeyD", "KeyL") - key("ArrowLeft", "KeyA", "KeyJ")), -1, 1);
    const forward = clamp(this.forward + key("ArrowUp", "KeyW") - key("ArrowDown", "KeyS"), -1, 1);
    const lateral = key("KeyE") - key("KeyQ");
    a.p.yaw += this.head;
    a.p.pitch = clamp(a.p.pitch + this.tilt + (key("KeyI") - key("KeyK")) * 1.446 * a.dt, -1.414, 1.425);
    this.head = this.tilt = 0;
    return { run, listen, turn, forward, lateral };
  }
}
