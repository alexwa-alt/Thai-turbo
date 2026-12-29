/* ---------- reading practice: five short exercises behind one button, and the shrinking spaces in the stories. Content: data/script.js ---------- */
// Saved: rp.look {by:{pair:{n,w,t}}}, rp.tone {by:{step:{n,b (best),t}}}, rp.new {l:[{k:sign,d,ok}]}, rp.same.<passage> {l:[{k:moment,s:seconds,d}]}, rp.times.<chapter> {n}
// Words you can say, and can now spell out: met in the game, marked as known, or one of the everyday words
const rpMine=w=>known(w.id)||S.sort[w.id]?.v==='know'||w.id.startsWith('r_')&&S.set.lvl!=='new', rpWords=()=>RW.filter(w=>readable(w)&&rpMine(w));
const bareRom=r=>r.replace(/\{([^:]+):.\}/g,'$1'), noTone=r=>r.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// A long word is shown smaller, so it fits a phone
const longWord=th=>{const n=th.replace(HUNGS,'').length;return n>9?'rp-long rp-xl':n>5?'rp-long':''}, rpBig=th=>`<div class="glyph word ${longWord(th)}" lang="th">${esc(th)}</div>`, HUNGS=/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g;
const rpGlyph=(c,f='')=>`<b class="rp-ch ${f}" lang="th">${char(c)}</b>`;

/* 1. vowels written before their consonant */
const FRONT=/^[เแโใไ]/;
// The sounds of a word's first syllable, in the order you say them
function soundsOf(w){const m=/^(bp|dt|ng|kh|ch|[bdfghjklmnprstwy])?([bdfghjklmnprstwy])?([aeiou]+)([a-z]*)$/.exec(noTone(bareRom(w.syl[0].rom)));return m&&{first:m[1]||'',next:m[2]||'',vowel:m[3],end:m[4]}}
const frontWords=()=>rpWords().filter(w=>FRONT.test(w.th)&&soundsOf(w));
function rpFront(){const f=shuffle(frontWords()),rest=shuffle(rpWords().filter(w=>!FRONT.test(w.th)&&soundsOf(w)?.first&&w.th!==REPEAT));if(f.length<4)return rpHome();
 // Some begin with a silent อ, where the vowel really is first. One or two of those keep you reading.
 const mute=f.filter(w=>!soundsOf(w).first).slice(0,2),lead=f.filter(w=>soundsOf(w).first),ask=[...lead.slice(0,4),...mute,...rest.slice(0,2)].map(w=>({w,k:'first'})),find=lead.slice(4,7).map(w=>({w,k:'find'}));
 drill({id:'rp',title:'First sounds',items:[...shuffle(ask),...find],again:rpFront,done:rpBack,
  card:({w,k})=>{if(k==='find'){const near=x=>[...new Set(x.th)].filter(c=>w.th.includes(c)).length,no=others(lead.filter(x=>x!==w).sort((a,b)=>near(b)-near(a)).slice(0,6),x=>x.th,w,2);
    return {ask:'Which one is this word?',body:`<div class="card"><p class="ans">${esc(w.rom)}</p>${spk(w.th)}<p class="note">${esc(w.en)}</p></div>`,opts:[w,...no].map(x=>[`<b class="rp-word" lang="th">${esc(x.th)}</b>`,x===w]),one:0}}
   const s=soundsOf(w),right=s.first||s.vowel,no=[...new Set([s.first?s.vowel:'oh',s.next,s.end])].filter(x=>x&&x!==right).slice(0,2);
   return {ask:'Which sound do you say first?',body:`<div class="card">${rpBig(w.th)}</div>`,opts:[[`<b>${right}</b>`,1],...no.map(x=>[`<b>${x}</b>`,0])]}},
  miss:({k,w})=>k==='find'?'<p class="note">Not that one. Find the vowel sound first, then the consonant written after it.</p>':`<p class="note">${FRONT.test(w.th)?`${rpGlyph(w.th[0])} stands in front on paper, but the letter after it is said first.`:'Here the letters are said in the order they’re written.'}</p>`,
  after:({w})=>{const s=soundsOf(w);return `<div class="ex">${spk(w.th)}<div><b>${esc(w.rom)}</b> ${esc(w.en)}<br><small>${!FRONT.test(w.th)?'Written and said in the same order.':s.first?`${rpGlyph(w.th[0])} is written first. You say <b>${s.first}</b>, then <b>${s.vowel}</b>.`:`${rpGlyph('อ')} is silent here, so the vowel <b>${s.vowel}</b> really does come first.`}</small></div></div>`},
  score:({w})=>say(w.th)})}

/* 2. look-alikes side by side */
const symOf=c=>LETTERS.find(l=>l.c===c), lookPairs=()=>MORE.script.look.filter(p=>[...p].every(knows)), LOOKFACES=['','sans','serif'];
const lookRow=l=>`<div>${LOOKFACES.map(f=>rpGlyph(l.c,f)).join('')}<span><b>${esc(l.name)}</b>, ${esc(l.s)}<small>${esc(l.tip)}</small></span>${spk(l.say)}</div>`;
function rpLook(){const log=keep('rp.look').by||{},heat=p=>{const o=log[p]||{n:0,w:0};return Math.random()*2+(o.n?0:2)+3*o.w/(o.n||1)-Math.min(o.n,6)/4},ps=lookPairs().map(p=>[heat(p),p]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);if(!ps.length)return rpHome();
 let f=Math.random()*3|0;const items=Array.from({length:8},(_,i)=>{const p=ps[i%Math.min(8,ps.length)],two=shuffle([...p]);return {p,l:symOf(two[0]),no:symOf(two[1]),f:LOOKFACES[f++%3],k:i%2}}); // the lettering changes from one card to the next
 const label=l=>`<b>${esc(l.name)}</b><small>${esc(l.s)}</small>`;
 drill({id:'rp',title:'Look-alikes',items,again:rpLook,done:rpBack,
  card:x=>x.k?{ask:'Which one is this?',body:`<div class="card"><div class="rp-big">${rpGlyph(x.l.c,x.f)}</div></div>`,opts:[[label(x.l),1],[label(x.no),0]]}
   :{ask:`Which one is <b>${esc(x.l.name)}</b>, “${esc(x.l.s)}”?`,body:`<div class="rp-mid">${spk(x.l.say)}</div>`,opts:[[rpGlyph(x.l.c,x.f),1],[rpGlyph(x.no.c,x.f),0]]},
  miss:x=>`<p class="note">That’s <b>${esc(x.no.name)}</b>. ${esc(x.l.tip)}</p>`,
  after:x=>`<div class="rp-pair">${[...x.p].map(symOf).map(lookRow).join('')}</div>`,
  score:(x,first)=>{const by=keep('rp.look').by||{},o=by[x.p]||{n:0,w:0};setKeep('rp.look',{by:{...by,[x.p]:{n:o.n+1,w:o.w+(first?0:1)}}});say(x.l.say)}})}

/* 3. the tone, worked out from the spelling */
// Three groups of consonants: m, the middle ones; h, the ones that make a word rise; l, all the others.
const GROUP={};for(const [g,t] of [['m','กจดฎตฏบปอ'],['h','ขฉฐถผฝศษสห'],['l','คฆชซฌฑฒทธพภฟฮงญณนมยรลฬว']])for(const c of t)GROUP[c]=g;
const TMARK={'':0,'\u0e48':1,'\u0e49':2,'\u0e4a':3,'\u0e4b':4}, TNAME={m:'level',l:'low',f:'falling',h:'high',r:'rising'}, TACC={l:'\u0300',f:'\u0302',h:'\u0301',r:'\u030c',m:''}, STOPS='กขคฆจชซฎฏฐฑฒดตถทธบปพฟภศษส';
// Takes one written syllable apart. Anything unusual gives null, and the word is simply not used: a silent letter, ฤ, a double ร, an อ that only carries ย.
function spelt(th){const m=/^([เแโใไ]?)([ก-ฮ])(.*)$/.exec(th);if(!m||/[์ฤๆ]|รร/.test(th)||/^[เแโใไ]?อ[ย]/.test(th.replace(/[่-๋]/g,'')))return null;const marks=th.match(/[่-๋]/g)||[];if(marks.length>1)return null;
 const lead=m[1],s=(m[2]+m[3]).replace(/[่-๋]/g,'');let on=s[0],r=s.slice(1);const c=r[0],more=r.slice(1);
 if(/[ไใ]/.test(lead)&&c&&'งญนมรลว'.includes(c)){on+=c;r=more} // nothing but the letters said together can follow these two
 else if(on==='ห'&&'งญนมยรลว'.includes(c)&&(more||lead)){on+=c;r=more}
 else if(c&&'รลว'.includes(c)&&'กขคตปผพสทจศซ'.includes(on)&&more&&(c!=='ว'||/^[\u0e30-\u0e3a\u0e47]/.test(more)||lead)&&!(c==='ร'&&more==='์')){on+=c;r=more}
 const v=/^(ือ|ัว|ีย|ว(?=[ก-ฮ])|[ะัาำิีึืุู็]*)(.*)$/.exec(r);let vow=v[1],end=v[2];
 if(end[0]==='อ'){vow+='อ';end=end.slice(1)}if(end==='ะ'||end==='าะ'){vow+=end;end=''}
 if(end.length>1||/[^ก-ฮ]/.test(end)||!lead&&!vow)return null; // two letters at the end, or a vowel that isn't written
 if(vow==='็'&&!end)return null;
 const oe=lead==='เ'&&vow==='ิ',shortV=/ะ$/.test(vow)||/[ัิึุ็]/.test(vow)&&!oe&&!/^ัว$/.test(vow),live=end?!STOPS.includes(end):/ำ/.test(vow)||lead==='ไ'||lead==='ใ'||!shortV;
 return {lead,on,vow,end,mark:marks[0]||'',g:GROUP[on[0]],live,short:shortV}}
function toneOf(p){const {g,mark}=p,k=TMARK[mark];if(k>2)return g==='m'?k===3?'h':'r':null;if(k===1)return g==='l'?'f':'l';if(k===2)return g==='l'?'h':'f';if(p.live)return g==='h'?'r':'m';return g!=='l'?'l':p.short?'h':'f'}
// quick: เ is short here, as in เก่ง. Without a mark above it that takes a ็.
// The same syllable spelt so that it has another tone, for the voice to read. A silent ห or the other letter with the same sound does what a mark can't.
const TWO={};for(const [h,l] of ['ขคฆ','ฉชฌ','ถทธฑฒ','ผพภ','ฝฟ','สซ','หฮ','ฐท','ศซ','ษซ'].map(x=>[x[0],x.slice(1)])){TWO[h]=[h,l[0]];for(const c of l)TWO[c]??=[h,c]}
function respell(p,t){let on=p.on,k;const quiet=on.length>1&&'งญนมยรลว'.includes(on[1])&&on[0]==='ห';if(on==='ทร')on='ซ';else if(on==='สร'||on==='ศร')on='ส';else if(on==='จร')on='จ';
 const a=quiet?on[1]:on[0],tail=quiet?'':on.slice(1),hl=GROUP[a]==='m'?null:TWO[a]||['ห'+a,a],dead=!p.live;
 if(!hl)k=dead?{l:['',a],f:['้',a],h:['๊',a]}[t]:{m:['',a],l:['่',a],f:['้',a],h:['๊',a],r:['๋',a]}[t];
 else k=dead?{l:['',hl[0]],f:p.short?['่',hl[1]]:['',hl[1]],h:p.short?['',hl[1]]:['้',hl[1]]}[t]:{m:['',hl[1]],l:['่',hl[0]],f:['่',hl[1]],h:['้',hl[1]],r:['',hl[0]]}[t];
 if(!k)return null;const [mark,l]=k,v=mark?p.vow.replace('็',''):p.vow,m=/^[ัิีึืุู]/.exec(v);const w=p.lead+l+tail+(m?m[0]+mark+v.slice(1):mark+v)+p.end;return !mark&&p.quick&&!v?p.lead+l+tail+'็'+p.end:w}
const accent=r=>Object.keys(TACC).find(t=>TACC[t]&&r.normalize('NFD').includes(TACC[t]))||'m';
const withTone=(r,t)=>noTone(r).replace(/[aeiou]/,v=>v+TACC[t]).normalize('NFC');
// Words of one syllable whose spelling and romanised form agree. That check also leaves out the exceptions, such as ไหม and เขา as people say them.
let toneList=null;const toneWords=()=>toneList??=RW.filter(w=>w.syl.length===1&&!w.syl[0].hidden&&!MORE.script.skip.includes(w.th)).map(w=>({w,p:spelt(w.th)})).filter(x=>x.p&&toneOf(x.p)===accent(x.w.rom)&&withTone(x.w.rom,accent(x.w.rom))===x.w.rom.normalize('NFC')).map(x=>({...x,t:accent(x.w.rom)}));
const toneStep=({p})=>p.g==='h'?3:p.g==='l'?4:p.mark?2:1, toneCase=({p})=>p.g+p.mark+(p.mark?'':p.live?'o':p.short?'s':'d');
const TSTEPS=[null,
 {t:'The middle letters',s:'With no mark above them',say:()=>`<p class="lead">These letters are the middle group:</p>${groupRow('กจดตบปอ')}<ul class="rp-rules"><li>With no mark, the word stays <b>level</b>.</li><li>If it stops short at the end, on b, d or g or on a clipped vowel, it goes <b>low</b>.</li></ul>`},
 {t:'What the marks do',s:'Still the middle letters',say:()=>`<p class="lead">On the same middle letters, each mark always does the same thing.</p>${groupRow('กจดตบปอ')}<ul class="rp-rules">${[['\u0e48','low'],['\u0e49','falling'],['\u0e4a','high'],['\u0e4b','rising']].filter(x=>knows(x[0])).map(([c,t])=>`<li>${rpGlyph(c)} makes the word <b>${t}</b>.</li>`).join('')}</ul>`},
 {t:'The rising group',s:'Letters that lift a word',say:()=>`<p class="lead">These letters are the rising group:</p>${groupRow('ขฉฐถผฝศษสห')}<ul class="rp-rules"><li>With no mark, the word is <b>rising</b>.</li>${knows('\u0e48')?`<li>${rpGlyph('\u0e48')} makes it <b>low</b>.</li>`:''}${knows('\u0e49')?`<li>${rpGlyph('\u0e49')} makes it <b>falling</b>.</li>`:''}<li>If it stops short at the end, it’s <b>low</b>.</li>${knows('ห')?`<li>A silent ${rpGlyph('ห')} in front of another letter brings that letter into this group.</li>`:''}</ul>`},
 {t:'All the other letters',s:'The marks change their effect',say:()=>`<p class="lead">Every other consonant is in the third group:</p>${groupRow('คงชซญณทธนพฟภมยรลวฆฌฑฒฬฮ')}<ul class="rp-rules"><li>With no mark, the word stays <b>level</b>.</li>${knows('\u0e48')?`<li>${rpGlyph('\u0e48')} makes it <b>falling</b>, not low.</li>`:''}${knows('\u0e49')?`<li>${rpGlyph('\u0e49')} makes it <b>high</b>, not falling.</li>`:''}<li>If it stops on b, d or g after a long vowel, it’s <b>falling</b>. After a short vowel, or on a clipped vowel, it’s <b>high</b>.</li></ul>`}];
const groupRow=t=>`<div class="rp-group">${[...t].filter(knows).map(c=>rpGlyph(c)).join('')}</div>`;
const tonePool=n=>toneWords().filter(x=>toneStep(x)===n&&readable(x.w)&&rpMine(x.w)), toneOpen=n=>{const l=tonePool(n);return l.length>=5&&new Set(l.map(x=>x.t)).size>1};
function why({w,p,t}){const g=p.g==='m'?'is a middle letter':p.g==='h'?(p.on.length>1&&p.on[0]==='ห'?'is silent here, and puts the word in the rising group':'is in the rising group'):'is in the third group',stop=p.end?`it stops on “${{ก:'g',ข:'g',ค:'g',ฆ:'g',บ:'b',ป:'b',พ:'b',ฟ:'b',ภ:'b'}[p.end]||'d'}”`:'its vowel is clipped short';
 return `${rpGlyph(p.on[0])} ${g}. ${p.mark?`With ${rpGlyph(p.mark)} on it, the word is`:p.live?'There’s no mark and no sudden stop, so the word is':`There’s no mark, and ${stop}${p.g==='l'&&p.end?` after a ${p.short?'short':'long'} vowel`:''}, so the word is`} <b>${TNAME[t]}</b>.`}
// Written instead of spoken when there is no sound, or when you have marked this voice as getting tones wrong
const rpMute=()=>silent()||!!tnMark(tnVoice())&&!tnPass(tnVoice());
const shape=t=>self.MORE?.tones?tnCurve(t):'';
// Turns round the different cases, so one kind of word can't fill a round
function mixed(l,n){const by={};for(const x of shuffle(l))(by[toneCase(x)]??=[]).push(x);const q=shuffle(Object.values(by)),o=[];while(o.length<n&&q.some(x=>x.length))for(const a of q)if(a.length&&o.length<n)o.push(a.pop());return o}
function toneIntro(n){const s=TSTEPS[n];sheet('rp-tone',`Step ${n}: ${s.t}`,`${s.say()}<button class="go" data-act="rp-tone-go" data-n="${n}">Try some words</button><button class="soft wide" data-act="rp-tones">All four steps</button>`)}
function rpTone(n){const old=[1,2,3].filter(k=>k<n).flatMap(tonePool),items=shuffle([...mixed(tonePool(n),n>1?6:8),...(n>1?mixed(old,2):[])]).map(x=>{const all=(x.p.live?['m','l','f','h','r']:['l','f','h']).filter(t=>t!==x.t);return {...x,l:shuffle([x.t,...shuffle(all).slice(0,2)]).map(t=>({t,th:t===x.t?x.w.th:respell({...x.p,quick:x.p.lead==='เ'&&!x.p.vow&&/[^aeiou]e[^aeiou]/.test(noTone(x.w.rom))},t),rom:withTone(x.w.rom,t)}))}});
 drill({id:'rp',title:TSTEPS[n].t,items,again:()=>rpTone(n),
  card:x=>{const mute=rpMute();return {keep:1,ask:'Which of these is it?',body:`<div class="card">${rpBig(x.w.th)}</div><p class="hint">${mute?'Work it out from the spelling, then tap the right one.':'Work it out from the spelling, then play all three.'}</p>${mute?'':`<div class="rp-three">${x.l.map((o,i)=>`<button data-act="rp-hear" data-th="${esc(o.th)}" aria-label="Play number ${i+1}">${ICON_PLAY}<span>${i+1}</span></button>`).join('')}</div>`}`,
    opts:x.l.map((o,i)=>[mute?`<b>${esc(o.rom)}</b>`:`<b>${i+1}</b><small class="rp-rom" hidden>${esc(o.rom)}</small>`,o.t===x.t])}},
  miss:x=>`<p class="note">Not that one. ${x.p.mark?`Look at the mark ${rpGlyph(x.p.mark)} and at which group ${rpGlyph(x.p.on[0])} is in.`:`There’s no mark. Look at which group ${rpGlyph(x.p.on[0])} is in, and how the word ends.`}</p>`,
  after:x=>`<div class="rp-why">${shape(x.t)}<div><p>${why(x)}</p><div class="rp-said">${spk(x.w.th)}<span><b>${esc(x.w.rom)}</b> ${esc(x.w.en)}</span></div></div></div>`,
  score:x=>{document.querySelectorAll('#sheet .rp-rom').forEach(r=>r.hidden=false);say(x.w.th)},
  done:({right,of})=>{const by=keep('rp.tone').by||{},o=by[n]||{n:0,b:0};setKeep('rp.tone',{by:{...by,[n]:{n:o.n+1,b:Math.max(o.b,right/of)}}});return `${n<4&&toneOpen(n+1)?`<button class="go" data-act="rp-tone" data-n="${n+1}">Step ${n+1}: ${TSTEPS[n+1].t}</button>`:''}<button class="soft wide" data-act="rp-tones">All four steps</button>`}})}
const ICON_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
function rpTones(){const by=keep('rp.tone').by||{};sheet('rp-tones','The tone from the spelling',`<p class="lead">Thai spelling tells you the tone. Four small steps, each with words you can already say.</p><div class="rows one">${[1,2,3,4].map(n=>`<button data-act="rp-tone" data-n="${n}" ${toneOpen(n)?'':'disabled'}><strong>${n}. ${TSTEPS[n].t}</strong><small>${!toneOpen(n)?'Opens as you learn more symbols and words':by[n]?`${TSTEPS[n].s}. <i>✓ Done</i>`:TSTEPS[n].s}</small></button>`).join('')}</div><button class="soft wide" data-act="rp">Back</button>`)}

/* 4. the same passage again, up to five times. Only your own times are kept and shown */
const SAME=5;let same=null, passages=null; // same: the passage on screen {p, t (started)}
const passList=()=>passages??=MORE.chapters.flatMap(c=>{const o=[];let l=[],n=0;c.lines.forEach((x,i)=>{l.push(i);n+=wordsOf(x).length;if(n>=28){o.push({id:`${c.id}.${l[0]}`,c,l});l=[];n=0}});return o});
const passThai=p=>{const w=p.l.flatMap(i=>wordsOf(p.c.lines[i]));return w.filter(x=>[...x[0]].every(knows)).length/w.length};
const passLog=p=>(keep('rp.same.'+p.id).l||[]).slice(0,SAME);
const passNext=()=>{const l=passList().filter(p=>passThai(p)>=.8&&passLog(p).length<SAME);return l.find(p=>passLog(p).length)||l[0]};
const howLong=s=>s<90?`${s} seconds`:`${Math.floor(s/60)} min ${s%60} s`;
const passTimes=l=>`<div class="log"><table>${l.map((r,i)=>`<tr><td>Reading ${i+1}</td><td>${new Date(r.k).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</td><td><b>${howLong(r.s)}</b></td></tr>`).join('')}</table></div>`;
const passTitle=p=>`From “${esc(p.c.title)}”`;
function rpSame(id){const p=passList().find(x=>x.id===id)||passNext();same=null;if(!p)return rpHome();const l=passLog(p),old=passList().filter(x=>x!==p&&passLog(x).length);
 sheet('rp-same','The same passage again',`<p class="lead">Read a short passage in Thai, aloud or in your head. Then read the same one again, up to five times. Each time it takes less effort.</p><h3>${passTitle(p)}</h3>${l.length?passTimes(l):'<p class="hint">The clock runs quietly. You only see your time at the end, and nobody else does.</p>'}${l.length<SAME?`<button class="go" data-act="rp-same-go" data-id="${p.id}">${l.length?'Read it again':'Start reading'}</button>`:''}${old.length?`<h3>Your other passages</h3><div class="rows">${old.map(x=>`<button data-act="rp-same" data-id="${x.id}"><strong>${passTitle(x)}</strong><small>Read ${passLog(x).length} of ${SAME} times</small></button>`).join('')}</div>`:''}<button class="soft wide" data-act="rp">Back</button>`)}
const passFace=x=>[...x[0]].every(knows)?`<span lang="th">${esc(x[0])}</span>`:esc(romOf(x));
function passGo(id){const p=passList().find(x=>x.id===id);if(!p||passLog(p).length>=SAME)return rpSame(id);
 sheet('rp-read',passTitle(p),`<div class="rp-pass taps">${p.l.map(i=>{const l=p.c.lines[i];let j=-1;return `<p class="rwords">${l[0]?`<small class="rwho">${esc(l[0])}</small>`:''}${l[1].map((x,k,a)=>{j++;return Array.isArray(x)?`<span class="nb"><button class="rw" data-act="rp-word" data-i="${i}" data-j="${j}">${passFace(x)}</button>${typeof a[k+1]==='string'?a[k+1]:''}</span>`:''}).filter(Boolean).join(' ')}</p>`}).join('')}</div><p class="gl rp-gl" role="status" hidden></p><button class="go" data-act="rp-same-done">I’ve read it</button>`);same={p,t:now()}}
function passDone(){if(!same)return;const {p,t}=same,s=Math.round((now()-t)/1000),words=p.l.flatMap(i=>wordsOf(p.c.lines[i])).length;
 if(s*6<words){return toast('That was very quick. Read to the end, then tap.')}const away=same.away||s>1200;same=null;
 if(!away){setKeep('rp.same.'+p.id,{l:[...(keep('rp.same.'+p.id).l||[]),{k:now(),s,d:today()}]});reward(5);bump('drill');goalTick('drill');save();render()}
 const l=passLog(p);sheet('rp-same','The same passage again',`${away?'<p class="lead">You were away for part of that, so the time wasn’t kept.</p>':`<div class="card"><p class="ans">${howLong(s)}</p><p class="note">Reading ${l.length} of up to ${SAME}</p></div>`}${l.length>1||away&&l.length?`<h3>Your times</h3>${passTimes(l)}`:''}
 <button class="link" data-act="rp-same-en" data-id="${p.id}">Show it in English</button><div id="rpen"></div>${l.length<SAME?`<button class="go" data-act="rp-same-go" data-id="${p.id}">Read it again</button>`:`<p class="lead">That’s all five. ${passNext()?'There’s a new passage when you want one.':'More open as you learn more symbols.'}</p>${passNext()?`<button class="go" data-act="rp-same" data-id="${passNext().id}">A new passage</button>`:''}`}<button class="soft wide" data-act="rp">Back to reading practice</button>`)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&same)same.away=1});
$('#sheet').addEventListener('close',()=>{same=null});
function passWord(b){const x=same?.p.c.lines[+b.dataset.i][1][+b.dataset.j],g=$('#sheet .rp-gl');if(!x)return;b.closest('p').after(g);g.hidden=false;g.innerHTML=`<b>${esc(romOf(x))}</b> ${esc(wordMeaning(x))}`;say(x[0])}

/* 5. signs you have never met */
const newLog=()=>keep('rp.new').l||[];
const metThai=th=>!!keep('signs.'+th).n||newLog().some(r=>r.k===th)||RW.some(w=>w.th===th)||Object.values(S.mine).some(m=>m.th===th)||MORE.chapters.some(c=>(chapterDone(c)||readTimes(c)||keep('read.place').c===c.id)&&c.lines.some(l=>l[1].some(x=>x[0]===th)));
const newSigns=()=>self.MORE?.script?[...MORE.script.new,...signs()].filter(s=>signOk(s)&&!metThai(s.th)):[];
const newTally=()=>{const l=newLog().filter(r=>r.ok!==undefined),n=l.filter(r=>r.ok).length;return l.length?`So far you’ve read ${n} of ${l.length} new signs right first time.`:''};
const newMark=(th,o)=>setKeep('rp.new',{l:[...newLog().filter(r=>r.k!==th),{...newLog().find(r=>r.k===th),k:th,d:today(),...o}]});
function rpNew(){const pool=newSigns(),nu=newestSyms(),items=shuffle(pool).sort((a,b)=>[...b.th].some(c=>nu.has(c))-[...a.th].some(c=>nu.has(c))).slice(0,5);if(!items.length)return rpHome();
 drill({id:'rp',title:'New signs',items,again:rpNew,
  card:s=>{newMark(s.th,{});return {ask:'You haven’t met this one here. What does it say?',body:`${signBoard(s)}<p class="hint">You know every symbol on it.</p>`,opts:[[`<b>${esc(s.rom)}</b>`,1],...s.no.map(x=>[`<b>${esc(x)}</b>`,0])],one:s.rom.length>16}},
  miss:s=>`<p class="note">Not that one. Tap the symbols to hear them, then put the sounds together.</p>${signBits(s)}`,
  after:s=>`<div class="ex">${spk(s.th)}<div>${tapLine({...s,plain:1})}${esc(s.en.replace(/^./,c=>c.toUpperCase()))}<br>${unsure(s)}</div></div>`,
  score:(s,first)=>{newMark(s.th,{ok:first?1:0});say(s.th)},
  done:()=>`<p class="lead">${newTally()}</p>${newSigns().length?'':'<p class="hint">That was the last one for now. More open as you learn symbols.</p>'}${rpBack()}`})}

/* the sheet that holds them */
const rpBack=()=>'<button class="soft wide" data-act="rp">Back to reading practice</button>';
function rpHome(){const n=newSigns().length,p=passNext(),t=[1,2,3,4].filter(toneOpen),by=keep('rp.tone').by||{},l=lookPairs().length,row=(a,t,s,ok)=>`<button data-act="${a}" ${ok?'':'disabled'}><strong>${t}</strong><small>${s}</small></button>`,later='Opens as you learn more symbols';
 sheet('rp','Reading practice',`<p class="lead">Short exercises that turn symbols you know into words you can read.</p><div class="rows one">${[
  row('rp-front','Which sound comes first?',frontWords().length>=4?'Some vowels are written before the letter they follow':later,frontWords().length>=4),
  row('rp-look','Look-alikes',l?`${l} ${l===1?'pair':'pairs'} side by side, in three kinds of lettering`:later,l),
  row('rp-tones','The tone from the spelling',t.length?`Four small steps. ${Object.keys(by).length?`You’ve done ${Object.keys(by).length}`:'See a word, pick how it sounds'}`:later,t.length),
  row('rp-same','The same passage again',p?passLog(p).length?`You’ve read this one ${passLog(p).length} ${passLog(p).length===1?'time':'times'}`:'A few lines, up to five times':passList().some(x=>passLog(x).length)?'See your times':later,p||passList().some(x=>passLog(x).length)),
  row('rp-new','Signs you’ve never seen',n?`${n} waiting. Each is shown only once`:newLog().length?'No new ones just now. More open with new symbols':later,n)].join('')}</div>${newTally()?`<p class="hint">${newTally()}</p>`:''}<button class="soft wide" data-act="practice">Back</button>`)}
feature({id:'rp',can:()=>!!self.MORE?.script&&(frontWords().length>3||lookPairs().length>0||newSigns().length>0),title:'Reading practice',group:'Reading',about:'Vowels, look-alikes, tones, a passage and new signs.',sub:()=>self.MORE&&newSigns().length?`Look-alikes, tones, and ${newSigns().length} signs you’ve never seen`:'Vowels, look-alikes and tones from the spelling',start:rpHome,
 act:{rp:rpHome,'rp-front':rpFront,'rp-look':rpLook,'rp-tones':rpTones,'rp-tone':b=>toneIntro(+b.dataset.n),'rp-tone-go':b=>rpTone(+b.dataset.n),'rp-new':rpNew,'rp-same':b=>rpSame(b.dataset.id),'rp-same-go':b=>passGo(b.dataset.id),'rp-same-done':passDone,'rp-word':passWord,
  'rp-hear':async b=>{b.classList.add('on');await say(b.dataset.th);if(audioFailed)document.querySelectorAll('#sheet .rp-rom').forEach(r=>r.hidden=false)},
  'rp-same-en':b=>{const p=passList().find(x=>x.id===b.dataset.id);$('#rpen').innerHTML=p.l.map(i=>{const x=lineOf(p.c.lines[i]);return `<p>${esc(x.en)}<br>${unsure(x)}</p>`}).join('');b.remove()},
  'read-gaps':b=>{setS('readgap',S.set.readgap?0:1);const y=$('#body').scrollTop,h=b.closest('.rgnote');h.outerHTML=gapNote();gapPaint();$('#body').scrollTop=y;$('#sheet [data-act=read-gaps]')?.focus({preventScroll:true})}}});

/* ---------- in the stories: spaces between Thai words shrink each time you read a chapter again ---------- */
const GAPS=[1,.6,.35,.15,0], RGAP='<span class="rg"> </span>';
const readTimes=c=>keep('rp.times.'+c.id).n||(chapterDone(c)?1:0);
const gapNow=()=>S.set.readgap?1:GAPS[Math.min(rc?.n||0,GAPS.length-1)];
const gapNote=()=>!rc.n?'':`<div class="rgnote"><p class="hint">You’ve read this chapter ${rc.n===1?'once':rc.n===2?'twice':rc.n+' times'}. ${S.set.readgap?'The spaces between words are back.':rc.n<GAPS.length-1?'Real Thai has no spaces between words, so they shrink a little each time you come back.':'The spaces between words are gone, as in real Thai.'}</p><button class="link" data-act="read-gaps" role="switch" aria-checked="${!S.set.readgap}">${S.set.readgap?'Shrink the spaces':'Bring the spaces back'}</button></div>`;
// Only between two words in Thai script: romanised words always need their space.
function gapPaint(){const g=gapNow(),l=$('#sheet .rlines');if(!l)return;l.classList.toggle('tight',g===0);for(const x of l.querySelectorAll('.rg')){const both=[x.previousElementSibling,x.nextElementSibling].every(e=>e?.querySelector('[lang=th]'));x.style.fontSize=both&&g<1?g+'em':'';x.classList.toggle('none',both&&g===0)}}
// Counted once each time a chapter is opened: when it has been played to the end, when you start its questions, or when you scroll to the end after long enough to have read it
function readThrough(){if(!rc||rc.counted)return;rc.counted=1;setKeep('rp.times.'+rc.c.id,{n:readTimes(rc.c)+1})}
$('#body').addEventListener('scroll',()=>{if(screen!=='reader'||!rc||rc.counted)return;const b=$('#body');if(b.scrollTop+b.clientHeight>=b.scrollHeight-160&&now()-rc.t>rc.c.lines.flatMap(wordsOf).length*200)readThrough()},{passive:true});
