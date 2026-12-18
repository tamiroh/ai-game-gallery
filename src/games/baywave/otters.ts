import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import type { Scenery } from "./scenery";
import { otterHead, hindPaw, coat, pelts } from "./otter-coat";
import { floatingAt, otterPoint, rafts, tapMotion } from "./otter-point";
import { limb } from "./limb";
import { waterLevel } from "./water";
import { smooth } from "./map";

const { sin, cos, PI } = Math;
function shell(k: Kit) {
  const point = (x: number, y: number, f: number, h: number): V => {
    const a = (x - 0.5) * 2.294;
    const radius = 0.14 * y;
    return [
      radius * sin(a),
      0.123 - radius * cos(a),
      (0.044 * sin(y * PI * 0.831) * (0.682 + 0.318 * cos(a * 2.8)) + 0.011 * cos(25 * a) * y) * f + h,
    ];
  };
  for (const sign of [1, -1]) {
    const at = (u: number, v: number) => point(u, v, sign, 0.01 * sign);
    k.sheet(25, 8, at, () => (sign > 0 ? 0xfeb779 : 0xff8161), Fx.lacquer);
    for (let i = 0; i < 10; i++) {
      const u = i / 9;
      for (let j = 0; j < 6; j++)
        k.rod(at(u, j / 6), at(u, (j + 1) / 6), 0.0019 + j * 0.00073, 0xffedac, Fx.lacquer, 5);
    }
    k.oval(0.039 * sign, 0.109, 0, 0.085, 0.043, 0.033, 0xf29373, Fx.lacquer, 9, 5);
  }
}
function forePaw(s: Scenery, root: T.Group, id: number, d: number) {
  const k = new Kit(),
    { coat: c } = pelts[id];
  k.oval(0, 0, 0, 0.147, 0.963, 0.149, c, Fx.paint, 11, 7);
  k.post(0, 0, 0, 0.074, 1, c, Fx.paint, 12, 0.066);
  const upper = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.139, 0.844, 0.135, c, Fx.paint, 11, 7);
  k.post(0, 0, 0, 0.068, 1, c, Fx.paint, 12, 0.048);
  k.post(0, 0.741, 0, 0.056, 0.259, tone(c, 0.817), Fx.paint, 10, 0.049);
  const lower = s.view.mesh(k, root);
  const dark = tone(c, 0.721);
  k.oval(0, 0, 0, 0.104, 0.119, 0.139, dark, Fx.paint, 13, 8);
  for (let i = -2; i <= 2; i++)
    k.oval(
      -0.023 * d,
      0.035,
      0.021 * i,
      0.064,
      0.086,
      0.027,
      tone(dark, 1 + 0.103 * (i % 2)),
      Fx.paint,
      9,
      7,
      0,
      0,
      0.437 * d,
    );
  const paw = s.view.mesh(k, root);
  const reach = limb(upper, lower, 0.174, 0.494, 0.0027);
  const shoulder = new T.Vector3(0.159 * d, 0.11, 0.231);
  return (x: number, y: number, z: number, angle: number) => {
    paw.position.set(x * d, y, z);
    paw.rotation.set(angle, d * 0.081, d * 0.116);
    reach(shoulder, paw.position, d * 0.93, 0.089, -0.616);
  };
}
function animal(s: Scenery, root: T.Group, id: number) {
  const k = new Kit();
  coat(k, id);
  if (id === 0) k.oval(0, 0.249, 0.003, 0.208, 0.129, 0.276, 0x635961, Fx.stone, 11, 7, 0.078, 0.177, 0.057, 0.673);
  s.view.mesh(k, root);
  if (id === 0) shell(k);
  const food = id === 0 ? s.view.mesh(k, root) : undefined;
  const head = otterHead(s, root, id);
  const limbs = [-1, 1].map((d) => {
    hindPaw(k, d, id);
    const foot = s.view.mesh(k, root);
    foot.position.set(0.138 * d, 0.013, -0.35);
    return { foot, d, arm: forePaw(s, root, id, d) };
  });
  let pup: ((t: number) => void) | undefined;
  if (id === 1) {
    const baby = new T.Group();
    root.add(baby);
    baby.position.set(-0.018, 0.321, -0.11);
    baby.rotation.set(-0.133, 0.149, -0.225);
    baby.scale.setScalar(0.451);
    pup = animal(s, baby, 5);
  }
  return (t: number): void => {
    const a = t + 0.729 * id;
    const nap = id === 2 || id === 4 || id === 5;
    const wash = id === 2 ? smooth(0.447, 0.919, sin(a * 0.911)) : 0;
    const close = nap ? smooth(-0.981, -0.437, cos(0.761 * a + id)) : 0;
    const meal = food ? tapMotion(t) : undefined;
    const dip = meal ? meal.tap * 0.171 + meal.taste * 0.172 : 0;
    const look = sin(0.796 * a) + 0.283 * sin(3.945 * a);
    head(
      a,
      (nap ? 0.817 : 0.653) + 0.069 * sin(a * 1.32) - dip,
      0.237 * look,
      0.104 * cos(0.89 * a),
      Math.max(wash, close),
    );
    if (food && meal) {
      food.position.set(0, 0.313 + 0.16 * meal.bounce + 0.088 * meal.taste, 0.012 + 0.158 * meal.taste);
      food.rotation.set(0.073 + 0.149 * meal.bounce - 0.631 * meal.taste, look * 0.048, 0.097 * cos(a * 4.611), "YXZ");
    }
    for (const { foot, d, arm } of limbs) {
      const paddle = sin(a * 3.477 + d * 1.199);
      foot.rotation.set(0.163 + 0.324 * paddle, -d * (0.134 + 0.09 * paddle), 0.137 * d);
      if (food) arm(0.112, food.position.y + 0.038, food.position.z + 0.013, -0.112);
      else if (pup) arm(0.142, 0.328 + 0.016 * sin(2 * a + d), 0.007 + 0.031 * d, 0.064 * d);
      else
        arm(
          0.07 + wash * 0.044,
          0.284 + 0.018 * cos(a * 2 + d) + wash * (0.147 + 0.037 * sin(15 * t + d)),
          0.135 + 0.149 * wash,
          -0.144 - 0.618 * wash,
        );
    }
    pup?.(t);
  };
}

function ripples(s: Scenery) {
  const k = new Kit();
  k.flat(0, 0.013, 0, 3.52, 3.53, 0xffffff);
  const mat = new T.ShaderMaterial({
    uniforms: s.view.light,
    transparent: true,
    depthWrite: false,
    vertexShader: `
   varying vec2 q;
   void main(){
     q=position.xz;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
    fragmentShader: `
   varying vec2 q;
   uniform float time,dark,reflected;
   void main(){
     if(reflected>.5)discard;
     float d=length(q*vec2(1.,.643));
     float wave=d+.021*sin(q.x*8.1-time*3.)+.016*cos(q.y*12.1+time*2.62);
     float fade=1.-smoothstep(.31,1.08,d);
     float crest=.18*smoothstep(.43,1.,sin(26.57*wave-time*5.72));
     float foam=.33*smoothstep(.836,1.,sin(45.3*wave-time*7.74));
     float contact=1.-smoothstep(.194,.482,d);
     vec3 bright=mix(vec3(.81,.98,.93),vec3(.367,.548,.677),dark);
     gl_FragColor=vec4(mix(bright,vec3(.011,.136,.151),contact),fade*(.613*contact+crest+foam));
   }`,
  });
  return new T.Mesh(k.build(), mat);
}
export function seaOtters(s: Scenery) {
  const pod = new T.Group(),
    template = ripples(s);
  s.view.scene.add(pod);
  const animals = rafts.map((q, id) => {
    const root = new T.Group(),
      wake = template.clone();
    pod.add(root, wake);
    root.scale.setScalar(q.scale);
    wake.scale.setScalar(q.scale);
    const swim = animal(s, root, id);
    return (t: number) => {
      const { x, z, yaw } = floatingAt(id, t);
      const a = t * 2.314 + id * 1.791;
      root.position.set(x, waterLevel + 0.039 + 0.021 * sin(a), z);
      root.rotation.set(-0.074 + 0.051 * cos(a), yaw, 0.129 * sin(a * 0.72), "YXZ");
      wake.position.set(x, waterLevel, z);
      wake.rotation.y = yaw;
      swim(t);
    };
  });
  return (time: number) => {
    const eye = s.view.camera.position;
    pod.visible = Math.hypot(eye.x - otterPoint.x, eye.z - 448, eye.y) < 93.817;
    if (pod.visible) for (const animate of animals) animate(time);
  };
}
