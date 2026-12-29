/* ---------- everyday or formal? The same thing said to a friend, to someone you're polite with, and to an official (MORE.formal) ---------- */
// Two questions take turns: who is this line for, and which line is for this person. Saved per item: formal.<id> = {g: 0 missed, 2 right}
const FM_FEEL={f:{e:'Too casual here. It’s how you’d talk to a friend.',o:'Much too casual here. It’s how you’d talk to a friend.'},
 e:{f:'Polite, but a bit stiff between close friends.',o:'Polite enough, but plain. This calls for a step up.'},
 o:{f:'Far too formal. A close friend would think you were joking.',e:'Not rude at all, just more formal than you need here.'}};
const FM_IS={f:'Casual',e:'Everyday polite',o:'Formal'};
const fmFor=x=>x.v.map(l=>({...(x.by?l:S.set.me==='f'&&l.she?{...l,th:l.she[0],rom:l.she[1]}:asHer(l)),en:x.en,who:l.who||MORE.formalPeople[l.l]}));
const fmOf=id=>MORE.formal.filter(x=>x.w===id), fmUp=t=>t.replace(/^./,c=>c.toUpperCase());
const fmList=(v,best)=>`<h3>The other${v.length>2?'s':''}</h3><ul class="sm-l">${v.filter(l=>l!==best).map(l=>`<li>${spk(l.th)}<span><strong>${esc(l.rom)}</strong> ${FM_IS[l.l]}: ${esc(l.who)}. ${unsure(l)}</span></li>`).join('')}</ul>`;
function fmGo(w){const first=w?nextUp('formal',fmOf(w)):[],l=[...first,...nextUp('formal',MORE.formal.filter(x=>!first.includes(x)))].slice(0,7),flip=Math.random()*2|0;
 // An everyday polite line would do for several people, so "who is this for?" is only asked of the casual and the formal ones.
 const items=l.map((x,i)=>{const v=fmFor(x),who=(i+flip)%2,can=who?v.filter(l=>l.l!=='e'):v;return {x,v,who,t:can[Math.random()*can.length|0]}});
 drill({title:'Everyday or formal',items,again:()=>fmGo(w),say:q=>q.who?q.t.th:'',
  card:q=>{const by=q.x.by;
   if(q.who)return {ask:by?'Who says this to you?':'Who is this said to?',body:`<div class="card fmcard">${spk(q.t.th)}<div><p class="ans">${esc(q.t.rom)}</p><p class="note">${esc(q.x.en)}</p></div></div>`,one:1,opts:q.v.map(l=>[`<span data-l="${l.l}">${esc(fmUp(l.who))}</span>`,l===q.t?1:0])};
   q.o=shuffle(q.v);return {body:`<p class="ask">${by?`Which comes from ${esc(q.t.who)}?`:`Which would you say to ${esc(q.t.who)}?`}<small>“${esc(q.x.en)}”${by?'':' Pick the best fit.'}</small></p><div class="opts one sm-o">${q.o.map(l=>`<div>${spk(l.th)}<button data-act="drill-pick" data-l="${l.l}" data-ok="${l===q.t?1:0}">${oddOnes(l,q.v)}</button></div>`).join('')}</div>`,opts:[]}},
  miss:(q,b)=>{const l=b.dataset.l||b.querySelector('[data-l]').dataset.l,o=q.v.find(v=>v.l===l);
   return `<p class="sm-r">${q.x.by?(q.who?`You’d hear something else from ${esc(o.who)}: <b>${esc(o.rom)}</b>`:`That’s how it comes from ${esc(o.who)}.`):q.who?`For ${esc(o.who)}: ${esc(FM_FEEL[q.t.l][l].replace(/^./,c=>c.toLowerCase()))}`:esc(FM_FEEL[l][q.t.l])} Try another.</p>`},
  score:(q,first)=>setKeep('formal.'+q.x.id,{g:first?2:0}),
  after:q=>{document.querySelectorAll('#sheet .sm-o .spk').forEach(b=>b.disabled=false);if(!q.who)say(q.t.th);return `<div class="ex">${spk(q.t.th)}<div>${tapLine(q.t)}${FM_IS[q.t.l]}: ${esc(q.t.who)}.<br>${unsure(q.t)}</div></div>${fmList(q.v,q.t)}`}})}
function fmStart(){const l=MORE.formal,n=metOf('formal',l);
 sheet('formal','Everyday or formal?',`<p class="lead">Asking a friend for a pen and asking an official for one take different words. Compare them first, or go straight in.</p><button class="go" data-act="formal-go">${n?'Play seven more':'Start with seven'}</button><p class="hint">${n} of ${l.length} met. New ones and ones you missed come first.</p>
 <h3>Compare them first</h3><div class="rows">${MORE.formalWords.map(w=>`<button data-act="formal-word" data-id="${w.id}"><strong>${esc(w.title)}</strong><small>${esc(fmOf(w.id).slice(0,2).map(x=>x.en).join(' '))}</small></button>`).join('')}</div>`)}
function fmWord(id){const w=MORE.formalWords.find(w=>w.id===id);
 sheet('formal-w',w.title,`<p class="lead">${esc(w.note)}</p><p class="hint">Tap each version to hear it and see who it’s for.</p>${fmOf(id).map(x=>{const v=fmFor(x);return `<section class="sm-c"><h3>${esc(x.en)}</h3><div class="sm-t">${v.map((l,i)=>`<button data-act="formal-cmp" data-id="${x.id}" data-i="${i}" aria-pressed="false">${oddOnes(l,v)}</button>`).join('')}</div><p class="sm-f" role="status" hidden></p></section>`}).join('')}<button class="go" data-act="formal-go" data-w="${id}">Practise these</button><button class="soft wide" data-act="formal-list">Back to the list</button>`)}
function fmCompare(b){const box=b.closest('.sm-c'),x=MORE.formal.find(x=>x.id===b.dataset.id),l=fmFor(x)[b.dataset.i],f=box.querySelector('.sm-f');box.querySelectorAll('button[data-i]').forEach(y=>y.setAttribute('aria-pressed',y===b));
 f.innerHTML=`<b>${FM_IS[l.l]}.</b> ${x.by?'From':'For'} ${esc(l.who)}. ${unsure(l)}`;f.hidden=false;say(l.th)}
feature({id:'formal',title:'Everyday or formal?',group:'Choosing what to say',sub:()=>{const n=self.MORE?.formal?metOf('formal',MORE.formal):0;return n?`${n} of ${MORE.formal.length} met`:'The same request to a friend, a shopkeeper and an official'},start:fmStart,
 act:{'formal-go':b=>fmGo(b.dataset.w),'formal-word':b=>fmWord(b.dataset.id),'formal-cmp':fmCompare,'formal-list':fmStart}});
