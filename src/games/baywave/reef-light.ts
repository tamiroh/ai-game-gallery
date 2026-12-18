import * as T from "three";
import { dice } from "./map";
import { reefCenter } from "./reef";
import type { Light } from "./light";
export const sea = {
  sky: 0,
  sand: 1,
  rock: 2,
  wood: 3,
  metal: 4,
  shrub: 5,
  coral: 6,
  tip: 7,
  fan: 8,
  ribbon: 9,
  school: 10,
  fish: 11,
  scale: 12,
  pearl: 13,
  shell: 14,
  flipper: 15,
  ray: 16,
  dolphin: 17,
  tail: 18,
  shark: 19,
  eye: 20,
  jelly: 21,
  tentacle: 22,
  skin: 23,
  anemone: 24,
  clown: 25,
  lion: 26,
  star: 27,
  luminous: 28,
  octopus: 29,
  fin: 30,
  silk: 31,
  beak: 32,
  spot: 33,
};
function rippling() {
  const side = 384,
    n = 9;
  const r = dice(76091);
  const tile = Array.from({ length: n * n }, () => [0.08 + 0.84 * r(), 0.08 + 0.84 * r()]);
  const map = new Uint8Array(side * side);
  for (let j = 0; j < side; j++)
    for (let i = 0; i < side; i++) {
      const x = (i * n) / side + 0.15 * Math.sin(j * 0.0818),
        z = (j * n) / side + 0.1317 * Math.cos(0.06545 * i);
      const ix = Math.floor(x),
        iz = Math.floor(z);
      let a = 8,
        b = 8;
      for (let h = iz - 1; h <= iz + 1; h++)
        for (let k = ix - 1; k <= ix + 1; k++) {
          const p = tile[((k + n) % n) + n * ((h + n) % n)];
          const d = (x - k - p[0]) ** 2 + (z - h - p[1]) ** 2;
          if (d < a) {
            b = a;
            a = d;
          } else if (d < b) b = d;
        }
      const q = Math.sqrt(b) - Math.sqrt(a);
      map[i + side * j] = 243 * Math.exp(-q * q * 76) + 12 * Math.exp(-3 * q);
    }
  const t = new T.DataTexture(map, side, side, T.RedFormat);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.generateMipmaps = t.needsUpdate = true;
  return t;
}
const vertex = `
  attribute vec4 tint;
  uniform float t;
  varying vec3 world,nrm,albedo,local;
  varying vec2 st;
  varying highp float materialId;
  void main(){
    materialId=tint.a;
    int kind=int(materialId+.5);
    vec3 p=position;
    vec3 n=normal;
    local=position;
    albedo=tint.rgb/255.;
    st=uv;
    float seed=0.;
    #ifdef USE_INSTANCING
      seed=instanceMatrix[3].x*.713+instanceMatrix[3].z*2.314;
    #endif
    if(kind==9||kind==24||kind==8){
      float bend=max(0.,p.y);
      float q=.134*sin(1.22*t+seed+p.y*2.13+p.z)+.091*sin(t*1.93+seed*.19+p.x*1.181);
      p.x+=q*bend*(kind==8?.363:1.);
      p.z+=.078*bend*sin(t*1.664+p.x*1.717+seed);
    }
    if(kind==10||kind==11||kind==12||kind==25||kind==26||kind==30){
      float wave=(kind==10?9.:kind==26?2.45:5.1)*t+seed+4.78*p.z;
      float amt=max(.0,.171-p.z);
      p.x+=sin(wave)*(.014+.363*amt*amt);
      n.z-=n.x*cos(wave)*amt*.273;
      if(kind==30)p.y+=.047*sin(7.131*t-p.z)*abs(p.x);
    }
    if(kind==15){
      float flutter=sin(t*2.251+.45*p.z);
      float side=sign(p.x),reach=max(.0,abs(p.x)-.371);
      float a=flutter*.633-.12;
      p.y+=sin(a)*reach;
      p.x+=side*(cos(a)-1.)*reach;
      p.z+=reach*.184*cos(2.251*t);
      n.xy=mat2(cos(a),side*sin(a),-side*sin(a),cos(a))*n.xy;
    }
    if(kind==16){
      float reach=max(.0,abs(p.x)-.45);
      float a=t*2.563-reach*1.127+.441*p.z;
      p.y+=.61*reach*sin(a);
      n.x-=sign(p.x)*n.y*.61*(sin(a)-1.127*reach*cos(a));
    }
    if(kind==17||kind==18){
      float k=max(0.,-p.z+.226);
      float a=t*4.237+p.z*1.158;
      p.y+=k*k*.198*sin(a);
      n.z+=n.y*k*.418*sin(a);
    }
    if(kind==19){
      float a=t*1.732+p.z*.46;
      float d=max(0.,1.-p.z);
      p.x+=sin(a)*.0471*d*d;
      n.z+=n.x*.0942*d*sin(a);
    }
    if(kind==21||kind==22){
      float a=2.341*t+seed-p.y*2.021;
      float pulse=.888+.139*sin(a);
      p.xz*=pulse;
      p.y+=.133*sin(2.341*t+seed);
      if(kind==22){
        p.x+=.177*sin(a+p.z*4.7)*min(-p.y,1.827);
        p.z+=.171*cos(a+p.x*2.143)*min(-p.y,1.73);
      }
    }
    if(kind==29){
      float a=1.911*t+p.x*4.441+p.z*3.217;
      p.y+=length(p.xz)*.127*cos(a);
    }
    #ifdef USE_INSTANCING
      p=(instanceMatrix*vec4(p,1.)).xyz;
      n=mat3(instanceMatrix)*n;
    #endif
    nrm=normalize((vec4(normalMatrix*n,0.)*viewMatrix).xyz);
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`;
const fragment = `
  precision highp sampler2DShadow;
  uniform vec3 origin,keyLight;
  uniform sampler2D noiseImage,caustic;
  uniform float t,dark,shadowStep;
  uniform sampler2DShadow shadowImage;
  uniform mat4 shadowVP;
  varying vec3 world,nrm,albedo,local;
  varying vec2 st;
  varying highp float materialId;
  float sat(float x){return clamp(x,0.,1.);}
  float shade(vec3 pos,float angle){
    vec3 p=(shadowVP*vec4(pos,1.)).xyz*.5+.5;
    float edge=max(abs(p.x-.5),abs(p.y-.5));
    if(edge>=.499)return 1.;
    p.z-=.00014+.00031*(1.-angle);
    vec2 tap=vec2(.452,.059)*shadowStep;
    mat2 spin=mat2(-.737,.675,-.675,-.737);
    float sum=0.;
    for(int i=0;i<6;i++){
      sum+=texture(shadowImage,p+vec3(tap,0.));
      tap=spin*tap*1.317;
    }
    return mix(sum/6.,1.,smoothstep(.417,.49,edge));
  }
  float rays(vec3 ro,vec3 v,float d){
    float len=min(d,min(49.,abs(ro.y)/max(.041,v.y)));
    vec2 axis=keyLight.xz/keyLight.y;
    vec2 pos=(ro.xz-axis*ro.y)*.041;
    vec2 stepUV=(v.xz-axis*v.y)*(.041*len/9.);
    vec2 uv=pos+stepUV*.45;
    float sum=0.;
    for(int i=0;i<9;i++){
      vec4 n=texture2D(noiseImage,uv+vec2(.0051,.0018)*t);
      float beam=smoothstep(.52,.972,.37*n.b+.63*n.a);
      sum+=beam;
      uv+=stepUV;
    }
    float ray=.103+pow(sat(dot(v,keyLight)*.5+.5),4.)*.426;
    return (sum*.166)*ray*(1.-exp(-len*.138))*(1.-.74*dark);
  }
  vec3 horizon(vec3 v,float dep){
    float up=pow(sat(.351+v.y*.719),1.57);
    vec3 deep=mix(vec3(.035,.128,.323),vec3(.089,.047,.245),dark);
    vec3 aqua=mix(vec3(.117,.761,.911),vec3(.064,.356,.555),dark);
    float sun=pow(sat(dot(v,keyLight)),5.);
    return mix(deep,aqua,sat((.346+up)*exp(-dep*.041)))+vec3(.106,.164,.126)*sun*(1.-dark);
  }
  vec3 sky(vec3 v,vec3 ro){
    vec3 col=horizon(v,-ro.y);
    if(v.y<=.026)return col;
    vec2 p=ro.xz+v.xz*abs(ro.y)/v.y;
    vec4 a=texture2D(noiseImage,p*.053+vec2(.008,.004)*t);
    vec4 b=texture2D(noiseImage,p*.11-vec2(.004,.009)*t);
    vec2 warp=(a.ba+b.ba-1.);
    vec3 dir=normalize(v+vec3(warp.x,.0,warp.y)*.17);
    float hole=smoothstep(.596,.702,dir.y);
    float k=pow(sat(dot(dir,keyLight)),86.);
    float sun=(k+pow(k,6.)*.97)*(1.-dark*.693);
    vec3 window=mix(vec3(.381,.818,.927),vec3(.178,.428,.685),dark);
    vec3 wave=mix(col*(1.036+.11*a.a),window,hole);
    float edges=texture2D(caustic,p*.049+t*.007+warp*.056).r;
    wave+=vec3(.454,.912,.995)*edges*.273*(1.-dark*.715);
    wave+=vec3(.264,.48,.43)*(a.b+b.b-1.)*.361+vec3(1.234,1.127,.91)*sun;
    return mix(col,wave,smoothstep(.062,.45,v.y)*exp(ro.y*.023/v.y));
  }
  float caustics(vec3 p){
    vec2 uv=(p.xz-keyLight.xz*p.y/keyLight.y)*.106;
    vec4 w=texture2D(noiseImage,uv*.423+vec2(.0021,.0114)*t);
    vec2 warp=.065*(w.ba-.5);
    float a=texture2D(caustic,uv+vec2(.008,.0062)*t+warp).r;
    float b=texture2D(caustic,uv*1.173-vec2(.009,.0067)*t+warp*.643).r;
    return a*b+.191*(a+b);
  }
  void main(){
    int kind=int(materialId+.5);
    vec3 p=world-origin,ro=cameraPosition-origin;
    vec3 v=world-cameraPosition;
    float d=length(v);
    v/=max(d,.001);
    float dep=-ro.y;
    vec3 col;
    float beam=rays(ro,v,d);
    if(kind==0)col=sky(v,ro);
    else{
      vec3 n=normalize(nrm);
      vec3 axis=p+vec3(.172,.32,.152)*p.y;
      vec2 uv=axis.xz+axis.y*vec2(.18,.971);
      vec4 a=texture2D(noiseImage,uv*.136);
      vec4 b=texture2D(noiseImage,uv*.837);
      vec3 coat=albedo;
      float light=0.;
      float spec=.0;
      if(kind==1||kind==2){
        float grit=.073*(a.g-.5)+.14*(b.r-.5)+.246*(a.b-.5);
        float ridge=sin(p.z*14.01+2.*sin(p.x*1.73)+a.a*2.13+p.x*7.24);
        if(kind==1){
          n.xz+=ridge*vec2(.061,.091);
          coat*=1.+.069*ridge+grit;
        }else{
          n.xz+=(a.gb-.5)*.31+(b.gb-.5)*.127;
          coat*=1.+grit*1.913;
          coat=mix(coat,vec3(.203,.492,.309),smoothstep(.47,.87,a.a)*max(.0,n.y));
        }
        n=normalize(n);
      }else if(kind==3){
        coat*=.731+.527*a.g+.123*sin(p.y*63.+a.a*21.);
      }else if(kind==4||kind==13||kind==20)spec=.663;
      else if(kind==6||kind==7||kind==8||kind==24||kind==27){
        coat*=.824+.381*b.g;
        light=(kind==7?.247:kind==8?.142:.058)+dark*(kind==7?.84:kind==8?.634:.379);
      }else if(kind==9){
        coat*=.536+sat(1.71*st.y)*.63;
        light=.087;
      }else if(kind==25||kind==26){
        float z=local.z,y=cos(st.x*6.28318);
        if(kind==25){
          float band=min(min(abs(z+.226+.024*y),abs(z+.028+.035*y)),abs(z-.166+.049*y));
          coat=mix(vec3(1.,.95,.871),vec3(.061,.088,.139),smoothstep(.021,.025,band));
          coat=mix(coat,mix(vec3(.996,.379,.127),vec3(1.,.674,.207),sat(-y)),smoothstep(.04,.044,band));
        }else{
          float stripe=sin((z+.027*cos(y*6.)-.041*y)*62.87);
          coat=mix(vec3(.66,.156,.139),vec3(1.,.863,.714),smoothstep(-.134,.1,stripe));
        }
        spec=.211;
      }else if(kind==14||kind==23){
        coat*=.833+.274*a.b+.249*b.r;
        spec=.23;
      }else if(kind==19){
        float point=sin(26.*local.z+sin(15.*local.y))*sin(26.*(local.x+local.y)+.48*sin(11.*local.z));
        coat=mix(coat,vec3(.797,.972,.937),smoothstep(.761,.893,point)*smoothstep(-.355,.27,n.y));
        spec=.136;
      }else if(kind==21||kind==22){
        light=.632+dark*.627;
        spec=.581;
      }else if(kind==28)light=1.56;
      else if(kind>=10)spec=.184;
      float angle=sat(dot(n,keyLight));
      float shadow=shade(world+n*.035,angle);
      float film=caustics(p)*(.79+.083*a.a)*exp(p.y*.035);
      float daylight=1.-dark*.856;
      float rim=pow(1.-sat(dot(n,-v)),3.);
      float fill=sat(.54+.45*n.y);
      float spot=pow(sat(dot(n,normalize(keyLight-v))),38.);
      vec3 tint=mix(vec3(1.043,1.,.93),vec3(.481,.891,1.09),sat(-p.y*.037));
      vec3 ambient=mix(vec3(.223,.326,.537),vec3(.509,.706,.829),fill);
      float lamp=1.-smoothstep(1.,12.,d);
      vec3 warm=vec3(.996,.936,.809)*lamp*(.186+.512*dark)*(.532+.57*sat(dot(n,-v)));
      col=coat*(ambient*(.711-.471*dark)+tint*angle*shadow*(.592+.939*film)*daylight+warm);
      col+=vec3(.576,.971,1.)*(rim*(spec*.74+.047)+shadow*(spot*spec+.087*film*angle))*(1.-dark*.62);
      if(kind==21||kind==22){
        float edge=pow(1.-sat(dot(n,-v)),1.57);
        col=coat*vec3(.81,.874,1.)*(.672+edge*.613)+vec3(.293,.109,.271)*sat(.564-n.y)+spec*spot;
        if(kind==22)col=mix(col,vec3(.843,.694,.956),.52);
      }else col+=coat*light;
      if(kind==1)col*=vec3(.817,.847,.893);
      vec3 fog=horizon(v,max(.0,dep-.244*(p.y-ro.y)*(1.-smoothstep(16.,67.,d))));
      vec3 extinction=vec3(.083,.044,.036)*(1.+.29*dark);
      vec3 transmission=exp(-max(.0,d-1.13)*extinction)*(1.-smoothstep(42.,82.,d));
      col=mix(fog,col,transmission);
    }
    col+=beam*vec3(.6,.928,1.);
    gl_FragColor=vec4(col,1.);
  }
`;
export function reefMaterial(light: Light) {
  const caustic = rippling();
  const uniforms = {
    noiseImage: light.noiseImage,
    caustic: { value: caustic },
    t: { value: 0 },
    dark: light.dark,
    origin: { value: new T.Vector3(reefCenter.x, reefCenter.y, reefCenter.z) },
    keyLight: light.lightDir,
    shadowImage: light.shadowImage,
    shadowStep: light.shadowStep,
    shadowVP: light.shadowVP,
  };
  const paint = new T.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment });
  const depth = new T.ShaderMaterial({
    uniforms,
    vertexShader: vertex,
    fragmentShader: `void main(){gl_FragColor=vec4(1.);}`,
  });
  paint.addEventListener("dispose", () => {
    caustic.dispose();
    depth.dispose();
  });
  return { paint, depth };
}
