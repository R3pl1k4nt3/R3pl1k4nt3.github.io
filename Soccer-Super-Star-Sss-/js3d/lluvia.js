/*! Estrella del Balon (c) 2027 ALex. Todos los derechos reservados. Codigo propio; terceros conservan su licencia (ver /3d/LICENCIA-*.txt y three.js). */
import*as e from"three";const n=[16,9,16];function b(f,m,u){const x=Math.round(700+1100*u),y=Math.round(130+230*u),a={uT:{value:0},uC:{value:new e.Vector3},uCol:{value:new e.Color(m.focos>.9?12175590:14542316)}};let c=7;const w=()=>(c=c*16807%2147483647,c/2147483647),d=(t,v,i)=>{const o=new e.InstancedBufferGeometry,s=new Float32Array(t*4);for(let l=0;l<s.length;l++)s[l]=w();o.setAttribute("position",new e.BufferAttribute(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),o.setIndex([0,1,2,2,1,3]),o.setAttribute("aB",new e.InstancedBufferAttribute(s,4)),o.instanceCount=t;const r=new e.Mesh(o,new e.ShaderMaterial({uniforms:a,transparent:!0,depthWrite:!1,side:e.DoubleSide,vertexShader:`attribute vec4 aB;uniform float uT;uniform vec3 uC;varying vec2 vU;varying float vA;
`+v,fragmentShader:"uniform vec3 uCol;varying vec2 vU;varying float vA;void main(){"+i+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return r.frustumCulled=!1,r.renderOrder=9,f.add(r),r},g="vec3("+n.map(t=>t.toFixed(1)).join(",")+")";d(x,`void main(){
 vec3 cae=vec3(0.9,-9.0-2.0*aB.w,0.35),c=${g},p=aB.xyz*c+cae*uT;p=uC+(fract((p-uC)/c+0.5)-0.5)*c;
 vec3 v=p-cameraPosition;float d=length(v);vec3 l=normalize(cross(cae,v));
 float px=d*2.0/(projectionMatrix[1][1]*900.0),w=max(0.0016,px*0.75);
 vU=vec2(position.x,position.y);vA=0.46*min(1.0,0.0026/w+0.24)*smoothstep(0.7,1.8,d)*smoothstep(${(n[0]/2).toFixed(1)},${(n[0]/2-2.5).toFixed(1)},d)*step(0.0,p.y);
 p+=l*position.x*w+normalize(cae)*position.y*(0.22+0.16*aB.w);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0);}`,"float a=vA*sin(vU.y*3.1416);if(a<0.004)discard;gl_FragColor=vec4(uCol,a);"),d(y,`float az(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){
 float t=uT*3.2+aB.w*7.0,i=floor(t),f=fract(t);vec2 b=vec2(az(aB.xy+i),az(aB.yz-i))*14.0;vec2 c=uC.xz;b=c+(fract((b-c)/14.0+0.5)-0.5)*14.0;
 float r=0.012+0.045*f,d=distance(b,cameraPosition.xz);vU=vec2(position.x,position.y*2.0-1.0);vA=(1.0-f)*0.42*smoothstep(7.0,4.0,distance(b,c));
 vec3 lado=normalize(vec3(viewMatrix[0][0],0.0,viewMatrix[2][0])),p=vec3(b.x,0.004,b.y)+lado*position.x*r+vec3(0.0,1.0,0.0)*position.y*r*0.9;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0);}`,"float y=vU.y*0.5+0.5,c=abs(abs(vU.x)-y*0.75);float a=vA*smoothstep(0.30,0.05,c)*(1.0-y);if(a<0.01)discard;gl_FragColor=vec4(uCol,a);");const p=new e.Vector3;return{update(t,v,i){a.uT.value=(a.uT.value+v)%600,i.getWorldDirection(p),a.uC.value.copy(i.position).addScaledVector(p,n[0]/2-1.5)}}}export{b as ponLluvia};
