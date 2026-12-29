/* ---------- events ---------- */
const setS=(k,v)=>{S.set={...S.set,[k]:v,t:now()};save()};
const ACT={close:closeSheet,speak:b=>say(b.dataset.t),say:b=>item(b.dataset.id),reveal:b=>{b.hidden=true;$('.ans').hidden=false},
 sort:()=>{sortHist=[];sortNext()},sorted:b=>sorted(b.dataset.id,b.dataset.v),unsort,'meet-next':meetNext,water:()=>startSession(),
 plot:b=>{const id=b.dataset.id;if(!id)return toast('An empty plot, ready for a new word.');const k=due().filter(x=>parts(x)[0]===id);if(k.length)return startSession(k,'Review');const w=word(id);say(w.th);toast(`${w.rom}: ${w.en}`)},
 peek:b=>{$('#peek').hidden=false;b.remove()},pick,next:()=>{ses.i++;card()},'reveal-say':revealSay,grade:b=>{score(ses.q[ses.i],+b.dataset.r,1);ses.i++;card()},
 letters:letterMenu,'letter-next':()=>nextLetter()<0?letterMenu():letter(nextLetter()),letter:b=>letter(+b.dataset.i),trace,'trace-clear':()=>les.clear?.(),'trace-check':()=>les.check?.(),'trace-ok':()=>les.pass?.('Good, moving on.'),spot,tile:b=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'),'tiles-check':tilesCheck,'write-clear':()=>wpad?.clear(),'write-show':()=>writeCheck(true),'write-check':()=>writeCheck(),
 'talk-menu':b=>talkMenu(b.dataset.who),talk:b=>startTalk(b.dataset.id),send,retry:reply,'help-me':helpMe,debrief,hello:helloSheet,pace:paceSheet,'pace-pick':b=>{setS('light',+b.dataset.v);paceSheet()},'hello-pick':b=>{hi[b.dataset.k]=b.dataset.v;helloSheet(1)},'hello-go':helloGo,backup,'backup-copy':backupCopy,'backup-add':backupAdd,show:b=>{const m=chat.msgs[b.dataset.i];m.show={...m.show,[b.dataset.k]:1};chat.draft=$('#line')?.value||'';paintChat(+b.dataset.i)},
 tutor:b=>{const m=chat.msgs[b.dataset.i];if(m.flag)return;m.flag=1;addTutor(m);chat.draft=$('#line')?.value||'';paintChat(+b.dataset.i)},'tutor-fix':b=>{addTutor(S.fixes[b.dataset.id]);b.disabled=true;b.textContent='On your tutor list'},plant:b=>plantWord(+b.dataset.i,b),
 book:()=>{screen='';book()},'drop-word':b=>{S.mine[b.dataset.id]={...S.mine[b.dataset.id],gone:1,t:now()};save();render();book($('#find').value)},'tutor-list':tutor,keep:keepWord,'ask-line':askLine,'tutor-done':b=>{S.tutor[b.dataset.id]={...S.tutor[b.dataset.id],gone:1,t:now()};save();tutor()},
 'tutor-copy':async b=>{const t=Object.values(S.tutor).filter(x=>!x.gone).map(x=>`${x.th}\n${x.rom}\n${x.en}${x.said?`\n(I said: ${x.said})`:''}`).join('\n\n');try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{toast('Copying was blocked here. Select the text instead.')}},
 shop,buy:b=>{const i=SHOP.find(x=>x[0]===b.dataset.id);if(S.own[i[0]]||coins()<i[2])return;spend(i[0],i[2]);S.own[i[0]]=now();save();render();shop();toast(`${i[1]}: added to your farm.`)},
 'how-speak':howYouSpeak,'speak-as':pickWay,sound:soundCheck,test:async b=>{try{await (b.dataset.v==='device'?deviceSay:claudeSay)(TEST(),S.set.rate)}catch(e){if(e?.code!=='stopped')toast('That voice didn’t play. Try the other one.')}},use:b=>{setS('voice',b.dataset.v);audioFailed=false;soundCheck()},
 quest:questGo,'quest-start':questStart,'quest-end':questEnd,'quest-log':questLog,story:storyGo,'story-start':storyStart,'story-end':storyEnd,'story-else':storyElse,'story-log':b=>storyLog(b.dataset.id),'story-skip':storySkip,'story-off':storyOff,'story-on':storyOn,'story-again':storyAgain,'story-party':storyParty,home:()=>goHome(),area:b=>goHome(b.dataset.id),menu,'meet-notes':()=>{meet={q:notesNew().slice(0,5),i:0};meetCard()},similar:()=>similar(),'similar-here':()=>similar(place),'similar-quiz':similarQuiz,'meet-for':b=>meetFor(b.dataset.id),'talk-now':b=>startTalk(b.dataset.id,1),'visit-meet':()=>startMeet(place,5),'visit-shop':()=>shopList(place),'shop-at':b=>{travel(b.dataset.id);shopList(b.dataset.id)},ask:b=>askPrice(b.dataset.id),'buy-no':buyNo,'buy-yes':buyYes,'save-for':b=>{setS('goal',b.dataset.id);shop();render()},haggle:haggle,'haggle-pick':hagglePick,'unit-pick':unitPick,cash:b=>{buy.cash.push(+b.dataset.n);paintCash()},'cash-clear':()=>{buy.cash=[];paintCash()},'cash-pay':payUp,'see-it':b=>goSee(b.dataset.id),'visit-where':()=>startWhere(place),'visit-fault':()=>startFaults(place),look:lookThere,'fault-pick':faultPick,'job-next':()=>{job.i++;job.tries=0;job.show()},'visit-hunt':()=>startHunt(place,5,'visit'),'visit-talk':()=>{const t=TALKS.filter(t=>openTalk(t)&&talkAt(t)===place);t.length===1?startTalk(t[0].id):talkMenu('',place)},'visit-order':()=>startOrders(hostOf(place),level(),3,'visit'),go:b=>goPlace(b.dataset.id),item:b=>item(b.dataset.id),'hunt-help':()=>{hunt.help=1;paintHunt()},'hunt-stop':()=>{hunt=null;render()},
 gloss,flip:b=>{b.parentNode.outerHTML=`<p>${esc(b.dataset.t)}</p>`},subs:()=>{setS('subs',!S.set.subs);chat.draft=$('#line')?.value||'';paintChat(-1)},'talk-skip':skipTalk,
 more:b=>qty(b.dataset.id,1),less:b=>qty(b.dataset.id,-1),'order-give':giveOrder,'order-next':()=>{ord.i++;ord.done=0;nextOrder()},errands:errandSheet,errand:b=>errandGo(+b.dataset.i),
 mic:b=>listen($('#'+b.dataset.for),b,b.dataset.e)};
const busyLooking=b=>{if(!hunt||!/^(plot|letter|talk-menu)$/.test(b.dataset.act)||!b.closest('#scene'))return false;toast('Keep looking, or press Stop.');return true};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled){if(busyLooking(b)||e.detail>1&&b.dataset.act==='meet-next')return; // a double click on Next would pass over a new word unseen
 (ACT[b.dataset.act]||EXTRA[b.dataset.act])?.(b)}});
document.addEventListener('keydown',e=>{const b=e.target.closest?.('g[data-act]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!busyLooking(b))ACT[b.dataset.act]?.(b)}
 if(e.key==='Enter'&&!e.isComposing){if(e.target.id==='line')send();if(e.target.id==='try'&&!$('[data-act=reveal-say]').hidden)revealSay()}});
document.addEventListener('input',e=>{if(e.target.id==='find')book(e.target.value);if(e.target.id==='line'&&chat)chat.draft=e.target.value});
document.addEventListener('change',e=>{if(e.target.id==='rate')setS('rate',+e.target.value);if(e.target.id==='signs')setS('signs',e.target.checked);if(e.target.id==='still'){setS('still',e.target.checked);render()}if(e.target.id==='subs')setS('subs',e.target.checked)});
const repaint=()=>render();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',repaint);new MutationObserver(repaint).observe(document.documentElement,{attributeFilter:['data-theme']});
$('#sheet').addEventListener('close',()=>{if($('#sheet').open)return render();if(screen==='chat'&&keepChat(chat))toast('This chat is saved on this device for a day. Open it again to carry on.');stopMic();hush();screen='';render()}); // the news comes a moment late: another sheet may be open by then
setInterval(()=>{if(!$('#sheet').open&&!document.hidden&&!$('#scene').contains(document.activeElement))render()},60000);

/* ---------- start ---------- */
S=tidy(merge(blank(),local.get()));uid=local.who();
const boot=d=>{render();if(TALKS.some(t=>t.id===d?.chat?.id)){chat=d.chat;chat.busy=false;if(chat.help?.busy)chat.help=null;if(chat.msgs.at(-1)?.who==='me')chat.err='The page was updated. Your chat is still here.';paintChat()}};
const hot=self.claude?.hot;hot?.snapshot?.(()=>({chat:chat&&screen==='chat'?chat:null}));
render();if(hot?.ready)hot.ready(boot);else boot(hot?.data);
if(FEATS.length)setTimeout(()=>more().catch(()=>{}),2500);
setTimeout(settle1,hosted()?6000:0);
if(hosted()){connect();
 const got=(n,f)=>service(n).then(x=>{if(x){f(x);if(screen==='sound')soundCheck();if(n==='sample'&&screen==='talks')talkMenu(...menuFor);if(n==='sample'&&screen==='chat')paintChat()}}).catch(()=>{});
 got('sample',x=>sample=x);got('tts',x=>tts=x);got('dictation',x=>dict=x)}
}
