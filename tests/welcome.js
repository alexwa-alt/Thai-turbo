// Somebody new: two questions, a coffee ordered in Thai, a short Today page. And every way out of it.
const {run,seed}=require('./lib');const O=process.env.OUT;
run(async({ok,open})=>{
 const blank=()=>{const s=seed();delete s.set.lvl;delete s.set.me;s.set.t=0;return s};
 await Promise.all([['phone ',{phone:true},'1','m'],['laptop ',{},'2','f']].map(async([T,o,lvl,me])=>{
  const g=await open({...o,state:blank()}),p=g.p,shot=n=>O&&p.screenshot({path:`${O}/${T.trim()}-${n}.png`,fullPage:false});await p.waitForTimeout(300);
  ok(T+'greeted, with nothing else on the page',await g.ev(()=>!!$('.wel.hello')&&!$('.tale')&&!$('.side')&&document.querySelectorAll('.wel [data-act=wel-level]').length===3));await shot('1');
  await p.click(`[data-act=wel-level][data-v="${lvl}"]`);ok(T+'asked what would help',await g.ev(()=>document.querySelectorAll('[data-act=wel-need]').length===5));ok(T+'the level is saved',await g.ev(v=>spLevel()===+v,lvl));await shot('2');
  await p.click('[data-act=wel-need][data-v="around"]');await shot('3');ok(T+'kept if they leave now',(await g.st()).x.welcome.step==='coffee');await p.click(`[data-act=speak-as][data-k=${me}]`);await p.click('[data-act=wel-coffee]');
  const next=async()=>{await p.waitForTimeout(350);await p.click('#sheet [data-act=wel-go]')};await p.waitForTimeout(100);await shot('4');for(let i=0;i<5;i++)await next();
  for(let i=0;i<3;i++){await p.waitForTimeout(350);if(!i){await shot('5');await p.click('#sheet [data-act=wel-pick][data-ok="0"]');ok(T+'a wrong answer is not the end',/Listen again/.test(await g.text()))}await p.click('#sheet [data-act=wel-pick][data-ok="1"]');await p.waitForTimeout(950)}
  await p.waitForTimeout(350);await p.click('#sheet [data-act=wel-tile][data-i="4"]');ok(T+'a word out of order is explained',/Next is “could I have”/.test(await g.text()));for(let i=0;i<5;i++){await p.waitForTimeout(350);if(i===2)await shot('6');await p.click(`#sheet [data-act=wel-tile][data-i="${i}"]`)}
  ok(T+'ends the sentence as they do',(await p.innerText('.wel-line')).includes(me==='f'?'khâ':'khráb'));await next();await p.waitForTimeout(350);await shot('7');await p.click('#sheet [data-act=wel-pick][data-ok="1"]');await p.waitForTimeout(1300);await shot('8');
  ok(T+'the whole order to say',/gaa-fae yen/.test(await g.text())&&/Not checked yet/i.test(await g.text()));await p.click('#sheet [data-act=wel-go]');await p.waitForTimeout(400);await shot('9');ok(T+'coins and words',await g.ev(()=>coins()===10&&known('gaew')&&known('waannoi')));
  await p.click('#sheet .go');await p.waitForTimeout(300);ok(T+'a short Today page',await g.ev(()=>/You can say 5 things in Thai/.test($('#home').textContent)&&!$('.tale')&&document.querySelectorAll('.wel-next').length===1&&$('.wel-next').dataset.id==='taxi'));await shot('10');
  ok(T+'nothing sticks out sideways',await g.ev(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.reload();await p.waitForTimeout(700);ok(T+'still short next time',await g.ev(()=>!!$('.wel-next')));
  await p.click('.wel-next');await p.waitForTimeout(400);ok(T+'the next step opens there',await g.ev(()=>place==='taxi'&&$('#sheet').open&&/New word 1 of/.test($('#st').textContent)));await g.ev(()=>{closeSheet();goHome()});
  await p.click('#tabs [data-id=explore]');ok(T+'everywhere is open',await g.ev(()=>document.querySelectorAll('.areas button').length>=3));await p.click('#tabs [data-id=today]');await p.click('[data-act=wel-all]');ok(T+'everything, when asked',await g.ev(()=>!!$('.tale')&&!!$('.side')&&!$('.wel')))}));
 // the other ways through
 const g=await open({phone:true,state:blank()});await g.p.waitForTimeout(300);await g.p.click('[data-act=wel-out]');ok('looking round first gives the full page',await g.ev(()=>!!$('.tale')&&!$('.wel')&&spLevel()===1));
 const h=await open({state:blank()});await h.p.waitForTimeout(300);await h.p.click('[data-act=wel-level][data-v="4"]');ok('someone who gets by goes straight to the story and the word check',await h.ev(()=>$('#sheet').open&&/main story/i.test($('#sheet').textContent)&&!keep('welcome').step));await h.ev(()=>closeSheet());ok('and has the full page',await h.ev(()=>!!$('.tale')));
 const k=await open({state:seed({words:['maa']})});ok('nobody with progress is greeted',await k.ev(()=>!$('.wel')&&!!$('.tale')));
 // on a slow connection: greeted before the code is here, a tap in the meantime counts, and nothing else is fetched until the coffee is over
 for(const late of ['never answers','has old progress']){const q=await open({phone:true,state:blank()}),p=q.p,asked=[];await p.addInitScript(late=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.clear()}
   const old=late==='never answers'?null:{set:{lvl:'some',sp:3,t:9e12},intro:{maa:1},cards:{},sort:{}};self.claude={use:n=>new Promise(r=>{if(n==='user')r({id:async()=>'abc'});if(n==='db'&&old)setTimeout(()=>r({doc:()=>({onSnapshot:f=>f({exists:true,metadata:{},data:()=>old}),set:async()=>{}})}),2500)})}},late);
  p.on('request',r=>asked.push(r.url()));await p.evaluate(()=>sessionStorage.removeItem('x'));await p.route('**/app.js',async r=>{await new Promise(x=>setTimeout(x,1200));await r.continue()});await p.reload({waitUntil:'commit'});await p.waitForSelector('.wel.hello [data-act=wel-level]');
  ok(late+': greeted before the code is here',await p.evaluate(()=>document.body.classList.contains('booting')));await p.click('[data-act=wel-level][data-v="1"]');ok(late+': the tap is answered',/One moment/.test(await p.innerText('.wel-wait'))&&await p.locator('[data-held]').count()===1);
  if(late==='never answers'){await p.waitForSelector('[data-act=wel-need]',{timeout:12000});ok('and counts once we know they’re new',true);await p.waitForTimeout(1800);ok('the lesson is fetched, and pictures of other places are not',asked.some(u=>/more\.js/.test(u))&&!asked.some(u=>/sprites|l-(town|house|village)/.test(u)),asked.filter(u=>/sprites|art\/l-/.test(u)).join(' '))}
  else{await p.waitForSelector('.tale',{timeout:12000});await p.waitForTimeout(300);ok('somebody with progress online gets their own page, whatever they tapped',await q.ev(()=>spLevel()===3&&!$('.wel')))}}
});
