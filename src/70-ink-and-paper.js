// Three effects on the big pictures: ink that spreads from your tap when you go somewhere, one sheet of paper over the whole painting, and a small animal that visits when nobody is tapping.
// The first and the last are movement, so “Keep the pictures still” (or a device that asks for less movement) turns them off. The paper doesn't move, so it stays.
const {bloom,bloomTo,bloomEnd,FXBOX,fxGround,fxCat,fxGuests}=(()=>{
const rnd=(a,b)=>a+Math.random()*(b-a),make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),box=()=>$(place==='home'?'#home .hero':'.stage');

/* ---------- ink bloom ---------- */
const here=()=>place==='home'?'home/'+area:place;
// Where a button leads, if it's to another picture. The pages without one (Learn, Explore, My Thai) change at once.
const bloomTo=(act,id)=>/^(go|place-go|decor-see)$/.test(act)?id:act==='area'?'home/'+id:act==='home'||act==='tab'&&id==='today'?'home/':'';
// The blot starts where you tapped. With the keyboard, it starts in the middle of the button.
let tap=[innerWidth/2,innerHeight/3];
addEventListener('pointerdown',e=>{tap=[e.clientX,e.clientY];bloomEnd()},{capture:true,passive:true});
addEventListener('keydown',e=>{bloomEnd();if(e.key==='Enter'||e.key===' '){const r=document.activeElement?.getBoundingClientRect();if(r?.width)tap=[r.left+r.width/2,r.top+r.height/2]}},{capture:true,passive:true});
let blotPic;const blot=()=>{if(blotPic)return blotPic;const n=512,c=make(n,n),x=c.getContext('2d'),dot=(a,r)=>[n/2+Math.cos(a)*r,n/2+Math.sin(a)*r];
 for(const [r,o,j] of [[.43,.25,.04],[.405,.4,.03],[.385,1,.012]]){x.globalAlpha=o;x.beginPath();const p=rnd(0,7);for(let i=0;i<=90;i++){const a=i/45*Math.PI;x.lineTo(...dot(a,n*r*(1+.07*Math.sin(a*5+p)+.05*Math.sin(a*11+p*2)+rnd(-j,j))))}x.fill()}
 for(let i=0;i<34;i++){x.globalAlpha=rnd(.3,.8);x.beginPath();x.arc(...dot(rnd(0,7),n*rnd(.41,.48)),rnd(2,9),0,7);x.fill()}
 return blotPic=c.toDataURL()};
let now1=null; // the change under way: {vt, go}. go draws the new screen, once
const bloomEnd=()=>{if(!now1)return;const b=now1;now1=null;b.go();b.tidy();b.vt.skipTransition()};
// change() draws the new screen. It runs a moment later, once the browser has a copy of the old picture, or at once if there is nothing to animate.
function bloom(to,change){bloomEnd();if(!to||to===here()||still()||document.hidden||!document.startViewTransition)return change();
 const root=document.documentElement;let done=false,rect,el=null;const name=x=>{if(el)el.style.viewTransitionName='';el=x;if(el)el.style.viewTransitionName='fxpic'};
 const b={go(){if(!done){done=true;change()}},tidy(){name(null);for(const a of b.moves||[])a.cancel();root.classList.remove('blooming')}};now1=b;blot();root.classList.add('blooming');name(box());
 b.vt=document.startViewTransition(async()=>{b.go();if(now1!==b)return;name(box());
  await pause(0); // a sheet that has just closed draws the page once more
  for(let i=0;i<24&&now1===b&&$('#home .hero:not([hidden]) .live.wait')&&place==='home';i++)await pause(50);if(now1===b)rect=el.getBoundingClientRect()});
 b.vt.ready.then(()=>{if(now1!==b||!rect?.width||$('#sheet').open)return b.vt.skipTransition();
  const w=rect.width,h=rect.height,x=Math.max(0,Math.min(w,tap[0]-rect.left)),y=Math.max(0,Math.min(h,tap[1]-rect.top)),end=2.8*Math.hypot(Math.max(x,w-x),Math.max(y,h-y)),opt=p=>({duration:1500,easing:'cubic-bezier(.45,.05,.35,1)',fill:'both',pseudoElement:`::view-transition-${p}(fxpic)`}),k=s=>({maskImage:`url(${blot()})`,maskRepeat:'no-repeat',maskSize:`${s}px ${s}px`,maskPosition:`${x-s/2}px ${y-s/2}px`});
  b.moves=[root.animate([{opacity:1},{opacity:1}],opt('old')),root.animate([k(10),{...k(end*.35),offset:.4},k(end)],opt('new'))]}).catch(()=>{});
 b.vt.updateCallbackDone.catch(e=>setTimeout(()=>{throw e}));
 b.vt.finished.catch(()=>{}).finally(()=>{if(now1===b){now1=null;b.tidy()}})}

/* ---------- one sheet of paper ---------- */
const FXBOX=['#home .hero','.stage'].map(q=>{const d=document.createElement('div');d.className='fxlayer';d.ariaHidden='true';d.innerHTML='<div class="fxpaper"></div>';$(q).append(d);return d});
// Drawn at twice the size it is shown (css/70-ink-and-paper.css), so the grain stays fine on a sharp screen
{const n=512,c=make(n,n),x=c.getContext('2d'),im=x.createImageData(n,n),d=im.data;for(let i=0;i<d.length;i+=4){const v=255-Math.random()**2*52;d[i]=v;d[i+1]=v-2;d[i+2]=v-7;d[i+3]=255}x.putImageData(im,0,0);
 // whatever crosses an edge is drawn again on the other side, so the tile has no seams
 const wrap=(p,r)=>[-n,0,n].filter(o=>p+o+r>0&&p+o-r<n).map(o=>p+o),dab=(r,a,col)=>{const px=rnd(0,n),py=rnd(0,n);for(const X of wrap(px,r))for(const Y of wrap(py,r)){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}};
 for(let i=0;i<40;i++)dab(rnd(30,90),rnd(.03,.08),'140,118,90');for(let i=0;i<500;i++)dab(rnd(.8,2),rnd(.1,.28),'90,66,50');
 x.lineWidth=.8;for(let i=0;i<300;i++){x.strokeStyle=`rgba(120,100,70,${rnd(.1,.3)})`;const a=rnd(0,n),b=rnd(0,n);x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+rnd(-8,8),b+rnd(-8,8),a+rnd(-14,14),b+rnd(-14,14));x.stroke()}
 const u=`url(${c.toDataURL()})`;for(const l of FXBOX)l.firstChild.style.backgroundImage=u}

/* ---------- quiet moments ---------- */
const INK='#4a2a14',LASTS={cat:13,gecko:8,dragonfly:7};let idle=0,turn=0,visit=null;
for(const k of ['pointerdown','keydown','wheel'])addEventListener(k,()=>idle=0,{passive:true});
function shape(x,path,fill,line=INK){x.beginPath();path();x.fillStyle=fill;x.fill();x.strokeStyle=line;x.lineWidth=1;x.stroke()}
// a limb or a tail: an outline, then the colour inside it
const limb=(x,w,col,path)=>{for(const [c,l] of [[INK,w+2.5],[col,w]]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();path();x.stroke()}};
// The cat walks near the bottom of the picture. Where that is water, it keeps to the bank: how far down the painting (0 to 1120) its feet go
const CAT=.95,BANK={home:882,village:896,house:944};
const down=(y,H)=>{const l=$('#home .live');if(l.matches('.drawn')&&areaKit){const r=areaKit.cv.getBoundingClientRect();return areaKit.toScreen(0,y,0)[1]*H/(r.height||H)}const a=l.getBoundingClientRect(),b=l.parentNode.getBoundingClientRect();return a.top-b.top+y/1120*a.height};
const ground=H=>{const y=place==='home'&&BANK[area||'home'];return y?down(y,H):H*.91};
// Its size goes by the painting, not the window: beside the tuk-tuk it is a cat. Rooms are drawn closer, so it is a little bigger there
const catSize=(W,H)=>place==='home'?Math.max(.26,(down(1000,H)-down(0,H))/1000*CAT):Math.max(.4,Math.min(.7,W/1700));
const DRAW={
 cat(x,t,len,W,H,at){const s=catSize(W,H),walk=t<4,leave=t>len-4,stretch=t>4.8&&t<7.4,sit=!walk&&!leave,fur='#e8a04a',X=walk?-60+(at*W+60)*(t/4):leave?at*W+(W*(1-at)+80)*((t-len+4)/4):at*W,k=stretch?Math.sin((t-4.8)/2.6*Math.PI):0,step=sit?0:Math.sin(t*13)*5;
  x.translate(X,ground(H));x.scale(s,s);limb(x,6.5,fur,()=>{x.moveTo(-22,-20-k*14);x.quadraticCurveTo(-42,-28-k*20,-36+Math.sin(t*3)*5,-48-k*20)});
  for(const [l,f] of [[-16,1],[-8,-1],[14,-1],[22,1]])limb(x,4.5,fur,()=>{x.moveTo(l,-16+(l>0?k*10:-k*10));x.lineTo(l+step*f+(l>0?k*20:0),0)});
  x.save();x.translate(0,-20);x.rotate(k*.38);shape(x,()=>x.ellipse(0,0,27,13,0,0,7),fur);x.strokeStyle='#b8661f';x.lineWidth=3;for(const i of [-10,0,10]){x.beginPath();x.moveTo(i,-12);x.quadraticCurveTo(i+4,-5,i,0);x.stroke()}x.restore();
  x.translate(28+k*4,-32+k*22);shape(x,()=>x.arc(0,0,12,0,7),fur);shape(x,()=>{x.moveTo(-10,-6);x.lineTo(-8,-20);x.lineTo(-1,-11)},fur);shape(x,()=>{x.moveTo(2,-11);x.lineTo(10,-19);x.lineTo(11,-5)},fur);
  x.strokeStyle=INK;x.lineWidth=1.6;for(const e of [-3,6]){x.beginPath();if(k>.5||sit&&Math.sin(t*2)>.96)x.arc(e,-2,2.5,0,Math.PI);else x.ellipse(e,-2,1.3,2.2,0,0,7);x.stroke()}shape(x,()=>x.arc(2,3,1.5,0,7),'#a8281d')},
 gecko(x,t,len,W,H){const s=Math.max(.8,Math.min(1.4,W/900)),p=Math.min(1,t/2)*.6+(t>len-2?(t-len+2)/2*.7:0),w=t<2||t>len-2?Math.sin(t*18)*4:0,c='#d8b77e';
  x.translate(W*1.04-p*W*.72,H*.2+Math.sin(p*9)*7);x.scale(-s,s);limb(x,4,c,()=>{x.moveTo(-18,0);x.quadraticCurveTo(-36,4+Math.sin(t*4)*6,-46,-6+Math.sin(t*3)*5)});
  for(const [l,d] of [[-10,1],[10,-1]])for(const v of [-1,1]){limb(x,2.4,c,()=>{x.moveTo(l,v*4);x.lineTo(l+6*d+w*v,v*13)});shape(x,()=>x.arc(l+6*d+w*v,v*14,2.6,0,7),c)}
  shape(x,()=>x.ellipse(0,0,21,8,0,0,7),c);shape(x,()=>x.ellipse(24,0,10,7.5,0,0,7),c);const dot=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};for(const e of [-4,4])dot(28,e,1.8,INK);for(const [a,b] of [[-9,-2],[-1,3],[7,-3]])dot(a,b,2,'#a9773f');
  if(t>3&&t<3.5){x.strokeStyle='#e27890';x.lineWidth=2;x.beginPath();x.moveTo(34,0);x.lineTo(44,-2);x.stroke()}},
 dragonfly(x,t,len,W,H,at){const s=Math.max(.9,Math.min(1.6,W/800)),stops=[[-.05,.5],[.3,.62],[at,.74],[.85,.55],[1.1,.4]],g=Math.min(3.999,t/len*4),i=Math.floor(g),f=Math.min(1,(g-i)*2.2),e=f*f*(3-2*f),mid=n=>stops[i][n]+(stops[i+1][n]-stops[i][n])*e,flap=.6+.4*Math.abs(Math.sin(t*40));
  x.translate(mid(0)*W,mid(1)*H+Math.sin(t*7)*3);x.scale(s,s);x.globalAlpha=.75;for(const d of [-1,1]){shape(x,()=>x.ellipse(-2,d*9*flap,4,11*flap,d*.35,0,7),'#dff4f7','#2d6a75');shape(x,()=>x.ellipse(5,d*9*flap,3.5,10*flap,-d*.3,0,7),'#dff4f7','#2d6a75')}
  x.globalAlpha=1;shape(x,()=>x.ellipse(-12,0,14,2.4,0,0,7),'#c5382c');shape(x,()=>x.ellipse(3,0,7,4,0,0,7),'#c5382c');shape(x,()=>x.arc(12,0,4,0,7),'#7a1f1a')}};
// Not while a sheet is open, while you're looking for something, or while the picture is out of sight
const quiet=()=>{if(still()||document.hidden||hunt||$('#sheet').open)return false;const b=box(),r=b.getBoundingClientRect();return r.width>0&&r.bottom>80&&r.top<innerHeight-80};
// A gecko needs a wall to run along, so it only comes indoors
const guests=()=>place==='home'||LITOUT[place]?['cat','dragonfly']:['gecko','cat','dragonfly'];
function call(){const l=guests(),kind=l[turn++%l.length],cv=make(1,1);cv.className='fxvisit';FXBOX[place==='home'?0:1].prepend(cv);
 const v=visit={kind,cv,t:0,len:LASTS[kind],at:rnd(.2,.75),in:here()};let last=0;
 const step=n=>{if(visit!==v)return;if(v.t>v.len||still()||here()!==v.in||!cv.clientWidth){cv.remove();visit=null;return}requestAnimationFrame(step);const dt=last?Math.min(.05,(n-last)/1000):0;last=n;if($('#sheet').open)return;v.t+=dt;
  const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,1.5),w=Math.round(W*d),h=Math.round(H*d),x=cv.getContext('2d');if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);x.save();x.lineCap='round';DRAW[kind](x,v.t,v.len,W,H,v.at);x.restore()};requestAnimationFrame(step)}
setInterval(()=>{if(!quiet())return;idle+=.5;if(!visit&&idle>=5){call();idle=-6}},500);
return {bloom,bloomTo,bloomEnd,FXBOX,fxGround:ground,fxCat:catSize,fxGuests:guests}})();
