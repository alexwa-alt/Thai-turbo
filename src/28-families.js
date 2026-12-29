/* ---------- word families: words that share a part, so you can guess new ones (MORE.families in data/families.js) ---------- */
// A round takes two families, three questions each: guess a word's meaning from its parts, find another word, then put the first one in a sentence.
// Once you've met others, a seventh question looks back at one. Saved per word: family.<Thai> = {ok: 1 right first time, 0 needs another go}
const famFact=w=>S.x['family.'+w.th], famLine=l=>S.set.me==='f'?(([th,rom])=>({...l,th,rom}))(asShe(l.th,l.rom)):l;
const famName=f=>f.parts.map(p=>p.rom).join(', '), famSum=w=>w.parts.map(([r,e])=>`<b>${esc(r)}</b> ${esc(e)}`).join(' + ');
const famTaught=w=>{const g=RW.find(x=>x.th===w.th);return !g?'':`<small class="fammark">${known(g.id)?'You’ve met this one':'In your word book'}</small>`};
const famWant=w=>{const f=famFact(w);return !f?1:f.ok?2:0}; // missed first, then new, then the rest
const famSort=l=>shuffle(l).sort((a,b)=>famWant(a)-famWant(b)||(famWant(a)===2?(famFact(a).t||0)-(famFact(b).t||0):0));
const famNew=f=>f.words.filter(w=>famWant(w)<2).length/f.words.length;
function famPick(id){const l=shuffle(MORE.families),bad=f=>f.words.some(w=>famWant(w)===0);return l.sort((a,b)=>(b.id===id)-(a.id===id)||bad(b)-bad(a)||famNew(b)-famNew(a)).slice(0,2)} // id: the family you were looking at comes first
function famRound(id){const two=famPick(id),items=[];
 for(const f of two){const [a,b,...rest]=famSort(f.words),show=[...rest].sort((x,y)=>(famFact(y)?1:0)-(famFact(x)?1:0)).slice(0,3);items.push({k:'guess',f,w:a,show},{k:'find',f,w:b},{k:'gap',f,w:a})}
 const old=MORE.families.filter(f=>!two.includes(f)).flatMap(f=>f.words.filter(famFact).map(w=>({f,w}))),back=famSort(old.map(o=>o.w))[0];
 if(back)items.push({k:'guess',f:old.find(o=>o.w===back).f,w:back,show:[],back:1});
 for(const x of items){const pool=x.f.words.filter(w=>!x.show?.includes(w));x.a=others(pool,w=>x.k==='guess'?w.en:w.rom,x.w,3);if(x.k==='gap')x.l=famLine(x.w.ex)}
 drill({title:'Word families',items,card:famCard,after:famAfter,miss:famMiss,score:famScore,again:()=>famRound(),done:()=>`<div class="rows">${two.map(f=>`<button data-act="fam-open" data-id="${f.id}"><strong>${esc(famName(f))}</strong><small>See the whole family</small></button>`).join('')}</div>`})}
const famGap=l=>s=>esc(l.rom).split(' ').map(t=>t.replace(/[.,?]/g,'')===esc(s)?'<b class="car" id="famgap">…</b>':t).join(' ');
const famOpt=(w,t)=>`<span data-w="${esc(w.id)}">${esc(t)}</span>`;
function famCard(x){const {f,w}=x;
 if(x.k==='guess')return {ask:x.back?'One you’ve met before. What does it mean?':'Put the parts together. What does it mean?',
  body:`${x.back?'':`<div class="famtop">${f.parts.map(p=>`<div>${spk(p.th)}<span><b class="rom sm">${esc(p.rom)}</b><br>${esc(p.en)}</span></div>`).join('')}</div><ul class="famlist">${x.show.map(m=>`<li><b>${esc(m.rom)}</b> ${esc(m.en)}<small>${famSum(m)}</small></li>`).join('')}</ul>`}<div class="card famsum"><p class="ans">${famSum(w)} = ?</p></div>`,
  opts:[[famOpt(w,w.en),1],...x.a.map(o=>[famOpt(o,o.en),0])]};
 if(x.k==='find')return {ask:`Which word means “${esc(w.en)}”?`,body:`<p class="hint center famhint">${f.parts.map(p=>`<b>${esc(p.rom)}</b> ${esc(p.en.replaceAll(';',','))}`).join('<br>')}</p>`,opts:[[famOpt(w,w.rom),1],...x.a.map(o=>[famOpt(o,o.rom),0])]};
 return {ask:'Finish the sentence.',body:`<div class="card"><p class="ans">${famGap(x.l)(w.rom)}</p><p class="note">${esc(w.ex.en)}</p></div>`,opts:[[famOpt(w,w.rom),1],...x.a.map(o=>[famOpt(o,o.rom),0])]}}
function famMiss(x,b){const o=x.f.words.find(w=>w.id===b.querySelector('[data-w]').dataset.w);return `<p class="note"><b>${esc(o.rom)}</b> is ${esc(o.en)}: ${famSum(o)}.</p>`}
const famHead=w=>`<div class="ex">${spk(w.th)}<div><b class="rom sm">${esc(w.rom)}</b> ${esc(w.en)}<br>${famSum(w)}${w.note?`<br><span class="note">${esc(w.note)}</span>`:''}<br>${unsure(w)} ${famTaught(w)}</div></div>`;
const famHeard=l=>`<div class="ex">${spk(l.th)}<div>${tapLine(l)}${esc(l.en)}<br>${unsure(l)}</div></div>`;
function famAfter(x){const g=$('#famgap');if(g)g.textContent=x.w.rom;return x.k==='gap'?`${famHeard(x.l)}<p class="cntshare">${esc(x.f.about)}</p>`:famHead(x.w)+(x.k==='find'||x.back?famHeard(famLine(x.w.ex)):'')}
function famScore(x,first){const was=famFact(x.w);setKeep('family.'+x.w.th,{ok:x.k==='gap'?+(!!was?.ok&&first):+first});say(x.k==='gap'?x.l.th:x.w.th)}
const famMet=f=>f.words.filter(famFact).length;
function famStart(){const all=MORE.families.reduce((a,f)=>a+f.words.length,0),n=MORE.families.reduce((a,f)=>a+famMet(f),0);
 sheet('family','Word families',`<p class="lead">Many Thai words are built from small ones you may already know. Learn one part and you can often guess the rest.</p>${bar(n,all)}<p class="hint">${n} of ${all} words met</p><button class="go" data-act="fam-go">Start a round</button><h3>Look at a family</h3><div class="rows">${MORE.families.map(f=>`<button data-act="fam-open" data-id="${f.id}"><strong>${esc(famName(f))}</strong><small>${esc(f.parts.map(p=>p.en).join(', '))}. ${famMet(f)} of ${f.words.length} met</small></button>`).join('')}</div><button class="soft wide" data-act="practice">Back</button>`)}
function famOpen(id){const f=MORE.families.find(f=>f.id===id);sheet('famone',famName(f),`<p class="lead">${esc(f.about)}</p><div class="famtop">${f.parts.map(p=>`<div>${spk(p.th)}<span><b class="rom sm">${esc(p.rom)}</b><br>${esc(p.en)}</span></div>`).join('')}</div>${f.words.map(w=>`<div class="famword">${famHead(w)}${famHeard(famLine(w.ex))}</div>`).join('')}<button class="go" data-act="fam-go" data-id="${f.id}">Start a round</button><button class="soft wide" data-act="fam-list">All families</button>`)}
feature({id:'family',title:'Word families',group:'Words',sub:()=>{const l=self.MORE?.families||[],n=l.reduce((a,f)=>a+famMet(f),0);return n?`${n} words guessed so far`:'Guess new words from parts you know'},start:famStart,act:{'fam-go':b=>famRound(b.dataset.id),'fam-open':b=>famOpen(b.dataset.id),'fam-list':famStart}});
