import { shallows, shoals } from "./headlands";
import { comet } from "./coast-walk";
import { foundry, elephant, singingEngine, pivot } from "./machine";
import { keep } from "./canal";
import { crownTower } from "./visits";
import { astronomy } from "./astronomy";
import { Fx } from "./kit";
import { jellyWalk } from "./moon-jellies";
import { gait } from "./gait";
import { leafPattern, fronds } from "./leaves";
import { roomShader } from "./interior-light";
import { northExtension } from "./signals";
import { TownShade } from "./shade";
import * as T from "three";
import roadUrl from "./assets/road.webp?url";
import skyUrl from "./assets/sky.webp?url";
import { dice, grid, lake, height, smooth, skyPond, rollerRink, TAU } from "./map";
import { atlasRows, atlasColumns } from "./prints";

function grain() {
  const side = 256;
  const data = new Uint8Array(side * side * 4);
  const rng = dice(923);
  const value = () => 252 * rng();
  const n = Float32Array.from({ length: side * side }, value);
  const sample = (x: number, y: number) => n[(x & 255) + (y & 255) * side];
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      let k = (x + y * side) * 4;
      data[k++] = sample(x, y);
      for (const scale of [2, 8, 32]) {
        const i = Math.floor(x / scale),
          j = Math.floor(y / scale);
        const a = smooth(0, 1, x / scale - i),
          b = smooth(0, 1, y / scale - j);
        data[k++] =
          (sample(i, j) * (1 - a) + sample((i + 1) % (side / scale), j) * a) * (1 - b) +
          (sample(i, (j + 1) % (side / scale)) * (1 - a) +
            sample((i + 1) % (side / scale), (j + 1) % (side / scale)) * a) *
            b;
      }
    }
  }
  const t = new T.DataTexture(data, side, side);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
}
export class StreetLighting {
  shade = new TownShade();
  private size = grid.width / 2;
  private rows = grid.depth / 2;
  private pixels = new Uint8Array(this.size * this.rows * 4);
  texture = new T.DataTexture(this.pixels, this.size, this.rows);
  constructor() {
    this.texture.minFilter = this.texture.magFilter = T.LinearFilter;
    this.texture.onUpdate = () => {
      this.pixels = new Uint8Array(0);
      this.texture.image.data = this.pixels;
    };
    this.texture.needsUpdate = true;
  }
  lamp(x: number, z: number, radius = 14, c = 0xffb16f, power = 0.634) {
    const ox = (x - grid.west - 1) * 0.5,
      oz = (z - grid.north - 1) * 0.5;
    const r = radius * 0.5;
    const cr = c >> 16,
      cg = (c >> 8) & 255,
      cb = c & 255;
    for (let i = Math.ceil(ox - r); i <= ox + r; i++)
      for (let j = Math.ceil(oz - r); j <= oz + r; j++) {
        const d = ((i - ox) ** 2 + (j - oz) ** 2) / (r * r);
        if (d >= 1 || i < 0 || j < 0 || i >= this.size || j >= this.rows) continue;
        const v = power * (1 - d) ** 2;
        const k = (i + j * this.size) * 4;
        this.pixels[k] = Math.min(255, this.pixels[k] + cr * v);
        this.pixels[k + 1] = Math.min(255, this.pixels[k + 1] + cg * v);
        this.pixels[k + 2] = Math.min(255, this.pixels[k + 2] + cb * v);
        this.pixels[k + 3] = Math.min(
          255,
          Math.round(1.55 * (height(2 * i + 1 + grid.west, 2 * j + 1 + grid.north) + 3)),
        );
      }
  }
}
export function lighting(streets: StreetLighting) {
  const reef = new T.DataTexture(shallows, shoals.w, shoals.d, T.RedFormat);
  reef.minFilter = reef.magFilter = T.LinearFilter;
  reef.needsUpdate = true;
  const weather = new T.TextureLoader().load(skyUrl);
  weather.wrapS = T.RepeatWrapping;
  const road = new T.TextureLoader().load(roadUrl);
  road.wrapS = road.wrapT = T.RepeatWrapping;
  road.anisotropy = 8;
  return {
    observatory: { value: 0 },
    rhythm: { value: 0 },
    hour: { value: 17.2 },
    dusk: { value: 1 },
    dark: { value: 0 },
    time: { value: 0 },
    wet: { value: 0 },
    vessels: { value: new Float32Array(16) },
    pressed: { value: new Float32Array(13) },
    hillNotes: { value: new Float32Array(4) },
    wake: { value: new T.Vector4(0, 0, 0, -1) },
    focus: { value: new T.Vector4() },
    bands: { value: new Float32Array(24) },
    sun: { value: new T.Vector3() },
    lightDir: { value: new T.Vector3() },
    breakers: { value: reef },
    skyImage: { value: weather },
    roadImage: { value: road },
    noiseImage: { value: grain() },
    prints: { value: new T.Texture() },
    roomImage: { value: new T.Texture() },
    leaves: { value: new T.Texture() },
    farShadow: { value: null as T.DepthTexture | null },
    farStrength: { value: 1 },
    farVP: { value: new T.Matrix4() },
    farScale: { value: 1 },
    shadowImage: { value: null as T.DepthTexture | null },
    shadowVP: { value: new T.Matrix4() },
    oceanImage: { value: null as T.Texture | null },
    oceanVP: { value: new T.Matrix4() },
    glassProbe: { value: new T.Vector4(0, 0, 0, 0) },
    cityImage: { value: null as T.CubeTexture | null },
    streetImage: { value: null as T.Texture | null },
    streetVP: { value: new T.Matrix4() },
    streetGloss: { value: 0 },
    streetLevel: { value: 0.016 },
    readingLight: { value: new T.Vector4() },
    shadowScale: { value: 1 },
    shadowStep: { value: 1 / 2048 },
    lampAt: { value: new T.Vector3() },
    lampDir: { value: new T.Vector3() },
    occlusion: { value: streets.shade.texture },
    pavement: { value: streets.texture },
    carLights: { value: new Float32Array(24) },
    carParams: { value: new Float32Array(24) },
    lightsOn: { value: 0 },
    reflected: { value: 0 },
  };
}
export type Light = ReturnType<typeof lighting>;
export function setDaylight(u: Light, hour: number, time: number) {
  u.time.value = time;
  u.hour.value = hour;
  const phi = ((hour - 6) * TAU) / 24;
  const elev = Math.sin(phi);
  const az = 0.537 + Math.cos(phi) * 0.2;
  u.dusk.value = 1 - smooth(0.09, 0.68, elev);
  u.dark.value = smooth(0.132, -0.21, elev);
  const lift = 0.84 * elev + 0.045;
  u.sun.value.set(Math.sin(az) * Math.cos(lift), Math.sin(lift), -Math.cos(az) * Math.cos(lift));
  u.lightDir.value
    .copy(u.sun.value)
    .setY(0.36 + 0.65 * Math.max(0, elev))
    .normalize();
}
export const palette = `
uniform float hour,dusk,dark,time,wet;
uniform vec3 sun,lightDir;
uniform sampler2D skyImage,noiseImage;
const float PI=3.14159265;
float sat(float a){return clamp(a,0.,1.);}
float sq(float a){return a*a;}
float swash(float x){
  float edge=x>2000.?1368.8+1.717*sin(x*.048)+.714*sin(x*.115)+.562*cos(x*.249)
    :697.49+2.73*sin(x*.047)+1.481*cos(x*.123)+.628*sin(x*.294);
  return edge+.447*sin(x*.328+time*.31)+1.392*sin(time*1.42+x*.135)-.186;
}
float hash(vec2 p){
  vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
vec3 grade(vec3 a,vec3 b,vec3 c){return mix(mix(a,b,dusk),c,dark);}
vec3 haze(vec3 ray){
  vec3 col=grade(vec3(.676,.856,.95),vec3(.989,.603,.547),vec3(.19,.22,.40));
  float e=max(dot(ray,sun),0.);
  col+=vec3(.135,.123,.063)*pow(e,7.)*(1.-dark);
  return mix(col,vec3(.64,.72,.79)*(1.-dark*.6),wet*.4);
}
vec3 fog(vec3 col,vec3 ray,float depth,float y){
  float high=smoothstep(39.,142.,abs(cameraPosition.y));
  float near=1.-exp(-max(0.,depth-6.)*mix(.00218,.00092,high)*(1.+wet)*(.74+.4*exp(-.018*abs(y))));
  float f=near+(1.-near)*smoothstep(471.+high*544.,1050.+high*530.,depth);
  return mix(col,haze(ray),f);
}
vec3 skyBase(vec3 ray){
  float h=max(ray.y,0.);
  vec3 low=haze(ray);
  vec3 high=grade(vec3(.058,.405,.775),vec3(.198,.275,.625),vec3(.022,.034,.135));
  float front=pow(max(0.,dot(ray,sun)),3.);
  vec3 mid=grade(vec3(.291,.706,.947),mix(vec3(.79,.45,.695),vec3(1.,.682,.49),front),vec3(.104,.134,.34));
  return mix(mix(low,mid,smoothstep(0.,.30,h)),high,smoothstep(.07,.81,h));
}
vec3 sky(vec3 ray){
  vec3 col=skyBase(ray);
  float h=max(0.,ray.y);
  vec2 st=vec2(.5+atan(ray.x,-ray.z)/6.2831853-.147+sin(time*.005)*.026,asin(h)/1.570796);
  vec2 w=ray.xz/max(.081,h);
  vec4 drift=texture2D(noiseImage,w*.037+vec2(.0021,.00065)*time);
  vec2 sweep=w*vec2(.021,.077)+vec2(.00023,-.000022)*time;
  vec4 wisps=texture2D(noiseImage,sweep+vec2(.064,.052)*(drift.ba-.5));
  float curl=smoothstep(.501,.829,dot(wisps.abg,vec3(.514,.352,.134)))*smoothstep(.11,.387,h);
  col+=grade(vec3(.255,.192,.111),vec3(.191,.11,.159),vec3(.027,.021,.06))*curl*(.093+drift.b);
  st+=.00256*(drift.ba-.499)*vec2(.36,1.37)*smoothstep(.0,.238,h);
  vec2 dx=dFdx(st),dy=dFdy(st);
  dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
  vec3 map=textureGrad(skyImage,st,dx,dy).rgb;
  float density=map.b;
  float lit=clamp(mix(map.g,map.r,dusk)/(.017+density),0.,1.);
  float d=distance(ray,sun);
  float glow=exp(-d*3.);
  vec3 dim=grade(vec3(.461,.609,.814),vec3(.398,.29,.535),vec3(.069,.076,.182));
  vec3 bright=grade(vec3(.926,.952,.998),vec3(1.142,.829,.559),vec3(.213,.246,.443));
  float contrast=.283*lit+.717*smoothstep(.081,.959,lit);
  vec3 puff=mix(dim,bright,contrast);
  puff+=grade(vec3(.028,.032,.041),vec3(.161,.061,.017),vec3(.029,.032,.066))*(1.-dusk*.72+contrast*dusk);
  puff+=glow*vec3(.233,.159,.086)*(1.-dark);
  float cover=smoothstep(.001,.948,density)*smoothstep(.0,.151,h);
  float halo=.27*glow+.464*exp(-d*10.)+.796*exp(-d*39.);
  col=mix(col,puff,cover);
  col+=vec3(1.,.64,.26)*halo*(1.-dark)*(1.-.519*cover*(1.-lit));
  float r=.019+dusk*.009;
  col=mix(col,vec3(1.7,1.67,1.25),(1.-smoothstep(r,r+.0017,d))*(1.-dark)*(1.-.697*cover*(1.-lit)));
  if(dark>0.){
    vec2 sp=vec2(.5+atan(ray.x,-ray.z)/6.2831853,asin(h)/1.570796)*vec2(1150.,275.);
    float frag=hash(floor(sp));
    col+=step(.988,frag)*(1.-smoothstep(.0,.4,length(fract(sp)-.5)))*(.53+.28*sin(frag*190.+time*2.))*dark*(1.-density)*smoothstep(.05,.37,h);
    vec3 moon=normalize(vec3(.63,.51,-.51));
    float md=length(ray-moon);
    float light=dark*(1.-.79*cover);
    col+=vec3(.689,.766,1.)*light*(.25*exp(-md*10.)+.23*exp(-md*38.));
    if(md<.034){
      vec3 u=normalize(cross(moon,vec3(0.,1.,0.))),v=cross(u,moon);
      vec2 xy=vec2(dot(ray,u),dot(ray,v))/.031;
      vec4 rock=texture2D(noiseImage,xy*.198);
      float relief=dot(vec3(.264,.273,.463),rock.gba);
      float rim=sqrt(sat(1.-dot(xy,xy)));
      float shift=smoothstep(-.451,.584,.615*xy.x+.14*xy.y+rim*.874);
      float value=.244+shift*(.495+.317*relief)+.146*rim;
      col=mix(col,vec3(1.,.982,.84)*value,light*(1.-smoothstep(.03,.0316,md)));
    }
  }
  return mix(col,vec3(.537,.613,.723)*(1.-dark*.706),wet*.53);
}
`;
const base = `
varying vec3 world;
void main(){
  world=cameraPosition+position;
  vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=q.xyww;
}`;
export function skyDome(u: Light) {
  const sky = new T.Mesh(
    new T.SphereGeometry(1350, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      uniforms: u,
      depthTest: true,
      depthWrite: false,
      vertexShader: base,
      fragmentShader:
        palette +
        astronomy +
        `
      varying vec3 world;
      void main(){
        vec3 dir=normalize(world-cameraPosition);
        vec3 result=sky(dir);
        if(observatory>.001&&dir.y>-.01){
          result=mix(result,cosmos(dir),observatory*smoothstep(.0,.193,dir.y));
        }
        gl_FragColor=vec4(.72*result,1.);
      }`,
    }),
  );
  sky.renderOrder = 4;
  sky.frustumCulled = false;
  return sky;
}
export function sea(u: Light) {
  const surface = new T.PlaneGeometry(144, 144, 96, 96);
  const positions = surface.attributes.position;
  const stretch = (p: number) => (Math.abs(p) < 71 ? p : Math.sign(p) * 2412);
  for (let i = 0; i < positions.count; i++) positions.setXY(i, stretch(positions.getX(i)), stretch(positions.getY(i)));
  const ocean = new T.Mesh(
    surface,
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: `
    uniform float time;
    varying vec3 world,rolling;
    void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      world.xz+=floor(cameraPosition.xz/1.5)*1.5;
      float a=world.x*.171+world.z*.482+time*1.73;
      float b=world.x*(-.71)+world.z*.338+time*2.24;
      float c=.916*world.z+.215*world.x+time*3.11;
      float deep=smoothstep(455.,632.,world.z)*(1.-smoothstep(42.,71.,max(abs(position.x),abs(position.y))));
      float wave=(.11*sin(a)+.061*sin(b)+.037*cos(c))*deep;
      world.y+=wave;
      vec2 slope=.11*cos(a)*vec2(.171,.482)+.061*cos(b)*vec2(-.71,.338)-.037*sin(c)*vec2(.215,.916);
      rolling=vec3(slope*deep,wave);
      if(world.x>3487.&&world.z> -340.&&world.z< -65.){
        float gust=smoothstep(3487.,3498.,world.x)*smoothstep(-340.,-289.,world.z)*(1.-smoothstep(-112.,-65.,world.z));
        float scale=gust*(1.-smoothstep(42.,71.,max(abs(position.x),abs(position.y))));
        float m=.458*(world.x-3488.)+.109*world.z+time*2.218;
        float n=.857*(world.x-3488.)-.168*world.z+time*3.183;
        float crest=.207*sin(m)+.066*cos(n)+.041*sin(2.*m);
        world.y+=scale*crest;
        vec2 tilts=(.207*cos(m)+.082*cos(2.*m))*vec2(.458,.109)-.066*sin(n)*vec2(.857,-.168);
        rolling=vec3(tilts*scale,crest*scale);
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
      fragmentShader:
        palette +
        `
    uniform vec4 wake,vessels[4];
    varying vec3 rolling;
    uniform sampler2D oceanImage,breakers;
    uniform mat4 oceanVP;
    varying vec3 world;
    void main(){
      vec3 eye=world-cameraPosition;
      float depth=length(eye);
      vec3 ray=eye/depth;
      vec2 uv=world.xz;
      vec4 a=texture2D(noiseImage,uv*vec2(.039,.122)+time*.024);
      vec4 b=texture2D(noiseImage,uv*vec2(.017,.067)-time*.011);
      vec2 wave=a.gb-.5+(b.gb-.5)*1.4;
      wave-=rolling.xy*3.28;
      vec4 swell=texture2D(noiseImage,uv*vec2(.0013,.0041)+vec2(0.,time*.0021));
      wave+=(swell.xy-.5)*.74;
      vec3 n=normalize(vec3(wave.x*.134,1.,wave.y*.23));
      vec4 rp=oceanVP*vec4(world,1.);
      vec2 tc=.5+rp.xy/rp.w*.5;
      vec2 delta=wave*vec2(.01,.031);
      vec3 mirror=texture2D(oceanImage,clamp(tc+delta,.003,.997)).rgb/.72;
      vec3 sea=grade(vec3(.015,.62,.692),vec3(.118,.343,.627),vec3(.018,.056,.164));
      float f=pow(1.-sat(-ray.y),3.);
      float over=smoothstep(33.,232.,cameraPosition.y);
      sea+=vec3(.013,.087,.081)*(swell.g-.43);
      vec3 col=mix(sea,mirror,.27+.51*f);
      vec3 reflected=reflect(ray,n);
      float sparkle=pow(max(0.,dot(reflected,sun)),250.);
      col+=vec3(1.05,.82,.51)*(sparkle*.61+smoothstep(.66,.9,sparkle))*(1.-dark);
      float crest=smoothstep(.709,.78,a.b*.45+b.g*.55);
      col+=vec3(.36,.45,.5)*crest*(1.-dark*.73);
      if((world.z>683.&&world.x< -265.&&world.x> -797.)||(world.z>1341.&&world.x>2524.&&world.x<2803.)){
        float front=swash(uv.x);
        float along=uv.y-front;
        float t=1.-smoothstep(1.,35.,along);
        vec3 shallow=grade(vec3(.167,.868,.764),vec3(.558,.626,.801),vec3(.178,.382,.547));
        col=mix(col,shallow,t*(.75-.36*f));
        float edge=along+a.b*.614+b.b*.932-.922;
        float foam=1.-smoothstep(.23,1.97,abs(edge));
        float band=fract((edge+1.68*time)*.119+sin(uv.x*.21)*.134);
        foam+=t*(1.-smoothstep(.01,.18,band))*(.474+a.g);
        col=mix(col,grade(vec3(.987,1.,.95),vec3(1.,.853,.732),vec3(.367,.528,.633)),sat(foam*(.47+.74*a.r)));
      }
      if(world.x>2784.&&abs(world.z)>300.){
        vec2 local=(world.xz-vec2(${shoals.x - 1}.,${shoals.z - 1}.))/vec2(${2 * shoals.w}.,${2 * shoals.d}.);
        float gap=texture2D(breakers,local).r*31.875;
        float scatter=.38*(a.r+b.b)-.293;
        float line=gap+5.1*scatter;
        float bar=1.-smoothstep(.0,22.,line);
        float bubble=smoothstep(.427,.634,.48*a.g+.46*b.b+.16*swell.g);
        float turn=sin(.91*line+time*2.+swell.a*7.);
        float crest=smoothstep(.54,.971,turn+.28*scatter);
        float foam=1.-smoothstep(.02,5.87,line-3.51*bubble);
        foam=foam*(.631+.647*bubble)+.831*bar*bar*crest*(.464+bubble);
        col=mix(col,grade(vec3(.093,.834,.767),vec3(.239,.561,.666),vec3(.082,.233,.331)),.56*bar);
        col=mix(col,grade(vec3(.914,.985,.96),vec3(1.,.887,.791),vec3(.381,.61,.721)),sat(foam));
      }
      if(world.x>3487.&&world.z> -340.&&world.z< -65.&&depth<342.){
        float gust=smoothstep(-340.,-289.,world.z)*(1.-smoothstep(-112.,-65.,world.z))*(1.-smoothstep(126.,342.,depth));
        float m=.458*(world.x-3488.)+.109*world.z+time*2.218;
        float n=.857*(world.x-3488.)-.168*world.z+time*3.183;
        float top=sin(m)+.32*cos(n)+.198*sin(m*2.);
        float noise=.61*a.b+.39*b.r;
        float foam=smoothstep(1.132,1.619,top+noise-.309)*smoothstep(.392,.68,noise);
        float bank=1.-smoothstep(.18,2.667,world.x-3488.-1.47*noise);
        float depthColor=1.-smoothstep(2.,41.,world.x-3488.+3.*top);
        col=mix(col,grade(vec3(.071,.778,.738),vec3(.282,.571,.665),vec3(.087,.293,.398)),.527*gust*depthColor);
        vec3 froth=grade(vec3(.889,.992,.98),vec3(1.,.84,.69),vec3(.346,.47,.704));
        col=mix(col,froth,sat((foam+bank*(noise+.327*top))*gust));
      }
      if(depth<194.){
        float bubbles=0.;
        for(int i=0;i<4;i++){
          vec4 vessel=vessels[i];
          vec2 p=uv-vessel.xy;
          float hull=vessel.w;
          if(hull<.5||dot(p,p)>hull*hull*6.4)continue;
          vec2 dir=vec2(cos(vessel.z),-sin(vessel.z));
          float aft=-dot(p,dir)/hull;
          float side=abs(dot(p,vec2(-dir.y,dir.x)))/hull;
          float line=abs(side-.119-(aft+.159)*.207);
          float wave=1.-smoothstep(.009,.071,line);
          float propeller=(1.-smoothstep(.046,.141+.092*aft,side))*smoothstep(.21,.421,aft);
          float band=smoothstep(-.436,-.163,aft)*(1.-smoothstep(.635,2.14,aft));
          bubbles+=band*(wave+.704*propeller);
        }
        vec3 wash=grade(vec3(.829,1.,1.),vec3(.989,.872,.794),vec3(.319,.466,.728));
        col=mix(col,wash,sat(bubbles*(a.g+b.g-.483)));
      }
      if(wake.w>=0.&&depth<65.){
        vec2 point=world.xz-wake.xy;
        vec2 dir=vec2(sin(wake.z),-cos(wake.z));
        float trail=-dot(point,dir);
        float width=abs(dot(point,vec2(-dir.y,dir.x)));
        float foam=texture2D(noiseImage,world.xz*.087+dir*.12*time).g;
        float edge=.46+max(0.,trail+1.)*.268;
        float v=exp(-abs(width-edge)*mix(5.,1.26,wake.w));
        v+=.748*(1.-smoothstep(0.,edge,width))*smoothstep(.56,1.85,trail);
        float wash=smoothstep(-1.3,-.2,trail)*(1.-smoothstep(.5,2.+17.*wake.w,trail));
        vec3 white=grade(vec3(.94,1.,.994),vec3(.98,.934,.936),vec3(.382,.617,.846));
        col=mix(col,white,sat(v*wash*(.16+.96*wake.w)*(.38+foam*1.27)));
      }
      float air=smoothstep(142.+over*211.,1147.+over*391.,depth);
      float veil=1.-exp(-max(depth-196.,0.)*.000436);
      float weight=mix(air,veil+(1.-veil)*air*.652,over);
      vec3 horizon=mix(haze(ray),sea,.061*over);
      col=mix(col,horizon,weight);
      col=mix(col,haze(ray),smoothstep(1375.,1598.,depth));
      gl_FragColor=vec4(.72*col,1.);
    }`,
    }),
  );
  const near: number[] = [],
    far: number[] = [],
    index = surface.getIndex()!;
  const edge = (j: number) => Math.max(Math.abs(positions.getX(j)), Math.abs(positions.getY(j))) > 71;
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i),
      b = index.getX(i + 1),
      c = index.getX(i + 2);
    (edge(a) || edge(b) || edge(c) ? far : near).push(a, b, c);
  }
  surface.setIndex(near);
  const horizon = new T.BufferGeometry();
  horizon.setAttribute("position", positions);
  horizon.setIndex(far);
  const distant = new T.Mesh(horizon, ocean.material);
  distant.renderOrder = 2;
  distant.frustumCulled = false;
  ocean.add(distant);
  ocean.frustumCulled = false;
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -1.85;
  ocean.renderOrder = 2;
  return Object.assign(ocean, { distant });
}
export function surfaces(u: Light, hero = false) {
  return new T.ShaderMaterial({
    uniforms: { ...u, hero: { value: hero } },
    vertexShader: `
    attribute vec4 tint;
    uniform float pressed[13];
    uniform float time,rhythm,wet;
    ${fronds}
    ${gait}
    varying vec3 world,nrm,albedo;
    varying vec2 coords;
    varying highp float materialId;
    void main(){
      vec3 vertex=position;
      vec3 face=normal;
      if(tint.a>=168.&&tint.a<181.)vertex.y-=.017*pressed[int(tint.a)-168];
      stride(tint.a,time,vertex,face);
      if(tint.a==33.||tint.a==34.){
        float amp=clamp((1.33-position.y)*5.9,0.,1.);
        vertex.y+=amp*(.161*sin(rhythm*12.56637+3.14159*mod(tint.a,2.)-1.5708+position.x*.027)-.012);
      }
      if(tint.a==206.){
        float sway=.211*position.y;
        vertex.x+=sway*(.417*sin(position.y*.827+time*.983+position.z)+.32);
        vertex.z+=sway*.39*sin(position.y*.521+time*.593+position.x);
      }
      if(tint.a==265.||tint.a==266.){
        float bend=smoothstep(.076,.556,-position.x);
        float fin=sin(time*10.38+position.x*12.124);
        vertex.z+=.108*bend*fin;
        face.x-=.732*bend*face.z*fin;
      }
      if(tint.a==277.){
        float pressure=sin(time*3.761+position.x*1.634)+.37*cos(time*7.476+position.x*5.211);
        float back=smoothstep(-1.73,2.472,position.z);
        vertex.y+=.067*back*pressure;
        vertex.z+=.031*back*cos(position.x*4.53+time*6.317);
        face.z+=face.y*back*.077*pressure;
      }
      if(tint.a==286.){
        float n=2.614*position.x+4.79*position.y-1.18*position.z;
        vertex.x+=.216*sin(1.76*time+n)+.334*sin(.861*time+n*3.417);
        vertex.y+=.351*sin(.726*time+n)-.157*sin(.941*time+n*2.493);
        vertex.z+=.129*sin(time*2.218+n);
      }
      if(tint.a==257.){
        float p=time*(.834+uv.x*.521)+uv.y*239.;
        float q=fract(p*.062+uv.y);
        float fall=1.-smoothstep(.89,1.,q);
        vertex.y-=q*12.;
        vertex.x+=2.4*sin(p*1.18)+q*9.68;
        vertex.z+=.8*cos(p*2.21)+q*6.284;
        vertex.y-=10.*(1.-fall);
      }
      if(tint.a==240.){
        float wave=position.x*.244+position.z*.446;
        vertex.x+=.211*sin(time*.781+wave);
        vertex.z+=.147*cos(time*.871+wave);
        vertex.y+=.032*sin(time*2.928+wave);
      }
      if(tint.a==293.||tint.a==294.){
        float flex=sin(13.*uv.y+time*7.541)*.016+sin(21.34*uv.y+time*12.441)*.009;
        vertex.x+=uv.x*uv.x*flex;
        vertex.z+=.78*uv.x*flex;
      }
      if(tint.a==295.){
        float a=position.z*.88+position.x*.473+uv.x*1.76;
        float drift=.58*sin(time*2.93+a)+.19*sin(time*5.74+1.45*a)+.37;
        float side=.36*cos(time*3.18+a+uv.x*1.381);
        vertex.x+=uv.x*drift*.481;
        vertex.z+=uv.x*side*.529;
        vertex.y+=uv.x*.192*(drift*drift+side*side);
      }
      if(tint.a==300.||tint.a==${Fx.tanzaku}.){
        float reach=uv.y;
        float t=time*(2.93+wet*.81)+position.x*.861+position.z*.49-2.739*reach;
        float gust=.537*sin(t)+.347*cos(t*1.914+2.03*uv.x);
        float sway=reach*reach*(.194+.073*wet);
        vertex.x+=sway*(.579*gust+.061);
        vertex.z+=sway*(.962*gust+.156);
        vertex.y+=sway*(.208*gust*gust+.033);
        face.y+=reach*.247*gust*(face.z+.674*face.x);
      }
      if(tint.a==${Fx.koinobori}.) {
        float reach=uv.x;
        float yaw=position.z*.72+position.y*.379;
        float t=time*(3.143+1.247*wet)+yaw;
        float wind=t-reach*6.34;
        float bend=.11+.431*wet;
        float swell=reach*(.64+.36*reach);
        vertex.y+=swell*(.246*cos(wind*.829)+.119*sin(t*1.43-reach*8.733)-.314+.144*wet);
        vertex.z+=swell*(.418*sin(.713*t)+(.307+bend)*sin(wind));
        vertex.x+=.122*swell*(1.-cos(2.0*wind));
        face.x-=swell*(.221*sin(wind*.829)*face.y-.373*cos(wind)*face.z);
      }
      if(tint.a==35.){
        float gust=time*(4.334+1.24*wet)-7.*uv.x+position.y*.43+position.x*.021;
        vertex.z+=uv.x*(.194+.086*wet)*sin(gust);
        vertex.y+=uv.x*(.092*cos(gust*.776)+.173*wet);
      }
      #ifdef USE_INSTANCING
        float unique=instanceMatrix[3].x*.19;
        if(tint.a==${Fx.moonBell}.||tint.a==${Fx.moonSilk}.||tint.a==${Fx.fukinagashi}.){
          vec3 origin=instanceMatrix[3].xyz;
          float age=time*1.432+origin.z*.247+origin.x*1.256;
          float lengthT=max(0.,-position.y-(tint.a==${Fx.fukinagashi}.?2.277:0.));
          float gust=sin(age)*.11+.062*sin(age*1.733);
          float lean=.11+gust+.103*wet;
          vertex.x+=lengthT*lean;
          vertex.z+=lengthT*.081*cos(age*.714);
          vertex.y+=lengthT*lean*lean*.5;
          face.y+=(lean*face.x+.081*cos(age*.714)*face.z);
          if(tint.a==${Fx.moonSilk}.||tint.a==${Fx.fukinagashi}.){
            float reach=uv.y;
            float flare=1.+.149*sin(age*1.671-reach*6.289)*reach;
            vertex.x+=reach*.268*sin(age*1.344+position.z-reach*5.784)+position.x*(flare-1.);
            vertex.z+=reach*.197*cos(age*1.73+position.x-reach*6.463)+position.z*(flare-1.);
            face.y+=.218*reach*cos(age*1.544-4.316*reach)*face.x;
          }
        }
        if(tint.a==253.){
          float wave=sin(time*2.13+unique*3.347+instanceMatrix[3].z*.615);
          vertex.x+=.119*wave*position.y*position.y;
          vertex.z+=.037*sin(unique*11.+time*2.784)*position.y;
        }
        if(tint.a==287.){
          float phase=unique*1.738+instanceMatrix[3].z*.413;
          float amplitude=max(0.,position.y);
          amplitude*=.046*amplitude;
          vertex.x+=amplitude*(sin(phase-time*2.395)+.32*sin(phase*1.54-time*4.114));
          vertex.z+=amplitude*.51*cos(phase*.979-time*3.116);
        }
        if(tint.a==270.){
          float kick=sin(unique*17.213+time*5.143+vertex.x*7.812);
          vertex.z+=kick*(.012+.118*smoothstep(.0,.626,-vertex.x));
        }else if(tint.a==207.||tint.a==209.){
          float flex=sin(position.z*4.51+time*(tint.a==207.?9.1:3.67)+unique);
          vertex.x+=flex*(.019+.391*max(0.,position.z+.02));
          face.z+=.389*flex*face.x;
        }else if(tint.a==208.){
          float wave=time*2.073+unique-abs(position.x)*3.38+position.z*.546;
          vertex.y+=sin(wave)*abs(position.x)*.596;
          face.x-=face.y*sign(position.x)*(.518*sin(wave)-1.63*abs(position.x)*cos(wave));
          vertex.x+=.026*sin(position.z*4.5+time*3.92)*position.z;
        }else if(tint.a==210.||tint.a==211.){
          float pump=sin(3.73*time+unique);
          float lengthT=max(0.,-position.y);
          vertex.y+=.035*pump;
          vertex.xz*=1.+.132*pump;
          vertex.x+=lengthT*.142*sin(position.y*9.+time*3.81+unique);
          vertex.z+=lengthT*.128*cos(position.y*6.+time*4.15);
        }
        if(tint.a==252.||tint.a==253.){
          vec3 place=instanceMatrix[3].xyz;
          float d=distance(cameraPosition,place);
          float fade=smoothstep(14.,23.,d);
          float bend=.27*sin(place.x*1.07+place.z*.65+time*1.798)+.146*cos(3.07*time+3.09*place.z);
          vertex.x+=max(0.,position.y)*bend*(.791+wet);
          vertex.y=mix(vertex.y,-.223,fade);
          face=normalize(vec3(face.x*.336,1.,face.z*.336));
        }
        vertex=(instanceMatrix*vec4(vertex,1.)).xyz;
        face=mat3(instanceMatrix)*face;
        if(tint.a==${Fx.wisteria}.){
          vec3 base=instanceMatrix[3].xyz;
          float sway=max(0.,-position.y);
          float f=time*1.523+base.x*.644+base.z*.267;
          vertex.xz+=vec2(.139*sin(f)+.063*cos(1.52*f),.077*cos(f*.77))*sway*sway;
        }
      #endif
      vec4 p=modelMatrix*vec4(vertex,1.);
      if(tint.a==270.){
        float pondHeight=p.x<0.?${skyPond.y}:0.;
        vec3 toEye=normalize(cameraPosition-p.xyz);
        p.xz+=toEye.xz*max(.0,.031+pondHeight-p.y)*.781+.011*vec2(sin(p.x*13.71+time*3.141),cos(p.z*16.47+time*2.871));
        p.y=pondHeight+.038+position.y*.089;
        face=vec3(.0,1.,.0);
      }
      if(tint.a==242.||tint.a==243.)p.xyz+=wind(p.xyz,time,wet)*(tint.a==242.?.764:fract(uv.x)*1.219);
      world=p.xyz;
      nrm=mat3(modelMatrix)*face;
      albedo=tint.rgb/255.;
      coords=uv;
      materialId=tint.w;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader:
      palette +
      `
    uniform samplerCube cityImage;
    uniform vec4 glassProbe;
    uniform sampler2D roadImage,prints,streetImage,pavement,occlusion;
    uniform vec4 carLights[6],carParams[6];
    uniform sampler2DShadow shadowImage,farShadow;
    uniform mat4 farVP;
    uniform float farStrength,farScale;
    uniform mat4 streetVP;
    uniform float streetGloss,streetLevel;
    uniform float bands[24];
    uniform float pressed[13];
    uniform vec4 focus,readingLight,wake,hillNotes;
    uniform float rhythm;
    uniform float shadowStep,shadowScale,lightsOn,reflected;
    uniform mat4 shadowVP;
    uniform vec3 lampAt,lampDir;
    uniform bool hero;
    varying vec3 world,nrm,albedo;
    varying vec2 coords;
    varying highp float materialId;
    ${roomShader}
    ${leafPattern}
    float skylineShadow(vec3 n,float cosine){
      if(farStrength<.5)return 1.;
      vec3 q=(farVP*vec4(world+n*farScale*(.064+.113*(1.-cosine)),1.)).xyz;
      float edge=max(abs(q.x),abs(q.y));
      if(edge>.999||abs(q.z)>.999)return 1.;
      vec3 p=q*.5+.5;
      p.z-=.000133+.00018*(1.-cosine);
      return mix(.093+.907*texture(farShadow,p),1.,smoothstep(.761,.993,edge));
    }
    float shadow(vec3 n,float direct){
      if(direct<=.0)return 1.;
      vec4 q=shadowVP*vec4(world+n*(.016+.022*(1.-direct))*shadowScale,1.);
      vec3 p=q.xyz*.5+.5;
      float edge=max(abs(p.x-.5),abs(p.y-.5));
      if(edge>=.5||p.z>1.||p.z<=0.)return skylineShadow(n,direct);
      float z=p.z-(.000032+.000125*(1.-direct))*min(2.,shadowScale);
      float tap=shadowStep*.648;
      float vis=texture(shadowImage,vec3(p.xy+vec2(-tap,tap),z));
      vis+=texture(shadowImage,vec3(p.xy+vec2(tap,tap),z));
      vis+=texture(shadowImage,vec3(p.xy+vec2(-tap,-tap),z));
      vis+=texture(shadowImage,vec3(p.xy+vec2(tap,-tap),z));
      if(edge<.379)return vis*.25;
      return mix(vis*.25,skylineShadow(n,direct),smoothstep(.379,.499,edge));
    }
    vec4 artwork(int id,vec2 uv){
      vec2 tile=vec2(float(id%${atlasColumns}),float(${atlasRows - 1}-id/${atlasColumns}));
      vec2 size=vec2(${atlasColumns}.,${atlasRows}.);
      return textureGrad(prints,(tile+.008+.984*fract(uv))/size,dFdx(uv)/size,dFdy(uv)/size);
    }
    void main(){
      int kind=int(materialId+.5);
      if(reflected>3.5&&hero)discard;
      if(reflected>.5&&reflected<3.5&&world.y<(reflected>2.5?${lake.level}:reflected>1.5?streetLevel+.051:-1.89))discard;
      vec3 n=normalize(nrm);
      vec3 eye=world-cameraPosition;
      float depth=length(eye);
      vec3 ray=eye/depth;
      if(focus.w>1.5&&reflected<.5&&world.y>focus.y+.09&&kind!=290&&kind!=291){
        vec3 center=focus.xyz-cameraPosition;
        float range=length(center);
        vec3 axis=center/max(.012,range);
        float along=dot(axis,eye);
        if(along<range){
          float mask=1.-smoothstep(.481,1.358,length(eye-along*axis));
          if(mask>.0&&mask>hash(floor(gl_FragCoord.xy)))discard;
        }
      }else if(!hero&&focus.w>.0&&focus.w<1.5&&reflected<.5&&depth<7.2&&(abs(n.y)<.94||kind==11||kind==242||kind==243)){
        vec3 center=focus.xyz-cameraPosition;
        float range=length(center);
        vec3 axis=center/max(range,.02);
        float along=dot(axis,eye);
        float radius=length(eye-along*axis);
        float mask=smoothstep(.21,.764,range-along)*(1.-smoothstep(.43,.86,radius));
        if(kind==11||kind==242||kind==243)mask=max(mask,1.-smoothstep(1.,2.67,depth));
        if(mask>hash(floor(gl_FragCoord.xy)))discard;
      }
      vec3 c=albedo;
      int id=kind==290?10:kind==291?17:kind==267?1:kind==270?256:kind==295?0:kind;
      float a=sat(n.y);
      float direct=max(dot(n,lightDir),0.);
      float sunlit=shadow(n,direct);
      float lit=direct*sunlit;
      vec3 bounce=grade(vec3(.654,.682,.806),vec3(.613,.533,.754),vec3(.218,.263,.467));
      vec3 key=grade(vec3(.674,.609,.468),vec3(.897,.657,.326),vec3(.195,.186,.249));
      float upper=smoothstep(-.791,.78,n.y);
      vec3 groundColor=grade(vec3(.676,.476,.369),vec3(.672,.357,.274),vec3(.196,.148,.337));
      vec3 skyFill=bounce*(.749+.291*n.y+.064*n.x)+groundColor*(1.-upper)*.302;
      skyFill+=bounce*.092*sat(1.-dot(n,lightDir))*(1.-wet*.4);
      vec3 emit=vec3(0.);
      float gloss=0.;
      float fresnel=pow(1.-abs(dot(n,ray)),4.);
      float reflectivity=0.;
      float ambient=1.;
      float night=smoothstep(0.,.72,dark)+.14*dusk*(1.-dark);
      vec3 reflectedRay=reflect(ray,n);
      if(id>0&&id<7){
        vec2 p=abs(n.y)>.6||id==3?world.xz:vec2(dot(world.xz,abs(n.zx)),world.y);
        vec4 h=texture2D(noiseImage,p*.239);
        vec4 t=texture2D(noiseImage,p*.043);
        float grain=dot(h-.5,vec4(.33,.166,.099,.064))+dot(t-.5,vec4(.12,.14,.13,.09));
        float rough=texture2D(roadImage,p*.0963).r-.49;
        c*=1.+(id==1?.21:.64)*grain+rough*(id==1?.823:.34);
        if(id==1){
          float gravel=texture2D(roadImage,p*mat2(.0387,-.0178,.0178,.0387)).r;
          vec4 stains=texture2D(noiseImage,p*.0068);
          float tread=.0;
          float halfLane=max(coords.x,coords.y);
          float run=min(coords.x,coords.y);
          float wear=0.;
          float gutter=0.;
          if(kind==267){
            float lateral=coords.x;
            float wheel=abs(abs(lateral-coords.y+.121*(stains.g-.47))-.91);
            float rubber=abs(abs(lateral-coords.y*.764-.34)-.87);
            float feather=min(1.,fwidth(lateral));
            tread=exp(-wheel*wheel*6.751)+.621*exp(-rubber*rubber*4.375);
            wear=1.-smoothstep(.01,.319+feather,wheel);
            gutter=smoothstep(5.981,7.35,abs(lateral));
            c*=1.-.162*tread-.143*wear*(.37+stains.a)-.112*gutter;
            float bits=smoothstep(.556,.761,h.r)*smoothstep(.482,.647,t.a);
            c*=1.-.986*bits*gutter;
          }else if(halfLane>3.5){
            float lateral=abs(run)+.083*(stains.b-.413);
            float width=halfLane*.491;
            float edge=halfLane-lateral;
            float tire=abs(abs(lateral-width)-.747);
            tread=exp(-tire*tire*8.6)*(.624+.491*stains.a+.416*t.b);
            wear=1.-smoothstep(.01,.377,tire);
            gutter=1.-smoothstep(.0,.747,edge);
            c*=1.-.145*tread-.224*gutter+.096*smoothstep(.0,.315,edge)*(1.-smoothstep(.221,.371,edge));
            c+=vec3(.017,.009,.005)*smoothstep(.667,.71,stains.a);
            float seal=abs(lateral-.25*halfLane);
            c*=1.-.172*(1.-smoothstep(.001,.023+fwidth(run),seal))*smoothstep(.41,.658,stains.a);
          }
          c*=1.016+.151*(stains.g-.5)+.158*(stains.b-.51)-.088*smoothstep(.591,.756,stains.a);
          c*=.776+.423*gravel;
          c+=vec3(.066,.049,.037)*(gravel-.481);
          c*=.954-.311*wet;
          gloss=.086+.099*wear+.091*gravel+wet*.446;
          vec2 bumps=(h.rb+t.rb-1.)*.092;
          reflectedRay=reflect(ray,normalize(n+vec3(bumps.x,0.,bumps.y)));
          float shine=pow(sat(dot(reflectedRay,sun)),11.);
          emit+=vec3(.069,.065,.059)*shine*(1.-dark)*sunlit*(.531+.414*tread+.287*gravel);
          reflectivity=wet*(.254+t.a*.274)+(.036+.057*tread)*fresnel;
        }else if(id==2||id==4||id==6){
          vec2 pos=p;
          vec2 size=id==2?vec2(.82,.56):(id==6?vec2(.26,.26):vec2(2.5,.19));
          vec2 dx=dFdx(pos),dy=dFdy(pos);
          vec2 span=max(vec2(.00001),sqrt(dx*dx+dy*dy));
          vec2 fade=1.-smoothstep(vec2(.187),vec2(.947),span/size);
          fade.x*=fade.y;
          p/=size;
          p.x+=mod(floor(p.y),2.)*.5;
          vec2 diff=min(fract(p),1.-fract(p))*size;
          float tile=hash(floor(p))-.5;
          vec2 edge=.017+span*.688;
          vec2 bevel=(1.-smoothstep(vec2(.002),edge,diff))*min(vec2(1.),.022/edge);
          vec2 seam=mix(.019/size,bevel,fade);
          c*=(.978+.199*tile*fade.x)*(1.-.364*max(seam.x,seam.y));
          vec2 rim=(1.-smoothstep(vec2(.007),vec2(.027),abs(diff-.019)))*(1.-smoothstep(vec2(.012),vec2(.057),span))*fade;
          c+=.05*max(rim.x,rim.y);
          if(id==2){
            vec4 stain=texture2D(noiseImage,pos*.012);
            c*=.966+.148*stain.b-.132*stain.a;
            c*=1.-.153*wet;
          }else if(id==4){
            vec2 lookup=pos*vec2(.0064,1.8947);
            vec4 grain=texture2D(noiseImage,lookup);
            float warp=texture2D(noiseImage,pos*vec2(.033,.071)).r-.5;
            float rings=texture2D(noiseImage,pos*vec2(.024,.39)+vec2(.0,warp*.046)).g;
            float thread=sin(279.*pos.y+warp*18.+7.*rings+tile*24.);
            c*=(.96+.13*grain.g)*(.946+.112*rings+.028*thread*(1.-smoothstep(.003,.014,span.y))*fade.x);
          }else c*=.95+.24*(fract(p.y)-.5)*fade.y;
          gloss=.085+wet*.2;
        }else if(id==3){
          vec4 growth=texture2D(noiseImage,p*.0057);
          c=mix(c,vec3(.894,.733,.312),smoothstep(.536,.917,t.a)*.423);
          c=mix(c,vec3(.21,.583,.292),smoothstep(.237,.79,growth.g)*.346);
          vec4 thatch=texture2D(noiseImage,p*vec2(.33,.183));
          c*=.658+.226*thatch.g+.194*growth.b+.153*growth.a-.139*wet;
          c*=1.+.237*(thatch.b-.512)+.124*(h.r+t.g-.918);
          if(world.x>2816.&&n.y<.927){
            vec2 face=vec2(world.x+.694*world.z,world.y);
            vec2 face2=vec2(world.z-.761*world.x,world.y);
            vec4 ledge=mix(texture2D(noiseImage,face*vec2(.071,.142)),texture2D(noiseImage,face2*vec2(.088,.107)),.47);
            vec4 grain=mix(texture2D(noiseImage,face*vec2(.163,.293)),texture2D(noiseImage,face2*vec2(.162,.17)),.512);
            vec2 rock=face*vec2(.236,.47)+.126*(ledge.ab-.5)+.041*(grain.rg-.5);
            rock.x+=floor(rock.y)*.46+.076*rock.y;
            vec2 edge=abs(fract(rock)-.5);
            float gap=.5-max(max(edge.x,edge.y),dot(edge,vec2(.575,.539)));
            vec3 outcrop=mix(vec3(.273,.243,.246),vec3(.617,.59,.528),ledge.b*.737+grain.g*.421);
            outcrop*=.677+.311*smoothstep(.0,.047,gap)+.16*grain.r;
            c=mix(c,outcrop,(1.-smoothstep(.361,.913,n.y+.244*(ledge.a-.5))));
          }
        }
      }else if(id==255){
        vec3 weights=pow(abs(n),vec3(4.));
        weights/=dot(weights,vec3(1.));
        vec3 p=world*.321;
        vec2 scale=vec2(.238,.484);
        vec4 leaf=weights.x*texture2D(leaves,scale*fract(p.zy)+vec2(.004,.508))+
          weights.y*texture2D(leaves,scale*fract(p.xz)+vec2(.254,.508))+
          weights.z*texture2D(leaves,scale*fract(p.xy)+vec2(.004,.508));
        vec4 speck=texture2D(noiseImage,(world.xz+world.yy*vec2(.326,-.827))*.199);
        float fruit=(1.-smoothstep(.084,.621,leaf.a))*smoothstep(.693,.924,speck.r);
        c*=.543+.61*leaf.g+.291*speck.g+.252*speck.b;
        c=mix(c,vec3(.8,.842,.413),fruit*.67);
        lit=.76*lit+.24*sunlit;
        skyFill*=1.167;
        gloss=.151;
      }else if(id==254){
        vec2 q=world.xz*vec2(.318,.276);
        vec4 a=texture2D(noiseImage,q*.231+vec2(.032,.044)*time);
        vec4 b=texture2D(noiseImage,q*.47+vec2(-.041,.018)*time);
        vec2 ripple=a.bg+b.ga-.94;
        vec2 spring=world.xz-vec2(-483.21,-1222.66);
        float reach=length(spring);
        float play=smoothstep(2.36,2.51,mod(rhythm,4.))*(1.-smoothstep(3.16,3.994,mod(rhythm,4.)));
        float spot=play*(1.-smoothstep(.0,2.,reach));
        ripple+=.466*normalize(spring+vec2(.00001))*sin(16.*reach-time*11.)*spot;
        vec3 wavering=normalize(n+vec3(ripple.x,0.,ripple.y)*.118);
        reflectedRay=reflect(ray,wavering);
        gloss=.826;
        float foam=pow(max(.0,1.-abs(a.g+b.b-1.)*2.46),5.);
        float froth=spot*(1.-smoothstep(.031,.513,reach));
        c*=.739+.236*b.a;
        c+=vec3(.39,.56,.32)*foam*.42+vec3(.56,.81,.77)*froth;
        emit=c*(.103+.113*night);
        reflectivity=.669-.166*night;
        fresnel=pow(1.-abs(dot(wavering,ray)),3.);
      }else if(id==252){
        c*=mix(.628,1.349,coords.y);
        emit=c*vec3(.084,.126,.029)*coords.y*(1.-dark);
        lit=lit*.768+.251*sunlit;
      }else if(id==293||id==294){
        vec2 q=coords;
        vec3 ivory=vec3(1.,.964,.847);
        vec3 sunbeam=vec3(1.,.73,.179);
        vec3 seaBlue=vec3(.046,.186,.328);
        float edge=abs(q.x-.5);
        float toe=q.y+q.x*(id==293?.143:-.321);
        vec3 material=c;
        if(id==293){
          if(toe>.293&&toe<.422||toe>.768)material=ivory;
          if(abs(toe-.262)<.02||abs(toe-.836)<.031)material=sunbeam;
          if(abs(toe-.181)<.047||abs(toe-.748)<.013||toe<.09)material=seaBlue;
          vec2 o=(q-vec2(.492,.513))*vec2(.893,3.127);
          float r=length(o);
          if(r<.233)material=ivory;
          if(r<.169)material=sunbeam;
          float wave=o.y+.036*sin(o.x*16.);
          if(wave<-.021&&r<.249)material=seaBlue;
          if(abs(wave+.103)<.021&&r<.249)material=ivory;
        }else{
          material=mix(ivory,c,smoothstep(.174,.183,.226-toe));
          if(abs(toe-.17)<.027||toe>.726)material=seaBlue;
          if(abs(toe-.228)<.019)material=sunbeam;
        }
        if(edge>.478||q.y<.016||q.y>.988)material=seaBlue;
        float seam=1.-smoothstep(.014,.036,abs(fract(q.y*10.+.5)-.5));
        float crease=sin(47.*q.x+sin(q.y*41.)*.46)+.844*cos(157.*q.x+q.y*47.);
        c=material*(1.-.19*seam+.026*crease+.039*sin(q.y*122.));
        lit=.39+.71*lit;
        float lightThrough=max(0.,-dot(n,sun));
        emit+=material*(.182+.215*lightThrough*(1.-night)+.069*night);
        gloss=.092;
      }else if(id==${Fx.rink}){
        vec2 p=world.xz-vec2(${rollerRink.x},${rollerRink.z});
        vec2 st=vec2(p.y*.409,p.x*6.181);
        vec2 integrator=fwidth(st);
        st.x+=hash(vec2(floor(st.y),.593));
        vec4 grain=texture2D(noiseImage,p.yx*vec2(.041,.247));
        vec2 edge=abs(fract(st+.5)-.5);
        vec2 fade=1.-smoothstep(.16,.86,integrator);
        vec2 lines=(1.-smoothstep(vec2(.002,.009),vec2(.004,.028)+.47*integrator,edge))*fade*vec2(.13,.19);
        float board=hash(floor(st));
        c*=1.004+.161*(board-.5)*fade.y+.141*(grain.g-.5)+.114*(grain.b-.5)-lines.x-lines.y;
        c*=1.-.117*wet;
        gloss=.578;
        reflectivity=.071+.265*fresnel+.245*wet;
        skyFill+=vec3(.147,.082,.067);
        if(night>.0){
          float theta=rhythm*.47124;
          vec2 q=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*p;
          vec2 v=vec2(atan(q.y,q.x)*5.72958,atan(length(q)*.145)*10.68);
          v.x+=.5*mod(floor(v.y),2.);
          vec2 delta=fract(v)-.5;
          float spot=(1.-smoothstep(.012,.084,dot(delta,delta)))*smoothstep(2.344,6.281,length(p));
          float glitter=hash(floor(v));
          vec3 tint=mix(vec3(.189,.958,1.),vec3(1.,.163,.654),.5+.5*cos(.66*v.x+.751*rhythm));
          float pulse=.77+.23*exp(-7.*fract(rhythm*2.));
          emit+=night*tint*(.153+spot*pulse*(.318+glitter*.759))*(1.-smoothstep(42.,99.,depth));
        }
      }else if(id==${Fx.mirror}){
        vec2 tile=min(coords,1.-coords);
        float gap=1.-smoothstep(.002,.086,min(tile.x,tile.y));
        float near=1.-smoothstep(7.,35.,depth);
        float bounce=max(.0,dot(normalize(vec3(-.691,-.23,.326)),reflectedRay));
        float glint=max(.0,dot(normalize(vec3(.498,.281,-.697)),reflectedRay));
        emit=c*(.27+.473*night+1.634*(pow(bounce,81.)+pow(glint,56.)))*(1.-.827*near*gap);
        c*=.461*(1.-.59*near*gap);
        gloss=.894;
        reflectivity=1.264-.843*gap*near;
      }else if(id==292){
        vec2 walk=world.xz;
        vec4 s=texture2D(noiseImage,walk*.064);
        float groutFade=1.-smoothstep(14.,66.,depth);
        vec2 p=vec2(walk.x,walk.y+.174*sin(walk.x*2.357))/vec2(.255,.178);
        p+=.043*(s.rg-.5);
        p.x+=.5*mod(floor(p.y),2.);
        vec2 q=abs(fract(p)-.5)*vec2(1.28,1.);
        vec2 r=max(q-vec2(.47,.33),vec2(0.));
        float edge=.147-length(r);
        float fw=fwidth(edge);
        float bevel=smoothstep(-.049-fw,.077+fw,edge);
        float tone=hash(floor(p));
        vec3 paver=mix(vec3(.864,.886,.956),vec3(1.153,1.024,.937),tone);
        c*=mix(vec3(.937),paver*(.62+.451*bevel),groutFade);
        c*=.931+.219*(s.r-.357)+.192*(s.b-.553)-.183*wet;
        float lip=.052*(1.-smoothstep(.013,.056,abs(edge-.051)))*groutFade;
        c+=lip;
        gloss=.117+.367*wet;
        reflectivity=.167*wet;
      }else if(id==288){
        vec2 lawn=world.xz;
        vec2 tile=lawn*mat2(.841,.54,-.54,.841)*1.071;
        float lawnFade=1.-smoothstep(48.,142.,depth);
        vec4 flock=texture2D(noiseImage,lawn*vec2(.415,.11));
        vec4 turf=texture2D(noiseImage,lawn*vec2(.084,.122));
        float blades=smoothstep(-.133,.113,sin(tile.x))-.5;
        float twin=smoothstep(-.12,.12,sin(tile.y))-.5;
        c*=.979+(.083*blades+.055*twin)*lawnFade+.314*(flock.r-.5)+.196*(turf.r-.5);
        c+=vec3(.026,.029,.003)*turf.g;
        gloss=.044+wet*.101;
        emit=c*(.174+.061*night);
      }else if(id==289){
        vec2 q=coords*vec2(24.,12.);
        q.x+=.5*mod(floor(q.y),2.);
        vec2 p=fract(q)-.5;
        float d=dot(p,p);
        float fade=1.-smoothstep(.07,.52,length(fwidth(q)));
        c*=1.+fade*((.16*p.y-.137)*(1.-smoothstep(.076,.168,d))+.137*(1.-smoothstep(.0,.038,abs(d-.154))));
        gloss=.468;
        emit=c*(.131+night*.354);
      }else if(id==${Fx.ivory}){
        vec2 p=world.xz+world.y*vec2(.387,.742);
        vec4 speck=texture2D(noiseImage,p*.283);
        float ridge=pow(1.-abs(dot(n,ray)),2.);
        float amber=.821+.203*speck.b+.143*(speck.g-.5)+.153*ridge;
        c*=vec3(amber,amber,amber+.184*speck.a);
        float gleam=.5+.5*cos(dot(p,vec2(.838,.917))+.549*time+speck.a*.271);
        emit=c*(.141+night*.183+gleam*.071)+vec3(.121,.279,.387)*ridge*(.264+.586*night);
        c*=1.-.213*night;
        gloss=.211;
      }else if(id==${Fx.moonBell}||id==${Fx.moonSilk}){
        float slot=floor((world.z-${jellyWalk.z})/${jellyWalk.spacing}+.5);
        float moment=mod(rhythm,16.);
        float start=moment<8.?slot:${jellyWalk.count - 1}.-slot;
        float elapsed=mod(moment,8.)-.683-start*${jellyWalk.clock};
        float pulse=smoothstep(-.158,.027,elapsed)*exp(-2.871*max(0.,elapsed));
        vec3 pearl=vec3(.986,.947,.866);
        float t=coords.y;
        if(id==${Fx.moonBell}){
          float u=coords.x*12.;
          float ridge=1.-smoothstep(.011,.037,abs(fract(u+.5)-.5));
          float rib=.923+.079*sin(6.283185*u);
          float v=t+.058*cos(6.283185*u);
          float lattice=.5+.5*sin(t*61.261);
          float band=1.-smoothstep(.027,.046,abs(v-.761));
          float dotL=length(vec2((fract(u)-.5)*.63,t-.527));
          float marks=1.-smoothstep(.043,.073,dotL);
          c=mix(c,pearl,(.076+.277*t+.087*lattice)*rib);
          c=mix(c,pearl,max(marks,max(.549*ridge,band)));
          c*=.896+.136*texture2D(noiseImage,world.xz+world.yy).b;
          gloss=.116;
        }else{
          c=mix(c,pearl,.071+.286*smoothstep(.67,1.,t));
          c*=.743+.307*sin(3.14159*coords.x);
          pulse*=.314+.825*pow(.5+.5*cos(6.28318*(t-1.34*elapsed)),3.);
          gloss=.293;
        }
        emit=c*(.194+night*.537+.319*pulse)+.19*pearl*pulse;
        c*=.77-.357*night;
      }else if(id==${Fx.tanzaku}||id==${Fx.fukinagashi}){
        float u=coords.x;
        float t=coords.y;
        float width=min(u,1.-u);
        vec3 pearl=vec3(.99,.913,.711);
        float band=(1.-smoothstep(.018,.038,abs(t-.899)))*.751;
        float seam=1.-smoothstep(.017,.053,width);
        if(id==${Fx.tanzaku}){
          float lines=smoothstep(.137,.351,width)*(1.-smoothstep(.157,.247,abs(fract(t*9.)-.5)));
          float ink=.67*lines*smoothstep(.071,.219,t)*(1.-smoothstep(.68,.862,t));
          c*=1.-ink;
          emit=.153*night*c;
        }else{
          vec2 q=vec2((u-.5)*.819,fract(t*5.)-.5);
          float mark=1.-smoothstep(.227,.351,abs(q.x)+abs(q.y));
          float fiber=texture2D(noiseImage,coords*vec2(.777,4.417)).b;
          c=mix(c,pearl,max(max(band,.61*seam),.86*mark));
          c*=.704+.183*fiber+.18*sin(12.56637*u+.919*sin(12.049*t));
          emit=(.166+.721*night)*c*(1.-.481*t);
          gloss=.17;
        }
      }else if(id==${Fx.ricePaper}||id==${Fx.seaBream}){
        float fiber=texture2D(noiseImage,(world.zy+world.x*vec2(.874,.531))*1.136).b;
        float glint=1.-clamp(abs(dot(ray,n)),0.,1.);
        if(id==${Fx.seaBream}){
          float flank=sin(6.283185*coords.y);
          vec2 p=vec2(coords.x*12.,coords.y*20.);
          p.y+=.5*mod(floor(p.x),2.);
          float scale=length(vec2(fract(p.x)-.191,fract(p.y)-.5));
          float ink=1.-smoothstep(.034,.089,abs(scale-.595));
          float edge=1.-smoothstep(.446,.558,scale);
          vec3 belly=vec3(.992,.667,.277);
          vec3 coat=mix(vec3(.729,.04,.043),c,.513+.487*flank);
          coat=mix(coat,vec3(1.,.45,.135),.373*edge);
          coat=mix(coat,belly,pow(sat(flank+.032),3.1));
          float gate=smoothstep(.309,.317,coords.x)*(1.-smoothstep(.806,.911,coords.x));
          coat=mix(coat,vec3(1.,.738,.193),.86*ink*gate);
          coat=mix(coat,vec3(.289,.043,.057),1.-smoothstep(.002,.013,abs(coords.x-.303)));
          c=coat;
        }
        float pulsing=.5+.5*sin(2.356194*rhythm+.471*world.y+.297*world.z);
        float light=mix(.372,.938+.169*pulsing,night);
        c*=.929+.147*fiber;
        emit=c*light*(1.-glint*.311)+vec3(.137,.069,.008)*glint*(night+.261);
        c*=.783-.581*night;
        gloss=.073;
      }else if(id==${Fx.molten}){
        float t=mod(rhythm,16.);
        float glow=1.-smoothstep(1.95,10.566,t)*smoothstep(-15.94,-13.201,-t);
        float edge=pow(1.-abs(dot(n,ray)),2.);
        vec3 heat=mix(vec3(1.,.126,.023),vec3(1.,.773,.083),.519+.146*albedo.r+.223*cos(coords.y*9.861));
        c=mix(c,heat,glow*.933);
        emit=c*(.297+glow*.879+.188*night)+vec3(.249,.468,.47)*edge;
        gloss=.874;
        reflectivity=.324-.207*glow;
      }else if(id==${Fx.fishTile}){
        vec2 tile=world.xz*14.369;
        tile.x+=.397*mod(floor(tile.y),2.);
        vec2 local=floor(tile)/14.369-vec2(${jellyWalk.x},${jellyWalk.z});
        vec2 gap=abs(fract(tile)-.5);
        float fade=1.-smoothstep(.26,1.244,length(fwidth(tile)));
        float line=fade*smoothstep(.395,.489,max(gap.x,gap.y));
        float h=hash(floor(tile));
        float flow=local.x-.736*sin(local.y*.833)-.412*cos(local.y*.439);
        float stripe=.5+.5*sin(3.666*flow+.52*cos(local.y*1.021));
        c=mix(c,vec3(.173,.651,.671),.316*stripe+.178*abs(local.x));
        float shore=abs(local.x);
        float n=floor(local.y/2.431);
        float seed=hash(vec2(n,3.749));
        vec2 q=vec2(local.x+sin(n*1.187)*1.701,mod(local.y,2.431)-1.211);
        float heading=cos(n*1.187)*.792;
        q=mat2(cos(heading),sin(heading),-sin(heading),cos(heading))*q;
        if(mod(n,2.)<1.)q=-q;
        vec3 yellow=vec3(1.,.717,.237),cream=vec3(.93,.901,.677);
        for(int i=-1;i<=1;i++){
          float side=float(i);
          vec2 p=q-vec2(side*.911,.51*abs(side));
          p*=1.12+abs(side)*.657;
          float body=length(vec2(p.x*3.51,(p.y+.231)*1.427));
          float tail=step(.256,p.y)*step(p.y,.819)*step(abs(p.x),.557*(p.y-.202));
          if(body<1.||tail>.5){
            c=mix(cream,yellow,step(.5,fract(seed+.645*side)));
            if(tail>.5||abs(p.y+.27+p.x*p.x*2.)<.039)c*=vec3(.954,.633,.386);
            if(length(vec2(abs(p.x)-.111,p.y+.586))<.065)c=vec3(.047,.194,.263);
          }
          if(length(p-vec2(.241,-1.046))<.091)c=cream;
        }
        float fillet=abs(shore-3.377);
        if(fillet<.196)c=fillet<.08?yellow:vec3(.124,.263,.344);
        c*=.931+.234*(h-.5)-.317*line;
        emit=c*(.081+.217*night);
        gloss=.384+.142*h-.217*line;
        reflectivity=.163;
      }else if(id==${Fx.tideTile}){
        vec2 p=world.xz;
        vec2 tile=p*6.44;
        tile.x+=.5*mod(floor(tile.y),2.);
        vec2 tc=floor(tile);
        float h=hash(tc);
        float fade=1.-smoothstep(.21,1.2,length(fwidth(tile)));
        vec2 gap=abs(fract(tile)-.5);
        float line=fade*smoothstep(.411,.49,max(gap.x,gap.y));
        vec2 uv=(coords-.5);
        float slow=.126*time;
        vec2 a=texture2D(noiseImage,p*.038+vec2(.046,.009)*slow).ba;
        vec2 b=texture2D(noiseImage,p*.053-vec2(.023,.041)*slow).ab;
        float caustic=pow(1.-min(1.,abs(a.x+b.x-1.111)*1.34),8.);
        float d=length(uv*vec2(.944,1.017))+.058*sin(p.y*.92+.734*p.x)+.034*sin(p.x*1.857-p.y);
        float band=.5+.5*sin(d*114.);
        float shallow=smoothstep(.019,.657,d);
        float tileGlow=pow(sat(a.y*b.y*1.424),2.);
        c*=.56+shallow*.53+.14*band+.18*(h-.5)*fade;
        c.g+=shallow*.066;
        c+=vec3(.059,.159,.176)*caustic+vec3(.093,.122,.105)*tileGlow-.157*line*c;
        emit=c*(.212+.4*night+caustic*.212);
        gloss=.284+.057*h-.21*line;
        reflectivity=.114;
      }else if(id==${Fx.frost}){
        vec2 p=world.xz+world.yy*vec2(.351,.815);
        vec4 frost=texture2D(noiseImage,p*.104);
        vec4 grain=texture2D(roadImage,p*.217);
        float wind=texture2D(noiseImage,p*vec2(.027,.192)+frost.xy*.008).g;
        c*=.756+.273*frost.r+.169*wind+.128*(grain.g-.5);
        c+=vec3(-.062,-.007,.082)*(1.-wind);
        float glitter=smoothstep(.638,.812,grain.r+.11*dot(reflectedRay,sun));
        emit=c*(.167*glitter*(1.-smoothstep(3.,11.,depth))+.038*night);
        gloss=.064;
      }else if(id==287){
        float through=abs(dot(n,lightDir));
        emit=c*(.107+.164*through)*(1.-.79*night);
        gloss=.064;
      }else if(id==298){
        vec2 q=coords*vec2(1.,.3);
        vec3 slip=texture2D(noiseImage,q*2.).rgb;
        float rim=pow(1.-abs(dot(n,ray)),3.);
        float glaze=pow(max(0.,dot(reflect(ray,n),normalize(vec3(-.38,.38,.771)))),39.);
        float ripple=.034*cos(128.*q.y+.12*sin(q.x*50.));
        c*=.936+.093*slip.g+.051*slip.b+ripple;
        emit=c*(.146+.089*night)+vec3(.42,.5,.53)*(.307*rim+.967*glaze);
        gloss=.86;
        reflectivity=.107;
      }else if(id==299){
        vec2 flames=coords*vec2(.584,.236);
        vec3 clay=texture2D(noiseImage,flames+vec2(time*.027,time*-.326)).rgb;
        vec3 heat=texture2D(noiseImage,flames*.683+vec2(clay.g*.121,-.211*time)).rgb;
        float a=coords.y+.91*heat.g+.421*clay.b-.31*clay.g;
        vec3 fire=mix(vec3(1.,.868,.34),vec3(.944,.224,.047),smoothstep(.51,1.272,a));
        c=mix(fire,vec3(.419,.051,.027),smoothstep(1.214,1.867,a));
        emit=c*(1.07+.358*clay.r+.068*sin(time*12.12));
        lit=.169;
      }else if(id==297){
        vec3 fibers=texture2D(noiseImage,coords*vec2(.69,1.97)).rgb;
        c*=.917+.121*fibers.r+.096*fibers.g;
        emit=c*(.04+.438*night+(.073+.161*night)*abs(n.y));
      }else if(id==296){
        vec4 leaf=texture2D(noiseImage,world.xz*.168);
        vec2 p=world.xz*3.68+.536*leaf.gb;
        vec2 cell=floor(p);
        vec2 jitter=vec2(hash(cell),hash(cell+.91))-.5;
        vec2 q=fract(p)-.5+.411*jitter;
        float r=length(q),a=atan(q.y,q.x+.0001)+jitter.x;
        float bloom=1.-smoothstep(.314,.426,r-.053*sin(a*6.));
        float fade=smoothstep(9.,56.,depth);
        float density=.59+.376*leaf.r;
        vec3 canopy=vec3(.243,.453,.115)*(.783+.682*leaf.b);
        vec3 head=mix(c*(.827+.634*leaf.g+.292*jitter.y),vec3(1.,.718,.108),1.-smoothstep(.069,.131,r));
        c=mix(canopy,mix(head,c*(.62+leaf.g),fade),mix(bloom,density,fade)*smoothstep(.228,.754,n.y));
        emit=c*.138*(1.-dark*.58);
        gloss=.044;
      }else if(id==253){
        c*=.959;
      }else if(id==245){
        vec4 m=texture2D(noiseImage,world.xz*.039);
        float pigment=texture2D(roadImage,world.xz*.097).r;
        float wear=1.-smoothstep(.23,.388,.713*pigment+.17*m.g+.117*m.b);
        c*=.781+.281*pigment+.111*(m.b-.5);
        c=mix(c,vec3(.238,.223,.246),wear*.891);
        c*=1.-.148*wet;
        gloss=.294+.332*wet;
        reflectivity=wet*.156;
      }else if(id==246){
        vec2 p=world.xz;
        float gravel=texture2D(roadImage,p*.174).r;
        float v=.737+.367*gravel+.113*hash(floor(coords.xy));
        c*=v*mix(.763,1.,smoothstep(.001,.013,min(coords.x,1.-coords.x)));
        gloss=.167+wet*.314;
      }else if(id==7||id==8){
        emit=c*(id==7?.39+1.42*night:1.52);
        c*=.43;
      }else if(id==9){
        gloss=.7;
        reflectivity=.62;
      }else if(id==10){
        gloss=.82;reflectivity=.33;
      }else if(id==${Fx.koinobori}){
        float u=coords.x;
        float v=-sin(6.283185*coords.y);
        vec3 white=vec3(1.,.968,.829),gold=vec3(1.,.735,.209),ink=vec3(.044,.099,.172);
        vec3 base=c;
        if(coords.y<=1.){
          float disc=length(vec2((u-.126)*7.91,v-.141));
          float curve=u-.042*(1.-v*v);
          float row=(v+1.)*3.67;
          float scale=fract(8.45*u-.283*sin(3.14159*fract(row))+.5*floor(row));
          float aa=clamp(fwidth(u)*5.98,.043,.177);
          vec3 dye=mix(base,ink,.18)*(.783+.263*scale)+.11*max(0.,-v);
          if(curve>.201&&u<.779){
            c=mix(dye,mix(white,base,.28),smoothstep(.842-aa,.842+aa,scale));
            c=mix(c,white,.144*(1.-v));
          }else if(u>.791){
            float stripe=abs(fract(v*6.8)-.5);
            c=mix(c,gold,.69*smoothstep(.319,.47,stripe));
            if(u>.959)c=white;
          }
          if(curve>.178&&curve<.211)c=white;
          if(curve>.18&&curve<.191)c=gold;
          if(u<.035)c=white;
          if(u<.019)c=gold;
          if(disc<.537)c=ink;
          if(disc<.477)c=white;
          if(disc<.381)c=gold;
          if(disc<.301)c=ink;
          if(length(vec2((u-.111)*7.91,v-.252))<.097)c=white;
        }else if(coords.y<3.){
          c=mix(gold,c,smoothstep(.087,.212,fract(coords.y)));
        }
        c*=.931+.147*texture2D(noiseImage,coords*vec2(4.137,2.331)).r;
        emit=c*(.11+.432*night);
        gloss=.29;
      }else if(id==262||id==263){
        vec2 p=coords;
        float edge=abs(p.x-.5);
        vec3 cream=vec3(1.,.918,.693);
        vec3 gold=vec3(1.,.662,.167);
        vec3 darkBlue=vec3(.08,.141,.236);
        vec3 base=c;
        float band=abs(p.y-.377-.073*edge);
        float cap=abs(p.y-.847);
        float piping=min(band,cap);
        float diamond=edge+.479*abs((p.y-.61)*5.47);
        float dotInset=length(vec2(p.x-.5,(p.y-.61)*4.39));
        vec4 fabric=texture2D(noiseImage,p*vec2(1.841,6.45));
        if(p.y<.373)c=mix(darkBlue,base,.27);
        if(piping<.067)c=cream;
        if(piping<.049)c=base*.777;
        if(piping<.034)c=gold;
        if(id==263&&diamond<.466){
          c=cream;
          if(diamond<.316)c=mix(base,darkBlue,.286);
          if(dotInset<.123)c=gold;
        }
        if(id==262&&dotInset<.126)c=cream;
        if(p.y<.134)c=base;
        float bar=abs(fract(p.y*20.)-.5);
        float lead=smoothstep(.464,.499,edge);
        float rim=1.-smoothstep(.0,.21,edge);
        c*=.904+.171*fabric.g+.061*rim;
        c*=1.-.233*smoothstep(.476,.499,bar)*(1.-smoothstep(41.,181.,depth))-.311*lead;
        float burn=mod(rhythm,8.);
        float pulse=smoothstep(.58,.71,burn)*(1.-smoothstep(2.32,2.467,burn))+smoothstep(5.354,5.473,burn)*(1.-smoothstep(5.96,6.124,burn));
        float glow=.081+night*(.286+.31*rim)+(.146+.947*pulse)*(1.-smoothstep(.117,.674,p.y));
        emit=c*glow*vec3(1.,.797,.551)+gold*pulse*.226*(1.-smoothstep(.0,.669,p.y));
        gloss=.078+.214*fabric.b;
      }else if(id==265){
        vec2 scale=coords*vec2(34.,32.);
        scale.x+=.5*mod(floor(scale.y),2.);
        vec2 cell=fract(scale)-.5;
        float r=length((cell+vec2(.173,.0))*vec2(.961,.762));
        float edge=1.-smoothstep(.0,.084,abs(r-.519));
        float spec=smoothstep(.081,.472,cell.x)*(1.-edge);
        float side=1.-smoothstep(.687,.763,coords.x);
        float glint=hash(floor(scale));
        float mask=side*(1.-smoothstep(.048,.121,fwidth(coords.y)));
        c*=1.+mask*(glint*.206-.068-edge*.153+spec*.073);
        gloss=.621+.313*glint*mask;
        reflectivity=.154+.137*mask*spec;
        emit=c*(.192+.413*night+.234*spec*mask);
      }else if(id==268){
        vec2 p=vec2(coords.x+coords.y,coords.x-coords.y);
        vec2 cell=abs(fract(p)-.5);
        float line=min(cell.x,cell.y);
        float width=clamp(.044+.436*length(fwidth(p)),.04,.496);
        if(line>width||depth>75.)discard;
        float fade=1.-smoothstep(14.,74.,depth);
        if(hash(floor(gl_FragCoord.xy))>.021*fade/width)discard;
        gloss=.421;
      }else if(id==271){
        vec3 fleck=texture2D(roadImage,world.xz*.23).rgb;
        c*=.816+.242*fleck.g+.121*texture2D(noiseImage,world.xz*.048).r;
        gloss=.316+.283*wet;
        reflectivity=.038+.058*wet;
      }else if(id==269){
        vec2 p=coords;
        float chevron=fract(p.x*3.+abs(p.y-.5)*.732);
        float flash=.741+.228*cos(time*7.426+p.x*6.28);
        float arrows=step(.082,chevron)*step(chevron,.547)*step(abs(p.y-.5),.377);
        c=mix(vec3(.079,.076,.11),c,arrows);
        emit=c*arrows*flash*(.734+night*.712);
      }else if(id==266){
        gloss=.436;
        emit=c*(.167+night*.294);
      }else if(id==264){
        vec2 p=vec2(coords.x*53.,coords.y*94.);
        float row=floor(p.y);
        float braid=.5+.5*sin(3.14159*(p.x+floor(row*.5)));
        float gap=abs(fract(p.y)-.5);
        vec4 fiber=texture2D(noiseImage,p*.02);
        float rib=abs(fract(p.x)-.5);
        c*=.921+.186*fiber.r+(.25*braid-.34*smoothstep(.31,.481,gap)-.134*pow(rib*2.,8.))*(1.-smoothstep(2.,10.,depth));
        emit=c*vec3(.043,.021,.016);
        gloss=.106;
      }else if(id==${Fx.facet}){
        vec3 r=refract(ray,n,.535);
        vec3 f=reflect(r,normalize(vec3(.017,-.77,.63)));
        float edge=1.-abs(dot(ray,n));
        float band=.5+.5*sin(27.*f.x+33.*f.z-24.*r.y);
        float table=smoothstep(.07,.83,abs(dot(reflectedRay,normalize(vec3(.357,.617,.71)))));
        float glint=pow(max(0.,dot(reflectedRay,normalize(vec3(-.66,.697,.301)))),52.);
        vec3 split=.5+.5*cos(6.28*(dot(f,vec3(2.14,3.5,1.2))+vec3(0.,.24,.67)));
        emit=(c*(.27+.62*band+.51*edge)+split*(.103+.214*band))*(.42+.61*table);
        emit+=vec3(1.29,1.161,.938)*glint+pow(table,6.)*.188;
        c*=.196+band*.214;
        gloss=.942;
        reflectivity=.387;
      }else if(id==${Fx.satin}){
        vec2 p=coords;
        vec2 pattern=fract(p*vec2(12.,8.)+vec2(.5*mod(floor(p.y*8.),2.),0.))-.5;
        float bloom=cos(5.*atan(pattern.y,pattern.x))*.057+.151;
        float flower=smoothstep(.0,.047,bloom-length(pattern));
        float pin=1.-smoothstep(.032,.062,length(pattern));
        float ribbon=1.-smoothstep(.006,.012,abs(abs(p.y-.083)-.014));
        float hem=1.-smoothstep(.013,.031,p.y);
        float detail=1.-smoothstep(6.,29.,depth);
        c*=.742+.26*p.y+.181*texture2D(noiseImage,p*vec2(1.74,5.)).x;
        c=mix(c,vec3(1.,.856,.699),flower*.612*detail);
        c=mix(c,vec3(.942,.628,.217),max(max(ribbon,hem),pin*detail));
        float satin=pow(1.-min(1.,abs(dot(n,ray))),1.6);
        emit=c*vec3(1.,.819,.731)*(.145+.453*satin+.29*night)+satin*vec3(.119,.097,.22);
        gloss=.23;
      }else if(id==261){
        vec2 p=vec2(abs(coords.x-.5)*2.42,coords.y-.175);
        float a=atan(p.x,max(.001,p.y+.249));
        float r=length(p*vec2(1.,1.21));
        float fan=.5+.5*cos(a*26.);
        float shell=r-.091*fan;
        float sun=1.-smoothstep(.207,.211,r);
        float frost=hash(floor(coords*vec2(74.,47.)));
        float sea=1.-smoothstep(.39,.409,abs(shell-.15));
        float lead=abs(fract(shell*7.52)-.5);
        float spine=abs(fract(a*4.138)-.5);
        float trim=smoothstep(.463,.5,lead)+smoothstep(.466,.5,spine);
        float flame=1.-smoothstep(.044,.046,abs(p.x-.044*sin(32.*p.y))+.166*max(.0,p.y-.181));
        vec3 fire=mix(vec3(.98,.237,.054),vec3(1.,.876,.312),sat(.5*fan+.36*frost+flame));
        vec3 blue=mix(vec3(.044,.09,.21),vec3(.052,.682,.778),sea*(.179+.39*fan+frost*.185));
        c=mix(mix(blue,fire,max(sun,flame)),vec3(.932,.699,.38),sat(trim*.854));
        c*=.824+.394*frost;
        emit=c*(.134+night*(.517+.245*fan)+.363*sun+.191*trim);
        gloss=.71;
        reflectivity=.381;
      }else if(id==260){
        vec2 tile=coords*vec2(55.,48.);
        vec2 p=vec2(tile.x+tile.y,tile.x-tile.y);
        vec2 d=abs(fract(p)-.5);
        float seam=max(d.x,d.y);
        float line=smoothstep(.436,.496,seam)*(1.-smoothstep(66.,225.,depth));
        float shade=hash(floor(p));
        c*=.956+.076*shade-line*.154;
        gloss=.312+.31*shade;
        reflectivity=.083;
        float ripple=.5+.5*cos(world.x*.157+world.z*.182+time*.174);
        emit=c*night*mix(vec3(.12,.24,.54),vec3(.811,.342,.203),ripple)*(.48+.39*coords.y);
      }else if(id==259){
        float shine=pow(max(0.,dot(reflect(ray,n),normalize(vec3(-.53,.54,.64)))),22.);
        float edge=pow(1.-abs(dot(ray,n)),2.);
        emit=c*(.249+.381*night+.123*edge)+vec3(shine)*.498;
        gloss=.68;reflectivity=.147;
      }else if(id==242||id==243){
        vec4 sampleLeaf=branch(coords,id);
        if(sampleLeaf.a<.414)discard;
        float crown=sampleLeaf.g*.726+.274*sampleLeaf.r;
        float scatter=.512+.438*abs(dot(n,lightDir));
        float rim=pow(max(dot(ray,sun),0.),3.)*(1.-dark);
        c*=mix(sampleLeaf.rgb,vec3(crown),.714);
        c*=.84+.166*n.y+.108*sampleLeaf.r;
        skyFill*=1.177;
        lit=scatter*sunlit;
        emit=c*vec3(.44,.34,.137)*rim*(.47+.824*sunlit);
        gloss=.19;
      }else if(id==244){
        vec2 p=vec2(dot(world.xz,vec2(.191,.146)),world.y*.016);
        vec4 map=texture2D(noiseImage,p);
        c*=.694+.33*map.r+.286*map.g+.22*map.b;
        c*=.75+.25*smoothstep(.0,.264,fract(coords.y));
      }else if(id==11){
        vec4 tex=texture2D(noiseImage,(world.xz+world.yy*vec2(.92,.37))*.064);
        float f=smoothstep(.43,.72,tex.g*.55+tex.b*.45);
        c*=.88+.25*f+.24*n.y;
        lit=.4*lit+.6*smoothstep(.05,.58,lit+f*.19);
        skyFill*=1.09;
      }else if(id==12){
        ambient=.62+.38*smoothstep(.1,.5,length(coords-.5));
      }else if(id==13){
        emit=c*(.3+night*.9);
      }else if(id==14||id==15||id==36||id==37||id==38){
        bool prism=length(world.xz-vec2(-152.,-584.))<28.;
        float shift=floor((coords.x+.5)*.5);
        vec2 uv=vec2(coords.x-2.*shift,coords.y);
        bool allWalk=prism||shift>=20.;
        float extra=shift>=20.?${northExtension}.:0.;
        float phase=mod(time+2.+mod(shift,20.),allWalk?36.+extra:20.);
        bool amber=id==36||id==37;
        bool red=!amber&&c.r>c.g;
        bool east=id==38?abs(n.x)>.5:(id==14&&!red)||(id==15&&red)||id==36;
        float slot=phase-(east?0.:10.);
        float held=east?0.:extra;
        bool on=amber?(slot>=8.13+held&&slot<9.52+held):red?(slot<0.||slot>=9.52+held):(slot>=0.&&slot<8.13+held);
        if(id==38){
          bool cross=allWalk?phase>=20.+extra&&phase<34.2+extra:slot>=0.&&slot<7.98;
          vec2 p=uv-.5;
          float led=step(abs(p.x),.368)*step(abs(p.y),.41);
          float bar=step(abs(p.y-.349),.037)*step(p.x+.362,.724*(1.-fract(allWalk?phase/(36.+extra):slot/8.)));
          float torso=1.-smoothstep(.042,.066,abs(p.x+.21*p.y)+max(0.,abs(p.y)-.129));
          float head=1.-smoothstep(.057,.081,length(p-vec2(.046,.209)));
          float arms=step(abs(p.y-.079+abs(p.x)*.65),.041)*step(abs(p.x),.211);
          float legs=step(abs(abs(p.x)-max(0.,-p.y-.094)*.76),.045)*step(p.y,-.08)*step(-.349,p.y);
          float mark=max(max(head,torso),max(arms,legs));
          c=vec3(.056,.079,.123);
          emit=(cross?vec3(.144,1.07,.806):vec3(1.,.146,.084))*led*(mark+bar);
        }else{
          float disk=prism?1.:1.-smoothstep(.429,.508,length(uv-.5));
          c*=disk;
          if(on)emit=c*1.28;
          else c*=.18;
        }
      }else if(id==39){
        emit=c*(.24+1.39*night);
      }else if(id==16){
        gloss=.46;
      }else if(id==18){
        vec4 grains=texture2D(noiseImage,world.xz*.21);
        c*=.84+.27*grains.r+.066*grains.b;
        if((world.z>641.&&world.z<729.&&world.x< -255.&&world.x> -817.)||(world.z>1328.&&world.x>2513.&&world.x<2813.)){
          float edge=world.z-swash(world.x);
          c*=.966+.091*sin(world.z*9.24+grains.a*6.33+.748*sin(world.x*.816))*(1.-smoothstep(2.,27.,depth));
          float tide=smoothstep(-12.,-4.,edge);
          gloss=.052+tide*.746;
          c*=1.-tide*.34;
          float spume=smoothstep(-2.1,.26,edge+grains.b);
          c=mix(c,vec3(.878,.954,1.),spume*(.512+.49*grains.r));
          emit+=vec3(.063,.092,.143)*spume;
        }
      }else if(id==19){
        vec2 p=vec2(world.x-world.z*.728,world.y+.186*(world.x+world.z));
        vec4 grain=texture2D(noiseImage,p*vec2(.0032,.00176));
        vec4 band=texture2D(noiseImage,p*vec2(.0012,.0057)+grain.bg*.037);
        float crack=grain.b*.577+grain.g*.18+band.b*.376+band.a*.351-.671;
        float frost=world.y+crack*66.+42.*n.y+27.*grain.a+11.*band.g;
        float snow=smoothstep(218.,247.,frost)*(.83+.17*grain.b);
        vec3 stone=mix(vec3(.153,.282,.251),c,smoothstep(103.,186.,world.y+43.*crack));
        c=mix(stone*(.861+crack*.684+.185*grain.a),vec3(1.,.96,.951),snow);
        lit=mix(.27,.059+.79*lit,.48+snow*.497);
        skyFill*=.873;
      }else if(id==20){
        skyFill+=smoothstep(16.,63.,depth)*.53;
      }else if(id==25){
        vec2 p=coords*vec2(48.,14.);
        int bin=int(clamp(floor(abs(p.x-24.)),0.,23.));
        float idle=.216+.132*sin(time*5.84+float(bin)*.67)+.071*sin(time*3.4-float(bin)*1.773);
        float lit=step(floor(p.y)/14.,max(bands[bin],idle));
        vec2 led=smoothstep(vec2(.288),vec2(.444),abs(fract(p)-.5));
        float edge=max(led.x,led.y);
        vec3 glow=mix(vec3(.126,.927,1.),vec3(1.,.148,.41),coords.y*1.32);
        emit=glow*(1.-edge)*(.068+lit*1.37);
      }else if(id>=26&&id<=29){
        vec2 p=abs(n.y)>.6?world.xz:vec2(dot(world.xz,abs(n.zx)),world.y);
        vec2 size=id==26?vec2(.453,.197):id==27?vec2(1.46,.177):id==28?vec2(.342,2.31):vec2(1.81,1.063);
        vec2 u=p/size;
        if(id==26)u.x+=.5*mod(floor(u.y),2.);
        vec2 edge=min(fract(u),1.-fract(u))*size;
        float scale=max(fwidth(p.x),fwidth(p.y));
        float line=min(edge.x,edge.y);
        float fade=1.-smoothstep(.028,.165,scale);
        float seams=(1.-smoothstep(.0,.017+scale*.11,line))*fade;
        float variation=hash(floor(u))-.5;
        vec4 grit=texture2D(noiseImage,p*vec2(.072,.045));
        c*=1.+(grit.g-.5)*.112+(grit.a-.5)*.143+(id==26?.278:.101)*variation*fade;
        c*=1.+(id==26?.477:-.19)*seams;
        if(id==28)c*=.93+.15*cos(u.x*6.283)*fade;
        if(id==27)c*=.94+.126*fract(u.y)*fade;
      }else if(id==30){
        vec2 uv=coords;
        vec2 p=(uv-.5)*vec2(2.3,1.);
        float c0=sin(p.x*2.4+time*.726)+.51*sin(p.y*3.2+time);
        vec3 led=mix(vec3(.147,.106,.664),vec3(.952,.131,.471),.48+.45*c0);
        float radius=length(p-vec2(.16*cos(time),.047*sin(time)));
        led+=vec3(.364,.431,.539)*smoothstep(.18,.84,sin(41.*radius-time*3.927));
        led*=.788+.212*cos(uv.y*219.);
        vec4 board=artwork(64,uv);
        emit=mix(led,vec3(1.17,.91,.697),smoothstep(.369,.52,board.r))*1.043;
        c*=.133;
      }else if(id==31){
        vec2 p=vec2(world.x*.056,world.y*.011+time*.146);
        vec4 falls=texture2D(noiseImage,p);
        float foam=smoothstep(.43,.762,falls.g*.54+falls.b*.57)+1.-smoothstep(-.76,1.,world.y);
        c=mix(c,vec3(.913,.986,1.),sat(foam));
        emit=c*.157;
        gloss=.47;
      }else if(id==240||id==284){
        gloss=.831;
        reflectivity=.162;
      }else if(id==241){
        int panel=96+int(floor(coords.y));
        if((panel==120||panel==121)&&length(fract(coords)-.5)>.5)discard;
        c*=decalArt(panel,coords);
        emit=c*(panel==96?.637+night*.582:.089+night*.311);
      }else if(id==258||id==272){
        vec2 p=vec2(id==272?coords.x:dot(world.xz,vec2(n.z,-n.x)),world.y);
        vec4 detail=texture2D(noiseImage,p*.156);
        vec4 grain=texture2D(noiseImage,p*.032);
        vec2 q=p*vec2(.588,1.045)+(grain.bg-.5)*.169+.03*detail.rg;
        float row=floor(q.y);
        q.x=q.x*(.742+.366*hash(vec2(row,.142)))+.784*hash(vec2(row,1.42));
        float age=hash(floor(q));
        vec2 seam=abs(fract(q)-.5);
        float edge=.5-max(max(seam.x,seam.y),dot(seam,vec2(.53))+.025+.053*age);
        float bevel=smoothstep(.004,.052+fwidth(edge),edge);
        c*=.66+age*.412+.38*detail.r+.173*(grain.b-.5);
        c*=mix(.401,1.,bevel);
        c*=.978+.208*(grain.g-.5)+.056*(detail.b-detail.r);
        c=mix(c,c*vec3(.61,.74,.41),smoothstep(.39,.76,grain.r)*(.81-.492*bevel));
        c*=.619+.381*smoothstep(.46,2.336,world.y+grain.a);
        gloss=.107+.23*wet;
      }else if(id==273||id==274){
        float sheet=step(273.5,float(id));
        float run=world.x<100.&&world.z< -720.?world.x:world.z;
        vec2 p=vec2(run*.071,(coords.y+time*.48)*.94);
        vec4 a=texture2D(noiseImage,p*vec2(1.,.48));
        vec4 b=texture2D(noiseImage,p*vec2(3.,.88)+vec2(.112,.11)*a.bg);
        vec4 d=texture2D(noiseImage,p*vec2(1.46,1.355)*2.+vec2(.0,time*.28));
        float froth=smoothstep(.38,.708,.379*a.g+.442*b.b+.237*d.g);
        float edge=smoothstep(.68,1.,abs(coords.x*2.-1.));
        float base=1.-smoothstep(.0,.321,coords.y);
        float striae=texture2D(noiseImage,p*vec2(7.,.726)+.011*a.rb).a;
        if(id==273&&edge>.23+froth+.35*striae)discard;
        float veil=.298+.537*froth+.314*striae+.34*base+.341*edge;
        if(id==274)veil=.78*froth+.171*striae+.537*base;
        vec3 white=vec3(.851,.994,.998);
        c=mix(c,white,sat(veil))*(.81+.366*b.r);
        vec3 splash=normalize(n+vec3(b.g-.5,a.b-.5,d.g-.5)*.46);
        reflectedRay=reflect(ray,splash);
        emit=c*(.14+.156*base+night*mix(vec3(.034,.353,.646),vec3(.691,.141,.467),.46+.46*sin(time*.346+world.y*.165)));
        reflectivity=.193+.117*sheet;
        gloss=.674;
      }else if(id==277){
        vec2 uv=coords;
        float seam=smoothstep(.387,.495,abs(uv.x-.5));
        vec2 line=abs(fract(uv*vec2(9.,39.))-.5);
        float net=(1.-smoothstep(.047,.104,min(line.x,line.y)))*(1.-smoothstep(3.,17.,depth));
        c*=1.-.172*seam-.091*net;
        float through=sat(-dot(lightDir,n));
        emit=c*(.246+.496*through+.156*night);
        gloss=.264;
      }else if(id==276){
        vec2 face=vec2(world.x+world.z*.719,world.y-.426*world.z);
        vec4 a=texture2D(noiseImage,face*.211);
        vec4 b=texture2D(noiseImage,face*.858);
        float wear=smoothstep(.518,.721,a.a*.54+.39*a.b+.26*b.r);
        float ridge=.61+.379*smoothstep(.223,.739,b.a);
        c=mix(c*ridge,vec3(.181,.418,.348)*(.537+.516*b.b),wear);
        c*=.84+.361*b.g+.083*cos(world.y*177.)*(1.-smoothstep(1.68,6.,depth));
        gloss=.89-.553*wear;
        reflectivity=.271-.112*wear;
      }else if(id==286){
        emit=c*(.34+.21*sin(time*4.653+world.y*2.36))*(1.-night*.53);
      }else if(id==285){
        vec2 p=(coords-.5)*vec2(2.,1.);
        vec4 warped=texture2D(noiseImage,p*vec2(.074,.00781));
        vec2 g=vec2(p.x+.063*warped.r+.021*warped.a,p.y);
        vec4 grain=texture2D(noiseImage,g*vec2(.413,.036));
        float knot=abs(sin(129.*g.x+4.32*grain.g+3.144*warped.g));
        float fine=1.-smoothstep(.037,.318,length(fwidth(g)));
        c*=.849+.251*warped.r+.081*warped.b+(.243*grain.r-.209+.137*knot)*fine;
        c*=1.073-.08*abs(sin(24.31*g.x));
        gloss=.14+.11*knot;
      }else if(id==283){
        vec2 p=world.xz+.417*world.yy;
        vec4 ripple=texture2D(noiseImage,p*.327+time*vec2(.257,.211));
        vec4 fleck=texture2D(noiseImage,p*1.12-.291*time);
        float wave=smoothstep(.491,.718,mix(ripple.b,fleck.a,.51));
        c=mix(c,vec3(.829,.947,1.),wave*.781);
        emit=c*(.097+.147*wave+.079*night);
        reflectivity=.351;gloss=.691;
      }else if(id==279){
        vec2 q=abs(n.y)>.8?world.xz:vec2(world.x+.76*world.z,world.y);
        vec4 paint=texture2D(noiseImage,q*.023);
        vec4 plaster=texture2D(noiseImage,q*.147);
        vec4 grain=texture2D(noiseImage,q*1.307);
        float aged=smoothstep(.697,.929,.269*grain.g+.376*plaster.b+.388*paint.g);
        c*=.944+paint.a*.067+.119*(plaster.b-.58)+.167*(grain.a-.54);
        c=mix(c,c*vec3(.917,.673,.487),aged*.547);
        gloss=.029;
      }else if(id==280){
        float slat=coords.y*18.;
        float frame=step(min(coords.x,1.-coords.x),.096)+step(min(coords.y,1.-coords.y),.038);
        float aa=1.-smoothstep(.074,.892,fwidth(slat));
        c*=mix(1.02,mix(.831+.354*fract(slat)-.237*step(fract(slat),.093),1.19,sat(frame)),aa);
        gloss=.276;
      }else if(id==281){
        vec2 p=abs(n.z)>abs(n.x)?world.xz:world.zx;
        p*=vec2(4.29,3.01);
        vec2 tile=floor(p);
        float width=fwidth(p.x);
        float height=mix(.0,.5+.5*cos(6.2832*p.x),1.-smoothstep(.31,.81,width));
        float rim=1.-smoothstep(.023,.077+width*.216,abs(fract(p.y)-.5));
        c*=(.813+.253*hash(tile))*(.842+.363*height-.244*rim*(1.-smoothstep(.027,.561,width)));
        gloss=.239+wet*.156;
      }else if(id==282){
        vec2 p=abs(n.y)>.53?world.xz:vec2(world.x+world.z,world.y);
        p*=.863;
        vec2 q=fract(p)-.5;
        float rad=length(q);
        float a=atan(q.x,q.y);
        float ring=abs(rad-.331+.079*cos(4.*a));
        float tick=max(abs(q.x),abs(q.y));
        float edge=max(.002,min(.08,.5*fwidth(rad)));
        float fleck=min(ring,abs(rad-.131-.036*sin(8.*a)));
        float ink=1.-smoothstep(.024-edge,.028+edge,fleck);
        ink+=smoothstep(.404-edge,.408+edge,tick);
        vec3 gold=vec3(.953,.659,.133),ivory=vec3(.947,.916,.808);
        vec3 accent=mix(c,gold,step(.464,tick)+step(rad,.071));
        vec3 tile=mix(ivory,accent,sat(ink+step(rad,.067)));
        c=mix(tile*mix(.753,1.,smoothstep(.0,.026+edge,.5-tick)),mix(ivory,c,.455),smoothstep(.051,.227,fwidth(rad)));
        gloss=.619;reflectivity=.116;
      }else if(id==278){
        vec2 p=vec2(world.x+.817*world.z,world.y);
        vec4 rock=texture2D(noiseImage,p*.013);
        vec4 bedding=texture2D(noiseImage,p*vec2(.071,.145)+.0061*rock.rg);
        vec4 grains=texture2D(noiseImage,p*.497);
        float shelf=p.y*.497+.153*rock.a+.687*rock.g+.157*bedding.b-.021*p.x;
        float split=1.-smoothstep(.016,.078+min(.16,fwidth(shelf)*.11),abs(fract(shelf)-.5));
        float relief=rock.r*.441+bedding.b*.42+.157*grains.g+.146*bedding.a;
        float wetEdge=1.-smoothstep(-1.27,.517,world.y-.77*bedding.b);
        float moss=smoothstep(.85,1.163,relief+.431*n.y)*smoothstep(.0,6.,world.y);
        c*=.567+.897*relief-.167*split-.297*wetEdge;
        c=mix(c,vec3(.262,.393,.103)*(.319+1.226*bedding.a),moss);
        c+=vec3(.072,.092,.068)*wetEdge;
        gloss=.019+.217*wetEdge;
      }else if(id==275){
        vec2 p=vec2(world.z+.47*world.x,world.y);
        vec4 a=texture2D(noiseImage,p*.031);
        vec4 grain=texture2D(noiseImage,p*.397);
        vec4 q=texture2D(noiseImage,p*.134+.011*a.rg);
        float cracks=1.-smoothstep(.0,.061+fwidth(p.y)*.061,abs(fract(p.y*.31+a.r*.75)-.5));
        float moss=smoothstep(.612,.938,.481*a.g+.27*q.g+.174*grain.r+.47*max(.0,n.y));
        float damp=smoothstep(.37,.663,a.b*.726+q.a*.291-.19*n.y);
        c*=.811+.351*grain.b+.527*(q.r-.5)+.32*(a.g-.5)-.253*cracks-.236*damp;
        c=mix(c,vec3(.274,.437,.113)*(.467+.86*q.b),moss);
        gloss=.029+.439*damp;
      }else if(id==256){
        vec2 p=world.xz;
        vec4 a=texture2D(noiseImage,p*.016+vec2(.011,.019)*time);
        vec4 b=texture2D(noiseImage,p*.039+vec2(-.012,.028)*time);
        vec2 wave=a.br+b.rg-1.;
        vec3 poolNormal=normalize(n+vec3(wave.x,0.,wave.y)*.163);
        if(kind==270)c=mix(c,vec3(.171,.581,.536),.192+.36*fresnel);
        reflectedRay=reflect(ray,poolNormal);
        c*=.931+.174*wave.x+.264*wave.y;
        float foam=pow(max(.0,dot(reflectedRay,sun)),156.);
        emit=c*.112+vec3(.728,.585,.423)*foam;
        gloss=.661;
        reflectivity=.36;
        if(world.y>18.3&&world.x>2900.){
          vec2 f=world.xz-vec2(2932.,-872.);
          float spread=length(vec2(f.x,min(0.,9.-abs(f.y))));
          float wavelet=.72*wave.y+.33*wave.x+.147*sin(3.37*spread-time*4.6);
          float splash=1.-smoothstep(.3,6.367,spread+2.11*wavelet);
          float bank=smoothstep(.834,1.016,length((world.xz-vec2(2915.,-872.))/vec2(26.41,28.682))+.059*wavelet);
          c=mix(c,vec3(.76,.964,.921),sat(splash+.47*bank+wavelet*.26));
          emit+=c*(.173*splash+night*.206);
        }
      }else if(id==257){
        emit=c*(.33+.13*night);
      }else if(id==239){
        vec2 p=world.xz*.17;
        vec4 a=texture2D(noiseImage,p*.18+vec2(.026,.032)*time);
        vec4 b=texture2D(noiseImage,p*.13+vec2(.021,-.029)*time);
        vec2 ripple=(a.gb+b.ar-.98)*.369;
        vec2 q=p*29.+ripple*2.871;
        vec2 tile=min(fract(q),1.-fract(q));
        float grout=smoothstep(.013,.069+fwidth(q.y)*.53,min(tile.x,tile.y));
        float caustic=pow(1.-min(1.,abs(a.b+b.g-1.)*1.247),9.);
        c=mix(vec3(.063,.46,.564),vec3(.247,.893,.916),.419+.346*caustic+.149*grout);
        c+=.049*sin(q.x+q.y);
        if(world.y>76.&&wake.w< -2.5){
          float radius=length(world.xz-wake.xy);
          float d=radius-6.87*wake.z;
          float h=exp(-1.341*abs(d))*(1.-smoothstep(.55,1.077,wake.z));
          float waves=cos(d*9.02+1.68*b.g);
          c+=h*(waves*.267+.138);
          ripple+=normalize(world.xz-wake.xy+vec2(.0001))*(waves*h*.424);
        }
        emit=c*vec3(.447,1.09,1.18)*night*(world.y>76.?.391:.643);
        reflectedRay=normalize(reflectedRay+vec3(ripple.x,0.,ripple.y));
        gloss=.564;
        reflectivity=.12;
      }else if(id>=231&&id<239){
        c*=artwork(id-71+8*int(floor(coords.y)),coords).rgb;
        emit=c*(.23+night*1.214);
      }else if(id>=223&&id<231){
        c*=artwork(152+id-223,coords).rgb;
        emit=c*night*.316;
        gloss=.111;
      }else if(id==220){
        reflectivity=.182+.376*fresnel;
        gloss=.923;
        float sheen=pow(sat(reflectedRay.y*.5+.46),2.);
        c*=.864+.183*sheen;
        emit=c*(.076+.11*night);
      }else if(id==221||id==222){
        c*=.34+.362*coords.y;
        if(id==221){
          vec2 p=vec2(coords.x*2.73,coords.y);
          float cover=0.;
          for(int i=0;i<2;i++){
            vec2 q=p-vec2(.68+1.35*float(i),.432);
            float seat=max(length(q*vec2(1.,1.36))-.262,-q.y-.09);
            float back=length(q*vec2(.733,1.))-.414;
            cover+=1.-smoothstep(.0,.054,min(seat,max(back,q.y+.071)));
          }
          c*=1.-.71*cover;
          c*=1.-.624*step(coords.y,.097);
        }
        reflectivity=.559+.463*fresnel;
        gloss=.94;
      }else if(id>=215&&id<=219){
        vec2 uv=coords-.5;
        float fade=1.-smoothstep(.042,.239,length(fwidth(coords)));
        if(id==215){
          float opening=step(abs(uv.x),.392)*step(abs(uv.y),.446);
          float gap=step(.187,fract(coords.y*9.))*step(.062,abs(uv.x));
          c*=mix(.62,1.-opening*gap*.773,fade);
          gloss=.529;
        }else if(id==216){
          float r=length(uv);
          if(r>.499)discard;
          float tire=length(abs(fract((uv+uv.yx*vec2(.76,-.76))*11.)-.5));
          float rings=step(.51,sin(r*126.))*.261;
          c*=mix(.714,r>.412? .517+rings:r<.139?.561+rings:.764+.153*sin(tire*12.),fade);
          c*=1.-.62*step(.425,r)*step(r,.452);
          gloss=.412;
        }else if(id==219){
          vec4 grain=texture2D(noiseImage,world.xz*.23);
          float edge=max(abs(uv.x),abs(uv.y))+.021*(grain.a-.42);
          if(edge>.494)discard;
          c*=.987+.243*(grain.g-.5)-.22*smoothstep(.469,.483,edge);
          gloss=.216+wet*.16;
        }else{
          vec2 tile=fract(coords);
          float line=step(.018,tile.y)*step(.057,tile.x);
          vec2 p=fract(coords*vec2(id==217?4.:10.,5.))-.5;
          float stud=id==217?abs(p.x):length(p);
          float bevel=smoothstep(.14,.364,stud);
          c*=mix(.896,.843+.148*line-.326*bevel+.169*step(p.x,0.),fade);
          gloss=.198;
        }
      }else if(id==213||id==214){
        vec2 uv=fract(coords)-.5;
        float fade=1.-smoothstep(.174,.814,fwidth(coords.x)+fwidth(coords.y));
        float rim=smoothstep(.42,.497,max(abs(uv.x),abs(uv.y)));
        if(id==213){
          vec2 lines=abs(fract(coords*vec2(4.,7.))-.5);
          c+=.123*max(lines.x,lines.y)*fade;
          reflectivity=.491;
          gloss=.953;
        }else{
          float r=length(uv);
          float a=atan(uv.y,uv.x);
          float blades=.5+.5*sin(6.*a+5.92*r+time*13.);
          float fan=.18+.147*blades+.192*smoothstep(.7,.95,sin(76.*r));
          c*=mix(.6,mix(fan,1.,smoothstep(.366,.451,r)),fade);
          gloss=.236;
        }
        c=mix(c,vec3(.563,.602,.667),rim*fade);
      }else if(id==205){
        c=mix(c,vec3(.022,.551,.727),.471);
        reflectivity=.822;
        gloss=.794;
        emit=c*(.175+night*.691);
      }else if(id==210||id==211){
        emit=c*(.551+fresnel*.931+.246*sin(time*3.74))+.174*vec3(.218,.762,.983);
      }else if(id>=181&&id<205){
        c*=artwork(id-53,coords).rgb;
        if(id<184||id>186)emit=c*(.29+night*1.117);
      }else if(id==${Fx.hillKey}){
        float note=floor(coords.x);
        vec4 decays=fract(hillNotes)*(1.-step(vec4(.5),abs(floor(hillNotes)-note)));
        float impact=max(max(decays.x,decays.y),max(decays.z,decays.w));
        vec3 shine=.54+.433*cos(vec3(1.3,3.4,5.5)+note*.494);
        vec2 uv=fract(coords);
        float edge=smoothstep(.39,.471,abs(uv.x-.5));
        float glossLine=smoothstep(.84,1.,abs(uv.y-.5)*2.);
        float grain=texture2D(noiseImage,world.xz*vec2(.714,.103)).b;
        c*=.92+.134*grain-.197*edge;
        reflectivity=.168+.126*wet;
        gloss=.496;
        c=mix(c,shine,impact*.887);
        emit=c*night*.238+shine*impact*(.659+.812*edge+glossLine*.724);
      }else if(id>=168&&id<181){
        float strike=pressed[id-168];
        c=mix(c,vec3(.98,.54,.125),strike);
        emit=vec3(1.,.61,.09)*strike*1.31;
      }else if(id>=40&&id<168){
        vec2 uv=coords;
        vec4 tex=artwork(id-40,uv);
        if(id<128){
          c*=tex.rgb;
          if(id==53||id==54||id>=64)emit=c*(.39+night*1.01);
          if(id==40||id==41)emit=c*(.123+night*.297);
        }else{
          vec2 cell=floor(uv);
          float roll=hash(cell+albedo.rg*17.+.144*float(id)+dot(world.xz,n.xz)*.009);
          vec3 sight=vec3(dot(ray.xz,vec2(n.z,-n.x)),ray.y,-dot(ray,n));
          if(id>=160){
            emit=displayWindow(id,uv,sight,night,depth,fresnel,roll,gloss,reflectivity);
            c=vec3(.053,.071,.089);
          }else{
            apartmentWindow(id,uv,sight,night,depth,fresnel,roll,tex,c,emit,gloss,reflectivity);
          }
        }
      }
      if(world.y<158.&&depth<817.&&id!=19&&!hero){
        vec2 town=(world.xz-vec2(${grid.west}.,${grid.north}.))/vec2(${grid.width}.,${grid.depth}.);
        vec4 street=texture2D(occlusion,town);
        float alt=world.y+4.-street.g*164.516;
        float nearFloor=1.-smoothstep(1.4,7.4,abs(alt));
        float darken=(street.r*.309+street.a*.196)*nearFloor;
        if(alt>2.&&depth<211.){
          vec2 delta=vec2(5.31/${grid.width}.,5.31/${grid.depth}.);
          vec2 center=town+delta*n.xz;
          vec4 high=vec4(texture2D(occlusion,center+vec2(delta.x,0.)).b,
            texture2D(occlusion,center-vec2(delta.x,0.)).b,
            texture2D(occlusion,center+vec2(0.,delta.y)).b,
            texture2D(occlusion,center-vec2(0.,delta.y)).b)*255.;
          float side=dot(smoothstep(2.,34.,high-world.y),vec4(.047));
          darken+=side*(1.-nearFloor)*(1.-smoothstep(112.,209.,depth));
        }
        skyFill*=1.-darken;
        lit*=1.-darken*.321;
      }
      vec3 sunColor=key*lit*(1.-.347*wet);
      vec3 col=c*(skyFill+sunColor)*ambient+emit;
      if(id==17)col*=.78;
      if(hero){
        col+=c*(vec3(.244,.208,.184)+dark*vec3(.112,.168,.153))*(1.-lit*.79);
        float edge=pow(1.-abs(dot(n,ray)),2.)*max(0.,dot(n,lightDir)+.281);
        col+=vec3(.96,.74,.31)*edge*(.73-.33*dark);
      }
      if(gloss>0.){
        float spec=max(0.,dot(reflectedRay,sun));
        col+=gloss*sunlit*(1.-dark)*vec3(1.,.76,.51)*(pow(spec,38.)*.48+pow(spec,370.)*.91);
      }
      if(reflectivity>0.){
        vec3 mirror=skyBase(reflectedRay);
        if(n.y<.6){
          float u=dot(reflectedRay.xz,vec2(.69,.72));
          float top=.073+texture2D(noiseImage,vec2(u*.46,.14)).b*.113;
          mirror=mix(mirror*.26,mirror,smoothstep(top-.25,top+.018,reflectedRay.y));
          mirror+=vec3(.119,.076,.204)*smoothstep(.16,.32,reflectedRay.y)*(1.-dark);
        }
        if(glassProbe.w>.0&&reflected<.5&&depth<114.){
          bool glazing=id>=128&&id<168;
          float radius=glazing?33.+.47*depth:24.+.39*depth;
          vec3 q=world-glassProbe.xyz;
          vec3 look=normalize(reflectedRay*radius+q);
          vec3 city=textureCube(cityImage,look).rgb/.72;
          float strength=1.-smoothstep(48.,114.,depth);
          mirror=mix(mirror,city*(glazing?1.018:1.103),strength*(glazing?.886:.837));
        }
        col+=reflectivity*(.54+.46*fresnel)*mirror;
      }
      if(streetGloss>0.&&(id==256||id==239||wet>.01)&&reflected<.5&&n.y>.99&&abs(world.y-streetLevel)<.051&&depth<96.){
        vec2 p=world.xz;
        vec4 grit=texture2D(noiseImage,p*.052);
        vec4 ripple=texture2D(noiseImage,p*.147+time*.077);
        float pool=smoothstep(.22,.72,.67*grit.a+.33*grit.b);
        vec4 map=streetVP*vec4(world,1.);
        vec2 uv=.5+.5*map.xy/map.w;
        float scatter=1.-pool*.85;
        uv+=(grit.bg+ripple.gb-.99)*vec2(.021,.063)*(id==256?.263:scatter+.15);
        vec2 d=vec2(.00095,.01)*scatter;
        vec3 reflection=texture2D(streetImage,uv).rgb*.44;
        reflection+=.28*(texture2D(streetImage,uv+d).rgb+texture2D(streetImage,uv-d).rgb);
        float blend=(id==256?.233+.581*fresnel:id==239?.313+.556*fresnel:wet*(.165+.46*fresnel+.252*pool))*(1.-smoothstep(58.,96.,depth));
        col=mix(col,reflection/.72,blend*(id==1||id==256||id==239?1.:id==2?.48:.26));
      }
      if(id==256&&wake.w< -1.5&&depth<31.){
        vec2 d=world.xz-wake.xy;
        if(dot(d,d)<18.){
          float shade=0.;
          float glitter=0.;
          vec2 noise=texture2D(noiseImage,world.xz*.161+time*.014).gb;
          for(int i=0;i<7;i++){
            float j=float(i);
            float a=j*1.914+time*(.63+.146*sin(j));
            vec2 axis=vec2(cos(a),sin(a));
            vec2 normal=vec2(axis.y,-axis.x);
            vec2 p=d+normal*(.46+.223*j)+.197*(noise-.5);
            p=vec2(dot(p,axis),dot(p,normal));
            p.y+=sin(10.2*time+4.61*p.x)*max(.0,-p.x)*.2;
            float fin=max(abs(p.y)-.227*abs(p.x),abs(p.x+.497)-.119);
            float radius=length(p*vec2(2.43,9.54));
            float back=1.-smoothstep(.641,1.214,radius);
            float tail=1.-smoothstep(-.021,.039,fin);
            shade+=max(back,tail);
            glitter+=back*(.45+.55*cos(3.*time+j))*smoothstep(.0,.052,p.y);
          }
          float ring=fract(time*.687);
          float film=(1.-smoothstep(.0,.093,abs(length(d)+noise.x*.22-1.424-ring*1.842)))*(1.-ring);
          float glow=sat(glitter+.541*film);
          col=mix(col,vec3(.031,.233,.312),sat(shade)*wake.z*.734);
          col+=vec3(.403,.874,.97)*glow*wake.z;
        }
      }
      if(id==256&&wake.w>0.&&depth<31.){
        vec2 p=world.xz-wake.xy;
        vec2 dir=vec2(sin(wake.z),-cos(wake.z));
        float along=4.56-dot(p,dir);
        float side=abs(dot(p,vec2(-dir.y,dir.x)));
        float run=smoothstep(-.38,1.145,along)*(1.-smoothstep(5.,18.,along));
        float edge=.722+along*.221;
        vec2 ripple=texture2D(noiseImage,world.xz*.106+dir*.078*time).rb;
        float foam=exp(-abs(edge-side+.42*(ripple.x-.5))*4.035)+.56*exp(-abs(edge+.416-side)*11.81);
        col=mix(col,vec3(.733,.899,.916)*(1.-.481*night),sat(foam*run*wake.w*ripple.y));
      }
      if(night>.0&&world.x>1611.&&world.x<1978.){
        vec3 palace=world-vec3(${keep.x}.,.0,${keep.z}.);
        if(abs(palace.z)<72.&&abs(palace.x)<64.&&world.y>.3){
          vec2 wall=abs(palace.xz+vec2(0.,11.));
          float keep=1.-smoothstep(.88,1.,max(wall.x/34.,wall.y/27.));
          float w=abs(n.x)>.514?palace.z:palace.x;
          float spot=abs(fract(w/11.)-.5);
          float light=(1.-smoothstep(.04,.129+world.y*.046,spot))*(1.-smoothstep(.01,13.5,world.y));
          float ramp=smoothstep(.32,2.941,world.y);
          float accent=.53+.49*max(.0,dot(n,normalize(vec3(sign(palace.x),-.43,sign(palace.z)))));
          col+=c*night*accent*ramp*(vec3(.922,.703,.433)*(.555*light+.436*keep)+vec3(.127,.236,.441)*(.655+.611*keep));
        }
        vec3 tower=world-vec3(${crownTower.x}.,.0,${crownTower.z}.);
        if(abs(tower.z)<35.&&abs(tower.x)<35.&&world.y>12.){
          float flood=smoothstep(225.,243.,world.y)+.179*smoothstep(123.,208.,world.y);
          col+=night*flood*c*vec3(.671,.411,.162);
        }
      }
      if(abs(world.x-${comet.x})<16.813&&abs(world.z-${comet.z})<29.49&&world.y<9.47){
        vec2 p=abs(world.xz-vec2(${comet.x},${comet.z}));
        float spot=1.-smoothstep(2.232,5.75,length(p-vec2(${comet.display},${comet.gallery})));
        float top=(1.-smoothstep(3.656,6.392,world.y))*smoothstep(.31,.87,world.y);
        float key=spot*top*(.389+.183*night);
        float rimLight=pow(sat(1.-abs(dot(n,ray))),2.13)*key;
        col+=key*c*vec3(1.12,.904,.763)*(.827+n.y*.257-.209*n.z)+rimLight*vec3(.121,.171,.272);
        float center=(1.-smoothstep(6.721,8.28,length(p)))*smoothstep(3.918,5.097,world.y)*(1.-smoothstep(8.116,9.36,world.y));
        col+=center*c*(.119+.534*night)*vec3(.59,.73,1.16)*(.886-.314*n.y);
      }
      if(world.x>${foundry.x - foundry.span}.&&world.x<${foundry.x + foundry.span}.&&abs(world.z+${-foundry.z}.)<51.&&world.y<32.){
        vec3 stage=world-vec3(${foundry.x}.,14.,${foundry.z}.);
        float rise=1.-smoothstep(15.,29.,abs(stage.x));
        float top=1.-smoothstep(8.,17.,abs(stage.y));
        float key=(.23+.287*night)*rise*top*(1.-smoothstep(11.,22.,abs(stage.z)));
        col+=c*(.58+.42*n.z)*key*vec3(1.,.826,.619);
        vec3 model=world-vec3(${elephant.x}.,9.83,${elephant.z - 3});
        float beam=(1.-smoothstep(8.7,15.6,length(model.xz)))*smoothstep(.231,5.324,world.y)*(1.-smoothstep(18.66,23.18,world.y));
        float edge=max(0.,dot(n,vec3(-.63,.644,-.467)));
        float fill=max(0.,dot(n,vec3(.766,.231,-.599)));
        float kick=pow(max(.0,1.-abs(dot(n,ray))),2.16);
        col+=beam*(.826+.371*night)*(c*(vec3(.171,.146,.151)+vec3(.349,.226,.116)*edge+vec3(.106,.234,.327)*fill)+vec3(.133,.095,.059)*kick);
        vec2 canopy=abs(world.xz-vec2(${singingEngine.x},${singingEngine.z}));
        float glow=(1.-smoothstep(2.97,4.37,canopy.x))*(1.-smoothstep(9.,11.63,canopy.y))*smoothstep(1.1,8.,world.y)*(1.-smoothstep(13.97,16.21,world.y));
        col+=glow*((.283+.233*night)*c*vec3(1.113,.977,.732)*(.88-.38*n.x)+kick*vec3(.077,.096,.138));
      }
      if(night>.001&&abs(world.x-${pivot.x})<13.&&abs(world.z+${-pivot.z})<13.&&world.y<10.32){
        float cone=1.-smoothstep(9.47,12.36,length(world.xz-vec2(${pivot.x},${pivot.z})));
        float rail=smoothstep(.765,4.373,world.y)*(1.-smoothstep(8.36,10.316,world.y));
        col+=night*cone*rail*c*vec3(.394,.317,.228)*(.827+.255*n.y);
      }
      if(world.y<4.5&&depth<95.&&world.z> -19.1&&world.z<7.51&&abs(abs(world.x-1760.)-78.)<14.34){
        vec2 p=vec2(abs(abs(world.x-1760.)-78.),world.z-7.44);
        float edge=1.-smoothstep(13.88,14.33,p.x);
        float shelves=smoothstep(11.644,12.7,p.x)+smoothstep(21.,24.,-p.y)+smoothstep(4.166,5.113,p.x)*(1.-smoothstep(1.092,2.36,abs(p.y+1.594)));
        float rotunda=1.-smoothstep(.573,1.972,length(p-vec2(7.35,-9.15)));
        float lamp=id==7?.596:.0;
        vec3 tint=world.x<1760.?vec3(1.03,.823,.741):vec3(.821,.961,1.123);
        float lit=(.161+.389*min(1.,shelves)+.321*rotunda)*smoothstep(.13,.65,world.y)+lamp;
        col+=c*tint*lit*edge*(1.-smoothstep(60.,95.,depth))*(1.-.458*night);
      }
      if(world.y<4.5&&depth<88.&&abs(world.x+152.)<53.3&&abs(world.z+584.)<53.3){
        vec2 crosswalk=world.xz-vec2(-152.,-584.);
        vec2 site=abs(crosswalk)-34.;
        vec2 card=sign(crosswalk);
        bool turns=card.x==card.y;
        vec2 shop=turns?site.yx:site;
        vec2 axis=card*n.xz;
        vec2 normal=turns?axis.yx:axis;
        float edge=1.-smoothstep(18.85,19.17,max(abs(shop.x),abs(shop.y)));
        float aisle=1.-smoothstep(1.74,3.75,min(abs(shop.x-2.301),abs(shop.y-2.301)));
        float room=smoothstep(2.973,6.96,min(shop.x,shop.y));
        float fill=aisle*(.153+.126*max(0.,n.y));
        if(room>.0){
          vec2 stepSize=vec2(2.711,3.961);
          vec2 origin=vec2(6.513,8.317);
          vec2 source=clamp(floor((shop-origin)/stepSize+.5),vec2(0.),vec2(4.,2.))*stepSize+origin;
          vec2 d=source-shop;
          float h=3.217-world.y;
          float spot=(1.-smoothstep(.196,.65+.47*max(0.,h),length(d)))*smoothstep(-.23,.38,h);
          float facing=max(.0,(dot(d,normal)+n.y*h)*inversesqrt(dot(d,d)+h*h+.01));
          float shelves=smoothstep(17.1,18.732,max(shop.x,shop.y))*(1.-smoothstep(3.11,3.78,world.y));
          fill+=room*(.305+.097*max(0.,n.y)+shelves*.435+(.309+.377*facing)*spot);
        }
        vec3 tint=card.y<0.?(card.x<0.?vec3(1.061,.777,.543):vec3(1.,.852,.828)):
          (card.x<0.?vec3(.628,.926,1.11):vec3(1.,.852,.617));
        if(card.x<0.&&card.y>0.&&room>0.){
          vec2 d=vec2(abs(shop.x-12.171)-1.371,shop.y-16.99);
          float face=(1.-smoothstep(.13,1.27,length(d)))*(1.-smoothstep(.5,1.23,abs(world.y-1.811)));
          col+=c*face*vec3(.541,.406,.237);
        }
        if(id==259)fill*=.596;
        float lamp=id==7?.722:0.;
        col+=c*tint*edge*(1.-smoothstep(52.,87.,depth))*(fill+(aisle+room)*lamp)*(hero?.651:1.);
      }
      if(world.y>51.29&&world.y<57.6&&depth<118.&&abs(world.x+118.)<19.34&&abs(world.z+550.)<19.34){
        vec2 p=world.xz+vec2(118.,550.);
        float h=world.y-51.362;
        vec2 b=p-vec2(4.017,-11.641);
        float bar=(1.-smoothstep(3.634,6.988,abs(b.x)))*(1.-smoothstep(1.42,5.82,abs(b.y)));
        float nearBar=length(vec2(b.x-clamp(floor(b.x/1.116+.5),-4.,4.)*1.116,b.y));
        float down=1.-smoothstep(2.732,4.217,h);
        float sun=bar*down*(.263+.43*night)*(.787+.37*n.y+.62*(1.-smoothstep(.06,1.463,nearBar)));
        vec2 pool=abs(p+vec2(4.871,2.019))-vec2(7.419,4.371);
        float wave=1.-smoothstep(.176,4.482,abs(max(pool.x,pool.y)));
        float caustic=sin(time*2.012+p.x*1.73+.713*cos(p.y*1.722+time*.792));
        vec2 grid=abs(p)-vec2(14.601,0.);
        float lane=min(length(vec2(grid.x,max(.0,abs(p.y)-6.06))),length(vec2(max(.0,abs(p.x)-14.),p.y-6.32)));
        float warm=1.-smoothstep(.37,4.627,lane);
        float rim=smoothstep(15.572,19.,max(abs(p.x),abs(p.y)));
        float door=1.-smoothstep(1.2,4.1,length(p-vec2(11.463,14.769)));
        vec3 color=vec3(1.,.682,.387)*(sun+night*(warm*.469+door*.454));
        color+=vec3(.162,.761,.893)*wave*night*(.36+.088*caustic)*down;
        color+=night*(vec3(.142,.112,.086)+rim*vec3(.216,.121,.077));
        col+=color*c*(1.-smoothstep(69.,117.,depth));
      }
      if(readingLight.w>.0&&depth<18.){
        vec3 v=readingLight.xyz-world;
        float len=length(v);
        float facing=.39+.61*max(0.,dot(n,v)/max(.001,len));
        float light=readingLight.w*facing*(1.-smoothstep(.29,8.8,len))/(1.+.166*len*len);
        col+=c*vec3(1.,.746,.449)*light;
      }
      if(!hero&&lightsOn>.0&&depth<55.){
        vec3 v=world-lampAt;
        float lengthV=length(v);
        vec3 dir=v/max(.01,lengthV);
        float cone=smoothstep(.826,.975,dot(dir,lampDir));
        float incidence=.44+.56*sat(dot(n,-dir)*2.21);
        float beam=lightsOn*cone*incidence*smoothstep(.24,1.18,lengthV)*(1.-smoothstep(2.,16.,lengthV));
        col+=beam*c*vec3(1.02,.917,.662)*mix(1.,.44,smoothstep(.297,.9,max(col.r,max(col.g,col.b))));
      }
      float highView=smoothstep(43.,157.,cameraPosition.y);
      if(night>0.&&depth<192.+highView*752.){
        vec4 lamp=texture2D(pavement,(world.xz-vec2(${grid.west}.,${grid.north}.))/vec2(${grid.width}.,${grid.depth}.));
        float above=world.y+3.-lamp.a*164.516;
        float groundFalloff=1.-smoothstep(3.3,8.4,abs(above));
        col+=night*c*lamp.rgb*groundFalloff*(hero?.416:1.)*(.724+.331*n.y)*(1.-smoothstep(118.+highView*448.,192.+highView*752.,depth));
        if(depth<76.&&reflected<.5&&(n.y>.4||id==39)){
          vec3 roadLight=vec3(0.);
          for(int i=0;i<6;i++){
            vec4 source=carLights[i],data=carParams[i];
            vec2 v=world.xz-source.xy;
            vec2 forward=source.zw;
            float along=dot(v,forward);
            float lateral=abs(dot(v,vec2(forward.y,-forward.x)));
            float d=along-data.y;
            float up=world.y-data.x;
            float amount=data.w*(1.-smoothstep(1.46,3.8,abs(up)));
            float width=1.07+.241*d;
            float head=smoothstep(-.34,1.764,d)*(1.-smoothstep(4.,16.,d));
            head*=1.-smoothstep(.416,1.,lateral/max(.044,width));
            head*=.96+.48*exp(-abs(lateral-.675)*2.);
            float tail=1.-smoothstep(.13,3.11,length(vec2(along+data.y+1.,lateral*1.61)));
            roadLight+=amount*(head*vec3(1.05,.936,.782)+tail*vec3(1.01,.082,.021)*(.274+.738*data.z));
            if(id==39&&abs(along+data.y)<.38&&lateral<1.17)col+=vec3(.871,.13,.041)*data.z;
          }
          if(id!=39)col+=night*c*roadLight*(hero?.226:.876+wet*.421);
        }
      }
      if(night>0.&&depth<95.){
        vec2 prism=world.xz-vec2(-152.,-584.);
        float neon=(1.-smoothstep(11.,55.,length(prism)))*(1.-smoothstep(9.,32.,world.y));
        col+=c*night*neon*(hero?.46:1.)*mix(vec3(.206,.655,1.19),vec3(.858,.22,.71),.5+.5*sin(time*.746+prism.x*.151));
        vec2 stage=world.xz-vec2(-189.,-87.);
        float concert=(1.-smoothstep(2.,21.,length(stage*vec2(1.19,.77))))*(1.-smoothstep(4.,12.,world.y));
        float spot=.5+.5*cos(stage.x*.35+time*1.7+stage.y*.27);
        vec3 flood=mix(vec3(.338,.714,1.13),vec3(1.25,.252,.573),spot);
        col+=c*concert*night*flood*(.47+bands[2]*.79);
        vec2 p=world.xz-vec2(-115.,71.);
        float market=(1.-smoothstep(4.,19.,min(abs(p.x),abs(p.y))))*(1.-smoothstep(20.,31.,max(abs(p.x),abs(p.y))));
        float signs=(1.-smoothstep(18.,74.,length(world.xz-vec2(226.,-114.))));
        col+=c*night*market*vec3(.824,.305,.134)*(.65+.2*cos(p.y*1.03)+.2*cos(p.x))*(1.-smoothstep(4.,10.,world.y));
        col+=c*night*signs*mix(vec3(.058,.426,.636),vec3(.625,.083,.445),.51+.46*sin(world.x*.17))*(1.-smoothstep(4.,16.,world.y));
      }
      if(world.z>1011.&&world.z<1097.&&abs(world.x-122.)<53.4&&world.y<29.2&&id!=205){
        float side=abs(world.x-122.);
        float tank=smoothstep(4.97,6.1,side)+smoothstep(5.5,7.12,world.y);
        float water=sat(tank)*smoothstep(0.,3.2,43.-abs(world.z-1054.));
        if(id==212)water=1.;
        vec2 uv=world.xz+.534*world.y;
        vec4 a=texture2D(noiseImage,uv*.022+time*vec2(.009,-.015));
        vec4 b=texture2D(noiseImage,(uv+a.bg*1.207)*.051+time*vec2(.015,.012));
        float pattern=1.-smoothstep(.007,.104,abs(a.b+b.b-1.));
        float foam=1.-smoothstep(.012,.17,abs(a.g+b.r-1.));
        float caustic=pattern*.66+.246*foam;
        float sunlight=sat(.61+n.y*.387+n.x*.136);
        vec2 flow=cameraPosition.xz+(ray.xz+vec2(.37,.09)*ray.y)*14.;
        vec4 ripple=texture2D(noiseImage,flow*.019+time*vec2(.005,-.0027));
        float beam=.146+smoothstep(.15,.84,ripple.a)*.622+.181*ripple.b;
        float deep=smoothstep(-.24,.94,ray.y)*(.343+.68*beam);
        vec3 waterColor=mix(vec3(.006,.052,.171),vec3(.027,.632,.867),deep);
        vec3 aquatic=c*(vec3(.209,.319,.472)+vec3(.478,.831,1.111)*sunlight+vec3(.368,.741,.872)*caustic*sunlight)+emit;
        aquatic+=vec3(.067,.318,.437)*fresnel*.514;
        if(id==207)aquatic=c*(.921+.371*sunlight+.388*caustic)+vec3(.036,.153,.163)*fresnel;
        if(id==208||id==209)aquatic=c*vec3(.724,.964,1.16)*(.806+.362*sunlight+.284*caustic);
        float falloff=id==207?.0264:(id>=208&&id<=211?.037:.0571);
        float mist=1.-exp(-max(0.,depth-3.816)*falloff);
        if(id==212){
          aquatic=waterColor;
          mist=1.;
        }
        aquatic=mix(aquatic,waterColor,mist);
        float shafts=smoothstep(.517,.79,ripple.b)*(.193+.807*beam);
        aquatic+=vec3(.076,.377,.484)*mist*(.206*beam+.338*shafts)*smoothstep(-.226,.55,ray.y);
        col=mix(col*.597+c*vec3(.036,.242,.417)*(.71+.71*caustic)+emit*.511,aquatic,water);
      }
      col=fog(col,ray,depth*(id==20?3.8:1.),world.y);
      gl_FragColor=vec4(col*.72,1.);
    }`,
  });
}
