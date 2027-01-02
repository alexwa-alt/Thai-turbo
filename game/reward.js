// The show for a new thing at home. MADE BY build.sh from src/reward/: change it there.
/* ---------- the shared show: a gold sunburst, the thing's own trick, the flight home and a spotlight on it ---------- */
// Every frame depends only on the time T, so a test can ask for any moment: rewardSeek(seconds).
// E is what the game hands over (src/15b-reward.js). Gives back the function that plays it.
self.rewardMake=E=>{
const {$,BY,say,wareName,roomOf,isNew,goPlace,closeSheet,render,storyGo}=E;
const FLY=4.3, LAND=6.4, SHORT=4.4, BEATS=[1.55,2.15,2.75,3.35];
// Where each room is in the picture of the building (1200 by 672). The front door has no room there, so the lift landing stands for it, with a door drawn in.
const ROOMBOX={hlaundry:[84,130,131,205],hbath:[225,130,180,205],hkitchen:[413,130,217,205],hdoor:[636,130,80,205],hliving:[722,130,250,205],hbed:[980,130,130,205]};
const WHEREAT={hlaundry:['อยู่ที่ระเบียง','yùu têe rá-biang'],hbath:['อยู่ในห้องน้ำ','yùu nai hôhng-náam'],hkitchen:['อยู่ในห้องครัว','yùu nai hôhng-krua'],hdoor:['อยู่หน้าประตู','yùu nâa bprà-dtuu'],hliving:['อยู่ในห้องนั่งเล่น','yùu nai hôhng-nâng-lên'],hbed:['อยู่ในห้องนอน','yùu nai hôhng-nohn']};
const box=document.createElement('dialog');box.id='reward';box.setAttribute('aria-label','Your new thing');
box.innerHTML='<canvas aria-hidden="true"></canvas><p class="sr" role="status"></p><div class="rwbar"><button class="soft" data-rw="next">Skip</button><button class="yes" data-rw="story" hidden>Back to the story</button></div>';
document.body.append(box);
const cv=box.querySelector('canvas'), X=cv.getContext('2d'), next=box.querySelector('[data-rw=next]'), storyBtn=box.querySelector('[data-rw=story]');

const clamp=v=>Math.max(0,Math.min(1,v)), span=(t,a,b)=>clamp((t-a)/(b-a)), ease=k=>k*k*(3-2*k), lerp=(a,b,k)=>a+(b-a)*k;
const back=k=>1+2.7*(k-1)**3+1.7*(k-1)**2; // overshoots, then settles
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const load=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
const draw1=(im,x,y,w,h)=>{if(im)X.drawImage(im,x,y,w,h)};
let W=0,H=0,S1=1,on=null,raf=0;
function size(){const d=Math.min(2,devicePixelRatio||1),w=box.clientWidth,h=box.clientHeight;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}X.setTransform(d,0,0,d,0,0);W=w;H=h;S1=Math.min(w,h)/400}

/* drawing */
const glow=(x,y,r,col,a=1)=>{if(r<=0||a<=0)return;const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2)};
function star(x,y,r,a){if(a<=0||r<=0)return;X.save();X.globalAlpha=a;X.fillStyle='#fff3c4';X.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,d=i%2?r*.28:r;X.lineTo(x+d*Math.cos(q),y+d*Math.sin(q))}X.fill();X.restore()}
// A temple-mural sunburst: wheels of flame-shaped gold rays turning against each other, ringed with dots
function sunburst(cx,cy,R,T,k){if(k<=0)return;X.save();X.translate(cx,cy);glow(0,0,R*1.9*k,'255,190,60',.55*k);
 for(const [n,len,wide,turn,fill] of [[16,1.55,.11,.09,'#c98a22'],[16,1.15,.13,-.14,'#f2bd2c'],[32,.82,.055,.2,'#ffe08a']]){X.save();X.rotate(T*turn+(n===16&&len<1.3?Math.PI/16:0));
  const g=X.createRadialGradient(0,0,R*.3,0,0,R*len*k);g.addColorStop(0,fill);g.addColorStop(1,fill+'00');X.fillStyle=g;
  for(let i=0;i<n;i++){const L=R*len*k*(1+.06*Math.sin(T*3+i*2.1)),w=L*wide;X.rotate(Math.PI*2/n);X.beginPath();X.moveTo(R*.18,-w*.35);X.bezierCurveTo(L*.45,-w*1.25,L*.6,w*.25,L,0);X.bezierCurveTo(L*.65,w*.9,L*.45,w*.5,R*.18,w*.35);X.fill()}
  X.restore()}
 X.strokeStyle='#ffe9a8';X.lineWidth=2*S1;X.globalAlpha=k;for(const r of [.5,.57]){X.beginPath();X.arc(0,0,R*r*k,0,7);X.stroke()}
 X.fillStyle='#ffe9a8';for(let i=0;i<36;i++){const q=i/36*6.283-T*.25;X.beginPath();X.arc(Math.cos(q)*R*.535*k,Math.sin(q)*R*.535*k,2.1*S1,0,7);X.fill()}
 glow(0,0,R*.62*k,'255,244,200',.9*k);X.restore()}
function motes(T,cx,cy,R,a){for(let i=0;i<46;i++){const p=(T*(.12+rnd(i)*.2)+rnd(i+9))%1,q=rnd(i+3)*6.283+T*(rnd(i+5)-.5)*.5,d=R*(.35+p*1.25);star(cx+Math.cos(q)*d,cy+Math.sin(q)*d-p*R*.25,(2+rnd(i+7)*5)*S1,a*Math.sin(p*Math.PI))}}
function fish(x,y,s,dir,col,T,i){X.save();X.translate(x,y);X.scale(dir*s,s);const f=Math.sin(T*11+i)*5;X.fillStyle=col;X.strokeStyle='#3b231d';X.lineWidth=1.8;X.beginPath();X.moveTo(-14,0);X.quadraticCurveTo(-30,-14+f,-32,-8+f);X.lineTo(-30,10+f);X.quadraticCurveTo(-24,10,-14,0);X.fill();X.stroke();X.beginPath();X.ellipse(2,0,19,11,0,0,7);X.fill();X.stroke();X.fillStyle='#fffaf0';X.beginPath();X.arc(11,-3,4,0,7);X.fill();X.fillStyle='#2c2a30';X.beginPath();X.arc(12,-3,2,0,7);X.fill();X.restore()}
function label(lines,y,a){if(a<=0)return;X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';
 const u=Math.min(1.35,Math.max(.9,S1)),fonts=[`${30*u}px "Noto Sans Thai Looped",sans-serif`,`600 ${19*u}px Mali,sans-serif`,`600 ${14*u}px Mali,sans-serif`];
 let w=0;lines.forEach((l,i)=>{X.font=fonts[i];w=Math.max(w,X.measureText(l).width)});const bw=Math.min(W-16,w+44),bh=104*u,x=(W-bw)/2,fit=Math.min(1,(bw-20)/w);
 X.fillStyle='#fff8e6';X.strokeStyle='#b9822a';X.lineWidth=4;X.beginPath();X.rect(x,y,bw,bh);X.fill();X.stroke();X.lineWidth=1.5;X.strokeRect(x+5,y+5,bw-10,bh-10);
 lines.forEach((l,i)=>{X.save();X.translate(W/2,y+[29,61,85][i]*u);X.scale(fit,fit);X.font=fonts[i];X.fillStyle=['#3b231d','#a3321f','#6b5648'][i];X.fillText(l,0,0);X.restore()});X.restore()}
const sprite=(cx,cy,h,sx=1,sy=1,rot=0)=>{const im=on.im;if(!im)return;const w=h*on.ratio;X.save();X.translate(cx,cy+h/2);X.rotate(rot);X.scale(sx,sy);X.drawImage(im,-w/2,-h,w,h);X.restore()};
function outline(im){const c=mk(im.width+16,im.height+16),g=c.getContext('2d');for(let a=0;a<6.28;a+=.39)g.drawImage(im,8+5*Math.cos(a),8+5*Math.sin(a));g.globalCompositeOperation='destination-out';g.drawImage(im,8,8);g.globalCompositeOperation='source-in';g.fillStyle='#6b3d2c';g.fillRect(0,0,c.width,c.height);return c}

/* Each thing's own trick. behind() is drawn under the item and front() over it; pose() moves it. A thing without one gets gold flecks. */
const plain={front(T,cx,cy){for(const [i,b] of BEATS.entries()){const k=span(T,b,b+1);if(!k||k===1)continue;for(let j=0;j<14;j++){const q=j/14*6.283+i,d=(60+ease(k)*(120+rnd(i*20+j)*90))*S1;star(cx+Math.cos(q)*d,cy+Math.sin(q)*d+k*k*60*S1,(5+rnd(j+i)*8)*S1,1-k)}}}};
const TRICKS=self.TRICKS={
 lampohng:{
  behind(T,cx,cy,h,a){for(const b of BEATS){const k=span(T,b,b+1.1);if(k>0&&k<1)for(const d of [0,.12]){const q=clamp(k-d);X.strokeStyle=`rgba(255,248,225,${(1-q)*a})`;X.lineWidth=(9-q*7)*S1;X.beginPath();X.arc(cx,cy+h*.16,h*.25+q*260*S1,0,7);X.stroke()}}},
  front(T,cx,cy,h,a){for(let i=0;i<14;i++){const b=BEATS[i%4],k=span(T,b,b+1.5);if(!k||k===1)continue;const q=rnd(i)*6.283,d=(70+ease(k)*170)*S1,x=cx+Math.cos(q)*d,y=cy+Math.sin(q)*d*.8-k*40*S1;X.globalAlpha=a*(1-k);X.fillStyle=['#fff3c4','#5fb4dc','#e58aa9','#ffd76a'][i%4];X.strokeStyle='#3b231d';X.lineWidth=2;X.font=`${(24+rnd(i+2)*20)*S1}px serif`;X.strokeText(i%2?'♫':'♪',x,y);X.fillText(i%2?'♫':'♪',x,y)}},
  pose(T,p){for(const b of BEATS){const q=span(T,b,b+.28);if(q>0&&q<1){const s=Math.sin(q*Math.PI)*.13;p.sx+=s;p.sy-=s*.6}}},
  sound(i,tone){tone(110,0,.3,'sine',.4,55);tone([392,440,523,659][i],.15,.3,'square',.04)}},
 dtuubplaa:{
  behind(T,cx,cy,h,a){const water=ease(span(T,1.4,2.4))*a;X.globalAlpha=water*.55;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fd0e0');g.addColorStop(1,'#0d4d73');X.fillStyle=g;X.fillRect(0,0,W,H);
   X.globalAlpha=water*.13;X.fillStyle='#d9ffff';for(let i=0;i<5;i++){const x=W*(i+.5)/5+Math.sin(T*.9+i)*30;X.beginPath();X.moveTo(x-15*S1,0);X.lineTo(x+15*S1,0);X.lineTo(x+70*S1,H);X.lineTo(x-30*S1,H);X.fill()}},
  front(T,cx,cy,h,a){for(let i=0;i<60;i++){const p=(T*(.25+rnd(i)*.35)+rnd(i+1))%1,x=rnd(i+2)*W+Math.sin(T*2+i)*8,y=H*(1.05-p*1.1),r=(2+rnd(i+4)*8)*S1;X.globalAlpha=a*.85;X.strokeStyle='#eaffff';X.lineWidth=1.6;X.beginPath();X.arc(x,y,r,0,7);X.stroke();X.fillStyle='#eaffff';X.beginPath();X.arc(x-r*.35,y-r*.35,r*.22,0,7);X.fill()}
   X.globalAlpha=a;for(let i=0;i<7;i++){const k=ease(span(T,1.6+i*.12,2.6+i*.12)),q=i*.9+(T-1.6)*1.7,rx=(110+i*13)*S1*k;if(k>0)fish(cx+Math.cos(q)*rx,cy+Math.sin(q)*rx*.45+(i-3)*24*S1*k,(.8+rnd(i)*.6)*S1*k,Math.sin(q)>0?-1:1,['#e8792b','#c8321f','#f2bd2c','#74479c','#e58aa9','#2a4f9e','#4f9a48'][i],T,i)}},
  pose(T,p){if(T>1.4)p.rot+=Math.sin(T*2.4)*.035},
  sound(i,tone){for(let n=0;n<5;n++)tone(300+rnd(i*5+n)*500,n*.11,.1,'sine',.12,1100)}},
 maewgwag:{
  front(T,cx,cy,h,a){X.globalAlpha=a;for(let i=0;i<64;i++){const t=T-1.5-i*.035;if(t<0)continue;const x=cx-h*.18+(rnd(i)-.5)*420*S1*t,y=cy-h*.15-(330+rnd(i+1)*190)*S1*t+430*S1*t*t,r=(9+rnd(i+2)*7)*S1,flip=Math.abs(Math.cos(t*7+i));if(y>H+20)continue;
   X.fillStyle='#f2bd2c';X.strokeStyle='#8a5a10';X.lineWidth=2;X.beginPath();X.ellipse(x,y,r*Math.max(.12,flip),r,0,0,7);X.fill();X.stroke();X.beginPath();X.ellipse(x,y,r*.55*flip,r*.55,0,0,7);X.stroke()}},
  pose(T,p){if(T>1.4&&T<4)p.rot+=Math.sin((T-1.4)*10)*.1},
  sound(i,tone){[1976,2637,2349].forEach((f,n)=>tone(f,n*.12,.25,'triangle',.07))}}};
// The other things' tricks are in tricks.js
Object.assign(TRICKS,self.rewardTricks({X,star,glow,clamp,span,ease,lerp,rnd,BEATS,get W(){return W},get H(){return H},get S1(){return S1}}));
const trickOf=id=>TRICKS[id]||{...plain,sound:(i,tone)=>tone([784,988,1175,1568][i],0,.5,'triangle',.07)};
function trick(T,cx,cy,h,part){const a=span(T,1.4,1.7)*(1-span(T,4,4.4)),f=on.trick[part];if(a<=0||!f)return;X.save();X.globalAlpha=a;f(T,cx,cy,h,a);X.restore()}

/* the item in its room, as the game is drawing it now */
const thingEl=()=>document.querySelector(`#scene .fg [data-id="${on.h.id}"]`);
const rectNow=()=>{const g=thingEl(),e=g?.querySelector('image')||g;if(!e)return null;const r=e.getBoundingClientRect(),b=box.getBoundingClientRect();return r.width?{x:r.left-b.left+r.width/2,y:r.top-b.top+r.height/2,w:r.width,h:r.height}:null};
const hide=v=>{const g=thingEl();if(g)g.style.visibility=v?'hidden':''};
// Behind the show: close the sheet, go to the room, and bring the thing into view
function goRoom(){if(on.there)return;on.there=1;if($('#sheet').open)closeSheet();goPlace(on.h.room);
 const me=on;setTimeout(()=>{if(on!==me)return;panned();const g=thingEl();let e=g&&g.parentElement;while(e&&e.scrollWidth<=e.clientWidth+4)e=e.parentElement;if(e&&e!==document.documentElement&&e!==document.body){const a=g.getBoundingClientRect(),b=e.getBoundingClientRect();e.scrollLeft+=a.left+a.width/2-b.left-b.width/2}g?.scrollIntoView({block:'center',inline:'nearest'})},120)}

function hero(T,solid){const id=on.h.id,cx=W/2,cy=H*.43,ih=Math.min(W,H)*.38,sh=Math.min(ih,W*.72/on.ratio),R=Math.min(W,H)*.52;
 X.fillStyle=`rgba(18,60,54,${(on.mode==='short'?.96:.92)*ease(span(T,0,.6))*solid})`;X.fillRect(0,0,W,H);
 const k=back(span(T,.85,1.55))*(1-ease(span(T,FLY-.1,FLY+.5)));sunburst(cx,cy,R,T,Math.max(0,k));
 glow(cx,cy,ih*(1+.5*Math.sin(T*9)),'255,230,150',.5*span(T,.3,.8)*(1-span(T,.85,1.1))); // something is about to happen
 motes(T,cx,cy,R,span(T,1,1.6)*(1-span(T,FLY,FLY+.4)));trick(T,cx,cy,ih,'behind');
 const up=ease(span(T,0,.85)),p={dx:0,dy:0,sx:1,sy:1,rot:Math.sin(T*24)*.07*span(T,.35,.65)*(1-span(T,.85,1))},pop=span(T,.85,1.35);
 if(pop>0&&pop<1){const s=Math.sin(pop*Math.PI*2)*.16*(1-pop);p.sx+=s;p.sy-=s}on.trick.pose?.(T,p);
 if(T<FLY)sprite(cx+p.dx*ih,p.dy*ih+lerp(H*.75,cy,up)+Math.sin(T*2.6)*5*S1*span(T,1.2,1.8),lerp(sh*.5,sh,back(up)),p.sx,p.sy,p.rot);
 trick(T,cx,cy,ih,'front');
 const flash=span(T,.85,1)*(1-ease(span(T,1,1.7)));if(flash){X.fillStyle=`rgba(255,246,214,${flash*.75})`;X.fillRect(0,0,W,H)} // one soft flash only
}
// The building, the room lit up, and in we go
function flight(T){const a=ease(span(T,FLY,FLY+.45))*(1-ease(span(T,LAND-.5,LAND)));if(a<=0)return;const [hx,hy,hw,hh]=ROOMBOX[on.h.room],push=ease(span(T,FLY+1.25,LAND-.2));
 const wk=Math.max(Math.min(W/1200,H/672),Math.min(W/760,H/672)),half=W/2/wk,wide=[half>=600?600:Math.max(half,Math.min(1200-half,hx+hw/2)),336,wk],close=[hx+hw/2,hy+hh/2,Math.max(W/hw,H/hh)];
 const k=wide[2]*Math.pow(close[2]/wide[2],push),f=push?(1-wide[2]/k)/(1-wide[2]/close[2]):0,v=[lerp(wide[0],close[0],f),lerp(wide[1],close[1],f),k];
 const at=(x,y)=>[W/2+(x-v[0])*v[2],H/2+(y-v[1])*v[2]];
 X.save();X.globalAlpha=a;const sky=X.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#1d6f7a');sky.addColorStop(.6,'#8fc4bd');sky.addColorStop(1,'#3fa3b8');X.fillStyle=sky;X.fillRect(0,0,W,H);
 const [ox,oy]=at(0,0);draw1(on.house,ox,oy,1200*v[2],672*v[2]);
 const [px,py]=at(hx,hy),pw=hw*v[2],ph=hh*v[2],lit=ease(span(T,FLY+.25,FLY+.75));
 X.globalAlpha=a*lit;X.fillStyle='rgba(12,24,48,.55)';X.beginPath();X.rect(0,0,W,H);X.rect(px,py,pw,ph);X.fill('evenodd');
 X.strokeStyle='#ffd76a';X.lineWidth=4+2*Math.sin(T*8);X.shadowColor='#ffd76a';X.shadowBlur=24;X.strokeRect(px,py,pw,ph);
 if(on.h.room==='hdoor'){X.shadowBlur=0;const dw=pw*.6,dh=ph*.68,dx=px+(pw-dw)/2,dy=py+ph-dh;X.globalAlpha=a;X.fillStyle='#8a4a2c';X.strokeStyle='#3b231d';X.lineWidth=Math.max(1,v[2]*1.6);X.fillRect(dx,dy,dw,dh);X.strokeRect(dx,dy,dw,dh);X.strokeRect(dx+dw*.16,dy+dh*.1,dw*.68,dh*.34);X.strokeRect(dx+dw*.16,dy+dh*.54,dw*.68,dh*.34);X.fillStyle='#ffd76a';X.beginPath();X.arc(dx+dw*.86,dy+dh*.5,dw*.06,0,7);X.fill()}
 X.restore();
 // the thing, small and golden, on an arc into the room
 const cx=W/2,cy=H*.43,ih=Math.min(Math.min(W,H)*.38,W*.72/on.ratio),q=ease(span(T,FLY,FLY+1.4)),end=[px+pw/2,py+ph*.62],path=t=>[lerp(cx,end[0],t),lerp(cy,end[1],t)-Math.sin(t*Math.PI)*H*.22];
 if(T<FLY+1.6){for(let i=14;i>0;i--){const t=q-i*.025;if(t>0&&q<1){const s=path(t);star(s[0]+(rnd(i)-.5)*14,s[1]+(rnd(i+20)-.5)*14,(11-i*.6)*S1,1-i/15)}}
  const s=path(q),hs=lerp(ih,Math.max(34,ph*.3),q);glow(s[0],s[1],hs,'255,215,106',.8*a);sprite(s[0],s[1],hs,1,1,Math.sin(q*6.283)*.25)}}
// On the real room: its pencil outline, the drop, a spotlight and where it is. from = when this part starts
function landing(T,from,drop){const r=rectNow();if(!r)return;const t=T-from,land=drop?.9:0,landed=t>=land;
 if(drop){hide(!landed);if(!landed&&t>0&&on.line){const pad=8*r.w/on.im.width;glow(r.x,r.y,Math.max(r.w,r.h)*.9,'255,215,106',.7);X.globalAlpha=.85+.15*Math.sin(T*9);X.drawImage(on.line,r.x-r.w/2-pad,r.y-r.h/2-pad,r.w+pad*2,r.h+pad*2);X.globalAlpha=1}}
 const dim=ease(span(t,land+.2,land+.8));
 if(dim>0){const rad=Math.max(r.w,r.h)*.75+12,g=X.createRadialGradient(r.x,r.y,rad,r.x,r.y,rad*1.9);g.addColorStop(0,'rgba(12,20,40,0)');g.addColorStop(1,`rgba(12,20,40,${.66*dim})`);X.fillStyle=g;X.fillRect(0,0,W,H);X.strokeStyle=`rgba(255,215,106,${dim})`;X.lineWidth=3;X.beginPath();X.arc(r.x,r.y,rad+3*Math.sin(T*4),0,7);X.stroke()}
 if(drop&&!landed){const fall=span(t,land-.55,land);if(fall>0)sprite(r.x,r.y-(1-fall*fall)*H*.45,r.h)}
 if(!landed)return;
 const puff=span(t,land,land+.9);if(drop&&puff>0&&puff<1)for(let i=0;i<26;i++){const q=i/26*6.283,d=(r.w*.35+ease(puff)*90*S1)*(.8+rnd(i)*.5);star(r.x+Math.cos(q)*d,r.y+r.h*.4+Math.sin(q)*d*.5,(4+rnd(i+4)*7)*S1,1-puff)}
 const n=ease(span(t,land+.3,land+.7));if(n&&isNew(on.h.id)){const bx=Math.min(W-34,Math.max(34,r.x+r.w*.55)),by=Math.max(28,r.y-r.h*.6-8+Math.sin(T*3)*3);X.save();X.globalAlpha=n;X.fillStyle='#c8321f';X.strokeStyle='#ffd76a';X.lineWidth=3;X.beginPath();X.rect(bx-28,by-14,56,28);X.fill();X.stroke();X.fillStyle='#fff8e6';X.font='600 15px Mali,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText('New',bx,by+1);X.restore();star(bx+30,by-14,10+4*Math.sin(T*7),n);star(r.x-r.w*.5,r.y+r.h*.2,7+5*Math.sin(T*5+2),n)}
 const u=Math.min(1.35,Math.max(.9,S1)),[th,rom]=WHEREAT[on.h.room],below=r.y<H*.55,gap=Math.max(r.w,r.h)*.75+36;
 label([on.w.th+th,`${on.w.rom} ${rom}`,`The ${wareName(on.h.id).toLowerCase()} is ${roomOf(on.h)}.`],below?Math.min(H-104*u-80,r.y+gap):Math.max(12,r.y-gap-104*u),ease(span(t,land+.6,land+1)))}

function frame(T){size();X.clearRect(0,0,W,H);
 if(on.mode==='spot')return landing(T,0,false);
 if(on.mode==='short')return hero(T,1);
 if(T<LAND){if(T<FLY+.7)hero(T,1-span(T,FLY+.3,FLY+.7));if(T>=FLY){if(T>FLY+.5)goRoom();flight(T)}if(T>LAND-.5)landing(T,LAND,true);return}
 goRoom();landing(T,LAND,true)}

/* sound, made in code, and the game's own Thai voice */
function tone(f,t,dur,type='sine',vol=.15,to){if(E.S.set.fx===false||!E.vcCtx||E.vcCtx.state!=='running')return;const C=E.vcCtx,o=C.createOscillator(),g=C.createGain(),at=C.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,at);if(to)o.frequency.exponentialRampToValueAtTime(to,at+dur);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g).connect(C.destination);o.start(at);o.stop(at+dur+.05)}
const heroCues=()=>[[.35,()=>tone(300,0,.5,'sine',.08,900)],[.9,()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.07,1.3,'triangle',.11))],...BEATS.map((b,i)=>[b,()=>on.trick.sound?.(i,tone)]),[2.3,()=>say(`${on.w.th}หนึ่ง${on.h.cl[0].th}`)]];
const landCues=at=>[[at+.9,()=>{tone(140,0,.25,'sine',.3,60);[784,1047,1319].forEach((f,i)=>tone(f,.08+i*.09,.9,'triangle',.08))}],[at+1.6,()=>say(on.w.th+WHEREAT[on.h.room][0])]];

/* playing */
const end=()=>on.mode==='spot'?1.6:on.mode==='short'?SHORT:LAND+2;
function tick(now){if(!on)return;const T=on.seek??(now-on.t0)/1000;
 while(on.seek==null&&on.played<on.cues.length&&T>=on.cues[on.played][0])on.cues[on.played++][1]();
 frame(T);
 if(on.mode==='short'&&on.seek==null&&T>=SHORT)return done();
 const settled=T>=end();if(settled!==on.settled){on.settled=settled;next.textContent=settled?'Done':'Skip';if(settled){storyBtn.hidden=!on.news;box.querySelector('[role=status]').textContent=`${on.w.th}${WHEREAT[on.h.room][0]}. The ${wareName(on.h.id)} is ${roomOf(on.h)}.`}}
 raf=requestAnimationFrame(tick)}
function jump(){if(!on)return;if(on.mode==='short'||on.settled)return done();goRoom();const T=end()+.01;on.t0=performance.now()-T*1000;on.played=on.cues.length;on.seek=still()?T:null}
function done(){if(!on)return;cancelAnimationFrame(raf);hide(false);on=null;if(box.open)box.close();render()}
self.rewardEnd=done;
self.rewardSeek=T=>{if(!on)return;on.seek=T;on.played=on.cues.length};
const play=async(mode,h,news)=>{done();const id=h.id,me=on={mode,h,news,w:BY[id],trick:trickOf(id),played:0};
 hold(id);for(let i=0;i<40&&SMALL.has(id)&&!SPRITE[id]&&!ownArt(id);i++)await new Promise(r=>setTimeout(r,50));
 const [pw,ph]=PIC[id],im=await load(artOf(id));if(im){const c=mk(pw*2,ph*2);c.getContext('2d').drawImage(im,0,0,c.width,c.height);me.im=c;me.line=outline(c)}me.ratio=pw/ph;
 if(mode==='full')me.house=await load(`art/t-house-${lookNow()}.webp`);
 if(on!==me)return;
 me.cues=mode==='spot'?[]:mode==='short'?heroCues():[...heroCues(),[FLY,()=>tone(200,0,1.2,'triangle',.07,1200)],...landCues(LAND)];
 next.textContent='Skip';storyBtn.hidden=true;box.querySelector('[role=status]').textContent=mode==='spot'?'':`${me.w.th}, ${wareName(id)}.`;
 if(!box.open)box.showModal();next.focus({preventScroll:true});
 if(mode==='spot'){goRoom();next.textContent='Done'}
 me.t0=performance.now()+(mode==='spot'?250:0);
 // Keeping still: a picture of the sunburst, then of where it is. No movement in between
 if(still()){me.seek=mode==='spot'?3:3;me.played=me.cues.length;if(mode!=='spot'){say(`${me.w.th}หนึ่ง${h.cl[0].th}`);setTimeout(()=>{if(on===me&&!me.settled)mode==='short'?done():jump()},2500)}}
 raf=requestAnimationFrame(tick)};
box.addEventListener('click',e=>{if(e.target.closest('[data-rw=story]')){done();return storyGo()}jump()});
box.addEventListener('cancel',e=>{e.preventDefault();done()});
return play;
}
/* ---------- each thing's own trick: what it is for, then one touch of wonder ---------- */
// behind() is drawn under the thing and front() over it; pose() moves it (dx and dy are in heights of the thing); sound(i) is called on each of the four beats.
// h is the height of the thing's picture on screen and cx, cy its middle. Everything depends only on T. The shared show (show.js) hands over K.
self.rewardTricks=K=>{
const {X,star,glow,clamp,span,ease,lerp,rnd,BEATS}=K;
const TAU=Math.PI*2, INK='#3b231d';
const grow=(T,a,d=.5)=>ease(span(T,a,a+d)), loop=(T,i,speed)=>(T*speed*(.8+rnd(i)*.4)+rnd(i+1))%1;
const paint=(fill,line=INK,w=2)=>{X.fillStyle=fill;X.fill();if(line){X.strokeStyle=line;X.lineWidth=w;X.stroke()}};
const dot=(x,y,r,fill,line,w)=>{X.beginPath();X.arc(x,y,Math.max(0,r),0,TAU);paint(fill,line,w)};
const oval=(x,y,rx,ry,rot,fill,line,w)=>{X.beginPath();X.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);paint(fill,line,w)};
const at=(x,y,rot,s,draw)=>{X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);draw();X.restore()};
const fade=(a,draw)=>{if(a<=0)return;X.save();X.globalAlpha*=clamp(a);draw();X.restore()};
const leaf=(x,y,len,rot,fill='#4f9a48')=>at(x,y,rot,1,()=>{X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(len*.5,-len*.38,len,0);X.quadraticCurveTo(len*.5,len*.38,0,0);paint(fill)});
const flower=(x,y,r,col,rot=0,petals=5,eye='#ffd76a')=>at(x,y,rot,1,()=>{for(let i=0;i<petals;i++){X.rotate(TAU/petals);oval(r*.55,0,r*.6,r*.36,0,col,INK,1.5)}dot(0,0,r*.25,eye,INK,1.5)});
const heart=(x,y,r,col='#e2556f')=>at(x,y,0,r,()=>{X.beginPath();X.moveTo(0,.9);X.bezierCurveTo(-1.5,0,-.9,-1.2,0,-.4);X.bezierCurveTo(.9,-1.2,1.5,0,0,.9);paint(col,INK,2/Math.max(1,r))});
const bubble=(x,y,r)=>{if(r<=0)return;dot(x,y,r,'rgba(215,245,255,.3)','#eaffff',1.8);dot(x-r*.35,y-r*.35,r*.2,'#ffffff',null)};
const word=(t,x,y,size,fill)=>{X.font=`${size}px "Noto Sans Thai Looped",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=fill;X.fillText(t,x,y)};
// a ribbon drawn from its start to k of the way along it
const path=(pt,k,col,w,n=40)=>{if(k<=0)return;X.beginPath();for(let i=0;i<=n;i++){const [x,y]=pt(i/n*k);i?X.lineTo(x,y):X.moveTo(x,y)}X.lineCap='round';X.strokeStyle=col;X.lineWidth=w;X.stroke()};
const night=(k,col='12,16,44')=>{X.fillStyle=`rgba(${col},${.82*k})`;X.fillRect(0,0,K.W,K.H)};
const chime=(f,tone,d=.8,v=.08)=>tone(f,0,d,'triangle',v);

return {
/* kitchen */
gaewgaafae:{ // steam curls up into a golden cloud shaped like a lotus
 front(T,cx,cy,h){const s=K.S1,top=cy-h*.36;for(let i=0;i<3;i++){const k=grow(T,1.4+i*.18,1);path(t=>[cx+(i-1)*h*.17*(1-t)+Math.sin(t*9-T*3+i*2)*h*.07,top-t*h*.52],k,'rgba(255,250,235,.85)',7*s)}
  const k=grow(T,2.2,.9);if(!k)return;const by=cy-h*.9+Math.sin(T*2)*3;glow(cx,by,h*.8*k,'255,214,120',.8*k);
  for(const [q,len] of [[-1.35,.34],[1.35,.34],[-.85,.43],[.85,.43],[-.4,.5],[.4,.5],[0,.56]])at(cx,by+h*.2,q-Math.PI/2,k,()=>{const L=h*len;X.beginPath();X.moveTo(0,0);X.bezierCurveTo(L*.25,-L*.4,L*.8,-L*.25,L,0);X.bezierCurveTo(L*.8,L*.25,L*.25,L*.4,0,0);paint('#ffe6a0','#b9822a',2.5)})},
 sound(i,tone){if(i<2){tone(900-i*100,0,.5,'sine',.07,300);tone(700,.1,.4,'sine',.05,260)}else{tone(2093,0,.4,'triangle',.08);tone(2637,.07,.5,'triangle',.06)}}},
maigrataang:{ // new leaves unfurl and it flowers, as a butterfly lands
 front(T,cx,cy,h){const s=K.S1,top=cy-h*.2;
  for(let i=0;i<9;i++){const k=back(grow(T,1.4+i*.13,.6)),q=-Math.PI/2+(i-4)*.36,d=h*(.2+rnd(i)*.16);if(k>0)leaf(cx+Math.cos(q)*d*.5,top+Math.sin(q)*d,h*.3*k,q,i%2?'#4f9a48':'#6cbb5a')}
  for(let i=0;i<5;i++){const k=back(grow(T,2.2+i*.17,.5)),q=-Math.PI/2+(i-2)*.55;if(k>0)flower(cx+Math.cos(q)*h*.5,top+Math.sin(q)*h*.46,h*.11*k,['#e58aa9','#fff3c4','#ff9f68'][i%3],T*.4+i)}
  const k=grow(T,2.3,1.5),x=lerp(K.W+30,cx+h*.28,k)+Math.sin(T*5)*18*(1-k),y=lerp(cy-h,top-h*.52,k)+Math.sin(T*7)*12*(1-k),flap=.35+.65*Math.abs(Math.sin(T*(k<1?13:4)));
  at(x,y,-.2,s,()=>{for(const d of [-1,1]){oval(d*13*flap,-7,14*flap,13,d*.5,'#ff9f43');oval(d*9*flap,9,9*flap,9,-d*.5,'#ffd76a')}oval(0,0,3,15,0,INK)})},
 sound(i,tone){chime([659,880,988,1319][i],tone,.9)}},
krueangbpan:{ // the fruit whirls into a rainbow that spills out of the jug
 front(T,cx,cy,h){const s=K.S1,top=cy-h*.34,cols=['#e2556f','#ff9f43','#ffd76a','#6cbb5a','#4fb0d8','#8a6ad0'];
  cols.forEach((c,i)=>{const k=grow(T,1.6+i*.07,1.3),side=i%2?-1:1;path(t=>[cx+side*(Math.sin(t*5+i)*h*.1+t*t*h*(.9+i*.07)),top-Math.sin(t*Math.PI*.85)*h*(.75-i*.05)+t*t*h*.5],k,c,11*s)});
  for(let i=0;i<14;i++){const k=grow(T,1.4+i*.06,.6),q=i/14*TAU+T*4,x=cx+Math.cos(q)*h*(.18+.45*k)*(1+rnd(i)*.4),y=top-h*.1+Math.sin(q)*h*.2*k-k*h*.25*rnd(i+3);
   if(k>0)at(x,y,q,s*(.8+rnd(i+2)*.6),()=>{if(i%3===0){dot(0,0,9,'#e2556f',INK);leaf(0,-8,9,-1)}else if(i%3===1){X.beginPath();X.arc(0,0,12,0,Math.PI);X.closePath();paint('#ffb02e')}else{dot(0,0,8,'#a7d66a',INK);dot(0,0,3,'#fff8e6')}})}},
 pose(T,p){if(T>1.4&&T<3.6){p.rot+=Math.sin(T*55)*.035;p.dx+=Math.sin(T*47)*.012}},
 sound(i,tone){tone(140+i*40,0,.6,'sawtooth',.05,420+i*80)}},
mohtohd:{ // the drawer glows, then spring rolls leap out and circle
 behind(T,cx,cy,h){const k=grow(T,1.4,.5);glow(cx,cy+h*.18,h*1.1*k,'255,130,30',.85*k)},
 front(T,cx,cy,h){const s=K.S1;glow(cx,cy+h*.18,h*.3,'255,220,120',.7*grow(T,1.4,.3)*(.8+.2*Math.sin(T*14)));
  for(let i=0;i<8;i++){const k=grow(T,1.65+i*.12,.8),q=i/8*TAU+(T-1.6)*1.9,ex=cx+Math.cos(q)*h*.85,ey=cy+Math.sin(q)*h*.42-h*.05;if(!k)continue;
   const x=lerp(cx,ex,k),y=lerp(cy+h*.18,ey,k)-Math.sin(k*Math.PI)*h*.55;
   at(x,y,q*1.4,s,()=>{X.beginPath();X.roundRect(-20,-8,40,16,8);paint('#e0a23a',INK,2);X.beginPath();for(const d of [-9,0,9]){X.moveTo(d-3,-7);X.lineTo(d+3,7)}X.strokeStyle='#a8671c';X.lineWidth=2;X.stroke()});
   if(k===1)star(x-22*s,y-14*s,(4+3*Math.sin(T*9+i))*s,.9)}},
 pose(T,p){for(const b of BEATS){const q=span(T,b,b+.25);if(q>0&&q<1){p.sx+=Math.sin(q*Math.PI)*.08;p.dy-=Math.sin(q*Math.PI)*.04}}},
 sound(i,tone){if(!i)tone(1568,0,.7,'sine',.2);for(let n=0;n<9;n++)tone(2400+rnd(i*9+n)*2600,.05+n*.045,.035,'square',.018)}},
krueangchong:{ // coffee arcs into a tiny cup, and the steam draws a heart
 front(T,cx,cy,h){const s=K.S1,gx=cx+h*.95,gy=cy+h*.3,k=back(grow(T,1.4,.4)),pour=grow(T,1.7,.5),stop=grow(T,3,.4);
  if(pour>0&&stop<1)path(t=>{const q=lerp(stop,pour,t);return [lerp(cx+h*.04,gx,q),lerp(cy,gy-h*.12,q*q)-Math.sin(q*Math.PI)*h*.75]},1,'#7a4a28',8*s);
  if(k>0)at(gx,gy,0,k*h/150,()=>{X.beginPath();X.arc(22,-2,12,-1.4,1.4);X.strokeStyle=INK;X.lineWidth=6;X.stroke();X.beginPath();X.moveTo(-24,-18);X.lineTo(24,-18);X.quadraticCurveTo(22,20,0,20);X.quadraticCurveTo(-22,20,-24,-18);paint('#fff8e6',INK,3);oval(0,-18,24,6,0,'#7a4a28',INK,2.5)});
  const d=grow(T,2.6,.9),r=h*.27,mx=gx,my=gy-h*.62;for(const side of [-1,1])path(t=>{const q=Math.PI*t;return [mx+side*r*Math.pow(Math.sin(q),3),my-r*(13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q))/15]},d,'rgba(255,250,235,.95)',8*s);
  if(d===1){glow(mx,my,r*2,'255,170,190',.35);star(mx+r,my-r,(8+5*Math.sin(T*8))*s,1)}},
 sound(i,tone){tone(220+i*30,0,.5,'sawtooth',.03,150);for(let n=0;n<4;n++)tone(180+rnd(i*4+n)*240,n*.11,.09,'sine',.09,500)}},

/* living room (the speaker and fish tank are in show.js) */
giitaa:{ // it strums itself, and ribbons of notes sway across the screen
 behind(T,cx,cy,h){const s=K.S1,W=K.W;['#ffd76a','#e58aa9','#5fd0e0'].forEach((c,i)=>{const k=grow(T,1.55+i*.3,1.2),y=t=>cy+(i-1)*h*.55+Math.sin(t*7-T*3+i*2)*h*.2;
   path(t=>[t*W,y(t)],k,c,6*s,60);for(let n=0;n<5;n++){const t=(n+.5)/5;if(t<k)word(n%2?'♫':'♪',t*W,y(t)-18*s,30*s,c)}})},
 front(T,cx,cy,h){for(const b of BEATS){const q=span(T,b,b+.55);if(!q||q===1)continue;for(let i=-1;i<=1;i++){path(t=>[cx+i*h*.022+Math.sin(t*Math.PI)*Math.sin(t*3+T*70+i)*h*.03*(1-q)+t*h*.05,cy+h*.2-t*h*.52],1,`rgba(255,250,235,${1-q})`,1.6*K.S1,24)}
   X.beginPath();X.arc(cx,cy+h*.12,h*(.2+q*.5),0,TAU);X.strokeStyle=`rgba(255,240,190,${(1-q)*.7})`;X.lineWidth=3*K.S1;X.stroke()}},
 pose(T,p){for(const [i,b] of BEATS.entries()){const q=span(T,b,b+.4);if(q>0&&q<1)p.rot+=Math.sin(q*Math.PI*3)*.07*(1-q)*(i%2?-1:1)}},
 sound(i,tone){[[196,247,294],[220,277,330],[247,294,370],[262,330,392]][i].forEach((f,n)=>tone(f,n*.05,.9,'triangle',.1))}},
ruubwaad:{ // the painted scene comes alive: the sun rises and the water moves past the frame
 behind(T,cx,cy,h){const s=K.S1,k=grow(T,1.4,1.6),sy=cy+h*.1-k*h*.75,sx=cx+h*.22;
  glow(sx,sy,h*1.3*k,'255,170,80',.75*k);for(let i=0;i<14;i++){const q=i/14*TAU+T*.4;path(t=>[sx+Math.cos(q)*h*lerp(.24,.55*k+.24,t),sy+Math.sin(q)*h*lerp(.24,.55*k+.24,t)],1,'rgba(255,214,120,.8)',5*s,2)}dot(sx,sy,h*.18,'#ffd76a','#e8792b',4*s)},
 front(T,cx,cy,h){const s=K.S1,W=K.W,H=K.H,rise=grow(T,1.8,1.3);
  ['#5fb4c4','#3f8ea6','#2a6a86'].forEach((c,i)=>{const base=lerp(H+30,cy+h*.36+i*h*.18,rise);X.beginPath();X.moveTo(0,H);for(let x=0;x<=W+20;x+=20)X.lineTo(x,base+Math.sin(x*.025-T*(2.4-i*.5)+i*2)*11*s);X.lineTo(W+20,H);X.closePath();fade(.88,()=>paint(c,'#eaffff',2.5*s))});
  const bx=lerp(-60,cx+h*.75,grow(T,2,1.8)),by=cy+h*.4+Math.sin(T*3)*6*s;if(rise>.6)at(bx,by,Math.sin(T*2.4)*.07,s,()=>{X.beginPath();X.moveTo(-26,-6);X.lineTo(26,-6);X.lineTo(15,10);X.lineTo(-16,10);X.closePath();paint('#c98a4a');X.beginPath();X.moveTo(0,-8);X.lineTo(0,-48);X.lineTo(24,-12);X.closePath();paint('#fff8e6')});
  for(let i=0;i<4;i++){const q=grow(T,1.9+i*.15,2),x=lerp(-40,W*(.75+i*.07),q),y=cy-h*.8-i*14*s+Math.sin(T*2+i)*8,f=Math.sin(T*10+i)*9*s;if(q>0)path(t=>[x+(t-.5)*30*s,y-Math.abs(t-.5)*2*f+Math.sin(t*TAU*2)*2],1,INK,3*s,12)}},
 sound(i,tone){tone(240,0,.6,'sine',.05,420);if(i>1){tone(2200,.1,.1,'sine',.07,3000);tone(2400,.28,.1,'sine',.06,3100)}}},
hunyon:{ // it zooms a loop, sweeping dust into a trail of stars
 behind(T,cx,cy,h){const s=K.S1;for(let i=0;i<70;i++){const t=1.5+i*.032,[dx,dy]=hoover(t),x=cx+dx*h+(rnd(i)-.5)*30*s,y=cy+dy*h+h*.14+(rnd(i+1)-.5)*30*s;
   if(T<t)dot(x,y,(3+rnd(i+2)*4)*s,'rgba(190,176,150,.8)');else star(x,y,(6+rnd(i+3)*9)*s*(1-span(T,t+1.2,t+2.4)),1)}},
 pose(T,p){const [dx,dy]=hoover(T);p.dx+=dx;p.dy+=dy;p.rot+=Math.sin(T*13)*.05*span(T,1.5,1.8)},
 sound(i,tone){tone(120,0,.55,'sawtooth',.035,150);tone([880,988,880,1319][i],.2,.1,'square',.04);tone([1175,1319,1175,1760][i],.34,.1,'square',.04)}},

/* bedroom */
kohmhua:{ // the screen goes to night, it clicks on, and moths dance in warm light
 behind(T,cx,cy,h){night(grow(T,1.4,.35));const on=grow(T,2.1,.25),lx=cx+h*.08,ly=cy-h*.12;if(!on)return;glow(lx,ly,h*1.7,'255,200,90',.8*on);
  X.beginPath();X.moveTo(lx-h*.28,ly+h*.06);X.lineTo(lx+h*.28,ly+h*.06);X.lineTo(lx+h*.85,ly+h*1.1);X.lineTo(lx-h*.85,ly+h*1.1);X.fillStyle=`rgba(255,226,150,${.28*on})`;X.fill();
  for(let i=0;i<24;i++)star(rnd(i)*K.W,rnd(i+30)*K.H*.4,(3+2*Math.sin(T*4+i))*K.S1,.8)},
 front(T,cx,cy,h){const s=K.S1,on=grow(T,2.1,.25);glow(cx+h*.08,cy,h*.35,'255,240,190',.55*on);
  for(let i=0;i<5;i++){const k=grow(T,2.2+i*.12,.7),q=T*(1.6+rnd(i))*(i%2?-1:1)+i*1.4,R=h*(.48+rnd(i+2)*.3),x=lerp(i%2?K.W+20:-20,cx+Math.cos(q)*R,k),y=lerp(cy-h,cy+Math.sin(q*1.7)*R*.55,k),f=.3+.7*Math.abs(Math.sin(T*18+i));
   if(k>0)at(x,y,Math.sin(q)*.4,s,()=>{for(const d of [-1,1])oval(d*9*f,0,10*f,7,d*.5,'#e9ddc4');oval(0,0,3,8,0,'#8a6f52')})}},
 sound(i,tone){if(i===1){tone(1800,.5,.04,'square',.12);return}for(let n=0;n<3;n++)tone(4300,n*.07+(i%2)*.1,.03,'square',.015)}},
dtuggadtaa:{ // it bounces and hugs the air as hearts float up
 front(T,cx,cy,h){const s=K.S1;for(let i=0;i<22;i++){const t0=1.5+i*.1,k=span(T,t0,t0+1.7);if(k>0&&k<1)fade(Math.min(1,(1-k)*2),()=>heart(cx+(rnd(i)-.5)*h*1.9+Math.sin(T*3+i)*10*s,cy+h*.2-k*h*(1.1+rnd(i+4)*.5),(8+rnd(i+2)*11)*s,['#e2556f','#ff8fa3','#ffd76a'][i%3]))}},
 pose(T,p){for(const b of BEATS){const q=span(T,b,b+.5);if(q>0&&q<1){const up=Math.sin(q*Math.PI);p.dy-=up*.2;const sq=Math.sin(q*TAU)*.1;p.sx+=up*.06-sq*.4;p.sy+=sq}}},
 sound(i,tone){tone(700,0,.12,'square',.05,1300);tone(1300,.13,.14,'square',.04,800)}},
mohnkaang:{ // it flops down and feathers burst, drifting like snow
 front(T,cx,cy,h){const s=K.S1,t=T-1.9;if(t<0)return;glow(cx,cy+h*.2,h*.9,'255,250,235',.6*(1-span(t,0,.5)));
  for(let i=0;i<54;i++){const q=rnd(i)*TAU,d=ease(span(t,0,.7))*h*(.25+rnd(i+1)*1.25),fall=Math.max(0,t-.3)*h*(.16+rnd(i+2)*.18),x=cx+Math.cos(q)*d*1.15+Math.sin(T*2.2+i)*14*s,y=cy+Math.sin(q)*d*.8+fall;
   at(x,y,Math.sin(T*2.2+i)*.9+q,s*(.7+rnd(i+3)*.7),()=>{oval(0,0,13,4.5,0,'#fffaf0','#9c8f7a',1.2);X.beginPath();X.moveTo(-17,1);X.lineTo(10,0);X.strokeStyle='#9c8f7a';X.lineWidth=1.2;X.stroke()})}},
 pose(T,p){const up=ease(span(T,1.35,1.7))*(1-span(T,1.75,1.9)**2);p.dy-=up*.45;p.rot+=up*-.35;const q=span(T,1.9,2.4);if(q>0&&q<1){const b=Math.sin(q*Math.PI*2)*.22*(1-q);p.sx+=b;p.sy-=b}},
 sound(i,tone){if(i===1){tone(130,.3,.3,'sine',.45,50)}else chime([1760,0,1568,1319][i]||880,tone,.7,.04)}},
krueangfohg:{ // grey haze is sucked in and the scene turns clear and bright, with petals
 behind(T,cx,cy,h){const clear=grow(T,2.5,.8);X.fillStyle=`rgba(112,108,100,${.7*grow(T,1.4,.25)*(1-clear)})`;X.fillRect(0,0,K.W,K.H);glow(cx,cy,h*2.4*clear,'190,245,255',.7*clear)},
 front(T,cx,cy,h){const s=K.S1,inx=cx,iny=cy-h*.2;for(let i=0;i<44;i++){const k=ease(span(T,1.55+rnd(i)*.5,2.4+rnd(i)*.5)),q=rnd(i+1)*TAU,d=h*(.7+rnd(i+2)*1.1);if(k<1)fade(grow(T,1.4,.2),()=>dot(inx+Math.cos(q+k*2)*d*(1-k),iny+Math.sin(q+k*2)*d*(1-k),(9+rnd(i+3)*15)*s*(1-k*.8),'rgba(150,140,125,.75)',null))}
  for(let i=0;i<24;i++){const k=span(T,2.6+rnd(i)*.5,4.2+rnd(i)*.5);if(k>0&&k<1)at(inx+Math.cos(rnd(i+5)*TAU)*k*h*1.5,iny-h*.15+Math.sin(rnd(i+5)*TAU)*k*h+k*k*h*.35,k*7+i,s,()=>oval(0,0,10,6,0,i%2?'#ffb7c9':'#fff3c4',INK,1.2))}
  for(let i=0;i<3;i++){const k=span(T,2.5+i*.25,3.5+i*.25);if(k>0&&k<1){X.beginPath();X.arc(inx,iny,h*(.2+k*1.3),0,TAU);X.strokeStyle=`rgba(220,250,255,${1-k})`;X.lineWidth=6*s*(1-k);X.stroke()}}},
 sound(i,tone){if(i<2)tone(900,0,.6,'sine',.07,180);else chime([0,0,1047,1568][i],tone,1,.09)}},

/* front door (the lucky cat is in show.js) */
puangmaalai:{ // it swings as jasmine petals rain down
 behind(T,cx,cy,h){glow(cx,cy,h*1.2,'255,244,210',.6*grow(T,1.4))},
 front(T,cx,cy,h){const s=K.S1,a=grow(T,1.4,.4);for(let i=0;i<46;i++){const p=loop(T,i,.34),x=rnd(i+2)*K.W+Math.sin(T*1.6+i)*18*s,y=p*(K.H+60)-30;
   fade(a,()=>{if(i%4)at(x,y,T*(rnd(i+3)-.5)*3+i,s*(.8+rnd(i+4)*.6),()=>oval(0,0,9,5.5,0,'#fffdf4','#a99a78',1.2));else flower(x,y,11*s,'#fffdf4',T+i)})}},
 pose(T,p){const k=grow(T,1.4,.4)*(1-span(T,3.8,4.3)*.6),q=Math.sin((T-1.4)*4.2)*.24*k;p.rot+=q;p.dx+=q*.35},
 sound(i,tone){tone(i%2?784:659,0,1.6,'sine',.14);tone(i%2?1580:1328,0,1,'sine',.04)}},
dtuujodmaai:{ // the flap opens and letters fly out like birds
 front(T,cx,cy,h){const s=K.S1,sy=cy-h*.12,open=grow(T,1.4,.3);at(cx,sy-h*.04,0,1,()=>{X.beginPath();X.moveTo(-h*.17,0);X.lineTo(h*.17,0);X.lineTo(h*.15,lerp(h*.07,-h*.14,open));X.lineTo(-h*.15,lerp(h*.07,-h*.14,open));X.closePath();paint('#6e1f18',INK,2.5)});
  for(let i=0;i<11;i++){const k=span(T,1.65+i*.14,3.2+i*.14);if(!k)continue;const e=ease(Math.min(1,k)),side=i%2?1:-1,x=cx+side*e*h*(.35+rnd(i)*1.1)+Math.sin(k*9+i)*14*s,y=sy-e*h*(.4+rnd(i+1)*.9)-Math.sin(e*Math.PI)*h*.25+Math.sin(T*5+i)*5*s,f=Math.sin(T*15+i*2);
   at(x,y,side*.18*Math.sin(T*4+i),s*(.4+.75*e),()=>{for(const d of [-1,1]){X.beginPath();X.moveTo(d*16,-4);X.quadraticCurveTo(d*34,-18-f*14,d*44,-6-f*18);X.quadraticCurveTo(d*30,2,d*16,6);paint('#fffdf4',INK,1.5)}X.beginPath();X.rect(-18,-12,36,24);paint('#fff3d6');X.beginPath();X.moveTo(-18,-12);X.lineTo(0,2);X.lineTo(18,-12);X.strokeStyle=INK;X.lineWidth=2;X.stroke();dot(0,2,4,'#c8321f')})}},
 sound(i,tone){for(let n=0;n<6;n++)tone(520+rnd(i*6+n)*300,n*.055,.04,'triangle',.07,240);if(i===3)chime(1319,tone)}},
grabpaodoentaang:{ // it spins, and stickers of Thai places slap onto it
 front(T,cx,cy,h){const s=K.S1;[['กรุงเทพ','#c8321f',-.17,-.14],['ภูเก็ต','#2a6a86',.16,.04],['เชียงใหม่','#4f7a3a',-.11,.18],['อยุธยา','#a8671c',.1,-.23]].forEach(([name,col,x,y],i)=>{const t=BEATS[i]+.15,k=span(T,t,t+.22);if(!k)return;
   at(cx+x*h,cy+y*h,(i%2?.2:-.18),s*lerp(2.6,1,ease(k)),()=>{X.font='17px "Noto Sans Thai Looped",sans-serif';const w=X.measureText(name).width+18;X.beginPath();X.roundRect(-w/2,-15,w,30,8);paint('#fff8e6',col,4);word(name,0,1,17,col)});
   const q=span(T,t+.2,t+.6);if(q>0&&q<1)for(let n=0;n<8;n++){const a=n/8*TAU;star(cx+x*h+Math.cos(a)*(30+q*40)*s,cy+y*h+Math.sin(a)*(20+q*28)*s,7*s,1-q)}})},
 pose(T,p){const q=ease(span(T,1.35,1.65));if(q>0&&q<1)p.sx*=Math.cos(q*TAU)||.05;for(const b of BEATS){const k=span(T,b+.35,b+.55);if(k>0&&k<1)p.rot+=Math.sin(k*TAU)*.06}},
 sound(i,tone){tone(200,.15,.09,'square',.14,70);tone(900,.24,.12,'triangle',.05)}},

/* bathroom */
tianhohm:{ // the flame catches and its scent draws gold swirls in the dark
 behind(T,cx,cy,h){night(grow(T,1.4,.4),'24,12,30');const k=grow(T,1.9,.5);glow(cx,cy-h*.34,h*1.5*k,'255,170,60',.75*k)},
 front(T,cx,cy,h){const s=K.S1,fx=cx,fy=cy-h*.36,k=grow(T,1.75,.25),w=Math.sin(T*13)*h*.015;if(k){glow(fx,fy,h*.42*k,'255,230,150',.95);at(fx,fy+h*.06,0,k,()=>{X.beginPath();X.moveTo(0,0);X.bezierCurveTo(-h*.09,-h*.05,-h*.03,-h*.13,w,-h*.2);X.bezierCurveTo(h*.04,-h*.12,h*.09,-h*.05,0,0);paint('#ffd76a','#e8792b',2.5)})}
  [[-1,0],[1,.25],[-1,.5],[1,.75]].forEach(([d,wait],i)=>{const q=grow(T,2.1+wait,1.3);path(t=>{const turn=t*t*9,r=h*.2*Math.max(0,t-.4);return [fx+d*(t*h*(.75+i*.12)+Math.sin(turn)*r),fy-h*.1-t*h*(.35+(i>1?.55:0))-(1-Math.cos(turn))*r+Math.sin(T*2+i)*3]},q,'rgba(255,214,110,.9)',4.5*s,70);if(q>.9)star(fx+d*h*(.75+i*.12),fy-h*(.45+(i>1?.55:0)),(6+4*Math.sin(T*7+i))*s,1)})},
 sound(i,tone){if(!i){tone(3000,.25,.18,'sawtooth',.04,500)}else chime([0,392,494,587][i],tone,1.4,.07)}},
promched:{ // wet footprints pad across it and burst into soap bubbles
 front(T,cx,cy,h){const s=K.S1;for(let i=0;i<6;i++){const t=1.45+i*.24,x=cx+(i-2.5)*h*.36,y=cy-h*.04+(i%2?-1:1)*h*.09,gone=span(T,t+.8,t+1.05);
   if(T>t&&gone<1)fade((1-gone)*Math.min(1,(T-t)*6),()=>at(x,y,Math.PI/2+(i%2?-.12:.12),s,()=>{oval(0,6,10,15,0,'#7fd0e0','#1d5f74',2);for(let n=0;n<4;n++)dot(-10+n*7,-15-(n===1||n===2?4:0),3.6,'#7fd0e0','#1d5f74',1.5)}));
   for(let n=0;n<9;n++){const k=T-(t+.85)-n*.03;if(k>0&&k<2)fade(1-span(k,1.4,2),()=>bubble(x+(rnd(i*9+n)-.5)*h*.6*Math.min(1,k*2)+Math.sin(k*5+n)*8*s,y-k*h*(.25+rnd(i+n*3)*.55),(5+rnd(n+i)*11)*s*Math.min(1,k*4)))}}},
 sound(i,tone){tone(500,0,.1,'sine',.15,140);for(let n=0;n<3;n++)tone(600+rnd(i*3+n)*600,.3+n*.09,.05,'sine',.12,1500)}},
gluaymai:{ // blooms open one by one and petals float up
 front(T,cx,cy,h){const s=K.S1,a=ringOf(9,h);a.forEach(([x,y],i)=>{const k=back(grow(T,1.45+i*.17,.5));if(k>0){glow(cx+x,cy+y,h*.2*k,'255,190,225',.5);flower(cx+x,cy+y,h*(.11+rnd(i)*.05)*k,['#c65b9a','#e58ac0','#f7b8da'][i%3],Math.sin(T+i)*.2,5,'#fff3c4')}});
  for(let i=0;i<28;i++){const t0=2+rnd(i)*1.4,k=span(T,t0,t0+1.8);if(k>0&&k<1)at(cx+(rnd(i+1)-.5)*h*2+Math.sin(k*8+i)*14*s,cy+h*.3-k*h*1.5,k*5+i,s,()=>fade((1-k)*2,()=>oval(0,0,9,5,0,'#e58ac0',INK,1)))}},
 sound(i,tone){[523,659,784].forEach((f,n)=>tone(f*[1,1.25,1.5,2][i],n*.08,.7,'triangle',.07))}},

/* laundry balcony */
gaprao:{ // it shoots up leaves, and chillies and garlic spin around it in a hot-wok flare
 behind(T,cx,cy,h){const s=K.S1,k=grow(T,2.1,.4);glow(cx,cy+h*.3,h*1.3*k,'255,120,30',.7*k);
  for(let i=0;i<11;i++){const x=cx+(i-5)*h*.17,L=h*(.35+.3*rnd(i)+.12*Math.sin(T*9+i*2))*k;if(L>0){X.beginPath();X.moveTo(x-h*.11,cy+h*.52);X.quadraticCurveTo(x-h*.07,cy+h*.52-L*.6,x+Math.sin(T*7+i)*h*.06,cy+h*.52-L);X.quadraticCurveTo(x+h*.09,cy+h*.52-L*.5,x+h*.11,cy+h*.52);paint(i%2?'#ff9f2e':'#ffd76a','#c8321f',2*s)}}},
 front(T,cx,cy,h){const s=K.S1;for(let i=0;i<12;i++){const k=back(grow(T,1.4+i*.06,.5)),q=-Math.PI/2+(i-5.5)*.27;if(k>0)leaf(cx+Math.cos(q)*h*.2,cy-h*.12+Math.sin(q)*h*.2,h*(.22+rnd(i)*.14)*k,q,i%2?'#3f8a3c':'#62ad4e')}
  for(let i=0;i<9;i++){const k=grow(T,2.1+i*.06,.6),q=i/9*TAU+(T-2)*2.8,x=cx+Math.cos(q)*h*.82*k,y=cy+Math.sin(q)*h*.42*k;if(k>0)at(x,y,q*1.5,s,()=>{if(i%3){X.beginPath();X.moveTo(-18,-4);X.quadraticCurveTo(0,14,22,6);X.quadraticCurveTo(4,-2,-14,-10);X.closePath();paint('#d42f1e');path(t=>[-16-t*8,-7-t*7],1,'#3f8a3c',4,4)}else{X.beginPath();X.moveTo(0,-15);X.bezierCurveTo(22,-2,14,14,0,13);X.bezierCurveTo(-14,14,-22,-2,0,-15);paint('#f6efe0')}})}},
 pose(T,p){const q=back(span(T,1.4,2));p.sy+=.12*q;p.dy-=.06*q},
 sound(i,tone){for(let n=0;n<12;n++)tone(2000+rnd(i*12+n)*3000,n*.035,.03,'square',.016);if(i===1)tone(90,.4,.7,'sawtooth',.08,220)}},
buarodnaam:{ // it tips, rain falls, a rainbow forms and sprouts pop up
 behind(T,cx,cy,h){['#e2556f','#ff9f43','#ffd76a','#6cbb5a','#4fb0d8','#8a6ad0'].forEach((c,i)=>{const k=grow(T,2.2+i*.04,1),R=h*(1.25-i*.075);path(t=>[cx+Math.cos(Math.PI*(1+t))*R,cy+h*.3+Math.sin(Math.PI*(1+t))*R],k,c,h*.07)})},
 front(T,cx,cy,h){const s=K.S1,a=grow(T,1.65,.3),sx=cx-h*.55,ground=cy+h*.78;
  if(a)for(let i=0;i<48;i++){const k=loop(T,i,1.1),x=sx-k*h*.35*(.4+rnd(i+2))+(rnd(i+3)-.5)*26*s,y=cy-h*.12+k*k*(ground-cy+h*.12);fade(a,()=>oval(x,y,3*s,7*s,.25,'#9fe0f5','#1d6f8a',1))}
  for(let i=0;i<7;i++){const k=back(grow(T,2.1+i*.16,.45)),x=cx-h*1.05+i*h*.22;if(k>0){path(t=>[x,ground-t*h*.17*k],1,'#3f8a3c',4*s,2);for(const d of [-1,1])leaf(x,ground-h*.17*k,h*.12*k,-Math.PI/2+d*1.1,'#6cbb5a');if(i%3===1)flower(x,ground-h*.24*k,h*.07*k,'#ff8fa3',T)}}},
 pose(T,p){const q=grow(T,1.4,.4);p.rot-=.42*q;p.dy-=.08*q;p.dx+=.1*q},
 sound(i,tone){for(let n=0;n<14;n++)tone(1400+rnd(i*14+n)*1800,n*.038,.03,'sine',.05,700);if(i===2)chime(784,tone,1.2)}},
maidtiiyung:{ // mosquitoes buzz in, and it swats them into sparks
 front(T,cx,cy,h){const s=K.S1;BEATS.forEach((b,i)=>{const [dx,dy]=SWATS[i],mx=cx+dx*h,my=cy+dy*h,hit=b+.4;
   if(T<hit){const k=ease(span(T,b-.35,hit-.05));if(k>0){const x=lerp(mx+Math.sign(dx)*K.W*.6,mx,k)+Math.sin(T*23+i*4)*9*s*(1.2-k),y=my+Math.sin(T*31+i)*9*s*(1.2-k),f=Math.sin(T*60);
     at(x,y,0,s*1.5,()=>{for(const d of [-1,1])oval(d*7,-7,8,4+f*2,d*.7,'rgba(230,245,255,.8)',INK,1);oval(0,0,5,9,.5,'#4a4048');dot(-3,-9,4,'#4a4048');path(t=>[-5-t*9,-12-t*5],1,INK,1.4,2)})}}
   else{const k=span(T,hit,hit+.7);if(k<1){glow(mx,my,h*.4*(1-k),'190,235,255',.9*(1-k));for(let n=0;n<14;n++){const q=n/14*TAU+i,d=ease(k)*h*(.25+rnd(i*14+n)*.35);star(mx+Math.cos(q)*d,my+Math.sin(q)*d+k*k*30*s,(6+rnd(n+i)*8)*s,1-k);if(n%4===0)path(t=>[mx+Math.cos(q)*d*t+(t>0&&t<1?(rnd(n+t*9)-.5)*16*s:0),my+Math.sin(q)*d*t+(t>0&&t<1?(rnd(n+t*7)-.5)*16*s:0)],1,`rgba(180,230,255,${1-k})`,2.5*s,4)}}}})},
 pose(T,p){BEATS.forEach((b,i)=>{const q=span(T,b+.18,b+.62);if(q>0&&q<1){const [dx,dy]=SWATS[i],e=Math.sin(q*Math.PI);p.dx+=dx*.75*e;p.dy+=(dy+.25)*.75*e;p.rot+=Math.sign(dx)*.7*e}})},
 sound(i,tone){tone(620,0,.35,'sawtooth',.035,700);tone(1600,.4,.1,'square',.1,120);tone(3200,.4,.06,'square',.05)}},
dtagraapaa:{ // clothes jump out, fold themselves in the air and drop back
 front(T,cx,cy,h){const s=K.S1;[['#5fb4dc','shirt',-.82,-.5],['#e58aa9','sock',-.42,-.92],['#fff3c4','shorts',.02,-1.05],['#8ecf7a','shirt',.46,-.9],['#c8321f','sock',.85,-.48]].forEach(([col,kind,dx,dy],i)=>{
   const up=ease(span(T,1.4+i*.14,2.1+i*.14)),down=ease(span(T,3.1+i*.1,3.65+i*.1)),fold=ease(span(T,2.25+i*.14,2.75+i*.14));if(!up||down===1)return;
   const x=cx+dx*h*up*(1-down),y=cy-h*.3+dy*h*up*(1-down)*.75-Math.sin(down*Math.PI)*h*.25;
   at(x,y,(1-fold)*Math.sin(T*6+i)*.5,s*lerp(.5,1.15,up)*lerp(1,.6,down),()=>{
    if(fold<.5){X.scale(1-fold,1);X.beginPath();if(kind==='shirt')[[-10,-22],[-30,-12],[-22,2],[-14,-3],[-14,22],[14,22],[14,-3],[22,2],[30,-12],[10,-22],[0,-16]].forEach(([a,b],n)=>n?X.lineTo(a,b):X.moveTo(a,b));else if(kind==='sock')[[-9,-22],[7,-22],[7,6],[22,14],[16,24],[-9,16]].forEach(([a,b],n)=>n?X.lineTo(a,b):X.moveTo(a,b));else [[-20,-16],[20,-16],[24,20],[5,20],[0,2],[-5,20],[-24,20]].forEach(([a,b],n)=>n?X.lineTo(a,b):X.moveTo(a,b));X.closePath();paint(col,INK,2.5)}
    else{for(let n=0;n<3;n++){X.beginPath();X.roundRect(-18,8-n*10*fold,36,11,4);paint(col,INK,2)}}});
   if(fold>.9&&down<.2)star(x+24*s,y-18*s,(7+4*Math.sin(T*9+i))*s,1)})},
 pose(T,p){for(const t of [1.4,3.5]){const q=span(T,t,t+.45);if(q>0&&q<1){const b=Math.sin(q*TAU)*.1*(1-q*.5);p.sx+=b;p.sy-=b;p.dy-=Math.max(0,b)*.4}}},
 sound(i,tone){for(let n=0;n<3;n++)tone(260+i*40,n*.13,.07,'triangle',.09,110)}},
gradinglom:{ // a breeze swings its tubes, and each rings a ripple of colour
 behind(T,cx,cy,h){const s=K.S1;for(let i=0;i<5;i++){const k=span(T,1.4+i*.28,2.8+i*.28);if(k>0&&k<1){const y=cy-h*.5+i*h*.25,x=lerp(-h,K.W+h,k);path(t=>[x-h*t,y+Math.sin(t*6+i)*10*s-(t<.14?Math.sin(t/.14*Math.PI)*16*s:0)],1,`rgba(235,250,255,${.8*Math.sin(k*Math.PI)})`,3.5*s,30)}}},
 front(T,cx,cy,h){const s=K.S1;['#ffd76a','#5fd0e0','#e58aa9','#a7e07a','#c7a8ff'].forEach((c,i)=>{const t=1.7+i*.34,k=span(T,t,t+1.2);if(!k||k===1)return;const x=cx+(i-2)*h*.13,y=cy+h*.04;
   for(const d of [0,.18]){const q=clamp(k-d);if(q>0){X.beginPath();X.ellipse(x,y,h*(.08+q*.9),h*(.06+q*.62),0,0,TAU);X.strokeStyle=c;X.globalAlpha=1-q;X.lineWidth=7*s*(1-q)+1;X.stroke();X.globalAlpha=1}}star(x,y,12*s*(1-k),1)})},
 pose(T,p){p.rot+=Math.sin((T-1.4)*5)*.13*grow(T,1.4,.5)},
 sound(i,tone){[[1047,1319],[1568,1175],[1319,1760],[2093,1568]][i].forEach((f,n)=>tone(f,n*.17,1.3,'sine',.09))}},
};
function hoover(t){const k=ease(span(t,1.5,3.9)),a=k*TAU;return [Math.sin(a)*1.05,(1-Math.cos(a))*-.34]}
function ringOf(n,h){return Array.from({length:n},(_,i)=>{const q=-Math.PI/2+(i%2?1:-1)*Math.ceil(i/2)*TAU/n;return [Math.cos(q)*h*.72,Math.sin(q)*h*.6]})}
function back(k){return k<=0?0:1+2.7*(k-1)**3+1.7*(k-1)**2}
};
const SWATS=[[-.75,-.35],[.78,-.55],[-.6,.25],[.7,.15]];
