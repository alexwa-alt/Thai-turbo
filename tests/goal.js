// Your week: choosing days, what counts, dots, the week boundary (Sunday night to Monday morning in Bangkok), and saying nothing when a week falls short.
process.env.TZ='Asia/Bangkok';
const {run,seed}=require('./lib.js');
const fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone':'laptop';
 // December 2026: Mon 21 to Sun 27, then Mon 28. A practice day on Mon 21, Wed 23 and Sun 27; two in the week from 7 December; none from 14.
 const g=await open({phone,dark:!phone,state:seed({words:['maa','bpai','dee','gai','kai'],days:{'2026-12-08':{rev:3},'2026-12-10':{drill:1},'2026-12-21':{rev:4},'2026-12-23':{talk:1},'2026-12-24':{},'2026-12-27':{drill:1},past:{'bts.talk':1}}})}),{p}=g;
 const at=async t=>{await p.clock.setFixedTime(new Date(t));if(await p.locator('#sheet').evaluate(d=>d.open))await g.act('close');await p.click('[data-act=practice]')};
 const dots=s=>p.$$eval(s+' .wgdots i',l=>l.map(x=>x.classList.contains('on')?1:0).join(''));const row='#sheet [data-id=goal]';
 await at('2026-12-27T23:30:00+07:00');ok(T+' Sunday 23:30 is still last week',await dots(row)==='1010001',await dots(row));ok(T+' today is the seventh dot',await p.$$eval(row+' .wgdots i',l=>l.findIndex(x=>x.classList.contains('now')))===6);
 await at('2026-12-28T00:30:00+07:00');ok(T+' Monday 00:30 is a new week, though still Sunday in London',await dots(row)==='0000000',await dots(row));ok(T+' today is the first dot',await p.$$eval(row+' .wgdots i',l=>l.findIndex(x=>x.classList.contains('now')))===0);await g.shot('goal-practice'+(phone?1:0));
 await g.act('feat','[data-id=goal]');ok(T+' older weeks shown, empty one left out',await p.locator('.wgold>div').count()===2&&/21 December/.test(await g.text())&&/7 December/.test(await g.text())&&!/14 December/.test(await g.text()));
 await g.act('goal-pick','[data-k=n][data-v="2"]');ok(T+' number saved',(await g.st()).x['goal.set'].n===2);ok(T+' keyboard stays on the choice',await p.evaluate(()=>document.activeElement.dataset.v==='2'));ok(T+' fits',await fits(p));await g.shot('goal-set'+(phone?1:0));
 await p.evaluate(()=>document.querySelector('#body').scrollTop=9999);await g.shot('goal-low'+(phone?1:0));
 await g.act('goal-pick','[data-v=say]');ok(T+' what counts changes the dots',await dots('.wgold>div:first-child')==='0010000');
 await g.act('goal-pick','[data-v=words]');ok(T+' words only',await dots('.wgold>div:first-child')==='1000000');
 await g.act('goal-pick','[data-v=extra]');ok(T+' extra practice only',await dots('.wgold>div:first-child')==='0000001');
 await g.act('goal-pick','[data-v=any]');ok(T+' nothing about falling short',!/\bmiss(ed)?\b|behind|streak|only|short|fail/i.test((await g.text()).replace('It’s only for you','')));
 // finish a real drill-like activity on Monday, then Tuesday: the second reaches the goal and says so once
 const finish=async()=>{await g.act('feat','[data-id=tell]');await g.act('tell-any');for(let i=0;i<3;i++){await g.act('tell-begin');await g.act('tell-said')}};
 await g.act('practice');await finish();ok(T+' Monday recorded',(await g.st()).days['2026-12-28'].tell===1);ok(T+' quiet before the goal',!/as you planned/.test(await p.textContent('#toast')));
 await at('2026-12-29T09:00:00+07:00');ok(T+' Monday dot filled',await dots(row)==='1000000');await finish();ok(T+' one quiet line on reaching it',/2 days this week/.test(await p.textContent('#toast')));
 await p.evaluate(()=>document.querySelector('#toast').textContent='');await at('2026-12-30T09:00:00+07:00');await finish();ok(T+' not repeated',await p.textContent('#toast')==='');
 const before=(await g.st()).earn;await at('2027-01-04T09:00:00+07:00');ok(T+' new year, new week, same coins',await dots(row)==='0000000'&&(await g.st()).earn===before);
 await g.act('feat','[data-id=goal]');await g.act('goal-pick','[data-v="0"]');ok(T+' none hides the rest',await p.locator('[data-k=what]').count()===0);await g.act('practice');ok(T+' none shows no dots',await p.locator(row+' .wgdots').count()===0);
}});
