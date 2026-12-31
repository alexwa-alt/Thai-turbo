/* ---------- say-it-first lessons: you're asked for a line, have time to say it, then hear it twice ---------- */
// Content and the order of turns come from data/lessons.js, which tools/lesson-audio.py helps to make.
// Saved: keep('lessons.at') {by:{lesson:turn}}, where to carry on. keep('lessons.done') {by:{lesson:times}}. keep('lessons.lock') {a:'yes'|'no',d}, whether the sound file went on with the phone locked.
let le=null, leFile=null; // le: the lesson being spoken. leFile: the <audio> of a finished sound file
const lePay=15, leAt=n=>keep('lessons.at').by?.[n]||0, leDone=n=>keep('lessons.done').by?.[n]||0;
const lePut=(k,n,v)=>setKeep(k,{by:{...keep(k).by,[n]:v}}), leName=n=>`Lesson ${n}: ${MORE.lessons[n-1].t}`;
// The turns of a lesson. A line's first turn is heard before it's asked for. "2.9" is the ninth line of lesson 2, back again.
function leTurns(n){const seen=new Set();return MORE.lessonPlan[n-1].split(' ').map(x=>{const [l,i]=x.includes('.')?x.split('.'):[n,x],[ask,line]=MORE.lessons[l-1].l[i-1],fresh=!x.includes('.')&&!seen.has(x);seen.add(x);return {ask,line,fresh}})}
const leNext=()=>{const l=MORE.lessons.map((x,i)=>i+1);return l.find(n=>leAt(n))||l.find(n=>!leDone(n))||l.sort((a,b)=>leDone(a)-leDone(b))[0]};
const leScreen=()=>keep('lessons.lock').a==='no'?'Lessons need the screen on. On your phone, the sound stopped when the screen locked.':'Keep the screen on. Phones usually stop the voice when the screen locks.';
function leStart(){const nx=leNext();
 sheet('lessons','Say-it-first lessons',`<p class="lead">For walking, about twelve minutes each. You’re asked for something in English and have time to say it in Thai. Then you hear it twice. Each line comes back later, after longer and longer gaps.</p><button class="go" data-act="lessons-open" data-n="${nx}">${leAt(nx)?'Carry on with':'Open'} lesson ${nx}</button><p class="hint">${leScreen()}</p><h3>All lessons</h3><div class="rows">${MORE.lessons.map((x,i)=>{const n=i+1,d=leDone(n);return `<button data-act="lessons-open" data-n="${n}"><strong>${n}. ${esc(x.t)}</strong><small>${leAt(n)?`Stopped at ${leAt(n)+1} of ${leTurns(n).length}`:d?`Done ${d===1?'once':d===2?'twice':d+' times'}`:esc(x.s)}</small></button>`}).join('')}</div>`)}
function leOpen(n){const x=MORE.lessons[n-1],at=leAt(n),f=!APP_VERSION&&MORE.lessonFile?.[n]; // the trial recording may not be used in anything sold
 sheet('lesson-in',leName(n),`<p class="lead">${esc(x.s)}.</p>${canSpeak()?'':'<p class="hint">There’s no Thai voice here yet, so you’ll read the answers. You can choose a voice in the Menu, under Sound and voices.</p>'}
 <button class="go" data-act="lessons-go" data-n="${n}">${at?`Carry on from ${at+1} of ${leTurns(n).length}`:'Start'}</button>${at?`<button class="soft wide" data-act="lessons-go" data-n="${n}" data-from="0">Start from the beginning</button>`:''}
 <p class="hint">${leScreen()} Your answer is fine with or without ${me().end} at the end.</p>
 ${f?`<section class="lefile"><h3>Try it with the phone locked</h3><p>This is the same lesson as one sound file. Start it, lock your phone and see if it keeps playing.</p>${f.trial?'<p class="note">This lesson uses a computer voice as a trial. Don’t copy its tones.</p>':''}${f.trial&&S.set.me==='f'?'<p class="hint">It speaks the way a man would, with khráb.</p>':''}<div id="lesound"><button class="soft wide" data-act="lessons-file" data-n="${n}">Get the sound file and play it (${f.mb} MB)</button></div><div id="leask">${leSaid()}</div></section>`:''}
 <details class="lelines"><summary>See the lines first</summary><div class="wlist">${x.l.map(([,l])=>{const m=mineLine(l);return `<div>${spk(m.th)}<span><b>${esc(m.rom)}</b><br>${esc(m.en)} ${mineUnsure(l)}</span></div>`}).join('')}</div></details><button class="soft wide" data-act="lessons-list">All lessons</button>`)}

/* the lesson, spoken line by line */
const leGap=l=>1+.32*l.rom.split(/[\s-]+/).length; // time to think and say it: longer for a longer line
function leGo(n,from){const q=leTurns(n);le={n,q,i:Math.min(from??leAt(n),q.length-1),run:0,on:false};
 sheet('lesson',leName(n),`<div id="lecard"></div><div class="row3 lebtns"><button data-act="lessons-back">Back one</button><button data-act="lessons-pause" id="lepause">Pause</button><button data-act="lessons-again">Repeat</button></div><button class="soft wide" data-act="lessons-stop">Stop for now</button><p class="hint">${leScreen()} Your place is kept.</p>`);leRun()}
function leCard(t,open){const c=$('#lecard'),l=mineLine(t.line);if(!c)return;
 c.innerHTML=`<p class="kick center">${le.i+1} of ${le.q.length}${t.fresh?' · New':''}</p><div class="card"><p class="ans">${esc(t.fresh?l.en:t.ask)}</p><p class="note" id="lesay">${t.fresh?open?'Now you say it.':'Listen.':open?esc(l.en):'Say it in Thai.'}</p>${open?`<div class="lines">${spk(l.th)}${tapLine(l)}</div>${mineUnsure(t.line)}`:''}</div>`}
const leBtn=()=>{const b=$('#lepause');if(b)b.textContent=le.on?'Pause':'Carry on'};
async function leLock(m){try{const l=await navigator.wakeLock?.request('screen');le===m&&m.on?m.lock=l:l?.release()}catch{}}
function leHalt(){const m=le;if(!m)return;m.on=false;m.run++;m.lock?.release?.().catch?.(()=>{});m.lock=null;hush()}
async function leRun(){const m=le,run=++m.run;m.on=true;leBtn();leLock(m); // the first words must follow the tap at once, so nothing is waited for here
 const here=()=>le===m&&m.on&&m.run===run&&screen==='lesson'&&$('#sheet').open, rest=async s=>{await waitFor(s);return here()}, voice=async t=>{await sayOn(t);if(silent())await waitFor(2);return here()};
 for(;m.i<m.q.length;m.i++){const t=m.q[m.i],l=mineLine(t.line);lePut('lessons.at',m.n,m.i);leCard(t,0);
  if(await sayEn(t.fresh?l.en:t.ask)===false&&here())await waitFor(1.5);if(!here())return;
  if(!await rest(t.fresh?.5:leGap(l)))return;leCard(t,1);if(!await voice(l.th)||!await rest(t.fresh?leGap(l):.7)||!await voice(l.th)||!await rest(.9))return}
 const n=m.n;leHalt();le=null;leFinish(n);
 sheet('done','Lesson finished',`<p class="lead">${leName(n)} is done. Some of its lines will come back in later lessons.</p><ul class="tally"><li><strong>${MORE.lessons[n-1].l.length}</strong> lines</li><li><strong>${lePay}</strong> coins earned</li></ul>${n<MORE.lessons.length?`<button class="go" data-act="lessons-open" data-n="${n+1}">Next: ${esc(MORE.lessons[n].t.toLowerCase())}</button>`:''}<button class="soft wide" data-act="lessons-list">All lessons</button><button class="soft wide" data-act="close">Finish</button>`)}
function leFinish(n){lePut('lessons.at',n,0);lePut('lessons.done',n,leDone(n)+1);reward(lePay);bump('drill');goalTick('lessons');save();render()}
function lePause(){leHalt();leBtn();const s=$('#lesay');if(s)s.textContent='Paused.'}
const leMove=d=>{leHalt();le.i=Math.max(0,le.i+d);leRun()};
// Listening to one word of the answer stops the lesson until you carry on, so two voices never speak at once.
$('#sheet').addEventListener('click',e=>{if(le?.on&&e.target.closest('#lecard button'))lePause()},true);
$('#sheet').addEventListener('close',()=>{if(le){leHalt();le=null}leQuiet()});
// Leaving the page stops the voice on most phones. The lesson waits, so nothing goes by unheard.
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(le?.on)lePause();if(leFile&&!leFile.paused)leFile.was=1}else if(leFile?.was)leAsk()});

/* one finished sound file, which a locked phone may go on playing */
function leQuiet(){if(!leFile)return;leFile.pause();leFile=null;try{navigator.mediaSession.metadata=null;for(const k of ['play','pause','seekbackward','seekforward'])navigator.mediaSession.setActionHandler(k,null)}catch{}}
new MutationObserver(()=>{if(leFile&&!leFile.isConnected)leQuiet()}).observe($('#body'),{childList:true});
function leFetch(n){leQuiet();hush();const a=leFile=document.createElement('audio'),box=$('#lesound'),url=`snd/lesson-${n}.mp3`,tell=t=>{const s=$('#lestate');if(s&&leFile===a)s.textContent=t};
 a.controls=true;a.preload='auto';a.setAttribute('aria-label',leName(n));box.innerHTML='<p class="hint" id="lestate" role="status">Fetching it…</p>';box.prepend(a);
 const go=()=>a.play().catch(e=>{if(e.name==='NotAllowedError')tell('It’s ready. Press play.')});
 a.onplaying=()=>{tell('Playing. You can lock your phone now.');leMedia(a,n)};
 a.onpause=()=>{if(!a.ended)tell('Stopped. Press play to go on.')};
 // Some phones won't play a file the server can't send in parts. Then the whole file is fetched first.
 a.onerror=async()=>{if(leFile!==a)return;try{if(a.whole)throw 0;a.whole=1;tell('Fetching it…');const r=await fetch(url);if(!r.ok)throw 0;const b=await r.blob();if(leFile!==a)return;a.src=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));go()}
  catch{if(leFile!==a)return;leQuiet();box.innerHTML=`<p class="err" role="alert">The sound file didn’t load. Check your connection and try again.</p><button class="soft wide" data-act="lessons-file" data-n="${n}">Try again</button>`}};
 a.onended=()=>{tell('That’s the end of the lesson.');let s=0;for(let i=0;i<a.played.length;i++)s+=a.played.end(i)-a.played.start(i);if(s>a.duration*.8)leFinish(n);leAsk()};
 a.src=url;go();a.focus({preventScroll:true})}
function leMedia(a,n){const m=navigator.mediaSession;if(!m)return;try{m.metadata=new MediaMetadata({title:leName(n),artist:'Yak Rian',album:'Say-it-first lessons'});const by=d=>{if(a.seekable.length&&a.seekable.end(0)>1)a.currentTime=Math.max(0,Math.min(a.seekable.end(0),a.currentTime+d))}; // if the server can't send the file in parts, moving would start it again
 
 for(const [k,f] of [['play',()=>a.play()],['pause',()=>a.pause()],['seekbackward',e=>by(-(e?.seekOffset||10))],['seekforward',e=>by(e?.seekOffset||10)]])m.setActionHandler(k,f)}catch{}}
const leSaid=()=>({yes:'<p class="hint" role="status">You said this lesson kept playing with the screen locked. The other lessons have no sound file yet, so they need the screen on.</p>',no:'<p class="hint" role="status">Lessons need the screen on. On your phone, the sound stopped when the screen locked.</p>'}[keep('lessons.lock').a]||'');
function leAsk(){const b=$('#leask');if(b&&!b.querySelector('button')){b.innerHTML='<p class="ask" role="status">Did it keep playing with the screen locked?</p><div class="row2"><button data-act="lessons-lock" data-v="yes">Yes</button><button data-act="lessons-lock" data-v="no">No</button></div>';b.scrollIntoView({block:'nearest'})}}
function leLocked(b){setKeep('lessons.lock',{a:b.dataset.v,d:today()});if(leFile)leFile.was=0;$('#leask').innerHTML=leSaid();$('#body').focus({preventScroll:true})}

feature({id:'lessons',title:'Say-it-first lessons',group:'Speak',sub:()=>{const n=Object.values(keep('lessons.done').by||{}).filter(Boolean).length;return n?`${n} of 10 lessons done`:'Lessons for a walk: say it in Thai, then hear it'},start:leStart,
 act:{'lessons-list':leStart,'lessons-open':b=>leOpen(+b.dataset.n),'lessons-go':b=>{leQuiet();leGo(+b.dataset.n,b.dataset.from===undefined?undefined:+b.dataset.from)},'lessons-pause':()=>le.on?lePause():leRun(),'lessons-back':()=>leMove(-1),'lessons-again':()=>leMove(0),'lessons-stop':()=>{const n=le.n;leHalt();le=null;leOpen(n)},'lessons-file':b=>leFetch(+b.dataset.n),'lessons-lock':leLocked}});
