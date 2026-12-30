// Hear yourself (src/61c): recording a line in the lesson, playing it beside the Thai, and letting go of the microphone. Uses Chromium's own fake microphone.   node hear.js phone, or laptop (dark)
const {chromium}=(require('./pages.js'),require('playwright')),launch=chromium.launch.bind(chromium);
chromium.launch=o=>launch({...o,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const [name,phone,dark] of [['phone',1,0],['laptop',0,1]].filter(x=>!process.argv[2]||x[0]===process.argv[2])){
 const g=await open({phone:!!phone,dark:!!dark,permissions:['microphone'],state:seed({set:{sp:1,rd:1,me:'m',lvl:'new'}})}),{p,ev,act}=g;const sent=[];p.on('request',r=>/^https?:/.test(r.url())&&!/fonts|\.(webp|js|css|ogg|mp3)(\?|$)/.test(r.url())&&sent.push(r.url()));
 await p.evaluate(()=>{window.M={tracks:[],fail:'',wait:0};const real=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async c=>{if(M.wait)await new Promise(r=>setTimeout(r,M.wait));if(M.fail)throw Object.assign(new Error('x'),{name:M.fail});const s=await real(c);M.tracks.push(...s.getTracks());return s}});
 const live=()=>p.evaluate(()=>M.tracks.filter(t=>t.readyState==='live').length),row=p.locator('#sheet .hm'),btn=a=>row.locator(`[data-act=${a}]`),wait=ms=>p.waitForTimeout(ms);
 // a turn where you say a word, after the Thai has been shown
 const turn=async()=>{await ev(()=>{loopOpen('p_key','words');lp.i=lp.l.findIndex(t=>t.k==='say');loopShow()});await wait(350);await act('loop-open');await wait(350)};
 const record=async(ms=900)=>{await btn('hm-rec').click();await btn('hm-stop').filter({hasText:/^Stop$/}).waitFor();await wait(ms);await btn('hm-stop').click();await btn('hm-both').waitFor()};
 await turn();const yes=p.locator('#sheet [data-act=loop-had]');
 ok(name+': the row is there, beside Yes and Not yet',await btn('hm-rec').count()===1&&await yes.count()===2);
 ok(name+': nothing is asked for before you press',await p.evaluate(()=>M.tracks.length)===0&&await row.locator('.hm-note').innerText()==='');
 await g.shot('hear-'+name.replace(' ','-')+'-idle');
 await btn('hm-rec').click();await btn('hm-stop').filter({hasText:/^Stop$/}).waitFor();await wait(1200);
 ok(name+': it shows that it is recording, with a Stop button',/Recording/.test(await row.innerText())&&await live()===1);
 ok(name+': the first time, one line about privacy',/stays on this screen/.test(await row.innerText()));ok(name+': Yes and Not yet are still there',await yes.count()===2&&await yes.first().isEnabled());
 await g.shot('hear-'+name.replace(' ','-')+'-recording');
 await btn('hm-stop').click();await btn('hm-both').waitFor();ok(name+': the microphone is off as soon as it stops',await live()===0);
 ok(name+': three buttons afterwards',(await row.locator('button').allInnerTexts()).join()==='Play both,Just me,Again');
 await wait(350);await g.shot('hear-'+name.replace(' ','-')+'-recorded');
 const th=await row.getAttribute('data-th');await p.evaluate(()=>{T.said=[];T.plays=[];const pl=HTMLMediaElement.prototype.play,pa=HTMLMediaElement.prototype.pause;HTMLMediaElement.prototype.play=function(){const r=pl.call(this);r.then(()=>T.plays.push(T.said.length),()=>{});return r}});
 await btn('hm-both').click();ok(name+': Play both can be stopped',(await btn('hm-both').innerText())==='Stop');
 await p.waitForFunction(()=>document.querySelector('.hm [data-act=hm-both]').textContent==='Play both',null,{timeout:9000});
 ok(name+': the Thai, then you',await p.evaluate(t=>T.said.join()===t&&T.plays.at(-1)===1,th),JSON.stringify(await p.evaluate(()=>[T.said,T.plays])));
 await p.evaluate(()=>{T.said=[];T.plays=[]});await btn('hm-me').click();await wait(200);await p.waitForFunction(()=>document.querySelector('.hm [data-act=hm-me]').textContent==='Just me',null,{timeout:9000});
 ok(name+': Just me plays without the Thai',await p.evaluate(()=>!T.said.length&&T.plays.length>0));
 await btn('hm-both').click();await btn('hm-both').click();await wait(1000);await p.evaluate(()=>{T.plays=[]});await wait(600);ok(name+': stopped during the Thai, you don’t follow',await p.evaluate(()=>!T.plays.length)&&(await btn('hm-both').innerText())==='Play both');
 await btn('hm-rec').focus();await p.keyboard.press('Enter');await btn('hm-stop').filter({hasText:/^Stop$/}).waitFor();
 ok(name+': by keyboard, focus moves to Stop',await p.evaluate(()=>document.activeElement.dataset.act)==='hm-stop');
 await wait(6800);ok(name+': it stops by itself after six seconds',await btn('hm-both').count()===1&&await live()===0&&await p.evaluate(()=>document.activeElement.dataset.act)==='hm-both');
 ok(name+': targets are big enough',await row.locator('button').evaluateAll(l=>l.every(b=>b.getBoundingClientRect().height>=44)));
 ok(name+': nothing sticks out',await p.evaluate(()=>{const b=document.querySelector('#body');return b.scrollWidth<=b.clientWidth&&document.documentElement.scrollWidth<=innerWidth}));
 const saved=JSON.stringify(await g.st());ok(name+': nothing of the recording is saved or sent',!/blob:|audio\/|base64/.test(saved)&&!sent.length&&(await g.st()).x.hear.told===1,sent.join());
 // moving on
 const url=await ev(()=>hm.url);await yes.last().click();await wait(350);ok(name+': the recording is dropped when you move on',await ev(()=>hm===null)&&await p.evaluate(u=>fetch(u).then(()=>false,()=>true),url));
 await turn();ok(name+': the next one starts fresh, without the line',await btn('hm-rec').count()===1&&!/stays on/.test(await row.innerText()));
 await btn('hm-rec').click();await btn('hm-stop').filter({hasText:/^Stop$/}).waitFor();await yes.last().click();await wait(400);ok(name+': Yes while recording turns the microphone off',await live()===0&&await ev(()=>hm===null));
 await turn();await btn('hm-rec').click();await btn('hm-stop').filter({hasText:/^Stop$/}).waitFor();await ev(()=>closeSheet());await wait(300);ok(name+': closing turns the microphone off',await live()===0&&await ev(()=>hm===null));
 // closed or cancelled while the browser is still asking
 await turn();await p.evaluate(()=>{M.wait=700});await btn('hm-rec').click();await wait(350);await ev(()=>closeSheet());await wait(900);ok(name+': closed while asking, nothing stays on',await live()===0&&await ev(()=>hm===null));
 await turn();await btn('hm-rec').click();await wait(350);await btn('hm-stop').click();await wait(900);ok(name+': pressed again while starting, it cancels',await live()===0&&await btn('hm-rec').count()===1);
 await p.evaluate(()=>{M.wait=0});await btn('hm-rec').dblclick();await wait(900);ok(name+': a double tap leaves it recording, once',await live()===1&&/Recording/.test(await row.innerText()));await btn('hm-stop').click();
 await turn();await btn('hm-rec').click();await btn('hm-stop').filter({hasText:/^Stop$/}).waitFor();await wait(100);await btn('hm-stop').click();await wait(400);ok(name+': too short to hear says so',/too short/.test(await row.innerText())&&await btn('hm-rec').count()===1);
 for(const [fail,says] of [['NotAllowedError',/isn’t allowed/],['NotFoundError',/No microphone/],['NotReadableError',/Another app/]]){await turn();await p.evaluate(f=>{M.fail=f},fail);await btn('hm-rec').click();await wait(400);ok(name+': '+fail+' is explained',says.test(await row.innerText())&&await btn('hm-rec').count()===1&&await yes.count()===2)}
 ok(name+': no row where it can’t work',await ev(()=>{const R=self.MediaRecorder,l={th:'กุญแจ'},a=hearMine(l);self.MediaRecorder=undefined;const b=hearMine(l);self.MediaRecorder=R;audioFailed=true;const c=hearMine(l);audioFailed=false;return !!a&&!b&&!c}));
 await p.close()}});
