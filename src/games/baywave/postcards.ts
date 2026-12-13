export const prints = [
  "Sunset Strip",
  "Mizu Falls",
  "Jade Market",
  "Crown Center",
  "Coral Reef",
  "Mistral Mill",
  "Blue Hour",
  "Skyline Park",
];
const ink = "#172449",
  cream = "#fff2cf",
  gold = "#ffbf40",
  peach = "#ff935e",
  red = "#f44937",
  foam = "#60e1cd",
  teal = "#077b86";
const { PI, sin, cos, abs, floor } = Math;
const tau = 2 * PI;

export function postcard(c: CanvasRenderingContext2D, id: number) {
  c.save();
  c.scale(0.5, 0.5);
  c.beginPath();
  c.rect(0, 0, 1024, 512);
  c.clip();
  let value = 113 + 273 * id;
  const r = () => (value = (Math.imul(1664525, value) + 1013904223) >>> 0) / 4294967296;
  type Paint = string | CanvasGradient;
  function fill(col: Paint, x = 0, y = 0, w = 1024, h = 512) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function gradient(from: string, to: string, y: number) {
    const g = c.createLinearGradient(0, 0, 0, y);
    g.addColorStop(0, from);
    g.addColorStop(1, to);
    return g;
  }
  function disc(col: Paint, x: number, y: number, rx: number, ry = rx, angle = 0) {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, rx, ry, angle, 0, tau);
    c.fill();
  }
  function line(col: string, w: number, ...p: number[]) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.stroke();
  }
  function shape(col: Paint, d: string) {
    c.fillStyle = col;
    c.fill(new Path2D(d));
  }
  function curve(col: string, w: number, d: string) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke(new Path2D(d));
  }
  function ring(col: string, w: number, x: number, y: number, d: number) {
    c.beginPath();
    c.arc(x, y, d, 0, tau);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function local(x: number, y: number, size: number, fn: () => void, rot = 0) {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    c.rotate(rot);
    fn();
    c.restore();
  }
  function birds(x: number, y: number, n: number, col = cream) {
    for (let i = 0; i < n; i++)
      local(
        x + i * 33 + r() * 11,
        y - 26 * sin(i * 0.9) + r() * 14,
        0.37 + r() * 0.57,
        () => {
          curve(col, 4.4, "M-18 -6 Q-7 -8 0 0 Q7 -10 18 -11");
        },
        r() * 0.31 - 0.19,
      );
  }
  function rays(x: number, y: number, rad: number, n: number, col: string) {
    for (let j = 0; j < n; j++)
      local(
        x,
        y,
        rad,
        () => {
          shape(col, "M0 0L-.034 -1H.034Z");
        },
        (j * tau) / n,
      );
  }
  function flecks(top: number, depth: number, color: string, n = 116) {
    for (let j = 0; j < n; j++) fill(color, r() * 1030, top + depth * r(), 10 + r() * 61, 1 + r() * 3);
  }
  function palm(x: number, y: number, size: number, scale: number) {
    local(
      x,
      y,
      size,
      () => {
        shape(ink, "M-39 372Q-43 154 -3 0L6 -4Q-16 145-8 373Z");
        for (let i = 0; i < 8; i++) {
          const a = (i < 4 ? -1 : 1) * (0.49 + (i % 4) * 0.668);
          local(
            0,
            0,
            1 - 0.055 * (i % 4),
            () => {
              shape(
                ink,
                "M0 1Q-31 -80 59 -154L46 -122L48 -103L41 -110L45 -88L35 -99L39 -74L28 -85L31 -64L22 -69L24 -55L17 -61L19 -39Z",
              );
            },
            a,
          );
        }
      },
      scale,
    );
  }
  function skyline(base: number, x0: number, x1: number, color: string, tall: number, lights = false) {
    let x = x0;
    while (x < x1) {
      const w = 17 + floor(r() * 38),
        h = 13 + floor(r() * tall);
      fill(color, x, base - h, w, h + 1);
      if (r() < 0.45) fill(color, x + w * 0.241, base - h - 12, w * 0.59, 16);
      if (r() < 0.32) fill(color, x + w * 0.7, base - h - 29, 3, 30);
      if (lights)
        for (let j = 7; j < h - 3; j += 10)
          for (let m = 4; m < w - 3; m += 7)
            if (r() > 0.58) fill(r() > 0.41 ? gold : "#fd8a81", x + m, base - h + j, 3, 4);
      x += w + floor(3 * r());
    }
  }
  function stars(n = 108) {
    for (let i = 0; i < n; i++) {
      const x = r() * 1024,
        y = r() * 341;
      disc(cream, x, y, r() * 1.67 + 0.35);
      if (i % 13 === 0)
        local(x, y, 0.72 + r() * 0.37, () => shape(cream, "M-9 0Q0 -1 0 -16 Q1 0 9 0 Q0 1 0 16Q-1 0-9 0"));
    }
  }
  function header(x: number, y: number, w: number, size: number, color: string, shadow: string) {
    c.save();
    c.translate(x, y);
    c.rotate(-0.062);
    c.textBaseline = "alphabetic";
    c.textAlign = "left";
    c.font = "900 21px Arial, sans-serif";
    c.fillStyle = color;
    c.fillText("H  I  B  I  K  I      /      0 " + (id + 1), 5, -size * 0.814, w);
    c.font = "italic 900 " + size + "px Georgia, serif";
    c.fillStyle = shadow;
    c.fillText(prints[id], -3, 5, w);
    c.fillStyle = color;
    c.fillText(prints[id], 0, 0, w);
    line(color, 3, 5, 18, Math.min(w, c.measureText(prints[id]).width), 18);
    c.restore();
  }
  c.lineJoin = "round";
  c.lineCap = "round";
  if (id === 0) {
    fill(gradient("#ff6b84", "#ffd472", 315));
    disc(cream, 708, 203, 139);
    flecks(160, 94, "#ffb66e", 19);
    skyline(307, 0, 1024, "#cf5464", 81);
    skyline(324, 0, 1024, "#8b3d65", 64);
    fill("#773b65", 673, 92, 8, 219);
    shape("#773b65", "M663 303L673 200V107L643 88L647 77H707L710 88L682 107V200L692 303Z");
    line("#773b65", 4, 677, 32, 677, 88);
    fill(cream, 651, 84, 51, 3);
    const cx = 850,
      cy = 217;
    line(ink, 8, cx - 39, 330, cx, cy, cx + 39, 330);
    ring(ink, 3, cx, cy, 106);
    ring(red, 3, cx, cy, 95);
    for (let i = 0; i < 24; i++) {
      const a = (i * PI) / 12,
        x = cx + 106 * sin(a),
        y = cy + 106 * cos(a);
      line(ink, 1.93, cx, cy, x, y);
      disc(ink, x, y, 6, 7);
      disc(gold, x, y - 1, 4, 3);
    }
    fill("#177f92", 0, 319, 1024, 193);
    flecks(321, 99, "#87d6bd");
    for (let i = 0; i < 22; i++) fill(cream, 602 + 104 * r(), 322 + 87 * r(), 31 + r() * 65, 3);
    palm(131, 106, 0.737, 0.118);
    palm(49, 168, 0.799, 0.016);
    palm(997, 71, 1.34, -0.074);
    fill(ink, 0, 409, 1024, 103);
    line(cream, 6, 0, 409, 1024, 409);
    for (let i = 0; i < 11; i++) fill(gold, 80 * i, 464, 43, 4);
    local(456, 410, 1.53, () => {
      disc("#121832", 0, 16, 154, 8);
      for (const x of [-87, 83]) {
        disc(ink, x, -11, 28);
        disc(cream, x, -11, 17);
        disc(teal, x, -11, 11);
        disc(ink, x, -11, 6);
      }
      curve(foam, 9, "M-41 -7H28Q77 -16 48 -91L30 -99");
      shape(
        foam,
        "M-130 -24Q-134 -68 -100 -77H-38Q-18 -72 -15 -49Q-8 -21 20 -17H40L62 -96H77L85 -44Q108 -46 118 -18Q87 -33 65 -22L30 -4H-58Q-88 -51-130 -24Z",
      );
      shape(teal, "M-123 -31Q-122 -62 -93 -65H-57L-39 -26Z");
      shape(cream, "M-112 -71Q-125 -87 -102 -89H-31Q-17 -89 -21 -74Z");
      disc(cream, 72, -92, 13, 10);
      disc(red, -131, -42, 7);
      line(ink, 3, 48, -95, 42, -117);
      disc(ink, 41, -119, 8, 5);
      for (let j = 0; j < 4; j++) line(ink, 2.4, -81 + j * 7, -53, -84 + j * 7, -39);
    });
    birds(418, 207, 4, ink);
    header(214, 164, 395, 84, ink, "#ffd07d");
  }

  if (id === 1) {
    fill(gradient("#fcc99c", "#ffefa5", 218));
    disc("#f96449", 323, 122, 68);
    shape("#86b5ae", "M-1 241L87 130L101 138L165 72L353 187L428 123L490 143L575 87L681 151L1044 107V395H0Z");
    shape(teal, "M0 163Q104 125 281 255L368 205L408 216L581 137L805 231L1050 152V347H0Z");
    shape(ink, "M-11 376L163 278L338 262L469 171L640 117L721 151L1026 187V520H-9Z");
    function cedar(x: number, y: number, h: number, col: string) {
      local(x, y, h / 100, () => {
        shape(col, "M0 -100L-16 -56L-9 -60L-24 -28L-13 -30L-31 -6H-3V5H3V-6H31L13 -30L24 -28L9 -60L16 -56Z");
      });
    }
    for (let i = 0; i < 62; i++) {
      const x = r() * 1043;
      cedar(x, Math.max(149, 389 - x * 0.418) + r() * 24, 39 + r() * 103, "#163e50");
    }
    shape("#239d95", "M472 174H906L949 398L891 426H418L383 379Z");
    for (let j = 0; j < 2; j++) {
      const x = 511 + 227 * j;
      shape(cream, `M${x} 168H${x + 171}Q${x + 163} 267 ${x + 216} 397H${x - 60}Q${x - 5} 280 ${x} 168`);
      for (let i = 0; i < 18; i++) {
        const xx = x + 4 + r() * 163;
        curve(
          i % 3 === 0 ? "#71d9ca" : "#b9e9d1",
          3 + r() * 6,
          `M${xx} 175Q${xx} 247 ${xx + (xx - x - 63) * 0.447} ${225 + r() * 186}`,
        );
      }
    }
    shape(teal, "M0 386H1024V536H0Z");
    flecks(397, 112, foam, 92);
    for (let j = 0; j < 33; j++) disc(j % 3 ? cream : "#aeebd5", 411 + r() * 560, 386, 9 + r() * 32);
    shape("#1c3947", "M0 214Q82 280 222 282L366 386L303 423L181 437L105 520H0Z");
    shape("#163044", "M1024 126L948 183L908 284L850 395L938 512H1024Z");
    for (let i = 0; i < 16; i++) cedar(898 + r() * 152, 111 + r() * 241, 99 + r() * 128, "#083e45");
    curve(ink, 32, "M88 408Q399 117 883 358");
    curve(red, 24, "M88 405Q399 114 883 355");
    curve(red, 9, "M87 373Q399 83 883 323");
    for (let i = 1; i < 21; i++) {
      const t = i / 21,
        a = 1 - t;
      const x = 88 * a * a + 798 * t * a + 883 * t * t,
        y = 405 * a * a + 228 * t * a + 355 * t * t;
      line(red, 9, x, y, x, y - 39);
      disc(gold, x, y - 39, 5);
    }
    for (let i = 0; i < 77; i++) {
      const x = r() * 283,
        y = 293 + r() * 221;
      disc(i % 3 ? red : "#b22c2a", x, y, 23 + r() * 61);
    }
    for (let j = 0; j < 23; j++) disc(j % 3 ? gold : "#ff6b3b", r() * 180, 284 + r() * 201, 21 + r() * 37);
    birds(174, 178, 4, ink);
    shape("#143d49", "M473 151L536 0H1024V122L896 141L816 108L766 154L671 108L601 149L586 112Z");
    header(544, 123, 408, 89, cream, teal);
  }
  if (id === 2) {
    fill(gradient("#241848", "#bc3863", 396));
    stars(46);
    disc("#ffdb93", 484, 215, 55);
    skyline(337, 153, 807, "#652354", 106, true);
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side === 1 ? 1024 : 0, 0);
      c.scale(-side, 1);
      for (let j = 0; j < 3; j++) {
        const x = 146 * j,
          y = 31 + j * 95;
        fill(j === 1 ? "#5c2746" : ink, x, y, 133, 419);
        for (let row = 0; row < 3; row++)
          for (let b = 0; b < 6; b++) {
            fill(j === 2 ? "#f37040" : b % 2 === 0 ? gold : "#f06c40", x + 8 + b * 19, y + 34 + 100 * row, 13, 66);
            fill("#9b3955", x + 6 + b * 19, y + 83 + 100 * row, 16, 3);
          }
        for (let i = 0; i < 4; i++) {
          local(x + 58, y + i * 96, 1, () => {
            shape("#1c1a35", "M-132 0Q-41 31 0 -8Q39 25 112 1Q83 22 43 23H-102Z");
            curve(red, 6, "M-132 0Q-41 31 0 -8Q39 25 112 1");
            line(gold, 4, -77, 25, 65, 25);
          });
        }
      }
      c.restore();
    }
    shape("#24213a", "M0 441L452 361L579 361L1024 424V514H0Z");
    for (let j = 0; j < 114; j++) {
      const x = r() * 919;
      fill(
        j % 4 === 0 ? "#fb4c33" : j % 3 === 0 ? "#a73545" : "#6f2c51",
        x,
        412 + r() * 97,
        21 + r() * 52,
        2 + r() * 3,
      );
    }
    curve(ink, 5, "M0 14Q390 320 1024 87");
    const lamp = (x: number, y: number, scale: number, hue: string) =>
      local(
        x,
        y,
        scale,
        () => {
          fill(gold, -6, 70, 12, 41);
          fill(ink, -13, 62, 26, 16);
          disc(hue, 0, 0, 52, 67);
          disc(cream, -13, -5, 25, 51);
          disc(peach, -3, 0, 26, 55);
          for (let i = -4; i <= 4; i++) {
            const y = i * 13,
              d = 52 * Math.sqrt(1 - (y * y) / 4450);
            line("#aa2e2c", 2, -d, y, d, y);
          }
          fill(ink, -24, -74, 48, 13);
          fill(ink, -24, 60, 48, 13);
          fill(gold, -15, 67, 31, 4);
        },
        0.034 * sin(x),
      );
    for (let j = 0; j < 15; j++) {
      const t = j / 14;
      lamp(780 * t * (1 - t) + 1024 * t * t, 48 + 558 * t * (1 - t) + 72 * t * t, 0.254 + 0.102 * sin(t * 3.14), red);
    }
    lamp(66, 131, 1.623, red);
    lamp(213, 124, 0.887, "#e2382e");
    lamp(941, 226, 1.369, red);
    lamp(819, 245, 0.754, "#ff6557");
    for (let i = 0; i < 19; i++) {
      const x = 212 + r() * 716,
        y = 383 + 97 * r();
      local(x, y, 0.341 + r() * 0.783, () => {
        disc("#150f2c", 0, -59, 9, 12);
        disc("#150f2c", 0, -26, 17, 29);
        line("#150f2c", 8, -8, -20, -11, 20);
        line("#150f2c", 8, 8, -20, 11, 20);
      });
    }
    header(339, 134, 382, 93, cream, red);
  }
  if (id === 3) {
    fill(gradient("#271952", "#d8517d", 374));
    stars(118);
    disc(peach, 744, 151, 117);
    for (let j = 0; j < 7; j++) fill("#b24574", 621, 163 + 14 * j, 242, 1 + 1.471 * j);
    skyline(322, 0, 1024, "#6b366f", 91);
    skyline(371, 0, 1024, "#3e3266", 157, true);
    const block = (x: number, y: number, w: number, h: number, color: string) => {
      fill(color, x - w / 2, y, w, h);
      fill(ink, x - w * 0.27, y, 0.163 * w, h);
      line("#57ddda", 3, x - 0.5 * w, y, x + 0.5 * w, y);
      for (let j = 0; j < 6; j++) {
        const v = x + (w * (j - 2.5)) / 6;
        for (let i = 9; i < h; i += 13) fill(r() > 0.341 ? "#ffc182" : "#7e5787", v - 3, y + i, 6, 6);
      }
    };
    for (const side of [-1, 1]) {
      block(657 + side * 106, 188 + side * 41, 88, 219, ink);
      block(657 + side * 55, 121, 45, 282, "#22234a");
    }
    block(657, 112, 119, 256, ink);
    block(657, 88, 86, 266, "#332653");
    block(657, 59, 57, 336, ink);
    line(gold, 4, 657, 61, 657, 18);
    for (let i = -3; i <= 3; i++) line(gold, 2, 657 + 5 * i, 27 + abs(i) * 6, 657 + 5 * i, 98);
    rays(657, 23, 23, 8, cream);
    disc(cream, 657, 22, 5);
    fill(ink, 0, 364, 1024, 148);
    flecks(392, 108, "#237384", 143);
    for (let i = 0; i < 69; i++) {
      const x = 519 + r() * 318;
      fill(i % 3 ? gold : peach, x, 395 + r() * 111, 11 + r() * 35, 3);
    }
    for (let x = 63; x < 1001; x += 159) fill(ink, x, 382, 22, 95);
    fill("#101c40", 0, 363, 1024, 29);
    line(foam, 5, 0, 386, 1024, 386);
    local(124, 351, 0.97, () => {
      for (let j = 0; j < 4; j++) {
        const x = j * 151;
        fill(cream, x, -32, 148, 40);
        fill(red, x, -1, 148, 6);
        for (let i = 0; i < 8; i++) fill(i % 4 === 0 ? gold : ink, x + 4 + i * 18, -25, 14, 18);
      }
      shape(cream, "M594 -32L623 -32 Q650 -30 675 4L590 6Z");
      shape(ink, "M598 -25H628L649 -7H598Z");
    });
    header(63, 145, 424, 99, cream, "#af466b");
  }
  if (id === 4) {
    fill(gradient("#13d7c8", "#0f3470", 454));
    shape("#7affda59", "M247 0H341L626 512H176Z");
    shape("#7affda45", "M355 0H430L789 468H673Z");
    flecks(0, 52, "#9effe778", 96);
    for (let j = 0; j < 68; j++) {
      const x = r() * 1024,
        y = 53 + r() * 375;
      ring("#a1f4df", 1.4, x, y, 1 + r() * 3.411);
    }
    for (let j = 0; j < 37; j++) {
      const x = r() * 590,
        y = 279 + r() * 124 - 82 * sin(x / 72);
      local(
        x,
        y,
        0.313 + 0.928 * r(),
        () => {
          shape(gold, "M-11 0L-26 -10L-23 10Z");
          disc(cream, 0, 0, 16, 7);
          disc(ink, 9, -1, 2);
          fill(peach, -7, -6, 3, 12);
        },
        -0.32,
      );
    }
    function manta(x: number, y: number, scale: number, tilt: number) {
      local(
        x,
        y,
        scale,
        () => {
          curve(ink, 4, "M-41 30Q-131 67 -291 42");
          shape(
            ink,
            "M-144 -191Q-22 -137 36 -50Q61 -30 86 -32Q98 -31 113 -48L110 -20L99 12L121 29Q100 39 77 21Q66 17 42 57Q5 147 -163 209Q-113 124 -118 88Q-112 53 -62 14Q-116 -35 -107 -92Z",
          );
          shape("#245993", "M-123 -169Q-41 -90 3 -37L-68 -38L-89 -73Z");
          shape("#20588e", "M76 -4Q-5 26 -81 80L-125 182Q6 123 76 -4Z");
          curve(foam, 6, "M-143 -188Q-29 -139 37 -52Q71 -20 90 -33");
          disc(cream, 76, -15, 5);
          for (let j = 0; j < 61; j++) disc("#7ab9cc", r() * 113 - 73, r() * 36 - 23, 1 + r() * 2.3);
        },
        tilt,
      );
    }
    manta(734, 226, 0.859, -0.553);
    manta(406, 211, 0.319, 0.211);
    for (let j = 0; j < 12; j++) {
      const x = j * 98;
      const h = 28 + 37 * abs(sin(j * 1.671)) + (j < 2 || j > 9 ? 51 : 0);
      local(x, 512, h / 72, () => {
        const col = j % 4 === 0 ? red : j % 4 === 1 ? peach : j % 4 === 2 ? teal : ink;
        for (let i = -3; i <= 3; i++) curve(col, 9, `M0 6Q${i * 16} -33 ${i * 13} ${-47 - 47 * r()}`);
        for (let i = -3; i <= 3; i++) curve(col, 5, `M${i * 11} -40l${r() * 32 - 16} -31`);
      });
    }
    header(54, 173, 357, 74, cream, "#064872");
  }
  if (id === 5) {
    fill(gradient("#37b7bd", "#ffe8a9", 231));
    disc("#ffe587", 744, 88, 68);
    for (let i = 0; i < 9; i++) disc("#fff1c6", 433 + 37 * i, 122 + r() * 11, 66 + r() * 23, 5 + r() * 21);
    birds(579, 77, 4, ink);
    fill("#287994", 0, 211, 1024, 313);
    flecks(213, 181, "#8ddfd5");
    for (let i = 0; i < 5; i++) {
      const x = 91 + floor(r() * 433),
        y = 263 + r() * 64;
      local(x, y, r() * 0.49 + 0.58, () => {
        shape(ink, "M-32 0H32L19 10H-25Z");
        shape(cream, "M-31 -3H0V-64Z");
        shape(peach, "M4 -3V-51L25 -3Z");
      });
    }
    shape("#80a441", "M0 408Q203 318 393 336L676 231L1024 162V512H0Z");
    for (let i = 0; i < 16; i++) {
      const x = 286 + r() * 751,
        y = 413 - (143 * x) / 1024 + r() * 123;
      local(x, y, 0.33 + 0.62 * r(), () => {
        fill(cream, -60, -99, 140, 107);
        fill("#f2ad65", 56, -104, 49, 112);
        shape(red, "M-80 -93L-32 -131H74L62 -95Z");
        shape("#bb4731", "M49 -95L71 -131L115 -95Z");
        for (let j = 0; j < 3; j++) fill(j === 0 ? ink : teal, -46 + 31 * j, -54, 18, j === 0 ? 62 : 28);
        disc(ink, -37, -54, 9);
        for (let j = 0; j < 4; j++) disc("#176764", 44 + j * 11, 6, 14 + r() * 14);
      });
    }
    local(720, 163, 1.079, () => {
      shape("#ffc16a", "M-68 147L-41 -15H48L69 147Z");
      shape(cream, "M-68 147L-41 -15H20L34 147Z");
      shape(red, "M-54 -9Q-24 -52 3 -64Q26 -55 57 -9Z");
      fill(ink, -19, 104, 26, 44);
      disc(ink, -6, 104, 13);
      fill(teal, -4, 49, 13, 19);
      for (let j = 0; j < 8; j++)
        local(
          0,
          0,
          1,
          () => {
            shape("#fffbe1", "M0 -27L0 -132L31 -127Z");
            line("#ae572e", 3, 0, 0, 0, -142);
          },
          0.197 + (j * PI) / 4,
        );
      disc(ink, 0, 0, 10);
      disc(peach, 0, 0, 5);
    });
    for (let i = 0; i < 47; i++) {
      const x = r() * 1024,
        y = 432 + r() * 193 - 133 * (x / 1024 - 0.5) ** 2;
      disc("#226134", x, y, 64);
    }
    for (let i = 0; i < 32; i++) {
      const x = r() * 1024,
        y = 465 + r() * 73;
      disc("#65a242", x + 28, y - 33, 36, 12, -0.7);
      disc(i % 3 === 0 ? peach : gold, x, y, 33);
      disc(cream, x - 13, y - 14, 8, 4, -0.621);
    }
    header(62, 133, 386, 87, ink, "#f7d28d");
  }
  if (id === 6) {
    fill("#172658");
    stars(78);
    for (let i = 0; i < 5; i++) {
      const x = i * 166;
      shape(i % 2 ? "#3b4493" : "#20649b", `M${x + 140} 0L${x + 302} 0L${x + 41} 512L${x - 109} 512Z`);
    }
    disc("#d8474e", 738, 170, 181);
    disc("#ff7251", 738, 170, 148);
    disc(gold, 738, 170, 106);
    local(
      602,
      330,
      0.997,
      () => {
        curve(ink, 116, "M134 -304Q195 -287 176 -199L89 14Q34 141 -46 50Q-76 21 -57 -17L-25 -134");
        curve(gold, 93, "M134 -304Q195 -287 176 -199L89 14Q34 141 -46 50Q-76 21 -57 -17L-25 -134");
        curve(cream, 11, "M166 -286Q201 -267 180 -203L95 18Q64 91 -28 57");
        for (let i = 0; i < 6; i++)
          local(
            105 + i * 14,
            -72 - i * 36,
            1,
            () => {
              line(ink, 6, -61, 0, 9, 0);
              disc(ink, -41, 0, 19);
              disc(cream, -43, -2, 12);
            },
            0.396,
          );
        shape(ink, "M-117 -233Q2 -140 105 -204Q11 -148 -17 -36L-101 -67Z");
        shape(peach, "M-103 -227Q7 -165 91 -201Q13 -130 -23 -56L-92 -82Z");
        disc(cream, -9, -214, 124, 33, 0.171);
        disc(ink, -9, -214, 110, 24, 0.171);
        curve(ink, 17, "M143 -298Q125 -313 78 -296L38 -278");
        curve(gold, 10, "M143 -298Q125 -313 78 -296L38 -278");
      },
      0.342,
    );
    for (let i = 0; i < 22; i++)
      local(
        47 + 51 * i,
        339 + 0.278 * abs(i * 51 - 164),
        0.87,
        () => {
          fill(cream, -25, 0, 54, 211);
          fill(ink, -29, 0, 4, 210);
          if (![2, 6].includes(i % 7)) fill(ink, 19, 0, 22, 119);
        },
        0.37,
      );
    for (let j = 0; j < 8; j++)
      local(
        225 + j * 94,
        287 - 27 * sin(j * 0.89) - j * 8,
        0.493 + 0.411 * r(),
        () => {
          disc(j % 2 ? "#fc7363" : foam, 0, 0, 15, 9, -0.533);
          line(j % 2 ? "#fc7363" : foam, 4, 13, -5, 13, -57, 28, -43);
        },
        0.246,
      );
    header(61, 165, 384, 92, cream, "#c03854");
  }
  if (id === 7) {
    fill(gradient("#217897", "#ffe78c", 246));
    disc(cream, 333, 176, 92);
    birds(154, 187, 4, ink);
    shape("#81769d", "M0 265L159 207L266 230L321 214L434 151L586 221L747 174L902 221L1024 155V354H0Z");
    skyline(332, 0, 1024, "#496688", 83);
    skyline(374, 0, 1024, "#214363", 67, true);
    fill(teal, 0, 370, 1024, 149);
    flecks(371, 148, "#ffda88");
    shape(ink, "M0 366Q160 395 224 436L384 513H0Z");
    shape("#285073", "M471 447L767 411Q880 342 1024 392V514H615Z");
    for (let i = 0; i < 12; i++) disc("#176455", 42 + r() * 161, r() * 47 + 475, 45, 56);
    function balloon(x: number, y: number, f: number, accent: string, trim: string) {
      local(x, y, f, () => {
        line(ink, 4, -41, 131, -18, 184, 19, 184, 43, 129);
        fill(ink, -22, 171, 44, 30);
        fill(peach, -17, 175, 32, 21);
        shape(accent, "M-18 151C-70 95-131 59-131 -14C-131 -175 127 -175 127 -14C127 54 72 101 18 151Z");
        shape(trim, "M-18 151C-7 98-95 68-95 -17C-95 -163 92 -165 92 -17C92 51 42 81 19 151Z");
        shape(accent, "M-9 151C-8 104-43 55-43 -14C-43 -180 44 -181 44 -14C44 62 11 111 9 151Z");
        curve(ink, 17, "M-121 28Q0 95 120 28");
        curve(gold, 9, "M-119 28Q0 95 119 28");
        curve(ink, 10, "M-46 123Q0 112 46 123");
        fill(ink, -24, 147, 48, 13);
      });
    }
    balloon(423, 233, 0.462, "#2186aa", cream);
    balloon(933, 148, 0.613, red, gold);
    balloon(682, 173, 1.139, red, cream);
    balloon(169, 301, 0.204, red, cream);
    balloon(819, 355, 0.262, foam, cream);
    header(54, 132, 405, 79, ink, "#7fd2cb");
  }
  c.globalAlpha = 0.115;
  for (let j = 0; j < (c.canvas.width > 2214 ? 1853 : 12741); j++)
    fill(j % 3 === 0 ? cream : ink, r() * 1024, r() * 512, r() * 2.89, 0.41 + r() * 1.79);
  c.globalAlpha = 1;
  c.strokeStyle = cream;
  c.lineWidth = 14;
  c.strokeRect(7, 7, 1010, 498);
  c.restore();
}

export function printCanvas(id: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const c = canvas.getContext("2d")!;
  c.scale(4, 4);
  postcard(c, id);
  return canvas;
}
