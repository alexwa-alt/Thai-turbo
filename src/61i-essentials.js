/* ---------- the essentials: a path of everyday lessons offered before the story, and what comes next in any lesson that isn't in a story ---------- */
// The lessons themselves are in data/new-lessons-*.js. One is offered as soon as its id has a lesson there, in this order. The story is never held up, and nothing here changes your place in it.
// Saved: keep('ess') {off: 1 once you've said not now}. What you've done is kept by the lessons, in keep('loop.'+id).
const ESSENTIALS=[
 {id:'hdoor',t:'Help a rider find you',s:'Understand a delivery rider on the phone, and say where you are',phone:1},
 {id:'taxi',t:'Get a ride',s:'Tell a taxi or motorbike driver where to go and where to stop'},
 {id:'cafe',t:'Order a drink',s:'Get the drink you want, the way you like it'},
 {id:'food',t:'Order a meal',s:'Order, say what you can’t eat, and ask for the bill'},
 {id:'super',t:'Shop and pay',s:'Ask the price, and pay for what you want'},
 {id:'condo',t:'Get a problem mended',s:'Say what’s broken in your flat, and since when'}];
// Until data/ has arrived, all we know is that the first one is there
const essAll=()=>ESSENTIALS.filter((e,i)=>self.MORE?loopOf(e.id):!i||loopHas(e.id,'words')), essDone=e=>loopHas(e.id,'twist'), essNext=()=>essAll().find(e=>!essDone(e));
const essFace=e=>e.phone?LPPHONE:FACE(talkOf(e.id).who), essVerb=e=>loopHas(e.id,'words')||loopTalked(e.id)?'Carry on':'Start';
// The id goes in data-ess, not data-id, which on Today means a place.
// On Today, above the story. It goes away once they're all done, or when you say not now
function essCard(){const e=essNext();if(!e||keep('ess').off)return '';const l=essAll(),n=l.filter(essDone).length;
 return `<h3 class="sec">Everyday essentials</h3><div class="sidecard ess">${essFace(e)}<div class="tx"><small>${n?`${n} of ${l.length} done`:'The Thai you need first, before any story'}</small><strong>${esc(e.t)}</strong><span>${esc(e.s)}</span></div><button class="yes" data-act="ess-go" data-ess="${e.id}">${essVerb(e)}</button><p class="ess-l">${l.length>1?'<button class="link" data-act="ess">See them all</button>':''}<button class="link" data-act="ess-off">Not now</button></p></div>`}
// In the Menu, and on the short Today page of somebody new
const essRow=()=>{const e=essNext();return `<button data-act="ess"><strong>Everyday essentials</strong><small>${e?`Next: ${esc(e.t)}`:'All done. Play any of them again'}</small></button>`};
const essWel=()=>{const e=essNext();return `<button class="wel-next" data-act="ess-go" data-ess="${e.id}"><img src="${thumbOf(talkAt(talkOf(e.id)))}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>${esc(e.t)}</strong><em>${esc(e.s)}</em></span></button>`};
function essList(){if(!self.MORE)return bringFirst('Everyday essentials',essList);const n=essNext();sheet('ess','Everyday essentials',`<p class="lead">What you need most often, in the order you’re likely to need it. Take them in any order, and start the story whenever you like.</p><div class="rows one">${essAll().map(e=>`<button data-act="ess-go" data-ess="${e.id}"><strong>${esc(e.t)}</strong><small>${esc(e.s)}</small><small class="ess-at">${essDone(e)?'✓ Done. Play it again':e===n?`<b>${essVerb(e)==='Start'?'Start here':'Carry on here'}</b>`:essVerb(e)}</small></button>`).join('')}</div>`)}
function essGo(id){const e=ESSENTIALS.find(x=>x.id===id);if(!self.MORE)return bringFirst(e?.t||talkOf(id).title,()=>essGo(id));soloOn=id;const at=soloNext(id)||'words';at==='talk'?startTalk(id):loopOpen(id,at)}

/* a lesson that isn't in a story: its conversation and its last part have nobody else to bring them round */
let soloOn=''; // the one under way
const inTale=id=>STORIES.some(x=>x.eps.some(e=>e.steps.some(s=>s.t==='loop'&&s.id===id)))||QUESTS.some(q=>q.steps.some(s=>s.t==='loop'&&s.id===id));
const soloLesson=id=>{if(loopOf(id))soloOn=inTale(id)?'':id};
const soloNext=id=>loopOf(id).short?shortDone(id)?'':loopTalked(id)?'words':'talk':!loopHas(id,'join')?'words':!S.talks[id]?.n?'talk':loopHas(id,'twist')?'':'twist';
// What goes at the foot of the page after each part of it, in place of the story's button
function soloFoot(){const id=soloOn,L=loopOf(id);if(!L||place!==talkAt(talkOf(id)))return '';let at=soloNext(id);const btn=(t,a,i)=>`<button class="go" data-act="${a}" data-ess="${i}">${t}</button><button class="soft wide" data-act="close">That’s enough for now</button>`;
 if(L.short&&at==='words'&&!loopNew(id).length){shortEnd(id);return loopProof(L,[],loopLv())+qFoot()}
 if(at)return btn(at==='twist'?esc(L.say[2]):at==='talk'?`Talk to ${esc(PEOPLE[talkOf(id).who].name)}`:'Learn what was missing','ess-go',id);
 soloOn='';const e=ESSENTIALS.some(x=>x.id===id)&&essNext();return e?btn(`Next: ${esc(e.t)}`,'ess-go',e.id):''}
Object.assign(EXTRA,{ess:()=>essList(),'ess-go':b=>essGo(b.dataset.ess),'ess-off':()=>{setKeep('ess',{off:1});render();toast('It’s in the Menu when you want it.')}});
