import { Ink, Stage, blend, fade, pose, type Eye, type Signs } from "./stage";
import { reels, titles, spins, type Reel } from "./memory";
import { visitFilm } from "./film";
import { ivory, ink, butter } from "./relics";
import { TAU, dist, wrap } from "../map";
import { contact } from "./contact";
import { hex } from "./postage";

const { sin, cos, min } = Math;
type Field = Exclude<Reel, "darkroom">;
const sequence: Field[] = [
  "post",
  "estate",
  "kettle",
  "tide",
  "sounder",
  "shop",
  "solstice",
  "globe",
  "press",
  "flight",
  "sender",
  "corridor",
  "pendulum",
  "relay",
  "archive",
  "morning",
  "garden",
  "theatre",
  "signal",
  "apartment",
  "laundry",
  "shoal",
  "pool",
  "atrium",
  "crossing",
  "orchard",
  "coach",
  "platform",
  "line",
  "shore",
  "market",
  "lowtide",
];
const pigments = [0xfb4f47, 0xffba58, 0x73ecde, 0xff8ba2, 0xc698ff, 0xff7843];
const rose = 0xec3546,
  brass = 0xbe7247;

function proof(signs: Signs, room: Field, id: number, awake: boolean) {
  const key = "slide-" + room;
  const caption = titles[room];
  const shade = pigments[id % pigments.length];
  const number = String(id + 1).padStart(2, "0");
  const draw = (c: CanvasRenderingContext2D, shot?: HTMLCanvasElement | HTMLImageElement) => {
    c.save();
    c.fillStyle = awake ? "#fff2cf" : "#47162a";
    c.fillRect(0, 0, 256, 256);
    c.save();
    c.beginPath();
    c.rect(9, 11, 238, 196);
    c.clip();
    if (!shot) contact(c, room, id, shade, awake);
    else {
      c.fillStyle = "#190d22";
      c.fillRect(0, 0, 256, 213);
      const ratio = shot.width / shot.height;
      const w = min(238, (196 * ratio) / 1.427);
      const h = min(196, (238 * 1.427) / ratio);
      c.drawImage(shot, (256 - w) / 2, 109 - h / 2, w, h);
    }
    c.restore();
    c.fillStyle = awake ? "#281b26" : "#ffc790";
    c.textAlign = "left";
    c.font = "bold 19px Courier,monospace";
    c.fillText(number, 12, 240);
    c.fillRect(45, 219, 1.5, 25);
    c.font = "bold 18px Arial,sans-serif";
    c.fillText(caption.toUpperCase(), 56, 239, 186);
    if (awake) {
      c.fillStyle = hex(shade);
      c.fillRect(12, 210, 232, 4);
    }
    c.restore();
  };
  const tile = signs.tile(key, (c) => draw(c), "billboard");
  if (awake)
    void visitFilm(room, (image) => {
      if (!image) return;
      if (image instanceof HTMLCanvasElement) {
        signs.retouch(key, (c) => draw(c, image));
        return;
      }
      const pic = new Image();
      const url = URL.createObjectURL(image);
      pic.onload = () => {
        URL.revokeObjectURL(url);
        signs.retouch(key, (c) => draw(c, pic));
      };
      pic.onerror = () => URL.revokeObjectURL(url);
      pic.src = url;
    });
  return tile;
}

type Passage = { time: number; start: Eye; room: Field; x: number; z: number; yaw: number };

export function prints(s: Stage) {
  const k = s.k;
  const count = sequence.length + 1;
  const r = 23.421,
    arc = TAU / count;
  const spread = 2 * r * Math.tan(arc / 2);
  const holders = [];
  const pictures: number[] = [];
  let entering: Passage | undefined;
  for (let j = 0; j < count; j++) {
    const angle = j * arc;
    const u = sin(angle),
      v = cos(angle);
    const x = -r * u,
      z = -r * v;
    s.wall(x, z, spread + 0.275, 0.28, angle);
    if (j === 0) continue;
    const room = sequence[j - 1];
    const seen = spins(s.memory, room) > 0;
    const mark = { x: x + u * 0.184, z: z + v * 0.184 };
    const id = reels.indexOf(room);
    const photo = proof(s.signs, room, id, seen);
    if (seen) pictures.push(photo);
    s.marks.push(mark);
    const tint = pigments[id % pigments.length];
    holders.push(pose(x, 0, z, angle));
    k.local(x, 0, z, angle, () => {
      k.box(0, 0.142, 0.031, 3.597, 0.162, 0.194, ink, Ink.shine);
      k.box(0, 0.219, 0.127, 3.438, 0.027, 0.041, tint, Ink.neon);
      k.flat(0, 0.012, 1.465, 1.918, 0.073, tint, Ink.luminous);
    });
    const glow = s.light(x + u * 2.317, 2.011, z + v * 2.317, 5.163, tint, 0.447);
    const shot = s.draw(
      x,
      2.141,
      z,
      (k) => {
        k.box(0, -0.412, 0.048, 3.647, 2.607, 0.036, seen ? ivory : ink);
        k.front(0, -0.412, 0.071, 3.656, 2.619, 0xffffff, photo);
        for (const d of [-1, 1]) {
          const x = d * 1.251;
          k.rod([x, 1.882, 0], [x, 0.918, 0], 0.009, ink, 0, 5);
          k.box(x, 0.928, 0, 0.129, 0.397, 0.214, brass, Ink.bark);
          k.box(x, 0.989, 0.053, 0.151, 0.069, 0.17, ink, Ink.shine);
          k.box(x, 0.839, 0.142, 0.104, 0.16, 0.04, butter, Ink.shine);
        }
      },
      angle,
    );
    let last = -10,
      level = 0;
    const tone = 2 ** (([0, 2, 3, 7, 10, 12, 14, 15][id % 8] - 7) / 12);
    const name = titles[room];
    const frame = s.note(
      mark.x,
      mark.z,
      3.871,
      name,
      (a) => {
        if (a.motion === 0) {
          a.cut(room, "frame");
          return;
        }
        s.seated = true;
        entering = { room, time: a.age, start: { ...a.p }, x: x + 0.296 * u, z: z + 0.296 * v, yaw: -angle };
        a.sound("shutter", x, z, 0.804, 1.137);
        a.sound("lift", x, z, tone, 0.812);
      },
      () => !s.seated,
    );
    s.approach(frame, 1.224);
    s.each((a) => {
      const d = dist(a.p, mark);
      const q = level;
      level = blend(q, fade(5.721, 1.936, d), 4.572, a.dt);
      if (q < 0.516 && level >= 0.516 && !s.seated && a.age - last > 3.241) {
        last = a.age;
        a.sound(seen ? "box" : "paper", x, z, tone, 0.682);
      }
      const swing = sin(a.t * 1.37 + j * 11.73);
      const lift = (0.073 * swing + 0.126 * a.focus) * a.motion * (1 - level);
      shot.rotation.x = 0.039 * cos(a.t * 1.653 + angle * 17) * (1 - level) * a.motion;
      shot.rotation.z = 0.043 * sin(j * 6.7) * (1 - level) + 0.014 * swing * a.motion * (1 - level);
      shot.position.y = 2.141 + lift;
      glow.gain = 0.447 + level * 1.719;
    });
  }
  s.copies((k) => {
    for (const d of [-1, 1]) {
      k.post(d * 2.101, -0.1, 0, 0.047, 4.381, ink, Ink.shine);
      k.post(d * 2.101, 3.893, 0, 0.091, 0.363, brass, Ink.shine, 12);
      k.oval(d * 2.101, 4.279, 0, 0.112, 0.151, 0.119, rose, Ink.neon);
    }
    k.rod([-2.11, 4.05, 0], [2.11, 4.05, 0], 0.043, ink, Ink.shine, 8);
    k.rod([-2.11, 4.112, 0], [2.11, 4.112, 0], 0.014, rose, Ink.luminous, 8);
  }, holders);
  s.each((a) => {
    if (!entering) return;
    const q = entering,
      p = a.p;
    const time = a.age - q.time;
    const turn = fade(0, 0.587, time);
    const step = fade(0.31, 1.306, time);
    p.yaw = q.start.yaw + wrap(q.yaw - q.start.yaw) * turn;
    p.pitch = q.start.pitch * (1 - turn);
    p.lean = q.start.lean * (1 - turn);
    p.x = q.start.x + (q.x - q.start.x) * step;
    p.y = q.start.y + (1.856 - q.start.y) * step;
    p.z = q.start.z + (q.z - q.start.z) * step;
    if (time > 0.917) a.cut(q.room, "frame");
  });
  return pictures;
}
