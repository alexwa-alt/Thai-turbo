/* Page 1, moving. Positions are in the background picture's own pixels (2200 × 1228). */
const W=2200,H=1228,c=document.getElementById('c'),x=c.getContext('2d'),btn=document.getElementById('paint');
const scene=document.createElement('canvas'),mask=document.createElement('canvas');scene.width=mask.width=W;scene.height=mask.height=H;
const s=scene.getContext('2d'),m=mask.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAMES=['plate-morning','calf','calf-blink','mother-in-mud','mud-pool','palm','grass1','grass2','grass3','grass4'],A={};
/* a picture standing on (cx, base), h tall; lean bends the top and leaves the foot where it is */
function put(n,cx,base,h,{lean=0,sy=1,flip=false}={}){const i=A[n],w=h*i.width/i.height;s.save();s.translate(cx,base);s.transform(flip?-1:1,0,lean,sy,0,0);s.drawImage(i,-w/2,-h,w,h);s.restore()}
/* a clump is three tufts overlapped, so it reads as growing there */
const grass=(k,cx,base,h,t,flip)=>{for(const [dk,dx,dh,dy] of [[1,-.28,.72,-.05],[2,.3,.8,-.03],[0,0,1,0]]){const px=cx+dx*h;put('grass'+((k-1+dk)%4+1),px,base+dy*h,h*dh,{lean:(Math.sin(t*1.5+px*.011)*.05+Math.sin(t*.55+px*.004)*.035),flip:dk===1?!flip:flip})}};
let nextBlink=2,blinkUntil=0,hop=-9;
function draw(t){
 s.clearRect(0,0,W,H);s.drawImage(A['plate-morning'],0,0,W,H);
 /* sun: drawn here so its glow can breathe */
 const p=1+Math.sin(t*.9)*.07,g=s.createRadialGradient(1580,300,30,1580,300,190*p);g.addColorStop(0,'rgba(255,214,140,.65)');g.addColorStop(1,'rgba(255,224,160,0)');s.fillStyle=g;s.fillRect(1340,60,480,480);
 s.fillStyle='rgba(244,170,100,.82)';s.beginPath();s.arc(1580,300,44,0,7);s.fill();
 for(const [cx,b,h,k] of [[255,665,290,0],[1885,685,370,2],[2000,690,400,4]])put('palm',cx,b,h,{lean:Math.sin(t*.7+k)*.018});
 /* mud, then Mum low in it */
 s.globalAlpha=.85;s.drawImage(A['mud-pool'],240,715,600,600*A['mud-pool'].height/A['mud-pool'].width);s.globalAlpha=1;
 const mum=A['mother-in-mud'],mw=290,mh=mw*mum.height/mum.width,rise=Math.sin(t*1.1)*3;
 s.save();s.beginPath();s.rect(0,0,W,822);s.clip();s.drawImage(mum,420,822-mh*.93+rise,mw,mh);s.restore();
 s.strokeStyle='rgba(255,246,228,.6)';s.lineWidth=3;s.lineCap='round';
 for(let i=0;i<3;i++){const q=(t*.22+i/3)%1;s.globalAlpha=1-q;s.beginPath();s.ellipse(565,824,120+q*130,9+q*24,0,.1,3.04);s.stroke()}s.globalAlpha=1;
 grass(2,430,852,135,t);grass(4,500,872,85,t,true);grass(1,745,866,100,t);grass(4,340,848,100,t);
 /* calf */
 const k=t-hop,jump=k<.6?Math.sin(k/.6*Math.PI)*45:0;
 s.fillStyle='rgba(90,100,50,.18)';s.beginPath();s.ellipse(1500,1085,250-jump,22,0,0,7);s.fill();
 if(t>nextBlink){blinkUntil=t+.16;nextBlink=t+2.4+Math.random()*3}
 put(t<blinkUntil?'calf-blink':'calf',1485,1100-jump,560,{sy:1+(still?0:Math.sin(t*1.9)*.007)});
 for(const [k2,cx,b,h,f] of [[2,1290,1125,120],[4,1420,1135,85,true],[1,1590,1128,110],[4,1700,1110,95],[3,170,1190,270],[2,330,1200,200,true],[4,2040,1185,260],[3,1900,1200,180,true],[1,820,1195,110],[2,1060,1205,90]])grass(k2,cx,b,h,t,f);
 s.font='500 62px Mali, cursive';s.fillStyle='#33251c';s.textBaseline='top';s.fillText('Dtùen láew',190,150);s.fillText('Mâe yùu nǎi',190,245)}
/* "Paint it in": wide wet brush strokes uncover the page, sky first */
let strokes=[],paintFrom=null;
function plan(){strokes=[];for(let row=0;row<8;row++){const y=80+row*155,back=row%2;for(let i=0;i<3;i++){const x0=back?W-i*760:i*760;strokes.push({x0,x1:x0+(back?-840:840),y:y+(Math.random()-.5)*40,at:row*.6+i*.19,w:190+Math.random()*60})}}}
function brush(t){m.clearRect(0,0,W,H);for(const k of strokes){const q=Math.min(1,(t-k.at)/.55);if(q<=0)continue;
  for(let b=0;b<14;b++){const off=(b/13-.5)*k.w,wob=Math.sin(b*7.3+k.y)*40;m.strokeStyle=`rgba(0,0,0,${.5+.4*Math.abs(Math.sin(b*3.1))})`;m.lineWidth=k.w/8;m.lineCap='round';
   m.beginPath();m.moveTo(k.x0+wob,k.y+off);m.quadraticCurveTo((k.x0+k.x1)/2,k.y+off-35,k.x0+(k.x1-k.x0)*q+wob*q,k.y+off+Math.sin(b)*14);m.stroke()}}}
function frame(ms){const t=ms/1000,dpr=Math.min(2,devicePixelRatio||1),vw=c.clientWidth,vh=c.clientHeight;
 if(c.width!==Math.round(vw*dpr)||c.height!==Math.round(vh*dpr)){c.width=Math.round(vw*dpr);c.height=Math.round(vh*dpr)}
 draw(t);
 if(paintFrom!==null){const p=t-paintFrom;if(p>6){paintFrom=null}else{brush(p);s.globalCompositeOperation='destination-in';s.drawImage(mask,0,0);s.globalCompositeOperation='source-over'}}
 const k=Math.min(c.width/W,c.height/H);x.setTransform(1,0,0,1,0,0);x.fillStyle='#faf1e8';x.fillRect(0,0,c.width,c.height);x.drawImage(scene,(c.width-W*k)/2,(c.height-H*k)/2,W*k,H*k);
 requestAnimationFrame(frame)}
let hide;const wake=()=>{btn.classList.remove('away');clearTimeout(hide);hide=setTimeout(()=>{btn.classList.add('away');btn.blur()},2500)};
btn.onclick=()=>{plan();paintFrom=performance.now()/1000};
c.addEventListener('pointerdown',()=>{wake();const t=performance.now()/1000;hop=t;blinkUntil=t+.3});
Promise.all(NAMES.map(n=>new Promise((ok,no)=>{const i=new Image;i.onload=ok;i.onerror=()=>no(n);i.src=`art/${n}.webp`;A[n]=i}))).then(()=>document.fonts.load('500 62px Mali').catch(()=>{})).then(()=>{wake();document.body.dataset.ready=1;requestAnimationFrame(frame)});
