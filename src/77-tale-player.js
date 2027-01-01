/* ---------- the Tales player: a storybook painted on a canvas. Ported from trials/storybook/play.js, whose look was approved: don't restyle it ---------- */
/* Positions are in the background pictures' own pixels (2200 × 1228); x = centre, b = foot, h = height. Each page paints itself, then lives.
   Pages are joined by: a trot (the world slides past), dusk washing over, a push into the mud, a splash. The pages' staging below belongs to story 1A2;
   a second story will need its own, so move PAGES, PIECES and LINED beside its words then. */
const tlSideways=matchMedia('(orientation:portrait) and (max-width:700px)');
const tlFull=el=>{try{if(!document.fullscreenElement)el.requestFullscreen?.().then(()=>window.screen.orientation?.lock?.('landscape')).catch(()=>{})}catch{}};
// The order each outlined picture paints itself in comes with the pictures, and is fetched with them
let tlSeedJob;const tlSeeds=art=>tlSeedJob??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=art+'seeds.js';s.onload=ok;s.onerror=()=>{tlSeedJob=null;s.remove();no(new Error('seeds'))};document.head.append(s)});
/* root: the dialog. book: MORE.tales.books[id]. at: the page to open on. onPage(i): told whenever the page changes */
function tlPlayer(root,book,at,onPage){
const view=root.querySelector('.tale-view'),c=view.querySelector('canvas'),x=c.getContext('2d'),bar=view.querySelector('.tale-bar'),btn=n=>view.querySelector(`[data-tale="${n}"]`);
let above=tlAboveCan()&&!S.set.talehide;
const W=2200,H=1228,PAPER='#faf1e8',INK='#33251c',FONT='Mali, cursive',A={},still=matchMedia('(prefers-reduced-motion:reduce)').matches||!!S.set.still;
const PIECES=['plate-morning','plate-pond','plate-road','plate-dusk','plate-evening','calf','calf-blink','calf-lie','calf-call','calf-mud','calf-walk','calf-walk2','mother-in-mud','mum-happy','mud-pool','palm','grass1','grass2','grass3','grass4','duck','frog','dog','hen','house'];
const LINED=['calf','mother-in-mud','duck','frog','dog','hen','house','mum-happy'];
const made=[],make=(w,h)=>{const e=document.createElement('canvas');e.width=Math.round(w);e.height=Math.round(h);made.push(e);return e};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)},lerp=(a,b,u)=>a+(b-a)*u,now=()=>performance.now()/1000;
let rand=7;const R=()=>(rand=(rand*16807)%2147483647)/2147483647;

/* ---------- the pages ---------- */
/* mum: where she hides. calf: where the calf ends up. who: the animal (sketched, then coloured). */
const PAGES=[
 {cover:true,plate:'morning',palms:1,time:'day'},
 {plate:'morning',palms:1,time:'day',mum:{x:540,b:822,w:290},calf:{p:'calf',x:1485,b:1100,h:560},draw:['mum','calf'],at:[8.3,9.3]},
 {plate:'pond',time:'day',mum:{x:1760,b:730,w:150},calf:{p:'calf',x:1690,b:1105,h:500},who:{n:'duck',x:720,b:1045,h:360,float:1},at:[.3,2.7,3.9],enter:'trot'},
 {plate:'pond',time:'day',mum:{x:1230,b:725,w:150},calf:{p:'calf',x:1610,b:1110,h:500},house:{x:1850,b:780,h:300},who:{n:'frog',x:620,b:1085,h:370},at:[.3,2.7,3.9],enter:'trot'},
 {plate:'morning',palms:1,time:'day',mum:{x:1230,b:725,w:150},calf:{p:'calf',x:1690,b:1115,h:520},house:{x:700,b:1045,h:590,sketch:1},who:{n:'dog',x:760,b:1110,h:300},at:[.3,2.7,3.9],enter:'trot'},
 {plate:'road',palms:1,time:'day',mum:{x:420,b:735,w:150},calf:{p:'calf',x:1660,b:1115,h:520},who:{n:'hen',x:660,b:1105,h:500},at:[.3,2.7,3.9],enter:'trot'},
 {plate:'dusk',palms:1,time:'dusk',mum:{x:560,b:822,w:250},calf:{p:'calf-lie',x:1420,b:1115,h:440},at:[2.6,4.2],enter:'wash'},
 {plate:'dusk',palms:1,time:'dusk',mum:{x:560,b:822,w:250},calf:{p:'calf-call',x:1480,b:1110,h:560},call:1,at:[.8,3.4],enter:'hop'},
 {plate:'evening',palms:1,time:'eve',mum:{x:760,b:955,w:720,happy:1},calf:{p:'calf-call',x:1660,b:1115,h:540},at:[2,4.2],enter:'push'},
 {plate:'evening',palms:1,time:'eve',mum:{x:720,b:1010,w:720,happy:1},calf:{p:'calf-mud',x:1450,b:1045,h:560},roll:1,at:[1.6],enter:'splash'}];
const LINES=i=>i?book.pages[i-1]:[book.title];
const TINT={day:null,dusk:'rgba(45,45,105,.34)',eve:'rgba(235,130,50,.17)'};

/* ---------- pictures, tinted to the time of day ---------- */
const tints={};
function pic(n,time){const i=A[n];if(!TINT[time])return i;const k=n+time;if(!tints[k]){const o=make(i.width,i.height),g=o.getContext('2d');g.drawImage(i,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=TINT[time];g.fillRect(0,0,o.width,o.height);tints[k]=o}return tints[k]}

/* ---------- appearing dab by dab ---------- */
function dab(g,px,py,r,a){g.fillStyle=`rgba(0,0,0,${a})`;g.beginPath();for(let i=0;i<=11;i++){const an=i/11*6.283,q=r*(.72+R()*.56);i?g.lineTo(px+Math.cos(an)*q,py+Math.sin(an)*q):g.moveTo(px+q,py)}g.fill()}
function painted(w,h,points,radius,from,dur){return{w,h,points,radius,from,dur,done:0,mask:make(w,h),out:make(w,h)}}
function show(p,img,t){if(t<p.from)return null;if(t>p.from+p.dur+.7)return img;
 const m=p.mask.getContext('2d'),g=p.out.getContext('2d'),n=p.points.length,upto=Math.ceil(clamp((t-p.from)/p.dur)*n);
 for(let i=Math.max(0,p.done-14);i<upto;i++){const [px,py]=p.points[i];dab(m,px*p.w,py*p.h,p.radius*p.w*(.7+R()*.5),i<p.done?.07:.34)}p.done=upto;
 if(t>p.from+p.dur){m.fillStyle='rgba(0,0,0,.12)';m.fillRect(0,0,p.w,p.h)}
 g.clearRect(0,0,p.w,p.h);g.drawImage(img,0,0,p.w,p.h);g.globalCompositeOperation='destination-in';g.drawImage(p.mask,0,0);g.globalCompositeOperation='source-over';return p.out}
const sketchOf=(n,from,dur,line)=>{const i=A[n],sd=SEEDS[n];return painted(i.width,i.height,sd.p,sd.r*(line?.8:1.25),from,dur)};
function sweeps(y0,y1,step){const p=[];for(let y=y0,row=0;y<y1;y+=step,row++)for(let i=0;i<=16;i++){const u=row%2?1-i/16:i/16;p.push([(u*W+(R()-.5)*110)/W,(y+Math.sin(u*5+row)*30+(R()-.5)*40)/H])}return p}
const slices={};
function slice(plate,top){const k=plate+top;if(!slices[k]){const o=make(W,H),g=o.getContext('2d');g.drawImage(A['plate-'+plate],0,0,W,H);if(top){const f=g.createLinearGradient(0,top,0,top+90);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'#000');g.globalCompositeOperation='destination-in';g.fillStyle=f;g.fillRect(0,0,W,H)}slices[k]=o}return slices[k]}

/* ---------- the state of the page on screen ---------- */
let page=0,start=0,entry='first',from=null,english=false,paint={},blinkAt=2,blinkUntil=0,hop=-9,act=-9,splashAt=-9;
const SETTLED=20;
/* how long the way in takes before the page's own clock starts */
const LEAD={trot:2.6,wash:0,hop:0,push:1.1,splash:.9,fade:.5,first:0};
function setup(i){rand=7+i;const P=PAGES[i];paint={};
 if(i===0){const pl=(f,d,a,b,s,r)=>painted(W,H,sweeps(a,b,s),r,f,d);paint={sky:pl(0,.9,60,600,120,.075),hills:pl(.55,.8,470,780,110,.06),meadow:pl(1,.8,760,1220,120,.075)}}
 if(entry==='wash')paint.wash=painted(W/2,H/2,sweeps(40,1220,130),.085,0,2.2);
 if(i===1){paint.mumLine=sketchOf('mother-in-mud',.2,.9,true);paint.mum=sketchOf('mother-in-mud',.9,1.1);paint.calfLine=sketchOf('calf',2,2.2,true);paint.calf=sketchOf('calf',3.8,2.6)}
 if(P.who){paint.whoLine=sketchOf(P.who.n,0,1.2,true);paint.who=sketchOf(P.who.n,.9,1.3)}
 if(P.house&&P.house.sketch){paint.houseLine=sketchOf('house',0,.9,true);paint.house=sketchOf('house',.5,1.2)}}
function go(i,how){i=Math.max(0,Math.min(PAGES.length-1,i));if(i===page&&how!=='first')return;
 const P=PAGES[i];how=how||(i===page+1?P.enter||'fade':'fade');if(still&&how!=='first')how='fade';
 if(how!=='first')hush();
 if(how==='fade-in'){from=make(W,H);renderPage(from.getContext('2d'),0,SETTLED,now());entry='hop';page=i;start=now();act=hop=-9;blinkAt=7;setup(i);}
 else if(how!=='first'){from=make(W,H);renderPage(from.getContext('2d'),page,SETTLED,now(),{noCalf:how==='trot'||how==='hop'});from.calf=PAGES[page].calf;from.index=page}
 if(how!=='fade-in'){page=i;entry=how;start=now()+LEAD[how];hop=act=splashAt=-9;blinkAt=(i===1?7:2);blinkUntil=0;setup(i)}
 if(how==='fade')start=now()-SETTLED;
 if(how==='splash')splashAt=now()+LEAD.splash;
 lay(i);c.setAttribute('aria-label',LINES(i).map((l,n)=>{const w=tlWho(book,i,n);return (w?w[0]+': ':'')+tlShown(l)}).join('. '));btn('prev').disabled=!i;showEnd(false);btn('help').hidden=!i;btn('thai').hidden=!i||!tlAboveCan();view.dataset.page=i;onPage(i)}

/* ---------- drawing ---------- */
/* a picture standing on (cx, base); lean bends the top and leaves the foot where it is */
function put(g,img,cx,base,h,{lean=0,sy=1,sx=1,flip=false,a=1}={}){if(!img||a<=0)return;const w=h*img.width/img.height;g.save();g.globalAlpha*=a;g.translate(cx,base);g.transform(flip?-sx:sx,0,lean,sy,0,0);g.drawImage(img,-w/2,-h,w,h);g.restore()}
/* a clump is three tufts overlapped, so it reads as growing there */
function grass(g,k,cx,base,h,T,time,flip,grow=1){if(!grow)return;h*=.25+.75*grow;for(const [dk,dx,dh,dy] of [[1,-.28,.72,-.05],[2,.3,.8,-.03],[0,0,1,0]]){const px=cx+dx*h;put(g,pic('grass'+((k-1+dk)%4+1),time),px,base+dy*h,h*dh,{lean:Math.sin(T*1.5+px*.011)*.05+Math.sin(T*.55+px*.004)*.035,flip:dk===1?!flip:flip,a:clamp(grow*2.5)})}}
const FRONT=[[3,150,1195,260],[2,330,1210,190,true],[4,2060,1195,250],[3,1920,1205,170,true],[1,860,1215,100],[2,1150,1222,90]];
function glow(g,px,py,r,rgb,a){const f=g.createRadialGradient(px,py,0,px,py,r);f.addColorStop(0,`rgba(${rgb},${a})`);f.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=f;g.fillRect(px-r,py-r,r*2,r*2)}
/* sketch first, colour over it, then the lines fade into the finished picture */
function drawn(g,key,name,time,t,cx,base,h,o){const line=paint[key+'Line'],col=paint[key];if(!col){put(g,pic(name,time),cx,base,h,o);return true}
 const l=show(line,A[name+'-line'],t),k=show(col,pic(name,time),t),end=col.from+col.dur;
 if(l&&t<end+.7)put(g,l,cx,base,h,{...o,a:1-clamp((t-end+.1)/.7)});put(g,k,cx,base,h,o);return t>end}

function renderPage(s,i,t,T,o={}){const P=PAGES[i],time=P.time,mine=i===page&&t<SETTLED;
 s.save();s.fillStyle=PAPER;s.fillRect(0,0,W,H);
 /* camera: a slow push towards the ground; nearer things grow more */
 let cam=still?0:ease(t/11)*.045;
 const depth=(z,fn)=>{const k=1+cam*z;s.save();s.translate(1150,900);s.scale(k,k);s.translate(-1150,-900);fn();s.restore()};
 const wash=(k,z,top)=>{const img=slice(P.plate,top),o=i===0&&paint[k]&&mine?show(paint[k],img,t):img;if(o)depth(z,()=>s.drawImage(o,0,0))};
 const up=d=>i===0&&mine?ease((t-d)/1.1):1;
 wash('sky',0,0);
 depth(.1,()=>{if(time==='day'){const u=up(.7),y=300+(1-u)*90,p=1+Math.sin(T*.9)*.07;s.globalAlpha=u;glow(s,1580,y,190*p,'255,214,140',.65);s.fillStyle='rgba(244,170,100,.82)';s.beginPath();s.arc(1580,y,44,0,7);s.fill();s.globalAlpha=1}
  if(time==='dusk'){glow(s,1780,240,150,'255,244,200',.6);s.fillStyle='#fbf1d2';s.beginPath();s.arc(1780,240,40,0,7);s.fill()}
  if(time==='eve')glow(s,1500,430,420+Math.sin(T*.8)*20,'255,205,120',.6)});
 wash('hills',.3,430);
 if(P.palms)depth(.4,()=>{for(const [cx,b,h,k] of [[255,665,290,0],[1885,685,370,2],[2000,690,400,4]]){const u=up(1.4+k*.12);if(u)put(s,pic('palm',time),cx,b,h*(.3+.7*u),{lean:Math.sin(T*.7+k)*.018,a:clamp(u*2)})}});
 wash('meadow',.7,700);
 /* Mum, low in her mud */
 if(P.mum)depth(P.mum.happy?.9:.55,()=>{const M=P.mum,name=M.happy?'mum-happy':'mother-in-mud',w=M.w,img=A[name],h=w*img.height/img.width,
   rise=i===8&&mine?(1-ease((t-.2)/1.6))*h*.55:0,breathe=Math.sin(T*1.1)*3,pw=w*(M.happy?1.75:2.05),ph=pw*A['mud-pool'].height/A['mud-pool'].width;
  if(!P.roll){s.globalAlpha=.9;s.drawImage(pic('mud-pool',time),M.x-pw/2,M.b-ph*.56,pw,ph);s.globalAlpha=1}
  s.save();s.beginPath();s.rect(0,0,W,M.b+(M.happy?h*.02:0));s.clip();drawn(s,'mum',name,time,t,M.x,M.b+h*.07+rise+breathe,h);s.restore();
  s.strokeStyle='rgba(255,246,228,.6)';s.lineWidth=3;s.lineCap='round';
  if(!P.roll&&!(i===1&&mine&&t<2))for(let k=0;k<3;k++){const q=(T*.22+k/3)%1;s.globalAlpha=1-q;s.beginPath();s.ellipse(M.x+w*.08,M.b+4,w*(.4+q*.48),w*(.03+q*.085),0,.1,3.04);s.stroke()}s.globalAlpha=1;
  if(!M.happy){grass(s,2,M.x-w*.38,M.b+w*.1,w*.46,T,time);grass(s,1,M.x+w*.7,M.b+w*.13,w*.33,T,time);if(w>200)grass(s,4,M.x-w*.7,M.b+w*.09,w*.34,T,time)}
  else if(!o.noCalf){grass(s,2,M.x-w*.62,M.b+40,170,T,time)}});
 if(P.house)depth(.6,()=>drawn(s,'house','house',time,t,P.house.x,P.house.b,P.house.h));
 /* the animal */
 if(P.who&&!o.noWho)depth(.85,()=>{const q=P.who,a=i===page?T-act:9,j=a<.9&&a>0?Math.abs(Math.sin(a/.9*Math.PI*2))*55:0,bob=q.float?Math.sin(T*1.7)*7:0;
  if(q.float){s.strokeStyle='rgba(255,255,255,.8)';s.lineWidth=4;for(let k=0;k<2;k++){const u=(T*.35+k/2)%1;s.globalAlpha=(1-u)*clamp(t-2);s.beginPath();s.ellipse(q.x,q.b-18,180+u*140,20+u*22,0,0,7);s.stroke()}s.globalAlpha=1}
  else{s.fillStyle=`rgba(80,70,40,${.16*clamp(t-1)})`;s.beginPath();s.ellipse(q.x,q.b-8,q.h*.45,18,0,0,7);s.fill()}
  drawn(s,'who',q.n,time,t,q.x,q.b-j+bob,q.h,{sy:1+Math.sin(T*2.3)*.008-(j?0:a>.9&&a<1.1?.04:0)})});
 /* the calf */
 if(P.calf&&!o.noCalf)depth(1,()=>{const K=P.calf,mineT=i===page;let n=K.p;
  const k=mineT?T-hop:9,copy=mineT?T-act-.9:9,j=(k<.6&&k>0?Math.sin(k/.6*Math.PI)*45:0)+(copy<.8&&copy>0?Math.abs(Math.sin(copy/.8*Math.PI*2))*48:0);
  s.fillStyle=`rgba(70,70,40,${i===1&&mine?.18*ease((t-3.8)/2):.18})`;s.beginPath();s.ellipse(K.x+15,K.b-12,K.h*.45-j,22,0,0,7);s.fill();
  if(n==='calf'&&mineT){if(T-start>blinkAt){blinkUntil=T+.16;blinkAt=T-start+2.4+R()*3}if(T<blinkUntil&&(i!==1||t>6.6))n='calf-blink'}
  const sy=1+(still?0:Math.sin(T*1.9)*.008),wiggle=P.roll?Math.sin(T*3.1)*.07:0;
  drawn(s,'calf',n,time,t,K.x,K.b-j+(P.roll?Math.sin(T*6.2)*6:0),K.h,{sy,lean:wiggle})});
 if(P.roll){depth(1,()=>{s.drawImage(pic('mud-pool',time),190,P.calf.b-135,1840,330)});
  drops(s,P.calf.x,P.calf.b-60,(T*.9)%1.7,11,Math.floor(T*.9/1.7));drops(s,P.mum.x+260,P.mum.b-30,(T*.9+.85)%1.7,8,5+Math.floor((T*.9+.85)/1.7));if(i===page)drops(s,P.calf.x,P.calf.b-200,T-splashAt,26,99)}
 depth(1.5,()=>{for(const [k,cx,b,h,f] of FRONT)grass(s,k,cx,b,h,T,time,f,up(1.8+(cx%97)/160))});
 /* sound, light and weather */
 if(P.call){const M=P.mum;for(let k=0;k<4;k++){const u=(T*.55+k/4)%1;s.strokeStyle=`rgba(255,240,195,${(1-u)*.9*clamp(t)})`;s.lineWidth=7;s.lineCap='round';s.beginPath();s.arc(M.x+20,M.b-90,120+u*520,-.75,.35);s.stroke()}}
 if(time==='dusk')for(let k=0;k<34;k++){const px=200+((k*587)%1800)+Math.sin(T*.5+k)*40,py=620+((k*263)%480)+Math.cos(T*.7+k*2)*26,a=(.35+.65*Math.abs(Math.sin(T*1.3+k*1.7)))*ease((t-(entry==='wash'?1.5:0)-k*.04)/.8);if(a>0){glow(s,px,py,28,'255,232,130',.6*a);s.fillStyle=`rgba(255,248,200,${a})`;s.beginPath();s.arc(px,py,4,0,7);s.fill()}}
 s.restore()}
/* flying mud */
function drops(s,cx,cy,age,n,seed){if(age<0||age>1.1)return;for(let k=0;k<n;k++){const a=(k*.618+seed*.37)%1,b=(k*.381+seed*.71)%1,vx=(a-.5)*900,vy=-320-b*520,px=cx+vx*age,py=cy+vy*age+900*age*age,r=6+((k*7+seed)%11);
  s.fillStyle=k%3?'rgba(118,82,52,.9)':'rgba(150,113,76,.85)';s.globalAlpha=1-clamp((age-.8)/.3);s.beginPath();s.ellipse(px,py,r,r*1.25,Math.atan2(vy+1800*age,vx)+1.57,0,7);s.fill()}s.globalAlpha=1}

/* ---------- words ---------- */
// The words are painted into the picture. Over each one lies a see-through button, so it can be tapped for its meaning like a word anywhere else in the game (gloss in src/07)
const layer=view.querySelector('.tale-words');let laid='';
// Just practising, a tap on a face has the computer voice read everything said beside it: that line, and any more the same speaker says straight after
function tlFaceBtn(i,n){const w=tlWho(book,i,n);if(tlHow!=='solo'||!w||w===tlWho(book,i,n-1))return '';const l=LINES(i);let end=n+1;while(end<l.length&&tlWho(book,i,end)===w)end++;
 return `<button class="f" data-act="speak" data-t="${esc(l.slice(n,end).map(x=>x[0]).join(' '))}" aria-label="Hear ${esc(w[0])}" hidden></button>`}
function lay(i){laid='';layer.innerHTML=LINES(i).map(([th,rom,en],n)=>`<div class="taps" data-th="${esc(th)}" data-rom="${esc(rom)}" data-en="${esc(en)}">${rom.match(/\p{L}[\p{L}\p{M}-]*/gu).map(w=>`<button class="w" data-act="gloss" data-k="${esc(w)}" aria-label="${esc(w)}" aria-expanded="false" hidden></button>`).join('')}${tlFaceBtn(i,n)}<div class="tale-gl"><p class="gl" role="status" hidden></p></div></div>`).join('')}
// Closes the meaning that is showing, except in one line. True if there was one
function unlook(keep){let had=false;for(const box of layer.children){if(box===keep)continue;const out=box.querySelector('.gl');had||=!out.hidden;out.hidden=true;box.querySelector('.gx')?.remove();box.querySelectorAll('.w').forEach(w=>w.setAttribute('aria-expanded',false))}return had}
layer.addEventListener('click',e=>{const w=e.target.closest('.w');if(w)unlook(w.closest('.taps'))});
// at: for each line, where it was painted, in the picture's own pixels, and how far it has appeared
function place(s,at){const vw=c.clientWidth,vh=c.clientHeight,key=[vw,vh,...at.flatMap(a=>[a.x,a.top,a.a>.5])].join();if(key===laid)return;laid=key;
 const k=Math.min(vw/W,vh/H),ox=(vw-W*k)/2,oy=(vh-H*k)/2;
 at.forEach((a,n)=>{const ws=layer.children[n].querySelectorAll('.w'),f=layer.children[n].querySelector('.f'),parts=tlParts(LINES(page)[n]);s.font=a.font;
  // the face is painted with its middle 80 to the left of the words and 40 below the top of their buttons, 112 across. A finger needs at least 44 on screen
  if(f){const d=Math.max(44,112*k);f.hidden=a.a<=.5;Object.assign(f.style,{left:ox+(a.x-80)*k-d/2+'px',top:oy+(a.top+40)*k-d/2+'px',width:d+'px',height:d+'px'})}let before='',j=0;
  parts.forEach((p,m)=>{if(m%2){const b=ws[j++],x0=a.x+s.measureText(before).width;b.hidden=a.a<=.5;Object.assign(b.style,{left:ox+x0*k+'px',top:oy+a.top*k+'px',width:s.measureText(p).width*k+'px',height:a.h*k+'px'})}before+=p})})}
const appear=(i,t)=>{const at=i===0?[1.8]:PAGES[i].at;return LINES(i).map((_,k)=>ease((t-(at[k]??at[at.length-1]))/.6))};
function words(s,i,t){const al=appear(i,t),ls=LINES(i);s.textBaseline='alphabetic';
 if(i===0){const a=al[0],font=`700 124px ${FONT}`;s.font=font;place(s,[{x:800-s.measureText(tlShown(ls[0])).width/2,top:125,h:150,a,font}]);if(!a)return;s.globalAlpha=a;s.textAlign='center';halo(s,800,230,760,210,a);s.fillStyle=INK;s.font=`700 124px ${FONT}`;s.fillText(tlShown(ls[0]),800,235);s.font=`400 40px ${FONT}`;s.fillText(ls[0][2]+' · tap to start',800,320);s.textAlign='left';s.globalAlpha=1;return}
 s.font=`600 58px ${FONT}`;const shown=ls.map(tlShown),widest=Math.max(...shown.map(l=>s.measureText(l).width)),left=PAGES[i].textX||190;
 // whoever speaks has a face beside their first line, and their own colour. The narrator has neither. A page with faces sets all its words in from them
 const who=ls.map((l,k)=>tlWho(book,i,k)),named=who.map((w,k)=>w&&w!==who[k-1]),indent=who.some(Boolean)?136:0,tx=left+indent,ys=[];let y=above?235:200;ls.forEach((l,k)=>{if(k)y+=(above?named[k]?150:138:named[k]?named[k-1]?128:112:96)+(english?30:0);ys.push(y)});
 place(s,ys.map((y,k)=>({x:tx,top:y-60,h:84,a:al[k],font:`600 58px ${FONT}`})));
 if(al[0])halo(s,left+(widest+indent)/2,(ys[0]+y)/2-(above?40:20),(widest+indent)/2+150,(y-ys[0])/2+(above?170:140),al[0]);
 ls.forEach((l,k)=>{s.globalAlpha=al[k];const y=ys[k]+(1-al[k])*14;if(named[k])face(s,who[k],left+56,y-20);s.fillStyle=who[k]?.[1]||INK;s.font=`600 58px ${FONT}`;s.fillText(shown[k],tx,y);if(above)thaiAbove(s,l,tx,y);if(english){s.font=`400 34px ${FONT}`;s.fillStyle='#5b473a';s.fillText(l[2],tx,y+46)}});s.globalAlpha=1}
// Each word's Thai over its romanised form. A word already shown in Thai needs none
function thaiAbove(s,l,x0,y){const th=l[3].split(' ');let before='',j=0;
 tlParts(l).forEach((p,m)=>{if(m%2){const w=th[j++];if(!inThai(w)){const pic=thaiPic(w);s.font=`600 58px ${FONT}`;s.drawImage(pic,x0+s.measureText(before).width+(s.measureText(p).width-pic.width)/2,y-128)}}before+=p});s.font=`600 58px ${FONT}`}
// One word in Thai: grey, with what the reader knows in dark ink on yellow. A mark above or below a letter is judged by itself, so a known letter doesn't
// light up an unknown mark: the dark letters are drawn without any marks, and each known mark is cut out on its own and added
const thaiPics={};
function thaiPic(w){if(thaiPics[w])return thaiPics[w];
 const font=`500 50px 'Noto Sans Thai Looped'`,ch=[...w],mark=c=>/\p{M}/u.test(c),meas=make(1,1).getContext('2d');meas.font=font;const wide=t=>meas.measureText(t).width,W0=Math.ceil(wide(w))+20;
 const sheetOf=()=>{const e=make(W0,100),g=e.getContext('2d');g.font=font;return [e,g]},[out,g]=sheetOf(),write=(g,t,col)=>{g.fillStyle=col;g.fillText(t,10,68)};
 let bare=ch.filter(c=>!mark(c)).join('');if(!knows('ำ'))bare=bare.replaceAll('ำ','า');
 const cols=ch.map((c,i)=>!mark(c)&&knows(c)?[10+wide(ch.slice(0,i).join('')),wide(ch.slice(0,i+1).join(''))-wide(ch.slice(0,i).join(''))]:null).filter(Boolean);
 for(const [a,b] of cols){g.fillStyle='#ffdc6b';g.beginPath();g.roundRect(a-1,41,b+2,30,4);g.fill()}
 write(g,w,'#8d8278');
 for(const [a,b] of cols){g.save();g.beginPath();g.rect(a,0,b,100);g.clip();write(g,bare,'#1d1410');g.restore()}
 ch.forEach((c,i)=>{if(!mark(c)||!knows(c))return;const [e,h]=sheetOf();write(h,ch.filter((x,k)=>k===i||!mark(x)).join(''),'#1d1410');h.globalCompositeOperation='destination-out';const plain=ch.filter(x=>!mark(x)).join('');write(h,plain,'#000');write(h,plain,'#000');g.drawImage(e,0,0)});
 return thaiPics[w]=out}
// a round portrait cut from one of the book's pictures, ringed in its owner's colour
function face(s,[,ink,name,fx,fy,fr],cx,cy){const r=56,img=name&&A[name];s.save();s.beginPath();s.arc(cx,cy,r,0,7);s.fillStyle='#fffaf0';s.fill();
 if(img){const q=fr*img.width;s.clip();s.drawImage(img,fx*img.width-q,fy*img.height-q,q*2,q*2,cx-r,cy-r,r*2,r*2)}else{s.fillStyle=ink;s.font=`700 68px ${FONT}`;s.textAlign='center';s.fillText('?',cx,cy+23)}
 s.restore();s.save();s.lineWidth=7;s.strokeStyle=ink;s.beginPath();s.arc(cx,cy,r,0,7);s.stroke();s.restore()}
function halo(s,cx,cy,rx,ry,a){s.save();s.globalAlpha=a;s.translate(cx,cy);s.scale(rx,ry);const f=s.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'rgba(253,248,238,.93)');f.addColorStop(.62,'rgba(253,248,238,.82)');f.addColorStop(1,'rgba(253,248,238,0)');s.fillStyle=f;s.fillRect(-1,-1,2,2);s.restore()}

/* ---------- transitions ---------- */
const scene=make(W,H),s=scene.getContext('2d'),other=make(W,H),o2=other.getContext('2d');
function trotting(s,u,T){const a=from.calf||PAGES[page].calf,b=PAGES[page].calf,time=PAGES[page].time;
 /* run out to the middle, stay there while the world goes by, then slow to a stop */
 const mid=1180,px=u<.25?lerp(a.x,mid,ease(u/.25)):u>.75?lerp(mid,b.x,ease((u-.75)/.25)):mid,base=lerp(a.b,b.b,u)-Math.abs(Math.sin(T*11))*26,right=u<.8||b.x>mid;
 s.fillStyle='rgba(70,70,40,.18)';s.beginPath();s.ellipse(px,lerp(a.b,b.b,u)-12,220,22,0,0,7);s.fill();
 put(s,pic(Math.floor(T*7)%2?'calf-walk2':'calf-walk',time),px,base,lerp(a.h,b.h,u)*.92,{flip:right})}
function compose(T){const t=T-start,lead=LEAD[entry],u=lead?clamp(1-(start-T)/lead):1;
 if(t>=0&&entry!=='wash'&&entry!=='hop'){renderPage(s,page,t,T);return}
 if(entry==='trot'){const L=480,e=ease((u-.12)/.76),dx=e*(W-L);renderPage(o2,page,0,T,{noCalf:true});
  const f=o2.createLinearGradient(0,0,L,0);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'#000');o2.globalCompositeOperation='destination-in';o2.fillStyle=f;o2.fillRect(0,0,W,H);o2.globalCompositeOperation='source-over';
  s.fillStyle=PAPER;s.fillRect(0,0,W,H);s.drawImage(from,-dx,0);s.drawImage(other,W-L-dx,0);
  /* near grass rushes past faster than the far fields */
  for(let k=0;k<7;k++){const gx=((k*610+180-e*W*2.3)%(W+700)+W+700)%(W+700)-350;grass(s,k%4+1,gx,1240,250+(k%3)*40,T,'day',k%2)}
  trotting(s,u,T);return}
 if(entry==='wash'){renderPage(o2,page,t,T);const k=show(paint.wash,other,t);s.drawImage(from,0,0);if(k)s.drawImage(k,0,0,W,H);return}
 if(entry==='hop'){renderPage(o2,page,t,T);s.drawImage(other,0,0);const q=clamp(t/.6);if(q<1){s.globalAlpha=1-q;s.drawImage(from,0,0);s.globalAlpha=1}return}
 if(entry==='push'){const e=ease(u),k=1+e*1.6,M=PAGES[from.index].mum;s.fillStyle=PAPER;s.fillRect(0,0,W,H);s.save();s.translate(lerp(M.x,W/2,e),lerp(M.b-60,H/2,e));s.scale(k,k);s.translate(-M.x,-(M.b-60));s.drawImage(from,0,0);s.restore();
  if(u>.55){renderPage(o2,page,0,T);s.globalAlpha=ease((u-.55)/.45);s.drawImage(other,0,0);s.globalAlpha=1}return}
 if(entry==='splash'){s.drawImage(from,0,0);return}
 s.drawImage(from,0,0);renderPage(o2,page,Math.max(0,t),T);s.globalAlpha=u;s.drawImage(other,0,0);s.globalAlpha=1}
/* a face-full of mud: blobs burst over the picture, then slide off to show the next one */
let mudPaint;
function mudWipe(s,T){const u=T-(start-LEAD.splash);if(entry!=='splash'||u<0||u>2.3)return;
 if(!mudPaint){const o=make(W/2,H/2),g=o.getContext('2d');g.fillStyle='#836044';g.fillRect(0,0,o.width,o.height);
  for(let k=0;k<700;k++){g.fillStyle=['rgba(70,45,28,.16)','rgba(165,128,92,.14)','rgba(110,78,52,.18)','rgba(215,186,150,.08)'][k%4];const px=R()*o.width,py=R()*o.height,r=18+R()*75;g.beginPath();g.ellipse(px,py,r,r*(.45+R()*.5),R()*3.1,0,7);g.fill()}
  mudPaint=s.createPattern(o,'no-repeat');mudPaint.setTransform(new DOMMatrix([2.6,0,0,2.6,-200,-150]))}
 for(let k=0;k<90;k++){const px=((k*0.6180339)%1)*W,py=((k*0.7548777)%1)*H,d=Math.hypot(px-1450,py-900)/2400,grow=ease((u-d*.6)/.35),slide=Math.max(0,u-1.05-((k*.37)%1)*.5);if(!grow)continue;
  const r=(150+(k%5)*38)*grow;const Y=py+slide*slide*900,pts=[];for(let i=0;i<14;i++){const an=i/14*6.283,q=r*(.8+((k*7+i*13)%10)/25);pts.push([px+Math.cos(an)*q,Y+Math.sin(an)*q*(1+slide*1.5)])}
  s.globalAlpha=1-clamp(slide/.6);s.fillStyle=mudPaint;s.beginPath();pts.forEach((p,i)=>{const n=pts[(i+1)%14],m=[(p[0]+n[0])/2,(p[1]+n[1])/2];if(!i){const l=pts[13];s.moveTo((l[0]+p[0])/2,(l[1]+p[1])/2)}s.quadraticCurveTo(p[0],p[1],m[0],m[1])});s.fill();
  s.strokeStyle='rgba(70,45,28,.35)';s.lineWidth=5;s.stroke();
  for(let d=0;d<3;d++){const an=k+d*2.1,q=r*(1.25+d*.12);s.beginPath();s.arc(px+Math.cos(an)*q,Y+Math.sin(an)*q,r*.09+d*3,0,7);s.fill()}}s.globalAlpha=1}

/* The End: on the last page it comes up by itself once the words have been there a while, or at once if the reader tries to go on. No page's staging needs anything for it */
const endCard=view.querySelector('.tale-end'),LAST=PAGES.length-1;let lastSince=0;
function showEnd(on){if(!on)lastSince=0;endCard.hidden=!on;btn('next').disabled=on&&page===LAST;
 // for the keyboard, but never taking it away from the Practise panel
 if(on&&view.contains(document.activeElement))endCard.querySelector('.go').focus({preventScroll:true})}

let raf=0,dead=false;
function frame(){if(dead)return;const T=now(),dpr=Math.min(2,devicePixelRatio||1),vw=c.clientWidth,vh=c.clientHeight;
 if(c.width!==Math.round(vw*dpr)||c.height!==Math.round(vh*dpr)){c.width=Math.round(vw*dpr);c.height=Math.round(vh*dpr)}
 compose(T);mudWipe(s,T);words(s,page,T-start);
 const k=Math.min(c.width/W,c.height/H);x.fillStyle=PAPER;x.fillRect(0,0,c.width,c.height);x.drawImage(scene,(c.width-W*k)/2,(c.height-H*k)/2,W*k,H*k);
 raf=requestAnimationFrame(frame)}

/* reading: tap to go on; a tap while a page is still arriving finishes it */
let hide;const wake=()=>{bar.classList.remove('away');clearTimeout(hide);hide=setTimeout(()=>{bar.classList.add('away');if(bar.contains(document.activeElement))view.focus({preventScroll:true})},2500)};
const doneAt=i=>i===0?2.6:Math.max(...PAGES[i].at)+.7;
const finish=()=>{entry='fade';from=scene;start=now()-SETTLED};
function sound(){hop=-9;act=now();if(PAGES[page].roll)splashAt=now();else if(!PAGES[page].who)hop=now()}
let soundDue=true;const beat=setInterval(()=>{const t=now()-start,P=PAGES[page];
 if(ready&&page===LAST&&endCard.hidden&&t>=0){lastSince||=now();if(now()-lastSince>doneAt(LAST)+2)showEnd(true)}if(P.who){if(t<1)soundDue=true;else if(soundDue&&t>P.at[2]&&t<SETTLED){soundDue=false;act=now()}}},100);
const forward=()=>!page?go(1,'fade-in'):page<LAST?go(page+1):showEnd(true);
let down;c.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
c.addEventListener('pointerup',e=>{if(!down||!ready)return;if(unlook()){down=null;return} // a tap away from a meaning only puts it away
 const r=tlSideways.matches,dx=r?e.clientY-down[1]:e.clientX-down[0],at=r?e.clientY/innerHeight:e.clientX/innerWidth,py=r?1-e.clientX/innerWidth:e.clientY/innerHeight;down=null;wake();
 tlFull(view);
 if(Math.abs(dx)>40){dx<0?forward():go(page-1);return}
 if(!page){go(1,'fade-in');return}
 const t=now()-start;if(t<doneAt(page)){finish();return}
 if(at<.22){go(page-1);return}
 /* the lower middle of the picture belongs to the characters: tap them to see them do it again */
 if(py>.55&&at<.8){sound();return}forward()});
btn('prev').onclick=()=>{wake();go(page-1)};
btn('next').onclick=()=>{wake();forward()};
btn('again').onclick=()=>{wake();showEnd(false);if(page===0){go(0,'first');return}entry='first';start=now();act=hop=-9;setup(page);soundDue=true};
btn('en').onclick=e=>{wake();english=!english;e.currentTarget.setAttribute('aria-pressed',english)};
btn('en').setAttribute('aria-pressed',false);
btn('thai').onclick=e=>{wake();above=!above;setS('talehide',above?0:1);e.currentTarget.setAttribute('aria-pressed',above)};
btn('thai').setAttribute('aria-pressed',above);
const key=e=>{if(!ready)return;if(e.key==='ArrowRight'){e.preventDefault();wake();forward()}if(e.key==='ArrowLeft'){e.preventDefault();wake();go(page-1)}};
root.addEventListener('keydown',key);root.addEventListener('pointermove',wake);
LEAD['fade-in']=0;
let ready=false;
const load=n=>new Promise((ok,no)=>{const i=new Image;i.onload=ok;i.onerror=()=>no(new Error(n));i.src=`${book.art}${n}.webp`;A[n]=i});
const job=Promise.all([tlSeeds(book.art),...PIECES.concat(LINED.map(n=>n+'-line')).map(load)]).then(()=>Promise.all([600,700].map(w=>document.fonts.load(`${w} 58px Mali`,'aก')).concat(document.fonts.load(`500 50px 'Noto Sans Thai Looped'`,'ก'))).catch(()=>{}))
.then(()=>{if(dead)return;ready=true;page=Math.min(at,PAGES.length-1);go(page,'first');if(still)start=now()-SETTLED;wake();view.dataset.ready=1;raf=requestAnimationFrame(frame)});
/* everything stops and the big canvases are given back, which matters on older iPhones */
function stop(){dead=true;cancelAnimationFrame(raf);clearInterval(beat);clearTimeout(hide);root.removeEventListener('keydown',key);root.removeEventListener('pointermove',wake);
 for(const e of made.concat(c))e.width=e.height=0;made.length=0;for(const k in A)delete A[k]}
return {job,stop,page:()=>page}}
