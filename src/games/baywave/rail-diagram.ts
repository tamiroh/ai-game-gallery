import * as T from "three";
import { type Grounds } from "./grounds";
import { type Service, platforms, transitLines } from "./transit";
import { Fx } from "./kit";
import { TAU } from "./map";

const navy = "#0a233f",
  scarlet = "#ce3742",
  sea = "#1074a2",
  lemon = "#ffbd21";
const paper = "#fff5de",
  aqua = "#63edee";
const w = 1600,
  h = 900;
const stops = [0, 1].map((line) => platforms.filter((p) => p.line === line));
type Cell = [number, number];
const R: Cell[] = [
  [1094, 223],
  [1094, 311],
  [1094, 419],
  [1094, 584],
  [1094, 689],
  [804, 689],
  [804, 596],
  [804, 512],
  [804, 312],
  [804, 223],
];
const X: Cell[] = [
  [133, 419],
  [356, 419],
  [585, 419],
  [1094, 419],
  [1447, 419],
];
const legs = (line: number) => {
  const points = line === 0 ? R : X,
    stations = stops[line];
  const path: { u: number; x: number; y: number }[] = [];
  const append = (i: number, x: number, y: number, v = 0) => {
    const a = stations[i].d;
    const b = stations[i + 1]?.d ?? stations[0].d + transitLines[line].length;
    path.push({ u: a + (b - a) * v, x, y });
  };
  for (const [i, [x, y]] of points.entries()) {
    append(i, x, y);
    if (line === 0 && (i === 4 || i === 9)) {
      const d = i === 4 ? 1 : -1;
      for (let j = 1; j <= 20; j++) {
        const a = (j * Math.PI) / 21;
        append(i, 949 + d * 145 * Math.cos(a), y + d * 62 * Math.sin(a), j / 21);
      }
    }
  }
  if (line === 0) path.push({ u: stations[0].d + transitLines[0].length, x: R[0][0], y: R[0][1] });
  return path;
};
const paths = [legs(0), legs(1)];
export function locateTrain({ line, distance }: Service): Cell {
  const path = paths[line];
  const t = distance + (line === 0 && distance < path[0].u ? transitLines[0].length : 0);
  let a = path[0];
  for (const b of path) {
    if (b === a) continue;
    if (t <= b.u) {
      const v = Math.max(0, (t - a.u) / (b.u - a.u));
      return [a.x + (b.x - a.x) * v, a.y + (b.y - a.y) * v];
    }
    a = b;
  }
  return [a.x, a.y];
}

function printMap() {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  const text = (
    name: string,
    x: number,
    y: number,
    size: number,
    color: string = navy,
    align: CanvasTextAlign = "left",
    max = 1450,
  ) => {
    c.textAlign = align;
    c.font = "800 " + size + "px Arial, sans-serif";
    c.fillStyle = color;
    c.fillText(name, x, y + size * 0.342, max);
  };
  const rect = (x: number, y: number, width: number, height: number, r: number, col: string) => {
    c.beginPath();
    c.roundRect(x, y, width, height, r);
    c.fillStyle = col;
    c.fill();
  };
  const disc = (x: number, y: number, r: number, col: string) => {
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fillStyle = col;
    c.fill();
  };
  const badge = (x: number, y: number, name: string, col: string) => {
    rect(x - 38, y - 21, 76, 42, 10, col);
    text(name, x, y, 27, paper, "center");
  };
  rect(0, 0, w, h, 0, paper);
  rect(0, 0, w, 116, 0, navy);
  rect(0, 790, w, 110, 0, navy);
  rect(0, 116, w, 6, 0, lemon);
  rect(0, 785, w, 6, 0, lemon);
  text("HIBIKI", 43, 57, 49, lemon);
  text("Transit map", 254, 57, 49, paper);
  text("East Terminal", w - 176, 57, 42, paper, "right");
  rect(w - 146, 24, 109, 67, 18, sea);
  text("X05", w - 92, 57, 38, paper, "center");
  for (let i = 0; i < 4; i++) rect(205 + i * 6, 34, 3, 49, 0, i % 2 ? scarlet : aqua);
  rect(899, 123, 86, 661, 0, "#b2dedd");
  for (let y = 140; y < 769; y += 37) {
    c.beginPath();
    c.moveTo(911, y);
    c.bezierCurveTo(922, y - 14, 944, y + 14, 958, y);
    c.lineWidth = 4;
    c.strokeStyle = "#75bfce";
    c.stroke();
  }
  c.lineCap = "round";
  c.lineJoin = "round";
  for (const [i, path] of paths.entries()) {
    c.beginPath();
    for (const p of path) c.lineTo(p.x, p.y);
    c.lineWidth = 39;
    c.strokeStyle = paper;
    c.stroke();
    c.strokeStyle = i ? sea : scarlet;
    c.lineWidth = 24;
    c.stroke();
  }
  for (const [x, y, d] of [
    [804, 367, -1],
    [804, 551, -1],
    [1094, 365, 1],
    [1094, 638, 1],
  ]) {
    c.beginPath();
    c.moveTo(x - 5, y - d * 7);
    c.lineTo(x, y + d * 5);
    c.lineTo(x + 5, y - d * 7);
    c.lineWidth = 5;
    c.strokeStyle = paper;
    c.stroke();
  }
  for (const [j, [x, y]] of R.entries()) {
    if (j === 2) continue;
    const d = j <= 4 ? 1 : -1;
    disc(x, y, 21, scarlet);
    disc(x, y, 12, paper);
    badge(x + d * 72, y, stops[0][j].code, scarlet);
    text(stops[0][j].title, x + d * 124, y, 34, navy, d === 1 ? "left" : "right", 307);
  }
  for (const [j, [x, y]] of X.entries()) {
    disc(x, y, j === 3 ? 32 : 24, j === 4 ? lemon : j === 3 ? navy : sea);
    disc(x, y, j === 3 ? 19 : 14, paper);
    if (j === 3) {
      badge(x + 76, y + 63, stops[1][j].code, sea);
      badge(x + 158, y + 63, stops[0][2].code, scarlet);
      text(stops[1][j].title, x + 39, y + 111, 33, navy, "left", 292);
      continue;
    }
    if (j !== 4) badge(x, y + 49, stops[1][j].code, sea);
    text(stops[1][j].title, x, y - 67, 32, navy, "center", 211);
    if (j === 4) {
      rect(x - 108, y + 35, 216, 58, 16, lemon);
      text("YOU ARE HERE", x, y + 64, 24, navy, "center");
    }
  }
  rect(45, 501, 367, 215, 27, "#f0dfbc");
  for (let i = 0; i < 2; i++) {
    const y = 563 + 79 * i;
    rect(69, y - 10, 62, 20, 9, i === 0 ? scarlet : sea);
    text(transitLines[i].name, 154, y, 37);
  }
  disc(74, 845, 26, lemon);
  disc(74, 845, 14, navy);
  disc(74, 845, 7, paper);
  text("Live train", 122, 845, 36, paper);
  text("Change lines at Canal Street", 728, 845, 38, aqua, "center");
  text("R03   /   X04", w - 64, 845, 40, paper, "right");
  return new T.CanvasTexture(canvas);
}

export function railDiagram(g: Grounds) {
  const map = printMap(),
    trains = new T.Vector4();
  map.anisotropy = 4;
  const paint = new T.ShaderMaterial({
    uniforms: { plan: { value: map }, trains: { value: trains } },
    vertexShader: `
    varying vec2 coord;
    void main(){
      coord=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    varying vec2 coord;
    uniform vec4 trains;
    uniform sampler2D plan;
    void main(){
      vec3 chart=texture2D(plan,coord).rgb;
      vec2 p=vec2(coord.x*1600.,(1.-coord.y)*900.);
      float a=distance(p,trains.xy), b=distance(p,trains.zw);
      float d=min(a,b),px=max(1.,length(fwidth(p))*.54);
      vec3 ink=vec3(.039,.137,.247);
      vec3 signal=mix(ink,vec3(1.,.75,.077),1.-smoothstep(22.-px,22.+px,d));
      signal=mix(signal,ink,1.-smoothstep(13.-px,13.+px,d));
      float same=1.-smoothstep(2.,12.,distance(trains.xy,trains.zw));
      vec3 lineColor=mix(vec3(.94,.18,.23),vec3(.079,.671,.99),
        smoothstep(-px,px,mix(a-b,p.x-trains.x,same)));
      signal=mix(signal,lineColor,1.-smoothstep(9.-px,9.+px,d));
      chart=mix(chart,signal,1.-smoothstep(27.-px,27.+px,d));
      gl_FragColor=vec4(chart*.834,1.);
    }`,
  });
  paint.addEventListener("dispose", () => map.dispose());
  const boards: T.Mesh[] = [];
  const width = 6.312,
    height = (width * h) / w;
  const shape = new T.PlaneGeometry(width, height);
  for (const [x, z, face] of [
    [32.256, 11.977, -1],
    [85.744, 11.977, -1],
    [59, -12.643, 1],
    [59, -12.643, -1],
  ]) {
    const center = 2.466;
    const mount = z + 0.239 * face;
    g.draw((k) =>
      k.local(x, center, z, face === 1 ? 0 : Math.PI, () => {
        k.box(0, 0, 0.096, width + 0.34, height + 0.339, 0.234, 0x102e46, Fx.lacquer);
        k.box(0, 0, 0.197, width + 0.127, height + 0.139, 0.063, 0xd9a84c, Fx.chrome);
        k.box(0, height * 0.5 + 0.109, 0.239, width + 0.234, 0.057, 0.079, 0xffdf92, Fx.lamp);
        for (const d of [-1, 1]) {
          k.box(d * 3.443, 0, 0.111, 0.076, height + 0.337, 0.151, 0xffc957, Fx.lamp);
          if (face === 1) {
            k.post(d * 2.137, 0.026 - center, 0, 0.107, center, 0x246a7b, Fx.lacquer, 10);
            k.post(d * 2.137, 0.038 - center, 0, 0.343, 0.219, 0xeaa647, Fx.chrome, 12, 0.174);
          } else if (z > 0) {
            k.box(d * 2.376, 0, -0.446, 0.212, height, 0.917, 0x245270, Fx.panel);
          }
        }
      }),
    );
    if (face === -1) {
      g.solid(x, z, width + 0.517, z > 0 ? 0.718 : 0.471, 4.496);
      g.lamp(x, z, 7.683, 0x74cdff, 0.536);
    }
    const p = new T.Mesh(shape, paint);
    p.position.set(g.x + x, center, g.z + mount);
    p.rotation.y = face === 1 ? 0 : Math.PI;
    g.s.view.scene.add(p);
    boards.push(p);
  }
  return (lines: Service[]) => {
    let active = false;
    for (const p of boards) {
      p.visible = g.s.view.camera.position.distanceToSquared(p.position) < 174 ** 2;
      active ||= p.visible;
    }
    if (active) {
      const [x, y] = locateTrain(lines[0]),
        [u, v] = locateTrain(lines[1]);
      trains.set(x, y, u, v);
    }
  };
}
