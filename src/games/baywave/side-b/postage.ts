import type { Reel } from "./memory";

type Address = {
  street: Reel;
  room: Reel;
  title: string;
  line: string;
  color: number;
  ink: string;
  rate: string;
  note: number;
};

export const mail = [
  {
    street: "estate",
    room: "kettle",
    title: "Rain",
    line: "I left a cup out for the rain.",
    color: 0x4ae1d5,
    ink: "#106571",
    rate: "04",
    note: 9,
  },
  {
    street: "tide",
    room: "sounder",
    title: "Tide",
    line: "I heard you from the other shore.",
    color: 0xffc855,
    ink: "#9f4519",
    rate: "13",
    note: 2,
  },
  {
    street: "shop",
    room: "globe",
    title: "Snow",
    line: "There was a summer inside the ice.",
    color: 0xff6b67,
    ink: "#a72644",
    rate: "25",
    note: 12,
  },
  {
    street: "press",
    room: "flight",
    title: "Ink",
    line: "A fold in the sky let the birds out.",
    color: 0xcca0ff,
    ink: "#593475",
    rate: "00",
    note: 5,
  },
] as const satisfies readonly Address[];

export const enamel = 0x134899,
  gold = 0xf3b962,
  pearlWhite = 0xffecc5;
export function hex(n: number) {
  return "#" + n.toString(16).padStart(6, "0");
}

type Paper = CanvasRenderingContext2D;
function disk(c: Paper, x: number, y: number, r: number, ink: string) {
  c.fillStyle = ink;
  c.beginPath();
  c.arc(x, y, r, 0, 2 * Math.PI);
  c.fill();
}
function path(c: Paper, d: string, col: string, width = 0) {
  const line = new Path2D(d);
  if (width) {
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke(line);
  } else {
    c.fillStyle = col;
    c.fill(line);
  }
}

export function insignia(c: Paper, id: number, x: number, y: number, size: number, ink: string, paper: string) {
  c.save();
  c.translate(x, y);
  c.scale(size / 100, size / 100);
  c.lineJoin = c.lineCap = "round";
  if (id === 0) {
    path(c, "M 0 -48 C -5 -33 -34 -11 -34 11 A34 34 0 1 0 34 11 C34 -11 5 -33 0 -48 Z", ink);
    path(c, "M -23 11 Q -2 -15 23 11 Q 0 37 -23 11Z", paper);
    disk(c, 0, 11, 11, ink);
    disk(c, -3, 8, 3, paper);
    path(c, "M-19 -8 L-6 -25", paper, 3);
  } else if (id === 1) {
    path(
      c,
      "M-36 40 L-18 34 L-11 -6 L-16 -6 L-16 -12 L16 -12 L16 -6 L11 -6 L18 34 L36 40 L36 44 L-36 44Z M-17 -29 L0 -45 L17 -29Z M-45 -31 L-14 -23 V-18 L-45 -11Z M45 -31 L14 -23 V-18 L45 -11Z",
      ink,
    );
    path(c, "M-11 -28 V-10 M11 -28 V-10", ink, 4);
    disk(c, 0, -21, 5, ink);
    path(c, "M-9 11 L10 2 L12 14 L-11 26Z", paper);
    path(c, "M-3 32V25 H3V32Z", paper);
  } else if (id === 2) {
    for (let i = 0; i < 6; i++) {
      path(c, "M0 -44 V-12 M-10 -35 L0 -25 L10 -35", ink, 5);
      c.rotate(Math.PI / 3);
    }
    disk(c, 0, 0, 16, ink);
    disk(c, 0, 0, 9, paper);
    disk(c, 0, 0, 4, ink);
  } else if (id === 3) {
    path(
      c,
      "M-47 -2 L-27 -18 L-12 -13 L-27 4 L-28 -8Z M-30 10 L-4 -16 L-12 -45 L17 -6 L40 -25 L29 -2 L49 19 L11 10 L-20 22Z M-17 24 L13 12 L5 41Z",
      ink,
    );
    path(c, "M-24 14 L10 -1 L-14 1 M-4 -14 L9 -6", paper, 2);
    disk(c, -26, -13, 2, paper);
  } else {
    path(
      c,
      "M-27 -18 H27 V19 H-27Z M-46 -18 H-31 V-12 H-41Z M-39 -8 H-31 V-2 H-35Z M46 -18 H31 V-12 H41Z M39 -8 H31 V-2 H35Z",
      ink,
    );
    path(c, "M-26 -15 L0 4 L26 -15 M-25 16 L-9 -2 M25 16 L9 -2", paper, 3);
    path(c, "M0 -40 L3 -33 L10 -31 L3 -29 L0 -21 L-3 -29 L-10 -31 L-3 -33Z", ink);
  }
  c.restore();
}

export function stamp(c: Paper, id: number, size = 256) {
  const item = mail[id],
    ink = item.ink,
    warm = "#fff1cd",
    tint = hex(item.color);
  c.save();
  c.scale(size / 256, size / 256);
  c.beginPath();
  c.rect(2, 2, 252, 252);
  for (let i = 0; i < 14; i++) {
    const u = 11 + 18 * i;
    for (const [x, y] of [
      [u, 2],
      [2, u],
      [254, u],
      [u, 254],
    ]) {
      c.moveTo(x + 5.6, y);
      c.arc(x, y, 5.6, 0, 2 * Math.PI);
    }
  }
  c.clip("evenodd");
  c.fillStyle = warm;
  c.fillRect(2, 2, 252, 252);
  c.fillStyle = ink;
  c.fillRect(12, 12, 232, 232);
  c.save();
  c.beginPath();
  c.rect(18, 18, 220, 184);
  c.clip();
  c.fillStyle = tint;
  c.fillRect(18, 18, 220, 184);
  c.translate(128, 110);
  for (let i = 0; i < 60; i++) {
    c.rotate(Math.PI / 30);
    path(c, "M0 13 L9 155 H-2Z", warm);
  }
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    for (let i = 0; i < 8; i++) {
      const h = 64 + i * 5;
      path(c, `M20 ${h} Q38 ${h - 13} 59 ${h - 7} T112 ${h - 21}`, ink, 2.7);
    }
    for (let i = 0; i < 3; i++) {
      c.save();
      c.translate(89 - i * 18, -32 + i * 17);
      path(c, "M-2 -8L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z", ink);
      c.restore();
    }
    c.restore();
  }
  disk(c, 0, 0, 78, ink);
  disk(c, 0, 0, 74, warm);
  disk(c, 0, 0, 70, ink);
  disk(c, 0, 0, 68, warm);
  insignia(c, id, 0, 1, 128, ink, warm);
  c.restore();
  c.fillStyle = ink;
  c.fillRect(16, 16, 46, 39);
  c.textBaseline = "middle";
  c.fillStyle = warm;
  c.textAlign = "center";
  c.font = "900 32px Georgia,serif";
  c.fillText(item.rate, 37, 36);
  c.font = "bold 21px Arial,sans-serif";
  c.fillText("NIGHT POST", 102, 224, 148);
  c.font = "italic 23px Georgia,serif";
  c.fillText(item.title, 205, 224, 60);
  c.restore();
}
