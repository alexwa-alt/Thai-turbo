// Every way of getting about is complete: the ribbon, All places, Explore, the Menu and the long lists, checked against what is really in the game.
const {run,seed}=require('./lib'),fs=require('fs');
run(async({ok,open})=>{
 // every button in the code has something that answers it
 const src=fs.readdirSync('../src').filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync('../src/'+f,'utf8')).join('\n')+fs.readFileSync((process.env.D||'../game')+'/index.html','utf8');
 const acts=[...new Set([...src.matchAll(/data-act=\\?["']?([a-z][a-z0-9-]*)["' \\>]/g)].map(m=>m[1]))].filter(a=>!a.endsWith('-'));
 await Promise.all([['phone ',{phone:true}],['laptop ',{}]].map(async([T,o])=>{
  const g=await open({...o,state:seed({words:['maa','gaew']})}),same=async(n,f)=>{const r=await g.ev(f);ok(T+n,!r.length,r.join(', '))};await g.ev(()=>more());
  if(!o.phone){const no=await g.ev(l=>l.filter(a=>!ACT[a]&&!EXTRA[a]),acts);ok('every button does something',!no.length,no.join(', '))}
  for(const story of [0,1]){if(story)await g.ev(()=>{S.st.family={at:0,t:1};render()});const S1=story?'with the family story under way, ':'';
   await same(S1+'the ribbon lists every place in its area',()=>{const bad=[];for(const p of PLACES.filter(openPlace)){goPlace(p.id);const got=[...document.querySelectorAll('#places [data-act=go]')].map(b=>b.dataset.id);for(const q of PLACES.filter(openPlace))if((areaOf(q.id)===areaOf(p.id))!==got.includes(q.id))bad.push(p.id+' '+q.id)}return bad});
   await same(S1+'All places has all of them once',()=>{allPlaces();const got=[...document.querySelectorAll('#body [data-act=place-go]')].map(b=>b.dataset.id),want=PLACES.filter(openPlace).map(p=>p.id);closeSheet();return [...want.filter(x=>got.filter(y=>y===x).length!==1),...got.filter(x=>!want.includes(x))]});
   await same(S1+'so do the pages under Explore',()=>{const got=[];goHome('','explore');for(const a of [...document.querySelectorAll('.areas button')].map(b=>b.dataset.id)){goHome(a);got.push(...[...document.querySelectorAll('#home .cards [data-act=go]')].map(b=>b.dataset.id))}return PLACES.filter(openPlace).map(p=>p.id).filter(x=>!got.includes(x))})}
  await g.ev(()=>goPlace('pharm'));await g.p.waitForTimeout(300);ok(T+'the full list is in reach however far the ribbon has moved',await g.ev(()=>{const n=$('#places'),r=$('.allp').getBoundingClientRect();return n.scrollLeft>50&&r.left>=0&&r.right<innerWidth&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('.allp')!==null}));
  await g.p.click('.allp');ok(T+'where you are is marked',await g.ev(()=>$('#body [aria-current]').dataset.id==='pharm'));await g.p.click('#body [data-act=place-go][data-id=temple]');ok(T+'one tap from Bangkok to the village',await g.ev(()=>place==='temple'&&!$('#sheet').open));
  await same('All conversations has every one that is open',()=>{talkMenu();const got=[...document.querySelectorAll('.talks [data-id]')].map(b=>b.dataset.id);return TALKS.filter(t=>openTalk(t)&&!got.includes(t.id)).map(t=>t.id)});
  await same('the word book has every word',()=>{book();return allWords().length===document.querySelectorAll('#blist>div').length?[]:['missing words']});
  await same('Extra practice has every activity',()=>{practice();const got=[...document.querySelectorAll('#body [data-id]')].map(b=>b.dataset.id);return practiceList().map(f=>f.id).filter(x=>!got.includes(x))});
  await same('every activity can be switched off and on',()=>{EXTRA.switches();const t=$('#body').textContent;return FEATS.filter(f=>!DOWN.has(f.id)&&!t.includes(f.title)).map(f=>f.id)});
  await same('everyone can be chosen for your own situation',()=>{ownForm({});const got=[...$('#ownwho').options].map(o=>o.value);return ownPeople().filter(x=>!got.includes(x))});
  await same('the Menu has every story',()=>{delete S.st.family;menu();const got=[...document.querySelectorAll('#body [data-act=story-log]')].map(b=>b.dataset.id);return STORIES.map(s=>s.id).filter(x=>!got.includes(x))});
  // each thing in the Menu opens a page of its own
  const n=await g.ev(()=>{menu();return document.querySelectorAll('#body .rows button').length}),bad=[];for(let i=0;i<n;i++){const r=await g.ev(async i=>{menu();const b=document.querySelectorAll('#body .rows button')[i],t=b.textContent.slice(0,40);b.click();await pause(250);const r=screen==='menu'||!$('#sheet').open||$('#body').textContent.trim().length<20?t:'';return r},i);if(r)bad.push(r)}ok(T+'everything in the Menu opens',!bad.length,bad.join(' | '))}))});
