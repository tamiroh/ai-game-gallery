import * as T from "three";
import { type Grounds } from "./grounds";
import { palette } from "./light";
import { TAU } from "./map";
import { Fx, Kit, type V } from "./kit";

const { sin, cos } = Math;
const flax = 0xe2b777,
  gold = 0xd99945,
  bronze = 0x92542e;
const dyes = [0x29d2bf, 0x199cd8, 0xe76c2b, 0x2ace84, 0x3963e1, 0xc64387, 0xffb422];
export type FloatLine = { anchor: V; length: number; r: number; key: number };

function glass(g: Grounds) {
  return new T.ShaderMaterial({
    uniforms: g.s.view.light,
    transparent: true,
    depthWrite: false,
    vertexShader: `
     varying vec3 P,N,dye;
     varying vec2 st;
     void main(){
      vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
      st=uv;
      P=p.xyz;
      N=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
      dye=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*p;
     }`,
    fragmentShader:
      palette +
      `
     varying vec3 P,N,dye;
     varying vec2 st;
     void main(){
      vec3 ray=P-cameraPosition;
      float d=length(ray);
      ray/=d;
      vec3 n=normalize(N);
      vec3 speck=texture2D(noiseImage,st*vec2(2.,1.)).rgb;
      vec3 wave=normalize(n+.017*(speck-.5));
      vec3 sky=reflect(ray,wave);
      vec3 below=refract(ray,wave,.68);
      float fres=pow(1.-sat(-dot(n,ray)),1.83);
      float foam=pow(.5+.5*sin(17.*below.y+4.*speck.y-2.*below.z),7.);
      float s=pow(max(0.,dot(sky,sun)),258.)*(1.-dark);
      float fleck=pow(max(0.,dot(sky,normalize(vec3(.47,.78,.47)))),86.);
      float gleam=pow(max(0.,dot(sky,normalize(vec3(-.617,.419,-.67)))),122.);
      float light=.164+.223*dusk+dark*(.729+.097*cos(time*1.89+5.012*P.x));
      float rim=pow(sat(1.-abs(dot(n,ray))),.37);
      float pulse=pow(sat(-dot(ray,n)),18.);
      vec3 tint=dye*(.437+.291*foam+light+.126*speck.x+.313*rim);
      vec3 reflected=skyBase(sky);
      vec3 surface=mix(tint,reflected,(.226+.51*fres)*(1.-dark*.653));
      vec3 core=mix(vec3(1.,.962,.663),dye,.427);
      surface+=vec3(1.96,1.732,1.27)*s+vec3(1.173)*(fleck+gleam)+core*light*(pulse+.196*foam);
      gl_FragColor=vec4(fog(surface,ray,d,P.y)*.72,sat(.627+.273*fres+.138*dark+.554*s+.199*gleam+.251*fleck));
     }`,
  });
}

function poolOfLight(g: Grounds) {
  return new T.ShaderMaterial({
    uniforms: g.s.view.light,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
    varying vec2 st;
    varying vec3 dye;
    varying float strength;
    uniform vec3 sun;
    uniform float dark;
    void main(){
      vec3 p=instanceMatrix[3].xyz;
      float r=length(instanceMatrix[0].xyz);
      float span=1.46+3.21*r;
      p.xz+=position.xy*span;
      p.xz-=sun.xz*(1.-dark)*p.y*.371;
      p.y=.079;
      vec4 point=modelMatrix*vec4(p,1.);
      float d=distance(point.xyz,cameraPosition);
      strength=(1.-smoothstep(24.,63.,d))*(.743+.202*r);
      st=2.*uv-1.;
      dye=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*point;
    }`,
    fragmentShader: `
    varying vec2 st;
    varying vec3 dye;
    varying float strength;
    uniform float time,dark,wet;
    uniform sampler2D noiseImage;
    void main(){
      vec2 q=st*.129+vec2(time*.016,-time*.018);
      vec2 ripple=texture2D(noiseImage,q).gb-.5;
      float radius=length(st+ripple*.076);
      float fringe=pow(1.-min(1.,abs(radius-.596)),41.);
      float spot=1.-smoothstep(.13,.976,radius);
      float curl=pow(.5+.5*sin(st.x*9.+st.y*5.+ripple.y*9.+time*1.7),7.);
      float power=.316*spot+.627*fringe+.486*spot*curl;
      gl_FragColor=vec4(dye,strength*power*(.462+.221*wet+.326*dark));
    }`,
  });
}

function cordage(k: Kit) {
  const count = 6;
  for (let j = 0; j < count; j++) {
    const link = (f: number, d: number): V => {
      const a = ((j + d * f * 2.5) * TAU) / count;
      const b = (f - 0.5) * 2.831;
      const r = 1.012 * cos(b);
      return [r * sin(a), 1.009 * sin(b), r * cos(a)];
    };
    for (const d of [-1, 1]) {
      for (let i = 0; i < 20; i++) {
        k.rod(link(i / 20, d), link((i + 1) / 20, d), 0.0317, flax, Fx.wicker, 4, 0.0317, false);
      }
    }
    for (let i = 1; i < 5; i++) {
      k.oval(...link(i / 5, 1), 0.102, 0.113, 0.102, gold, Fx.bronze, 6, 4);
    }
  }
  k.post(0, 0.943, 0, 0.187, 0.132, bronze, Fx.wicker, 10, 0.132);
  k.post(0, 1.032, 0, 0.15, 0.082, gold, Fx.chrome, 10);
  k.post(0, -1.046, 0, 0.143, 0.103, bronze, Fx.wicker, 10, 0.182);
  k.oval(0, -1.106, 0, 0.154, 0.197, 0.156, 0xffd786, Fx.lamp, 8, 6);
}

export function glassFloats(g: Grounds, lines: FloatLine[], x: number, z: number) {
  const k = new Kit(),
    n = lines.length;
  const view = g.s.view;
  cordage(k);
  const cover = new T.InstancedMesh(k.build(), view.material, n);
  k.post(0, -1, 0, 0.017, 1, flax, Fx.wicker, 6);
  const cords = new T.InstancedMesh(k.build(), view.material, n);
  const gems = new T.InstancedMesh(new T.SphereGeometry(1, 24, 14), glass(g), n);
  const glow = new T.InstancedMesh(new T.PlaneGeometry(), poolOfLight(g), n);
  const batches = [gems, cover, cords, glow];
  for (const m of batches) {
    m.position.set(g.x + x, 0, g.z + z);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.boundingSphere = new T.Sphere(new T.Vector3(0, 3.694, 0), 14.32);
    view.scene.add(m);
  }
  gems.name = "Fishing floats";
  cords.name = "Float lines";
  cover.name = "Knotted twine";
  lines.forEach(({ key }, i) =>
    gems.setColorAt(i, new T.Color().setHex(dyes[key % dyes.length], T.LinearSRGBColorSpace)),
  );
  glow.instanceColor = gems.instanceColor;
  glow.renderOrder = 2;
  const q = new T.Object3D(),
    delta = new T.Vector3();
  return (t: number, wet: number) => {
    const show = view.camera.position.distanceToSquared(gems.position) < 159 ** 2;
    for (const m of batches) m.visible = show;
    if (!show) return;
    for (let j = 0; j < n; j++) {
      const { anchor, length, r, key } = lines[j];
      const a = t * 1.849 + 0.294 * anchor[2] + 0.171 * anchor[0] + 0.121 * sin(t * 0.471 + key * 2.034);
      const gust = 0.098 + 0.043 * wet + 0.029 * sin(t * 0.764 + anchor[2] * 0.343);
      q.rotation.set(gust * sin(a), 0.263 * sin(0.5 * a) + j, cos(a * 0.847) * gust * 0.819, "YXZ");
      q.scale.set(1, length - 0.998 * r, 1);
      q.position.fromArray(anchor);
      q.updateMatrix();
      cords.setMatrixAt(j, q.matrix);
      delta.set(0, -length, 0).applyQuaternion(q.quaternion);
      q.position.add(delta);
      q.scale.setScalar(r);
      q.updateMatrix();
      gems.setMatrixAt(j, q.matrix);
      cover.setMatrixAt(j, q.matrix);
      glow.setMatrixAt(j, q.matrix);
    }
    batches.forEach((m) => (m.instanceMatrix.needsUpdate = true));
  };
}
