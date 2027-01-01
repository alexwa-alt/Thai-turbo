// CONTENT ONLY. The side quest where you have your rooms repainted. src/69-decor.js plays it.
// Each part is a list of turns. see: something happens. word: a word card (left out if you know the word). point: hear a part of the room and tap it.
// pick: choose what to say, right one first, then [wrong, why]. hear: what did they say, right answer first. dial: write down a number you hear.
// check: she points at one part of the room and names another. room, cans, order, fix: these have screens of their own.
{const L=(th,rom,en)=>({th,rom,en});
MORE.decor={
 // How bright each part of each room is by day. New paint keeps the shadows and brush marks of the old
 base:{hbath:{wall:[197,215,202],floor:[166,177,170],ceil:[229,216,186]},hkitchen:{wall:[232,208,148],floor:[168,123,82],ceil:[229,216,186]},hliving:{wall:[228,190,166],floor:[156,104,61],ceil:[229,216,186]},
  hbed:{wall:[200,190,209],floor:[166,126,89],ceil:[229,216,186]},hlaundry:{wall:[220,205,174],floor:[206,148,113],ceil:[229,216,187]},hdoor:{wall:[204,209,180],floor:[201,190,169],ceil:[229,216,186]}},
 parts:{wall:{w:'k_panang',th:'ผนัง',rom:'pà-nǎng',en:'wall'},floor:{w:'c_floor',th:'พื้น',rom:'púen',en:'floor'},ceil:{w:'k_pehdaan',th:'เพดาน',rom:'pay-daan',en:'ceiling'}},
 // The eight cans: the word it belongs to, what you say, and its shades from light to dark
 cols:[
  {w:'c_red',...L('สีแดง','sěe-daeng','red'),s:['#f3c0b4','#e8998a','#db6e5c','#c8462f','#a93222','#84241a','#5f1a15']},
  {w:'c_yellow',...L('สีเหลือง','sěe-lǔeang','yellow'),s:['#fbeec0','#f8e199','#f5d068','#f0bd3a','#dba122','#b98315','#8f640f']},
  {w:'c_green',...L('สีเขียว','sěe-kǐaw','green'),s:['#d5e6c8','#b3d3a4','#8abb7c','#5f9f58','#437f42','#2f6233','#1f4726']},
  {w:'c_skyblue',...L('สีฟ้า','sěe-fáa','light blue'),s:['#d9edf5','#b6dcec','#8cc7e2','#5fb0d6','#3f94bf','#2c769d','#1f5a7b']},
  {w:'c_pink',...L('สีชมพู','sěe-chom-puu','pink'),s:['#fbe0e6','#f6c5d1','#efa5b8','#e4839c','#cf6382','#ae4a69','#873753']},
  {w:'c_white',...L('สีขาว','sěe-kǎaw','white'),s:['#ffffff','#fdfaf2','#f8f3e6','#f4ecd9','#eef0ee','#e6e9ea','#dfdcd4']},
  {w:'c_brown',...L('สีน้ำตาล','sěe-nám-dtaan','brown'),s:['#e3cdb4','#cfae8b','#b68c64','#986b45','#7b5233','#5f3d26','#442b1b']},
  {w:'c_black',...L('สีดำ','sěe-dam','black'),s:['#8d8a8c','#737073','#5b585c','#474449','#363339','#29272c','#1e1c21']}],
 // The number she is on: three breaths, as people read them out
 number:[['070','ศูนย์ เจ็ด ศูนย์','sǔun jèd sǔun'],['415','สี่ หนึ่ง ห้า','sèe nùeng hâa'],['2638','สอง หก สาม แปด','sǒng hòg sǎam bpàed']],
 digits:'sǔun nùeng sǒng sǎam sèe hâa hòg jèd bpàed gâo'.split(' '),
 // Written for the wall and light blue. The part and the colour you’re talking about go in their place
 say:{
  order:L('อยากให้ผนังเป็นสีฟ้าครับ','yàag hâi pà-nǎng bpen sěe-fáa khráb','I’d like the wall to be light blue.'),
  shade:L('อ่อนหรือเข้มคะ','òhn rǔe kêm khá?','Light or dark?'),
  light:L('อ่อนครับ','òhn khráb','Light, please.'),dark:L('เข้มครับ','kêm khráb','Dark, please.'),
  more:L('ทาอะไรอีกไหมคะ','taa à-rai ìig mái khá?','Anything else to paint?'),
  done:L('พอแล้วครับ','poh láew khráb','That’s all, thank you.'),
  is:L('ผนังใช่ไหมคะ','pà-nǎng châi mái khá?','This is the wall, isn’t it?'),
  yes:L('ใช่ครับ','châi khráb','Yes, that’s right.'),
  no:L('ไม่ใช่ครับ ผนังครับ','mâi châi khráb. pà-nǎng khráb','No, it’s the wall.'),
  swap:L('เสร็จแล้วค่ะ เพดานสีฟ้า','sèd láew khâ. pay-daan sěe-fáa','All finished. The ceiling’s light blue.'),
  fix:L('ไม่ใช่เพดานครับ ผนังครับ','mâi châi pay-daan khráb. pà-nǎng khráb','Not the ceiling. The wall.'),
  fixno:L('ไม่ใช่ผนังครับ เพดานครับ','mâi châi pà-nǎng khráb. pay-daan khráb','Not the wall. The ceiling.'),
  fine:L('สวยมากครับ','sǔay mâag khráb','It’s lovely.'),
  sorry:L('อุ๊ย ขอโทษค่ะ เดี๋ยวแก้ให้','úi, kǒh-tôhd khâ. dǐaw gâe hâi','Oh, sorry. I’ll put it right for you.'),
  again:L('ผนังสีฟ้า แบบนี้ใช่ไหมคะ','pà-nǎng sěe-fáa. bàeb-née châi mái khá?','The wall, light blue. Like this?'),
  thanks:L('ใช่ครับ ขอบคุณครับ','châi khráb. kòhb-khun khráb','Yes. Thank you.')},
 eps:[
 {id:'ask',title:'Who do you know?',who:'dtay',coins:15,so:'Dtây knows a painter, and you have her number.',turns:[
  {k:'see',who:'dtay',t:'You’ve lived here a while now, and the walls still aren’t your colours. Dtây has come round, and looks up.',l:L('ห้องนี้ทาสีใหม่ดีไหม','hôhng née taa-sěe mài dee mái?','How about repainting this room?')},
  {k:'see',who:'dtay',t:'It’s a good idea. But the ceiling is a long way up, and you don’t own a ladder. You need someone who does this for a living, and Dtây knows everybody.'},
  {k:'word',w:'c_painter',pic:'nokt'},
  {k:'word',w:'c_knowperson',pic:'dtay',t:'Before you ask for a name, find out whether Dtây knows anyone.'},
  {k:'pick',who:'dtay',ask:'Ask Dtây if they know a painter.',o:[L('รู้จักช่างทาสีไหมครับ','rúu-jàg châang-taa-sěe mái khráb','Do you know a painter?'),[L('เป็นช่างทาสีไหมครับ','bpen châang-taa-sěe mái khráb','Are you a painter?'),'Dtây laughs. Bpen asks whether they are one. You want to know if they know one.'],[L('รู้จักห้องนี้ไหมครับ','rúu-jàg hôhng née mái khráb','Do you know this room?'),'Dtây is standing in it. Say who you’re looking for.']]},
  {k:'see',who:'dtay',l:L('รู้จักสิ พี่แมวเก่งมาก','rúu-jàg sì. pêe Maew gèng mâag','Of course I do. Pêe Maew’s really good.')},
  {k:'hear',who:'dtay',l:L('รู้จักสิ พี่แมวเก่งมาก','rúu-jàg sì. pêe Maew gèng mâag','Of course I do. Pêe Maew’s really good.'),ask:'What does Dtây say about Pêe Maew?',o:['She’s very good','She’s very expensive','She’s very busy']},
  {k:'word',w:'c_phonenumber',pic:'phone',t:'She sounds right. You need a way to reach her.'},
  {k:'pick',who:'dtay',ask:'Ask for her number.',o:[L('ขอเบอร์หน่อยครับ','kǒh boe nòi khráb','Could I have her number?'),[L('ขอเบียร์หน่อยครับ','kǒh bia nòi khráb','Could I have a beer?'),'Dtây heads for the fridge. That’s bia. A number is boe.'],[L('เบอร์ห้องอะไรครับ','boe hôhng à-rai khráb','What’s the room number?'),'Dtây looks at your front door. Start with kǒh, the way you’d ask for anything.']]},
  {k:'dial',who:'dtay',t:'Dtây reads it out, a few digits at a time. Write down what you hear.'},
  {k:'end',who:'dtay',l:L('โทรเลย พี่แมวใจดี','toh loei. pêe Maew jai-dee','Go on, ring her. She’s kind.')}]},
 {id:'call',title:'The phone call',who:'nokt',coins:15,so:'Pêe Maew is coming on Sunday. Two thousand baht a room.',turns:[
  {k:'see',pic:'phone',t:'You have the number. It rings four times, and someone picks up. There’s a drill going in the background.'},
  {k:'see',who:'nokt',pic:'call',l:L('สวัสดีค่ะ ช่างแมวค่ะ','sà-wàd-dee khâ. châang Maew khâ','Hello, Maew the painter speaking.')},
  {k:'pick',who:'nokt',pic:'call',ask:'She’s at work. What’s the polite thing to say first?',o:[L('สวัสดีครับ คุยได้ไหมครับ','sà-wàd-dee khráb. kui dâai mái khráb','Hello. Can you talk?'),[L('ราคาเท่าไหร่ครับ','raa-kaa tâo-rài khráb','How much is it?'),'How much is what? She doesn’t know who you are yet.'],[L('มาวันนี้เลยครับ','maa wan-née loei khráb','Come today.'),'She has a drill in one hand. Ask whether it’s a good time.']]},
  {k:'see',who:'nokt',pic:'call',t:'The drill stops.',l:L('คุยได้ค่ะ ให้ช่วยอะไรคะ','kui dâai khâ. hâi chûay à-rai khá?','Yes, I can talk. How can I help?')},
  {k:'word',w:'c_room',pic:'hliving'},
  {k:'word',w:'k_taasii',pic:'nokt'},
  {k:'pick',who:'nokt',pic:'call',ask:'Tell her what you’d like.',o:[L('อยากทาสีห้องครับ','yàag taa-sěe hôhng khráb','I’d like to have a room painted.'),[L('อยากเช่าห้องครับ','yàag châo hôhng khráb','I’d like to rent a room.'),'“This isn’t a hotel,” she says. Châo is to rent.'],[L('อยากนอนครับ','yàag nohn khráb','I’d like to sleep.'),'“Then go to bed,” she says, kindly enough.']]},
  {k:'word',w:'c_ready_free',pic:'cal',t:'Next, a day.'},
  {k:'see',who:'nokt',pic:'cal',t:'She’s turning the pages of a diary.',l:L('วันเสาร์ไม่ว่าง วันอาทิตย์ว่างค่ะ','wan-sǎo mâi wâang. wan-aa-tíd wâang khâ','I’m not free on Saturday. I’m free on Sunday.')},
  {k:'hear',who:'nokt',pic:'cal',l:L('วันเสาร์ไม่ว่าง วันอาทิตย์ว่างค่ะ','wan-sǎo mâi wâang. wan-aa-tíd wâang khâ','I’m not free on Saturday. I’m free on Sunday.'),ask:'Which day can she come?',o:['Sunday','Saturday','Either day'],why:'She says mâi in front of wâang for one of them. That’s the day she can’t do.'},
  {k:'pick',who:'nokt',pic:'cal',ask:'Agree to that day.',o:[L('วันอาทิตย์ได้ครับ','wan-aa-tíd dâai khráb','Sunday’s fine.'),[L('วันเสาร์ได้ครับ','wan-sǎo dâai khráb','Saturday’s fine.'),'It’s fine for you. She’s working that day.'],[L('วันอาทิตย์ไม่ว่างครับ','wan-aa-tíd mâi wâang khráb','I’m not free on Sunday.'),'Then you’ll be waiting a while. It was the only day she had.']]},
  {k:'pick',who:'nokt',pic:'call',ask:'Before you hang up, find out the price for one room.',o:[L('ห้องละเท่าไหร่ครับ','hôhng lá tâo-rài khráb','How much is it per room?'),[L('ห้องใหญ่ไหมครับ','hôhng yài mái khráb','Is the room big?'),'She hasn’t seen it. It’s your room.'],[L('มีกี่ห้องครับ','mee gèe hôhng khráb','How many rooms do you have?'),'Three, she says, and a balcony. You wanted a price.']]},
  {k:'hear',who:'nokt',pic:'call',l:L('ห้องละสองพันบาทค่ะ','hôhng lá sǒng pan bàad khâ','Two thousand baht a room.'),ask:'How much does she charge for each room?',o:['2,000 baht','200 baht','12,000 baht'],why:'Sǒng is two, and pan is a thousand.'},
  {k:'pick',who:'nokt',pic:'call',ask:'It’s a fair price. Say yes, and goodbye for now.',o:[L('ตกลงครับ เจอกันวันอาทิตย์','dtòg-long khráb. joe gan wan-aa-tíd','Agreed. See you on Sunday.'),[L('ไม่เอาครับ แพงไป','mâi ao khráb. paeng bpai','No, thanks. It’s too expensive.'),'The drill starts up again. If you want your room painted, say yes.'],[L('เจอกันวันเสาร์ครับ','joe gan wan-sǎo khráb','See you on Saturday.'),'She’s at another house on Saturday.']]},
  {k:'end',who:'nokt',l:L('เจอกันค่ะ','joe gan khâ','See you then.'),t:'Dtây rings a minute later. The first room is a present, and it’s already paid for.'}]},
 {id:'choose',title:'Which wall, which colour?',who:'nokt',coins:20,so:'You told Pêe Maew what you’d like, and she’s started.',turns:[
  {k:'room'},
  {k:'see',who:'nokt',room:1,t:'Sunday morning. You’ve cleared the floor, and Pêe Maew is at the door with a ladder and eight cans. She looks round.',l:L('ทาตรงไหนคะ','taa dtrong-nǎi khá?','Where would you like me to paint?')},
  {k:'word',w:'k_panang',lit:'wall',t:'You could point. Or you could tell her.'},
  {k:'word',w:'c_floor',lit:'floor'},
  {k:'point',p:'wall'},{k:'point',p:'floor'},
  {k:'word',w:'k_pehdaan',lit:'ceil',t:'And the part you can’t reach.'},
  {k:'point',p:'ceil'},{k:'point',p:'floor'},{k:'point',p:'wall'},
  {k:'cans'},
  {k:'order',who:'nokt'},
  {k:'end',who:'nokt',room:1,l:L('เดี๋ยวเริ่มเลยค่ะ','dǐaw rôem loei khâ','I’ll get started, then.'),t:'She sends you out for a coffee. A long one.'}]},
 {id:'fix',title:'Not that one',who:'nokt',coins:30,so:'She had mixed up the wall and the ceiling. You put it right.',turns:[
  {k:'see',who:'nokt',room:'swap',t:'You come back, and she’s very pleased with it.',l:'swap'},
  {k:'see',who:'nokt',room:'swap',t:'That isn’t what you asked for. She has the wall and the ceiling the wrong way round. It’s easily put right, if you can say which is which.'},
  {k:'see',room:1,plain:1,t:'“Mâi châi” is all you need. It means “it’s not that one”. She checks each part with you. Tell her whether she has it right.'},
  {k:'check',at:'wall',says:'wall'},{k:'check',at:'floor',says:'ceil'},{k:'check',at:'ceil',says:'wall'},
  {k:'fix',who:'nokt'},
  {k:'end',who:'nokt',room:'want',l:L('อยากเปลี่ยนสี โทรมานะคะ','yàag bplìan sěe, toh maa ná khá','If you’d like a different colour, give me a ring.')}]}]};
(MORE.gloss??=[]).push(`sěe-lǔeang|สีเหลือง|yellow
sěe-kǐaw|สีเขียว|green
sěe-dam|สีดำ|black
kêm-kêm|เข้มๆ|nice and strong
dtrong-nǎi|ตรงไหน|where exactly
châang-taa-sěe|ช่างทาสี|painter (of houses)`)}
