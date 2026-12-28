// Faults found by the code review, each kept from coming back.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{const g=await open({phone:true,state:seed({words:['maa','bpai','dee','gai']})}),{p}=g;
 const m=await g.ev(()=>{const a=blank(),b=blank();a.x={'mission.log':{t:5,l:[{k:'1',w:'2026-01-05',id:'a'},{k:'2',w:'2026-01-12',id:'b'}]},'read.done':{t:5,c1:3,c2:4},'tones.mix':{t:5,by:{hm:{n:1}}},'tell.log':{t:5,l:[{id:'q',d:'2026-01-01'},{id:'q',d:'2026-01-01'}]}};b.x={'mission.log':{t:9,l:[{k:'2',w:'2026-01-12',id:'b',how:'did'}]},'read.done':{t:9,c3:2},'tones.mix':{t:9,by:{lh:{n:1}}},'tell.log':{t:5,l:[{id:'q',d:'2026-01-01'},{id:'q',d:'2026-01-01'}]}};return [merge(a,b),merge(b,a)]});
 for(const x of m){ok('no mission lost',x.x['mission.log'].l.length===2&&x.x['mission.log'].l[1].how==='did');ok('no chapter lost',Object.keys(x.x['read.done']).length===4);ok('no tone record lost',Object.keys(x.x['tones.mix'].by).length===2);ok('a story told twice stays twice',x.x['tell.log'].l.length===2)}
 const r=await g.ev(()=>{const a=blank(),b=blank();a.x={'read.place':{t:5,c:'c1',l:4},'mission.log':{t:9,l:[{k:'1',w:'2026-01-05',id:'a'},{k:'2',w:'2026-01-12',id:'b'}]}};b.x={'read.place':{t:9,c:'c1',l:7},'mission.log':{t:5,l:[{k:'1',w:'2026-01-05',id:'a',how:'did',paid:1}]}};return merge(a,b).x});
 ok('a place in a story combines',r['read.place'].l===7);ok('a finished mission stays finished',r['mission.log'].l[0].how==='did'&&r['mission.log'].l.length===2);
 // every kind of thing an activity saves, on both sides at once
 ok('any saved shape combines',await g.ev(()=>{const v=[1,'a',null,{t:1},[1],{t:2,l:3},{t:3,l:[{k:'q'}]},{t:1,l:[1,2]},{t:2,by:{a:1}},{t:4,by:2}];for(const x of v)for(const y of v){const a=blank(),b=blank();a.x={q:x};b.x={q:y};merge(a,b)}return true}).catch(e=>false));
 ok('a spoilt spelling is mended',await g.ev(()=>tidy({...blank(),mine:{m1:{rom:'โอ้óh'}}}).mine.m1.rom)==='óh');
 ok('readers can read the added symbols',await g.ev(()=>{const s=blank();LETTERS.slice(0,24).forEach(l=>s.gr[l.c]={ok:3,met:1,kept:1});return LETTERS.every(l=>tidy(s).gr[l.c]?.ok===3)}));
 ok('learners still have them to learn',await g.ev(()=>{const s=blank();LETTERS.slice(0,24).forEach(l=>s.gr[l.c]={ok:3,met:1,kept:1,first:'2026-01-01'});return Object.keys(tidy(s).gr).length===24}));
 ok('going somewhere doesn’t restamp the settings',await g.ev(()=>{const t=S.set.t;goPlace('market');goHome();return S.set.t===t}));
 ok('a reminder isn’t practice',await g.ev(()=>{const was=S.days;S.days={[today()]:{nudged:1}};const r=wgDid(today(),'any');S.days=was;return !r}));
 ok('chǎn before a trailing …',await g.ev(()=>asShe('วันเสาร์ผม…','wan-sǎo phǒm…')[1])==='wan-sǎo chǎn…');
 ok('two words with one spelling never compete',await g.ev(()=>others([{th:'ก',en:'x'},{th:'ข',en:'y'}],w=>w.en,{th:'ก',en:'z'}).length)===1);
 // the Word book with an everyday word in it
 await g.ev(()=>{introduce(WORDS.find(w=>w.place==='common'),'common');save()});await p.click('header [data-act=menu]');await p.click('#body [data-act=book]').catch(()=>ok('word book button',false));ok('the Word book opens',await p.locator('#blist').count()===1);await g.act('close');
 // hands-free: close, reopen, and the old round stays away
 await g.ev(()=>{walkStart();walkGo()});await p.waitForTimeout(300);await g.act('close');await g.ev(()=>walkStart());await p.waitForTimeout(9000);ok('a closed round stays closed',/Hands-free round/.test(await p.innerText('#sheet')));
});
