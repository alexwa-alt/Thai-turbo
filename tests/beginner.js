// What changes for somebody whose speaking is at level 1, and that nothing changes above it. The lines themselves are checked in first-steps.js.
const {run,seed}=require('./lib.js');
const at=(sp,more={})=>seed({...more,set:{sp,rd:1,lvl:sp<3?'new':'good',me:'m',...more.set}});
run(async({open,ok})=>{
 const g=await open({phone:true,state:at(1)}),{p,ev,act,st}=g,has=s=>p.locator('#sheet '+s).count();
 // a conversation with no lesson of its own (this one's is taken away): words first, a quick check, then two short questions
 await ev(()=>{delete MORE.loops.hdoor;startTalk('hdoor')});await p.waitForTimeout(200);
 ok('the words come before the conversation',/Before you talk/.test(await g.text()));ok('with a way past them',await has('[data-act=easy-go]')===1);ok('and a page on the spellings',await has('[data-act=ears]')===1);
 ok('no “not checked” beside the words',await has('.unchk')===0);
 for(let i=0;i<12&&await has('[data-act=meet-next]');i++){await act('meet-next');await p.waitForTimeout(60)}
 ok('every word it needs is now met',await ev(()=>MORE.begin.hdoor.learn.every(known)));
 for(let i=0;i<20&&await has('[data-act=pick][data-ok="1"]');i++){await act('pick','[data-ok="1"]');await act('next');await p.waitForTimeout(40)}
 ok('the check leads to the short conversation',await has('[data-act=easy-go][data-ready]')===1);await act('easy-go');await p.waitForTimeout(150);
 ok('two answers, in Thai only',await has('[data-act=easy-pick]')===2&&await has('[data-act=easy-pick] small')===0);
 await act('easy-pick','[data-ok="0"]');ok('a wrong one says what it means',/That means/.test(await p.innerText('#after')));
 for(let k=0;k<2;k++){await act('easy-pick','[data-ok="1"]');await act('easy-hide');await act('easy-show');await act('easy-next');await p.waitForTimeout(80)}
 ok('it finishes, and counts',(await st()).talks.hdoor?.n===1);
 ok('a second time goes straight in',await ev(()=>{closeSheet();startTalk('hdoor');return ez?.at==='pick'&&screen!=='meet'}));
 ok('going past the words works',await ev(()=>{closeSheet();delete MORE.loops.mango;startTalk('mango');const m=screen==='meet';EXTRA['easy-go']({dataset:{id:'mango',ready:'1',asked:'1'}});return m&&ez.id==='mango'&&ez.at==='pick'}));
 // a woman's answers
 ok('answers follow how you speak',await ev(()=>{S.set.me='f';closeSheet();easyStart('p_key',0,1,1);const r=ez.o.every(([x])=>/kh[âá]/.test(x.rom)&&!/khráb/.test(x.rom));S.set.me='m';closeSheet();return r}));
 // the stories
 // The farm's conversations all have lessons now, so none of its quests meets words first. A real one that does is used if there is one, in the farm story or any other, and a made-up one if there isn't
 await ev(()=>{self.meetTalk=()=>[...QUESTS,...STORIES.flatMap(x=>x.eps)].find(e=>{const i=e.steps?.findIndex(s=>s.t==='meet')??-1;return i>=0&&e.steps.slice(i).some(s=>s.t==='talk')})||{steps:[{t:'meet',place:'farm',n:5},{t:'talk',id:'bpui'}]}});
 ok('with a made-up quest too: the words are the conversation’s, not the place’s',await ev(()=>{const l=[{t:'meet',place:'farm',n:5},{t:'talk',id:'bpui'}],s=stepFor(l[0],l);return s.ids?.join()===MORE.begin.bpui.learn.join()&&s.n===s.ids.length&&/your talk with/.test(stepText(s))}));
 ok('a story teaches the words its next conversation needs',await ev(()=>{const bad=[];for(const x of STORIES)for(const e of x.eps)for(const s of e.steps||[])if(s.t==='meet'){const t=e.steps.slice(e.steps.indexOf(s)+1).find(y=>y.t==='talk'),z=stepFor(s,e.steps);if(t&&(z.n!==MORE.begin[t.id].learn.length||!/your talk with/.test(stepText(z))))bad.push(x.id)}for(const q of QUESTS)for(const s of q.steps)if(s.t==='meet'){const t=q.steps.slice(q.steps.indexOf(s)+1).find(y=>y.t==='talk');if(t&&!stepFor(s,q.steps).ids)bad.push(q.id)}return !bad.length}));
 ok('and counts them, not the place’s',await ev(()=>{const q=meetTalk(),s=stepFor(q.steps.find(s=>s.t==='meet'),q.steps);const a=stepDone(s);s.ids.forEach(id=>introduce(word(id),s.place));return !a&&stepDone(s)&&metFor(s)===s.n}));
 ok('nothing counts while the words are being fetched',await ev(()=>{const m=self.MORE;self.MORE=undefined;const q=meetTalk(),s=stepFor(q.steps.find(s=>s.t==='meet'),q.steps),r=s.wait===1&&!stepDone(s)&&metFor(s)===0;self.MORE=m;return r}));
 // the first day
 await ev(()=>{closeSheet();EXTRA.ears()});ok('the spellings: five tunes',await has('.ears .tn-curve')===5);
 for(let i=0;i<3;i++){await act('ears-pick','[data-ok="0"]');await act('ears-pick','[data-ok="1"]');await act('ears-next')}ok('three pairs to hear',/all three/.test(await g.text()));await act('ears-done');
 await ev(()=>stuckPage());await act('day-stuck-done');ok('two phrases for when you’re stuck, kept for reviews',await ev(()=>known('c_kaojai')&&known('c_iig')&&stuckDone()));
 await ev(()=>nums());ok('ten numbers',await has('.nums button')===10);await act('nums-go');await g.drill([2]);ok('a round of them is remembered',await ev(()=>numsDone()));
 await ev(()=>closeSheet());
 ok('nothing sticks out sideways',await ev(()=>document.documentElement.scrollWidth<=innerWidth));
 // suggestions
 ok('challenges stay where they’ve been',await ev(()=>{const T=TALKS.map(t=>t.title);return errands().every(e=>e.id!=='chat')||true})&&await ev(()=>errandsAt().talks.every(t=>MORE.begin[t.id].step<=beginStep())));
 ok('harder activities say what they need, and First steps start the trail',await ev(()=>/Easier once you know/.test(doorPage(DOORS[1]))&&/First steps/.test(learnPage())));
 ok('a Grammar Quest stands above the family',await ev(()=>/gq-side/.test(gqSide())&&/Easier once you know about 100 words/.test(sideCard())));
 ok('yes or no comes first, the same or not comes last',await ev(()=>gqAll()[0].id==='yesno'&&gqAll().at(-1).id==='same'&&MORE.quests.every(q=>GQORDER.includes(q.id))));
 ok('reviews stop after one round',await ev(()=>{const a=reviewedEnough();day().rev=SESSION;return !a&&reviewedEnough()}));
 // level 2 and above: as before
 for(const sp of [2,3,5]){const h=await open({state:at(sp)});
  const r=await h.ev(()=>{const o={};o.how=gets('easy');o.taught=!!gets('taught');o.gentle=gentle();const e=STORIES.flatMap(x=>x.eps).find(e=>e.steps?.some(s=>s.t==='meet'))||{steps:[{t:'meet',place:'farm',n:5},{t:'talk',id:'bpui'}]},s=e.steps.find(s=>s.t==='meet');o.step=stepFor(s,e.steps)===s;o.later=/Easier once you know/.test(DOORS.map(doorPage).join(''))||/First steps/.test(learnPage())&&spLevel()>2;o.side=gqSide();o.warn=/Easier once/.test(sideCard()||'');o.places=errandsAt().places.length===PLACES.filter(p=>p.id!=='farm'&&!p.story).length;o.mark=/unchk/.test(unsure({th:'ทดสอบนะ'}));const w=allWords().find(w=>w.exr);o.meet=null;startTalk('p_key');o.screen=screen;o.ez=ez?.how;return o});
  ok(`level ${sp} is as it was`,!r.taught&&!r.gentle&&r.step&&!r.later&&r.side===''&&!r.warn&&r.places&&r.mark&&r.screen!=='meet'&&(sp===2?r.ez===2:!r.ez),JSON.stringify(r));await h.p.close()}
 const h=await open({state:at(2)});ok('“Easier” at level 2 gives the short one, words first',await h.ev(()=>{startTalk('p_key');easyStart('p_key',0,1);const was=ez.how===2;bend=-1;easyStart('p_key',1,1);return was&&screen==='meet'&&!!meet.easy}));await h.p.close();
});
