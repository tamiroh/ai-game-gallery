import { jazzOrigin } from "./bluehour";
import * as T from "three";
import { type Light } from "./light";
import { stageCenter } from "./visits";
import { Kit } from "./kit";

export function concertMaterial(light: Light, club = false) {
  const center = club ? jazzOrigin : stageCenter;
  return new T.ShaderMaterial({
    defines: club ? { CLUB: 1 } : {},
    uniforms: {
      noiseImage: light.noiseImage,
      keyLight: light.lightDir,
      shadowImage: light.shadowImage,
      shadowVP: light.shadowVP,
      shadowStep: light.shadowStep,
      rhythm: light.rhythm,
      origin: { value: new T.Vector3(center.x, center.y, center.z) },
    },
    vertexShader: `
    attribute vec4 tint;
    varying vec3 world,nrm,albedo;
    varying highp float materialId;
    void main(){
      vec4 point=vec4(position,1.);
      vec3 face=normal;
      #ifdef USE_INSTANCING
        point=instanceMatrix*point;
        face=mat3(instanceMatrix)*face;
      #endif
      world=(modelMatrix*point).xyz;
      nrm=normalize((vec4(normalMatrix*face,0.)*viewMatrix).xyz);
      albedo=tint.rgb/255.;
      materialId=tint.a;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
    fragmentShader: `
    precision highp sampler2DShadow;
    uniform sampler2DShadow shadowImage;
    uniform sampler2D noiseImage;
    uniform vec3 keyLight,origin;
    uniform mat4 shadowVP;
    uniform float shadowStep,rhythm;
    varying vec3 world,nrm,albedo;
    varying highp float materialId;
    float sat(float a){return clamp(a,0.,1.);}
    float shadow(vec3 n,float angle){
      vec3 p=(shadowVP*vec4(world+n*(.0032+.0071*(1.-angle)),1.)).xyz*.5+.5;
      float edge=max(abs(p.x-.5),abs(p.y-.5));
      if(edge>.499||p.z<.0||p.z>1.)return 1.;
      float z=p.z-.000112-.000131*(1.-angle);
      float sum=0.;
      vec2 tap=vec2(.417,.759)*shadowStep;
      mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
      for(int i=0;i<8;i++){
        sum+=texture(shadowImage,vec3(p.xy+tap,z));
        tap=spin*tap*1.216;
      }
      return mix(sum*.125,1.,smoothstep(.43,.498,edge));
    }
    float lobe(vec3 v,vec3 dir,float power){
      return pow(max(0.,dot(v,dir)),power);
    }
    #ifdef CLUB
    float haze(vec3 p,vec3 ray,vec3 lamp,vec3 aim){
      vec3 axis=normalize(aim-lamp);
      vec3 d=lamp-p;
      float k=dot(ray,axis);
      float t=(dot(d,ray)-k*dot(d,axis))/max(.02,1.-k*k);
      float len=distance(p,cameraPosition-origin);
      float run=clamp(t,.0,len);
      vec3 delta=ray*run-d;
      float depth=dot(delta,axis);
      float radius=.105+.143*depth;
      float r=length(delta-axis*depth);
      return (1.-smoothstep(radius*.13,radius,r))*smoothstep(-.24,.6,depth)*(1.-smoothstep(5.61,9.2,depth))*sat(run*.754)*sat((len-run)*.961);
    }
    #endif
    void main(){
      int kind=int(materialId+.5);
      vec3 p=world-origin;
      vec3 n=normalize(nrm),albedoHere=albedo;
      vec3 view=normalize(cameraPosition-world);
      vec3 reflected=reflect(-view,n);
      float angle=max(.0,dot(n,keyLight));
      float vis=shadow(n,angle);
      float side=smoothstep(7.3,14.3,abs(p.x));
      float up=smoothstep(2.3,14.,p.y);
      float rear=1.-smoothstep(-10.6,-5.4,p.z);
      float aisle=smoothstep(5.6,10.,p.z);
      float concert=1.-.617*aisle;
      float white=angle*vis;
      float edge=pow(1.-abs(dot(view,n)),3.);
      float gold=kind==10?1.:0.;
      vec3 light=vec3(.345,.275,.345)+n.y*vec3(.137,.144,.244);
      vec3 beam=vec3(1.,.814,.632)*white*(.869+.142*n.y);
      vec3 rim=normalize(vec3(.739,.41,-.668));
      float back=sat(dot(n,rim));
      light+=beam+vec3(.297,.332,.644)*back;
      light+=vec3(.448,.151,.068)*(1.-smoothstep(-.7,1.2,n.y))*(.657+.31*vis);
      float sparkle=vis*lobe(reflected,keyLight,91.)+.916*lobe(reflected,rim,107.);
      vec3 gleam=vec3(1.,.893,.716)*sparkle*(.113+.626*gold);
      float red=.5+.5*cos(p.x*.672+rhythm*.286);
      float wash=1.-smoothstep(.19,.481,abs(fract(p.x*.332+rhythm*.004)-.5));
      vec3 hue=mix(vec3(.511,.27,.739),vec3(1.,.352,.173),red);
      float pool=1.-smoothstep(.02,.563,abs(fract(p.z*.122)-.5));
      float frame=rear*.761+side*.673+up*.377;
      light=light*(1.-sat(frame)*.513)+hue*frame*(.141+.467*wash+.21*pool);
      light+=vec3(.318,.177,.172)*aisle;
      float key=1.-smoothstep(4.,11.91,length(vec2(p.x,p.z*.879)));
      light*=.761+.253*key+.048*wash;
      #ifdef CLUB
        vec2 b=p.xz;
        float strobe=.5+.5*cos(12.56637*rhythm);
        vec2 offset=vec2(.156*sin(rhythm*.91),.28);
        float solo=1.-smoothstep(.99,1.965,distance(b,vec2(-.41,.15)+offset));
        float trio=1.-smoothstep(.88,2.26,min(distance(b,vec2(-3.8,-1.8)),distance(b,vec2(3.891,-1.43))));
        float drums=1.-smoothstep(1.09,2.97,length(b-vec2(.925,-3.71)));
        vec3 temp=vec3(.985,.745,.493);
        vec3 cyan=vec3(.197,.757,1.);
        float stage=smoothstep(-7.2,-5.55,p.z)*(1.-smoothstep(2.5,4.2,p.z))*(1.-smoothstep(6.7,8.2,abs(p.x)));
        float shine=sat(.113+.889*solo+.717*trio+.627*drums)*(.961+.039*strobe);
        float curtains=1.-smoothstep(-6.224,-5.46,p.z);
        float lightStrip=1.-smoothstep(.2,2.2,abs(abs(p.x)-4.938));
        float focus=stage*(1.-smoothstep(3.34,6.69,p.y));
        float crowd=1.-focus;
        concert=1.;
        light=vec3(.219,.185,.337)+vec3(.138,.081,.125)*n.y;
        light+=temp*(.336+.798*shine)*white+vec3(.411,.126,.143)*sat(.421-.64*n.y);
        light+=(mix(vec3(1.,.163,.337),cyan,smoothstep(-4.,2.,p.x)))*back*(.538+shine*.237);
        light*=.811+.24*shine;
        light=mix(light,vec3(.223,.161,.399)+vec3(.254,.038,.113)*white+vec3(.101,.029,.134)*back,crowd*.841);
        light+=curtains*(vec3(.434,.155,.194)+vec3(.385,.263,.099)*lightStrip+cyan*wash*.317);
        float floorLight=sat(1.-abs(p.y-.121)*.241);
        light+=crowd*floorLight*vec3(.088,.082,.116);
        gleam*=.45+shine*.88;
        gleam+=cyan*lobe(reflected,normalize(vec3(-.839,.391,-.381)),38.)*(.137+.758*gold);
        edge*=.526+.451*shine;
      #endif
      if(kind==4||kind==28){
        vec2 q=abs(n.y)>.614?p.xz:p.xy;
        vec4 grain=texture2D(noiseImage,q*vec2(.069,.64));
        albedoHere*=.84+.223*grain.b+.093*grain.r;
        if(kind==4){
          float groove=abs(fract(p.z*5.351)-.5);
          albedoHere*=1.-.169*smoothstep(.427,.483,groove);
          gleam+=.076*vec3(1.,.682,.399)*(.33+.37*edge)*vis;
        }
      }
      if(kind==10){
        float band=.5+.5*sin(atan(reflected.x,reflected.z)*9.+p.y*.251);
        gleam+=albedo*(.044+.291*band*band+.163*edge);
        gleam+=vec3(.244,.219,.147)*smoothstep(.826,.997,band)*smoothstep(-.5,.547,reflected.y);
      }
      vec3 lit=concert*(albedoHere*light+gleam);
      lit+=edge*vec3(.243,.164,.08)*concert*sat(back+.094+.736*gold);
      if(kind==7||kind==8)lit=albedo*(kind==8?2.422:1.444);
      lit=mix(lit,vec3(.259,.108,.194),1.-exp(-.0063*max(0.,distance(world,cameraPosition)-9.)));
      #ifdef CLUB
        float left=haze(p,view,vec3(-6.241,6.42,.267),vec3(-3.811,.0,-1.73));
        float right=haze(p,view,vec3(6.241,6.42,.267),vec3(3.861,.0,-1.31));
        float lead=haze(p,view,vec3(-1.779,6.53,3.191),vec3(-.41+offset.x,0.,.12));
        float beat=haze(p,view,vec3(3.673,6.26,-5.111),vec3(.981,0.,-3.29));
        lit+=.127*(cyan*(right+beat*.671)+temp*(.76*left+lead));
        lit+=vec3(.053,.031,.087)*sat(distance(p,cameraPosition-origin)*.057);
      #endif
      gl_FragColor=vec4(lit*.72,1.);
    }`,
  });
}
export class ConcertKit {
  kit = new Kit();
  constructor(readonly material: T.Material) {}
  part(group: T.Object3D, build: (k: Kit) => void, shadow = true) {
    build(this.kit);
    const mesh = new T.Mesh(this.kit.build(), this.material);
    mesh.layers.set(2);
    if (shadow) mesh.layers.enable(3);
    group.add(mesh);
    return mesh;
  }
}
