// The background layer can draw every kind of moving thing: each is there, takes no taps, is still with movement off and waits behind a sheet.
// Also: whole and sitting figures, and the café's own people once it has opened. Uses its own entries, not the game's data.
const {run,seed}=require('./lib');

const KINDS={num:[[300,200,120,70,['12','13','14'],2,'#2e2320','#f0c060']],doors:[[500,200,200,300,'#9a8468']],mist:[[750,300,300,150]],spark:[[1150,300,90]],
 screen:[[1250,200,160,110,'tv'],[1430,200,160,110,'beat'],[1610,200,160,110,'text'],[1800,240,40,60,'phone']],glint:[[300,400,200,250,20]],hand:[[700,620,80,60,'#a03020']],
 spin:[[850,620,140,'spokes'],[1020,620,140,'drum']],ripple:[[1250,700,220]],sway:[[1400,400,260,200,2,3]]};
const SAY={still:1,talk:['tkid']};

run(async({ok,open})=>{
 await Promise.all([['phone ',{phone:true}],['laptop ',{dark:true}]].map(async([T,o])=>{
  const g=await open({...o,state:seed({set:{}})});
  // puts a test entry in a place and draws it again from scratch
  const set=(key,d,still,at=key)=>g.ev((key,d,still,at)=>{S.set.still=still;MORE.places[key]=d;travel('home');travel(at)},key,d,still,at);
  const moving=()=>g.ev(()=>document.getAnimations().filter(a=>a.effect.target?.closest?.('.folk,.bg-under')&&a.playState==='running').length);
  // what a picture of the whole layer looks like at each thing: how much of it is painted at all
  const seen=()=>g.ev(()=>Object.fromEntries([...document.querySelectorAll(':is(.folk,.bg-under) .bg-t')].map((e,i)=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.className.slice(5)+i,c.display!=='none'&&c.visibility!=='hidden']})));
  for(const still of [false,true]){const M=T+(still?'movement off: ':'');await set('gym',KINDS,still);await g.p.waitForTimeout(700);
   const kinds=Object.keys(KINDS);
   ok(M+'every kind is drawn',await g.ev(k=>k.filter(k=>!document.querySelector(':is(.folk,.bg-under) .bg-'+k)),kinds).then(l=>!l.length));
   ok(M+'as many of each as asked for',await g.ev(n=>document.querySelectorAll(':is(.folk,.bg-under) .bg-t').length===n,Object.values(KINDS).flat(1).length));
   ok(M+'each is shown',Object.values(await seen()).every(Boolean));
   ok(M+'none takes a tap',await g.ev(()=>[...document.querySelectorAll(':is(.folk,.bg-under) :is(.bg-t, .bg-t *)')].every(e=>getComputedStyle(e).pointerEvents==='none')));
   ok(M+'the swaying piece has its part of the painting',await g.ev(()=>{const i=document.querySelector('.bg-sway img');return !!i&&i.complete&&i.naturalWidth>0&&i.getAttribute('src')===`art/gym-${isNight()?'night':'day'}.webp`}));
   await g.p.locator('#scene').screenshot({path:__dirname+'/bgkinds-'+(o.phone?'phone':'night')+(still?'-still':'')+'.png',animations:'allow'});
   ok(M+'the swaying painting is behind the things you tap',await g.ev(()=>{const u=$('.bg-under');return u.nextElementSibling===$('#scene .fg')&&!$('.folk .bg-sway')}));
   ok(M+'the drawings fill their own boxes',await g.ev(()=>[...document.querySelectorAll('.folk .bg-t svg')].every(s=>Math.abs(s.clientHeight||s.getBoundingClientRect().height)>0&&Math.abs(parseFloat(getComputedStyle(s).height)-s.parentNode.clientHeight)<2)));
   const n=await moving();ok(M+(still?'nothing moves':'they move'),still?n===0:n>=14,n);
   if(still){ok(M+'doors are shut',await g.ev(()=>[...document.querySelectorAll('.bg-doors b')].every(b=>getComputedStyle(b).translate==='none')));
    ok(M+'no sparks',await g.ev(()=>[...document.querySelectorAll('.bg-spark svg')].every(e=>getComputedStyle(e).opacity==='0')));
    ok(M+'the second hand is at 12',await g.ev(()=>getComputedStyle($('.bg-hand b')).rotate==='none'));
    ok(M+'the first number shows',await g.ev(()=>{const a=$('.bg-num').getBoundingClientRect(),b=$('.bg-num span').getBoundingClientRect();return Math.abs(a.top-b.top)<3}))}
   else{await g.ev(()=>menu());await g.p.waitForTimeout(300);ok(M+'all wait behind a sheet',await moving()===0,await moving());await g.ev(()=>closeSheet());await g.p.waitForTimeout(300);ok(M+'and carry on after it',await moving()>=14)}}
  ok(T+'night is the scene’s night',await g.ev(d=>$('.folk').classList.contains('night')===d,!!o.dark));
  await g.ev(d=>{document.documentElement.dataset.look=d},o.dark?'day':'night');await g.p.waitForTimeout(300);
  ok(T+'changing light repaints it with the other painting',await g.ev(d=>$('.folk').classList.contains('night')!==d&&$('.bg-sway img')?.getAttribute('src').includes(d?'-day':'-night'),!!o.dark));
  await g.ev(d=>{document.documentElement.dataset.look=d},o.dark?'night':'day');
  // outdoors the painting is in layers
  await set('vans',{sway:[[200,200,200,200,1,3]]},false);await g.p.waitForTimeout(700);
  ok(T+'sways a layered picture too',await g.ev(()=>$('.bg-sway img')?.getAttribute('src').startsWith('art/l-vans-')));
  // a picture that never comes leaves the painting alone
  await g.ev(()=>{const real=grab;grab=()=>new Promise(()=>{});travel('home');travel('vans');grab=real});await g.p.waitForTimeout(300);
  ok(T+'nothing is drawn until the picture has come',await g.ev(()=>!!$('.bg-sway')&&!$('.bg-sway img')&&document.querySelectorAll('.bg-under').length===1));
  // people: stand in for any new figure that has not been drawn yet
  await g.ev(()=>{if(!SIZE('zsitm')){LSPR.zsitm=LSPR.zsit;SMALL.add('zsitm');LIKE.zsitm='zsit';LSPR.zsitma=LSPR.zsita;SMALL.add('zsitma');LIKE.zsitma='zsita'}});
  await g.ev(()=>{MORE.exchanges.tkid=MORE.exchanges.cake;MORE.exchanges.tman=MORE.exchanges.cake});
  await set('gym',{sits:[{id:'zkid',x:500,y:1050,s:1.1,face:1,...SAY},{id:'zsitm',arm:'zsitma',x:900,y:1012,s:1.05,face:-1,talk:['tman']}],walks:{y:1100,s:1,from:-160,stops:[[1400,9]],who:[{id:'zkid',still:1}]}},true);await g.p.waitForTimeout(600);
  ok(T+'whole figures are one picture, walking or not',await g.ev(()=>[...document.querySelectorAll('.bg-p')].filter(e=>e.querySelectorAll('img').length===1).length===2));
  ok(T+'a sitting man has no separate legs',await g.ev(()=>![...document.querySelectorAll('.bg-p')][1].querySelector('.lega,.legb')));
  for(const [id,who] of [['tkid','zkid'],['tman','zsitm']]){await g.ev(id=>bgTalk(id),id);await g.p.waitForTimeout(400);ok(`${T}${who} has a face in the exchange`,await g.ev(()=>!!$('.bgface image')));
   await g.p.locator('#sheet .bgface').first().screenshot({path:__dirname+`/bgkinds-face-${who}.png`}).catch(()=>{});await g.ev(()=>closeSheet());await g.p.waitForTimeout(200)}
  // the café
  await g.ev(()=>{delete S.st.cafe});await set('newcafe',{glint:[[300,300,100,100,0]]},false);
  await g.ev(()=>{MORE.places.cafeopen={ripple:[[900,700,200]]};render()});await g.p.waitForTimeout(300);
  ok(T+'while it is shut it has the shut shop’s things',await g.ev(()=>!!$('.bg-glint')&&!$('.bg-ripple')));
  await g.ev(()=>{S.st.cafe={e:4,s:0,n:0,t:1};render()});await g.p.waitForTimeout(300);
  ok(T+'opening while you are there repaints it',await g.ev(()=>!$('.bg-glint')&&!!$('.bg-ripple')&&document.querySelectorAll('.folk').length===1));
  await g.ev(()=>{delete MORE.places.cafeopen;travel('home');travel('newcafe')});
  ok(T+'with no entry of its own the open café keeps the other',await g.ev(()=>!!$('.bg-glint')));
 }))});
