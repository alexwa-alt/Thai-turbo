/* ---------- saved state ---------- */
const blank=()=>({v:1,cards:{},sort:{},intro:{},gr:{},own:{},days:{},fixes:{},tutor:{},mine:{},talks:{},x:{},seen:{},q:{q:0,s:-1,n:0},st:{},earn:0,spent:0,set:{subs:true,voice:'auto',rate:.85,signs:false,t:0}});
let S=blank(), ref=null, remoteRead=false, saving=false, dirty=false, timer=0, syncNote='Saving on this device only';
const KEY='naa-dee-v1';
function merge(a,b){const o=blank();if(!a)return b;if(!b)return a;
 for(const k of ['cards','sort','gr','fixes','tutor','mine','talks','x'])for(const i of new Set([...Object.keys(a[k]||{}),...Object.keys(b[k]||{})])){const x=a[k]?.[i],y=b[k]?.[i];o[k][i]=!x?y:!y?x:(y.t||0)>(x.t||0)?y:x}
 for(const s of [a,b])for(const i in s.seen||{}){o.seen[i]??={};for(const p in s.seen[i])o.seen[i][p]=Math.max(o.seen[i][p]||0,s.seen[i][p])}
 for(const k of ['intro','own'])for(const s of [a,b])for(const i in s[k]||{})o[k][i]=Math.min(o[k][i]||Infinity,s[k][i]);
 for(const s of [a,b])for(const d in s.days||{}){o.days[d]??={};for(const n in s.days[d])o.days[d][n]=Math.max(o.days[d][n]||0,s.days[d][n])}
 const qv=x=>x?.q?x.q.q*1e4+(x.q.s+1)*1e2+x.q.n:-1;o.q={...o.q,...(qv(b)>qv(a)?b.q:a.q)};
 const sv=x=>x?x.e*1e4+(x.s+1)*1e2+x.n:-1;for(const s of [a,b])for(const i in s.st||{})if(!o.st[i]||sv(s.st[i])>sv(o.st[i])||sv(s.st[i])===sv(o.st[i])&&(s.st[i].t||0)>(o.st[i].t||0))o.st[i]=s.st[i]; // furthest along wins
 o.earn=Math.max(a.earn||0,b.earn||0);o.spent=Math.max(a.spent||0,b.spent||0);
 o.set={...o.set,...((b.set?.t||0)>(a.set?.t||0)?b.set:a.set)};return o}
// The bedside lamp once shared its id with the temple lantern: keep it for anyone who bought it.
// What you did in each place is only needed day by day for a couple of months. After that one shared record, "past", is enough.
function tidy(s){const old=now()-60*DAY;for(const d in s.days){if(d==='past'||!(Date.parse(d)<old))continue;for(const k in s.days[d])if(k.includes('.')){(s.days.past??={})[k]=1;delete s.days[d][k]}}
 if(s.own.kohmfai){s.own.kohmhua??=s.own.kohmfai;delete s.own.kohmfai}if(s.set.goal==='kohmfai')s.set={...s.set,goal:'kohmhua'};return s}
const local={get(k=KEY){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put(k=KEY){try{localStorage.setItem(k,JSON.stringify(S))}catch{}},who(id){try{return id?localStorage.setItem(KEY+'-who',id):localStorage.getItem(KEY+'-who')}catch{return null}}};
// The online copy may hold 256 KB at most, and review cards written out in full would pass that. So each one travels as a short list
// of numbers: when it changed, then due and last review measured from that, then the schedule's own figures.
const wire=s=>{const kc={},n=x=>Math.round((x||0)*1e4)/1e4;for(const k in s.cards){const c=s.cards[k],t=c.t||0;kc[k]=[t,c.due-t,c.last_review?t-c.last_review:null,n(c.stability),n(c.difficulty),c.elapsed_days||0,c.scheduled_days||0,c.learning_steps||0,c.reps||0,c.lapses||0,c.state||0]}return JSON.parse(JSON.stringify({...s,cards:{},kc}))};
const unwire=d=>{const cards={...d.cards};for(const k in d.kc||{}){const [t,due,last,stability,difficulty,elapsed_days,scheduled_days,learning_steps,reps,lapses,state]=d.kc[k];if(!(cards[k]?.t>t))cards[k]={due:t+due,stability,difficulty,elapsed_days,scheduled_days,learning_steps,reps,lapses,state,last_review:last===null?null:t-last,t}}return {...d,cards}};
let sent='', wait=15000;
const saveIn=ms=>{clearTimeout(timer);timer=setTimeout(push,ms)};
function save(){local.put();dirty=true;saveIn(1200)}
async function push(){if(!ref||!remoteRead||saving||!dirty)return;saving=true;dirty=false;let again=0;
 try{const w=wire(S);sent=JSON.stringify(w);await ref.set(w);syncNote='Saved to your Claude account';wait=15000;again=300}
 catch(e){dirty=true;if(/^(invalid_argument|quota_exceeded|revoked|not_granted|capability_)/.test(e?.code))syncNote='Your progress is saved in this browser only. This account can’t save online here.'; // trying again by itself wouldn't help
  else{syncNote='Couldn’t save online just now. Your progress is safe on this device.';again=wait;wait=Math.min(wait*2,3e5)}}
 saving=false;paintSync();if(dirty&&again)saveIn(again)}
// Leaving the page sends the last answer at once instead of waiting for the pause.
document.addEventListener('visibilitychange',()=>{if(document.hidden&&dirty){clearTimeout(timer);push()}});
async function connect(){
 try{const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=u&&await u.id();if(!id)return settle1();
  const was=local.who();if(was&&was!==id){local.put(KEY+'.'+was);S=tidy(merge(blank(),local.get(KEY+'.'+id)));local.put();render()}local.who(id); // two people sharing one browser each keep their own progress
  if(!d)return settle1();ref=d.doc(`data/users/${id}/state`);let tries=0;
  const listen=()=>ref.onSnapshot(s=>{if(s.metadata?.fromCache||s.metadata?.hasPendingWrites)return;const first=!remoteRead;remoteRead=true;setTimeout(settle1);
   if(s.exists){const got=JSON.stringify(s.data());if(got===sent)return;const before=JSON.stringify(S);S=tidy(merge(S,unwire(s.data())));if(JSON.stringify(S)!==before){local.put();render()}
    if(first&&JSON.stringify(wire(S))!==got)save()}
   else if(first)save();
   if(!first||s.exists)syncNote='Saved to your Claude account';paintSync()},e=>{syncNote='Couldn’t reach online saving. Progress is kept on this device.';paintSync();settle1();if(e?.code==='unavailable'&&tries++<5)setTimeout(listen,3e4*tries)});listen()
 }catch{settle1()}}
const day=()=>S.days[today()]??={};
const bump=(k,n=1)=>{day()[k]=(day()[k]||0)+n};
const coins=()=>S.earn-S.spent;

