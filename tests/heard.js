// "Can it hear your Thai?": the Check button under Sound and voices. The browser's listening is a stand-in that writes whatever T.hear says.   shots: tests/heard-*.png
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const [name,phone,dark] of [['phone',1,0],['laptop',0,1]]){
 const g=await open({phone:!!phone,dark:!!dark,state:seed()}),{p,ev,act}=g;
 // what each transcript is taken for: the three words, heard as
 const got=await ev(()=>Object.fromEntries(['ไก่ดีมาก','ไก่ ดี มาก','ไข่ดีมาก','ใกล้ดีมาก','ไกลดีมาก','ไก่ดีหมาก','ไก่ดีมาก ๆ','ไก่ดีมากครับ','ไก่ตีมาก','ไก่ทีมาก','ไก่ดีมัก','ไก่ดีมา','ไก่ดี','ดีมาก','ไก่ดีปาก','ไก่ดิมาก','กายดีมาก','ไก่ดีมากไก่ดีมาก'].map(t=>{const m=hcMatch(t);return [t,m.rows.map(r=>r.got?hcRom(r.got):'-').join(' ')]})));
 const want={'ไก่ดีมาก':'gài dee mâag','ไก่ ดี มาก':'gài dee mâag','ไข่ดีมาก':'kài dee mâag','ใกล้ดีมาก':'glâi dee mâag','ไกลดีมาก':'glai dee mâag','ไก่ดีหมาก':'gài dee màag','ไก่ดีมาก ๆ':'gài dee mâag','ไก่ดีมากครับ':'gài dee mâag','ไก่ตีมาก':'gài dtee mâag','ไก่ทีมาก':'gài tee mâag','ไก่ดีมัก':'gài dee mág','ไก่ดีมา':'gài dee maa','ไก่ดี':'gài dee -','ดีมาก':'- dee mâag','ไก่ดีปาก':'gài dee bpàag','ไก่ดิมาก':'gài dì mâag','กายดีมาก':'gaai dee mâag','ไก่ดีมากไก่ดีมาก':'gài dee mâag'};
 for(const t in want)ok(`${name}: ${t}`,got[t]===want[t],got[t]);
 // the game's own spelling of every one-syllable word it can take apart agrees with this one, apart from a few it spells its own way (khun, sǒng, playng). Those are shown as the game has them
 const odd=await ev(()=>{const l=toneWords().map(x=>[x.w,hcSounds(x.w.th)]).filter(x=>x[1]);return {n:l.length,bad:l.filter(([w,s])=>hcRom(s)!==bareRom(w.rom).normalize('NFC')).map(([w,s])=>`${w.th} ${bareRom(w.rom)} ${hcRom(s)}`)}});console.log(name,'one-syllable words',odd.n,'spelt differently',odd.bad.length,odd.bad.slice(0,40).join('; '));
 ok(name+': sounds agree with the game’s spelling',odd.n>200&&odd.bad.length<odd.n*.04,odd.bad.length);
 await ev(()=>{dict={start:async()=>{T.cb.s=1},stop:async()=>setTimeout(()=>{T.cb.final({text:T.hear});T.cb.state({state:'idle',reason:'stopped'})},T.late||0),onPartial:()=>()=>{},onFinal:f=>(T.cb.final=f,()=>{}),onState:f=>(T.cb.state=f,()=>{})};T.cb={};soundCheck()});
 const out=()=>p.innerText('#heardsay'),mic=()=>act('mic','[data-e=claude]'),said=async t=>{await p.evaluate(t=>{T.hear=t},t);await mic();await mic();await p.waitForTimeout(60);await act('heard-check');return out()};
 await act('heard-check');ok(name+': nothing said yet',/first/.test(await out()));
 let t=await said('ไก่ดีมาก');ok(name+': right',/all three/.test(t)&&/wrong tone right by itself/.test(t),t);await g.shot('heard-'+name+'-right');
 t=await said('ไข่ดีมาก');ok(name+': a second try replaces the first',await p.inputValue('#heard')==='ไข่ดีมาก');ok(name+': egg for chicken',/two of the three/.test(t)&&/heard kài, .*egg/.test(t)&&/puff/.test(t)&&!/tone,/.test(t),t);
 t=await said('ไก่ดีหมาก');ok(name+': a wrong tone',/low tone, and this is a falling one/.test(t)&&/drop/.test(t),t);
 await p.locator('#heardsay').scrollIntoViewIfNeeded();await g.shot('heard-'+name+'-tone');
 t=await said('ใกล้ดีมาก');ok(name+': near for chicken',/glâi/.test(t)&&/falling tone, and this is a low one/.test(t),t);
 t=await said('ไก่ดี');ok(name+': a missing word',/missed this one/.test(t),t);
 t=await said('ไก่ดีมากครับ');ok(name+': a polite ending is fine',/all three/.test(t)&&!/extra/.test(t),t);
 t=await said('ไก่ดีมากไก่ดีมาก');ok(name+': said twice',/extra/.test(t),t);
 t=await said('guy dee mark');ok(name+': not Thai',/didn’t come out as Thai/.test(t),t);
 t=await said('สวัสดีครับ');ok(name+': something else',/quite different/.test(t),t);
 // a new recording clears the old advice; Check while listening stops it and waits for the words
 await p.evaluate(()=>{T.hear='ไก่ดีมาก';T.late=400});await mic();ok(name+': old advice goes',await out()===''&&await p.inputValue('#heard')==='');await act('heard-check');await p.waitForFunction(()=>/all three/.test(document.querySelector('#heardsay').innerText));ok(name+': Check stops the microphone',await ev(()=>!mic.on));
 ok(name+': nothing sticks out',await p.evaluate(()=>{const b=document.querySelector('#body');return b.scrollWidth<=b.clientWidth}));
 // the page of tone lines has the three words to say
 await said('ไก่ดีหมาก');await act('heard-pitch');const chips=await p.locator('.tn-pick button').evaluateAll(l=>l.map(b=>b.dataset.th));
 ok(name+': the three words are first on the tones page',chips.slice(0,3).join(' ')==='ไก่ ดี มาก'&&chips.length>3&&new Set(chips).size===chips.length,chips.join(' '));
 ok(name+': it opens on the first',/^gài: low\b/.test(await p.innerText('#pmh')));await act('pitch-word','[data-th="มาก"]');ok(name+': and shows the third',/^mâag: falling\b/.test(await p.innerText('#pmh')));await g.shot('heard-'+name+'-line');
 await ev(()=>{soundCheck()});
 // other boxes still add to what is there
 ok(name+': other boxes still add on',await ev(async()=>{const i=document.createElement('input'),b=document.createElement('button');i.value='ผม';listen(i,b,'claude');T.cb.final({text:'ไป'});T.late=0;stopMic();return i.value==='ผม ไป'}));
 await p.close()}});
