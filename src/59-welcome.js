/* ---------- somebody new: two questions, a coffee ordered in Thai, then a Today page with one thing on it ---------- */
// Saved: keep('welcome') {step: 'need' or 'coffee' while it is going on, need: what they want Thai for, said: 1 once the coffee is ordered, quiet: 1 while Today is kept short}.
// The first page of it is in game/index.html, so that it is on screen before this code has arrived.
const WEL_NEEDS={food:['Food and drink',['cafe','food','super']],around:['Getting around',['taxi','bts','condo']],people:['Meeting people',['salon','food','condo']],living:['Living here',['super','pharm','condo']],any:['Not sure yet',['super','cafe','taxi']]};
const WEL_FEW=5, WEL_FULL=20; // words to meet in each place, and how many words end the short Today page
let wel=null; // the coffee: {at:'word'|'check'|'order'|'sweet'|'say'|'end', i, put: tiles placed, bag: tiles in the order shown, o: answers to choose from}
const welKept=()=>keep('welcome'), welPut=o=>setKeep('welcome',{...welKept(),...o});
const welMeeting=()=>nothingYet()||!!welKept().step;
greet.busy=()=>welMeeting()||!!wel; // nothing else is fetched meanwhile
// Until we know whether there is progress saved online, a choice waits. If there is some, it is dropped, because they aren't new
const welHolds=b=>!settled&&nothingYet()&&(greet.hold(b),true);
function welHeld(){const t=greet.tap;greet.tap=null;if(t&&isNewHere())document.querySelector(`.wel.hello [data-act="${t[0]}"]${t[1]?`[data-v="${t[1]}"]`:''}`)?.click()}
const welQuiet=()=>!!welKept().quiet&&!taleStarted()&&!S.q.q&&WORDS.filter(w=>known(w.id)).length<WEL_FULL;
// Things they have said aloud: the coffee's five, and any word they have tried to say since
const welSay=()=>{const mine=new Set(['gaew','waannoi']);return (welKept().said?5:0)+Object.keys(S.cards).filter(k=>k.endsWith('.say')&&S.cards[k].reps&&!mine.has(k.slice(0,-4))).length};
const welOut='<button class="soft wide" data-act="wel-out">Just let me look around</button>';
const welRow=(a,v,t,s,on)=>`<button data-act="${a}" data-v="${v}" ${on===undefined?'':`aria-pressed="${on}"`}><strong>${t}</strong>${s?`<small>${s}</small>`:''}</button>`;
function welPage(){const k=welKept().step;
 if(k==='need')return `<div class="wel"><h2 class="pg">What would help most?</h2><p class="secsub">It only decides what we suggest first.</p><div class="rows">${Object.entries(WEL_NEEDS).map(([v,[t]])=>welRow('wel-need',v,t)).join('')}</div>${welOut}</div>`;
 if(k==='coffee')return `<div class="wel"><h2 class="pg">Order a coffee in Thai</h2><img class="wel-pic" src="${thumbOf('cafe')}" width="400" height="224" alt=""><p class="secsub">Hear five words, then order with them. It takes about five minutes, with no typing and no Thai script.</p>${S.set.me?'':`<h3>How do you speak?</h3>${wayPick()}`}<button class="go" data-act="wel-coffee">Start</button>${welOut}</div>`;
 return greet()}
const welNext=()=>{const l=(WEL_NEEDS[welKept().need]||WEL_NEEDS.any)[1];return l.find(p=>metIn(p)<WEL_FEW)};
// Today for the first few days: what you can say, one next step, one short repeat
function welToday(){const p=welNext(),n=welSay(),d=due().length;
 return `<div class="wel"><h2 class="wel-n">${n?`You can say <b>${n}</b> ${n===1?'thing':'things'} in Thai.`:'Today'}</h2>${firstCard()||(p?`<button class="wel-next" data-act="wel-next" data-id="${p}"><img src="${thumbOf(p)}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>${metIn(p)?'A few more words':'Five words'} ${placeAt(p)}</strong><em>About three minutes</em></span></button>`:'')}
 <div class="rows">${d?`<button data-act="water"><strong>Repeat what you’ve learnt</strong><small>About a minute</small></button>`:welKept().said?'<button data-act="wel-again"><strong>Order your coffee again</strong><small>About a minute</small></button>':''}</div><button class="soft wide" data-act="wel-all">Show me everything</button></div>`}

/* the coffee */
const welL=k=>MORE.welcome[k], welMine=k=>asHer(welL(k)), welWords=()=>MORE.welcome.words;
async function welStart(at='word'){if(!self.MORE?.welcome){sheet('wait','Order a coffee','<p class="lead" role="status">Your coffee lesson is on its way.</p>');try{await more()}catch{if(screen==='wait')sheet('wait','Order a coffee','<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="wel-coffee">Try again</button>');return}if(screen!=='wait')return}
 wel={at,i:0,n:0};if(at!=='word')welTurn();welPaint()}
function welTurn(){wel.o=null;wel.put=0;if(wel.at==='check'){const w=welWords();wel.o=shuffle([w[wel.i],...shuffle(w.filter(x=>x!==w[wel.i])).slice(0,2)])}
 if(wel.at==='order')wel.bag=shuffle(welL('tiles').map((_,i)=>i));if(wel.at==='sweet')wel.o=shuffle([[welMine('less'),1],[welMine('other'),0]])}
const welEnd=r=>S.set.me==='f'&&r==='khráb'?'khâ':r;
function welPaint(){const W=welWords(),far=wel.at==='word'?wel.i:wel.at==='check'?5+wel.i:{order:8,sweet:9,say:10,end:11}[wel.at],bar=`<div class="bar" aria-hidden="true"><i style="width:${far/11*100}%"></i></div>`,him=k=>lineBox('beem',welL(k),{en:true,open:true}),w=W[wel.i];
 const body={
  word:()=>`<p class="ask">Listen, then say it out loud</p><div class="card wel-w">${spk(w.th)}<b>${esc(w.rom)}</b><span>${esc(w.en)}</span></div><button class="go" data-act="wel-go">${wel.i<4?'Next word':'Try them out'}</button>`,
  check:()=>`<p class="ask">What does it mean?</p><div class="card wel-w">${spk(w.th)}<b>${esc(w.rom)}</b></div><div class="opts one">${wel.o.map(o=>`<button data-act="wel-pick" data-ok="${+(o===w)}">${esc(o.en)}</button>`).join('')}</div>`,
  order:()=>`${him('ask')}<p class="ask">Ask for one iced coffee</p><div class="wel-line" aria-live="polite">${welL('tiles').slice(0,wel.put).map(t=>`<b>${esc(welEnd(t[0]))}</b>`).join(' ')||'<span>Tap the words in order</span>'}</div>${wel.put<5?`<div class="wel-tiles">${wel.bag.map(i=>{const [r,e]=welL('tiles')[i];return `<button data-act="wel-tile" data-i="${i}" ${i<wel.put?'disabled':''}><b>${esc(welEnd(r))}</b><small>${esc(e)}</small></button>`}).join('')}</div>`:`${unsure(welL('order'))}<button class="go" data-act="wel-go">Carry on</button>`}`,
  sweet:()=>`${him('sweet')}<p class="ask">You’d like it not too sweet</p><div class="opts one">${wel.o.map(([o,ok])=>`<button data-act="wel-pick" data-ok="${ok}"><b>${esc(o.rom)}</b></button>`).join('')}</div>`,
  say:()=>`<p class="ask">Now say your whole order out loud</p><div class="card"><div class="lines mid">${spk(welMine('order').th)}${tapLine(welMine('order'))}</div><p>${esc(welL('order').en)}</p>${unsure(welL('order'))}</div><p class="hint">Listen as often as you like. Nobody else is listening to you.</p><button class="go" data-act="wel-go">I’ve said it</button>`,
  end:()=>`${him('done')}<img class="wel-pic" src="${thumbOf('cafe')}" width="400" height="224" alt=""><p class="lead">You’ve just ordered a coffee in Thai.</p><ul class="wel-list">${W.map(x=>`<li>${spk(x.th)}<b>${esc(x.rom)}</b> ${esc(x.en)}</li>`).join('')}</ul>${wel.paid?`<p class="hint">${wel.paid} coins earned. You can spend them in the shop.</p>`:''}<button class="go" data-act="close">Carry on</button>`}[wel.at]();
 sheet('welcome','Order a coffee',bar+body+'<div id="after" role="status"></div>');steady('#body button');
 const l={word:w,check:w,order:wel.put?wel.put===5&&welMine('order'):welL('ask'),sweet:welL('sweet'),say:welMine('order'),end:welL('done')}[wel.at];if(l)say(l.th);$('#body .go')?.focus({preventScroll:true})}
function welGo(){const a=wel.at;if(a==='word'){if(wel.i<4)wel.i++;else{wel.at='check';wel.i=0}}else if(a==='check'){if(wel.i<2)wel.i++;else wel.at='order'}else if(a==='order')wel.at='sweet';else if(a==='sweet')wel.at='say';else if(a==='say'){wel.at='end';welFinish()}
 welTurn();welPaint()}
function welFinish(){const first=!welKept().said;if(first){wel.paid=10;reward(10);for(const w of welWords())if(w.id&&!known(w.id))introduce(BY[w.id],'cafe')}welPut({step:'',said:1,quiet:first?1:welKept().quiet});save()}
function welPick(b){if(b.dataset.ok==='1'){for(const x of document.querySelectorAll('#body [data-act=wel-pick]'))x.disabled=true;b.classList.add('yes');if(wel.at==='sweet')say(welMine('less').th);return void setTimeout(()=>{if(wel&&screen==='welcome'&&$('#sheet').open)welGo()},900)}
 b.disabled=true;b.classList.add('no');$('#after').innerHTML=`<p class="note">${wel.at==='check'?'Not that one. Listen again.':'That means “Iced, please.” He knows that already.'}</p>`;if(wel.at==='check')say(welWords()[wel.i].th);showAfter()}
function welTile(b){const i=+b.dataset.i;if(i!==wel.put){$('#after').innerHTML=`<p class="note">Next is “${esc(welL('tiles')[wel.put][1])}”.</p>`;return showAfter()}wel.put++;welPaint();if(wel.put<5)$('#body .wel-tiles button:enabled')?.focus({preventScroll:true})}

function welLevel(b){if(welHolds(b))return;const sp=+b.dataset.v;hi={sp,rd:1};helloSave();if(sp>2){welPut({step:''});render();return helloPlace()}welPut({step:'need'});render();welTop()}
const welTop=()=>{scrollTo({top:0});const h=$('.wel h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
Object.assign(EXTRA,{'wel-level':welLevel,'wel-need':b=>{welPut({need:b.dataset.v,step:'coffee'});render();welTop()},
 // Leaving is never a dead end: the page is the full one, and the coffee stays in the coffee shop's list on Learn
 'wel-out':b=>{if(welHolds(b))return;if(isNewHere()){hi={sp:1,rd:1};helloSave()}welPut({step:'',quiet:0});render();scrollTo({top:0})},
 'wel-all':()=>{welPut({quiet:0});render();scrollTo({top:0})},'wel-coffee':()=>S.set.me?welStart():toast('First choose how you speak.'),'wel-again':()=>welStart('order'),'wel-go':welGo,'wel-pick':welPick,'wel-tile':welTile,
 'wel-next':b=>{goPlace(b.dataset.id);startMeet(b.dataset.id,WEL_FEW)}});
