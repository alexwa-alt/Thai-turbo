/* ---------- light in the rooms ---------- */
// Every indoor place is lit by the graphics chip (WebGL2): sun through the window, lamps at night, shine on the floor, rain on the glass, dust in the sunbeams.
// It uses the game's own daytime painting, in your own colours if you've had the room repainted, and an outline of it (art/roomcut.py) that says what is furniture and what is glass.
// Words to tap are drawn over it as always, so they stay the clearest things in the room. The moving view stays behind the glass.
// The picture is a little wider and taller than the painting, for the side walls and the ceiling. Everything else in #scene moves in to match (css/65-rooms.css).
// Where it can't run, the room is the plain painting, just as before. The switch is the same one as for the moving water.
const LITVIEW=[-105,-58,2210,1178];
// amb: light everywhere. sun: light from the window, and how far it leans. lamp: how strong the lamps are
const LITLOOK={day:{amb:[.95,.96,.98],sun:[.34,.3,.2],lean:-.1,lamp:.1,night:0},jade:{amb:[.95,.94,.88],sun:[.3,.25,.12],lean:.55,lamp:.12,night:0},sunset:{amb:[.8,.67,.67],sun:[.5,.32,.15],lean:1.2,lamp:.45,night:.25},night:{amb:[.72,.68,.75],sun:[.07,.1,.17],lean:.3,lamp:1,night:1}};
// What is special to a room. dim: stays dark at night. glow: things that shine, as [x, y, how far, red, green, blue, by day, by night, flicker]. air: steam or mist is left to src/57.
// rug: where one lies, as [left, top, right, bottom].
// polish: how shiny the floor is, from 0 to 1. Tiles shine most, wood less.
const LITROOM={
 massage:{dim:1,polish:.5,glow:[[466,430,190,1,.66,.34,.05,.7,6.1],[990,430,170,1,.66,.34,.05,.6,5.7],[916,736,260,1,.66,.34,.05,.8,6.7],[1256,740,240,1,.66,.34,.05,.7,5.3]]},
 super:{polish:1,glow:[[1560,400,430,.62,.86,1,.03,.4,0],[1810,420,430,.62,.86,1,.03,.4,0],[1680,900,330,.62,.86,1,.03,.4,0],[1170,190,190,.4,1,.75,0,.3,0]]},
 bank:{polish:1,glow:[[643,215,230,.45,1,.72,.03,.5,0],[212,720,250,.4,.75,1,.03,.7,0],[1275,380,260,1,.66,.22,.02,.4,0]]},
 pharm:{polish:1,glow:[[1770,400,420,.72,.95,.92,.03,.4,0],[1430,240,150,.4,1,.6,.04,.5,0]]},hospital:{polish:1,glow:[[700,180,300,.75,.95,1,0,.35,0],[350,170,260,1,.5,.42,.02,.4,0]]},clinic:{rug:[80,930,866,1050],polish:.9,glow:[[1730,260,280,.5,1,.8,.02,.4,0],[900,140,420,1,.86,.66,0,.5,0]]},
 gym:{polish:.7,glow:[[470,240,430,.75,.9,1,.02,.35,0]]},mall:{polish:1,glow:[[1700,560,260,1,.5,.4,.02,.4,0],[460,200,420,1,.86,.66,0,.5,0]]},immig:{polish:1,glow:[[830,190,200,.4,1,.7,.03,.5,0],[1130,200,240,1,.5,.4,.02,.35,0]]},condo:{rug:[146,970,1006,1100],polish:.9,glow:[[220,300,300,1,.8,.5,0,.4,0]]},
 cafe:{polish:.5,glow:[[1010,560,260,1,.6,.3,.02,.5,0]]},cafeopen:{polish:.6,glow:[[1540,560,260,1,.6,.3,.02,.5,0]]},newcafe:{polish:.15},salon:{polish:.7,glow:[[340,420,320,1,.86,.7,.03,.5,0]]},food:{polish:.45,glow:[[470,660,300,1,.55,.25,.02,.4,4.3]]},kitchen:{polish:.4,glow:[[940,650,280,1,.5,.2,.02,.5,5.1]]},garage:{polish:.25,glow:[[900,330,380,1,.86,.62,0,.45,0]]},family:{polish:.4},
 hbath:{rug:[1556,998,1914,1090],polish:1,glow:[[1190,150,300,1,.9,.72,.03,.5,0]]},hkitchen:{polish:.5},hliving:{polish:.45,glow:[[1310,200,420,1,.76,.44,.03,1,0],[276,730,300,.5,.8,1,.02,.55,2.3]]},hbed:{rug:[364,1002,1244,1120],polish:.35,glow:[[424,330,220,1,.8,.5,0,.3,0]]},hlaundry:{polish:.35},hdoor:{rug:[676,992,1174,1082],polish:.6}};
// The time of day in the painting itself: at the temple's festival it is always night.
const litLook=()=>$('#scene .live').dataset.key?.match(/ (day|jade|sunset|night)/)?.[1]||lookNow();
const litSwitch=()=>S.set.glow!==false&&!still()&&!litSlow&&!thin(), litCan=p=>(!!ROOMCUT[artAs(p)]||!!LITOUT[p])&&litSwitch();
let litKit=null,litSlow=false,litLost=0,litJob=0,litNone=false;
const LIT_VS=`#version 300 es
in vec2 a;uniform vec4 uV;out vec2 p;void main(){p=uV.xy+vec2(a.x*.5+.5,.5-a.y*.5)*uV.zw;gl_Position=vec4(a,0,1);}`;
const LIT_FS=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D uPic,uCut;uniform vec4 uL[14],uPat,uWin,uRug;uniform vec3 uLC[14],uAmb,uSun,uLamp[6],uFeet[16];uniform vec2 uBare;uniform vec4 uSway[3];uniform float uT,uNight,uLean,uRain,uPolish,uSunny,uCeil,uSwing;
float h1(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 pic(vec2 q,float l){return textureLod(uPic,clamp(q/vec2(2000,1120),.001,.999),l).rgb;}
vec3 cut(vec2 q,float l){return textureLod(uCut,clamp(q/vec2(2000,1120),.001,.999),l).rgb;}
float patchAt(vec2 w){float v=(w.y-uPat.y)/uPat.w,u=(w.x-uPat.x-uLean*(v-.5)*uPat.w)/(uPat.z*(1.+.12*v));float m=smoothstep(0.,.05,u)*smoothstep(1.,.95,u)*smoothstep(0.,.08,v)*smoothstep(1.,.88,v);float f=fract(u*2.);m*=mix(.35,1.,smoothstep(0.,.07,min(f,1.-f)));return m*mix(.45,1.,smoothstep(.02,.07,abs(v-.5)))*(.86+.28*ns(w*.02));}
// Sunlight comes in from behind, so it falls towards the viewer: one step down is this much nearer. How much of it gets past the furniture to a spot on the floor?
const float SUN=.5;
float flat_(vec2 q){return step(uRug.x,q.x)*step(q.x,uRug.z)*step(uRug.y,q.y)*step(q.y,uRug.w);} // a rug lies flat, so the sun falls across it
float stands(vec2 q,float l){return smoothstep(.1,.9,cut(q,l).r)*(1.-flat_(q))*step(0.,q.x)*step(q.x,2000.);}
float open(vec2 w){float h=0.;for(int i=0;i<26;i++){float t=6.+float(i)*9.;vec2 g=w-vec2(uLean,1.)*SUN*t;if(g.y<812.)break;h=max(h,stands(g,3.)*stands(g-vec2(0.,t),3.2));}return 1.-h*.85;}
void main(){vec3 L=uAmb,c;float sh=1.,fl=0.,side=0.,lit=1.;vec2 q=p;float ex=p.x<0.?-p.x:max(p.x-2000.,0.);
 float bot=822.+ex*.62,top=-ex*.576;
 if(p.y<top){ // the ceiling
  c=mix(vec3(.97,.92,.82),pic(vec2(clamp(p.x,60.,1940.),16.),4.),uCeil);float t=(top-p.y)/58.;c*=.9-.12*t;c=mix(c,vec3(.85,.62,.22),smoothstep(.12,.05,abs(t-.13)));L*=.92;}
 else if(ex>0.&&p.y<bot){ // a side wall: a strip of this room's bare wall, seen from the side
  float t=(p.y-top)/(bot-top);c=pic(vec2(uBare.x+1.+abs(mod(ex+54.,108.)-54.),max(t*822.,uCeil*80.)),.5);L*=(p.x<0.?.86:.78)*(1.-.3*exp(-ex/16.));L*=1.-.25*exp(-(1.-t)*14.);side=1.;
  float h=bot-p.y,on=clamp((p.x<0.?-1.:1.)*uLean*1.3,0.,1.);if(on>0.)L+=uSun*patchAt(vec2(p.x,bot)+vec2(uLean,1.)*SUN*h)*on*1.7*uSunny;} // the patch of sun climbs the wall it runs into
 else{fl=step(bot,p.y);if(ex>0.)c=pic(vec2(uBare.y+(p.x<0.?108.-ex:ex),p.y),0.);
  else{for(int i=0;i<6;i++){vec3 l=uLamp[i];if(l.z<=0.)continue;vec2 d=p-vec2(l.x,l.y);float w=smoothstep(62.*l.z,34.*l.z,abs(d.x))*smoothstep(104.*l.z,84.*l.z,d.y)*step(-l.y,d.y);q.x-=w*sin(uT*1.1+l.x)*uSwing*p.y;}for(int i=0;i<3;i++){vec4 w=uSway[i];vec2 u=(p-w.xy)/max(w.zw,1.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)q.x+=sin(uT*1.3+w.x+u.y*2.)*7.*u.y*u.y*smoothstep(0.,.2,u.x)*smoothstep(1.,.8,u.x);}c=pic(q,0.);}
  if(ex<=0.){vec3 k=cut(q,0.);float solid=k.r;
   if(k.g>.5){ // the glass: only what is on it. The view is behind
    vec2 u=(p-uWin.xy)/uWin.zw;float a=.22*uRain,hi=smoothstep(.05,0.,abs(fract((u.x+u.y*.45)*1.1-.15)-.5)-.02)*.09*(1.-uNight*.5);vec3 g=vec3(.62,.7,.74)*mix(1.,.35,uNight)*a;
    if(uRain>0.)for(int i=0;i<3;i++){float z=26.+float(i)*22.;vec2 e=p/vec2(z,z*2.2);e.y-=i==0?0.:uT*(.12+.22*h1(vec2(floor(e.x),float(i))));vec2 id=floor(e),f=fract(e)-.5;f-=(vec2(h1(id),h1(id+4.))-.5)*vec2(.55,.4);f.y*=2.2;float w=.12+.12*h1(id+6.),r=length(f),m=smoothstep(w,w*.6,r)*step(.35,h1(id+1.))*uRain;a=max(a,m*.3);g+=m*(vec3(.8,.9,1.)*mix(.05,.28,smoothstep(-w,w,f.y))*mix(1.,.6,uNight))+smoothstep(.07,0.,length(f+vec2(.05,.07)))*m*.5;}
    o=vec4(g+hi,min(a+hi,1.))*smoothstep(.5,.6,k.g)*uSunny;return;}
   float under=(1.-fl)*(1.-solid)*.5*cut(p-vec2(-12.,30.),3.2).r;sh*=1.-under;
   if(fl<.5&&solid<.5){sh*=1.-.26*exp(-p.y/95.)-.24*exp(-(822.-p.y)/60.)-.26*exp(-min(p.x,2000.-p.x)/100.);}
   if(fl>.5&&solid<.5){sh*=1.-.36*exp(-(p.y-822.)/40.);
    if(k.b>.003){float d=k.b*255.;float n=(ns(vec2(p.y*.09,uT*.2))-.5)*.4;vec3 r=pic(p-vec2(n*d*.1,2.*d),1.4+d*.02);float a=uPolish*.42*exp(-d/70.)*step(4.,d);c=mix(c,r,a);}}
   if(fl>.5)for(int i=0;i<16;i++){vec3 f=uFeet[i];if(f.z<=0.)break;vec2 d=(p-f.xy)/vec2(f.z,20.);sh*=1.-.42*exp(-dot(d,d)*1.6)*(1.-solid);} else for(int i=0;i<16;i++){vec3 f=uFeet[i];if(f.z>=0.)continue;vec2 d=(p-f.xy-vec2(-12.,-24.))/vec2(-f.z,60.);sh*=1.-.3*exp(-pow(dot(d,d),1.6))*(1.-solid);}
   if(solid>.05&&p.y>750.){float h=max(900.-p.y,0.),rim=solid*(1.-flat_(p))*(1.-smoothstep(.3,.7,cut(p-vec2(0.,13.),1.).r));L+=uSun*rim*patchAt(vec2(p.x,900.)+vec2(uLean,1.)*SUN*h)*1.5*uSunny;} // furniture has its back to the window, so only its top edge catches the sun
   lit=1.-solid*step(750.,p.y)*(1.-flat_(p));}
  if(fl>.5){float far=patchAt(p)*lit;if(far>.01)far*=open(p);L+=uSun*far*2.1*uSunny;c+=uSun*far*.1*uPolish*uSunny;}
 }
 float ys=mix(1.,2.1,fl);vec3 G=vec3(0);for(int i=0;i<14;i++){vec4 l=uL[i];if(l.w<=0.)continue;vec2 d=(p-l.xy)*vec2(1,ys);float r=dot(d,d)/(l.z*l.z);L+=uLC[i]*l.w/(1.+3.2*r+2.*r*r);
  if(fl>.5){float x=(p.x+(ns(vec2(p.x*.05,p.y*.16+uT*.1))-.5)*26.-l.x)/(l.z*.2);G+=uLC[i]*l.w*exp(-x*x)*exp(-(p.y-822.)/230.);}
  d.y=p.y-l.y;G+=uLC[i]*l.w*exp(-dot(d,d)/(l.z*l.z*.12))*mix(.0,.9,1.-fl);}
 vec3 col=c*L*sh+(fl>.5?G*(.1+.18*uNight)*uPolish*(.55+.7*c):G*.24);
 col=mix(col,1.-exp(-col*1.6)*1.02,smoothstep(.85,1.7,max(col.r,max(col.g,col.b))));
 // the sunbeam, with dust in it
 if(uSunny>0.){float y0=uWin.y+uWin.w*.5,v=(p.y-y0)/(uPat.y+uPat.w-y0);if(v>0.&&v<1.){float x0=mix(uWin.x,uPat.x+uLean*.5*uPat.w,v),w=mix(uWin.z,uPat.z*1.1,v),u=(p.x-x0)/w;float b=smoothstep(0.,.2,u)*smoothstep(1.,.8,u)*smoothstep(1.,.5,v)*smoothstep(.0,.3,v)*(.65+.35*sin(u*19.+ns(vec2(u*7.,uT*.05))*5.))*mix(.3,1.,lit);col+=uSun*b*.55*(1.-uRain*.9);
   for(int i=0;i<2;i++){vec2 g=p/(52.+34.*float(i))+vec2(uT*(.05+.03*float(i))+sin(uT*.13+float(i))*.4,uT*-.045+float(i)*9.),id=floor(g),f=fract(g)-.5;f-=(vec2(h1(id),h1(id+3.7))-.5)*.7;col+=uSun*b*smoothstep(.055,0.,length(f))*(.5+.5*sin(uT*.7+h1(id+9.)*40.))*3.4*(1.-uRain);}}}
 o=vec4(max(col,0.),1);}`;
function litSetup(){const cv=document.createElement('canvas');cv.className='litcv';const gl=cv.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:!!self.glowAnyway,failIfMajorPerformanceCaveat:!self.glowAnyway});if(!gl||!self.glowAnyway&&glowFake(gl))return null;
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const K={cv,gl,t:20,scale:1},made={};
 // Each kind of picture has its own drawing instructions (a shader), made the first time it is needed. Gives back a way to find its settings by name.
 K.use=k=>{const {pr,U}=made[k]??=(()=>{const pr=gl.createProgram(),at={},U=n=>at[n]??=gl.getUniformLocation(pr,n);for(const [t,s] of [[gl.VERTEX_SHADER,LIT_VS],[gl.FRAGMENT_SHADER,k==='room'?LIT_FS:LITOUT_FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error('shader '+gl.getShaderInfoLog(h));gl.attachShader(pr,h)}
  gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('shader '+gl.getProgramInfoLog(pr));gl.useProgram(pr);gl.uniform1i(U('uPic'),0);gl.uniform1i(U('uCut'),1);gl.uniform4fv(U('uV'),k==='room'?LITVIEW:[0,0,2000,1120]);return {pr,U}})();gl.useProgram(pr);return U};
 K.size=()=>{const d=Math.min(devicePixelRatio||1,1.5)*K.scale,W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(!W)return false;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}return true};
 K.paint=()=>{gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)};
 K.tex=(slot,src)=>{gl.activeTexture(gl.TEXTURE0+slot);if(K['x'+slot])gl.deleteTexture(K['x'+slot]);gl.bindTexture(gl.TEXTURE_2D,K['x'+slot]=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)};
 cv.addEventListener('webglcontextlost',()=>{if(litKit!==K)return;litOff();litKit=null;if(++litLost>2)litSlow=true;else setTimeout(()=>litRoom(place),1500)});return K}
const litMix=(a,b,f)=>Array.isArray(a)?a.map((x,i)=>litMix(x,b[i],f)):a+(b-a)*f;
// Where the things you can tap stand or lie, for their shadows: below 0 for one on a shelf or the wall
const litFeet=p=>[...PLACED[p].list.map(([id,x,y])=>[x*2,y*2,(SIZE(id)?.[0]||90)*.42*(y>420?1:-1)]),...PLACED[p].who.map(([,x,y])=>[x*2,y*2,58])].sort((a,b)=>b[2]-a[2]).slice(0,16);
function litDraw(K,dt,now){if(K.out)return litOutDraw(K,dt,now);const {gl,room}=K,R=ROOMCUT[room],X=LITROOM[room]||{};if(!K.size())return;const U=K.use('room');
 K.t+=dt;const q=now?1:Math.min(1,dt*3),to=LITLOOK[lookNow()]||LITLOOK.day;K.L=K.L&&!now?Object.fromEntries(Object.keys(to).map(k=>[k,litMix(K.L[k],to[k],q)])):structuredClone(to);K.rain=litMix(K.rain||0,sky.rain?1:0,q);
 const L=K.L,n=L.night,r=K.rain,low=X.dim?.6*n:0;gl.uniform3fv(U('uAmb'),L.amb.map((c,i)=>c*(1-low*[1,1,.65][i])*(1-r*[.17,.1,.03][i])));gl.uniform3fv(U('uSun'),L.sun.map(c=>c*(1-.9*r)));
 for(const [k,v] of [['uT',K.t%3600],['uNight',n],['uLean',L.lean],['uRain',r],['uPolish',X.polish??.5],['uSunny',R.win.length?1:0],['uCeil',HOUSE.has(room)?1:0],['uSwing',.016]])gl.uniform1f(U(k),v);
 gl.uniform2fv(U('uBare'),R.bare);const y=(self.MORE?.places?.[room]?.sway||[]).flatMap(a=>a.slice(0,4));while(y.length<12)y.push(0);gl.uniform4fv(U('uSway'),y.slice(0,12));
 const w=R.win[0]||[0,0,1,1],px=w[0]-20+L.lean*50;gl.uniform4fv(U('uWin'),w);gl.uniform4fv(U('uRug'),X.rug||[0,0,0,0]);gl.uniform4f(U('uPat'),px,872,w[2]*1.12,214);
 const l=[],c=[];for(const [x,y,s,red] of R.lamp){l.push(x,y+32,390*Math.min(1,s+.15),L.lamp*(X.dim?.92:.7)*(.95+.05*Math.sin(K.t*2+x)));c.push(...red?[1,.46,.26]:[1,.7,.4])}
 for(const [x,y,s,a,b,e,day,night,f] of X.glow||[]){l.push(x,y,s,(day*(1-n)+night*n)*(f?.9+.1*Math.sin(K.t*f+x)+.07*Math.sin(K.t*f*2.7+y):1));c.push(a,b,e)}
 while(l.length<56){l.push(0,0,1,0);c.push(0,0,0)}gl.uniform4fv(U('uL'),l.slice(0,56));gl.uniform3fv(U('uLC'),c.slice(0,42));
 const m=R.lamp.flatMap(([x,y,s])=>[x,y,s]);while(m.length<18)m.push(0,0,0);gl.uniform3fv(U('uLamp'),m.slice(0,18));const f=(K.feet||litFeet(place)).flat();while(f.length<48)f.push(0,0,0);gl.uniform3fv(U('uFeet'),f);
 K.paint()}
const litOff=()=>{litJob++;$('#scene').classList.remove('roomlit','outlit');litKit?.cv.remove();if(litKit)litKit.key=''};
// Called each time a place is drawn. Does nothing if the room is already lit with the same painting.
async function litRoom(p){const el=$('#scene');if(p==='home'||!litCan(p)||litNone){if(el.matches('.roomlit,.outlit'))litOff();return}
 const out=!!LITOUT[p],cls=out?'outlit':'roomlit';el.classList.remove(out?'roomlit':'outlit');
 const room=artAs(p),row=HOUSE.has(p)&&dcRow(p),key=out?p+' '+litLook():room+(dcHas(row)?dcKey(p,row,false):'');el.classList.add(cls);
 if(litKit?.key===key){if(!litKit.cv.isConnected)el.querySelector('.fg').before(litKit.cv);return}
 const me=++litJob,mine=()=>me===litJob&&place===p&&el.classList.contains(cls);if(litKit)litKit.key=key;let K;
 try{let pic,c;
  if(out){const t=litLook(),two=!PLACE_ART[p],[a,b]=await Promise.all(['',...two?['-1']:[]].map(k=>grab(`art/l-${p}-${t}${k}.webp`,1)));if(!mine())return;pic=Object.assign(document.createElement('canvas'),{width:1000,height:560});const x=pic.getContext('2d');x.drawImage(a,0,0,1000,560);if(b)x.drawImage(b,0,0,1000,560);
   c=Object.assign(document.createElement('canvas'),{width:1000,height:560});if(b)c.getContext('2d').drawImage(b,0,0,1000,560)}
  else{const [sheet,x,y]=ROOMCUT[room].at,src=dcHas(row)?await dcPic(p,row,false):`art/${room}-day.webp`,[a,cut]=await Promise.all([src.startsWith('art/')?grab(src,1):litImage(src),grab(`art/roomcut-${sheet}.webp`,1)]);if(!mine())return;pic=a;c=Object.assign(document.createElement('canvas'),{width:1000,height:560});c.getContext('2d').drawImage(cut,x,y,1000,560,0,0,1000,560)}
  if(!litKit){litKit=litSetup();if(!litKit){litNone=true;litOff();return}litKit.key=key}K=litKit;
  K.cv.classList.remove('on');K.tex(0,pic);K.tex(1,c);K.room=room;K.out=out;K.L=null;el.querySelector('.fg').before(K.cv);litDraw(K,0,true);if(!mine())return;K.cv.classList.add('on');litRun(K,me)}
 catch(e){if(me===litJob){litOff();if(K||/shader|ERROR/i.test(e.message)){litNone=true;console.warn(e)}else setTimeout(()=>{if(place===p)litRoom(p)},12000)}}}
const litImage=async u=>{const i=new Image();i.src=u;await i.decode();return i};
function litRun(K,me){let last=0,sum=0,n=0;const seen=()=>!document.hidden&&!$('.stage.unseen')&&!$('#sheet').open&&!$('.pan').hidden;const loop=t=>{if(me!==litJob||!K.cv.isConnected)return;requestAnimationFrame(loop);if(!seen()){last=0;return}if(last&&t-last<30)return;const gap=last?t-last:33;last=t;litDraw(K,Math.min(.1,gap/1000));
  if(!self.glowAnyway){if(gap<400)sum+=gap,n++;if(n===40){const f=sum/n;if(f>55&&K.scale>.6)K.scale*=.8;else if(f>95){litSlow=true;litOff()}sum=n=0}}};requestAnimationFrame(loop)}
