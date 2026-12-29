/* ---------- tones inside words, and close sounds. Content: data/wordtones.js and data/closesounds.js. The voice check, the drawn shapes and the way a word is drawn with no sound come from 23-tones.js ---------- */
// Saved for each word and each set: {n: times heard, ok: right first time last time}
const wtOf=k=>keep('wt.'+k), wtSee=(k,ok)=>{if(!silent())setKeep('wt.'+k,{n:(wtOf(k).n||0)+1,ok:+ok})};
const wtKey=s=>s.map(w=>w.th).join('-'), wtSets=id=>MORE.closeSounds.filter(g=>!id||g.id===id).flatMap(g=>g.sets.map(s=>({g,s,k:wtKey(s)})));
// Up to four that went wrong last time, then new ones, then whatever was heard longest ago
function wtPick(l,key,n=10){const o=x=>wtOf(key(x)),old=(a,b)=>(o(a).t||0)-(o(b).t||0),bad=l.filter(x=>o(x).n&&!o(x).ok).sort(old),fresh=shuffle(l.filter(x=>!o(x).n)),rest=l.filter(x=>o(x).ok).sort(old);
 return shuffle([...bad.slice(0,4),...fresh,...bad.slice(4),...rest].slice(0,n))}
const wtTones=rom=>rom.normalize('NFD').split('-').map(s=>({'\u0300':'l','\u0302':'f','\u0301':'h','\u030c':'r'}[s.match(/[\u0300\u0301\u0302\u030c]/)?.[0]]||'m'));
// One drawn shape for each syllable. The one that changes is picked out
const wtShapes=(rom,at)=>`<div class="wt-shapes">${wtTones(rom).map((t,i)=>`<span class="${i===at?'at':''}">${tnCurve(t)}</span>`).join('')}</div>`;
const wtRom=(rom,at)=>rom.split('-').map((s,i)=>i===at?`<u>${esc(s)}</u>`:esc(s)).join('-');
const wtSide=(w,bad)=>{const rom=bad?w.wrongRom:w.rom,t=wtTones(rom)[w.at];return `<div>${wtShapes(rom,w.at)}<b class="pickword">${wtRom(rom,w.at)}</b><span>${bad?'Wrong tone':esc(w.en)}</span><small>${tnName(t)}: ${tnDoes(t)}</small>${spk(bad?w.wrongTh:w.th)}${bad?'':unsure(w)}</div>`};
const wtReady=()=>tnPass(tnVoice())||(wtHome(),false);
// Goes once a Thai listener has heard the difference in 19 of the 20 pairs in MORE.pairCheck, on the tutor page
const wtNote=()=>{const n=keep('tutor.pairs').n;return n>=19?'':`<p class="wt-note"><b>Not checked yet.</b> ${n===undefined?'The wrong versions are spelt so that a voice reads them wrongly. A Thai listener still has to confirm that it works.':`A Thai listener heard only ${+n} of 20 of the wrong versions as they were meant, so some may mislead you here.`} If a pair sounds the same to you, it may be the voice and not your ear.</p>`};

function wtWords(){if(!wtReady())return;const items=wtPick(MORE.wordTones,w=>w.th).map(w=>({w,ok:Math.random()<.5})),heard=x=>x.ok?x.w.th:x.w.wrongTh;
 drill({id:'wt',title:'Right or wrong',items,say:heard,again:wtWords,
  card:({w,ok})=>({keep:1,ask:'Was it said right?',body:`<div class="card">${spk(ok?w.th:w.wrongTh,1)}<p class="wt-word"><b>${esc(w.rom)}</b> ${esc(w.en)}</p>${silent()?`<div class="tn-mute"><p class="note">No sound is playing, so here is the shape of what was said.</p>${wtShapes(ok?w.rom:w.wrongRom)}</div>`:''}</div>`,opts:[['Yes, said right',ok],['No, wrong tone',!ok]]}),
  miss:x=>{say(heard(x));return '<p class="note">Listen once more, then tap the other answer.</p>'},
  after:({w,ok})=>`<p class="note">${ok?'That was the right way.':`That was the wrong one: <b>${wtRom(w.wrongRom,w.at)}</b>. It should be <b>${wtRom(w.rom,w.at)}</b>.`} Play them both and listen to the ${w.at?'second':'first'} part.</p><div class="tn-vs">${wtSide(w)}${wtSide(w,1)}</div>`,
  score:({w},first)=>wtSee(w.th,first)})}
function wtClose(id){if(!wtReady())return;const l=wtSets(id);
 drill({id:'wt',title:'Which word',items:wtPick(l,x=>x.k).map(x=>({...x,w:x.s[Math.random()*x.s.length|0]})),say:x=>x.w.th,again:()=>wtClose(id),
  card:x=>({one:1,ask:'Which word did you hear?',body:`<div class="card">${spk(x.w.th,1)}<p class="note">Play it as often as you like</p>${silent()?`<p class="note">No sound is playing, so here is the word.</p><div class="rom">${esc(x.w.rom)}</div>`:''}</div>`,opts:x.s.map(w=>[silent()?esc(w.en):`<b data-th="${esc(w.th)}">${esc(w.rom)}</b><small>${esc(w.en)}</small>`,w===x.w])}),
  miss:x=>{say(x.w.th);return '<p class="note">Not that one. Listen again.</p>'},
  after:x=>`<p class="note">${esc(x.g.how)}</p>${wtSet(x.s)}`,score:(x,first)=>wtSee(x.k,first)})}
const wtSet=(s,quiet)=>`<div class="tn-vs">${s.map(w=>`<div><b class="pickword">${esc(w.rom)}</b><span>${esc(w.en)}</span>${quiet?'':spk(w.th)}${unsure(w)}</div>`).join('')}</div>`;

/* screens */
function wtHome(){const v=tnVoice(),ok=tnPass(v),r=(id,l)=>{const s=l.filter(k=>wtOf(k).n).length,w=l.filter(k=>wtOf(k).n&&!wtOf(k).ok).length;return s?`${s} of ${l.length} heard${w?`, ${w} to try again`:''}`:id};
 sheet('wt','Tones inside words',ok?`${wtNote()}<div class="rows">${tnAct('wt-words','Was it said right?',r('An everyday word, with the right tone or a wrong one',MORE.wordTones.map(w=>w.th)))}${tnAct('wt-close','Close sounds',r('Words that English ears run together',wtSets().map(x=>x.k)))}</div><h3>Look and compare</h3><div class="rows">${tnAct('wt-list','See the close sounds','What to listen for in each one')}${tnAct('tones','Hearing tones','One-syllable words, and the five shapes')}</div>`
  :`<p class="lead">${v?`This only helps if ${v.name} says every tone the way it’s written. Check that first, with ten words you already know.`:'You need a Thai voice to listen to, and none is working here.'}</p><button class="go" data-act="${tnMark(v)||!v?'tones':'tones-check'}">${tnMark(v)?'See how the check went':v?'Check the voice':'See what you can do'}</button><button class="soft wide" data-act="wt-list">Look at the close sounds</button>`)}
function wtList(){const ok=tnPass(tnVoice());sheet('wt-list','Close sounds',`<p class="lead">Each set differs in one sound. Every word is a real one.${ok?'':' You can play them once the voice has been checked.'}</p>${MORE.closeSounds.map(g=>`<details class="fe-kind"><summary>${g.title} <small>${g.sets.length} sets</small></summary><p>${esc(g.how)}</p>${ok?`<button class="soft wide" data-act="wt-close" data-id="${g.id}">Practise these</button>`:''}${g.sets.map(s=>wtSet(s,!ok)).join('')}</details>`).join('')}<button class="soft wide" data-act="wt">Back</button>`)}
feature({id:'wt',title:'Tones inside words',group:'Listening',sub:()=>tnPass(tnVoice())?'Was it said right? And b, bp or p?':'Starts with a check of the voice',start:wtHome,act:{wt:wtHome,'wt-words':wtWords,'wt-close':b=>wtClose(b.dataset.id),'wt-list':wtList}});
