import * as T from "three";
import { domeFragment, domeVertex, filmFragment, filmVertex, hazePass, print, quad } from "./negative";
import { type Stage, type Air, type Listener, type Lamp, weather } from "./stage";

const { cos, sin, min, max, round, ceil } = Math;
type Vec = T.Vector3;
const setColor = (v: Vec, n: number) => v.set((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
const vec = (value = new T.Vector3()) => ({ value });
const make = (n: number) => ({ value: n });
const list = () => Array.from({ length: 12 }, () => new T.Vector4());
const target = (depth = false) => {
  const r = new T.WebGLRenderTarget(1, 1, { depthBuffer: depth });
  if (depth) {
    r.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType);
    r.depthTexture.minFilter = r.depthTexture.magFilter = T.NearestFilter;
  }
  return r;
};
const vapor = () =>
  new T.ShaderMaterial({
    uniforms: { frame: { value: null }, stepSize: { value: new T.Vector2() }, threshold: make(0) },
    vertexShader: quad,
    fragmentShader: hazePass,
    depthWrite: false,
    depthTest: false,
  });

export type Splice = { black: number; slip: number; gain: number; beat: number; motion: number };
const grading = ["zenith", "horizon", "fog", "ground", "skylight", "beam", "tint", "sun"] as const;
const params = [
  "reach",
  "sunSize",
  "moon",
  "field",
  "haze",
  "shimmer",
  "shine",
  "warmth",
  "grain",
  "current",
  "style",
  "channel",
  "drift",
] as const;
export class Viewfinder {
  readonly camera = new T.PerspectiveCamera(69, 1, 0.062, 930);
  private inverse = new T.PerspectiveCamera();
  private bulb = new T.OrthographicCamera(-45, 45, 45, -45, 2, 254);
  private shade = target(true);
  private shadow = new T.MeshDepthMaterial({ side: T.DoubleSide });
  private frame = target(true);
  private broadcast = new T.WebGLRenderTarget(480, 360);
  private bounce = new T.WebGLRenderTarget(1, 1);
  private small = target();
  private soft = target();
  private cloud = target();
  private color = {
    zenith: vec(),
    horizon: vec(),
    fog: vec(),
    ground: vec(),
    skylight: vec(),
    beam: vec(),
    accent: vec(),
    sun: vec(),
    source: vec(),
    reach: make(1),
    sunSize: make(0),
    moon: make(0),
    field: make(0),
    haze: make(0),
    shimmer: make(0),
    shine: make(0),
    warmth: make(0),
    grain: make(0),
    current: make(0),
    style: make(0),
    channel: make(0),
    drift: make(0),
    t: make(0),
    focus: make(0),
    palm: make(0),
    shift: make(0),
  };
  private uni = {
    ...this.color,
    station: { value: null as T.Texture | null },
    tuning: make(0),
    atlas: { value: null as T.Texture | null },
    reflections: { value: null as T.Texture | null },
    waves: { value: [] as T.Vector4[] },
    shadows: { value: this.shade.depthTexture },
    shadowVP: { value: new T.Matrix4() },
    lights: { value: list() },
    colors: { value: list() },
    surface: make(0),
    reverse: make(0),
    shadeSize: make(1 / 1536),
    witness: vec(),
  };
  readonly material = new T.ShaderMaterial({
    uniforms: this.uni,
    vertexShader: filmVertex,
    fragmentShader: filmFragment,
  });
  private sky = new T.Mesh(
    new T.SphereGeometry(1, 26, 17),
    new T.ShaderMaterial({
      uniforms: this.color,
      vertexShader: domeVertex,
      fragmentShader: domeFragment,
      side: T.BackSide,
      depthTest: true,
      depthWrite: false,
    }),
  );
  private finished = {
    ...this.color,
    frame: { value: this.frame.texture },
    edges: { value: this.frame.depthTexture },
    bloom: { value: this.small.texture },
    veil: { value: this.cloud.texture },
    pixel: { value: new T.Vector2() },
    clip: { value: new T.Vector2(this.camera.near, 1 - this.camera.near / this.camera.far) },
    aspect: make(1),
    fogging: make(0),
    skip: make(0),
    breathe: make(0),
    roll: make(0),
    lightLeak: make(0),
  };
  private glow = vapor();
  private last = new T.ShaderMaterial({
    uniforms: this.finished,
    vertexShader: quad,
    fragmentShader: print,
    depthTest: false,
    depthWrite: false,
  });
  private screen = new T.Scene();
  private rect = new T.Mesh(new T.PlaneGeometry(2, 2), this.last);
  private lens = new T.Camera();
  private size = new T.Vector2();
  private sunPosition = new T.Vector3();
  private aim = new T.Vector3();
  private cpuLamps: (Lamp & { cost?: number })[] = [];
  private smallScene = false;
  private count = 0;
  private stage?: Stage;
  constructor(readonly renderer: T.WebGLRenderer) {
    this.sky.frustumCulled = false;
    this.camera.layers.enable(1);
    this.sky.renderOrder = 900;
    this.rect.frustumCulled = false;
    this.screen.add(this.rect);
    this.shadow.colorWrite = false;
    this.shade.texture.format = T.RedFormat;
    this.air(weather());
  }
  use(stage: Stage) {
    this.stage = stage;
    stage.scene.add(this.sky);
    this.cpuLamps = stage.lights.slice();
    this.uni.atlas.value = stage.signs.texture;
    this.uni.waves.value = stage.waves;
    this.uni.station.value = null;
    this.uni.tuning.value = 0;
    this.count = 0;
    this.air(stage.air);
  }
  private air(a: Air) {
    const u = this.color;
    for (const name of grading) setColor(u[name === "tint" ? "accent" : name].value, a[name]);
    for (const name of params) u[name].value = a[name];
    u.source.value.set(...a.source).normalize();
    this.uni.surface.value = a.reflection ?? -1000;
  }
  private prepare(low: boolean) {
    this.renderer.getDrawingBufferSize(this.size);
    const x = this.size.x,
      y = this.size.y;
    const s = min(1, Math.sqrt((low ? 689000 : 1860000) / (x * y)));
    const w = round(x * s),
      h = round(y * s);
    if (w === this.frame.width && h === this.frame.height && low === this.smallScene) return;
    this.smallScene = low;
    this.frame.setSize(w, h);
    this.small.setSize(ceil(w / 3), ceil(h / 3));
    this.soft.setSize(ceil(w / 8), ceil(h / 8));
    this.cloud.setSize(ceil(w / 14), ceil(h / 14));
    this.bounce.setSize(ceil(w * 0.541), ceil(h * 0.541));
    const n = low ? 1024 : 2048;
    this.shade.setSize(n, n);
    this.uni.shadeSize.value = 1 / n;
    this.finished.pixel.value.set(1 / w, 1 / h);
    this.finished.aspect.value = this.camera.aspect = w / h;
    this.count = 0;
  }
  private lights() {
    const p = this.camera.position;
    const u = this.uni;
    for (const b of this.cpuLamps) {
      const x = b.x - p.x,
        y = b.y - p.y,
        z = b.z - p.z;
      b.cost = (x * x + y * y + z * z + 3) / max(1, b.radius * b.radius * 0.318 + b.gain * 9.6);
    }
    this.cpuLamps.sort((a, b) => a.cost! - b.cost!);
    for (let i = 0; i < 12; i++) {
      const b = this.cpuLamps[i],
        v = u.lights.value[i],
        l = u.colors.value[i];
      if (!b) {
        v.w = 0;
        continue;
      }
      const n = b.color;
      const flicker = b.beat * max(0, sin(u.t.value * 10.6 + b.z * 6.66) * sin(u.t.value * 22.518 + b.x));
      const brightness = (b.gain * (1 - flicker)) / (1 + b.cost! * 0.043);
      v.set(b.x, b.y, b.z, b.radius ** 2);
      l.set((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, brightness);
    }
  }
  private record(stage: Stage) {
    const u = this.uni,
      r = this.renderer,
      feed = stage.feed;
    if (!feed) return;
    u.tuning.value = feed.mix;
    if (feed.mix <= 0) return;
    if (this.count % 3 === 0 || !u.station.value) {
      feed.cast.visible = true;
      u.station.value = null;
      u.tuning.value = 0;
      r.setRenderTarget(this.broadcast);
      r.render(stage.scene, feed.camera);
      feed.cast.visible = false;
      u.station.value = this.broadcast.texture;
      u.tuning.value = feed.mix;
    }
  }
  private darkroom(stage: Stage) {
    const c = this.camera,
      r = this.renderer,
      u = this.uni;
    if (this.count % 2 === 0 || this.sunPosition.distanceToSquared(c.position) > 9) {
      const light = this.bulb;
      this.sunPosition.copy(c.position);
      this.aim.copy(c.position);
      const size = 90 / this.shade.width;
      this.aim
        .multiplyScalar(1 / size)
        .round()
        .multiplyScalar(size);
      light.position.copy(this.aim).addScaledVector(u.source.value, 143);
      light.lookAt(this.aim);
      light.updateMatrixWorld(true);
      u.shadowVP.value.multiplyMatrices(light.projectionMatrix, light.matrixWorldInverse);
      r.setRenderTarget(this.shade);
      this.sky.visible = false;
      stage.scene.overrideMaterial = this.shadow;
      r.render(stage.scene, light);
      stage.scene.overrideMaterial = null;
      this.sky.visible = true;
    }
    if (stage.air.reflection === undefined) {
      u.reflections.value = null;
      return;
    }
    const q = this.inverse;
    q.copy(c);
    q.position.y = u.surface.value * 2 - c.position.y;
    q.rotation.set(-c.rotation.x, c.rotation.y, -c.rotation.z, "YXZ");
    q.updateMatrixWorld();
    u.reflections.value = null;
    u.reverse.value = 1;
    r.setRenderTarget(this.bounce);
    r.render(stage.scene, q);
    u.reverse.value = 0;
    u.reflections.value = this.bounce.texture;
  }
  private blur(src: T.WebGLRenderTarget, dst: T.WebGLRenderTarget, threshold = 0) {
    const r = this.renderer;
    const f = this.glow.uniforms;
    f.frame.value = src.texture;
    f.stepSize.value.set(1 / src.width, 1 / src.height);
    f.threshold.value = threshold;
    this.rect.material = this.glow;
    r.setRenderTarget(dst);
    r.render(this.screen, this.lens);
  }
  render(a: Listener, splice: Splice, low = false) {
    const stage = this.stage;
    if (!stage) return;
    this.prepare(low);
    this.air(stage.air);
    const { p, t, focus } = a,
      r = this.renderer,
      c = this.camera,
      v = this.finished,
      u = this.uni;
    const drift = splice.motion;
    const idle = sin(t * 1.433 + 0.54) * 0.0194;
    const bob = (1 - focus * 0.721) * min(1, p.pace / 4.12);
    const side = drift * 0.0465 * sin(p.step * 0.5) * bob;
    c.position.set(
      p.x + side * cos(p.yaw),
      p.y + (sin(p.step - 0.721) * 0.034 * min(1, bob) + idle) * drift,
      p.z + side * sin(p.yaw),
    );
    const sway = drift * 0.0043 * sin(0.829 * t);
    c.rotation.set(p.pitch + sway + drift * 0.0034 * bob * sin(p.step), -p.yaw, p.lean + sway + side * 0.17, "YXZ");
    const extra = max(0, min(1, (1.34 - c.aspect) * 1.062));
    c.fov = p.fov + 18.89 * extra - focus * 9.483 + 1.03 * sin(0.616 * t) * drift;
    c.updateProjectionMatrix();
    c.updateMatrixWorld(true);
    u.witness.value.copy(c.position);
    u.t.value = t;
    u.focus.value = focus;
    u.shift.value = splice.beat;
    u.grain.value *= 0.253 + 0.747 * drift;
    v.breathe.value = splice.beat;
    v.fogging.value = splice.black;
    v.lightLeak.value = splice.gain;
    v.skip.value = splice.slip;
    v.roll.value = 0.06 + 0.344 * focus;
    r.info.reset();
    this.lights();
    this.darkroom(stage);
    this.record(stage);
    r.setRenderTarget(this.frame);
    r.render(stage.scene, c);
    this.blur(this.frame, this.small, 1);
    this.blur(this.small, this.soft);
    this.blur(this.soft, this.cloud);
    this.rect.material = this.last;
    r.setRenderTarget(null);
    r.render(this.screen, this.lens);
    this.count++;
  }
  dispose() {
    this.renderer.setRenderTarget(null);
    this.shade.dispose();
    this.frame.dispose();
    this.bounce.dispose();
    this.broadcast.dispose();
    this.small.dispose();
    this.soft.dispose();
    this.cloud.dispose();
    this.rect.geometry.dispose();
    this.sky.geometry.dispose();
    for (const m of [this.material, this.shadow, this.last, this.glow, this.sky.material]) m.dispose();
    this.screen.clear();
  }
}
