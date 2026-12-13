import { marks, sailColors, startLine, type Regatta } from "./regatta";

const colors = sailColors.map((c) => "#" + c.toString(16).padStart(6, "0"));
const { cos, sin, PI } = Math;
type Spot = { x: number; z: number };
const chartX = (p: Spot) => 84 + (p.x - 3059) * 0.239;
const chartY = (p: Spot) => 64 + (p.z - 1637) * 0.219;

export function chartCourse(canvas: HTMLCanvasElement, r: Regatta) {
  const c = canvas.getContext("2d");
  if (!c) return;
  const mint = "#65fce4",
    sand = "#ffcf50",
    snow = "#fffbf0";
  c.setTransform(canvas.width / 168, 0, 0, canvas.height / 132, 0, 0);
  c.clearRect(0, 0, 168, 132);
  const line = (x: number, y: number, u: number, v: number, w: number, tint: string) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.lineWidth = w;
    c.strokeStyle = tint;
    c.stroke();
  };
  const dot = (x: number, y: number, r: number, col: string) => {
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.fillStyle = col;
    c.fill();
  };
  c.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    line(84 + i * 27, 4, 84 + i * 27, 128, 0.666, "#adddff30");
    line(4, 64 + i * 26, 164, 64 + i * 26, 0.666, "#adddff30");
  }
  const wind = r.player.windFrom;
  c.fillStyle = snow;
  c.font = "bold 11px sans-serif";
  c.textAlign = "center";
  c.fillText("N", 16, 16);
  line(16, 21, 16, 28, 1.4, snow);
  const wx = 144,
    wz = 21;
  dot(wx, wz, 15, "#073050bb");
  for (const i of [-1, 0, 1]) {
    const ax = wx + i * 4 * cos(wind),
      az = wz + i * 4 * sin(wind);
    const u = -sin(wind),
      v = cos(wind);
    const d = i ? 5 : 10;
    line(ax - d * u, az - d * v, ax + d * u, az + d * v, 1.9, mint);
    if (!i) {
      for (const s of [-1, 1])
        line(ax + d * u, az + d * v, ax + 5 * u + s * 3.344 * v, az + 5 * v - s * 3.344 * u, 1.8, mint);
    }
  }
  c.setLineDash([3.2, 3.7]);
  const q = r.player;
  marks.forEach((p, i) => {
    const from = marks[i - 1] ?? startLine;
    line(chartX(from), chartY(from), chartX(p), chartY(p), 2, i < q.count ? mint : "#d8eaf88a");
  });
  c.setLineDash([]);
  if (!q.done) line(chartX(q), chartY(q), chartX(q.mark), chartY(q.mark), 2.42, sand);
  marks.forEach((p, i) => {
    const active = i === q.count;
    const tint = active ? sand : i < q.count ? mint : snow;
    const left = p.red,
      right = p.green;
    if (active) dot(chartX(p), chartY(p), 11 + 0.82 * sin(4 * r.clock), "#ffe36b47");
    line(chartX(left), chartY(left), chartX(right), chartY(right), active ? 3.07 : 1.31, tint);
    for (const b of [left, right]) dot(chartX(b), chartY(b), active ? 2.754 : 1.812, tint);
  });
  for (let i = r.boats.length - 1; i >= 0; i--) {
    const b = r.boats[i];
    c.save();
    c.translate(Math.min(159, Math.max(9, chartX(b))), Math.max(8, Math.min(123, chartY(b))));
    c.rotate(b.yaw);
    if (!i) dot(0, 0, 10.246, "#0c183dce");
    c.beginPath();
    const scale = i ? 0.56 : 0.918;
    c.scale(scale, scale);
    c.moveTo(0, -10);
    c.lineTo(6.43, 7.5);
    c.lineTo(0, 4.51);
    c.lineTo(-6.43, 7.5);
    c.closePath();
    c.lineJoin = "round";
    c.lineWidth = i ? 2.61 : 2.408;
    c.strokeStyle = i ? snow : sand;
    c.stroke();
    c.fillStyle = colors[i];
    c.fill();
    c.restore();
  }
}
