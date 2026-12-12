import { optics } from "./optics";
import * as T from "three";
import skyMap from "./sky.webp?url";
import waveMap from "./waves.webp?url";
import atlas from "./clouds.png?url";

export function random(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}

export const lighting = {
  clock: { value: 0 },
  dusk: { value: 0 },
  night: { value: 0 },
  beat: { value: 0 },
  shore: { value: null as T.Texture | null },
  panorama: { value: null as T.Texture | null },
  keyLight: { value: new T.Vector3() },
  shadowTex: { value: null as T.DepthTexture | null },
  shadowMatrix: { value: new T.Matrix4() },
  sun: { value: new T.Vector3() },
};

export const colors = `
uniform float clock, dusk, night, beat;
uniform vec3 sun,keyLight;
uniform mat4 shadowMatrix;
uniform sampler2D shadowTex,panorama;
float sunlight(vec3 pos){
 vec3 p=(shadowMatrix*vec4(pos,1.)).xyz*.5+.5;
 float bound=max(abs(p.x-.5),abs(p.y-.5));
 if(bound>.5)return 1.;
 float lit=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   lit+=step(p.z-.00076,texture2D(shadowTex,p.xy+vec2(float(i),float(j))/1536.).r);
 }
 return mix(lit/9.,1.,smoothstep(.39,.49,bound));
}
vec3 skyLight(vec3 ray,float blur){
 float a=atan(ray.x,-ray.z)-atan(sun.x,-sun.z);
 vec2 st=vec2(a*.159155+.599,asin(clamp(ray.y,.0,1.))*.63662);
 st.y=pow(st.y,.76)*.99;
 return textureLod(panorama,st,blur).rgb;
}
vec3 palette(vec3 a, vec3 b, vec3 c){return mix(mix(a,b,dusk),c,night);}
vec3 fog(vec3 color, vec3 pos){
  vec3 v=pos-cameraPosition;
  float d=length(v);
  vec3 mist=palette(vec3(.60,.758,.854),vec3(.86,.507,.405),vec3(.21,.18,.39));
  float shine=pow(max(0.,dot(normalize(v),sun)),10.);
  mist+=vec3(.29,.203,.134)*shine*(1.-night);
  float f=1.-exp(-d*(.00192+.00065*exp(-abs(pos.y)*.05)));
  return mix(color,mist,f);
}
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`;

const world = `
varying vec3 pos;
varying vec2 vUv;
void main(){
 vUv=uv;
 pos=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;

export function environment(scene: T.Scene) {
  const rng = random(718);
  const lens = optics();
  const waves = new T.TextureLoader().load(waveMap);
  const panorama = new T.TextureLoader().load(skyMap);
  panorama.wrapS = waves.wrapS = waves.wrapT = T.RepeatWrapping;
  lighting.panorama.value = panorama;
  const occlusion = new T.WebGLRenderTarget(1536, 1536);
  occlusion.depthTexture = new T.DepthTexture(1536, 1536);
  lighting.shadowTex.value = occlusion.depthTexture;
  const lightView = new T.OrthographicCamera(-270, 270, 270, -270, 1, 1350);
  lightView.layers.set(2);
  const center = new T.Vector3();
  const depthOnly = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false });
  let shadowAt = Infinity;
  const sky = new T.Mesh(
    new T.SphereGeometry(2500, 48, 32),
    new T.ShaderMaterial({
      uniforms: lighting,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: world,
      fragmentShader:
        colors +
        `
  varying vec3 pos;
  void main(){
   vec3 ray=normalize(pos-cameraPosition);
   float high=max(0.,ray.y);
   vec3 photo=skyLight(ray,0.);
   vec3 day=pow(photo,vec3(2.15,1.42,1.1))*vec3(.788,.868,.95);
   vec3 duskSky=mix(vec3(.98,.47,.2),vec3(.12,.185,.39),smoothstep(.0,.58,high));
   duskSky+=vec3(.35,.28,.3)*smoothstep(.68,.995,photo.g);
   vec3 midnight=mix(vec3(.21,.215,.46),vec3(.004,.012,.055),smoothstep(.0,.55,high));
   vec3 col=palette(day,duskSky,midnight);
   float d=distance(ray,sun);
   col+=palette(vec3(1.,.89,.59),vec3(1.,.50,.14),vec3(.48,.7,1.))*
    (.066*exp(-d*3.)+.27*exp(-d*13.)+.95*exp(-d*54.));
   float r=.014+dusk*.014-night*.006;
   col=mix(col,vec3(1.8,1.66,1.51),1.-smoothstep(r,r+.002,d));
   if(night>0.){
    vec2 stars=ray.xy*380.;
    float s=hash(floor(stars));
    col+=night*step(.981,s)*(1.-smoothstep(0.,.39,length(fract(stars)-.5)))*(.68+.32*sin(clock*3.+s*1234.));
    float a=sin(ray.x*8.+clock*.28)*.07+.3+sin(ray.x*15.)*.03;
    col+=night*vec3(.06,.66,.56)*exp(-abs(high-a)*(high>a?7.:45.))*(.5+.26*sin(ray.x*8.-clock*.64)+.24*noise(vec2(ray.x*135.+clock,1.)));
   }
   gl_FragColor=vec4(col,1.);
  }`,
    }),
  );
  sky.renderOrder = -20;
  scene.add(sky);
  const texture = new T.TextureLoader().load(atlas);
  const materials = Array.from(
    { length: 4 },
    (_, i) =>
      new T.ShaderMaterial({
        uniforms: {
          ...lighting,
          map: { value: texture },
          density: { value: 0.82 },
          tile: { value: new T.Vector2(i % 2, Math.floor(i / 2)) },
        },
        transparent: true,
        depthWrite: false,
        vertexShader: world,
        fragmentShader:
          colors +
          `
   varying vec3 pos;
   varying vec2 vUv;
   uniform vec2 tile; uniform float density;
   uniform sampler2D map;
   void main(){
    vec2 cloud=texture2D(map,(clamp(vUv,.005,.995)+tile)*.5).rg;
    vec3 shade=palette(vec3(.29,.437,.605),vec3(.50,.245,.43),vec3(.105,.102,.28));
    vec3 light=palette(vec3(1.04,.99,.92),vec3(1.24,.866,.536),vec3(.545,.442,.786));
    vec3 c=mix(shade,light,smoothstep(.0,.83,cloud.x+vUv.y*.25));
    float d=distance(normalize(pos-cameraPosition),sun);
    c+=vec3(.45,.31,.19)*exp(-d*4.)*(1.-night);
    float f=smoothstep(0.,1600.,distance(cameraPosition,pos));
    c=mix(c,palette(vec3(.85,.967,1.),vec3(1.,.68,.53),vec3(.33,.26,.56)),f*.46);
    gl_FragColor=vec4(c,cloud.y*density*smoothstep(.04,.18,vUv.y)*smoothstep(.015,.07,min(vUv.x,1.-vUv.x)));
   }`,
      }),
  );
  const quad = new T.PlaneGeometry();
  const clouds = Array.from({ length: 42 }, (_, i) => {
    const group = i % 3;
    const m = new T.Mesh(quad, materials[i % 4]);
    const w = group === 0 ? 1140 : group === 1 ? 645 : 340;
    m.scale.set(w, w * 0.508, 1);
    m.position.set((rng() - 0.5) * w * 4, w * (0.1 + rng() * 0.29), -rng() * 1500);
    scene.add(m);
    return { m, x: m.position.x, z: m.position.z };
  });
  const mist = Array.from({ length: 17 }, (_, i) => {
    const mat = materials[i % 4];
    const mesh = new T.Mesh(
      quad,
      new T.ShaderMaterial({
        vertexShader: mat.vertexShader,
        fragmentShader: mat.fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: { ...mat.uniforms, density: { value: 0.25 } },
      }),
    );

    mesh.scale.set(290, 48, 1);
    const z = 540 + i * 387;
    mesh.position.set((i % 2 ? 1 : -1) * (165 + rng() * 104), 16 + rng() * 60, -z);
    mesh.renderOrder = -3;
    scene.add(mesh);
    return mesh;
  });
  const mirror = new T.WebGLRenderTarget(640, 360, { depthBuffer: true });
  const reflected = new T.PerspectiveCamera();
  const resolution = new T.Vector2();
  const water = new T.Mesh(
    new T.PlaneGeometry(4400, 4400),
    new T.ShaderMaterial({
      uniforms: {
        ...lighting,
        waves: { value: waves },
        reflection: { value: mirror.texture },
        resolution: { value: resolution },
      },
      vertexShader: world,
      fragmentShader:
        colors +
        `
  uniform sampler2D reflection,waves,shore;
  uniform vec2 resolution;
  varying vec3 pos;
  void main(){
   vec3 ray=normalize(pos-cameraPosition);
   vec2 screen=gl_FragCoord.xy/resolution;
   vec2 p=pos.xz;
   float d=length(p-cameraPosition.xz);
   float t=clock;
   vec3 swell=texture2D(waves,p*.011+vec2(.009,.016)*t).rgb-.5;
   vec3 wind=texture2D(waves,p.yx*.028+vec2(-.032,.013)*t+swell.xy*.015).rgb-.5;
   vec3 cap=texture2D(waves,p*.069+vec2(.016,.036)*t+wind.xy*.022).rgb-.5;
   vec3 small=texture2D(waves,p.yx*.18+vec2(-.06,.05)*t+cap.xy*.014).rgb-.5;
   vec2 slope=swell.xy*.24+wind.yx*.26+cap.xy*.17+small.yx*.125;
   vec3 N=normalize(vec3(slope.x,1.,slope.y));
   vec3 R=reflect(ray,N);
   vec2 uv=vec2(screen.x,1.-screen.y)+slope*vec2(.17,.37);
   vec3 ref=texture2D(reflection,clamp(uv,.002,.998)).rgb;
   float f=pow(1.-clamp(dot(N,-ray),0.,1.),4.);
   float shallow=texture2D(shore,vec2((p.x+384.)/768.,(200.-p.y)/8192.)).r;
   float mask=noise(p*.019)*.29+noise(p*.006)*.58;
   float reef=clamp(shallow*.78+mask*.76-.085,0.,1.);
   vec3 abyss=palette(vec3(.008,.158,.243),vec3(.051,.093,.142),vec3(.008,.044,.117));
   vec3 sand=palette(vec3(.039,.68,.61),vec3(.039,.37,.403),vec3(.01,.34,.47));
   vec3 sea=mix(abyss,sand,reef*reef);
   float visible=sunlight(pos+vec3(0,.5,0));
   sea*=.58+visible*.47+swell.z*.13+wind.z*.09;
   sea=mix(sea,ref,.084+.88*f);
   vec3 glint=palette(vec3(1.,.954,.827),vec3(1.,.71,.41),vec3(.28,.74,1.));
   float spec=clamp(dot(sun,R),0.,1.);
   sea+=visible*glint*(.19*pow(spec,22.)+.42*pow(spec,135.)+2.6*pow(spec,1120.));
   float foam=shallow+.042*swell.z+.085*wind.z+.116*cap.z+.115*small.x;
   float surge=foam+.023*sin(52.*foam+clock*2.3);
   float froth=smoothstep(.747,1.03,surge)*(.73+1.4*abs(cap.z)+.65*small.x);
   froth+=smoothstep(.6,.88,surge)*smoothstep(.13,.34,cap.x+small.y)*.67;
   froth+=smoothstep(.52,.77,swell.z+wind.z*.63+cap.z*.7)*.26;
   vec3 white=palette(vec3(.92,1.,1.),vec3(1.,.8,.68),vec3(.13,.72,.92));
   sea=mix(sea,white*(.66+.34*visible),clamp(froth,.0,1.));
   gl_FragColor=vec4(mix(sea,fog(sea,pos),smoothstep(130.,950.,d)),1.);
  }
`,
    }),
  );
  water.rotation.x = -Math.PI / 2;
  scene.add(water);
  return {
    pulse: lens.pulse,
    update(camera: T.PerspectiveCamera, time: number, travel: number, phase: number) {
      lighting.clock.value = time;
      const a = (lighting.dusk.value = T.MathUtils.smoothstep(phase, 18, 43));
      const b = (lighting.night.value = T.MathUtils.smoothstep(phase, 52, 71));
      lighting.sun.value.set(0.54 - 0.42 * a - 0.38 * b, 0.263 - 0.18 * a + 0.2 * b, -1).normalize();
      lighting.keyLight.value.set(0.72 - 0.3 * a - 0.94 * b, 0.84 - 0.48 * a + 0.38 * b, -0.64).normalize();
      sky.position.copy(camera.position);
      water.position.z = camera.position.z;
      for (const m of mist) {
        const d = -m.position.z - travel;
        m.visible = d > 100 && d < 1100;
        if (m.visible)
          m.material.uniforms.density.value =
            0.31 * T.MathUtils.smoothstep(d, 100, 355) * (1 - T.MathUtils.smoothstep(d, 670, 1100));
      }
      for (const { m, x, z } of clouds) {
        const depth = 720 + ((z + 1500 - travel * 0.24 + 15000) % 1500);
        m.position.z = camera.position.z - depth;
        m.position.x = x + Math.sin(time * 0.031) * 33;
        m.renderOrder = -3 - depth * 0.005;
      }
    },
    render(renderer: T.WebGLRenderer, camera: T.PerspectiveCamera) {
      if (Math.abs(camera.position.z - shadowAt) > 11) {
        shadowAt = camera.position.z;
        center.set(0, 42, shadowAt - 142);
        lightView.position.copy(center).addScaledVector(lighting.keyLight.value, 664);
        lightView.lookAt(center);
        lightView.updateMatrixWorld();
        lighting.shadowMatrix.value.multiplyMatrices(lightView.projectionMatrix, lightView.matrixWorldInverse);
        scene.overrideMaterial = depthOnly;
        renderer.setRenderTarget(occlusion);
        renderer.render(scene, lightView);
        scene.overrideMaterial = null;
      }
      renderer.getDrawingBufferSize(resolution);
      reflected.copy(camera);
      reflected.position.y *= -1;
      reflected.rotation.x *= -1;
      reflected.rotation.z *= -1;
      reflected.layers.set(0);
      water.visible = false;
      renderer.setRenderTarget(mirror);
      renderer.render(scene, reflected);
      lens.resize(renderer);
      renderer.setRenderTarget(lens.frame);
      water.visible = true;
      renderer.render(scene, camera);
      lens.finish(renderer, camera, lighting.sun.value, lighting.clock.value, lighting.night.value);
    },
    dispose() {
      waves.dispose();
      panorama.dispose();
      depthOnly.dispose();
      occlusion.dispose();
      lens.dispose();
      mirror.dispose();
      texture.dispose();
    },
  };
}
export function beacon(color: number, size: number, pulse = 0) {
  const mesh = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: {
        ...lighting,
        tint: { value: new T.Color(color).convertLinearToSRGB() },
        diameter: { value: size },
        pulse: { value: pulse },
      },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
    varying vec2 p;
    uniform float diameter;
    void main(){
     p=position.xy*2.;
     vec4 eye=modelViewMatrix*vec4(0.,0.,0.,1.);
     eye.xy+=diameter*position.xy;
     eye.z+=diameter*.09;
     gl_Position=projectionMatrix*eye;
    }`,
      fragmentShader: `
    uniform vec3 tint;
    uniform float dusk,night,clock,pulse;
    varying vec2 p;
    void main(){
     float d=length(p);
     float glow=.44*exp(-d*5.)+.56*exp(-d*16.);
     float flash=pow(max(.0,sin(clock*2.+pulse)),22.);
     float flare=(1.-smoothstep(.0,.032,abs(p.y)))*exp(-abs(p.x)*4.);
     gl_FragColor=vec4(tint,(glow+flare*.39)*(.31+dusk+night*.41+flash));
    }`,
    }),
  );
  mesh.frustumCulled = false;
  return mesh;
}
