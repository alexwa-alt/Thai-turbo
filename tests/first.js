// A complete beginner's first session, from the first screen to the end, then the easier versions of everything else
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{await Promise.all([true,false].map(async phone=>{const T=phone?'phone':'laptop',g=await open({phone,state:{...seed(),set:{subs:true,voice:'auto',rate:.85,signs:false,t:0}}}),p=g.p,wide=async n=>ok(`${T} ${n} fits the width`,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth));
 const quiz=async()=>{for(let i=0;i<40&&await p.locator('#sheet .opts [data-ok="1"]').count();i++){await p.click('#sheet .opts [data-ok="1"]');await g.act('next')}};
 await p.waitForTimeout(300);await p.click('.hello [data-act=hello]');await g.act('hello-pick','[data-k=sp][data-v="1"]');await g.act('hello-go');await g.shot('fs0-'+T);await g.act('first');
 ok(T+' three words first',/New word 1 of 3/.test(await p.innerText('#st')));ok(T+' with a picture',await p.locator('.wpic image').count()===1);await p.waitForTimeout(900);await g.shot('fs1-'+T);await wide('word');
 for(let i=0;i<3;i++){await g.act('meet-next');await p.waitForTimeout(60)}ok(T+' then a quick check',/quick check/.test(await p.innerText('#st')));await quiz();await wide('finish');await g.shot('fs2-'+T);
 ok(T+' the next part is offered',/Next: learn two more/.test(await g.text()));await g.act('close');await p.evaluate(()=>window.scrollTo(0,0));await g.ev(()=>goHome());ok(T+' it can be picked up from the home screen',/Step 2 of 5/.test(await p.innerText('.hello')));await g.shot('fs3-'+T);await p.click('.hello [data-act=first]');
 for(let i=0;i<2;i++){await g.act('meet-next');await p.waitForTimeout(60)}await quiz();await g.act('first');
 ok(T+' the hunt shows the English',(await p.innerText('#hunt')).includes(await g.ev(()=>BY[hunt.ids[0]].en)));await p.waitForTimeout(300);await g.shot('fs4-'+T);
 const hid=await g.ev(()=>hunt.ids.slice());ok(T+' all five to find',hid.length===5&&hid.includes('kanombpang'),hid+await p.innerText('#hunt'));for(let i=0;i<5;i++){await g.ev(()=>item(hunt.ids[hunt.i]));await p.waitForTimeout(80)}
 await g.act('first');for(let i=0;i<2;i++){ok(T+' one kind, five at most',await g.ev(()=>ord.want.length===1&&ord.want[0].n<6));if(!i){ok(T+' numbers to look at',/sǎam/.test(await p.innerText('.nums')));await g.shot('fs5-'+T);await wide('order')}
  const w=await g.ev(()=>[ord.want[0].g.id,ord.want[0].n]);for(let k=0;k<w[1];k++)await g.act('more',`[data-id=${w[0]}]`);await g.act('order-give');await g.act('order-next')}
 await g.act('first');ok(T+' asked to say it',/out loud/.test(await g.text()));await g.act('hear-first');await g.shot('fs6-'+T);await g.act('reveal-say');await g.act('grade','[data-r="3"]');await g.act('first');ok(T+' the end',/made a start/.test(await p.innerText('#st')));const s=await g.st();ok(T+' saved',s.x.first.on===0&&s.set.rate===.75&&s.set.sp===1);
 await g.act('story');ok(T+' story lines have English',await p.locator('#sheet .them .peeks').count()===0);await g.act('close');
 // the other activities at level 1
 ok(T+' no more than three words at once',await g.ev(()=>{startMeet('bts',5);return meet.q.length})===3);ok(T+' a scene has two replies',await g.ev(()=>{sceneOpen(Object.keys(MORE.cafe.scenes)[0]);while(!sc.turn)sceneNext();return sc.o.length===2&&sc.o.some(x=>x.ok)}));
 ok(T+' challenges are shorter',await g.ev(()=>/Find three things/.test(errands()[1].text)));ok(T+' extras say what they need',await g.ev(()=>{practice();return /Easier once you know/.test($('#body').textContent)&&!['fast','small','cafe'].includes($('#body .try')?.dataset.f)}));
 // and level 4 has none of it
 const h=await open({phone,state:seed({words:['kanombpang']})});ok(T+' level 4 is as it was',await h.ev(()=>{startMeet('bts',5);const a=meet.q.length===5&&!$('.wpic');startOrders('fon',3,1,'visit');const b=ord.lv===3&&!$('.nums');startHunt('super',5,'visit');const c=hunt.ids.length===5&&!$('#hunt').textContent.includes('bread');hunt=null;practice();return a&&b&&c&&!/Easier once/.test($('#body').textContent)&&/Find five/.test(errands()[1].text)&&!firstCard()}))}))
});
