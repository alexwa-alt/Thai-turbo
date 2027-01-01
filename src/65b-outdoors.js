/* ---------- light and weather outdoors ---------- */
// The same idea for the places outside (src/65-rooms.js has the rooms). Their paintings already have the right sky, so this only adds to them, on a see-through layer:
// pools of light after dark, rays from the sun, rain with rings and reflections in the puddles, gold leaf that glints, fireflies.
// y: where the ground starts. pools: puddles as [x, y, half as wide]. glow: lights at night, as in LITROOM. gold: a box with gold leaf in it. roof: it only rains inside this box. shine: how much the floor reflects.
const LITOUT={
 farm:{y:800,sun:[1540,172],pools:[[210,1062,150],[1130,1096,120],[1700,1098,150]],glow:[[690,560,230,1,.62,.28,.9,0],[1735,650,300,1,.66,.34,.9,0]],gold:[850,240,260,270],fly:1},
 market:{y:845,sun:[1720,150],pools:[[330,1072,190],[1150,1090,150],[1690,1030,150]],glow:[[330,540,420,1,.68,.36,1,0],[1080,540,420,1,.68,.36,1,0],[1540,540,260,1,.68,.36,.9,0]]},
 temple:{y:760,dim:1,sun:[1720,150],pools:[[1010,1098,120],[1350,1080,150],[1690,1100,120]],glow:[[925,350,430,1,.46,.22,.8,1.3],[985,660,220,1,.7,.36,.9,3.1],[430,930,190,1,.62,.3,.8,5.3],[1590,590,260,1,.56,.36,.5,0],[310,640,300,1,.76,.36,.5,0]],gold:[180,230,280,440],petal:1},
 taxi:{y:760,sun:[1720,150],pools:[[420,1096,190],[1210,1092,170],[1780,1060,130]],glow:[[230,620,300,1,.72,.4,.8,0],[720,620,300,1,.72,.4,.8,0],[1190,620,300,1,.72,.4,.8,0],[1470,560,300,.75,.9,1,.7,0],[1145,495,170,.3,1,.5,.6,0],[760,965,260,1,.86,.6,.8,0],[1060,950,230,1,.86,.6,.7,0]]},
 bts:{y:820,sun:[330,190],roof:[0,90,1770,730],shine:1,glow:[[1070,730,330,1,.9,.7,.8,0],[1310,560,430,1,.7,.42,.9,0],[840,170,220,.4,1,.6,.5,0],[640,860,250,.55,.8,1,.7,0],[210,780,330,1,.8,.56,.6,0]]},
 vans:{y:900,sun:[300,230],roof:[0,90,1290,720],shine:.6,glow:[[610,150,460,1,.7,.4,.7,0],[1660,560,420,1,.7,.4,.9,0],[860,310,300,1,.66,.36,.5,0],[1400,900,260,1,.7,.42,.7,0],[300,900,460,1,.76,.5,.6,0]]},
 roadside:{y:830,sun:[1200,170],pools:[[330,1098,180],[1120,1096,150],[1690,1090,120]],glow:[[300,600,420,.86,.95,1,.9,0],[1545,650,300,1,.66,.34,.9,0],[1880,740,330,1,.72,.42,.9,0]],fly:1},
 guest:{y:830,sun:[1500,180],pools:[[290,1096,150],[960,1096,130],[1730,1090,120]],glow:[[290,650,330,1,.7,.38,.9,0],[1288,960,470,1,.5,.18,1.1,6.3],[830,960,230,1,.86,.56,.8,0],[830,560,280,1,.62,.4,.5,0]],fly:1}};
const LITOUT_FS=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D uPic,uCut;uniform vec4 uL[8],uGold,uRoof;uniform vec3 uLC[8],uFeet[16],uPool[4],uSunC;uniform vec2 uSun;uniform float uT,uNight,uRain,uGround,uDim,uShine,uFly,uPetal;
float h1(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 pic(vec2 q,float l){return textureLod(uPic,clamp(q/vec2(2000,1120),.001,.999),l).rgb;}
float box(vec4 b){vec2 u=(p-b.xy)/max(b.zw,1.);return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
void main(){vec3 base=pic(p,0.),lit=base*pow(clamp(1.1-max(base.r,max(base.g,base.b)),0.,1.),.8),add=vec3(0); // lit: how much more light a colour can take before it turns white
 float dark=0.;vec3 veil=vec3(0);float g=smoothstep(uGround-6.,uGround+14.,p.y);
 // night: a little light everywhere, except where it should stay dim, and pools round the lamps
 add+=(lit*.5+vec3(.05,.045,.06)*g)*uNight*(1.-uDim);
 for(int i=0;i<8;i++){vec4 l=uL[i];if(l.w<=0.)continue;vec2 d=(p-l.xy)*vec2(1,mix(1.,1.9,g));float r=dot(d,d)/(l.z*l.z);add+=(lit*1.15+.03)*uLC[i]*l.w/(1.+2.6*r+2.5*r*r);d.y=p.y-l.y;add+=uLC[i]*l.w*exp(-dot(d,d)/(l.z*l.z*.1))*.12;
  if(g>0.){float x=(p.x+(ns(vec2(p.x*.05,p.y*.16+uT*.1))-.5)*26.-l.x)/(l.z*.2);add+=uLC[i]*l.w*exp(-x*x)*exp(-(p.y-uGround)/210.)*g*.16*max(uShine,uRain);}}
 // sun: soft rays, turning very slowly
 vec2 s=p-uSun;float a=atan(s.y,s.x),r=length(s),ray=ns(vec2(a*7.+uT*.03,1.))*ns(vec2(a*13.-uT*.02,5.));add+=uSunC*(ray*.95*exp(-r/620.)+.2*exp(-r/260.))*(1.-uRain)*smoothstep(1000.,650.,p.y);
 for(int i=0;i<16;i++){vec3 f=uFeet[i];if(f.z<=0.)break;vec2 d=(p-f.xy)/vec2(f.z,18.);dark=max(dark,.34*exp(-dot(d,d)*1.6));}
 if(uShine>0.&&g>0.){vec3 k=pic(vec2(p.x+(ns(vec2(p.y*.09,uT*.2))-.5)*10.,2.*uGround-p.y-40.),3.2);float m=uShine*.2*exp(-(p.y-uGround)/120.)*g;veil+=k*m;dark=max(dark,m);}
 if(uGold.z>0.){float b=box(uGold)*smoothstep(.1,.3,base.r-base.b)*smoothstep(.35,.5,base.r);vec2 c=floor(p/7.);float t=h1(c),w=sin(p.x*.02+p.y*.012-uT*.7);add+=vec3(1.,.82,.42)*b*(pow(max(w,0.),9.)*.3+step(.93,t)*pow(max(sin(uT*1.3+t*300.),0.),14.)*.7);}
 if(uRain>0.){float in1=uRoof.z>0.?box(uRoof)*(1.-texture(uCut,p/vec2(2000,1120)).a):1.;float open=uRoof.z>0.?0.:1.;
  float v=.2*uRain*(uRoof.z>0.?in1:1.);veil+=vec3(.36,.42,.48)*mix(1.,.3,uNight)*v;dark=1.-(1.-dark)*(1.-v);
  for(int i=0;i<4;i++){vec3 q=uPool[i];if(q.z<=0.)continue;vec2 d=(p-q.xy)/vec2(q.z,q.z*.17);float e=length(d)+(ns(p*.018+q.xy)-.5)*.6,m=smoothstep(1.,.86,e)*uRain;if(m<=0.)continue;
   float ring=0.;for(int j=0;j<2;j++){vec2 z=p/vec2(64.,24.)+float(j)*vec2(.5,.37),id=floor(z),f=fract(z)-.5;float t=fract(uT*.8+h1(id+float(j)*7.)),R=length(f-(vec2(h1(id+2.),h1(id+5.))-.5)*.4);ring+=smoothstep(.07,0.,abs(R-t*.45))*(1.-t);}
   vec3 k=pic(vec2(p.x+(ns(vec2(p.y*.2,uT))-.5)*12.+ring*8.,2.*q.y-p.y*1.-q.z*.9-(p.y-q.y)*6.),2.)*mix(.95,1.5,uNight)+vec3(.05,.07,.09)+ring*.16;float al=m*.72;veil=mix(veil,k*al,m)+(1.-m)*0.;dark=mix(dark,al,m);add*=1.-m*.5;}
  for(int i=0;i<3;i++){float z=1.+float(i)*.55;vec2 q=vec2(p.x+p.y*.12,p.y)/vec2(26.*z,210.*z);q.y-=uT*(3.4-.5*float(i));float c=floor(q.x);q.y+=h1(vec2(c,float(i)))*9.;float n=h1(vec2(c,floor(q.y)+float(i)*3.)),x=abs(fract(q.x)-.5),y=fract(q.y);add+=vec3(.75,.85,.95)*step(.45,n)*smoothstep(.1/z+.02*z,0.,x)*smoothstep(0.,.35,y)*smoothstep(.62,.4,y)*mix(.34,.24,uNight)*uRain*in1;}
  if(open>0.&&g>0.){vec2 z=p/vec2(46.,26.),id=floor(z),f=fract(z)-.5;float t=fract(uT*1.7+h1(id)*5.),n=h1(id+floor(uT*1.7+h1(id)*5.));add+=vec3(.7,.8,.9)*step(.8,n)*smoothstep(.1,0.,abs(length(f*vec2(1.,1.4))-t*.3))*(1.-t)*.3*uRain*g;}}
 if(uFly>0.&&uNight>.5&&uRain<.5)for(int i=0;i<2;i++){vec2 z=p/(150.+60.*float(i))+vec2(sin(uT*.21+float(i)*2.),cos(uT*.17+float(i)))*.35,id=floor(z),f=fract(z)-.5;f-=(vec2(h1(id),h1(id+3.))-.5)*.6+.06*vec2(sin(uT*.9+h1(id)*9.),cos(uT*.7+h1(id+1.)*9.));float b=max(sin(uT*.8+h1(id+8.)*30.),0.);add+=vec3(.85,1.,.4)*step(.45,h1(id+5.))*b*(exp(-dot(f,f)*2600.)+.3*exp(-dot(f,f)*260.))*smoothstep(520.,640.,p.y);}
 if(uPetal>0.&&uRain<.5)for(int i=0;i<2;i++){vec2 z=p/(210.+80.*float(i));z.y-=uT*(.07+.02*float(i));z.x+=sin(uT*.4+floor(z.y)*2.)*.12;vec2 id=floor(z),f=fract(z)-.5-(vec2(h1(id),h1(id+3.))-.5)*.6;float t=uT*.9+h1(id)*20.;f*=mat2(cos(t),sin(t),-sin(t),cos(t));f.y*=2.+sin(t*1.3);float m=smoothstep(.05,.04,length(f))*step(.6,h1(id+5.))*.85;veil=mix(veil,vec3(.98,.9,.86)*mix(1.,.6,uNight)*m,m);dark=max(dark,m);}
 vec3 c=veil+add*(1.-dark*.5);o=vec4(min(c,vec3(1.)),clamp(dark,0.,1.));}`;
function litOutDraw(K,dt,now){const {gl,room}=K,X=LITOUT[room],l=litLook();if(!K.size())return;K.t+=dt;const q=now?1:Math.min(1,dt*3),n=l==='night'?1:l==='sunset'?.22:0;K.rain=litMix(K.rain||0,sky.rain?1:0,q);const U=K.use('out');
 for(const [k,v] of [['uT',K.t%3600],['uNight',n],['uRain',K.rain],['uGround',X.y],['uDim',X.dim?1:0],['uShine',X.shine||0],['uFly',X.fly?1:0],['uPetal',X.petal?1:0]])gl.uniform1f(U(k),v);
 gl.uniform2fv(U('uSun'),X.sun);gl.uniform3fv(U('uSunC'),{day:[.34,.3,.2],jade:[.26,.27,.14],sunset:[.4,.22,.1],night:[.05,.07,.13]}[l]||[0,0,0]);gl.uniform4fv(U('uGold'),X.gold||[0,0,0,0]);gl.uniform4fv(U('uRoof'),X.roof||[0,0,0,0]);
 const a=[],c=[];for(const [x,y,s,r,g,b,on,f] of X.glow){a.push(x,y,s,on*n*(X.dim?.8:1)*(f?.88+.12*Math.sin(K.t*f+x)+.08*Math.sin(K.t*f*2.7+y):1));c.push(r,g,b)}while(a.length<32){a.push(0,0,1,0);c.push(0,0,0)}gl.uniform4fv(U('uL'),a);gl.uniform3fv(U('uLC'),c);
 const m=(X.pools||[]).flat();while(m.length<12)m.push(0,0,0);gl.uniform3fv(U('uPool'),m);const f=PLACED[place]?litFeet(place).filter(x=>x[2]>0&&x[1]>X.y).flat():[];while(f.length<48)f.push(0,0,0);gl.uniform3fv(U('uFeet'),f);K.paint()}
