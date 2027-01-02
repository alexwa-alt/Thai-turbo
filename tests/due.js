// Words taught in lessons that aren't in the word lists get review cards; and AI chats are given the words due for review first.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{
 const at=(sp,more={})=>seed({st:{},...more,set:{sp,rd:1,lvl:['','new','new','some','good','good'][sp],me:'m'}});
 // a lesson: every word shown as new gets a hear and a say card, and nothing already saved goes
 const g=await open({phone:true,state:at(1,{words:['gai']})}),{ev,p}=g;
 const r=await ev(()=>{loopOpen('p_rash','words',0,1,1);const seen=[];for(let i=0;i<lp.l.length;i++){lp.i=i;if(lp.l[i].k==='new'&&lp.l[i].w.th){loopShow();seen.push(lessonId(lp.l[i].w))}}return seen});
 let s=await g.st();ok('a word with no list entry gets both cards in a lesson',r.includes('l_คัน')&&r.every(id=>s.cards[id+'.hear']&&s.cards[id+'.say']),r.join(' '));
 ok('and what was saved before is still there',s.cards['gai.hear']?.due===9e12&&s.intro.gai===1);
 ok('the card can be reviewed',await ev(()=>{closeSheet();S.cards['l_คัน.hear'].due=1;const k=due().includes('l_คัน.hear');startSession(['l_คัน.hear']);return k&&/What does this mean/.test($('#body').innerText)&&[...document.querySelectorAll('.opts button')].some(b=>b.textContent==='itchy')}));
 await p.click('#sheet .opts [data-ok="1"]');await p.click('[data-act=next]');
 ok('and answering it is saved',(await g.st()).cards['l_คัน.hear'].reps===1);
 ok('numbers taught beside the easy chat get cards too',await ev(()=>{meet={q:[{...MORE.begin.p_key.extra[0],extra:1,syl:null}],i:0,p:'condo',then:'p_key',easy:1};meetNext();return !!S.cards['l_แปด.hear']&&!!S.cards['l_แปด.say']}));
 await p.close();
 // somebody who met one before this was built
 const h=await open({state:at(1,{x:{'loop.met':{'kan':1,t:1}}})});
 ok('a word met earlier is given its cards when the content arrives',await h.ev(()=>!!S.cards['l_คัน.hear']&&!S.cards['l_กุ้ง.hear']));await h.p.close();
 // what Claude is told
 for(const sp of [1,4]){const j=await open({state:at(sp,{words:['gunjae','pasadu','bad']})});
  const t=await j.ev(()=>{S.cards['pasadu.say'].due=5;lessonCard(MORE.begin.p_key.extra[0]);S.cards['l_แปด.hear'].due=3;return rules(talkOf('condo'))});
  const first=/WORDS DUE FOR REVIEW[^:]*: (.*)/.exec(t)?.[1]||'';
  if(sp===1)ok('level 1: due words first, oldest first',first.startsWith('แปด')&&/WORDS THE LEARNER KNOWS[^:]*: แปด /.test(t),first);
  else ok('level 4: due words are still given',first.startsWith('แปด')&&!/WORDS THE LEARNER KNOWS/.test(t),first);
  await j.p.close()}
 // a target word is left to the target list
 const k=await open({state:at(1,{words:['pasadu','gunjae']})});ok('target words aren’t repeated',await k.ev(()=>{S.cards['pasadu.hear'].due=1;return !/DUE FOR REVIEW[^\n]*พัสดุ/.test(knownWords(talkOf('condo')))}));await k.p.close()});
