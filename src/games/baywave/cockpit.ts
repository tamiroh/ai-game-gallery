import * as T from "three";
import { Fx, Kit } from "./kit";
import { TAU, clamp } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const mint = "#7affd3",
  gold = "#ffab36",
  ivory = "#fffad1",
  black = "#0d1723";
function dashboard(c: CanvasRenderingContext2D, s: Simulation) {
  const f = s.flight!;
  c.fillStyle = black;
  c.fillRect(0, 0, 960, 256);
  c.textAlign = "center";
  c.textBaseline = "middle";
  const line = (x: number, y: number, u: number, v: number, color: string, size = 3) => {
    c.strokeStyle = color;
    c.lineWidth = size;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  };
  const circle = (x: number, y: number, r: number, color: string) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fill();
  };
  const text = (str: string, x: number, y: number, size: number, color: string) => {
    c.fillStyle = color;
    c.font = "bold " + size + "px monospace";
    c.fillText(str, x, y);
  };
  const dial = (x: number, v: number, name: string, unit: string, max: number) => {
    circle(x, 128, 115, "#637385");
    circle(x, 128, 110, "#122437");
    const start = TAU * 0.375,
      sweep = TAU * 0.75;
    c.save();
    c.translate(x, 128);
    for (let i = 0; i <= 48; i++) {
      const a = start + (i * sweep) / 48,
        cos = Math.cos(a),
        sin = Math.sin(a);
      const r = i % 6 ? 92 : 82;
      line(r * cos, r * sin, 101 * cos, 101 * sin, i > 43 ? gold : mint, i % 6 ? 2 : 5);
    }
    const a = start + sweep * clamp(v / max);
    line(64 * Math.cos(a), 64 * Math.sin(a), 99 * Math.cos(a), 99 * Math.sin(a), "#ff6f2b", 10);
    text(name, 0, -45, 24, mint);
    text(String(Math.round(v)), 0, 5, 58, ivory);
    text(unit, 0, 63, 22, "#aff5fd");
    c.restore();
  };
  dial(264, s.speed * 3.6, "SPEED", "KM/H", 180);
  dial(735, f.altitude, "ALT", "M", 360);
  c.save();
  c.translate(500, 128);
  circle(0, 0, 114, "#687889");
  circle(0, 0, 110, black);
  circle(0, 0, 104, "#408ed9");
  c.save();
  c.clip();
  c.rotate(f.roll);
  c.translate(0, f.pitch * 213);
  c.fillStyle = "#c26834";
  c.fillRect(-187, 0, 374, 177);
  line(-133, 0, 133, 0, ivory, 4);
  for (let j = -3; j <= 3; j++) {
    const span = j % 2 ? 24 : 48;
    line(-span, 24 * j, span, 24 * j, ivory);
  }
  c.restore();
  for (const sign of [-1, 1]) {
    line(41 * sign, 0, 91 * sign, 0, black, 13);
    line(41 * sign, 0, 91 * sign, 0, "#ffef55", 7);
    line(41 * sign, 0, 41 * sign, 15, "#ffef55", 7);
  }
  circle(0, 0, 6, "#fff352");
  c.fillStyle = black;
  c.fillRect(-45, 53, 90, 39);
  const heading = Math.round((s.yaw * 360) / TAU + 720) % 360;
  text(String(heading).padStart(3, "0") + "°", 0, 74, 26, ivory);
  c.restore();
  text("BW 08", 75, 43, 32, mint);
  for (let i = 0; i < 3; i++) {
    line(33, 102 + i * 32, 116, 102 + i * 32, i === 0 ? gold : mint, 11);
    line(29, 203 + i * 11, 121, 203 + i * 11, "#3f5066", 4);
  }
  text("V/S", 899, 37, 24, ivory);
  const up = clamp(f.lift / 28, -1, 1);
  for (let i = -6; i <= 6; i++) {
    const active = Math.sign(up) === Math.sign(i) && Math.abs(up) * 6 >= Math.abs(i);
    line(872, 141 - i * 12, 926, 141 - i * 12, i === 0 ? ivory : active ? (i < 0 ? gold : mint) : "#3a5160", 7);
  }
}
export class Cockpit {
  private root = new T.Group();
  private canvas = document.createElement("canvas");
  private display = new T.CanvasTexture(this.canvas);
  private context = this.canvas.getContext("2d")!;
  private last = -1;
  constructor(private scene: Scenery) {
    this.canvas.width = 960;
    this.canvas.height = 256;
    this.display.anisotropy = 4;
    const k = new Kit();
    const dark = 0x151e30,
      metal = 0x606c7a;
    for (const side of [-1, 1]) {
      const x = side * 0.667;
      k.rod([x, -0.851, -1.124], [x * 1.23, -0.26, -0.964], 0.043, dark, Fx.paint, 10, 0.061);
      k.rod([x * 1.23, -0.265, -0.964], [x * 1.09, 0.413, -0.415], 0.058, dark, Fx.paint, 10);
      k.rod([x * 1.23, -0.265, -0.964], [x * 1.18, -0.859, 0.182], 0.041, metal);
      k.rod([x * 1.23, -0.267, -0.921], [x * 1.09, 0.413, -0.382], 0.026, metal);
      k.rod([x * 1.1, 0.39, -0.487], [0, 0.64, -0.698], 0.068, dark, Fx.paint, 10);
      k.rod([x, -0.82, -1.168], [x * 1.19, -0.771, 0.334], 0.134, 0xa02c28);
      k.box(side * 0.614, -0.947, -0.558, 0.239, 0.409, 0.777, dark, Fx.paint, -0.557, side * 0.17);
      for (let i = 0; i < 5; i++) {
        k.box(
          side * 0.586,
          -0.738 - 0.041 * i,
          -0.551 + 0.067 * i,
          0.097,
          0.063,
          0.061,
          i === 2 ? 0xf35923 : metal,
          Fx.paint,
          -0.557,
        );
      }
    }
    k.oval(0, -0.899, -0.831, 1.182, 0.596, 0.556, dark, Fx.rubber, 20, 10, -0.717, 0, 0, 0.464);
    k.box(0, -0.641, -0.791, 1.131, 0.051, 0.177, 0x2e3643, Fx.paint, -0.749);
    k.box(0, -0.953, -0.464, 1.147, 0.313, 0.993, dark);
    k.box(0, -0.757, -0.694, 1.111, 0.349, 0.134, 0x1a242f, Fx.paint, -0.822);
    k.box(0, -0.602, -0.763, 1.123, 0.033, 0.181, metal, Fx.paint, -0.731);
    this.root.add(k.mesh(scene.view.material));
    const panel = new T.Mesh(new T.PlaneGeometry(1.07, 0.286), new T.MeshBasicMaterial({ map: this.display }));
    panel.position.set(0, -0.697, -0.634);
    panel.rotation.x = -0.822;
    this.root.add(panel);
    scene.view.scene.add(this.root);
  }
  update(s: Simulation, active: boolean, time: number) {
    this.root.visible = active;
    if (!active || !s.flight) return;
    const f = s.flight,
      cam = this.scene.view.camera;
    this.root.position.copy(cam.position);
    this.root.rotation.set(0.027 + f.pitch * 0.37, -s.yaw, f.roll * 0.836, "YXZ");
    const tick = Math.floor(time * 24);
    if (tick !== this.last) {
      dashboard(this.context, s);
      this.display.needsUpdate = true;
      this.last = tick;
    }
  }
  dispose() {
    this.display.dispose();
  }
}
