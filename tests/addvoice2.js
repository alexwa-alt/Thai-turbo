// Adding a friend's recording: what can go wrong. A second tab, closing half way, several files, a held key, a store that drops out.
const {run,seed}=require('./lib.js'),{wav,hz,line,all,file}=require('./voicewav.js');
const few=(...l)=>wav([[0,1],...l.flatMap(line)]);
run(async({open,ok})=>{const g=await open({phone:true,state:seed({words:['maa']})}),p=g.p;
 const start=async(q=p)=>{await q.evaluate(()=>__ev("EXTRA['va-page']()"));await q.waitForSelector('#vafile',{state:'attached'})},put=async(f,name='')=>{await p.fill('#vaname',name);await p.check('#vayes');await p.setInputFiles('#vafile',f);await p.waitForSelector('#sheet .go[aria-describedby]',{timeout:20000})};
 const rows=()=>g.ev(async()=>(await vaDo('readonly',s=>s.getAllKeys()))),pitch=j=>g.ev(j=>{const [s]=va.P[va.j+j],x=va.x.subarray((s+15)*VA_N,(s+35)*VA_N);let z=0;for(let i=1;i<x.length;i++)if(x[i]<0!==x[i-1]<0)z++;return Math.round(z/.4)},j),near=async(j,i)=>Math.abs(await pitch(j)-hz(i))<13,keep=async()=>{const n=await g.ev(()=>{va.shown=0;return va.step});await p.click('[data-act=va-keep]');await p.waitForFunction(n=>__ev('!va||va.step>'+n+'&&!va.busy'),n)};
 // several files go in the order the phone names them
 await start();await put([file('New Recording 3.wav',few(3)),file('New Recording.wav',few(1)),file('New Recording 2.wav',few(2))]);ok('files in the order a phone names them',await near(0,1)&&await g.ev(()=>va.P.length)===6);await keep();ok('then the second',await near(0,2));
 // a held key, and a press that comes too soon
 await p.focus('[data-act=va-keep]');await g.ev(()=>va.shown=0);await p.keyboard.down('Enter');await p.waitForTimeout(150);for(let i=0;i<8;i++)await p.keyboard.down('Enter');await p.keyboard.up('Enter');await p.waitForTimeout(400);ok('holding Enter keeps one line',await g.ev(()=>va.i)===2);
 await g.ev(()=>va.shown=performance.now());await p.evaluate(()=>document.querySelector('[data-act=va-keep]').click());await p.waitForTimeout(150);ok('a press as the line appears isn’t for this line',await g.ev(()=>va.i)===2);
 ok('the button tells a screen reader which line it is',/Line 3 of 30.*slowly/.test(await p.evaluate(()=>document.querySelector('[data-act=va-keep]').getAttribute('aria-describedby').split(' ').map(i=>document.getElementById(i).textContent).join(' '))));
 // another tab deletes it: it stays deleted
 const q=await p.context().newPage();await q.goto(p.url());await q.waitForFunction(()=>self.MORE?.voices);await start(q);await q.click('[data-act=va-drop]');await q.click('[data-act=va-drop]');await q.waitForFunction(()=>!document.querySelector('.va-list'));
 await g.ev(()=>va.shown=0);await p.click('[data-act=va-keep]');await p.waitForSelector('#body .err');ok('deleted in another tab means deleted',/changed in another tab/.test(await g.text())&&(await rows()).length===0);
 // two tabs on one recording: the one that is behind doesn't write over the other
 await start();await put(file('a.wav',few(1,2,3)));await start(q);await q.click('[data-act=va-carry]');await q.waitForSelector('[data-act=va-keep]');await q.waitForTimeout(350);await q.click('[data-act=va-keep]');await q.waitForFunction(()=>__ev('va.i')===1);
 await g.ev(()=>va.shown=0);await p.click('[data-act=va-keep]');await p.waitForSelector('#body .err');ok('nor written over',/1 line kept/.test(await g.text())&&(await rows()).filter(k=>/^clip/.test(k)).length===1);await q.close();await p.click('[data-act=va-drop]');await p.click('[data-act=va-drop]');await p.waitForFunction(()=>!document.querySelector('.va-list'));
 // the first file is slow to open, so they close it and choose another
 await g.ev(()=>{const d=OfflineAudioContext.prototype.decodeAudioData;let n=0;OfflineAudioContext.prototype.decodeAudioData=async function(b){if(!n++)await new Promise(r=>setTimeout(r,2500));return d.call(this,b)}});
 await p.fill('#vaname','Wrong');await p.check('#vayes');await p.setInputFiles('#vafile',file('w.wav',few(9)));await p.waitForTimeout(200);await p.click('#sheet [data-act=close]');await start();await put(file('r.wav',few(5)),'Right');await p.waitForTimeout(2800);
 ok('the file chosen last is the one that opens',await g.ev(()=>va.name)==='Right'&&await near(0,5)&&(await rows()).filter(k=>/^who/.test(k)).length===1);
 // the last two readings run together: only one sound is left, and it can be split
 await start();await put(file('t.wav',wav([[0,1],...line(1),[hz(2),1.1,.4],[0,.32],[hz(2),.6,.4],[0,2]])));await g.ev(()=>{const [a,b,...r]=va.P;va.P=[a,b,[r[0][0],r.at(-1)[1]]]});await keep();ok('one sound left is shown, not skipped over',/Only one sound is left/.test(await g.text())&&await p.locator('[data-act=va-keep]').count()===0);await g.shot('av-last');
 await p.waitForTimeout(350);await p.click('.go[data-v=split]');await p.waitForSelector('[data-act=va-keep]');ok('and split in two',await near(0,2)&&await near(1,2));
 // the store drops out, as on an iPhone that has been away
 await g.ev(async()=>(await vaOpen()).close());await keep();ok('a dropped store is opened again',await g.ev(()=>screen)==='va-end'&&(await rows()).filter(k=>/^clip/.test(k)).length===2);
 // too long
 await start();await g.ev(()=>{Object.defineProperty(HTMLMediaElement.prototype,'duration',{get:()=>4000})});await p.check('#vayes');await p.setInputFiles('#vafile',file('l.wav',few(1)));await p.waitForSelector('#after .err');ok('a very long file is refused before it is opened',/over 20 minutes/.test(await p.innerText('#after')))});
