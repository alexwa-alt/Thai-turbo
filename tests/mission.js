// This week's mission: one a week, swapping, how it went, notes kept in this browser alone, the log, and the week boundary.
process.env.TZ='Asia/Bangkok';
const {run,seed}=require('./lib.js');
const fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone':'laptop',g=await open({phone,dark:phone,state:seed({words:['maa'],set:{me:phone?'f':'m'}})}),{p}=g;
 const c=await p.evaluate(()=>({n:MORE.missions.map(g=>g.list.length),ids:new Set(MORE.missions.flatMap(g=>g.list.map(m=>m.id))).size,bad:MORE.missions.flatMap(g=>g.list).filter(m=>m.say.length<2||m.say.length>3).length}));
 ok(T+' 40 or more in four groups',c.n.length===4&&c.n.reduce((a,b)=>a+b)>=40&&c.ids===c.n.reduce((a,b)=>a+b)&&!c.bad,JSON.stringify(c));
 const at=async t=>{await p.clock.setFixedTime(new Date(t));if(await p.locator('#sheet').evaluate(d=>d.open))await g.act('close');await p.click('[data-act=practice]')},log=async()=>(await g.st()).x['mission.log'].l,go=()=>g.act('feat','[data-id=mission]');
 await at('2026-12-27T23:30:00+07:00');await go();const one=(await log())[0];ok(T+' taken for the week of Monday 21',one.w==='2026-12-21');ok(T+' lines have speakers and marks',await p.locator('#sheet .ex .spk').count()>=2&&await p.locator('#sheet .ex .unchk').count()>=2);ok(T+' fits',await fits(p));await g.shot('mission-a'+(phone?1:0));
 if(phone){const x=await g.text();ok('spoken as chǎn and khâ',!/khráb|phǒm/.test(x)&&/kh[áâ]/.test(x))}
 const seen=new Set([one.id]);for(let i=0;i<4;i++){await g.act('mission-swap');seen.add((await log())[0].id)}ok(T+' swaps never repeat, and replace',seen.size===5&&(await log()).length===1);
 const her=await p.locator('#sheet .taps').first().getAttribute('data-th');await p.locator('#sheet .ex .spk').first().click();ok(T+' speaker says the line shown',(await p.evaluate(()=>T.said.at(-1)))===her);
 await g.act('close');await p.click('[data-act=practice]');await go();ok(T+' the same one all week',(await log()).length===1&&(await log())[0].id===[...seen].at(-1));
 await g.act('mission-how','[data-v=no]');let s=await g.st();ok(T+' not this week: kept, no coins, no day',s.x['mission.log'].l[0].how==='no'&&s.earn===0&&!s.days['2026-12-27']?.mission);ok(T+' no guilt',!/miss(ed)?\b|should|try harder|sorry/i.test(await g.text()));
 await g.act('mission-how','[data-v=tried]');await g.act('mission-how','[data-v=did]');s=await g.st();ok(T+' did it: paid once however often it is changed',s.earn===10&&s.days['2026-12-27'].mission===1&&s.x['mission.log'].l[0].how==='did');
 await p.fill('#msnote','She said <b>Rayong</b>');await g.shot('mission-b'+(phone?1:0));await g.act('mission-note');s=await g.st();ok(T+' note is not in the progress that goes online',!JSON.stringify(s).includes('Rayong'));ok(T+' note is in this browser',await p.evaluate(()=>localStorage['naa-dee-v1-notes'].includes('Rayong')));
 await go();ok(T+' note comes back',await p.inputValue('#msnote')==='She said <b>Rayong</b>');await g.act('mission-another');ok(T+' another in the same week',(await log()).length===2&&(await log())[1].w==='2026-12-21'&&(await log())[1].id!==(await log())[0].id);
 await at('2026-12-28T00:30:00+07:00');await go();const l=await log();ok(T+' Monday 00:30 brings a new one',l.length===3&&l[2].w==='2026-12-28'&&new Set(l.map(x=>x.id)).size===3);
 await g.act('mission-log');const t=await g.text();ok(T+' log is readable',/21 December · Did it/.test(t)&&t.split('Rayong').length===2&&await p.locator('[data-act=mission-see]').count()===2);ok(T+' log fits',await fits(p));await g.shot('mission-c'+(phone?1:0));
 await p.locator('[data-act=mission-see]').first().click();await g.act('mission-how','[data-v=tried]');ok(T+' an old one can be answered later',(await log())[1].how==='tried'&&!(await log())[2].how);await g.act('mission-log');await g.act('mission-back');
 // a year of weeks: every mission comes round before any repeats
 const ids=[];for(let i=1;i<=44;i++){await at(new Date(Date.parse('2026-12-28T10:00:00+07:00')+i*7*864e5).toISOString());await go();ids.push((await log()).at(-1).id)}const all=(await log()).map(x=>x.id);ok(T+' none repeats until all have been offered',new Set(all.slice(0,c.ids)).size===c.ids&&all.length===47,all.length);
 }
 // every player line, in both ways of speaking
 const g=await open({state:seed({set:{me:'f'}})}),bad=[];
 const n=await g.p.evaluate(()=>MORE.missions.flatMap(x=>x.list).length);await g.p.click('[data-act=practice]');await g.act('feat','[data-id=mission]');
 for(let i=0;i<n-1;i++){for(const [th,rom] of await g.p.$$eval('#sheet .taps',l=>l.map(x=>[x.dataset.th,x.dataset.rom]))){const q=/\?$/.test(rom);if(/ครับ|ผม/.test(th)||/khráb|phǒm/.test(rom)||q!==/คะ$/.test(th)&&!/นะคะ$/.test(th)||q&&!/khá\?$/.test(rom))bad.push(th+' '+rom)}await g.act('mission-swap')}
 ok('her lines end in khá for questions and khâ otherwise',!bad.length,bad.join(' ; '))});
