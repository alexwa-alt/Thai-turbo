// Tell it again: with no microphone, with one, with Claude's suggestions, and when Claude can't answer.
const {run,seed}=require('./lib.js');
const fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
// A stand-in for the browser's own speech recognition
const SRX=()=>{window.SpeechRecognition=window.webkitSpeechRecognition=class{start(){setTimeout(()=>{this.onresult({results:[[{transcript:'เมื่อวานผมไปตลาด '+(window.nth=(window.nth||0)+1)}]]})},20)}stop(){this.onend?.()}}};
const DEAF=()=>{window.SpeechRecognition=window.webkitSpeechRecognition=undefined};
const reply=`i=>window.fail?(()=>{throw {code:window.fail}})():window.odd?{fixes:'none'}:{heard:'You went to the market.',fixes:[{said:'ผมไปตลาด',th:'เมื่อวานผมไปตลาดมา',rom:'mûea-waan phǒm bpai dtà-làad maa',en:'I went to the market yesterday',why:'<i>maa</i> shows you are back',unsure:false},{said:'x',th:'ซื้อผลไม้มาด้วย',rom:'súe pǒn-lá-mái maa dûay',en:'I bought fruit too',why:'Joins the story up',unsure:true},{th:'',rom:'',en:''}]}`;
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone':'laptop';
 let g=await open({phone,dark:!phone,state:seed({words:['maa'],set:{me:phone?'f':'m'}})}),{p}=g;
 await p.addInitScript(DEAF);await p.reload();await p.waitForFunction(()=>self.MORE?.tell);await p.waitForTimeout(100);
 const d=await p.evaluate(()=>MORE.tell.topics.map(t=>[t.id,t.ask.length,t.words.length]));ok(T+' 15 or more topics, three questions each',d.length>=15&&d.every(x=>x[1]===3&&x[2]>=3)&&new Set(d.map(x=>x[0])).size===d.length,d.length);
 await p.click('[data-act=practice]');await g.act('feat','[data-id=tell]');await g.shot('tell-a'+(phone?1:0));ok(T+' list fits',await fits(p));await g.act('tell-pick','[data-id=lost]');
 ok(T+' player line in their own way of speaking',phone?/wan nán chǎn hǎa/.test(await g.text()):/wan nán phǒm hǎa/.test(await g.text()));ok(T+' card fits',await fits(p));await g.shot('tell-b'+(phone?1:0));
 const faces=[];for(let i=0;i<3;i++){faces.push(await p.textContent('#sheet .ask'));await g.act('tell-begin');ok(T+' no microphone, no box',await p.locator('#sheet .mic, #tasaid').count()===0);ok(T+' length '+i,[/about a minute/,/45 seconds/,/half a minute/][i].test(await g.text()));if(!i){await p.waitForTimeout(2300);const w=await p.$eval('.taline i',e=>parseFloat(e.style.width));ok(T+' the line creeps along',w>1&&w<8,w);await g.shot('tell-c'+(phone?1:0))}
  if(i<2)ok(T+' nothing recorded yet',!(await g.st()).x['tell.log']);await g.act('tell-said');if(i===0)await g.shot('tell-d'+(phone?1:0))}
 ok(T+' three different listeners',new Set(faces).size===3,faces.join());let s=await g.st();ok(T+' saved, paid, counted as a day',s.x['tell.log'].l.length===1&&s.x['tell.log'].l[0].id==='lost'&&s.earn===10&&Object.values(s.days).some(x=>x.tell===1));
 ok(T+' no suggestions without words, and Claude never asked',await p.locator('[data-act=tell-ideas]').count()===0&&await p.evaluate(()=>T.prompts.length)===0);await g.act('tell-list');ok(T+' told once',/Told once/.test(await g.text()));
 // with a microphone
 g=await open({phone,reply,state:seed({words:['maa']})});p=g.p;await p.addInitScript(SRX);await p.reload();await p.waitForFunction(()=>self.MORE);await p.waitForTimeout(100);await p.click('[data-act=practice]');await g.act('feat','[data-id=tell]');await g.act('tell-pick','[data-id=market]');
 for(let i=0;i<3;i++){await g.act('tell-begin');await g.act('mic');await p.waitForFunction(()=>document.querySelector('#tasaid').value);if(!i)await g.shot('tell-e'+(phone?1:0));await g.act('tell-said')}
 ok(T+' nothing sent until asked',await p.evaluate(()=>T.prompts.length)===0);
 for(const [code,re] of [['rate_limited',/busy or you’ve reached/],['not_granted',/get suggestions/],['refused',/didn’t come through/]]){await p.evaluate(c=>window.fail=c,code);await g.act('tell-ideas');await p.waitForSelector('#sheet .err');ok(T+' '+code+' explained, can carry on',re.test(await g.text())&&await p.locator('[data-act=tell-list]').count()===1)}
 await p.evaluate(()=>{window.fail='';window.odd=1});await g.act('tell-ideas');await p.waitForSelector('#sheet .err');ok(T+' an odd reply is an error, not praise',await p.locator('[data-act=tell-tutor],#sheet .good').count()===0);await p.evaluate(()=>{window.odd=0});
 await g.act('tell-ideas');await p.waitForSelector('[data-act=tell-tutor]');const pr=await p.evaluate(()=>T.prompts.at(-1));ok(T+' sends the last telling only',/ตลาด 3/.test(pr)&&!/ตลาด [12]/.test(pr));ok(T+' two suggestions, escaped',await p.locator('[data-act=tell-tutor]').count()===2&&await p.locator('#sheet .fix i').count()===0);ok(T+' results fit',await fits(p));await g.shot('tell-f'+(phone?1:0));
 ok(T+' nothing added by itself',Object.keys((await g.st()).tutor).length===0);await p.locator('[data-act=tell-tutor]').first().click();s=await g.st();ok(T+' added to the tutor list',Object.values(s.tutor).length===1&&Object.values(s.tutor)[0].said==='ผมไปตลาด');ok(T+' what was said is not kept',!JSON.stringify(s.x).includes('ตลาด'));
}});
