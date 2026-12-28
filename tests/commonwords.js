// Learning five everyday words: Extra practice > Everyday words, the five cards, the quick check, and what is saved.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const g=await open({phone,state:seed({words:['maa','bpai','dee','gai','kai']})}),{p}=g,tag=phone?'phone':'laptop';
 const fits=async n=>ok(tag+' fits: '+n,await p.evaluate(()=>{const r=document.querySelector('#sheet').getBoundingClientRect().right;return document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#sheet .wordrun *,#sheet .card *,#sheet .ex *')].every(e=>e.getBoundingClientRect().right<=r)}));
 const all=await p.evaluate(()=>Object.values(COMMON_SETS).flatMap(t=>t.trim().split('\n').map(r=>r.split('|')[0])));
 const list=async()=>{await p.click('[data-act=practice]');await g.act('feat','[data-id=common]')};
 await list();ok(tag+' every word listed',await p.locator('#sheet .wordrun [data-act=say]').count()===all.length,all.length);await fits('list');await g.shot('cw-list-'+tag);
 await g.act('common-go');
 for(let i=0;i<5;i++){const t=await g.text();ok(tag+' card '+(i+1),t.includes(`New word ${i+1} of 5`)&&await p.locator('#sheet .ex .w').count()>1);
  if(i===3){await p.locator('#sheet .ex .w').first().click();ok(tag+' tapped word has a meaning',await p.locator('#sheet .ex .w[aria-expanded=true]').count()===1);await g.shot('cw-card-'+tag);await fits('card')}await g.act('meet-next')}
 let n=0;for(;n<30&&await p.locator('#sheet .opts').count();n++){if(n===0){await p.locator('#sheet .opts [data-ok="0"]').first().click();await g.shot('cw-check-'+tag)}await p.click('#sheet .opts [data-ok="1"]');await p.click('#sheet [data-act=next]')}
 ok(tag+' missed question came round again',n===11,n);ok(tag+' check finished',/Check finished/.test(await g.text()));
 const s=await g.st(),first=all.slice(0,5);ok(tag+' five words saved',first.every(id=>s.intro[id]&&s.cards[id+'.hear'])&&!s.intro[all[5]]);
 await g.act('close');await list();ok(tag+' five shown as met',await p.locator('#sheet .wordrun .link:not(.dim)').count()===5);ok(tag+' next five offered',/Learn the next 5/.test(await g.text()))}});
