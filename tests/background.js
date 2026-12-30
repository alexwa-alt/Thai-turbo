// People in the background of the coffee shop and the pharmacy, their short exchanges, and choosing between a ready-made chat and your own situation.
const {run,seed}=require('./lib');
run(async({ok,open})=>{
 const talk=async(g,T,id,lvl)=>{await g.ev(i=>bgTalk(i),id);for(let n=0;n<9&&await g.ev(()=>!!bx&&!!bgTurn());n++){
   if(lvl<3){await g.ev(()=>{document.querySelector('[data-act=bg-pick][data-ok="0"]').disabled=false});if(!n){await g.p.waitForTimeout(500);await g.p.click('[data-act=bg-pick][data-ok="0"]');ok(T+'a reply that doesn’t fit is explained',/doesn’t fit here/.test(await g.text()))}await g.p.waitForTimeout(500);await g.p.click('[data-act=bg-pick][data-ok="1"]')}
   else{if(!n){ok(T+'you speak before you see the line',await g.ev(()=>!$('.ez-turn .lines')&&!!$('#try')));await g.p.fill('#try','ขอโทษครับ')}await g.p.click('[data-act=bg-said]')}
   ok(T+'says it hasn’t been checked',/Not checked yet/i.test(await g.ev(()=>$('.ez-turn').textContent)));await g.p.waitForTimeout(500);await g.p.click('[data-act=bg-next]')}};
 await Promise.all([['phone ',{phone:true},1],['laptop ',{},4]].map(async([T,o,lvl])=>{
  const g=await open({...o,state:seed({words:['maa'],set:{}})});await g.ev(l=>{S.set.sp=l;S.set.lvl=OLDLVL[l]},lvl);await g.ev(()=>travel('cafe'));await g.p.waitForTimeout(500);
  ok(T+'people are there',await g.ev(()=>[...document.querySelectorAll('.folk .bg-p')].length>=4&&[...document.querySelectorAll('.folk .bg-p')].every(e=>e.getBoundingClientRect().height>40)));
  ok(T+'one person has something to say',await g.ev(()=>document.querySelectorAll('.folk button').length===1));
  const id=await g.ev(()=>$('.folk button').dataset.id);await g.ev(()=>$('.folk button').click());ok(T+'tapping them opens it',await g.ev(()=>$('#sheet').open&&!!bx));await g.ev(()=>closeSheet());await g.p.waitForTimeout(200);ok(T+'closing part-way leaves them there',await g.ev(()=>!bg.done&&document.querySelectorAll('.folk button:not([disabled])').length===1));
  for(const x of ['chair','chair','cake']){await talk(g,`${T}${x} `,x,lvl);ok(`${T}${x} ends`,await g.ev(()=>!bgTurn()&&!!$('[data-act=close]')));if(x==='chair'&&await g.ev(()=>bgLog('chair').n===1)){const l=await g.ev(()=>$('.slid').style.left);await g.p.click('#body [data-act=close]');await g.p.waitForTimeout(300);ok(T+'the chair moves',l!==await g.ev(()=>$('.slid').style.left));ok(T+'nobody else to talk to this visit',await g.ev(()=>!document.querySelector('.folk button:not([disabled])')))}else await g.ev(()=>closeSheet())}
  ok(T+'the second way was different',await g.ev(()=>bgLog('chair').n===2));ok(T+'coins once a day each',await g.ev(()=>coins())===10);
  await g.ev(()=>travel('pharm'));ok(T+'the pharmacy has its own people',await g.ev(()=>bg.place==='pharm'&&['shelf','queue'].includes(bg.id)&&document.querySelectorAll('.folk').length===1));for(const x of ['shelf','queue']){await talk(g,`${T}${x} `,x,lvl);await g.ev(()=>closeSheet())}
  await g.ev(()=>travel('market'));ok(T+'nobody elsewhere yet',await g.ev(()=>!$('.folk')&&!bg));
  ok(T+'goes when switched off',await g.ev(()=>{travel('cafe');const had=!!$('.folk');setS('off_people',1);render();return had&&!$('.folk')}));
  const w='beem';await g.ev(w=>talkMenu(w),w);ok(T+'both choices at the top',await g.ev(()=>document.querySelectorAll('.pick2 button').length===2&&$('.pick2').nextElementSibling.matches('.talks')));await g.p.click('[data-act=own-with]');ok(T+'straight to your own situation with them',await g.ev(()=>$('#ownwho').value)===w);
 }))});
