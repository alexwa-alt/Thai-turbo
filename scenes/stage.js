// Draws an area page with the graphics chip. build.sh joins it with the four scenes to make game/areas.js; the prototype pages in trials/areas use it too.
// Each painted layer is a flat picture; the page slides them past each other, then adds water, wet roads, lamplight, rain and paper.
// Positions are in the picture's own units, 2000 wide and 1120 high, as in the game.
const HEAD=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D uNoise;uniform float uT,uFx,uMix,uNA,uNB;
float ns(vec2 p){return texture(uNoise,p/256.).r;}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+37.)*.3+ns(p*4.3+91.)*.2;}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
float wash(vec2 p){return ns(p*.017+11.)*.5+ns(p*.045+3.)*.28+ns(p*.13+60.)*.15+ns(p*.5)*.07;}
// a change of light arrives as a wash running down wet paper
float washAt(vec2 p){if(uMix<=0.)return 0.;if(uMix>=1.)return 1.;float f=uMix*2.05-.36-p.y/1120.*.42-(wash(p)-.5)*.55;return smoothstep(.02,.2,f);}
`;
const VERT=`#version 300 es
in vec2 a;out vec2 q,p,u;uniform vec4 uBox,uView;uniform mat3 uM;uniform vec2 uShift;
void main(){u=a*.5+.5;q=uBox.xy+u*uBox.zw;p=(uM*vec3(q,1)).xy+uShift;gl_Position=vec4((p.x-uView.x)/uView.z*2.,-(p.y-uView.y)/uView.w*2.,0,1);}`;
const OUT=`in vec2 q,p,u;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;\n`;
const F_LAYER=HEAD+OUT+`uniform sampler2D uA,uB;uniform float uWins,uWet,uShade,uAir,uRain;uniform vec4 uPond,uRoad,uG1,uG2,uGk;uniform vec2 uWide;uniform vec3 uHaze;uniform vec2 uLean;
float leaf(vec3 c){float r=c.r+1e-3;return smoothstep(.42,.62,c.r)*smoothstep(.6,.7,c.g/r)*(1.-smoothstep(.8,.92,c.g/r))*(1.-smoothstep(.36,.6,c.b/r));}
float spot(vec2 p,vec4 g,vec2 k){float w=4.+g.y*pow(clamp((p.y-g.z)/(g.w-g.z)*k.x,0.,1.),k.y);return step(1.,g.y)*smoothstep(w+6.,w,abs(p.x-g.x))*smoothstep(g.z,g.z+10.,p.y)*smoothstep(g.w,g.w-10.,p.y);}
void main(){float m=washAt(p);vec2 v=vec2((q.x-uWide.x)/uWide.y,u.y);vec4 k=mix(texture(uA,v),texture(uB,v),m);float n=mix(uNA,uNB,m);if(k.a<.003)discard;vec3 c=k.rgb/k.a;
 float w=uWins*max(n,.6*uRain)*smoothstep(.55,.76,c.r)*smoothstep(.2,.36,c.r-c.b)*smoothstep(.56,.7,c.g/(c.r+.001))*(.72+.4*ns(floor(q/26.)*13.+vec2(floor(uT*.1),0)));
 float cl=smoothstep(.44,.64,ns(vec2(q.x*.011+uT*.35,q.y*.02+uT*.05))*.75+ns(vec2(q.x*.03+uT*.5,q.y*.05))*.25)*uShade*(1.-n)*(1.-uRain);c*=1.-cl*uFx*vec3(.13,.1,.05);c+=(1.-cl)*uShade*(1.-n)*uFx*vec3(.022,.015,.0);
 float gd=max(spot(q,uG1,uGk.xy),spot(q,uG2,uGk.zw));vec3 e=w*vec3(1.,.66,.28)*.95*uFx;
 if(gd>0.){float g=leaf(c)*gd,an=dot(q,vec2(.0052,.0031))+uLean.x*2.4+uLean.y*1.2+uT*.14+fbm(q*.7)*1.1,gl=pow(.5+.5*sin(an*2.2),10.),sp=smoothstep(.7,.84,ns(q*1.9+uLean*9.))*pow(.5+.5*sin(an*2.2+.6),3.);c+=uFx*g*(gl*vec3(.5,.38,.14)+sp*vec3(.6,.52,.28));e+=uFx*g*gl*.25*vec3(1.,.8,.4);}
 c=mix(c,uHaze,uAir*uFx*(1.-n*.5));c+=w*vec3(.2,.11,.02)*uFx;
 float pd=step(1.,uPond.z)*step(uPond.x,q.x)*step(q.x,uPond.z)*smoothstep(uPond.y,uPond.y+6.,q.y)*step(q.y,uPond.w)*smoothstep(-.02,.1,c.b-c.r)*smoothstep(-.12+.13*n,-.02+.1*n,c.b-c.g);
 float rd=step(1.,uRoad.y)*smoothstep(uRoad.x,uRoad.x+5.,q.y)*smoothstep(uRoad.y,uRoad.y-5.,q.y)*(1.-step(uRoad.z,q.x)*step(q.x,uRoad.w));
 o0=vec4(c*k.a,k.a);o1=vec4(e*k.a,k.a);o2=vec4(uWet*k.a,rd*k.a,pd*k.a,k.a);}`;
const F_SPR=HEAD+OUT+`uniform sampler2D uA;uniform vec4 uUV,uTint;uniform float uOp,uSway,uWave,uOnly,uHot;uniform vec3 uDay,uDark;
void main(){vec2 v=u;if(uSway!=0.)v.x+=uSway*(v.y-.02);if(uWave>0.)v.x+=sin(v.y*22.+uT*2.6)*uWave*v.y;if(v.x<0.||v.x>1.)discard;
 vec4 k=texture(uA,uUV.xy+v*uUV.zw);float n=mix(uNA,uNB,washAt(p));k*=uOp*(uOnly>1.5?n:uOnly>.5?1.-n:1.);if(k.a<.004)discard;
 vec3 c=k.rgb*mix(uDay,uDark,n);float hot=uHot*smoothstep(.5,.75,k.r)*smoothstep(.16,.36,k.r-k.b);c=mix(c,k.rgb*(1.+.25*n),min(1.,hot*n));o0=vec4(c,k.a);o1=vec4(hot*mix(.12,1.,n)*vec3(1.,.56,.2)*uFx*k.a+uTint.rgb*uTint.a*k.a,k.a);o2=vec4(0,0,0,k.a);}`;
const F_LIGHT=HEAD+OUT+`uniform vec4 uCol;uniform float uKind,uAll;
void main(){float n=max(uAll,mix(uNA,uNB,washAt(p)));vec2 d=u*2.-1.;float a=uKind>.5?smoothstep(0.,.06,u.x)*exp(-u.x*2.6)*smoothstep(1.,.3,abs(d.y)/(.16+u.x*.84))*(1.-u.x):pow(max(0.,1.-length(d)),1.8);vec3 c=uCol.rgb*uCol.a*a*n*uFx;o0=vec4(c*.22,0);o1=vec4(c,0);o2=vec4(0);}`;
const F_SKY=HEAD+OUT+`uniform vec4 uOrb;uniform vec3 uGlow;uniform vec2 uLean;uniform float uLow,uRain;
void main(){float n=mix(uNA,uNB,washAt(p));vec3 s=vec3(0);float d=distance(q,uOrb.xy);
 vec2 g=q/92.,id=floor(g),f=fract(g)-.5;float h=ns(id*17.+3.),h2=ns(id*31.+9.);f-=vec2(ns(id*23.+40.)-.5,ns(id*41.+7.)-.5)*.78;float a=atan(f.y,f.x),fl=smoothstep(.115,.085,length(f)/(.62+.38*abs(cos(a*2.5+h*6.))))*step(.5,h2)*step(q.y,uLow)*smoothstep(uOrb.z+12.,uOrb.z+22.,d)*n;
 float tw=.55+.45*sin(uT*(1.+h*2.)+h2*40.);float disc=smoothstep(uOrb.z+3.,uOrb.z-2.,d);vec2 r=q-uOrb.xy;float an=atan(r.y,r.x)+uT*.02;float ray=pow(.5+.5*sin(an*14.+sin(an*5.)*1.5),4.)*smoothstep(uOrb.z,uOrb.z+30.,d)*exp(-(d-uOrb.z)/190.)*(1.-n);
 s=vec3(.98,.82,.64)*fl*(.35+.5*tw);float al=max(fl*(.35+.5*tw),0.);ray*=1.-uRain;fl*=1.-.8*uRain;o0=vec4(s*max(fl,.0)+uGlow*ray*.16*uFx,al);o1=vec4((vec3(.98,.82,.62)*fl*tw*.5+disc*mix(uGlow*.3,vec3(.95,.88,.7)*.5,n)+ray*uGlow*.12)*uFx*(1.-uRain),al);
 if(uRain>.01){float v=uRain*uFx*(.62+.36*smoothstep(.3,.7,fbm(vec2(q.x*.03+uT*.6,q.y*.07))));vec3 g=mix(vec3(.62,.7,.72),vec3(.15,.15,.22),n)*(.82+.3*fbm(vec2(q.x*.02+uT*.5,q.y*.05+9.)));o0=vec4(mix(o0.rgb,g,v),max(o0.a,v));}o2=vec4(0);}`;
const F_FOG=HEAD+OUT+`uniform vec4 uBand;uniform vec3 uCol,uColN;uniform float uSpeed;
void main(){float n=mix(uNA,uNB,washAt(p));float y=(p.y-uBand.x)/uBand.y;float f=fbm(vec2(q.x*.045+uT*uSpeed,p.y*.13+uT*.3)),b=exp(-y*y*2.2);float a=min(.92,b*smoothstep(.16,.66,f+b*.24)*uBand.z*1.45)*uFx;o0=vec4(mix(uCol,uColN,n)*a,a);o1=vec4(0,0,0,a*.6);o2=vec4(0,0,0,a*.5);}`;
const F_WATER=HEAD+`in vec2 q,p,u;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;uniform sampler2D uS,uE,uK;uniform vec4 uView,uTap[6],uOrb;uniform float uLine,uKind,uRoadY,uRain;uniform vec3 uWater,uGlow;
vec2 uv(vec2 p){vec2 k=(p-uView.xy)/uView.zw+.5;return clamp(vec2(k.x,1.-k.y),.002,.998);}
vec3 S(vec2 p){return texture(uS,uv(p)).rgb;}vec3 G(vec2 p){return texture(uE,uv(p)).rgb;}
void main(){vec3 raw=S(p),c=raw,e=G(p),k=texture(uK,uv(p)).rgb;float n=mix(uNA,uNB,washAt(p));float ring=0.;vec2 rs=vec2(0);
 if(uFx>.5&&max(k.r,max(k.g,k.b))>.01){
  for(int i=0;i<6;i++){vec4 t=uTap[i];if(t.z<0.)continue;vec2 d=(p-t.xy)*vec2(1,2.6);float r=length(d),f=t.z*170.,a=exp(-pow((r-f)/26.,2.))*exp(-t.z*1.1),w=sin((r-f)*.2)*a;rs+=normalize(d+1e-3)*w*3.2;ring+=max(0.,w)*1.7;}
  if(uRain>.01)for(int i=0;i<2;i++){vec2 g=p*vec2(1,2.4)/(64.+float(i)*30.)+float(i)*7.3,id=floor(g),f=fract(g)-.5;float h=ns(id*19.+float(i)*50.),t=fract(uT*.9+h*5.);f-=(vec2(ns(id*7.),ns(id*11.+4.))-.5)*.5;float r=length(f),a=smoothstep(.05,0.,abs(r-t*.34))*(1.-t);rs+=normalize(f+1e-3)*a*1.8*uRain;ring+=a*.45*uRain;}
  if(k.r>.01){float D=max(p.y-uLine,0.),per=1./(1.+D*.006);vec2 w=vec2(p.x*.9*per+300.,D*3.2*per);float w1=sin(w.y*.17-uT*1.6+ns(w*vec2(.22,.5)+uT*2.)*7.),w2=ns(vec2(w.x*.6+uT*7.,w.y*1.5-uT*5.))-.5;vec2 sl=vec2(w1*.5+w2*2.2,w2*1.6)+rs;float far=clamp(D/230.,0.,1.);
   vec2 src=vec2(p.x+sl.x*(5.+far*16.),uLine-D*1.75+sl.y*(3.+far*12.));vec3 rf=S(src),wa;
   if(uKind>1.5){vec2 bent=p+sl*vec2(3.2,2.);vec3 bed=S(vec2(bent.x,max(bent.y,uLine+4.)));vec2 z=p*vec2(.24,.5);float a=ns(z+uT*vec2(3.,2.)),b=ns(z*1.3-uT*vec2(2.4,3.)+40.),ca=pow(max(0.,1.-abs(a-b)*3.4),6.);wa=bed*mix(vec3(.94,1.,1.),vec3(.8,.9,1.),n)+ca*mix(vec3(.26,.28,.2),vec3(.06,.2,.26),n)*(1.-.6*uRain);wa=mix(wa,rf,.2+.2*n);wa+=n*vec3(.0,.05,.07);}
   else{vec3 pig=mix(raw,vec3(lum(raw))*vec3(.5,.9,1.),.2);wa=mix(pig,rf*mix(vec3(.78,.93,.94),vec3(.62,.74,.94),n),.6-.14*far);float line=smoothstep(.03,.12,abs(lum(raw)-lum(S(p+vec2(0,5)))));wa=mix(wa,raw*1.15,line*.3);wa=mix(wa,uWater*(.5+1.05*lum(wa)),(.26+.2*far)*(1.-n)*(1.-.6*uRain));}
   wa*=.93+.12*ns(p*.35+sl*2.);float mx=abs(p.x-uOrb.x+sl.x*12.),path=smoothstep(uOrb.z*1.4+D*.4,10.,mx)*smoothstep(.35,1.,w1*.6+w2*1.6+.25);wa+=path*mix(uGlow*.42,vec3(.5,.45,.32),n)*(1.-.7*uRain);wa+=ring*mix(vec3(.4),vec3(.3,.36,.42),n)+G(src)*.6*(.3+n);wa*=1.-.36*exp(-D/9.);
   c=mix(c,wa,k.r);e=mix(e,G(src)*.35,k.r);}
  if(k.g>.01){float D=max(p.y-uRoadY,0.);vec3 r=vec3(0),g=vec3(0);float j=ns(p*vec2(.4,1.7))-.5;for(int i=0;i<5;i++){float f=float(i)-2.;vec2 s=vec2(p.x+j*(10.+uRain*8.)+rs.x*7.,uRoadY-D*1.5+f*(9.-4.*uRain)+rs.y*5.);r+=S(s);g+=G(s);}
   float pud=smoothstep(.44,.6,fbm(p*vec2(.055,.16)+7.));float wt=mix(.04+.26*n,.36+.42*pud,uRain)*(1.-.3*clamp(D/170.,0.,1.));vec3 d=raw*(1.-.26*uRain);d=mix(d,r/5.*mix(vec3(.86,.93,1.),vec3(.8,.84,1.),n),wt)+g/5.*wt*(.7+.5*n)+ring*vec3(.18,.2,.24);c=mix(c,d,k.g);e=mix(e,e+g/5.*wt*.35,k.g);}
  if(k.b>.01){float w=ns(vec2(p.x*.5+uT*3.,p.y*2.2-uT*2.))-.5;vec3 r=S(vec2(p.x+w*24.,170.+(p.y-600.)*.8));float gl=pow(ns(vec2(p.x*.9+uT*1.7,p.y*2.6)),7.)*2.4;c=mix(c,mix(raw,r,.62)+gl*mix(uGlow,vec3(.6,.7,.9),n)*(1.-.7*uRain)+ring*.3,k.b);}
 }o0=vec4(c,1);o1=vec4(e,1);o2=vec4(k,1);}`;
const F_BLUR=`#version 300 es
precision highp float;in vec2 q,p;in vec2 u;uniform sampler2D uA;uniform vec2 uStep;out vec4 o;void main(){vec2 z=vec2(u.x,1.-u.y);vec3 s=texture(uA,z).rgb*.16;for(int i=1;i<7;i++){float f=float(i);s+=(texture(uA,z+uStep*f).rgb+texture(uA,z-uStep*f).rgb)*(.14*exp(-f*f*.055));}o=vec4(s,1);}`;
const F_END=HEAD+`in vec2 q,p,u;uniform sampler2D uS,uB1,uB2;uniform float uRain;uniform vec4 uDry,uView;uniform vec3 uGrade;out vec4 o;
void main(){vec2 z=vec2(u.x,1.-u.y);vec3 c=texture(uS,z).rgb,b=texture(uB1,z).rgb*.55+texture(uB2,z).rgb*.75;float m=washAt(p),n=mix(uNA,uNB,m);
 if(uFx>.5){if(uRain>.01){float dry=step(1.,uDry.z)*smoothstep(uDry.x-8.,uDry.x+8.,p.x)*smoothstep(uDry.z+8.,uDry.z-8.,p.x)*smoothstep(uDry.y-8.,uDry.y+8.,p.y)*smoothstep(uDry.w+8.,uDry.w-8.,p.y),R=uRain*(1.-dry);c=mix(c,vec3(lum(c))*vec3(.84,.92,1.02),R*.3)*(1.-.08*R);
   float r=0.;for(int i=0;i<3;i++){float z=1.+float(i)*.7;vec2 g=vec2(p.x+p.y*.16,p.y)/vec2(26.*z,330.*z);g.y-=uT*(3.3-float(i)*.5);g.x+=float(i)*3.7;g.y+=ns(vec2(floor(g.x)*9.,float(i)*40.))*9.;vec2 f=fract(g);r+=step(.45,ns(vec2(floor(g.x)*23.,floor(g.y)*31.)))*smoothstep(.16,.02,abs(f.x-.5))*smoothstep(.0,.16,f.y)*smoothstep(.36,.2,f.y)*(.42-.08*float(i));}c=mix(c,mix(vec3(.98,.95,.9),vec3(.68,.76,.9),n),r*R*.75);}
  c+=b*(.3+c*1.2)*(1.-.75*smoothstep(.35,.95,c));c=mix(c,1.-exp(-c*1.35),smoothstep(.8,1.3,lum(c))*.6);
  if(uMix>0.&&uMix<1.){float e=m*(1.-m)*4.;c*=1.-e*.2;c+=e*vec3(.05,0,.03);}
  vec2 d=u-.5;c*=1.-dot(d,d)*mix(.16,.34,n);float gr=(ns(p*1.15)-.5)*.6+(ns(p*2.6+20.)-.5)*.4;c*=1.+gr*(.15-.07*lum(c));}
 o=vec4(c,1);}`;
const LOOKS={morning:{night:0,haze:[.93,.9,.78],water:[.13,.62,.7],glow:[1,.86,.5],spr:[1,1,1],cloud:[1,1,1]},jade:{night:0,haze:[.95,.88,.68],water:[.12,.66,.56],glow:[1,.82,.46],spr:[1,.98,.92],cloud:[1,.9,.84]},sunset:{night:0,haze:[1,.72,.5],water:[.9,.52,.44],glow:[1,.6,.3],spr:[1,.9,.84],cloud:[1,.8,.72]},night:{night:1,haze:[.2,.15,.28],water:[.1,.3,.4],glow:[.95,.88,.7],spr:[1,1,1],cloud:[1,1,1]}};
LOOKS.day=LOOKS.morning; // the game's own name for it
const chance=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)},ease=x=>x<.5?2*x*x:1-(2-2*x)**2/2;

// from: where the pictures come from (see files below).  R.set moves on to another area, so one connection to the graphics chip does for all of them.
function Stage(cv,area,from){
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.STILLS});if(!gl)return null;
 const R={fx:1,rain:0,fest:0,depth:1,cam:area?.start||1000,lean:[0,0],t:30,scale:1,look:null,ready:false},now={rain:0,fest:0,cam:R.cam,lean:[0,0],depth:1,mix:1};
 const taps=Array.from({length:6},()=>[0,0,-1,0]);let tapN=0;
 const prog=fs=>{const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)}gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));const U={};return {P,u:n=>U[n]??=gl.getUniformLocation(P,n)}};
 const PR={layer:prog(F_LAYER),spr:prog(F_SPR),light:prog(F_LIGHT),sky:prog(F_SKY),fog:prog(F_FOG),water:prog(F_WATER),blur:prog(F_BLUR),end:prog(F_END)};
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const bind=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)};
 const par=(w,mn)=>{for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mn||gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)};
 const upload=(im,mip)=>{const t=gl.createTexture();bind(7,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D);par(gl.CLAMP_TO_EDGE,mip?gl.LINEAR_MIPMAP_LINEAR:0);return t};
 {const g=Array.from({length:65536},(_,i)=>chance(i*1.37+.11)),N=new Uint8Array(262144),at=(x,y)=>g[((y+256)%256)*256+(x+256)%256];for(let y=0;y<256;y++)for(let x=0;x<256;x++){let s=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)s+=at(x+i,y+j)*(2-Math.abs(i))*(2-Math.abs(j));const k=(y*256+x)*4;N[k]=N[k+1]=N[k+2]=Math.max(0,Math.min(255,(s/16-.5)*1.9*255+128));N[k+3]=255}
  R.noise=gl.createTexture();bind(0,R.noise);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,N);gl.generateMipmap(gl.TEXTURE_2D);par(gl.REPEAT,gl.LINEAR_MIPMAP_LINEAR)}
 let L=null,SP=null,atlas=null,A=null,B=null,want='';const sets=new Map;
 const begin=f=>{const me=area;return R.load=Promise.all([f.layers(),f.parts(),f.sheet()]).then(([l,s,i])=>{if(area!==me)return;L=l;SP=s;if(atlas)gl.deleteTexture(atlas);atlas=upload(i,1);R.layers=L})};
 R.set=(a,f)=>{area=a;from=f;for(const x of sets.values())Object.values(x).forEach(t=>gl.deleteTexture(t));sets.clear();A=B=null;want='';R.ready=false;R.look=null;R.cam=now.cam=a.start||1000;begin(f)};if(area)begin(from);
 // Layers painted from edge to edge carry on past both ends as a mirror image, so a hard pull never shows where the paint stops.
 // loop: the other end of the layer instead, for one with writing at its edge
 const EXTRA_W=420,wide=l=>l.x<=-200&&l.x+l.w>=2100;
 // One set of paintings for each time of day, fetched when it's first asked for. Only the last two are kept.
 const fetchLook=async k=>{if(sets.has(k))return sets.get(k);const me=area,names=Object.keys(L);let done=0;const ims=await Promise.all(names.map(async n=>{const i=await from.layer(n,k);await i.decode?.().catch(()=>{});R.onload?.(++done,names.length);return i}));if(area!==me)return;const s={};names.forEach((n,i)=>{s[n]=upload(ims[i]);if(wide(L[n]))gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,L[n].loop?gl.REPEAT:gl.MIRRORED_REPEAT)});sets.set(k,s);return s};
 R.show=async(k,quick)=>{want=k;await R.load;const me=area,s=await fetchLook(k);if(want!==k||area!==me||!s)return;if(!B||quick){A=B=k;now.mix=1}else if(B!==k){A=B;B=k;now.mix=0}R.look=k;R.ready=true;for(const [n,x] of sets)if(n!==A&&n!==B){Object.values(x).forEach(t=>gl.deleteTexture(t));sets.delete(n)}return s};
 const fbo=(w,h,n)=>{const f=gl.createFramebuffer(),t=[];gl.bindFramebuffer(gl.FRAMEBUFFER,f);for(let i=0;i<n;i++){const x=gl.createTexture();bind(7,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);par(gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,x,0);t.push(x)}gl.drawBuffers(t.map((_,i)=>gl.COLOR_ATTACHMENT0+i));return {f,t,w,h}};
 let S1=null,S2=null,bl=null,view=[0,0,1,1];
 const size=()=>{const d=Math.min(devicePixelRatio||1,2)*R.scale,w=Math.max(2,Math.round(cv.clientWidth*d)),h=Math.max(2,Math.round(cv.clientHeight*d));if(S1&&cv.width===w&&cv.height===h)return;cv.width=w;cv.height=h;for(const x of [S1,S2,...(bl||[])])if(x){gl.deleteFramebuffer(x.f);x.t.forEach(t=>gl.deleteTexture(t))}S1=fbo(w,h,3);S2=fbo(w,h,3);const q=k=>fbo(Math.max(2,w/k|0),Math.max(2,h/k|0),1);bl=[q(4),q(4),q(12),q(12)]};
 // How far you can look: area.ends, or the usual [34,1966]. While a finger pulls past that (R.held) the picture gives a little, never more than GIVE, and then comes back.
 const GIVE=90;let aim=R.cam;
 const fit=()=>{const a=cv.clientWidth/cv.clientHeight||1;let h=R.tall||1090,w=h*a;if(w>1860){w=1860;h=w/a}const [e0,e1]=area.ends||[34,1966],lo=Math.min(e0+w/2,(e0+e1)/2),hi=Math.max(e1-w/2,(e0+e1)/2),c=Math.max(lo,Math.min(hi,R.cam)),d=R.cam-c;
  aim=R.held?c+Math.sign(d)*GIVE*(1-Math.exp(-Math.abs(d)/240)):R.cam=c;now.cam=Math.max(lo-GIVE,Math.min(hi+GIVE,now.cam));return [w,h]};
 const measure=()=>{const [w,h]=fit();view=[now.cam,(area.foot||1114)-h/2,w,h]};
 R.span=()=>view[2];R.toScene=(x,y)=>{const r=cv.getBoundingClientRect();return [view[0]+((x-r.left)/r.width-.5)*view[2],view[1]+((y-r.top)/r.height-.5)*view[3]]};
 // where a point on one of the layers is on the screen, for the name labels
 R.toScreen=(x,y,k)=>{const s=shift(k),r=cv.getBoundingClientRect();return [((x+s[0]-view[0])/view[2]+.5)*r.width,((y+s[1]-view[1])/view[3]+.5)*r.height]};
 // What you'd go into at this point of the screen: a place from area.doors, [place, left, top, right, bottom, layer] or something that gives one for this moment. The first that fits counts; one with no place is only in the way.
 R.door=(x,y)=>{if(!R.ready)return null;const [X,Y]=R.toScene(x,y);for(const o of area.doors||[]){const d=typeof o==='function'?o(R.t):o,s=shift(d[5]||0);if(X>=d[1]+s[0]&&X<=d[3]+s[0]&&Y>=d[2]+s[1]&&Y<=d[4]+s[1])return d[0]?d:null}return null};
 R.tap=(x,y)=>{taps[tapN++%6]=[x,y,0,1]};
 R.jump=()=>{fit();for(const k of ['rain','fest','depth'])now[k]=R[k];now.cam=aim;now.lean=[...R.lean];now.mix=1};
 // how far a layer slides: k is 1 for the sky, 0 for the ground you look at, below 0 for things nearer than that
 // The sky, and the sun in it, stays where it is however you look around: it only cancels the camera, and doesn't lean with the mouse
 const shift=k=>k===1?[now.cam-1000,0]:R.fx?[((now.cam-1000)*k+now.lean[0]*k*-34)*now.depth,now.lean[1]*k*-12*now.depth]:[0,0];
 const ID=[1,0,0,0,1,0,0,0,1];let P=null,K=0;
 const use=(p,box,k=0,M=ID)=>{P=p;gl.useProgram(p.P);const u=p.u;gl.uniform4f(u('uBox'),...box);gl.uniform4f(u('uView'),...view);gl.uniformMatrix3fv(u('uM'),false,M);const s=shift(k);gl.uniform2f(u('uShift'),s[0],s[1]);
  gl.uniform1i(u('uNoise'),0);gl.uniform1f(u('uT'),R.t);gl.uniform1f(u('uFx'),R.fx);gl.uniform1f(u('uMix'),now.mix);gl.uniform1f(u('uNA'),LOOKS[A].night);gl.uniform1f(u('uNB'),LOOKS[B].night);return u};
 const quad=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 const blend=(k)=>{const a=LOOKS[A][k],b=LOOKS[B][k],m=now.mix;return a.map((x,i)=>x*(1-m)+b[i]*m)};
 // ---- what a scene can ask for ----
 R.size=id=>SP[id];
 const g={R,get t(){return R.t},get night(){return LOOKS[A].night*(1-now.mix)+LOOKS[B].night*now.mix},get rain(){return R.fx?now.rain:0},get fest(){return R.fx?now.fest:0},
  layer(n){const l=L[n];if(!l||l.off)return;K=l.k;const X=wide(l)?EXTRA_W:0,u=use(PR.layer,[l.x-X,l.y,l.w+2*X,l.h],l.k);gl.uniform2f(u('uWide'),l.x,l.w);bind(1,sets.get(A)[n]);bind(2,sets.get(B)[n]);gl.uniform1i(u('uA'),1);gl.uniform1i(u('uB'),2);gl.uniform1f(u('uWins'),l.wins||0);gl.uniform1f(u('uRain'),g.rain);gl.uniform1f(u('uWet'),l.wet?1:0);gl.uniform1f(u('uShade'),l.solid||l.k>.3||l.k<-.2||l.indoors?0:1);gl.uniform1f(u('uAir'),l.air||0);gl.uniform3f(u('uHaze'),...blend('haze'));gl.uniform4f(u('uPond'),...(l.pond?[l.x-X,l.y,l.x+l.w+X,l.y+l.h]:[0,0,0,0]));gl.uniform4f(u('uRoad'),...(l.road||[0,0]),...(l.sign||[9e3,9e3]));gl.uniform2f(u('uLean'),...now.lean);
   const [G,H]=[0,1].map(i=>l.gold?.[i]||[0,0,0,1,1,1]);gl.uniform4f(u('uG1'),...G.slice(0,4));gl.uniform4f(u('uG2'),...H.slice(0,4));gl.uniform4f(u('uGk'),...G.slice(4),...H.slice(4));quad();
   if(l.palmsAt)for(const [x,y,s] of l.palmsAt)g.palm(x,y,s)},
  at(k){K=k},
  // draw one small picture with its own anchor at x, y. o: r turn (degrees), flip, op, sway, only (1 day, 2 night), hot, wave
  spr(id,x,y,s=1,o={}){const q=SP[id];if(!q)throw Error('no picture '+id);const [w,h,ax,ay,a,b,c,d]=q,r=(o.r||0)/57.2958,sx=s*(o.flip?-1:1)*(o.sx||1),sy=s*(o.sy||1),C=Math.cos(r),Z=Math.sin(r);let M=[C*sx,Z*sx,0,-Z*sy,C*sy,0,x,y,1];if(o.in)M=mul3(o.in,M);
   const u=use(PR.spr,[-ax,-ay,w,h],K,M);bind(1,atlas);gl.uniform1i(u('uA'),1);gl.uniform4f(u('uUV'),a,b,c,d);gl.uniform1f(u('uOp'),o.op??1);gl.uniform1f(u('uSway'),(o.sway||0)*R.fx);gl.uniform1f(u('uWave'),(o.wave||0)*R.fx);gl.uniform1f(u('uOnly'),o.only||0);gl.uniform1f(u('uHot'),o.hot||0);gl.uniform4f(u('uTint'),0,0,0,0);gl.uniform3f(u('uDay'),...(o.tint||blend('spr')));gl.uniform3f(u('uDark'),...(o.lit?[.96,.88,.8]:o.tint?[1,1,1]:[.6,.6,.78]));quad()},
  light(x,y,r,c,a=1,o={}){const h=o.h||r;const u=use(PR.light,[-r,-h,2*r,2*h],K,[1,0,0,0,1,0,x,y,1]);gl.uniform4f(u('uCol'),...c,a);gl.uniform1f(u('uKind'),0);gl.uniform1f(u('uAll'),Math.max(o.day||0,g.rain*.5));quad()},
  beam(x,y,dir,len=300,M){let m=[dir,0,0,0,1,0,x,y,1];const u=use(PR.light,[0,-34,len,90],K,M?mul3(M,m):m);gl.uniform4f(u('uCol'),1,.78,.42,.85);gl.uniform1f(u('uKind'),1);gl.uniform1f(u('uAll'),0);quad()},
  fog(y,h,op,k,speed=1.2){const s=shift(k);const u=use(PR.fog,[view[0]-view[2]/2-s[0],y-h*2,view[2],h*4],k);gl.uniform4f(u('uBand'),y+s[1],h,op*(1+g.rain*.7),0);const c=blend('haze');gl.uniform3f(u('uCol'),...c);gl.uniform3f(u('uColN'),.27,.24,.4);gl.uniform1f(u('uSpeed'),speed);quad()},
  sky(orb){g.layer('sky');const u=use(PR.sky,[-300,-200,2600,900],1);gl.uniform4f(u('uOrb'),...orb,0);gl.uniform1f(u('uRain'),now.rain);gl.uniform1f(u('uLow'),area.stars||330);gl.uniform3f(u('uGlow'),...blend('glow'));if(R.fx)quad()},
  clouds(l,k){K=k;const c=blend('cloud');l.forEach(([x,y,s,i,v],j)=>{const X=((x+R.t*v)%2900+2900)%2900-450;for(const [n,o] of [['d',1],['n',2]])g.spr(`cloud${i}${n}`,X,y+Math.sin(R.t*.2+j)*4,s,{only:o,tint:n==='d'?c:[1,1,1],flip:j%2})})},
  palm(x,y,s){const T=R.t,b=R.fx*(.6+.4*Math.sin(T*.35+x*.01)+g.rain*1.6);for(let i=0;i<4;i++)g.spr('frond'+i,x,y-262*s,s,{r:b*(Math.sin(T*1.5+x+i*1.3)*1.5+Math.sin(T*2.7+i*2.1)*.7)*(i%2?1:-1)})},
  // things that travel: legs swing with the ground they cover, wheels turn with it
  // a thin painted line from one point to another
  thread(x0,y0,x1,y1,w=1.6,o={}){const d=Math.hypot(x1-x0,y1-y0);g.spr('px',x0,y0,1,{...o,r:Math.atan2(y1-y0,x1-x0)*57.2958,sx:d,sy:w})},
  walker(id,x,y,s,dir,o={}){const st=o.st||34,a=o.still?0:Math.sin(x/st*Math.PI/1)*20,M=mul3([dir*s,0,0,0,s,0,x,y-(o.still?0:Math.abs(Math.cos(x/st*Math.PI))*2.4),1],ID);g.spr(id+'l',2,-98,1,{in:M,r:-a});g.spr(id+'l',2,-98,1,{in:M,r:a});g.spr(id,0,0,1,{in:M});g.spr(id+'a',-4,-172,1,{in:M,r:-a*1.1})},
  rig(x,y,s,dir,parts,o={}){const bob=o.bob?Math.sin(R.t*17+x*.001)*o.bob*R.fx:0,M=[dir*s,0,0,0,s*(o.mirror?-.8:1),0,x,y+bob,1];for(const p of parts){if(typeof p==='function'){p(M);continue}const [id,a,b,k=1,q={}]=p;g.spr(id,a,b,k,{in:M,...q,...(o.op?{op:o.op}:{})})}},
  roll:(x,r)=>x/r*57.2958,
  water(){post()},
  birds(x,y,n,s=.5){for(let i=0;i<n;i++){const X=x+i*62*s*1.6,Y=y+(i%2)*30*s*1.6+Math.sin(R.t*.9+i)*5,f=Math.sin(R.t*7+i*1.7);g.spr('zwing',X+4,Y-2,s,{sy:f*.9+.12});g.spr('zbirdb',X,Y,s)}},
  lanterns(n,y1,x0,x1,z0=.22,z1=.62){if(g.fest<.01)return;for(let i=0;i<n;i++){const h=chance(i+1),z=z0+z1*i/n,y=1-(R.t*(.01+.012*z)+h*3.7)%1,Y=y*(y1+160)-160,X=x0+chance(i+31)*(x1-x0)+Math.sin(R.t*.3+i*2)*24,op=g.fest*Math.min(1,Math.max(0,(y1-Y)/170));g.spr(i%3===1?'lant2':'lant1',X,Y,z*1.5,{r:Math.sin(R.t*.8+i)*4,op,hot:1});g.light(X,Y,z*110,[1,.52,.18],.5*op)}},
  floats(n,y0,y1){if(g.fest<.01)return;const l=Array.from({length:n},(_,i)=>[((i*293+140+R.t*(7+(i%3)*3))%2300)-150,y0+chance(i+5)*(y1-y0),i]).sort((a,b)=>a[1]-b[1]);for(const [x,y,i] of l){const s=(.42+.4*(y-y0)/(y1-y0)),Y=y+Math.sin(R.t*1.2+i)*2;g.spr('float',x,Y,s,{op:g.fest,hot:.8});const f=.8+.2*Math.sin(R.t*9+i*4);g.light(x,Y-40*s,130*s,[1,.56,.2],.8*f*g.fest,{day:.2});g.light(x,Y+16,40*s,[1,.5,.15],.7*f*g.fest,{h:60*s,day:.1})}},
  flies(n,x0,x1,y0,y1){if(g.night<.02)return;for(let i=0;i<n;i++){const X=x0+chance(i+11)*(x1-x0)+Math.sin(R.t*.5+i*2)*30,Y=y0+chance(i+41)*(y1-y0)+Math.sin(R.t*.8+i*3)*18,b=Math.max(0,Math.sin(R.t*(1+chance(i)*.9)+i*5));g.light(X,Y,26,[.95,.95,.35],b*.9);g.light(X,Y,7,[1,1,.6],b*2)}},
  steam(x,y,s,i=0){for(let j=0;j<2;j++){const f=(R.t*.28+i*.37+j*.5)%1;g.spr('zsteam',x+Math.sin(R.t+i+j*3)*5,y-f*52*s,s*(.6+f*.7),{op:Math.sin(f*3.14)*.7})}}
 };
 const mul3=(a,b)=>{const o=[];for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o};
 const over=()=>gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const target=x=>{gl.bindFramebuffer(gl.FRAMEBUFFER,x?x.f:null);gl.viewport(0,0,x?x.w:cv.width,x?x.h:cv.height)};
 const full=()=>[view[0]-view[2]/2,view[1]-view[3]/2,view[2],view[3]];
 function post(){gl.disable(gl.BLEND);target(S2);const u=use(PR.water,full());S1.t.forEach((t,i)=>bind(1+i,t));['uS','uE','uK'].forEach((n,i)=>gl.uniform1i(u(n),1+i));gl.uniform4fv(u('uTap'),taps.flat());const s=shift(1);gl.uniform4f(u('uOrb'),area.orb[0]+s[0],area.orb[1],area.orb[2],0);gl.uniform1f(u('uLine'),area.line||1e4);gl.uniform1f(u('uKind'),area.pool?2:1);gl.uniform1f(u('uRoadY'),area.roadY||1e4);gl.uniform1f(u('uRain'),g.rain);gl.uniform3f(u('uWater'),...blend('water'));gl.uniform3f(u('uGlow'),...blend('glow'));gl.uniform2f(u('uShift'),0,0);quad();gl.enable(gl.BLEND)}
 R.draw=dt=>{if(!R.ready||gl.isContextLost())return;if(!R.still)R.t+=dt;const e=k=>1-Math.exp(-dt*k);size();fit();now.cam+=(aim-now.cam)*e(7);measure();
  now.rain+=(R.rain-now.rain)*e(1.6);now.fest+=(R.fest-now.fest)*e(1.8);now.depth+=(R.depth-now.depth)*e(4);for(const i of [0,1])now.lean[i]+=(R.lean[i]-now.lean[i])*e(4);if(now.mix<1)now.mix=Math.min(1,now.mix+dt*(R.calm?9:.95));for(const t of taps)if(t[2]>=0&&(t[2]+=dt)>4)t[2]=-1;
  bind(0,R.noise);target(S1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);over();area.draw(g);gl.disable(gl.BLEND);
  const blur=(from,to,x,y)=>{target(to);const u=use(PR.blur,full());bind(1,from);gl.uniform1i(u('uA'),1);gl.uniform2f(u('uStep'),x/to.w,y/to.h);gl.uniform2f(u('uShift'),0,0);quad()};
  if(R.fx){blur(S2.t[1],bl[0],1.2,0);blur(bl[0].t[0],bl[1],0,1.2);blur(bl[1].t[0],bl[2],1.3,0);blur(bl[2].t[0],bl[3],0,1.3)}
  target(null);const u=use(PR.end,full());bind(1,S2.t[0]);bind(2,bl[1].t[0]);bind(3,bl[3].t[0]);gl.uniform1i(u('uS'),1);gl.uniform1i(u('uB1'),2);gl.uniform1i(u('uB2'),3);gl.uniform1f(u('uRain'),g.rain);gl.uniform4f(u('uDry'),...(area.dry||[0,0,0,0]));gl.uniform2f(u('uShift'),0,0);quad()};
 R.err=()=>gl.getError();return R}
// Pictures kept as separate files in one folder, as on the prototype pages
const files=base=>{const image=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(Error(u));i.src=base+u}),json=u=>fetch(base+u).then(r=>r.json());return {layers:()=>json('layers.json'),parts:()=>json('atlas.json'),sheet:()=>image('atlas.webp'),layer:(n,k)=>image(`${n}-${k}.webp`)}};
// Timetables: [seconds, where, facing]. Gives where something is now, and whether it's moving.
const when=(T,t,smooth)=>{const D=T.D;t=((t+(T.t0||0))%D+D)%D;const a=T.at;let i=1;while(i<a.length-1&&a[i][0]<=t)i++;const [t0,v0]=a[i-1],[t1,v1,d]=a[i],k=t1>t0?Math.min(1,(t-t0)/(t1-t0)):1;return {x:v0+(v1-v0)*(smooth?ease(k):k),dir:a[i][2]??d??1,still:v0===v1,k:t}};
