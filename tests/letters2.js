// Symbols 25 to 65: their content, a whole lesson for each one on a phone, four on a laptop, and review cards. PART=1 or 2 plays half the phone lessons.
// SHOTS=folder saves a picture of every card, tracing pad and review card.
const fs=require('fs');const {run,seed}=require('./lib.js');
const W=new Function(fs.readFileSync(__dirname+'/../game/words.js','utf8')+fs.readFileSync(__dirname+'/../game/quests.js','utf8')+fs.readFileSync(__dirname+'/../game/city.js','utf8')+';return {LETTERS,READ_WORDS,NOTES_WORDS,NEW_WORDS,PLACE_WORDS}')(),L=W.LETTERS,NEW='ัท็คะจใิืพชำุผโึถ์ณธ'+'ศษญภซๆฉฐฟฝ'+'๋๊ฬฆฮฎฤฑฒฏฌ',ALL=L.length,PART=process.env.PART;
const row=t=>t.trim().split('\n').map(r=>r.split('|')),reads=row(W.READ_WORDS),every=[W.READ_WORDS,W.NOTES_WORDS,W.NEW_WORDS,...Object.values(W.PLACE_WORDS)].flatMap(row).concat([['','ฤกษ์','rôeg']]) /* taught in the café story, game/cafe.js */,bare=r=>r[1].replace(/[/*]/g,''),rom=r=>r[2].replace(/\{([^:]+):.\}/g,'$1');
run(async({open,ok})=>{
 ok('teaching order',L.slice(24).map(l=>l.c).join('')===NEW,L.length);ok('no symbol or name twice',new Set(L.map(l=>l.c)).size===L.length&&new Set(L.map(l=>l.name+l.s)).size===L.length);ok('the last eleven, and only those, are never written',L.every((l,i)=>!!l.see===(i>=54))&&ALL===65);
 L.forEach((l,i)=>{if(i<24)return;const know=new Set(L.slice(0,i+1).map(x=>x.c)),n=(l.see?every:reads).filter(r=>(l.see||!r[1].includes('*'))&&r[1].includes(l.c)&&[...bare(r)].every(c=>know.has(c)));
  const said=(l.tip.match(/[\u0e00-\u0e7f]{2,}/g)||[]).filter(w=>!/^อ[^ก-ฮ]$/.test(w)),lost=said.filter(w=>![...w].every(c=>know.has(c))),wrong=said.filter(w=>{const r=every.find(r=>bare(r)===w);return !r||!l.tip.includes(rom(r))});
  ok(`${l.name}: everyday words, tip`,n.length>=(l.see?1:3)&&l.tip.length<235&&!lost.length&&!wrong.length,[n.length,l.tip.length,...lost,...wrong].join(' '))});
 const shots=process.env.SHOTS,snap=async(p,n)=>shots&&(await p.waitForTimeout(150),await p.screenshot({path:`${shots}/${n}.png`}));
 const fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
 // draws over the pale shape, a stroke for each stretch of it
 const drawOver=async p=>{const b=await p.locator('#pad').boundingBox(),runs=await p.evaluate(()=>{const c=document.querySelector('#pad'),d=c.getContext('2d').getImageData(0,0,560,560).data,o=[];for(let y=6;y<560;y+=16){let s=-1;for(let x=0;x<=560;x++){const i=(y*560+x)*4,on=x<560&&d[i+3]>200&&d[i]>225&&d[i+1]<190;if(on&&s<0)s=x;if(!on&&s>=0){if(x-s>5)o.push([s,x-1,y]);s=-1}}}return o});
  const k=b.width/560;for(const [a,z,y] of runs){await p.mouse.move(b.x+a*k,b.y+y*k);await p.mouse.down();await p.mouse.move(b.x+z*k,b.y+y*k);await p.mouse.up()}return runs.length};
 // answers everything in a lesson; returns what was seen on the way
 const lesson=async(p,know,slip)=>{const seen={asks:new Set(),words:[],lost:[],tip:''};for(let n=0;n<40;n++){const h=await p.innerText('#sheet h2');if(!/Practise/.test(h)){seen.end=h;return seen}
   seen.asks.add(await p.innerText('#sheet .ask'));const w=await p.locator('#sheet .glyph.word').count()?await p.innerText('#sheet .glyph.word'):'';if(w){seen.words.push(w);seen.lost.push(...[...w].filter(c=>!know.has(c)))}
   if(!await fits(p))seen.wide=h;
   if(await p.locator('#sheet .grid').count()){for(const t of await p.locator('#sheet .grid [data-ok="1"]').all())await t.click();await p.click('#sheet [data-act=tiles-check]')}
   else{if(slip&&!seen.tip){await p.locator('#sheet [data-act=pick][data-ok="0"]').first().click();seen.tip=await p.innerText('#after')}await p.click('#sheet [data-act=pick][data-ok="1"]')}
   await p.click('#sheet [data-act=next]')}return seen};
 for(const [phone,from,to] of [...(PART==='2'?[]:[[true,24,45]]),...(PART==='1'?[]:[[true,45,ALL],[false,52,56]])]){const g=await open({phone,dark:!phone,state:seed({symbols:from})}),{p}=g;
  ok('home counts symbols',(await p.innerText('#dock')).includes(`Symbol ${from+1} of 65`));
  await p.click('header [data-act=menu]');await p.click('#body [data-act=letters]');ok('menu shows only open symbols',await p.locator('#sheet .lets button').count()===from+1);ok('and says how many are left',(await g.text()).includes(`${ALL-1-from} more open`));await snap(p,'menu'+from);await g.act('close');
  for(let i=from;i<to;i++){const l=L[i],know=new Set(L.slice(0,i+1).map(x=>x.c));await p.click('#dock [data-act=letter-next]');const t=await g.text(),kind={vowel:'a vowel',short:'a mark that shortens',silent:'a mark that silences',tone:'a tone mark',repeat:'a mark that repeats'}[l.kind]||'a consonant';
   const card=t.includes(`Symbol ${i+1}: ${kind}`)&&t.includes(l.tip)&&t.includes(l.name)&&(!l.of||t.includes('means '+l.of))&&/The round letter/.test(t)===!!l.mark&&await fits(p)&&(!phone||await p.evaluate(()=>{const b=document.querySelector('#body').getBoundingClientRect(),t=document.querySelector('#sheet .go').getBoundingClientRect();return t.top+20<b.bottom}));await snap(p,`card${i+1}${phone?'':'L'}`);
   let n=3,said='Lovely';if(l.see){ok(l.name+' is never traced',await p.locator('#sheet [data-act=trace]').count()===0);await g.act('spot')}else{await g.act('trace');await p.waitForTimeout(60);await p.waitForFunction(()=>document.querySelector('#pad').getContext('2d').getImageData(0,0,560,560).data.some(v=>v));n=await drawOver(p);await snap(p,`trace${i+1}${phone?'':'L'}`);await g.act('trace-check');said=await p.innerText('#tmsg');await p.waitForFunction(()=>/Practise/.test(document.querySelector('#sheet h2').textContent),null,{timeout:3000}).catch(()=>{})}
   const s=await lesson(p,know,i%2),st=await g.st();
   ok(`${phone?'phone':'laptop'} ${i+1} ${l.name}`,card&&n>2&&/Lovely/.test(said)&&s.end==='Lesson finished'&&!s.lost.length&&s.words.length>=(l.see?0:2)&&!s.wide&&(!(i%2)||s.tip.length>5)&&st.gr[l.c].ok>=3&&(!l.kind||l.kind==='vowel'||s.asks.has('What is this mark?')),[card,n,said,s.end,s.words.join(' '),s.lost.join(''),s.wide||''].join(' | '));
   if(i===from)await snap(p,'done'+from);await g.act('close')}
  if(to===ALL)ok('all lessons done',(await p.innerText('#dock')).includes('All 65 lessons done'));await p.context().close()}
 // later reviews: writing from memory, picking from the sound, spotting look-alikes
 const due=k=>({[k]:{due:1,stability:9,difficulty:5,elapsed_days:0,scheduled_days:9,learning_steps:0,reps:3,lapses:0,state:2,last_review:1,t:1}});
 for(const [k,ask] of [['ำ.lwrite','Write this symbol'],['์.lwrite','Write this symbol'],['ธ.lwrite','Write this symbol'],['ึ.letter','Which sound'],['์.lfind','Which symbol is this'],['ผ.lfind','makes this sound'],['ค.lspot','Tap every'],['ณ.lname','called'],['ื.lspot','Tap every']]){
  const g=await open({phone:true,state:seed({symbols:44,cards:due(k)})}),{p}=g;await p.click('#dock [data-act=water]');const t=await g.text();ok('review '+k,t.includes(ask)||/called/.test(ask)&&/called/.test(t));await p.waitForTimeout(200);
  if(/lwrite/.test(k)){await snap(p,'rev-'+k);if(k[0]==='์'){const b=await p.locator('#pad').boundingBox(),at=(x,y)=>[b.x+b.width*x,b.y+b.height*y],pen=async q=>{await p.mouse.move(...at(...q[0]));await p.mouse.down();for(const z of q)await p.mouse.move(...at(...z),{steps:3});await p.mouse.up()};
    // a small ring with a tail flicking up to the right
    await pen([...Array.from({length:15},(_,i)=>[.43+.13*Math.cos(-.9+i*.45),.57+.13*Math.sin(-.9+i*.45)]),[.52,.44],[.6,.38],[.67,.32],[.7,.26]]);await g.act('write-check');ok('  a neat drawing of it passes',/Good match/.test(await p.innerText('#tmsg')),await p.innerText('#tmsg'));await snap(p,'wrote');await p.context().close();continue}
   await g.act('write-show');ok('  shows the answer and tip',(await g.text()).includes(L.find(l=>l.c===k[0]).tip))}
  else if(/lspot/.test(k)){ok('  look-alikes among the tiles',await p.evaluate(x=>[...document.querySelectorAll('.grid [data-ok="0"] b')].some(b=>x.includes(b.textContent.at(-1))),k[0]==='ค'?'ดตศ':'ิีึ'));await snap(p,'rev-'+k)}
  else{const o=await p.locator('#sheet .opts button').allInnerTexts();ok('  four different answers',new Set(o).size===4,o.join(' / '));if(k==='ึ.letter')ok('  the look-alikes are among them',['ee','i','ue (long)'].every(x=>o.includes(x)));if(k==='์.lfind')ok('  other marks are among them',o.filter(x=>'่้็ั'.includes(x.trim().at(-1))).length===3);await snap(p,'rev-'+k)}
  await p.context().close()}
 {const g=await open({phone:true,state:seed({symbols:44,words:['maa'],cards:due('r_boe.read')})}),{p}=g;await p.click('#dock [data-act=water]');for(let n=0;n<30&&!(await g.text()).includes('เบอร์');n++){await p.click('#sheet [data-act=pick][data-ok="1"]');await p.click('#sheet [data-act=next]')}await p.locator('#sheet [data-ok="0"]').first().click();ok('a missed word is taken apart, silencer included',/silencing mark/.test(await g.text()));await snap(p,'rev-read')}
});
