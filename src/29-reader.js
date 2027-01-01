/* ---------- stories to read: a serial in short chapters (data/chapters.js), read, heard, or both ---------- */
let rc=null, playing=0; // rc: the open chapter. playing: goes up by one each time reading aloud starts or stops, so an old run knows to give up
const isName=en=>/name\)$/.test(en), wordsOf=l=>l[1].filter(x=>Array.isArray(x));
const wordMeaning=([th,rom,en])=>en||(DICT[wkey(rom)]||[]).find(x=>x.th===th)?.en||meaning(wkey(rom),th);
const romOf=x=>isName(wordMeaning(x))?x[1].replace(/^./,c=>c.toUpperCase()):x[1]; // names get a capital on screen, or May would look like the English word
const joined=(ws,k)=>ws.map(x=>Array.isArray(x)?(k?' ':'')+x[k]:k?x:' ').join('').trim(); // k: 0 Thai, 1 romanised
const lineOf=l=>({th:joined(l[1],0),rom:joined(l[1],1),en:l[2]});
const gameWord=([th,rom])=>RW.find(w=>w.th===th&&wkey(w.rom)===wkey(rom));
const chapterDone=c=>keep('read.done')[c.id]!==undefined;
// A chapter's different words, names left out, and how many of them you've met: in the game, or in a chapter you've finished
const distinct=c=>[...new Map(c.lines.flatMap(wordsOf).map(x=>[x[0],x])).values()].filter(x=>!isName(wordMeaning(x)));
const metWord=(x,c)=>{const w=gameWord(x);return !!w&&(known(w.id)||w.id.startsWith('r_')&&gets('starters'))||Object.keys(S.mine).some(k=>!S.mine[k].gone&&S.mine[k].th===x[0])||[...MORE.chapters,...(MORE.cafeChapters||[])].some(o=>o!==c&&chapterDone(o)&&o.lines.some(l=>l[1].some(y=>y[0]===x[0])))};

// Two books: the mystery, and the notebook from the café story, one page for each episode you have reached. Each keeps its own place.
const isNote=id=>/^c_/.test(id||''), notebook=()=>(MORE.cafeChapters||[]).slice(0,notePages()), bookOf=id=>isNote(id)?notebook():MORE.chapters, placeKey=c=>isNote(c.id)?'cafe.place':'read.place';

function readList(){stopReading();rc=null;const L=MORE.chapters,at=keep('read.place'),now=L.find(c=>c.id===at.c);
 sheet('reader',reads('story')==='hear'?'Stories to hear':'Stories to read',`<p class="lead">One story in eight short chapters, easiest first. Things are going missing in a small Bangkok soi, and then coming back.</p>${now?`<button class="go" data-act="read-open" data-id="${now.id}">${at.l?'Carry on with':'Start'} chapter ${L.indexOf(now)+1}</button>`:''}<div class="rows chaps">${L.map(chapterRow).join('')}</div>${notebook().length?`<h3>Pêe Wǎan’s notebook</h3><p class="note">One page for each episode of the café story you’ve reached.</p><div class="rows chaps">${notebook().map(chapterRow).join('')}</div>`:''}<button class="soft wide" data-act="practice">Back</button>`)}
const chapterRow=(c,i)=>{const d=distinct(c);return `<button data-act="read-open" data-id="${c.id}"><b aria-hidden="true">${i+1}</b><span><strong>${esc(c.title)}</strong><small>${esc(c.tease)}</small><small>${c.lines.flatMap(wordsOf).length} words. You’ve met ${d.filter(x=>metWord(x,c)).length} of the ${d.length} different ones${chapterDone(c)?'. <i>✓ Read</i>':''}</small></span></button>`};

// How much Thai script shows depends on the reading level: none, the symbols you know picked out under a word, or whole words you can read.
const inThai=th=>reads('story')==='only'||reads('script')&&!S.set.readrom&&[...th].every(knows);
// A mark is drawn on the letter before it, so the two are coloured together, once you know both.
const picked=th=>(th.match(/[^\u0e31\u0e34-\u0e3a\u0e47-\u0e4e][\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]*/g)||[]).map(g=>[...g].every(knows)?`<b>${g}</b>`:g).join('');
const wordFace=x=>{if(inThai(x[0]))return `<span lang="th">${esc(x[0])}</span>`;const p=reads('story')==='pick'&&!S.set.readrom?picked(x[0]):'';return esc(romOf(x))+(p.includes('<b>')?`<small class="rth" lang="th" aria-hidden="true">${p}</small>`:'')};
const lineWords=(l,i)=>{let j=-1;return l[1].map((x,k,a)=>{j++;if(!Array.isArray(x))return '';const p=typeof a[k+1]==='string'?a[k+1]:'';return `<span class="nb"><button class="rw" data-act="read-word" data-i="${i}" data-j="${j}" aria-expanded="false">${wordFace(x)}</button>${p}</span>${p||!a.slice(k+1).some(Array.isArray)?' ':RGAP}`}).join('').trim()};
// Reading it aloud yourself: a small row under each line to record it and play it back beside the voice. It gives no mark
let rcAloud=0;const lineSecs=l=>Math.min(20,Math.max(6,Math.ceil(2+.5*l.rom.split(/[\s-]+/).length)));
function aloudRows(){const hid=$('#sheet .rlines.heard');if(rcAloud&&hid)$('#sheet [data-act=read-words]')?.click(); // you can't read what you can't see
 for(const li of document.querySelectorAll('#sheet .rlines li')){const l=lineOf(rc.c.lines[+li.dataset.i]);li.querySelector('.hm')?.remove();if(rcAloud)li.querySelector('.taps').insertAdjacentHTML('beforeend',hearMine(l,lineSecs(l)))}}
function readAloud(b){rcAloud=rcAloud?0:1;stopReading();b.setAttribute('aria-checked',!!rcAloud);b.textContent=aloudName();aloudRows();if(rcAloud)goLine(rc.l)}
const aloudName=()=>`Record yourself reading: ${rcAloud?'on':'off'}`;
// Two sounds never run at once: recording stops the reading, and the reading stops the recording
document.addEventListener('click',e=>{if(!rc||screen!=='reader')return;if(e.target.closest('.hm button'))stopReading();else if(e.target.closest('.play,.from'))hmDrop()},true);
function readOpen(id,l){stopReading();const L=bookOf(id),c=L.find(c=>c.id===id)||L[0],at=keep(placeKey(c));l??=at.c===c.id?at.l||0:0;rc={c,l,to:0,t:now(),n:readTimes(c)};
 const how=reads('story'),some=how!=='hear'&&c.lines.some(l=>wordsOf(l).some(x=>[...x[0]].every(knows)));
 sheet('reader',`${L.indexOf(c)+1}. ${c.title}`,`<div class="rbar"><button class="go play" data-act="read-play">Play the whole chapter</button><button class="soft from" data-act="read-from" hidden>Play from here</button></div>
 <p class="rtitle">${c.th.map(x=>esc(romOf(x))).join(' ')}</p><p class="hint">${how==='hear'?'Listen first. Then open the words, and tap any of them for its meaning.':`Tap any word for its meaning and sound.${how==='only'?'':some?' Words you can read are in Thai script.':' Words will turn into Thai script here as you learn its symbols.'}`}</p>${how==='hear'?'<button class="link" data-act="read-words" aria-expanded="false">Show the words</button>':''}${some&&how!=='only'?`<button class="link" data-act="read-script" role="switch" aria-checked="${!S.set.readrom}">Thai script: ${S.set.readrom?'off':'on'}</button>`:''}${some?gapNote():''}${hmCan()?`<button class="link" data-act="read-aloud" role="switch" aria-checked="${!!rcAloud}">${aloudName()}</button>`:''}${c.lines.every(l=>checked(lineOf(l).th))?'':'<p class="hint">The Thai in this story hasn’t been checked by a Thai speaker yet.</p>'}
 <ol class="rlines ${how==='hear'?'heard':''}">${c.lines.map((l,i)=>{const x=lineOf(l);return `<li class="${l[0]?'said':''}" data-i="${i}">${spk(x.th).replace('data-act="speak"',`data-act="read-say" data-i="${i}"`)}<div class="taps" data-th="${esc(x.th)}" data-rom="${esc(x.rom)}" data-en="${esc(x.en)}">${l[0]?`<small class="rwho">${esc(l[0])}</small>`:''}<p class="rwords">${lineWords(l,i)}</p><p class="gl" role="status" hidden></p><div class="ren whole" ${S.set.eng||gets('whole')?'':'hidden'}><button class="link" data-act="read-en" data-i="${i}">Whole line in English</button></div></div></li>`}).join('')}</ol>
 <button class="go" data-act="read-quiz">Answer ${c.q.length} questions about it</button><button class="soft wide" data-act="read-list">All chapters</button>`);
 gapPaint();aloudRows();if(l)goLine(l,1);setKeep(placeKey(c),{c:c.id,l})}
// The two buttons at the top. from: is there a marked line to carry on from?
function paintBar(from){const b=$('#sheet .play');if(!b)return;b.textContent=rc.on?'Stop':from?'Play from the start':'Play the whole chapter';$('#sheet .from').hidden=!from||!!rc.on}
const lineEl=i=>$(`#sheet .rlines li[data-i="${i}"]`);
// Marks a line as the current one and brings it into view
function goLine(i,quiet){rc.l=i;document.querySelectorAll('#sheet .rlines [aria-current]').forEach(x=>x.removeAttribute('aria-current'));const el=lineEl(i);if(!el)return;el.setAttribute('aria-current','true');paintBar(i>0);
 const b=$('#body'),r=el.getBoundingClientRect(),v=b.getBoundingClientRect(),bar=$('#sheet .rbar').offsetHeight;if(quiet||r.top<v.top+bar+8||r.bottom>v.bottom-8)b.scrollTop+=r.top-v.top-bar-(v.height-bar)*.25}
const keepPlace=()=>{if(!rc)return;const k=placeKey(rc.c),at=keep(k);if(at.c!==rc.c.id||at.l!==rc.l)setKeep(k,{c:rc.c.id,l:rc.l})};

function stopReading(){playing++;if(!rc?.on)return;rc.on=0;hush();paintBar(rc.l>0);keepPlace()}
async function playFrom(i){stopReading();const me=playing,c=rc.c,here=()=>me===playing&&screen==='reader'&&$('#sheet').open;rc.on=1;paintBar();
 for(;i<c.lines.length;i++){goLine(i);await say(lineOf(c.lines[i]).th);if(!here())return;if(audioFailed)break;await pause(350);if(!here())return}
 const all=!audioFailed;stopReading();if(all){readThrough();paintBar();$('#sheet [data-act=read-quiz]').scrollIntoView({block:'end'})}}
function readWord(b){stopReading();const i=+b.dataset.i,x=rc.c.lines[i][1][+b.dataset.j],box=b.closest('.taps'),out=box.querySelector('.gl'),was=b.getAttribute('aria-expanded')==='true';
 box.querySelectorAll('.rw').forEach(w=>w.setAttribute('aria-expanded',w===b&&!was));box.querySelector('.gx')?.remove();out.hidden=was;if(was)return;
 const k=wkey(x[1]);for(const w of box.querySelectorAll('.whole'))w.hidden=false;out.innerHTML=`<b class="w" aria-expanded="true">${reads('story')==='only'?`<span lang="th">${esc(x[0])}</span>`:esc(romOf(x))}</b> ${esc(wordMeaning(x))}`; // marked like a tapped word anywhere else, so "Practise this word" works on it
 if(!x[2]&&tapped(k,x[0]))out.insertAdjacentHTML('afterend','<p class="gx"><button class="link" data-act="keep">Practise this word</button></p>');
 goLine(i);keepPlace();say(x[0])}
function readEnglish(b){const l=lineOf(rc.c.lines[+b.dataset.i]);b.parentNode.innerHTML=`<p>${esc(l.en)}</p>${unsure(l)}`;}
function readScript(b){setS('readrom',S.set.readrom?0:1);b.setAttribute('aria-checked',!S.set.readrom);b.textContent=`Thai script: ${S.set.readrom?'off':'on'}`;document.querySelectorAll('#sheet .rw').forEach(w=>w.innerHTML=wordFace(rc.c.lines[+w.dataset.i][1][+w.dataset.j]));gapPaint()}

// The end of a chapter: what happened, then the words that were new. Words the game teaches can go into your reviews.
function readQuiz(){stopReading();readThrough();const c=rc.c,L=bookOf(c.id),n=L.indexOf(c),next=L[n+1];
 const key=c.key.split(' '),all=distinct(c),fresh5=[...key.map(k=>all.find(x=>x[0]===k)),...all.filter(x=>!key.includes(x[0])&&(gameWord(x)?.isNew||gameWord(x)&&!gets('starters')))].filter(x=>x&&!metWord(x,c)).slice(0,5);
 drill({id:'read',title:'Questions',items:c.q,card:q=>({ask:esc(q[0]),one:1,opts:[[esc(q[1]),1],...q.slice(2).map(t=>[esc(t),0])]}),miss:()=>'<p class="hint">Not that one. Have another go.</p>',
  done:({right})=>{setKeep('read.done',{[c.id]:Math.max(right,keep('read.done')[c.id]||0)});setKeep(placeKey(c),{c:(next||c).id,l:0});progress('read',c.id);
   return `${fresh5.length?`<h3>New words in this chapter</h3><div class="wlist newin">${fresh5.map(x=>{const w=gameWord(x);return `<div>${spk(x[0])}<span><b>${esc(x[1])}</b> <span lang="th">${esc(x[0])}</span><br>${esc(w?.en||wordMeaning(x))}</span>${w?`<button data-act="read-add" data-id="${w.id}">Add to my reviews</button>`:''}</div>`}).join('')}</div>`:''}${isNote(c.id)?taleStarted()?`<button class="go" data-act="story">Story: ${esc(taleVerb().replace(/^./,c=>c.toLowerCase()))}</button>`:'':next?`<button class="go" data-act="read-open" data-id="${next.id}">Next chapter: ${esc(next.title)}</button>`:'<p class="lead">That’s the end of the story. You can read any chapter again.</p>'}<button class="soft wide" data-act="read-list">All chapters</button>`}})}
function readAdd(b){const w=BY[b.dataset.id];if(!w)return;introduce(w,w.place);save();b.outerHTML='<small role="status">Added to your reviews</small>'}

// Your place follows you as you scroll, once you pause for a moment
let readT=0;$('#body').addEventListener('scroll',()=>{if(screen!=='reader'||!rc||rc.on)return;clearTimeout(readT);const was=rc;readT=setTimeout(()=>{if(screen!=='reader'||rc!==was||rc.on)return;const y=$('#sheet .rbar').getBoundingClientRect().bottom,el=[...document.querySelectorAll('#sheet .rlines li')].find(x=>x.getBoundingClientRect().bottom>y+12);if(!el)return;
 const cur=lineEl(rc.l)?.getBoundingClientRect(),v=$('#body').getBoundingClientRect();if(cur&&cur.bottom>y&&cur.top<v.bottom&&$('#sheet .rlines [aria-current]'))return; // a marked line still in view stays your place
 $('#sheet .rlines [aria-current]')?.removeAttribute('aria-current');paintBar();rc.l=+el.dataset.i;keepPlace()},400)},{passive:true});
$('#sheet').addEventListener('close',stopReading);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rc?.on)keepPlace()}); // locking the phone while it reads aloud may be the last we hear

feature({id:'read',title:'Stories to read',group:'Read',sub:()=>{if(reads('story')==='hear')return 'At your level you listen to these. Nothing to read';const n=Object.keys(keep('read.done')).filter(k=>k!=='t').length;return n?`${n} ${n===1?'chapter':'chapters'} read`:'A gentle mystery in eight short chapters'},start:readList,
 act:{'read-list':readList,'read-open':b=>readOpen(b.dataset.id),'read-play':()=>rc.on?stopReading():playFrom(0),'read-from':()=>playFrom(rc.l),'read-aloud':readAloud,'read-say':b=>{stopReading();goLine(+b.dataset.i);keepPlace();say(b.dataset.t)},'read-word':readWord,'read-en':readEnglish,'read-script':readScript,'read-words':b=>{const hid=$('#sheet .rlines').classList.toggle('heard');b.textContent=hid?'Show the words':'Hide the words';b.setAttribute('aria-expanded',!hid)},'read-quiz':readQuiz,'read-add':readAdd}});
