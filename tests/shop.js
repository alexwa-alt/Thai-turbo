// The shop is easy to find, and everything points at the next thing you could have. node shop.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){
 const g=await open({phone,state:seed({earn:60,spent:0,own:{}})}),n=phone?'phone':'desk';
 ok(n+': the purse says Shop',/Shop/.test(await g.p.innerText('.purse')));
 ok(n+': home shows what you can buy',/You can buy the coffee cup/.test(await g.p.innerText('.nest')));
 await g.p.locator('.nest').scrollIntoViewIfNeeded();await g.shot('shop-today-'+n);
 await g.p.click('.purse');ok(n+': six rooms',await g.p.locator('.wares').count()===6);await g.shot('shop-list-'+n);
 ok(n+': nothing for the farm',!/farm/i.test(await g.p.innerText('#body')));
 ok(n+': it fits across',await g.ev(()=>$('#body').scrollWidth<=$('#body').clientWidth+1));
 await g.p.click('#body [data-id=gaewgaafae][data-act=buy-it]');ok(n+': buying starts by asking the price',/tâo-rài/.test(await g.p.innerText('#body')));
 await g.ev(()=>{closeSheet();S.own.gaewgaafae=1;S.spent=50;save();goHome();sheet('done','Round finished','<ul class="tally"><li><strong>5</strong> words</li><li><strong>5</strong> coins earned</li></ul>')});
 ok(n+': coins earned say what is next',/50 more for the jasmine garland/.test(await g.p.innerText('.coinnote')));await g.shot('shop-note-'+n);
 await g.ev(()=>{closeSheet();goPlace('hkitchen')});await g.p.waitForTimeout(900);await g.shot('shop-kitchen-'+n);
 ok(n+': the cup is in the kitchen',await g.p.locator('#scene [data-id=gaewgaafae]').count()>0);
 if(phone){await g.ev(()=>{closeSheet();const i=STORIES[0].eps.findIndex(e=>e.id==='train');S.own={};S.earn=90;S.spent=0;S.set.tale='party';S.st={party:{e:i,s:STORIES[0].eps[i].steps.length-1,n:0}};save();render()});
  ok('the story sends you to buy it',await g.ev(()=>/coffee cup/.test(taleLine())||[taleLine()]));await g.ev(()=>storyGo());ok('and takes you to the coffee shop',await g.ev(()=>place==='cafe'&&screen==='price'||[place,screen]));}
 await g.done?.()}});
