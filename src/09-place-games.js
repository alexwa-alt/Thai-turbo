/* ---------- search a scene ---------- */
let hunt=null;
const FARMTHINGS=['kwaai','rua','gai','bplaa','bpaa','dtalaad'];
// A beginner looks for words already met, more than once if there are only a few. Where fewer than two have been met, new ones make it up to two, and each of those comes round again.
const huntFew=(met,rest,n)=>{const l=[...met,...rest.slice(0,Math.max(0,2-met.length))].slice(0,n);return Array.from({length:Math.max(1,n)},(_,i)=>l[i%l.length])};
function startHunt(p,n,src,only){travel(p);const pool=only||(p==='farm'?FARMTHINGS:thingsIn(p).map(x=>x[0]));const seen=id=>S.intro[id]||S.cards[id+'.hear'];
 const met=shuffle(pool.filter(seen)),rest=shuffle(pool.filter(x=>!seen(x)));hunt={p,ids:gets('taught')?huntFew(met,rest,n):[...met,...rest].slice(0,Math.max(1,n)),i:0,miss:0,src,got:0,help:0};if($('#sheet').open)closeSheet();else render();
 scrollTo({top:0,behavior:'smooth'});huntSay()}
const huntLine=()=>{const w=BY[hunt.ids[hunt.i]];return {th:w.th+'อยู่ไหน',rom:w.rom+' yùu nǎi?'}};
const huntSay=()=>{if(hunt)setTimeout(()=>hunt&&say(huntLine().th).then(noVoice),250)};
// A line heard once is no use if the voice turns out not to work: then its words are shown.
const noVoice=()=>{if(!audioFailed||!gets('once'))return;if(hunt)paintHunt();if(ord&&screen==='order'&&!ord.done)paintOrder()};
function paintHunt(){const el=$('#hunt');if(!hunt){if(!$('#sheet').open)bend=0;el.hidden=true;return}el.hidden=false;const l=huntLine(),w=BY[hunt.ids[hunt.i]],once=gets('once')&&known(w.id)&&!hunt.help&&!silent();
 put(el,`${once?'<button data-act="hear-again" data-k="hunt">Hear it again</button>':spk(l.th)}<div><small>Find it in the picture: ${hunt.i+1} of ${hunt.ids.length}</small>${once?'':listenFirst(l,hunt.help||gets('meaning')||!known(w.id))}${hunt.help||known(w.id)&&gets('meaning')?`<span>${esc(w.en)}</span>`:known(w.id)?'':`<span>New word: ${esc(w.en)}</span>`}</div>${hunt.help||gets('meaning')||!known(w.id)?'':'<button data-act="hunt-help">What’s that?</button>'}<button data-act="hunt-stop">Stop</button>${bendLinks('hunt')}`)}
function item(id){const w=BY[id];if(!hunt){self.pcTouch?.(id);say(w.th);return toast(`${w.rom}: ${w.en}`)}
 const t=hunt.ids[hunt.i];if(id!==t){hunt.miss++;say(w.th);return toast(`That’s ${w.rom}: ${w.en}. Keep looking.`)}
 const clean=!hunt.miss&&!hunt.help&&!hunt.heard;tried(clean);if(clean){hunt.got++;reward(2);const k=id+'.hear';if(S.cards[k]&&S.cards[k].due<=now())grade(k,R.Good)}
 toast(`Yes! ${w.rom}: ${w.en}`);if(known(id))expose(id,hunt.p);else if(w.isNew&&!gets('taught'))introduce(w,hunt.p);hunt.i++;hunt.miss=hunt.help=hunt.heard=0;const h=hunt;const end=h.i>=h.ids.length;if(end)hunt=null;progress('hunt',h.p);
 if(!end){save();render();return setTimeout(huntSay,500)}
 mark('hunt',h.p);if(h.src==='errand'){day().e_hunt=1;reward(15)}save();render();sheet('done','Found them all',`<ul class="tally"><li><strong>${h.got}/${h.ids.length}</strong> found first time</li><li><strong>${h.got*2+(h.src==='errand'?15:0)}</strong> coins earned</li></ul>${qFoot()}`)}

/* ---------- in the home: find something from where it is, and say what's broken ---------- */
let job=null;
// What you have bought for a room is part of it: you can tap it, hunt for it, and it shows in every picture of the room.
const bought=p=>HOMEWARE.filter(h=>S.own[h.id]&&(!p||h.room===p)), thingsIn=p=>[...PLACED[p]?.list||[],...bought(p).map(h=>[h.id,...h.at])];
const spotsIn=p=>SPOTS[p].filter(s=>!(s[5]&&S.own[s[5]]));
const roomArt=(p,o={})=>`<svg class="room" viewBox="${o.view||'0 0 1000 560'}" role="group" aria-label="${o.label}"><image href="${ownRoom(p,isNight())||`art/${p}-${isNight()?'night':'day'}.webp`}" width="1000" height="560"/>${thingsIn(p).filter(([i])=>!(o.hide||[]).includes(i)).map(([i,x,y])=>`<g transform="translate(${x} ${y})">${pic(i)}</g>`).join('')}${o.over||''}</svg>`;
const jobEnd=t=>{const j=job;sheet('done',t,`<ul class="tally"><li><strong>${j.got}/${j.q.length}</strong> right first time</li><li><strong>${j.got*2}</strong> coins earned</li></ul>${qFoot()}`)};
// The last right answer finishes the job, even if you close the sheet without pressing Next.
const jobRight=()=>{tried(!job.tries);if(!job.tries){job.got++;reward(2)}if(job.i===job.q.length-1){mark(job.k,job.p);progress(job.k,job.p);render()}save()};
const jobNext=()=>{const b=$('[data-act=job-next]');b.focus();b.scrollIntoView({block:'nearest'})};
const once=(k,p)=>{const f=!S.seen[k];if(f){expose(k,p);save()}return f};
function startWhere(p){travel(p);const at=shuffle(spotsIn(p)).slice(0,5);job={k:'where',p,q:shuffle(LOST).slice(0,5).map((o,i)=>({o,s:at[i]})),i:0,got:0,tries:0,show:whereCard,first:once('x_where',p)};whereCard()}
const whereLine=({o,s})=>({th:o[1]+'อยู่'+s[2],rom:`${o[2]} yùu ${s[3]}`,en:`${o[3][0].toUpperCase()+o[3].slice(1)} is ${s[4]}.`});
function whereCard(){if(job.i>=job.q.length)return jobEnd('Found everything');const {o}=job.q[job.i],l=whereLine(job.q[job.i]);
 sheet('where',`Where is it? ${job.i+1} of ${job.q.length}`,`<p class="ask">Find ${esc(o[3])}. Listen, then tap where to look.</p><div class="lines mid">${spk(l.th)}${listenFirst(l,job.tries)}</div>${roomArt(job.p,{label:'Places to look',over:SPOTS[job.p].map((s,i)=>[s,i]).filter(([s])=>spotsIn(job.p).includes(s)).map(([[x,y,,,en],i])=>`<g class="look" role="button" tabindex="0" data-act="look" data-i="${i}" aria-label="Look ${esc(en)}" transform="translate(${x} ${y-20})"><circle r="60" fill="transparent"/><circle class="ring" r="42"/><text y="17" text-anchor="middle">?</text></g>`).join('')})}<div id="after"></div><details class="how" ${job.first&&!job.i||playLevel()<3?'open':''}><summary>Words for where things are</summary><ul class="mini">${WHERE.map(w=>`<li>${spk(w[0])}<b>${w[1]}</b> ${w[2]}</li>`).join('')}</ul></details>`);say(l.th)}
function lookThere(b){const q=job.q[job.i],s=SPOTS[job.p][+b.dataset.i],l=whereLine(q);if(!b.closest('svg').querySelector('.look'))return;
 if(s!==q.s){job.tries++;b.classList.add('gone');b.removeAttribute('data-act');$('#after').innerHTML=`<p class="note" role="status">Nothing there. That was <b>${esc(s[3])}</b>, ${esc(s[4])}. Listen again.</p>`;showAfter();return say(l.th)}
 const svg=b.closest('svg');svg.querySelectorAll('.look').forEach(x=>x.remove());svg.insertAdjacentHTML('beforeend',`<ellipse cx="${s[0]}" cy="${s[1]-26}" rx="66" ry="58" fill="#ffe08a" opacity=".55"/><g class="pop" transform="translate(${s[0]} ${s[1]})">${pic(q.o[0],0,0,q.o[0]==='cat'?1.7:1.2)}</g>`);
 $('#after').innerHTML=`<p class="note" role="status"><b>Found it.</b> ${esc(l.en)}</p>${tapLine(l)}<button class="go" data-act="job-next">Next</button>`;say(l.th);jobRight();jobNext()}
function startFaults(p){travel(p);job={k:'fault',p,q:shuffle(FAULTS[p]),i:0,got:0,tries:0,show:faultCard,first:once('x_fault',p)};faultCard()}
const BROKEN=[['แตก','dtàeg','broken into pieces: glass, plates, screens'],['หัก','hàg','snapped: legs, sticks, handles'],['ขาด','kàad','torn: cloth, paper, wires'],['ตัน','dtan','blocked: drains, pipes'],['รั่ว','rûa','leaking'],['ไหม้','mâi','burning or burnt'],['เสีย','sǐa','has stopped working']];
const snapped=([id,x,y,at])=>{const [w,h,ax,ay]=PIC[id],k=.5,im=`<image href="${artOf(id)}" x="${-ax*k}" y="${-ay*k}" width="${w*k}" height="${h*k}"/>`;return `<clipPath id="lowhalf"><rect x="-200" y="${-at}" width="400" height="300"/></clipPath><clipPath id="tophalf"><rect x="-200" y="-400" width="400" height="${400-at}"/></clipPath><g transform="translate(${x} ${y})"><g clip-path="url(#lowhalf)">${im}</g><g transform="translate(6 ${-at}) rotate(68) translate(0 ${at})"><g clip-path="url(#tophalf)">${im}</g></g></g>`};
function faultCard(){if(job.i>=job.q.length)return jobEnd('All problems reported');const f=job.q[job.i],[x,y,w]=f.see,h=w*.62,X=Math.max(0,Math.min(1000-w,x-w/2)),Y=Math.max(0,Math.min(560-h,y-h/2)),o=job.o=shuffle([f.a,...f.b]);
 sheet('fault',`What’s broken? ${job.i+1} of ${job.q.length}`,`<p class="ask">What’s wrong here?</p>${roomArt(job.p,{label:'Something is wrong in this picture',view:`${X} ${Y} ${w} ${h}`,hide:[...(f.hide||[]),...(f.snap?[f.snap[0]]:[])],over:(typeof f.art==='function'?f.art():f.art)+(f.snap?snapped(f.snap):'')})}<div class="opts one">${o.map((l,i)=>`<button data-act="fault-pick" data-i="${i}" data-ok="${+(l===f.a)}"><b>${esc(l.rom)}</b><small ${S.set.eng?'':'hidden'}>${esc(l.en)}</small></button>`).join('')}</div>${meansBtn()}<div id="after"></div><details class="how" ${job.first&&!job.i?'open':''}><summary>Which word for “broken”?</summary><ul class="mini">${BROKEN.map(w=>`<li>${spk(w[0])}<b>${w[1]}</b> ${w[2]}</li>`).join('')}</ul></details>`)}
function faultPick(b){const l=job.o[+b.dataset.i],ok=l===job.q[job.i].a;b.querySelector('small').hidden=false;say(l.th);if(!ok){job.tries++;b.disabled=true;b.classList.add('no');return}
 b.classList.add('yes');document.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;x.querySelector('small').hidden=false});$('#after').innerHTML=`<div class="lines mid">${spk(l.th)}${tapLine(l)}</div><button class="go" data-act="job-next">Next</button>`;jobRight();jobNext()}

/* ---------- take orders ---------- */
let ord=null;
function startOrders(who,lv,n,src){travel(PEOPLE[who].place);ord={who,lv:Math.max(gets('least'),Math.min(lv,gets('kinds'))),n:Math.max(1,n),i:0,src,coins:0};nextOrder()}
function nextOrder(){if(ord.i>=ord.n){const o=ord;ord=null;return sheet('done','Orders filled',`<ul class="tally"><li><strong>${o.n}</strong> orders filled</li><li><strong>${o.coins}</strong> coins earned</li></ul>${qFoot()}`)}
 const g=shuffle(SELLS[ord.who]).slice(0,ord.lv).map(id=>({g:GOODS[id],n:1+Math.floor(Math.random()*Math.min([5,6,9][ord.lv-1],gets('upTo')))}));
 const f=(k,no)=>g.map(({g:x,n})=>k==='en'?`${n} ${n===1?one(x.en):x.en}`:`${x[k==='th'?'th':'rom']}${k==='th'?'':' '}${NUM[n-1][k==='th'?0:1]}${k==='th'?'':' '}${x[k==='th'?'cth':'crom']}`);
 const join=(a,th)=>a.length<2?a[0]:a.slice(0,-1).join(th?' ':', ')+(th?' กับ':' gàb ')+a.at(-1);
 ord.want=g;ord.line={th:`ขอ${join(f('th'),1)}หน่อย`,rom:`kǒh ${join(f('rom'))} nòi`,en:`Could I have ${f('en').join(' and ')}?`};ord.fresh=SELLS[ord.who].filter(id=>!goodKnown(GOODS[id]));ord.sel={};ord.miss=0;ord.msg='';ord.en=ord.heard=0;paintOrder();say(ord.line.th).then(noVoice)}
const ONE={mangoes:'mango',bunches:'bunch',chillies:'chilli',batteries:'battery',torches:'torch',fish:'fish',sandwiches:'sandwich',loaves:'loaf',potatoes:'potato'};
const one=en=>en.replace(/\S+(?= of |$)/,w=>ONE[w]||w.replace(/s$/,''));
const goodWord=g=>WORDS.find(w=>w.th===g.th), goodKnown=g=>{const w=goodWord(g);return w?known(w.id):!!S.seen['g_'+g.id]};
function paintOrder(){const o=ord;sheet('order',`Order ${o.i+1} of ${o.n}`,`${lineBox(o.who,o.line,{en:o.en||o.done,first:!(o.en||o.done||o.miss),once:gets('once')&&!(o.en||o.done||o.miss)})}${gets('numbers')?`<p class="hint nums">${NUM.slice(0,5).map((x,i)=>`<span><b>${x[1]}</b> ${i+1}</span>`).join('')}</p>`:''}<p class="ask">Fill the basket</p><div class="goods">${SELLS[o.who].map(id=>{const g=GOODS[id],n=o.sel[id]||0;return `<div class="${n?'on':''}"><span><b>${esc(g.en)}</b>${o.done&&n?`<br><small>${esc(g.rom)}, counted in ${esc(g.crom)}</small>`:o.fresh.includes(id)?`<br><small>New: ${esc(g.rom)}</small>`:gets('meaning')?`<br><small>${esc(g.rom)}</small>`:''}</span><button data-act="less" data-id="${id}" aria-label="One fewer ${esc(g.en)}" ${n&&!o.done?'':'disabled'}>−</button><output>${n}</output><button data-act="more" data-id="${id}" aria-label="One more ${esc(g.en)}" ${n<9&&!o.done?'':'disabled'}>+</button></div>`}).join('')}</div>${o.msg?`<p class="${o.done?'good':'err'}" role="status">${esc(o.msg)}</p>`:''}${o.done?'<button class="go" data-act="order-next">Next</button>':`<button class="go" data-act="order-give" ${Object.values(o.sel).some(Boolean)?'':'disabled'}>Hand it over</button>${bendLinks('order')}`}`)}
EXTRA['hear-again']=b=>{const o=b.dataset.k==='hunt'?hunt:ord;if(!o)return;if(!audioFailed)o.heard=1;o===hunt?huntSay():say(o.line.th).then(noVoice)};
const qty=(id,d)=>{const y=$('#body').scrollTop;ord.sel[id]=Math.max(0,Math.min(9,(ord.sel[id]||0)+d));ord.msg='';paintOrder();$('#body').scrollTop=y;$(`#body [data-act=${d>0?'more':'less'}][data-id=${id}]:enabled`)?.focus()};
function giveOrder(){const o=ord,w=Object.fromEntries(o.want.map(x=>[x.g.id,x.n]));const extra=Object.keys(o.sel).filter(k=>o.sel[k]&&!w[k]),lack=Object.keys(w).filter(k=>!o.sel[k]),num=Object.keys(w).filter(k=>o.sel[k]&&o.sel[k]!==w[k]);
 if(extra.length||lack.length||num.length){o.miss++;o.msg=extra.length?`I didn’t ask for ${GOODS[extra[0]].en}.`:lack.length?'Something is still missing. Listen again.':`Check how many ${GOODS[num[0]].en}.`;if(o.miss>1)o.en=1;paintOrder();return say(o.line.th)}
 const pay=o.miss||o.en||o.heard?2:4+o.lv*2;tried(!o.miss&&!o.en&&!o.heard);reward(pay);o.coins+=pay;o.done=1;o.msg=`Just right. ${pay} coins.`;if(o.i===o.n-1){mark('order',PEOPLE[o.who].place);mark('o_'+o.who,PEOPLE[o.who].place);if(o.src==='errand'){day().e_order=1;reward(15);o.coins+=15}}for(const x of o.want){const w=goodWord(x.g),p=PEOPLE[o.who].place;if(w?.isNew)introduce(w,p);else expose(w?w.id:'g_'+x.g.id,p)}progress('order',o.who);save();render();paintOrder();say('ขอบคุณ')}

/* ---------- daily errands: the same three all day, different tomorrow ---------- */
// A rota: goes through the whole list in a shuffled order, then shuffles again, so everything comes round before anything repeats. The day decides, so every device agrees.
function rota(list,salt){const len=list.length,n=Math.round(Date.parse(today()+'T00:00:00Z')/DAY),turn=Math.floor(n/len);
 const order=t=>{let x=(t*7919+salt*104729+1)>>>0;const rnd=()=>{x=(x+0x6D2B79F5)>>>0;let r=Math.imul(x^x>>>15,1|x);r^=r+Math.imul(r^r>>>7,61|r);return ((r^r>>>14)>>>0)/4294967296},o=list.map((_,i)=>i);for(let i=len-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
 const o=order(turn);if(len>2&&o[0]===order(turn-1)[len-1])[o[0],o[1]]=[o[1],o[0]];return list[o[n%len]]} // the first of a new round is never yesterday's
// For a beginner: places where they know three of the words, or else the first of the places picked for them, and conversations no harder than they're ready for
const beginStep=()=>{const n=wordsMet();return n<20?1:n<40?2:n<80?3:4};
function errandsAt(){const l=PLACES.filter(p=>p.id!=='farm'&&!p.story);if(!gentle())return {places:l,talks:TALKS.filter(openTalk),who:()=>true};
 const met=l.filter(p=>thingsIn(p.id).filter(x=>known(x[0])).length>2),go=l.filter(p=>welNeed().next.includes(p.id)),at=new Set([...met,...go].map(p=>p.id)),B=self.MORE?.begin;
 return {places:met.length?met:go,talks:TALKS.filter(t=>openTalk(t)&&(B?B[t.id].step<=beginStep()&&(at.has(talkAt(t))||t.story):at.has(talkAt(t)))),who:p=>at.has(PEOPLE[p].place)}}
function errands(){const pick=rota,c=day(),E=errandsAt();
 const who=pick((l=>l.some(E.who)?l.filter(E.who):l)(Object.keys(PEOPLE).filter(p=>SELLS[p]&&p!=='daeng'&&PEOPLE[p].place!=='newcafe')),2),p=pick(E.places,5).id,free=E.talks,t0=pick(free,8),t=t0.id===qStep()?.id?free[(free.indexOf(t0)+1)%free.length]:t0;
 return [{k:'order',who,text:`Fill three orders for ${PEOPLE[who].name}${gets('once')?', hearing each one once':''}`,done:c.e_order},{k:'hunt',who:Object.keys(PEOPLE).find(x=>PEOPLE[x].place===p),p,text:`Find ${COUNT[gets('hunt')]} things ${placeAt(p)}`,done:c.e_hunt},{k:'talk',who:t.who,t:t.id,text:`Have a chat: ${t.title}`,done:c.talk}]}
function errandSheet(){sheet('errands','Daily challenges',`<p class="lead">Each one earns coins. New ones arrive tomorrow.</p><div class="talks">${errands().map((e,i)=>`<button data-act="errand" data-i="${i}" class="${e.done?'yes':''}">${FACE(e.who)}<span><strong>${esc(e.text)}</strong><small>${e.done?'Done today. You can repeat it.':e.k==='talk'?'20 coins or more':'15 coins, plus tips'}</small></span></button>`).join('')}</div>`)}
function errandGo(i){const e=errands()[i],lv=level(),src=e.done?'extra':'errand';if(e.k==='order')return startOrders(e.who,lv,3,src);if(e.k==='hunt')return startHunt(e.p,gets('hunt'),src);travel(PEOPLE[e.who].place);startTalk(e.t)}

