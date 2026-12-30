// Levels: old settings carried across, the Your level screen, and what the table gives out
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{
 const lv=async(set,extra)=>{const g=await open({state:seed({set:{lvl:undefined,...set},...extra})});const r=await g.ev(()=>[spLevel(),rdLevel(),gets('whole'),learnerIs()]);await g.p.close();return r};
 ok('new becomes 1',(await lv({lvl:'new'}))[0]===1);ok('some becomes 3',(await lv({lvl:'some'}))[0]===3);const good=await lv({lvl:'good'});ok('good becomes 4, with nothing changed',good[0]===4&&good[2]===0&&/quite good but their vocabulary is limited, and they can barely read/.test(good[3]));
 {const g=await open({state:seed({set:{lvl:'new'}})});ok('every level setting asked for is in the table',!(await g.ev(async()=>{const t=await (await fetch('app.js')).text();return [...new Set([...t.matchAll(/\bgets\('(\w+)'\)/g)].map(m=>m[1]))].filter(k=>!GETS[k])})).length);await g.p.close()}
 ok('nobody asked: as before',(await lv({}))[0]===4);
 ok('an older copy that changed the setting wins',(await lv({lvl:'some',sp:1}))[0]===3);ok('otherwise the finer level stands',(await lv({lvl:'good',sp:5}))[0]===5);
 ok('reading level from symbols',(await lv({lvl:'good'},{symbols:30}))[1]===3&&(await lv({lvl:'good'},{symbols:99}))[1]===4&&good[1]===2);
 ok('a reader is not called a non-reader',!/read Thai script\./.test((await lv({lvl:'good',rd:5}))[3].replace('They can read Thai script.','')));
 for(const phone of [true,false]){const T=phone?'phone':'laptop',g=await open({phone,state:seed({set:{lvl:'good'},symbols:5})}),p=g.p;
  await p.click('header [data-act=menu]');ok(T+' the Menu says your level',/Speaking: comfortable\. Reading: learning symbols/.test(await g.text()));await g.act('hello');
  ok(T+' ten choices, yours marked',await p.locator('#sheet [data-act=hello-pick]').count()===10&&await p.locator('#sheet [data-act=hello-pick][aria-pressed=true]').count()===2);
  await p.locator('#sheet .lv .spk').first().click();ok(T+' a line to hear',(await p.evaluate(()=>T.said)).includes('เอาอันนี้ครับ'));
  ok(T+' fits the width',await p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth));await g.shot('lv-'+T);
  await g.act('hello-pick','[data-k=sp][data-v="2"]');await g.act('hello-go');let s=await g.st();ok(T+' saved for new and old copies',s.set.sp===2&&s.set.lvl==='new'&&s.set.rd===2&&!Object.keys(s.sort).length,JSON.stringify(s.set));ok(T+' no symbols given away',Object.keys(s.gr).length===5);
  await p.click('header [data-act=menu]');await g.act('hello');await g.act('hello-pick','[data-k=rd][data-v="4"]');await g.act('hello-go');s=await g.st();ok(T+' a reader gets every symbol',Object.keys(s.gr).length>=44&&s.set.rd===4);
  const m=await g.ev(()=>{const a=JSON.parse(JSON.stringify(S)),b=JSON.parse(JSON.stringify(S));b.set={...b.set,lvl:'some',t:a.set.t+5};S=merge(a,b);return spLevel()});ok(T+' joined with an older phone',m===3);await p.close()}
});
