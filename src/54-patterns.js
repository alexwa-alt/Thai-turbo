/* ---------- how sentences work: one sentence pattern at a time. Meet it, spot it, see the rule, then swap other words in ---------- */
// The patterns are in data/patterns.js. Saved: keep('pat.done') {by:{id:when}}, and one review card each, S.cards[id+'.pat']. keep('pat.wait') {n}: easy chats since the last new one.
const patOf=id=>MORE.patterns.find(p=>p.id===id), patDone=id=>!!keep('pat.done').by?.[id];
const patFill=(p,x)=>({th:p.th.replace('…',x.th),rom:p.rom.replace('…',x.rom),en:x.en}), patSwaps=p=>glossRows(p.swap).map(([th,rom,en])=>({th,rom,en}));
const patShow=p=>`<b class="pat">${esc(asHer(p).rom)}</b>`, patLine=(l,by=l)=>`<div class="ex">${spk(l.th)}<div>${tapLine(l)}${esc(l.en)}<br>${unsure(by)}</div></div>`;
let pt=null;
// At levels 3 and up you may know it already: three questions, and three right first time means it's done.
function patCheck(id){const p=patOf(id),sw=shuffle(patSwaps(p));pt=id;const near=shuffle(MORE.patterns.filter(q=>q.id!==id&&Math.abs(q.lv-p.lv)<2));
 drill({id:'pat',title:'Quick check',items:sw.slice(0,3),card:(x,i)=>{const q=near[i%near.length],o=patSwaps(q)[i];return {ask:'Which one means this?',body:`<div class="card"><p class="ans">${esc(x.en)}</p></div>`,one:1,opts:[[patFill(p,x),1],[patFill(p,sw[i+3]),0],[patFill(q,o),0]].map(([l,k])=>[`<b class="ez-w">${esc(asHer(l).rom)}</b>`,k])}},
  miss:()=>'<p class="note">That one means something else. Tap another.</p>',after:x=>patLine(asHer(patFill(p,x)),patFill(p,x)),
  done:({right})=>{const knew=right===3;if(knew)patKeep(id);setKeep('pat.wait',{n:0});return knew?`<p class="lead">You know this one already, so there’s nothing to learn here. It will turn up in your reviews now and then.</p><div class="card">${patShow(p)}</div>${taleStarted()?qFoot():''}`:`<p class="lead">Here’s how it works, in two minutes.</p><button class="go" data-act="pat-meet" data-id="${id}">See how it works</button>`}})}
const patKeep=id=>{setKeep('pat.done',{by:{...keep('pat.done').by,[id]:keep('pat.done').by?.[id]||now()}});S.cards[id+'.pat']??=fresh(now()+DAY);save()};
function patOpen(id,meet){if(!meet&&gets('check')&&!patDone(id))return patCheck(id);const p=patOf(id),l=asHer(p.ex[0]);pt=id;sheet('pat','How sentences work',`<p class="lead">You can say a lot with one short pattern. Here’s a line that uses it.</p>${patLine(l,p.ex[0])}<button class="go" data-act="pat-run">See how it works</button><button class="soft wide" data-act="close">Later</button>`);say(l.th)}
// The questions: which part is always there, what it does, then four words to swap in
function patRun(){const p=patOf(pt),oth=MORE.patterns.filter(x=>x.id!==pt),ex=p.ex.map(asHer),sw=shuffle(patSwaps(p)),plain=s=>s.replace(/[.?!,]/g,''),keys=new Set(p.key.split(/[ …]+/));
 // a word from each of the first two lines that isn't part of the pattern
 const odd=[...new Set(ex.map(l=>plain(l.rom).split(' ').find(w=>!keys.has(w)&&!/^(khráb|khâ|khá|phǒm|chǎn)$/.test(w))))].filter(Boolean).slice(0,2);
 drill({id:'pat',title:'How sentences work',items:[{k:'spot'},{k:'what'},...sw.slice(0,4).map(x=>({k:'swap',x}))],
  card:q=>q.k==='spot'?{ask:'Which part is in all three?',body:ex.map((l,i)=>patLine(l,p.ex[i])).join(''),opts:[[`<b class="ez-w">${esc(p.key)}</b>`,1],...odd.map(w=>[`<b class="ez-w">${esc(w)}</b>`,0])]}
   :q.k==='what'?{ask:'What does it do?',body:`<div class="card">${patShow(p)}</div>`,opts:[[esc(p.what),1],...shuffle(oth).slice(0,2).map(x=>[esc(x.what),0])],one:1}
   :{ask:'Finish the sentence',body:`<div class="card">${patShow(p)}<p class="ans">${esc(q.x.en)}</p></div>`,opts:[[`<b class="ez-w">${esc(asHer(q.x).rom)}</b>`,1],...shuffle(sw.filter(y=>y!==q.x)).slice(0,2).map(y=>[`<b class="ez-w">${esc(asHer(y).rom)}</b>`,0])],one:sw.some(y=>y.rom.length>14)},
  miss:q=>`<p class="note">${q.k==='spot'?'That’s in one of them. Look for the part that never changes.':q.k==='what'?'Look at the three meanings again: what do they share?':'That one means something else. Tap another.'}</p>`,
  after:q=>q.k==='spot'?'':q.k==='what'?`<p class="note"><b>${esc(p.rule)}</b></p>`:(l=>`${patLine(asHer(l),l)}<p class="hint">Say the whole line aloud before you go on.</p>`)(patFill(p,q.x)),
  say:q=>q.k==='spot'?ex[1].th:'',
  done:()=>{const first=!patDone(p.id);patKeep(p.id);setKeep('pat.wait',{n:0});
   return `<div class="card">${patShow(p)}<p class="note">${esc(p.rule)}</p></div>${first?'<p class="hint">It will come back in your reviews, mixed in with the others.</p>':''}${firstOn()||taleStarted()?qFoot():''}`},
  again:patRun})}
// Offered after an easy chat that used it. Not twice in a row, and the harder ones wait until the ones for your level are done.
function patOffer(id,lines){if(!id)return '';const p=patOf(id),w=keep('pat.wait').n??1,mine=MORE.patterns.filter(x=>x.lv<=spLevel()),yes=on('pat')&&w>=1&&!patDone(id)&&(mine.includes(p)||mine.every(x=>patDone(x.id)));setKeep('pat.wait',{n:yes?0:w+1});
 return yes?`<div class="pat-offer"><p>You just ${p.key.split(' … ').every(k=>lines.some(l=>l.rom.includes(k)))?'used':'heard one like'} ${patShow(p)}</p><button class="soft wide" data-act="pat-open" data-id="${id}">See how that works, in two minutes</button></div>`:''}
// After a free chat. A correction that comes down to one of these patterns brings it back in the next review, or offers it if it's new to you.
const patAsk=()=>on('pat')&&self.MORE?`pattern: if the learner got one of these sentence patterns wrong, or needed it and didn’t use it, put its id in that fix; otherwise leave it empty. ${MORE.patterns.map(p=>`${p.id}: ${p.th} (${p.what.replace(/^It /,'')})`).join('; ')}. `:'';
function patSlip(fixes){if(!on('pat')||!self.MORE)return '';const id=fixes.map(f=>f.pattern).find(id=>patOf(id));if(!id)return '';if(patDone(id)){const k=id+'.pat';S.cards[k]={...(S.cards[k]||fresh()),due:now(),t:now()};return ''}return id}
// Otherwise the next one for your level, not after every chat. At level 5 only a correction brings one up.
function patAfter(slip){if(slip)return `<div class="pat-offer"><p>One of these comes down to ${patShow(patOf(slip))}</p><button class="soft wide" data-act="pat-meet" data-id="${slip}">See how that works, in two minutes</button></div>`;
 const lv=spLevel();if(!on('pat')||!self.MORE||lv<3||lv>4)return '';const w=keep('pat.wait').n??1,p=MORE.patterns.filter(p=>p.lv<=lv&&!patDone(p.id)).sort((a,b)=>b.lv-a.lv)[0];setKeep('pat.wait',{n:p&&w>=1?0:w+1});
 return p&&w>=1?`<div class="pat-offer"><p>A sentence worth having: ${patShow(p)}</p><button class="soft wide" data-act="pat-open" data-id="${p.id}">Three quick questions on it</button></div>`:''}
function patList(){const l=MORE.patterns;sheet('pats','How sentences work',`<p class="lead">Short patterns with a gap. Learn one, and you can swap other words in.</p><div class="rows">${l.map(p=>`<button data-act="pat-open" data-id="${p.id}">${patShow(p)}<small>${esc(p.what)}. ${patDone(p.id)?'Done':`From level ${p.lv}`}</small></button>`).join('')}</div>`)}
// A review: the whole sentence, against another word in the same pattern and a line from another pattern
const patNow=id=>{const p=patOf(id),sw=patSwaps(p);return patFill(p,sw[(S.cards[id+'.pat']?.reps||0)%sw.length])};
function patCard(id,T,opts){const p=patOf(id),sw=patSwaps(p),n=S.cards[id+'.pat']?.reps||0,x=sw[n%sw.length],o=shuffle(MORE.patterns.filter(q=>q.id!==id&&(patDone(q.id)||q.lv<=p.lv)))[0];
 sheet('ses',T,`<p class="ask">Which one means this?</p><div class="card"><p class="ans">${esc(x.en)}</p></div>${opts([patFill(p,sw[(n+3)%sw.length]),patFill(o,patSwaps(o)[n%8])].map(asHer),y=>`<b class="ez-w">${esc(y.rom)}</b>`,asHer(patNow(id))).replace('class="opts"','class="opts one"')}`)}
feature({id:'pat',title:'How sentences work',group:'Building sentences',about:'Short sentence patterns you can use with any word.',sub:()=>self.MORE?`${MORE.patterns.filter(p=>patDone(p.id)).length} of ${MORE.patterns.length} patterns done`:'Short patterns you can use with any word',start:patList,
 ready:()=>{MORE.patternLines=MORE.patterns.map(p=>({title:p.what,lv:p.lv,lines:[...p.ex,...patSwaps(p).map(x=>patFill(p,x))]}))}, // whole sentences, for the tutor page
 act:{'pat-open':b=>patOpen(b.dataset.id),'pat-meet':b=>patOpen(b.dataset.id,1),'pat-run':patRun},
 skills:{pat:{live:id=>!!patOf(id)&&patDone(id),card:patCard,item:id=>patOf(id)&&asHer(patNow(id)),after:id=>patLine(asHer(patNow(id)),patNow(id)),miss:id=>`<p class="note">${esc(patOf(id).rule)}</p>`}}});
