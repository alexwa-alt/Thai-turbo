/* ---------- changes to the older screens that can each be switched off ---------- */
// They have no start(), so they only appear under Menu, Turn activities on or off.
for(const [id,title,about] of [
 ['script','Thai script in lines','Words you can read appear in Thai, with the sound underneath for the first few times. Tap one to bring the sound back.'],
 ['listen','Listen first','In find-it games and orders, you hear the line before you see it.'],
 ['mix','New sentences in reviews','Each word comes back in a different sentence.'],
 ['nudge','Reviews before new words','Suggests a quick review when plenty are ready.'],
 ['hint','Puzzled looks','Once in a conversation, a character may look puzzled and you can ask why.']])feature({id,title,about});

// Script in lines. The word turns to Thai once every symbol in it is known. HELP meetings later the small romanised form goes.
const HELP=4, metLine=new Set();
function inScript(k,th){if(!on('script'))return '';const l=[...new Set((DICT[k]||[]).map(x=>x.th).filter(t=>th.includes(t)))];return l.length===1&&[...l[0]].every(knows)?l[0]:''}
function scriptWord(th,line){const n=S.x['script.n']??={t:0},key=th+'|'+line;if(!metLine.has(key)){metLine.add(key);if((n[th]||0)<=HELP){n[th]=(n[th]||0)+1;n.t=now()}}return n[th]<=HELP}
const wordOf=b=>b.dataset.k||b.textContent;
const bringBack=b=>{const th=b.querySelector('[lang=th]')?.textContent;if(!th||b.querySelector('small'))return;b.insertAdjacentHTML('beforeend',`<small>${esc(b.dataset.k)}</small>`);const n=S.x['script.n'];n[th]=HELP-1;n.t=now();save()};

// Listen first. The line stays hidden until asked for. shownLine remembers it while the screen is redrawn.
let shownLine='';
const listenFirst=(l,open)=>on('listen')&&gets('listen')&&!open&&!silent()&&shownLine!==l.th?`<div class="lf"><button class="link" data-act="show-line" data-th="${esc(l.th)}">Show the words</button><div hidden>${subs(l,S.set.subs!=='hard')}</div></div>`:subs(l,open||shownLine===l.th&&S.set.subs!=='hard');
EXTRA['show-line']=b=>{shownLine=b.dataset.th;b.nextElementSibling.hidden=false;b.remove()};

// Another sentence each time a word comes round. MORE.ex rows: word id|Thai|romanised|English
let EXS=null;
function company(w,k){if(!on('mix')||!self.MORE?.ex)return w;if(!EXS){EXS={};for(const r of MORE.ex.flatMap(glossRows))(EXS[r[0]]??=[]).push(r)}
 const l=[...(w.ex?[0]:[]),...(EXS[w.id]||[])],x=l[(S.cards[k]?.reps||0)%l.length];if(!x)return w;let [,ex,exr,exe]=x;if(S.set.me==='f')[ex,exr]=asShe(ex,exr);return {...w,ex,exr,exe,draft:1}}
// For a beginner, an example short enough to take in: a line from the first conversations with the word in it, if it's shorter than the word's own
let shorts=null;
function shortEx(w){const n=x=>x?x.split(' ').filter(r=>!/^kh(ráb|[âá])/.test(r)).length:99;if(!self.MORE?.begin||n(w.exr)<4||w.extra)return w;
 shorts??=Object.values(MORE.begin).flatMap(b=>b.t.flatMap(t=>[t.yes,t.no,t.q])).filter(l=>n(l.rom)>1);
 const l=shorts.filter(l=>` ${l.rom.replace(/[.,?]/g,'')} `.normalize('NFC').includes(` ${w.rom.normalize('NFC')} `)&&l.th.includes(w.th)&&n(l.rom)<n(w.exr)).sort((a,b)=>n(a.rom)-n(b.rom))[0];if(!l)return w;
 const s=/k(hâ|há)\b/.test(l.rom)?l:asHer(l);return {...w,ex:s.th,exr:s.rom,exe:l.en}}
const exBox=w=>w.ex?`<div class="ex">${spk(w.ex)}<div>${tapLine({th:w.ex,rom:w.exr,en:w.exe})}${esc(w.exe)}${w.draft?`<br>${unsure({th:w.ex,rom:w.exr,en:w.exe})}`:''}</div></div>`:'';

// Plenty waiting for review? Offered once a day, before new words.
const PLENTY=10;let wanted=null;
function nudge(p,k){if(!on('nudge')||day().nudged||due().length<PLENTY)return false;day().nudged=1;save();wanted=[p,k];
 sheet('nudge','Before the new words',`<p class="lead">${due().length} things you’ve met are ready to come back. New words stick better once those are fresh, and a round takes about three minutes.</p><button class="go" data-act="water">Review first</button><button class="soft wide" data-act="meet-anyway">New words now</button>`);return true}
EXTRA['meet-anyway']=()=>startMeet(...wanted);
