// The three areas, between the home screen and the places: what they're called. Their pictures are in scenes/.
// Then everything that moves in the road trip's places. Pictures are 2000 by 1120.
const AREAS={
 town:{name:'Around Bangkok',rom:'nai grung-tâyb',head:'Where in Bangkok?',unit:'places',line:L('จะไปไหนในกรุงเทพ','jà bpai nǎi nai grung-tâyb?','Where are you going in Bangkok?'),alt:'A painted view of Sukhumvit Road: the Skytrain passes overhead, a fruit seller pushes her cart, and traffic goes by a row of shops'},
 house:{name:'In the home',rom:'têe bâan',head:'Which room?',unit:'rooms',line:L('จะเข้าห้องไหน','jà kâo hôhng nǎi?','Which room are you going into?'),alt:'A painted condo with its front wall taken away, showing the laundry balcony, bathroom, kitchen, living room and bedroom, with a pool in front'},
 village:{name:'Out in the village',rom:'nai mùu-bâan',head:'Where in the village?',unit:'places',line:L('จะไปไหนในหมู่บ้าน','jà bpai nǎi nai mùu-bâan?','Where are you going in the village?'),alt:'A painted Thai village: a temple, rice fields and market stalls beside a canal, with a buffalo, a kite and a boat'},
 upcountry:{name:'Upcountry',rom:'dtàang-jang-wàd',head:'Where upcountry?',unit:'places',line:L('จะไปไหนดี','jà bpai nǎi dee?','Where shall we go?'),alt:'Painted hills in the mist: a small van climbs a winding road to the pass, and below, friends sit by a fire beside a wooden terrace'}};
const UPCOUNTRY=new Set(['vans','roadside','guest']); // the places listed there
// rig: several parts that travel together. part = [picture, x, y, size, class, css]; x and y are where its own anchor sits, measured from the rig's anchor.
const SIZE=id=>LSPR[id]||PIC[id], SRC=id=>LSPR[id]&&!SMALL.has(id)?`art/v-${id}.webp`:artOf(id);
const part=(w,h,ox,oy,[id,x,y,s=1,cls='',css=''])=>{const [pw,ph,ax,ay]=SIZE(id);return `<img alt="" src="${SRC(id)}" class="${cls}" style="left:${pct((ox+x-ax*s)/w*100)};top:${pct((oy+y-ay*s)/h*100)};width:${pct(pw*s/w*100)};transform-origin:${pct(ax/pw*100)} ${pct(ay/ph*100)};${css}">`};
const rig=(cls,x,y,s,parts,o={})=>{const w=o.w||600,h=o.h||500,ox=w/2,oy=h-(o.b??40);return `<div class="rig ${cls}" style="left:${pct((x-ox*s)/20)};top:${pct((y-oy*s)/11.2)};width:${pct(w*s/20)};aspect-ratio:${w}/${h};transform-origin:50% ${pct(oy/h*100)}"><div class="ride ${o.ride||''}">${parts.map(p=>typeof p==='string'?p:part(w,h,ox,oy,p)).join('')}</div></div>`};
const beam=(x,y)=>`<i class="light" style="left:${x}%;top:${y}%"></i>`;
const swing=(id,x,y,s,a,d,i=0,cls='sway2')=>at(id,x,y,s,cls,`--a:${a}deg;--d:${d}s;--w:-${(i*.7).toFixed(1)}s`);
const vapour=(x,y,s,i=0)=>at('zsteam',x,y,s,'vapour',`--w:-${i*.9}s`);
const birds=(cls,y,n=3)=>`<div class="rig ${cls}" style="left:0;top:${pct(y/11.2)};width:12%;aspect-ratio:240/110">${Array.from({length:n},(_,i)=>{const q=[40+i*62,30+(i%2)*34];return `<div class="bird" style="left:${pct(q[0]/2.4)};top:${pct(q[1]/1.1)};--w:-${i*.23}s">${part(60,40,30,20,['zwing',4,-2,.5,'flap'])}${part(60,40,30,20,['zbirdb',0,0,.5])}</div>`}).join('')}</div>`;
const WHEEL=(x,y,k)=>['zwheel',x,y,k,'whl'];
// The road trip's own parts. A fire is three flames that lean and stretch, with the logs in front.
const VANP=[['zvan',0,0],['zwh',-160,-34,1,'whl'],['zwh',150,-34,1,'whl']], COACHP=[['zcoach',0,0],['zwh',-240,-36,1.06,'whl'],['zwh',-160,-36,1.06,'whl'],['zwh',200,-36,1.06,'whl']];
const mists=l=>l.map(([x,y,s],i)=>at('zmist',0,y,s,'cloud mist',`--x:${x};--d:${[210,260,180][i%3]}s;--w:-${((x+500)/3000*[210,260,180][i%3]).toFixed(1)}s`)).join('');
const FLAMES=[['zflamb',-34,4,.62,1.1,.3],['zflame',38,4,.6,.8,.5],['zflame',0,0,1.12,1,0]];
const fire=(x,y,s,night)=>(night?`<i class="flick" style="position:absolute;border-radius:50%;background:#ffb84a;opacity:.16;left:${pct((x-190*s)/20)};top:${pct((y-200*s)/11.2)};width:${pct(380*s/20)};aspect-ratio:1.5"></i>`:'')+FLAMES.map(([id,a,b,k,d,w])=>at(id,x+a*s,y+(b-14)*s,k*s,'flick',`--d:${d}s;--w:-${w}s`)).join('')+at('zlogs',x,y,s)+[0,1,2].map(i=>vapour(x+(i-1)*16*s,y-150*s,s*.8,i)).join('');
const fireflies=(n,x0,x1,y0,y1)=>Array.from({length:n},(_,i)=>at('starn',x0+chance(i+11)*(x1-x0),y0+chance(i+41)*(y1-y0),.3,'star',`--d:${(1.6+chance(i+5)*2.6).toFixed(1)}s;--w:-${(chance(i+31)*5).toFixed(1)}s`)).join('');
// Sky in a place painted in one piece: stars, sun ring, clouds and birds, kept inside the open part of the picture. clip = a CSS clip-path shape; y0 to y1 = where stars may be.
const skyOf=(p,m,[clip,x0,x1,y0,y1],more='')=>`<div style="position:absolute;inset:0;clip-path:${clip}">${scatter(m==='d'?0:Math.round((x1-x0)/36),x0,x1,y0,y1).map(([x,y],i)=>[i,x,y]).filter(([,x,y])=>Math.hypot(x-LIVE[p].orb[0],y-LIVE[p].orb[1])>LIVE[p].orb[2]+46).map(([i,x,y])=>at('star'+m,x,y,(.42+chance(i)*.3)/1.25,'star',`--d:${(2.2+chance(i+5)*3.6).toFixed(1)}s;--w:-${(chance(i+31)*6).toFixed(1)}s`)).join('')}${at('ring',LIVE[p].orb[0],LIVE[p].orb[1],LIVE[p].orb[2]/100,'ring')}${cloudsOf(p,m)}${more}</div>`;
// A fan on the ceiling, seen from the side: the blades turn flat on, then the whole wheel is squashed.
const ceiling=(x,y,s)=>`<i style="position:absolute;left:${pct((x-3)/20)};top:7%;width:.3%;height:${pct((y-78)/11.2)};background:#5b6470"></i><div style="position:absolute;left:${pct((x-170*s)/20)};top:${pct((y-170*s)/11.2)};width:${pct(17*s)};aspect-ratio:1;transform:scaleY(.2)">${part(340,340,170,170,['zcfan',0,0,1,'spin slow'])}</div>`;
const PLACE_ART={
 vans:(m,night)=>skyOf('vans',m,['inset(0 36.6% 0 2.7%)',60,1260,110,350],
   rig('coach',0,752,.5,[night?beam(97,72):'',...COACHP],{w:760,ride:'putter2'})+rig('pickup',0,756,.5,[night?beam(97,68):'',['zload',0,-116],['zpickup',0,0],WHEEL(-176,-42,1.2),WHEEL(188,-42,1.2)],{ride:'putter2'})
   +rig('tuk2',0,800,.8,[night?beam(82,70):'',['tukbody',0,0],['tukwheel',-92,-36,1,'whl'],['tukwheel',104,-36,1,'whl']],{ride:'putter2'})+birds('flock',150))
  +ceiling(540,176,.95)+ceiling(1700,176,.95)+[[180,0],[1160,1],[1530,0]].map(([x,k],i)=>swing(k?'zlamp':'zlampy',x,100,.6,4,3.2+i*.3,i)).join('')
  +rig('dog',870,1070,.9,[['zdtail',-58,-6,1,'wag'],['zdog',0,0]],{w:200,h:120,ride:'doze'}),
 roadside:(m,night)=>skyOf('roadside',m,['none',10,1990,16,210])
  +rig('coach',0,692,.5,[night?beam(97,72):'',...COACHP],{w:760,ride:'putter2'})
  +rig('van',0,726,.52,[night?beam(92,72):'',...VANP],{ride:'putter2'})
  +rig('pickup',0,726,.52,[night?beam(97,68):'',['zload',0,-116],['zpickup',0,0],WHEEL(-176,-42,1.2),WHEEL(188,-42,1.2)],{ride:'putter2'})
  +rig('rider',0,694,.6,[night?beam(82,68):'',['zrider',0,0],WHEEL(-92,-40,1.1),WHEEL(108,-40,1.1)],{ride:'putter2'})
  +[['zhen',1300,976,.7],['zchick',1350,984,.8],['zchick',1256,990,.8]].map(([id,x,y,s],i)=>at(id,x,y,s,'peck',`--w:-${i*1.3}s;--d:${3.4+i*.5}s${i%2?';scale:-1 1':''}`)).join('')+birds('flock',90,3),
 guest:(m,night)=>skyOf('guest',m,['polygon(15% 0,14% 7.3%,35.8% 29.8%,35.8% 100%,100% 100%,100% 0)',480,1990,16,270])+mists([[900,610,.8],[1700,640,.7]]).replace(/^/,'<div style="position:absolute;inset:0;clip-path:inset(0 0 0 32.6%)">')+'</div>'
  +swing('zlamp',90,352,.7,4,3.4,0)+swing('zlampy',570,352,.7,4,3.1,1)
  +rig('tom',250,950,.72,[['ztail',-50,-6,1,'wag'],['zcat',0,0]],{w:200,h:120,ride:'doze'})+(night?fireflies(12,760,1960,730,900):'')+birds('flock',120)};
// Timetables: [seconds, where, facing]. r = wheel size, st = stride; legs and wheels turn only while it moves. t0 = where the picture starts.
const TIMES={
 vans:[{q:'.coach',D:40,t0:36,r:36,at:[[0,-460,1],[9,1700,1],[40,1700,1]]},{q:'.pickup',D:33,t0:18,r:31,at:[[0,1600,-1],[8,-420,-1],[33,-420,-1]]},{q:'.tuk2',D:27,t0:2.4,r:40,at:[[0,-300,1],[7,1600,1],[27,1600,1]]},{q:'.flock',D:42,t0:8,at:[[0,-300,1],[24,2100,1],[42,2100,1]]}],
 roadside:[{q:'.coach',D:47,t0:40,r:36,at:[[0,2460,-1],[10,-460,-1],[47,-460,-1]]},{q:'.van',D:39,t0:27,r:34,at:[[0,-360,1],[8,2360,1],[39,2360,1]]},{q:'.pickup',D:31,t0:4,r:31,at:[[0,-360,1],[8,2360,1],[31,2360,1]]},{q:'.rider',D:25,t0:10,r:34,at:[[0,2300,-1],[9,-300,-1],[25,-300,-1]]},{q:'.flock',D:44,t0:12,at:[[0,-300,1],[26,2100,1],[44,2100,1]]}],
 guest:[{q:'.flock',D:44,t0:16,at:[[0,-300,1],[26,2100,1],[44,2100,1]]}]};
function runArea(el,p){const cq=n=>`${(n/20).toFixed(2)}cqw`;
 for(const m of TIMES[p]){const x=el.querySelector(m.q);if(!x)continue;const go=(e,k)=>{const a=e.animate(k,{duration:m.D*1000,iterations:Infinity});a.currentTime=m.t0*1000;if(still())a.pause()};
  const ez=m.st?'linear':'ease-in-out';go(x,m.at.map(([t,v,d=1])=>({offset:t/m.D,translate:m.y?`0 ${cq(v)}`:cq(v),...(m.y||!m.at[0][2]?{}:{scale:`${d} 1`}),easing:ez})));
  if(m.r){let a=0;const k=m.at.map(([t,v],i)=>{const o=m.at[i-1];if(o&&t-o[0]>.05)a+=Math.abs(v-o[1])/m.r*57.3;return {offset:t/m.D,rotate:`${a.toFixed(0)}deg`,easing:ez}});x.querySelectorAll('.whl').forEach(e=>go(e,k))}
  if(m.st){const k=[];let sg=1;m.at.forEach(([t,v],i)=>{const o=m.at[i-1];if(!o)return k.push([t,0]);const n=t-o[0]>.05?Math.round(Math.abs(v-o[1])/m.st):0;for(let j=0;j<n;j++){k.push([o[0]+(j+.5)/n*(t-o[0]),sg]);sg=-sg}k.push([t,0])});
   const f=(q,A)=>x.querySelectorAll(q).forEach(e=>go(e,k.map(([t,z])=>({offset:t/m.D,rotate:`${z*A}deg`,easing:'ease-in-out'}))));const A=20;f('.lega',A);f('.legb',-A);f('.arm',-A*1.1)}}}
