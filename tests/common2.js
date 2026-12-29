// Everyday words, part two: what is offered next, words that do a job, and old progress. Uses a copy of the game with a few stand-in words added, so it works whatever game/common2.js holds.
const fs=require('fs'),os=require('os'),path=require('path');const G=path.join(__dirname,'../game'),D=fs.mkdtempSync(path.join(os.tmpdir(),'nd-common2-'));process.on('exit',()=>fs.rmSync(D,{recursive:true,force:true}));
for(const f of fs.readdirSync(G))fs.statSync(path.join(G,f)).isDirectory()?fs.symlinkSync(path.join(G,f),path.join(D,f)):fs.copyFileSync(path.join(G,f),path.join(D,f));
const real=fs.existsSync(D+'/common2.js');if(!real)fs.writeFileSync(D+'/common2.js','const COMMON_RANK={},COMMON_JOB=new Set();\n');
// zz_1 is in the list at 1,100 (a word the check also asks about), zz_2 at 20, zz_3 at 2,900. zz_j and the old word c_goh do a job.
fs.appendFileSync(D+'/common2.js',`\n{const zz=[...COMMON_JOB];COMMON_JOB.clear();COMMON_JOB.add('zz_j').add('c_goh');for(const k in COMMON_RANK)delete COMMON_RANK[k];Object.assign(COMMON_RANK,{zz_1:1069,zz_2:20,zz_3:2900,zz_j:1020,zz_4:1140,c_goh:15});
Object.assign(COMMON_SETS,{'Stand-ins':\`
zz_1|เจ็บ|jèb|hurt||เจ็บไหมครับ|jèb mái khráb|Does it hurt?|
zz_2|สูง|sǔung|tall||ตึกนี้สูง|dtùeg née sǔung|This building is tall.|
zz_3|เหยียบ|yìab|step on||อย่าเหยียบ|yàa yìab|Don’t step on it.|
zz_4|ผสม|pà-sǒm|mix||ผสมน้ำ|pà-sǒm náam|Mix it with water.|
zz_j|ให้|hâi|give; let||ผมซื้อให้ครับ|phǒm súe hâi khráb|I’ll buy it for you.|\`})}\n`);
fs.appendFileSync(D+'/more.js',`\nMORE.jobs={zz_j:{why:'It shows who something is done for.',which:[{en:'I’ll buy it for you.',lines:[['ผมซื้อให้ครับ','phǒm súe hâi khráb'],['ผมซื้อแล้วครับ','phǒm súe láew khráb'],['ผมไม่ซื้อครับ','phǒm mâi súe khráb']]}],place:[{en:'I’ll open the door for you.',th:['ผม','เปิดประตู','นะครับ'],rom:['phǒm','bpòed bprà-dtuu','ná khráb'],at:2}]},
c_goh:{why:'It ties what you say to what came before.',which:[{en:'I like it too.',lines:[['ผมก็ชอบครับ','phǒm gôh chôhb khráb'],['ผมไม่ชอบครับ','phǒm mâi chôhb khráb'],['ผมเคยชอบครับ','phǒm koei chôhb khráb']]}],place:[]}};\n`);
process.env.D=D;const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone ':'laptop ';
 const card=(t,reps=4,o={})=>({due:1,stability:20,difficulty:5,elapsed_days:0,scheduled_days:20,learning_steps:0,reps,lapses:0,state:2,last_review:1,t,...o});
 const st=seed({words:['maa','bpai','dee','c_goh'],set:{me:'f',lvl:'good'}});st.cards['c_goh.hear']=card(500,7);st.cards['c_goh.say']=card(400,5);
 st.x['gaps.r']={l:[{k:1,d:'2026-01-01',w:[6,5,2,1,0,0],n:1200,from:2}],t:1};st.x['gaps.know']={'เจ็บ':1,t:1};
 let g=await open({phone,state:st}),{p}=g;
 const old=(await g.ev(()=>[S.cards['c_goh.hear'],S.cards['c_goh.job'],S.cards['c_goh.say'],due()]));
 ok(T+'an old word that does a job keeps its cards and its progress',old[0].reps===7&&old[1].reps===7&&old[1].due===old[0].due&&old[2].reps===5);ok(T+'and only its new card comes up',old[3].includes('c_goh.job')&&!old[3].some(k=>/c_goh\.(hear|say)/.test(k)),old[3].join());
 const next=await g.ev(()=>commonNext().filter(w=>/^zz_/.test(w.id)).map(w=>w.id));ok(T+'offered by how common they are, from where the gaps begin, without the known one',next.join()==='zz_j,zz_4,zz_3,zz_2',next.join());
 ok(T+'a word shown to be known is never offered',await g.ev(()=>known('zz_1')&&!commonNext().some(w=>w.id==='zz_1')));
 await p.click('[data-act=practice]');await g.act('feat','[data-id=common]');ok(T+'list fits',await p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1));await g.shot('c2-list-'+(phone?1:0));
 await g.ev(()=>{day().nudged=1;meet={q:[word('zz_j'),word('zz_4')],i:0,p:'common'};meetCard()});
 let t=await g.text();ok(T+'the card says what the word does, not a plain meaning',/who something is done for/.test(t)&&!/give; let/.test(t));ok(T+'its lines follow how you speak',/chǎn súe hâi khâ/.test(t)&&!/phǒm|khráb/.test(t));await g.shot('c2-meet-'+(phone?1:0));
 await g.act('meet-next');await g.act('meet-next');const q=await g.ev(()=>ses.q);ok(T+'quick check: a job question, and the usual two for the other word',q.length===3&&q.filter(k=>k==='zz_j.job').length===1&&!q.some(k=>/zz_j\.(hear|back|say)/.test(k)),q.join());
 const c=(await g.st()).cards;ok(T+'only the one kind of card made',c['zz_j.job']&&!c['zz_j.hear']&&!c['zz_j.say']&&c['zz_4.hear']);
 // the two kinds of question take turns
 await g.ev(()=>startSession(['zz_j.job'],'Review'));t=await g.text();ok(T+'which line means this',/Which line means this/.test(t)&&await p.locator('#sheet .job-lines button').count()===3&&!/khráb/.test(t));await g.shot('c2-which-'+(phone?1:0));
 await p.locator('#sheet .opts [data-ok="0"]').first().click();ok(T+'a miss explains what the word does',/who something is done for/.test(await p.innerText('#after')));await p.click('#sheet .opts [data-ok="1"]');ok(T+'the right line can be tapped',await p.locator('#after .w').count()>=3);
 await g.act('next');t=await g.text();ok(T+'then where the word goes',/Where does hâi go/.test(t)&&await p.locator('#sheet .job-line button').count()===4);ok(T+'gaps have names',(await p.locator('#sheet .job-line button').evaluateAll(l=>l.map(b=>b.getAttribute('aria-label')))).join('|')==='Put it before chǎn|Put it before bpòed bprà-dtuu|Put it before ná khá|Put it at the end');
 await p.click('#sheet .job-line [data-ok="1"]');ok(T+'the whole line is shown and said',/chǎn bpòed bprà-dtuu hâi ná khá/.test(await p.innerText('#after'))&&(await p.evaluate(()=>T.said.at(-1)))==='ฉันเปิดประตูให้นะคะ',await p.evaluate(()=>T.said.at(-1)));await g.shot('c2-place-'+(phone?1:0));
 ok(T+'fits',await p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1));await g.act('next');
 ok(T+'its review is kept',(await g.st()).cards['zz_j.job'].reps>=2);
 // five a day
 await g.ev(()=>{for(const w of commonNext().slice(0,5))introduce(w,'common');save();commonStart()});ok(T+'after five in a day the next ones are not pushed',/About five a day is plenty/.test(await g.text())&&await p.locator('#sheet .soft[data-act=common-go]').count()===1);
 ok(T+'"Practise this word" on a job word makes no plain card',await g.ev(()=>{const x=document.createElement('div');x.innerHTML='<div class="taps" data-th="ซื้อให้" data-rom="súe hâi"><button class="w" aria-expanded="true">hâi</button><b></b></div>';keepWord(x.querySelector('b'));return !S.cards['zz_j.hear']&&!!S.cards['zz_j.job']}));
 await p.context().close()}
 // nobody has taken the check yet: set by set, as before
 const g=await open({});ok('without a check the sets keep their order',await g.ev(()=>commonNext()[0].id===commonAll()[0].id&&commonNext().length===commonAll().length));
 ok('and the check is offered',await g.ev(()=>{commonStart();return /Find my gaps first/.test($('#body').textContent)}))});
