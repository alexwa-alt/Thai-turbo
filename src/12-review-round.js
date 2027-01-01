/* ---------- 3. watering session ---------- */
let ses=null;
const strip=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
// Two questions about the same thing in a row would give the second one away
const spread=k=>{k=[...k];for(let i=1;i<k.length;i++)if(parts(k[i])[0]===parts(k[i-1])[0]){const j=k.findIndex((x,n)=>n>i&&parts(x)[0]!==parts(k[i])[0]);if(j>0)k.splice(i,0,k.splice(j,1)[0])}return k};
function startSession(keys,title,isFresh){keys=(keys||due()).slice(0,isFresh?30:SESSION);if(!keys.length)return closeSheet();keys=spread(keys);ses={q:keys,i:0,right:0,seen:0,coins:0,title:title||'Review',again:{},fresh:isFresh};card()}
// A wrong answer must not be right as well: nothing that sounds the same as the word asked about, or shares a meaning with it.
const meanings=x=>String(x.en||'').toLowerCase().replace(/\(.*?\)/g,'').split(';').map(s=>s.trim()).filter(Boolean);
const twin=(a,b)=>!!a.th&&(a.th===b.th||!!a.rom&&a.rom===b.rom||meanings(a).some(m=>meanings(b).includes(m)));
// Wrong answers. "first" is used up before the rest of the pool, so the right answer is never the only familiar one.
const others=(pool,f,right,n=3,first=[])=>{const out=[],seen=new Set([f(right)]);for(const x of [...first,...shuffle(pool)]){if(!seen.has(f(x))&&!twin(x,right)){seen.add(f(x));out.push(x)}if(out.length===n)break}return out};
// New words are tested against each other. Reviews use any words you have met. If there are too few, the newest words come next, then words from the same place.
function rivals(w){const mates=shuffle([...new Set(ses.q.map(k=>parts(k)[0]))].map(word).filter(x=>x&&!isJob(x.id))),met=allWords().filter(x=>S.cards[x.id+'.hear']&&!isJob(x.id)),recent=shuffle([...met].sort((a,b)=>(S.intro[b.id]||0)-(S.intro[a.id]||0)).slice(0,12)),near=shuffle(allWords().filter(x=>x.isNew&&x.place===w.place&&x.set===w.set&&!isJob(x.id)));
 return ses.fresh?[...mates,...recent,...near]:[...shuffle(met),...near]}
function card(){const k=ses.q[ses.i];if(!k)return sesDone();if(!live(k)){ses.i++;return card()}
 const [id,skill]=parts(k),T=`${ses.title}: ${ses.i+1} of ${ses.q.length}`;ses.tries=0;
 const opts=(list,f,ok)=>`<div class="opts">${shuffle([ok,...list]).map(x=>`<button data-act="pick" data-ok="${x===ok?1:0}">${f(x)}</button>`).join('')}</div><div id="after"></div>`;
 if(SKILLS[skill])return SKILLS[skill].card(id,T,opts);
 if(SYM.has(skill))return symCard(LETTERS.find(x=>x.c===id),skill,T,opts);
 if(skill==='fix'){const f=S.fixes[id];return sheet('ses',T,`<p class="ask">Last time this came out a bit unnatural. How would you say it now?</p><div class="card"><p class="ans">${esc(f.en)}</p></div>${sayBox()}<button class="go" data-act="reveal-say">Show a natural version</button><div id="after" hidden><div class="ex">${spk(f.th)}<div>${tapLine(f)}<span lang="th">${esc(f.th)}</span><br>${esc(f.why)}</div></div>${hearMine(f)}${grades()}${notWrong(id)}${flagBtn('A correction after a chat',`${f.said||''}\n→ ${flagLine(f)}\n${f.why||''}`)}</div>`)}
 const w=company(word(id),k);
 if(skill==='hear'){const silent=!canSpeak()||audioFailed;sheet('ses',T,`<p class="ask">What does this mean?</p><div class="card">${spk(w.th,1)}<div class="rom" ${silent?'':'hidden'} id="peek">${hy(w)}</div>${silent?'':'<button class="soft" data-act="peek">Show the word</button>'}</div>${opts(others(allWords(),x=>x.en,w,3,rivals(w)),x=>esc(x.en),w)}`);if(!silent)say(w.th);return}
 if(skill==='back')return sheet('ses',T,`<p class="ask">Which one means this?</p><div class="card"><p class="ans">${esc(w.en)}</p></div>${opts(others(allWords(),x=>x.rom,w,3,rivals(w)),x=>`<span class="pickword">${hy(x)}</span>`,w)}`);
 if(skill==='fit'){const g=linksOf(id).filter(g=>knownIn(g).length>1)[0];if(!g){ses.i++;return card()}return sheet('ses',T,`<p class="ask">Which word fits?</p><div class="card"><p class="ans">${esc(g.m.find(x=>x.id===id).cue)}</p></div>${opts(knownIn(g).filter(x=>x.id!==id).map(x=>BY[x.id]),x=>`<span class="pickword">${hy(x)}</span>`,w)}`)}
 if(skill==='read'||skill==='lword'){return sheet('ses',T,`<p class="ask">${skill==='lword'?'You can read this whole word now. What does it say?':'How do you say this?'}</p><div class="card"><div class="glyph word ${longWord(w.th)} ${S.set.signs?'sans':''}" lang="th">${esc(w.th)}</div></div>${opts(others(RW.filter(x=>x.syl.length===w.syl.length),x=>x.rom,w),x=>`<b>${esc(x.rom)}</b>`,w)}`)}
 const whole=gets('sentence')&&w.exe&&!w.mine;sheet('ses',T,`<p class="ask">${whole?'Say the whole sentence in Thai, out loud.':'Say this in Thai, out loud.'}</p><div class="card"><p class="ans">${esc(whole?w.exe:w.en)}</p>${whole?`<p class="note">It uses the word for: ${esc(w.en)}</p>`:gapLine(w)}</div>${gets('hearFirst')?'<button class="soft wide" data-act="hear-first">Hear it first</button>':''}${sayBox()}<button class="go" data-act="reveal-say">Show the answer</button><div id="after" hidden><p id="match" role="status"></p><div class="ex">${spk(w.th)}<div><span class="rom sm">${hy(w)}</span>${w.cl?`<br>Count with ${esc(w.cl)}`:''}</div></div>${exBox(w)}${hearMine({th:whole?w.ex:w.th})}${grades()}</div>`)}
const sayBox=()=>`<div class="say"><input id="try" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Speak, or type it if you like" aria-label="Your answer">${micBtn('try')}</div>`;
const grades=()=>`<p class="hint">How did that go?</p><div class="row3"><button data-act="grade" data-r="1">Missed it</button><button data-act="grade" data-r="2">Nearly</button><button data-act="grade" data-r="3">Got it</button></div>`;
// At the top level the answer is the whole sentence that was asked for, not the word alone.
function sayWhole(id,skill){if(skill!=='say'||!gets('sentence'))return null;const w=company(word(id),ses.q[ses.i]);return w.exe&&!w.mine?{th:w.ex,rom:w.exr}:null}
function revealSay(){stopMic();const [id,skill]=parts(ses.q[ses.i]),v=$('#try').value.trim();$('[data-act=reveal-say]').hidden=true;$('#after').hidden=false;
 const o=SKILLS[skill]?SKILLS[skill].item(id):skill==='fix'?S.fixes[id]:sayWhole(id,skill)||word(id);if(skill==='say'&&v){const bare=x=>x.replace(/[\s.,?!…]/g,''),w=x=>' '+x.split(/[\s.,?!…-]+/).filter(Boolean).map(strip).join(' ')+' ',hit=bare(v).includes(bare(o.th))||w(v).includes(w(o.rom))||strip(v)===strip(o.rom);$('#match').textContent=hit?'That matches. Check your tone against the audio.':`I got “${v}”. Compare it with the audio.`}
 say(o.th)}
function pick(b){const ok=b.dataset.ok==='1',k=ses.q[ses.i],[id,skill]=parts(k);
 if(!ok){ses.tries++;b.disabled=true;b.classList.add('no');if(SYM.has(skill))$('#after').innerHTML=`<p class="note">${esc(LETTERS.find(l=>l.c===id).tip)}</p>`;if(skill==='read'||skill==='lword')$('#after').innerHTML=breakdown(word(id));if(SKILLS[skill]?.miss)$('#after').innerHTML=SKILLS[skill].miss(id);return showAfter()}
 b.classList.add('yes');document.querySelectorAll('.opts button').forEach(x=>x.disabled=true);
 const l=SYM.has(skill)&&LETTERS.find(l=>l.c===id),w=l?null:SKILLS[skill]?.word?.(id)||word(id);if(l)say(l.say);else if(skill==='read'||PSEUDO.has(skill))say(w.th);
 if($('#peek')){$('#peek').hidden=false;$('[data-act=peek]')?.remove()}
 $('#after').innerHTML=(l?symNote(l):skill==='hear'?exBox(company(w,k)):SKILLS[skill]?SKILLS[skill].after?.(id)||'':skill==='read'||skill==='lword'?`<p class="note"><b>${esc(w.rom)}</b> means ${esc(w.en)}.</p>`:skill==='fit'?`<p class="note">${esc(linksOf(id).filter(g=>knownIn(g).length>1)[0].note)}</p>${cmpRows(knownIn(linksOf(id).filter(g=>knownIn(g).length>1)[0]),id)}`:'')+'<button class="go" data-act="next">Next</button>';$('[data-act=next]').focus();
 score(k,ses.tries?R.Again:R.Good)}
const breakdown=w=>`<div class="bits">${[...w.th].map(c=>LETTERS.find(l=>l.c===c)).map(l=>`<span><b>${glyph(l)}</b>${esc(l.s)}</span>`).join('')}</div>`;
// "back" and "fit" have no schedule of their own: a miss makes the word come round sooner, and it doesn't count towards watering.
const PSEUDO=new Set(['back','fit','lword','plain','plainb']);
// self: you marked yourself. Those pay for having a go, whatever you say, so there is nothing to gain by being kind to yourself.
function score(k,r,self){const [id,s]=parts(k);if(!ses.again[k])triedCard(k,r>=R.Good);if(!PSEUDO.has(s))grade(k,r);else if(r<R.Good&&s!=='lword'&&!id.startsWith('~'))grade(id+(isJob(id)?'.job':'.hear'),r);ses.seen++;if(SYM.has(s))climb(id,s,r>=R.Good);
 if(self?!ses.again[k]:r>=R.Good){const c=ses.les?1:{lwrite:4,say:3}[s]||2;ses.coins+=c;reward(c)}
 if(r>=R.Good){ses.right++;if(s==='letter'&&!ses.les){const was=knows(id);addOk(id);if(!was&&knows(id))S.gr[id].first=today();if(!was&&knows(id))progress('letter')}}
 else if(!ses.again[k]){ses.again[k]=1;ses.q.push(k)}
 if(!PSEUDO.has(s)&&!ses.les){bump('rev');progress('water')}save()}
function sesDone(){const s=ses;if(s.les)return letterDone();save();render();sheet('done',s.title==='Review'?'Review finished':'Check finished',`<ul class="tally"><li><strong>${s.right}</strong> right first time or recalled</li><li><strong>${s.coins}</strong> coins earned</li></ul><p class="lead">${gentle()&&s.title==='Review'&&due().length&&reviewedEnough()?'That’s enough for today. The rest will keep until tomorrow, and new words will do you more good now.':due().length?due().length>SESSION?'More are ready whenever you are. There’s no rush, and a round a day is plenty.':`${due().length} more ${due().length===1?"is":"are"} due.`:'Words you missed will come back sooner; easy ones will wait longer.'}</p>${s.then?`<button class="go" data-act="${s.easy?'easy-go':'talk-now'}" ${s.easy?'data-ready="1" data-asked="1" ':''}data-id="${s.then}">Start the conversation</button>`:`${due().length&&!(gentle()&&reviewedEnough())?'<button class="soft wide" data-act="water">Keep reviewing</button>':''}${qFoot()}`}`)}

EXTRA['hear-first']=b=>{const w=word(parts(ses.q[ses.i])[0]);b.outerHTML=`<div class="ex">${spk(w.th)}<div><span class="rom sm">${hy(w)}</span><br><span class="hint">Listen, look away, then say it.</span></div></div>`;say(w.th)};
