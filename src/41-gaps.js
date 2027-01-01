/* ---------- where are my gaps? How many of the 3,000 commonest words you know, and where they start to run out ---------- */
// Content: data/gaps.js. Saved: gaps.r {l:[{k, d, w: right per band, of: asked per band, n: estimate, lo, hi, from: band where gaps begin, a: every answer}]},
// gaps.know {Thai word: 1 shown to be known, 0 missed since}, gaps.asked {by:{Thai word: when}}, gaps.fast and gaps.read {l:[{k, d, ok, of}], w:{line: 1 or 0}}.
// The sums. An answer is [rank, 'R' right | 'W' wrong | 'I' "I don't know", weight]. They are pure functions, so tests/gaps.js can try them on thousands of made-up players.
const GAP_FIRST=6, GAP_MAX=70, GAP_SURE=90, GAP_BANDS=6;
// A person's knowledge falls away as words get rarer. Every likely shape of that slope is weighed against the answers, along with how often they guess
// when they don't know. A wrong answer is a sign of guessing, so it makes the right ones count for a little less.
const GAP_FITS=(()=>{const o=[];for(let i=0;i<40;i++)for(const s of [.8,1.2,1.8,2.7,4,6]){const m=30*300**(i/39),band=[];
 for(let b=0;b<GAP_BANDS;b++){let p=0;for(let r=b*500+25;r<b*500+500;r+=50)p+=1/(1+(r/m)**s)/10;band.push(p)}o.push({m,s,band,n:500*band.reduce((a,x)=>a+x,0)})}return o})();
function gapSum(ans){const G=[0,.2,.4,.6,.8,1],ls=[];let top=-1e9;
 for(const f of GAP_FITS){const ps=ans.map(x=>.98/(1+(x[0]/f.m)**f.s));for(const g of G){let l=0;ans.forEach(([,a,w=1],i)=>{const p=ps[i];l+=w*Math.log(a==='R'?p+(1-p)*(g/4+.002):a==='W'?(1-p)*(g*.75+.004)+.005:(1-p)*(1-g+.004)+.002)});ls.push(l);if(l>top)top=l}}
 let z=0;const w=GAP_FITS.map((f,i)=>{let s=0;for(let j=0;j<G.length;j++)s+=Math.exp(ls[i*G.length+j]-top);z+=s;return s});
 const mean=v=>GAP_FITS.reduce((a,f,i)=>a+w[i]*v(f),0)/z,n=mean(f=>f.n),order=GAP_FITS.map((f,i)=>[f.n,w[i]/z]).sort((a,b)=>a[0]-b[0]),at=q=>{let c=0;for(const [v,p] of order)if((c+=p)>=q)return v;return order.at(-1)[0]};
 return {n,sd:Math.sqrt(Math.max(0,mean(f=>f.n*f.n)-n*n)),lo:at(.1),hi:at(.9),band:[...Array(GAP_BANDS)].map((_,b)=>mean(f=>f.band[b]))}}
// Which band to ask from next, or -1 to stop. First a few from each band, commonest first, until two bands running go badly.
// Then the bands where the answer is least settled get more, until the estimate is steady or there have been enough questions.
function gapNext(bands,left){let low=0,b=0;for(;b<GAP_BANDS&&low<2;b++){const l=bands[b];if(l.length<GAP_FIRST&&left[b])return b;low=l.slice(0,GAP_FIRST).filter(x=>x[1]==='R').length<GAP_FIRST/2?low+1:0}
 const all=bands.flat();if(all.length>=GAP_MAX||all.length%4===0&&gapSum(all).sd<GAP_SURE)return -1;
 let best=-1,most=-1;for(let i=0;i<b;i++){const n=bands[i].length;if(!left[i]||!n)continue;const c=x=>bands[i].filter(y=>y[1]===x).length,p=Math.max(0,c('R')-c('W')/3+.7)/(n+1.4),v=Math.sqrt(p*(1-p))/n;if(v>most){most=v;best=i}}return best}
// Words known don't change much in a few weeks, so recent checks still count, for less and less.
const gapAge=days=>days>120?0:2**(-days/45);
// The quick check: eight words from a band, and a harder band only for those who did well. Says what comes after an answer: 'ask' again, 'pass' this band, or 'stop' because the words have started to run out.
const GAP_STEP=8, GAP_MISS=3;
const gapStep=l=>{const miss=l.filter(x=>x[1]!=='R').length;return miss>=GAP_MISS&&l.length>=5?'stop':l.length>=GAP_STEP?'pass':'ask'};
const gapFrom=band=>{const i=band.findIndex(p=>p<.75);return i<0?band.indexOf(Math.min(...band)):i};
/* end of the sums */
const gapKnown=id=>!!S.x['gaps.know']?.[BY[id]?.th];
// Checks in order, each once: two devices combined can leave them out of order.
const gapLog=k=>[...(keep(k).l||[])].sort((a,b)=>a.k-b.k);
const gapLast=()=>gapLog('gaps.r').at(-1);
const gapAns=r=>[...r.a.matchAll(/(\d+)([RWI])/g)].map(m=>[+m[1],m[2]]);
const gapSpan=b=>`${(b*500+1).toLocaleString('en-GB')} to ${(b*500+500).toLocaleString('en-GB')}`, near50=n=>(Math.round(n/50)*50).toLocaleString('en-GB');
const gapDay=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const gapWhere=r=>r.from===0?'The gaps start among the very commonest ones.':r.band?.[r.from]>=.75||r.n>=2700?'There are few gaps in this list.':`The gaps start around words ${gapSpan(r.from)}.`;
const GAP_RUN={quick:'Quick word check',words:'Where are my gaps?',fast:'Everyday speed: quick check',read:'Reading: quick check'};
let gw=null, gq=null; // the check in progress: kept if you close it, until the page goes
function gapsStart(){if(gw){gq=gw;gw=null}const last=gapLast(),rows=[...gapLog('gaps.r').map(r=>[r.k,r.d,`About ${near50(r.n)} of 3,000 words`]),...gapLog('gaps.fast').map(r=>[r.k,r.d,`${r.ok} of ${r.of} everyday-speed lines`]),...gapLog('gaps.read').map(r=>[r.k,r.d,`${r.ok} of ${r.of} signs and words read`])].sort((a,b)=>b[0]-a[0]).slice(0,12),f=gapLog('gaps.fast').at(-1),r=gapLog('gaps.read').at(-1),mid=gq?.kind==='words'&&!gq.over;
 sheet('gaps','Where are my gaps?',`${last?`<p class="lead">You know roughly <b>${near50(last.n)}</b> of the 3,000 commonest words. ${gapWhere(last)}</p>`:`<p class="lead">${!gets('starters')?'Which everyday words do you know already?':'You speak Thai already, so which words are you missing?'} You hear a word and pick its meaning. It takes about five minutes, and the answer decides which everyday words come next.</p>`}
 <p class="hint">If you don’t know a word, say so. Guessing makes the answer worse. You won’t be told which ones were right until the end.</p>
 <button class="go" data-act="gaps-go">${mid?'Carry on with the check':last?'Check again':'Start the check'}</button>${last?'<button class="soft wide" data-act="feat" data-id="common">Everyday words</button>':''}
 <h3>Two shorter checks</h3><div class="rows"><button data-act="gaps-fast"><strong>Everyday speed</strong><small>${f?`Last time ${f.ok} of ${f.of}`:'Ten lines, said the way people say them'}</small></button>${reads('script')?`<button data-act="gaps-read"><strong>Reading</strong><small>${r?`Last time ${r.ok} of ${r.of}`:'Signs and words made of symbols you’ve learnt'}</small></button>`:''}</div>
 ${rows.length?`<h3>Your checks so far</h3><ul class="gap-log">${rows.map(x=>`<li><span>${esc(gapDay(x[1]))}</span> ${esc(x[2])}</li>`).join('')}</ul>`:''}<button class="soft wide" data-act="practice">Back</button>`)}
function gapsGo(){if(gq?.kind!=='words'||gq.over){const seen=keep('gaps.asked').by||{}; // words you haven't been asked come first, then the ones asked longest ago
  gq={kind:'words',bands:[[],[],[],[],[],[]],miss:[],left:MORE.gaps.map(l=>shuffle(l).sort((a,b)=>(seen[a.th]||0)-(seen[b.th]||0)))};gapTurn()}gapCard()}
// A short start for somebody new: eight common words, then eight harder ones if they want them, until they begin to miss
function gapsQuick(){gapPark();const seen=keep('gaps.asked').by||{};gq={kind:'quick',b:0,bands:[[],[],[],[],[],[]],miss:[],left:MORE.gaps.map((l,b)=>shuffle(l.filter(x=>MORE.gapsSaid[b].includes(x.th))).sort((a,b)=>(seen[a.th]||0)-(seen[b.th]||0)))};gapTurn();gapCard()}
function gapPass(){const b=gq.b,ok=gq.bands[b].filter(x=>x[1]==='R').length;sheet('gaps-step',GAP_RUN.quick,`<ul class="tally"><li><strong>${ok} of ${GAP_STEP}</strong> known</li></ul><p class="lead">You know most of the ${((b+1)*500).toLocaleString('en-GB')} commonest words. The next eight are a little less common.</p><button class="go" data-act="gaps-harder">Try eight harder ones</button><button class="soft wide" data-act="gaps-enough">That’s enough. Where do I start?</button>`)}
function gapsQuickEnd(all){const p=gq.b+(all?1:0),r=gapSave(p),next=commonNext().filter(w=>!known(w.id)).length,n=(p*500).toLocaleString('en-GB');
 sheet('gaps-end','Where to start',`<p class="lead">${!p?'A few of the very commonest words were new to you, so that’s the best place to begin.':p>5?'You know most of the 3,000 commonest words. Stories and conversations will do more for you now than lists of words.':`You know most of the ${n} commonest words. ${all?'Your new words will come from after those.':'After that they start to run out, so that’s where your new words will come from.'}`}</p>
 ${next&&p<6?`<button class="go" data-act="common-go">Learn ${Math.min(5,next)} new ones now</button><button class="soft wide" data-act="story">Begin the main story</button>`:'<button class="go" data-act="story">Begin the main story</button>'}<button class="soft wide" data-act="close">Look around first</button>
 ${gapMissed()}<p class="hint">This was a quick look, at ${r.a.match(/[RWI]/g).length} words. For a closer one, go to My Thai and choose “Where are my gaps?”.</p>`)}
function gapTurn(){const quick=gq.kind==='quick',b=quick?gq.b:gapNext(gq.bands,gq.left.map(l=>l.length));gq.b=b;if(b<0)return gq.x=null;const x=gq.x=gq.left[b].shift(),near=new Set(MORE.gapsAlike.filter(g=>g.includes(x.th)).flat());
 gq.o=shuffle([x,...others(MORE.gaps.flat().filter(y=>y.kind===x.kind&&!near.has(y.th)),y=>y.en,x)]);gq.show=0}
const gapN=()=>gq.kind==='words'?gq.bands.flat().length:gq.kind==='quick'?gq.bands[gq.b].length:gq.i, gapWords=()=>gq.kind==='words'||gq.kind==='quick';
function gapSheet(ask,body,opts,of){const n=gapN();sheet('gaps-q',`${GAP_RUN[gq.kind]} ${n+1}${gq.kind==='quick'?` of ${of}`:''}`,`<em class="gap-bar" role="img" aria-label="Question ${n+1} of ${gq.kind==='words'?`up to ${of}`:of}"><i style="width:${n/of*100}%"></i></em><p class="ask">${ask}</p>${body}<div class="opts ${gq.kind==='fast'?'one':''}">${opts.map(([t,ok])=>`<button data-act="gaps-pick" data-ok="${ok?1:0}">${t}</button>`).join('')}</div><button class="soft wide" data-act="gaps-pick" data-ok="">I don’t know</button>${gq.kind==='words'&&n>=24?'<p class="center"><button class="link" data-act="gaps-stop">Stop here and see the answer so far</button></p>':''}`);steady()}
function gapCard(){if(!gapWords())return gapSmall();const x=gq.x;if(!x)return gapsEnd();const quiet=silent()||gq.show;
 gapSheet('What does this mean?',`<div class="card">${spk(x.th,1)}${quiet?`<div class="rom">${esc(x.rom)}</div>`:'<button class="soft" data-act="gaps-show">Show the word</button>'}</div>`,gq.o.map(y=>[esc(y.en),y===x]),gq.kind==='quick'?GAP_STEP:GAP_MAX);
 if(!silent())say(x.th).then(()=>{if(audioFailed&&screen==='gaps-q'&&gq.x===x)gapCard()})}
function gapPick(b){const v=b.dataset.ok;if(!gapWords()){hush();const x=gq.items[gq.i++];x.said=v?b.textContent:'';gq.w[x.key]=v==='1'?1:0;if(v==='1')gq.ok++;return gapSmall()}
 const x=gq.x,a=v==='1'?'R':v?'W':'I',was=S.x['gaps.know']?.[x.th];gq.bands[gq.b].push([x.rank,a]);if(a!=='R')gq.miss.push(x);
 S.x['gaps.asked']={by:{...keep('gaps.asked').by,[x.th]:now()},t:now()};if(a==='R')setKeep('gaps.know',{[x.th]:1});else if(was)setKeep('gaps.know',{[x.th]:0});else save(); // kept at once: what you've shown you know counts even if you stop halfway
 if(gq.kind==='quick'){const k=gapStep(gq.bands[gq.b]);if(k!=='ask'){gq.x=null;return k==='stop'?gapsQuickEnd(0):gq.b>4?gapsQuickEnd(1):gapPass()}}
 gapTurn();gapCard()}
// Works out the result, with recent checks counted in, and keeps it. from: the band to learn from, if that is settled already
function gapSave(from){const all=gq.bands.flat(),t=now(),past=gapLog('gaps.r').filter(r=>r.a).flatMap(r=>{const w=gapAge((t-r.k)/DAY);return w>.05?gapAns(r).map(x=>[...x,w]):[]}),s=gapSum([...all,...past]);
 const r={k:t,d:today(),w:gq.bands.map(l=>l.filter(x=>x[1]==='R').length),of:gq.bands.map(l=>l.length),n:Math.round(s.n),lo:Math.round(s.lo),hi:Math.round(s.hi),band:s.band.map(p=>Math.round(p*100)/100),from:from===undefined?gapFrom(s.band):Math.min(from,GAP_BANDS-1),a:all.map(x=>x[0]+x[1]).join('')};
 gq.over=1;gq.x=null;setKeep('gaps.r',{l:[...gapLog('gaps.r'),r].slice(-24)});reward(from===undefined?20:10);goalTick('gaps');save();return r}
const gapPast=()=>gapLog('gaps.r').some(r=>r.a&&gapAge((now()-r.k)/DAY)>.05);
const gapMissed=()=>gq.miss.length?`<details class="how"><summary>The ${gq.miss.length} you didn’t get</summary><div class="wlist">${gq.miss.map(x=>`<div>${spk(x.th)}<span><b>${esc(x.rom)}</b><br>${esc(x.en)}<br>${unsure(x)}</span></div>`).join('')}</div></details>`:'';
function gapsEnd(){const all=gq.bands.flat(),old=gapLast(),part=gq.x&&all.length<GAP_MAX,past=gapPast(),r=gapSave();
 const lo=Math.min(r.lo,r.n-50),hi=Math.max(r.hi,r.n+50),next=commonNext().filter(w=>!known(w.id)).length;
 sheet('gaps-end','Where your gaps are',`<p class="lead">You know roughly <b>${near50(r.n)}</b> of the 3,000 commonest words. ${gapWhere(r)}</p>
 <ul class="gap-bands">${r.band.map((p,b)=>`<li class="${b===r.from?'at':''}"><span>${gapSpan(b)}</span><em class="gap-bar" aria-hidden="true"><i style="width:${p*100}%"></i></em><b>${p>=.97?"nearly all":p<.03?"hardly any":`about ${Math.round(p*20)*5}%`}</b></li>`).join('')}</ul>
 <p class="hint">This is a rough figure. The true one is probably between ${near50(Math.max(0,lo))} and ${near50(Math.min(3000,hi))}${part?', and stopping early makes it rougher still':''}. ${past?'Your last few checks count towards it too. ':''}It comes from ${all.length} everyday words. Names, legal words and newspaper words were left out, and the order comes from written Thai.</p>
 ${old?`<p>Last time, on ${esc(gapDay(old.d))}: about ${near50(old.n)}.</p>`:''}
 ${next?`<button class="go" data-act="common-go">Learn the next ${Math.min(5,next)} from here</button>`:''}${gapMissed()}
 <h3>Two shorter checks</h3><div class="rows"><button data-act="gaps-fast"><strong>Everyday speed</strong><small>Ten lines, about a minute</small></button>${reads('script')?`<button data-act="gaps-read"><strong>Reading</strong><small>Ten signs and words</small></button>`:''}</div><button class="soft wide" data-act="close">Finish</button>`)}

/* ---------- two shorter checks. They only choose where Fast ears and Read the sign begin ---------- */
const gapBack='<button class="soft wide" data-act="gaps-home">Back</button>';
const gapPark=()=>{if(gq?.kind==='words'&&!gq.over)gw=gq};
function gapsFast(){gapPark();if(silent())return sheet('gaps-fast',GAP_RUN.fast,`<p class="lead">This one is all listening, and there’s no Thai voice working here yet.</p><button class="go" data-act="sound">Choose a voice</button>${gapBack}`);
 const w=keep('gaps.fast').w||{},l=shuffle(MORE.fast).sort((a,b)=>(a.fth in w)-(b.fth in w)).slice(0,10);gq={kind:'fast',i:0,ok:0,w:{},items:l.map(x=>({key:x.fth,x}))};gapSmall()}
function gapsRead(){gapPark();const w=keep('gaps.read').w||{},len=x=>x.syl?.length||1,s=shuffle(signs().filter(signOk)).map(x=>({key:x.th,x,o:x.no.map(r=>[`<b>${esc(r)}</b>`,0])})),pool=RW.filter(readable),
  r=shuffle(pool).map(x=>({key:x.th,x,o:others(pool.filter(y=>len(y)===len(x)),y=>y.rom,x).map(y=>[`<b>${esc(y.rom)}</b>`,0])})).filter(i=>i.o.length>1),l=[...s,...r].filter((i,n,a)=>a.findIndex(j=>j.key===i.key)===n).sort((a,b)=>(a.key in w)-(b.key in w)).slice(0,10);
 if(l.length<5)return sheet('gaps-read',GAP_RUN.read,`<p class="lead">There isn’t enough to read yet. ${spLevel()>3?'If you can read Thai already, say so under Menu, Your level.':'Learn a few symbols first, and this check will use only those.'}</p>${nextLetter()<0?'':'<button class="go" data-act="letter-next">Learn the next symbol</button>'}<button class="soft wide" data-act="hello">Your level</button>${gapBack}`);
 gq={kind:'read',i:0,ok:0,w:{},items:shuffle(l).sort((a,b)=>a.key.length-b.key.length)};gapSmall()}
function gapSmall(){const it=gq.items[gq.i],of=gq.items.length;if(!it)return gapSmallEnd();const x=it.x;it.p??=shuffle(gq.kind==='fast'?[[esc(x.en),1],...unlike(MORE.fast,x).map(y=>[esc(y.en),0])]:[[`<b>${esc(x.rom)}</b>`,1],...it.o]);
 if(gq.kind==='read')return gapSheet('How do you say this?',`<div class="card"><div class="glyph word sans" lang="th">${esc(x.th)}</div></div>`,it.p,of);
 gapSheet('What did they say?',`<div class="card">${spk(x.fth,1)}</div>`,it.p,of);say(x.fth).then(()=>{if(audioFailed&&screen==='gaps-q'&&gq.kind==='fast')gapsFast()})}
function gapSmallEnd(){const {kind,ok,w,items}=gq,of=items.length,k='gaps.'+kind,fast=kind==='fast';gq.over=1;setKeep(k,{l:[...gapLog(k),{k:now(),d:today(),ok,of}].slice(-24),w:{...keep(k).w,...w}});reward(5);goalTick('gaps');save();
 const bad=items.filter(i=>!w[i.key]),best=ok>=of*.8;let next='';
 if(fast){const n={};for(const i of bad)n[i.x.kind]=(n[i.x.kind]||0)+1;const top=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];next=best?'You follow everyday speech well. Fast ears will begin with the lines you haven’t heard.':`Fast ears will begin with the ones you missed.${top&&n[top]>1?` Most of them were the same kind: ${esc(MORE.fastKinds[top][0].toLowerCase())}.`:''}`}
 else{const fine=new Set(items.filter(i=>w[i.key]).flatMap(i=>[...i.key])),odd=[...new Set(bad.flatMap(i=>[...i.key]))].map(c=>LETTERS.findIndex(l=>l.c===c)).filter(i=>i>=0&&!fine.has(LETTERS[i].c)).slice(0,6);
  next=best?`You read the symbols you know well.${nextLetter()<0?'':' You’re ready for the next one.'}`:'Read the sign will begin with the ones you missed.'+(odd.length?' These symbols were only in words you missed. Tap one to go over it.':'');if(!best&&odd.length)next+=`</p><p class="gap-syms">${odd.map(i=>`<button data-act="letter" data-i="${i}" aria-label="${esc(LETTERS[i].name)}"><b lang="th">${glyph(LETTERS[i])}</b></button>`).join('')}`}
 const row=i=>{const l=fast?{th:i.x.fth,rom:i.x.from,en:i.x.en}:i.x;return `<div>${spk(l.th)}<span>${fast?'':`<span lang="th">${esc(l.th)}</span><br>`}<b>${esc(l.rom)}</b><br>${esc(l.en)}<br>${unsure(l)}${i.said?`<small class="hint">You chose: ${esc(i.said)}</small>`:''}</span></div>`};
 sheet('gaps-end',GAP_RUN[kind],`<ul class="tally"><li><strong>${ok} of ${of}</strong> ${fast?'lines understood':'read correctly'}</li></ul><p class="lead">${next}</p>${bad.length?`<details class="how"><summary>The ${bad.length} you didn’t get</summary><div class="wlist">${bad.map(row).join('')}</div></details>`:''}<button class="go" data-act="feat" data-id="${fast?'fast':'signs'}">${fast?'Fast ears':'Read the sign'}</button>${gapBack}`)}
feature({id:'gaps',title:'Where are my gaps?',group:'My Thai',sub:()=>{const r=gapLast();return r?`About ${near50(r.n)} of 3,000 words`:'Find out which everyday words you’re missing'},start:gapsStart,
 act:{'gaps-home':gapsStart,'gaps-go':gapsGo,'gaps-pick':gapPick,'gaps-stop':gapsEnd,'gaps-harder':()=>{gq.b++;gapTurn();gapCard()},'gaps-enough':()=>gapsQuickEnd(1),
 'gaps-quick':async()=>{if(!self.MORE?.gapsSaid){sheet('wait',GAP_RUN.quick,'<p class="lead">Fetching it…</p>');try{await more()}catch{if(screen==='wait')sheet('wait',GAP_RUN.quick,'<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="gaps-quick">Try again</button><button class="soft wide" data-act="close">Look around first</button>');return}if(screen!=='wait')return}gapsQuick()},'gaps-show':()=>{gq.show=1;gapCard()},'gaps-fast':gapsFast,'gaps-read':gapsRead}});
