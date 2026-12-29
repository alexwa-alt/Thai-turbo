/* ---------- a gentle weekly goal: nothing is lost if you miss it, and the game never says so ---------- */
// keep('goal.set') {n: days a week, 0 for none, what: which kind of practice makes a day}. Days themselves are read from S.days.
const wgYmd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// The seven dates of a week, Monday first, by the player's own clock. back: how many weeks ago. Counting in dates, not hours, so a change of clocks can't shift a day.
const wgWeek=(back=0,at=new Date(now()))=>[0,1,2,3,4,5,6].map(i=>wgYmd(new Date(at.getFullYear(),at.getMonth(),at.getDate()-(at.getDay()+6)%7-back*7+i)));
const WG_SAY=/^(talk|tell|mission)$/, WG_WORDS=/^(rev|new)$/;
const WG_WHAT={any:['Anything you finish','A review, a symbol, a chat, a story, a game',()=>true],words:['Working on words','Reviewing words or learning new ones',k=>WG_WORDS.test(k)],
 say:['Speaking','A conversation, a story told aloud or a mission',k=>WG_SAY.test(k)||k.endsWith('.talk')],extra:['Extra practice','Anything finished from the Extra practice list',k=>!WG_WORDS.test(k)&&!/^(talk|e_)|\./.test(k)]};
const wgSet=()=>{const g=keep('goal.set');return {n:g.n,what:WG_WHAT[g.what]?g.what:'any'}};
// Learning a symbol and the check of what has stuck keep their own dates, so they are looked up there.
function wgDid(d,what=wgSet().what){const x=S.days[d]||{};if(Object.keys(x).some(k=>k!=='nudged'&&x[k]&&WG_WHAT[what][2](k)))return true;
 return what==='any'&&Object.values(S.gr).some(g=>g.first===d)||/any|extra/.test(what)&&(keep('check.log').l||[]).some(r=>r.d===d)}
const wgCount=w=>w.filter(d=>wgDid(d)).length, wgDays=n=>`${n} ${n===1?'day':'days'}`;
const wgDots=w=>`<span class="wgdots" role="img" aria-label="${w.some(d=>wgDid(d))?'Practised on '+w.map((d,i)=>wgDid(d)?['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]:'').filter(Boolean).join(', '):'A week from Monday to Sunday'}">${w.map((d,i)=>`<i class="${wgDid(d)?'on':''} ${d===today()?'now':''}"></i>`).join('')}</span>`;
// Told each time an activity is finished. Reaching the number you chose gets one quiet line that week.
function goalTick(kind){if(kind)day()[kind]??=1;const g=wgSet(),w=wgWeek();if(!g.n||!on('goal')||keep('goal.met').w===w[0]||!wgDid(today())||wgCount(w)<g.n)return;setKeep('goal.met',{w:w[0]});const n=wgCount(w);toast(`That makes ${wgDays(n)} this week, ${n>g.n?`and you planned ${g.n}`:'as you planned'}.`)}
function wgSheet(){const g=wgSet(),y=screen==='goal'?$('#body').scrollTop:0,old=[1,2,3,4].map(b=>wgWeek(b)).filter(wgCount);
 const pick=(k,v,t,s)=>{const yes=g[k]===v;return `<button data-act="goal-pick" data-k="${k}" data-v="${v}" aria-pressed="${yes}" class="${yes?'yes':''}"><b>${t}</b>${s?`<small>${s}</small>`:''}</button>`};
 sheet('goal','Your week',`<p class="lead">Choose a number of days that would feel easy in a normal week. It’s only for you. If a week goes another way, nothing changes.</p>
 <div class="card wgweek"><div class="wgnames" aria-hidden="true">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div>${wgDots(wgWeek())}<p>${wgCount(wgWeek())?`${wgDays(wgCount(wgWeek()))} so far this week`:'This week, Monday to Sunday'}</p></div>
 <h3>Days a week</h3><div class="opts wgn">${pick('n',0,'None')}${[1,2,3,4,5].map(n=>pick('n',n,n)).join('')}</div>
 ${g.n?`<h3>What counts as a day</h3><div class="opts one">${Object.entries(WG_WHAT).map(([k,x])=>pick('what',k,x[0],x[1])).join('')}</div>`:''}
 ${old.length?`<h3>Recent weeks</h3><div class="wgold">${old.map(w=>`<div><span>From ${new Date(w[0]+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'})}</span>${wgDots(w)}</div>`).join('')}</div>`:''}
 <button class="go" data-act="practice">Done</button>`);$('#body').scrollTop=y}
feature({id:'goal',title:'Your week',group:'How it’s going',sub:()=>{const g=wgSet();return g.n===0?'No goal. You can choose one at any time':(wgDots(wgWeek())+(g.n?`Aiming for ${wgDays(g.n)}`:'Choose how many days a week, or none'))},start:wgSheet,
 act:{'goal-pick':b=>{const {k,v}=b.dataset;setKeep('goal.set',{[k]:k==='n'?+v:v});wgSheet();$(`#body [data-k=${k}][data-v="${v}"]`)?.focus({preventScroll:true})}}});
