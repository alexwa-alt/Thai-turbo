/* ---------- a beginner's first session: five words, find them, sell two of them, say one. All in the supermarket, where every one can be seen ---------- */
// Only S.x.first.on is saved. How far you have got is worked out from what you have done.
const FIRST_AT='super', FIRST_WHO='fon', FIRST_IDS=['kanombpang','sabuu','tidchuu','yaasiifan','tungpaa'];
const firstMeet=n=>()=>{travel(FIRST_AT);meet={q:FIRST_IDS.slice(0,n).filter(id=>!known(id)).map(word),i:0,p:FIRST_AT};meetCard()};
const FIRST=[
 {t:'Learn three words',v:'learn three words',done:()=>FIRST_IDS.slice(0,3).every(known),go:firstMeet(3)},
 {t:'Learn two more',v:'learn two more',done:()=>FIRST_IDS.every(known),go:firstMeet(5)},
 {t:'Find them in the picture',v:'find them in the picture',done:()=>ever('hunt',FIRST_AT),go:()=>startHunt(FIRST_AT,5,'first',FIRST_IDS)},
 {t:'Hand over two orders',v:'fill two orders',done:()=>ever('order',FIRST_AT),go:()=>startOrders(FIRST_WHO,1,2,'first')},
 {t:'Say one of them yourself',v:'say one yourself',done:()=>FIRST_IDS.some(id=>S.cards[id+'.say']?.reps),go:()=>startSession(['kanombpang.say'],'Say it yourself',1)}];
const firstOn=()=>!!keep('first').on&&!taleStarted(), firstStep=()=>firstOn()?FIRST.find(s=>!s.done()):null;
const firstGo=()=>{setKeep('first',{on:1});const s=firstStep();s?s.go():firstEnd()};
function firstEnd(){setKeep('first',{on:0});render();sheet('start','You’ve made a start',`<p class="lead">You know five Thai words, and you’ve used them in a shop. They’ll come back under “Review your words” so you don’t forget them.</p><button class="go" data-act="story">Begin the main story</button><button class="soft wide" data-act="tab" data-id="explore">Choose somewhere to go</button>`)}
// The card on the home screen, for anyone who stopped part-way
const firstCard=()=>{const s=firstStep();return s?`<div class="hello"><div><strong>Your first session</strong><span>Step ${FIRST.indexOf(s)+1} of ${FIRST.length}. ${s.t}.</span></div><button data-act="first">Carry on</button></div>`:''};
// At the end of each part: the next one
const firstFoot=()=>{const s=firstStep();return s?`<ol class="steps">${FIRST.map(x=>`<li class="${x===s?'at':x.done()?'did':''}">${x.t}</li>`).join('')}</ol><button class="go" data-act="first">Next: ${s.v}</button><button class="soft wide" data-act="close">Stop here for now</button>`:`<button class="go" data-act="first">Finish</button>`};
Object.assign(EXTRA,{first:firstGo});
