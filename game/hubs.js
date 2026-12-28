// The three areas, between the home screen and the places: what they're called, and everything that moves in their pictures.
// Pictures are 2000 by 1120. Paintings and moving parts come from naa-dee-art/paint7.js.
const AREAS={
 town:{name:'Around Bangkok',rom:'nai grung-têep',head:'Where in Bangkok?',unit:'places',line:L('จะไปไหนในกรุงเทพ','jà bpai nǎi nai grung-têep?','Where are you going in Bangkok?'),alt:'A painted view of Sukhumvit Road: the Skytrain passes overhead, a fruit seller pushes her cart, and traffic goes by a row of shops'},
 house:{name:'In the home',rom:'têe bâan',head:'Which room?',unit:'rooms',line:L('จะเข้าห้องไหน','jà kâo hôhng nǎi?','Which room are you going into?'),alt:'A painted condo with its front wall taken away, showing the laundry balcony, bathroom, kitchen, living room and bedroom, with a pool in front'},
 village:{name:'Out in the village',rom:'nai mùu-bâan',head:'Where in the village?',unit:'places',line:L('จะไปไหนในหมู่บ้าน','jà bpai nǎi nai mùu-bâan?','Where are you going in the village?'),alt:'A painted Thai village: a temple, rice fields and market stalls beside a canal, with a buffalo, a kite and a boat'}};
// rig: several parts that travel together. part = [picture, x, y, size, class, css]; x and y are where its own anchor sits, measured from the rig's anchor.
const SIZE=id=>LSPR[id]||PIC[id], SRC=id=>LSPR[id]&&!SMALL.has(id)?`art/v-${id}.webp`:artOf(id);
const part=(w,h,ox,oy,[id,x,y,s=1,cls='',css=''])=>{const [pw,ph,ax,ay]=SIZE(id);return `<img alt="" src="${SRC(id)}" class="${cls}" style="left:${pct((ox+x-ax*s)/w*100)};top:${pct((oy+y-ay*s)/h*100)};width:${pct(pw*s/w*100)};transform-origin:${pct(ax/pw*100)} ${pct(ay/ph*100)};${css}">`};
const rig=(cls,x,y,s,parts,o={})=>{const w=o.w||600,h=o.h||500,ox=w/2,oy=h-(o.b??40);return `<div class="rig ${cls}" style="left:${pct((x-ox*s)/20)};top:${pct((y-oy*s)/11.2)};width:${pct(w*s/20)};aspect-ratio:${w}/${h};transform-origin:50% ${pct(oy/h*100)}"><div class="ride ${o.ride||''}">${parts.map(p=>typeof p==='string'?p:part(w,h,ox,oy,p)).join('')}</div></div>`};
const walker=(cls,id,y,s)=>rig(cls,0,y,s,[[id+'l',2,-98,1,'legb'],[id+'l',2,-98,1,'lega'],[id,0,0],[id+'a',-4,-172,1,'arm']],{w:260,h:300,ride:'step'});
const beam=(x,y)=>`<i class="light" style="left:${x}%;top:${y}%"></i>`;
const swing=(id,x,y,s,a,d,i=0,cls='sway2')=>at(id,x,y,s,cls,`--a:${a}deg;--d:${d}s;--w:-${(i*.7).toFixed(1)}s`);
const vapour=(x,y,s,i=0)=>at('zsteam',x,y,s,'vapour',`--w:-${i*.9}s`);
const birds=(cls,y,n=3)=>`<div class="rig ${cls}" style="left:0;top:${pct(y/11.2)};width:12%;aspect-ratio:240/110">${Array.from({length:n},(_,i)=>{const q=[40+i*62,30+(i%2)*34];return `<div class="bird" style="left:${pct(q[0]/2.4)};top:${pct(q[1]/1.1)};--w:-${i*.23}s">${part(60,40,30,20,['zwing',4,-2,.5,'flap'])}${part(60,40,30,20,['zbirdb',0,0,.5])}</div>`}).join('')}</div>`;
const glints=(n,y,h)=>Array.from({length:n},(_,i)=>`<i class="glint" style="left:${pct(chance(i+2)*96)};top:${pct(y+chance(i+50)*h)};--d:${(2+chance(i+9)*3).toFixed(1)}s;--w:-${(chance(i+70)*5).toFixed(1)}s"></i>`).join('');
const trainOf=(m,c='')=>`<div class="train ${c}"><div class="rattle"><img alt="" src="art/v-train${m}.webp" class="rear"><img alt="" src="art/v-train${m}.webp" class="front"></div></div>`;
const SIGNS=[[72,'#7fe0c0'],[309,'#ffc27a'],[544,'#ff9a86'],[782,'#ff9a86'],[1022,'#8cc8ff'],[1255,'#e2a6ff'],[1490,'#ffb08a'],[1728,'#ffc27a'],[1964,'#7fe0c0']];
const WHEEL=(x,y,k)=>['zwheel',x,y,k,'whl'];
const AREA_ART={
 town:(m,night,f,crowns)=>SIGNS.map(([x,c],i)=>night?`<i class="neon" style="left:${pct((x-150)/20)};top:${pct(450/11.2)};--c:${c};--w:-${(i*1.7).toFixed(1)}s"></i>`:'').join('')
  +[[360,1],[835,0],[1310,1],[1785,0]].map(([x,k],i)=>swing(k?'zlamp':'zlampy',x,574,.5,5,3.2+i*.3,i)).join('')+vapour(742,672,.7)+vapour(766,676,.6,1)+vapour(1432,690,.45,2)
  +rig('dog',1062,785,.62,[['zdtail',-58,-6,1,'wag'],['zdog',0,0]],{w:200,h:120,ride:'doze'})
  +walker('w1','zmeera',784,.62)+walker('w2','zboy',787,.62)+walker('w3','zauntie',789,.6)
  +rig('taxi',0,858,.74,[night?beam(93,68):'',['ztaxi',0,0],WHEEL(-164,-44,1.2),WHEEL(164,-44,1.2)],{ride:'putter2'})
  +rig('win',0,856,.72,[night?beam(82,68):'',['zwin',0,0],WHEEL(-92,-40,1.1),WHEEL(108,-40,1.1)],{ride:'putter2'})
  +trainOf(m,'big')+full(f+'-2')
  +rig('tuk2',0,934,1.1,[night?beam(82,70):'',['tukbody',0,0],['tukwheel',-92,-36,1,'whl'],['tukwheel',104,-36,1,'whl']],{ride:'putter2'})
  +rig('rider',0,938,.9,[night?beam(82,68):'',['zrider',0,0],WHEEL(-92,-40,1.1),WHEEL(108,-40,1.1)],{ride:'putter2'})
  +rig('cart',0,944,.86,[['zladyl',-268,-98,1,'legb'],['zladyl',-268,-98,1,'lega'],['zlady',-268,0,1,'push'],['zcart',0,0],['zbag',163,-128,1,'bag'],['zbag',172,-124,.86,'bag b'],['zcartw',-78,-40,1,'whl'],['zcartw',78,-40,1,'whl']],{w:760,h:500})
  +birds('flock',96)+crowns,
 house:(m,night,f,crowns)=>[[246,'zcl1'],[304,'zcl2'],[360,'zcl3']].map(([x,c],i)=>swing(c,x,308,.62,7,2.6+i*.35,i,'cloth')).join('')
  +Array.from({length:7},(_,i)=>`<i class="spray" style="left:${pct((463+i*8)/20)};--w:-${(chance(i+3)*.7).toFixed(2)}s"></i>`).join('')
  +at('zpan',866,474,.52,'toss')+vapour(1008,436,.5)+vapour(862,446,.5,1)+at('bee',985,596,.66,'breath')
  +swing('zcurt',1222,300,.94,4,3.6,0,'cloth')+swing('zcurt',1332,300,.94,-4,3.9,1,'cloth')
  +rig('tom',1262,556,.62,[['ztail',-50,-6,1,'wag'],['zcat',0,0]],{w:200,h:120,ride:'doze'})
  +at('zfan',1452,594,.68)+at('zblade',1452,503,.68,'spin')+at('zcage',1452,503,.68)
  +at('dtay',1392,604,.7,'breath')+`<i class="telly"></i>`
  +rig('lift',1118,0,1,[['zlift',0,0,.98]],{w:200,h:300,b:20})
  +(night?[[232,0],[440,1],[648,2],[1420,3],[1622,4]].map(([x,i])=>`<i class="lit" style="left:${pct(x/20)};--w:-${i*5.3}s"></i>`).join(''):'')
  +walker('w1','zmeera',902,.86)+rig('rider',0,918,.84,[night?beam(82,68):'',['zrider',0,0],WHEEL(-92,-40,1.1),WHEEL(108,-40,1.1)],{ride:'putter2'})
  +full(f+'-2')+glints(16,86,8)
  +rig('swim',0,1000,1,[['zstroke',14,-14,1,'stroke b'],['zswim',0,0],['zstroke',-8,-10,1,'stroke']],{w:200,h:160})
  +rig('ducky',1560,988,1,[['zduck',0,0]],{w:160,h:120,ride:'bobbing'})+birds('flock',70)+crowns,
 village:(m,night,f,crowns)=>swing('zflag',470,566,.72,4,2.3,0,'flag2')+swing('zflag',64,566,.72,4,2.6,1,'flag2')
  +[[960,652],[1180,652],[950,730],[1180,730]].map(([x,y],i)=>swing('zrice',x,y,.72,3,3+i*.4,i,'rice')).join('')
  +vapour(1674,684,.6)+vapour(1694,688,.5,1)+[[1632,0],[1824,1]].map(([x,i])=>swing('zlamp',x,556,.42,5,3.1+i*.4,i)).join('')
  +rig('dog',800,772,.7,[['zdtail',-58,-6,1,'wag'],['zdog',0,0]],{w:200,h:120,ride:'doze'})
  +rig('pickup',0,822,.72,[night?beam(97,68):'',['zload',0,-116],['zpickup',0,0],WHEEL(-176,-42,1.2),WHEEL(188,-42,1.2)],{ride:'putter2'})
  +rig('bike',0,848,.9,[['zcalf',-10,-142,1,'legb'],['zbikew',-80,-56,1,'whl'],['zbikew',84,-56,1,'whl'],['zbike',0,0],['zgirl',-26,8],['zcalf',-10,-142,1,'lega']],{w:420,h:460})
  +`<div class="kiting"><i></i>${part(120,540,60,520,['zktail',0,-392,.8,'sway2','--a:9deg;--d:1.7s'])}${part(120,540,60,520,['zkite',0,-436,.8])}</div>`+at('zkid',600,878,.86,'breath')
  +rig('cow',1060,892,.9,[['zbtail',-94,-104,1,'swish'],['zbuff',0,0],['zbhead',74,-130,1,'graze']],{w:460,h:320})
  +[['zhen',1330,884,.8],['zhen2',1420,890,.8],['zchick',1376,894,.9],['zchick',1462,888,.9]].map(([id,x,y,s],i)=>at(id,x,y,s,'peck',`--w:-${i*1.3}s;--d:${3.4+i*.5}s${i%2?';scale:-1 1':''}`)).join('')
  +glints(16,83,11)
  +rig('sampan',0,996,.92,[['zmom',-120,-14],['zgoods',0,-6],['zsampan',0,0],['zpaddle',-52,-96,1,'row']],{w:620,h:420,ride:'bobbing'})
  +full(f+'-2')
  +rig('ducks',0,1010,.62,[['zduck',70,0],['zduck',-20,6,.7],['zduck',-90,4,.7]],{w:320,h:140,ride:'bobbing'})+birds('flock',150,3)+birds('flock two',230,2)+crowns};
// Timetables: [seconds, where, facing]. r = wheel size, st = stride; legs and wheels turn only while it moves. t0 = where the picture starts.
const TIMES={
 town:[{q:'.train',D:24,t0:2.6,at:[[0,-1500],[5,2060],[11,2060],[16,-1500],[24,-1500]]},
  {q:'.cart',D:84,t0:17,r:34,st:46,at:[[0,2300,-1],[20,1240,-1],[32,1240,-1],[50,560,-1],[60,560,-1],[76,-420,-1],[84,-420,-1]]},
  {q:'.taxi',D:22,t0:6,r:39,at:[[0,-420,1],[5,520,1],[8,520,1],[14,2420,1],[22,2420,1]]},
  {q:'.win',D:17,t0:4,r:29,at:[[0,-300,1],[8,2300,1],[17,2300,1]]},
  {q:'.tuk2',D:31,t0:28,r:40,at:[[0,2300,-1],[4.5,1500,-1],[8,1500,-1],[14,-340,-1],[25,-340,-1],[25.01,2300,-1],[31,2300,-1]]},
  {q:'.rider',D:26,t0:12,r:36,at:[[0,2300,-1],[7,-300,-1],[26,-300,-1]]},
  {q:'.w1',D:58,t0:14,st:32,at:[[0,-80,1],[40,2080,1],[58,2080,1]]},{q:'.w2',D:50,t0:10,st:36,at:[[0,2080,-1],[34,-80,-1],[50,-80,-1]]},{q:'.w3',D:90,t0:44,st:24,at:[[0,-80,1],[34,980,1],[48,980,1],[84,2080,1],[90,2080,1]]},
  {q:'.flock',D:38,t0:9,at:[[0,-300,1],[22,2100,1],[38,2100,1]]}],
 house:[{q:'.lift',D:22,t0:5,y:1,at:[[0,852],[4,852],[8,590],[13,590],[17,852],[22,852]]},
  {q:'.rider',D:34,t0:9,r:34,at:[[0,-300,1],[6,1010,1],[18,1010,1],[24,2300,1],[34,2300,1]]},
  {q:'.w1',D:64,t0:12,st:44,at:[[0,-100,1],[40,2100,1],[64,2100,1]]},
  {q:'.swim',D:52,t0:9,at:[[0,300,1],[22,1360,1],[24,1360,1],[24.01,1360,-1],[48,300,-1],[52,300,-1]]},
  {q:'.flock',D:40,t0:12,at:[[0,-300,1],[24,2100,1],[40,2100,1]]}],
 village:[{q:'.pickup',D:46,t0:38,r:31,at:[[0,-420,1],[6,1180,1],[14,1180,1],[19,2420,1],[46,2420,1]]},
  {q:'.bike',D:44,t0:8,r:50,st:80,at:[[0,-260,1],[18,2220,1],[22,2220,1],[22.01,2220,-1],[40,-260,-1],[44,-260,-1]]},
  {q:'.sampan',D:80,t0:16,at:[[0,-360,1],[62,2360,1],[80,2360,1]]},
  {q:'.ducks',D:70,t0:14,at:[[0,1560,-1],[32,520,-1],[34,520,-1],[34.01,520,1],[66,1560,1],[70,1560,1]]},
  {q:'.flock',D:44,t0:10,at:[[0,-300,1],[26,2100,1],[44,2100,1]]},{q:'.two',D:36,t0:20,at:[[0,-300,1],[30,2100,1],[36,2100,1]]}]};
function runArea(el,p){const cq=n=>`${(n/20).toFixed(2)}cqw`;
 for(const m of TIMES[p]){const x=el.querySelector(m.q);if(!x)continue;const go=(e,k)=>{const a=e.animate(k,{duration:m.D*1000,iterations:Infinity});a.currentTime=m.t0*1000;if(still())a.pause()};
  const ez=m.st?'linear':'ease-in-out';go(x,m.at.map(([t,v,d=1])=>({offset:t/m.D,translate:m.y?`0 ${cq(v)}`:cq(v),...(m.y||!m.at[0][2]?{}:{scale:`${d} 1`}),easing:ez})));
  if(m.r){let a=0;const k=m.at.map(([t,v],i)=>{const o=m.at[i-1];if(o&&t-o[0]>.05)a+=Math.abs(v-o[1])/m.r*57.3;return {offset:t/m.D,rotate:`${a.toFixed(0)}deg`,easing:ez}});x.querySelectorAll('.whl').forEach(e=>go(e,k))}
  if(m.st){const k=[];let sg=1;m.at.forEach(([t,v],i)=>{const o=m.at[i-1];if(!o)return k.push([t,0]);const n=t-o[0]>.05?Math.round(Math.abs(v-o[1])/m.st):0;for(let j=0;j<n;j++){k.push([o[0]+(j+.5)/n*(t-o[0]),sg]);sg=-sg}k.push([t,0])});
   const f=(q,A)=>x.querySelectorAll(q).forEach(e=>go(e,k.map(([t,z])=>({offset:t/m.D,rotate:`${z*A}deg`,easing:'ease-in-out'}))));const A=p==='village'?15:m.q==='.cart'?16:20;f('.lega',A);f('.legb',-A);f('.arm',-A*1.1)}}}
