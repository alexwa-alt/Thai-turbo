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
