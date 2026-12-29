/* ---------- things to do with friends: one weekly goal between you, counted in days, and short voice notes ---------- */
// Shared with everyone who can open the game. Each person writes one document of their own in each place, named by their id, never by a name (rules: see README.md).
//   goal/<id>   {v:1, w: Monday of the week, n: days practised in it (5 at most), pick: 3, 4 or 5 days each}. It exists only while they are in the group
//   notes/<id>  {v:1, at, s: seconds, type, about, a: the sound as base64, re: id of whoever it answers, or none}
// Kept with your own progress: friends.goal {in, pick}, friends.me {tag}, friends.codes {by:{tag:{w,n}}}, friendnotes.heard {by:{id:at}}.
// Whatever comes from someone else may be wrong or hostile: it is checked here before use, and escaped when shown.

/* --- the group's progress, told so that nobody's quiet week shows --- */
const FR_PICK=[3,4,5], FR_TOP=5, frWhole=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
// mine: my days. others: each other person's days. each: days a person the group aims for. What comes back is all a screen may show.
// The rule: whatever is on screen, each of the others could have practised on 0, 1 or 2 days, or on more than that, but never for certain on fewer than 2.
//  - When the others add up to less than 3 days, it is told as if they had done 1, so 0 and 2 look the same.
//  - One person's days count up to a limit. Without it, someone who did nearly all of it alone could tell that the rest did nothing.
//  - With fewer than three people there is never a number, only a rough step.
function frGroup(mine,others,each,codes=[]){if(!others.length)[others,codes]=[codes,[]];const n=others.length+codes.length+1,goal=n*each,top=Math.min(FR_TOP,goal-3),c=x=>Math.min(x,top),add=l=>l.reduce((a,x)=>a+c(x),0),rest=add(others),low=others.length>0&&rest<3,sum=c(mine)+add(codes)+(low?1:rest); // codes: days a friend sent you, so you know them already, and they can't help to hide someone who joined. With nobody joined, a quiet week still isn't rubbed in
 if(n<2)return {n,goal};const done=!low&&sum>=goal,part=sum/goal,step=done?3:part<.35?0:part<.7?1:2;return {n,goal,step,...(n>2&&others.length!==1&&!low?{sum}:{})}}
const FR_STEP=['Just started','About halfway','Nearly there','Reached'];

/* --- being online: who I am, and whether I may save --- */
let frN=null, frJob=null, frLate=false, frQ=Promise.resolve(); // frN: null until known, {} when there is no shared saving here
function frNet(){if(frJob)return frJob;setTimeout(()=>{frLate=true;frPaint();fnPaint()},1e4);
 return frJob=(async()=>{try{const [db,user]=await Promise.all([service('db'),service('user')]),id=user&&await user.id();if(!db||!id)return frN={};
  const may=user.can?await user.can('data.write'):null,edit=user.canEdit?await user.canEdit():false;return frN={db,user,id,write:may!==false,edit:edit===true}}catch{return frN={}}})()}
const frNever=e=>/^(invalid_argument|revoked|not_granted|capability_|transform_error)/.test(e?.code);
// One write at a time. Resolves to '' when it worked, 'never' when this account may not, 'full', or 'later'.
const frDo=f=>frQ=frQ.then(async()=>{try{await f();return ''}catch(e){if(frNever(e)){if(frN)frN.write=false;return 'never'}return e?.code==='quota_exceeded'?'full':'later'}});
const FR_WHY={never:'This account can look but can’t save anything here.',full:'There’s no room left online. Whoever runs the game can clear some.',later:'That didn’t go through. Check your connection and try again.'};

/* --- the shared goal --- */
let frRows=null, frUn=null, frBad=false, frSent='', frSaid=''; // frRows: everyone in the group, once the online copy has answered
const frMon=w=>typeof w==='string'&&/^\d{4}-\d\d-\d\d$/.test(w)&&new Date(w+'T12:00').getDay()===1&&wgYmd(new Date(w+'T12:00'))===w;
const frRow=s=>{const d=s.data();return d&&typeof d==='object'&&d.v===1&&frMon(d.w)&&frWhole(d.n,0,7)&&FR_PICK.includes(d.pick)?{id:s.id,w:d.w,n:d.n,pick:d.pick}:null};
const frDays=()=>Math.min(FR_TOP,wgWeek().filter(d=>wgDid(d,'any')).length);
const frIn=()=>!!frRows?.some(r=>r.me), frMe=()=>frRows?.find(r=>r.me);
const frPick=()=>frMe()?.pick||(FR_PICK.includes(keep('friends.goal').pick)?keep('friends.goal').pick:3);
function frWatch(){frNet().then(n=>{if(!n.db||frUn)return frPaint();frBad=false;
 frUn=n.db.collection('goal').onSnapshot(s=>{if(s.metadata?.fromCache||s.metadata?.hasPendingWrites)return;
  frRows=s.docs.filter(d=>d.exists!==false).map(d=>{const r=frRow(d),me=d.id===n.id;return me?{pick:3,w:'',n:-1,...r,me}:r}).filter(Boolean);
  const now1=frIn()?1:0;if((keep('friends.goal').in||0)!==now1)setKeep('friends.goal',{in:now1});frSync();frPaint()},
  ()=>{frUn=null;frBad=true;frPaint()})}).catch(()=>{frUn=null;frBad=true;frPaint()})}
// Sends my days only if I'm in the group and there is something new to say. A week with nothing in it is never sent.
const frNewer=(a,b)=>a>b&&Date.parse(a)-Date.parse(b)<8*DAY; // the group's copy is from a week that has begun elsewhere but not here
function frSync(){if(!frIn()||!on('friends')||!frN?.write)return;const w=wgWeek()[0],m=frMe(),n=frDays();if(frNewer(m.w,w)||n<=(m.w===w?m.n:m.n<0?-1:0))return;frSend(m.pick)}
function frSend(pick){return frDo(async()=>{if(!frIn())return;const m=frMe(),w=wgWeek()[0],n=Math.max(frDays(),m.w===w?m.n:0),d={v:1,w,n,pick},j=flat(d);if(j===frSent)return;await frN.db.doc('goal/'+frN.id).set(d);frSent=j})}
async function frJoin(){const n=await frNet();if(!n.db)return frPaint();const d={v:1,w:wgWeek()[0],n:frDays(),pick:frPick()},no=await frDo(()=>n.db.doc('goal/'+n.id).set(d));
 if(!no){frSent=flat(d);frRows=[...(frRows||[]).filter(r=>!r.me),{...d,me:true}];setKeep('friends.goal',{in:1});frWatch()}frSaid=no?FR_WHY[no]:'You’re in.';frPaint()}
async function frLeave(){const no=await frDo(async()=>{await frN.db.doc('goal/'+frN.id).delete();frRows=(frRows||[]).filter(r=>!r.me);frSent=''});
 if(!no)setKeep('friends.goal',{in:0});frSaid=no?'You’re still in: '+FR_WHY.later:'You’ve left, and what was saved about your week is deleted.';frPaint()}
const frBusy=async(b,f)=>{b.disabled=true;await f();b.disabled=false};
async function frChoose(b){const p=+b.dataset.n;setKeep('friends.goal',{pick:p});if(frIn()){const m=frMe(),was=m.pick;m.pick=p;const no=await frSend(p);if(no){m.pick=was;frSaid=FR_WHY[no]}}frPaint()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)frSync()});
$('#sheet').addEventListener('close',()=>{if(on('friends')&&keep('friends.goal').in){if(!frUn)frWatch();frSync()}});
setTimeout(()=>{if(on('friends')&&keep('friends.goal').in)frWatch()},4000);

/* --- without shared saving: a message to send, and a code to paste. WK-<whose>-<week>-<days><check> --- */
const FR_A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', frSum=t=>{let h=7;for(const c of t)h=(h*33+c.charCodeAt(0))%1024;return FR_A[h>>5]+FR_A[h&31]};
const frWkNo=w=>Math.round(Date.parse(w)/DAY/7).toString(36).toUpperCase().padStart(4,'0');
function frTag(){let t=keep('friends.me').tag;if(!/^[A-Z2-9]{4}$/.test(t||'')){t=[...crypto.getRandomValues(new Uint8Array(4))].map(x=>FR_A[x&31]).join('');setKeep('friends.me',{tag:t})}return t}
const frCode=(tag=frTag(),w=wgWeek()[0],n=frDays())=>{const b=`${tag}-${frWkNo(w)}-${n}`;return `WK-${b}${frSum(b)}`};
const frMsg=()=>{const n=wgWeek().filter(d=>wgDid(d,'any')).length;return `${n?`I practised on ${wgDays(n)} this week.`:'I’m starting my Thai for this week.'} Together?\n${frCode()}`};
const frCodes=()=>Object.values(keep('friends.codes').by||{}).filter(r=>r?.w===wgWeek()[0]&&frWhole(r.n,0,FR_TOP));
function frAdd(){const box=$('#frpaste'),say=t=>{$('#frmsg').textContent=t},w=wgWeek()[0],by={},all=[...box.value.toUpperCase().replace(/[‐-―]/g,'-').matchAll(/WK-([A-Z2-9]{4})-([0-9A-Z]{4})-([0-5])([A-Z2-9]{2})(?![0-9A-Z])/g)].filter(m=>frSum(`${m[1]}-${m[2]}-${m[3]}`)===m[4]);
 if(!all.length)return say('There’s no code in that. It starts with WK, near the end of your friend’s message.');
 const others=all.filter(m=>m[1]!==frTag()),fit=others.filter(m=>m[2]===frWkNo(w));if(!others.length)return say('That’s your own code. Send it to a friend, and paste theirs here.');if(!fit.length)return say('That code is from a different week. Ask your friend for this week’s.');
 const old=keep('friends.codes').by||{};for(const k in old)if(old[k]?.w===w||Date.parse(old[k]?.w)>now()-35*DAY)by[k]=old[k];
 for(const m of fit)if(by[m[1]]||Object.keys(by).length<40)by[m[1]]={w,n:+m[3]};setKeep('friends.codes',{by});box.value='';say('Added. If your friend practises more this week, a new code replaces this one.');frPaint()}
function frDrop(){const by={...keep('friends.codes').by};for(const k in by)by[k]={w:by[k]?.w,n:null};setKeep('friends.codes',{by});$('#frmsg').textContent='Taken out.';frPaint()}

/* --- the screen --- */
// The easier goal wins when people differ: the middle choice, or the lower of the two in the middle.
function frNow(){const w=wgWeek()[0],in1=frIn(),l=in1?frRows:[],p=(in1?l.map(r=>r.pick):[frPick()]).sort((a,b)=>a-b),m=frMe();
 return frGroup(Math.max(frDays(),m?.w===w?m.n:0),l.filter(r=>!r.me).map(r=>r.w===w?r.n:0),p[(p.length-1)>>1],frCodes().map(r=>r.n))}
const frLine=g=>g.sum!==undefined?g.step===3?`Reached: ${g.sum} days`:`${g.sum} of ${g.goal} days`:FR_STEP[g.step];
function frCard(){const g=frNow();if(g.n<2)return frIn()?'<div class="card"><p class="ans">You’re the first one here</p><p>The group’s progress appears when a friend joins.</p></div>':'';
 return `<div class="card frcard"><p class="ans">${frLine(g)}</p>${g.sum!==undefined?`<span class="frbar" aria-hidden="true"><i style="width:${Math.min(100,g.sum/g.goal*100)}%"></i></span>`:`<span class="frsteps" aria-hidden="true">${FR_STEP.map((_,i)=>`<i class="${i<=g.step?'on':''}"></i>`).join('')}</span>`}<p>${g.n===2?'The two':`The ${g.n}`} of you, Monday to Sunday. The goal is ${g.goal} days between you.</p></div>
 <p class="hint">${g.sum===undefined?g.n<3?'With two of you this stays rough on purpose, so neither can tell if the other had a quiet week.':'It stays rough while one friend’s week could be worked out from it.':'Only the total is shown, never who did what.'} Up to ${Math.min(FR_TOP,g.goal-3)} days each count.</p>`}
const frPicks=()=>`<div class="row3 frpick">${FR_PICK.map(n=>`<button data-act="friends-pick" data-n="${n}" aria-pressed="${frPick()===n}" class="${frPick()===n?'yes':''}">${n} days</button>`).join('')}</div>`;
function frOnline(){const said=`<p class="hint" role="status">${frSaid}</p>`;
 if(!frN)return `<p class="hint" role="status">${frLate?'Online sharing hasn’t answered yet. The message below works without it.':'Looking for your group…'}</p>`;
 if(!frN.db)return '<p class="hint">Joining online isn’t possible here. You can do the same thing with a message, below.</p>';
 if(frIn())return `<h3>Days each, in a normal week</h3>${frPicks()}<p class="hint">If you choose differently, the group uses the middle choice.</p><button class="soft wide" data-act="friends-leave">Leave the group</button>${said}`;
 if(frBad)return '<p class="hint">Couldn’t reach the group just now. The message below works without it.</p>';
 if(!frRows)return `<p class="hint" role="status">${frLate?'The group hasn’t answered yet. The message below works without it.':'Looking for your group…'}</p>`;
 const n=frRows.length,here=n?`${n===1?'One person has':`${n} people have`} joined so far.`:'Nobody has joined yet.';
 if(!frN.write)return `<p class="hint">${here} This account can look but can’t save anything here, so you can’t join online. Use the message below instead.</p>${said}`;
 return `<h3>Join the group</h3><p>${here}</p><div class="frplain"><p><b>What others see:</b> that one more person has joined, and how the whole group is doing. The game never shows anyone your days.</p><p><b>What is saved:</b> your account’s id, the week, how many days you practised in it (5 at most) and the goal you choose. It’s kept online where other people who can open this game could look it up if they tried, along with when it last changed. Leaving deletes it.</p></div><p><b>Days each, in a normal week</b></p>${frPicks()}<button class="go" data-act="friends-join">Join</button>${said}`}
// Only the parts that changed are drawn again, so a message you are typing or a button you are on is left alone.
function frPaint(){if(screen!=='friends'||!$('#frgroup'))return;const f=document.activeElement,k=f?.dataset?.act,n=f?.dataset?.n,had1=k&&$('#fronline').contains(f);put($('#frgroup'),frCard());put($('#fronline'),frOnline());
 if(had1&&!document.activeElement?.dataset?.act)($(`#fronline [data-act="${k}"]${n?`[data-n="${n}"]`:''}`)||$('#fronline button')||$('#body')).focus({preventScroll:true});
 $('#frdrop').hidden=!frCodes().length;if(document.activeElement!==$('#frtext'))$('#frtext').value=frMsg()}
function frOpen(){frSaid='';sheet('friends','A week together',`<p class="lead">One goal for the week between you and your friends, counted in days practised. Any practice makes a day.</p><div id="frgroup" aria-live="polite"></div><div id="fronline"></div>
 <h3>Send a message</h3><p>This works with anyone who plays. It tells your friend how many days you practised, so send it only if you’re happy with that.</p><textarea id="frtext" rows="3" aria-label="Message to send"></textarea><button class="soft wide" data-act="friends-copy">Copy the message</button>
 <h3>Add a friend’s days</h3><p>Paste their message, or just the code. It counts on your screen only. Skip this for a friend who has joined the group above.</p><textarea id="frpaste" rows="3" maxlength="4000" aria-label="A friend’s message or code" placeholder="WK-…"></textarea><button class="soft wide" data-act="friends-add">Add their days</button><p class="hint" id="frmsg" role="status"></p><button class="link" id="frdrop" data-act="friends-drop">Take out the days I pasted</button>`);
 frPaint();frWatch();frSync()}
let frWk='';setInterval(()=>{const w=wgWeek()[0];if(frWk&&frWk!==w)frPaint();frWk=w},3e4); // a new week starts by itself
async function frCopy(){const t=$('#frtext');try{await navigator.clipboard.writeText(t.value);toast('Copied. Paste it into any chat.')}catch{t.focus();t.select();toast('Copying was blocked here. The message is selected, so copy it yourself.')}}
feature({id:'friends',title:'A week together',group:'With friends',about:'If you’ve joined a group, leave it first. Switching this off doesn’t take you out',sub:()=>{if(!frIn()&&!frCodes().length)return 'One weekly goal with friends, counted in days';const g=frNow();return g.n<2?'You’re the first one here':frLine(g)},start:frOpen,
 act:{'friends-join':b=>frBusy(b,frJoin),'friends-leave':b=>frBusy(b,frLeave),'friends-pick':frChoose,'friends-copy':frCopy,'friends-add':frAdd,'friends-drop':frDrop}});

/* ---------- voice notes: say something for up to 20 seconds, and a friend guesses what it was about ---------- */
const FN_MAX=20, FN_KEEP=14*DAY, FN_RAW=112e3, FN_B64=15e4, FN_ABOUT=120;
// mp4 first, because iPhones and laptops both play it.
const FN_ASK=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'], fnAsk=()=>{try{return FN_ASK.find(t=>MediaRecorder.isTypeSupported(t))}catch{}};
const fnCan=()=>pmCan()&&!!self.MediaRecorder&&!!fnAsk();
// The first bytes have to match the type it claims.
const FN_HEAD={'audio/mp4':h=>h.slice(4,8)==='ftyp','audio/webm':h=>h.startsWith('\x1a\x45\xdf\xa3'),'audio/ogg':h=>h.startsWith('OggS')};
const fnLine=t=>String(t).replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu,' ').replace(/\s+/g,' ').trim().slice(0,FN_ABOUT);
function fnRow(s){const d=s.data(),bad={id:s.id,bad:true};try{if(!d||d.v!==1||!Number.isFinite(d.at)||d.at<now()-FN_KEEP||d.at>now()+DAY||!Object.hasOwn(FN_HEAD,d.type)||!Number.isFinite(d.s)||d.s<1||d.s>FN_MAX+1||typeof d.about!=='string'||!fnLine(d.about))return bad;
  if(typeof d.a!=='string'||d.a.length<24||d.a.length>FN_B64||!/^[A-Za-z0-9+/]+={0,2}$/.test(d.a)||!FN_HEAD[d.type](atob(d.a.slice(0,16))))return bad;
  return {id:s.id,at:d.at,s:Math.round(d.s),type:d.type,about:fnLine(d.about),a:d.a,re:typeof d.re==='string'&&d.re.length<200?d.re:''}}catch{return bad}}
let fnRows=null, fnUn=null, fnBad=false, fnNames={}, fnGone=false, fnAt=null, fnSaid=''; // fnAt: the note that is open
let fnRec=null, fnTake=null, fnDraft='', fnRe='', fnA=null; // fnRec: recording now. fnTake: recorded, not shared yet. fnRe: whom it answers. fnA: playing now
const fnMine=()=>fnRows?.find(r=>r.id===frN?.id), fnList=()=>(fnRows||[]).filter(r=>r.id!==frN?.id&&(!r.bad||frN?.edit)).sort((a,b)=>(b.at||0)-(a.at||0));
const fnName=id=>esc(String(fnNames[id]||'').slice(0,60)||'Someone'), fnAgo=t=>{const d=Math.max(0,Math.round((Date.parse(today())-Date.parse(wgYmd(new Date(t))))/DAY));return d?d===1?'yesterday':`${d} days ago`:'today'}, fnSec=s=>`${s} ${s===1?'second':'seconds'}`;
function fnWatch(){frNet().then(n=>{if(!n.db||fnUn||!/^friendnote/.test(screen))return fnPaint();fnBad=false;fnUn=n.db.collection('notes').limit(200).onSnapshot(s=>{if(s.metadata?.fromCache||s.metadata?.hasPendingWrites)return;fnRows=s.docs.filter(d=>d.exists!==false).map(d=>({...fnRow(d),old:d.data()?.at<now()-FN_KEEP}));
  // My own note, once it is past its time, is deleted for good.
  if(fnMine()?.old&&!fnGone){fnGone=true;frDo(()=>n.db.doc('notes/'+n.id).delete())}
  fnPaint();fnWho();if(screen==='friendnote'&&fnAt&&!fnRows.some(r=>r.id===fnAt.id&&r.at===fnAt.at))fnTaken()},()=>{fnUn=null;fnBad=true;fnPaint()})}).catch(()=>{fnUn=null;fnBad=true;fnPaint()})}
// Names are looked up each time and never kept.
async function fnWho(){const ids=[...new Set((fnRows||[]).flatMap(r=>[r.id,r.re]).filter(Boolean))];if(!ids.length||!frN?.user?.profiles)return;try{const p=await frN.user.profiles(ids),o={};for(const i of ids)if(typeof p?.[i]?.name==='string')o[i]=p[i].name;fnNames=o;fnPaint()}catch{}}

/* --- playing --- */
function fnQuiet(){const a=fnA;fnA=null;if(!a)return;clearTimeout(a.cut);a.el.onended=a.el.onerror=null;a.el.pause();URL.revokeObjectURL(a.url);if(a.b.isConnected){a.b.textContent=a.was;a.b.setAttribute('aria-pressed',false)}}
// done('') after the whole of it has played, done('broken') if this device can't make sound out of it.
function fnPlay(b,blob,done){if(fnRec)return toast('Stop the recording first.');if(fnA){const same=fnA.b===b;fnQuiet();if(same)return}hush();const el=new Audio(),a=fnA={el,b,url:URL.createObjectURL(blob),was:b.textContent},end=x=>{if(fnA!==a)return;fnQuiet();done?.(x)};
 b.textContent='Stop';b.setAttribute('aria-pressed',true);el.onended=()=>end('');el.onerror=()=>end('broken');el.onplaying=()=>{a.cut??=setTimeout(()=>end(''),(FN_MAX+2)*1000)};el.src=a.url;el.play().catch(e=>{if(e?.name==='NotSupportedError')end('broken');else if(fnA===a){fnQuiet();toast('That didn’t play. Tap Listen again.')}})}
const fnBlob=r=>new Blob([Uint8Array.from(atob(r.a),c=>c.charCodeAt(0))],{type:r.type});

/* --- recording. The microphone is on only while the button is red --- */
function fnDiscard(){const r=fnRec;fnRec=null;if(!r)return;r.off=true;fnRelease(r);fnMinePaint()}
function fnRelease(r){clearInterval(r.id);try{if(r.mr?.state!=='inactive')r.mr?.stop()}catch{}r.st?.getTracks().forEach(t=>t.stop())}
const FN_MIC={NotFoundError:'No microphone was found on this device.',NotReadableError:'Another app may be using the microphone. Close it, then try again.',NotAllowedError:'The microphone isn’t allowed on this page. If you’ve just allowed it, press Record again. Otherwise you can send your friend an ordinary voice message.'};
async function fnRecord(){if(fnRec)return fnRec.mr?fnRec.end():fnDiscard();fnQuiet();hush();fnSaid='';const r=fnRec={parts:[],size:0};fnMinePaint();
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});if(fnRec!==r)return st.getTracks().forEach(t=>t.stop()); // closed while the browser was asking
  r.st=st;const mr=r.mr=new MediaRecorder(st,{mimeType:fnAsk(),audioBitsPerSecond:32000}),t0=performance.now(),secs=()=>(performance.now()-t0)/1000;
  r.end=()=>{if(r.s)return;r.s=secs();fnRelease(r)};
  mr.ondataavailable=e=>{if(e.data?.size){r.parts.push(e.data);r.size+=e.data.size;if(r.size>88e3&&!r.s){r.short=true;r.end()}}};
  mr.onstop=()=>{r.s??=secs();fnRelease(r);if(r.off||fnRec!==r)return;fnRec=null;const type=(mr.mimeType||fnAsk()).split(';')[0].replace('video/','audio/'),blob=new Blob(r.parts,{type});
   if(r.s<1||!blob.size)fnSaid='That was too short to keep. Try again.';else if(blob.size>FN_RAW)fnSaid='That came out too big to share. Try a shorter one.';else{fnTake={blob,type,s:Math.max(1,Math.min(FN_MAX,Math.round(r.s)))};if(r.short)fnSaid='It stopped a little early to keep it small enough to share.'}fnMinePaint()};
  mr.onerror=()=>{if(fnRec===r){fnDiscard();fnSaid='The recording stopped by itself. Try again.';fnMinePaint()}};
  mr.start(1000);r.id=setInterval(()=>{const t=secs(),c=$('#fnclock');if(c)c.textContent=`${Math.min(FN_MAX,Math.floor(t))} of ${FN_MAX} seconds`;if(t>=FN_MAX)r.end()},200);fnMinePaint();
 }catch(e){if(fnRec===r){fnDiscard();fnSaid=FN_MIC[e?.name]||'The microphone didn’t start. Press Record to try again.';fnMinePaint()}else fnRelease(r)}}
async function fnShare(b){const about=fnLine(fnDraft),t=fnTake;if(!about){fnSaid='Add a line about it first, so your friend can check their guess.';fnMinePaint();return $('#fnabout')?.focus()}
 b.disabled=true;fnQuiet();const a=b64(await t.blob.arrayBuffer());if(a.length>FN_B64){fnSaid='That came out too big to share. Try a shorter one.';b.disabled=false;return fnMinePaint()}
 const at=now(),no=await frDo(()=>frN.db.doc('notes/'+frN.id).set({v:1,at,s:t.s,type:t.type,about,a,...(fnRe?{re:fnRe}:{})}));
 if(no){fnSaid=no==='never'?'This account can’t save anything here. Send your friend an ordinary voice message instead.':FR_WHY[no];b.disabled=false;return fnMinePaint()}
 fnTake=null;fnDraft='';fnRe='';fnGone=false;fnSaid=`Shared. It can be heard until ${new Date(at+FN_KEEP).toLocaleDateString('en-GB',{day:'numeric',month:'long'})}.`;goalTick('voicenote');save();fnMinePaint()}
async function fnRemove(b){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to remove it for everyone';return}b.disabled=true;const id=b.dataset.id||frN.id,no=await frDo(()=>frN.db.doc('notes/'+id).delete());if(no){b.disabled=false;delete b.dataset.sure;b.textContent=id===frN.id?'Take it down':'Remove it';return toast(FR_WHY[no])}
 
 fnRows=(fnRows||[]).filter(r=>r.id!==id);if(screen==='friendnote')fnOpen();toast('Removed.');fnPaint(1)}

/* --- the screens --- */
const FN_ELSE='Send your friend an ordinary voice message in any chat app instead. Ask them to guess what it was about before you tell them.';
function fnTheirs(){if(!frN||frN.db&&!fnRows&&!fnBad)return `<p class="hint" role="status">${frLate?'Voice notes haven’t answered yet. Check your connection.':'Looking for voice notes…'}</p>`;
 if(!frN.db)return `<p>Voice notes need online saving, which isn’t available here.</p><p>${FN_ELSE}</p>`;if(fnBad)return '<p class="hint">Couldn’t fetch the voice notes just now. Close this and open it again to retry.</p>';
 const l=fnList(),heard=keep('friendnotes.heard').by||{};if(!l.length)return '<p class="hint">Nothing here yet. Notes from friends appear by themselves.</p>';
 return `<div class="rows">${l.map(r=>r.bad?`<div class="fnbad"><strong>${fnName(r.id)}</strong><small>An old or broken note. Only you can see this line.</small><button class="link" data-act="fn-remove" data-id="${esc(r.id)}">Remove it</button></div>`
  :`<button data-act="fn-see" data-id="${esc(r.id)}"><strong>${fnName(r.id)}</strong><small>${heard[r.id]===r.at?'Heard':'New'}. ${fnSec(r.s)}, ${fnAgo(r.at)}${r.re===frN.id?'. A reply to you':''}</small></button>`).join('')}</div>`}
function fnOwn(){const said=`<p class="hint" role="status">${fnSaid}</p>`;if(!frN?.db)return '';if(!frN.write)return `<h3>Send one</h3><p>This account can listen but can’t save anything here. ${FN_ELSE}</p>${said}`;
 const m=fnMine(),up=m&&!m.old?`<div class="fnup"><p><b>Up now:</b> ${m.bad?'a note that can’t be played':`${esc(m.about)}. ${fnSec(m.s)}, ${fnAgo(m.at)}`}</p><div class="row2">${m.bad?'':'<button data-act="fn-mine">Listen</button>'}<button data-act="fn-remove">Take it down</button></div></div>`:'';
 if(!fnCan())return `<h3>Your note</h3>${up}<p>Recording isn’t possible in this app. Open the game in a web browser to record, or do it another way. ${FN_ELSE}</p>${said}`;
 const go=!!fnRec?.mr;return `<h3>${fnRe?`Your reply to ${fnName(fnRe)}`:'Your note'}</h3>${up}<p>Say something in Thai, for up to ${FN_MAX} seconds: what you ate, where you’re going, what you can see.</p>
 <button class="wide ${go?'go rec':fnTake?'soft':'go'}" data-act="fn-rec" aria-pressed="${go}">${fnRec?go?'Recording. Press to stop':'Starting…':fnTake?'Record again':'Record'}</button>${go?`<p class="fnclock" id="fnclock">0 of ${FN_MAX} seconds</p>`:''}
 ${fnTake?`<button class="soft wide" data-act="fn-back">Listen back</button><label class="fnlabel" for="fnabout">What is it about, in a few words? Your friend sees this after listening.<input id="fnabout" maxlength="${FN_ABOUT}" autocomplete="off" value="${esc(fnDraft)}"></label>
 <p class="frplain"><b>Everyone who can open this game can hear this note,</b> not just one friend, and can see it’s from you. It disappears from the game after 14 days, or when you take it down. After 14 days the recording itself is deleted the next time you open Voice notes.${m&&!m.old?' It replaces the note you have up now.':''}</p><button class="go" data-act="fn-share">Share it with everyone here</button>`:''}${said}`}
function fnMinePaint(){const e=$('#fnown');if(screen!=='friendnotes'||!e)return;const f=document.activeElement,k=e.contains(f)&&(f.id?'#'+f.id:f.dataset.act&&`#fnown [data-act="${f.dataset.act}"]`),at=f?.selectionStart;put(e,fnOwn());
 if(k&&!e.contains(document.activeElement)){const n=$(k)||$('#fnown button');n?.focus({preventScroll:true});if(at!=null&&n?.setSelectionRange)n.setSelectionRange(at,at)}}
function fnPaint(all){if(screen!=='friendnotes'||!$('#fntheirs'))return;const f=document.activeElement,id=$('#fntheirs').contains(f)&&f.dataset.id;if(!f?.dataset?.sure||all)put($('#fntheirs'),fnTheirs());if(id&&!$('#fntheirs').contains(document.activeElement))($(`#fntheirs [data-id="${CSS.escape(id)}"]`)||$('#body')).focus({preventScroll:true});
 if(all||!fnRec&&!(fnA&&$('#fnown').contains(fnA.b))&&!($('#fnown').contains(f)&&f.dataset.sure))fnMinePaint()} // a recording or a sound in progress isn't interrupted
function fnOpen(){fnSaid='';fnAt=null;sheet('friendnotes','Voice notes',`<p class="lead">A friend says something short in Thai. You listen, guess what it was about, then check.</p><div id="fntheirs"></div><div id="fnown"></div>`);fnPaint();fnWatch();fnWho()}
function fnSee(b){const r=fnList().find(r=>r.id===b.dataset.id&&!r.bad);if(!r)return fnPaint();fnAt=r;
 sheet('friendnote',`From ${String(fnNames[r.id]||'').slice(0,60)||'someone'}`,`<p class="lead">Listen as often as you like. What do you think it’s about?</p><button class="go" data-act="fn-hear">Listen</button><p class="hint">${fnSec(r.s)}, ${fnAgo(r.at)}</p><label class="fnlabel" for="fnguess">Your guess, in Thai or English. Only you see it.<input id="fnguess" maxlength="200" autocomplete="off"></label><div id="fnafter" aria-live="polite"><p class="hint">Listen to the end once, then you can check.</p></div>${frN.edit?`<button class="link" data-act="fn-remove" data-id="${esc(r.id)}">Remove this note</button>`:''}<button class="soft wide" data-act="fn-all">Back</button>`)}
function fnHear(b){const r=fnAt;fnPlay(b,fnBlob(r),x=>{if(fnAt!==r||!$('#fnafter')||$('#fnafter .ans'))return;if(x){$('#fnafter').innerHTML='<p>This device can’t play this note. Another browser or a laptop may be able to.</p>';return}
 $('#fnafter').innerHTML='<button class="soft wide" data-act="fn-check">Show what it was about</button>'})}
function fnCheck(){const g=fnLine($('#fnguess')?.value||''),r=fnAt,by=keep('friendnotes.heard').by||{};setKeep('friendnotes.heard',{by:Object.fromEntries([...Object.entries(by).filter(([k,t])=>k!==r.id&&t>now()-FN_KEEP),[r.id,r.at]])});goalTick('voiceheard');save();
 $('#fnafter').innerHTML=`<div class="card"><p class="note">It was about</p><p class="ans">${esc(r.about)}</p>${g?`<p class="note">You guessed: ${esc(g)}</p>`:''}</div><button class="go" data-act="fn-reply">Reply with your own</button>`;$('#fnafter .go').focus({preventScroll:true});$('#fnafter').scrollIntoView({block:'nearest'})}
function fnTaken(){fnQuiet();const b=$('[data-act=fn-hear]');if(b)b.disabled=true;$('#fnafter').innerHTML='<p>This note has been taken down or replaced.</p>'}
document.addEventListener('input',e=>{if(e.target.id==='fnabout'){fnDraft=e.target.value;if(fnSaid&&fnLine(fnDraft)){fnSaid='';$('#fnown [role=status]').textContent=''}}});
// Sound and microphone stop whenever this screen does: the sheet is closed, shows something else, or the page is hidden.
const fnStop=()=>{fnQuiet();fnDiscard();if(!$('#sheet').open||!/^friendnote/.test(screen)){fnUn?.();fnUn=null}};
$('#sheet').addEventListener('close',fnStop);new MutationObserver(()=>{if(fnA||fnRec||fnUn&&!/^friendnote/.test(screen))fnStop()}).observe($('#body'),{childList:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){fnQuiet();fnDiscard()}});
feature({id:'friendnotes',title:'Voice notes',group:'With friends',sub:'Hear a friend say something short, and guess what it was about',start:fnOpen,
 act:{'fn-rec':fnRecord,'fn-back':b=>fnPlay(b,fnTake.blob,x=>{if(x){fnSaid='This device couldn’t play that back. Try recording again.';fnMinePaint()}}),'fn-share':fnShare,'fn-mine':b=>{const m=fnMine();if(m&&!m.bad)fnPlay(b,fnBlob(m),x=>x&&toast('This device can’t play that note.'))},'fn-remove':fnRemove,'fn-see':fnSee,'fn-hear':fnHear,'fn-check':fnCheck,'fn-all':fnOpen,
  'fn-reply':()=>{fnRe=fnAt?.id||'';fnOpen();$('#fnown').scrollIntoView({block:'start'});$('#fnown button')?.focus({preventScroll:true})}}});
