/* ---------- extra activities: each can be switched off alone, and brings its own screens and cards ---------- */
// To add one, call feature({...}) from a file of its own (src/2x-name.js):
//   id, title, sub (text or a function), group   how it is listed under Extra practice, which opens from the end of an activity. Without a group it isn't listed there
//   able()         optional: false where this device can't do it at all, so it isn't listed
//   can()          optional: false while there is nothing to do in it yet, so it isn't suggested
//   start()        opens it. Content comes from data/ by way of self.MORE, which is ready by then
//   here(place)    optional: text for the button in a place, or '' if there is nothing for it there. startHere(place) opens it
//   act            its buttons, {name: button=>...}, as in ACT
//   skills         its review cards, {skill:{live:id=>bool, card:(id,title,opts)=>..., item:id=>({th,rom}), after:id=>html, miss:id=>html}}
const FEATS=[], SKILLS={}, EXTRA={};
const DOWN=new Set(APP_VERSION?['tutor','friends','friendnotes']:[]); // put an id here to switch a faulty activity off for everybody. The app has no friends online, and no page for checking the Thai
const on=id=>!DOWN.has(id)&&!S.set['off_'+id];
function feature(f){FEATS.push(f);Object.assign(EXTRA,f.act);for(const k in f.skills)SKILLS[k]={...f.skills[k],feat:f.id}}
// more.js holds the content. A file in data/ can add meanings for its own lines: (MORE.gloss??=[]).push(`romanised|Thai|meaning`). It arrives after the home screen, or when something first needs it.
let moreJob;
function more(){return moreJob??=(async()=>{for(let n=0;;n++){try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src='more.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});break}catch{if(n===4){moreJob=null;throw new Error('no content')}await again(n)}}
 for(const t of MORE.gloss||[])addGloss(glossRows(t));lessonWords();for(const f of FEATS)f.ready?.();vaJoin();if(!$('#sheet').open)render()})()}
// Small facts each activity keeps for itself, saved with everything else. Keys start with the activity's id.
const keep=k=>S.x[k]||{}, setKeep=(k,o)=>{S.x[k]={...S.x[k],...o,t:now()};save()};
// New Thai carries this mark until it is listed in data/checked.js. One tap puts it on the tutor list.
// A line counts as checked in both ways of speaking, and at once if the tutor has just said so on this device (src/40).
let okd=null;const checked=th=>{const l=self.MORE?.checked;if(!l)return false;if(okd?.n!==l.length||okd.l!==l)okd={l,n:l.length,s:new Set(l.flatMap(t=>[t,asShe(t,'')[0],asShe(t,'phǒm')[0]]))};return okd.s.has(th)};
// A beginner can't judge the Thai, so they're told once that it's a draft (src/59 and src/52) rather than beside every line. What Claude has just written for them is still marked.
const unsure=(l,claude)=>!l||checked(l.th)||tutorSays(l.th)==='ok'?'':tutorSays(l.th)==='fix'?'<span class="unchk">Your tutor has a better version</span>':Object.values(S.tutor).some(x=>!x.gone&&x.th===l.th)?'<span class="unchk">On your tutor list</span>':gentle()&&!claude?'':`<button class="unchk" data-act="flag" data-th="${esc(l.th)}" data-rom="${esc(l.rom)}" data-en="${esc(l.en)}">Not checked yet</button>`;
Object.assign(EXTRA,{flag:b=>{addTutor(b.dataset);b.outerHTML='<span class="unchk">On your tutor list</span>'},
 practice:()=>practice(),'visit-more':()=>practice(place),feat:async b=>{const f=FEATS.find(f=>f.id===b.dataset.id),p=b.dataset.p,wait=!self.MORE;try{if(wait)sheet('wait',f.title,'<p class="lead">Fetching it…</p>');await more();if(wait&&screen!=='wait')return;if(f.start)setKeep('try',{[f.id]:now()});p?f.startHere(p):f.start()}catch(e){if(wait&&screen!=='wait')return;sheet('wait',f.title,`<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="feat" data-id="${f.id}"${p?` data-p="${p}"`:''}>Try again</button>`)}},
 try:b=>EXTRA.feat({dataset:{id:b.dataset.f}}),
 switches:()=>switches(),'switch':b=>{setS('off_'+b.dataset.id,on(b.dataset.id)?1:0);switches()}});
const txt=x=>typeof x==='function'?x():x||'';
const hereFor=p=>self.MORE?FEATS.filter(f=>on(f.id)&&f.here?.(p)):[];
const GROUPS=['Grammar','Listen','Speak','Read','Words','My Thai'], TRY=['gq','common','own','phrases','read','who','fast','signs','count','small','tones','family','tell','walk','together','topics','formal','wt','rp','lessons','cafe','inlaws','gaps'];
// One suggestion, so nobody has to choose from the whole list: the activity left alone the longest.
const nextTry=l=>{const o=keep('try');return TRY.map(id=>l.find(f=>f.id===id&&!tooSoon(id)&&(id!=='rp'||reads('script'))&&(!f.can||f.can()))).filter(Boolean).sort((a,b)=>(o[a.id]||0)-(o[b.id]||0))[0]};
const able=f=>!f.able||f.able(), practiceList=()=>FEATS.filter(f=>f.start&&f.group&&on(f.id)&&able(f));
function practice(p){const row=(f,s)=>`<button data-act="feat" data-id="${f.id}"${p?` data-p="${p}"`:''}><strong>${f.title}</strong><small>${s}</small></button>`;
 if(p)return sheet('practice',`More practice ${placeAt(p)}`,`<div class="rows">${hereFor(p).map(f=>row(f,f.here(p))).join('')}</div>`);
 const l=practiceList(),t=nextTry(l),o=keep('try'),was=l.reduce((a,f)=>(o[f.id]||0)>(o[a?.id]||0)?f:a,null)?.group||'Words'; // the group you used last is open
 sheet('practice','Extra practice',(t?`<button class="try" data-act="try" data-f="${t.id}"><small>Try this one next</small><strong>${t.title}</strong><small>${txt(t.sub)}</small></button>`:'')
  +GROUPS.filter(g=>l.some(f=>f.group===g)).map(g=>{const m=l.filter(f=>f.group===g);return `<details class="grp" ${g===was?'open':''}><summary>${g}<small>${m.map(f=>f.title).join(' · ')}</small></summary><div class="rows duo">${m.map(f=>row(f,tooSoon(f.id)?'Easier once you know a few phrases. You can still try it':txt(f.sub))).join('')}</div></details>`}).join(''))}
function switches(){const y=$('#body').scrollTop,was=screen;sheet('switches','Turn activities on or off',`<p class="lead">If one of the newer activities misbehaves or isn’t for you, switch it off here. Your progress in it is kept.</p><div class="rows">${FEATS.filter(f=>!DOWN.has(f.id)).map(f=>`<button data-act="switch" data-id="${f.id}" role="switch" aria-checked="${on(f.id)}" class="${on(f.id)?'':'offed'}"><strong>${f.title}</strong><small><b>${on(f.id)?'On':'Off'}</b>${f.about?`. ${f.about}`:''}</small></button>`).join('')}</div><button class="go" data-act="menu">Back to the Menu</button>`);if(was==='switches')$('#body').scrollTop=y}
