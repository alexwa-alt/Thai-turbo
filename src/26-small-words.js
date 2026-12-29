/* ---------- small words: the same sentence with a different small word. Compare how they come across, then choose one for a situation ---------- */
const smFor=x=>x.by?x.v:x.v.map(asHer), smOf=rom=>MORE.small.filter(x=>x.w===rom), smHere=p=>(self.MORE?.small||[]).filter(x=>x.place===p);
let smQ=[];
function smStart(){const l=MORE.small,n=metOf('small',l);
 sheet('small','Small words',`<p class="lead">One small word can turn an order into a favour, or a fact into a guess. Listen to the versions, then choose the one that suits the moment.</p><button class="go" data-act="small-go">${n?'Play seven more':'Start with seven'}</button><p class="hint">${n} of ${l.length} situations met. New ones and ones you missed come first.</p>
 <h3>Compare them first</h3><div class="rows">${MORE.smallWords.map((w,i)=>`<button data-act="small-word" data-i="${i}"><strong>${esc(w.rom)}</strong><small>${esc(w.en)}</small></button>`).join('')}</div>`)}
// One word at a time: tap a version to hear it and see what changes.
function smWord(i){const w=MORE.smallWords[i];
 sheet('small-w',w.rom,`<div class="ex">${spk(w.th,0,w.rom)}<div>${esc(w.en)}</div></div><p class="hint">Tap each version to hear it and see what changes.</p>${smOf(w.rom).map(x=>{const v=smFor(x);return `<section class="sm-c"><h3>${esc(x.b)}</h3><div class="sm-t">${v.map(l=>`<button data-act="small-cmp" data-id="${x.id}" data-i="${v.indexOf(l)}" aria-pressed="false">${oddOnes(l,v)}</button>`).join('')}</div><p class="sm-f" role="status" hidden></p></section>`}).join('')}<button class="go" data-act="small-go" data-w="${esc(w.rom)}">Practise ${esc(w.rom)}</button><button class="soft wide" data-act="small-list">All the small words</button>`)}
function smCompare(b){const box=b.closest('.sm-c'),l=smFor(MORE.small.find(x=>x.id===b.dataset.id))[b.dataset.i],f=box.querySelector('.sm-f');box.querySelectorAll('button[data-i]').forEach(x=>x.setAttribute('aria-pressed',x===b));f.innerHTML=`${esc(l.feel)} ${unsure(l)}`;f.hidden=false;say(l.th)}
function smGo({w,p}={}){const first=w?nextUp('small',smOf(w)):p?nextUp('small',smHere(p)):[],rest=nextUp('small',MORE.small.filter(x=>!first.includes(x)));smQ=[...first,...rest].slice(0,7);
 const shown={}; // each question's versions, in the order shown
 drill({id:'small',title:'Small words',items:smQ,again:()=>smGo({w,p}),
  card:x=>{const v=shown[x.id]=shuffle(smFor(x));return {body:`<p class="sm-s">${esc(x.s)}</p><p class="ask">${x.by?'Which would they say?':'Which would you say?'}<small>Listen to each one, then choose.</small></p><div class="opts one sm-o">${v.map((l,i)=>`<div>${spk(l.th)}<button data-act="drill-pick" data-i="${i}" data-ok="${l.feel===x.v[0].feel?1:0}">${oddOnes(l,v)}</button></div>`).join('')}</div>`,opts:[]}},
  miss:(x,b)=>{const l=shown[x.id][b.dataset.i];return `<p class="sm-r"><strong>${esc(l.rom)}</strong> ${esc(l.feel)} Try another.</p>`},
  score:(x,first)=>setKeep('small.'+x.id,{g:first?2:0}),
  after:x=>{document.querySelectorAll('#sheet .sm-o .spk').forEach(b=>b.disabled=false);const v=shown[x.id],best=v.find(l=>l.feel===x.v[0].feel);
   return `<div class="ex">${spk(best.th)}<div>${tapLine(best)}${esc(best.feel)}<br>${unsure(best)}</div></div><h3>The others</h3><ul class="sm-l">${v.filter(l=>l!==best).map(l=>`<li><strong>${esc(l.rom)}</strong> ${esc(l.feel)}</li>`).join('')}</ul>`}})}
feature({id:'small',title:'Small words',group:'Choosing what to say',sub:()=>{const n=self.MORE?.small?metOf('small',MORE.small):0;return n?`${n} of ${MORE.small.length} situations met`:'What ná, sì, nòi and friends do to a sentence'},start:smStart,
 here:p=>smHere(p).length?'Same sentence, different feeling':'',startHere:p=>smGo({p}),
 act:{'small-go':b=>smGo({w:b.dataset.w}),'small-word':b=>smWord(+b.dataset.i),'small-cmp':smCompare,'small-list':smStart}});
