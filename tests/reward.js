// The show for a new thing at home: after buying, after repainting, "See it", the New mark, keeping still, and every thing once.   node reward.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{await Promise.all([true,false].map(async phone=>{
 const n=phone?'phone':'desk',g=await open({phone,dark:!phone,state:seed({earn:99999,spent:0,own:{}})}),{p}=g;
 const up=()=>p.waitForFunction(()=>document.querySelector('#reward')?.open,null,{timeout:15000}),gone=()=>p.waitForFunction(()=>!document.querySelector('#reward')?.open,null,{timeout:15000});
 const buy=id=>g.ev(id=>{const h=HOMEWARE.find(h=>h.id===id);travel(h.shop);askPrice(id);buyYes();buy.cash=[buy.price];payUp()},id),seek=t=>g.ev(t=>rewardSeek(t),t),wait=ms=>p.waitForTimeout(ms);
 await buy('lampohng');await g.act('pt-plain');await up();ok(n+': buying starts the show',true);
 for(const t of [2.4,4.9,5.8,7.1,9]){await seek(t);await wait(t>4.3?700:200);await g.shot(`reward-${n}-${t}`)}
 ok(n+': it ends in the room, sheet closed',await g.ev(()=>place==='hliving'&&!$('#sheet').open));
 ok(n+': the thing is showing again',await g.ev(()=>document.querySelector('#scene [data-id=lampohng]').style.visibility===''));
 await p.click('#reward [data-rw=next]');await gone();ok(n+': Done closes it',true);
 ok(n+': New on the thing and its room',await g.ev(()=>!!document.querySelector('#scene .newtag')&&!!document.querySelector('#places [data-id=hliving] .newdot')));await g.shot('reward-new-'+n);
 await g.ev(()=>item('lampohng'));ok(n+': tapping it takes New away',await g.ev(()=>!document.querySelector('#scene .newtag')&&!document.querySelector('.newdot')&&S.x['new.lampohng'].on===0));
 // See it
 await g.ev(()=>goSee('lampohng'));await up();await wait(1500);await g.shot('reward-see-'+n);await p.keyboard.press('Escape');await gone();ok(n+': See it shows where, and Escape closes',true);
 // painted again: the short one, over the sheet
 await g.ev(()=>{shop();ptOpen('lampohng')});await p.waitForFunction(()=>__ev('ptOn&&ptOn.E')&&true);await g.act('pt-clear');await g.act('pt-default');await g.act('pt-finish');await up();ok(n+': repainting plays the short one',true);await gone();ok(n+': and leaves you where you were',await g.ev(()=>$('#sheet').open&&screen==='yours-in'));await g.ev(()=>closeSheet());
 // keeping still
 await g.ev(()=>setS('still',true));await g.ev(()=>render());await buy('maewgwag');await g.act('pt-plain');await up();await wait(600);await g.shot('reward-still-'+n);await p.click('#reward [data-rw=next]');await wait(900);ok(n+': keeping still, a tap goes to the room',await g.ev(()=>place==='hdoor'));await g.shot('reward-still-room-'+n);await p.click('#reward [data-rw=next]');await gone();await g.ev(()=>setS('still',false));
 // a story keeps its way back
 await g.ev(()=>{S.own.giitaa=now()});
 await g.ev(()=>homeShow('full',HOMEWARE.find(h=>h.id==='giitaa'),'A story waits'));await up();await g.ev(()=>rewardSeek(9));await wait(500);ok(n+': the story button',await p.locator('#reward [data-rw=story]').isVisible());await g.ev(()=>rewardEnd());
 ok(n+': the show is loaded with an effect of its own for every thing',await g.ev(()=>HOMEWARE.every(h=>TRICKS[h.id])));
 // every thing, once
 if(phone){for(const id of await g.ev(()=>HOMEWARE.map(h=>h.id))){await g.ev(id=>{S.own[id]=1;homeShow('full',HOMEWARE.find(h=>h.id===id))},id);await up();await g.ev(()=>rewardSeek(2.4));await wait(60);await g.ev(()=>rewardSeek(9));await wait(450);
   const r=await g.ev(id=>{const e=document.querySelector(`#scene [data-id=${id}] image`)||document.querySelector(`#scene [data-id=${id}]`),b=e?.getBoundingClientRect();return !!b&&b.width>0&&b.left>-b.width/2&&b.right<innerWidth+b.width/2&&b.top>0&&b.bottom<innerHeight},id);if(!r)ok(`${n}: ${id} is on screen at the end`,false);await g.ev(()=>rewardEnd())}}
 await p.close()}))});
