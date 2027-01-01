/* ---------- the learning loop: a story part taught inside its own scene. The problem first, then a word at a time, each brought back from memory before it's needed ---------- */
// What it's about comes from data/loops.js. A story asks for it with {t:'loop', id: the conversation, part, place}, and the parts are words, join and twist. The conversation comes between join and twist.
// Level 1 meets words one at a time, level 2 two at a time. In between comes an activity that puts them to use (play), which belongs to that part of the story. From level 3 you talk first, only what you didn't know is taught, and you answer aloud before you see the choices.
// Saved: keep('loop.'+id) {words, join, twist: 1 once each is done}. Words count as met as soon as they've been shown, so closing it part-way loses nothing.
let lp=null; // {id, part, lv: 1 to 3, l: the turns, i, at: ask or shown, art, slips, done: skills marked already, then: 'talk' when it was opened by the conversation}
const loopOf=id=>self.MORE?.loops?.[id], loopHas=(id,part)=>!!keep('loop.'+id)[part], loopLv=()=>Math.min(3,playLevel()), loopLine=l=>/ค่ะ|คะ|จ๊ะ|จ้ะ/.test(l.th)?l:asHer(l);
const LOOPPARTS=['words','join','twist'], LOOPSAID=['Find out what’s wrong, and learn the words for it','Put the words to use','Use them somewhere new'];
STEPS.loop={text:s=>(self.MORE?loopOf(s.id).say:LOOPSAID)[LOOPPARTS.indexOf(s.part)],done:s=>loopHas(s.id,s.part),go:s=>loopOpen(s.id,s.part)};stepVerb.loop='Carry on';
// What a lesson is for: L.can finishes "After this you can …", and L.why says why it matters now. Both are shown before anything is taught, and can comes back at the end (loopProof)
const loopCan=(L,h='After this you can')=>L.can?`<div class="lp-can"><p><b>${h}</b> ${esc(L.can)}</p>${L.why&&h==='After this you can'?`<p class="lp-why">${esc(L.why)}</p>`:''}</div>`:'';
// How it ends: what you can do now, and the lines you answered with in the last part. A lesson whose last part has nothing to say falls back on its reply
const loopProof=(L,said,lv)=>{const l=(said?.length?said:[L.reply?.[Math.min(lv,2)-1]?.l].filter(Boolean).map(x=>loopLine(x))).slice(0,2);return `${loopCan(L,'You can now')}${l.length?`<p class="lp-saidh">${said?.length?'You answered, by yourself:':'You have the words for it:'}</p><div class="card lp-said">${l.map(x=>`<div class="lp-tip">${spk(x.th)}<b>${esc(x.rom)}</b><span>${esc(x.en)}</span></div>`).join('')}</div>`:''}`};
const loopTalked=id=>chatsHad(S.talks[id])>0; // skipping it isn’t having had it
const loopKnown=w=>w.th?!!keep('loop.met')[w.rom]:known(w), loopNew=id=>loopOf(id).words[Math.min(3,spLevel())-1].filter(w=>!loopKnown(w));

/* the turns */
// kinds: see (the problem), new (meet a word), say (from the English, out loud), hear (what does it mean), play (one go of the activity, or a question about a picture), intro and outro (before and after it), gap (half the reply), try (do you know this one already)
const loopW=x=>x.th?x:plainWord(BY[x]), loopAt=(l,lv)=>l[Math.min(lv,l.length)-1]||l[0], loopHow=(L,w)=>L.how?.[w.th||w];
const loopFlat=r=>` ${r.normalize('NFC').toLowerCase().replace(/[?.,!]/g,' ')} `;
// Words from earlier parts of the story, to bring back in this one
const loopOld=(L,n)=>{const old=[...new Set(Object.values(MORE.loops).flatMap(x=>x.words.flat()))].filter(w=>!w.th&&w!=='mai'&&known(w)&&!L.words.flat().includes(w));return shuffle(old).slice(0,n).map(w=>({k:'hear',w,of:old}))};
// A note on how something works, the first time round
const loopTip=(L,w)=>{const t=L.tips?.[w];return t&&!keep('loop.tips')[t[0]]?[{k:'tip',h:t[0],note:t[1],li:t[2]||[],art:t[3]||L.how[w]?.art||L.art}]:[]};
// Each word comes back once others have come in between, and the last one is asked for too. A go of the activity comes as soon as the words in its answers have been met, so there is something to do after two or three words.
function loopWords(L,lv,had){const all=L.words[lv-1],fresh=all.filter(w=>!loopKnown(w)),q=loopAt(L.q,lv),l=[{k:'see',l:q,who:L.who,art:L.art,note:L.see}];
 if(lv===3)return [...had?[]:l,...fresh.map((w,i)=>({k:'try',w,note:had&&!i?'You got through it. These are the words that would have helped.':''}))];
 l.push(...loopTip(L,'see'));const left=new Set(fresh),goes=L.warm?loopWarm(L,lv):L.play.at?[]:loopRounds(L,L.play,lv),rom=fresh.map(w=>[w,loopFlat(loopW(w).rom)]);
 const ready=r=>{const t=(r.o||[]).map(o=>loopFlat(o.rom)).join('');return !rom.some(([w,k])=>left.has(w)&&t.includes(k))};
 const go=()=>{if(goes[0]?.k==='intro'&&ready(goes[1]))l.push(goes.shift());if(goes[0]?.k==='play'&&ready(goes[0]))l.push(goes.shift())};
 const met=all.filter(w=>loopKnown(w)&&w!=='mai'),wait=met.slice(0,2),done=[];for(let i=0;i<fresh.length;i+=lv){const now=fresh.slice(i,i+lv);for(const w of now){l.push({k:'new',w,...loopHow(L,w)},...loopTip(L,w.rom||w));left.delete(w)}
  const back=wait.splice(0);l.push(...back.map((w,n)=>n%2?{k:'hear',w,of:all}:{k:'say',w}));done.push(...back);wait.push(...now);if(i+lv>lv)go()}
 if(done[0])l.push({k:'hear',w:done[0],of:all});l.push(...wait.map(w=>({k:'say',w})),...loopOld(L,2));if(!fresh.length)l.push(...shuffle(met).slice(0,2).map(w=>({k:'hear',w,of:all})));return [...l,...goes,...loopHand(L,lv)]}
const loopWarm=(L,lv)=>L.warm[Math.min(lv,2)-1].map(x=>({...x,k:'play',r:x,who:L.who}));
const loopRounds=(L,p,lv)=>{const l=loopAt(p.rounds,lv);return [{k:'intro',p,art:l[0].art,r:{...l[0],quiet:1}},...l.map((r,i)=>({...r,k:'play',r,p,i,of:l.length,who:r.who||L.who})),{k:'outro',p,note:p.end,art:l.at(-1).done||l.at(-1).art,r:l.at(-1),i:l.length}]};
function loopJoin(L,lv){const n=Math.min(lv,2)-1,r=L.reply[n],t=L.then[n],l=[];if(lv===3)return [...L.warm?loopWarm(L,lv):[],...L.play.at?[]:loopRounds(L,L.play,lv)];
 const art=r.art||L.art,whole={k:'say',l:r.l,ask:r.ask,art};l.push({k:'gap',...r,art});if(t.words){l.push(whole);for(const w of t.words)l.push({k:'new',w,art:t.art,tap:w.tap,want:w.tap,note:w===t.words[0]?t.see:''});for(const w of shuffle(t.words))l.push({k:'hear',w,of:t.words,art:t.art,tap:w.tap,want:w.tap});}
 else l.push(...t.new?[{k:'new',kick:t.new,w:loopLine(t.l),art:t.art,note:t.see},...loopOld(L,1)]:[],{k:'say',l:t.l,ask:t.ask,art:t.art,note:t.new?'':t.see});return [...l,{...whole}]}
// What you did in an activity can come up again: back holds a line for each thing that's remembered
const loopBack=t=>Object.entries(t.back||{}).map(([k,v])=>{const d=keep('loop.did')[k];return d?typeof v==='string'?v:v[d]:''}).filter(Boolean).join(' ');
function loopTwist(L,lv){const t=L.twist,ride=L.play.at?loopRounds(L,L.play,lv):[],n=Math.min(lv,2)-1,see={k:'see',l:null,who:t.who,art:t.art||'meet',note:`${t.see} ${loopBack(t)}`.trim()};if(!t.t.length)return ride;
 if(lv===3)return [...ride,see,{k:'say',blind:1,l:t.all.l,art:t.all.art,q:t.all.q,who:t.who,ask:`Answer ${esc(PEOPLE[t.who].name)} out loud, in your own words`,note:t.all.look}];
 return [...ride,see,...t.t.map(x=>({...x,k:'play',r:x,o:x.o?.[n],who:t.who,see:x.look}))]}
// A question you got wrong comes back once, in a later part or a later lesson. keep('loop.miss') = {the question in Thai: the lesson it's from, or 0 once you've had it right}
const loopMissed=()=>Object.entries(keep('loop.miss')).filter(([,id])=>id&&loopOf(id)).slice(0,2);
const loopTurns=(id,lv)=>{const L=loopOf(id),n=Math.min(lv,2)-1;if(L.short)return [];return [...L.warm?loopWarm(L,lv):[],...loopRounds(L,L.play,lv),...L.twist.t.map(x=>({...x,k:'play',r:x,o:x.o?.[n],who:L.twist.who,see:x.look}))].filter(t=>t.k==='play'&&t.q&&t.o&&!t.any)};
function loopSecond(){const l=loopMissed().map(([th,id])=>{for(const lv of [loopLv(),1,2,3]){const t=loopTurns(id,lv).find(t=>t.q.th===th);if(t)return {...t,p:t.p?.kind==='ride'?null:t.p,from:id,second:1,mem:null,done:t.done}}}).filter(Boolean);
 return l.length?[{k:'outro',note:l.length>1?'Two questions caught you out earlier. Here they are again.':'One question caught you out earlier. Here it is again.',art:l[0].art,who:l[0].who,r:l[0].r,p:l[0].p,i:l[0].i,of:l[0].of,second:1},...l]:[]}
const LOOPMAKE={words:loopWords,join:loopJoin,twist:loopTwist};

// words and join run on without a stop. go: past the choice of talking first
function loopOpen(id,part,then,go,asked){const t=talkOf(id);if(!loopOf(id))return bringFirst(t.title,()=>loopOpen(id,part,then,go,asked));const L=loopOf(id),lv=loopLv(),top=part==='words'&&!(lv===3&&go);travel(L.place);soloLesson(id);
 if(L.short)return shortOpen(id,part,then,go,asked);
 if(!S.set.me&&!asked)return sheet('before',t.title,`<div class="ways"><h3>How do you speak?</h3>${wayPick()}</div><button class="go" data-act="loop-go" data-id="${id}" data-part="${part}" data-then="${then||''}" data-on="${go||''}" data-asked="1">Carry on</button>`);
 if(lv===3&&part!=='twist'){const un=loopNew(id),had=loopTalked(id);
  if(had&&!un.length){loopMark(id,'words');part='join'}
  if(!go&&!had&&!S.talks[id]?.n)return sheet('before',t.title,`${loopCan(L)}${earBox(L,L.who,loopAt(L.q,2))}<p class="lead">${esc(L.see)} ${sample?'Have a go at sorting it out. Afterwards you’ll go over only the words you were missing.':'See which of the words you already know. Only the others are taught.'}</p>${sample?`<button class="go" data-act="talk-now" data-id="${id}">${L.go?L.go[0]:`Talk to ${esc(PEOPLE[talkOf(id).who].name)}`} now</button><button class="soft wide" data-act="loop-go" data-id="${id}" data-part="words" data-on="1" data-asked="1">Show me the words first</button>`:`<button class="go" data-act="loop-go" data-id="${id}" data-part="words" data-on="1" data-asked="1">Start</button>`}`),say(loopAt(L.q,2).th);
  if(had&&un.length)part='words'}
 if(part==='join'&&lv<3&&loopOf(id).words[lv-1].some(w=>!loopKnown(w)))part='words'; // the reply is made of these, however you got here
 const had=lv===3&&loopTalked(id);const main=loopAround(LOOPMAKE[part](L,lv,had),L,part,lv);lp={id,part,lv,l:part==='words'?main:[...loopSecond(),...main],i:0,at:'ask',slips:0,said:[],done:new Set(),then};if(top&&L.can)lp.l.unshift({k:'can'});loopShow()}
const loopNow=()=>lp.l[lp.i];
// Words in this turn that haven't been taught yet, with what they mean here
// At most three, in the order they come up. The rest have their meaning a tap away, like any word.
function loopAlso(L,q,o,lv,seen=keep('loop.also')){if(lv>2||!q)return [];const know=new Set([...L.words[lv-1].map(w=>loopW(w).rom),...Object.keys(keep('loop.met')),...allWords().filter(w=>known(w.id)).map(w=>w.rom)].map(r=>r.normalize('NFC').toLowerCase()));let t=[q,...(o||[]).map(loopLine)].map(l=>loopFlat(l.rom)).join('|');const at={},hide=k=>{t=t.replaceAll(k,k.replace(/\S/g,'·'))};for(const w of L.words[lv-1])if(/\s/.test(loopW(w).rom))hide(loopFlat(loopW(w).rom));
 for(const w of Object.keys({...MORE.also,...L.also}).sort((a,z)=>z.length-a.length)){const k=loopFlat(w),i=t.indexOf(k);if(i<0)continue;hide(k);if(!know.has(k.trim())&&L.also?.[w]!==0&&(seen[w]||0)<2)at[w]=i}
 const l=Object.keys(at).sort((a,z)=>at[a]-at[z]).slice(0,3);if(l.length)setKeep('loop.also',Object.fromEntries(l.map(w=>[w,(seen[w]||0)+1])));return l.map(w=>[w,L.also?.[w]||MORE.also[w]])}
const alsoLine=l=>l?.length?`<p class="lp-also">New here: ${l.map(([w,e])=>`<span><b>${w}</b> ${e}</span>`).join(' ')}</p>`:'';
// Kinds of turn that live in their own files. LOOPDO[kind] = {paint: b => what goes under the picture, say: b => the line to read out, art: 1 if it draws its own picture, bare: 1 to leave out the links at the foot, on: b => called once it's on the page}. It calls loopShown() when it's been done, and paints again with lp.at==='shown'
const LOOPDO={};
function loopShow(){const b=loopNow();if(!b)return loopNext();lp.at='ask';lp.miss=0;if(b.k==='new'&&!b.kick){if(b.w.th){lessonCard(b.w);setKeep('loop.met',{[b.w.rom]:1})}else introduce(word(b.w),loopOf(lp.id).place);save()}
 if(b.k==='hear'&&!b.tap)b.o=loopChoices(b);else if(b.k==='play'||b.k==='see')b.also??=loopAlso(loopOf(lp.id),b.q||b.l,b.o,lp.lv);else if(b.k==='tip')setKeep('loop.tips',{[b.h]:1});
 if(b.k==='play'&&b.o){b.oo??=shuffle(b.o.map((l,i)=>[loopLine(l),!!b.any||i===b.is,i]));if(lp.lv===3&&b.p?.kind!=='who')lp.at='first'}else if(b.k==='gap')b.oo=shuffle([b.gap,...b.not]);
 loopPaint();const w=b.w&&loopW(b.w);if(LOOPDO[b.k]){const x=LOOPDO[b.k].say?.(b);if(x)say(x.th)}else if(b.k==='see'&&b.l)say(b.l.th);else if(b.q)say(b.q.th);else if(b.k==='new'||b.k==='hear')say(w.th)}
// The wrong meanings are the other words of this part, then ones met before. Never two that mean the same.
function loopChoices(b){const w=loopW(b.w),mates=b.of.map(loopW).filter(x=>x!==w),more=[...shuffle(allWords().filter(x=>known(x.id)&&x.en&&!isJob(x.id))),...['naam','ngoen','bad'].map(id=>BY[id]).filter(Boolean)];return shuffle([[w,1],...others(more,x=>x.en,w,2,mates).map(x=>[x,0])])}
const RIDE=['Stay on','Get off here'];
function loopPaint(){const L=loopOf(lp.id),b=loopNow(),w=b.w&&loopW(b.w),l=b.l&&loopLine(b.l),open=lp.at==='shown',shown=x=>`<div class="lines mid">${spk(x.th)}${x.syl?`<span class="rom sm">${hy(x)}</span>`:x.id||!/ /.test(x.rom)?`<b class="rom sm">${esc(x.rom)}</b>`:tapLine(x)}</div><p>${esc(x.en)}</p>`,mark=x=>x.id?'':unsure(x),note=b.note||b.see?`<p class="lead lp-note">${esc(b.note||b.see)}</p>`:'',card=h=>`<div class="card">${h}</div>`,next=(t='Carry on')=>`<button class="go" data-act="loop-next">${t}</button>`;
 // the question that's being answered. Its meaning is a tap away
 let q=b.q?`${earBox(loopEar(b),b.who,b.q,{mood:open&&b.k==='play'?'glad':'',shown:open})}${open?unsure(b.q):''}`:'';if(q&&lpHid(b))q=q.replace(FACE(b.who,''),LPNOFACE);const own=b.w&&!b.art&&loopHow(L,b.w)?.art;let h='',art=b.art||(b.k==='say'||open?own:'')||'';
 if(b.k==='play'&&open&&b.done)art=b.done;const own_=LOOPDO[b.k];if(own_)h=own_.paint(b,open,{note,next});else if(b.k==='tip')h=`<h3 class="lp-title">${esc(b.h)}</h3>${note}${b.li.length?card(b.li.map(x=>`<div class="lp-tip">${spk(x.th)}<b>${esc(x.rom)}</b><span>${esc(x.en)}</span></div>`).join('')):''}${next()}`;
 else if(b.k==='can')h=`${loopCan(L)}${next('Start')}`;
 else if(b.k==='see')h=b.l?`${note}${earBox(loopEar(b),b.who,b.l)}${alsoLine(b.also)}${unsure(b.l)}${next('Learn what you need')}`:`${note}${next('See what happens')}`;
 else if(b.k==='intro')h=`<h3 class="lp-title">${esc(b.p.title)}</h3><p class="lead lp-note">${esc(b.p.how)}</p>${lp.lv===3&&b.p.kind==='say'?'<p class="hint">Answer out loud each time, before you see the choices.</p>':''}${next('Start')}<button class="soft wide" data-act="loop-past">Leave this out</button>`;
 else if(b.k==='outro')h=`${note}${next()}`;
 else if(b.k==='new'){const say_=b.say&&loopLine(b.say),done=open||!b.tap&&!b.do;art=b.tap||b.kick?b.art:open?b.art:'room';h=`${note}${card(`<p class="kick center">${b.kick||b.head||'New word'}</p>${shown(w)}${b.kick||!w.id?unsure(w):''}`)}${say_&&(open||done)?`<div class="ex">${spk(say_.th)}<div>${tapLine(say_)}${esc(say_.en)}<br>${unsure(say_)}</div></div>`:''}${done?next():b.tap?`<p class="ask">Find it in the picture</p>`:`<button class="go" data-act="loop-do">${esc(b.do)}</button>`}`}
 else if(b.k==='say'||b.k==='try'){const x=l||w;h=`${note}${q}<p class="ask">${b.ask?esc(b.ask):b.k==='try'?'Do you know this one? Say it out loud.':'Say it in Thai, out loud'}</p>${open?card(shown(x)+mark(x)+hearMine(x)):b.blind?'':card(`${!l&&!own&&gets('picture')&&w.id?wordPic(w.id):''}<p class="ans">${esc(x.en)}</p>`)}${open?`<p class="hint center">${b.blind?'That’s one way to say it. Did you get that across?':'Did you have it?'}</p><div class="row2"><button data-act="loop-had" data-v="0">Not yet</button><button data-act="loop-had" data-v="1">Yes</button></div>`:`<button class="go" data-act="loop-open">I’ve said it</button>`}`}
 else if(b.k==='hear')h=b.tap?`<p class="ask">Which floor is this? Tap it.</p>${card(silent()?`<b class="rom sm">${esc(w.rom)}</b>`:spk(w.th,1))}${open?card(shown(w))+next():''}`:`<p class="ask">What does this mean?</p>${card(silent()||open?`<div class="lines mid">${spk(w.th,1)}<b class="rom sm">${esc(w.rom)}</b></div>`:spk(w.th,1))}<div class="opts trio">${b.o.map(([x,ok])=>`<button data-act="loop-pick" data-ok="${ok}" ${open?'disabled':''} class="${open&&ok?'yes':''}">${esc(x.en)}</button>`).join('')}</div>${open?next():''}`;
 else if(b.k==='play'){const ride=b.p?.kind==='ride',out=b.p?.kind==='out',btn=(t,i,ok,more='')=>`<button data-act="loop-pick" data-ok="${+ok}" data-i="${i}" ${more} ${open?'disabled':''} class="${open&&ok?'yes':''}">${t}</button>`;
  const also=alsoLine(b.also);
  h=`${note}${ride?`<div class="lp-tannoy"><span class="lines">${spk(b.q.th)}${subs(b.q)}</span>${wholeLine(b.q)}${open?unsure(b.q):''}</div>`:q}${also}${lp.at==='first'?`<p class="ask">Answer out loud</p><button class="go" data-act="loop-said">I’ve said it</button>`
   :`${open?'':`<p class="ask">${b.p?.kind==='who'?'Who is it?':ride?'Stay on, or get off?':out?b.p.ask||'Tap that one to rule it out':'What do you say?'}</p>`}${out?'':`<div class="opts ${ride||b.oo.every(([x])=>x.rom.length<20)?'duo':'one'}">${ride?RIDE.map((t,i)=>btn(t,i,i===b.is)).join(''):b.oo.map(([x,ok,i])=>btn(`<b>${esc(x.rom)}</b>${open?`<small>${esc(x.en)}</small>`:''}`,i,open&&b.any?i===b.is:ok,`data-en="${esc(x.en)}" data-th="${esc(x.th)}"`)).join('')}</div>`}${open?`${b.ok?`<p class="note lp-ok">${esc(b.ok)}</p>`:''}${next()}`:''}`}`}
 else if(b.k==='gap'){const [a,z]=gapParts(l,b.gap);h=`<p class="ask">${b.ask?esc(b.ask):'Finish your reply'}</p>${card(open?shown(l)+mark(l):`<p class="ez-gap">${esc(a)}<i>…</i>${esc(z)}</p><p class="ans">${esc(l.en)}</p>`)}${open?next():`<div class="opts trio">${b.oo.map(x=>`<button data-act="loop-pick" data-ok="${+(x===b.gap)}"><b class="ez-w">${esc(x)}</b></button>`).join('')}</div>`}`}
 const talk=lp.part!=='twist'&&!(L.short&&(lp.then!=='talk'||b.k==='can'))?`<p class="meet-l"><button class="link" data-act="ears">How do I read these spellings?</button>${lp.lv===3&&loopTalked(lp.id)?'':lp.lv<3&&lp.l.some((t,i)=>i>lp.i&&t.k==='play'&&t.p)?(lp.fast?'':'<button class="link" data-act="loop-fast">I know these. Skip the words</button>'):`<button class="link" data-act="${lp.lv<3?'loop-skip':'talk-now'}" data-id="${lp.id}">I know these. Start the conversation</button>`}</p>`:'';
 const tray=lpTray(b);
 sheet('loop',b.second?'Another go':taleEp()?.steps?.some(s=>s.id===lp.id)?taleEp().title:talkOf(lp.id).title,`<div class="lp ${b.q?'lp-q':''}${tray?' lp-has-tray':''}"><p class="lp-bar" role="img" aria-label="${lp.i+1} of ${lp.l.length}"><i style="width:${lp.i/lp.l.length*100}%"></i></p>${b.k==='tip'&&b.li.length||own_?.art?'':loopArt({...b,art})+tray}<div class="lp-turn-box">${h}<div id="after" role="status"></div></div>${talk}</div>`);
 steady('.lp button:not(.spk,.link), .lp .look');own_?.on?.(b,open);$('.lp-turn-box .go')?.focus({preventScroll:true});if(open)[...document.querySelectorAll('.lp-turn-box .go,.lp-turn-box .row2')].at(-1)?.scrollIntoView({block:'nearest'});else loopFit();loopWide()}
// A picture of a room that is narrower than its frame shows more of the room, not a grey strip
function loopWide(){const v=$('.lp-art.lp-room');if(!v?.clientHeight)return;const [x,y,w,h]=v.getAttribute('viewBox').split(' ').map(Number),n=Math.min(1000,h*v.clientWidth/v.clientHeight);if(n>w)v.setAttribute('viewBox',`${Math.max(0,Math.min(1000-n,x-(n-w)/2))} ${y} ${n} ${h}`)}
// Both answers have to be in view. The picture gets smaller to make room for them, and if that isn't enough its top scrolls away.
function loopFit(){const b=$('#body'),o=[...b.querySelectorAll('.lp .opts button')].at(-1),a=b.querySelector('.lp-art');if(!o||!a)return;const over=()=>Math.ceil(o.getBoundingClientRect().bottom+8-b.getBoundingClientRect().bottom),n=over();if(n>0){a.style.height=Math.max(76,a.offsetHeight-n)+'px';b.scrollTop=Math.max(0,over())}}
const loopKeyFor=(id,s)=>id+(isJob(id)?'.job':'.'+s);
// The first go at a word in each way counts towards when it next comes up in your reviews.
function loopScore(b,ok,skill){if(!ok)lp.slips++;const id=b.w&&!b.w.th&&b.w,k=id&&loopKeyFor(id,skill);if(k&&known(id)&&!lp.done.has(k)){lp.done.add(k);grade(k,ok?R.Good:R.Again)}if(!ok&&!b.again&&b.k!=='play')lp.l.splice(Math.min(lp.i+3,lp.l.length),0,{...b,again:1});if(ok&&!lp.miss)reward(1);save()}
function loopShown(){lp.at='shown';loopPaint();const b=loopNow(),x=LOOPDO[b.k]?0:b.k==='new'&&b.say?loopLine(b.say):b.k==='play'?b.o&&b.p?.kind!=='ride'&&loopLine(b.o[b.is]):b.l?loopLine(b.l):b.w&&loopW(b.w);if(x)say(x.th)}
// A wrong answer in an activity is acted on: it says what happens, and the picture shows it where there's one for it. Nothing is lost, and you choose again.
function loopSlip(b,t,bad){lp.miss++;$('#after').innerHTML=`<p class="note">${t}</p>`;if(bad){const old=$('#body .lp-art');old.outerHTML=loopArt({...b,art:b.p?.kind==='ride'?b.art:bad,scene:bad})}if(b.p?.kind!=='who'&&!loopEar(b))loopFace(b.who,b.mood||'puzzled');showAfter()}
// The face beside the question reacts to what you've just said
const loopFace=(who,m)=>{const f=$('#body .lp .them .face');if(f)f.outerHTML=FACE(who,m)};
const loopDid=(b,v)=>b.mem&&setKeep('loop.did',{[b.mem]:v});
function loopPick(el){const b=loopNow(),ok=el.dataset.ok==='1';if(lp.at!=='ask')return;if(ok&&b.any){b.is=+el.dataset.i;b.ok=b.any[b.is];loopDid(b,b.is?'no':'yes')}else if(!ok)loopDid(b,1);
 if(!ok){el.disabled=true;el.classList.add('no');if(el.dataset.th)say(el.dataset.th);
  loopSlip(b,b.k==='play'?`${el.dataset.en?`<b>“${esc(el.dataset.en)}”</b> `:''}${esc(b.no||'Listen to the question again.')}`:b.k==='gap'?'Not that one. Look at the English again.':`Not that one. ${silent()?'Try another.':'Listen again.'}`,b.bad);if(b.k==='hear')say(loopW(b.w).th);return}
 if(b.k==='play'&&b.o&&b.q&&!b.any&&(lp.miss||b.second))setKeep('loop.miss',{[b.q.th]:lp.miss?b.from||lp.id:0});
 if(lp.part==='twist'&&b.k==='play'&&b.o&&!lp.miss)lp.said.push(loopLine(b.o[b.is]));tried(!lp.miss);loopScore(b,!lp.miss,'hear');loopShown()}
function loopTap(el){const b=loopNow(),id=el.dataset.id;if(lp.at!=='ask')return;if(b.k==='play'){if(id!==b.hit){say(b.q.th);return loopSlip(b,id===b.p.left?'That one has a cough on it. Keep it.':b.no||'She didn’t mean that one. Listen again, and look at what’s on each box.')}tried(!lp.miss);loopScore(b,!lp.miss,'hear');return loopShown()}if(id===b.tap){if(b.k==='hear'){tried(!lp.miss);loopScore(b,!lp.miss,'hear')}return loopShown()}
 lp.miss++;$('#after').innerHTML=`<p class="note">${BY[id]?`That’s <b>${esc(BY[id].rom)}</b>, ${esc(BY[id].en)}. `:'Not that one. '}Look for <b>${esc(loopW(b.w).rom)}</b>.</p>`;say(loopW(b.w).th);showAfter()}
function loopHad(el){const b=loopNow(),ok=el.dataset.v==='1',L=loopOf(lp.id);
 if(b.k==='try'){if(ok){if(b.w.th)lessonCard(b.w);else introduce(word(b.w),L.place);loopScore(b,1,'say')}else{lp.l.splice(lp.i+1,0,{k:'new',w:b.w,...loopHow(L,b.w)});lp.l.push({k:'say',w:b.w})}save()}else loopScore(b,ok,'say');if(ok&&lp.part==='twist'&&b.l)lp.said.push(loopLine(b.l));loopNext()}
function loopNext(){lp.i++;const b=loopNow();if(b?.k==='gap'&&lp.lv===2&&!lp.slips)return loopNext();if(b)return loopShow();
 const {id,part,then,lv,slips,said}=lp;loopMark(id,part);if(loopOf(id).short)return shortLearnt(id,then);if(part==='words'&&lp.fast){loopMark(id,'join');lp=null;goalTick('loop');tellTale('loop-done',id,0);render();return loopReady(id,lv,1)}if(part==='words'){loopOpen(id,'join',then,1,1);if(lp){lp.slips=slips;if(loopNow().k==='gap'&&lv===2&&!slips)loopNext()}return}
 lp=null;goalTick('loop');bump('drill');tellTale('loop-done',id,0);render();
 if(part==='join'&&lv===3&&loopTalked(id))return sheet('done','That’s all of them',`<p class="lead">Most of these words will come back in your reviews.</p>${qFoot()}`);
 if(part==='join')return loopReady(id,lv);
 reward(10);save();sheet('done','That’s this part done',`<div class="them">${FACE(loopOf(id).twist.who)}<div><p>${esc(loopOf(id).twist.end)}</p></div></div>${loopProof(loopOf(id),said,lv)}<ul class="tally"><li><strong>10</strong> coins earned</li></ul>${qFoot()}`)}
// L.go: what the button says, and where, when a name would give away who it is
const loopReady=(id,lv,fast)=>{const n=esc(PEOPLE[talkOf(id).who].name),g=MORE.loops[id].go;sheet('loop-ready','You’re ready',`<p class="lead">You have the words. Now use them ${g?g[1]:`with ${n}`}.</p><button class="go" data-act="loop-talk" data-id="${id}" ${fast?`data-fast="${lv}"`:''}>${g?g[0]:`${lv<3?'Answer':'Talk to'} ${n}`}</button><button class="soft wide" data-act="close">Later</button>`)};
// Leaves out the rest of the activity, wherever its turns are
function loopPast(){lp.l=lp.l.filter((t,i)=>i<=lp.i||!t.p);loopNext()}
// Leaves out the words, and keeps the activity
function loopFast(){lp.l=[loopNow(),...lp.l.slice(lp.i+1).filter(t=>t.p)];lp.i=0;lp.fast=1;loopNext()}
const loopMark=(id,part)=>{const r=replay();if(r?.had)S.x['tale.again']={...r,did:{...r.did,[id+'.'+part]:1},t:now()};setKeep('loop.'+id,{[part]:1});questLoop()};
// Past the lesson: it counts as done, so the story doesn’t bring it back
function loopSkip(b){const id=b.dataset.id,one=lp?.lv===1;loopMark(id,'words');loopMark(id,'join');lp=null;tellTale('loop-done',id,0);save();render();easyStart(id,0,1,one)}
Object.assign(EXTRA,{'loop-skip':loopSkip,'loop-go':b=>loopOpen(b.dataset.id,b.dataset.part,b.dataset.then,b.dataset.on,b.dataset.asked),'loop-do':loopShown,'loop-open':loopShown,'loop-past':loopPast,'loop-fast':loopFast,'loop-said':()=>{lp.at='ask';loopPaint()},'loop-next':()=>loopNext(),'loop-had':loopHad,'loop-pick':loopPick,'loop-tap':loopTap,'loop-talk':b=>b.dataset.fast?easyStart(b.dataset.id,0,1,b.dataset.fast==='1'):startTalk(b.dataset.id)});
