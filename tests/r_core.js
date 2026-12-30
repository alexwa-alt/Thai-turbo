// Keeping progress: combining two copies, two tabs, two people, a very big save, undo while sorting, removed words, clocks that jump
// node r_core.js runs everything; node r_core.js 1 (this browser only) or 2 (online) runs half
const {run,seed}=require('./lib.js'),part=process.argv[2]||'12';
// a stand-in for online saving. The saved record sits in sessionStorage as CLOUD; T.cb(record) plays a change made on another device
const cloud=()=>{const was=window.claude.use;window.T.sets=[];window.claude={use:async n=>n==='user'?{id:async()=>sessionStorage.UID||'u1'}:n!=='db'?was(n):{doc:p=>({onSnapshot:f=>{T.cb=v=>f({exists:!!v,data:()=>v,metadata:{fromCache:false}});setTimeout(()=>T.cb(JSON.parse(sessionStorage['C'+p]||'null')),+sessionStorage.SLOW||50)},set:async v=>{const s=JSON.stringify(v);if(new Blob([s]).size>256*1024)throw {code:'invalid_argument'};T.sets.push(v);sessionStorage['C'+p]=s;T.cb(v)}})}}};
const away=p=>p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
run(async({open,ok})=>{let g,p,s;if(part.includes('1')){
 g=await open({state:seed({words:['maa','gai']})});p=g.p;
 // ---- combining, with 120 pairs of made-up saves
 const r=await g.ev(()=>{const R=n=>Math.random()*n|0,pick=l=>l[R(l.length)],T0=now()-1e9;let clock=T0;const tick=()=>clock+=1+R(1e6); // no two changes at the same moment
  const ids=WORDS.slice(0,12).map(w=>w.id),L=LETTERS.slice(0,30).map(l=>l.c),some=(l,f)=>{const o={};for(const k of l)if(R(2))o[k]=f(k);return o};
  const make=()=>{const s=blank();for(const id of ids)for(const k of ['hear','say','read'])if(R(2)){const reps=R(3)?1+R(20):0,t=tick();s.cards[id+'.'+k]={due:t+R(1e9),stability:reps?R(9000)/100+.1:0,difficulty:reps?1+R(9):0,elapsed_days:R(9),scheduled_days:R(30),learning_steps:0,reps,lapses:R(2),state:reps?2:0,last_review:reps?t:null,t}}
   s.sort=some(ids,()=>({v:pick(['new','shaky','know']),t:tick()}));s.intro=some(ids,()=>tick());s.gr=some(L,()=>({ok:R(6),met:1,...(R(2)?{kept:1}:{}),...(R(2)?{first:'2026-0'+(1+R(9))+'-01'}:{}),r:some([...SYM],()=>R(5)),t:tick()}));
   s.own=some(HOMEWARE.map(h=>h.id).concat('kohmfai','cat'),()=>tick());for(let i=0;i<9;i++)s.days[new Date(now()-R(150)*DAY).toISOString().slice(0,10)]={rev:R(40),'market.hunt':1};
   for(const k of ['fixes','tutor','mine'])s[k]=some(['a','b','c'],()=>({th:'น้ำ',rom:'náam',en:'water',...(R(3)?{}:{gone:1}),t:tick()}));s.talks=some(['mango','x'],()=>({n:1+R(5),t:tick()}));
   s.x={...some(['who.a','signs.น'],()=>({n:R(9),t:tick()})),'mission.log':{l:Object.values(some(['p','q','r'],k=>({k,w:'2026-0'+(1+R(9))+'-01',id:k}))),t:tick()},'tones.check':{by:some(['m','w'],()=>({right:R(9)})),t:tick()},'read.done':{...some(['c1','c2'],()=>R(5)),t:tick()}};
   s.seen=some(ids,()=>some(['market','farm'],()=>1+R(9)));s.st=some(STORIES.map(x=>x.id),()=>({e:R(5),s:R(4)-1,n:R(3),alt:null,k:[],t:tick()}));s.q={q:R(6),s:R(4)-1,n:R(3)};s.earn=R(900);s.spent=R(s.earn+1);
   s.set={...s.set,...some(['me','light','off_fast','goal','last','lvl'],()=>1+R(2)),voice:pick(['auto','claude']),t:tick()};if(!R(4))for(const k of ['x','seen','st','q','talks','days'])if(R(2))delete s[k];return s};
  const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x),cp=x=>JSON.parse(JSON.stringify(x)),M=(a,b)=>tidy(merge(cp(a),cp(b)));
  const bad={};const no=(k,x)=>bad[k]??=JSON.stringify(x);
  for(let i=0;i<120;i++){const a=make(),b=make();let m;try{m=M(a,b)}catch(e){no('throws',e.message);continue}
   if(canon(m)!==canon(M(b,a)))no('order matters',i);if(canon(M(m,a))!==canon(m)||canon(M(m,m))!==canon(m)||canon(M(m,b))!==canon(m))no('twice differs',i);
   if(canon(wire(tidy(merge(blank(),unwire(cp(wire(m)))))))!==canon(wire(m)))no('online copy differs',i);
   for(const s of [a,b]){for(const k of ['cards','sort','intro','gr','fixes','tutor','mine','talks','x','seen','st'])for(const id in s[k]||{})if(!m[k][id])no(k+' lost',id);
    for(const k in s.cards)if(s.cards[k].reps&&!m.cards[k].reps)no('reviewed card lost to a new one',k);
    for(const c in s.gr)if(s.gr[c].ok>m.gr[c].ok||s.gr[c].kept&&!m.gr[c].kept||s.gr[c].met&&!m.gr[c].met)no('symbol went backwards',c);
    for(const id in s.own)if(!m.own[id==='kohmfai'?'kohmhua':id])no('bought thing lost',id);for(const d in s.days||{})if(m.days[d]?.rev<s.days[d].rev||!(d in m.days))no('day lost',d);
    for(const k in s.x?.['read.done']||{})if(!(k in m.x['read.done']))no('chapter lost',k);for(const l of s.x?.['mission.log']?.l||[])if(!m.x['mission.log'].l.some(y=>y.k===l.k))no('mission lost',l);
    for(const i in s.st||{})if(s.st[i].e>m.st[i].e)no('story went back',i);for(const i in s.talks||{})if(s.talks[i].n>m.talks[i].n)no('talks fewer',i);if((s.q?.q||0)>m.q.q)no('quest went back',s.q);
    for(const k in s.set)if(!(k in m.set))no('choice lost',k);if(s.earn>m.earn||m.earn<m.spent)no('coins',[s.earn,m.earn,m.spent])}}
  return bad});
 ok('120 pairs combined: nothing lost, same either way round',!Object.keys(r).length,JSON.stringify(r).slice(0,600));
 // ---- clocks
 const c=await g.ev(()=>{const D=DAY,n=now(),base={due:n,stability:9,difficulty:5,elapsed_days:0,scheduled_days:9,learning_steps:0,reps:3,lapses:0,state:2,last_review:n-9*D,t:n-9*D},out=[];
  for(const x of [{last_review:n+40*D,due:n+60*D,t:n+40*D},{stability:null,due:null},{stability:0,due:0}])for(const r of [1,3]){S.cards['maa.say']={...base,...x};const was=due().includes('maa.say');grade('maa.say',r);const k=S.cards['maa.say'];out.push([was,k.stability>0,k.due>=n&&k.due<n+90*D])}return out});
 ok('a clock that jumped leaves no stuck cards',c.flat().every(Boolean),JSON.stringify(c));
 // ---- a removed word stays away
 g=await open({state:seed({words:['maa'],mine:{m5:{th:'หวาน',rom:'wǎan',en:'sweet',t:3}},intro:{m5:1},cards:{'m5.hear':{due:1,stability:1,difficulty:5,elapsed_days:0,scheduled_days:1,learning_steps:0,reps:1,lapses:0,state:2,last_review:1,t:1}}})});p=g.p;
 ok('own word is due',/1 due now/.test(await p.innerText('#dock')));await p.click('header [data-act=menu]');await g.act('book');await g.act('drop-word');await g.act('close');ok('removed word isn’t asked again',!/due now/.test(await p.innerText('#dock')),await p.innerText('#dock [data-act=water]'));
 // ---- a new player who hasn't opened any settings
 const s0=seed({words:['gunjae']});s0.set={subs:true,voice:'auto',rate:.85,signs:false,t:0};g=await open({phone:true,state:s0});p=g.p;await g.ev(()=>goPlace('market'));await p.reload();await p.waitForTimeout(500);ok('last place remembered before any setting is changed',await p.locator('.lastspot').count()===1);
 // ---- undo while sorting
 const first=await g.ev(()=>unsorted()[0].id);await g.ev(id=>{introduce(word(id),'farm');grade(id+'.hear',3);grade(id+'.hear',3);save()},first);
 const was=(await g.st()).cards[first+'.hear'];await p.click('header [data-act=menu]');await p.click('#body [data-act=sort]');await g.act('sorted','[data-v=shaky]');ok('“Shaky” keeps what was learnt',(await g.st()).cards[first+'.hear'].reps===2);
 await g.act('unsort');await g.act('sorted','[data-v=know]');await g.act('unsort');const c1=(await g.st()).cards[first+'.hear'];ok('undo puts the old reviews back',c1?.reps===2&&c1.stability===was.stability&&c1.due===was.due,JSON.stringify(c1));
 await g.act('sorted','[data-v=new]');const second=await g.ev(()=>unsorted()[0].id);await g.act('sorted','[data-v=know]');await g.act('unsort');const s2=await g.st();ok('undo of a word not met leaves nothing behind',!s2.sort[second]&&!s2.cards[second+'.hear']);
 // ---- a double click while meeting words
 g=await open({state:seed()});p=g.p;await g.ev(()=>startMeet('market',5));await p.dblclick('[data-act=meet-next]');ok('a double click passes one word, not two',/word 2 of/.test(await p.innerText('#sheet h2')),await p.innerText('#sheet h2'));
 // ---- two tabs, no online saving
 g=await open({state:seed({words:['maa']})});p=g.p;const q=await p.context().newPage();await q.goto(p.url());await q.waitForTimeout(900);
 await g.ev(()=>{introduce(word('gai'),'farm');S.own.cat=5;save()});await q.evaluate(()=>__ev("introduce(word('bplaa'),'market');save()"));s=await g.st();ok('two tabs keep both',!!s.intro.gai&&!!s.intro.bplaa&&s.own.cat===5,Object.keys(s.intro).join());await q.close();
 // ---- a pasted code can hold odd text only where text belongs
 g=await open({state:seed()});p=g.p;const paste=o=>g.ev(async o=>{await backup();const s=wire(S);$('#paste').value='ND0.'+b64(new TextEncoder().encode(JSON.stringify({...s,...o})));await backupAdd();return $('#tmsg').textContent},o);
 ok('markup in a story count is refused',/didn’t work/.test(await paste({st:{[await g.ev(()=>STORIES[0].id)]:{e:0,s:0,n:'<img src=x onerror=T.x=1>',t:1}}})));ok('ordinary notes with & and quotes are fine',/^Done/.test(await paste({tutor:{t1:{th:'ก',rom:'a & b',en:'"yes" <or> no',said:'x & y',t:1}}})));
 // ---- a browser that refuses to store anything says so
 g=await open({state:seed()});p=g.p;await g.ev(()=>{Storage.prototype.setItem=()=>{throw new Error('full')};S.earn=3;save()});ok('storage refused is explained',/isn’t letting the game save/.test(await p.innerText('#sync')))
}
 // ---- online
 if(part.includes('2')){ const online=async(state,o={})=>{const g=await open({state});await g.p.addInitScript(cloud);await g.p.evaluate(o=>{for(const k in o)sessionStorage[k]=o[k]},o);await g.p.reload();await g.p.waitForTimeout(1900);return g}, at=(p,u='u1')=>p.evaluate(u=>JSON.parse(sessionStorage[`Cdata/users/${u}/state`]||'null'),u);
 g=await online(seed({words:['maa']}));p=g.p;const mine=await at(p);ok('saved online as before',!!mine.kc['maa.hear']&&!mine.z);
 // another device overwrites the record without what this one has: it is put back, and nothing loops
 await p.evaluate(()=>{T.n=T.sets.length;const v=JSON.parse(sessionStorage['Cdata/users/u1/state']);v.intro={kai:5};v.kc={};sessionStorage['Cdata/users/u1/state']=JSON.stringify(v);T.cb(v)});await p.waitForTimeout(1700);ok('no tug of war',await p.evaluate(()=>T.sets.length===T.n));
 await away(p);await p.waitForTimeout(150);s=await at(p);ok('what the other device lacked goes up on leaving',!!s.intro.maa&&!!s.intro.kai&&!!s.kc['maa.hear'],Object.keys(s.intro).join());
 // two people, two tabs: the first tab still belongs to the first person
 g=await online(seed({words:['maa']}));p=g.p;await p.evaluate(()=>{localStorage['naa-dee-v1.u1']=localStorage['naa-dee-v1'];localStorage['naa-dee-v1-who']='u2';const s=JSON.parse(localStorage['naa-dee-v1']);s.intro={gai:1};s.cards={};localStorage['naa-dee-v1']=JSON.stringify(s)});
 await g.ev(()=>{introduce(word('bplaa'),'market');save()});const two=await p.evaluate(()=>[localStorage['naa-dee-v1'],localStorage['naa-dee-v1.u1']].map(x=>Object.keys(JSON.parse(x).intro).join()));ok('people aren’t mixed',two[0]==='gai'&&/maa/.test(two[1])&&/bplaa/.test(two[1])&&!/gai/.test(two[1]),two.join(' | '));
 // ---- everything met, two years of days, many words of your own
 g=await online(seed({words:['maa']}));p=g.p;await g.ev(()=>{const n=now(),c=(k,i)=>S.cards[k]={due:n+i*86400123,stability:123.45678+i,difficulty:5.1234567+i%3,elapsed_days:33,scheduled_days:44,learning_steps:0,reps:12,lapses:1,state:2,last_review:n-i*8640123,t:n-i*8640123};let i=0;
  for(const w of RW){S.intro[w.id]=n-++i*1e6;S.seen[w.id]={[w.place]:9,market:3};for(const s of ['hear','say','read'])c(w.id+'.'+s,i%300)}for(const l of LETTERS)for(const s of SYM)c(l.c+'.'+s,i++%300);
  for(let d=0;d<730;d++)S.days[new Date(n-d*DAY).toISOString().slice(0,10)]={rev:30,new:5,talk:1,drill:2};for(let j=0;j<300;j++){const id='m'+(n+j);S.mine[id]={th:'มะม่วงสุก'+j,rom:'má-mûang',en:'ripe mango',ex:'ผมอยากได้มะม่วงสุกครับ',exr:'phǒm yàak dâai má-mûang sùg khráb',exe:'I would like ripe mango',t:n};c(id+'.hear',j);c(id+'.say',j)}save()});
 await p.waitForTimeout(2200);s=await at(p);const big=JSON.stringify(s).length;ok('a finished game still saves online',!!s.z&&big<200*1024&&/Claude account/.test(await p.innerText('#sync')),big+' '+await p.innerText('#sync'));
 const c0=(await g.st()).cards,lost=c=>[...Object.keys(c0).filter(k=>!c[k]||Math.abs(c[k].due-c0[k].due)>6e4||c[k].reps!==c0[k].reps),...Object.keys(c).filter(k=>!c0[k]&&!(k.endsWith('.job')&&c0[k.replace('.job','.hear')]))]; // words that do a job get a copy of their old card when the game opens
 await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(2200);const st=await g.st();ok('and comes back on a new device',!lost(st.cards).length&&Object.keys(st.mine).length===300&&await p.evaluate(()=>T.sets.length)===0,lost(st.cards||{}).slice(0,5).join());
 const code=await g.ev(async()=>{await backup();await new Promise(r=>setTimeout(r,600));return $('#code').value});ok('and as a code',/^ND1\./.test(code));await p.evaluate(()=>{sessionStorage.UID='u9';localStorage.clear()});await p.reload();await p.waitForTimeout(1500);await g.ev(async c=>{await backup();$('#paste').value=c;await backupAdd()},code);ok('the code brings everything back',!lost((await g.st()).cards).length,await p.innerText('#tmsg'));
 // an online copy that can't be opened is never written over
 g=await online(seed({words:['maa']}),{'Cdata/users/u1/state':JSON.stringify({v:1,z:'AAAA'})});p=g.p;await g.ev(()=>{S.earn=5;save()});await p.waitForTimeout(1500);ok('an unreadable online copy is left alone',(await at(p)).z==='AAAA'&&(await g.st()).earn===5,await p.innerText('#sync'));
 // ---- slow connection on a second device: set up as new before the online copy arrives
 const old=seed({words:['maa']});old.sort={gai:{v:'know',t:1e12}};old.set={...old.set,me:'f',light:1,t:1e12};old.gr={ก:{ok:5,met:1,kept:1,first:'2026-01-01',r:{lwrite:2},t:1e12}};const s9=seed();s9.set={subs:true,voice:'auto',rate:.85,signs:false,t:0};
 g=await online(s9,{SLOW:3500,'Cdata/users/u1/state':JSON.stringify(old)});p=g.p;await g.ev(()=>{settle1();helloSheet();hi.sp=1;helloGo()});await p.waitForTimeout(3500);s=await g.st();ok('setting up early keeps the older answers',s.sort.gai.v==='know'&&s.set.me==='f'&&s.set.light===1&&s.set.lvl==='new'&&s.gr['ก'].ok===5&&!!s.intro.maa,JSON.stringify([s.sort.gai,s.set]));
}});
