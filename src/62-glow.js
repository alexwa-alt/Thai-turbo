// Moving water, light and gold on the home and area pictures, drawn by the graphics chip (WebGL2).
// One see-through canvas sits inside the picture, over the painting and under the people, boats and cars. Where there is water it paints
// a reflection of the painting. Everywhere else it only adds light. Without it the picture is exactly as it was, so anything that goes wrong
// (no graphics chip, a slow one, a lost connection to it) just takes the canvas away.
// Positions are in the picture's own units, 2000 by 1120. top: the painted layer the canvas goes over. water: where the water starts.
// road: where wet-looking light starts on the ground. flood: buildings lit from below at night. fire: a camp fire. free: a band to leave alone, because a train passes behind.
// gold: the few special things that shimmer, a temple or a chedi, each as middle, half width, top and bottom, then how fast it
// widens from its point: the first number is where it is full width (2 is half way down), the second how hollow the curve is. No other gold edge moves.
const GLOW={home:{top:2,water:880,gold:[[400,135,430,830,1,2],[1640,225,470,830,2,1.1]],flood:[[395,215,822],[1637,235,822]],free:[470,628]},town:{top:1,road:786},house:{top:1,gold:[[760,52,80,228,2.4,1]]},
 village:{top:1,water:896,gold:[[268,210,410,760,1.8,1.1],[928,104,305,572,1.45,1.7]],flood:[[270,190,800],[935,110,790]]},upcountry:{top:2,gold:[[1556,62,445,608,1.45,1.7]],fire:[410,975],flood:[[1546,60,770]]}};
let glowJob=0,glowSlow=false,glowKit=null,glowLost=0;
const glowOn=()=>S.set.glow!==false&&!still()&&!glowSlow;
const GLOW_HEAD=`#version 300 es
precision highp float;uniform sampler2D uBase,uFront,uMap,uB1,uB2,uNoise;uniform vec4 uFree,uWet,uFloodA,uFloodB,uGoldA,uGoldB,uGoldS;uniform vec3 uOrb,uFire;uniform float uT,uNight,uFirst,uRain;uniform vec2 uStep;uniform vec4 uTap[5];in vec2 v;out vec4 o;
float ns(vec2 p){return texture(uNoise,p/256.).r;}float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 at(vec2 p){return textureLod(uBase,clamp(p/vec2(2000,1120),.001,.999),0.).rgb;}`;
const GLOW_FS={
 // Worked out once for each picture: r is gold leaf, g is lamplight in windows and shops, b is lit walls.
 map:`float in1(vec4 g,vec2 k,vec2 p){float w=4.+g.y*pow(clamp((p.y-g.z)/(g.w-g.z)*k.x,0.,1.),k.y);return step(1.,g.y)*smoothstep(w+6.,w,abs(p.x-g.x))*smoothstep(g.z,g.z+10.,p.y)*smoothstep(g.w,g.w-10.,p.y);}
float leaf(vec3 c){float r=c.r+.001;return smoothstep(.42,.62,c.r)*smoothstep(.6,.7,c.g/r)*(1.-smoothstep(.8,.9,c.g/r))*(1.-smoothstep(.36,.56,c.b/r));}
void main(){vec2 p=v*vec2(2000,1120);vec3 c=at(p),l=at(p-vec2(9,0)),r=at(p+vec2(9,0)),u=at(p-vec2(0,9)),d=at(p+vec2(0,9));float q=lum(c);
 float near=max(max(abs(q-lum(l)),abs(q-lum(r))),max(abs(q-lum(u)),abs(q-lum(d))));
 float g=leaf(c)*max(in1(uGoldA,uGoldS.xy,p),in1(uGoldB,uGoldS.zw,p))*mix(.55,1.,(1.-min(min(leaf(l),leaf(r)),min(leaf(u),leaf(d))))*smoothstep(.05,.13,near)); // broad gold is gilded more softly than a fine line
 float w=smoothstep(.5,.72,c.r)*smoothstep(.17,.34,c.r-c.b)*smoothstep(.5,.66,c.g/(c.r+.001))*(1.-leaf(c)*.5)*uNight*smoothstep(uOrb.z+26.,uOrb.z+60.,distance(p,uOrb.xy));
 float f=max(smoothstep(uFloodA.y,uFloodA.y*.2,abs(p.x-uFloodA.x))*step(p.y,uFloodA.z)*smoothstep(uFloodA.z-420.,uFloodA.z,p.y),smoothstep(uFloodB.y,uFloodB.y*.2,abs(p.x-uFloodB.x))*step(p.y,uFloodB.z)*smoothstep(uFloodB.z-420.,uFloodB.z,p.y))*smoothstep(.32,.7,q)*uNight;
 float keep=1.-step(uFree.x,p.y)*step(p.y,uFree.y)*(1.-textureLod(uFront,v,0.).a);o=vec4(g*keep,w*keep,f,1);}`,
 blur:`vec3 g(vec2 u){if(uFirst<.5)return texture(uBase,u).rgb;vec4 m=texture(uMap,u);return texture(uBase,u).rgb*vec3(1.,.86,.6)*(m.g+m.b*.45);}
void main(){vec3 s=g(v)*.16;for(int i=1;i<7;i++){float f=float(i);s+=(g(v+uStep*f)+g(v-uStep*f))*(.14*exp(-f*f*.055));}o=vec4(s,1);}`,
 draw1:`vec3 B(vec2 p){vec2 u=clamp(p/vec2(2000,1120),.002,.998);return texture(uB1,u).rgb*.5+texture(uB2,u).rgb*.8;}
void main(){vec2 p=v*vec2(2000,1120);vec3 raw=at(p),map=texture(uMap,v).rgb;float D=p.y-uWet.x-4.,day=1.-uNight;
 float wet=step(1.,uWet.x)*smoothstep(0.,7.,D-3.*sin(p.x*.05))*smoothstep(.0,.1,raw.b-raw.r);
 // light that is simply added
 vec3 b=B(p)*uNight;float flick=.86+.14*ns(vec2(p.x*.02+uT*1.3,p.y*.02));vec3 add=b*flick*(.12+raw*.7)*vec3(1.,.84,.66)+raw*map.b*vec3(.3,.19,.07)*(.93+.07*sin(uT*.8));
 float win=map.g*(.75+.5*ns(floor(p/26.)*13.+vec2(floor(uT*.12),0)));add+=win*raw*vec3(.16,.08,.02);
 float od=distance(p,uOrb.xy)-uOrb.z;add+=smoothstep(-uOrb.z,20.,od)*exp(-max(od,0.)/mix(150.,120.,uNight))*mix(vec3(.17,.1,.03),vec3(.13,.11,.09),uNight)*step(1.,uOrb.z)*(.9+.1*sin(uT*.5));
 if(uWet.y>1.){float r=p.y-uWet.y;if(r>0.){float w=ns(vec2(p.x*.5,p.y*2.2+uT*2.))-.5;vec3 k=B(vec2(p.x+w*26.,uWet.y-r*.8-14.));add+=k*uNight*(.34+.3*w)*exp(-r/190.)*(.5+raw*1.6);}}
 if(uFire.z>0.){float f=.8+.2*ns(vec2(uT*21.,3.))+.12*sin(uT*7.);vec2 d=(p-uFire.xy)*vec2(1,1.5);add+=mix(.16,1.,uNight)*f*exp(-dot(d,d)/42000.)*vec3(1.,.5,.16)*(.12+raw*.95);}
 // gold leaf flashes as a slow band of light crosses it
 float an=dot(p,vec2(.0052,.0031))+uT*.16+uWet.z+ns(p*.35)*.9,gl=pow(.5+.5*sin(an*2.2),12.),sp=smoothstep(.7,.84,ns(p*1.9+uT*.5))*pow(.5+.5*sin(an*2.2+.6),3.);
 add+=map.r*(1.-.6*wet)*(gl*vec3(.6,.45,.17)+sp*vec3(.55,.47,.25));
 add*=1.05-raw; // pale paint takes less light, so nothing burns out
 vec4 c=vec4(max(add,0.),0.);
 if(wet>.002){float per=1./(1.+D*.006);vec2 q=vec2(p.x*.9*per+300.,D*3.2*per);float w1=sin(q.y*.17-uT*1.5+ns(q*vec2(.22,.5)+uT*2.)*7.),w2=ns(vec2(q.x*.6+uT*7.,q.y*1.5-uT*5.))-.5;vec2 sl=vec2(w1*.5+w2*2.2,w2*1.6);float ring=0.;
  for(int i=0;i<5;i++){vec4 t=uTap[i];if(t.z<0.)continue;vec2 d=(p-t.xy)*vec2(1,2.6);float r=length(d),f=t.z*170.,a=exp(-pow((r-f)/26.,2.))*exp(-t.z*1.1),k=sin((r-f)*.2)*a;sl+=normalize(d+.001)*k*3.2;ring+=max(0.,k)*1.6;}
  if(uRain>.5)for(int i=0;i<2;i++){vec2 g=p*vec2(1,2.4)/(64.+float(i)*30.)+float(i)*7.3,id=floor(g),f=fract(g)-.5;float h=ns(id*19.+float(i)*50.),t=fract(uT*.9+h*5.);f-=(vec2(ns(id*7.),ns(id*11.+4.))-.5)*.5;float r=length(f),a=smoothstep(.05,0.,abs(r-t*.34))*(1.-t);sl+=normalize(f+.001)*a*1.8;ring+=a*.45;}
  float far=clamp(D/240.,0.,1.);vec2 src=vec2(p.x+sl.x*(5.+far*16.),p.y-D-D*1.75+sl.y*(3.+far*12.));vec3 rf=at(src);vec3 pig=mix(raw,vec3(lum(raw))*vec3(.5,.9,1.),.15);
  float line=smoothstep(.03,.12,abs(lum(raw)-lum(at(p+vec2(0,5)))));vec3 wa=mix(pig,rf*mix(vec3(.74,.93,.95),vec3(.62,.74,.94),uNight),.56-.16*far);wa=mix(wa,raw*1.12,line*.4);wa*=.93+.12*ns(p*.35+sl*2.);
  float path=smoothstep(uOrb.z*1.3+D*.4,10.,abs(p.x-uOrb.x+sl.x*12.))*(1.-uRain*.7)*smoothstep(.35,1.,w1*.6+w2*1.6+.25)*step(1.,uOrb.z);wa+=path*mix(vec3(.42,.3,.13),vec3(.5,.44,.3),uNight)+ring*mix(vec3(.4),vec3(.3,.36,.42),uNight)+B(src)*uNight*.55;
  wa*=1.-.34*exp(-max(D,0.)/9.);c=mix(c,vec4(wa+add*.3,1.),wet);}
 o=c;}`};
// Sets the graphics chip up. Gives nothing back if this browser has none, or would only imitate one.
function glowSetup(){const cv=document.createElement('canvas');cv.className='glow';cv.ariaHidden='true';
 const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,failIfMajorPerformanceCaveat:!self.glowAnyway});if(!gl)return null;
 if(!self.glowAnyway&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL??gl.RENDERER))){gl.getExtension('WEBGL_lose_context')?.loseContext();return null}
 const K={cv,gl,taps:Array.from({length:5},()=>[0,0,-1,0]),n:0,lean:0,scale:1,t:20};
 const vs='#version 300 es\nin vec2 a;out vec2 v;uniform float uFlip;void main(){v=vec2(a.x*.5+.5,.5+a.y*.5*uFlip);gl_Position=vec4(a,0,1);}';
 const make=fs=>{const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,GLOW_HEAD+fs]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(P,h)}gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error('glow');
  const U={};return n=>n?U[n]??=gl.getUniformLocation(P,n):gl.useProgram(P)};
 for(const k in GLOW_FS)K[k]=make(GLOW_FS[k]);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const UNIT={uBase:0,uFront:1,uMap:2,uB1:3,uB2:4,uNoise:5,s1:6,s2:7},T={};
 const tex=(n,src,w,h,wrap)=>{const t=T[n]??=gl.createTexture();gl.activeTexture(gl.TEXTURE0+UNIT[n]);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);return t};
 {const g=Array.from({length:65536},(_,i)=>chance(i*1.37+.11)),N=new Uint8Array(262144),at=(x,y)=>g[((y+256)%256)*256+(x+256)%256];for(let y=0;y<256;y++)for(let x=0;x<256;x++){let s=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)s+=at(x+i,y+j)*(2-Math.abs(i))*(2-Math.abs(j));const k=(y*256+x)*4;N[k]=N[k+1]=N[k+2]=Math.max(0,Math.min(255,(s/16-.5)*1.9*255+128));N[k+3]=255}tex('uNoise',N,256,256,1)}
 const F={};const into=(n,w,h)=>{if(!F[n]){const t=tex(n,null,w,h);F[n]=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,F[n]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0)}gl.bindFramebuffer(gl.FRAMEBUFFER,F[n]);gl.viewport(0,0,w,h)};
 const set=(P,flip)=>{P();gl.uniform1f(P('uFlip'),flip);for(const n of ['uBase','uFront','uMap','uB1','uB2','uNoise'])gl.uniform1i(P(n),UNIT[n]);const c=K.c||{},f=(c.flood||[]);gl.uniform4f(P('uFree'),...(c.free||[-2,-1]),0,0);gl.uniform4f(P('uWet'),c.water||0,c.road||0,K.lean,0);const [A,B]=[0,1].map(i=>c.gold?.[i]||[0,0,0,1,1,1]);gl.uniform4f(P('uGoldA'),...A.slice(0,4));gl.uniform4f(P('uGoldB'),...B.slice(0,4));gl.uniform4f(P('uGoldS'),...A.slice(4),...B.slice(4));gl.uniform4f(P('uFloodA'),...(f[0]||[0,1,-1]),0);gl.uniform4f(P('uFloodB'),...(f[1]||[0,1,-1]),0);
  gl.uniform3f(P('uOrb'),...(K.orb||[0,0,0]));gl.uniform3f(P('uFire'),...(c.fire||[0,0]),c.fire?1:0);gl.uniform1f(P('uNight'),K.night?1:0);gl.uniform1f(P('uRain'),sky.rain?1:0);gl.uniform1f(P('uT'),K.t)};
 // A new picture: work out its gold and its lamps, and soften the lamplight.
 K.load=(p,night,all,front)=>{K.c=GLOW[p];K.orb=LIVE[p].orb;K.night=night;tex('uBase',all);tex('uFront',front);gl.disable(gl.SCISSOR_TEST);
  set(K.map,1);into('uMap',1000,560);gl.drawArrays(gl.TRIANGLES,0,3);
  const soft=(from,to,w,h,x,y,first)=>{set(K.blur,1);gl.uniform1i(K.blur('uBase'),UNIT[from]);gl.uniform1f(K.blur('uFirst'),first?1:0);gl.uniform2f(K.blur('uStep'),x/w,y/h);into(to,w,h);gl.drawArrays(gl.TRIANGLES,0,3)};
  soft('uBase','s1',400,224,1,0,1);soft('s1','uB1',400,224,0,1);soft('uB1','s2',160,90,1.2,0);soft('s2','uB2',160,90,0,1.2)};
 // Only the part of the picture you can see is drawn.
 K.draw=dt=>{const L=cv.parentNode;if(!L)return;const r=L.getBoundingClientRect(),h=L.parentNode.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5)*K.scale*Math.min(1,1500/r.width),w=Math.round(r.width*d),y=Math.round(r.height*d);if(!w||!y)return;if(cv.width!==w||cv.height!==y){cv.width=w;cv.height=y}
  K.t=(K.t+dt)%3600;for(const t of K.taps)if(t[2]>=0&&(t[2]+=dt)>4)t[2]=-1;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,y);gl.enable(gl.SCISSOR_TEST);const a=(h.left-r.left)*d,b=(r.bottom-h.bottom)*d;gl.scissor(Math.max(0,a|0),Math.max(0,b|0),Math.ceil(Math.min(r.width,h.width)*d)+1,Math.ceil(Math.min(r.height,h.height)*d)+1);
  set(K.draw1,-1);gl.uniform4fv(K.draw1('uTap'),K.taps.flat());gl.drawArrays(gl.TRIANGLES,0,3)};
 cv.addEventListener('webglcontextlost',()=>{cv.remove();if(glowKit===K)glowKit=null;if(++glowLost>2)glowSlow=true});return K} // a phone may drop it in the background: the next picture starts afresh
// The painting as one flat picture, palms included, for the water to reflect.
function glowFlat(el,upto){const W=1600,H=896,c=document.createElement('canvas'),x=c.getContext('2d');c.width=W;c.height=H;for(const i of el.children)if(i.tagName==='IMG'&&i.naturalWidth&&(i.matches('.full')?upto-->0:i.matches('.frond,.nuts')))x.drawImage(i,i.offsetLeft/el.clientWidth*W,i.offsetTop/el.clientHeight*H,i.offsetWidth/el.clientWidth*W,i.offsetHeight/el.clientHeight*H);return c}
const glowAlone=i=>{const c=document.createElement('canvas');c.width=1000;c.height=560;c.getContext('2d').drawImage(i,0,0,1000,560);return c};
// Called when a moving picture has just taken over from its poster (showHero in motion.js).
self.glow=(el,p,night)=>{const me=++glowJob;glowKit?.cv.remove();if(!GLOW[p]||!glowOn())return;
 const go=()=>{if(me!==glowJob||!glowOn())return;try{glowKit??=glowSetup();if(!glowKit){glowSlow=true;return}
   const K=glowKit,full=[...el.querySelectorAll(':scope>img.full')],top=GLOW[p].top;if(!full[top])return;K.load(p,night,glowFlat(el,top+1),glowAlone(full[top]));K.cv.classList.remove('on');full[top].after(K.cv);K.draw(0);self.dressSky(el,p,night);requestAnimationFrame(()=>K.cv.classList.add('on'));glowRun(me,K)
  }catch{glowKit?.cv.remove();glowKit=null;glowSlow=true}};
 self.requestIdleCallback?requestIdleCallback(go,{timeout:1500}):setTimeout(go,300)};
// About 30 pictures a second is enough for water, and is kinder to the battery. It rests out of sight and behind an open sheet.
// If the device can't keep up it draws less sharply, and if that isn't enough it stops until the game is opened again.
function glowRun(me,K){let last=0,n=0,sum=0,tries=0,seen=true;const eye=new IntersectionObserver(l=>{seen=l.at(-1).isIntersecting});eye.observe(K.cv);
 const step=t=>{if(me!==glowJob||!K.cv.isConnected||glowKit!==K){eye.disconnect();return}requestAnimationFrame(step);const gap=t-last;if(!seen||document.hidden||document.querySelector('dialog[open]')){last=t;n=sum=0;return}if(gap<30)return;last=t;K.draw(Math.min(.1,gap/1000));
  if(gap<400){sum+=gap;if(++n===45){const ms=sum/n;n=sum=0;if(ms>55){if(tries++>1&&!self.glowAnyway){glowSlow=true;K.cv.remove()}else K.scale=Math.max(.45,K.scale*.72)}}}};requestAnimationFrame(step)}
{const h=document.querySelector('.hero');const where=e=>{const L=glowKit?.cv.parentNode;if(!L)return null;const r=L.getBoundingClientRect();return [(e.clientX-r.left)/r.width*2000,(e.clientY-r.top)/r.height*1120]};
 h.addEventListener('pointerdown',e=>{const p=where(e);if(p&&glowKit.c.water&&p[1]>glowKit.c.water)glowKit.taps[glowKit.n++%5]=[...p,0,0]});
 h.addEventListener('pointermove',e=>{if(glowKit&&e.pointerType==='mouse')glowKit.lean=e.clientX/innerWidth*1.2},{passive:true})}
const glowSetting=()=>`<label class="set"><input type="checkbox" id="glow" ${S.set.glow!==false?'checked':''}> Moving water, light and gold on the big pictures</label>`;
document.addEventListener('change',e=>{if(e.target.id!=='glow')return;setS('glow',e.target.checked);if(e.target.checked){glowSlow=false;if(glowKit)glowKit.scale=1}const el=document.querySelector('.hero .live');if(el.children.length)self.glow(el,area||'home',isNight())});
