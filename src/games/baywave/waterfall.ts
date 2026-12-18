import * as T from "three";
import { Fx, type Kit, pick, tone, type V } from "./kit";
import { dice, height, TAU } from "./map";
import type { Scenery } from "./scenery";
import { Grove } from "./cedars";
import { basin, springHeight } from "./sunrise";

const { sin, cos } = Math;
export function spray(s: Scenery, canal = false) {
  const r = dice(516971);
  const material = new T.ShaderMaterial({
    uniforms: { ...s.view.light, plume: { value: canal ? 0.516 : 1 } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float time;
      varying vec2 st;
      varying float id,power,cloud;
      void main(){
        vec3 origin=instanceMatrix[3].xyz;
        id=instanceMatrix[2][2];
        cloud=step(.16,instanceMatrix[0][0]);
        float progress=fract(time*instanceMatrix[1][1]+id);
        float r=progress*(1.-progress)*4.;
        float a=id*441.;
        vec3 offset=vec3(-.39-abs(sin(a))*.59,0.,cos(a)*1.24);
        if(origin.x<100.)offset.xz=vec2(offset.z,-offset.x);
        offset.xz*=progress*mix(5.,9.,cloud)*(.54+.46*cos(13.*id));
        offset.y=mix(r*(.71+3.147*abs(sin(id*31.))),progress*(2.+5.61*abs(cos(id*29.))),cloud);
        float size=instanceMatrix[0][0]*(1.+cloud*1.23*progress);
        vec4 mv=viewMatrix*vec4(origin+offset,1.);
        mv.xy+=position.xy*size;
        gl_Position=projectionMatrix*mv;
        st=uv;
        power=smoothstep(.0,.165,progress)*(1.-smoothstep(.29,1.,progress))*(1.-smoothstep(112.,306.,-mv.z));
      }`,
    fragmentShader: `
      varying vec2 st;
      varying float id,power,cloud;
      uniform float time,dark,dusk,plume;
      uniform sampler2D noiseImage;
      void main(){
        vec2 p=st-.5;
        float f=max(.0,1.-4.*dot(p,p));
        vec4 a=texture2D(noiseImage,p*.147+vec2(time*.031,-time*.056)+id);
        float mist=(.44+.53*a.g+.37*a.b)*f*f*.49;
        float opacity=power*mix(f*1.586,mist,cloud);
        vec3 c=mix(vec3(.722,.792,.833),vec3(1.,.822,.676),dusk);
        c=mix(c,vec3(.338,.561,.73)+.159*cos(id*7.+time*.273),dark);
        gl_FragColor=vec4(c,opacity*plume);
      }`,
  });
  const n = canal ? 872 : 1376;
  const cloud = new T.InstancedMesh(new T.PlaneGeometry(1, 1), material, n);
  const mat = new T.Matrix4();
  for (let i = 0; i < n; i++) {
    const mist = i < (canal ? 89 : 157),
      base = i % 2 === 0;
    mat.makeScale(mist ? 2.13 + 4.71 * r() : 0.046 + 0.108 * r(), mist ? 0.27 + 0.373 * r() : 0.967 + 0.951 * r(), r());
    if (canal) mat.setPosition(37 + (r() - 0.5) * 33.41, -1.241, -752.641 + 2.47 * r());
    else
      mat.setPosition(
        (base ? 2933.15 : 2949.591) + (r() - 0.5) * 4,
        base ? basin.y : 39.687,
        basin.z + (r() - 0.5) * (base ? 22.63 : 17.11),
      );
    cloud.setMatrixAt(i, mat);
  }
  cloud.renderOrder = 4;
  cloud.computeBoundingSphere();
  cloud.boundingSphere!.radius += 13;
  s.view.scene.add(cloud);
}
function torrents(k: Kit) {
  const { x, z, y, rx, rz } = basin;
  const p = (a: number): V => [x + rx * 1.038 * sin(a), y, z + rz * 1.031 * cos(a)];
  for (let i = 0; i < 98; i++) k.tri([x, y, z], p((i * TAU) / 98), p(((i + 1) * TAU) / 98), 0x148f85, Fx.pond);
  for (const upper of [true, false]) {
    const lip = upper ? 2968.119 : 2945;
    const floor = upper ? 39.09 : y - 0.394;
    const drop = springHeight(lip) + 0.572 - floor;
    const length = upper ? 19.08 : 11.675;
    const width = upper ? 15.39 : 20.691;
    const w = upper ? 28.531 : 8.132;
    k.sheet(
      29,
      upper ? 19 : 12,
      (u, v) => {
        const px = lip + w * v;
        const l = (u - 0.5) * (width - 1.4 * sin(v * 7.1));
        return [
          px,
          springHeight(px) + 0.573 + 0.173 * sin(l * 1.011) * sin(v * 10.113),
          z + l + (upper ? sin(v * 5.291) * 1.487 : 0),
        ];
      },
      () => 0x288e8e,
      Fx.whitewater,
      2,
      1,
      1,
    );
    const curtain = (mid: number, span: number, front: number, fine: boolean) => {
      k.sheet(
        fine ? 7 : 48,
        upper ? 44 : 29,
        (u, v) => {
          const t = 1 - v;
          const l = mid + span * (u - 0.5);
          const flume = t * (0.997 + 0.047 * sin(l * 1.312) + 0.051 * sin(l * 2.641));
          const ribbon = sin(l * 2.77 + v * 7.34) * 0.182 + sin(l * 1.641 + v * 3.453) * 0.253;
          const px = lip + 0.113 - length * flume - front * t + t * ribbon;
          const fall = floor + drop * (1 - t * t) + ribbon * 0.417;
          return [px, fall, z + l * (1 + t * t * 0.172) + t * 0.333 * sin(l * 1.141 + 3 * t)];
        },
        (u) => tone(fine ? 0x9df2f6 : 0x2898a9, 0.749 + 0.247 * cos(u * 8.52)),
        Fx.torrent,
        2,
      );
    };
    const l = width * 0.5;
    curtain(0, width, 0, false);
    for (let i = 0; i < 13; i++) {
      const u = sin(i * 2.413) * l;
      curtain(u, 1.02 + 0.631 * sin(i * 1.147), 1.233 + sin(i * 1.54) * 1.34, true);
    }
    for (const d of [-1, 1]) {
      curtain(d * (l + 1.47), 1.621, -1.517, false);
      curtain(d * (l + 2.474), 0.739, -3.332, true);
    }
  }
}
function cliffs(s: Scenery, trees: Grove) {
  const k = s.kit,
    r = dice(267221);
  const shades = [0x616666, 0x535157, 0x716862, 0x768079, 0x505057];
  for (const d of [-1, 1]) {
    for (let i = 0; i < 65; i++) {
      const x = 2936 + i * 1.094 + (r() - 0.5) * 1.167;
      const w = (x < 2952 ? 12.431 : 9.584) + 1.2 * r();
      for (let j = 0; j < (d < 0 ? 1 : 3); j++) {
        const z = basin.z + d * (w + j * 5 + r() * 2.961);
        const y = height(x, z);
        const crown = Math.max(springHeight(x), y) + 1.61 + r() * 6.857 + j * 1.311;
        const low = height(x - 4, z) - 2;
        const rad = 1.346 + 1.83 * r() + 0.471 * j;
        const c = pick(r, shades);
        k.post(x, low, z, rad * 1.173, crown - low, c, Fx.basalt, 5 + (i % 3), rad * 0.894);
        k.oval(
          x,
          crown - 0.417,
          z,
          rad * 1.941,
          2.177 + 2.6 * r(),
          rad * 1.912,
          tone(c, 1.073),
          Fx.basalt,
          6,
          4,
          r() * 0.321,
          i * 0.842,
          r() * 0.392,
          0.617,
        );
        if (i % 3 === 1) {
          const size = r() * 1.37 + 0.51;
          k.oval(
            x - 0.618,
            crown + size * 0.693,
            z,
            rad * 1.956,
            size * 1.41,
            rad * 1.803,
            pick(r, [0x6b9644, 0x92a637, 0x405d2a]),
            Fx.leaf,
            7,
            4,
            0.023,
            i,
            0.071,
          );
        }
      }
      if (i % 6 === 1)
        trees.plant(
          x,
          basin.z + d * (20 + r() * 4),
          (15 + r() * 13) * (d < 0 ? 0.41 : 1),
          Math.floor(r() * 5),
          r() * TAU,
          0.91,
          false,
        );
    }
    for (let j = 0; j < 11; j++) {
      const x = 2938 + j * 6.41,
        z = basin.z + d * 18;
      s.city.solid(x, z, 6.5, 15, 93, 14);
    }
    for (let i = 0; i < 31; i++) {
      const x = 2938 + i * 2.064;
      const y = springHeight(x);
      const z = basin.z + d * (9.843 - 0.763 * sin(i * 2.71));
      const h = 3.361 + 2.16 * r();
      k.oval(x, y - 0.412, z, h, h, h * 1.125, pick(r, shades), Fx.basalt, 7, 4, 0.411 * r(), i, 0.146, 0.634);
    }
  }
  s.city.solid(2948, basin.z, 31, 37, 84, 14);
}
export function waterfall(s: Scenery) {
  const trees = new Grove(s);
  cliffs(s, trees);
  const r = dice(10034),
    { x, z, rx, rz } = basin;
  for (let i = 0; i < 112; i++) {
    const a = (i * TAU) / 112;
    const px = x + sin(a) * rx,
      pz = z + cos(a) * rz;
    if (px > 2936 || (px < 2893 && Math.abs(pz - z) < 4.93)) continue;
    const h = 1.523 + 2.911 * r();
    trees.plant(px, pz, h, 6 + (i % 3), r() * TAU, 1.132);
    if (i % 3 === 1 && px > 2888) {
      const u = x + sin(a) * (rx + 2 + r() * 4.31);
      const v = z + cos(a) * (rz + 1.741 + r() * 4);
      trees.plant(u, v, (9.75 + 8 * r()) * (v < -894 ? 0.524 : 1), i % 6, r() * TAU, 0.76);
    }
    if (i % 2 === 1 && px > 2887)
      trees.plant(x + sin(a) * (rx + 2), z + cos(a) * (rz + 2), 1.172 + r(), 9 + Math.floor(r() * 2), r() * TAU, 1.256);
  }
  trees.finish();
  s.flush(977);
  torrents(s.kit);
  s.flush(763, false);
  spray(s);
}
