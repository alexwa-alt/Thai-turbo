/* ---------- read the sign: real Bangkok signs made only of symbols you know, in the lettering signs use ---------- */
// Content: data/signs.js. How often each sign was right is kept under 'signs.' + the Thai: {ok, n, t (last seen)}.
const SIGNS_EACH=6, signs=()=>self.MORE?.signs||[], signOk=s=>[...s.th].every(knows), signLog=s=>keep('signs.'+s.th);
const newestSyms=()=>new Set(LETTERS.filter(l=>knows(l.c)).slice(-4).map(l=>l.c));
// The next lessons that open at least one more sign: {syms, more}, or null when there is nothing left to open.
function signsNext(){const got=new Set(LETTERS.filter(l=>knows(l.c)).map(l=>l.c)),shut=signs().filter(s=>!signOk(s)),syms=[];for(const l of LETTERS)if(!got.has(l.c)){got.add(l.c);syms.push(l);const more=shut.filter(s=>[...s.th].every(c=>got.has(c)));if(more.length)return {syms,more}}return null}
const signCount=(n,w)=>`${n} ${w}${n===1?'':'s'}`, signGlyph=l=>`<b class="signsym" lang="th">${glyph(l)}</b>`;
const signsMore=n=>n.syms.length===1?`Learn ${signGlyph(n.syms[0])} to read ${n.more.length} more.`:`The next ${n.syms.length} symbols open ${n.more.length} more.`;
function signsSub(){if(!self.MORE)return 'Work out signs you could see in Bangkok';const n=signs().filter(signOk).length,x=signsNext();return `${n?`You can read ${signCount(n,'sign')} now.`:'No whole signs yet.'} ${x?signsMore(x):n<signs().length?'More will open as new symbols are added.':'That’s every sign here.'}`}
// Unseen signs and ones you haven't met for a while come first, then those with your newest symbols; signs you keep getting right wait longer.
function signRound(pool){const nu=newestSyms(),rank=s=>{const g=signLog(s),days=g.t?Math.min(30,(now()-g.t)/DAY):30;return days+(keep('gaps.read').w?.[s.th]===0&&!g.n?30:0)+([...s.th].some(c=>nu.has(c))?18:0)-3*Math.min(5,g.ok||0)+Math.random()*8};
 return pool.map(s=>[rank(s),s]).sort((a,b)=>b[0]-a[0]).slice(0,SIGNS_EACH).map(x=>x[1])}
const signSize=s=>{const n=[...s.th].filter(c=>!/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(c)).length;return n>12?'xs':n>8?'sm':n>5?'md':''};
const signBoard=s=>`<div class="signview" style="background-image:url(${thumbOf(s.at)})"><div class="signboard ${s.look} ${signSize(s)}" lang="th">${esc(s.th)}</div></div>`;
const signBits=s=>`<div class="signbits ${s.th.length>8?'long':''}" role="group" aria-label="The symbols on this sign, in order">${[...s.th].map((c,i)=>{const l=LETTERS.find(l=>l.c===c);return `<button data-act="sign-sym" data-c="${c}" aria-label="Symbol ${i+1}: ${esc(l.name)}"><b lang="th">${glyph(l)}</b><small aria-live="polite"></small></button>`}).join('')}</div>`;
function signsPlay(pool,again){drill({id:'signs',title:'Read the sign',items:signRound(pool),again,
 card:s=>({ask:'What does this sign say?',body:`${signBoard(s)}<p class="hint">Say it to yourself first. Tap a symbol to hear it.</p>${signBits(s)}`,opts:[[`<b>${esc(s.rom)}</b>`,1],...s.no.map(x=>[`<b>${esc(x)}</b>`,0])]}),
 miss:()=>'<p class="note">Not that one. Tap the symbols under the sign and put the sounds together.</p>',
 after:s=>`<div class="ex">${spk(s.th)}<div>${tapLine(s)}${esc(s.en.replace(/^./,c=>c.toUpperCase()))}<br>${unsure(s)}</div></div>`,
 score:(s,first)=>{tried(first,'r');const g=signLog(s);setKeep('signs.'+s.th,{ok:(g.ok||0)+(first?1:0),n:(g.n||0)+1});say(s.th)},
 done:()=>{const x=signsNext();return x?`<p class="lead">${signsMore(x)}</p><button class="soft wide" data-act="letter-next">Learn the next symbol</button>`:''}})}
function signsStart(){const pool=signs().filter(signOk);if(pool.length)return signsPlay(pool,signsStart);const x=signsNext();
 sheet('signs','Read the sign',x?`<p class="lead">Signs here use only symbols you’ve learnt, so there’s nothing to guess at. You’re ${signCount(x.syms.length,'symbol')} away from your first one.</p><div class="card"><p class="note">${x.syms.length===1?'This one opens it':'These open it'}</p><div class="signneed">${x.syms.map(signGlyph).join('')}</div><p class="note">Each lesson takes a couple of minutes.</p></div><button class="go" data-act="letter-next">Learn the next symbol</button><button class="soft wide" data-act="practice">Back</button>`:'<p class="lead">There are no signs to read just now.</p><button class="soft wide" data-act="practice">Back</button>')}
const signsAt=p=>signs().filter(s=>s.at===p&&signOk(s));
function signsHere(p){signsPlay(signsAt(p),()=>signsHere(p))}
feature({id:'signs',title:'Read the sign',group:'Reading',sub:signsSub,start:signsStart,here:p=>{const n=signsAt(p).length;return n>2?`${n} signs here you can read`:''},startHere:signsHere,
 act:{'sign-sym':b=>{const l=LETTERS.find(l=>l.c===b.dataset.c);b.querySelector('small').textContent=l.s;b.classList.add('on');say(l.say)}}});
