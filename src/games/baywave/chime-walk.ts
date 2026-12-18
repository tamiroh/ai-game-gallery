import * as T from "three";
import { Grounds } from "./grounds";
import { Kit, Fx, tone, type V } from "./kit";
import { palette } from "./light";
import { TAU, dice } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const cinnabar = 0xc83e23,
  spruce = 0x14494a,
  gilt = 0xffb546,
  ink = 0x283149;
const tints = [0xff3660, 0xff9821, 0x12cbb1, 0x0cb3f0, 0xff5649, 0xae6cfc];
const X = 579,
  Z = -262.16;
function chime(c: number, i: number) {
  const k = new Kit();
  k.post(0, -0.063, 0, 0.059, 0.098, ink, Fx.paint, 7, 0.034);
  k.post(0, -0.115, 0, 0.112, 0.087, gilt, Fx.chrome, 9, 0.063);
  k.rod([0, -0.095, 0], [0, -0.747, 0], 0.011, ink, Fx.paint, 5);
  k.oval(0, -0.492, 0, 0.144, 0.213, 0.144, 0xffc248, Fx.lamp, 7, 5);
  k.post(0, -0.737, 0, 0.037, 0.102, c, Fx.lacquer, 6);
  const rim = (j: number): V => [0.226 * sin((j * PI) / 8), -0.521, 0.226 * cos((j * PI) / 8)];
  for (let j = 0; j < 16; j++) k.rod(rim(j), rim(j + 1), 0.012, j % 4 === 0 ? cream : c, Fx.lamp, 4, 0.012, false);
  k.sheet(
    4,
    10,
    (u, v) => {
      const x = (u - 0.5) * 0.225;
      return [x, -0.707 - 0.769 * v, 0.05 * v * v + 0.021 * sin(4.6 * v) + x * v * 0.276];
    },
    (u, v) => (v < 0.06 || v > 0.96 ? gilt : u < 0.2 || u > 0.8 ? tone(c, 1.2) : v > 0.55 && v < 0.75 ? cream : c),
    Fx.washi,
    2,
  );
  for (const d of [-1, 1]) {
    k.oval(0, -0.797, 0.014 + d * 0.003, 0.037, 0.033, 0.011, ink, Fx.paint, 6, 3);
    k.oval(0, -0.997, 0.029 + d * 0.004, 0.121, 0.126, 0.019, i % 2 ? 0xffeea6 : gilt, Fx.lamp, 8, 4, 0, -0.112);
  }
  return k.build();
}
function shell(s: Scenery) {
  return new T.ShaderMaterial({
    uniforms: s.view.light,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `
    varying vec3 spot,nrm,dye;
    varying vec2 tex;
    void main(){
      spot=(instanceMatrix*vec4(position,1.)).xyz;
      nrm=mat3(instanceMatrix)*normal;
      dye=instanceColor;
      tex=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(spot,1.);
    }`,
    fragmentShader:
      palette +
      `
    varying vec3 spot,nrm,dye;
    varying vec2 tex;
    void main(){
      vec3 ray=spot-cameraPosition;
      float d=length(ray);
      ray/=d;
      vec3 n=normalize(nrm);
      vec3 ref=reflect(ray,n);
      float fr=pow(1.-abs(dot(n,ray)),2.);
      float rim=1.-smoothstep(.025,.071,tex.y);
      float spotLight=max(0.,dot(ref,sun));
      float sparkle=(pow(spotLight,37.)+.92*pow(spotLight,379.))*(1.-dark);
      float line=.375+.083*sin(8.*PI*tex.x);
      vec2 q=vec2(fract(6.*tex.x+.5)-.5,(tex.y-line)*2.21);
      float r=length(q);
      float petal=.22+.067*cos(5.*atan(q.x,q.y));
      float flower=1.-smoothstep(petal-.014,petal+.014,r);
      vec3 enamel=mix(dye,vec3(1.,.814,.291),1.-smoothstep(.055,.09,r));
      vec3 sky=skyBase(ref);
      vec3 col=mix(mix(dye*1.062,sky,.436)+fr*.47, enamel, max(flower,rim));
      float stripe=1.-smoothstep(.011,.037,abs(tex.y-line-.176));
      float shine=pow(max(dot(normalize(vec3(-.32,.743,.546)),ref),0.),63.);
      col+=vec3(1.,.934,.864)*(stripe*.51+shine*.682+sparkle);
      float opacity=.224+fr*.561+flower*.679+rim*.436+stripe*.382+sparkle+shine*.71;
      gl_FragColor=vec4(fog(col,ray,d,spot.y)*.91,sat(opacity)*(1.-smoothstep(96.,142.,d)));
    }`,
  });
}
const roof = (z: number) => 5.528 - 0.759 * (z / 3.364) ** 2;
function supports(g: Grounds) {
  for (let j = -4; j <= 4; j++) {
    const x = 8 * j;
    for (const d of [-1, 1]) {
      const z = 3.364 * d;
      g.solid(x, z, 0.651, 0.651, 5.49);
      g.draw((k) => {
        k.post(x, 0.036, z, 0.212, 4.936, cinnabar, Fx.woodgrain, 10, 0.182);
        k.post(x, 0.041, z, 0.339, 0.678, spruce, Fx.panel, 8, 0.278);
        for (const y of [0.724, 1.186, 4.083, 4.553]) k.post(x, y, z, 0.244, 0.111, gilt, Fx.chrome, 9);
        k.rod([x, 3.421, z], [x, 4.504, z - d * 1.035], 0.118, cinnabar, Fx.woodgrain);
        for (const end of [-1, 1]) {
          if (Math.abs(j + end) > 4) continue;
          k.rod([x, 3.524, z], [x + end * 1.417, 4.678, z], 0.096, spruce, Fx.woodgrain, 6);
        }
        k.post(x, 4.814, z, 0.258, 0.297, spruce, Fx.chrome, 9, 0.211);
        k.oval(x, 5.202, z, 0.355, 0.441, 0.355, gilt, Fx.lamp);
        if (j < 4) {
          k.box(x + 4, 4.76, z, 8.028, 0.253, 0.254, cinnabar, Fx.woodgrain);
          k.box(x + 4, 4.949, z, 8.044, 0.094, 0.419, spruce, Fx.woodgrain);
          k.box(x + 4, 4.577, z, 8.045, 0.069, 0.079, gilt, Fx.lamp);
        }
      });
      g.lamp(x, z, 9.561, j % 2 ? 0xff9267 : 0xffc87a, 0.506);
    }
    g.draw((k) => {
      for (let i = -6; i < 6; i++) {
        const a = i * 0.617,
          b = (i + 1) * 0.617;
        for (const y of [0, 0.227])
          k.rod([x, roof(a) + y, a], [x, roof(b) + y, b], y ? 0.126 : 0.089, y ? spruce : cinnabar, Fx.paint, 6);
        k.post(x, roof(a), a, 0.045, 0.219, gilt, Fx.chrome, 5);
      }
      k.box(x, 4.341, 0, 0.172, 0.184, 7.887, cinnabar, Fx.paint);
      if (Math.abs(j) !== 4) return;
      k.local(x, 4.811, 0, (j * PI) / 8, () => {
        k.box(0, 0, 0, 5.458, 1.016, 0.174, spruce, Fx.paint);
        for (const d of [-1, 1]) {
          k.box(0, d * 0.514, 0, 5.727, 0.072, 0.243, gilt, Fx.chrome);
          k.local(0, 0, d * 0.151, d > 0 ? 0 : PI, () =>
            raisedLetters(k, "CHIME WALK", 0, 0, 0, 0.454, cream, 1.05, Fx.lamp),
          );
          k.box(d * 2.443, 0, 0, 0.279, 0.282, 0.237, gilt, Fx.lamp, 0, 0, PI / 4);
        }
      });
    });
  }
}
type Bell = { x: number; y: number; z: number; spin: number; phase: number; scale: number; id: number };
function hangers(g: Grounds) {
  const rand = dice(8719),
    all: Bell[] = [];
  for (let j = -4; j < 4; j++) {
    for (const u of [2, 4, 6]) {
      const a = 8 * j + u;
      g.draw((k) => {
        for (let i = -3; i < 3; i++) {
          const p = 1.1213 * i,
            q = 1.1213 * (i + 1);
          k.rod([a, roof(p), p], [a, roof(q), q], 0.057, spruce, Fx.paint, 5);
        }
        for (let i = -2; i <= 2; i++) {
          const z = i * 1.1213;
          const y = 4.977 + 0.31 * rand() + 0.122 * sin(a * 0.248 + z * 0.73) - 0.496 * Math.abs(i);
          k.post(a, y - 0.017, z, 0.013, roof(z) - y + 0.087, ink, Fx.chrome, 5);
          k.oval(a, roof(z), z, 0.14, 0.15, 0.14, gilt, Fx.lamp, 6, 3);
          const id = (Math.round(rand() * 2.208) + i + u + j + 12) % 6;
          all.push({
            x: X + a,
            y,
            z: Z + z,
            spin: TAU * rand(),
            phase: TAU * rand(),
            scale: 0.812 + 0.291 * rand(),
            id,
          });
        }
      });
    }
  }
  return all;
}
export function chimeWalk(s: Scenery) {
  const g = new Grounds(s, X, Z);
  supports(g);
  const all = hangers(g);
  g.finish(364);
  const center = new T.Vector3(X, 4, Z);
  const group = <M extends T.Material>(geo: T.BufferGeometry, mat: M, n: number) => {
    const mesh = new T.InstancedMesh(geo, mat, n);
    mesh.boundingSphere = new T.Sphere(center, 32.98);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.layers.enable(1);
    s.view.scene.add(mesh);
    return mesh;
  };
  const bells = tints.map((c, i) => {
    const points = all.filter((p) => p.id === i);
    return { points, mesh: group(chime(c, i), s.view.material, points.length) };
  });
  const bowls = group(
    new T.SphereGeometry(0.303, 16, 9, 0, TAU, 0, 2.302).translate(0, -0.32, 0),
    shell(s),
    all.length,
  );
  let idx = 0;
  for (const { points } of bells)
    for (const p of points) bowls.setColorAt(idx++, new T.Color(tints[p.id]).convertLinearToSRGB());
  const m = new T.Object3D();
  m.rotation.order = "ZXY";
  return (time: number, wet: number) => {
    const d = s.view.camera.position.distanceToSquared(center);
    bowls.visible = d < 142 ** 2;
    let n = 0;
    for (const { mesh, points } of bells) {
      mesh.visible = bowls.visible;
      if (!mesh.visible) continue;
      for (let j = 0; j < points.length; j++) {
        const p = points[j],
          t = time - p.x * 0.096 - p.z * 0.21;
        const wind = (0.113 + 0.092 * wet) * (0.617 + 0.364 * sin(t * 1.246) + 0.436 * sin(t * 0.621));
        const drift = sin((time * 2.62) / p.scale + p.phase);
        const sway = wind * (0.684 + 0.529 * sin(t * 3.157)) + 0.117 * drift;
        const tilt = 0.076 * cos(t * 3.862 + p.phase) - 0.571 * wind * cos(t * 2.065);
        m.position.set(p.x, p.y, p.z);
        m.rotation.set(tilt, p.spin + 0.673 * sin(t * 1.396 + p.phase) + 0.439 * drift, sway);
        m.scale.setScalar(p.scale);
        m.updateMatrix();
        mesh.setMatrixAt(j, m.matrix);
        bowls.setMatrixAt(n++, m.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    if (bowls.visible) bowls.instanceMatrix.needsUpdate = true;
  };
}
