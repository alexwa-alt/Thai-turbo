// The Tales tab (src/76 to 81): the shelf, the buffalo storybook from cover to end, leaving and coming back, practising a line, and 2B2's paper theatre. Uses Chromium's own fake microphone.   node tales.js
const {chromium}=(require('./pages.js'),require('playwright')),launch=chromium.launch.bind(chromium);
chromium.launch=o=>launch({...o,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
const {run,seed}=require('./lib.js');
// lamejs 1.2.1, if a copy has been put beside the tests (npm pack lamejs@1.2.1). Without it the MP3 check is skipped
const LAME=(()=>{try{return require('fs').readFileSync(process.env.LAME||__dirname+'/lame.min.js','utf8')}catch{return ''}})();
run(async({open,ok})=>{
 // an artifact holds 512 files at most: new story pictures go on sheets (tools/story-sheets.py)
 const held=d=>require('fs').readdirSync(d,{withFileTypes:true}).reduce((n,e)=>n+(e.isDirectory()?held(d+'/'+e.name):1),0),files=held(__dirname+'/../game');
 ok('the game fits in an artifact: '+files+' of 512 files',files<=512);
for(const [name,phone,dark] of [['phone',1,0],['laptop',0,1]]){
 const g=await open({phone:!!phone,dark:!!dark,permissions:['microphone'],state:seed({set:{sp:1,rd:1,me:'m',lvl:'new'}})}),{p,ev,act}=g,wait=ms=>p.waitForTimeout(ms);
 const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
 ok(name+': Tales sits between Explore and My Thai',(await p.locator('#tabs button').allInnerTexts()).join()==='Today,Learn,Explore,Tales,My Thai');
 await p.setViewportSize({width:320,height:700});await p.click('#tabs [data-id=explore]');await p.click('#tabs [data-id=tales]');await wait(300);
 ok(name+': on a very narrow screen the tabs slide, and the current one is in view',await p.evaluate(()=>{const t=document.querySelector('#tabs'),r=t.querySelector('[aria-current]').getBoundingClientRect();return t.scrollWidth>t.clientWidth&&r.left>=0&&r.right<=innerWidth})&&await wide());
 await p.setViewportSize(phone?{width:390,height:844}:{width:1100,height:850});
 const cards=p.locator('.tales li');ok(name+': all 29 stories, three of them ready',await cards.count()===29&&await p.locator('.tales li.soon').count()===26&&await p.locator('.tales [data-act=tale-open]').count()===3);
 ok(name+': each story to come has its own drawing',await p.evaluate(()=>new Set([...document.querySelectorAll('.tales .soon svg')].map(s=>s.innerHTML)).size)===26);
 ok(name+': nothing sticks out',await wide());await g.shot('tales-shelf-'+name);
 ok(name+': a book stays shut until you say how you are reading',await p.locator('[data-act=tale-open]').first().isDisabled()&&await p.locator('[data-act=tale-how]').count()===4);
 const pick=(f,v)=>p.click(`[data-act=tale-filter][data-f="${f}"][data-v="${v}"]`);
 ok(name+': every story is tagged with who it is for and what it is about',await ev(()=>MORE.tales.shelf.every(([,,,a,t])=>/^[ca]$/.test(a)&&t.split(' ').every(k=>TL_TOPICS.some(x=>x[0]===k)))));
 await pick('for','a');const adults=await cards.count();await pick('for','c');ok(name+': the shelf can be filtered by who a story is for',adults>0&&adults+await cards.count()===29);
 await pick('topic','everyday');ok(name+': with nothing to show it says so',await cards.count()===0&&/No story matches/.test(await p.innerText('body')));
 await p.click('[data-act=tale-filter-clear]');await pick('topic','animals');ok(name+': and by what it is about',await cards.count()>0&&await cards.count()<29&&await wide());await g.shot('tales-filter-'+name);await pick('topic','');
 await p.click('[data-act=tale-how][data-k=solo]');await g.shot('tales-how-'+name);
 const open_=async()=>{await p.click('[data-act=tale-open][data-id="1A2"]');const skip=p.locator('#sheet [data-act=tale-warm-skip]');if(await p.locator('[data-act=tale-how][data-k=solo][aria-pressed=true]').count())await skip.first().click();await p.waitForSelector('.tale-view[data-ready]',{timeout:20000})},at=()=>p.getAttribute('.tale-view','data-page');
 const next=async()=>{await p.locator('[data-tale=next]').evaluate(b=>b.click());await wait(120)};
 // the warm-up: offered, never forced, and every step of it can be done
 await p.click('[data-act=tale-open][data-id="1A2"]');ok(name+': a warm-up is offered first',await p.locator('[data-act=tale-warm-go]').count()===1&&await p.locator('[data-act=tale-warm-skip]').count()===1&&await p.locator('#tale').count()===0);
 ok(name+': the warm-up keeps the ending to itself',await ev(()=>{const w=MORE.tales.books['1A2'],told=JSON.stringify(w.warm);return !/mum-happy|mother-in-mud|mud|โคลน|klohn/i.test(told)}));
 await act('tale-warm-go');let shot=0,missed=0;for(let n=0;n<40&&await p.locator('#sheet [data-act=tale-open], #sheet [data-act=tale-warm-skip]').filter({hasText:'Open the story'}).count()===0;n++){
  if(await p.locator('#sheet [data-act=tale-warm-next]').count()){await p.click('#sheet [data-act=tale-warm-next]')}
  else if(await p.locator('#sheet [data-act=tale-warm-show]:visible').count()){await act('tale-warm-show');await act('tale-warm-had',missed++?'[data-v="1"]':'[data-v="0"]')}
  else{if(!shot++){await g.shot('tales-warm-'+name);await p.locator('#sheet [data-act=tale-warm-tile][data-k="nǎi"]').click();ok(name+': a tile out of order is turned back',/Not that one/.test(await p.innerText('#after')))}
   const line=await ev(()=>tw.line.words);for(const k of line)await p.locator(`#sheet [data-act=tale-warm-tile][data-k="${k}"]`).click()}
  await wait(60)}
 ok(name+': the warm-up ends with its words, and they are in the reviews',await ev(()=>['แม่','เห็น','ไหน'].every(th=>Object.values(S.mine).some(m=>m.th===th)||allWords().some(w=>w.th===th&&S.intro[w.id]))));
 await p.click('#sheet [data-act=tale-warm-skip]');await p.waitForSelector('.tale-view[data-ready]',{timeout:20000});await p.click('.tale-x');await wait(200);
 await open_();ok(name+': it opens on the cover, with no Practise button',await at()==='0'&&await p.locator('[data-tale=help]').isHidden());
 const tapWord=async k=>{const b=p.locator(`.tale-words .w[data-k="${k}"]`);await b.waitFor({timeout:12000});await b.click();await wait(150);return p.locator('.tale-words .gl:not([hidden])').allInnerTexts()};
 ok(name+': a word in the title can be tapped, and stays on the cover',/buffalo/.test((await tapWord('kwaai')).join())&&await at()==='0');
 await next();await next();await next();
 ok(name+': a word on the page gives its meaning without turning it',/frog/.test((await tapWord('gòb')).join())&&await at()==='3');
 const two=await tapWord('dtâi');ok(name+': one meaning at a time, across lines',two.length===1&&/under/.test(two[0]),two.join());await g.shot('tales-word-'+name);
 await p.locator('#tale canvas').click({position:{x:5,y:5}});await wait(200);ok(name+': a tap elsewhere puts the meaning away and the page stays',await p.locator('.tale-words .gl:not([hidden])').count()===0&&await at()==='3');
 await tapWord('gòb');await p.locator('.tale-words [data-act=keep]').click();ok(name+': a tapped word can go into reviews',await ev(()=>Object.values(S.mine).some(m=>m.th==='กบ'))&&/review|come/.test(await p.locator('.tale-words .gx').innerText()));
 await ev(()=>{for(const k in S.mine)if(S.mine[k].th==='กบ')delete S.mine[k]});
 ok(name+': pages turn',await at()==='3');
 await p.evaluate(()=>{window.OLD=document.querySelector('#tale canvas')});await p.click('.tale-x');await wait(300);
 ok(name+': closing takes the book away and gives the canvas back',await p.locator('#tale').count()===0&&await p.evaluate(()=>OLD.width===0));
 ok(name+': the shelf says where you were',/Carry on at page 3/.test(await p.innerText('.tales')));
 await open_();ok(name+': it opens again on that page',await at()==='3');
 // a face reads its lines
 await ev(()=>{window.heardSaid=[];window.oldSay=say;say=t=>heardSaid.push(t)});
 const faces=p.locator('.tale-words .f');await faces.first().waitFor({timeout:12000});await faces.first().click();await wait(150);
 ok(name+': tapping a face reads the whole line, and the page stays',await ev(()=>heardSaid.length===1&&heardSaid[0]===MORE.tales.books['1A2'].pages[2][0][0])&&await at()==='3');
 ok(name+': the button covers a finger and sits left of the words',await faces.first().evaluate(b=>{const r=b.getBoundingClientRect(),w=b.parentElement.querySelector('.w').getBoundingClientRect();return Math.min(r.width,r.height)>=44&&(r.right<=w.left+6||r.bottom<=w.top+6)}));
 await g.shot('tales-face-'+name);await ev(()=>{say=oldSay});
 // practising a line
 await p.click('[data-act=tale-help]');await wait(400);ok(name+': the panel opens over the book, one line at a time',await p.locator('#sheet .tale-lines button').count()===3&&await p.locator('#sheet .taps').count()===1);
 ok(name+': it says the Thai is not checked',/No Thai speaker has checked/.test(await p.innerText('#sheet')));
 const none=await ev(()=>{const b=MORE.tales.books['1A2'];return [b.title,...b.pages.flat()].flatMap(l=>{const t=l[3].split(' '),r=l[1].match(/\p{L}[\p{L}\p{M}-]*/gu);if(t.length!==r.length||t.join('')!==l[0].replace(/[ …]/g,''))return ['split '+l[0]];return r.map((x,i)=>meaning(wkey(x),t[i])?'':x).filter(Boolean)})});
 ok(name+': every line says who is speaking, and each speaker has a colour of their own',await ev(()=>{const b=MORE.tales.books['1A2'],c=Object.values(b.cast).map(x=>x[1]);return new Set(c).size===c.length&&b.who[6][0]==='voice'&&!b.cast.voice[2]&&b.who.slice(0,6).flat().every(k=>k!=='mum')&&b.who.length===b.pages.length&&b.pages.every((p,i)=>b.who[i].length===p.length&&b.who[i].every(k=>!k||b.cast[k]))}));
 ok(name+': every word in the book has a meaning, and lines up with its Thai',!none.length,none.join());
 ok(name+': each word has a sound-alike, with the tone its mark shows',await p.locator('#sheet .tale-say li').count()>=4&&await ev(()=>/“hen”.*rising/.test(tlSay('hěn'))&&Object.keys(MORE.tales.sounds).length&&[...new Set([MORE.tales.books['1A2'].title,...MORE.tales.books['1A2'].pages.flat()].flatMap(l=>l[1].match(/\p{L}[\p{L}\p{M}-]*/gu)))].every(w=>tlSay(w))));
 await p.locator('#sheet .taps .w').nth(1).click();ok(name+': a tapped word gives its meaning',/frog/.test(await p.innerText('#sheet .gl')));
 const rec=p.locator('#sheet .hm');await rec.locator('[data-act=hm-rec]').click();await rec.locator('[data-act=hm-stop]').filter({hasText:/^Stop$/}).waitFor();await wait(900);await rec.locator('[data-act=hm-stop]').click();await rec.locator('[data-act=hm-both]').waitFor();
 ok(name+': you can record the line and play it back',await rec.locator('button').count()===3);
 const heard=async t=>{await p.evaluate(t=>{document.querySelector('#tale-heard').value=t},t);await act('tale-check');await wait(150);return p.innerText('#tale-result')};
 ok(name+': the whole line comes through',/All the words came through/.test(await heard('พี่กบเห็นแม่ไหมครับ')));
 const miss=await heard('พี่เห็นแม่');ok(name+': missed words are listed',/3 of 5/.test(miss)&&/gòb/.test(miss)&&/mái/.test(miss),miss);
 ok(name+': English or nothing is handled',/didn’t come out as Thai/.test(await heard('duck'))&&/say the line first/.test(await heard('')));
 ok(name+': a word said twice may be written with ๆ',await ev(()=>tlMatch('ก้าบๆ',['ก้าบ','ก้าบ']).every(Boolean)));
 await heard('พี่เห็นแม่');await p.locator('#sheet [data-act=tale-keep]').first().click();ok(name+': a missed word can go into reviews',await ev(()=>Object.values(S.mine).some(m=>m.th==='กบ'))&&/review/.test(await p.innerText('#tale-result')));
 ok(name+': nothing sticks out in the panel',await wide());await g.shot('tales-practise-'+name);
 await p.locator('#sheet [data-act=tale-tone]').first().click();await wait(400);ok(name+': the tone line takes the line’s words',await p.locator('#mirror .tn-pick button').count()===5&&await p.locator('#plot path.model').count()===1);
 await act('tale-back');ok(name+': and comes back to the line',await p.locator('#sheet .tale-lines').count()===1);
 await act('tale-line','[data-n="1"]');ok(name+': another line',/dtâi/.test(await p.innerText('#sheet .taps')));
 await ev(()=>{window.heardSaid=[];window.oldSay=say;say=t=>heardSaid.push(t)});await p.locator('#sheet button.tale-who').click();
 ok(name+': the face in the panel reads the line too',await ev(()=>heardSaid.length===1&&heardSaid[0]===MORE.tales.books['1A2'].pages[2][tp.n][0]));await ev(()=>{say=oldSay});
 await p.click('#sheet .top [data-act=close]');await wait(300);ok(name+': closing the panel leaves the book open',await p.locator('#tale[open]').count()===1&&await at()==='3');
 for(let i=0;i<5;i++)await next();const end=p.locator('.tale-end');ok(name+': no ending before the last page',await at()==='8'&&await end.isHidden());
 await next();ok(name+': to the last page',await at()==='9'&&await end.isHidden());
 await end.waitFor({timeout:15000}).catch(async e=>{console.log('FAIL',name,'no ending:',await p.evaluate(()=>{const c=document.querySelector('.tale-end'),r=c?.getBoundingClientRect();return JSON.stringify({page:document.querySelector('.tale-view')?.dataset.page,hidden:c?.hidden,box:r&&[r.x,r.y,r.width,r.height].map(Math.round),still:matchMedia('(prefers-reduced-motion:reduce)').matches,focus:document.activeElement?.className,seen:document.visibilityState})}));throw e});await wait(600);await g.shot('tales-end-'+name);
 ok(name+': The End comes up in Thai by itself',/จบแล้ว[\s\S]*Jòb láew[\s\S]*The End/.test(await end.innerText())&&await p.locator('[data-tale=next]').isDisabled());
 ok(name+': it leaves the words, the faces and the close button clear',await p.evaluate(()=>{const e=document.querySelector('.tale-end').getBoundingClientRect(),hit=q=>{const r=q.getBoundingClientRect();return r.width&&r.left<e.right&&r.right>e.left&&r.top<e.bottom&&r.bottom>e.top};return ![...document.querySelectorAll('.tale-words .w,.tale-words .f,.tale-x,.tale-bar button')].some(hit)&&e.left>=0&&e.right<=innerWidth&&e.top>=0&&e.bottom<=innerHeight}));
 await p.click('[data-tale=prev]',{force:true});await wait(200);ok(name+': going back puts it away',await at()==='8'&&await end.isHidden());
 await next();await p.keyboard.press('ArrowRight');await wait(200);ok(name+': going on from the last page brings it at once',await end.isVisible());
 await end.locator('[data-act=tale-close]').click();await wait(300);ok(name+': its button goes back to the Tales tab',await p.locator('#tale').count()===0&&await p.locator('#tabs [data-id=tales][aria-current]').count()===1&&await p.locator('.tales').first().isVisible());
 const k=(await g.st()).x.tales;ok(name+': finishing is saved, and the next read starts at the cover',k.done_1A2===1&&k.at_1A2===0&&/Read\. Open it again/.test(await p.innerText('.tales')),JSON.stringify(k));
 // Thai letters for a reader who can read them
 await ev(()=>{S.set.rd=5;S.set.readrom=0});const shown=await ev(()=>tlShown(MORE.tales.books['1A2'].pages[1][0]));ok(name+': a reader sees Thai, spaced as Thai is',shown==='“พี่เป็ด เห็นแม่ไหม”',shown);
 await open_();await next();await wait(phone?2500:2500);await g.shot('tales-thai-'+name);await p.click('.tale-x');
 // Thai above the words: nothing until a symbol is known, then a button in the book, and a switch in the Menu that takes the button away
 await open_();await next();ok(name+': with no symbols known there is no Thai-letters button',await p.locator('[data-tale=thai]').isHidden());await p.click('.tale-x');
 await ev(()=>{setS('rd',1);for(const c of ['ม','า','น','ก','ี','ด','่'])S.gr[c]={ok:5,met:1}});await open_();await next();await wait(2500);await next();await wait(6000);await g.shot('tales-above-'+name);
 const thai=p.locator('[data-tale=thai]');ok(name+': once some are, the Thai shows above the words, with a button for it',await thai.isVisible()&&await thai.getAttribute('aria-pressed')==='true');
 await thai.evaluate(b=>b.click());ok(name+': which turns it off, and it stays off',await thai.getAttribute('aria-pressed')==='false'&&(await g.st()).set.talehide===1);await thai.evaluate(b=>b.click());await p.click('.tale-x');
 await ev(()=>menu());await act('tale-above');ok(name+': the Menu switches it off altogether',(await g.st()).set.noabove===1);await ev(()=>closeSheet());await open_();await next();ok(name+': and then the button is gone',await p.locator('[data-tale=thai]').isHidden());await p.click('.tale-x');
 await ev(()=>{setS('noabove',0)});
 // reading to a friend in the room: no Practise
 await p.click('[data-act=tale-how][data-k=friend]');await open_();await next();ok(name+': reading to a friend switches Practise off',await p.locator('[data-tale=help]').isDisabled());await p.click('.tale-x');
 // an MP3 for a friend. The maker is served from a local copy, so nothing is fetched from outside
 if(LAME){await p.route('**/lame.min.js',r=>r.fulfill({body:LAME,contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}));
  await p.click('[data-act=tale-how][data-k=mp3]');await open_();await p.click('[data-act=tale-rec]');await p.waitForSelector('[data-act=tale-rec].on');await wait(1500);await next();ok(name+': the recording carries on across pages',await p.locator('[data-act=tale-rec].on').count()===1&&await p.locator('[data-tale=help]').isDisabled());
  await p.click('[data-act=tale-rec]');await p.waitForSelector('[data-act=tale-save]',{timeout:20000});await g.shot('tales-mp3-'+name);
  await p.evaluate(()=>{const use=claude.use;claude.use=async n=>n==='downloads'?{save:async o=>{window.saved={name:o.filename,bytes:[...new Uint8Array(await o.data.arrayBuffer())]}}}:use(n)});
  await p.click('[data-act=tale-save]');await p.waitForFunction(()=>window.saved);const {name:file,bytes}=await p.evaluate(()=>window.saved);
  ok(name+': it saves a real MP3',/^yak-rian-little-buffalo.*\.mp3$/.test(file)&&bytes.length>4000&&bytes[0]===255&&(bytes[1]&224)===224,file+' '+bytes.length);
  await p.click('#sheet .top [data-act=close]');await p.click('.tale-x')}
 // read to the AI
 await p.click('[data-act=tale-how][data-k=ai]');await open_();await next();await wait(300);await p.click('[data-act=tale-help]');await wait(400);
 ok(name+': the AI panel says it cannot listen, and waits for a reading',/can’t listen/.test(await p.innerText('#sheet'))&&await p.locator('[data-act=tale-feedback]').isDisabled());
 await ev(()=>{setKeep('ok.ai',{a:AI_TERMS});window.asked='';sample={json:async q=>{window.asked=q;return {summary:'Nice reading.',tips:[{word:'mâe',advice:'Say it like “mare”.'}]}}};document.querySelector('#tale-heard').value='ตื่นแล้วอยู่ไหน'});
 await act('tale-keep-page');await act('tale-feedback');await wait(200);
 ok(name+': the story and what was heard go to the AI, and its tips show',await p.evaluate(()=>/"thai":"/.test(window.asked)&&/ตื่นแล้วอยู่ไหน/.test(window.asked))&&/Nice reading[\s\S]*mare/.test(await p.innerText('#tale-result')));
 await g.shot('tales-ai-'+name);
 // 2B2, the paper theatre: its own player, fetched when it is opened, with the same ways of reading
 await ev(()=>{closeSheet();tl?.d.close()});await wait(300);
 await p.click('[data-act=tale-how][data-k=solo]');await ev(()=>{setS('rd',1)});
 const b2=await ev(()=>{const b=MORE.tales.books['2B2'];const off=[b.title,...b.pages.flat()].flatMap(l=>{const t=l[3].split(' '),r=l[1].match(/\p{L}[\p{L}\p{M}-]*/gu);if(t.length!==r.length||t.join('')!==l[0].replace(/[ …]/g,''))return ['split '+l[0]];return r.map((x,i)=>meaning(wkey(x),t[i])&&tlSay(x)?'':x).filter(Boolean)});return {off,who:b.who.length===b.pages.length&&b.pages.every((pg,i)=>b.who[i].length===pg.length&&b.who[i].every(k=>!k||b.cast[k]))}});
 ok(name+': 2B2: every word has a meaning and a sound, and lines up with its Thai',!b2.off.length,b2.off.join());ok(name+': 2B2: every line says who is speaking',b2.who);
 await p.click('[data-act=tale-open][data-id="2B2"]');ok(name+': 2B2: a warm-up is offered',await p.locator('[data-act=tale-warm-go]').count()===1);
 ok(name+': 2B2: the warm-up teaches the story\u2019s harder words, each with a sound',await ev(()=>{const w=MORE.tales.books['2B2'].warm.words;return ['ยักษ์','ลูกแก้ว','ฟ้าแลบ','ฟ้าร้อง'].every(th=>Object.values(w).some(x=>x.th===th))&&Object.keys(w).every(k=>tlSay(k))}));
 await act('tale-warm-go');for(let n=0;n<60&&await p.locator('#sheet [data-act=tale-warm-skip]').filter({hasText:'Open the story'}).count()===0;n++){
  if(await p.locator('#sheet [data-act=tale-warm-next]').count())await p.click('#sheet [data-act=tale-warm-next]');
  else if(await p.locator('#sheet [data-act=tale-warm-show]:visible').count()){await act('tale-warm-show');await act('tale-warm-had','[data-v="1"]')}
  else{const line=await ev(()=>tw.line.words);for(const k of line)await p.locator(`#sheet [data-act=tale-warm-tile][data-k="${k}"]:not([disabled])`).first().click()}}
 await g.shot('tales-2b2-warm-'+name);await p.locator('#sheet [data-act=tale-warm-skip]').first().click();
 await p.waitForSelector('.tale-view[data-ready]',{timeout:30000});await p.click('#pt-start');await wait(800);
 await p.evaluate(()=>taleAt.page(1,3));await wait(800);
 ok(name+': 2B2: a line shows as this reader reads it, with English put away',/Lûug-gâew/.test(await p.innerText('#pt-rom'))&&!/[ก-๙]/.test(await p.innerText('#pt-rom'))&&await p.locator('#pt-en').isHidden()&&await at()==='2');
 await p.locator('#pt-rom button.w').first().click();await wait(200);ok(name+': 2B2: a tapped word gives its meaning',/crystal/.test(await p.innerText('.pt .gl')));
 await p.locator('[data-tale=en]').evaluate(b=>b.click());ok(name+': 2B2: English on request',/Is my crystal pretty/.test(await p.innerText('#pt-en')));
 await g.shot('tales-2b2-'+name);
 await p.locator('[data-act=tale-help]').evaluate(b=>b.click());await wait(400);ok(name+': 2B2: Practise opens on the line being read',await p.locator('#sheet .tale-lines [data-n="3"][aria-pressed=true]').count()===1&&await p.locator('#sheet .hm').count()===1);
 await p.click('#sheet .top [data-act=close]');await wait(200);
 await ev(()=>{setS('rd',5);setS('readrom',0)});await p.evaluate(()=>taleAt.page(1,3));await wait(300);ok(name+': 2B2: a reader sees Thai',/ลูกแก้ว/.test(await p.innerText('#pt-rom'))&&!/Lûug/.test(await p.innerText('#pt-rom')));await ev(()=>{setS('rd',1)});
 await p.evaluate(()=>taleAt.end(22));await p.locator('.tale-end').waitFor();ok(name+': 2B2: The End, after the curtain call',/จบแล้ว/.test(await p.innerText('.tale-end')));
 await p.locator('.tale-end [data-act=tale-close]').click();await wait(300);ok(name+': 2B2: Back to Tales closes the book',await p.locator('#tale').count()===0&&await p.locator('.tales').first().isVisible());
 ok(name+': 2B2: finishing is saved',(await g.st()).x.tales.done_2B2===1);

 // 4C1, Love letters on the ferry: a player of its own too, with the words from data/tales.js
 await p.click('[data-act=tale-how][data-k=solo]');await ev(()=>{setS('rd',1)});
 const c1=await ev(()=>{const b=MORE.tales.books['4C1'];const off=[b.title,...b.pages.flat()].flatMap(l=>{const t=l[3].split(' '),r=l[1].match(/\p{L}[\p{L}\p{M}-]*/gu);if(t.length!==r.length||t.join('')!==l[0].replace(/[ …]/g,''))return ['split '+l[0]];return r.map((x,i)=>meaning(wkey(x),t[i])&&tlSay(x)?'':x).filter(Boolean)});
  return {off,who:b.who.length===b.pages.length&&b.pages.every((p,i)=>b.who[i].length===p.length&&b.who[i].every(k=>b.cast[k]))}});
 ok(name+': 4C1: every word has a meaning and a sound, and lines up with its Thai',!c1.off.length,c1.off.join());ok(name+': 4C1: every line says who is speaking',c1.who);
 await p.click('[data-act=tale-open][data-id="4C1"]');ok(name+': 4C1: a warm-up is offered',await p.locator('[data-act=tale-warm-go]').count()===1);
 await act('tale-warm-go');let misses=0;for(let n=0;n<80&&await p.locator('#sheet [data-act=tale-warm-skip]').filter({hasText:'Open the story'}).count()===0;n++){
  if(await p.locator('#sheet [data-act=tale-warm-next]').count())await p.click('#sheet [data-act=tale-warm-next]');
  else if(await p.locator('#sheet [data-act=tale-warm-show]:visible').count()){await act('tale-warm-show');await act('tale-warm-had',misses++?'[data-v="1"]':'[data-v="0"]')}
  else{const line=await ev(()=>tw.line.words);for(const k of line)await p.locator(`#sheet [data-act=tale-warm-tile][data-k="${k}"]:not([disabled])`).first().click()}}
 await p.locator('#sheet [data-act=tale-warm-skip]').first().click();await p.waitForSelector('.tale-view[data-ready]',{timeout:30000});
 const dom=s=>p.locator(s).first().evaluate(b=>b.click());
 await p.evaluate(()=>taleFerryAt(1,9));await wait(800);
 ok(name+': 4C1: a line shows as this reader reads it, with English put away',/chôhb/.test(await p.innerText('.ft-rom'))&&!/[ก-๙]/.test(await p.innerText('.ft-rom'))&&await p.locator('.ft-en').isHidden()&&await at()==='1');
 ok(name+': 4C1: a face says who is speaking, and reads the line',await p.getAttribute('.ft-face','aria-label')==='Hear Commuter'&&await p.getAttribute('.ft-face','data-t')==='ค่ะ ชอบตรงนี้ค่ะ');
 if(phone)ok(name+': 4C1: a finger has 48px on each word',await p.evaluate(()=>[...document.querySelectorAll('.ft-rom .w')].every(b=>b.offsetHeight>=48)));
 await dom('.ft-rom .w');await wait(200);ok(name+': 4C1: a tapped word gives its meaning, and the page stays',/polite/.test(await p.innerText('.ft .gl'))&&await at()==='1');
 await dom('[data-tale=en]');ok(name+': 4C1: English on request',/like it just here/.test(await p.innerText('.ft-en')));
 await g.shot('tales-4c1-'+name);
 await dom('[data-act=tale-help]');await wait(400);ok(name+': 4C1: Practise opens on the line being read',await p.locator('#sheet .tale-lines [data-n="2"][aria-pressed=true]').count()===1&&await p.locator('#sheet .hm').count()===1);
 await p.click('#sheet .top [data-act=close]');await wait(200);
 await ev(()=>{setS('rd',5);setS('readrom',0)});await p.evaluate(()=>taleFerryAt(2,12));await wait(800);ok(name+': 4C1: a reader sees Thai',/กล่อง/.test(await p.innerText('.ft-rom')));await ev(()=>{setS('rd',1)});
 await p.evaluate(()=>taleFerryAt(21,2));await wait(800);ok(name+': 4C1: the last page is sweets to unwrap, with nothing to practise',await p.locator('.ft-sweet').count()===8&&await p.locator('[data-act=tale-help]').isHidden()&&await p.locator('[data-tale=next]').isDisabled());
 ok(name+': 4C1: finishing is saved',(await g.st()).x.tales.done_4C1===1);
 await dom('.tale-x');await wait(300);ok(name+': 4C1: closing takes the book away',await p.locator('#tale').count()===0);
 await p.close()}});
