import * as T from "three";
import { controlDeck, desks, sweepRate, targetPhase, scopeCenter } from "./control-deck";
import { type Point, TAU } from "./map";
import type { Flight } from "./airport";
import type { Scenery } from "./scenery";
import { runway, taxiway } from "./runway";

const { PI, sin, cos, round } = Math;
const teal = "#50edcc",
  white = "#faffea",
  amber = "#ffbe32";
const sx = (p: Point) => 320 + p.z * 0.226;
const sy = (p: Point) => 320 - (p.x - scopeCenter) * 0.226;
function canvas(w: number, h: number) {
  const page = document.createElement("canvas");
  page.width = w;
  page.height = h;
  return page.getContext("2d")!;
}
function surface(c: CanvasRenderingContext2D) {
  const map = new T.CanvasTexture(c.canvas);
  map.anisotropy = 4;
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  return new T.MeshBasicMaterial({ map });
}
function text(c: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, ink = white) {
  c.font = "bold " + size + "px monospace";
  c.fillStyle = ink;
  c.textAlign = "center";
  c.fillText(value, x, y);
}
function disc(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
}
function grid(track: Point[]) {
  const c = canvas(640, 640);
  c.fillStyle = "#031b24";
  c.fillRect(0, 0, 640, 640);
  c.lineWidth = 1.6;
  for (let i = 0; i < 72; i++) {
    const a = (i * TAU) / 72;
    const r = i % 3 === 0 ? 278 : 288;
    c.strokeStyle = i % 3 === 0 ? "#6aa89a" : "#507d77";
    c.beginPath();
    c.moveTo(320 + sin(a) * r, 320 + cos(a) * r);
    c.lineTo(320 + sin(a) * 295, 320 + cos(a) * 295);
    c.stroke();
    if (i % 9 === 0) {
      c.strokeStyle = "#15403f";
      c.beginPath();
      c.moveTo(320, 320);
      c.lineTo(320 + sin(a) * r, 320 + cos(a) * r);
      c.stroke();
    }
  }
  c.strokeStyle = "#206564";
  for (let j = 1; j <= 5; j++) {
    disc(c, 320, 320, j * 57);
    c.stroke();
  }
  for (const [i, d] of ["N", "E", "S", "W"].entries()) {
    const a = -PI / 2 + (i * PI) / 2;
    text(c, d, 320 + sin(a) * 303, 327 - cos(a) * 303, 21, teal);
  }
  c.strokeStyle = "#4a8e7e";
  c.lineWidth = 2.7;
  c.beginPath();
  c.moveTo(sx(track[0]), sy(track[0]));
  for (const p of track) c.lineTo(sx(p), sy(p));
  c.setLineDash([11, 8]);
  c.stroke();
  c.setLineDash([]);
  for (const x of [runway, taxiway]) {
    c.strokeStyle = x === runway ? white : "#5aada1";
    c.lineWidth = x === runway ? 4 : 2.6;
    c.beginPath();
    c.moveTo(sx({ x, z: -646 }), sy({ x, z: 0 }));
    c.lineTo(sx({ x, z: -36 }), sy({ x, z: 0 }));
    c.stroke();
  }
  const u = sx(controlDeck),
    v = sy(controlDeck);
  c.fillStyle = teal;
  c.fillRect(u - 4.5, v - 4.5, 9, 9);
  text(c, "TWR", u - 5, v + 24, 17, teal);
  text(c, "SB 36", 320, 310, 32);
  text(c, "HIBIKI", 320, 338, 20, teal);
  return c.canvas;
}
function scope(c: CanvasRenderingContext2D, chart: HTMLCanvasElement, time: number, jet: Flight) {
  c.drawImage(chart, 0, 0);
  const a = sweepRate * time;
  c.save();
  c.translate(320, 320);
  c.rotate(-a);
  for (let i = 0; i < 13; i++) {
    c.fillStyle = "rgba(27,253,160," + 0.23 * (1 - i / 13) ** 2 + ")";
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, 286, 0.067 * i, 0.067 * (i + 1));
    c.closePath();
    c.fill();
  }
  c.fillStyle = teal;
  c.fillRect(0, -1, 284, 2);
  c.restore();
  const x = sx(jet),
    y = sy(jet);
  c.lineWidth = 2.3;
  c.strokeStyle = amber;
  c.fillStyle = white;
  const phase = targetPhase(time, jet);
  if (phase < 0.48) {
    c.globalAlpha = 1 - phase / 0.48;
    disc(c, x, y, 12 + phase * 43);
    c.stroke();
    c.globalAlpha = 1;
  }
  disc(c, x, y, 11 + 1.079 * sin(6 * time));
  c.stroke();
  disc(c, x, y, 5.3);
  c.fill();
  const d = x < 320 ? 1 : -1;
  const v = y < 320 ? -1 : 1;
  const tx = x + 31 * d,
    ty = y + 26 * v;
  c.strokeStyle = "#d6a950";
  c.beginPath();
  c.moveTo(x + d * 9, y + v * 7);
  c.lineTo(tx, ty);
  c.lineTo(tx + d * 92, ty);
  c.stroke();
  text(c, round(jet.y) + " M", tx + 46 * d, ty - 5, 21, amber);
  c.strokeStyle = "#6df9ce";
  c.lineWidth = 3;
  disc(c, 320, 320, 317);
  c.stroke();
}
function monitor(c: CanvasRenderingContext2D, status: string, jet: Flight, seconds: number, depart: boolean) {
  c.fillStyle = "#0c2134";
  c.fillRect(0, 0, 576, 324);
  c.fillStyle = "#1b4358";
  c.fillRect(0, 0, 576, 72);
  text(c, "SB 36", 86, 53, 46, amber);
  text(c, "RUNWAY 36", 432, 50, 37);
  text(c, status, 288, 138, 49, teal);
  c.fillStyle = "#102b3c";
  c.fillRect(11, 164, 279, 154);
  c.fillRect(300, 164, 265, 154);
  text(c, "ALT", 60, 216, 32, teal);
  text(c, round(jet.y) + " M", 193, 216, 41);
  text(c, "SPD", 60, 288, 32, teal);
  text(c, round(jet.speed * 3.6) + " KM/H", 194, 287, 33);
  text(c, depart ? "TAKEOFF" : "LANDING", 432, 208, 32, teal);
  const n = Math.ceil(seconds);
  text(c, Math.floor(n / 60) + " : " + String(n % 60).padStart(2, "0"), 432, 283, 54, amber);
}
export function towerScope(s: Scenery, path: T.CatmullRomCurve3) {
  const radar = canvas(640, 640),
    display = canvas(576, 324);
  const chart = grid(path.getSpacedPoints(171));
  const table = surface(radar),
    board = surface(display);
  const screens = new T.Group();
  screens.position.set(controlDeck.x, controlDeck.level, controlDeck.z);
  const panel = new T.PlaneGeometry(1.323, 0.745);
  for (const { s, c, angle } of desks) {
    const m = new T.Mesh(panel, board);
    m.position.set(s * 5.191, 1.334, c * 5.191);
    m.rotation.y = angle + PI;
    screens.add(m);
  }
  const plate = new T.Mesh(new T.CircleGeometry(1.266, 68), table);
  plate.position.y = 1.124;
  plate.rotation.set(-PI / 2, -PI / 2, 0, "YXZ");
  screens.add(plate);
  s.view.scene.add(screens);
  let last = -1;
  return {
    tick(time: number, jet: Flight, state: string, up: number, down: number) {
      screens.visible = s.view.camera.position.distanceToSquared(screens.position) < 52 ** 2;
      if (!screens.visible || Math.abs(time - last) < 1 / 20) return;
      last = time;
      scope(radar, chart, time, jet);
      monitor(display, state, jet, Math.min(up, down), up < down);
      table.map!.needsUpdate = board.map!.needsUpdate = true;
    },
    dispose() {
      table.map!.dispose();
      board.map!.dispose();
    },
  };
}
