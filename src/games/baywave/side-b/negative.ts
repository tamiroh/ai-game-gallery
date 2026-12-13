import { Ink } from "./stage";

export const quad = `
varying vec2 tc;
void main(){
  tc=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`;

const math = `
float sat(float f){return clamp(f,0.,1.);}
float square(float x){return x*x;}
float rnd(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float cloud(vec2 p){
  vec2 u=fract(p),i=floor(p);
  u=u*u*(3.-2.*u);
  return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);
}
float weather(vec2 uv){
  mat2 m=mat2(1.81,1.51,-1.51,1.81);
  float f=.514*cloud(uv);
  uv=m*uv+17.;
  f+=.267*cloud(uv);
  uv=m*uv-13.;
  f+=.127*cloud(uv);
  uv=m*uv-3.;
  f+=.072*cloud(uv);
  return f;
}
vec3 hue(float t){return .5+.5*cos(6.2831853*(vec3(0.,.66,.33)+t));}
float stripe(float x,float w){
  float a=max(.004,fwidth(x)*.51);
  return (1.-smoothstep(w-a,w+a,abs(fract(x+.5)-.5)))*sat(1.-a);
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
`;
const air = `
uniform vec3 zenith,horizon,fog,ground,skylight,beam,accent,sun,source;
uniform float t,focus,reach,sunSize,moon,field,haze,shimmer,shine,warmth,grain,current,style,channel;
uniform float palm,shift;
`;
export const domeVertex = `
varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`;
export const domeFragment =
  math +
  air +
  `
varying vec3 ray;
void main(){
  vec3 d=normalize(ray);
  float h=max(.0001,d.y);
  float f=pow(h,.526);
  float s=length(d-source);
  vec3 sky=mix(horizon,zenith,smoothstep(.012,.781,f));
  vec2 world=d.xz/(.161+abs(d.y));
  vec2 band=world*vec2(2.38,1.74)+vec2(-.029,.006)*t;
  float low=weather(band+vec2(1.3,sin(t*.011)*.47));
  float w=weather(band*1.767+low*2.481);
  float v=low*.547+w*.421;
  float c=smoothstep(.419,.719,v)*smoothstep(0.,.13,h);
  vec3 coal=mix(zenith*.9,skylight*.311,sat(.16+h));
  sky=mix(sky,coal,c*haze);
  sky+=horizon*1.167*smoothstep(.445,.55,v)*(1.-smoothstep(.55,.59,v))*haze*(1.-f)*.451;
  float edge=max(.019,sunSize);
  float a=s/edge;
  vec2 plane=vec2(dot(d,normalize(cross(source,vec3(0.,1.,0.)))),d.y-source.y);
  float angle=atan(plane.x,plane.y);
  float rays=pow(abs(sin(angle*18.+sin(t*.052)*.25)),7.)*.224+pow(abs(sin(7.*angle-.36)),4.)*.21;
  sky+=sun*(.34+rays)*exp(-max(a-1.,0.)*1.561)*warmth;
  sky+=sun*exp(-abs(a-1.)*14.712)*.689*warmth;
  vec3 disc=sun*vec3(1.12,1.114,1.)*(1.28+.21*(d.y-source.y)/edge);
  disc*=.83+.192*smoothstep(.125,.153,fract(d.y*79.+.052*t));
  float ecl=length(vec2(plane.x+.026*edge,plane.y-.018*edge))/edge;
  disc=mix(disc,zenith*.131,1.-smoothstep(moon-.016,moon,ecl));
  if(style==1.){
    vec2 g=plane/edge;
    float pupil=length((g-vec2(.068*sin(.31*t),.077*cos(.5*t)))*vec2(1.373,1.));
    float lid=abs(g.y)*1.29/(1.072-abs(g.x)*.55);
    disc=mix(disc,sun*(1.52+.37*sin(angle*49.)),1.-smoothstep(.648,.68,pupil));
    disc*=mix(.028,1.,smoothstep(.324,.36,pupil));
    disc=mix(disc,zenith*.142,smoothstep(.921,.927,lid));
  }
  sky=mix(sky,disc,(1.-smoothstep(.997,1.006,a))*sat(sunSize*235.));
  float dim=1.-.641*c;
  vec2 star=vec2(atan(d.x,d.z),asin(d.y))*328.;
  float blink=rnd(floor(star));
  if(blink>.994&&a>1.03){
    float delta=length((fract(star)-.5)*vec2(max(.23,1.-h*h),1.));
    sky+=vec3(1.,.96,1.036)*smoothstep(.085,.351,h)*(.7+.3*sin(t*2.+85.*blink))*(1.-smoothstep(.026,.376,delta))*dim;
  }
  if(style==2.){
    vec2 tile=floor(world*5.+t*.047);
    float pattern=step(.5,fract((tile.x+tile.y)*.5));
    sky=mix(sky,sky.zxy*(1.42-pattern*.51),smoothstep(.058,.32,h));
  }
  if(style==3.){
    float wave=sin(12.*h+4.*low+t*.058);
    float axis=atan(d.x,d.z)*5.;
    sky+=vec3(.07,.229,.278)*pow(max(0.,wave),3.)*pow(abs(sin(axis+.166*t)),3.)*f;
  }
  sky=mix(ground*.51,sky,smoothstep(-.117,.018,d.y));
  if(style==5.){
    float r=length(d.xz)/max(.083,h);
    vec2 columns=vec2(5.712*atan(d.x,d.z),r*2.612+t*.292);
    float screen=mod(floor(columns.x)+floor(columns.y),2.);
    float bands=sin(4.*r+t*.413+channel*.896);
    vec3 cell=hue(.433+.018*floor(columns.x)+.014*floor(columns.y)+.291*channel);
    sky=mix(sky,mix(zenith*.611,cell,screen*.429)*(.879+.284*bands),smoothstep(.015,.336,h));
    sky+=cell*.284*(stripe(columns.x,.014)+stripe(columns.y,.022))*smoothstep(.023,.406,h);
  }
  if(style==4.){
    vec2 p=d.xz*3./(.162+h);
    float wave=weather(p-vec2(.08*t,.147*t));
    float tide=weather(p*2.67+vec2(wave*3.41,.239*t));
    float glints=pow(sat(1.-abs(tide-.51)*12.),2.);
    float sunpool=pow(sat(dot(source,d)),5.);
    float shaft=weather(vec2(angle*11.,1.)+t*.031);
    vec3 deep=vec3(.004,.027,.084);
    vec3 color=vec3(.037,.521,.812)*(.222+.611*wave+glints*.516);
    sky=mix(deep,color,smoothstep(-.17,.57,h));
    sky+=sun*sunpool*(.437+.737*shaft+glints*.447);
  }
  sky=mix(sky,fog,exp(-17.43*abs(d.y))*.317);
  sky*=1.-focus*(.213+.333*h);
  gl_FragColor=vec4(sky,1.);
}`;

export const filmVertex = `
uniform float t,focus;
attribute vec4 tint;
varying vec3 pigment,swatch,world,face;
varying vec2 coord;
varying vec4 clipPoint;
varying float kind;
void main(){
  vec4 local=vec4(position,1.);
  vec3 n=normal;
  float id=tint.w;
  if(id==${Ink.moth}.||id==${Ink.mothTail}.){
    float phase=t*1.931;
    #ifdef USE_INSTANCING
      phase+=t*3.171+.317*instanceMatrix[3].x;
    #endif
    float flutter=.413+.536*sin(phase-.86*abs(position.x)+.312*local.z);
    float hinge=sign(local.x)*flutter;
    mat2 flap=mat2(cos(hinge),sin(hinge),-sin(hinge),cos(hinge));
    local.xy=flap*local.xy;
    n.xy=flap*n.xy;
  }
  if(id==${Ink.scale}.||id==${Ink.thread}.){
    float seed=0.;
    #ifdef USE_INSTANCING
      seed=instanceMatrix[3].x*.117+instanceMatrix[3].z*.143;
    #endif
    float f=max(0.,.699-local.x);
    float tail=.091*f*f*sin(4.13*local.x-t*2.102+seed);
    local.z+=tail;
    if(id==${Ink.thread}.)local.y+=.038*f*sin(local.z*8.-t*2.41+seed);
    n.x-=n.z*.264*f*f*cos(4.13*position.x-t*2.102+seed);
  }
  #ifdef USE_INSTANCING
    local=instanceMatrix*local;
    n=mat3(instanceMatrix)*n;
  #endif
  vec4 p=modelMatrix*local;
  if(id==${Ink.flying}.){
    p.y+=.53*sin(.7*t+p.x*.271+p.z*.26)+.27*sin(1.266*t+p.z*.359);
  }
  if(id==${Ink.blades}.||id==11.){
    p.xz+=vec2(.053,.027)*sin(p.x*.774+p.z*.421+p.y*.229+t*.81);
  }
  if(id==35.||id==${Ink.cloth}.){
    float a=uv.x;
    p.y+=.096*a*sin(2.3*t+6.*a+p.x);
    p.z+=.22*a*cos(2.79*t+6.272*a+p.x);
  }
  if(id==${Ink.skin}.){
    p.xyz+=normal*.068*sin(t*2.748+p.y*.63);
  }
  world=p.xyz;
  kind=id;
  face=normalize(mat3(modelMatrix)*n);
  coord=uv;
  swatch=position;
  pigment=tint.xyz/255.;
  clipPoint=projectionMatrix*viewMatrix*p;
  gl_Position=clipPoint;
}`;

export const filmFragment =
  math +
  air +
  `
uniform sampler2D atlas,station;
uniform float tuning;
uniform sampler2D reflections;
uniform sampler2D shadows;
uniform mat4 shadowVP;
uniform vec4 lights[12],colors[12];
uniform vec3 witness;
uniform float surface,reverse,shadeSize;
varying vec3 pigment,swatch,world,face;
varying vec2 coord;
varying vec4 clipPoint;
varying float kind;
float shade(vec3 p,float l){
  vec4 q=shadowVP*vec4(p,1.);
  vec3 uv=q.xyz*.5+.5;
  float fall=1.-smoothstep(.408,.498,max(abs(uv.x-.5),abs(uv.y-.5)));
  if(fall<.001||l<=0.)return 1.;
  vec2 texel=vec2(shadeSize,0.);
  float d=uv.z-.00022-.0006*(1.-l);
  float total=step(d,texture2D(shadows,uv.xy).r)*2.;
  total+=step(d,texture2D(shadows,uv.xy+texel*.871).r);
  total+=step(d,texture2D(shadows,uv.xy-texel*.871).r);
  total+=step(d,texture2D(shadows,uv.xy+texel.yx*.845).r);
  total+=step(d,texture2D(shadows,uv.xy-texel.yx*.845).r);
  return mix(1.,sat(total/6.),fall);
}
vec3 iridescent(vec3 d){
  float h=max(.001,d.y);
  vec3 sky=mix(horizon,zenith,pow(h,.424));
  float f=pow(max(0.,dot(d,source)),23.);
  sky+=sun*f*.7*warmth;
  return mix(ground,sky,smoothstep(-.074,.21,d.y));
}
vec3 windows(vec2 p,vec3 base,float region){
  vec2 cell=floor(p),uv=fract(p);
  vec2 v=abs(uv-.5);
  float id=rnd(cell+region);
  float border=smoothstep(.356,.378,v.x)+smoothstep(.338,.354,v.y);
  float frame=1.-smoothstep(.31,.42,v.x);
  vec3 glass=mix(ground,skylight,id*.56)*(.491+.441*uv.y);
  float power=smoothstep(.748,.761,id);
  vec3 glow=mix(beam,accent,rnd(cell.yx+vec2(region,13.)))*(.136+.542*pow(id,3.));
  float blind=.557+.431*smoothstep(.166,.192,fract(p.y*6.));
  glass=mix(glass,glow*(.761+blind*.346),power);
  float cut=(1.-smoothstep(.009,.025,v.x))*frame;
  vec3 rim=base*(.092+.357*uv.y);
  vec3 color=mix(glass,rim,sat(cut+border));
  color+=.089*frame*smoothstep(.828,.864,uv.y)*(1.-smoothstep(.857,.89,uv.y));
  return mix(color,glass*.71,smoothstep(.22,.79,length(fwidth(p))));
}
void main(){
  int mat=int(kind+.5);
  if(reverse>.5&&(world.y<surface+.024||mat==${Ink.water}||mat==${Ink.mirror}||mat==${Ink.wet}))discard;
  if(mat==${Ink.reveal}&&focus<.29)discard;
  if(mat==${Ink.gone}&&focus>.73)discard;
  vec3 n=normalize(face);
  vec3 toCamera=cameraPosition-world;
  float range=max(.001,length(toCamera));
  vec3 v=toCamera/range;
  vec3 ray=reflect(-v,n);
  float fresnel=pow(1.-sat(dot(n,v)),3.);
  vec2 p=abs(n.y)>.58?world.xz:abs(n.z)>.71?world.xy:world.zy;
  vec2 uv=coord;
  float fleck=hash(floor(p*65.617));
  float close=1.-smoothstep(4.,34.,range);
  float stain=cloud(.47*p)+.5*cloud(1.883*p)-.784;
  vec3 base=pigment;
  float rough=.72;
  float light=0.;
  float depth=1.;
  float gleam=0.;
  float metallic=0.;
  float glitter=0.;
  float water=0.;
  float signal=0.;
  if(mat==${Ink.trail}){
    if(range<1.3&&hash(gl_FragCoord.xy)>smoothstep(.329,1.27,range))discard;
    light=1.073;
  }
  if(mat>=512){
    int idx=(mat-512)%64;
    vec2 tile=vec2(float(idx%8),float(7-idx/8));
    vec2 u=(tile+mix(vec2(.005),vec2(.995),uv))*.125;
    vec4 letter=texture2D(atlas,u);
    if(letter.a<.271)discard;
    base*=letter.rgb;
    if(mat>=${Ink.negative}){
      float power=smoothstep(.17,.86,focus);
      vec3 plate=vec3(1.079,.811,.572)-letter.bgr*vec3(.794,.683,.487);
      base=mix(plate,letter.rgb,power);
      float develop=exp(-113.*abs(uv.y-fract(t*.236+float(idx)*.186)));
      base+=vec3(.6,.3,.14)*develop*(1.-power);
      light=.889+power*.244;
    }else if(mat>=640)light=1.165;
    else if(mat>=576)light=.149;
  }
  if(mat==${Ink.turf}){
    float comb=sin(p.x*27.41+weather(p*.636)*4.71+t*.484);
    base*=.821+.123*comb*close+.353*stain+.379*fleck*close;
    base+=vec3(.144,.061,.018)*smoothstep(.21,.79,cloud(p*.232));
    float road=abs(p.x)-1.817;
    float left=max(abs(p.y-15.)-1.31,abs(p.x+24.)-25.);
    float right=max(abs(p.y+21.)-1.31,abs(p.x-21.)-22.);
    float edge=min(road,min(left,right));
    float groundFog=smoothstep(-.414,.628,edge+.381*stain+.196*fleck);
    base=mix(vec3(.781,.613,.313)*(.91+.219*stain+.241*fleck),base*.87,groundFog);
  }else if(mat==${Ink.moth}||mat==${Ink.mothTail}){
    bool longwing=mat==${Ink.mothTail};
    vec2 wing=(coord-vec2(.639,.449))*vec2(1.48,1.);
    float d=length(wing);
    float a=atan(wing.y,wing.x);
    float rings=.035*sin(a*4.21)+.044*sin(a*3.+wing.y);
    float edge=coord.x+.031*sin(coord.y*42.);
    float vein=stripe(12.*coord.y+.617*sin(coord.y*8.+coord.x*2.),.037);
    float core=.181+.021*sin(3.*a);
    float fine=sin(a*43.+d*21.);
    float silk=rnd(floor(uv*vec2(83,106)));
    vec3 gold=vec3(1.,.795,.319);
    base*=.689+silk*.311+sin(d*24.+rings*11.)*.084+.073*fine;
    base=mix(base,vec3(.106,.068,.21),.42*vein);
    base=mix(base,gold,.413+.396*sin(23.*d+sin(a*5.)));
    base*=1.-.789*smoothstep(.811,.836,edge);
    base+=vec3(.53,.841,.656)*smoothstep(.918,.963,edge);
    float spot=smoothstep(core-.021,core+.022,d);
    vec3 disc=mix(vec3(.041,.022,.13),gold,smoothstep(.074,.151,d));
    disc*=.76+.236*sin(123.*d);
    disc=mix(vec3(.026,.009,.041),disc,smoothstep(.046,.063,d));
    base=mix(disc,base,spot);
    base+=vec3(.73,1.,.961)*(1.-smoothstep(.017,.031,length(wing+vec2(.043,-.036))));
    if(longwing)base=mix(base,base.bgr,.43);
    light=.62+.36*focus;
    rough=.356;
  }else if(mat==${Ink.circuit}){
    vec2 g=p*.477;
    float line=max(stripe(g.x,.017),stripe(g.y,.017));
    float grid=mod(floor(g.x)+floor(g.y),2.);
    vec3 neon=hue(.527+.112*channel+.085*sin(t*.339+length(p)*.201));
    base=mix(base*.432,vec3(.257,.117,.341),grid*.927);
    base+=line*neon*1.116;
    gleam=.573;
    light=.27;
  }else if(mat==${Ink.bars}){
    float a=mod(world.y,1.431);
    base*=.481+.482*smoothstep(.069,.178,a);
    base*=.62+.38*step(.113,a);
    light=.747;
  }else if(mat==${Ink.testCard}){
    vec2 h=coord-.5;
    vec2 q=h*vec2(2.416,2.);
    float l=length(q);
    float noise=rnd(floor(coord*127.)+floor(t*12.));
    float channel1=smoothstep(.314,.816,channel),channel2=smoothstep(1.351,1.849,channel);
    float angle=atan(q.y,q.x);
    vec3 bars=hue(.139*floor((coord.x+.008)*7.)+.143);
    vec2 p=abs(fract(coord*vec2(16,12))-.5);
    vec3 checker=vec3(.144)+vec3(.284)*step(.438,max(p.x,p.y));
    bars=mix(checker,bars,step(l,.884));
    bars=mix(bars,vec3(.926),1.-smoothstep(.021,.038,abs(l-.914)));
    vec3 strip=mix(vec3(.061),vec3(.846),step(.49,fract(coord.x*24.)));
    bars=mix(bars,strip,(1.-step(.193,abs(h.y)))*step(abs(h.x),.286));
    vec3 rays=hue(.137*t+.614*l+sin(angle*5.+4.18*l)*.187);
    float plume=sin(l*28.-t*1.89+sin(5.*angle));
    vec3 b=mix(bars,rays*(.813+.187*plume),channel1);
    float offset=cos(5.1*angle+.461*t);
    vec3 spiral=mix(vec3(.036,.179,.13),vec3(.29,1.,.491),step(0.,sin(l*22.-t*1.6+offset*2.314)));
    b=mix(b,spiral,channel2);
    vec2 mask=vec2(abs(q.x),q.y-.042);
    float head=1.-smoothstep(.471,.482,l);
    vec3 smile=mix(vec3(1.,.89,.083),vec3(.93,.13,.3),focus);
    float blink=.02+.099*smoothstep(.027,.216,abs(sin(.762*t)));
    float eye=1.-smoothstep(.881,1.021,length((mask-vec2(.139,.079))/vec2(.051,blink)));
    float y=mask.y+.261-.924*mask.x*mask.x;
    float mouth=step(mask.x,.272)*(1.-smoothstep(.021,.032,abs(y+focus*.061*(.69-cos(mask.x*14.)))));
    smile*=1.-.96*max(eye,mouth);
    b=mix(b,smile,head);
    base=mix(b,vec3(noise),.13+.21*focus)*(.849+.129*sin(421.*coord.y));
    light=1.057;
  }else if(mat==${Ink.lacquer}){
    metallic=.158;
    light=.378;
    rough=.186;
  }else if(mat==${Ink.porcelain}){
    light=.263;
    rough=.289;
  }else if(mat==${Ink.scale}||mat==${Ink.thread}){
    vec2 s=coord*vec2(36.,19.);
    s.y+=.5*mod(floor(s.x),2.);
    float cell=length((fract(s)-vec2(.29,.5))*vec2(.684,.857));
    float detail=smoothstep(.477,.526,cell)*(1.-smoothstep(.538,.597,cell));
    base*=.986-.27*detail+.084*fleck;
    light=mat==${Ink.scale}?.239:.446;
    rough=.214;
    metallic=.128;
  }else if(mat==${Ink.ripple}){
    base*=.838+.163*stain+.112*fleck+.131*sin(p.y*18.1+6.5*cloud(.296*p));
  }else if(mat==${Ink.bark}){
    vec2 grain=p*vec2(.394,6.136);
    float stain2=cloud(grain*.213);
    grain.y+=2.894*stain2+1.16*stain;
    float knot=sin(grain.y*5.91+3.718*cloud(grain))*.136;
    base*=.907+knot*close+.194*(cloud(grain*1.177)-.48)+.182*stain;
    rough=.334;
  }else if(mat==${Ink.black}){
    base*=.071;
  }else if(mat==${Ink.shine}||mat==10||mat==9||mat==${Ink.glass}){
    metallic=mat==10?.638:mat==9?.438:.33;
    rough=.151;
  }else if(mat==${Ink.asphalt}||mat==1||mat==${Ink.wet}){
    float gravel=cloud(p*4.12);
    float d=weather(p*vec2(.71,.42));
    float damp=smoothstep(.294,.508,d);
    float chips=.834+.149*gravel-.273*stain;
    base*=chips*(1.+(fleck-.5)*.541*close);
    if(mat!=${Ink.wet}){
      float seam=stripe((p.x+stain*.111)*.14,.0009)+stripe((p.y+p.x*.012+gravel*.176)*.057,.0014);
      base*=1.-seam*.287;
    }
    rough=.39-.224*damp;
    gleam=mat==${Ink.wet}?.611:.183+.562*damp;
  }else if(mat==${Ink.water}||mat==${Ink.mirror}||mat==${Ink.shore}){
    gleam=mat==${Ink.shore}?.428:.943;
    rough=.061;
    if(mat!=${Ink.mirror})water=1.;
    else if(abs(n.y)<.7)metallic=.381;
  }else if(mat==${Ink.slate}||mat==${Ink.mosaic}||mat==2){
    vec2 g=mat==${Ink.mosaic}?coord:p*1.032;
    float crack=sat(stripe(g.x,.0159)+stripe(g.y,.0159));
    float id=rnd(floor(g));
    float tile=1.-.139*id;
    base*=mix(tile,.327,crack);
    rough=.24+.554*crack;
    gleam=sat(n.y)*(.381+.093*id)*(1.-crack);
    base*=1.+.074*stain;
  }else if(mat==${Ink.wall}||mat==29||mat==5||mat==28||mat==${Ink.hand}){
    float form=stripe((p.x+1.54)/3.13,.0019)+stripe((p.y+1.84)/1.595,.0032);
    float streak=cloud(p*vec2(4.93,.214));
    base*=.924+.221*stain+.128*streak-.276*form+close*.163*(fleck-.5);
  }else if(mat==${Ink.bricks}||mat==26||mat==4){
    vec2 brick=p*vec2(2.55,5.643);
    if(mat==4)brick=p*vec2(.335,3.925);
    brick.x+=mod(floor(brick.y),2.)*.5;
    float joints=sat(stripe(brick.x,.016)+stripe(brick.y,.041));
    base*=mix(.87+.192*rnd(floor(brick)),mat==4?.171:.531,joints);
    rough=.56;
    if(mat==4)gleam=.3;
  }else if(mat==${Ink.grille}||mat==27||mat==${Ink.ceiling}){
    float loc=mat==${Ink.grille}?p.x*9.64:p.y*4.461;
    base*=.798+.183*sin(loc*6.283)-.247*stripe(loc,.044)+.082*stain;
    metallic=.11;
    if(mat==${Ink.ceiling})base*=1.-.267*stripe(p.x*1.42,.032);
  }else if(mat==${Ink.carpet}||mat==${Ink.pattern}||mat==${Ink.paper}){
    vec2 q=p*vec2(2.1,1.53);
    float bar=abs(sin(3.14159*q.x)*cos(3.14159*q.y));
    float shape=step(.62,bar)*(1.-smoothstep(.73,.9,bar));
    base=mix(base,base.bgr,sat(shape-.319)*.721)*(.751+.102*stain+.234*bar+.139*shape);
    base*=.861+.287*fleck;
  }else if(mat==${Ink.checker}){
    float cell=mod(floor(uv.x)+floor(uv.y),2.);
    base*=mix(.163,1.,cell);
    gleam=.36;
    rough=.196;
  }else if(mat==${Ink.iris}||mat==${Ink.eye}){
    vec2 s=(uv-.5)*2.;
    float a=atan(s.y,s.x),d=length(s);
    float g=.811+.142*sin(73.*a)+.146*sin(97.*a+7.*d);
    base*=g;
    base=mix(vec3(.016,.008,.007),base,smoothstep(.412,.449,d)*(1.-smoothstep(.879,1.,d)));
    base+=.856*(1.-smoothstep(.08,.141,length(s+vec2(.284,-.331))));
    light=.699;
    rough=.241;
  }else if(mat==${Ink.record}){
    vec2 u=(uv-.5)*2.;
    base*=.27+.3*stripe(length(u)*45.,.161);
    metallic=.557;
    rough=.212;
  }else if(mat==${Ink.rainbow}||mat==${Ink.plasma}||mat==${Ink.emulsion}){
    vec2 c=coord*2.-1.;
    float d=length(c);
    float angle=atan(c.y,c.x);
    float ring=sin(4.*d-.6*t+1.7*sin(4.*angle));
    vec3 h=hue(d*.86+.081*t+.33*ring);
    base=mix(base,h,.651+.26*focus);
    light=mat==${Ink.plasma}?1.19:.637;
  }else if(mat==${Ink.portal}||mat==${Ink.tunnel}||mat==${Ink.staticHole}){
    vec2 c=2.*(coord-.5);
    float z=mat==${Ink.portal}?max(abs(c.x),abs(c.y)):length(c);
    float flight=z*14.+t*1.18;
    base*=.06+.4*pow(z,4.)+.451*stripe(flight*.56,.017)*sat(z);
    base+=hue(z+.11*t)*.052;
    light=.73;
  }else if(mat==${Ink.signal}){
    vec2 bend=coord-.5;
    vec2 crt=bend*(1.+.073*dot(bend,bend))+.5;
    float tear=1.-smoothstep(.012,.049,abs(fract(crt.y+t*.14)-.489));
    crt.x+=.005*tear*sin(517.*crt.y+t*.467);
    vec2 px=floor(crt*vec2(316.,229.));
    float grain=rnd(px+floor(t*19.411));
    vec3 capture=texture2D(station,crt).rgb;
    float luma=dot(capture,vec3(.241,.649,.11));
    vec3 monochrome=mix(capture,vec3(luma)*base,.854);
    base=mix(vec3(grain)*base,monochrome*1.24+.08*vec3(grain)*base,tuning);
    base*=.83+.151*sin(crt.y*942.)+.077*tear;
    base*=1.-smoothstep(.442,.511,max(abs(crt.x-.5),abs(crt.y-.5)));
    light=1.;
  }else if(mat==${Ink.pulse}||mat==${Ink.noise}||mat==${Ink.screen}){
    vec2 u=floor(vec2(coord.x*143.,coord.y*111.));
    float g=rnd(u+floor(t*22.));
    vec3 h=hue(.285+.144*floor(uv.x*7.));
    base*=mat==${Ink.noise}?vec3(g):mix(h,vec3(g),.261+focus*.51);
    base*=.85+.136*sin(coord.y*237.);
    light=.945;
  }
  if(mat==7||mat==${Ink.luminous}||mat==${Ink.tunnelLight})light=1.044;
  if(mat==8||mat==${Ink.neon}||mat==${Ink.reveal}||mat==${Ink.glint})light=1.312;
  if(mat==${Ink.strip}){
    signal=smoothstep(.235,.371,cloud(world.xz*.107+t*.63));
    light=1.281*(.54+signal*.46);
  }
  if(mat==${Ink.dots})base*=.764+.339*step(.4,length(fract(uv*18.)-.5));
  if(mat==${Ink.halo}||mat==${Ink.cloud}||mat==${Ink.wisp}){
    vec2 q=2.*(coord-.5);
    float fade=1.-smoothstep(0.,1.,length(q));
    if(mat==${Ink.wisp})fade*=weather(world.xz*.47+t*.053);
    if(hash(gl_FragCoord.xy)>fade*(mat==${Ink.halo}?.32:.127))discard;
    light=1.;
  }

  vec3 normal=n;
  float lambert=max(0.,dot(normal,source));
  float shadow=shade(world+n*.038,lambert);
  vec3 fill=mix(ground*1.483,skylight,.479+.366*n.y);
  vec3 key=beam*(lambert*.89+.155)*mix(.087,1.,shadow);
  vec3 sunSpec=sun*pow(max(0.,dot(ray,source)),mix(124.,19.,rough))*(1.-rough)*shadow;
  vec3 lit=vec3(.0),specular=vec3(.0);
  for(int i=0;i<12;i++){
    vec4 l=lights[i];
    vec3 dp=l.xyz-world;
    float r2=dot(dp,dp);
    if(r2>=l.w)continue;
    float ri=inversesqrt(r2+.0001);
    vec3 dir=dp*ri;
    float f=square(max(0.,1.-r2/l.w))/(1.+.284*r2);
    vec3 c=colors[i].xyz*(f*colors[i].w);
    lit+=c*(.214+max(0.,dot(dir,n)));
    float highlight=max(0.,dot(dir,ray));
    float mid=square(highlight);
    mid*=mid;mid*=mid;
    specular+=c*mid*mix(mid*mid,1.,rough)*(.758-.631*rough);
  }
  float ambient=sat(.461-.355*dot(v,n));
  vec3 lightField=(fill+key+lit+vec3(.127,.113,.136)+ambient*skylight*.18);
  vec3 surf=base*lightField;
  if(style==4.){
    vec2 floorUV=(world.xz-world.y*source.xz)*.289;
    vec2 offset=vec2(cloud(floorUV+t*.163),cloud(floorUV-vec2(.117*t,0.)));
    float wave=weather(floorUV+offset*2.387);
    float line=pow(sat(1.-abs(wave-.47)*9.721),4.);
    surf+=vec3(.037,.317,.468)*line*(.171+lambert);
    surf*=.81+.42*offset.x;
  }
  if(mat==${Ink.skyline}||mat==${Ink.windows}){
    surf=windows(uv,base,mat==${Ink.skyline}?1.:167.);
    if(mat==${Ink.windows})surf+=lit*base*.383;
  }
  vec3 radiance=sunSpec+specular*.87;
  surf+=radiance;
  if(gleam>0.&&reverse<.5&&surface> -500.&&abs(world.y-surface)<.481&&abs(n.y)>.68){
    vec2 screen=clipPoint.xy/clipPoint.w*.5+.5;
    vec2 px=vec2(screen.x,1.-screen.y);
    vec2 flow=p*vec2(.486,2.143)+t*vec2(.087,.196)*current;
    float ripple=cloud(flow)+cloud(flow*vec2(1.89,1.98)-t*current*.631)*.5-.726;
    float cell=cloud(p*15.36+vec2(t*.176*water));
    float amp=water>.5?1.:mat==${Ink.mirror}?.012:.067;
    float spread=(.536+.518*close)*amp*current;
    px+=vec2((cell-.5)*.023,ripple*.098+(cell-.5)*.029)*spread;
    vec3 reflected=texture2D(reflections,clamp(px,vec2(.005),vec2(.995))).rgb;
    vec3 waveLight=base*(.283+.247*n.y)+beam*.094*ripple;
    float gloss=mix(.573,.936,sat(fresnel*1.89+water*.267));
    if(mat==${Ink.mirror})gloss=.982;
    surf=mix(surf,reflected+waveLight*water*.336,gloss*gleam*shimmer)+radiance*.39;
    if(water>.5){
      float gold=smoothstep(.39,.623,ripple)*pow(max(0.,dot(normalize(vec3(ray.x,source.y,ray.z)),source)),23.);
      surf+=gold*sun*.841*warmth;
    }
  }else if(metallic>.0){
    surf=mix(surf,iridescent(ray)*.893+base*.267+radiance,metallic+.291*fresnel);
  }else surf+=fresnel*skylight*.18;
  if(light>0.)surf=mix(surf,base*max(1.,light),min(light,1.));
  if(mat==${Ink.reveal})surf*=.548+.68*focus;
  float border=1.-exp(-pow(range/max(1.,reach),1.324)*1.52);
  float fogFactor=(1.-exp(-range*2.49/reach))*exp(-max(-8.,world.y-1.1)*.089)*field;
  vec3 smoke=mix(fog,horizon,sat(.354+world.y*.003));
  smoke+=sun*.111*pow(max(0.,dot(-v,source)),11.)*warmth;
  float mist=sat(border+fogFactor*(1.-border));
  surf=mix(surf,smoke,mist*(1.-.311*min(1.,light)*(1.-border)));
  gl_FragColor=vec4(surf,1.);
}`;

export const hazePass = `
uniform sampler2D frame;
uniform vec2 stepSize;
uniform float threshold;
varying vec2 tc;
vec3 tap(vec2 p){
  vec3 c=texture2D(frame,tc+p*stepSize).rgb;
  return c*mix(1.,smoothstep(.36,.856,max(c.r,max(c.g,c.b))),threshold);
}
void main(){
  vec3 a=tap(vec2(0.))*.183;
  a+=(tap(vec2(.82,1.))+tap(vec2(-.82,1.))+tap(vec2(.82,-1.))+tap(vec2(-.82,-1.)))*.136;
  a+=(tap(vec2(2.31,.1))+tap(vec2(-2.31,.1))+tap(vec2(-.1,2.31))+tap(vec2(.1,-2.31)))*.072;
  gl_FragColor=vec4(a,1.);
}`;
export const print =
  math +
  air +
  `
uniform sampler2D frame,edges,bloom,veil;
uniform vec2 pixel,clip;
uniform float aspect,fogging,breathe,roll,skip,lightLeak;
varying vec2 tc;
float z(vec2 p){return clip.x/(1.-texture2D(edges,p).r*clip.y);}
float contact(vec2 coord,vec2 off,float depth){
  float a=z(coord+off);
  float b=z(coord-off);
  float fade=.048+.0093*depth;
  float f=depth-.5*(a+b);
  return sat((f-.0031*depth)/fade)*sat(1.-abs(f)/(.62+depth*.34));
}
void main(){
  vec2 uv=tc-.5;
  float r=dot(uv,uv);
  float tick=floor(19.*t);
  float latch=rnd(vec2(1.,tick));
  float band=cloud(vec2(floor(tc.y*52.)+.5,tick));
  float line=cloud(vec2(floor(tc.y*285.),tick));
  float torn=rnd(vec2(floor(tc.y*7.),tick));
  float glide=(.00063+.0031*focus+.023*skip)*sin(tc.y*21.+t*2.)+.0007*line;
  float head=exp(-abs(fract(t*.146)-tc.y)*174.);
  float jolt=(band-.5)*step(.769,torn)*(.027*skip+.00139);
  float lens=.054+focus*.136+.122*skip;
  uv*=1.+lens*(r-.18);
  vec2 xy=vec2(tc.x-.5,tc.y-.5)*vec2(aspect,1.);
  float pulse=sin(13.*length(xy)-t*2.189)*focus;
  uv+=uv*.0036*pulse;
  uv.x+=grain*(glide*.268+jolt+head*.0011+roll*.0016*(latch-.5));
  uv.y+=skip*.019*(latch-.5);
  float splice=fogging;
  vec2 offset=uv*(.0021+.0027*r+.008*focus+skip*.031)+vec2(.00036*head,0.);
  vec2 here=uv+.5;
  vec3 body=texture2D(frame,here).rgb;
  body.r=mix(body.r,texture2D(frame,here+offset).r,.671);
  body.b=mix(body.b,texture2D(frame,here-offset).b,.772);
  float depth=z(here);
  if(depth<62.){
    vec2 q=pixel*mix(11.,3.2,sat(depth/14.));
    float occlusion=.0;
    occlusion+=contact(here,vec2(q.x,0.),depth);
    occlusion+=contact(here,vec2(0.,q.y),depth);
    occlusion+=contact(here,q*.736,depth);
    occlusion+=contact(here,q*vec2(.8,-.8),depth);
    body*=1.-occlusion*.117;
  }
  vec3 halo=texture2D(bloom,here).rgb;
  vec3 mist=texture2D(veil,here).rgb;
  float haloMax=max(halo.x,max(halo.y,halo.z));
  vec3 white=vec3(.98,.99,1.);
  float l=dot(body,vec3(.274,.584,.142));
  vec3 color=mix(vec3(l),body,1.066);
  color+=shine*(halo*.418+mist*.844)*(.952-l*.392);
  color+=max(haloMax-.611,0.)*vec3(.42,.37,.311)*shine;
  color=mix(color,mix(color,vec3(l),.176)+vec3(.018,.017,.024),grain*.526);
  vec3 night=vec3(color.r*.583+color.b*.266,color.g*.713+color.r*.255,color.b*.714+color.g*.311);
  color=mix(color,night*vec3(.86,1.11,1.13)+mist*.276,focus*.799);
  float film=hash(gl_FragCoord.xy+vec2(777.,153.)*tick)-.5;
  float tracking=sin(tc.y*1444.)*.016+sin(tc.y*413.+tick*.21)*.008;
  color+=(film*(.045+.055*skip)+tracking*.61+head*.013+(line-.5)*.008)*grain;
  float v=1.-(.382+.299*focus)*smoothstep(.061,.455,r);
  color*=v;
  if(breathe>0.)color+=vec3(.064,.051,.013)*breathe*smoothstep(.0,.3,r);
  if(lightLeak>0.)color+=vec3(.392,.133,.048)*lightLeak*exp(-uv.x*uv.x*3.);
  color=clamp(color-.011,vec3(.0),white);
  if(splice>.001){
    float line=1.-smoothstep(.0,.021+skip*.028,abs(uv.y));
    float fall=mix(1.,line,smoothstep(.3,.912,splice));
    color=mix(color,mix(vec3(.019,.013,.029),color.bgr*.383,.313),sqrt(splice));
    color*=fall*(1.-smoothstep(.758,.99,splice));
    color+=line*skip*vec3(.051,.058,.062);
  }
  gl_FragColor=vec4(color,1.);
}`;
