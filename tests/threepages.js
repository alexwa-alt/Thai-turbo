// The three home pages: Today, Learn and Explore.
const {run,seed}=require('./lib');
run(async({ok,open})=>{await Promise.all([['phone ',{phone:true}],['laptop ',{}]].map(async([T,o])=>{
 const g=await open({...o,state:seed({words:['maa']})}),p=g.p,tab=async t=>{await p.click(`#tabs [data-id=${t}]`);await p.waitForTimeout(150)},vis=s=>g.ev(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).length,s),head=()=>p.innerText('#home h2');
 ok(T+'opens on Today',await g.ev(()=>$('#tabs [aria-current]').dataset.id)==='today');
 ok(T+'Today has the story, the Side Quests and the daily buttons',await vis('#home #story')===1&&await vis('#home .side .sidecard')===1&&await vis('#home #dock')===1);
 ok(T+'Today has no list of areas',await vis('#home .areas')===0);ok(T+'one thing to try',await vis('#dock [data-act=try]')===1);
 await tab('learn');ok(T+'Learn',await head()==='Learn'&&await g.ev(()=>document.activeElement.matches('h2')));ok(T+'only the first group is open',await g.ev(()=>[...document.querySelectorAll('.learn .grp')].map(d=>+d.open).join(''))==='10000000');
 ok(T+'every activity is here once',await g.ev(()=>practiceList().every(f=>f.id==='gq'?document.querySelectorAll('.learn [data-id="gq"]').length===0&&!!$('[data-act^=gq]'):document.querySelectorAll(`.learn [data-id="${f.id}"]`).length===1)));
 ok(T+'Your own situation comes first under Speaking',await g.ev(()=>document.querySelector('.learn [data-g=Speaking] .rows button').dataset.id)==='own');
 await p.click('.learn [data-g=Speaking] summary');await p.click('.learn [data-g="Building sentences"] summary');await p.waitForTimeout(100);await p.click('.learn [data-id=own]');await p.waitForTimeout(400);ok(T+'opens from here',await g.ev(()=>$('#sheet').open));await g.ev(()=>closeSheet());await p.waitForTimeout(150);ok(T+'back on Learn',await head()==='Learn');
 const open1=()=>g.ev(()=>[...document.querySelectorAll('.learn .grp[open]')].map(d=>d.dataset.g).join());ok(T+'groups stay as you left them',await open1()==='Speaking');await p.reload();await p.waitForTimeout(700);await tab('learn');ok(T+'also next time',await open1()==='Speaking');
 await tab('explore');ok(T+'Explore',await head()==='Explore Thailand'&&await vis('#home .areas button')===4);ok(T+'nobody is told they know nothing',!/\b0 of \d+ words/.test(await p.innerText('#home')));
 await p.click('#home [data-act=area][data-id=town]');await p.waitForTimeout(150);ok(T+'every place says what you can do or how far you are',await g.ev(()=>[...document.querySelectorAll('#home .cards button')].every(b=>b.querySelector('.todo1,em'))));ok(T+'every place has a line',await g.ev(()=>PLACES.every(p=>CANDO[p.id])));
 ok(T+'still on Explore',await g.ev(()=>$('#tabs [aria-current]').dataset.id)==='explore');await p.click('#home [data-act=go][data-id=cafe]');await p.waitForTimeout(200);ok(T+'a place has no page buttons of its own',await vis('#tabs')===0);
 await p.click('#places .back');await p.waitForTimeout(150);await p.click('#home .up');ok(T+'All areas',await head()==='Explore Thailand');await p.click('header h1 button');await p.waitForTimeout(150);ok(T+'the title goes to Today, with the place you left',await head()==='Where are you going today?'&&await vis('.lastspot')===1);
 await g.ev(()=>scrollTo(0,900));await p.waitForTimeout(150);ok(T+'the buttons stay in reach',await g.ev(()=>{const r=$('#tabs [data-id=learn]').getBoundingClientRect();return r.top>=-2&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('#tabs')!==null}));
 for(const t of ['today','learn','explore']){await tab(t);ok(T+t+' fits across',await g.ev(()=>document.documentElement.scrollWidth<=innerWidth))}
}))});
