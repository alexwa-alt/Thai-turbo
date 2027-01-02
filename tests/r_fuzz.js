// A random player. It taps anything it can see, types, closes, reloads, goes offline and jumps days ahead, and checks after every step
// that the game is still sound: no error, no way to be stuck, no broken text, nothing sticking out sideways, no progress lost.
//   node r_fuzz.js                              a short fixed run
//   SEEDS=1-60 STEPS=150 node r_fuzz.js         a long one           PAIRS=1-10 STEPS=120   two devices sharing one online save
//   SEEDS=17 TRACE=1 node r_fuzz.js             one seed again, with every step printed
const pw=require('playwright'),L=pw.chromium.launch.bind(pw.chromium);
const list=(v,d)=>v===undefined?d:v===''||v==='0'?[]:v.split(',').flatMap(x=>{const [a,b]=x.split('-').map(Number);return b?Array.from({length:b-a+1},(_,i)=>a+i):[a]});
const alone=process.env.SEEDS!==undefined||process.env.PAIRS!==undefined,SEEDS=list(process.env.SEEDS,alone?[]:[3,4,6]),PAIRS=list(process.env.PAIRS,alone?[]:[1]),STEPS=+process.env.STEPS||(alone?150:70),TRACE=process.env.TRACE;
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* what every page gets before the game's own code: a clock that can jump, chance that can be repeated, and stand-ins for Claude and online saving */
const inPage=o=>{addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*,*::before,*::after{animation:none!important;transition:none!important}';document.head.append(s)});
 const RealDate=Date;self.Date=class extends RealDate{constructor(...a){a.length?super(...a):super(RealDate.now()+(+localStorage.__off||0))}static now(){return RealDate.now()+(+localStorage.__off||0)}};
 const n=sessionStorage.__n=(+sessionStorage.__n||0)+1;let a=(o.seed*7919+n*104729)|0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),dice=()=>Math.random(),no=code=>{throw {code}};
 const odd=[null,'sorry','',[],{},{th:5,rom:null,en:{}},{th:'ได้ค่ะ'},{outcome:null,fixes:'none',words:{}},{fixes:[null,{}],words:[null,{}, 'x']},{words:[['a'],null]}];
 const fine=i=>typeof i==='string'?/"outcome"/.test(i)?{outcome:'You got a mango.',fixes:[{said:'mee',th:'มีมะม่วงครับ',rom:'mee má-mûang khráb',en:'I have a mango.',why:'Name the fruit.',unsure:false}],words:[{th:'หวาน',rom:'wǎan',en:'sweet'}]}
   :{th:'ได้ครับ',rom:'dâai khráb',en:'Yes.',words:[['dâai','can']],fixes:[],ok:true,why:'Fine.',note:'Fine.',say:'Fine.'}:{th:'ได้ค่ะ เอาอันไหนคะ',rom:'dâai khâ. ao an nǎi khá?',en:'Sure. Which one?',used:[],translated:false,done:dice()<.25};
 const json=async i=>{await wait(dice()*400);if(!navigator.onLine)no('unavailable');const d=dice();if(d<.12)no(['upstream_error','rate_limited','aborted'][dice()*3|0]);return d<.12+o.oddly?odd[dice()*odd.length|0]:fine(i)};
 const db={doc:p=>({onSnapshot:(f,e)=>{const snap=(v,pend)=>f({exists:!!v,data:()=>Object.freeze(JSON.parse(JSON.stringify(v))),metadata:{fromCache:false,hasPendingWrites:!!pend}});self.__snap=v=>snap(v);__store('sub',p).catch(()=>{});return()=>{}},
  set:async v=>{if(!navigator.onLine){await wait(50);no('unavailable')}const s=JSON.stringify(v);if(s.length>256*1024)no('invalid_argument');await __store('set',p,JSON.parse(s))}})};
 const S={user:{id:async()=>o.online?'u1':null},tts:{speak:async()=>{if(dice()<.1)no('failed')},stop:async()=>{}},sample:{json},db:o.online?db:null};
 Object.defineProperty(self,'claude',{get:()=>o.claude?{use:async n=>S[n]||null}:undefined,set(){}})};

/* looks at the page: broken text, sideways overflow, a way out, and the saved progress */
const look=()=>{const Q=s=>document.querySelector(s),d=Q('#sheet'),bad=[],seen=e=>e.checkVisibility({visibilityProperty:true})&&e.getClientRects().length;
 const at=d.open?d:document.body,words=at.innerText+'\n'+Q('#toast').textContent+'\n'+[...at.querySelectorAll('[aria-label],[placeholder]')].filter(seen).map(e=>`${e.getAttribute('aria-label')||''} ${e.getAttribute('placeholder')||''}`).join('\n');
 const m=words.replace("null and void","").match(/.{0,40}(\bundefined\b|\bNaN\b|\[object|\bnull\b|\bInfinity\b|\$\{).{0,40}/);if(m)bad.push('broken text: '+m[0]);
 if(document.documentElement.scrollWidth>innerWidth+1)bad.push('page sticks out sideways by '+(document.documentElement.scrollWidth-innerWidth));
 const B=Q('#body');if(d.open&&B.scrollWidth>B.clientWidth+1)bad.push(`sheet “${Q('#st').textContent}” sticks out sideways by ${B.scrollWidth-B.clientWidth}`);
 const c=__ev('screen'),J=JSON.stringify(__ev('S')),same=J===self.__J;self.__J=J;if(Q('#gate')?.open){}else if(d.open){const x=d.querySelector('.top [data-act=close]').getBoundingClientRect(),h=document.elementFromPoint(x.x+x.width/2,x.y+x.height/2);if(!h?.closest('[data-act=close]'))bad.push('the close button is covered');if(!B.innerText.trim())bad.push('empty sheet')}
 else if(![...document.querySelectorAll('#tabs [data-act],main [data-act],#home [data-act],#hunt [data-act]')].some(b=>!b.disabled&&seen(b)))bad.push('nothing to press');
 const on=[...B.querySelectorAll('[data-act],input,textarea')].filter(b=>!b.disabled&&seen(b)&&!/^(speak|gloss|flag|spk)$/.test(b.dataset.act)).length;
 return {bad,screen:d.open?c:'',title:d.open?Q('#st').textContent:'',on,place:__ev('place'),S:same?null:J}};
/* everything that can be pressed or typed in now */
const things=()=>{const g=document.querySelector('#gate'),d=g?.open?g:document.querySelector('#sheet'),r=d.open?d:document;self.__els=[...r.querySelectorAll('[data-act],summary,input,textarea,canvas')].filter(e=>!e.disabled&&e.checkVisibility({visibilityProperty:true})&&e.getClientRects().length);
 return __els.map(e=>({a:e.dataset.act||e.id||e.tagName.toLowerCase(),ok:e.dataset.ok,id:e.dataset.id||e.dataset.k||'',go:/\b(go|next|yes)\b/.test(e.getAttribute('class')||''),tag:e.tagName.toLowerCase(),type:e.type||'',ro:!!e.readOnly}))};
const aim=i=>{const e=__els[i];if(!e?.isConnected)return null;e.scrollIntoView({block:'center',inline:'center'});const r=e.getBoundingClientRect();for(const [x,y] of [[.5,.5],[.3,.4],[.7,.6],[.5,.2],[.5,.8]]){const X=r.x+r.width*x,Y=r.y+r.height*y,h=document.elementFromPoint(X,Y);if(h&&(e===h||e.contains(h)))return [X,Y,r.width,r.height]}return null};

/* nothing earned may ever go: compares two copies of the progress. two: the same card may have been reviewed on both devices, and then the later review counts */
const lost=(a,b,o={})=>{const out=[],say=(...x)=>out.push(x.join(' '));const num=(k,x,y)=>{if((y||0)<(x||0)-1e-9)say(k,x,'->',y)};
 num('earn',a.earn,b.earn);num('spent',a.spent,b.spent);if(b.earn-b.spent<0)say('coins below nothing',b.earn-b.spent);
 for(const k of ['cards','sort','gr','fixes','tutor','mine','talks','intro','own','seen','st'])for(const i in a[k]||{}){if(k==='own'&&i==='kohmfai')continue;if(o.undo&&(k==='sort'||k==='cards'&&o.undo===i.replace(/\.\w+$/,'')))continue;if(b[k]?.[i]===undefined)say(k,i,'gone');else if(k==='cards')num('cards '+i+' reps',o.two?Math.min(1,a[k][i].reps):a[k][i].reps,b[k][i].reps);else if(k==='talks')num('talks '+i,a[k][i].n,b[k][i].n);else if(k==='st')num('story '+i,a[k][i].e*100+a[k][i].s,b[k][i].e*100+b[k][i].s);else if(k==='gr')for(const f of ['ok','met','kept','first'])if(a[k][i][f]&&!b[k][i][f])say('gr',i,f,'gone')}
 num('quest',(a.q?.q||0)*100+(a.q?.s??-1),b.q.q*100+b.q.s);
 for(const d in a.days||{})for(const n in a.days[d]){if(n.includes('.')&&b.days.past?.[n])continue;num(`days ${d} ${n}`,a.days[d][n],b.days[d]?.[n])}
 for(const k in a.x||{}){if(k==='script.n')continue;const x=a.x[k],y=b.x[k];if(!y){say('x',k,'gone');continue}for(const f in x)if(y[f]===undefined)say('x',k,f,'gone');if(Array.isArray(x.l)&&y.l?.length<x.l.length)say('x',k,'rows',x.l.length,'->',y.l.length);for(const f in x.by||{})if(!y.by?.[f])say('x',k,'by',f,'gone')}
 return out};
const sorted=v=>Array.isArray(v)?v.map(sorted):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,sorted(v[k])])):v;
/* paths at which two saves differ, leaving out what is only folded away or worked out afresh */
const diff=(a,b,p='',out=[])=>{if(out.length>8)return out;if(a&&b&&typeof a==='object'&&typeof b==='object')for(const k of new Set([...Object.keys(a),...Object.keys(b)]))diff(a[k],b[k],p+'/'+k,out);else if(a!==b&&p!=='/set/last'&&!/^\/days\/.*\./.test(p)&&p!=='/days/past'&&!(/^\/days\/[^/]+$/.test(p)&&JSON.stringify(a||b)==='{}')&&!p.startsWith('/x/script.n')&&!(/\.read$/.test(p)&&!(a||b).reps)&&!(typeof a==='number'&&Math.abs(a-b)<.001))out.push(`${p}: ${JSON.stringify(a)?.slice(0,60)} -> ${JSON.stringify(b)?.slice(0,60)}`);return out};

/* starting points. Runs inside the game, so it can use the game's own lists */
const starts=['new','mid','done','old','older'];
const make=(kind,seed)=>__ev(`((kind,seed)=>{let a=seed*31+7;const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const T=now(),s=blank(),ymd=n=>new Date(T-n*DAY+7*36e5).toISOString().slice(0,10),card=(id,sk,far)=>{const st=far?20+r()*60:r()*12+.5,l=T-r()*st*DAY;s.cards[id+'.'+sk]={due:Math.round(l+st*DAY),stability:st,difficulty:3+r()*5,elapsed_days:2,scheduled_days:Math.round(st),learning_steps:0,reps:1+(r()*8|0),lapses:0,state:2,last_review:Math.round(l),t:Math.round(l)}};
 if(kind==='new')return {v:1,...s};
 const some=kind==='done'?1:kind==='mid'?.3:.08;for(const w of WORDS){if(!w.isNew){if(r()<some+.1)s.sort[w.id]={v:['know','shaky','new'][r()*3|0],t:T-9*DAY};else continue}if(r()<some){s.intro[w.id]=T-20*DAY;(s.seen[w.id]??={})[w.place]=1;card(w.id,'hear',some===1);card(w.id,'say',some===1)}}
 LETTERS.slice(0,kind==='done'?99:kind==='mid'?14:6).forEach((l,i)=>{s.gr[l.c]=kind==='done'||kind==='mid'?{ok:5,met:1,first:ymd(20+i),t:T-9*DAY}:{ok:3,met:1,t:5};card(l.c,'letter',1)});
 for(let i=1;i<(kind==='done'?150:20);i++)if(r()<.6)s.days[ymd(i)]={rev:4+(r()*20|0),'market.hunt':1,...(r()<.3?{new:5,talk:1}:{})};
 s.earn=kind==='done'?9000:kind==='mid'?700:77;s.spent=kind==='mid'?100:30;
 if(kind==='done'){s.q={q:QUESTS.length,s:-1,n:0};for(const x of STORIES)s.st[x.id]={e:x.eps.length,s:-1,n:0,alt:null,k:[],t:T-9e8};for(const h of HOMEWARE){s.own[h.id]=T-9e8;s.spent+=h.price}for(const t of TALKS)s.talks[t.id]={n:1,t:T-9e8};s.set.lvl='good';if(s.spent>s.earn)s.earn=s.spent+40}
 if(kind==='done'||kind==='mid')for(const l of LETTERS.slice(0,kind==='done'?99:14))for(const k of rungs(l)){s.gr[l.c].kept=1;(s.gr[l.c].r??={})[k]=2;card(l.c,k,1);if(k==='lwrite'&&r()<.4)s.cards[l.c+'.'+k].due=T-DAY}
 if(kind==='mid'){s.q={q:2,s:seed%2?QUESTS[2].steps.length:1,n:0};s.st[STORIES[0].id]={e:1,s:seed%2?STORIES[0].eps[1].steps.length:0,n:0,alt:null,k:[],t:T-9e8};s.set.lvl=r()<.5?'some':'good';s.set.me=r()<.5?'f':'m';s.mine.m1={th:'หวาน',rom:'wǎan',en:'sweet',t:3};s.fixes.f1={th:'มีมะม่วงครับ',rom:'mee má-mûang khráb',en:'I have a mango.',why:'Name it.',t:4};card('f1','fix')}
 if(kind.startsWith('old')){for(const k of ['x','seen','q','st'])delete s[k];s.own={cat:1,kohmfai:5};s.talks={mango:{n:2,t:4}};s.mine={m1:{th:'หวาน',rom:'wǎan',en:'sweet',t:3}};s.set={voice:'claude',rate:.9,signs:false,t:99};s.cards['zzgone.hear']={...Object.values(s.cards)[0]};s.intro.zzgone=5}
 if(kind==='older'){for(const k of ['tutor','talks','fixes','spent'])delete s[k];s.gr={'ม':{ok:3,met:1}};s.set={}}
 return s})(${JSON.stringify(kind)},${seed})`);

require('module');const OPTS={};
pw.chromium.launch=async o=>{const b=await L({args:[...process.env.PICTURES?[]:['--blink-settings=imagesEnabled=false'],'--host-resolver-rules=MAP *.googleapis.com 127.0.0.1:1, MAP *.apple.com 127.0.0.1:1'],...o}),c=b.newContext.bind(b);b.newContext=async o=>{const x=await c({...o,timezoneId:'Asia/Bangkok'});if(OPTS.bind)await x.exposeBinding('__store',OPTS.bind);await x.addInitScript(inPage,OPTS.page);const n=x.newPage.bind(x);x.newPage=async()=>{const p=await n();p.setDefaultTimeout(40000);p.setDefaultTimeout=()=>{};return p};return x};return b};

const used={}; // how often each kind of button has been pressed, over all seeds, so the rarer ones get their turn
/* one player on one device */
class Player{constructor(g,o){Object.assign(this,{g,p:g.p,log:[],faults:[],off:0,...o});this.net=1;this.p.on('pageerror',e=>this.fault('error: '+e.message+' '+(e.stack||'').split('\n').slice(1,4).map(x=>x.trim().replace(/http:\S+\//,'')).join(' < ')));this.p.on('console',m=>m.type()==='error'&&!/fonts\.g|ERR_|Failed to load/.test(m.text())&&this.fault('console: '+m.text()))}
 fault(t){this.faults.push(t);if(!this.known.has(t.replace(/\d+/g,'#'))){this.known.add(t.replace(/\d+/g,'#'));console.log(`FAIL seed ${this.seed} (${this.kind}${this.phone?', phone':''}${this.online?', online':''}) step ${this.log.length}: ${t}\n     after: ${this.log.slice(-12).join(' | ')}`)}}
 note(t){this.log.push(t);if(TRACE)console.log(this.name||'',this.log.length,t)}
 async check(undo){const v=await this.p.evaluate(look);for(const b of v.bad)this.fault(b+(b.startsWith('broken')||b.startsWith('page')?` [${v.screen||v.place}: ${v.title}]`:''));
  const S=v.S===null&&this.was||JSON.parse(v.S||await this.p.evaluate(()=>JSON.stringify(__ev('S'))));if(this.was&&S!==this.was)for(const l of lost(this.was,S,{undo,two:this.name}).slice(0,3))this.fault('progress lost: '+l);this.was=S;this.v=v;
  if(v.screen&&!v.on){this.idle=(this.idle||0)+1;if(this.idle===1)this.idleAt=Date.now();if(Date.now()-this.idleAt>9000)this.fault(`only the close button works on “${v.title}” (${v.screen})`)}else this.idle=0;return v}
 async reload(wait){await this.check();const L=JSON.parse(await this.p.evaluate(()=>localStorage['naa-dee-v1']||'null')),S=this.was;if(L){const d=diff(sorted(L),sorted(S));if(d.length)this.fault('not saved before a reload: '+d.slice(0,3).join('; '))}
  await this.p.reload();await this.p.waitForFunction(()=>self.__ev);if(wait)await this.p.waitForFunction(()=>self.MORE,{},{timeout:15000}).catch(()=>this.fault('more.js never came'));
  const n=JSON.parse(await this.p.evaluate(()=>JSON.stringify(__ev('S'))));if(L&&!this.online){const d=diff(sorted(L),sorted(n)).filter(x=>!/^\/days\/.*\./.test(x));if(d.length)this.fault('a reload changed the save: '+d.slice(0,3).join('; '))}await this.check()}
 async jump(ms,why){this.note(`clock +${why}`);await this.p.evaluate(ms=>{localStorage.__off=(+localStorage.__off||0)+ms},ms)}
 async tap(i,twice){const at=await this.p.evaluate(aim,i);if(!at)return false;if(this.phone){await this.p.touchscreen.tap(at[0],at[1]);if(twice)await this.p.touchscreen.tap(at[0],at[1])}else await this.p.mouse.click(at[0],at[1],{clickCount:twice?2:1});return true}
 // does the sums a real player would: fills an order, pays the right money
 async skill(l){const has=a=>l.some(x=>x.a===a);let sel='';if(has('order-give')||has('more'))sel=await this.p.evaluate(()=>__ev(`(()=>{if(!ord?.want||ord.done)return '';for(const x of ord.want)if((ord.sel[x.g.id]||0)<x.n)return '[data-act=more][data-id="'+x.g.id+'"]';for(const k in ord.sel){const n=ord.want.find(x=>x.g.id===k)?.n||0;if(ord.sel[k]>n)return '[data-act=less][data-id="'+k+'"]'}return '[data-act=order-give]'})()`));
  if(has('cash-pay'))sel=await this.p.evaluate(()=>__ev(`(()=>{const l=buy.price-buy.cash.reduce((a,b)=>a+b,0),n=NOTES.find(n=>n<=l);return l<0?'[data-act=cash-clear]':n?'[data-act=cash][data-n="'+n+'"]':'[data-act=cash-pay]'})()`));
  if(!sel)return false;this.note('rightly '+sel.replace(/data-|\[|\]/g,' '));used[(sel.match(/act=([\w-]+)/)||[])[1]]??=1;await this.p.evaluate(s=>{const b=document.querySelector('#sheet '+s);b?.scrollIntoView({block:'center'});b?.click()},sel);await this.p.waitForTimeout(40);await this.check();return true}
 async step(){const r=this.r,p=this.p,d=r();let undo;
  // a sheet that opens, or is swapped for another, without anything having been pressed
  const [scr,ttl]=await p.evaluate(()=>[document.querySelector('#sheet').open?__ev('screen'):'',document.querySelector('#st').textContent]);if(scr!==this.v.screen&&scr&&!/^(wait|look|trace|haggle|unit|chat)$/.test(this.v.screen))this.fault(`“${ttl}” (${scr}) opened by itself over “${this.v.title}” (${this.v.screen||'closed'})`);
  if(d<.02&&this.net){this.note('reload');return this.reload(r()<.7)}
  if(d<.035){this.net=this.net?0:1;this.note(this.net?'online':'offline');await p.context().setOffline(!this.net);if(this.net)await this.back?.()}
  else if(d<.05){const k=r()*6|0;if(k===0){const ms=await p.evaluate(()=>{const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);return m-n});await this.jump(ms-500,'to just before midnight');await p.waitForTimeout(700)}else await this.jump([0,36e5,864e5,7*864e5,31*864e5,75*864e5][k],['','1 hour','1 day','a week','a month','75 days'][k])}
  else if(d<.075){this.note('Escape');await p.keyboard.press('Escape')}
  else if(d<.08){this.note('dark/light');await p.emulateMedia({colorScheme:r()<.5?'dark':'light'})}
  else if(d<.085){const t=r()<.5;this.note(t?'turned sideways':'upright');await p.setViewportSize(this.phone?t?{width:844,height:390}:{width:375,height:667}:t?{width:1440,height:800}:{width:1100,height:850})}
  else if(d<.09){this.note('hidden and back');await p.evaluate(()=>{for(const h of [true,false]){Object.defineProperty(document,'hidden',{value:h,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}})}
  else{const l=await p.evaluate(things);if(!l.length)return this.fault('nothing on the page to press');
   if(r()<.5&&await this.skill(l))return;const F=this.focus,deep=/^(drill|feat|done|practice|ses|meet|check|fast|read|tell|who|count|family|tones|mission|small|signs|common|story|order|job)/.test(this.v.screen);
   const w=l.map(x=>(x.a==='close'?(deep?.08:.25):/^(speak|gloss|flag|story-off|home|area)$/.test(x.a)?.3:1)*(x.go?2:1)*(F&&x.id===F&&/^(feat|try)$/.test(x.a)?25:F&&x.a==='practice'?6:F==='story'&&/^(story|quest)/.test(x.a)?8:F==='shop'&&/^(shop-at|visit-shop|ask|buy|buy-yes|unit-pick|haggle)$/.test(x.a)?12:x.a===F?25:F&&x.a==='menu'?4:1)*(x.ok==='1'?2.5:x.ok==='0'?.6:1)/Math.sqrt(1+(used[x.a]||0)/(l.filter(y=>y.a===x.a).length)));let z=r()*w.reduce((a,b)=>a+b,0),i=0;while(i<w.length-1&&(z-=w[i])>0)i++;const x=l[i];used[x.a]=(used[x.a]||0)+1;
   if(x.tag==='canvas'){this.note('draw');const at=await p.evaluate(aim,i);if(at){const [X,Y,W,H]=at;await p.mouse.move(X-W*.3,Y-H*.3);await p.mouse.down();for(let k=0;k<4;k++)await p.mouse.move(X+W*(r()-.5)*.8,Y+H*(r()-.5)*.8,{steps:3});await p.mouse.up()}}
   else if((x.tag==='input'&&!/checkbox|range/.test(x.type)||x.tag==='textarea')&&!x.ro){const t=['ได้ครับ','gai dee maag','<b>x</b>','a','ไม่','khráb "x" & \\','ND1.zzzz','   '][r()*8|0];this.note(`type ${t} in ${x.a}`);if(await this.tap(i)){await p.keyboard.insertText(t);if(r()<.6)await p.keyboard.press('Enter')}}
   else{const twice=r()<.08;this.note(`${x.a}${x.id?':'+x.id:''}${x.ok?' ok='+x.ok:''}${twice?' twice':''}`);if(x.a==='unsort'){undo=await p.evaluate(()=>__ev('[].concat(sortHist.at(-1))[0]'))}
    if(x.a==='sorted'){this.pre=this.pre||{};this.pre[x.id]=['hear','say','read'].map(k=>this.was?.cards[x.id+'.'+k])}
    if(!await this.tap(i,twice))this.note('(covered)');
    if(undo&&!twice&&this.pre?.[undo]){await p.waitForTimeout(30);const c=await p.evaluate(id=>['hear','say','read'].map(k=>__ev('S').cards[id+'.'+k]),undo);this.pre[undo].forEach((o,k)=>{if(o?.reps&&!(c[k]?.reps>=o.reps))this.fault('undo in the word check threw away a review card')})}}}
  await p.waitForTimeout(r()<.1?500:20+r()*60);await this.check(undo)}
}
const newPlayer=async(open,seed,o,known)=>{const g=await open({phone:o.phone,dark:seed%3===0});const P=new Player(g,{seed,known,r:rng(seed*1013+(o.salt||0)),...o});
 const s=await g.p.evaluate(([f,k,n])=>(0,eval)(f)(k,n),[String(make),o.kind,o.like??seed]);await g.p.evaluate(s=>{localStorage['naa-dee-v1']=JSON.stringify(s)},s);P.start=s;await g.p.reload();await g.p.waitForFunction(()=>self.__ev);await P.check();
 await g.p.evaluate(()=>__ev('save()'));
 P.focus=await g.p.evaluate(n=>__ev(`(()=>{const l=[...FEATS.filter(f=>f.start).map(f=>f.id),'story','shop','sort','meet-notes','book','tutor-list','sound'];return l[${n}%l.length]})()`),seed*7);if(seed%4===0)P.focus='';
 const l=lost({...s,own:{...s.own}},P.was).filter(x=>!/^days/.test(x));if(l.length)P.fault('opening the save lost: '+l.slice(0,3).join('; '));return P};
/* a stand-in online store: the last whole copy written wins, and everyone listening is told */
const store=()=>{const docs={},subs=new Map();const tell=(k,p)=>{const x=subs.get(p);if(x===k&&!p.isClosed()&&!off.has(p.context()))p.evaluate(v=>self.__snap?.(v),docs[k]||null).catch(()=>{})},off=new Set();
 return {docs,off,tell:p=>tell(subs.get(p),p),bind:async({page},op,k,v)=>{await new Promise(r=>setTimeout(r,40));if(op==='sub'){subs.set(page,k);return void setTimeout(()=>tell(k,page),20)}docs[k]=v;for(const p of subs.keys())setTimeout(()=>tell(k,p),30)}}};

require('./lib.js').run(async({open,ok,errs})=>{const known=new Set();let steps=0;const t0=Date.now();
 // found by the random player: the help that opens the first time came back after every reload
 if(!alone){OPTS.bind=()=>{};OPTS.page={seed:1,online:false,claude:true,oddly:0};const g=await open({phone:true});await g.ev(()=>startWhere('hbath'));const first=await g.p.locator('#body details.how[open]').count();await g.p.reload();await g.p.waitForFunction(()=>self.__ev);await g.ev(()=>startWhere('hbath'));ok('“Words for where things are” opens by itself only the first time',first===1&&!await g.p.locator('#body details.how[open]').count());await g.p.context().close()}
 for(const seed of SEEDS){const kind=starts[seed%5],phone=(seed/5|0)%2===0,online=seed%3!==0,claude=seed%7!==0,st=store();OPTS.bind=st.bind;OPTS.page={seed,online,claude,oddly:seed%2?.15:.02};let P;const n=known.size;
  try{P=await newPlayer(open,seed,{kind,phone,online},known);P.back=()=>st.tell(P.p);for(let i=0;i<STEPS;i++){await P.step();steps++}
   if(!P.net){P.net=1;await P.p.context().setOffline(false)}P.note('last reload');await P.reload(1)}catch(e){if(P)P.fault('the run stopped: '+e.message.split('\n').slice(0,3).join(' '));else{known.add('x'+seed);console.log('FAIL seed',seed,e.message.slice(0,300))}}
  ok(`seed ${seed}: ${kind}, ${phone?'phone':'laptop'}${online?', online':''}${claude?'':', no Claude'}`,known.size===n,`${P?.log.length} steps, ${(Date.now()-t0)/1000|0} s`);await P?.p.context().close()}
 for(const seed of PAIRS){const st=store(),n=known.size;OPTS.bind=st.bind;const r=rng(seed),all=[];const kind=starts[seed%5];try{
   for(const k of [0,1]){OPTS.page={seed:seed*10+k,online:true,claude:true,oddly:.02};const P=await newPlayer(open,seed*10+k,{kind,phone:k===0,online:true,name:'AB'[k],salt:k,like:seed},known);all.push(P);P.back=()=>{st.off.delete(P.p.context());st.tell(P.p)};const so=P.p.context().setOffline.bind(P.p.context());P.p.context().setOffline=async x=>{x?st.off.add(P.p.context()):st.off.delete(P.p.context());return so(x)}}
   for(let i=0;i<STEPS;){const P=all[r()*2|0],m=1+(r()*4|0);for(let j=0;j<m&&i<STEPS;j++,i++){await P.step();steps++}}
   for(const P of all)if(!P.net){P.net=1;await P.p.context().setOffline(false);await P.back()}
   for(const P of all)await P.p.keyboard.press('Escape');const at=all.map(P=>P.was);
   await all[0].p.waitForTimeout(3000);for(const P of all){await P.p.evaluate(()=>{for(const h of [true,false]){Object.defineProperty(document,'hidden',{value:h,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}});await P.p.waitForTimeout(800)}const end=[],same=async()=>{end.length=0;for(const P of all){await P.check();end.push(P.was)}return !diff(sorted(end[0]),sorted(end[1])).length};for(let i=0;i<12&&!await same();i++)await all[0].p.waitForTimeout(1000);
   for(const [x,y,s] of [[0,1,'A'],[1,0,'B']]){const l=lost(at[x],end[y],{two:1});if(l.length)all[y].fault(`what ${s} did never reached the other device: ${l.slice(0,3).join('; ')}`)}
   const d=diff(sorted(end[0]),sorted(end[1]));if(d.length)all[0].fault('the two devices differ in the end: '+d.slice(0,5).join('; '));
   const w=await all[0].p.evaluate(()=>JSON.stringify(__ev('wire(S)'))),o=diff(sorted(Object.values(st.docs)[0]),sorted(JSON.parse(w)));if(o.length)all[0].fault('the online copy is behind: '+o.slice(0,4).join('; '));
  }catch(e){known.add('p'+seed);console.log('FAIL pair',seed,e.message.slice(0,400))}ok(`pair ${seed}: ${kind}, phone and laptop`,known.size===n,`${(Date.now()-t0)/1000|0} s`);for(const P of all)await P.p.context().close()}
 errs.length=0;console.log(`${steps} steps in ${(Date.now()-t0)/1000|0} s; ${Object.keys(used).length} kinds of button pressed`);if(process.env.USED)console.log(JSON.stringify(used))});
