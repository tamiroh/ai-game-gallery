import { hex } from "./postage";
import type { Stage } from "./stage";

export const trimmings = [0xfe7952, 0xc18fff, 0x5ce8f9, 0xffce61, 0x47fbc8, 0xff4e85, 0xff955e, 0x92bbff];
export const stalls = [
  "CLOUD FISH",
  "NEEDLE & PAW",
  "MOON MILK",
  "CAT'S HOUR",
  "PLUM TEA",
  "LUCKY 13",
  "MOTH HOTEL",
  "24:99",
];
const trades = [
  "GLASS KEY",
  "TIN ROOF",
  "CARBON COPY",
  "SOUR SUN",
  "OLD MAPS",
  "TINY TIDES",
  "LETTER 0",
  "ORBIT",
  "9 LIVES",
  "AFTER DARK",
  "SILK",
  "13th ST.",
];
export const stops = ["Fish row", "Record lane", "Clock square", "Milk street"];
export const midnight = 0x15132e,
  bronze = 0x9a4d34,
  vermilion = 0xef2441;
type Paint = CanvasRenderingContext2D;
const paper = "#fff1ce",
  ground = "#0d0823";
const disc = (c: Paint, x: number, y: number, r: number, tone: string) => {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = tone;
  c.fill();
};
function crest(c: Paint, id: number, color: string) {
  const line = (path: string, ink: string, w = 7) => {
    const shape = new Path2D(path);
    if (!w) {
      c.fillStyle = ink;
      c.fill(shape);
    } else {
      c.lineWidth = w;
      c.strokeStyle = ink;
      c.stroke(shape);
    }
  };
  c.lineJoin = c.lineCap = "round";
  if (id === 0) {
    line("M 37 119 Q 91 41 174 111 L 218 77 L 208 121 L 216 163 L 174 134 Q 91 207 37 119 Z", color, 0);
    line("M 106 82 Q 106 129 83 161 M 113 92 Q 133 107 105 121 M 132 100 Q 153 121 121 140", ground);
    disc(c, 70, 113, 10, ground);
    line("M87 183 Q103 173 119 183 T151 183 T183 183", paper);
    disc(c, 53, 70, 8, paper);
    disc(c, 72, 52, 5, paper);
  } else if (id === 1) {
    for (let i = 0; i < 9; i++) disc(c, 128, 128, 84 - i * 8, i % 2 ? ground : color);
    disc(c, 128, 128, 40, paper);
    disc(c, 128, 128, 12, ground);
    line("M 212 59 L205 134 L162 184", ground, 16);
    line("M212 59 L205 134 L162 184", paper);
    line("M173 174 L158 192", paper, 17);
  } else if (id === 2) {
    disc(c, 105, 122, 75, color);
    disc(c, 140, 99, 67, ground);
    line("M 151 135 H 190 V 149 L202 164 V 204 H138 V165 L151 149 Z", ground, 0);
    line("M 151 135 H 190 V 149 L202 164 V 204 H138 V165 L151 149 Z", paper);
    line("M149 171 H192 V193 H149 Z", color, 0);
    line("M148 58 L154 76 L172 82 L154 88 L148 106 L142 88 L124 82 L142 76 Z", paper, 0);
  } else if (id === 3) {
    line("M46 103 L47 38 L98 70 Q128 60 158 70 L209 38 L210 103 Q249 211 128 211 Q7 211 46 103 Z", color, 0);
    for (const d of [-1, 1]) {
      disc(c, 128 + 41 * d, 126, 24, ground);
      disc(c, 128 + 40 * d, 120, 9, paper);
      for (let i = 0; i < 3; i++) line(`M${128 + 56 * d} ${154 + i * 7} l ${51 * d} ${(i - 1) * 10}`, ground, 4);
    }
    line("M104 162 Q117 178 128 158 Q139 178 152 162", ground, 5);
  } else if (id === 4) {
    line("M43 115 H180 Q181 195 112 195 Q43 195 43 115 Z M179 124 Q234 124 209 151 L177 158", color);
    for (let i = 0; i < 3; i++) line("M" + (76 + i * 34) + " 91 q -17 -10 0 -24 t 0 -26", paper);
    line("M45 210 H186", paper);
  } else if (id === 6) {
    for (const d of [-1, 1]) {
      c.save();
      c.translate(128, 131);
      c.scale(d, 1);
      line("M0 -22 Q28 -95 83 -71 Q113 -22 45 1 Q78 23 55 57 Q25 78 0 19Z", color, 0);
      disc(c, 51, -29, 19, ground);
      disc(c, 52, -29, 9, paper);
      disc(c, 33, 29, 11, ground);
      line("M0 -17 Q 2 -63 25 -75", paper);
      c.restore();
    }
  } else {
    c.font = "900 " + (id === 5 ? 126 : 71) + "px Georgia";
    c.fillStyle = color;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(stalls[id].split(" ").pop()!, 128, 135, 214);
  }
}
export function medallion(s: Stage, id: number) {
  return s.signs.tile(
    "cat-shop" + id,
    (c) => {
      const ink = hex(trimmings[id]);
      disc(c, 128, 128, 126, ink);
      disc(c, 128, 128, 121, ground);
      disc(c, 128, 128, 115, ink);
      disc(c, 128, 128, 113, ground);
      crest(c, id, ink);
    },
    "billboard",
  );
}
export function strip(s: Stage, id: number, other = -1) {
  return s.signs.tile(
    other === -1 ? "cat-strip" + id : "cat-other-" + other,
    (c) => {
      const ink = hex(trimmings[id]);
      c.fillStyle = ground;
      c.fillRect(0, 0, 256, 256);
      c.strokeStyle = ink;
      c.lineWidth = 3;
      c.strokeRect(3, 9, 250, 238);
      c.scale(1, 4.25);
      c.font = "900 italic 29px Georgia, serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.shadowBlur = 11;
      c.shadowColor = ink;
      c.fillStyle = ink;
      c.fillText(trades[other] ?? stalls[id], 128, 31, 217);
      c.shadowBlur = 0;
      for (let i = 0; i < 2; i++) for (let n = 0; n < 4; n++) disc(c, 10 + 236 * i, 12 + 12 * n, 1.48, paper);
    },
    "billboard",
  );
}
export function blade(s: Stage, id: number) {
  return s.signs.tile(
    "cat-blade" + id,
    (c) => {
      const ink = hex(trimmings[id]);
      const copy = stalls[id].split(" ").sort((a, b) => b.length - a.length)[0];
      c.fillStyle = ink;
      c.fillRect(0, 0, 256, 256);
      c.scale(1, 1 / 3.92);
      c.strokeStyle = ground;
      c.lineWidth = 8;
      c.strokeRect(13, 18, 230, 967);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "900 157px Arial";
      c.fillStyle = ground;
      for (let i = 0; i < copy.length; i++) c.fillText(copy[i], 128, 489 + (i - (copy.length - 1) / 2) * 144);
    },
    "billboard",
  );
}
