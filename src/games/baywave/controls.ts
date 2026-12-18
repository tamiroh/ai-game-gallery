import { clamp } from "./map";
import type { Control } from "./simulation";
import type { World } from "./world";

type Actions = { mode: () => string; trigger: (key: string) => void };
const bound = [
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "KeyI",
  "KeyJ",
  "KeyK",
  "KeyL",
  "Space",
  "ShiftLeft",
  "ShiftRight",
];
export class Controls {
  private tapped = false;
  private strike?: number;
  private keys = new Set<string>();
  private pointer = -1;
  private move = -1;
  private turn = 0;
  private thrust = 0;
  private knob: HTMLElement;
  private pedals = new Map<number, HTMLElement>();
  constructor(
    root: HTMLElement,
    signal: AbortSignal,
    private world: World,
    actions: Actions,
  ) {
    const stick = root.querySelector<HTMLElement>("#stick")!;
    this.knob = stick.querySelector("div")!;
    const canvas = root.querySelector<HTMLCanvasElement>("#street")!;
    const active = () => ["play", "photo"].includes(actions.mode());
    const keydown = (e: KeyboardEvent) => {
      if (actions.mode() === "dream" || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      const code = e.code === "NumpadEnter" ? "Enter" : e.code;
      if (code === "Enter" && e.repeat) {
        e.preventDefault();
        return;
      }
      if (actions.mode() === "jam") {
        if (code === "Enter" && e.target instanceof HTMLButtonElement) return;
        if (code === "Space" || code.startsWith("Key") || code === "Escape") e.preventDefault();
        if (!e.repeat) actions.trigger(code);
        return;
      }
      if (
        (e.target instanceof HTMLAnchorElement || e.target instanceof HTMLButtonElement) &&
        (code === "Space" || code === "Enter") &&
        !active()
      )
        return;
      if (e.target instanceof HTMLInputElement && code !== "Escape") return;
      if (code === "Enter" && actions.mode() === "menu") e.preventDefault();
      if (code === "Slash" && actions.mode() === "map") e.preventDefault();
      if (actions.mode() === "play" && this.world.sim.inClub && ["KeyA", "KeyS", "KeyD", "Space"].includes(code)) {
        e.preventDefault();
        if (!e.repeat) actions.trigger(code);
        return;
      }
      if (
        bound.includes(code) ||
        ((this.world.sim.flying || this.world.sim.diving) && (code === "KeyE" || code === "KeyQ"))
      ) {
        if (!active() && actions.mode() !== "menu") return;
        e.preventDefault();
        if (actions.mode() === "menu" && !e.repeat) actions.trigger("Enter");
        this.keys.add(code);
        if (code === "Space" && !e.repeat) {
          const sim = this.world.sim;
          if (sim.trip === "rosa" && actions.mode() === "play") actions.trigger(code);
          if (
            sim.golfing ||
            sim.playingTennis ||
            sim.trip === "fishing" ||
            sim.racing ||
            sim.diving ||
            sim.trip === "flock" ||
            sim.trip === "temple" ||
            sim.trip === "serenade" ||
            sim.floating ||
            sim.sailing
          )
            this.tapped = true;
          if (sim.playingTennis)
            this.strike =
              Number(this.keys.has("KeyD") || this.keys.has("ArrowRight")) -
              Number(this.keys.has("KeyA") || this.keys.has("ArrowLeft"));
        }
        if (actions.mode() === "photo" && code === "Space" && !e.repeat) actions.trigger("Enter");
      } else if (!e.repeat) actions.trigger(code);
    };
    window.addEventListener("keydown", keydown, { signal });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code), { signal });
    window.addEventListener("blur", () => this.clear(), { signal });
    let lastX = 0,
      lastY = 0;
    canvas.addEventListener(
      "pointerdown",
      (e) => {
        if (!active() || this.pointer >= 0) return;
        canvas.focus({ preventScroll: true });
        canvas.setPointerCapture(e.pointerId);
        this.pointer = e.pointerId;
        lastX = e.clientX;
        lastY = e.clientY;
        this.world.cameraHeld(true);
      },
      { signal },
    );
    canvas.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerId !== this.pointer || !active()) return;
        const gain =
          (e.pointerType === "touch" ? 2.91 : 2.531) / Math.max(460, Math.min(canvas.clientHeight, canvas.clientWidth));
        this.world.look((e.clientX - lastX) * gain, (e.clientY - lastY) * gain);
        lastX = e.clientX;
        lastY = e.clientY;
      },
      { signal },
    );
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (actions.mode() === "photo") {
          e.preventDefault();
          this.world.zoom(Math.exp(-e.deltaY * 0.0023));
        }
      },
      { signal, passive: false },
    );
    const steer = (e: PointerEvent) => {
      if (e.pointerId !== this.move) return;
      const box = stick.getBoundingClientRect(),
        r = box.width * 0.34;
      const x = clamp((e.clientX - box.left - box.width / 2) / r, -1, 1);
      const y = clamp((e.clientY - box.top - box.height / 2) / r, -1, 1);
      const d = Math.max(1, Math.hypot(x, y));
      this.turn = Math.sign(x) * clamp((Math.abs(x) - 0.142) / 0.858);
      this.thrust = -Math.sign(y) * clamp((Math.abs(y) - 0.1) / 0.9);
      this.knob.style.transform = `translate(${(x * r) / d}px, ${(y * r) / d}px)`;
    };
    stick.addEventListener(
      "pointerdown",
      (e) => {
        if (this.move >= 0) return;
        this.move = e.pointerId;
        stick.setPointerCapture(this.move);
        steer(e);
      },
      { signal },
    );
    stick.addEventListener("pointermove", steer, { signal });
    for (const id of [
      "brake",
      "boost",
      "ascend",
      "descend",
      "cast-line",
      "ring-bell",
      "feed",
      "sail-trim",
      "tambourine",
      "putt",
      "aim-left",
      "aim-right",
      "aim-flag",
    ]) {
      const element = root.querySelector<HTMLElement>("#" + id)!;
      element.addEventListener(
        "pointerdown",
        (e) => {
          e.preventDefault();
          element.setPointerCapture(e.pointerId);
          this.pedals.set(e.pointerId, element);
          if (
            (id === "brake" && this.world.sim.floating) ||
            id === "sail-trim" ||
            id === "putt" ||
            id === "cast-line" ||
            id === "feed" ||
            id === "ring-bell" ||
            id === "tambourine"
          )
            this.tapped = true;
          element.classList.add("held");
        },
        { signal },
      );
    }
    for (const el of root.querySelectorAll<HTMLButtonElement>("[data-chime]")) {
      const strike = () => {
        if (actions.mode() === "play" && this.world.sim.inClub) actions.trigger(el.dataset.chime!);
      };
      el.addEventListener(
        "pointerdown",
        (e) => {
          e.preventDefault();
          strike();
        },
        { signal },
      );
      el.addEventListener(
        "click",
        (e) => {
          if (!e.detail) strike();
        },
        { signal },
      );
    }
    for (const el of root.querySelectorAll<HTMLButtonElement>("[data-shot]")) {
      const swing = () => {
        if (actions.mode() !== "play" || !this.world.sim.playingTennis) return;
        this.tapped = true;
        this.strike = Number(el.dataset.shot);
      };
      el.addEventListener(
        "pointerdown",
        (e) => {
          e.preventDefault();
          swing();
        },
        { signal },
      );
      el.addEventListener(
        "click",
        (e) => {
          if (!e.detail) swing();
        },
        { signal },
      );
    }
    const release = (e: PointerEvent) => {
      if (e.pointerId === this.pointer) {
        this.pointer = -1;
        this.world.cameraHeld(false);
      }
      if (this.move === e.pointerId) this.releaseStick();
      this.pedals.get(e.pointerId)?.classList.remove("held");
      this.pedals.delete(e.pointerId);
    };
    for (const ev of ["pointercancel", "lostpointercapture", "pointerup"] as const)
      window.addEventListener(ev, release, { signal });
  }
  private releaseStick() {
    this.move = -1;
    this.knob.style.transform = "";
    this.turn = this.thrust = 0;
  }
  clear() {
    if (this.world.sim.golfing) this.world.sim.golf.cancelSwing();
    this.keys.clear();
    this.strike = undefined;
    this.tapped = false;
    this.releaseStick();
    this.pointer = -1;
    this.world.cameraHeld(false);
    for (const pedal of this.pedals.values()) pedal.classList.remove("held");
    this.pedals.clear();
  }
  values(): Control {
    const pressed = (...codes: string[]) => Number(codes.some((code) => this.keys.has(code)));
    let fast = !!pressed("ShiftLeft", "ShiftRight");
    const tapped = this.tapped,
      strike = this.strike;
    this.strike = undefined;
    let brake = !!pressed("Space") || tapped;
    this.tapped = false;
    let push = 0,
      turn = this.turn,
      lift = pressed("KeyE") - pressed("KeyQ");
    for (const el of this.pedals.values()) {
      if (el.id === "boost") {
        fast = true;
        push = 1;
      } else if (el.dataset.aim === "flag") push = 1;
      else if (el.dataset.aim) turn += Number(el.dataset.aim);
      else if (el.id === "ascend") lift++;
      else if (el.id === "descend") lift--;
      else brake = true;
    }
    return {
      lift: clamp(lift, -1, 1),
      throttle: clamp(pressed("KeyW", "ArrowUp") - pressed("KeyS", "ArrowDown") + (this.thrust || push), -1, 1),
      steer: strike ?? clamp(pressed("KeyD", "ArrowRight") - pressed("KeyA", "ArrowLeft") + turn, -1, 1),
      look: (pressed("KeyL") - pressed("KeyJ")) * 1.896,
      tilt: (pressed("KeyK") - pressed("KeyI")) * 1.446,
      fast,
      brake,
      tapped,
    };
  }
}
