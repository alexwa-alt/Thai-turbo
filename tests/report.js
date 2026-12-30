// Report for your teacher: notes kept after every chat, grouped by Claude, counted by the game, read through and copied. In Thai unless you ask for both.
const {run,seed}=require('./lib.js');
const REPLY=i=>{const s=Array.isArray(i)?i.map(m=>m.content).join('\n'):typeof i==='string'?i:JSON.stringify(i);
 if(/just finished this role-play/.test(s))return {outcome:'Fine.',fixes:[{said:'phom gin kaao',th:'ผมทานข้าว',rom:'phǒm taan kâaw',en:'I eat',why:'More polite.'}],words:[],good:'Asks prices well',notes:[
  {kind:'missing',about:'Leaves out แล้ว for things already done',said:'phom gin kaao',th:'ผมกินข้าวแล้ว',en:'I’ve eaten'},
  {kind:'word',about:'Never said this',said:'something never said',th:'ไม่เคยพูด',en:'x'},{kind:'word',about:'No Thai here',said:'phom gin kaao',th:'gin',en:'x'}]};
 if(/told|telling a short true/.test(s)&&/speech recognition wrote/.test(s))return {heard:'ok',fixes:[{said:'bpai talàad',th:'ไปที่ตลาด',rom:'bpai têe dtà-làad',en:'go to the market',why:'Needs a small word for the place'}]};
 if(/writing part of a short report/.test(s)){const rows=s.split('\n').filter(l=>/^\{"id"/.test(l)).map(l=>JSON.parse(l)),laew=rows.filter(r=>/แล้ว/.test(r.about)).map(r=>r.id),rest=rows.filter(r=>!/แล้ว/.test(r.about)).map(r=>r.id),again=/HABITS IN THE LAST/.test(s);
  const bad=self.badOnce&&!/breaks the rules/.test(s)||self.badAlways,H=(ids,th,en,b)=>({ids,th,en,tryTh:'ถามว่าวันนี้ทำอะไรไปแล้วบ้าง',tryEn:'Ask what they’ve done today',example:ids[0],saidTh:bad?'phom gin kaao':'ผมกินข้าว',before:b});
  return {habits:[...rest.map(r=>H([r],'ใช้คำผิด','Uses the wrong word',-1)),...laew.length?[H([...laew,999],'ไม่ใช้คำว่า “แล้ว” เมื่อพูดถึงสิ่งที่ทำเสร็จแล้ว','Leaves out láew for things already done',again?0:-1)]:[]],good:{th:'ถามราคาได้ดี',en:'Asks prices well'}}}};
run(async({open,ok})=>{for(const phone of [true,false]){const T=phone?'phone: ':'laptop: ';const g=await open({phone,dark:!phone,reply:REPLY,permissions:['clipboard-read','clipboard-write'],state:seed({words:['maa','bpai','dee'],set:{sp:4,lvl:'good'}})}),{p}=g,wait=()=>p.waitForTimeout(200);
 await g.ev(()=>{S.set.tapped=1;for(const id of ['maa','bpai'])delete S.cards[id+'.hear'].x;repOpen()});ok(T+'nothing to report at first',/nothing to report yet/.test(await g.text()));
 // a correction from before there were notes, and one you said wasn't needed
 await g.ev(()=>{const t=now()-9*DAY;S.fixes.f1={id:'f1',said:'yaag gin',th:'อยากกินข้าว',rom:'yàag gin kâaw',en:'I want to eat',why:'Say what you want to eat',t};S.fixes.f2={id:'f2',said:'wrong one',th:'ไม่ต้องแก้',rom:'x',en:'x',why:'x',gone:1,t};S.cards['maa.hear'].lapses=3;S.cards['maa.hear'].last_review=now();save()});
 // three chats: one in the story, one in a side quest, one of your own
 await g.ev(()=>{S.x['own.ownt']={who:'saa',ask:'x',made:1,n:0,title:'My own',you:'You’re here.',goal:'Eat.',check:'',brief:'b',open:{th:'ค่ะ',rom:'khâ',en:'Yes'},idea:'i',words:['dee'],own:{},t:1}});
 const ids=await g.ev(()=>[TALKS.find(t=>t.story).id,TALKS.find(t=>!t.story).id,'ownt']);
 for(const id of ids){await g.ev(i=>{startTalk(i,1);chat.msgs.push({who:'me',text:'Phǒm gin kâao!'});return debrief()},id);await wait()}
 ok(T+'each chat left one good note, and none that weren’t said',await g.ev(()=>repLog().length===3&&repLog().every(r=>r.n.length===1&&/แล้ว/.test(r.n[0].about))),await g.ev(()=>JSON.stringify(repLog().map(r=>r.n.length))));
 ok(T+'Claude is asked to reuse the wording',await p.evaluate(()=>/copy that wording exactly: \[\\?"Leaves out/.test(window.T.prompts.filter(x=>/role-play/.test(x)).at(-1))));
 ok(T+'the feedback on screen is unchanged',await g.ev(()=>{S.x['rep.log'].l.length;return true})&&/Say it more naturally/.test(await g.text()));
 await g.act('close');await p.click('header [data-act=menu]');await g.shot('rep-menu'+(phone?1:0));await p.click('#body [data-act=rep-open]');await g.shot('rep-open'+(phone?1:0));
 // a reply with romanised Thai in it is asked for again
 await g.ev(()=>{self.badOnce=1});await g.act('rep-make');await wait();let t=await g.text(),txt=await p.inputValue('#reptext');await g.shot('rep-show'+(phone?1:0));await p.evaluate(()=>document.querySelector('#reptext').scrollIntoView());await g.shot('rep-text'+(phone?1:0));
 ok(T+'counted across the three chats',/3 times in 3 chats/.test(t)&&/พบ 3 ครั้ง ใน 3 บทสนทนา/.test(txt),txt.slice(0,400));ok(T+'one-offs are kept apart',/Also came up/.test(t)&&/เรื่องอื่นที่พบ/.test(txt));ok(T+'the forgotten word is there',/คำที่ยังจำไม่ค่อยได้/.test(txt)&&txt.includes(await g.ev(()=>BY.maa.th)));
 ok(T+'the older chat counts, and the correction you turned down doesn’t',/^.*จากการสนทนา 4 ครั้ง/m.test(txt)&&!/ไม่ต้องแก้/.test(txt));ok(T+'all in Thai, with nothing romanised',!/[à-ǿ]/i.test(txt)&&!/[a-z]{3}/i.test(txt.replace('Claude','')),txt.match(/[a-z]{3}\w*/ig)?.join());ok(T+'and says what it can’t judge',/หมายเหตุ/.test(txt));
 console.log(phone?txt:'');
 await p.click('[data-act=rep-lang][data-v="1"]');txt=await p.inputValue('#reptext');ok(T+'both languages when asked',/Leaves out láew/.test(txt)&&/ไม่ใช้คำว่า/.test(txt));await p.click('[data-act=rep-lang][data-v=""]');
 await p.click('[data-act=rep-off][data-k=h0]');txt=await p.inputValue('#reptext');ok(T+'a line can be left out',!/ไม่ใช้คำว่า/.test(txt)&&/Put it back/.test(await g.text()));await p.click('[data-act=rep-off][data-k=h0]');ok(T+'and put back',/ไม่ใช้คำว่า/.test(await p.inputValue('#reptext')));
 await g.act('rep-copy');ok(T+'copied',await p.evaluate(()=>navigator.clipboard.readText())===await p.inputValue('#reptext'));ok(T+'fits',await p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1));
 await g.ev(()=>repOpen());ok(T+'with nothing new it opens the last one',/What your teacher will get/.test(await g.text()));
 // the next report covers only what's new
 await g.ev(i=>{startTalk(i,1);chat.msgs.push({who:'me',text:'phom gin kaao'});return debrief()},ids[1]);await wait();await g.ev(()=>repOpen());ok(T+'counts new chats',/practised 1 conversation since/.test(await g.text()));await g.act('rep-make');await wait();txt=await p.inputValue('#reptext');ok(T+'the next one is about new chats',/จากการสนทนา 1 ครั้ง/.test(txt)&&/รายงานฉบับก่อน|เรื่องอื่นที่พบ/.test(txt));
 // it never comes out right: nothing is lost
 await g.ev(()=>{self.badAlways=1;return repMake(1)});ok(T+'a bad reply says so and keeps the last report',/didn’t come out right/.test(await g.text())&&await g.ev(()=>keep('rep.last').chats)===1);await g.ev(()=>{self.badAlways=0});
 await g.ev(()=>{const f=repMake(1);closeSheet();return f});await wait();ok(T+'ready after you left',await g.ev(()=>keep('rep.last').chats)===5);
 // a chat from another device that arrives late is still new; a line left out doesn't come back as "not this time"; an English word costs one habit at most
 await g.ev(()=>{S.x['rep.log'].l.push({k:'late',w:now()-20*DAY,id:'x',n:[{kind:'word',about:'Late one',said:'water',th:'น้ำ',en:'water'}]})});ok(T+'a late chat still counts',await g.ev(()=>repNew())===1);
 ok(T+'left-out habits aren’t brought up again',await g.ev(async()=>{setKeep('rep.last',{off:['h0']});await repMake();return !keep('rep.last').better.length}));
 ok(T+'one bad habit doesn’t lose the report',await g.ev(()=>{const l=[{said:'water',th:'น้ำ',en:'w',about:'a',c:0},{said:'ไป',th:'ไปแล้ว',en:'w',about:'b',c:0}],h=(i,s)=>({ids:[i],th:'ไทย',en:'e',tryTh:'ไทย',tryEn:'t',example:i,saidTh:s,before:0}),r={habits:[h(0,'water'),h(1,'ไป')]};const a=repRead(r,l),b=repRead(r,l,0,1);return a.bad.length>0&&!b.bad.length&&b.once.length===1&&!b.once[0].again}));
 ok(T+'a listening scene isn’t counted as a chat',await g.ev(async()=>{repAdd({id:'x',listen:1,n:[]});await repMake();return keep('rep.last').chats===0&&!keep('rep.last').better.length}));
 // removing your own situation takes its quotes away; Tell it again leaves notes; switched off, nothing is kept
 await g.ev(()=>ownDrop('ownt'));ok(T+'its notes go with it',await g.ev(()=>!repLog().find(r=>r.id==='ownt').n.length&&!/Phǒm gin kâao!/.test(JSON.stringify(keep('rep.last').habits))));
 ok(T+'two devices keep each other’s notes',await g.ev(()=>{const a=blank(),b=blank();a.x['rep.log']={l:[{k:'1',w:1,n:[]}],t:1};b.x['rep.log']={l:[{k:'2',w:2,n:[]}],t:2};return merge(a,b).x['rep.log'].l.length})===2);
 await g.ev(()=>{setS('off_report',1);repAdd({id:'offx',n:[]})});ok(T+'switched off, nothing is kept or asked for',await g.ev(()=>!repLog().some(r=>r.id==='offx')&&repAsk()===''));}});
