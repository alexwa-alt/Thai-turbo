// Mekhala and Ramasun (2B2). MADE BY build.sh from src/tales/2b2/: change it there.
/* ---------- 2B2, Mekhala and Ramasun: the paper theatre, as a player of its own ---------- */
/* Made from the trial in trials/storybook/2B2 (see docs/stories/paper-theatre-guide.md). build.sh joins head.js, boxes.js, extras.js, stage.js,
   popup.js and book.js, in that order, inside this one function, into game/art/books/2b2/player.js, which is fetched with art.js when the book is opened.
   o: {root: the dialog, shell: its .tale-view, book, at: page to go on from, still, solo, above(), english(), onPage(i,info), onEnd(on), onTap(), and from the app: parts(line), inThai(word), thaiPic(word), esc(text)} */
/* The app's own functions can't be seen from a file loaded later, so the ones needed come in through o. */
self.TalePaper=function(o){
const {root,shell,parts,inThai,thaiPic,esc}=o,still=o.still,{ART,PIECES,SHEET_W}=self.ART_2B2,quit=new AbortController,signal=quit.signal;
const host=document.createElement('div');host.className='pt';
host.innerHTML='<canvas id="pt-c" role="img" aria-label="Paper theatre pictures"></canvas><div class="tale-words"><div class="taps" id="pt-taps"><div id="pt-words" hidden aria-live="polite"><canvas id="pt-face" width="128" height="128" role="img" hidden></canvas><div id="pt-rom"></div><div id="pt-en" hidden></div></div><div class="tale-gl"><p class="gl" role="status" hidden></p></div></div></div><button class="go" id="pt-start">Tap to begin</button>';
shell.prepend(host);
const $=id=>host.querySelector('#pt-'+id);
/* An upright phone gets the tale drawn sideways, as the buffalo story does: with rotation locked, the reader
   just turns the phone. Everything inside works in the sideways page's own measurements, from these. */
const upright=matchMedia('(orientation:portrait) and (max-width:700px)');
let side=false,VW=1,VH=1;
/* the book is turned by CSS (css/76). A browser that puts it in full screen takes the turn away, so ask what it did */
function measure(){side=upright.matches&&getComputedStyle(shell).transform!=='none';VW=shell.clientWidth;VH=shell.clientHeight;
 shell.classList.toggle('side',side);host.style.setProperty('--w',VW+'px');host.style.setProperty('--h',VH+'px')}
/* where an element or a tap is, on the (possibly turned) page */
function rect(e){const r=e.getBoundingClientRect();if(!side)return r;const top=innerWidth-r.right;
 return {left:r.top,right:r.bottom,top,bottom:top+r.width,width:r.height,height:r.width}}
const local=e=>side?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
measure();addEventListener('resize',measure,{signal});
/* The words arrive as things in the theatre: a folding manuscript (narrator), a paper aeroplane (child),
   a fan (Grandma), a cloud scroll (Mekhala) and a slab the axe chops out (Ramasun). The text stays real text. */
const Boxes=(()=>{
 const el=()=>$('words'),calm=still;
 const style=document.createElement('style');
 style.textContent=['ms','paper','fan','scroll','slab'].map(k=>`#pt-words[data-k=${k}]{background-image:url(${ART['bx_'+k].src})}`).join('');
 host.append(style);
 let key='',running=[];
 const cl=t=>Math.max(0,Math.min(1,t)),out=t=>1-(1-t)**3,back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;
 function run(dur,step,done){const a={t:0,dur,step,done};step(0);running.push(a);return a}
 function end(a){a.step(1);a.done&&a.done();running.splice(running.indexOf(a),1)}
 /* a copy of the box as it looks now, for pieces of it to move on their own */
 function copy(){const w=el(),c=w.cloneNode(true);c.removeAttribute('aria-live');c.setAttribute('aria-hidden','true');c.classList.add('ghost');
  c.querySelector('canvas').getContext('2d').drawImage(w.querySelector('canvas'),0,0);c.style.cssText=w.dataset.fit||'';host.append(c);return c}
 function prop(name,w){const i=new Image();i.src=ART[name].src;i.alt='';i.className='ghost';i.style.cssText=`position:absolute;left:0;top:0;width:${w}px;filter:drop-shadow(3px 5px 5px #0008)`;host.append(i);return i}
 const place=(i,x,y,turn=0,s=1)=>{i.style.translate=`${x-i.offsetWidth/2}px ${y-i.offsetHeight/2}px`;i.style.rotate=turn+'deg';i.style.scale=s};
 
 /* The folding cards are painted once, words and all, into a bitmap, and the bitmap is bent. Browsers can
    be late painting text inside moving copies of an element, which left the panels blank until they stopped. */
 const seg=new Intl.Segmenter('th'),paint={};
 for(const k of ['ms','scroll','fan']){paint[k]=new Image();paint[k].src=ART['bx_'+k].src}
 function picture(w){const r=rect(w),d=Math.min(3,devicePixelRatio||1),c=document.createElement('canvas');c.width=Math.ceil(r.width*d);c.height=Math.ceil(r.height*d);
  const g=c.getContext('2d');g.scale(d,d);g.drawImage(paint[w.dataset.k],0,0,r.width,r.height);
  const f=w.querySelector('canvas'),fr=rect(f);if(fr.width&&!f.hidden)g.drawImage(f,fr.left-r.left,fr.top-r.top,fr.width,fr.height);
  for(const id of ['rom','en']){const e=w.querySelector('#pt-'+id);if(e.hidden)continue;
   for(const i of e.querySelectorAll('img')){const b=rect(i);g.drawImage(i,b.left-r.left,b.top-r.top,b.width,b.height)}
   if(w.dataset.k==='fan'){g.shadowColor='#f6ecd0';g.shadowBlur=7*d}
   const walk=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);
   for(let node;node=walk.nextNode();){const cs=getComputedStyle(node.parentElement);
    g.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;g.fillStyle=cs.color;g.textBaseline='alphabetic';
    const up=g.measureText('ก').fontBoundingBoxAscent,range=document.createRange(),lines=[];
    for(const {segment,index} of seg.segment(node.data)){ /* find where the browser broke the lines */
     range.setStart(node,index);range.setEnd(node,index+segment.length);const b=rect(range);if(!b.width)continue;
     const l=lines[lines.length-1];if(l&&Math.abs(l.top-b.top)<b.height/2){l.text+=segment;l.left=Math.min(l.left,b.left)}else lines.push({text:segment,left:b.left,top:b.top})}
    for(const l of lines)g.fillText(l.text,l.left-r.left,l.top-r.top+up)}
   g.shadowBlur=0}
  return {c,r,face:fr.width&&!f.hidden?fr:null}}
 /* a canvas over the box, with room round it for panels that tilt or fly */
 function sheet(){const c=document.createElement('canvas'),d=Math.min(3,devicePixelRatio||1);c.className='ghost';c.width=VW*d;c.height=VH*d;
  c.style.cssText='position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(3px 5px 5px #0008)';host.append(c);
  const g=c.getContext('2d');return {c,g,clear(){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(d,0,0,d,0,0)}}}
 /* one upright slice of the picture, from share a to share b, drawn dw wide at x,y */
 const slice=(g,P,a,b,x,y,dw)=>{const sw=(b-a)*P.c.width;if(sw>0&&dw>0)g.drawImage(P.c,a*P.c.width,0,sw,P.c.height,x,y,dw,P.r.height)};
 /* the fan, open from its left rib round to `a` degrees, turned about its rivet */
 function spread(S,P,r,a,turn){S.clear();const g=S.g;g.save();g.translate(r.left+r.width/2,r.top+r.height*.88);g.rotate(turn*Math.PI/180);g.beginPath();g.moveTo(0,0);
  for(let i=0;i<=24;i++){const t=(200-(200-a)*i/24)*Math.PI/180;g.lineTo(1.1*r.width*Math.cos(t),-1.7*r.height*Math.sin(t))}
  const f=P.face;if(f){const x=f.left-r.left+f.width/2-r.width/2,y=f.top-r.top+f.height/2-r.height*.88;g.moveTo(x+f.width/2,y);g.arc(x,y,f.width/2,0,7)}   // the portrait stays whole
  g.clip();g.drawImage(P.c,-r.width/2,-r.height*.88,r.width,r.height);g.restore()}
 const IN={
  /* the manuscript opens panel by panel, like a concertina, with its words already written on it */
  ms(w,r,done){const P=picture(w),S=sheet(),E=[0,.26,.5,.74,1],wide=E.slice(1).map((b,i)=>(b-E[i])*r.width);w.style.visibility='hidden';
   run(.75,p=>{const s=wide.map((v,i)=>Math.max(.04,out(cl(p*1.9-i*.3))));let x=r.left+(r.width-wide.reduce((n,v,i)=>n+v*s[i],0))/2;
    S.clear();const g=S.g;wide.forEach((v,i)=>{const dw=v*s[i],dark=.45*(1-s[i]);g.save();g.translate(x,r.top+r.height/2);g.transform(1,Math.tan((1-s[i])*(i%2?-14:14)*Math.PI/180),0,1,0,0);
     slice(g,P,E[i],E[i+1],0,-r.height/2,dw+.6);
     if(dark>.01){g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(0,0,0,${dark})`;g.fillRect(0,-r.height/2,dw+.6,r.height)}g.restore();x+=dw})},()=>{S.c.remove();done()})},
  /* a paper aeroplane loops in, and opens flat */
  paper(w,r,done){const plane=prop('bx_plane',110),cx=r.left+r.width/2,cy=r.top+r.height/2,from=cx<VW/2?-90:VW+90,dir=from<cx?1:-1;w.style.opacity=0;
   run(1,p=>{const f=cl(p/.6),q=out(cl((p-.55)/.45));
    const x=from+(cx-from)*out(f),y=cy+170*(1-f)-110*Math.sin(Math.PI*f);
    place(plane,x,y,dir*(-22+44*f),1-q*.4);plane.style.transform=dir<0?'':'scaleX(-1)';plane.style.opacity=p<.55?1:1-cl((p-.55)/.15);
    w.style.opacity=p<.55?0:1;const k=p<.55?0:back(q);w.style.scale=`${.25+.75*k} ${.06+.94*k}`},()=>{plane.remove();done()})},
  /* the fan spreads from one side. It is drawn as a picture: iPhones left the last quarter of a clipped
     element unpainted until the movement had stopped. */
  fan(w,r,done){const P=picture(w),S=sheet();w.style.visibility='hidden';
   run(.7,p=>spread(S,P,r,200-232*out(p),-9*(1-out(p))),()=>{S.c.remove();done()})},
  /* the scroll flies out of the crystal and unrolls */
  scroll(w,r,done){const P=picture(w),S=sheet();w.style.visibility='hidden';const from=crystal()||[r.left+r.width/2,r.top+r.height];
   run(.95,p=>{const f=out(cl(p/.4)),u=out(cl((p-.35)/.65)),dx=(from[0]-(r.left+r.width/2))*(1-f),dy=(from[1]-(r.top+r.height/2))*(1-f),shut=(1-u)*.36*r.width,s=.15+.85*f,half=r.width/2,lo=.14+.36*(1-u);
    S.clear();const g=S.g;g.save();g.translate(r.left+half+dx,r.top+r.height/2+dy);g.scale(s,s);g.translate(-half,-r.height/2);
    slice(g,P,lo,1-lo,lo*r.width,0,(1-2*lo)*r.width);slice(g,P,0,.14,shut,0,.14*r.width+.6);slice(g,P,.86,1,.86*r.width-shut,0,.14*r.width);g.restore()},()=>{S.c.remove();done()})},
  /* the axe spins in and chops the slab out of the sky */
  slab(w,r,done){const axe=prop('r_axe',44),cx=r.left+r.width/2,cy=r.top+r.height/2,from=cx<VW/2?VW+60:-60;w.style.opacity=0;
   run(.95,p=>{const f=cl(p/.38),q=cl((p-.38)/.62);
    place(axe,from+(cx-from)*f+(q?(from-cx)*q*.9:0),cy+60-90*Math.sin(Math.PI*f*.6)-(q?160*q:0),(from<cx?1:-1)*720*p);axe.style.opacity=p<.75?1:1-cl((p-.75)/.2);
    w.style.opacity=p<.38?0:1;w.style.scale=1+.22*(1-back(cl(q*2.2)));const shake=q>0?Math.sin(q*38)*7*(1-q)**2:0;w.style.translate=`${shake}px ${Math.abs(shake)*.6}px`;w.style.rotate=shake*.4+'deg'},()=>{axe.remove();done()})},
 };
 const OUT={
  ms(g,r){const P=picture(g),S=sheet();g.remove();
   run(.4,p=>{S.clear();const x=S.g,dw=r.width*(1-p*.9);x.globalAlpha=1-cl(p*3-2);slice(x,P,0,1,r.left+(r.width-dw)/2,r.top,dw)},()=>S.c.remove())},
  paper(g,r){const plane=prop('bx_plane',100),cx=r.left+r.width/2,cy=r.top+r.height/2,dir=cx<VW/2?-1:1;
   run(.6,p=>{const f=cl(p/.4);g.style.scale=`${1-f*.75} ${1-f*.94}`;g.style.opacity=f<1?1:0;const q=cl((p-.3)/.7);place(plane,cx+dir*q*q*VW*.7,cy-90*q,dir*-18*q);plane.style.transform=dir<0?'':'scaleX(-1)';plane.style.opacity=p>.3?1:0},()=>{g.remove();plane.remove()})},
  fan(g,r){const P=picture(g),S=sheet();g.remove();run(.35,p=>spread(S,P,r,-32+232*p,9*p),()=>S.c.remove())},
  scroll(g,r){const P=picture(g),S=sheet();g.remove();
   run(.4,p=>{S.clear();const x=S.g;x.globalAlpha=1-p*p;slice(x,P,p/2,1-p/2,r.left+p/2*r.width,r.top,(1-p)*r.width)},()=>S.c.remove())},
  /* the slab splits along a jagged line and drops away */
  slab(g){const h=g.cloneNode(true);h.querySelector('canvas').getContext('2d').drawImage(g.querySelector('canvas'),0,0);g.after(h);
   g.style.clipPath='polygon(-5% -20%,54% -20%,47% 22%,56% 44%,45% 66%,53% 120%,-5% 120%)';h.style.clipPath='polygon(54% -20%,105% -20%,105% 120%,53% 120%,45% 66%,56% 44%,47% 22%)';
   run(.6,p=>{[[g,-1],[h,1]].forEach(([e,d])=>{e.style.translate=`${d*50*p}px ${200*p*p}px`;e.style.rotate=d*26*p+'deg';e.style.opacity=1-cl(p*2-1)})},()=>{g.remove();h.remove()})},
 };
 let crystal=()=>null;
 /* the clear part of each piece of art, as shares of its size: left, right, top, bottom */
 const SAFE={ms:[.09,.09,.12,.12],paper:[.06,.06,.11,.11],scroll:[.11,.19,.17,.17],slab:[.1,.1,.2,.21]};
 function size(w){const k=w.dataset.k,small=w.classList.contains('tight');w.style.cssText='';
  if(k==='fan'){ /* the words must stay on the paper, above the ribs: widen the fan until they do */
   for(let W=small?300:360;;W+=20){w.style.width=W+'px';w.style.height=Math.round(W*.55)+'px';
    const text=['rom','en'].reduce((n,i)=>n+w.querySelector('#pt-'+i).offsetHeight,0);if(text+24<=W*.55*.57||W>=440||small&&W>=360)break}}
  else{const [l,r,t,b]=SAFE[k],max=parseFloat(getComputedStyle(w).maxWidth);
   w.style.padding='0';w.style.minHeight='0';w.style.maxWidth=max*(1-l-r)+'px';
   const cw=w.offsetWidth+2,ch=w.offsetHeight,W=cw/(1-l-r),H=Math.max(ch/(1-t-b),W/4.6),spare=(H*(1-t-b)-ch)/2;
   Object.assign(w.style,{maxWidth:'none',width:W+'px',height:H+'px',padding:`${t*H+spare}px ${r*W}px ${b*H+spare}px ${l*W}px`})}}
 /* put the box where it covers no face: as near its usual corner as it can, shrinking it if there is no room */
 let faces=()=>[];
 function clear(w){const r=rect(w),m=10,no=faces().map(f=>({l:f.l-m,r:f.r+m,t:f.t-m,b:f.b+m}));
  for(const b of shell.querySelectorAll('.tale-x,.tale-bar,.tale-left button')){if(!b.hidden){const q=rect(b);no.push({l:q.left-4,r:q.right+4,t:q.top-4,b:q.bottom+4})}}
  const covered=(x,y)=>no.reduce((n,f)=>n+Math.max(0,Math.min(x+r.width,f.r)-Math.max(x,f.l))*Math.max(0,Math.min(y+r.height,f.b)-Math.max(y,f.t)),0);
  const xs=[r.left,4,VW-r.width-4],ys=[r.top,4,VH-r.height-4];
  for(const f of no){xs.push(f.l-r.width,f.r);ys.push(f.t-r.height,f.b)}
  for(let x=4;x<=VW-r.width-4;x+=24)xs.push(x);
  let best=null;for(const y of ys)for(const x of xs){if(x<0||y<0||x+r.width>VW||y+r.height>VH)continue;
   const c=covered(x,y),cost=c*1000+Math.abs(x-r.left)+2.5*Math.abs(y-r.top);if(!best||cost<best.cost)best={x,y,c,cost}}
  if(best&&(Math.abs(best.x-r.left)>1||Math.abs(best.y-r.top)>1))Object.assign(w.style,{left:best.x+'px',top:best.y+'px',right:'auto',margin:'0'});
  return best?best.c:1e9}
 let late=0;
 function nudge(){const w=el();if(!w.hidden&&clear(w)>=0)w.dataset.fit=w.style.cssText}
 function fit(){const w=el();if(w.hidden)return;w.classList.remove('tight');size(w);if(clear(w)>0){w.classList.add('tight');size(w);clear(w)}
  w.dataset.fit=w.style.cssText}
 addEventListener('resize',fit,{signal});
 document.fonts.addEventListener('loadingdone',fit,{signal});   // a font that arrives late changes the line lengths
 return {
  fit,
  /* call before the text changes: sends the old box away. True when a new one should arrive */
  leave(next){if(next===key)return false;const w=el();
   for(const a of [...running])end(a);
   if(key&&!w.hidden&&!calm){const r=rect(w);OUT[w.dataset.k](copy(),r)}
   key=next;return !!next},
  enter(){const w=el();late=1.1;if(calm)return;const r=rect(w);
   IN[w.dataset.k](w,r,()=>{for(const p of ['visibility','opacity','scale','translate','rotate','clip-path','transform-origin'])w.style.removeProperty(p)})},
  /* a tap on the picture finishes an arrival instead of turning the page */
  finish(){const busy=running.length>0;for(const a of [...running])end(a);return busy},
  picture,
  tick(dt){if(late>0&&(late-=dt)<=0&&!running.length)nudge();for(const a of [...running]){a.t+=dt;if(a.t>=a.dur)end(a);else a.step(a.t/a.dur)}},
  from(f){crystal=f},
  faces(f){faces=f},
  seen:()=>faces(),
 };
})();
/* Six moments of wonder on top of the book: clouds under her feet, the torn sky, the chase,
   the sliced sky, the first fat drops, and the curtain call. Only definitions here: book.js runs them. */
let puffs=[],puffK=0,tornAt=null,run=0,runSpeed=0,spot=0,spotFrom=0,leapT=-9,hops=0,night=0,cuts=[],wetAt=null,endT=0;
function resetWonder(){puffs=[];tornAt=null;spot=spotFrom=hops=0;leapT=-9;night=0;cuts=[];wetAt=null;endT=0}
/* called when a line starts */
/* dusk falls once Ramasun is angry: early night for the chase, and still night when the lamp is blown out */
const nightFor=(p,l)=>p<3?0:p===3?(l>=2?.18:0):[.34,.52,.52,.3,.4,.52][p-4];
function nightfall(){if(night<.01)return;X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=Math.min(1,night*1.15);X.fillStyle='#333f78';X.fillRect(0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
/* the lamp by Grandma, once they are home again */
const brass=document.createElement('canvas');   // the lamp, in whatever light there is
function lampShade(im,dim){brass.width=im.width;brass.height=im.height;const g=brass.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(16,20,44,${dim})`;g.fillRect(0,0,im.width,im.height);return brass}
function lamp(f,lean=0){const im=img.lamp,lw=110,lh=lw*im.height/im.width,lx=690,ly=790,fx=lx,fy=ly-lh+6,fl=1+.12*Math.sin(T*17)+.07*Math.sin(T*29);X.drawImage(lampShade(im,.82*(1-clamp(f))),lx-lw/2,ly-lh,lw,lh);if(f<=.02)return;
 X.globalCompositeOperation='screen';const q=X.createRadialGradient(fx,fy-20,0,fx,fy-20,190);q.addColorStop(0,`rgba(255,200,110,${.75*f})`);q.addColorStop(1,'rgba(255,170,80,0)');X.fillStyle=q;X.fillRect(fx-190,fy-210,380,380);X.globalCompositeOperation='source-over';
 X.fillStyle='#ffd36a';X.beginPath();X.moveTo(fx-lean,fy-48*f*fl);X.quadraticCurveTo(fx+15*f,fy-12,fx,fy);X.quadraticCurveTo(fx-15*f,fy-12,fx-lean,fy-48*f*fl);X.fill();
 X.fillStyle='#fff6d0';X.beginPath();X.ellipse(fx-lean*.2,fy-10,5*f,11*f,0,0,7);X.fill()}
function wonderLine(){
 if(page!==4){spot=spotFrom=hops=0;leapT=-9}else if(leapT<0){leapT=T}
 if(still)night=nightFor(page,line);
 if(page<2)tornAt=null;else if(tornAt===null){tornAt=page===2?T:-9;if(page===2)setTimeout(()=>{if(page===2&&mode==='book')thunder(1,2.6)},still?0:450)}   // his axe cuts the sky open
 if(page<6)cuts=[];
 if(page<7)wetAt=null;else if(wetAt===null)wetAt=page===7&&line===0?T:-9}
function wonderTick(dt){
 if(mode==='book')night+=(nightFor(page,walk?0:line)-night)*Math.min(1,dt*.8);
 if(page===4&&mode==='book'&&!walk&&!still&&T-leapT>1.4)leapNow();
 runSpeed+=((page===4&&mode==='book'&&!walk&&!still?1:0)-runSpeed)*Math.min(1,dt*2);run+=runSpeed*dt*620;
 if(mode==='end'){endT+=dt;if((endT>SHUT||still)&&!ended){ended=true;o.onEnd(true)}}}

/* S5: a little cloud pops open for each dance step */
function puff(){const im=img[mek.p.shinA.im],f=mek.point('shinA',im.width*.5,im.height*.95),k=puffK++;
 puffs.push({x:f.x+cam+[-330,270,-250,340][k%4],y:f.y+[-10,-90,50,-20][k%4],t:T});if(puffs.length>6)puffs.shift()}
function drawPuffs(){for(const p of puffs){const u=T-p.t;if(u>3.4)continue;
 const s=u<.25?u/.25*1.25:u<.45?1.25-.25*(u-.25)/.2:u>2.8?(3.4-u)/.6:1;layer(1);X.translate(0,bobY);if(s>.05)cloud(p.x,p.y,.52*s);
 if(u<.5){X.strokeStyle=`rgba(255,246,214,${1-u/.5})`;X.lineWidth=5;X.lineCap='round';for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6,r=60+u*150;X.beginPath();X.moveTo(p.x+r*Math.cos(a),p.y+r*.6*Math.sin(a));X.lineTo(p.x+(r+26)*Math.cos(a),p.y+(r+26)*.6*Math.sin(a));X.stroke()}}}}

/* S8: the sky rips open and he steps out; it stays torn. Returns how far out he is, 0 to 1 */
const RAM_AT=[.85,960],RAM_END=.735;
/* the blade comes through first, cuts downwards, the paper parts, and he climbs out through the gap */
function arrive(x0){if(tornAt===null)return;const u=still?9:T-tornAt,cx=x0+W*RAM_AT[0],top=240,h=590,n=15;
 const cut=ease(clamp((u-.45)/.7)),open=spring(clamp((u-1.05)/.6)),wide=390;
 const slash=Array.from({length:n},(_,j)=>{const t=j/(n-1);return [cx-40+80*Math.sin(Math.PI*t)+(rnd(j+5)-.5)*18,top+h*t]});
 const side=d=>slash.map(([sx,sy],j)=>{const t=j/(n-1),hx=cx+d*(wide/2*Math.pow(Math.sin(Math.PI*(.04+.92*t)),.55)+(rnd(j*2+d)-.5)*46);return [sx+(hx-sx)*open,sy]});
 const L=side(-1),R=side(1),m=Math.max(2,Math.ceil(cut*n)),path=()=>{X.beginPath();[...L.slice(0,m),...R.slice(0,m).reverse()].forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](x,y));X.closePath()};
 const wall=()=>{layer(1);X.translate(0,bobY)};
 if(cut>0){wall();X.save();path();X.fillStyle='#17131f';X.fill();X.clip();const g=X.createRadialGradient(cx,top+h*.55,10,cx,top+h*.55,h*.55);g.addColorStop(0,`rgba(255,180,80,${(.85-.45*clamp((u-3)/1.5))*clamp(open)})`);g.addColorStop(1,'rgba(255,180,80,0)');X.fillStyle=g;X.fillRect(cx-wide,top,2*wide,h);X.restore();
  X.save();path();X.strokeStyle='#efe4c4';X.lineWidth=11;X.lineJoin='bevel';X.shadowColor='rgba(41,37,30,.6)';X.shadowBlur=12*V.s;X.shadowOffsetY=6*V.s;X.stroke();X.restore()}
 /* flaps of torn paper curling outwards */
 wall();for(const [pts,d] of [[L,-1],[R,1]])for(const j of [2,6,10]){const [ax,ay]=pts[j],[bx,by]=pts[j+3],k=clamp((u-1.3-rnd(j+d)*.3)/.5);if(k<=0)continue;
  X.beginPath();X.moveTo(ax,ay);X.quadraticCurveTo(ax+d*(44+rnd(j)*36)*k,(ay+by)/2-24,ax+d*(30+rnd(j+5)*44)*k,by+4);X.lineTo(bx,by);X.closePath();X.fillStyle=j%4?'#d9c79d':'#c9b182';X.fill()}
 /* him: inside the gap first, then out over its edge */
 const up=ease(clamp((u-1.5)/.8)),out=ease(clamp((u-2.4)/.8));
 if(u>1.5){if(u<2.4){ram.pose({upperA:30,upperB:-30,head:8,torso:6})}else if(u<3.2){ram.pose({thighA:-55,shinA:60,torso:-12,head:-4,upperB:25})}else if(u<3.4)ram.pose({});
  const y=RAM_AT[1]+230*(1-up)-40*(1-out)-110*out-60*Math.sin(Math.PI*out)+(u<3.4?0:float(2)*.5),sc=.47+.08*out;
  X.save();if(out<.02){wall();path();X.clip()}actor(ram,W*(RAM_AT[0]+(RAM_END-RAM_AT[0])*out),y,sc);X.restore();
  if(out<1){ /* the lower lip of the torn paper, still in front of his legs */
   wall();X.save();X.globalAlpha=1-clamp((out-.5)/.5);const lip=[...L.slice(11),...R.slice(11).reverse()];X.beginPath();X.moveTo(L[11][0]-30,L[11][1]);lip.forEach(([x,y])=>X.lineTo(x,y));X.lineTo(R[11][0]+30,R[11][1]);X.quadraticCurveTo(cx,top+h+120,L[11][0]-30,L[11][1]);
    X.fillStyle='#d9c79d';X.shadowColor='rgba(41,37,30,.5)';X.shadowBlur=10*V.s;X.shadowOffsetY=-4*V.s;X.fill();X.restore()}}
 /* the blade: pokes through, then draws the cut, then goes back in to his hand */
 if(u<1.5){const poke=spring(clamp(u/.4)),j=cut*(n-1),k=Math.floor(j),[ax,ay]=slash[k],[bx,by]=slash[Math.min(n-1,k+1)],x=ax+(bx-ax)*(j-k),y=ay+(by-ay)*(j-k);wall();
  X.save();X.globalAlpha=1-clamp((u-1.15)/.35);const q=X.createRadialGradient(x,y,4,x,y,110);q.addColorStop(0,'rgba(255,240,190,.9)');q.addColorStop(1,'rgba(255,220,130,0)');X.fillStyle=q;X.fillRect(x-110,y-110,220,220);
  flyingAxe(x+70,y-40+(u<.45?Math.sin(u*40)*6:0),-1.25+cut*.5,270*poke,1);X.restore()}
 if(cut>0&&u<1.4){wall();X.save();X.globalAlpha=1-clamp((u-1.1)/.3);X.strokeStyle='#fff6d8';X.lineWidth=14;X.lineCap='round';X.shadowColor='#ffd45a';X.shadowBlur=24*V.s;X.beginPath();slash.slice(0,m).forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](x,y));X.stroke();X.restore()}}
const spring=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;

/* S11: the chase. The sea races (see scenery), scraps of wind stream past, the boat pitches, and a swipe makes her leap */
const SPOTS=[[.55,760],[.71,640],[.86,735]];
function leapNow(){if(page!==4||T-leapT<.55)return;spotFrom=spot;spot=[1,2,1,0][hops++%4];leapT=T;
 mek.pose({thighA:-40,shinA:45,thighB:34,shinB:30,upperA:40,upperB:-28,torso:10})}
function chase(x0,i){const live=i===page,k=live?clamp((T-leapT)/.55):1;
 layer(1);X.translate(x0,bobY);
 if(live&&runSpeed>.05){X.lineCap='round';for(let n=0;n<22;n++){const x=(((rnd(n)*2600-run*(1.2+rnd(n+1)*1.4))%2200)+2200)%2200-300,y=110+rnd(n+2)*620,len=90+rnd(n+3)*220;
   X.strokeStyle=`rgba(246,240,222,${(.25+rnd(n+4)*.4)*runSpeed})`;X.lineWidth=3+rnd(n+5)*7;X.beginPath();X.moveTo(x,y);X.bezierCurveTo(x+len*.3,y-14,x+len*.6,y+14,x+len,y-4);X.stroke()}}
  /* boats are left behind: swept off to the left, with new ones coming in from the right */
 const span=W+900;for(let n=0;n<2;n++){const u=run*1.05+n*span/2+W*.6,x=W+300-(u%span),size=[205,150][(n+Math.floor(u/span))&1],ph=still?0:T*3.1+n*2,by=826+Math.sin(ph*.75)*30;
  layer(1);X.translate(x0+x,bobY);X.save();X.beginPath();X.moveTo(-200,400);X.lineTo(200,400);for(let q=200;q>=-200;q-=8)X.lineTo(q,by+6+Math.sin(q*.045+ph*1.6)*11);X.clip();X.translate(0,by);X.rotate(Math.sin(ph)*.22);prop('boat',-size*.46,8,size);X.restore();
  X.strokeStyle='rgba(240,246,250,.8)';X.lineWidth=6;X.beginPath();for(let q=-size*.35;q<=size*.5;q+=8)X.lineTo(q,by+8+Math.sin(q*.045+ph*1.6)*11);X.stroke()}
 SPOTS.forEach(([f,y],n)=>{layer(1);X.translate(0,bobY);cloud(x0+W*f,y+62*.44/.6+(live&&n===spot&&k>=1?18*Math.max(0,1-(T-leapT-.55)/.3):0)+(still?0:Math.sin(T*2+n)*6),.85)});
 const [af,ay]=SPOTS[spotFrom],[bf,byy]=SPOTS[spot],e=ease(k),fx=W*(af+(bf-af)*e),fy=ay+(byy-ay)*e-230*Math.sin(Math.PI*k);
 actor(mek,fx,fy+(MEK_FEET-640)*0,.44);}

/* S15: each throw slices a strip out of the sky, which flutters down into the sea */
function slice(){if(cuts.length<3)cuts.push({t:T+(still?0:WIND+.45),k:cuts.length})}
function drawCuts(x0){for(const c of cuts){const u=still?9:T-c.t;if(u<0)continue;const cx=x0+W*[.5,.37,.63][c.k],cy=[300,410,250][c.k],turn=[-.06,.1,.03][c.k];
 const path=()=>{X.beginPath();for(let j=0;j<=10;j++)X.lineTo(-210+42*j,-34*Math.sin(Math.PI*j/10)+(rnd(j+c.k*20)-.5)*12);for(let j=10;j>=0;j--)X.lineTo(-210+42*j,26*Math.sin(Math.PI*j/10)+(rnd(j+c.k*20+40)-.5)*12);X.closePath()};
 layer(1);X.translate(cx,cy+bobY);X.rotate(turn);
 if(u<.25){X.strokeStyle='#fff6d8';X.lineWidth=7;X.shadowColor='#ffd45a';X.shadowBlur=18*V.s;X.beginPath();X.moveTo(-210,0);X.lineTo(-210+420*u/.25,0);X.stroke();continue}
 X.save();path();X.fillStyle='#24202b';X.fill();X.strokeStyle='#efe4c4';X.lineWidth=6;X.stroke();X.restore();
 const f=u-.25,fall=Math.min(770-cy,70*f+110*f*f),sunk=clamp((70*f+110*f*f-(770-cy))/160);if(sunk>=1)continue;
 layer(1);X.translate(cx+Math.sin(f*3.4)*90*Math.min(1,f),cy+bobY+fall+sunk*60);X.rotate(turn+Math.sin(f*2.8)*.5);X.globalAlpha=1-sunk;
 X.save();path();X.shadowColor='rgba(41,37,30,.6)';X.shadowBlur=10*V.s;X.shadowOffsetY=10*V.s;X.fillStyle='#dccda6';X.fill();X.shadowColor='transparent';X.clip();X.globalCompositeOperation='multiply';X.globalAlpha=.6*(1-sunk);X.drawImage(img.sky,300+c.k*500,200,420,70,-210,-36,420,72);X.restore();
 path();X.strokeStyle='#fffaf0';X.lineWidth=3;X.stroke();
 if(sunk>0){layer(1);X.strokeStyle=`rgba(240,246,250,${1-sunk})`;X.lineWidth=5;for(const r of [1,1.7]){X.beginPath();X.ellipse(cx,780+bobY,80*r*(.4+sunk),22*r*(.4+sunk),0,0,7);X.stroke()}}
 X.globalAlpha=1}}

/* S17: before the downpour, single fat drops that leave dark spots on the paper */
const rainRamp=()=>page!==7||still?1:wetAt===null?0:clamp((T-wetAt-2.4)/1.6);
function spots(){if(page!==7||still||wetAt===null||walk)return;const u=T-wetAt;if(u>7)return;X.setTransform(view());const fade=1-clamp((u-4.5)/2.5);
 for(let i=0;i<60;i++){const at=.35+2.5*Math.pow(rnd(i+200),.65),x=rnd(i+11)*W,y=rnd(i+31)*H*.93+30;if(u<at-.35)continue;
  if(u<at){const dy=(at-u)/.35*460;X.fillStyle='rgba(226,238,246,.9)';X.beginPath();X.moveTo(x,y-dy-34);X.quadraticCurveTo(x+14,y-dy,x,y-dy+4);X.quadraticCurveTo(x-14,y-dy,x,y-dy-34);X.fill();continue}
  const r=(13+rnd(i+30)*27)*Math.min(1,(u-at)/.18);X.globalCompositeOperation='multiply';X.fillStyle=`rgba(92,74,52,${.55*fade})`;X.beginPath();
  for(let j=0;j<=12;j++){const a=j/12*6.283,q=r*(.75+rnd(i*13+j%12)*.5);X[j?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*.8*Math.sin(a))}X.fill();X.globalCompositeOperation='source-over';
  if(u-at<.35){X.strokeStyle=`rgba(240,246,250,${1-(u-at)/.35})`;X.lineWidth=3;X.beginPath();X.ellipse(x,y,r+(u-at)*110,(r+(u-at)*110)*.5,0,0,7);X.stroke()}}}

/* S22: the camera pulls back to the whole wall, then the theatre returns for a curtain call */
function startEnd(){mode='end';endT=0;rainSound(0);calm();flash=0;lacqAt=-9;thrown=-1}
/* a puppet's size and foot, measured from the painted parts of its pieces */
const painted={};
function corners(n){if(painted[n])return painted[n];const im=img[n];let a=1e9,b=1e9,c=0,d=0;solid(n,0,0);const al=alpha[n];
 for(let y=0;y<al.height;y+=2)for(let x=0;x<al.width;x+=2)if(al.data[(y*al.width+x)*4+3]>120){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
 return painted[n]=[[a,b],[c,b],[a,d],[c,d]]}
function extent(pu){pu.base=new DOMMatrix();const M=pu.matrices();let a=1e9,b=1e9,c=-1e9,d=-1e9;
 for(const o of pu.order){const n=[].concat(o)[0];if(!n)continue;for(const [x,y] of corners(pu.p[n].im)){const q=M[n].transformPoint({x,y});a=Math.min(a,q.x);b=Math.min(b,q.y);c=Math.max(c,q.x);d=Math.max(d,q.y)}}
 return {cx:(a+c)/2,foot:d,h:d-b}}
/* the lamp goes out and the screen goes black; popup.js brings the lights up on the open book */
function drawEnd(){const t=(still?40:endT)-NIGHT;
 if(t<0){Popup.show(null);X.save();drawNight(t+NIGHT);X.restore();return}
 dark();Popup.showEnd(t)}
/* Under the pop-up (popup.js): the page it opens on, and the night the ending starts from. */
const NIGHT=4.6;
const SHUT=NIGHT+16.6;   // popup.js's ending is 16.4 seconds long
/* under the pop-up: nothing, until page one is due to show through it */
function drawOpening(t){if(t<Popup.REVEAL){X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height)}else drawWall()}
function dark(){X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);X.setTransform(view())}
/* E2: night comes to the house, Grandma blows out the lamp, and one far flash shows the two still at it */
function drawNight(t){cam=PAGES[9].cam;page=9;drawWall();
 const n=ease(clamp(t/1.2)),lit=1-clamp((t-2.15)/.18),blow=bell(t,1.6,2,2.5,3);
 gran.pose2=blow;for(const [pu,k] of [[gran,-1],[child,.4]]){pu.p.head.goal=k*14*blow*Math.PI/180;pu.p.body.goal=k*7*blow*Math.PI/180}
 X.save();X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=n;const g=X.createRadialGradient(700+homeX(),720,30,700+homeX(),720,900);
 g.addColorStop(0,lit?'#ffd9a0':'#4a5478');g.addColorStop(.25,lit?'#8a6a5c':'#3c456a');g.addColorStop(1,'#1e2546');X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 X.translate(homeX(),0);lamp(lit,blow*26);const fx=690,fy=790-110*img.lamp.height/img.lamp.width+6;
 const u=t-2.25;if(u>0&&u<2.2){const s=img.smoke,sh=90+u*90,sw=sh*s.width/s.height;X.globalAlpha=Math.min(1,u*4)*(1-clamp((u-1)/1.2));X.drawImage(s,fx-sw/2+Math.sin(u*3)*14,fy-sh-u*50,sw,sh);X.globalAlpha=1}
 X.translate(-homeX(),0);
 /* her breath takes the last of the light: down to black, where only the far flash shows */
 X.globalAlpha=ease(clamp((t-2.25)/.9));X.fillStyle='#0d0a08';X.fillRect(0,0,W,H);X.globalAlpha=1;
 /* the far flash: one only */
 const a=bell(t,3.2,3.3,3.7,4.5);if(a>0){const sx=W*.72,sy=230;X.globalCompositeOperation='screen';const q=X.createRadialGradient(sx,sy,10,sx,sy,330);q.addColorStop(0,`rgba(255,238,180,${.9*a})`);q.addColorStop(1,'rgba(255,238,180,0)');X.fillStyle=q;X.fillRect(sx-330,sy-330,660,660);X.globalCompositeOperation='source-over';X.restore();X.save();
  const keep=[mek.base,ram.base,cam];cam=0;shapes(sx,sy-40,a);[mek.base,ram.base,cam]=keep}
 X.restore();return n}
/* The way in and the way out: a folding manuscript on a table, its spine across the screen. The title writes itself on the
   cover, the cover swings over to become the far page, and page one stands up out of the book in torn-edged
   pieces, each glued inside the pages. The view pushes in until the pieces settle into page one, and the
   real page (the canvas underneath) spreads out over the book from the middle.
   At the end the house goes black and the lights come up on the open book. Mekhala stands up alone, her crystal turns
   everything to blinding gold, and when it fades the whole cast are on the book. They bow and it folds shut.
   It is drawn with CSS 3D in its own layer, from the same art and drawing code as the page. */
const Popup=(()=>{
const P=480,BOOK_W=1640,F=800,PW=1950,C=1500/PW,Y0=450-450*C,END=15.4,Z=[-290,-160,-30,130,300];
const slow=t=>t*t*t*(t*(t*6-15)+10),spr=t=>1+2.2*(t-1)**3+1.2*(t-1)**2,mix=(a,b,k)=>a+(b-a)*k;
let root,under,view2,floor,world,pages,cover,lining,cards=[],stormW=0,endCards=[],endW=0,light,mark,gem,bow=-1,titled=-1,U=1,R=1,S=1,sized='';
const LIGHTS=2.4,RISE=2.5,GOLD=4,PEAK=6,BOW=8.4,FOLDAT=11.8,LENGTH=16.4;
const div=(id,into)=>{const e=document.createElement('div');e.id='pt-'+id;into.append(e);return e};
/* a phone runs out of memory easily, so everything is made no bigger than the screen can show:
   U is CSS pixels per stage unit, R the pieces' resolution per page pixel, S the book's per stage unit */
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const put=(e,w,h,into=world)=>{e.style.width=w*U+'px';e.style.height=h*U+'px';into.append(e);return e};
const at3=(e,x,y,z,rest='')=>e.style.transform=`translate3d(${x*U}px,${y*U}px,${z*U}px) ${rest}`;

/* ---- the pieces, cut from page one ---- */
/* paint into a card the way the book paints its page, no camera; (x0,y0) is the page point at its corner */
function onCard(c,x0,y0,paint){const now={X,V,W,cam,farAt,popM};X=c.getContext('2d');V={s:R,x:-x0*R,y:-y0*R};X.setTransform(R,0,0,R,V.x,V.y);W=PW;cam=0;popM=null;farAt=-99;X.save();paint();X.restore();({X,V,W,cam,farAt,popM}=now)}
/* a ragged, torn-paper outline through the given corners */
const torn=(pts,step,rough)=>{X.beginPath();let k=0;pts.forEach(([x,y],i)=>{const [a,b]=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(a-x,b-y)/step));
  for(let j=0;j<n;j++){const q=j/n;k++;X[k>1?'lineTo':'moveTo'](x+(a-x)*q+(rnd(k*7+3)-.5)*rough*2,y+(b-y)*q+(rnd(k*11+5)-.5)*rough*2)}});X.closePath()};
const SKYLINE=[[90,700],[60,520],[100,400],[190,345],[260,250],[380,240],[450,150],[590,140],[690,75],[830,95],[930,40],[1080,60],[1180,30],[1330,75],[1430,70],[1650,60],[1780,110],[1890,250],[1860,400],[1900,560],[1830,700]];
const skyline=()=>torn(SKYLINE,30,13);
/* paint a piece full size once, trim it to its art, and note where it starts and how wide its foot is */
function card(foot,depth,paint,clip){
 const draw=()=>{if(clip){clip();X.save();X.shadowColor='rgba(20,12,6,.6)';X.shadowBlur=16*R;X.shadowOffsetY=6*R;X.fillStyle='#d9c79d';X.fill();X.restore();X.save();X.clip();paint();X.restore();
    clip();X.strokeStyle='#f1e6c6';X.lineWidth=7;X.lineJoin='round';X.stroke()}else paint()};
 const full=canvas(PW*R,foot*R);onCard(full,0,0,draw);
 const w=full.width,h=full.height,d=full.getContext('2d').getImageData(0,0,w,h).data,al=(x,y)=>d[(y*w+x)*4+3];
 let a=w,b=h,z=0,top=h,l=w,r=0,low=h-1;
 for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const v=al(x,y);if(v<9)continue;a=Math.min(a,x);z=Math.max(z,x);b=Math.min(b,y);if(v>120)top=Math.min(top,y)}
 for(;low>0;low--){let n=0;for(let x=0;x<w;x+=2)if(al(x,low)>120)n++;if(n>18*R)break}
 for(let y=Math.max(0,low-Math.round(14*R));y<=low;y++)for(let x=0;x<w;x+=2)if(al(x,y)>120){l=Math.min(l,x);r=Math.max(r,x)}
 const x0=Math.max(0,a/R-24),y0=Math.max(0,b/R-24),cw=Math.min(PW,z/R+24)-x0,ch=foot-y0,c=canvas(cw*R,ch*R);
 c.getContext('2d').drawImage(full,x0*R,y0*R,cw*R,ch*R,0,0,cw*R,ch*R);full.width=full.height=0;
 return {c,foot,depth,x0,y0,w:cw,h:ch,top:top/R,l:l/R,r:r/R,low:low/R,draw}}
const seaCard=()=>card(770,1,()=>{prop('rockTall',1260,668,190);prop('spire',1310,505,150);
  X.save();torn([[20,470],[600,470],[1200,470],[1930,470],[1895,650],[1830,760],[975,770],[110,760],[45,650]],36,9);X.clip();X.drawImage(img.sea,-60,528,390*img.sea.width/img.sea.height,390);X.restore();prop('boat',1390,626,190)});
const bankCard=(pts,depth,paint)=>card(840,depth,()=>{const bank=()=>torn(pts,28,7);
  bank();X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14*R;X.fillStyle='#8b6a43';X.fill();X.restore();X.save();X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100,660,2150,300);X.restore();paint()});
function cutPieces(){
 stormW=W;
 /* the far storm hangs where this screen's page one has it */
 const storm=()=>{X.drawImage(img.sky,0,0,3600,900);const w=W;W=stormW;farStorm();W=w};
 const sky=card(700,0,storm,skyline);
 /* each plant on its own, so that each stands on the page at its own foot */
 const plants=[['banana',-30,710,400],['bamboo',430,700,350],['house',60,722,440],['palm',1010,760,470]].map(a=>card(a[2],2,()=>prop(...a)));
 const family=bankCard([[40,840],[20,760],[90,705],[250,690],[430,682],[610,702],[780,712],[950,704],[1100,728],[1230,775],[1290,840]],3,
   ()=>{prop('jar',65,800,120);prop('shrub',1040,800,105);for(const pu of [gran,child]){pu.base=new DOMMatrix();pu.draw()}});
 const front=[()=>{prop('riceShort',-40,915,130);prop('fence',130,915,110)},()=>prop('riceTall',1110,915,230)].map(f=>card(915,4,f));
 return [sky,seaCard(),...plants,family,...front]}

/* ---- the curtain call, cut the same way ---- */
const CURTAIN=()=>[[man,.11,315,760,3],[woman,.24,300,760,3],[child,.76,210,760,3],[gran,.89,255,760,3],[mek,.4,515,870,4],[ram,.61,545,870,4]];
const HOLD={upperB:-22,foreB:-8,head:-6};
function stand([pu,f,h,floor],fold){pu.fold=0;if(pu===mek)for(const n in pu.p){const p=pu.p[n];p.goal=(HOLD[n]||0)*Math.PI/180;p.a=p.v=0;if(pu.to)pu.to[n]=HOLD[n]||0}const m=extent(pu),s=h/m.h,x=Math.min(stormW,PW)*f;pu.base=new DOMMatrix().translate(x,floor).scale(s).translate(-m.cx,-m.foot);pu.fold=fold;
 X.fillStyle='rgba(20,10,4,.38)';X.beginPath();X.ellipse(x,floor,h*.22,h*.04,0,0,7);X.fill();pu.draw();if(pu===mek)gem=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y);pu.fold=0}
const dusk=()=>{X.drawImage(img.sky,0,0,3600,900);X.globalCompositeOperation='multiply';X.globalAlpha=.5;X.fillStyle='#333f78';X.fillRect(0,0,PW,900);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 cloud(Math.min(stormW,PW)*.2,230,.9);cloud(Math.min(stormW,PW)*.8,200,1.1)};
function cutCurtain(){stormW=endW=W;gran.pose2=0;for(const pu of [gran,child])pu.p.head.goal=pu.p.body.goal=0;
 const bank=bankCard([[10,840],[20,745],[160,700],[430,682],[780,712],[1100,690],[1450,712],[1750,690],[1925,740],[1935,840]],2,()=>{});
 return [card(700,0,dusk,skyline),seaCard(),bank,...CURTAIN().map(a=>Object.assign(card(a[3],a[4],()=>stand(a,0)),{cast:a}))]}
/* two bows; b is 0 upright to 1 bent */
function bowTo(b){if(b===bow)return;bow=b;for(const c of endCards)if(c.cast){c.c.getContext('2d').clearRect(0,0,c.c.width,c.c.height);onCard(c.c,c.x0,c.y0,()=>stand(c.cast,b))}}
/* everything drawn over the book: the crystal's rays, the blinding gold, and gold paper over the bows */
function fx(e){const c=light,g=c.getContext('2d');if(c.width!==VW||c.height!==VH){c.width=VW;c.height=VH}g.clearRect(0,0,c.width,c.height);if(e<GOLD)return;
 const w=c.width,h=c.height,k=h/900,m=rect(mark),x=m.left,y=m.top,far=Math.hypot(w,h),
   grow=slow(clamp((e-GOLD)/1.6)),white=e<PEAK?slow(clamp((e-PEAK+1)/1)):1-slow(clamp((e-PEAK-.2)/1.7)),rays=grow*(1-clamp((e-PEAK)/1.6));
 if(rays>0){g.save();g.globalCompositeOperation='lighter';
  const q=g.createRadialGradient(x,y,4*k,x,y,far*(.2+.6*grow));q.addColorStop(0,`rgba(255,248,210,${.95*rays})`);q.addColorStop(.25,`rgba(255,200,80,${.5*rays})`);q.addColorStop(1,'rgba(240,170,40,0)');g.fillStyle=q;
  for(let i=0;i<22;i++){const an=i/22*6.283+e*.25,half=.025+.05*rnd(i+11);g.beginPath();g.moveTo(x,y);g.lineTo(x+far*Math.cos(an-half),y+far*Math.sin(an-half));g.lineTo(x+far*Math.cos(an+half),y+far*Math.sin(an+half));g.fill()}
  const ring=clamp((e-GOLD-.3)/1.3);g.strokeStyle=`rgba(255,232,150,${(1-ring)*rays})`;g.lineWidth=(30*(1-ring)+3)*k;g.beginPath();g.arc(x,y,(40+1100*ring)*k,0,7);g.stroke();
  g.fillStyle='#ffe9a0';for(let i=0;i<220;i++){g.globalAlpha=rays*(.15+.7*rnd(i+3)*(.5+.5*Math.sin(e*7+i)));const r=(1+rnd(i+7)*3)*k;g.fillRect(rnd(i)*w,rnd(i+500)*h,r,r)}
  g.restore();g.save();g.globalAlpha=rays;g.strokeStyle='#e8b444';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20);g.lineWidth=1.5;g.strokeRect(21,21,w-42,h-42);g.restore()}
 if(white>0){const q=g.createRadialGradient(x,y,0,x,y,far);q.addColorStop(0,`rgba(255,255,244,${white})`);q.addColorStop(.35,`rgba(255,238,170,${white})`);q.addColorStop(1,`rgba(240,190,70,${white*white})`);g.fillStyle=q;g.fillRect(0,0,w,h)}
 /* through the bows her crystal keeps glowing, and soft rings of gold drift out across the cast */
 const glow=slow(clamp((e-PEAK-.4)/1.6))*(1-slow(clamp((e-FOLDAT)/1.8)));if(glow<=0)return;
 g.save();g.globalCompositeOperation='lighter';const breath=.85+.15*Math.sin(e*1.9);
 const halo=(r,stops)=>{const q=g.createRadialGradient(x,y,0,x,y,r);for(const [at,col,a] of stops)q.addColorStop(at,`rgba(${col},${a*glow})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
 halo(far*.65,[[0,'255,214,110',.34*breath],[.35,'255,196,80',.15*breath],[1,'240,170,40',0]]);
 halo(70*k,[[0,'255,252,225',.85*breath],[.4,'255,220,120',.35],[1,'255,200,80',0]]);
 for(let i=0;i<3;i++){const f=(e/3.2+i/3)%1,r=(60+900*f)*k;halo(r,[[0,'255,220,120',0],[.62,'255,220,120',0],[.84,'255,222,130',.2*(1-f)*Math.min(1,f*5)],[1,'255,220,120',0]])}
 /* and every so often it surges: a quick bright beat, with a wave that runs out to the edges */
 const since=e-PEAK-1.4;if(since>0){const p=(since%1.5)/1.5,beat=p<.1?p/.1:Math.exp(-(p-.1)*5.5),wave=(80+far*.85*slow(p))*1;
  halo(far*.8,[[0,'255,232,150',.7*beat],[.3,'255,205,90',.38*beat],[1,'240,170,40',0]]);
  halo(150*k,[[0,'255,255,240',beat],[.35,'255,226,130',.6*beat],[1,'255,200,80',0]]);
  halo(wave,[[0,'255,225,130',0],[.7,'255,225,130',0],[.88,'255,236,170',.5*(1-p)],[1,'255,225,130',0]])}
 g.restore()}

/* one page, with the crease along its top edge; the far page is its mirror image */
function page(c){const g=c.getContext('2d');g.setTransform(S,0,0,S,0,0);const w=BOOK_W,h=P,box=(i,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(i,0,w-2*i,h-i,[0,0,14,14]);g.fill()},paper=img.mbOpen;
 box(0,'#1b1310');[[20,'#b39a6e'],[25,'#ead9b4'],[30,'#a88f66'],[35,'#e6d3ac'],[41,'#9c845e']].forEach(([i,col])=>box(i,col));
 g.save();g.beginPath();g.roundRect(44,0,w-88,h-44,[0,0,10,10]);g.clip();
 g.drawImage(paper,paper.naturalWidth*.56,paper.naturalHeight*.12,paper.naturalWidth*.36,paper.naturalHeight*.72,44,0,w-88,h-44);
 const q=g.createLinearGradient(0,0,0,90);q.addColorStop(0,'#5a3c1ecc');q.addColorStop(.25,'#7a5a3455');q.addColorStop(1,'#7a5a3400');g.fillStyle=q;g.fillRect(0,0,w,90);g.restore();
 g.fillStyle='#4a321c';g.fillRect(44,0,w-88,3);return c}

function mount(list){return list.map((l,n)=>{
  /* the shadow is a small blurred silhouette, made once (drawn far off, so that only its shadow lands) */
  const q=.25*R,shade=canvas(l.w*q,l.h*q),sg=shade.getContext('2d');sg.shadowColor='#000';sg.shadowBlur=6*R;sg.shadowOffsetX=4000;sg.drawImage(l.c,-4000,0,l.w*q,l.h*q);
  put(shade,l.w*C,l.h*C);put(l.c,l.w*C,l.h*C);l.c.style.transformOrigin=shade.style.transformOrigin=`${(PW/2-l.x0)*C*U}px ${(l.low-l.y0)*C*U}px`;
  const tab=put(document.createElement('div'),(l.r-l.l)*C,18);tab.className='tab';return Object.assign(l,{n,card:l.c,shade,tab})})}
const drop=list=>{for(const c of list){c.card.width=c.card.height=c.shade.width=c.shade.height=0;c.card.remove();c.shade.remove();c.tab.remove()}list.length=0};
function buildEnd(){drop(endCards);bow=-1;endCards=mount(cutCurtain())}
/* how far the pop-up slides to line up with the page it turns into (nothing, on a screen wider than the book) */
const across=()=>homeX()+PW/2-W/2;
const stageUnit=()=>Math.min(VW/1600,VH/800);
/* size the stage and the book for this screen; the pieces are cut again when next wanted */
function layout(){const key=VW+'x'+VH;if(key===sized)return;sized=key;
 const d=Math.min(2,devicePixelRatio||1);U=stageUnit();S=Math.min(1,U*d);R=Math.max(.4,Math.min(1,Math.min(VW/W,VH/900)*d));
 for(const e of [under,view2])Object.assign(e.style,{width:1600*U+'px',height:900*U+'px',margin:`${-450*U}px 0 0 ${-800*U}px`,perspective:2400*U+'px',perspectiveOrigin:`${800*U}px ${450*U}px`});
 for(const e of [floor,world])e.style.transformOrigin=`${800*U}px ${800*U}px 0`;
 for(const c of [pages,cover,lining]){c.width=Math.ceil(BOOK_W*S);c.height=Math.ceil(P*S);put(c,BOOK_W,P,floor)}
 page(pages);page(lining);titled=-1;drop(cards);drop(endCards)}
function build(){
 root=document.createElement('div');root.id='pt-popup';root.hidden=true;cv.after(root);
 under=div('pu',root);floor=div('pf',under);view2=div('pv',root);world=div('pw',view2);
 light=document.createElement('canvas');light.id='pt-pc';root.append(light);
 mark=document.createElement('div');mark.style.width=mark.style.height='1px';world.append(mark);
 pages=canvas(1,1);cover=canvas(1,1);lining=canvas(1,1);
 layout();cards=mount(cutPieces())}

/* the title writes itself on the lacquer, drawn by a fork of lightning */
function title(t){const g=cover.getContext('2d'),w=BOOK_W,h=P;g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,w,h);g.drawImage(img.mbCover,0,0,w,h);
 const u=t-.7,p=still?1:clamp(u/1.6);if(u<0&&!still)return;const cx=w/2,cy=h*.4,gold=(y,s)=>{const q=g.createLinearGradient(0,y-s/2,0,y+s/2);q.addColorStop(.15,'#fff4b8');q.addColorStop(.55,'#e4ab35');q.addColorStop(.9,'#ffd873');return q};
 g.save();g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ffcc55';
 g.save();g.beginPath();g.rect(cx-w*.33,0,w*.66*p,h);g.clip();g.fillStyle=gold(cy-50,112);g.font='700 96px Charm,Mali,serif';g.shadowBlur=p<1?30:12;g.fillText('เมขลากับรามสูร',cx,cy-50,w*.62);g.restore();
 g.shadowBlur=6;[['Mêek-kà-lǎa gàb Raam-má-sǔun','700 52px Charm,Mali,serif',34,1.6],['Mekhala and Ramasun','400 42px Mali,cursive',84,2]].forEach(([s,f,dy,at])=>{const a=still?1:clamp((u-at)/.4);if(a<=0)return;g.globalAlpha=a;g.fillStyle=gold(cy+dy,52);g.font=f;g.fillText(s,cx,cy+dy,w*.62);g.globalAlpha=1});
 if(p>0&&p<1){const x=cx-w*.33+w*.66*p,y=cy-50,step=Math.floor(t*18);g.strokeStyle='#fffbe6';g.lineJoin='round';g.lineWidth=7;g.shadowColor='#ffd45a';g.shadowBlur=30;g.beginPath();for(let j=0;j<=7;j++){const q=j/7;g[j?'lineTo':'moveTo'](x+(rnd(step+j)-.5)*55*(1-q*.4),y*q)}g.stroke()}
 g.restore()}

/* the opening at t seconds; null takes it away */
/* set the book and its pieces as they are at time t of the opening; rise says how far each piece is up */
function pose(t,list,end,rise){
 const land=ease(clamp(t/.6)),open=ease(clamp((t-3.6)/1.3)),settle=ease(clamp((t-4.2)/3.6)),flat=slow(clamp((t-8.6)/3.6)),push=slow(clamp((t-9)/4.6)),g=1-flat;
 /* the eye starts high over the closed book and sinks as the scene stands up; the pieces end level, the book stays a little tilted */
 const pitch=mix(mix(52,25,settle),0,flat),lift=mix(mix(-250,-120,settle),0,flat),away=mix(mix(-330,-440,settle),0,flat)-(1-land)*300;
 const place=p=>`translate3d(0,${lift*U}px,${away*U}px) rotateX(${-p}deg) translateZ(${-P/2*(1-open)*U}px)`;   // shut, the book is only the near page
 world.style.transform=place(pitch);floor.style.transform=place(mix(mix(52,25,settle),18,flat));
 const fit=stageUnit(),fill=Math.min(VW/W,VH/900),zoom=mix(.9,1,push)*mix(1,fill/fit/C,push);
 const ty=-Math.max(0,27*fit-(VH-900*fit)/2)*(1-push);
 under.style.transform=view2.style.transform=`translate(${push*across()*fill}px,${ty}px) scale(${zoom})`;
 at3(pages,800-BOOK_W/2,F+4-P,P,'rotateX(90deg)');
 /* the cover lies on the near page and swings up and over the spine to become the far page */
 const a=mix(90,270,open);for(const [e,turn] of [[cover,''],[lining,' rotateY(180deg)']])at3(e,800-BOOK_W/2,F-6+6*open,0,`rotateX(${a}deg)${turn}`);
 if(open<1){const at=end?10:t;if(at!==titled){titled=at;title(at)}}   // on the way out the title is simply there
 /* nothing rises until the cover is flat; lying down, a piece is foreshortened so it never reaches past the page */
 for(const c of list){const d=c.depth,u=rise(c),up=still?1:u<=0?0:spr(u),lie=90*(1-up),y=mix(Y0,F-c.low*C,g),z=Z[d]*g,
   tall=(c.low-c.top)*C,room=c.cast?Z[d]-Z[d-1]-12:Z[d]+P-50,   // a bowing figure folds down without passing through the piece behind
   sy=Math.min(1,room/Math.max(1,tall*Math.sin(lie*Math.PI/180)));
  c.card.style.display=c.shade.style.display=c.tab.style.display=u>0||still?'':'none';
  at3(c.card,800-PW*C/2+c.x0*C,y+c.y0*C,z+c.n*.4,`rotateX(${lie}deg) scaleY(${sy})`);
  at3(c.tab,800-PW*C/2+c.l*C,y+c.low*C-1,z,'rotateX(90deg)');c.tab.style.opacity=clamp(u*3)*clamp(1-(flat-.6)*2.5);
  at3(c.shade,800-PW*C/2+c.x0*C,y+c.y0*C+2*g,z,`rotateX(90deg) skewX(-14deg) scaleY(${Math.min(mix(.6,.22,clamp(up)),room/Math.max(1,tall))})`);c.shade.style.opacity=.42*g*clamp(u*2)}
 return {push,fit,fill,zoom,ty}}
/* leaving the pop-up: let the pieces' memory go while the book is being read */
function clear(){if(root.hidden&&!cv.style.transform)return;cv.style.transform='';root.style.transform=root.style.opacity='';dim('');drop(cards);drop(endCards);light.width=light.height=0}
const dim=f=>{for(const e of [pages,cover,lining])if(e.style.filter!==f)e.style.filter=f};
/* the way in */
function show(t){if(!root)return;if(t===null){clear();root.hidden=true;return}
 root.hidden=false;root.style.transform='';dim('');drop(endCards);
 layout();if(W!==stormW)drop(cards);if(!cards.length)cards=mount(cutPieces());   // new screen shape, or back for another reading
 fx(-1);
 const {push,fit,fill,zoom,ty}=pose(t,cards,false,c=>clamp(t-5-c.depth*.34));
 /* the page underneath is held to the same framing while it shows through, so the two never slip */
 const ratio=fit*zoom*C/fill;cv.style.transform=push<1?`translate(${across()*fill*(push-ratio)}px,${ty}px) scale(${ratio})`:'';
 /* then the real page, underneath, shows through (a plain fade: a shaped mask over 3D costs a phone too much) */
 root.style.opacity=1-slow(clamp((t-13.2)/2))}
/* the way out, e seconds after the lamp is out */
function showEnd(e){if(!root)return;layout();drop(cards);if(W!==endW||!endCards.length)buildEnd();root.hidden=false;cv.style.transform=root.style.transform='';
 root.style.opacity=slow(clamp((e-.3)/(LIGHTS-.3)));   // out of the black, the lights come up on the book
 const all=e>=PEAK,t=e<FOLDAT?8.4:Math.max(3.6,8.4-(e-FOLDAT)*4.8/(LENGTH-FOLDAT));
 const v=e-BOW;bowTo(Math.round((ease(bell(v,.2,.65,1,1.45))+ease(bell(v,1.7,2.15,2.5,2.95)))*30)/30);
 pose(t,endCards,true,c=>all?clamp(t-5-c.depth*.34):c.cast&&c.cast[0]===mek?clamp((e-RISE)/1.1):0);
 /* dim until the crystal wakes; then black lacquer and gold; then, out of the blaze, full light */
 const gold=all?0:slow(clamp((e-GOLD)/1));
 dim(all?'':`brightness(${mix(.34,.16,gold)}) sepia(${.35+.65*gold}) saturate(${1+2*gold})`);
 for(const c of endCards)if(all&&c.card.style.filter)c.card.style.filter='';
 for(const c of endCards)if(c.cast&&c.cast[0]===mek&&!all){c.card.style.filter=gold>0?`brightness(${mix(.5,1.15,gold)}) sepia(${gold}) saturate(${1+2.5*gold}) drop-shadow(0 0 ${14*gold*U}px #ffc040)`:'brightness(.5)';}
 for(const c of endCards)if(c.cast&&c.cast[0]===mek)at3(mark,800-PW*C/2+gem.x*C,mix(Y0,F-c.low*C,1)+gem.y*C,Z[c.depth]+2);   // the light comes from her crystal
 fx(e)}
return {build,show,showEnd,END,LENGTH,REVEAL:13}})();
const cv=$('c');let X=cv.getContext('2d');
const img={};
const load=(n,src)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{img[n]=i;ok()};i.onerror=no;i.src=src});
const H=900;let W=1600,V={s:1,x:0,y:0};
/* A phone app can put its own bar above the page, so the tale sits low on the screen. Leave some room
   underneath to even it up, but never so much that the scene stops filling the width. */
function foot(){const gap=Math.min(screen.width,screen.height)-innerHeight;if(side)return 0;
 return matchMedia('(pointer:coarse)').matches&&innerWidth>innerHeight&&gap>40&&gap<130?Math.round(Math.max(0,Math.min(gap*.65,innerHeight-innerWidth*900/2500))):0}
function size(){measure();const d=Math.min(2,devicePixelRatio||1),f=foot();VH-=f;host.style.setProperty('--foot',f+'px');cv.width=VW*d;cv.height=VH*d;
 W=Math.max(1600,Math.min(2500,H*cv.width/cv.height));V.s=Math.min(cv.width/W,cv.height/H);V.x=(cv.width-W*V.s)/2;V.y=(cv.height-H*V.s)/2}
let drawn=0;   // counts frames, to know which puppets are on the picture now
let popM=null;   // a pop-up piece standing up
const view=()=>{const m=new DOMMatrix().translate(V.x,V.y).scale(V.s);return popM?m.multiply(popM):m};

/* ---------- puppets: card pieces on split pins ---------- */
class Puppet{
 /* rig rows: [name, parent, image, pivot in the piece, where that pin sits, scale, turn, swing limit] */
 constructor(rig,order,opt={}){this.p={};this.order=order;this.opt=opt;this.base=new DOMMatrix();
  for(const [n,parent,im,pivot,at,s,rot,lim] of rig)this.p[n]={n,parent,im,pivot,at,s,rot,lim,a:0,v:0,goal:0};
  const m=(q)=>new DOMMatrix().translate(...q.at).rotate(q.rot*180/Math.PI).scale(q.s).translate(-q.pivot[0],-q.pivot[1]);
  for(const p of Object.values(this.p))if(p.parent){const q=this.p[p.parent],l=m(q).inverse().transformPoint({x:p.at[0],y:p.at[1]});p.joint=[l.x,l.y];p.rel=p.rot-q.rot;p.srel=p.s/q.s}}
 matrices(){const M={};for(const p of Object.values(this.p)){const turn=(p.goal+p.a)*180/Math.PI;
   M[p.n]=p.parent?M[p.parent].translate(...p.joint).rotate(p.rel*180/Math.PI+turn).scale(p.srel).translate(-p.pivot[0],-p.pivot[1])
    :this.base.translate(...p.at).rotate(p.rot*180/Math.PI+turn).scale(p.s).translate(-p.pivot[0],-p.pivot[1])}
  if(this.fold)this.bend(M);return M}
 /* a bow towards the reader: the top half shortens from the waist, and the head and arms come down with it */
 waist(){const b=this.p.body,i=img[b.im],y=b.pivot[1];return y+(i.height-y)*(this.opt.waist??.45)}
 bend(M){const c=1-.45*this.fold,root=this.p.torso?'torso':'body',piece=this.p[root];
  const w=root==='torso'?M.torso.transformPoint({x:piece.pivot[0],y:piece.pivot[1]}):M.body.transformPoint({x:piece.pivot[0],y:this.waist()});
  const F=new DOMMatrix().translate(w.x,w.y).scale(1,c).translate(-w.x,-w.y);
  for(const n in this.p){const p=this.p[n];if(n===root||n==='hips'||/thigh|shin/.test(n))continue;
   let q=p;while(q.parent&&q.parent!==root)q=this.p[q.parent];   // the limb this piece hangs from
   const j=M[q.n].transformPoint({x:q.pivot[0],y:q.pivot[1]}),dy=F.transformPoint(j).y-j.y;
   let m=new DOMMatrix().translate(0,dy).multiply(M[n]);
   if(n==='head'){const h=M[n].transformPoint({x:p.pivot[0],y:p.pivot[1]}),g=1+.1*this.fold;m=new DOMMatrix().translate(h.x,h.y+dy+14*this.fold*Math.hypot(M[n].a,M[n].b)).scale(g,g*(1-.14*this.fold)).translate(-h.x,-h.y).multiply(M[n])}
   M[n]=m}
  if(root==='torso')M.torso=F.multiply(M.torso);else this.folded=F}
 tick(dt){for(const p of Object.values(this.p)){if(drag&&drag.p===p)continue;p.v+=(-70*p.a-4.2*p.v)*dt;p.a=Math.max(-3,Math.min(3,p.a+p.v*dt))}}
 /* a posed step: four small jumps to the new angles, then a loose swing on the pin */
 pose(to){this.to=to;if(still){for(const n in this.p)this.p[n].goal=(to[n]||0)*Math.PI/180;return}
  const from={};for(const n in this.p)from[n]=this.p[n].goal;const id=this.step=(this.step||0)+1;
  [1,2,3,4].forEach(s=>setTimeout(()=>{if(this.step!==id)return;for(const n in this.p){const t=(to[n]||0)*Math.PI/180;this.p[n].goal=from[n]+(t-from[n])*s/4;if(s===4)this.p[n].v+=(t-from[n])*(this.opt.kick??1.9)}},s*110))}
 draw(shadow=true,C=X,withPins=true){const M=this.matrices(),V0=view();if(C===X)this.seen=drawn;
  const piece=(n,clip)=>{C.save();C.setTransform(V0.multiply(M[n]));if(clip instanceof Path2D)C.clip(clip);else if(clip){C.beginPath();clip.forEach(([x,y],i)=>C[i?'lineTo':'moveTo'](x,y));C.clip()}
   if(shadow){C.shadowColor='rgba(41,37,30,.42)';C.shadowBlur=7*V.s;C.shadowOffsetX=6*V.s;C.shadowOffsetY=8*V.s}
   const i=img[this.p[n].im];if(!(this.fold&&n==='body')){C.drawImage(i,0,0);C.restore();return}
   const y=this.waist();C.save();C.beginPath();C.rect(-50,y,i.width+100,i.height);C.clip();C.drawImage(i,0,0);C.restore();
   C.setTransform(V0.multiply(this.folded.multiply(M[n])));C.beginPath();C.rect(-50,-50,i.width+100,y+52);C.clip();C.drawImage(i,0,0);C.restore()};
  let order=this.order;if(this.fold>.15){const h=order.find(o=>[].concat(o)[0]==='head'),rest=order.filter(o=>o!==h),at=rest.findLastIndex(o=>/^(body|torso)$/.test([].concat(o)[0]));order=[...rest.slice(0,at+1),h,...rest.slice(at+1)]}
  for(const o of order){const [n,clip,pins]=[].concat(o);if(n)piece(n,clip);
   for(const k of (withPins&&pins)||[]){const q=M[k].transformPoint({x:this.p[k].pivot[0],y:this.p[k].pivot[1]}),r=15*Math.hypot(M[k].a,M[k].b)*(this.opt.pin||1);
    C.save();C.setTransform(V0);C.shadowColor='rgba(41,37,30,.6)';C.shadowBlur=3*V.s;C.shadowOffsetX=2*V.s;C.shadowOffsetY=3*V.s;C.drawImage(img.pin,q.x-r,q.y-r,2*r,2*r);C.restore()}}}
 point(n,x,y){return this.matrices()[n].transformPoint({x,y})}
}
const probe=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),alpha={};
function solid(im,u,v){let a=alpha[im];if(!a){const i=img[im];probe.canvas.width=i.width;probe.canvas.height=i.height;probe.drawImage(i,0,0);a=alpha[im]=probe.getImageData(0,0,i.width,i.height)}
 u=Math.round(u);v=Math.round(v);return u>=0&&v>=0&&u<a.width&&v<a.height&&a.data[(v*a.width+u)*4+3]>80}

/* Mekhala: pivots and tips measured on her parts sheet (shown 2000 wide) */
function mekhala(){
 const K=SHEET_W/2000;
 const R=[['hips',null,[1210,200],[455,600],.74,0,.25],['torso','hips',[775,470],[450,592],.72,0,.35],['head','torso',[356,472],[447,372],.72,.02,.5],
  ['upperA','torso',[342,665],[352,437],.72,[[342,862],[305,567]],2.6],['foreA','upperA',[780,630],[305,567],.68,[[740,905],[132,645]],2.2],
  ['upperB','torso',[1222,668],[516,431],.72,[[1222,862],[623,503]],2.6],['foreB','upperB',[1648,598],[623,503],.68,[[1655,885],[728,340]],2.2],
  ['thighA','hips',[342,1085],[398,668],.74,[[342,1320],[415,865]],1.1],['shinA','thighA',[762,1090],[415,865],.74,[[762,1330],[345,1060]],1.4],
  ['thighB','hips',[1220,1085],[478,668],.74,[[1220,1320],[535,852]],1.1],['shinB','thighB',[1645,1090],[535,852],.74,[[1645,1330],[552,1060]],1.4]];
 const local=(n,x,y)=>[x*K-PIECES[n].x,y*K-PIECES[n].y];
 const rig=R.map(([n,par,pv,at,s,turn,lim])=>{const rot=Array.isArray(turn)?Math.atan2(turn[1][1]-at[1],turn[1][0]-at[0])-Math.atan2(turn[0][1]-pv[1],turn[0][0]-pv[0]):turn;
  return [n,par,'m_'+n,local(n,...pv),at,s,rot,lim]});
 const poly=(n,a)=>a.map(([x,y])=>local(n,x,y));
 return new Puppet(rig,[['hips'],['thighB'],['shinB',null,['thighB','shinB']],['thighA'],['shinA',null,['thighA','shinA']],
  ['hips',poly('hips',[[1095,150],[1330,150],[1310,235],[1300,300],[1300,495],[1195,495],[1200,300],[1180,235],[1095,230]]),['hips']],
  ['head'],['torso',poly('torso',[[600,225],[735,225],[745,208],[810,208],[820,225],[950,225],[950,520],[600,520]]),['head']],
  ['upperA'],['foreA',null,['upperA','foreA']],['upperB'],['foreB',null,['upperB','foreB']]]);
}
/* The head goes behind the body, and the body's bare neck stub is cut off, so the head's neck tucks into the collar.
   The arm is one picture drawn twice, cut at the elbow, with a round overlap for the pin. */
function seated(who,x,y,s,o){
 const at=(from,to,origin)=>[origin[0]+(to[0]-from[0])*s,origin[1]+(to[1]-from[1])*s];
 const sh=at(o.neck,o.sh,[x,y]),el=at(o.arm,o.elbow,sh);
 const pu=new Puppet([['body',null,who+'Body',o.neck,[x,y],s,0,.08],['head','body',who+'Head',o.headPin,at(o.neck,o.seat,[x,y]),s*.9,0,.3],
   ['upper','body',who+'Arm',o.arm,sh,s,(o.rest||[0])[0]*Math.PI/180,1.6],['fore','upper',who+'Arm',o.elbow,el,s,(o.rest||[0,0])[1]*Math.PI/180,2]],[],{pin:1,kick:.35});
 const ey=o.elbow[1],half=up=>{const p=new Path2D();p.rect(-20,up?-20:ey,260,up?ey+20:420);p.moveTo(o.elbow[0]+o.r,ey);p.arc(o.elbow[0],ey,o.r,0,7);return p};
 const collar=new Path2D();o.collar.forEach(([a,b],i)=>collar[i?'lineTo':'moveTo'](a,b));
 pu.order=[['head'],['body',collar],['upper',half(true)],['fore',half(false),['upper','fore']]];return pu}
let child,gran,mek;
const MEK_POSES=[{},{head:-6,torso:-4,upperB:-28,foreB:-22,upperA:24,foreA:30,thighB:-14,shinB:22},{head:5,torso:5,upperB:14,foreB:10,upperA:-22,foreA:-30,thighA:12,shinA:-10},
 {head:8,torso:8,upperB:38,foreB:34,upperA:40,foreA:-12,thighA:-10,shinA:24,thighB:-6,shinB:8},{head:-4,torso:-7,upperB:-14,foreB:18,upperA:-36,foreA:18,thighB:10}];

/* Ramasun and the farmers: pins measured on their sheets shown 2000 wide */
const onSheet=(n,x,y)=>[x*ART[n].f-ART[n].ox,y*ART[n].f-ART[n].oy];
function ramasun(){
 const R=[['hips',null,[1250,270],[450,730],0,.2],['torso','hips',[765,540],[450,750],0,.3],['head','torso',[370,560],[450,452],0,.4],
  ['upperA','torso',[547,703],[345,505],[[545,912],[195,455]],2.4],['foreA','upperA',[847,697],[195,455],[[825,945],[72,318]],2.2],
  ['axe','foreA',[1697,505],[72,318],.74,1.2],
  ['upperB','torso',[1140,709],[560,505],[[1148,912],[690,640]],2.4],['foreB','upperB',[1455,697],[690,640],[[1435,945],[790,795]],2.2],
  ['thighA','hips',[533,1100],[360,880],[[518,1350],[300,1085]],1],['shinA','thighA',[836,1105],[300,1085],[[840,1360],[290,1300]],1.3],
  ['thighB','hips',[1153,1105],[540,880],[[1138,1355],[610,1085]],1],['shinB','thighB',[1446,1105],[610,1085],[[1450,1365],[615,1300]],1.3]];
 const rig=R.map(([n,par,pv,at,turn,lim])=>{const rot=Array.isArray(turn)?Math.atan2(turn[1][1]-at[1],turn[1][0]-at[0])-Math.atan2(turn[0][1]-pv[1],turn[0][0]-pv[0]):turn;
  return [n,par,'r_'+n,onSheet('r_'+n,...pv),at,.78,rot,lim]});
 return new Puppet(rig,[['upperB'],['foreB',null,['upperB','foreB']],['thighB'],['shinB',null,['thighB','shinB']],['thighA'],['shinA',null,['thighA','shinA']],
  ['hips',null,['hips']],['head'],['torso',null,['head']],['upperA'],['axe'],['foreA',null,['upperA','foreA']]],{pin:1,kick:1.2});
}
/* a standing farmer: head behind the body, one arm; the card tab on the arm is cut off */
function farmer(who,x,y,s,neck,headPin,sh,armSh,stubY,tabX){
 const k=ART[who+'Body'].f,at=p=>[x+(p[0]-neck[0])*k*s,y+(p[1]-neck[1])*k*s];
 const clip=(n,pts)=>{const c=new Path2D();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...onSheet(n,...p)));return c};
 return new Puppet([['body',null,who+'Body',onSheet(who+'Body',...neck),[x,y],s,0,.08],['head','body',who+'Head',onSheet(who+'Head',...headPin),at([neck[0],neck[1]+12]),s*.42,0,.3],
   ['arm','body',who+'Arm',onSheet(who+'Arm',...armSh),at(sh),s*.46,0,2.6]],
  [['head'],['body',clip(who+'Body',[[800,stubY-70],[968,stubY-70],[975,stubY],[1040,stubY],[1045,stubY-70],[1200,stubY-70],[1200,1400],[800,1400]])],
   ['arm',clip(who+'Arm',[[tabX,0],[1900,0],[1900,1400],[1450,1400],[1450,stubY+110],[tabX,stubY+110]]),['arm']]],{pin:1,kick:.5});
}
let ram,man,woman;

/* ---------- the words ---------- */
const STEP=2600;
/* each stop on the wall: where the words sit, how dark the storm is, and each line with what the puppets do */
const calm=()=>{for(const p of [child,gran,mek,ram,man,woman])p.pose({})};
const A=act=>({act});
const PAGES=[
 {at:'side',dark:0,lines:[A(),
   A(()=>{child.pose({upper:-36,fore:-22,head:-6});gran.pose({head:-3})}),
   A(()=>{child.pose({head:4});gran.pose({upper:14,fore:68,head:5})})]},
 {at:'side',dark:0,lines:[A(),
   A(()=>mek.pose(MEK_POSES[1])),
   A(),
   A(()=>mek.pose(MEK_POSES[1]))]},
 {at:'mid',dark:.18,lines:[A(()=>{ram.pose({head:-6});mek.pose(MEK_POSES[2])}),
   A(()=>ram.pose({head:-10,torso:-4})),
   A(()=>ram.pose({head:8,upperA:-14,upperB:-40}))]},
 {at:'mid',dark:.28,lines:[A(()=>{ram.pose({head:6,torso:-6,upperB:25,foreB:30});mek.pose({})}),
   A(()=>{mek.pose({head:12,torso:-7,upperB:26,foreB:-40,upperA:-18});ram.pose({head:-5})}),
   A(()=>ram.pose({head:14,torso:-10,upperA:18,foreA:14,upperB:-30}))]},
 {at:'mid',dark:.4,lines:[A(),
   A(),A(()=>leapNow())]},
 {at:'mid',dark:.48,lines:[A(()=>{mek.pose({upperB:-22,foreB:-8,head:-6});ram.pose({head:-6})}),
   A(()=>{mek.pose({upperB:-22,foreB:-8,head:-6});strike(1.1);lacqAt=T}),
   A(()=>ram.pose({upperB:-100,foreB:-105,head:14,torso:10})),
   A(()=>strike(.9))]},
 {at:'mid',dark:.55,lines:[A(()=>throwAxe()),
   A(()=>throwAxe()),
   A(()=>throwAxe()),
   A(()=>throwAxe()),
   A(()=>thunder(1,2.6))]},
 {at:'mid',dark:.45,rain:1,lines:[A(()=>{man.pose({head:-6});woman.pose({head:-6})}),
   A(()=>{man.pose({head:10});woman.pose({head:12})}),
   A(()=>{man.pose({arm:125,head:8});woman.pose({arm:105,head:6})})]},
 {at:'mid',dark:.14,lines:[A(()=>{ram.pose({head:12});mek.pose({})}),
   A(()=>ram.pose({head:8,upperA:-20,torso:-4})),
   A(()=>{mek.pose(MEK_POSES[3]);ram.pose({head:-6})})]},
 {at:'',dark:0,lines:[A(()=>{child.pose({upper:-36,fore:-22,head:-8});gran.pose({head:-3})}),
   A(()=>{child.pose({head:4});gran.pose({upper:14,fore:68,head:6})})]}];
PAGES.forEach((p,i)=>p.cam=i*STEP);
const NAMES={child:'Child',gran:'Grandma',mek:'Mekhala',ram:'Ramasun'};
PAGES.forEach((p,i)=>p.lines.forEach((l,n)=>{const [th,rom,en,ws]=o.book.pages[i][n];Object.assign(l,{who:NAMES[o.book.who[i][n]]||'',th,rom,en,ws})}));
let thrown=-1;
function strike(a){if(!still){flash=a;lastFlash=T}}   // lightning, without a sound
const FLIGHT=2.1,WIND=.6;
function throwAxe(){thrown=T;if(page===6)slice();ram.pose({upperA:24,foreA:18,torso:8});setTimeout(()=>{if(page===6)ram.pose({upperA:-42,foreA:-20,torso:-8,upperB:30})},still?0:WIND*1000-150);
 setTimeout(()=>{if(page===6&&T-thrown>=WIND+FLIGHT-.2)ram.pose({upperA:-6})},still?0:(WIND+FLIGHT)*1000);thunder(1,2.6)}
/* 0 to 1 while the axe is in the air, otherwise -1 */
const flight=()=>{if(thrown<0||page!==6)return -1;if(still)return .5;const u=(T-thrown-WIND)/FLIGHT;return u>=0&&u<1?u:-1}

/* ---------- sound: thunder made in code ---------- */
let AC,muted=false,ended=false;
function thunder(vol=1,len=2.4){if(muted||!AC)return;const n=AC.sampleRate*len|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;
 for(let i=0;i<n;i++){const t=i/AC.sampleRate;l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5*Math.min(1,t*12)*Math.exp(-t*1.7)*(.7+.3*Math.sin(t*23)*Math.sin(t*7.3))}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=420;g.gain.value=vol;s.connect(f).connect(g).connect(AC.destination);s.start()}

let rain;
function rainSound(v){if(!AC)return;if(!rain){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(Math.random()<.004?1:.25);
  const s=AC.createBufferSource(),f=AC.createBiquadFilter();rain=AC.createGain();rain.gain.value=0;s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.5;s.connect(f).connect(rain).connect(AC.destination);s.start()}
 rain.gain.setTargetAtTime(v*.04,   // a soft patter under the thunder
  AC.currentTime,.5)}

/* ---------- state ---------- */
let mode='wait',T=0,title=0,page=0,line=0,cam=0,walk=null,flash=0,lastFlash=-9,veil=0,danceT=0,dance=0,drag=null,heard={};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,clamp=t=>Math.max(0,Math.min(1,t));
const bell=(t,a,b,c,d)=>t<a||t>d?0:t<b?(t-a)/(b-a):t<c?1:1-(t-c)/(d-c);   // fade in, hold, fade out

/* piece, middle of the face and half-width of the circle (as parts of the picture), ring colour */
const FACES={Child:['childHead',.55,.55,.5,'#55563a'],Grandma:['granHead',.42,.55,.52,'#5b6f7c'],Mekhala:['m_head',.66,.64,.5,'#874d38'],Ramasun:['r_head',.34,.66,.5,'#3f5a33']};
function face(who){const c=$('face'),f=FACES[who];c.hidden=!f;$('words').classList.toggle('said',!!f);$('rom').style.color=f?f[4]:'';if(!f)return;
 const [n,fx,fy,fr,ink]=f,i=img[n],r=fr*i.width,g=c.getContext('2d');c.setAttribute('aria-label',who);g.clearRect(0,0,128,128);g.save();g.beginPath();g.arc(64,64,60,0,7);g.fillStyle='#fffaf0';g.fill();g.clip();
 g.drawImage(i,fx*i.width-r,fy*i.height-r,2*r,2*r,4,4,120,120);g.restore();g.beginPath();g.arc(64,64,60,0,7);g.lineWidth=7;g.strokeStyle=ink;g.stroke()}
/* each speaker gets the top corner on their own side of the picture; the narrator stays where the page puts it.
   Ramasun stands on the left on the chase and axe pages, and Mekhala on the right */
function corner(who){if(!who||page===1)return '';const swapped=page===4||page===6;
 return who==='Grandma'||(who==='Ramasun'&&!swapped)||(who==='Mekhala'&&swapped)?'right':'left'}
const BOX={Child:'paper',Grandma:'fan',Mekhala:'scroll',Ramasun:'slab'};   // the narrator's is a folding manuscript
/* the line as this reader sees it: Thai letters for words they can read, with each word a button for its meaning,
   and the Thai above the other words when that is switched on (the same rules as the other stories, src/76) */
function reading(l){const th=l.ws.split(' ');let j=0;const ps=parts([l.th,l.rom,l.en,l.ws]);
 /* a quote mark or full stop stays on the same line as its word */
 const stuck=ps.map((p,m)=>{if(!(m%2))return '';const pre=ps[m-1].match(/\S*$/)[0],post=ps[m+1].match(/^\S*/)[0];ps[m-1]=ps[m-1].slice(0,ps[m-1].length-pre.length);ps[m+1]=ps[m+1].slice(post.length);return [pre,post]});
 return ps.map((p,m)=>{if(!(m%2))return esc(p);const t=th[j++],key=l.rom.match(/\p{L}[\p{L}\p{M}-]*/gu)[j-1];
  const over=o.above()&&!inThai(t)?`<img src="${thaiPic(t).toDataURL()}" alt="">`:'';
  const [pre,post]=stuck[m];
  return `<span class="nb">${esc(pre)}<button class="w${inThai(t)?' th':''}" data-act="gloss" data-k="${esc(key)}" aria-expanded="false" aria-label="${esc(key)}">${over}<span${inThai(t)?' lang="th"':''}>${esc(p)}</span></button>${esc(post)}</span>`}).join('')}
function shut(){const box=$('taps'),out=box.querySelector('.gl'),had=!out.hidden;out.hidden=true;box.querySelector('.gx')?.remove();box.querySelectorAll('.w').forEach(w=>w.setAttribute('aria-expanded',false));return had}
/* just practising, a tap on a face has the computer voice read what that speaker says from here on */
function faceSays(l){const c=$('face'),ls=PAGES[page].lines;delete c.dataset.act;if(!o.solo||!l.who)return;let end=line+1;while(end<ls.length&&ls[end].who===l.who)end++;
 c.dataset.act='speak';c.dataset.t=ls.slice(line,end).map(x=>x.th).join(' ')}
const pageNo=()=>mode==='book'?page+1:mode==='end'?PAGES.length:0;
function words(){const l=PAGES[page].lines[line];const fresh=Boxes.leave(mode!=='book'||walk?'':page+'.'+line);$('words').hidden=mode!=='book'||!!walk;$('words').className=corner(l.who)||PAGES[page].at;$('words').dataset.k=BOX[l.who]||'ms';
 shut();face(l.who);faceSays(l);Object.assign($('taps').dataset,{th:l.th,rom:l.rom,en:l.en});$('rom').innerHTML=reading(l);$('en').textContent=l.en;$('en').hidden=!o.english();
 o.onPage(pageNo(),{first:mode!=='book'||(!page&&!line),walking:!!walk,ended:mode==='end'});
 if(!$('words').hidden)draw();   // so the faces are where this line will find them
 Boxes.fit();if(fresh)Boxes.enter()}
function speak(){const l=PAGES[page].lines[line];grownAt=T;wonderLine();(l.act||(()=>{}))();rainSound(mode==='book'?PAGES[page].rain||0:0);words()}
function go(to){const dir=Math.sign(to.page-page);page=to.page;line=to.line;
 if(dir)calm();if(dir&&!still){walk={from:cam,to:PAGES[page].cam,t:0};words();rainSound(PAGES[page].rain||0)}else{cam=PAGES[page].cam;speak()}}
function next(){if(mode!=='book'||walk)return;const p=PAGES[page];
 if(line<p.lines.length-1)go({page,line:line+1});else if(page<PAGES.length-1){go({page:page+1,line:0})}else{startEnd();words()}}
function back(){if(mode!=='book'||walk)return;if(line)go({page,line:line-1});else if(page)go({page:page-1,line:PAGES[page-1].lines.length-1})}
function begin(){resetWonder();ended=false;o.onEnd(false);mode='title';title=still?8:0;page=line=0;cam=0;walk=null;heard={};calm();rainSound(0);thrown=-1;dance=0;danceT=0;words();$('start').hidden=true}
/* to the start of a stop, without the opening: where the reader left off */
function jump(p,l=0){resetWonder();ended=false;o.onEnd(false);mode='book';page=p;line=l;cam=PAGES[p].cam;veil=0;walk=null;night=nightFor(p,l);$('start').hidden=true;speak()}
function enter(){mode='book';veil=0;farNext=T+.8;speak();thunder(1,2.6)}   // what the child asks about

/* ---------- the wall ---------- */
let groundFill;
function prop(n,x,bottom,h,turn=0){const i=img[n],w=h*i.width/i.height;X.save();X.translate(x+w/2,bottom);X.rotate(turn);
 X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=9*V.s;X.shadowOffsetX=7*V.s;X.shadowOffsetY=7*V.s;X.drawImage(i,-w/2,-h,w,h);X.restore();return w}
const layer=p=>{X.setTransform(view());X.translate(-cam*p,0)};
function cloud(x,y,s){ /* tan backing card, with a pale layer glued on top and curls drawn on it */
 const shape=(k,dy0)=>{X.beginPath();for(const [dx,dy,r] of [[-105,8,48],[-42,-18,70],[38,-8,62],[108,12,44]]){X.moveTo(x+(dx*k+r*k)*s,y+(dy*k+dy0)*s);X.arc(x+dx*k*s,y+(dy*k+dy0)*s,r*k*s,0,7)}X.rect(x-115*k*s,y+(6*k+dy0)*s,230*k*s,50*k*s)};
 const card=(k,dy0,fill,blur,off)=>{X.save();X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=blur*V.s;X.shadowOffsetX=off*.7*V.s;X.shadowOffsetY=off*V.s;shape(k,dy0);X.fillStyle=fill;X.fill();
  X.shadowColor='transparent';X.clip();X.globalCompositeOperation='multiply';X.globalAlpha=.45;X.drawImage(img.sky,0,0,700,500,x-170*s,y-100*s,340*s,170*s);X.restore()};
 card(1,0,'#c9ac74',14,12);card(.8,4,'#e9e3cc',6,6);
 X.save();X.strokeStyle='#6f8290';X.lineWidth=4*s;X.lineCap='round';
 for(const [cx,cy,r,d] of [[-40,-6,30,1],[34,2,25,-1],[-84,18,18,1],[82,20,17,-1]]){X.beginPath();for(let i=0;i<=40;i++){const t=i/40,a=Math.PI+d*t*9,q=r*(1-t*.75);X[i?'lineTo':'moveTo'](x+(cx+q*Math.cos(a))*s,y+(cy+q*Math.sin(a))*s)}X.stroke()}
 X.restore()}
function ground(slope){ /* a bank of torn card under the house */
 const left=slope?0:homeX();   // on a wide screen the bank still runs off the left edge
 X.beginPath();X.moveTo(slope?-45:-100-left,H);const top=[...(slope?[[-30,870],[5,790],[75,722],[140,700]]:[[-100-left,700],[80,682]]),[230,694],[420,678],[600,700],[780,712],[950,704],[1100,728],[1220,770],[1300,840],[1350,H]];
 top.forEach(([x,y],i)=>{X.lineTo(x,y);if(i<top.length-1){const [a,b]=top[i+1];for(let k=1;k<6;k++)X.lineTo(x+(a-x)*k/6,y+(b-y)*k/6+((k*37+i*11)%9-4))}});
 X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14*V.s;X.shadowOffsetY=-4*V.s;X.fillStyle='#8b6a43';X.fill();X.shadowColor='transparent';
 X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100-left,660,1450+left,300);X.restore()}
const put=(pu,x,y,sc,flip,anchor)=>{pu.base=new DOMMatrix().translate(x,y).scale(flip?-sc:sc,sc).translate(-450,-(anchor||640))};
const MEK_FEET=1115,RAM_FEET=1330;
/* sc is the screen position inside a stop; the camera and walking bob are added here */
let camX=0,bobY=0,stopX=0;
function actor(pu,x,y,sc,{flip=false,hide}={}){put(pu,stopX+x-camX,y+bobY,sc,flip,pu===ram?RAM_FEET:MEK_FEET);
 const order=pu.order;if(hide)pu.order=order.filter(o=>o[0]!==hide);pu.draw();pu.order=order}
function onCloud(pu,x,feet,sc,o){actor(pu,x,feet,sc,o);layer(1);X.translate(0,bobY);cloud(PAGES[o.i].cam+x,feet+62*sc/.6,2*sc)}
function flyingAxe(x,y,turn,h,side=1){ /* turned about the grip, so it leaves the hand and lands in it without a jump */const n='r_axe',i=img[n],w=h*i.width/i.height;X.save();X.translate(x,y);X.rotate(turn);X.scale(side,1);X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=8*V.s;X.shadowOffsetX=8*V.s;X.shadowOffsetY=10*V.s;const g=onSheet(n,1697,505);X.drawImage(i,-g[0]*w/i.width,-g[1]*h/i.height,w,h);X.restore()}
const bank=(x0)=>{layer(1);X.translate(x0,bobY);X.scale(W/1220,1);ground(true)};
/* on a screen wider than the pop-up book the house scene sits in the middle */
const homeX=()=>Math.max(0,(W-1950)/2);
function village(x0,slope){x0+=homeX();layer(1);X.translate(x0,bobY);prop('banana',-30,710,400,still?0:Math.sin(T*.7)*.012);prop('bamboo',430,700,350,still?0:Math.sin(T*.9+1)*.014);prop('house',60,722,440);
  prop('palm',1010,760,470,still?0:Math.sin(T*.6)*.018);ground(slope);prop('jar',65,800,120);prop('shrub',1040,800,105);
  for(const p of [child,gran]){p.base=new DOMMatrix().translate(x0-camX,bobY);p.draw()}
  layer(1);X.translate(x0,bobY);prop('riceShort',-40,915,130);prop('riceTall',1110,915,230);prop('fence',130,915,110)}
/* the paddy: each line of the rain page unfolds the rice one age further */
let grownAt=0;
const PADDY=[[60,792],[250,762],[445,806],[640,750],[990,772],[1150,828],[1345,896],[1520,876]],FRONT=[[-10,935],[320,925],[1210,935],[1430,940]];
const riceStage=()=>page>7?2:page<7?-1:walk?(walk.from<walk.to?-1:2):line;   // -1 bare, 0 sprouts, 1 green, 2 golden
const AGES=[['rice0',92],['rice2',190],['rice3',225]];
function clump(st,x,y,k){if(st<0)return;
 x*=Math.max(1,W/1950);   // the paddy spreads across a wide screen
 const u=still||page!==7?9:T-grownAt-.25-rnd(k+60)*1.1-(st?0:2.2),p=clamp(u/.8),sway=still?0:Math.sin(T*1.5+k)*.028,big=.72+(y-750)/500;
 const draw=(s,q)=>{const [n,h]=AGES[s],im=img[n],hh=h*big,w=hh*im.width/im.height,cut=.48;
  X.save();X.translate(x+w/2,y);X.rotate(sway*(s?1:.3));X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=8*V.s;X.shadowOffsetX=X.shadowOffsetY=6*V.s;
  if(q>=1)X.drawImage(im,-w/2,-hh,w,hh);
  else{ /* folded card: the foot stands up first, then the top half flips over the crease */
   const a=ease(clamp(q/.55)),b=clamp((q-.4)/.6),c=b<.75?-.7+1.82*ease(b/.75):1.12-.12*(b-.75)/.25,hinge=-hh*(1-cut)*a;
   X.drawImage(im,0,im.height*cut,im.width,im.height*(1-cut),-w/2,hinge,w,hh*(1-cut)*a);
   if(q>.4){X.translate(0,hinge);X.scale(1,c);X.drawImage(im,0,0,im.width,im.height*cut,-w/2,-hh*cut,w,hh*cut)}}
  X.restore()};
 if(u<=0){if(st>0)draw(st-1,1)}else draw(st,p)}
function water(st){if(st<0)return;const p=still||page!==7?1:clamp(((st>0?9:T-grownAt-2.2)-.3)/2.4);if(p<=0)return;
 X.save();X.globalAlpha=.55*p;X.fillStyle='#7d93a0';
 for(const [x,y,rx] of [[170,800,230],[520,848,300],[1000,812,250],[1390,890,260],[760,900,330],[120,900,240]]){X.beginPath();X.ellipse(x,y,rx*(.3+.7*p),rx*.11*p,0,0,7);X.fill()}
 X.strokeStyle='#dbe8ee';X.lineWidth=2;for(let k=0;k<26;k++){const t=(still?0:T*.6)+rnd(k),f=t-Math.floor(t);X.globalAlpha=p*.5*(1-f);X.beginPath();X.ellipse(rnd(k+4)*1500,790+rnd(k+9)*110,6+f*24,2+f*6,0,0,7);X.stroke()}
 X.restore()}
function frog(t,n,x,y,h,at,turn=0,flip=1){const p=clamp((t-at)/.35);if(p<=0)return;const im=img[n],w=h*im.width/im.height,pop=p<.7?p/.7*1.18:1.18-.18*(p-.7)/.3;
 X.save();X.translate(x,y);X.rotate(turn);X.scale(flip*pop,pop*(1+(still?0:.03*Math.sin(T*5+x))));X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=6*V.s;X.shadowOffsetX=X.shadowOffsetY=4*V.s;X.drawImage(im,-w/2,-h,w,h);X.restore()}
const frogTime=()=>still||page!==7?9:T-grownAt;
/* one frog jumps there and back, turning round between jumps. Drawn before the farmers, so it passes behind them */
function leaper(st){if(st<2)return;const t=frogTime(),A=740,B=1110,y=900,c=still?0:Math.max(0,t-2.6)%4,half=c<2?0:1,u=(c-half*2)/1.1,dir=half?-1:1;
 if(t>2.6&&!still&&u<1)frog(t,'frogLeap',(half?B:A)+dir*(B-A)*u,y-200*Math.sin(Math.PI*u),100,0,dir*(u-.5)*.9,dir);
 else{const turned=c-half*2>1.65;frog(t,'frogSit',(half?A:B)-(still||t<=2.6?B-A:0),y,88,2,0,still||t<=2.6?1:turned?-dir:dir)}}
function frogs(st){if(st<2)return;const t=frogTime();
 frog(t,'lily',400,898,120,.4);frog(t,'frogSit',345,892,96,.9);frog(t,'frogFront',1300,884,104,1.5);frog(t,'frogSit',1500,900,84,2.1,0,-1)}
const float=k=>still?0:Math.sin(T*1.3+k)*10;
const STOPS=[
 (x0)=>village(x0),
 (x0,i)=>{const mx=W*.58,y=425+float(0);layer(1);cloud(x0+mx-470,190,.7);cloud(x0+mx+420,380,.9);if(i===page)drawPuffs();onCloud(mek,mx,y+(MEK_FEET-640)*.6,.6,{i})},
 (x0,i)=>{layer(1);cloud(x0+W*.5,300,.6);arrive(x0);if(i===page)drawPuffs();onCloud(mek,W*.13,660+float(0),.42,{i});
   layer(1);X.translate(0,bobY);cloud(x0+W*.735,872,1.4);cloud(x0+W*.9,935,1.3)},
 (x0,i)=>{layer(1);onCloud(mek,W*.17,700+float(0),.48,{i});onCloud(ram,W*.82,790+float(2),.46,{i})},
 (x0,i)=>{layer(1);cloud(x0+W*.08,800,1);
   onCloud(ram,W*.17,780+float(2),.45,{i,flip:true});chase(x0,i)},
 (x0,i)=>{onCloud(mek,W*.16,710+float(0),.5,{i});onCloud(ram,W*.83,790+float(2),.46,{i})},
 (x0,i)=>{const u=i===page?flight():-1;drawCuts(x0);onCloud(ram,W*.16,785+float(2),.46,{i,flip:true,hide:u>=0?'axe':undefined});
   onCloud(mek,W*.85,690+float(0),.42,{i});
   if(u>=0){const g=onSheet('r_axe',1697,505),h=ram.point('axe',...g),up=ram.point('axe',g[0],g[1]-200),M=ram.matrices().axe,side=M.a*M.d-M.b*M.c<0?-1:1,ang=Math.atan2(up.x-h.x,h.y-up.y),hx=h.x+cam,hy=h.y,
       tx=x0+W*.9,ty=250,k=Math.sin(Math.PI*u),size=img.r_axe.height*.78*.46;
     layer(1);flyingAxe(hx+(tx-hx)*k,hy+(ty-hy)*k-150*Math.sin(2*Math.PI*u),ang+side*u*Math.PI*8,size,side)}},
 (x0,i)=>{actor(mek,W*.88,390+float(0),.26,{});layer(1);cloud(x0+W*.88,405,.6);bank(x0);layer(1);X.translate(x0,bobY);
   const st=riceStage(),dx=homeX();X.translate(dx,0);water(st);X.translate(-dx,0);
   PADDY.forEach(([x,y],k)=>clump(st,x,y,k));X.translate(dx,0);leaper(st);
   for(const p of [man,woman]){p.base=new DOMMatrix().translate(x0+dx-camX,bobY);p.draw()}
   layer(1);X.translate(x0,bobY);FRONT.forEach(([x,y],k)=>clump(st,x,y,k+20));X.translate(dx,0);frogs(st)},
 (x0,i)=>{onCloud(mek,W*.14,600+float(0),.4,{i});layer(1);X.translate(x0+W-1350,bobY);ground(true);prop('rockTall',330,790,300);prop('rockSmall',520,815,120);prop('shrub',760,795,110);actor(ram,W*.83,825,.44);layer(1);X.translate(x0,bobY);prop('riceShort',W*.5,930,130)},
 (x0)=>village(x0,true)];
/* page 1: a storm far out to sea: small clouds layered high up, fine fast rain and a soft flicker */
let farAt=-9,farNext=1.5;
const rnd=k=>{const v=Math.sin(k*127.1+31.7)*43758.5453;return v-Math.floor(v)};   // the same scatter every frame
function farStorm(){
 const x=Math.min(W,1950)-330+homeX(),y=255,q=Math.max(0,1-Math.max(0,cam)/(STEP*.8)),   // shrinks away as the reader walks on
      u=T-farAt,a=still||u<0||u>1.5?0:Math.sin(Math.PI*u/1.5);
 layer(.45);
 /* each drop has its own speed, slant, length and start, and takes a new place across every time it falls */
 X.save();X.lineCap='round';
 for(let k=0;k<170;k++){const top=y+25+rnd(k)*55,drop=190+rnd(k+9)*80,t=(still?0:T*(1.5+rnd(k+3)*1.1))+rnd(k+5),n=Math.floor(t),f=t-n,
   px=x-250+rnd(k+n*13.7)*520-f*(14+rnd(k+7)*22),py=top+f*drop,len=6+rnd(k+2)*8;
  X.strokeStyle=`rgba(58,72,98,${(.35+rnd(k+4)*.45)*Math.min(1,(1-f)*3)*q*q})`;X.lineWidth=1+rnd(k+6)*.9;X.beginPath();X.moveTo(px,py);X.lineTo(px-len*.22,py+len);X.stroke()}
 X.restore();
 const cloudlet=(cx,cy,s,fill,tex,lit)=>{s*=q;const path=()=>{X.beginPath();for(const [dx,dy,q] of [[-92,20,34],[-48,-4,48],[8,-18,58],[62,2,44],[104,22,30],[-40,28,34],[22,30,36],[70,30,28]]){X.moveTo(cx+(dx+q)*s,cy+dy*s);X.arc(cx+dx*s,cy+dy*s,q*s,0,7)}};
  X.save();X.shadowColor='rgba(41,37,30,.38)';X.shadowBlur=8*V.s;X.shadowOffsetX=4*V.s;X.shadowOffsetY=7*V.s;path();X.fillStyle=fill;X.fill();X.shadowColor='transparent';X.clip();
  X.globalCompositeOperation='multiply';X.globalAlpha=.55;X.drawImage(img.sky,img.sky.width*tex,0,img.sky.width*.2,img.sky.height,cx-140*s,cy-90*s,290*s,165*s);
  if(lit>0){X.globalCompositeOperation='screen';X.globalAlpha=lit*.85;const g=X.createRadialGradient(cx,cy,4,cx,cy,140*s);g.addColorStop(0,'#fff3c4');g.addColorStop(1,'rgba(255,243,196,0)');X.fillStyle=g;X.fillRect(cx-140*s,cy-90*s,290*s,165*s)}
  X.restore()};
 const sway=k=>still?0:Math.sin(T*.35+k)*7;
 /* back row pale, front row dark */
 cloudlet(x-175+sway(0),y-28,.72,'#a3a4a8',.55,a*.3); cloudlet(x+50+sway(1),y-55,.8,'#999ba2',.7,a*.4); cloudlet(x+235+sway(2),y-20,.68,'#a3a4a8',.62,0);
 cloudlet(x-80+sway(3),y+2,.9,'#7b7f8c',.66,a*.7); cloudlet(x+145+sway(4),y+6,.86,'#747887',.75,a*.5);
 cloudlet(x-200+sway(5),y+38,.6,'#636879',.6,0); cloudlet(x+35+sway(6),y+34,.94,'#575c6d',.8,a); cloudlet(x+230+sway(7),y+40,.62,'#636879',.72,0);
 if(a>0&&cam<STEP*.25)shapes(x,y,a*q);
 if(a>.25){X.save();X.globalAlpha=a*q*q;X.strokeStyle='#fff6cf';X.shadowColor='#fff0a8';X.shadowBlur=14*V.s;X.lineWidth=4;X.lineJoin='round';X.beginPath();
  [[38,66],[18,104],[38,108],[12,152],[26,154],[8,190]].forEach(([dx,dy],i)=>X[i?'lineTo':'moveTo'](x+dx,y+dy));X.stroke();X.restore()}}
/* in the far flash, two tiny figures can be seen fighting inside the cloud */
const dim=document.createElement('canvas');
function shapes(x,y,a){const g=dim.getContext('2d');if(dim.width!==cv.width||dim.height!==cv.height){dim.width=cv.width;dim.height=cv.height}
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,dim.width,dim.height);
 put(mek,x-105-cam*.45,y+88,.17,false,MEK_FEET);mek.draw(false,g,false);put(ram,x+110-cam*.45,y+96,.14,false,RAM_FEET);ram.draw(false,g,false);
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#17131a';g.fillRect(0,0,dim.width,dim.height);
 X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=Math.min(1,a*1.3);X.drawImage(dim,0,0);X.restore()}

/* lightning: for a moment the whole wall is gold leaf on black lacquer */
let lacqAt=-9;
const lay1=document.createElement('canvas'),lay2=document.createElement('canvas'),lay3=document.createElement('canvas'),lay4=document.createElement('canvas'),lay5=document.createElement('canvas');
/* the black ground: comes in behind the white flash, holds, and fades */
function gilded(){const u=T-lacqAt;return still||u<.1||u>4.8?0:u<.3?(u-.1)/.2:u<3.9?1:(4.8-u)/.9}
function lacquer(k,seen){
 const u=T-lacqAt,w=cv.width,hh=cv.height;
 for(const c of [lay1,lay2,lay3,lay5])if(c.width!==w||c.height!==hh){c.width=w;c.height=hh}
 if(lay4.width!==w>>3){lay4.width=w>>3;lay4.height=hh>>3}
 /* the scene without its sky */
 const main=X,g=lay1.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,hh);
 X=g;X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 scenery(0);for(const i of seen){stopX=PAGES[i].cam;STOPS[i](stopX,i)}X.restore();X=main;
 const ctx=c=>{const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);return q};
 const paint=(q,mode,fill)=>{q.globalCompositeOperation=mode;q.fillStyle=fill;q.fillRect(0,0,w,hh)};
 /* the same scene in gold */
 const h=ctx(lay2);h.drawImage(lay1,0,0);paint(h,'saturation','#777');
 const m=h.createLinearGradient(0,0,w,hh);[[0,'#96661a'],[.3,'#f2cf6a'],[.5,'#8a5c14'],[.72,'#e9bd52'],[1,'#704a10']].forEach(([a,c])=>m.addColorStop(a,c));
 paint(h,'multiply',m);h.globalCompositeOperation='destination-in';h.drawImage(lay1,0,0);
 /* every edge in it: what is left when the picture is taken from a copy of itself moved a little */
 const e=ctx(lay3),d=Math.max(2,Math.round(2.4*V.s));paint(e,'source-over','#000');e.drawImage(lay1,0,0);e.globalCompositeOperation='difference';e.drawImage(lay1,d,d);
 paint(e,'saturation','#777');e.globalCompositeOperation='lighter';e.drawImage(lay3,0,0);e.drawImage(lay3,0,0);paint(e,'multiply','#ffd66b');
 const glow=ctx(lay4);glow.drawImage(lay3,0,0,lay4.width,lay4.height);
 const blaze=u<.2?0:u<.55?(u-.2)/.35:u<1.7?1-.65*(u-.55)/1.15:.35,fill=clamp((u-.75)/.8);
 const add=(img2,a,...box)=>{if(a<=0)return;X.globalCompositeOperation='lighter';X.globalAlpha=Math.min(1,a);X.drawImage(img2,...(box.length?box:[0,0]));X.globalCompositeOperation='source-over';X.globalAlpha=1};
 X.save();X.setTransform(view());X.globalAlpha=k*.98;X.fillStyle='#0c0805';X.fillRect(0,0,W,H);
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=k*fill;X.drawImage(lay2,0,0);X.globalAlpha=1;
 /* light bursts from the crystal: turning rays and one spreading ring */
 const q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y),burst=k*bell(u,.2,.5,1.1,2.4);
 if(burst>0){X.setTransform(view());X.globalCompositeOperation='lighter';const rg=X.createRadialGradient(q.x,q.y,10,q.x,q.y,1100);rg.addColorStop(0,`rgba(255,240,180,${.75*burst})`);rg.addColorStop(.4,`rgba(240,180,60,${.25*burst})`);rg.addColorStop(1,'rgba(240,180,60,0)');X.fillStyle=rg;
  for(let i=0;i<22;i++){const an=i/22*6.283+u*.25,half=.025+.05*rnd(i+11);X.beginPath();X.moveTo(q.x,q.y);X.lineTo(q.x+1500*Math.cos(an-half),q.y+1500*Math.sin(an-half));X.lineTo(q.x+1500*Math.cos(an+half),q.y+1500*Math.sin(an+half));X.fill()}
  const ring=clamp((u-.25)/1.1);X.strokeStyle=`rgba(255,232,150,${(1-ring)*burst})`;X.lineWidth=30*(1-ring)+3;X.beginPath();X.arc(q.x,q.y,40+1100*ring,0,7);X.stroke();X.globalCompositeOperation='source-over'}
 /* the gold outlines: they blaze first, then stay as bright edges on the leaf */
 X.setTransform(1,0,0,1,0,0);add(lay3,k*(blaze*.75+.1));add(lay3,k*(blaze-.4)*1.5);const halo=.08+Math.max(0,blaze-.35)*1.5;add(lay4,k*halo,0,0,w,hh);add(lay4,k*halo*.8,-w*.004,-hh*.004,w*1.008,hh*1.008);
 /* metal catching the light: two bright bands sweep across the gold and its edges */
 const band=ctx(lay5);band.drawImage(lay2,0,0);band.globalAlpha=.8;band.drawImage(lay3,0,0);band.globalAlpha=1;band.globalCompositeOperation='source-in';
 const at=((u*.55)%1.5)-.25,sg=band.createLinearGradient(0,0,w,hh*.9),stop=(p,c)=>sg.addColorStop(clamp(p),c);
 stop(at-.09,'rgba(255,250,220,0)');stop(at,'rgba(255,250,220,1)');stop(at+.09,'rgba(255,250,220,0)');stop(at+.22,'rgba(255,240,190,0)');stop(at+.25,'rgba(255,240,190,.8)');stop(at+.28,'rgba(255,240,190,0)');
 band.fillStyle=sg;band.fillRect(0,0,w,hh);add(lay5,k*fill*.65);
 /* flecks of gold leaf in the black, star glints on crown, crystal, axe and spire, and the painter's double border */
 X.setTransform(view());X.fillStyle='#ffd978';for(let i=0;i<340;i++){X.globalAlpha=k*(.12+.7*rnd(i+3)*(.5+.5*Math.sin(T*6+i)));const r=1+rnd(i+7)*2.8;X.fillRect(rnd(i)*W,rnd(i+500)*H*.65,r,r)}
 const star=(x,y,r,i)=>{const a=k*Math.max(0,Math.sin(u*4.2+i*2.3))**3;if(a<=0||u<.5)return;X.save();X.globalCompositeOperation='lighter';X.globalAlpha=a;X.translate(x,y);X.fillStyle='#fff6cf';X.shadowColor='#ffd45a';X.shadowBlur=14*V.s;
  X.beginPath();for(let j=0;j<8;j++){const an=j*Math.PI/4,q2=j%2?r*.14:r*(j%4?.62:1);X.lineTo(q2*Math.cos(an),q2*Math.sin(an))}X.fill();X.restore()};
 const pt=(pu,n,fx,fy)=>{const im=img[pu.p[n].im];return pu.point(n,im.width*fx,im.height*fy)};
 [[q,46],[pt(mek,'head',.5,.08),34],[pt(ram,'head',.5,.08),34],[pt(ram,'axe',.25,.15),40],[pt(mek,'torso',.5,.2),22],[pt(ram,'torso',.5,.25),24]].forEach(([p,r],i)=>star(p.x,p.y,r,i));
 for(let i=0;i<9;i++)star(rnd(i+70)*W,H*(.66+.3*rnd(i+80)),14+rnd(i+90)*16,i+6);
 X.globalAlpha=k;X.strokeStyle='#e8b444';X.lineWidth=5;X.strokeRect(14,14,W-28,H-28);X.lineWidth=1.5;X.strokeRect(27,27,W-54,H-54);
 X.restore()}
function scenery(bob){
 const wob=k=>still?0:Math.sin(T*1.1+k)*6;
 layer(.45);for(let x=0;x<14000;x+=2000){prop('rockTall',x+1260,668,190);prop('spire',x+1310,505,150);prop('rockTall',x+2120,668,120)}
 layer(.6);X.translate(0,bob);const sw=390*img.sea.width/img.sea.height,sx=-60+wob(0)-(run%(2*sw));
 for(let k=Math.floor((cam*.6-sx)/sw)-1;sx+k*sw<cam*.6+W;k++){const odd=((k%2)+2)%2;X.save();X.translate(sx+k*sw+(odd?sw:0),H-372+wob(2));if(odd)X.scale(-1,1);X.drawImage(img.sea,0,0,sw+1,390);X.restore()}
 {const by=626+wob(1);X.save();X.beginPath();X.moveTo(1300,300);X.lineTo(1740,300);for(let x=1740;x>=1300;x-=10)X.lineTo(x,by-16+Math.sin(x*.07+(still?0:T*2))*5);X.clip();
  prop('boat',1390,by,190,still?0:Math.sin(T*.8)*.04);X.restore()}}
function weather(){ /* the storm darkens the wall as the chase goes on */
 const f=Math.max(0,Math.min(PAGES.length-1,cam/STEP)),i=Math.floor(f),j=Math.min(PAGES.length-1,i+1),mix=k=>(PAGES[i][k]||0)*(1-(f-i))+(PAGES[j][k]||0)*(f-i);
 return {dark:mix('dark'),rain:mix('rain')}}
/* rain in three depths. Every drop has its own place, speed, length and strength, and a new place each time it falls;
   gusts lean it more and less, and it splashes where it lands */
function drawRain(a){if(a<=0)return;X.setTransform(view());const t=still?0:T;
 const gust=.2+.07*Math.sin(t*.7)+.04*Math.sin(t*1.9+1);
 X.save();X.lineCap='round';
 /* count, speed (falls a second), shortest and longest, width, strength */
 [[240,.9,8,20,1.1,.4],[120,1.25,16,36,1.9,.6],[38,1.7,34,70,3,.5]].forEach(([count,speed,lo,hi,w,al],d)=>{
  for(let i=0;i<count*a;i++){const k=i+d*1000,u=t*speed*(.8+rnd(k)*.45)+rnd(k+.5),n=Math.floor(u),f=u-n,
    len=lo+rnd(k+n*3.3)*(hi-lo),lean=gust+(rnd(k+n*1.7)-.5)*.09,y=-80+f*(H+140),x=rnd(k+n*7.1)*(W+320)-80-lean*(y+80);
   const op=al*(.45+rnd(k+n*5.9)*.55)*Math.min(1,a*1.4);
   X.strokeStyle=`rgba(236,243,248,${op})`;X.lineWidth=w*(.7+rnd(k+2.2)*.6);X.beginPath();X.moveTo(x,y);X.lineTo(x-lean*len,y+len);X.stroke()}});
 /* splashes: a ring that opens and two drops thrown up */
 for(let i=0;i<70*a;i++){const u=t*(1.6+rnd(i+40)*1.4)+rnd(i+41),n=Math.floor(u),f=u-n;if(f>.55)continue;
  const x=rnd(i+n*9.3)*W,y=H*.72+rnd(i+n*4.9)*H*.27,s=(.5+rnd(i+n*2.3)*.8)*(y/H),p=f/.55;
  X.strokeStyle=X.fillStyle=`rgba(240,246,250,${(1-p)*.6*a})`;X.lineWidth=1.6;X.beginPath();X.ellipse(x,y,(3+p*15)*s,(1+p*4)*s,0,0,7);X.stroke();
  for(const dir of [-1,1]){X.beginPath();X.arc(x+dir*p*13*s,y-Math.sin(Math.PI*p)*14*s,1.8*s,0,7);X.fill()}}
 X.restore()}
function drawWall(){
 const bob=walk?Math.sin(walk.t*22)*4:0,wob=k=>still?0:Math.sin(T*1.1+k)*6,wx=weather();camX=cam;bobY=bob;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);
 X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 layer(.08);X.drawImage(img.sky,0,0,Math.max(3600,W+STEP*9*.08),H);
 if(cam<STEP*.8)farStorm();
 scenery(bob);
 if(wx.dark>0){X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=wx.dark;X.fillStyle='#4a5266';X.fillRect(0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
 /* draw the stops in view, the one being read last so touches find its puppets */
 const seen=PAGES.map((p,i)=>i).filter(i=>Math.abs(PAGES[i].cam-cam)<W+400).sort((a,b)=>(a===page)-(b===page));
 for(const i of seen){stopX=PAGES[i].cam;STOPS[i](stopX,i)}
 if(page===9&&mode==='book'){layer(1);X.translate(PAGES[9].cam,bobY);nightfall();layer(1);X.translate(PAGES[9].cam+homeX(),bobY);lamp(1)}else nightfall();
 const gold=gilded();if(gold>0)lacquer(gold,seen);
 drawRain(wx.rain*(1-gold)*rainRamp());spots();
 if(flash>0){const a=Math.min(1,flash),q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y);X.setTransform(view());X.globalCompositeOperation='screen';
  const g=X.createRadialGradient(q.x,q.y,0,q.x,q.y,1000);g.addColorStop(0,`rgba(255,252,225,${a})`);g.addColorStop(.15,`rgba(255,236,170,${.7*a})`);g.addColorStop(1,`rgba(255,236,170,${.1*a})`);X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over'}
 if(veil>0){X.setTransform(view());X.globalAlpha=veil;X.fillStyle='#f3e4b4';X.fillRect(0,0,W,H);X.globalAlpha=1}
 X.restore()}

/* ---------- time ---------- */
function tick(dt){T+=dt;
 if(mode==='book'&&page===0&&!still&&!walk&&T>farNext){farAt=T;farNext=T+5.5}flash=Math.max(0,flash-dt*1.6);veil=Math.max(0,veil-dt*1.1);
 for(const p of [child,gran,mek,ram,man,woman])p.tick(dt);
 Boxes.tick(dt);wonderTick(dt);
 if(mode==='title'){title+=dt;
  if(!still&&title>=Popup.REVEAL+2&&!heard.far){heard.far=1;farAt=T}
  if(!still&&title>=Popup.END)enter()}
 if(walk){walk.t+=dt/3.2;cam=walk.from+(walk.to-walk.from)*ease(clamp(walk.t));if(walk.t>=1){walk=null;speak()}}
 if(mode==='book'&&!still&&!drag&&!walk){danceT+=dt;
  if((page===1||page===2)&&danceT>2.1){danceT=0;dance=(dance+1)%MEK_POSES.length;mek.pose(MEK_POSES[dance]);puff()}
  if(page===4&&danceT>.55){danceT=0;dance^=1;mek.pose(dance?{thighA:-34,shinA:28,thighB:26,shinB:12,torso:7,upperA:30,foreA:10}:{thighA:24,shinA:8,thighB:-30,shinB:30,torso:4,upperA:-15,upperB:-12});
    ram.pose(dance?{thighA:34,shinA:-12,thighB:-28,shinB:-25,torso:-9,upperA:-16,upperB:-24}:{thighA:-24,shinA:-22,thighB:30,shinB:-10,torso:-6,upperA:8,upperB:22})}}}
function draw(){if(mode!=='end')Popup.show(mode==='title'?title:null);if(mode==='title')drawOpening(title);else if(mode==='book')drawWall();else if(mode==='end')drawEnd();else{X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height)}}

/* ---------- touch: flick a piece on its pin, or tap elsewhere to go on ---------- */
const world=e=>{const d=cv.width/cv.offsetWidth,[x,y]=local(e);return [(x*d-V.x)/V.s,(y*d-V.y)/V.s]};
const CAST=[['gran','child'],['mek'],['ram','mek'],['ram','mek'],['mek','ram'],['ram','mek'],['mek','ram'],['woman','man','mek'],['ram','mek'],['gran','child']];
function hit(x,y){const who={child,gran,mek,ram,man,woman};for(const pu of CAST[page].map(n=>who[n])){const M=pu.matrices();
  for(let i=pu.order.length-1;i>=0;i--){const n=[].concat(pu.order[i])[0];if(!n||n==='hips'||n==='body'||n==='torso'||!(n in pu.p))continue;const l=M[n].inverse().transformPoint({x,y});
   for(const [dx,dy] of [[0,0],[24,0],[-24,0],[0,24],[0,-24]])if(solid(pu.p[n].im,l.x+dx,l.y+dy))return {pu,p:pu.p[n],M,flip:M[n].a*M[n].d-M[n].b*M[n].c<0?-1:1}}}return null}
const ang=(h,x,y)=>{const q=h.M[h.p.n].transformPoint({x:h.p.pivot[0],y:h.p.pivot[1]});return Math.atan2(y-q.y,x-q.x)};
let down=null;
cv.addEventListener('pointerdown',e=>{if(mode==='end'){endT=Math.max(endT,SHUT);return}if(mode==='title'){if(still||title>.5)enter();return}if(mode!=='book'||walk)return;const [x,y]=world(e),h=hit(x,y);down={x:e.clientX,y:e.clientY};
 if(h){cv.setPointerCapture(e.pointerId);drag={...h,last:ang(h,x,y),t:performance.now()};h.p.v=0}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=world(e),p=drag.p,a=ang(drag,x,y),now=performance.now();let d=a-drag.last;d=Math.atan2(Math.sin(d),Math.cos(d))*drag.flip;
 const na=Math.max(-p.lim,Math.min(p.lim,p.a+d)),dt=Math.max(.008,(now-drag.t)/1000);p.v=p.v*.4+.6*(na-p.a)/dt;p.a=na;drag.last=a;drag.t=now;
 if(drag.pu===mek&&(p.n==='foreB'||p.n==='upperB')&&Math.abs(p.v)>7&&T-lastFlash>1.5){flash=still?0:1.1;lastFlash=T}});
cv.addEventListener('pointerup',e=>{o.onTap();const put=shut();   // a tap away from a meaning only puts it away
 if(drag){if(performance.now()-drag.t>90)drag.p.v=0;drag.p.v=Math.max(-18,Math.min(18,drag.p.v));drag=null}else if(down&&!put&&!Boxes.finish()&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<12)next();down=null});
cv.addEventListener('pointercancel',()=>{drag=null;down=null});
const sound=()=>{if(AC)return;try{AC=new AudioContext();AC.resume()}catch{}};
$('start').onclick=()=>{sound();o.onTap();o.at>0?jump(Math.min(o.at,PAGES.length)-1):begin()};
root.addEventListener('keydown',e=>{if(!ready||!$('start').hidden)return;if(e.key==='ArrowRight'){e.preventDefault();o.onTap();next()}if(e.key==='ArrowLeft'){e.preventDefault();o.onTap();back()}},{signal});
/* quiet while the Practise panel is open or a recording is running, so the thunder stays out of the microphone */
const hushed=()=>muted||!!document.querySelector('#sheet[open],[data-act=tale-rec].on');
let raf=0,dead=false,ready=false,quiet=false;
const job=Promise.all([...Object.entries(ART).map(([n,a])=>load(n,a.src)),...Object.entries(PIECES).map(([n,a])=>load(n==='pin'?'pin':'m_'+n,a.src)),
  ...['700 20px Charm','400 20px Mali','600 20px Mali','700 20px Mali','400 20px "Noto Sans Thai Looped"','600 20px "Noto Sans Thai Looped"'].map(f=>document.fonts.load(f,'aเ').catch(()=>{}))]).then(()=>{if(dead)return;
 child=seated('child',520,590,.52,{neck:[137,40],seat:[122,92],headPin:[130,305],sh:[108,108],arm:[75,35],elbow:[100,168],r:34,rest:[-14,-66],
  collar:[[372,70],[167,58],[147,70],[130,84],[106,66],[84,48],[-28,40],[-28,420],[372,420]]});
 gran=seated('gran',870,545,.56,{neck:[238,40],seat:[251,68],headPin:[142,305],sh:[335,95],arm:[85,40],elbow:[118,190],r:42,
  collar:[[-20,60],[205,48],[228,66],[255,76],[278,52],[295,38],[420,30],[420,460],[-20,460]]});
 mek=mekhala();ram=ramasun();
 man=farmer('man',600,600,1,[1005,115],[470,505],[1070,170],[1580,165],112,1540);woman=farmer('woman',900,630,1,[1008,745],[465,1135],[1072,795],[1590,785],740,1550);
 size();addEventListener('resize',size,{signal});document.addEventListener('fullscreenchange',()=>{size();Boxes.fit()},{signal});Popup.build();
 let last=performance.now();const loop=now=>{if(dead)return;const q=hushed();if(q!==quiet&&AC){quiet=q;q?AC.suspend():AC.resume()}tick(Math.min(.033,(now-last)/1000));last=now;draw();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
 ready=true;shell.dataset.ready=1;words()});
/* for screenshots */
/* where Mekhala's crystal is on the screen, for her scroll to fly out of */
/* every face on the picture, in screen pixels, so the words can keep off them */
const HEADS={manHead:[.5,.62,.42],womanHead:[.5,.62,.42],childHead:[.55,.55,.46],granHead:[.45,.55,.46],m_head:[.62,.62,.46],r_head:[.4,.62,.5]};
Boxes.faces(()=>{const d=cv.width/cv.offsetWidth,out=[];
 for(const pu of [child,gran,mek,ram,man,woman]){const h=pu&&pu.p.head;if(!h||pu.seen!==drawn)continue;
  const was={};for(const n in pu.p){was[n]=pu.p[n].goal;if(pu.to)pu.p[n].goal=(pu.to[n]||0)*Math.PI/180}   // where the pose will leave it
  const i=img[h.im],[fx,fy,fr]=HEADS[h.im]||[.5,.6,.45],M=pu.matrices().head,c=M.transformPoint({x:fx*i.width,y:fy*i.height}),r=fr*i.width*Math.hypot(M.a,M.b);
  for(const n in pu.p)pu.p[n].goal=was[n];
  const x=(V.x+V.s*c.x)/d,y=(V.y+V.s*c.y)/d,R=V.s*r/d;
  if(pu===mek&&page===4){const a=pu.base.transformPoint({x:450,y:MEK_FEET});for(const [f,sy] of SPOTS){const sx=(V.x+V.s*(W*f+c.x-a.x))/d,yy=(V.y+V.s*(sy+c.y-a.y))/d;out.push({l:sx-R,r:sx+R,t:yy-R-V.s*90/d,b:yy+R})}continue}
  if(x+R>0&&x-R<VW)out.push({l:x-R,r:x+R,t:y-R,b:y+R})}
 return out});
Boxes.from(()=>{if(page===1||page===2||page===3||page===4||page===5||page===8){const q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y),d=cv.width/cv.offsetWidth;return [(V.x+V.s*q.x)/d,(V.y+V.s*q.y)/d]}return null});
const at={end:t=>{at.page(9,1);startEnd();words();endT=t},far:()=>{farAt=T-.45},throwAt:u=>{thrown=T-.65-u*1.5},title:t=>{begin();title=t},page:(p,l)=>{mode='book';page=p;line=l;cam=PAGES[p].cam;veil=0;walk=null;$('start').hidden=true;speak()},walk:t=>{at.page(0,1);next();walk.t=t},get mode(){return mode}};
self.taleAt=at; /* for screenshots and tests */

/* everything stops and the big canvases are given back, which matters on older iPhones */
function stop(){dead=true;cancelAnimationFrame(raf);quit.abort();try{AC&&AC.close()}catch{}AC=null;delete self.taleAt;
 for(const e of host.querySelectorAll('canvas').values())e.width=e.height=0;for(const e of [lay1,lay2,lay3,lay4,lay5,brass,dim,probe.canvas])e.width=e.height=0;host.remove()}
return {job,stop,page:pageNo,line:()=>mode==='book'?line:0,next:()=>{if(ready&&$('start').hidden){if(mode==='title')enter();else next()}},
 back:()=>{if(ready)back()},replay:()=>{if(!ready)return;sound();if(mode==='book'&&!walk){line=0;speak()}else if($('start').hidden)begin()},
 refresh:()=>{if(ready&&mode==='book'&&!walk)words()},sound:()=>{sound();muted=!muted;return !muted}};
};
