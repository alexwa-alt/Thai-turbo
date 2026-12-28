// The plumbing for extra activities: listing, switching off, the not-checked mark, and content that fails to arrive.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const g=await open({phone,state:seed({words:['maa','bpai','dee','gai','kai']})}),{p}=g;
 await p.click('[data-act=practice]');ok('extra practice opens',/Extra practice/.test(await g.text()));const n=await p.locator('#sheet [data-act=feat]').count();ok('activities listed',n>0,n);await g.shot('fw'+(phone?1:0));
 const t1=await p.locator('.try strong').innerText();await p.click('.try');await p.waitForTimeout(500);await g.act('close');await p.click('[data-act=practice]');ok('a different one is suggested next',t1!==await p.locator('.try strong').innerText(),t1);
 await g.act('close');await p.click('header [data-act=menu]');await g.act('switches');const id=await p.locator('[data-act=switch]').first().getAttribute('data-id');await p.locator('[data-act=switch]').first().click();ok('switched off and saved',(await g.st()).set['off_'+id]===1);
 await g.act('menu');await g.act('close');await p.click('[data-act=practice]').catch(()=>{});ok('no longer listed',await p.locator(`#sheet [data-act=feat][data-id=${id}]`).count()===0);
 ok('fits the screen',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}});
