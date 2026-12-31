/* ---------- the phrasebook: what to say in everyday situations, with the lines you've saved yourself (data/phrases.js) ---------- */
// Saved: one entry for each line you keep, keep('phr.<id>') {th,rom,en,own (the situation of yours it came from),at}, or {gone:1} once it's taken out
const phKeys=()=>Object.keys(S.x).filter(k=>k.startsWith('phr.')&&S.x[k].th&&!S.x[k].gone).sort((a,b)=>S.x[b].at-S.x[a].at);
const phKeyOf=th=>phKeys().find(k=>S.x[k].th===th);
// A phrase by its reference: where in the game the line lives. Yours to say, so it follows how you speak
const phLine=ref=>{const [a,b]=ref.split('.'),l=a==='stuck'?STUCK[b-1]?.[0]:/^\d+$/.test(a)?MORE.lessons[a-1]?.l[b-1]?.[1]:MORE.easy[a]?.[b];return l&&{...asHer(l),was:l}};
const phLines=id=>id==='mine'?phKeys().map(k=>({...S.x[k],k,was:S.x[k]})):MORE.phrases.find(p=>p.id===id).l.split(' ').map(phLine).filter(Boolean);
const phName=id=>id==='mine'?'Phrases you’ve saved':MORE.phrases.find(p=>p.id===id).t;
// Under any line, once a word in it has been tapped
const savePhrase=d=>!on('phrases')||privNow()?'':phKeyOf(d.th)?'<span class="hint">In your phrasebook</span>':'<button class="link" data-act="phr-keep">Save this phrase</button>';
// The situation of your own that is on screen, so that what you saved from it goes when it does
const phOwn=()=>(screen==='ownplay'?os?.id:[chat?.id,lastTalk?.id].find(id=>id&&ownTalk(id)))||'';
function phKeep(b){const d=b.closest('.taps').dataset,own=phOwn();if(!phKeyOf(d.th))setKeep('phr.'+now().toString(36)+Math.random().toString(36).slice(2,5),{th:d.th,rom:d.rom,en:d.en,at:now(),...own&&{own}});
 b.outerHTML='<span class="hint">Saved in your phrasebook, under Learn, Speak.</span>'}
function phDrop(b){setKeep(b.dataset.k,{th:'',rom:'',en:'',own:'',gone:1});phKeys().length?phOpen('mine'):phList()}

function phList(){const n=phKeys().length,row=(id,t,s)=>`<button data-act="phr-open" data-id="${id}"><strong>${t}</strong><small>${s}</small></button>`;
 sheet('phrases','Phrasebook',`<p class="lead">Things you can say as they are. Pick a situation before you go out, and say each one a few times.</p>${n?`<div class="rows one">${row('mine','Phrases you’ve saved',`${n} saved`)}</div>`:''}<div class="rows duo">${MORE.phrases.map(p=>row(p.id,p.t,p.s)).join('')}</div>${n?'':'<p class="hint">You can add your own. In any conversation, tap a word in a line, then “Save this phrase”.</p>'}`)}
function phOpen(id){const l=phLines(id);if(!l.length)return phList();
 sheet('phrset',phName(id),`<button class="go" data-act="phr-go" data-id="${id}">Practise saying ${l.length===1?'it':'them'}</button><div class="phrs">${l.map(x=>`<div class="ex">${spk(x.th)}<div>${tapLine(x)}<p class="phen">${esc(x.en)}</p>${unsure(x.was)}${x.k?`<button class="link" data-act="phr-drop" data-k="${x.k}">Take it out</button>`:''}</div></div>`).join('')}</div>${listOut(phName(id),l)}<button class="soft wide" data-act="phr-list">All situations</button>`)}

/* saying them: the English, your go, then the Thai. One you couldn't say comes round once more */
let phq=null; // {id, q: the lines left, n: how many there were, i, open}
function phGo(id){const q=shuffle(phLines(id));if(!q.length)return phList();phq={id,q,n:q.length,i:0,open:0,late:new Set()};phCard()}
function phCard(){const l=phq.q[phq.i];if(!l)return phEnd();
 sheet('phrgo',`${phName(phq.id)}: ${phq.i+1} of ${phq.q.length}`,phq.open?`<p class="ask">Was it something like this?</p><div class="card"><div class="lines mid">${spk(l.th)}${tapLine(l)}</div><p>${esc(l.en)}</p>${unsure(l.was)}${hearMine(l,lineSecs(l))}</div><div class="row2"><button data-act="phr-no">Not yet</button><button class="yes" data-act="phr-yes">I can say it</button></div>`
  :`<p class="ask">Say this in Thai, out loud</p><div class="card"><p class="ans">${esc(l.en)}</p></div><button class="go" data-act="phr-show">Show me the Thai</button>`);
 $(phq.open?'#body .yes':'#body .go')?.focus({preventScroll:true})}
function phNext(ok){const l=phq.q[phq.i];if(!ok&&!phq.late.has(l)){phq.late.add(l);phq.q.push(l)}phq.i++;phq.open=0;phCard()}
function phEnd(){const {id,n}=phq;phq=null;reward(5);bump('drill');goalTick('drill');save();render();
 sheet('done','That’s all of them',`<p class="lead">You went through ${n===1?'one phrase':`${n} phrases`}. They’re easier the second time, so come back just before you need them.</p><ul class="tally"><li><strong>5</strong> coins earned</li></ul><button class="go" data-act="phr-open" data-id="${id}">See them again</button><button class="soft wide" data-act="phr-list">All situations</button>`)}

/* a list to take away: copied as text, or printed. Used here and by Words by topic */
let taking=null;
function listOut(title,l){taking={title,l};return `<div class="row2 takeaway"><button data-act="list-copy">Copy the list</button><button data-act="list-print">Print it</button></div><p class="hint" id="takesay" role="status"></p>`}
const listText=()=>`${taking.title}\n\n${taking.l.map(x=>`${x.rom}\n${x.th}\n${x.en}`).join('\n\n')}`;
async function listCopy(b){try{await navigator.clipboard.writeText(listText());b.textContent='Copied'}catch{$('#takesay').innerHTML=`Copying was blocked here. Select the text below instead.<textarea readonly rows="8" aria-label="The list">${esc(listText())}</textarea>`;$('#takesay textarea').select()}}
// Some apps show the game in a frame that isn't allowed to print, and nothing says so. If printing never starts, say what to do instead
function listPrint(){let began=0;const yes=()=>{began=1},p=document.createElement('div');p.id='printout';p.innerHTML=`<h1>${esc(taking.title)}</h1><table>${taking.l.map(x=>`<tr><td><b>${esc(x.rom)}</b></td><td lang="th">${esc(x.th)}</td><td>${esc(x.en)}</td></tr>`).join('')}</table><p>Yak Rian</p>`;
 $('#printout')?.remove();document.body.append(p);addEventListener('beforeprint',yes,{once:true});try{print()}catch{}
 setTimeout(()=>{removeEventListener('beforeprint',yes);const s=$('#takesay');if(!began&&s)s.textContent='Printing isn’t allowed here. Copy the list, paste it into a document, and print that.'},400)}
addEventListener('afterprint',()=>$('#printout')?.remove());

feature({id:'phrases',title:'Phrasebook',group:'Speak',about:'What to say in everyday situations, and phrases you’ve saved.',sub:()=>{const n=phKeys().length;return n?`Everyday situations, and ${n} you’ve saved`:'What to say in a taxi, at the clinic, at home'},start:phList,
 act:{'phr-list':phList,'phr-open':b=>phOpen(b.dataset.id),'phr-keep':phKeep,'phr-drop':phDrop,'phr-go':b=>phGo(b.dataset.id),'phr-show':()=>{phq.open=1;const l=phq.q[phq.i];phCard();say(l.th)},'phr-yes':()=>phNext(1),'phr-no':()=>phNext(0),'list-copy':listCopy,'list-print':listPrint}});
