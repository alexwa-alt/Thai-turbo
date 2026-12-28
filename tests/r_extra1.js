// Regressions: the progress check (order after two devices combine, double taps, a voice that fails, reaching the weekly goal), fair wrong answers, the hands-free round, the goal's own line, and the pitch mirror on fast sound cards.
process.env.TZ='Asia/Bangkok';
const {run,seed}=require('./lib.js');const words='maa mee naan maag dee bpee bplaa dtaa dtee bpai'.split(' ');
const start=async(g,id)=>{await g.p.click('[data-act=practice]');await g.act('feat',`[data-id=${id}]`)};
const ymd=n=>{const d=new Date(Date.now()-n*864e5+7*36e5);return d.toISOString().slice(0,10)};
run(async({open,ok})=>{
 /* ----- the progress check ----- */
 const a={d:'2026-06-01',w:[20,30],f:[5,10],s:[3,10]},b={d:'2026-08-01',w:[9,30],f:[6,10],s:[4,10]},c={d:'2026-10-01',w:[3,30],f:[7,10],s:[5,10]};
 let g=await open({phone:true,state:seed({words,symbols:24,x:{'check.log':{l:[a,c],t:2}}})}),{p}=g;
 // the other device has one more, and its copy came back from online saving with the names in another order
 await g.ev(b=>{const o=blank();o.x['check.log']={t:3,l:b};S=merge(S,o);save()},[{s:a.s,w:a.w,f:a.f,d:a.d},b]);
 await start(g,'check');const col=await p.$$eval('table.log tbody td:first-child',l=>l.map(x=>x.innerText));ok('two devices combined: checks in date order, each once',col.join()===[a.d,b.d,c.d].join(),col.join());
 await g.act('check-go');const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];
 await p.waitForTimeout(400);const box=await p.locator('#sheet .opts button').first().boundingBox();for(let k=0;k<2;k++)await p.mouse.click(box.x+30,box.y+20);
 await p.waitForTimeout(500);ok('a double tap answers one question, not two',/: 2 of/.test(await p.innerText('#st')),await p.innerText('#st'));
 // the voice stops working part of the way through
 await g.ev(()=>{tts={speak:async()=>{throw {code:'failed'}},stop:async()=>{}}});let blind=0;
 for(let i=0;i<n&&await p.locator('[data-act=check-pick]').count();i++){if(/What did they say/.test(await g.text())&&!/[ǎâàá]/.test(await p.innerText('#sheet .card')))blind++;await p.locator('#sheet .opts [data-ok="1"]').click();await p.waitForTimeout(20)}
 ok('no question that can only be heard once the voice has failed',!blind,blind);const last=(await g.st()).x['check.log'].l;ok('and none is counted',!last.at(-1).f&&last.at(-1).w[1]===10&&last.at(-1).s[1]>0,JSON.stringify(last.at(-1)));ok('compared with the latest one',/Last time 3 of 30/.test(await g.text()));ok('earlier checks kept',last.length===4,last.length);
 await p.context().close();
 g=await open({state:seed({words,x:{'goal.set':{n:1,what:'extra',t:1}}})});p=g.p;await start(g,'check');await g.act('check-go');while(await p.locator('#sheet .opts').count()){await p.locator('#sheet .opts [data-ok="1"]').click();await p.waitForTimeout(20)}
 ok('a check that reaches the weekly goal says so',/1 day this week, as you planned/.test(await p.textContent('#toast')),await p.textContent('#toast'));
 await p.context().close();g=await open({state:seed({words})});p=g.p;await start(g,'check');await g.act('check-go');for(let i=0;i<10;i++)await p.locator('#sheet .opts [data-ok="1"]').click();await p.waitForTimeout(400);const heard=/What did they say/.test(await g.text());await g.ev(()=>{tts={speak:async()=>{throw {code:'failed'}},stop:async()=>{}}});await p.locator('#sheet .opts [data-ok="1"]').click();await p.waitForTimeout(100);const f=(await g.st()).x['check.log'].l[0].f;ok('nor if it fails on a fast line itself',heard&&f?.join()==='1,1',JSON.stringify(f));
 /* ----- wrong answers that would be right too ----- */
 const both=await g.ev(()=>{const pairs=[['fast','I’m off now.','I’ll be off, then.'],['signs','reduced','sale: prices cut'],['signs','snacks and sweets','desserts'],['signs','medicines given out here','where the hospital gives out medicine']],hit=[];
  for(const [k,x,y] of pairs)for(const [r,w] of [[x,y],[y,x]]){const it=MORE[k].find(z=>z.en===r);if(!it||!MORE[k].some(z=>z.en===w)){hit.push('missing '+r);continue}for(let i=0;i<600;i++){pc={q:[k==='fast'?{k:'f',f:it}:{k:'s',s:it}],i:0,n:{}};checkCard();if([...document.querySelectorAll('#sheet .opts button')].some(b=>b.textContent===w)){hit.push(r);break}}}return hit});
 ok('the check never offers two right answers',!both.length,both.join(' / '));
 const ear=await g.ev(()=>{let hit=0;const x=MORE.fast.find(y=>y.en==='I’m off now.'),keepAll=MORE.fast;for(let i=0;i<300;i++){feGo();const j=dr.items.findIndex(z=>z.q==='ear'&&z.x===x);if(j<0)continue;dr.i=j;for(let k=0;k<20;k++){drillCard();if([...document.querySelectorAll('#sheet .opts button')].some(b=>b.textContent==='I’ll be off, then.'))hit++}}return hit});ok('nor does Fast ears',!ear,ear);
 await p.context().close();
 g=await open({phone:true,state:seed({words,symbols:44})});p=g.p;await g.ev(()=>feGo());await p.waitForTimeout(400);let slips=0;for(let i=0;i<13;i++){await p.click('#sheet .opts [data-ok="1"]');const b=await p.locator('[data-act=drill-next]').boundingBox();for(let k=0;k<2;k++)await p.mouse.click(b.x+b.width/2,b.y+b.height/2);slips+=await p.locator('#sheet .opts .no').count()+await p.locator('#sheet .opts .yes').count()}
 ok('a double tap on Next leaves the next question alone',!slips,slips);await p.context().close();
 /* ----- the weekly goal, lowered after a busy week ----- */
 g=await open({state:seed({words})});p=g.p;const said=await g.ev(()=>{const w=wgWeek();for(const d of w.slice(0,4))S.days[d]={drill:1};S.days[today()]={drill:1};const n=wgCount(w);S.x['goal.set']={n:1,what:'any',t:1};goalTick();return [n,document.querySelector('#toast').textContent]});
 ok('the line gives the days really done',said[1].includes(`${said[0]} days this week`),said.join(': '));await p.context().close();
 /* ----- the hands-free round ----- */
 const quick=()=>{const r=self.setTimeout;self.setTimeout=(f,t,...a)=>r(f,t>600?30:t,...a);const T=window.T;T.en=[];speechSynthesis.getVoices=()=>[{lang:'en-GB',name:'E'}];self.SpeechSynthesisUtterance=function(t){this.text=t};speechSynthesis.speak=u=>{T.en.push(u.text);r(()=>u.onend?.(),5)};
  T.locks=[];Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{const l={on:true,release:async()=>{l.on=false}};T.locks.push(l);return l}}})};
 g=await open({phone:true,state:seed({words:['c_koi','c_rohg','c_loei','maa']})});p=g.p;await p.evaluate(quick);await start(g,'walk');await g.act('walk-go');await p.waitForFunction(()=>/Round finished/.test(document.querySelector('#sheet').innerText),null,{timeout:15000});
 const en=await p.evaluate(()=>T.en);ok('every word is asked for in English',en.length===4&&en.every(t=>/[a-z]/i.test(t)),JSON.stringify(en));ok('the screen may sleep again afterwards',await p.evaluate(()=>T.locks.length>0&&T.locks.every(l=>!l.on)));await p.context().close();
 // a phone drops the "finished speaking" signal when the page is hidden; and lets go of the screen
 g=await open({phone:true,state:seed({words})});p=g.p;await p.evaluate(quick);await g.ev(()=>{let n=0;tts={speak:t=>{T.said.push(t);return n++===1?new Promise(()=>{}):Promise.resolve()},stop:async()=>{}}});
 await start(g,'walk');await g.act('walk-go');await p.waitForFunction(()=>T.said.length>=1);
 await p.evaluate(()=>{T.locks.forEach(l=>l.on=false);document.dispatchEvent(new Event('visibilitychange'))});await p.waitForTimeout(20);ok('coming back keeps the screen on again',await p.evaluate(()=>T.locks.filter(l=>l.on).length)===1,await p.evaluate(()=>T.locks.length));
 ok('a lost signal doesn’t stop the round',await p.waitForFunction(()=>/Round finished/.test(document.querySelector('#sheet').innerText),null,{timeout:8000}).then(()=>true,()=>false));
 ok('nothing holds the screen at the end',await p.evaluate(()=>T.locks.every(l=>!l.on)));await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(20);ok('nor when coming back later',await p.evaluate(()=>T.locks.every(l=>!l.on)));await p.context().close();
 /* ----- the pitch mirror on a 192,000 a second sound card ----- */
 g=await open({state:seed({words})});p=g.p;await p.evaluate(()=>{const A=AudioContext;self.AudioContext=class extends A{constructor(){super({sampleRate:192000})}};
  navigator.mediaDevices.getUserMedia=async()=>{const c=new AudioContext(),o=c.createOscillator(),v=c.createGain(),d=c.createMediaStreamDestination(),t=c.currentTime;await c.resume();o.type='sawtooth';o.frequency.setValueAtTime(110,t+.3);o.frequency.exponentialRampToValueAtTime(170,t+1);v.gain.setValueAtTime(.2,t);v.gain.setValueAtTime(0,t+1.05);o.connect(v).connect(d);o.start();return d.stream}});
 await start(g,'tones');await g.act('pitch');await g.act('pitch-rec');ok('a voice is drawn at a very high sample rate',await p.waitForSelector('#plot .mine',{timeout:8000,state:'attached'}).then(()=>true,()=>false));
});
