// Walks all three storylines and the farm story to the end three ways, then checks steps, coins and buttons in odd states.
//   node r_play.js [shortest | skipping | swapping | odd]        nothing named: all of it, which takes a few minutes
// Routes: the shortest one with Claude; skipping every chapter that can be skipped, without Claude; and swapping every step for something else.
const {run,seed}=require('./lib.js');const only=process.argv[2]||'';
const reply=i=>typeof i==='string'?{outcome:'It worked out.',fixes:[],words:[]}:null;
// Runs inside the game's own scope.
const helpers=()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>document.querySelector(s),hit=s=>{const b=typeof s==='string'?q(s):s;if(!b||b.disabled||b.closest('[hidden]'))return 0;b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 1},B=(a,x='')=>hit(`#body [data-act="${a}"]${x}`);
 const shut=()=>new Promise(r=>{if(!$('#sheet').open)return r();$('#sheet').addEventListener('close',()=>setTimeout(r),{once:true});closeSheet()});
 // plays whatever is open, the right way, until it's finished
 const loopWait=20; // QUICK_TAPS (pages.js): the wait after a turn is off
 const solve=async()=>{for(let n=0;n<400;n++){await w(0);
  if(!$('#sheet').open){if(!hunt)return 'closed';if(hunt.p!==place)return 'STUCK looking for things from '+hunt.p+' in '+place;const id=hunt.ids[hunt.i];if(!hit(`#scene [data-act=item][data-id="${id}"]`))return 'STUCK no '+id+' in '+place;continue}
  if(screen==='done')return 'done';if(screen==='nudge'){B('meet-anyway');continue}
  if(screen==='before'){B('talk-now')||B('loop-go');continue}
  if(screen==='loop'){await w(loopWait);const b=loopNow();if(!(B('loop-next')||B('loop-said')||B('loop-do')||B('loop-open')||B('loop-had','[data-v="1"]')||B('loop-pick','[data-ok="1"]')||(b.tap||b.hit)&&B('loop-tap',`[data-id="${b.tap||b.hit}"]`)))return 'STUCK in the loop at '+b.k;continue}
  if(screen==='loop-ready')return 'done';
  if(screen==='chat'){if(!sample){if(!B('talk-skip'))return 'STUCK in a chat';return 'skipped'}if(chat.busy){await w(5);continue}if(chat.done||chat.msgs.length>2)B('debrief');else{$('#line').value='ครับ';B('send')}continue}
  if(screen==='wait'){await w(5);continue}
  if(screen==='order'){if(!ord.done){for(const x of ord.want)for(let k=0;k<x.n;k++)B('more',`[data-id="${x.g.id}"]`);B('order-give');if(!ord.done)return 'STUCK order '+ord.line.rom}B('order-next');continue}
  if(screen==='where'&&!q('#body [data-act=job-next]')){const s=job.q[job.i].s;if(!B('look',`[data-i="${SPOTS[job.p].indexOf(s)}"]`))return 'STUCK nowhere to look';continue}
  if(screen==='shop'||screen==='price'){const h=screen==='price'?buy.h:HOMEWARE.filter(h=>!S.own[h.id]&&h.price<=coins())[0];if(!h)return 'STUCK nothing to buy';if(screen==='shop')hit(`#body [data-act=buy-it][data-id=${h.id}]`);B('buy-yes');if($('#body [data-act=unit-said]'))B('unit-said');else B('unit-pick','[data-ok="1"]');for(let k=0;k<60&&screen!=='pay';k++)await w(50);let left=buy.price;for(const x of NOTES)while(left>=x){B('cash',`[data-n="${x}"]`);left-=x}B('cash-pay');continue}
  if(q('#body .grid')&&q('#body [data-act=tiles-check]')){document.querySelectorAll('#body .grid [data-ok="1"]').forEach(hit);B('tiles-check');continue}
  if(['job-next','write-show','meet-next','next','spot-next','scene-next','drill-next','read-quiz'].some(a=>B(a)))continue;
  if($('#st').textContent==='Trace it'){B('spot');continue}
  if(B('trace')||B('scene-pick','[data-ok="1"]')||B('drill-pick','[data-ok="1"]')||B('pick','[data-ok="1"]')||B('spot-pick','[data-ok="1"]')||B('fault-pick','[data-ok="1"]')||B('reveal-say')||B('grade','[data-r="3"]'))continue;
  return 'stop '+screen}return 'STUCK for ever in '+screen};
 // follows the story card to the end of story x. A conversation had before its words, as level 3 has them, counts as moving on. how: '' the shortest way, 'skip' leaves out every chapter it can, 'else' swaps every step
 const walk=async(x,how)=>{const log=[],bad=[];if(x==='family'){setKeep('inlaws.who',{name:'Bpaam',is:'f'});storyOn({dataset:{id:x}});await shut()}setS('story',x);if(S.set.storyOff)setS('storyOff',false);render();const X=STORIES.find(s=>s.id===x);let swaps=0,met=0;
  for(let n=0;n<220&&toDo(X);n++){const was=JSON.stringify([S.st[x],S.q]),had=Object.values(S.talks).reduce((n,t)=>n+(t.n||0),0);if(TALEBOX.hidden){bad.push('no card at '+was);break}
   if(how==='skip'&&taleP()){hit('#story [data-act=story-log]');if(B('story-skip')){log.push('skip');await w(20);continue}await shut()}
   const e0=taleP()?.e,s0=taleP()?.s;if(how==='else'&&taleStep()&&!taleP().alt){const k=1+swaps++%3;for(let i=0;i<k;i++)hit('#story [data-act=story-else]');if(!taleP().alt)hit('#story [data-act=story-else]'); // few choices here, so that went right round
    if(!taleP().alt){bad.push('no other choice for '+taleLine());break}if(/undefined|the your| 1 words/.test(taleLine()))bad.push(taleLine())}
   hit('#story [data-act=part-open]')||hit('#story [data-act=story]');await w(0);let r='';
   if(screen==='story'&&B('story-start'))r='start';
   else if(screen==='quest'&&B('quest-start'))r='start';
   else{for(const [a,pay] of [['story-end',()=>taleEp().coins],['quest-end',()=>quest().coins]]){const b=q(`#body [data-act=${a}]:not([data-stop])`);if(!b)continue;const p=pay(),c=S.earn;ACT[a](b);ACT[a](b);if(S.earn-c!==p)bad.push(`${a} paid ${S.earn-c}, not ${p}`);r='end'}}
   if(screen==='child'){if(met++)bad.push('the child with the book asked twice');B('child-later');await shut();continue} // she asks once, between two parts, and the next part must still open after “another day”
   if(hunt||r!=='end'&&$('#sheet').open&&!/^(story|quest)$/.test(screen)){const z=await solve();log.push(z);if(/STUCK/.test(z)){bad.push(z+' at '+was);break}}
   await shut();if(S.st[x]&&JSON.stringify([S.st[x],S.q]).replace(/"t":\d+/g,'')===was.replace(/"t":\d+/g,'')&&had===Object.values(S.talks).reduce((n,t)=>n+(t.n||0),0)){bad.push('did not move on from '+was);break}}
  if(toDo(X))bad.push('not finished: '+JSON.stringify(S.st[x]));render();return {bad,n:log.length}};
 self.W={w,q,hit,B,solve,walk}};
const walks=async({open,ok})=>{
 const all=[];for(const [name,how,phone,claude] of [['shortest','',false,1],['skipping','skip',true,0],['swapping','else',false,0]].filter(r=>!only||r[0]===only)){
  const g=await open({phone,reply,state:seed({earn:900,set:{off_nudge:how==='else'?0:1}})});await g.ev(helpers);if(!claude)await g.ev(()=>{sample=null});if(!phone)await g.p.addStyleTag({content:'#scene svg,#home .cards,#sheet svg{display:none}'}); // nobody is watching, and drawing takes most of the time
  all.push([name,how,g])}
 await Promise.all(all.map(async([name,how,g])=>{
  for(const x of ['party','trip','cafe','family']){const r=await Promise.race([g.p.evaluate(([x,how])=>W.walk(x,how),[x,how]),new Promise(r=>setTimeout(()=>r({bad:['too slow']}),330000))]);ok(`${name}: ${x} played to its end`,!r.bad.length,r.bad.join(' | ')||r.n+' activities')}
  const s=await g.st();if(how!=='skip')ok(name+': the farm story too',s.q.q===9,JSON.stringify(s.q));
  ok(name+': no card is left over',await g.p.locator('#story').isHidden())}))};
const odd=async({open,ok})=>{const at=(e,s,o={})=>({party:{e,s,n:0,alt:null,k:[],t:5,...o}}),mk=async(o,x={})=>{const g=await open({reply,state:seed({earn:900,...o}),...x});await g.ev(helpers);return g};let g,r;
 g=await mk({});await g.p.click('#story [data-act=story-off]');r=await g.ev(async()=>{storyGo();W.B('story-start');await W.w(0);closeSheet();await W.w(20);return !TALEBOX.hidden});ok('starting the story after “Not now” brings its card back',r);

 g=await mk({st:at(9,1)});r=await g.ev(async()=>{const l=placeWords('immig');for(const w of l.slice(0,-3))S.intro[w.id]=1;setTale({s:1,alt:{t:'meet',place:'immig',n:3}});introduce(l.at(-1),'bank');introduce(l.at(-2),'immig');introduce(l.at(-3),'immig');settleTale();return taleP().alt});ok('a swapped step ends when the place has no new words left',r===null,JSON.stringify(r));

 g=await mk({st:at(0,2,{alt:{t:'hunt',place:'condo',n:4}})});r=await g.ev(()=>{S.talks.p_key={n:1,t:1};progress('talk','p_key');return S.st.party.s});ok('doing the first suggestion still counts after a swap',r===3,r);

 g=await mk({q:{q:1,s:0,n:0},words:['kai','bplaa']});r=await g.ev(()=>{QUESTS[1].steps=[{t:'meet',place:'farm',n:4},{t:'letter',n:1}]; /* no quest teaches words this way now, so one is made up */S.intro={};S.cards={};const l=placeWords('farm').slice(0,2);for(const w of l)introduce(w,'farm');const n=S.q.n;for(let i=0;i<3;i++)for(const w of l)introduce(w,'farm');return [n,S.q.s,S.q.n]});ok('only new words count towards learning words',r+''==='2,0,2',r);

 g=await mk({});r=await g.ev(async()=>{startHunt('mall',5,'visit');shopList('market');travel('market');closeSheet();await W.w(20);return [place,!!hunt]});ok('a search ends when you go somewhere else',r+''==='market,false',r);
 r=await g.ev(async()=>{startHunt('mall',5,'visit');menu();closeSheet();await W.w(20);return !!hunt&&hunt.p===place});ok('and carries on after a look at the Menu',r);

 g=await mk({q:{q:1,s:4,n:1},st:at(3,-1)});r=await g.ev(()=>{questStart();return [S.q.s,S.q.n]});ok('an old “I’ll help” button doesn’t restart the quest',r+''==='4,1',r);
 g=await mk({st:at(3,1)});r=await g.ev(()=>{sheet('story','x','<button data-act="story-start">Carry on</button>');W.B('story-start');return document.querySelector('#body [data-act=story-start]')?'dead':'moved'});ok('an old “Carry on” button goes to the real step',r==='moved',r);

 g=await mk({});r=await g.ev(async()=>{travel('taxi');startTalk('taxi',1);skipTalk();await W.w(20);return [place,$('#sheet').open]});ok('leaving a chat without feedback doesn’t send you to the farm',r+''==='taxi,false',r);

 for(const [k,p,open_] of [['where','hbed',"startWhere('hbed')"],['fault','hbed',"startFaults('hbed')"]]){g=await mk({st:at(3,-1)});r=await g.ev(async(k,p)=>{k==='where'?startWhere(p):startFaults(p);for(let n=0;n<40&&!(job.i===4&&W.q('#body [data-act=job-next]'));n++){if(W.B('job-next'))continue;k==='where'?W.B('look',`[data-i="${SPOTS[p].indexOf(job.q[job.i].s)}"]`):W.B('fault-pick','[data-ok="1"]')}const a=did(k,p);closeSheet();return a},k,p);ok(`closing after the last answer still counts: ${k}`,r)}
 g=await mk({});r=await g.ev(async()=>{const e=S.earn;startOrders('mai',1,1,'errand');for(const x of ord.want)for(let k=0;k<x.n;k++)W.B('more',`[data-id="${x.g.id}"]`);W.B('order-give');const a=[did('order','market'),!!day().e_order,S.earn-e-ord.coins];closeSheet();await W.w(10);return a});ok('and so does the last order of a challenge',r+''==='true,true,0',r);
 r=await g.ev(async()=>{const e=S.earn;startOrders('mai',1,1,'errand');await W.solve();return [S.earn-e,+W.q('#body .tally li:last-child strong').textContent]});ok('the coins shown are the coins paid',r[0]===r[1]&&r[0]>=15,r);

 r=await g.ev(()=>[Object.values(GOODS).map(x=>one(x.en)).filter(x=>/(coffees|teas|juices|salads|inhalers|potatoes|sandwiche|loave)/.test(x)),PLACES.map(p=>stepText({t:'meet',n:1,place:p.id})).filter(x=>/the your|1 words/.test(x))].flat());ok('one of a thing is written as one',!r.length,r.join(', '));
 r=await g.ev(()=>{meetFor('p_noise');return meet.p});ok('words for the talk at your door belong to the door',r==='hdoor',r);
 r=await g.ev(()=>{const a=blank(),b=blank();a.st={party:{e:6,s:1,n:0,k:[],t:1}};b.st={party:{e:7,s:-1,n:0,k:['leak','pink','card','chair'],t:2}};const m=merge(a,b),n=merge(b,m);return [m.st.party.e,m.st.party.k,n.st.party.k].join()});ok('an episode played on one device isn’t marked as skipped by the other',r==='7,chair,chair',r);
 g=await open({state:seed({}),reply:i=>typeof i==='string'&&/Give the meaning/.test(i)?{words:/"two"/.test(i.split('Words to explain')[1].split('\n')[0])&&!/"one"/.test(i.split('Words to explain')[1].split('\n')[0])?[['two','2nd']]:[['one','1st']]}:null});
 r=await g.ev(async()=>{const d={th:'กขค',rom:'one two',en:'x'};await lookUp(d);await lookUp(d);return [meaning('one',d.th),meaning('two',d.th)]});ok('looking up a second word keeps the first',r+''==='1st,2nd',r)};
run(async h=>{if(only!=='odd')await walks(h);if(!only||only==='odd')await odd(h)});
