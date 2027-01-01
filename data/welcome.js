// CONTENT ONLY. The first few minutes for somebody new: a short conversation about what they want Thai for, held by answering questions (src/59-welcome.js).
// build.sh puts this file in app.js, not more.js, so that a new player never waits for it.
// The rule here: the other person asks, and there are two answers to choose from. Nobody has to put a sentence together, and no turn brings more than two new words.
// In a tip, *stars* mark the Thai.
{const YES=L('ครับ','khráb','Yes, please.'),NO=L('ไม่ครับ','mâi khráb','No, thanks.'),
 yes={...YES,en:'yes, and a polite ending'},no={...NO,en:'no',id:['mai']},thanks={...L('ขอบคุณครับ','kòhb-khun khráb','Thank you.')};
 const MAI='*mái?* at the end makes it a yes or no question.',RUE='*rǔe* means “or”, so the answer is the word before it or the word after it.';
// offers: things offered one at a time until you say yes. All borrowed, or nearly the same in English.
// turns: the questions. k: what it settles. two: [the answer, what it settles it as, what to notice, what it means if your friend wanted the other]
// words: what they can now understand and say. id: the same words in the game, which then come back for review
self.WELCOME={needs:{
 food:{name:'Food and drink',talk:'coffee',next:['cafe','food','super']},
 around:{name:'Getting around',talk:'ride',next:['taxi','bts','condo']},
 people:{name:'Meeting people',talk:'chat',next:['salon','food','cafe']},
 living:{name:'Living here',talk:'shop',next:['super','condo','pharm']},
 any:{name:'Not sure yet',talk:'coffee',next:['cafe','taxi','super']}},
talks:{
coffee:{title:'Order a coffee',page:'Order a coffee in Thai',friend:'And one for a friend',again:'Order another coffee',who:'beem',place:'cafe',end:'You’ve just ordered in Thai.',
 other:'He’s offering you something else.',all:'That’s all he makes. Which will it be?',allTip:'The name and khráb. That’s a whole order.',
 want:w=>`${w.hot?'a hot':'an iced'} coffee, ${w.sweet?'sweet':'not sweet'}, ${w.cake?'with':'without'} cake`,lead:w=>`Now one for your friend: <b>${w}</b>.`,miss:(got,w)=>`That gets you ${got}. Your friend wants ${w}.`,
 offers:[{id:'coffee',ask:L('กาแฟไหมครับ','gaa-fae mái khráb?','Coffee?'),me:L('กาแฟครับ','gaa-fae khráb','Coffee, please.')},
  {id:'tea',ask:L('ชาไหมครับ','chaa mái khráb?','Tea?'),me:L('ชาครับ','chaa khráb','Tea, please.')},
  {id:'cocoa',ask:L('โกโก้ไหมครับ','goh-gôh mái khráb?','Cocoa?'),me:L('โกโก้ครับ','goh-gôh khráb','Cocoa, please.')}],
 turns:[
  {k:'offer',tip:MAI,two:[[YES,1,'A single khráb is enough for yes. It’s the polite word too.'],[NO,0,'*mâi* means no, and khráb keeps it polite.','no coffee']]},
  {k:'hot',ask:L('ร้อนหรือเย็นครับ','róhn rǔe yen khráb?','Hot or iced?'),tip:RUE,two:[[L('ร้อนครับ','róhn khráb','Hot, please.'),1,'*róhn* means hot.','a hot one'],[L('เย็นครับ','yen khráb','Iced, please.'),0,'*yen* means cold, or iced.','an iced one']]},
  {k:'sweet',ask:L('หวานไหมครับ','wǎan mái khráb?','Sweet?'),tip:'*wǎan* means sweet. There’s *mái?* again, so it’s yes or no.',two:[[YES,1,'Yes again, with the same word.','a sweet one'],[NO,0,'No again, with the same words.','one with no sugar']]},
  {k:'cake',ask:L('เค้กไหมครับ','kég mái khráb?','Cake?'),tip:'You can probably guess this one.',two:[[YES,1,'You’re getting the hang of this.','cake as well'],[NO,0,'A polite no is all it takes.','no cake']]}],
 done:L('ได้ครับ รอสักครู่นะครับ','dâai khráb. roh sàg-krûu ná khráb','Sure. It won’t be long.'),thanks,
 words:[yes,no,{...L('ร้อน','róhn','hot'),id:['c_hot']},{...L('เย็น','yen','cold, iced'),id:['c_coolevening']},{...L('หวาน','wǎan','sweet'),id:['c_sweet']},{...thanks,en:'thank you'}]},

ride:{title:'Take a taxi',page:'Take a taxi in Thai',friend:'And a trip for a friend',again:'Take another trip',who:'chai',place:'taxi',end:'You’ve just directed a driver in Thai.',
 other:'You wait, and something else comes along.',all:'Nothing else is coming. Which will it be?',allTip:'The name and khráb. That’s all you need to say.',
 want:()=>'to get to the flag',lead:()=>'Now get your friend to the <b>flag</b>. Follow the dots.',miss:got=>`That means “${got}”. Follow the dots to the flag.`,
 offers:[{id:'taxi',ask:L('แท็กซี่ไหมครับ','tág-sêe mái khráb?','Taxi?'),me:L('แท็กซี่ครับ','tág-sêe khráb','The taxi, please.')},
  {id:'tuk-tuk',ask:L('ตุ๊กตุ๊กไหมครับ','dtúg-dtúg mái khráb?','Tuk-tuk?'),me:L('ตุ๊กตุ๊กครับ','dtúg-dtúg khráb','The tuk-tuk, please.')},
  {id:'motorbike',ask:L('มอเตอร์ไซค์ไหมครับ','moh-dtoe-sai mái khráb?','Motorbike?'),me:L('มอเตอร์ไซค์ครับ','moh-dtoe-sai khráb','The motorbike, please.')}],
 turns:[
  {k:'offer',tip:MAI,two:[[YES,1,'A single khráb is enough for yes. It’s the polite word too.'],[NO,0,'*mâi* means no, and khráb keeps it polite.','no taxi']]},
  {k:'on',ask:L('ตรงไปไหมครับ','dtrong-bpai mái khráb?','Straight on?'),tip:'*dtrong-bpai* means straight on. If you say no, he’ll turn here.',two:[[YES,1,'Yes again, with the same word.','yes, straight on'],[NO,0,'No again, so he turns here.','no, turn here']]},
  {k:'left',ask:L('ซ้ายหรือขวาครับ','sáai rǔe kwǎa khráb?','Left or right?'),tip:RUE,two:[[L('ซ้ายครับ','sáai khráb','Left, please.'),1,'*sáai* means left.','left'],[L('ขวาครับ','kwǎa khráb','Right, please.'),0,'*kwǎa* means right.','right']]},
  {k:'stop',ask:L('จอดตรงนี้ไหมครับ','jòhd dtrong-née mái khráb?','Stop here?'),tip:'*jòhd* is stop, for a car, and *dtrong-née* is right here.',two:[[YES,1,'You’ll use this on every taxi ride.','yes, stop here'],[NO,0,'He’ll go a little further.','no, a bit further']]}],
 done:L('ถึงแล้วครับ','tǔeng láew khráb','Here we are.'),thanks,
 words:[yes,no,{...L('ซ้าย','sáai','left'),id:['c_left']},{...L('ขวา','kwǎa','right'),id:['c_right']},{...L('ตรงไป','dtrong-bpai','straight on'),id:['dtrongbpai']},{...L('จอดตรงนี้ครับ','jòhd dtrong-née khráb','stop here, please'),id:['johd','c_here']},{...thanks,en:'thank you'}]},

chat:{title:'Meet somebody new',page:'Meet somebody in Thai',friend:'Now answer for a friend',again:'Have the chat again',who:'nog',place:'salon',end:'You’ve just had a chat in Thai.',
 want:w=>`${w.well?'well':'tired'}, here ${w.fun?'on holiday':'for work'}, ${w.like?'likes':'doesn’t like'} coffee, speaks ${w.can?'a little':'no'} Thai`,lead:w=>`Now answer for your friend: <b>${w}</b>.`,miss:(got,w)=>`That means “${got}”. Your friend is ${w}.`,
 turns:[
  {k:'well',ask:L('สวัสดีค่ะ สบายดีไหมคะ','sà-wàd-dee khâ. sà-baai-dee mái khá?','Hello. Are you well?'),tip:'*sà-wàd-dee* is hello. *sà-baai-dee* is well, and it’s the answer too.',two:[[L('สบายดีครับ','sà-baai-dee khráb','I’m well.'),1,'You say yes by giving the word back. khráb keeps it polite.','I’m well'],[L('เหนื่อยครับ','nùeay khráb','I’m tired.'),0,'*nùeay* means tired, and khráb keeps it polite.','I’m tired']]},
  {k:'fun',ask:L('มาเที่ยวหรือมาทำงานคะ','maa tîaw rǔe maa tam-ngaan khá?','Are you here on holiday or for work?'),tip:RUE,two:[[L('มาเที่ยวครับ','maa tîaw khráb','On holiday.'),1,'*tîaw* is going somewhere for fun. Thais ask this a lot.','I’m on holiday'],[L('มาทำงานครับ','maa tam-ngaan khráb','For work.'),0,'*tam-ngaan* means work.','I’m here for work']]},
  {k:'like',ask:L('ชอบกาแฟไหมคะ','chôhb gaa-fae mái khá?','Do you like coffee?'),tip:'*chôhb* means like. *mái?* at the end makes it a yes or no question.',two:[[L('ชอบครับ','chôhb khráb','I do.'),1,'Give the word back for yes.','I like it'],[L('ไม่ชอบครับ','mâi chôhb khráb','I don’t.'),0,'*mâi* in front of it makes it no.','I don’t like it']]},
  {k:'can',ask:L('พูดไทยได้ไหมคะ','pûud tai dâai mái khá?','Can you speak Thai?'),tip:'*pûud tai* is speak Thai, and *dâai* means can.',two:[[L('ได้นิดหน่อยครับ','dâai níd-nòi khráb','A little.'),1,'*níd-nòi* means a little. It’s true now.','I can, a little'],[L('ไม่ได้ครับ','mâi dâai khráb','I can’t.'),0,'*mâi* again. You’ve just said it in Thai, though.','I can’t']]}],
 done:L('พูดไทยเก่งนะคะ','pûud tai gèng ná khá','Your Thai is good.'),thanks,
 words:[{...L('สวัสดีครับ','sà-wàd-dee khráb','hello')},{...L('สบายดีครับ','sà-baai-dee khráb','I’m well'),id:['c_well']},{...L('มาเที่ยว','maa tîaw','here on holiday'),id:['c_gooutfun']},{...L('มาทำงาน','maa tam-ngaan','here for work'),id:['c_towork']},{...L('ชอบ','chôhb','like'),id:['c_chohb']},{...L('ไม่ชอบ','mâi chôhb','don’t like'),id:['mai']},{...L('ได้นิดหน่อย','dâai níd-nòi','I can, a little'),id:['c_dai','c_nidnoi']},{...thanks,en:'thank you'}]},

shop:{title:'Pay at the till',page:'Pay at the till in Thai',friend:'And some shopping for a friend',again:'Go to the till again',who:'fon',place:'super',end:'You’ve just done your shopping in Thai.',
 want:w=>`${w.bag?'a bag':'no bag'}, ${w.more?'one more':'nothing more'}, ${w.card?'a members’ card':'no members’ card'}, ${w.cash?'pays cash':'scans to pay'}`,lead:w=>`Now shop for your friend: <b>${w}</b>.`,miss:(got,w)=>`That means “${got}”. For your friend it’s ${w}.`,
 turns:[
  {k:'bag',ask:L('รับถุงไหมคะ','ráb tǔng mái khá?','Would you like a bag?'),tip:'*tǔng* is a bag. '+MAI,two:[[YES,1,'A single khráb is enough for yes. It’s the polite word too.','yes, a bag'],[NO,0,'*mâi* means no, and khráb keeps it polite.','no bag']]},
  {k:'more',ask:L('เอาอีกไหมคะ','ao ìig mái khá?','Do you want another?'),tip:'*ao* means want, and *ìig* means more.',two:[[L('เอาครับ','ao khráb','Yes, I do.'),1,'Giving the word back is another way to say yes.','I want another'],[L('พอแล้วครับ','poh láew khráb','That’s enough, thanks.'),0,'*poh* means enough. It works for food as well.','that’s enough']]},
  {k:'card',ask:L('มีบัตรไหมคะ','mee bàd mái khá?','Do you have a members’ card?'),tip:'*mee* means have, and *bàd* is a card.',two:[[L('มีครับ','mee khráb','I do.'),1,'Give the word back for yes.','I have one'],[L('ไม่มีครับ','mâi mee khráb','I don’t.'),0,'*mâi* in front of it makes it no.','I don’t have one']]},
  {k:'cash',ask:L('เงินสดหรือสแกนคะ','ngoen-sòd rǔe sà-gaen khá?','Cash or scan?'),tip:RUE,two:[[L('เงินสดครับ','ngoen-sòd khráb','Cash.'),1,'*ngoen* is money, and *ngoen-sòd* is cash.','cash'],[L('สแกนครับ','sà-gaen khráb','I’ll scan.'),0,'You pay with your phone. It’s the English word.','scan to pay']]}],
 done:L('เรียบร้อยค่ะ','rîab-rói khâ','All done.'),thanks,
 words:[yes,no,{...L('เอา','ao','want, I’ll take it'),id:['c_ao']},{...L('พอแล้ว','poh láew','that’s enough'),id:['c_poh']},{...L('มี','mee','have'),id:['mee']},{...L('ถุง','tǔng','bag'),id:['tung']},{...L('เงินสด','ngoen-sòd','cash'),id:['ngoensod']},{...thanks,en:'thank you'}]}},

// The first words a beginner meets in each place, most useful first, whatever else the place has. Picked from the words most often spoken in Thai, plus the few that visitors can't do without.
// tests/starters.js holds the frequencies and checks every one.
first:{
 cafe:{for:'the coffee shop',ids:['c_askfor','c_ao','naam','c_howmuch','c_aroi']},
 food:{for:'a meal out',ids:['c_eat','c_hungry','c_pedhot','hohngnaam','chegbin']},
 super:{for:'shopping',ids:['c_howmuch','paeng','tuug','c_maibpenrai','c_big','c_small']},
 taxi:{for:'any taxi ride',ids:['c_left','c_right','dtrongbpai','johd','c_here','c_where','c_glaiclose','glai','c_wait','c_howmuch']},
 bts:{for:'the train',ids:['c_sorry','c_goup','c_godown','sathaanii','taangohg']},
 condo:{for:'where you live',ids:['sia','c_chuay','bpoed','bpid','gunjae']},
 salon:{for:'getting to know people',ids:['c_name','c_you','c_friend','c_speak','c_kaojai']},
 pharm:{for:'when you’re ill',ids:['c_medicine','c_ill','c_ache','tohngsia','pae']}}}}
// The scenes after the first conversation (src/59b-first-scenes.js), with the same person. noisy: a line lost under the traffic. fast: too much at once. nod: what nodding along gets you.
{const READY=L('ได้แล้วครับ','dâai láew khráb','It’s ready.'),BAG=L('รับถุงไหมคะ','ráb tǔng mái khá?','Would you like a bag?'),MILK=L('นมลดราคาวันนี้ค่ะ เอาอีกไหมคะ','nom lód raa-kaa wan-née khâ. ao ìig mái khá?','Milk’s on offer today. Another one?');
self.FIRSTSCENES={talks:{
 coffee:{noisy:READY,fast:L('วันนี้ร้อนมากเลยนะครับ รับอีกแก้วไหมครับ','wan-née róhn mâag loei ná khráb. ráb ìig gâew mái khráb?','It’s really hot today. Another cup?'),nod:'You nod. He asks again, and you nod again. Five cups arrive.',pic:'cups'},
 ride:{noisy:L('จอดตรงนี้ไหมครับ','jòhd dtrong-née mái khráb?','Stop here?'),fast:L('รถติดมากเลยครับ ไปทางอื่นดีไหมครับ','ród dtìd mâag loei khráb. bpai taang ùen dee mái khráb?','The traffic’s bad. Shall I go another way?'),nod:'You nod. It’s a very long way round. Eventually you see the sea.',pic:'sea'},
 chat:{noisy:L('มาเที่ยวหรือมาทำงานคะ','maa tîaw rǔe maa tam-ngaan khá?','Are you here on holiday or for work?'),fast:L('ผมยาวแล้วนะคะ ตัดอีกนิดดีไหมคะ','phǒm yaao láew ná khá. dtàd ìig níd dee mái khá?','Your hair’s got long. Shall I take a bit more off?'),nod:'You nod. Snip, snip, snip. There isn’t much left.',pic:'hair'},
 shop:{noisy:BAG,fast:MILK,nod:'You nod. Then you nod again. You now own five cartons of milk.',pic:'milk'}},
// Somewhere new, with somebody else: nobody says which phrase you need
else:{chai:{noisy:L('ไปไหนครับ','bpai nǎi khráb?','Where to?'),fast:L('รถติดมากครับ ไปรถไฟฟ้าดีกว่าครับ','ród dtìd mâag khráb. bpai ród-fai-fáa dee gwàa khráb','The traffic’s bad. You’d better take the train.')},fon:{noisy:BAG,fast:MILK}}};}
