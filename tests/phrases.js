// The phrasebook, Words by topic, reading aloud, and the ways to them (src/72, src/73, src/29, src/71).   node phrases.js laptop, or phone (dark)
const {chromium}=(require('./pages.js'),require('playwright')),launch=chromium.launch.bind(chromium);
chromium.launch=o=>launch({...o,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
const {run,seed}=require('./lib.js');
let why='';
run(async({open,ok})=>{for(const [name,phone,dark] of [['laptop',0,0],['phone',1,1]].filter(x=>!process.argv[2]||x[0]===process.argv[2])){
 const g=await open({phone:!!phone,dark:!!dark,permissions:['microphone','clipboard-read','clipboard-write'],state:seed({set:{sp:4,rd:1,me:'m',lvl:'good'}})}),{p,ev,act}=g,wait=ms=>p.waitForTimeout(ms),is=(t,c,x)=>ok(name+': '+t,c,x),fits=()=>p.evaluate(()=>{const b=document.querySelector('#body');return [b.scrollWidth>b.clientWidth?'wide':'',...[...b.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.matches('.w,.taps button,.link,.unchk')&&e.getBoundingClientRect().height<43.5).map(e=>e.outerHTML.slice(0,90)+' '+e.getBoundingClientRect().height)].filter(Boolean).join()});
 // the phrasebook
 is('every phrase points at a real line, with its English',await ev(()=>MORE.phrases.every(x=>x.l.split(' ').every(r=>{const l=phLine(r);return l&&l.th&&l.rom&&l.en}))));
 is('no phrase twice in one situation',await ev(()=>MORE.phrases.every(x=>new Set(phLines(x.id).map(l=>l.th)).size===x.l.split(' ').length)));
 await ev(()=>phList());await wait(300);is('ten situations, and how to add your own',await p.locator('#sheet [data-act=phr-open]').count()===10&&/Save this phrase/.test(await p.locator('#body').innerText()));is('the list fits',!(why=await fits()),why);
 await p.locator('#sheet [data-act=phr-open]').first().click();await wait(300);const n=await p.locator('#sheet .phrs .ex').count();is('a situation opens',n>3);is('it fits',!(why=await fits()),why);
 is('nothing of yours to take out here',await p.locator('#sheet [data-act=phr-drop]').count()===0);
 // copy and print
 await act('list-copy');await wait(200);const clip=await p.evaluate(()=>navigator.clipboard.readText());is('copied: every phrase, three lines each',clip.split('\n\n').length===n+1&&/[ก-ฮ]/.test(clip),clip.slice(0,80));
 await p.evaluate(()=>{navigator.clipboard.writeText=()=>Promise.reject()});await act('list-copy');await wait(200);is('copying blocked: the text is there to select',await p.locator('#takesay textarea').inputValue()===clip);
 await p.evaluate(()=>{window.print=()=>{window.dispatchEvent(new Event('beforeprint'))}});await act('list-print');await p.emulateMedia({media:'print'});
 is('printed: only the list',await p.evaluate(()=>{const o=document.querySelector('#printout');return o.offsetHeight>100&&!document.querySelector('header').offsetHeight&&!document.querySelector('#sheet').offsetHeight})&&await p.locator('#printout tr').count()===n);await p.emulateMedia({media:'screen'});
 await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));is('and cleared away',await p.locator('#printout').count()===0);
 await p.evaluate(()=>{window.print=()=>{}});await act('list-print');await wait(600);is('printing blocked: it says what to do',/Copy the list/.test(await p.locator('#takesay').innerText()));
 // practising
 const coins=(await g.st()).earn;await act('phr-go');await wait(250);is('English first, no Thai',await p.locator('#sheet .taps').count()===0&&!/[ก-ฮ]/.test(await p.locator('#body').innerText()));
 let cards=0;for(;cards<40&&await p.locator('#sheet [data-act=phr-show]').count();cards++){await act('phr-show');await wait(60);if(!cards)is('then the Thai, with a place to record it',await p.locator('#sheet .taps').count()===1&&await p.locator('#sheet [data-act=hm-rec]').count()===1);await act(cards===0?'phr-no':'phr-yes');await wait(60)}
 is('the one you couldn’t say came round once more',cards===n+1,cards+' of '+n);await wait(200);is('five coins at the end',(await g.st()).earn===coins+5,coins+' '+(await g.st()).earn);
 // saving a line of your own
 await ev(()=>phOpen(MORE.phrases[0].id));await wait(250);const w=p.locator('#sheet .phrs .ex').nth(1).locator('.taps button').first();await w.click();await wait(250);await p.locator('#sheet [data-act=phr-keep]').click();await wait(200);
 is('saved from a tapped line',await ev(()=>phKeys().length)===1&&/Saved in your phrasebook/.test(await p.locator('#body').innerText()));
 await w.click();await wait(100);await w.click();await wait(250);is('not offered twice',await p.locator('#sheet [data-act=phr-keep]').count()===0&&/In your phrasebook/.test(await p.locator('#body').innerText()));
 await ev(()=>phList());await wait(200);is('it heads the list',(await p.locator('#sheet [data-act=phr-open]').first().innerText()).includes('1 saved'));await p.locator('#sheet [data-act=phr-open]').first().click();await wait(250);
 await act('phr-drop');await wait(250);is('taken out, words and all',await ev(()=>phKeys().length)===0&&Object.entries((await g.st()).x).filter(([k])=>k.startsWith('phr.')).every(([,v])=>v.gone&&!v.th));
 // what came from a situation of your own goes when it does
 await ev(()=>{setKeep('phr.zz',{th:'ขอยา',rom:'khŏr yaa',en:'Medicine, please.',at:now(),own:'own.t1'});ownForget('own.t1',{});save()});is('a phrase from your own situation goes with it',await ev(()=>phKeys().length)===0&&!JSON.stringify(await g.st()).includes('ขอยา'));
 // words by topic
 await ev(()=>tpList());await wait(300);is('one group open, the rest folded',await p.locator('#sheet details.grp[open]').count()===1&&await p.locator('#sheet details.grp').count()>=4);is('topics fit',!(why=await fits()),why);
 is('every topic has words, each with a meaning',await ev(()=>tpGroups().every(([,l])=>l.every(id=>tpWords(id).length&&tpWords(id).every(w=>w.th&&w.en)))));
 await p.locator('#sheet details.grp').nth(1).locator('summary').click();const pl=p.locator('#sheet details.grp').nth(1).locator('[data-act=topic]').first();await pl.click();await wait(300);
 is('a place shows its picture and its words',await p.locator('#sheet .wel-pic').count()===1&&await p.locator('#sheet .topicw>div').count()>5);is('it fits',!(why=await fits()),why);await g.shot('phrases-topic-'+name);
 await act('topics');await wait(250);is('back to the group you came from',await p.locator('#sheet details.grp[open]').evaluateAll(l=>l.length===1&&l[0]===document.querySelectorAll('#sheet details.grp')[1]));
 // reading aloud
 await ev(()=>{const c=MORE.reader?.[0]||null;readOpen((c&&c.id)||document.querySelector('[data-act=read-open]')?.dataset.id)}).catch(()=>{});await wait(300);if(!await p.locator('#sheet .rlines').count()){await ev(()=>readList());await wait(300);await p.locator('#sheet [data-act=read-open]').first().click();await wait(300)}
 const lines=await p.locator('#sheet .rlines li').count();is('a story opens as before, with no recording rows',lines>2&&await p.locator('#sheet .rlines .hm').count()===0);
 await act('read-aloud');await wait(200);is('switched on: one row a line',await p.locator('#sheet .rlines .hm').count()===lines);is('and the words are there to read',await p.locator('#sheet .rlines.heard').count()===0&&await p.locator('#sheet .rlines li .taps button').first().isVisible());is('the story fits',!(why=await fits()),why);await g.shot('phrases-aloud-'+name);
 const row=p.locator('#sheet .rlines .hm').nth(1);await act('read-play');await wait(250);await row.locator('[data-act=hm-rec]').click();await row.locator('[data-act=hm-stop]').filter({hasText:/^Stop$/}).waitFor();is('recording stops the reading',await ev(()=>!rc.on));
 await wait(700);await row.locator('[data-act=hm-stop]').click();await row.locator('[data-act=hm-both]').waitFor();is('recorded, with Play both, Just me and Again',await row.locator('button').count()===3);
 await act('read-play');await wait(300);is('reading drops the recording',await ev(()=>hm===null));await act('read-aloud');await wait(150);is('switched off: the rows go',await p.locator('#sheet .rlines .hm').count()===0);
 // the speaking tools and Today
 await ev(()=>{FEATS.find(f=>f.id==='heard').start()});await wait(250);is('Can it hear your Thai? has a page',await p.locator('#sheet #heard').count()===1&&!(why=await fits()),why);
 await p.evaluate(()=>{document.querySelector('#heard').value='ไก่ดีมาก'});if(await p.locator('#sheet [data-act=heard-check]').count()){await act('heard-check');await wait(250);is('it compares and answers',(await p.locator('#heardsay').innerText()).length>5)}
 await ev(()=>{closeSheet();FEATS.find(f=>f.id==='mirror').start()});await wait(300);is('See your tones opens',await p.locator('#sheet[open]').count()===1);await ev(()=>closeSheet());
 is('your own situation has a place on Today',await p.locator('main [data-act=feat][data-id=own], #app [data-act=feat][data-id=own], [data-act=feat][data-id=own]').count()>0);
 is('a device that can’t do it isn’t offered it',await ev(()=>{const f=FEATS.find(f=>f.id==='mirror'),a=f.able;f.able=()=>false;const r=featOf('mirror');f.able=a;return !r&&!!featOf('mirror')}));
}});
