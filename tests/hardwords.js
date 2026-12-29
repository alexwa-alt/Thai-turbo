// Subtitles that show only new and hard words: dashes, opening one or all, words tapped often, script, listen first, conversations, she/he, the Menu.
const {run,seed}=require('./lib.js');
const strong=['maa','bpai','naam','kaaw','dee','maag','gin','mee','suan','dtalaad','kohng','kai','muu'];
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone ':'laptop ',st=(o={})=>{const s=seed({words:strong,...o,set:{subs:'hard',lvl:'good',...o.set}});return s};
 let g=await open({phone,dark:!phone,state:st()}),{p}=g;const L={th:'ป้าไปตลาดนะครับ',rom:'bpâa bpai dtà-làad ná khráb.',en:'Aunt is going to the market.'};
 const show=(l,extra='')=>g.ev((l,extra)=>{sheet('t','Line',`<div class="lines">${spk(l.th)}${subs(l)}</div>${extra}`)},l,extra),line=()=>p.innerText('#sheet .sub');
 await show(L);let dash=await p.locator('#sheet .dash').evaluateAll(l=>l.map(b=>[b.dataset.k,b.getAttribute('aria-label'),b.getBoundingClientRect().width]));
 ok(T+'learnt words are dashes',dash.map(x=>x[0]).join()==='bpai,dtà-làad,khráb',JSON.stringify(dash));ok(T+'others are written',/bpâa/.test(await line())&&/ná/.test(await line())&&!/bpai/.test(await line()));
 ok(T+'the full stop stays',(await line()).trim().endsWith('.'));ok(T+'a longer word has a longer dash',dash[1][2]>dash[0][2]);ok(T+'a screen reader hears “show word”',dash.every(x=>/^Show word/.test(x[1])));await g.shot('hw-line-'+(phone?1:0));
 await p.locator('#sheet .dash').nth(1).click();ok(T+'a tap writes the word out',/dtà-làad/.test(await line())&&await p.locator('#sheet .dash').count()===2);ok(T+'and focus stays on it',await p.evaluate(()=>document.activeElement.textContent==='dtà-làad'));
 await p.locator('#sheet .w',{hasText:'dtà-làad'}).click();ok(T+'then a tap gives its meaning',/market/.test(await p.innerText('#sheet .gl')));
 await show(L);ok(T+'drawn again, it stays open',await p.locator('#sheet .dash').count()===2);
 await g.act('undash-all');ok(T+'one tap opens the whole line',await p.locator('#sheet .dash').count()===0&&(await line()).replace(/\s+/g,' ').trim()===L.rom&&await p.locator('#sheet .hard-all').count()===0);
 // a line where every word is known
 await show({th:'ผมมาตลาด',rom:'phǒm maa dtà-làad',en:'x'});ok(T+'a line you know entirely is all dashes',await p.locator('#sheet .dash').count()===3&&await p.locator('#sheet .w:not(.dash)').count()===0);await g.act('undash-all');ok(T+'and still opens with one tap',(await line()).trim()==='phǒm maa dtà-làad');
 // tapped often: written again
 for(let i=0;i<2;i++){await g.ev(()=>{closeSheet()});await p.waitForTimeout(60);await show({...L,th:L.th+i});await p.locator('#sheet .dash[data-k="dtà-làad"]').click()}
 await g.ev(()=>closeSheet());await p.waitForTimeout(60);await show(L);ok(T+'a word tapped three times is written out again',/dtà-làad/.test(await line())&&await p.locator('#sheet .dash').count()===2,JSON.stringify((await g.st()).x['hard.n']));
 await g.ev(()=>{S.cards['dtalaad.hear'].reps+=2});await show(L);ok(T+'until it has been reviewed twice more',await p.locator('#sheet .dash').count()===3);
 // met, but not learnt
 await g.ev(()=>{S.cards['bpai.hear'].stability=2;S.cards['maa.hear'].state=3});ok(T+'a word only met, or lately forgotten, is written',await g.ev(()=>!hides('bpai','ไป')&&!hides('maa','มา')&&hides('náam','น้ำ')));
 ok(T+'the Thai spelling decides between words that sound alike',await g.ev(()=>!hides('náam','xx')));
 // she / he
 await show({th:'ฉันมีน้ำค่ะ',rom:'chǎn mee náam khâ',en:'x'});ok(T+'chǎn and khâ are treated like phǒm and khráb',await p.locator('#sheet .dash').count()===4);
 // no sound: the line is there
 await g.ev(()=>{audioFailed=true});await show(L);ok(T+'with no voice the whole line is written',await p.locator('#sheet .dash').count()===0);await g.ev(()=>{audioFailed=false});
 // listen first
 await g.ev(()=>startWhere('hliving'));ok(T+'listen first still hides the line',await p.locator('#sheet .taps:visible').count()===0);await g.act('show-line');ok(T+'then shows it',await p.locator('#sheet .taps:visible').count()===1);
 // Menu
 await g.ev(()=>soundCheck());ok(T+'three choices, the saved one chosen',await p.locator('#sheet [name=subs]').count()===3&&await p.locator('#sheet [name=subs]:checked').getAttribute('value')==='hard');await p.locator('#sheet [name=subs]').first().scrollIntoViewIfNeeded();await g.shot('hw-menu-'+(phone?1:0));
 for(const [v,want] of [['off',false],['on',true],['hard','hard']]){await p.check(`#sheet [name=subs][value=${v}]`);ok(T+'saved: '+v,(await g.st()).set.subs===want)}
 // a conversation, drawn again and again
 await g.ev(()=>{startTalk('bts',1);chat.msgs=[{who:'v',th:'ไปตลาดไหมคะ',rom:'bpai dtà-làad mái khá',en:'Going to the market?'}];S.cards['bpai.hear'].stability=9;paintChat()});const n=await p.locator('#sheet .dash').count();ok(T+'dashes in a conversation',n===3,n);await p.locator('#sheet .dash').first().click();await p.click('#sheet .peeks [data-k=en]');ok(T+'an opened word stays open when the chat is redrawn',await p.locator('#sheet .dash').count()===n-1);
 await g.act('undash-all');await g.shot('hw-chat-'+(phone?1:0));await p.click('#sheet .peeks [data-k=th]');ok(T+'so does an opened line',await p.locator('#sheet .dash').count()===0);
 const cyc=[];for(let i=0;i<3;i++){await g.act('subs');cyc.push((await g.st()).set.subs)}ok(T+'the switch in the chat goes round the three',cyc.join()==='true,false,hard',cyc.join());ok(T+'and says which',/new and hard words only/.test(await g.text()));
 ok(T+'fits',await p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1));await p.context().close();
 // Thai script in lines
 g=await open({phone,state:st({symbols:44})});p=g.p;await g.ev(()=>{S.cards['maag.hear'].stability=1;sheet('t','Line',subs({th:'น้ำมาก',rom:'náam mâag',en:'x'}))});ok(T+'script: a hard word is in Thai, a learnt one is a dash',await p.locator('#sheet .w.th [lang=th]').innerText()==='มาก'&&await p.locator('#sheet .dash').count()===1);
 await p.click('#sheet .dash');ok(T+'and the dash opens in Thai script too',(await p.locator('#sheet .w.th [lang=th]').allInnerTexts()).join()==='น้ำ,มาก');await p.locator('#sheet .w.th').first().click();ok(T+'with its meaning',/water/.test(await p.innerText('#sheet .gl')));await p.context().close()}});
