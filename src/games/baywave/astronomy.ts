export const astronomy = `
uniform float observatory;
float stardust(vec3 v){
  vec4 n=texture2D(noiseImage,v.xy+v.z*.167);
  vec4 m=texture2D(noiseImage,v.zy-v.x*.344);
  return .43*n.a+.32*m.b+.17*n.g+.08*m.r;
}
vec3 starfield(vec3 ray,float scale,float density,float radius,float pixel){
  vec3 cell=floor(ray*scale);
  vec2 key=cell.xz+cell.y*vec2(23.25,81.275);
  float chance=hash(key);
  if(chance>density)return vec3(0.);
  vec3 delta=fract(ray*scale)-.163-.674*vec3(hash(key+.16),hash(key+.64),hash(key+.83));
  float a=sat(.26+abs(dot(ray,normalize(delta+vec3(.000001)))));
  vec3 d=cross(ray,delta);
  float mag=hash(key+.33);
  float size=radius*(.21+.72*mag);
  float sigma=max(scale*pixel*.55,size);
  float brightness=(.79+.32*sin(time*(2.+mag)+chance*937.))*(.55+.71*mag);
  float shape=dot(d,d);
  float hit=exp(-1.23*shape/(sigma*sigma))*size/sigma+exp(-.051*shape/(size*size))*.123;
  float flare=0.;
  if(mag>.921&&scale<65.){
    vec3 h=normalize(cross(ray,vec3(0.,1.,0.)));
    vec2 sal=abs(vec2(dot(d,h),dot(d,cross(h,ray))))/size;
    flare=exp(-min(sal.x,sal.y)*2.2-length(sal)*.241)*.7;
  }
  vec3 tint=mix(vec3(.58,.835,1.),vec3(1.,.736,.473),smoothstep(.42,.87,hash(key+.25)));
  return tint*(hit+flare)*a*brightness*(1.-smoothstep(.277,.338,abs(dot(delta,ray))));
}
float ringlight(float v,float pixel){
  float ring=smoothstep(1.223,1.228+pixel,v)*(1.-smoothstep(2.181-pixel,2.186,v));
  ring*=.37+.5*smoothstep(1.316,1.438,v)+.13*smoothstep(1.676,1.812,v);
  ring*=.79+.21*smoothstep(.0,.071,abs(v-1.672));
  ring*=.54+.46*smoothstep(.0,.003+pixel,abs(v-1.533));
  ring*=smoothstep(.026,.033+pixel,abs(v-1.817));
  ring*=.38+.62*smoothstep(.006,.009+pixel,abs(v-2.096));
  return ring*(.829+.171*sin(v*61.7)+.122*sin(v*91.5+1.43)+.11*sin(v*427.1)/(1.+244.*pixel));
}
vec3 saturn(vec2 uv,vec3 base,float pixel){
  const float tilt=.31;
  const float slope=.9507365;
  vec3 light=normalize(vec3(-.757,.563,.425));
  vec3 north=vec3(0.,slope,tilt);
  vec3 ring=vec3(uv,-slope*uv.y/tilt);
  float v=length(ring);
  float rad=length(uv);
  float edge=abs(rad-1.);
  float aura=.174*exp(-3.2*edge)+.152*exp(-15.*edge);
  base+=aura*vec3(1.,.536,.476);
  if(rad<1.+pixel){
    vec3 n=vec3(uv,sqrt(max(.0001,1.-rad*rad)));
    vec2 flow=vec2(atan(n.x,n.z)-time*.043,dot(n,north));
    vec4 cloud=texture2D(noiseImage,flow*vec2(.041,.386));
    float y=flow.y+.009*sin(flow.x*4.+2.)+.024*(cloud.b-.5)+.011*(cloud.g-.5);
    vec2 swirl=vec2(flow.x-.421+.345*sin(time*.056),y-.358)*vec2(2.81,12.611);
    float dotSize=length(swirl);
    y+=sin(swirl.x*2.)*exp(-dotSize*dotSize)*.106;
    vec4 v0=texture2D(noiseImage,vec2(.041*flow.x,y*.916));
    float band=.311*sin(y*13.+1.35)+.153*sin(y*34.)+.101*sin(y*67.62-1.07)+.393*(v0.a-.35);
    band+=.063*sin(y*155.73)+.151*(v0.g+v0.b-1.);
    vec3 color=mix(vec3(.773,.274,.317),vec3(1.,.716,.347),smoothstep(-.581,.12,band));
    color=mix(color,vec3(1.21,.987,.775),smoothstep(.03,.48,band));
    color=mix(color,vec3(.675,.301,.676),smoothstep(.49,.91,abs(y))*(.427+v0.a*.457));
    color=mix(color,vec3(.991,.32,.133),.743*(1.-smoothstep(.63,.7,dotSize+.116*v0.b)));
    float t=-dot(n,north)/dot(north,light);
    float shadow=t>0.?ringlight(length(n+t*light),pixel*1.55):0.;
    float illumination=sat(dot(n,light));
    float rim=pow(sat(1.-n.z),3.4);
    vec3 diffuse=vec3(.152,.105,.314)+vec3(1.,.912,.833)*pow(illumination,.67)*(1.-.721*shadow);
    vec3 planet=color*diffuse+vec3(.056,.08,.197)*(.834-.572*n.y);
    planet+=vec3(1.21,.582,.327)*rim*(.369+.823*illumination);
    return mix(mix(planet,base,smoothstep(1.-pixel,1.+pixel,rad)),vec3(1.,.829,.581),.061*rim);
  }
  return base;
}
vec3 giant(vec2 p,vec3 space,float pixel){
  const mat2 rotation=mat2(.932327,-.361615,.361615,.932327);
  vec2 uv=rotation*p;
  vec3 col=saturn(uv,space,pixel);
  if(uv.y>0.&&length(uv)<=1.)return col;
  vec3 pos=vec3(uv,-.9507365*uv.y/.31);
  float q=length(pos);
  float density=ringlight(q,pixel);
  if(density>0.){
    vec3 sunbeam=normalize(vec3(-.757,.563,.425));
    float exposure=smoothstep(.948,1.037,length(pos+max(0.,dot(-pos,sunbeam))*sunbeam));
    vec3 band=mix(vec3(.923,.478,.526),vec3(1.377,1.124,.826),smoothstep(1.224,1.716,q));
    band=mix(band,vec3(.677,.748,1.131),smoothstep(1.896,2.121,q));
    col=mix(col,band*mix(vec3(.243,.172,.471),vec3(1.),exposure),min(.976,density));
  }
  return col;
}
vec3 satellite(vec2 p,vec3 col,float pixel,vec3 tone){
  float r=length(p);
  col+=.163*exp(-3.64*abs(1.-r))*tone;
  if(r>1.+pixel)return col;
  vec4 terrain=texture2D(noiseImage,p*.194);
  vec3 n=vec3(p,sqrt(sat(1.-r*r)));
  float v=pow(sat(dot(n,vec3(-.862,.44,.249))),.67);
  float shadow=terrain.a*.66+.38*terrain.b+.24*terrain.g;
  vec3 body=tone*(.8+.351*shadow)*(vec3(.081,.062,.198)+v)+vec3(.036,.021,.097);
  return mix(body,col,smoothstep(1.-pixel,1.+pixel,r));
}
float meteor(vec2 uv,float q,float offset){
  float cycle=floor(q),phase=fract(q);
  vec2 point=vec2(hash(vec2(cycle,offset))*1.87-.75,.24+hash(vec2(offset,cycle))*.32);
  float head=phase*2.6-.244;
  vec2 direction=normalize(vec2(-1.,-.64));
  vec2 delta=uv-point-head*direction;
  float trail=dot(-delta,direction);
  float across=abs(dot(delta,vec2(direction.y,-direction.x)));
  float flash=exp(-length(delta)*97.);
  float light=exp(-across*437.)*exp(-6.34*max(0.,trail))*smoothstep(-.002,.015,trail);
  return (.566*flash+1.436*light)*smoothstep(.1,.184,phase)*(1.-smoothstep(.285,.511,phase));
}
vec3 cosmos(vec3 ray){
  vec3 aim=normalize(vec3(.337,.446,-.829));
  vec3 u=normalize(cross(aim,vec3(0.,1.,0.)));
  vec3 v=cross(u,aim);
  vec2 p=vec2(dot(ray,u),dot(ray,v))/max(.012,dot(ray,aim));
  float pixel=length(fwidth(ray))*.674;
  vec3 axis=normalize(vec3(.553,.812,.17));
  float d=dot(axis,ray);
  float dust=stardust(ray*.381);
  float gas=stardust(ray*.976+vec3(.12,.47,.62));
  float arm=abs(d-.272+.217*(dust-.51)+.119*(gas-.5));
  vec3 col=mix(vec3(.265,.105,.366),vec3(.021,.028,.095),smoothstep(-.139,.67,ray.y));
  float nebula=exp(-arm*5.43);
  vec3 hue=mix(vec3(.314,.139,.573),vec3(.089,.632,.768),sat(ray.x*.865+.21+.39*gas));
  col+=hue*(.194+nebula)*(.519*dust+.271*gas);
  float band=nebula*(dust*.784+.635*gas);
  col+=vec3(.467,.251,.523)*band*band;
  col*=1.-.468*smoothstep(.378,.865,gas)*exp(-39.31*arm);
  col+=starfield(ray,21.,.544,.045,pixel);
  col+=starfield(ray,54.,.496,.051,pixel);
  col+=starfield(ray,131.,.197+nebula*.69,.091,pixel)*(.472+.844*nebula);
  col+=starfield(ray,242.,.177+nebula*.798,.121,pixel)*(.114+.69*nebula);
  col+=vec3(.734,1.126,1.315)*(meteor(p,time*.241,14.)+meteor(p,time*.366+.327,42.));
  if(dot(aim,ray)>.651){
    col=giant(p/.164,col,pixel/.164);
    col=satellite((p-vec2(.36+.047*sin(time*.029),-.123))/.0398,col,pixel/.0398,vec3(.443,.927,.982));
    col=satellite((p-vec2(-.295,.214-.026*sin(time*.051)))/.0246,col,pixel/.0246,vec3(1.13,.896,.623));
    col=satellite((p-vec2(-.439,.249-.027*sin(time*.067)))/.0119,col,pixel/.0119,vec3(.89,.926,1.));
  }
  return col;
}
`;
