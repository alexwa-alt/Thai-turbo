/* ---------- the big stories: a thread to follow through the whole game (STORIES in story.js) ---------- */
// Progress is kept per story in S.st: e episode, s step (-1 before it starts), n count, alt a stand-in for the step, k episodes skipped.
// Nothing waits for a story. It only suggests, and it counts what you did by yourself.
let taleNews='';
const talkAt=t=>t.at||PEOPLE[t.who].place, talkOf=id=>TALKS.find(t=>t.id===id);
for(const p in TRIP_ALSO)ALSO[p]=[...new Set([...(ALSO[p]||[]),...TRIP_ALSO[p]])];LINKS.push(...TRIP_LINKS);
for(const x of STORIES)x.eps=x.chapters.flatMap((c,ch)=>c.village?[{id:'village',village:true,ch,steps:[]}]:c.eps.map(e=>({...e,ch})));
const toDo=x=>(S.st[x.id]?.e||0)<x.eps.length, TALE=()=>STORIES.find(x=>x.id===S.set.story&&toDo(x))||STORIES.find(toDo)||null; // the story you picked in the Menu, or else the first one not finished
const epAt=e=>e.at||PEOPLE[e.who].place;
const taleP=()=>S.st[TALE()?.id]||null, taleStarted=()=>!!taleP()&&!S.set.storyOff, taleEp=()=>TALE()?.eps[taleP()?.e||0]||null;
const taleStep=()=>{const p=taleP();return p?p.alt||taleEp().steps[p.s]||null:null};
const stepAt=s=>s.t==='talk'?talkAt(talkOf(s.id)):s.t==='order'?PEOPLE[s.who].place:s.t==='shop'?'hliving':s.place||'';
const taleWho=()=>{const e=taleEp(),s=taleStep();return e.village?quest()?.who||'saa':s?.t==='talk'?talkOf(s.id).who:s?.t==='order'?s.who:e.who};
const talePlace=()=>{const s=taleStep(),e=taleEp();return e.village?'':s?stepAt(s):epAt(e)};
const taleHere=()=>taleStarted()&&!taleEp().village&&talePlace()===place;
const setTale=o=>{const x=TALE();S.st={...S.st,[x.id]:{...S.st[x.id],...o,t:now()}}};
const ever=(k,p)=>Object.values(S.days).some(d=>d[p+'.'+k]);
// Is this step already done, perhaps before the story asked for it?
const stepDone=s=>s.again?false:s.t==='meet'?metIn(s.place)>=Math.min(need(s),placeWords(s.place).length):s.t==='talk'?!!S.talks[s.id]?.n:s.t==='shop'?bought().length>0:s.t==='order'?ever('order',PEOPLE[s.who].place):ever(s.t,s.place);
function settleTale(){for(let p=taleP();p;p=taleP()){const e=taleEp(),s=taleStep();
 if(e.village?!quest():false)setTale({e:p.e+1,s:-1,n:0,alt:null});else if(e.village||!s||!(p.alt?p.n>=need(s):p.n>=need(s)&&s.t!=='meet'||stepDone(s)))return;else setTale({s:p.s+1,n:0,alt:null,ai:0})}}
function tellTale(t,id,n){if(!taleP())return;const p=taleP(),was=p.e+'.'+p.s,s=taleStep();if(s&&s.t===t&&(t==='talk'?s.id===id:t==='order'?s.who===id:s.place?s.place===id:true))setTale({n:p.n+n});
 settleTale();const q=taleP();if(taleStarted()&&q&&was!==q.e+'.'+q.s)taleNews='Story step done.';save()}
// A talk that belongs to a story joins the lists once you have got that far.
const openTalk=t=>!t.story||!!S.talks[t.id]?.n||STORIES.some(x=>{const i=x.eps.findIndex(e=>e.steps.some(s=>s.id===t.id)),p=S.st[x.id];return i>=0&&p&&(p.e>i||p.e===i&&p.s>=0)});
const taleLine=()=>{const e=taleEp(),p=taleP(),q=quest();if(e.village){const s=qStep();return S.q.s<0?`${PEOPLE[q.who].name} needs you`:s?stepText(s):`Go back to ${PEOPLE[q.who].name}`}const s=taleStep();return p.s<0?e.title:s?stepText(s):`Go back to ${PEOPLE[e.who].name}`};
const taleVerb=()=>{const e=taleEp(),s=e.village?qStep():taleStep();return e.village?S.q.s<0?'Hear them out':s?stepVerb[s.t]:'Finish quest':taleP().s<0?'See what happens':s?stepVerb[s.t]:'See how it ends'};
const doneEps=x=>x.eps.filter((e,i)=>i<(S.st[x.id]?.e||0)&&!e.village&&!S.st[x.id].k?.includes(e.id));
const guests=()=>[...new Set([...STORIES.filter(x=>!x.finale).flatMap(x=>doneEps(x).flatMap(e=>[...(e.quiet?[]:[e.who]),...(e.also||[])])),...QUESTS.slice(0,S.q.q).map(q=>q.who)])];
const taleStatus=x=>{const p=S.st[x.id];return !p?'Not started':p.e>=x.eps.length?'Finished':`${S.set.storyOff||x!==TALE()?'Paused in chapter':'Chapter'} ${x.eps[p.e].ch+1} of ${x.chapters.length}: ${x.chapters[x.eps[p.e].ch].title}`};
// Tells the people you talk to what has happened, so they can refer to it.
function taleNotes(t){return STORIES.filter(x=>S.st[x.id]&&(!t.story||x.eps.some(e=>e.steps.some(s=>s.id===t.id)))).map(x=>{const d=doneEps(x),l=t.story?d:d.filter(e=>e.who===t.who||e.also?.includes(t.who));if(!t.story&&!l.length)return '';
 return `\nWHAT HAS HAPPENED SO FAR, where "you" means the learner. ${x.context} ${l.map(e=>e.so).join(' ')} ${t.story?'Refer to it only where your character would know and it fits.':'You were part of this. Mention it once if it fits naturally.'}`}).join('')}
const TALEBOX=document.createElement('section');TALEBOX.id='story';TALEBOX.setAttribute('aria-label','The story');
// One card on every screen: the next step of the story, a button that takes you there, and a way out of it.
function paintTale(){settleTale();const x=TALE(),slot=place==='home'?$('#home .tale'):$('main');if(TALEBOX.parentNode!==slot)slot.prepend(TALEBOX);
 TALEBOX.hidden=!x||!!hunt||!!S.set.storyOff;const H=$('#talehead');if(H)H.hidden=H.nextElementSibling.hidden=TALEBOX.hidden;if(TALEBOX.hidden)return put(TALEBOX,'');
 const p=taleP(),e=taleEp();if(!p){put(TALEBOX,`${FACE(x.face)}<div class="tx"><small>${esc(x.hook||'Not sure where to start?')}</small><strong>${esc(x.ask)}</strong><span>${esc(x.tease)}</span></div><button class="yes" data-act="story">Start the story</button><div class="tl"><button class="link" data-act="story-off">Not now</button></div>`);return}
 const s=taleStep(),n=e.village?QUESTS.length:e.steps.length,d=e.village?S.q.q:Math.max(0,p.s),cnt=s&&need(s)>1&&(p.alt||s.t==='meet'||s.t==='order'||s.t==='hunt')?p.alt?p.n:s.t==='meet'?Math.min(need(s),metIn(s.place)):p.n:0;
 put(TALEBOX,`${FACE(taleWho())}<div class="tx"><small>${esc(x.title)}, chapter ${e.ch+1}: ${esc(x.chapters[e.ch].title)}</small><strong>${esc(s?.t==='talk'?`Talk to ${PEOPLE[talkOf(s.id).who].name}`:taleLine())}</strong>${s?.t==='talk'?`<span>${esc(talkOf(s.id).goal)}</span>`:''}<span class="pips" aria-label="${d} of ${n} ${e.village?'quests':'steps'} done">${Array.from({length:n},(_,i)=>`<i class="${i<d?'did':''}"></i>`).join('')}${cnt?`<em>${cnt}/${need(s)}</em>`:''}</span></div><button class="yes" data-act="story">${taleVerb()}</button><div class="tl">${e.village?'<button class="link" data-act="story-skip">Leave this chapter for later</button>':s?'<button class="link" data-act="story-else">Something else instead</button>':''}<button class="link" data-act="story-log">Story so far</button><button class="link" data-act="story-off">Pause</button></div>`)}
const taleSteps=(e,at,p)=>`<ol class="steps">${e.steps.map((s,i)=>`<li class="${i<at||at<0&&stepDone(s)?'did':i===at?'at':''}">${esc(stepText(i===at&&p?.alt||s))}</li>`).join('')}</ol>`;
const cast=l=>`<div class="cast">${l.map(w=>`<span>${FACE(w)}<small>${esc(PEOPLE[w].name)}</small></span>`).join('')}</div>`;
function storyGo(){const x=TALE();if(!x)return storyLog();if(!taleP()){S.st={...S.st,[x.id]:{e:0,s:-1,n:0,alt:null,k:[],t:now()}};save()}
 settleTale();taleNews='';if(!TALE()||TALE()!==x)return storyParty(x.id);const e=taleEp(),p=taleP(),s=taleStep(),c=x.chapters[e.ch];if(e.village)return questGo();
 if(p.s<0){travel(epAt(e));sheet('story',e.title,`<p class="kick">Chapter ${e.ch+1}: ${esc(c.title)}</p><p class="lead">${esc(e.story)}</p>${lineBox(e.who,e.intro)}<h3>What to do</h3>${taleSteps(e,-1)}<p class="hint">Reward: ${e.coins} coins. Anything you’ve already done is ticked off.</p><button class="go" data-act="story-start">Carry on</button>`);return say(e.intro.th)}
 if(!s){travel(epAt(e));const g=x.finale?[]:[...(e.quiet?[]:[e.who]),...(e.also||[])].filter(w=>!guests().includes(w)),last=p.e===x.eps.length-1;sheet('story',last?'What a night':'It worked out in the end',`<h3 class="big">${esc(e.title)}</h3>${lineBox(e.who,e.outro)}${last?`<p class="lead">${esc(x.end)}</p>`:''}<ul class="tally"><li><strong>${e.coins}</strong> coins</li></ul>${g.length&&!last?`<div class="invite">${cast(g)}<p><b>${g.map(w=>esc(PEOPLE[w].name)).join(' and ')}</b> will come to your party.</p></div>`:''}<button class="go" data-act="story-end">${last?x.finale?.go||'See who came':'What happens next?'}</button>${last?'':'<button class="soft wide" data-act="story-end" data-stop="1">That’s enough for now</button>'}`);return say(e.outro.th)}
 const left=Math.max(1,need(s)-(s.t==='meet'&&!p.alt?metIn(s.place):p.n));
 if(s.t==='meet')return startMeet(s.place,left);if(s.t==='hunt')return startHunt(s.place,left,'story');if(s.t==='order')return startOrders(s.who,s.lv,left,'story');
 if(s.t==='where')return startWhere(s.place);if(s.t==='fault')return startFaults(s.place);if(s.t==='shop')return shop();
 if(s.t==='talk'){travel(talkAt(talkOf(s.id)));return startTalk(s.id)}
 const k=[...due(),...Object.keys(S.cards).filter(k=>live(k)&&S.cards[k].due>now()).sort((a,b)=>S.cards[a].due-S.cards[b].due)].slice(0,left);startSession(k)}
function storyStart(){if(!taleP()||taleP().s>=0)return;setTale({s:0,n:0,alt:null,ai:0});settleTale();save();render();storyGo()}
function storyEnd(b){const e=taleEp(),p=taleP();if(!p||e.village||p.s<e.steps.length)return;reward(e.coins);const x=TALE();setTale({e:p.e+1,s:-1,n:0,alt:null,ai:0});settleTale();save();render();if(b.dataset.stop)return closeSheet();
 if(TALE()===x&&taleEp().village)return sheet('story',`Chapter ${taleEp().ch+1}: ${x.chapters[taleEp().ch].title}`,`<p class="lead">${esc(x.chapters[taleEp().ch].note)}</p><button class="go" data-act="story">Go to the village</button><button class="soft wide" data-act="story-skip">Leave it for later</button>`);
 if(TALE()!==x)return storyParty(x.id);storyGo()}
// Swap the step for a different kind of activity in the same place. Pressing it again goes round the choices and back to the start.
function storyElse(){const e=taleEp(),p=taleP(),b=e?.steps[p?.s];if(!b)return;const at=stepAt(b),left=placeWords(at).length-metIn(at),h=hostOf(at),t=TALKS.find(t=>!t.story&&talkAt(t)===at),used=new Set(e.steps.map(s=>s.t));
 const l=[HOUSE.has(at)&&{t:'where',place:at},HOUSE.has(at)&&{t:'fault',place:at},{t:'hunt',place:at,n:4},SELLS[h]&&{t:'order',who:h,lv:1,n:2},left>0&&{t:'meet',place:at,n:Math.min(4,left)},Object.keys(S.cards).filter(live).length>7&&{t:'water',n:8},t&&{t:'talk',id:t.id}].filter(s=>s&&s.t!==b.t).sort((a,b)=>used.has(a.t)-used.has(b.t)).slice(0,3);
 const i=((p.ai||0)+1)%(l.length+1);setTale({alt:i?l[i-1]:null,ai:i,n:0});save();render();TALEBOX.querySelector('[data-act=story-else]')?.focus();toast(i?`Instead: ${stepText(l[i-1])}`:'Back to the first suggestion')}
function storySkip(){const x=TALE(),p=taleP();if(!p)return;const ch=taleEp().ch,to=x.eps.findIndex(e=>e.ch>ch);if(to<0)return;setTale({e:to,s:-1,n:0,alt:null,ai:0,k:[...(p.k||[]),...x.eps.slice(p.e,to).map(e=>e.id)]});settleTale();save();if($('#sheet').open)closeSheet();else render();toast(`On to chapter ${taleEp().ch+1}: ${x.chapters[taleEp().ch].title}`)}
function storyOff(){setS('storyOff',true);if($('#sheet').open)closeSheet();else render();toast('Story paused. It’s in the Menu when you want it.')}
function storyOn(b){if(b?.dataset?.id)setS('story',b.dataset.id);setS('storyOff',false);render();storyGo()}
function storyLog(id){const x=STORIES.find(x=>x.id===id)||TALE()||STORIES.at(-1),p=S.st[x.id],at=p?.e??-1,fin=at>=x.eps.length,here=fin?99:at<0?-1:x.eps[at].ch,on=x===TALE(),g=x.finale?[]:guests();
 sheet('log',x.title,`<p class="lead">${esc(x.tease)}</p>${x.chapters.map((c,i)=>{const l=x.eps.map((e,j)=>({e,j})).filter(({e})=>e.ch===i);return `<h3 class="${i>here?'later':''}">Chapter ${i+1}: ${esc(c.title)}</h3>${i>here?'':c.village?`<p class="note">${quest()?`${S.q.q} of ${QUESTS.length} quests done. ${i<here?'You can still do the rest in the village.':''}`:'You got the temple fair ready in time.'}</p>`:`<ol class="qlist">${l.filter(({j})=>j<=at).map(({e,j})=>{const sk=p.k?.includes(e.id);return `<li class="${sk?'later':j<at?'did':'at'}">${FACE(e.who)}<div><strong>${esc(e.title)}</strong><small>${sk?'Skipped':esc(j<at?e.so:e.story)}</small>${j===at&&p.s>=0?taleSteps(e,p.s,p):''}</div></li>`}).join('')}</ol>${i===here&&l.at(-1).j>at?`<p class="hint">${l.at(-1).j-at} more in this chapter</p>`:''}`}`}).join('')}
 ${g.length?`<h3>Guest list</h3>${cast(g)}`:''}<div class="stack">${fin?`<button class="go" data-act="story-party" data-id="${x.id}">${x.finale?.again||'See the party again'}</button>`:`<button class="go" data-act="story-on" data-id="${x.id}">${!p?'Start the story':S.set.storyOff||!on?'Carry on with the story':'Go to the next step'}</button>${p&&on&&!S.set.storyOff?'<button class="soft wide" data-act="story-off">Pause the story</button>':''}${p&&on&&here<x.chapters.length-1?`<button class="soft wide" data-act="story-skip">Skip to chapter ${here+2}</button>`:''}`}</div>`)}
// The last picture: everyone you helped, in your own living room.
const nextTale=()=>{const n=TALE();return n&&!S.st[n.id]?`<button class="soft wide" data-act="story-log" data-id="${n.id}">Next story: ${esc(n.title)}</button>`:''};
// A story with its own finale: the people from it, at night, where it ended.
function storyFinale(x){const f=x.finale,n=f.cast.length;taleNews='';travel(f.place);sheet('party',f.title,`<svg class="room" viewBox="0 0 1000 560" role="group" aria-label="${esc(f.title)}"><image href="art/${LIVE[f.place]?'t-':''}${f.place}-night.webp" width="1000" height="560"/>${f.cast.map((w,i)=>pic(w,110+780*i/(n-1),i%2?500:540,1.35)).join('')}</svg><p class="lead">${esc(f.text)}</p>${cast(f.cast)}<p class="hint">${esc(f.hint)}</p><button class="go" data-act="close">${esc(f.close)}</button>${nextTale()}`)}
function storyParty(b){const x=STORIES.find(x=>x.id===(b?.dataset?.id||b));if(x?.finale)return storyFinale(x);taleNews='';const g=guests(),up={jiab:'jiabup',gohf:'gohfup'},n=g.length,back=g.slice(0,Math.ceil(n*.52)),front=g.slice(back.length),row=(l,y,k,x0,x1)=>l.map((w,i)=>pic(up[w]||w,l.length>1?x0+(x1-x0)*i/(l.length-1):500,y,k)).join('');
 travel('hliving');sheet('party','The housewarming',`${roomArt('hliving',{label:'Your living room, full of guests',over:row(back,476,1.25,90,915)+row(front,548,1.4,120,880)})}<p class="lead">${n} guests, one lantern, one karaoke microphone. Everyone you helped along the way came.</p>${cast(g)}<p class="hint">The conversations from the story are in the Menu, under All conversations.${quest()?' The farm story still has quests for you, and anyone you help there joins the picture.':''}</p><button class="go" data-act="close">Enjoy the party</button>${nextTale()}`)}

