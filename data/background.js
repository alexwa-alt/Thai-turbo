// CONTENT ONLY. What moves in a place, who is in the background, and the short exchanges you can have with them. src/57-background.js runs it.
// Positions are on a picture 2000 wide and 1120 high. y is where the feet are.
// steam: [x, y, size]. lamp: [x, y, width, height, colour, seconds]. fan: [x, y, size].
// sits: someone who stays put. walks: people who take turns to come in, stop at each place in stops ([x, seconds]) and leave by the side they came from.
// face: 1 looks right, -1 looks left. talk: the exchanges that person can have. One person in a place has something to say at a time.
MORE.places={
cafe:{steam:[[1012,592,.95],[1046,584,.8],[1096,590,.95]],lamp:[[1009,636,22,22,'#ffd76a',1.7],[1057,636,22,22,'#ff9a5a',2.6],[1105,636,22,22,'#ffd76a',3.4]],drip:[[1022,716],[1092,716]],
 sits:[{id:'zchair',x:1498,y:1050,s:1.05,face:1,moves:[1290,1092]},{id:'zchair',x:1822,y:1012,s:1.05,face:-1},{id:'zsit',arm:'zsita',x:1814,y:1012,s:1.05,face:-1,talk:['chair']}],
 walks:{y:1086,s:1.08,from:-160,stops:[[330,7],[1130,6],[640,4]],who:[{id:'zauntie',talk:['cake']},{id:'zboy'},{id:'zmeera'},{id:'zman'}]}},
pharm:{lamp:[[1292,138,126,130,'#5dff9a',3.6],[1462,132,476,558,'#d9fbff',5.2]],fan:[760,90,.8],
 sits:[{id:'zauntie',legs:1,arm:'zauntiea',x:1590,y:1012,s:1.05,face:1,reach:1,talk:['shelf']}],
 walks:{y:1086,s:1.08,from:-160,stops:[[260,6],[1090,9],[560,5]],who:[{id:'zman',talk:['queue']},{id:'zmeera'},{id:'zboy'}]}}};
// The exchanges. goal: what is going on. say: them ({th,rom,en}) or you ({me:1}, with no: a reply that doesn't fit). ways: different ways it can go, in turn. ask: what to say, in English, when you speak first.
MORE.exchanges={
chair:{title:'Borrow a chair',who:'The woman at the table',goal:'Every table is taken, and you need one more chair. There’s an empty one at her table.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ เก้าอี้ตัวนี้ว่างไหมครับ','kǒh-tôhd khráb. gâo-êe dtua née wâang mái khráb?','Excuse me. Is this chair free?'),no:L('ขอโทษครับ โต๊ะตัวนี้เท่าไหร่ครับ','kǒh-tôhd khráb. dtó dtua née tâo-rài khráb?','Excuse me. How much is this table?')},
   L('ว่างค่ะ','wâang khâ','Yes, it’s free.'),
   {me:1,...L('ขอยืมได้ไหมครับ','kǒh yuem dâai mái khráb?','May I borrow it?'),no:L('ขอเพิ่มน้ำแข็งได้ไหมครับ','kǒh pôem nám-kǎeng dâai mái khráb?','May I have more ice?')},
   L('ได้ค่ะ เอาไปเลยค่ะ','dâai khâ. ao bpai loei khâ','Of course. Take it.'),
   {me:1,...L('ขอบคุณครับ','kòhb-khun khráb','Thank you.'),no:L('ไม่ต้องครับ','mâi dtông khráb','There’s no need.')}],end:'You carry the chair to your table.',moves:1},
  {say:[
   {me:1,...L('ขอโทษครับ ตรงนี้มีคนนั่งไหมครับ','kǒh-tôhd khráb. dtrong-née mee khon nâng mái khráb?','Excuse me. Is anyone sitting here?'),no:L('ขอโทษครับ วันนี้วันอะไรครับ','kǒh-tôhd khráb. wan-née wan à-rai khráb?','Excuse me. What day is it today?')},
   L('มีค่ะ รอเพื่อนอยู่','mee khâ. roh pûean yùu','Yes. I’m waiting for a friend.'),
   {me:1,...L('ไม่เป็นไรครับ ขอบคุณครับ','mâi-bpen-rai khráb. kòhb-khun khráb','That’s all right. Thank you.'),no:L('ฝันดีนะครับ','fǎn dee ná khráb','Good night.')}],end:'You stand at the counter with your coffee instead. It isn’t so bad.'}]},
cake:{title:'Which cake?',who:'A customer',goal:'A customer is looking at the cake, and turns to you.',
 ways:[{say:[
   L('ขอโทษนะคะ เค้กอร่อยไหมคะ','kǒh-tôhd ná khá. kég à-ròi mái khá?','Excuse me. Is the cake nice?'),
   {me:1,...L('อร่อยครับ แต่หวานมาก','à-ròi khráb. dtàe wǎan mâag','It is, but it’s very sweet.'),no:L('ผมอิ่มแล้วครับ','phǒm ìm láew khráb','I’m full.')},
   L('แล้วกาแฟล่ะคะ','láew gaa-fae lâ khá?','And the coffee?'),
   {me:1,...L('กาแฟก็อร่อยครับ','gaa-fae gôh à-ròi khráb','The coffee’s good too.'),no:L('ผมไม่ว่างครับ','phǒm mâi wâang khráb','I’m not free.')},
   L('งั้นเอาทั้งสองอย่างเลย','ngán ao táng sǒng yàang loei','Then I’ll have both.')],end:'She orders both, and seems very pleased about it.'}]},
shelf:{title:'Out of reach',who:'A customer',goal:'A customer can’t reach something on the shelf, and turns to you.',
 ways:[{say:[
   L('ขอโทษค่ะ หยิบกล่องนั้นให้หน่อยได้ไหมคะ','kǒh-tôhd khâ. yìb glòhng nán hâi nòi dâai mái khá?','Excuse me. Could you reach that box for me?'),
   {me:1,...L('ได้ครับ กล่องไหนครับ','dâai khráb. glòhng nǎi khráb?','Sure. Which box?'),no:L('ได้ครับ กี่โมงครับ','dâai khráb. gèe mohng khráb?','Sure. What time?')},
   L('กล่องสีแดงค่ะ','glòhng sěe-daeng khâ','The red one.'),
   {me:1,...L('อันนี้ใช่ไหมครับ','an-née châi mái khráb?','Is it this one?'),no:L('อันนี้เท่าไหร่ครับ','an-née tâo-rài khráb?','How much is this?')},
   L('ใช่ค่ะ ขอบใจมากนะ','châi khâ. kòhb-jai mâag ná','That’s it. Thank you very much.')],end:'You hand her the box. It was only just out of reach for you too.'}]},
queue:{title:'Is this the queue?',who:'A customer',goal:'You’re standing near the counter, and a man isn’t sure whether you’re waiting.',
 ways:[{say:[
   L('ต่อคิวอยู่หรือเปล่าครับ','dtòh-kiw yùu rǔe bplào khráb?','Are you in the queue?'),
   {me:1,...L('เปล่าครับ เชิญก่อนเลยครับ','bplào khráb. choen gòhn loei khráb','No. Please go ahead.'),no:L('ยังครับ ยังไม่ได้กินข้าว','yang khráb. yang mâi dâai gin kâaw','Not yet. I haven’t eaten.')},
   L('ขอบคุณครับ ผมซื้อยานิดเดียว','kòhb-khun khráb. phǒm súe yaa níd-diaw','Thank you. I’m only buying a little medicine.'),
   {me:1,...L('ไม่เป็นไรครับ ผมไม่รีบ','mâi-bpen-rai khráb. phǒm mâi rêeb','That’s all right. I’m not in a hurry.'),no:L('ไม่เป็นไรครับ ผมไม่มีรถ','mâi-bpen-rai khráb. phǒm mâi mee ród','That’s all right. I haven’t got a car.')}],end:'He nods, buys his medicine and is gone in a minute.'}]}};
(MORE.gloss??=[]).push(`yìb|หยิบ|pick up; reach for`);
