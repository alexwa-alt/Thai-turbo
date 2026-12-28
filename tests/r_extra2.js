// Things found while reviewing the reading, talking and mission activities: a mission left open past Monday, two devices with one mission, a place lost while reading aloud, a counting question with two right answers, and odd replies from Claude.
process.env.TZ='Asia/Bangkok';
const {run,seed}=require('./lib.js');
const SRX=()=>{window.SpeechRecognition=window.webkitSpeechRecognition=class{start(){setTimeout(()=>this.onresult({results:[[{transcript:'เมื่อวานผมไปตลาด'}]]}),20)}stop(){this.onend?.()}}};
run(async({open,ok})=>{
 const log=async g=>(await g.st()).x['mission.log'].l, at=(p,t)=>p.clock.setFixedTime(new Date(t)), go=async(g,id)=>{await g.p.click('[data-act=practice]');await g.act('feat',`[data-id=${id}]`)};
 // ---- a mission sheet left open from Sunday to Monday
 let g=await open({phone:true}),{p}=g;await at(p,'2026-12-27T23:50:00+07:00');await go(g,'mission');const name=await p.innerText('.msdo');await at(p,'2026-12-28T00:10:00+07:00');
 await g.act('mission-how','[data-v=did]');let l=await log(g);ok('after midnight, the answer goes to the mission on screen',l.length===1&&l[0].how==='did'&&(await g.st()).earn===10);
 ok('and it stays on screen, under its own week',await p.innerText('.msdo')===name&&/21 December/.test(await p.innerText('#st')));
 await p.fill('#msnote','Rayong');await g.act('mission-note');ok('its note is kept',await p.evaluate(()=>localStorage['naa-dee-v1-notes'].includes('Rayong')));
 await g.act('mission-back');l=await log(g);ok('this week then has one of its own',l.length===2&&l[1].w==='2026-12-28'&&!l[1].how);
 // the note box and the other buttons, a week later
 await g.act('mission-how','[data-v=tried]');await at(p,'2027-01-04T09:00:00+07:00');await p.fill('#msnote','Trat');ok('a note typed a week later is kept',await p.evaluate(()=>localStorage['naa-dee-v1-notes'].includes('Trat')));await g.act('mission-another');l=await log(g);ok('another one, a week later, is for the new week',l.length===3&&l[2].w==='2027-01-04');
 await at(p,'2027-01-11T09:00:00+07:00');await g.act('mission-swap');l=await log(g);ok('a different one, a week later, leaves the old one alone',l.length===4&&l[3].w==='2027-01-11'&&/This week/.test(await p.innerText('#st')));
 // a second mission on another day of the week counts as a day, but isn't paid again
 await g.act('mission-how','[data-v=did]');const coins=(await g.st()).earn;await at(p,'2027-01-13T09:00:00+07:00');await g.act('mission-another');await g.act('mission-how','[data-v=did]');let s=await g.st();ok('a second mission counts for its day, with no more coins',s.earn===coins&&s.days['2027-01-13']?.mission===1);
 // ---- two devices each took it before meeting: the answered copy shows
 const {id}=l[0],W='2026-12-21';g=await open({state:seed({x:{'mission.log':{t:5,l:[{k:'a',w:W,id,how:'did',paid:1},{k:'b',w:W,id}]}}})});p=g.p;await at(p,'2026-12-23T09:00:00+07:00');await go(g,'mission');ok('done on the phone shows as done on the laptop',await p.getAttribute('[data-act=mission-how][data-v=did]','aria-pressed')==='true');
 // ---- another device’s mission arrives while one is open
 g=await open({state:seed({x:{'mission.log':{t:5,l:[{k:'a',w:W,id:'mango'}]}}})});p=g.p;await at(p,'2026-12-23T09:00:00+07:00');await go(g,'mission');await g.ev(W=>{S.x['mission.log'].l=[...S.x['mission.log'].l,{k:'b',w:W,id:'taste'}]},W);await g.act('mission-how','[data-v=did]');l=await log(g);ok('the mission you answered is the one you saw',l[0].how==='did'&&!l[1].how);
 // ---- reading aloud when the phone is locked
 g=await open({phone:true});p=g.p;await go(g,'read');await g.act('read-open','[data-id=fan] >> nth=0');await g.act('read-play');await p.waitForFunction(()=>document.querySelector('.rlines [aria-current]')?.dataset.i>=3);
 const was=await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));return +document.querySelector('.rlines [aria-current]').dataset.i});const kept=(await g.st()).x['read.place'].l;ok('your place is kept when the page is put away mid-story',was>=3&&kept===was,`${kept} of ${was}`);
 // ---- counting: nothing an could count is a wrong answer to "which is counted with an"
 g=await open();const r=await g.ev(()=>{let n=0,bad=[];const old=drill;drill=d=>{for(const x of d.items)if(x.k==='same'&&x.s.id==='an'){n++;if(x.a.length!==3)bad.push('few');for(const a of x.a)if(cntAn(a.s,a.i))bad.push(a.i.rom)}};const pick=cntPick;cntPick=k=>k===2?[cntSet('an'),...pick(3).filter(s=>s.id!=='an').slice(0,1)]:pick(k);for(let i=0;i<150;i++)cntRound();drill=old;cntPick=pick;return {n,bad:[...new Set(bad)]}});ok('an has one right answer',r.n===150&&!r.bad.length,r.bad.join());
 // ---- the rider, for someone who says chǎn and khâ
 const t=await g.ev(()=>{const s=MORE.who.find(x=>x.id==='rider');return JSON.stringify(s.fo||s.o)});ok('no remark about grown men to someone who says khâ',!/men/.test(t)&&/คะ/.test(t));
 // ---- Claude’s suggestions come back unusable
 g=await open({reply:`i=>({heard:'A market.',fixes:[{said:'x',thai:'y'}]})`});p=g.p;await p.addInitScript(SRX);await p.reload();await p.waitForFunction(()=>self.MORE);await p.waitForTimeout(100);await go(g,'tell');
 for(let k=0;k<2;k++){await g.act('tell-pick','[data-id=market]');for(let i=0;i<3;i++){await g.act('tell-begin');if(i===2){await g.act('mic');await p.waitForFunction(()=>document.querySelector('#tasaid').value)}await g.act('tell-said')}if(!k)await g.act('tell-list')}
 await g.act('tell-ideas');await p.waitForSelector('#sheet .err, #sheet .lead + .tally + .lead');ok('suggestions that can’t be read are not called perfect',!/Nothing needs changing/.test(await g.text()));
 s=await g.st();const row=s.x['tell.log'].l;ok('the same story twice in a day is two rows',row.length===2&&row[0].k&&row[0].k!==row[1].k);
});
