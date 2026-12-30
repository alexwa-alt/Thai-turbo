// The time of day, rain and the festival, in the pictures. The time of day is the time in Bangkok, and the whole page is dark at night.
// Buttons at the top of the Menu change them, so that nothing covers the pictures. The choices belong to this device, not to your progress, so they are kept under their own name.
const SKYKEY='naa-dee-sky',ROOT=document.documentElement,TIMESOFDAY={day:'Morning',jade:'Afternoon',sunset:'Sunset',night:'Night'};let sky={};try{sky=JSON.parse(localStorage.getItem(SKYKEY))||{}}catch{}
const keepSky=()=>{try{localStorage.setItem(SKYKEY,JSON.stringify(sky))}catch{}};
// A time of day you chose yourself (sky.look) lasts until the next one begins in Bangkok.
const lookWanted=()=>{const now=partOfDay();if(sky.look&&sky.was!==now){delete sky.look;delete sky.was;keepSky()}return sky.look||now};
function wearSky(){const l=lookWanted(),t=l==='night'?'dark':'light';if(ROOT.dataset.theme!==t)ROOT.dataset.theme=t;if(ROOT.dataset.look!==l)ROOT.dataset.look=l;paintSkyBar()}
// The next paintings are fetched first, so that the page and the picture change together
let turning='';async function turnTo(l){if(turning===l)return;turning=l;paintSkyBar();if(!still()&&!$('#home').hidden&&!$('#home .hero').hidden)await Promise.race([Promise.all([...partsOf(area||'home',l).map(u=>grab(u,1)),self.areaReady?.(area,l)]).catch(()=>{}),pause(4000)]);if(turning!==l)return;turning='';wearSky()}
const checkClock=()=>{const l=lookWanted();if(l!==lookNow()&&!turning)turnTo(l)};
setInterval(checkClock,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkClock()});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',checkClock);
new MutationObserver(()=>{if((ROOT.dataset.theme==='dark')!==isNight())wearSky()}).observe(ROOT,{attributeFilter:['data-theme']}); // the page this one sits in may set it too

/* ---------- the buttons ---------- */
const SKYICON={day:'<circle cx="12" cy="12" r="4.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',jade:'<circle cx="9.500" cy="9.500" r="3.800"/><path d="M9.500 1.500v2M1.500 9.500h2M3.800 3.800l1.500 1.500M15.200 3.800l-1.500 1.500M9 20.500a3.200 3.200 0 0 1 .5-6.300 4.500 4.500 0 0 1 8.300 1.300 2.600 2.600 0 0 1 0 5z"/>',sunset:'<path d="M2 17h20M6 21h12M6.500 17a5.500 5.500 0 0 1 11 0M12 5v3M3.500 10l2 1.500M20.500 10l-2 1.500"/>',night:'<path d="M19 14.500A8 8 0 0 1 9.500 5a8 8 0 1 0 9.500 9.500z"/>',rain:'<path d="M7 14a4 4 0 0 1 .3-8A5 5 0 0 1 17 7.500a3.300 3.300 0 0 1 0 6.500zM8 17.500l-1 3M12.500 17.500l-1 3M17 17.500l-1 3"/>',fest:'<path d="M9 4.500h6M9 17.500h6M12 2v2.500M12 17.500V22M8.500 5C5 8 5 14 8.500 17h7c3.500-3 3.500-9 0-12zM12 5v12"/>'};
const skyButton=(k,icon,name,more,look)=>`<button data-act="sky" data-k="${k}"${look?` data-look="${look}"`:''} ${more}><svg viewBox="0 0 24 24" aria-hidden="true">${SKYICON[icon]}</svg>${name}</button>`;
const skyButtons=()=>{const l=turning||lookNow();return `<div role="group" aria-label="Time of day">${Object.keys(TIMESOFDAY).map(k=>skyButton('time',k,TIMESOFDAY[k],`aria-pressed="${k===l}"`,k)).join('')}</div><div role="group" aria-label="Weather and festival">${skyButton('rain','rain','Rain',`aria-pressed="${!!sky.rain}"`)}${skyButton('fest','fest','Festival',`aria-pressed="${!!sky.fest}"`)}</div>`};
const skyMenu=()=>`<h3>Time and weather</h3><div id="skybar">${skyButtons()}</div><p class="note">The pictures follow the time in Bangkok. If you pick another, it lasts until the next one begins.</p>`;
function paintSkyBar(){const b=$('#skybar'),h=skyButtons();if(!b||b.dataset.h===h)return;b.dataset.h=h;const f=b.contains(document.activeElement)&&document.activeElement.dataset;b.innerHTML=h;if(f)b.querySelector(`[data-k=${f.k}]${f.look?`[data-look=${f.look}]`:''}`).focus({preventScroll:true})}
const heroLive=()=>document.querySelector('.hero .live');
const partsOf=(p,look)=>AREAS[p]?[areaPic(p,look)]:[...new Set([...liveHTML(p,look==='night',()=>true,look).matchAll(/src="(art\/[^"]+)"/g)].map(m=>m[1])),'art/v-wash.webp'];
self.skySet=o=>{Object.assign(sky,o);if('look' in o){sky.was=partOfDay();if(sky.look===sky.was)delete sky.look;if(!sky.look)delete sky.was}keepSky();paintSkyBar();dressSky(heroLive(),area||'home',isNight());if('look' in o)turnTo(lookWanted())};
EXTRA.sky=b=>{const k=b.dataset.k;skySet(k==='time'?{look:b.dataset.look}:{[k]:sky[k]?0:1})};
wearSky();

/* ---------- rain and the festival ---------- */
const LANTS=[[180,.5,0],[470,.36,.3],[700,.62,.62],[900,.4,.12],[1090,.55,.78],[1330,.38,.45],[1560,.66,.2],[1790,.46,.9],[330,.8,.52],[1010,.86,.35],[1460,.92,.7],[80,.74,.85]]; // where along the picture, how big, how far up it starts
const lantern=([x,s,at],i)=>`<i class="lant" style="left:${pct(x/20)};width:${pct(s*4.6)};--y:${(at*56).toFixed(1)}cqw;--d:${(34-s*16).toFixed(1)}s;--w:-${((1-at)*(34-s*16)).toFixed(1)}s"><img alt="" src="art/v-halo.webp"><img alt="" src="art/v-lant${i%3===1?2:1}.webp"></i>`;
const RIVERS={home:[892,1100],village:[985,1100]}; // pictures with water wide enough for candles to float on
const floatOn=(y0,y1,i)=>{const k=chance(i+61),y=y0+30+k*(y1-y0-70),d=90+chance(i+7)*60;return `<i class="flo" style="top:${pct(y/11.2)};width:${pct(3.2+k*2.6)};--x:${(i*17.3%104).toFixed(1)}cqw;--d:${d.toFixed(0)}s;--w:-${((i*17.3%104+8)/116*d).toFixed(1)}s"><img alt="" src="art/v-halo.webp"><img alt="" src="art/v-float.webp"></i>`};
const layer=(cls,html)=>{const d=document.createElement('div');d.className='sky '+cls;d.ariaHidden='true';d.innerHTML=html;return d};
// Puts on, or takes off, whatever the buttons say. Safe to call again at any time.
self.dressSky=(el,p,night)=>{if(!el||!el.children.length||!AREAS[p]&&p!=='home')return;if(el.matches('.drawn'))return areaSky();const full=[...el.querySelectorAll(':scope>img.full')],n=night?' n':'';
 const want=(k,on,make)=>{const old=el.querySelectorAll(`:scope>.sky[class*=${k}]:not(.out)`);if(on&&!old.length)make();if(!on)old.forEach(x=>{x.classList.add('out');setTimeout(()=>x.remove(),still()?0:900)})};
 want('fest',sky.fest,()=>{full[1]?.before(layer('fest far'+n,LANTS.slice(0,8).map(lantern).join('')));{const mid=layer('fest mid'+n,(full[2]?LANTS.slice(8):LANTS).map((l,i)=>lantern(l,i+1)).join(''));full[2]?full[2].before(mid):el.append(mid)}
  el.append(layer('fest near'+n,[0,1,2].map(i=>`<img alt="" src="${artOf('lanterns')}" class="string" style="left:${pct(i*37-6)};--w:-${i*1.3}s">`).join('')+(RIVERS[p]?Array.from({length:7},(_,i)=>floatOn(...RIVERS[p],i)).join(''):'')))});
 want('rain',sky.rain,()=>{full[1]?.before(layer('rain clouds'+n,[[1540,130,2.5],[820,50,2],[150,80,2.2]].map(([x,y,s],i)=>`<img alt="" src="art/v-cloud2${night?'n':'d'}.webp" style="left:${pct((x-200*s)/20)};top:${pct(y/11.2)};width:${pct(20*s)};--w:-${i*3}s">`).join('')));
  const r=layer('rain drops'+n,'<canvas></canvas>');r.classList.toggle('dry',p==='house');el.append(r);raining(r.firstChild,p)});
 el.classList.toggle('wet',!!sky.rain)};
// Rain in brush strokes, drawn 30 times a second. It rests out of sight and behind an open sheet, and stands still with "reduce motion".
function raining(cv,p){const x=cv.getContext('2d'),W=1000,H=560,ground=p==='house'?0:p==='town'?390:RIVERS[p]?400:430,drop=Array.from({length:130},(_,i)=>({x:chance(i*3+1)*(W+160),y:chance(i*5+2)*H,z:.45+chance(i*7+3)*.75}));cv.width=W;cv.height=H;let last=0,seen=true;const splash=[];
 const paint=dt=>{x.clearRect(0,0,W,H);x.lineCap='round';for(const d of drop){d.y+=dt*820*d.z;d.x-=dt*130*d.z;if(d.y>H+40){d.y=-50-chance(d.x)*60;d.x=chance(d.x+d.z+last)*(W+160)}const l=34*d.z;x.strokeStyle=`rgba(232,240,248,${(.2+.3*d.z).toFixed(2)})`;x.lineWidth=.7+1.1*d.z;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x-l*.16,d.y+l);x.stroke()}
  if(ground){if(dt&&splash.length<26)splash.push({x:chance(last+splash.length)*W,y:ground+chance(last*1.7+splash.length*3)*(H-ground),t:0});x.lineWidth=1;for(let i=splash.length;i--;){const s=splash[i];s.t+=dt*2.2;if(s.t>1){splash.splice(i,1);continue}x.strokeStyle=`rgba(236,244,250,${(.55*(1-s.t)).toFixed(2)})`;x.beginPath();x.ellipse(s.x,s.y,2+s.t*11,1+s.t*3.6,0,0,7);x.stroke()}}};
 paint(0);if(still())return;const eye=new IntersectionObserver(l=>{seen=l.at(-1).isIntersecting});eye.observe(cv);
 const step=t=>{if(!cv.isConnected)return eye.disconnect();requestAnimationFrame(step);if(t-last<30)return;const dt=Math.min(.06,(t-last)/1000);last=t;if(seen&&!document.hidden&&!document.querySelector('dialog[open]'))paint(dt)};requestAnimationFrame(step)}
