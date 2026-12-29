const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const D=__dirname+'/../game',OUT=__dirname;const ty={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'};
const srv=http.createServer((q,r)=>{const f=path.join(D,q.url==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':(ty[f.split('.').pop()]||'text/plain')+';charset=utf-8'});r.end(b||'')})}).listen(0);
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
   if(c('[data-act=write-show]'))return 'x';
   if(c('[data-act=meet-next]')||c('[data-act=next]')||c('[data-act=spot-next]')||c('[data-act=trace]'))return 'x';
   if(q('#sheet h2').textContent==='Trace it')return c('[data-act=spot]')&&'x';
   if(c('[data-act=pick][data-ok="1"]')||c('[data-act=spot-pick][data-ok="1"]'))return 'x';
   if(c('[data-act=reveal-say]'))return 'x';if(c('[data-act=grade][data-r="3"]'))return 'x';return 'stop:'+q('#sheet h2').textContent});
   if(w!=='x')return w;await p.waitForTimeout(12)}return 'LOOP'};
 const rwx=p=>p.evaluate(()=>{window.RWX=[NOTES_WORDS,NEW_WORDS,...Object.values(PLACE_WORDS),READ_WORDS].join('\n').split('\n').filter(Boolean).map(r=>{const c=r.split('|');return {id:c[0],th:c[1].replace(/[/*]/g,'')}})});

 // a save from the first version, with no quest data
 const c=await b.newContext({reducedMotion:'reduce',viewport:{width:1100,height:1000}});const p=await c.newPage();p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(30000);p.on('pageerror',e=>errs.push(e.message));p.on('console',e=>e.type()==='error'&&errs.push(e.text()));
 await p.addInitScript(()=>{if(!sessionStorage.DB){const gr={};for(const c of 'มานกีดป')gr[c]={ok:3,met:1,t:5};sessionStorage.setItem('DB',JSON.stringify({v:1,cards:{},sort:{gai:{v:'know',t:9}},intro:{sug:7},gr,own:{cat:1},days:{},fixes:{},tutor:{},mine:{m1:{th:'หวาน',rom:'wǎan',en:'sweet',t:3}},talks:{mango:{n:2,t:4}},earn:77,spent:30,set:{voice:'claude',rate:.9,signs:false,t:99}}))}});
 await p.addInitScript(mock);await p.goto(url);await p.waitForTimeout(1000);await rwx(p);log('old save: coins',await p.innerText('#coins'),'| h1',await p.innerText('h1'),'|',await p.innerText('#read'),'|',(await p.innerText('#quest')).replace(/\n/g,' '));
 await p.click('header [data-act=menu]');await p.click('#body [data-act=talk-menu]');log('talks:',(await p.locator('#body strong').allInnerTexts()).join(', '));await close(p);
 await p.click('header [data-act=menu]');await p.click('#body [data-act=book]');await p.fill('#find','sweet');log('own word kept:',await p.locator('#blist>div').count());await close(p);await p.click('header [data-act=menu]');await p.click('#body [data-act=sound]');log('subs default on:',await p.isChecked('[name=subs][value=on]'));await close(p);
 await p.click('header [data-act=menu]');await p.click('#body [data-act=letters]');await p.screenshot({path:OUT+'/o-letters.png'});await close(p);
 // everything unlocked, all words met: labels in every place, wrong answers, all symbols traced
 await p.evaluate(()=>{const s=JSON.parse(sessionStorage.DB);s.q={q:7,s:0,n:0};for(const w of RWX)if(!w.id.startsWith('r_'))s.intro[w.id]=1;for(const l of LETTERS.slice(0,16))s.gr[l.c]={ok:3,met:1,t:50};sessionStorage.DB=JSON.stringify(s);localStorage.clear()});await p.reload();await p.waitForTimeout(1000);await rwx(p);await p.screenshot({path:OUT+'/o-farm.png'});
 for(const x of ['market','kitchen','garage','clinic','temple']){await p.click(`#places [data-id=${x}]`);await p.screenshot({path:OUT+`/o-${x}.png`})}
 await p.click('#dock [data-act=errands]');await A(p,'errand','[data-i="1"]');await p.waitForTimeout(60);const w=await p.evaluate(()=>{const m=document.querySelector('#hunt .spk').dataset.t.replace('อยู่ไหน',''),g=[...document.querySelectorAll('#scene .thing')].find(x=>RWX.find(w=>w.id===x.dataset.id).th!==m);g.dispatchEvent(new MouseEvent('click',{bubbles:true}));return document.querySelector('#toast').textContent+' | '+document.querySelector('#hunt').innerText.replace(/\n/g,' ')});log('wrong hunt:',w);await p.click('[data-act=hunt-stop]');
 await p.click('#dock [data-act=errands]');await A(p,'errand','[data-i="0"]');for(let k=0;k<9;k++)await p.click('[data-act=more]:enabled');await A(p,'order-give');log('wrong order:',await p.innerText('.err'));await A(p,'order-give');log('english after two misses:',await p.locator('.them p').count());await close(p);
 // tap targets really reachable with a mouse at their drawn centre?
 const blocked=[];for(const x of ['market','kitchen','garage','clinic','temple']){await p.click(`#places [data-id=${x}]`);await p.evaluate(()=>scrollTo(0,0));blocked.push(...await p.evaluate(()=>[...document.querySelectorAll('#scene .thing')].filter(g=>{const r=g.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !g.contains(e)}).map(g=>g.dataset.id)))}log('covered items:',blocked);
 await p.click('#places [data-id=farm]');for(let i=16;i<44;i++){await p.click('header [data-act=menu]');await p.click('#body [data-act=letters]');await A(p,'letter',`[data-i="${i}"]`);await A(p,'trace');await p.waitForTimeout(120);if([18,20,23].includes(i))await p.screenshot({path:OUT+`/o-trace${i}.png`});await A(p,'spot');const r=await solve(p);await close(p);if(i===23)log('last letter',r)}
 log(await p.innerText('#read'),'|',(await p.innerText('#quest')).replace(/\n/g,' '));await p.screenshot({path:OUT+'/o-farm2.png'});
 log('ERRORS',[...new Set(errs)]);await b.close();srv.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)});