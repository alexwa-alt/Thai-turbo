/* ---------- the commonest words, which belong to no single place (COMMON_SETS in common.js and common2.js) ---------- */
const COMMON_DAY=5, commonAll=()=>WORDS.filter(w=>w.set), rankOf=id=>typeof COMMON_RANK==='undefined'?undefined:COMMON_RANK[id];
const commonSets=()=>Object.keys(COMMON_SETS).map(t=>{const l=WORDS.filter(w=>w.set===t);return {t,l,n:l.filter(w=>known(w.id)).length}});
// What to offer next. After "Where are my gaps?": by how common the words are, from the band where the gaps begin, then the commoner ones before it. Until then, set by set.
function commonNext(){const g=gapLast(),l=commonAll().filter(w=>!known(w.id));if(!g||typeof COMMON_RANK==='undefined')return l;const from=g.from*500,r=w=>rankOf(w.id)??9999;return l.sort((a,b)=>(r(a)<=from)-(r(b)<=from)||r(a)-r(b))}
function commonStart(){const s=commonSets(),all=commonAll().length,n=s.reduce((a,x)=>a+x.n,0),g=gapLast(),next=commonNext(),d=new Date().setHours(0,0,0,0),got=commonAll().filter(w=>S.intro[w.id]>=d).length,full=got>=COMMON_DAY,k=Math.min(COMMON_DAY,next.length),at=next[0]?.set;
 sheet('common','Everyday words',`<p class="lead">The words that turn up again and again in everyday Thai. Each one comes inside a phrase you can use as it is.</p>${bar(n,all)}<p class="hint">${n} of ${all} words met</p>${full&&k?`<p>You’ve met ${got} of these today. About five a day is plenty, because each one comes back as a review.</p>`:''}${k?`<button class="${full?'soft wide':'go'}" data-act="common-go">Learn the next ${k}${full?' anyway':''}</button>`:''}${k?`<p class="hint">${g?`Next: ${next.slice(0,k).map(w=>esc(w.rom)).join(', ')}. They come from where your gaps are. Words you’ve shown you know are left out.`:full?'':'About five a day is plenty.'}</p>`:''}${!g&&k&&on('gaps')?'<button class="soft wide" data-act="feat" data-id="gaps">Find my gaps first, and skip what I know</button>':''}<details class="how"><summary>All the words, in ${s.length} sets</summary>${s.map(x=>`<details class="how common-set" ${x.t===at?'open':''}><summary>${esc(x.t)} <small>${x.n} of ${x.l.length}</small></summary><p class="wordrun">${x.l.map(w=>`<button class="link ${known(w.id)?'':'dim'}" data-act="say" data-id="${w.id}">${esc(w.rom)}</button> <small>${esc(w.en)}</small>`).join('<br>')}</p></details>`).join('')}</details>`)}

/* ---------- words that do a job, such as têe and dâai: no meaning card, but two kinds of question (data/jobwords.js) ---------- */
const JOBS=typeof COMMON_JOB==='undefined'?new Set():COMMON_JOB, isJob=id=>JOBS.has(id)&&(!self.MORE||!!MORE.jobs?.[id]), skillsOf=id=>isJob(id)?['job']:['hear','say'];
// Anyone who had already met one keeps its old cards, unseen, and the new card carries on from where the old one had got to.
const jwMove=()=>{let n=0;for(const id of JOBS)if(isJob(id)&&!S.cards[id+'.job']){const c=S.cards[id+'.hear']||S.cards[id+'.say'];if(c)S.cards[id+'.job']={...c};else if(S.intro[id])S.cards[id+'.job']=fresh();else continue;n++}if(n)putLocal()}; // kept on this device at once; it goes online with the next save
const jwHer=(th,rom)=>{const {th:t,rom:r}=asHer({th,rom});return {th:t,rom:r}};
// The same for a line in pieces: the ending is decided by the whole line, then shared out again.
function jwPieces(p){if(S.set.me!=='f')return {th:p.th,rom:p.rom};const was=p.rom.map(r=>r.split(' ')),all=asHer({th:p.th.join(''),rom:p.rom.join(' ')}).rom.split(' ');let i=0;const rom=was.map(l=>all.slice(i,i+=l.length));
 return {rom:rom.map(l=>l.join(' ')),th:p.th.map((t,j)=>{const end=was[j].flatMap((w,n)=>/^khráb/.test(w)?[/^khá/.test(rom[j][n])?'คะ':'ค่ะ']:[]);let k=0;t=t.replace(/ครับ/g,()=>end[k++]||'ค่ะ');return was[j].some(w=>/^phǒm/.test(w))?t.replaceAll('ผม','ฉัน'):t})}}
let jq=null;
// The two kinds take turns, and each time round uses the next question of its kind.
function jwNext(id){const j=MORE.jobs[id],n=S.cards[id+'.job']?.reps||0,place=j.place?.length&&(n%2||!j.which?.length),l=place?j.place:j.which,x=l[(n>>1)%l.length],w=BY[id];
 if(place){const p=jwPieces(x);return {id,place:1,x,...p,line:{th:p.th.toSpliced(x.at,0,w.th).join(''),rom:p.rom.toSpliced(x.at,0,w.rom).join(' '),en:x.en}}}
 const ls=x.lines.map(l=>jwHer(...l));return {id,x,ls,line:{...ls[0],en:x.en}}}
function jwCard(id,T,opts){if(gentle())return SKILLS.plain.card(id,T,opts); // the usual questions use sentences a beginner can't follow yet
 const q=jq=jwNext(id),w=BY[id];
 if(!q.place)return sheet('ses',T,`<p class="ask">Which line means this?</p><div class="card"><p class="ans">${esc(q.x.en)}</p></div><div class="opts one job-lines">${shuffle(q.ls).map(l=>`<button data-act="pick" data-ok="${l===q.ls[0]?1:0}"><b>${esc(l.rom)}</b></button>`).join('')}</div><div id="after"></div>`);
 const gap=i=>`<button data-act="pick" data-ok="${i===q.x.at?1:0}" aria-label="${i<q.rom.length?`Put it before ${esc(q.rom[i])}`:'Put it at the end'}">+</button>`;
 sheet('ses',T,`<p class="ask">Where does <b>${esc(w.rom)}</b> go?</p><div class="card">${spk(w.th,0,w.rom)}<p class="ans">${esc(q.x.en)}</p></div><div class="opts job-line">${q.rom.map((r,i)=>`${gap(i)}<span>${esc(r)}</span>`).join('')}${gap(q.rom.length)}</div><div id="after"></div>`)}
const jwLine=l=>`<div class="ex">${spk(l.th)}<div>${tapLine(l)}${esc(l.en)}<br>${unsure(l)}</div></div>`;
for(const [k,back] of [['plain',0],['plainb',1]])SKILLS[k]={feat:'plain',live:id=>!!pcWord(id),card:(id,T,opts)=>pcCard(id,T,opts,back),word:id=>pcWord(id),item:id=>pcWord(id),after:id=>pcAfter(id)};
SKILLS.job={feat:'common',live:id=>isJob(id)&&!!MORE.jobs[id]&&!!BY[id],card:jwCard,item:id=>BY[id],miss:id=>gentle()?'':`<p class="note">${esc(MORE.jobs[id].why)}</p>`,
 after:id=>{if(gentle())return SKILLS.plain.after(id);if(jq.place){const b=$('.job-line .yes');b.textContent=BY[id].rom}say(jq.line.th);return `<p class="note">${esc(MORE.jobs[id].why)}</p>${jwLine(jq.line)}`}};
// Meeting one: what it does, then lines that use it.
function jwMeet(w){const j=MORE.jobs[w.id],l=(j.which||[]).slice(0,2).map(x=>({...jwHer(...x.lines[0]),en:x.en}));
 sheet('meet',`New word ${meet.i+1} of ${meet.q.length}`,`<div class="card"><div class="rom">${hy(w)}</div>${spk(w.th,1)}<p class="note">${esc(j.why)}</p></div>${exBox(w)}${l.filter(x=>x.th!==w.ex).map(jwLine).join('')}<button class="go" data-act="meet-next">${meet.i+1<meet.q.length?'Next word':'Try them out'}</button>`);say(w.th)}
// The plainest check there is, for a beginner: what does it mean, and which one means this? It covers the words that have no such card of their own.
// An extra word (one that isn't in the word lists) goes by its spelling, with ~ in front, and nothing is kept about it.
const pcKey=w=>w.extra?'~'+w.rom:w.id, pcWord=k=>k[0]==='~'?Object.values(MORE.begin).flatMap(b=>b.extra).find(x=>'~'+x.rom===k):plainWord(BY[k]);
function pcCard(k,T,opts,back){const w=pcWord(k),mates=shuffle([...new Set(ses.q.map(x=>parts(x)[0]))]).map(pcWord).filter(Boolean),more=[...MORE.begin.p_key.extra,...allWords().filter(x=>known(x.id)&&!isJob(x.id)),...['gunjae','naam','ngoen','bad'].map(id=>BY[id]).filter(Boolean)],f=back?x=>x.rom:x=>x.en,l=others(more,f,w,3,mates),show=back?x=>`<span class="pickword">${esc(x.rom)}</span>`:x=>esc(x.en);
 sheet('ses',T,`<p class="ask">${back?'Which one means this?':'What does this mean?'}</p><div class="card">${back?`<p class="ans">${esc(w.en)}</p>`:`${spk(w.th,1)}<div class="rom" ${silent()?'':'hidden'} id="peek">${esc(w.rom)}</div>${silent()?'':'<button class="soft" data-act="peek">Show the word</button>'}`}</div>${opts(l,show,w)}`);if(!back)say(w.th)}
const pcAfter=k=>{const w=pcWord(k);return `<p class="note"><b>${esc(w.rom)}</b> means ${esc(w.en)}.</p>`};
feature({id:'common',title:'Everyday words',group:'Words',sub:()=>{const all=commonAll().length,n=commonAll().filter(w=>known(w.id)).length;return n<all?`${n} of ${all} met`:`All ${all} met`},start:commonStart,act:{'common-go':()=>startMeet('common',COMMON_DAY)}});
