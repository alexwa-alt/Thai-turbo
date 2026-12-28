const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const D=__dirname+'/../game',OUT=__dirname;const ty={html:'text/html',js:'text/javascript',css:'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(D,q.url==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':(ty[f.split('.').pop()]||'text/plain')+';charset=utf-8'});r.end(b||'')})}).listen(0);
const mock=()=>{const store=JSON.parse(sessionStorage.getItem('DB')||'null');window.T={said:[],prompts:[],sets:0};let val=store,cbs=[];
 const snap=()=>({exists:!!val,data:()=>Object.freeze(JSON.parse(JSON.stringify(val))),metadata:{fromCache:false}});
 const sample={json:async(i,o)=>{T.prompts.push(i);await new Promise(r=>setTimeout(r,60));if(T.fail){T.fail=0;throw {code:'upstream_error'}}
  if(typeof i==='string')return {outcome:'Auntie went home happy <b>x</b>.',fixes:[{said:'mee mamuang',th:'มีมะม่วงสุกครับ',rom:'mee má-mûang sùg khráb',en:'I have ripe mangoes.',why:'Add the word for ripe.',unsure:false},{said:'x',th:'ใส่ตะกร้าไหมครับ',rom:'sài dtà-grâa mái khráb',en:'Shall I put them in a basket?',why:'More natural.',unsure:true}],words:[{th:'หวาน',rom:'wǎan',en:'sweet'}]};
  return {th:'สุกจริงหรือเปล่า <img src=x onerror=T.x=1>',rom:'sùg jing rǔe bplào?',en:'Are they really ripe?',used:['sug','dib'],done:false}}};
 window.claude={use:async n=>({db:{doc:()=>({onSnapshot:f=>{cbs.push(f);setTimeout(()=>f(snap()),150)},set:async v=>{val=v;T.sets++;sessionStorage.setItem('DB',JSON.stringify(v));cbs.forEach(f=>f(snap()))}})},user:{id:async()=>'u1'},sample,tts:{speak:async(t,o)=>{T.said.push([t,o.language]);return{playedMs:1}},stop:async()=>{}},
  dictation:{start:async o=>{T.lang=o.language;setTimeout(()=>T.fin?.({text:'มะม่วงสุก'}),50)},stop:async()=>T.st?.({state:'idle',reason:'stopped'}),onPartial:()=>()=>{},onFinal:f=>{T.fin=f;return()=>{}},onState:f=>{T.st=f;return()=>{}}}}[n]||null)}};
(async()=>{const url='http://localhost:'+srv.address().port,b=await chromium.launch();const errs=[];const log=(...a)=>console.log(...a);
 const mk=async(o,m)=>{const c=await b.newContext({reducedMotion:'reduce',...o});const p=await c.newPage();p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(30000);p.on('pageerror',e=>errs.push(e.message));p.on('console',e=>e.type()==='error'&&errs.push(e.text()+' '+(e.location().url||'')));if(m)await p.addInitScript(mock);await p.goto(url);await p.waitForTimeout(900);return p};
 const A=async(p,a,x='')=>p.click(`#sheet [data-act="${a}"]${x}`);
 const p=await mk({viewport:{width:1100,height:850}},1);await p.screenshot({path:OUT+'/1.png'});
 await p.click('#dock [data-act=sort]');await p.screenshot({path:OUT+'/2.png'});
 for(let i=0;i<40;i++)await A(p,'sorted',`[data-v=${i%4==0?'new':i%4==1?'shaky':'know'}]`);
 log('sorted:',(await p.innerText('#body')).replace(/\n/g,' '));
 await p.click('.top [data-act=close]');
 await p.click('g[data-who=noi]');await A(p,'talk','[data-id=mango]');await A(p,'show','[data-k=rom]');await A(p,'show','[data-k=en]');await A(p,'mic');await p.waitForTimeout(120);log('mic lang',await p.evaluate(()=>T.lang),await p.inputValue('#line'));await A(p,'send');await p.waitForTimeout(200);
 await p.evaluate(()=>T.fail=1);await p.fill('#line','mai dib khrab');await p.keyboard.press('Enter');await p.waitForTimeout(200);log('err:',await p.innerText('.err'));await A(p,'retry');await p.waitForTimeout(200);await A(p,'tutor','[data-i="2"]');await p.screenshot({path:OUT+'/10.png'});
 log('chips yes:',await p.locator('.chips .yes').allInnerTexts());await A(p,'debrief');await p.waitForTimeout(200);await p.screenshot({path:OUT+'/11.png'});await A(p,'plant');await A(p,'close',':not([aria-label])');
 log('injected?',await p.evaluate(()=>T.x||0),'tts langs',await p.evaluate(()=>[...new Set(T.said.map(x=>x[1]))]+''));
 for(const a of ['book','tutor-list','shop','sound']){await p.click(`.more [data-act=${a}]`);await p.waitForTimeout(80);await p.screenshot({path:OUT+`/m-${a}.png`});if(a=='shop')await A(p,'buy',':enabled');await p.click('.top [data-act=close]')}
 await p.waitForTimeout(1600);const c1=await p.innerText('#coins');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(900);log('reload from online store: coins',c1,'->',await p.innerText('#coins'),await p.innerText('#sync'));
 log('ERRORS',[...new Set(errs)]);await b.close();srv.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)});
