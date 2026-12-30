// Real voices: the page for the reader, tools/voices.py on made-up recordings, and Fast ears with and without them.
const {run,seed}=require('./lib.js'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync,spawnSync}=require('child_process'),R=path.join(__dirname,'..');
const tmp=fs.mkdtempSync(path.join(process.env.TMPDIR||os.tmpdir(),'voices-'));process.on('exit',()=>fs.rmSync(tmp,{recursive:true,force:true}));
// A copy of the game in which recordings may be made, so the real one is never touched
const W=tmp+'/thai';for(const d of ['data','tools','game','src','css','scenes'])fs.cpSync(R+'/'+d,W+'/'+d,{recursive:true,filter:f=>!/game\/(art|voices)(\/|$)|\.git$/.test(f)});for(const f of ['build.sh','.gitignore'])fs.copyFileSync(R+'/'+f,W+'/'+f);fs.symlinkSync(R+'/game/art',W+'/game/art');execFileSync('git',['init','-q',W]);
const hum=[];// a line is a tone of its own pitch: careful one long, friend one short, so every clip can be recognised afterwards
function record(file,lines,{noise=.002,slip=0,split=0,first=0}={}){const parts=[`anoisesrc=d=1:a=${noise}:r=44100`];const add=(hz,d,vol)=>parts.push(`sine=f=${hz}:d=${d}:r=44100,volume=${vol}`),rest=d=>parts.push(`anoisesrc=d=${d}:a=${noise}:r=44100`);
 for(const i of lines){if(i===split){add(300+20*i,.4,.5);rest(.45);add(300+20*i,.5,.5)}else add(300+20*i,1.1,i%3?.5:.12);rest(1.4+i%4*.2);add(300+20*i,.6,i%2?.9:.2);rest(1.7);if(i===slip){add(200,.5,.5);rest(1.6)}}
 execFileSync('ffmpeg',['-v','error','-y',...parts.flatMap(p=>['-f','lavfi','-i',p]),'-filter_complex',parts.map((_,i)=>`[${i}]`).join('')+`concat=n=${parts.length}:v=0:a=1[o]`,'-map','[o]','-ac','1',file])}
const tool=(dir=W+'/recordings')=>{const r=spawnSync('python3',[W+'/tools/voices.py',dir],{encoding:'utf8'});return {...r,out:r.stdout+r.stderr}};
const table=()=>{const M={};new Function('MORE',fs.readFileSync(W+'/data/voices.js','utf8'))(M);return M.voices};
const pcm=f=>{const b=execFileSync('ffmpeg',['-v','error','-i',f,'-f','f32le','-ac','1','-ar','44100','-'],{maxBuffer:1<<28});return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const at=(x,hz,s,e)=>{let a=0,b=0,p=0;const i0=s*44100|0,n=(e-s)*44100|0;for(let i=0;i<n;i++){const w=2*Math.PI*hz*i/44100,v=x[i0+i];a+=v*Math.cos(w);b+=v*Math.sin(w);p+=v*v}return {pure:2*(a*a+b*b)/n/(p||1),db:10*Math.log10(p/n)}};
const all=[...Array(30)].map((_,i)=>i+1);
run(async({open,ok})=>{
 const src=fs.readFileSync(R+'/data/voices.js','utf8'),M={};for(const f of ['fast','voices'])new Function('MORE',fs.readFileSync(R+`/data/${f}.js`,'utf8'))(M);
 ok('thirty different lines, all in Fast ears',M.voices.lines.length===30&&new Set(M.voices.lines).size===30&&M.voices.lines.every(k=>M.fast.some(x=>x.fth===k)));
 ok('no line needs a man or a woman to say it',!M.voices.lines.some(k=>/[คข]รับ|คับ|ค่ะ|คะ$|ผม|ฉัน|ชั้น/.test(M.fast.find(x=>x.fth===k).th)));
 ok('no recording of a person is in the public code (lesson 1 is a computer voice)',!execFileSync('git',['-C',R,'ls-files'],{encoding:'utf8'}).split('\n').some(f=>f!=='game/snd/lesson-1.mp3'&&/recordings\/|game\/voices\/|\.(mp3|m4a|ogg)$/.test(f))&&['recordings/a/x.m4a','game/voices/v1.mp3','game/voices/names.json'].every(f=>spawnSync('git',['-C',R,'check-ignore','-q',f]).status===0));
 /* ----- the tool ----- */
 const rec=W+'/recordings';for(const d of ['ann','ben','cat'])fs.mkdirSync(`${rec}/${d}`,{recursive:true});
 record(rec+'/ann/1.wav',all.slice(0,12));record(rec+'/ann/2.m4a',all.slice(12),{noise:.007});record(rec+'/ben/a.mp3',all.filter(i=>i!==7),{slip:4,split:9});record(rec+'/cat/a.wav',[1,2]);
 fs.writeFileSync(rec+'/ann/notes.txt','agreed yes\nname Nok\n');fs.writeFileSync(rec+'/ben/notes.txt','agreed yes\nmissing 7\n');
 let r=tool();ok('nobody without a written yes',/cat\n +Left out/.test(r.out));ok('it finds both readings of all thirty lines, over two files',/ann\n +30 lines read twice/.test(r.out),r.out.split('ben\n')[0].slice(0,300));ok('nothing goes in until somebody has listened',table().clips.length===0&&!fs.existsSync(W+'/game/voices/v1.mp3')&&/1 careful ไปแล้วนะ +everyday ไปละนะ/.test(r.out));
 ok('pieces to listen to',fs.readdirSync(rec+'/_check/ann').length===60);
 const gap=(r.out.match(/add|gap (\d\.\d\d)/i),r.out.match(/ {2}gap (\d\.\d\d)/)||[])[1],miss=+(r.out.match(/(\d+) readings found/)||[])[1];ok('a slip is noticed, not guessed at',!!gap&&miss!==58,`${miss}, gap ${gap}`);
 // put right by hand: with a gap of .3 the split reading is two pieces (17 and 18 of what is left after the slip)
 const N='agreed yes\nmissing 7\ngap 0.35\ndrop 9\n';fs.writeFileSync(rec+'/ben/notes.txt',N);r=tool();const split=[...r.out.matchAll(/piece (\d+): +([\d.]+) to +([\d.]+)/g)].map(m=>[+m[1],m[3]-m[2]]).filter(([i,d],k,l)=>d<.55&&l[k+1]?.[1]<.7&&d>.3)[0]?.[0];
 fs.writeFileSync(rec+'/ben/notes.txt',N+`join ${split} ${split+1}\nok 1-29\nsaid 30 | อยู่ไหนละ | yùu nǎi lá | lá | láew has worn down too.\nno 5\n`);fs.appendFileSync(rec+'/ann/notes.txt','ok 1-30\n');
 r=tool();const T=table(),a=T.clips.filter(c=>c.p===1),b=T.clips.filter(c=>c.p===2);ok('and can be put right in notes.txt',a.length===30&&b.length===28&&!b.some(c=>[T.lines[6],T.lines[4]].includes(c.k)),r.out.slice(-500));
 const names=JSON.parse(fs.readFileSync(W+'/game/voices/names.json','utf8'));ok('a name only with permission, and not in the public file',names[1]==='Nok'&&!names[2]&&!/Nok/.test(fs.readFileSync(W+'/data/voices.js','utf8')));
 let bad=[],lv=[];for(const [p,l] of [[1,a],[2,b]]){const x=pcm(`${W}/game/voices/v${p}.mp3`),n=pcm(`${W}/game/voices/v${p}n.mp3`);for(const c of l){const i=T.lines.indexOf(c.k)+1;for(const [q,d] of [['c',i===9&&p===2?1.35:1.1],['e',.6]]){const [s,e]=c[q],hz=300+20*i,m=at(x,hz,s+.12,Math.min(e-.12,s+.42));lv.push(m.db);if(m.pure<.9||Math.abs(e-s-d-.16)>.12)bad.push(`${p} ${i}${q} ${m.pure.toFixed(2)} ${(e-s).toFixed(2)}`)}
   const [s,e]=c.e,m=at(n,300+20*i,s+.12,e-.12);if(m.pure>.985||m.pure<.4)bad.push(`noise ${i} ${m.pure.toFixed(2)}`)}}
 ok('every time in the table holds the right reading, whole, and the noisy copy matches',!bad.length,bad.slice(0,6).join('; '));ok('all at one loudness',Math.max(...lv)-Math.min(...lv)<2.5,`${Math.min(...lv).toFixed(1)} to ${Math.max(...lv).toFixed(1)} dB`);
 ok('it is a few small files',fs.readdirSync(W+'/game/voices').length===5&&fs.statSync(W+'/game/voices/v1.mp3').size<1.5e6);
 fs.mkdirSync(W+'/loose/x',{recursive:true});ok('won’t work from a folder that could be made public',tool(W+'/loose').status!==0);
 execFileSync('bash',[W+'/build.sh']);
 /* ----- the screens ----- */
 const D0=process.env.D;const wide=async(g,n)=>ok(n+' fits the screen',await g.p.evaluate(()=>{const b=document.querySelector('#body');return document.documentElement.scrollWidth<=innerWidth+1&&b.scrollWidth<=b.clientWidth+1}));
 // stands in for the sound system: notes which part of which file is played, and finishes at once
 const ears=g=>g.p.evaluate(()=>{self.V=[];self.brief=1;const S=AudioBufferSourceNode.prototype,st=S.start,sp=S.stop;S.start=function(t,s,d){V.push({s,d,len:this.buffer.duration});st.call(this,t,s,brief?Math.min(d,.05):d)};S.stop=function(){V.at(-1).cut=1;sp.call(this)}});
 // game/ from the copy with recordings, by way of the ordinary server
 const real=async(g,miss)=>g.p.route(/\/(app|more|style)\.(js|css)|\/voices\//,async q=>{const u=new URL(q.request().url()).pathname;if(/^\/voices/.test(u)&&miss)return q.abort();if(/app\.js|style/.test(u))return q.continue();q.fulfill({body:fs.readFileSync(W+'/game'+u),contentType:/mp3/.test(u)?'audio/mpeg':/json/.test(u)?'application/json':'text/javascript'})});
 for(const phone of [true,false]){const t=phone?'phone:':'laptop:',s=phone?'p':'l';
  // while the list is empty
  let g=await open({phone,dark:!phone,state:seed(),permissions:['clipboard-read','clipboard-write']}),{p}=g;await p.click('[data-act=practice]');await g.act('feat','[data-id=fast]');const none=/real people|With street|friend’s voice/;let seen=await g.text();await g.act('fe-go');seen+=await g.text();await p.click('#sheet .opts [data-ok="1"]');await g.act('drill-next');await p.click('#sheet .opts [data-ok="1"]');seen+=await g.text();
  if(!M.voices.clips.length)ok(t+' nothing about real voices while there are none',!none.test(seen)&&/computer voice/.test(seen));await g.act('close');
  await p.click('.menu');await p.click('#body [data-act=voice-page]');const tx=await g.text();ok(t+' the page has thirty lines, how to, and the agreement',await p.locator('.vc-lines li').count()===30&&await p.locator('.vc-page ol').first().locator('li').count()===7&&/ยินยอม/.test(tx)&&/I agree/.test(tx));ok(t+' lines are large',await p.locator('.vc-lines b').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))>=24);await wide(g,t+' the page');await g.shot('vc-page-'+s);
  await p.locator('.vc-lines li').first().scrollIntoViewIfNeeded();await p.locator('.vc-lines li').nth(3).scrollIntoViewIfNeeded();await g.shot('vc-lines-'+s);await p.locator('.vc-yes').scrollIntoViewIfNeeded();await g.shot('vc-yes-'+s);
  await g.act('voice-copy');const cp=await p.evaluate(()=>navigator.clipboard.readText());ok(t+' copied whole',M.voices.lines.every(k=>cp.includes(M.fast.find(x=>x.fth===k).th))&&/30\. /.test(cp)&&/ยินยอม/.test(cp));await p.context().close();
  // with recordings
  g=await open({phone,dark:phone,state:seed()});p=g.p;await real(g);await p.reload();await p.waitForFunction(()=>self.MORE);await p.waitForTimeout(300);await ears(g);
  // the round is made to begin with a line both people read
  await g.ev(k=>{MORE.fast=MORE.fast.filter(x=>k.includes(x.fth))},T.lines);await p.click('[data-act=practice]');await g.act('feat','[data-id=fast]');ok(t+' says some lines are real people',/real people/.test(await g.text()));
  await g.act('fe-go');await p.waitForFunction(()=>V.length>0,null,{timeout:20000});await p.waitForTimeout(150);let c=await g.ev(()=>{const x=dr.items[0].x;return {c:x.v,part:V[0]}});ok(t+' plays that line and nothing else',Math.abs(c.part.s-c.c.e[0])<.001&&Math.abs(c.part.d-(c.c.e[1]-c.c.e[0]))<.001&&!(await p.evaluate(()=>T.said.length)),JSON.stringify(c));
  ok(t+' says whose voice',(await p.innerText('.vc-who span'))===(c.c.p===1?'Nok’s voice':'A friend’s voice'));await wide(g,t+' the question');await g.shot('vc-ear-'+s);
  const got=[];p.on('request',q=>got.push(q.url()));await g.act('vc-noise');await p.waitForFunction(()=>V.length>1,null,{timeout:20000});ok(t+' street noise is another file',got.some(u=>/v\dn\.mp3/.test(u))&&(await g.st()).x['voices.noise'].on===true&&await p.getAttribute('#sheet [data-act=vc-noise]','aria-pressed')==='true');
  // the person who said it another way: the words on screen are theirs, and progress stays with the line
  await g.ev(()=>{const x=MORE.fast.find(x=>x.fth==='อยู่ไหนแล้ว');MORE.voices.clips=MORE.voices.clips.filter(c=>c.k!==x.fth||c.p===2);MORE.fast=MORE.fast.filter(y=>y===x||y.kind!==x.kind)});await g.ev(()=>{const x=MORE.fast.find(x=>x.fth==='อยู่ไหนแล้ว');dr.items=[{x:vcPick(x),q:'gap'}];dr.i=0;drillCard()});
  ok(t+' shows what they really said',/yùu nǎi/.test(await p.innerText('.card .rom'))&&(await p.locator('#sheet .opts [data-ok="1"]').innerText())==='lá');await p.click('#sheet .opts [data-ok="1"]');ok(t+' in the answer too',/yùu\s+nǎi\s+lá(?!e)/.test(await p.locator('.fe-pair>div').nth(1).innerText())&&/has worn down too/.test(await g.text()));await wide(g,t+' the answer');await g.shot('vc-pair-'+s);
  ok(t+' progress stays under the usual line',!!(await g.st()).x['fast.อยู่ไหนแล้ว']&&!(await g.st()).x['fast.อยู่ไหนละ']);const n=await p.evaluate(()=>V.length);await p.locator('.fe-pair .spk').first().click();await p.waitForFunction(n=>V.length>n,n);ok(t+' the careful one is theirs too',await p.evaluate(()=>V.at(-1).d)>1);
  await p.evaluate(()=>brief=0);await p.locator('.fe-pair .spk').first().click();await p.waitForFunction(n=>V.length>n+1,n);await g.act('close');await p.waitForTimeout(150);ok(t+' closing stops it',await g.ev(()=>vcOn===null&&V.at(-1).cut===1));await p.context().close();
  // the table is there but the sound isn't
  g=await open({phone,state:seed()});p=g.p;await real(g,1);await p.reload();await p.waitForFunction(()=>self.MORE);await p.waitForTimeout(300);await g.ev(k=>{MORE.fast=MORE.fast.filter(x=>k.includes(x.fth))},T.lines);await p.click('[data-act=practice]');await g.act('feat','[data-id=fast]');await g.act('fe-go');await p.waitForFunction(()=>T.said.length>0,null,{timeout:20000});ok(t+' without the files, the computer voice, and it isn’t called a person',await p.locator('.vc-who').count()===0&&await g.ev(()=>T.said[0]===dr.items[0].x.fth));await p.context().close()}
});
