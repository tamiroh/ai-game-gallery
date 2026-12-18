import { Fx, type Kit } from "./kit";

const glyphs: Record<string, string> = {
  "1": "022029 0949",
  "2": "0210304144040949",
  "3": "01103041433414344548391908",
  "6": "4130100108193948453404",
  "5": "400004344548391908",
  ".": "2829",
  A: "092049 1535",
  B: "09003041433404 3445483909",
  C: "4130100108193948",
  D: "09002041482909",
  E: "40000949 0434",
  F: "400009 0434",
  G: "41301001081939484424",
  H: "0009 0444 4049",
  I: "002040 2029 0949",
  J: "00404839190807",
  K: "0009 0640 1449",
  L: "000949",
  M: "0900244049",
  N: "09004940",
  O: "100108193948413010",
  P: "09003041433404",
  Q: "100108193948413010 2649",
  R: "09003041433404 2449",
  S: "413010010314344548391908",
  T: "0040 2029",
  U: "000819394840",
  V: "002940",
  W: "0009244940",
  X: "0049 4009",
  Y: "002440 2429",
  Z: "00400949",
};

export function raisedLetters(
  k: Kit,
  name: string,
  x: number,
  y: number,
  z: number,
  height: number,
  ink: number,
  spacing = 0.938,
  fx = Fx.chrome,
) {
  const radius = height * 0.069;
  for (let i = 0; i < name.length; i++) {
    const shape = glyphs[name[i]];
    if (!shape) continue;
    const cx = x + (i - (name.length - 1) * 0.5) * spacing * height;
    for (const part of shape.split(" ")) {
      let p = 0,
        q = 0;
      for (let j = 0; j < part.length; j += 2) {
        const a = cx + (Number(part[j]) - 2) * height * 0.149,
          b = y + (0.5 - Number(part[j + 1]) / 9) * height;
        if (j) k.rod([p, q, z], [a, b, z], radius, ink, fx, 7, radius, false);
        k.rod([a, b, z - 0.032 * height], [a, b, z + radius * 0.95], radius, ink, fx, 8);
        p = a;
        q = b;
      }
    }
  }
}
