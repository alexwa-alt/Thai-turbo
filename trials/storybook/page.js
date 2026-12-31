const STYLES=[['watercolour',WC,'A. Watercolour','Mostly white paper, a thin pencil line and many small brush dabs, after the Kaguya, Dordogne and ink-wash pictures. Animation: washes bleed outwards, lines are drawn by a brush, pages dissolve like wet paint. The closest match to the suggestion in the story brief.'],
 ['mural',MU,'B. Temple mural','Aged temple plaster, rock ridges and white-trunked trees from the Nan murals, with Vejakorn’s gold arch and dense leaves. Animation: the picture unrolls along the wall, gold presses on, and the zigzag band sweeps between scenes. The most distinctly Thai.'],
 ['puppet',PU,'C. Shadow puppet','Black cut-outs in layers of lamp-lit mist, framed by trees. Animation: jointed legs and heads move like puppets, the lamp flickers, shadows slide on and off. Gives the most movement for the least drawing.']];
const SCENES=[['morning','Lûug kwaai dtùen láew','mâe yùu nǎi','The little buffalo wakes up. Where is Mum?'],
 ['duck','“Pêe bpèd, hěn mâe nǔu mái”','“Mâi hěn jâ, lohng bpai duu nai náam sì”','“Duck, have you seen my mum?” “No. Try looking in the water.”'],
 ['dusk','Yen láew','nǔu kít-tǔeng mâe','It’s evening. I miss Mum.']];
const ALL=STYLES.flatMap(([id,m])=>SCENES.map((s,i)=>({id,make:m[s[0]],s,seed:11+i*7})));
function build(o){R=rng(o.seed);S=[];o.make();return S}
function canvas(width){const c=document.createElement('canvas');c.width=width;c.height=Math.round(width*H/W);return c}
function run(c,steps,from,to){const x=c.getContext('2d');x.setTransform(c.width/W,0,0,c.width/W,0,0);for(let i=from;i<to;i++)steps[i](x)}
function frame(o,c){const d=document.createElement('div');d.className='frame '+o.id;d.append(c);const t=document.createElement('div');t.className='say';t.lang='th-Latn';
 for(const [tag,cls,text] of [['span','l1',o.s[1]],['span','l2',o.s[2]],['small','',o.s[3]]]){const e=document.createElement(tag);e.className=cls;e.textContent=text;t.append(e)}d.append(t);return d}
const list=document.getElementById('list'),thumbs=[];
STYLES.forEach(([id,,name,about],n)=>{const h=document.createElement('h2');h.textContent=name;const p=document.createElement('p');p.textContent=about;const row=document.createElement('div');row.className='row';list.append(h,p,row);
 SCENES.forEach((s,i)=>{const o=ALL[n*3+i],c=canvas(Math.min(1000,Math.round(500*Math.min(2,devicePixelRatio||1)))),b=document.createElement('button');b.className='shot';b.setAttribute('aria-label',name+', scene '+(i+1)+', full screen');b.append(frame(o,c));b.onclick=()=>open(n*3+i);row.append(b);thumbs.push([o,c])})});
/* paint the small pictures one at a time, so the page stays responsive */
(function next(i){if(i>=thumbs.length){document.body.dataset.ready=1;return}const [o,c]=thumbs[i],st=build(o);run(c,st,0,st.length);setTimeout(()=>next(i+1),20)})(0);
const view=document.getElementById('view'),stage=document.getElementById('stage');let now=0,anim=0,english=true;
function size(){const k=Math.min(view.clientWidth/1600,view.clientHeight/923);stage.style.width=1600*k+'px'}
function show(paintIt){cancelAnimationFrame(anim);const o=ALL[now];size();
 const px=Math.min(2400,Math.round(parseFloat(stage.style.width)*1.25*Math.min(2,devicePixelRatio||1))),c=canvas(Math.max(800,px)),st=build(o);stage.replaceChildren(frame(o,c));stage.classList.toggle('noen',!english);
 if(!paintIt)return run(c,st,0,st.length);
 const say=stage.querySelector('.say'),T=9000;let done=0,t0;say.style.opacity=0;say.style.transition='opacity 1s';
 anim=requestAnimationFrame(function tick(t){t0??=t;const k=Math.min(1,(t-t0)/T),to=Math.floor(st.length*k);run(c,st,done,to);done=to;if(k<1)anim=requestAnimationFrame(tick);else say.style.opacity=1})}
const bar=view.querySelector('.bar');let hide;function wake(){bar.classList.remove('away');clearTimeout(hide);hide=setTimeout(()=>{bar.classList.add('away');if(bar.contains(document.activeElement))document.activeElement.blur()},2500)}
view.addEventListener('pointerdown',wake);view.addEventListener('pointermove',wake);addEventListener('keydown',()=>{if(view.classList.contains('on'))wake()});
function open(i){wake();now=i;view.classList.add('on');document.body.style.overflow='hidden';view.requestFullscreen?.().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{});show(false)}
function close(){cancelAnimationFrame(anim);view.classList.remove('on');document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
const go=d=>{now=(now+d+ALL.length)%ALL.length;show(false)};
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);document.getElementById('close').onclick=close;
document.getElementById('paint').onclick=()=>show(true);document.getElementById('en').onclick=()=>{english=!english;stage.classList.toggle('noen',!english)};
addEventListener('keydown',e=>{if(!view.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(view.classList.contains('on'))size()},150)});
