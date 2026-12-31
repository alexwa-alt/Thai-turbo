/* ---------- check the Thai: a page a Thai speaker works through. Their answers go back to Claude as one block of text (tools/checked.py reads it) ---------- */
// Saved: S.x['tutor.a.'+Thai] {a:'ok'|'fix'|'ask'|'' (undone), th (the better version), why (a note), was (how the old one sounds), en, at, q (the tutor-list row it settled)}
//        S.x['tutor.q.'+id] {said,th,rom,en,why, a:''|'said'|'new'|'both'|'ask', gone}   a correction the player says wasn't needed
//        S.x['tutor.ear'] {n,of,miss,d}   the last listening check
const TT_PAGE=20, TT_FIRST=200, TT_CORE=['TALKS','QUESTS','STORIES','AREAS','HOME_LINE','FAULTS','SPOTS','LOST','HAGGLE','THINK'];
const ttPlain=s=>String(s||'').replace(/[<>"&]/g,'').replace(/\s+/g,' ').trim(); // facts other than the free-text ones may hold no mark-up signs, or a backup code would be refused
const ttKey=th=>'tutor.a.'+ttPlain(th), ttSaid=th=>S.x[ttKey(th)]||{};
const isThai=s=>typeof s==='string'&&/[฀-๿]/.test(s), isRom=s=>typeof s==='string'&&/[a-z]/i.test(s)&&!isThai(s);

/* every Thai line in the game */
// One walk over any content: {th,rom,en}, {fth,from}, {ex,exr,exe}, [Thai, romanised, English], rows with | between, and a chapter's lines of separate words.
// So a new file in data/ needs nothing here if it uses one of those shapes. note(line, sort) is called for each. Lines that are wrong on purpose are left out.
function ttWalk(v,c,note){
 if(typeof v==='string'){if(v.includes('|')&&isThai(v))for(const row of v.split('\n')){const r=row.split('|'),i=r.findIndex(isThai);if(i<0)continue;
   const th=r[i].replace(/[/*]/g,''),rom=x=>String(x).replace(/\{([^:]+):.\}/g,'$1');
   if(i&&isRom(r[i-1])&&r.length===3)note({th,rom:rom(r[i-1]),en:r[2],at:'The meaning shown when you tap this word'},'word');
   else if(isRom(r[i+1])){const w=i&&BY[r[0]];note({th,rom:rom(r[i+1]),en:r[i+2]||'',at:w?`Example for ${w.rom} (${w.en})`:c.at,w:w?.id})}}return}
 if(!v||typeof v!=='object')return;
 if(Array.isArray(v)){
  if(v[0]==='no'&&isThai(v[1]))return;
  if(typeof v[0]==='string'&&!isThai(v[0])&&ttWords(v[1])&&typeof v[2]==='string')return note({th:ttJoin(v[1],0),rom:ttJoin(v[1],1),en:v[2],at:c.at});
  const i=v.findIndex(isThai);if(i>=0&&isRom(v[i+1]))return note({th:v[i],rom:v[i+1],en:isRom(v[i+2])?v[i+2]:c.en||'',at:c.at});
  return v.forEach(x=>ttWalk(x,c,note))}
 if(v.g==='no'&&v.th)return;
 const d=isRom(v.s)?(isRom(v.who)?v.who+'. ':'')+v.s:[v.do,v.title].find(isRom),at=d?`${c.top}: ${d}`:c.at,say=[v.feel,v.why,v.say,v.share].find(isRom);
 if(isThai(v.th)&&isRom(v.rom))note({th:v.th,rom:v.rom,en:v.en||v.want||c.en||'',at,say});
 if(isThai(v.fth)&&isRom(v.from))note({th:v.fth,rom:v.from,en:v.en||'',at:`${at}, said quickly`});
 if(isThai(v.ex)&&isRom(v.exr))note({th:v.ex,rom:v.exr,en:v.exe||'',at});
 if(ttWords(v.th)&&!v.rom)note({th:ttJoin(v.th,0),rom:ttJoin(v.th,1),en:v.title||'',at});
 if(Array.isArray(v.th)&&Array.isArray(v.rom)&&BY[c.id]){const put=(l,x)=>[...l.slice(0,v.at),x,...l.slice(v.at)];note({th:put(v.th,BY[c.id].th).join(''),rom:put(v.rom,BY[c.id].rom).join(' '),en:v.en||'',at})} // a line cut in pieces round one word
 // several lines under one English meaning: the first has that meaning and the others are the wrong answers
 const set=isRom(v.en)&&Array.isArray(v.lines)&&v.lines.every(x=>Array.isArray(x)&&x.length===2&&isThai(x[0]));
 if(set)v.lines.forEach(([th,rom],i)=>note({th,rom,en:i?`Something other than “${v.en}”`:v.en,at}));
 for(const k in v)if(k!=='th'&&k!=='rom'&&k!=='gone'&&!(set&&k==='lines')&&(typeof v[k]==='object'||String(v[k]).includes('|')))ttWalk(v[k],{top:c.top,at,en:v.want||'',id:BY[k]?k:c.id},note)}
const ttWords=v=>Array.isArray(v)&&v.length>0&&v.some(Array.isArray)&&v.every(x=>Array.isArray(x)?isThai(x[0])&&isRom(x[1]):typeof x==='string'&&!/[\p{L}\p{M}]/u.test(x));
const ttJoin=(l,k)=>l.map(x=>Array.isArray(x)?(k?' ':'')+x[k]:k?x:' ').join('').trim();
const ttTop=k=>k==='quests'?'Grammar Quests':k==='exchanges'?'People in the background':k==='easy'||k==='begin'?'Easy conversations':k==='patternLines'?'How sentences work':k==='chapters'?'Stories to read':k==='ex'?'An example sentence':(FEATS.find(f=>f.id===k)||FEATS.find(f=>k.startsWith(f.id)||f.id.slice(0,5)===k.slice(0,5)))?.title||'Extra practice';
const TT_SKIP=new Set(['checked','fixes','alike','pairCheck','tutorAsk','patterns','tales']);
const wordAt=w=>w.mine?'A word you saved':w.set?`Everyday words: ${w.set}`:w.isNew?`Words to meet ${placeAt(w.place)}`:'Starter words';
// Map of Thai -> {th,rom,en,at,say,w,n}. n: 0 marked “Not checked yet” in the game, 1 said by people in the stories, 2 word lists, 3 meanings of tapped words
function ttLines(){const m=new Map(),add=(l,n)=>{const th=String(l.th).trim();if(!th||checked(th))return;const o=m.get(th);if(!o)m.set(th,{...l,th,n});else if(n<o.n)m.set(th,{...l,th,n,w:o.w??l.w,say:l.say??o.say});else{o.w??=l.w;o.say??=l.say}};
 for(const x of MORE.tutorAsk||[])add({at:'A question from the people making the game',...x},0);
 for(const b of Object.values(MORE.tales?.books||{}))for(const l of [b.title,...b.pages.flat()])add({th:l[0],rom:l[1],en:l[2],at:`Tales: ${b.title[2]}`},0);
 for(const k of new Set(['easy','begin',...Object.keys(MORE)]))if(!TT_SKIP.has(k)&&MORE[k])ttWalk(MORE[k],{top:ttTop(k),at:ttTop(k)},(l,s)=>add(l,s?3:0));
 const core={TALKS,QUESTS,STORIES,AREAS,HOME_LINE,FAULTS,SPOTS,LOST,HAGGLE,THINK};
 for(const k of TT_CORE){const top={TALKS:'Conversation',QUESTS:'Farm story',STORIES:'Story',HAGGLE:'Shopping',THINK:'Shopping',FAULTS:'What’s broken?',SPOTS:'Where is it?',LOST:'Where is it?'}[k]||'Home screen';ttWalk(core[k],{top,at:top},l=>add(l,1))}
 for(const w of RW){const [ex,exr]=w.own||[w.ex,w.exr];if(ex&&exr)add({th:ex,rom:exr,en:w.exe,at:`Example for ${w.rom} (${w.en})`,w:w.id},w.draft?0:2);add({th:w.th,rom:w.rom,en:w.en,at:wordAt(w),w:w.id},2)}
 for(const id in S.mine){const x=S.mine[id];if(x.gone||!x.th||x.own)continue;add({th:x.th,rom:x.rom,en:x.en,at:'A word you saved',w:id},0);if(x.ex)add({th:x.ex,rom:x.exr,en:x.exe,at:`A line you saved with ${x.rom}`,w:id},0)}
 for(const x of Object.values(S.fixes))if(!x.gone&&x.th&&!x.own)add({th:x.th,rom:x.rom,en:x.en,say:x.why,at:x.said?`Claude’s correction of “${x.said}”`:'Claude’s correction'},0);
 return m}
// A word's example names the word and its meaning, so the bare word can wait. What the player meets soonest: this step of the story and the next, words waiting in places they go, reviews, then what they asked about.
function ttSoon(m){const out=new Set(),put=th=>{if(m.has(th))out.add(th)},of={};for(const l of m.values())if(l.w)(of[l.w]??=[]).push(l.th);
 const wordUp=(w,all)=>{if(!w)return;put(w.own?.[0]||w.ex||w.th);if(all)(of[w.id]||[]).forEach(th=>th!==w.th&&put(th))}, left=(p,n)=>placeWords(p).filter(w=>!known(w.id)).slice(0,n);
 const ep=e=>{if(!e)return;put(e.intro?.th);for(const s of e.steps){if(s.t==='meet')left(s.place,s.n).forEach(w=>wordUp(w));if(s.t==='talk'){const t=talkOf(s.id);put(t.open.th);t.words.forEach(w=>wordUp(BY[w]))}}put(e.outro?.th)};
 for(const t of Object.values(S.tutor))if(!t.gone)put(ttSource(t.th,m)); // what the player asked about
 const pats=hard=>{for(const p of MORE.patternLines||[])if(p.lv>2===hard)p.lines.forEach(l=>put(l.th))};
 for(const b of Object.values(MORE.begin)){for(const t of b.t)[t.q,t.yes,t.no].forEach(l=>put(l.th));b.extra.forEach(l=>put(l.th))}
 for(const r of Object.values(MORE.easy))[r.a,r.v,r.b].forEach(l=>put(l.th));pats(false); // beginners can't spot a mistake, so what they are taught comes next
 const x=TALE(),e=S.st[x?.id]?.e||0;for(const y of x?.eps.slice(e,e+2)||[])y.village?QUESTS.slice(S.q.q,S.q.q+2).forEach(ep):ep(y);
 const seen={};for(const id in S.seen)for(const p in S.seen[id])seen[p]=1;const spots=[...new Set([S.set.last,...Object.keys(seen)])].filter(p=>PLACES.some(x=>x.id===p)||p==='common');
 for(const p of spots)left(p,5).forEach(w=>wordUp(w));
 const item=(k,all)=>{const [id,s]=parts(k);if(s==='fix')return put(S.fixes[id]?.th);if(SYM.has(s))return;if(SKILLS[s])return put(SKILLS[s].item?.(id)?.th);const w=word(id);if(w){put(company(w,k).ex);wordUp(w,all)}};
 due().slice(0,SESSION).forEach(k=>item(k));
 for(const t of MORE.tutorAsk||[])put(t.th);pats(true);
 for(const p of spots)left(p,99).forEach(w=>wordUp(w));
 Object.keys(S.cards).filter(live).sort((a,b)=>S.cards[a].due-S.cards[b].due).forEach(k=>item(k,1));
 return out}
// For players who say chǎn and khâ, the line on screen isn't the one in the game's files. This finds the one it came from.
const ttHer=(th,rom)=>{const l=[asShe(th,rom)];if(S.set.me==='f'){const a=mineLine({th,rom}),b=asHer({th,rom});l.push([a.th,a.rom],[b.th,b.rom])}return l};
function ttSource(th,m){if(m.has(th)||S.set.me!=='f')return th;for(const l of m.values())if(/ครับ|ผม/.test(l.th)&&ttHer(l.th,l.rom||'').some(x=>x[0]===th))return l.th;return th}
function ttQueue(){const m=ttLines();for(const t of Object.values(S.tutor))if(!t.gone&&t.th&&!m.has(ttSource(t.th,m))&&!checked(t.th))m.set(t.th,{th:t.th,rom:t.rom,en:t.en,at:t.said?`You said “${t.said}”`:'A line you asked about',n:0});
 const first=[...ttSoon(m)].map(th=>m.get(th)),has=new Set(first);
 const rest=[...m.values()].filter(l=>!has.has(l)).sort((a,b)=>a.n-b.n);return [...first,...rest].filter(l=>!ttSaid(l.th).a)}
const ttAnswers=()=>Object.keys(S.x).filter(k=>k.startsWith('tutor.a.')&&S.x[k].a).map(k=>({old:k.slice(8),...S.x[k]})).sort((a,b)=>b.t-a.t);
const ttAsks=()=>Object.keys(S.x).filter(k=>k.startsWith('tutor.q.')&&!S.x[k].gone).map(k=>({id:k.slice(8),...S.x[k]}));
const ttFar=(n,all)=>n<TT_FIRST&&all>TT_FIRST?`${n} of the first ${TT_FIRST}`:`${n} of ${all}`;
const ttBar=(n,all)=>{const of=n<TT_FIRST&&all>TT_FIRST?TT_FIRST:all;return `<em class="tt-bar"><i style="width:${of?n/of*100:100}%"></i></em><p class="kick" id="tt-far" role="status">${ttFar(n,all)} checked</p>`};

/* what the marks in the rest of the game say: an answer given here counts at once on this device */
let ttSeen=null;
function tutorSays(th){if(!th)return '';const l=Object.keys(S.x).filter(k=>k.startsWith('tutor.a.')&&S.x[k].a),sig=l.length+S.set.me+l.reduce((n,k)=>n+S.x[k].t,0);
 if(ttSeen?.sig!==sig){ttSeen={sig,m:new Map()};for(const k of l){const {a}=S.x[k],t=k.slice(8);if(S.set.me==='f')for(const r of ['','phǒm'])ttSeen.m.set(asShe(t,r)[0],a);ttSeen.m.set(t,a)}}
 return ttSeen.m.get(ttPlain(th))||''}

/* the screens */
let tt=null;
const two=(en,th)=>`${en}<small lang="th">${th}</small>`;
function ttHome(){const n=ttAnswers().length,q=ttQueue(),asks=ttAsks().filter(x=>!x.a).length,out=ttRows().length,ear=ttPairs().length,e=keep('tutor.ear');
 sheet('tt-page','Check the Thai',`<p class="lead" lang="th">ช่วยดูหน่อยว่าคนไทยพูดแบบนี้จริงไหม</p><p class="lead">For a Thai speaker, on this phone or together in a lesson. Claude wrote the Thai in this game and can get it wrong. Say which lines sound right, and change the ones that don’t.</p>
 ${ttBar(n,n+q.length)}${q.length||asks?`<button class="go" data-act="tt-next">${n?'Carry on':'Start'}: ${Math.min(TT_PAGE,q.length+asks)} lines</button>`:'<p>Every line has been checked. Thank you.</p>'}<p class="hint">The lines you’ll meet soonest come first. Stop whenever you like: every answer is saved.</p>
 ${ear?`<button class="soft wide" data-act="tt-ear">Can you hear the difference?${e.of?` Last time ${e.n} of ${e.of}`:''}</button>`:''}
 ${n?`<button class="soft wide" data-act="tt-said">Look back at your answers</button>`:''}${out?`<button class="soft wide" data-act="tt-out">Finish: copy the answers for Claude</button>`:''}<button class="soft wide" data-act="voice-page">Record your voice for the game</button>${ttFixed()}`)}
function ttFixed(){const done=[...(MORE.fixes||[])].reverse(),was=new Set(done.map(f=>f.th)),mine=ttAnswers().filter(x=>x.a==='fix'&&!was.has(x.old));if(!done.length&&!mine.length)return '';
 const row=(old,th,rom,en,wait)=>`<div>${spk(th)}<span><s lang="th">${esc(old)}</s><br><b lang="th" class="tt-new">${esc(th)}</b>${rom?`<br><b>${esc(rom)}</b>`:''}<br>${esc(en)}${wait?'<br><span class="hint">Not in the game yet</span>':''}</span></div>`;
 return `<h3>What your tutor has fixed</h3><div class="wlist">${mine.map(x=>row(x.old,x.th,'',x.en,1)).join('')}${done.map(f=>row(f.th,f.to,f.torom,f.en||'')).join('')}</div>`}
function ttNext(){const asks=ttAsks().filter(x=>!x.a).slice(0,5),q=ttQueue(),l=q.slice(0,TT_PAGE-asks.length);tt={asks,l,n:ttAnswers().length,all:ttAnswers().length+q.length,left:q.length-l.length};if(!l.length&&!asks.length)return ttOut();
 sheet('tt-list','Check the Thai',`${ttBar(tt.n,tt.all)}${asks.map((x,i)=>`<section class="tt-c" id="tt-q${i}"></section>`).join('')}${l.map((x,i)=>`<section class="tt-c" id="tt-${i}"></section>`).join('')}
 <button class="go" data-act="tt-next">${tt.left>0?`Next ${Math.min(TT_PAGE,tt.left)} lines`:'See what’s left'}</button><button class="soft wide" data-act="tt-page">Stop here for now</button>`);asks.forEach((_,i)=>ttAskCard(i));l.forEach((_,i)=>ttCard(i))}
const ttShow=(l,x='')=>`<div class="tt-l">${spk(l.th)}<div><p lang="th" class="tt-th">${esc(l.th)}</p><b>${esc(l.rom)}</b><br>${esc(l.en)}${l.say?`<br><span class="hint">${esc(l.say)}</span>`:''}${x}<small>${esc(l.at||'')}</small></div></div>`;
const TT_SAYS={ok:['Fine','ถูกแล้ว'],fix:['Changed','แก้แล้ว'],ask:['Not sure','ไม่แน่ใจ']};
const ttDone=(a,i,x)=>`<p class="tt-done" role="status"><b>${two(...TT_SAYS[a])}</b>${x.th?` <b lang="th" class="tt-new">${esc(x.th)}</b>`:''}${x.why?` <span class="hint">${esc(x.why)}</span>`:''}<button class="link" data-act="tt-undo" data-i="${i}">Undo <span lang="th">เลิกทำ</span></button></p>`;
function ttCard(i,edit){const l=tt.l[i],x=ttSaid(l.th),el=$('#tt-'+i);if(!el)return;
 el.innerHTML=ttShow(l)+(edit?`<label>A better version <span lang="th">แบบที่ดีกว่า</span><textarea id="tt-new${i}" lang="th" rows="2">${esc(l.th)}</textarea></label><label>A note, if you like <span lang="th">หมายเหตุ</span><input id="tt-why${i}" autocomplete="off"></label><p class="err" id="tt-msg${i}" role="alert"></p><div class="row2"><button data-act="tt-back" data-i="${i}">${two('Cancel','ยกเลิก')}</button><button class="yes" data-act="tt-save" data-i="${i}">${two('Save','บันทึก')}</button></div>`
  :x.a?ttDone(x.a,i,x):`<div class="row3">${[['ok','Fine','ถูกแล้ว'],['fix','Change','แก้ไข'],['ask','Not sure','ไม่แน่ใจ']].map(([k,...t])=>`<button data-act="tt-${k}" data-i="${i}">${two(...t)}</button>`).join('')}</div>`);
 const n=ttAnswers().length;$('#tt-far').textContent=`${ttFar(n,tt.all)} checked`;$('.tt-bar i').style.width=n/(n<TT_FIRST&&tt.all>TT_FIRST?TT_FIRST:tt.all)*100+'%'}
// Answers a line. The same line on the player's own list of questions is settled with it, and comes back if the answer is undone.
function ttAnswer(l,a,o={}){const q=a==='ok'||a==='fix'?Object.keys(S.tutor).find(k=>!S.tutor[k].gone&&(S.tutor[k].th===l.th||S.set.me==='f'&&ttHer(l.th,l.rom||'').some(x=>x[0]===S.tutor[k].th))):'';
 if(q)S.tutor[q]={...S.tutor[q],gone:1,t:now()};if(a==='ok'){S.x[ttKey(l.th)]={a,q:q||'',t:now()};return save()} // a thousand of these must stay small, and the line is in the game
 setKeep(ttKey(l.th),{a,q:q||'',th:'',why:'',was:ttPlain(l.rom),en:l.en||'',at:ttPlain(l.at),...o})}
function ttUndo(th){const x=ttSaid(th);if(x.q&&S.tutor[x.q])S.tutor[x.q]={...S.tutor[x.q],gone:0,t:now()};setKeep(ttKey(th),{a:'',q:''})}
const ttFocus=(i,s='button:not(.spk)')=>$(`#tt-${i} ${s}`)?.focus({preventScroll:true});
function ttSave(b){const i=+b.dataset.i,l=tt.l[i],th=ttLine($('#tt-new'+i).value),why=ttLine($('#tt-why'+i).value);
 if(!th||th===l.th){if(!why)return void($('#tt-msg'+i).textContent='Type a better version, or a note saying what’s wrong.');ttAnswer(l,'ask',{why})} // the Thai stays, but something else is wrong with it
 else ttAnswer(l,'fix',{th,why});ttCard(i);ttFocus(i)}
const ttLine=s=>String(s).replace(/\s+/g,' ').replace(/\|/g,'/').trim().slice(0,300);
function ttAnswerList(){const l=ttAnswers(),m=ttLines();tt={l:l.map(x=>({rom:x.was||'',en:x.en||'',at:x.at||'',...(x.was===undefined?m.get(x.old):{}),th:x.old})),all:l.length+ttQueue().length};
 sheet('tt-said','Your answers',l.length?`${ttBar(l.length,tt.all)}${l.map((_,i)=>`<section class="tt-c" id="tt-${i}"></section>`).join('')}<button class="go" data-act="tt-page">Back</button>`:'<p class="lead">No answers yet.</p><button class="go" data-act="tt-page">Back</button>');l.forEach((_,i)=>ttCard(i))}

/* a correction of Claude's that the player doesn't believe */
// It leaves the reviews and becomes a question here. Undo, or a tutor who prefers Claude's version, brings it back.
function notWrong(id){return !on('tutor')&&!APP_VERSION||!S.fixes[id]?'':`<div class="nw" data-id="${esc(id)}">${ttWrong(id)}</div>`}
const ttWrong=id=>S.x['tutor.q.'+id]&&!S.x['tutor.q.'+id].gone?'<span class="hint">'+wd('Out of your reviews. It’s now a question on the Check the Thai page.','Out of your reviews.')+'</span> <button class="link" data-act="tt-was">Undo</button>':'<button class="link" data-act="tt-was">That wasn’t wrong</button>';
function ttWas(b){const box=b.closest('.nw'),id=box.dataset.id,f=S.fixes[id],off=!S.x['tutor.q.'+id]||S.x['tutor.q.'+id].gone;if(!f)return;
 S.fixes[id]={...f,gone:off?1:0,t:now()};setKeep('tutor.q.'+id,off?{said:f.said||'',th:f.th,rom:f.rom,en:f.en,why:f.why||'',a:'',gone:0}:{gone:1});box.innerHTML=ttWrong(id);
 const a=box.closest('#after');if(a&&screen==='ses'){for(const e of a.children)if(e!==box&&!e.matches('.ex'))e.hidden=off;if(off)box.insertAdjacentHTML('beforeend','<button class="go" data-act="next">Next</button>')}box.querySelector('button').focus()}
const TT_WHICH=[['said','What they said is fine','ที่พูดก็ถูกแล้ว'],['new','The new one is better','แบบใหม่ดีกว่า'],['both','Both are fine','ได้ทั้งคู่'],['ask','Not sure','ไม่แน่ใจ']];
function ttAskCard(i){const x={...tt.asks[i],...keep('tutor.q.'+tt.asks[i].id)};$('#tt-q'+i).innerHTML=`<p class="kick">Was this wrong? <span lang="th">ผิดไหม</span></p><p>They said: <b>${esc(x.said||'(not kept)')}</b></p>${ttShow({...x,say:x.why,at:'What Claude suggested instead'})}`
 +(x.a?`<p class="tt-done" role="status"><b>${two(...TT_WHICH.find(w=>w[0]===x.a).slice(1))}</b><button class="link" data-act="tt-which" data-i="${i}" data-a="">Undo <span lang="th">เลิกทำ</span></button></p>`:`<div class="row2">${TT_WHICH.map(([a,...t])=>`<button data-act="tt-which" data-i="${i}" data-a="${a}">${two(...t)}</button>`).join('')}</div>`)}
function ttWhich(b){const i=+b.dataset.i,id=tt.asks[i].id,a=b.dataset.a;if(S.fixes[id])S.fixes[id]={...S.fixes[id],gone:a==='new'?0:1,t:now()};setKeep('tutor.q.'+id,{a});ttAskCard(i);$(`#tt-q${i} button:not(.spk)`).focus({preventScroll:true})}

/* can you hear the difference? MORE.pairCheck=[{th,rom,en,wrongTh,wrongRom}]: is the voice good enough to teach tones with? */
let te=null;
const ttPairs=()=>(self.MORE?.pairCheck||[]).filter(p=>p.th&&p.wrongTh);
function ttEar(){if(silent())return sheet('tt-ear','Can you hear the difference?','<p class="lead">This needs a Thai voice, and none is working here yet.</p><button class="go" data-act="sound">Sound and voices</button><button class="soft wide" data-act="tt-page">Back</button>');
 te={l:shuffle(ttPairs()).slice(0,20).map(p=>({p,ok:Math.random()<.5})),i:0,n:0,miss:[]};ttEarCard()}
function ttEarCard(){const x=te.l[te.i];if(!x)return ttEarEnd();const t=x.ok?x.p.th:x.p.wrongTh;
 sheet('tt-ear',`Can you hear the difference? ${te.i+1} of ${te.l.length}`,`<p class="ask">Was this word said right?<br><span lang="th">ออกเสียงถูกไหม</span></p><div class="card">${spk(t,1)}<p lang="th" class="tt-th">${esc(x.p.th)}</p><p><b>${esc(x.p.rom)}</b><br>${esc(x.p.en)}</p></div><div class="opts"><button data-act="tt-heard" data-ok="1">${two('Yes, that’s right','ถูก')}</button><button data-act="tt-heard" data-ok="0">${two('No, it’s wrong','ผิด')}</button></div>`);steady();say(t)}
function ttHeard(b){const x=te.l[te.i];if((b.dataset.ok==='1')===x.ok)te.n++;else te.miss.push(`${ttPlain(x.p.rom)}, ${x.ok?'said right':`said as ${ttPlain(x.p.wrongRom)}`}`);te.i++;ttEarCard()}
function ttEarEnd(){setKeep('tutor.ear',{n:te.n,of:te.l.length,miss:te.miss,d:today()});
 sheet('tt-ear','Can you hear the difference?',`<ul class="tally"><li><strong>${te.n} of ${te.l.length}</strong> heard right</li></ul>${te.miss.length?`<h3>Not heard right</h3><ul>${te.miss.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:''}<p class="lead">Saved with your other answers.</p><button class="go" data-act="tt-page">Done</button><button class="soft wide" data-act="tt-ear">Do it again</button>`)}

/* the block of text for Claude */
// One answer a row, fields split by |. tools/checked.py explains them. What is already in the game is left out.
function ttRows(){const f=l=>l.map(x=>ttLine(x??'')).join(' | '),fixed=new Set((MORE.fixes||[]).map(x=>x.th)),in_=new Set(MORE.checked||[]),e=keep('tutor.ear'),v=S.set.voice==='claude'||!voices.length?'Claude’s voice':voices[0].name;
 return [...ttAnswers().reverse().flatMap(x=>x.a==='ok'?in_.has(x.old)?[]:[f(['FINE',x.old])]:x.a==='fix'?fixed.has(x.old)?[]:[f(['CHANGE',x.old,x.th,'',x.was,x.en,x.at,x.why])]:in_.has(x.old)||fixed.has(x.old)?[]:[f(['NOT SURE',x.old,x.was,x.en,x.at,x.why])]),
  ...ttAsks().filter(x=>x.a).map(x=>f(['CORRECTION',{said:'the player was right',new:'the correction was right',both:'both are fine',ask:'not sure'}[x.a],x.said,x.th,x.why])),
  ...(e.of?[f(['HEARING',`${e.n} of ${e.of}`,e.miss.join('; '),v,e.d])]:[])]}
function ttOut(){const l=ttRows(),n=k=>l.filter(r=>r.startsWith(k+' |')).length;
 sheet('tt-out','Send the answers to Claude',l.length?`<p class="lead">${n('FINE')} fine, ${n('CHANGE')} to change, ${n('NOT SURE')} not sure. Copy this and paste it into your chat with Claude, which will correct the game for everybody.</p><textarea id="tt-out" readonly rows="10" aria-label="The answers">${esc(['YAK RIAN: THAI CHECKED BY A TUTOR',...l,`END | ${l.length} rows`].join('\n'))}</textarea><button class="go" data-act="tt-copy-out">Copy</button><p class="hint">Copying again later is fine. Claude skips what it already has.</p><button class="soft wide" data-act="tt-page">Back</button>`
  :'<p class="lead">Nothing new to send. Every answer so far is already in the game.</p><button class="go" data-act="tt-page">Back</button>')}
async function ttCopy(b){const c=$('#tt-out');try{await navigator.clipboard.writeText(c.value);b.textContent='Copied'}catch{c.focus();c.select();toast('Copying was blocked here. The text is selected, so copy it yourself.')}}

/* lines the tutor has corrected, in what is already saved */
// data/fixes.js: MORE.fixes=[{th,rom,to,torom,en,d}]. The game's own lines are corrected in its files. Copies of them in saved progress are corrected here,
// each time progress is loaded or combined. t stays as it was: every device makes the same change, so it must not beat a newer review or a removal.
let ttNew=null;
function newerThai(){const l=self.MORE?.fixes||[];if(ttNew?.l===l&&ttNew.n===l.length&&ttNew.me===S.set.me)return ttNew.m;const m=new Map(),to=new Map(l.map(f=>[f.th,f]));
 for(const f of l){let g=f,k=0;while(to.has(g.to)&&to.get(g.to)!==f&&k++<20)g=to.get(g.to);if(!g.torom||g.to===f.th)continue; // corrected twice: straight to the last one
  const was=ttHer(f.th,f.rom||''),now=ttHer(g.to,g.torom);was.forEach(([th,r],i)=>m.set(th,[...now[i],r]));m.set(f.th,[g.to,g.torom,f.rom])}
 ttNew={l,n:l.length,me:S.set.me,m};return m}
function fixSaved(s){const m=newerThai();if(!m.size)return s;
 const bare=r=>bareRom(r).toLowerCase().replace(/[.?!…\s]+$/,''),mend=o=>{for(const [a,b] of [['th','rom'],['ex','exr']]){const n=m.get(o[a]);if(n&&(!o[b]||!n[2]||[n[1],n[2]].some(r=>bare(r)===bare(o[b]))))[o[a],o[b]]=n}return o}, walk=o=>{if(!o||typeof o!=='object')return;if(!Array.isArray(o))mend(o);for(const k in o)walk(o[k])};
 for(const k of ['mine','fixes','tutor'])for(const id in s[k])walk(s[k][id]);
 for(const k of Object.keys(s.x||{})){if(k.startsWith('tutor.a.'))continue;walk(s.x[k]);const i=k.indexOf('.'),n=i>0&&m.get(k.slice(i+1));if(n)s.x[k.slice(0,i+1)+n[0]]??={...s.x[k]}} // progress kept under a line's Thai is copied to its new spelling
 for(const o of [s.x?.['gaps.know'],s.x?.['hard.n'],s.x?.['gaps.asked']?.by,s.x?.['gaps.fast']?.w,s.x?.['gaps.read']?.w])for(const k in o||{}){const n=m.get(k);if(n)o[n[0]]??=o[k]}
 return s}

feature({id:'tutor',title:'Check the Thai',about:'A page for a Thai speaker to check the game’s lines.',sub:()=>{const n=ttAnswers().length;return n?`${n} ${n===1?'line':'lines'} checked by your tutor`:'For your tutor: is this what people really say?'},start:ttHome,
 ready(){const was=JSON.stringify(S);fixSaved(S);if(JSON.stringify(S)!==was)save()},
 act:{'tt-page':()=>ttHome(),'tt-next':ttNext,'tt-ok':b=>{const i=+b.dataset.i;ttAnswer(tt.l[i],'ok');ttCard(i);ttFocus(i)},'tt-ask':b=>{const i=+b.dataset.i;ttAnswer(tt.l[i],'ask');ttCard(i);ttFocus(i)},
  'tt-fix':b=>{const i=+b.dataset.i;ttCard(i,1);$('#tt-new'+i).focus();$('#tt-'+i).scrollIntoView({block:'nearest'})},'tt-undo':b=>{const i=+b.dataset.i;ttUndo(tt.l[i].th);ttCard(i);ttFocus(i)},'tt-back':b=>{ttCard(+b.dataset.i);ttFocus(+b.dataset.i)},'tt-save':ttSave,
  'tt-said':ttAnswerList,'tt-out':ttOut,'tt-copy-out':ttCopy,'tt-was':ttWas,'tt-which':ttWhich,'tt-ear':ttEar,'tt-heard':ttHeard}});
