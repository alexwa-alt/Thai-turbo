// Everything that moves. Pictures are stacked in layers and moved with CSS transforms, which the graphics hardware handles.
// With "reduce motion" switched on in the device's settings, or in Menu > Sound and voices, it all stands still.
let stillSet; // your choice in Settings, if you have made one
const still=()=>stillSet??matchMedia('(prefers-reduced-motion:reduce)').matches;
const pct=n=>+n.toFixed(3)+'%';
const at=(id,x,y,s=1,cls='',css='')=>{const [w,h,ax,ay]=SIZE(id);return `<img alt="" src="${SRC(id)}" class="${cls}" style="left:${pct((x-ax*s)/20)};top:${pct((y-ay*s)/11.2)};width:${pct(w*s/20)};transform-origin:${pct(ax/w*100)} ${pct(ay/h*100)};${css}">`};
const full=(f,c='')=>{return `<img alt="" decoding="sync" class="full ${c}" src="art/l-${f}.webp">`};
const chance=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
// Where stars go: scattered by chance, so they never line up, but no two closer than the gap. The same every time, so a still picture and its moving version match.
const SCAT={};const scatter=(n,x0,x1,y0,y1,gap=56)=>SCAT[[n,x0,x1,y0,y1]]??=(()=>{const l=[];for(let k=1;l.length<n&&k<4000;k++){const x=x0+chance(k*2.31+n)*(x1-x0),y=y0+chance(k*3.77+n+.5)*(y1-y0);if(l.every(([a,b])=>Math.hypot(a-x,b-y)>gap))l.push([x,y])}return l})();
const starsOf=(m,seen,[ox,oy,r])=>m==='d'?'':scatter(64,0,2000,16,424).map(([x,y],i)=>!seen(x)||Math.hypot(x-ox,y-oy)<r+46?'':at('star'+m,x,y,(.42+chance(i)*.3)/1.25,'star',`--d:${(2.2+chance(i+5)*3.6).toFixed(1)}s;--w:-${(chance(i+31)*6).toFixed(1)}s`)).join('');
// A cloud crosses the whole picture and comes round again. It starts where the painting had it.
const cloudsOf=(p,m)=>LIVE[p].clouds.map(([x,y,s,c,f],i)=>{const d=[150,190,120,170][i%4];return at('cloud'+c+m,0,y,s/1.1,'cloud',`--x:${x};--d:${d}s;--w:-${((x+500)/3000*d).toFixed(1)}s;${f<0?'scale:-1 1':''}`)}).join('');
const crown=([x,y,s],i)=>{const X=x+10*s,Y=y-256*s,k=s/1.05;return [0,1,2,3].map(j=>at('frond'+j,X-10*s,Y-6*s,k,'frond',`--a:${[2.6,-2.6,3.6,-3.6][j]}deg;--d:${(3.4+chance(i*4+j)*1.6).toFixed(1)}s;--w:-${(i*.7+j*.35).toFixed(2)}s`)).join('')+at('nuts',X-10*s,Y+6*s,s)};
// A room's windows. Behind each painted frame is the moving picture of the city or the village, shrunk and shifted.
function roomHTML(p,night,look){return PANES[p].map(([view,from,x,y,w,h],i)=>{const tall=view==='home'?690:600,top=view==='home'?188:50,k=PANES[p][0][5]/tall,W=2000*k,c=(a,b)=>pct(a/b*100);
 return `<div class="pane" style="left:${c(x,2000)};top:${c(y,1120)};width:${c(w,2000)};height:${c(h,1120)}"><div class="live" style="inset:auto;left:${c(-from*k,w)};top:${c(-top*k,h)};width:${c(W,w)}">${liveHTML(view,night,s=>s>from-30&&s<from+w/k+30,look)}</div></div><img alt="" src="${artOf(`w-${p}-${i}-${night?'night':'day'}`)}" style="left:${c(x,2000)};top:${c(y,1120)};width:${c(w,2000)}">`}).join('')}
const lookFor=night=>night?'night':isNight()?'day':lookNow(); // which set of paintings
function liveHTML(p,night,seen=()=>true,look=lookFor(night)){if(PANES[p])return roomHTML(p,night,look);const m=night?'n':'d',t=look,L=LIVE[p],f=`${p}-${t}`,[ox,oy,r]=L.orb;
 const back=full(f)+starsOf(m,seen,L.orb)+at('ring',ox,oy,r/100,'ring')+cloudsOf(p,m),crowns=L.palms.map(crown).join('');
 if(PLACE_ART[p])return full(f)+PLACE_ART[p](m,night)+crowns;
 if(AREAS[p])return back+full(f+'-1')+AREA_ART[p](m,night,f,crowns);
 if(p!=='home')return back+full(f+'-1')+crowns;
 const half=k=>`<img alt="" src="art/v-train${m}.webp" class="${k}">`;
 return back+full(f+'-1')+`<div class="train"><div class="rattle">${half('rear')}${half('front')}</div></div>`+full(f+'-2')
  +`<div class="tuk"><div class="putter">${night?'<i class="beam"></i>':''}<i class="puff"></i><i class="puff"></i><i class="puff"></i><img alt="" src="art/v-tukbody.webp" class="bodywork"></div><img alt="" src="art/v-tukwheel.webp" class="wh a"><img alt="" src="art/v-tukwheel.webp" class="wh b"></div>`
  +Array.from({length:16},(_,i)=>`<i class="glint" style="left:${pct(chance(i+2)*96)};top:${pct(80.5+chance(i+50)*9)};--d:${(2+chance(i+9)*3).toFixed(1)}s;--w:-${(chance(i+70)*5).toFixed(1)}s"></i>`).join('')+['a','b'].map(k=>`<img alt="" src="${artOf('boat')}" class="boat ${k}">`).join('')+crowns
  +`<img alt="" src="art/v-branch${m}.webp" class="branch"><img alt="" src="art/v-reeds${m}.webp" class="reeds"><img alt="" src="art/v-reeds${m}.webp" class="reeds b">`}
// The train and the tuk-tuk follow a timetable.
function depart(el){const cq=n=>`${(n/20).toFixed(2)}cqw`,go=(q,k,d,t0=0)=>{const x=el.querySelectorAll(q);x.forEach(e=>{const a=e.animate(k,{duration:d*1000,iterations:Infinity});a.currentTime=t0*1000;if(still())a.pause()})};
 const T=15,a=t=>t/T;
 go('.train',[[0,-1300],[1,-1300],[3.8,2060],[8.5,2060],[11.3,-1300],[T,-1300]].map(([t,x])=>({offset:a(t),translate:cq(x)})),T,2.3); // starts in view, as it is on the poster
 // tuk-tuk: leg by leg [seconds, where, facing]. It slows down, waits at the prang and the temple, and pulls away again.
 const legs=[[0,720,1],[1.5,720,1],[5.5,1270,1],[8.5,1270,1],[13.5,2250,1],[13.51,2250,-1],[16,2250,-1],[21,1270,-1],[24,1270,-1],[28,720,-1],[31,720,-1],[36,-350,-1],[36.01,-350,1],[38,-350,1],[43,720,1]],D=43;let roll=0;
 go('.tuk',legs.map(([t,x,f])=>({offset:t/D,translate:cq(x),scale:`${f} 1`,easing:'ease-in-out'})),D);
 go('.wh',legs.map(([t,x],i)=>{roll+=i?Math.abs(x-legs[i-1][1])/24.5*57.3:0;return {offset:t/D,rotate:`${roll.toFixed(0)}deg`,easing:'ease-in-out'}}),D)}
// Draws a layered picture once and leaves it alone, so redrawing the rest of the page never restarts it.
let watcher;
function paintLive(el,p,night){document.documentElement.classList.toggle('alive',!still());const key=p&&p+' '+lookFor(night)+still();if(el.dataset.key===key)return;el.dataset.key=key;if(el.parentNode.matches('.hero'))return showHero(el,p,night,key);el.innerHTML=p?liveHTML(p,night):'';if(!p)return;if(p==='home')depart(el);else if(TIMES[p])runArea(el,p);else if(PANES[p])el.querySelectorAll('.pane .live').forEach(v=>v.querySelector('.train')&&depart(v));
 rest(el)}
// The picture at the top of the home and area screens. A finished still of it (the poster) shows at once. The moving version is
// put together out of sight and takes over when every piece has arrived, so you never see it half built.
// If only the time of day changes, the new painting runs down over the old one like a wash of wet paint. The old one stays until that is done.
async function showHero(el,p,night,key){const hero=el.parentNode,poster=hero.querySelector('.poster');
 const olds=()=>[...hero.querySelectorAll('.live.old')],clear=()=>olds().forEach(o=>o.remove());let wash=false;
 if(el.dataset.shown===p&&!still()){const nu=document.createElement('div');nu.className='live wait over';nu.dataset.key=key;el.classList.add('old');el.dataset.key='';el.before(nu);el=nu;wash=true}else if(olds().some(o=>o.dataset.shown===p)&&!still())wash=true;else clear();
 const still1=`art/t-${p}-${lookFor(night)}.webp`,mine=()=>el.dataset.key===key;
 el.classList.remove('washin');el.classList.add('wait');el.innerHTML='';delete el.dataset.shown;if(!wash&&poster.getAttribute('src')!==still1)poster.src=still1;
 grab(still1,1).then(()=>{if(mine()&&!wash&&poster.complete&&!poster.naturalWidth)reload(poster,'src')}).catch(()=>{});
 try{if(AREAS[p])await sprites(p==='upcountry'?2:1);const html=liveHTML(p,night);await Promise.all([...new Set([...html.matchAll(/src="(art\/[^"]+)"/g)].map(m=>m[1]))].map(u=>grab(u,1)));if(!mine())return;
  el.innerHTML=html;await Promise.all([...el.querySelectorAll('img.full')].map(i=>i.decode().catch(()=>{})));if(!mine())return;
  if(p==='home')depart(el);else runArea(el,p);rest(el);self.dressSky?.(el,p,night);el.dataset.shown=p;el.classList.remove('wait');
  if(wash){inStep(olds()[0],el);el.classList.add('washin');await pause(1200);if(!mine()||!el.isConnected)return;clear();el.classList.remove('washin','over');poster.src=still1}
  self.glow?.(el,p,night);fetchLater(night)
 }catch{if(mine()){clear();poster.src=still1;el.dataset.key='';fetchLater(night);setTimeout(()=>{if(!el.dataset.key)render()},12000)}}} // still offline: the poster stays, and it tries again
// Everything in the new painting picks up where the old one had got to, so the train doesn't jump.
function inStep(a,b){const all=el=>{const m={};for(const x of el?.getAnimations({subtree:true})||[]){const t=x.effect.target,k=t.className+(x.animationName||'');(m[k]??=[]).push(x)}return m},was=all(a),is=all(b);for(const k in is)is[k].forEach((x,i)=>{const t=was[k]?.[i]?.currentTime;if(t!=null)x.currentTime=t})}
// Once the first screen is finished: the small pictures, then the three area pictures, one at a time.
let ahead='';async function fetchLater(night){while(self.greet?.busy?.())await pause(1500); // somebody new gets their first lesson before pictures of places they haven't opened
 sprites().catch(()=>{});const m=lookFor(night);if(ahead===m||navigator.connection?.saveData)return;ahead=m;await pause(1200);for(const a in AREAS)for(const k of ['','-1','-2']){if(ahead!==m)return;await grab(`art/l-${a}-${m}${k}.webp`).catch(()=>{})}}
// The people and things drawn over a scene move too. They rest while the scene is out of sight, and behind an open sheet (see 00-base.css).
new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('unseen',!e.isIntersecting))).observe(document.querySelector('.stage'));
function rest(el){watcher?.unobserve(el);watcher??=new IntersectionObserver(l=>l.forEach(e=>{if(!still())e.target.getAnimations({subtree:true}).forEach(a=>e.isIntersecting?a.play():a.pause())}));watcher.observe(el)}
// Marigold garlands: loops (i) and tassels (b). A breeze runs along them, because each starts a little after the one before.
function garland(el,cls,loops){const g=document.createElement('div');g.className='garland '+cls;g.ariaHidden='true';g.innerHTML=Array.from({length:loops+1},(_,n)=>(n<loops?`<i style="--n:${n}"></i>`:'')+`<b style="--n:${n}"></b>`).join('');el.append(g);return g}
rest(garland(document.querySelector('header'),'',28));garland(document.querySelector('#sheet'),'l',1);garland(document.querySelector('#sheet'),'r',1); // scrolled out of sight: rest
// The Skytrain pulls in when you walk into the station
let lastPlace='';
function arrive(p){if(p===lastPlace)return;lastPlace=p;if(p==='bts')document.querySelector('#scene [data-id="rodfaifaa"] image')?.classList.add('arriving')}
const STEAM={moh:[0,-62],dtomyam:[0,-50]};
const steam=id=>STEAM[id]?`<g class="steam" transform="translate(${STEAM[id]})"><path d="M-8 0q-7-8 0-16t0-16M6 0q7-8 0-16t0-16" fill="none" stroke="#fffaf0" stroke-width="3.4" stroke-linecap="round"/></g>`:'';
// On a narrow screen a scene is wider than the window. Arrows and a shaded edge show which way there is more to see, and until
// you have moved a scene yourself, each one glides a little to the side and back when you arrive.
const PAN=document.querySelector('.pan'),AIM=[...document.querySelectorAll('.aim')];let glide=0,hasPanned=false;try{hasPanned=!!localStorage.getItem('naa-dee-panned')}catch{} // kept on this device only: it depends on the screen
function paintAims(){const room=PAN.scrollWidth-PAN.clientWidth,x=PAN.scrollLeft,on=[room>8&&x>8,room>8&&x<room-8];AIM.forEach((b,i)=>{if(!on[i]&&document.activeElement===b)PAN.focus({preventScroll:true});b.hidden=!on[i];PAN.parentNode.classList.toggle(i?'more-r':'more-l',on[i])})}
function panFrom(){cancelAnimationFrame(glide);clearTimeout(panFrom.t);PAN.scrollLeft=0;paintAims();if(still()||hasPanned)return;
 panFrom.t=setTimeout(()=>{if(PAN.scrollLeft||PAN.scrollWidth-PAN.clientWidth<60||document.querySelector('dialog[open]'))return;const t0=performance.now(),far=Math.min(110,PAN.scrollWidth-PAN.clientWidth);const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1700));PAN.scrollLeft=far*Math.sin(Math.PI*k)**2;if(k<1)glide=requestAnimationFrame(step)};glide=requestAnimationFrame(step)},900)}
const panned=()=>{cancelAnimationFrame(glide);clearTimeout(panFrom.t)}, learnt=()=>{if(hasPanned||PAN.scrollWidth-PAN.clientWidth<=8)return;hasPanned=true;try{localStorage.setItem('naa-dee-panned','1')}catch{}};
PAN.addEventListener('scroll',paintAims,{passive:true});for(const e of ['pointerdown','wheel','keydown'])PAN.addEventListener(e,panned,{passive:true});let touchX=0;
PAN.addEventListener('touchstart',()=>{touchX=PAN.scrollLeft},{passive:true});PAN.addEventListener('touchend',()=>{if(Math.abs(PAN.scrollLeft-touchX)>25)learnt()},{passive:true});
AIM.forEach((b,i)=>b.addEventListener('click',()=>{panned();learnt();PAN.scrollBy({left:(i?1:-1)*PAN.clientWidth*.75,behavior:still()?'auto':'smooth'})}));
new ResizeObserver(paintAims).observe(PAN);new ResizeObserver(paintAims).observe(document.querySelector('#scene'));
