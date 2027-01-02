/* ---------- painting the things you buy ---------- */
// S.x['paint.<outline>'] = {t, p}: p is what you painted, as text (ptText in src/66); '' means the colours it comes in.
// The picture for the wall comes in several outlines. S.x['paint.ruubwaad'] = {t, d}: d is the one hanging there. Each keeps its own painting.
// Whichever way it was saved, a finished one is drawn once and kept in this browser (PTKEY), so rooms open as fast as before.
const PTKEY='naa-dee-painted',PTFULL=24000,PTFRAME='ruubwaad';
const PTPICS=[['pic-sail','เรือใบ','ruea-bai','sailing boat'],['pic-stupa','เจดีย์','jay-dee','stupa'],['pic-lotus','ดอกบัว','dòhg-bua','lotus'],['pic-elephant','ช้าง','cháang','elephant'],['pic-boat','เรือหางยาว','ruea-hǎang-yaao','long-tail boat'],['pic-tuktuk','ตุ๊กตุ๊ก','dtúg-dtúg','tuk-tuk'],['pic-fish','ปลากัด','bplaa-gàd','fighting fish']].map(([id,th,rom,en])=>({id,th,rom,en}));
const PTCOLS=[['#c8321f','สีแดง','sěe-daeng','red'],['#e8792b','สีส้ม','sěe-sôm','orange'],['#f2bd2c','สีเหลือง','sěe-lǔeang','yellow'],['#4f9a48','สีเขียว','sěe-kǐaw','green'],['#1f7f7a','สีเขียวเข้ม','sěe-kǐaw kêm','dark green'],['#5fb4dc','สีฟ้า','sěe-fáa','light blue'],['#2a4f9e','สีน้ำเงิน','sěe-nám-ngoen','dark blue'],
 ['#74479c','สีม่วง','sěe-mûang','purple'],['#e58aa9','สีชมพู','sěe-chom-puu','pink'],['#8a5630','สีน้ำตาล','sěe-nám-dtaan','brown'],['#8b8b88','สีเทา','sěe-tao','grey'],['#2c2a30','สีดำ','sěe-dam','black'],['#fffdf6','สีขาว','sěe-kǎaw','white'],['','','','clean water']];
const PTTOOLS=[['fill','Fill',0],['fine','Fine',.009],['medium','Medium',.024],['broad','Broad',.06],['wide','Wide',.13]],PTSTRONG=[0,.3,.48,.66,.82,.96];
const ptRow=id=>S.x['paint.'+id], ptPic=()=>ptRow(PTFRAME)?.d||'pic-sail', ptOf=id=>id===PTFRAME?ptPic():id, ptWare=id=>HOMEWARE.find(h=>h.id===id);
const ptDone=id=>!!ptRow(ptOf(id))?.p;
// Which drawing stands in for the usual picture, if any: {id, key}
const ptLook=id=>{const o=ptOf(id),p=ptRow(o)?.p||'';return p||o!==id&&o!=='pic-sail'?{id:o,p,key:`${o} ${p?ptRow(o).t:0}`}:null};
let ptKept={};try{ptKept=JSON.parse(localStorage.getItem(PTKEY))||{}}catch{}
const ptJobs=new Set();
ownArt=id=>{if(!S.own[id])return '';const l=ptLook(id);if(!l)return '';const k=ptKept[id];if(k?.key===l.key)return k.url;ptMake(id);return k?.url||''};
// Draws a painting at the size of the picture it stands in for
const ptShot=(E,id)=>{const [w,h]=PIC[id],c=Object.assign(document.createElement('canvas'),{width:Math.round(w*1.5),height:Math.round(h*1.5)}),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(E.show(),0,0,c.width,c.height);const u=c.toDataURL('image/webp',.88);c.width=c.height=0;return u};
// Your progress is saved in the same place and matters more, so drawings never take much of it. Any left out are drawn again next time.
function ptStore(){const out={};let n=0;for(const [k,v] of Object.entries(ptKept).reverse())if((n+=v.url.length)<15e5)out[k]=v;else n-=v.url.length;try{localStorage.setItem(PTKEY,JSON.stringify(out))}catch{try{localStorage.removeItem(PTKEY)}catch{}}}
function ptKeepShot(id,key,url){const was=ptKept[id]?.url;delete ptKept[id];ptKept[id]={key,url};ptStore();
 const old=[was,SPRITE[id],BLANK+'#'+id,`art/${id}.webp`];for(const el of document.querySelectorAll('image'))if(old.includes(el.getAttribute('href')))el.setAttribute('href',url)}
let ptLine=Promise.resolve();
function ptMake(id){if(ptJobs.has(id))return;ptJobs.add(id);ptLine=ptLine.then(async()=>{let E;try{await more();const l=S.own[id]&&ptLook(id);if(!l||ptKept[id]?.key===l.key)return;E=await easelFor(l.id);E.ops=l.p?ptRead(l.p):[['o']];E.replay();if(ptLook(id)?.key===l.key)ptKeepShot(id,l.key,ptShot(E,id))}catch{}finally{E?.done();ptJobs.delete(id)}})}

/* It's yours: paint it, or have it in the colours it comes in. Nothing goes into your home until you've said which. */
let ptGot=null; // {h, news: what the story said about buying it}
const ptName=h=>h.id===PTFRAME?'picture':wareName(h.id);
const ptPicks=on=>`<div class="ptpics" role="group" aria-label="Which picture">${PTPICS.map(p=>`<button data-act="pt-pic" data-id="${p.id}" aria-pressed="${p.id===on}"><canvas width="132" height="92" data-ink="${p.id}" aria-hidden="true"></canvas><b>${p.rom}</b><small>${p.en}</small></button>`).join('')}</div>`;
const ptNearPic=()=>{const b=$('.ptpics [aria-pressed=true]');if(b)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-(b.parentNode.clientWidth-b.offsetWidth)/2};
const ptInks=()=>more().then(()=>Promise.all([...document.querySelectorAll('canvas[data-ink]')].map(c=>ptInk(c,c.dataset.ink)))).catch(()=>{});
function ptYours(h,lead,news){ptGot={h,news};const w=BY[h.id],pics=h.id===PTFRAME;
 sheet('yours','It’s yours',`<div class="ptword"><p class="ans">${hy(w)}</p>${spk(w.th)}<p class="note">${esc(w.en)}, counted with <b>${esc(h.cl[0].rom)}</b></p></div><p class="lead">${lead}</p>${pics?`<p class="ask">Choose your picture</p>${ptPicks(ptPic())}`:''}
 <div class="ptways${pics?' low':''}"><button data-act="pt-open" data-id="${h.id}"><canvas width="300" height="230" data-ink="${ptOf(h.id)}" aria-hidden="true"></canvas><b>Paint it yourself</b><small>Any colours you like</small></button><button data-act="pt-plain"><span class="ptplain">${thumb(h.id)}</span><b>Use default colouring</b><small>Straight into your home</small></button></div>${news?`<p class="qnews" role="status">${news}</p>`:''}`);ptInks();if(pics){ptPlainPic();ptNearPic()}}
// The picture in its own colours, whichever outline is chosen
async function ptPlainPic(){const id=ptPic(),box=$('.ptplain');if(!box)return;if(id==='pic-sail'){const [w,h]=PIC[PTFRAME];box.innerHTML=`<svg class="thumb" viewBox="0 0 ${w} ${h}" aria-hidden="true"><image href="${SPRITE[PTFRAME]||artOf(PTFRAME)}" width="${w}" height="${h}"/></svg>`;return}
 let E;try{await more();E=await easelFor(id);if(ptPic()!==id||!box.isConnected)return;E.ops=[['o']];E.replay();box.innerHTML=`<img alt="" src="${ptShot(E,PTFRAME)}">`}catch{}finally{E?.done()}}
function ptHung(h,changed){const fresh=ptGot?.h===h,news=ptGot?.news;ptGot=null;render();
 // Just bought: the whole show, which ends in the room. Painted again: the sunburst, over this sheet.
 if(fresh)homeShow('full',h,news);else if(changed)homeShow('short',h);const p=h.id===PTFRAME&&PTPICS.find(p=>p.id===ptPic());
 sheet('yours-in','In your home',`<div class="card">${thumb(h.id)}<p class="ans">${p?p.rom:hy(BY[h.id])}</p>${spk(p?p.th:BY[h.id].th)}<p class="note">${p?`${p.en}, on your wall`:esc(BY[h.id].en)}</p>${p?unsure(p):''}</div><p class="lead">It’s ${esc(roomOf(h))} now. You can repaint it from the shop whenever you like.</p>${tourArmed()?'<button class="go" data-act="close">Next: a quick look round</button>':`<button class="go" data-act="see-it" data-id="${h.id}">See it ${esc(roomOf(h))}</button>${news?'<button class="soft wide" data-act="story">Back to the story</button>':''}<button class="soft wide" data-act="shop">Back to the shop</button>`}`)}

/* The painting screen */
let ptOn=null;const ptMe={tool:'fill',colour:PTCOLS[0][0],mix:4,lock:true,mine:[],heard:new Set()};
const ptEmpty=()=>!ptOn.E.ops.length||ptOn.E.ops.at(-1)[0]==='c';
// What to save: only what still shows. Just the colours it came in is the same as not painting it.
const ptSaves=ops=>{let i=ops.length;while(i>0&&!/^[co]$/.test(ops[i-1][0]))i--;const l=ops.slice(Math.max(0,i-1));if(l[0]?.[0]==='c')l.shift();return !l.length||l.length===1&&l[0][0]==='o'?'':ptText(l)};
function ptWrite(online){if(!ptOn?.E)return;clearTimeout(ptOn.wait);const p=ptSaves(ptOn.E.ops);if(p===(ptRow(ptOn.o)?.p||''))return;S.x['paint.'+ptOn.o]={t:now(),p};online?save():putLocal()}
const ptHang=d=>{if((ptRow(PTFRAME)?.d||'pic-sail')!==d)S.x['paint.'+PTFRAME]={t:now(),d}};
// Leaving by any way at all keeps what you have done
function ptLeave(){if(!ptOn)return;const me=ptOn;if(me.E){if(me.changed){ptWrite(1);const l=ptLook(me.h.id);if(l)ptKeepShot(me.h.id,l.key,ptShot(me.E,me.h.id))}me.E.done()}me.size?.disconnect();ptOn=null;save();render()}
async function ptOpen(id){const h=ptWare(id);if(!h||!S.own[id])return;if(ptOn)ptLeave();const o=ptOf(id),me=ptOn={h,o,z:1,px:0,py:0,fit:1,kx:null,fingers:new Map()};
 const pics=id===PTFRAME;sheet('paint',`Paint your ${ptName(h)}`,`<div class="ptbox${pics?' pics':''}">${pics?ptPicks(o):''}<section class="easel" aria-label="Your painting"><div class="ptstage" data-tool="${ptMe.tool}"><canvas class="ptview" tabindex="0" role="img" aria-label="Your ${esc(ptName(h))} to paint. Arrow keys move, Enter paints."></canvas><div class="pthome" hidden></div><i class="pttip"></i></div>
 <div class="ptsay"><p role="status">Getting your paints out…</p><button class="link" data-act="pt-home" aria-pressed="false">See it at home</button></div>
 <div class="ptrow"><button class="soft" data-act="pt-undo">Undo</button><button class="soft sq" data-act="pt-zoom" data-k="0.625" aria-label="Zoom out">−</button><button class="soft sq" data-act="pt-zoom" data-k="1.6" aria-label="Zoom in">+</button><button class="yes" data-act="pt-finish">Finished</button></div></section>
 <aside aria-label="Paints and brushes"><div class="pttools" role="group" aria-label="Paint with"></div><div><div class="ptpans" role="group" aria-label="Colours"></div><label class="ptany"><input type="color" value="${/^#/.test(ptMe.colour)?ptMe.colour:'#c86fa8'}">Any other colour</label></div>
 <label class="ptmix"><span>More water</span><input type="range" min="1" max="5" step="1" value="${ptMe.mix}" aria-label="How strong the paint is"><span>More paint</span></label>
 <div class="ptrow"><button class="soft" data-act="pt-clear">Start again</button><button class="soft" data-act="pt-default">Use default colouring</button></div>
 <label class="set"><input type="checkbox" class="ptlock" ${ptMe.lock?'checked':''}> Keep the brush inside one part</label><p class="hint ptfeel"></p></aside></div>`);
 ptInks();ptTools();ptPans();ptWire(me);ptNearPic();
 try{await more();const E=await easelFor(o);if(ptOn!==me)return E.done();me.E=E;const p=ptRow(o)?.p;E.ops=p?ptRead(p):ptGot?.h===h?[]:[['o']];E.replay();ptPaint();ptPlace();ptWords()}
 catch{if(ptOn===me)$('.ptsay p').innerHTML='The outline didn’t load. <button class="link" data-act="pt-open" data-id="'+id+'">Try again</button>'}}
const ptSay=h=>{const e=$('.ptsay p');if(e)e.innerHTML=`<span>${h.replace(/<button class="spk[\s\S]*$/,'')}</span>${h.match(/<button class="spk[\s\S]*$/)?.[0]||''}`};
const ptColour=()=>{const c=PTCOLS.find(x=>x[0]===ptMe.colour);return !ptMe.colour?'Clean water takes paint off.':c?`<b>${c[2]}</b>, ${c[3]} ${spk(c[1])}`:'Your own colour'};
const ptWords=()=>ptSay(`${ptMe.tool==='fill'?'Tap a part to fill it.':'Draw to paint.'} ${ptColour()}`);
function ptPaint(){const {E}=ptOn,v=$('.ptview'),g=v.getContext('2d');if(v.width!==E.w||v.height!==E.h){v.width=E.w;v.height=E.h}g.clearRect(0,0,E.w,E.h);g.drawImage(E.show(),0,0);$('[data-act=pt-undo]').disabled=!E.ops.length;const b=$('[data-act=pt-finish]');b.textContent=ptEmpty()?'Use default colouring':'Finished'}
function ptPlace(){const s=$('.ptstage'),v=$('.ptview'),{E}=ptOn,W=s.clientWidth,H=s.clientHeight;ptOn.fit=Math.min(W/E.w,H/E.h);const w=E.w*ptOn.fit*ptOn.z,h=E.h*ptOn.fit*ptOn.z,hold=(p,s,S)=>s<=S?(S-s)/2:Math.min(0,Math.max(S-s,p));ptOn.px=hold(ptOn.px,w,W);ptOn.py=hold(ptOn.py,h,H);
 Object.assign(v.style,{width:E.w*ptOn.fit+'px',height:E.h*ptOn.fit+'px',transform:`translate(${ptOn.px}px,${ptOn.py}px) scale(${ptOn.z})`});const [a,b]=document.querySelectorAll('[data-act=pt-zoom]');a.disabled=ptOn.z<=1;b.disabled=ptOn.z>=5}
function ptZoom(n,x,y){const s=$('.ptstage');x??=s.clientWidth/2;y??=s.clientHeight/2;n=Math.max(1,Math.min(5,n));ptOn.px=x-(x-pt.px)*n/ptOn.z;ptOn.py=y-(y-pt.py)*n/ptOn.z;ptOn.z=n;ptPlace()}
// The room it lives in, with the painting as it is now
function ptHome(on){ptOn.home=on;const el=$('.pthome'),b=$('[data-act=pt-home]');el.hidden=!on;$('.ptview').style.visibility=on?'hidden':'';b.textContent=on?'Back to painting':'See it at home';b.setAttribute('aria-pressed',on);$('.pttip').style.display='none';if(!on)return ptWords();
 const {h}=ptOn,[x,y]=h.at,[w,H,ax,ay]=PIC[h.id],k=.5,s=$('.ptstage'),vw=460,vh=vw*s.clientHeight/s.clientWidth,X=Math.max(0,Math.min(1000-vw,x-ax*k+w*k/2-vw/2)),Y=Math.max(0,Math.min(560-vh,y-ay*k+H*k/2-vh/2)),own=`<image href="${ptShot(ptOn.E,h.id)}" x="${-ax*k}" y="${-ay*k}" width="${w*k}" height="${H*k}"/>`;
 el.innerHTML=`<svg viewBox="${X} ${Y} ${vw} ${vh}" role="img" aria-label="Your ${esc(ptName(h))} at home"><image href="art/${artAs(h.room)}-${isNight()?'night':'day'}.webp" width="1000" height="560"/>${thingsIn(h.room).map(([i,a,b])=>`<g transform="translate(${a} ${b})">${i===h.id?own:PARTS[h.room]?.[i]?.()||pic(i)}</g>`).join('')}</svg>`;ptSay(`Your <b>${esc(BY[h.id].rom)}</b> ${esc(roomOf(h))}.`)}
function ptAdd(op){const {E}=ptOn;E.add(op);if(ptText(E.ops).length>PTFULL&&!/[co]/.test(op[0])){E.undo();ptPaint();ptSay('That’s all the paint this one can hold. Undo a little, or start again.');return false}ptChanged();return true}
function ptChanged(){ptOn.changed=1;ptPaint();clearTimeout(ptOn.wait);ptOn.wait=setTimeout(()=>ptWrite(),1200)}
// A tap that lands on a line or just outside still finds the nearest part
function ptNear(x,y){for(let r=0;r<16/(ptOn.fit*ptOn.z);r+=3)for(let a=0;a<6.3;a+=r?.8:7){const p=ptOn.E.part(x+r*Math.cos(a),y+r*Math.sin(a));if(p)return p}return 0}
const ptFill=(x,y)=>{const p=ptNear(x,y);if(p&&ptAdd(['f',p,ptMe.colour,PTSTRONG[ptMe.mix]]))ptSay(ptColour())};
const ptSize=()=>PTTOOLS.find(t=>t[0]===ptMe.tool)[2]*Math.max(ptOn.E.w,ptOn.E.h)/ptOn.z;
const PTFEEL={'':'The brush follows your speed: slow is wide and dark, quick is thin and dry.',pressure:'The brush follows how hard you press.',force:'The brush follows how hard you press.',fingertip:'The brush follows how flat your fingertip is.'};
/* How hard is the brush pressed? A pen says so. Some phones do, as force or as a bigger fingertip, and so does a Mac trackpad in Safari.
   A number that never changes tells us nothing, so a reading only counts once it has moved. Otherwise it comes from speed: slow is heavy, quick is light. */
const ptFelt={force:0,by:'',lo:{},hi:{}};
function ptReading(e){for(const [k,v] of [['pressure',e.pressure],['force',ptFelt.force],['fingertip',e.pointerType==='touch'?Math.max(e.width,e.height):0]]){if(!(v>0))continue;const id=e.pointerType+k,lo=ptFelt.lo[id]=Math.min(ptFelt.lo[id]??v,v),hi=ptFelt.hi[id]=Math.max(ptFelt.hi[id]??v,v);
  if(hi-lo<(k==='fingertip'?6:.06))continue;ptFelt.by=k;return k==='pressure'&&e.pointerType==='pen'?Math.min(1,v*1.25):(v-lo)/(hi-lo)}return null}
function ptPress(e){const st=ptOn.st,real=ptReading(e),dt=Math.max(1,e.timeStamp-st.t),far=Math.hypot(e.clientX-st.cx,e.clientY-st.cy);st.t=e.timeStamp;st.cx=e.clientX;st.cy=e.clientY;
 st.v+=(far/dt-st.v)*Math.min(1,dt/45);const speed=1.02/(1+(st.v/.75)**1.3),want=Math.max(.06,Math.min(1,real==null?speed:real*.75+speed*.25));return st.p+=(want-st.p)*Math.min(1,dt/55+.06)}
function ptStep(x,y,p){const st=ptOn.st;if(ptMe.lock&&!st.part)st.part=ptOn.E.part(x,y);const l=st.pts,n=l.length,v=Math.round(p*100);x=Math.max(0,Math.min(ptOn.E.w,x));y=Math.max(0,Math.min(ptOn.E.h,y));
 if(n&&Math.hypot(x-l[n-3],y-l[n-2])<Math.max(1.5,st.size*.1)){if(v>l[n-1])l[n-1]=v;return}l.push(Math.round(x),Math.round(y),v)} // resting in one place lets more paint out
// Lifting off while still moving leaves a tapered end
function ptTaper(){const {pts:l,v,size}=ptOn.st,n=l.length/3;if(n<4||v<.12)return;let d=0;const reach=size*Math.min(1.6,.5+v*1.2);for(let i=n-1;i>0&&d<reach;i--){l[i*3+2]=Math.round(l[i*3+2]*Math.min(1,.1+d/reach));d+=Math.hypot(l[i*3]-l[i*3-3],l[i*3+1]-l[i*3-2])}}
function ptWire(me){const s=$('.ptstage'),v=$('.ptview'),tip=$('.pttip'),F=me.fingers,q=s=>$('.ptbox '+s),spot=e=>{const r=v.getBoundingClientRect();return [(e.clientX-r.left)*me.E.w/r.width,(e.clientY-r.top)*me.E.h/r.height]},op=()=>['b',me.st.part,ptMe.colour,PTSTRONG[ptMe.mix],+me.st.size.toFixed(1),me.st.pts];let pan=null,frame=0;const live=()=>ptOn===me&&me.E&&!me.home;
 const ring=(x,y,min)=>{const d=Math.max(min,ptSize()*me.fit*me.z);Object.assign(tip.style,{display:'block',width:d+'px',height:d+'px',transform:`translate(${x-d/2}px,${y-d/2}px)`})},show=e=>{if(!live()||ptMe.tool==='fill'||e.pointerType==='touch'&&!me.st)return tip.style.display='none';const r=s.getBoundingClientRect();ring(e.clientX-r.left,e.clientY-r.top,6)},drop=()=>{if(me.st){me.E.trial();me.st=null;ptPaint()}};
 const force=e=>{ptFelt.force=e.touches[0]?.force||0};s.addEventListener('touchstart',force,{passive:true});s.addEventListener('touchmove',force,{passive:true});s.addEventListener('webkitmouseforcewillbegin',e=>e.preventDefault());s.addEventListener('webkitmouseforcechanged',e=>{ptFelt.force=Math.max(0,(e.webkitForce||0)-1)/2});
 s.addEventListener('pointerdown',e=>{if(!live()||e.button)return;s.setPointerCapture(e.pointerId);F.set(e.pointerId,[e.clientX,e.clientY]);e.preventDefault();v.focus({preventScroll:true});
  if(F.size===2){drop();const [a,b]=[...F.values()];pan={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:me.z,m:[(a[0]+b[0])/2,(a[1]+b[1])/2],two:1};return}
  if(ptMe.tool==='fill'){pan={at:[e.clientX,e.clientY],px:me.px,py:me.py};return}
  const [x,y]=spot(e);me.E.hold();me.st={part:0,size:ptSize(),pts:[],id:e.pointerId,t:e.timeStamp,cx:e.clientX,cy:e.clientY,v:.3,p:.45};ptStep(x,y,.45);me.E.trial(op());ptPaint();show(e)});
 s.addEventListener('pointermove',e=>{if(!live())return;show(e);if(!F.has(e.pointerId))return;F.set(e.pointerId,[e.clientX,e.clientY]);
  if(pan?.two){if(F.size<2)return;const [a,b]=[...F.values()],r=s.getBoundingClientRect(),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];me.px+=m[0]-pan.m[0];me.py+=m[1]-pan.m[1];pan.m=m;return ptZoom(pan.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pan.d,m[0]-r.left,m[1]-r.top)}
  if(pan){const dx=e.clientX-pan.at[0],dy=e.clientY-pan.at[1];if(Math.hypot(dx,dy)>9)pan.moved=1;if(pan.moved&&me.z>1){me.px=pan.px+dx;me.py=pan.py+dy;ptPlace()}return}
  if(me.st?.id!==e.pointerId)return;const l=e.getCoalescedEvents?.();for(const k of l?.length?l:[e])ptStep(...spot(k),ptPress(k));frame||=requestAnimationFrame(()=>{frame=0;if(ptOn===me&&me.st){me.E.trial(op());ptPaint()}})});
 const lift=e=>{if(!F.delete(e.pointerId)||ptOn!==me||!me.E)return;if(e.type==='pointercancel'){drop();pan=null;return}if(pan){const p=pan;if(!F.size)pan=null;if(!p.two&&!p.moved&&live())ptFill(...spot(e));return}
  const st=me.st;if(st?.id!==e.pointerId)return;if(st.pts.length===3)st.pts[2]=Math.max(80,st.pts[2]);else ptTaper();st.pts=ptThin(st.pts,st.size);const o=op();me.E.trial();me.st=null;if(ptMe.lock&&!o[1])return ptPaint();if(ptAdd(o))ptSay(ptColour());q('.ptfeel').textContent=PTFEEL[ptFelt.by]};
 s.addEventListener('pointerup',lift);s.addEventListener('pointercancel',lift);s.addEventListener('pointerleave',()=>tip.style.display='none');
 s.addEventListener('wheel',e=>{if(!live())return;const r=s.getBoundingClientRect();if(e.ctrlKey){e.preventDefault();ptZoom(me.z*Math.exp(-e.deltaY*.01),e.clientX-r.left,e.clientY-r.top)}else if(me.z>1){e.preventDefault();me.px-=e.deltaX;me.py-=e.deltaY;ptPlace()}},{passive:false});
 // By keyboard: arrows move a ring, Enter fills or leaves a dab
 v.addEventListener('keydown',e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!live()||!m&&!/^( |Enter)$/.test(e.key))return;e.preventDefault();const {E}=me,k=Math.max(E.w,E.h)/(e.shiftKey?100:30);if(me.kx==null){me.kx=E.w/2;me.ky=E.h/2}
  if(m){me.kx=Math.max(0,Math.min(E.w-1,me.kx+m[0]*k));me.ky=Math.max(0,Math.min(E.h-1,me.ky+m[1]*k))}else if(ptMe.tool==='fill')ptFill(me.kx,me.ky);else{const p=ptNear(me.kx,me.ky);if(p&&ptAdd(['b',ptMe.lock?p:0,ptMe.colour,PTSTRONG[ptMe.mix],+ptSize().toFixed(1),[Math.round(me.kx),Math.round(me.ky),85]]))ptSay(ptColour())}
  ring(me.px+me.kx*me.fit*me.z,me.py+me.ky*me.fit*me.z,16)});v.addEventListener('blur',()=>tip.style.display='none');
 q('').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();EXTRA['pt-undo']()}});
 q('.ptany input').addEventListener('input',e=>{ptMe.colour=e.target.value;for(const b of document.querySelectorAll('.ptpans button'))b.setAttribute('aria-pressed',false)});q('.ptany input').addEventListener('change',e=>{const c=e.target.value;ptMe.mine=[...ptMe.mine.filter(x=>x!==c),c].slice(-7);ptMe.colour=c;ptPans();if(live())ptWords()});
 q('.ptmix input').addEventListener('input',e=>{ptMe.mix=+e.target.value});q('.ptlock').addEventListener('change',e=>{ptMe.lock=e.target.checked});q('.ptfeel').textContent=PTFEEL[ptFelt.by];
 me.size=new ResizeObserver(()=>{if(ptOn===me&&me.E)me.home?ptHome(true):ptPlace()});me.size.observe(s)}
const PTDROP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C8 9 6 12 6 15a6 6 0 0 0 12 0c0-3-2-6-6-12Z" fill="#7cc0d6" stroke="#2a6f86" stroke-width="1.6"/></svg>',PTPOUR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 12 4l8 8-8 8Z" fill="#fff" stroke="#3b231d" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 12h14l-7 7Z" fill="#b93a2a"/><path d="M21 14c-1.500 2.200-2 3-2 4a2 2 0 0 0 4 0c0-1-.5-1.800-2-4Z" fill="#b93a2a"/></svg>';
function ptPans(){$('.ptpans').innerHTML=[...PTCOLS,...ptMe.mine.map(c=>[c,'','','your colour '+c])].map(([c,,rom,en])=>`<button class="${c?'':'water'}" ${c?`style="--c:${c}"`:''} data-act="pt-colour" data-c="${c}" aria-pressed="${ptMe.colour===c}" aria-label="${rom?rom+', ':''}${en}">${c?'':PTDROP}</button>`).join('')}
function ptTools(){$('.ptstage').dataset.tool=ptMe.tool;$('.pttools').innerHTML=PTTOOLS.map(([id,n],i)=>`<button data-act="pt-tool" data-t="${id}" aria-pressed="${ptMe.tool===id}">${i?`<i style="--d:${[0,5,12,22,34][i]}px"></i>`:PTPOUR}<span>${n}</span></button>`).join('')}
Object.assign(EXTRA,{'pt-open':b=>ptOpen(b.dataset.id),
 'pt-plain':()=>{const h=ptGot?.h;if(h)ptHung(h)},
 'pt-pic':b=>{const id=b.dataset.id;if(ptOn){if(ptOn.o===id)return;const {h}=ptOn;ptLeave();ptHang(id);save();ptOpen(h.id).then(()=>$(`.ptpics [data-id=${id}]`)?.focus({preventScroll:true}))}
  else{ptHang(id);save();for(const x of document.querySelectorAll('.ptpics button'))x.setAttribute('aria-pressed',x===b);const c=$('.ptways canvas');c.dataset.ink=id;ptInk(c,id).catch(()=>{});ptPlainPic()}say(PTPICS.find(p=>p.id===id).th)},
 'pt-tool':b=>{ptMe.tool=b.dataset.t;ptTools();$(`.pttools [data-t=${ptMe.tool}]`).focus({preventScroll:true});if(ptOn.home)ptHome(false);else ptWords()},
 // The first time you pick up a colour, you hear what it is
 'pt-colour':b=>{const c=ptMe.colour=b.dataset.c,w=PTCOLS.find(x=>x[0]===c);ptPans();$(`.ptpans [data-c="${c}"]`)?.focus({preventScroll:true});if(ptOn.home)ptHome(false);else ptWords();if(w?.[1]&&!ptMe.heard.has(c)){ptMe.heard.add(c);say(w[1])}},
 'pt-undo':()=>{if(!ptOn?.E)return;if(ptOn.home)ptHome(false);if(ptOn.E.undo())ptChanged()},'pt-zoom':b=>ptOn?.E&&!ptOn.home&&ptZoom(ptOn.z*b.dataset.k),'pt-home':()=>ptOn?.E&&ptHome(!ptOn.home),
 'pt-clear':()=>{if(!ptOn?.E)return;if(ptOn.home)ptHome(false);if(ptAdd(['c']))ptSay('A clean start. Undo brings your painting back.')},'pt-default':()=>{if(!ptOn?.E)return;if(ptOn.home)ptHome(false);if(ptAdd(['o']))ptSay('The colours it comes in. Undo brings your painting back.')},
 'pt-finish':()=>{if(!ptOn)return;const {h,changed}=ptOn;ptLeave();ptHung(h,changed)}});
$('#sheet').addEventListener('close',()=>{if($('#sheet').open)return;ptLeave();ptGot=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ptOn?.changed)ptWrite(1)});
