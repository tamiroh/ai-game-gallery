import { sightFromHash } from "./sights";
import { reverseEntry } from "./side-b/memory";
export class Opening {
  private readonly screen: HTMLDialogElement;
  private readonly video: HTMLVideoElement;
  private readonly volume: HTMLButtonElement;
  private readonly progress: HTMLElement;
  private readonly reduce = matchMedia("(prefers-reduced-motion: reduce)");
  private cycle = 0;
  private watchdog = 0;
  private latest = -1;
  private manual = false;
  get active() {
    return this.screen.open;
  }
  waitForClose() {
    if (!this.active) return;
    return new Promise<void>((resolve) => this.screen.addEventListener("close", () => resolve(), { once: true }));
  }
  constructor(
    private root: HTMLElement,
    signal: AbortSignal,
    private muted: () => boolean,
    private focus: (show: boolean) => void,
  ) {
    this.screen = root.querySelector<HTMLDialogElement>("#opening")!;
    this.video = this.screen.querySelector("video")!;
    this.volume = this.screen.querySelector(".volume")!;
    this.progress = this.screen.querySelector(".progress")!;
    const { screen, video } = this;
    screen.addEventListener(
      "click",
      (e) => {
        if (this.volume.contains(e.target as Node)) this.toggle();
        else this.close();
      },
      { signal },
    );
    screen.addEventListener(
      "cancel",
      (e) => {
        e.preventDefault();
        this.close();
      },
      { signal },
    );
    root.querySelector("#watch-opening")!.addEventListener("click", () => this.play(true), { signal });
    window.addEventListener(
      "keydown",
      (e) => {
        if (!this.active || e.ctrlKey || e.altKey || e.metaKey) return;
        e.stopImmediatePropagation();
        const confirm = e.key === "Enter" || e.code === "Space";
        if (!confirm && e.key !== "Escape" && e.code !== "KeyV") return;
        e.preventDefault();
        if (e.repeat) return;
        if (e.code === "KeyV" || (confirm && e.target === this.volume)) this.toggle();
        else this.close();
      },
      { capture: true, signal },
    );
    video.addEventListener("ended", () => this.close(true), { signal });
    video.addEventListener("error", () => this.close(), { signal });
    video.addEventListener(
      "timeupdate",
      () => {
        if (!this.active || !Number.isFinite(video.duration)) return;
        this.progress.style.transform = `scaleX(${video.currentTime / video.duration})`;
      },
      { signal },
    );
    const visibility = () => {
      if (!this.active) return;
      if (document.hidden) video.pause();
      else void this.resume();
    };
    document.addEventListener("visibilitychange", visibility, { signal });
    window.addEventListener(
      "pagehide",
      () => {
        if (this.active) video.pause();
      },
      { signal },
    );
    window.addEventListener(
      "pageshow",
      (e) => {
        if (e.persisted) visibility();
      },
      { signal },
    );
    this.reduce.addEventListener(
      "change",
      (e) => {
        if (e.matches) this.close();
      },
      { signal },
    );
    signal.addEventListener("abort", () => this.close(), { once: true });
    const direct =
      !!reverseEntry(location.hash) || sightFromHash(location.hash) >= 0 || /^#tape-\d+$/.test(location.hash);
    if (!direct && !this.reduce.matches) this.play(false);
    root.removeAttribute("data-curtain");
  }
  private play(manual: boolean) {
    const { video, screen } = this;
    if (this.active || typeof screen.showModal !== "function" || !video.canPlayType("video/mp4")) return;
    this.manual = manual;
    this.latest = -1;
    this.cycle++;
    this.root.removeAttribute("data-arrival");
    this.progress.style.transform = "";
    const format = this.root.clientWidth < this.root.clientHeight ? "tall" : "wide";
    video.dataset.format = format;
    video.src = video.dataset[format]!;
    this.setMuted(this.muted());
    screen.showModal();
    this.focus(true);
    if (!document.hidden) void this.resume();
    this.watchdog = window.setInterval(() => {
      if (document.hidden) return;
      if (video.currentTime === this.latest) this.close();
      else this.latest = video.currentTime;
    }, 3500);
  }
  private async resume() {
    this.latest = -1;
    const key = ++this.cycle;
    const valid = () => this.active && this.cycle === key && !document.hidden;
    try {
      await this.video.play();
    } catch {
      if (!valid()) return;
      if (this.video.muted) {
        this.close();
        return;
      }
      this.setMuted(true);
      try {
        await this.video.play();
      } catch {
        if (valid()) this.close();
      }
    }
  }
  private setMuted(silent: boolean) {
    this.video.muted = silent;
    this.volume.setAttribute("aria-pressed", String(!silent));
    this.volume.title = silent ? "Turn sound on (V)" : "Mute opening (V)";
  }
  private toggle() {
    this.setMuted(!this.video.muted);
    if (this.video.paused) void this.resume();
  }
  close(complete = false) {
    if (!this.active) return;
    this.cycle++;
    clearInterval(this.watchdog);
    this.video.pause();
    this.screen.close();
    this.video.removeAttribute("src");
    this.video.load();
    this.focus(false);
    if (complete && !this.reduce.matches) this.root.dataset.arrival = "true";
    if (this.root.dataset.ready === "true" && !this.manual)
      this.root.querySelector<HTMLButtonElement>("#start")?.focus({ preventScroll: true });
  }
}
