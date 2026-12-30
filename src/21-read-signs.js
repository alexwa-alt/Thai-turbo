/* ---------- read the sign: real Bangkok signs made only of symbols you know, in the lettering signs use ---------- */
// Content: data/signs.js. How often each sign was right is kept under 'signs.' + the Thai: {ok, n, t (last seen)}.
const SIGNS_EACH=6, signs=()=>self.MORE?.signs||[], signOk=s=>[...s.th].every(knows), signLog=s=>keep('signs.'+s.th);
const newestSyms=()=>new Set(LETTERS.filter(l=>knows(l.c)).slice(-4).map(l=>l.c));
// The next lessons that open at least one more sign: {syms, more}, or null when there is nothing left to open.
function signsNext(){const got=new Set(LETTERS.filter(l=>knows(l.c)).map(l=>l.c)),shut=signs().filter(s=>!signOk(s)),syms=[];for(const l of LETTERS)if(!got.has(l.c)){got.add(l.c);syms.push(l);const more=shut.filter(s=>[...s.th].every(c=>got.has(c)));if(more.length)return {syms,more}}return null}
const signCount=(n,w)=>`${n} ${w}${n===1?'':'s'}`, signGlyph=l=>`<b class="signsym" lang="th">${glyph(l)}</b>`;
const signsMore=n=>n.syms.length===1?`Learn ${signGlyph(n.syms[0])} to read ${n.more.length} more.`:`The next ${n.syms.length} symbols open ${n.more.length} more.`;
function signsSub(){if(!self.MORE||reads('signs')==='hear')return reads('signs')==='hear'?'Hear a sign and say what it means. Nothing to read':'Work out signs you could see in Bangkok';const n=signs().filter(signOk).length,x=signsNext();return `${n?`You can read ${signCount(n,'sign')} now.`:'No whole signs yet.'} ${x?signsMore(x):n<signs().length?'More will open as new symbols are added.':'That’s every sign here.'}`}
// Unseen signs and ones you haven't met for a while come first, then those with your newest symbols; signs you keep getting right wait longer.
function signRound(pool){const nu=newestSyms(),rank=s=>{const g=signLog(s),days=g.t?Math.min(30,(now()-g.t)/DAY):30;return days+(keep('gaps.read').w?.[s.th]===0&&!g.n?30:0)+([...s.th].some(c=>nu.has(c))?18:0)-3*Math.min(5,g.ok||0)+Math.random()*8};
 return pool.map(s=>[rank(s),s]).sort((a,b)=>b[0]-a[0]).slice(0,SIGNS_EACH).map(x=>x[1])}
const signSize=s=>{const n=[...s.th].filter(c=>!/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(c)).length;return n>12?'xs':n>8?'sm':n>5?'md':''};
const signBoard=s=>`<div class="signview" style="background-image:url(${thumbOf(s.at)})"><div class="signboard ${s.look} ${signSize(s)}" lang="th">${esc(s.th)}</div></div>`;
const signBits=s=>`<div class="signbits ${s.th.length>8?'long':''}" role="group" aria-label="The symbols on this sign, in order">${[...s.th].map((c,i)=>{const l=LETTERS.find(l=>l.c===c);return `<button data-act="sign-sym" data-c="${c}" aria-label="Symbol ${i+1}: ${esc(l.name)}"><b lang="th">${glyph(l)}</b><small aria-live="polite"></small></button>`}).join('')}</div>`;
// What is asked depends on the reading level: hear it and say what it means, find a sound you know on it, or read it, at the top against the clock.
const signKind=s=>{const k=reads('signs');return k==='hear'||signOk(s)?k==='spot'?'read':k:'spot'};
const signSyms=s=>LETTERS.filter(l=>knows(l.c)&&s.th.includes(l.c)&&sounded(l)), soundsOff=s=>[...new Map(LETTERS.filter(l=>!s.th.includes(l.c)&&sounded(l)&&!signSyms(s).some(m=>m.s===l.s)).sort((a,b)=>knows(b.c)-knows(a.c)).map(l=>[l.s,l])).values()];
// Signs for this level, in one place or anywhere. Spotting only fills up a round when there aren't enough you can read right through.
function signPool(p){const l=signs().filter(s=>!p||s.at===p),k=reads('signs');if(k==='hear')return l;const full=l.filter(signOk);return k!=='spot'||full.length>=SIGNS_EACH?full:[...full,...l.filter(s=>!signOk(s)&&signSyms(s).length)]}
const SIGN_MS=5000;let signT=0;
function signsPlay(pool,again){const kinds=new Map(),kind=s=>kinds.get(s)||kinds.set(s,signKind(s)).get(s),pick=new Map();
 drill({id:'signs',title:reads('signs')==='hear'?'Hear the sign':'Read the sign',items:signRound(pool),again,
 card:s=>{const k=kind(s);if(k==='hear')return {ask:'What does this sign mean?',body:`${signBoard(s)}<div class="card slim">${spk(s.th)}<p class="ans">${esc(s.rom)}</p></div>`,opts:[[esc(s.en),1],...unlike(signs(),s).slice(0,2).map(x=>[esc(x.en),0])]};
  if(k==='spot'){const l=signSyms(s).at(-1);pick.set(s,l);return {ask:'Which of these sounds is on the sign?',body:`${signBoard(s)}<p class="hint">You know only part of this one so far. Look for a symbol you’ve learnt.</p>`,opts:[[`<b>${esc(l.s)}</b>`,1],...shuffle(soundsOff(s).slice(0,4)).slice(0,2).map(x=>[`<b>${esc(x.s)}</b>`,0])]}}
  return {ask:k==='clock'?'What did this sign say?':'What does this sign say?',body:`${signBoard(s)}${k==='read'?`<p class="hint">Say it to yourself first. Tap a symbol to hear it.</p>${signBits(s)}`:`<p class="hint">${k==='clock'?'You have five seconds before it goes past.':'Say it to yourself first.'}</p>`}`,opts:[[`<b>${esc(s.rom)}</b>`,1],...s.no.map(x=>[`<b>${esc(x)}</b>`,0])]}},
 say:s=>{clearTimeout(signT);const k=kind(s);if(k==='clock'){const d=dr;signT=setTimeout(()=>{if(dr===d&&d.items[d.i]===s&&!$('#after .go'))$('#sheet .signview')?.classList.add('gone')},SIGN_MS)}return k==='hear'?s.th:''},
 miss:s=>{const k=kind(s);clearTimeout(signT);$('#sheet .signview')?.classList.remove('gone');return k==='hear'?'<p class="note">Not that one. Play it again, and look at where the sign is.</p>':k==='spot'?`<p class="note">Not that one. Look for ${signGlyph(pick.get(s))} on the sign.</p>`:`<p class="note">Not that one. Tap the symbols under the sign and put the sounds together.</p>${k==='read'?'':signBits(s)}`},
 after:s=>{$('#sheet .signview')?.classList.remove('gone');return `${kind(s)==='spot'?`<p class="note">${signGlyph(pick.get(s))} makes the sound <b>${esc(pick.get(s).s)}</b>. The whole sign says:</p>`:''}<div class="ex">${spk(s.th)}<div>${tapLine(s)}${esc(s.en.replace(/^./,c=>c.toUpperCase()))}<br>${unsure(s)}</div></div>`},
 // only a sign read right through counts as one you can read
 score:(s,first)=>{const g=signLog(s),k=kind(s),whole=k!=='hear'&&k!=='spot';clearTimeout(signT);if(k!=='hear')tried(first,'r');setKeep('signs.'+s.th,whole?{ok:(g.ok||0)+(first?1:0),n:(g.n||0)+1}:{});say(s.th)},
 done:()=>{const x=reads('lessons')&&signsNext();return x?`<p class="lead">${signsMore(x)}</p><button class="soft wide" data-act="letter-next">Learn the next symbol</button>`:''}})}
function signsStart(){const pool=signPool();if(pool.length)return signsPlay(pool,signsStart);const x=signsNext();
 sheet('signs','Read the sign',x?`<p class="lead">Signs here use only symbols you’ve learnt, so there’s nothing to guess at. You’re ${signCount(x.syms.length,'symbol')} away from your first one.</p><div class="card"><p class="note">${x.syms.length===1?'This one opens it':'These open it'}</p><div class="signneed">${x.syms.map(signGlyph).join('')}</div><p class="note">Each lesson takes a couple of minutes.</p></div><button class="go" data-act="letter-next">Learn the next symbol</button><button class="soft wide" data-act="practice">Back</button>`:'<p class="lead">There are no signs to read just now.</p><button class="soft wide" data-act="practice">Back</button>')}
const signsAt=p=>signPool(p);
function signsHere(p){signsPlay(signsAt(p),()=>signsHere(p))}
feature({id:'signs',title:'Read the sign',group:'Reading',sub:signsSub,start:signsStart,here:p=>{const n=signsAt(p).length;return n>2?`${n} signs here ${reads('signs')==='hear'?'to listen to':signsAt(p).every(signOk)?'you can read':'to look at'}`:''},startHere:signsHere,
 act:{'sign-sym':b=>{const l=LETTERS.find(l=>l.c===b.dataset.c);b.querySelector('small').textContent=l.s;b.classList.add('on');say(l.say)}}});
