import * as T from "three";
import { TAU, smooth } from "./map";
import type { Flight } from "./airport";

const dark = "#091527",
  white = "#fff9e0",
  mint = "#58ffca",
  sky = "#79d4ff",
  gold = "#ffc338";
const { PI, sin, cos, round } = Math;

function screens(c: CanvasRenderingContext2D, q: Flight, route: Path2D) {
  const rect = (x: number, y: number, w: number, h: number, col: string) => {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  };
  const type = (x: number, y: number, txt: string, n: number, col = white) => {
    c.fillStyle = col;
    c.textAlign = "center";
    c.font = "bold " + n + "px monospace";
    c.fillText(txt, x, y);
  };
  const arc = (x: number, y: number, r: number, color: string, a = 0, b = TAU, w = 3) => {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    c.arc(x, y, r, a, b);
    c.stroke();
  };
  const zero = (n: number) => String(round(n)).padStart(3, "0");
  const theta = -q.yaw,
    heading = zero((round((theta * 180) / PI) + 360) % 360);
  rect(0, 0, 1280, 352, dark);
  rect(13, 13, 403, 326, "#112c3c");
  rect(866, 13, 402, 326, "#102539");
  rect(422, 0, 19, 352, "#3c4a51");
  rect(843, 0, 19, 352, "#3c4a51");
  for (const x of [430, 852]) {
    rect(x - 4, 0, 8, 352, "#111a28");
    for (let j = 0; j < 6; j++) rect(x - 7, j * 49 + 42, 14, 22, "#647989");
  }
  const left = 215;
  type(left, 42, "SB 36   •   HIBIKI", 27, mint);
  c.save();
  c.translate(left, 204);
  c.rotate(-theta);
  for (const r of [47, 92, 131]) arc(0, 0, r, "#317386", 0, TAU, 2);
  for (let j = 0; j < 36; j++) {
    rect(-1, -130, 2, j % 9 === 0 ? 16 : 8, white);
    c.rotate(TAU / 36);
  }
  for (const [letter, x, y] of [
    ["N", 0, -89],
    ["E", 98, 7],
    ["S", 0, 104],
    ["W", -98, 7],
  ] as const)
    type(x, y, letter, 23, white);
  c.beginPath();
  c.arc(0, 0, 129, 0, TAU);
  c.clip();
  c.translate(-q.x * 0.082, -q.z * 0.082);
  c.lineWidth = 4;
  c.strokeStyle = "#e987cc";
  c.stroke(route);
  c.restore();
  rect(left - 6, 181, 12, 52, gold);
  rect(left - 29, 203, 58, 6, gold);
  rect(left - 11, 229, 22, 4, gold);
  rect(left - 42, 45, 84, 31, dark);
  type(left, 69, heading, 28, gold);
  type(56, 94, "HDG", 20, sky);
  type(360, 95, "RW36", 20, mint);
  const horizon = 641;
  c.save();
  c.beginPath();
  c.rect(452, 54, 378, 271);
  c.clip();
  c.translate(horizon, 189);
  c.rotate(q.roll);
  c.translate(0, q.pitch * 322);
  rect(-380, -400, 760, 400, "#1974aa");
  rect(-380, 0, 760, 400, "#98643f");
  rect(-380, -2, 760, 4, white);
  for (let j = -6; j <= 6; j++)
    if (j) {
      const n = j % 2 ? 42 : 94;
      rect(-n / 2, j * 27, n, 3, white);
      if (j % 2 === 0) type(-74, j * 27 + 7, String(Math.abs(j * 5)), 17);
    }
  c.restore();
  for (const d of [-1, 1]) {
    rect(horizon + d * 73 - 31, 188, 62, 6, gold);
    rect(horizon + d * 46 - 3, 194, 6, 16, gold);
  }
  rect(horizon - 6, 186, 12, 6, gold);
  for (const [x, label, value] of [
    [492, "KTS", q.speed * 1.94384],
    [791, "FT", q.y * 3.28084],
  ] as const) {
    rect(x - 39, 53, 78, 273, "#102239bb");
    type(x, 37, label, 22, sky);
    const scale = x === 492 ? 5 : 20;
    for (let j = -5; j < 6; j++) {
      const dt = j - Math.round(value / scale) + value / scale;
      const val = (Math.round(value / scale) - j) * scale;
      if (j !== 0 && val >= 0 && Math.abs(dt) < 4.16) type(x, 196 + dt * 29, String(val), 17);
    }
    rect(x - 41, 165, 82, 51, mint);
    rect(x - 38, 168, 76, 45, dark);
    type(x, 199, zero(value), 35, white);
  }
  type(horizon, 37, q.remaining <= 0 ? "LAND" : q.y < 1 ? "TOGA" : q.remaining < 15 ? "APP" : "NAV", 27, mint);
  for (const d of [-1, 1]) {
    const x = 1065 + d * 89,
      y = 130;
    const power = 28 + 67 * q.power + 0.39 * d;
    const a = PI * (1 + (power / 100) * 1.24);
    arc(x, y, 58, white, PI, 2.14 * PI, 5);
    arc(x, y, 58, "#ff6237", 2.14 * PI, 2.24 * PI, 5);
    arc(x, y, 49, mint, PI, a, 9);
    c.strokeStyle = mint;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 64 * cos(a), y + 64 * sin(a));
    c.stroke();
    type(x, y + 34, power.toFixed(1), 28, mint);
    type(x, y + 60, "N1", 19, sky);
  }
  type(1065, 44, "SEABIRD", 26, white);
  const gear = smooth(32, 9, q.y);
  for (const d of [-1, 0, 1]) {
    const x = 1065 + d * 72;
    rect(x - 29, 237, 58, 46, gear > 0.975 ? "#20895f" : gear < 0.02 ? "#28435c" : "#a37128");
    type(x, 267, gear > 0.975 ? "DN" : gear < 0.02 ? "UP" : "..", 25);
  }
  type(1065, 317, "LANDING GEAR", 21, sky);
}

export function flightPanel(root: T.Group, path: T.CatmullRomCurve3) {
  const route = new Path2D();
  for (const p of path.getSpacedPoints(102)) route.lineTo(0.082 * p.x, 0.082 * p.z);
  route.closePath();
  const paper = document.createElement("canvas");
  paper.width = 1280;
  paper.height = 352;
  const c = paper.getContext("2d")!;
  const map = new T.CanvasTexture(paper);
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  map.anisotropy = 4;
  const instrument = new T.Mesh(new T.PlaneGeometry(1.583, 0.4353), new T.MeshBasicMaterial({ map }));
  instrument.position.set(-0.217, -0.559, -1.069);
  root.add(instrument);
  let prev = -1;
  return {
    tick(t: number, q: Flight) {
      const frame = Math.floor(t * 14);
      if (prev === frame) return;
      prev = frame;
      screens(c, q, route);
      map.needsUpdate = true;
    },
    dispose() {
      map.dispose();
    },
  };
}
