/* ---------- somebody new: two questions, a coffee ordered in Thai, then a Today page with one thing on it ---------- */
// Saved: keep('welcome') {step: 'need' or 'coffee' while it is going on, need: what they want Thai for, said: 1 once the coffee is ordered, cup: how you had yours, quiet: 1 while Today is kept short}.
// The first page of it is in game/index.html, so that it is on screen before this code has arrived.
const WEL_NEEDS={food:['Food and drink',['cafe','food','super']],around:['Getting around',['taxi','bts','condo']],people:['Meeting people',['salon','food','condo']],living:['Living here',['super','pharm','condo']],any:['Not sure yet',['super','cafe','taxi']]};
const WEL_FEW=5, WEL_FULL=20; // words to meet in each place, and how many words end the short Today page
let wel=null; // the coffee: {at:'mine'|'friend'|'end', i: which question, no: drinks turned down, cup: what is settled, want: what the friend would like, said: [your answer, what to notice]}
const welKept=()=>keep('welcome'), welPut=o=>setKeep('welcome',{...welKept(),...o});
const welMeeting=()=>nothingYet()||!!welKept().step;
greet.busy=()=>welMeeting()||!!wel; // nothing else is fetched meanwhile
// Until we know whether there is progress saved online, a choice waits. If there is some, it is dropped, because they aren't new
const welHolds=b=>!settled&&nothingYet()&&(greet.hold(b),true);
function welHeld(){const t=greet.tap;greet.tap=null;if(t&&isNewHere())document.querySelector(`.wel.hello [data-act="${t[0]}"]${t[1]?`[data-v="${t[1]}"]`:''}`)?.click()}
const welQuiet=()=>!!welKept().quiet&&!taleStarted()&&!S.q.q&&WORDS.filter(w=>known(w.id)).length<WEL_FULL;
// Things they have said aloud: the coffee's five, and any word they have tried to say since
const welSay=()=>(welKept().said?5:0)+Object.keys(S.cards).filter(k=>k.endsWith('.say')&&S.cards[k].reps).length;
const welOut='<button class="soft wide" data-act="wel-out">Just let me look around</button>';
const welRow=(a,v,t,s,on)=>`<button data-act="${a}" data-v="${v}" ${on===undefined?'':`aria-pressed="${on}"`}><strong>${t}</strong>${s?`<small>${s}</small>`:''}</button>`;
function welPage(){const k=welKept().step;
 if(k==='need')return `<div class="wel"><h2 class="pg">What would help most?</h2><p class="secsub">It only decides what we suggest first.</p><div class="rows">${Object.entries(WEL_NEEDS).map(([v,[t]])=>welRow('wel-need',v,t)).join('')}</div>${welOut}</div>`;
 if(k==='coffee')return `<div class="wel"><h2 class="pg">Order a coffee in Thai</h2><img class="wel-pic" src="${thumbOf('cafe')}" width="400" height="224" alt=""><p class="secsub">He asks you simple questions, and you choose one of two answers. It takes about three minutes, with no typing and no Thai script.</p>${S.set.me?'':`<h3>How do you speak?</h3>${wayPick()}`}<button class="go" data-act="wel-coffee">Start</button>${welOut}</div>`;
 return greet()}
const welNext=()=>{const l=(WEL_NEEDS[welKept().need]||WEL_NEEDS.any)[1];return l.find(p=>metIn(p)<WEL_FEW)};
// Today for the first few days: what you can say, one next step, one short repeat
function welToday(){const p=welNext(),n=welSay(),d=due().length;
 return `<div class="wel"><h2 class="wel-n">${n?`You can say <b>${n}</b> ${n===1?'thing':'things'} in Thai.`:'Today'}</h2>${firstCard()||(p?`<button class="wel-next" data-act="wel-next" data-id="${p}"><img src="${thumbOf(p)}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>${metIn(p)?'A few more words':'Five words'} ${placeAt(p)}</strong><em>About three minutes</em></span></button>`:'')}
 <div class="rows">${d?`<button data-act="water"><strong>Repeat what you’ve learnt</strong><small>About a minute</small></button>`:welKept().said?'<button data-act="wel-again"><strong>Order another coffee</strong><small>About a minute</small></button>':''}</div><button class="soft wide" data-act="wel-all">Show me everything</button></div>`}

/* the coffee: he asks, you choose. The first is yours, so any answer is right. The second is for a friend, with what they'd like to go by and no English */
const welL=k=>MORE.welcome[k];
async function welStart(at='mine'){if(!self.MORE?.welcome){sheet('wait','Order a coffee','<p class="lead" role="status">Your coffee lesson is on its way.</p>');try{await more()}catch{if(screen==='wait')sheet('wait','Order a coffee','<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="wel-coffee">Try again</button>');return}if(screen!=='wait')return}
 wel={at,i:0,no:0,cup:{},said:null};if(at==='friend')welForFriend(welKept().cup||{hot:1,sweet:1,cake:1});welPaint()}
// The friend wants the opposite of yours, so both words in each pair get used
const welForFriend=m=>Object.assign(wel,{at:'friend',i:0,no:0,cup:{},want:{drink:1,hot:+!m.hot,sweet:+!m.sweet,cake:+!m.cake}});
// What he is asking. Nothing, once you've turned down all he makes
const welAsk=()=>wel.i?welL('turns')[wel.i].ask:welL('drinks')[wel.no]?.ask;
const welWant=()=>{const w=wel.want;return `a ${w.hot?'hot':'iced'} coffee, ${w.sweet?'sweet':'not sweet'}, ${w.cake?'with':'without'} cake`};
// The tray fills up as each question is settled
function welCup(c){const col={coffee:'#7a4a28',tea:'#d0823a',cocoa:'#54301f'}[c.drink],ln='stroke="#4a2c20" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',iced=c.hot===0;
 const says=[c.drink?`${c.hot===1?'Hot':iced?'Iced':'A'} ${c.drink}`:'An empty tray',c.sweet===1&&'with sugar',c.cake===1&&'with cake'].filter(Boolean).join(', ');
 return `<svg class="wel-cup" viewBox="0 0 260 112" role="img" aria-label="${says}"><path d="M20 105h220" stroke="#d9a336" stroke-width="5" stroke-linecap="round"/>${!c.drink?`<path d="M100 50h56v34q0 18-18 18h-20q-18 0-18-18z" fill="none" stroke="#d9a336" stroke-width="3" stroke-dasharray="5 7"/>`
  :iced?`<path d="M104 28h52l-7 74h-38z" fill="#fff8ea" ${ln}/><path d="M107 46h46l-5 53h-36z" fill="${col}"/><path d="M116 52h13v12h-13zM131 62h13v12h-13zM119 74h12v11h-12z" fill="#e9f4f6" opacity=".85"/><path d="M134 44l10-36" fill="none" stroke="#b5302a" stroke-width="4" stroke-linecap="round"/>`
  :`<path d="M156 60q18-2 16 13t-18 13" fill="none" ${ln}/><path d="M100 50h56v34q0 18-18 18h-20q-18 0-18-18z" fill="#fff8ea" ${ln}/><ellipse cx="128" cy="52" rx="26" ry="6" fill="${col}"/>${c.hot===1?`<path d="M118 38q-7-8 0-15t0-15M138 38q-7-8 0-15t0-15" fill="none" stroke="#d9a336" stroke-width="3" stroke-linecap="round"/>`:''}`}
  ${c.sweet===1?`<path d="M44 86h17v16h-17zM63 86h17v16h-17zM54 69h17v16h-17z" fill="#fffdf6" ${ln}/>`:''}${c.cake===1?`<path d="M186 102v-26l44-12v38z" fill="#f3c9b4" ${ln}/><path d="M188 89l40-9" stroke="#fffdf6" stroke-width="4"/><circle cx="214" cy="60" r="6" fill="#b5302a" ${ln}/>`:''}</svg>`}
// Thai words in a tip stand out, and the polite word is the one you use
const welTip=x=>esc(x).replace(/khráb/g,asHer(welL('yes')).rom).replace(/mái\?|mâi|rǔe|róhn|yen|wǎan|kh(?:ráb|â)/g,'<b>$&</b>');
function welPaint(){const T=welL('turns'),mine=wel.at==='mine',end=wel.at==='end',t=T[wel.i],q=welAsk(),said=wel.said&&asHer(wel.said[0]),far=end?1:(wel.i+(mine?0:T.length))/(2*T.length);
 const ans=(l,i)=>`<button data-act="wel-pick" data-i="${i}"><b>${esc(asHer(l).rom)}</b>${mine?`<small>${esc(l.en)}</small>`:''}</button>`;
 const body=end?`${lineBox('beem',welL('done'),{en:true,open:true})}${welCup(wel.cup)}<p class="lead">You’ve just ordered in Thai.</p><p class="ask">What you can say now</p><ul class="wel-list">${welL('words').map(x=>(l=>`<li>${spk(l.th)}<b>${esc(l.rom)}</b> ${esc(x.en)}</li>`)(asHer(x))).join('')}</ul>${wel.paid?`<p class="hint">${wel.paid} coins earned. You can spend them in the shop.</p>`:''}<button class="go" data-act="close">Carry on</button>`
  :`${mine?'':`<p class="lead">Now one for your friend: <b>${welWant()}</b>.</p>`}${welCup(wel.cup)}${q?lineBox('beem',q,{en:mine,open:true}):'<p class="ask">That’s all he makes. Which will it be?</p>'}${said
   ?`<div class="me sc-me"><div class="lines">${spk(said.th)}${tapLine(said)}</div>${mine?`<small>${esc(said.en)}</small>`:''}${unsure(wel.said[0])}</div>${mine?`<p class="note">${welTip(wel.said[1])}</p>`:''}<p class="hint">Say it out loud too, then carry on.</p><button class="go" data-act="wel-go">Carry on</button>`
   :`${mine&&q?`<p class="hint">${welTip(wel.no&&!wel.i?'He’s offering you something else.':t.tip)}</p>`:''}<div class="opts wel-two">${(q?t.two.map(x=>x[0]):welL('drinks').map(d=>d.me)).map(ans).join('')}</div>`}`;
 sheet('welcome',mine?'Order a coffee':'And one for a friend',`<div class="bar" aria-hidden="true"><i style="width:${far*100}%"></i></div>${body}<div id="after" role="status"></div>`);steady('#body button');
 const l=end?welL('done'):said||q;if(l)say(l.th);if(said||end)$('#body .go').focus({preventScroll:true})}
function welPick(b){if(wel.said)return;const i=+b.dataset.i,t=welL('turns')[wel.i];
 if(!welAsk()){const d=welL('drinks')[i];wel.cup.drink=d.id;wel.said=[d.me,'The name and khráb. That’s a whole order.'];return welPaint()}
 const [l,v,tip,got]=t.two[i];if(wel.want&&v!==wel.want[t.k]){b.disabled=true;b.classList.add('no');$('#after').innerHTML=`<p class="note">That gets you ${got}. Your friend wants ${welWant()}.</p>`;say(asHer(l).th);return showAfter()}
 if(t.k!=='drink')wel.cup[t.k]=v;else if(v)wel.cup.drink=welL('drinks')[wel.no].id;wel.said=[l,tip];welPaint()}
function welGo(){if(!wel?.said)return;wel.said=null;if(!wel.cup.drink)wel.no++;else if(wel.i<welL('turns').length-1)wel.i++;else if(wel.at==='mine'){const {hot,sweet,cake}=wel.cup;welPut({cup:{hot,sweet,cake}});welForFriend(wel.cup)}else{wel.at='end';welFinish()}
 welPaint()}
function welFinish(){const first=!welKept().said;if(first){wel.paid=10;reward(10)}welPut({step:'',said:1,quiet:first?1:welKept().quiet});save()}

function welLevel(b){if(welHolds(b))return;const sp=+b.dataset.v;hi={sp,rd:1};helloSave();if(sp>2){welPut({step:''});render();return helloPlace()}welPut({step:'need'});render();welTop()}
const welTop=()=>{scrollTo({top:0});const h=$('.wel h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
Object.assign(EXTRA,{'wel-level':welLevel,'wel-need':b=>{welPut({need:b.dataset.v,step:'coffee'});render();welTop()},
 // Leaving is never a dead end: the page is the full one, and the coffee stays in the coffee shop's list on Learn
 'wel-out':b=>{if(welHolds(b))return;if(isNewHere()){hi={sp:1,rd:1};helloSave()}welPut({step:'',quiet:0});render();scrollTo({top:0})},
 'wel-all':()=>{welPut({quiet:0});render();scrollTo({top:0})},'wel-coffee':()=>S.set.me?welStart():toast('First choose how you speak.'),'wel-again':()=>welStart('friend'),'wel-go':welGo,'wel-pick':welPick,
 'wel-next':b=>{goPlace(b.dataset.id);startMeet(b.dataset.id,WEL_FEW)}});
