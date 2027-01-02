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
