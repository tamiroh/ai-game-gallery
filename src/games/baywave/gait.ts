import type * as T from "three";
import { Fx } from "./kit";

export function walkingBody(g: T.BufferGeometry) {
  g.userData.walk = true;
  const dye = g.getAttribute("tint");
  for (let i = 0; i < dye.count; i++) {
    const value = dye.getW(i);
    if (value < 21 || (value > 24 && value < Fx.body)) dye.setW(i, Fx.body);
  }
  return g;
}
export const gait = `
mat2 swing(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
mat2 limb(vec2 delta){
  vec2 unit=normalize(delta);
  return mat2(-unit.x,-unit.y,unit.y,-unit.x);
}
void stride(float part,float t,inout vec3 p,inout vec3 n){
  if(!((part>=21.&&part<=24.)||(part>=247.&&part<=251.)))return;
  float stepTime=fract(t*1.017+dot(modelMatrix[3].xz,vec2(.047,.029)));
  #ifdef USE_INSTANCING
    stepTime=fract(stepTime+.133*float(gl_InstanceID));
  #endif
  float cycle=stepTime*6.2831853;
  float side=part>=248.?1.-2.*mod(part,2.):2.*mod(part,2.)-1.;
  float u=fract(stepTime+step(side,0.)*.5);
  float rhythm=cos(cycle-.219);
  float bob=.009-.053*rhythm*rhythm;
  float sway=.026*sin(cycle+.295);
  float twist=.124*rhythm;
  if(part==247.||part==23.||part==24.){
    if(part!=247.){
      float a=-.419*rhythm*side;
      vec2 pivot=vec2(1.313,0.);
      p.yz=pivot+swing(a)*(p.yz-pivot);
      n.yz=swing(a)*n.yz;
    }
    mat2 turn=swing(twist*smoothstep(.875,1.285,p.y)*(1.-.743*smoothstep(1.377,1.512,p.y)));
    p.xz=turn*p.xz;
    n.xz=turn*n.xz;
    p.y+=bob;
    p.x+=sway;
    return;
  }
  float recover=smoothstep(.555,1.,u);
  float contact=clamp(u/.555,.0,1.);
  float lift=sin(clamp((u-.499)*6.271,0.,3.14159));
  float toe=.128*(1.-smoothstep(.0,.071,u))-.448*smoothstep(.462,.679,u)+.576*smoothstep(.715,.970,u);
  vec2 hip=vec2(.885+bob,0.);
  vec2 ankle=vec2(.115+.132*lift,.722*(contact-recover-.5));
  vec2 axis=ankle-hip;
  float bend=sqrt(max(.0,.405*.405-.25*dot(axis,axis)));
  vec2 knee=.5*(hip+ankle)+normalize(vec2(-axis.y,axis.x))*bend;
  if(part>=250.){
    p.yz=ankle+swing(toe)*(p.yz-vec2(.117,0.));
    n.yz=swing(toe)*n.yz;
  }else{
    vec2 delta=part>=248.?ankle-knee:knee-hip;
    vec2 origin=part>=248.?knee:hip;
    float joint=part>=248.?.501:.885;
    mat2 pose=limb(delta);
    p.yz=origin+pose*vec2((p.y-joint)*length(delta)/.384,p.z);
    n.yz=pose*n.yz;
  }
  p.x+=sway*smoothstep(.161,.872,p.y);
}
`;
