/* ---------- a round without looking: English, a gap to say it, then the Thai twice ---------- */
let walk=null;
const waitFor=s=>new Promise(r=>setTimeout(r,s*1000));
const sayEn=t=>new Promise(ok=>{try{const v=speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(!v)return ok(false);const u=new SpeechSynthesisUtterance(t.replace(/^\([^)]*\)\s*/,'').replace(/[;(].*/,''));u.voice=v;u.lang=v.lang;u.onend=()=>ok(true);u.onerror=()=>ok(false);speechSynthesis.speak(u);setTimeout(()=>ok(true),6000)}catch{ok(false)}});
// Moves on by itself if the voice never says it has finished, as happens when a phone hides the page.
const sayOn=t=>Promise.race([say(t),waitFor(15)]);
const walkWords=()=>{const l=allWords().filter(w=>known(w.id)&&w.en&&!isJob(w.id)).sort((a,b)=>(S.cards[a.id+'.say']?.due||0)-(S.cards[b.id+'.say']?.due||0));return shuffle(l.slice(0,24)).slice(0,12)};
function walkStart(){walk=null;const n=walkWords().length;sheet('walk','Hands-free round',n<4?'<p class="lead">Meet at least four words first, then come back.</p>':`<p class="lead">For walking, cooking or sitting on the train. You hear the English, then have ${GAP} seconds to say it in Thai before you hear the answer twice. Nothing to tap.</p>${canSpeak()?'':'<p class="hint">There’s no Thai voice here yet. Choose one in the Menu, under Sound and voices.</p>'}<p class="hint">Keep the screen on. Some phones stop the sound when the screen locks.</p><button class="go" data-act="walk-go">Start ${n} words</button>`)}
const GAP=5;
async function walkGo(){const me=walk={q:walkWords(),i:0,on:true},here=()=>walk===me&&me.on&&screen==='walk'&&$('#sheet').open;
 me.hold=async()=>{if(here())try{const l=await navigator.wakeLock?.request('screen');here()?me.lock=l:l?.release()}catch{}};await me.hold();
 if(here())for(;me.i<me.q.length;me.i++){const w=company(me.q[me.i],me.q[me.i].id+'.say');walkShow(w,0);if(!here())break;if(await sayEn(w.en)===false&&here())await waitFor(1);await waitFor(GAP);if(!here())break;walkShow(w,1);await sayOn(w.th);await waitFor(silent()?3:1.2);if(!here())break;await sayOn(w.th);await waitFor(.8);if(!here())break;if(w.ex){await sayOn(w.ex);await waitFor(1)}if(!here())break}
 me.lock?.release?.().catch?.(()=>{});if(!here())return;walk=null;const pay=me.q.length;reward(pay);bump('drill');goalTick('walk');save();render();sheet('done','Round finished',`<ul class="tally"><li><strong>${me.q.length}</strong> words</li><li><strong>${pay}</strong> coins earned</li></ul><button class="go" data-act="walk-go">Another round</button><button class="soft wide" data-act="close">Finish</button>`)}
function walkShow(w,open){const m=walk;if(!m)return;sheet('walk',`Hands-free: ${m.i+1} of ${m.q.length}`,`<div class="card"><p class="ans">${esc(w.en)}</p>${open?`<div class="rom">${hy(w)}</div>`:'<p class="note">Say it in Thai.</p>'}</div>${open?exBox(w):''}<button class="soft wide" data-act="walk-stop">Stop</button>`)}
feature({id:'walk',title:'Hands-free round',group:'Listening',sub:'Say the Thai before you hear it, without touching the screen',start:walkStart,act:{'walk-go':()=>{sheet('walk','Hands-free','');walkGo()},'walk-stop':()=>{walk&&(walk.on=false);closeSheet()}}});
// The browser lets the screen sleep again once the page has been hidden, so ask again on the way back.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)walk?.hold?.()});
