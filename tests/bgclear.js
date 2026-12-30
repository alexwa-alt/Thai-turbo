// People in the background never hide something you have to tap, in any place that has them. Measured on what is actually painted, not on the boxes around it.
// Only one walker is on show at a time, so what can be covered at once is everyone in sits and one walker at one of their stops. A chair that moves is checked before and after.
const {run,seed}=require('./lib');

// Runs inside the game, so it can't use anything from outside. key is the entry in MORE.places; d is the data to check (the game's own unless a fault is being planted)
const check=async(key,d)=>{
 d??=MORE.places[key];const W=1000,H=560; // the picture at half size: 1 pixel is 2 units of the 2000 by 1120 picture
 await Promise.all([1,2,3].map(n=>sprites(n).catch(()=>{})));
 const svg=$('#scene .fg svg'),base=svg.getScreenCTM().inverse(),cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const cx=cv.getContext('2d',{willReadFrequently:true}),load=u=>{const id=u.split('#')[1];return grab(u.startsWith('data:image/gif')&&id?artOf(id):u)};
 const wipe=()=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,H);cx.fillStyle=cx.strokeStyle='#000'};
 // the solid pixels of whatever has just been drawn
 const read=()=>{const p=cx.getImageData(0,0,W,H).data,l=[];for(let i=0;i<W*H;i++)if(p[i*4+3]>128)l.push(i);return l};
 const box=l=>{let a=W,b=H,c=0,e=0;for(const i of l){const x=i%W,y=i/W|0;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);e=Math.max(e,y)}return [a,b,c,e]};
 // without its outermost pixel, so that a touch within 2 units doesn't count
 const inner=l=>{const s=new Set(l);return l.filter(i=>s.has(i-1)&&s.has(i+1)&&s.has(i-W)&&s.has(i+W))};
 // draws part of the scene where the scene has it
 const paint=async els=>{wipe();for(const e of els){const m=base.multiply(e.getScreenCTM()),t=e.tagName,n=a=>+e.getAttribute(a)||0;cx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f);
   if(t==='image'){const i=await load(e.getAttribute('href')),k=Math.min(n('width')/i.naturalWidth,n('height')/i.naturalHeight),w=i.naturalWidth*k,h=i.naturalHeight*k;cx.drawImage(i,n('x')+(n('width')-w)/2,n('y')+(n('height')-h)/2,w,h);continue}
   if(getComputedStyle(e).fill==='none'||e.getAttribute('fill')==='transparent')continue;
   if(t==='rect')cx.fillRect(n('x'),n('y'),n('width'),n('height'));else if(t==='path')cx.fill(new Path2D(e.getAttribute('d')));
   else if(t==='circle'||t==='ellipse'){if(+getComputedStyle(e).fillOpacity<.5||/^#\w{6}[0-7]\w$/.test(e.getAttribute('fill')))continue;cx.beginPath();cx.ellipse(n('cx'),n('cy'),n('r')||n('rx'),n('r')||n('ry'),0,0,7);cx.fill()}
   else if(t==='text'){const b=e.getBBox();cx.fillRect(b.x,b.y,b.width,b.height)}}
  return read()};
 const shapes=e=>[...e.querySelectorAll('image,rect,path,circle,ellipse,text')].filter(x=>!x.closest('.tag')||e.matches('.tag'));

 // what has to be tapped
 const targets=[],add=(name,kind,l)=>targets.push({name,kind,l,in:inner(l),b:box(l)});
 for(const e of svg.querySelectorAll('.hit,.tag')){
  if(e.matches('.tag')){const t=e.querySelector('text');add('name tag “'+t.textContent+'”','text',await paint([t]));continue}
  if(e.matches('.who')){const who=e.dataset.who;add(who,'who',await paint(shapes(e).filter(x=>!x.closest('.bob'))));
   add(who+'’s speech bubble or mark','text',await paint(shapes(e.querySelector('.bob'))));
   // the quest mark takes the bubble's place when this person has something for you
   const [a,b]=TALK[who]||[34,-98],g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=pic('mark',a-4,b);e.append(g);add(who+'’s quest mark','text',await paint(shapes(g)));g.remove();continue}
  add((e.dataset.act||'thing')+' '+(e.dataset.id??e.dataset.i??''),'thing',await paint(shapes(e)))}
 // the bathroom door is part of the painting too, and its exit sign is what you see. The fish pond is part of the painting, so its button has nothing of its own to see
 const empty=targets.filter(t=>!t.l.length&&!targets.some(o=>o.name===t.name&&o.l.length)&&t.name!=='thing bplaa'&&!/ bplaa$/.test(t.name)).map(t=>'nothing painted for '+t.name);

 // one background person as the game draws them: their picture, with their speech mark if they can have one, and the button you tap
 const probe=document.createElement('div');probe.className='live folk';$('#scene').append(probe);const cache=new Map;
 const person=async(o)=>{const id=JSON.stringify(o);if(cache.has(id))return cache.get(id);
  probe.innerHTML=bgFigure(o,o);const el=probe.firstChild,s=o.s,[bw,bh,ox,oy]=BOX,css=(e,p)=>parseFloat(e.style[p])/100;wipe();
  const at=()=>cx.setTransform(s/2,0,0,s/2,(o.x-ox*s)/2,(o.y-oy*s)/2);
  for(const g of el.querySelectorAll('img')){const i=await load(g.getAttribute('src')),x=css(g,'left')*bw,y=css(g,'top')*bh,w=css(g,'width')*bw,h=w*i.naturalHeight/i.naturalWidth;
   const [px,py]=g.style.transformOrigin.split(' ').map((v,n)=>parseFloat(v)/100*(n?h:w)),rest=parseFloat(getComputedStyle(g).rotate)||0;
   // an arm that sips or reaches is drawn at both ends of its movement
   for(const deg of g.classList.contains('sip')?[0,-46]:g.classList.contains('reach')?[-138,-152]:[rest]){at();if(o.face<0){cx.translate(2*ox,0);cx.scale(-1,1)}cx.translate(x+px,y+py);cx.rotate(deg*Math.PI/180);cx.drawImage(i,-px,-py,w,h)}}
  const says=el.querySelector('.says');
  if(says){at();const c=getComputedStyle(says),W0=el.offsetWidth,part=v=>parseFloat(v)/W0*bw;cx.translate(part(c.left),part(c.top));const k=part(c.width)/46;cx.scale(k,k);cx.fill(new Path2D(says.querySelector('path').getAttribute('d')))}
  const m=new Uint8Array(W*H);for(const i of read())m[i]=1;
  const r={m,name:o.id+' at '+o.x+','+o.y,tap:o.talk&&[(o.x-ox*s)/2,(o.y-oy*s)/2,(o.x+(bw-ox)*s)/2,(o.y+(bh-oy)*s)/2],painted:m.includes(1)};cache.set(id,r);return r};

 const found=new Map,fail=(t,who,how,n)=>{const k=who+' covers '+t.name+' ('+how;if(!(found.get(k)>=n))found.set(k,n)};
 const test=ps=>{for(const t of targets){const has=(i)=>ps.filter(p=>p.m[i]),share=l=>l.length?l.filter(i=>has(i).length).length/l.length*100:0,blame=l=>[...new Set(l.flatMap(i=>has(i).map(p=>p.name)))].join(' and ');
   const all=share(t.l),[a,b,c,e]=t.b,mid=((b+e)>>1)*W+((a+c)>>1);
   if(t.kind==='thing'){if(all>15)fail(t,blame(t.l),'% of it',all);if(has(mid).length)fail(t,blame([mid]),'% of it, its centre included',all)}
   if(t.kind==='who'){const head=t.in.filter(i=>(i/W|0)<b+(e-b+1)/3);if(share(head)>0)fail(t,blame(head),'% of the head',share(head));if(all>15)fail(t,blame(t.l),'% of the body',all)}
   if(t.kind==='text'&&share(t.in)>0)fail(t,blame(t.in),'% of it',share(t.in));
   for(const p of ps)if(p.tap&&(a+c)/2>p.tap[0]&&(a+c)/2<p.tap[2]&&(b+e)/2>p.tap[1]&&(b+e)/2<p.tap[3])fail(t,p.name,'% painted; its centre is inside the area that opens their chat',all)}};

 const sits=d.sits||[],walk=d.walks,stops=walk?.stops||[],unpainted=[];
 for(const after of sits.some(c=>c.moves)?[0,1]:[0]){
  const seen=async o=>{const p=await person({...o,talk:after?0:o.talk?.[0]});if(!p.painted)unpainted.push('nothing painted for '+p.name);return p};
  const still=[];for(const c of sits){const [x,y]=after&&c.moves||[c.x,c.y];still.push(await seen({...c,x,y}))}
  test(still);
  for(const c of walk?.who||[])for(const [n,[x]] of stops.entries())test([...still,await seen({...c,x,y:walk.y,s:walk.s,face:x<(n?stops[n-1][0]:walk.from)?-1:1})])}
 probe.remove();
 return {targets:targets.length,main:targets.filter(t=>t.kind==='who').map(t=>({name:t.name,x:(t.b[0]+t.b[2]),y:(t.b[1]+t.b[3])})),things:targets.filter(t=>t.kind==='thing').map(t=>({name:t.name,x:(t.b[0]+t.b[2]),y:(t.b[1]+t.b[3])})),
  fails:[...new Set([...empty,...unpainted,...[...found].map(([k,n])=>k.replace('(%',`(${Math.ceil(n)}%`)+')')])]}};

// Goes to the place an entry is for. 'cafeopen' is the café once it has opened. Every word is met, so every name tag shows, and everything for your house is bought.
const go=key=>{for(const w of WORDS)S.intro[w.id]=1;S.own={...S.own,...Object.fromEntries(HOMEWARE.map(h=>[h.id,1]))};
 if(key==='cafeopen')S.st.cafe={e:4,s:0,n:0};else delete S.st.cafe;travel(key==='cafeopen'?'newcafe':key)};

run(async({ok,open})=>{
 const began=Date.now();
 await Promise.all([['phone',{phone:true}],['laptop',{}]].map(async([T,o])=>{
  const g=await open({...o,state:seed({set:{}})}),keys=await g.ev(()=>Object.keys(MORE.places));
  keys.sort((a,b)=>['cafe','pharm'].includes(b)-['cafe','pharm'].includes(a));
  for(const key of keys){await g.ev(go,key);const r=await g.ev(check,key);
   ok(`${T} ${key}: nobody in the background covers anything to tap`,r.targets>0&&!r.fails.length,r.fails.length?r.fails.join('; '):r.targets?'':'found nothing to tap');
   // the test itself: a person put squarely on an item, then on the main character, has to be noticed
   if(key!==keys[0])continue;
   for(const [what,t] of [['an item',r.things[0]],['the main character',r.main[0]]]){
    const bad=await g.ev(async(check,key,t)=>(await eval("("+check+")")(key,{sits:[{id:'zman',x:t.x,y:t.y+135,s:1,face:1}]})).fails,String(check),key,t);
    ok(`${T} a person put on ${what} is caught`,bad.some(f=>f.startsWith('zman')&&f.includes('covers '+t.name)),bad.join('; '))}}
 }));
 ok('finishes in under 60 seconds',Date.now()-began<60000,Math.round((Date.now()-began)/1000)+' s')});
