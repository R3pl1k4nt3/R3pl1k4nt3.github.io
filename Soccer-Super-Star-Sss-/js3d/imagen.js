/*! Estrella del Balon (c) 2027 ALex. Todos los derechos reservados. Codigo propio; terceros conservan su licencia (ver /3d/LICENCIA-*.txt y three.js). */
import*as r from"three";const w=1;r.ShaderChunk.tonemapping_pars_fragment=r.ShaderChunk.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 pelicula(vec3 x){
 const float a=1.05,m=0.24,l=0.36,c=1.22;
 const float l0=(1.0-m)*l/a,S0=m+l0,S1=m+a*l0,C2=a/(1.0-S1);
 vec3 w0=1.0-smoothstep(vec3(0.0),vec3(m),x),w2=step(vec3(m+l0),x),w1=1.0-w0-w2;
 return m*pow(max(x,0.0)/m,vec3(c))*w0+(m+a*(x-m))*w1+(1.0-(1.0-S1)*exp(-C2*(x-S0)))*w2;
}
vec3 CustomToneMapping(vec3 color){
 color*=toneMappingExposure;
 vec3 t=pelicula(color);float y=dot(color,vec3(0.2126,0.7152,0.0722)),ty=pelicula(vec3(y)).x;
  
 vec3 k=min(color*(ty/max(y,1e-4)),vec3(1.0));
 return clamp(mix(k,t,0.6),0.0,1.0);
}`);const g=[{px:1.3,max:48e4,fondo:.5,muestras:0,sombra:1024,briznas:0,tomas:0,figurantes:0},{px:1.6,max:65e4,fondo:.6,muestras:2,sombra:1536,briznas:.5,tomas:6,figurantes:3},{px:2,max:8e5,fondo:.68,muestras:4,sombra:2048,briznas:1,tomas:9,figurantes:5}],h=[{px:2,max:65e4},{px:2,max:9e5},{px:2.5,max:125e4},{px:3,max:17e5}],b=3*864e5,m={};["3d","anime"].forEach(e=>{const a=m[e]={clave:"estrella_nivel_"+e,n:0,medido:0,suma:0,malas:0,min:e==="anime"?.03125:.025},t=a.n=(e==="anime"?h:g).length-1;try{const[o,s]=(localStorage.getItem(a.clave)||"").split("|").map(Number);o>=0&&o<=t&&s&&(a.n=Math.min(t,o+(Date.now()-s>b?1:0)))}catch{}});const v=()=>g[m["3d"].n];function T(e,a,t,o){const s=t?h[m.anime.n]:v();return Math.min(s.px,window.devicePixelRatio||1,t||o?Math.sqrt(s.max/(e*a)):9)}function _(e,a,t){const o=m[t?"anime":"3d"];if(a<20||e>.25||(o.suma+=e,++o.medido<45))return!1;const s=o.suma/o.medido;if(o.medido=o.suma=0,s<o.min||!o.n)return o.malas=0,!1;if(++o.malas<2)return!1;o.malas=0,o.n--;try{localStorage.setItem(o.clave,o.n+"|"+Date.now()),localStorage.removeItem("estrella_3d_nivel")}catch{}return!0}const E=()=>{for(const e in m)m[e].medido=m[e].suma=m[e].malas=0};let n=null,d=null,f=null;function S(e){const a=v(),t=e.getDrawingBufferSize(new r.Vector2),o=Math.max(2,Math.round(t.x*a.fondo)),s=Math.max(2,Math.round(t.y*a.fondo));if(f===null&&(f=!!(e.extensions.get("EXT_color_buffer_half_float")||e.extensions.get("EXT_color_buffer_float"))),n&&n.samples!==a.muestras&&(n.dispose(),n=null),n?(n.width!==o||n.height!==s)&&n.setSize(o,s):n=new r.WebGLRenderTarget(o,s,{type:f?r.UnsignedInt101111Type:r.UnsignedByteType,format:f?r.RGBFormat:r.RGBAFormat,samples:a.muestras,generateMipmaps:a.tomas>0,minFilter:a.tomas>0?r.LinearMipmapLinearFilter:r.LinearFilter}),!d){const c=new r.ShaderMaterial({depthWrite:!1,uniforms:{uF:{value:null},uR:{value:0},uPx:{value:new r.Vector2},uEs:{value:1}},defines:{TOMAS:12},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.0,1.0);}",fragmentShader:`varying vec2 vUv;uniform sampler2D uF;uniform float uR,uEs;uniform vec2 uPx;
 
vec2 en(vec2 p,float m){return clamp(p*uEs,vec2(0.0),vec2(uEs)-uPx*m);}
void main(){
 vec3 c=texture2D(uF,en(vUv,0.5)).rgb;
 #if TOMAS > 0
 if(uR>0.6){
   
  float lod=max(0.0,log2(uR*0.85)),n=1.0,m=exp2(lod);c=textureLod(uF,en(vUv,m),lod).rgb;
  for(int i=0;i<TOMAS;i++){float a=float(i)*2.39996,r=sqrt((float(i)+0.7)/float(TOMAS))*uR;c+=textureLod(uF,en(vUv+vec2(cos(a),sin(a))*r*uPx/uEs,m),lod).rgb;n+=1.0;}
  c/=n;
 }
 #endif
 gl_FragColor=vec4(c,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-0.5)/255.0;
}`});d=new r.Mesh(new r.PlaneGeometry(2,2),c),d.frustumCulled=!1,d.renderOrder=9,d.userData.sharedGeo=!0,c.userData.sharedMat=!0}const i=d.material;return i.defines.TOMAS!==a.tomas&&(i.defines.TOMAS=a.tomas,i.needsUpdate=!0),i.uniforms.uF.value=n.texture,i.uniforms.uPx.value.set(1/o,1/s),i}const y=(e,a)=>Math.min(15,8.5*Math.pow(36/e.fov,2)*5/Math.max(2,e.userData.foco||9))*a*e.zoom/900;let p=!1;const l={sc:null,e:0,alto:0,fov:0,q:new r.Quaternion,p:new r.Vector3};function F(e,a,t){if(!a.userData.conFondo){e.render(a,t);return}const o=S(e),s=a.background,i=e.shadowMap.autoUpdate,c=y(t,n.height),u=v().tomas&&c>3.2?.5:1,x=!!a.userData.lento;p=x&&!p;const M=l.sc===a&&l.e===u&&l.alto===n.height&&Math.abs(l.fov-t.fov)<.05&&l.q.angleTo(t.quaternion)<.0012&&l.p.distanceTo(t.position)<.02;x&&!p&&M&&u<1||(o.uniforms.uR.value=c*u,o.uniforms.uEs.value=u,n.viewport.set(0,0,Math.round(n.width*u),Math.round(n.height*u)),n.scissor.copy(n.viewport),n.scissorTest=u<1,t.layers.set(w),e.shadowMap.autoUpdate=!1,e.setRenderTarget(n),e.render(a,t),e.setRenderTarget(null),Object.assign(l,{sc:a,e:u,alto:n.height,fov:t.fov}),l.q.copy(t.quaternion),l.p.copy(t.position)),d.parent!==a&&a.add(d),t.layers.set(0),a.background=null,e.shadowMap.autoUpdate=i&&!p,e.render(a,t),e.shadowMap.autoUpdate=i,a.background=s}export{w as FONDO,h as NITIDEZ,g as NIVELES,v as calidad,T as densidad,F as dibuja,_ as mide,E as olvidaMedida};
