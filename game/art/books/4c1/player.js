// Love letters on the ferry (4C1). MADE BY build.sh from src/tales/4c1/: change it there.
/* ---------- 4C1, Love letters on the ferry: a watercolour book with a player of its own ---------- */
/* Made from the trial in trials/storybook/4C1. build.sh joins head.js and book.js, inside this one function, into game/art/books/4c1/player.js,
   which is fetched with art.js when the book is opened. The words are not here: they come from data/tales.js.
   o: {root: the dialog, shell: its .tale-view, book, at: page to go on from, still, solo, above(), english(), zoom, thaiTitle, more() (the later pictures),
   onPage(page, info), onTap(), hush(), and from the app: parts(line), inThai(word), thaiPic(word), esc(text)} */
self.TaleFerry=function(o){
const {root,shell,book,at,parts,inThai,thaiPic,esc}=o,calm=o.still,{SRC,FX}=self.ART_4C1,quit=new AbortController,signal=quit.signal;
const host=document.createElement('div');host.className='ft'+(calm?' ft-still':'');
host.innerHTML=`<div class="ft-stage"><canvas class="ft-c" width="1400" height="600" role="img" aria-label="Story picture. Tap to go on."></canvas>
 <div class="ft-taps taps"><div class="ft-words off" aria-live="polite"><button class="ft-face" hidden></button><div class="ft-txt"><div class="ft-rom"></div><div class="ft-en" hidden></div></div></div>
 <div class="tale-words"><div class="tale-gl"><p class="gl" role="status" hidden></p></div></div></div>
 <div class="ft-sweets" hidden></div>
 <div class="ft-fin" hidden><div><button class="ft-again">Read again</button><button data-act="tale-close">Back to Tales</button></div></div></div>`;
shell.prepend(host);
const $=i=>host.querySelector('.ft-'+i),made=[];
/* each page's lines: when it comes in (seconds) and who says it. The words are book.pages, in the same order */
const PAGES=[
 {lines:[
  [1.2,''],
  [5,'Ticket collector'],
  [7,'Commuter']]},
 {lines:[
  [0.8,''],
  [5.6,'']]},
 {lines:[
  [.8,''],
  [10.6,'The letter'],
  [13,'The letter']]},
 {pic:'p4-sweet',ink:1,lines:[
  [1.5,''],
  [5,'The letter'],
  [8,'The letter']]},
 {pic:'scene-then-b',ink:1,lines:[
  [1.5,'The letter'],
  [5.5,'The letter']]},
 {pic:'p6-home',lines:[
  [1.0,''],
  [5.0,''],
  [10,'']]},
 {pic:'p7-pier',lines:[
  [1,''],
  [5.5,''],
  [11.5,''],
  [15.5,'']]},
 {pic:'p7b-meet',lines:[
  [1,''],
  [5,'Ticket collector'],
  [8,'Commuter']]},
 {pic:'p8-collector',lines:[
  [1.0,'Ticket collector'],
  [5,'Ticket collector'],
  [8.5,'Ticket collector'],
  [11.5,'Commuter'],
  [13.5,'Ticket collector'],
  [16,'Ticket collector']]},
 {pic:'p9-lane',lines:[
  [1.0,''],
  [5.5,'']]},
 {pic:'p10-shop',lines:[
  [1,'Commuter'],
  [5,'Shopkeeper'],
  [9,'Shopkeeper']]},
 {pic:'p11-tin',lines:[
  [1.0,''],
  [5.5,'The old man']]},
 {pic:'p12-wait',ink:1,lines:[
  [1.5,'The old man'],
  [8,'The old man']]},
 {pic:'p13-sweets',lines:[
  [1,'The old man'],
  [6.0,'The old man']]},
 {pic:'p14-early',lines:[
  [1,''],
  [4.5,''],
  [8,'Commuter'],
  [12,'Ticket collector'],
  [16,'Ticket collector']]},
 {pic:'p15-door',ink:1,lines:[
  [1.5,'The tall man'],
  [7.0,'The tall man']]},
 {pic:'p16-give',lines:[
  [1.0,'Commuter'],
  [7,'The letter']]},
 {pic:'p17-wrap',top:1,lines:[
  [1.0,''],
  [5,'The old man'],
  [8.5,'']]},
 {pic:'e-p18-then',ink:1,lines:[
  [4,'The old man'],
  [8.7,'The tall man']]},
 {pic:'e1-dusk',lines:[]},
 {basket:1,lines:[]}];
/* nothing that belongs to a later line moves until the reader taps for it: HOLD is where one-off movement waits */
let HOLD=Infinity,rel=0;
const W=1400,H=600,X=$('c').getContext('2d'),I={};
let frozen; /* the clock held at a time, for screenshots and tests */
const cl=t=>t<0?0:t>1?1:t,ease=t=>t*t*(3-2*t),span=(T,a,b)=>ease(cl((Math.min(T,HOLD)-a)/(b-a))),span0=(T,a,b)=>ease(cl((T-a)/(b-a))),lerp=(a,b,t)=>a+(b-a)*t;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const make=(w,h,f)=>{const c=document.createElement('canvas');made.push(c);c.width=w;c.height=h;f&&f(c.getContext('2d'));return c};
function cover(g,img,z=1,fx=.5,fy=.5,w=W,h=H){const s=Math.max(w/img.width,h/img.height)*z,iw=img.width*s,ih=img.height*s;g.drawImage(img,(w-iw)*fx,(h-ih)*fy,iw,ih)}
function glow(x,y,r,c,a){if(a<=0)return;const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r)}
function water(T,top,amp){const S=I.river,x0=R.x,y0=R.y,iw=R.w,ih=R.h,k=S.height/ih;
 for(let y=top;y<H;y+=4){const d=(y-top)/(H-top);X.drawImage(S,0,(y-y0)*k,S.width,4*k,x0+Math.sin(y*.11-T*1.7)*amp*d+Math.sin(y*.037+T)*amp*.6*d,y,iw,4.5)}
 const r=rnd(5);for(let i=0;i<70;i++){const x=(r()*1500+T*(6+r()*14))%1500-50,y=top+14+r()*(H-top-20),a=Math.pow(Math.abs(Math.sin(T*1.3+i)),6)*.75;X.fillStyle=`rgba(255,246,214,${a})`;X.fillRect(x,y,8+r()*26,1.6)}}
const R={x:0,y:0,w:0,h:0};
function river(T,drift){const s=1.14,iw=W*s,ih=iw*I.river.height/I.river.width;R.x=-40-drift;R.y=-(ih-H)*.45;R.w=iw;R.h=ih;X.drawImage(I.river,R.x,R.y,iw,ih);water(T,ih*.6+R.y,4)
 ;for(let i=0;i<5;i++){const x=(T*26+i*38+200)%1700-100,y=95+Math.abs(i-2)*11,f=Math.sin(T*5+i)*5;X.strokeStyle='rgba(80,60,60,.6)';X.lineWidth=1.8;X.beginPath();X.moveTo(x-8,y-f);X.lineTo(x,y+2);X.lineTo(x+8,y-f);X.stroke()}
 /* a long-tail boat crossing far off */
 const bx=1500-(T*38)%1800,by=352+Math.sin(T*2)*1.5;X.fillStyle='rgba(92,64,52,.75)';X.beginPath();X.moveTo(bx-34,by-4);X.quadraticCurveTo(bx,by+9,bx+34,by-7);X.lineTo(bx+12,by-2);X.closePath();X.fill();X.fillRect(bx-14,by-15,26,4);X.fillStyle='rgba(255,255,255,.55)';X.fillRect(bx+36,by+2,26,1.5)}
function figure(img,x,foot,h,T,flip,breath=1){const w=img.width*h/img.height,b=1+Math.sin(T*2.1)*.006*breath;
 X.save();X.translate(x,foot);X.fillStyle='rgba(60,40,30,.2)';X.beginPath();X.ellipse(0,-4,w*.42,9,0,0,7);X.fill();if(flip)X.scale(-1,1);X.scale(1,b);X.drawImage(img,-w/2,-h,w,h);X.restore()}
const deck=(bob)=>{const s=1.07;X.drawImage(I.deck,-W*(s-1)/2,-H*(s-1)/2+bob,W*s,H*s)};
function evening(T,k){X.save();X.globalCompositeOperation='multiply';const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(255,196,160,${k*.55})`);g.addColorStop(1,`rgba(190,170,220,${k*.35})`);X.fillStyle=g;X.fillRect(0,0,W,H);X.restore();glow(1180,170,380,'255,190,110',.18*k)}
function camera(z,x,y){X.translate(x,y);X.scale(z,z);X.translate(-x,-y)}
const bob=T=>Math.sin(T*1.25)*3;
/* strength of each: 0 off, 1 subtle, 2 bold */
/* the cover title is painted in Thai and in English: Thai for somebody who can read all of it, English otherwise */
const TITLES={th:'title-th',en:'title'};
const FXSET={title:o.thaiTitle?TITLES.th:TITLES.en,intro:1,sunset:2,tear:1};
/* the sun goes down as you read and lamps come on along the far bank */
let sunk=0,sunAt=0;
/* everything in the river painting that is not open sky (roofs, trees, spire, water), found once,
   column by column, so the sun can be drawn behind it */
let land=null;const sunLayer=make(W,H);
function landMask(){if(land)return land;const w=1200,h=Math.round(w*I.river.height/I.river.width),m=make(w,h,g=>g.drawImage(I.river,0,0,w,h)),g=m.getContext('2d'),d=g.getImageData(0,0,w,h),p=d.data,top=Math.round(h*.3);
 for(let x=0;x<w;x++){let run=0,from=h;for(let y=top;y<h;y++){const i=(y*w+x)*4,a=p[i],b=p[i+1],c=p[i+2];run=a*.3+b*.59+c*.11<198||Math.max(a,b,c)-Math.min(a,b,c)>72?run+1:0;if(run===3){from=y-2;break}}
  for(let y=0;y<h;y++)p[(y*w+x)*4+3]=y<from?0:255}
 g.putImageData(d,0,0);return land=m}
function sunset(T,set){const k=FXSET.sunset;if(!k)return;const now_=performance.now(),dt=Math.min(.1,(now_-sunAt)/1000);sunAt=now_;
 const goal=frozen!==undefined?cl(frozen/10):[.12,.55,1][Math.max(0,rel)]??1;sunk+=(goal-sunk)*(calm?1:Math.min(1,dt*1.1));const s=set?1:sunk,B=k===2;
 X.save();X.globalCompositeOperation='multiply';const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(${B?'120,120,190':'190,170,215'},${s*(B?.85:.5)})`);g.addColorStop(.5,`rgba(255,${B?150:185},${B?110:150},${s*(B?.75:.45)})`);g.addColorStop(1,`rgba(${B?'130,100,160':'190,170,200'},${s*(B?.7:.4)})`);X.fillStyle=g;X.fillRect(0,0,W,H);X.restore();
 const sx=1070,sy=lerp(70,292,s),o=sunLayer.getContext('2d');
 o.globalCompositeOperation='source-over';o.clearRect(0,0,W,H);
 const h=o.createRadialGradient(sx,sy,0,sx,sy,B?210:130);h.addColorStop(0,`rgba(255,150,80,${B?.7:.45})`);h.addColorStop(1,'rgba(255,150,80,0)');o.fillStyle=h;o.fillRect(0,0,W,H);
 o.fillStyle=`rgba(255,${Math.round(lerp(235,130,s))},${Math.round(lerp(190,80,s))},${B?.95:.75})`;o.beginPath();o.arc(sx,sy,B?34:22,0,7);o.fill();
 o.globalCompositeOperation='destination-out';o.drawImage(landMask(),R.x,R.y,R.w,R.h);X.drawImage(sunLayer,0,0);
 /* a little of the warmth still spills over the roofs */
 glow(sx,sy,B?150:100,'255,150,80',.18);
 const r=rnd(61),N=B?34:18;for(let i=0;i<N;i++){const x=(i+.2+r()*.6)*(W/N)+(R.x+40),y=306+r()*20,on=cl((s-.2-((i*7)%N)/N*.75)*14);if(!on)continue;
  glow(x,y,B?24:14,'255,190,90',on*(B?.85:.6));X.fillStyle=`rgba(255,236,180,${on})`;X.beginPath();X.arc(x,y,B?3.6:2.4,0,7);X.fill();
  for(let j=1;j<(B?8:5);j++){X.fillStyle=`rgba(255,200,110,${on*(.5-j*.055)})`;X.fillRect(x-5+Math.sin(T*3+j*1.7+i)*j*1.4,y+12+j*8,10,2)}}}
/* a tear spots the letter's box and the ink spreads a little */
let tearT=0;
function tears(i){clearTimeout(tearT);for(const e of words.querySelectorAll('.drop,.stain'))e.remove();if(calm||!(FXSET.tear&&p===16&&i===1))return;
 const B=FXSET.tear===2;tearT=setTimeout(()=>{for(const [x,y,size,wait] of B?[[58,38,4.6,0],[73,66,3,.9]]:[[60,38,2,0],[72,66,1.5,.8]]){
  const d=document.createElement('i');d.className='drop';d.style.cssText=`left:${x}%;top:${y}%;animation-delay:${wait}s`+(B?'':';width:.58em;height:.8em;margin:-.4em -.29em');
  const s=document.createElement('i');s.className='stain';s.style.cssText=`left:${x}%;top:${y}%;width:${size}em;height:${size*.82}em;animation-delay:${wait+.55}s;--blur:${B?2.2:1.1}px`;words.append(s,d)}},2500)}
/* the same light for close-ups that show no sky of their own */
function dusk(g=X){if(!FXSET.sunset)return;g.save();g.globalCompositeOperation='multiply';
 const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'rgba(165,130,180,.75)');l.addColorStop(.5,'rgba(255,155,105,.65)');l.addColorStop(1,'rgba(155,110,155,.65)');g.fillStyle=l;g.fillRect(0,0,W,H);
 /* a low warm light from the side the sun went down */
 g.globalCompositeOperation='soft-light';const r=g.createRadialGradient(1300,180,40,1300,180,1000);r.addColorStop(0,'rgba(255,150,60,.9)');r.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=r;g.fillRect(0,0,W,H);g.restore()}
function page1(T){
 X.save();camera(1.05-.05*span(T,0,8),620,380);
 river(T,span(T,0,14)*70);sunset(T);deck(bob(T));
 figure(I.sit,520,566+bob(T),352,T,false);
 const k=span(T,2.4,4.6),walking=k>0&&k<1;
 if(T>2.4)figure(I.collector,lerp(1560,900,k),576+bob(T)+(walking?-Math.abs(Math.sin(T*7))*9:0),470,T,true,.6);
 X.restore();evening(T,.25+.45*span(T,0,14))}
function page2(T){
 const cut=span(T,2.6,3.4),lift=span(T,4.8,5.3);
 if(cut<1){X.save();camera(1+.09*span(T,0,3.4),860,470);river(T,70);sunset(T,true);deck(bob(T));
  const shake=T>1&&T<1.9?Math.sin(T*46)*3*(1.9-T):0;
  figure(I.kneel,860+shake,590+bob(T),335,T,false);X.restore();evening(T,FXSET.sunset?.7:.6)}
 if(cut>0){X.save();X.globalAlpha=cut;camera(1.03+.14*span(T,5,11),560,430);
  if(I.shut){cover(X,I.shut,1,.5,.5);if(lift>0){X.globalAlpha=cut*lift;X.save();X.translate(0,(1-lift)*14);cover(X,I.open,1.002,.5,.5);X.restore()}}else cover(X,I.open,1,.5,.5);
  X.globalAlpha=cut;dusk();
  X.globalAlpha=1;
  if(T>5.4){const a=span(T,5.4,6.2),tx=590,ty=465;X.globalCompositeOperation='lighter';glow(tx,ty,190,'255,205,130',a*(.2+.07*Math.sin(T*2.4)));
   const p=(T-5.6)%2.8;if(p>0&&p<.8){const s=Math.sin(p/.8*Math.PI);X.strokeStyle=`rgba(255,250,225,${s})`;X.lineWidth=2.5;X.beginPath();const gx=545+p*110,gy=440;X.moveTo(gx-22*s,gy);X.lineTo(gx+22*s,gy);X.moveTo(gx,gy-22*s);X.lineTo(gx,gy+22*s);X.stroke();glow(gx,gy,34,'255,245,210',s*.8)}
   const r=rnd(9);for(let i=0;i<26;i++){const u=(r()+T*.07*(0.5+r()))%1;glow(tx-170+r()*340+Math.sin(T+i)*14,ty+30-u*260,3+r()*4,'255,232,180',a*Math.sin(u*Math.PI)*.8)}}
  X.restore()}}
/* page 3: she reads; the page folds into a letter, turns over, and the memory draws itself */
const readScene=make(W,H),paper=make(W,H,g=>{g.fillStyle='#f2e6c8';g.fillRect(0,0,W,H);const r=rnd(140);for(let i=0;i<2600;i++){g.fillStyle=`rgba(120,90,50,${r()*.09})`;g.fillRect(r()*W,r()*H,1+r()*3,1)}});
let lines,mem;
function prepareMemory(){mem=make(W,H,g=>{g.fillStyle='#f5f2ea';g.fillRect(0,0,W,H);cover(g,I.memory,1,.5,.5)});
 lines=make(W,H,g=>{g.drawImage(mem,0,0);const d=g.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const l=p[i]*.3+p[i+1]*.59+p[i+2]*.11;p[i]=40;p[i+1]=32;p[i+2]=34;p[i+3]=cl((150-l)/70)*255}g.putImageData(d,0,0)})}
function reading(T){const g=readScene.getContext('2d'),fy=lerp(.04,.92,span(T,.8,4.6)),z=1.02+.05*span(T,0,6);
 cover(g,I.read,z,.5,fy);
 if(I.blink&&((T>1.9&&T<2.08)||(T>4.9&&T<5.06))){const s=Math.max(W/I.read.width,H/I.read.height)*z,iw=I.read.width*s,ih=I.read.height*s,ox=(W-iw)*.5,oy=(H-ih)*fy;
  g.save();g.beginPath();g.rect(ox+iw*.66,oy+ih*.24,iw*.17,ih*.09);g.clip();g.drawImage(I.blink,ox,oy,iw,ih);g.restore()}
 dusk(g);return readScene}
function blobs(g,k,seed,reach){const r=rnd(seed);g.beginPath();for(const [x,y] of[[560,350],[850,350],[700,300],[300,200],[1100,200],[420,500],[980,500],[700,80],[120,420],[1280,420]]){const R=k*k*reach*(.7+r()*.6);if(R<1)continue;g.moveTo(x+R,y);for(let a=0;a<6.3;a+=.3){const q=R*(1+Math.sin(a*5+x)*.14+Math.sin(a*11+y)*.07);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}}}
const scene=make(W,H);
function memory(T){const g=scene.getContext('2d'),d=span(T,8,10),c=span(T,9.4,12);g.drawImage(paper,0,0);
 g.fillStyle=`rgba(245,242,234,${span(T,7.6,8.4)})`;g.fillRect(0,0,W,H);
 if(d>0){g.save();blobs(g,d,3,420);g.clip();g.drawImage(lines,0,0);g.restore()}
 if(c>0){g.save();blobs(g,c,8,520);g.clip();g.drawImage(mem,0,0);g.restore()}
 return scene}
function third(img,sy,hinge,dir,f,flare=.2){const c=Math.cos(f*Math.PI),s=Math.sin(f*Math.PI),to=c>0?dir:-dir,N=50;
 for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,y0=hinge+to*u0*200*Math.abs(c),y1=hinge+to*u1*200*Math.abs(c),per=1+s*(u0+u1)/2*flare,w=W*per,y=Math.min(y0,y1),h=Math.abs(y1-y0)+.8,src=dir>0?u0:1-u0-1/N;
  X.drawImage(c>0?img:paper,0,(c>0?sy:200)+src*200,W,200/N,W/2-w/2,y,w,h)}
 const end=hinge+to*200*Math.abs(c),per=1+s*flare;X.fillStyle=`rgba(70,40,20,${c>0?(1-c)*.35:(1+c)*.3})`;X.beginPath();X.moveTo(0,hinge);X.lineTo(W,hinge);X.lineTo(W/2+W*per/2,end);X.lineTo(W/2-W*per/2,end);X.fill()}
function page3(T){
 if(T<5.4){X.drawImage(reading(T),0,0);if(!FXSET.sunset)evening(T,.45);glow(900,470,260,'255,214,150',.14+.05*Math.sin(T*3));return}
 const shrink=span(T,5.4,6),grow=span(T,7.9,8.8),sc=lerp(lerp(1,.6,shrink),1,grow),
  a=span(T,5.9,6.5)-span(T,7.8,8.5),b=span(T,6.4,7)-span(T,7.6,8.3),turn=span(T,6.9,7.8),img=turn>.5?memory(T):reading(5.4);
 const t=X.createRadialGradient(700,260,40,700,300,860);t.addColorStop(0,'#6a4a5e');t.addColorStop(.5,'#2c2038');t.addColorStop(1,'#130e1e');X.fillStyle=t;X.fillRect(0,0,W,H);
 X.save();const s=Math.abs(Math.cos(turn*Math.PI)),up=Math.sin(turn*Math.PI);X.translate(700,300-up*80);X.scale(sc*(1+up*.08),sc*Math.max(.02,s));X.rotate(-up*.09);X.translate(-700,-300);
 X.save();X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=40*shrink*(1-grow);X.shadowOffsetY=18*shrink+up*60;X.fillStyle='#f2e6c8';X.fillRect(0,b>.5?200:0,W,(b>.5?0:200)+200+(a>.5?0:200));X.restore();
 X.drawImage(img,0,200,W,200,0,200,W,200);
 if(a>=b){third(img,0,200,-1,b);third(img,400,400,1,a)}else{third(img,400,400,1,a);third(img,0,200,-1,b)}
 if(a>.999&&b>.999){X.drawImage(paper,0,200,W,200,0,200,W,200);X.strokeStyle='#4a3050';X.lineWidth=2;const r=rnd(150);if(turn<.5)for(let row=0;row<3;row++){let x=380;while(x<980){const w=34+r()*66;X.beginPath();let px=x;X.moveTo(px,250+row*42);while(px<x+w){const q=7+r()*7;X.bezierCurveTo(px+q*.2,236+row*42-r()*8,px+q*1.1,258+row*42,px+q,250+row*42-r()*5);px+=q}X.stroke();x+=w+17}}}
 X.restore();}
/* ---- pages 4 to 18: one painting each, a slow camera, small effects; edits of the same painting give blinks and changes ---- */
/* cam [z0,x0,y0,z1,x1,y1,seconds]; glow [x,y,r,'r,g,b',strength]; glint [x,y,w,h,n]; motes [x,y,w,h,n]; blink {rect,at}; swap [edit,from] */
function inkLayers(img,fy=.5){const m=make(W,H,g=>{g.fillStyle='#f5f2ea';g.fillRect(0,0,W,H);cover(g,img,1,.5,fy)});
 const l=make(W,H,g=>{g.drawImage(m,0,0);const d=g.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const v=p[i]*.3+p[i+1]*.59+p[i+2]*.11;p[i]=40;p[i+1]=32;p[i+2]=34;p[i+3]=cl((150-v)/70)*255}g.putImageData(d,0,0)});return [m,l]}
let INK=null,inkFor='';
const inkScene=make(W,H);
/* page 13: the last boat draws away into the mist, smaller and fainter, its lantern going with it.
   The numbers are places on the painting (3061 across), so the boat starts exactly where it was painted */
function leaving(g,T){const k=calm?0:ease(cl((T-4.2)/11)),u=W/3061,x=lerp(1143,1440,k)*u,y=(lerp(590,505,k)+Math.sin(T*1.7)*3*(1-k*.6))*u,z=lerp(1,.4,k),b=I['p12-boat'];
 g.save();g.translate(x,y);g.scale(z*u,z*u);g.globalAlpha=lerp(1,.35,k);g.drawImage(b,708-1143,424-590,634,344);g.restore();
 const lx=x+90*u*z,ly=y-95*u*z,lit=(.8+.12*Math.sin(T*3.1))*lerp(1,.6,k);
 g.save();const halo=(px,py,r,a)=>{const h=g.createRadialGradient(px,py,0,px,py,r);h.addColorStop(0,`rgba(255,206,122,${a})`);h.addColorStop(1,'rgba(255,206,122,0)');g.fillStyle=h;g.fillRect(px-r,py-r,2*r,2*r)};
 halo(lx,ly,34*z+6,lit);halo(lx,ly,7*z+2,lit);
 for(let i=1;i<7;i++){g.fillStyle=`rgba(255,200,115,${lit*(.42-i*.055)})`;g.fillRect(lx-7*z+Math.sin(T*3+i*1.7)*i*1.3*z,y+(18+i*10)*z,14*z,2.5*z)}g.restore()}
function painting(g,key,T){const f=FX[key]||{},img=I[key];if(!img){g.fillStyle='#f5f2ea';g.fillRect(0,0,W,H);return}
 if(f.lift&&I[f.lift[0]]&&I[f.lift[1]]){cover(g,I[f.lift[0]],1,.5,.5);leaving(g,T)}else cover(g,img,1,.5,f.fy??.5);
 if(f.swap&&I[f.swap[0]]&&T>f.swap[1]){g.globalAlpha=span(T,f.swap[1],f.swap[1]+(f.swap[2]||.5));cover(g,I[f.swap[0]]);g.globalAlpha=1}
 const b=f.blink;if(b&&I[b[0]]&&b[1].some(a=>T>a&&T<a+.18)){g.save();g.beginPath();g.rect(...b[2]);g.clip();cover(g,I[b[0]]);g.restore()}}
function effects(key,T){const f=FX[key]||{};
 for(const [x,y,r,c,a] of f.glow||[])glow(x,y,r,c,a*(.85+.15*Math.sin(T*2.3+x)));
 (f.glint||[]).forEach(([x,y,w,h,n],j)=>{const r=rnd(31+j);for(let i=0;i<n;i++){const px=x+r()*w+Math.sin(T*.6+i)*8,py=y+r()*h,a=Math.pow(Math.abs(Math.sin(T*(.8+r())+i)),8)*.9;X.fillStyle=`rgba(255,248,220,${a})`;X.fillRect(px,py,6+r()*20,1.8)}});
 (f.motes||[]).forEach(([x,y,w,h,n],j)=>{const r=rnd(77+j);for(let i=0;i<n;i++){const u=(r()+T*.05*(.5+r()))%1,px=x+r()*w+Math.sin(T+i)*12,py=y+h*(1-u);glow(px,py,2.5+r()*3.5,'255,234,190',Math.sin(u*Math.PI)*.75)}});
 for(const [x,y,s] of f.steam||[])for(let i=0;i<5;i++){const u=(T*.16+i/5)%1;glow(x+Math.sin(T+i*2)*14*u,y-u*130,10+u*26,'255,255,255',s*Math.sin(u*Math.PI))}
 if(f.mist){const r=rnd(5);for(let i=0;i<14;i++){const x=(r()*1700+T*(8+r()*12))%1700-150;glow(x,f.mist+r()*70,90+r()*90,'255,250,245',.12)}}}
/* page 11: when he sees the tin he goes back. Ink runs out from it until only he and the tin have colour,
   the dust slows, and one red wrapper keeps falling */
const past=make(W,H),held11=make(W,H),mask11=make(W,H);let pastFor=null;
function inkRoom(img,fy){if(pastFor===img)return;pastFor=img;const g=past.getContext('2d');cover(g,img,1,.5,fy);
 const d=g.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const v=cl(((p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255-.5)*1.45+.54);p[i]=34+v*211;p[i+1]=30+v*212;p[i+2]=33+v*201}g.putImageData(d,0,0)}
function wash(T,img,fy){const k=span(T,2.2,3.5)-span(T,5.3,6.3);if(k<=0||!img)return;inkRoom(img,fy);const g=held11.getContext('2d');
 g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.drawImage(past,0,0);
 /* it runs outwards from the tin with a soft, wet, uneven edge, and drains back the same way */
 if(k<1){g.globalCompositeOperation='destination-in';const R=k*1250,q=mask11.getContext('2d');q.clearRect(0,0,W,H);
  for(let i=0;i<15;i++){const an=i*2.4,d=i?R*.5:0,rr=Math.max(1,R*(i?.62+.16*Math.sin(i*5):1)),x=880+Math.cos(an)*d,y=355+Math.sin(an)*d*.7,c=q.createRadialGradient(x,y,rr*.55,x,y,rr);c.addColorStop(0,'#000');c.addColorStop(1,'#0000');q.fillStyle=c;q.fillRect(0,0,W,H)}
  g.drawImage(mask11,0,0)}
 /* he and the tin keep their colour */
 g.globalCompositeOperation='destination-out';
 for(const [x,y,rx,ry] of[[752,318,205,300],[880,355,125,95]]){g.save();g.translate(x,y);g.scale(rx/100,ry/100);const m=g.createRadialGradient(0,0,58,0,0,108);m.addColorStop(0,'#000');m.addColorStop(1,'#0000');g.fillStyle=m;g.fillRect(-110,-110,220,220);g.restore()}
 X.drawImage(held11,0,0)}
/* the empty wrapper (make_wrapper.py): drawn in thin upright strips, so it can flutter in the air and sag where it rests */
const bent=make(680,340);
function scrap(x,y,tw,flip,s,T=0,flutter=0,sag=0,sunk=false){const img=I.wrapper;if(!img)return;const g=bent.getContext('2d'),N=34,sw=img.width/N;g.clearRect(0,0,680,340);
 for(let i=0;i<N;i++){const u=(i+.5)/N*2-1,dy=sag*u*u*62+flutter*Math.sin(u*3.1-T*6)*26*Math.abs(u);g.drawImage(img,i*sw,0,Math.min(sw+1,img.width-i*sw),img.height,i*sw,51-sag*22+dy,sw+1,img.height)}
 X.save();X.translate(x,y);X.rotate(tw);X.scale(s,s*flip);if(sunk){X.globalCompositeOperation='multiply';X.globalAlpha*=.85}   /* lets the painting's ink lines show through it */
 else{X.shadowColor='rgba(40,10,10,.32)';X.shadowBlur=8;X.shadowOffsetY=5}X.drawImage(bent,-31,-15.5,62,31);X.restore()}
function dust(T){const r=rnd(211);for(let i=0;i<46;i++){const x=r()*W+Math.sin(T*.9+i)*16,y=(r()*H+T*(16+r()*28))%H,s=1+r()*1.6;glow(x,y,s*2.8,'255,236,196',.35);X.fillStyle='rgba(255,250,232,.6)';X.beginPath();X.arc(x,y,s*.6,0,7);X.fill()}}
function scenePage(T){const real=T,stop=PAGES[p].pic==='p11-tin';let hold=0;
 if(stop){hold=span(real,2.2,3.2)-span(real,5.3,6.3);if(!calm)T=real<2.2?real:real<5.4?2.2:real-3.2}
 const P=PAGES[p],key=P.pic,f=FX[key]||{},c=f.cam||[1.02,700,300,1.09,700,300,14],k=span(T,0,c[6]),z=lerp(c[0],c[3],k),fx=lerp(c[1],c[4],k),fy=lerp(c[2],c[5],k);
 X.save();if(stop)camera(1.02+.27*span(real,1.4,5.6)-.13*span(real,5.6,9),745,165);else if(f.wide){const w=span(T,f.wide[0],f.wide[1]);camera(lerp(z,1.02,w),lerp(fx,700,w),lerp(fy,300,w))}else camera(z,fx,fy);
 if(key==='p7-pier')camera(1+.8*span(T,11.6,14.6),985,372);
 if(P.ink){if(inkFor!==key&&I[key]){INK=inkLayers(I[key],f.fy??.5);inkFor=key}
  const g=inkScene.getContext('2d'),d=span(T,.2,2.4),col=span(T,1.6,4.2);g.drawImage(paper,0,0);g.fillStyle='rgba(245,242,234,.85)';g.fillRect(0,0,W,H);
  if(INK){if(col<1&&d>0){g.save();blobs(g,d,3,520);g.clip();g.drawImage(INK[1],0,0);g.restore()}
   if(col>=1)painting(g,key,T);else if(col>0){g.save();blobs(g,col,8,520);g.clip();g.drawImage(INK[0],0,0);g.restore()}}
  X.drawImage(inkScene,0,0)}
 else painting(X,key,T);
 if(stop)wash(real,I[key],f.fy??.5);
 if(key==='p7-pier')scrap(983,374,-.34+Math.sin(T*1.1)*.012,.95,.72,T,0,.9,true);   /* small and nearly still: a thing to find, not a thing that shouts */
 effects(key,T);
 /* another look blooms over the page: the past coming back, or colour reaching the ink */
 if(f.bloom){const [other,at,x,y]=f.bloom,b=span(T,at,at+(key==='e-p18-then'?4:3.5));const gone=f.back?span(T,f.back,f.back+1.5):0;if(b>0&&gone<1&&I[other]){X.save();X.globalAlpha=1-gone;if(b<1){X.beginPath();const R=b*b*1500;for(let a=0;a<6.3;a+=.15){const q=R*(1+Math.sin(a*5)*.13+Math.sin(a*11+2)*.06);X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.clip()}cover(X,I[other]);X.restore()}}
 if(key==='e-p18-then')warmth(T,f);
 if(f.tear&&I[f.tear[0]]&&T>f.tear[1]){X.globalAlpha=span(T,f.tear[1],f.tear[1]+1.4);cover(X,I[f.tear[0]]);X.globalAlpha=1}
 if(key==='e1-dusk'){const a=span(T,3,8);for(const [x,y,q] of[[566,418,44],[548,470,26],[200,372,18],[1050,366,20],[1180,372,16],[905,380,14],[1290,360,18]]){X.save();X.globalCompositeOperation='lighter';glow(x,y,q*(1+.06*Math.sin(T*3+x)),'255,190,100',a*.8);X.restore()}}
 X.restore();
 if(key==='e1-dusk')evening(T,span(T,1,9)*.95);
 if(stop){if(hold>0){const g=X.createRadialGradient(730,250,230,730,300,860);g.addColorStop(0,'rgba(20,14,30,0)');g.addColorStop(1,`rgba(20,14,30,${hold*.4})`);X.fillStyle=g;X.fillRect(0,0,W,H)}
  dust(real<2.2?real:real<5.4?2.2+(real-2.2)*.15:real-2.72);
  if(real>2.4&&real<9){const k=(real-2.4)/6.4;X.save();X.globalAlpha=1-span(k,.75,1);scrap(lerp(430,465,k)+Math.sin(real*.9)*14,lerp(-30,330,k),Math.sin(real*.8)*.45,.6+.4*Math.abs(Math.cos(real*.8)),.85,real,.15,0,true);X.restore()}}}
const both=make(W,H);
/* page 18: warmth runs out from the sweet, then the young and the old are there together for one breath */
function warmth(T,f){const [other,at,x,y]=f.bloom,b=span(T,at,at+4),R=b*b*1500;
 if(b>0&&b<1){const g=X.createRadialGradient(x,y,Math.max(0,R-90),x,y,R+130);g.addColorStop(0,'rgba(255,190,110,0)');g.addColorStop(.45,`rgba(255,196,112,${.75*(1-b*.6)})`);g.addColorStop(1,'rgba(255,190,110,0)');X.save();X.globalCompositeOperation='lighter';X.fillStyle=g;X.fillRect(0,0,W,H);X.restore()}
 glow(x,y,120+30*Math.sin(T*2),'255,170,90',.4*span(T,at-1,at));
 const a=span(T,11.3,12.5)-span(T,13.3,14.9);if(a>0&&I['e-p18-then']){/* only the two of them turn; the river stays in colour */
  const g=both.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);cover(g,I['e-p18-then']);g.globalCompositeOperation='destination-in';
  g.save();g.translate(690,320);g.scale(1,.8);const m=g.createRadialGradient(0,0,130,0,0,290);m.addColorStop(0,'#000');m.addColorStop(1,'#0000');g.fillStyle=m;g.fillRect(-700,-500,1400,1000);g.restore();
  X.globalAlpha=a*.6;X.drawImage(both,0,0);X.globalAlpha=1;glow(x,y-110,430,'255,226,170',a*.3)}}
/* last page: the story's words, wrapped like his sweets */
/* a sheet of handmade paper for the basket to rest on: torn edges, long fibres and faint tea-coloured blooms */
let saa=null;
function handmade(){return make(W,H,g=>{const r=rnd(77);
 g.fillStyle='#8a6a50';g.fillRect(0,0,W,H);for(let i=0;i<260;i++){g.strokeStyle=`rgba(60,36,22,${r()*.14})`;g.lineWidth=1+r()*5;const x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);g.lineTo(x+120+r()*300,y+r()*6-3);g.stroke()}
 const edge=[];for(const [x0,y0,x1,y1] of[[34,22,1366,16],[1366,16,1372,582],[1372,582,28,586],[28,586,34,22]]){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/11);for(let i=0;i<n;i++)edge.push([x0+(x1-x0)*i/n+r()*7-3.5,y0+(y1-y0)*i/n+r()*7-3.5])}
 const sheet=()=>{g.beginPath();edge.forEach(([x,y])=>g.lineTo(x,y));g.closePath()};
 g.save();g.shadowColor='rgba(40,20,10,.5)';g.shadowBlur=22;g.shadowOffsetY=8;sheet();g.fillStyle='#f3e8cd';g.fill();g.restore();g.save();sheet();g.clip();
 for(let i=0;i<70;i++){const x=r()*W,y=r()*H,R=30+r()*150,q=g.createRadialGradient(x,y,0,x,y,R),c=r()<.5?'176,130,80':'255,251,236';q.addColorStop(0,`rgba(${c},${.08+r()*.12})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R)}
 for(let i=0;i<1500;i++){const x=r()*W,y=r()*H,a=r()*6.3,l=8+r()*34;g.strokeStyle=r()<.7?`rgba(140,104,62,${.1+r()*.22})`:`rgba(255,253,244,${.35+r()*.4})`;g.lineWidth=.5+r()*1.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+r()*10-5,y+Math.sin(a)*l*.5+r()*10-5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 for(let i=0;i<2200;i++){g.fillStyle=`rgba(110,78,44,${r()*.16})`;g.fillRect(r()*W,r()*H,1+r()*2,1+r())}
 g.restore()})}
/* the only instruction on the page, on a sweet-shop tag tied with red thread */
function shopTag(T){const words='Tap each sweet to unwrap a word';X.save();X.font='700 27px Mali,system-ui';const w=X.measureText(words).width+110,h=62;
 X.translate(700,78);X.rotate(-.012+(calm?0:Math.sin(T*1.1)*.004));
 X.save();X.shadowColor='rgba(70,40,15,.3)';X.shadowBlur=9;X.shadowOffsetY=4;X.fillStyle='#d9b584';X.beginPath();for(const [x,y] of[[-w/2+26,-h/2],[w/2,-h/2+2],[w/2-2,h/2],[-w/2+26,h/2-1],[-w/2,11],[-w/2,-12]])X.lineTo(x,y);X.closePath();X.fill();X.restore();
 const r=rnd(31);for(let i=0;i<500;i++){X.fillStyle=`rgba(100,66,34,${r()*.16})`;X.fillRect(-w/2+24+r()*(w-26),-h/2+2+r()*(h-4),1+r()*3,1)}
 X.strokeStyle='rgba(122,78,40,.6)';X.lineWidth=1.6;X.setLineDash([9,6]);X.strokeRect(-w/2+44,-h/2+8,w-54,h-16);X.setLineDash([]);
 X.fillStyle='#f3e8cd';X.beginPath();X.arc(-w/2+22,0,7,0,7);X.fill();X.strokeStyle='#8a5c34';X.lineWidth=2;X.stroke();
 X.strokeStyle='#b23a2c';X.lineWidth=2.6;X.lineCap='round';X.beginPath();X.moveTo(-w/2+22,0);X.bezierCurveTo(-w/2-30,-8,-w/2-64,-44,-w/2-34,-56);X.bezierCurveTo(-w/2-12,-62,-w/2-16,-26,-w/2+22,0);X.moveTo(-w/2+22,0);X.bezierCurveTo(-w/2-22,10,-w/2-40,34,-w/2-70,30);X.stroke();
 X.fillStyle='#4a2c1a';X.textAlign='center';X.textBaseline='middle';X.fillText(words,18,1);X.restore()}
function basketPage(T){if(!saa)saa=handmade();X.drawImage(saa,0,0);glow(700,380,430,'255,214,150',.22);
 if(I.basket){const h=450,w=I.basket.width*h/I.basket.height;X.save();X.shadowColor='rgba(110,80,50,.22)';X.shadowBlur=18;X.shadowOffsetY=8;X.drawImage(I.basket,700-w/2,362-h/2,w,h);X.restore()}
 shopTag(T)}
/* the ending nobody is told about. Once every sweet has been unwrapped the page is left alone to be read, then the
   colour drains, the words, sweets and basket fade to bare paper, and the two of them surface in ink, side by side.
   Seconds after the last sweet: */
const END={drain:.3,gone:2.6,lines:4.8,wash:6.4,gold:10.4,flash:12.6,card:12.68};   /* seconds after the last sweet is unwrapped */
let endAt=0,endInk=null;const opened=new Set();
const veil=make(W,H);
/* the blooms of the page turn, as points, at k of the way across */
function washBlooms(k,seed){const r=rnd(seed);return [[200,150],[700,120],[1200,170],[420,470],[980,450],[700,320],[60,520],[1340,500]].map(([x,y])=>{const R=k*(260+r()*200),b=[];for(let a=0;a<6.3;a+=.3){const q=R*(1+Math.sin(a*5+x)*.13);b.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}return b})}
function ending(){if(!endAt||!PAGES[p]?.basket)return;const t=(performance.now()-endAt)/1000,drain=ease(cl((t-END.drain)/2)),gone=ease(cl((t-END.gone)/2));
 if(drain>0){X.save();X.globalCompositeOperation='saturation';X.globalAlpha=drain;X.fillStyle='#808080';X.fillRect(0,0,W,H);X.restore()}
 /* the basket page leaves by the same wash that turns every page; the sweets and tickets lie over the canvas, so the
    same blooms are cut out of them too. `stay` is how much of the old page is still left inside what has not washed */
 const w=cl((t-END.gone)/1.3),stay=1-ease(cl((w-.67)/.33)),blooms=washBlooms(ease(w),p+3),cut=g=>{g.beginPath();g.rect(0,0,W,H);for(const b of blooms){b.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()}};
 if(w>0){if(calm){X.save();X.globalAlpha=ease(w);X.fillStyle='#f5f2ea';X.fillRect(0,0,W,H);X.restore()}else{
  const g=veil.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#f5f2ea';g.fillRect(0,0,W,H);
  g.globalCompositeOperation='destination-out';g.globalAlpha=stay;cut(g);g.fill('evenodd');X.drawImage(veil,0,0)}}
 const img=I['p4-sweet'];
 if(img&&t>END.lines){if(!endInk)endInk=inkLayers(img,.5);const d=ease(cl((t-END.lines)/2.6)),c=ease(cl((t-END.wash)/3.2));
  X.save();camera(1+.07*ease(cl((t-END.lines)/22)),700,330);
  if(calm){X.globalAlpha=c;X.drawImage(endInk[0],0,0)}else{
   if(c<1&&d>0){X.save();blobs(X,d,3,520);X.clip();X.globalAlpha=.9;X.drawImage(endInk[1],0,0);X.restore()}
   if(c>0){X.globalAlpha=c;X.drawImage(endInk[0],0,0)}}
  /* the sweet between them charges like a flashbulb: the light draws in, brightens and flickers faster */
  const q=cl((t-END.gold)/(END.flash-END.gold));X.globalAlpha=1;if(q>0&&!calm){const a=Math.min(1,q*1.4)*(.86+.14*Math.sin(q*q*60));
   halo(704,297,lerp(210,64,q*q),[[0,`rgba(255,250,225,${a})`],[.35,`rgba(255,205,95,${.8*a})`],[1,'rgba(255,180,70,0)']]);halo(704,297,6+22*q*q,[[0,`rgba(255,255,255,${q})`],[1,'rgba(255,255,255,0)']])}
  X.restore()}
 if(t>END.card)envelopeEnd(t-END.card);
 /* one bright flash, and the moment is caught */
 const f=t-END.flash;if(f>0&&f<1.2&&!calm){X.save();X.globalAlpha=f<.07?f/.07:1-ease(cl((f-.16)/1));X.fillStyle='#fffcf2';X.fillRect(0,0,W,H);X.restore()}
 const fin=$('fin'),a=ease(cl((t-END.card-(calm?1:9.2))/1));fin.hidden=a<=0;fin.style.opacity=a;
 /* the buttons and words leave with the page; a tap once it is still brings the buttons back */
 const el=$('sweets');el.style.filter=`grayscale(${drain})`;el.style.opacity=calm?1-ease(w):stay;el.style.visibility=w<1?'':'hidden';
 const k=el.clientWidth/W,at=([x,y])=>(x*k).toFixed(1)+' '+(y*k).toFixed(1);
 el.style.clipPath=w>0&&!calm?`path(evenodd,"M0 0H${(W*k).toFixed(1)}V${(H*k).toFixed(1)}H0Z${blooms.map(b=>'M'+b.map(at).join('L')+'Z').join('')}")`:'';
}
function halo(x,y,R,stops){const g=X.createRadialGradient(x,y,0,x,y,R);for(const [k,c] of stops)g.addColorStop(k,c);X.fillStyle=g;X.fillRect(-100,-100,W+200,H+200)}
function endReset(){endAt=0;opened.clear();$('fin').hidden=true;const e=$('sweets');e.style.opacity=e.style.filter=e.style.visibility=e.style.clipPath=''}
const DRAW=[page1,page2,page3];while(DRAW.length<PAGES.length)DRAW.push(PAGES[DRAW.length].basket?basketPage:scenePage);
const KEEP=[['ลูกอม','lûug-om','sweet',636,262],['จดหมาย','jòd-mǎai','letter',766,266],['เรือ','ruea','boat',574,346],['กล่อง','glòhng','box, tin',702,340],['ที่เดิม','têe doem','the usual place',828,354],['ท่าเรือ','tâa ruea','pier',634,428],['รอ','roh','to wait',768,432],['อร่อย','à-ròi','tasty, good to eat',700,500]];
/* the cover: a sealed envelope. A tap breaks the seal and the sheet inside unfolds into page 1 */
let closed=true,opening=0;
const first=make(W,H);
/* the opening: the envelope faces you, the title is brushed on it, then it turns over */
let introAt=0,front=null;
const introOn=()=>!calm&&FXSET.intro&&(performance.now()-introAt)/1000<(FXSET.intro===2?7.9:6.6);
/* seconds: when the brush first touches, and (in introPage) how long it writes and when the envelope turns */
const WRITE_AT=.4;
function introPage(){const B=FXSET.intro===2,t=(performance.now()-introAt)/1000,img=I['env-shut'];
 const g=X.createRadialGradient(700,270,40,700,300,900);g.addColorStop(0,'#6a4a52');g.addColorStop(.55,'#2c2030');g.addColorStop(1,'#120d1a');X.fillStyle=g;X.fillRect(0,0,W,H);if(!img)return;
 const turnAt=B?6.7:5.4;
 faceUp(span(t,turnAt,turnAt+1.1),B?1.42:1.3,cl((t-WRITE_AT)/(B?5.2:4)),FXSET.title,B?440:405)}
/* the envelope facing the reader (f 0) or turned over to its seal (f 1), with q of the words written on its face */
function faceUp(f,big,q,key,tw,dy=0){const img=I['env-shut'];if(!img)return;const EW=480,eh=img.height*EW/img.width,size=lerp(big,1,f);
 if(!front){front=make(img.width,img.height,c=>{c.drawImage(img,0,0);c.globalCompositeOperation='source-atop';const q=c.createLinearGradient(0,0,img.width,img.height);q.addColorStop(0,'rgba(243,232,204,.93)');q.addColorStop(1,'rgba(226,209,172,.93)');c.fillStyle=q;c.fillRect(0,0,img.width,img.height);const r=rnd(23);for(let i=0;i<900;i++){c.fillStyle=`rgba(120,90,50,${r()*.12})`;c.fillRect(r()*img.width,r()*img.height,2+r()*4,1.5)}})}
 const sx=Math.max(.02,Math.abs(Math.cos(f*Math.PI))),mid=500-eh/2;
 X.save();X.translate(700,mid+dy-Math.sin(f*Math.PI)*50);X.scale(size*sx,size*(1+Math.sin(f*Math.PI)*.06));X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;X.shadowOffsetY=16;X.drawImage(f<.5?front:img,-EW/2,-eh/2,EW,eh);X.shadowColor='transparent';
 if(f<.5){const ink=I[key+'-ink'];if(ink)writeTitle(q,-tw/2,-ink.height*tw/ink.width/2+4,tw,key)}
 X.restore()}
/* the title is written as a hand would: title-time says when the brush reaches each dot of ink,
   so the ink follows the pen path stroke by stroke, letter by letter */
let pen=null;
function writeTitle(q,x,y,w,key){const img=I[key+'-ink'],when=I[key+'-time'];if(!img||!when||q<=0)return;
 if(!pen||pen.of!==img){const read=m=>make(img.width,img.height,g=>g.drawImage(m,0,0)).getContext('2d').getImageData(0,0,img.width,img.height);
  const ink=read(img),time=read(when).data,all=ink.data,n=all.length/4,shown=new ImageData(new Uint8ClampedArray(all),img.width,img.height),due=Array.from({length:256},()=>[]);
  for(let i=0;i<n;i++){shown.data[i*4+3]=0;if(all[i*4+3])due[time[i*4]].push(i*4+3)}
  pen={of:img,all,shown,due,upto:-1,c:make(img.width,img.height)}}
 const level=Math.min(255,Math.floor(q*255));
 if(level!==pen.upto){if(level<pen.upto){for(let i=3;i<pen.shown.data.length;i+=4)pen.shown.data[i]=0;pen.upto=-1}
  for(let l=pen.upto+1;l<=level;l++)for(const i of pen.due[l])pen.shown.data[i]=pen.all[i];
  pen.upto=level;pen.c.getContext('2d').putImageData(pen.shown,0,0)}
 X.drawImage(pen.c,x,y,w,img.height*w/img.width)}
function night(){const g=X.createRadialGradient(700,270,40,700,300,900);g.addColorStop(0,'#6a4a52');g.addColorStop(.55,'#2c2030');g.addColorStop(1,'#120d1a');X.fillStyle=g;X.fillRect(0,0,W,H)}
/* t seconds into the unfolding of `sheet` from the envelope; run backwards it puts the letter away again */
function envelopeAt(t,sheet,bob){
 const open=t>.5,drop=span0(t,.5,.9),slide=span0(t,.9,1.9),unf=span0(t,2.1,3.5),img=open?I['env-open']:I['env-shut'];
 /* the envelope: 480 wide, lowered as it opens to leave room for the letter to rise */
 const EW=480,eh=img?img.height*EW/img.width:0,bot=lerp(500,570,drop)+bob,lip=open?bot-eh*.656:bot-eh,env=()=>{if(img)X.drawImage(img,700-EW/2,bot-eh,EW,eh)};
 /* the sheet is folded once, side to side, so it goes in as a card (260 by 223) and not as a thin strip; once it is
    clear the camera closes in, it opens like a card, and fills the screen */
 const k=260/700,body=bot-lip,cy=lerp(lip+body/2+6,lip-125,slide),zoom=span0(t,2.9,4.5),z=Math.pow(1/k,zoom),sy=lerp(cy,300,span0(t,2,3.3));
 X.save();if(t>2){X.translate(700,sy);X.scale(z,z);X.translate(-700,-cy)}
 X.globalAlpha=1-span0(t,3,3.8);env();X.globalAlpha=1;
 if(t<=0){X.restore();return {bot,eh}}
 glow(700,360,60+span0(t,0,.7)*420,'255,206,130',.6*(1-span0(t,.4,1.4)));
 if(open){
  card(sheet,cy,k,z,1-unf,zoom);
  /* the front of the envelope stays in front until the letter is clear of it */
  if(t<=2&&img){X.save();X.beginPath();X.moveTo(700-EW/2-2,lip+4);X.lineTo(700,lip+eh*.27);X.lineTo(700+EW/2+2,lip+4);X.lineTo(700+EW/2+2,bot+2);X.lineTo(700-EW/2-2,bot+2);X.closePath();X.clip();env();X.restore()}}
 X.restore();return {bot,eh}}
/* a sheet folded down its middle; shut 1 leaves the left half lying over the right, its back showing. The left half
   swings on the crease in true perspective: its free edge comes towards the reader, looks taller, and lays down flat.
   It is drawn in thin upright strips, each at its own depth */
function card(sheet,cy,k,z,shut,zoom){const half=W/2,a=shut*Math.PI,c=Math.cos(a),s=Math.sin(a),D=2300,N=70;
 /* where the strip u from the crease lands: across, and how much larger it looks */
 const at=u=>{const p=D/(D-u*s);return [half-u*c*p,p]},front=c>0;
 X.save();X.translate(700,cy);X.scale(k,k);X.translate(-half-half/2*shut,-H/2);
 X.save();X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=18+40*zoom*(1-zoom);X.shadowOffsetY=6+28*zoom*(1-zoom);X.fillStyle='#f2e6c8';X.fillRect(half,0,half,H);X.restore();
 X.drawImage(sheet,half,0,half,H,half,0,half,H);
 const edge=()=>{const t=[],b=[];for(let i=0;i<=14;i++){const [x,p]=at(half*i/14);t.push([x,H/2-H/2*p]);b.push([x,H/2+H/2*p])}X.beginPath();for(const [x,y] of t.concat(b.reverse()))X.lineTo(x,y);X.closePath()};
 /* the swinging half throws its shadow on whatever lies under it */
 if(s>.01){X.save();X.translate(s*(c<0?34:-34),s*46);edge();X.fillStyle=`rgba(40,20,10,${.26*s})`;X.shadowColor=`rgba(40,20,10,${.5*s})`;X.shadowBlur=40;X.fill();X.restore();
  const g=X.createLinearGradient(half,0,half+110,0);g.addColorStop(0,`rgba(70,40,20,${.34*s})`);g.addColorStop(1,'rgba(70,40,20,0)');X.fillStyle=g;X.fillRect(half,0,110,H)}
 const du=half/N;
 for(let i=0;i<N;i++){const [x0,p0]=at(i*du),[x1,p1]=at((i+1)*du),p=(p0+p1)/2,x=Math.min(x0,x1),w=Math.abs(x1-x0)+1.4;
  X.drawImage(front?sheet:paper,front?half-(i+1)*du:half+i*du,0,du,H,x,H/2-H/2*p,w,H*p)}
 /* its face darkens as it turns from the light, most at the crease */
 if(s>.01){edge();const [xe]=at(half),g=X.createLinearGradient(half,0,Math.abs(xe-half)<1?half+1:xe,0),d=front?.46:.26;
  g.addColorStop(0,`rgba(60,34,16,${d*s})`);g.addColorStop(.55,`rgba(60,34,16,${d*.45*s})`);g.addColorStop(.85,`rgba(255,250,232,${.16*s})`);g.addColorStop(1,`rgba(60,34,16,${d*.3*s})`);X.fillStyle=g;X.fill()}
 if(shut>0){edge();X.strokeStyle='rgba(140,108,66,.6)';X.lineWidth=1.8/(k*z);X.stroke();X.beginPath();X.moveTo(half,0);X.lineTo(half,H);X.lineWidth=2.4/(k*z);X.stroke()}
 X.restore()}
function coverPage(){const t=opening?(performance.now()-opening)/1000:0,T=performance.now()/1000;
 night();
 const {bot,eh}=envelopeAt(t,first,calm||opening?0:Math.sin(T*1.4)*4);
 if(!opening){glow(700,bot-eh*.48,90+18*Math.sin(T*2.6),'255,190,110',.5);X.textAlign='center';X.fillStyle='#fbf7ec';X.font='700 52px Charm,Mali,serif';if(calm||!FXSET.intro)X.fillText(FXSET.title===TITLES.th?book.title[0]:book.title[2],700,82);X.font='400 25px Mali,system-ui';X.fillStyle='#e9d9c4';X.fillText('Tap to break the seal',700,550);return}
 if(t>4.55){opening=0;closed=false;go(0)}}
/* the close: the flash has caught the two of them; we pull back to find the picture is a letter, which folds away into
   the envelope; the envelope turns over and The End is brushed where the title was */
let keep=null;
const endKey=()=>FXSET.title.replace('title','end');
function envelopeEnd(t){
 if(!keep&&endInk)keep=make(W,H,g=>{g.drawImage(paper,0,0);g.globalCompositeOperation='multiply';const z=1+.07*ease(cl((END.flash-END.lines)/22));g.translate(700,300);g.scale(z,z);g.drawImage(endInk[0],-700,-330)});
 night();const s=calm?9:t,hold=1.5,turn=hold+4.6;
 /* the opening, run backwards from the moment the sheet fills the screen */
 if(s<turn)envelopeAt(Math.max(0,4.5-Math.max(0,s-hold)),keep||paper,0);
 else faceUp(1-ease(cl((s-turn)/1.1)),1.3,calm?1:cl((s-turn-1.3)/2),endKey(),380,-68*ease(cl((s-turn)/1.1)));
 if(calm){X.save();X.globalAlpha=1-cl(t);X.fillStyle='#fffdf8';X.fillRect(0,0,W,H);X.restore()}}
async function toCover(){endReset();ready=false;closed=true;opening=0;clearBox();$('sweets').hidden=true;await load(0);if(dead)return;const g=first.getContext('2d'),was=p;p=0;page1(0);g.drawImage(X.canvas,0,0);introAt=performance.now();ready=true;told()}
function openSeal(){if(!ready||opening)return;if(introOn()){introAt=-1e9;return}if(calm){closed=false;go(0)}else opening=performance.now()}
/* only the pictures near the reader are unpacked, to spare the phone's memory */
const PICS=[['river','deck','sit','collector'],['river','deck','kneel','open','shut'],['read','blink','memory']];
function need(n){const P=PAGES[n];if(!P)return[];if(P.basket)return ['basket','sweet','p4-sweet','env-shut','env-open',endKey()+'-ink',endKey()+'-time'];if(!P.pic)return PICS[n];const f=FX[P.pic]||{};return [P.pic,(P.pic==='p7-pier'||P.pic==='p11-tin')&&'wrapper',f.swap&&f.swap[0],f.blink&&f.blink[0],f.bloom&&f.bloom[0],f.tear&&f.tear[0],...(f.lift||[])].filter(Boolean)}
function load(n){const want=new Set([...need(n-1),...need(n),...need(n+1)]);if(n<2){want.add('env-shut');want.add('env-open');want.add(FXSET.title+'-ink');want.add(FXSET.title+'-time')}for(const k in I)if(!want.has(k))delete I[k];
 const get=()=>Promise.all([...want].filter(k=>!I[k]&&SRC[k]).map(k=>{const i=new Image();i.src=SRC[k];return i.decode().then(()=>{I[k]=i})}));
 /* a page past the first three may still be on its way */
 return (n<2?[...need(n),'env-shut','env-open',FXSET.title+'-ink']:need(n)).every(k=>SRC[k])?get():o.more().then(get)}
/* turning the page: a wash of the next painting spreads over the last one */
const last=make(W,H);let turned=false;
let soft=false,p=0,t0=0,li=-1,ready=false,jump=0;
const words=$('words');
const now=()=>(performance.now()-t0)/1000+jump;
/* which page the app is told: 0 the cover, then one for each page; the last two have no words */
const told=()=>{const n=closed?0:p+1;shell.dataset.page=n;o.onPage(n,{first:closed,wordless:!closed&&!PAGES[p].lines.length,last:!closed&&p===PAGES.length-1})};
async function go(n){tears(-1);sunk=0;if(n<0||n>=PAGES.length)return toCover();o.hush();closed=false;clearBox();$('sweets').hidden=true;ready=false;await load(n);if(dead)return;if(n===2&&!mem)prepareMemory();
 const g=last.getContext('2d');g.drawImage(X.canvas,0,0);turned=n>0;soft=n===p+1&&PAGES[n].pic==='p8-collector';p=n;ready=true;words.classList.toggle('top',!!PAGES[p].top);t0=performance.now();jump=calm?40:0;li=-1;rel=0;shut();sweets();words.classList.add('off');told()}
/* the speaker's face beside the line; the narrator is the commuter, and a letter shows an envelope. Just practising, a tap on it has the
   computer voice read what that speaker says from here on */
function face(i){const f=$('face'),k=book.who[p][i],w=book.cast[k];f.hidden=!w;delete f.dataset.act;f.disabled=true;if(!w)return;
 f.style.backgroundImage=`url(${SRC[w[2]]})`;f.setAttribute('aria-label',w[0]);
 if(!o.solo)return;let end=i+1;while(end<book.pages[p].length&&book.who[p][end]===k)end++;
 f.disabled=false;f.dataset.act='speak';f.dataset.t=book.pages[p].slice(i,end).map(l=>l[0]).join(' ');f.setAttribute('aria-label','Hear '+w[0])}
/* a tapped word's meaning holds the line until the reader goes on */
const held=()=>!$('taps').querySelector('.gl').hidden;
function shut(){const box=$('taps'),out=box.querySelector('.gl'),had=!out.hidden;out.hidden=true;box.querySelector('.gx')?.remove();box.querySelectorAll('.w').forEach(b=>b.setAttribute('aria-expanded',false));return had}
/* the line as this reader sees it: Thai letters for words they can read, each word a button for its meaning, and the Thai above the others when that is on */
function reading(l){const th=l[3].split(' '),roms=l[1].match(/\p{L}[\p{L}\p{M}-]*/gu),ps=parts(l);let j=0;
 /* a quote mark or full stop stays on the same line as its word */
 const stuck=ps.map((x,m)=>{if(!(m%2))return '';const pre=ps[m-1].match(/\S*$/)[0],post=ps[m+1].match(/^\S*/)[0];ps[m-1]=ps[m-1].slice(0,ps[m-1].length-pre.length);ps[m+1]=ps[m+1].slice(post.length);return [pre,post]});
 return ps.map((x,m)=>{if(!(m%2))return esc(x);const t=th[j],key=roms[j++],[pre,post]=stuck[m],over=o.above()&&!inThai(t)?`<img src="${thaiPic(t).toDataURL()}" alt="">`:'';
  return `<span class="nb">${esc(pre)}<button class="w${inThai(t)?' th':''}" data-act="gloss" data-k="${esc(key)}" aria-expanded="false" aria-label="${esc(key)}">${over}<span${inThai(t)?' lang="th"':''}>${esc(x)}</span></button>${esc(post)}</span>`}).join('')}
/* the words of the line now showing, written out again */
function write(){const l=book.pages[p]?.[li];if(!l)return;shut();Object.assign($('taps').dataset,{th:l[0],rom:l[1],en:l[2]});$('rom').innerHTML=reading(l);$('en').textContent=l[2];$('en').hidden=!o.english()}
const KIND={'The letter':'letter','Ticket collector':'ticket',Commuter:'note',Shopkeeper:'bag','The old man':'left','The tall man':'right','':'narr'};
const stage=$('stage');
function clearBox(){clearTimeout(meet);for(const g of stage.querySelectorAll('.ghost'))g.remove();words.style.translate='';words.classList.add('off')}
function dress(kind){words.dataset.who=kind;const art=SRC['bx-'+kind];words.classList.toggle('paper',!!art);words.style.backgroundImage=art?`url(${art})`:''}
/* the line before leaves the way its object would; on page 18 it stays, and the two torn halves meet */
function ghost(cls){const g=words.cloneNode(true);g.classList.remove('in');g.classList.add('ghost',cls);g.setAttribute('aria-hidden',true);stage.append(g);return g}
let meet=0;
function box(kind,from){
 clearTimeout(meet);for(const g of stage.querySelectorAll('.ghost'))g.remove();words.style.translate='';
 let mate=null;
 if(!words.classList.contains('off')){if(PAGES[p].pic==='e-p18-then'&&kind==='right')mate=ghost('mate');else if(!calm){const g=ghost('leaving');setTimeout(()=>g.remove(),700)}}
 words.classList.remove('in');dress(kind);from();void words.offsetWidth;words.classList.remove('off');words.classList.add('in');
 if(mate)meet=setTimeout(()=>{const mid=stage.clientWidth/2,bite=mate.offsetWidth*.055;mate.style.translate=`${mid+bite-mate.offsetLeft-mate.offsetWidth}px 0`;words.style.translate=`${mid-bite-words.offsetLeft}px 0`},calm?0:1300)}
/* each sweet has its own place for its word, four down each side of the basket, so that all can be read together */
/* where each ticket lands [x%, y%, degrees]: dropped by hand, not filed; neighbours only clip each other's margins */
const SLOT=[[13,28,-7],[85.5,27,5],[23,45.5,6],[78.5,47,-8],[11,66,-4],[87,68,8],[23.5,85,4],[76,85,-5]];
function sweets(){const el=$('sweets');el.textContent='';endReset();el.hidden=!PAGES[p].basket;if(el.hidden)return;
 KEEP.forEach(([th,rom,en,x,y],i)=>{const b=document.createElement('button');b.className='ft-sweet';b.style.cssText=`left:${x/14}%;top:${y/6}%;rotate:${(i*47)%50-25}deg;background-image:url(${SRC.sweet||''})`;b.setAttribute('aria-label','Sweet '+(i+1));b.setAttribute('aria-expanded',false);
  let tag=null;
  b.onclick=e=>{e.stopPropagation();if(endAt&&performance.now()-endAt>END.drain*1000)return;if(tag){tag.remove();tag=null;b.classList.remove('open');b.setAttribute('aria-expanded',false);return}
   b.classList.add('open');b.setAttribute('aria-expanded',true);tag=document.createElement('div');tag.className='ft-tag';tag.setAttribute('role','status');
   const [l,t,turn]=SLOT[i];tag.style.cssText=`left:${l}%;top:${t}%;rotate:${turn}deg;background-image:url(${SRC['bx-ticket']})`;tag.dataset.no='No. '+(i+1);   /* each word comes up on a ferry ticket */
   
   opened.add(i);if(opened.size===KEEP.length&&!endAt)endAt=performance.now();
   for(const [c,v] of[['r',inThai(th)?th:rom],['e',en]]){const d=document.createElement('div');d.className=c;d.textContent=v;if(v===th)d.lang='th';tag.append(d)}el.append(tag)};el.append(b)})}
function show(i){li=i;shut();tears(i);const who=PAGES[p].lines[i][1];box(KIND[who],()=>{face(i);write()})}
function frame(){if(dead)return;let T=frozen??now();HOLD=Infinity;if(!ready){raf=requestAnimationFrame(frame);return}X.clearRect(0,0,W,H);if(closed){if(!opening&&introOn())introPage();else coverPage();raf=requestAnimationFrame(frame);return}
 const L=PAGES[p].lines,wait=frozen===undefined&&rel<L.length-1;
 if(wait&&!calm){HOLD=from(rel+1)-.01;if(p===2&&rel===0)T=Math.min(T,HOLD)}
 DRAW[p](T);
 /* the sweets are page furniture over the canvas: keep them back until the wash has brought their page in */
 if(PAGES[p].basket&&!endAt){const a=calm?1:cl((T-.9)/.4),el=$('sweets');el.style.opacity=a;el.style.visibility=a>0?'':'hidden'}
 ending();
 /* the same wash, gently, where the next painting is the same moment (the collector sitting down): a slow dissolve
    that opens a little sooner inside soft-edged blooms */
 if(soft&&!calm&&T<1.6){const k=ease(T/1.6),G=(1-k)*.6,a=1-Math.pow(k/(1-G),.2),r=rnd(p+3),B=[[200,150],[700,120],[1200,170],[420,470],[980,450],[700,320],[60,520],[1340,500]].map(([x,y])=>[x,y,260+r()*200]);
  for(const m of[.55,.75,.95,1.15,1.35]){X.save();X.beginPath();X.rect(0,0,W,H);for(const [x,y,q] of B){const R=k*q*m;X.moveTo(x+R,y);for(let g=0;g<6.3;g+=.15){const d=R*(1+Math.sin(g*5+x)*.13+Math.sin(g*11+y)*.05);X.lineTo(x+Math.cos(g)*d,y+Math.sin(g)*d)}X.closePath()}X.clip('evenodd');X.globalAlpha=a;X.drawImage(last,0,0);X.restore()}
  X.save();X.globalAlpha=G;X.drawImage(last,0,0);X.restore()}
 else if(!soft&&turned&&!calm&&T<.9){const k=ease(T/.9);X.save();X.beginPath();X.rect(0,0,W,H);const r=rnd(p+3);for(const [x,y] of[[200,150],[700,120],[1200,170],[420,470],[980,450],[700,320],[60,520],[1340,500]]){const R=k*(260+r()*200);X.moveTo(x+R,y);for(let a=0;a<6.3;a+=.3){const q=R*(1+Math.sin(a*5+x)*.13);X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.closePath()}X.clip('evenodd');X.globalAlpha=1-span(T,.6,.9);X.drawImage(last,0,0);X.restore()}
 let i=-1;L.forEach((l,k)=>{if(T>=l[0]&&(frozen!==undefined||k<=rel))i=k});
 if(i>li&&!held())show(i);
 if(p===2&&T>5.2&&T<L[1][0]&&li===0)words.classList.add('off');
 raf=requestAnimationFrame(frame)}
/* where a tap for line k starts the clock: at the line itself, or before it when something has to play first (page 3 folds into the letter) */
const from=k=>p===2&&k===1?5.2:PAGES[p].lines[k][0];
function next(){if(closed)return openSeal();if(!ready||shut())return;
 /* the last page is left by its buttons, so a stray tap on the basket can't throw the reader back to the cover */
 if(PAGES[p].basket)return;const L=PAGES[p].lines,T=now();
 if(li<rel&&rel<L.length){jump+=Math.max(0,L[rel][0]-T)}
 else if(rel<L.length-1){rel++;if(p===2&&rel===1)jump+=5.4-T;else jump+=from(rel)-T}
 else go(p+1)}
/* a tap on the picture or the words goes on; one on a word, a face or a meaning's buttons doesn't */
const tap=e=>{if(e.target.closest('button'))return;o.onTap();next()};
$('c').addEventListener('click',tap);words.addEventListener('click',tap);$('taps').querySelector('.tale-gl').addEventListener('click',tap);
$('again').onclick=()=>toCover();
const back=()=>{if(ready&&!closed)go(p-1)},replay=()=>{if(ready)closed?toCover():go(p)};
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();o.onTap();next()}if(e.key==='ArrowLeft'){e.preventDefault();o.onTap();back()}},{signal});
/* the picture keeps its shape, with a strip left under it for the buttons where the screen is short */
function fit(){const vw=host.clientWidth,vh=host.clientHeight,foot=vh<520?54:0,w=Math.min(vw,(vh-foot)*W/H),s=stage.style;if(!w)return;
 s.width=w+'px';s.height=w*H/W+'px';s.top=(vh-foot)/2+'px';s.fontSize=Math.max(13,w/52)*o.zoom+'px'}
const sizes=new ResizeObserver(fit);sizes.observe(host);fit();
let raf=0,dead=false,ready2=false;
const job=document.fonts.load('700 52px Charm','ก').catch(()=>{}).then(()=>Promise.all([400,700].map(w=>document.fonts.load(w+' 20px Mali','aก'))).catch(()=>{})).then(async()=>{
 if(dead)return;const from=Math.min(at,PAGES.length)-1;
 if(from>=0){await go(from)}else await toCover();if(dead)return;ready2=true;shell.dataset.ready=1;raf=requestAnimationFrame(frame);o.more().catch(()=>{})});
function stop(){dead=true;cancelAnimationFrame(raf);quit.abort();sizes.disconnect();clearTimeout(tearT);clearTimeout(meet);for(const c of made.concat(X.canvas))c.width=c.height=0;made.length=0;for(const k in I)delete I[k];host.remove()}
/* for screenshots and tests: page n (1 the first), t seconds into it */
self.taleFerryAt=async(n,t)=>{frozen=t;INK=null;inkFor='';await go(n-1);rel=PAGES[n-1].lines.length};
return {job,stop,page:()=>closed?0:p+1,line:()=>Math.max(0,li),next:()=>{if(ready2)next()},back,replay,refresh:()=>{if(!closed&&li>=0&&!words.classList.contains('off'))write()}};
};
