import * as T from "three";
import { dice, TAU } from "./map";
import type { Grounds } from "./grounds";

function mountains(c: CanvasRenderingContext2D) {
  const r = dice(10387),
    w = 1536;
  const band = (top: number, bottom: number, a: string, b: string) => {
    const v = c.createLinearGradient(0, top, 0, bottom);
    v.addColorStop(0, a);
    v.addColorStop(1, b);
    return v;
  };
  const paint = (p: Path2D, fill: string | CanvasGradient) => {
    c.fillStyle = fill;
    c.fill(p);
  };
  const disk = (x: number, y: number, h: number, fill: string) => {
    c.beginPath();
    c.arc(x, y, h, 0, TAU);
    c.fillStyle = fill;
    c.fill();
  };
  const stroke = (x: number, y: number, a: number, b: number, width: number, col: string) => {
    c.strokeStyle = col;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(a, b);
    c.stroke();
  };
  c.fillStyle = band(0, 313, "#2187b6", "#ffeaba");
  c.fillRect(0, 0, w, 480);
  c.lineCap = "round";
  const sun = 1072;
  disk(sun, 138, 82, "#f8e699");
  disk(sun, 138, 75, "#ff633d");
  for (const [x, y, width] of [
    [123, 76, 371],
    [341, 162, 172],
    [860, 59, 105],
    [1104, 164, 243],
    [1174, 109, 398],
    [38, 188, 171],
  ]) {
    for (let j = 0; j < 3; j++) {
      const u = x + 0.56 * width * r(),
        v = y + 16 * j;
      stroke(u, v, u + width * (0.444 + 0.368 * r()), v, 3 + j * 3, "#ffefc8");
    }
  }
  for (let i = 0; i < 3; i++) {
    const p = new Path2D();
    p.moveTo(-32, 321);
    for (let j = 0; j <= 60; j++) {
      const x = j * 26;
      const y = 181 + 43 * i + 25 * Math.cos(0.016 * x + i * 3.22) + 29 * Math.sin(x * 0.039 + i * 0.901) + r() * 26;
      p.lineTo(x, y);
    }
    p.lineTo(w + 40, 325);
    paint(p, ["#89c3bd", "#6dabc0", "#5485a2"][i]);
  }
  const mountain = new Path2D(
    "M161 297 Q493 232 627 90 L654 56 L689 61 L704 52 L736 66 Q793 137 914 193 Q1058 265 1247 289 L1190 319 L180 320Z",
  );
  paint(mountain, band(61, 307, "#254880", "#62a4c0"));
  c.save();
  c.clip(mountain);
  for (let j = 0; j < 121; j++) {
    const x = 621 + 101 * r(),
      end = x + (x - 681) * (1.946 + 4.661 * r());
    const y = 164 + r() * 114;
    const p = new Path2D();
    p.moveTo(x, 54);
    p.lineTo(end, y);
    p.lineTo(x + 6 + 33 * r(), 86);
    paint(p, j % 3 === 0 ? "#b9dedd4a" : "#10387259");
  }
  paint(
    new Path2D(
      "M521 83 L641 21 L748 24 L840 124 L818 126 L802 111 L817 145 L750 99 L769 125 L749 122 L748 138 L720 100 L717 120 L706 114 L698 175 L675 112 L644 147 L645 126 L609 151 L624 118 L561 166 L597 106 L560 114Z",
    ),
    "#fff4da",
  );
  paint(new Path2D("M526 157 L643 48 L680 60 L633 112 L646 84 L606 119 L615 105 L577 133Z"), "#b4e1f4");
  for (let j = 0; j < 25; j++) {
    const x = 666 + 62 * r(),
      y = 62 + r() * 15;
    stroke(x, y, x * (1 + 0.032 * r()), y + 4 + 19 * r(), 2, "#aad1df");
  }
  c.restore();
  const pine = (x: number, y: number, h: number, green: string) => {
    stroke(x, y, x + 0.026 * h, y - h, h * 0.037, "#403f42");
    for (let j = 0; j < 5; j++) {
      const a = y - h * (0.93 - 0.113 * j),
        size = h * (0.052 + j * 0.023);
      for (const d of [-1, 1]) {
        stroke(x, a, x + d * size, a + size * 0.307, size * 0.266, green);
        disk(x + d * size * 0.289, a - 0.113 * size, 0.581 * size, green);
        disk(x + d * size * 0.721, a + 0.135 * size, 0.388 * size, green);
        disk(x + d * size, a + 0.225 * size, 0.239 * size, green);
      }
    }
  };
  for (const d of [-1, 1]) {
    c.save();
    if (d > 0) {
      c.translate(w, 12);
      c.scale(-1, 1);
    }
    const edge = (x: number) => 178 + 0.184 * x + 10 * Math.cos(x * 0.048) + 22 * Math.sin(0.023 * x);
    const p = new Path2D();
    p.moveTo(0, 321);
    for (let i = 0; i <= 32; i++) {
      const x = 18 * i;
      const y = edge(x);
      p.lineTo(x, y);
      pine(x, y + 12, 16 + r() * 46, "#185866");
    }
    p.lineTo(728, 321);
    paint(p, "#185866");
    c.restore();
  }
  c.fillStyle = band(305, 480, "#6ecbbd", "#155889");
  c.fillRect(0, 307, w, 173);
  for (let j = 0; j < 498; j++) {
    const x = w * r(),
      y = 308 + r() * 172;
    const off = Math.abs(x - sun) < (1 - (0.73 * (y - 307)) / 173) * 67;
    stroke(x, y, x + 7 + r() * 82, y, 1 + 3.622 * r(), off ? "#ffda87" : j % 4 ? "#99e2d97c" : "#22499277");
  }
  for (let j = 0; j < 21; j++) {
    const x = sun - 42 + r() * 86,
      y = 314 + j * 4;
    stroke(x, y, x + 21 + r() * 39, y, 3, j % 2 ? "#ffc157" : "#ffe4a1");
  }
  paint(new Path2D("M926 330 Q1040 316 1118 269 L1227 225 L1372 273 L1536 222 L1536 354Z"), "#0f4857");
  for (let i = 0; i < 15; i++) {
    const x = 1260 + 21 * i;
    pine(x, 295 + 11 * Math.sin(i), 53 + 114 * r(), "#0f4857");
  }
  for (let i = 0; i < 3; i++) {
    const x = 1197,
      y = 224 - i * 31,
      w = 56 - i * 11;
    c.fillStyle = "#c84934";
    c.fillRect(x - w * 0.523, y + 1, w * 1.046, 33);
    for (let j = -1; j <= 1; j++) {
      c.fillStyle = "#ffd784";
      c.fillRect(x + j * w * 0.306 - 2, y + 12, 6, 13);
    }
    const p = new Path2D();
    p.moveTo(x - w, y);
    p.quadraticCurveTo(x - w * 0.57, y + 11, x, y - 19);
    p.quadraticCurveTo(x + w * 0.65, y + 8, x + w, y);
    p.lineTo(x + w * 0.61, y + 8);
    p.lineTo(x - w * 0.61, y + 8);
    paint(p, "#203958");
  }
  stroke(1197, 148, 1197, 117, 4, "#162e38");
  disk(1197, 131, 6, "#ffc758");
  for (const [x, y, size] of [
    [483, 381, 66],
    [563, 346, 41],
    [794, 327, 24],
  ]) {
    stroke(x, y, x, y - size, 3, "#274065");
    c.beginPath();
    c.moveTo(x - size * 0.441, y - 3);
    c.lineTo(x + size * 0.602, y - 6);
    c.lineTo(x + size * 0.472, y + 5);
    c.lineTo(x - size * 0.332, y + 4);
    c.fillStyle = "#343857";
    c.fill();
    c.beginPath();
    c.moveTo(x + 4, y - 11);
    c.lineTo(x + 4, y - size);
    c.quadraticCurveTo(x + size * 0.43, y - size * 0.661, x + size * 0.477, y - 13);
    c.fillStyle = "#fff4cc";
    c.fill();
  }
  paint(new Path2D("M0 288 Q142 304 194 356 L392 417 L184 410 L9 429Z"), "#102e4d");
  for (const [x, y, h] of [
    [52, 392, 321],
    [114, 387, 258],
    [148, 388, 183],
    [221, 378, 107],
    [262, 394, 133],
    [308, 403, 76],
    [1506, 472, 278],
    [1443, 484, 211],
    [1384, 492, 166],
    [1341, 481, 116],
    [1288, 488, 84],
  ])
    pine(x, y, h, "#103d45");
  for (const [x, y] of [
    [411, 82],
    [442, 95],
    [503, 57],
    [466, 99],
    [931, 121],
    [898, 111],
  ]) {
    stroke(x, y, x + 11, y + 6, 3, "#fff4ca");
    stroke(x + 11, y + 6, x + 22, y - 2, 3, "#fff4ca");
  }
  for (let x = 0; x < w; x += 32) {
    for (let y = 0; y < 480; y += 32) {
      c.fillStyle = r() > 0.5 ? "rgba(255,255,209,.071)" : "rgba(13,46,68,.047)";
      c.fillRect(x, y, 32, 32);
      c.fillStyle = "#ffe7b784";
      c.fillRect(x, y, 32, 1.84);
      c.fillRect(x, y, 1.84, 32);
      c.fillStyle = "#15335795";
      c.fillRect(x + 30.5, y, 1.5, 32);
      c.fillRect(x, y + 30.5, 32, 1.5);
    }
  }
}
export function tileScene(g: Grounds) {
  const paper = document.createElement("canvas");
  paper.width = 1536;
  paper.height = 480;
  mountains(paper.getContext("2d")!);
  const map = new T.CanvasTexture(paper);
  map.anisotropy = 4;
  const material = new T.MeshBasicMaterial({ map });
  const mural = new T.Mesh(new T.PlaneGeometry(17.632, 5.51), material);
  mural.position.set(g.x, g.base + 4.148, g.z - 9.921);
  g.s.view.scene.add(mural);
  return {
    tick() {
      mural.visible = mural.position.distanceToSquared(g.s.view.camera.position) < 146 ** 2;
      material.color.setScalar(0.772 - 0.216 * g.s.view.light.dark.value);
    },
    dispose() {
      map.dispose();
    },
  };
}
