import { roomRows } from "./interiors";

export const roomShader = `
uniform sampler2D roomImage;
const vec2 roomGrid=vec2(8.,${roomRows}.);
const vec2 roomInset=vec2(.011,.018);
const vec2 roomScale=(1.-roomInset*2.)/roomGrid;
vec2 roomCoord(int tile,vec2 uv){
  vec2 origin=vec2(float(tile%8),float(${roomRows - 1}-tile/8));
  return (origin+roomInset)/roomGrid+roomScale*clamp(uv,0.,1.);
}
vec4 roomArt(int tile,vec2 uv,float lod){
  return textureLod(roomImage,roomCoord(tile,uv),lod);
}
vec3 decalArt(int tile,vec2 uv){
  vec2 p=roomCoord(tile,fract(uv));
  vec2 dx=dFdx(uv)*roomScale,dy=dFdy(uv)*roomScale;
  float limit=min(.97,.0092/max(.0001,max(length(dx),length(dy))));
  return textureGrad(roomImage,p,dx*limit,dy*limit).rgb;
}
float gap(vec2 p){
  vec2 q=abs(p-.5)*2.;
  return 1.-max(q.x,q.y);
}
vec3 interior(int tile,vec2 st,vec3 view,float lod,bool shop,float roll,float night,int bay){
  vec2 ds=view.xy/max(.005,view.z);
  vec2 next=(step(vec2(.0),ds)-st)/(ds+mix(vec2(-.0003),vec2(.0003),step(vec2(0.),ds)));
  float extent=shop?1.39:1.12+roll*.32;
  float d=max(0.,min(extent,min(next.x,next.y)));
  vec2 point=clamp(st+d*ds,.0,1.);
  vec2 sampleAt=point;
  bool wall=d<extent;
  bool lateral=next.x<next.y;
  if(wall)sampleAt=lateral?vec2(.5+(point.x-.5)*(2.*d/extent-1.),point.y):vec2(point.x,d/extent);
  vec3 color;
  vec3 decor=roomArt(tile,sampleAt,lod+.33).rgb;
  if(!wall){
    color=decor;
  }else if(lateral){
    color=mix(decor,vec3(.515,.419,.384),.412)*(.43+.471*d);
    color*=.682+.296*smoothstep(.04,.34,gap(sampleAt));
  }else if(point.y>.5&&tile>=72&&tile<76){
    vec2 ceiling=sampleAt-vec2(.42+.21*roll,.454);
    float r=length(ceiling*vec2(.847,1.));
    float seam=smoothstep(.016,.055,abs(fract(sampleAt.y*5.)-.5));
    float beam=1.-smoothstep(.029,.051,abs(ceiling.x)-.346);
    float light=1.-smoothstep(.073,.094,r);
    float cap=1.-smoothstep(.083,.105,r);
    vec3 paint=mix(vec3(.359,.274,.232),vec3(.737,.636,.536),roll)*(.83+.17*seam);
    color=mix(paint,vec3(.587,.384,.237),1.-beam);
    color+=vec3(1.,.784,.49)*exp(-r*5.47)*.448;
    color=mix(color,vec3(.438,.308,.169),cap);
    color+=vec3(.994,.859,.643)*light;
  }else if(point.y>.5){
    vec2 ceiling=fract(sampleAt*vec2(5.,3.));
    float bulb=1.-smoothstep(.119,.167,length(ceiling-.5));
    float panel=1.-smoothstep(.37,.392,max(abs(ceiling.y-.5)*4.,abs(ceiling.x-.5)));
    float lum=shop?bulb:panel;
    vec2 edge=min(ceiling,1.-ceiling);
    float lines=smoothstep(.001,.025,min(edge.x,edge.y));
    color=(shop?vec3(.343,.253,.261):vec3(.63,.664,.684))*(.84+.16*lines);
    color+=vec3(1.1,.995,.861)*lum;
    color+=.341*exp(-5.07*distance(ceiling,vec2(.5)))*vec3(1.,.769,.46);
  }else{
    vec2 floorTile=fract(sampleAt*vec2(11.,6.));
    float seam=smoothstep(.01,.054,min(floorTile.x,floorTile.y));
    color=mix(vec3(.533,.392,.289),decor,.43)*(.713+.18*seam);
  }
  color*=.657+.343*smoothstep(.002,.248,gap(sampleAt));
  if(shop&&bay>=1&&lod<4.2){
    float seed=float((tile+bay*3)%8);
    float sway=time*.79+seed*7.19;
    vec2 visitor=st+ds*.847;
    visitor.x+=.009*sin(sway)*smoothstep(.01,.56,visitor.y);
    visitor.y+=.006*cos(sway*1.71)*visitor.y;
    vec4 clerk=roomArt(152+int(seed),visitor,lod+.19);
    float visible=step(.847,d)*smoothstep(.0,.035,gap(visitor))*(1.-smoothstep(3.4,4.2,lod));
    color=mix(color,clerk.rgb,clerk.a*visible);
  }
  float shift=shop?.642:.429;
  vec2 p=st+ds*shift;
  vec4 mid=roomArt(tile+(shop?24:8),p,lod+.137);
  float mask=step(shift,d)*smoothstep(.0,.04,gap(p));
  color=mix(color,mid.rgb,mask*mid.a);
  if(shop){
    if(bay!=2){
      vec2 q=st+ds*.183;
      int target=bay==0?tile+48:tile+128;
      vec4 display=roomArt(target,q,lod);
      color=color*.823;
      color=mix(color,display.rgb,display.a*step(.183,d)*smoothstep(.0,.019,gap(q)));
    }
    color*=1.09+.193*smoothstep(.08,.54,point.y);
  }
  return color;
}
vec3 displayWindow(int id,vec2 uv,vec3 sight,float night,float depth,float glass,float roll,out float gloss,out float reflectivity){
  vec2 st=fract(uv);
  int row=int(floor(uv.y));
  int subject=row>=1?min(23,row-1):id==160?8:id==161?2:id==162?13:id==163?20:id==164?4:id==165?11:id==166?10:9;
  float lod=clamp(log2(max(1.,max(length(dFdx(uv)),length(dFdy(uv)))*248.)),.0,5.4);
  float glazing=1.-smoothstep(.0,.026,gap(st));
  float trim=smoothstep(.009,.034,gap(st));
  float transom=1.-smoothstep(.005,.02,abs(st.y-.819));
  float width=min(.043,fwidth(uv.x));
  float frame=1.-smoothstep(.008,.013+width,abs(fract(uv.x*3.+.5)-.5));
  int bay=(int(floor(uv.x))+id-160)%3;
  bool lobby=row>=25&&row<=32;
  int tile=lobby?72+row-25:subject;
  vec3 room=interior(tile,st,sight*vec3(lobby?.832:.442,1.,1.),lod,!lobby,roll,night,bay);
  if(lobby) {
    frame=0.;
    room*=mix(vec3(.806,.842,.831),vec3(1.102,.857,.719),night);
  }
  float side=1.-smoothstep(.026,.243,gap(st));
  vec3 background=room*mix(vec3(.794,.759,.726),vec3(1.19,1.072,1.116),night);
  background*=.68+.32*(1.-side);
  float sill=smoothstep(.024,.058,st.y);
  float seal=1.-smoothstep(.011,.042,gap(st));
  vec3 metal=mix(vec3(.167,.16,.201),vec3(.53,.547,.59),seal*.61);
  float fac=clamp(max(max(frame,glazing),transom),0.,1.);
  gloss=.558-.235*fac;
  reflectivity=(.264+glass*.511)*(.95-night*.51)*(1.-.812*fac);
  float smudge=texture2D(noiseImage,uv*vec2(.75,.376)).b;
  background+=.011+vec3(.064,.094,.139)*(.44+smudge*.47);
  return mix(metal*(.69-.29*night),background,sill*(1.-fac)*trim);
}
void apartmentWindow(int id,vec2 uv,vec3 sight,float night,float depth,float glass,float roll,vec4 tex,inout vec3 color,out vec3 emit,out float gloss,out float reflectivity){
  bool office=id>=144;
  vec2 local=fract(uv*vec2(2.,1.));
  float openW=office?.965:id%8==4?.614:.805;
  float openH=office?.816:id%8==5?.707:.523;
  vec2 st=(local-.5)/vec2(openW,openH)+.5;
  float pane=sat((1.-tex.a)*1.34);
  float lod=clamp(log2(max(1.,max(length(dFdx(uv)),length(dFdy(uv)))*241.)),.0,5.);
  float h=hash(floor(uv*vec2(2.,1.))+vec2(roll*9.,.941));
  int subject=72+int(floor(h*4.))+(office?4:0);
  float lit=smoothstep(.52,.59,h+night*(office?.184:.137));
  vec3 room=interior(subject,clamp(st,0.,1.),sight*vec3(office?.994:.783,1.,1.),lod,false,roll,night,0);
  vec3 walls=color*tex.rgb;
  vec2 nearEdge=min(st,1.-st);
  vec2 close=min(local,1.-local)*vec2(1.,1.3);
  float joint=min(close.x,close.y);
  float texture=texture2D(noiseImage,uv*.344).b;
  float seam=smoothstep(.001,.014+min(.06,fwidth(uv.x)),joint);
  walls*=.883+.066*texture+.083*seam;
  walls*=mix(.82,1.,smoothstep(.0,.053,length(max(vec2(.0),-nearEdge))));
  float corner=smoothstep(.0,.165,gap(st));
  float pleat=sin(114.*st.x)*.089+.812;
  float drapes=step(.538,h)*(1.-smoothstep(.051,.12,min(st.x,1.-st.x)+.11*sin(st.y*3.)-.123*h));
  float blind=step(.731,roll)*(1.-smoothstep(.0,.019,1.-st.y-.56*h));
  blind*=smoothstep(.129,.292,fract(st.y*26.+roll))*(1.-smoothstep(.267,.743,lod));
  if(!office)room=mix(room,mix(vec3(.53,.67,.756),vec3(.89,.596,.43),roll)*pleat,drapes);
  room=mix(room,vec3(.625,.614,.653),blind);
  room*=.412+.588*corner;
  vec3 cool=vec3(.238,.376,.473)*(.81+.344*h);
  if(office){
    vec3 tint=color/max(.23,max(color.r,max(color.g,color.b)));
    cool=mix(cool,tint*vec3(.328,.439,.524)*(.748+.338*roll),.768);
    cool*=.874+.236*smoothstep(.16,.86,local.y);
  }
  vec3 warm=mix(vec3(1.,.594,.286),office?vec3(.647,.827,1.):vec3(.942,.879,.685),smoothstep(.632,.844,h));
  vec3 back=mix(cool,room,office?.32:.514);
  color=mix(walls,back*(.738-.496*night),pane);
  emit=(room*.813+vec3(.32,.29,.267))*warm*pane*lit*night*(office?.972:1.12);
  reflectivity=pane*(office?.713:.548)*(1.-lit*night*.782)*(.839+.39*glass);
  gloss=pane*.647;
}`;
