/* ---------- a guided look round, after the first cup: one thing at a time is lit, and only that can be tapped ---------- */
// Saved in keep('tour'): armed (new to the app, not yet shown), on and at (where it has got to), done, asked (level 3 and up were asked if they want it), shop (Today offers the shopping words next)
// Everything else on the page is dimmed and its taps are held back. A sheet the tour didn't ask for is never held back, so nothing can trap anybody.
const tour=()=>keep('tour'), tourOn=()=>!!tour().on, tourArmed=()=>!!tour().armed&&!tour().done;
const TOUR_UNSEEN=[[2,'Explore','places to visit and your home'],[3,'Learn','lessons and practice'],[4,'Tales','picture stories to read aloud'],[5,'My Thai','your progress and word book'],[7,'Today','your next small step']];
const tourTab=t=>`#tabs [data-id=${t}]`, tourHome=t=>{if(place!=='home'||tab!==t)goHome('',t)};
// at: what is lit. ready: puts the page as it should be, so closing part-way loses nothing. say: what Beem says
const TOUR=[
 {at:'#scene .fg [data-id=gaewgaafae]',say:'There’s your cup. Tap it to hear its name.',ready:()=>{if($('#sheet').open)closeSheet();if(place!=='hkitchen')goPlace('hkitchen')},wait:1800},
 {at:tourTab('explore'),say:'Now let’s look round. These stay at the top wherever you are. Tap <b>Explore</b>.',ready:()=>{if($('#sheet').open)closeSheet();if(place==='home')tourHome('today')}},
 {at:tourTab('learn'),say:'Places to visit, in any order. Your home is here too. Now tap <b>Learn</b>.',ready:()=>tourHome('explore')},
 {at:tourTab('tales'),say:'Lessons and practice, for when you want more. Now tap <b>Tales</b>.',ready:()=>tourHome('learn')},
 {at:tourTab('mine'),say:'Picture stories to read aloud. Now tap <b>My Thai</b>.',ready:()=>tourHome('tales')},
 {at:'#home [data-act=book]',say:'Your progress is here. Tap <b>Word book</b>.',ready:()=>tourHome('mine')},
 {at:'#sheet .top [data-act=close]',sheet:'book',say:'Every word in the game, and how well you know it. Close this to finish on <b>Today</b>.',ready:()=>{tourHome('mine');if(screen!=='book'||!$('#sheet').open)book()}},
 // the last stop: back where every day starts, with three ways on
 {at:'#home .wel-next',also:'#home [data-act=nums],#home [data-act=ess],#home [data-act=ess-go]',say:'Your next small step is always here. Try some words for shopping, or choose something else.',ready:()=>tourHome('today'),last:1}];
const tourWords=()=>welNew('super').length>0;
function tourStart(at){setKeep('tour',{on:1,at:at??(S.own.gaewgaafae?0:1),armed:0,done:0,shop:1});sprites(2).catch(()=>{});if($('#sheet').open)closeSheet();tourShown=-1;tourTick()}
function tourEnd(){setKeep('tour',{on:0,armed:0,done:1});tourClear();render()}
function tourTo(at){setKeep('tour',{at});tourTick()}
let tourShown=-1, tourWaiting=0;
const tourEl=()=>$('#tour'), tourTarget=s=>document.querySelector(s.at);
function tourClear(){tourShown=-1;tourEl()?.remove();$('#tourhole')?.remove();document.querySelectorAll('.tour-lit').forEach(e=>e.classList.remove('tour-lit'))}
// A sheet the tour didn't ask for: a question, a warning. Stand back until it has gone
const tourAway=s=>$('#sheet').open&&!(s.sheet&&screen===s.sheet);
const tourReady=()=>tourArmed()&&S.own.gaewgaafae&&!$('#sheet').open&&!$('#reward')?.open;
function tourTick(){if(!tourOn()){if(tourReady()&&!document.hidden)return tourStart(0);return tourEl()&&tourClear()}if(tourWaiting||document.hidden||$('#reward')?.open)return;const i=tour().at,s=TOUR[i];if(!s)return tourEnd();
 if(screen==='tourskip'&&$('#sheet').open)return tourClear();
 if(tourAway(s)){if(tourShown<0&&i===0)s.ready();else return tourClear()}
 if(tourShown!==i){tourClear();s.ready();tourShown=i;const t=tourTarget(s);if(t&&!s.sheet){tourIntoView(t);t.focus?.({preventScroll:true})}tourPaint(s);if(s.last)tourEl()?.scrollIntoView({block:'start'});return}
 tourPaint(s)}
// The cup may be along a wide room, out of sight
function tourIntoView(g){g.scrollIntoView({block:'center',inline:'center'})}
// On the last stop the card sits in the page above the shopping words, and nothing is dimmed, so every choice can be seen
function tourPaint(s){const t=tourTarget(s),flow=s.last&&!!t,box=s.sheet?$('#sheet'):flow?t.parentNode:document.body;let el=tourEl(),hole=$('#tourhole');
 document.querySelectorAll('.tour-lit').forEach(e=>e!==t&&e.classList.remove('tour-lit'));t?.classList.add('tour-lit');
 if(!el||el.parentNode!==box){el?.remove();el=document.createElement('div');el.id='tour';el.setAttribute('role','status');flow?box.insertBefore(el,t):box.append(el)}
 el.classList.toggle('in',flow);
 // with nothing to light (someone who came in at a higher level has a fuller Today), the step is offered in the card itself
 const own=s.last&&!t&&tourWords()?`<button class="go" data-act="tour-words">Words for shopping</button>`:'';
 const html=`${FACE('beem')}<div><b>${esc(PEOPLE.beem.name)}</b><p>${s.say}</p>${own}<button class="link" data-act="${s.last?'tour-done':'tour-skip'}">${s.last?'Finish the tour':'Skip the tour'}</button></div>`;
 if(el.dataset.html!==html){el.dataset.html=html;el.innerHTML=html}
 const r=t?.getBoundingClientRect();el.classList.toggle('up',!s.sheet&&!flow&&!!r&&r.top+r.height/2>innerHeight*.55);
 if(s.sheet||flow||!r||!r.width)return hole?.remove();
 if(!hole){hole=document.createElement('div');hole.id='tourhole';document.body.append(hole)}
 Object.assign(hole.style,{left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'})}
// Taps go only to what is lit, or to the tour's own card
function tourHolds(e){if(!tourOn())return;const s=TOUR[tour().at];if(!s||tourShown<0||tourAway(s))return;
 if(e.target.closest?.('#tour'))return;const t=tourTarget(s),r=t?.getBoundingClientRect();
 const hit=t&&(t.contains(e.target)||e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom);
 if(s.last){if(hit||e.target.closest?.(s.also)){setKeep('tour',{shop:0});tourEnd()}else{e.preventDefault();e.stopImmediatePropagation()}return}
 if(!hit){e.preventDefault();e.stopImmediatePropagation();return}
 // a tap beside the thing, inside its ring, is passed on to it
 if(!t.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();return void t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 const next=tour().at+1;tourWaiting=1;setTimeout(()=>{tourWaiting=0;if(tourOn())tourTo(next)},s.wait||60)}
document.addEventListener('click',tourHolds,true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('g[data-act]'))tourHolds(e)},true);
setInterval(tourTick,250);addEventListener('scroll',()=>{if(tourShown>=0&&!tourWaiting)tourPaint(TOUR[tour().at])},true);
// The tour begins once the cup is theirs, and the sheet and the show for it are both away
$('#sheet').addEventListener('close',()=>setTimeout(()=>{if(tourReady())tourStart(0)},0));
// Skipping lists what hasn't been seen yet, so nobody leaves without knowing it's there
function tourSkip(){const at=tour().at;tourClear();sheet('tourskip','Are you sure?',`<p class="lead">You haven’t seen these yet.</p><ul class="tour-left">${TOUR_UNSEEN.filter(x=>x[0]>at).map(([,n,d])=>`<li><b>${n}</b>: ${d}</li>`).join('')}</ul><button class="go" data-act="close">Carry on with the tour</button><button class="soft wide" data-act="tour-leave">Skip it</button>`)}
// Somebody who starts at level 3 or higher may know Thai well and this game not at all, and only they know which
const tourAskDue=()=>tourArmed()&&!tour().asked&&hi.sp>2;
const tourAsk=()=>sheet('tourask','Before you start',`<p class="lead">Have you used Yak Rian before?</p><button class="go" data-act="tour-show">Show me round</button><button class="soft wide" data-act="tour-known">I’ve used Yak Rian before</button>`);
Object.assign(EXTRA,{'tour-start':()=>tourStart(),'tour-skip':tourSkip,'tour-done':()=>{setKeep('tour',{shop:0});tourEnd()},'tour-leave':()=>{setKeep('tour',{shop:0});tourEnd();goHome()},
 'tour-words':()=>{setKeep('tour',{shop:0});tourEnd();welMeet('super')},
 'tour-show':()=>{setKeep('tour',{asked:1});tourStart(1)},'tour-known':()=>{setKeep('tour',{asked:1,armed:0,done:1});helloPlace()}});
