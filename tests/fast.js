// Fast ears: a round of seven lines, two questions each, what is saved, what comes back, the list and the places.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const g=await open({phone,dark:!phone,state:seed({})}),{p}=g,T=phone?'phone:':'laptop:';
 const wide=async n=>ok(`${T} ${n} fits the screen`,await p.evaluate(()=>{const b=document.querySelector('#body');return document.documentElement.scrollWidth<=innerWidth+1&&b.scrollWidth<=b.clientWidth+1}));
 const go=async()=>{await p.click('[data-act=practice]');await g.act('feat','[data-id=fast]')};
 const now=()=>p.evaluate(()=>MORE.fast.find(x=>x.fth===T.said.at(-1))),right='#sheet .opts [data-ok="1"]',wrong='#sheet .opts [data-ok="0"]';
 // content
 const c=await p.evaluate(()=>{const F=MORE.fast,bad=[];for(const x of F){for(const k of ['th','rom','fth','from','en','note'])if(!x[k])bad.push(x.th+' has no '+k);if(new Set(x.gap).size!==3)bad.push('gap '+x.th);
   if(!` ${x.rom} `.includes(` ${x.gap[0]} `)||!` ${x.from} `.includes(` ${x.gap[1]} `))bad.push('gap not in line '+x.th);if(!MORE.fastKinds[x.kind])bad.push('kind '+x.th);if(x.at&&!PLACES.some(q=>q.id===x.at))bad.push('place '+x.at);
   for(const [r,t] of [[x.rom,x.th],[x.from,x.fth]])for(const w of r.split(' '))if(!meaning(w.normalize('NFC').toLowerCase(),t))bad.push('no meaning '+w+' '+t)}
  return {bad,n:F.length,en:new Set(F.map(x=>x.en)).size,f:new Set(F.map(x=>x.fth)).size,la:meaning('lá','ไปละนะ'),each:meaning('lá','โลละเท่าไหร่')}});
 ok(T+' content is complete',!c.bad.length&&c.n>=40&&c.en===c.n&&c.f===c.n,c.bad.join('; ')+' '+c.n);ok(T+' lá means the right thing in each line',/already/.test(c.la)&&/each/.test(c.each),c.la+' / '+c.each);
 await go();ok(T+' says it is a computer voice',/computer voice/.test(await g.text())&&/not a real person/.test(await g.text()));await wide('start');await g.shot('fe-start'+(phone?1:0));
 // first question: sound only
 await g.act('fe-go');let x=await now();const t1=await g.text();ok(T+' nothing on screen before the answer',!t1.includes(x.from)&&!t1.includes(x.rom)&&!t1.includes(x.fth));ok(T+' the everyday form is spoken',(await p.evaluate(()=>T.said.at(-1)))===x.fth);
 ok(T+' four meanings',await p.locator('#sheet .opts button').count()===4);await g.shot('fe-ear'+(phone?1:0));await wide('first question');
 const miss=x;await p.locator(wrong).first().click();ok(T+' wrong answer plays it again',await p.evaluate(()=>T.said.length)===2);await p.click(right);let k=(await g.st()).x['fast.'+x.fth];ok(T+' a miss is saved',k.n===1&&k.ear===0,JSON.stringify(k));
 await g.act('drill-next');const t2=await g.text();ok(T+' gap hides the short form',!(' '+(await p.innerText('#sheet .card .rom'))+' ').includes(' '+x.gap[1]+' ')&&/in the gap/.test(t2));await g.shot('fe-gap'+(phone?1:0));
 await p.locator(wrong,{hasText:x.gap[0]}).first().click();await p.click(right);ok(T+' both forms and a note shown',(await p.locator('.fe-pair .spk').count())===2&&(await g.text()).includes(x.note)&&(await p.locator('.fe-mark').count())>=2);ok(T+' not checked yet',await p.locator('.fe-pair .unchk').count()===1);
 await g.shot('fe-pair'+(phone?1:0));await wide('answer');await g.act('drill-next');
 const played=new Set([miss.fth]);
 // the rest, by keyboard on the laptop
 for(let i=2;i<14;i++){played.add((await now()).fth);if(phone)await p.click(right);else{await p.focus(right);await p.keyboard.press('Enter')}if(phone)await g.act('drill-next');else await p.keyboard.press('Enter')}
 const end=await g.text();ok(T+' counts at the end',/understood 6 of 7/.test(end)&&/shortened part in 6 of 7/.test(end),end.slice(0,200));let s=await g.st();const ks=Object.keys(s.x).filter(k=>k.startsWith('fast.'));ok(T+' seven lines saved',ks.length===7,ks.length);await g.shot('fe-end'+(phone?1:0));
 // the missed line comes back, the other six are new
 await g.act('drill-again');x=await now();await g.act('fe-show');ok(T+' the line can be shown',(await g.text()).includes(x.from));await p.click(right);ok(T+' but that is not by ear',(await g.st()).x['fast.'+x.fth].ear===0);await g.act('drill-next');await p.click(right);await g.act('drill-next');
 const q=[x.fth];for(let i=2;i<14;i++){q.push((await now()).fth);await p.click(right);await g.act('drill-next')}
 const q2=[...new Set(q)];ok(T+' the missed line came back with six new ones',q2.length===7&&q2.includes(miss.fth)&&q2.filter(t=>played.has(t)).length===1,q2.join(' '));
 // no sound
 for(const [n,o,brk] of [['with no sound the line is shown',{voice:'device'},0],['the line appears if the voice fails',{},1]]){const q=await open({phone,state:seed({set:o})});if(brk){await q.p.addInitScript(()=>{const u=claude.use;claude.use=async n=>n==='tts'?{speak:()=>Promise.reject({code:'x'}),stop:async()=>{}}:u(n)});await q.p.reload();await q.p.waitForFunction(()=>self.MORE)}
  await q.p.click('[data-act=practice]');await q.act('feat','[data-id=fast]');await q.act('fe-go');await q.p.waitForTimeout(200);ok(T+' '+n,await q.p.evaluate(()=>MORE.fast.some(x=>x.from===document.querySelector('#fe-line .rom')?.textContent)));if(!brk)await q.shot('fe-silent'+(phone?1:0));await q.p.context().close()}
 // the list
 await g.act('fe-list');ok(T+' six kinds, every line',await p.locator('.fe-kind').count()===6&&await p.locator('.fe-pair').count()===c.n);await p.locator('.fe-kind summary').nth(4).click();await p.waitForTimeout(100);await wide('list');await g.shot('fe-list'+(phone?1:0));
 await p.locator('.fe-kind[open] .fe-mark').first().click();ok(T+' a word can be tapped',await p.locator('.fe-kind[open] .gl:not([hidden])').count()===1);
 // places
 const at=async id=>{await p.evaluate(id=>{document.querySelector('#sheet').close();practice(id)},id);return await p.locator('#sheet [data-act=feat][data-id=fast]').count()};
 ok(T+' not offered with one line',await at('temple')===0);ok(T+' offered on the farm',await at('farm')===1);ok(T+' offered at the taxi stand',await at('taxi')===1);await g.act('feat','[data-id=fast]');
 const tx=[];const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];for(let i=0;i<n;i++){tx.push((await now()).at);await p.click(right);await g.act('drill-next')}ok(T+' only lines from there',n===8&&tx.every(a=>a==='taxi'),n);
 }});
