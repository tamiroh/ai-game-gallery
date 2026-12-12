import * as T from "three";

const screen = `
varying vec2 st;
void main(){
 st=uv;
 gl_Position=vec4(position.xy,0.,1.);
}`;
const composite = `
uniform sampler2D view,lights;
uniform vec2 sun;
uniform float aspect,clock,pulse,combo,dark,roll;
varying vec2 st;
float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711,.005838))));}
vec3 ghost(vec2 p,vec2 dir,float offset,float size,vec3 color){
 float d=length(p+dir*offset)/size;
 return color*(.3*max(0.,1.-d*d)+.5*exp(-18.*abs(d-.96))+.45*exp(-3.*d));
}
void main(){
 vec2 uv=st-.5,p=uv*vec2(aspect,1.);
 vec2 dir=(sun-.5)*vec2(aspect,1.);
 float r=length(p);
 float energy=roll*.42+pulse;
 float rim=smoothstep(.06,.63,length(uv));
 float front=1.-pulse;
 float delta=r-front*.94;
 float wave=exp(-abs(delta)*30.)*pulse;
 vec2 bend=uv*(1.+.043*wave);
 vec2 skew=bend*(.0014+energy*.023+wave*.031)*rim;
 vec2 point=.5+bend;
 vec3 c=vec3(texture2D(view,point+skew).r,texture2D(view,point).g,texture2D(view,point-skew).b);
 if(energy>.01){
   vec3 smear=vec3(0.);
   for(int i=1;i<=6;i++){
     smear+=texture2D(view,point-bend*float(i)*.019*energy*rim).rgb;
   }
   c=mix(c,smear/6.,rim*.61*energy);
 }
 vec3 light=textureLod(lights,st,1.3).rgb*.28+textureLod(lights,st,3.2).rgb*.43+textureLod(lights,st,4.8).rgb*.36;
 vec2 ds=p-dir;
 float d=length(ds);
 float glare=smoothstep(.11,.84,textureLod(lights,sun,3.).g)*clamp(1.-max(abs(dir.x/aspect),abs(dir.y))*1.82,0.,1.)*1.8;
 vec3 flare=vec3(1.,.65,.32)*(exp(-d*6.)*.32+.17*exp(-abs(ds.y)*185.)*exp(-abs(ds.x)*4.));
 flare+=ghost(p,dir,.36,.046,vec3(.085,.17,.1))+ghost(p,dir,.48,.029,vec3(.095,.066,.12))
       +ghost(p,dir,1.28,.22,vec3(.14,.055,.033))+ghost(p,dir,.93,.102,vec3(.013,.048,.094));
 float angle=atan(p.y,p.x);
 flare+=vec3(.33,.19,.08)*exp(-abs(d-.244)*180.)*.12;
 vec3 tint=mix(vec3(1.,.67,.19),vec3(.14,.89,1.),combo);
 float lum=dot(c,vec3(.29,.62,.09));
 c+=flare*glare*(1.-dark*.68)+light*(.46+energy*.42)*(1.-smoothstep(.64,.98,lum)*.81);
 c+=.036*light.r*vec3(.11,.44,1.);
 if(energy>.005){
   float spark=hash(vec2(floor(angle*288.),floor(clock*12.)));
   spark=pow(spark,15.)*smoothstep(.16,.67,length(uv));
   c+=tint*(.27*wave+energy*rim*(.085+spark*.66));
   c+=tint*energy*.23*exp(-abs(p.y)*145.);
 }
 c=c*(1.-.17*dot(uv,uv)*2.1);
 c=(c-.45)*1.085+.448;
 c+=vec3(.009,.028,.043)*max(0.,1.-c.g*3.);
 c=mix(vec3(dot(c,vec3(.22,.68,.10))),c,1.085);
 c+=vec3(hash(gl_FragCoord.xy+fract(clock)*48.)-.5)*.011;
 gl_FragColor=vec4(c,1.);
}`;

export function optics() {
  const frame = new T.WebGLRenderTarget(1, 1, { samples: 2 });
  const bloom = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    minFilter: T.LinearMipmapLinearFilter,
    generateMipmaps: true,
  });
  const scene = new T.Scene(),
    camera = new T.Camera();
  const uniforms = {
    view: { value: frame.texture },
    lights: { value: bloom.texture },
    sun: { value: new T.Vector2() },
    aspect: { value: 1 },
    dark: { value: 0 },
    clock: { value: 0 },
    pulse: { value: 0 },
    roll: { value: 0 },
    combo: { value: 0 },
  };
  const bright = new T.ShaderMaterial({
    uniforms: { view: uniforms.view, sun: uniforms.sun, dark: uniforms.dark },
    vertexShader: screen,
    fragmentShader: `
  uniform sampler2D view;
  uniform vec2 sun;
  uniform float dark;
  varying vec2 st;
  void main(){
   vec3 c=texture2D(view,st).rgb;
   float l=max(c.g,max(c.r,c.b));
   float threshold=smoothstep(.91,1.,l)*smoothstep(.55,.98,dot(c,vec3(.33,.5,.17)));
   vec2 ray=sun-st;
   vec3 scatter=vec3(0.);
   for(int i=0;i<16;i++){
     vec3 s=texture2D(view,st+ray*(float(i)*.045)).rgb;
     scatter+=s*smoothstep(.85,.99,s.g);
   }
   float shafts=(1.-dark)*exp(-length(ray)*4.);
   gl_FragColor=vec4(c*threshold*.84+scatter*vec3(.026,.017,.006)*shafts,1.);
  }`,
  });
  const lens = new T.ShaderMaterial({ uniforms, vertexShader: screen, fragmentShader: composite });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), lens);
  quad.frustumCulled = false;
  scene.add(quad);
  const sunPoint = new T.Vector3();
  const size = new T.Vector2();
  return {
    frame,
    pulse: (strength: number, perfect: boolean, roll: number) => {
      uniforms.pulse.value = strength;
      uniforms.combo.value = Number(perfect);
      uniforms.roll.value = roll;
    },
    finish(renderer: T.WebGLRenderer, eye: T.PerspectiveCamera, light: T.Vector3, clock: number, night: number) {
      eye.updateMatrixWorld();
      sunPoint.copy(eye.position).addScaledVector(light, 100).project(eye);
      uniforms.sun.value.set(sunPoint.x * 0.5 + 0.5, sunPoint.y * 0.5 + 0.5);
      uniforms.clock.value = clock;
      uniforms.dark.value = night;
      uniforms.aspect.value = eye.aspect;
      quad.material = bright;
      renderer.setRenderTarget(bloom);
      renderer.render(scene, camera);
      quad.material = lens;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    },
    resize(renderer: T.WebGLRenderer) {
      renderer.getDrawingBufferSize(size);
      frame.setSize(size.x, size.y);
      bloom.setSize(Math.ceil(size.x / 3), Math.ceil(size.y / 3));
    },
    dispose() {
      quad.geometry.dispose();
      bright.dispose();
      lens.dispose();
      frame.dispose();
      bloom.dispose();
    },
  };
}
