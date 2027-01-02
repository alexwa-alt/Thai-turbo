// The look round after the first cup: only what is lit can be tapped, closing part-way loses nothing, and skipping says what hasn't been seen.   node tour.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone':'desk';
 const g=await open({phone,fresh:true}),p=g.p,wait=(n=700)=>p.waitForTimeout(n),at=()=>g.ev(()=>tourShown),tap=async s=>{await p.click(s);await wait()};
 await g.ev(()=>{hi={sp:1,rd:1};helloSave();S.set.me='m';welPut({said:1,need:'chat',sc:'',quiet:1});earn(20);save();goHome();buyIt('gaewgaafae')});await wait();
 ok(T+' a new beginner is due the tour, but not before the cup',await g.ev(()=>tourArmed()&&!tourOn()));
 await tap('[data-act=gift-take]');await tap('[data-act=pt-plain]');ok(T+' the show for the cup plays first, with the tour waiting',await g.ev(()=>!!$('#reward')?.open&&!tourOn()));await tap('#reward [data-rw=next]');await wait(900);await tap('#reward [data-rw=next]');await wait(900);
 ok(T+' it starts at the cup',await at()===0&&await g.ev(()=>place==='hkitchen'&&!!$('#tourhole')));await g.shot('tour-0-'+T);
 await p.click('.purse',{force:true});await wait();ok(T+' nothing else can be tapped',await g.ev(()=>!$('#sheet').open&&place==='hkitchen'));
 await tap('#scene [data-id=gaewgaafae]');await wait(2000);ok(T+' after hearing the cup, Explore is lit from where you are',await at()===1&&await g.ev(()=>place==='hkitchen'&&$('#tabs [data-id=explore]').classList.contains('tour-lit')&&!!$('#tourhole')));await g.shot('tour-1-'+T);
 await tap('#tabs [data-id=explore]');ok(T+' Explore',await at()===2&&await g.ev(()=>tab==='explore'));await g.shot('tour-2-'+T);
 await p.reload();await wait(1500);ok(T+' closing part-way keeps the place',await at()===2&&await g.ev(()=>tab==='explore'));
 await tap('#tabs [data-id=learn]');ok(T+' Learn',await at()===3);await g.shot('tour-3-'+T);
 await tap('#tour [data-act=tour-skip]');ok(T+' skipping lists only what is left',await g.ev(()=>[...document.querySelectorAll('.tour-left b')].map(b=>b.textContent).join()==='Tales,My Thai,Today'));await g.shot('tour-skip-'+T);
 await tap('#sheet .go[data-act=close]');ok(T+' and carrying on goes back to it',await at()===3);
 await tap('#tabs [data-id=tales]');await g.shot('tour-4-'+T);await tap('#tabs [data-id=mine]');ok(T+' My Thai',await at()===5);await g.shot('tour-5-'+T);
 await tap('#home [data-act=book]');ok(T+' the word book, with the card inside it',await at()===6&&await p.locator('#sheet #tour').count()===1);await g.shot('tour-6-'+T);
 await tap('#sheet .top [data-act=close]');ok(T+' back on Today with the shopping words next',await at()===7&&await g.ev(()=>$('.wel-next').dataset.id==='super'&&!!$('[data-act=nums]')));await g.shot('tour-7-'+T);
 ok(T+' it fits across',await g.ev(()=>document.documentElement.scrollWidth<=innerWidth));
 await tap('#home .wel-next');ok(T+' which opens, and the tour is over',await g.ev(()=>!tourOn()&&tour().done&&place==='super'&&!$('#tour')&&!$('#tourhole')));
 // level 3 and up are asked
 const h=await open({phone,fresh:true});await h.ev(()=>{hi={sp:4,rd:1};helloGo()});await h.p.waitForTimeout(500);ok(T+' level 4 is asked if they have played before',/Have you used Yak Rian/.test(await h.text()));
 await h.p.click('[data-act=tour-show]');await h.p.waitForTimeout(900);ok(T+' and is shown round from Explore',await h.ev(()=>tourShown===1&&tab==='today'));
 await h.p.click('#tour [data-act=tour-skip]');await h.p.waitForTimeout(400);await h.p.click('[data-act=tour-leave]');await h.p.waitForTimeout(700);ok(T+' skip it ends it',await h.ev(()=>!tourOn()&&!$('#tour')));
 const k=await open({phone,fresh:true});await k.ev(()=>{hi={sp:4,rd:1};helloGo()});await k.p.waitForTimeout(500);await k.p.click('[data-act=tour-known]');await k.p.waitForTimeout(500);ok(T+' or goes straight on',await k.ev(()=>!tourOn()&&screen==='start'));
 const o=await open({phone,state:seed({words:['naam']})});ok(T+' nobody with progress gets it unasked',await o.ev(()=>!tourArmed()&&!tourOn()));await o.p.click('text=Menu');await o.p.click('#sheet [data-act=tour-start]');await o.p.waitForTimeout(900);ok(T+' but it is in the Menu',await o.ev(()=>tourOn()&&tourShown===1));
}});
