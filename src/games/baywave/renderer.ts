import { foundry } from "./machine";
import { inComet } from "./coast-walk";
import { MeshStorage } from "./mesh-storage";
import { controlDeck } from "./control-deck";
import { inCoastLift } from "./coast-route";
import { bluePool } from "./pearl-rise";
import { basin } from "./sunrise";
import { reefLight } from "./reef";
import { mariner } from "./fishing";
import { keep } from "./canal";
import { jazzOrigin } from "./bluehour";
import { crownTower, tropics, opera, stageCenter } from "./visits";
import { gait } from "./gait";
import { leafPattern, leafTexture, fronds } from "./leaves";
import { atlas } from "./prints";
import { interiors } from "./interiors";
import { mirrorLayer } from "./sightlines";
import { SurfaceQuery } from "./surface-query";
import { Contacts } from "./shade";
import { lanternPond } from "./lantern-pond";
import * as T from "three";
import { StreetLighting, lighting, sea, setDaylight, skyDome, surfaces } from "./light";
import {
  lake,
  splashCourt,
  domePools,
  rookery,
  yachtPond,
  lagoon,
  clamp,
  height,
  sheltered,
  signalHeight,
  canalBridges,
  footbridgeDistance,
  tower,
  dist,
} from "./map";
import { Kit, primaryLayer } from "./kit";

const screen = `
varying vec2 tc;
void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const filter = `
uniform sampler2D image;
uniform vec2 stepSize;
uniform float extract;
varying vec2 tc;
vec3 tap(vec2 p){
  vec3 c=texture2D(image,tc+p*stepSize).rgb;
  return c*mix(1.,smoothstep(.641,.915,max(max(c.r,c.g),c.b)),extract);
}
void main(){
  vec3 c=tap(vec2(0.))*.25;
  c+=(tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)))*.125;
  c+=(tap(vec2(-2.,0.))+tap(vec2(2.,0.))+tap(vec2(0.,-2.))+tap(vec2(0.,2.)))*.0625;
  gl_FragColor=vec4(c,1.);
}`;
const finish = `
uniform sampler2D image,depthImage,blurSmall,blurLarge;
uniform vec2 pixel,clip,lens;
uniform vec3 sunPos;
uniform float dark,dusk,wet,clock,quality,focusDepth;
varying vec2 tc;
float hash(vec2 p){return fract(52.982*.999*fract(dot(p,vec2(.06711056,.00583715))));}
float value(vec3 c){return dot(c,vec3(.299,.587,.114));}
float z(vec2 uv){return clip.x/(1.-texture2D(depthImage,uv).r*clip.y);}
vec3 relative(vec2 coord,float d){
  return vec3((2.*coord-1.)*lens,-1.)*d;
}
vec3 basis(vec2 dp,vec3 origin){
  vec3 negative=origin-relative(tc-dp,z(tc-dp));
  vec3 positive=relative(tc+dp,z(tc+dp))-origin;
  return abs(negative.z)<abs(positive.z)?negative:positive;
}
float cavity(float depth,float noise){
  vec3 center=relative(tc,depth);
  vec3 normal=normalize(cross(basis(vec2(pixel.x,0.),center),basis(vec2(0.,pixel.y),center)));
  float rad=clamp(.372/(lens.y*depth),pixel.y*4.,.128);
  vec2 screen=rad*vec2(pixel.x/pixel.y,1.);
  float occlusion=.0;
  float a=noise*6.283185;
  vec2 dir=vec2(cos(a),sin(a));
  for(int i=0;i<16;i++){
    float f=(float(i)+.921)*.0625;
    vec2 offset=round(dir*(.062+.938*f*f)*screen/pixel)*pixel;
    vec2 coord=tc+offset;
    vec3 delta=relative(coord,z(coord))-center;
    float len=dot(delta,delta)+.000031;
    float cosTheta=max(.0,(dot(normal,delta)-.003)*inversesqrt(len)-.068);
    occlusion+=cosTheta*max(.0,1.-len*.743);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  return min(.491,occlusion*.086)*(1.-smoothstep(29.,68.,depth));
}
vec3 smoothColor(vec2 uv){
  vec3 c=texture2D(image,uv).rgb;
  float nw=value(texture2D(image,uv-pixel).rgb);
  float ne=value(texture2D(image,uv+pixel*vec2(1.,-1.)).rgb);
  float sw=value(texture2D(image,uv+pixel*vec2(-1.,1.)).rgb);
  float se=value(texture2D(image,uv+pixel).rgb);
  float low=min(value(c),min(min(nw,ne),min(sw,se)));
  float high=max(value(c),max(max(nw,ne),max(sw,se)));
  if(high-low<.058)return c;
  vec2 line=vec2(sw+se-nw-ne,nw+sw-ne-se);
  float bias=max((sw+nw+ne+se)*.04,.008);
  vec2 dir=clamp(line/(min(abs(line.x),abs(line.y))+bias),-4.,4.)*pixel;
  vec3 edges=(texture2D(image,uv+dir*.17).rgb+texture2D(image,uv-dir*.17).rgb)*.5;
  vec3 fine=edges*.5+.25*(texture2D(image,uv+dir*.49).rgb+texture2D(image,uv-dir*.49).rgb);
  float l=value(fine);
  return mix(c,l>high||l<low?edges:fine,.87);
}
float square(float f){return f*f;}
vec3 lensBlur(vec3 center,float d,float noise){
  float coc=clamp((abs(1.-focusDepth/d)-.217)*1.481,0.,1.);
  if(coc<.021)return center;
  vec2 scale=vec2(pixel.x/pixel.y,1.)*coc*.024;
  float a=noise*6.28318;
  vec2 dir=vec2(cos(a),sin(a));
  vec3 rgb=center*center;
  float weights=1.;
  const mat2 golden=mat2(-.737369,.67549,-.67549,-.737369);
  for(int i=0;i<28;i++){
    float r=sqrt((float(i)+.5)/28.);
    vec2 uv=tc+dir*r*scale;
    float distance=z(uv);
    float aperture=(abs(1.-focusDepth/distance)-.198)*1.583;
    float gate=mix(smoothstep(r*coc-.2,r*coc,aperture),1.,smoothstep(d*.93,d,distance));
    vec3 color=texture2D(image,uv).rgb/.72;
    float weight=gate*(1.+2.149*smoothstep(.742,1.228,value(color)));
    rgb+=color*color*weight;
    weights+=weight;
    dir=golden*dir;
  }
  return mix(center,sqrt(rgb/weights),smoothstep(.02,.25,coc));
}
void main(){
  vec3 color=smoothColor(tc)/.72;
  float d=z(tc);
  float noise=hash(gl_FragCoord.xy);
  if(quality>.0&&d<68.){
    float shade=cavity(d,noise);
    color*=1.-vec3(1.,.972,.814)*shade;
  }
  if(focusDepth>.0)color=lensBlur(color,d,noise);
  vec3 bloom=texture2D(blurSmall,tc).rgb*.076+texture2D(blurLarge,tc).rgb*.254;
  color+=bloom*mix(.51,1.23,dark);
  if(sunPos.z>0.&&dark<.9){
    vec2 q=tc-sunPos.xy;
    vec2 axis=tc-.5;
    float vis=0.;
    for(int j=0;j<5;j++){
      float angle=float(j)*1.256;
      vec2 dir=vec2(cos(angle),sin(angle));
      vis+=step(.99996,texture2D(depthImage,sunPos.xy+dir*.009).r)*.2;
    }
    float rim=max(abs(sunPos.x-.5),abs(sunPos.y-.5));
    vis*=1.-smoothstep(.42,.56,rim);
    float glare=exp(-length(q)*4.)*.114+exp(-abs(q.y)*125.-abs(q.x)*6.)*.116;
    float streak=.0;
    for(int i=0;i<8;i++){
      vec2 sp=mix(tc,sunPos.xy,(float(i)+noise)*.105);
      streak+=step(.99996,texture2D(depthImage,sp).r);
    }
    color+=vec3(1.,.676,.292)*(1.-dark)*(1.-wet*.67)*(vis*glare+.007*streak*exp(-length(q)*3.));
    vec2 g=axis+(sunPos.xy-.5)*.69;
    g.x*=pixel.y/pixel.x;
    color+=vis*vec3(.103,.056,.125)*(1.-smoothstep(.045,.055,length(g)));
  }
  if(wet>.001){
    vec2 p=tc*vec2(92.,5.);
    p.x-=p.y*.96;
    float layer=0.;
    for(int i=0;i<2;i++){
      float s=hash(vec2(floor(p.x),float(i)));
      float line=abs(fract(p.x)-.5);
      float y=fract(p.y+clock*(1.95+s*2.8)+s*72.);
      layer+=(1.-smoothstep(.0,.22,line))*(1.-smoothstep(.0,.17,y))*step(.52,s);
      p*=1.65;
    }
    color+=wet*layer*.157;
  }
  color=mix(vec3(value(color)),color,1.096);
  color=(color-.44)*1.045+.44;
  color+=vec3(.012,.004,.037)*(1.-smoothstep(.0,.72,color.g));
  color*=1.-.163*smoothstep(.18,.75,length(tc-.5));
  color=min(color,vec3(.82))+.197*(1.-exp(-max(vec3(0.),color-.82)*4.75));
  color+=.012*(noise-.5);
  gl_FragColor=vec4(color,1.);
}`;
const makeBuffer = (w: number, h: number, depth: boolean) => {
  const buffer = new T.WebGLRenderTarget(w, h, { depthBuffer: depth });
  if (depth) buffer.depthTexture = new T.DepthTexture(w, h);
  return buffer;
};
export class View {
  storage?: MeshStorage = new MeshStorage();
  diving = false;
  reefDepth?: T.ShaderMaterial;
  concert = false;
  club = false;
  readonly renderer: T.WebGLRenderer;
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(56, 1, 0.085, 1600);
  lamps = new StreetLighting();
  light = lighting(this.lamps);
  contacts = new Contacts(this.scene, this.light.reflected);
  material = surfaces(this.light);
  private sky = skyDome(this.light);
  private ocean = sea(this.light);
  private skyline = new T.WebGLCubeRenderTarget(288, {
    generateMipmaps: false,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  });
  private panorama = new T.CubeCamera(0.647, 164, this.skyline);
  private probePos = new T.Vector3(0, 800, 0);
  private probeTime = -100;
  private probeSide = 0;
  private sunView = new T.OrthographicCamera(-79, 79, 79, -79, 0.5, 414);
  private waterView = new T.PerspectiveCamera();
  private rearView = new T.PerspectiveCamera(39, 2.67, 0.163, 1600);
  private rearActive = false;
  rear = makeBuffer(528, 198, true);
  private depthMaterial = new T.ShaderMaterial({
    uniforms: { leaves: this.light.leaves, time: this.light.time, wet: this.light.wet },
    colorWrite: false,
    side: T.DoubleSide,
    vertexShader: `attribute vec4 tint;
    varying vec2 coords;
    varying highp float materialId;
    uniform float time,wet;
    ${fronds}
    ${gait}
    void main(){
      vec4 p=vec4(position,1.);
      vec3 ignored=normal;
      stride(tint.a,time,p.xyz,ignored);
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;
      if(tint.a==242.||tint.a==243.)p.xyz+=wind(p.xyz,time,wet)*(tint.a==242.?.764:fract(uv.x)*1.219);
      materialId=tint.a;coords=uv;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader: `varying vec2 coords;
    varying highp float materialId;
    ${leafPattern}
    void main(){
      int kind=int(materialId+.5);
      if(kind==242||kind==243){
        if(branch(coords,kind).a<.537)discard;
      }
      gl_FragColor=vec4(1.);
    }`,
  });
  private shadows = makeBuffer(2048, 2048, true);
  private farShadows = makeBuffer(2048, 2048, true);
  private reflected = makeBuffer(600, 300, true);
  private street = makeBuffer(600, 300, true);
  private sceneBuffer = makeBuffer(1, 1, true);
  private small = makeBuffer(1, 1, false);
  private medium = makeBuffer(1, 1, false);
  private large = makeBuffer(1, 1, false);
  private postScene = new T.Scene();
  private postView = new T.Camera();
  private blur = new T.ShaderMaterial({
    vertexShader: screen,
    fragmentShader: filter,
    uniforms: {
      stepSize: { value: new T.Vector2() },
      extract: { value: 0 },
      image: { value: this.sceneBuffer.texture },
    },
  });
  private final = new T.ShaderMaterial({
    vertexShader: screen,
    fragmentShader: finish,
    uniforms: {
      image: { value: this.sceneBuffer.texture },
      depthImage: { value: this.sceneBuffer.depthTexture },
      blurSmall: { value: this.small.texture },
      blurLarge: { value: this.large.texture },
      clip: { value: new T.Vector2(0.085, 0.999946875) },
      pixel: { value: new T.Vector2() },
      clock: this.light.time,
      sunPos: { value: new T.Vector3() },
      dark: this.light.dark,
      dusk: this.light.dusk,
      wet: { value: 0 },
      quality: { value: 1 },
      focusDepth: { value: 0 },
      lens: { value: new T.Vector2() },
    },
  });
  private quad = new T.Mesh(new T.PlaneGeometry(2, 2), this.blur);
  private frame = 0;
  private ratio = 1;
  private height = 0;
  private width = 0;
  private lastShadow = new T.Vector3(0, 500, 0);
  private lastSun = new T.Vector3();
  private farPosition = new T.Vector3(0, 500, 0);
  private farSun = new T.Vector3();
  private lastLake = false;
  private lastSurface = new T.Vector3(0, 500, 0);
  private surfaceGaze = new T.Quaternion();
  private lastReflect = new T.Vector3(0, 500, 0);
  private nearSea: SurfaceQuery;
  private farSea: SurfaceQuery;
  private lastGaze = new T.Quaternion();
  low = false;
  set focusDepth(value: number) {
    this.final.uniforms.focusDepth.value = value;
  }
  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new T.WebGLRenderer({
      canvas,
      powerPreference: "high-performance",
      alpha: false,
      antialias: false,
    });
    this.renderer.info.autoReset = false;
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    this.nearSea = new SurfaceQuery(gl, this.ocean, this.camera);
    this.farSea = new SurfaceQuery(gl, this.ocean.distant, this.camera);
    this.scene.matrixWorldAutoUpdate = false;
    this.scene.add(this.sky, this.ocean);
    this.sunView.layers.set(1);
    this.quad.frustumCulled = false;
    this.postScene.add(this.quad);
    for (const target of [this.shadows, this.farShadows]) {
      target.texture.format = T.RedFormat;
      const depth = target.depthTexture!;
      depth.compareFunction = T.LessEqualCompare;
      depth.minFilter = depth.magFilter = T.LinearFilter;
    }
    this.panorama.coordinateSystem = T.WebGLCoordinateSystem;
    this.panorama.updateCoordinateSystem();
    this.panorama.layers.enable(mirrorLayer);
    this.light.shadowImage.value = this.shadows.depthTexture;
    this.light.farShadow.value = this.farShadows.depthTexture;
    this.light.oceanImage.value = this.reflected.texture;
  }
  prepareSkyline() {
    const r = this.renderer;
    const materials = [this.material, this.depthMaterial];
    const face = new T.Mesh(this.quad.geometry, [...materials, this.blur]);
    const group = new T.InstancedMesh(this.quad.geometry, materials, 1);
    r.setRenderTarget(this.small);
    this.scene.add(face, group);
    r.compile(this.scene, this.camera);
    this.scene.remove(face, group);
    group.dispose();
    r.setRenderTarget(null);
  }
  prepareSigns() {
    this.light.prints.value = atlas(this.renderer);
  }
  prepareWindows() {
    this.light.roomImage.value = interiors(this.renderer);
  }
  prepareStreets() {
    this.light.leaves.value = leafTexture();
    for (const { value } of [
      this.light.skyImage,
      this.light.roadImage,
      this.light.noiseImage,
      this.light.leaves,
      this.light.breakers,
      this.light.pavement,
    ]) {
      if (value.image) this.renderer.initTexture(value);
    }
    const sheet = this.light.leaves.value.image as HTMLCanvasElement;
    sheet.width = sheet.height = 0;
  }
  resize(w: number, h: number, ratio = this.ratio) {
    const low = ratio < 0.81;
    let s = Math.min(window.devicePixelRatio, 1.8, Math.sqrt(2280000 / (w * h))) * ratio;
    if (low) s = Math.min(s, Math.sqrt(920000 / (w * h)));
    const W = Math.round(w * s),
      H = Math.round(h * s);
    if (
      w === this.width &&
      h === this.height &&
      ratio === this.ratio &&
      W === this.sceneBuffer.width &&
      H === this.sceneBuffer.height
    )
      return;
    this.width = w;
    this.height = h;
    this.ratio = ratio;
    this.low = low;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(W, H, false);
    this.sceneBuffer.setSize(W, H);
    this.reflected.setSize(Math.ceil(W * 0.48), Math.ceil(H * 0.48));
    this.street.setSize(Math.ceil(W * 0.39), Math.ceil(H * 0.39));
    this.small.setSize(Math.ceil(W / 3), Math.ceil(H / 3));
    this.medium.setSize(Math.ceil(W / 8), Math.ceil(H / 8));
    this.large.setSize(Math.ceil(W / 16), Math.ceil(H / 16));
    this.final.uniforms.pixel.value.set(1 / W, 1 / H);
    this.final.uniforms.quality.value = this.low ? 0 : 1;
    this.lastReflect.y = this.lastSurface.y = 500;
    this.lastShadow.y = this.farPosition.y = 500;
    this.light.farShadow.value = (this.low ? this.shadows : this.farShadows).depthTexture;
    this.light.farStrength.value = this.low ? 0 : 1;
    this.farShadows.setSize(this.low ? 1 : 2048, this.low ? 1 : 2048);
    this.shadows.setSize(this.low ? 1024 : 2048, this.low ? 1024 : 2048);
    this.light.shadowStep.value = 1 / this.shadows.width;
  }
  resolution(scale: number) {
    this.resize(this.width, this.height, clamp(scale, 0.56, 1.25));
  }
  storageFor(kit: Kit) {
    return kit.vertexCount >= 512 ? this.storage : undefined;
  }
  mesh(k: Kit, parent: T.Object3D = this.scene) {
    const storage = this.storageFor(k);
    const m = k.mesh(this.material, !!storage);
    storage?.defer(m.geometry);
    parent.add(m);
    return m;
  }
  private aim = new T.Vector3();
  private lightMap() {
    const position = this.camera.position;
    const sun = this.light.lightDir.value;
    const above = position.y - height(position.x, position.z);
    const overview = clamp((above - 17) / 104);
    const delta = position.distanceTo(this.lastShadow);
    const gap = clamp((above - 47) / 96);
    const cadence = (this.low ? 5 : 3) + Math.round(gap * 4);
    if (
      !this.low &&
      (this.frame % 21 === 5 ||
        this.farPosition.distanceToSquared(position) > (8 + gap * 15) ** 2 ||
        this.farSun.distanceToSquared(sun) > 0.000121)
    ) {
      this.farPosition.copy(position);
      this.farSun.copy(sun);
      const extent = 207 + overview * (241 + 0.75 * Math.max(0, above));
      this.light.farScale.value = extent / 207;
      this.cast(
        this.farShadows,
        this.light.farVP.value,
        extent,
        355 + overview * 563,
        overview,
        0.137 + 0.36 * overview,
      );
    }
    if (this.frame % cadence !== 0 && delta < 1.81 + gap * 5.9 && this.lastSun.distanceTo(sun) < 0.015) return;
    this.lastShadow.copy(position);
    this.lastSun.copy(sun);
    const extent = (this.low ? 84 : 47) + overview * ((this.low ? 151 : 82) + 0.695 * Math.max(0, above));
    this.light.shadowScale.value = (extent / 47) * (this.low ? 2 : 1);
    this.cast(
      this.shadows,
      this.light.shadowVP.value,
      extent,
      190 + overview * 576,
      overview,
      0.139 + overview * 0.513,
    );
  }
  private cast(
    target: T.WebGLRenderTarget,
    vp: T.Matrix4,
    extent: number,
    reach: number,
    overview: number,
    ahead: number,
  ) {
    const cam = this.sunView;
    const position = this.camera.position;
    const above = position.y - height(position.x, position.z);
    cam.left = cam.bottom = -extent;
    cam.right = cam.top = extent;
    cam.far = reach * 2 + 34;
    cam.updateProjectionMatrix();
    const aim = this.camera
      .getWorldDirection(this.aim)
      .multiplyScalar(ahead * extent)
      .add(position);
    aim.y = position.y - overview * (above - 12);
    cam.position.copy(aim).addScaledVector(this.light.lightDir.value, reach);
    cam.lookAt(aim);
    cam.updateMatrixWorld();
    const center = aim.set(0, 0, 0).project(cam);
    const size = target.width / 2;
    cam.translateX((center.x - Math.round(center.x * size) / size) * extent);
    cam.translateY((center.y - Math.round(center.y * size) / size) * extent);
    cam.updateMatrixWorld();
    vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    this.projectShadow(target);
  }
  private stageShadow() {
    const cam = this.sunView;
    cam.layers.set(3);
    cam.left = cam.bottom = -13;
    cam.right = cam.top = 13;
    cam.far = 67;
    cam.updateProjectionMatrix();
    const center = this.club ? jazzOrigin : stageCenter;
    this.aim.set(center.x, center.y + 1, center.z);
    cam.position.copy(this.aim).addScaledVector(this.light.lightDir.value, 31);
    cam.lookAt(this.aim);
    cam.updateMatrixWorld();
    this.light.shadowVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    this.projectShadow(this.shadows);
    cam.layers.set(1);
    this.lastShadow.y = 500;
  }
  private projectShadow(target: T.WebGLRenderTarget) {
    const cam = this.sunView;
    this.scene.overrideMaterial = this.diving && this.reefDepth ? this.reefDepth : this.depthMaterial;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, cam);
    this.scene.overrideMaterial = null;
  }
  private mirror(plane: number, target: T.WebGLRenderTarget, matrix: T.Matrix4) {
    const water = this.waterView,
      cam = this.camera;
    water.copy(cam);
    water.layers.enable(mirrorLayer);
    water.position.y = 2 * plane - cam.position.y;
    const ray = cam.getWorldDirection(new T.Vector3());
    ray.y = -ray.y;
    water.up.set(0, 1, 0).applyQuaternion(cam.quaternion);
    water.up.y *= -1;
    water.lookAt(ray.add(water.position));
    water.updateMatrixWorld();
    matrix.multiplyMatrices(water.projectionMatrix, water.matrixWorldInverse);
    this.ocean.visible = false;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, water);
    this.ocean.visible = true;
  }
  private surroundings() {
    const u = this.light,
      pos = this.camera.position;
    if (this.low || pos.y - height(pos.x, pos.z) > 38) {
      u.glassProbe.value.w = 0;
      return;
    }
    const moved = pos.distanceToSquared(this.probePos);
    const refresh = moved > 51 || Math.abs(u.hour.value - this.probeTime) > 0.45 || !u.glassProbe.value.w;
    if (!refresh && this.frame % 3 !== 1 && moved < 0.237) return;
    this.panorama.position.copy(pos);
    this.panorama.position.y += 0.51;
    this.panorama.updateMatrixWorld();
    u.reflected.value = 4;
    u.glassProbe.value.w = 0;
    u.cityImage.value = null;
    const order = [0, 5, 1, 4, 2, 3];
    const faces = refresh ? 6 : 1;
    for (let i = 0; i < faces; i++) {
      const face = order[this.probeSide];
      this.probeSide = (this.probeSide + 1) % 6;
      this.renderer.setRenderTarget(this.skyline, face);
      this.renderer.render(this.scene, this.panorama.children[face] as T.Camera);
    }
    this.probePos.copy(pos);
    this.probeTime = u.hour.value;
    u.cityImage.value = this.skyline.texture;
    u.glassProbe.value.set(pos.x, pos.y + 0.51, pos.z, 1);
    u.reflected.value = 0;
  }
  private reflection() {
    const cam = this.camera,
      u = this.light,
      pos = cam.position;
    const water = this.nearSea.read(this.frame % 2 === 0);
    const horizon = this.farSea.read(this.frame % 4 === 1);
    const lakeView = pos.z < -989 && Math.abs(pos.x - lake.x) < 880 && pos.y > lake.level - 0.2;
    const inGarden = Math.abs(pos.x - tropics.x) < 96 && Math.abs(pos.z - tropics.z) < 111 && pos.y < 49;
    const skipOcean = inGarden || (lakeView && Math.abs(pos.x - lake.x) < 492 && pos.y < 72);
    const nearWater =
      Math.abs(pos.x - 37) < 138 ||
      Math.abs(pos.z) > 255 ||
      (pos.x > 0 && pos.z > -40) ||
      Math.abs(pos.x) > 310 ||
      pos.y > 30;
    const move = pos.distanceToSquared(this.lastReflect);
    const changed = this.lastGaze.angleTo(cam.quaternion);
    if (
      !skipOcean &&
      (water || horizon || move >= 99 || changed >= 0.245) &&
      (water
        ? this.frame % (this.low ? 4 : 2) === 1 || move >= 2 || changed >= 0.027
        : this.frame % (this.low ? 18 : 12) === 11 || move >= 9 || changed >= 0.049) &&
      (nearWater || move >= 169 || changed >= 0.16)
    ) {
      this.lastReflect.copy(pos);
      this.lastGaze.copy(cam.quaternion);
      u.reflected.value = 1;
      this.mirror(this.ocean.position.y, this.reflected, u.oceanVP.value);
    }
    const pool =
      dist(pos, splashCourt) < 55 ||
      dist(pos, rookery) < 57 ||
      (pos.z > 970 && pos.z < 1142 && domePools.some((point) => dist(point, pos) < 52)) ||
      dist(pos, yachtPond) < 48 ||
      dist(pos, lanternPond) < 54 ||
      (Math.abs(pos.x - 2764) < 109 && Math.abs(pos.z - 1296) < 86) ||
      (Math.abs(pos.x - 1832) < 184 && Math.abs(pos.z + 1227) < 71) ||
      (Math.abs(pos.x - 1509) < 88 && Math.abs(pos.z + 70) < 91) ||
      (Math.abs(pos.x - mariner.x) < 97 && Math.abs(pos.z - mariner.z - 27) < 90) ||
      (Math.abs(pos.x - lagoon.x) < 78 && Math.abs(pos.z - lagoon.z) < 71) ||
      (Math.abs(pos.x - opera.x) < 97 && Math.abs(pos.z - opera.z - 68) < 63) ||
      (Math.abs(pos.x - tropics.x) < 91 && Math.abs(pos.z - tropics.z) < 102) ||
      (Math.abs(pos.x - keep.x) < 118 && Math.abs(pos.z - keep.z) < 132) ||
      (Math.abs(pos.x - crownTower.x) < 86 && Math.abs(pos.z - crownTower.z - 89) < 103);
    const gloss = !this.low && pos.x > -266 && pos.y < 28 ? (pool ? 1 : u.wet.value) : 0;
    const fallsView =
      !this.low && pos.y > basin.y && pos.y < 117 && Math.abs(pos.z - basin.z) < 102 && Math.abs(pos.x - basin.x) < 91;
    const cliffView =
      !this.low &&
      pos.y > bluePool.y &&
      pos.y < 167 &&
      Math.abs(pos.z - bluePool.z) < 96 &&
      Math.abs(pos.x - bluePool.x) < 100;
    const plane = cliffView ? bluePool.y : fallsView ? basin.y : 0.016;
    const reflectLake = lakeView && (Math.abs(pos.x - lake.x) < 432 || pos.y > 78);
    if (
      (gloss > 0.01 || reflectLake || fallsView || cliffView) &&
      (this.frame % (this.low ? 4 : 2) === 0 ||
        plane !== u.streetLevel.value ||
        reflectLake !== this.lastLake ||
        (!reflectLake && u.streetGloss.value === 0) ||
        pos.distanceToSquared(this.lastSurface) > 9 ||
        this.surfaceGaze.angleTo(cam.quaternion) > 0.04)
    ) {
      this.lastSurface.copy(pos);
      this.surfaceGaze.copy(cam.quaternion);
      this.lastLake = reflectLake;
      u.streetLevel.value = plane;
      u.reflected.value = reflectLake ? 3 : 2;
      u.streetImage.value = null;
      this.mirror(reflectLake ? lake.level : plane, this.street, u.streetVP.value);
      u.streetImage.value = this.street.texture;
    }
    u.reflected.value = 0;
    u.streetGloss.value = reflectLake ? -1 : fallsView || cliffView ? 1 : gloss > 0.01 ? gloss : 0;
  }
  private deckShift = 0;
  musicStand(inClub: boolean, playing: boolean, dt: number) {
    const c = this.camera;
    if (!inClub) {
      if (this.deckShift) c.clearViewOffset();
      this.deckShift = 0;
      return;
    }
    const target = playing ? 1 : 0;
    this.deckShift += (target - this.deckShift) * (1 - Math.exp(-dt * 12));
    if (Math.abs(this.deckShift - target) < 0.002) this.deckShift = target;
    if (!this.deckShift) {
      if (c.view?.enabled) c.clearViewOffset();
      return;
    }
    const w = this.width,
      h = this.height;
    const bottom = (w <= 660 || w <= h) && h > 500;
    const dx = bottom ? 0 : Math.min(139, w * 0.134);
    const dy = bottom ? 0.5 * (0.23 * h + 97) : 0;
    c.setViewOffset(w, h, dx * this.deckShift, dy * this.deckShift, w, h);
  }
  inCabin = false;
  draw(time: number, hour: number, vehicle?: T.Group, yaw = 0) {
    const u = this.light;
    setDaylight(u, hour, time);
    const eye = this.camera.position;
    this.final.uniforms.clip.value.set(this.camera.near, 1 - this.camera.near / this.camera.far);
    const tangent = 1 / this.camera.projectionMatrix.elements[5];
    this.final.uniforms.lens.value.set(tangent * this.camera.aspect, tangent);
    const under =
      this.inCabin ||
      inCoastLift(eye, eye.y) ||
      (eye.y > controlDeck.level && eye.y < controlDeck.level + 5.13 && dist(controlDeck, eye) < 6.51) ||
      (eye.y > 105.52 && eye.y < 110.11 && dist(tower, eye) < 10.39) ||
      (sheltered(eye) && eye.y < height(eye.x, eye.z) + signalHeight(eye.x, eye.z) + 6.64) ||
      (eye.y < 12.89 && inComet(eye)) ||
      (eye.y < 23.712 && Math.abs(eye.x - foundry.x) < foundry.span && Math.abs(eye.z - foundry.z) < foundry.length) ||
      (eye.x > 12 &&
        eye.x < 62 &&
        eye.y < 1.85 &&
        (footbridgeDistance(eye.z) < 4 || canalBridges.some((z) => Math.abs(eye.z - z) < 9)));
    this.final.uniforms.wet.value = u.wet.value * (under ? 0.106 : 1);
    this.camera.updateMatrixWorld();
    this.scene.updateMatrixWorld();
    this.renderer.info.reset();
    if (this.diving) {
      this.camera.layers.set(4);
      this.final.uniforms.wet.value = 0;
      u.lightDir.value.set(...reefLight).normalize();
      this.sunView.layers.set(5);
      this.cast(this.shadows, u.shadowVP.value, 22.35, 85, 0, 0.435);
      this.sunView.layers.set(1);
      this.lastShadow.y = 500;
    } else if (this.concert) {
      this.final.uniforms.wet.value = 0;
      this.camera.layers.set(2);
      u.lightDir.value.set(-0.332, 0.721, 0.643).normalize();
      u.dark.value = 0.82;
      this.stageShadow();
    } else {
      this.camera.layers.set(0);
      this.lightMap();
      this.reflection();
      this.surroundings();
      this.camera.layers.enable(primaryLayer);
    }
    const r = this.renderer;
    if (vehicle && (!this.rearActive || this.frame % (this.low ? 4 : 2) === 0)) {
      this.rearView.position.copy(this.camera.position);
      this.rearView.rotation.set(-0.092 - vehicle.rotation.x * 0.87, Math.PI - yaw, 0, "YXZ");
      const visible = vehicle.visible;
      vehicle.visible = false;
      r.setRenderTarget(this.rear);
      r.render(this.scene, this.rearView);
      vehicle.visible = visible;
    }
    this.rearActive = !!vehicle;
    r.setRenderTarget(this.sceneBuffer);
    r.render(this.scene, this.camera);
    this.quad.material = this.blur;
    let source = this.sceneBuffer;
    for (const target of [this.small, this.medium, this.large]) {
      const b = this.blur.uniforms;
      b.stepSize.value.set(0.88 / source.width, 0.88 / source.height);
      b.image.value = source.texture;
      b.extract.value = source === this.sceneBuffer ? 1 : 0;
      r.setRenderTarget(target);
      r.render(this.postScene, this.postView);
      source = target;
    }
    const sun = this.final.uniforms.sunPos.value as T.Vector3;
    sun.copy(u.sun.value).multiplyScalar(500).add(this.camera.position).project(this.camera);
    sun.set(0.5 + sun.x * 0.5, 0.5 + sun.y * 0.5, !this.diving && !this.concert && sun.z < 1 ? 1 : -1);
    this.quad.material = this.final;
    r.setRenderTarget(null);
    r.render(this.postScene, this.postView);
    this.frame++;
  }
  releaseTargets() {
    this.lastShadow.y = this.farPosition.y = 500;
    this.lastReflect.y = this.lastSurface.y = 500;
    this.light.glassProbe.value.w = 0;
    this.light.cityImage.value = null;
    this.light.streetImage.value = null;
    this.rearActive = false;
    for (const target of [
      this.sceneBuffer,
      this.shadows,
      this.farShadows,
      this.reflected,
      this.rear,
      this.street,
      this.skyline,
      this.small,
      this.medium,
      this.large,
    ])
      target.dispose();
  }
  dispose() {
    this.nearSea.dispose();
    this.farSea.dispose();
    const materials = new Set<T.Material>([this.material, this.depthMaterial, this.blur, this.final]);
    this.scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.Points) {
        if (o instanceof T.InstancedMesh) o.dispose();
        o.geometry.dispose();
        materials.add(o.material);
      }
    });
    for (const m of materials) m.dispose();
    this.quad.geometry.dispose();
    for (const t of [
      this.light.breakers,
      this.light.noiseImage,
      this.light.leaves,
      this.light.skyImage,
      this.light.roadImage,
      this.light.prints,
      this.light.roomImage,
      this.light.pavement,
      this.light.occlusion,
    ])
      t.value.dispose();
    this.releaseTargets();
    this.renderer.dispose();
  }
}
