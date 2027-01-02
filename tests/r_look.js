// Layout, loading and keyboard: things found by looking at every screen and by breaking the downloads.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const D=process.env.D||path.join(__dirname,'../game'),ty={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'};
(async()=>{const errs=[],b=await chromium.launch();let bad=()=>false;const ok=(c,t,x='')=>console.log(c?'ok  ':'FAIL',t,c?'':JSON.stringify(x));
 const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(bad(u)){r.writeHead(503);return r.end()}fs.readFile(path.join(D,u==='/'?'index.html':u),(e,x)=>{r.writeHead(e?404:200,{'content-type':(ty[u.split('.').pop()]||'text/html')+';charset=utf-8'});if(x&&u==='/app.js'){x=String(x);const i=x.lastIndexOf('}');x=x.slice(0,i)+';self.__ev=s=>eval(s);'+x.slice(i)}r.end(x||'')})}).listen(0),url='http://localhost:'+srv.address().port;
 const open=async(o={},wait=1)=>{const c=await b.newContext({viewport:{width:375,height:667},reducedMotion:'reduce',...o}),p=await c.newPage();p.setDefaultTimeout(20000);if(wait)p.on('pageerror',e=>errs.push(e.message));await c.route(/fonts\.g/,r=>r.abort());await p.goto(url);if(wait)await p.waitForFunction(()=>self.MORE&&self.__ev);const ev=(f,...a)=>p.evaluate(([f,a])=>__ev('('+f+')')(...a),[String(f),a]);return {c,p,ev}};
 const meet=()=>{const t=Date.now();for(const w of WORDS){S.intro[w.id]=t;for(const k of ['hear','say'])S.cards[w.id+'.'+k]={due:t+9e8,stability:9,difficulty:5,elapsed_days:1,scheduled_days:9,learning_steps:0,reps:3,lapses:0,state:2,last_review:t,t}}for(const h of HOMEWARE)S.own[h.id]=t;render()};

 // Downloads that fail
 const n={};bad=u=>/^\/(words|app)\.js$|^\/style\.css$/.test(u)&&(n[u]=(n[u]||0)+1)===1;
 {const {p,c}=await open({},0);const up=await p.waitForFunction(()=>!document.body.classList.contains('booting')&&[...document.styleSheets].some(s=>/style\.css/.test(s.href)),null,{timeout:9000}).then(()=>1,()=>0);ok(up,'a script and a style sheet that fail once are fetched again and the game opens',n);await c.close()}
 bad=u=>u==='/words.js';{const {p,c}=await open({},0);await p.waitForTimeout(500);ok(await p.evaluate(()=>/Try again/.test(document.querySelector('#home .where').textContent)),'a file that never comes leaves a message and a button');await c.close()}
 bad=()=>false;

 {const {p,ev,c}=await open();
  // A new sheet starts at its top
  await ev(()=>menu());await p.evaluate(()=>{document.querySelector('#body').scrollTop=300});const down=await p.evaluate(()=>document.querySelector('#body').scrollTop);await ev(()=>{closeSheet();practice()});await p.waitForTimeout(100);
  const top=await p.evaluate(()=>document.querySelector('#body').scrollTop);ok(down>100&&top===0,'a sheet opens at the top after another was scrolled',[down,top]);
  // The hint after a wrong tap can be seen on a small phone
  const seen=await ev(async()=>{const o=[];for(let i=0;i<4;i++){closeSheet();drill({title:'T',items:[1],card:()=>({ask:'Which one?',body:'<div class="card" style="height:400px"></div>',one:1,opts:[['a',1],['b',0],['c',0],['d',0]]}),miss:()=>'<p class="note">Not that one.</p>'});document.querySelector('#sheet .opts [data-ok="0"]').click();await new Promise(r=>setTimeout(r,60));const a=document.querySelector('#after').getBoundingClientRect(),b=document.querySelector('#body').getBoundingClientRect();o.push(a.bottom<=b.bottom+1)}closeSheet();return o});ok(seen.every(Boolean),'the hint after a wrong answer is on the screen',seen);
  // A long message uses the width of the phone
  await ev(()=>toast('kǎai-ngaan-dii: a rather long message that needs the whole width of a small phone'));const w=await p.evaluate(()=>document.querySelector('#toast').getBoundingClientRect().width);ok(w>300,'a long message is wide, not a tall column',w);
  // Finding things with the keyboard
  const hunt=await ev(async()=>{goPlace('market');startHunt('market',3,'visit');const g=document.querySelector('#scene g[data-act="talk-menu"]');g.focus();g.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));const o=$('#sheet').open;if(o)closeSheet();hunt=null;render();return o});ok(!hunt,'Enter on a person does not leave a round of finding things');
  await ev(()=>goPlace('hbath'));ok(await p.evaluate(()=>document.querySelector('#scene svg').getAttribute('aria-label'))==='Bathroom','a scene is announced by its name');
  await p.click('#wayb');await p.evaluate(()=>{const c=document.querySelector('#places [aria-current]');(c.nextElementSibling||c.previousElementSibling).focus()});await p.keyboard.press('Enter');await p.waitForTimeout(150);ok(await p.evaluate(()=>document.activeElement.id==='wayb'&&document.querySelector('#places').hidden),'after moving on with the keyboard, the list folds and focus is on the button that names the place');
  await ev(()=>goHome());await p.click('#tabs [data-id=explore]');await p.evaluate(()=>document.querySelector('#home .areas button').focus());await p.keyboard.press('Tab');await p.waitForTimeout(100);ok(await p.evaluate(()=>{const e=document.activeElement;return e.dataset.act==='area'&&parseFloat(getComputedStyle(e).outlineWidth)>=2}),'an area card shows where the keyboard is');
  await p.click('#home button[data-act=area]');await p.click('#home button[data-act=go]');await p.waitForTimeout(200);ok(await p.evaluate(()=>!document.querySelector('#places :focus-visible')),'a tap leaves no focus ring behind');
  await c.close()}

 // Labels in the pictures, with everything met and bought, romanised and in Thai
 for(const thai of [0,1]){const {p,ev,c}=await open({viewport:{width:1280,height:800}});await ev(meet);if(thai)await ev(()=>{for(const l of LETTERS)S.gr[l.c]={ok:5,met:1,kept:1,first:'2026-01-01',t:1};render()});const out=[];
  for(const id of await ev(()=>PLACES.filter(p=>PLACED[p.id]).map(p=>p.id))){await ev(id=>goPlace(id),id);out.push(...await p.evaluate(()=>{const o=[],S=document.querySelector('#scene svg').getBoundingClientRect(),k=1000/S.width,T=[...document.querySelectorAll('#scene .tag')].map(t=>[t.textContent.trim(),t.querySelector('rect').getBoundingClientRect()]);
   T.forEach(([t,a],i)=>{if(a.left<S.left-1||a.right>S.right+1||a.bottom>S.bottom+1)o.push('outside '+t);for(const [u,b] of T.slice(i+1)){const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w*k>5&&h*k>5)o.push(`${t} on ${u}`)}});return o}))}
  ok(!out.length,(thai?'Thai':'romanised')+' labels keep inside the picture and off each other',out);await c.close()}

 // Nothing moves behind an open sheet, or out of sight
 {const {p,ev,c}=await open({reducedMotion:'no-preference'});await ev(()=>goPlace('market'));await p.waitForTimeout(300);const run=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.target.closest('.fg')).length);const a=await run();await ev(()=>menu());await p.waitForTimeout(150);const m=await run();await ev(()=>closeSheet());await p.evaluate(()=>scrollTo(0,9999));await p.waitForTimeout(300);const s=await run();await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);const z=await run();ok(a>0&&!m&&!s&&z===a,'people in a scene rest behind a sheet and off the screen',[a,m,s,z]);await c.close()}
 // Keep the pictures still, switched on from the home screen
 {const {p,ev,c}=await open({reducedMotion:'no-preference'});const run=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.target.closest('.hero')).length);await p.waitForFunction(()=>document.querySelector('.hero .train'));await p.waitForTimeout(300);const a=await run();await ev(()=>{setS('still',true);render()});await p.waitForTimeout(1500);const z=await run();ok(a>0&&!z,'the train stops as soon as the pictures are kept still',[a,z]);await c.close()}
 await b.close();srv.close();console.log('ERRORS',errs)})();
