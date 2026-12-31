/* ---------- saved state ---------- */
const blank=()=>({v:1,cards:{},sort:{},intro:{},gr:{},own:{},days:{},fixes:{},tutor:{},mine:{},talks:{},x:{},seen:{},q:{q:0,s:-1,n:0},st:{},earn:0,spent:0,set:{subs:true,voice:'auto',rate:.85,signs:false,t:0}});
let wiped=false, S=blank(), uid=null, had=null, ref=null, remoteRead=false, saving=false, dirty=false, owed=false, timer=0, syncNote='Saving on this device only';
const KEY='naa-dee-v1';
// Two copies of what an activity keeps for itself: the newer one wins item by item, and nothing finished on either device is dropped.
function mergeX(x,y){if(!x||!y)return x||y;const [old,nu]=(y.t||0)>(x.t||0)?[x,y]:[y,x],o={...old,...nu};if(old.by&&nu.by){o.by={...old.by,...nu.by};for(const k in nu.by){const p=old.by[k],q=nu.by[k];if(p?.times>q?.times)o.by[k]=p;if(p?.mine&&q?.mine)o.by[k]={...o.by[k],mine:[...new Set([...p.mine,...q.mine])]}}} // times only ever grows
 if(Array.isArray(old.l)&&Array.isArray(nu.l)){const id=r=>r.k||flat(r),has=new Set(nu.l.map(id)),was=new Map(old.l.map(r=>[id(r),r])),at=r=>r.w||r.d||'';o.l=[...old.l.filter(r=>!has.has(id(r))),...nu.l.map(r=>({...was.get(id(r)),...r}))];if(o.l.length>nu.l.length)o.l.sort((a,b)=>at(a)<at(b)?-1:at(a)>at(b)?1:0)}return o}
// A situation of your own (src/55) is taken whole from one copy. Once removed it stays removed, so what you wrote can’t come back from another device.
const wholeRow=(x,y)=>!x||!y?x||y:x.gone?x:y.gone?y:(y.t||0)>(x.t||0)?y:x;
// A chat’s n counts every time you got past it, sk how many of those were skipped.
const chatsHad=t=>(t?.n||0)-(t?.sk||0);
// A symbol’s record only ever grows, so an older device can’t undo what you have learnt. A card you have reviewed beats a brand new one for the same word.
// A card dated by a clock that ran ahead would beat every later review, so one with more reviews behind it wins over it.
function mergeOne(k,x,y){const late=(p,q)=>k==='cards'&&p.t>now()+DAY&&!(q.t>now()+DAY)&&(q.reps||0)>(p.reps||0),[old,nu]=late(x,y)||!late(y,x)&&(y.t||0)>(x.t||0)?[x,y]:[y,x];
 if(k==='cards')return !old.reps===!nu.reps||nu.reps?nu:old;if(k==='talks'){const n=Math.max(x.n||0,y.n||0),had=Math.max(chatsHad(x),chatsHad(y));return {...nu,n,...(n>had||nu.sk)&&{sk:n-had}}}if(k!=='gr')return nu;
 // z: when this symbol was put back among the lessons on purpose. That beats an older copy that still has it as known.
 const back=[[x,y],[y,x]].find(([p,q])=>p.z&&p.z>(q.z||0)&&p.z>(q.t||0)&&!q.first&&!q.r);if(back)return back[0];
 const o={...old,...nu,ok:Math.max(x.ok||0,y.ok||0)};if(old.r&&nu.r)o.r={...old.r,...nu.r};if(old.first&&nu.first&&old.first<nu.first)o.first=old.first;return o}
// Coins. Each device counts what it has earned in a row of its own, x['coins.<device>'].n, and what was paid for each thing is in x['coins.paid'].by.
// S.earn and S.spent stay the totals: those rows, plus whatever is from before there were any. Joining two copies takes the larger of each row, so the same copy can come back any number of times.
let dev='';const device=()=>{if(!dev){try{dev=localStorage.getItem(KEY+'-device')||''}catch{}if(!/^\w{6,12}$/.test(dev)){dev=Math.random().toString(36).slice(2,10).padEnd(8,'0');try{localStorage.setItem(KEY+'-device',dev)}catch{}}}return dev};
const sum=l=>l.reduce((n,v)=>n+(+v||0),0), earnRow=i=>/^coins\.(?!paid$)/.test(i);
const rowsEarned=s=>sum(Object.keys(s.x||{}).filter(earnRow).map(i=>s.x[i].n)), rowsPaid=s=>sum(Object.values(s.x?.['coins.paid']?.by||{}));
function mergeCoins(o,a,b){const most=f=>Math.max(f(a),f(b));
 for(const i in o.x)if(earnRow(i))o.x[i]={...o.x[i],n:most(s=>+s.x?.[i]?.n||0)};
 const p=a.x?.['coins.paid']?.by,q=b.x?.['coins.paid']?.by;if(p&&q)for(const i in p)if(i in q)o.x['coins.paid'].by[i]=Math.min(p[i],q[i]); // bought on both: you pay once, the lower price
 o.earn=most(s=>(s.earn||0)-rowsEarned(s))+rowsEarned(o);o.spent=most(s=>(s.spent||0)-rowsPaid(s))+rowsPaid(o);
 o.earn=Math.max(o.earn,o.spent)} // the same coins spent on two devices: you keep both things and owe nothing
function earn(n){joinTabs();S.earn+=n;const i='coins.'+device();S.x[i]={n:(S.x[i]?.n||0)+n,t:now()}}
function spend(id,n){joinTabs();S.spent+=n;const p=S.x['coins.paid'];S.x['coins.paid']={by:{...p?.by,[id]:n},t:now()}}
function merge(a,b){const o=blank();if(!a)return b;if(!b)return a;
 for(const k of ['cards','sort','gr','fixes','tutor','mine','talks'])for(const i of new Set([...Object.keys(a[k]||{}),...Object.keys(b[k]||{})])){const x=a[k]?.[i],y=b[k]?.[i];if(x||y)o[k][i]=!x?y:!y?x:mergeOne(k,x,y)}
 for(const i of new Set([...Object.keys(a.x||{}),...Object.keys(b.x||{})]))o.x[i]=/^(own|paint)\./.test(i)?wholeRow(a.x?.[i],b.x?.[i]):mergeX(a.x?.[i],b.x?.[i]);
 for(const s of [a,b])for(const i in s.seen||{}){o.seen[i]??={};for(const p in s.seen[i])o.seen[i][p]=Math.max(o.seen[i][p]||0,s.seen[i][p])}
 for(const k of ['intro','own'])for(const s of [a,b])for(const i in s[k]||{})o[k][i]=Math.min(o[k][i]||Infinity,s[k][i]);
 for(const s of [a,b])for(const d in s.days||{}){o.days[d]??={};for(const n in s.days[d])o.days[d][n]=Math.max(o.days[d][n]||0,s.days[d][n])}
 const qv=x=>x?.q?x.q.q*1e4+(x.q.s+1)*1e2+x.q.n:-1;o.q={...o.q,...(qv(b)>qv(a)?b.q:a.q)};
 const sv=x=>x?x.e*1e4+(x.s+1)*1e2+x.n:-1;for(const s of [a,b])for(const i in s.st||{})if(!o.st[i]||sv(s.st[i])>sv(o.st[i])||sv(s.st[i])===sv(o.st[i])&&(s.st[i].t||0)>(o.st[i].t||0))o.st[i]=s.st[i]; // furthest along wins
 for(const i in o.st)for(const s of [a,b]){const p=s.st?.[i],l=STORIES.find(x=>x.id===i)?.eps;if(p&&l&&o.st[i].k?.length)o.st[i]={...o.st[i],k:o.st[i].k.filter(id=>p.k?.includes(id)||l.findIndex(e=>e.id===id)>=p.e)}} // an episode played on one device isn't skipped
 mergeCoins(o,a,b);
 const [old,nu]=(b.set?.t||0)>(a.set?.t||0)?[a.set,b.set]:[b.set,a.set];o.set={...o.set,...old,...nu};return o} // a choice made on only one device is kept
// The bedside lamp once shared its id with the temple lantern: keep it for anyone who bought it.
// What you did in each place is only needed day by day for a couple of months. After that one shared record, "past", is enough.
function tidy(s){const old=now()-60*DAY;for(const d in s.days){if(d==='past'||!(Date.parse(d)<old))continue;for(const k in s.days[d])if(k.includes('.')){(s.days.past??={})[k]=1;delete s.days[d][k]}}
 for(const m of Object.values(s.mine))if(/[฀-๿]/.test(m.rom||''))m.rom=m.rom.replace(/[฀-๿]+/g,'');
 // Anyone who said they read Thai already can read the symbols added since.
 const at=LETTERS.slice(0,24);if(at.every(l=>s.gr[l.c]?.kept&&!s.gr[l.c].first))for(const l of LETTERS)s.gr[l.c]??={ok:3,met:1,kept:1,t:now()};
 if(s.own.kohmfai){s.own.kohmhua??=s.own.kohmfai;delete s.own.kohmfai}if(s.set.goal==='kohmfai')s.set={...s.set,goal:'kohmhua'};return fixSaved(s)} // fixSaved: lines the tutor has corrected since (src/40)
// uid: whose progress this page holds. had: what this page last read or wrote in the browser.
const local={get(k=KEY){try{const j=localStorage.getItem(k);if(k===KEY)had=j;return JSON.parse(j)}catch{return null}},put(k=KEY){try{const j=JSON.stringify(S);localStorage.setItem(k,j);had=j;return true}catch{return false}},who(id){try{return id?localStorage.setItem(KEY+'-who',id):localStorage.getItem(KEY+'-who')}catch{return null}}};
// The game may be open in two tabs. If the other one has saved since, the two are combined instead of one writing over the other.
// If somebody else has signed in there meanwhile, this page keeps to its own person’s copy.
function joinTabs(){const who=local.who(),k=uid&&who&&who!==uid?KEY+'.'+uid:KEY;try{const j=localStorage.getItem(k);if(j&&j!==had)S=tidy(merge(S,JSON.parse(j)))}catch{}return k}
function putLocal(){return local.put(joinTabs())}
// The online copy may hold 256 KB at most, and review cards written out in full would pass that. So each one travels as a short list
// of numbers: when it changed, then due and last review measured from that, then the schedule's own figures.
const wire=s=>{const kc={},n=x=>Math.round((x||0)*1e4)/1e4;for(const k in s.cards){const c=s.cards[k],t=c.t||0;kc[k]=[t,c.due-t,c.last_review?t-c.last_review:null,n(c.stability),n(c.difficulty),c.elapsed_days||0,c.scheduled_days||0,c.learning_steps||0,c.reps||0,c.lapses||0,c.state||0]}return JSON.parse(JSON.stringify({...s,cards:{},kc}))};
const unwire=d=>{const cards={...d.cards};for(const k in d.kc||{}){const [t,due,last,stability,difficulty,elapsed_days,scheduled_days,learning_steps,reps,lapses,state]=d.kc[k];if(!(cards[k]?.t>t))cards[k]={due:t+due,stability,difficulty,elapsed_days,scheduled_days,learning_steps,reps,lapses,state,last_review:last===null?null:t-last,t}}return {...d,cards}};
// Someone who has met every word would still pass the limit, so a big save is squeezed into one text, z.
const BIG=2e5, squeeze=async w=>{const j=JSON.stringify(w);if(new Blob([j]).size<BIG)return w;try{return {v:1,z:b64(await zip(j,CompressionStream))}}catch{return w}};
const unsqueeze=async z=>JSON.parse(new TextDecoder().decode(await zip(Uint8Array.from(atob(z),c=>c.charCodeAt(0)),DecompressionStream)));
// If paintings are what makes it too big, the biggest stay in this browser only.
const fitting=async s=>{let w=await squeeze(s);const l=Object.keys(s.x).filter(k=>k.startsWith('paint.')&&s.x[k].p).sort((a,b)=>s.x[a].p.length-s.x[b].p.length);while(l.length&&new Blob([JSON.stringify(w)]).size>24e4){delete s.x[l.pop()];w=await squeeze(s)}return w};
// The same facts may come back with their parts in another order. That is no difference.
const flat=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:a>b?1:0)):x);
let sent='', wait=15000;
const saveIn=ms=>{clearTimeout(timer);timer=setTimeout(push,ms)};
function save(){if(wiped)return;if(!putLocal()&&!remoteRead){syncNote=wd('This browser isn’t letting the game save. Copy your progress from the Menu before you close it.','This phone isn’t letting the game save. Copy your progress from the Menu before you close it.');paintSync()}dirty=true;saveIn(1200)}
async function push(){if(wiped||!ref||!remoteRead||saving||!dirty&&!owed)return;saving=true;dirty=owed=false;let again=0;
 try{const w=await fitting(wire(S));sent=flat(w);await ref.set(w);syncNote='Saved to your Claude account';wait=15000;again=300}
 catch(e){dirty=true;if(/^(invalid_argument|quota_exceeded|revoked|not_granted|capability_)/.test(e?.code))syncNote='Your progress is saved in this browser only. This account can’t save online here.'; // trying again by itself wouldn't help
  else{syncNote='Couldn’t save online just now. Your progress is safe on this device.';again=wait;wait=Math.min(wait*2,3e5)}}
 saving=false;paintSync();if(dirty&&again)saveIn(again)}
// Leaving the page sends the last answer at once instead of waiting for the pause.
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(dirty||owed)){clearTimeout(timer);push()}});
async function connect(){
 try{const [d,u]=await Promise.all([service('db'),service('user')]);const id=u&&await u.id();if(!id)return settle1();
  const was=uid,who=local.who();uid=id;if(was&&was!==id){const kept=local.put(KEY+'.'+was);S=tidy(merge(blank(),local.get(who===id?KEY:KEY+'.'+id)));if(who===id||kept&&local.put())local.who(id);ownSecret=null;render()}else if(!who)local.who(id); // two people sharing one browser each keep their own progress
  if(!d)return settle1();ref=d.doc(`data/users/${id}/state`);let tries=0;
  const off=e=>{syncNote='Couldn’t reach online saving. Progress is kept on this device.';paintSync();settle1();if(e?.code==='unavailable'&&tries++<5)setTimeout(listen,3e4*tries)};
  const listen=()=>ref.onSnapshot(s=>{if(s.metadata?.fromCache||s.metadata?.hasPendingWrites)return;const d=s.exists?s.data():null;if(!d?.z)return take(d);if(flat(d)!==sent)unsqueeze(d.z).then(take).catch(off)},off);
  const take=d=>{const first=!remoteRead,both=d?tidy(merge(S,unwire(d))):S;remoteRead=true;setTimeout(settle1); // combined before anything may be sent: if that fails, the online copy is left alone
   if(d){const got=flat(d);if(got===sent)return;const before=JSON.stringify(S);S=both;if(JSON.stringify(S)!==before){putLocal();render()}
    if(flat(wire(S))!==got)first?save():owed=true} // another device may have written over something of ours: it goes with the next save, or as you leave. Never straight away, or two devices could answer each other for ever
   else if(first)save();
   if(!first||d)syncNote='Saved to your Claude account';paintSync()};listen()
 }catch{settle1()}}
const day=()=>S.days[today()]??={};
// A beginner's day has room for one full round of reviews
const reviewedEnough=()=>(day().rev||0)>=SESSION;
const bump=(k,n=1)=>{day()[k]=(day()[k]||0)+n};
const coins=()=>S.earn-S.spent;

