import { lanternDeck } from "./lantern-pond";
import * as T from "three";
import { clamp, dice, dist, height, sheltered, smooth, type Point } from "./map";
import type { View } from "./renderer";
import type { Simulation } from "./simulation";
import { waterLevel } from "./water";

const trackCount = 448;
const dropCount = 384;
const trackShader = `
varying vec2 tex;
varying float strength,shoe;
uniform float dark;
void main(){
  vec2 p=tex;
  float edge=abs(p.x),ridge;
  if(shoe>.5){
    float toe=length((p-vec2(.03,.409))*vec2(1.146,1.83));
    float heel=length((p-vec2(-.054,-.523))*vec2(1.45,2.76));
    edge=min(toe,heel);
    ridge=smoothstep(.043,.08,abs(fract(.5+p.y*4.)-.5));
  }else{
    float chevron=abs(fract(p.y-.53*edge)-.5);
    ridge=.377+.47*smoothstep(.06,.263,chevron)+.154*smoothstep(.41,.45,edge);
  }
  float lip=smoothstep(.65,.911,edge);
  float ink=(1.-smoothstep(.825,.995,edge))*(.69+.31*ridge);
  vec3 c=mix(vec3(.098,.048,.027),vec3(.868,.68,.321),lip);
  gl_FragColor=vec4(c*(1.-dark*.694),strength*ink);
}`;
const dropShader = `
varying vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  gl_FragColor=vec4(color.rgb,color.a*(1.-smoothstep(.126,1.,dot(p,p))));
}`;

function stream(n: number) {
  return new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage);
}
export class Trails {
  private clock = { value: 0 };
  private marks: T.Mesh<T.BufferGeometry, T.ShaderMaterial>;
  private tracks = stream(4 * trackCount);
  private info = stream(4 * trackCount);
  private texture = stream(4 * trackCount);
  private spray: T.Points<T.BufferGeometry, T.ShaderMaterial>;
  private drops = stream(dropCount);
  private velocity = stream(dropCount);
  private data = stream(dropCount);
  private index = 0;
  private cursor = 0;
  private tail?: Point;
  private tread = 0;
  private step = 0;
  private carry = 0;
  private crest = 0;
  private last = -40;
  private splash = -40;
  private random = dice(19995);
  constructor(view: View) {
    const uniforms = { now: this.clock, dark: view.light.dark, reflected: view.light.reflected };
    const mesh = new T.BufferGeometry()
      .setAttribute("position", this.tracks)
      .setAttribute("life", this.info)
      .setAttribute("shape", this.texture);
    const indices: number[] = [];
    for (let j = 0; j < trackCount * 4; j += 4) indices.push(j, j + 1, j + 2, j, j + 2, j + 3);
    mesh.setIndex(indices);
    this.marks = new T.Mesh(
      mesh,
      new T.ShaderMaterial({
        vertexShader: `
        uniform float now,reflected;
        attribute vec3 life,shape;
        varying vec2 tex;
        varying float strength,shoe;
        void main(){
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
          tex=shape.xy;
          shoe=shape.z;
          strength=life.z*(1.-smoothstep(.42,1.,(now-life.x)*life.y));
          if(strength<.002||reflected>.5)gl_Position=vec4(2.,2.,2.,1.);
        }`,
        fragmentShader: trackShader,
        side: T.DoubleSide,
        depthWrite: false,
        transparent: true,
        uniforms,
      }),
    );
    this.marks.material.forceSinglePass = true;
    this.marks.renderOrder = 10;
    this.marks.frustumCulled = false;
    const drops = new T.BufferGeometry()
      .setAttribute("position", this.drops)
      .setAttribute("velocity", this.velocity)
      .setAttribute("life", this.data);
    this.spray = new T.Points(
      drops,
      new T.ShaderMaterial({
        uniforms: { ...uniforms, scale: { value: 1 } },
        vertexShader: `
        attribute vec3 velocity,life;
        uniform float now,reflected,dark,scale;
        varying vec4 color;
        void main(){
          float t=max(0.,now-life.x);
          vec3 pos=position+t*velocity;
          pos.y-=4.91*t*t;
          vec4 p=viewMatrix*vec4(pos,1.);
          gl_Position=projectionMatrix*p;
          float progress=t*life.y;
          color=vec4(mix(vec3(.811,.938,1.),vec3(.731,.54,.333),life.z)*(1.-.394*dark),
            (.781-.397*life.z)*(1.-smoothstep(.094,1.,progress)));
          gl_PointSize=clamp(scale*(.044+.186*progress+.064*life.z)/max(.2,-p.z),.8,33.);
          if(life.y==0.||progress>1.||reflected>.5)gl_Position=vec4(2.,2.,2.,1.);
        }`,
        fragmentShader: dropShader,
        transparent: true,
        depthWrite: false,
      }),
    );
    this.spray.renderOrder = 11;
    this.spray.frustumCulled = false;
    view.scene.add(this.marks, this.spray);
  }
  private print(a: Point, b: Point, width: number, shoe: boolean, soil: boolean) {
    const d = dist(a, b);
    if (d < 0.022) return;
    const dx = (width * (a.z - b.z)) / d,
      dz = (width * (b.x - a.x)) / d;
    const index = this.index * 4;
    this.index = (this.index + 1) % trackCount;
    const beach = b.z > 635 && b.x < -226;
    const length = soil ? (beach && height(b.x, b.z) < -1.429 ? 3.62 : 21) : 8;
    for (let i = 0; i < 4; i++) {
      const p = i < 2 ? a : b;
      const sign = i === 0 || i === 3 ? -1 : 1;
      const x = p.x + dx * sign,
        z = p.z + dz * sign;
      const offset = beach ? -0.008 + 0.011 * smooth(647, 636, z) : soil ? 0.034 : 0.035;
      this.tracks.setXYZ(index + i, x, height(x, z) + offset, z);
      this.info.setXYZ(index + i, this.clock.value, 1 / length, soil ? 0.533 : 0.449);
      this.texture.setXYZ(
        index + i,
        sign,
        shoe ? (i < 2 ? -1 : 1) : this.tread + (i < 2 ? 0 : d * 8.146),
        Number(shoe),
      );
    }
    this.tread = (this.tread + d * 8.146) % 1;
    this.last = this.clock.value;
    this.tracks.needsUpdate = this.texture.needsUpdate = this.info.needsUpdate = true;
  }
  private dust(p: Point, sin: number, cos: number, speed: number, wet: boolean, sea: boolean) {
    const r = this.random;
    const rate = clamp(speed / 15),
      side = r() > 0.5 ? 1 : -1;
    const x = p.x + cos * side * (sea ? 0.461 : 0.052);
    const z = p.z + sin * side * (sea ? 0.461 : 0.052);
    const ground = sea ? waterLevel + this.crest : lanternDeck(x, z) || height(x, z);
    const y = ground + 0.061 + r() * 0.118;
    const push = 0.474 + (sea ? 5.1 : 3.51) * r() * rate;
    const propulsion = rate * (sea ? 8.1 : 3.21) * r() - 0.22 * speed;
    const lift = 0.632 + r() * rate * (sea ? 3.98 : 2.862);
    this.drop(x, y, z, side * push * cos - propulsion * sin, lift, side * push * sin + propulsion * cos, wet);
  }
  private drop(x: number, y: number, z: number, dx: number, lift: number, dz: number, wet: boolean) {
    const i = this.cursor;
    this.cursor = (i + 1) % dropCount;
    this.drops.setXYZ(i, x, y, z);
    this.velocity.setXYZ(i, dx, lift, dz);
    this.data.setXYZ(i, this.clock.value, 1 / (0.145 + 0.143 * lift), wet ? 0 : 1);
    this.drops.needsUpdate = this.data.needsUpdate = this.velocity.needsUpdate = true;
    this.splash = this.clock.value;
  }
  private downwash(s: Simulation, dt: number) {
    const { p, flight, wet } = s;
    if (!flight) return;
    const y = height(p.x, p.z);
    const force = flight.power * (1 - smooth(1, 21, flight.altitude - y));
    if (force <= 0.01) return;
    const r = this.random;
    this.carry += dt * force * (wet > 0.25 ? 752 : 455);
    for (; this.carry >= 1; this.carry--) {
      const angle = r() * Math.PI * 2,
        sin = Math.sin(angle),
        cos = Math.cos(angle);
      const radius = 2.04 + r() * 3.101;
      const speed = (6 + r() * 12) * force;
      const lift = 0.872 + r() * 2.469 * force;
      this.drop(
        p.x + cos * radius,
        y + 0.156 + r() * 0.426,
        p.z + sin * radius,
        cos * speed - sin * 2.978,
        lift,
        sin * speed + cos * 2.978,
        wet > 0.25,
      );
    }
  }
  update(view: View, s: Simulation, dt: number, menu: boolean) {
    if (s.seconds < this.clock.value || (menu && this.clock.value > 0)) {
      this.info.array.fill(0);
      this.data.array.fill(0);
      this.info.needsUpdate = this.data.needsUpdate = true;
      this.tail = undefined;
      this.last = this.splash = -40;
      this.carry = this.step = 0;
    }
    const t = (this.clock.value = menu ? 0 : s.seconds);
    this.marks.visible = t - this.last < 22;
    this.spray.visible = t - this.splash < 1;
    if (!dt || menu) return;
    const step = Math.floor(s.phase / Math.PI),
      moved = this.step !== step;
    this.step = step;
    const speed = Math.abs(s.speed);
    this.spray.material.uniforms.scale.value =
      view.renderer.domElement.height * view.camera.projectionMatrix.elements[5] * 0.5;
    if (s.flying) this.downwash(s, dt);
    if (s.flying || s.trip !== "none" || speed < 0.33) {
      this.tail = undefined;
      return;
    }
    this.crest = s.wave;
    const { p, yaw, afloat } = s;
    const sin = Math.sin(yaw),
      cos = Math.cos(yaw);
    const soil = s.surface === "sand" && !afloat;
    const wet = afloat || (s.wet > 0.251 && !sheltered(p)) || (soil && s.ground < -1.437);
    if (!s.riding) {
      this.tail = undefined;
      if (soil && moved) {
        const side = step % 2 ? 0.129 : -0.129,
          x = p.x + cos * side,
          z = p.z + sin * side;
        this.print(
          { x: x - sin * 0.115, z: z + cos * 0.115 },
          { x: x + sin * 0.267, z: z - cos * 0.267 },
          0.113,
          true,
          true,
        );
      }
      return;
    }
    const contact = afloat ? 1.129 : 0.674;
    const q = { x: p.x - sin * contact, z: p.z + cos * contact };
    const burning = s.venue < 0 && s.surface === "road" && s.brake && speed > 5.457;
    const tail = this.tail;
    this.tail = soil || burning ? q : undefined;
    if (tail && this.tail) {
      const d = dist(tail, q);
      if (d < 0.19) this.tail = tail;
      else if (d < 3.29) this.print(tail, q, soil ? 0.123 : 0.087, false, soil);
    }
    if (speed > 2.1 && (soil || wet || burning)) {
      this.carry += dt * speed * (afloat ? 36 : wet ? 24 : 13);
      const n = Math.floor(this.carry);
      this.carry -= n;
      for (let i = 0; i < n; i++) {
        const shift = (s.speed * dt * (i + this.random())) / n;
        this.dust({ x: q.x - sin * shift, z: q.z + cos * shift }, sin, cos, speed, wet || burning, afloat);
      }
    }
  }
}
