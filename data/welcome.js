// CONTENT ONLY. The first few minutes for somebody new: a coffee, ordered by answering questions (src/59-welcome.js).
// The rule here: he asks, and there are two answers to choose from. Nobody has to put a sentence together, and no turn brings more than two new words.
{const YES=L('ครับ','khráb','Yes, please.'),NO=L('ไม่ครับ','mâi khráb','No, thanks.');
MORE.welcome={
 // what he offers, one at a time, until you say yes. All borrowed, or nearly the same in English.
 drinks:[{id:'coffee',ask:L('กาแฟไหมครับ','gaa-fae mái khráb?','Coffee?'),me:L('กาแฟครับ','gaa-fae khráb','Coffee, please.')},
  {id:'tea',ask:L('ชาไหมครับ','chaa mái khráb?','Tea?'),me:L('ชาครับ','chaa khráb','Tea, please.')},
  {id:'cocoa',ask:L('โกโก้ไหมครับ','goh-gôh mái khráb?','Cocoa?'),me:L('โกโก้ครับ','goh-gôh khráb','Cocoa, please.')}],
 yes:YES,no:NO,
 // his questions. k: what it settles. two: [the answer, what it settles it as, what to notice, what you'd get if your friend didn't want that]
 turns:[
  {k:'drink',tip:'mái? at the end makes it a yes or no question.',two:[[YES,1,'A single khráb is enough for yes. It’s the polite word too.'],[NO,0,'mâi means no, and khráb keeps it polite.','no coffee']]},
  {k:'hot',ask:L('ร้อนหรือเย็นครับ','róhn rǔe yen khráb?','Hot or iced?'),tip:'rǔe means “or”, so the answer is the word before it or the word after it.',two:[[L('ร้อนครับ','róhn khráb','Hot, please.'),1,'róhn means hot.','a hot one'],[L('เย็นครับ','yen khráb','Iced, please.'),0,'yen means cold, or iced.','an iced one']]},
  {k:'sweet',ask:L('หวานไหมครับ','wǎan mái khráb?','Sweet?'),tip:'wǎan means sweet. There’s mái? again, so it’s yes or no.',two:[[YES,1,'Yes again, with the same word.','a sweet one'],[NO,0,'No again, with the same words.','one with no sugar']]},
  {k:'cake',ask:L('เค้กไหมครับ','kég mái khráb?','Cake?'),tip:'You can probably guess this one.',two:[[YES,1,'You’re getting the hang of this.','cake as well'],[NO,0,'A polite no is all it takes.','no cake']]}],
 done:L('ได้ครับ รอสักครู่นะครับ','dâai khráb. roh sàg-krûu ná khráb','Sure. It won’t be long.'),
 // what they can now understand and say
 words:[{...YES,en:'yes, and a polite ending'},{...NO,en:'no'},L('ร้อน','róhn','hot'),L('เย็น','yen','cold, iced'),L('หวาน','wǎan','sweet')]}}
