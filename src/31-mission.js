/* ---------- this week's mission: one small thing to do in Thai in real life ---------- */
// Saved: keep('mission.log') {l:[{k,w,id,how,paid}]}, one row per mission taken. w: the Monday it was for, how: did, tried, no or nothing yet.
// Notes stay in this browser alone (MS_NOTES below), because they can be about real people.
const MS_HOW={did:'Did it',tried:'Tried',no:'Not this week'}, MS_KEY=KEY+'-notes';
const msAll=()=>MORE.missions.flatMap(g=>g.list.map(m=>({...m,g}))), msLog=()=>keep('mission.log').l||[], msFind=id=>msAll().find(m=>m.id===id);
const msWeek=()=>wgWeek()[0], msPut=l=>setKeep('mission.log',{l:l.slice(-150)});
// Two devices can each have taken this week's mission before meeting online. If either copy was answered, that is the one to show.
const msNow=()=>{const l=msLog().filter(x=>x.w===msWeek()),z=l.at(-1);return z&&!z.how&&l.findLast(x=>x.how&&x.id===z.id)||z};
const msNoteKey=()=>local.who()?MS_KEY+'.'+local.who():MS_KEY;
// Notes written before signing in go to the first person who signs in here, as the rest of the progress does.
function msNotes(){const k=msNoteKey();let n=local.get(k);if(!n&&k!==MS_KEY){n=local.get(MS_KEY);if(n)try{localStorage.setItem(k,JSON.stringify(n));localStorage.removeItem(MS_KEY)}catch{}}return n||{}}
function msNote(k,t){const n=msNotes();if(t)n[k]=t.slice(0,300);else delete n[k];try{localStorage.setItem(msNoteKey(),JSON.stringify(n));return true}catch{return false}}
// The next one: never the one just swapped, new ones first, then those longest ago. The week decides, so two devices offer the same.
function msChoose(not=[]){const l=msLog(),last=id=>l.findLastIndex(x=>x.id===id),left=msAll().filter(m=>!not.includes(m.id)),pool=left.length?left:msAll(),fresh=pool.filter(m=>last(m.id)<0),from=fresh.length?fresh:pool.sort((a,b)=>last(a.id)-last(b.id)).slice(0,10);
 const seed=[...msWeek()+not.length+l.length].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);return from[seed%from.length].id}
const msTake=id=>msPut([...msLog(),{k:now().toString(36)+'-'+msLog().length,w:msWeek(),id}]);
let msOff=[], msSee='', msAt=''; // msSee: the past mission that is open, or ''. msAt: whichever is on screen
// The one on screen is the one an answer or a note belongs to, even if a new week has begun or another device has synced since it was opened.
const msCur=()=>msSee||(msNow()?.k===msAt?msAt:msSee=msAt);
document.addEventListener('input',e=>{if(e.target.id==='msnote')msNote(msCur(),e.target.value.trim())}); // kept while typing
function msStart(){if(!msNow()||!msFind(msNow().id))msTake(msChoose());msSee='';msPaint()}
const msDate=w=>new Date(w+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'});
function msPaint(){const l=msLog(),x=msSee?l.find(e=>e.k===msSee):msNow(),m=msFind(x.id),cur=!msSee,note=msNotes()[x.k]||'',past=l.filter(e=>e!==msNow()&&msFind(e.id)).length;msAt=x.k;
 sheet('mission',cur?'This week’s mission':`Mission from ${msDate(x.w)}`,`<p class="kick">${m.g.title}</p><p class="msdo">${esc(m.do)}</p>${cur&&!x.how?'<p class="hint">Any day this week, whenever it suits you.</p>':''}
 <h3>Lines to have ready</h3>${m.say.map(l=>taRow(l,mineLine(l))).join('')}
 ${cur&&!x.how?'<button class="soft wide" data-act="mission-swap">Give me a different one</button>':''}
 <h3>How did it go?</h3><div class="row3">${Object.entries(MS_HOW).map(([k,t])=>`<button data-act="mission-how" data-v="${k}" aria-pressed="${x.how===k}" class="${x.how===k?'yes':''}">${t}</button>`).join('')}</div>
 ${x.how?`<p class="hint" role="status">${{did:'Good. That’s real Thai with a real person.',tried:'Trying counts. Whatever they said back is worth remembering.',no:'That’s fine. It stays in your list if you want it later.'}[x.how]}</p><label class="msnote" for="msnote">A note for yourself, if you like<textarea id="msnote" rows="3" maxlength="300" placeholder="What they said, or a word you needed">${esc(note)}</textarea></label><p class="hint" id="mskept" role="status">Your note stays ${wd('in this browser','on this phone')} and isn’t sent anywhere.</p><button class="go" data-act="mission-note">Save</button>${cur?'<button class="soft wide" data-act="mission-another">Take another one</button>':''}`:''}
 ${past||!cur?`<button class="soft wide" data-act="mission-log">Past missions</button>`:''}`)}
function msHow(b){const v=b.dataset.v,l=msLog(),k=msCur(),x=l.find(e=>e.k===k),t=$('#msnote')?.value.trim(),first=v!=='no'&&!x.paid,counts=v!=='no'&&!l.some(e=>e.w===x.w&&e.paid);if(t!==undefined)msNote(k,t);
 msPut(l.map(e=>e.k===k?{...e,how:v,...(v!=='no'?{paid:1}:{})}:e));if(first){if(counts)reward(10);bump('mission');goalTick('mission');save();render()}
 const y=$('#body').scrollTop;msPaint();$('#body').scrollTop=y;const n=$(`#body [data-act=mission-how][data-v=${v}]`);n.focus({preventScroll:true});$('#body .go')?.scrollIntoView({block:'nearest'})}
function msSwap(){const x=msNow();if(x?.k!==msAt)return msStart();msOff.push(x.id);const all=msAll().length;if(msOff.length>=all)msOff=[x.id];msPut(msLog().map(e=>e.k===x.k?{...e,id:msChoose(msOff)}:e));msPaint()}
function msLogSheet(){const n=msNotes(),l=msLog().filter(e=>msFind(e.id)&&(e.how||e.w!==msWeek())).reverse();
 sheet('mission-log','Past missions',l.length?`<p class="lead">Open one to see its lines again or add a note.</p><div class="rows msrows">${l.map(e=>`<button data-act="mission-see" data-k="${e.k}"><small>${msDate(e.w)}${e.how?` · ${MS_HOW[e.how]}`:''}</small><strong>${esc(msFind(e.id).do)}</strong>${n[e.k]?`<span>${esc(n[e.k])}</span>`:''}</button>`).join('')}</div><button class="go" data-act="mission-back">Back to this week</button>`:'<p class="lead">Nothing here yet.</p><button class="go" data-act="mission-back">Back to this week</button>')}
feature({id:'mission',title:'This week’s mission',group:'Speak',sub:()=>{const x=msNow(),m=self.MORE?.missions&&x&&msFind(x.id);return m?esc(m.do):'One small thing to do in Thai, out in the world'},start:msStart,
 act:{'mission-swap':msSwap,'mission-how':msHow,'mission-note':()=>{const ok=msNote(msCur(),$('#msnote').value.trim());if(!ok)return $('#mskept').textContent=wd('Your browser didn’t let that be saved.','Your phone didn’t let that be saved.');toast('Saved.');msSee?msLogSheet():practice()},'mission-another':()=>{const t=$('#msnote')?.value.trim();if(t)msNote(msCur(),t);msSee='';msTake(msChoose(msLog().filter(e=>e.w===msWeek()).map(e=>e.id)));msPaint()},'mission-log':msLogSheet,'mission-see':b=>{msSee=b.dataset.k;msPaint()},'mission-back':msStart}});
