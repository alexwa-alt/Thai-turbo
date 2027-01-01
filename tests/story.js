const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const D=__dirname+'/../game',OUT=__dirname;const ty={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'};
const {right}=require('./hands.js');
const srv=http.createServer((q,r)=>{const f=path.join(D,q.url==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':(ty[f.split('.').pop()]||'text/plain')+';charset=utf-8'});if(q.url.startsWith('/app.js')){b=String(b);const i=b.lastIndexOf('}');b=b.slice(0,i)+';self.__ev=s=>eval(s);'+b.slice(i)}r.end(b||'')})}).listen(0);
const mock=()=>{const store=JSON.parse(sessionStorage.getItem('DB')||'null');window.T={said:[],prompts:[],sets:0};let val=store,cbs=[];
 const snap=()=>({exists:!!val,data:()=>Object.freeze(JSON.parse(JSON.stringify(val))),metadata:{fromCache:false}});
 const sample={json:async(i,o)=>{T.prompts.push(i);await new Promise(r=>setTimeout(r,60));if(T.fail){T.fail=0;throw {code:'upstream_error'}}
  if(typeof i==='string')return {outcome:'Auntie went home happy <b>x</b>.',fixes:[{said:'mee mamuang',th:'มีมะม่วงสุกครับ',rom:'mee má-mûang sùg khráb',en:'I have ripe mangoes.',why:'Add the word for ripe.',unsure:false},{said:'x',th:'ใส่ตะกร้าไหมครับ',rom:'sài dtà-grâa mái khráb',en:'Shall I put them in a basket?',why:'More natural.',unsure:true}],words:[{th:'หวาน',rom:'wǎan',en:'sweet'}]};
  return {th:'สุกจริงหรือเปล่า <img src=x onerror=T.x=1>',rom:'sùg jing rǔe bplào?',en:'Are they really ripe?',used:[],done:false}}};
 window.claude={use:async n=>({db:{doc:()=>({onSnapshot:f=>{cbs.push(f);setTimeout(()=>f(snap()),150)},set:async v=>{val=v;T.sets++;sessionStorage.setItem('DB',JSON.stringify(v));cbs.forEach(f=>f(snap()))}})},user:{id:async()=>'u1'},sample,tts:{speak:async(t,o)=>{T.said.push([t,o.language]);return{playedMs:1}},stop:async()=>{}},
  dictation:{start:async o=>{T.lang=o.language;setTimeout(()=>T.fin?.({text:'มะม่วงสุก'}),50)},stop:async()=>T.st?.({state:'idle',reason:'stopped'}),onPartial:()=>()=>{},onFinal:f=>{T.fin=f;return()=>{}},onState:f=>{T.st=f;return()=>{}}}}[n]||null)}};
(async()=>{const url='http://localhost:'+srv.address().port,b=await chromium.launch();const errs=[];const log=(...a)=>console.log(...a);
 const mk=async(o,m)=>{const c=await b.newContext({reducedMotion:'reduce',...o});const p=await c.newPage();p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(30000);p.on('pageerror',e=>errs.push(e.message));p.on('console',e=>e.type()==='error'&&errs.push(e.text()+' '+(e.location().url||'')));if(m)await p.addInitScript(mock);await p.goto(url);await p.waitForTimeout(900);return p};
 const A=async(p,a,x='')=>p.click(`#sheet [data-act="${a}"]${x}`);

 const close=async p=>{if(await p.evaluate(()=>document.querySelector('#sheet').open))await p.click('.top [data-act=close]')};
 const vis=(p,s)=>p.locator(s).first().isVisible();
 const solve=async p=>{ // plays whatever is on screen until a done screen
  for(let i=0;i<120;i++){const w=await p.evaluate(()=>{const q=s=>document.querySelector(s),B=q('#body'),open=q('#sheet').open;
   if(!open){const h=q('#hunt');if(!h.hidden){const m=h.querySelector('.spk').dataset.t.replace('อยู่ไหน','');const g=[...document.querySelectorAll('#scene .thing')].find(x=>{const r=RWX.find(w=>w.id===x.dataset.id);return r&&r.th===m});if(!g)return 'NOHUNT '+m;g.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 'x'}return 'closed'}
   const c=s=>{const b=B.querySelector(s);if(b&&!b.disabled&&b.offsetParent){b.click();return 1}};
   if(B.querySelector('.goods')){if(c('[data-act=order-next]'))return 'x';const txt=B.querySelector('.lines .spk').dataset.t,N=['หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];
     for(const d of B.querySelectorAll('.goods>div')){const id=d.querySelector('[data-act=more]').dataset.id,g=GOODS[id];const k=N.findIndex(n=>txt.includes(g.th+n+g.cth));if(k>=0)for(let z=0;z<=k;z++)B.querySelector(`[data-act=more][data-id=${id}]`).click()}
     B.querySelector('[data-act=order-give]').click();return B.querySelector('.good')?'x':'ORDER '+txt+B.innerText}
   if(q('.grid')&&q('[data-act=tiles-check]')){document.querySelectorAll('.grid [data-ok="1"]').forEach(x=>x.click());c('[data-act=tiles-check]');return 'x'}
   if(c('[data-act=speak-as][data-k="m"]')||c('[data-act=loop-go]'))return 'x';
   if(__ev("screen==='loop'&&loopNow().k==='hand'&&lp.at==='ask'"))return 'hand';
   if(q('#body .lp'))return c('[data-act=loop-next]')||c('[data-act=loop-said]')||c('[data-act=loop-do]')||c('[data-act=loop-open]')||c('[data-act=loop-had][data-v="1"]')||c('[data-act=loop-pick][data-ok="1"]')||(()=>{const l=[...B.querySelectorAll('[data-act=loop-tap]:not([data-tried])')][0];if(!l)return 0;l.dataset.tried=1;l.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 1})()?'x':'wait';
   if(c('[data-act=write-show]'))return 'x';
   if(c('[data-act=meet-next]')||c('[data-act=next]')||c('[data-act=spot-next]')||c('[data-act=trace]'))return 'x';
   if(q('#sheet h2').textContent==='Trace it')return c('[data-act=spot]')&&'x';
   if(c('[data-act=pick][data-ok="1"]')||c('[data-act=spot-pick][data-ok="1"]'))return 'x';
   if(c('[data-act=reveal-say]'))return 'x';if(c('[data-act=grade][data-r="3"]'))return 'x';return 'stop:'+q('#sheet h2').textContent});
   if(w==='hand'){const ev=(f,...a)=>p.evaluate(([f,a])=>__ev('('+f+')')(...a),[String(f),a]);await p.waitForTimeout(310);await right({p,ev});continue}
   if(w!=='x'&&w!=='wait')return w;await p.waitForTimeout(await p.locator('#body .lp').count()?310:12)}return 'LOOP'};
 const rwx=p=>p.evaluate(()=>{window.RWX=[NOTES_WORDS,NEW_WORDS,...Object.values(PLACE_WORDS),READ_WORDS].join('\n').split('\n').filter(Boolean).map(r=>{const c=r.split('|');return {id:c[0],th:c[1].replace(/[/*]/g,'')}})});

 const p=await mk({viewport:{width:1100,height:1000}},1);await rwx(p);await p.screenshot({path:OUT+'/s0.png'});
 const seen=new Set();let n=0,shots={},done=0;
 for(let i=0;i<70;i++){let st=await p.evaluate(()=>JSON.parse(localStorage.getItem('naa-dee-v1')||'{}').q||{q:0,s:-1});if(st.q>=9){log('STORY DONE after',i);done=1;break}
  await p.click('#quest [data-act=quest]');await p.waitForTimeout(30);
  if(await vis(p,'#body [data-act=quest-start]')){log('Q'+(st.q+1),(await p.innerText('#sheet h2')),'|',(await p.innerText('#body')).replace(/\n+/g,' / ').slice(0,st.q<1?400:60));if(st.q<2)await p.screenshot({path:OUT+`/s-intro${st.q}.png`});await A(p,'quest-start');await p.waitForTimeout(40)}
  if(await vis(p,'#body [data-act=quest-end]')){if(st.q===1)await p.screenshot({path:OUT+'/s-end.png'});await A(p,'quest-end');await p.waitForTimeout(30);await close(p);await p.screenshot({path:OUT+`/s-place${st.q+1}.png`});continue}
  if(await vis(p,'#body [data-act=talk-now]')){log('   offered new words first');await A(p,'talk-now');await p.waitForTimeout(40)}
  if(await vis(p,'#line')){if(st.q===0){log('sub shown:',await p.innerText('.them .sub'));await A(p,'subs');log('sub off count',await p.locator('.them .sub').count());await A(p,'subs')}
   await p.fill('#line','khráb');await A(p,'send');await p.waitForTimeout(150);if(st.q===0)await p.screenshot({path:OUT+'/s-chat.png'});await A(p,'debrief');await p.waitForTimeout(150);if(st.q===0)await p.screenshot({path:OUT+'/s-debrief.png'});await close(p);continue}
  const kind=await p.evaluate(()=>!document.querySelector('#hunt').hidden?'hunt':document.querySelector('.goods')?'order':document.querySelector('#sheet h2').textContent.split(' ')[0]);
  if(!shots[kind+(kind==='hunt'?st.q:'')]){shots[kind+(kind==='hunt'?st.q:'')]=1;await p.waitForTimeout(60);await p.screenshot({path:OUT+`/s-${kind}${kind==='hunt'?st.q:''}.png`})}
  const r=await solve(p);log('   step',st.s,kind,'->',r);if(/NOHUNT|LOOP|ORDER/.test(r))break;await close(p);n++}
 if(!done)log('FAIL the farm story never finished');await p.screenshot({path:OUT+'/s-final.png'});log('coins',await p.innerText('#coins'),'|',await p.innerText('#quest'));
 await p.click('#dock [data-act=errands]');await p.screenshot({path:OUT+'/s-errands.png'});for(const i of [0,1]){await A(p,'errand',`[data-i="${i}"]`);await p.waitForTimeout(80);log('errand',i,await solve(p));await close(p);await p.click('#dock [data-act=errands]')}
 log((await p.innerText('#body')).replace(/\n+/g,' / '));await close(p);await p.waitForTimeout(1500);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(900);log('after reload:',(await p.innerText('#quest')).replace(/\n/g,' '),await p.innerText('#coins'));
 log('ERRORS',[...new Set(errs)]);await b.close();srv.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)});