// Script in lines, listen first, rotating sentences, reviews before new words, puzzled looks, and that each can be switched off.
const {run,seed}=require('./lib.js');const words='maa mee naan maag dee bpee bplaa dtaa dtee bpai mai gai'.split(' ');
run(async({open,ok})=>{for(const phone of [true,false]){let g=await open({phone,state:seed({words,symbols:24})}),{p}=g;
 // script
 const line={th:'มีปลามากไหม',rom:'mee bplaa mâag mái',en:'Are there many fish?'};
 const show=(l,o)=>g.ev(l=>{sheet('t','Test',tapLine(l));return [...document.querySelectorAll('#sheet .w')].map(b=>b.innerText.replace(/\s+/g,' '))},l);
 let w=await show(line);ok('readable words are in script, with the sound',w[0]==='มี mee'&&w[1]==='ปลา bplaa',w.join(' / '));await g.shot('co'+(phone?1:0));
 for(let i=0;i<4;i++)w=await show({...line,th:line.th+' '.repeat(i+1)});ok('the sound goes after a few lines',w[0]==='มี',w.join(' / '));
 await p.locator('#sheet .w').first().click();ok('a tap brings it back, with the meaning',/mee/.test(await p.locator('#sheet .w').first().innerText())&&/have|there is/.test(await p.innerText('#sheet .gl')));
 w=await show({...line,th:line.th+'xx'});ok('and it stays for the next line',/mee/.test(w[0]));
 await g.ev(()=>{setS('off_script',1)});w=await show(line);ok('off switch',w[0]==='mee');await g.ev(()=>closeSheet());
 // listen first
 await g.ev(()=>startWhere('hliving'));ok('line hidden at first',await p.locator('#sheet .taps:visible').count()===0);await g.act('show-line');ok('shown when asked',await p.locator('#sheet .taps:visible').count()===1);
 await g.ev(()=>{setS('off_listen',1);closeSheet();startWhere('hliving')});ok('off: shown at once',await p.locator('#sheet .taps:visible').count()===1);await g.ev(()=>{setS('off_listen',0);closeSheet();startOrders('mai',1,1)});ok('orders hide it too',await p.locator('#sheet .them .taps:visible').count()===0);await g.act('show-line');await p.locator('#sheet [data-act=more]').first().click();ok('still shown after a tap in the basket',await p.locator('#sheet .them .taps:visible').count()===1);await g.ev(()=>closeSheet());
 // rotating sentences
 const s=await g.ev(()=>{MORE.ex=['kai|x|x|x\nmaa|เพื่อนมาแล้ว|pêuan maa láew|My friend’s here.\nmaa|มาเร็วๆ|maa reo-reo|Come quickly.\nmaa|พรุ่งนี้มาไหม|prûng-née maa mái|Coming tomorrow?'];EXS=null;return [3,4,5,6].map(n=>{S.cards['maa.hear'].reps=n;return company(BY.maa,'maa.hear').ex})});ok('three sentences in turn',new Set(s).size===3&&s[0]===s[3],s.join(' / '));
 await g.ev(()=>{S.cards['maa.hear'].reps=4;startSession(['maa.hear','dee.say'],'Test')});await p.click('#sheet [data-ok="1"]');const a=await p.innerText('#after');ok('shown after the answer, marked as unchecked',/My friend|Come quickly|Coming/.test(a)&&/Not checked yet/.test(a),a.replace(/\n/g,' '));await g.shot('cr'+(phone?1:0));
 await g.act('flag');ok('one tap adds it to the tutor list',Object.keys((await g.st()).tutor).length===1&&/On your tutor list/.test(await p.innerText('#after')));await p.click('#sheet [data-act=next]');await g.act('reveal-say');await g.shot('cs'+(phone?1:0));await g.ev(()=>closeSheet());
 // reviews first
 await g.ev(()=>{for(const k in S.cards)S.cards[k].due=1;startMeet('market',5)});ok('suggests a review',/Before the new words/.test(await g.text()));await g.act('meet-anyway');ok('and goes on if not wanted',/New word 1 of 5/.test(await g.text()));await g.ev(()=>{closeSheet();startMeet('market',5)});ok('once a day',/New word 1/.test(await g.text()));
 // puzzled look
 g=await open({phone,state:seed({words}),reply:i=>Array.isArray(i)?{th:'อะไรนะคะ',rom:'à-rai ná khá',en:'Sorry?',used:[],translated:false,puzzled:'Which word means “station”?',done:false}:null});p=g.p;await g.ev(()=>startTalk('bts',1));await p.fill('#line','pai tee');await g.act('send');await p.waitForTimeout(200);ok('looks puzzled, clue hidden',/looks a little puzzled/.test(await g.text())&&!/Which word means/.test(await g.text()));await g.act('puzzle');ok('clue on request',/Which word means/.test(await g.text()));await g.shot('cp'+(phone?1:0));
 await p.fill('#line','sathani');await g.act('send');await p.waitForTimeout(200);ok('only once in a conversation',!/puzzled/.test(await g.text()));const pr=await g.ev(()=>[/puzzled" to a clue/.test(T.prompts[0][0].content),/puzzled" to a clue/.test(T.prompts.at(-1)[0].content)]);ok('asked for only until used',pr[0]&&!pr[1]);
}});
