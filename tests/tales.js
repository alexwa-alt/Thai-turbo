// The Tales tab (src/76 to 78): the shelf, the buffalo storybook from cover to end, leaving and coming back, and practising a line. Uses Chromium's own fake microphone.   node tales.js
const {chromium}=(require('./pages.js'),require('playwright')),launch=chromium.launch.bind(chromium);
chromium.launch=o=>launch({...o,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const [name,phone,dark] of [['phone',1,0],['laptop',0,1]]){
 const g=await open({phone:!!phone,dark:!!dark,permissions:['microphone'],state:seed({set:{sp:1,rd:1,me:'m',lvl:'new'}})}),{p,ev,act}=g,wait=ms=>p.waitForTimeout(ms);
 const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
 ok(name+': Tales sits between Explore and My Thai',(await p.locator('#tabs button').allInnerTexts()).join()==='Today,Learn,Explore,Tales,My Thai');
 await p.setViewportSize({width:320,height:700});await p.click('#tabs [data-id=explore]');await p.click('#tabs [data-id=tales]');await wait(300);
 ok(name+': on a very narrow screen the tabs slide, and the current one is in view',await p.evaluate(()=>{const t=document.querySelector('#tabs'),r=t.querySelector('[aria-current]').getBoundingClientRect();return t.scrollWidth>t.clientWidth&&r.left>=0&&r.right<=innerWidth})&&await wide());
 await p.setViewportSize(phone?{width:390,height:844}:{width:1100,height:850});
 const cards=p.locator('.tales li');ok(name+': all 29 stories, one of them ready',await cards.count()===29&&await p.locator('.tales li.soon').count()===28&&await p.locator('.tales [data-act=tale-open]').count()===1);
 ok(name+': each story to come has its own drawing',await p.evaluate(()=>new Set([...document.querySelectorAll('.tales .soon svg')].map(s=>s.innerHTML)).size)===28);
 ok(name+': nothing sticks out',await wide());await g.shot('tales-shelf-'+name);
 const open_=async()=>{await p.click('[data-act=tale-open]');await p.waitForSelector('.tale-view[data-ready]',{timeout:20000})},at=()=>p.getAttribute('.tale-view','data-page');
 const next=async()=>{await p.locator('[data-tale=next]').evaluate(b=>b.click());await wait(120)};
 await open_();ok(name+': it opens on the cover, with no Practise button',await at()==='0'&&await p.locator('[data-tale=help]').isHidden());
 await next();await next();await next();ok(name+': pages turn',await at()==='3');
 await p.evaluate(()=>{window.OLD=document.querySelector('#tale canvas')});await p.click('[data-act=tale-close]');await wait(300);
 ok(name+': closing takes the book away and gives the canvas back',await p.locator('#tale').count()===0&&await p.evaluate(()=>OLD.width===0));
 ok(name+': the shelf says where you were',/Carry on at page 3/.test(await p.innerText('.tales')));
 await open_();ok(name+': it opens again on that page',await at()==='3');
 // practising a line
 await p.click('[data-act=tale-help]');await wait(400);ok(name+': the panel opens over the book, one line at a time',await p.locator('#sheet .tale-lines button').count()===3&&await p.locator('#sheet .taps').count()===1);
 ok(name+': it says the Thai is not checked',/No Thai speaker has checked/.test(await p.innerText('#sheet')));
 const none=await ev(()=>{const b=MORE.tales.books['1A2'];return [b.title,...b.pages.flat()].flatMap(l=>{const t=l[3].split(' '),r=l[1].match(/\p{L}[\p{L}\p{M}-]*/gu);if(t.length!==r.length||t.join('')!==l[0].replace(/[ …]/g,''))return ['split '+l[0]];return r.map((x,i)=>meaning(wkey(x),t[i])?'':x).filter(Boolean)})});
 ok(name+': every word in the book has a meaning, and lines up with its Thai',!none.length,none.join());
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
 await p.click('#sheet .top [data-act=close]');await wait(300);ok(name+': closing the panel leaves the book open',await p.locator('#tale[open]').count()===1&&await at()==='3');
 for(let i=0;i<6;i++)await next();ok(name+': to the last page',await at()==='9');await p.keyboard.press('Escape');await wait(300);
 const k=(await g.st()).x.tales;ok(name+': finishing is saved, and the next read starts at the cover',k.done_1A2===1&&k.at_1A2===0&&/Read\. Open it again/.test(await p.innerText('.tales')),JSON.stringify(k));
 // Thai letters for a reader who can read them
 await ev(()=>{S.set.rd=5;S.set.readrom=0});const shown=await ev(()=>tlShown(MORE.tales.books['1A2'].pages[1][0]));ok(name+': a reader sees Thai, spaced as Thai is',shown==='“พี่เป็ด เห็นแม่ไหม”',shown);
 await open_();await next();await wait(phone?2500:2500);await g.shot('tales-thai-'+name);await p.click('[data-act=tale-close]');
 await p.close()}});
