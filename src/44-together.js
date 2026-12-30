/* ---------- words that go together: which verb goes with which thing, strings of verbs, and láew about now or later (MORE.together, chainOdd, chainOrder, laew) ---------- */
// Verbs run like Counting things: a round takes two English verbs, three questions each, and a look back at one from before. The other two sets are plain runs of seven.
// Saved: together.<verb> = {n: times finished, miss: 1 if it needs another go, p: the pair that was missed}, together.chain.<id> and together.laew.<id> = {g: 0 missed, 2 right}
const tgFact=g=>keep('together.'+g.id), tgPair=(g,id)=>g.p.find(p=>p.id===id);
const tgSay=(g,p,v=p.v)=>{const w=g.v[v];return g.first?{th:p.th+w.th,rom:`${p.rom} ${w.rom}`,en:p.all}:{th:w.th+p.th,rom:`${w.rom} ${p.rom}`,en:p.all}};
const tgHeard=l=>`<div class="ex">${spk(l.th)}<div>${tapLine(l)}${esc(l.en)}<br>${unsure(l)}</div></div>`;
const tgShare=g=>`<div class="tgshare"><h3>How Thai says “${esc(g.en)}”</h3><p>${esc(g.share)}</p></div>`;
const tgIs=(g,v)=>`<b>${esc(v)}</b> ${esc(g.v[v].is)}`, tgOpt=(v,t=v)=>`<b data-v="${esc(v)}">${esc(t)}</b>`, tgTold=b=>b.querySelector('[data-v]')?.dataset.v;
// Pairs that are wrong with a verb whatever you mean by them, so they can stand as wrong answers with no English to go by
const tgNot=(g,v)=>g.p.filter(p=>p.no.includes(v)&&!p.only.includes(v)), tgAsk=g=>g.p.filter(p=>tgNot(g,p.v).length>1);
function tgPick(n){const v=g=>{const f=tgFact(g);return f.miss?0:!f.n?1:2};return shuffle(MORE.together).sort((a,b)=>v(a)-v(b)||(v(a)===2?(tgFact(a).t||0)-(tgFact(b).t||0):0)).slice(0,n)}
function tgRound(){const two=tgPick(2),old=tgPick(MORE.together.length).find(g=>!two.includes(g)&&(tgFact(g).n||tgFact(g).miss)),items=[];
 for(const g of two){const f=tgFact(g),l=g.use[(f.n||0)%g.use.length],back=f.miss&&tgPair(g,f.p),rest=shuffle(g.p.filter(p=>p.id!==l.p&&p!==back)),a=back||rest.shift(),t=shuffle(tgAsk(g).filter(p=>p!==a))[0];
  items.push({k:'verb',g,p:a},t?{k:'thing',g,p:t}:{k:'verb',g,p:rest[0]},{k:'line',g,p:tgPair(g,l.p),l:asHer(l)})}
 if(old)items.push({k:'verb',g:old,p:tgPair(old,tgFact(old).miss&&tgFact(old).p)||shuffle(old.p)[0],back:1});
 for(const x of items){x.l??=tgSay(x.g,x.p);x.a=x.k==='thing'?shuffle(tgNot(x.g,x.p.v)).slice(0,3):shuffle(x.p.no)}
 drill({title:'Words that go together',items,again:tgRound,card:tgCard,miss:tgMiss,after:tgAfter,
  // A missed pair stays with its verb until you get that very pair right first time.
  score:(x,first)=>{const {g,p}=x,f=tgFact(g),r=!first?{miss:1,p:p.id}:f.p===p.id||!tgPair(g,f.p)?{miss:0}:{};if(x.k==='line')r.n=(f.n||0)+1;setKeep('together.'+g.id,r);say(x.l.th)},
  done:()=>`<div class="tgdone">${two.map(tgShare).join('')}</div>`})}
function tgCard({k,g,p,l,a}){
 if(k==='verb'){const gap='<b class="car" id="tggap">…</b>',t=esc(p.rom);return {ask:'Which verb goes here?',body:`<div class="card tgcard"><p class="note">${esc(p.all)}</p><p class="ans">${g.first?`${t} ${gap}`:`${gap} ${t}`}</p></div>`,opts:[[tgOpt(p.v),1],...a.map(v=>[tgOpt(v),0])]}}
 if(k==='thing')return {ask:`Which of these goes with ${esc(p.v)}?`,one:1,opts:[p,...a].map(o=>[`<b data-v="${o.id}">${esc(o.rom)}</b> <small>${esc(o.en)}</small>`,o===p?1:0])};
 return {ask:'How do you say this?',body:`<div class="card tgcard"><p class="ans">${esc(l.en)}</p></div>`,one:1,opts:[[tgOpt(p.v,l.rom),1],...a.map(v=>[tgOpt(v,tgSwap(l.rom,p.v,v)),0])]}}
const tgSwap=(rom,v,w)=>rom.split(' ').map(t=>t===v?w:t).join(' ');
function tgMiss({k,g,p},b){const v=tgTold(b);if(k==='thing'){const o=tgPair(g,v),l=tgSay(g,o);return `<p class="note">That one goes with <b>${esc(o.v)}</b>: ${esc(l.rom)}, ${esc(l.en)}.</p>`}
 return `<p class="note">${tgIs(g,v)}${p.only.includes(v)?` Here it would mean something other than “${esc(k==='line'?p.all:tgSay(g,p).en)}”, or nothing at all.`:''}</p>`}
function tgAfter({k,g,p,l,back}){const e=$('#tggap');if(e)e.textContent=p.v;return `${tgHeard(l)}<p class="note">${tgIs(g,p.v)}</p>${k==='line'||back?tgShare(g):''}`}

/* strings of verbs */
const tgChains=()=>[...MORE.chainOdd,...MORE.chainOrder];
// The words of the broken line, in the player's own way of speaking
function tgWords(x){const mine=asHer(x).rom.split(' ');let i=0;return x.w.map(w=>w.odd?w:{...w,rom:mine[i++]})}
function tgChainGo(){drill({title:'Strings of verbs',items:nextUp('together.chain',tgChains()),again:tgChainGo,
 card:x=>{if(x.w){const l=tgWords(x);return {ask:'One word doesn’t belong. Which?',body:`<div class="card tgcard"><p class="note">${esc(x.en)}</p><p class="ans tgline">${l.map(w=>w.tap?`<b>${esc(w.rom)}</b>`:esc(w.rom)).join(' ')}</p></div>`,keep:1,opts:l.filter(w=>w.tap).map(w=>[tgOpt(w.rom),w.odd?1:0])}}
  return {ask:'Which one is in the right order?',body:`<div class="card tgcard"><p class="ans">${esc(x.en)}</p></div>`,one:1,opts:[[esc(asHer(x).rom),1],...x.no.map((n,i)=>[`<span data-v="${i}">${esc(asHer({th:'',rom:n.rom}).rom)}</span>`,0])]}},
 miss:(x,b)=>`<p class="note">${x.w?`The line needs <b>${esc(tgTold(b))}</b>. Look for one that adds nothing, or that clashes with another.`:esc(x.no[tgTold(b)].why)}</p>`,
 after:x=>`${tgHeard(asHer(x))}${x.why?`<p class="note">${esc(x.why)}</p>`:''}`,
 score:(x,first)=>{setKeep('together.chain.'+x.id,{g:first?2:0});say(asHer(x).th)}})}

/* láew when it isn't about the past */
const tgOwn=x=>x.by?x:asHer(x);
function tgLaewGo(){drill({title:'About láew',items:nextUp('together.laew',MORE.laew),again:tgLaewGo,say:x=>tgOwn(x).th,
 card:x=>{const l=tgOwn(x);return {ask:x.by?'What are they telling you?':'What does it mean here?',body:`<p class="tgs">${esc(x.s)}</p><div class="card tgcard tgsaid">${spk(l.th)}<p class="ans">${esc(l.rom)}</p></div>`,one:1,opts:[[esc(x.en),1],...x.no.map(t=>[esc(t),0])]}},
 miss:x=>`<p class="note">${esc(MORE.laewKinds[x.k])}</p>`,after:x=>`${tgHeard(tgOwn(x))}<p class="note">${esc(MORE.laewKinds[x.k])}</p>`,
 score:(x,first)=>setKeep('together.laew.'+x.id,{g:first?2:0})})}

const tgMet=()=>MORE.together.filter(g=>tgFact(g).n);
function tgStart(){const met=tgMet(),c=tgChains(),n=metOf('together.chain',c),m=metOf('together.laew',MORE.laew);
 sheet('together','Words that go together',`<p class="lead">You wash dishes, clothes and hair. Thai uses three different verbs: láang, ság and sà. Learn each verb with the things it goes with.</p>${bar(met.length,MORE.together.length)}<p class="hint">${met.length} of ${MORE.together.length} English verbs done</p><button class="go" data-act="together-go">Start a round</button>
 <h3>Two more sets</h3><div class="rows"><button data-act="together-chain"><strong>Strings of verbs</strong><small>${n?`${n} of ${c.length} lines met`:'Go, buy, bring, give: which ones, and in what order'}</small></button><button data-act="together-laew"><strong>láew isn’t always the past</strong><small>${m?`${m} of ${MORE.laew.length} lines met`:'It often means “now”, “about to” or “not any more”'}</small></button></div>
 ${met.length?`<h3>Verbs you’ve done</h3>${met.map(g=>`<section class="tgmet"><h4>${esc(g.en.replace(/^./,c=>c.toUpperCase()))}</h4><div class="wlist">${g.p.map(p=>{const l=tgSay(g,p);return `<div>${spk(l.th)}<span><b class="rom sm">${esc(l.rom)}</b><br>${esc(l.en)}</span></div>`}).join('')}</div></section>`).join('')}`:''}<button class="soft wide" data-act="practice">Back</button>`)}
feature({id:'together',title:'Words that go together',group:'Building sentences',sub:()=>{const n=self.MORE?.together?tgMet().length:0;return n?`${n} of ${MORE.together.length} English verbs done`:'Wash dishes, wash clothes, wash hair: three verbs'},start:tgStart,act:{'together-go':tgRound,'together-chain':tgChainGo,'together-laew':tgLaewGo}});
