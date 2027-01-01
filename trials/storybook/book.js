/* Page 0 is the cover. Tap the right of the picture (or swipe left) to go on, the left third to go back. */
const view=document.getElementById('view'),bar=view.querySelector('.bar');let now=0,english=false,hide;
const N=STORY.pages.length;
function fit(el){const k=Math.min(view.clientWidth/1600,view.clientHeight/923);el.style.width=1600*k+'px';return 1600*k}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function words(i){const box=el('div','say');if(!i){box.classList.add('title');box.append(el('p','',STORY.title[0]),el('small','',STORY.title[2]+' · tap to start'));return box}
 for(const [rom,th,en] of STORY.pages[i-1].lines){const p=el('p','',rom);p.lang='th-Latn';box.append(p,el('small','',en))}return box}
function show(i){now=i;const page=el('div','page'+(english||!i?'':' noen')),frame=el('div','frame'),c=el('canvas');page.append(frame);frame.append(c,words(i));
 const w=fit(page);c.width=Math.max(800,Math.min(2400,Math.round(w*1.25*Math.min(2,devicePixelRatio||1))));c.height=Math.round(c.width*H/W);
 const art=i?STORY.pages[i-1].art:'morning';R=rng(11+Math.max(0,i-1)*7);S=[];PG[art]();const x=c.getContext('2d');x.setTransform(c.width/W,0,0,c.width/W,0,0);for(const s of S)s(x);
 const old=[...view.querySelectorAll('.page')];page.style.opacity=0;view.insertBefore(page,bar);page.getBoundingClientRect();page.style.opacity=1;setTimeout(()=>old.forEach(o=>o.remove()),950);
 document.getElementById('prev').disabled=!i;document.getElementById('next').disabled=i===N;document.body.dataset.page=i}
function go(d){const to=Math.max(0,Math.min(N,now+d));if(to!==now)show(to)}
function wake(){bar.classList.remove('away');clearTimeout(hide);hide=setTimeout(()=>{bar.classList.add('away');if(bar.contains(document.activeElement))document.activeElement.blur()},2500)}
const rotated=()=>matchMedia('(orientation:portrait) and (max-width:700px)').matches;
let down;view.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
view.addEventListener('pointerup',e=>{if(!down)return;const r=rotated(),dx=r?e.clientY-down[1]:e.clientX-down[0],at=r?e.clientY/innerHeight:e.clientX/innerWidth;down=null;wake();
 if(e.target.closest('.bar'))return;document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{});
 if(Math.abs(dx)>40)go(dx<0?1:-1);else go(now&&at<.33?-1:1)});
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);document.getElementById('start').onclick=()=>show(0);
document.getElementById('en').onclick=()=>{english=!english;if(now)view.querySelectorAll('.page').forEach(p=>p.classList.toggle('noen',!english))};
addEventListener('keydown',e=>{wake();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>show(now),150)});
wake();show(window.claude?.hot?.data?.page||0);window.claude?.hot?.snapshot?.(()=>({page:now}));
