/* ---------- small UI helpers ---------- */
let toastT=0;const toast=m=>{if(!m)return;const t=$('#toast');t.textContent=m;try{t.hidePopover();}catch{}try{t.showPopover()}catch{}t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),4200)};
const spk=(t,big,name)=>t==='…'?'':`<button class="spk ${big?'big':''}" data-act="speak" data-t="${esc(t)}" aria-label="${name?`Play ${esc(name)}`:SPK}"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5q3 3.5 0 7M18.5 6q5 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
const SPK='Play the Thai audio';
// A speaker button is named after the word or line written beside it. While that is hidden, or a big one is asking you something, its name gives nothing away.
function spkName(b){const row=b.parentElement,seen=l=>[...l].find(e=>!e.closest('[hidden]')),line=seen([...row.querySelectorAll('.taps')].filter(e=>e.dataset.th===b.dataset.t));if(line)return line.querySelector('.dash')?'':line.dataset.rom;
 const w=seen(row.querySelectorAll('.hy'));if(w)return w.getAttribute('aria-label');
 // A big one on a card is named after the word once the card writes it out (but not a line with a gap in it)
 if(b.classList.contains('big')){const r=seen(row.querySelectorAll('.rom,.ez-w'));return r&&!r.querySelector('.fe-gap,.dash')?r.textContent.trim():''}
 const n=b.nextElementSibling;return ((n?.matches('button[data-ok]')?n:seen(row.querySelectorAll('.pickword,.ans,b:not([lang],.sub),strong')))?.textContent||'').trim()}
function nameSpks(){for(const b of document.querySelectorAll('.spk'))if(b.named||b.getAttribute('aria-label')===SPK){b.named=1;const n=spkName(b),l=/\p{L}/u.test(n)?`Play ${n}`:SPK;if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l)}}
new MutationObserver(l=>{if(l.some(m=>m.type==='attributes'||[...m.addedNodes].some(n=>n.nodeType===1)))nameSpks()}).observe(document.body,{childList:true,subtree:true,attributeFilter:['hidden']});
const micBtn=id=>canListen()?`<button class="mic" data-act="mic" data-for="${id}" aria-pressed="false" aria-label="Speak in Thai"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`:'';
let screen='';
function sheet(name,title,html){if(!/^(order|scene|easy|chat|before|wait)$/.test(name))bend=0;stopMic();bloomEnd();screen=name;$('#sheet h2').textContent=title;$('#sheet h2').classList.toggle('plainer',/[ǎěǐǒǔ\u0e00-\u0e7f]/i.test(title));$('#body').innerHTML=html;coinNote(name);if(!$('#sheet').open)$('#sheet').showModal();else if(document.activeElement===document.body)$('#body').focus({preventScroll:true});$('#body').scrollTop=0} // the button you pressed is gone: a screen reader is told the new title, and Tab starts at the top of the new screen
// What came back after an answer. On a small phone it can land below the fold.
const showAfter=()=>{const a=$('#after');if(a?.textContent.trim())a.scrollIntoView({block:'nearest'})}
const closeSheet=()=>$('#sheet').close();
function reward(n){earn(n)}

/* ---------- the farm ---------- */
const stageOf=id=>{const s=Math.max(...['hear','say','job'].map(k=>S.cards[id+'.'+k]?.stability||0));return s>14?3:s>3?2:1};
function plots(){const d=new Set(due().map(k=>parts(k)[0]));const mine=allWords().filter(w=>S.cards[w.id+'.hear']||S.cards[w.id+'.say']);
 const t=id=>Math.max(S.cards[id+'.hear']?.t||0,S.cards[id+'.say']?.t||0);
 const a=mine.sort((x,y)=>d.has(y.id)-d.has(x.id)||t(y.id)-t(x.id)).slice(0,12).map(w=>({id:w.id,stage:stageOf(w.id),thirsty:d.has(w.id),label:w.rom}));
 while(a.length<12)a.push({id:'',stage:0});return a}
// t:1 is an answer the game gave for you when you said Thai was new to you (src/10). Once that has changed, those words are asked about after all.
const unsorted=()=>WORDS.filter(w=>!w.isNew&&(!S.sort[w.id]&&!gapKnown(w.id)||S.sort[w.id]?.t===1&&gets('sorts')&&!known(w.id)));
let place='home';
const CITY=new Set(PLACES.filter(p=>p.at).map(p=>p.id)), TOWN=new Set([...CITY,'clinic'].filter(p=>!HOUSE.has(p))); // TOWN: listed under Bangkok. CITY: also has no part in the farm story
const label=id=>`${BY[id].rom}`;
const sceneView=()=>{const q=quest(),st=q&&qStep(),a=areaOf(place);return {more:(self.pencils?.(place)||'')+(self.paintPot?.(place)||'')+(self.newTags?.(place)||''),out:!hunt&&{id:a,name:AREAS[a].name},plots:plots(),letters:LETTERS.map((l,i)=>({c:l,state:knows(l.c)?'grown':i===nextLetter()?'next':'wait'})),own:S.own,sign,label:id=>hunt?'Something to look at':label(id),mark:taleHere()&&PEOPLE[taleWho()].place===place?taleWho():q?(st?.t==='order'?st.who:q.who):'',
 broken:q?.id==='fence',mood:q?.id==='storm'?'storm':q?.id==='fair'||!q?'fair':'',
 tag:id=>{const w=BY[id];if(hunt||!(S.intro[id]||S.cards[id+'.hear']))return null;return {html:sign(id),w:Math.max(44,tokens(w).reduce((n,x)=>n+[...x.t.normalize('NFC')].reduce((k,c)=>k+(/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(c)?0:/[\u0e00-\u0e7f]/.test(c)?13.8:10.5),0),0)+16)}}}};
// The game's name turns into Thai as you learn its symbols: Yak Rian, then Yaก Riaน, then อยากเรียน (want to learn). Part-way spellings match the word cards for yàag and rian.
function paintName(){const k=c=>reads('script')&&knows(c),b=(c,r)=>k(c)?`<b>${c}</b>`:r,word=(th,mixed)=>[...th].every(k)?`<span lang="th">${th}</span>`:mixed,want=word('อยาก','Ya'+b('ก','k')),learn=word('เรียน',b('ร','R')+'ia'+b('น','n'));$('h1 button').innerHTML=want+(/^<s/.test(want)&&/^<s/.test(learn)?'':' ')+learn}
// Redraws a part of the page only if it has changed, so what you were pointing at, and its animation, carries on.
const put=(el,h)=>{if(el.was!==h){el.was=h;el.innerHTML=h}};
function render(){ageGate();stillSet=S.set.still;speakAs();famFill();unlockReads();jwMove();const home=place==='home';document.body.classList.remove('booting');if(!home)sprites(2).catch(()=>{});$('#home').hidden=!home;$('#way').hidden=$('.pan').hidden=$('.trim').hidden=home;paintHome();lightTab(home?tab:'explore');paintWay();
 if(!home){const sv=sceneView();put($('#scene .fg'),withWay(place==='farm'?farmSVG(sv):placeSVG(place,sv,bought(place).map(h=>[h.id,...h.at])),place,sv));paintLive($('#scene .live'),LIVE[place]||PANES[place]?place:'',isNight()||sv.mood==='fair'&&place==='temple');arrive(place);$('#scene').className=(place==='farm'?isNight()?'farm night':'farm':'')+(hunt?' hunting':'')+['roomlit','outlit'].filter(c=>$('#scene').classList.contains(c)).map(c=>' '+c).join('');$('#scene').style.backgroundImage=backdropOf(place,sv.mood);litRoom(place)}else{lastPlace='home';litRoom('home');paintLive($('#scene .live'),'')}
 put($('#places'),home?'':`<button data-act="explore-all" class="allp"><b>All places</b><small>Explore Thailand</small></button><button data-act="area" data-id="${areaOf(place)}" class="back"><b>${AREAS[areaOf(place)].name}</b><small>${AREAS[areaOf(place)].rom}</small></button>`+placesIn(areaOf(place)).map(p=>`<button data-act="go" data-id="${p.id}" ${p.id===place?'aria-current="page"':''}><b>${p.name}${self.newTags&&homeNew(p.id)?'<i class="newdot">New</i>':''}</b><small>${p.rom}</small></button>`).join(''));
 paintHunt();paintVisit();paintQuest();paintTale();paintBackground();
 $('#coins').textContent=coins();paintName();
 paintDaily();
 const R1=RW.filter(readable).length,W1=allWords().filter(w=>known(w.id)).length;$('#read').innerHTML=W1||R1?`<span><b>${W1}</b> ${W1===1?'word':'words'} ${gapLast()?'you know':'met'}</span>${R1?` <span><b>${R1}</b> you can read in Thai</span>`:''}`:'Everyday Thai, one place at a time';paintSync()}
// Three things that work anywhere. They sit under the question on the home screen and under the place panel elsewhere.
const DOCK=$('#dock');
function paintDaily(){const d=due().length,li=nextLetter(),L=LETTERS[li],e=errands(),n=e.filter(x=>x.done).length,slot=place==='home'?$('#home .daily'):$('main');if(!slot)return DOCK.remove();
 if(DOCK.parentNode!==slot)place==='home'?slot.append(DOCK):slot.insertBefore(DOCK,$('#sync'));
 const b=(a,i,t,s,off)=>`<button data-act="${a}" ${off?'disabled':''}>${ICON[i]}<span><strong>${t}</strong><small>${s}</small></span></button>`;
 DOCK.hidden=!!hunt;put(DOCK,`<h3>Every day</h3><div class="days">${b('water','review','Review your words',gentle()&&reviewedEnough()?'That’s enough for today':d&&beenAway()?'Welcome back. One short round is plenty':d>SESSION?`A round of ${SESSION} is ready`:d?`${d} due now`:nextDue(),!d)}${L&&reads('lessons')?b('letter-next','read','Learn to read Thai',`Symbol ${li+1} of ${LETTERS.length}`):''}${b('errands','star','Daily challenges',n===e.length?'All done today':`${n} of ${e.length} done, for coins`)}${place==='home'?missionTile()+ownTile()+tryTile():FEATS.some(f=>f.start&&on(f.id))?b('practice','ear','Extra practice','Listening, reading and small talk'):''}</div>${L&&!reads('script')?'<p class="later"><button class="link" data-act="read-begin">Start learning to read Thai</button></p>':''}`)}
// Everything you look up or set up.
function menu(){const met=metWords();
 const r=(a,t,s,id)=>`<button data-act="${a}"${id?` data-id="${id}"`:''}><strong>${t}</strong><small>${s}</small></button>`;
 sheet('menu','Menu',`<div class="rows">${r('all-places','All places','Everywhere you can go, in one list')}${r('tour-start','Take the tour','A two-minute look round')}</div>${skyMenu()}<h3>Go to</h3><div class="rows">${r('tab','Learn','Grammar Quests, and practice of every kind','learn')}${r('tab','Tales','Picture stories to read aloud','tales')}${r('tab','My Thai',wd('Your progress, Thai symbols, friends and teacher','Your progress, Thai symbols and teacher'),'mine')}${r('book','Word book',`Every word in the game. You${gapLast()?' know':'’ve met'} ${met}`)}</div>
 <h3>Stories</h3><div class="rows">${essRow()}${STORIES.map(x=>`<button data-act="story-log" data-id="${x.id}"><strong>${x.title}</strong><small>${taleStatus(x)}</small></button>`).join('')}${r('quest-log','The farm story',quest()?`Quest ${S.q.q+1} of ${QUESTS.length}`:'Finished')}</div>
 <h3>My home</h3><div class="rows">${r('shop','Shop for your home',`Spend your ${coins()} coins. You own ${bought().length} of ${HOMEWARE.length}`)}</div>
 <h3>Settings</h3><div class="rows">${r('text-size-open','Text size',`${textSizeName()}, ${textSize*100}%`)}${r('how-speak','How you speak',`With ${me().i} and ${me().end}`)}${r('sound','Sound and voices','Choose a voice and its speed')}${r('hello','Your level',S.set.lvl?`Speaking: ${LEVEL().n.toLowerCase()}. Reading: ${READS5[rdLevel()-1][0].toLowerCase()}`:'Sets how people talk to you')}<button data-act="tale-above" role="switch" aria-checked="${!S.set.noabove}"><strong>Thai above words in Tales</strong><small>${tlAboveNote()}</small></button>${r('pace','How often you review',S.set.light?'Lighter':'Standard')}${FEATS.length&&!APP_VERSION?r('switches','Turn activities on or off',`${FEATS.filter(f=>on(f.id)).length} of ${FEATS.filter(f=>!DOWN.has(f.id)).length} on`):''}${r('backup','Back up or move your progress',wd('Copy it to another browser or device','Copy it to another phone'))}</div>
 <h3>Something not right?</h3><div class="rows">${r('wrong','Something’s wrong','Report a fault, or Thai that looks odd')}</div>
 <h3>Privacy and safety</h3><div class="rows">${r('privacy','Privacy policy','What is kept, and where it goes')}${r('ai','Use of AI',aiWord())}${r('wipe','Delete my data','Remove your progress and recordings')}${r('credits','Credits','Fonts and code from other people')}</div><p class="hint center">Version ${BUILT}</p>`)}
const notesNew=()=>WORDS.filter(w=>!w.isNew&&S.sort[w.id]?.v==='new'&&!known(w.id));
const mark=(k,p)=>{if(p)day()[p+'.'+k]=1}, did=(k,p)=>!!day()[p+'.'+k];
const nextDue=()=>{const n=Object.keys(S.cards).filter(live).map(k=>S.cards[k].due).filter(x=>x>now());if(!n.length)return 'Meet some words first';const m=Math.min(...n)-now();return 'Next in '+(m<60*MIN?Math.ceil(m/MIN)+' min':m<DAY?Math.ceil(m/36e5)+' h':Math.ceil(m/DAY)+' days')};
const paintSync=()=>{$('#sync').textContent=syncNote};
const ICON={talk:'<svg viewBox="0 0 24 24"><path d="M3 4h18v13h-9l-5 4v-4H3zM7 8v2h10V8zm0 4v2h7v-2z"/></svg>',review:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 1 7.5 4L22 4.500V12h-7.500l2.700-2.700A6 6 0 1 0 18 14h3a9 9 0 1 1-9-11z"/></svg>',read:'<svg viewBox="0 0 24 24"><path d="M2 5q6-2 9 1v14q-3-3-9-1zM22 5q-6-2-9 1v14q3-3 9-1z"/></svg>',ear:'<svg viewBox="0 0 24 24"><path d="M6 10a6.500 6.500 0 0 1 13 0c0 3-2.200 4-3.200 5.500S14.600 21 11 21c-2 0-3.300-1.200-3.600-3h2.400c.2.6.6 1 1.300 1 1.700 0 1.700-2.600 2.900-4.400 1-1.500 3-2.300 3-4.600a4.500 4.500 0 0 0-9 0zM10 10a2.500 2.500 0 0 1 5 0c0 1.500-1.500 1.800-1.500 3h-2c0-2 1.500-2.200 1.500-3a.5.5 0 0 0-1 0z"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7.500.600-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z"/></svg>'};


/* ---------- quests ---------- */
const quest=()=>QUESTS[S.q.q]||null, qStep=()=>{const l=quest()?.steps;return l&&stepFor(l[S.q.s],l)||null};
