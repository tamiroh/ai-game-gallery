import { TAU } from "./map";

const editions = [
  ["SURF CLUB", "BOARDS AND RENTALS", "CORAL BEACH", "#087596", "#5bcfd0"],
  ["SUNSET LIVE", "OPEN AIR SESSIONS", "ECHO PLAZA", "#be324c", "#fa875a"],
  ["ROAST", "DRIP COFFEE", "HOUSE BLEND", "#683747", "#d5944f"],
  ["HIBIKI", "CITY PANORAMA", "SKY DECK", "#124c70", "#f07159"],
  ["HIGH TIDE", "HARBOR CRUISES", "PIER NINE", "#2b376c", "#6295d9"],
  ["CITY LOOP", "COASTAL RAIL", "DAY PASS", "#aa3835", "#f7b851"],
  ["HIBIKI", "CAT EXPRESS", "DELIVERY", "#125a80", "#57c8c2"],
  ["CITY FM", "BAYWAVE RADIO", "98.6 FM", "#b13d28", "#ff8d3a"],
  ["PULSE", "VIDEO ARCADE", "ELECTRIC MILE", "#292961", "#be6dc7"],
  ["SALE", "DEPARTMENT STORE", "LUNA", "#c43046", "#ff694c"],
  ["STUDIO", "PORTRAIT FILM", "PHOTO LAB", "#15585b", "#94bf68"],
  ["GUIDE", "HARBOR WALKS", "EAST QUAY", "#294d75", "#5abacf"],
  ["TEA", "HIGH MOUNTAIN", "GREEN LEAF", "#236456", "#b1c868"],
  ["MOON", "HOTEL AND LOUNGE", "AFTER DARK", "#59316a", "#e8799e"],
  ["TOKI", "NOODLE BAR", "HOUSE RAMEN", "#ab322d", "#f68a31"],
  ["BOTANICA", "FRESH CUT FLOWERS", "FLOWER SHOP", "#22574b", "#55b68a"],
  ["CITY AIR", "SCENIC FLIGHTS", "HARBOR AIR", "#285384", "#5abcb9"],
  ["STARLIGHT", "OUTDOOR CINEMA", "LATE SHOW", "#392772", "#d56773"],
  ["BAY WHEEL", "CARNIVAL PIER", "OPEN LATE", "#b53866", "#e97578"],
  ["BLUE DOME", "OCEANARIUM", "REEF HALL", "#184364", "#338fad"],
  ["MORNING", "OVEN FRESH", "BAKE SHOP", "#ad4b2f", "#ffb046"],
  ["COVE BATHS", "PUBLIC BATH", "WEST COVE", "#166483", "#3ab7bc"],
  ["BREAKERS", "HIBIKI BASEBALL", "ISLAND PARK", "#155879", "#41a18b"],
  ["8 TRACK", "RECORDS AND TAPES", "VINYL", "#743447", "#d5613c"],
];
const ink = "#182340",
  berry = "#dc4251",
  orange = "#f37539",
  paper = "#fff1cb",
  sun = "#ffcb57",
  aqua = "#52cfce",
  spruce = "#126067";

function stamp(c: CanvasRenderingContext2D, id: number) {
  const circle = (x: number, y: number, r: number, color: string) => {
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fillStyle = color;
    c.fill();
  };
  const path = (d: string, color: string, weight = 0) => {
    const p = new Path2D(d);
    if (weight) {
      c.lineWidth = weight;
      c.strokeStyle = color;
      c.stroke(p);
    } else {
      c.fillStyle = color;
      c.fill(p);
    }
  };
  const line = (x: number, y: number, u: number, v: number, w: number, tint: string) =>
    path(`M${x} ${y}L${u} ${v}`, tint, w);
  const rect = (x: number, y: number, w: number, h: number, tint: string, r = 0) => {
    c.fillStyle = tint;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  const sea = () => {
    for (let i = 0; i < 4; i++) {
      const y = 34 + 13 * i;
      path(`M-112 ${y}q15 -11 32 0t32 0t32 0t32 0t32 0t32 0t32 0v45h-224z`, [aqua, paper, spruce, ink][i]);
    }
  };
  const skyscrapers = () => {
    for (let i = -7; i <= 7; i++) {
      const y = 18 + Math.sin(51 * i) * 13 + Math.cos(13 * i) * 23;
      rect(i * 14, y, 15, 118, ink);
      for (let n = 0; n < 4; n++) rect(i * 14 + 2, y + 5 + n * 11, 6, 4, n % 2 ? orange : sun);
    }
  };
  const steam = () => {
    for (const x of [-31, 0, 31]) path(`M${x} -29q13 -10 0 -22t0 -24`, paper, 7);
  };
  const pairs = [-1, 1];
  c.lineCap = "round";
  c.lineJoin = "round";
  const field = [1, 7, 8, 10, 13, 17, 21, 22].includes(id) ? ink : [0, 3, 11, 19].includes(id) ? aqua : sun;
  circle(0, 0, 96, paper);
  circle(0, 0, 90, field);
  c.save();
  c.beginPath();
  c.arc(0, 0, 90, 0, TAU);
  c.clip();
  switch (id) {
    case 0:
      circle(34, -33, 39, orange);
      path("M-120 49 Q7 73 -12 -6 Q-24 -29 -44 -13 Q-23 -72 48 -15 Q81 10 116 3 L95 104H-120Z", paper);
      path("M-99 53 Q45 62 -16 -30 Q10 -37 54 -2 T108 19 V99 H-101Z", spruce);
      path("M-41 69 Q24 45 2 -16Q16 3 55 22T99 23 V93H-79Z", aqua);
      for (let i = 0; i < 5; i++) circle(-30 - i * 9, -19 + Math.sin(i) * 11, 2 + i * 0.55, paper);
      sea();
      break;
    case 1:
      for (let i = -6; i <= 6; i++) {
        const h = 15 + 26 * Math.cos(i * 5) ** 2;
        line(i * 14, -h, i * 14, h, 6, i % 2 ? berry : orange);
      }
      rect(-25, -58, 50, 85, sun, 27);
      path("M-35 -9V2A35 35 0 0 0 35 2V-9M0 42V65M-23 65H23", paper, 8);
      for (let i = -3; i <= 0; i++) line(-14, 12 * i, 14, 12 * i, 5, ink);
      break;
    case 2:
      rect(-93, 36, 186, 54, orange);
      path("M34 -14Q90 -27 68 12Q54 30 31 19", paper, 12);
      path("M-65 -18L46 -18 Q44 45 3 45H-20Q-58 44 -65 -18Z", paper);
      rect(-56, -12, 94, 9, ink, 4);
      rect(-74, 47, 134, 8, ink, 5);
      steam();
      circle(-8, 18, 13, berry);
      break;
    case 3:
      circle(18, -4, 64, sun);
      rect(-96, 8, 192, 86, orange);
      skyscrapers();
      path("M-31 64L0 -70L33 64M-23 40L20 9M23 40L-20 9", paper, 7);
      rect(-25, -42, 50, 14, berry, 5);
      rect(-19, -39, 38, 4, ink);
      rect(-19, -26, 38, 8, ink);
      line(0, -64, 0, -85, 4, berry);
      break;
    case 4:
      circle(57, -32, 25, paper);
      path("M-4 -70L-57 9H-4Z", paper);
      path("M3 -49L48 7H3Z", berry);
      path("M-69 16H65L39 40H-46Z", ink);
      sea();
      break;
    case 5:
      skyscrapers();
      path("M0 -41L-29 -62L0 -81L31 -62Z", ink, 6);
      path("M-28 54L-53 92M28 54L53 92", paper, 6);
      rect(-54, -51, 108, 119, spruce, 19);
      rect(-53, -43, 106, 81, paper, 13);
      rect(-17, -46, 34, 10, berry);
      for (const d of pairs) {
        rect(d * 24 - 20, -31, 40, 43, ink, 5);
        line(d * 23 - 7, 3, d * 23 + 7, -19, 5, aqua);
        circle(d * 36, 48, 10, ink);
        circle(d * 36, 48, 7, sun);
      }
      rect(-50, 19, 100, 9, berry);
      break;
    case 6:
      path("M-59 -18L-49 -61L-17 -39H17L55 -61L59 -18", paper);
      rect(-61, -39, 122, 97, paper, 37);
      for (const d of pairs) {
        circle(25 * d, -3, 7, ink);
        circle(27 * d, 17, 8, orange);
        for (const j of [-1, 0, 1]) line(d * 34, 18 + j * 5, d * 71, 18 + j * 13, 3, ink);
      }
      circle(0, 14, 6, berry);
      path("M-15 25Q-6 33 0 22Q6 33 14 25", ink, 3);
      rect(-35, 55, 70, 17, berry, 9);
      circle(1, 65, 11, orange);
      break;
    case 7:
      line(28, -24, -58, -71, 4, paper);
      rect(-67, -34, 134, 94, orange, 12);
      rect(-62, -29, 124, 80, paper, 10);
      circle(-21, 11, 32, ink);
      circle(-21, 11, 19, berry);
      circle(-21, 11, 10, sun);
      rect(17, -21, 32, 21, ink, 4);
      line(21, -14, 39, -14, 4, aqua);
      for (let k = 0; k < 5; k++) rect(18, 9 + k * 7, 33, 4, ink);
      for (let k = 0; k < 3; k++) path(`M${29 - k * 7} ${-77 + k * 12}q32 0 37 29`, aqua, 5);
      break;
    case 8:
      for (let i = 0; i < 10; i++) path(`M${-90 + i * 18} 94L0 4`, "#5c517d", 3);
      path("M-67 -1L-35 -34H36L68 -1V41L42 54L25 29H-26L-44 54L-68 43Z", aqua);
      rect(-41, -1, 24, 8, ink);
      rect(-33, -9, 8, 24, ink);
      circle(22, 10, 9, berry);
      circle(42, -3, 9, sun);
      path("M-20 -51L0 -36L20 -51V-67L0 -61L-20 -67Z", berry);
      break;
    case 9:
      path("M-60 -25H61L77 83H-78Z", berry);
      path("M-31 -8V-38A31 31 0 0 1 31 -38V-8", ink, 8);
      line(-21, 57, 19, -1, 7, paper);
      circle(-19, 8, 10, paper);
      circle(18, 47, 10, paper);
      break;
    case 10:
      rect(-71, -38, 142, 91, paper, 12);
      rect(-26, -55, 52, 27, paper, 7);
      rect(-69, -21, 138, 65, berry, 6);
      circle(0, 9, 41, ink);
      circle(0, 9, 32, paper);
      circle(0, 9, 26, spruce);
      circle(-10, -2, 7, aqua);
      circle(49, -29, 6, ink);
      break;
    case 11:
      circle(38, -36, 24, sun);
      path("M-120 74L-44 -21L-18 8L16 -18L80 59", spruce);
      path("M-49 35L-33 -50L-8 -50L9 35", paper);
      for (let i = 0; i < 2; i++) rect(-39 - i * 4, -27 + i * 38, 36 + i * 9, 16, berry);
      rect(-45, -55, 51, 9, ink);
      path("M-39 -56V-69L-20 -80L-1 -69V-56Z", berry);
      sea();
      break;
    case 12:
      circle(-12, 12, 49, spruce);
      path("M-45 8Q-86 -34 -76 8Q-74 25 -41 38", spruce, 12);
      path("M13 21L57 -28L80 -31L69 -14Q55 33 18 48Z", spruce);
      rect(-56, -29, 92, 8, paper, 4);
      circle(-12, -42, 9, spruce);
      for (const d of pairs) path(`M-12 36q${d * -33} -50 ${d * 30} -44q0 37 ${d * -30} 44`, "#b4cf72");
      break;
    case 13:
      circle(20, -21, 56, sun);
      circle(39, -33, 54, ink);
      for (let i = 0; i < 18; i++) circle(Math.cos(7.326 * i) * 77, Math.sin(7.326 * i) * 69, i % 2 ? 2 : 4, paper);
      skyscrapers();
      break;
    case 14:
      rect(-104, 38, 208, 53, berry);
      path("M-67 -14H67Q64 51 0 59Q-64 51 -67 -14Z", ink);
      rect(-66, -6, 132, 14, paper);
      rect(-33, 54, 64, 9, paper);
      path("M-67 -14Q-31 -51 67 -14Z", orange);
      line(6, -24, 64, -75, 6, ink);
      line(16, -24, 78, -56, 6, ink);
      circle(-21, -27, 20, paper);
      circle(-21, -27, 12, orange);
      rect(2, -34, 28, 9, spruce, 4);
      rect(10, -24, 31, 7, spruce, 4);
      break;
    case 15:
      path("M0 103Q-16 32 15 -36M-3 64L-57 -4M0 74L53 6", spruce, 9);
      for (const [x, y, fill] of [
        [-44, 0, orange],
        [45, 5, paper],
        [0, -35, berry],
      ] as const) {
        for (let i = 0; i < 7; i++)
          circle(x + 19 * Math.cos((TAU * i) / 7), y + 19 * Math.sin((TAU * i) / 7), 14, fill);
        circle(x, y, 14, ink);
        circle(x, y, 10, sun);
      }
      break;
    case 16:
      for (let i = 0; i < 4; i++) rect(-122, 8 + i * 18, 241, 11, orange);
      c.rotate(-0.464);
      path("M-80 -36H-66L-48 -15L60 -12Q98 0 63 12L-51 15L-79 22L-74 4Z", paper);
      path("M-21 -14L-52 -66H-33L31 -12Z", ink);
      path("M-22 3L-61 67H-35L36 3Z", spruce);
      for (let x = -41; x < 53; x += 15) circle(x, -4, 4, ink);
      path("M-71 3L-58 24H-76L-81 4Z", berry);
      break;
    case 17:
      rect(-70, -30, 140, 90, paper, 7);
      rect(-64, -24, 128, 78, berry, 4);
      path("M-11 -15L34 16L-11 44Z", paper);
      c.translate(-68, -40);
      c.rotate(-0.197);
      rect(0, -17, 138, 24, paper, 4);
      for (let i = 1; i < 6; i++) line(i * 23 - 4, -13, i * 23 - 14, 3, 8, ink);
      break;
    case 18:
      circle(0, -13, 64, paper);
      circle(0, -13, 58, orange);
      for (let i = 0; i < 12; i++) {
        const a = (TAU * i) / 12,
          x = Math.sin(a) * 64,
          y = -13 + Math.cos(a) * 64;
        line(0, -13, x, y, 4, paper);
        rect(x - 9, y - 8, 18, 19, i % 2 ? ink : spruce, 8);
      }
      path("M-53 90L0 -14L57 95", ink, 12);
      circle(0, -14, 13, berry);
      circle(0, -14, 7, paper);
      break;
    case 19:
      for (let i = -1; i <= 1; i++) {
        c.save();
        c.translate(22 * i, i * 49);
        c.scale(i === 0 ? 1 : -0.67, i === 0 ? 1 : 0.67);
        path("M-70 -30L-39 -7Q12 -62 72 0Q24 55 -39 7L-70 28L-66 0Z", i === 0 ? ink : paper);
        circle(44, -5, 6, i === 0 ? paper : ink);
        path("M11 -20Q-1 0 11 20M-12 -14Q-23 0 -11 14", i === 0 ? sun : orange, 7);
        c.restore();
      }
      break;
    case 20:
      path("M-52 -13Q-75 -83 -24 -66Q0 -87 22 -66Q76 -83 53 -14V61H-51Z", orange);
      path("M-41 -11Q-62 -69 -20 -56Q0 -72 19 -53Q63 -71 42 -11V50H-41Z", paper);
      rect(-21, -23, 46, 45, sun, 6);
      line(-11, -13, 11, -13, 4, paper);
      break;
    case 21:
      circle(44, -46, 24, berry);
      rect(-91, 10, 191, 94, aqua);
      path("M-105 34L-42 -18L-28 -12L0 -56L17 -51L72 23L105 34Z", spruce);
      path("M-27 -14L0 -56L17 -51L37 -23L20 -21L12 -32L6 -21L-5 -27L-16 -12Z", paper);
      sea();
      break;
    case 22:
      path("M-69 -51L0 -82L70 -51L59 41L0 81L-60 38Z", aqua);
      circle(0, -5, 51, paper);
      for (const d of pairs) {
        path(`M${d * 33} -41Q${-2 * d} -6 ${d * 34} 32`, berry, 5);
        for (let i = -2; i <= 2; i++)
          line(d * (10 + 1.9 * i * i), i * 12 - 6, d * (24 + 1.9 * i * i), i * 12 - 8, 4, berry);
      }
      break;
    case 23:
      circle(0, 0, 80, ink);
      for (let i = 0; i < 6; i++) circle(0, 0, 76 - i * 7, i % 2 ? "#302846" : "#181c3a");
      circle(0, 0, 35, berry);
      circle(0, 0, 7, sun);
      path("M57 -67V-21L29 17", paper, 7);
      rect(17, 11, 19, 18, aqua, 4);
  }
  c.restore();
}
function edition(c: CanvasRenderingContext2D, id: number, narrow: boolean) {
  const [title, sub, tag, dark, shade] = editions[id];
  const width = narrow ? 512 / 3 : 512;
  c.save();
  c.beginPath();
  c.rect(0, 0, width, 256);
  c.clip();
  const sky = c.createLinearGradient(0, 0, 90, 231);
  sky.addColorStop(0, dark);
  sky.addColorStop(1, shade);
  c.fillStyle = sky;
  c.fillRect(0, 0, width, 256);
  c.fillStyle = "#ffffff19";
  for (let i = -2; i < (narrow ? 7 : 21); i++) {
    c.beginPath();
    c.moveTo(47 * i, -2);
    c.lineTo(47 * i + 15, -2);
    c.lineTo(47 * i - 104, 260);
    c.lineTo(47 * i - 117, 260);
    c.fill();
  }
  c.strokeStyle = paper;
  c.lineWidth = narrow ? 2 : 4;
  c.strokeRect(10, 10, width - 20, 236);
  const label = (text: string, x: number, y: number, h: number, w: number, color: string, italic = false) => {
    c.fillStyle = color;
    c.font = (italic ? "italic " : "") + "900 " + h + "px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x, y, w);
  };
  c.save();
  c.translate(narrow ? width / 2 : 390, narrow ? 119 : 128);
  if (narrow) c.scale(0.697, 0.697);
  stamp(c, id);
  c.restore();
  const x = narrow ? width / 2 : 151;
  label(title, x, narrow ? 35 : 99, narrow ? 32 : 78, narrow ? 137 : 248, paper, true);
  if (!narrow) {
    c.fillStyle = sun;
    c.fillRect(44, 43, 214, 5);
    c.fillRect(43, 211, 214, 4);
  }
  const w = narrow ? 145 : 252,
    y = narrow ? 191 : 141;
  c.fillStyle = ink;
  c.fillRect(x - w / 2, y, w, narrow ? 26 : 37);
  label(sub, x, y + (narrow ? 14 : 20), narrow ? 15 : 23, w - 16, sun);
  label(tag, x, narrow ? 230 : 196, narrow ? 13 : 17, narrow ? 139 : 196, paper);
  c.restore();
}
export function townPrint(c: CanvasRenderingContext2D, id: number) {
  edition(c, id, false);
}
export function narrowPrints(c: CanvasRenderingContext2D, row: number) {
  for (let j = 0; j < 3; j++) {
    c.save();
    c.translate((j * 512) / 3, 0);
    edition(c, row * 3 + j, true);
    c.restore();
  }
}
