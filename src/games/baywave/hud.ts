import { boardingTime, runTime } from "./pelican-line";
import { PlaceSearch } from "./place-search";
import { atBao } from "./square-sites";
import { walkStart } from "./coast-route";
import { lanternDeck } from "./lantern-pond";
import { chartCourse } from "./sea-chart";
import { durationText, knots, teamNames, marks, type Regatta } from "./regatta";
import { bunker, type Putting } from "./putt";
import { greens, linksPar } from "./links";
import { liftRoute, type Glider } from "./soaring";
import { inclineTime } from "./incline";
import { animals, photographicStars, type Dive } from "./reef";
import { type JazzSet, leadTime, nickname, solos } from "./bluehour";
import type { Tennis } from "./tennis";
import { finishColors, lapLength, medal, stopwatch, trophies, trackPose, type TimeTrial } from "./circuit";
import { species, type Angling } from "./fishing";
import { balloonPose } from "./aerostat";
import { helipads, nearestPad } from "./airspace";
import { Vector3 } from "three";
import { drawMap, frame, MapBackground, mapHit, overview, tabFor } from "./cartography";
import { district, height, inside, shore, places, venues, dist, type Point } from "./map";
import { platforms as transitStops, transitLines } from "./transit";
import { busStops } from "./cityloop";
import { platforms } from "./cable";
import { destinations, mapPin, sightIndex, shopIndex, tours, marinaIndex, firstTransit, firstBus } from "./guide";
import { stations } from "./railway";
import type { World } from "./world";
import { marinas } from "./water";
import type { Simulation } from "./simulation";

const meter = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + " km" : Math.round(n) + " m");
export const two = (n: number) => String(n).padStart(2, "0");
const countdown = (seconds: number) => Math.floor(Math.ceil(seconds) / 60) + ":" + two(Math.ceil(seconds) % 60);
export class Hud {
  private ids = new Map<string, HTMLElement>();
  private background = new MapBackground();
  private map: HTMLCanvasElement;
  private frame = overview();
  private preview: Point[] = [];
  private manual = false;
  private touring = false;
  private radar: HTMLCanvasElement;
  private bars: HTMLElement[];
  private rows: HTMLButtonElement[];
  readonly search: PlaceSearch;
  private last = -1;
  private edge = false;
  private compass = new Vector3();
  private toastUntil = -1;
  private sim: Simulation;
  selected = 0;
  pin?: Point;
  get sameRoute() {
    const route = this.sim.route;
    return this.selected === route.target && (!this.pin || (!!route.pin && dist(route.pin, this.pin) < 0.5));
  }
  listening = -1;
  constructor(
    private root: HTMLElement,
    private w: World,
    signal: AbortSignal,
    select: (id: number, pin?: Point) => void,
  ) {
    this.sim = w.sim;
    signal.addEventListener("abort", () => this.background.dispose(), { once: true });
    for (const el of root.querySelectorAll<HTMLElement>("[id]")) this.ids.set(el.id, el);
    this.bars = Array.from(root.querySelectorAll<HTMLElement>(".equalizer i"));
    this.radar = this.el("radar") as HTMLCanvasElement;
    this.map = this.el("chart") as HTMLCanvasElement;
    const template = this.el("place-row") as HTMLTemplateElement;
    this.rows = destinations.map((place, i) => {
      const row = template.content.firstElementChild!.cloneNode(true) as HTMLButtonElement;
      row.dataset.place = String(i);
      const offset =
        i >= sightIndex
          ? sightIndex
          : i >= shopIndex
            ? shopIndex
            : i >= firstBus
              ? firstBus
              : i >= places.length
                ? places.length
                : 0;
      row.querySelector(".number")!.textContent =
        i >= firstTransit && i < shopIndex
          ? transitStops[i - firstTransit].code
          : String(i - offset + 1).padStart(2, "0");
      row.querySelector(".place-name")!.textContent =
        i >= firstTransit && i < shopIndex ? transitStops[i - firstTransit].title : place.name;
      row.addEventListener("click", () => select(i), { signal });
      return row;
    });
    this.el("list").replaceChildren(...this.rows);
    this.search = new PlaceSearch(root, signal, () => this.sim.p, select);
    const touches = new Map<number, Point>();
    let dragged = false;
    const zoom = (factor: number, x = 0, z = 0) => {
      const f = this.frame;
      const span = frame(0, 0, f.span * factor).span;
      this.frame = frame(f.x + x * (f.span - span), f.z + z * (f.span - span), span);
      this.redraw();
    };
    this.el("locate").addEventListener(
      "click",
      () => {
        const { x, z } = this.sim.p;
        this.frame = frame(x, z, Math.min(636, this.frame.span));
        this.redraw();
      },
      { signal },
    );
    this.el("zoom-city").addEventListener(
      "click",
      () => {
        this.frame = overview();
        this.redraw();
      },
      { signal },
    );
    this.el("zoom-map-in").addEventListener("click", () => zoom(0.635), { signal });
    this.el("zoom-map-out").addEventListener("click", () => zoom(1.576), { signal });
    this.map.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const box = this.map.getBoundingClientRect();
        zoom(
          Math.exp(e.deltaY * 0.00181),
          (e.clientX - box.left) / box.width - 0.5,
          (e.clientY - box.top) / box.height - 0.5,
        );
      },
      { signal, passive: false },
    );
    this.map.addEventListener(
      "pointerdown",
      (e) => {
        this.map.setPointerCapture(e.pointerId);
        touches.set(e.pointerId, { x: e.clientX, z: e.clientY });
        dragged = touches.size > 1;
      },
      { signal },
    );
    this.map.addEventListener(
      "pointermove",
      (e) => {
        const a = touches.get(e.pointerId);
        if (!a) return;
        const b = { x: e.clientX, z: e.clientY };
        if (!dragged && dist(a, b) < 4) return;
        dragged = true;
        const other = Array.from(touches.values()).find((p) => p !== a);
        touches.set(e.pointerId, b);
        const box = this.map.getBoundingClientRect();
        if (other) {
          zoom(
            dist(other, a) / Math.max(4, dist(other, b)),
            ((other.x + a.x) * 0.5 - box.left) / box.width - 0.5,
            ((other.z + a.z) * 0.5 - box.top) / box.height - 0.5,
          );
        } else {
          const f = this.frame;
          this.frame = frame(
            f.x + ((a.x - b.x) * f.span) / box.width,
            f.z + ((a.z - b.z) * f.span) / box.width,
            f.span,
          );
          this.redraw();
        }
      },
      { signal },
    );
    this.map.addEventListener(
      "pointerup",
      (e) => {
        if (!touches.delete(e.pointerId) || dragged) return;
        const route = this.sim.route;
        const { id, point, zoom } = mapHit(
          this.map,
          e.clientX,
          e.clientY,
          this.frame,
          route.pin,
          this.selected,
          this.touring,
        );
        if (zoom) {
          this.frame = zoom;
          this.redraw();
          return;
        }
        const pin = id < 0 ? route.guide.snap(point) : id === mapPin ? route.pin : undefined;
        if (id < 0 && !pin) return;
        this.manual = true;
        select(pin ? mapPin : id, pin);
        this.manual = false;
      },
      { signal },
    );
    this.map.addEventListener("lostpointercapture", (e) => touches.delete(e.pointerId), { signal });
  }
  redraw() {
    drawMap(
      this.map,
      this.background,
      this.sim,
      this.w.heading,
      false,
      this.selected,
      this.preview,
      this.frame,
      this.touring,
    );
  }
  el(id: string) {
    return this.ids.get(id)!;
  }
  text(key: string, value: string) {
    const el = this.el(key);
    if (el.textContent !== value) el.textContent = value;
  }
  toast(title: string, label: string, seconds = 2.86) {
    this.text("toast-label", label);
    this.text("toast-title", title);
    this.toastUntil = this.sim.seconds + seconds;
    this.el("toast").hidden = false;
  }
  clear() {
    this.toastUntil = -1;
    this.last = -1;
  }
  select(index: number, pin?: Point) {
    const sim = this.sim;
    this.pin = index === mapPin ? (pin ?? sim.route.pin) : undefined;
    this.selected = index;
    const q = this.pin
      ? {
          ...this.pin,
          name: district(this.pin.x, this.pin.z),
          detail: "Follow the yellow route to this spot. Tap another street to move the pin.",
        }
      : destinations[index];
    const tabs = ["tape-tab", "tour-tab", "bus-tab", "shop-tab", "sight-tab"].map((id) => this.el(id));
    const tab = this.pin ? tabs.findIndex((t) => t.getAttribute("aria-pressed") === "true") : tabFor(index);
    this.touring = tab === 4;
    const isPlace = tab === 0;
    const station = index >= firstTransit && index < shopIndex ? transitStops[index - firstTransit] : null;
    const found = sim.collected.has(index);
    tabs.forEach((button, i) => button.setAttribute("aria-pressed", String(tab === i)));
    this.rows.forEach((row, i) => {
      row.hidden = tabFor(i) !== tab;
      row.dataset.pin = String(sim.route.target === i);
      row.dataset.done = String(sim.collected.has(i));
      row.setAttribute("aria-pressed", String(index === i));
    });
    this.text("total", sim.collected.size + " / " + places.length);
    const train = sim.trip === "transit" && station ? sim.transit.current.directions(index - firstTransit) : undefined;
    const path = train?.path ?? sim.route.guide.find(sim.trailhead, q, sim.afloat, sim.flying);
    let length = 0;
    for (let i = 1; i < path.length; i++) length += dist(path[i - 1], path[i]);
    this.preview = path;
    if (!this.manual) {
      const xs = path.map((q) => q.x),
        zs = path.map((q) => q.z);
      xs.push(sim.p.x, q.x);
      zs.push(sim.p.z, q.z);
      const west = Math.min(...xs),
        east = Math.max(...xs),
        north = Math.min(...zs),
        south = Math.max(...zs);
      const span = Math.max(tab === 4 && !this.pin ? 396 : 916, (east - west) * 1.338, (south - north) * 1.338);
      this.frame = train?.change
        ? frame(1794, 73, 2946)
        : station
          ? station.line === 0
            ? frame(2153, 76, 2927)
            : frame(1790, -153, 1982)
          : tab === 2 && !this.pin
            ? frame(131, -15, 1614)
            : frame((west + east) * 0.5, (north + south) * 0.5, span);
    }
    this.redraw();
    this.text(
      "kind",
      (this.pin
        ? "Map pin"
        : found
          ? "Recorded"
          : isPlace
            ? "Sound tape"
            : tab === 4
              ? "City sight"
              : tab === 3
                ? "Music spot"
                : station
                  ? transitLines[station.line].name
                  : tab === 2
                    ? "City Loop"
                    : "Ride") +
        "  ·  " +
        meter(length),
    );
    this.text("selection", found ? places[index].sound : q.name);
    this.text(
      "story",
      this.pin || found || !isPlace
        ? q.detail
        : "Find the glowing tape in " + district(q.x, q.z) + " to record this sound.",
    );
    if (train) {
      const when = train.seconds > 0 ? countdown(train.seconds) : "Now";
      this.text("kind", sim.transit.current.route.name + "  ·  " + (train.change ? "Change in " : "Arrival ") + when);
      this.text(
        "story",
        train.change
          ? "Get off at " +
              train.stop.title +
              " and walk to " +
              transitLines[station!.line].name +
              ". The route stays on your map."
          : "Set this stop to get off automatically when the train arrives.",
      );
    }
    if (sim.flying) {
      const pad = helipads[nearestPad(q).id];
      this.text(
        "story",
        "Fly to " +
          pad.name +
          " and land to " +
          (dist(pad, q) < 1 ? "return to the street." : "continue on the ground."),
      );
    }
    this.el("playback").hidden = !found;
    const stop =
      !found && (isPlace || tab === 4) && !this.pin && length > 127 ? sim.route.guide.taxi(index) : undefined;
    const taxi = stop && stop.meters + 35 < length;
    this.el("travel").hidden = !found && !taxi;
    this.text("travel-name", taxi ? "Taxi nearby · " + meter(stop.meters) + " left" : "Fast travel here");
    this.el("pin").querySelector("span")!.textContent = this.sameRoute
      ? train
        ? "Clear stop"
        : "Clear route"
      : train
        ? train.change
          ? "Set transfer"
          : "Set stop"
        : "Set route";
    this.rows[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  buffering = false;
  hitPlayback(id: number, waiting = false) {
    this.buffering = waiting;
    this.el("playback").setAttribute("aria-busy", String(waiting));
    this.listening = id;
    this.el("playback").setAttribute("aria-pressed", String(id >= 0));
    this.el("playback").setAttribute(
      "aria-label",
      waiting ? "Cancel loading recording" : id >= 0 ? "Stop recording playback" : "Play recording",
    );
  }
  private jazz(q: JazzSet) {
    const shell = this.el("set-list");
    if (shell.dataset.phase !== q.phase) shell.dataset.phase = q.phase;
    this.text("last-show", q.record.shows ? "Best  " + q.record.best.toLocaleString("en-US") : "");
    this.el("last-show").hidden = !q.record.shows;
    if (q.phase === "listen") return;
    const score = q.score.toLocaleString("en-US");
    if (q.phase === "result") {
      this.text("show-verdict", nickname(q.score));
      this.text("score-result", score);
      this.text("best-result", q.improved ? "New best" : "Best  " + q.record.best.toLocaleString("en-US"));
      this.text("show-perfect", String(q.good));
      this.text("show-played", q.made + " / " + solos);
      this.text("show-streak", q.longest + "×");
      return;
    }
    this.text("count-music", score);
    this.text("show-chain", q.combo + "×");
    this.el("phrase").style.transform = `scaleX(${q.progress})`;
    const feedback = this.el("notation");
    const delta = q.time - q.event;
    const count = q.elapsed < -0.17 && !q.feedback;
    feedback.dataset.hit = String(delta < 0.531 && !!q.combo);
    this.text(
      "notation",
      count ? "Ready   " + Math.ceil(-q.elapsed * 2) : delta < 0.684 && q.feedback ? q.feedback : "",
    );
    feedback.style.transform = `scale(${count ? 1 : 1 + Math.max(0, 0.173 - delta)})`;
    for (const [i, cue] of q.cues.entries()) {
      const node = this.el("cue-" + i);
      const wait = cue.at - q.time;
      const show = cue.grade === 0 && wait <= leadTime;
      if (node.hidden === show) node.hidden = !show;
      if (!show) continue;
      const lane = String(cue.lane);
      if (node.dataset.lane !== lane) node.dataset.lane = lane;
      node.style.top = (1 - wait / leadTime) * 100 + "%";
    }
    for (let i = 0; i < 3; i++) this.el("vibe-" + i).classList.toggle("struck", q.time - q.strikes[i] < 0.147);
    for (let i = 0; i < 4; i++) {
      const age = (((q.time - i * 0.5) % 2) + 2) % 2;
      this.el("beat-" + i).style.top = 100 + ((age < 0.257 ? age : age - 2) * 100) / leadTime + "%";
    }
  }
  private golf(q: Putting) {
    const ended = q.phase === "finish",
      scored = q.phase === "score" || ended;
    const panel = this.el("greens");
    panel.dataset.lock = String(scored);
    panel.dataset.roll = String(!q.aiming && !scored);
    this.text("green-number", q.hole + 1 + " / " + greens.length);
    this.text("green-name", q.green.name);
    this.text("green-par", "Par " + q.green.par);
    this.text(
      "green-count",
      scored
        ? q.strokes + (q.strokes === 1 ? " stroke" : " strokes")
        : "Shot " + Math.min(8, q.strokes + Number(q.aiming)),
    );
    this.text("green-total", q.score);
    this.text("green-pin", q.distance.toFixed(1) + " m to pin");
    this.text(
      "green-lie",
      bunker(q.green, q.ball.x, q.ball.z) ? "Sand" : q.phase === "rolling" ? "Rolling" : q.strokes ? "Green" : "Tee",
    );
    this.el("scorecard").hidden = !scored;
    this.text(
      "putt-label",
      ended ? "Play again" : scored ? "Next hole" : q.phase === "charge" ? "Release" : "Hold to putt",
    );
    if (scored) {
      this.text("putt-round", ended ? "Pearl Links  ·  Par " + linksPar : q.green.name + "  ·  Par " + q.green.par);
      this.text("cup-label", ended ? q.trophy : q.label);
      this.text(
        "round-score",
        q.total +
          (q.total === 1 ? " stroke" : " strokes") +
          "  ·  " +
          (ended ? (q.newBest ? "New best!" : "Best " + q.best) : "Next up  ·  " + greens[q.hole + 1].name),
      );
      greens.forEach((g, n) => {
        const cell = this.el("green-" + n),
          value = q.card[n];
        cell.dataset.score = !value ? "" : value < g.par ? "under" : value > g.par ? "over" : "par";
        cell.querySelector("b")!.textContent = String(value ?? g.par);
      });
    } else if (q.aiming) {
      const frac = q.power / q.powerLimit;
      this.el("putt-force").style.transform = "scaleX(" + frac + ")";
      this.el("putt-zone").style.left = (q.cue / q.powerLimit) * 100 + "%";
      this.el("putt-hand").style.left = frac * 100 + "%";
      this.text("putt-tip", q.phase === "charge" ? "Release to putt" : "Gold marks pin range");
      this.text("putt-speed", Math.round(q.power * 100) + "%");
    }
  }
  private gamePoint(q: Tennis) {
    const panel = this.el("match");
    const { phase, serve, score, record, remaining } = q;
    panel.dataset.phase = phase;
    panel.dataset.open = String(q.open);
    panel.dataset.sweet = String(q.sweet);
    this.el("home-row").classList.toggle("serving", serve === 1);
    this.el("away-row").classList.toggle("serving", serve === -1);
    this.text("home-points", String(score[0]));
    this.text("away-points", String(score[1]));
    this.text("rally-count", q.rally ? "Rally " + q.rally : q.longest ? "Best " + q.longest : "");
    const ready = phase === "ready" && serve === 1;
    const ended = phase === "result",
      scored = phase === "point";
    const call = this.el("rally-call");
    call.hidden = !ended && !scored;
    this.el("court-lesson").hidden = !ready || q.game > 0;
    this.el("serve").hidden = !ready && !ended;
    this.el("swing-aim").hidden = ready || scored || ended;
    this.text("serve-label", ended ? "Play again" : "Serve");
    if (ended || scored) {
      const won = q.winner === 1;
      call.dataset.won = String(won);
      this.text("line-call", ended ? "College Open   ·   " + score[0] + " – " + score[1] : q.reason);
      this.text("point-call", ended ? (won ? "You win!" : "Haru wins") : won ? "Your point" : "Haru’s point");
      this.text(
        "career",
        ended ? "Won " + record.wins + " of " + record.matches + "   ·   Best rally " + record.longest : "",
      );
    } else {
      const aim = q.aim < -0.32 ? "Left" : q.aim > 0.32 ? "Right" : "Center";
      const cue = q.tapped ? (q.early ? "Early" : q.quality > 0.9 ? "Perfect!" : aim) : q.open ? "Swing!" : "Get ready";
      this.text("swing-now", q.incoming ? cue : phase === "flight" ? "In play" : serve === 1 ? "Serving" : "Receiving");
      this.el("swing-tick").style.left = 100 * Math.min(0.992, Math.max(0, q.incoming ? 1 - remaining : 0)) + "%";
    }
  }
  private angling(f: Angling) {
    const panel = this.el("fishing-hud"),
      phase = f.phase;
    if (panel.dataset.phase !== phase) panel.dataset.phase = phase;
    this.el("landing-log").hidden = !f.records;
    panel.hidden = f.records;
    if (f.records) {
      this.text("landed-total", f.speciesCount + " / " + species.length + "  ·  " + f.log.count + " caught");
      for (let i = 0; i < species.length; i++) {
        const best = f.log.best[i];
        this.el("catch-" + i).dataset.locked = String(!best);
        this.text("fish-name-" + i, best ? species[i].name : "Unknown");
        this.text("fish-size-" + i, best ? best + " cm" : "?");
      }
      return;
    }
    let title = "Hold to cast",
      detail = "Release on blue to find a shoal",
      action = "Cast";
    const meter = this.el("catch-meter");
    const zone = this.el("shoal-band");
    const marker = this.el("line-marker");
    const line = this.el("line-left");
    meter.hidden = phase !== "aim" && phase !== "fight";
    line.hidden = phase !== "fight";
    let urgency = false;
    if (phase === "aim") {
      title = "Cast  ·  " + Math.round(f.distance) + " m";
      zone.style.left = (f.aiming - 0.129) * 100 + "%";
      marker.style.left = 100 * f.power + "%";
      action = "Release";
    } else if (phase === "cast") {
      title = "Casting…";
      detail = "Watch the float";
      action = "Wait";
    } else if (phase === "wait") {
      title = f.shoal ? "On the shoal" : "Line in the water";
      detail = "Wait for a bite";
      action = "Wait";
    } else if (phase === "bite") {
      title = "Bite!";
      detail = "Press now to set the hook";
      action = "Hook!";
      urgency = true;
    } else if (phase === "fight") {
      const high = f.tension > 0.779,
        low = f.tension < 0.226;
      title = high ? "Release!" : low ? "Reel in!" : "Keep it in the green";
      urgency = high || (low && f.danger > 0.39);
      detail = high ? "Ease the tension" : low ? "Hold to tighten the line" : "Hold to reel · Let go to ease";
      action = high ? "Ease off" : "Reel";
      zone.style.left = "22.2%";
      marker.style.left = 100 * f.tension + "%";
      this.el("reel-progress").style.transform = "scaleX(" + (1 - f.line) + ")";
      this.text("reel-distance", Math.ceil(f.distance * f.line) + " m");
    } else if (phase === "miss") {
      title = f.escape;
      detail = "Hold to try again";
      action = "Retry";
    } else if (phase === "catch") {
      title = species[f.species].name + "  ·  " + f.length + " cm";
      const status = f.record ? "New record" : "Best " + f.log.best[f.species] + " cm";
      detail = status + "  ·  Hold to release & cast";
      action = "Recast";
    }
    panel.classList.toggle("urgent", urgency);
    panel.classList.toggle("pressed", f.reeling || phase === "aim");
    this.text("cast-title", title);
    this.text("cast-hint", detail);
    this.text("cast-action", action);
  }
  private lap(q: TimeTrial) {
    const panel = this.el("lap-hud");
    panel.dataset.phase = q.phase;
    const pos = q.pose;
    const wrap = (id: string, p: { x: number; z: number; yaw: number }) =>
      this.el(id).setAttribute("transform", `translate(${p.x} ${p.z}) rotate(${(p.yaw * 180) / Math.PI})`);
    wrap("lap-arrow", pos);
    const replay = q.replay;
    this.el("lap-ghost").style.display = replay ? "" : "none";
    if (replay) wrap("lap-ghost", replay);
    this.text("lap-time", stopwatch(q.elapsed));
    this.text("lap-best", q.bestTime ? stopwatch(q.bestTime) : "—");
    this.text("lap-speed", String(Math.round(q.speed * 3.6)));
    this.text("lap-energy", Math.round(q.energy * 100) + "%");
    this.text("lap-power", q.braking ? "Regen" : q.boost ? "Boosting" : "Boost");
    this.el("lap-progress").style.transform = "scaleX(" + Math.min(1, q.distance / lapLength) + ")";
    this.el("lap-charge").style.transform = "scaleX(" + q.energy + ")";
    panel.style.setProperty("--tint", q.boost ? "#89ecff" : q.energy < 0.257 ? "#ff996c" : "var(--mint)");
    const box = this.el("lap-delta");
    const split = q.sector > 0 && q.elapsed - q.splitTime < 2.48;
    const delta = split ? q.splitDelta : q.delta;
    box.hidden = q.phase !== "lap" || !q.previous || q.elapsed < 0.184;
    box.classList.toggle("behind", delta > 0);
    if (!box.hidden) this.text("lap-delta", (delta > 0 ? "+" : "") + delta.toFixed(3));
    const turn = q.turn;
    const remaining = (turn?.at ?? lapLength) - q.distance;
    const hint = q.hint;
    this.text("lap-turn", turn ? (trackPose(turn.at).curve > 0 ? "↱" : "↰") : "⚑");
    this.text("lap-name", turn?.name ?? "Finish");
    this.text("lap-ahead", remaining > 35 ? Math.round(remaining / 5) * 5 + " m" : turn ? "Apex" : "Sprint");
    const call = this.el("lap-callout");
    let text = "",
      warn = false,
      big = false;
    if (q.phase === "countdown") {
      text = String(Math.ceil(q.countdown));
      big = true;
    } else if (q.phase === "lap") {
      if (q.elapsed < 0.813) {
        text = "Go!";
        big = true;
      } else if (q.speed < 0.14 && !q.braking) text = "Accelerate";
      else if (q.offTrack) {
        text = "Off track";
        warn = true;
      } else if (q.speed > hint.speed + 0.45 && hint.braking > 7) {
        text = "Brake";
        warn = true;
      } else if (split) text = "Sector " + q.sector + " · " + stopwatch(q.splitTime);
      else if (q.boost) text = "Boost";
    } else if (q.phase === "finish") {
      const id = medal(q.elapsed);
      panel.style.setProperty("--medal", finishColors[id]);
      this.text("lap-prize", trophies[id]);
      this.text("lap-final", stopwatch(q.elapsed));
      this.text(
        "lap-outcome",
        q.improved
          ? "New personal best" + (q.previous ? " · −" + (q.previous - q.elapsed).toFixed(3) + " s" : "")
          : "Best · " + stopwatch(q.previous),
      );
    }
    call.classList.toggle("warn", warn);
    call.classList.toggle("big", big);
    call.hidden = !text;
    this.text("lap-callout", text);
  }
  private underwater(q: Dive, album: boolean) {
    const count = q.count + " / " + animals.length;
    this.el("album").hidden = !album;
    this.el("swim-display").hidden = album;
    if (album) {
      this.text("album-tally", "★ " + q.stars + " / " + 3 * animals.length);
      for (let i = 0; i < animals.length; i++) {
        this.el("species-" + i).setAttribute("aria-pressed", String(i === q.guide));
        const image = this.el("reef-print-" + i) as HTMLImageElement;
        const plate = q.log[i],
          stars = this.el("fish-stars-" + i);
        image.hidden = stars.hidden = !plate;
        if (plate) {
          if (image.getAttribute("src") !== plate.image) image.src = plate.image;
          this.text("fish-stars-" + i, "★".repeat(photographicStars(plate.score)));
        } else if (image.hasAttribute("src")) image.removeAttribute("src");
      }
      return;
    }
    const i = q.subject,
      found = i >= 0,
      guide = animals[q.guide];
    this.text("seen", count);
    this.text("depth", (-q.y).toFixed(1));
    this.el("depth-arc").setAttribute("stroke-dasharray", Math.min(175, -q.y * 6.22).toFixed(2) + " 176");
    let area = "Coral Reef",
      near = 28;
    for (const a of animals) {
      const dist = Math.hypot(q.x - a.x, q.z - a.z);
      if (dist < near) {
        near = dist;
        area = a.area;
      }
    }
    this.text("reef-area", area);
    this.el("neutral").hidden = found;
    const frame = this.el("frame-fish");
    frame.hidden = this.el("reef-subject").hidden = !found;
    if (found) {
      this.text("species", animals[i].name);
      const stars = photographicStars(q.quality);
      this.text("shot-rating", "★".repeat(stars) + "☆".repeat(3 - stars));
      frame.style.left = Math.min(81, Math.max(19, (1 + q.aimX) * 50)).toFixed(2) + "%";
      frame.style.top = Math.min(83, Math.max(17, (1 + q.aimY) * 50)).toFixed(2) + "%";
      frame.style.color = stars === 3 ? "var(--gold)" : "var(--aqua)";
    }
    this.el("track-fish").setAttribute("aria-pressed", String(q.locked));
    this.el("follow-arrow").style.transform = "rotate(" + q.bearing.toFixed(3) + "rad)";
    this.el("finder").hidden = !guide;
    if (guide) {
      const name = (q.locked ? (q.visible ? "Tracking" : "Swim to") : "Follow") + " " + guide.name.toLowerCase();
      this.text("fish-guide", name + " · " + meter(q.range));
    }
    this.el("strobe").style.opacity = String(q.flash * q.flash * 0.857);
    const message = q.messageTime > 0 ? q.message : q.border ? "Edge of the reef" : "";
    this.text("dive-news", message);
    this.el("dive-news").hidden = !message;
  }
  private soaring(q: Glider, heading: number) {
    const title = q.completed
      ? q.personal
        ? "Personal best"
        : q.assisted
          ? "Sky tour"
          : "Course clear"
      : "Lift " + (q.next + 1) + " / " + liftRoute.length;
    this.text("air-target", title);
    this.text("air-range", q.completed ? meter(q.travel) : meter(q.distance));
    this.text(
      "air-clock",
      two(Math.floor((q.completed || q.clock) / 60)) + ":" + two(Math.floor((q.completed || q.clock) % 60)),
    );
    this.text("air-climb", (q.climb > 0 ? "+" : "") + q.climb.toFixed(1) + " m/s");
    this.el("air-climb").style.color = q.climb > 0.8 ? "var(--mint)" : "";
    this.el("air-bearing").style.transform = "rotate(" + (q.angle - heading) + "rad)";
    this.el("air-progress").style.transform = "scaleX(" + q.next / liftRoute.length + ")";
    this.el("soaring-guide").setAttribute("aria-pressed", String(q.guided));
    this.el("soaring-guide").hidden = !!q.completed;
    this.text("air-guide", q.guided ? "Steering" : "Auto steer");
    const record = q.best ? "Best · " + stopwatch(q.best) : "";
    const tip = q.boundary
      ? "Turning back to Hibiki"
      : q.completed
        ? q.clock - q.lastGate < 7
          ? "All lifts found · Keep exploring"
          : record
        : q.clock - q.lastGate < 1.88
          ? "Lift " + q.next + " cleared"
          : q.clock < 3.849
            ? q.guided
              ? "Turn to take control"
              : "Fly through the turquoise rings"
            : q.clock < 7.546
              ? record || (q.guided ? "" : "Auto steer for a scenic flight")
              : q.thermal > 0.71
                ? "Riding a thermal"
                : "";
    this.text("air-title", tip);
  }
  private sailing(r: Regatta) {
    const q = r.player;
    const ready = r.phase === "ready",
      over = r.finished;
    const rank = ["1st", "2nd", "3rd", "4th"][r.place - 1];
    this.el("sail-brief").hidden = !ready && !over;
    if (ready || over) {
      this.text(
        "sail-event",
        over ? (r.place === 1 ? "Regatta won!" : rank + " place") + "  ·  " + durationText(q.time) : "Alba Regatta",
      );
      this.text(
        "sail-advice",
        over
          ? teamNames[r.boats.reduce((a, b) => (a.progress > b.progress ? a : b)).id] + " wins the race"
          : r.pilot
            ? "Tap Trim sail as the wind changes."
            : "Steer between the red and green buoys.",
      );
      this.text("sail-best", r.best ? (r.improved ? "Personal best" : "Best") + "  ·  " + durationText(r.best) : "");
    }
    this.text("sail-command", ready ? "Set sail" : over ? "Sail again" : r.active ? "Trim sail" : "Get ready");
    this.text("sail-speed", knots(q.speed));
    const manual = !r.pilot || r.manual > 0;
    this.text("sail-guide", manual ? (r.pilot ? "Steering" : "Manual") : "Auto helm");
    this.el("sail-auto").setAttribute("aria-pressed", String(r.pilot));
    this.el("sail-auto").toggleAttribute("disabled", over);
    this.el("sail-trim").toggleAttribute("disabled", r.countdown > 0);
    this.el("sail-direction").style.transform = "rotate(" + (over ? 0 : q.direction) + "rad)";
    this.text("mark-range", over ? "Complete" : meter(q.distance));
    this.text("next-mark", over ? "Finish" : "Gate " + (q.count + 1) + " / " + marks.length);
    this.text("sail-rank", ready || r.countdown ? teamNames[0] : rank + " / 4");
    this.text("sail-time", durationText(over ? q.time : r.elapsed));
    this.text("wind-speed", knots(q.wind) + " kt");
    this.el("sail-aim").style.left = 7.5 + 85 * q.sweet + "%";
    this.el("sail-set").style.left = 7.5 + 85 * q.sheet + "%";
    const diff = q.sheet - q.sweet;
    const hint = Math.abs(diff) < 0.088 ? "Perfect" : diff > 0 ? "Tighten" : "Ease";
    this.text("sail-effort", r.active ? (q.luffing ? "Headwind" : hint) : over ? rank : "Ready");
    this.el("sail-effort").style.color = Math.abs(diff) > 0.088 ? "var(--gold)" : "var(--mint)";
    const warning = q.recovering
      ? "Back to the course"
      : q.away > 0.861
        ? "Turn back to the gate"
        : q.luffing && manual
          ? "Turn out of the wind"
          : "";
    const cue = r.flash > 0 ? (q.count ? "Gate " + q.count + " cleared" : "Go!") : warning;
    this.el("sail-signal").dataset.count = String(r.countdown > 0 || (r.active && r.elapsed < 1.073));
    this.text("sail-signal", r.countdown ? String(Math.ceil(r.countdown)) : r.active ? cue : "");
    if (this.sim.seconds - this.last >= 0.053 || this.sim.seconds < this.last || r.clock < 0.67)
      chartCourse(this.el("sail-track") as HTMLCanvasElement, r);
  }
  draw() {
    const levels = this.w.view.light.bands.value;
    this.bars.forEach((bar, i) => (bar.style.transform = `scaleY(${(0.112 + 0.866 * levels[i * 5] ** 2).toFixed(2)})`));
    const w = this.w,
      s = this.sim,
      t = s.seconds;
    const tour = s.trip !== "none" && !s.paddling;
    const pool = String(s.floating);
    if (this.root.dataset.pool !== pool) {
      this.root.dataset.pool = pool;
      this.text("brake-label", s.floating ? "Splash" : "Brake");
      this.el("brake").setAttribute("aria-label", s.floating ? "Splash" : "Brake");
    }
    this.root.dataset.glider = String(s.gliding);
    this.el("soaring").hidden = !s.gliding;
    if (s.gliding) this.soaring(s.glider, w.heading);
    this.root.dataset.sailing = String(s.sailing);
    this.el("sailing").hidden = !s.sailing;
    if (s.sailing) this.sailing(s.regatta);
    this.root.dataset.race = String(s.sailing || s.golfing || s.racing || s.playingTennis || s.inClub || s.diving);
    this.root.dataset.dive = String(s.diving);
    this.root.dataset.album = String(s.diving && !!s.seat);
    this.el("diving").hidden = !s.diving;
    if (s.diving) this.underwater(s.dive, !!s.seat);
    this.root.dataset.jazz = String(s.inClub);
    this.el("session").hidden = !s.inClub;
    if (s.inClub) this.jazz(s.jazz);
    this.root.dataset.golf = String(s.golfing);
    this.el("golf").hidden = !s.golfing;
    if (s.golfing) this.golf(s.golf);
    this.root.dataset.tennis = String(s.playingTennis);
    this.el("court").hidden = !s.playingTennis;
    if (s.playingTennis) this.gamePoint(s.tennis);
    this.el("racing").hidden = !s.racing;
    if (s.racing) this.lap(s.trial);
    this.root.dataset.moving = s.riding || s.racing ? "ride" : "walk";
    this.root.dataset.water = String(s.afloat || s.paddling || s.floating);
    this.root.dataset.flight = String(s.flying || s.diving || s.gliding);
    this.root.dataset.first = String(w.first && s.riding && !tour);
    this.root.dataset.trip = String(tour && !s.sailing && !s.racing && !s.diving && !s.gliding && !s.floating);
    this.root.dataset.coaster = String(s.trip === "pelican");
    this.root.dataset.spectator = String(
      s.trip === "airliner" ||
        s.trip === "otters" ||
        s.trip === "fetch" ||
        s.trip === "pelican" ||
        s.trip === "stands" ||
        s.trip === "fireworks" ||
        s.trip === "beacon" ||
        s.trip === "spa" ||
        s.trip === "tea" ||
        s.trip === "stars" ||
        (!!s.visiting && !s.floating),
    );
    this.el("bus-wait").hidden = !s.boarding;
    this.root.dataset.transit = String(
      s.trip === "transit" ||
        s.trip === "rail" ||
        s.trip === "cable" ||
        s.trip === "deck" ||
        s.trip === "terrace" ||
        s.trip === "control",
    );
    this.root.dataset.deck = String(s.onDeck);
    const fishing = s.trip === "fishing";
    this.root.dataset.fishing = String(fishing);
    this.el("angling").hidden = !fishing;
    if (fishing) this.angling(s.fish);
    this.root.dataset.bell = String(s.trip === "temple" || s.trip === "serenade" || s.trip === "flock");
    this.root.dataset.rosa = String(s.trip === "rosa");
    this.el("print").hidden = s.trip !== "rosa" || s.seat < 1 || s.seat > 8;
    this.root.dataset.flock = String(s.trip === "flock");
    this.el("feed").hidden = s.trip !== "flock";
    if (s.trip === "flock") {
      this.el("feed").dataset.hit = String(s.flock.call < 0.77);
      this.text("offer", s.flock.ready ? "Call & feed" : "Whistle");
    }
    const tambourine = this.el("tambourine");
    tambourine.hidden = s.trip !== "serenade";
    if (s.trip === "serenade") {
      tambourine.dataset.hit = String(s.tripTime - s.jingle < 0.119);
      this.text("shake", s.shakes > 0 ? "Hold for rhythm" : "Play tambourine");
      const dots = this.el("beat-dots").children;
      for (let i = 0; i < dots.length; i++) dots[i].classList.toggle("beat", i === s.meter);
    }
    this.el("ring-bell").hidden = s.trip !== "temple";
    if (s.trip === "temple") {
      this.text("draw-bell", s.bell.label);
      this.el("ring-bell").style.setProperty("--pull", String(s.bell.power * 100) + "%");
    }
    this.el("switch-seat").hidden = s.floating || (s.trip !== "transit" && !s.viewpoints);
    if (s.viewpoints) this.text("seat-view", s.viewpoints[(s.seat + 1) % s.viewpoints.length]);
    if (s.trip === "transit") this.text("seat-view", s.cabView ? "Window seat" : "Front view");
    const target = s.route.target,
      tag = this.el("tag");
    tag.hidden = true;
    const onRoute = s.flight && s.flight.landing < 0 && !s.flight.takingOff ? s.route.path[1] : undefined;
    const waypoint =
      onRoute ||
      (target >= 0 && target < places.length && !s.collected.has(target) && !tour && !s.flying && !s.paddling
        ? places[target]
        : undefined);
    if (waypoint) {
      const p = waypoint;
      const camera = w.view.camera;
      this.compass
        .set(p.x, (lanternDeck(p.x, p.z) || height(p.x, p.z)) + (s.flying ? 8.6 : 2.977), p.z)
        .project(camera);
      const point = this.compass;
      if (
        dist(s.p, p) < (s.flying ? 1141 : 72) &&
        point.z < 1 &&
        Math.abs(point.x) < 0.898 &&
        Math.abs(point.y) < (s.flying ? 0.546 : 0.7)
      ) {
        tag.hidden = false;
        tag.style.left = (point.x + 1) * 50 + "%";
        tag.style.top = (1 - point.y) * 50 + "%";
      }
    }
    if (t >= this.last && t - this.last < 0.053) return;
    this.last = t;
    this.text("count", s.collected.size + " / " + places.length);
    const boundary = !!s.flight?.boundary;
    if (boundary && !this.edge) this.toast("Turn back toward Hibiki", "Flight boundary", 2.16);
    this.edge = boundary;
    const overWater = s.afloat || ((s.flying || s.gliding) && !shore.some((o) => inside(s.p, o)));
    this.text(
      "district",
      s.venue >= 0
        ? venues[s.venue].name
        : overWater && s.p.x <= 1050
          ? s.p.z > 982
            ? "South Island"
            : s.p.z > 771
              ? "South Channel"
              : s.p.z < 54
                ? "Hibiki Canal"
                : s.p.z > 455
                  ? s.p.x < -259
                    ? "Coral Beach"
                    : s.p.x > 646
                      ? "Wind Coast"
                      : "South Channel"
                  : "Hibiki Bay"
          : district(s.p.x, s.p.z),
    );
    this.text("time", two(Math.floor(s.clockHour) % 24) + ":" + two(Math.floor((s.clockHour % 1) * 60)));
    this.el("clock").dataset.light = s.wet > 0.5 ? "rain" : s.clockHour > 18.6 || s.clockHour < 6 ? "night" : "sun";
    if (s.gliding) this.text("altitude", Math.round(s.glider.y) + " m");
    else if (s.flight) this.text("altitude", Math.round(s.flight.altitude) + " m");
    this.text("speed", String(Math.round(Math.abs(s.speed) * 3.6)));
    this.el("dial").style.transform =
      "scaleX(" + Math.abs(s.speed) / (s.gliding ? 34 : s.flying ? 47 : s.paddling ? 7.361 : 23) + ")";
    this.el("target").hidden = target < 0 || tour || s.paddling || this.toastUntil > t;
    if (target >= 0) {
      this.text("destination", s.route.pin ? district(s.route.pin.x, s.route.pin.z) : destinations[target].name);
      this.text("distance", meter(s.route.meters));
      this.el("target").querySelector<HTMLElement>(".bearing")!.style.transform =
        "rotate(" + s.route.bend(s.p, w.heading) + "rad)";
    }
    if (!s.golfing && !s.racing && !s.playingTennis && !s.inClub && !s.diving && !s.sailing)
      drawMap(this.radar, this.background, s, w.heading, true);
    this.el("north").style.transform = "rotate(" + -w.heading + "rad)";
    this.el("north").querySelector("b")!.style.transform = "rotate(" + w.heading + "rad)";
    const nearby = s.nearestTour();
    const liftNotice =
      (s.trip === "control" && s.tripTime > 3.714) ||
      (s.trip === "terrace" && s.tripTime >= 1.392 && (s.tripTime < walkStart || s.tripTime > walkStart + 2.955));
    this.el("trip").hidden =
      !tour || s.sailing || s.floating || s.trip === "flock" || liftNotice || t < this.toastUntil;
    this.el("interact").hidden =
      !s.canPost &&
      !s.canAnswer &&
      nearby < 0 &&
      !tour &&
      !s.afloat &&
      !s.paddling &&
      !s.flying &&
      s.venue < 0 &&
      s.attraction === "none";
    this.el("interact").classList.toggle(
      "return",
      (s.afloat && nearby < 0) || (s.flying && nearestPad(s.p).distance > 88),
    );
    if (s.canPost) this.text("action", "Night Post");
    else if (s.canAnswer) this.text("action", "Answer");
    else if (s.paddling) this.text("action", "Return to the pier");
    else if (s.trip === "falls") {
      this.text("trip-name", s.viewpoints![s.seat]);
      this.text(
        "trip-text",
        (s.stop ? "Mizu Falls" : "Cloud Temple") + "  ·  " + Math.max(0, Math.ceil(inclineTime - s.tripTime)) + " s",
      );
      this.text("action", s.stop ? "Arrive at falls" : "Arrive at temple");
    } else if (s.visiting) {
      this.text("trip-name", s.viewpoints?.[s.seat] ?? s.visiting.name);
      this.text(
        "trip-text",
        s.trip === "rosa" && s.seat >= 1 && s.seat <= 8
          ? "Atelier Rosa  ·  " + s.seat + " / 8"
          : s.trip === "balloon"
            ? Math.max(0, Math.round(balloonPose(s.tripTime).y)) + " m  ·  Drag to look"
            : "Drag to look around",
      );
      this.text("action", s.visiting.exit);
    } else if (s.trip === "fetch") {
      this.text("trip-name", s.viewpoints![s.seat]);
      this.text("trip-text", "Pawprint Park  ·  Drag to look");
      this.text("action", "Back to the park");
    } else if (s.trip === "otters") {
      this.text("trip-name", s.viewpoints![s.seat]);
      this.text("trip-text", "Otter Point  ·  Drag to look");
      this.text("action", "Leave telescope");
    } else if (s.trip === "stars") {
      this.text("trip-name", "Star Hill");
      this.text("trip-text", "Drag to scan the sky");
      this.text("action", "Leave telescope");
    } else if (s.trip === "tea") {
      this.text("trip-name", atBao(s.p) ? "Bao Court" : "Tea Valley");
      this.text("trip-text", "Drag to look around");
      this.text("action", atBao(s.p) ? "Leave table" : "Leave teahouse");
    } else if (s.trip === "spa") {
      this.text("trip-name", "Cedar Springs");
      this.text("trip-text", "Drag to look around");
      this.text("action", "Leave footbath");
    } else if (s.trip === "pelican") {
      const t = s.tripTime - boardingTime;
      const y = s.railHeight,
        speed = s.trainSpeed;
      this.text("trip-name", "Pelican Run  ·  " + s.viewpoints![s.seat]);
      this.text(
        "trip-text",
        t < 0
          ? "Departing in " + Math.ceil(-t) + " s"
          : t > runTime
            ? "Back at the station"
            : Math.round(y) + " m  ·  " + Math.round(speed * 3.6) + " km/h",
      );
      this.text("action", "Get off");
    } else if (s.trip === "carousel") {
      this.text("trip-name", "Bay Carousel");
      this.text("trip-text", "Drag to look around");
      this.text("action", "Get off");
    } else if (s.trip === "airliner") {
      const q = w.air.jet;
      this.text("trip-name", "SB 36 · " + s.viewpoints![s.seat]);
      this.text(
        "trip-text",
        Math.round(q.y) +
          " m  ·  " +
          Math.round(q.speed * 3.6) +
          " km/h  ·  " +
          (q.remaining < 0 ? "Landed" : countdown(q.remaining)),
      );
      this.text("action", "Back to gate");
    } else if (s.trip === "control") {
      this.text("trip-name", "Skyport Tower");
      this.text("trip-text", "43 m · Walk around · Drag to look");
      this.text("action", "Back to apron");
    } else if (s.trip === "terrace") {
      this.text("trip-name", "Coast Hotel");
      this.text("trip-text", s.tripTime < walkStart ? "Rooftop lift" : "Walk the roof · Drag to look around");
      this.text("action", "Back to lobby");
    } else if (s.trip === "beacon") {
      this.text("trip-name", "Cypress Light");
      this.text("trip-text", "Drag to look around");
      this.text("action", "Back to cape");
    } else if (s.trip === "stands" || s.trip === "fireworks") {
      const sport = s.trip === "stands";
      this.text("trip-name", sport ? "Hibiki Stadium" : "Sky Bloom");
      this.text("trip-text", "Drag to look around");
      this.text("action", sport ? "Back to field" : "Back to festival");
    } else if (s.trip === "transit") {
      const train = s.transit.current;
      const moving = train.stopped < 0;
      const stop = transitStops[moving ? train.next : train.stopped];
      const leaving = s.exitRequested || s.scheduledExit === train.next;
      this.text("trip-name", train.route.name);
      this.text(
        "trip-text",
        moving
          ? (leaving ? "Exit · " : "Next · ") + stop.title + " · " + countdown(train.until(train.next))
          : stop.name,
      );
      this.text("action", moving ? (leaving ? "Stay aboard" : "Exit at next stop") : "Get off");
    } else if (s.trip === "bus") {
      const q = s.bus?.service;
      const moving = q?.at === -1;
      const station = busStops[q && moving ? q.next : s.stop];
      this.text("trip-name", "City Loop");
      this.text(
        "trip-text",
        moving ? (s.exitRequested ? "Getting off · " : "Next stop · ") + station.name : station.name,
      );
      this.text(
        "action",
        s.boarding ? "Cancel" : moving ? (s.exitRequested ? "Stay aboard" : "Exit at next stop") : "Get off",
      );
    } else if (tour) {
      const sky = s.trip === "deck",
        wheel = s.trip === "wheel",
        cable = s.trip === "cable";
      const moving = cable ? w.cable.stopped < 0 : s.trip === "rail" && w.train.stopped < 0;
      const station = moving
        ? (s.exitRequested ? "Getting off · " : "Next stop · ") + platforms[1 - s.stop]?.name
        : platforms[s.stop]?.name;
      this.text("trip-name", sky ? "Sky Deck" : wheel ? "Bay Wheel" : cable ? "Ridge Cableway" : "Sky Line");
      this.text(
        "trip-text",
        cable
          ? station
          : s.onDeck
            ? "106 m  ·  Walk around"
            : s.trip !== "rail"
              ? "Drag to look around"
              : w.train.stopped === -1
                ? (s.exitRequested ? "Exit · " : "Next stop · ") + stations[w.train.next]
                : stations[w.train.stopped],
      );
      this.text(
        "action",
        sky ? "Return to street" : moving ? (s.exitRequested ? "Stay aboard" : "Exit at next stop") : "Get off",
      );
    } else if (s.flight) {
      const landing = helipads[s.landingPad];
      this.text(
        "action",
        s.flight.landing >= 0 ? "Finish landing" : "Land at " + landing.name.replace(" Heliport", ""),
      );
    } else if (s.afloat) {
      this.text(
        "action",
        nearby >= 0 ? "Land at " + marinas[nearby - marinaIndex].name : "Return to " + marinas[s.marina].name,
      );
    } else if (s.venue >= 0) this.text("action", "Play the " + venues[s.venue].kind);
    else if (nearby >= 0) this.text("action", tours[nearby].action);
    else if (s.nearbySite) this.text("action", s.nearbySite.enter);
    else if (s.attraction === "falls") this.text("action", "Ride down to falls");
    else if (s.attraction === "fetch") this.text("action", "Watch Mugi play");
    else if (s.attraction === "otters") this.text("action", "Watch sea otters");
    else if (s.attraction === "stars") this.text("action", "Look through telescope");
    else if (s.attraction === "tea") this.text("action", "Take a tea break");
    else if (s.attraction === "spa") this.text("action", "Sit at the footbath");
    else if (s.attraction === "paddle") this.text("action", "Ride a swan boat");
    else if (s.attraction === "pelican") this.text("action", "Ride Pelican Run");
    else if (s.attraction === "carousel") this.text("action", "Ride the carousel");
    else if (s.attraction === "airliner") this.text("action", "Board flight SB 36");
    else if (s.attraction === "control") this.text("action", "Visit control room");
    else if (s.attraction === "terrace") this.text("action", "Ride to the roof");
    else if (s.attraction === "beacon") this.text("action", "Climb the lighthouse");
    else if (s.attraction === "stands") this.text("action", "Sit in the stands");
    else if (s.attraction === "fireworks") this.text("action", "Watch fireworks");
    this.el("toast").hidden = t >= this.toastUntil;
  }
}
