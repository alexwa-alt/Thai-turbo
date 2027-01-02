// Plays the café story from the offer after the road trip to its last night. node cafe.js [m] [solo]   m = phone, solo = without Claude
// Also: every word turns up at least seven times, parts two and three wait but never lock, "Where we got to" after a week away, and the other two stories are left alone.
const QUICK_TAPS=20; // the pause after each turn is off here (pages.js)
const phone=process.argv.includes('m'),solo=process.argv.includes('solo');const {run,seed}=require('./lib.js'),{count,NEED,eps}=require('./cafe-count.js'),{right}=require('./hands.js');
const HOUR=36e5,DAY=24*HOUR,done={party:{e:17,s:-1,n:0,alt:null,k:[],t:5},trip:{e:9,s:-1,n:0,alt:null,k:[],t:6}};
const reply=i=>typeof i==='string'?{outcome:'It worked out.',fixes:[],words:[]}:null;
// Does whatever the open activity asks, the right way, until it is finished.
const solve=async p=>{for(let i=0;i<400;i++){const r=await p.evaluate(()=>{const q=s=>document.querySelector(s),c=s=>{const b=q(s);if(b&&!b.disabled&&b.style.pointerEvents!=='none'){b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 1}},all=Object.values(PLACE_WORDS).join('\n').split('\n').map(r=>r.split('|'));
  if(!q('#sheet').open){if(q('#hunt').hidden)return 'closed';const th=q('#hunt .spk').dataset.t.replace(/อยู่ไหน$/,''),w=all.filter(r=>r[1]?.replace(/[/*]/g,'')===th).find(w=>q(`#scene .thing[data-id="${w[0]}"]`));return w&&c(`#scene .thing[data-id="${w[0]}"]`)?'':'cannot find '+th}
  if(q('#body .goods')){if(c('[data-act=order-next]'))return '';const t=q('#body .lines .spk').dataset.t,N=['หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];for(const id of [...document.querySelectorAll('#body [data-act=more]')].map(b=>b.dataset.id)){const g=GOODS[id],k=N.findIndex(n=>t.includes(g.th+n+g.cth));for(let z=0;z<=k;z++)c(`#body [data-act=more][data-id=${id}]`)}c('[data-act=order-give]');return q('#body .good')?'':'order not accepted: '+t}
  for(const s of ['scene-next','scene-pick][data-ok="1"','read-quiz','drill-next','drill-pick][data-ok="1"','meet-next','next','reveal-say'])if(c(`#body [data-act=${s}]`))return '';
  if(q('[data-act=scene-pick],[data-act=drill-pick]')&&!q('[data-act=drill-next]'))return '';
  if(c('#body [data-act=grade][data-r="3"]')||c('#body [data-act=pick][data-ok="1"]'))return '';return 'stop'});if(r)return r;await p.waitForTimeout(12)}return 'went on for ever'};

run(async({open,ok})=>{
 const low=count.filter(w=>w.n<NEED);ok(`${count.length} words, each at least ${NEED} times`,count.length===120&&!low.length,low.map(w=>w.id+' '+w.n).join(', '));
 const chats={c_keys:{n:1,t:5}},g=await open({phone,reply,state:seed({st:done,talks:solo?{}:{p_toast:{n:1,t:5}}})}),{p}=g,shot=(n,x=g)=>x.shot('cafe-'+(phone?'m-':'')+(solo?'solo-':'')+n);
 if(solo)await p.addInitScript(()=>{window.claude=undefined});if(solo){await p.reload();await p.waitForTimeout(3500)}
 const card=()=>p.innerText('#story'),st=async()=>(await g.st()).st,go=async()=>{await p.click('#story [data-act=story]');await p.waitForTimeout(60)},close=async()=>{if(await p.locator('#sheet[open]').count())await p.click('.top [data-act=close]')};
 ok('offered once the road trip is over',/Pêe Wǎan has quit her job/.test(await card()));await p.waitForTimeout(800);await shot('offer');
 // Plays the lesson that's open
 const lesson=async part=>{for(let i=0;i<90;i++){await p.waitForTimeout(QUICK_TAPS);const s=await g.ev(()=>({s:screen,hand:screen==='loop'&&loopNow().k==='hand'&&lp.at==='ask',go:!!$('#body [data-act=loop-go]')}));if(s.go){await p.locator('#body [data-act=loop-go]').last().click();continue}if(s.s!=='loop')return;if(s.hand){await right(g);continue}
  for(const a of ['loop-next','loop-said','loop-do','loop-open','loop-had][data-v="1"','loop-pick][data-ok="1"','loop-pick]'])if(await p.locator(`#body [data-act=${a.replace(/\]$/,'')}]`).count()){await p.locator(`#body [data-act=${a.replace(/\]$/,'')}]`).first().click();break}}ok('a lesson ends',0,part)};
 let last='',wide=0,waits=[];const lessons=new Set();const talks=[],kinds=new Set(),names=[];
 for(let i=0;i<150;i++){const s=(await st()).cafe;if(s?.e>=10)break;
  if(await p.locator('#story [data-act=part-open]').count()){const t=await card();waits.push(t);ok(`part ${waits.length+1} waits, with a way in`,/Part (two|three) opens on \w+day/.test(t)&&/Open it now/.test(t),t.slice(0,90));await shot('wait'+waits.length);
   ok('the shop stays as it was meanwhile',(await p.evaluate(()=>getComputedStyle(document.querySelector('#scene')).backgroundImage)).includes(waits.length===1?'newcafe-':'cafeopen-')||await p.locator('#scene').isHidden());
   await p.click('#story [data-act=part-open]');await p.waitForTimeout(80);if(!await p.locator('#body [data-act=story-start]').count())ok('opens at once',0,await g.text())}
  else{const key=JSON.stringify(s);if(key===last){ok('moves on',0,key+await card());break}last=key;await go()}
  wide+=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  // Lessons: the first is played through here, the others are only ticked off (loops.js plays them all)
  const les=await g.ev(()=>{const s=!$('#body [data-act=story-start]')&&taleStep();return s?.t==='loop'?s:null});
  if(les){lessons.add(les.id);if(les.id==='c_keys')await lesson(les.part);else await g.ev(s=>{loopMark(s.id,s.part);closeSheet();tellTale('loop-done',s.id,0);render()},les);await close();continue}
  if(await p.locator('#body [data-act=story-start]').count()){names.push(await p.innerText('#st'));if([0,4,7].includes((await st()).cafe.e))await shot('intro'+(await st()).cafe.e);await g.act('story-start');await p.waitForTimeout(60)}
  else if(await p.locator('#body [data-act=story-end]').count()){const e=s.e;await shot('end'+e);await g.act('story-end',':not([data-stop])');await p.waitForTimeout(80);if(e===9)break;await close();continue}
  if(await p.locator('#body [data-act=talk-now]').count()){await g.act('talk-now');await p.waitForTimeout(40)}
  if(await p.locator('#sheet[open] [data-act=talk-skip]').count()){talks.push(await p.innerText('#st'));if(talks.length===1)await shot('chat');await g.act('talk-skip');await p.waitForTimeout(60);await close();continue}
  if(await p.locator('#line').count()){talks.push(await p.innerText('#st'));if(talks.length<3)await shot('chat'+talks.length);await p.fill('#line','ขอโทษครับ');await g.act('send');await p.waitForTimeout(100);await g.act('debrief');await p.waitForTimeout(120);await close();continue}
  const kind=await p.evaluate(()=>document.querySelector('#sheet').open?document.querySelector('#st').textContent.replace(/[ \d].*/,''):'Hunt'),step=await p.evaluate(()=>{const s=JSON.parse(localStorage['naa-dee-v1']).st.cafe;return STORIES.find(x=>x.id==='cafe').chapters.flatMap(c=>c.eps)[s.e].steps[s.s]?.t});if(!kinds.has(step)){kinds.add(step);await p.waitForTimeout(350);await shot('step-'+step)}
  const r=await solve(p);if(!/^(stop|closed)$/.test(r)){ok('activity works',0,kind+' '+step+': '+r);break}if(step==='scene'&&s?.e===0)await shot('scene-end');await close()}
 ok('every lesson was reached',lessons.size===await g.ev(()=>new Set(CAFE.eps.flatMap(e=>e.steps).filter(s=>s.t==='loop').map(s=>s.id)).size)&&lessons.size>0,[...lessons].join());
 ok('ten episodes in three parts',names.length===10&&waits.length===2,names.join(' | '));ok('eleven conversations, each reached once',talks.length===11&&new Set(talks).size===11,talks.join(' | '));
 ok('words, scenes, orders, hunts and the notebook',['words','scene','order','hunt','read'].every(k=>kinds.has(k))||solo,[...kinds].join(' '));ok('never wider than the screen',!wide);
 await p.waitForTimeout(700);await shot('last');const end=await g.text();ok('its own last night',/One month open/.test(end)&&/Hia Léng/.test(end)&&!/karaoke|Lung Dam/.test(end),end.slice(0,80));
 const a=await g.st();ok('the other two stories are untouched',JSON.stringify([a.st.party,a.st.trip])===JSON.stringify([done.party,done.trip])&&a.st.cafe.e===10);
 ok('every word was met',count.every(w=>a.intro[w.id]),count.filter(w=>!a.intro[w.id]).map(w=>w.id));await close();ok('no story card afterwards',await p.locator('#story').isHidden());
 if(!solo){const pr=await p.evaluate(()=>T.prompts.filter(Array.isArray).map(x=>x[0].content)),of=k=>pr.find(x=>x.includes(k))||'';ok('characters know what has happened, and nothing undefined',/named it Nîng/.test(of('Officer from the district office'))&&!/undefined/.test(pr.join()));
  await p.click('header [data-act=menu]');await g.act('practice').catch(()=>{});await close()}
 await p.evaluate(()=>practice());await g.act('feat','[data-id=cafe]');await p.waitForTimeout(80);ok('all ten scenes can be played again',await p.locator('#body [data-act=scene-go]').count()===10);await shot('scenes');await close();
 await p.evaluate(()=>practice());await g.act('feat','[data-id=read]');await p.waitForTimeout(80);ok('the notebook is with the stories to read',await p.locator('#body .chaps').nth(1).locator('button').count()===10);await close();

 if(!phone&&!solo){
  // The wait ends by itself, and is remembered as opened on another device
  const at=async(o,x={})=>{const y=await open({phone,reply,state:seed({st:{...done,...o},...x})});return [y,()=>y.p.innerText('#story')]},cafe=(o)=>({e:4,s:-1,n:0,alt:null,k:[],t:Date.now(),...o});
  const [h,hc]=await at({cafe:cafe({t:Date.now()-2*DAY})});ok('still closed after two days',/opens tomorrow/.test(await hc()),(await hc()).slice(0,60));const [k,kc]=await at({cafe:cafe({t:Date.now()-3*DAY-HOUR})});ok('open after three',!/Open it now/.test(await kc())&&/Salt/.test(await kc()));
  const [o,oc]=await at({cafe:cafe({})},{x:{'cafe.part':{o1:1,t:5}}});ok('opened early stays open',!/Open it now/.test(await oc()));
  await h.p.click('#story [data-act=story-log]');await h.act('story-on');await h.p.waitForTimeout(80);ok('the Menu offers the same choice',/Open it now/.test(await h.text())&&/I’ll wait/.test(await h.text()));await shot('waitsheet',h);await h.act('part-open');await h.p.waitForTimeout(80);
  // somebody this far on meets the child with the book first, and the part opens after her
  ok('the child turns up before it',await h.p.locator('#body [data-act=child-later]').count()===1);await h.act('child-later');await h.act('story');await h.p.waitForTimeout(80);ok('and it opens',await h.p.innerText('#st')==='Salt'&&(await h.st()).x['cafe.part'].o1===1);
  // Two lines after a week away, in all three stories
  const old=Date.now()-8*DAY,step=(e,t=old)=>({e,s:1,n:0,alt:null,k:[],t});
  for(const [name,o] of [['party',{party:step(2)}],['trip',{trip:step(2)}],['cafe',{cafe:step(2)}]]){const x={...(name==='party'?{trip:undefined}:{}),...o};const [y,yc]=await at(x);const n=await y.p.locator('#story .gotto p').count();ok(name+': where we got to, in two lines',n===2,(await yc()).replace(/\s+/g,' ').slice(0,260));await shot('away-'+name,y);
   const [z]=await at({...x,[name]:step(2,Date.now()-6*DAY)});ok(name+': not after six days',!await z.p.locator('#story .gotto').count());await z.p.close();await y.p.close()}
  // Nothing from later episodes shows early, and a woman’s own lines end in khâ
  const y=await open({reply,state:seed({st:{...done,cafe:{...step(0,Date.now()),s:2}},set:{me:'f'}})});await y.p.evaluate(()=>goPlace('newcafe'));ok('twelve words to begin with',/of 12 words met/.test(await y.p.innerText('#visit'))&&!/Fill orders/.test(await y.p.innerText('#visit')));
  await y.p.click('#story [data-act=story]');await y.p.waitForTimeout(60);await y.act('scene-next');await y.p.waitForTimeout(400);const mine=await y.p.innerText('#body .sc-turn');ok('chǎn and khâ',/kh[áâ]/.test(mine)&&!/khráb|phǒm/.test(mine),mine.replace(/\s+/g,' ').slice(0,120));await y.p.locator('#body [data-act=scene-pick][data-ok="0"]').first().click();ok('a wrong choice says why, and you try again',(await y.p.innerText('#after')).length>20&&await y.p.locator('#body [data-act=scene-pick]:not([disabled])').count()===2);await shot('scene-wrong',y);
  // No connection when it is first opened
  const w=await open({state:seed({st:done})});await w.p.route('**/more.js*',r=>r.abort());await w.p.reload();await w.p.waitForTimeout(300);await w.p.click('#story [data-act=story]');await w.p.waitForSelector('[data-act=cafe-again]',{timeout:30000});ok('says so if it can’t be fetched',/didn’t load/.test(await w.text()));await w.p.unroute('**/more.js*');await w.act('cafe-again');await w.p.waitForSelector('[data-act=story-start]');ok('and carries on when it can',true)}
});
