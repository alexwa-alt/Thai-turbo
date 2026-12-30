// Your own situation: describe one, get a listening scene at levels 1 and 2 or a live chat above that, carry on later, change it, remove it.
const {run,seed}=require('./lib.js');
const REPLY=i=>{const s=typeof i==='string'?i:JSON.stringify(i);const L=(th,rom,en)=>({th,rom,en});
 if(/fire a gun/.test(s))return {no:'That isn’t something this game can help with.'};
 if(/nonsense please/.test(s))return {hear:[],say:[]};
 if(/Nobody will reply to them live/.test(s)){
  const good={who:'chaang',title:'A short haircut',you:'You’re having your hair cut.',goal:'Get it short, with no fringe.',check:'Look up the price before you go.',better:'',
   hear:[L('หน้าม้า','nâa-máa','fringe'),L('สั้น','sân','short'),L('สระ','sà','wash (hair)'),L('ร้อน','rórn','hot')],say:[L('เอา','ao','Yes, I want it'),L('ไม่เอา','mâi ao','No, I don’t want it'),L('พอแล้ว','poh láew','That’s enough')],
   turns:[{line:L('ตัดหน้าม้าไหมคะ','dtàd nâa-máa mái khá?','Shall I cut a fringe?'),again:L('เอาหน้าม้าไหม','ao nâa-máa mái?','Do you want a fringe?'),hear:0,want:'You don’t want a fringe.',say:1},
    {line:L('ตัดสั้นไหมคะ','dtàd sân mái khá?','Shall I cut it short?'),again:L('เอาสั้นๆ นะ','ao sân-sân ná?','Short, right?'),hear:1,want:'You do want it short.',say:0},
    {line:L('สระผมไหมคะ','sà phǒm mái khá?','Shall I wash your hair?'),again:L('ไม่มีคำ','mâi mee kam','The word isn’t in here'),hear:2,want:'You’d like a wash.',say:0},
    {line:L('บรรทัดนี้ยาวมากเกินไปนะคะ ร้อนไหม','ban-tád née yaao mâag goen bpai ná khá rórn mái dtoh-née khá?','Far too long'),hear:3,want:'Stop.',say:2},
    {line:L('น้ำร้อนไหมคะ','náam rórn mái khá?','Is the water hot?'),hear:3,want:'You’ve had enough hot water.',say:2}],end:'You leave with short hair and no fringe.'};
  if(/twice please/.test(s)&&!/breaks the rules/.test(s))return {...good,turns:good.turns.slice(3,4)};return good}
 if(/Turn their description into/.test(s))return {who:'chaang',better:/CHARACTER: saa/.test(s)?'chaang':'',title:'A short haircut',you:'You’re having your hair cut.',goal:'Get it short, with no fringe.',check:'',brief:'They want it short at the sides and no fringe.',open:L('ตัดทรงไหนดีคะ','dtàd song nǎi dee khá?','What style would you like?'),idea:'Say you want it short.',words:[L('สั้น','sân','short'),L('หน้าม้า','nâa-máa','fringe'),L('ด้านข้าง','dâan kâang','the sides')]};
 if(/just finished this role-play/.test(s))return {outcome:'You got the haircut.',fixes:[],words:[]}
 return {th:'ได้ค่ะ',rom:'dâai khâ',en:'Sure',used:['san','o0','o1','o2'],translated:false,done:false}};
run(async({open,ok})=>{let g,p;const who='A haircut. Short at the sides and no fringe.',S=lv=>({sp:lv,lvl:['','new','new','some','good','good'][lv]});
 const src=String(REPLY).replace(/chaang/g,'WHO'),mk=async(lv,o={})=>{g=await open({state:seed({set:S(lv),...o.seed}),reply:src.replace(/WHO/g,o.who),...o});p=g.p};
 const barber=await (async()=>{g=await open({});return g.ev(()=>Object.keys(PEOPLE).find(k=>/hair/i.test(PEOPLE[k].role))||Object.keys(PEOPLE)[1])})();console.log('hair:',barber);
 const make=async(t=who)=>{await p.fill('#ownask',t);await g.act('own-make');await p.waitForTimeout(200)};
 for(const [lv,phone,dark] of [[1,true,false],[2,false,true]]){await mk(lv,{who:barber,phone,dark});const T='L'+lv+' ';
  await g.ev(()=>ownStart());await g.shot('own-form'+lv);await p.click('[data-act=own-make]');ok(T+'asks for a description first',/Write a sentence/.test(await g.text()));
  await make();let t=await g.text();ok(T+'card shows the words and answers',/Listen for these/.test(t)&&/nâa-máa/.test(t)&&/mâi ao/.test(t)&&/Before you go/.test(t));ok(T+'new Thai is marked as not checked',await p.locator('#sheet .unchk').count()>=2);await g.shot('own-card'+lv);
  ok(T+'the line that was too long is gone',await g.ev(()=>ownAll()[0].turns.length)===4);ok(T+'a second wording without its word is gone',!(await g.ev(()=>ownAll()[0].turns[2].again)));
  const before=await g.ev(()=>JSON.stringify([S.talks,S.q,S.st]));await g.act('own-warm');await g.drill([0]);await g.act('own-play');ok(T+'six lines to catch',/1 of 6/.test(await g.text()));ok(T+'the line is hidden until you catch the word',!/dtàd/.test(await g.text()));await g.shot('own-hear'+lv);
  for(let i=0;i<6;i++){const said=await p.evaluate(()=>window.T.said.length);if(i===0){await p.waitForTimeout(350);await p.locator('[data-act=own-heard][data-ok="0"]').first().click();ok(T+'a wrong word says so, and plays it again',/Listen again/.test(await g.text())&&await p.evaluate(()=>window.T.said.length)>said)}
   await p.waitForTimeout(350);await p.click('[data-act=own-heard][data-ok="1"]');if(i===0)await g.shot('own-say'+lv);
   if(lv===2&&i<2){ok(T+'has a box to answer in',await p.locator('#ownline').count()===1);await p.fill('#ownline',i?'yàak dâai sân':'mai ao khrab');await p.press('#ownline','Enter');ok(T+(i?'another answer isn’t called wrong':'the right word is recognised without tones'),(i?/may work too/:/That’s it/).test(await g.text()))}
   else{if(lv===2)await g.act('own-help');await p.waitForTimeout(350);await p.click('[data-act=own-pick][data-ok="1"]')}
   if(i===3)await g.shot('own-two'+lv);await g.act('own-next')}
  t=await g.text();ok(T+'finishes with a score, coins and the words',/5 of 6/.test(t)&&/coins/.test(t)&&/Keep these/.test(t),t.slice(0,80));await g.shot('own-end'+lv);
  ok(T+'stories and other chats are untouched',await g.ev(()=>JSON.stringify([S.talks,S.q,S.st]))===before);ok(T+'counted as practised',await g.ev(()=>ownAll()[0].n)===1);
  await p.locator('[data-act=own-plant]').first().click();ok(T+'a word can be added',await g.ev(()=>Object.values(S.mine).length)===1,await g.ev(()=>JSON.stringify(S.mine)));ok(T+'fits the screen',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1))}
 // asks again once when the scene breaks the rules, then gives up kindly
 await g.ev(()=>ownForm({}));await make('twice please, a haircut');ok('a poor scene is asked for again',await g.ev(()=>ownAll().length)===2);
 await g.ev(()=>ownForm({}));await make('nonsense please and thanks');ok('one that never works keeps what you wrote',/didn’t turn into a scene/.test(await g.text())&&/nonsense/.test(await p.inputValue('#ownask')));
 await make('I want to fire a gun');ok('something it can’t help with',/isn’t something/.test(await g.text())&&await g.ev(()=>ownAll().length)===2);
 // the opposite of the answer isn't praised
 await g.ev(()=>{setS('sp',2);ownPlay(ownAll()[0].id);os.i=1;ownTurn();os.at='say';ownPaint()});for(const [v,yes] of [['mâi ao',0],['ไม่เอา',0],['ao khráb',1],['เอาครับ',1]]){await p.fill('#ownline',v);await g.act('own-answer');ok('“'+v+'” for “ao”',/That’s it/.test(await g.text())===!!yes);await g.ev(()=>{os.at='say';ownPaint()})}
 // a voice that fails on the first line: the line appears
 await g.ev(()=>{tts={speak:async()=>{throw {code:'x'}},stop:async()=>{}};audioFailed=false;ownPlay(ownAll()[0].id)});await p.waitForTimeout(150);ok('the line appears when the voice fails',/dtàd/.test(await g.text()));
 await g.ev(()=>{audioFailed=false;ownWarm(ownAll()[0].id)});await p.waitForTimeout(150);ok('and so does the word in the warm-up',await p.locator('#sheet .card .ez-w').count()===1);
 // things that happen while Claude is still writing
 const slow=()=>g.ev(()=>{self.go=null;self.old=self.old||sample;sample={json:async(...a)=>{await new Promise((ok,no)=>self.go=e=>e?no({code:'x'}):ok());return old.json(...a)}}}),let2=e=>g.ev(e=>{const f=self.go;self.go=null;sample=old;f(e)},e||0).then(()=>p.waitForTimeout(200));
 await slow();await g.ev(()=>{const t=ownAll()[0];self.gone=t.id;ownMake({id:t.id,who:t.who,ask:t.ask});ownDrop(t.id)});await let2();ok('a scene removed meanwhile stays removed',await g.ev(()=>!ownTalk(gone)&&!S.x['own.'+gone].ask));
 await slow();await g.ev(()=>{ownMake({who:'',ask:'A haircut that got lost'});closeSheet()});await let2(1);await g.ev(()=>ownStart());await g.act('own-new');ok('what you wrote is kept if it failed after you left',/got lost/.test(await p.inputValue('#ownask')));
 // removed on one device, practised later on another
 ok('removal wins across devices',await g.ev(()=>{const a=blank(),b=blank();a.x['own.a']={gone:1,ask:'',t:5};b.x['own.a']={who:'maa',ask:'secret',n:2,t:9};const m=merge(a,b).x['own.a'],n=merge(b,a).x['own.a'];return m.gone===1&&!m.ask&&n.gone===1&&!n.ask}));
 // no sound: the line is shown
 await g.ev(()=>{audioFailed=true;ownPlay(ownAll()[0].id)});ok('with no sound the line is shown',/dtàd nâa-máa|ao/.test(await g.text()));
 for(const [lv,phone] of [[3,true],[5,false]]){await mk(lv,{who:barber,phone});const T='L'+lv+' ';
  await g.ev(w=>{travel(PEOPLE[w].place);talkMenu(w)},barber);ok(T+'offered beside the other conversations',/Your own situation/.test(await g.text()));await g.act('own-with');ok(T+'with that person chosen',await p.inputValue('#ownwho')===barber);
  await make();let t=await g.text();ok(T+'card',/These will help/.test(t)&&/nâa-máa/.test(t)&&/Start the conversation/.test(t));await g.shot('own-card'+lv);const id=await g.ev(()=>ownAll()[0].id);
  // an unfinished chat with the same person from the game stays where it was
  const other=await g.ev(w=>TALKS.find(t=>t.who===w&&openTalk(t)).id,barber);await g.ev(o=>{startTalk(o,1);chat.msgs.push({who:'me',text:'dee'});keepChat(chat)},other);
  await g.ev(i=>ownCard(i),id);await g.act('talk-now');ok(T+'your part is on screen',/You’re having your hair cut/.test(await g.text()));await p.fill('#line','ao dâan kâang sân khráb');await g.act('send');await p.waitForTimeout(250);
  const pr=await p.evaluate(()=>JSON.stringify(window.T.prompts.at(-1)));ok(T+'Claude is given the scene',/no fringe/.test(pr)&&/ด้านข้าง/.test(pr));ok(T+'your word counts as used',/You used sân/.test(await g.text())&&/You used dâan kâang/.test(await g.text())&&await p.locator('.chips .yes').count()===2);await g.shot('own-chat'+lv);
  await g.act('close');ok(T+'both unfinished chats are kept',await g.ev(([a,b])=>!!keptChat(a)&&!!keptChat(b),[id,other]));
  await p.reload();await p.waitForFunction(()=>self.MORE);await g.ev(i=>ownCard(i),id);await g.act('talk-on');ok(T+'carries on after a reload',/kâang sân/.test(await g.text()));
  if(lv===3){await g.ev(i=>{self.bak=S.x['own.'+i];S.x['own.'+i]={...bak,open:null,words:'',turns:[]};if(!talkOf(i).words.length)throw 0;S.x['own.'+i]={gone:1,t:now()}},id);await p.fill('#line','dee khráb');await g.act('send');await p.waitForTimeout(250);ok(T+'a chat can go on if it was removed elsewhere',/dee khráb/.test(await g.text())&&await p.locator('#line').isEnabled());ok(T+'but it isn’t listed',await g.ev(()=>ownAll().length)===0);await g.ev(i=>{S.x['own.'+i]=bak;save()},id)}
  const before=await g.ev(()=>JSON.stringify([S.talks,S.q,S.st]));await g.act('debrief');await p.waitForTimeout(250);ok(T+'feedback',/You got the haircut/.test(await g.text()));ok(T+'no story step or other chat is ticked off',await g.ev(()=>JSON.stringify([S.talks,S.q,S.st]))===before);
  ok(T+'only its own unfinished chat is cleared',await g.ev(([a,b])=>!keptChat(a)&&!!keptChat(b),[id,other]));
  await g.ev(()=>{setS('sp',1);setS('lvl','new')});await g.ev(i=>ownCard(i),id);ok(T+'offers to fit a new level',/different speaking level/.test(await g.text()));await g.act('own-fit');await p.waitForTimeout(200);ok(T+'and does',await g.ev(i=>ownTalk(i).turns.length===4&&ownTalk(i).n===1,id));
  await g.ev(()=>{setS('sp',4);setS('lvl','good')});await g.ev(i=>{const t=ownTalk(i);return ownMake({id:i,who:t.who,ask:t.ask})},id);await g.ev(i=>{startTalk(i,1);const t=ownTalk(i);ownMake({id:i,who:t.who,ask:t.ask});startTalk(i,1)},id);await p.waitForTimeout(250);ok(T+'a chat open when its scene changes gives way to the new card',/These will help/.test(await g.text()));
  await g.act('own-edit');ok(T+'can be changed',/no fringe/.test(await p.inputValue('#ownask')));await g.ev(i=>{S.fixes.zz={id:'zz',said:'lorazepam nòi',th:'ขอยาลับ',rom:'x',en:'secret pills',why:'w',own:i,t:1};S.tutor.zz={th:'ขอยาลับ',rom:'x',en:'secret pills',said:'',t:1};S.tutor.keep={th:'อื่น',rom:'x',en:'other',said:'',t:1};S.x['tutor.q.zz']={said:'lorazepam',th:'ขอยาลับ',t:1};S.x['own.'+i].ask+=' & "that"';save()},id);ok(T+'it isn’t on the page your tutor sees',await g.ev(()=>{S.mine.zz={th:'ยาคำลับ',rom:'x',en:'x',own:'own',t:1};const m=ttLines();delete S.mine.zz;return m.size>100&&!m.has('ขอยาลับ')&&!m.has('ยาคำลับ')}));
  await g.ev(()=>backup());await p.waitForTimeout(200);const code=await p.inputValue('#code');await p.fill('#paste',code);await g.ev(()=>backupAdd());ok(T+'a backup code with it in still works',/combined/.test(await p.innerText('#tmsg')));
  await g.ev(i=>ownCard(i),id);await g.act('own-drop');ok(T+'removing asks first',await g.ev(()=>ownAll().length)===1);await g.act('own-drop');ok(T+'corrections and tutor questions from it go too',await g.ev(()=>!/lorazepam|secret|ขอยาลับ/.test(JSON.stringify(S))&&S.tutor.keep.en==='other'));ok(T+'and clears what you wrote',!/no fringe/.test(JSON.stringify((await g.st()).x))&&await g.ev(()=>ownAll().length)===0)}
 // don't save this one: nothing of it reaches saved progress, the browser, a report or the tutor, at either kind of level
 for(const lv of [2,4]){await mk(lv,{who:barber,phone:true});const T='private L'+lv+' ',dump=()=>g.ev(()=>JSON.stringify(S)+Object.values({...localStorage}).join(' ')),SEC=/lorazepam|A short haircut|นหน้าม้าไหม|ด้านข้าง|no fringe/;
  await g.ev(()=>ownForm({}));ok(T+'says why you might',/asking for medicine/.test(await g.text()));await p.locator('#ownpriv').scrollIntoViewIfNeeded();await p.check('#ownpriv');await g.shot('own-priv'+lv);await make('Ask for lorazepam');ok(T+'card says it isn’t saved',/Not being saved/.test(await g.text()));ok(T+'no buttons that save a line',await p.locator('#sheet [data-act=flag]:visible,#sheet [data-act=own-plant]:visible').count()===0);
  const id=await g.ev(()=>ownAll()[0].id);
  if(lv===2){await g.ev(i=>{ownPlay(i);os.right=1;os.miss=[os.t.hear[0]];ownEnd()},id);ok(T+'coins still count',/coins/.test(await g.text()))}
  else{await g.act('talk-now');await p.fill('#line','lorazepam dâan kâang');await g.act('send');await p.waitForTimeout(250);await g.ev(()=>addTutor({th:'ด้านข้าง',rom:'x',en:'x'}));await g.act('close');ok(T+'can carry on while the game is open',await g.ev(i=>!!keptChat(i),id));ok(T+'an unfinished chat isn’t kept in the browser',!SEC.test(await dump()));
   await g.ev(i=>{carryOn(i);const real=sample;sample={json:async(...a)=>({...await real.json(...a),fixes:[{said:'lorazepam',th:'ขอด้านข้าง',rom:'kǒh',en:'x',why:'no fringe'}],notes:[{kind:'word',about:'no fringe',said:'lorazepam',th:'ด้านข้าง',en:'x'}]})};return debrief()},id);await p.waitForTimeout(200);ok(T+'feedback is shown',/Say it more naturally/.test(await g.text()));ok(T+'and doesn’t claim to come back',!/will come back/.test(await g.text()))}
  ok(T+'nothing of it is saved anywhere',!SEC.test(await dump()),(await dump()).match(SEC)?.[0]);ok(T+'not in the teacher’s notes',await g.ev(()=>repLog().length)===0);
  await g.ev(i=>ownCard(i),id);await g.act('own-edit');ok(T+'the box stays ticked',await p.isChecked('#ownpriv'));await p.uncheck('#ownpriv');await g.act('own-make');await p.waitForTimeout(200);ok(T+'unticking saves it',await g.ev(()=>ownKept().length===1&&!ownSecret));
  await g.act('own-edit');await p.check('#ownpriv');await g.act('own-make');await p.waitForTimeout(200);ok(T+'ticking it later wipes the saved one',!SEC.test(await dump())&&await g.ev(()=>ownKept().length===0&&!!ownSecret));
  await p.reload();await p.waitForFunction(()=>self.MORE);ok(T+'gone after a reload',await g.ev(()=>ownAll().length)===0)}
 await mk(4,{who:barber});
 // a better person for it
 await g.ev(()=>{setS('sp',4);setS('lvl','good')});await g.ev(()=>ownForm({who:'saa'}));{await make();ok('suggests somebody better',/may suit this better/.test(await g.text()));await g.act('own-swap');await p.waitForTimeout(200);ok('and changes to them',await g.ev(()=>ownAll()[0].who)===barber)}
 // no Claude
 await g.ev(()=>{sample=null;ownForm({})});ok('says so when Claude isn’t there',/isn’t connected/.test(await g.text()));
});
