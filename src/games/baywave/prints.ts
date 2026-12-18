import { dishes } from "./summer-menu";
import { lettering } from "./signs";
import * as T from "three";
import { dice, TAU } from "./map";
import { pick } from "./kit";

export const shopNames = [
  ["SURF CLUB", "BOARDS & RENTALS", "#0589b6", "#ffec95"],
  ["MANJU", "sweets • tea", "#c54643", "#fff0cf"],
  ["ROAST", "COFFEE HOUSE", "#372638", "#ffd290"],
  ["SODA", "POOL & DARTS", "#068e90", "#fffbe6"],
  ["8 TRACK", "VINYL & CASSETTES", "#1b2950", "#ff945d"],
  ["MOON", "HOTEL & LOUNGE", "#b63372", "#ffe4bd"],
  ["MORNING", "BAKE SHOP", "#ffad4c", "#5a3440"],
  ["Koi", "SUSHI BAR", "#192846", "#ed7965"],
  ["HAKO", "MINI MART", "#d8f4db", "#067c85"],
  ["Vista", "OPTICAL", "#3750ab", "#e4f9ff"],
  ["FUJI", "FILM & PHOTO", "#2f9b78", "#fff7db"],
  ["TOKI", "RAMEN", "#d12b40", "#ffdf98"],
  ["TIGER", "MOTOR WORKS", "#23577f", "#ffcf4b"],
  ["NORI", "STATIONERY", "#fcdbab", "#d93c52"],
  ["CITRON", "FRESH FRUIT", "#f18b33", "#304534"],
  ["CLOUD 9", "KARAOKE", "#6e36a3", "#e9e2ff"],
  ["HI-FI", "SOUND SYSTEMS", "#1d3047", "#acedff"],
  ["FLOWERS", "CASA BOTANICA", "#416342", "#ffe1ce"],
  ["RADAR", "LATE SHOW", "#1c1851", "#ff6d9e"],
  ["PULSE", "ARCADE", "#4e1c72", "#5affef"],
  ["LUNA", "DEPARTMENT STORE", "#1672be", "#ffffe2"],
  ["SOLARIS", "MOTION PICTURES", "#8f2356", "#fff5a0"],
  ["AQUA", "BAY GALLERY", "#39bac5", "#123b77"],
  ["EMI", "BEAUTY SALON", "#d25ca6", "#fffde6"],
];
const landmarks = [
  ["BAYWAVE", "98.6   •   CITY RADIO", "#14224b", "#ffed89"],
  ["SUNSET", "BOULEVARD", "#d95b53", "#fff1cc"],
  ["SKY LINE", "WEST STATION", "#236787", "#dfffe9"],
  ["SKY LINE", "CENTRAL STATION", "#115085", "#faead3"],
  ["LANTERN", "NIGHT MARKET", "#b12b31", "#ffdf90"],
  ["HIKARI", "ELECTRIC MILE", "#711476", "#ffadf2"],
  ["BAY WHEEL", "CARNIVAL PIER", "#e63f50", "#fff5b5"],
  ["PIER 09", "PORT OF HIBIKI", "#1e4876", "#fff4ba"],
  ["HIBIKI", "COASTAL RAIL", "#0b7374", "#fff7dd"],
  ["OCEAN", "MARINE SUPPLY", "#344768", "#ffdeab"],
  ["STARLIGHT", "CINEMA", "#313364", "#ffec84"],
  ["HELLO!", "WELCOME TO HIBIKI", "#f3ab39", "#202944"],
  ["SKY LINE", "OLD TOWN", "#30534c", "#fffbc8"],
  ["SKY LINE", "EAST QUAY", "#365688", "#fff7d8"],
  ["SKY DECK", "PANORAMA LIFT", "#282669", "#ffacdc"],
  ["ARCADIA", "PLAY ALL NIGHT", "#080c49", "#ff579a"],
  ["STADIUM", "HIBIKI CITY FC", "#295b51", "#ffce4d"],
  ["CLOVER", "PUBLIC PARK", "#276b52", "#fee7ac"],
  ["TICKETS", "ONE RIDE", "#f37538", "#fff2b2"],
  ["ECHO", "PLAZA", "#224374", "#7fffd5"],
  ["P", "PUBLIC PARKING", "#155cbe", "#fcfcfa"],
  ["WIND", "SHRINE", "#72162e", "#fff1c8"],
  ["SKY", "GARDEN", "#458f76", "#ffd5af"],
  ["EXPRESS", "AIRPORT LINE", "#112145", "#ffb337"],
];
const districts = [
  ["PRISM", "SCRAMBLE SQUARE", "#19265b", "#fc66bd"],
  ["DEPARTURES", "↑   TERMINAL   1", "#143058", "#ffe36a"],
  ["SKYPORT", "HIBIKI INTERNATIONAL", "#0a5478", "#d0f7f4"],
  ["PINE RIDGE", "CITY PANORAMA", "#165341", "#ffdf91"],
  ["BRICK", "ARCADE   •   EST. 1929", "#9e442c", "#ffdd99"],
  ["CORAL", "BEACH CLUB", "#1a99af", "#fcf7a1"],
  ["MARINA", "WATER SCOOTERS", "#123d6d", "#69f7dd"],
  ["FALLS", "NORTH RIVER WALK", "#2c647e", "#a6ffdf"],
  ["BAY BRIDGE", "OCEAN HEIGHTS   ↑", "#216558", "#e5fff2"],
  ["COAST", "GRAND HOTEL", "#177378", "#ffe88b"],
  ["CIVIC HALL", "HIBIKI CITY", "#614155", "#ffc576"],
  ["COLLEGE", "HIBIKI   •   ARTS", "#492645", "#e1c187"],
  ["SEABIRD", "ISLAND AIRWAYS", "#143064", "#ff944a"],
  ["RECORDS", "BAYWAVE   •   LIVE", "#201236", "#ff758d"],
  ["MARINE PARK", "YACHT CLUB", "#1f5380", "#f2fdec"],
  ["ARRIVALS", "←   TAXI   •   BUS", "#172743", "#68eab9"],
];
const billboards = [...shopNames, ...landmarks];
const island = [
  ["SOUTH ISLAND", "HARBOR DISTRICT", "#08636d", "#ffe195"],
  ["VERMILION", "CITY CENTER   ↑", "#14567b", "#fbefc7"],
  ["PORT WORKS", "HIBIKI  •  TERMINAL  3", "#234469", "#ffb536"],
  ["LIDO", "INTERNATIONAL", "#a3412d", "#fcd99b"],
  ["ORCA", "SHIPPING  LINES", "#216b78", "#f5eccd"],
  ["H.B.C.", "FREIGHT", "#e4bc59", "#273957"],
  ["BLUE DOME", "HIBIKI  •  OCEANARIUM", "#073564", "#56f3e3"],
  ["KELP FOREST", "PACIFIC  •  01", "#155765", "#beed9b"],
  ["OCEAN LIGHT", "THE  MIDNIGHT  ZONE", "#132d5c", "#f6b0ec"],
  ["THE REEF", "SHALLOW WATER  •  02", "#155372", "#ffbe84"],
  ["MOON JELLIES", "OPEN  WATER  •  03", "#352461", "#c5a7ff"],
  ["MANTA RAYS", "PELAGIC  •  04", "#143b69", "#8eeaff"],
  ["HIBIKI", "S T A D I U M", "#162c52", "#fff3d7"],
  ["HOME    3 – 2    AWAY", "9TH   •   TWO OUT", "#1a3750", "#ffd477"],
  ["BREAKERS", "HIBIKI  •  BASEBALL", "#126880", "#fff2bf"],
  ["GATE A", "FIELD   •   ENTRANCE", "#b3363c", "#ffdc90"],
  ["LANTERN", "SUMMER FESTIVAL", "#ae344f", "#fff2bb"],
  ...dishes.slice(0, 4),
  ["SKY BLOOM", "FIREWORKS   •   AFTER DARK", "#2a245b", "#ffb788"],
  ["BAY 03", "WAREHOUSE", "#395573", "#f4ede0"],
  ["DOCK 4", "KEEP  CLEAR", "#e9a43a", "#332e3f"],
];
const frame = 312;
export const atlasRows = 26,
  atlasColumns = 13;
const outings = [
  ["CYPRESS LIGHT", "LOOKOUT   •   WEST CAPE", "#163e59", "#fff5d3"],
  ["THE TIDES", "S E A S I D E   H O T E L", "#156867", "#f8e5b9"],
  ["LAGOON", "OCEAN   •   CLUB", "#18589a", "#a8f5ff"],
  ["CEDAR SPRINGS", "H I B I K I   •   B A T H S", "#914b35", "#ffedb9"],
  ["HIGHLAND", "MOUNTAIN RAILWAY", "#255943", "#f3e6be"],
  ["STAR HILL", "O B S E R V A T O R Y", "#343458", "#ffe28a"],
  ["GREEN LEAF", "MOUNTAIN   •   TEA", "#436c39", "#fbf9c4"],
  ["MIRROR LAKE", "BOAT HOUSE", "#145179", "#f3ffdb"],
];
const plates = ["52-91", "30-16", "27-50", "60-48", "12-19", "77-52", "81-36", "39-89"];
export function atlas() {
  const result = document.createElement("canvas");
  result.width = atlasColumns * frame;
  result.height = (atlasRows * frame) / 2;
  const ctx = result.getContext("2d")!;
  const rng = dice(245);
  const r = (x: number, y: number, w: number, h: number, col: string | CanvasGradient) => {
    ctx.fillStyle = col;
    ctx.fillRect(x, y, w, h);
  };
  const disc = (x: number, y: number, d: number, col: string) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, d, 0, TAU);
    ctx.fill();
  };
  const bar = (a: number, b: number, c: number, d: number, w: number, col: string) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(a, b);
    ctx.lineTo(c, d);
    ctx.stroke();
  };
  const type = (text: string, x: number, y: number, size: number, col: string, maxWidth = 470, font = "900 ") => {
    ctx.fillStyle = col;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = font + size + "px Arial, sans-serif";
    ctx.fillText(text, x, y, maxWidth);
  };
  const gradient = (a: string, b: string) => {
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  };
  const mask = (x: number, y: number, w: number, h: number) => {
    ctx.globalCompositeOperation = "destination-out";
    r(x, y, w, h, "rgba(0,0,0,.76)");
    ctx.globalCompositeOperation = "source-over";
  };
  const displays = (x: number, y: number, w: number, h: number, count: number) => {
    r(x, y, w, h, "#392e44");
    for (let row = 0; row < count; row++) {
      const yy = y + ((row + 1) * h) / count;
      for (let xx = x + 6; xx < x + w - 8;) {
        const ww = 8 + rng() * 11;
        const hh = (h / count) * (0.47 + rng() * 0.36);
        const color = pick(rng, ["#553657", "#327c81", "#dd6953", "#efa448", "#e7ebc7", "#aa4757", "#d5bedc"]);
        r(xx, yy - hh, ww, hh, color);
        r(xx + 2, yy - hh, ww - 5, hh / 4, "#fff5");
        r(xx + 2, yy - hh * 0.58, ww - 4, 2, "#ffefca");
        r(xx, yy - hh, 2, hh, "#0907256a");
        xx += ww + 2;
      }
      r(x, yy - 4, w, 6, "#291e35");
      r(x, yy - 6, w, 2, "#ffc28a");
    }
  };
  for (let i = 0; i < atlasRows * atlasColumns; i++) {
    ctx.save();
    ctx.translate((i % atlasColumns) * frame, (Math.floor(i / atlasColumns) * frame) / 2);
    ctx.scale(frame / 512, frame / 512);
    ctx.beginPath();
    ctx.rect(0, 0, 512, 256);
    ctx.clip();
    if (i >= 168) lettering(ctx, i - 168);
    else if (i >= 160) {
      const [title, sub, bg, fg] = outings[i - 160];
      r(0, 0, 512, 256, bg);
      r(17, 16, 478, 224, fg);
      r(22, 21, 468, 214, bg);
      type(title, 256, 107, 80, fg, 428, "italic 900 ");
      type(sub, 256, 184, 31, fg, 409);
    } else if (i >= 152) {
      const number = i - 152;
      const dark = number === 5,
        ink = dark ? "#fff9db" : "#154b40";
      const paper = dark ? "#135f4d" : number === 3 || number === 6 ? "#ffcf45" : "#f7f6e4";
      r(0, 0, 512, 256, "#2d3440");
      r(10, 11, 492, 234, paper);
      for (const x of [59, 453]) disc(x, 49, 11, "#9a9e94");
      type("HIBIKI   " + (dark ? "502" : number % 3 === 0 ? "580" : "300"), 256, 63, 49, ink, 328);
      type(plates[number], 256, 170, 132, ink, 419);
    } else if (i >= 145 && i <= 148) {
      for (const j of [0, 1]) {
        const id = i - 145 + 4 * j;
        const [name, sub, bg, fg] = dishes[id];
        const y = j * 128;
        r(0, y, 512, 128, bg);
        r(11, y + 9, 490, 4, fg);
        r(11, y + 115, 490, 4, fg);
        for (const side of [-1, 1]) {
          const x = 256 + 217 * side;
          for (const dy of [0, 27, -27]) {
            const m = dy === 0 ? 15 : 6;
            disc(x, y + 64 + dy, m, fg);
            disc(x, y + 64 + dy, m * 0.53, bg);
          }
          for (let n = 0; n < 3; n++)
            bar(x - side * 26, y + 90 + n * 6, x - side * 89, y + 90 + n * 6, n === 0 ? 3 : 1.5, fg);
        }
        type(name, 256, y + 49, 67, fg, 370, id % 2 ? "italic 900 " : "900 ");
        type(sub, 256, y + 96, 24, fg, 240);
      }
    } else if (i >= 128) {
      const n = i - 128,
        [title, sub, bg, fg] = island[n];
      r(0, 0, 512, 256, bg);
      if (n >= 6 && n <= 11) {
        for (let j = 0; j < 22; j++) {
          const x = (j * 721) % 493,
            y = (j * 486) % 251;
          disc(x, y, 2 + j * 0.44, "#c8f4ff40");
        }
        for (let j = 0; j < 512; j += 2)
          r(j, 225 + 9 * Math.sin(0.033 * j) + 6 * Math.sin(0.051 * j), 2, 61, "#47d9ee77");
      } else if (n === 21) {
        for (const x of [61, 453])
          for (let j = 0; j < 20; j++) {
            const u = Math.cos((j * TAU) / 20),
              v = Math.sin((j * TAU) / 20);
            bar(x + u * 19, 19 + v * 19, x + u * 74, 19 + v * 74, 4, j % 2 ? "#d68ac9" : "#f4af76");
          }
      } else {
        r(12, 18, 488, 5, fg);
        r(12, 229, 488, 5, fg);
        if (n >= 12 && n <= 15) {
          for (const x of [0, 464])
            for (let j = 0; j < 5; j++) bar(x + j * 13, 224, x + j * 13 - 87, 27, 7, "#ffdaa122");
        }
      }
      type(title, 256, 105, 103, fg, 455, n === 1 || n === 13 ? "900 " : "italic 900 ");
      type(sub, 256, 188, 34, n === 5 || n === 23 ? fg : "#fff9e3", 439);
    } else if (i >= 120) {
      const variant = i - 120;
      const bright = pick(rng, ["#fdc84f", "#ffe9c1", "#ffc28d"]);
      r(0, 0, 512, 256, gradient("#563342", "#cf7750"));
      r(0, 14, 512, 22, "#3e2234");
      for (let x = 0; x < 480; x += 97) {
        r(x, 38, 78, 6, bright);
        r(x + 8, 48, 60, 3, "#fff4b1");
      }
      for (let x = 0; x < 512; x += 14) r(x, 62, 3, 164, "#fff1c21e");
      if (variant % 4 === 0 || variant % 4 === 2) {
        for (let k = 0; k < 3; k++) displays(13 + k * 165, 63, 153, variant === 0 ? 149 : 111, 4);
        r(0, 178, 512, 9, "#ffdfbe");
        r(0, 187, 512, 56, "#503540");
        for (let k = 0; k < 10; k++) {
          r(7 + k * 50, 191, 44, 36, "#372632");
          disc(28 + k * 50, 201, 2, "#ffd5aa");
        }
      } else if (variant % 4 === 1) {
        for (let k = 0; k < 3; k++) {
          const xx = k * 173 + 83;
          r(xx - 65, 68, 130, 77, "#efc17c");
          r(xx - 61, 72, 122, 69, "#332935");
          for (let j = 0; j < 5; j++) r(xx - 52, 84 + j * 10, 53 + rng() * 39, 3, "#d4a880");
          r(xx - 2, 40, 4, 46, "#402841");
          disc(xx, 100, 18, "#ffd76b");
          disc(xx, 91, 20, "#b7482e");
          r(xx - 22, 98, 44, 6, "#ffecb0");
          r(xx - 58, 163, 116, 12, "#9d533e");
          r(xx - 4, 175, 8, 65, "#633130");
          for (const s of [-1, 1]) {
            const sx = xx + s * 54;
            r(sx - 20, 192, 40, 8, "#522b33");
            r(sx - 14, 198, 6, 43, "#432234");
            r(sx + 9, 198, 6, 43, "#432234");
          }
        }
      } else {
        r(0, 53, 512, 183, "#342239");
        for (let j = 0; j < 5; j++) {
          const xx = 53 + j * 102;
          const color = pick(rng, ["#ffb86e", "#fceaab", "#d24359", "#37aaba"]);
          disc(xx, 89, 14, "#c49170");
          r(xx - 17, 107, 34, 57, color);
          for (const s of [-1, 1]) {
            bar(xx + 10 * s, 115, xx + 29 * s, 161, 12, color);
            bar(xx + 7 * s, 158, xx + 11 * s, 220, 13, "#727396");
            r(xx + 10 * s - 8, 218, 19, 8, "#ffddb2");
          }
          r(xx - 38, 226, 76, 7, "#e8ba82");
        }
      }
      mask(0, 0, 512, 256);
      for (let k = 0; k <= 3; k++) {
        r(k * 170 - 6, 0, 10, 256, "#29263a");
        r(k * 170 - 6, 0, 2, 256, "#d9b491");
      }
      r(0, 240, 512, 16, "#2e2637");
      r(0, 0, 512, 13, "#443441");
    } else if (i >= 88) {
      const idx = i - 88,
        style = idx % 8;
      const metal = idx >= 16;
      r(0, 0, 512, 256, metal ? "#bcc7d0" : "#eee8de");
      const w = metal ? 247 : style === 4 ? 157 : 206;
      const h = metal ? 209 : style === 5 ? 181 : 134;
      for (let m = 0; m < 2; m++) {
        let x = m * 256 + (256 - w) / 2,
          y = (256 - h) / 2;
        r(x - 8, y - 8, w + 16, h + 14, "#534855");
        r(x - 5, y - 4, w + 10, h + 9, "#9b9794");
        r(x, y, w, h, gradient("#395370", "#203758"));
        const warm = rng() < 0.53;
        if (rng() < 0.57) r(x + 6, y + 11, w - 16, 13, "#958481");
        if (warm) {
          for (let s = 0; s < w * 0.66; s += 6) r(x + s, y, 6, h, s % 12 ? "#927477" : "#7d646a");
          r(x + w - 19, y, 16, h, "#91737c");
        } else if (rng() < 0.52) {
          for (let s = 0; s < h * 0.6; s += 7) r(x, y + s, w, 4, "#8d8b8a");
        }
        for (let k = 0; k < 4; k++) {
          const h0 = h * (0.05 + 0.22 * rng());
          r(x + rng() * (w - 48), y + h - h0, 44, h0, "#24273f");
        }
        r(x, y, w, h * 0.14, "#15193463");
        mask(x, y, w, h);
        r(x + w * 0.5 - 3, y, 6, h, "#3d4051");
        if (style === 1 || style === 7 || metal) r(x, y + 32, w, 5, "#3c4258");
        r(x - 6, y + h + 2, w + 12, 4, "#fffde9");
      }
      if (style === 6 || style === 2) {
        r(0, 207, 512, 11, "#393646");
        for (let x = 3; x < 512; x += 24) r(x, 213, 4, 41, "#43414a");
      }
      r(0, 0, 512, 6, "#65596976");
      r(0, 0, 3, 256, "#4e52602c");
    } else if (i >= 24) {
      const id = i - 40,
        [title, sub, bg, fg] = i >= 40 ? billboards[id] : districts[i - 24];
      r(0, 0, 512, 256, bg);
      if (id % 3 === 0) {
        for (let x = -96; x < 640; x += 55) bar(x, 0, x - 210, 256, 22, "#0a164319");
        r(16, 17, 480, 5, fg);
        r(16, 234, 480, 5, fg);
      } else if (id % 3 === 1) {
        ctx.strokeStyle = fg;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 17, 480, 222);
      } else {
        disc(60, 205, 97, "#ffd38322");
        disc(443, 56, 122, "#ffd38322");
      }
      type(title, 256, 111, 116, fg, 432, id % 2 ? "italic 900 " : "900 ");
      type(sub, 256, 192, 32, fg, 420, "bold ");
      for (const x of [10, 502]) for (const y of [10, 246]) disc(x, y, 3, "#14192b85");
    } else {
      const [title, sub, bg, fg] = billboards[(i * 7 + 11) % 48];
      r(0, 0, 512, 256, bg);
      if (i === 0 || i === 1) {
        r(0, 0, 512, 256, i ? "#f0f2e1" : "#da3347");
        const drinks = i
          ? ["#0387e4", "#ffa112", "#5eb333", "#e64a56", "#179aa3", "#f291ad"]
          : ["#72341e", "#ce3332", "#218f76", "#9b6227", "#191c53", "#ee7916"];
        r(16, 11, 480, 210, "#273657");
        for (let row = 0; row < 3; row++) {
          const y = row * 69 + 16;
          r(21, y, 470, 46, i ? "#cee3e9" : "#f8cf9e");
          r(21, y + 37, 470, 10, "#626b78");
          r(21, y + 46, 470, 4, "#e7dfbd");
          r(21, y + 50, 470, 17, "#1b2942");
          for (let j = 0; j < 10; j++) {
            const shade = drinks[(Math.floor(j * 0.75) + row * 2) % 6];
            const x = 44 + 47 * j;
            const bottle = (j + row * 3 + i) % 5 < 2;
            const w = bottle ? 25 : 29;
            const yy = y + (bottle ? 13 : 7);
            r(x - w / 2, yy, w, y + 45 - yy, shade);
            if (bottle) {
              disc(x, yy, w / 2 - 1, shade);
              r(x - 6, y + 1, 12, 6, "#f9ffff");
            } else r(x - w / 2, yy - 2, w, 3, "#fffffa");
            r(x - w / 2 + 3, yy + 2, 3, y + 40 - yy, "#ffffff77");
            r(x + w / 2 - 6, yy, 6, y + 45 - yy, "#19183e50");
            r(x - w / 2, y + 42, w, 3, "#faf5d5");
            disc(x, y + 26, 7, "#ffecad");
            bar(x - 7, y + 30, x + 8, y + 22, 3, shade);
            r(x - 15, y + 53, 30, 10, i || row === 0 ? "#6cc8ff" : "#ff7446");
            r(x - 10, y + 55, 20, 5, "#fbffff");
          }
        }
        r(0, 224, 512, 26, "#242543");
        type("COLD   •   HIBIKI DRINKS   •   HOT", 256, 238, 21, "#f6f8dc");
      } else if (i === 2) {
        r(0, 0, 512, 256, "#e7e9e0");
        for (let y = 0; y <= 256; y += 13) r(0, y, 512, 3, "#9eaaaf");
        disc(160, 128, 114, "#515c65");
        for (let a = 0; a < 12; a++) {
          const t = (a * TAU) / 12;
          bar(160, 128, 160 + 93 * Math.cos(t), 128 + 93 * Math.sin(t), 13, "#818c91");
        }
        for (let rad = 12; rad < 114; rad += 15) {
          ctx.strokeStyle = "#c3c4ba";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(160, 128, rad, 0, TAU);
          ctx.stroke();
        }
        type("A I R", 398, 73, 38, "#22658e");
        r(367, 123, 104, 54, "#c8ccc8");
      } else if (i >= 3 && i <= 8) {
        r(0, 0, 512, 256, i < 6 ? "#16657c" : "#13498a");
        for (let k = 0; k < 2; k++) {
          const yy = 64 + 128 * k;
          type(
            [
              ["Old Town", "Pier"],
              ["Sky Garden", "Market"],
              ["North Lock", "Station"],
              ["Beacon Point", "Beach"],
              ["East Quay", "Wheel"],
              ["City Center", "Plaza"],
            ][i - 3][k],
            278,
            yy,
            52,
            "#ffffef",
            360,
          );
          type(k ? "→" : "↑", 74, yy, 69, "#fffeee");
        }
        r(16, 127, 480, 3, "#fffeee");
      } else if (i === 9) {
        r(0, 0, 512, 256, "#fbe886");
        type("BW  •  86", 256, 123, 104, "#312453");
      } else if (i === 10) {
        r(0, 0, 512, 256, "#ed9641");
        type("TAXI", 256, 128, 123, "#1f2848");
      } else if (i === 11) {
        r(0, 0, 512, 256, "#ffefcf");
        for (let x = 0; x < 512; x += 85) r(x, 0, 35, 256, "#fc5440");
      } else if (i === 13 || i === 14) {
        const market = i === 13;
        const bg = market ? "#124965" : "#1d6965",
          text = market ? "#ffd889" : "#d8f8d2";
        r(0, 0, 512, 256, bg);
        r(12, 12, 488, 232, "#f8f6d8");
        r(18, 18, 476, 220, bg);
        type(market ? "FISHER PIER" : "WIND COAST", 256, 105, 76, "#fef2d2", 437, "italic 900 ");
        type(market ? "MARKET   •   MARINA" : "HIBIKI   •   SAILING", 256, 183, 32, text, 438);
      } else if (i === 22) {
        r(0, 0, 512, 256, "#195d91");
        r(16, 9, 480, 238, "#f8facf");
        r(29, 15, 454, 226, "#116a9b");
        type("P", 256, 94, 157, "#fff7d2", 368);
        type("24   H", 256, 202, 43, "#fff9ca", 338);
      } else if (i === 23) {
        r(0, 0, 512, 256, "#15324a");
        r(14, 17, 484, 222, "#efb545");
        r(20, 23, 472, 210, "#0c3955");
        type("CITY LOOP", 256, 104, 86, "#ffd762", 438, "italic 900 ");
        type("01     •     H I B I K I", 256, 188, 40, "#fdf6cd", 424);
      } else if (i === 12) {
        r(0, 0, 512, 256, "#14313d");
        type("BAY   02", 256, 107, 96, "#ffd66b");
        type("H I B I K I", 256, 194, 49, "#fdf6cd");
      } else {
        disc(365, 111, 93, fg);
        for (let y = 105; y < 212; y += 16) r(272, y, 188, 5, bg);
        for (let k = 0; k < 27; k++) {
          const h = 18 + rng() * 79;
          r(k * 20, 256 - h, 20, h, "#1a214a");
        }
        type(title, 189, 84, 80, "#fff3d7", 307, "italic 900 ");
        type(sub, 189, 149, 26, "#fff9dd", 306);
      }
    }
    ctx.restore();
  }
  const tex = new T.CanvasTexture(result);
  tex.anisotropy = 4;
  return tex;
}
