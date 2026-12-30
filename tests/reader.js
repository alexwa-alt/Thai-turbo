// Stories to read: the words themselves, then reading, tapping, playing, the questions and what is saved.
const {run,seed}=require('./lib.js'),{X}=require('./lines.js');const nf=s=>s.normalize('NFC').toLowerCase();
run(async({open,ok})=>{
 // ---- content
 const D={};for(const t of [X.GLOSS,X.MORE_GLOSS])for(const [r,th,en] of t.trim().split('\n').filter(Boolean).map(x=>x.split('|')))D[nf(r)+'|'+th]=en;for(const w of X.RW)D[nf(w.rom)+'|'+w.th]=w.en;
 const C=X.MORE.chapters,W=C.map(c=>c.lines.flatMap(l=>l[1].filter(Array.isArray))),bad=[],roms={};
 for(const w of W.flat()){if(!w[2]&&!D[nf(w[1])+'|'+w[0]])bad.push('no meaning '+w);(roms[w[0]]??=new Set).add(w[1])}for(const t in roms)if(roms[t].size>1)bad.push('two spellings '+t);
 C.forEach((c,i)=>{const n=W[i].length;if(n<90||n>170)bad.push(c.id+' has '+n+' words');for(const k of c.key.split(' ')){if(W[i].filter(w=>w[0]===k).length<4)bad.push(c.id+' too few '+k);if(i<C.length-1&&!W.slice(i+1).some(a=>a.some(w=>w[0]===k)))bad.push(k+' never comes back')}
  if(c.q.length<3||c.q.length>4||c.q.some(q=>new Set(q).size<4))bad.push(c.id+' questions');for(const l of c.lines)if(!l[2]||l[1].some(x=>typeof x==='string'&&!/^[,?]$/.test(x)))bad.push(c.id+' line '+l[2])});
 ok('eight chapters, every word has one spelling and a meaning',C.length===8&&!bad.length,bad.slice(0,8).join('; '));
 // ---- in the game
 for(const phone of [true,false])for(const dark of [false,true]){const T=(phone?'phone':'laptop')+(dark?' dark ':' light ');const g=await open({phone,dark,state:seed({symbols:24,words:['maa','bpai','padlom','sia']})}),{p}=g;
  const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
  await p.click('[data-act=practice]');await g.act('feat','[data-id=read]');await p.waitForSelector('.chaps');
  ok(T+'eight chapters listed, with length and words met',await p.locator('.chaps button').count()===8&&/132 words\. You’ve met \d+ of the \d+/.test(await g.text()));ok(T+'list fits',await fits());await g.shot('rd-list-'+T.replace(/ /g,''));
  await p.click('.chaps button >> nth=0');
  ok(T+'English hidden at first',!/just moved to this soi/.test(await g.text()));await p.locator('.rlines li .taps button').first().click();await p.locator('[data-act=read-en]').first().click();await p.locator('.rlines li .taps button').first().click();ok(T+'English shown when asked, for that line only',/just moved to this soi/.test(await g.text())&&!/no air comes out/.test(await g.text()));
  // tapping: พัดลม is a game word, the second line's third word
  const w=p.locator('.rlines li').nth(1).locator('.rw').nth(2);await w.click();ok(T+'tap gives meaning',/pád-lom fan/.test(await p.locator('.rlines li').nth(1).locator('.gl').innerText()));ok(T+'tap plays that word',await p.evaluate(()=>T.said.at(-1))==='พัดลม');await w.click();ok(T+'second tap closes it',await p.locator('.rlines .gl:visible').count()===0);
  // script: known symbols only, and the switch
  const thai=await p.locator('.rw [lang=th]').allInnerTexts(),kn=await p.evaluate(()=>LETTERS.map(l=>l.c));ok(T+'Thai script only where every symbol is known',thai.length>5&&thai.every(t=>[...t].every(c=>kn.includes(c))),thai.length);await g.shot('rd-page-'+T.replace(/ /g,''));ok(T+'chapter fits',await fits());
  await p.click('[data-act=read-script]');ok(T+'switch: all romanised, and saved',await p.locator('.rw [lang=th]').count()===0&&(await g.st()).set.readrom===1);await p.click('[data-act=read-script]');ok(T+'and back',await p.locator('.rw [lang=th]').count()===thai.length);
  // reading aloud, with a slow voice that can be cut off
  await p.click('[data-act=read-play]');await p.waitForFunction(()=>T.said.length>3&&document.querySelector('.rlines [aria-current]')?.dataset.i>=2);
  await p.waitForFunction(()=>document.querySelector('.rlines [aria-current]')?.dataset.i>=3);await g.shot('rd-play-'+T.replace(/ /g,''));await p.click('[data-act=read-play]');
  const n=await p.evaluate(()=>T.said.length),at=await p.evaluate(()=>+document.querySelector('.rlines [aria-current]').dataset.i);await p.waitForTimeout(900);ok(T+'stop stops it',await p.evaluate(()=>T.said.length)===n);ok(T+'place saved',(await g.st()).x['read.place'].l===at&&at>=3,at);
  await p.click('[data-act=read-from]');await p.waitForTimeout(500);ok(T+'carries on from the marked line',await p.evaluate(()=>+document.querySelector('.rlines [aria-current]').dataset.i)>=at&&await p.evaluate(()=>T.said.length)>n);
  await p.keyboard.press('Escape');const m=await p.evaluate(()=>T.said.length);await p.waitForTimeout(900);ok(T+'closing stops it',await p.evaluate(()=>T.said.length)===m);
  await p.reload();await p.waitForFunction(()=>self.MORE?.chapters);await p.click('[data-act=practice]');await g.act('feat','[data-id=read]');await p.click('#sheet .go[data-act=read-open]');
  ok(T+'comes back to the same line after a reload',await p.evaluate(()=>+document.querySelector('.rlines [aria-current]').dataset.i)>=at&&await p.evaluate(()=>{const r=document.querySelector('.rlines [aria-current]').getBoundingClientRect(),v=document.querySelector('#body').getBoundingClientRect();return r.top>=v.top&&r.bottom<=v.bottom+1}));
  // scrolling moves your place too
  await p.evaluate(()=>{document.querySelector('#body').scrollTop=1e5});await p.waitForTimeout(700);ok(T+'scrolling on moves your place',(await g.st()).x['read.place'].l>12,(await g.st()).x['read.place'].l);
  // the questions
  const before=(await g.st()).earn;await p.click('[data-act=read-quiz]');ok(T+'question card fits',await fits());await g.drill([1]);const s=await g.st(),t=await g.text();ok(T+'right first time is counted, coins paid',/3 of 4/.test(t)&&s.earn>before&&s.x['read.done'].fan===3);
  const rows=await p.locator('.newin>div').count();ok(T+'up to five new words, none already met',rows>0&&rows<=5&&!/pád-lom/.test(await p.innerText('.newin')),rows);
  ok(T+'words outside the game are only explained',await p.locator('.newin>div',{hasText:'nág-sùeb'}).locator('[data-act=read-add]').count()===0);
  const add=p.locator('.newin [data-act=read-add]').first(),id=await add.getAttribute('data-id');await add.click();const a=await g.st();ok(T+'a new word can be added to reviews',!!a.intro[id]&&!!a.cards[id+'.hear']&&!!a.cards[id+'.say'],id);await g.shot('rd-end-'+T.replace(/ /g,''));ok(T+'end fits',await fits());
  ok(T+'next chapter is lined up',a.x['read.place'].c==='kind');await p.click('#sheet .go[data-act=read-open]');ok(T+'next chapter opens at the top',/The kind thief/.test(await g.text())&&await p.evaluate(()=>document.querySelector('#body').scrollTop)<5);
  await p.click('[data-act=read-list]');ok(T+'first chapter marked as read',/✓ Read/.test(await p.locator('.chaps button').first().innerText()));await p.context().close()}
 // the whole chapter to the end, the last chapter, and a beginner with no symbols
 const g=await open({phone:true,state:seed({set:{lvl:'new'}})}),{p}=g;await p.click('[data-act=practice]');await g.act('feat','[data-id=read]');await p.click('.chaps button >> nth=7');ok('no symbols known: no Thai script and no switch',await p.locator('.rw [lang=th]').count()===0&&await p.locator('[data-act=read-script]').count()===0);
 await p.evaluate(()=>{const f=window.setTimeout;window.setTimeout=(a,b,...c)=>f(a,b===350?5:b,...c)});await p.click('[data-act=read-play]');await p.waitForFunction(n=>T.said.length===n&&/whole chapter/.test(document.querySelector('.play').textContent),C[7].lines.length);ok('plays every line once, in order',JSON.stringify(await p.evaluate(()=>T.said.map(x=>x.replace(/ /g,''))))===JSON.stringify(C[7].lines.map(l=>l[1].filter(Array.isArray).map(w=>w[0]).join(''))));
 await p.click('[data-act=read-quiz]');await g.drill();ok('last chapter ends the story',/end of the story/.test(await g.text()));await p.context().close();
});
