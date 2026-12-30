// The learning loop in "The wrong key" (src/61-loop.js), at three levels, and that beginners are checked on every word they're taught.   node loop.js
const {run,seed}=require('./lib.js');
const at=(sp,more={})=>seed({st:{party:{e:0,s:0,n:0,k:[]}},...more,set:{sp,rd:1,lvl:['','new','new','some','good','good'][sp],me:'m',...more.set}});
run(async({open,ok})=>{
 // Plays turns until the loop stops. miss: which turn to get wrong first, know: what to say about words you're asked if you know
 const play=async(g,{miss=-1,know=true}={})=>{const seen=[];for(let n=0;n<70;n++){await g.p.waitForTimeout(310);const b=await g.ev(()=>screen==='loop'&&lp?{...loopNow(),at:lp.at,part:lp.part,wide:$('#body').scrollWidth>$('#body').clientWidth}:null);if(!b)return seen;const has=a=>g.p.locator(`#sheet [data-act=${a}]`).count(),w=b.w?.rom||b.w||b.l?.rom||'';
   if(b.at==='ask'){seen.push({k:b.k,w,part:b.part,again:!!b.again,text:await g.text()});if(b.wide)seen.wide=1}
   if(await has('loop-next'))await g.act('loop-next');else if(b.k==='new'&&b.do)await g.act('loop-do');else if(b.tap){if(seen.length-1===miss){await g.p.locator(`#sheet [data-act=loop-tap]:not([data-id="${b.tap}"])`).last().click();seen.note=await g.p.innerText('#after')}await g.p.locator(`#sheet [data-act=loop-tap][data-id="${b.tap}"]`).click()}
   else if(await has('loop-open'))await g.act('loop-open');else if(await has('loop-had'))await g.act('loop-had',`[data-v="${b.k==='try'?+know:+(seen.length-1!==miss)}"]`);else await g.act('loop-pick','[data-ok="1"]')}return seen};
 const kinds=(l,part,k)=>l.filter(x=>x.part===part&&(!k||x.k===k));
 await Promise.all([async()=>{ // level 1: everything, one word at a time
  const g=await open({phone:true,state:at(1)}),{ev,st}=g;await ev(()=>storyGo());await g.p.waitForTimeout(200);
  ok('1: the problem comes first, with its English',/stuck in the door/.test(await g.text())&&/Does the key work/.test(await g.text()));
  const l=await play(g,{miss:2}),w=kinds(l,'words');ok('1: three words, one at a time, each asked for before the next',w.filter(x=>!x.again).map(x=>x.k).join(' ')==='see new say new say hear new say hear hear',w.map(x=>x.k+':'+x.w).join(' '));
  ok('1: a missed one comes back',w.some(x=>x.again&&x.w==='gunjae'));ok('1: dâai has a plain meaning',!l.some(x=>/after an action/.test(x.text)));
  const j=kinds(l,'join');ok('1: both ways round, half the reply, then the whole of it twice',j.filter(x=>x.k==='pick').length===2&&j.filter(x=>x.k==='gap').length===1&&j.filter(x=>x.k==='say'&&/mâi dâai/.test(x.w)).length===2);ok('1: the floors are taught and checked too',['bpàed','sìb'].every(f=>j.some(x=>x.k==='new'&&x.w===f)&&j.some(x=>x.k==='hear'&&x.w===f)));
  ok('1: nothing sticks out sideways',!l.wide);ok('1: ready to talk',await ev(()=>screen==='loop-ready')&&await ev(()=>S.st.party.s)===2);
  const s=await st();ok('1: the words are in your reviews, the one you missed sooner',s.cards['c_dai.job']?.reps===1&&s.cards['mai.hear']?.reps===1&&s.cards['gunjae.say'].stability<s.cards['mai.say'].stability);
  await g.act('loop-talk');ok('1: straight into the conversation, with nothing left to teach',await ev(()=>screen==='easy'&&ez.id==='p_key'));
  for(let k=0;k<2;k++){await g.p.waitForTimeout(320);await g.act('easy-pick','[data-ok="1"]');for(const a of ['easy-hide','easy-show','easy-next']){await g.p.waitForTimeout(320);await g.act(a)}}
  ok('1: then the neighbour is next',await ev(()=>taleStep().part==='twist'));await ev(()=>storyGo());const t=await play(g);ok('1: two more questions, about other things',t.filter(x=>x.k==='pick').length===2&&t.some(x=>/kee-gáad/.test(x.text))&&t.some(x=>/líb/.test(x.text)));ok('1: with the English hidden',!t.some(x=>/Does your key card work/.test(x.text)));
  ok('1: and the part is over',await ev(()=>screen==='done'&&taleP().s===taleEp().steps.length));await g.p.close()},
 async()=>{ // opened by the conversation, left half-way, and a tap on the wrong thing
  const g=await open({state:at(1,{st:{}})}),{ev}=g;await ev(()=>startTalk('p_key'));ok('talking to her starts with the loop as well',await ev(()=>screen==='loop'&&lp.part==='words'));ok('and there’s a way past it',await g.p.locator('#sheet [data-act=easy-go][data-ready]').count()===1);
  await g.act('ears');await g.act('ears-done');ok('the page on spellings comes back to it',await ev(()=>screen==='loop'));
  await g.p.waitForTimeout(320);await g.act('loop-next');await g.p.waitForTimeout(320);await g.p.locator('#sheet [data-act=loop-tap][data-id=lif]').click();ok('a wrong tap says what that was',/That’s líb, lift. Look for gun-jae/.test(await g.p.innerText('#after')));
  await ev(()=>{closeSheet();loopOpen('p_key','words')});ok('closing it part-way keeps the words you’d met',await ev(()=>known('gunjae')&&!lp.l.some(b=>b.k==='new'&&b.w==='gunjae')&&lp.l.some(b=>b.k==='say'&&b.w==='gunjae')));
  await g.p.keyboard.press('Escape');await ev(()=>{S.set.me='f';loopOpen('p_key','join')});ok('answers follow how you speak',await ev(()=>{while(loopNow().k!=='pick')lp.i++;loopShow();return /khâ/.test($('#body .opts').innerText)&&!/khráb/.test($('#body .opts').innerText)}));await g.p.close()},
 async()=>{ // level 2
  const g=await open({phone:true,state:at(2)}),{ev}=g;await ev(()=>storyGo());await g.p.waitForTimeout(200);ok('2: English when asked for',!/Does the key work/.test(await g.text())&&await g.p.locator('#sheet [data-act=flip]').count()===1);
  const l=await play(g),w=kinds(l,'words');ok('2: two words at a time',w.map(x=>x.k).join(' ')==='see new new say say new new say say hear hear',w.map(x=>x.k).join(' '));ok('2: the conversation’s own words',await ev(()=>['gunjae','c_use','c_dai','laeghohng'].every(known)));ok('2: no half reply when it all went well',!l.some(x=>x.k==='gap')&&l.some(x=>x.k==='say'&&/gun-jae chái mâi dâai/.test(x.w)));await g.p.close();
  const h=await open({state:at(2)});await h.ev(()=>storyGo());ok('2: half of it first after a slip',(await play(h,{miss:3})).some(x=>x.k==='gap'));await h.p.close()},
 async()=>{ // level 4
  const g=await open({state:at(4)}),{ev}=g;await ev(()=>storyGo());ok('4: talk first, or see the words first',await g.p.locator('#sheet [data-act=talk-now]').count()===1&&/Show me the words first/.test(await g.text()));
  await g.act('loop-go');const l=await play(g);ok('4: asks what you know, and teaches nothing you do',l.filter(x=>x.k==='try').length===5&&!l.some(x=>x.k==='new'));await g.p.close();
  const h=await open({state:at(4,{talks:{p_key:{n:1,t:1}},words:['gunjae','lif','keegaad']})});await h.ev(()=>storyGo());const m=await play(h,{know:false});ok('4: after talking, only what was missing',m.filter(x=>x.k==='new').map(x=>x.w).join()==='bpradtuu,laeghohng'&&m.filter(x=>x.k==='say').length===2,m.map(x=>x.k+x.w).join(' '));ok('4: then on to the neighbour',await h.ev(()=>taleStep().part==='twist'));await h.ev(()=>storyGo());ok('4: a longer answer',(await play(h)).some(x=>/dtàe líb/.test(x.w)));await h.p.close();
  const n=await open({state:at(4,{st:{party:{e:0,s:2,n:0,k:[]}},talks:{p_key:{n:1,t:1}}})});ok('somebody further on in this part keeps their place',await n.ev(()=>taleStep().part==='twist'));await n.p.close()},
 async()=>{ // the plain faults
  const g=await open({state:at(1,{st:{}})}),{ev}=g;await ev(()=>startTalk('hdoor'));const all=await ev(()=>meet.q.map(x=>x.rom));for(let i=0;i<9&&await g.p.locator('#sheet [data-act=meet-next]').count();i++)await g.act('meet-next');
  const asked=await ev(()=>ses.q.map(k=>pcWord(parts(k)[0])?.rom));ok('every word taught is checked, extras and all, both ways',all.includes('dâai')&&all.includes('nùeng')&&all.every(r=>asked.filter(a=>a===r).length===2),all+' / '+asked);
  for(let i=0;i<24&&await g.p.locator('#sheet [data-act=pick]').count();i++){if(!i)await g.p.locator('#sheet [data-act=pick][data-ok="0"]').first().click();await g.act('pick','[data-ok="1"]');await g.act('next')}ok('and leads to the conversation, leaving no odd cards behind',await g.p.locator('#sheet [data-act=easy-go][data-ready]').count()===1&&await ev(()=>!Object.keys(S.cards).some(k=>/^~|plain/.test(k))));
  ok('tomorrow’s question about dâai is one a beginner can answer',await ev(()=>{startSession(['c_dai.job']);return /What does this mean/.test($('#body').innerText)&&/can; it works/.test($('#body').innerText)}));await g.act('pick','[data-ok="1"]');ok('and is marked',await ev(()=>S.cards['c_dai.job'].reps>0));
  ok('a beginner looks for words already met',await ev(()=>{closeSheet();for(const i of ['lif','bpradtuu'])introduce(word(i));startHunt('condo',4,'story');const r=hunt.ids;hunt=null;return r.length===4&&r.every(i=>known(i))&&r.every((x,i)=>x!==r[i+1])}));
  ok('with two new ones at most, each asked for twice',await ev(()=>{startHunt('market',4,'story');const r=hunt.ids;hunt=null;return r.length===4&&new Set(r).size===2}));
  ok('“What’s broken?” comes after its words',await ev(()=>STORIES[0].eps.find(e=>e.id==='leak').steps.map(s=>s.t).join()==='meet,fault,talk'));await g.p.close()}].map(f=>f()))});
