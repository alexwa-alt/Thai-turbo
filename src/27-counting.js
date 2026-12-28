/* ---------- counting things: each counting word learnt from things that share it (MORE.count in data/counting.js) ---------- */
// A round takes two counting words, three questions each: guess the next thing, spot another that belongs, then say a whole request.
// If you've met others, a seventh question looks back at one. Saved per word: count.<id> = {n: times finished, miss: 1 if it needs another go}
const cntSet=id=>MORE.count.find(s=>s.id===id), cntFact=s=>keep('count.'+s.id);
const cntThing=i=>{const w=i.th?i:BY[i.id];return {...i,th:w.th,rom:w.rom,en:w.en,pic:i.pic||(PIC[i.id]?i.id:'')}};
const cntOf=(s,i,n)=>({th:i.th+NUM[n-1][0]+s.th,rom:`${i.rom} ${NUM[n-1][1]} ${s.rom}`,en:s.times?`${i.many}, ${['once','twice','three times'][n-1]}`:`${['one','two','three'][n-1]} ${i.many}`});
const cntArt=i=>i.pic[0]==='@'?FACE(i.pic.slice(1)):i.pic?thumb(i.pic):'';
const cntAn=(s,i)=>!!s.an!==!!i.flip; // is อัน good enough for this thing when speaking?
const cntFar=s=>MORE.count.filter(o=>o!==s&&o.id!=='an'&&!s.near.includes(o.id)&&!o.near.includes(s.id)); // sets that are safe as wrong answers
const cntLine=l=>S.set.me==='f'?(([th,rom])=>({...l,th,rom}))(asShe(l.th,l.rom)):l;
const cntHeard=l=>`<div class="ex">${spk(l.th)}<div>${tapLine(l)}${esc(l.en)}<br>${unsure(l)}</div></div>`;
const cntShare=s=>`<div class="cntshare"><h3>What ${esc(s.rom)} things have in common</h3><p>${esc(s.share)}</p></div>`;
function cntPick(n){const l=shuffle(MORE.count),v=s=>{const f=cntFact(s);return f.miss?0:!f.n?1:2};return l.sort((a,b)=>v(a)-v(b)||(v(a)===2?(cntFact(a).t||0)-(cntFact(b).t||0):0)).slice(0,n)}
function cntRound(){sprites().catch(()=>{});const two=cntPick(2),old=cntPick(MORE.count.length).find(s=>!two.includes(s)&&(cntFact(s).n||cntFact(s).miss)),items=[];
 for(const s of two){const t=shuffle(s.items.map(cntThing)).sort((a,b)=>!!b.pic-!!a.pic),show=t.slice(0,3),rest=shuffle(t.slice(3));items.push({k:'next',s,show,i:rest[0]},{k:'same',s,i:rest[1]||show[0]},{k:'use',s,l:cntUse(s),also:cntUse(s,1)})}
 if(old){const t=shuffle(old.items.map(cntThing));items.push({k:'next',s:old,show:t.slice(1,4),i:t[0],back:1})}
 for(const x of items)if(x.k==='next'){x.n=2+(Math.random()*2|0);x.l=cntOf(x.s,x.i,x.n);x.a=others(cntFar(x.s).filter(o=>!cntHas(o,x.i)),o=>o.rom,x.s,3);if(x.s.id!=='an'&&Math.random()<.6)x.a[2]=cntSet('an')}
 else if(x.k==='same'){x.l=cntOf(x.s,x.i,2);x.a=shuffle(cntFar(x.s)).flatMap(o=>shuffle(o.items.map(cntThing)).filter(i=>!cntHas(x.s,i)&&!(x.s.id==='an'&&cntAn(o,i))).sort((a,b)=>!!b.pic-!!a.pic).slice(0,1).map(i=>({s:o,i}))).slice(0,3)}
 else{const far=others(cntFar(x.s),o=>o.rom,x.s,3).map(o=>cntSwap(x.l,x.s,o)),mix=cntMix(x.l,x.s);x.a=mix?[...far.slice(0,2),{...mix,order:1}]:far}
 drill({title:'Counting things',items,card:cntCard,after:cntAfter,miss:cntMiss,score:cntScore,again:cntRound,done:()=>`<div class="wlist">${two.map(s=>`<div>${spk(s.th)}<span><b class="rom sm">${esc(s.rom)}</b><br>${esc(s.share)}</span></div>`).join('')}</div>`})}
const cntHas=(s,i)=>s.items.some(j=>(j.th||BY[j.id].th)===i.th);
const cntUse=(s,on=0)=>{const i=((cntFact(s).n||0)+on)%s.use.length;return cntLine(s.use[i])}; // the three requests take turns
const cntSwap=(l,s,o)=>({rom:l.rom.split(' ').map(w=>w===s.rom?o.rom:w).join(' '),s:o});
// "two shirts" the English way round: the number and counting word before the thing
const cntMix=(l,s)=>{const w=l.rom.split(' '),i=w.lastIndexOf(s.rom);return i>2&&!s.times&&NUM.some(n=>n[1]===w[i-1])?{rom:[...w.slice(0,i-2),w[i-1],w[i],w[i-2],...w.slice(i+1)].join(' ')}:null};
function cntCard(x){const {s}=x;
 if(x.k==='next'){const tile=i=>{const l=cntOf(s,i,x.n===2?3:2);return `<button class="cnttile" data-act="speak" data-t="${esc(l.th)}">${cntArt(i)}<span>${esc(i.rom)} ${NUM[x.n===2?2:1][1]} <b class="car">${esc(s.rom)}</b></span><small>${esc(l.en)}</small></button>`};
  return {ask:x.back?'You’ve met this counting word. How do you count the last one?':'How do you count the last one?',body:`<div class="cnttiles">${x.show.map(tile).join('')}</div><div class="card cntnext">${cntArt(x.i)}<div><p class="ans">${esc(x.i.rom)} ${NUM[x.n-1][1]} <b class="car" id="cntgap">…</b></p><p class="note">${esc(x.l.en)}</p></div></div>`,opts:[[cntOpt(s),1],...x.a.map(o=>[cntOpt(o),o.id==='an'&&cntAn(s,x.i)?1:0])]}}
 if(x.k==='same'){const o=(i,cl)=>`<span class="cntopt" data-cl="${cl.id}">${cntArt(i)}<b>${esc(i.rom)}</b><small>${esc(i.many)}</small></span>`;
  return {ask:`Which of these is also counted with ${esc(s.rom)}?`,opts:[[o(x.i,s),1],...x.a.map(a=>[o(a.i,a.s),0])]}}
 return {ask:'How do you say this?',body:`<div class="card"><p class="ans">${esc(x.l.en)}</p></div>`,one:1,opts:[[`<b>${esc(x.l.rom)}</b>`,1],...x.a.map(a=>[`<b data-cl="${a.order?'order':a.s.id}">${esc(a.rom)}</b>`,0])]}}
const cntOpt=s=>`<b data-cl="${s.id}">${esc(s.rom)}</b>`;
const cntTold=el=>el?.querySelector('[data-cl]')?.dataset.cl;
function cntMiss(x,b){const c=cntTold(b);
 if(c==='order')return '<p class="note">The thing comes first, then the number, then the counting word.</p>';
 const o=cntSet(c);if(x.k==='same'){const i=x.a.find(a=>a.s===o).i,l=cntOf(o,i,2);return `<p class="note">That one takes <b>${esc(o.rom)}</b>: ${esc(l.rom)}, ${esc(l.en)}.</p>`}
 if(c==='an')return `<p class="note">${x.s.living||x.s.an?'<b>an</b> is never used for people or animals.':`<b>an</b> is for small objects. It doesn’t work here${x.s.times?', because you’re counting times':''}.`}</p>`;
 return `<p class="note"><b>${esc(o.rom)}</b> is for things like ${esc(o.items.slice(0,2).map(i=>i.many).join(' and '))}.</p>`}
function cntAfter(x){const an=x.k==='next'&&cntTold($('#sheet .opts .yes'))==='an'&&x.s.id!=='an',gap=$('#cntgap');if(gap)gap.textContent=x.s.rom;
 return `${an?`<p class="note"><b>an</b> is fine when you’re speaking, and people will understand you. Most Thais would say <b>${esc(x.s.rom)}</b>.</p>`:''}${cntHeard(x.l)}${x.k==='use'?`<h3>You can also say</h3>${cntHeard(x.also)}${cntShare(x.s)}`:x.back?cntShare(x.s):''}`}
function cntScore(x,first){const f=cntFact(x.s);setKeep('count.'+x.s.id,x.back?{miss:first?0:1}:{miss:x.k==='next'?+!first:+(!!f.miss||!first),n:(f.n||0)+(x.k==='use')});say(x.l.th)}
function cntStart(){sprites().catch(()=>{});const met=MORE.count.filter(s=>cntFact(s).n);
 sheet('count','Counting things',`<p class="lead">Thai puts a counting word after the number, a bit like “two <b>cups</b> of tea”. You’ll see things that share one, guess the next, then use it to ask for something.</p>${bar(met.length,MORE.count.length)}<p class="hint">${met.length} of ${MORE.count.length} counting words used</p><button class="go" data-act="count-go">Start a round</button>${met.length?`<h3>Counting words you’ve used</h3><div class="wlist">${met.map(s=>`<div>${spk(s.th)}<span><b class="rom sm">${esc(s.rom)}</b><br>${esc(s.items.slice(0,4).map(i=>i.many).join(', ').replace(/^./,c=>c.toUpperCase()))}<br><small class="cntsmall">${esc(s.share)}</small></span></div>`).join('')}</div>`:''}<button class="soft wide" data-act="practice">Back</button>`)}
feature({id:'count',title:'Counting things',group:'Words',sub:()=>{const n=self.MORE?.count?MORE.count.filter(s=>cntFact(s).n).length:0;return n?`${n} of ${MORE.count.length} counting words used`:'Two of those, three of these'},start:cntStart,act:{'count-go':cntRound}});
