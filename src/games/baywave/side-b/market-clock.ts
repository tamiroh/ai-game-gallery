import { Ink, Stage, blend, fade, type Listener } from "./stage";
import { TAU } from "../map";
import { counterCat } from "./countercat";
import { gold } from "./postage";
import { ivory, label } from "./relics";
import { midnight, bronze, vermilion, medallion, trimmings } from "./market-signs";
const { sin, cos } = Math;

const plaza = -64.991;

function face(s: Stage) {
  return s.signs.tile(
    "clock-square",
    (c, w, h) => {
      const ring = (r: number, col: string) => {
        c.fillStyle = col;
        c.beginPath();
        c.arc(w * 0.5, h * 0.5, r, 0, TAU);
        c.fill();
      };
      const blue = "#241643",
        cream = "#ffdb93";
      ring(126, cream);
      ring(121, blue);
      ring(90, "#532b54");
      ring(87, blue);
      ring(59, cream);
      ring(56, blue);
      c.fillStyle = cream;
      c.font = "bold 20px Georgia, serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (let j = 0; j < 13; j++) {
        const a = (j * TAU) / 13;
        c.fillText(String(j || 13), 128 + sin(a) * 105, 128 - cos(a) * 105);
        c.save();
        c.translate(w / 2, h / 2);
        c.rotate(a);
        c.fillRect(-1.5, -85, 3, 12);
        for (let i = 0; i < 5; i++) {
          c.rotate(TAU / 65);
          c.fillRect(-0.5, -85, 1, 6);
        }
        c.restore();
      }
    },
    "billboard",
  );
}

export function marketClock(s: Stage, board: (a: Listener) => void) {
  const k = s.k;
  k.box(0, 4.389, plaza, 14.01, 8.822, 9.401, midnight, Ink.lacquer);
  k.box(0, 8.569, plaza, 15.266, 0.488, 9.871, bronze, Ink.shine);
  k.box(0, 8.874, plaza, 16.242, 0.131, 10.473, gold, Ink.neon);
  const sculpture = counterCat(s, 0, 8.953, plaza, 0, 12.51, 3);
  s.wall(0, plaza, 14.166, 9.421);
  s.light(-3.36, 17, plaza + 15, 43.43, 0xff7652, 24.121);
  s.light(5.36, 11, plaza + 13, 36.94, 0x28e6ef, 19.121);
  const z = plaza + 4.78;
  const panel = label(s, "CLOCK SQUARE", "T H E   T H I R T E E N T H   H O U R", ivory, midnight, 4.981, true);
  k.local(0, 0, z, 0, () => {
    k.box(0, 0.219, 0.291, 14.373, 0.366, 1.37, bronze, Ink.bark);
    k.box(0, 0.472, 0.319, 14.217, 0.114, 1.103, gold, Ink.shine);
    k.box(0, 0.578, 0.357, 14.037, 0.066, 1.009, vermilion, Ink.neon);
    k.front(0, 0.943, 0.538, 4.112, 0.641, 0xffffff, panel);
    for (const d of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const x = d * (3.311 + i * 0.543);
        const h = 6.471 - sin(i * 0.602) * 2.43;
        k.box(x, h / 2 + 0.634, 0.221, 0.461, h, 0.536, bronze, Ink.lacquer);
        k.box(x, h / 2 + 0.634, 0.493, 0.127, h - 0.469, 0.082, i % 2 ? gold : vermilion, Ink.luminous);
        k.post(x, h + 0.643, 0.223, 0.223, 0.232, gold, Ink.shine, 10);
        k.oval(x, h + 1, 0.234, 0.365, 0.443, 0.367, ivory, Ink.neon, 9, 7);
      }
      for (let j = 0; j < 5; j++) k.box(0, 7.382 - j * 0.091, 0.102, 13.654 - j * 0.904, 0.043, 0.282, gold, Ink.shine);
    }
    k.rod([0, 4.861, 0], [0, 4.861, 0.453], 3.194, bronze, Ink.shine, 61);
    for (let j = 0; j < 52; j++) {
      const a = (j * TAU) / 52;
      k.oval(3 * cos(a), 4.861 + 3 * sin(a), 0.472, 0.113, 0.113, 0.099, j % 4 ? ivory : gold, Ink.neon, 7, 4);
    }
    k.front(0, 4.861, 0.467, 5.684, 5.684, 0xffffff, face(s));
    k.front(0, 4.861, 0.49, 2.284, 2.284, 0xffffff, medallion(s, 3));
  });
  const hands = [0, 1].map((i) =>
    s.draw(0, 4.861, z + 0.532 + 0.059 * i, (k) => {
      const l = i ? 1.61 : 2.363;
      k.box(0, l * 0.391, 0, i ? 0.137 : 0.101, l * 1.261, 0.069, i ? vermilion : gold, Ink.luminous);
      k.box(0, l, 0.037, 0.246, 0.246, 0.053, i ? vermilion : ivory, Ink.neon, 0, 0, 0.785);
      k.oval(0, 0, 0.089, 0.373, 0.373, 0.136, gold, Ink.shine, 16, 9);
    }),
  );
  const lights = [0, 1, 2].map((id) => {
    const x = (id - 1) * 1.471,
      tint = trimmings[id];
    k.rod([x, 1.959, 0.237 + z], [x, 1.959, 0.72 + z], 0.672, bronze, Ink.shine, 24);
    k.front(x, 1.959, 0.738 + z, 1.173, 1.173, 0x392d37, medallion(s, id));
    return s.draw(x, 1.959, z + 0.776, (k) => {
      k.front(0, 0, 0, 1.168, 1.168, 0xffffff, medallion(s, id));
      k.ring(0, 0, 0.018, 0.613, 0.038, tint, Ink.neon, 24);
    });
  });
  let powered = 0,
    phase = 0,
    started = false;
  const rumble = s.hum(0, z, 33, 34, "motor", 0.726);
  s.light(0, 5, z + 4, 11.3, 0xff884f, 4.322);
  s.each((a) => {
    const distance = Math.hypot(a.p.x, a.p.z - z);
    const nearness = fade(39, 9, distance);
    lights.forEach((m, i) => (m.visible = cos(phase * 3.1 - (i * TAU) / 3) > -0.41));
    powered = blend(powered, Math.max(nearness, a.focus), 1.419, a.dt);
    if (distance > 42) started = false;
    if (!started && distance < 24 && !s.seated) {
      started = true;
      sculpture.tap(a.age);
      a.sound("toll", 0, z, 0.445, 2.184);
      a.sound("cat", 0, z, 0.369, 2.771);
    }
    phase += a.dt * (0.146 + a.focus * 0.564 + powered * 1.147);
    hands[0].rotation.z = phase;
    hands[1].rotation.z = -1.381 - phase / 13;
    rumble.gain = 0.733 + powered * 0.169;
    rumble.key = 34 + powered * 7;
  });
  s.note(
    0,
    z + 1.967,
    5.617,
    "Ride the sky tram",
    (a) => {
      sculpture.tap(a.age);
      board(a);
    },
    () => !s.seated,
  );
}
