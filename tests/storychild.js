// The child with the storybook (src/79b-story-child.js): when she turns up in the main story, putting her off, saying yes, and the way into the first book on the Tales tab.   node storychild.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const [name,phone,dark] of [['phone',1,0],['laptop',0,1]]){
 const at=(st,more={})=>seed({st:{party:{n:0,alt:null,k:[],t:1,...st}},...more,set:{sp:1,rd:1,lvl:'new',me:'m',...more.set}}),start=o=>open({phone:!!phone,dark:!!dark,state:o}),has=(g,a)=>g.p.locator(`#sheet [data-act=${a}]`).count();
 const wide=g=>g.ev(()=>document.documentElement.scrollWidth<=innerWidth&&$('#body').scrollWidth<=$('#body').clientWidth+1),eps=['key','parcel','train','leak','pink'];
 // before her time, and in the middle of a part, the story goes on as it always did
 let g=await start(at({e:4,s:-1})),{p,ev,act}=g;
 ok(name+': “where” is taught before she comes, at levels 1 and 2',await ev(()=>{const i=STORIES[0].eps.findIndex(e=>e.steps.some(s=>s.id==='p_leak')),j=STORIES[0].eps.findIndex(e=>e.id===CHILD_AFTER);return i>=0&&i<=j&&[0,1].every(n=>MORE.loops.p_leak.words[n].includes('c_where'))}));
 await ev(()=>storyGo());ok(name+': she isn’t there too early',await has(g,'story-start')===1&&await ev(()=>screen==='story'&&!keep('child').met));
 // the part before her ends, and there she is
 await ev(()=>{closeSheet();setTale({s:taleEp().steps.length});storyGo()});await act('story-end');ok(name+': she turns up when the part about the shirt ends',await ev(()=>screen==='child')&&await has(g,'child-yes')===1&&await has(g,'child-later')===1);
 ok(name+': her Thai can be tapped, and is marked as not checked',await p.locator('#sheet .ch-say .taps button').count()>=5&&await p.locator('#sheet .ch-say .unchk').count()===await ev(()=>gentle()?0:1));ok(name+': nothing sticks out',await wide(g));await g.shot('child-ask-'+name);
 const before=await ev(()=>JSON.stringify(S.st));await act('child-later');ok(name+': she can be put off, and the story hasn’t moved',await ev(()=>JSON.stringify(S.st))===before&&/wait/.test(await g.text()));await g.shot('child-later-'+name);
 await act('story');ok(name+': and the next part starts at once',await has(g,'story-start')===1);await ev(()=>{closeSheet();storyGo()});ok(name+': she never asks twice',await has(g,'story-start')===1);
 await act('story-start');ok(name+': the next part runs',await ev(()=>taleEp().id==='card'&&taleP().s===0));
 // she waits on the Tales tab
 await ev(()=>{closeSheet();goHome('','tales')});ok(name+': she waits on the Tales tab',await p.locator('.ch-card [data-act=child-yes]').count()===1&&await wide(g));await g.shot('child-waits-'+name);
 await p.click('.ch-card [data-act=child-yes]');ok(name+': what the calf says first',/Before you begin/.test(await p.innerText('#sheet h2')));await g.shot('child-try-'+name);
 await act('child-pick','[data-ok="0"]');ok(name+': a wrong meaning explains itself, and you choose again',/yùu nǎi/.test(await p.innerText('#after'))&&await has(g,'child-next')===0);await act('child-pick','[data-ok="1"]');await act('child-next');
 await act('child-pick','[data-ok="1"]');ok(name+': then the question with mái',/mái/.test(await p.innerText('#after')));await act('child-next');
 ok(name+': the Tales tab is explained, and is open behind it',/Welcome to Tales/.test(await p.innerText('#sheet h2'))&&await ev(()=>tab==='tales'&&tlHow==='solo')&&await p.locator('#sheet .ch-how li').count()===3&&await wide(g));await g.shot('child-tales-'+name);
 await act('child-book');ok(name+': her book is the little buffalo, with its warm-up offered',await p.locator('#sheet [data-act=tale-warm-go][data-id="1A2"]').count()===1);await act('tale-warm-skip');await p.waitForSelector('.tale-view[data-ready]',{timeout:20000});
 await p.click('.tale-x');await p.waitForTimeout(200);ok(name+': stopping half-way isn’t the end',await p.locator('#sheet[open]').count()===0&&/hear the rest/.test(await p.innerText('.ch-card')));
 await p.click('.ch-card [data-act=child-book]');await act('tale-warm-skip');await p.waitForSelector('.tale-view[data-ready]',{timeout:20000});const was=await ev(()=>S.earn);
 for(let i=0;i<20&&!await ev(()=>keep('tales').done_1A2);i++){await p.locator('[data-tale=next]').evaluate(b=>b.click());await p.waitForTimeout(120)}await p.locator('.tale-x').evaluate(b=>b.click());await p.waitForTimeout(300);
 ok(name+': at the end she thanks you, once, with 20 coins',await ev(()=>screen==='child'&&$('#sheet').open)&&await ev(()=>S.earn)===was+20&&await has(g,'story')===1);await g.shot('child-end-'+name);
 await act('story');ok(name+': and you’re back in the story, where you were',await ev(()=>taleEp().id==='card'&&taleP().s===0));await ev(()=>{closeSheet();goHome('','tales')});ok(name+': she has gone home',await p.locator('.ch-card').count()===0);await p.close();
 // somebody already further on is asked once, before whichever part is next
 g=await start(at({e:9,s:2}));await g.ev(()=>storyGo());ok(name+': she never breaks into a part that’s under way',await g.ev(()=>screen!=='child'));await g.ev(()=>{closeSheet();setTale({e:taleP().e+1,s:-1});storyGo()});
 if(await g.ev(()=>!!taleEp().village))await g.ev(()=>{closeSheet();setTale({e:taleP().e+1,s:-1});storyGo()});ok(name+': somebody further on meets her before the next part',await g.ev(()=>screen==='child'));
 await g.ev(()=>{closeSheet();storyGo()});ok(name+': closing her sheet is enough to put her off',await g.ev(()=>screen!=='child'));await g.p.close();
 // somebody with no story left to play finds her on Today
 g=await start(at({e:99,s:-1}));await g.ev(()=>{for(const x of STORIES)if(!x.side)S.st[x.id]={e:x.eps.length,s:-1,n:0,alt:null,k:[],t:1};save();goHome();render()});ok(name+': with every story finished she’s on Today',await g.p.locator('.ch-card [data-act=child]').count()===1&&await wide(g));await g.shot('child-today-'+name);
 await g.p.click('.ch-card [data-act=child]');ok(name+': and asks the same thing',await has(g,'child-yes')===1&&await g.ev(()=>{render();return childCard('today')===''}));await g.act('child-later');ok(name+': with no story to go back to, it just closes',await has(g,'story')===0&&await g.p.locator('#body [data-act=close]').count()===1);await g.p.close();
 // playing an old part again isn't the time
 g=await start(at({e:9,s:-1}));ok(name+': not while an old part is played again',await g.ev(()=>{setReplay({on:1,had:1,did:{},id:'party',e:0});const r=childStops();setReplay({on:0});return !r&&childStops()}));await g.p.close()}});
