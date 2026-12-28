// Second review: online saving that answers itself for ever, a clock that ran ahead, and one list row kept twice
const {run,seed}=require('./lib.js');
// A stand-in for online saving that hands facts back with their parts in another order, and tells the page about a save before the save has finished.
// With RIVAL set, another device answers every save with its own version of one record that has the same time.
const cloud=()=>{const was=window.claude.use,abc=v=>JSON.parse(JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x)),wait=ms=>new Promise(r=>setTimeout(r,ms));T.sets=0;
 window.claude={use:async n=>n==='user'?{id:async()=>'u1'}:n!=='db'?was(n):{doc:()=>({onSnapshot:f=>{T.cb=v=>f({exists:!!v,data:()=>v,metadata:{fromCache:false}});setTimeout(()=>T.cb(JSON.parse(sessionStorage.C||'null')),50)},
  set:async v=>{T.sets++;const got=abc(v);sessionStorage.C=JSON.stringify(got);T.cb(got);if(sessionStorage.RIVAL){const x=abc(got);x.sort.gai={v:'know',t:5};sessionStorage.C=JSON.stringify(x);T.cb(x)}await wait(60)}})}}};
run(async({open,ok})=>{const online=async rival=>{const g=await open({state:seed({words:['maa'],sort:{gai:{v:'new',t:5}}})});await g.p.addInitScript(cloud);if(rival)await g.p.evaluate(()=>sessionStorage.RIVAL=1);await g.p.reload();await g.p.waitForFunction(()=>T.sets>0);await g.p.waitForTimeout(1500);return g};
 for(const rival of [0,1]){const {p,ev}=await online(rival),n=await p.evaluate(()=>T.sets);await ev(()=>{S.earn=9;save()});await p.waitForTimeout(4000);const m=await p.evaluate(()=>T.sets)-n;ok(rival?'two devices that disagree don’t answer each other for ever':'one answer is sent once',m===1,m+' saves');
  // leaving sends only what is missing online
  const left=await p.evaluate(async()=>{const n=T.sets;Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));await new Promise(r=>setTimeout(r,400));return T.sets-n});ok(rival?'what they disagree on goes up on leaving':'nothing more is sent on leaving',left===rival,left);await p.context().close()}
 const {ev}=await open({state:seed({words:['maa']})});
 // the other device still holds the card as the fast clock left it
 const c=await ev(()=>{const n=now();S.cards['maa.hear']={...S.cards['maa.hear'],reps:3,last_review:n+40*DAY,due:n+60*DAY,t:n+40*DAY};const other=JSON.parse(JSON.stringify(S));grade('maa.hear',3);const a=tidy(merge(S,other)),b=tidy(merge(other,S)),bad=a.cards['maa.hear'];S=a;return [bad.reps,b.cards['maa.hear'].reps,due().includes('maa.hear')]});ok('a review isn’t undone by a card from a clock that ran ahead',c[0]===4&&c[1]===4&&!c[2],JSON.stringify(c));
 const l=await ev(()=>merge({...blank(),x:{'tell.log':{l:[{id:'a',d:'2026-01-01'}],t:1}}},{...blank(),x:{'tell.log':{l:[{d:'2026-01-01',id:'a'}],t:1}}}).x['tell.log'].l.length);ok('a story told once is listed once',l===1,l);
 // the browser reports a closed sheet a moment later, when the next one may already be open
 const sc=await ev(async()=>{menu();closeSheet();startTalk('cafe',1);await new Promise(r=>setTimeout(r,200));return [screen,chatOpen(chat)]});ok('a sheet opened right after closing one is known to be open',sc[0]==='chat'&&sc[1],JSON.stringify(sc))});
