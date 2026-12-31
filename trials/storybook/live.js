/* Page 1, painted in front of the reader and then moving. Positions are in the background picture's own pixels (2200 × 1228).
   Order: washes (quick), things that grow, Mum, the calf (slow: outline, then colour), the words. */
const W=2200,H=1228,c=document.getElementById('c'),x=c.getContext('2d'),btn=document.getElementById('paint');
const make=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
const scene=make(W,H),s=scene.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAMES=['plate-morning','calf','calf-blink','mother-in-mud','mud-pool','palm','grass1','grass2','grass3','grass4','calf-line','mother-in-mud-line'],A={};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
let rand=7;const R=()=>(rand=(rand*16807)%2147483647)/2147483647;
/* a wet, ragged dab */
function dab(g,x,y,r,a){g.fillStyle=`rgba(0,0,0,${a})`;g.beginPath();for(let i=0;i<=11;i++){const an=i/11*6.283,q=r*(.72+R()*.56);i?g.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q):g.moveTo(x+q,y)}g.fill()}
/* something that appears dab by dab: the mask only ever gains paint */
function painted(w,h,points,radius,from,dur){return{w,h,points,radius,from,dur,done:0,mask:make(w,h),out:make(w,h)}}
function show(p,img,t){const g=p.out.getContext('2d');g.clearRect(0,0,p.w,p.h);if(t<p.from)return null;if(t>p.from+p.dur+.7)return img;
 const m=p.mask.getContext('2d'),n=p.points.length,upto=Math.ceil(clamp((t-p.from)/p.dur)*n);
 for(let i=Math.max(0,p.done-14);i<upto;i++){const [x,y]=p.points[i];dab(m,x*p.w,y*p.h,p.radius*p.w*(.7+R()*.5),i<p.done?.07:.34)}p.done=upto;
 if(t>p.from+p.dur){m.fillStyle=`rgba(0,0,0,.12)`;m.fillRect(0,0,p.w,p.h)}
 g.drawImage(img,0,0,p.w,p.h);g.globalCompositeOperation='destination-in';g.drawImage(p.mask,0,0);g.globalCompositeOperation='source-over';return p.out}
/* the background in three depths, each a soft-topped slice of the same painting */
function slice(top,feather){const c=make(W,H),g=c.getContext('2d');g.drawImage(A['plate-morning'],0,0,W,H);if(top){const f=g.createLinearGradient(0,top,0,top+feather);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'#000');g.globalCompositeOperation='destination-in';g.fillStyle=f;g.fillRect(0,0,W,H)}return c}
/* washes go on in loose sideways sweeps */
function sweeps(y0,y1,step){const p=[];for(let y=y0,row=0;y<y1;y+=step,row++){const n=16;for(let i=0;i<=n;i++){const u=row%2?1-i/n:i/n;p.push([u+(R()-.5)*.05,(y+Math.sin(u*5+row)*30+(R()-.5)*40)/H])}}return p}
let ART;
function setup(){rand=7;const S2=(n,from,dur,line)=>{const i=A[n],sd=SEEDS[n];return painted(i.width,i.height,sd.p,sd.r*(line?.8:1.25),from,dur)};
 ART={sky:[slice(0,0),painted(W,H,sweeps(60,600,120),.075,0,.9)],hills:[slice(430,90),painted(W,H,sweeps(470,780,110),.06,.55,.8)],meadow:[slice(700,90),painted(W,H,sweeps(760,1220,120),.075,1,.8)],
  mumLine:S2('mother-in-mud',3.2,.9,true),mum:S2('mother-in-mud',3.9,1.1),calfLine:S2('calf',5,2,true),calf:S2('calf',6.6,2.4)}}
/* depth: a slow push towards the ground; nearer things grow more */
let cam=0;function depth(z,fn){const k=1+cam*z;s.save();s.translate(1300,900);s.scale(k,k);s.translate(-1300,-900);fn();s.restore()}
/* a picture standing on (cx, base), h tall; lean bends the top and leaves the foot where it is */
function put(n,cx,base,h,{lean=0,sy=1,flip=false,img}={}){const i=img||A[n],w=h*i.width/i.height;s.save();s.translate(cx,base);s.transform(flip?-1:1,0,lean,sy,0,0);s.drawImage(i,-w/2,-h,w,h);s.restore()}
/* a clump is three tufts overlapped, so it reads as growing there */
const grass=(k,cx,base,h,t,flip,from=2)=>{const up=ease((t-from-(cx%97)/97*.6)/.9);if(!up)return;h*=.25+.75*up;s.globalAlpha=clamp(up*2.5);for(const [dk,dx,dh,dy] of [[1,-.28,.72,-.05],[2,.3,.8,-.03],[0,0,1,0]]){const px=cx+dx*h;put('grass'+((k-1+dk)%4+1),px,base+dy*h,h*dh,{lean:(Math.sin(t*1.5+px*.011)*.05+Math.sin(t*.55+px*.004)*.035),flip:dk===1?!flip:flip})}s.globalAlpha=1};
let nextBlink=2,blinkUntil=0,hop=-9;
function draw(t){
 cam=still?0:ease(t/11)*.05;
 s.clearRect(0,0,W,H);s.fillStyle='#faf1e8';s.fillRect(0,0,W,H);
 const wash=(k,z)=>{const [img,p]=ART[k],o=show(p,img,t);if(o)depth(z,()=>s.drawImage(o,0,0))};
 wash('sky',0);
 /* sun */
 depth(.1,()=>{const up=ease((t-.7)/1.6),p=1+Math.sin(t*.9)*.07,y=300+(1-up)*90;s.globalAlpha=up;const g=s.createRadialGradient(1580,y,30,1580,y,190*p);g.addColorStop(0,'rgba(255,214,140,.65)');g.addColorStop(1,'rgba(255,224,160,0)');s.fillStyle=g;s.fillRect(1340,y-240,480,480);
  s.fillStyle='rgba(244,170,100,.82)';s.beginPath();s.arc(1580,y,44,0,7);s.fill();s.globalAlpha=1});
 wash('hills',.3);
 depth(.4,()=>{for(const [cx,b,h,k] of [[255,665,290,0],[1885,685,370,2],[2000,690,400,4]]){const up=ease((t-1.5-k*.12)/1.1);if(up){s.globalAlpha=clamp(up*2);put('palm',cx,b,h*(.3+.7*up),{lean:Math.sin(t*.7+k)*.018});s.globalAlpha=1}}});
 wash('meadow',.7);
 /* mud, then Mum low in it */
 depth(.65,()=>{const pool=ease((t-2)/1);if(pool){const pw=600*(.6+.4*pool),ph=pw*A['mud-pool'].height/A['mud-pool'].width;s.globalAlpha=.85*pool;s.drawImage(A['mud-pool'],540-pw/2,715+(600*A['mud-pool'].height/A['mud-pool'].width-ph)/2,pw,ph);s.globalAlpha=1}
  const mum=A['mother-in-mud'],mw=290,mh=mw*mum.height/mum.width,rise=t>5?Math.sin(t*1.1)*3:0;
  s.save();s.beginPath();s.rect(0,0,W,822);s.clip();const y=822-mh*.93+rise;
  const col=show(ART.mum,mum,t),ln=show(ART.mumLine,A['mother-in-mud-line'],t);if(ln&&t<5.4){s.globalAlpha=1-clamp((t-4.6)/.8);s.drawImage(ln,420,y,mw,mh);s.globalAlpha=1}if(col)s.drawImage(col,420,y,mw,mh);s.restore();
  if(t>4.8){s.strokeStyle='rgba(255,246,228,.6)';s.lineWidth=3;s.lineCap='round';
   for(let i=0;i<3;i++){const q=(t*.22+i/3)%1;s.globalAlpha=(1-q)*clamp(t-4.8);s.beginPath();s.ellipse(565,824,120+q*130,9+q*24,0,.1,3.04);s.stroke()}s.globalAlpha=1}
  grass(2,430,852,135,t,false,2.2);grass(4,500,872,85,t,true,2.4);grass(1,745,866,100,t,false,2.3);grass(4,340,848,100,t,false,2.5)});
 /* calf */
 depth(1,()=>{const k=t-hop,jump=k<.6&&k>0?Math.sin(k/.6*Math.PI)*45:0,alive=ease((t-9.2)/1);
  s.fillStyle=`rgba(90,100,50,${.18*ease((t-6.6)/2)})`;s.beginPath();s.ellipse(1500,1085,250-jump,22,0,0,7);s.fill();
  if(t>nextBlink){blinkUntil=t+.16;nextBlink=t+2.4+R()*3}
  const sy=1+(still?0:Math.sin(t*1.9)*.007*alive),name=t<blinkUntil&&t>9?'calf-blink':'calf';
  const col=show(ART.calf,A[name],t),ln=show(ART.calfLine,A['calf-line'],t);
  if(ln&&t<9.4)  {s.globalAlpha=1-clamp((t-8.6)/.8);put('calf',1485,1100-jump,560,{sy,img:ln});s.globalAlpha=1}
  if(col)put('calf',1485,1100-jump,560,{sy,img:col})});
 depth(1.5,()=>{for(const [k2,cx,b,h,f] of [[2,1290,1125,120],[4,1420,1135,85,true],[1,1590,1128,110],[4,1700,1110,95],[3,170,1190,270],[2,330,1200,200,true],[4,2040,1185,260],[3,1900,1200,180,true],[1,820,1195,110],[2,1060,1205,90]])grass(k2,cx,b,h,t,f,2.4)});
 s.font='500 62px Mali, cursive';s.fillStyle='#33251c';s.textBaseline='top';
 for(const [txt,y,at] of [['Dtùen láew',150,9.3],['Mâe yùu nǎi',245,10.1]]){s.globalAlpha=ease((t-at)/.7);s.fillText(txt,190,y)}s.globalAlpha=1}
/* the page paints itself on arrival; a tap while it is painting finishes it */
let start=null;const DONE=11.5,now=()=>performance.now()/1000;
function replay(){setup();start=now();hop=-9;nextBlink=9.5;blinkUntil=0}
function frame(){const t=now()-start,dpr=Math.min(2,devicePixelRatio||1),vw=c.clientWidth,vh=c.clientHeight;
 if(c.width!==Math.round(vw*dpr)||c.height!==Math.round(vh*dpr)){c.width=Math.round(vw*dpr);c.height=Math.round(vh*dpr)}
 draw(t);
 const k=Math.min(c.width/W,c.height/H);x.setTransform(1,0,0,1,0,0);x.fillStyle='#faf1e8';x.fillRect(0,0,c.width,c.height);x.drawImage(scene,(c.width-W*k)/2,(c.height-H*k)/2,W*k,H*k);
 requestAnimationFrame(frame)}
let hide;const wake=()=>{btn.classList.remove('away');clearTimeout(hide);hide=setTimeout(()=>{btn.classList.add('away');btn.blur()},2500)};
btn.onclick=replay;
c.addEventListener('pointerdown',()=>{wake();const t=now()-start;if(t<DONE){start=now()-DONE;return}hop=t;blinkUntil=t+.3});
Promise.all(NAMES.map(n=>new Promise((ok,no)=>{const i=new Image;i.onload=ok;i.onerror=()=>no(n);i.src=`art/${n}.webp`;A[n]=i}))).then(()=>document.fonts.load('500 62px Mali').catch(()=>{})).then(()=>{if(still){setup();start=now()-60}else replay();wake();document.body.dataset.ready=1;requestAnimationFrame(frame)});
