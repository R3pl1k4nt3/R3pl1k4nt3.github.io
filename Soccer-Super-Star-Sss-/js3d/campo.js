/*! Estrella del Balon (c) 2027 ALex. Todos los derechos reservados. Codigo propio; terceros conservan su licencia (ver /3d/LICENCIA-*.txt y three.js). */
import*as e from"three";const h=105,M=68,j={x:38,z0:-5.8,z1:110.8};let v=null,x=null;function T(){return x=x||new e.TextureLoader().loadAsync(new URL("../3d/cesped.webp",import.meta.url).href).then(o=>{o.wrapS=o.wrapT=e.RepeatWrapping,o.anisotropy=8,v=o}).catch(()=>{x=null})}const y=`
uniform sampler2D uCe;uniform vec3 uTono;
float franja(vec2 p){float z=p.y/5.5,f=max(fwidth(z),0.012);float s=fract(z*0.5);return smoothstep(0.0,f,s)-smoothstep(0.5,0.5+f,s);}
 
vec3 hierba(vec2 p,vec3 v,float man){
 float lado=franja(p)*2.0-1.0,rasante=1.0-clamp(-v.y,0.0,1.0);
 float t=lado*(0.150+0.06*v.x)*mix(0.75,1.0,rasante);
 float vieja=(man-0.5)*0.50;
 vec3 c=uTono*(1.0+t+vieja*0.62)*mix(0.80,1.10,rasante*rasante);
 return c*mix(vec3(1.0),vec3(1.10,1.0,0.80),clamp(0.5+vieja*1.6,0.0,1.0)*0.45);
}`,g=`
 
float raya(float d,float m,float f){return max(0.0,min(d+f*0.5,m)-max(d-f*0.5,-m))/f;}
float lineas(vec2 p,float roto){
 float ax=abs(p.x),z=min(p.y,105.0-p.y),f=max(length(fwidth(p))*0.75,0.004),d=1e3;
 if(z>-0.2&&ax<34.2){
  d=min(d,abs(max(ax-34.0,-z)));
  d=min(d,abs(max(ax-20.16,z-16.5)));
  d=min(d,abs(max(ax-9.16,z-5.5)));
  d=min(d,abs(p.y-52.5));
  d=min(d,abs(length(vec2(p.x,p.y-52.5))-9.15));
  if(z>16.5)d=min(d,abs(length(vec2(p.x,z-11.0))-9.15));
  if(ax<34.0&&z>0.0)d=min(d,abs(length(vec2(ax-34.0,z))-1.0));
  d=min(d,max(0.0,length(vec2(p.x,z-11.0))-0.05));
  d=min(d,max(0.0,length(vec2(p.x,p.y-52.5))-0.05));
 }
 return raya(d+roto,0.06,f);
}`,z=(y+g).replace("fwidth(z)","0.012").replace("fwidth(p)","vec2(0.004)"),w=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMundo=(modelMatrix*vec4(position,1.0)).xyz;`)};function A(o,u,d,s){const n={value:s||0},i={value:new e.Color(...u.focos>.9?[.3,.35,.44]:[.52,.57,.62])},c={value:new e.Color(...u.cesped)},l=new e.MeshLambertMaterial({color:16777215});l.onBeforeCompile=r=>{r.uniforms.uCe={value:v},r.uniforms.uTono=c,r.uniforms.uMoja=n,r.uniforms.uCielo=i,w(r),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;uniform float uMoja;uniform vec3 uCielo;`+y+g).replace("#include <map_fragment>",`
vec2 p=vMundo.xz;vec3 v=normalize(vMundo-cameraPosition);
float lejos=smoothstep(3.0,26.0,distance(vMundo,cameraPosition));vec3 cerca=texture2D(uCe,p*3.4).rgb;cerca=mix(vec3(0.5)+(cerca-0.5)*0.64,vec3(0.5,0.45,0.5),lejos*0.75);vec3 medio3=texture2D(uCe,vec2(p.x*0.15,p.y*0.62),1.2).rgb;float man=texture2D(uCe,p*0.021+0.37,1.0).b;
float medio=(medio3.g-0.45)+(medio3.r-0.5);
vec3 c=hierba(p,v,man)*(0.30+1.38*cerca.r)*(1.0+medio*0.46);
c+=vec3(0.030,0.026,0.004)*max(0.0,cerca.r-0.62)*2.0;
 
float ax=abs(p.x),z=min(p.y,105.0-p.y);
float uso=exp(-pow(ax/3.4,2.0)-pow((z-0.7)/1.5,2.0))*0.95+exp(-dot(vec2(p.x,z-11.0),vec2(p.x,z-11.0))*1.4)*0.6+exp(-dot(vec2(p.x,p.y-52.5),vec2(p.x,p.y-52.5))*0.5)*0.35;
uso=clamp(uso*(0.35+1.5*man)-(cerca.g-0.25)*0.75,0.0,1.0);
c=mix(c,vec3(0.135,0.098,0.052)*(0.6+0.8*cerca.r),uso*0.62);
 
float l=lineas(p,(cerca.g-0.45)*0.022);
c=mix(c,vec3(0.66,0.69,0.62)*(0.62+0.62*cerca.r),l*smoothstep(0.02,0.42,cerca.g+0.24)*0.93);
 
float fuera=max(max(ax-36.4,-p.y-4.2),p.y-109.2);
c=mix(c,vec3(0.030,0.062,0.026)*(0.7+0.6*cerca.r),smoothstep(-0.02,0.02,fuera));
float borde=min(38.0-ax,min(p.y+5.8,110.8-p.y));
c=mix(c,vec3(0.075,0.078,0.082),smoothstep(0.02,-0.02,borde));
c*=mix(0.45,1.0,smoothstep(0.0,1.1,abs(borde)));
diffuseColor.rgb*=c*(1.0-0.24*uMoja);
if(uMoja>0.0){float ch=smoothstep(0.40,0.66,man*0.65+texture2D(uCe,p*0.053+0.11,2.0).b*0.35);totalEmissiveRadiance+=uCielo*uMoja*pow(1.0-clamp(-v.y,0.0,1.0),5.0)*(0.10+0.34*ch)*(0.5+cerca.r);}`)},l.customProgramCacheKey=()=>"campo_8";const t=new e.Mesh(new e.PlaneGeometry(96,136),l);return t.rotation.x=-Math.PI/2,t.position.set(0,0,h/2),t.receiveShadow=!0,t.renderOrder=2,o.add(t),d>0?C(o,c,d):null}const p=5.6;function C(o,u,d){const s=Math.round(1e4*d),n=new e.InstancedBufferGeometry;n.setAttribute("position",new e.BufferAttribute(new Float32Array([-1,0,0,1,0,0,-.7,.5,0,.7,.5,0,0,1,0]),3)),n.setIndex([0,1,2,2,1,3,2,3,4]);const i=new Float32Array(s*4);let c=9;const l=()=>(c=c*16807%2147483647,c/2147483647);for(let a=0;a<i.length;a++)i[a]=l();n.setAttribute("aB",new e.InstancedBufferAttribute(i,4)),n.instanceCount=s;const t={uCentro:{value:new e.Vector2},uT:{value:0}},r=new e.MeshLambertMaterial({color:16777215,side:e.DoubleSide});r.onBeforeCompile=a=>{Object.assign(a.uniforms,t,{uCe:{value:v},uTono:u}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aB;uniform vec2 uCentro;varying vec3 vTono;`+z).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);").replace("#include <begin_vertex>",`
vec2 b=(fract(aB.xy-uCentro/${p.toFixed(1)}+0.5)-0.5)*${p.toFixed(1)}+uCentro;
float r=distance(b,uCentro),al=(0.020+0.017*aB.z)*smoothstep(${(p/2).toFixed(2)},${(p/2-1.5).toFixed(2)},r)*smoothstep(0.15,0.5,r);
if(abs(b.x)>36.3||b.y<-4.1)al=0.0;
 
vec4 pc=projectionMatrix*viewMatrix*vec4(b.x,0.0,b.y,1.0);bool sale=al<=0.0||pc.w<=0.0||abs(pc.x)>pc.w*1.05+0.12;
float g=aB.w*6.2832,cae=0.35+0.9*fract(aB.z*7.3);vec2 dir=vec2(cos(g),sin(g)),tum=vec2(sign(mod(b.y,11.0)-5.5),0.0)*0.55+dir*0.45;
vec3 transformed=vec3(b.x,0.0,b.y);
transformed.xz+=vec2(-dir.y,dir.x)*position.x*(0.0019+0.0007*r)+tum*position.y*position.y*al*cae;
transformed.y+=position.y*al;
float alto=position.y,suerte=fract(aB.z*13.7+aB.w*5.1);
if(sale){transformed=vec3(0.0,-50.0,0.0);vTono=vec3(0.0);}else{
vTono=hierba(b,normalize(vec3(b.x,0.0,b.y)-cameraPosition),textureLod(uCe,b*0.021+0.37,1.0).b)*mix(0.62,1.42,alto)*(0.78+0.50*suerte)*mix(vec3(1.0),vec3(1.5,1.3,0.8),step(0.965,suerte));
vTono=mix(vTono,vec3(0.72)*(0.7+0.4*alto),step(0.5,lineas(transformed.xz,(suerte-0.5)*0.03))*0.9);}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTono;`).replace("#include <map_fragment>","diffuseColor.rgb*=vTono;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz);`)},r.customProgramCacheKey=()=>"briznas_5";const m=new e.Mesh(n,r);m.frustumCulled=!1,m.receiveShadow=!0,m.visible=!1,o.add(m);const f=new e.Vector3;return{update(a){const b=a.position.y<1.45;m.visible=b,b&&(a.getWorldDirection(f).setY(0).normalize(),t.uCentro.value.set(a.position.x+f.x*2.2,a.position.z+f.z*2.2))}}}export{M as ANCHO,h as LARGO,j as VALLA,T as cargaCesped,A as ponCampo};
