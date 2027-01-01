// The four area pictures: Around Bangkok, My home, Out in the village and Upcountry. The graphics chip draws them (WebGL2) from painted layers
// that slide past each other. game/areas.js holds what draws them, made from scenes/ by build.sh, and art/p-<area>-<time of day>.json the layers.
// A finished still picture shows first and stays wherever the chip can't be used: none in this device, too slow, a lost or very slow connection, or switched off in the settings.
let areaKit=null,areaJob=0,areaSlow=false,areaLost=0,areaScript;
// A moving picture is about 1 MB. On a very slow connection, or with the browser's data saver on, the still one stays. (iPhones don't say, so there it's the switch in the settings.)
const thin=()=>{const c=navigator.connection;return !!c&&(c.saveData||/2g/.test(c.effectiveType))}, areaOn=()=>S.set.glow!==false&&!areaSlow&&!thin(), areaPic=(p,l)=>`art/t-${p}-${l}.webp`, PACKS={};
const tries=async f=>{for(let n=0;;n++)try{return await f()}catch(e){if(n===4)throw e;await again(n)}};
const areaCode=()=>areaScript??=tries(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='areas.js';s.onload=ok;s.onerror=()=>{s.remove();no(new Error('areas.js'))};document.head.append(s)})).catch(e=>{areaScript=null;throw e});
const areaPack=(p,l)=>PACKS[p+l]??=tries(async()=>{const r=await fetch(`art/p-${p}-${l}.json`);if(!r.ok)throw new Error('no layers');return r.json()}).catch(()=>{delete PACKS[p+l];throw new Error('no layers')});
// Fetched ahead when the time of day is about to change, so the page and the picture change together
self.areaAhead=()=>areaCode().catch(()=>{});
self.areaReady=(p,l)=>AREAS[p]&&areaKit?.on===p?areaPack(p,l):0;
const areaFiles=p=>({layers:async()=>STAGE.META[p].layers,parts:async()=>STAGE.META[p].parts,sheet:()=>grab(`art/a-${p}.webp`,1),layer:async(n,l)=>{const b=(await areaPack(p,l))[n];return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('no layers'));i.src='data:image/webp;base64,'+b})}});
// One canvas and one connection to the chip, used for all four. Gives nothing back if this browser has none, or would only imitate one.
function areaSetup(){const cv=document.createElement('canvas');cv.className='stagecv';cv.tabIndex=0;cv.role='img';
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!self.glowAnyway});if(!gl||!self.glowAnyway&&glowFake(gl))return null;
 const K=STAGE.Stage(cv);K.cv=cv;K.tall=1042;K.dirty=1; // 1042: as high as the still picture shows, so the two line up
 const hinted=()=>{cv.parentNode?.querySelector('.lookhint')?.remove();try{localStorage.setItem('naa-dee-looked',2)}catch{}},pan=d=>{K.cam+=d;K.dirty=1;hinted()};
 let drag=null,moved=0;cv.onpointerdown=e=>{drag=[e.clientX,K.cam];moved=0;K.held=1;doorTag();cv.setPointerCapture(e.pointerId)},drop=()=>{drag=null;K.held=0;K.dirty=1};
 cv.onpointermove=e=>{if(drag){const d=e.clientX-drag[0];moved=Math.max(moved,Math.abs(d));if(moved>6){K.cam=drag[1]-d/cv.clientWidth*K.span()*1.2;K.dirty=1;hinted()}return}if(e.pointerType!=='mouse')return;doorTag(cv,K.door(e.clientX,e.clientY),(x,y,k)=>K.toScreen(x,y,k));if(!still()){const r=cv.getBoundingClientRect();K.lean=[(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1]}};
 cv.onpointerup=e=>{const tap=drag&&moved<7,d=tap&&K.door(e.clientX,e.clientY);drop();if(d&&doorTo(d[0])){hinted();bloom(d[0],()=>goPlace(d[0]))}else if(tap&&!still())K.tap(...K.toScene(e.clientX,e.clientY))};cv.onpointercancel=drop;cv.onpointerleave=()=>{doorTag();if(!drag)K.lean=[0,0]};
 cv.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();pan(e.deltaX*1.4)}},{passive:false});
 cv.onkeydown=e=>{const d={ArrowLeft:-90,ArrowRight:90}[e.key];if(d){e.preventDefault();pan(d)}};
 cv.addEventListener('webglcontextlost',()=>{if(areaKit!==K)return;areaKit=null;if(++areaLost>2)areaSlow=true;areaAgain()}); // a phone may drop it in the background
 return K}
// Shops, rooms and stops in the picture that you can go into. Each scene lists its own (doors, in scenes/).
const doorTo=id=>{const p=PLACES.find(p=>p.id===id);return p&&openPlace(p)?p:null};
// With a mouse, the place under it is named
function doorTag(cv,d,at){const box=cv?.parentNode,p=d&&doorTo(d[0]);let t=$('.doortag');if(cv)cv.style.cursor=p?'pointer':'';if(!p){t?.remove();return}
 if(t?.dataset.id!==p.id){t?.remove();t=document.createElement('p');t.className='doortag';t.ariaHidden='true';t.dataset.id=p.id;t.innerHTML=`<b>${p.name}</b> <span>${p.rom}</span>`;box.append(t)}
 const [x,y]=at((d[1]+d[3])/2,d[2],d[5]||0),w=t.offsetWidth/2+8;t.style.left=Math.max(w,Math.min(box.clientWidth-w,x))+'px';t.style.top=Math.max(t.offsetHeight+6,y)+'px'}
// The still picture is the same painting seen straight on, 2000 by 1120
document.addEventListener('click',async e=>{const i=e.target.closest?.('.hero')?.querySelector('.live:not(.drawn) img.full');if(place!=='home'||!AREAS[area]||!i)return;const r=i.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*2000,Y=(e.clientY-r.top)/r.height*1120,a=area;
 try{await areaCode()}catch{return}const d=(STAGE.AREAS[a].doors||[]).filter(Array.isArray).find(d=>X>=d[1]&&X<=d[3]&&Y>=d[2]&&Y<=d[4]);if(d&&area===a&&place==='home'&&doorTo(d[0]))bloom(d[0],()=>goPlace(d[0]))});
const areaAgain=()=>{const el=heroLive();if(place==='home'&&area&&el){el.dataset.key='';delete el.dataset.shown;paintLive(el,area,isNight())}};
const areaSky=now=>{const K=areaKit;if(!K)return;K.rain=sky.rain?1:0;K.fest=sky.fest?1:0;K.dirty=1;if(now||still())K.jump()};
// Called by showHero in motion.js when the picture at the top is one of the four.
self.showArea=async(el,p,night,key)=>{const me=++areaJob,hero=el.parentNode,poster=hero.querySelector('.poster'),l=lookFor(night),pic=areaPic(p,l),mine=()=>me===areaJob&&el.dataset.key===key;
 glowJob++;glowKit?.cv.remove();for(const o of hero.querySelectorAll('.live.old'))o.remove();el.classList.remove('washin','over');
 const same=areaOn()&&areaKit?.on===p&&el.contains(areaKit.cv);
 if(!same){el.classList.remove('drawn');el.classList.add('wait');el.innerHTML='';delete el.dataset.shown;poster.src=pic;grab(pic,1).then(()=>{if(mine()&&poster.complete&&!poster.naturalWidth)reload(poster,'src')}).catch(()=>{})}
 if(areaOn())try{await Promise.all([areaCode(),areaPack(p,l)]);if(!mine())return;
   areaKit??=areaSetup();if(!areaKit)areaSlow=true;else{const K=areaKit;if(K.on!==p){K.on=p;K.set(STAGE.AREAS[p],areaFiles(p))}K.calm=K.still=still();if(K.still)K.lean=[0,0];
    await K.show(l,!same||still());delete PACKS[p+l];if(!mine())return;if(areaKit!==K)throw new Error('lost');
    K.cv.ariaLabel=AREAS[p].alt+'. Drag, or use the arrow keys, to look around.';el.classList.remove('wet');
    if(!same){el.classList.add('drawn');el.append(K.cv);let seen=0;try{seen=localStorage.getItem('naa-dee-looked')}catch{}areaSky(1);K.draw(0);if(seen!=='2'){const h=document.createElement('p');h.className='lookhint';h.ariaHidden='true';h.textContent=(K.span()<1500?'Drag to look around. ':'')+`Tap a ${{town:'shop',house:'room'}[p]||'place'} to go in`;el.append(h)}areaRun(me,K)}else{K.dirty=1;areaKit.job=me}
    el.dataset.shown=p;el.classList.remove('wait');hero.role='group';poster.src=pic;fetchLater(night);return}
  }catch(e){if(!mine())return;if(!/^(no |areas\.js|lost)/.test(e.message)){areaSlow=true;areaKit?.cv.remove();areaKit=null}else setTimeout(()=>{if(mine()&&!el.classList.contains('drawn'))areaAgain()},12000)}
 // the still picture, with the rain and the lanterns over it
 if(!mine())return;await grab(pic,1).catch(()=>{});if(!mine())return;hero.role='img';el.classList.remove('drawn');el.innerHTML=`<img alt="" class="full" src="${pic}">`;poster.src=pic;dressSky(el,p,night);el.dataset.shown=p;el.classList.remove('wait');fetchLater(night)};
// It rests out of sight and behind an open sheet. With movement off it is only drawn again when something has changed.
// If the device can't keep up it draws less sharply, and if that isn't enough the still picture takes over until the game is opened again.
function areaRun(me,K){K.job=me;let last=0,n=0,sum=0,seen=true,size='';const eye=new IntersectionObserver(l=>{seen=l.at(-1).isIntersecting});eye.observe(K.cv);
 const step=t=>{if(areaKit!==K||!K.cv.isConnected){eye.disconnect();return}requestAnimationFrame(step);const gap=t-last;last=t;if(!seen||document.hidden||document.querySelector('dialog[open]')){n=sum=0;return}
  if(still()){const z=K.cv.clientWidth+'x'+K.cv.clientHeight;if(!K.dirty&&z===size)return;size=z;K.dirty=0;K.jump();K.draw(0);return}
  K.draw(Math.min(.05,gap/1000));if(gap<400){sum+=gap;if(++n===50){const ms=sum/n;n=sum=0;if(ms>30){if(K.scale>.45)K.scale*=.82;else if(ms>70&&!self.glowAnyway){areaSlow=true;areaAgain()}}}}};requestAnimationFrame(step)}
