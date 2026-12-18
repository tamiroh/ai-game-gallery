import { tabFor } from "./cartography";
import {
  cableIndex,
  destinations,
  firstBus,
  firstTransit,
  marinaIndex,
  padIndex,
  shopIndex,
  sightIndex,
} from "./guide";
import { dist, district, places, type Point } from "./map";
import { platforms, transitLines } from "./transit";

const types = ["Tape", "Ride", "Transit", "Shop", "Sight"];
const tokens = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

function service(id: number) {
  if (id >= shopIndex) return "";
  if (id >= firstTransit) return transitLines[platforms[id - firstTransit].line].name;
  if (id >= firstBus) return "City Loop bus";
  const ride = id - places.length;
  if (ride >= padIndex) return "Helicopter";
  if (ride >= cableIndex) return "Cable car";
  if (ride >= marinaIndex) return "Water scooter";
  if (ride >= 2) return "Sky Line";
  return "";
}

function entry(point: (typeof destinations)[number], id: number) {
  const category = tabFor(id);
  const area = district(point.x, point.z);
  const kind = service(id) || types[category];
  const alias = id < places.length ? "tape " + (id + 1) : id >= sightIndex ? "sight " + (id - sightIndex + 1) : "";
  const title = point.name;
  const label = area === title ? kind : kind + "  ·  " + area;
  const name = tokens(title);
  const region = tokens(area);
  const subject = tokens(
    [
      kind,
      types[category],
      "id" in point ? point.id : "",
      "action" in point ? point.action : "",
      "kind" in point ? "music " + point.kind : "",
      id >= firstTransit && id < shopIndex ? "rail station train" : "",
      area === "Skyport" ? "airport" : "",
    ].join(" "),
  );
  const text = " " + tokens(id >= shopIndex ? point.detail : "") + " ";
  return { id, point, category, title, label, name, region, alias, subject, text };
}
type Entry = ReturnType<typeof entry>;
function relevance(place: Entry, query: string, words: string[]) {
  if (!query) return place.id >= sightIndex ? 1 : 0;
  const { name, region, subject, text } = place;
  if (name === query || place.alias === query) return 7;
  if (/^(?:tape|sight) [0-9]+$/.test(query)) return 0;
  if (name.startsWith(query)) return 6;
  if (name.includes(query)) return 5;
  if (region === query) return 4;
  if (words.every((word) => name.includes(word) || subject.includes(word) || region.includes(word))) return 3;
  if (
    words.every(
      (word) =>
        word.length > 1 &&
        (name.includes(word) ||
          subject.includes(word) ||
          region.includes(word) ||
          text.includes(" " + word + (word.length < 4 ? " " : ""))),
    )
  )
    return 2;
  return 0;
}
export class PlaceSearch {
  private dialog: HTMLDialogElement;
  private input: HTMLInputElement;
  private list: HTMLElement;
  private template: HTMLTemplateElement;
  private status: HTMLElement;
  private entries?: Entry[];
  private rows: HTMLElement[] = [];
  private cards = new Map<number, HTMLElement>();
  private marks: HTMLCollection;
  private current = -1;
  constructor(
    root: HTMLElement,
    signal: AbortSignal,
    private origin: () => Point,
    select: (id: number) => void,
  ) {
    this.dialog = root.querySelector("#directory")!;
    this.list = this.dialog.querySelector("#results")!;
    this.status = this.dialog.querySelector("#matches")!;
    this.template = this.dialog.querySelector("#search-row")!;
    this.marks = this.dialog.querySelector<HTMLTemplateElement>("#search-icons")!.content.children;
    this.input = this.dialog.querySelector("input")!;
    const choose = (row?: HTMLElement) => {
      if (!row) return;
      this.close();
      select(Number(row.dataset.id));
    };
    root.querySelector("#find-places")!.addEventListener("click", () => this.open(), { signal });
    this.dialog.querySelector("button")!.addEventListener("click", () => this.close(), { signal });
    this.input.addEventListener("input", () => this.refresh(), { signal });
    this.dialog.addEventListener(
      "click",
      (e) => {
        if (e.target === this.dialog) this.close();
        if (e.target instanceof Element) choose(e.target.closest<HTMLElement>("[role=option]") ?? undefined);
      },
      { signal },
    );
    this.dialog.addEventListener(
      "keydown",
      (e) => {
        e.stopPropagation();
        if (e.isComposing) return;
        if (e.key === "Escape") {
          e.preventDefault();
          this.close();
        } else if (e.target === this.input) {
          if (e.key === "Enter") {
            e.preventDefault();
            choose(this.rows[this.current]);
          } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (this.rows.length)
              this.activate((this.current + (e.key === "ArrowDown" ? 1 : -1) + this.rows.length) % this.rows.length);
          }
        }
      },
      { signal },
    );
    window.visualViewport?.addEventListener("resize", this.fit, { signal });
    window.visualViewport?.addEventListener("scroll", this.fit, { signal });
  }
  private fit = () => {
    if (!this.dialog.open) return;
    const viewport = window.visualViewport;
    this.dialog.style.setProperty("--room", (viewport?.height ?? innerHeight) + "px");
    this.dialog.style.setProperty("--offset", (viewport?.offsetTop ?? 0) + "px");
  };
  open() {
    if (this.dialog.open) return;
    this.input.value = "";
    this.dialog.showModal();
    this.fit();
    this.refresh();
    this.input.focus({ preventScroll: true });
  }
  close() {
    if (this.dialog.open) this.dialog.close();
  }
  private activate(i: number) {
    this.rows[this.current]?.setAttribute("aria-selected", "false");
    this.current = i;
    const row = this.rows[i];
    if (!row) {
      this.input.removeAttribute("aria-activedescendant");
      return;
    }
    row.setAttribute("aria-selected", "true");
    this.input.setAttribute("aria-activedescendant", row.id);
    row.scrollIntoView({ block: "nearest" });
  }
  private card(place: Entry) {
    let row = this.cards.get(place.id);
    if (!row) {
      row = this.template.content.firstElementChild!.cloneNode(true) as HTMLElement;
      row.id = "result-" + place.id;
      row.dataset.id = String(place.id);
      row.dataset.type = String(place.category);
      row.querySelector(".mark")!.append(this.marks[place.category].cloneNode(true));
      row.querySelector("b")!.textContent = place.title;
      row.querySelector("small")!.textContent = place.label;
      this.cards.set(place.id, row);
    }
    return row;
  }
  private refresh() {
    const p = this.origin();
    const query = tokens(this.input.value).replace(/^(tape|sight) 0+(\d+)$/, "$1 $2"),
      words = query.split(" ");
    const items = (this.entries ??= destinations.map(entry))
      .map((place) => ({ place, score: relevance(place, query, words), distance: dist(place.point, p) }))
      .filter((q) => q.score > 0)
      .sort((a, b) => b.score - a.score || a.distance - b.distance);
    this.status.textContent = !query
      ? "Nearby sights"
      : items.length === 0
        ? "No places found"
        : items.length === 1
          ? "1 place"
          : items.length + " places";
    this.rows[this.current]?.setAttribute("aria-selected", "false");
    this.rows = items.map(({ place, distance }) => {
      const row = this.card(place);
      row.querySelector("em")!.textContent =
        distance >= 1000 ? (distance / 1000).toFixed(1) + " km" : Math.round(distance) + " m";
      return row;
    });
    this.list.replaceChildren(...this.rows);
    this.list.scrollTop = 0;
    this.current = -1;
    this.activate(this.rows.length ? 0 : -1);
  }
}
