/* ---------- somebody new: two questions, a short conversation about what they want Thai for, then a Today page with one thing on it ---------- */
// Saved: keep('welcome') {sc: the scene after the conversation that is still to be played (src/59b), step: 'need' or 'coffee' while it is going on, need: what they want Thai for, said: 1 once the conversation is over, cup: how yours went, quiet: 1 while Today is kept short}.
// The first page of it is in game/index.html, so that it is on screen before this code has arrived.
const WEL_FEW=5, WEL_FULL=20; // words to meet in each place, and how many words end the short Today page
let wel=null; // the conversation: {at:'mine'|'friend'|'end', i: which question, no: offers turned down, cup: what is settled, want: what the friend would like, said: [your answer, what to notice]}
// What they want Thai for decides the conversation they have, and where they go after it
const welNeed=()=>WELCOME.needs[welKept().need]||WELCOME.needs.any, welTalk=()=>WELCOME.talks[welNeed().talk];
const welKept=()=>keep('welcome'), welPut=o=>setKeep('welcome',{...welKept(),...o});
const welMeeting=()=>nothingYet()||!!welKept().step;
greet.busy=()=>welMeeting()||!!wel; // nothing else is fetched meanwhile
// Until we know whether there is progress saved online, a choice waits. If there is some, it is dropped, because they aren't new
const welHolds=b=>(!settled||!ageOk())&&nothingYet()&&(greet.hold(b),true);
function welHeld(){const t=greet.tap;greet.tap=null;if(t&&isNewHere())document.querySelector(`.wel.hello [data-act="${t[0]}"]${t[1]?`[data-v="${t[1]}"]`:''}`)?.click()}
const welQuiet=()=>!!welKept().quiet&&!taleStarted()&&!S.q.q&&WORDS.filter(w=>known(w.id)).length<WEL_FULL;
// Things they have said aloud: the first conversation's, and any word they have tried to say since
const welSay=()=>{const w=welKept().said?welTalk().words:[],ids=w.flatMap(x=>x.id||[]);return w.length+Object.keys(S.cards).filter(k=>k.endsWith('.say')&&S.cards[k].reps&&!ids.includes(k.slice(0,-4))).length};
const welOut='<button class="soft wide" data-act="wel-out">Just let me look around</button>';
const welRow=(a,v,t,s,on)=>`<button data-act="${a}" data-v="${v}" ${on===undefined?'':`aria-pressed="${on}"`}><strong>${t}</strong>${s?`<small>${s}</small>`:''}</button>`;
function welPage(){const k=welKept().step;
 if(k==='need')return `<div class="wel"><h2 class="pg">What would help most?</h2><p class="secsub">Your first conversation and your first words will be about this.</p><div class="rows">${Object.entries(WELCOME.needs).map(([v,n])=>welRow('wel-need',v,n.name)).join('')}</div>${welOut}</div>`;
 if(k==='coffee')return `<div class="wel"><h2 class="pg">${welTalk().page}</h2><img class="wel-pic" src="${thumbOf(welTalk().place)}" width="400" height="224" alt=""><p class="secsub">You’re asked simple questions, and you choose one of two answers. It takes about three minutes, with no typing and no Thai script.</p>${DRAFT}${S.set.me?'':`<h3>How do you speak?</h3>${wayPick()}`}<button class="go" data-act="wel-coffee">Start</button>${welOut}</div>`;
 return greet()}
const welNew=p=>WELCOME.first[p].ids.filter(id=>!known(id)), welNext=()=>welNeed().next.find(p=>welNew(p).length);
function welMeet(p){const q=welNew(p).slice(0,Math.min(WEL_FEW,gets('meet'))).map(word);goPlace(p);if(!q.length)return;meet={q,i:0,p};meetCard()}
// When the first words run out: the first Grammar Quest, then the main story
const welAfter=()=>{const q=GQFIRST,k=gqKept(q.id);return on('gq')&&!k.d?`<button class="wel-next" data-act="gq-side"><img src="${thumbOf('food')}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>${esc(q.title)}</strong><em>${esc(q.sub)}. ${k.i?'Carry on where you left off':'About ten minutes'}</em></span></button>`
 :essNext()?essWel():`<button class="wel-next" data-act="story"><img src="${thumbOf('condo')}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>Begin the main story</strong><em>It teaches you each word before you need it</em></span></button>`};
// Today for the first few days: what you can say, one next step, one short repeat
// What the first coins are for: the coffee cup, until they have one. With enough coins, buying it becomes the next step and the words wait below.
const welWare=()=>bought().length?null:HOMEWARE.find(h=>h.id==='gaewgaafae');
const welBuy=h=>`<button class="wel-next wel-buy" data-act="buy-it" data-id="${h.id}">${thumb(h.id)}<span><small>Your next small step</small><strong>${giftDue(h.id)?`A ${esc(wareName(h.id))} for you`:`Buy the ${esc(wareName(h.id))}`}</strong><em>${giftDue(h.id)?'A present. Say thank you in Thai, then paint it any colour you like':'You have enough coins. You ask for it in Thai, then paint it any colour you like'}</em></span></button>`;
const welSave=h=>{const n=h.price-coins();return `<button class="soft wel-save" data-act="shop">${thumb(h.id)}<span><strong>${n} more ${n===1?'coin':'coins'} for the ${esc(wareName(h.id))}</strong><small>The first thing for your home. You paint it yourself.</small>${bar(coins(),h.price)}</span></button>`};
function welToday(){const p=keep('tour').shop&&welNew('super').length?'super':welNext(),n=welSay(),m=wordsMet(),d=reviewedEnough()?0:due().length,few=p&&Math.min(WEL_FEW,gets('meet'),welNew(p).length),h=welWare(),buy=h&&!firstStep()&&coins()>=h.price;
 return `<div class="wel"><h2 class="wel-n">${n?`You can say <b>${n}</b> ${n===1?'thing':'things'} in Thai${m>n?`, and you know <b>${m}</b> words`:''}.`:'Today'}</h2>${firstCard()||(welKept().sc?fsCard():buy?welBuy(h):p?`<button class="wel-next" data-act="wel-next" data-id="${p}"><img src="${thumbOf(p)}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>${['','One word','Two words','Three words','Four words','Five words'][few]} for ${WELCOME.first[p].for}</strong><em>About three minutes</em></span></button>`:welAfter())}${h&&!buy?welSave(h):''}
 <div class="rows">${buy&&p?`<button data-act="wel-next" data-id="${p}"><strong>${['','One word','Two words','Three words','Four words','Five words'][few]} for ${WELCOME.first[p].for}</strong><small>About three minutes</small></button>`:''}${stuckDone()||welKept().sc?'':'<button data-act="day-stuck"><strong>What to say when you’re stuck</strong><small>Two phrases, about a minute</small></button>'}${essNext()&&(p||on('gq')&&!gqKept(GQFIRST.id).d)?essRow():''}${d?`<button data-act="water"><strong>Repeat what you’ve learnt</strong><small>About a minute</small></button>`:welKept().said?`<button data-act="wel-again"><strong>${welTalk().again}</strong><small>About a minute</small></button>`:''}${numsDone()?'':'<button data-act="nums"><strong>Numbers one to ten</strong><small>About two minutes</small></button>'}</div><button class="soft wide" data-act="wel-all">Show me everything</button></div>`}

/* the conversation: they ask, you choose. The first is yours, so any answer is right. The second is for a friend, with what they'd like to go by and no English */
function welStart(at='mine'){wel={at,i:0,no:0,cup:{},said:null};if(at==='friend')welForFriend(welKept().cup||{});welPaint()}
// The friend wants the opposite of yours, so both words in each pair get used
const welForFriend=m=>Object.assign(wel,{at:'friend',i:0,no:0,cup:{},want:Object.fromEntries(welTalk().turns.map(t=>[t.k,t.k==='offer'?1:+!(m[t.k]??1)]))});
// What they are asking. Nothing, once you've turned down every offer
const welAsk=()=>{const T=welTalk(),t=T.turns[wel.i];return t.k==='offer'?T.offers[wel.no]?.ask:t.ask};
const welWant=()=>welTalk().want(wel.want);
const LN='stroke="#4a2c20" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
// A picture for each conversation, which fills in as each question is settled
const WEL_PIC={
coffee(c){const col={coffee:'#7a4a28',tea:'#d0823a',cocoa:'#54301f'}[c.offer],ln=LN,iced=c.hot===0;
 const says=[c.offer?`${c.hot===1?'Hot':iced?'Iced':'A'} ${c.offer}`:'An empty tray',c.sweet===1&&'with sugar',c.cake===1&&'with cake'].filter(Boolean).join(', ');
 return `<svg class="wel-cup" viewBox="0 0 260 112" role="img" aria-label="${says}"><path d="M20 105h220" stroke="#d9a336" stroke-width="5" stroke-linecap="round"/>${!c.offer?`<path d="M100 50h56v34q0 18-18 18h-20q-18 0-18-18z" fill="none" stroke="#d9a336" stroke-width="3" stroke-dasharray="5 7"/>`
  :iced?`<path d="M104 28h52l-7 74h-38z" fill="#fff8ea" ${ln}/><path d="M107 46h46l-5 53h-36z" fill="${col}"/><path d="M116 52h13v12h-13zM131 62h13v12h-13zM119 74h12v11h-12z" fill="#e9f4f6" opacity=".85"/><path d="M134 44l10-36" fill="none" stroke="#b5302a" stroke-width="4" stroke-linecap="round"/>`
  :`<path d="M156 60q18-2 16 13t-18 13" fill="none" ${ln}/><path d="M100 50h56v34q0 18-18 18h-20q-18 0-18-18z" fill="#fff8ea" ${ln}/><ellipse cx="128" cy="52" rx="26" ry="6" fill="${col}"/>${c.hot===1?`<path d="M118 38q-7-8 0-15t0-15M138 38q-7-8 0-15t0-15" fill="none" stroke="#d9a336" stroke-width="3" stroke-linecap="round"/>`:''}`}
  ${c.sweet===1?`<path d="M44 86h17v16h-17zM63 86h17v16h-17zM54 69h17v16h-17z" fill="#fffdf6" ${ln}/>`:''}${c.cake===1?`<path d="M186 102v-26l44-12v38z" fill="#f3c9b4" ${ln}/><path d="M188 89l40-9" stroke="#fffdf6" stroke-width="4"/><circle cx="214" cy="60" r="6" fill="#b5302a" ${ln}/>`:''}</svg>`},
// The road seen from above, driving up the page: on past the first crossing or not, then left or right, then the first house or the second. Dots lead to the friend's flag
ride(c,w){const at=c=>{const y=c.on===undefined?c.offer?128:140:c.on?46:98,s=c.left===undefined?0:c.left?-1:1;return [130+s*(c.stop===undefined?s?26:0:c.stop?52:98),y]},way=c=>{const [x,y]=at(c);return `M130 140V${y}H${x}`},[x,y]=at(c),[fx,fy]=w?at(w):[];
 const says=[c.offer?`A ${c.offer}`:'An empty road',c.on===1&&'straight on',c.on===0&&'turning at the first crossing',c.left===1&&'left',c.left===0&&'right',c.stop===1&&'stopping at the first house',c.stop===0&&'stopping at the second house'].filter(Boolean).join(', ')+(w?`. The flag is ${w.on?'straight on, then':'at the first crossing,'} ${w.left?'left':'right'}, by the ${w.stop?'first':'second'} house`:'');
 const house=(x,y,f)=>`<path d="M${x-15} ${y}v-15h30v15zM${x-19} ${y-15}l19-12 19 12z" fill="${f}" ${LN}/>`,col={taxi:'#e8588f','tuk-tuk':'#2f8f83',motorbike:'#d0823a'}[c.offer];
 return `<svg class="wel-cup wel-map" viewBox="0 0 260 152" role="img" aria-label="${says}"><path d="M130 152V8M8 98h244M8 46h244" stroke="#cbb48c" stroke-width="22" stroke-linecap="round"/><path d="M130 152V8M8 98h244M8 46h244" stroke="#fff8ea" stroke-width="2" stroke-dasharray="6 8"/>${[[78,86],[32,86],[182,86],[228,86],[78,34],[32,34],[182,34],[228,34]].map(([a,b],i)=>house(a,b,i%2?'#f3c9b4':'#b9d8c2')).join('')}${w?`<path d="${way(w)}" fill="none" stroke="#b5302a" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 11"/><path d="M${fx} ${fy+4}v-26" ${LN}/><path d="M${fx} ${fy-22}l18 7-18 7z" fill="#b5302a" ${LN}/>`:''}${c.offer?`<path d="${way(c)}" fill="none" stroke="#d9a336" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><g transform="translate(${x} ${y})${c.left===undefined?'':` rotate(${c.left?-90:90})`}"><path d="M-9 13v-22q0-6 9-6t9 6v22z" fill="${col}" ${LN}/><path d="M-5-3h10v7h-10z" fill="#e9f4f6"/></g>`:''}</svg>`},
// A card about the person, with a badge for each thing they've said
chat(c){const say={well:['Tired','Well'],fun:['here for work','here on holiday'],like:['doesn’t like coffee','likes coffee'],can:['no Thai yet','a little Thai']},no='<path d="M-19 19L19-19" stroke="#b5302a" stroke-width="5" stroke-linecap="round"/>';
 const art={well:v=>`<circle r="17" fill="#f6cf6b" ${LN}/>${v?`<path d="M-6-5v1M6-5v1M-8 4q8 8 16 0" fill="none" ${LN}/>`:`<path d="M-10-4h7M3-4h7M-6 8q6-6 12 0" fill="none" ${LN}/>`}`,fun:v=>v?`<path d="M-5-10v-6h10v6" fill="none" ${LN}/><path d="M-17-10h34v24h-34z" fill="#2f8f83" ${LN}/><path d="M-8-10v24M8-10v24" ${LN}/>`:`<path d="M-14-12h28v19h-28z" fill="#e9f4f6" ${LN}/><path d="M-19 12h38" ${LN}/>`,like:v=>`<path d="M10-6q9 0 8 7t-9 6" fill="none" ${LN}/><path d="M-14-10h24v14q0 9-9 9h-6q-9 0-9-9z" fill="#fff8ea" ${LN}/>${v?'<path d="M-2 6l-6-6q-1-5 3-5 2 0 3 2 1-2 3-2 4 0 3 5z" fill="#b5302a"/>':no}`,can:v=>`<path d="M-18-14h36v22h-20l-9 9v-9h-7z" fill="#fff8ea" ${LN}/><text y="3" text-anchor="middle" font-size="17" fill="#4a2c20" font-family="Noto Sans Thai Looped,Mali,sans-serif">ไทย</text>${v?'':no}`};
 return `<svg class="wel-cup" viewBox="0 0 260 74" role="img" aria-label="${Object.keys(say).filter(k=>k in c).map(k=>say[k][c[k]]).join(', ')||'Nothing said yet'}"><path d="M6 6h248v62h-248z" fill="#fffdf6" stroke="#d9a336" stroke-width="4" stroke-linejoin="round"/>${Object.keys(say).map((k,i)=>`<g transform="translate(${38+i*61} 37)">${k in c?art[k](c[k]):'<circle r="17" fill="none" stroke="#d9a336" stroke-width="3" stroke-dasharray="5 7"/>'}</g>`).join('')}</svg>`},
// The till: the shopping, a bag, a members' card and how it's paid for
shop(c){const milk=x=>`<path d="M${x} 102v-34l9-12 9 12v34zM${x} 68h18" fill="#e9f4f6" ${LN}/><path d="M${x+2} 80h14v10h-14z" fill="#2f8f83"/>`;
 return `<svg class="wel-cup" viewBox="0 32 260 78" role="img" aria-label="${['Milk',c.more===1&&'and another',c.bag===1&&'a bag',c.card===1&&'a members’ card',c.cash===1&&'cash',c.cash===0&&'a phone to pay with'].filter(Boolean).join(', ')}"><path d="M14 105h232" stroke="#d9a336" stroke-width="5" stroke-linecap="round"/>${milk(92)}${c.more?milk(116):''}${c.bag?`<path d="M38 56q0-16 10-16t10 16" fill="none" ${LN}/><path d="M24 56h48l4 46h-56z" fill="#f3c9b4" ${LN}/>`:''}${c.card?`<path d="M146 78h38v24h-38z" fill="#b5302a" ${LN}/><path d="M152 87h14M152 94h22" stroke="#fffdf6" stroke-width="3"/>`:''}${c.cash===1?`<path d="M194 86h44v16h-44z" fill="#b9d8c2" ${LN}/><circle cx="216" cy="94" r="5" fill="#fffdf6" ${LN}/><circle cx="208" cy="78" r="7" fill="#f6cf6b" ${LN}/><circle cx="224" cy="78" r="7" fill="#f6cf6b" ${LN}/>`:c.cash===0?`<path d="M202 46h30v56h-30z" fill="#fffdf6" ${LN}/><path d="M208 58h7v7h-7zM219 58h7v7h-7zM208 69h7v7h-7zM219 69h3v3h-3zM223 74h3v3h-3zM212 90h10" fill="#4a2c20" stroke="#4a2c20" stroke-width="2"/>`:''}</svg>`}};
const welCup=()=>WEL_PIC[welNeed().talk](wel.cup,wel.want);
// Thai words in a tip stand out, and the polite word is the one you use
const welTip=x=>esc(x).replace(/\*(.+?)\*/g,'<b>$1</b>').replace(/khráb/g,()=>`<b>${asHer(L('ครับ','khráb','')).rom}</b>`);
const welMe=(l,en)=>{const s=asHer(l);return `<div class="me sc-me"><div class="lines">${spk(s.th)}${tapLine(s)}</div>${en?`<small>${esc(s.en)}</small>`:''}${unsure(l)}</div>`};
function welPaint(){const K=welTalk(),T=K.turns,mine=wel.at==='mine',end=wel.at==='end',t=T[wel.i],q=welAsk(),said=wel.said&&asHer(wel.said[0]),far=end?1:(wel.i+(mine?0:T.length))/(2*T.length);
 const ans=(l,i)=>`<button data-act="wel-pick" data-i="${i}"><b>${esc(asHer(l).rom)}</b>${mine?`<small>${esc(l.en)}</small>`:''}</button>`;
 const body=end?`${lineBox(K.who,K.done,{en:true,open:true})}${welMe(K.thanks,1)}${welCup()}<p class="lead">${K.end}</p><p class="ask">What you can say now</p><ul class="wel-list">${K.words.map(x=>(l=>`<li>${spk(l.th)}<b>${esc(l.rom)}</b> ${esc(x.en)}</li>`)(asHer(x))).join('')}</ul>${wel.paid?`<p class="hint">${wel.paid} coins earned. You can spend them in the shop.</p>`:''}<button class="go" data-act="${wel.paid?'fs':'close'}">Carry on</button>`
  :`${mine?'':`<p class="lead">${K.lead(welWant())}</p>`}${welCup()}${q?lineBox(K.who,q,{en:mine,open:true}):`<p class="ask">${K.all}</p>`}${said
   ?`${welMe(wel.said[0],mine)}${mine?`<p class="note">${welTip(wel.said[1])}</p>`:''}<p class="hint">Say it out loud too, then carry on.</p><button class="go" data-act="wel-go">Carry on</button>`
   :`${mine&&q?`<p class="hint">${welTip(wel.no&&!wel.i?K.other:t.tip)}</p>`:''}<div class="opts wel-two">${(q?t.two.map(x=>x[0]):K.offers.map(d=>d.me)).map(ans).join('')}</div>`}`;
 sheet('welcome',mine?K.title:end?'Well done':K.friend,`<div class="bar" aria-hidden="true"><i style="width:${far*100}%"></i></div>${body}<div id="after" role="status"></div>`);steady('#body button');
 const l=end?K.done:said||q;if(l)say(l.th);if(said||end)$('#body .go').focus({preventScroll:true})}
function welPick(b){if(wel.said)return;const i=+b.dataset.i,K=welTalk(),t=K.turns[wel.i];
 if(!welAsk()){const d=K.offers[i];wel.cup.offer=d.id;wel.said=[d.me,K.allTip];return welPaint()}
 const [l,v,tip,got]=t.two[i];if(wel.want&&v!==wel.want[t.k]){b.disabled=true;b.classList.add('no');$('#after').innerHTML=`<p class="note">${K.miss(got,welWant())}</p>`;say(asHer(l).th);return showAfter()}
 if(t.k!=='offer')wel.cup[t.k]=v;else if(v)wel.cup.offer=K.offers[wel.no].id;wel.said=[l,tip];welPaint()}
function welGo(){if(!wel?.said)return;const T=welTalk().turns;wel.said=null;if(T[wel.i].k==='offer'&&!wel.cup.offer)wel.no++;else if(wel.i<T.length-1)wel.i++;else if(wel.at==='mine'){const {offer,...cup}=wel.cup;welPut({cup});welForFriend(cup)}else{wel.at='end';welFinish()}
 welPaint()}
function welFinish(){const first=!welKept().said;if(first){wel.paid=10;reward(10);for(const id of welTalk().words.flatMap(x=>x.id||[]))introduce(word(id))} // they come back for review like any other word
 welPut({step:'',said:1,quiet:first?1:welKept().quiet,sc:first?'noisy':welKept().sc});save()}

function welLevel(b){if(welHolds(b))return;const sp=+b.dataset.v;hi={sp,rd:1};helloSave();if(sp>2){welPut({step:''});render();return helloPlace()}welPut({step:'need'});render();welTop()}
const welTop=()=>{scrollTo({top:0});const h=$('.wel h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
Object.assign(EXTRA,{'wel-level':welLevel,'wel-need':b=>{welPut({need:b.dataset.v,step:'coffee'});render();welTop()},
 // Leaving is never a dead end: the page is the full one, and every place is open from there
 'wel-out':b=>{if(welHolds(b))return;if(isNewHere()){hi={sp:1,rd:1};helloSave()}welPut({step:'',quiet:0});render();scrollTo({top:0})},
 'wel-all':()=>{welPut({quiet:0});render();scrollTo({top:0})},'wel-coffee':()=>S.set.me?welStart():toast('First choose how you speak.'),'wel-again':()=>welStart('friend'),'wel-go':welGo,'wel-pick':welPick,
 'wel-next':b=>welMeet(b.dataset.id),'wel-begin':()=>{closeSheet();goHome();welPut({step:'need'});render();welTop()}});
