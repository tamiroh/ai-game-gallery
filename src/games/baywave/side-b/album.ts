import { type Memory, type Reel, spins, titles } from "./memory";
import { mail, stamp } from "./postage";
import { airmail } from "./airmail";

export function printStill(canvas: HTMLCanvasElement, filename: string) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const save = document.createElement("a");
    save.href = url;
    save.download = filename;
    save.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }, "image/png");
}

function paint(canvas: HTMLCanvasElement, id: number) {
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stamp(ctx, id, canvas.width);
}

export class Album {
  private section: HTMLElement;
  private card: HTMLCanvasElement;
  private stamps: HTMLButtonElement[];
  private selected = -1;
  private room: Reel = "line";
  private printed = "";
  private el(id: string) {
    return this.root.querySelector<HTMLElement>("#b-" + id)!;
  }
  constructor(
    private root: HTMLElement,
    private m: Memory,
    private travel: (to: Reel) => void,
    private note: (id: number) => void,
    signal: AbortSignal,
  ) {
    this.section = this.el("book");
    this.card = this.el("airmail") as HTMLCanvasElement;
    this.stamps = Array.from(this.el("stamps").querySelectorAll("button"));
    const click = (id: string, fn: () => void) => this.el(id).addEventListener("click", fn, { signal });
    this.stamps.forEach((b, id) => {
      b.addEventListener(
        "click",
        () => {
          this.select(id);
          this.note(id);
        },
        { signal },
      );
    });
    this.el("stamps").addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const i = this.stamps.indexOf(e.target as HTMLButtonElement);
        const b = this.stamps[(i + (e.key === "ArrowLeft" ? 3 : 1)) % 4];
        b.focus({ preventScroll: true });
        b.click();
      },
      { signal },
    );
    this.el("mini")
      .querySelectorAll("canvas")
      .forEach((canvas, i) => paint(canvas, i));
    click("album", () => this.show());
    click("close", () => this.hide(true));
    click("office", () => this.travel("post"));
    click("visit", () => {
      const id = this.selected;
      if (id < 0) return;
      this.travel(this.destination(id));
    });
    click("save-card", () => {
      printStill(this.card, "Baywave-Night-Post-" + (m.postmarks.join("") || "Hibiki") + ".png");
      this.card.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 260 });
    });
    this.hide();
  }
  get open() {
    return !this.section.hidden;
  }
  pause(room: Reel) {
    this.room = room;
  }
  private destination(id: number) {
    const { street, room } = mail[id];
    return this.room === street || (this.room !== room && spins(this.m, room)) ? room : street;
  }
  show() {
    this.el("recorder").hidden = true;
    this.section.hidden = false;
    const key = this.m.postmarks.join("") + "_" + this.m.returned;
    if (key !== this.printed) {
      airmail(this.card.getContext("2d")!, this.m);
      this.printed = key;
    }
    const current = mail.findIndex(
      (item) =>
        [item.street, item.room].some((q) => q === this.room) || (this.room === "solstice" && item.room === "globe"),
    );
    this.select(current);
    (this.stamps[current] ?? this.el("close")).focus({ preventScroll: true });
  }
  hide(focus = false) {
    this.section.hidden = true;
    this.el("recorder").hidden = false;
    if (focus) this.el("album").focus({ preventScroll: true });
  }
  private select(id: number) {
    this.selected = id;
    const address = this.el("address"),
      body = this.el("message"),
      visit = this.el("visit");
    visit.hidden = true;
    this.stamps.forEach((button, i) => button.setAttribute("aria-pressed", String(i === id)));
    if (id < 0) {
      address.textContent = "Hibiki  ·  Night Post";
      body.textContent = this.m.returned
        ? "The light was still on when I got back."
        : "The postman says he saw me here tomorrow.";
      return;
    }
    address.textContent = mail[id].title + "  ·  " + titles[this.destination(id)];
    body.textContent = mail[id].line;
    visit.hidden = false;
    visit.querySelector("span")!.textContent = "Step inside";
  }
}
