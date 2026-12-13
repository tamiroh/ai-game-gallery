import type { Stage } from "./stage";
import { hex } from "./postage";

const adverts = [
  [
    "NIGHT SWIM",
    "POOL   /   24 H",
    0x162444,
    0x9ef9fb,
    "M10 72Q20 62 30 72T50 72T70 72T90 72M10 83Q20 73 30 83T50 83T70 83T90 83M30 65V26Q30 11 44 18M55 65V26Q55 11 69 18M30 35H55M30 49H55",
  ],
  [
    "JUNE",
    "B R E A D",
    0xffdca4,
    0xc02728,
    "M21 79V45C3 21 33 5 50 19C70 6 94 27 78 46V79Z M36 44V56M63 44V56M43 63Q50 71 57 63",
  ],
  [
    "PLUTO",
    "O P T I C I A N",
    0x28616b,
    0xf2f5c6,
    "M12 47C28 17 71 17 88 47Q55 81 12 47Z M32 46A18 18 1 0 1 68 46A18 18 1 0 1 32 46M50 41V51M50 70V87M25 64L18 76M75 64L82 76",
  ],
  [
    "GULL",
    "L A U N D R Y",
    0x86f3e5,
    0x112d4e,
    "M12 72Q31 81 50 70T88 70M12 83Q31 92 50 81T88 81M10 34Q34 22 50 51Q66 22 90 34M21 15L22 15",
  ],
  [
    "ROOM 8",
    "O V E R N I G H T",
    0x5f2859,
    0xffc39c,
    "M27 51A23 23 0 1 1 73 51A23 23 0 1 1 27 51M42 43Q42 35 50 35Q58 35 58 43C58 50 40 51 40 58A10 9 0 1 0 60 58C60 51 42 50 42 43M50 8V28M50 74V89",
  ],
  [
    "SODA",
    "M I N E R A L S",
    0xca322b,
    0xfff4bb,
    "M36 12H64V24H59Q59 37 68 41V84H32V41Q41 37 41 24H36ZM32 51H68M32 72H68M45 25H55M50 60V62",
  ],
  [
    "LIGHT LEAK",
    "C A M E R A S",
    0x2f2652,
    0xffb677,
    "M12 34H33L39 23H61L67 34H88V78H12ZM33 55A17 17 0 1 1 67 55A17 17 0 1 1 33 55M42 54Q42 47 50 47M73 43H78",
  ],
  [
    "FOUR WINDS",
    "T R A V E L",
    0xffc653,
    0x772139,
    "M14 49H86M50 13V85M30 30L69 69M30 69L69 30M74 40L86 49 74 58M26 40L14 49 26 58M41 25L50 13 59 25M41 73L50 85 59 73",
  ],
  [
    "TWO A.M.",
    "R E C O R D S",
    0x28203a,
    0xff8697,
    "M15 50A35 35 1 0 1 85 50A35 35 1 0 1 15 50M39 50A11 11 1 0 1 61 50A11 11 1 0 1 39 50M50 24Q70 24 76 46M50 76Q30 76 24 54M50 49V51",
  ],
  [
    "CLOUD CUP",
    "D R I P   /   B A R",
    0x893635,
    0xffdea5,
    "M21 42H70V51C70 91 21 91 21 51ZM70 46H78C94 46 92 65 69 65M14 83H83M36 32C23 24 40 20 32 13M55 32C42 24 59 20 51 13",
  ],
  ["HUM", "V O I C E S", 0x9be3fc, 0x293464, "M16 42V58M29 28V72M43 16V84M57 36V64M71 25V75M84 42V58"],
  [
    "ANEMONE",
    "F L O W E R S",
    0xff9ea7,
    0x511739,
    "M41 31C19 3 89 3 59 31C91 8 102 59 65 48C98 73 46 82 50 56C54 82 2 73 35 48C-2 59 9 8 41 31Z M50 58V89M50 86Q44 75 29 76M50 86Q56 75 71 76",
  ],
  ["AIR MAIL", "N I G H T   P O S T", 0xe73724, 0xffedcc, "M8 27H92V77H8ZM10 28L50 61 90 28M9 75L35 48M91 75L65 48"],
  [
    "MOTEL 00",
    "D A Y   R A T E",
    0x4c2f57,
    0x97eae5,
    "M12 72V24M12 58H88V72M24 43H37V48H24ZM47 58V39Q69 38 87 50V58M12 68H88",
  ],
  [
    "CATCH",
    "F R E S H   /   D R Y",
    0xff8c55,
    0x63293a,
    "M10 50Q33 18 69 44L88 29V71L69 56Q33 82 10 50ZM29 47L29 49M43 37Q52 51 43 63M10 75Q20 68 30 75T50 75T70 75T90 75",
  ],
  [
    "DAY OFF",
    "O D D   J O B S",
    0x63dedc,
    0x13224f,
    "M13 48H87L77 30H23ZM32 48V78H68V48M50 10V22M12 16L22 25M88 16L78 25M43 62Q50 52 57 62V78H43Z",
  ],
] as const;

export function enamel(s: Stage, index: number, square = false) {
  const n = index % adverts.length;
  const [name, detail, paper, tint, line] = adverts[n];
  const tile = s.signs.tile(
    name + square,
    (c, w, h) => {
      c.fillStyle = hex(paper);
      c.fillRect(0, 0, w, h);
      c.fillStyle = c.strokeStyle = hex(tint);
      c.lineJoin = c.lineCap = "round";
      if (square) {
        c.scale(2.56, 2.56);
        c.lineWidth = 2.23;
        c.strokeRect(3, 3, 94, 94);
        c.lineWidth = 5.071;
        c.stroke(new Path2D(line));
      } else {
        c.scale(1, 4);
        c.lineWidth = 1.84;
        c.strokeRect(3, 3, 250, 58);
        c.save();
        c.translate(5.5, 6);
        c.scale(0.516, 0.516);
        c.lineWidth = 5.17;
        c.stroke(new Path2D(line));
        c.restore();
        c.fillRect(60, 9, 1.77, 46);
        c.textAlign = "center";
        c.font = "900 26px 'Arial Black', Arial, sans-serif";
        c.fillText(name, 156, 33, 173);
        c.font = "700 12px 'Courier New',monospace";
        c.fillText(detail, 156, 51, 163);
      }
    },
    "billboard",
  );
  return { tile, paper, tint };
}
