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
uniform float palm,shift,drift;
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
  if(style==15.){
    float ring=mod(angle+.031*t, .785398)-.392699;
    float blade=cos(ring)*a;
    float clear=.397+.036*sin(t*.537)+focus*.283;
    float radial=angle+acos(clamp(clear/max(clear,a),.001,1.));
    float knot=fract((radial+t*.079)*1.27324);
    vec3 emulsion=mix(vec3(.064,.036,.133),vec3(.028,.239,.297),knot);
    vec3 light=vec3(1.112,.527,.369);
    float seam=1.-smoothstep(.008,.033,knot);
    vec3 iris=mix(emulsion,light,.481*seam);
    iris=mix(iris,light*(.832+.168*blade),1.-smoothstep(clear-.011,clear,blade));
    iris+=vec3(.284,1.,.882)*(exp(-313.*abs(a-.909))+exp(-192.*abs(a-.986)));
    float tick=step(.911,fract(angle*7.639437+t*.081))*step(a,.974)*step(.932,a);
    disc=iris+tick*sun;
    sky+=vec3(.408,.914,.763)*exp(-168.*abs(a-1.071));
  }
  if(style==16.){
    float glare=exp(-abs(a-.982)*4.);
    float dusk=smoothstep(.02,.72,h);
    vec3 high=mix(vec3(.032,.35,.564),zenith,.78*dusk+.18);
    float shadow=weather(vec2(band.x*1.46,band.y*3.32)+vec2(.025*t,1.76));
    float smear=weather(vec2(band.x*.693,band.y*2.14)+1.97*shadow);
    float level=smoothstep(.145,.833,smear*.56+shadow*.44);
    vec3 duskier=mix(horizon,mix(sun,accent,.69),.51);
    sky=mix(mix(horizon,duskier,.63*level),high,smoothstep(.023,.519,h));
    float scallop=smoothstep(.354,.63,level);
    vec3 net=mix(zenith*.91,accent*.64,.34*shadow);
    vec3 flake=mix(sun,net,smoothstep(.38,.69,level));
    sky=mix(sky,flake,(.58+.36*dusk)*scallop*smoothstep(.019,.328,h));
    sky+=sun*(.61*glare+.371*exp(-a*.84))*warmth;
    sky+=accent*.091*smoothstep(.117,.351,h)*sin(39.*h+level*3.4+t*.131);
    float film=plane.y/edge+.028*cloud(plane*vec2(16.,173.)+.15*t);
    float layers=fract(7.41*film);
    float shade=1.-smoothstep(.079,.129,layers);
    float gap=shade*(1.-smoothstep(-.76,.19,film));
    disc=mix(vec3(1.407,.213,.108),sun*1.34,smoothstep(-1.,.716,film));
    disc=mix(disc,vec3(1.45,1.19,.801),smoothstep(.282,.96,film));
    disc=mix(disc,sky*.743,gap);
    float track=exp(-311.*abs(a-1.18))+.61*exp(-212.*abs(a-1.217));
    sky+=sun*.54*track;
    vec2 ray=vec2(sin(t*.023+.71),cos(t*.023+.71));
    float pearl=length(plane/edge-ray*1.18);
    sky+=vec3(1.19,.8,.657)*exp(-38.*pearl);
    sky=mix(sky,accent,1.-smoothstep(.062,.077,pearl));
  }
  if(style==11.){
    float time=clamp(channel,0.,1.);
    float u=1.-time;
    vec2 g=plane/edge;
    float d1=length(g);
    float glow=exp(-13.*abs(a-.917));
    float k=.5+.5*cos(angle*109.+d1*47.-t*1.881);
    sky+=vec3(.632,.317,.107)*glow*(.4+.6*k)*u;
    vec3 night=vec3(.009,.007,.036)+vec3(.059,.034,.117)*cloud(g*4.39+t*.026);
    float tick=pow(sat(cos(60.*angle)),24.)*smoothstep(.871,.88,d1);
    float hour=pow(sat(cos(12.*angle)),72.)*smoothstep(.773,.78,d1);
    float dial=(tick+hour)*(1.-smoothstep(.895,.909,d1));
    dial+=exp(-410.*abs(d1-.914))*.78+exp(-298.*abs(d1-.742))*.37;
    float hAngle=mix(1.216+.051*sin(.31*t),2.1293,time);
    float mAngle=mix(-1.763+.418*sin(.071*t), .418879,time);
    vec2 i=vec2(sin(hAngle),cos(hAngle));
    vec2 j=vec2(sin(mAngle),cos(mAngle));
    float arm=length(g-i*clamp(dot(g,i),-.06,.496));
    float hand=length(g-j*clamp(dot(g,j),-.101,.687));
    dial+=1.-smoothstep(.013,.019,arm);
    dial+=1.-smoothstep(.006,.012,hand);
    dial+=1.-smoothstep(.028,.036,d1);
    night+=vec3(.76,.364,.131)*sat(dial)*(.21+.57*focus+.217*sin(.41*t)*sin(.41*t));
    night+=vec3(.274,.094,.122)*glow;
    disc=mix(night,disc,smoothstep(.899,.941,a));
    float line=weather(g*4.56+vec2(.036*t,0.));
    float dawn=smoothstep(.036,.057,time*1.59-d1-.319*line);
    disc=mix(disc,vec3(1.35,.931,.512)*(.971+.67*line),dawn);
    disc+=vec3(.832,.552,.372)*time*glow;
  }
  if(style==8.){
    vec2 p=plane/edge;
    float ring=sin(length(p)*123.-t*1.15);
    float lines=smoothstep(.086,.473,fract(angle*21./3.14159+.08*t));
    disc=mix(vec3(.022,.014,.087),vec3(.293,.039,.141),.281*lines);
    disc+=vec3(.811,.176,.104)*smoothstep(.892,.996,a)*(.041+.274*ring);
    float slice=abs(p.y-.176*sin(7.*p.x+.83*t));
    disc+=vec3(.851,.187,.041)*(1.-smoothstep(.011,.023,slice));
    float iris=length(p-vec2(.06*sin(t*.61),.141*sin(.8*t)));
    disc+=vec3(.81,.266,.086)*(1.-smoothstep(.089,.122,iris));
    sky+=vec3(.187,.046,.081)*(1.-smoothstep(.011,.039,abs(fract(a*5.31-t*.071)-.5)))*exp(-max(0.,a-1.));
  }
  if(style==6.){
    vec2 g=plane/edge;
    float moonlit=smoothstep(.821,.85,length(g-vec2(-.321,.218)));
    vec3 highland=mix(vec3(.352,.173,.283),vec3(.961,.557,.321),moonlit);
    disc=highland*(.792+.448*weather(g*4.11))+.097*sin(g.y*39.+cloud(g*6.));
    disc=mix(disc,vec3(.116,.136,.351),.354*(1.-moonlit));
    sky+=vec3(.17,.201,.482)*smoothstep(.18,.741,h)*weather(world*7.473+t*.019);
    float polar=sin(2.519*d.x+1.79*d.z+t*.045)*.169+.47;
    float glow=exp(-6.7*abs(d.y-polar));
    float ray=smoothstep(.31,.72,weather(world*vec2(4.11,.742)+.046*t));
    sky+=vec3(.121,.378,.435)*glow*ray;
  }
  sky=mix(sky,disc,(1.-smoothstep(.997,1.006,a))*sat(sunSize*235.));
  if(style==6.){
    vec2 h=plane/edge;
    vec2 q=vec2(h.x*.91-h.y*.41,h.x*.41+h.y*.91);
    float r=length(q*vec2(.611,3.692));
    float rings=smoothstep(.801,.917,r)*(1.-smoothstep(1.39,1.461,r));
    float segment=(.571+.273*cos(r*55.)+.159*cos(r*118.))*(q.y<0.?1.:smoothstep(.994,1.012,a));
    sky=mix(sky,vec3(1.141,.687,.444),rings*segment);
  }
  float dim=1.-.641*c;
  vec2 star=vec2(atan(d.x,d.z),asin(d.y))*328.;
  float blink=rnd(floor(star));
  if(blink>.994&&a>1.03){
    float delta=length((fract(star)-.5)*vec2(max(.23,1.-h*h),1.));
    sky+=vec3(1.,.96,1.036)*smoothstep(.085,.351,h)*(.7+.3*sin(t*2.+85.*blink))*(1.-smoothstep(.026,.376,delta))*dim;
  }
  if(style==10.){
    vec3 clouds=mix(vec3(1.,.722,.546),vec3(.243,.178,.519),smoothstep(.014,.511,h));
    float shadow=weather(world*vec2(3.571,1.949)+t*.038);
    float block=floor(shadow*6.)/6.;
    float trim=smoothstep(.89,.94,fract(6.*shadow));
    float dotty=sin(dot(gl_FragCoord.xy,vec2(.94,.94)))*sin(dot(gl_FragCoord.xy,vec2(.94,-.94)));
    vec3 pastel=clouds+block*vec3(.439,.274,.212)+trim*.133+dotty*.054;
    sky=mix(sky,pastel,.724);
    vec2 g=plane/edge;
    float cyan=1.-smoothstep(.989,1.,length(g+vec2(.188,-.046)));
    float red=1.-smoothstep(.989,1.,length(g-vec2(.173,.131)));
    float butter=1.-smoothstep(.989,1.,length(g+vec2(.037,.137)));
    sky=mix(sky,vec3(.183,.987,1.),cyan);
    sky=mix(sky,vec3(1.,.147,.347),red*(1.-cyan));
    sky=mix(sky,vec3(1.,.77,.211),butter*(1.-cyan)*(1.-red));
    sky=mix(sky,vec3(1.,.978,.827),cyan*red*butter*(.932+.032*dotty));
  }
  if(style==7.){
    vec2 tide=d.xz*3.71/(max(0.,h)+.224);
    float f1=weather(tide+vec2(t*.036,-t*.113));
    float f2=weather(tide*1.931+f1*3.14-vec2(t*.141,0.));
    float f3=weather(tide*4.751+f2+f1);
    float surf=pow(sat(1.-abs(f2-.481)*9.383),2.);
    float column=atan(d.x,d.z);
    float beam=cloud(vec2(column*17.,t*.097))+.474*cloud(vec2(column*47.,t*.22));
    vec3 abyss=mix(vec3(.01,.008,.051),vec3(.011,.211,.543),pow(h,1.23));
    float burst=pow(sat(dot(d,source)),6.);
    sky=abyss+vec3(.029,.376,.462)*(f1+f2*.494+surf*.471+f3*.291)*smoothstep(.061,.91,h);
    sky+=burst*vec3(.194,.741,.821)*(.557+.538*f3+.152*surf);
    sky+=vec3(.043,.178,.221)*beam*pow(h,.558)*(.443+.321*cos(column*26.+t*.341));
    sky+=vec3(.372,.783,.967)*step(.996,blink)*(1.-smoothstep(.041,.326,length(fract(star)-.5)));
    sky+=vec3(.343,.191,.284)*exp(-21.*abs(d.y));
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
  if(style==15.){
    float r=length(d.xz)/(.201+abs(d.y));
    float p=atan(d.x,d.z);
    float k=.7+.3*sin(2.*p+t*.033);
    float grainy=cloud(31.*d.xz/(d.y+.597+max(0.,-d.y))+.023*t);
    float streak=pow(.5+.5*sin(113.*p+12.*r+.029*t),27.);
    float tint=.13+.31*focus;
    sky+=vec3(.052,.739,.702)*(pow(v,2.19)+grainy*.211)*k*smoothstep(.17,.871,h)*(.573+tint);
    sky+=vec3(.078,.536,.733)*streak*.17*smoothstep(.23,.64,h);
    sky+=step(.989,blink)*(.473+.14*sin(t*.71+716.*blink))*(1.-smoothstep(.068,.466,length(fract(star)-.5)));
  }
  if(style==14.){
    vec2 drift=d.xz/(.183+abs(d.y));
    vec2 q=drift*vec2(1.713,3.16);
    float haze1=weather(q*.764+t*vec2(.016,-.007));
    float mist=weather(q*1.413+vec2(haze1*1.62,t*.053));
    float glimmer=pow(sat(1.-4.161*abs(mist-.496)),3.);
    vec3 vein=mix(vec3(.98,.118,.217),vec3(.029,.738,.992),.47+.43*cos(.931*drift.x+1.197*drift.y+t*.037));
    float lit=.16+.64*channel+focus*.193;
    sky+=vein*(.311*mist*mist+glimmer*.306)*lit*smoothstep(.04,.77,h);
    float r=length(plane)/edge;
    float scroll=angle+.037*t;
    if(dot(d,source)>.0){
      float stars=step(.77,fract(scroll*9.5493))*step(1.228,r)*(1.-step(1.291+.084*step(.91,fract(scroll*1.9098)),r));
      float lines=exp(-169.*abs(1.217-r))+.57*exp(-116.*abs(1.422-r));
      sky+=sun*(lines+stars)*.789;
      float cut=length(plane/edge-vec2(.283,.172));
      float moonLight=smoothstep(.833,.846,cut);
      vec3 lunar=mix(zenith*.543,sun*(1.397-.24*mist),moonLight);
      sky=mix(sky,lunar,1.-smoothstep(.934,.958,r));
    }
    if(blink>.986)sky+=mix(sun,accent,blink)*(.67+.33*sin(t*1.173+36.*blink))*(1.-smoothstep(.051,.414,length(fract(star)-.5)));
  }
  if(style==13.){
    float boost=channel*.5;
    vec3 twilight=mix(vec3(.039,.023,.142),vec3(.231,.111,.387),boost);
    vec2 q=d.xz/(abs(d.y)+.221);
    float w=weather(q*vec2(1.36,2.61)-t*.024);
    float v=weather(q*3.36+2.531*w+t*.036);
    float curtain=abs(sin(atan(d.z,d.x)*2.72+d.y*3.7+w*1.151));
    float stream=cloud(q*vec2(26.74,1.371)+t*.236);
    vec3 light=mix(vec3(.283,.152,.769),vec3(.253,.973,.863),v);
    vec3 aurora=light*pow(1.-curtain,2.49)*(.341+.761*stream)*(.371+.629*w);
    float depth=smoothstep(.0,.91,abs(d.y));
    sky=mix(twilight,mix(vec3(.026,.029,.197),vec3(.011,.179,.26),w),depth);
    sky+=light*(w*.291+.096*v)*depth;
    sky+=aurora*(.39+boost*.542)*(.361+depth);
    float disc=length(d-source)/edge;
    float lid=length(d-source+vec3(.075,-.048,.0))/edge;
    float halo=exp(-abs(disc-.984)*9.471)*.461+.22*exp(-disc*.619);
    sky+=vec3(.27,.743,.911)*halo;
    sky=mix(sky,vec3(.719,1.,.916),(1.-smoothstep(.997,1.01,disc))*smoothstep(.91,.946,lid));
    float shore=exp(-11.37*abs(d.y));
    sky+=shore*vec3(.813,.187,.253);
    sky+=step(.9873,blink)*(.39+.21*sin(t+731.*blink))*(1.-smoothstep(.088,.471,length(fract(star)-.5)));
  }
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
  if(style==16.){
    sky+=accent*step(.984,blink)*(.55+.28*sin(t+blink*728.))*(1.-smoothstep(.051,.484,length(fract(star)-.5)))*smoothstep(.27,.66,h);
    sky=mix(sky,fog,.68*channel*(1.-smoothstep(.05,.58,h)));
  }
  if(style==16.)sky=mix(sky,mix(horizon,fog,.39+.56*channel),1.-smoothstep(.0,.111,d.y));
  sky*=1.-focus*(.213+.333*h);
  gl_FragColor=vec4(sky,1.);
}`;

export const filmVertex = `
uniform float t,focus,drift;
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
  if(id==${Ink.foil}.){
    float u=clamp(.52-.53*local.x,0.,1.37);
    float seed=modelMatrix[3].x*.18;
    #ifdef USE_INSTANCING
      seed+=instanceMatrix[3].z;
    #endif
    float phase=t*4.57+local.x*3.11+seed;
    local.z+=u*u*.14*sin(phase);
    n.x-=n.z*.157*u*(2.67*u*cos(phase)-sin(phase));
  }
  if(id==${Ink.lantern}.||id==${Ink.tassel}.){
    float seed=modelMatrix[3].x*.547+modelMatrix[3].z*.217;
    #ifdef USE_INSTANCING
      seed+=instanceMatrix[3].x+instanceMatrix[3].z;
    #endif
    float x=t*1.759+seed;
    float pulse=sin(x+position.y*1.486);
    float turn=atan(local.x,local.z);
    float s=1.+.073*pulse+.013*cos(2.*x+turn*8.);
    local.xz*=s;
    local.y+=.066*pulse;
    if(id==${Ink.tassel}.){
      float reach=max(0.,-position.y-.086);
      float tail=x+.841*reach;
      float turn=atan(local.x,local.z);
      vec2 drift=vec2(.589*sin(tail+turn*.817),.527*cos(tail+turn*2.132));
      local.xz+=.094*reach*reach*(.679*drift+vec2(sin(tail),cos(tail*.813)));
      local.y+=.043*reach*sin(x+turn*3.);
    }
  }
  if(id==${Ink.cetacean}.||id==${Ink.pleats}.||id==${Ink.barnacles}.){
    float flex=max(0.,(3.54-local.x)*.048);
    float phase=t*1.637+.143*local.x;
    float slope=flex*(.81*flex*cos(phase)-.553*sin(phase));
    local.y+=5.676*flex*flex*sin(phase);
    local.z+=1.364*flex*flex*cos(phase*.673);
    n=normalize(n+vec3(-slope*n.y,0.,0.));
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
  #ifdef USE_INSTANCING
  if(id==${Ink.rain}.||id==${Ink.ringlet}.||id==${Ink.snow}.){
    vec3 origin=instanceMatrix[3].xyz;
    float phase=origin.x*17.3+origin.z*5.77;
    float cycle=fract(origin.y+drift*(.213+.056*sin(phase)));
    float size=instanceMatrix[0].x;
    if(id==${Ink.ringlet}.){
      p=vec4(origin+position*size*min(1.,cycle*6.11),1.);
      p.y=.017;
      if(cycle>.179)p.y=-12.;
    }else{
      vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
      vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      bool snow=id==${Ink.snow}.;
      vec3 drop=origin;
      drop.y=cycle*(snow?19.:26.);
      if(snow){
        drop.xz+=vec2(1.17*sin(phase+drift*6.71)+1.561*cos(1.2*drift+phase),cos(phase+drift*4.1));
        drop+=(right*position.x+up*position.y)*size;
      }else{
        drop.x+=.031*drop.y;
        drop+=right*position.x*size*.021+vec3(.031,1.,0.)*position.y*(.169+.141*size);
      }
      p=vec4(drop,1.);
    }
  }
  #endif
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
uniform vec4 lights[12],colors[12],waves[8];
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
  if(mat==${Ink.echo}){
    float mask=max(focus,smoothstep(.021,.166,channel));
    float dissolve=hash(gl_FragCoord.xy+vec2(17.,31.)*floor(t*5.));
    if(reverse<.5&&dissolve>mask)discard;
    if(distance(cameraPosition,world)<.582)discard;
  }
  if(mat==${Ink.passenger}){
    float show=reverse>.5?1.:smoothstep(.179,.819,focus);
    float fade=smoothstep(.883,2.12,length(cameraPosition.xz-world.xz));
    float rain=hash(gl_FragCoord.xy+floor(t*9.));
    if(rain>show*fade||show*fade<=.0)discard;
  }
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
  if(mat==${Ink.ringlet}||mat==${Ink.rain}||mat==${Ink.snow}){
    if(reverse>.5||range<.76)discard;
    vec2 q=uv*2.-1.;
    if(mat==${Ink.ringlet}){
      if(abs(length(q)-.837)>.058)discard;
      base*=.569;
    }else if(mat==${Ink.snow}){
      float r=length(q);
      float star=.61+.347*cos(6.*atan(q.x,q.y)+t*1.19);
      if(r>.573&&r>star)discard;
    }else{
      if(abs(q.x)>.6+.4*q.y)discard;
      base*=.46+.29*q.y;
    }
    light=.973;
  }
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
    if(mat>=${Ink.goods}){
      light=.438;
      vec2 q=uv*2.-1.;
      float seed=rnd(floor(world.xz)+float(idx));
      float phase=sin(1.73*t+seed*9.);
      float open=smoothstep(-.986,-.881,phase);
      float blink=smoothstep(.017,.411,channel-seed*.548);
      float lid=abs(q.y)*1.496+q.x*q.x*.847;
      vec2 glance=vec2(sin(t*1.7+seed)*.26,cos(t*.97+seed)*.146);
      float radius=length(q-glance);
      vec3 stare=mix(vec3(.029,.014,.047),vec3(1.,.878,.653),1.-smoothstep(.73*open,.742*open+.006,lid));
      stare=mix(stare,mix(vec3(.044,.018,.071),vec3(.876,.087,.128),smoothstep(.166,.196,radius)),
        (1.-smoothstep(.297,.32,radius))*open);
      stare+=vec3(.961,.855,.773)*(1.-smoothstep(.046,.072,length(q-glance-vec2(-.059,.084))))*open;
      base=mix(base,stare,blink);
      light+=blink*.461;
    }else if(mat>=${Ink.negative}){
      float power=smoothstep(.17,.86,focus);
      vec3 plate=vec3(1.079,.811,.572)-letter.bgr*vec3(.794,.683,.487);
      base=mix(plate,letter.rgb,power);
      float develop=exp(-113.*abs(uv.y-fract(t*.236+float(idx)*.186)));
      base+=vec3(.6,.3,.14)*develop*(1.-power);
      light=.889+power*.244;
    }else if(mat>=640)light=1.165;
    else if(mat>=576)light=.149;
  }
  if(mat==${Ink.gilt}){
    vec2 q=coord*vec2(25.,11.);
    float h=abs(length((fract(q)-.5)*vec2(1.12,.962))-.275);
    float motif=(1.-smoothstep(.01,.066,h))*(1.-smoothstep(.06,.36,length(fwidth(q))));
    base=mix(base,vec3(.97,.504,.196),motif*.224);
    base+=mix(vec3(.484,.311,.718),accent,channel)*pow(fresnel,.859)*.447;
    light=.348;
    rough=.233;
    metallic=.049;
  }
  if(mat==${Ink.foil}){
    vec2 q=coord*vec2(17.,13.);
    q.x+=.5*mod(floor(q.y),2.);
    float cell=length((fract(q)-vec2(.5,.137))*vec2(.863,.547));
    float line=1.-smoothstep(.032,.058,abs(.421-cell));
    base=mix(base,sun*.941,line*.512);
    base+=hue(.187+coord.x+.374*t+fresnel)*(.059+.327*pow(max(0.,cos(coord.x*26.+2.431*t)),9.));
    rough=.234;
    light=.693;
    metallic=.117;
  }
  if(mat==${Ink.frost}){
    float soft=cloud(p*.471)+.316*cloud(p*2.16);
    float flurry=fleck+cloud(p*33.71)*.619;
    float crust=smoothstep(.273,.741,soft);
    vec2 q=mat2(.724,-.689,.689,.724)*p;
    float tracks=1.-smoothstep(.034,.047,abs(abs(fract(q.x*.131)-.5)-.121));
    base*=.834+.118*crust+.162*flurry*close;
    base*=1.-tracks*.111*(1.-smoothstep(.276,.643,soft));
    rough=.611*crust+.123;
    gleam=.759-.472*crust+.211*tracks;
    base+=vec3(.291,.294,.21)*step(1.42,flurry)*close;
    if(range<24.){
      for(int i=0;i<8;i++){
        vec4 mark=waves[i];
        if(mark.w>-.1)continue;
        float r=length((p-mark.xy)*vec2(1.21,.823));
        float track=(1.-smoothstep(.162,.267,r))*(1.-smoothstep(1.1,7.,t-mark.z));
        base*=1.-track*.564;
        gleam+=track*.139;
      }
    }
  }else if(mat==${Ink.turf}){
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
  }else if(mat==${Ink.cetacean}||mat==${Ink.pleats}||mat==${Ink.barnacles}){
    vec2 along=vec2(swatch.x,swatch.y*1.27+swatch.z);
    float marbling=weather(along*vec2(.71,.982)+.737*cloud(along*.619));
    float marks=cloud(along*5.617);
    base*=.845+.363*marbling+.052*marks;
    if(mat==${Ink.pleats}){
      float groove=sin((uv.y*359.+sin(uv.x*9.117)*.56));
      base*=.71+.253*smoothstep(-.92,-.391,groove)+.137*groove;
      light=.156;
    }else if(mat==${Ink.barnacles}){
      light=.913;
    }else{
      base+=.241*smoothstep(.671,.894,marbling)*smoothstep(.341,.521,marks);
      base+=.126*vec3(.01,.58,.89)*fresnel;
      light=.192;
    }
    rough=.332;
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

  }else if(mat==${Ink.fan}){
    vec2 q=coord*2.-1.;
    float r=length(q);
    float spokes=atan(q.y,q.x);
    float grill=smoothstep(.81,.97,sin(r*64.)) + smoothstep(.955,1.,cos(8.*spokes));
    float blade=sin(5.*spokes+r*3.1+t*6.4);
    vec3 dark=vec3(.044,.037,.076)+vec3(.19,.173,.19)*smoothstep(.01,.136,blade);
    vec3 casing=.28+.43*base;
    float fade=smoothstep(.02,.085,length(fwidth(q)));
    vec3 vent=mix(dark,casing*.76,sat(grill*(1.-fade)+.128));
    base=mix(vent,casing,sat(smoothstep(.871,.907,r)+1.-smoothstep(.18,.206,r)));
    rough=.361;
    metallic=.161;
  }else if(mat==${Ink.arcade}){
    vec2 q=floor(coord*vec2(96.,72.));
    float z=floor((world.z+n.x*swatch.x)*10.+.5);
    float phase=fract(z*.136);
    vec2 delta=q-vec2(16.+59.*phase,43.+9.*cos(t*.417+z));
    float sun=1.-step(15.,length(delta));
    vec3 dusk=mix(vec3(.609,.129,.289),vec3(.05,.053,.207),q.y/72.);
    vec3 sky=mix(dusk,base,sun);
    float block=floor(q.x/9.)+z;
    float edge=20.+floor(19.*rnd(vec2(block,2.)));
    float lit=step(1.,mod(q.x,3.))*step(2.,mod(q.y,4.))*step(.591,rnd(floor(q/vec2(3.,4.))+z));
    if(q.y<edge)sky=vec3(.136,.079,.228)+lit*(.23+.28*base);
    if(q.y<13.)sky=vec3(.033,.021,.116);
    if(q.y==14.)sky=base;
    float pos=clamp(48.+12.*n.x*(.1*z-witness.z),-10.,106.);
    vec2 u=vec2(abs(q.x-floor(pos)),q.y-15.);
    float stride=abs(floor(sin(witness.z*3.)*3.));
    bool head=length(u-vec2(.5,21.))<5.;
    bool body=u.y>=7.&&u.y<=17.&&u.x<=3.;
    bool legs=abs(u.x-floor((9.-u.y)*.5*stride*.38)-1.)<=1.&&u.y>=0.&&u.y<8.;
    if(head||legs)sky=vec3(.046,.016,.105);
    if(body)sky=vec3(.838,.113,.165);
    if(u.y==16.&&u.x<6.)sky=vec3(1.,.819,.291);
    if(u.y==21.&&u.x==2.)sky=vec3(1.);
    if(mod(q.y-floor(t*24.+q.x+z),89.)<3.&&mod(q.x,13.)==3.)sky+=vec3(.3,.26,.44);
    base=sky*(.867+.133*sin(coord.y*451.));
    light=1.149;
  }else if(mat==${Ink.grille}||mat==27||mat==${Ink.ceiling}){
    float loc=mat==${Ink.grille}?p.x*9.64:p.y*4.461;
    base*=.798+.183*sin(loc*6.283)-.247*stripe(loc,.044)+.082*stain;
    metallic=.11;
    if(mat==${Ink.ceiling})base*=1.-.267*stripe(p.x*1.42,.032);
  }else if(mat==${Ink.lantern}||mat==${Ink.tassel}){
    float rim=pow(1.-sat(abs(dot(n,v))),2.);
    float thin=sin(38.*swatch.y)+.671*sin(67.*swatch.y);
    float u=atan(swatch.x,swatch.z);
    float seam=pow(abs(sin(u*7.)),21.);
    float fade=.528+.472*sin(t*1.76+swatch.y*4.87);
    if(mat==${Ink.lantern}){
      base*=.71+.051*thin+.384*fade;
      base=mix(base,vec3(.981,.873,.607),rim*.411+seam*.411);
      light=1.09;
    }else{
      base=mix(base,vec3(.471,.893,.939),.466*fade);
      light=1.347;
    }
  }else if(mat==${Ink.damask}){
    vec2 z=p*vec2(1.882,1.552);
    z.x+=.5*mod(floor(z.y),2.);
    vec2 q=fract(z)-.5;
    float f=length(q*vec2(1.41,.831));
    float tulip=sin(atan(q.x,q.y)*6.+.7*sin(24.*f));
    float ink=smoothstep(.059,.081,abs(f-.261-.074*tulip));
    float trim=stripe((p.x+.6)/2.61,.002);
    base=mix(base*vec3(1.372,1.124,.973),base,ink);
    base*=.837+.239*stain-.346*trim+.108*fleck;
    base*=1.-.412*cloud(p*vec2(15.,.573))*smoothstep(2.93,3.73,world.y);
    rough=.723;
  }else if(mat==${Ink.runner}){
    vec2 z=p*vec2(.952,.942);
    vec2 q=abs(fract(z)-.5);
    float k=max(q.x,q.y)+.471*min(q.x,q.y);
    float diamond=stripe(3.67*k+.377,.064);
    float trim=stripe((abs(p.x)-1.514)*2.49,.121);
    float star=smoothstep(.791,.831,cos(q.x*22.)*cos(q.y*22.));
    float border=step(1.046,abs(p.x));
    float print=mix(star*.536+diamond*.489,trim*.778+star*.411,border);
    base=mix(base,vec3(.978,.649,.311),print);
    base*=.64+.172*fleck+.23*stain+.118*cloud(p*43.);
    rough=.961;
  }else if(mat==${Ink.misted}){
    vec2 g=p*vec2(17.,2.217);
    g.y+=t*.5;
    float bias=rnd(vec2(floor(g.x),7.));
    float wet=cloud(g+vec2(0.,t*bias));
    float drop=length((fract(g+vec2(0.,bias*t))-.5)*vec2(1.,5.));
    float drip=1.-smoothstep(.061,.161,drop);
    float rim=pow(abs(coord.y-.481)*2.,6.);
    if(hash(gl_FragCoord.xy)>wet*.192+drip*.74+.397*rim)discard;
    base=base*(.386+.416*wet+drip*.76);
    light=.381;
    rough=.257;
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
  if(mat==${Ink.spot})light=1.271;
  if(mat==${Ink.planet}){
    float latitude=asin(clamp(n.y,-1.,1.));
    vec2 scroll=vec2(n.x+.048*t+n.z*.52,latitude*.826);
    float tide=weather(scroll*4.16+vec2(.14*t,.23));
    float dust=weather(scroll*vec2(3.,16.)+vec2(tide,.891*tide));
    float band=.5+.5*sin(17.*latitude+3.72*tide+.541*dust);
    vec3 shadow=mix(vec3(.357,.024,.111),vec3(.052,.072,.391),step(base.r,base.b));
    float glaze=.31+.34*band+.54*dust;
    vec3 clay=mix(shadow,base*1.175,smoothstep(.35,1.,glaze));
    float rim=1.-pow(max(.0,dot(n,v)),.39);
    float line=exp(-41.*abs(glaze-1.087));
    base=clay+vec3(1.,.94,.774)*(.224*line+rim*.644);
    base*=.617+.481*smoothstep(-.8,.62,dot(n,vec3(-.57,.77,.35)));
    light=1.11;
  }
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
  if(mat==${Ink.stalls}){
    vec2 pane=fract(uv);
    vec2 drift=vec2(v.x*n.z-v.z*n.x,v.y)/(.214+sat(dot(v,n)));
    vec2 back=pane-.413*drift;
    float tag=rnd(floor(uv)+floor(abs(world.xz*n.xz)*.719)+base.rg*.347);
    if(style==16.)tag=rnd(floor(uv)+floor(world.xz*n.xz*.727)+n.xz*7.147+base.rg*.347);
    float on=step(.161,tag);
    float panel=step(.08,pane.y)*(1.-step(.922,pane.y))*step(.05,pane.x)*(1.-step(.95,pane.x));
    float bars=stripe(pane.x*2.,.011)+stripe(pane.y+.213,.012);
    float outLine=step(.927,pane.y)+1.-step(.116,pane.y);
    vec3 behind=mix(base*.301,base*(.873-.326*back.y),on);
    behind+=sun*on*.567*exp(-6.53*length(vec2(fract(back.x)-.5,back.y-.788)));
    float lamp=step(.671,back.y)*step(back.y,.712)*step(.067,fract(back.x))*step(fract(back.x),.926);
    behind+=vec3(.659,.541,.328)*lamp;
    vec2 shelves=(pane-drift*.233)*vec2(15.,4.31);
    vec2 jar=fract(shelves);
    float tea=rnd(floor(shelves)+tag);
    float goods=step(.183,jar.x)*step(jar.x,.817)*step(.13,jar.y)*step(jar.y,.239+.567*tea);
    float rail=1.-step(.114,jar.y);
    float catLimit=style==16.?.172:.342;
    float display=step(catLimit,tag)*step(shelves.y,3.);
    behind=mix(behind,mix(vec3(.011,.016,.095),mix(base,accent,tea)*(.431+.198*tea),goods),display*max(rail,goods));
    vec2 cat=(pane-drift*.168)*vec2(3.71,3.);
    cat-=vec2(1.936+.86*sin(.321*t+31.*tag),1.431+.071*cos(t*1.72+tag*21.));
    float ears=max(abs(cat.x)-.316,cat.y-.196-.863*abs(cat.x));
    float cap=min(length(cat*vec2(.87,1.))-.323,max(ears,-cat.y));
    float body=length((cat-vec2(.0,-.703))*vec2(1.06,.62))-.357;
    float silhouette=1.-smoothstep(-.016,.016,min(cap,body));
    vec2 face=vec2(abs(cat.x)-.152,cat.y-.041);
    float eyes=1.-smoothstep(.044,.068,length(face*vec2(.79,1.07)));
    vec3 black=vec3(.016,.012,.036)+vec3(1.,.669,.113)*eyes*smoothstep(-.972,-.908,sin(tag*17.+t*1.75));
    behind=mix(behind,black,silhouette*(1.-step(catLimit,tag)));
    if(style==16.&&tag>.527){
      vec2 signUV=(pane-drift*.126)*vec2(4.,3.);
      vec2 at=fract(signUV)-.5;
      float key=rnd(floor(signUV)+tag);
      vec3 wood=vec3(.104,.059,.091);
      vec3 color=mix(vec3(.982,.267,.123),vec3(.116,.542,.593),key);
      vec3 sleeve=mix(mix(color,base,key),wood,step(.234+.05*sin(t*.61),length(at)));
      sleeve+=vec3(.841,.776,.472)*(1.-smoothstep(.066,.087,length(at)));
      vec2 edge=abs(at);
      float rim=step(.448,max(edge.x,edge.y));
      float hang=step(.37,signUV.y)*step(signUV.y,2.);
      behind=mix(behind,mix(sleeve,wood,rim),.816*hang);
    }
    float shade=step(.27+.51*tag,1.-pane.y)*step(.76,tag);
    behind*=1.-shade*(.41+.371*step(.7,fract(pane.y*42.)));
    vec3 gleam=behind*(.157+.751*on)+windows(uv*vec2(4.,3.)+v.xz*.512,base,.365)*.141;
    surf=mix(vec3(.058,.032,.085)+.119*base,gleam,clamp(panel-bars,0.,1.));
    surf+=.069*outLine+.097*pow(fresnel,.412)*accent;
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
    float crest=0.;
    if(water>.5 || mat==${Ink.asphalt} || mat==${Ink.wet} || mat==${Ink.mosaic}){
      vec2 drift=vec2(0.);
      for(int i=0;i<8;i++){
        vec4 wave=waves[i];
        float age=t-wave.z;
        if(age<0.||age>2.43)continue;
        vec2 delta=p-wave.xy;
        float radius=length(delta);
        float front=radius-age*(1.12+wave.w*.72);
        if(front>.39||front< -1.)continue;
        float amp=wave.w*(1.-smoothstep(.09,2.43,age))*smoothstep(.0,.153,age);
        float height=cos(21.*front)*exp(-13.4*square(front+.139))*amp;
        drift+=delta*height/(radius+.021);
        crest+=height;
      }
      px+=vec2(drift.x+drift.y*.277,drift.y+crest*.41)*.028;
    }
    vec3 reflected=texture2D(reflections,clamp(px,vec2(.005),vec2(.995))).rgb;
    vec3 waveLight=base*(.283+.247*n.y)+beam*.094*ripple;
    float gloss=mix(.573,.936,sat(fresnel*1.89+water*.267));
    if(mat==${Ink.mirror})gloss=.982;
    surf=mix(surf,reflected+waveLight*water*.336,gloss*gleam*shimmer)+radiance*.39;
    surf+=vec3(.461,.673,.792)*max(0.,crest)*.477;
    if(water>.5){
      float gold=smoothstep(.39,.623,ripple)*pow(max(0.,dot(normalize(vec3(ray.x,source.y,ray.z)),source)),23.);
      surf+=gold*sun*.841*warmth;
    }
  }else if(metallic>.0){
    surf=mix(surf,iridescent(ray)*.893+base*.267+radiance,metallic+.291*fresnel);
  }else surf+=fresnel*skylight*.18;
  if(light>0.)surf=mix(surf,base*max(1.,light),min(light,1.));
  if(mat==${Ink.echo}){
    float rim=pow(1.-sat(dot(v,n)),2.);
    vec3 night=vec3(.008,.009,.022)+base*vec3(.067,.057,.073)+rim*vec3(.163,.286,.312);
    float flicker=.047*sin(t*2.78+world.y*14.)+.047;
    surf=mix(night,surf*vec3(.82,1.14,1.28),channel*.629+focus*.22);
    surf+=vec3(.269,.823,.92)*flicker*step(.19,rim);
  }
  if(mat==${Ink.passenger}){
    float edge=pow(1.-sat(dot(n,v)),3.);
    float light=step(.57,base.r);
    float turn=step(.09,base.b);
    float veins=.829+.173*sin(t*3.31+world.y*9.77);
    vec3 dusk=mix(vec3(.008,.006,.036),base*(.673+.168*veins),turn);
    surf=dusk+edge*vec3(.187,.187,.398);
    surf=mix(surf,base*(1.26+.094*veins),light);
    surf+=min(vec3(.158),lit*.083);
  }
  if(mat==${Ink.reveal})surf*=.548+.68*focus;
  float border=1.-exp(-pow(range/max(1.,reach),1.324)*1.52);
  float fogFactor=(1.-exp(-range*2.49/reach))*exp(-max(-8.,world.y-1.1)*.089)*field;
  vec3 smoke=mix(fog,horizon,sat(.354+world.y*.003));
  smoke+=sun*.111*pow(max(0.,dot(-v,source)),11.)*warmth;
  float mist=sat(border+fogFactor*(1.-border));
  surf=mix(surf,smoke,mist*(1.-.311*min(1.,light)*(1.-border)));
  if(style==16.){
    if(water>.5){
      vec2 tideline=p*vec2(.113,.189);
      float foam=weather(tideline+vec2(.051*t,.021*t));
      float fringe=abs(foam-.46-.08*sin(.372*t+tideline.y));
      float shell=exp(-81.*fringe);
      vec2 dotUV=vec2(p.x*.91,p.y*1.816)+foam*.253;
      float freckle=smoothstep(.17,.31,length(fract(dotUV)-.5));
      surf+=accent*(.72-.52*freckle)*shell*(1.-smoothstep(6.,36.,range))*(.341+focus);
    }
    float bank=max(smoothstep(495.,804.,range),smoothstep(5.,23.,range)*channel);
    surf=mix(surf,mix(horizon,fog,.39+.56*channel),bank);
  }
  if(style==12.){
    float shade=smoothstep(.173,.94,channel);
    float hall=smoothstep(.08,.46,channel);
    float stain=cloud(world.xy*vec2(.89,.271)+vec2(0.,t*.143));
    surf=mix(surf,surf*vec3(1.34,.478,.419),hall*.716);
    surf*=1.-shade*(.231+stain*.267);
    surf.r+=shade*stain*.212;
  }
  if(style==9.&&mat!=${Ink.spot}){
    vec3 inks=mod(floor(channel/vec3(1.,2.,4.)),2.);
    float value=dot(surf,vec3(.241,.643,.116));
    float density=1.-smoothstep(.068,.981,sqrt(max(0.,value)));
    float screen=sin((gl_FragCoord.x+gl_FragCoord.y)*1.272)*sin((gl_FragCoord.x-gl_FragCoord.y)*1.272);
    vec3 news=mix(vec3(1.,.932,.811),vec3(.041,.021,.052),density);
    vec3 register=vec3(.094,.103,.097)+sat(value+.163)*vec3(.714,.678,.622);
    news+=screen*.096*density+.058*(fleck-.5);
    register-=vec3(.293,.247,.283)*inks*(1.-.411*min(1.,value));
    vec3 paper=mix(news,register,step(.5,channel)*.776);
    vec3 printed=mix(paper,surf,inks);
    float marked=dot(inks,vec3(1.));
    surf=mix(news,mix(printed,surf,marked*.18),sat(marked*.843));
  }
  float peak=max(.713,max(surf.r,max(surf.g,surf.b)));
  float excess=peak-.713;
  surf*=(.713+excess/(1.+excess*2.914))/peak;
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
float density(vec3 c){return dot(c,vec3(.282,.583,.135));}
vec3 resolve(vec2 p){
  vec3 center=texture2D(frame,p).rgb;
  vec2 a=pixel*vec2(.671,.671),b=vec2(-a.x,a.y);
  float nw=density(texture2D(frame,p+b).rgb);
  float ne=density(texture2D(frame,p+a).rgb);
  float sw=density(texture2D(frame,p-a).rgb);
  float se=density(texture2D(frame,p-b).rgb);
  float high=max(max(nw,ne),max(sw,se));
  float low=min(min(nw,ne),min(sw,se));
  if(high-low<max(.081,high*.156))return center;
  vec2 along=vec2(nw+ne-sw-se,nw+sw-ne-se);
  vec2 d=clamp(along/(min(abs(along.x),abs(along.y))+.086),-2.81,2.81)*pixel;
  vec3 edge=(texture2D(frame,p+d*.317).rgb+texture2D(frame,p-d*.317).rgb)*.5;
  float l=density(edge);
  float weight=smoothstep(.052,.461,high-low)*(.692-.184*grain);
  return (l<low||l>high)?center:mix(center,edge,weight);
}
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
  vec2 offset=uv*(.00141+.00186*r+.008*focus+skip*.031)+vec2(.00036*head,0.);
  vec2 here=uv+.5;
  vec3 body=resolve(here);
  body.r=mix(body.r,texture2D(frame,here+offset).r,.586);
  body.b=mix(body.b,texture2D(frame,here-offset).b,.632);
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
  if(style==9.){
    float edge=abs(z(here+vec2(pixel.x,0.))-depth)+abs(z(here+vec2(0.,pixel.y))-depth);
    color*=1.-.416*smoothstep(.019,.306,edge/max(1.,depth));
    color+=.039*sin((here.x+here.y*.736)/pixel.x*1.18)*(.861-l);
  }
  color+=shine*(halo*.418+mist*.844)*(.952-l*.392);
  color+=max(haloMax-.611,0.)*vec3(.42,.37,.311)*shine;
  color=mix(color,mix(color,vec3(l),.176)+vec3(.018,.017,.024),grain*.526);
  vec3 night=vec3(color.r*.583+color.b*.266,color.g*.713+color.r*.255,color.b*.714+color.g*.311);
  color=mix(color,night*vec3(.86,1.11,1.13)+mist*.276,focus*.799);
  float peak=max(.854,max(color.r,max(color.g,color.b)));
  color*=(.854+(peak-.854)/(1.+4.83*(peak-.854)))/peak;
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
