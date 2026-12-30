// Conversations, word book and shop: replies that come late or broken, help while you speak, lines further up, removed words.
const {run,seed}=require('./lib.js');
// window.Q: replies to hand out in turn ('ERR' fails), W: how long each takes
const reply=`i=>new Promise((r,n)=>setTimeout(()=>{const x=(window.Q||[]).shift();x==='ERR'?n({code:'x'}):r(x||null)},window.W||60))`;
const OUT={outcome:'It went well.',fixes:[{said:'a',th:'เอาชาครับ',rom:'ao chaa khráb',en:'Tea, please.',why:'Shorter.',unsure:false}],words:[]};
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone':'laptop',g=await open({phone,state:seed({}),reply}),{p,ev}=g,wait=n=>p.waitForTimeout(n),up=()=>ev(()=>$('#sheet').open);
 const q=(l,w=60)=>p.evaluate(([l,w])=>{window.Q=l;window.W=w},[l,w]);
 const begin=async(id='cafe')=>{await ev(id=>{if($('#sheet').open)closeSheet();startTalk(id,1)},id);await wait(30)},talk=async t=>{await p.fill('#line',t);await g.act('send')};
 // leaving while the other person is thinking
 for(const bad of [0,1]){await begin();await q(bad?['ERR']:[],300);await talk('kǒh gaa-fae');await g.act('close','[aria-label=Close]');await wait(450);ok(T+' a late '+(bad?'failure':'reply')+' leaves you where you are',!await up())}
 await begin();await q([],300);await talk('kǒh gaa-fae');await ev(()=>startTalk('bts'));await wait(450);ok(T+' and doesn’t cover what you opened next',await ev(()=>screen)==='before');
 // leaving while feedback is on its way still counts the conversation
 await begin();await q([]);await talk('kǒh gaa-fae');await wait(150);const c0=(await g.st()).earn;await q([OUT],300);await g.act('debrief');await g.act('close','[aria-label=Close]');await wait(450);let s=await g.st();
 ok(T+' late feedback doesn’t pop up',!await up());ok(T+' but the chat counts',s.talks.cafe?.n===1&&s.earn>=c0+20&&Object.keys(s.fixes).length===1,JSON.stringify([s.talks,s.earn-c0]));
 // feedback with nothing usable in it is not praise
 await begin('bts');await q([]);await talk('bpai');await wait(150);await q([{}]);await g.act('debrief');await wait(150);ok(T+' empty feedback is not “well said”',/didn’t arrive/.test(await g.text())&&!/Well said/.test(await g.text()));
 const e1=(await g.st()).earn;await g.act('talk-skip');await wait(60);ok(T+' carrying on without feedback stays put',!await up()&&await ev(()=>place)==='home',await ev(()=>screen+' '+place));ok(T+' and the chat is still paid',(await g.st()).earn>=e1+20&&(await ev(()=>did('talk','bts'))));
 // help arrives while you type
 await begin();await q([{idea:'Say what you want',th:'เอาชา',rom:'ao chaa',en:'Tea',words:[]}],300);await g.act('help-me');await p.evaluate(()=>{self.keepLine=document.querySelector('#line');keepLine.focus()});await p.keyboard.type('ao');await wait(400);
 ok(T+' help leaves the answer box alone',await p.evaluate(()=>keepLine.isConnected&&document.activeElement===keepLine&&keepLine.value==='ao')&&/Say what you want/.test(await g.text()));
 await g.act('help-me');ok(T+' and gives more when asked',/Show a whole answer/.test(await g.text()));await g.act('help-me');ok(T+' down to a whole line',/say it yourself/.test(await g.text())&&await p.inputValue('#line')==='ao');
 // opening an earlier line keeps you there
 await begin();for(let i=0;i<5;i++){await q([]);await talk('dâai khráb');await wait(120)}await ev(()=>{$('#body').scrollTop=0});await ev(()=>$('#body [data-act=show][data-i="0"]:not([hidden])').click());ok(T+' an earlier line opens without a jump',await ev(()=>$('#body').scrollTop)<5&&await ev(()=>document.activeElement?.dataset?.i)==='0',await ev(()=>$('#body').scrollTop));
 await ev(()=>$('#body [data-act=subs]').click());ok(T+' so does the subtitle switch',await ev(()=>$('#body').scrollTop)<5);
 // a reply without its English
 await q([{th:'ได้ค่ะ',rom:'dâai khâ'}]);await talk('dâai');await wait(150);await p.locator('#sheet [data-act=show][data-k=en]').last().click();ok(T+' says so when there is no English',/No English came/.test(await g.text()));
 // the same line goes on the tutor list once
 await ev(()=>{addTutor({th:'กก',rom:'gòg',en:'x',said:'me'});addTutor({th:'กก',rom:'gòg',en:'x'})});s=await g.st();const tu=Object.values(s.tutor).filter(x=>x.th==='กก');ok(T+' one question per line',tu.length===1&&tu[0].said==='me',tu.length);
 // word book
 await ev(()=>{closeSheet();S.mine.m1={th:'กก',rom:'gòg',en:'reed',t:1};S.intro.m1=1;S.cards['m1.hear']=fresh(1);save();ACT.book()});await wait(30);await p.fill('#find','reed');ok(T+' due before',await ev(()=>due().includes('m1.hear')));await g.act('drop-word');ok(T+' a removed word is no longer reviewed',!await ev(()=>due().includes('m1.hear')));
 for(const t of ['chicken ',"can't sleep"]){await p.fill('#find',t);ok(T+' finds “'+t+'”',await p.locator('#blist>div').count()>0)}
 // bargaining, then closing it before the seller answers
 for(const pick of [['haggle','haggle-pick',1800],['buy-yes','unit-pick',2500]]){await ev(()=>{S.earn=9999;closeSheet();askPrice('gaprao')});await wait(30);await g.act(pick[0]);await g.act(pick[1],'[data-ok="1"]');await g.act('close','[aria-label=Close]');await wait(150);await ev(()=>menu());await wait(pick[2]);ok(T+' the seller waits after '+pick[1],await ev(()=>screen)==='menu',await ev(()=>screen))}
 // meanings already looked up are kept
 await ev(()=>closeSheet());await q([{words:[['xaa','one']]},{words:[]}]);const m=await ev(async()=>{const d={th:'ฆฆ',rom:'xaa xbb',en:'x'};await lookUp(d);await lookUp(d);return meaning('xaa','ฆฆ')});ok(T+' a second look-up keeps the first',m==='one',m);
 await p.context().close()}
 // Claude connects after the screen is already up, and a chat carried over an update
 for(const how of ['talks','chat','carried']){const g=await open({state:seed({}),reply}),{p}=g;await p.addInitScript(how=>{const u=claude.use;claude.use=async n=>{if(n==='sample')await new Promise(r=>self.letIn=r);return u(n)};if(how==='carried')claude.hot={data:{chat:{id:'cafe',fresh:[],msgs:[{who:'v',th:'รับอะไรดีครับ',rom:'ráb à-rai dee khráb?',en:'What can I get you?'}],busy:false,done:false,used:[],heard:false,draft:'',help:{n:1,step:1,busy:1}}}}},how);await p.reload();await p.waitForTimeout(400);
  if(how==='talks')await g.ev(()=>talkMenu('beem'));if(how==='chat')await g.ev(()=>startTalk('cafe',1));ok(how+': not connected yet',/isn’t connected/.test(await g.text()));await p.evaluate(()=>letIn());await p.waitForTimeout(150);const t=await g.ev(()=>$('#sheet').open?$('#sheet').innerText:'');ok(how+': stays open and works once Claude is there',!/isn’t connected/.test(t)&&(how==='talks'?/Order a drink/.test(t):/Help me answer/.test(t)),t.slice(0,60));await p.context().close()}
 // the speaker and the microphone are never on together; a voice service that isn’t there says what to do
 {const g=await open({state:seed({}),reply}),{p}=g;await p.addInitScript(()=>{self.D={on:0};class SR{start(){D.sr=1}stop(){this.onend?.()}}self.SpeechRecognition=self.webkitSpeechRecognition=SR;const u=claude.use;claude.use=async n=>n!=='dictation'?u(n):{start:async()=>{if(D.gone)throw {code:'unavailable'};D.on=1},stop:async()=>{D.on=0;D.st?.({state:'idle',reason:'stopped'})},onPartial:()=>()=>{},onFinal:()=>()=>{},onState:f=>{D.st=f;return()=>{}}}});await p.reload();await p.waitForTimeout(400);
  await g.ev(()=>startTalk('cafe',1));await g.act('mic');const a=await p.evaluate(()=>D.on);await p.locator('#sheet .log [data-act=speak]').click();ok('playing a line stops the microphone',a===1&&await p.evaluate(()=>D.on)===0);
  await p.evaluate(()=>D.gone=1);await g.act('mic');await p.waitForTimeout(60);ok('says to press again',/Press the microphone again/.test(await p.innerText('#toast')),await p.innerText('#toast'));await g.act('mic');ok('and that works',await p.evaluate(()=>D.sr)===1)}
});
