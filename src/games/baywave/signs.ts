import { postcard } from "./postcards";
import { greens } from "./links";
import { platforms, transitLines } from "./transit";
import { Fx, type Kit } from "./kit";

const brands = [
  ["KITE", "SURF & SAIL", "#164476", "#fff2b7"],
  ["PEACH", "S W E E T   R O O M", "#ff998a", "#641f39"],
  ["Parlor", "E S P R E S S O", "#18594f", "#ffdd8c"],
  ["STRIPE", "BILLIARDS", "#50346c", "#fcaa61"],
  ["B SIDE", "RECORD STORE", "#bf3242", "#fffbc1"],
  ["NIGHTJAR", "SUITES", "#18324c", "#dca673"],
  ["Loaf", "BREAD & BUTTER", "#f59839", "#4c2543"],
  ["KAZE", "SUSHI COUNTER", "#442f3b", "#f6cd83"],
  ["PEPPER", "O P E N   2 4 H", "#ffdc56", "#164162"],
  ["APERTURE", "O P T I C A L", "#fbfff6", "#1f357d"],
  ["SNAP!", "1 HOUR PHOTO", "#246a8e", "#ffd566"],
  ["BOWL", "N O O D L E   B A R", "#c6362e", "#fff1ae"],
  ["SPRINT", "MOTOR CLUB", "#346951", "#f8fae1"],
  ["PAPER", "PENS & BOOKS", "#b9384a", "#fff3c9"],
  ["POMELO", "FRESH PRODUCE", "#ff9536", "#213642"],
  ["REVERB", "S I N G   L O U D", "#261956", "#89fefb"],
  ["333", "AUDIO DESIGN", "#181c3c", "#73ffe0"],
  ["Flora", "FLOWER SHOP", "#f7c7a2", "#325541"],
  ["EAST 8", "LATE MOVIES", "#303047", "#ffcd54"],
  ["PLASMA", "G A M E   H A L L", "#24317b", "#fd89cf"],
  ["SHELL", "FASHION & GOODS", "#592f5a", "#e6cabe"],
  ["SCOPE", "P I C T U R E S", "#e63d5f", "#fffecb"],
  ["FRAME", "M O D E R N   A R T", "#1a726e", "#f6ecd2"],
  ["Cutie", "S T Y L E   S T U D I O", "#ef6d9c", "#2c243a"],
];
const civic = [
  ["CROWN", "C I T Y   C E N T E R", "#12253f", "#fbd38a"],
  ["SAILFRONT", "MARITIME DISTRICT", "#125270", "#acefe3"],
  ["STARPORT", "SKY   •   LOUNGE", "#433269", "#ffe59d"],
  ["CRYSTAL", "S O C I E T Y", "#132541", "#73f2fb"],
  ["THE SUMMIT", "O B S E R V A T O R Y", "#213057", "#ffdb7d"],
  ["JADE GATE", "C H I N A T O W N", "#ad1f32", "#ffd060"],
  ["DRAGON", "DUMPLING HOUSE", "#97232a", "#ffdc7e"],
  ["LUCKY", "STEAMED BUNS", "#2d6652", "#f6be4f"],
  ["HIBIKI", "C A S T L E", "#273d44", "#f4cb7e"],
  ["OLD QUARTER", "CASTLE PARK", "#3b4539", "#efc394"],
  ["FOUNDRY", "STUDIO   •   SHOPS", "#493240", "#f4ddaa"],
  ["ORCHID", "G L A S S H O U S E", "#19493c", "#f5d780"],
  ["EAST", "R A I L W A Y", "#195686", "#ffefa9"],
  ["HIBIKI", "OPERA HOUSE", "#223358", "#e1c992"],
  ["BIRD", "JAZZ   •   LOUNGE", "#233053", "#fd9368"],
  ["MIST", "P I A N O   B A R", "#4b3467", "#f7db97"],
  ["EAST COLLEGE", "E S T .   1 8 9 7", "#963837", "#f7ebba"],
  ["SUNRISE", "MOUNTAIN CLUB", "#214b4a", "#fee193"],
  ["PARADE", "SHOPPING   •   DINING", "#ac265f", "#fff4be"],
  ["HUMMINGBIRD", "EAST CITY", "#4d4095", "#fff2c9"],
  ["TIDE", "M A R K E T", "#0c6068", "#e8ffc4"],
  ["THE PEARL", "CLIFFSIDE   •   SPA", "#415795", "#ffde9c"],
  ["SKYLINE", "PARK & GARDENS", "#118566", "#fffbd8"],
  ["MARINER", "FISH   •   MARKET", "#127483", "#ffd386"],
  ["COAST", "R A C E   C I R C U I T", "#1f2636", "#ff7743"],
  ["START", "HIBIKI   •   MOTOR CLUB", "#222541", "#ffd535"],
  ["CHECKPOINT", "B A Y W A V E", "#004853", "#baffa8"],
  ["FINISH", "C O A S T   C I R C U I T", "#e13236", "#fff4ae"],
  ["LAP   01", "C O A S T   C I R C U I T", "#222246", "#ffdf4a"],
  ["PIT LANE", "S L O W   D O W N", "#1a263b", "#ffe740"],
  ["RENTALS", "B I K E   S H O P", "#214250", "#f8c546"],
  ["VOLT", "T U R B O   C L U B", "#253c69", "#bfff68"],
  ["SWAN", "B R I D G E", "#165066", "#fff5cc"],
  ["AURORA", "B R I D G E", "#45366e", "#ffce71"],
  ["BAY LINK", "NORTH CAUSEWAY", "#21756a", "#b5ffae"],
  ["WATER LINE", "H I B I K I   F E R R Y", "#3b4a9e", "#c5ffff"],
  ["CITY LOOP", "S I G H T S E E I N G", "#c44f2e", "#fff8ae"],
  ["RIVER LINE", "EAST METRO", "#207865", "#fffdbe"],
  ["WEST BAY", "CITY CENTER", "#264a88", "#fff9bb"],
  ["CROWN EAST", "C I T Y   T E R M I N A L", "#405184", "#fffade"],
  ["SEABIRD", "FERRY TERMINAL", "#20689c", "#fff79f"],
  ["EXPRESS", "T O   E A S T B A N K", "#244465", "#ffc376"],
  ["TO THE CITY", "HIBIKI CENTRAL", "#1e8062", "#fffdd7"],
  ["OCEAN WALK", "CYCLE PARK", "#126472", "#adffdc"],
  ["HIGHLAND", "SPRINGS STATION", "#324a41", "#ffea99"],
  ["MIRROR", "LAKE STATION", "#34487a", "#ffc076"],
  ["VALLEY", "MOUNTAIN LINE", "#41653a", "#fffed4"],
  ["TICKET HALL", "P L A T F O R M   1", "#203b55", "#fbda70"],
  ["CASTLE BOATS", "MOAT   •   CRUISE", "#334758", "#ffcc78"],
  ["STARPORT", "REVOLVING   •   CAFÉ", "#3a3259", "#ffcc80"],
  ["HIBIKI", "CLOCK   •   TOWER", "#8c2b33", "#ffefab"],
  ["GREENHOUSE", "ORCHIDS & FERNS", "#245246", "#faf9c4"],
  ["STEAM", "EAST   •   WORKS", "#963528", "#ffd98b"],
  ["BRASS", "LIVE   MUSIC", "#342553", "#ffd981"],
  ["DUMPLINGS", "HANDMADE DAILY", "#d63828", "#fff1af"],
  ["JADE", "T E A   H O U S E", "#165353", "#ffd275"],
  ["PEKING", "R O A S T   D U C K", "#a83324", "#ffebaf"],
  ["RED LION", "DANCE   •   HALL", "#bf3439", "#ffde6f"],
  ["SWALLOW", "NOODLE   •   SHOP", "#872b38", "#ffcf64"],
  ["FORTUNE", "COOKIES & CANDY", "#fea437", "#752526"],
  ["CORAL", "SYMPHONY HALL", "#332457", "#ffd990"],
  ["TICKETS", "C O N C E R T S", "#b43950", "#fff6db"],
  ["ORCHESTRA", "HIBIKI   •   CITY", "#231e48", "#ffd771"],
  ["ATRIUM", "A R T   G A L L E R Y", "#9a292a", "#e4eec3"],
  ["FLY", "SKYLINE   •   RIDE", "#ff7034", "#241750"],
  ["SOUTH", "STREET   •   FOOD", "#055c69", "#fedab8"],
  ["VISTA", "MOUNTAIN   •   LINE", "#245f88", "#fef9d3"],
  ["HOT SPRINGS", "THE PEARL", "#32437c", "#ffcd7f"],
  ["BREAKERS", "S U R F   L O D G E", "#168e9d", "#f9f3d5"],
  ["HILLTOP", "FARM   •   SHOP", "#147e62", "#f6e69a"],
  ["PORTSIDE", "FERRY   •   LINES", "#1a406a", "#e6edc5"],
  ["EAST BAY", "RIVER   •   TRAM", "#b9383a", "#ffffde"],
  ["HIBIKI OPEN", "T E N N I S   C L U B", "#184074", "#fffad7"],
  ["CORAL REEF", "D I V E   C L U B", "#0d6289", "#f9fbdf"],
  ["MIRAMAR", "B E A C H   H O T E L", "#0b5556", "#ffe19c"],
  ["MIZU FALLS", "SUNRISE   INCLINE", "#1c5154", "#fff9d6"],
  ["CLOUD TEMPLE", "SUNRISE   INCLINE", "#972d23", "#ffdf9a"],
  ["RIVIERA", "PEARL   •   HILL", "#164291", "#fffeeb"],
  ["Sorbet", "FRUIT & GELATO", "#e64f67", "#fff4cb"],
  ["SOLE", "LEMON   GROVE", "#fed53e", "#124f45"],
  ["OLIVE", "WOOD FIRED PIZZA", "#297244", "#f0f7ca"],
  ["CITRUS", "MANDOLIN   TRIO", "#133976", "#ffce47"],
  ["VERA", "FINE   CERAMICS", "#197ad2", "#fff8d6"],
  ["LA LUNA", "S E A   V I E W S", "#006c77", "#ffd58a"],
  ["PANINI", "L U N C H   C L U B", "#bf3624", "#fff2c9"],
  ["MISTRAL", "M I L L   &   B A K E", "#1f5090", "#fff6e8"],
  ["AZURE", "H O T E L   •   P O O L", "#005764", "#ffe091"],
  ["ARANCIA", "GARDEN   BAR", "#df582d", "#fff5d1"],
  ["PEARL", "M I N I   G O L F", "#006446", "#faf4ca"],
  ["THE NINE", "GOLF   &   GRILL", "#133e4d", "#ffdb94"],
  ["CADDY", "P U T T E R S", "#d14542", "#fff4de"],
  ["CLOVER", "D O W N S", "#086049", "#ffe8a6"],
  ["VIOLET", "V I N E Y A R D", "#79335a", "#fff5c4"],
  ["ROSA", "S T U D I O   •   A R T", "#964834", "#ffe9be"],
  ["PORTO", "D I   A L B A", "#134369", "#ffedba"],
  ["GELATO", "F R A G O L A", "#cc4255", "#fff1d2"],
  ["LUCE", "•   C A F F È   •", "#10796b", "#ffebba"],
  ["REGATTA", "P O R T O   A L B A", "#174370", "#fff7de"],
  ["BEACON", "S P I R A L   •   S T A I R S", "#15415d", "#ffd380"],
  ["TIDE LINE", "T E A   &   S O D A", "#176c74", "#fff2bf"],
  ["DOCK 09", "H I B I K I    •    W H A R F", "#163852", "#ffc369"],
  ["CAROUSEL", "O N    T H E    B A Y", "#ad2940", "#ffe495"],
  ["WAVES", "S E A S I D E    M U S I C", "#283265", "#87efe5"],
  ["NORTH LOCK", "C A N A L    W A L K", "#19576a", "#ffda99"],
  ["SKY GARDEN", "H I B I K I    •    H I L L S", "#314f57", "#f6dca7"],
];
export type Emblem = (typeof names)[number];
const names = [
  "crown",
  "sail",
  "lounge",
  "crystal",
  "summit",
  "gate",
  "dragon",
  "lucky",
  "castle",
  "historic",
  "foundry",
  "orchid",
  "east",
  "opera",
  "jazz",
  "piano",
  "college",
  "sunrise",
  "parade",
  "bird",
  "tide",
  "pearl",
  "skyline",
  "market",
  "circuit",
  "start",
  "check",
  "finish",
  "lap",
  "pits",
  "rent",
  "volt",
  "swan",
  "aurora",
  "north",
  "water",
  "loop",
  "river",
  "west",
  "center",
  "seabird",
  "express",
  "city",
  "ocean",
  "springs",
  "mirror",
  "valley",
  "tickets",
  "skiff",
  "cafe",
  "clock",
  "fern",
  "works",
  "brass",
  "dumplings",
  "jade",
  "duck",
  "lion",
  "noodles",
  "fortune",
  "concert",
  "boxoffice",
  "orchestra",
  "gallery",
  "fly",
  "south",
  "vista",
  "spa",
  "surf",
  "farm",
  "portside",
  "tram",
  "tennis",
  "reef",
  "miramar",
  "falls",
  "temple",
  "riviera",
  "sorbet",
  "sole",
  "olive",
  "mandolin",
  "vera",
  "luna",
  "panini",
  "mistral",
  "azure",
  "arancia",
  "links",
  "nine",
  "caddy",
  "clover",
  "violet",
  "rosa",
  "porto",
  "gelato",
  "luce",
  "regatta",
  "beacon",
  "tideline",
  "dock",
  "carousel",
  "waves",
  "lock",
  "garden",
] as const;
export function badge(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  brand: Emblem | number,
  tint = 0xffffff,
) {
  const index = typeof brand === "number" ? brand : 24 + names.indexOf(brand);
  const n = typeof brand !== "number" && index >= 96 ? index + 32 : index;
  k.front(x, y, z, w, h, tint, Fx.outing + (n % 8), 1, 1, 0, 1 + Math.floor(n / 8));
}
export function storefrontColor(id: number) {
  return Number.parseInt(brands[id][2].slice(1), 16);
}
export function lettering(c: CanvasRenderingContext2D, j: number) {
  if (j >= 161 && j < 161 + greens.length) {
    const h = greens[j - 161];
    c.fillStyle = "#154836";
    c.fillRect(0, 0, 512, 256);
    c.fillStyle = "#fffed7";
    c.fillRect(8, 8, 496, 240);
    c.fillStyle = "#106347";
    c.fillRect(14, 14, 484, 228);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#f3de75";
    c.font = "bold 43px Arial";
    c.fillText("0" + (j - 160) + "    /    PAR " + h.par, 256, 69, 432);
    c.fillStyle = "#fffed7";
    c.font = "italic bold 67px Georgia";
    c.fillText(h.name, 256, 157, 426);
    return;
  }
  if (j >= 120 && j < 128) return postcard(c, j - 120);
  if (j >= 128) {
    j -= 32;
    if (j >= 24 + names.length) return;
  } else if (j >= 96) return platformSign(c, j - 96);
  const shop = j < 24;
  const [title, sub, bg, fg] = shop ? brands[j] : civic[j - 24];
  const accent = ["#ff7771", "#7fdac7", "#ffe368", "#ff95ae", "#60d4e6", "#fe9540"][j % 6];
  const design = shop ? j % 8 : j >= 48 && j < 56 ? 7 : j % 3 === 0 ? 8 : j % 3 === 1 ? 9 : 3;
  const font = design === 2 || design === 6 || design === 8 ? "Georgia, serif" : "Arial, sans-serif";
  const line = (x1: number, y1: number, x2: number, y2: number, width: number, tint: string) => {
    c.strokeStyle = tint;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  };
  const dot = (x: number, y: number, r: number, tint: string) => {
    c.fillStyle = tint;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };
  const label = (name: string, x: number, y: number, size: number, max: number, tint: string) => {
    c.fillStyle = tint;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = (design === 0 || design === 4 || design === 7 ? "italic " : "") + "900 " + size + "px " + font;
    c.fillText(name, x, y, max);
  };
  c.fillStyle = bg;
  c.fillRect(0, 0, 512, 256);
  if (design === 0) {
    for (let i = 0; i < 5; i++) line(0, 148 + i * 7, 512, 99 + i * 7, 3, fg + "96");
    c.fillStyle = bg;
    c.fillRect(51, 44, 422, 124);
    label(title, 256, 111, 111, 391, fg);
    label(sub, 256, 194, 36, 384, fg);
  } else if (design === 1) {
    for (let i = 0; i < 2; i++) {
      c.strokeStyle = fg;
      c.lineWidth = i ? 3 : 8;
      c.beginPath();
      c.roundRect(17 + i * 11, 17 + i * 11, 478 - i * 22, 222 - i * 22, 32);
      c.stroke();
    }
    label(title, 256, 109, 92, 392, fg);
    label(sub, 256, 184, 32, 373, fg);
    for (let i = 0; i < 3; i++) dot(240 + i * 16, 51, 4, fg);
  } else if (design === 2 || design === 6 || design === 8) {
    for (const side of [-1, 1]) {
      const y = 128 + side * 101;
      for (let i = 0; i < 2; i++) line(17, y + i * 7, 495, y + i * 7, i ? 2 : 4, fg);
    }
    if (design === 8) {
      c.fillStyle = bg;
      c.fillRect(224, 5, 64, 42);
      for (let i = -1; i <= 1; i++) {
        c.save();
        c.translate(256 + 18 * i, 33);
        c.rotate(Math.PI * 0.25);
        c.fillStyle = fg;
        c.fillRect(-8, -8, 16, 16);
        c.restore();
      }
    }
    label(title, 256, 114, design === 8 ? 76 : 98, 448, fg);
    label(sub, 256, 188, 34, 401, fg);
  } else if (design === 3 || design === 9) {
    for (let i = 0; i < 2; i++) {
      line(32, 54 + i * 146, 96, 54 + i * 146, 4, accent);
      line(416, 54 + i * 146, 480, 54 + i * 146, 4, accent);
    }
    if (design === 9) {
      for (let j = 0; j < 8; j++) line(220 + j * 10, 39, 220 + j * 10, 29 + 13 * Math.sin(j * 1.2), 6, fg);
    }
    label(title, 256, 106, 92, 463, fg);
    label(sub, 256, 174, 35, 429, fg);
  } else if (design === 7) {
    for (let k = 0; k < 26; k++)
      for (let j = 0; j < 2; j++) {
        c.fillStyle = (k + j) % 2 === 0 ? fg : bg;
        c.fillRect(20 * k, 20 * j, 20, 20);
      }
    label(title, 256, 120, 99, 469, fg);
    label(sub, 256, 195, 33, 437, fg);
    line(0, 233, 512, 233, 9, fg);
  } else {
    dot(256, 105, 92, accent);
    c.fillStyle = bg;
    c.fillRect(32, 76, 448, 82);
    label(title, 256, 119, 96, 421, fg);
    line(0, 211, 512, 211, 47, fg);
    label(sub, 256, 213, 31, 421, bg);
  }
}

function platformSign(c: CanvasRenderingContext2D, index: number) {
  const q = platforms[index];
  if (!q) return;
  const line = transitLines[q.line];
  const hue = q.line === 0 ? "#d44236" : "#067bac";
  c.fillStyle = "#fffcdf";
  c.fillRect(0, 0, 512, 256);
  c.fillStyle = hue;
  c.fillRect(0, 151, 512, 24);
  c.fillRect(0, 0, 512, 9);
  c.fillRect(12, 27, 117, 105);
  c.fillRect(13, 188, 486, 55);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#fff8cf";
  c.font = "900 57px Arial, sans-serif";
  c.fillText(q.code, 70, 82, 98);
  c.fillStyle = "#152a44";
  c.font = "900 76px Arial, sans-serif";
  c.fillText(q.title, 318, 82, 340);
  c.fillStyle = "#fffdec";
  c.font = "bold 37px Arial, sans-serif";
  c.fillText(line.name.toUpperCase(), 252, 217, 409);
}
