/* The words arrive as things in the theatre: a folding manuscript (narrator), a paper aeroplane (child),
   a fan (Grandma), a cloud scroll (Mekhala) and a slab the axe chops out (Ramasun). The text stays real text. */
const Boxes=(()=>{
 const el=()=>document.getElementById('words'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const style=document.createElement('style');
 style.textContent=['ms','paper','fan','scroll','slab'].map(k=>`#words[data-k=${k}]{background-image:url(${ART['bx_'+k].src})}`).join('');
 document.head.append(style);
 let key='',running=[];
 const cl=t=>Math.max(0,Math.min(1,t)),out=t=>1-(1-t)**3,back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;
 function run(dur,step,done){const a={t:0,dur,step,done};step(0);running.push(a);return a}
 function end(a){a.step(1);a.done&&a.done();running.splice(running.indexOf(a),1)}
 /* a copy of the box as it looks now, for pieces of it to move on their own */
 function copy(){const w=el(),c=w.cloneNode(true);c.removeAttribute('aria-live');c.setAttribute('aria-hidden','true');c.classList.add('ghost');
  c.querySelector('canvas').getContext('2d').drawImage(w.querySelector('canvas'),0,0);c.style.cssText=w.dataset.fit||'';document.body.insertBefore(c,document.getElementById('end'));return c}
 function prop(name,w){const i=new Image();i.src=ART[name].src;i.alt='';i.className='ghost';i.style.cssText=`position:fixed;left:0;top:0;width:${w}px;filter:drop-shadow(3px 5px 5px #0008)`;document.body.insertBefore(i,document.getElementById('end'));return i}
 const place=(i,x,y,turn=0,s=1)=>{i.style.translate=`${x-i.offsetWidth/2}px ${y-i.offsetHeight/2}px`;i.style.rotate=turn+'deg';i.style.scale=s};
 const strips=(edges)=>edges.slice(1).map((b,i)=>{const c=copy(),a=edges[i];c.style.clipPath=`inset(-20px ${i===edges.length-2?'-20px':(100-b*100)+'%'} -20px ${i?a*100+'%':'-20px'})`;return {c,a,b}});

 const IN={
  /* the manuscript opens panel by panel, like a concertina */
  ms(w,r,done){const parts=strips([0,.26,.5,.74,1]);w.style.visibility='hidden';
   run(.75,p=>{const s=parts.map((q,i)=>Math.max(.04,out(cl(p*1.9-i*.3)))),wide=parts.map(q=>(q.b-q.a)*r.width),total=wide.reduce((n,v,i)=>n+v*s[i],0);
    let x=(r.width-total)/2;parts.forEach((q,i)=>{const a=q.a*r.width;q.c.style.transformOrigin=`${a}px 50%`;q.c.style.transform=`translateX(${x-a}px) skewY(${(1-s[i])*(i%2?-14:14)}deg) scaleX(${s[i]})`;
     q.c.style.filter=`brightness(${.55+.45*s[i]}) drop-shadow(3px 5px 5px #0008)`;x+=wide[i]*s[i]})},()=>{parts.forEach(q=>q.c.remove());done()})},
  /* a paper aeroplane loops in, and opens flat */
  paper(w,r,done){const plane=prop('bx_plane',110),cx=r.left+r.width/2,cy=r.top+r.height/2,from=cx<innerWidth/2?-90:innerWidth+90,dir=from<cx?1:-1;w.style.opacity=0;
   run(1,p=>{const f=cl(p/.6),q=out(cl((p-.55)/.45));
    const x=from+(cx-from)*out(f),y=cy+170*(1-f)-110*Math.sin(Math.PI*f);
    place(plane,x,y,dir*(-22+44*f),1-q*.4);plane.style.transform=dir<0?'':'scaleX(-1)';plane.style.opacity=p<.55?1:1-cl((p-.55)/.15);
    w.style.opacity=p<.55?0:1;const k=p<.55?0:back(q);w.style.scale=`${.25+.75*k} ${.06+.94*k}`},()=>{plane.remove();done()})},
  /* the fan spreads from one side */
  fan(w,r,done){run(.7,p=>{const a=200-232*out(p),pts=[[50,88]];for(let i=0;i<=24;i++){const t=(200-(200-a)*i/24)*Math.PI/180;pts.push([50+110*Math.cos(t),88-170*Math.sin(t)])}
    w.style.clipPath=`polygon(${pts.map(([x,y])=>x+'% '+y+'%').join(',')})`;w.style.rotate=(-9*(1-out(p)))+'deg';w.style.transformOrigin='50% 88%'},done)},
  /* the scroll flies out of the crystal and unrolls */
  scroll(w,r,done){const parts=strips([0,.14,.86,1]),[l,m,rt]=parts;w.style.visibility='hidden';const from=crystal()||[r.left+r.width/2,r.top+r.height];
   run(.95,p=>{const f=out(cl(p/.4)),u=out(cl((p-.35)/.65)),dx=(from[0]-(r.left+r.width/2))*(1-f),dy=(from[1]-(r.top+r.height/2))*(1-f),shut=(1-u)*.36*r.width,s=.15+.85*f;
    for(const q of parts){q.c.style.translate=`${dx}px ${dy}px`;q.c.style.scale=s;q.c.style.transformOrigin='50% 50%'}
    l.c.style.transform=`translateX(${shut}px)`;rt.c.style.transform=`translateX(${-shut}px)`;
    m.c.style.clipPath=`inset(-20px ${14+36*(1-u)}% -20px ${14+36*(1-u)}%)`},()=>{parts.forEach(q=>q.c.remove());done()})},
  /* the axe spins in and chops the slab out of the sky */
  slab(w,r,done){const axe=prop('r_axe',44),cx=r.left+r.width/2,cy=r.top+r.height/2,from=cx<innerWidth/2?innerWidth+60:-60;w.style.opacity=0;
   run(.95,p=>{const f=cl(p/.38),q=cl((p-.38)/.62);
    place(axe,from+(cx-from)*f+(q?(from-cx)*q*.9:0),cy+60-90*Math.sin(Math.PI*f*.6)-(q?160*q:0),(from<cx?1:-1)*720*p);axe.style.opacity=p<.75?1:1-cl((p-.75)/.2);
    w.style.opacity=p<.38?0:1;w.style.scale=1+.22*(1-back(cl(q*2.2)));const shake=q>0?Math.sin(q*38)*7*(1-q)**2:0;w.style.translate=`${shake}px ${Math.abs(shake)*.6}px`;w.style.rotate=shake*.4+'deg'},()=>{axe.remove();done()})},
 };
 const OUT={
  ms(g,r){run(.4,p=>{g.style.scale=`${1-p*.9} 1`;g.style.filter=`brightness(${1-p*.4})`;g.style.opacity=1-cl(p*3-2)},()=>g.remove())},
  paper(g,r){const plane=prop('bx_plane',100),cx=r.left+r.width/2,cy=r.top+r.height/2,dir=cx<innerWidth/2?-1:1;
   run(.6,p=>{const f=cl(p/.4);g.style.scale=`${1-f*.75} ${1-f*.94}`;g.style.opacity=f<1?1:0;const q=cl((p-.3)/.7);place(plane,cx+dir*q*q*innerWidth*.7,cy-90*q,dir*-18*q);plane.style.transform=dir<0?'':'scaleX(-1)';plane.style.opacity=p>.3?1:0},()=>{g.remove();plane.remove()})},
  fan(g){run(.35,p=>{const a=-32+232*p,pts=[[50,88]];for(let i=0;i<=24;i++){const t=(200-(200-a)*i/24)*Math.PI/180;pts.push([50+110*Math.cos(t),88-170*Math.sin(t)])}
    g.style.clipPath=`polygon(${pts.map(([x,y])=>x+'% '+y+'%').join(',')})`;g.style.transformOrigin='50% 88%';g.style.rotate=9*p+'deg'},()=>g.remove())},
  scroll(g){run(.4,p=>{g.style.clipPath=`inset(-20px ${p*50}% -20px ${p*50}%)`;g.style.opacity=1-p*p},()=>g.remove())},
  /* the slab splits along a jagged line and drops away */
  slab(g){const h=g.cloneNode(true);h.querySelector('canvas').getContext('2d').drawImage(g.querySelector('canvas'),0,0);g.after(h);
   g.style.clipPath='polygon(-5% -20%,54% -20%,47% 22%,56% 44%,45% 66%,53% 120%,-5% 120%)';h.style.clipPath='polygon(54% -20%,105% -20%,105% 120%,53% 120%,45% 66%,56% 44%,47% 22%)';
   run(.6,p=>{[[g,-1],[h,1]].forEach(([e,d])=>{e.style.translate=`${d*50*p}px ${200*p*p}px`;e.style.rotate=d*26*p+'deg';e.style.opacity=1-cl(p*2-1)})},()=>{g.remove();h.remove()})},
 };
 let crystal=()=>null;
 /* the clear part of each piece of art, as shares of its size: left, right, top, bottom */
 const SAFE={ms:[.09,.09,.12,.12],paper:[.06,.06,.11,.11],scroll:[.11,.19,.17,.17],slab:[.1,.1,.2,.21]};
 function fit(){const w=el();if(w.hidden)return;w.style.cssText='';const k=w.dataset.k;
  if(k==='fan'){ /* the words must stay on the paper, above the ribs: widen the fan until they do */
   for(let W=360;;W+=20){w.style.width=W+'px';w.style.height=Math.round(W*.55)+'px';
    const text=['th','rom','en'].reduce((n,i)=>n+w.querySelector('#'+i).offsetHeight,0);if(text+24<=W*.55*.57||W>=440)break}}
  else{const [l,r,t,b]=SAFE[k],max=parseFloat(getComputedStyle(w).maxWidth);
   w.style.padding='0';w.style.minHeight='0';w.style.maxWidth=max*(1-l-r)+'px';
   const cw=w.offsetWidth+2,ch=w.offsetHeight,W=cw/(1-l-r),H=Math.max(ch/(1-t-b),W/4.6),spare=(H*(1-t-b)-ch)/2;
   Object.assign(w.style,{maxWidth:'none',width:W+'px',height:H+'px',padding:`${t*H+spare}px ${r*W}px ${b*H+spare}px ${l*W}px`})}
  w.dataset.fit=w.style.cssText}
 addEventListener('resize',fit);
 document.fonts.addEventListener('loadingdone',fit);   // a font that arrives late changes the line lengths
 return {
  fit,
  /* call before the text changes: sends the old box away. True when a new one should arrive */
  leave(next){if(next===key)return false;const w=el();
   for(const a of [...running])end(a);
   if(key&&!w.hidden&&!calm){const r=w.getBoundingClientRect();OUT[w.dataset.k](copy(),r)}
   key=next;return !!next},
  enter(){const w=el();if(calm)return;const r=w.getBoundingClientRect();
   IN[w.dataset.k](w,r,()=>{for(const p of ['visibility','opacity','scale','translate','rotate','clip-path','transform-origin'])w.style.removeProperty(p)})},
  /* a tap on the picture finishes an arrival instead of turning the page */
  finish(){const busy=running.length>0;for(const a of [...running])end(a);return busy},
  tick(dt){for(const a of [...running]){a.t+=dt;if(a.t>=a.dur)end(a);else a.step(a.t/a.dur)}},
  from(f){crystal=f},
 };
})();
