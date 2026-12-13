import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { palette } from "./light";
import { dice, smooth, TAU } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";
import { orchid, tropics } from "./visits";

function scales() {
  const canvas = document.createElement("canvas");
  const w = 640;
  canvas.width = w * 2;
  canvas.height = w;
  const c = canvas.getContext("2d")!,
    r = dice(338);
  const ink = "#160f2c";
  const dot = (x: number, y: number, a: number, b: number, fill: string, angle = 0) => {
    c.beginPath();
    c.ellipse(x, y, a, b, angle, 0, TAU);
    c.fillStyle = fill;
    c.fill();
  };
  const path = (d: string, fill: string, line = 0, stroke = ink) => {
    const p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (line) {
      c.lineWidth = line;
      c.strokeStyle = stroke;
      c.stroke(p);
    }
    return p;
  };
  for (let species = 0; species < 2; species++) {
    c.save();
    c.translate(w * species, 0);
    c.scale(1.25, 1.25);
    const gold = species === 1;
    for (const bottom of [true, false]) {
      c.save();
      const shape = path(
        bottom
          ? "M4 208 Q156 110 357 246 Q437 305 424 355 Q404 370 394 398 Q373 410 354 438 Q327 440 300 462 Q268 460 238 480 Q202 475 171 484 Q140 470 116 474 Q66 445 45 391 Q18 320 4 208Z"
          : "M3 214 C103 109 260 17 451 10 Q511 5 504 40 Q496 66 486 93 Q469 106 467 129 Q449 138 443 161 Q419 175 416 203 Q395 211 385 236 Q366 241 350 268 Q327 275 304 302 Q242 327 143 267 L4 233Z",
        ink,
      );
      c.clip(shape);
      const wash = c.createRadialGradient(58, 194, 9, 90, 201, bottom ? 295 : 380);
      [
        gold ? "#7b362b" : "#2e215c",
        gold ? "#f56621" : "#1d73fc",
        gold ? "#ffac18" : "#0be2ff",
        gold ? "#ff7e22" : "#1572f3",
        gold ? "#ffe385" : "#6744e7",
      ].forEach((v, i) => wash.addColorStop(i / 4, v));
      c.save();
      c.clip(
        path(
          bottom
            ? "M9 197 L320 199 L385 295 Q396 328 387 342 Q348 373 346 391 Q307 392 291 420 Q251 418 226 444 Q198 428 169 450 Q147 431 118 438 Q43 396 9 197Z"
            : "M9 209 Q192 56 409 37 Q450 38 434 63 Q407 71 402 93 Q381 96 374 126 Q346 134 342 162 Q310 171 308 203 Q286 200 269 236 Q205 260 9 225Z",
          "",
        ),
      );
      c.fillStyle = wash;
      c.fillRect(0, 0, 512, 512);
      c.lineCap = "round";
      for (let i = 0; i < 1830; i++) {
        const phi = (bottom ? 0.139 : -0.636) + r() * (bottom ? 1.319 : 0.909);
        const x = 9 + 436 * r() * Math.cos(phi);
        const y = 214 + (x - 9) * Math.tan(phi);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 13, y + Math.tan(phi) * 12);
        c.lineWidth = r() * 1.66 + 0.3;
        c.strokeStyle = r() > 0.52 ? "#ffffff28" : "#2c064b30";
        c.stroke();
      }
      c.restore();
      const veins = bottom
        ? [
            "M15 236 Q143 274 193 337 Q172 357 129 354 Q90 319 15 236",
            "M192 337 Q320 327 400 328 M185 349 Q285 370 353 398 M160 351 Q234 411 294 428",
            "M129 354 Q183 428 229 451 M93 328 Q132 415 163 448 M56 299 Q98 380 109 451",
          ]
        : [
            "M25 207 Q144 138 220 131 Q250 147 241 175 Q195 207 13 222",
            "M211 129 Q298 91 412 39 M228 139 Q282 103 413 92 M241 157 Q300 128 381 124",
            "M241 175 Q295 163 365 163 M209 189 Q260 194 323 205 M91 216 Q202 231 288 242",
            "M38 194 Q271 47 394 42",
          ];
      for (const d of veins) {
        path(d, "", gold ? 10 : 6, gold ? "#310e20ac" : "#12144687");
        path(d, "", gold ? 5.2 : 1.643, gold ? ink : "#091837ad");
      }
      const spots = bottom
        ? [
            [112, 450],
            [168, 467],
            [233, 458],
            [296, 439],
            [340, 416],
            [375, 380],
            [403, 347],
          ]
        : [
            [284, 270],
            [326, 238],
            [363, 204],
            [391, 170],
            [425, 135],
            [447, 100],
            [471, 64],
            [475, 35],
          ];
      for (const [x, y] of spots) {
        dot(x, y, bottom ? 12 : 16, bottom ? 10 : 8, gold ? "#ffcb82" : bottom ? "#25205e" : "#b8edff", -0.614);
        if (bottom) {
          dot(x, y, 9, 8, "#ff8640");
          dot(x, y, 6, 6, ink);
        }
        dot(x + 2, y - 2, 3.3, 3, "#fffdf0");
      }
      for (let j = 0; j < 13; j++) {
        const a = j / 12;
        const p = a * 1.139 + 0.508;
        const x = bottom ? 164 + 309 * Math.cos(p) : 310 + 181 * Math.sin(a * 1.93);
        const y = bottom ? 225 + 258 * Math.sin(p) : 285 - 249 * a;
        dot(x, y, 4.68, 3.772, "#fff7e5");
      }
      c.restore();
    }
    c.restore();
  }
  const tex = new T.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function thorax(k: Kit) {
  const indigo = 0x201831,
    charcoal = 0x131125;
  k.oval(0, -0.001, -0.023, 0.0126, 0.013, 0.065, indigo, Fx.paint, 12, 9, -0.085);
  k.oval(0, 0.0012, 0.003, 0.02, 0.0182, 0.029, 0x282841, Fx.paint, 16, 10);
  k.oval(0, 0.0024, 0.019, 0.0152, 0.0143, 0.015, charcoal, Fx.paint, 14, 9);
  for (let i = 0; i < 6; i++) {
    k.oval(
      0,
      -0.0009 - 0.00052 * i,
      -0.012 - i * 0.0056,
      0.0123 - 0.00029 * i,
      0.01263 - 0.00031 * i,
      0.00264,
      0x434257,
      Fx.paint,
      10,
      5,
    );
  }
  for (const s of [-1, 1]) {
    k.oval(s * 0.005, 0.003, 0.021, 0.0082, 0.0092, 0.0083, 0x5b3738, Fx.chrome, 12, 8);
    k.oval(s * 0.0064, 0.0047, 0.02449, 0.00149, 0.00163, 0.00161, 0xffefbd, Fx.paint, 7, 4);
    let tip: V = [s * 0.002, 0.005, 0.021];
    for (let i = 1; i <= 14; i++) {
      const t = i / 14;
      const next: V = [
        s * (0.002 + 0.025 * t ** 1.27),
        0.005 + 0.023 * t + 0.0089 * Math.sin(t * Math.PI),
        0.021 + 0.046 * t,
      ];
      k.rod(tip, next, i > 12 ? 0.00087 : 0.000467, charcoal, Fx.paint, 6);
      tip = next;
    }
    k.oval(...tip, 0.0024, 0.0022, 0.00417, 0xfbcc82, Fx.paint, 8, 5, -0.17, s * 0.546);
    for (let i = 0; i < 3; i++) {
      const a: V = [s * 0.004, -0.003, 0.011 - 0.007 * i],
        b: V = [s * (0.011 + 0.002 * i), -0.008, a[2] + 0.008 - 0.007 * i];
      const c: V = [s * (0.017 + 0.003 * i), -0.026, a[2] + 0.012 - 0.012 * i];
      k.rod(a, b, 0.00123, indigo, Fx.paint, 6, 0.00087);
      k.rod(b, c, 0.00073, indigo, Fx.paint, 6, 0.00052);
      k.rod(c, [c[0] * 1.07, c[1] - 0.0025, c[2] + 0.002], 0.00047, indigo, Fx.paint, 6);
    }
    for (let j = 0; j < 5; j++)
      k.oval(
        s * 0.0089,
        0.0024,
        0.012 - j * 0.00446,
        0.00344,
        0.00351,
        0.00259,
        j % 2 === 0 ? 0xeeeac4 : 0x72c5ff,
        Fx.paint,
        7,
        5,
      );
  }
  let tip: V = [0, -0.001, 0.024];
  for (let j = 1; j <= 9; j++) {
    const a = j / 9;
    const next: V = [
      0.002 * Math.sin(a * Math.PI),
      -0.001 - 0.032 * a,
      0.024 + 0.007 * Math.sin(a * Math.PI) - 0.009 * a,
    ];
    k.rod(tip, next, 0.00055, charcoal, Fx.paint, 5);
    tip = next;
  }
}

function airfoil(s: Scenery, count: number) {
  const map = scales();
  const geometry = new T.PlaneGeometry(1, 1, 19, 13);
  const p = geometry.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5,
      v = p.getY(i) - 0.5;
    p.setXYZ(
      i,
      0.004 + 0.136 * u,
      0.009 * Math.sin(Math.PI * u) + u * (0.013 * v + 0.007 * Math.cos(6 * v)),
      0.069 + 0.155 * v,
    );
  }
  const material = new T.ShaderMaterial({
    uniforms: { ...s.view.light, scales: { value: map } },
    side: T.DoubleSide,
    vertexShader: `
      varying vec3 tex,world;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        world=p.xyz;
        tex=vec3(uv,instanceColor.r);
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:
      palette +
      `
      uniform sampler2D scales;
      varying vec3 tex,world;
      void main(){
        vec4 art=texture2D(scales,vec2((tex.x+tex.z)*.5,tex.y));
        if(art.a<.46)discard;
        vec3 eye=world-cameraPosition;
        vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
        float level=abs(dot(normal,normalize(eye)));
        float pearl=smoothstep(.27,.853,level);
        float light=abs(dot(normal,normalize(vec3(-.4,.716,.32))));
        vec3 c=art.rgb*(.728+light*.24+pearl*.132-dark*.161);
        float blue=sat(art.b-art.r)*(1.-tex.z);
        c+=vec3(.148,-.261,.088)*blue*(1.-pearl);
        c+=vec3(-.09,.127,.076)*blue*pearl;
        c+=vec3(.091,.123,.171)*pow(1.-level,3.)*light;
        float fleck=texture2D(noiseImage,tex.xy*2.521).r;
        c+=(fleck-.5)*.094*(1.-smoothstep(.67,3.,length(eye)));
        gl_FragColor=vec4(c*.72,1.);
      }`,
  });
  material.addEventListener("dispose", () => map.dispose());
  const wings = new T.InstancedMesh(geometry, material, count * 2);
  for (let i = 0; i < count; i++) {
    const color = new T.Color(i % 5 > 1 ? 0xff0000 : 0);
    wings.setColorAt(i * 2, color);
    wings.setColorAt(i * 2 + 1, color);
  }
  wings.frustumCulled = false;
  wings.instanceMatrix.setUsage(T.DynamicDrawUsage);
  s.view.scene.add(wings);
  return wings;
}

export function butterflies(s: Scenery) {
  const count = 119,
    wings = airfoil(s, count);
  const body = new Kit();
  thorax(body);
  const hero = s.view.mesh(body);
  const orient = new T.Object3D(),
    tip = new T.Matrix4(),
    pose = new T.Matrix4();
  const r = dice(312);
  const others = Array.from({ length: count - 1 }, (_, i) => {
    const a = r() * TAU;
    const distance = i < 58 ? 0.019 + 0.157 * r() : 0.144 + 0.629 * r();
    return {
      x: tropics.x + Math.sin(a) * distance * tropics.rx,
      z: tropics.z + Math.cos(a) * distance * tropics.rz + (i < 58 ? 18 : 0),
      y: 1.261 + Math.pow(r(), 1.56) * (i < 58 ? 3.711 : 7.57),
      a,
      radius: 1.427 + r() * 4.616,
      speed: 0.477 + r() * 0.966,
      size: 0.52 + r() * 0.483,
      beat: 24 + r() * 32,
    };
  });
  function place(i: number, flap: number) {
    orient.updateMatrix();
    if (!i) {
      hero.position.copy(orient.position);
      hero.rotation.copy(orient.rotation);
    }
    for (const side of [-1, 1]) {
      tip.makeRotationZ(side * flap);
      if (side < 0) {
        tip.elements[0] *= -1;
        tip.elements[1] *= -1;
      }
      pose.multiplyMatrices(orient.matrix, tip);
      wings.setMatrixAt(2 * i + (side + 1) / 2, pose);
    }
  }
  return (sim: Simulation, time: number) => {
    const eye = s.view.camera.position;
    const dist = Math.hypot(eye.x - tropics.x, eye.z - tropics.z);
    hero.visible = dist < 82 && eye.y < 27;
    wings.visible = dist < 144 && eye.y < 80;
    if (!wings.visible) return;
    const t = sim.trip === "butterfly" ? sim.tripTime : time;
    const cycle = t % 14.2;
    const lift = 1 - smooth(0, 1.757, cycle) + smooth(12.602, 14.2, cycle);
    const phase = cycle > 7 ? cycle - 14.2 : cycle;
    const turn = 0.683 + 0.071 * Math.sin(t * 0.938) + lift * phase * 0.773;
    orient.position.set(
      orchid.x - 0.027 + lift * (0.096 * Math.cos(phase * 2.1) + 0.013 * Math.sin(phase * 7)),
      orchid.y + 0.061 + 0.0013 * Math.sin(t * 3.693) + lift * (0.079 + 0.023 * Math.cos(phase * 6.637)),
      orchid.z + 0.001 - 0.123 * lift,
    );
    orient.rotation.set(-0.039 - 0.051 * Math.sin(t * 1.79) + lift * 0.169, turn, -0.123 * lift, "YXZ");
    orient.scale.setScalar(1);
    const rest = 0.604 + 0.329 * Math.cos(t * 1.526) + 0.087 * Math.sin(t * 2.118);
    const beat = 1 - Math.pow(1 - lift, 6);
    place(0, rest + (0.522 + 0.828 * Math.sin(t * 32.524) - rest) * beat);
    others.forEach(({ x, y, z, a, radius, speed, size, beat }, i) => {
      const b = time * speed + a;
      orient.position.set(
        x + radius * Math.cos(b),
        y + 0.394 * Math.sin(b * 3.1) + 0.109 * Math.sin(b * 8.79),
        z + 0.692 * radius * Math.sin(1.219 * b),
      );
      orient.scale.setScalar(size);
      orient.rotation.set(
        -0.233 * Math.cos(b * 3.1),
        Math.atan2(-Math.sin(b), 0.844 * Math.cos(b * 1.219)),
        0.198 * Math.sin(b * 1.793),
        "YXZ",
      );
      place(i + 1, 0.38 + 0.917 * Math.sin(time * beat + a));
    });
    wings.instanceMatrix.needsUpdate = true;
  };
}
