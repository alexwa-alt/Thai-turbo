
/* ---- the effects demo: only the pages in question, each effect Off, Subtle or Bold ---- */
const D={intro:1,w1:1,w3:1,w8:1,w13:1,w14:1,b12:1};
const TABS=[['Opening',-1,[['intro','Ink title, envelope turns']]],['W1 Sunset',0,[['w1','W1']]],['W3 Ink river',2,[['w3','W3']]],['W8 Lanterns',6,[['w8','W8']]],['W13 Door light',15,[['w13','W13']]],['W14 + B12',16,[['w14','W14 Flying lines'],['b12','B12 Tear']]]];
const HOW=['Tap the envelope to skip or to break the seal.','Each tap brings the sun lower and lights more lamps.','Tap once after the first line to pour the ink.','Tap to the second line for the crowd, then once more to lose it.','Tap once: the light narrows and goes.','Tap once to hear from the letter.'];
let tab=0;
const held_=T=>Math.min(T,HOLD);
/* W1: the sun goes down as you read and lamps come on along the far bank */
let sunk=0,sunAt=0;
/* everything in the river painting that is not open sky (roofs, trees, spire, water), found once,
   column by column, so the sun can be drawn behind it */
let land=null;const sunLayer=make(W,H);
function landMask(){if(land)return land;const w=1200,h=Math.round(w*I.river.height/I.river.width),m=make(w,h,g=>g.drawImage(I.river,0,0,w,h)),g=m.getContext('2d'),d=g.getImageData(0,0,w,h),p=d.data,top=Math.round(h*.3);
 for(let x=0;x<w;x++){let run=0,from=h;for(let y=top;y<h;y++){const i=(y*w+x)*4,a=p[i],b=p[i+1],c=p[i+2];run=a*.3+b*.59+c*.11<198||Math.max(a,b,c)-Math.min(a,b,c)>72?run+1:0;if(run===3){from=y-2;break}}
  for(let y=0;y<h;y++)p[(y*w+x)*4+3]=y<from?0:255}
 g.putImageData(d,0,0);return land=m}
function demoSky(T){const k=D.w1;if(!k)return;const now_=performance.now(),dt=Math.min(.1,(now_-sunAt)/1000);sunAt=now_;
 const goal=window.still!==undefined?cl(window.still/10):[.12,.55,1][Math.max(0,rel)]??1;sunk+=(goal-sunk)*Math.min(1,dt*1.1);const s=sunk,B=k===2;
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
/* W3: ink runs off the letter into the river and carries you into the memory */
function inkRiver(T){const B=D.w3===2,t=held_(T);X.drawImage(reading(5.4),0,0);evening(T,.45);
 const run=span(T,5.4,7),fill=span(T,6.2,8.2),show_=span(T,7.9,10.2);
 const r=rnd(19);X.strokeStyle='rgba(38,28,44,.85)';X.lineCap='round';
 for(let i=0;i<(B?11:6);i++){const x0=505+r()*120,y0=468+r()*30,x1=x0+(r()-.5)*(B?420:240),w=(B?9:5)*(.5+r());X.lineWidth=w;const q=cl(run*1.3-r()*.3);if(q<=0)continue;
  X.beginPath();X.moveTo(x0,y0);for(let u=0;u<=q;u+=.04){X.lineTo(lerp(x0,x1,u*u)+Math.sin(u*9+i+t*3)*(B?16:8)*u,lerp(y0,H+30,u))}X.stroke()}
 if(fill>0){const top=lerp(H+60,-80,fill);for(const [dy,a] of[[-34,.35],[0,.96]]){X.fillStyle=`rgba(46,36,58,${a})`;X.beginPath();X.moveTo(0,H);for(let x=0;x<=W;x+=20)X.lineTo(x,top+dy+Math.sin(x*.012+t*2.4+dy)*(B?38:18)+Math.sin(x*.031-t*3)*(B?16:7));X.lineTo(W,H);X.fill()}}
 if(show_>0){const m=memory(T),amp=(1-show_)*(B?60:24);X.save();X.globalAlpha=show_;for(let y=0;y<H;y+=4)X.drawImage(m,0,y,W,4,Math.sin(y*.045+t*4)*amp,y,W,4.6);X.restore()}
 if(fill>.2&&show_<1){X.strokeStyle=`rgba(235,230,245,${(1-show_)*.45*fill})`;X.lineWidth=2;for(let i=0;i<(B?14:7);i++){const x=(i*211+t*90)%1500-50,y=90+(i*137)%460;X.beginPath();X.ellipse(x,y,30+i%4*14,6,0,0,7);X.stroke()}}}
/* W8: lanterns light along the ruined pier, and their reflections stay when the crowd has gone */
const POSTS=[[340,300],[445,306],[580,280],[700,296],[800,330],[912,352],[1300,372]];
function lanterns(T){const B=D.w8===2,gone=span(T,11.55,13.05),t=held_(T);
 POSTS.forEach(([x,y],i)=>{const on=span(T,5.6+i*.32,6.2+i*.32);if(!on)return;const s=(B?1.5:.9)*(.55+i*.09),a=on*(1-gone),sway=Math.sin(t*1.6+i)*3;
  if(a>0){X.save();X.globalAlpha=a;X.strokeStyle='#4a3428';X.lineWidth=1.5;X.beginPath();X.moveTo(x,y-34*s);X.lineTo(x+sway,y-20*s);X.stroke();X.restore();
   glow(x+sway,y-8*s,(B?78:40)*s,'255,170,70',a*(B?.6:.45));X.fillStyle=`rgba(255,214,130,${a})`;X.beginPath();X.ellipse(x+sway,y-8*s,9*s,12*s,0,0,7);X.fill();X.fillStyle=`rgba(110,60,35,${a})`;X.fillRect(x+sway-7*s,y-22*s,14*s,4*s);X.fillRect(x+sway-7*s,y+3*s,14*s,4*s)}
  for(let j=1;j<(B?14:8);j++){X.fillStyle=`rgba(255,${B?160:180},60,${on*(.75-j*(B?.045:.08))})`;X.fillRect(x-9*s+Math.sin(T*2.6+j*1.5+i)*(2+j*(B?1.1:.7)),y+54+j*8,18*s,2.6)}})}
/* W13: the light from the doorway narrows to a line across his face and goes */
const shade=make(W,H);
function doorLight(T){const B=D.w13===2,k=span(T,7,9.6),off=span(T,9.9,10.9),g=shade.getContext('2d');
 const half=lerp(B?70:105,3.5,k),fx=696,fy=62;
 g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.fillStyle=`rgba(22,14,34,${lerp(B?.5:.28,B?.72:.45,k)+off*(B?.14:.1)})`;g.fillRect(0,0,W,H);
 if(off<1){const beam=c=>{c.beginPath();c.moveTo(1010,70);c.lineTo(1040,470);c.lineTo(fx-90,fy+half+lerp(240,16,k));c.lineTo(fx-90,fy-half+lerp(0,16,k));c.closePath()};
  g.save();g.globalCompositeOperation='destination-out';g.globalAlpha=(1-off)*.9;g.filter=`blur(${lerp(26,3,k)}px)`;beam(g);g.fill();g.restore()}
 X.drawImage(shade,0,0);
 if(off<1){X.save();X.globalCompositeOperation='lighter';X.filter=`blur(${lerp(20,2,k)}px)`;X.fillStyle=`rgba(255,196,110,${(1-off)*(B?.3:.14)+k*(1-off)*.25})`;X.beginPath();X.moveTo(1010,lerp(90,120,k));X.lineTo(1010,lerp(440,132,k));X.lineTo(fx-50,fy+half+12);X.lineTo(fx-50,fy-half+12);X.fill();X.restore()}}
/* W14: the written lines lift off the page and fly out low over the water like swallows */
function swallows(T){const B=D.w14===2,N=B?18:7,t=held_(T),r=rnd(83);
 for(let i=0;i<N;i++){const x0=590+r()*220,y0=290+r()*190,x1=40+r()*470,y1=215+r()*130,at=8.2+i*(B?.2:.42),u=span(T,at,at+(B?3.6:4.4));const len=(B?52:40)*(.7+r()*.5),ph=r()*6;
  if(T<8.2)continue;const x=lerp(x0,x1,u)-Math.sin(u*Math.PI)*r()*60,y=lerp(y0,y1,u*u*(3-2*u))+Math.sin(u*Math.PI)*(40+r()*90)+Math.sin(t*5+ph)*6*u,m=cl(u*2.6),s=1-u*.55,flap=Math.sin(t*11+ph)*(B?15:10)*m,lift=cl((held_(T)-at+.5)*2);
  if(T<at-.5)continue;X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle=`rgba(38,28,52,${lift*(1-span(T,at+5.5,at+7)*.6)})`;X.lineWidth=B?3.6:2.6;X.lineCap='round';X.lineJoin='round';X.beginPath();
  for(let k=0;k<=24;k++){const q=k/24-.5,wr=Math.sin(k*1.9+ph)*5*(k%3?1:.4),bird=-Math.abs(q)*2*(flap+8)+Math.sin(Math.abs(q)*Math.PI*2)*-9;const px=q*len*lerp(1.5,1.15,m),py=lerp(wr,bird,m);k?X.lineTo(px,py):X.moveTo(px,py)}X.stroke();
  if(m>.8){X.fillStyle=X.strokeStyle;X.beginPath();X.ellipse(0,1,6,3,0,0,7);X.fill();X.beginPath();X.moveTo(3,1);X.lineTo(13,9);X.lineTo(8,1);X.fill()}X.restore()}}
/* B12: a tear spots the letter's box and the ink spreads a little */
let tearT=0;
function demoBox(i){clearTimeout(tearT);for(const e of words.querySelectorAll('.drop,.stain'))e.remove();if(!(D.b12&&p===16&&i===1))return;
 const B=D.b12===2;tearT=setTimeout(()=>{for(const [x,y,size,wait] of B?[[58,38,4.6,0],[73,66,3,.9]]:[[60,38,2,0],[72,66,1.5,.8]]){
  const d=document.createElement('i');d.className='drop';d.style.cssText=`left:${x}%;top:${y}%;animation-delay:${wait}s`+(B?'':';width:.58em;height:.8em;margin:-.4em -.29em');
  const s=document.createElement('i');s.className='stain';s.style.cssText=`left:${x}%;top:${y}%;width:${size}em;height:${size*.82}em;animation-delay:${wait+.55}s;--blur:${B?2.2:1.1}px`;words.append(s,d)}},B?1500:2000)}
/* the opening: the envelope faces you, the title is brushed on it, then it turns over */
let introAt=0,front=null;
const introOn=()=>D.intro&&(performance.now()-introAt)/1000<(D.intro===2?5.6:4.4);
function introPage(){const B=D.intro===2,t=(performance.now()-introAt)/1000,img=I['env-shut'];
 const g=X.createRadialGradient(700,270,40,700,300,900);g.addColorStop(0,'#6a4a52');g.addColorStop(.55,'#2c2030');g.addColorStop(1,'#120d1a');X.fillStyle=g;X.fillRect(0,0,W,H);if(!img)return;
 const EW=480,eh=img.height*EW/img.width,turnAt=B?4.3:3.2,f=span(t,turnAt,turnAt+1.1),size=lerp(B?1.42:1.3,1,f);
 if(!front){front=make(img.width,img.height,c=>{c.drawImage(img,0,0);c.globalCompositeOperation='source-atop';const q=c.createLinearGradient(0,0,img.width,img.height);q.addColorStop(0,'rgba(243,232,204,.93)');q.addColorStop(1,'rgba(226,209,172,.93)');c.fillStyle=q;c.fillRect(0,0,img.width,img.height);const r=rnd(23);for(let i=0;i<900;i++){c.fillStyle=`rgba(120,90,50,${r()*.12})`;c.fillRect(r()*img.width,r()*img.height,2+r()*4,1.5)}})}
 const sx=Math.max(.02,Math.abs(Math.cos(f*Math.PI))),mid=500-eh/2;
 X.save();X.translate(700,mid-Math.sin(f*Math.PI)*50);X.scale(size*sx,size*(1+Math.sin(f*Math.PI)*.06));X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;X.shadowOffsetY=16;X.drawImage(f<.5?front:img,-EW/2,-eh/2,EW,eh);X.shadowColor='transparent';
 if(f<.5){X.textAlign='left';X.textBaseline='middle';const F=B?62:52;X.font=`700 ${F}px Charm,Mali,serif`;
  [['Love letters',-F*.55],['on the ferry',F*.75]].forEach(([line,y],n)=>{const a=.5+n*(B?1.6:1.1),q=cl((t-a)/(B?1.5:1.05));if(!q)return;const w=X.measureText(line).width,x=-w/2,edge=x+w*q;
   X.save();X.beginPath();X.moveTo(x-20,y-F);for(let dy=-F;dy<=F;dy+=8)X.lineTo(edge+(q<1?Math.sin(dy*.4+n)*5:24),y+dy);X.lineTo(x-20,y+F);X.clip();X.fillStyle='#2b2038';X.fillText(line,x,y);if(B){X.globalAlpha=.35;X.fillText(line,x+2,y+1.5)}X.restore();
   if(q<1){const by=y+Math.sin(q*w*.07)*F*.22;X.fillStyle='rgba(43,32,56,.75)';X.beginPath();X.arc(edge,by,B?9:5,0,7);X.fill();if(B){const r=rnd(7+n);for(let i=0;i<14;i++){const u=r();if(u<q){X.beginPath();X.arc(x+w*u,y+(r()-.5)*F*1.5,1+r()*3.5,0,7);X.fill()}else r()}}}})}
 X.restore()}
function demoFx(key,T){if(p===6&&D.w8)lanterns(T);if(p===15&&D.w13)doorLight(T);if(p===16&&D.w14)swallows(T)}
function demoEnd(){play(tab)}
async function play(n){tab=n;const [,page]=TABS[n];window.still=undefined;sunk=0;demoBox(-1);paintBar();
 if(page<0){opening=0;await toCover();introAt=performance.now();$('b-warm').hidden=true}else{await go(page);$('b-warm').hidden=true}}
function paintBar(){const el=$('demo');el.innerHTML='';const row=c=>{const d=document.createElement('div');d.className=c;el.append(d);return d},
  btn=(d,text,on,fn)=>{const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',on);b.onclick=fn;d.append(b)};
 const t=row('tabs');TABS.forEach(([name],i)=>btn(t,name,i===tab,()=>play(i)));
 const c=row('opts');for(const [k,label] of TABS[tab][2]){const g=document.createElement('span');g.className='seg';const s=document.createElement('b');s.textContent=label;g.append(s);['Off','Subtle','Bold'].forEach((v,i)=>btn(g,v,D[k]===i,()=>{D[k]=i;play(tab)}));c.append(g)}
 btn(c,'Replay',false,()=>play(tab));const h=document.createElement('i');h.textContent=HOW[tab];c.append(h);fit()}
window.demo={D,play};
