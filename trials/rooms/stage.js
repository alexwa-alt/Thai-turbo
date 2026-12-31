// Draws a room, or an outdoor place, as layers with real light. One canvas, WebGL2. A scene is a list of what to draw (scenes.js).
// Units are the game's own: a picture 2000 wide and 1120 high. k is how close something is: 0 is the back wall, 1 is right by you, below 0 is outside the window.
const LOOKS={ // amb: the light everywhere. sun: the light from the window, how far it leans and how long the patch is. lamp: how strong lanterns are. out: how things outdoors are lit
 morning:{amb:[.93,.94,.97],sun:[.34,.3,.2],lean:-.1,lamp:.1,sky:[[.36,.68,.8],[.98,.9,.72]],night:0},
 jade:{amb:[.93,.92,.86],sun:[.3,.25,.12],lean:.55,lamp:.12,sky:[[.2,.56,.6],[.88,.9,.7]],night:0},
 sunset:{amb:[.74,.6,.62],sun:[.52,.33,.15],lean:1.25,lamp:.5,sky:[[.36,.24,.5],[1,.56,.3]],night:.25},
 night:{amb:[.31,.3,.44],sun:[.07,.1,.17],lean:.3,lamp:1,sky:[[.06,.06,.16],[.24,.18,.32]],night:1}};
const VS=`#version 300 es
in vec2 a;uniform vec3 uC[4];uniform vec4 uUV,uView;uniform vec2 uCam;uniform vec3 uSway;out vec2 uv,p,s,q;out float kk;
void main(){vec3 c=mix(mix(uC[0],uC[1],a.x),mix(uC[2],uC[3],a.x),a.y);p=c.xy;q=a;kk=c.z;uv=uUV.xy+a*uUV.zw;vec2 z=c.xy;float g=uSway.z,n=sin(g),m=cos(g);z=uSway.xy+mat2(m,n,-n,m)*(z-uSway.xy);
 z-=uCam*c.z;s=(z-uView.xy)/uView.zw;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 uv,p,s,q;in float kk;out vec4 o;uniform sampler2D uTex,uScr;uniform int uKind;uniform float uT,uNight,uOp,uLod,uBase,uKeep,uEmis,uRain,uLight,uShape,uShine,uWet;uniform vec3 uAmb,uSun,uCol;uniform vec4 uL[12];uniform vec3 uLC[12];uniform vec4 uPat;uniform vec3 uPat2;uniform vec4 uA;uniform vec2 uPx;uniform vec3 uSky0,uSky1;
float h1(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 v){return ns(v)*.55+ns(v*2.1+7.)*.3+ns(v*4.3+3.)*.15;}
// the patch of light the window throws: left, top, width and height on the floor, then how far it leans, panes across, softness
float patchAt(vec2 w){float v=(w.y-uPat.y)/uPat.w,u=(w.x-uPat.x-uPat2.x*(v-.5)*uPat.w)/(uPat.z*(1.+.12*v));float e=uPat2.z;float m=smoothstep(0.,e,u)*smoothstep(1.,1.-e,u)*smoothstep(0.,e*1.6,v)*smoothstep(1.,1.-e*2.4,v);
 if(uPat2.y>1.){float f=fract(u*uPat2.y);m*=mix(.35,1.,smoothstep(0.,.07,min(f,1.-f)));m*=mix(.45,1.,smoothstep(.02,.07,abs(v-.5)));}return m*(.86+.28*fbm(w*.012));}
vec3 lamps(vec2 w,float ys){vec3 c=vec3(0);for(int i=0;i<12;i++){vec4 l=uL[i];if(l.w<=0.)continue;vec2 d=(w-l.xy)*vec2(1,ys);float r=dot(d,d)/(l.z*l.z);c+=uLC[i]*l.w/(1.+3.2*r+2.*r*r);}return c;}
void main(){
 if(uKind==5){float r=length(q-.5)*2.;float g=exp(-r*r*3.6)-.027;o=vec4(uCol*max(g,0.)*uOp,0);return;} // a soft glow
 if(uKind==6){vec2 z=q;float a=smoothstep(0.,.2,z.x)*smoothstep(1.,.8,z.x)*smoothstep(1.,.55,z.y)*smoothstep(-.05,.12,z.y)*(.65+.35*sin(z.x*19.+ns(vec2(z.x*7.,uT*.05))*5.));vec3 c=uCol*a*uOp;
  for(int i=0;i<2;i++){vec2 g=p/(52.+34.*float(i))+vec2(uT*(.05+.03*float(i))+sin(uT*.13+float(i))*.4,uT*-.045+float(i)*9.),id=floor(g),f=fract(g)-.5;f-=(vec2(h1(id),h1(id+3.7))-.5)*.7;c+=uCol*uA.x*a*smoothstep(.055,0.,length(f))*(.5+.5*sin(uT*.7+h1(id+9.)*40.))*4.;}o=vec4(c,0);return;} // a sunbeam, with dust in it
 if(uKind==9){vec2 z=vec2((q.x-.5)*(1.2+q.y*.2),1.-q.y);float w=(fbm(vec2(uA.z*3.+uT*.12,z.y*2.6-uT*.42))-.5)*z.y*1.1;float d=abs(z.x-w)*(9.-6.*z.y);float a=exp(-d*d)*smoothstep(0.,.1,z.y)*smoothstep(1.,.35,z.y)*(.55+.7*fbm(vec2(z.x*7.,z.y*5.-uT*.8)+uA.z));o=vec4(uCol,1)*a*uOp;return;} // steam and incense
 if(uKind==12){float a=fbm(vec2(p.x*.008-uT*.05,p.y*.02+uT*.08))*fbm(vec2(p.x*.013+uT*.07,p.y*.03-uT*.03));a=smoothstep(.12,.5,a)*smoothstep(0.,.3,q.y)*smoothstep(1.,.5,q.y)*smoothstep(0.,.14,q.x)*smoothstep(1.,.86,q.x);o=vec4(uCol,1)*a*uOp;return;} // cold mist
 if(uKind==13){vec2 z=vec2(q.x-.5,1.-q.y);float j=(ns(vec2(uT*3.1+uA.z*17.,1.))-.5)*.22*z.y;float r=abs(z.x-j)/(.2*pow(max(1.-z.y,0.),.55)*smoothstep(0.,.18,z.y)+.001);float a=smoothstep(1.,.55,r)*step(z.y,.97);vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.96,.7),smoothstep(.95,.1,r)*smoothstep(.95,.2,z.y));o=vec4(c*a,a)*uOp;return;} // a flame
 if(uKind==14){vec2 g=vec2(s.x*(70.+uA.x*40.)+s.y*7.,s.y*3.+uT*(3.3+uA.x)),id=vec2(floor(g.x),0);g.y+=h1(id)*7.;float f=fract(g.y);float a=step(.55,h1(id+floor(g.y)))*smoothstep(.0,.1,f)*smoothstep(.3,.12,f)*smoothstep(.5,.2,abs(fract(g.x)-.5)*3.);o=vec4(vec3(.8,.9,1.)*a*uOp,a*uOp);return;} // rain
 if(uKind==15){float c=cos(uA.x),n=sin(uA.x);vec2 z=mat2(c,n,-n,c)*(q-.5)*2.;z.y/=max(.25,abs(sin(uA.y)));float r=length(z*vec2(1.,1.7));float a=smoothstep(1.,.82,r);o=vec4(mix(uCol,vec3(1.,.93,.66),smoothstep(.7,0.,r))*(uAmb*.7+.4),1)*a*uOp;return;} // a petal
 if(uKind==10){float y=clamp(s.y*1.6,0.,1.);vec3 c=mix(uSky0,uSky1,smoothstep(.05,1.,y+(fbm(p*.004)-.5)*.35));c*=.92+.16*fbm(p*.02);c+=(ns(p*.7)-.5)*.02;
  vec2 d=p-uA.xy;float r=length(d);vec3 sc=mix(vec3(1.,.8,.36),vec3(.96,.92,.76),uNight);c+=sc*exp(-max(r-uA.z,0.)/mix(150.,90.,uNight))*.42*(1.-uRain*.8);c=mix(c,sc*(.95+.1*fbm(p*.03)),smoothstep(uA.z+2.,uA.z-2.,r)*(1.-uRain*.6));c=mix(c,vec3(.72,.5,.2),smoothstep(3.5,1.5,abs(r-uA.z))*.7);
  if(uNight>.9){for(int i=0;i<2;i++){vec2 g=p/(74.+float(i)*41.)+float(i)*5.,id=floor(g),f=fract(g)-.5;f-=(vec2(h1(id),h1(id+8.))-.5)*.8;c+=vec3(1.,.88,.6)*smoothstep(.06,.0,length(f))*step(.55,h1(id+2.))*(.5+.5*sin(uT*1.3+h1(id)*50.))*(1.-uRain)*smoothstep(.62,.4,s.y);}}
  c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.86,.93,1.)*.86,uRain*.75);o=vec4(c,1);return;}
 if(uKind==7){vec2 u=uv;float a=1.;vec3 c;
  if(uRain>0.&&uA.x<.5){vec2 off=vec2(0);float hi=0.;for(int i=0;i<3;i++){float z=26.+float(i)*22.;vec2 g=p/vec2(z,z*2.2);float col=floor(g.x);float sp=i==0?0.:uT*(.12+.22*h1(vec2(col,float(i))));g.y-=sp;vec2 id=floor(g),f=fract(g)-.5;f-=(vec2(h1(id),h1(id+4.))-.5)*vec2(.55,.4);f.y*=2.2;float r=length(f),k=.13+.13*h1(id+6.);float m=smoothstep(k,k*.55,r)*step(.35,h1(id+1.));off+=-f*m*.09;hi+=smoothstep(.07,.0,length(f+vec2(.05,.07)))*m;}
   c=textureLod(uTex,u+off*uRain,1.6).rgb;c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.9,.97,1.05)*.85,.55*uRain)+hi*.3*uRain;c+=.05*uRain;}else{c=textureLod(uTex,u,.4).rgb;if(uRain>0.){c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.9,.97,1.05)*.85,.45*uRain);vec2 g=vec2(q.x*13.+q.y,q.y*2.2-uT*2.6);g.y+=h1(vec2(floor(g.x),2.))*7.;vec2 f=fract(g);c+=.3*uRain*step(.5,h1(floor(g)))*smoothstep(0.,.1,f.y)*smoothstep(.35,.1,f.y)*smoothstep(.14,.04,abs(f.x-.5));}}
  float gl=smoothstep(.08,0.,abs(fract((q.x+q.y*.45)*1.1-.15)-.5)-.05)*.09*uShine;c+=gl*(1.-uNight*.5);o=vec4(c*mix(1.08,1.15,uNight),1);return;} // out of the window, with rain on the glass
 vec4 t=uLod>0.?textureLod(uTex,uv,uLod):texture(uTex,uv);
 if(uKind==4){float a=t.a*uOp;o=vec4(vec3(.1,.03,.06)*a,a);return;} // a soft shadow
 if(uKind==16){vec2 d=(q-.5)*2.;float r=length(d);float a=(exp(-r*r*2.6)-.075)*uOp;o=vec4(vec3(.1,.03,.06)*max(a,0.),max(a,0.));return;}
 if(uKind==17){ // a puddle, or shine on wet ground: the picture above, upside down
  vec2 d=(q-.5)*2.;float edge=length(d)+(.5-fbm(p*.02+uA.z))*.55;float a=smoothstep(.95,.82,edge);if(a<.01)discard;float rp=0.;vec2 sl=vec2(0);
  for(int i=0;i<2;i++){vec2 g=p*vec2(1,2.6)/(70.+34.*float(i))+float(i)*3.3,id=floor(g),f=fract(g)-.5;float h=h1(id),z=fract(uT*.8+h*6.);f-=(vec2(h1(id+2.),h1(id+5.))-.5)*.4;float r=length(f),w=smoothstep(.05,0.,abs(r-z*.36))*(1.-z)*uRain;sl+=normalize(f+.001)*w*.012;rp+=w;}
  vec2 r=vec2(s.x,uA.x-(s.y-uA.x)*1.25)+sl+vec2(sin(p.y*.2+uT*1.6)*.0012,0);vec3 c=mix(textureLod(uScr,vec2(r.x,1.-r.y),2.6).rgb,mix(uSky0,uSky1,.45)*.8,.42)*vec3(.88,.95,1.)+rp*.14;float rim=smoothstep(.72,.9,edge)*.35;o=vec4(c*(1.-rim),1)*a*uOp*.82;return;}
 vec3 c=t.a>0.?t.rgb/max(t.a,.001):vec3(0);float al=t.a;vec3 L=uAmb;
 if(uKind==8){ // the same thing upside down in a polished floor
  float d=q.y;vec2 u=vec2(uv.x+(ns(vec2(p.y*.09,uT*.2))-.5)*.012*d,uv.y);t=textureLod(uTex,u,1.6+d*6.);al=t.a*uOp*pow(max(1.-d*1.5,0.),1.4);c=t.rgb/max(t.a,.001);L=uAmb+lamps(vec2(p.x,uBase),1.)*uLight;o=vec4(c*L*al,al);return;}
 if(uLight>.5){float ys=uKind==2?2.1:1.;L+=lamps(p,ys);
  if(uKind==2)L+=uSun*patchAt(p)*2.1;
  else if(uKind==0&&uBase>830.){float hgt=(uBase-p.y);L+=uSun*patchAt(vec2(p.x-uPat2.x*hgt*.22,uBase-4.))*smoothstep(520.,60.,hgt)*1.3;}}
 L=mix(L,max(L,vec3(.8,.76,.76)),uKeep*uNight*.8); // things to tap stay easy to see
 if(uShape>0.){
  if(uKind==1){L*=1.-uShape*(.3*exp(-p.y/95.)+.3*exp(-(822.-p.y)/70.)+.3*exp(-min(p.x,2000.-p.x)/110.));}
  if(uKind==2){L*=1.-uShape*.42*exp(-(p.y-822.)/42.);}
  if(uKind==3){L*=mix(1.,uCol.x*(.72+.5*q.y),uShape);L*=1.-.3*exp(-abs(1.-q.y)*7.);if(uA.w>.5){c=mix(c,vec3(.97,.92,.82),.72);c*=1.-.35*smoothstep(.012,.0,abs(q.y-.80));c=mix(c,vec3(.85,.62,.22),smoothstep(.02,.008,abs(q.y-.95)));}}}
 vec3 col=c*L;
 if(uShine>0.&&uKind==2){ // lamps and windows in the polish
  vec3 g=vec3(0);float w=ns(vec2(p.x*.05,p.y*.16+uT*.1))-.5;for(int i=0;i<12;i++){vec4 l=uL[i];if(l.w<=0.)continue;float x=(p.x+w*26.-l.x)/(l.z*.2);g+=uLC[i]*l.w*exp(-x*x)*exp(-(p.y-822.)/230.);}col+=g*(.10+.2*uNight)*uShine*(.55+.7*c)*uLight;col+=uSun*patchAt(p)*.12*uShine*uLight;}
 if(uShine>0.&&uKind==0&&uA.y>.0){float an=dot(p,vec2(.0052,.0031))+uT*.22,g=pow(.5+.5*sin(an*3.),14.)*smoothstep(.35,.7,c.r-c.b*.6);float sp=smoothstep(.8,.92,ns(p*.35+uT*.4))*pow(.5+.5*sin(an*3.+.7),3.);col+=uA.y*(g*vec3(.55,.42,.16)+sp*vec3(.6,.52,.3))*uShine*al;} // gold leaf
 col+=c*uEmis*uCol;col=mix(col,1.-exp(-col*1.6)*1.02,smoothstep(.85,1.7,max(col.r,max(col.g,col.b)))); 
 o=vec4(max(col,0.)*al,al)*uOp;}`;
function Stage(cv){const gl=cv.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:!!self.STILLS});if(!gl)throw Error('no webgl2');
 const pr=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const loc={},U=n=>n in loc?loc[n]:loc[n]=gl.getUniformLocation(pr,n);const N=10,v=[],ix=[];for(let y=0;y<=N;y++)for(let x=0;x<=N;x++)v.push(x/N,y/N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*(N+1)+x;ix.push(i,i+1,i+N+1,i+1,i+N+2,i+N+1)}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1i(U('uTex'),0);gl.uniform1i(U('uScr'),1);
 const tex=(src,mirror)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,mirror?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return t};
 const img=async u=>{const i=new Image();i.src=u;await i.decode();return i};
 const S={t:20,cam:0,pan:0,lean:[0,0],rain:0,rainTo:0,on:{light:1,shape:1,depth:1,shine:1,weather:1,air:1,touch:1},look:'morning',mix:null,scale:1,ready:false,calm:false};
 const sets={},towns={};let sc=null,T=null,scr=null,scrW=0,scrH=0,cur=null,fade={};for(const k in S.on)fade[k]=1;
 S.town=l=>towns[l]??=img(`art/town-${l}.webp`).then(i=>tex(i));
 S.load=async id=>{sets[id]??=(async()=>{const [a,i]=await Promise.all([fetch(`art/${id}.json`).then(r=>r.json()),img(`art/${id}.webp`)]),o={};for(const n in a){const [x,y,w,h,sx,sy]=a[n],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,-x,-y);o[n]={t:tex(c,n==='wall'||n==='floor'),r:[sx,sy,w,h]}}return o})();sets[id].catch(()=>delete sets[id]);return sets[id]};
 S.show=async(id,look)=>{const [t]=await Promise.all([S.load(id),S.town(look)]);S.want=id+look;T=t;sc=SCENES[id];S.id=id;S.look=look;cur??=structuredClone(LOOKS[look]);S.townNow=await towns[look];S.ready=true};
 const K0=y=>Math.max(0,(y-(sc.floor??822))/298*.9);
 let cam=[0,0];
 const quad=(kind,c,o={})=>{gl.uniform1i(U('uKind'),kind);gl.uniform3fv(U('uC'),c.flat());gl.uniform4fv(U('uUV'),o.uv||[0,0,1,1]);gl.uniform1f(U('uOp'),o.op??1);gl.uniform1f(U('uLod'),o.lod||0);gl.uniform1f(U('uBase'),o.base||0);gl.uniform1f(U('uKeep'),o.keep||0);gl.uniform1f(U('uEmis'),o.emis||0);gl.uniform3fv(U('uCol'),o.col||[1,1,1]);gl.uniform4fv(U('uA'),o.a||[0,0,0,0]);gl.uniform3fv(U('uSway'),o.sway||[0,0,0]);if(o.t){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.t)}gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)};
 const box=(x,y,w,h,k,k2=k)=>[[x,y,k],[x+w,y,k],[x,y+h,k2],[x+w,y+h,k2]];
 const G={S,quad,box,K0,glow:(x,y,r,col,op,k=0)=>quad(5,box(x-r,y-r,2*r,2*r,k),{col,op}),steam:(x,y,w,h,k,op=.5,col=[.95,.93,.9],n=x)=>quad(9,box(x-w/2,y-h,w,h,k),{op:op*fade.air,col,a:[0,0,n*.013,0]}),flame:(x,y,s,k,op=1)=>quad(13,box(x-13*s,y-44*s,26*s,46*s,k),{op,a:[0,0,x*.017,0]}),
  get T(){return T},get f(){return fade},get L(){return cur},get t(){return S.t},town:()=>S.townNow,canvas:(id,w,h,paint)=>{const c=S['c_'+id]??={c:Object.assign(document.createElement('canvas'),{width:w,height:h})};const k=paint(null);if(c.k!==k){c.k=k;paint(c.c.getContext('2d'));if(c.t)gl.deleteTexture(c.t);c.t=tex(c.c)}return c.t},petal:(x,y,s,k,a,b,col,op)=>quad(15,box(x-s,y-s,2*s,2*s,k),{a:[a,b,0,0],col,op})};
 // One layer. at: how close, from where its foot is (base) or given (k). shadow: on the wall behind it. refl: seen in the floor
 const layer=l=>{const e=T[l.n];if(!e)return;const [x,y,w,h]=e.r,k=l.k??K0(l.base),o={t:e.t,base:l.base||0,keep:l.keep||0,emis:(l.emis||0),col:l.col,a:[0,l.gold||0,0,0]};if(l.sway&&!S.calm)o.sway=[l.sway[0],l.sway[1],Math.sin(S.t*l.sway[3]+l.sway[0])*l.sway[2]*fade.air*(1+S.rain*(sc.out?1.5:0))];
  const sh=fade.shape;if(l.shadow&&sh>.01)quad(4,box(x+(l.shadow[0]),y+l.shadow[1],w,h,k*.6),{t:e.t,lod:3.4,op:l.shadow[2]*sh,sway:o.sway});
  if(l.base&&l.foot!==0&&sh>.01){const f=l.foot||[x+w/2,(w-72)*.62];for(let i=0;i<f.length;i+=2)quad(16,box(f[i]-f[i+1],l.base-26,f[i+1]*2,58,k),{op:.62*sh})}
  if(l.refl&&fade.shine>.01){const b=2*l.base-4;quad(8,[[x,b-y-h,k],[x+w,b-y-h,k],[x,b-y,k],[x+w,b-y,k]],{t:e.t,uv:[0,1,1,-1],base:l.base,op:l.refl*(sc.polish??1)*fade.shine})}
  if(l.breathe&&!S.calm){const b=1+Math.sin(S.t*1.7+x)*.006*fade.air,c=box(x,y,w,h,k);c[0][1]=c[1][1]=l.base-(l.base-y)*b;quad(0,c,o)}else quad(0,box(x,y,w,h,k),o)};
 const lerp=(a,b,f)=>Array.isArray(a)?a.map((x,i)=>lerp(x,b[i],f)):a+(b-a)*f;
 S.view=()=>{const z=sc?.out?.5:fade.shape,vx=-105*z,vy=-58*z,vw=2000+210*z,vh=1120-vy,W=cv.width,H=cv.height,k=Math.max(W/vw,H/vh);let w=W/k,h=H/k;const room=Math.max(0,(vw-w)/2);S.room=room;S.pan=Math.max(-room,Math.min(room,S.pan));return [vx+vw/2-w/2+S.pan,vy+(vh-h)*.75,w,h]};
 S.draw=dt=>{if(!S.ready)return;const d=Math.min(devicePixelRatio||1,1.75)*S.scale,W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  if(!S.calm)S.t+=dt;const q=S.jump?1:Math.min(1,dt*3.2);const to=LOOKS[S.look];for(const n in to)cur[n]=lerp(cur[n],to[n],q);for(const n in fade)fade[n]=lerp(fade[n],S.on[n],q);S.rain=lerp(S.rain,S.rainTo*S.on.weather,q);
  const vw=S.view(),want=[(S.pan*.16+S.lean[0]*78)*fade.depth,S.lean[1]*13*fade.depth];cam=lerp(cam,want,S.jump?1:Math.min(1,dt*5));S.jump=false;
  gl.viewport(0,0,W,H);gl.clearColor(.1,.07,.1,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4fv(U('uView'),vw);gl.uniform2fv(U('uCam'),cam);
  const lit=fade.light,n=cur.night,flat=[1-n*.56,1-n*.58,1-n*.44],r=S.rain;let amb=lerp(flat,cur.amb,lit);amb=[amb[0]*(1-.2*r),amb[1]*(1-.13*r),amb[2]*(1-.05*r)];
  gl.uniform1f(U('uT'),S.t%3600);gl.uniform1f(U('uNight'),n);gl.uniform1f(U('uRain'),r);gl.uniform1f(U('uLight'),lit>.01?1:0);gl.uniform1f(U('uShape'),fade.shape);gl.uniform1f(U('uShine'),fade.shine);gl.uniform3fv(U('uAmb'),amb);gl.uniform3fv(U('uSun'),cur.sun.map(c=>c*lit*(1-.88*r)));gl.uniform3fv(U('uSky0'),cur.sky[0]);gl.uniform3fv(U('uSky1'),cur.sky[1]);
  const p=sc.patch||[0,3000,10,10,1];gl.uniform4f(U('uPat'),p[0]+cur.lean*(p[5]??60),p[1],p[2],p[3]);gl.uniform3f(U('uPat2'),cur.lean+(p[6]||0),p[4],.05);
  const P=[],C=[];for(const l of sc.lights(G)){const a=(l.day!=null?l.day*(1-n)+(l.night??1)*n:cur.lamp)*(l.s??1)*lit*(l.flick?.9+.1*Math.sin(S.t*l.flick+l.x)+.08*Math.sin(S.t*l.flick*2.7+l.y):1)*(l.when==null?1:l.when);P.push(l.x,l.y,l.r,a);C.push(...l.c)}while(P.length<48){P.push(0,0,1,0);C.push(0,0,0)}gl.uniform4fv(U('uL'),P.slice(0,48));gl.uniform3fv(U('uLC'),C.slice(0,36));
  G.cam=cam;G.vw=vw;G.lamp=cur.lamp*lit;G.sun=1-.88*r;
  G.snap=()=>{gl.activeTexture(gl.TEXTURE1);if(!scr){scr=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,scr);for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.bindTexture(gl.TEXTURE_2D,scr);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGB,0,0,W,H,0);gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0)};
  if(!sc.out)shell();for(const l of sc.draw)typeof l==='function'?l(G):layer(l);
  const e=gl.getError();if(e)S.bad=e};
 function shell(){const w=T.wall,f=T.floor,z=fade.shape,X=330,o=.62;
  quad(2,[[-480,822,0],[2480,822,0],[-480,1120,.9],[2480,1120,.9]],{t:f.t,uv:[-.24,0,1.48,1]});quad(1,box(0,0,2000,822,0),{t:w.t});
  for(const [x,y,ww,h,crop] of sc.panes||[]){const [u,vv,uw]=crop;const uh=uw*(h/ww)*(800/448);quad(7,box(x,y,ww,h,0),{t:G.town(),uv:[u+cam[0]*.00055,vv,uw,uh],a:[h>ww*1.8?1:0,0,0,0]})}
  if(z>.01){for(const s of [0,1]){const a=s?2000:0,b=s?2000+X:-X;quad(3,[[b,-190,o],[a,0,0],[b,1027,o],[a,822,0]],{t:w.t,uv:s?[1.165,0,-.165,1]:[-.165,0,.165,1],col:[s?sc.side?.[1]??.8:sc.side?.[0]??.86,0,0]})}
   quad(3,[[-X,-190,o],[2000+X,-190,o],[0,0,0],[2000,0,0]],{t:w.t,uv:[0,.02,1,.2],col:[.9,0,0],a:[0,0,0,1]})}}
 S.err=()=>[gl.getError(),S.bad||0].join();return S}
