// Content for the extra activities. MADE BY build.sh from data/: change it there.
var MORE={};
// CONTENT ONLY. What moves in a place, who is in the background, and the short exchanges you can have with them. src/57-background.js runs it.
// Positions are on a picture 2000 wide and 1120 high. y is where the feet are.
// steam: [x, y, size]. lamp: [x, y, width, height, colour, seconds]. fan: [x, y, size].
// sits: someone who stays put. walks: people who take turns to come in, stop at each place in stops ([x, seconds]) and leave by the side they came from.
// face: 1 looks right, -1 looks left. talk: the exchanges that person can have. One person in a place has something to say at a time.
MORE.places={
cafe:{steam:[[1012,592,.95],[1046,584,.8],[1096,590,.95]],lamp:[[1009,636,22,22,'#ffd76a',1.7],[1057,636,22,22,'#ff9a5a',2.6],[1105,636,22,22,'#ffd76a',3.4]],drip:[[1022,716],[1092,716]],
 sits:[{id:'zchair',x:1498,y:1050,s:1.05,face:1,moves:[1290,1092]},{id:'zchair',x:1822,y:1052,s:1.02,face:-1},{id:'zsit',arm:'zsita',x:1814,y:1052,s:1.02,face:-1,talk:['chair']}],
 walks:{y:1114,s:.93,from:-160,stops:[[70,7],[1135,6],[975,4]],who:[{id:'zauntie',talk:['cake']},{id:'zboy'},{id:'zmeera'},{id:'zman'}]}},
pharm:{lamp:[[1292,138,126,130,'#5dff9a',3.6],[1462,132,476,558,'#d9fbff',5.2]],fan:[760,90,.8],
 sits:[{id:'zauntie',legs:1,arm:'zauntiea',x:1668,y:1012,s:1.05,face:1,reach:1,talk:['shelf']}],
 walks:{y:1114,s:.93,from:-160,stops:[[58,6],[1285,9]],who:[{id:'zman',talk:['queue']},{id:'zmeera'},{id:'zboy'}]}}};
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
// Background life for super, food, salon, mall, bts, taxi, condo, clinic, hospital and bank. Same shape as data/background.js, which must come first.
Object.assign(MORE.places,{
// the glass cabinet glows and mists over, the queue number moves on, and shoppers browse
super:{num:[[1132,146,86,74,['3','4','5'],7,'#316f62','#f6ecd0']],glint:[[1424,134,512,552,2]],mist:[[1430,580,500,96]],
 lamp:[[1424,134,512,552,'#d9fbff',5.2],[470,56,60,60,'#ffd76a',3.4],[1530,56,60,60,'#ffd76a',4.1]],
 sits:[{id:'zauntie',legs:1,arm:'zauntiea',x:72,y:1100,s:.93,face:1,talk:['trolleyq']}],
 walks:{y:1112,s:.93,from:-160,stops:[[380,6],[1140,8],[760,5]],who:[{id:'zolder'},{id:'zoffice'}]}},
// the soup steams, the lanterns glow, and someone is eating at the spare table
food:{steam:[[815,336,.8]],lamp:[[266,68,64,64,'#ff8a5a',3.1],[610,54,60,60,'#ffd76a',4.3],[947,68,64,64,'#ff8a5a',3.7],[1299,54,60,60,'#ffd76a',2.8]],
 sits:[{id:'zchair',x:1860,y:1034,s:1.02,face:-1},{id:'zsit',arm:'zsita',x:1852,y:1034,s:1.02,face:-1,talk:['dish']}],
 walks:{y:1108,s:.95,from:2160,stops:[[1560,7]],who:[{id:'zman'},{id:'zmeera'}]}},
// light on the mirror, a soft lamp, and a customer waiting her turn
salon:{glint:[[254,272,176,292,46]],lamp:[[1170,54,60,60,'#ffd76a',3.6]],
 sits:[{id:'zchair',x:1864,y:1040,s:1.02,face:-1},{id:'zsit',arm:'zsita',x:1856,y:1040,s:1.02,face:-1,talk:['waited']}],
 walks:{y:1108,s:.95,from:-160,stops:[[420,6],[920,5]],who:[{id:'zman'},{id:'zoffice'},{id:'zboy'}]}},
// the changing-room curtain is something you tap, so it stays still: the light above it, the lanterns and the window glass move instead
mall:{glint:[[1500,128,372,276,2]],lamp:[[1174,416,38,38,'#ffd76a',2.4],[530,52,60,60,'#ffd76a',3.3],[1360,52,60,60,'#ffd76a',4.2]],
 walks:{y:1114,s:.92,from:-160,stops:[[550,5],[1420,9]],who:[{id:'zmeera',talk:['suit']},{id:'zman'},{id:'zpuean'}]}},
// the ticket machine's screen runs, the exit sign glows, and passengers wait by the ticket desk
bts:{screen:[[590,758,98,76,'text']],lamp:[[736,124,209,84,'#6dff9a',4.4]],
 walks:{y:1114,s:.87,from:2160,stops:[[1310,9],[1500,5]],who:[{id:'ztour',talk:['siam']},{id:'zoffice'},{id:'zolder'}]}},
// the three traffic lights change, each in its own time, and people wait on the pavement by the bus stop
taxi:{lamp:[[1127,370,40,40,'#ff5a3a',2.9],[1127,418,40,40,'#ffc43a',4.1],[1127,464,40,40,'#4dff8a',5.3]],
 walks:{y:742,s:.64,from:2160,stops:[[1286,10],[1648,4]],who:[{id:'zman',talk:['share']},{id:'zoffice'},{id:'zolder'}]}},
// the lift opens and shuts under its arrows, cool air drifts from the air conditioner, and a neighbour crosses the lobby
condo:{doors:[[112,484,200,334,'#c3ced6']],mist:[[716,226,200,96]],
 lamp:[[190,448,28,28,'#ffb84a',1.6],[222,448,28,28,'#ffb84a',2.3],[530,52,60,60,'#ffd76a',3.4],[1208,52,60,60,'#ffd76a',4.4]],
 walks:{y:1112,s:.93,from:-160,stops:[[360,7],[1340,6]],who:[{id:'zauntie',talk:['holdlift']},{id:'zolder'},{id:'zoffice'}]}},
// the green cross glows, the curtains stir, a man waits beside an empty chair and a child waits with a parent
clinic:{lamp:[[1553,232,204,196,'#8dffc0',3.2]],sway:[[72,122,90,362,.8,4.2],[604,122,86,362,.8,4.9]],
 sits:[{id:'zchair',x:992,y:1054,s:1,face:1},{id:'zsitm',arm:'zsitma',x:1000,y:1054,s:1,face:1,talk:['seat']},{id:'zchair',x:1168,y:1054,s:1,face:1},{id:'zkid',still:1,x:1322,y:1096,s:.92,face:1}],
 walks:{y:1096,s:.95,from:2160,stops:[[1420,11]],who:[{id:'zmeera'},{id:'zauntie'}]}},
// the heart monitor beats, the ambulance and the A&E sign flash, and a nurse or a visitor comes by the desk
hospital:{screen:[[1185,691,98,60,'beat']],
 lamp:[[288,770,56,32,'#4db8ff',1.1],[222,108,50,54,'#ff6a4a',1.5],[978,52,60,60,'#ffd76a',3.5],[1530,52,60,60,'#ffd76a',4.4]],
 walks:{y:1108,s:.92,from:-160,stops:[[560,10]],who:[{id:'znurse',talk:['findlift']},{id:'zman'},{id:'zoffice'}]}},
// the queue number has a board of its own, and counts on slowly, the cash machine's screen runs, and customers wait
bank:{num:[[560,150,166,130,['44','45','46','47','48','49'],12,'#397060','#f3ead6']],screen:[[150,700,124,78,'text']],
 lamp:[[268,52,60,60,'#ffd76a',3.2],[1490,52,60,60,'#ffd76a',4.3]],
 sits:[{id:'zchair',x:552,y:1096,s:.95,face:1},{id:'zsit',arm:'zsita',x:560,y:1096,s:.95,face:1}],
 walks:{y:1112,s:.93,from:-160,stops:[[1000,9]],who:[{id:'zauntie',talk:['number']},{id:'zman'},{id:'zoffice'}]}}});
// CONTENT ONLY. Background life for the gym, massage shop, immigration office, the café (shut, then open), the family house and the home rooms.
// The same shapes as data/background.js. Positions are on a picture 2000 wide and 1120 high, measured from what is painted.
Object.assign(MORE.places,{
// the clock's second hand, both bicycle wheels and the long mirror; someone stands at the running machine
gym:{hand:[[1300,188,55,60,'#b93a2a']],spin:[[544,955,110,'spokes'],[708,955,110,'spokes']],glint:[[92,132,754,194,1]],
 sits:[{id:'zfit',x:428,y:1018,s:1.05,face:-1,talk:['using']}]},
// the herb compress steams, the four lanterns glow, the water bowl ripples; a customer sits waiting
massage:{steam:[[298,318,.9],[262,398,.6],[338,398,.6]],lamp:[[155,86,48,50,'#ffd76a',2.3],[396,84,48,52,'#ff9a5a',3.1],[934,86,48,50,'#ffd76a',2.7],[1226,84,48,52,'#ff9a5a',3.6]],ripple:[[862,958,90]],
 sits:[{id:'zchair',x:1335,y:1100,s:1,face:1},{id:'zsit',arm:'zsita',x:1335,y:1100,s:1,face:1,talk:['firsttime']}]},
// the queue number moves on and the lantern glows; a nervous tourist goes up and down the counter, and someone else waits their turn
immig:{num:[[742,151,166,130,['3','4','5'],6,'#397060','#f3ead6']],lamp:[[378,68,46,44,'#ffd76a',2.8]],
 walks:{y:1116,s:.93,from:-160,stops:[[1228,6],[44,5]],who:[{id:'ztour',talk:['pen']},{id:'zoffice'}]}},
// shut for repairs: the bare bulb flickers and the cobwebs stir
newcafe:{sway:[[0,40,190,200,.9,5],[1820,40,180,200,.9,6.5]],lamp:[[1225,172,54,54,'#ffe39a',.9]]},
// open: the machine steams and its three lights come on; the first customers look round
cafeopen:{steam:[[1593,600,.55],[1672,600,.55]],lamp:[[1571,518,22,22,'#5dff9a',1.9],[1618,518,22,22,'#ffd76a',2.7],[1665,518,22,22,'#ff9a5a',3.5],[226,58,48,50,'#ffd76a',3]],
 walks:{y:1116,s:.92,from:-160,stops:[[1200,7],[990,4],[1340,5]],who:[{id:'zoffice',talk:['recommend']},{id:'zman'}]}},
// the food on the mat steams, the lanterns glow and the window curtains stir; an aunt has come to the door
family:{steam:[[716,935,.6],[764,942,.5]],lamp:[[495,46,48,52,'#ffd76a',2.5],[1426,42,46,50,'#ffd76a',3.3]],sway:[[1120,134,118,394,.5,6],[1664,134,118,394,.5,7]],
 sits:[{id:'zauntie',x:950,y:886,s:.92,face:1,talk:['shoes']}]},
// the television changes picture and the bulb glows
hliving:{screen:[[132,585,289,156,'tv']],lamp:[[1272,112,80,88,'#ffd76a',3.2]]},
// the rice pot and kettle steam, drops from the tap ring the water in the sink, the lantern glows
hkitchen:{steam:[[416,618,.9],[696,672,.6]],ripple:[[838,757,92]],lamp:[[1767,84,44,52,'#ffd76a',2.9]]},
// the alarm clock ticks, the video call glows and so does the lantern
hbed:{hand:[[1299,779,34,60,'#b93a2a']],screen:[[1718,590,152,56,'phone']],lamp:[[1068,60,44,48,'#ffd76a',3]]},
// the shower tray ripples and steams, and light crosses the mirror
hbath:{ripple:[[250,982,120]],mist:[[40,780,400,220]],glint:[[1086,272,186,272,50]]}});
// CONTENT ONLY. Background life for the laundry balcony, front door, farm, market, noodle shop, garage, temple and the road trip. See data/background.js.
Object.assign(MORE.places,{
// the drum turns over its round window, the trousers drip, the lantern glows; a neighbour sits out on a roof across the way
hlaundry:{spin:[[184,900,168,'drum']],drip:[[950,596,'#6fb3cc'],[1036,596,'#6fb3cc']],lamp:[[1210,92,54,58,'#ffb45a',3.2]],
 sits:[{id:'zchair',x:1826,y:282,s:.45,face:-1},{id:'zsit',arm:'zsita',x:1826,y:282,s:.45,face:-1,talk:['balcony']}]},
// the lift opens over the painted doors, the camera and the bell blink; a rider brings a parcel
hdoor:{doors:[[80,489,201,334,'#c9d3da']],lamp:[[715,167,22,22,'#ff4a3a',1.6],[1125,583,28,28,'#ffb45a',2.4],[393,54,54,58,'#ffc45a',3.3],[1393,54,54,58,'#ffc45a',4.1]],
 walks:{y:1064,s:.94,from:-160,stops:[[66,9]],who:[{id:'zdeliv',talk:['parcel']},{id:'zoffice'}]}},
// rings on the pond, a light in the house; a gardener between the beds and the rice field
farm:{ripple:[[108,788,104],[262,862,90]],lamp:[[619,529,34,36,'#ffc45a',3.4]],
 sits:[{id:'zsuan',arm:'zsuana',x:1318,y:1096,s:.9,face:-1,talk:['growing']}]},
// the awnings stir and the scale pan catches the light; shoppers look at the stalls
market:{sway:[[48,305,704,158,.5,4.6],[724,305,672,158,.5,5.3],[1372,305,230,152,.7,4.1]],glint:[[1434,564,138,30,40]],
 walks:{y:1100,s:1,from:-160,stops:[[360,6],[1270,7]],who:[{id:'zauntie',talk:['cheaper']},{id:'zolder'}]}},
// steam off the pot, flames under pot and pan, lanterns; a customer waits beside the cook
kitchen:{steam:[[652,676,.9],[710,668,.8]],lamp:[[640,798,22,18,'#ff9a3a',.9],[688,798,22,18,'#ffc45a',1.3],[944,798,22,18,'#ff9a3a',1.1],[988,798,22,18,'#ffc45a',.8],[393,55,54,60,'#ff8a5a',3.1],[672,43,52,56,'#ffc45a',4],[973,55,54,60,'#ff8a5a',3.6]],
 walks:{y:1108,s:.98,from:2160,stops:[[1700,11]],who:[{id:'zboy',talk:['chilli']},{id:'zoffice'}]}},
// sparks off the battery terminal, the lantern glows; a customer waits for his car
garage:{spark:[[780,598,66]],lamp:[[973,55,54,60,'#ffc45a',3]],
 sits:[{id:'zman',x:1336,y:1100,s:.95,face:1,talk:['howlong']}]},
// thin smoke off the incense, the lanterns glow, the gold catches the light; visitors stroll in
temple:{steam:[[412,866,.36],[440,858,.4],[468,866,.36]],lamp:[[880,306,86,98,'#ff8a4a',3.3],[668,318,32,38,'#ffc45a',2.4],[783,340,32,38,'#ffc45a',3.1],[1034,340,32,38,'#ff8a5a',2.7],[1152,318,32,38,'#ffc45a',3.8]],
 glint:[[222,490,196,160,45]],
 walks:{y:1100,s:.95,from:2160,stops:[[1745,10]],who:[{id:'zmeera',talk:['photo']},{id:'zpuean'}]}},
// the station clock ticks; a traveller asks after the van
vans:{hand:[[1408,252,70,60,'#b93a2a']],
 walks:{y:1110,s:.95,from:-160,stops:[[74,10]],who:[{id:'zoffice',talk:['vanleft']},{id:'ztour'}]}},
// the engine is still steaming; someone wanders up from the tyre shop
roadside:{steam:[[545,826,.8],[600,818,.9]],
 walks:{y:1104,s:.95,from:2160,stops:[[1870,11]],who:[{id:'zolder',talk:['whereyou']},{id:'ztour'}]}},
// the kettle steams; another guest comes by
guest:{steam:[[1040,862,.7]],
 walks:{y:1108,s:.92,from:-160,stops:[[92,10]],who:[{id:'zpuean',talk:['today']},{id:'zmeera'}]}}});
// CONTENT ONLY. Short exchanges with people in the background, one or two for each place. Same shape as in data/background.js, which must come first.
// The comment beside each id says which figures it can go with: the other person's lines are written for a man or for a woman.
Object.assign(MORE.exchanges,{
/* super. Women: zauntie zmeera zoffice zpuean */
trolleyq:{title:'Is this the queue?',who:'A shopper',goal:'There are trolleys everywhere, and one of these lines must be the queue.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ ต่อคิวตรงนี้หรือเปล่าครับ','kǒh-tôhd khráb. dtòh-kiw dtrong-née rǔe bplào khráb?','Excuse me. Is this where I queue?'),no:L('ขอโทษครับ วันนี้วันอะไรครับ','kǒh-tôhd khráb. wan-née wan à-rai khráb?','Excuse me. What day is it today?')},
   L('ใช่ค่ะ ต่อจากพี่ได้เลย','châi khâ. dtòh jàag pêe dâai loei','Yes. You can go behind me.'),
   {me:1,...L('คิวยาวเหมือนกันนะครับ','kiw yaao mǔean-gan ná khráb','It’s quite a long queue.'),no:L('น้ำลึกเหมือนกันนะครับ','náam lúeg mǔean-gan ná khráb','The water’s quite deep.')},
   L('วันนี้คนเยอะค่ะ ช่องโน้นคิวสั้นกว่านะคะ','wan-née khon yóe khâ. chôhng nóhn kiw sân gwàa ná khá','It’s busy today. The queue over there is shorter.'),
   {me:1,...L('งั้นผมไปช่องโน้นนะครับ','ngán phǒm bpai chôhng nóhn ná khráb','I’ll go to that one, then.'),no:L('งั้นผมไปนอนนะครับ','ngán phǒm bpai nohn ná khráb','I’ll go to bed, then.')}],end:'You change queues. The one you left starts moving at once.'},
  {say:[
   {me:1,...L('ขอโทษครับ ต่อคิวตรงนี้หรือเปล่าครับ','kǒh-tôhd khráb. dtòh-kiw dtrong-née rǔe bplào khráb?','Excuse me. Is this where I queue?'),no:L('ขอโทษครับ วันนี้วันอะไรครับ','kǒh-tôhd khráb. wan-née wan à-rai khráb?','Excuse me. What day is it today?')},
   L('เปล่าค่ะ พี่รอเพื่อนอยู่ คิวอยู่ทางโน้นค่ะ','bplào khâ. pêe roh pûean yùu. kiw yùu taang nóhn khâ','No, I’m waiting for a friend. The queue’s over there.'),
   {me:1,...L('ทางซ้ายใช่ไหมครับ','taang sáai châi mái khráb?','On the left?'),no:L('สีแดงใช่ไหมครับ','sěe-daeng châi mái khráb?','The red one?')},
   L('ใช่ค่ะ ยาวหน่อยนะคะ','châi khâ. yaao nòi ná khá','That’s it. It’s a bit long.'),
   {me:1,...L('ไม่เป็นไรครับ ขอบคุณครับ','mâi-bpen-rai khráb. kòhb-khun khráb','That’s all right. Thank you.'),no:L('ไม่เผ็ดครับ ขอบคุณครับ','mâi pèd khráb. kòhb-khun khráb','It isn’t spicy. Thank you.')}],end:'It is a bit long. You can’t see the front of it.'}]},
/* food. Women: zauntie zmeera zoffice zpuean zsit */
dish:{title:'What’s that drink?',who:'A customer',goal:'Someone has a drink that looks very good, and you’d like to know what it is.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ อันนี้อะไรครับ น่ากินจัง','kǒh-tôhd khráb. an-née à-rai khráb? nâa gin jang','Excuse me. What’s this? It looks so good.'),no:L('ขอโทษครับ ตรงนี้จอดรถได้ไหมครับ','kǒh-tôhd khráb. dtrong-née jòhd ród dâai mái khráb?','Excuse me. Can I park here?')},
   L('ชามะนาวค่ะ','chaa má-naao khâ','Iced lime tea.'),
   {me:1,...L('หวานไหมครับ','wǎan mái khráb?','Is it sweet?'),no:L('กี่โมงครับ','gèe mohng khráb?','What time is it?')},
   L('นิดหน่อยค่ะ แต่อร่อย','níd-nòi khâ. dtàe à-ròi','A little, but it’s delicious.'),
   {me:1,...L('ร้านไหนครับ','ráan nǎi khráb?','Which stall?'),no:L('วันไหนครับ','wan nǎi khráb?','Which day?')},
   L('ร้านโน้นค่ะ คิวยาวหน่อยนะคะ','ráan nóhn khâ. kiw yaao nòi ná khá','That one over there. The queue’s a bit long.')],end:'You join the queue. It’s a bit long, as promised.'}]},
/* salon. Women: zsit zauntie zmeera zoffice zpuean */
waited:{title:'Have you waited long?',who:'A customer',goal:'You’re both waiting for the hairdresser, and she turns to you.',
 ways:[{say:[
   L('รอนานหรือยังคะ','roh naan rǔe yang khá?','Have you been waiting long?'),
   {me:1,...L('เพิ่งมาครับ','pôeng maa khráb','I’ve only just got here.'),no:L('สองร้อยบาทครับ','sǒng rói bàad khráb','Two hundred baht.')},
   L('รอมาครึ่งชั่วโมงแล้วค่ะ','roh maa krûeng chûa-mohng láew khâ','I’ve been waiting half an hour.'),
   {me:1,...L('โห นานเหมือนกันนะครับ','hǒh. naan mǔean-gan ná khráb','Wow. That’s quite a while.'),no:L('โห ถูกเหมือนกันนะครับ','hǒh. tùug mǔean-gan ná khráb','Wow. That’s quite cheap.')},
   L('นานค่ะ แต่ช่างที่นี่ตัดสวย','naan khâ. dtàe châang têe-nêe dtàd sǔay','It is, but they cut hair beautifully here.'),
   {me:1,...L('งั้นผมรอได้ครับ','ngán phǒm roh dâai khráb','Then I can wait.'),no:L('งั้นผมว่ายน้ำได้ครับ','ngán phǒm wâai-náam dâai khráb','Then I can swim.')}],end:'You both go back to watching the hairdresser, who is in no hurry at all.'}]},
/* mall. Women: zoffice zmeera zpuean zauntie */
suit:{title:'Does this suit me?',who:'A shopper',goal:'A shopper has just tried on a new top, and turns to you.',
 ways:[{say:[
   L('ขอโทษนะคะ ตัวนี้ใส่แล้วดูดีไหมคะ','kǒh-tôhd ná khá. dtua née sài láew duu dee mái khá?','Excuse me. Does this one look good on me?'),
   {me:1,...L('ดูดีครับ สีสวยด้วย','duu dee khráb. sěe sǔay dûay','It does. It’s a nice colour too.'),no:L('ไม่ไกลครับ เดินไปได้','mâi glai khráb. doen bpai dâai','It’s not far. You can walk.')},
   L('ไม่ใหญ่ไปเหรอคะ','mâi yài bpai rǒe khá?','Isn’t it too big?'),
   {me:1,...L('ไม่ครับ พอดีเลย','mâi khráb. poh-dee loei','No, it’s just right.'),no:L('ไม่ครับ ร้านยังไม่เปิด','mâi khráb. ráan yang mâi bpòed','No, the shop isn’t open yet.')},
   L('งั้นเอาตัวนี้แหละ ขอบคุณนะคะ','ngán ao dtua née làe. kòhb-khun ná khá','I’ll take this one, then. Thank you.')],end:'She heads for the till before either of you can change your mind.'}]},
/* bts. ztour (a man) */
siam:{title:'Does this train go to Siam?',who:'A tourist',goal:'A tourist is looking from the map to the train and back again.',
 ways:[{say:[
   L('ขอโทษครับ รถไฟฟ้าไปสยามไหมครับ','kǒh-tôhd khráb. ród-fai-fáa bpai sà-yǎam mái khráb?','Excuse me. Does the train go to Siam?'),
   {me:1,...L('ไปครับ ขึ้นได้เลย','bpai khráb. kûen dâai loei','It does. You can get on.'),no:L('ไม่เผ็ดครับ กินได้เลย','mâi pèd khráb. gin dâai loei','It isn’t spicy. You can eat it.')},
   L('ต้องเปลี่ยนรถไหมครับ','dtông bplìan ród mái khráb?','Do I have to change?'),
   {me:1,...L('ไม่ต้องครับ ลงที่สยามได้เลย','mâi dtông khráb. long têe sà-yǎam dâai loei','No need. Just get off at Siam.'),no:L('ไม่ต้องครับ อาบน้ำแล้ว','mâi dtông khráb. àab-náam láew','No need. I’ve had a shower.')},
   L('ขอบคุณครับ ผมพูดไทยไม่เก่ง','kòhb-khun khráb. phǒm pûud tai mâi gèng','Thank you. I don’t speak Thai well.'),
   {me:1,...L('เก่งแล้วครับ','gèng láew khráb','You speak it well.'),no:L('สุกแล้วครับ','sùg láew khráb','It’s ripe.')}],end:'He gets on, still holding the map, and looking a little taller.'},
  {say:[
   L('ขอโทษครับ รถไฟฟ้าไปสยามไหมครับ','kǒh-tôhd khráb. ród-fai-fáa bpai sà-yǎam mái khráb?','Excuse me. Does the train go to Siam?'),
   {me:1,...L('ฝั่งนี้ไม่ไปครับ ต้องไปฝั่งโน้น','fàng née mâi bpai khráb. dtông bpai fàng nóhn','Not from this side. You need the other side.'),no:L('ร้านนี้ไม่มีครับ ต้องไปตลาด','ráan née mâi mee khráb. dtông bpai dtà-làad','This shop hasn’t got any. You need the market.')},
   L('ไปฝั่งโน้นยังไงครับ','bpai fàng nóhn yang-ngai khráb?','How do I get to the other side?'),
   {me:1,...L('ลงบันไดก่อน แล้วขึ้นอีกฝั่งครับ','long ban-dai gòhn, láew kûen ìig fàng khráb','Down the stairs first, then up the other side.'),no:L('ต้มน้ำก่อน แล้วใส่ไข่ครับ','dtôm náam gòhn, láew sài kài khráb','Boil the water first, then put the egg in.')},
   L('เข้าใจแล้ว ขอบคุณมากครับ','kâo-jai láew. kòhb-khun mâag khráb','I understand. Thank you very much.')],end:'A minute later he’s on the other platform. He waves.'}]},
/* taxi. Men: zman zsitm zolder */
share:{title:'Share a taxi?',who:'A man waiting',goal:'One taxi has stopped, and two of you are waiting. You’re going towards Asoke.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ พี่ไปทางไหนครับ','kǒh-tôhd khráb. pêe bpai taang nǎi khráb?','Excuse me. Which way are you going?'),no:L('ขอโทษครับ พี่ใส่น้ำแข็งไหมครับ','kǒh-tôhd khráb. pêe sài nám-kǎeng mái khráb?','Excuse me. Do you take ice?')},
   L('ไปอโศกครับ','bpai à-sòhg khráb','To Asoke.'),
   {me:1,...L('ทางเดียวกันเลย ไปด้วยกันไหมครับ','taang diaw gan loei. bpai dûay-gan mái khráb?','That’s my way too. Shall we go together?'),no:L('ยังไม่สุกเลย รออีกหน่อยไหมครับ','yang mâi sùg loei. roh ìig nòi mái khráb?','It isn’t ripe yet. Shall we wait a bit longer?')},
   L('ดีครับ หารกันนะ','dee khráb. hǎan gan ná','Good idea. We’ll split it.'),
   {me:1,...L('ได้ครับ คนละครึ่ง','dâai khráb. khon lá krûeng','Fine. Half each.'),no:L('ได้ครับ คนละสี','dâai khráb. khon lá sěe','Fine. A different colour each.')}],end:'You split the fare. The traffic you each get in full.'},
  {say:[
   {me:1,...L('ขอโทษครับ พี่ไปทางไหนครับ','kǒh-tôhd khráb. pêe bpai taang nǎi khráb?','Excuse me. Which way are you going?'),no:L('ขอโทษครับ พี่ใส่น้ำแข็งไหมครับ','kǒh-tôhd khráb. pêe sài nám-kǎeng mái khráb?','Excuse me. Do you take ice?')},
   L('ไปสนามบินครับ กลัวไม่ทัน','bpai sà-nǎam-bin khráb. glua mâi tan','To the airport. I’m afraid I won’t make it.'),
   {me:1,...L('คนละทางเลย พี่ไปก่อนเลยครับ','khon lá taang loei. pêe bpai gòhn loei khráb','That’s not my way at all. You go first.'),no:L('คนละสีเลย พี่ซักก่อนเลยครับ','khon lá sěe loei. pêe ság gòhn loei khráb','They’re completely different colours. You wash first.')},
   L('จริงเหรอครับ ขอบคุณมากนะครับ','jing rǒe khráb? kòhb-khun mâag ná khráb','Really? Thank you so much.'),
   {me:1,...L('ไม่เป็นไรครับ โชคดีนะครับ','mâi-bpen-rai khráb. chôhg-dee ná khráb','That’s all right. Good luck.'),no:L('ไม่เป็นไรครับ ผมไม่หิว','mâi-bpen-rai khráb. phǒm mâi hǐu','That’s all right. I’m not hungry.')}],end:'He’s in the taxi before you’ve finished speaking. There will be another one.'}]},
/* condo. Women: zoffice zmeera zpuean zauntie */
holdlift:{title:'Hold the lift',who:'A neighbour',goal:'You’re in the lift, and someone is hurrying across the lobby.',
 ways:[{say:[
   L('รอด้วยค่ะ','roh dûay khâ','Hold the lift, please.'),
   {me:1,...L('มาเลยครับ ไม่ต้องรีบ','maa loei khráb. mâi dtông rêeb','Come on in. There’s no rush.'),no:L('หมดแล้วครับ ไม่มีแล้ว','mòd láew khráb. mâi mee láew','Sold out. There aren’t any left.')},
   L('ขอบคุณมากค่ะ','kòhb-khun mâag khâ','Thank you so much.'),
   {me:1,...L('ไปชั้นไหนครับ','bpai chán nǎi khráb?','Which floor?'),no:L('ใส่ไซส์ไหนครับ','sài sái nǎi khráb?','What size do you wear?')},
   L('ชั้นแปดค่ะ','chán bpàed khâ','Eight, please.'),
   {me:1,...L('ได้ครับ กดให้แล้วครับ','dâai khráb. gòd hâi láew khráb','Sure. I’ve pressed it for you.'),no:L('ได้ครับ กินให้แล้วครับ','dâai khráb. gin hâi láew khráb','Sure. I’ve eaten it for you.')}],end:'You ride up in silence, both watching the numbers.'}]},
/* clinic. Men: zsitm zman zolder */
seat:{title:'Is this seat free?',who:'A man waiting',goal:'The waiting room is nearly full. There’s an empty seat next to him.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ นั่งตรงนี้ได้ไหมครับ','kǒh-tôhd khráb. nâng dtrong-née dâai mái khráb?','Excuse me. Can I sit here?'),no:L('ขอโทษครับ ปลูกผักตรงนี้ได้ไหมครับ','kǒh-tôhd khráb. bplùug pàg dtrong-née dâai mái khráb?','Excuse me. Can I grow vegetables here?')},
   L('ได้ครับ ว่างอยู่ครับ','dâai khráb. wâang yùu khráb','You can. It’s free.'),
   {me:1,...L('ขอบคุณครับ รอนานไหมครับ','kòhb-khun khráb. roh naan mái khráb?','Thank you. Is it a long wait?'),no:L('ขอบคุณครับ ไปทะเลไหมครับ','kòhb-khun khráb. bpai tá-lay mái khráb?','Thank you. Shall we go to the sea?')},
   L('ไม่นานครับ เหลืออีกสองคน','mâi naan khráb. lǔea ìig sǒng khon','Not long. There are two more people.'),
   {me:1,...L('ก็เร็วดีนะครับ','gôh reo dee ná khráb','That’s pretty quick.'),no:L('ก็หวานดีนะครับ','gôh wǎan dee ná khráb','That’s nice and sweet.')}],end:'You sit down. Two people can take longer than you’d think.'},
  {say:[
   {me:1,...L('ขอโทษครับ ตรงนี้มีคนนั่งไหมครับ','kǒh-tôhd khráb. dtrong-née mee khon nâng mái khráb?','Excuse me. Is anyone sitting here?'),no:L('ขอโทษครับ ตรงนี้มีปลาไหมครับ','kǒh-tôhd khráb. dtrong-née mee bplaa mái khráb?','Excuse me. Are there any fish here?')},
   L('มีครับ แฟนไปเข้าห้องน้ำ','mee khráb. faen bpai kâo hôhng-náam','Yes. My partner’s gone to the toilet.'),
   {me:1,...L('ไม่เป็นไรครับ ผมยืนได้','mâi-bpen-rai khráb. phǒm yuen dâai','That’s all right. I can stand.'),no:L('ไม่เป็นไรครับ ผมว่ายน้ำได้','mâi-bpen-rai khráb. phǒm wâai-náam dâai','That’s all right. I can swim.')},
   L('ตรงโน้นว่างนะครับ','dtrong nóhn wâang ná khráb','There’s a free one over there.'),
   {me:1,...L('จริงด้วย ขอบคุณครับ','jing dûay. kòhb-khun khráb','So there is. Thank you.'),no:L('แพงไป ไม่เอาครับ','paeng bpai. mâi ao khráb','Too expensive. No, thanks.')}],end:'You take the other seat. If anything, it’s the better one.'}]},
/* hospital. Women: znurse */
findlift:{title:'Where’s the lift?',who:'A nurse',goal:'You need the third floor, and you can’t see a lift.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ ลิฟต์อยู่ทางไหนครับ','kǒh-tôhd khráb. líb yùu taang nǎi khráb?','Excuse me. Which way is the lift?'),no:L('ขอโทษครับ รองเท้าลดไหมครับ','kǒh-tôhd khráb. rohng-táao lód mái khráb?','Excuse me. Is there anything off the shoes?')},
   L('ตรงไป แล้วเลี้ยวซ้ายค่ะ จะไปชั้นไหนคะ','dtrong-bpai, láew líaw sáai khâ. jà bpai chán nǎi khá?','Straight on, then left. Which floor do you want?'),
   {me:1,...L('ชั้นสามครับ','chán sǎam khráb','The third floor.'),no:L('สามร้อยครับ','sǎam rói khráb','Three hundred.')},
   L('ชั้นสามขึ้นบันไดเลื่อนก็ได้ค่ะ ใกล้กว่า','chán sǎam kûen ban-dai-lûean gôh dâai khâ. glâi gwàa','For the third you can take the escalator. It’s closer.'),
   {me:1,...L('ไปทางเดียวกันไหมครับ','bpai taang diaw gan mái khráb?','Is it the same way?'),no:L('ใส่น้ำตาลเยอะไหมครับ','sài nám-dtaan yóe mái khráb?','Does it have a lot of sugar in it?')},
   L('ค่ะ อยู่ก่อนถึงลิฟต์','khâ. yùu gòhn tǔeng líb','Yes. It’s just before the lift.')],end:'You take the escalator, and see the lift on the way.'}]},
/* bank. Women: zauntie zmeera zoffice zsit */
number:{title:'What number are you?',who:'A customer',goal:'Everyone has a ticket, and she wants to know how near the front you are.',
 ways:[{say:[
   L('ขอโทษนะคะ ได้คิวที่เท่าไหร่คะ','kǒh-tôhd ná khá. dâai kiw têe tâo-rài khá?','Excuse me. What number did you get?'),
   {me:1,...L('ห้าสิบสามครับ','hâa-sìb-sǎam khráb','Fifty-three.'),no:L('ห้าโมงเย็นครับ','hâa mohng yen khráb','Five in the afternoon.')},
   L('ของพี่ห้าสิบ รอนานมากเลย','kǒhng pêe hâa-sìb. roh naan mâag loei','Mine’s fifty. I’ve been waiting ages.'),
   {me:1,...L('อีกเดี๋ยวก็ถึงคิวพี่แล้วครับ','ìig dǐaw gôh tǔeng kiw pêe láew khráb','It’ll be your turn soon.'),no:L('อีกเดี๋ยวก็ถึงทะเลแล้วครับ','ìig dǐaw gôh tǔeng tá-lay láew khráb','We’ll be at the sea soon.')},
   L('วันนี้คนเยอะจัง','wan-née khon yóe jang','It’s so busy today.'),
   {me:1,...L('ตอนเช้าคนน้อยกว่าไหมครับ','dtohn-cháo khon nói gwàa mái khráb?','Is it quieter in the morning?'),no:L('ตอนเช้าเสื้อถูกกว่าไหมครับ','dtohn-cháo sûea tùug gwàa mái khráb?','Are shirts cheaper in the morning?')},
   L('น้อยกว่าค่ะ แต่พี่ตื่นไม่ไหว','nói gwàa khâ. dtàe pêe dtùen mâi wǎi','It is, but I can’t get up that early.')],end:'Nobody is called for the next ten minutes.'}]},
/* gym. zfit (a man) */
using:{title:'Are you using this?',who:'A man at the gym',goal:'You’d like to use the running machine, but he’s standing right beside it.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ เครื่องนี้ใช้อยู่ไหมครับ','kǒh-tôhd khráb. krûeang née chái yùu mái khráb?','Excuse me. Are you using this machine?'),no:L('ขอโทษครับ เครื่องนี้ซักผ้าได้ไหมครับ','kǒh-tôhd khráb. krûeang née ság pâa dâai mái khráb?','Excuse me. Can this machine wash clothes?')},
   L('อีกห้านาทีครับ','ìig hâa naa-tee khráb','Five more minutes.'),
   {me:1,...L('ตามสบายครับ','dtaam-sà-baai khráb','Take your time.'),no:L('เช็คบิลด้วยครับ','chég-bin dûay khráb','Can I have the bill, please?')},
   L('เสร็จแล้วครับ เชิญเลย','sèd láew khráb. choen loei','I’m done. It’s all yours.'),
   {me:1,...L('ขอบคุณครับ วิ่งกี่กิโลครับ','kòhb-khun khráb. wîng gèe gì-loh khráb?','Thank you. How many kilometres did you run?'),no:L('ขอบคุณครับ โลละเท่าไหร่ครับ','kòhb-khun khráb. loh lá tâo-rài khráb?','Thank you. How much is it a kilo?')},
   L('ห้ากิโลครับ วิ่งช้าๆ ก็ได้นะ','hâa gì-loh khráb. wîng cháa-cháa gôh dâai ná','Five. You can run slowly.')],end:'You run slowly. Then you run more slowly.'}]},
/* massage. Women: zsit zoffice zmeera zpuean zauntie */
firsttime:{title:'Is this your first time?',who:'A customer',goal:'You’re both waiting for a massage, and she looks very much at home.',
 ways:[{say:[
   {me:1,...L('มาร้านนี้ครั้งแรกหรือเปล่าครับ','maa ráan née kráng râeg rǔe bplào khráb?','Is this your first time here?'),no:L('ตัวนี้มีสีขาวหรือเปล่าครับ','dtua née mee sěe-kǎaw rǔe bplào khráb?','Does this one come in white?')},
   L('เปล่าค่ะ มาทุกอาทิตย์เลย','bplào khâ. maa túg aa-tíd loei','No. I come every week.'),
   {me:1,...L('เขานวดแรงไหมครับ','káo nûad raeng mái khráb?','Do they press hard?'),no:L('เขาขายไข่ไหมครับ','káo kǎai kài mái khráb?','Do they sell eggs?')},
   L('แรงค่ะ ถ้าเจ็บก็บอกเขาว่า เบาๆ','raeng khâ. tâa jèb gôh bòhg káo wâa bao-bao','They do. If it hurts, just tell them “gently”.'),
   {me:1,...L('ขอบคุณครับ ผมจะจำไว้','kòhb-khun khráb. phǒm jà jam wái','Thank you. I’ll remember that.'),no:L('ขอบคุณครับ ผมจะกินให้หมด','kòhb-khun khráb. phǒm jà gin hâi mòd','Thank you. I’ll eat it all up.')}],end:'You practise the word a few times in your head, just in case.'}]},
/* immig. ztour (a man) */
pen:{title:'Borrow a pen',who:'A tourist',goal:'A tourist has a form to fill in and nothing to fill it in with.',
 ways:[{say:[
   L('ขอโทษครับ มีปากกาไหมครับ','kǒh-tôhd khráb. mee bpàag-gaa mái khráb?','Excuse me. Do you have a pen?'),
   {me:1,...L('มีครับ ใช้ได้เลย','mee khráb. chái dâai loei','I do. Go ahead and use it.'),no:L('มีครับ แต่เผ็ดมาก','mee khráb. dtàe pèd mâag','I do, but it’s very spicy.')},
   L('ขอบคุณครับ ตรงนี้เขียนอะไรครับ','kòhb-khun khráb. dtrong-née kǐan à-rai khráb?','Thank you. What do I write here?'),
   {me:1,...L('เขียนที่อยู่ในไทยครับ','kǐan têe-yùu nai tai khráb','Your address in Thailand.'),no:L('ใส่น้ำแข็งเยอะๆ ครับ','sài nám-kǎeng yóe-yóe khráb','Put in lots of ice.')},
   L('เสร็จแล้วครับ คืนปากกาครับ','sèd láew khráb. kuen bpàag-gaa khráb','Finished. Here’s your pen back.'),
   {me:1,...L('โชคดีนะครับ','chôhg-dee ná khráb','Good luck.'),no:L('ฝันดีนะครับ','fǎn dee ná khráb','Good night.')}],end:'You get your pen back, which doesn’t always happen here.'}]},
/* cafeopen. Women: zmeera zoffice zpuean zauntie zsit */
recommend:{title:'What’s good here?',who:'A customer',goal:'You can’t decide what to have, and she looks as if she comes here a lot.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ ร้านนี้อะไรอร่อยครับ','kǒh-tôhd khráb. ráan née à-rai à-ròi khráb?','Excuse me. What’s good here?'),no:L('ขอโทษครับ รถคันนี้ของใครครับ','kǒh-tôhd khráb. ród kan née kǒhng krai khráb?','Excuse me. Whose car is this?')},
   L('ชาไทยค่ะ หวานน้อยกำลังดี','chaa tai khâ. wǎan nói gam-lang-dee','The Thai tea. Less sweet is just right.'),
   {me:1,...L('แล้วขนมล่ะครับ','láew kà-nǒm lâ khráb?','And what about something to eat?'),no:L('แล้วรองเท้าล่ะครับ','láew rohng-táao lâ khráb?','And what about the shoes?')},
   L('เค้กมะพร้าวค่ะ แต่หมดเร็วนะคะ','kég má-práaw khâ. dtàe mòd reo ná khá','The coconut cake, but it sells out fast.'),
   {me:1,...L('งั้นต้องรีบสั่งครับ','ngán dtông rêeb sàng khráb','I’d better order quickly, then.'),no:L('งั้นต้องรีบนอนครับ','ngán dtông rêeb nohn khráb','I’d better get to bed, then.')}],end:'You order the coconut cake. She looks at it for slightly too long.'}]},
/* family. Women: zauntie */
shoes:{title:'Where do my shoes go?',who:'An auntie at the house',goal:'You’ve just arrived at the house, and there’s a row of shoes by the steps.',
 ways:[{say:[
   {me:1,...L('วางรองเท้าตรงไหนครับ','waang rohng-táao dtrong nǎi khráb?','Where do I put my shoes?'),no:L('จอดเรือตรงไหนครับ','jòhd ruea dtrong nǎi khráb?','Where do I park the boat?')},
   L('ตรงบันไดได้เลยจ้ะ','dtrong ban-dai dâai loei jâ','Just there by the steps.'),
   {me:1,...L('ตรงนี้ได้ไหมครับ','dtrong-née dâai mái khráb?','Is here all right?'),no:L('พรุ่งนี้ได้ไหมครับ','prûng-née dâai mái khráb?','Is tomorrow all right?')},
   L('ได้จ้ะ ระวังหมานะ มันชอบคาบไป','dâai jâ. rá-wang mǎa ná. man chôhb kâab bpai','That’s fine. Watch out for the dog. It likes to carry them off.'),
   {me:1,...L('งั้นวางสูงๆ ดีกว่าครับ','ngán waang sǔung-sǔung dee gwàa khráb','Then I’d better put them up high.'),no:L('งั้นเปิดแอร์ดีกว่าครับ','ngán bpòed ae dee gwàa khráb','Then I’d better turn on the air conditioner.')}],end:'You put them up high. Everyone else’s are on the ground, but you were warned.'}]},
/* hlaundry. Women: zauntie zmeera zpuean zoffice */
balcony:{title:'Hello from the roof',who:'A neighbour',goal:'Your neighbour is up on the roof across the way, and calls hello.',
 ways:[{say:[
   L('สวัสดีค่ะ ตากผ้าอยู่เหรอคะ','sà-wàd-dee khâ. dtàag pâa yùu rǒe khá?','Hello. Hanging out your washing?'),
   {me:1,...L('สวัสดีครับ วันนี้อากาศดีนะครับ','sà-wàd-dee khráb. wan-née aa-gàad dee ná khráb','Hello. Nice weather today.'),no:L('สวัสดีครับ ขอเมนูหน่อยครับ','sà-wàd-dee khráb. kǒh may-nuu nòi khráb','Hello. Can I have the menu, please?')},
   L('ดีค่ะ แต่เดี๋ยวฝนน่าจะตก','dee khâ. dtàe dǐaw fǒn nâa-jà dtòg','It is, but it’ll probably rain soon.'),
   {me:1,...L('งั้นต้องรีบเก็บครับ','ngán dtông rêeb gèb khráb','I’d better get it in quickly, then.'),no:L('งั้นต้องใส่เกลือครับ','ngán dtông sài gluea khráb','It needs salt, then.')},
   L('ถ้าฝนมา เดี๋ยวตะโกนบอกนะคะ','tâa fǒn maa, dǐaw dtà-gohn bòhg ná khá','If it starts, I’ll give you a shout.')],end:'You believe her. She has the voice for it.'},
  {say:[
   L('สวัสดีค่ะ ถุงเท้าข้างนี้ของคุณหรือเปล่าคะ','sà-wàd-dee khâ. tǔng-táao kâang née kǒhng khun rǔe bplào khá?','Hello. Is this sock yours?'),
   {me:1,...L('ใช่ครับ ของผมเอง','châi khráb. kǒhng phǒm ayng','Yes, that’s mine.'),no:L('ใช่ครับ เลี้ยวซ้ายเลย','châi khráb. líaw sáai loei','Yes. Turn left here.')},
   L('มันปลิวมาค่ะ เดี๋ยวโยนไปให้นะคะ','man bpliw maa khâ. dǐaw yohn bpai hâi ná khá','It blew over here. I’ll throw it across.'),
   {me:1,...L('โยนมาเลยครับ','yohn maa loei khráb','Go on, throw it.'),no:L('ชิมได้เลยครับ','chim dâai loei khráb','Go on, taste it.')},
   L('รับดีๆ นะคะ','ráb dee-dee ná khá','Catch it properly.')],end:'You catch it. That makes a pair again.'}]},
/* hdoor. zdeliv (a man) */
parcel:{title:'A parcel for next door',who:'A delivery rider',goal:'There’s a rider at your door with a parcel, and it isn’t for you.',
 ways:[{say:[
   L('สวัสดีครับ พัสดุของห้องข้างๆ ฝากไว้ก่อนได้ไหมครับ','sà-wàd-dee khráb. pád-sà-dù kǒhng hôhng kâang-kâang. fàag wái gòhn dâai mái khráb?','Hello. It’s a parcel for next door. Could I leave it with you?'),
   {me:1,...L('ได้ครับ เดี๋ยวเอาไปให้เขาเอง','dâai khráb. dǐaw ao bpai hâi káo ayng','Sure. I’ll take it round to them myself.'),no:L('ได้ครับ แต่ไม่ใส่พริกนะครับ','dâai khráb. dtàe mâi sài príg ná khráb','Sure, but no chilli.')},
   L('ขอบคุณครับ เซ็นชื่อตรงนี้ครับ','kòhb-khun khráb. sen chûe dtrong-née khráb','Thank you. Sign here, please.'),
   {me:1,...L('มีปากกาไหมครับ','mee bpàag-gaa mái khráb?','Have you got a pen?'),no:L('มีห้องว่างไหมครับ','mee hôhng-wâang mái khráb?','Have you got a room free?')},
   L('ไม่ต้องครับ ใช้นิ้วได้เลย','mâi dtông khráb. chái níw dâai loei','No need. Just use your finger.')],end:'You sign with a finger. It doesn’t look like anybody’s name.'},
  {say:[
   L('สวัสดีครับ พัสดุของห้องข้างๆ ฝากไว้ก่อนได้ไหมครับ','sà-wàd-dee khráb. pád-sà-dù kǒhng hôhng kâang-kâang. fàag wái gòhn dâai mái khráb?','Hello. It’s a parcel for next door. Could I leave it with you?'),
   {me:1,...L('ขอโทษครับ ผมกำลังจะออกไปครับ','kǒh-tôhd khráb. phǒm gam-lang jà òhg bpai khráb','Sorry, I’m just about to go out.'),no:L('ขอโทษครับ เสื้อตัวนี้เล็กไปครับ','kǒh-tôhd khráb. sûea dtua née lég bpai khráb','Sorry, this shirt’s too small.')},
   L('ไม่เป็นไรครับ งั้นวางไว้หน้าห้องเขาดีไหมครับ','mâi-bpen-rai khráb. ngán waang wái nâa hôhng káo dee mái khráb?','No problem. Should I leave it outside their door, then?'),
   {me:1,...L('โทรถามเขาก่อนดีกว่าครับ','toh tǎam káo gòhn dee gwàa khráb','Better to ring and ask them first.'),no:L('ต้มน้ำก่อนดีกว่าครับ','dtôm náam gòhn dee gwàa khráb','Better to boil the water first.')},
   L('ครับ เดี๋ยวโทรเลย','khráb. dǐaw toh loei','Right. I’ll ring now.')],end:'He rings. You can hear the phone going, on the other side of their door.'}]},
/* farm. zsuan (a man) */
growing:{title:'What are you growing?',who:'A gardener',goal:'He’s been bent over the same row all morning, and you’d like to know what’s in it.',
 ways:[{say:[
   {me:1,...L('ลุงปลูกอะไรอยู่ครับ','lung bplùug à-rai yùu khráb?','What are you growing, uncle?'),no:L('ลุงใส่เสื้อเบอร์อะไรครับ','lung sài sûea boe à-rai khráb?','What size shirt do you wear, uncle?')},
   L('พริกครับ เพิ่งปลูกเมื่อเช้า','príg khráb. pôeng bplùug mûea-cháo','Chillies. I only planted them this morning.'),
   {me:1,...L('กี่เดือนถึงจะเก็บได้ครับ','gèe duean tǔeng jà gèb dâai khráb?','How many months before you can pick them?'),no:L('กี่โมงถึงจะนอนได้ครับ','gèe mohng tǔeng jà nohn dâai khráb?','What time can I finally go to bed?')},
   L('สองเดือนกว่า ถ้าฝนดี','sǒng duean gwàa, tâa fǒn dee','A bit over two months, if the rain’s good.'),
   {me:1,...L('ปลูกเองอร่อยกว่านะครับ','bplùug ayng à-ròi gwàa ná khráb','They taste better when you grow them yourself.'),no:L('เดินเองถูกกว่านะครับ','doen ayng tùug gwàa ná khráb','It’s cheaper to walk there yourself.')},
   L('ใช่ เก็บได้แล้วจะแบ่งให้','châi. gèb dâai láew jà bàeng hâi','That’s right. When they’re ready I’ll give you some.')],end:'That’s a promise, more or less. He goes back to his row.'}]},
/* market. Women: zauntie zmeera zoffice zpuean */
cheaper:{title:'Is it cheaper over there?',who:'A shopper',goal:'She’s seen you walking round the stalls, and wants to know what you know.',
 ways:[{say:[
   L('ขอโทษนะคะ ร้านโน้นถูกกว่าไหมคะ','kǒh-tôhd ná khá. ráan nóhn tùug gwàa mái khá?','Excuse me. Is that stall over there cheaper?'),
   {me:1,...L('ถูกกว่าห้าบาทครับ','tùug gwàa hâa bàad khráb','It’s five baht cheaper.'),no:L('สูงกว่าห้าชั้นครับ','sǔung gwàa hâa chán khráb','It’s five floors taller.')},
   L('จริงเหรอ แล้วของสดไหมคะ','jing rǒe? láew kǒhng sòd mái khá?','Really? And is it all fresh?'),
   {me:1,...L('สดเหมือนกันครับ','sòd mǔean-gan khráb','It’s just as fresh.'),no:L('เสียงดังเหมือนกันครับ','sǐang-dang mǔean-gan khráb','It’s just as noisy.')},
   L('งั้นไปร้านโน้นดีกว่า ขอบคุณค่ะ','ngán bpai ráan nóhn dee gwàa. kòhb-khun khâ','I’d better go over there, then. Thank you.')],end:'Off she goes. Best not to look at the seller for a moment.'}]},
/* kitchen (the noodle shop). Men: zman zsitm zboy zolder */
chilli:{title:'Pass the chilli',who:'A customer',goal:'Your noodles need something, and the chilli is on his side of the table.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ ขอพริกหน่อยครับ','kǒh-tôhd khráb. kǒh príg nòi khráb','Excuse me. Could I have the chilli?'),no:L('ขอโทษครับ ขอผ้าห่มหน่อยครับ','kǒh-tôhd khráb. kǒh pâa-hòm nòi khráb','Excuse me. Could I have a blanket?')},
   L('พริกป่นหรือพริกน้ำส้มครับ','príg-bpòn rǔe príg-nám-sôm khráb?','The dried chilli, or the one in vinegar?'),
   {me:1,...L('พริกป่นครับ','príg-bpòn khráb','The dried chilli.'),no:L('วันจันทร์ครับ','wan-jan khráb','Monday.')},
   L('นี่ครับ ระวังนะครับ เผ็ดจริง','nêe khráb. rá-wang ná khráb. pèd jing','Here you go. Careful, it really is hot.'),
   {me:1,...L('ขอบคุณครับ นิดเดียวพอ','kòhb-khun khráb. níd-diaw poh','Thank you. Just a tiny bit will do.'),no:L('ขอบคุณครับ สองคืนพอ','kòhb-khun khráb. sǒng kuen poh','Thank you. Two nights will do.')}],end:'A tiny bit does do. It would have done for the whole table.'}]},
/* garage. Men: zman zsitm zolder zboy */
howlong:{title:'How long will it take?',who:'A customer',goal:'You’re both waiting at the garage, and he thinks you may know more than he does.',
 ways:[{say:[
   L('ขอโทษครับ ช่างบอกไหมครับ ว่าต้องรอนานแค่ไหน','kǒh-tôhd khráb. châang bòhg mái khráb, wâa dtông roh naan kâe-nǎi?','Excuse me. Did the mechanic say how long we’ll have to wait?'),
   {me:1,...L('ประมาณหนึ่งชั่วโมงครับ','bprà-maan nùeng chûa-mohng khráb','About an hour.'),no:L('ประมาณสองกิโลครับ','bprà-maan sǒng gì-loh khráb','About two kilos.')},
   L('โห รถเยอะเหรอครับ','hǒh. ród yóe rǒe khráb?','Wow. Are there a lot of cars?'),
   {me:1,...L('ครับ มีรออยู่สองคัน','khráb. mee roh yùu sǒng kan','Yes. There are two waiting.'),no:L('ครับ มีห้องน้ำสองห้อง','khráb. mee hôhng-náam sǒng hôhng','Yes. There are two bathrooms.')},
   L('งั้นไปหาอะไรกินก่อนดีกว่า','ngán bpai hǎa à-rai gin gòhn dee gwàa','Then I’d better go and find something to eat.')],end:'He goes off to eat. An hour has room for a very good lunch.'}]},
/* temple. Women: zauntie zmeera zpuean */
photo:{title:'Can I take a photo?',who:'A visitor',goal:'You’d like a photo, but you’re not sure it’s allowed.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ ตรงนี้ถ่ายรูปได้ไหมครับ','kǒh-tôhd khráb. dtrong-née tàai-rûub dâai mái khráb?','Excuse me. Can I take photos here?'),no:L('ขอโทษครับ ตรงนี้ซักผ้าได้ไหมครับ','kǒh-tôhd khráb. dtrong-née ság pâa dâai mái khráb?','Excuse me. Can I wash clothes here?')},
   L('ได้ค่ะ ถ่ายได้เลย','dâai khâ. tàai dâai loei','You can. Go ahead.'),
   {me:1,...L('ข้างในก็ได้เหรอครับ','kâang-nai gôh dâai rǒe khráb?','Inside too?'),no:L('วันจันทร์ก็หยุดเหรอครับ','wan-jan gôh yùd rǒe khráb?','You’re closed on Mondays too?')},
   L('ได้ค่ะ แต่ถอดรองเท้าก่อนนะคะ','dâai khâ. dtàe tòhd rohng-táao gòhn ná khá','You can, but take your shoes off first.'),
   {me:1,...L('ได้ครับ ขอบคุณครับ','dâai khráb. kòhb-khun khráb','I will. Thank you.'),no:L('แพงไป ไม่เอาครับ','paeng bpai. mâi ao khráb','Too expensive. No, thanks.')}],end:'You take your photo. The shoes are in the corner of it.'},
  {say:[
   {me:1,...L('ขอโทษครับ ข้างในถ่ายรูปได้ไหมครับ','kǒh-tôhd khráb. kâang-nai tàai-rûub dâai mái khráb?','Excuse me. Can I take photos inside?'),no:L('ขอโทษครับ ข้างในมีที่จอดรถไหมครับ','kǒh-tôhd khráb. kâang-nai mee têe jòhd ród mái khráb?','Excuse me. Is there parking inside?')},
   L('ข้างในไม่ได้ค่ะ ข้างนอกได้','kâang-nai mâi dâai khâ. kâang-nôhg dâai','Not inside. Outside is fine.'),
   {me:1,...L('ครับ งั้นถ่ายข้างนอกก็พอ','khráb. ngán tàai kâang-nôhg gôh poh','Right. Outside will do, then.'),no:L('ครับ งั้นเอาไก่สองชิ้นก็พอ','khráb. ngán ao gài sǒng chín gôh poh','Right. Two pieces of chicken will do, then.')},
   L('ถ่ายให้ไหมคะ','tàai hâi mái khá?','Shall I take one of you?'),
   {me:1,...L('ขอบคุณครับ กดตรงนี้ครับ','kòhb-khun khráb. gòd dtrong-née khráb','Thank you. Press here.'),no:L('ขอบคุณครับ จอดตรงนี้ครับ','kòhb-khun khráb. jòhd dtrong-née khráb','Thank you. Stop here.')},
   L('หนึ่ง สอง สาม ยิ้มหน่อยค่ะ','nùeng, sǒng, sǎam. yím nòi khâ','One, two, three. Smile.')],end:'She takes eleven. Her thumb is in three of them.'}]},
/* vans. Women: zoffice zmeera zpuean zauntie */
vanleft:{title:'Has the van left?',who:'A passenger',goal:'She’s come running up to the vans with her bag, and you were here first.',
 ways:[{say:[
   L('ขอโทษค่ะ รถตู้ออกไปหรือยังคะ','kǒh-tôhd khâ. ród-dtûu òhg bpai rǔe yang khá?','Excuse me. Has the van left yet?'),
   {me:1,...L('ยังครับ รอคนเต็มก่อน','yang khráb. roh khon dtem gòhn','Not yet. It’s waiting until it’s full.'),no:L('ยังครับ รอให้สุกก่อน','yang khráb. roh hâi sùg gòhn','Not yet. Wait until it’s ripe.')},
   L('โชคดีจัง นึกว่าไม่ทันแล้ว','chôhg-dee jang. núeg wâa mâi tan láew','That’s lucky. I thought I’d missed it.'),
   {me:1,...L('ยังมีที่นั่งอยู่ครับ','yang mee têe-nâng yùu khráb','There are still seats.'),no:L('ยังมีข้าวอยู่ครับ','yang mee kâaw yùu khráb','There’s still some rice.')},
   L('ขอบคุณค่ะ เหนื่อยเลย','kòhb-khun khâ. nùeay loei','Thank you. I’m worn out.')],end:'She gets a seat and her breath back. The van still isn’t full.'},
  {say:[
   L('ขอโทษค่ะ รถตู้ออกไปหรือยังคะ','kǒh-tôhd khâ. ród-dtûu òhg bpai rǔe yang khá?','Excuse me. Has the van left yet?'),
   {me:1,...L('เพิ่งออกไปเมื่อกี้ครับ','pôeng òhg bpai mûea-gêe khráb','It left just a moment ago.'),no:L('เพิ่งกินไปเมื่อกี้ครับ','pôeng gin bpai mûea-gêe khráb','I ate it just a moment ago.')},
   L('อ้าว คันต่อไปกี่โมงคะ','âaw. kan dtòh-bpai gèe mohng khá?','Oh no. What time’s the next one?'),
   {me:1,...L('อีกครึ่งชั่วโมงครับ','ìig krûeng chûa-mohng khráb','In half an hour.'),no:L('อีกครึ่งกิโลครับ','ìig krûeng gì-loh khráb','Another half a kilo.')},
   L('งั้นนั่งรอก่อนดีกว่า ขอบคุณค่ะ','ngán nâng roh gòhn dee gwàa. kòhb-khun khâ','I’d better sit and wait, then. Thank you.')],end:'She sits down on her bag. She’ll be first for the next one.'}]},
/* roadside. Men: zolder zman zsuan */
whereyou:{title:'Where are you from?',who:'A man at the roadside',goal:'You’ve stopped for a rest on the way from Bangkok, and he’s curious.',
 ways:[{say:[
   L('มาจากไหนครับ','maa jàag nǎi khráb?','Where have you come from?'),
   {me:1,...L('มาจากกรุงเทพฯ ครับ','maa jàag grung-tâyb khráb','From Bangkok.'),no:L('อยู่ในตู้เย็นครับ','yùu nai dtûu-yen khráb','It’s in the fridge.')},
   L('โห ไกลนะ นั่งรถนานไหม','hǒh. glai ná. nâng ród naan mái?','Wow, that’s far. Was it a long drive?'),
   {me:1,...L('หลายชั่วโมงครับ','lǎai chûa-mohng khráb','Quite a few hours.'),no:L('หลายสีครับ','lǎai sěe khráb','Quite a few colours.')},
   L('งั้นพักก่อน ไม่ต้องรีบไป','ngán pág gòhn. mâi dtông rêeb bpai','Have a rest, then. No need to rush off.'),
   {me:1,...L('ครับ ที่นี่อากาศดีมาก','khráb. têe-nêe aa-gàad dee mâag','I will. The air’s lovely here.'),no:L('ครับ ที่นี่ไม่รับบัตร','khráb. têe-nêe mâi ráb bàd','Yes. They don’t take cards here.')}],end:'He nods slowly, as though he’d arranged the air himself.'}]},
/* guest. Women: zmeera zpuean zoffice zsit */
today:{title:'Where did you go today?',who:'A guest',goal:'Another guest has just come back, with wet hair and tired feet.',
 ways:[{say:[
   {me:1,...L('วันนี้ไปเที่ยวไหนมาครับ','wan-née bpai tîaw nǎi maa khráb?','Where did you go today?'),no:L('วันนี้ลดกี่บาทครับ','wan-née lód gèe bàad khráb?','How many baht off is it today?')},
   L('ไปน้ำตกมาค่ะ สวยมาก','bpai nám-dtòg maa khâ. sǔay mâag','To the waterfall. It’s beautiful.'),
   {me:1,...L('น้ำเย็นไหมครับ','náam yen mái khráb?','Was the water cold?'),no:L('ใส่ไข่ไหมครับ','sài kài mái khráb?','Do you want egg in it?')},
   L('เย็นมากค่ะ แต่ทางขึ้นชันหน่อย','yen mâag khâ. dtàe taang kûen chan nòi','Very. But the way up is a bit steep.'),
   {me:1,...L('ต้องเดินนานไหมครับ','dtông doen naan mái khráb?','Is it a long walk?'),no:L('ต้องต้มนานไหมครับ','dtông dtôm naan mái khráb?','Does it need boiling for long?')},
   L('ครึ่งชั่วโมงค่ะ ใส่รองเท้าดีๆ นะคะ','krûeng chûa-mohng khâ. sài rohng-táao dee-dee ná khá','Half an hour. Wear good shoes.')],end:'You look at your shoes. They’ll have to do.'}]}
});
(MORE.gloss??=[]).push(`séd|เซต|set (of an exercise)
dtaam-sà-baai|ตามสบาย|take your time; make yourself at home
kâab|คาบ|carry in the mouth
bpliw|ปลิว|blow about in the wind
chan|ชัน|steep
sái|ไซส์|size
hǎan|หาร|split (a bill); divide
à-sòhg|อโศก|Asoke (an area of Bangkok)
gam-lang-dee|กำลังดี|just right
príg-bpòn|พริกป่น|dried chilli powder
príg-nám-sôm|พริกน้ำส้ม|sliced chillies in vinegar
sǔung-sǔung|สูงๆ|high up
dtà-gohn|ตะโกน|shout
yohn|โยน|throw (to someone)
níw|นิ้ว|finger
hâa-sìb-sǎam|ห้าสิบสาม|fifty-three
wan-jan|วันจันทร์|Monday`);
// CONTENT ONLY. The rest of the café story: what each episode opens and closes with, the scenes, what each character knows, examples and notes for its words.
// Scene lines: [who, line] is said to you; [what is going on, right answer, [wrong answer, why], [wrong answer, why]] is your turn. L(Thai, romanised, English) is from words.js.
MORE.cafe={eps:{
 keys:{story:'A knock at the door. It’s Pêe Wǎan from the flat below, with a bunch of keys in her hand and dust in her hair. On Friday she left her job in accounts. This morning she took the empty shop at the end of the soi. It used to sell wedding dresses, and somebody has been left behind.',
  intro:L('พี่ลาออกแล้วนะ พี่จะเปิดร้านกาแฟ','pêe laa-òhg láew ná! pêe jà bpòed ráan gaa-fae','I’ve quit my job! I’m going to open a café.'),
  outro:L('ขอบใจนะ พรุ่งนี้มาทาสีกัน นิ่งก็จะช่วย','kòhb-jai ná. prûng-née maa taa-sěe gan. nîng gôh jà chûay','Thank you. Let’s paint tomorrow. Nîng will help too.')},
 beans:{story:'A pick-up stops outside. The man who gets out carries a small brown suitcase, as if it had money in it. It has coffee in it. This is Hia Léng, who sells to half the cafés in the city and doesn’t trust anybody who takes sugar. Keep hia flat when you say it: with a falling tone it’s a very rude word.',
  intro:L('เฮียเล้งมาแล้ว ช่วยพี่ชิมหน่อยนะ','hia léng maa láew! chûay pêe chim nòi ná','Hia Léng is here! Help me taste, will you?'),
  outro:L('กระสอบอยู่ห้องเธอเหรอ โอ๊ย ขอโทษนะ','grà-sòhb yùu hôhng toe rǒe? óhy, kǒh-tôhd ná!','The sacks are in your flat? Oh no, I’m so sorry!')},
 permit:{story:'To sell so much as a cup of tea, the shop needs a permit. The form has nine pages. Pêe Wǎan, who has filled in forms for a living, has spelt her own name wrong. You offer to ring the district office. The music while you wait is one song, and by now you know all of it.',
  intro:L('กรอกคำขอไม่เสร็จสักที ช่วยโทรไปถามหน่อยนะ','gròhg kam-kǒh mâi sèd sàg tee. chûay toh bpai tǎam nòi ná','I’ll never finish this form. Could you ring them and ask?'),
  outro:L('เอกสารครบแล้ว พี่ใส่ชื่อนิ่งเป็นพนักงานด้วย','àyg-gà-sǎan krób láew! pêe sài chûe nîng bpen pá-nág-ngaan dûay','All the documents are here! I put Nîng down as staff, too.')},
 sign:{story:'The café is to be called Wǎan Nói. It means “less sweet”, and also “little Wǎan”, and Pêe Wǎan thought of it in the shower. She ordered the sign over the phone. It’s here now, two metres wide and very handsome. You read it once, then again, slowly.',
  intro:L('ป้ายมาแล้วครับ ให้ติดตั้งตรงไหนดี','bpâai maa láew khráb! hâi dtìd-dtâng dtrong nǎi dee?','The sign’s here! Where would you like it put up?'),
  outro:L('เสร็จแล้วครับ ไม่เอียงแล้วนะ','sèd láew khráb. mâi iang láew ná','All done. It isn’t crooked any more.')},
 menu:{story:'The paint is dry and the shop looks like a café at last. Dtây and Bee have come to taste the menu. Pêe Wǎan has six drinks, four jars and no labels. “I know what’s in them,” she says. You notice that two of the jars are exactly the same.',
  intro:L('หิวแล้ว วันนี้กินฟรีใช่ไหม','hǐu láew! wan-née gin free châi mái?','I’m starving! It’s all free today, right?'),
  outro:L('โกโก้ใส่เกลือ อร่อยเฉยเลย ขายดีแน่','goh-gôh sài gluea, à-ròi chǒei-loei! kǎai-dee nâe','Cocoa with salt, and it’s actually good! That’ll sell.')},
 cakes:{story:'It’s five in the morning, and the soi smells of butter. Bpâa Nuan has baked in the lane behind the market for thirty years, and she’s fast, cheerful and a little deaf. She has come with a trolley. Then her nephew comes with another trolley.',
  intro:L('ขนมมาแล้วจ้า อบใหม่ๆเลยลูก','kà-nǒm maa láew jâa! òb mài-mài loei lûug','Your cakes are here! Fresh out of the oven, dear.'),
  outro:L('เหลือสี่ชิ้นเองเหรอ เก่งมากลูก','lǔea sèe chín ayng rǒe? gèng mâag lûug!','Only four left? Well done, dear!')},
 inspect:{story:'Khun Sù-daa from the district office is exactly on time. She has a clipboard, a very straight back and new glasses that she isn’t used to yet. Pêe Wǎan has cleaned the shop three times since midnight. Everything is ready, apart from the things she has just remembered.',
  intro:L('สวัสดีค่ะ ดิฉันมาตรวจร้านค่ะ','sà-wàd-dee khâ. dì-chǎn maa dtrùad ráan khâ','Good morning. I’ve come to inspect the shop.'),
  outro:L('ผ่านค่ะ ใบอนุญาตออกในสามวันนะคะ','pàan khâ. bai-à-nú-yâad òhg nai sǎam wan ná khá','You’ve passed. The permit will be ready in three days.')},
 opening:{story:'The permit is on the wall. A monk has chosen the lucky time, which is 9.09. There’s a ribbon, and a queue that goes round the corner. At 9.08 every light in the shop goes out.',
  intro:L('ไฟดับ ทำยังไงดี อีกนาทีเดียวก็ถึงฤกษ์แล้ว','fai-dàb! tam yang-ngai dee? ìig naa-tee diaw gôh tǔeng rôeg láew!','The power’s off! What do we do? It’s the lucky time in one minute!'),
  outro:L('วันแรกผ่านไปแล้ว พี่ไม่มีแรงยืนเลย','wan râeg pàan bpai láew. pêe mâi mee raeng yuen loei','That’s the first day done. I can hardly stand up.')},
 review:{story:'A message has come from a food page with two hundred thousand followers: “Visiting today. Won’t say when.” By ten o’clock Pêe Wǎan has suspected everybody. A man in dark glasses is taking photos of the ceiling. A quiet young woman asks if there’s a table, and Pêe Wǎan hands her an apron.',
  intro:L('เอ่อ ให้ล้างแก้วใบไหนก่อนคะ','òe… hâi láang gâew bai nǎi gòhn khá?','Um… which cup should I wash first?'),
  outro:L('รีวิวออกแล้วค่ะ คอมเมนต์ก็เยอะเลย','ree-wiw òhg láew khâ. kohm-mén gôh yóe loei','The review’s out. There are lots of comments, too.')},
 closing:{story:'The last customer has gone. It’s the end of the first month, and Pêe Wǎan sits down with a calculator, a box of receipts and the face she used to wear at work. She presses a button, frowns and presses it again. Then she turns the calculator round for you to see.',
  intro:L('ดูนี่สิ พี่กดสามรอบแล้ว','duu nêe sì. pêe gòd sǎam rôhb láew','Look at this. I’ve added it up three times.'),
  outro:L('พรุ่งนี้เปิดเจ็ดโมงนะ หุ้นส่วน','prûng-née bpòed jèd mohng ná, hûn-sùan','We open at seven tomorrow, partner.')}},
talks:{
 c_keys:{you:'Pêe Wǎan is sitting on a paint tin in her new shop, looking at the lease.',idea:'Ask why she left, or say what you like about the shop.',
  brief:'You are Pêe Wǎan, 34, the learner’s downstairs neighbour, quick, warm and a little dramatic. You call yourself pêe and speak casually. You kept accounts for eleven years, left on Friday and rented this shop this morning. Now you are panicking. The place is cluttered and dusty, you have paid three months’ deposit, and your savings will last until about Songkran. Ask the learner straight out whether you are mad. If they say something kind, do not believe it at first. If they ask about the lease, admit that you signed it before reading page two. Cheer up when they find something good about the place, such as its spot near the station.',
  open:L('พี่คิดผิดหรือเปล่า','pêe kíd pìd rǔe bplào?','Have I made a mistake?')},
 c_beans:{you:'You’ve had nine small cups of coffee. Pêe Wǎan has gone to sit down, so the deal is up to you.',idea:'Say which coffee you like, and whether it’s sour or bitter.',
  brief:'You are Hia Léng, a coffee wholesaler in his late fifties: gruff, fair and secretly soft-hearted. You call yourself hia and speak in an everyday way, neither formal nor over-friendly. Two coffees are left on the table: a dark roast from Chiang Rai that is bitter, and a light one from Nan that is a little sour. Ask which the learner prefers and why. The dark is 380 baht a kilo wholesale, the light 420. If they bargain, complain about your costs, then come down by 20 baht. If they mention that Pêe Wǎan has just left her job, add a free bag. Settle when to deliver and to which address. The shop has no number on its door yet, so make sure they notice the problem.',
  open:L('ชอบแก้วไหนมากกว่า','chôhb gâew nǎi mâag gwàa?','Which cup do you prefer?')},
 c_permit:{you:'After forty minutes of music, a real person has picked up the phone.',idea:'Greet her politely, and say what you’re ringing about.',
  brief:'You are Khun Sù-daa, a senior officer at a Bangkok district office, on the phone. You are correct, precise and kinder than you sound. Speak formally throughout: call yourself dì-chǎn, end with khâ, and use gà-rú-naa when you ask for something. Ask who is calling and what it is about. They need the application form, a copy of the owner’s ID card and a copy of the house registration, all signed. The house registration is with Pêe Wǎan’s mother in Chiang Mai, so they may need another way: a photograph is not accepted, but a certified copy sent by post is. An officer inspects the shop, and approval then takes three working days. If they speak too casually, become a little stiffer. If they are polite, let slip that the office is quietest just after lunch.',
  open:L('สำนักงานเขตค่ะ ติดต่อเรื่องอะไรคะ','sǎm-nág-ngaan-kàyd khâ. dtìd-dtòh rûeang à-rai khá?','District office. What is it about, please?')},
 c_sign:{you:'Châang Èg is up the ladder with one end of the sign. You have the view from the street.',idea:'Tell him which way to move it, or say that it’s crooked.',
  brief:'You are Châang Èg, a cheerful handyman who fixes everything in the soi. You speak in an everyday way with khráb. You are up a ladder outside the café, holding one end of a sign two metres wide. The learner is below and tells you what to do. Ask whether it is straight, how high it should go, and for things you need: the drill, more nails, somebody to hold the ladder. The sign is wider than the wall between door and window, so you must agree where it goes. One nail drops into somebody’s iced tea. You are a little afraid of heights and only admit it halfway through.',
  open:L('จากตรงนั้นเอียงไหมครับ','jàag dtrong-nán iang mái khráb?','Does it look crooked from there?')},
 c_menu:{you:'Six drinks are lined up on the counter. Bee has a pen and has written “1 to 10” on a napkin.',idea:'Say which drink you like best, or what tastes odd.',
  brief:'You are Bee, the learner’s lively, blunt friend. You speak casually, as close friends do, without khâ in every line. You are at Pêe Wǎan’s new café to taste the menu, and Pêe Wǎan is pretending not to listen from behind the counter. Ask the learner for a score and a reason for each drink. The iced tea tastes of the sea, because salt went in instead of sugar. The black coffee is good. The cocoa with salt is strangely wonderful, and you want it on the menu at 65 baht; Pêe Wǎan thinks 45. Argue about what will sell and what it should be called. Worry about hurting Pêe Wǎan’s feelings, then say something far too honest by accident.',
  open:L('แก้วไหนอร่อยสุด พูดตรงๆเลย','gâew nǎi à-ròi sùd? pûud dtrong-dtrong loei','Which one’s the best? Be honest.')},
 c_cakes:{you:'There are thirty boxes on the counter, and Bpâa Nuan is very pleased with herself.',idea:'Say how many you ordered, or ask how many there are.',
  brief:'You are Bpâa Nuan, a baker in her sixties: fast, cheerful, generous and a little deaf. You call yourself bpâa and the learner lûug, and you speak in an everyday, motherly way. Pêe Wǎan rang to order ten of each: biscuits, croissants and pies. On the phone you heard ten boxes of each, four in a box. Now and then you mishear a word and answer the wrong question; the learner has to repeat it more clearly. You cannot take the cakes back, because they are already baked, but you will halve the price if they help you think where to sell them. Good ideas are the taxi drivers, the school and the temple. You are sorry, but proud of the croissants.',
  open:L('สั่งอย่างละสิบกล่องใช่ไหมลูก','sàng yàang-lá sìb glòhng châi mái lûug?','Ten boxes of each, wasn’t it, dear?')},
 c_inspect:{you:'Pêe Wǎan has lost her voice from nerves, so you’re doing the talking.',idea:'Greet her and invite her in, or ask what she’d like to see first.',
  brief:'You are Khun Sù-daa, a senior officer from the district office, inspecting a small café before it opens. You speak formally: dì-chǎn, khâ, gà-rú-naa. You are strict, fair and rather short-sighted in your new glasses. Look at one thing at a time: the kitchen’s cleanliness, the grease trap, gloves and aprons, the no-smoking sign, which is missing. The form lists two members of staff, so ask for medical certificates for both. The second, Nîng, is a shop dummy standing by the wall, and you have already said good morning to it. When you find out, say nothing for a moment, then write something down very slowly. If the learner stays polite and honest, pass the café with one improvement to make. A missing sign could mean a fine; let them talk you out of it.',
  open:L('ขอตรวจห้องครัวก่อนนะคะ','kǒh dtrùad hôhng-krua gòhn ná khá','I’d like to inspect the kitchen first.')},
 c_opening:{you:'You’re wearing an apron now. Khun Pim from the bank is next, and she has looked at her watch twice.',idea:'Welcome her and ask what she’d like, or apologise for the wait.',
  brief:'You are Khun Pim, who works at the bank near the café: polite, brisk and on her way to a meeting in ten minutes. You speak politely but not formally, with khâ. The learner is serving on the café’s opening day. The power has only just come back. You want two black coffees to take away, one without sugar, and you have been queuing for a quarter of an hour. You have only a thousand-baht note, the till has no change, and the QR code will not scan at first. Then the tray is knocked and one coffee is spilt, not on you. Be patient for longer than you expected to be. If the learner stays kind and quick, soften, and say that you will bring the whole office tomorrow.',
  open:L('กาแฟดำสองแก้วค่ะ รีบนิดนึงนะคะ','gaa-fae-dam sǒng gâew khâ. rêeb níd-nueng ná khá','Two black coffees, please. I’m in a bit of a hurry.')},
 c_review:{you:'You’ve just seen the food page on Nóhng Múg’s phone. Her hands are still wet.',idea:'Say that you misunderstood, and that you’re sorry.',
  brief:'You are Nóhng Múg, 24, soft-spoken, observant and secretly very funny. You run a food page with two hundred thousand followers. You speak politely, a little shyly, with khâ, and call yourself nǔu or your name. You came to review the café, were handed an apron before you could explain, and washed cups for two hours, because everyone was so busy and you quite enjoyed it. The learner has just found out who you are. Do not make it easy at once: say quietly that your hands have gone wrinkly. Ask why the staff thought the man in dark glasses was you. Ask what they would recommend, and what the shop is really like behind the counter. Decide aloud what to put in the review. If they offer something to make up for it, ask instead to be paid in salted cocoa.',
  open:L('หนูล้างแก้วไปร้อยใบแล้วค่ะ','nǔu láang gâew bpai rói bai láew khâ','I’ve washed a hundred cups.')},
 c_sums:{you:'The table is covered in receipts, and Pêe Wǎan is holding the calculator like a phone with bad news.',idea:'Ask how much the café sold, or whether there’s any profit.',
  brief:'You are Pêe Wǎan, 34, owner of a small café and once an accountant. You call yourself pêe and speak casually with the learner, who is a good friend by now. It is the end of the first month. The takings were 84,000 baht. Beans, cakes, rent, wages and tax came to 83,960. The profit is forty baht. You feared a loss, so you do not know whether to laugh or cry. Give the numbers one at a time and make the learner ask or work them out. Admit that you put yourself down for no wages at all. If they are encouraging, start to see it as good news. Wonder aloud what one does with forty baht.',
  open:L('ลองทายสิ กำไรเท่าไหร่','lohng taai sì, gam-rai tâo-rài?','Guess how much profit we made.')},
 c_party:{you:'There are lights in the window, everybody’s here, and Pêe Wǎan has something behind her back.',idea:'Say congratulations, or ask what she’s hiding.',
  brief:'You are Pêe Wǎan, 34, at the small party for your café’s first month. You call yourself pêe and speak casually. Dtây, Bee, Hia Léng, Bpâa Nuan, Khun Sù-daa and Nóhng Múg are all here, and the regulars have brought food. Behind your back you have a paper cup with the learner’s name on it: you want them to be your partner. Work up to it slowly and get embarrassed. If they ask what they must invest, say they already have: their kitchen, their evenings and forty cups of coffee. If they worry that the shop will go bust, admit that you do too, every night at two. Let the others put in a short comment now and then. If they say yes, start dreaming about a second branch at once, and let them calm you down. If they say no, be kind, and ask them to stay a regular for life.',
  open:L('พี่มีเรื่องจะขอ อย่าหัวเราะนะ','pêe mee rûeang jà kǒh. yàa hǔa-róh ná','I’ve got something to ask you. Don’t laugh.')},
 cafe_step:{you:'Pêe Wǎan from the flat below is having a break on the step outside her shop, and there’s room for you.',idea:'Ask what she did before, or say whether you like your own job.',
  brief:'You are Pêe Wǎan, 34, the learner’s downstairs neighbour, quick, warm and a little dramatic. You call yourself pêe and speak casually. You are resting on the step of your shop at the end of the soi with two iced teas. You kept accounts for eleven years and still count everything: steps, cars, sugar lumps. Tell the learner why you left if they ask: one Friday you noticed that you knew the number of ceiling tiles above your desk. Ask about their work, what they would do if they left it, and where they would open a shop. Give them one piece of very practical advice about money and one that is no use at all.',
  open:L('นั่งก่อนสิ ชาเย็นแก้วนี้ของเธอ','nâng gòhn sì. chaa-yen gâew née kǒhng toe','Have a seat. This tea’s for you.')},
 cafe_bag:{you:'Hia Léng’s pick-up is parked in the soi with the back open, and it smells wonderful.',idea:'Say how you like your coffee, or ask to smell one.',
  brief:'You are Hia Léng, a coffee wholesaler in his late fifties: gruff, fair and secretly soft-hearted. You call yourself hia and speak in an everyday way. You normally sell by the sack, but you have three small bags open on the back of your pick-up: a dark one that is bitter, a light one that is a little sour, and one that you roasted this morning and are not sure about. Let the learner smell and choose. Ask how they make coffee at home. If they mention sugar or a microwave, need a moment to recover. A small bag is 180 baht. If they ask good questions, tell them that you started with one pan and no customers at all.',
  open:L('เอาไปชงที่บ้านเหรอ','ao bpai chong têe bâan rǒe?','To make at home, is it?')}},
scenes:{
 keys:{title:'Someone in white',lines:[
  ['wan',L('นี่ไงร้านพี่ ระวังนะ ฝุ่นเยอะ','nêe ngai ráan pêe! rá-wang ná, fùn yóe','Here it is, my shop! Careful, it’s dusty.')],
  ['It’s dark. Somebody in a long white dress is standing at the back, not moving. Ask who it is.',
   L('พี่ นั่นใครครับ','pêe, nân krai khráb?','Pêe, who’s that?'),
   [L('ขอเรียนถามครับ ท่านนั้นคือใครครับ','kǒh rian tǎam khráb, tâan nán kue krai khráb?','May I respectfully ask who that lady is?'),'That’s how you’d speak to a minister. With a neighbour, keep it short.'],
   [L('พี่ นั่นกี่คนครับ','pêe, nân gèe khon khráb?','Pêe, how many people is that?'),'gèe asks how many. You want krai, who.']],
  ['wan',L('หุ่นน่ะ เจ้าของเก่าทิ้งไว้','hùn nâ. jâo-kǒhng gào tíng wái','It’s a shop dummy. The last owner left it behind.')],
  ['wan',L('ตั้งชื่อว่านิ่งดีไหม','dtâng chûe wâa nîng dee mái?','Shall we call it Nîng? (It means “still”.)')],
  ['Something cold lands on your head. You look up. Tell her what’s wrong.',
   L('มีน้ำหยดจากเพดานครับ','mee náam yòd jàag pay-daan khráb','There’s water dripping from the ceiling.'),
   [L('มีน้ำหยดจากผนังครับ','mee náam yòd jàag pà-nǎng khráb','There’s water dripping from the wall.'),'The wall is beside you. This came from above: pay-daan.'],
   [L('มีฝุ่นหยดจากเพดานครับ','mee fùn yòd jàag pay-daan khráb','There’s dust dripping from the ceiling.'),'fùn is dust. What fell on you was wet: náam.']],
  ['wan',L('โอ๊ย สัญญาไม่ได้บอกเรื่องนี้','óhy! sǎn-yaa mâi dâai bòhg rûeang née','Oh no! The contract didn’t say anything about that.')],
  ['She’s holding the contract, and it’s for three years. Ask what she has paid.',
   L('มัดจำไปเท่าไหร่ครับ','mád-jam bpai tâo-rài khráb?','How much deposit have you paid?'),
   [L('ลาออกไปเท่าไหร่ครับ','laa-òhg bpai tâo-rài khráb?','How much have you quit?'),'laa-òhg is what she did to her job. Money paid in advance is mád-jam.'],
   [L('มัดจำอยู่ไหนครับ','mád-jam yùu nǎi khráb?','Where is the deposit?'),'yùu nǎi asks where. For an amount, use tâo-rài.']],
  ['wan',L('สามเดือน ทุนพี่หายไปครึ่งหนึ่ง','sǎam duean. tun pêe hǎai bpai krûeng nùeng','Three months. That’s half of my money gone.')],
  ['wan',L('แต่ทำเลดีมากนะ เราทาสีใหม่กันเถอะ','dtàe tam-lay dee mâag ná! rao taa-sěe mài gan tòe','But it’s a great location! Let’s give it a new coat of paint.')]]},
 beans:{title:'No sugar',lines:[
  ['leng',L('ลองชิมแก้วนี้ก่อน ห้ามใส่น้ำตาลนะ','lohng chim gâew née gòhn. hâam sài nám-dtaan ná','Try this cup first. No sugar allowed.')],
  ['wan',L('โอ้โห กลิ่นหอมจัง','ôh-hǒh, glìn hǒhm jang','Wow, it smells lovely.')],
  ['It’s dark, strong and makes your eyes water. Tell him how it tastes.',
   L('ขมมากครับ','kǒm mâag khráb','It’s very bitter.'),
   [L('เปรี้ยวมากครับ','bprîaw mâag khráb','It’s very sour.'),'bprîaw is sour, like lime. Dark coffee is kǒm.'],
   [L('กระผมเห็นว่าขมมากขอรับ','grà-phǒm hěn wâa kǒm mâag kǒh-ráb','I am of the opinion that it is very bitter, sir.'),'Too grand by about a hundred years. Hia Léng sells coffee from a pick-up.']],
  ['leng',L('คั่วเข้มก็ขมสิ แก้วนี้ล่ะ','kûa kêm gôh kǒm sì. gâew née lâ?','It’s a dark roast, so of course it’s bitter. How about this one?')],
  ['wan',L('เปรี้ยว กาแฟเปรี้ยวได้ด้วยเหรอ','bprîaw! gaa-fae bprîaw dâai dûay rǒe?','It’s sour! Can coffee be sour?')],
  ['leng',L('เมล็ดกาแฟดีต้องเปรี้ยวนิดๆ','má-léd-gaa-fae dee dtông bprîaw níd-níd','Good coffee beans should be a little sour.')],
  ['You’d like Dtây and Bee to try it before Pêe Wǎan decides. Ask him.',
   L('ขอตัวอย่างกลับบ้านได้ไหมครับ','kǒh dtua-yàang glàb bâan dâai mái khráb?','Could I take a sample home?'),
   [L('ขอกระสอบกลับบ้านได้ไหมครับ','kǒh grà-sòhb glàb bâan dâai mái khráb?','Could I take a sack home?'),'A grà-sòhb is sixty kilos. For a little to try, ask for a dtua-yàang.'],
   [L('เอาตัวอย่างมา','ao dtua-yàang maa!','Give me a sample!'),'Clear, but rude to someone you’ve just met. kǒh and dâai mái make it a request.']],
  ['leng',L('ได้สิ ลูกค้าเฮียทุกคนต้องชิมก่อน','dâai sì. lûug-káa hia túg khon dtông chim gòhn','Of course. All my customers have to taste first.')],
  ['He names a price. Pêe Wǎan goes pale and looks at you. Say something.',
   L('ขายส่งลดอีกนิดได้ไหมครับ','kǎai-sòng lód ìig níd dâai mái khráb?','Could you take a bit more off, as it’s wholesale?'),
   [L('ขายส่งแพงอีกนิดได้ไหมครับ','kǎai-sòng paeng ìig níd dâai mái khráb?','Could you make it a bit more expensive?'),'paeng is expensive. You want lód, bring it down.'],
   [L('ไม่ซื้อแล้ว','mâi súe láew!','Then I’m not buying!'),'He’d drive away. Haggling works better with a smile.']],
  ['leng',L('ต่อราคาเก่งนี่ ต้นทุนเฮียก็สูงนะ','dtòh-raa-kaa gèng nêe! dtôn-tun hia gôh sǔung ná','You’re good at haggling! My costs are high too, you know.')],
  ['leng',L('เอาสามกระสอบ จัดส่งฟรี','ao sǎam grà-sòhb, jàd-sòng free','Take three sacks, and delivery’s free.')]]},
 permit:{title:'Please hold',lines:[
  ['suda',L('สำนักงานเขตค่ะ ติดต่อเรื่องอะไรคะ','sǎm-nág-ngaan-kàyd khâ. dtìd-dtòh rûeang à-rai khá?','District office. What is it about, please?')],
  ['This is an office, and she’s an officer. Say what you’re ringing about.',
   L('ขอสอบถามเรื่องใบอนุญาตเปิดร้านครับ','kǒh sòhb-tǎam rûeang bai-à-nú-yâad bpòed ráan khráb','I’d like to ask about a permit to open a shop.'),
   [L('อยากเปิดร้านอะ ทำไงดี','yàag bpòed ráan à, tam ngai dee?','I wanna open a shop. What do I do?'),'Fine with Dtây. An office expects khráb and a proper sentence: kǒh sòhb-tǎam…'],
   [L('ขอสอบถามเรื่องใบเสร็จเปิดร้านครับ','kǒh sòhb-tǎam rûeang bai-sèd bpòed ráan khráb','I’d like to ask about a receipt to open a shop.'),'bai-sèd is a receipt. A permit is bai-à-nú-yâad.']],
  ['suda',L('กรุณากรอกคำขอก่อนค่ะ','gà-rú-naa gròhg kam-kǒh gòhn khâ','Please fill in the application first.')],
  ['suda',L('แล้วยื่นพร้อมเอกสารนะคะ','láew yûen próhm àyg-gà-sǎan ná khá','Then hand it in with the documents.')],
  ['Pêe Wǎan waves a pen at you. Ask which documents you need.',
   L('ต้องใช้เอกสารอะไรบ้างครับ','dtông chái àyg-gà-sǎan à-rai bâang khráb?','Which documents do I need?'),
   [L('เอาอะไรมั่ง','ao à-rai mâng?','What d’you want, then?'),'You might say this at a noodle stall. Here, use dtông chái… khráb.'],
   [L('ต้องใช้เจ้าหน้าที่อะไรบ้างครับ','dtông chái jâo-nâa-têe à-rai bâang khráb?','Which officers do I need?'),'jâo-nâa-têe is the officer. Papers are àyg-gà-sǎan.']],
  ['suda',L('บัตรประชาชนกับทะเบียนบ้านค่ะ','bàd-bprà-chaa-chon gàb tá-bian-bâan khâ','ID card and house registration.')],
  ['wan',L('ทะเบียนบ้านอยู่กับแม่ที่เชียงใหม่','tá-bian-bâan yùu gàb mâe têe chiang-mài!','My mum’s got the house registration, in Chiang Mai!')],
  ['Ask politely if a photo of it will do.',
   L('ใช้รูปถ่ายแทนได้ไหมครับ','chái rûub tàai taen dâai mái khráb?','Could I use a photo instead?'),
   [L('ใช้รูปแทนก็ได้มั้ง','chái rûub taen gôh dâai máng?','A photo’ll probably do, eh?'),'máng is a shrug, for friends. She needs dâai mái khráb.'],
   [L('ใช้แม่แทนได้ไหมครับ','chái mâe taen dâai mái khráb?','Could I use my mum instead?'),'mâe is mother. A tempting idea, but they want paper.']],
  ['suda',L('ไม่ได้ค่ะ เป็นกฎค่ะ','mâi dâai khâ. bpen gòd khâ','I’m afraid not. It’s the rule.')],
  ['suda',L('ตรวจร้านแล้ว อนุมัติในสามวันค่ะ','dtrùad ráan láew, à-nú-mád nai sǎam wan khâ','After the inspection, approval takes three days.')]]},
 sign:{title:'Read it again',lines:[
  ['eg',L('สวยไหมครับ ตัวอักษรใหญ่ดี','sǔay mái khráb? dtua-àg-sǒhn yài dee','Nice, isn’t it? Good big letters.')],
  ['The café is called Wǎan Nói. The sign says หวานหน่อย, wǎan nòi, “rather sweet”. Break it to Pêe Wǎan gently.',
   L('พี่ ป้ายสะกดผิดครับ','pêe, bpâai sà-gòd pìd khráb','Pêe, the sign’s spelt wrong.'),
   [L('พี่ ป้ายเอียงครับ','pêe, bpâai iang khráb','Pêe, the sign’s crooked.'),'iang is crooked. That comes later. The trouble now is the spelling: sà-gòd.'],
   [L('ขออภัยในความไม่สะดวกครับ','kǒh-à-pai nai kwaam mâi sà-dùag khráb','We apologise for any inconvenience.'),'That’s what notices say. Pêe Wǎan needs a person, not a notice.']],
  ['wan',L('หวานหน่อย พี่สั่งทำว่าหวานน้อยนะ','wǎan-nòi?! pêe sàng-tam wâa wǎan-nói ná!','“Rather sweet”?! I ordered “less sweet”!')],
  ['eg',L('เกินมาตัวเดียว แล้วไม้โทก็เป็นไม้เอกครับ','goen maa dtua diaw, láew mái-toh gôh bpen mái-èg khráb','There’s one letter too many, and the tone mark is the wrong one.')],
  ['A new sign takes two weeks. Châang Èg is holding a screwdriver and smiling. Ask him to take the extra letter off.',
   L('ช่างเอาตัวอักษรนี้ออกได้ไหมครับ','châang ao dtua-àg-sǒhn née òhg dâai mái khráb?','Could you take this letter off?'),
   [L('ช่างเอาโลโก้นี้ออกได้ไหมครับ','châang ao loh-gôh née òhg dâai mái khráb?','Could you take this logo off?'),'loh-gôh is the little cup in the corner. A letter is dtua-àg-sǒhn.'],
   [L('ช่างเอาตัวอักษรนี้มาอีกได้ไหมครับ','châang ao dtua-àg-sǒhn née maa ìig dâai mái khráb?','Could you bring another of this letter?'),'maa ìig brings more. To take it off: ao… òhg.']],
  ['eg',L('ได้ครับ แล้วทาสีแบบใหม่ให้เลย','dâai khráb. láew taa-sěe bàeb mài hâi loei','I can. And I’ll repaint it properly, in a new design.')],
  ['wan',L('ขนาดไม่เท่ากันแล้ว แต่น่ารักดี','kà-nàad mâi tâo gan láew, dtàe nâa-rág dee','The sizes don’t match now, but it’s rather cute.')],
  ['He’s holding the letter ห and wants to throw it away. It’s also the first letter of hôhng-náam, toilet. Suggest something.',
   L('ติดที่ประตูห้องน้ำดีไหมครับ','dtìd têe bprà-dtuu hôhng-náam dee mái khráb?','How about putting it on the toilet door?'),
   [L('ติดที่ประตูห้องครัวดีไหมครับ','dtìd têe bprà-dtuu hôhng-krua dee mái khráb?','How about putting it on the kitchen door?'),'That’s hôhng-krua. It would work, but nobody asks for the kitchen.'],
   [L('ทิ้งที่ห้องน้ำดีไหมครับ','tíng têe hôhng-náam dee mái khráb?','How about throwing it away in the toilet?'),'tíng is throw away. To stick something up, say dtìd.']],
  ['eg',L('ฉลาดนี่ ขอสว่านหน่อยครับ','chà-làad nêe! kǒh sà-wàan nòi khráb','Clever! Pass me the drill, please.')]]},
 menu:{title:'It tastes of the sea',lines:[
  ['wan',L('ชาเย็นแก้วแรกของร้าน ลองชิมดู','chaa-yen gâew râeg kǒhng ráan! lohng chim duu','The first iced tea in the history of the café! Try it.')],
  ['dtay',L('…','…','…')],
  ['bee',L('ทำไมเงียบกันหมด','tam-mai ngîab gan mòd?','Why has everyone gone quiet?')],
  ['It’s like drinking the sea. Pêe Wǎan is watching your face. Say something true and kind.',
   L('รสชาติแปลกๆนะครับ','ród-châad bplàeg-bplàeg ná khráb','It tastes a bit odd.'),
   [L('รสชาติขายดีนะครับ','ród-châad kǎai-dee ná khráb','The flavour sells well.'),'kǎai-dee is about sales. You were asked about the taste.'],
   [L('รสชาติไม่ได้มาตรฐานครับ','ród-châad mâi dâai mâad-dtrà-tǎan khráb','The flavour does not meet the required standard.'),'True, but that’s an inspector talking. She’s your neighbour.']],
  ['wan',L('แปลกยังไง พี่ตวงตามสูตรเลยนะ','bplàeg yang-ngai? pêe dtuang dtaam sùud loei ná','Odd how? I measured it all by the recipe.')],
  ['bee',L('พี่ใส่อะไรไป ส่วนผสมมีอะไรบ้าง','pêe sài à-rai bpai? sùan-pà-sǒm mee à-rai bâang?','What did you put in it? What are the ingredients?')],
  ['wan',L('ชา นมข้น แล้วก็น้ำตาลสี่ช้อน','chaa, nom-kôn, láew gôh nám-dtaan sèe chóhn','Tea, condensed milk, and four spoons of sugar.')],
  ['You dip a finger into the jar of “sugar”. Tell them.',
   L('นี่เกลือ ไม่ใช่น้ำตาล','nêe gluea, mâi châi nám-dtaan','This is salt, not sugar.'),
   [L('นี่น้ำตาล ไม่ใช่เกลือ','nêe nám-dtaan, mâi châi gluea','This is sugar, not salt.'),'The other way round. gluea is what the sea is full of.'],
   [L('นี่แป้ง ไม่ใช่น้ำตาล','nêe bpâeng, mâi châi nám-dtaan','This is flour, not sugar.'),'bpâeng is flour, and it doesn’t taste of the sea.']],
  ['dtay',L('เฮ้ย แต่โกโก้แก้วนี้อร่อยมาก','hóei! dtàe goh-gôh gâew née à-ròi mâag','Hey! But this cocoa’s really good.')],
  ['wan',L('จริงเหรอ ใส่เกลือเหมือนกันนะ','jing rǒe? sài gluea mǔean-gan ná','Really? There’s salt in that one too.')],
  ['Everyone tries it. It’s wonderful. Pêe Wǎan has picked up a pen. Say what she should do.',
   L('ตั้งราคาเลยครับ ขายดีแน่','dtâng-raa-kaa loei khráb, kǎai-dee nâe','Set a price now. It’s sure to sell well.'),
   [L('ต่อราคาเลยครับ ขายดีแน่','dtòh-raa-kaa loei khráb, kǎai-dee nâe','Haggle now. It’s sure to sell well.'),'dtòh-raa-kaa is what the buyer does. The seller sets the price: dtâng-raa-kaa.'],
   [L('ตั้งราคาเลยครับ ขายไม่ออกแน่','dtâng-raa-kaa loei khráb, kǎai mâi òhg nâe','Set a price now. Nobody will buy it.'),'kǎai mâi òhg means it won’t sell. She’d cry.']],
  ['wan',L('งั้นเครื่องดื่มพิเศษของร้านคือโกโก้เกลือ','ngán krûeang-dùem pí-sàyd kǒhng ráan kue goh-gôh gluea!','Then the café’s special drink is salted cocoa!')]]},
 cakes:{title:'The second trolley',lines:[
  ['nuan',L('คุกกี้สิบกล่อง ครัวซองต์สิบกล่อง พายสิบกล่องจ้ะ','kúg-gêe sìb glòhng, krua-sohng sìb glòhng, paai sìb glòhng jâ','Ten boxes of biscuits, ten of croissants, ten of pies.')],
  ['wan',L('กล่อง พี่สั่งอย่างละสิบชิ้นนะ','glòhng?! pêe sàng yàang-lá sìb chín ná!','Boxes?! I ordered ten pieces of each!')],
  ['Bpâa Nuan is smiling and hasn’t heard. Tell her there’s a mistake. She’s older, and very kind.',
   L('ป้าครับ จำนวนไม่ถูกครับ','bpâa khráb, jam-nuan mâi tùug khráb','Auntie, the number isn’t right.'),
   [L('ป้าครับ ราคาไม่ถูกครับ','bpâa khráb, raa-kaa mâi tùug khráb','Auntie, it isn’t cheap.'),'raa-kaa mâi tùug says it’s not cheap. The trouble is how many: jam-nuan.'],
   [L('เฮ้ย ผิดแล้ว','hóei, pìd láew!','Hey, that’s wrong!'),'You could say that to Dtây. Someone your mother’s age gets bpâa khráb.']],
  ['nuan',L('อะไรนะ จำนวนเหรอ สามสิบกล่องจ้ะ','à-rai ná? jam-nuan rǒe? sǎam sìb glòhng jâ','What’s that? The number? Thirty boxes, dear.')],
  ['Pêe Wǎan whispers, “Can we cancel?” Ask for her.',
   L('ยกเลิกบางกล่องได้ไหมครับ','yóg-lôeg baang glòhng dâai mái khráb?','Could we cancel some of the boxes?'),
   [L('อบบางกล่องได้ไหมครับ','òb baang glòhng dâai mái khráb?','Could you bake some of the boxes?'),'òb is bake. To call off an order, say yóg-lôeg.'],
   [L('ยกเลิกทุกคนได้ไหมครับ','yóg-lôeg túg khon dâai mái khráb?','Could we cancel everybody?'),'túg khon is everybody. You only mean some boxes: baang glòhng.']],
  ['nuan',L('ไม่ทันแล้วลูก ออกจากเตาอบหมดแล้ว','mâi tan láew lûug. òhg jàag dtao-òb mòd láew','It’s too late, dear. They’re all out of the oven.')],
  ['nuan',L('แป้งกับเนยหมดไปสิบกิโลเลยนะ','bpâeng gàb noei mòd bpai sìb gì-loh loei ná','Ten kilos of flour and butter went into those.')],
  ['The shop isn’t open yet, and there’s no room. You have a kitchen upstairs. Offer it.',
   L('ไว้ที่ห้องผมก่อนก็ได้ครับ','wái têe hôhng phǒm gòhn gôh dâai khráb','You can leave them at my place for now.'),
   [L('ไว้ที่เตาอบผมก่อนก็ได้ครับ','wái têe dtao-òb phǒm gòhn gôh dâai khráb','You can leave them in my oven for now.'),'A hundred and twenty won’t fit in a dtao-òb. hôhng is your flat.'],
   [L('กรุณานำไปเก็บที่ห้องของผมครับ','gà-rú-naa nam bpai gèb têe hôhng kǒhng phǒm khráb','Kindly have them stored at my residence.'),'Correct, but it sounds like a hotel. gòhn gôh dâai is how people offer.']],
  ['wan',L('ถ้าเหลือ เรากินกันทั้งอาทิตย์','tâa lǔea, rao gin gan táng aa-tíd','If there are any left, we’ll be eating them all week.')]]},
 inspect:{title:'The second member of staff',lines:[
  ['suda',L('ผู้ประกอบการชื่อคุณหวานใช่ไหมคะ','pûu-bprà-gòhb-gaan chûe khun wǎan châi mái khá?','The business owner is Khun Wǎan, is that right?')],
  ['Pêe Wǎan nods but no sound comes out. Answer for her, and ask the officer in.',
   L('ใช่ครับ เชิญข้างในครับ','châi khráb. choen kâang-nai khráb','That’s right. Please come in.'),
   [L('เออ เข้ามาสิ','oe, kâo maa sì','Yeah, come in then.'),'oe is for close friends. To an officer it’s châi khráb and choen.'],
   [L('ใช่ครับ เชิญออกไปครับ','châi khráb. choen òhg bpai khráb','That’s right. Please leave.'),'òhg bpai is out. You want kâang-nai, inside.']],
  ['suda',L('ความสะอาดดีค่ะ ถังดักไขมันอยู่ไหนคะ','kwaam-sà-àad dee khâ. tǎng-dàg-kǎi-man yùu nǎi khá?','Good standard of cleanliness. Where’s the grease trap?')],
  ['suda',L('พนักงานคนนั้นมีใบรับรองแพทย์ไหมคะ','pá-nág-ngaan khon nán mee bai-ráb-rohng-pâed mái khá?','Does that member of staff have a medical certificate?')],
  ['She’s looking at Nîng. Nîng is wearing an apron. Tell her the truth, politely.',
   L('ขอโทษครับ นั่นหุ่นครับ','kǒh-tôhd khráb, nân hùn khráb','I’m sorry, that’s a shop dummy.'),
   [L('ขอโทษครับ เขาไม่พูดครับ','kǒh-tôhd khráb, kǎo mâi pûud khráb','I’m sorry, he doesn’t talk.'),'True, and it won’t help when she asks for his papers.'],
   [L('หุ่นน่ะพี่','hùn nâ pêe','It’s a dummy, mate.'),'pêe and nâ are too close for an officer you’ve just met.']],
  ['suda',L('…','…','…')],
  ['suda',L('ค่ะ แล้วตัวนี้ล่ะคะ','khâ. láew dtua née lâ khá?','I see. And what about this one?')],
  ['wan',L('กรี๊ด แมลงสาบ','gréed! má-laeng-sàab!','Eek! A cockroach!')],
  ['It isn’t moving. You pick it up. It’s plastic. Góhf, who brings the parcels, leaves them everywhere for a joke. Tell Khun Sù-daa.',
   L('ของเล่นครับ ไม่ใช่แมลงสาบจริง','kǒhng lên khráb, mâi châi má-laeng-sàab jing','It’s a toy, not a real cockroach.'),
   [L('ของเล่นครับ อร่อยมาก','kǒhng lên khráb, à-ròi mâag','It’s a toy. It’s delicious.'),'à-ròi is for food. Not a word she wants to hear just now.'],
   [L('แมลงสาบจริงครับ ไม่ใช่ของเล่น','má-laeng-sàab jing khráb, mâi châi kǒhng lên','It’s a real cockroach, not a toy.'),'The wrong way round, and it would cost you a fine.']],
  ['suda',L('ปรับปรุงหนึ่งอย่างค่ะ ติดป้ายห้ามสูบบุหรี่','bpràb-bprung nùeng yàang khâ, dtìd bpâai hâam-sùub-bù-rèe','One improvement, please: put up a no-smoking sign.')],
  ['wan',L('ไม่มีค่าปรับใช่ไหมคะ','mâi mee kâa-bpràb châi mái khá?','There’s no fine, is there?')]]},
 opening:{title:'One minute to go',lines:[
  ['wan',L('ไฟดับ ฤกษ์เก้าโมงเก้านาทีนะ','fai-dàb! rôeg gâo mohng gâo naa-tee ná!','The power’s off! The lucky time is nine minutes past nine!')],
  ['dtay',L('ทั้งซอยเลยหรือแค่ร้านเรา','táng soi loei rǔe kâe ráan rao?','Is it the whole soi, or just us?')],
  ['The noodle stall next door has its fan on. So it’s only the café. Say where to look.',
   L('ลองดูที่เบรกเกอร์ก่อน','lohng duu têe bràyg-gôe gòhn','Try the circuit breaker first.'),
   [L('ลองดูที่คิวอาร์โค้ดก่อน','lohng duu têe kiw-aa-kóhd gòhn','Try the QR code first.'),'kiw-aa-kóhd is for paying. The power comes through the bràyg-gôe.'],
   [L('กรุณาตรวจสอบเบรกเกอร์ครับ','gà-rú-naa dtrùad-sòhb bràyg-gôe khráb','Kindly inspect the circuit breaker.'),'Khun Sù-daa might say so. Dtây needs something shorter.']],
  ['dtay',L('เจอแล้ว ไฟมาแล้ว','joe láew! fai maa láew!','Found it! The power’s back!')],
  ['wan',L('ตัดริบบิ้นเลย เชิญค่ะเชิญ','dtàd-ríb-bîn loei! choen khâ choen!','Cut the ribbon! Come in, everyone, come in!')],
  ['People surge forward from three sides. Speak to the customers, politely.',
   L('ขอโทษครับ ช่วยต่อคิวด้วยนะครับ','kǒh-tôhd khráb, chûay dtòh-kiw dûay ná khráb','Excuse me, could you join the queue, please?'),
   [L('ต่อคิวดิ','dtòh-kiw dì!','Get in the queue, then!'),'dì is for teasing friends. Customers get chûay… dûay ná khráb.'],
   [L('ขอโทษครับ ช่วยตัดริบบิ้นด้วยนะครับ','kǒh-tôhd khráb, chûay dtàd-ríb-bîn dûay ná khráb','Excuse me, could you cut the ribbon, please?'),'dtàd-ríb-bîn has been done. The queue is dtòh-kiw.']],
  ['chai',L('กาแฟดำแก้วหนึ่ง ลุงมีแต่แบงก์พันนะ','gaa-fae-dam gâew nùeng. lung mee dtàe báeng pan ná','One black coffee. I’ve only got a thousand-baht note.')],
  ['There are forty baht in the till. Explain to Lung Chai, who is older than you.',
   L('ลุงครับ ไม่มีเงินย่อยครับ','lung khráb, mâi mee ngoen-yôi khráb','Uncle, we haven’t got any change.'),
   [L('ลุงครับ ไม่มีเงินเดือนครับ','lung khráb, mâi mee ngoen-duean khráb','Uncle, there’s no salary.'),'ngoen-duean is a monthly salary. That’s true as well, but it isn’t his problem.'],
   [L('ลุงครับ ไม่มีออเดอร์ครับ','lung khráb, mâi mee oh-dôe khráb','Uncle, there are no orders.'),'There are forty. An oh-dôe is what people ask for. Coins and small notes are ngoen-yôi.']],
  ['chai',L('งั้นเลี้ยงทุกคนในคิวเลย','ngán líang túg khon nai kiw loei!','Then I’ll treat everybody in the queue!')],
  ['wan',L('เสิร์ฟก่อนเลย ถือถาดดีๆ อย่าให้หกนะ','sòef gòhn loei, tǔe tàad dee-dee, yàa hâi hòg ná!','Start serving, hold that tray straight, and don’t spill anything!')]]},
 review:{title:'The man in dark glasses',lines:[
  ['wan',L('คนนั้นแน่ ใส่แว่นดำ แอบถ่ายเพดานด้วย','khon nán nâe! sài wâen dam, àeb tàai pay-daan dûay!','It must be him! Dark glasses, and he’s sneaking photos of the ceiling!')],
  ['It’s Lung Chai. Pêe Wǎan has never seen him without his taxi. She wants you to go and be charming. Ask him about the café.',
   L('บรรยากาศร้านเป็นยังไงบ้างครับ','ban-yaa-gàad ráan bpen yang-ngai bâang khráb?','How do you like the atmosphere?'),
   [L('ผู้ติดตามร้านเป็นยังไงบ้างครับ','pûu-dtìd-dtaam ráan bpen yang-ngai bâang khráb?','How are the shop’s followers?'),'pûu-dtìd-dtaam are people online. How a place feels is ban-yaa-gàad.'],
   [L('ร้านเป็นไงมั่งวะ','ráan bpen ngai mâng wá?','How’s the place, eh?'),'wá is rough. Even friends are careful with it, and he’s older than you.']],
  ['chai',L('ก็ดีนะ ลุงขอใช้ห้องน้ำหน่อย','gôh dee ná. lung kǒh chái hôhng-náam nòi','It’s nice. Could I use the toilet?')],
  ['wan',L('เขาแอบตรวจห้องน้ำด้วย มืออาชีพมาก','kǎo àeb dtrùad hôhng-náam dûay! mue aa-chêeb mâag!','He’s secretly checking the toilet too! What a professional!')],
  ['At the sink, the quiet new assistant puts down a cup. Her phone lights up: 200,000 followers. Ask her.',
   L('น้องคือคนเขียนรีวิวเหรอครับ','nóhng kue khon kǐan ree-wiw rǒe khráb?','Are you the one who writes the reviews?'),
   [L('น้องคือคนเขียนคำขอเหรอครับ','nóhng kue khon kǐan kam-kǒh rǒe khráb?','Are you the one who writes the applications?'),'kam-kǒh is a form at the office. What people write about cafés is a ree-wiw.'],
   [L('แกเป็นใครเนี่ย','gae bpen krai nîa?','Who the heck are you?'),'gae is for very close friends. To someone younger you don’t know, use nóhng.']],
  ['mug',L('ค่ะ หนูบอกไม่ทัน ร้านยุ่งมาก นี่คำชมนะคะ','khâ. nǔu bòhg mâi tan. ráan yûng mâag. nêe kam-chom ná khá','Yes. I didn’t get a chance to say. It was so busy. That’s a compliment.')],
  ['wan',L('พี่เข้าใจผิด พี่นึกว่าเป็นพนักงานใหม่','pêe kâo-jai-pìd! pêe núeg wâa bpen pá-nág-ngaan mài!','I misunderstood! I thought you were the new assistant!')],
  ['wan',L('พี่ต้องปรับปรุงตัวแล้ว','pêe dtông bpràb-bprung dtua láew','I’ve got to do better.')],
  ['Pêe Wǎan is hiding behind Nîng. Say what you’ll do.',
   L('ขอชดเชยให้นะครับ','kǒh chód-choei hâi ná khráb','Let us make it up to you.'),
   [L('ขอร้องเรียนให้นะครับ','kǒh róhng-rian hâi ná khráb','Let us make a complaint for you.'),'róhng-rian is what she could do about you.'],
   [L('ขอรีวิวให้นะครับ','kǒh ree-wiw hâi ná khráb','Let us review you.'),'She’s the one who reviews. To put things right is chód-choei.']],
  ['wan',L('อย่าร้องเรียนพี่นะ','yàa róhng-rian pêe ná!','Please don’t make a complaint about me!')],
  ['mug',L('ไม่ร้องเรียนค่ะ ขอทิปเป็นโกโก้ได้ไหมคะ','mâi róhng-rian khâ. kǒh tíb bpen goh-gôh dâai mái khá?','I won’t. Could I have my tip in cocoa?')],
  ['mug',L('ผู้ติดตามหนูชอบเรื่องแบบนี้มากค่ะ','pûu-dtìd-dtaam nǔu chôhb rûeang bàeb née mâag khâ','My followers love this kind of story.')]]},
 closing:{title:'What the calculator says',lines:[
  ['wan',L('ยอดขายแปดหมื่นสี่พัน ดีมากเลยนะ','yôhd-kǎai bpàed mùen sèe pan. dee mâag loei ná!','Takings of eighty-four thousand. That’s really good!')],
  ['wan',L('แต่มีค่าเช่า ค่าจ้าง ภาษีแล้วก็ค่าขนม','dtàe mee kâa-châo, kâa-jâang, paa-sěe láew gôh kâa kà-nǒm','But there’s the rent, the wages, the tax and the cakes.')],
  ['She has gone very quiet. Ask the question she’s afraid of.',
   L('ขาดทุนเหรอครับ','kàad-tun rǒe khráb?','Did we make a loss?'),
   [L('ขาดทุนใช่ไหมล่ะ ว่าแล้ว','kàad-tun châi mái lâ, wâa láew','A loss, isn’t it? I knew it.'),'wâa láew is “told you so”. She can do without it tonight.'],
   [L('ลาออกเหรอครับ','laa-òhg rǒe khráb?','Are you resigning?'),'laa-òhg is leaving a job. When the shop loses money, it’s kàad-tun.']],
  ['wan',L('ไม่ขาดทุน มีกำไร สี่สิบบาท','mâi kàad-tun! mee gam-rai… sèe sìb bàad','No loss! We’ve got a profit of… forty baht.')],
  ['Forty baht. It’s less than a salted cocoa. She’s waiting for your face. Say something.',
   L('มีกำไรแล้ว ต้องฉลองครับ','mee gam-rai láew, dtông chà-lǒhng khráb!','It’s a profit. We have to celebrate!'),
   [L('มีกำไรแล้ว เจ๊งแน่ครับ','mee gam-rai láew, jéng nâe khráb!','It’s a profit. We’ll go bust for sure!'),'jéng is when the shop closes for good. This is good news.'],
   [L('ขอแสดงความยินดีกับผู้ประกอบการครับ','kǒh sà-daeng kwaam-yin-dee gàb pûu-bprà-gòhb-gaan khráb','Congratulations to the business owner.'),'That’s for a speech with a microphone. She’s your friend.']],
  ['wan',L('ฉลองด้วยเงินสี่สิบบาทเนี่ยนะ','chà-lǒhng dûay ngoen sèe sìb bàad nîa ná?','Celebrate with forty baht?')],
  ['leng',L('เฮียลงทุนกาแฟให้ ไม่คิดเงิน','hia long-tun gaa-fae hâi. mâi kíd ngoen','I’ll put in the coffee. No charge.')],
  ['nuan',L('ป้าไม่เข้าใจผิดแล้วนะ สิบกล่องพอดี','bpâa mâi kâo-jai-pìd láew ná. sìb glòhng poh-dee!','I haven’t got it wrong this time. Exactly ten boxes!')],
  ['chai',L('บรรยากาศดี บริการก็ดี','ban-yaa-gàad dee, boh-rí-gaan gôh dee!','Lovely atmosphere, lovely service!')],
  ['bee',L('มีคนคอมเมนต์ว่านิ่งยิ้มให้ด้วย','mee khon kohm-mén wâa nîng yím hâi dûay','Someone’s commented that Nîng smiled at them.')],
  ['suda',L('วันนี้ดิฉันมาเป็นลูกค้าประจำค่ะ ไม่ได้มาตรวจ','wan-née dì-chǎn maa bpen lûug-káa-bprà-jam khâ. mâi dâai maa dtrùad','Today I’m here as a regular. I haven’t come to inspect.')],
  ['suda',L('แต่ใบรับรองแพทย์ของคุณนิ่งล่ะคะ','dtàe bai-ráb-rohng-pâed kǒhng khun nîng lâ khá?','But what about Khun Nîng’s medical certificate?')],
  ['dtay',L('ตัดริบบิ้นอีกรอบไหม สนุกดี','dtàd-ríb-bîn ìig rôhb mái? sà-nùg dee','Shall we cut the ribbon again? It was fun.')],
  ['Everyone has come in. Khun Sù-daa has brought flowers for Nîng. Pêe Wǎan asks what you’d like to be: staff, or something else?',
   L('ผมเป็นหุ้นส่วนได้ไหมครับ','phǒm bpen hûn-sùan dâai mái khráb?','Could I be a partner?'),
   [L('ผมเป็นหุ่นได้ไหมครับ','phǒm bpen hùn dâai mái khráb?','Could I be a dummy?'),'One small sound away. hùn is a dummy. A partner is hûn-sùan.'],
   [L('ผมเป็นสาขาได้ไหมครับ','phǒm bpen sǎa-kǎa dâai mái khráb?','Could I be a branch?'),'sǎa-kǎa is another shop. A person who shares one is a hûn-sùan.']],
  ['wan',L('พี่กำลังจะขอพอดีเลย','pêe gam-lang jà kǒh poh-dee loei!','That’s just what I was going to ask!')],
  ['dtay',L('งั้นสาขาสองเปิดห้องเรานะ','ngán sǎa-kǎa sǒng bpòed hôhng rao ná','Then the second branch can be at my place.')],
  ['wan',L('ถ้าไม่เจ๊งก่อนนะ','tâa mâi jéng gòhn ná!','If we don’t go bust first!')]]}}};
// id|example|romanised|English
MORE.cafe.ex=`
k_laaohg|พี่ลาออกแล้วนะ|pêe laa-òhg láew ná|I’ve quit my job, you know.
k_tamleh|ทำเลดีมากใกล้รถไฟฟ้า|tam-lay dee mâag glâi ród-fai-fáa|It’s a great location, near the Skytrain.
k_jaokohng|ใครเป็นเจ้าของร้านครับ|krai bpen jâo-kǒhng ráan khráb|Who’s the owner of the shop?
k_sanyaa|อ่านสัญญาก่อนเซ็นนะ|àan sǎn-yaa gòhn sen ná|Read the contract before you sign it.
k_matjam|ต้องมัดจำกี่เดือนครับ|dtông mád-jam gèe duean khráb|How many months’ deposit do I have to pay?
k_tun|พี่มีทุนไม่เยอะ|pêe mee tun mâi yóe|I haven’t got much money to start with.
k_fun|ร้านนี้ฝุ่นเยอะมาก|ráan née fùn yóe mâag|There’s so much dust in this shop.
k_panang|ผนังตรงนี้เปียก|pà-nǎng dtrong-née bpìag|The wall is damp here.
k_pehdaan|มีน้ำหยดจากเพดาน|mee náam yòd jàag pay-daan|There’s water dripping from the ceiling.
k_hun|หุ่นตัวนี้น่ากลัวจัง|hùn dtua née nâa-glua jang|This shop dummy is really creepy.
k_taasii|วันนี้ทาสีผนังกัน|wan-née taa-sěe pà-nǎng gan|Let’s paint the walls today.
k_rok|ห้องผมรกมากครับ|hôhng phǒm róg mâag khráb|My room is such a mess.
k_mled|ขอดมเมล็ดกาแฟหน่อยครับ|kǒh dom má-léd-gaa-fae nòi khráb|Could I smell the coffee beans?
k_kua|กาแฟนี้คั่วเมื่อไหร่ครับ|gaa-fae née kûa mûea-rài khráb|When was this coffee roasted?
k_kom|กาแฟแก้วนี้ขมมาก|gaa-fae gâew née kǒm mâag|This cup of coffee is very bitter.
k_briao|กาแฟเปรี้ยวได้ด้วยเหรอ|gaa-fae bprîaw dâai dûay rǒe|Can coffee be sour as well?
k_glin|กลิ่นกาแฟหอมจัง|glìn gaa-fae hǒhm jang|The coffee smells lovely.
k_dtuayaang|ขอตัวอย่างไปชิมได้ไหมครับ|kǒh dtua-yàang bpai chim dâai mái khráb|Could I take a sample to try?
k_kaisong|ที่นี่ขายส่งไหมครับ|têe-nêe kǎai-sòng mái khráb|Do you sell wholesale here?
k_dtontun|ต้นทุนแก้วละยี่สิบบาท|dtôn-tun gâew lá yêe-sìb bàad|Each cup costs us twenty baht to make.
k_dtohraakaa|ผมต่อราคาไม่เก่ง|phǒm dtòh-raa-kaa mâi gèng|I’m not good at haggling.
k_jadsong|จัดส่งฟรีไหมครับ|jàd-sòng free mái khráb|Is delivery free?
k_lukkaa|วันนี้ลูกค้าเยอะมาก|wan-née lûug-káa yóe mâag|There were so many customers today.
k_grasohb|กระสอบนี้หนักมาก|grà-sòhb née nàg mâag|This sack is really heavy.
k_kamkoh|ผมกรอกคำขอแล้วครับ|phǒm gròhg kam-kǒh láew khráb|I’ve filled in the application.
k_baianuyaad|ร้านอาหารต้องมีใบอนุญาต|ráan aa-hǎan dtông mee bai-à-nú-yâad|A restaurant has to have a permit.
k_jaonaatii|ถามเจ้าหน้าที่ดีกว่า|tǎam jâo-nâa-têe dee gwàa|It’s better to ask an officer.
k_ehgasaan|เอกสารครบไหมครับ|àyg-gà-sǎan krób mái khráb|Are all the documents here?
k_khet|สำนักงานเขตปิดสี่โมงครึ่ง|sǎm-nág-ngaan-kàyd bpìd sèe mohng krûeng|The district office closes at half past four.
k_dtiddtoh|ติดต่อเรื่องอะไรคะ|dtìd-dtòh rûeang à-rai khá|What is it about, please?
k_tabianbaan|ขอสำเนาทะเบียนบ้านด้วยค่ะ|kǒh sǎm-nao tá-bian-bâan dûay khâ|A copy of your house registration as well, please.
k_badbprachaachon|พี่ลืมบัตรประชาชนไว้ที่บ้าน|pêe luem bàd-bprà-chaa-chon wái têe bâan|I left my ID card at home.
k_yuen|ต้องยื่นที่ไหนครับ|dtông yûen têe-nǎi khráb|Where do I hand it in?
k_grohg|กรุณากรอกตรงนี้ค่ะ|gà-rú-naa gròhg dtrong-née khâ|Please fill in this part.
k_anumad|เจ้าหน้าที่อนุมัติแล้วครับ|jâo-nâa-têe à-nú-mád láew khráb|The officer has approved it.
k_got|กฎที่นี่เยอะมาก|gòd têe-nêe yóe mâag|There are a lot of rules here.
k_dtuaagsohn|ตัวอักษรตัวนี้อ่านว่าอะไรครับ|dtua-àg-sǒhn dtua née àan wâa à-rai khráb|How do you read this letter?
k_sagot|คำนี้สะกดยังไงครับ|kam née sà-gòd yang-ngai khráb|How do you spell this word?
k_loogoo|โลโก้ร้านนี้น่ารักดี|loh-gôh ráan née nâa-rág dee|This shop’s logo is rather cute.
k_kanaat|ป้ายขนาดเท่าไหร่ครับ|bpâai kà-nàad tâo-rài khráb|What size is the sign?
k_sangtam|ป้ายนี้สั่งทำที่ไหนครับ|bpâai née sàng-tam têe-nǎi khráb|Where did you have this sign made?
k_baeb|ชอบแบบไหนมากกว่า|chôhb bàeb nǎi mâag gwàa|Which design do you like better?
k_dtiddtang|พรุ่งนี้ช่างมาติดตั้งป้าย|prûng-née châang maa dtìd-dtâng bpâai|Someone’s coming to put up the sign tomorrow.
k_gwaang|ประตูนี้ไม่กว้างพอ|bprà-dtuu née mâi gwâang poh|This door isn’t wide enough.
k_bandai|ช่วยจับบันไดหน่อยครับ|chûay jàb ban-dai nòi khráb|Could you hold the ladder?
k_sawaan|เสียงสว่านดังมาก|sǐang sà-wàan dang mâag|The drill is very loud.
k_dtabuu|ระวังเหยียบตะปูนะ|rá-wang yìab dtà-bpuu ná|Mind you don’t step on a nail.
k_iang|ป้ายเอียงหรือเปล่าครับ|bpâai iang rǔe bplào khráb|Is the sign crooked?
k_suut|สูตรนี้ของแม่พี่|sùud née kǒhng mâe pêe|This is my mum’s recipe.
k_suanpasom|ส่วนผสมมีอะไรบ้างครับ|sùan-pà-sǒm mee à-rai bâang khráb|What are the ingredients?
k_nomkon|ไม่ใส่นมข้นนะครับ|mâi sài nom-kôn ná khráb|No condensed milk, please.
k_chaayen|ชาเย็นหวานน้อยแก้วหนึ่งครับ|chaa-yen wǎan-nói gâew nùeng khráb|One Thai iced tea, less sweet.
k_gaafaedam|เมื่อเช้ากินกาแฟดำสองแก้ว|mûea-cháo gin gaa-fae-dam sǒng gâew|I had two black coffees this morning.
k_googoo|เด็กๆชอบโกโก้เย็น|dèg-dèg chôhb goh-gôh yen|Children love iced cocoa.
k_dtuang|ตวงน้ำก่อนแล้วใส่ชา|dtuang náam gòhn láew sài chaa|Measure out the water first, then put the tea in.
k_gluea|ใส่เกลือนิดเดียวพอ|sài gluea níd-diaw poh|Just a tiny bit of salt is enough.
k_dtangraakaa|ตั้งราคาแก้วละเท่าไหร่ดี|dtâng-raa-kaa gâew lá tâo-rài dee|How much should we charge per cup?
k_kaidee|เมนูนี้ขายดีมาก|may-nuu née kǎai-dee mâag|This one sells really well.
k_rotchaat|รสชาติแปลกๆนะ|ród-châad bplàeg-bplàeg ná|It tastes a bit odd.
k_krueangdueem|รับเครื่องดื่มอะไรดีคะ|ráb krûeang-dùem à-rai dee khá|What would you like to drink?
k_kukgii|คุกกี้ร้านนี้กรอบมาก|kúg-gêe ráan née gròhb mâag|The biscuits here are very crisp.
k_kruasohng|ครัวซองต์เพิ่งออกจากเตา|krua-sohng pôeng òhg jàag dtao|The croissants have just come out of the oven.
k_paai|พายชิ้นนี้ไส้อะไรครับ|paai chín née sâi à-rai khráb|What’s the filling in this pie?
k_yaangla|เอาอย่างละสองชิ้นครับ|ao yàang-lá sǒng chín khráb|Two of each, please.
k_jamnuan|ช่วยดูจำนวนให้หน่อยครับ|chûay duu jam-nuan hâi nòi khráb|Could you check the number for me?
k_glohng|ใส่กล่องให้หน่อยครับ|sài glòhng hâi nòi khráb|Could you put it in a box for me?
k_dtaoop|ระวังนะเตาอบร้อนมาก|rá-wang ná dtao-òb róhn mâag|Be careful, the oven’s very hot.
k_bpaeng|แป้งหมดแล้วครับ|bpâeng mòd láew khráb|We’ve run out of flour.
k_noei|เอาเนยออกจากตู้เย็นก่อน|ao noei òhg jàag dtûu-yen gòhn|Take the butter out of the fridge first.
k_op|อบยี่สิบนาทีพอ|òb yêe-sìb naa-tee poh|Bake it for twenty minutes. That’s enough.
k_lueaa|เหลือกี่ชิ้นครับ|lǔea gèe chín khráb|How many are left?
k_yokloek|ยกเลิกทันไหมครับ|yóg-lôeg tan mái khráb|Is there still time to cancel?
k_dtruat|พรุ่งนี้เขาจะมาตรวจร้าน|prûng-née kǎo jà maa dtrùad ráan|They’re coming to inspect the shop tomorrow.
k_kwaamsaaat|ความสะอาดสำคัญที่สุดค่ะ|kwaam-sà-àad sǎm-kan têe-sùd khâ|Cleanliness matters most.
k_tangdak|ร้านอาหารต้องมีถังดักไขมัน|ráan aa-hǎan dtông mee tǎng-dàg-kǎi-man|Restaurants have to have a grease trap.
k_pubprakohb|ผู้ประกอบการชื่ออะไรคะ|pûu-bprà-gòhb-gaan chûe à-rai khá|What is the business owner’s name?
k_bairabrohng|หมอออกใบรับรองแพทย์ให้แล้ว|mǒh òhg bai-ráb-rohng-pâed hâi láew|The doctor has given me a medical certificate.
k_paan|ผ่านแล้วครับดีใจมาก|pàan láew khráb dee-jai mâag|I’ve passed. I’m so happy.
k_kaabprab|ต้องจ่ายค่าปรับเท่าไหร่ครับ|dtông jàai kâa-bpràb tâo-rài khráb|How much is the fine?
k_hamsuup|ตรงนี้ห้ามสูบบุหรี่ครับ|dtrong-née hâam-sùub-bù-rèe khráb|There’s no smoking here.
k_tungmue|ใส่ถุงมือก่อนจับขนม|sài tǔng-mue gòhn jàb kà-nǒm|Put gloves on before you touch the cakes.
k_paaganbpuean|ผ้ากันเปื้อนผืนนี้ของใคร|pâa-gan-bpûean pǔen née kǒhng krai|Whose apron is this?
k_malaengsaap|เมื่อคืนเจอแมลงสาบในครัว|mûea-kuen joe má-laeng-sàab nai krua|I found a cockroach in the kitchen last night.
k_bprabbprung|ร้านปิดปรับปรุงสองวัน|ráan bpìd bpràb-bprung sǒng wan|The shop is closed for two days for improvements.
k_roek|ฤกษ์เปิดร้านกี่โมงครับ|rôeg bpòed ráan gèe mohng khráb|What’s the lucky time for opening the shop?
k_dtadribbin|ใครจะตัดริบบิ้น|krai jà dtàd-ríb-bîn|Who’s going to cut the ribbon?
k_dtohkiw|ต่อคิวตรงนี้ใช่ไหมครับ|dtòh-kiw dtrong-née châi mái khráb|This is where I queue, isn’t it?
k_faidap|เมื่อคืนไฟดับทั้งซอย|mûea-kuen fai-dàb táng soi|The whole soi lost power last night.
k_breekgoe|เบรกเกอร์อยู่หลังประตู|bràyg-gôe yùu lǎng bprà-dtuu|The circuit breaker is behind the door.
k_ngoenyoi|มีเงินย่อยไหมครับ|mee ngoen-yôi mái khráb|Have you got any small change?
k_qr|คิวอาร์โค้ดอยู่ตรงนี้ครับ|kiw-aa-kóhd yùu dtrong-née khráb|The QR code is here.
k_ohdoe|ออเดอร์เข้าไม่หยุดเลย|oh-dôe kâo mâi yùd loei|The orders keep coming in.
k_soef|โต๊ะสามเสิร์ฟหรือยัง|dtó sǎam sòef rǔe yang|Has table three been served yet?
k_taad|ถือถาดดีๆนะ|tǔe tàad dee-dee ná|Hold the tray carefully.
k_hok|ขอโทษครับผมทำกาแฟหก|kǒh-tôhd khráb phǒm tam gaa-fae hòg|Sorry, I’ve spilt the coffee.
k_panakngaan|ร้านนี้มีพนักงานสองคน|ráan née mee pá-nág-ngaan sǒng khon|This shop has two members of staff.
k_riiwiw|อ่านรีวิวก่อนไปดีกว่า|àan ree-wiw gòhn bpai dee gwàa|Better read the reviews before we go.
k_puudtiddtaam|ร้านนี้มีผู้ติดตามสองแสนคน|ráan née mee pûu-dtìd-dtaam sǒng sǎen khon|This shop has two hundred thousand followers.
k_kohmmen|อ่านคอมเมนต์แล้วยิ้มเลย|àan kohm-mén láew yím loei|The comments made me smile.
k_naenam|มีอะไรแนะนำไหมครับ|mee à-rai náe-nam mái khráb|Is there anything you’d recommend?
k_banyaagaat|ร้านนี้บรรยากาศดีมาก|ráan née ban-yaa-gàad dee mâag|This place has a lovely atmosphere.
k_bohrigaan|บริการดีแต่ช้าหน่อย|boh-rí-gaan dee dtàe cháa nòi|The service is good, but a bit slow.
k_rohngrian|มีลูกค้าร้องเรียนเรื่องเสียง|mee lûug-káa róhng-rian rûeang sǐang|A customer has complained about the noise.
k_kamchom|ขอบคุณสำหรับคำชมครับ|kòhb-khun sǎm-ràb kam-chom khráb|Thank you for the compliment.
k_chotchoei|ขอชดเชยด้วยเค้กนะครับ|kǒh chód-choei dûay kég ná khráb|Let me make it up to you with some cake.
k_tip|ให้ทิปยี่สิบบาทพอไหม|hâi tíb yêe-sìb bàad poh mái|Is a twenty-baht tip enough?
k_kaojaipit|ขอโทษครับผมเข้าใจผิด|kǒh-tôhd khráb phǒm kâo-jai-pìd|Sorry, I misunderstood.
k_aep|แมวแอบกินปลาอีกแล้ว|maew àeb gin bplaa ìig láew|The cat has been sneaking fish again.
k_gamrai|เดือนนี้ยังไม่มีกำไร|duean née yang mâi mee gam-rai|There’s no profit yet this month.
k_kaadtun|ขายถูกแบบนี้ขาดทุนแน่|kǎai tùug bàeb-née kàad-tun nâe|Sell this cheaply and you’re sure to make a loss.
k_yohdkaai|ยอดขายวันนี้ดีกว่าเมื่อวาน|yôhd-kǎai wan-née dee gwàa mûea-waan|Today’s sales were better than yesterday’s.
k_paasii|ราคานี้รวมภาษีหรือยังครับ|raa-kaa née ruam paa-sěe rǔe yang khráb|Does this price include tax?
k_kaajaang|ร้านจ่ายค่าจ้างทุกวันศุกร์|ráan jàai kâa-jâang túg wan-sùg|The shop pays wages every Friday.
k_kidleek|ขอยืมเครื่องคิดเลขหน่อยครับ|kǒh yuem krûeang-kíd-lâyg nòi khráb|Could I borrow your calculator?
k_hunsuan|เราเป็นหุ้นส่วนกัน|rao bpen hûn-sùan gan|We’re business partners.
k_jeng|ร้านเก่าเจ๊งไปแล้ว|ráan gào jéng bpai láew|The old shop has gone bust.
k_longtun|ลงทุนไปเยอะแล้ว|long-tun bpai yóe láew|I’ve already put a lot of money in.
k_lukkaapra|ผมเป็นลูกค้าประจำร้านนี้ครับ|phǒm bpen lûug-káa-bprà-jam ráan née khráb|I’m a regular at this place.
k_chalohng|คืนนี้ไปฉลองกัน|kuen-née bpai chà-lǒhng gan|Let’s go and celebrate tonight.
k_saakaa|ร้านนี้มีกี่สาขาครับ|ráan née mee gèe sǎa-kǎa khráb|How many branches does this shop have?`;
// id|note
MORE.cafe.notes=`
k_laaohg|laa-ngaan is only taking time off.
k_sanyaa|Between friends it’s a promise. In an office it’s a contract.
k_panang|A garden wall is gam-paeng.
k_mled|má-léd (seed) + gaa-fae (coffee).
k_kaisong|kǎai-bplìig is the opposite: selling one at a time.
k_kamkoh|kam (word) + kǒh (ask for).
k_khet|People usually just say kàyd.
k_dtiddtoh|It’s what a receptionist asks first.
k_tabianbaan|It shows who is registered as living at an address. Offices ask for it all the time.
k_yuen|One tone away from yuen, stand.
k_kanaat|For clothes, people say sái.
k_sangtam|sàng (order) + tam (make).
k_dtabuu|A fingernail is a different word: léb.
k_nomkon|nom (milk) + kôn (thick).
k_yaangla|The number comes after it.
k_tangdak|tǎng (tank) + dàg (catch) + kǎi-man (fat).
k_pubprakohb|You’ll see it on forms. In conversation, say jâo-kǒhng ráan.
k_tungmue|tǔng (bag) + mue (hand).
k_paaganbpuean|pâa (cloth) + gan (keep out) + bpûean (dirty).
k_roek|People ask a monk or a fortune teller for one before a wedding, a move or an opening.
k_ngoenyoi|What you get back after paying is ngoen-tohn.
k_hok|It sounds exactly like hòg, six.
k_rohngrian|Close to rohng-rian (โรงเรียน), school, but both the tone and the “oh” are different.
k_kaojaipit|kâo-jai (understand) + pìd (wrong).
k_kidleek|krûeang (machine) + kíd-lâyg (do sums).`;
(MORE.gloss??=[]).push(`
nâa-glua|น่ากลัว|frightening; creepy
dom|ดม|smell (put your nose to)
dèg-dèg|เด็กๆ|children
sǎen|แสน|hundred thousand
nâe|แน่|for sure
mài-mài|ใหม่ๆ|fresh; brand new
goen-bpai|เกินไป|too much
tâo|เท่า|equal; as … as
kǎeng|แข็ง|hard
ngoh|งอ|bent
grà-bpǒhng|กระป๋อง|tin; can
róhn-róhn|ร้อนๆ|nice and hot
gôh-dâai|ก็ได้|that’s fine; you can
jam-gàd|จำกัด|limited
ká-naen|คะแนน|marks; score
laa-bpùay|ลาป่วย|take sick leave
may|เมล์|bus (short for ród-may)
nâe|แน่ะ|(shows you’re impressed or surprised)
gréed|กรี๊ด|eek; scream
dtrong nǎi|ตรงไหน|where exactly
saeng|แซง|push in; overtake
mòh|เหมาะ|suitable
tam-má-daa|ธรรมดา|ordinary
glâa|กล้า|dare
sòhb|สอบ|take an exam
nîng|นิ่ง|Nîng (the dummy’s name)
tâan|ท่าน|that person (very respectful)
chǒei-chǒei|เฉยๆ|just; without doing anything
léng|เล้ง|Léng (his name)
grà-phǒm|กระผม|I (men, very formal)
kǒh-ráb|ขอรับ|yes, sir (old-fashioned)
kêm|เข้ม|strong; dark (roast)
níd-níd|นิดๆ|a little bit
lâyg|เลข|number
à|อะ|(softens a line, very casual)
sám|ซ้ำ|again; repeated
sù-daa|สุดา|Sù-daa (her name)
nám-príg|น้ำพริก|chilli dip
wǎng|หวัง|hope
à-pai|อภัย|forgive
wǎan-nòi|หวานหน่อย|rather sweet
chà-làad|ฉลาด|clever
máyd|เมตร|metre
hǒh|ห|the letter ห
hâeng|แห้ง|dry
chǒei-loei|เฉยเลย|(“believe it or not”)
sùd|สุด|the most
dtrong-dtrong|ตรงๆ|honestly; straight
mâad-dtrà-tǎan|มาตรฐาน|standard
hóei|เฮ้ย|hey (casual)
pí-sàyd|พิเศษ|special
ngong|งง|confused
nuan|นวล|Nuan (her name)
náb|นับ|count
oe|เออ|yeah (very casual)
níd-nueng|นิดนึง|a little bit
báeng|แบงก์|banknote
ngoen-duean|เงินเดือน|salary
kam-dtòhb|คำตอบ|answer
òe|เอ่อ|um
wá|วะ|(very rough ending)
aa-chêeb|อาชีพ|profession
nîa|เนี่ย|(points at what you mean, casual)
núeg|นึก|think; suppose
múg|มุก|Múg (her name)
sù-pâab|สุภาพ|polite
mùen|หมื่น|ten thousand
sà-daeng|แสดง|show; express
gwàad|กวาด|sweep
yài-yài|ใหญ่ๆ|nice and big
kàyd|เขต|district office (short)
wan nǎi|วันไหน|which day
taai|ทาย|guess
dtao|เตา|oven; stove
ruu|รู|hole
sàn|สั่น|shake; tremble
lûag|ลวก|scald; burn with something hot`);
// Close in meaning: joined to LINKS (links.js) when this file arrives.
MORE.cafe.links=[
{title:'What the money does',note:'Three words with tun, the money you start with. dtôn-tun is what a thing costs you, long-tun is putting money in, and kàad-tun is getting back less than you put in.',m:[{id:'k_dtontun',cue:'You add up what goes into one cup.'},{id:'k_longtun',cue:'You put your savings into a friend’s shop.'},{id:'k_kaadtun',cue:'You sold all day and have less than you started with.'},{id:'k_gamrai',cue:'There’s money left once everything is paid.'}]},
 {title:'Talking about a price',note:'The seller does one of them and the buyer does the other.',m:[{id:'k_dtangraakaa',cue:'You’re writing the menu and need a number beside each drink.'},{id:'k_dtohraakaa',cue:'You’d like to pay a bit less than they asked.'}]},
 {title:'What people say about a shop',note:'Anyone can write a ree-wiw or a kohm-mén. kam-chom is always kind, and róhng-rian never is.',m:[{id:'k_riiwiw',cue:'You write a page about the place you ate at.'},{id:'k_kohmmen',cue:'You add one line under somebody’s post.'},{id:'k_kamchom',cue:'Someone says that your cake is the best in town.'},{id:'k_rohngrian',cue:'The music next door is too loud, so you ring the office.'}]},
 {title:'Dealing with a form',note:'First gròhg, then yûen, then you wait for à-nú-mád.',m:[{id:'k_grohg',cue:'There’s an empty box for your name.'},{id:'k_yuen',cue:'The form is ready, and there’s a window with an officer behind it.'},{id:'k_anumad',cue:'The officer signs it and says yes.'}]}];
// CONTENT ONLY. Pêe Wǎan's notebook: one short chapter for each episode of the café story. Same format as chapters.js. src/29-reader.js shows it.
MORE.cafeChapters=[
 {id:'c_keys',title:'Page one',th:[['หน้า','nâa'],['แรก','râeg']],tease:'Pêe Wǎan starts a notebook for the shop, and the first thing in it is a list of worries.',key:'ลาออก สัญญา ทุน',lines:[
  ['',[['วันนี้','wan-née'],['ฉัน','chǎn'],['เป็น','bpen'],['เจ้าของ','jâo-kǒhng'],['ร้าน','ráan'],['แล้ว','láew'],'!'],'Today I’m the owner of a shop!'],
  ['',[['ร้าน','ráan'],['เก่า','gào'],['มาก','mâag'],',',['รก','róg'],['มาก','mâag'],',',['แล้ว','láew'],['ก็','gôh'],['มี','mee'],['หุ่น','hùn'],['หนึ่ง','nùeng'],['ตัว','dtua']],'It’s very old, very cluttered, and it has one dummy.'],
  ['',[['เมื่อ','mûea'],['วันศุกร์','wan-sùg'],['ฉัน','chǎn'],['เพิ่ง','pôeng'],['ลาออก','laa-òhg']],'I only left my job on Friday.'],
  ['',[['หัวหน้า','hǔa-nâa'],['ถาม','tǎam'],['ว่า','wâa'],['จะ','jà'],['ไป','bpai'],['ทำ','tam'],['อะไร','à-rai'],'.',['ฉัน','chǎn'],['บอก','bòhg'],['ว่า','wâa'],['ขาย','kǎai'],['กาแฟ','gaa-fae']],'My boss asked what I was going to do. I said, sell coffee.'],
  ['',[['หัวหน้า','hǔa-nâa'],['หัวเราะ','hǔa-róh'],['นาน','naan'],['มาก','mâag']],'My boss laughed for a very long time.'],
  ['',[['ทุน','tun'],['ของ','kǒhng'],['ฉัน','chǎn'],['มี','mee'],['ไม่','mâi'],['เยอะ','yóe'],'.',['จ่าย','jàai'],['มัดจำ','mád-jam'],['ไป','bpai'],['แล้ว','láew'],['ก็','gôh'],['เหลือ','lǔea'],['นิดเดียว','níd-diaw']],'I didn’t have much money to start with. After the deposit there’s hardly any left.'],
  ['',[['เจ้าของ','jâo-kǒhng'],['เก่า','gào'],['บอก','bòhg'],['ว่า','wâa'],['ทำเล','tam-lay'],['ดี','dee'],['มาก','mâag']],'The last owner told me it’s a great location.'],
  ['',[['แต่','dtàe'],['ทำไม','tam-mai'],['เขา','kǎo'],['ถึง','tǔeng'],['ย้าย','yáai'],['ล่ะ','lâ'],'?'],'So why did they move out?'],
  ['',[['ผนัง','pà-nǎng'],['มี','mee'],['รู','ruu'],'.',['เพดาน','pay-daan'],['มี','mee'],['น้ำ','náam'],['หยด','yòd'],'.',['ฝุ่น','fùn'],['เต็ม','dtem'],['พื้น','púen'],['เลย','loei']],'There are holes in the wall. The ceiling drips. The floor is covered in dust.'],
  ['',[['ฉัน','chǎn'],['เก็บ','gèb'],['ของ','kǒhng'],['รก','róg'],['ทั้ง','táng'],['บ่าย','bàai'],',',['แล้ว','láew'],['ก็','gôh'],['กวาด','gwàad'],['ฝุ่น','fùn']],'I cleared up the mess all afternoon, and swept up the dust.'],
  ['',[['แม่','mâe'],['โทร','toh'],['มา','maa'],['ถาม','tǎam'],['ว่า','wâa'],['ทำไม','tam-mai'],['ลาออก','laa-òhg'],'.',['ฉัน','chǎn'],['บอก','bòhg'],['ว่า','wâa'],['สัญญาณ','sǎn-yaan'],['ไม่','mâi'],['ดี','dee']],'Mum rang to ask why I’d quit. I said it was a bad line.'],
  ['',[['ฉัน','chǎn'],['อ่าน','àan'],['สัญญา','sǎn-yaa'],['หน้า','nâa'],['สอง','sǒng'],['ตอน','dtohn'],['บ่าย','bàai']],'This afternoon I read page two of the contract.'],
  ['',[['หน้า','nâa'],['สอง','sǒng'],['บอก','bòhg'],['ว่า','wâa'],['ต้อง','dtông'],['ซ่อม','sôhm'],['เอง','ayng'],['ทั้ง','táng'],['หมด','mòd']],'Page two says I have to do all the repairs myself.'],
  ['',[['พรุ่งนี้','prûng-née'],['จะ','jà'],['ทาสี','taa-sěe'],['กับ','gàb'],['เพื่อนบ้าน','pûean-bâan'],'.',['หุ่น','hùn'],['ยืน','yuen'],['ดู','duu'],['เฉยๆ','chǒei-chǒei']],'Tomorrow I’ll paint with my neighbour. The dummy will just stand and watch.']],
  q:[['What did her boss do?','Laughed for a long time','Offered her more money','Asked for a free coffee','Cried a little'],
   ['What does page two of the contract say?','She has to do the repairs herself','She can’t sell coffee','The rent goes up every month','The dummy must stay'],
   ['What makes her suspicious?','The last owner left, though the spot is so good','The keys don’t fit the door','The dummy has moved','The shop was far too cheap']]},
 {id:'c_beans',title:'Twelve cups',th:[['สิบ','sìb'],['สอง','sǒng'],['แก้ว','gâew']],tease:'Too much coffee, no sleep, and a delivery that goes to the wrong door.',key:'เมล็ดกาแฟ เปรี้ยว กระสอบ',lines:[
  ['',[['วันนี้','wan-née'],['เฮีย','hia'],['เล้ง','léng'],['เอา','ao'],['ตัวอย่าง','dtua-yàang'],['มา','maa'],['ให้','hâi'],['ชิม','chim']],'Hia Léng brought samples for us to taste today.'],
  ['',[['ฉัน','chǎn'],['ชิม','chim'],['ไป','bpai'],['สิบ','sìb'],['สอง','sǒng'],['แก้ว','gâew'],'.',['ตอนนี้','dtohn-née'],['ตี','dtee'],['สาม','sǎam'],['แล้ว','láew'],['ยัง','yang'],['ไม่','mâi'],['ง่วง','ngûang'],['เลย','loei']],'I tasted twelve cups. It’s three in the morning now, and I’m not sleepy at all.'],
  ['',[['แก้ว','gâew'],['แรก','râeg'],['ขม','kǒm'],'.',['แก้ว','gâew'],['ที่','têe'],['สอง','sǒng'],['ขม','kǒm'],['กว่า','gwàa']],'The first cup was bitter. The second was more bitter.'],
  ['',[['แก้ว','gâew'],['ที่','têe'],['เก้า','gâo'],['เปรี้ยว','bprîaw'],',',['แต่','dtàe'],['กลิ่น','glìn'],['หอม','hǒhm'],['เหมือน','mǔean'],['ผลไม้','pǒn-lá-mái']],'The ninth was sour, but it smelt of fruit.'],
  ['',[['เฮีย','hia'],['บอก','bòhg'],['ว่า','wâa'],['เพิ่ง','pôeng'],['คั่ว','kûa'],['เมื่อวาน','mûea-waan']],'Hia said it was roasted only yesterday.'],
  ['',[['ฉัน','chǎn'],['อยาก','yàag'],['ลอง','lohng'],['คั่ว','kûa'],['เอง','ayng'],['บ้าง','bâang'],'.',['เฮีย','hia'],['บอก','bòhg'],['ว่า','wâa'],['อย่า','yàa']],'I’d like to try roasting some myself. Hia said, don’t.'],
  ['',[['ฉัน','chǎn'],['ถาม','tǎam'],['เรื่อง','rûeang'],['ต้นทุน','dtôn-tun'],['เพราะ','próh'],['เคย','koei'],['ทำ','tam'],['บัญชี','ban-chee']],'I asked about the cost, because I used to do accounts.'],
  ['',[['เพื่อนบ้าน','pûean-bâan'],['ต่อราคา','dtòh-raa-kaa'],['ให้','hâi'],'.',['เฮีย','hia'],['หัวเราะ','hǔa-róh'],['แล้ว','láew'],['ก็','gôh'],['ลด','lód']],'My neighbour haggled for me. Hia laughed, then took some off.'],
  ['',[['เฮีย','hia'],['บอก','bòhg'],['ว่า','wâa'],['ขายส่ง','kǎai-sòng'],['ไม่','mâi'],['มี','mee'],['กำไร','gam-rai'],['หรอก','ròhg'],'.',['ฉัน','chǎn'],['ไม่','mâi'],['เชื่อ','chûea']],'He said, “There’s no profit in wholesale.” I don’t believe him.'],
  ['',[['ตอน','dtohn'],['เย็น','yen'],['เขา','kǎo'],['จัดส่ง','jàd-sòng'],['เมล็ดกาแฟ','má-léd-gaa-fae'],['สาม','sǎam'],['กระสอบ','grà-sòhb']],'In the evening he delivered three sacks of coffee beans.'],
  ['',[['แต่','dtàe'],['ร้าน','ráan'],['ยัง','yang'],['ไม่','mâi'],['มี','mee'],['เลข','lâyg'],['ที่','têe']],'But the shop doesn’t have a number yet.'],
  ['',[['กระสอบ','grà-sòhb'],['เลย','loei'],['ไป','bpai'],['อยู่','yùu'],['หน้า','nâa'],['ห้อง','hôhng'],['เพื่อนบ้าน','pûean-bâan']],'So the sacks ended up outside my neighbour’s flat.'],
  ['',[['ตอนนี้','dtohn-née'],['ห้อง','hôhng'],['เขา','kǎo'],['หอม','hǒhm'],['กว่า','gwàa'],['ร้าน','ráan'],['ฉัน','chǎn'],['อีก','ìig']],'Now their flat smells better than my shop.'],
  ['',[['หอม','hǒhm'],',',['แต่','dtàe'],['รก','róg'],['มาก','mâag']],'It smells good, but it’s a terrible mess.'],
  ['',[['ยัง','yang'],['ไม่','mâi'],['มี','mee'],['ลูกค้า','lûug-káa'],',',['แต่','dtàe'],['มี','mee'],['กาแฟ','gaa-fae'],['แล้ว','láew']],'I don’t have customers yet, but I do have coffee.']],
  q:[['Why is she awake at three in the morning?','She drank twelve cups of coffee','The dummy fell over','She’s painting the wall','She’s waiting for the delivery'],
   ['Where did the sacks end up?','Outside the neighbour’s flat','At Hia Léng’s shop','In the street','At the district office'],
   ['What was special about the ninth cup?','It was sour and smelt of fruit','It was cold','It had sugar in it','It was the most bitter of all']]},
 {id:'c_permit',title:'Nine pages',th:[['เก้า','gâo'],['หน้า','nâa']],tease:'A form, an officer, a rule nobody can explain, and a member of staff who never moves.',key:'ใบอนุญาต เจ้าหน้าที่ กฎ',lines:[
  ['',[['คำขอ','kam-kǒh'],['มี','mee'],['เก้า','gâo'],['หน้า','nâa'],'.',['ฉัน','chǎn'],['กรอก','gròhg'],['ผิด','pìd'],['สอง','sǒng'],['ครั้ง','kráng']],'The application has nine pages. I filled it in wrong twice.'],
  ['',[['ครั้ง','kráng'],['แรก','râeg'],['กรอก','gròhg'],['ชื่อ','chûe'],['ตัว','dtua'],['เอง','ayng'],['ผิด','pìd']],'The first time, I got my own name wrong.'],
  ['',[['เพื่อนบ้าน','pûean-bâan'],['โทร','toh'],['ไป','bpai'],['สำนักงานเขต','sǎm-nág-ngaan-kàyd'],['ให้','hâi']],'My neighbour rang the district office for me.'],
  ['',[['รอ','roh'],['สาย','sǎai'],['นาน','naan'],['มาก','mâag'],'.',['เพลง','playng'],['เดิม','doem'],['ซ้ำ','sám'],['ยี่สิบ','yêe-sìb'],['รอบ','rôhb']],'It was a very long wait. The same song, twenty times.'],
  ['',[['เจ้าหน้าที่','jâo-nâa-têe'],['ชื่อ','chûe'],['คุณ','khun'],['สุดา','sù-daa'],'.',['พูด','pûud'],['เพราะ','próh'],['มาก','mâag']],'The officer is called Khun Sù-daa. She’s very well spoken.'],
  ['',[['ต้อง','dtông'],['ยื่น','yûen'],['บัตรประชาชน','bàd-bprà-chaa-chon'],',',['ทะเบียนบ้าน','tá-bian-bâan'],['แล้ว','láew'],['ก็','gôh'],['เอกสาร','àyg-gà-sǎan'],['อีก','ìig'],['สี่','sèe'],['ใบ','bai']],'We have to hand in an ID card, a house registration and four more documents.'],
  ['',[['แม่','mâe'],['ส่ง','sòng'],['ทะเบียนบ้าน','tá-bian-bâan'],['มา','maa'],['จาก','jàag'],['เชียงใหม่','chiang-mài'],'.',['แม่','mâe'],['ส่ง','sòng'],['น้ำพริก','nám-príg'],['มา','maa'],['ด้วย','dûay']],'Mum sent the house registration from Chiang Mai. She sent chilli dip as well.'],
  ['',[['ใบอนุญาต','bai-à-nú-yâad'],['ออก','òhg'],['ช้า','cháa'],['เพราะ','próh'],['มี','mee'],['กฎ','gòd'],['เยอะ','yóe']],'The permit is slow because there are so many rules.'],
  ['',[['กฎ','gòd'],['ข้อ','kôh'],['หนึ่ง','nùeng'],['บอก','bòhg'],['ว่า','wâa'],['ต้อง','dtông'],['กรอก','gròhg'],['ชื่อ','chûe'],['พนักงาน','pá-nág-ngaan']],'One rule says you have to fill in the names of the staff.'],
  ['',[['ฉัน','chǎn'],['มี','mee'],['พนักงาน','pá-nág-ngaan'],['แค่','kâe'],['คน','khon'],['เดียว','diaw'],',',['เลย','loei'],['กรอก','gròhg'],['ชื่อ','chûe'],['คุณ','khun'],['นิ่ง','nîng'],['ด้วย','dûay']],'I’ve only got one member of staff, so I put down Khun Nîng as well.'],
  ['',[['หวัง','wǎng'],['ว่า','wâa'],['เจ้าหน้าที่','jâo-nâa-têe'],['จะ','jà'],['ไม่','mâi'],['ถาม','tǎam']],'I hope the officer won’t ask.'],
  ['',[['ถ้า','tâa'],['คุณ','khun'],['สุดา','sù-daa'],['อนุมัติ','à-nú-mád'],',',['ฉัน','chǎn'],['จะ','jà'],['ติดต่อ','dtìd-dtòh'],['เพื่อน','pûean'],['ทุก','túg'],['คน','khon'],['เลย','loei']],'If Khun Sù-daa approves it, I’ll get in touch with every friend I have.']],
  q:[['What came with the house registration?','Chilli dip','A letter from the bank','Money for the shop','A photo of her mother'],
   ['Who is “Khun Nîng”?','The shop dummy','A new waitress','The officer’s boss','Her old manager'],
   ['What did she get wrong the first time?','Her own name','The date','The address of the shop','The price of the permit']]},
 {id:'c_sign',title:'How sweet?',th:[['หวาน','wǎan'],['แค่','kâe'],['ไหน','nǎi']],tease:'The sign arrives, and it isn’t the sign she ordered.',key:'ป้าย ตัวอักษร สะกด',lines:[
  ['',[['ชื่อ','chûe'],['ร้าน','ráan'],['คือ','kue'],['หวานน้อย','wǎan-nói'],'.',['ฉัน','chǎn'],['คิด','kíd'],['ชื่อ','chûe'],['นี้','née'],['ตอน','dtohn'],['อาบน้ำ','àab-náam']],'The shop is called “Less Sweet”. I thought of the name in the shower.'],
  ['',[['ฉัน','chǎn'],['โทร','toh'],['ไป','bpai'],['สั่งทำ','sàng-tam'],['ป้าย','bpâai'],'.',['ฉัน','chǎn'],['สะกด','sà-gòd'],['ให้','hâi'],['เขา','kǎo'],['ฟัง','fang'],['สอง','sǒng'],['รอบ','rôhb']],'I rang to have the sign made. I spelt it out for them twice.'],
  ['',[['ฉัน','chǎn'],['จ่าย','jàai'],['มัดจำ','mád-jam'],['แล้ว','láew'],'.',['ต่อราคา','dtòh-raa-kaa'],['ไม่','mâi'],['ได้','dâai'],['เลย','loei']],'I paid the deposit. They wouldn’t let me haggle.'],
  ['',[['วันนี้','wan-née'],['ป้าย','bpâai'],['มา','maa'],['ถึง','tǔeng'],'.',['ขนาด','kà-nàad'],['ใหญ่','yài'],['มาก','mâag'],',',['กว้าง','gwâang'],['สอง','sǒng'],['เมตร','máyd']],'The sign came today. It’s a big one, two metres wide.'],
  ['',[['โลโก้','loh-gôh'],['สวย','sǔay'],'.',['แบบ','bàeb'],['ก็','gôh'],['สวย','sǔay'],'.',['แต่','dtàe'],['ตัวอักษร','dtua-àg-sǒhn'],['เกิน','goen'],['มา','maa'],['หนึ่ง','nùeng'],['ตัว','dtua']],'The logo is lovely. The design is lovely. But there’s one letter too many.'],
  ['',[['ตอนนี้','dtohn-née'],['ร้าน','ráan'],['ชื่อ','chûe'],['หวานหน่อย','wǎan-nòi']],'Now the shop is called “Rather Sweet”.'],
  ['',[['เพื่อนบ้าน','pûean-bâan'],['พยายาม','pá-yaa-yaam'],['ไม่','mâi'],['หัวเราะ','hǔa-róh']],'My neighbour tried not to laugh.'],
  ['',[['ช่าง','châang'],['เอก','èg'],['ขึ้น','kûen'],['บันได','ban-dai'],',',['ถือ','tǔe'],['สว่าน','sà-wàan'],['กับ','gàb'],['ตะปู','dtà-bpuu'],['เต็ม','dtem'],['มือ','mue']],'Châang Èg went up the ladder with a drill and a handful of nails.'],
  ['',[['เขา','kǎo'],['บอก','bòhg'],['ว่า','wâa'],['ติดตั้ง','dtìd-dtâng'],['ง่าย','ngâai'],['มาก','mâag'],'.',['แล้ว','láew'],['ตะปู','dtà-bpuu'],['ก็','gôh'],['ตก','dtòg'],['ใส่','sài'],['ชาเย็น','chaa-yen'],['ฉัน','chǎn']],'He said putting it up was easy. Then a nail fell in my iced tea.'],
  ['',[['เอียง','iang'],['ไหม','mái'],'?',['เอียง','iang'],['ซ้าย','sáai'],'.',['ตอนนี้','dtohn-née'],['ล่ะ','lâ'],'?',['เอียง','iang'],['ขวา','kwǎa']],'“Is it crooked?” “It leans left.” “And now?” “It leans right.”'],
  ['',[['หนึ่ง','nùeng'],['ชั่วโมง','chûa-mohng'],['ผ่าน','pàan'],['ไป','bpai'],'.',['ป้าย','bpâai'],['ตรง','dtrong'],['แล้ว','láew'],',',['แต่','dtàe'],['บันได','ban-dai'],['เอียง','iang']],'An hour went by. The sign was straight, but the ladder was crooked.'],
  ['',[['ห','hǒh'],['ตัว','dtua'],['นั้น','nán'],['อยู่','yùu'],['ที่','têe'],['ประตู','bprà-dtuu'],['ห้องน้ำ','hôhng-náam'],['แล้ว','láew']],'That letter ห is on the toilet door now.'],
  ['',[['สะกด','sà-gòd'],['ถูก','tùug'],['แล้ว','láew'],'.',['พรุ่งนี้','prûng-née'],['สี','sěe'],['ก็','gôh'],['แห้ง','hâeng']],'It’s spelt right at last. Tomorrow the paint will be dry.']],
  q:[['Where did she think of the name?','In the shower','On the Skytrain','At her old office','In a dream'],
   ['What was wrong with the sign?','It had one letter too many','It was too small','It was the wrong colour','It was broken'],
   ['What happened to the extra letter?','It went on the toilet door','It fell in the iced tea','It was thrown away','Châang Èg took it home']]},
 {id:'c_menu',title:'The secret recipe',th:[['สูตร','sùud'],['ลับ','láb']],tease:'How a mistake with two jars became the most popular drink in the shop.',key:'เกลือ สูตร รสชาติ',lines:[
  ['',[['วันนี้','wan-née'],['เรา','rao'],['ชิม','chim'],['เครื่องดื่ม','krûeang-dùem'],['ทั้ง','táng'],['เมนู','may-nuu']],'Today we tasted every drink on the menu.'],
  ['',[['กาแฟดำ','gaa-fae-dam'],['ดี','dee'],'.',['ชาเย็น','chaa-yen'],['ไม่','mâi'],['ดี','dee'],['เลย','loei']],'The black coffee was good. The iced tea was not good at all.'],
  ['',[['เมล็ดกาแฟ','má-léd-gaa-fae'],['คั่ว','kûa'],['ใหม่ๆ','mài-mài'],',',['กลิ่น','glìn'],['หอม','hǒhm'],['ทั้ง','táng'],['ร้าน','ráan']],'The beans are freshly roasted, and the whole shop smells of them.'],
  ['',[['ชาเย็น','chaa-yen'],['รสชาติ','ród-châad'],['เหมือน','mǔean'],['น้ำ','náam'],['ทะเล','tá-lay'],'.',['ฉัน','chǎn'],['งง','ngong'],['มาก','mâag']],'The iced tea tasted like sea water. I was very confused.'],
  ['',[['ฉัน','chǎn'],['ตวง','dtuang'],['ทุก','túg'],['อย่าง','yàang'],['ตาม','dtaam'],['สูตร','sùud'],['ของ','kǒhng'],['แม่','mâe']],'I measured everything by my mum’s recipe.'],
  ['',[['ส่วนผสม','sùan-pà-sǒm'],['มี','mee'],['แค่','kâe'],['ชา','chaa'],',',['นมข้น','nom-kôn'],['แล้ว','láew'],['ก็','gôh'],['น้ำตาล','nám-dtaan']],'The only ingredients are tea, condensed milk and sugar.'],
  ['',[['แต่','dtàe'],['น้ำตาล','nám-dtaan'],['ของ','kǒhng'],['ฉัน','chǎn'],['คือ','kue'],['เกลือ','gluea']],'But my sugar was salt.'],
  ['',[['เต้','dtây'],['หัวเราะ','hǔa-róh'],['จน','jon'],['โกโก้','goh-gôh'],['หก','hòg']],'Dtây laughed so much that the cocoa got spilt.'],
  ['',[['แล้ว','láew'],['บี','bee'],['ก็','gôh'],['ชิม','chim'],['โกโก้','goh-gôh'],['ที่','têe'],['เหลือ','lǔea'],'.',['เธอ','toe'],['เงียบ','ngîab'],['ไป','bpai'],['นาน','naan']],'Then Bee tried what was left of the cocoa. She went quiet for a long time.'],
  ['',[['เธอ','toe'],['บอก','bòhg'],['ว่า','wâa'],['อย่า','yàa'],['แก้','gâe'],['สูตร','sùud'],['นี้','née'],['นะ','ná']],'She said, “Don’t change this recipe.”'],
  ['',[['เรา','rao'],['ตั้งราคา','dtâng-raa-kaa'],['แก้ว','gâew'],['ละ','lá'],['ห้า','hâa'],['สิบ','sìb'],['ห้า','hâa'],['บาท','bàad']],'We set the price at fifty-five baht a glass.'],
  ['',[['ต้นทุน','dtôn-tun'],['แก้ว','gâew'],['ละ','lá'],['สิบ','sìb'],['แปด','bpàed'],['บาท','bàad']],'Each glass costs us eighteen baht to make.'],
  ['',[['แก้ว','gâew'],['สั่งทำ','sàng-tam'],['ก็','gôh'],['มา','maa'],['แล้ว','láew'],',',['มี','mee'],['โลโก้','loh-gôh'],['ร้าน','ráan'],['ด้วย','dûay'],'.',['มี','mee'],['สอง','sǒng'],['ขนาด','kà-nàad']],'The cups I had made have come too, with the shop’s logo on them. There are two sizes.'],
  ['',[['ตอน','dtohn'],['บ่าย','bàai'],['ฉัน','chǎn'],['ซื้อ','súe'],['เกลือ','gluea'],['เพิ่ม','pôem'],['สาม','sǎam'],['ถุง','tǔng']],'In the afternoon I bought three more bags of salt.'],
  ['',[['คน','khon'],['ขาย','kǎai'],['ถาม','tǎam'],['ว่า','wâa'],['ขาย','kǎai'],['อะไร','à-rai'],'.',['ฉัน','chǎn'],['บอก','bòhg'],['ว่า','wâa'],['ขาย','kǎai'],['เครื่องดื่ม','krûeang-dùem']],'The seller asked what I sell. I said, drinks.'],
  ['',[['เขา','kǎo'],['ไม่','mâi'],['ถาม','tǎam'],['ต่อ','dtòh'],'.',['หวัง','wǎng'],['ว่า','wâa'],['จะ','jà'],['ขายดี','kǎai-dee'],['นะ','ná']],'They didn’t ask any more. I hope it sells well.']],
  q:[['What did the iced tea taste like?','Sea water','Coffee','Chilli dip','Nothing at all'],
   ['What did Bee tell her to do with the cocoa recipe?','Leave it as it is','Add more sugar','Throw it away','Give it to Dtây'],
   ['What did she buy in the afternoon?','More salt','More sugar','Labels for the jars','A new notebook']]},
 {id:'c_cakes',title:'Ten of each',th:[['อย่างละ','yàang-lá'],['สิบ','sìb']],tease:'Thirty boxes, one small kitchen, and a day of finding people who like pie.',key:'กล่อง ยกเลิก เหลือ',lines:[
  ['',[['ป้า','bpâa'],['นวล','nuan'],['อบ','òb'],['ขนม','kà-nǒm'],['อร่อย','à-ròi'],['ที่สุด','têe-sùd'],['ใน','nai'],['ตลาด','dtà-làad']],'Bpâa Nuan bakes the best cakes in the market.'],
  ['',[['เตาอบ','dtao-òb'],['ของ','kǒhng'],['ป้า','bpâa'],['ใหญ่','yài'],['เท่า','tâo'],['รถ','ród']],'Her oven is as big as a car.'],
  ['',[['ป้า','bpâa'],['ขายส่ง','kǎai-sòng'],['ให้','hâi'],['ร้าน','ráan'],['กาแฟ','gaa-fae'],['สิบ','sìb'],['ร้าน','ráan'],',',['เลย','loei'],['เอา','ao'],['ตัวอย่าง','dtua-yàang'],['มา','maa'],['ให้','hâi'],['ฉัน','chǎn'],['ชิม','chim'],['ก่อน','gòhn']],'She sells wholesale to ten cafés, so she let me taste samples first.'],
  ['',[['ฉัน','chǎn'],['ถาม','tǎam'],['ว่า','wâa'],['ส่วนผสม','sùan-pà-sǒm'],['มี','mee'],['อะไร','à-rai'],['บ้าง','bâang'],'.',['ป้า','bpâa'],['บอก','bòhg'],['ว่า','wâa'],['ความ','kwaam'],['รัก','rág']],'I asked what the ingredients were. She said, “Love.”'],
  ['',[['ฉัน','chǎn'],['โทร','toh'],['ไป','bpai'],['สั่ง','sàng'],['อย่างละ','yàang-lá'],['สิบ','sìb'],'.',['ป้า','bpâa'],['บอก','bòhg'],['ว่า','wâa'],['ได้','dâai'],['จ้ะ','jâ']],'I rang to order ten of each. She said, “Right you are.”'],
  ['',[['วันนี้','wan-née'],['ขนม','kà-nǒm'],['มา','maa'],['สาม','sǎam'],['สิบ','sìb'],['กล่อง','glòhng']],'Today thirty boxes came.'],
  ['',[['บน','bon'],['กล่อง','glòhng'],['มี','mee'],['ตัวอักษร','dtua-àg-sǒhn'],['ใหญ่ๆ','yài-yài'],',',['สะกด','sà-gòd'],['ถูก','tùug'],['ด้วย','dûay']],'There are big letters on the boxes, and they’re even spelt right.'],
  ['',[['ฉัน','chǎn'],['นับ','náb'],['จำนวน','jam-nuan'],['อีก','ìig'],['ที','tee'],'.',['หนึ่ง','nùeng'],['ร้อย','rói'],['ยี่สิบ','yêe-sìb'],['ชิ้น','chín']],'I counted them again. A hundred and twenty pieces.'],
  ['',[['ยกเลิก','yóg-lôeg'],['ไม่','mâi'],['ได้','dâai'],',',['เพราะ','próh'],['ป้า','bpâa'],['อบ','òb'],['เสร็จ','sèd'],['แล้ว','láew']],'I couldn’t cancel, because she had finished baking.'],
  ['',[['ครัว','krua'],['เพื่อนบ้าน','pûean-bâan'],['เลย','loei'],['มี','mee'],['แต่','dtàe'],['กล่อง','glòhng'],'.',['เปิด','bpòed'],['ตู้เย็น','dtûu-yen'],['ก็','gôh'],['ไม่','mâi'],['ได้','dâai']],'So my neighbour’s kitchen is all boxes. You can’t even open the fridge.'],
  ['',[['เรา','rao'],['เอา','ao'],['คุกกี้','kúg-gêe'],['ไป','bpai'],['ขาย','kǎai'],['ที่','têe'],['โรงเรียน','rohng-rian']],'We took the biscuits to sell at the school.'],
  ['',[['เรา','rao'],['ตั้งราคา','dtâng-raa-kaa'],['ชิ้น','chín'],['ละ','lá'],['ยี่สิบ','yêe-sìb'],['บาท','bàad']],'We set the price at twenty baht each.'],
  ['',[['ลุง','lung'],['ชัย','chai'],['ซื้อ','súe'],['พาย','paai'],['ไป','bpai'],['ให้','hâi'],['คนขับ','khon-kàb'],['แท็กซี่','tág-sêe'],['ทุก','túg'],['คน','khon']],'Lung Chai bought pies for all the taxi drivers.'],
  ['',[['ครัวซองต์','krua-sohng'],['เนย','noei'],['เยอะ','yóe'],['มาก','mâag'],'.',['พระ','prá'],['บอก','bòhg'],['ว่า','wâa'],['อร่อย','à-ròi']],'The croissants were full of butter. The monks said they were good.'],
  ['',[['ตอน','dtohn'],['เย็น','yen'],['เหลือ','lǔea'],['สี่','sèe'],['ชิ้น','chín'],'.',['เรา','rao'],['กิน','gin'],['กัน','gan'],['คน','khon'],['ละ','lá'],['ชิ้น','chín']],'In the evening there were four left. We had one each.'],
  ['',[['เรา','rao'],['มี','mee'],['สาม','sǎam'],['คน','khon'],'.',['ชิ้น','chín'],['ที่','têe'],['สี่','sèe'],['ให้','hâi'],['นิ่ง','nîng']],'There are three of us. The fourth was for Nîng.'],
  ['',[['ฉัน','chǎn'],['มี','mee'],['แป้ง','bpâeng'],['ติด','dtìd'],['ผม','phǒm','hair'],['ทั้ง','táng'],['วัน','wan'],',',['แต่','dtàe'],['ไม่','mâi'],['มี','mee'],['ใคร','krai'],['บอก','bòhg']],'I had flour in my hair all day, and nobody told me.']],
  q:[['How big is Bpâa Nuan’s oven?','As big as a car','As small as a box','As tall as the shop','As wide as the sign'],
   ['Where did the pies go?','To the taxi drivers','To the school','To the district office','Back to the baker'],
   ['What did nobody tell her?','She had flour in her hair','A box was missing','The fridge was open','The pies were burnt']]},
 {id:'c_inspect',title:'Khun Sù-daa comes to inspect',th:[['คุณ','khun'],['สุดา','sù-daa'],['มา','maa'],['ตรวจ','dtrùad']],tease:'Pêe Wǎan’s longest forty minutes, with a toy in the middle of them.',key:'ตรวจ ผ่าน แมลงสาบ',lines:[
  ['',[['ฉัน','chǎn'],['ล้าง','láang'],['ร้าน','ráan'],['สาม','sǎam'],['รอบ','rôhb'],'.',['ถังดักไขมัน','tǎng-dàg-kǎi-man'],['ก็','gôh'],['ล้าง','láang']],'I cleaned the shop three times. I cleaned the grease trap as well.'],
  ['',[['ช่าง','châang'],['เอก','èg'],['มา','maa'],['ติดตั้ง','dtìd-dtâng'],['เมื่อวาน','mûea-waan'],'.',['ขนาด','kà-nàad'],['ใหญ่','yài'],',',['กว้าง','gwâang'],['เท่า','tâo'],['ตู้เย็น','dtûu-yen']],'Châang Èg came to install it yesterday. It’s a big one, as wide as a fridge.'],
  ['',[['คุณ','khun'],['สุดา','sù-daa'],['มา','maa'],['เก้า','gâo'],['โมง','mohng'],['ตรง','dtrong']],'Khun Sù-daa came at exactly nine.'],
  ['',[['เธอ','toe'],['ถาม','tǎam'],['ว่า','wâa'],['ใคร','krai'],['เป็น','bpen'],['เจ้าของ','jâo-kǒhng'],'.',['ฉัน','chǎn'],['ยก','yóg'],['มือ','mue']],'She asked who the owner was. I put my hand up.'],
  ['',[['เธอ','toe'],['ตรวจ','dtrùad'],['ถุงมือ','tǔng-mue'],',',['ผ้ากันเปื้อน','pâa-gan-bpûean'],['แล้ว','láew'],['ก็','gôh'],['ใต้','dtâi'],['โต๊ะ','dtó']],'She checked the gloves, the aprons and under the tables.'],
  ['',[['เธอ','toe'],['บอก','bòhg'],['ว่า','wâa'],['ความสะอาด','kwaam-sà-àad'],['ดี','dee'],['มาก','mâag'],'.',['ฉัน','chǎn'],['เกือบ','gùeab'],['ร้องไห้','róhng-hâi']],'She said the cleanliness was very good. I almost cried.'],
  ['',[['เธอ','toe'],['ถาม','tǎam'],['ว่า','wâa'],['ส่วนผสม','sùan-pà-sǒm'],['ของ','kǒhng'],['โกโก้','goh-gôh'],['มี','mee'],['อะไร','à-rai'],'.',['ฉัน','chǎn'],['บอก','bòhg'],['ว่า','wâa'],['เกลือ','gluea']],'She asked what the ingredients of the cocoa were. I said, salt.'],
  ['',[['สำนักงานเขต','sǎm-nág-ngaan-kàyd'],['มี','mee'],['กฎ','gòd'],['เรื่อง','rûeang'],['ถังดักไขมัน','tǎng-dàg-kǎi-man'],',',['แต่','dtàe'],['ไม่','mâi'],['มี','mee'],['กฎ','gòd'],['เรื่อง','rûeang'],['เกลือ','gluea']],'The district office has rules about grease traps, but none about salt.'],
  ['',[['แล้ว','láew'],['เธอ','toe'],['ก็','gôh'],['ถาม','tǎam'],['หา','hǎa'],['ใบรับรองแพทย์','bai-ráb-rohng-pâed'],['ของ','kǒhng'],['คุณ','khun'],['นิ่ง','nîng']],'Then she asked for Khun Nîng’s medical certificate.'],
  ['',[['ฉัน','chǎn'],['พูด','pûud'],['ไม่','mâi'],['ออก','òhg'],'.',['เพื่อนบ้าน','pûean-bâan'],['เลย','loei'],['พูด','pûud'],['แทน','taen']],'I couldn’t speak, so my neighbour spoke for me.'],
  ['',[['คุณ','khun'],['สุดา','sù-daa'],['มอง','mohng'],['หุ่น','hùn'],'.',['หุ่น','hùn'],['ก็','gôh'],['มอง','mohng'],['คุณ','khun'],['สุดา','sù-daa']],'Khun Sù-daa looked at the dummy. The dummy looked at Khun Sù-daa.'],
  ['',[['ฉัน','chǎn'],['เห็น','hěn'],['แมลงสาบ','má-laeng-sàab'],['บน','bon'],['โต๊ะ','dtó'],',',['แล้ว','láew'],['ก็','gôh'],['กรี๊ด','gréed']],'I saw a cockroach on the table, and I screamed.'],
  ['',[['แมลงสาบ','má-laeng-sàab'],['เป็น','bpen'],['ของ','kǒhng'],['เล่น','lên'],['ที่','têe'],['น้อง','nóhng'],['กอล์ฟ','góhf'],['วาง','waang'],['ไว้','wái']],'The cockroach was a toy that Nóhng Góhf had left there.'],
  ['',[['คุณ','khun'],['สุดา','sù-daa'],['ยิ้ม','yím'],['นิดเดียว','níd-diaw'],'.',['ฉัน','chǎn'],['เห็น','hěn'],['นะ','ná']],'Khun Sù-daa smiled, just a little. I saw it.'],
  ['',[['เรา','rao'],['ผ่าน','pàan'],['แล้ว','láew'],'!',['ไม่','mâi'],['มี','mee'],['ค่าปรับ','kâa-bpràb']],'We passed! There’s no fine.'],
  ['',[['ต้อง','dtông'],['ปรับปรุง','bpràb-bprung'],['อย่าง','yàang'],['เดียว','diaw'],',',['คือ','kue'],['ติด','dtìd'],['ป้าย','bpâai'],['ห้ามสูบบุหรี่','hâam-sùub-bù-rèe']],'There’s only one thing to improve: we have to put up a no-smoking sign.'],
  ['',[['ใน','nai'],['แบบฟอร์ม','bàeb-fohm'],['เขียน','kǐan'],['ว่า','wâa'],['ผู้ประกอบการ','pûu-bprà-gòhb-gaan'],',',['ดี','dee'],'.',['พนักงาน','pá-nág-ngaan'],',',['เงียบ','ngîab'],['มาก','mâag']],'On the form she wrote, “Business owner: good. Staff: very quiet.”']],
  q:[['What did Khun Sù-daa ask for?','Khun Nîng’s medical certificate','A salted cocoa','Pêe Wǎan’s old job title','The key to the toilet'],
   ['Whose cockroach was it?','Góhf’s','The dummy’s','Bpâa Nuan’s','Nobody knew'],
   ['What still has to be done?','Put up a no-smoking sign','Pay a fine','Buy new gloves','Move the grease trap']]},
 {id:'c_opening',title:'The first day',th:[['วัน','wan'],['แรก','râeg']],tease:'Opening day, minute by minute, written with sore feet.',key:'ไฟดับ ฤกษ์ ออเดอร์',lines:[
  ['',[['พระ','prá'],['บอก','bòhg'],['ว่า','wâa'],['ฤกษ์','rôeg'],['ดี','dee'],['คือ','kue'],['เก้า','gâo'],['โมง','mohng'],['เก้า','gâo'],['นาที','naa-tee']],'The monk said that the lucky time was nine minutes past nine.'],
  ['',[['เขต','kàyd'],['อนุมัติ','à-nú-mád'],['แล้ว','láew'],'.',['ใน','nai'],['ใบอนุญาต','bai-à-nú-yâad'],['เขียน','kǐan'],['ว่า','wâa'],['ผู้ประกอบการ','pûu-bprà-gòhb-gaan'],['คือ','kue'],['ฉัน','chǎn']],'The district office has approved it. The permit says that the business owner is me.'],
  ['',[['เรา','rao'],['ใส่','sài'],['ผ้ากันเปื้อน','pâa-gan-bpûean'],['กับ','gàb'],['ถุงมือ','tǔng-mue'],['ใหม่','mài']],'We put on new aprons and gloves.'],
  ['',[['เก้า','gâo'],['โมง','mohng'],['แปด','bpàed'],['นาที','naa-tee'],['ไฟดับ','fai-dàb']],'At eight minutes past nine the power went off.'],
  ['',[['เต้','dtây'],['ถาม','tǎam'],['ว่า','wâa'],['ยกเลิก','yóg-lôeg'],['วันนี้','wan-née'],['ทัน','tan'],['ไหม','mái']],'Dtây asked if there was still time to cancel today.'],
  ['',[['เต้','dtây'],['วิ่ง','wîng'],['ไป','bpai'],['เปิด','bpòed'],['เบรกเกอร์','bràyg-gôe'],'.',['เรา','rao'],['ตัดริบบิ้น','dtàd-ríb-bîn'],['ทัน','tan'],['พอดี','poh-dee']],'Dtây ran to the circuit breaker. We cut the ribbon just in time.'],
  ['',[['คน','khon'],['ต่อคิว','dtòh-kiw'],['ยาว','yaao'],['ถึง','tǔeng'],['หน้า','nâa'],['วัด','wád']],'The queue went all the way to the temple.'],
  ['',[['ลุง','lung'],['ชัย','chai'],['จ่าย','jàai'],['แบงก์','báeng'],['พัน','pan'],'.',['ร้าน','ráan'],['ไม่','mâi'],['มี','mee'],['เงินย่อย','ngoen-yôi']],'Lung Chai paid with a thousand-baht note. We had no change.'],
  ['',[['เขา','kǎo'],['เลย','loei'],['เลี้ยง','líang'],['กาแฟ','gaa-fae'],['ทุก','túg'],['คน','khon'],['ใน','nai'],['คิว','kiw']],'So he bought coffee for everybody in the queue.'],
  ['',[['เขา','kǎo'],['จอด','jòhd'],['แท็กซี่','tág-sêe'],['ใต้','dtâi'],['ป้าย','bpâai'],['ห้าม','hâam'],['จอด','jòhd'],',',['เลย','loei'],['ต้อง','dtông'],['จ่าย','jàai'],['ค่าปรับ','kâa-bpràb'],['ด้วย','dûay']],'He’d parked his taxi under a no-parking sign, so he had a fine to pay as well.'],
  ['',[['หลัง','lǎng'],['จาก','jàag'],['นั้น','nán'],['ทุก','túg'],['คน','khon'],['ใช้','chái'],['คิวอาร์โค้ด','kiw-aa-kóhd'],'.',['ฉัน','chǎn'],['ดีใจ','dee-jai'],['มาก','mâag']],'After that everyone used the QR code. I was so glad.'],
  ['',[['ออเดอร์','oh-dôe'],['เข้า','kâo'],['ไม่','mâi'],['หยุด','yùd'],'.',['เพื่อนบ้าน','pûean-bâan'],['เสิร์ฟ','sòef'],['เร็ว','reo'],['มาก','mâag']],'The orders kept coming. My neighbour served very fast.'],
  ['',[['ฉัน','chǎn'],['ตวง','dtuang'],['นมข้น','nom-kôn'],['มือ','mue'],['สั่น','sàn'],['เลย','loei']],'My hands shook as I measured out the condensed milk.'],
  ['',[['เต้','dtây'],['ทำ','tam'],['ถาด','tàad'],['ตก','dtòg'],'.',['โกโก้','goh-gôh'],['หก','hòg'],['สี่','sèe'],['แก้ว','gâew']],'Dtây dropped a tray. Four cocoas got spilt.'],
  ['',[['ลูกค้า','lûug-káa'],['ถาม','tǎam'],['นิ่ง','nîng'],['ว่า','wâa'],['ห้องน้ำ','hôhng-náam'],['อยู่','yùu'],['ไหน','nǎi']],'A customer asked Nîng where the toilet was.'],
  ['',[['เขา','kǎo'],['รอ','roh'],['คำตอบ','kam-dtòhb'],['นาน','naan'],['มาก','mâag']],'They waited a long time for an answer.'],
  ['',[['พนักงาน','pá-nág-ngaan'],['คน','khon'],['นี้','née'],['ไม่','mâi'],['เคย','koei'],['ทำ','tam'],['ถาด','tàad'],['ตก','dtòg'],',',['แต่','dtàe'],['ก็','gôh'],['ไม่','mâi'],['เคย','koei'],['เสิร์ฟ','sòef']],'That member of staff has never dropped a tray, but has never served anyone either.'],
  ['',[['ทำเล','tam-lay'],['ดี','dee'],['จริงๆ','jing-jing'],'.',['ทั้ง','táng'],['ซอย','soi'],['ได้','dâai'],['กลิ่น','glìn'],['กาแฟ','gaa-fae']],'It really is a great location. The whole soi could smell the coffee.']],
  q:[['When did the power go off?','One minute before the lucky time','In the middle of the night','After the first customer','While the monk was speaking'],
   ['What did Lung Chai do with his thousand baht?','Bought coffee for the whole queue','Took it home again','Gave it to the temple','Bought four cocoas'],
   ['Who was asked the way to the toilet?','The dummy','Dtây','Lung Chai','The monk']]},
 {id:'c_review',title:'Five stars',th:[['ห้า','hâa'],['ดาว','daao']],tease:'The review, the comments, and a tip in the wrong pocket.',key:'รีวิว เข้าใจผิด คำชม',lines:[
  ['',[['วันนี้','wan-née'],['ฉัน','chǎn'],['เข้าใจผิด','kâo-jai-pìd'],['สอง','sǒng'],['เรื่อง','rûeang']],'I got two things wrong today.'],
  ['',[['ลูกค้า','lûug-káa'],['ยัง','yang'],['ต่อคิว','dtòh-kiw'],['ยาว','yaao'],',',['ออเดอร์','oh-dôe'],['ก็','gôh'],['เยอะ','yóe'],'.',['ฉัน','chǎn'],['แลก','lâeg'],['เงินย่อย','ngoen-yôi'],['ไว้','wái'],['เยอะ','yóe'],['แล้ว','láew']],'There’s still a long queue, and lots of orders. I’ve got plenty of change in now.'],
  ['',[['เรื่อง','rûeang'],['แรก','râeg'],',',['ผู้ชาย','pûu-chaai'],['แว่น','wâen'],['ดำ','dam'],['คือ','kue'],['ลุง','lung'],['ชัย','chai'],',',['ไม่','mâi'],['ใช่','châi'],['คน','khon'],['เขียน','kǐan'],['รีวิว','ree-wiw']],'The first: the man in dark glasses was Lung Chai, not a reviewer.'],
  ['',[['ลุง','lung'],['แอบ','àeb'],['ถ่าย','tàai'],['เพดาน','pay-daan'],['เพราะ','próh'],['ชอบ','chôhb'],['สี','sěe']],'He was sneaking photos of the ceiling because he liked the colour.'],
  ['',[['เรื่อง','rûeang'],['ที่','têe'],['สอง','sǒng'],',',['พนักงาน','pá-nág-ngaan'],['ใหม่','mài'],['มี','mee'],['ผู้ติดตาม','pûu-dtìd-dtaam'],['สอง','sǒng'],['แสน','sǎen'],['คน','khon']],'The second: my new assistant has two hundred thousand followers.'],
  ['',[['น้อง','nóhng'],['ติดต่อ','dtìd-dtòh'],['มา','maa'],['ก่อน','gòhn'],['แล้ว','láew'],',',['แต่','dtàe'],['ไม่','mâi'],['ได้','dâai'],['บอก','bòhg'],['ว่า','wâa'],['จะ','jà'],['มา','maa'],['กี่','gèe'],['โมง','mohng']],'She’d got in touch beforehand, but didn’t say what time she’d come.'],
  ['',[['น้อง','nóhng'],['มุก','múg'],['ล้าง','láang'],['แก้ว','gâew'],['สอง','sǒng'],['ชั่วโมง','chûa-mohng'],'.',['ไม่','mâi'],['บ่น','bòn'],',',['ไม่','mâi'],['ร้องเรียน','róhng-rian']],'Nóhng Múg washed cups for two hours. She didn’t grumble or complain.'],
  ['',[['ถุงมือ','tǔng-mue'],['ก็','gôh'],['ไม่','mâi'],['ขอ','kǒh']],'She didn’t even ask for gloves.'],
  ['',[['ฉัน','chǎn'],['ให้','hâi'],['ทิป','tíb'],['ห้า','hâa'],['สิบ','sìb'],['บาท','bàad'],'.',['ตอนนี้','dtohn-née'],['อาย','aai'],['มาก','mâag']],'I gave her a fifty-baht tip. I’m very embarrassed now.'],
  ['',[['เรา','rao'],['ชดเชย','chód-choei'],['ด้วย','dûay'],['โกโก้','goh-gôh'],['เกลือ','gluea'],'.',['น้อง','nóhng'],['กิน','gin'],['สาม','sǎam'],['แก้ว','gâew']],'We made it up to her with salted cocoa. She had three.'],
  ['',[['ตอน','dtohn'],['เย็น','yen'],['รีวิว','ree-wiw'],['ออก','òhg'],['แล้ว','láew']],'In the evening the review came out.'],
  ['',[['บรรยากาศ','ban-yaa-gàad'],['ดี','dee'],'.',['บริการ','boh-rí-gaan'],['งง','ngong'],['นิดหน่อย','níd-nòi'],'.',['แนะนำ','náe-nam'],['โกโก้','goh-gôh']],'“Lovely atmosphere. Slightly confusing service. I recommend the cocoa.”'],
  ['',[['รสชาติ','ród-châad'],['ไม่','mâi'],['เหมือน','mǔean'],['ใคร','krai'],'.',['ใคร','krai'],['ตวง','dtuang'],['เกลือ','gluea'],['คะ','khá'],'?'],'“A flavour like no other. Who measures the salt?”'],
  ['',[['ความสะอาด','kwaam-sà-àad'],['เต็ม','dtem'],['สิบ','sìb'],',',['เพราะ','próh'],['ฉัน','chǎn'],['ล้าง','láang'],['เอง','ayng']],'“Ten out of ten for cleanliness, because I did the washing-up myself.”'],
  ['',[['ร้าน','ráan'],['เดียว','diaw'],['ที่','têe'],['ให้','hâi'],['ฉัน','chǎn'],['ล้าง','láang'],['แก้ว','gâew'],['เอง','ayng'],'.',['ห้า','hâa'],['ดาว','daao'],'!'],'“The only café where I got to do the washing-up. Five stars!”'],
  ['',[['มี','mee'],['คน','khon'],['คอมเมนต์','kohm-mén'],['ว่า','wâa'],['อยาก','yàag'],['ล้าง','láang'],['แก้ว','gâew'],['ด้วย','dûay']],'Somebody commented that they’d like to wash up too.'],
  ['',[['คำชม','kam-chom'],['ที่','têe'],['ดี','dee'],['ที่สุด','têe-sùd'],',',['หุ่น','hùn'],['หน้า','nâa'],['ร้าน','ráan'],['สุภาพ','sù-pâab'],['มาก','mâag']],'The best compliment: “The dummy at the front is very polite.”'],
  ['',[['ฉัน','chǎn'],['จะ','jà'],['สั่งทำ','sàng-tam'],['ผ้ากันเปื้อน','pâa-gan-bpûean'],['ให้','hâi'],['น้อง','nóhng'],',',['มี','mee'],['โลโก้','loh-gôh'],['ด้วย','dûay']],'I’m going to have an apron made for her, with the logo on it.']],
  q:[['Why was Lung Chai taking photos of the ceiling?','He liked the colour','He writes reviews','It was dripping again','He was looking for the dummy'],
   ['What did Nóhng Múg do for two hours?','Washed cups','Served customers','Took photos','Waited for a table'],
   ['What does the review recommend?','The cocoa','The iced tea','The croissants','The toilet door']]},
 {id:'c_closing',title:'Forty baht',th:[['สี่','sèe'],['สิบ','sìb'],['บาท','bàad']],tease:'The last page of the notebook, and the first one with two people’s writing in it.',key:'กำไร หุ้นส่วน ฉลอง',lines:[
  ['',[['วันนี้','wan-née'],['ครบ','krób'],['หนึ่ง','nùeng'],['เดือน','duean'],'.',['ฉัน','chǎn'],['นั่ง','nâng'],['กด','gòd'],['เครื่องคิดเลข','krûeang-kíd-lâyg'],['คน','khon'],['เดียว','diaw']],'It’s one month today. I sat alone with the calculator.'],
  ['',[['ยอดขาย','yôhd-kǎai'],['ดี','dee'],['กว่า','gwàa'],['ที่','têe'],['คิด','kíd'],'.',['ลูกค้าประจำ','lûug-káa-bprà-jam'],['มี','mee'],['สิบ','sìb'],['เก้า','gâo'],['คน','khon'],['แล้ว','láew']],'The takings were better than I expected. We have nineteen regulars now.'],
  ['',[['จ่าย','jàai'],['ค่าจ้าง','kâa-jâang'],',',['จ่าย','jàai'],['ภาษี','paa-sěe'],',',['จ่าย','jàai'],['ค่าเช่า','kâa-châo'],['แล้ว','láew']],'I’ve paid the wages, paid the tax and paid the rent.'],
  ['',[['ฉัน','chǎn'],['กลัว','glua'],['ขาดทุน','kàad-tun'],'.',['กลัว','glua'],['เจ๊ง','jéng'],['ทุก','túg'],['คืน','kuen'],['ตอน','dtohn'],['ตี','dtee'],['สอง','sǒng']],'I was afraid of making a loss. Every night at two I was afraid of going bust.'],
  ['',[['แต่','dtàe'],['เดือน','duean'],['นี้','née'],['มี','mee'],['กำไร','gam-rai'],['สี่','sèe'],['สิบ','sìb'],['บาท','bàad']],'But this month there’s a profit of forty baht.'],
  ['',[['หัวหน้า','hǔa-nâa'],['เก่า','gào'],['มา','maa'],['ร้าน','ráan'],['เมื่อ','mûea'],['บ่าย','bàai'],'.',['เขา','kǎo'],['ไม่','mâi'],['หัวเราะ','hǔa-róh'],['แล้ว','láew']],'My old boss came in this afternoon. There was no laughing this time.'],
  ['',[['เขา','kǎo'],['ถาม','tǎam'],['ว่า','wâa'],['จะ','jà'],['เปิด','bpòed'],['สาขา','sǎa-kǎa'],['สอง','sǒng'],['เมื่อไหร่','mûea-rài']],'The question was when I’m opening a second branch.'],
  ['',[['คืนนี้','kuen-née'],['เรา','rao'],['ฉลอง','chà-lǒhng'],['กัน','gan'],['ที่','têe'],['ร้าน','ráan'],'.',['ทุก','túg'],['คน','khon'],['มา','maa']],'Tonight we celebrated at the café. Everyone came.'],
  ['',[['ป้า','bpâa'],['นวล','nuan'],['เปิด','bpòed'],['เตาอบ','dtao-òb'],['ทั้ง','táng'],['วัน','wan']],'Bpâa Nuan had her oven on all day.'],
  ['',[['ร้าน','ráan'],['ไม่','mâi'],['กว้าง','gwâang'],',',['แต่','dtàe'],['เข้า','kâo'],['ได้','dâai'],['ทุก','túg'],['คน','khon']],'The café isn’t wide, but everybody fitted in.'],
  ['',[['ไฟดับ','fai-dàb'],['อีก','ìig'],['รอบ','rôhb'],'.',['ทุก','túg'],['คน','khon'],['รู้','rúu'],['ว่า','wâa'],['เบรกเกอร์','bràyg-gôe'],['อยู่','yùu'],['ไหน','nǎi']],'The power went off again. By now everyone knows where the circuit breaker is.'],
  ['',[['เต้','dtây'],['ทำ','tam'],['โกโก้','goh-gôh'],['หก','hòg'],['ใส่','sài'],['คิวอาร์โค้ด','kiw-aa-kóhd']],'Dtây spilt cocoa on the QR code.'],
  ['',[['ใน','nai'],['กล่อง','glòhng'],['ทิป','tíb'],['มี','mee'],['แต่','dtàe'],['คำชม','kam-chom'],'.',['น้อง','nóhng'],['มุก','múg'],['เขียน','kǐan'],['ใส่','sài'],['กระดาษ','grà-dàad'],['ไว้','wái']],'There was nothing but compliments in the tip box. Nóhng Múg had written them on bits of paper.'],
  ['',[['ผู้ติดตาม','pûu-dtìd-dtaam'],['ของ','kǒhng'],['น้อง','nóhng'],['มุก','múg'],['แนะนำ','náe-nam'],['เพื่อน','pûean'],['ให้','hâi'],['มา','maa'],['ด้วย','dûay']],'Nóhng Múg’s followers recommended us to their friends.'],
  ['',[['เพื่อนบ้าน','pûean-bâan'],['ไม่','mâi'],['ได้','dâai'],['ลงทุน','long-tun'],['ด้วย','dûay'],['เงิน','ngoen'],',',['แต่','dtàe'],['ลงทุน','long-tun'],['ด้วย','dûay'],['แรง','raeng']],'My neighbour didn’t invest money. They invested hard work.'],
  ['',[['ฉัน','chǎn'],['เลย','loei'],['ขอ','kǒh'],['ให้','hâi'],['เขา','kǎo'],['เป็น','bpen'],['หุ้นส่วน','hûn-sùan']],'So I asked them to be my partner.'],
  ['',[['เรา','rao'],['เอา','ao'],['กำไร','gam-rai'],['สี่','sèe'],['สิบ','sìb'],['บาท','bàad'],['ใส่','sài'],['กรอบ','gròhb'],',',['แขวน','kwǎen'],['ไว้','wái'],['บน','bon'],['ผนัง','pà-nǎng']],'We put the forty baht in a frame and hung it on the wall.'],
  ['',[['หน้า','nâa'],['สุดท้าย','sùd-táai'],['ของ','kǒhng'],['สมุด','sà-mùd'],['เล่ม','lêm'],['นี้','née'],['หุ้นส่วน','hûn-sùan'],['เขียน','kǐan'],['เอง','ayng']],'My partner is writing the last page of this notebook.'],
  ['',[['ชอบ','chôhb'],['ร้าน','ráan'],['นี้','née'],['มาก','mâag'],'.',['พรุ่งนี้','prûng-née'],['เปิด','bpòed'],['เจ็ด','jèd'],['โมง','mohng']],'“I love this café. We open at seven tomorrow.”']],
  q:[['How much profit did the café make?','Forty baht','Four thousand baht','Eighty-four thousand baht','None at all'],
   ['What did the old boss want to know?','When the second branch opens','Whether she wants her job back','Where the toilet is','Who drew the logo'],
   ['What did they do with the forty baht?','Framed it and hung it up','Spent it on cocoa','Gave it to Nîng','Paid the tax']]}];
// CONTENT ONLY. "Stories to read": one serial in eight chapters, about a soi where broken things vanish and come back mended. src/29-reader.js shows it.
// chapter: id, title, th (its Thai title), tease, key (the words it repeats, with spaces between), lines, q (question, right answer, wrong answers)
// line: [who is speaking ('' for the storyteller), its words, English]. word: ['Thai','romanised'] or ['Thai','romanised','meaning in this line'], when the usual meaning would mislead.
// A plain ',' or '?' in a line belongs to the word before it. Other meanings are in the word lists, gloss.js or the rows below.
(MORE.gloss??=[]).push(`may|เมย์|May (her name)
bpoh|ปอ|Bpoh (his name)
bua|บัว|Bua (her name)
chai|ชัย|Chai (his name)
jíab|เจี๊ยบ|Jíab (her name)
beem|บีม|Beem (his name)
nâa-rág|น่ารัก|lovely; cute
dtòh-maa|ต่อมา|after that; the next (day)
tíng|ทิ้ง|throw away
kùab|ขวบ|years old (for children)
nág-sùeb|นักสืบ|detective
dtohn-cháo|ตอนเช้า|in the morning
jai-dee|ใจดี|kind
sà-mùd|สมุด|notebook
mûea-gòhn|เมื่อก่อน|before; in the past
kâang-lǎng|ข้างหลัง|the back; behind
kâang-nai|ข้างใน|inside
sěe-daeng|สีแดง|red
sěe-sôm|สีส้ม|orange (the colour)
sěe-fáa|สีฟ้า|light blue
gào-gào|เก่าๆ|old
nâe-nâe|แน่ๆ|definitely
kàb|ขับ|drive
kâang-kâang|ข้างๆ|next to
mûea-cháo|เมื่อเช้า|this morning (earlier today)
kui|คุย|chat; talk
diaw|เดียว|alone; only one
grà-dàad|กระดาษ|paper
tee-lá|ทีละ|(so many) at a time
dtua-nǎng-sǔe|ตัวหนังสือ|writing; letters
tee|ที|time; occasion
kà-nǒm|ขนม|snack; something sweet
tûm|ทุ่ม|o’clock in the evening (one tûm is 7 p.m., two is 8)
nêe-ayng|นี่เอง|(so it was) this, all along
sùd-soi|สุดซอย|the end of the soi
kóh|เคาะ|knock
tǔe|ถือ|hold; carry
kwaam-láb|ความลับ|secret
wíd-tá-yú|วิทยุ|radio
chong|ชง|make (tea, coffee)
hǔa-jai|หัวใจ|heart
wan-aa-tíd|วันอาทิตย์|Sunday
róhng-hâi|ร้องไห้|cry`);
MORE.chapters=[
{id:'fan',title:'The fan that went out at night',th:[['พัดลม','pád-lom'],['หาย','hǎai','disappear; go missing'],['ไป','bpai']],tease:'May’s fan breaks. By morning it’s gone.',key:'พัดลม เสีย หาย นักสืบ',lines:[
 ['',[['เมย์','may'],['เพิ่ง','pôeng'],['ย้าย','yáai'],['มา','maa'],['อยู่','yùu'],['ซอย','soi'],['นี้','née']],'May has only just moved to this soi.'],
 ['',[['เมย์','may'],['เปิด','bpòed'],['พัดลม','pád-lom'],',',['แต่','dtàe'],['ไม่','mâi'],['มี','mee'],['ลม','lom'],['เลย','loei']],'May turns on the fan, but no air comes out at all.'],
 ['May',[['อ้าว','âaw'],',',['พัดลม','pád-lom'],['เสีย','sǐa'],['อีก','ìig'],['แล้ว','láew']],'Oh no, the fan’s broken again.'],
 ['',[['เมย์','may'],['เอา','ao'],['พัดลม','pád-lom'],['เสีย','sǐa'],['ไป','bpai'],['วาง','waang'],['หน้า','nâa','in front of; face'],['บ้าน','bâan']],'May puts the broken fan outside the house.'],
 ['May',[['พรุ่งนี้','prûng-née'],['ค่อย','kôi','then; not until'],['ทิ้ง','tíng'],['แล้วกัน','láew-gan']],'I’ll throw it out tomorrow.'],
 ['',[['เช้า','cháo'],['วัน','wan'],['ต่อมา','dtòh-maa'],',',['พัดลม','pád-lom'],['หาย','hǎai','disappear; go missing'],['ไป','bpai']],'The next morning, the fan is gone.'],
 ['',[['เด็ก','dèg'],['คน','khon'],['หนึ่ง','nùeng'],['เดิน','doen'],['มา','maa'],['หา','hǎa'],['เมย์','may']],'A child walks up to May.'],
 ['Bpoh',[['สวัสดี','sà-wàd-dee'],['ครับ','khráb'],',',['ผม','phǒm'],['ชื่อ','chûe'],['ปอ','bpoh'],',',['ผม','phǒm'],['เป็น','bpen'],['นักสืบ','nág-sùeb']],'Hello. My name’s Bpoh. I’m a detective.'],
 ['May',[['นักสืบ','nág-sùeb'],['เหรอ','rǒe'],'?',['อายุ','aa-yú'],['เท่าไหร่','tâo-rài'],['จ๊ะ','já'],'?'],'A detective? How old are you?'],
 ['Bpoh',[['เก้า','gâo'],['ขวบ','kùab'],['ครับ','khráb'],',',['แต่','dtàe'],['ผม','phǒm'],['เก่ง','gèng'],['มาก','mâag']],'Nine. But I’m very good.'],
 ['Bpoh',[['ถ้า','tâa'],['ของ','kǒhng'],['หาย','hǎai','disappear; go missing'],',',['ทุก','túg'],['คน','khon'],['มา','maa'],['หา','hǎa'],['ผม','phǒm']],'When things go missing, everyone comes to me.'],
 ['May',[['แล้ว','láew'],['หา','hǎa'],['เจอ','joe'],['ไหม','mái'],'?'],'And do you find them?'],
 ['Bpoh',[['ยัง','yang'],['ไม่','mâi'],['เคย','koei'],['เจอ','joe'],['ครับ','khráb']],'Not so far.'],
 ['Bpoh',[['วันนี้','wan-née'],['อะไร','à-rai'],['หาย','hǎai','disappear; go missing'],['ครับ','khráb'],'?'],'What’s missing today?'],
 ['May',[['พัดลม','pád-lom'],['หาย','hǎai','disappear; go missing'],['จ้ะ','jâ'],',',['แต่','dtàe'],['มัน','man'],['เสีย','sǐa'],['แล้ว','láew'],['นะ','ná']],'My fan. But it was broken, you know.'],
 ['',[['นักสืบ','nág-sùeb'],['ปอ','bpoh'],['ดู','duu'],['ประตู','bprà-dtuu'],',',['แล้ว','láew','then'],['ก็','gôh'],['ดู','duu'],['เมย์','may']],'Detective Bpoh looks at the door, and then looks at May.'],
 ['Bpoh',[['ขโมย','kà-moi','thief; steal'],['จะ','jà'],['เอา','ao'],['พัดลม','pád-lom'],['เสีย','sǐa'],['ไป','bpai'],['ทำไม','tam-mai'],['ครับ','khráb'],'?'],'Why would a thief take a broken fan?'],
 ['Bpoh',[['นักสืบ','nág-sùeb'],['ชอบ','chôhb'],['เรื่อง','rûeang'],['แปลก','bplàeg']],'Detectives like strange things.'],
 ['',[['คืน','kuen','night'],['นั้น','nán'],['เมย์','may'],['นอน','nohn'],['ไม่','mâi'],['หลับ','làb'],',',['เพราะ','próh'],['ร้อน','róhn'],['มาก','mâag']],'That night May can’t sleep, because it’s so hot.'],
 ['',[['ตอนเช้า','dtohn-cháo'],['เมย์','may'],['เปิด','bpòed'],['ประตู','bprà-dtuu'],['บ้าน','bâan']],'In the morning, May opens the front door.'],
 ['',[['พัดลม','pád-lom'],['กลับ','glàb'],['มา','maa'],['แล้ว','láew']],'The fan is back.']],
 q:[['What was wrong with May’s fan before it disappeared?','It didn’t work','It was too loud','It belonged to someone else','It had fallen over'],
  ['How many missing things has Bpoh found so far?','None','One','Nine','Everything he was asked to find'],
  ['What puzzles Bpoh about the thief?','They took something broken','They came in the daytime','They left the door open','They took only one shoe'],
  ['What does May find at the end?','The fan is back','A new fan','A note from Bpoh','Bpoh asleep at the door']]},
{id:'kind',title:'The kind thief',th:[['ขโมย','kà-moi'],['ใจดี','jai-dee']],tease:'The fan is back, and something about it has changed.',key:'ซ่อม ขโมย จุด ใจดี',lines:[
 ['',[['เมย์','may'],['เอา','ao'],['พัดลม','pád-lom'],['เข้า','kâo'],['บ้าน','bâan'],',',['แล้ว','láew','then'],['ลอง','lohng'],['เปิด','bpòed'],['ดู','duu']],'May takes it indoors and tries turning it on.'],
 ['May',[['โห','hǒh'],',',['เย็น','yen'],['จัง','jang']],'Wow, that’s nice and cool.'],
 ['',[['เมย์','may'],['รีบ','rêeb'],['ไป','bpai'],['หา','hǎa'],['ปอ','bpoh']],'May hurries off to find Bpoh.'],
 ['May',[['ปอ','bpoh'],',',['พัดลม','pád-lom'],['กลับ','glàb'],['มา','maa'],['แล้ว','láew'],',',['มี','mee'],['คน','khon'],['ซ่อม','sôhm'],['ให้','hâi','for (someone)'],['ด้วย','dûay']],'Bpoh, the fan’s back. And someone’s repaired it for me.'],
 ['Bpoh',[['ขโมย','kà-moi'],['ซ่อม','sôhm'],['พัดลม','pád-lom'],['ให้','hâi','for (someone)'],['พี่','pêe','you (to someone older)'],['เหรอ','rǒe'],['ครับ','khráb'],'?'],'The thief repaired your fan for you?'],
 ['May',[['ใช่','châi'],['จ้ะ','jâ'],',',['ขโมย','kà-moi'],['ซ่อม','sôhm'],['ให้','hâi','for (someone)'],',',['ใจดี','jai-dee'],['มาก','mâag']],'Yes, the thief did. Very kind.'],
 ['Bpoh',[['ขโมย','kà-moi'],['ที่ไหน','têe-nǎi'],['ใจดี','jai-dee'],['แบบนี้','bàeb-née']],'What sort of thief is as kind as that?'],
 ['',[['ปอ','bpoh'],['เขียน','kǐan'],['ใน','nai'],['สมุด','sà-mùd'],['ว่า','wâa'],',',['ขโมย','kà-moi'],['ใจดี','jai-dee']],'Bpoh writes in his notebook: kind thief.'],
 ['Bpoh',[['เมื่อคืน','mûea-kuen'],['พี่','pêe','you (to someone older)'],['ได้ยิน','dâai-yin'],['เสียง','sǐang'],['อะไร','à-rai'],['ไหม','mái'],['ครับ','khráb'],'?'],'Did you hear anything last night?'],
 ['May',[['ได้ยิน','dâai-yin'],['แต่','dtàe','only'],['เสียง','sǐang'],['แมว','maew']],'Only a cat.'],
 ['',[['ปอ','bpoh'],['ดู','duu'],['ข้างหลัง','kâang-lǎng'],['พัดลม','pád-lom']],'Bpoh looks at the back of the fan.'],
 ['Bpoh',[['พี่','pêe'],['เมย์','may'],',',['ดู','duu'],['นี่','nêe','this; here'],['ครับ','khráb'],',',['มี','mee'],['จุด','jùd','dot; point'],['สีแดง','sěe-daeng']],'May, look at this. There’s a red dot.'],
 ['May',[['จุด','jùd','dot; point'],['แดง','daeng'],['เหรอ','rǒe'],'?',['เมื่อก่อน','mûea-gòhn'],['ไม่','mâi'],['มี','mee'],['จุด','jùd','dot; point'],['นี้','née'],['นะ','ná']],'A red dot? That wasn’t there before.'],
 ['Bpoh',[['คน','khon'],['ที่','têe'],['ซ่อม','sôhm'],['ทำ','tam'],['จุด','jùd','dot; point'],['นี้','née'],['ไว้','wái'],['ครับ','khráb']],'Whoever did the repair left it there.'],
 ['May',[['คน','khon'],['ใจดี','jai-dee'],['คน','khon'],['นี้','née'],['เป็น','bpen'],['ใคร','krai'],['ล่ะ','lâ'],'?'],'And who is this kind person?'],
 ['Bpoh',[['ยัง','yang'],['ไม่','mâi'],['รู้','rúu'],['ครับ','khráb'],',',['แต่','dtàe'],['ผม','phǒm'],['เป็น','bpen'],['นักสืบ','nág-sùeb'],',',['เดี๋ยว','dǐaw'],['ก็','gôh','(so, then)'],['รู้','rúu']],'I don’t know yet. But I’m a detective. I soon will.'],
 ['',[['แมว','maew'],['สีส้ม','sěe-sôm'],['ตัว','dtua'],['หนึ่ง','nùeng'],['เดิน','doen'],['มา','maa'],['นั่ง','nâng'],['หน้า','nâa','in front of; face'],['พัดลม','pád-lom']],'An orange cat walks over and sits down in front of the fan.'],
 ['Bpoh',[['ชื่อ','chûe'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['ครับ','khráb'],',',['เป็น','bpen'],['แมว','maew'],['ของ','kǒhng'],['ทุก','túg'],['คน','khon']],'He’s called Fried Rice. He’s everybody’s cat.'],
 ['Bpoh',[['มัน','man'],['ชอบ','chôhb'],['กิน','gin'],['ปลา','bplaa'],['มาก','mâag']],'He really loves fish.'],
 ['May',[['แล้ว','láew'],['ทำไม','tam-mai'],['ไม่','mâi'],['ชื่อ','chûe'],['ปลา','bplaa'],['ล่ะ','lâ'],'?'],'So why isn’t he called Fish?'],
 ['Bpoh',[['ชื่อ','chûe'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['น่ารัก','nâa-rág'],['กว่า','gwàa'],['ครับ','khráb']],'Fried Rice is a cuter name.'],
 ['',[['มี','mee'],['เสียง','sǐang'],['ดัง','dang'],['มา','maa'],['จาก','jàag'],['บ้าน','bâan'],['ป้า','bpâa'],['เจี๊ยบ','jíab']],'There’s a loud noise from Auntie Jíab’s house.'],
 ['Bpâa Jíab',[['ขโมย','kà-moi'],',',['ร่ม','rôm'],['ฉัน','chǎn'],['หาย','hǎai','disappear; go missing']],'Thief! My umbrella’s gone!']],
 q:[['What is different about the fan now?','It works, and it has a red dot','It’s a new colour','It’s noisier than before','One part is missing'],
  ['What did May hear in the night?','A cat','Someone walking','A motorbike','Rain'],
  ['Who does the orange cat belong to?','Everybody in the soi','May','Bpoh’s mother','Nobody knows'],
  ['What has Auntie Jíab lost?','Her umbrella','Her cat','Her fan','Her keys']]},
{id:'umbrella',title:'The umbrella and the chair',th:[['ร่ม','rôm'],['กับ','gàb'],['เก้าอี้','gâo-êe']],tease:'Two neighbours each think the other one did it.',key:'ร่ม เก้าอี้ หัก',lines:[
 ['May',[['ใจเย็นๆ','jai-yen-yen'],['ค่ะ','khâ'],',',['ร่ม','rôm'],['สี','sěe'],['อะไร','à-rai'],['คะ','khá'],'?'],'Don’t worry. What colour is the umbrella?'],
 ['Bpâa Jíab',[['สีฟ้า','sěe-fáa'],['จ้ะ','jâ'],',',['คัน','kan'],['ใหญ่','yài'],',',['แต่','dtàe'],['มัน','man'],['หัก','hàg'],['แล้ว','láew']],'Blue. A big one. But it was broken.'],
 ['Bpoh',[['ร่ม','rôm'],['หัก','hàg'],['เหรอ','rǒe'],['ครับ','khráb'],'?',['วาง','waang'],['ไว้','wái'],['ที่ไหน','têe-nǎi'],'?'],'A broken umbrella? Where did you leave it?'],
 ['Bpâa Jíab',[['หน้า','nâa','in front of; face'],['บ้าน','bâan'],',',['ป้า','bpâa','I (an older woman speaking)'],['ว่า','wâa','(with jà: was planning to)'],['จะ','jà'],['ทิ้ง','tíng'],['วันนี้','wan-née']],'Outside the house. I was going to throw it out today.'],
 ['Bpâa Jíab',[['ป้า','bpâa','I (an older woman speaking)'],['รู้','rúu'],['แล้ว','láew'],',',['ลุง','lung'],['ชัย','chai'],['เอา','ao'],['ไป','bpai'],['แน่ๆ','nâe-nâe']],'I know. Uncle Chai took it, for certain.'],
 ['',[['ลุง','lung'],['ชัย','chai'],['ขับ','kàb'],['แท็กซี่','tág-sêe'],',',['อยู่','yùu'],['บ้าน','bâan'],['ข้างๆ','kâang-kâang']],'Uncle Chai drives a taxi. He lives next door.'],
 ['Lung Chai',[['ผม','phǒm'],['ไม่','mâi'],['ได้','dâai','(with mâi: did not)'],['เอา','ao'],['ไป','bpai'],',',['ผม','phǒm'],['มี','mee'],['รถ','ród'],',',['ไม่','mâi'],['ต้อง','dtông'],['ใช้','chái'],['ร่ม','rôm']],'I didn’t take it. I’ve got a car. I don’t need an umbrella.'],
 ['Bpâa Jíab',[['แล้ว','láew'],['เมื่อเช้า','mûea-cháo'],['ยิ้ม','yím'],['ทำไม','tam-mai'],'?'],'Then why were you smiling this morning?'],
 ['Lung Chai',[['ผม','phǒm'],['ยิ้ม','yím'],['ทุกวัน','túg-wan'],',',['แล้ว','láew'],['เก้าอี้','gâo-êe'],['ผม','phǒm'],['ล่ะ','lâ'],'?',['ป้า','bpâa'],['เอา','ao'],['ไป','bpai'],['ใช่','châi'],['ไหม','mái'],'?'],'I smile every day. And what about my chair? You took it, didn’t you?'],
 ['Bpâa Jíab',[['เก้าอี้','gâo-êe'],['ขา','kǎa'],['หัก','hàg'],['น่ะ','nâ'],['เหรอ','rǒe'],'?',['ใคร','krai'],['จะ','jà'],['อยาก','yàag'],['ได้','dâai','get']],'The one with the broken leg? Who’d want it?'],
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['กับ','gàb'],['ลุง','lung'],['ชัย','chai'],['ไม่','mâi'],['คุย','kui'],['กัน','gan'],['ทั้ง','táng'],['วัน','wan']],'Auntie Jíab and Uncle Chai don’t speak to each other all day.'],
 ['',[['ตอนเช้า','dtohn-cháo'],['เมย์','may'],['ได้ยิน','dâai-yin'],['เสียง','sǐang'],['หัวเราะ','hǔa-róh']],'In the morning, May hears laughter.'],
 ['Bpâa Jíab',[['ขโมย','kà-moi','thief; steal'],['เอา','ao'],['ร่ม','rôm'],['มา','maa'],['คืน','kuen','give back'],['แล้ว','láew'],',',['ไม่','mâi'],['หัก','hàg'],['แล้ว','láew'],['ด้วย','dûay']],'The thief’s brought my umbrella back. And it isn’t broken any more.'],
 ['Lung Chai',[['เก้าอี้','gâo-êe'],['ผม','phǒm'],['ก็','gôh','also'],['กลับ','glàb'],['มา','maa'],',',['นั่ง','nâng'],['ได้','dâai'],['แล้ว','láew']],'My chair’s come back too. I can sit on it now.'],
 ['',[['ที่','têe','at'],['ร่ม','rôm'],['มี','mee'],['จุด','jùd','dot; point'],['แดง','daeng'],',',['ที่','têe','at'],['เก้าอี้','gâo-êe'],['ก็','gôh','also'],['มี','mee']],'There’s a red dot on the umbrella, and one on the chair too.'],
 ['Bpâa Jíab',[['ขอโทษ','kǒh-tôhd'],['นะ','ná'],['ลุง','lung']],'I’m sorry, Uncle.'],
 ['Lung Chai',[['ไม่เป็นไร','mâi-bpen-rai'],',',['มา','maa'],['นั่ง','nâng'],['เก้าอี้','gâo-êe'],['ผม','phǒm'],['สิ','sì']],'Never mind. Come and sit on my chair.'],
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['นั่ง','nâng'],',',['แล้ว','láew','then'],['ฝน','fǒn'],['ก็','gôh','(so, then)'],['ตก','dtòg']],'Auntie Jíab sits down, and it starts to rain.'],
 ['Bpâa Jíab',[['ร่ม','rôm'],['คัน','kan'],['นี้','née'],['ใหญ่','yài'],',',['ใช้','chái'],['ด้วยกัน','dûay-gan'],['ได้','dâai'],['นะ','ná']],'This umbrella’s big. We can share it.'],
 ['May',[['ปอ','bpoh'],',',['อย่า','yàa'],['บอก','bòhg'],['ใคร','krai'],['นะ','ná'],['ว่า','wâa','that'],['ขโมย','kà-moi','thief; steal'],['ซ่อม','sôhm'],['ของ','kǒhng'],['ให้','hâi','for (someone)']],'Bpoh, don’t tell anyone that the thief repairs things.'],
 ['',[['แต่','dtàe'],['ป้า','bpâa'],['เจี๊ยบ','jíab'],['โทร','toh'],['หา','hǎa'],['เพื่อน','pûean'],['แล้ว','láew']],'But Auntie Jíab has already phoned her friends.']],
 q:[['Who does Auntie Jíab blame at first?','Uncle Chai','May','Bpoh','The cat'],
  ['What had happened to Uncle Chai’s chair?','A leg had broken, and it had disappeared','He had lent it to someone','It was left out in the rain','Auntie Jíab had sat on it'],
  ['How do the two neighbours end up?','Friends again, sharing the umbrella','Still not speaking','Swapping houses','Looking for the thief together'],
  ['What does May ask Bpoh to do?','Keep quiet about the repairs','Tell everyone in the soi','Hide the umbrella','Go home and sleep']]},
{id:'full',title:'A soi full of broken things',th:[['ของ','kǒhng'],['เสีย','sǐa'],['เต็ม','dtem'],['ซอย','soi']],tease:'Once Auntie Jíab knows, everybody knows.',key:'นาฬิกา กระดาษ มอเตอร์ไซค์',lines:[
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['บอก','bòhg'],['ทุก','túg'],['คน','khon'],['แล้ว','láew']],'Auntie Jíab has told everyone.'],
 ['',[['เย็น','yen','evening'],['วัน','wan'],['นั้น','nán'],',',['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['ทุก','túg'],['หลัง','lǎng','(counts houses)'],['มี','mee'],['ของ','kǒhng'],['เสีย','sǐa']],'That evening there are broken things outside every house.'],
 ['',[['มี','mee'],['ทีวี','tee-wee'],',',['เตารีด','dtao-rêed'],',',['แล้ว','láew','then'],['ก็','gôh'],['กีตาร์','gee-dtâa'],['หัก','hàg']],'A TV, an iron and a broken guitar.'],
 ['May',[['โอ้โห','ôh-hǒh'],',',['ของ','kǒhng'],['เสีย','sǐa'],['เต็ม','dtem'],['ซอย','soi'],['เลย','loei']],'Goodness, the whole soi’s full of broken things.'],
 ['',[['กอล์ฟ','góhf'],['เอา','ao'],['มอเตอร์ไซค์','moh-dtoe-sai'],['มา','maa'],['จอด','jòhd'],['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['เมย์','may']],'Góhf parks his motorbike outside May’s house.'],
 ['Góhf',[['ขโมย','kà-moi','thief; steal'],['ซ่อม','sôhm'],['มอเตอร์ไซค์','moh-dtoe-sai'],['ได้','dâai'],['ไหม','mái'],['ครับ','khráb'],'?'],'Can the thief repair motorbikes?'],
 ['May',[['ไม่','mâi'],['รู้','rúu'],',',['แต่','dtàe'],['มอเตอร์ไซค์','moh-dtoe-sai'],['ใหญ่','yài'],['ไป','bpai','too much'],['นะ','ná']],'I don’t know. But a motorbike’s a bit big.'],
 ['',[['ลุง','lung'],['ชัย','chai'],['เอา','ao'],['เก้าอี้','gâo-êe'],['มา','maa'],['นั่ง','nâng'],['รอ','roh'],['หน้า','nâa','in front of; face'],['บ้าน','bâan']],'Uncle Chai brings out his chair and sits waiting outside his house.'],
 ['Lung Chai',[['รอ','roh'],['ขโมย','kà-moi','thief; steal'],',',['หลัง','lǎng','back; behind'],['ผม','phǒm'],['เสีย','sǐa'],',',['ซ่อม','sôhm'],['ได้','dâai'],['ไหม','mái'],'?'],'Waiting for the thief. My back’s broken down. Can it be repaired?'],
 ['Bpâa Jíab',[['ลุง','lung'],['เก่า','gào'],['เกิน','goen'],['ไป','bpai','(with goen: too)'],['แล้ว','láew'],',',['ซ่อม','sôhm'],['ไม่','mâi'],['ได้','dâai'],['หรอก','ròhg']],'You’re too old a model. There’s no repairing you.'],
 ['',[['ปอ','bpoh'],['เอา','ao'],['นาฬิกา','naa-lí-gaa'],['ของ','kǒhng'],['แม่','mâe'],['มา','maa'],['วาง','waang']],'Bpoh brings out his mother’s clock.'],
 ['Bpoh',[['นาฬิกา','naa-lí-gaa'],['ไม่','mâi'],['เดิน','doen','(of a clock) run'],['มา','maa'],['นาน','naan'],['แล้ว','láew'],['ครับ','khráb']],'It hasn’t run for a long time.'],
 ['',[['วัน','wan'],['ต่อมา','dtòh-maa'],',',['ทุก','túg'],['คน','khon'],['ตื่น','dtùen'],['เช้า','cháo'],['มาก','mâag']],'The next day, everyone wakes up very early.'],
 ['Bpâa Jíab',[['ทีวี','tee-wee'],['ฉัน','chǎn'],['ยัง','yang'],['เสีย','sǐa'],['อยู่','yùu']],'My TV’s still broken.'],
 ['Góhf',[['มอเตอร์ไซค์','moh-dtoe-sai'],['ผม','phǒm'],['ก็','gôh','also'],['ยัง','yang'],['เสีย','sǐa']],'So is my motorbike.'],
 ['Lung Chai',[['หลัง','lǎng','back; behind'],['ผม','phǒm'],['ก็','gôh','also'],['เหมือนกัน','mǔean-gan']],'So is my back.'],
 ['Bpoh',[['แต่','dtàe'],['นาฬิกา','naa-lí-gaa'],['ของ','kǒhng'],['แม่','mâe'],['เดิน','doen','(of a clock) run'],['แล้ว','láew'],['ครับ','khráb']],'But Mum’s clock is running.'],
 ['',[['ใต้','dtâi'],['นาฬิกา','naa-lí-gaa'],['มี','mee'],['กระดาษ','grà-dàad'],',',['เขียน','kǐan'],['ว่า','wâa'],',',['ทีละ','tee-lá'],['อัน','an'],['นะ','ná'],',',['เหนื่อย','nùeay']],'Under the clock is a piece of paper. It says: one at a time, please. I’m tired.'],
 ['Bpoh',[['ขโมย','kà-moi','thief; steal'],['บ่น','bòn'],['ด้วย','dûay']],'The thief complains as well.'],
 ['',[['เมย์','may'],['ดู','duu'],['กระดาษ','grà-dàad'],['อีก','ìig'],['ที','tee','time; occasion']],'May looks at the paper again.'],
 ['May',[['ตัวหนังสือ','dtua-nǎng-sǔe'],['ใหญ่','yài'],['มาก','mâag'],',',['เขา','káo'],['คง','kong'],['มอง','mohng'],['ไม่','mâi'],['ค่อย','kôi','(with mâi: hardly, not very)'],['เห็น','hěn']],'The writing’s very big. Perhaps they can’t see very well.'],
 ['Bpoh',[['กระดาษ','grà-dàad'],['นี้','née'],['สำคัญ','sǎm-kan']],'This paper is important.'],
 ['',[['ปอ','bpoh'],['เก็บ','gèb'],['กระดาษ','grà-dàad'],['ไว้','wái']],'Bpoh puts the paper away safely.'],
 ['Bpoh',[['คืนนี้','kuen-née'],['ผม','phǒm'],['จะ','jà'],['ไม่','mâi'],['นอน','nohn'],',',['จะ','jà'],['รอ','roh'],['ขโมย','kà-moi','thief; steal']],'I’m not going to sleep tonight. I’m going to wait for the thief.']],
 q:[['Why is the soi full of broken things?','People hope the thief will repair them','It’s the day the rubbish goes','There was a storm','Someone is moving house'],
  ['What does Uncle Chai want repaired?','His back','His taxi','His chair','His TV'],
  ['Which thing was repaired that night?','The clock','The motorbike','The TV','The guitar'],
  ['What does the note say?','One at a time, because the writer is tired','Stop leaving rubbish here','Come and collect your things','The motorbike costs too much']]},
{id:'awake',title:'The night nobody slept',th:[['คืน','kuen','night'],['ที่','têe'],['ไม่','mâi'],['มี','mee'],['ใคร','krai','anyone'],['นอน','nohn']],tease:'May and Bpoh wait up for the thief, with coffee and milk.',key:'หลับ ไฟฉาย ผ้าห่ม',lines:[
 ['',[['คืนนี้','kuen-née'],['เมย์','may'],['กับ','gàb'],['ปอ','bpoh'],['นั่ง','nâng'],['อยู่','yùu'],['หลัง','lǎng','behind'],['ประตู','bprà-dtuu']],'Tonight May and Bpoh are sitting behind the door.'],
 ['May',[['แม่','mâe'],['รู้','rúu'],['ไหม','mái'],['ว่า','wâa'],['ปอ','bpoh'],['อยู่','yùu'],['ที่นี่','têe-nêe'],'?'],'Does your mum know you’re here?'],
 ['Bpoh',[['รู้','rúu'],['ครับ','khráb'],',',['แม่','mâe'],['ฝาก','fàag','send (something) with someone'],['ขนม','kà-nǒm'],['มา','maa'],['ด้วย','dûay']],'Yes. She sent some snacks too.'],
 ['',[['บีม','beem'],['เอา','ao'],['กาแฟ','gaa-fae'],['มา','maa'],['ให้','hâi'],['เมย์','may']],'Beem from the café brings May a coffee.'],
 ['Beem',[['นี่','nêe','this; here'],['นม','nom'],['ของ','kǒhng'],['นักสืบ','nág-sùeb'],['ครับ','khráb']],'And here’s the detective’s milk.'],
 ['Bpoh',[['ผม','phǒm'],['อยาก','yàag'],['กิน','gin','drink; eat'],['กาแฟ','gaa-fae']],'I want coffee.'],
 ['May',[['ไม่','mâi'],['ได้','dâai'],',',['เดี๋ยว','dǐaw'],['นอน','nohn'],['ไม่','mâi'],['หลับ','làb']],'No. You won’t be able to sleep.'],
 ['Bpoh',[['แต่','dtàe'],['คืนนี้','kuen-née'],['เรา','rao'],['ไม่','mâi'],['นอน','nohn'],['ครับ','khráb']],'But we’re not sleeping tonight.'],
 ['',[['ปอ','bpoh'],['มี','mee'],['ไฟฉาย','fai-chǎai'],['เก่าๆ','gào-gào']],'Bpoh has an old torch.'],
 ['May',[['ไฟฉาย','fai-chǎai'],['ใช้','chái'],['ได้','dâai'],['ไหม','mái'],'?'],'Does the torch work?'],
 ['Bpoh',[['ไม่','mâi'],['ได้','dâai'],['ครับ','khráb'],',',['แต่','dtàe'],['นักสืบ','nág-sùeb'],['ต้อง','dtông'],['มี','mee'],['ไฟฉาย','fai-chǎai']],'No. But a detective has to have a torch.'],
 ['',[['ปอ','bpoh'],['ดู','duu'],['นาฬิกา','naa-lí-gaa'],',',['สี่','sèe'],['ทุ่ม','tûm'],['แล้ว','láew'],',',['ซอย','soi'],['เงียบ','ngîab']],'Bpoh looks at the clock. It’s ten. The soi is quiet.'],
 ['Bpoh',[['เสียง','sǐang'],['อะไร','à-rai'],['ครับ','khráb'],'?'],'What’s that sound?'],
 ['May',[['เงียบๆ','ngîab-ngîab'],['นะ','ná'],',',['มี','mee'],['คน','khon'],['เดิน','doen'],['มา','maa']],'Quiet. Someone’s coming.'],
 ['',[['แต่','dtàe'],['ไม่','mâi'],['ใช่','châi'],['คน','khon'],',',['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['นี่เอง','nêe-ayng']],'But it isn’t a person. It’s only Fried Rice.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['นั่ง','nâng'],['รอ','roh'],['ใคร','krai','someone'],['สัก','sàg','(with krai: someone or other)'],['คน','khon']],'Fried Rice sits and waits for somebody.'],
 ['',[['ตี','dtee','o’clock (in the small hours)'],['สอง','sǒng'],',',['ปอ','bpoh'],['หลับ','làb'],['แล้ว','láew']],'Two in the morning. Bpoh is asleep.'],
 ['May',[['ปอ','bpoh'],',',['อย่า','yàa'],['หลับ','làb'],['นะ','ná']],'Bpoh, don’t fall asleep.'],
 ['',[['แต่','dtàe'],['ไม่','mâi'],['นาน','naan'],',',['เมย์','may'],['ก็','gôh','also'],['หลับ','làb'],['เหมือนกัน','mǔean-gan']],'But before long May is asleep too.'],
 ['',[['ตอนเช้า','dtohn-cháo'],['เมย์','may'],['ตื่น','dtùen'],',',['มี','mee'],['ผ้าห่ม','pâa-hòm'],['อยู่','yùu'],['บน','bon'],['ตัว','dtua']],'In the morning May wakes up. There’s a blanket over her.'],
 ['May',[['ผ้าห่ม','pâa-hòm'],['ใคร','krai'],'?',['ปอ','bpoh'],['ก็','gôh','also'],['มี','mee'],['ผ้าห่ม','pâa-hòm'],['เหมือนกัน','mǔean-gan']],'Whose blanket is this? You’ve got one too.'],
 ['',[['ปอ','bpoh'],['ลอง','lohng'],['เปิด','bpòed'],['ไฟฉาย','fai-chǎai'],',',['ไฟฉาย','fai-chǎai'],['ติด','dtìd','come on, start; stuck'],['แล้ว','láew'],',',['มี','mee'],['จุด','jùd','dot; point'],['แดง','daeng'],['ด้วย','dûay']],'Bpoh tries the torch. It works. And it has a red dot.'],
 ['Bpoh',[['ขโมย','kà-moi','thief; steal'],['มา','maa'],['แล้ว','láew'],',',['แล้ว','láew','then'],['ก็','gôh'],['ไป','bpai'],['แล้ว','láew']],'The thief has been. And gone.'],
 ['May',[['เขา','káo'],['กลัว','glua'],['เรา','rao'],['หนาว','nǎao'],['ด้วย','dûay']],'They were worried we’d be cold, too.'],
 ['Bpoh',[['ผ้าห่ม','pâa-hòm'],['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa'],['ครับ','khráb']],'The blanket smells of fish.'],
 ['Bpoh',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['รู้','rúu'],['ว่า','wâa'],['ขโมย','kà-moi','thief; steal'],['เป็น','bpen'],['ใคร','krai'],['ครับ','khráb']],'Fried Rice knows who the thief is.']],
 q:[['Why does May say no to coffee for Bpoh?','It would keep him awake','It’s too hot','There’s only one cup','His mother said no'],
  ['Why has Bpoh brought a torch that doesn’t work?','He thinks a detective has to have one','He wants May to buy a new one','He didn’t know it was broken','It belongs to his mother'],
  ['What happened while they were asleep?','Someone covered them up and mended the torch','The cat ate the snacks','Bpoh’s mother took him home','It rained on them'],
  ['What is the clue in the morning?','The blanket smells of fish','A shoe left by the door','Another note','Red paint on the road']]},
{id:'follow',title:'Follow that cat',th:[['ตาม','dtaam'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['ไป','bpai']],tease:'Only one person in the soi knows the thief, and he isn’t a person.',key:'กลิ่น สุดซอย เคาะ',lines:[
 ['',[['เย็น','yen','evening'],['วัน','wan'],['นั้น','nán'],['เมย์','may'],['กับ','gàb'],['ปอ','bpoh'],['ตาม','dtaam'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['ไป','bpai']],'That evening May and Bpoh follow Fried Rice.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['หยุด','yùd'],['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['ลุง','lung'],['ชัย','chai'],',',['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa']],'Fried Rice stops outside Uncle Chai’s. There’s a smell of fish.'],
 ['Bpoh',[['ลุง','lung'],['ชัย','chai'],['เป็น','bpen'],['คน','khon'],['ซ่อม','sôhm'],['ใช่','châi'],['ไหม','mái'],['ครับ','khráb'],'?'],'Uncle Chai, you’re the one who does the repairs, aren’t you?'],
 ['Lung Chai',[['ลุง','lung','I (an older man speaking)'],['เหรอ','rǒe'],'?',['ลุง','lung','I (an older man speaking)'],['ขับ','kàb'],['รถ','ród'],['เป็น','bpen','know how to'],['อย่าง','yàang'],['เดียว','diaw']],'Me? Driving is the only thing I can do.'],
 ['Lung Chai',[['ก๊อกน้ำ','góhg-náam'],['บ้าน','bâan'],['ลุง','lung','I (an older man speaking)'],['ยัง','yang'],['รั่ว','rûa'],['อยู่','yùu'],['เลย','loei']],'My own tap’s still leaking.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['กิน','gin'],['ปลา','bplaa'],['ลุง','lung'],['ชัย','chai'],['ไป','bpai'],['หนึ่ง','nùeng'],['ตัว','dtua'],',',['แล้ว','láew','then'],['เดิน','doen'],['ต่อ','dtòh']],'Fried Rice eats one of Uncle Chai’s fish, then walks on.'],
 ['Bpoh',[['ไม่','mâi'],['ใช่','châi'],['กลิ่น','glìn'],['นี้','née'],['ครับ','khráb'],',',['กลิ่น','glìn'],['ผ้าห่ม','pâa-hòm'],['หอม','hǒhm'],['กว่า','gwàa']],'It’s not this smell. The blanket smelled better.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['เดิน','doen'],['ไป','bpai'],['ถึง','tǔeng'],['บ้าน','bâan'],['สุดซอย','sùd-soi']],'Fried Rice walks to the house at the end of the soi.'],
 ['May',[['บ้าน','bâan'],['สุดซอย','sùd-soi'],['บ้าน','bâan'],['ใคร','krai'],'?'],'Whose is the house at the end?'],
 ['Bpoh',[['ยาย','yaai'],['บัว','bua'],['ครับ','khráb'],',',['ยาย','yaai'],['อยู่','yùu'],['คน','khon'],['เดียว','diaw']],'Grandma Bua’s. She lives alone.'],
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['ถือ','tǔe'],['ร่ม','rôm'],['ตาม','dtaam'],['มา','maa'],['ด้วย','dûay']],'Auntie Jíab is following them, holding her umbrella.'],
 ['May',[['ป้า','bpâa'],['ตาม','dtaam'],['เรา','rao'],['มา','maa'],['ทำไม','tam-mai'],['คะ','khá'],'?'],'Why are you following us, Auntie?'],
 ['Bpâa Jíab',[['ไม่','mâi'],['ได้','dâai','(with mâi: did not)'],['ตาม','dtaam'],',',['แค่','kâe'],['เดิน','doen'],['ไป','bpai'],['สุดซอย','sùd-soi'],['เหมือนกัน','mǔean-gan']],'I’m not. I just happen to be walking to the end of the soi too.'],
 ['Bpâa Jíab',[['ไม่','mâi'],['ใช่','châi'],['ยาย','yaai'],['หรอก','ròhg'],',',['ยาย','yaai'],['นอน','nohn'],['สอง','sǒng'],['ทุ่ม','tûm'],['ทุกวัน','túg-wan']],'It won’t be Grandma. She goes to bed at eight every night.'],
 ['',[['บ้าน','bâan'],['สุดซอย','sùd-soi'],['เปิด','bpòed'],['ไฟ','fai'],['อยู่','yùu'],',',['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa'],['หอม','hǒhm'],['มาก','mâag']],'The light’s on in the last house. There’s a lovely smell of fish.'],
 ['Bpoh',[['กลิ่น','glìn'],['นี้','née'],['ครับ','khráb'],',',['พี่','pêe','you (to someone older)'],['เคาะ','kóh'],['สิ','sì']],'This is the smell. Knock.'],
 ['',[['เมย์','may'],['เคาะ','kóh'],['ประตู','bprà-dtuu'],',',['ไม่','mâi'],['มี','mee'],['ใคร','krai'],['ตอบ','dtòhb']],'May knocks at the door. Nobody answers.'],
 ['',[['ปอ','bpoh'],['เคาะ','kóh'],['อีก','ìig'],['ครั้ง','kráng']],'Bpoh knocks again.'],
 ['Yaai Bua',[['เข้า','kâo'],['มา','maa'],['สิ','sì'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],',',['ทำไม','tam-mai'],['วันนี้','wan-née'],['เคาะ','kóh'],['ประตู','bprà-dtuu'],['ล่ะ','lâ'],'?'],'Come in, Fried Rice. Why are you knocking today?'],
 ['',[['ประตู','bprà-dtuu'],['เปิด','bpòed'],',',['ยาย','yaai'],['บัว','bua'],['ถือ','tǔe'],['ไขควง','kǎi-kuang'],['อยู่','yùu']],'The door opens. Grandma Bua is holding a screwdriver.'],
 ['',[['ที่','têe','at'],['มือ','mue'],['ยาย','yaai'],['มี','mee'],['สีแดง','sěe-daeng']],'There’s red paint on her hand.'],
 ['Yaai Bua',[['อ้าว','âaw'],',',['ไม่','mâi'],['ใช่','châi'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['นี่','nêe','(shows surprise)']],'Oh. You’re not Fried Rice.']],
 q:[['Why do they decide Uncle Chai isn’t the one?','All he can do is drive, and his own tap leaks','He was away that night','He doesn’t like cats','He has no fish'],
  ['What does Auntie Jíab say when they catch her following them?','She’s just walking to the end of the soi too','She’s looking for the cat','She lives at the end of the soi','She heard a noise'],
  ['Why does Auntie Jíab think it can’t be Grandma Bua?','She goes to bed at eight','She’s away','She can’t stand cats','She has never left the house'],
  ['Who does Grandma Bua think is at the door?','The cat','Her son','The police','Uncle Chai']]},
{id:'secret',title:'Grandma Bua’s secret',th:[['ความลับ','kwaam-láb'],['ของ','kǒhng'],['ยาย','yaai'],['บัว','bua']],tease:'Tea, a very full house, and one thing that won’t mend.',key:'ความลับ บอก วิทยุ',lines:[
 ['',[['บ้าน','bâan'],['ยาย','yaai'],['บัว','bua'],['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa'],',',['และ','láe'],['มี','mee'],['ของ','kǒhng'],['เต็ม','dtem'],['ไป','bpai'],['หมด','mòd','(with dtem: completely, all over)']],'Grandma Bua’s house smells of fish, and there are things everywhere.'],
 ['Bpâa Jíab',[['นั่น','nân'],['ทีวี','tee-wee'],['ฉัน','chǎn'],['นี่','nêe','(shows surprise)']],'That’s my TV.'],
 ['Yaai Bua',[['ใกล้','glâi'],['เสร็จ','sèd'],['แล้ว','láew'],['จ้ะ','jâ']],'It’s nearly done, dear.'],
 ['Bpoh',[['ยาย','yaai'],['เป็น','bpen'],['ขโมย','kà-moi','thief; steal'],['ใจดี','jai-dee'],['เหรอ','rǒe'],['ครับ','khráb'],'?'],'Are you the kind thief?'],
 ['Yaai Bua',[['ยาย','yaai','I (a grandmother speaking)'],['ไม่','mâi'],['ได้','dâai','(with mâi: did not)'],['ขโมย','kà-moi'],',',['แค่','kâe'],['ยืม','yuem'],['ไป','bpai'],['ซ่อม','sôhm']],'I didn’t steal anything. I only borrowed things to repair.'],
 ['May',[['ทำไม','tam-mai'],['ไม่','mâi'],['บอก','bòhg'],['ใคร','krai'],['คะ','khá'],'?'],'Why didn’t you tell anyone?'],
 ['Yaai Bua',[['มัน','man'],['เป็น','bpen'],['ความลับ','kwaam-láb'],['จ้ะ','jâ']],'It’s a secret.'],
 ['',[['ยาย','yaai'],['บัว','bua'],['ชง','chong'],['ชา','chaa'],',',['แล้ว','láew','then'],['เล่า','lâo'],['ให้','hâi'],['ฟัง','fang']],'Grandma Bua makes tea and tells them the story.'],
 ['Yaai Bua',[['เมื่อก่อน','mûea-gòhn'],['ยาย','yaai','I (a grandmother speaking)'],['กับ','gàb'],['ตา','dtaa','grandfather'],['มี','mee'],['ร้าน','ráan'],['ซ่อม','sôhm'],['ของ','kǒhng']],'Grandpa and I used to have a repair shop.'],
 ['Yaai Bua',[['ตา','dtaa','grandfather'],['ทำ','tam'],['จุด','jùd','dot; point'],['แดง','daeng'],['ไว้','wái'],['ทุก','túg'],['อัน','an'],',',['บอก','bòhg'],['ว่า','wâa'],['เหมือน','mǔean'],['หัวใจ','hǔa-jai']],'Grandpa put a red dot on everything. He said it was like a heart.'],
 ['Yaai Bua',[['พอ','poh','once; when'],['ตา','dtaa','grandfather'],['เสีย','sǐa','pass away (a gentle word for dying)'],',',['ร้าน','ráan'],['ก็','gôh','(so, then)'],['ปิด','bpìd']],'When Grandpa passed away, the shop closed.'],
 ['Yaai Bua',[['ลูก','lûug','son or daughter'],['บอก','bòhg'],['ให้','hâi','(tell someone) to'],['ยาย','yaai','I (a grandmother speaking)'],['พักผ่อน','pág-pòhn'],',',['แต่','dtàe'],['นอน','nohn'],['ไม่','mâi'],['หลับ','làb']],'My son tells me to rest, but I can’t sleep.'],
 ['Yaai Bua',[['ก็','gôh','(so, then)'],['เลย','loei','so; that’s why'],['เดิน','doen'],['ดู','duu'],['ว่า','wâa'],['ใคร','krai'],['มี','mee'],['ของ','kǒhng'],['เสีย','sǐa']],'So I walk around and see who has something broken.'],
 ['Yaai Bua',[['ถ้า','tâa'],['ลูก','lûug','son or daughter'],['รู้','rúu'],['ความลับ','kwaam-láb'],['นี้','née'],',',['เขา','káo'],['จะ','jà'],['บ่น','bòn']],'If my son finds out this secret, he’ll grumble.'],
 ['Bpoh',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['รู้','rúu'],['ความลับ','kwaam-láb'],['ไหม','mái'],['ครับ','khráb'],'?'],'Does Fried Rice know the secret?'],
 ['Yaai Bua',[['รู้','rúu'],['สิ','sì'],',',['ยาย','yaai','I (a grandmother speaking)'],['ให้','hâi'],['ปลา','bplaa'],['มัน','man'],['ทุก','túg'],['คืน','kuen','night'],',',['มัน','man'],['เลย','loei','so; that’s why'],['ไม่','mâi'],['บอก','bòhg'],['ใคร','krai']],'Of course. I give him fish every night, so he doesn’t tell anyone.'],
 ['Bpâa Jíab',[['ฉัน','chǎn'],['เก็บ','gèb'],['ความลับ','kwaam-láb'],['เก่ง','gèng'],['นะ','ná']],'I’m good at keeping secrets.'],
 ['',[['ทุก','túg'],['คน','khon'],['มอง','mohng'],['ป้า','bpâa'],['เจี๊ยบ','jíab']],'Everyone looks at Auntie Jíab.'],
 ['',[['บน','bon'],['โต๊ะ','dtó'],['มี','mee'],['วิทยุ','wíd-tá-yú'],['เก่า','gào']],'On the table is an old radio.'],
 ['Bpoh',[['วิทยุ','wíd-tá-yú'],['นี้','née'],['ของ','kǒhng'],['ใคร','krai'],['ครับ','khráb'],'?'],'Whose radio is this?'],
 ['Yaai Bua',[['วิทยุ','wíd-tá-yú'],['ของ','kǒhng'],['ตา','dtaa','grandfather'],['จ้ะ','jâ'],',',['ข้างใน','kâang-nai'],['เล็ก','lég'],['มาก','mâag'],',',['ยาย','yaai','I (a grandmother speaking)'],['มอง','mohng'],['ไม่','mâi'],['เห็น','hěn']],'Grandpa’s. It’s very small inside, and I can’t see it.'],
 ['Yaai Bua',[['ซ่อม','sôhm'],['ได้','dâai'],['ทุก','túg'],['อย่าง','yàang'],',',['แต่','dtàe'],['ซ่อม','sôhm'],['วิทยุ','wíd-tá-yú'],['นี้','née'],['ไม่','mâi'],['ได้','dâai']],'I can repair anything. But I can’t repair this radio.']],
 q:[['What does Grandma Bua say about taking the things?','She was only borrowing them','She thought they were rubbish','The cat brought them','She meant to sell them'],
  ['What did the red dot mean to her husband?','It was like a heart','It meant the thing was sold','It meant danger','It was a mistake with the paint'],
  ['Why did she keep it secret?','Her son wants her to rest and would grumble','She was afraid of Auntie Jíab','It’s against the rules of the soi','She wanted to be paid'],
  ['Which thing can’t she repair?','Her husband’s radio','Auntie Jíab’s TV','The motorbike','Her own tap']]},
{id:'radio',title:'Grandpa’s radio',th:[['วิทยุ','wíd-tá-yú'],['ของ','kǒhng'],['ตา','dtaa','grandfather']],tease:'Now something has gone missing from the last house in the soi.',key:'วิทยุ เพลง อะไหล่',lines:[
 ['',[['เช้า','cháo'],['วันเสาร์','wan-sǎo'],',',['ยาย','yaai'],['บัว','bua'],['เคาะ','kóh'],['ประตู','bprà-dtuu'],['บ้าน','bâan'],['ปอ','bpoh']],'On Saturday morning, Grandma Bua knocks at Bpoh’s door.'],
 ['Yaai Bua',[['นักสืบ','nág-sùeb'],',',['ช่วย','chûay'],['ยาย','yaai','I (a grandmother speaking)'],['หน่อย','nòi'],',',['วิทยุ','wíd-tá-yú'],['ของ','kǒhng'],['ตา','dtaa','grandfather'],['หาย','hǎai','disappear; go missing']],'Detective, help me. Grandpa’s radio is missing.'],
 ['Bpoh',[['แปลก','bplàeg'],['จัง','jang'],',',['พรุ่งนี้','prûng-née'],['อาจจะ','àad-jà'],['กลับ','glàb'],['มา','maa'],['นะ','ná'],['ครับ','khráb']],'How strange. It might come back tomorrow.'],
 ['',[['ปอ','bpoh'],['พูด','pûud'],['แต่','dtàe'],['ไม่','mâi'],['มอง','mohng'],['ยาย','yaai']],'Bpoh says this without looking at her.'],
 ['',[['วิทยุ','wíd-tá-yú'],['อยู่','yùu'],['บ้าน','bâan'],['ลุง','lung'],['ชัย','chai']],'The radio is at Uncle Chai’s.'],
 ['Bpâa Jíab',[['นี่','nêe','this; here'],['เป็น','bpen'],['ความลับ','kwaam-láb'],',',['ป้า','bpâa','I (an older woman speaking)'],['บอก','bòhg'],['แค่','kâe'],['สิบ','sìb'],['คน','khon']],'This is a secret, mind. I’ve only told ten people.'],
 ['May',[['อะไหล่','à-lài'],['ชิ้น','chín'],['นี้','née'],['เสีย','sǐa'],['ค่ะ','khâ']],'This part’s broken.'],
 ['Góhf',[['อะไหล่','à-lài'],['วิทยุ','wíd-tá-yú'],['เก่า','gào'],['หา','hǎa'],['ยาก','yâag'],['ครับ','khráb']],'Parts for old radios are hard to find.'],
 ['',[['กอล์ฟ','góhf'],['โทร','toh'],['หา','hǎa'],['เพื่อน','pûean'],['สิบ','sìb'],['คน','khon'],',',['คน','khon'],['ที่','têe','(makes “tenth” from “ten”)'],['สิบ','sìb'],['มี','mee'],['อะไหล่','à-lài']],'Góhf phones ten friends. The tenth has the part.'],
 ['Lung Chai',[['มอเตอร์ไซค์','moh-dtoe-sai'],['เสีย','sǐa'],',',['ก็','gôh','(so, then)'],['ขึ้น','kûen','get in (a vehicle)'],['รถ','ród'],['ลุง','lung','I (an older man speaking)'],['สิ','sì']],'If your motorbike’s broken, get in my car.'],
 ['',[['คืน','kuen','night'],['นั้น','nán'],['ลุง','lung'],['ชัย','chai'],['ถือ','tǔe'],['ไฟฉาย','fai-chǎai'],',',['ปอ','bpoh'],['ใส่','sài'],['อะไหล่','à-lài']],'That night Uncle Chai holds the torch while Bpoh puts in the part.'],
 ['Bpoh',[['มือ','mue'],['ผม','phǒm'],['เล็ก','lég'],',',['ทำ','tam'],['ได้','dâai'],['ครับ','khráb']],'I’ve got small hands. I can do it.'],
 ['',[['วันอาทิตย์','wan-aa-tíd'],',',['วิทยุ','wíd-tá-yú'],['กลับ','glàb'],['มา','maa'],['แล้ว','láew']],'On Sunday the radio is back.'],
 ['',[['ยาย','yaai'],['เปิด','bpòed'],['วิทยุ','wíd-tá-yú'],',',['ได้ยิน','dâai-yin'],['เพลง','playng'],['เก่า','gào']],'Grandma turns on the radio and hears an old song.'],
 ['Yaai Bua',[['เพลง','playng'],['นี้','née'],['ตา','dtaa','grandfather'],['ชอบ','chôhb'],['มาก','mâag'],',',['เพลง','playng'],['ของ','kǒhng'],['เรา','rao']],'Grandpa loved this song. Our song.'],
 ['',[['ยาย','yaai'],['หัวเราะ','hǔa-róh'],',',['แล้ว','láew','then'],['ก็','gôh'],['ร้องไห้','róhng-hâi']],'Grandma laughs, and then she cries.'],
 ['',[['ข้างหลัง','kâang-lǎng'],['วิทยุ','wíd-tá-yú'],['มี','mee'],['จุด','jùd','dot; point'],['แดง','daeng']],'On the back of the radio is a red dot.'],
 ['Yaai Bua',[['ขโมย','kà-moi','thief; steal'],['คน','khon'],['นี้','née'],['ใจดี','jai-dee'],['จัง','jang'],',',['นักสืบ','nág-sùeb'],['หา','hǎa'],['เจอ','joe'],['ไหม','mái'],'?'],'What a kind thief. Did the detective find them?'],
 ['Bpoh',[['ยัง','yang'],['ไม่','mâi'],['เจอ','joe'],['ครับ','khráb']],'Not yet.'],
 ['',[['ตอนนี้','dtohn-née'],['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['สุดซอย','sùd-soi'],['มี','mee'],['กระดาษ','grà-dàad'],['เขียน','kǐan'],['ว่า','wâa'],',',['ร้าน','ráan'],['ซ่อม','sôhm'],['ของ','kǒhng'],['ยาย','yaai'],['บัว','bua']],'Now there’s a notice outside the last house. It says: Grandma Bua’s repair shop.'],
 ['',[['ยาย','yaai'],['เปิด','bpòed'],['เพลง','playng'],',',['สอน','sǒhn'],['ลูก','lûug','son or daughter'],['กับ','gàb'],['ปอ','bpoh'],['ซ่อม','sôhm'],['ของ','kǒhng'],',',['ทีละ','tee-lá'],['อัน','an']],'Grandma plays songs and teaches her son and Bpoh to repair things, one at a time.'],
 ['Lung Chai',[['ยาย','yaai'],['ครับ','khráb'],',',['หลัง','lǎng','back; behind'],['ผม','phǒm'],['ซ่อม','sôhm'],['ได้','dâai'],['หรือ','rǔe'],['ยัง','yang'],'?'],'Grandma, can you repair my back now?']],
 q:[['Where was the radio really?','At Uncle Chai’s, being repaired','At a shop in town','Under Grandma Bua’s bed','In Bpoh’s notebook'],
  ['How did they get the part they needed?','The tenth friend Góhf phoned had one','They took it from the TV','Grandma Bua had a spare','The cat found it'],
  ['Why did Bpoh put the part in?','His hands were small enough','He had done it before','Nobody else was awake','Uncle Chai had gone home'],
  ['What is the last house in the soi now?','A repair shop','A coffee shop','Empty','A home for cats']]}
];
// Thai that a Thai speaker has checked. Add the Thai line or word here, exactly as written, and its "Not checked yet" mark disappears.
MORE.checked=[];
// Close sounds (src/46-word-tones.js): real words that differ in one sound English speakers tend to run together, and in nothing else, tone included.
// id -> title, how to tell them apart, sets. A set is: Thai romanised meaning; next word
MORE.closeSounds=Object.entries({
bp:['b, bp and p','b hums from the very start. bp is the p in “spin”: no hum, and no puff of air. p is the p in “pin”: hold a hand to your mouth and you’ll feel the puff.',`บ้า bâa crazy;ป้า bpâa auntie;ผ้า pâa cloth
บ่า bàa shoulder;ป่า bpàa forest;ผ่า pàa cut open
บิด bìd twist;ปิด bpìd close;ผิด pìd wrong
บัตร bàd card;ปัด bpàd swipe (a screen);ผัด pàd stir-fry
เบ็ด bèd fish hook;เป็ด bpèd duck;เผ็ด pèd spicy
ใบ bai leaf;ไป bpai go
บน bon on;ปน bpon mixed in
บอก bòhg tell;ปอก bpòhg peel
บาท bàad baht;ปาด bpàad spread (butter on bread)
บวช bùad become a monk;ปวด bpùad ache
ปัก bpàg stick (something) in;ผัก pàg vegetables
ปา bpaa throw;พา paa take someone somewhere`],
dt:['d, dt and t','d hums from the very start. dt is the t in “stop”: no hum, and no puff of air. t is the t in “top”, with a puff.',`ดำ dam black;ตำ dtam pound;ทำ tam do, make
ดี dee good;ตี dtee hit;ที tee a time, a go
เดา dao guess;เตา dtao stove;เทา tao grey
ดัด dàd bend;ตัด dtàd cut;ถัด tàd next along
ดัง dang loud;ตังค์ dtang money (casual)
ดึง dueng pull;ตึง dtueng tight
เดือน duean month;เตือน dtuean remind; warn
ดอก dòhg flower;ตอก dtòhg hammer in
ดอง dohng pickled;ทอง tohng gold
ตา dtaa eye;ทา taa put on (cream or paint)
ตาย dtaai die;ทาย taai guess (a riddle)
โต dtoh big, grown up;โท toh two, in a phone number`],
gk:['g and k','g is the k in “skin”: no hum, and no puff of air. k is the k in “kin”, with a puff.',`ไก่ gài chicken;ไข่ kài egg
เก่า gào old (for things);เข่า kào knee
ก้าว gâaw a step;ข้าว kâaw rice
กัน gan each other;คัน kan itchy
แก้ gâe fix;แค่ kâe only
กลอง glohng drum;คลอง klohng canal
กาง gaang open out (an umbrella, a tent);คาง kaang chin
กำ gam grip;คำ kam word`],
ng:['ng at the start','This is the end of “sing”, moved to the front of the word. Say “sing-ah”, then leave off the “si”. English ears often take it for n, or miss it altogether.',`งาน ngaan work; party;นาน naan a long time
งอน ngohn sulk;นอน nohn lie down, sleep
งก ngóg stingy;นก nóg bird
งา ngaa sesame; tusk;นา naa rice field
เงา ngao shadow;เอา ao take, want`],
len:['Short and long','The tone and the letters around it stay the same. One vowel is quick, and the other is held about twice as long. In our spelling the long ones have a double letter or an h.',`เข้า kâo go in;ข้าว kâaw rice
ไอ ai cough;อาย aai shy
ใส sǎi clear, see-through;สาย sǎai late
ไทย tai Thai;ทาย taai guess (a riddle)
วัง wang palace;วาง waang put down
ยัง yang still; not yet;ยาง yaang rubber; tyre
ตัก dtàg scoop, serve;ตาก dtàag dry in the sun
ปัก bpàg stick (something) in;ปาก bpàag mouth
ขุด kùd dig;ขูด kùud scrape
สุด sùd the furthest, the most;สูด sùud breathe in
จน jon poor;โจร john robber
สด sòd fresh;โสด sòhd single
หมด mòd used up;โหมด mòhd mode (on a phone)`]}).map(([id,[title,how,l]])=>({id,title,how,sets:l.split('\n').map(s=>s.split(/;(?=[\u0e00-\u0e7f])/).map(w=>{const [,th,rom,en]=w.match(/^(\S+) (\S+) (.+)$/);return {th,rom,en}}))}));
// Meanings of the words the game didn’t have yet.
(MORE.gloss??=[]).push(`
bâa|บ้า|crazy
bàa|บ่า|shoulder
bìd|บิด|twist
bpàd|ปัด|swipe (a screen)
bèd|เบ็ด|fish hook
bpèd|เป็ด|duck
bpon|ปน|mixed in
bpòhg|ปอก|peel
bpàad|ปาด|spread (butter on bread)
bùad|บวช|become a monk
bpàg|ปัก|stick (something) in
dao|เดา|guess
tao|เทา|grey
dàd|ดัด|bend
tàd|ถัด|next along
dtueng|ตึง|tight
dtuean|เตือน|remind; warn
dtòhg|ตอก|hammer in
dohng|ดอง|pickled
toh|โท|two, in a phone number
klohng|คลอง|canal
ngohn|งอน|sulk
ngóg|งก|stingy
ngaa|งา|sesame; tusk
wang|วัง|palace
kùd|ขุด|dig
kùud|ขูด|scrape
sùd|สุด|the furthest, the most
sùud|สูด|breathe in
john|โจร|robber
sòhd|โสด|single
mòhd|โหมด|mode (on a phone)
`);
// CONTENT ONLY. Counting things: which counting word goes with what.
// One set per counting word: id, th, rom | share: what these things have in common, honestly | near: sets that could also be right for some of these things, so they are never offered as wrong answers
// an:1 means อัน is an acceptable fallback in speech for these things | times:1 means the set counts occasions, not things
// items, one per row. A word from the word lists: id|English for several of them. Any other word: id|Thai|romanised|English|English for several|picture
//   A ~ before the id turns the set's an rule round for that one thing (~kwaai: never อัน, although its set allows it). A picture that starts with @ is a person's portrait
// use: whole requests and questions, said by the player unless the ending shows otherwise. A noun followed by a number and the counting word also gives a wrong-order answer
{const l=(th,rom,en)=>({th,rom,en});
 const items=t=>t.trim().split('\n').map(r=>{let [id,...c]=r.split('|');const flip=id[0]==='~';if(flip)id=id.slice(1);return c.length===1?{id,flip,many:c[0]}:{id,flip,th:c[0],rom:c[1],en:c[2],many:c[3],pic:c[4]}});
MORE.count=[
{id:'dtua',th:'ตัว',rom:'dtua',an:1,near:['krueang','an'],
 share:'Animals, clothes and furniture: things with a body, or with arms and legs. Fans, speakers and guitars are in the group too, so the rule isn’t perfect.',
 items:items(`
gaoii|chairs
dto|tables
suea|shirts
gaanggeeng|pairs of trousers
grabprohng|skirts
~kwaai|buffalo
~gai|chickens
~cat|แมว|maew|cat|cats|cat
sohfaa|sofas
giitaa|guitars`),
 use:[l('เอาเสื้อสองตัวครับ','ao sûea sǒng dtua khráb','I’ll take two shirts, please.'),l('เอาสามตัวนี้ครับ','ao sǎam dtua née khráb','I’ll take these three shirts.'),l('เอาตัวไหนดีครับ','ao dtua nǎi dee khráb','Which shirt shall I get?')]},
{id:'an',th:'อัน',rom:'an',near:['dtua','bai','chin','kan','lem','paen'],
 share:'Small objects that have no special counting word of their own. It’s also the safe choice when you don’t know the right one, but never for people or animals.',
 items:items(`
maikwaen|coat hangers
kaikuang|screwdrivers
kohn|hammers
dtaliw|spatulas
tabpee|ladles
kiang|chopping boards
tiibpidtaa|eye masks
maitao|walking sticks`),
 use:[l('เอาไม้แขวนเสื้อห้าอันครับ','ao mái-kwǎen-sûea hâa an khráb','I’ll take five coat hangers, please.'),l('เอาสามอันนี้ครับ','ao sǎam an née khráb','I’ll take these three hangers.'),l('ใช้อันไหนดีครับ','chái an nǎi dee khráb','Which screwdriver should I use?')]},
{id:'bai',th:'ใบ',rom:'bai',an:1,near:['luug','paen','an','kuad','gaew','jaan','tung','glohng'],
 share:'Things that hold something, such as bags, pots and plates, and also cards and tickets. Hats and pillows are in the group too, for no obvious reason.',
 items:items(`
grabpao|bags
jaan|plates
muag|hats
mohn|pillows
moh|pots
grata|woks
btua|tickets
bad|cards
grabpaodoentaang|suitcases`),
 use:[l('ขอจานสองใบครับ','kǒh jaan sǒng bai khráb','Could I have two plates, please?'),l('เอาใบนี้ครับ','ao bai née khráb','I’ll take this bag.'),l('ใบไหนถูกกว่าครับ','bai nǎi tùug gwàa khráb','Which bag is cheaper?')]},
{id:'gaew',th:'แก้ว',rom:'gâew',near:['kuad','tung','glohng','bai'],
 share:'Drinks served in a glass or a cup. You count the container, so the same water in a bottle takes a different word.',
 items:items(`
coffee|กาแฟ|gaa-fae|coffee|cups of coffee|gaew
icedtea|ชาเย็น|chaa-yen|Thai iced tea|glasses of iced tea|
orangejuice|น้ำส้ม|nám-sôm|orange juice|glasses of orange juice|
naam|glasses of water
nom|glasses of milk`),
 use:[l('ขอกาแฟสองแก้วครับ','kǒh gaa-fae sǒng gâew khráb','Two coffees, please.'),l('ขอน้ำอีกแก้วครับ','kǒh náam ìig gâew khráb','Another glass of water, please.'),l('แก้วละเท่าไหร่ครับ','gâew lá tâo-rài khráb','How much is it for a glass?')]},
{id:'kuad',th:'ขวด',rom:'kùad',near:['gaew','tung','glohng','bai'],
 share:'Liquids that come in a bottle: you count the bottles. An empty bottle is different, because then it’s a container and takes bai.',
 items:items(`
naam|bottles of water
nambplaa|bottles of fish sauce
yaasaphom|bottles of shampoo
yaagaeai|bottles of cough medicine
naamyaa|bottles of washing-up liquid
naammannuad|bottles of massage oil`),
 use:[l('เอาน้ำสองขวดครับ','ao náam sǒng kùad khráb','Two bottles of water, please.'),l('เอาขวดเล็กครับ','ao kùad lég khráb','I’ll have the small bottle.'),l('ขวดนี้เท่าไหร่ครับ','kùad née tâo-rài khráb','How much is this bottle?')]},
{id:'khon',th:'คน',rom:'khon',living:1,near:[],
 share:'People of every kind. It’s also the word for “person”. Monks are the exception: they’re counted with rûub.',
 items:items(`
doctor|หมอ|mǒh|doctor|doctors|@ploi
changbpaa|plumbers
kaeg|guests
payaabaan|nurses
friend|เพื่อน|pûean|friend|friends|@bee
kid|เด็ก|dèg|child|children|
teacher|ครู|kruu|teacher|teachers|`),
 use:[l('มาสองคนครับ','maa sǒng khon khráb','There are two of us.'),l('มีลูกสามคนครับ','mee lûug sǎam khon khráb','I have three children.'),l('มากี่คนคะ','maa gèe khon khá','How many of you are there?')]},
{id:'kan',th:'คัน',rom:'kan',near:['an'],
 share:'Things you drive or push, and things you hold by a long handle, such as umbrellas, spoons and forks. Trains and planes take other words.',
 items:items(`
tagsii|taxis
mohdtoesai|motorbikes
dtugdtug|tuk-tuks
jaggrayaan|bicycles
graba|pickup trucks
~rom|umbrellas
~chohn|spoons
~sohmfork|forks`),
 use:[l('ขอร่มสองคันครับ','kǒh rôm sǒng kan khráb','Two umbrellas, please.'),l('คันนี้ไปสยามไหมครับ','kan née bpai sà-yǎam mái khráb','Does this bus go to Siam?'),l('คันไหนของคุณครับ','kan nǎi kǒhng khun khráb','Which car is yours?')]},
{id:'lem',th:'เล่ม',rom:'lêm',an:1,near:['paen','an'],
 share:'Books and anything bound like a book, and also knives, scissors, needles and candles. The two halves have nothing obvious in common, so learn both.',
 items:items(`
book|หนังสือ|nǎng-sǔe|book|books|
notebook|สมุด|sà-mùd|notebook|notebooks|samudbanchee
paadbpohd|passports
menuu|menus
meed|knives
gangrai|pairs of scissors
candle|เทียน|tian|candle|candles|`),
 use:[l('ขอเมนูสองเล่มครับ','kǒh may-nuu sǒng lêm khráb','Could we have two menus, please?'),l('ขอดูเล่มนั้นหน่อยครับ','kǒh duu lêm nán nòi khráb','Could I see that book, please?'),l('เล่มไหนสนุกครับ','lêm nǎi sà-nùg khráb','Which book is good fun?')]},
{id:'jaan',th:'จาน',rom:'jaan',near:['tung','glohng','chin','bai'],
 share:'Food served on a plate: you count the plates. Soup and noodles in broth come in a bowl, so they take chaam or tûay.',
 items:items(`
somdtam|plates of papaya salad
friedrice|ข้าวผัด|kâaw-pàd|fried rice|plates of fried rice|
padthai|ผัดไทย|pàd-tai|pad thai|plates of pad thai|
chickenrice|ข้าวมันไก่|kâaw-man-gài|chicken rice|plates of chicken rice|
basil|ผัดกะเพรา|pàd-gà-prao|stir-fry with holy basil|plates of basil stir-fry|`),
 use:[l('ขอข้าวผัดสองจานครับ','kǒh kâaw-pàd sǒng jaan khráb','Two plates of fried rice, please.'),l('เอาส้มตำจานหนึ่งครับ','ao sôm-dtam jaan nùeng khráb','One plate of papaya salad, please.'),l('ขออีกจานครับ','kǒh ìig jaan khráb','Another plate of that, please.')]},
{id:'luug',th:'ลูก',rom:'lûug',near:['bai','tung','glohng'],
 share:'Round things, mostly fruit and balls. Bananas count too, though they aren’t round, and so does a car battery.',
 items:items(`
manaao|limes
mango|มะม่วง|má-mûang|mango|mangoes|
dtaengmoh|watermelons
gluay|bananas
coconut|มะพร้าว|má-práaw|coconut|coconuts|
ball|ลูกบอล|lûug-bohn|ball|balls|
baed|car batteries`),
 use:[l('เอามะม่วงสามลูกครับ','ao má-mûang sǎam lûug khráb','Three mangoes, please.'),l('เอาสองลูกนี้ครับ','ao sǒng lûug née khráb','I’ll take these two mangoes.'),l('ลูกไหนสุกแล้วครับ','lûug nǎi sùg láew khráb','Which mango is ripe?')]},
{id:'paen',th:'แผ่น',rom:'pàen',near:['bai','chin','lem','glohng','puen'],
 share:'Flat, thin things: sheets of paper, slices of bread, tiles. Cards and tickets look as if they belong here, but they usually take bai.',
 items:items(`
paper|กระดาษ|grà-dàad|paper|sheets of paper|
~plaaddtoe|sticking plasters
~paentii|maps
kanombpang|slices of bread
tile|กระเบื้อง|grà-bûeang|tile|tiles|`),
 use:[l('ขอกระดาษสองแผ่นครับ','kǒh grà-dàad sǒng pàen khráb','Two sheets of paper, please.'),l('เอาขนมปังสามแผ่นครับ','ao kà-nǒm-bpang sǎam pàen khráb','Three slices of bread, please.'),l('ขออีกแผ่นครับ','kǒh ìig pàen khráb','Another sheet of paper, please.')]},
{id:'hohng',th:'ห้อง',rom:'hôhng',near:[],
 share:'Every kind of room. The word simply repeats: two bedrooms is hôhng-nohn sǒng hôhng. A whole house takes lǎng.',
 items:items(`
bedroom|ห้องนอน|hôhng-nohn|bedroom|bedrooms|
hohngnaam|bathrooms
hohnglohng|fitting rooms
classroom|ห้องเรียน|hôhng-rian|classroom|classrooms|
meetingroom|ห้องประชุม|hôhng-bprà-chum|meeting room|meeting rooms|`),
 use:[l('ขอสองห้องครับ','kǒh sǒng hôhng khráb','Two rooms, please.'),l('มีห้องนอนกี่ห้องครับ','mee hôhng-nohn gèe hôhng khráb','How many bedrooms are there?'),l('เอาห้องนี้ครับ','ao hôhng née khráb','I’ll take this room.')]},
{id:'kuu',th:'คู่',rom:'kûu',near:[],
 share:'Things that come in twos. One shoe on its own is kâang. Trousers and scissors are pairs in English but not in Thai.',
 items:items(`
rohngtaao|pairs of shoes
tungtaao|pairs of socks
dtagiab|pairs of chopsticks
rohngtaaodtae|pairs of flip-flops
glove|ถุงมือ|tǔng-mue|gloves|pairs of gloves|
earring|ต่างหู|dtàang-hǔu|earrings|pairs of earrings|`),
 use:[l('ขอตะเกียบสองคู่ครับ','kǒh dtà-gìab sǒng kûu khráb','Two pairs of chopsticks, please.'),l('เอารองเท้าคู่นี้ครับ','ao rohng-táao kûu née khráb','I’ll take this pair of shoes.'),l('คู่ไหนสวยกว่าครับ','kûu nǎi sǔay gwàa khráb','Which pair of shoes looks nicer?')]},
{id:'chin',th:'ชิ้น',rom:'chín',an:1,near:['an','paen','glohng','jaan','tung','dtua'],
 share:'Pieces and single items: a slice of cake, a spare part, a parcel. A slice of bread is flat and thin, so it takes pàen instead.',
 items:items(`
keg|pieces of cake
pizza|พิซซ่า|píd-sâa|pizza|slices of pizza|
sandwich|แซนด์วิช|saen-wíd|sandwich|sandwiches|
friedchicken|ไก่ทอด|gài-tôhd|fried chicken|pieces of fried chicken|
alai|spare parts
pasadu|parcels
naagaag|masks`),
 use:[l('ขอเค้กสองชิ้นครับ','kǒh kég sǒng chín khráb','Two pieces of cake, please.'),l('เอาสามชิ้นนี้ครับ','ao sǎam chín née khráb','I’ll take these three pieces of cake.'),l('ชิ้นละเท่าไหร่ครับ','chín lá tâo-rài khráb','How much is it for a piece?')]},
{id:'tung',th:'ถุง',rom:'tǔng',near:['glohng','gaew','kuad','jaan','chin','luug','bai'],
 share:'Anything sold by the bag: you count the bags. A bag with nothing in it is just a container, so it takes bai.',
 items:items(`
namkaeng|bags of ice
gunghaeng|bags of dried shrimp
bpui|bags of fertiliser
snack|ขนม|kà-nǒm|snack; sweet|bags of snacks|
rawrice|ข้าวสาร|kâaw-sǎan|uncooked rice|bags of uncooked rice|
fruit|ผลไม้|pǒn-lá-mái|fruit|bags of fruit|`),
 use:[l('เอาน้ำแข็งสองถุงครับ','ao nám-kǎeng sǒng tǔng khráb','Two bags of ice, please.'),l('เอาถุงใหญ่ครับ','ao tǔng yài khráb','I’ll take the big bag.'),l('ถุงละเท่าไหร่ครับ','tǔng lá tâo-rài khráb','How much is it for a bag?')]},
{id:'glohng',th:'กล่อง',rom:'glòhng',near:['tung','gaew','kuad','jaan','chin','paen','luug','bai'],
 share:'Anything sold by the box or the carton: you count the boxes. Change the packet and the word changes with it.',
 items:items(`
pongsagfohg|boxes of washing powder
nom|cartons of milk
plaaddtoe|boxes of plasters
naagaag|boxes of masks
cookie|คุกกี้|kúg-gêe|biscuit; cookie|boxes of biscuits|
tea|ชา|chaa|tea|boxes of tea|`),
 use:[l('เอานมสองกล่องครับ','ao nom sǒng glòhng khráb','Two cartons of milk, please.'),l('เอากล่องเล็กครับ','ao glòhng lég khráb','I’ll take the small box.'),l('กล่องนี้เท่าไหร่ครับ','glòhng née tâo-rài khráb','How much is this box?')]},
{id:'krang',th:'ครั้ง',rom:'kráng',times:1,near:[],
 share:'Not things but occasions: how many times something happens. In everyday speech you’ll also hear tee used the same way.',
 items:items(`
ringbell|ตีระฆัง|dtee rá-kang|ring the bell|ring the bell|rakang
takepill|กินยา|gin yaa|take medicine|take medicine|pill
gonorth|ไปเชียงใหม่|bpai chiang-mài|go to Chiang Mai|go to Chiang Mai|
washhands|ล้างมือ|láang mue|wash your hands|wash your hands|sabuu
seedoctor|ไปหาหมอ|bpai hǎa mǒh|go to the doctor|go to the doctor|@ploi`),
 use:[l('เคยไปเชียงใหม่สองครั้งครับ','koei bpai chiang-mài sǒng kráng khráb','I’ve been to Chiang Mai twice.'),l('ขออีกครั้งครับ','kǒh ìig kráng khráb','One more time, please.'),l('กินวันละสามครั้งค่ะ','gin wan lá sǎam kráng khâ','Take it three times a day.')]},
{id:'krueang',th:'เครื่อง',rom:'krûeang',an:1,near:['dtua','bai'],
 share:'Machines, mostly the kind you plug in, and phones. Fans and speakers usually take dtua, and cars take kan.',
 items:items(`
ae|air conditioners
tiiwii|TVs
krueangsagpaa|washing machines
maikrowef|microwaves
krueangbpan|blenders
krueangchong|coffee machines
phone|มือถือ|mue-tǔe|mobile phone|mobile phones|
computer|คอมพิวเตอร์|kohm-piw-dtôe|computer|computers|`),
 use:[l('ห้องนี้มีแอร์สองเครื่องครับ','hôhng née mee ae sǒng krûeang khráb','This room has two air conditioners.'),l('เครื่องนี้เสียครับ','krûeang née sǐa khráb','This washing machine is broken.'),l('เครื่องไหนดีกว่าครับ','krûeang nǎi dee gwàa khráb','Which phone is better?')]},
{id:'puen',th:'ผืน',rom:'pǔen',an:1,near:['paen'],
 share:'Pieces of cloth and mats that lie or hang flat: towels, blankets, curtains, flags. Once cloth is made into clothes it takes dtua.',
 items:items(`
paakonnuu|towels
paahom|blankets
paamaan|curtains
prom|rugs
tong|flags
sueayohka|yoga mats`),
 use:[l('ขอผ้าขนหนูสองผืนครับ','kǒh pâa-kǒn-nǔu sǒng pǔen khráb','Two towels, please.'),l('ผืนนี้นุ่มกว่าครับ','pǔen née nûm gwàa khráb','This blanket is softer.'),l('เอาผืนไหนดีครับ','ao pǔen nǎi dee khráb','Which rug shall I get?')]},
{id:'sen',th:'เส้น',rom:'sên',an:1,near:[],
 share:'Long, thin things that bend: belts, ropes, cables, necklaces. A tyre is in the group too, although it’s a ring.',
 items:items(`
kemkad|belts
yaang|tyres
saaichaad|charger cables
cheuaggradohd|skipping ropes
rope|เชือก|chûeag|rope|ropes|
necklace|สร้อยคอ|sôi-koh|necklace|necklaces|`),
 use:[l('เปลี่ยนยางสองเส้นครับ','bplìan yaang sǒng sên khráb','I need two tyres changed.'),l('เอาเข็มขัดเส้นนี้ครับ','ao kěm-kàd sên née khráb','I’ll take this belt.'),l('เส้นไหนยาวกว่าครับ','sên nǎi yaao gwàa khráb','Which cable is longer?')]},
];
(MORE.gloss??=[]).push(MORE.count.flatMap(s=>s.items).filter(i=>i.th&&!i.rom.includes(' ')).map(i=>`${i.rom}|${i.th}|${i.en}`).join('\n'));
}
(MORE.gloss??=[]).push(`kûu|คู่|pair; (counts things that come in twos)
láang|ล้าง|wash
chiang-mài|เชียงใหม่|Chiang Mai (a city)`);
// CONTENT ONLY. Easy chats: what a beginner does in place of a free conversation. The first line is the conversation's own opening line.
// a: your first reply. v: what they say back. b: your second reply. Your lines are written with phǒm and khráb.
// ga, gb: the word left out of each reply at level 2. na, nb: a reply borrowed from another chat ('chat.a' or 'chat.b') that clearly doesn't fit. p: the sentence pattern in it (data/patterns.js), if there is one. It must really be there, in your lines or theirs.
// end: what happens, in English. It must agree with the story. The rest are in data/easy_more.js.
MORE.easy={
p_key:{a:L('กุญแจใช้ไม่ได้ครับ','gun-jae chái mâi dâai khráb','The key doesn’t work.'),ga:'gun-jae',na:'mango.b',v:L('เลขห้องอะไรคะ','lâyg-hôhng à-rai khá?','What’s your room number?'),b:L('แปดหนึ่งแปดครับ','bpàed nùeng bpàed khráb','Eight one eight.'),gb:'nùeng',nb:'p_rash.a',p:'maidai',
 end:'Khun Naen reads the number on the key. It’s for room 808. She is very embarrassed, and gives you the right one.'},
p_parcel:{a:L('พัสดุนี้ไม่ใช่ของผมครับ','pád-sà-dù née mâi châi kǒhng phǒm khráb','This parcel isn’t mine.'),ga:'pád-sà-dù',na:'soup.b',v:L('พี่อยู่ชั้นไหนครับ','pêe yùu chán nǎi khráb?','Which floor are you on?'),b:L('ผมอยู่ชั้นแปดครับ','phǒm yùu chán bpàed khráb','I’m on the eighth floor.'),gb:'chán',nb:'shop.a',p:'mai',
 end:'Góhf had two boxes the same size, and he’s mixed them up. He can’t come back this week, so you’ll look after this one until you find Khun Mǔu.'},
p_train:{a:L('จะไปสถานีสยามครับ','jà bpai sà-tǎa-nee sà-yǎam khráb','I’m going to Siam station.'),ga:'sà-tǎa-nee',na:'p_med.a',v:L('ต้องเติมเงินก่อนนะครับ','dtông dtoem-ngoen gòhn ná khráb','You need to top up your card first.'),b:L('เติมเงินสองร้อยครับ','dtoem-ngoen sǒng rói khráb','Top it up by two hundred, please.'),gb:'sǒng',nb:'p_chair.a',p:'ja',
 end:'The gate opens. Khun Maa-ná shows you on the map where to change, and points you to the right train.'},
p_leak:{a:L('จากฝักบัวครับ','jàag fàg-bua khráb','From the shower.'),ga:'fàg-bua',na:'p_train.b',v:L('ปิดน้ำตรงไหนครับ','bpìd náam dtrong nǎi khráb?','Where do I turn the water off?'),b:L('อยู่ใต้อ่างครับ','yùu dtâi àang khráb','It’s under the basin.'),gb:'dtâi',nb:'p_hair.a',
 end:'The water stops. Then the plumber snaps the shower head off by accident, gets soaked, laughs, and takes some money off the bill.'},
p_pink:{a:L('เสียดายจังเลยครับ','sǐa-daai jang loei khráb','What a shame.'),ga:'sǐa-daai',na:'p_leak.b',v:L('ขอโทษค่ะ ซักให้ใหม่ไหมคะ','kǒh-tôhd khâ. ság hâi mài mái khá?','I’m sorry. Shall I wash it again?'),b:L('ไม่เป็นไรครับ ผมชอบสีนี้','mâi-bpen-rai khráb. phǒm chôhb sěe née','Never mind. I like this colour.'),gb:'chôhb',nb:'truck.a',p:'mai',
 end:'It was a red sock, from your own pile. Auntie Dtǐm is touched that you aren’t cross, and says pink suits you.'},
p_card:{a:L('เมื่อกี้ครับ ตู้เอทีเอ็มกินบัตรผม','mûea-gêe khráb. dtûu-ay-tee-em gin bàd phǒm','Just now. The cash machine has swallowed my card.'),ga:'bàd',na:'back.a',v:L('จะถอนเงินเท่าไหร่คะ','jà tǒhn-ngoen tâo-rài khá?','How much would you like to withdraw?'),b:L('จะถอนเงินห้าพันครับ','jà tǒhn-ngoen hâa pan khráb','I’d like to withdraw five thousand.'),gb:'hâa',nb:'p_hair.b',p:'ja',
 end:'You show your passport and get your cash at the counter. Somebody will open the machine this afternoon and rescue your card.'},
p_chair:{a:L('ไม่เป็นไร เจ็บไหม','mâi-bpen-rai. jèb mái?','Never mind. Are you hurt?'),ga:'jèb',na:'p_train.b',v:L('ไม่เจ็บ แต่ต้องซื้อใหม่นะ','mâi jèb, dtàe dtông súe mài ná','I’m fine, but you’ll have to buy a new one.'),b:L('ไปซื้อด้วยกันไหม','bpai súe dûay-gan mái?','Shall we go and buy one together?'),gb:'súe',nb:'p_med.a',p:'maiq',
 end:'Dtây laughs and says yes. You’ll look for some chairs together, and everyone else can sit on the floor.'},
hbed:{a:L('ผมเป็นไข้ครับ','phǒm bpen-kâi khráb','I’ve got a fever.'),ga:'bpen-kâi',na:'mall.a',v:L('กินข้าวหรือยังลูก','gin kâaw rǔe yang lûug?','Have you eaten yet, dear?'),b:L('ยังไม่ได้กินครับ','yang mâi dâai gin khráb','No, not yet.'),gb:'gin',nb:'p_train.a',p:'mai',
 end:'Auntie Jíab won’t hear of it. She’s bringing you some rice porridge, and you’re to stay in bed.'},
p_med:{a:L('ไม่มีใครครับ ผมไอ','mâi mee krai khráb. phǒm ai','Nobody. I’ve got a cough.'),ga:'ai',na:'p_chair.b',v:L('อ๋อ เอายาแก้ไอนะคะ','ǒh, ao yaa-gâe-ai ná khá','Oh, you’ll want cough medicine.'),b:L('กินตอนไหนครับ','gin dtohn nǎi khráb?','When do I take it?'),gb:'gin',nb:'p_visa.b',p:'mai',
 end:'After meals, she says. She changes the medicine, and you both laugh about the mix-up.'},
p_rash:{a:L('คันมากครับ','kan mâag khráb','Yes, very itchy.'),ga:'kan',na:'p_card.b',v:L('กินอะไรมาคะ','gin à-rai maa khá?','What have you eaten?'),b:L('กินกุ้งแห้งครับ','gin gûng-hâeng khráb','I ate some dried shrimp.'),gb:'gûng-hâeng',nb:'p_parcel.b',p:'maiq',
 end:'You’re allergic to it. With some tablets and rest you’ll be well in time for the party. Somebody has to tell Auntie Jíab, though.'},
kwaai:{a:L('ไม่เป็นไรครับลุง แต่รั้วพัง','mâi-bpen-rai khráb lung, dtàe rúa pang','Never mind, Uncle, but the fence is broken.'),ga:'rúa',na:'p_card.b',v:L('เดี๋ยวลุงซ่อมให้','dǐaw lung sôhm hâi','I’ll repair it for you.'),b:L('ลุงมีน้ำใจมากครับ','lung mee náam-jai mâag khráb','That’s very kind of you, Uncle.'),gb:'náam-jai',nb:'p_leak.b',p:'mai',
 end:'Uncle Daeng fetches his tools. The fence will be mended, and you’re still good neighbours.'},
mango:{a:L('มีครับ ลูกนี้สุกแล้ว','mee khráb. lûug née sùg láew','Yes. This one is ripe.'),ga:'sùg',na:'p_visa.a',v:L('เอาสามลูก ใส่อะไรดี','ao sǎam lûug. sài à-rai dee?','I’ll take three. What can I put them in?'),b:L('ใส่ตะกร้าครับ','sài dtà-grâa khráb','Put them in a basket.'),gb:'dtà-grâa',nb:'hbed.a',p:'count',
 end:'Auntie Nói gives each mango a gentle squeeze, and goes off happy with all three.'},
shop:{a:L('เอาพริกกับมะนาวครับ','ao príg gàb má-naao khráb','Chillies and limes, please.'),ga:'má-naao',na:'p_rash.a',v:L('เอาผักชีด้วยไหม','ao pàg-chee dûay mái?','Would you like some coriander too?'),b:L('เอาครับ แถมได้ไหม','ao khráb. tǎem dâai mái?','Yes. Could you throw it in for free?'),gb:'tǎem',nb:'p_leak.b',p:'daimai',
 end:'Jéh Mài laughs, calls you a good bargainer, and drops a bunch of coriander into your bag for nothing.'},
soup:{a:L('เติมน้ำปลาอีกหน่อย','dtoem nám-bplaa ìig nòi','Add a bit more fish sauce.'),ga:'nám-bplaa',na:'p_parcel.b',v:L('ตอนนี้เป็นยังไงบ้าง','dtohn-née bpen yang-ngai bâang?','How is it now?'),b:L('กลมกล่อมมากครับ','glom-glòhm mâag khráb','It’s beautifully balanced.'),gb:'glom-glòhm',nb:'p_card.a',p:'maiq',
 end:'Pêe Níd tastes it again and closes her eyes. The soup is saved.'},
truck:{a:L('เมื่อวานครับ รถสตาร์ทไม่ติด','mûea-waan khráb. ród sà-dtáad mâi dtìd','Yesterday. It won’t start.'),ga:'mûea-waan',na:'shop.a',v:L('แบตหมดแล้ว ต้องเปลี่ยน','bàed mòd láew, dtông bplìan','The battery’s dead. It needs changing.'),b:L('เปลี่ยนแบตเท่าไหร่ครับ','bplìan bàed tâo-rài khráb?','How much is it to change the battery?'),gb:'tâo-rài',nb:'p_rash.b',p:'mai',
 end:'About fifteen hundred baht. He’ll check the tyre and the oil as well, and ring you when it’s ready.'},
back:{a:L('ลุงหลังเคล็ดครับ','lung lǎng kléd khráb','Uncle has strained his back.'),ga:'lǎng',na:'p_visa.b',v:L('ต้องพักผ่อนสามวันค่ะ','dtông pág-pòhn sǎam wan khâ','He needs to rest for three days.'),b:L('ต้องกินยาไหมครับ','dtông gin yaa mái khráb?','Does he need to take any medicine?'),gb:'yaa',nb:'p_train.a',p:'maiq',
 end:'One pill after each meal, she says, and no lifting. Uncle Daeng nods, very carefully.'},
plan:{a:L('แขวนหน้าเวทีครับ','kwǎen nâa way-tee khráb','Hang them in front of the stage.'),ga:'way-tee',na:'p_med.a',v:L('กลองกับขบวน อะไรก่อนดี','glohng gàb kà-buan, à-rai gòhn dee?','The drums or the procession: which should be first?'),b:L('กลองก่อนดีไหมครับ','glohng gòhn dee mái khráb?','Shall we have the drums first?'),gb:'glohng',nb:'mall.b',p:'maiq',
 end:'Grandma thinks about it, then nods. Lanterns in front of the stage, drums first, and the procession after them.'},
storm:{a:L('เก็บเกี่ยวข้าวก่อนครับ','gèb-gìaw kâaw gòhn khráb','Let’s harvest the rice first.'),ga:'kâaw',na:'p_hair.b',v:L('ถ้าน้ำท่วมล่ะ','tâa náam tûam lâ?','And if it floods?'),b:L('ผมจะมาช่วยลุงครับ','phǒm jà maa chûay lung khráb','I’ll come and help you, Uncle.'),gb:'chûay',nb:'shop.a',p:'ja',
 end:'You bring the rice in together and stack the sandbags. The first drops fall as you finish.'},
fair:{a:L('ควายกินผักผมหมดเลยครับ','kwaai gin pàg phǒm mòd loei khráb','The buffalo ate all my vegetables.'),ga:'kwaai',na:'p_train.b',v:L('แล้วใครช่วยบ้าง','láew krai chûay bâang?','And who helped?'),b:L('ทุกคนมีน้ำใจมากครับ','túg khon mee náam-jai mâag khráb','Everyone was very kind.'),gb:'náam-jai',nb:'p_leak.a',
 end:'Grandma wants to hear all of it: the soup, the truck, Uncle’s back and the storm. She says she’s proud of you.'},
p_visa:{a:L('ขอถ่ายรูปใหม่ได้ไหมครับ','kǒh tàai rûub mài dâai mái khráb?','Could I have a new photo taken?'),ga:'rûub',na:'p_rash.b',v:L('ได้ครับ เขียนที่อยู่ตรงนี้ด้วย','dâai khráb. kǐan têe-yùu dtrong-née dûay','You can. Write your address here too.'),b:L('ขอปากกาหน่อยครับ','kǒh bpàag-gaa nòi khráb','Could I have a pen, please?'),gb:'bpàag-gaa',nb:'p_chair.b',p:'koh',
 end:'New photo, photocopy, address, stamp. It’s done with a minute to spare. He says your address sounds familiar, but not why.'},
p_hair:{a:L('สั้นไปหน่อยครับ','sân bpai nòi khráb','It’s a bit short.'),ga:'sân',na:'p_card.b',v:L('ใส่หมวกไหมคะ','sài mùag mái khá?','How about wearing a hat?'),b:L('ขอดูกระจกหน่อยครับ','kǒh duu grà-jòg nòi khráb','Could I have a look in the mirror?'),gb:'grà-jòg',nb:'back.a',p:'koh',
 end:'The hat helps. Pêe Nóg admits the soap opera got the better of her, and won’t let you pay.'},
mall:{a:L('ขอลองตัวนี้ได้ไหมครับ','kǒh lohng dtua née dâai mái khráb?','Could I try this one on?'),ga:'lohng',na:'truck.a',v:L('ใส่ไซซ์อะไรคะ','sài sái à-rai khá?','What size do you take?'),b:L('ไซซ์ใหญ่ครับ','sái yài khráb','Large.'),gb:'yài',nb:'p_med.b',p:'daimai',
 end:'The large one fits. Mín says you can bring it back within seven days, as long as you keep the receipt.'},
p_short:{a:L('ต้มยำครับ มีมะนาวไหม','dtôm-yam khráb. mee má-naao mái?','Tom yam. Have you got any limes?'),ga:'má-naao',na:'back.a',v:L('หมดแล้วค่ะ ไปตลาดไหมคะ','mòd láew khâ. bpai dtà-làad mái khá?','They’ve sold out. How about the market?'),b:L('ได้ครับ ตลาดอยู่ไหน','dâai khráb. dtà-làad yùu nǎi?','All right. Where is the market?'),gb:'nǎi',nb:'mall.b',p:'yuunai',
 end:'Fǒn draws you a map on the back of a receipt. Jéh Mài at the market will have limes, and garlic too.'},
p_burnt:{a:L('สั่งอาหารดีกว่า','sàng aa-hǎan dee gwàa','Let’s order some food instead.'),ga:'aa-hǎan',na:'p_leak.a',v:L('แขกจะมาแล้วนะ','kàeg jà maa láew ná','The guests are nearly here, you know.'),b:L('งั้นผมจะทอดไข่','ngán phǒm jà tôhd kài','Then I’ll fry some eggs.'),gb:'kài',nb:'p_parcel.a',p:'ja',
 end:'Bee orders the food while you fry the eggs. The rice cooker goes outside to cool down.'},
p_noise:{a:L('ขอโทษครับ เสียงดังไหม','kǒh-tôhd khráb. sǐang-dang mái?','I’m sorry. Is it too loud?'),ga:'sǐang-dang',na:'mango.b',v:L('นี่พัสดุของคุณใช่ไหมครับ','nêe pád-sà-dù kǒhng khun châi mái khráb?','This is your parcel, isn’t it?'),b:L('ใช่ครับ เชิญเข้ามาครับ','châi khráb. choen kâo maa khráb','Yes, it is. Please come in.'),gb:'choen',nb:'truck.b',p:'maiq',
 end:'It’s your lantern. And Khun Wí-chai, he admits very quietly, is Khun Mǔu. You give him his own parcel, and he comes in for the party.'},
p_toast:{a:L('น้ำท่วมห้องน้ำ แล้วข้าวก็ไหม้','náam tûam hôhng-náam, láew kâaw gôh mâi','The bathroom flooded, and then the rice burnt.'),ga:'kâaw',na:'p_parcel.b',v:L('แล้วใครช่วยบ้าง','láew krai chûay bâang?','And who helped?'),b:L('ทุกคนช่วยผม ขอบคุณครับ','túg khon chûay phǒm. kòhb-khun khráb','Everyone helped me. Thank you.'),gb:'chûay',nb:'p_visa.b',
 end:'Everyone laughs, then everyone claps. Dtây asks them all to raise a glass to you.'}};
// CONTENT ONLY. The conversations as speaking level 1 has them (src/52-easy-chats.js). Levels 2 and up use data/easy.js and data/easy_more.js, or talk freely.
// The rule: the other person asks an either-or or a yes-or-no question, and there are two answers. Only one is true of you, and "you" says which. The answers are shown in Thai only, so it takes Thai to choose.
// Nothing here is asked for before it has been taught: every word in both answers is in "learn", or in the learn of an earlier part of the same story. tests/first-steps.js checks that, and how long the answers are.
// id|step|learn|extra. step: 1 one-word answers, 2 up to two words, 3 up to three, 4 a short sentence (up to five). learn: word ids, taught just before if you haven't met them, four at most that are new.
//   extra: words that aren't in the word lists, taught at the same time but never reviewed: Thai=romanised=English, with ; between them
// ?|what they ask first, + the true answer, - the other one. Then the same again. ! what happens if you say the other one. you and end, where given, stand in for the usual ones.
{const rows=t=>{const o={};let c;for(const r of t.trim().split('\n')){const [a,...x]=r.split('|');if(a.length===1&&'?+-'.includes(a)){const l=L(...x);if(a==='?')c.t.push({q:l});else c.t.at(-1)[a==='+'?'yes':'no']=l}else if(a==='!')c.t.at(-1).slip=x.join('|');else if(a==='you'||a==='end')c[a]=x.join('|');else{c=o[a]={step:+x[0],learn:x[1].split(' '),extra:(x[2]||'').split(';').filter(Boolean).map(w=>L(...w.split('='))),t:[]}}}
 // "mâi" is taught with the first answer that needs it
 for(const id in o)if(o[id].t.some(t=>/(^| )mâi (?!láew)/.test(t.yes.rom+' | '+t.no.rom)))o[id].learn.unshift('mai');return o};
MORE.begin=rows(`
p_key|1|gunjae c_dai|แปด=bpàed=eight;สิบ=sìb=ten
you|You’re down in the office now. Khun Naen is filling in a form for a spare key. The one you have doesn’t work, and your flat is on floor 8.
?|กุญแจใช้ได้ไหมคะ|gun-jae chái dâai mái khá?|Does the key work?
+|ไม่ได้ครับ|mâi dâai khráb|No, it doesn’t.
-|ได้ครับ|dâai khráb|Yes, it does.
!|She closes the form. You open your hand, and show her half a key.
?|ชั้นแปดหรือชั้นสิบคะ|chán bpàed rǔe chán sìb khá?|Floor eight or floor ten?
+|แปดครับ|bpàed khráb|Eight.
-|สิบครับ|sìb khráb|Ten.
!|She takes you up to floor 10. A family is having dinner. They’re very nice about it.
p_parcel|1|c_yesright pasadu
you|The rider has rung back. The label says Khun Mǔu, and that isn’t you.
?|พัสดุของพี่ใช่ไหมครับ|pád-sà-dù kǒhng pêe châi mái khráb?|This parcel is yours, isn’t it?
+|ไม่ใช่ครับ|mâi châi khráb|No, it isn’t.
-|ใช่ครับ|châi khráb|Yes, it is.
!|He’s delighted. “Then there’s no problem,” he says. There is still a problem.
?|ของคุณหมูใช่ไหมครับ|kǒhng khun Mǔu châi mái khráb?|It’s Khun Mǔu’s, isn’t it?
+|ใช่ครับ|châi khráb|Yes, it is.
-|ไม่ใช่ครับ|mâi châi khráb|No, it isn’t.
!|He asks who it’s for, then. You read him the label, and he says “Khun Mǔu” very slowly.
p_train|1|bpai mee c_money bad
you|The gate still won’t let you out. You want to go to Siam, and there’s no money left on your card.
?|ไปสยามไหมครับ|bpai sà-yǎam mái khráb?|Are you going to Siam?
+|ไปครับ|bpai khráb|Yes, I am.
-|ไม่ไปครับ|mâi bpai khráb|No, I’m not.
!|He points at the way out, and looks at the shut gate, and then at you.
?|ในบัตรมีเงินไหมครับ|nai bàd mee ngoen mái khráb?|Is there money on the card?
+|ไม่มีครับ|mâi mee khráb|No, there isn’t.
-|มีครับ|mee khráb|Yes, there is.
!|He asks you to try the gate again. It hums at you both.
p_leak|2|naam maag bpoed bpid
you|The shower is still running, and there’s more water than before. Châang Èg is under the basin, looking for its tap, and can’t see the floor from there.
?|น้ำมากไหมครับ|náam mâag mái khráb?|Is there a lot of water?
+|มากครับ|mâag khráb|Yes, a lot.
-|ไม่มากครับ|mâi mâag khráb|No, not much.
!|He says that’s good. Then his toolbox floats past.
?|ให้เปิดหรือปิดน้ำครับ|hâi bpòed rǔe bpìd náam khráb?|Shall I turn the water on or off?
+|ปิดน้ำครับ|bpìd náam khráb|Turn it off, please.
-|เปิดน้ำครับ|bpòed náam khráb|Turn it on, please.
!|The water gets louder. He says he thinks that was the wrong way.
p_pink|2|c_maibpenrai c_sorry c_chohb
you|Bpâa Dtǐm can’t stop saying sorry about your shirt. You aren’t cross. You like the new colour a lot.
?|เสื้อเป็นสีชมพูไปแล้ว ขอโทษนะคะ|sûea bpen sěe-chom-puu bpai láew. kǒh-tôhd ná khá|Your shirt has gone pink. I’m sorry.
+|ไม่เป็นไรครับ|mâi-bpen-rai khráb|Never mind.
-|ขอโทษครับ|kǒh-tôhd khráb|I’m sorry.
!|Now she’s sorry that you’re sorry.
?|ชอบสีชมพูไหมคะ|chôhb sěe-chom-puu mái khá?|Do you like pink?
+|ชอบมากครับ|chôhb mâag khráb|Yes, I like it a lot.
-|ไม่ชอบครับ|mâi chôhb khráb|No, I don’t.
!|She takes the shirt back to the machine, very slowly, hoping you’ll change your mind.
p_card|2|c_today c_yesterday c_ao ngoensod
you|Khun Pim has a form to fill in, so she asks you again. The machine kept your card this morning, and you need some cash.
?|บัตรหายวันนี้หรือเมื่อวานคะ|bàd hǎai wan-née rǔe mûea-waan khá?|Did you lose the card today or yesterday?
+|วันนี้ครับ|wan-née khráb|Today.
-|เมื่อวานครับ|mûea-waan khráb|Yesterday.
!|She finds yesterday’s form. It’s green. This one has to be pink.
?|เอาเงินสดไหมคะ|ao ngoen-sòd mái khá?|Would you like some cash?
+|เอาเงินสดครับ|ao ngoen-sòd khráb|Yes, some cash, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
!|She puts the notes away again. You watch them go.
p_chair|2|gaoii c_old_thing c_new sue
you|The borrowed chairs have gone back. Dtây still feels bad about yours. It was an old chair, and you’d be glad to go and buy another.
?|เก้าอี้เก่าหรือใหม่|gâo-êe gào rǔe mài?|Was that chair old or new?
+|เก่าครับ|gào khráb|Old.
-|ใหม่ครับ|mài khráb|New.
!|Dtây goes white, and asks how much it cost.
?|ไปซื้อเก้าอี้ไหม|bpai súe gâo-êe mái?|Shall we go and buy a chair?
+|ไปซื้อครับ|bpai súe khráb|Yes, let’s go and buy one.
-|ไม่ซื้อครับ|mâi súe khráb|No, I’m not buying one.
!|Dtây looks round the room, and sits down on the floor again.
end|Dtây laughs, and promises to sit down more gently next time. You’ll look for some chairs together, and everyone else can sit on the floor.
hbed|2|c_ill c_yang c_eat c_laewalready c_dai
you|You’re ill in bed, and haven’t eaten a thing. Auntie Jíab is on her way over, but she rings again to check.
?|ป่วยเหรอลูก|bpùay rǒe lûug?|Are you ill, dear?
+|ป่วยครับ|bpùay khráb|Yes, I’m ill.
-|ไม่ได้ป่วยครับ|mâi dâai bpùay khráb|No, I’m not ill.
!|She says you sound ill for somebody who isn’t.
?|กินข้าวหรือยังลูก|gin kâaw rǔe yang lûug?|Have you eaten yet, dear?
+|ยังครับ|yang khráb|Not yet.
-|กินแล้วครับ|gin láew khráb|Yes, I’ve eaten.
!|She puts half of it back in the pan. Your stomach makes a noise.
p_med|2|aicough c_ache c_belly c_medicine
you|Khun Aem wants to be quite sure this time. You have a cough, and you haven’t taken any of the medicine you took home.
?|ไอหรือปวดท้องคะ|ai rǔe bpùad tóhng khá?|Is it a cough or a stomach ache?
+|ไอครับ|ai khráb|A cough.
-|ปวดท้องครับ|bpùad tóhng khráb|A stomach ache.
!|She reaches for the box you’ve just brought back.
?|กินยาหรือยังคะ|gin yaa rǔe yang khá?|Have you taken the medicine yet?
+|ยังครับ|yang khráb|Not yet.
-|กินแล้วครับ|gin láew khráb|Yes, I have.
!|She looks at the box. It’s still sealed.
end|After meals, she says. She changes the medicine for one that’s right for a cough, and you both laugh about the mix-up.
p_rash|2|kai c_eat maag|คัน=kan=itchy;กุ้ง=gûng=prawn, shrimp
you|Doctor Ploi reads her notes back to you, to check. You’re very itchy, and there was shrimp in the porridge.
?|คันไหมคะ|kan mái khá?|Are you itchy?
+|คันมากครับ|kan mâag khráb|Yes, very itchy.
-|ไม่คันครับ|mâi kan khráb|No, I’m not itchy.
!|She looks at your hand, which is scratching your other hand.
?|ในข้าวต้มมีไข่หรือมีกุ้งคะ|nai kâaw-dtôm mee kài rǔe mee gûng khá?|Was there egg or shrimp in the porridge?
+|มีกุ้งครับ|mee gûng khráb|There was shrimp.
-|มีไข่ครับ|mee kài khráb|There was egg.
!|There was, but it isn’t the egg that’s itching. She turns back a page, and looks at the word “shrimp”.
kwaai|3|kwaai rua c_pang c_maibpenrai c_laewalready
you|You’re the farmer whose vegetables were eaten. You don’t mind that so much, but the fence is broken as well.
?|ควายกินผัก ขอโทษนะ|kwaai gin pàg. kǒh-tôhd ná|The buffalo ate your vegetables. Sorry.
+|ไม่เป็นไรครับลุง|mâi-bpen-rai khráb lung|Never mind, Uncle.
-|รั้วไม่พังครับลุง|rúa mâi pang khráb lung|The fence isn’t broken, Uncle.
?|รั้วพังไหม|rúa pang mái?|Is the fence broken?
+|รั้วพังแล้วครับ|rúa pang láew khráb|Yes, the fence is broken.
-|รั้วไม่พังครับ|rúa mâi pang khráb|The fence isn’t broken.
mango|3|sug paeng c_laewalready c_yang|มะม่วง=má-mûang=mango
you|You’re the farmer, with mangoes to sell. They’re ripe, and they aren’t expensive this week.
?|มะม่วงสุกไหม|má-mûang sùg mái?|Are the mangoes ripe?
+|สุกแล้วครับ|sùg láew khráb|Yes, they’re ripe.
-|ยังไม่สุกครับ|yang mâi sùg khráb|They aren’t ripe yet.
?|แพงไหม|paeng mái?|Are they expensive?
+|มะม่วงไม่แพงครับ|má-mûang mâi paeng khráb|The mangoes aren’t expensive.
-|มะม่วงแพงครับ|má-mûang paeng khráb|The mangoes are expensive.
end|Auntie Nói gives a few of them a gentle squeeze, and goes off happy with the three best.
shop|3|prig gratiam manaao c_ao c_duay
you|You’re shopping for the noodle shop. It needs chillies and limes.
?|เอาพริกหรือกระเทียม|ao príg rǔe grà-tiam?|Would you like chillies or garlic?
+|เอาพริกครับ|ao príg khráb|Chillies, please.
-|เอากระเทียมครับ|ao grà-tiam khráb|Garlic, please.
?|เอามะนาวด้วยไหม|ao má-naao dûay mái?|Would you like limes too?
+|เอามะนาวด้วยครับ|ao má-naao dûay khráb|Yes, limes too, please.
-|ไม่เอามะนาวครับ|mâi ao má-naao khráb|No limes, thank you.
end|Jéh Mài picks out the reddest chillies for you, and drops a bunch of coriander into your bag for nothing.
soup|3|c_salty c_putin c_iig c_poh maag c_laewalready
you|You’re a friend tasting the broth. It isn’t salty enough, so it needs more fish sauce.
?|ชิมหน่อย เค็มไหม|chim nòi. kem mái?|Have a taste. Is it salty?
+|ไม่เค็มครับ|mâi kem khráb|No, it isn’t salty.
-|เค็มมากครับ|kem mâag khráb|Yes, very salty.
?|ใส่น้ำปลาอีกไหม|sài nám-bplaa ìig mái?|Shall I put in more fish sauce?
+|ใส่อีกครับ|sài ìig khráb|Yes, put in some more.
-|พอแล้วครับ|poh láew khráb|That’s enough.
truck|3|sia c_change c_today c_yesterday baed
you|You’re explaining what happened to the noodle shop’s pickup. It broke down yesterday, and you want the battery changed.
?|รถเสียวันนี้หรือเมื่อวานครับ|ród sǐa wan-née rǔe mûea-waan khráb?|Did it break down today or yesterday?
+|เสียเมื่อวานครับ|sǐa mûea-waan khráb|It broke down yesterday.
-|เสียวันนี้ครับ|sǐa wan-née khráb|It broke down today.
?|เปลี่ยนแบตไหมครับ|bplìan bàed mái khráb?|Shall I change the battery?
+|เปลี่ยนแบตครับ|bplìan bàed khráb|Yes, change the battery, please.
-|ไม่เปลี่ยนครับ|mâi bplìan khráb|No, don’t change it.
end|About fifteen hundred baht. He’ll check the tyre and the oil as well, and ring you when it’s ready.
back|3|c_ache c_leg c_lift c_heavy c_dai|หลัง=lǎng=back (of the body)
you|You’re speaking for Uncle Daeng, who is too sore to talk. His back hurts, because he lifted something heavy.
?|ลุงปวดหลังหรือปวดขาคะ|lung bpùad lǎng rǔe bpùad kǎa khá?|Is it his back that hurts, or his leg?
+|ปวดหลังครับ|bpùad lǎng khráb|His back hurts.
-|ปวดขาครับ|bpùad kǎa khráb|His leg hurts.
?|ลุงไปยกของหนักมาไหมคะ|lung bpai yóg kǒhng nàg maa mái khá?|Did he lift something heavy?
+|ยกของหนักครับ|yóg kǒhng nàg khráb|Yes, he lifted something heavy.
-|ไม่ได้ยกครับ|mâi dâai yóg khráb|No, he didn’t lift anything.
plan|3|waytee c_facefront c_behind dee
you|You’re helping Grandma set up the temple fair. The lanterns look best in front of the stage, and starting with the drums is a good idea.
?|โคมไฟหน้าเวทีหรือหลังเวทีลูก|kohm-fai nâa way-tee rǔe lǎng way-tee lûug?|Lanterns in front of the stage, or behind it?
+|หน้าเวทีครับยาย|nâa way-tee khráb yaai|In front of the stage, Grandma.
-|หลังเวทีครับยาย|lǎng way-tee khráb yaai|Behind the stage, Grandma.
?|กลองก่อนดีไหม|glohng gòhn dee mái?|Drums first: is that a good idea?
+|ดีครับยาย|dee khráb yaai|Yes, that’s good, Grandma.
-|ไม่ดีครับยาย|mâi dee khráb yaai|No, that’s not good, Grandma.
storm|3|fon c_fall c_chuay c_dai c_laewalready c_yang
you|You’re the farmer next door. The first rain is falling, and you have time to help.
?|ฝนตกหรือยัง|fǒn dtòg rǔe yang?|Has the rain started yet?
+|ฝนตกแล้วครับลุง|fǒn dtòg láew khráb lung|Yes, it’s raining, Uncle.
-|ฝนยังไม่ตกครับลุง|fǒn yang mâi dtòg khráb lung|It isn’t raining yet, Uncle.
?|ช่วยลุงได้ไหม|chûay lung dâai mái?|Can you help me?
+|ช่วยได้ครับลุง|chûay dâai khráb lung|Yes, I can help, Uncle.
-|ช่วยไม่ได้ครับลุง|chûay mâi dâai khráb lung|I can’t help, Uncle.
end|You bring the rice in together and stack the sandbags. The heavy rain comes just as you finish.
fair|3|c_fun c_tug c_person c_chuay maag mee
you|You’re telling Grandma about the fair and the busy days before it. It’s great fun, and everyone helped.
?|งานสนุกไหมลูก|ngaan sà-nùg mái lûug?|Is the fair fun, dear?
+|สนุกมากครับยาย|sà-nùg mâag khráb yaai|It’s great fun, Grandma.
-|ไม่สนุกครับยาย|mâi sà-nùg khráb yaai|It isn’t fun, Grandma.
?|ใครช่วยลูก|krai chûay lûug?|Who helped, dear?
+|ทุกคนช่วยครับ|túg khon chûay khráb|Everyone helped.
-|ไม่มีครับ|mâi mee khráb|Nobody did.
p_visa|4|c_askfor c_takephoto c_new bpaaggaa mee
you|Your visa runs out today, and something is wrong with nearly every page. You don’t have another photo, and your pen has run dry.
?|รูปใช้ไม่ได้ มีรูปใหม่ไหมครับ|rûub chái mâi dâai. mee rûub mài mái khráb?|I can’t use this photo. Do you have a new one?
+|ไม่มีครับ ขอถ่ายรูปใหม่ครับ|mâi mee khráb. kǒh tàai-rûub mài khráb|No. Could I have a new photo taken, please?
-|มีครับ รูปใหม่ครับ|mee khráb. rûub mài khráb|Yes. Here’s a new photo.
?|เขียนที่อยู่ตรงนี้ด้วยครับ|kǐan têe-yùu dtrong-née dûay khráb|Write your address here too, please.
+|ขอปากกาครับ|kǒh bpàag-gaa khráb|Could I have a pen, please?
-|ขอน้ำครับ|kǒh náam khráb|Could I have some water, please?
p_hair|4|san muag c_putin c_goen c_pretty
you|You asked for a trim. Your fringe is now one centimetre long, which is too short, and you’ll happily wear a hat.
?|ผมสั้นเกินไปไหมคะ|phǒm sân goen bpai mái khá?|Is your hair too short?
+|สั้นเกินไปครับ|sân goen bpai khráb|Yes, it’s too short.
-|สวยมากครับ|sǔay mâag khráb|No, it’s lovely.
?|ใส่หมวกดีไหมคะ|sài mùag dee mái khá?|How about wearing a hat?
+|ดีครับ ใส่หมวกครับ|dee khráb. sài mùag khráb|Good idea. I’ll wear a hat.
-|ไม่ดีครับ ไม่ใส่หมวกครับ|mâi dee khráb. mâi sài mùag khráb|No. I won’t wear a hat.
mall|4|c_white c_big c_chohb c_ao|สี=sěe=colour;ตัว=dtua=(counts clothes) one
you|You’re a customer looking for a shirt. White is your colour, and you take a large.
?|ชอบสีขาวไหมคะ|chôhb sěe kǎaw mái khá?|Do you like white?
+|ชอบสีขาวครับ|chôhb sěe kǎaw khráb|Yes, I like white.
-|ไม่ชอบสีขาวครับ|mâi chôhb sěe kǎaw khráb|No, I don’t like white.
?|เอาตัวใหญ่ไหมคะ|ao dtua yài mái khá?|Would you like a large one?
+|เอาตัวใหญ่ครับ|ao dtua yài khráb|Yes, a large one, please.
-|ไม่เอาตัวใหญ่ครับ|mâi ao dtua yài khráb|No, not a large one.
p_short|4|c_lookfor c_where c_yuu dtalaad manaao prig
you|It’s the morning of the party, and the shelves you need are empty. You’re looking for limes, and you’d go anywhere to find them.
?|หามะนาวหรือหาพริกคะ|hǎa má-naao rǔe hǎa príg khá?|Are you looking for limes or chillies?
+|หามะนาวครับ|hǎa má-naao khráb|I’m looking for limes.
-|หาพริกครับ|hǎa príg khráb|I’m looking for chillies.
?|หมดแล้วค่ะ ไปตลาดไหมคะ|mòd láew khâ. bpai dtà-làad mái khá?|They’ve sold out. How about the market?
+|ตลาดอยู่ที่ไหนครับ|dtà-làad yùu têe-nǎi khráb?|Where is the market?
-|ไม่ไปตลาดครับ|mâi bpai dtà-làad khráb|I’m not going to the market.
p_burnt|4|sang c_food tohd kai c_duay mee
you|The guests come in an hour, and the rice is black. There’s time to order some food, and there are eggs to fry.
?|ข้าวไหม้แล้ว สั่งอาหารไหม|kâaw mâi láew. sàng aa-hǎan mái?|The rice is burnt. Shall we order some food?
+|ดีครับ สั่งอาหารครับ|dee khráb. sàng aa-hǎan khráb|Good idea. Let’s order some food.
-|ไม่ครับ ไม่สั่งครับ|mâi khráb. mâi sàng khráb|No. Let’s not order any.
?|ทอดไข่ด้วยไหม|tôhd kài dûay mái?|Shall we fry some eggs too?
+|มีไข่ครับ ทอดไข่ด้วยครับ|mee kài khráb. tôhd kài dûay khráb|There are eggs. Let’s fry some too.
-|ไม่มีไข่ครับ|mâi mee kài khráb|There aren’t any eggs.
p_noise|4|c_enter maa c_yesright pasadu mee|เชิญ=choen=please do (inviting);ปาร์ตี้=bpaa-dtêe=party
you|There’s a man in pyjamas at your door, holding a large box. It’s your parcel. He has heard the party, and he’s welcome to come in.
?|พัสดุของคุณใช่ไหมครับ|pád-sà-dù kǒhng khun châi mái khráb?|This is your parcel, isn’t it?
+|ใช่ครับ พัสดุของผมครับ|châi khráb. pád-sà-dù kǒhng phǒm khráb|Yes, it’s my parcel.
-|ไม่ใช่พัสดุของผมครับ|mâi châi pád-sà-dù kǒhng phǒm khráb|It isn’t my parcel.
?|มีปาร์ตี้เหรอครับ|mee bpaa-dtêe rǒe khráb?|Is there a party?
+|มีครับ เชิญเข้ามาครับ|mee khráb. choen kâo maa khráb|Yes. Please come in.
-|ไม่มีปาร์ตี้ครับ|mâi mee bpaa-dtêe khráb|There’s no party.
p_toast|4|c_home c_new c_tug c_person c_chuay mee
you|The room has gone quiet, and everyone is looking at you. Your new home is a very good one, and everyone helped you.
?|บ้านใหม่ดีไหม|bâan mài dee mái?|Is it good, your new home?
+|บ้านใหม่ดีมากครับ|bâan mài dee mâag khráb|My new home is very good.
-|บ้านใหม่ไม่ดีครับ|bâan mài mâi dee khráb|My new home isn’t good.
?|ใครช่วย|krai chûay?|Who helped you?
+|ทุกคนช่วยครับ ขอบคุณครับ|túg khon chûay khráb. kòhb-khun khráb|Everyone helped. Thank you.
-|ไม่มีครับ|mâi mee khráb|Nobody did.
bts|1|c_yesright mee bad
you|You’re a passenger who wants to get to the river. You have a train card.
?|ไปแม่น้ำใช่ไหมครับ|bpai mâe-náam châi mái khráb?|You’re going to the river, aren’t you?
+|ใช่ครับ|châi khráb|Yes, I am.
-|ไม่ใช่ครับ|mâi châi khráb|No, I’m not.
?|มีบัตรไหมครับ|mee bàd mái khráb?|Do you have a card?
+|มีครับ|mee khráb|Yes, I do.
-|ไม่มีครับ|mâi mee khráb|No, I don’t.
super|1|c_receive tung ngoensod bad
you|You’re at the till with a full basket. You’ve brought your own bag, and you’re paying in cash.
?|รับถุงไหมคะ|ráb tǔng mái khá?|Would you like a bag?
+|ไม่รับครับ|mâi ráb khráb|No, thank you.
-|รับครับ|ráb khráb|Yes, please.
?|เงินสดหรือบัตรคะ|ngoen-sòd rǔe bàd khá?|Cash or card?
+|เงินสดครับ|ngoen-sòd khráb|Cash.
-|บัตรครับ|bàd khráb|Card.
end|She spots that your milk is out of date, and swaps it for a fresh one. The receipt goes into your cloth bag.
salon|1|c_cut san
you|You’re in the chair for a haircut. You don’t want it short.
?|ตัดผมไหมคะ|dtàd phǒm mái khá?|Would you like a haircut?
+|ตัดครับ|dtàd khráb|Yes, please.
-|ไม่ตัดครับ|mâi dtàd khráb|No, thank you.
?|ตัดสั้นไหมคะ|dtàd sân mái khá?|Shall I cut it short?
+|ไม่สั้นครับ|mâi sân khráb|Not short.
-|สั้นครับ|sân khráb|Yes, short.
end|Pêe Nóg sighs, but she listens. She takes off just the ends, and in the mirror you still look like you.
cafe|1|c_hot c_coolevening glabbaan|ที่นี่=têe-nêe=here
you|You’re a customer. You’d like an iced coffee to take away.
?|กาแฟร้อนหรือเย็นครับ|gaa-fae róhn rǔe yen khráb?|Hot coffee or iced?
+|เย็นครับ|yen khráb|Iced, please.
-|ร้อนครับ|róhn khráb|Hot, please.
?|กินที่นี่หรือกลับบ้านครับ|gin têe-nêe rǔe glàb-bâan khráb?|To have here, or to take away?
+|กลับบ้านครับ|glàb-bâan khráb|To take away.
-|ที่นี่ครับ|têe-nêe khráb|Here.
end|Your coffee is just right, and he talks you into a slice of coconut cake to go with it.
food|2|c_person c_pedhot|สอง=sǒng=two;สี่=sèe=four
you|You’re eating out with three friends, so there are four of you. Nobody wants anything spicy.
?|สองคนหรือสี่คนคะ|sǒng khon rǔe sèe khon khá?|Two people or four?
+|สี่คนครับ|sèe khon khráb|Four people.
-|สองคนครับ|sǒng khon khráb|Two people.
?|เผ็ดไหมคะ|pèd mái khá?|Spicy?
+|ไม่เผ็ดครับ|mâi pèd khráb|Not spicy.
-|เผ็ดครับ|pèd khráb|Yes, spicy.
end|The food is good, and there isn’t a chilli in sight. Pêe Ôi wraps up what’s left when she brings the bill.
taxi|1|c_yesright c_left c_right
you|You’re the passenger, on your way home to Silom. Your building is on the right.
?|ไปสีลมใช่ไหมครับ|bpai sěe-lom châi mái khráb?|You’re going to Silom, aren’t you?
+|ใช่ครับ|châi khráb|Yes, I am.
-|ไม่ใช่ครับ|mâi châi khráb|No, I’m not.
?|ซ้ายหรือขวาครับ|sáai rǔe kwǎa khráb?|Left or right?
+|ขวาครับ|kwǎa khráb|Right.
-|ซ้ายครับ|sáai khráb|Left.
end|Lung Chai stops on the right, just outside your building, and wishes you good night.
condo|1|ae c_firelight c_today c_yesterday
you|You live on the eighth floor. Your air con broke down yesterday.
?|อะไรเสียคะ แอร์หรือไฟ|à-rai sǐa khá? ae rǔe fai?|What’s broken? The air con or the light?
+|แอร์ครับ|ae khráb|The air con.
-|ไฟครับ|fai khráb|The light.
?|เสียวันนี้หรือเมื่อวานคะ|sǐa wan-née rǔe mûea-waan khá?|Did it break today or yesterday?
+|เมื่อวานครับ|mûea-waan khráb|Yesterday.
-|วันนี้ครับ|wan-née khráb|Today.
end|The technician will come tomorrow morning. There’s a parcel for you as well, and she hands it over.
pharm|2|c_ache c_head c_belly pae
you|You’re a customer with a stomach ache. You aren’t allergic to any medicine.
?|ปวดหัวหรือปวดท้องคะ|bpùad hǔa rǔe bpùad tóhng khá?|A headache or a stomach ache?
+|ปวดท้องครับ|bpùad tóhng khráb|A stomach ache.
-|ปวดหัวครับ|bpùad hǔa khráb|A headache.
?|แพ้ยาไหมคะ|páe yaa mái khá?|Are you allergic to any medicine?
+|ไม่แพ้ครับ|mâi páe khráb|No, I’m not.
-|แพ้ครับ|páe khráb|Yes, I am.
end|She gives you some rehydration salts, to drink little by little through the day. If you aren’t better soon, she says, go and see a doctor.
hospital|1|c_arm c_leg mee bpragan
you|You fell on the BTS stairs and your arm hurts. You do have insurance.
?|เจ็บแขนหรือเจ็บขาคะ|jèb kǎen rǔe jèb kǎa khá?|Does your arm hurt, or your leg?
+|แขนครับ|kǎen khráb|My arm.
-|ขาครับ|kǎa khráb|My leg.
?|มีประกันไหมคะ|mee bprà-gan mái khá?|Do you have insurance?
+|มีครับ|mee khráb|Yes, I do.
-|ไม่มีครับ|mâi mee khráb|No, I don’t.
bank|1|bpoed banchee mee
you|You’re a customer who wants to open an account. You have your passport with you.
?|เปิดบัญชีไหมคะ|bpòed ban-chee mái khá?|Would you like to open an account?
+|เปิดครับ|bpòed khráb|Yes, I would.
-|ไม่เปิดครับ|mâi bpòed khráb|No, I wouldn’t.
?|มีพาสปอร์ตไหมคะ|mee páad-bpòhd mái khá?|Do you have your passport?
+|มีครับ|mee khráb|Yes, I do.
-|ไม่มีครับ|mâi mee khráb|No, I don’t.
gym|1|c_yesright c_ache
you|You’re thinking of joining the gym. It’s your first time here, and your back aches.
?|มาครั้งแรกใช่ไหมครับ|maa kráng râeg châi mái khráb?|It’s your first time, isn’t it?
+|ใช่ครับ|châi khráb|Yes, it is.
-|ไม่ใช่ครับ|mâi châi khráb|No, it isn’t.
?|ปวดหลังไหมครับ|bpùad lǎng mái khráb?|Does your back ache?
+|ปวดครับ|bpùad khráb|Yes, it does.
-|ไม่ปวดครับ|mâi bpùad khráb|No, it doesn’t.
massage|2|c_ache lai c_strong|หลัง=lǎng=back (of the body)
you|You’re a customer with aching shoulders after a long week. The first squeeze is far too hard.
?|ปวดไหล่หรือปวดหลังคะ|bpùad lài rǔe bpùad lǎng khá?|Do your shoulders ache, or your back?
+|ปวดไหล่ครับ|bpùad lài khráb|My shoulders ache.
-|ปวดหลังครับ|bpùad lǎng khráb|My back aches.
?|แรงไหมคะ|raeng mái khá?|Is that hard?
+|แรงครับ|raeng khráb|Yes, it’s hard.
-|ไม่แรงครับ|mâi raeng khráb|No, it isn’t hard.
immig|2|c_yesright sensign c_yang c_laewalready
you|You’re extending your visa, and you’ve brought your documents. You haven’t signed them.
?|ต่อวีซ่าใช่ไหมครับ|dtòh-wee-sâa châi mái khráb?|You’re extending your visa, aren’t you?
+|ใช่ครับ|châi khráb|Yes, I am.
-|ไม่ใช่ครับ|mâi châi khráb|No, I’m not.
?|เซ็นหรือยังครับ|sen rǔe yang khráb?|Have you signed yet?
+|ยังครับ|yang khráb|Not yet.
-|เซ็นแล้วครับ|sen láew khráb|Yes, I’ve signed.
bpui|2|tung c_big c_small paeng
you|You’re the farmer, buying fertiliser. You need a big bag, and you think three hundred baht is expensive.
?|ถุงใหญ่หรือถุงเล็ก|tǔng yài rǔe tǔng lég?|A big bag or a small bag?
+|ถุงใหญ่ครับ|tǔng yài khráb|A big bag.
-|ถุงเล็กครับ|tǔng lég khráb|A small bag.
?|สามร้อย แพงไหม|sǎam rói. paeng mái?|Three hundred. Is that expensive?
+|แพงครับ|paeng khráb|Yes, it’s expensive.
-|ไม่แพงครับ|mâi paeng khráb|No, it isn’t.
end|Two hundred and fifty, then. She throws in a packet of seeds, and says you’re learning.
hbath|1|hohngnaam c_today c_tomorrow|ห้องครัว=hôhng-krua=kitchen
you|You’re at home, and the plumber has just knocked on your door. The bathroom tap drips, and you’d like it mended today.
?|ห้องน้ำหรือห้องครัวครับ|hôhng-náam rǔe hôhng-krua khráb?|The bathroom or the kitchen?
+|ห้องน้ำครับ|hôhng-náam khráb|The bathroom.
-|ห้องครัวครับ|hôhng-krua khráb|The kitchen.
?|ซ่อมวันนี้หรือพรุ่งนี้ครับ|sôhm wan-née rǔe prûng-née khráb?|Shall I mend it today or tomorrow?
+|วันนี้ครับ|wan-née khráb|Today.
-|พรุ่งนี้ครับ|prûng-née khráb|Tomorrow.
end|He turns the water off, whistles for an hour, and turns it on again. No drip.
hkitchen|2|c_hungry c_eat kai pag
you|You’re at home with your friend Bee, and you’re hungry. There are eggs in the fridge, but no vegetables.
?|หิวไหม|hǐu mái?|Are you hungry?
+|หิวครับ|hǐu khráb|Yes, I’m hungry.
-|ไม่หิวครับ|mâi hǐu khráb|No, I’m not hungry.
?|กินไข่หรือกินผัก|gin kài rǔe gin pàg?|Shall we have eggs or vegetables?
+|กินไข่ครับ|gin kài khráb|Let’s have eggs.
-|กินผักครับ|gin pàg khráb|Let’s have vegetables.
hliving|1|c_dai c_look c_film
you|You’re at home, and your friend Dtây has just come in, very hot. Say yes to the fan, and to a film.
?|ร้อนจัง เปิดพัดลมได้ไหม|róhn jang. bpòed pád-lom dâai mái?|It’s so hot. Can I turn the fan on?
+|ได้ครับ|dâai khráb|Yes, you can.
-|ไม่ได้ครับ|mâi dâai khráb|No, you can’t.
?|ดูหนังไหม|duu nǎng mái?|Shall we watch a film?
+|ดูครับ|duu khráb|Yes, let’s.
-|ไม่ดูครับ|mâi duu khráb|No, let’s not.
end|Dtây takes the sofa, the fan and most of the fruit. You both want to watch a film, and argue about which one.
hlaundry|1|suea gaanggeeng riid
you|You’re at home, and Auntie Dtǐm has come to do your laundry. It’s all shirts today, and you don’t want them ironed.
?|ซักเสื้อหรือกางเกงคะ|ság sûea rǔe gaang-gayng khá?|Shall I wash shirts or trousers?
+|เสื้อครับ|sûea khráb|Shirts.
-|กางเกงครับ|gaang-gayng khráb|Trousers.
?|รีดไหมคะ|rêed mái khá?|Shall I iron them?
+|ไม่รีดครับ|mâi rêed khráb|No ironing.
-|รีดครับ|rêed khráb|Yes, please.
end|The clean clothes are folded on your bed by lunchtime, and you need more washing powder.
hdoor|2|dtueg c_dai|หนึ่ง=nùeng=one;สอง=sǒng=two
you|You’re at home, and a delivery rider can’t find your flat. You’re in building one. It’s fine to leave the parcel downstairs.
?|ตึกหนึ่งหรือตึกสองครับ|dtùeg nùeng rǔe dtùeg sǒng khráb?|Building one or building two?
+|ตึกหนึ่งครับ|dtùeg nùeng khráb|Building one.
-|ตึกสองครับ|dtùeg sǒng khráb|Building two.
?|ฝากไว้ข้างล่างได้ไหมครับ|fàag wái kâang-lâang dâai mái khráb?|Can I leave it downstairs?
+|ได้ครับ|dâai khráb|Yes, you can.
-|ไม่ได้ครับ|mâi dâai khráb|No, you can’t.
end|Góhf leaves the parcel with security, and sends you a photo of it to be sure.
vans|1|c_sea pukao|วันเสาร์=wan-sǎo=Saturday;วันอาทิตย์=wan-aa-tíd=Sunday
you|You’re at the ticket window, with Saturday off. You want to go to the sea.
?|ไปทะเลหรือไปภูเขาคะ|bpai tá-lay rǔe bpai puu-kǎo khá?|Are you going to the sea or the mountains?
+|ทะเลครับ|tá-lay khráb|The sea.
-|ภูเขาครับ|puu-kǎo khráb|The mountains.
?|วันเสาร์หรือวันอาทิตย์คะ|wan-sǎo rǔe wan-aa-tíd khá?|Saturday or Sunday?
+|วันเสาร์ครับ|wan-sǎo khráb|Saturday.
-|วันอาทิตย์ครับ|wan-aa-tíd khráb|Sunday.
end|Nine o’clock, platform four, 250 baht. You have to change vans halfway, but you get a window seat.
gifts|2|chim c_aroi maag
you|Your van leaves in ten minutes, and you’ve bought nothing for anyone. You’d like to try the sweets, and they turn out to be delicious.
?|ชิมไหมคะ|chim mái khá?|Would you like to try some?
+|ชิมครับ|chim khráb|Yes, please.
-|ไม่ชิมครับ|mâi chim khráb|No, thank you.
?|อร่อยไหมคะ|à-ròi mái khá?|Is it good?
+|อร่อยมากครับ|à-ròi mâag khráb|It’s delicious.
-|ไม่อร่อยครับ|mâi à-ròi khráb|It isn’t good.
roadside|1|sia mee|น้ำมัน=nám-man=petrol, oil
you|You’re driving a borrowed car. It has broken down with a noise like a duck, but there’s petrol in it.
?|รถเสียเหรอ|ród sǐa rǒe?|Has the car broken down?
+|เสียครับ|sǐa khráb|Yes, it has.
-|ไม่เสียครับ|mâi sǐa khráb|No, it hasn’t.
?|มีน้ำมันไหม|mee nám-man mái?|Is there any petrol in it?
+|มีครับ|mee khráb|Yes, there is.
-|ไม่มีครับ|mâi mee khráb|No, there isn’t.
end|It’s the engine oil that has run out. He tops it up, and you can drive on slowly. Under the bonnet he finds a duck’s feather. He doesn’t explain it.
waterfall|1|bpai c_knowfact c_way
you|You want to go to the waterfall. Everyone says it’s easy to find, but you don’t know the way.
?|ไปน้ำตกเหรอ|bpai nám-dtòg rǒe?|Are you going to the waterfall?
+|ไปครับ|bpai khráb|Yes, I am.
-|ไม่ไปครับ|mâi bpai khráb|No, I’m not.
?|รู้ทางไหม|rúu taang mái?|Do you know the way?
+|ไม่รู้ครับ|mâi rúu khráb|No, I don’t.
-|รู้ครับ|rúu khráb|Yes, I do.
end|Straight on, then left. And don’t trust the sign at the fork, he says: a buffalo leaned on it. You get lost only once, and the water is lovely.
guest|2|c_night c_ao|หนึ่ง=nùeng=one;สอง=sǒng=two
you|You’ve just walked up the hill to the guesthouse with your bag. You’re staying two nights, and you’d like a blanket.
?|หนึ่งคืนหรือสองคืนลูก|nùeng kuen rǔe sǒng kuen lûug?|One night or two, dear?
+|สองคืนครับ|sǒng kuen khráb|Two nights.
-|หนึ่งคืนครับ|nùeng kuen khráb|One night.
?|เอาผ้าห่มไหม|ao pâa-hòm mái?|Would you like a blanket?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
stars|1|naao c_ao chaa
you|It’s late, you can’t sleep, and Auntie Gâew is sitting by the fire. You’re cold, and hot tea sounds perfect.
?|หนาวไหมลูก|nǎao mái lûug?|Are you cold, dear?
+|หนาวครับ|nǎao khráb|Yes, I am.
-|ไม่หนาวครับ|mâi nǎao khráb|No, I’m not.
?|เอาชาร้อนไหม|ao chaa róhn mái?|Would you like some hot tea?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
end|She has been here twenty years, she says. She came from Bangkok for one week and forgot to go back. You fetch the wood, and she keeps your tea warm.
t_plan|3|bpai c_gooutfun rodtuu c_train
you|Dtây has a week off, a map and a lot of enthusiasm. You’d love a trip, and you want to go by van.
?|ไปเที่ยวดอยไหม|bpai tîaw doi mái?|Shall we take a trip to the hills?
+|ไปเที่ยวครับ|bpai tîaw khráb|Yes, let’s take a trip.
-|ไม่ไปเที่ยวครับ|mâi bpai tîaw khráb|No, I’m not going on a trip.
?|ไปรถตู้หรือรถไฟ|bpai ród-dtûu rǔe ród-fai?|Shall we go by van or by train?
+|ไปรถตู้ครับ|bpai ród-dtûu khráb|Let’s go by van.
-|ไปรถไฟครับ|bpai ród-fai khráb|Let’s go by train.
end|By van it is, then. Dtây already has a list of what to pack, and it’s two pages long. Does Auntie Gâew know you’re coming? Yes, says Dtây, a little too quickly.
t_pack|3|naao maag c_big c_goen bpai
you|It’s thirty-three degrees outside, and you’re shopping for a jumper. It’s very cold in the hills. The only jumper left is too big for you.
?|บนดอยหนาวไหมคะ|bon doi nǎao mái khá?|Is it cold up in the hills?
+|หนาวมากครับ|nǎao mâag khráb|Yes, it’s very cold.
-|ไม่หนาวครับ|mâi nǎao khráb|No, it isn’t cold.
?|ตัวนี้ใหญ่ไหมคะ|dtua née yài mái khá?|Is this one big on you?
+|ใหญ่เกินไปครับ|yài goen bpai khráb|Yes, it’s too big.
-|ไม่ใหญ่ครับ|mâi yài khráb|No, it isn’t big.
end|You buy it anyway. She takes something off for the size and something more for the buffalo on the front. She waves goodbye to it.
t_ticket|3|c_morning c_afternoon bpai
you|You need three seats to Pǎa-daeng, the red cliff, and not to Bpàa-daeng, the red forest. You’d like to go in the morning.
?|ไปผาแดงหรือป่าแดงคะ|bpai Pǎa-daeng rǔe Bpàa-daeng khá?|To Pǎa-daeng or to Bpàa-daeng?
+|ไปผาแดงครับ|bpai Pǎa-daeng khráb|To Pǎa-daeng.
-|ไปป่าแดงครับ|bpai Bpàa-daeng khráb|To Bpàa-daeng.
?|ไปเช้าหรือบ่ายคะ|bpai cháo rǔe bàai khá?|Are you going in the morning or the afternoon?
+|ไปเช้าครับ|bpai cháo khráb|In the morning.
-|ไปบ่ายครับ|bpai bàai khráb|In the afternoon.
t_stop|3|dtokrod c_wait c_dai
you|The van has gone, with your bag and both your friends on it. You’ve missed it, but you can wait.
?|ตกรถเหรอคะ|dtòg-ród rǒe khá?|Did you miss the van?
+|ตกรถครับ|dtòg-ród khráb|Yes, I missed it.
-|ไม่ได้ตกรถครับ|mâi dâai dtòg-ród khráb|No, I didn’t miss it.
?|รอได้ไหมคะ|roh dâai mái khá?|Can you wait?
+|รอได้ครับ|roh dâai khráb|Yes, I can wait.
-|รอไม่ได้ครับ|roh mâi dâai khráb|No, I can’t wait.
t_flat|3|yaang baen c_chuay c_dai
you|Everyone is looking at you, because the van only came back for you. Now it has a flat tyre, and you’re happy to help.
?|ยางแบนเหรอ|yaang baen rǒe?|Is the tyre flat?
+|ยางแบนครับลุง|yaang baen khráb lung|Yes, the tyre’s flat, Uncle.
-|ยางไม่แบนครับลุง|yaang mâi baen khráb lung|The tyre isn’t flat, Uncle.
?|ช่วยลุงได้ไหม|chûay lung dâai mái?|Can you help me?
+|ช่วยได้ครับลุง|chûay dâai khráb lung|Yes, I can help, Uncle.
-|ช่วยไม่ได้ครับลุง|chûay mâi dâai khráb lung|I can’t help, Uncle.
t_lost|3|longtaang c_see kwaai c_dai
you|You’re on top of a hill with one bar of signal and a mechanic’s phone number. You’re lost, and all you can see is a buffalo.
?|หลงทางเหรอ|lǒng-taang rǒe?|Are you lost?
+|หลงทางครับลุง|lǒng-taang khráb lung|Yes, I’m lost, Uncle.
-|ไม่ได้หลงทางครับลุง|mâi dâai lǒng-taang khráb lung|No, I’m not lost, Uncle.
?|เห็นควายไหม|hěn kwaai mái?|Can you see a buffalo?
+|เห็นควายครับ|hěn kwaai khráb|Yes, I can see a buffalo.
-|ไม่เห็นควายครับ|mâi hěn kwaai khráb|No, I can’t see a buffalo.
t_room|3|c_sleep c_outside c_dai paahom c_ao
you|It’s dark, it’s cold, and Auntie Gâew was expecting you a week ago. Sleeping outside is fine by you, if there’s a blanket.
?|ห้องเต็มแล้ว นอนข้างนอกได้ไหมลูก|hôhng dtem láew. nohn kâang-nôhg dâai mái lûug?|The rooms are full. Can you sleep outside, dear?
+|นอนข้างนอกได้ครับ|nohn kâang-nôhg dâai khráb|Yes, I can sleep outside.
-|นอนข้างนอกไม่ได้ครับ|nohn kâang-nôhg mâi dâai khráb|I can’t sleep outside.
?|เอาผ้าห่มไหม|ao pâa-hòm mái?|Would you like a blanket?
+|เอาผ้าห่มครับ|ao pâa-hòm khráb|Yes, a blanket, please.
-|ไม่เอาผ้าห่มครับ|mâi ao pâa-hòm khráb|No blanket, thank you.
t_ill|3|c_ache maag c_eat|มะม่วง=má-mûang=mango;แมลง=má-laeng=insect
you|Last night at the night market you ate a whole bag of green mango. This morning your stomach hurts a lot.
?|ปวดท้องไหมคะ|bpùad tóhng mái khá?|Does your stomach hurt?
+|ปวดมากครับ|bpùad mâag khráb|Yes, it hurts a lot.
-|ไม่ปวดครับ|mâi bpùad khráb|No, it doesn’t hurt.
?|กินแมลงหรือกินมะม่วงคะ|gin má-laeng rǔe gin má-mûang khá?|Did you eat insects, or mango?
+|กินมะม่วงครับ|gin má-mûang khráb|I ate mango.
-|กินแมลงครับ|gin má-laeng khráb|I ate insects.
end|That’s the one, she says: green mango on an empty stomach. Rest today, and you can go to the fire tomorrow.
t_jumper|3|c_yesright c_hai kwaai suea
you|Lung Dam has ridden two hours up the hill with a bag on his handlebars. It’s your jumper, but the buffalo loves it, and you’d like him to have it.
?|เสื้อตัวนี้ใช่ไหม|sûea dtua née châi mái?|This is the jumper, isn’t it?
+|ใช่ครับลุง|châi khráb lung|Yes, it is, Uncle.
-|ไม่ใช่ครับลุง|mâi châi khráb lung|No, it isn’t, Uncle.
?|ควายชอบเสื้อ ให้ควายไหม|kwaai chôhb sûea. hâi kwaai mái?|The buffalo likes the jumper. Will you give it to him?
+|ให้ควายครับลุง|hâi kwaai khráb lung|Yes, I’ll give it to the buffalo, Uncle.
-|ไม่ให้ควายครับลุง|mâi hâi kwaai khráb lung|No, I won’t give it to the buffalo, Uncle.
t_fire|3|c_fun maag c_kind
you|The fire is warm, everyone has a sweet potato, and they’re all looking at you. The trip was great fun, and the kindest person on it was Lung Dam.
?|เที่ยวสนุกไหมลูก|tîaw sà-nùg mái lûug?|Was the trip fun, dear?
+|สนุกมากครับป้า|sà-nùg mâag khráb bpâa|It was great fun, Auntie.
-|ไม่สนุกครับป้า|mâi sà-nùg khráb bpâa|It wasn’t fun, Auntie.
?|ใครใจดีที่สุด ลุงดำหรือเต้|krai jai-dee têe-sùd? lung dam rǔe Dtây?|Who was the kindest? Lung Dam or Dtây?
+|ลุงดำใจดีครับ|lung dam jai-dee khráb|Lung Dam is kind.
-|เต้ใจดีครับ|Dtây jai-dee khráb|Dtây is kind.
c_keys|3|c_shop c_pretty c_glaiclose maag
you|Pêe Wǎan is sitting on a paint tin in her new shop, looking at the lease. It’s a very pretty shop, and very near the station.
?|ร้านสวยไหม|ráan sǔay mái?|Is the shop pretty?
+|ร้านสวยมากครับ|ráan sǔay mâag khráb|The shop’s very pretty.
-|ร้านไม่สวยครับ|ráan mâi sǔay khráb|The shop isn’t pretty.
?|ใกล้สถานีไหม|glâi sà-tǎa-nee mái?|Is it near the station?
+|ใกล้มากครับ|glâi mâag khráb|Yes, very near.
-|ไม่ใกล้ครับ|mâi glâi khráb|No, it isn’t near.
c_beans|3|k_briao paeng maag
you|You’ve had nine small cups of coffee, and the deal is up to you. The last coffee isn’t sour, which is good. Three hundred and eighty baht is very expensive.
?|เปรี้ยวไหม|bprîaw mái?|Is it sour?
+|ไม่เปรี้ยวครับ|mâi bprîaw khráb|No, it isn’t sour.
-|เปรี้ยวมากครับ|bprîaw mâag khráb|Yes, it’s very sour.
?|สามร้อยแปดสิบ แพงไหม|sǎam rói bpàed-sìb. paeng mái?|Three hundred and eighty. Is that expensive?
+|แพงมากครับ|paeng mâag khráb|Yes, it’s very expensive.
-|ไม่แพงครับ|mâi paeng khráb|No, it isn’t expensive.
c_permit|3|c_shop c_food c_wait c_dai
you|After forty minutes of music, a real person has picked up the phone. You want to open a coffee shop, and you can wait a few days.
?|ร้านอาหารหรือร้านกาแฟคะ|ráan aa-hǎan rǔe ráan gaa-fae khá?|A restaurant or a coffee shop?
+|ร้านกาแฟครับ|ráan gaa-fae khráb|A coffee shop.
-|ร้านอาหารครับ|ráan aa-hǎan khráb|A restaurant.
?|รอสามวันได้ไหมคะ|roh sǎam wan dâai mái khá?|Can you wait three days?
+|รอได้ครับ|roh dâai khráb|Yes, I can wait.
-|รอไม่ได้ครับ|roh mâi dâai khráb|No, I can’t wait.
c_sign|3|c_exactly c_goup c_godown c_iig
you|Châang Èg is up the ladder with one end of the sign. From the street you can see that it isn’t straight: his end needs to go up more.
?|ตรงไหมครับ|dtrong mái khráb?|Is it straight?
+|ไม่ตรงครับ|mâi dtrong khráb|No, it isn’t straight.
-|ตรงครับ|dtrong khráb|Yes, it’s straight.
?|ขึ้นหรือลงครับ|kûen rǔe long khráb?|Up or down?
+|ขึ้นอีกครับ|kûen ìig khráb|Up some more.
-|ลงอีกครับ|long ìig khráb|Down some more.
c_menu|3|c_aroi c_salty c_sweet maag
you|Six drinks are lined up on the counter, and Bee has a pen. The cocoa is delicious. The iced tea is supposed to be sweet, but it’s very salty.
?|โกโก้อร่อยไหม|goh-gôh à-ròi mái?|Is the cocoa good?
+|อร่อยมากครับ|à-ròi mâag khráb|It’s delicious.
-|ไม่อร่อยครับ|mâi à-ròi khráb|It isn’t good.
?|ชาเย็นหวานหรือเค็ม|chaa-yen wǎan rǔe kem?|Is the iced tea sweet or salty?
+|เค็มมากครับ|kem mâag khráb|It’s very salty.
-|หวานมากครับ|wǎan mâag khráb|It’s very sweet.
end|Somebody put salt in the iced tea instead of sugar. The cocoa goes on the menu, and Pêe Wǎan has heard every word from behind the counter.
c_cakes|3|k_glohng dee|สิบ=sìb=ten;สามสิบ=sǎam-sìb=thirty
you|There are thirty boxes on the counter, and Bpâa Nuan is very pleased with herself. You wanted ten. Selling the rest at the temple is a good idea.
?|เอาสิบกล่องหรือสามสิบกล่องลูก|ao sìb glòhng rǔe sǎam-sìb glòhng lûug?|Did you want ten boxes, dear, or thirty?
+|สิบกล่องครับป้า|sìb glòhng khráb bpâa|Ten boxes, Auntie.
-|สามสิบกล่องครับป้า|sǎam-sìb glòhng khráb bpâa|Thirty boxes, Auntie.
?|ขายที่วัดดีไหม|kǎai têe wád dee mái?|Would it be good to sell them at the temple?
+|ดีครับป้า|dee khráb bpâa|Yes, that’s good, Auntie.
-|ไม่ดีครับป้า|mâi dee khráb bpâa|No, that isn’t good, Auntie.
c_inspect|3|c_clean maag mee c_yang c_laewalready
you|Pêe Wǎan has lost her voice from nerves, so you’re doing the talking. The kitchen is very clean, but there’s no no-smoking sign yet.
?|ครัวสะอาดไหมคะ|krua sà-àad mái khá?|Is the kitchen clean?
+|สะอาดมากครับ|sà-àad mâag khráb|Yes, it’s very clean.
-|ไม่สะอาดครับ|mâi sà-àad khráb|No, it isn’t clean.
?|มีป้ายห้ามสูบบุหรี่ไหมคะ|mee bpâai hâam-sùub-bù-rèe mái khá?|Do you have a no-smoking sign?
+|ยังไม่มีครับ|yang mâi mee khráb|No, not yet.
-|มีแล้วครับ|mee láew khráb|Yes, we already have one.
c_opening|3|c_dai c_wait c_noi sagaen
you|You’re wearing an apron now. Khun Pim from the bank is next, and she has looked at her watch twice. You can make her coffee if she waits a little, and she can scan to pay.
?|ขอกาแฟได้ไหมคะ|kǒh gaa-fae dâai mái khá?|Could I have a coffee?
+|ได้ครับ รอหน่อยนะครับ|dâai khráb. roh nòi ná khráb|Yes, you can. Just a moment, please.
-|ไม่ได้ครับ|mâi dâai khráb|No, you can’t.
?|สแกนได้ไหมคะ|sà-gaen dâai mái khá?|Can I scan to pay?
+|สแกนได้ครับ|sà-gaen dâai khráb|Yes, you can scan.
-|สแกนไม่ได้ครับ|sà-gaen mâi dâai khráb|No, you can’t scan.
end|The code works the second time. One coffee gets knocked over and you make another. Tomorrow, she says, she’s bringing the whole office.
c_review|3|c_sorry c_jingjing c_maibpenrai mee c_mod c_laewalready
you|You’ve just seen the food page on Nóhng Múg’s phone. She came to write about the café, and you had her washing up by mistake. You’re really sorry, and there’s cocoa to say so with.
?|หนูล้างแก้วร้อยใบแล้วค่ะ|nǔu láang gâew rói bai láew khâ|I’ve washed a hundred cups.
+|ขอโทษจริงๆ ครับ|kǒh-tôhd jing-jing khráb|I’m really sorry.
-|ไม่เป็นไรครับ|mâi-bpen-rai khráb|That’s all right.
?|มีโกโก้ไหมคะ|mee goh-gôh mái khá?|Is there any cocoa?
+|มีโกโก้ครับ|mee goh-gôh khráb|Yes, there’s cocoa.
-|โกโก้หมดแล้วครับ|goh-gôh mòd láew khráb|The cocoa’s all gone.
c_sums|3|k_gamrai k_kaadtun dee maag
you|The table is covered in receipts, and Pêe Wǎan is holding the calculator like a phone with bad news. It says a profit of forty baht. For a first month, that’s very good.
?|กำไรหรือขาดทุน|gam-rai rǔe kàad-tun?|A profit or a loss?
+|กำไรครับพี่|gam-rai khráb pêe|A profit, Pêe Wǎan.
-|ขาดทุนครับพี่|kàad-tun khráb pêe|A loss, Pêe Wǎan.
?|สี่สิบบาท ดีไหม|sèe-sìb bàad. dee mái?|Forty baht. Is that good?
+|ดีมากครับ|dee mâag khráb|Yes, very good.
-|ไม่ดีครับ|mâi dee khráb|No, that isn’t good.
c_party|3|c_fun maag c_agreedeal
you|There are lights in the window, everybody’s here, and it’s great fun. Pêe Wǎan has something behind her back, and whatever she asks, your answer is yes.
?|สนุกไหม|sà-nùg mái?|Are you having fun?
+|สนุกมากครับ|sà-nùg mâag khráb|Yes, it’s great fun.
-|ไม่สนุกครับ|mâi sà-nùg khráb|No, it isn’t fun.
?|เป็นหุ้นส่วนกับพี่ไหม|bpen hûn-sùan gàb pêe mái?|Will you be my business partner?
+|ตกลงครับพี่|dtòg-long khráb pêe|It’s a deal, Pêe Wǎan.
-|ไม่ตกลงครับพี่|mâi dtòg-long khráb pêe|No deal, Pêe Wǎan.
cafe_step|2|c_ao c_nueay c_nidnoi
you|Pêe Wǎan from the flat below is having a break on the step outside her shop, and there’s room for you. You’re a little tired, and you’d love some iced tea.
?|เอาชาเย็นไหม|ao chaa-yen mái?|Would you like some iced tea?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
?|เหนื่อยไหม|nùeay mái?|Are you tired?
+|เหนื่อยนิดหน่อยครับ|nùeay níd-nòi khráb|Yes, a little.
-|ไม่เหนื่อยครับ|mâi nùeay khráb|No, I’m not tired.
end|She left a job with numbers to open this shop, she says. Her advice, if you ever want one: save six months’ rent first, and never count ceiling tiles.
cafe_bag|2|c_chohb k_kom k_briao c_ao
you|Hia Léng’s pick-up is parked in the soi with the back open, and it smells wonderful. You like your coffee bitter, and you’d like a small bag.
?|ชอบขมหรือเปรี้ยว|chôhb kǒm rǔe bprîaw?|Do you like it bitter or sour?
+|ชอบขมครับ|chôhb kǒm khráb|I like it bitter.
-|ชอบเปรี้ยวครับ|chôhb bprîaw khráb|I like it sour.
?|เอาถุงเล็กไหม|ao tǔng lég mái?|Would you like a small bag?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
f_rehearse|2|c_prohm y_wai c_speak c_gohn
you|Wednesday evening, on the sofa. Your partner is going to be everyone in the family, one at a time, so that you can practise. You’re ready, and you know that the wâi comes before anything you say.
?|พร้อมไหม|próhm mái?|Are you ready?
+|พร้อมครับ|próhm khráb|I’m ready.
-|ไม่พร้อมครับ|mâi próhm khráb|I’m not ready.
?|ไหว้ก่อนหรือพูดก่อน|wâi gòhn rǔe pûud gòhn?|Do you wâi first, or speak first?
+|ไหว้ก่อนครับ|wâi gòhn khráb|I wâi first.
-|พูดก่อนครับ|pûud gòhn khráb|I speak first.
f_yaai|2|c_yesright c_nidnoi|เจ็บ=jèb=hurt
you|You’re on the mat. Khun Yaai has moved closer, to have a proper look at you. You two are a couple, and your legs hurt a little from sitting on the floor.
?|เป็นแฟนกันใช่ไหมลูก|bpen faen gan châi mái lûug?|You two are a couple, aren’t you, dear?
+|ใช่ครับยาย|châi khráb yaai|Yes, we are, Grandma.
-|ไม่ใช่ครับยาย|mâi châi khráb yaai|No, we aren’t, Grandma.
?|เจ็บขาไหม|jèb kǎa mái?|Do your legs hurt?
+|เจ็บนิดหน่อยครับ|jèb níd-nòi khráb|Yes, a little.
-|ไม่เจ็บครับ|mâi jèb khráb|No, they don’t hurt.
f_lunch|2|c_aroi c_im c_laewalready c_yang
you|Your plate was empty for about four seconds. Mâe Ohn is holding the rice spoon. It’s delicious, and you’re full.
?|อร่อยไหมลูก|à-ròi mái lûug?|Is it good, dear?
+|อร่อยครับแม่|à-ròi khráb mâe|It’s delicious, Mum.
-|ไม่อร่อยครับแม่|mâi à-ròi khráb mâe|It isn’t good, Mum.
?|กินอีกไหมลูก|gin ìig mái lûug?|Will you have some more, dear?
+|อิ่มแล้วครับแม่|ìm láew khráb mâe|I’m full, Mum.
-|ยังไม่อิ่มครับแม่|yang mâi ìm khráb mâe|I’m not full yet, Mum.
f_album|2|c_knowfact c_cute maag
you|Bpâa Jǔm has put the album on your knees, so you can’t get up. You don’t know who the child in the photo is, but it’s a very cute one.
?|นี่ใคร รู้ไหม|nêe krai? rúu mái?|Who’s this? Do you know?
+|ไม่รู้ครับ|mâi rúu khráb|No, I don’t know.
-|รู้ครับ|rúu khráb|Yes, I know.
?|น่ารักไหม|nâa-rág mái?|Cute?
+|น่ารักมากครับ|nâa-rág mâag khráb|Very cute.
-|ไม่น่ารักครับ|mâi nâa-rág khráb|Not cute.
end|It’s your partner, aged six. Then she tells you the secret: that was the year your partner ran away from home, got as far as the shop next door, and fell asleep behind the rice sacks.
f_fan|2|c_chuay c_dai y_mun c_laewalready
you|You’re on the floor with Pôh and a fan in pieces. He has said four words since lunch. You can help him, and in the end the blades turn.
?|ช่วยได้ไหม|chûay dâai mái?|Can you help?
+|ช่วยได้ครับพ่อ|chûay dâai khráb pôh|Yes, I can help, Dad.
-|ช่วยไม่ได้ครับพ่อ|chûay mâi dâai khráb pôh|I can’t help, Dad.
?|หมุนไหม|mǔn mái?|Is it turning?
+|หมุนแล้วครับพ่อ|mǔn láew khráb pôh|Yes, it’s turning, Dad.
-|ไม่หมุนครับพ่อ|mâi mǔn khráb pôh|It isn’t turning, Dad.
f_sunday|2|c_yang c_eat c_laewalready c_ao
you|You were passing, more or less. The gate is open, and something is frying. You haven’t eaten, and you’d love to take some fish home.
?|กินข้าวหรือยังลูก|gin kâaw rǔe yang lûug?|Have you eaten yet, dear?
+|ยังครับแม่|yang khráb mâe|Not yet, Mum.
-|กินแล้วครับแม่|gin láew khráb mâe|Yes, I’ve eaten, Mum.
?|เอาปลากลับบ้านไหม|ao bplaa glàb bâan mái?|Would you like to take some fish home?
+|เอาครับแม่|ao khráb mâe|Yes, please, Mum.
-|ไม่เอาครับแม่|mâi ao khráb mâe|No, thank you, Mum.
end|She had packed five bags. You settle on two, and a third that you only find when you get home.
`)}
// CONTENT ONLY. Easy chats for everything outside the first story. The same fields as data/easy.js.
Object.assign(MORE.easy,{
// around Bangkok
bts:{a:L('จะไปแม่น้ำครับ','jà bpai mâe-náam khráb','I’m going to the river.'),ga:'mâe-náam',na:'mall.b',v:L('ลงสยาม แล้วเปลี่ยนสายนะครับ','long sà-yǎam, láew bplìan sǎai ná khráb','Get off at Siam, then change lines.'),b:L('ทางออกไหนครับ','taang-òhg nǎi khráb?','Which exit?'),gb:'taang-òhg',nb:'p_rash.a',p:'ja',
 end:'Exit two, at Saphan Taksin. He tops up your card, and warns you that the trains are packed at this time of day.'},
super:{a:L('ไม่รับครับ มีถุงผ้า','mâi ráb khráb. mee tǔng-pâa','No, thank you. I’ve got a cloth bag.'),ga:'tǔng-pâa',na:'p_parcel.b',v:L('นมหมดอายุแล้ว เปลี่ยนไหมคะ','nom mòd-aa-yú láew. bplìan mái khá?','This milk is out of date. Shall I change it?'),b:L('เปลี่ยนครับ จ่ายเงินสดครับ','bplìan khráb. jàai ngoen-sòd khráb','Yes, please. I’ll pay in cash.'),gb:'ngoen-sòd',nb:'p_leak.b',p:'mai',
 end:'She fetches fresh milk and takes your cash: 385 baht. The receipt goes into your cloth bag.'},
salon:{a:L('เล็มนิดเดียวครับ','lem níd diaw khráb','Just a small trim.'),ga:'lem',na:'shop.a',v:L('ตัดหน้าม้าไหมคะ','dtàd nâa-máa mái khá?','Shall I cut you a fringe?'),b:L('ไม่เอาหน้าม้าครับ','mâi ao nâa-máa khráb','No fringe, please.'),gb:'nâa-máa',nb:'truck.b',p:'mai',
 end:'Pêe Nóg sighs, but she listens. A small trim, no fringe and no new colour. In the mirror you still look like you.'},
cafe:{a:L('กาแฟเย็นหวานน้อยครับ','gaa-fae yen wǎan-nói khráb','An iced coffee, less sweet, please.'),ga:'wǎan-nói',na:'back.a',v:L('กินที่นี่หรือกลับบ้านครับ','gin têe-nêe rǔe glàb-bâan khráb?','To drink here, or take away?'),b:L('กลับบ้านครับ ขอรหัสไวไฟหน่อย','glàb-bâan khráb. kǒh rá-hàd waai-faai nòi','Take away. Could I have the wifi password, please?'),gb:'rá-hàd',nb:'p_hair.a',p:'koh',
 end:'The wifi password is on the receipt, he says. Your coffee is just right, and he talks you into a slice of coconut cake.'},
food:{a:L('สี่ที่ครับ เพื่อนแพ้กุ้ง','sèe têe khráb. pûean páe gûng','Four of us. My friend is allergic to prawns.'),ga:'páe',na:'p_key.a',v:L('งั้นเอาข้าวผัดไก่ไหมคะ','ngán ao kâaw-pàd gài mái khá?','Then how about chicken fried rice?'),b:L('เอาครับ ไม่ใส่กุ้งนะครับ','ao khráb. mâi sài gûng ná khráb','Yes, please. No prawns in it.'),gb:'gûng',nb:'p_train.a',p:'mai',
 end:'The food is good and nobody is ill. Pêe Ôi wraps up what’s left when she brings the bill.'},
taxi:{a:L('ไปสีลมครับ ขึ้นทางด่วนไหม','bpai sěe-lom khráb. kûen taang-dùan mái?','Silom, please. Shall we take the expressway?'),ga:'taang-dùan',na:'p_rash.b',v:L('ได้ครับ แล้วเลี้ยวตรงไหน','dâai khráb. láew líaw dtrong nǎi?','All right. And where do I turn?'),b:L('เลี้ยวขวา จอดตรงนี้ครับ','líaw kwǎa. jòhd dtrong-née khráb','Turn right. Stop here, please.'),gb:'jòhd',nb:'p_med.b',p:'maiq',
 end:'The expressway costs fifty baht more and saves you half an hour. Lung Chai stops right outside your building.'},
condo:{a:L('แอร์เสียครับ','ae sǐa khráb','The air con is broken.'),ga:'ae',na:'mango.b',v:L('เสียตั้งแต่เมื่อไหร่คะ','sǐa dtâng-dtàe mûea-rài khá?','Since when?'),b:L('เมื่อวานครับ มีพัสดุไหม','mûea-waan khráb. mee pád-sà-dù mái?','Yesterday. Is there a parcel for me?'),gb:'pád-sà-dù',nb:'salon.b',p:'maiq',
 end:'The technician will come tomorrow morning, and she’ll look into the noise upstairs too. There is a parcel, and she hands it over.'},
pharm:{a:L('ท้องเสียครับ','tóhng-sǐa khráb','I’ve got an upset stomach.'),ga:'tóhng-sǐa',na:'p_parcel.b',v:L('เอาเกลือแร่นะคะ แพ้ยาไหม','ao gluea-râe ná khá. páe yaa mái?','Have some rehydration salts. Are you allergic to any medicine?'),b:L('ไม่แพ้ครับ กินตอนไหน','mâi páe khráb. gin dtohn nǎi?','No, I’m not. When do I take them?'),gb:'páe',nb:'taxi.b',p:'mai',
 end:'Little by little through the day, she says. If you aren’t better soon, go and see a doctor.'},
hospital:{a:L('ไม่มีนัดครับ ผมหกล้ม','mâi mee nád khráb. phǒm hòg-lóm','I haven’t got an appointment. I fell over.'),ga:'hòg-lóm',na:'shop.b',v:L('เจ็บตรงไหน มีประกันไหมคะ','jèb dtrong nǎi? mee bprà-gan mái khá?','Where does it hurt? Do you have insurance?'),b:L('เจ็บแขนครับ มีประกัน','jèb kǎen khráb. mee bprà-gan','My arm hurts. I’ve got insurance.'),gb:'kǎen',nb:'p_train.b',p:'mai',
 end:'An X-ray first, then the doctor. Nothing is broken, and you leave with a prescription and a firm warning about stairs.'},
bank:{a:L('อยากเปิดบัญชีครับ','yàag bpòed ban-chee khráb','I’d like to open an account.'),ga:'ban-chee',na:'p_rash.a',v:L('มีพาสปอร์ตไหมคะ','mee páad-bpòhd mái khá?','Do you have your passport?'),b:L('มีครับ ค่าโอนเงินเท่าไหร่','mee khráb. kâa-ohn-ngoen tâo-rài?','Yes, I do. How much does it cost to transfer money?'),gb:'tâo-rài',nb:'p_hair.a',p:'maiq',
 end:'You fill in a long form and your account is open. Sending money home costs four hundred baht and takes two days.'},
gym:{a:L('ครั้งแรกครับ อยากมีกล้ามเนื้อ','kráng râeg khráb. yàag mee glâam-núea','It’s my first time. I’d like to build some muscle.'),ga:'glâam-núea',na:'p_leak.a',v:L('ต้องยืดก่อนนะครับ','dtông yûed gòhn ná khráb','You need to stretch first.'),b:L('ผมปวดหลังครับ','phǒm bpùad lǎng khráb','My back aches.'),gb:'lǎng',nb:'p_card.b',
 end:'So he goes easy on your back: stretching, light dumbbells, and two visits a week. He offers you ten private sessions, and takes no for an answer.'},
massage:{a:L('ปวดไหล่ครับ','bpùad lài khráb','My shoulders ache.'),ga:'lài',na:'mango.b',v:L('แรงไปไหมคะ','raeng bpai mái khá?','Is that too hard?'),b:L('แรงไปครับ เบาหน่อย','raeng bpai khráb. bao nòi','Yes, it is. A bit gentler, please.'),gb:'bao',nb:'p_train.a',p:'maiq',
 end:'Pêe Lég laughs and uses half her strength, which is still a lot. An hour later your shoulders feel like new.'},
immig:{a:L('ใช่ครับ เอาสำเนามาแล้ว','châi khráb. ao sǎm-nao maa láew','Yes. I’ve brought the photocopies.'),ga:'sǎm-nao',na:'mango.b',v:L('หน้านี้ยังไม่ได้เซ็นครับ','nâa née yang mâi dâai sen khráb','This page hasn’t been signed yet.'),b:L('ขอโทษครับ เซ็นตรงไหน','kǒh-tôhd khráb. sen dtrong nǎi?','I’m sorry. Where do I sign?'),gb:'sen',nb:'p_rash.b',p:'mai',
 end:'You sign, run down to the copy shop for the last page, and are back before lunch. Stamp. You don’t have to come back tomorrow.'},
bpui:{a:L('แพงไปครับ ลดได้ไหม','paeng bpai khráb. lód dâai mái?','That’s too expensive. Could you bring the price down?'),ga:'lód',na:'p_med.a',v:L('เอาสองถุงสิ ลดให้ถุงละห้าสิบบาท','ao sǒng tǔng sì. lód hâi tǔng lá hâa-sìb bàad','Take two bags. I’ll take fifty baht off each.'),b:L('ตกลงครับ เอาสองถุง','dtòg-long khráb. ao sǒng tǔng','All right. I’ll take two bags.'),gb:'sǒng',nb:'p_key.a',p:'count',
 end:'Two bags at 250 baht each. She throws in a packet of seeds, and says you’re learning.'},
// at home
hbath:{a:L('ก๊อกน้ำหยดครับ ท่อตันด้วย','góhg-náam yòd khráb. tôh dtan dûay','The tap drips, and the drain is blocked too.'),ga:'góhg-náam',na:'p_train.a',v:L('แปดร้อย ทำวันนี้เลยไหมครับ','bpàed rói. tam wan-née loei mái khráb?','Eight hundred. Shall I do it today?'),b:L('ทำวันนี้เลยครับ','tam wan-née loei khráb','Yes, please do it today.'),gb:'wan-née',nb:'p_hair.a',p:'maiq',
 end:'He turns the water off, whistles for an hour, and turns it on again. No drip, and the water runs away.'},
hkitchen:{a:L('ผัดผักดีไหม มีไข่ด้วย','pàd pàg dee mái? mee kài dûay','How about stir-fried vegetables? There are eggs too.'),ga:'pàg',na:'p_leak.a',v:L('ดี เราหั่นผัก เธอผัดนะ','dee! rao hàn pàg, toe pàd ná','Great! I’ll chop, you fry.'),b:L('ได้ แล้วใครล้างจาน','dâai. láew krai láang-jaan?','OK. And who does the washing-up?'),gb:'krai',nb:'p_hair.a',p:'maiq',
 end:'It’s a little too salty, and there is none left. You wash, Bee dries.'},
hliving:{a:L('ขอบคุณ อยู่มาสองเดือนแล้ว','kòhb-khun. yùu maa sǒng duean láew','Thank you. I’ve been here two months.'),ga:'duean',na:'p_leak.a',v:L('ร้อนจัง เปิดพัดลมได้ไหม','róhn jang! bpòed pád-lom dâai mái?','It’s so hot! Can I turn the fan on?'),b:L('ได้ นั่งโซฟาก่อนนะ','dâai. nâng soh-faa gòhn ná','Of course. Have a seat on the sofa.'),gb:'soh-faa',nb:'salon.b',p:'daimai',
 end:'Dtây takes the sofa, the fan and most of the fruit. You decide on a film, then argue about which one.'},
hlaundry:{a:L('ซักเสื้อขาวก่อนครับ','ság sûea kǎaw gòhn khráb','Wash the white shirts first, please.'),ga:'ság',na:'bts.a',v:L('ตัวนี้เปื้อนอะไรคะ','dtua née bpûean à-rai khá?','What’s the stain on this one?'),b:L('กาแฟครับ ไม่ต้องรีด','gaa-fae khráb. mâi dtông rêed','It’s coffee. You don’t need to iron it.'),gb:'rêed',nb:'p_parcel.b',p:'mai',
 end:'Auntie Dtǐm gets the coffee out. The clean clothes are folded on your bed, and you need more washing powder.'},
hdoor:{a:L('ตึกหนึ่ง ชั้นแปดครับ','dtùeg nùeng, chán bpàed khráb','Building one, eighth floor.'),ga:'chán',na:'shop.a',v:L('ลิฟต์ขึ้นไม่ได้ครับ','líb kûen mâi dâai khráb','The lift won’t go up.'),b:L('ฝากไว้ข้างล่างนะครับ','fàag wái kâang-lâang ná khráb','Leave it downstairs, please.'),gb:'fàag',nb:'mall.b',p:'maidai',
 end:'The lift needs a key card, of course. Góhf leaves the parcel with security, and sends you a photo of it to be sure.'},
// upcountry
vans:{a:L('ไปทะเล วันเสาร์ครับ','bpai tá-lay, wan-sǎo khráb','To the seaside, on Saturday.'),ga:'tá-lay',na:'p_rash.b',v:L('เอาที่นั่งริมหน้าต่างไหมคะ','ao têe-nâng rim nâa-dtàang mái khá?','Would you like a window seat?'),b:L('เอาครับ รอบกี่โมง','ao khráb. rôhb gèe mohng?','Yes, please. What time does it leave?'),gb:'rôhb',nb:'p_hair.a',p:'maiq',
 end:'Nine o’clock, platform four, 250 baht. You have to change vans halfway, but the window is yours.'},
gifts:{a:L('ขอชิมหน่อยครับ','kǒh chim nòi khráb','Could I try some, please?'),ga:'chim',na:'p_key.b',v:L('อร่อยไหมคะ ซื้อให้ใคร','à-ròi mái khá? súe hâi krai?','Is it good? Who are you buying it for?'),b:L('ซื้อให้แม่ครับ เอาสองห่อ','súe hâi mâe khráb. ao sǒng hòh','For my mum. I’ll take two packs.'),gb:'hòh',nb:'p_leak.b',p:'koh',
 end:'Three packs cost less than two and one, so you leave with three, a bag that won’t close, and one minute to catch your van.'},
roadside:{a:L('จากเครื่องยนต์ครับลุง','jàag krûeang-yon khráb lung','From the engine, Uncle.'),ga:'krûeang-yon',na:'p_med.a',v:L('น้ำมันเครื่องหมดแล้ว','nám-man-krûeang mòd láew','It’s out of engine oil.'),b:L('เติมให้หน่อยครับ','dtoem hâi nòi khráb','Could you top it up for me, please?'),gb:'dtoem',nb:'p_hair.a',
 end:'He tops up the oil, and you can drive on slowly. Under the bonnet he finds a duck’s feather. He doesn’t explain it.'},
waterfall:{a:L('ยังไม่รู้ทางครับ ไกลไหม','yang mâi rúu taang khráb. glai mái?','I don’t know the way yet. Is it far?'),ga:'taang',na:'shop.a',v:L('ตรงไป แล้วเลี้ยวซ้ายนะ','dtrong-bpai, láew líaw sáai ná','Go straight on, then turn left.'),b:L('ตรงไป แล้วเลี้ยวซ้ายครับ','dtrong-bpai, láew líaw sáai khráb','Straight on, then left.'),gb:'sáai',nb:'p_rash.b',p:'mai',
 end:'And don’t trust the sign at the fork, he says: a buffalo leaned on it. You get lost only once, and the water is lovely.'},
guest:{a:L('ครับป้า พักสองคืน','khráb bpâa. pág sǒng kuen','Yes, Auntie. I’m staying two nights.'),ga:'kuen',na:'p_card.a',v:L('ห้องใหญ่มีวิว เอาไหม','hôhng yài mee wiw. ao mái?','The big room has a view. Would you like it?'),b:L('เอาครับ มีผ้าห่มไหม','ao khráb. mee pâa-hòm mái?','Yes, please. Are there any blankets?'),gb:'pâa-hòm',nb:'taxi.b',p:'maiq',
 end:'Two blankets, and you’ll need both. The hot water stops at eight, and the mosquito net has one small hole.'},
stars:{a:L('หนาวครับ นั่งด้วยได้ไหม','nǎao khráb. nâng dûay dâai mái?','Yes, I am. Can I sit with you?'),ga:'nâng',na:'p_key.b',v:L('นั่งเลย กินชาร้อนไหม','nâng loei. gin chaa róhn mái?','Sit down. Would you like some hot tea?'),b:L('กินครับ ป้าอยู่ที่นี่นานหรือยัง','gin khráb. bpâa yùu têe-nêe naan rǔe yang?','Yes, please. Have you lived here long?'),gb:'naan',nb:'p_hair.b',p:'daimai',
 end:'Twenty years, she says. She came from Bangkok for one week and forgot to go back. You fetch the wood, and she keeps your tea warm.'},
// the road trip
t_plan:{a:L('ว่าง ไปรถตู้ไหม','wâang. bpai ród-dtûu mái?','I am. Shall we go by van?'),ga:'ród-dtûu',na:'p_leak.a',v:L('ได้ แต่เราเมารถนะ','dâai, dtàe rao mao-ród ná','OK, but I get carsick.'),b:L('ไม่เป็นไร นั่งข้างหน้าสิ','mâi-bpen-rai. nâng kâang-nâa sì','Never mind. Sit in the front.'),gb:'kâang-nâa',nb:'p_key.a',p:'maiq',
 end:'Dtây gets the front seat, and you won’t be leaving at six in the morning. Does Auntie Gâew know you’re coming? Yes, says Dtây, a little too quickly.'},
t_pack:{a:L('ครับ จะไปดอย หนาวมาก','khráb. jà bpai doi. nǎao mâag','Yes. I’m going to the hills. It’s very cold there.'),ga:'nǎao',na:'p_leak.a',v:L('ลองไหมคะ ตัวใหญ่ แต่อุ่น','lohng mái khá? dtua yài, dtàe ùn','Would you like to try it? It’s big, but it’s warm.'),b:L('เอาครับ ลดได้ไหม','ao khráb. lód dâai mái?','I’ll take it. Could you bring the price down?'),gb:'lód',nb:'p_key.b',p:'ja',
 end:'She takes something off for the size and something more for the buffalo on the front. She waves goodbye to it.'},
t_ticket:{a:L('ไปผาแดง สามคนครับ','bpai pǎa-daeng, sǎam khon khráb','To Pǎa-daeng, three of us.'),ga:'sǎam',na:'p_rash.b',v:L('อยู่บนภูเขาใช่ไหมคะ','yùu bon puu-kǎo châi mái khá?','That’s the one in the mountains, isn’t it?'),b:L('ใช่ครับ ขอรอบเช้า','châi khráb. kǒh rôhb cháo','Yes, it is. The morning one, please.'),gb:'rôhb',nb:'p_hair.a',p:'maiq',
 end:'Red cliff, not red forest. She checks twice, then sells you three seats on the eleven o’clock van, none of them together.'},
t_stop:{a:L('อยู่ปั๊มน้ำมันครับ ตกรถ','yùu bpám-nám-man khráb. dtòg-ród','I’m at a petrol station. I’ve missed the van.'),ga:'bpám-nám-man',na:'p_med.b',v:L('รถจะกลับไปรับค่ะ รอนะคะ','ród jà glàb bpai ráb khâ. roh ná khá','The van will come back for you. Wait there.'),b:L('ผมจะรอที่ศาลาครับ','phǒm jà roh têe sǎa-laa khráb','I’ll wait at the shelter.'),gb:'sǎa-laa',nb:'p_hair.b',p:'ja',
 end:'Twenty minutes. The driver did count everyone, but he counted your backpack, because it was wearing a hat. She is trying hard not to laugh.'},
t_flat:{a:L('ยางแบนครับลุง มีควันด้วย','yaang baen khráb lung. mee kwan dûay','We’ve got a flat tyre, Uncle. There’s smoke too.'),ga:'yaang',na:'mall.a',v:L('พันบาท สองชั่วโมงเสร็จ','pan bàad. sǒng chûa-mohng sèd','A thousand baht. It’ll be done in two hours.'),b:L('ตกลงครับ เดี๋ยวผมช่วย','dtòg-long khráb. dǐaw phǒm chûay','All right. I’ll help.'),gb:'chûay',nb:'p_med.b',
 end:'You fetch the jack and hold the light, so he takes eight hundred. There is tea for all twelve passengers.'},
t_lost:{a:L('หลงทางครับ เห็นควาย','lǒng-taang khráb. hěn kwaai','I’m lost. I can see a buffalo.'),ga:'kwaai',na:'p_card.b',v:L('กลับไปที่ทางแยกก่อน','glàb bpai têe taang-yâeg gòhn','Go back to the fork first.'),b:L('แล้วเลี้ยวซ้ายไหมครับ','láew líaw sáai mái khráb?','And then do I turn left?'),gb:'líaw',nb:'shop.a',p:'maiq',
 end:'Left at the buffalo, he says, but the buffalo has walked off. So it’s straight on, past the shelter, and there is the shop.'},
t_room:{a:L('ขอโทษครับป้า นอนระเบียงได้ไหม','kǒh-tôhd khráb bpâa. nohn rá-biang dâai mái?','I’m sorry, Auntie. Can we sleep on the terrace?'),ga:'rá-biang',na:'p_card.b',v:L('ได้ แต่หนาวมากนะลูก','dâai, dtàe nǎao mâag ná lûug','You can, dear, but it’s very cold.'),b:L('ขอผ้าห่มหน่อยครับ','kǒh pâa-hòm nòi khráb','Could we have some blankets, please?'),gb:'pâa-hòm',nb:'p_train.a',p:'koh',
 end:'Two hammocks, a mattress and every blanket in the house. She won’t take money. You’ll all help with breakfast instead.'},
t_ill:{a:L('ตั้งแต่เมื่อคืนครับ','dtâng-dtàe mûea-kuen khráb','Since last night.'),ga:'mûea-kuen',na:'taxi.b',v:L('เมื่อวานกินอะไรบ้างคะ','mûea-waan gin à-rai bâang khá?','What did you eat yesterday?'),b:L('แมลงทอดกับมะม่วงครับ','má-laeng-tôhd gàb má-mûang khráb','Fried insects and mango.'),gb:'má-mûang',nb:'p_parcel.b',
 end:'It wasn’t the insects, she says. It was a big bag of green mango on an empty stomach. Rest today, and you can go to the fire tomorrow.'},
t_jumper:{a:L('ขอบคุณครับลุง บ้านลุงไกลมาก','kòhb-khun khráb lung. bâan lung glai mâag','Thank you, Uncle. You live so far away.'),ga:'glai',na:'p_key.b',v:L('ควายชอบเสื้อมากเลย','kwaai chôhb sûea mâag loei','The buffalo really loves that jumper.'),b:L('ให้ควายเลยครับ','hâi kwaai loei khráb','Then the buffalo can have it.'),gb:'kwaai',nb:'p_med.b',
 end:'Lung Dam looks at the ground for quite a long time. Then he says he can’t possibly stay, and sits down by the fire.'},
t_fire:{a:L('ตกรถก่อนครับ แล้วรถก็เสีย','dtòg-ród gòhn khráb. láew ród gôh sǐa','First I missed the van. Then it broke down.'),ga:'dtòg-ród',na:'salon.b',v:L('แล้วใครใจดีที่สุด','láew krai jai-dee têe-sùd?','And who was the kindest?'),b:L('ลุงดำครับ ลุงช่วยผม','lung dam khráb. lung chûay phǒm','Uncle Dam. He helped me.'),gb:'chûay',nb:'shop.a',
 end:'Then Auntie Gâew tells everyone to be quiet and look up. The bird they’ve all been hunting for all week is sitting on her roof.'},
// the café
c_keys:{a:L('ไม่ผิดครับ ร้านน่ารักมาก','mâi pìd khráb. ráan nâa-rág mâag','No, you haven’t. It’s a lovely shop.'),ga:'ráan',na:'p_rash.b',v:L('แต่พี่ลาออกแล้วนะ','dtàe pêe laa-òhg láew ná','But I’ve left my job, you know.'),b:L('ทำเลดีมาก ลูกค้าเยอะแน่','tam-lay dee mâag. lûug-káa yóe nâe','It’s a great location. You’ll have lots of customers.'),gb:'tam-lay',nb:'p_parcel.a',p:'mai',
 end:'She breathes out. The station is two minutes away, and that’s worth a lot. Then she admits she signed the lease before reading page two.'},
c_beans:{a:L('แก้วนี้ครับ ไม่เปรี้ยว','gâew née khráb. mâi bprîaw','This one. It isn’t sour.'),ga:'bprîaw',na:'p_key.a',v:L('โลละสามร้อยแปดสิบ','loh lá sǎam rói bpàed-sìb','Three hundred and eighty a kilo.'),b:L('ลดหน่อยได้ไหมครับ','lód nòi dâai mái khráb?','Could you come down a bit?'),gb:'lód',nb:'p_leak.b',p:'daimai',
 end:'He complains about his costs and takes off twenty baht. Where should he deliver it? Only now does anyone notice that the shop has no number on its door.'},
c_permit:{a:L('ขอใบอนุญาตร้านกาแฟครับ','kǒh bai-à-nú-yâad ráan gaa-fae khráb','I’d like a permit for a café, please.'),ga:'bai-à-nú-yâad',na:'p_hair.a',v:L('กรุณายื่นคำขอก่อนค่ะ','gà-rú-naa yûen kam-kǒh gòhn khâ','Please hand in an application first.'),b:L('ต้องรอกี่วันครับ','dtông roh gèe wan khráb?','How many days will it take?'),gb:'wan',nb:'shop.a',
 end:'Three working days, once an officer has seen the shop. She lists the copies you need, and lets slip that it’s quietest just after lunch.'},
c_sign:{a:L('เอียงครับ ขึ้นอีกหน่อย','iang khráb. kûen ìig nòi','Yes, it does. Up a bit more.'),ga:'iang',na:'p_med.a',v:L('ตอนนี้ตรงหรือยังครับ','dtohn-née dtrong rǔe yang khráb?','Is it straight now?'),b:L('ตรงแล้ว ระวังตะปูครับ','dtrong láew. rá-wang dtà-bpuu khráb','Yes, it’s straight. Careful with the nails.'),gb:'dtà-bpuu',nb:'p_parcel.b',
 end:'The sign is up and nobody has fallen off anything. One nail is in somebody’s iced tea. Châang Èg says he has never liked heights.'},
c_menu:{a:L('โกโก้อร่อยสุด ชาเย็นเค็ม','goh-gôh à-ròi sùd. chaa-yen kem','The cocoa’s the best. The iced tea is salty.'),ga:'kem',na:'p_key.b',v:L('โกโก้หกสิบห้าบาทดีไหม','goh-gôh hòg-sìb-hâa bàad dee mái?','Is sixty-five baht all right for the cocoa?'),b:L('แพงไป ห้าสิบห้าดีกว่า','paeng bpai. hâa-sìb-hâa dee gwàa','That’s too much. Fifty-five is better.'),gb:'paeng',nb:'p_train.a',p:'maiq',
 end:'Fifty-five it is. Somebody put salt in the iced tea instead of sugar, and Pêe Wǎan has heard every word from behind the counter.'},
c_cakes:{a:L('ไม่ใช่ครับ อย่างละสิบชิ้น','mâi châi khráb. yàang-lá sìb chín','No. Ten pieces of each.'),ga:'chín',na:'p_hair.b',v:L('ป้าฟังผิด ลดให้ครึ่งราคานะ','bpâa fang pìd. lód hâi krûeng raa-kaa ná','I misheard you. I’ll let you have them half price.'),b:L('งั้นขายที่วัดดีไหมครับ','ngán kǎai têe wád dee mái khráb?','Then shall we sell them at the temple?'),gb:'wád',nb:'p_leak.a',p:'mai',
 end:'The temple, the school and the taxi rank. By four o’clock there are three cakes left, and Bpâa Nuan eats one of them.'},
c_inspect:{a:L('เชิญครับ ห้องครัวสะอาดมาก','choen khráb. hôhng-krua sà-àad mâag','Please come in. The kitchen is very clean.'),ga:'sà-àad',na:'p_hair.a',v:L('ป้ายห้ามสูบบุหรี่อยู่ไหนคะ','bpâai hâam-sùub-bù-rèe yùu nǎi khá?','Where is the no-smoking sign?'),b:L('ขอโทษครับ ผมจะติดวันนี้','kǒh-tôhd khráb. phǒm jà dtìd wan-née','I’m sorry. I’ll put one up today.'),gb:'dtìd',nb:'p_rash.b',p:'yuunai',
 end:'She says good morning to the shop dummy for the second time, writes something down very slowly, and passes you. One thing to improve: the sign.'},
c_opening:{a:L('ได้ครับ รอสักครู่นะครับ','dâai khráb. roh sàg-krûu ná khráb','Certainly. Just a moment, please.'),ga:'roh',na:'p_rash.a',v:L('มีแต่แบงก์พัน จ่ายยังไงดีคะ','mee dtàe báeng pan. jàai yang-ngai dee khá?','I’ve only got a thousand-baht note. How can I pay?'),b:L('จ่ายด้วยคิวอาร์โค้ดได้ครับ','jàai dûay kiw-aa-kóhd dâai khráb','You can pay with the QR code.'),gb:'kiw-aa-kóhd',nb:'p_hair.a',
 end:'The code works the second time. One coffee gets knocked over and you make another. Tomorrow, she says, she’s bringing the whole office.'},
c_review:{a:L('ขอโทษครับ ผมเข้าใจผิด','kǒh-tôhd khráb. phǒm kâo-jai-pìd','I’m sorry. I misunderstood.'),ga:'kâo-jai-pìd',na:'p_train.b',v:L('ไม่เป็นไรค่ะ หนูสนุกดี','mâi-bpen-rai khâ. nǔu sà-nùg dee','Never mind. I had fun, actually.'),b:L('ผมเลี้ยงโกโก้นะครับ','phǒm líang goh-gôh ná khráb','Let me treat you to a cocoa.'),gb:'líang',nb:'p_key.a',
 end:'Paid in salted cocoa, she says, would be fair. She won’t tell you what goes in the review, but she’s smiling as she types.'},
c_sums:{a:L('ไม่รู้ครับ ขาดทุนหรือเปล่า','mâi rúu khráb. kàad-tun rǔe bplào?','I don’t know. Did you make a loss?'),ga:'kàad-tun',na:'p_train.a',v:L('เปล่า กำไรสี่สิบบาท','bplào. gam-rai sèe-sìb bàad','No. A profit of forty baht.'),b:L('เก่งมาก เดือนแรกเองนะ','gèng mâag. duean râeg ayng ná','Well done. It’s only the first month.'),gb:'gèng',nb:'p_hair.a',p:'mai',
 end:'Forty baht, after the rent, the beans and the tax. She laughs, then cries, then wonders aloud what to spend it on.'},
c_party:{a:L('ไม่หัวเราะครับ มีอะไรเหรอ','mâi hǔa-róh khráb. mee à-rai rǒe?','I won’t laugh. What is it?'),ga:'hǔa-róh',na:'p_leak.b',v:L('เป็นหุ้นส่วนกับพี่ไหม','bpen hûn-sùan gàb pêe mái?','Will you be my business partner?'),b:L('เป็นสิ ฉลองกันเลย','bpen sì! chà-lǒhng gan loei!','Of course I will! Let’s celebrate!'),gb:'chà-lǒhng',nb:'p_hair.a',p:'mai',
 end:'From behind her back comes a paper cup with your name on it. She is already talking about a second branch.'},
cafe_step:{a:L('ขอบคุณครับ ทำไมพี่ลาออกล่ะ','kòhb-khun khráb. tam-mai pêe laa-òhg lâ?','Thank you. Why did you leave your job?'),ga:'laa-òhg',na:'salon.a',v:L('เบื่อตัวเลข แล้วเธอล่ะ','bùea dtua-lâyg. láew toe lâ?','I was tired of numbers. What about you?'),b:L('อยากเปิดร้านเหมือนกัน','yàag bpòed ráan mǔean-gan','I’d like to open a shop too.'),gb:'ráan',nb:'p_rash.a',
 end:'Then save six months’ rent first, she says. That’s the practical advice. The other advice is never to count ceiling tiles.'},
cafe_bag:{a:L('ครับ ขอดมกลิ่นหน่อย','khráb. kǒh dom glìn nòi','Yes. Could I smell it, please?'),ga:'glìn',na:'p_med.b',v:L('ชอบขมหรือเปรี้ยว','chôhb kǒm rǔe bprîaw?','Do you like it bitter or sour?'),b:L('ชอบขมครับ เอาถุงนี้','chôhb kǒm khráb. ao tǔng née','Bitter. I’ll take this bag.'),gb:'kǒm',nb:'p_key.a',p:'koh',
 end:'A small bag of the dark one, 180 baht. He tells you how to make it, twice, and asks you never to mention the microwave again.'},
// your partner's family
f_rehearse:{a:L('พร้อม เรียกยายว่าอะไร','próhm. rîag yaai wâa à-rai?','I’m ready. What do I call your grandmother?'),ga:'rîag',na:'p_leak.a',v:L('เรียกคุณยาย ไหว้ก่อนนะ','rîag khun yaai. wâi gòhn ná','Call her Khun Yaai. Greet her with a wâi first.'),b:L('ได้ ซ้อมอีกรอบนะ','dâai. sóhm ìig rôhb ná','OK. Let’s practise once more.'),gb:'sóhm',nb:'p_hair.a',
 end:'You practise until midnight. Every relative sounds exactly the same. It turns out that your partner is nervous as well.'},
f_yaai:{a:L('เป็นแฟนหลานยายครับ','bpen faen lǎan yaai khráb','I’m going out with your grandchild.'),ga:'faen',na:'mall.b',v:L('อ๋อ เจ็บขาไหมหนู','ǒh, jèb kǎa mái nǔu?','Oh! Do your legs hurt, dear?'),b:L('เจ็บนิดหน่อยครับยาย','jèb níd-nòi khráb yaai','A little, Grandma.'),gb:'níd-nòi',nb:'p_train.a',p:'maiq',
 end:'Stretch them out, she whispers, nobody’s looking. Then, out loud, so the whole room can hear: “This one’s all right.”'},
f_lunch:{a:L('อร่อยมากครับ ไม่เผ็ด','à-ròi mâag khráb. mâi pèd','It’s delicious. It isn’t too hot.'),ga:'pèd',na:'p_key.a',v:L('กินอีกนะลูก แม่ตักให้','gin ìig ná lûug. mâe dtàg hâi','Have some more, dear. I’ll serve you.'),b:L('อิ่มแล้วครับ แม่ฝีมือดีมาก','ìm láew khráb. mâe fěe-mue dee mâag','I’m full. You’re a wonderful cook.'),gb:'ìm',nb:'p_leak.a',p:'mai',
 end:'She puts the spoon down, very pleased. Your plate stays empty for nearly a minute.'},
f_album:{a:L('อยากรู้ครับ คนนี้ใคร','yàag rúu khráb. khon née krai?','Yes, I do. Who’s this?'),ga:'krai',na:'p_train.b',v:L('แฟนลูกไง ตอนเด็กขี้อายมาก','faen lûug ngai! dtohn-dèg kêe-aai mâag','That’s your partner! Very shy as a child.'),b:L('จะไม่บอกใครครับ','jà mâi bòhg krai khráb','I won’t tell anyone.'),gb:'bòhg',nb:'shop.a',p:'ja',
 end:'So she tells you the secret: at six, your partner ran away from home, got as far as the shop next door, and fell asleep behind the rice sacks.'},
f_fan:{a:L('ได้ครับพ่อ มีสนิมด้วย','dâai khráb pôh. mee sà-nǐm dûay','Yes, Dad. There’s some rust too.'),ga:'sà-nǐm',na:'p_card.b',v:L('ลองหมุนดู','lohng mǔn duu','Try turning it.'),b:L('หมุนได้แล้วครับพ่อ','mǔn dâai láew khráb pôh','It turns now, Dad.'),gb:'mǔn',nb:'p_rash.b',
 end:'The fan goes round. “Good,” says Pôh. And after a while: “When are you coming again?” That’s the most anyone has heard from him all day.'},
f_sunday:{a:L('ยังครับ หอมจังเลย','yang khráb. hǒhm jang loei','Not yet. It smells so good.'),ga:'hǒhm',na:'p_key.b',v:L('แม่ทอดปลา เอากลับบ้านด้วยนะ','mâe tôhd bplaa. ao glàb bâan dûay ná','I’m frying fish. Take some home too.'),b:L('เอาสองถุงพอครับแม่','ao sǒng tǔng poh khráb mâe','Two bags is enough, Mum.'),gb:'sǒng',nb:'p_leak.a',p:'count',
 end:'She had packed five. You settle on two, and a third that you only find when you get home.'}});
(MORE.gloss??=[]).push(`
mâe-náam|แม่น้ำ|river
hòg-sìb-hâa|หกสิบห้า|sixty-five
hâa-sìb-hâa|ห้าสิบห้า|fifty-five
hòg-lóm|หกล้ม|fall over
kâa-ohn-ngoen|ค่าโอนเงิน|cost of a transfer
dtua-lâyg|ตัวเลข|numbers; figures
`)
// CONTENT ONLY. Word families: words that share a part, so a new one can be guessed.
// Family: id | parts: the shared part or parts | about: one sentence on how it works
// Words: id|Thai|romanised|English|its parts, romanised=meaning, joined by +|example|romanised|English|note (optional)
{const words=t=>t.trim().split('\n').map(r=>{const [id,th,rom,en,parts,ex,exr,exe,note]=r.split('|');return {id,th,rom,en,note,parts:parts.split('+').map(p=>p.split('=')),ex:{th:ex,rom:exr,en:exe}}});
MORE.families=[
{id:'jai',parts:[{th:'ใจ',rom:'jai',en:'heart; mind'}],
 about:'Feelings and character. With jai at the end it’s usually how you feel. With jai at the front it’s usually what someone is like.',
 words:words(`
deejai|ดีใจ|dee-jai|glad|dee=good+jai=heart|ดีใจที่ได้เจอนะครับ|dee-jai têe dâai joe ná khráb|I’m glad to see you.
siajai|เสียใจ|sǐa-jai|sad; sorry|sǐa=broken, lost+jai=heart|เสียใจด้วยนะครับ|sǐa-jai dûay ná khráb|I’m so sorry to hear that.|For sympathy. To apologise, say kǒh-tôhd.
dtogjai|ตกใจ|dtòg-jai|startled|dtòg=fall+jai=heart|ตกใจหมดเลย|dtòg-jai mòd loei|You made me jump.
sonjai|สนใจ|sǒn-jai|interested in|sǒn=take notice+jai=mind|ผมสนใจห้องนี้ครับ|phǒm sǒn-jai hôhng née khráb|I’m interested in this room.
kaojai|เข้าใจ|kâo-jai|understand|kâo=enter+jai=mind|เข้าใจแล้วครับ|kâo-jai láew khráb|I understand now.
naejai|แน่ใจ|nâe-jai|sure|nâe=certain+jai=mind|แน่ใจไหมครับ|nâe-jai mái khráb|Are you sure?
dtangjai|ตั้งใจ|dtâng-jai|mean to; do on purpose|dtâng=set up+jai=mind|ขอโทษครับ ไม่ได้ตั้งใจ|kǒh-tôhd khráb. mâi dâai dtâng-jai|Sorry, I didn’t mean to.
jaidee|ใจดี|jai-dee|kind|jai=heart+dee=good|ป้าใจดีมาก|bpâa jai-dee mâag|Auntie is very kind.|Turn it round and you get dee-jai, glad.
jairohn|ใจร้อน|jai-róhn|hot-tempered; impatient|jai=heart+róhn=hot|เขาเป็นคนใจร้อน|káo bpen khon jai-róhn|He’s an impatient person.
jaiyen|ใจเย็น|jai-yen|calm; patient|jai=heart+yen=cool|ครูใจเย็นมาก|kruu jai-yen mâag|The teacher is very patient.|Say jai-yen-yen to calm someone down.
naamjai|น้ำใจ|náam-jai|kindness; generosity|náam=water+jai=heart|เขามีน้ำใจมาก|káo mee náam-jai mâag|She’s very kind and helpful.`)},
{id:'naam',parts:[{th:'น้ำ',rom:'náam',en:'water; liquid'}],
 about:'Almost anything liquid. At the front of a longer word it’s usually said short, as nám.',
 words:words(`
namkaeng|น้ำแข็ง|nám-kǎeng|ice|nám=water+kǎeng=hard|ไม่ใส่น้ำแข็งครับ|mâi sài nám-kǎeng khráb|No ice, please.
nambplaa|น้ำปลา|nám-bplaa|fish sauce|nám=liquid+bplaa=fish|เติมน้ำปลาอีกหน่อย|dtoem nám-bplaa ìig nòi|Add a bit more fish sauce.
namman|น้ำมัน|nám-man|oil; petrol|nám=liquid+man=oily|เติมน้ำมันก่อนนะ|dtoem nám-man gòhn ná|Let’s fill up with petrol first.
namsom|น้ำส้ม|nám-sôm|orange juice|nám=water+sôm=orange|ขอน้ำส้มแก้วหนึ่งครับ|kǒh nám-sôm gâew nùeng khráb|An orange juice, please.
namsub|น้ำซุป|nám-súb|broth|nám=water+súb=soup|น้ำซุปอร่อยมาก|nám-súb à-ròi mâag|The broth is delicious.
namdtaa|น้ำตา|nám-dtaa|tears|nám=water+dtaa=eye|น้ำตาไหลเลย|nám-dtaa lǎi loei|I had tears running down my face.
namhohm|น้ำหอม|nám-hǒhm|perfume|nám=water+hǒhm=smells nice|เขาชอบน้ำหอมกลิ่นนี้|káo chôhb nám-hǒhm glìn née|She likes the smell of this perfume.
namnag|น้ำหนัก|nám-nàg|weight|nám=water+nàg=heavy|น้ำหนักขึ้นสองกิโล|nám-nàg kûen sǒng gì-loh|I’ve put on two kilos.|No water in this one. The parts don’t always explain a word.`)},
{id:'rod',parts:[{th:'รถ',rom:'ród',en:'car; vehicle'}],
 about:'Anything on wheels, from a trolley to a train. The second part usually says what kind.',
 words:words(`
rodfai|รถไฟ|ród-fai|train|ród=vehicle+fai=fire|ไปรถไฟดีกว่า|bpai ród-fai dee gwàa|It’s better to go by train.|The first trains were steam trains, with a fire to heat the water.
rodfaifaa|รถไฟฟ้า|ród-fai-fáa|Skytrain; electric train|ród=vehicle+fai-fáa=electricity|นั่งรถไฟฟ้าเร็วกว่า|nâng ród-fai-fáa reo gwàa|Taking the Skytrain is faster.
rodmay|รถเมล์|ród-may|bus|ród=vehicle+may=mail (from English)|รถเมล์คันนี้ไปสยามไหมครับ|ród-may kan née bpai sà-yǎam mái khráb|Does this bus go to Siam?
roddtuu|รถตู้|ród-dtûu|minivan|ród=vehicle+dtûu=cupboard|เราเช่ารถตู้ไป|rao châo ród-dtûu bpai|We went in a hired minivan.
roddtid|รถติด|ród-dtìd|traffic jam|ród=car+dtìd=stuck|วันนี้รถติดมาก|wan-née ród-dtìd mâag|The traffic is terrible today.
rodpayaabaan|รถพยาบาล|ród-pá-yaa-baan|ambulance|ród=vehicle+pá-yaa-baan=nurse; to nurse|เรียกรถพยาบาลหน่อยครับ|rîag ród-pá-yaa-baan nòi khráb|Please call an ambulance.
rodken|รถเข็น|ród-kěn|trolley|ród=vehicle+kěn=push|ขอรถเข็นหน่อยครับ|kǒh ród-kěn nòi khráb|Could I have a trolley, please?|Also a pushchair, a wheelchair or a street food cart.
rodtua|รถทัวร์|ród-tua|long-distance coach|ród=vehicle+tua=tour (from English)|รถทัวร์ออกกี่โมงครับ|ród-tua òhg gèe mohng khráb|What time does the coach leave?`)},
{id:'hohng',parts:[{th:'ห้อง',rom:'hôhng',en:'room'}],
 about:'Most rooms are hôhng plus what you do in it or what it’s for.',
 words:words(`
hohngnaam|ห้องน้ำ|hôhng-náam|bathroom; toilet|hôhng=room+náam=water|ห้องน้ำอยู่ไหนครับ|hôhng-náam yùu nǎi khráb|Where’s the toilet, please?
hohngnohn|ห้องนอน|hôhng-nohn|bedroom|hôhng=room+nohn=sleep|มีกี่ห้องนอนครับ|mee gèe hôhng-nohn khráb|How many bedrooms does it have?
hohngkrua|ห้องครัว|hôhng-krua|kitchen|hôhng=room+krua=kitchen|ห้องครัวเล็กไปหน่อย|hôhng-krua lég bpai nòi|The kitchen is a bit small.
hohngnanglen|ห้องนั่งเล่น|hôhng-nâng-lên|living room|hôhng=room+nâng-lên=sit and relax|พ่ออยู่ในห้องนั่งเล่น|pôh yùu nai hôhng-nâng-lên|Dad’s in the living room.
hohngrian|ห้องเรียน|hôhng-rian|classroom|hôhng=room+rian=study|ครูอยู่ในห้องเรียน|kruu yùu nai hôhng-rian|The teacher is in the classroom.
hohngbprachum|ห้องประชุม|hôhng-bprà-chum|meeting room|hôhng=room+bprà-chum=hold a meeting|ห้องประชุมอยู่ชั้นสาม|hôhng-bprà-chum yùu chán sǎam|The meeting room is on the third floor.
hohnglohng|ห้องลอง|hôhng-lohng|fitting room|hôhng=room+lohng=try|ห้องลองอยู่ตรงไหนครับ|hôhng-lohng yùu dtrong nǎi khráb|Where’s the fitting room, please?
hohngwaang|ห้องว่าง|hôhng-wâang|vacant room|hôhng=room+wâang=free|มีห้องว่างไหมครับ|mee hôhng-wâang mái khráb|Do you have any rooms free?
hohngchugchoen|ห้องฉุกเฉิน|hôhng-chùg-chǒen|accident and emergency|hôhng=room+chùg-chǒen=emergency|ห้องฉุกเฉินไปทางไหนครับ|hôhng-chùg-chǒen bpai taang nǎi khráb|Which way is accident and emergency?`)},
{id:'tee',parts:[{th:'ที่',rom:'têe',en:'place; thing for'}],
 about:'Put têe in front of an action and you usually get the place where you do it, or the thing you do it with. A few words have a thing after têe instead.',
 words:words(`
teejohdrod|ที่จอดรถ|têe-jòhd-ród|parking space|têe=place+jòhd=park+ród=car|มีที่จอดรถไหมครับ|mee têe-jòhd-ród mái khráb|Is there anywhere to park?
teenohn|ที่นอน|têe-nohn|mattress; bed|têe=place+nohn=sleep|ที่นอนนุ่มมาก|têe-nohn nûm mâag|The mattress is very soft.
teenang|ที่นั่ง|têe-nâng|seat|têe=place+nâng=sit|มีที่นั่งว่างไหมครับ|mee têe-nâng wâang mái khráb|Are there any free seats?
teeyuu|ที่อยู่|têe-yùu|address|têe=place+yùu=be, live|ส่งที่อยู่มาหน่อยครับ|sòng têe-yùu maa nòi khráb|Send me the address, please.
teetamngaan|ที่ทำงาน|têe-tam-ngaan|workplace|têe=place+tam-ngaan=work|ที่ทำงานไกลบ้านมาก|têe-tam-ngaan glai bâan mâag|My workplace is a long way from home.
teechaad|ที่ชาร์จ|têe-cháad|charger|têe=thing for+cháad=charge|ขอยืมที่ชาร์จหน่อยครับ|kǒh yuem têe-cháad nòi khráb|Could I borrow a charger?
teebpoedkuad|ที่เปิดขวด|têe-bpòed-kùad|bottle opener|têe=thing for+bpòed=open+kùad=bottle|มีที่เปิดขวดไหมครับ|mee têe-bpòed-kùad mái khráb|Have you got a bottle opener?
teedin|ที่ดิน|têe-din|land|têe=place+din=soil|เขามีที่ดินเยอะ|káo mee têe-din yóe|He owns a lot of land.`)},
{id:'kwaam',parts:[{th:'ความ',rom:'kwaam',en:'-ness'},{th:'การ',rom:'gaan',en:'-ing'}],
 about:'These two turn words into things. As a rule, kwaam goes with qualities and feelings, and gaan goes with actions.',
 words:words(`
kwaamsug|ความสุข|kwaam-sùg|happiness|kwaam=-ness+sùg=happy|ขอให้มีความสุขนะครับ|kǒh hâi mee kwaam-sùg ná khráb|I hope you’ll be very happy.
kwaamrag|ความรัก|kwaam-rág|love|kwaam=-ness+rág=to love|เพลงนี้เกี่ยวกับความรัก|playng née gìaw-gàb kwaam-rág|This song is about love.
kwaamjing|ความจริง|kwaam-jing|truth|kwaam=-ness+jing=true|พูดความจริงเถอะ|pûud kwaam-jing tòe|Just tell the truth.
kwaamruu|ความรู้|kwaam-rúu|knowledge|kwaam=-ness+rúu=know|เขามีความรู้เยอะ|káo mee kwaam-rúu yóe|He knows a great deal.
kwaamkid|ความคิด|kwaam-kíd|idea; thought|kwaam=-ness+kíd=think|เป็นความคิดที่ดีครับ|bpen kwaam-kíd têe dee khráb|That’s a good idea.
kwaamfan|ความฝัน|kwaam-fǎn|dream|kwaam=-ness+fǎn=to dream|มันเป็นความฝันของผม|man bpen kwaam-fǎn kǒhng phǒm|It’s my dream.
gaanbaan|การบ้าน|gaan-bâan|homework|gaan=-ing; work+bâan=home|ยังไม่ได้ทำการบ้านเลย|yang mâi dâai tam gaan-bâan loei|I haven’t done my homework yet.|An older meaning: here gaan is “work”.
gaandoentaang|การเดินทาง|gaan-doen-taang|travelling|gaan=-ing+doen-taang=travel|การเดินทางใช้เวลานาน|gaan-doen-taang chái way-laa naan|The journey takes a long time.
gaanrian|การเรียน|gaan-rian|studying; studies|gaan=-ing+rian=study|การเรียนเป็นยังไงบ้าง|gaan-rian bpen yang-ngai bâang|How are your studies going?`)},
{id:'chaang',parts:[{th:'ช่าง',rom:'châang',en:'skilled worker'},{th:'นัก',rom:'nág',en:'person who does it a lot'},{th:'คน',rom:'khon',en:'person'}],
 about:'Three ways to name people by what they do. A châang works with their hands, a nág does it as a job or a serious interest, and khon is any person.',
 words:words(`
chaangfai|ช่างไฟ|châang-fai|electrician|châang=skilled worker+fai=electricity|เรียกช่างไฟมาดูหน่อย|rîag châang-fai maa duu nòi|Get an electrician to look at it.
changbpaa|ช่างประปา|châang-bprà-bpaa|plumber|châang=skilled worker+bprà-bpaa=mains water|ต้องเรียกช่างประปา|dtông rîag châang-bprà-bpaa|We’ll have to call a plumber.
chaangdtadphom|ช่างตัดผม|châang-dtàd-phǒm|barber; hairdresser|châang=skilled worker+dtàd-phǒm=cut hair|ช่างตัดผมคนนี้เก่งมาก|châang-dtàd-phǒm khon née gèng mâag|This barber is very good.
chaangpaab|ช่างภาพ|châang-pâab|photographer|châang=skilled worker+pâab=picture|พี่เขาเป็นช่างภาพ|pêe káo bpen châang-pâab|He’s a photographer.
nagrian|นักเรียน|nág-rian|pupil; school student|nág=person who does+rian=study|นักเรียนกลับบ้านแล้ว|nág-rian glàb bâan láew|The pupils have gone home.
nagrohng|นักร้อง|nág-róhng|singer|nág=person who does+róhng=sing|นักร้องคนนี้เสียงดีมาก|nág-róhng khon née sǐang dee mâag|This singer has a great voice.
nagtohngtiaw|นักท่องเที่ยว|nág-tôhng-tîaw|tourist|nág=person who does+tôhng-tîaw=travel for fun|ที่นี่นักท่องเที่ยวเยอะ|têe-nêe nág-tôhng-tîaw yóe|There are lots of tourists here.
khonkab|คนขับ|khon-kàb|driver|khon=person+kàb=drive|คนขับใจดีมาก|khon-kàb jai-dee mâag|The driver was very kind.
khonkai|คนไข้|khon-kâi|patient|khon=person+kâi=fever|วันนี้คนไข้เยอะมาก|wan-née khon-kâi yóe mâag|There are a lot of patients today.
khonkaai|คนขาย|khon-kǎai|seller|khon=person+kǎai=sell|ถามคนขายก่อน|tǎam khon-kǎai gòhn|Ask the seller first.`)},
{id:'raan',parts:[{th:'ร้าน',rom:'ráan',en:'shop'}],
 about:'Every shop, café and restaurant is ráan plus what it sells or does.',
 words:words(`
raanaahaan|ร้านอาหาร|ráan-aa-hǎan|restaurant|ráan=shop+aa-hǎan=food|แถวนี้มีร้านอาหารไหมครับ|tǎew-née mee ráan-aa-hǎan mái khráb|Is there a restaurant near here?
raangaafae|ร้านกาแฟ|ráan-gaa-fae|café|ráan=shop+gaa-fae=coffee|เจอกันที่ร้านกาแฟนะ|joe gan têe ráan-gaa-fae ná|See you at the café.
raankaaiyaa|ร้านขายยา|ráan-kǎai-yaa|pharmacy|ráan=shop+kǎai=sell+yaa=medicine|ร้านขายยาปิดกี่โมงครับ|ráan-kǎai-yaa bpìd gèe mohng khráb|What time does the pharmacy close?
raanguaydtiaw|ร้านก๋วยเตี๋ยว|ráan-gǔay-dtǐaw|noodle shop|ráan=shop+gǔay-dtǐaw=noodles|ร้านก๋วยเตี๋ยวร้านนี้อร่อยมาก|ráan-gǔay-dtǐaw ráan née à-ròi mâag|This noodle shop is really good.
raandtadphom|ร้านตัดผม|ráan-dtàd-phǒm|barber’s; hairdresser’s|ráan=shop+dtàd-phǒm=cut hair|วันนี้ร้านตัดผมปิด|wan-née ráan-dtàd-phǒm bpìd|The barber’s is closed today.
raannangsue|ร้านหนังสือ|ráan-nǎng-sǔe|bookshop|ráan=shop+nǎng-sǔe=book|ร้านหนังสืออยู่ชั้นสอง|ráan-nǎng-sǔe yùu chán sǒng|The bookshop is on the second floor.
raansagpaa|ร้านซักผ้า|ráan-ság-pâa|laundry|ráan=shop+ság-pâa=wash clothes|แถวนี้มีร้านซักผ้าไหมครับ|tǎew-née mee ráan-ság-pâa mái khráb|Is there a laundry near here?
raandohgmai|ร้านดอกไม้|ráan-dòhg-mái|flower shop|ráan=shop+dòhg-mái=flower|ร้านดอกไม้อยู่ข้างวัด|ráan-dòhg-mái yùu kâang wád|The flower shop is next to the temple.`)},
{id:'krueang',parts:[{th:'เครื่อง',rom:'krûeang',en:'machine; set of things'}],
 about:'Usually a machine, followed by what it does. In a few words it means a set of things instead.',
 words:words(`
krueangsagpaa|เครื่องซักผ้า|krûeang-ság-pâa|washing machine|krûeang=machine+ság-pâa=wash clothes|เครื่องซักผ้าเสียครับ|krûeang-ság-pâa sǐa khráb|The washing machine is broken.
krueangbin|เครื่องบิน|krûeang-bin|plane|krûeang=machine+bin=fly|เครื่องบินออกกี่โมงครับ|krûeang-bin òhg gèe mohng khráb|What time does the plane leave?
krueangbpan|เครื่องปั่น|krûeang-bpàn|blender|krûeang=machine+bpàn=spin, blend|เครื่องปั่นเสียงดังมาก|krûeang-bpàn sǐang dang mâag|The blender is very loud.
krueangchong|เครื่องชงกาแฟ|krûeang-chong-gaa-fae|coffee machine|krûeang=machine+chong=brew+gaa-fae=coffee|ที่ทำงานมีเครื่องชงกาแฟ|têe-tam-ngaan mee krûeang-chong-gaa-fae|There’s a coffee machine at work.
krueangkidlayg|เครื่องคิดเลข|krûeang-kíd-lâyg|calculator|krûeang=machine+kíd=think+lâyg=number|ขอยืมเครื่องคิดเลขหน่อยครับ|kǒh yuem krûeang-kíd-lâyg nòi khráb|Could I borrow a calculator?
krueangduem|เครื่องดื่ม|krûeang-dùem|drinks|krûeang=set of things+dùem=drink|รับเครื่องดื่มอะไรดีคะ|ráb krûeang-dùem à-rai dee khá|What would you like to drink?
krueangkian|เครื่องเขียน|krûeang-kǐan|stationery|krûeang=set of things+kǐan=write|เครื่องเขียนอยู่ชั้นสอง|krûeang-kǐan yùu chán sǒng|Stationery is on the second floor.
krueangbprung|เครื่องปรุง|krûeang-bprung|seasonings|krûeang=set of things+bprung=season|เครื่องปรุงอยู่บนโต๊ะ|krûeang-bprung yùu bon dtó|The seasonings are on the table.`)},
{id:'dtuu',parts:[{th:'ตู้',rom:'dtûu',en:'cupboard; cabinet'}],
 about:'Anything like a cupboard or a big box you put things in or get things out of.',
 words:words(`
dtuuyen|ตู้เย็น|dtûu-yen|fridge|dtûu=cupboard+yen=cold|นมอยู่ในตู้เย็น|nom yùu nai dtûu-yen|The milk is in the fridge.
dtuusueapaa|ตู้เสื้อผ้า|dtûu-sûea-pâa|wardrobe|dtûu=cupboard+sûea-pâa=clothes|แขวนไว้ในตู้เสื้อผ้า|kwǎen wái nai dtûu-sûea-pâa|Hang it in the wardrobe.
dtuubplaa|ตู้ปลา|dtûu-bplaa|fish tank|dtûu=cabinet+bplaa=fish|ต้องล้างตู้ปลาแล้ว|dtông láang dtûu-bplaa láew|The fish tank needs cleaning.
dtuujodmaai|ตู้จดหมาย|dtûu-jòd-mǎai|letterbox|dtûu=cabinet+jòd-mǎai=letter|ในตู้จดหมายไม่มีอะไร|nai dtûu-jòd-mǎai mâi mee à-rai|There’s nothing in the letterbox.
dtuuatm|ตู้เอทีเอ็ม|dtûu-ay-tee-em|cash machine|dtûu=cabinet+ay-tee-em=ATM|แถวนี้มีตู้เอทีเอ็มไหมครับ|tǎew-née mee dtûu-ay-tee-em mái khráb|Is there a cash machine near here?
tuukaai|ตู้ขายตั๋ว|dtûu-kǎai-dtǔa|ticket machine|dtûu=cabinet+kǎai=sell+dtǔa=ticket|ซื้อที่ตู้ขายตั๋วได้เลย|súe têe dtûu-kǎai-dtǔa dâai loei|You can buy one at the ticket machine.
dtuunangsue|ตู้หนังสือ|dtûu-nǎng-sǔe|bookcase|dtûu=cupboard+nǎng-sǔe=book|ตู้หนังสือเต็มแล้ว|dtûu-nǎng-sǔe dtem láew|The bookcase is full.
dtuuchae|ตู้แช่|dtûu-châe|drinks chiller (in a shop)|dtûu=cabinet+châe=keep chilled; soak|น้ำอยู่ในตู้แช่|náam yùu nai dtûu-châe|The water is in the chiller.`)},
{id:'naa',parts:[{th:'หน้า',rom:'nâa',en:'face; front; season; page'}],
 about:'A face, the front of something, a page or a time of year. The other part tells you which.',
 words:words(`
naarohn|หน้าร้อน|nâa-róhn|hot season|nâa=season+róhn=hot|หน้าร้อนปีนี้ร้อนมาก|nâa-róhn bpee née róhn mâag|This year’s hot season is really hot.
naafon|หน้าฝน|nâa-fǒn|rainy season|nâa=season+fǒn=rain|หน้าฝนต้องมีร่ม|nâa-fǒn dtông mee rôm|You need an umbrella in the rainy season.
naanaao|หน้าหนาว|nâa-nǎao|cool season|nâa=season+nǎao=cold|หน้าหนาวอากาศดี|nâa-nǎao aa-gàad dee|The weather is lovely in the cool season.
naabaan|หน้าบ้าน|nâa-bâan|in front of the house|nâa=front+bâan=house|จอดหน้าบ้านได้เลย|jòhd nâa-bâan dâai loei|You can park in front of the house.
kaangnaa|ข้างหน้า|kâang-nâa|up ahead; in front|kâang=side+nâa=front|จอดข้างหน้าครับ|jòhd kâang-nâa khráb|Stop just up ahead, please.
naajoh|หน้าจอ|nâa-joh|screen|nâa=front+joh=screen|หน้าจอแตกแล้ว|nâa-joh dtàeg láew|The screen has cracked.
naadtaa|หน้าตา|nâa-dtaa|looks; appearance|nâa=face+dtaa=eye|เขาหน้าตาดีมาก|káo nâa-dtaa dee mâag|He’s very good-looking.
naamaa|หน้าม้า|nâa-máa|fringe (hair)|nâa=face+máa=horse|ตัดหน้าม้าด้วยไหมคะ|dtàd nâa-máa dûay mái khá|Shall I cut your fringe too?
naaraeg|หน้าแรก|nâa-râeg|first page|nâa=page+râeg=first|ดูหน้าแรกก่อน|duu nâa-râeg gòhn|Look at the first page first.`)},
{id:'kohng',parts:[{th:'ของ',rom:'kǒhng',en:'things'}],
 about:'Things of one kind: things to eat, things to play with, things to give.',
 words:words(`
kohnggin|ของกิน|kǒhng-gin|things to eat|kǒhng=things+gin=eat|ซื้อของกินมาเยอะเลย|súe kǒhng-gin maa yóe loei|I’ve bought lots of things to eat.
kohngkwan|ของขวัญ|kǒhng-kwǎn|present; gift|kǒhng=things+kwǎn=spirit; morale|ซื้อของขวัญให้แม่|súe kǒhng-kwǎn hâi mâe|I’m buying a present for Mum.
kohngfaag|ของฝาก|kǒhng-fàag|small gift from a trip|kǒhng=things+fàag=leave with someone|มีของฝากมาให้|mee kǒhng-fàag maa hâi|I’ve brought you something from my trip.
kohnglen|ของเล่น|kǒhng-lên|toy|kǒhng=things+lên=play|เก็บของเล่นด้วยนะ|gèb kǒhng-lên dûay ná|Put your toys away, please.
kohngwaan|ของหวาน|kǒhng-wǎan|dessert|kǒhng=things+wǎan=sweet|รับของหวานไหมคะ|ráb kǒhng-wǎan mái khá|Would you like dessert?
kohngsod|ของสด|kǒhng-sòd|fresh food|kǒhng=things+sòd=fresh|ของสดอยู่ข้างใน|kǒhng-sòd yùu kâang-nai|The fresh food is inside.
kohnggao|ของเก่า|kǒhng-gào|old things; antiques|kǒhng=things+gào=old|ร้านนี้ขายของเก่า|ráan née kǎai kǒhng-gào|This shop sells old things.
kohngtae|ของแท้|kǒhng-táe|the real thing, not a fake|kǒhng=things+táe=genuine|ของแท้ไหมครับ|kǒhng-táe mái khráb|Is it genuine?`)},
];
(MORE.gloss??=[]).push(MORE.families.flatMap(f=>[...f.parts,...f.words]).map(w=>`${w.rom}|${w.th}|${w.en}`).join('\n'));
}
(MORE.gloss??=[]).push(`nág|นัก|person who does something a lot or as a job
châo|เช่า|rent; hire
tǎew-née|แถวนี้|around here
láang|ล้าง|wash; clean
kâang-nai|ข้างใน|inside
dtàeg|แตก|crack; break`);
// CONTENT ONLY. The rest of the side story about your partner's family: what each episode opens and closes with, the scenes, what each character knows, examples and notes for its words.
// Scene lines are written as in cafe.js. {N}, {he}, {him}, {his} and {gender} are filled in by src/51-family.js.
MORE.family={eps:{
 invite:{story:'Breakfast, on a Monday. {N} says it without looking up, the way other people mention the weather. Everybody will be there on Saturday: mother, father, grandmother and one aunt. You’ve been going out for a year. You have five days.',
  intro:L('แม่อยากเจอเธอ เสาร์นี้ว่างไหม','mâe yàag joe toe. sǎo née wâang mái?','Mum wants to meet you. Are you free this Saturday?'),
  outro:L('ไม่ต้องกลัวนะ แม่ใจดี พ่อแค่ไม่ค่อยพูด','mâi dtông glua ná. mâe jai-dee. pôh kâe mâi kôi pûud','Don’t be scared. Mum’s kind. Dad just doesn’t say much.')},
 shoes:{story:'An old wooden house down a narrow soi in Bangkok, with a green gate. You rehearse one more time outside it, out loud. Then you take off your shoes and line them up neatly. When you look back, there’s only one. Inside, four people are looking at you, and three of them are smiling.',
  intro:L('มาถึงแล้วเหรอ เข้ามาเลยลูก','maa tǔeng láew rǒe? kâo maa loei lûug','You’re here? Come in, dear.'),
  outro:L('นั่งสบายๆก็ได้ เดี๋ยวเหน็บกิน','nâng sà-baai-sà-baai gôh dâai. dǐaw nèb gin','Sit however you like. You’ll get pins and needles.')},
 rice:{story:'Nine dishes, laid out on the mat. Everyone has an old enamel plate with their name painted on it. Yours is glass, and kept for visitors. Each time you finish something, there’s more of it. You work out, too late, that an empty plate is a request.',
  intro:L('กินข้าวกัน ตักเลยลูก ไม่ต้องเกรงใจ','gin kâaw gan. dtàg loei lûug. mâi dtông grayng-jai','Let’s eat. Help yourself, dear. Don’t be shy.'),
  outro:L('กินเก่งจริงๆ คราวหน้าแม่ทำเยอะกว่านี้','gin gèng jing-jing! kraao-nâa mâe tam yóe gwàa née','What a good eater! I’ll make more next time.')},
 questions:{story:'Bpâa Jǔm sits down next to you with a photo album and no shame at all. {N} remembers something urgent in the kitchen.',
  intro:L('คบกันนานหรือยัง เงินเดือนเท่าไหร่','kób gan naan rǔe yang? ngoen-duean tâo-rài?','Been together long? What’s your salary?'),
  outro:L('ตอบเก่งนะ ป้าไม่ถามแล้วก็ได้','dtòhb gèng ná! bpâa mâi tǎam láew gôh dâai','Clever answers! All right, I’ll stop asking.')},
 fan:{story:'It’s three in the afternoon, and the fan has stopped. Pôh has been looking at it for an hour. He hasn’t said a word to you all day. Now he holds out a screwdriver.',
  intro:L('ซ่อมพัดลมเป็นไหม','sôhm pád-lom bpen mái?','Can you mend a fan?'),
  outro:L('จานนี้ของลูกนะ คราวหน้ามาอีก','jaan née kǒhng lûug ná. kraao-nâa maa ìig','This plate is yours, dear. Come again.')}},
talks:{
 f_rehearse:{you:'Wednesday evening, on the sofa. {N} is going to be everyone in the family, one at a time, so that you can practise.',idea:'Ask what to call the grandmother, or practise saying who you are.',
  brief:'You are {N}, {gender}, the learner’s partner of one year: calm, funny and fond of them. You call the learner เธอ and yourself เรา, and speak casually, almost without ครับ or ค่ะ. On Saturday you are taking the learner to meet your family. Tonight you help them rehearse by playing one relative at a time, and you say in one or two words who you are now (for example แม่นะ or ป้านะ). Start as the aunt, who asks how long you have been going out. Then the grandmother, who is hard of hearing. Your facts: greet the grandmother first; sit on the mat; your father hardly speaks and it means nothing. Your impressions all sound the same, and you know it. If the learner is nervous, admit that you are too.',
  open:L('ป้าจะถามเยอะนะ พร้อมไหม','bpâa jà tǎam yóe ná. próhm mái?','My aunt will ask a lot of questions. Ready?')},
 f_yaai:{you:'You’re on the mat. Khun Yaai has moved closer, to have a proper look at you.',idea:'Say who you are, then say it again, more simply.',
  brief:'You are Khun Yaai, 84, grandmother of {N}. You are hard of hearing when it suits you, sharp as a needle, and everyone in the family waits to see what you think. You call yourself ยาย and the learner หนู. You mishear the learner’s first answer as something ordinary and slightly absurd, and ask again; when they put it more simply, you understand. Never mishear more than twice. Ask who they are, whose partner they are, and whether their legs hurt from sitting พับเพียบ. If they are polite, tell them quietly to stretch their legs. If they ask about you, say you have sat on this same mat since before their partner was born. End by deciding that you like them, and say so in very few words.',
  open:L('หนูเป็นใครลูก พูดดังๆนะ','nǔu bpen krai lûug? pûud dang-dang ná','Who are you, dear? Speak up.')},
 f_lunch:{you:'Your plate was empty for about four seconds. Mâe Ohn is holding the rice spoon.',idea:'Say which dish you like best, or that you’re full.',
  brief:'You are Mâe Ohn, 61, mother of {N}: kind, quick, and unable to see an empty plate without filling it. You call yourself แม่ and the learner ลูก. You cooked nine dishes, among them แกงส้ม, ไข่เจียว, น้ำพริก and ปลาร้า. You keep offering more. The first time they refuse, you offer something smaller; only a refusal that is warm and praises the food stops you. If they ask what is in a dish, tell them one ingredient at a time. You are pleased when they say something true about the food rather than just อร่อย. Let slip that {N} asked you to make it less hot today.',
  open:L('อร่อยไหมลูก เผ็ดไปหรือเปล่า','à-ròi mái lûug? pèd bpai rǔe bplào?','Is it good, dear? Is it too hot?')},
 f_album:{you:'Bpâa Jǔm has put the album on your knees, so you can’t get up.',idea:'Ask who somebody in a photo is, or what {N} was like as a child.',
  brief:'You are Bpâa Jǔm, 58, aunt of {N} and older sister of nobody who will admit it: nosy, loud, generous, and impossible to offend. You call yourself ป้า and the learner ลูก. You are showing the learner old photos. {N} was shy as a child and cried in every picture. Your secret: at the age of six, {N} ran away from home, got as far as the shop next door, and was found asleep behind the rice sacks. Make them promise not to repeat it. In between, slip in a personal question, such as whether they were single for long or how many children they want, and let them change the subject if they do it cleverly. Never be unkind.',
  open:L('ป้ามีความลับ อยากรู้ไหม','bpâa mee kwaam-láb. yàag rúu mái?','I’ve got a secret. Do you want to know?')},
 f_fan:{you:'You’re on the floor with Pôh and a fan in pieces. He has said four words since lunch.',idea:'Tell him what you can see, or ask what to do next.',
  brief:'You are the father of {N}, 66, a retired bus mechanic. Everyone calls you พ่อ. You use very few words: most of your lines are one to four words, such as จับไว้, หมุนดู, or ดี. You are not cold, only shy, and you like the learner more with every question they ask. You are mending an old fan together: a blade is stuck and the shaft is rusty. Ask them to hold something, to turn the blade, to say whether there is rust. Halfway through, admit that you heard them rehearsing outside the gate this morning. When it turns at last, say something kind, in your own short way, and ask when they are coming again.',
  open:L('จับตรงนี้หน่อย','jàb dtrong-née nòi','Hold this here.')},
 f_sunday:{you:'You were passing, more or less. The gate is open, and something is frying.',idea:'Ask what smells so good.',
  brief:'You are Mâe Ohn, 61, mother of {N}, the learner’s partner. The learner has met the family and has dropped in alone. You call yourself แม่ and the learner ลูก. You are delighted and pretend not to be. You are making one dish, which you choose, and you teach it to them one step at a time if they ask. You are also filling bags for them to take home, too many. Let them bargain you down to something they can carry. Ask when they are both coming next.',
  open:L('อ้าว มาพอดีเลย กินข้าวหรือยัง','âaw, maa poh-dee loei! gin kâaw rǔe yang?','Oh, perfect timing! Have you eaten yet?')}},
scenes:{
 f_gift:{title:'Something to bring',lines:[
  ['faen',L('ซื้ออะไรไปฝากแม่ดี','súe à-rai bpai fàag mâe dee?','What shall we take Mum?')],
  ['You’re at the market. The whole row smells of durian, which Khun Yaai loves. Suggest it.',
   L('ซื้อทุเรียนดีไหม คุณยายชอบ','súe tú-rian dee mái? khun yaai chôhb','How about durian? Your grandmother likes it.'),
   [L('ซื้อทุเรียนทำไม คุณยายไม่ชอบ','súe tú-rian tam-mai? khun yaai mâi chôhb','Why buy durian? Your grandmother doesn’t like it.'),'dee mái suggests something. tam-mai asks why, as if it were a bad idea.'],
   [L('คุณยายเป็นทุเรียนไหม','khun yaai bpen tú-rian mái?','Is your grandmother a durian?'),'Let’s hope this never reaches her. To suggest buying something, start with súe and end with dee mái.']],
  ['faen',L('เอาขึ้นรถไฟฟ้าไม่ได้นะ','ao kûen ród-fai-fáa mâi dâai ná','You can’t take it on the Skytrain.')],
  ['That’s true. There’s a sign with a picture. Ask which fruit {his} mother likes.',
   L('แม่ชอบผลไม้อะไร','mâe chôhb pǒn-lá-mái à-rai?','What fruit does your mum like?'),
   [L('แม่ขายผลไม้อะไร','mâe kǎai pǒn-lá-mái à-rai?','What fruit does your mum sell?'),'kǎai is sell. What she likes is chôhb.'],
   [L('แม่ชอบผลไม้ไหม','mâe chôhb pǒn-lá-mái mái?','Does your mum like fruit?'),'That gets you a yes or a no. To find out which fruit, end with à-rai.']],
  ['faen',L('มะม่วง แต่ต้องสวยๆนะ','má-mûang. dtàe dtông sǔay-sǔay ná','Mangoes. But they have to be nice ones.')],
  ['One basket of nice mangoes, tied with a ribbon. That leaves the hard part. Ask {him} to help you rehearse.',
   L('ช่วยซ้อมกับผมหน่อย','chûay sóhm gàb phǒm nòi','Help me rehearse, will you?'),
   [L('ช่วยซ่อมผมหน่อย','chûay sôhm phǒm nòi','Help mend me, will you?'),'Falling, sôhm is mend. High, sóhm is rehearse. You’ll need both before Saturday is over.'],
   [L('ผมซ้อมเสร็จแล้ว','phǒm sóhm sèd láew','I’ve finished rehearsing.'),'You haven’t said a word yet. sèd láew means it’s done.']],
  ['faen',L('ได้ เราเป็นแม่นะ สวัสดีจ้ะ','dâai. rao bpen mâe ná. sà-wàd-dee jâ','All right. I’m Mum. Hello, dear.')]]},
 f_greet:{title:'Who first?',lines:[
  ['ohn',L('วางรองเท้าไว้ตรงนี้นะลูก','waang rohng-táao wái dtrong-née ná lûug','Leave your shoes here, dear.')],
  ['The whole family is sitting in the front room. You put your palms together and bow your head. Who do you greet first?',
   L('สวัสดีครับคุณยาย','sà-wàd-dee khráb khun yaai','Hello, Grandma.'),
   [L('สวัสดีครับคุณพ่อ','sà-wàd-dee khráb khun pôh','Hello, sir (to the father).'),'He’s older than you, but Khun Yaai is older than everyone. Start with the eldest.'],
   [L('สวัสดีครับทุกคน','sà-wàd-dee khráb túg khon','Hello, everybody.'),'Friendly, but it’s one hello for four people. Give the eldest a greeting of her own first.']],
  ['ohn',L('ซื้ออะไรมาลูก ไม่ต้องลำบาก','súe à-rai maa lûug? mâi dtông lam-bàag','What have you brought, dear? You shouldn’t have.')],
  ['Hand Mâe Ohn the mangoes.',
   L('นี่ของฝากครับคุณแม่','nêe kǒhng-fàag khráb khun mâe','This is for you, Khun Mâe.'),
   [L('เอาไปเลยครับ','ao bpai loei khráb','Just take it.'),'It sounds as if you want to get rid of them. Say what they are: kǒhng-fàag, something brought for her.'],
   [L('ซื้อมาแพงมากครับ','súe maa paeng mâag khráb','They cost a lot.'),'Now she has to feel guilty. The price stays between you and the market.']],
  ['yaaip',L('อะไรนะ พูดดังๆหน่อย','à-rai ná? pûud dang-dang nòi','What’s that? Speak up a bit.')],
  ['Khun Yaai is leaning towards you. You haven’t said anything to her since hello. Say sorry, and that you’re glad to meet her.',
   L('ขอโทษครับคุณยาย ยินดีที่ได้รู้จักครับ','kǒh-tôhd khráb khun yaai. yin-dee têe dâai rúu-jàg khráb','Sorry, Grandma. It’s nice to meet you.'),
   [L('ไม่มีอะไรครับ','mâi mee à-rai khráb','It’s nothing.'),'Now she’s sure that it was something.'],
   [L('คุณยายหูตึงเหรอครับ','khun yaai hǔu-dtueng rǒe khráb?','Are you hard of hearing, Grandma?'),'True, and nobody has said it to her face since 1998. The room goes quiet, except for the dog.']],
  ['yaaip',L('อ๋อ แฟนใครนะ','ǒh, faen krai ná?','Oh. Whose other half, sorry?')],
  ['There’s a space on the mat, on the far side of everyone’s knees. You stoop as you go past. What do you say?',
   L('ขอโทษครับ ขอผ่านหน่อยครับ','kǒh-tôhd khráb. kǒh pàan nòi khráb','Excuse me, may I get past?'),
   [L('หลบหน่อยครับ','lòb nòi khráb','Move out of the way, please.'),'An order is still an order with khráb on the end. Ask with kǒh.'],
   [L('ผมไปแล้วนะครับ','phǒm bpai láew ná khráb','I’m off now.'),'Mâe Ohn gets up to fetch your one shoe. To get past, it’s pàan.']],
  ['ohn',L('นั่งบนเสื่อเลยลูก','nâng bon sùea loei lûug','Sit on the mat, dear.')]]},
 f_table:{title:'Nine dishes',lines:[
  ['ohn',L('ลองแกงนี้หน่อย แม่ทำเอง','lohng gaeng née nòi. mâe tam ayng','Try this curry. I made it myself.')],
  ['It’s very good. Say something about her cooking.',
   L('ฝีมือคุณแม่สุดยอดเลยครับ','fěe-mue khun mâe sùd-yôhd loei khráb','Your cooking is wonderful, Khun Mâe.'),
   [L('ฝีมือคุณแม่พอใช้ได้ครับ','fěe-mue khun mâe poh chái dâai khráb','Your cooking is passable, Khun Mâe.'),'poh chái dâai is what you say about a second-hand bicycle.'],
   [L('มือคุณแม่สวยมากครับ','mue khun mâe sǔay mâag khráb','Your hands are very beautiful, Khun Mâe.'),'mue is a hand. What her hands can do is fěe-mue.']],
  ['ohn',L('แหม ปากหวาน ตักอีกนะ','mǎe, bpàag wǎan! dtàg ìig ná','Oh, you charmer! Have some more.')],
  ['You’d like some chilli dip, but the only spoon near you has been in your mouth. Ask for the right one.',
   L('ขอช้อนกลางหน่อยครับ','kǒh chóhn-glaang nòi khráb','Could I have a serving spoon?'),
   [L('ขอส้อมหน่อยครับ','kǒh sôhm nòi khráb','Could I have a fork?'),'A sôhm is for your own plate. For a shared dish it’s chóhn-glaang, the spoon in the middle.'],
   [L('ขอน้ำพริกหน่อยครับ','kǒh nám-príg nòi khráb','Could I have some chilli dip?'),'It’s right in front of you. What’s missing is the spoon.']],
  ['ohn',L('กินปลาร้าได้ไหม','gin bplaa-ráa dâai mái?','Can you eat fermented fish?')],
  ['You’ve never tried it. You can smell it from here. Be honest, and willing.',
   L('ไม่เคยกินครับ ขอลองหน่อย','mâi koei gin khráb. kǒh lohng nòi','I’ve never had it. Let me try some.'),
   [L('ไม่ครับ เหม็น','mâi khráb. měn','No. It stinks.'),'It may, but somebody made it. If you want to say no, say that you’ve never tried it.'],
   [L('กินทุกวันครับ','gin túg wan khráb','I eat it every day.'),'She gives you the whole bowl, and watches.']],
  ['ohn',L('เก่งมาก เอาข้าวอีกไหม','gèng mâag! ao kâaw ìig mái?','Well done! More rice?')],
  ['That would be plate number four. Stop her, kindly.',
   L('อิ่มมากแล้วครับ อร่อยทุกอย่างเลย','ìm mâag láew khráb. à-ròi túg yàang loei','I’m really full. It was all delicious.'),
   [L('พอแล้วครับ ไม่เอา','poh láew khráb. mâi ao','That’s enough. I don’t want any.'),'Clear, but it sounds like a complaint. Say you’re full, ìm, and praise the food.'],
   [L('ยังไม่อิ่มครับ','yang mâi ìm khráb','I’m not full yet.'),'Here comes plate four. Leave out yang mâi.']],
  ['ohn',L('งั้นห่อกลับบ้านนะ','ngán hòh glàb bâan ná','Then I’ll wrap some up for you to take home.')]]},
 f_aunt:{title:'No, but how much?',lines:[
  ['jum',L('เงินเดือนเท่าไหร่ลูก','ngoen-duean tâo-rài lûug?','What’s your salary, dear?')],
  ['The whole room has stopped chewing. Say something true that isn’t a number.',
   L('ก็พอกินครับป้า','gôh poh gin khráb bpâa','Enough to eat on, Auntie.'),
   [L('ไม่บอกครับ','mâi bòhg khráb','I’m not telling you.'),'Honest, but it shuts a door in her face. gôh poh gin gives her an answer with nothing in it.'],
   [L('แล้วป้าล่ะครับ','láew bpâa lâ khráb?','And you, Auntie?'),'Fine for “How are you?”. About money, to someone her age, it’s cheeky.']],
  ['jum',L('เมื่อไหร่จะแต่งงาน','mûea-rài jà dtàeng-ngaan?','When are you getting married?')],
  ['{N} is standing in the doorway, listening. Buy some time.',
   L('ยังไม่รีบครับป้า ขอเก็บเงินก่อน','yang mâi rêeb khráb bpâa. kǒh gèb ngoen gòhn','No hurry, Auntie. Let me save up first.'),
   [L('ไม่แต่งครับ','mâi dtàeng khráb','I’m not getting married.'),'mâi closes the subject for ever. yang mâi, not yet, keeps everybody happy. So does saving up.'],
   [L('พรุ่งนี้ครับ','prûng-née khráb','Tomorrow.'),'She already has the temple on the phone.']],
  ['jum',L('แฟนขี้เกียจใช่ไหม','faen kêe-gìad châi mái?','Your other half is lazy, right?')],
  ['It’s a test. Take {his} side.',
   L('ไม่เลยครับ ช่วยผมทุกอย่าง','mâi loei khráb. chûay phǒm túg yàang','Not at all. I get help with everything.'),
   [L('ใช่ครับ ขี้เกียจมาก','châi khráb. kêe-gìad mâag','Yes, very lazy.'),'The aunt may say it. You may not.'],
   [L('ไม่รู้ครับ','mâi rúu khráb','I don’t know.'),'Everyone heard the pause.']],
  ['jum',L('นี่ตอนเด็ก ร้องไห้ทุกรูป','nêe dtohn-dèg. róhng-hâi túg rûub','This is from childhood. Crying in every photo.')],
  ['A small, furious {N}, in a paper crown. Say something nice, and ask her a question for a change.',
   L('น่ารักมากครับ ป้าถ่ายเองเหรอครับ','nâa-rág mâag khráb. bpâa tàai ayng rǒe khráb?','How sweet. Did you take it yourself, Auntie?'),
   [L('หยุดถามได้ไหมครับ','yùd tǎam dâai mái khráb?','Could you stop asking?'),'Polite words, rude thing to say. Asking her something works better.'],
   [L('ผมกลับบ้านก่อนนะครับ','phǒm glàb bâan gòhn ná khráb','I’ll go home now.'),'There are forty more photos, and she’s sitting on your sleeve.']],
  ['jum',L('แน่นอน ป้าถ่ายเองทุกรูป','nâe-nohn! bpâa tàai ayng túg rûub','Of course! I took every one myself.')]]},
 f_mend:{title:'Few words',lines:[
  ['pohw',L('พัดลมไม่หมุน','pád-lom mâi mǔn','The fan won’t turn.')],
  ['You look behind the grille. One blade is caught on it. Tell him.',
   L('ใบพัดติดครับ','bai-pád dtìd khráb','The blade’s stuck.'),
   [L('ใบไม้ติดครับ','bai-mái dtìd khráb','There’s a leaf stuck.'),'bai-mái grows on a tree. The part of a fan is bai-pád.'],
   [L('ใบพัดหายครับ','bai-pád hǎai khráb','The blade’s missing.'),'It’s right there. dtìd is stuck. hǎai is gone.']],
  ['pohw',L('มีสนิมด้วย','mee sà-nǐm dûay','There’s rust too.')],
  ['He holds out his hand and doesn’t say what for. The grille is held on with screws. Offer him something.',
   L('เอาไขควงไหมครับ','ao kǎi-kuang mái khráb?','Do you want the screwdriver?'),
   [L('เอาไข่เจียวไหมครับ','ao kài-jiaw mái khráb?','Do you want an omelette?'),'Close. kài-jiaw is for lunch. The tool is kǎi-kuang, and it starts by rising.'],
   [L('คุณพ่อซ่อมไม่เป็นเหรอครับ','khun pôh sôhm mâi bpen rǒe khráb?','Don’t you know how to mend it?'),'He has mended this fan eleven times. He was hoping for company.']],
  ['pohw',L('ดี','dee','Good.')],
  ['The blade gives a click. Then it turns, and the whole room feels it. Say something to him.',
   L('หมุนแล้วครับ คุณพ่อเก่งมาก','mǔn láew khráb. khun pôh gèng mâag','It’s turning! You’re very good at this.'),
   [L('ผมซ่อมเองครับ','phǒm sôhm ayng khráb','I mended it myself.'),'You passed him a screwdriver.'],
   [L('ซื้อใหม่ดีกว่าครับ','súe mài dee gwàa khráb','It would be better to buy a new one.'),'He has had it longer than {N}.']],
  ['pohw',L('พ่อได้ยินนะ ซ้อมหน้าบ้านตั้งนาน','pôh dâai-yin ná. sóhm nâa bâan dtâng naan','I heard you. You rehearsed outside the house for ages.')]]}},
ex:`
y_puuyai|สวัสดีผู้ใหญ่ก่อนนะ|sà-wàd-dee pûu-yài gòhn ná|Say hello to your elders first.
y_maarayaad|เด็กคนนี้มารยาทดีมาก|dèg khon née maa-rá-yâad dee mâag|This child has very good manners.
y_naenamdtua|ขอแนะนำตัวหน่อยครับ|kǒh náe-nam-dtua nòi khráb|Let me introduce myself.
y_kob|เราคบกันหนึ่งปีแล้ว|rao kób gan nùeng bpee láew|We’ve been going out for a year.
y_sohm|ต้องซ้อมก่อนวันเสาร์|dtông sóhm gòhn wan-sǎo|We have to rehearse before Saturday.
y_turian|คุณยายชอบทุเรียนมาก|khun yaai chôhb tú-rian mâag|Grandma loves durian.
y_wai|ไหว้คุณยายก่อนนะ|wâi khun yaai gòhn ná|Greet Grandma first.
y_kaorob|เราเคารพคุณยายมาก|rao kao-rób khun yaai mâag|We respect Grandma very much.
y_tohd|ถอดรองเท้าก่อนเข้าบ้าน|tòhd rohng-táao gòhn kâo bâan|Take your shoes off before you go into the house.
y_suea|นั่งบนเสื่อด้วยกันนะ|nâng bon sùea dûay-gan ná|Let’s sit on the mat together.
y_gom|ก้มหน่อยนะ ประตูเตี้ย|gôm nòi ná. bprà-dtuu dtîa|Bend down a bit. The door is low.
y_huudtueng|พูดดังๆนะ ยายหูตึง|pûud dang-dang ná. yaai hǔu-dtueng|Speak up. Grandma is hard of hearing.
y_pabpiab|นั่งพับเพียบนานแล้วเมื่อย|nâng páb-pîab naan láew mûeay|When you sit with your legs to one side for a long time, they ache.
y_neb|นั่งนานๆแล้วเหน็บกิน|nâng naan-naan láew nèb gin|I get pins and needles when I sit for a long time.
y_gabkaao|วันนี้มีกับข้าวเยอะเลย|wan-née mee gàb-kâaw yóe loei|There are lots of dishes today.
y_dtag|ช่วยตักข้าวให้หน่อย|chûay dtàg kâaw hâi nòi|Could you serve me some rice?
y_chohnglaang|ช้อนกลางอยู่ไหนครับ|chóhn-glaang yùu nǎi khráb|Where’s the serving spoon?
y_namprig|น้ำพริกถ้วยนี้เผ็ดมาก|nám-príg tûay née pèd mâag|This chilli dip is very hot.
y_bplaaraa|ส้มตำใส่ปลาร้าไหม|sôm-dtam sài bplaa-ráa mái|Do you want fermented fish in your papaya salad?
y_fiimue|ฝีมือแม่อร่อยที่สุด|fěe-mue mâe à-ròi têe-sùd|Mum’s cooking is the best.
y_chom|แม่ชมว่าสุภาพมาก|mâe chom wâa sù-pâab mâag|Mum said how polite you are.
y_gliang|กินเกลี้ยงจานเลย|gin glîang jaan loei|You’ve cleared your plate.
y_sohd|พี่สาวผมยังโสดครับ|pêe-sǎao phǒm yang sòhd khráb|My older sister is still single.
y_jingjang|คนนี้ผมจริงจังครับ|khon née phǒm jing-jang khráb|I’m serious about this one.
y_anaakod|อนาคตอยากอยู่ที่ไหน|à-naa-kód yàag yùu têe nǎi|Where do you want to live in the future?
y_laan|คุณยายมีหลานห้าคน|khun yaai mee lǎan hâa khon|Grandma has five grandchildren.
y_saew|ป้าชอบแซวทุกคน|bpâa chôhb saew túg khon|My aunt likes to tease everybody.
y_kiiaai|พ่อขี้อาย ไม่ค่อยพูด|pôh kêe-aai. mâi kôi pûud|Dad’s shy. He doesn’t say much.
y_bplianrueang|เปลี่ยนเรื่องดีกว่าครับ|bplìan-rûeang dee gwàa khráb|Let’s talk about something else.
y_kwaamlab|นี่เป็นความลับนะ|nêe bpen kwaam-láb ná|This is a secret, all right?
y_dtohndeg|ตอนเด็กชอบกินอะไร|dtohn-dèg chôhb gin à-rai|What did you like to eat as a child?
y_baipad|ช่วยเช็ดใบพัดหน่อย|chûay chéd bai-pád nòi|Could you wipe the fan blades?
y_mun|พัดลมหมุนช้ามาก|pád-lom mǔn cháa mâag|The fan turns very slowly.
y_sanim|จักรยานมีสนิมแล้ว|jàg-grà-yaan mee sà-nǐm láew|The bicycle has gone rusty.
y_puumjai|พ่อภูมิใจมากนะ|pôh puum-jai mâag ná|Dad is very proud, you know.
y_kraaonaa|คราวหน้ามาเร็วๆนะ|kraao-nâa maa reo-reo ná|Come sooner next time.`,
notes:`
y_puuyai|pûu (person) + yài (big). It’s any adult, and at a family lunch it means everyone older than you.
y_naenamdtua|náe-nam alone is recommend, or introduce somebody else.
y_kob|With gan after it, it usually means a couple.
y_sohm|One tone away from sôhm, mend.
y_suea|sûea is a shirt and sǔea is a tiger. Listen for the tone.
y_wai|The younger person usually does it first.
y_huudtueng|hǔu (ear) + dtueng (tight).
y_neb|People say nèb gin: the pins and needles are eating you.
y_gabkaao|gàb (with) + kâaw (rice).
y_chohnglaang|chóhn (spoon) + glaang (middle). Everyone uses it to take from the shared dishes.
y_gliang|After gin, it means that there’s nothing left on the plate.
y_laan|One word for a grandchild, a niece and a nephew.
y_kiiaai|kêe goes in front of a habit: kêe-aai shy, kêe-gìad lazy.
y_kwaamlab|kwaam turns a describing word into a thing: láb secret, kwaam-láb a secret.
y_dtohndeg|dtohn (at the time) + dèg (child).
y_baipad|bai (leaf, blade) + pád (blow, fan).
y_puumjai|Close to dee-jai, glad, but it’s for something you or your family have done well.`};
(MORE.gloss??=[]).push(`
sà-baai-sà-baai|สบายๆ|comfortably; at ease
rêeb|รีบ|hurry
sǔay-sǔay|สวยๆ|nice; good-looking
lam-bàag|ลำบาก|go to trouble; hard
sùd-yôhd|สุดยอด|the best; amazing
mǎe|แหม|oh, you! (pleased or teasing)
měn|เหม็น|smell bad
bai-mái|ใบไม้|leaf
dtîa|เตี้ย|low; short
pêe-sǎao|พี่สาว|older sister
kà-yàb|ขยับ|move a little
lên|เล่น|play; joke
lǎan-sǎao|หลานสาว|niece; granddaughter
dtohn-râeg|ตอนแรก|at first
`.trim());
// Close in meaning: joined to LINKS (links.js) when this file arrives.
MORE.family.links=[
 {title:'Two ways to be nice about someone',note:'chom is saying that somebody did well. saew is making fun of them, kindly.',m:[{id:'y_chom',cue:'You tell the cook that lunch was wonderful.'},{id:'y_saew',cue:'You ask your friend who the new shirt is for.'}]},
 {title:'Two spoons',note:'Take food with chóhn-glaang and eat it with your own chóhn.',m:[{id:'y_chohnglaang',cue:'You want some curry from the bowl everyone shares.'},{id:'chohn',cue:'You’re eating the rice on your own plate.'}]}];
// Fast ears: the careful form of a line, then how it sounds at everyday speed.
// careful Thai | romanised | everyday Thai | romanised | English | careful form, everyday form, wrong form | kind of change | place it belongs to, or empty | note
MORE.fastKinds={
 small:['Small words wear down','The commonest little words are said so often that they lose their ends or their length.'],
 joined:['Several sounds become one','Two or three syllables run together until only the last part is left.'],
 first:['The weak start drops off','Thai leans on the end of a word, so a light first syllable is easily lost.'],
 middle:['Long words lose their middle','Everyone uses these shorter versions in conversation.'],
 rl:['r and l disappear','After another consonant, r and l are often left out. The rest of the line tells you which word it is.'],
 tune:['The tone changes','A few very common words are nearly always said with a different tone from the one they’re written with.']};
MORE.fast=`
ไปด้วยกันไหม|bpai dûay-gan mái|ไปด้วยกันมะ|bpai dûay-gan má|Want to come along?|mái,má,ná|small||Between friends, mái is often cut down to a quick má.
ไปแล้วนะ|bpai láew ná|ไปละนะ|bpai lá ná|I’m off now.|láew,lá,lâi|small||láew is one of the commonest words in Thai, so it wears down to lá.
กินข้าวหรือยัง|gin kâaw rǔe yang|กินข้าวยัง|gin kâaw yang|Have you eaten yet?|rǔe yang,yang,yàang|small|kitchen|rǔe simply disappears. The question is still clear from yang.
จริงหรือเปล่า|jing rǔe bplào|จริงป่ะ|jing bpà|Really?|rǔe bplào,bpà,bpai|joined||Two syllables become one: rǔe goes, and bplào shrinks to bpà.
เขาไม่อยู่|kǎo mâi yùu|เค้าไม่อยู่|káo mâi yùu|She isn’t in.|kǎo,káo,kâo|tune|condo|Written with a rising tone, but nearly always said high: káo.
ทำอย่างไรดี|tam yàang-rai dee|ทำไงดี|tam ngai dee|What should we do?|yàang-rai,ngai,nai|joined||yàang-rai is mostly for writing. In between is yang-ngai. At speed only ngai is left.
อะไรนะ|à-rai ná|ไรนะ|rai ná|Sorry, what was that?|à-rai,rai,krai|first||The light à at the start is the first thing to go.
อย่างนี้ก็ได้|yàang-née gôh dâai|งี้ก็ได้|ngée gôh dâai|Like this is fine too.|yàang-née,ngée,née|joined|cafe|The ng at the end of yàang jumps onto née, and the rest drops off.
ไปกับใคร|bpai gàb krai|ไปกะใคร|bpai gà krai|Who are you going with?|gàb,gà,gôh|small||gàb loses the b at the end.
ไม่มีสตางค์|mâi mee sà-dtaang|ไม่มีตังค์|mâi mee dtang|I haven’t got any money.|sà-dtaang,dtang,dtaang|first||The light first syllable goes, and the long vowel turns short.
มีปลาสองตัว|mee bplaa sǒng dtua|มีปาสองตัว|mee bpaa sǒng dtua|There are two fish.|bplaa,bpaa,bpâa|rl|market|The l goes, so bplaa sounds like the word for “throw”. The rest of the line tells you it’s a fish.
ใกล้ถึงแล้ว|glâi tǔeng láew|ใก้ถึงละ|gâi tǔeng lá|Nearly there.|glâi,gâi,gài|rl|taxi|Two changes at once: the l of glâi goes, and láew becomes lá.
เรียนมหาวิทยาลัย|rian má-hǎa-wíd-tá-yaa-lai|เรียนมหาลัย|rian má-hǎa-lai|I’m at university.|má-hǎa-wíd-tá-yaa-lai,má-hǎa-lai,má-hǎa-chai|middle||Six syllables become three.
ขอบคุณครับ|kòhb-khun khráb|ขอบคุณคับ|kòhb-khun kháb|Thank you.|khráb,kháb,khâ|rl||The r goes. People even spell it this way in messages.
เปลี่ยนรถที่ไหน|bplìan ród têe-nǎi|เปี่ยนรถที่ไหน|bpìan ród têe-nǎi|Where do we change trains?|bplìan,bpìan,rian|rl|bts|The l goes, and bplìan becomes bpìan.
เติมเงินเท่าไรดี|dtoem-ngoen tâo-rai dee|เติมเงินเท่าไหร่ดี|dtoem-ngoen tâo-rài dee|How much should we top up?|tâo-rai,tâo-rài,tâo-gan|tune|bts|tâo-rai is the more formal form, used mostly in writing. In conversation the end is said low: tâo-rài.
รอนานหรือยัง|roh naan rǔe yang|รอนานรึยัง|roh naan rúe yang|Have you been waiting long?|rǔe yang,rúe yang,láew yang|small|bts|rǔe turns short and high. Said faster still, it disappears.
จอดตรงนี้ครับ|jòhd dtrong-née khráb|จอดตงนี้ครับ|jòhd dtong-née khráb|Stop here, please.|dtrong-née,dtong-née,dtohn-née|rl|taxi|The r of dtrong is often left out.
จะไปอย่างไรดี|jà bpai yàang-rai dee|จะไปยังไงดี|jà bpai yang-ngai dee|What’s the best way to get there?|yàang-rai,yang-ngai,yàang-née|joined|taxi|The r turns into a second ng. This is the normal spoken word for “how”, not slang.
นั่งมอเตอร์ไซค์เร็วกว่า|nâng moh-dtoe-sai reo gwàa|นั่งมอไซค์เร็วกว่า|nâng moh-sai reo gwàa|It’s quicker by motorbike.|moh-dtoe-sai,moh-sai,moh-fai|middle|taxi|The dtoe in the middle is dropped.
เอาอะไรดี|ao à-rai dee|เอาไรดี|ao rai dee|What shall we have?|à-rai,rai,lai|first|food|à-rai loses its light start once another word comes before it.
เผ็ดไหม|pèd mái|เผ็ดมะ|pèd má|Is it spicy?|mái,má,maa|small|food|A quick má does the same job as mái. Keep it for people you know well.
ยี่สิบห้าบาท|yêe-sìb hâa bàad|ยี่บห้าบาท|yîb hâa bàad|Twenty-five baht.|yêe-sìb,yîb,sìb|joined|food|yêe-sìb is squeezed into yîb when another number follows: 21 to 29.
หวานไปหรือเปล่า|wǎan bpai rǔe bplào|หวานไปป่าว|wǎan bpai bpàaw|Is it too sweet?|rǔe bplào,bpàaw,bpâa|joined|cafe|rǔe goes, and bplào loses its l.
เจอกันเมื่อไรดี|joe gan mûea-rai dee|เจอกันเมื่อไหร่ดี|joe gan mûea-rài dee|When shall we meet?|mûea-rai,mûea-rài,mûea-waan|tune|cafe|Like tâo-rài: the end is said low in conversation.
ลิฟต์เสียอีกแล้ว|líb sǐa ìig láew|ลิฟต์เสียอีกละ|líb sǐa ìig lá|The lift’s broken again.|láew,lá,ná|small|condo|At the end of a line láew is often just lá.
ลืมกุญแจหรือเปล่า|luem gun-jae rǔe bplào|ลืมกุญแจป่ะ|luem gun-jae bpà|Did you forget your keys?|rǔe bplào,bpà,bpàaw|joined|condo|bpà is the shortest form of rǔe bplào. It’s for friends and family.
สวัสดีครับป้า|sà-wàd-dee khráb bpâa|หวัดดีครับป้า|wàd-dee khráb bpâa|Hello, auntie.|sà-wàd-dee,wàd-dee,wan-dee|first||The light sà drops off. It’s friendly, so save it for people you know.
กิโลละเท่าไหร่|gì-loh lá tâo-rài|โลละเท่าไหร่|loh lá tâo-rài|How much is it a kilo?|gì-loh,loh,lûug|first|market|Shoppers and sellers both say loh for a kilo.
ขายอะไรบ้าง|kǎai à-rai bâang|ขายอะไรมั่ง|kǎai à-rai mâng|What do they sell?|bâang,mâng,mâag|small|market|bâang is often said mâng: a softer first sound and a shorter vowel.
เอาพริกด้วยไหม|ao príg dûay mái|เอาพิกด้วยไหม|ao píg dûay mái|Do you want chillies as well?|príg,píg,bpìd|rl|kitchen|The r goes, so príg sounds like píg.
อร่อยใช่ไหม|à-ròi châi mái|อร่อยใช่มะ|à-ròi châi má|It’s good, isn’t it?|mái,má,mâi|small|kitchen|mái shrinks here too, just as it does in other questions.
กล้วยสุกแล้ว|glûay sùg láew|ก้วยสุกแล้ว|gûay sùg láew|The bananas are ripe.|glûay,gûay,dûay|rl|farm|The l of glûay goes.
ฝนจะตกหรือเปล่า|fǒn jà dtòg rǔe bplào|ฝนจะตกรึเปล่า|fǒn jà dtòg rúe bplào|Is it going to rain?|rǔe,rúe,rohng|small|farm|rǔe turns short and high. This is the most usual way to say rǔe bplào.
น้ำท่วมหรือ|náam tûam rǔe|น้ำท่วมเหรอ|náam tûam rǒe|Is it flooded, then?|rǔe,rǒe,roh|small|farm|At the end of a question, rǔe becomes rǒe. You’ll hear this one many times a day.
ลุงอยู่โรงพยาบาล|lung yùu rohng-pá-yaa-baan|ลุงอยู่โรงบาล|lung yùu rohng-baan|Uncle is in hospital.|rohng-pá-yaa-baan,rohng-baan,rohng-rian|middle|clinic|The two light syllables in the middle go.
พรุ่งนี้ไปวัดกัน|prûng-née bpai wád gan|พุ่งนี้ไปวัดกัน|pûng-née bpai wád gan|Let’s go to the temple tomorrow.|prûng-née,pûng-née,mûea-née|rl|temple|The r of prûng is often left out.
อย่างนั้นไปก่อนนะ|yàang-nán bpai gòhn ná|งั้นไปก่อนนะ|ngán bpai gòhn ná|I’ll be off, then.|yàang-nán,ngán,nán|joined||yàang-nán shrinks to ngán. At the start of a line it means “in that case”.
เปิดประตูหน่อย|bpòed bprà-dtuu nòi|เปิดปะตูหน่อย|bpòed bpà-dtuu nòi|Open the door, would you?|bprà-dtuu,bpà-dtuu,dtûu|rl||The r in a light first syllable hardly ever survives at speed.
กลับบ้านกัน|glàb-bâan gan|กับบ้านกัน|gàb-bâan gan|Let’s go home.|glàb-bâan,gàb-bâan,gâo-bâan|rl||Without its l, glàb sounds exactly like gàb, “with”. Here bâan makes it clear.
ทำอย่างนั้นไม่ได้|tam yàang-nán mâi dâai|ทำงั้นไม่ได้|tam ngán mâi dâai|You can’t do that.|yàang-nán,ngán,ngaan|joined||The same change as ngée for yàang-née: only the last part is left.
ฉันไม่รู้|chǎn mâi rúu|ชั้นไม่รู้|chán mâi rúu|I don’t know.|chǎn,chán,chan|tune||Written with a rising tone, but usually said high: chán.
ดูอะไรอยู่|duu à-rai yùu|ดูไรอยู่|duu rai yùu|What are you watching?|à-rai,rai,rao|first||Only the second half of à-rai is left.
อยู่บ้านหรือเปล่า|yùu bâan rǔe bplào|อยู่บ้านป่าว|yùu bâan bpàaw|Are you at home?|rǔe bplào,bpàaw,bpai|joined||rǔe goes, and bplào loses its l.
คิดว่าอย่างไร|kíd wâa yàang-rai|คิดว่าไง|kíd wâa ngai|What do you think?|yàang-rai,ngai,rai|joined||At the end of a question, “how” is often just ngai.
มาสิ|maa sì|มาดิ|maa dì|Come on!|sì,dì,têe|small||Among friends sì is often said dì. It sounds a bit pushy with anyone else.
อยู่ที่ไหนแล้ว|yùu têe-nǎi láew|อยู่ไหนแล้ว|yùu nǎi láew|Where have you got to?|têe-nǎi,nǎi,nâi|first||têe drops off. After yùu or bpai, nǎi is enough.
เป็นอย่างไรบ้าง|bpen yàang-rai bâang|เป็นไงบ้าง|bpen ngai bâang|How are things?|yàang-rai,ngai,rai|joined||This is how friends ask each other. The careful version sounds like a letter.
`.trim().split('\n').map(l=>{const [th,rom,fth,from,en,gap,kind,at,note]=l.split('|');return {th,rom,fth,from,en,gap:gap.split(','),kind,note,...at&&{at}}});
// Meanings of the careful words that weren't in the game yet, and of the short forms. Brackets keep the short forms out of the player's own word reviews.
(MORE.gloss??=[]).push(`
yàang-rai|อย่างไร|how
tâo-rai|เท่าไร|how much
mûea-rai|เมื่อไร|when
sà-dtaang|สตางค์|money
má-hǎa-wíd-tá-yaa-lai|มหาวิทยาลัย|university
má|มะ|(short for mái: makes it a question)
bpà|ป่ะ|(short for rǔe bplào: or not?)
bpàaw|ป่าว|(short for rǔe bplào: or not?)
káo|เค้า|(everyday sound of kǎo: he; she; they)
ngai|ไง|(short for yàang-rai: how)
rai|ไร|(short for à-rai: what)
ngée|งี้|(short for yàang-née: like this)
dtang|ตังค์|(short for sà-dtaang: money)
bpaa|ปา|(bplaa without the l: fish)
gâi|ใก้|(glâi without the l: near)
má-hǎa-lai|มหาลัย|(short for university)
kháb|คับ|(khráb without the r: polite ending, used by men)
bpìan|เปี่ยน|(bplìan without the l: change)
rúe|รึ|(short for rǔe: or)
dtong-née|ตงนี้|(dtrong-née without the r: right here)
moh-sai|มอไซค์|(short for moh-dtoe-sai: motorbike)
yîb|ยี่บ|(short for yêe-sìb: twenty)
wàd-dee|หวัดดี|(short for sà-wàd-dee: hello)
loh|โล|(short for gì-loh: kilo)
mâng|มั่ง|(everyday sound of bâang: some; what things)
píg|พิก|(príg without the r: chilli)
gûay|ก้วย|(glûay without the l: banana)
rohng-baan|โรงบาล|(short for hospital)
pûng-née|พุ่งนี้|(prûng-née without the r: tomorrow)
bpà-dtuu|ปะตู|(bprà-dtuu without the r: door)
gàb-bâan|กับบ้าน|(glàb-bâan without the l: go home)
dì|ดิ|(everyday sound of sì: urges someone on)
`);
// Lines whose English could answer for each other, so they are never offered together.
(MORE.alike??=[]).push(['I’m off now.','I’ll be off, then.']);
// Thai that a tutor has corrected. tools/checked.py writes these rows. The lines themselves are corrected where they are written;
// the rows here correct copies already saved in people's reviews (src/40-tutor-page.js), so never remove one.
// th, rom: the old line. to, torom: the new one. A row with no torom waits until it has one. en: what it means. d: when
MORE.fixes=[
];
// Questions about Thai still open, shown on the "Check the Thai" page. th, rom, en, say: the question
MORE.tutorAsk=[
{th:'เขา',rom:'káo',en:'he; she; they',say:'When people say this out loud, does it sound like เค้า? The game spells it two ways, kǎo and káo.'},
{th:'เมื่อกี้',rom:'mûea-gêe',en:'just now',say:'Is this how people usually say it?'},
{th:'ปกติ',rom:'bpòg-gà-dtì',en:'normally',say:'Is this how people usually say it, with three parts?'},
{th:'เจ๊',rom:'jéh',en:'big sister (Thai-Chinese)',say:'Is it jéh or jáy?'},
{th:'พลาสเตอร์',rom:'pláad-dtôe',en:'sticking plaster',say:'What tone does the last part take?'},
{th:'พาสปอร์ต',rom:'páad-bpòhd',en:'passport',say:'Two parts (páad-bpòhd) or three (pâad-sà-bpòhd)?'},
{th:'คีย์การ์ด',rom:'kee-gáad',en:'key card',say:'Is the last part gáad or gàad?'},
{th:'คลินิก',rom:'klí-nìg',en:'clinic',say:'Is it klí-nìg or klí-níg?'},
{th:'เอกซเรย์',rom:'èg-sá-ray',en:'X-ray',say:'Is the middle part high (sá) or low (sà)?'},
{th:'น้ำใจ',rom:'náam-jai',en:'kindness',say:'Is the first part short (nám) or long (náam)?'},
{th:'ห้อง',rom:'hôhng',en:'room',say:'Is the vowel long or short in ordinary speech? The same for น้อง.'},
{th:'เทียนหอม',rom:'tian-hǒhm',en:'scented candle',say:'How do you count one in a jar: เล่ม, อัน or แก้ว?'},
{th:'โคมไฟ',rom:'kohm-fai',en:'lamp; lantern',say:'How do you count a bedside lamp: ดวง, ตัว or ใบ?'},
{th:'คู่',rom:'kûu',en:'pair',say:'Is this usual for counting sandwiches?'},
{th:'ตัว',rom:'dtua',en:'counting word for furniture, clothes and animals',say:'Do people count floor lamps, letterboxes and air purifiers with this?'},
{th:'มาดิ',rom:'maa dì',en:'Come on!',say:'Does this fast form sound natural?'},
{th:'เผ็ดมะ',rom:'pèd má',en:'Is it spicy?',say:'Does this fast form sound natural?'},
{th:'สวัสดีครับป้า',rom:'sà-wàd-dee khráb bpâa',en:'Hello, auntie',say:'To a friend’s mother, is this too familiar?'},
{th:'คุณครับ',rom:'khun khráb',en:'Excuse me',say:'To a lecturer, would this raise an eyebrow?'},
{th:'ผ่านไฟแดงแล้วจอดได้เลยครับ',rom:'pàan fai-daeng láew jòhd dâai loei khráb',en:'You can stop once we’re past the lights',say:'Would you say this to a taxi driver?'},
{th:'ช่วยเบาแอร์หน่อยได้ไหมครับ',rom:'chûay bao ae nòi dâai mái khráb',en:'Could you turn the air con down?',say:'Does this mean less cold, or a slower fan?'},
{th:'กดชักโครกไม่ลง',rom:'gòd chág-krôhg mâi long',en:'The toilet won’t flush',say:'Is this natural?'},
{th:'เดี๋ยวก็หายแล้ว',rom:'dǐaw gôh hǎai láew',en:'You’ll be better in no time',say:'Is this natural for something that hasn’t happened yet?'},
{th:'ขอเร็วหน่อยได้ไหม',rom:'kǒh reo nòi dâai mái',en:'Could you be a bit quicker?',say:'To a shopkeeper, is this all right or a little sharp?'},
{th:'ขอความกรุณาส่งเอกสารให้ด้วย',rom:'kǒh kwaam-gà-rú-naa sòng àyg-gà-sǎan hâi dûay',en:'Please send the document',say:'Would an office really say this aloud, or only write it?'},
{th:'ห่มผ้า',rom:'hòm pâa',en:'put a blanket over yourself',say:'Is ผ้า alone enough, or must it be ผ้าห่ม?'},
{th:'รบกวน',rom:'rób-guan',en:'May I trouble you',say:'Is this too common in shops now to count as formal?'},
{th:'กาแฟ',rom:'gaa-fae',en:'coffee',say:'In “Tones inside words” the wrong version is written ก่าแฟ. Does the voice read it with a clearly wrong tone?'},
{th:'ระวัง',rom:'rá-wang',en:'be careful',say:'The game uses ระหวัง (rá-wǎng) as a wrong version that isn’t a word. Is it an old word?'},
{th:'ร้านอร่อย',rom:'ráan à-ròi',en:'a good place to eat',say:'Would a real shop sign say this?'},
{th:'ห้องเย็น',rom:'hôhng yen',en:'cold room',say:'Is this what a sign on a cold store says?'},
{th:'ระวังฝุ่น',rom:'rá-wang fùn',en:'watch out for dust',say:'Is this a real sign?'},
{th:'โอนเงิน',rom:'ohn ngoen',en:'money transfers',say:'Is this on signs, or only said?'},
{th:'ลานกรีฑา',rom:'laan gree-taa',en:'running track',say:'Is this a real sign?'},
{th:'เฉยๆ',rom:'chǒei-chǒei',en:'nothing special; just so-so',say:'Is this the everyday meaning?'},
{th:'ฌาปนสถาน',rom:'chaa-bpà-ná-sà-tǎan',en:'crematorium',say:'Is this how it is read aloud?'},
{th:'แอร์เปิดได้',rom:'ae bpòed dâai',en:'The air conditioner comes on',say:'Would you say เปิดได้ or เปิดติด?'},
{th:'วันนี้ไปสายนะ',rom:'wan-née bpai-sǎai ná',en:'I’ll be late today',say:'Is this a natural message to a friend?'},
{th:'น่าจะคิดเงินผิดนะครับ',rom:'nâa-jà kíd ngoen pìd ná khráb',en:'I think the bill is wrong',say:'Is this polite enough to a waiter?'},
{th:'รบกวนด้วยนะครับ',rom:'rób-guan dûay ná khráb',en:'Sorry to trouble you, and thank you',say:'Is this right to say before someone does you a favour?'},
{th:'บริการ งง นิดหน่อย',rom:'boh-rí-gaan ngong níd-nòi',en:'service a bit confused',say:'On a café sign, is this funny, or does it read as a mistake?'},
{th:'ขอชดเชยให้',rom:'kǒh chód-choei hâi',en:'let us make it up to you',say:'Would café staff say this, or is it too official?'},
{th:'ผู้ประกอบการ',rom:'pûu-bprà-gòhb-gaan',en:'business owner',say:'Do people say this aloud, or only write it?'},
{th:'สัปดาห์',rom:'sàb-daa',en:'week',say:'Is this how people say it, or sàb-bpà-daa?'},
{th:'มรดก',rom:'moh-rá-dòg',en:'inheritance',say:'Is this how it is read aloud?'},
{th:'หอย',rom:'hǒi',en:'clam, mussel or oyster',say:'Is this the right everyday meaning, and is it safe to teach on its own?'},
{th:'แกล้ง',rom:'glâeng',en:'tease; pick on',say:'Does it mean teasing, or something meaner?'},
{th:'เมตร',rom:'máyd',en:'metre',say:'Do you say this high (máyd) or falling (mâyd)?'},
{th:'เฮีย',rom:'hia',en:'older brother (Thai-Chinese)',say:'A man in the café story is called เฮียเล้ง. Is that friendly enough?'},
];
// CONTENT ONLY. "Everyday or formal?": the same thing said to a friend, to someone you're polite with, and to an official.
// MORE.formalWords: what to compare. id, title, note
// MORE.formal: id; w (its group); en (the bare meaning); s (an extra word on the situation, optional); by:1 when it's said to you, so the line stays as it is;
//   v: the versions, [level, Thai, romanised, person]. Levels: f friend, e everyday polite, o formal. The person is who it's said to (or, with by, who says it);
//      leave it out for the usual ones in MORE.formalPeople. she: [Thai, romanised] for players who say chǎn and khâ, where changing the ending isn't enough.
// The versions of one item must be clearly apart: if two of them would do equally well for one of the people, the item isn't fair.
// Lines are written with ผม and ครับ. For the chǎn version, khráb becomes khá before a question mark, so punctuate with care.
{const f=(th,rom,who)=>({l:'f',th,rom,who}),e=(th,rom,who)=>({l:'e',th,rom,who}),o=(th,rom,who,she)=>({l:'o',th,rom,who,she});
MORE.formalPeople={f:'a close friend',e:'a shopkeeper',o:'an official at a counter'};
MORE.formalWords=[
 {id:'eat',title:'Eating',note:'gin is the everyday word, and with khráb or khâ it’s fine almost anywhere. taan shows more respect, so staff use it with customers. ráb-bprà-taan belongs to formal dinners and medicine labels.'},
 {id:'ask',title:'Asking for something',note:'nòi alone is enough for a friend. Add kǒh or dâai mái and an ending for someone you don’t know. rób-guan, “sorry to bother you”, is a step up, and kǒh kwaam-gà-rú-naa is for letters and announcements.'},
 {id:'know',title:'Knowing and finding out',note:'rúu is everyday. sâab is the polite one, and mâi sâab wâa is a soft way into a question.'},
 {id:'sorry',title:'Thanks, sorry and goodbye',note:'The longer the word, the more formal it is: kòhb-jai, kòhb-khun, kòhb-prá-khun.'},
 {id:'me',title:'You and I',note:'Friends often call themselves rao. Leaving “I” out altogether is polite nearly everywhere.'},
 {id:'do',title:'Shops and offices',note:'Offices have their own words for things you do every day.'}];
MORE.formal=[
{id:'pen',w:'ask',en:'Can I borrow a pen?',v:[f('ยืมปากกาหน่อย','yuem bpàag-gaa nòi'),e('ขอยืมปากกาหน่อยครับ','kǒh yuem bpàag-gaa nòi khráb'),o('รบกวนขอยืมปากกาหน่อยได้ไหมครับ','rób-guan kǒh yuem bpàag-gaa nòi dâai mái khráb?','a senior official you’ve never met')]},
{id:'wait',w:'ask',en:'Wait a moment.',v:[f('รอแป๊บนึง','roh bpáeb nueng'),e('รอแป๊บนึงนะครับ','roh bpáeb nueng ná khráb'),o('รบกวนรอสักครู่ครับ','rób-guan roh sàg-krûu khráb','a customer of your company, on the phone')]},
{id:'check',w:'ask',en:'Could you check this for me?',v:[f('ดูให้หน่อย','duu hâi nòi'),e('ช่วยดูให้หน่อยครับ','chûay duu hâi nòi khráb'),o('รบกวนช่วยตรวจเอกสารให้หน่อยครับ','rób-guan chûay dtrùad àyg-gà-sǎan hâi nòi khráb')]},
{id:'again',w:'ask',en:'Could you say that again?',v:[f('อะไรนะ','à-rai ná?'),e('พูดอีกทีได้ไหมครับ','pûud ìig tee dâai mái khráb?'),o('รบกวนพูดอีกครั้งได้ไหมครับ','rób-guan pûud ìig kráng dâai mái khráb?','a director on the phone')]},
{id:'slow',w:'ask',en:'Could you speak more slowly?',v:[f('พูดช้าๆ หน่อย','pûud cháa-cháa nòi'),e('พูดช้าๆ หน่อยได้ไหมครับ','pûud cháa-cháa nòi dâai mái khráb?'),o('รบกวนพูดช้าลงหน่อยได้ไหมครับ','rób-guan pûud cháa long nòi dâai mái khráb?','a director on the phone')]},
{id:'quick',w:'ask',en:'Could you be quick?',v:[f('เร็วๆ หน่อย','reo-reo nòi'),e('ขอเร็วหน่อยได้ไหมครับ','kǒh reo nòi dâai mái khráb?'),o('รบกวนช่วยเร่งให้หน่อยได้ไหมครับ','rób-guan chûay rêng hâi nòi dâai mái khráb?')]},
{id:'aircon',w:'ask',en:'Turn on the air con, please.',v:[f('เปิดแอร์หน่อย','bpòed ae nòi'),e('เปิดแอร์หน่อยได้ไหมครับ','bpòed ae nòi dâai mái khráb?','a taxi driver')]},
{id:'photo',w:'ask',en:'Could you take a photo for me?',v:[f('ถ่ายรูปให้หน่อย','tàai-rûub hâi nòi'),e('ช่วยถ่ายรูปให้หน่อยได้ไหมครับ','chûay tàai-rûub hâi nòi dâai mái khráb?','a stranger at a viewpoint')]},
{id:'file',w:'ask',en:'Send me the documents.',v:[f('ส่งเอกสารมาหน่อย','sòng àyg-gà-sǎan maa nòi'),e('ส่งเอกสารให้หน่อยได้ไหมครับ','sòng àyg-gà-sǎan hâi nòi dâai mái khráb?','a colleague'),o('ขอความกรุณาส่งเอกสารให้ด้วยครับ','kǒh kwaam-gà-rú-naa sòng àyg-gà-sǎan hâi dûay khráb','a government office')]},
{id:'noise',w:'ask',en:'Please keep the noise down.',v:[f('เบาๆ หน่อย','bao-bao nòi'),e('เบาเสียงหน่อยได้ไหมครับ','bao sǐang nòi dâai mái khráb?','the neighbour across the hall'),o('ขอความกรุณาลดเสียงลงด้วยครับ','kǒh kwaam-gà-rú-naa lód sǐang long dûay khráb','a hall full of people, over the speakers')]},
{id:'goin',w:'ask',en:'Can I come in?',v:[f('เข้าไปนะ','kâo bpai ná'),e('เข้าไปได้ไหมครับ','kâo bpai dâai mái khráb?'),o('ขออนุญาตเข้าไปข้างในครับ','kǒh à-nú-yâad kâo bpai kâang-nai khráb')]},

{id:'eaten',w:'eat',en:'Have you eaten yet?',v:[f('กินข้าวยัง','gin kâaw yang?'),e('ทานข้าวหรือยังครับ','taan kâaw rǔe yang khráb?','an older neighbour'),o('รับประทานอาหารหรือยังครับ','ráb-bprà-taan aa-hǎan rǔe yang khráb?','an important guest at a formal event')]},
{id:'join',w:'eat',en:'Come and eat with us.',v:[f('มากินข้าวด้วยกัน','maa gin kâaw dûay-gan'),e('มาทานข้าวด้วยกันไหมครับ','maa taan kâaw dûay-gan mái khráb?','an older neighbour'),o('ขอเชิญรับประทานอาหารครับ','kǒh choen ráb-bprà-taan aa-hǎan khráb','the guests at a formal dinner')]},
{id:'meals',w:'eat',by:1,en:'Take it after meals.',v:[f('กินหลังข้าวนะ','gin lǎng kâaw ná'),e('ทานหลังอาหารนะคะ','taan lǎng aa-hǎan ná khá','a pharmacist'),o('รับประทานหลังอาหาร','ráb-bprà-taan lǎng aa-hǎan','the printed label on the box')]},
{id:'whateat',w:'eat',by:1,en:'What would you like to eat?',v:[f('กินอะไรดี','gin à-rai dee?'),e('ทานอะไรดีคะ','taan à-rai dee khá?','a waitress')]},

{id:'toilet',w:'know',en:'Where’s the toilet?',v:[f('ห้องน้ำอยู่ไหน','hôhng-náam yùu nǎi?'),e('ห้องน้ำอยู่ไหนครับ','hôhng-náam yùu nǎi khráb?'),o('ไม่ทราบว่าห้องน้ำอยู่ที่ไหนครับ','mâi sâab wâa hôhng-náam yùu têe-nǎi khráb?')]},
{id:'dunno',w:'know',en:'I don’t know.',v:[f('ไม่รู้เหมือนกัน','mâi rúu mǔean-gan'),o('ไม่ทราบครับ','mâi sâab khráb')]},
{id:'where',w:'know',en:'Do you know where he is?',v:[f('รู้ไหมเขาอยู่ไหน','rúu mái kǎo yùu nǎi?'),o('ทราบไหมครับว่าเขาอยู่ที่ไหน','sâab mái khráb wâa kǎo yùu têe-nǎi?','his manager',['ทราบไหมคะว่าเขาอยู่ที่ไหน','sâab mái khá wâa kǎo yùu têe-nǎi?'])]},
{id:'question',w:'know',en:'Can I ask you something?',v:[f('ถามหน่อย','tǎam nòi'),e('ขอถามหน่อยครับ','kǒh tǎam nòi khráb'),o('รบกวนสอบถามหน่อยครับ','rób-guan sòhb-tǎam nòi khráb','a senior official you’ve never met')]},
{id:'yourname',w:'know',by:1,en:'What’s your name?',v:[f('ชื่ออะไร','chûe à-rai?','someone your age at a friend’s party'),e('ชื่ออะไรครับ','chûe à-rai khráb?','a man in the next seat on the train'),o('ขอทราบชื่อด้วยครับ','kǒh sâab chûe dûay khráb','a man at an office counter')]},
{id:'number',w:'know',en:'Can I have your phone number?',v:[f('ขอเบอร์หน่อย','kǒh boe nòi'),e('ขอเบอร์หน่อยได้ไหมครับ','kǒh boe nòi dâai mái khráb?'),o('ขอทราบเบอร์ติดต่อด้วยครับ','kǒh sâab boe dtìd-dtòh dûay khráb','a visitor signing in at your office')]},
{id:'free',w:'know',en:'Are you free tomorrow?',v:[f('พรุ่งนี้ว่างไหม','prûng-née wâang mái?'),e('พรุ่งนี้ว่างไหมครับ','prûng-née wâang mái khráb?','a colleague you don’t know well'),o('ไม่ทราบว่าพรุ่งนี้สะดวกไหมครับ','mâi sâab wâa prûng-née sà-dùag mái khráb?','a director at another company')]},

{id:'thanks',w:'sorry',en:'Thank you.',v:[f('ขอบใจนะ','kòhb-jai ná'),e('ขอบคุณครับ','kòhb-khun khráb'),o('ขอบพระคุณมากครับ','kòhb-prá-khun mâag khráb','a senior official who has gone out of their way for you')]},
{id:'late',w:'sorry',en:'Sorry I’m late.',v:[f('โทษที มาสาย','tôhd-tee, maa sǎai'),e('ขอโทษที่มาสายครับ','kǒh-tôhd têe maa sǎai khráb','your Thai teacher'),o('ต้องขออภัยที่มาช้าครับ','dtông kǒh-à-pai têe maa cháa khráb','a room full of directors')]},
{id:'leaving',w:'sorry',en:'I’m off now.',v:[f('ไปก่อนนะ','bpai gòhn ná'),e('ไปก่อนนะครับ','bpai gòhn ná khráb','a colleague'),o('ขออนุญาตกลับก่อนนะครับ ขอบพระคุณมากครับ','kǒh à-nú-yâad glàb gòhn ná khráb. kòhb-prá-khun mâag khráb','the hosts of a formal dinner')]},
{id:'congrats',w:'sorry',en:'Congratulations.',v:[f('ดีใจด้วยนะ','dee-jai dûay ná'),o('ขอแสดงความยินดีด้วยครับ','kǒh sà-daeng kwaam-yin-dee dûay khráb','your company’s new director')]},
{id:'noneed',w:'sorry',en:'No, thanks.',v:[f('ไม่เอา','mâi ao'),e('ไม่เอาครับ ขอบคุณครับ','mâi ao khráb, kòhb-khun khráb','a man selling lottery tickets',['ไม่เอาค่ะ ขอบคุณค่ะ','mâi ao khâ, kòhb-khun khâ'])]},

{id:'cantgo',w:'me',en:'I can’t make it.',v:[f('เราไปไม่ได้นะ','rao bpai mâi dâai ná'),e('ผมไปไม่ได้ครับ','phǒm bpai mâi dâai khráb','a colleague'),o('ต้องขออภัยด้วยครับ ผมไม่สะดวกครับ','dtông kǒh-à-pai dûay khráb. phǒm mâi sà-dùag khráb','a director’s secretary',['ต้องขออภัยด้วยค่ะ ดิฉันไม่สะดวกค่ะ','dtông kǒh-à-pai dûay khâ. dì-chǎn mâi sà-dùag khâ'])]},
{id:'dad',w:'me',en:'This is my dad.',v:[f('นี่พ่อเรา','nêe pôh rao'),e('นี่คุณพ่อผมครับ','nêe khun pôh phǒm khráb','your Thai teacher')]},
{id:'callback',w:'do',en:'I’ll call you back.',v:[f('เดี๋ยวโทรกลับนะ','dǐaw toh glàb ná'),e('เดี๋ยวโทรกลับนะครับ','dǐaw toh glàb ná khráb'),o('จะติดต่อกลับอีกครั้งนะครับ','jà dtìd-dtòh glàb ìig kráng ná khráb','a customer of your company')]},
{id:'sit',w:'do',en:'Have a seat.',v:[f('นั่งเลย','nâng loei'),e('เชิญนั่งครับ','choen nâng khráb','a visitor you’ve just met')]},
{id:'live',w:'me',by:1,en:'Where do you live?',v:[f('บ้านอยู่ไหน','bâan yùu nǎi?','someone your age at a friend’s party'),e('บ้านอยู่แถวไหนครับ','bâan yùu tǎew nǎi khráb?','a taxi driver'),o('ปัจจุบันพักอยู่ที่ไหนครับ','bpàd-jù-ban pág yùu têe-nǎi khráb?','an immigration officer')]},
{id:'job',w:'me',by:1,en:'What do you do?',v:[f('ทำงานอะไร','tam-ngaan à-rai?','someone your age at a friend’s party'),e('ทำงานอะไรครับ','tam-ngaan à-rai khráb?','a taxi driver'),o('ประกอบอาชีพอะไรครับ','bprà-gòhb aa-chêeb à-rai khráb?','an officer filling in a form')]},

{id:'pay',w:'do',en:'Where do I pay?',v:[f('จ่ายตรงไหน','jàai dtrong nǎi?'),e('จ่ายเงินตรงไหนครับ','jàai ngoen dtrong nǎi khráb?'),o('ชำระเงินได้ที่ไหนครับ','cham-rá ngoen dâai têe-nǎi khráb?')]},
{id:'price',w:'do',en:'How much is it?',v:[f('เท่าไหร่','tâo-rài?','a close friend who’s selling you a bike'),e('เท่าไหร่ครับ','tâo-rài khráb?'),o('ค่าธรรมเนียมเท่าไหร่ครับ','kâa-tam-niam tâo-rài khráb?')]},
{id:'signhere',w:'do',by:1,en:'Sign here.',v:[f('เซ็นตรงนี้','sen dtrong-née'),e('เซ็นตรงนี้หน่อยครับ','sen dtrong-née nòi khráb','a delivery rider'),o('กรุณาลงชื่อตรงนี้ครับ','gà-rú-naa long chûe dtrong-née khráb')]},
{id:'passport',w:'do',by:1,en:'Can I see your passport?',v:[f('ขอดูพาสปอร์ตหน่อย','kǒh duu páad-bpòhd nòi'),e('ขอดูพาสปอร์ตหน่อยครับ','kǒh duu páad-bpòhd nòi khráb','a man at a small guesthouse'),o('ขอหนังสือเดินทางด้วยครับ','kǒh nǎng-sǔe-doen-taang dûay khráb','an immigration officer')]},
{id:'next',w:'do',by:1,en:'You’re next.',v:[f('ถึงคิวแล้ว','tǔeng kiw láew'),e('คิวต่อไปค่ะ','kiw dtòh-bpai khâ','a woman at a food stall'),o('ขอเชิญหมายเลขสิบสองค่ะ','kǒh choen mǎai-lâyg sìb-sǒng khâ','the speakers at a bank')]},
{id:'park',w:'do',by:1,en:'You can’t park here.',v:[f('อย่าจอดตรงนี้','yàa jòhd dtrong-née'),e('ตรงนี้จอดไม่ได้นะครับ','dtrong-née jòhd mâi dâai ná khráb','a man outside his shop'),o('กรุณาอย่าจอดรถบริเวณนี้ครับ','gà-rú-naa yàa jòhd ród boh-rí-wayn née khráb','an announcement over the speakers')]},
{id:'shoes',w:'do',by:1,en:'Take your shoes off.',v:[f('ถอดรองเท้าด้วย','tòhd rohng-táao dûay'),e('ถอดรองเท้าก่อนนะคะ','tòhd rohng-táao gòhn ná khá','a woman at a massage shop'),o('กรุณาถอดรองเท้าก่อนเข้าค่ะ','gà-rú-naa tòhd rohng-táao gòhn kâo khâ','a guide in uniform at a museum')]},
{id:'wrong',w:'do',by:1,en:'What’s the matter?',v:[f('เป็นอะไร','bpen à-rai?'),e('เป็นอะไรมาคะ','bpen à-rai maa khá?','a pharmacist'),o('วันนี้มาด้วยอาการอะไรคะ','wan-née maa dûay aa-gaan à-rai khá?','a nurse with a form at a big hospital')]},
];}
(MORE.gloss??=[]).push(`bpáeb|แป๊บ|a moment
nueng|นึง|one; a (worn down from nùeng)
rêng|เร่ง|hurry; speed up
bao-bao|เบาๆ|quietly; gently
kwaam-gà-rú-naa|ความกรุณา|kindness (kǒh kwaam-gà-rú-naa: kindly…)
à-nú-yâad|อนุญาต|permission; allow
ráb-bprà-taan|รับประทาน|eat (formal)
sâab|ทราบ|know (polite)
dtìd-dtòh|ติดต่อ|contact
kòhb-prá-khun|ขอบพระคุณ|thank you (formal)
tôhd-tee|โทษที|sorry (casual)
kǒh-à-pai|ขออภัย|apologise (formal)
kǒh-dtua|ขอตัว|excuse yourself; take your leave
sà-daeng|แสดง|show; express
kwaam-yin-dee|ความยินดี|gladness; joy
dì-chǎn|ดิฉัน|I (formal, used by women)
bpàd-jù-ban|ปัจจุบัน|at present
bprà-gòhb|ประกอบ|carry on (a job)
aa-chêeb|อาชีพ|occupation
nǎng-sǔe-doen-taang|หนังสือเดินทาง|passport (formal)
mǎai-lâyg|หมายเลข|number (formal)
boh-rí-wayn|บริเวณ|area
sìb-sǒng|สิบสอง|twelve`);
// Words for the "Where are my gaps?" check, in six bands of 500 by how often they are written. Row: place in the frequency list | Thai | romanised | kind | English
// Left out on purpose: names, legal and newspaper words, loan words that sound like the English, and small words with no single meaning.
// Kind keeps the wrong answers alike: v something you do, a what it's like, n thing, b body, f food, z animal, p person, l place, t time, m idea.
MORE.gaps=[
// 1 to 500
`64|ปี|bpee|t|year
77|ประเทศ|bprà-tâyd|l|country
88|รู้|rúu|v|know (a fact)
105|เด็ก|dèg|p|child
106|ชีวิต|chee-wíd|m|life
112|พูด|pûud|v|speak
114|ใหม่|mài|a|new
118|ปัญหา|bpan-hǎa|m|problem
130|น้ำ|náam|f|water
138|เงิน|ngoen|n|money
140|ช่วย|chûay|v|help
146|ใหญ่|yài|a|big
152|แม่|mâe|p|mother
158|เมือง|mueang|l|town; city
160|เดิน|doen|v|walk
169|สูง|sǔung|a|high; tall
170|กิน|gin|v|eat
196|เพื่อน|pûean|p|friend
198|ถาม|tǎam|v|ask
206|ตา|dtaa|b|eye
209|ห้อง|hôhng|l|room
210|หนังสือ|nǎng-sǔe|n|book
217|พ่อ|pôh|p|father
219|สำคัญ|sǎm-kan|a|important
220|เปิด|bpòed|v|open; turn on
227|ภาษา|paa-sǎa|m|language
238|นั่ง|nâng|v|sit
239|ชื่อ|chûe|m|name
240|เดือน|duean|t|month
242|ผิด|pìd|a|wrong
246|รถ|ród|n|car; vehicle
249|ฟัง|fang|v|listen
250|เล็ก|lég|a|small
256|มือ|mue|b|hand
262|ยา|yaa|n|medicine
267|เล่น|lên|v|play
268|ซื้อ|súe|v|buy
271|ขาย|kǎai|v|sell
278|เลือก|lûeag|v|choose
279|อ่าน|àan|v|read
281|เขียน|kǐan|v|write
291|ราคา|raa-kaa|m|price
304|เปลี่ยน|bplìan|v|change
315|โอกาส|oh-gàad|m|chance; opportunity
322|ตอบ|dtòhb|v|answer
344|นอน|nohn|v|lie down; sleep
349|ครู|kruu|p|teacher
357|ง่าย|ngâai|a|easy
367|อายุ|aa-yú|m|age
374|หมอ|mǒh|p|doctor
378|เชื่อ|chûea|v|believe
380|ยาว|yaao|a|long (in length)
386|โรงเรียน|rohng-rian|l|school
392|วัด|wád|l|temple
395|หัว|hǔa|b|head
399|ตลาด|dtà-làad|l|market
401|จับ|jàb|v|catch; hold
404|ข้าว|kâaw|f|rice
421|วาง|waang|v|put down
424|ยืน|yuen|v|stand
430|รอ|roh|v|wait
436|สอน|sǒhn|v|teach
440|ใกล้|glâi|a|near
443|เพลง|playng|m|song
446|ปาก|bpàag|b|mouth
450|ยิ้ม|yím|v|smile
458|หาย|hǎai|v|disappear; go missing
462|ยาก|yâag|a|difficult
468|วันนี้|wan-née|t|today
484|สวย|sǔay|a|beautiful
487|ข่าว|kàaw|m|news`,
// 501 to 1000
`504|ทหาร|tá-hǎan|p|soldier
508|แดง|daeng|a|red
516|เหตุผล|hàyd-pǒn|m|reason
517|ปลา|bplaa|z|fish
521|ร้อน|róhn|a|hot
527|ประตู|bprà-dtuu|n|door
530|เรือ|ruea|n|boat
532|เต็ม|dtem|a|full (no space left)
535|หยุด|yùd|v|stop
545|คุย|kui|v|chat
550|พัก|pág|v|rest; stay
555|จำ|jam|v|remember
559|กลัว|glua|v|be afraid
560|ดำ|dam|a|black
566|ถนน|tà-nǒn|l|road
567|วิ่ง|wîng|v|run
570|ได้ยิน|dâai-yin|v|hear
571|อธิบาย|à-tí-baai|v|explain
574|ทอง|tohng|n|gold
579|ดาว|daao|n|star
583|จ่าย|jàai|v|pay
584|ป่า|bpàa|l|forest
594|ตัดสินใจ|dtàd-sǐn-jai|v|decide
598|เร็ว|reo|a|fast
599|คำถาม|kam-tǎam|m|question
602|หัวเราะ|hǔa-róh|v|laugh
604|ทะเล|tá-lay|l|sea
610|ตำรวจ|dtam-rùad|p|police officer
616|ทิ้ง|tíng|v|throw away
622|เก่า|gào|a|old (of things)
631|แก้ว|gâew|n|glass (for drinking)
640|อดีต|à-dèed|t|the past
647|อาชีพ|aa-chêeb|m|occupation; job
649|ตัด|dtàd|v|cut
667|ภาษี|paa-sěe|m|tax
668|นักเรียน|nág-rian|p|pupil; school student
675|หมู่บ้าน|mùu-bâan|l|village
680|เตรียม|dtriam|v|prepare
683|หนี|něe|v|run away; escape
689|หนัก|nàg|a|heavy
697|เลือด|lûead|b|blood
708|เสื้อ|sûea|n|shirt; top
712|ห้าม|hâam|v|forbid
723|ขา|kǎa|b|leg
730|ยาย|yaai|p|grandmother (your mother’s mother)
736|กว้าง|gwâang|a|wide
737|เบา|bao|a|light (not heavy)
739|สั้น|sân|a|short (in length)
745|แปลก|bplàeg|a|strange
755|ชวน|chuan|v|invite someone along
760|ลืม|luem|v|forget
769|ย้าย|yáai|v|move (to a new place)
770|เอกสาร|àyg-gà-sǎan|n|document
783|เช้า|cháo|t|morning
785|นก|nóg|z|bird
786|หนี้|nêe|m|debt
787|โต๊ะ|dtó|n|table; desk
792|ช้า|cháa|a|slow
794|หวัง|wǎng|v|hope
810|อันตราย|an-dtà-raai|a|dangerous
831|ชั่วโมง|chûa-mohng|t|hour
833|สามี|sǎa-mee|p|husband
836|ประสบการณ์|bprà-sòb-gaan|m|experience
838|ลึก|lúeg|a|deep
846|สุขภาพ|sùg-kà-pâab|m|health
848|แฟน|faen|p|boyfriend or girlfriend
861|เกาะ|gòh|l|island
863|ปลอดภัย|bplòhd-pai|a|safe
866|อนาคต|à-naa-kód|t|the future
876|เงียบ|ngîab|a|quiet
878|แต่งงาน|dtàeng-ngaan|v|get married
881|ฝัน|fǎn|v|dream
883|ปลูก|bplùug|v|plant; grow (plants)
888|โทรศัพท์|toh-rá-sàb|n|telephone
889|ฝึก|fùeg|v|practise; train
895|แปล|bplae|v|translate
908|ญาติ|yâad|p|relative
917|นาที|naa-tee|t|minute
937|โรงพยาบาล|rohng-pá-yaa-baan|l|hospital
941|กลิ่น|glìn|m|smell
947|แนะนำ|náe-nam|v|recommend; introduce
954|เท้า|táao|b|foot
966|หู|hǔu|b|ear
967|สมอง|sà-mǒhng|b|brain
968|แขน|kǎen|b|arm
970|ธนาคาร|tá-naa-kaan|l|bank (for money)
971|หัวหน้า|hǔa-nâa|p|boss
976|ลูกค้า|lûug-káa|p|customer
978|หิน|hǐn|n|stone; rock
984|สะดวก|sà-dùag|a|convenient`,
// 1001 to 1500
`1002|หายใจ|hǎai-jai|v|breathe
1005|หวาน|wǎan|a|sweet
1015|ภรรยา|pan-rá-yaa|p|wife
1020|กระเป๋า|grà-bpǎo|n|bag
1022|โรงแรม|rohng-raem|l|hotel
1023|คอ|koh|b|neck; throat
1035|เครื่องมือ|krûeang-mue|n|tool
1036|สนุก|sà-nùg|a|fun
1038|ปฏิเสธ|bpà-dtì-sàyd|v|refuse
1044|โรงงาน|rohng-ngaan|l|factory
1046|โกรธ|gròhd|a|angry
1049|ตื่น|dtùen|v|wake up
1050|บิน|bin|v|fly
1057|ดึง|dueng|v|pull
1058|พยาบาล|pá-yaa-baan|p|nurse
1061|หยิบ|yìb|v|pick up (with your hand)
1068|คะแนน|ká-naen|m|score; points
1077|ปรึกษา|bprùeg-sǎa|v|ask for advice
1082|จ้าง|jâang|v|hire
1084|ม้า|máa|z|horse
1085|หอม|hǒhm|a|nice-smelling
1096|หนังสือพิมพ์|nǎng-sǔe-pim|n|newspaper
1100|ดอกไม้|dòhg-mái|n|flower
1118|ล้าง|láang|v|wash (dishes, hands)
1127|นิ้ว|níw|b|finger
1128|ระวัง|rá-wang|v|be careful
1129|รางวัล|raang-wan|m|prize
1130|สะอาด|sà-àad|a|clean
1133|บรรยากาศ|ban-yaa-gàad|m|atmosphere
1138|เขียว|kǐaw|a|green
1148|ท้อง|tóhng|b|stomach; tummy
1150|น้ำหนัก|nám-nàg|m|weight
1158|แม่น้ำ|mâe-náam|l|river
1159|ผัก|pàg|f|vegetable
1162|สถานี|sà-tǎa-nee|l|station
1163|ชนะ|chá-ná|v|win
1164|ฝาก|fàag|v|leave (something) with someone
1171|หมา|mǎa|z|dog
1173|ว่าง|wâang|a|free; not busy
1199|คิดถึง|kíd-tǔeng|v|miss (someone)
1228|ผสม|pà-sǒm|v|mix
1230|ดื่ม|dùem|v|drink
1237|ปืน|bpuen|n|gun
1247|รับผิดชอบ|ráb-pìd-chôhb|v|be responsible for
1248|หนาว|nǎao|a|cold (of weather)
1262|ลุง|lung|p|uncle (older than your mum or dad)
1274|กระดาษ|grà-dàad|n|paper
1286|น่าสนใจ|nâa-sǒn-jai|a|interesting
1287|ทน|ton|v|put up with; endure
1298|กีฬา|gee-laa|m|sport
1304|สนาม|sà-nǎam|l|sports ground; lawn
1308|ขับรถ|kàb-ród|v|drive
1311|วาด|wâad|v|draw (a picture)
1314|โฆษณา|kôhd-sà-naa|m|advertisement
1316|แผนที่|pǎen-têe|n|map
1320|สัปดาห์|sàb-daa|t|week
1323|เช่า|châo|v|rent
1339|ไล่|lâi|v|chase away
1344|เหนื่อย|nùeay|a|tired
1349|ไก่|gài|z|chicken
1362|น่ารัก|nâa-rág|a|cute
1368|แพง|paeng|a|expensive
1369|ลงทุน|long-tun|v|invest
1394|แข็งแรง|kǎeng-raeng|a|strong; fit
1402|ขนม|kà-nǒm|f|snack; sweet
1409|จอด|jòhd|v|park (a car)
1412|ฟัน|fan|b|tooth
1413|ตกใจ|dtòg-jai|v|be startled
1414|วางแผน|waang-pǎen|v|make a plan
1420|นิสัย|ní-sǎi|m|habit; character
1421|น้ำตาล|nám-dtaan|f|sugar
1423|กุ้ง|gûng|f|prawn
1426|ชาวนา|chaao-naa|p|rice farmer
1433|เศร้า|sâo|a|sad
1445|เตือน|dtuean|v|warn; remind
1447|ทุกวันนี้|túg-wan-née|t|these days
1453|ช้าง|cháang|z|elephant
1454|เต้น|dtên|v|dance
1455|เงินเดือน|ngoen-duean|m|salary
1461|เตียง|dtiang|n|bed
1465|ทราย|saai|n|sand
1469|ตู้|dtûu|n|cupboard
1479|วิทยุ|wíd-tá-yú|n|radio
1482|แต่งตัว|dtàeng-dtua|v|get dressed
1488|สว่าง|sà-wàang|a|bright
1499|ร้องไห้|róhng-hâi|v|cry`,
// 1501 to 2000
`1508|จาน|jaan|n|plate
1521|แห้ง|hâeng|a|dry
1522|เหลือง|lǔeang|a|yellow
1525|ไหว้|wâi|v|greet with palms together
1531|ก้ม|gôm|v|bend down; bow your head
1543|ดอกเบี้ย|dòhg-bîa|m|interest (on money)
1551|ไข่|kài|f|egg
1554|ชื่อเสียง|chûe-sǐang|m|fame; reputation
1556|บ่น|bòn|v|complain
1558|เผา|pǎo|v|burn (something)
1568|นาฬิกา|naa-lí-gaa|n|clock; watch
1574|สมัคร|sà-màg|v|apply; sign up
1585|มืด|mûed|a|dark
1586|ดีใจ|dee-jai|a|glad
1587|พี่ชาย|pêe-chaai|p|older brother
1589|แย่|yâe|a|terrible; bad
1597|บันได|ban-dai|n|stairs; ladder
1598|รองเท้า|rohng-táao|n|shoe
1599|กังวล|gang-won|v|worry
1615|วัยรุ่น|wai-rûn|p|teenager
1619|คลอง|klohng|l|canal
1620|ตื่นเต้น|dtùen-dtên|a|excited
1621|ยกเลิก|yóg-lôeg|v|cancel
1623|เก้าอี้|gâo-êe|n|chair
1628|ป่วย|bpùay|a|ill
1630|ซัก|ság|v|wash (clothes)
1643|โชคดี|chôhg-dee|a|lucky
1645|ผู้จัดการ|pûu-jàd-gaan|p|manager
1646|จดหมาย|jòd-mǎai|n|letter (that you post)
1649|ขยับ|kà-yàb|v|move a little; shift
1655|เสือ|sǔea|z|tiger
1659|ล้ม|lóm|v|fall over
1670|กางเกง|gaang-gayng|n|trousers
1673|รถไฟ|ród-fai|n|train
1674|เบื่อ|bùea|a|bored
1687|บุหรี่|bù-rèe|n|cigarette
1688|หนา|nǎa|a|thick
1689|เติม|dtoem|v|top up; add more
1701|ผลไม้|pǒn-lá-mái|f|fruit
1702|หญ้า|yâa|n|grass
1705|หลีกเลี่ยง|lèeg-lîang|v|avoid
1706|เท|tay|v|pour
1720|ตะโกน|dtà-gohn|v|shout
1723|แข็ง|kǎeng|a|hard (not soft)
1730|กอด|gòhd|v|hug
1748|สั่น|sàn|v|shake; tremble
1757|เหรียญ|rǐan|n|coin
1767|ฉลาด|chà-làad|a|clever
1774|คม|kom|a|sharp
1775|จมูก|jà-mùug|b|nose
1785|ผูก|pùug|v|tie
1786|ศัตรู|sàd-dtruu|p|enemy
1788|กำลังใจ|gam-lang-jai|m|encouragement; moral support
1789|กระจก|grà-jòg|n|mirror
1795|กำไร|gam-rai|m|profit
1801|ครัว|krua|l|kitchen
1804|ขยะ|kà-yà|n|rubbish
1808|บ่าย|bàai|t|afternoon
1817|กัด|gàd|v|bite
1818|แข่ง|kàeng|v|compete; race
1823|เครื่องบิน|krûeang-bin|n|aeroplane
1832|ผ่าตัด|pàa-dtàd|v|operate (in hospital)
1841|ประหยัด|bprà-yàd|v|save money; be thrifty
1849|ลาก|lâag|v|drag
1858|นม|nom|f|milk
1870|พรุ่งนี้|prûng-née|t|tomorrow
1886|มีด|mêed|n|knife
1888|กล้ามเนื้อ|glâam-núea|b|muscle
1898|ลาออก|laa-òhg|v|resign
1903|เทียน|tian|n|candle
1904|ยุ่ง|yûng|a|busy
1910|หมุน|mǔn|v|turn; spin
1920|อุบัติเหตุ|ù-bàd-dtì-hàyd|m|accident
1925|ห้องน้ำ|hôhng-náam|l|bathroom; toilet
1927|คิ้ว|kíw|b|eyebrow
1928|อาย|aai|a|shy; embarrassed
1932|หน้าต่าง|nâa-dtàang|n|window
1940|งง|ngong|a|confused
1943|ขวด|kùad|n|bottle
1944|ซ่อน|sôhn|v|hide (something)
1959|นักท่องเที่ยว|nág-tôhng-tîaw|p|tourist
1960|กล้อง|glôhng|n|camera
1966|กลางคืน|glaang-kuen|t|night-time
1968|สงสาร|sǒng-sǎan|v|feel sorry for
1972|เกลียด|glìad|v|hate
1982|กระดูก|grà-dùug|b|bone
1987|ดารา|daa-raa|p|film or TV star
1995|กล่อง|glòhng|n|box
1998|สะพาน|sà-paan|l|bridge`,
// 2001 to 2500
`2002|วินาที|wí-naa-tee|t|second (part of a minute)
2004|พลิก|plíg|v|flip; turn over
2015|จ้อง|jôhng|v|stare
2025|ซับซ้อน|sáb-sóhn|a|complicated
2026|แวะ|wáe|v|stop by; drop in
2034|แกล้ง|glâeng|v|tease; play a trick on
2042|ไหล่|lài|b|shoulder
2050|กระโดด|grà-dòhd|v|jump
2059|ถอด|tòhd|v|take off (clothes, shoes)
2062|ผู้ช่วย|pûu-chûay|p|assistant
2066|เจาะ|jòh|v|drill; pierce
2072|เครียด|krîad|a|stressed
2073|ส้ม|sôm|f|orange (the fruit)
2075|แมว|maew|z|cat
2076|เจ้าหญิง|jâo-yǐng|p|princess
2079|หลอก|lòhg|v|deceive; fool
2090|บริจาค|boh-rí-jàag|v|donate
2093|ถ้วย|tûay|n|cup
2095|กลม|glom|a|round
2100|นักเขียน|nág-kǐan|p|writer
2101|หอย|hǒi|f|clam, mussel or oyster
2114|มลพิษ|mon-lá-píd|m|pollution
2115|ช้อน|chóhn|n|spoon
2127|ต้ม|dtôm|v|boil
2128|หิว|hǐu|a|hungry
2136|แก้ม|gâem|b|cheek
2138|เดา|dao|v|guess
2139|ออกกำลังกาย|òhg-gam-lang-gaai|v|exercise
2140|ลิ้น|lín|b|tongue
2144|อ้วน|ûan|a|fat
2145|มะเร็ง|má-reng|m|cancer
2161|ตลก|dtà-lòg|a|funny
2176|พ่อค้า|pôh-káa|p|trader; stallholder (a man)
2178|ยืด|yûed|v|stretch
2182|ชายแดน|chaai-daen|l|border (of a country)
2189|ดุ|dù|a|fierce; strict
2193|ภูเขา|puu-kǎo|l|mountain
2201|จด|jòd|v|write down; make a note
2204|วัว|wua|z|cow
2213|ชมพู|chom-puu|a|pink
2233|แจก|jàeg|v|hand out; give away
2237|พลาด|plâad|v|miss (a chance, a bus)
2242|ขี่|kèe|v|ride (a bike, a horse)
2251|ขโมย|kà-moi|v|steal
2260|อิ่ม|ìm|a|full (after eating)
2279|ที่พัก|têe-pág|l|place to stay
2286|รบกวน|rób-guan|v|disturb; bother
2288|ซอง|sohng|n|envelope; sachet
2297|แคบ|kâeb|a|narrow
2305|แป้ง|bpâeng|f|flour; powder
2313|ฉลอง|chà-lǒhng|v|celebrate
2316|ซ่อม|sôhm|v|repair
2326|เผลอ|plǒe|v|do something without thinking
2332|สมัยก่อน|sà-mǎi-gòhn|t|in the old days
2333|น่ากลัว|nâa-glua|a|frightening
2336|ตบ|dtòb|v|slap
2354|น้องชาย|nóhng-chaai|p|younger brother
2356|ถอย|tǒi|v|move back; reverse
2358|รสชาติ|ród-châad|m|taste; flavour
2360|ขุด|kùd|v|dig
2361|ไข้|kâi|m|fever
2364|วันหยุด|wan-yùd|t|day off; holiday
2366|ปลอม|bplohm|a|fake
2380|มรดก|moh-rá-dòg|m|inheritance
2384|หลุม|lǔm|n|hole (in the ground)
2390|แย่ง|yâeng|v|snatch; grab before others
2394|รวย|ruay|a|rich
2396|จอ|joh|n|screen
2398|ทะเลาะ|tá-lóh|v|argue; quarrel
2409|กุญแจ|gun-jae|n|key
2412|ระยะทาง|rá-yá-taang|m|distance
2421|เมา|mao|a|drunk
2423|โง่|ngôh|a|stupid
2426|ภูมิใจ|puum-jai|a|proud
2431|เพื่อนบ้าน|pûean-bâan|p|neighbour
2434|ทางออก|taang-òhg|l|exit
2441|ผิดหวัง|pìd-wǎng|a|disappointed
2457|หลังคา|lǎng-kaa|n|roof
2458|ควาย|kwaai|z|buffalo
2462|จักรยาน|jàg-grà-yaan|n|bicycle
2464|โยน|yohn|v|throw (to someone)
2468|ท้องฟ้า|tóhng-fáa|n|sky
2478|โชค|chôhg|m|luck
2487|ความเร็ว|kwaam-reo|m|speed
2489|ค่าเช่า|kâa-châo|m|rent (the money)
2492|ลิง|ling|z|monkey
2494|สนามบิน|sà-nǎam-bin|l|airport
2499|เข็ม|kěm|n|needle`,
// 2501 to 3000
`2515|นวด|nûad|v|massage
2522|บีบ|bèeb|v|squeeze
2524|ศักดิ์สิทธิ์|sàg-sìd|a|sacred
2527|ด่วน|dùan|a|urgent
2531|อ่อนแอ|òhn-ae|a|weak
2532|ควัน|kwan|n|smoke
2534|หงุดหงิด|ngùd-ngìd|a|irritable
2539|นุ่ม|nûm|a|soft
2544|นักร้อง|nág-róhng|p|singer
2556|สวด|sùad|v|chant; pray
2558|ตุ๊กตา|dtúg-gà-dtaa|n|doll
2564|ผัด|pàd|v|stir-fry
2579|งู|nguu|z|snake
2580|พิพิธภัณฑ์|pí-píd-tá-pan|l|museum
2599|มารยาท|maa-rá-yâad|m|manners
2604|ปอด|bpòhd|b|lung
2613|เข่า|kào|b|knee
2623|ปลุก|bplùg|v|wake someone up
2638|ของขวัญ|kǒhng-kwǎn|n|present; gift
2642|แตะ|dtàe|v|touch lightly; tap
2647|เลขานุการ|lay-kǎa-nú-gaan|p|secretary
2660|ปราสาท|bpraa-sàad|l|castle
2663|หาด|hàad|l|beach
2664|ดาบ|dàab|n|sword
2670|สมุด|sà-mùd|n|notebook
2680|ยืม|yuem|v|borrow
2681|เลีย|lia|v|lick
2683|รั้ว|rúa|n|fence
2685|น้ำใจ|náam-jai|m|kindness; generosity
2686|ต่อรอง|dtòh-rohng|v|bargain; negotiate
2688|ใบไม้|bai-mái|n|leaf
2690|คลุม|klum|v|cover (with a cloth)
2694|ต่างจังหวัด|dtàang-jang-wàd|l|provinces outside Bangkok
2698|เศรษฐี|sàyd-těe|p|very rich person
2699|นักกีฬา|nág-gee-laa|p|sportsperson
2718|เมฆ|mâyg|n|cloud
2730|อึดอัด|ùed-àd|a|uncomfortable; ill at ease
2734|ม่วง|mûang|a|purple
2736|คุ้ม|kúm|a|worth it; good value
2741|จอง|johng|v|book; reserve
2755|สมุนไพร|sà-mǔn-prai|f|herbs (for medicine)
2759|โจร|john|p|robber
2764|พริก|príg|f|chilli
2768|แลก|lâeg|v|exchange; swap
2769|ขยัน|kà-yǎn|a|hardworking
2770|เหงา|ngǎo|a|lonely
2774|หม้อ|môh|n|pot (for cooking)
2783|เขื่อน|kùean|l|dam
2787|เคาะ|kóh|v|knock
2789|ยี่ห้อ|yêe-hôh|m|brand
2791|ผู้โดยสาร|pûu-doi-sǎan|p|passenger
2793|เกลือ|gluea|f|salt
2796|แหวน|wǎen|n|ring (for your finger)
2799|บาป|bàab|m|sin
2807|ขอร้อง|kǒh-róhng|v|beg; plead
2808|โกหก|goh-hòg|v|tell a lie
2812|กระซิบ|grà-síb|v|whisper
2818|อุ่น|ùn|a|warm
2819|จราจร|jà-raa-john|m|traffic
2822|เซ็น|sen|v|sign (your name)
2827|เทศกาล|tâyd-sà-gaan|t|festival
2828|กวาด|gwàad|v|sweep
2839|เน่า|nâo|a|rotten
2843|เปื้อน|bpûean|a|stained; dirty
2847|ขู่|kùu|v|threaten
2848|ร่ม|rôm|n|umbrella
2863|สุภาพ|sù-pâab|a|polite
2866|ชาม|chaam|n|bowl
2874|รั่ว|rûa|v|leak
2881|แบก|bàeg|v|carry on your shoulder or back
2888|อุ้ม|ûm|v|carry in your arms
2889|ว่ายน้ำ|wâai-náam|v|swim
2892|ดึก|dùeg|t|late at night
2901|ฝา|fǎa|n|lid
2913|เชือก|chûeag|n|rope
2915|เถียง|tǐang|v|argue back
2926|ใจดี|jai-dee|a|kind
2932|ฝุ่น|fùn|n|dust
2943|รหัส|rá-hàd|m|password; code
2948|เป่า|bpào|v|blow
2958|ถ้ำ|tâm|l|cave
2959|แมลง|má-laeng|z|insect
2960|ค่าธรรมเนียม|kâa-tam-niam|m|fee
2970|ปีใหม่|bpee-mài|t|New Year
2981|เอว|eo|b|waist
2993|เหยียบ|yìab|v|step on
2998|เทา|tao|a|grey`,
].map(t=>t.split('\n').map(r=>{const [rank,th,rom,kind,en]=r.split('|');return {rank:+rank,th,rom,kind,en}}));
// Too close in meaning, or too easy to argue about, to be offered side by side.
MORE.gapsAlike=`ถาม ขอร้อง ปรึกษา
นอน พัก
หนี หลีกเลี่ยง วิ่ง ไล่
หยุด ยกเลิก จอด พัก
ทะเลาะ เถียง
เตือน ห้าม ขู่
นวด บีบ
จับ หยิบ แย่ง ขโมย
กอด อุ้ม แบก ลาก ดึง จับ
ย้าย ขยับ เปลี่ยน ถอย
สอน อธิบาย
พูด คุย กระซิบ ตะโกน
ตอบ พูด
เลือก ตัดสินใจ
เตรียม วางแผน
ชวน แนะนำ
หลอก โกหก แกล้ง
ฝึก ออกกำลังกาย
กลัว ตกใจ กังวล
หวัง ฝัน เชื่อ
ต้ม ผัด เผา
แตะ เคาะ ตบ
เขียน จด วาด เซ็น
ซื้อ จ่าย เช่า จ้าง จอง
ขาย แลก แจก บริจาค
แข่ง ชนะ วิ่ง
หมุน พลิก
ทน รอ
ซ่อน คลุม หาย
วาง ทิ้ง ฝาก
ลืม พลาด เผลอ คิดถึง
ปลุก ตื่น
กิน ดื่ม เลีย กัด
เจาะ ขุด
ล้ม ก้ม
เกลียด บ่น
ฟัง ได้ยิน
เท รั่ว เติม ผสม
ปฏิเสธ ห้าม ยกเลิก
แต่งตัว ถอด
ยิ้ม หัวเราะ
รู้ จำ เชื่อ
ไหว้ สวด ก้ม
ยาก ซับซ้อน
แปลก ตลก สนุก
เศร้า ผิดหวัง เหงา เบื่อ
ดีใจ ตื่นเต้น โชคดี ภูมิใจ สนุก
แข็งแรง แข็ง
เครียด หงุดหงิด โกรธ ดุ อึดอัด
สวย น่ารัก
ป่วย อ่อนแอ เหนื่อย
แย่ ผิด เน่า
ร้อน อุ่น
สุภาพ ใจดี
ง่าย สะดวก
สำคัญ น่าสนใจ
อาย งง
เร็ว ด่วน
อันตราย น่ากลัว
เน่า เปื้อน
ใหญ่ อ้วน กว้าง หนา
เล็ก แคบ สั้น
ยุ่ง เหนื่อย เครียด
รวย แพง คุ้ม
เต็ม อิ่ม
สูง ยาว
ใหม่ สะอาด
ปลอม ผิด
ถ้วย แก้ว ขวด ชาม จาน
กระเป๋า กล่อง ซอง
หนังสือ สมุด หนังสือพิมพ์ เอกสาร กระดาษ จดหมาย
ดาว ท้องฟ้า เมฆ
ประตู หน้าต่าง
หญ้า ใบไม้ ดอกไม้
มีด ดาบ ปืน
เงิน เหรียญ ทอง
ควัน ฝุ่น เมฆ ขยะ
หิน ทราย
ฝา หลังคา
จอ กระจก
เสื้อ กางเกง
รถ รถไฟ จักรยาน
หลุม ทราย
โทรศัพท์ วิทยุ
หม้อ ชาม
เพื่อน แฟน เพื่อนบ้าน
เด็ก นักเรียน วัยรุ่น
หัวหน้า ผู้จัดการ
หมอ พยาบาล
ลูกค้า พ่อค้า
ทหาร ตำรวจ
ดารา นักร้อง
พี่ชาย น้องชาย
เศรษฐี เจ้าหญิง
นักท่องเที่ยว ผู้โดยสาร
ผู้ช่วย เลขานุการ พยาบาล
สามี แฟน ภรรยา
แม่ ยาย ญาติ
พ่อ ลุง ญาติ
พี่ชาย ญาติ น้องชาย
โจร ศัตรู
ห้อง ห้องน้ำ ครัว
ถนน สะพาน
แม่น้ำ ทะเล คลอง หาด เขื่อน
เมือง หมู่บ้าน ประเทศ ต่างจังหวัด ชายแดน
โรงแรม ที่พัก
วัด ปราสาท พิพิธภัณฑ์
ภูเขา ถ้ำ ป่า
สถานี สนามบิน
เกาะ หาด
อดีต สมัยก่อน
ทุกวันนี้ วันนี้
วันหยุด ปีใหม่ เทศกาล
กลางคืน ดึก
พรุ่งนี้ อนาคต
อาชีพ เงินเดือน
ราคา ค่าเช่า ค่าธรรมเนียม ภาษี หนี้ ดอกเบี้ย กำไร เงินเดือน มรดก
คะแนน รางวัล
เหตุผล คำถาม ปัญหา
กลิ่น รสชาติ
ชื่อเสียง ชื่อ ยี่ห้อ
โชค โอกาส
สุขภาพ ไข้ มะเร็ง
นิสัย มารยาท น้ำใจ กำลังใจ
ระยะทาง ความเร็ว น้ำหนัก
ข่าว โฆษณา
อุบัติเหตุ จราจร ปัญหา
ชีวิต ประสบการณ์ อายุ
ขา เข่า เท้า
มือ นิ้ว แขน
ปาก ลิ้น ฟัน
ท้อง เอว
หัว สมอง
แขน ไหล่
แก้ม ปาก
ขนม น้ำตาล
ผลไม้ ส้ม
วัว ควาย
กุ้ง หอย
โยน ทิ้ง`.split('\n').map(g=>g.split(' '));
// The same words can be tapped for their meaning in any line.
(MORE.gloss??=[]).push(MORE.gaps.flat().map(x=>[x.rom,x.th,x.en].join('|')).join('\n'));
// Of those, the ones people also say often, by band. The quick check on the first visit asks only these. Worked out as in tests/starters.js.
MORE.gapsSaid=[
'ปี รู้ เด็ก ชีวิต พูด เงิน ช่วย แม่ กิน เพื่อน ถาม ตา พ่อ สำคัญ เปิด นั่ง ชื่อ เดือน ผิด รถ ฟัง ยา ตอบ ง่าย อายุ หมอ เชื่อ จับ วาง รอ หาย วันนี้ สวย',
'ทหาร เหตุผล ร้อน ประตู หยุด คุย จำ กลัว ถนน วิ่ง ได้ยิน อธิบาย ตัดสินใจ เร็ว คำถาม หัวเราะ ตำรวจ ทิ้ง หนี เลือด ห้าม ขา เบา แปลก ลืม เช้า ช้า หวัง อันตราย ชั่วโมง ลึก แฟน ปลอดภัย เงียบ แต่งงาน โทรศัพท์ แปล นาที โรงพยาบาล หัวหน้า',
'หายใจ ภรรยา กระเป๋า โรงแรม คอ สนุก โกรธ ตื่น บิน ดึง พยาบาล คะแนน นิ้ว ระวัง ท้อง ชนะ ฝาก หมา ว่าง คิดถึง ดื่ม ปืน หนาว ลุง น่าสนใจ ทน สัปดาห์ เหนื่อย น่ารัก จอด ฟัน ตกใจ เตือน เต้น ร้องไห้',
'นาฬิกา มืด ดีใจ พี่ชาย แย่ รองเท้า กังวล ตื่นเต้น ยกเลิก ป่วย ซัก โชคดี ผู้จัดการ จดหมาย ขยับ เสือ รถไฟ เท ตะโกน เหรียญ ฉลาด บ่าย เครื่องบิน นม พรุ่งนี้ มีด ลาออก ยุ่ง หมุน อุบัติเหตุ ห้องน้ำ อาย ซ่อน กล้อง เกลียด กล่อง',
'วินาที ซับซ้อน กระโดด ถอด ผู้ช่วย เครียด แมว เจ้าหญิง หลอก ถ้วย นักเขียน หิว เดา อ้วน มะเร็ง ตลก ดุ ภูเขา พลาด ขโมย อิ่ม รบกวน ซอง ฉลอง น่ากลัว น้องชาย ถอย วันหยุด หลุม จอ ทะเลาะ กุญแจ เมา โง่ ภูมิใจ เพื่อนบ้าน ทางออก ผิดหวัง ท้องฟ้า โชค ความเร็ว ลิง สนามบิน',
'ศักดิ์สิทธิ์ ด่วน อ่อนแอ ตุ๊กตา งู ปอด ของขวัญ แตะ ปราสาท ดาบ เลีย คุ้ม จอง โจร แลก เคาะ ผู้โดยสาร เกลือ แหวน บาป ขอร้อง โกหก กระซิบ เซ็น สุภาพ ว่ายน้ำ ดึก เชือก ใจดี รหัส เป่า แมลง ปีใหม่ เหยียบ'].map(t=>t.split(' '));
// CONTENT ONLY. Meanings for words in the everyday-word sentences that the game had no meaning for. Row: romanised|Thai|meaning
(MORE.gloss??=[]).push(`
sà-nǎam-bin|สนามบิน|airport
puu-gèd|ภูเก็ต|Phuket (an island)
jâeng|แจ้ง|report; let someone know
óhf-fíd|ออฟฟิศ|office
bpoe-sen|เปอร์เซ็นต์|per cent
jan|จันทร์|Monday
tǎng|ถัง|bin; tank; bucket
hǔa-hǐn|หัวหิน|Hua Hin (a seaside town)
nóhn|โน้น|over there
ban-dai|บันได|stairs
tà-nàd|ถนัด|good at; handy with
néd|เน็ต|the internet
raao|ราว|rail
kom|คอม|computer
bùud|บูด|gone off
bpùm|ปุ่ม|button (to press)
grà-dum|กระดุม|button (on clothes)
pá-nág-ngaan|พนักงาน|member of staff
lai|ไลน์|LINE (the chat app)
yêe-bpùn|ญี่ปุ่น|Japan; Japanese
káo-dtôe|เคาน์เตอร์|counter
sùg-kà-pâab|สุขภาพ|health
ohn-lai|ออนไลน์|online
bpáeb|แป๊บ|a moment
sîn|สิ้น|end
póg|พก|carry with you
tú-rian|ทุเรียน|durian
tâa|ท่า|position; way of holding yourself
má-laeng-sàab|แมลงสาบ|cockroach
kà-nàad-née|ขนาดนี้|this much; as much as this
kà-nàad-nán|ขนาดนั้น|that much; as much as that
chúd|ชุด|outfit; set
fúd-bon|ฟุตบอล|football
léb|เล็บ|nail (finger or toe)
doi|โดย|by; through
lòhg|หลอก|trick; fool
sǎo|เสาร์|Saturday
má-kǎam|มะขาม|tamarind
tee-rai|ทีไร|every time; whenever
sǎa-kǎa|สาขา|branch (of a shop)
mûea-yen|เมื่อเย็น|this evening (earlier)
laao|ลาว|Laos; Lao
lâang|ล่าง|lower; bottom
kwaam-ráb-pìd-chôhb|ความรับผิดชอบ|sense of responsibility
dèg-dèg|เด็กๆ|children; when I was little
raeng-raeng|แรงๆ|hard; with force
cháo-cháo|เช้าๆ|early in the morning
yâad-yâad|ญาติๆ|relatives
nǎa-nǎa|หนาๆ|nice and thick
bòi-bòi|บ่อยๆ|often; again and again
dùeg-dùeg|ดึกๆ|late at night
róhn-róhn|ร้อนๆ|while it’s hot; piping hot
bprîaw-bprîaw|เปรี้ยวๆ|nice and sour
naan-naan|นานๆ|for ages; now and then
sâo-sâo|เศร้าๆ|a bit sad
lég-lég|เล็กๆ|small; little
dang-dang|ดังๆ|loudly
ngâai-ngâai|ง่ายๆ|simple; simply
hîng|หิ้ง|shelf on the wall
chá-níd|ชนิด|kind; type
sàb-daa|สัปดาห์|week
moh-rá-dòg|มรดก|inheritance
hǒi|หอย|clam, mussel or oyster
mái-toh|ไม้โท|the tone mark ้
mái-èg|ไม้เอก|the tone mark ่
nám-gaeng|น้ำแกง|soup
dtrùad-sòhb|ตรวจสอบ|check; inspect (formal)
nág-ban-chee|นักบัญชี|accountant
laan|ลาน|open ground; yard
chǒei-chǒei|เฉยๆ|nothing special; just so-so
doh-nád|โดนัท|donut; also the cat’s name in “Where’s Donut?”
sôhn-hǎa|ซ่อนหา|hide-and-seek
dâan-kâang|ด้านข้าง|at the side
fohm|ฟอร์ม|form (to fill in)
prae|แพร|Prae (a woman’s name)
fǎa-fàed|ฝาแฝด|twins
yen-yen|เย็นๆ|cool; nice and cool
jà-mùug|จมูก|nose
wai|ไว|quick; sharp
úi|อุ๊ย|oh, oops
bpàed-sìb-bpàed|แปดสิบแปด|eighty-eight
yaa-gâe|ยาแก้|medicine for
mâag-gwàa|มากกว่า|more; rather
`);
// CONTENT ONLY. Grammar Quests: each teaches one way of building a sentence, with less help as it goes on. src/58-grammar-quests.js runs them.
// title, tag (a word or two for the trail on the Learn page), at (which part of the first picture shows there), sub ("Learn how to..."), can: what you can say by the end. pat: the pattern in data/patterns.js that brings it back in reviews. shape: what stays at the top of the screen, by name.
// pics: game/art/q-name.webp. Figures: [picture, x, y, size, facing, arm] on a picture 2000 wide and 900 high.
// steps, in order. part: 1 to 6, see GQPARTS in the source.
// THE RULE FOR NOUNS: a quest teaches a sentence, not words. Every noun the learner has to use, or tell apart, must be one Thai took from English (loan), so nobody needs to have learned it.
//  Any other word they need is one the quest teaches (frame) or is in that step's clue, which is on the page unless how is 'free'. tests/quests.js checks all of this. What other people say can use anything, because the English is there to look at.
//  hear: people talk, and you listen.   spot: find the part that never changes, then the rule.   pick: which of two sentences fits.
//  who: a picture of a person and three facts about them. opts: [line, 1 if it fits, why]. The learner picks what to say to them.
//  turn: you say something. how: 'build' (word tiles), 'say' (from memory) or 'free' (you decide). want: what to say, in English. me: one good way to say it.
//   ok: what must be in it, in this order. Each part is the ways to say it, Thai=romanised, with / between them. no: words that show the wrong shape was used, for an action or at the end of an answer. order, miss, wrong: what to tell somebody who swapped the parts, left the last one out, or used a word in no.
//   tall: 1 if the picture must be seen whole, because what matters is near the top of it.
//   pol: 1 if the polite word at the end is part of the answer.   prac (on the quest itself): the practice activity offered when it is finished.
//   again: what the other person says if you ask the last question again (that isn't a mistake).   them: what they say back.   then: what happens next.
{const WHERE=`อยู่ไหน=yùu nǎi/อยู่ที่ไหน=yùu têe-nǎi/อยู่ตรงไหน=yùu dtrong nǎi/อยู่ทางไหน=yùu taang nǎi/อยู่แถวไหน=yùu tǎew nǎi/ไปทางไหน=bpai taang nǎi`, DO=`ที่ไหน=têe-nǎi/ตรงไหน=dtrong nǎi`, CAFE=`คาเฟ่=kaa-fây/คาเฟ่=cafe/ร้านกาแฟ=ráan gaa-fae`, ATM=`เอทีเอ็ม=ay-tee-em/เอทีเอ็ม=atm`, SEVEN=`เซเว่น=say-wên/เซเว่น=seven/เซเว่น=eleven`, MART=`มินิมาร์ท=mí-nì-máad/มินิมาร์ท=minimart/มินิมาร์ท=minimat`, TAXI=`แท็กซี่=tág-sêe/แท็กซี่=taxi`, COFFEE=`ซื้อกาแฟ=súe gaa-fae/กาแฟซื้อ=gaa-fae súe/ซื้อกาแฟ=sue coffee`,
 SHOP=`ไอศกรีม=ai-sà-greem/ไอศกรีม=ice cream/ไอติม=i-dtim`;
 const thing={shape:'thing',order:'Swap them round. Name the thing first, and finish with yùu nǎi.',miss:'You’ve named it. Now finish with yùu nǎi, to ask where it is.'}, act={shape:'act',order:'Swap them round. Say what you want to do first, and finish with têe-nǎi.',miss:'That’s the action. Now finish with têe-nǎi, to ask where.',no:`อยู่=yùu`,wrong:'yùu is for asking where a thing is. For something you do, use têe-nǎi by itself.'};
MORE.quests=[{id:'where',tag:'where?',title:'Lost in the Ancient City',sub:'Learn how to use the question word “where”',can:'ask where anything is, ask where to do something, and say where you are',pat:'yuunai',face:'zpuean',v:1,
loan:['kaa-fây','ay-tee-em','say-wên','mí-nì-máad','tág-sêe','gaa-fae','ai-sà-greem','klí-nìg'],frame:['yùu','nǎi','têe-nǎi','têe','bpai','maa','phǒm'],

story:'The Ancient City is a huge park outside Bangkok, full of copies of old temples and palaces. Your friend has the car keys and has wandered off. Your phone is dead, and the map is only a drawing.',
shape:{thing:['thing + yùu nǎi?','Where is it?'],act:['action + têe-nǎi?','Where do you do it?'],here:['têe-nêe têe-nǎi?','Where is this?'],at:['yùu têe + place','It’s at…'],been:['bpai + place + maa','I’ve been to…']},
who:{zkid:'A boy',zyaam:'The guard',zlady:'The stall owner',zsuan:'The gardener',zauntie:'A visitor',zboy:'A student',zman:'A man',zpuean:'Your friend'},
end:'You found your friend with a useless map and a dead phone, using only Thai.',
steps:[
 {k:'hear',part:1,pic:'gate',fig:[['zyaam',1180,800,1,-1],['zkid',930,820,1,1]],set:'You’re at the gate. A boy with a grazed knee runs up to the guard. Listen to how he gets what he needs.',
  say:[['zkid',L('ลุงครับ คลินิกอยู่ไหนครับ','lung khráb. klí-nìg yùu nǎi khráb?','Uncle, where’s the clinic?')],['zyaam',L('อยู่ตรงนั้นครับ','yùu dtrong-nán khráb','It’s over there.')],['zkid',L('ขอบคุณครับ','kòhb-khun khráb','Thank you.')]],then:'One short question, and off he goes. You can do the same. The names of things here are nearly all words that Thai took from English, so you can keep your mind on the question.'},
 {k:'spot',part:2,pic:'gate',ask:'Three questions people ask here. Which part is in all of them?',shape:'thing',ex:[L('คลินิกอยู่ไหน','klí-nìg yùu nǎi?','Where’s the clinic?'),L('แท็กซี่อยู่ไหน','tág-sêe yùu nǎi?','Where’s the taxi?'),L('คาเฟ่อยู่ไหน','kaa-fây yùu nǎi?','Where’s the café?')],opts:['yùu nǎi','klí-nìg','tág-sêe'],
  rule:'Name the thing, then say yùu nǎi.',more:'English puts “where” first. In Thai it stays at the end. yùu means “is somewhere”, and nǎi asks which place. You’ll also hear yùu têe-nǎi, which means the same.'},
 {k:'turn',how:'build',part:3,pic:'gate',fig:[['zyaam',1180,800,1,-1]],set:'The ticket office only takes cash, and you haven’t got any. Ask the guard.',want:'Where’s the ATM?',...thing,me:L('เอทีเอ็มอยู่ไหนครับ','ay-tee-em yùu nǎi khráb?','Where’s the ATM?'),extra:['à-rai','mái'],clue:'ATM: ay-tee-em',
  ok:[ATM,WHERE],them:[['zyaam',L('อยู่ด้านหลังครับ','yùu dâan-lǎng khráb','It’s round the back.')]],then:'It’s right next to where you parked. You get your cash and go in. Now, where would your friend have gone? Probably to buy snacks.'},
 {k:'turn',how:'build',part:3,pic:'gate',fig:[['zyaam',1180,800,1,-1]],set:'Your friend can never walk past a 7-Eleven. Ask the guard if there’s one here.',want:'Where’s the 7-Eleven?',...thing,me:L('เซเว่นอยู่ไหนครับ','say-wên yùu nǎi khráb?','Where’s the 7-Eleven?'),extra:['tâo-rài','mâi'],clue:'7-Eleven: say-wên',
  ok:[SEVEN,WHERE],them:[['zyaam',L('อยู่ข้างหน้าครับ เดินไปนิดเดียว','yùu kâang-nâa khráb. doen bpai níd-diaw','It’s up ahead. It’s only a short walk.')]],then:'It isn’t a short walk, and your friend isn’t there.'},
 {k:'pick',part:2,pic:'pier',fig:[['zlady',1330,800,1,1]],set:'You come to a lake. Somebody walks past with an iced coffee, and now you want one too. Which of these do you need?',shape:'act',opts:[[L('ซื้อกาแฟที่ไหน','súe gaa-fae têe-nǎi?','Where do you buy coffee?'),1],[L('กาแฟอยู่ไหน','gaa-fae yùu nǎi?','Where’s the coffee?'),0]],clue:'buy: súe',miss:'That asks where the coffee is, as if you’d put it down somewhere. You haven’t bought one yet.',
  rule:'To ask where you do something, say the action, then têe-nǎi.',more:'A thing is somewhere, so it needs yùu. An action doesn’t.'},
 {k:'turn',how:'build',part:3,pic:'pier',fig:[['zlady',1330,800,1,1]],set:'Ask the woman by the stall.',want:'Where do you buy coffee?',...act,me:L('ซื้อกาแฟที่ไหนครับ','súe gaa-fae têe-nǎi khráb?','Where do you buy coffee?'),extra:['yùu','mái'],clue:'buy: súe',
  ok:[COFFEE,DO],them:[['zlady',L('ซื้อตรงนี้ค่ะ','súe dtrong-née khâ','You buy it right here.')]],then:'It’s her own stall. You drink your coffee on a little boat across the lake. There’s no sign of your friend on the other side either.'},
 {k:'turn',how:'say',part:4,pic:'temple',fig:[['zsuan',860,800,1,1]],set:'It’s very hot, and nobody is about except a gardener. You’re ready to give up and go home in a taxi.',want:'Where are the taxis?',...thing,me:L('แท็กซี่อยู่ไหนครับ','tág-sêe yùu nǎi khráb?','Where are the taxis?'),extra:['kâo'],clue:'taxi: tág-sêe',
  ok:[TAXI,WHERE],them:[['zsuan',L('อยู่ไกลมากครับ','yùu glai mâag khráb','They’re a very long way away.')]],then:'That isn’t what you wanted to hear.'},
 {k:'turn',how:'say',part:4,pic:'temple',fig:[['zsuan',860,800,1,1]],set:'This temple isn’t on your map. You have no idea where you are.',want:'Where is this?',shape:'here',order:'Swap them round. Say “this place” first, and finish with têe-nǎi.',miss:'That’s “this place”. Now finish with têe-nǎi.',me:L('ที่นี่ที่ไหนครับ','têe-nêe têe-nǎi khráb?','Where is this?'),extra:['à-rai'],clue:'this place: têe-nêe',
  ok:[`ที่นี่=têe-nêe/ตรงนี้=dtrong-née/นี่=nêe/นี้=née`,`ที่ไหน=têe-nǎi/ตรงไหน=dtrong nǎi/อยู่ไหน=yùu nǎi`],rule:'To ask what place this is, say têe-nêe têe-nǎi. There’s no yùu.',them:[['zsuan',L('เมืองโบราณครับ','mueang boh-raan khráb','The Ancient City.')]],then:'That’s true, but it doesn’t help.'},
 {k:'turn',how:'say',part:4,pic:'temple',fig:[['zsuan',860,800,1,1]],set:'All this walking has made you hungry, and he looks like someone who’d know.',want:'Where should I eat?',...act,order:'Swap them round. Say what you want to do, then têe-nǎi, then dee.',rule:'Put dee after têe-nǎi to ask for a good place.',me:L('กินข้าวที่ไหนดีครับ','gin kâaw têe-nǎi dee khráb?','Where should I eat?'),extra:['yùu'],clue:'eat: gin kâaw. Put dee after têe-nǎi to ask for a good place',
  ok:[`กินข้าว=gin kâaw/ทานข้าว=taan kâaw/กิน=gin/ทาน=taan`,DO],them:[['zsuan',L('คาเฟ่ครับ อร่อยทุกอย่าง','kaa-fây khráb. à-ròi túg yàang','The café. Everything’s good there.')]],then:'He points the way, and this time it really is a short walk.'},
 {k:'turn',how:'say',part:5,pic:'pier',fig:[['zlady',1330,800,1,1]],set:'You eat at the café by the lake. The stall owner is there too, and lends you her phone. You ring your friend.',lead:[['zpuean',L('ตอนนี้อยู่ไหน','dtohn-née yùu nǎi?','Where are you now?')]],want:'I’m at the café.',shape:'at',order:'Swap them round. yùu têe comes first, then the place.',miss:'Say yùu têe, then the place.',first:'Start with yùu têe, to say where you are.',me:L('ผมอยู่ที่คาเฟ่','phǒm yùu têe kaa-fây','I’m at the café.'),extra:['nǎi'],clue:'café: kaa-fây',
  no:`ไหน=nǎi`,wrong:'nǎi asks the question again. Put the place where nǎi was.',ok:[`อยู่=yùu`,CAFE],rule:'To answer, swap nǎi for têe and the place: yùu nǎi? yùu têe kaa-fây.'},
 {k:'turn',how:'say',part:5,pic:'pier',fig:[['zlady',1330,800,1,1]],set:'You left the car next to the ATM. Your friend has forgotten.',lead:[['zpuean',L('แล้วรถอยู่ไหน','láew ród yùu nǎi?','And where’s the car?')]],want:'The car’s at the ATM.',shape:'at',order:'Swap them round. yùu têe comes first, then the place.',miss:'Say yùu têe, then the place.',first:'Say yùu têe before the place.',me:L('รถอยู่ที่เอทีเอ็ม','ród yùu têe ay-tee-em','The car’s at the ATM.'),extra:['nǎi'],clue:'the car: ród. ATM: ay-tee-em',
  no:`ไหน=nǎi`,wrong:'nǎi asks the question again. Put the place where nǎi was.',ok:[`อยู่=yùu/จอด=jòhd`,ATM],them:[['zpuean',L('โอเค เดี๋ยวรอที่ร้านไอศกรีมนะ','oh-kay. dǐaw roh têe ráan ai-sà-greem ná','OK. I’ll wait at the ice cream shop.')]],then:'The line goes dead before you can ask the obvious question.'},
 {k:'turn',how:'free',part:6,pic:'pier',fig:[['zauntie',1290,662,.78,-1]],set:'Your friend is getting ice cream. You have no idea where that is. Somebody is coming your way.',ask:'What do you say to her?',want:'Where’s the ice cream?',...thing,me:L('ไอศกรีมอยู่ไหนครับ','ai-sà-greem yùu nǎi khráb?','Where’s the ice cream?'),extra:['à-rai'],clue:'ice cream: ai-sà-greem',
  ok:[SHOP,WHERE],them:[['zauntie',L('ไม่รู้ค่ะ เพิ่งเคยมาครั้งแรก','mâi rúu khâ. pôeng koei maa kráng râeg','I don’t know. It’s my first time here.')]],then:'No luck. Here comes somebody else.'},
 {k:'turn',how:'free',part:6,pic:'temple',fig:[['zboy',900,810,1,1]],set:'A student is walking past, looking as if he knows the place.',ask:'What do you say to him?',want:'Where’s the ice cream?',...thing,me:L('ไอศกรีมอยู่ไหนครับ','ai-sà-greem yùu nǎi khráb?','Where’s the ice cream?'),extra:['à-rai'],clue:'ice cream: ai-sà-greem',
  ok:[SHOP,WHERE],them:[['zboy',L('อยู่ข้างๆ มินิมาร์ทครับ','yùu kâang-kâang mí-nì-máad khráb','It’s next to the minimart.')]],then:'He’s gone before you can say anything else.'},
 {k:'turn',how:'free',part:6,pic:'temple',fig:[['zman',1120,810,1,-1]],set:'You look round. There’s no minimart in sight. A man stops to take a photo.',ask:'What do you need to know now?',want:'Where’s the minimart?',...thing,me:L('มินิมาร์ทอยู่ไหนครับ','mí-nì-máad yùu nǎi khráb?','Where’s the minimart?'),extra:['à-rai'],clue:'minimart: mí-nì-máad',
  ok:[MART,WHERE],again:{ok:[SHOP,WHERE],them:['zman',L('อยู่ข้างๆ มินิมาร์ทครับ','yùu kâang-kâang mí-nì-máad khráb','It’s next to the minimart.')],note:'So you’ve heard. What do you need to find first?'},them:[['zman',L('อยู่ข้างหลังครับ','yùu kâang-lǎng khráb','It’s behind you.')]],then:'You turn round. There it is, just over a little bridge.'},
 {k:'turn',how:'free',part:6,pic:'ice',fig:[['zpuean',1040,830,1.1,-1,'zpueana']],set:'And there’s your friend, with an ice cream, not worried at all.',lead:[['zpuean',L('ไปไหนมา','bpai nǎi maa?','Where have you been?')]],ask:'What do you say?',want:'I’ve been to the café.',shape:'been',order:'Swap them round. bpai comes first, then the place.',miss:'Say bpai, then a place you went to today.',first:'Start with bpai, then say where.',me:L('ไปคาเฟ่มา','bpai kaa-fây maa','I’ve been to the café.'),extra:['nǎi','yùu'],clue:'The answer has the same shape as the question: put a place where nǎi was. café: kaa-fây',
  no:`ไหน=nǎi`,wrong:'nǎi asks the question again. Put a place where nǎi was.',ok:[`ไป=bpai/อยู่=yùu`,[CAFE,ATM,SEVEN,MART,`วัด=wád/ตลาด=dtà-làad/ท่าเรือ=tâa-ruea/เรือ=ruea/สะพาน=sà-paan`].join('/')],them:[['zpuean',L('กินไอศกรีมไหม','gin ai-sà-greem mái?','Do you want some ice cream?')]],then:'You do.'}],
// three questions for somebody who may know it already
check:[{want:'Where’s the taxi?',me:L('แท็กซี่อยู่ไหนครับ','tág-sêe yùu nǎi khráb?','Where’s the taxi?'),ok:[TAXI,WHERE],...thing,clue:'taxi: tág-sêe'},{want:'Where do you buy coffee?',me:L('ซื้อกาแฟที่ไหนครับ','súe gaa-fae têe-nǎi khráb?','Where do you buy coffee?'),ok:[COFFEE,DO],...act,clue:'buy: súe. coffee: gaa-fae'},{want:'I’m at the café.',me:L('ผมอยู่ที่คาเฟ่','phǒm yùu têe kaa-fây','I’m at the café.'),ok:[`อยู่=yùu`,CAFE],no:`ไหน=nǎi`,wrong:'nǎi asks a question.',shape:'at',miss:'Say yùu têe, then the place.',first:'Say yùu têe, then the place.',order:'yùu têe comes first, then the place.',clue:'café: kaa-fây'}]}]}
(MORE.gloss??=[]).push(`boh-raan|โบราณ|ancient; old-fashioned
kaa-fây|คาเฟ่|café
baa|บาร์|bar
mí-nì-máad|มินิมาร์ท|minimart
ay-tee-em|เอทีเอ็ม|ATM; cash machine
dâan-lǎng|ด้านหลัง|the back; behind
oh-kay|โอเค|OK`);
// CONTENT ONLY. Grammar Quests 2 to 4. How a quest is written, and the rule for nouns, is at the top of data/grammar-quests.js.
// no: without =romanised, a word is only looked for in Thai, because mái and mâi look the same when typed without tone marks.
// ans: what they say is an answer, so the question's own words don't belong in it.   also: a short answer that is right by itself.   loan: the words Thai took from English.
{const w=(th,...r)=>r.map(x=>th+'='+x).join('/'), MAI=`ไหม=mái/มั้ย=mai/ไม๊=mai/มัย=mai/หรือเปล่า=rǔe bplào/รึเปล่า=rue plao`, CHAI=`ใช่ไหม=châi mái/ใช่มั้ย=chai mai/ใช่ไม๊=chai mai/ใช่มัย=chai mai/ใช่หรือเปล่า=chai rue plao/ใช่ป่ะ=chai pa`, NOT=`ไม่=mâi`, CHEESE=w('ชีส','chéed','cheese','cheed','chis'), HAM=w('แฮม','haem','ham'), CAKE=w('เค้ก','kég','cake','kek'), PUT=`ใส่=sài/มี=mee`, SPICY=`เผ็ด=pèd`, COFFEE=w('กาแฟ','gaa-fae','coffee');
 const is={shape:'ask',order:'Swap them round. mái comes last.',miss:'So far that says it is. Add mái at the end to ask.',first:'You’ve got mái. Put the word you’re asking about in front of it.'}, sure={shape:'sure',order:'Swap them round. Say what you think it is, then châi mái.',miss:'You’ve said what you think it is. Now finish with châi mái, to check.',first:'You’ve got châi mái. Put what you think it is in front of it.'};
 const yes={ans:1,shape:'reply',no:`ไม่=mâi/ไหม=mái`,wrong:'To say yes, use the word by itself, without mái or mâi.'}, no={ans:1,shape:'reply',no:`ไหม/มั้ย`,wrong:'mái asks the question again. Put mâi in front of the word instead.',order:'Swap them round. mâi goes in front of the word.',miss:'You’ve got mâi. Now add the word you were asked about.',first:'You’ve got the word. Put mâi in front of it, to say no.'};
MORE.quests.push({id:'yesno',tag:'yes or no?',title:'Nothing Too Spicy',sub:'Learn how to ask yes or no questions, and answer them',can:'ask whether something is so, check something you already think, and say yes or no the Thai way',pat:'maiq',face:'zauntie',v:1,
loan:['sà-làd','chéed','haem','kég','boe-gôe','gaa-fae','saen-wíd'],frame:['mái','mâi','châi'],
story:'Your friend’s grandmother is coming to lunch, and you’ve been sent to the market. She has sent three rules: nothing spicy, no cheese, and nothing too sweet. None of the food has a label.',
shape:{ask:['word + mái?','Is it? Does it? Do you?'],reply:['the word again, or mâi + word','Yes, or no'],sure:['what you think + châi mái?','It’s this, isn’t it?']},
who:{zmeera:'A customer',zlady:'The seller',zsuan:'The sandwich seller',zoffice:'The burger seller',zauntie:'Grandmother'},
end:'Lunch was a success, and you asked every question in Thai.',
steps:[
 {k:'hear',part:1,pic:'market',fig:[['zlady',690,830,1,1],['zmeera',960,850,1,-1]],set:'You’re at the market. Somebody is asking about the salad. Listen to the question, and then to the answer.',
  say:[['zmeera',L('อันนี้เผ็ดไหมคะ','an-née pèd mái khá?','Is this one spicy?')],['zlady',L('ไม่เผ็ดค่ะ','mâi pèd khâ','No, it isn’t.')]],then:'She said it as if it were true, then added one small word. The answer used the same word again. That’s all there is to it.'},
 {k:'spot',part:2,pic:'market',ask:'Three questions people ask here. Which part is in all of them?',shape:'ask',ex:[L('เผ็ดไหม','pèd mái?','Is it spicy?'),L('มีสลัดไหม','mee sà-làd mái?','Do you have salad?'),L('ใส่ชีสไหม','sài chéed mái?','Is there cheese in it?')],opts:['mái','pèd','sài'],clue:'spicy: pèd. have: mee. put in: sài',
  rule:'Say it as if it were true, then add mái.',more:'English changes the order, or adds “do”. Thai doesn’t. You put mái on the end and nothing else moves.'},
 {k:'turn',how:'build',part:3,pic:'market',fig:[['zlady',690,830,1,1]],set:'The salad looks good, but there are small red pieces in it. Rule one: nothing spicy.',want:'Is it spicy?',...is,me:L('เผ็ดไหมครับ','pèd mái khráb?','Is it spicy?'),extra:['nǎi','à-rai'],clue:'spicy: pèd',
  ok:[SPICY,MAI],them:[['zlady',L('เผ็ดนิดหน่อยค่ะ','pèd níd-nòi khâ','A little.')]],then:'You try some. It’s a minute before you can speak again. Not the salad, then.'},
 {k:'turn',how:'build',part:3,pic:'market',fig:[['zsuan',1310,830,1,-1]],set:'The next stall has sandwiches. Rule two: no cheese.',want:'Is there cheese in this one?',...is,me:L('อันนี้ใส่ชีสไหมครับ','an-née sài chéed mái khráb?','Is there cheese in this one?'),extra:['yùu','nǎi'],clue:'this one: an-née. put in: sài. cheese: chéed',
  ok:[CHEESE,MAI],them:[['zsuan',L('ใส่ครับ','sài khráb','Yes, there is.')]],then:'There’s no word for “yes” in that answer. He used your own word again: sài.'},
 {k:'pick',part:2,pic:'market',fig:[['zsuan',1310,830,1,-1]],set:'He holds out a plastic bag. You’ve brought your own. How do you say no?',lead:[['zsuan',L('เอาถุงไหมครับ','ao tǔng mái khráb?','Do you want a bag?')]],shape:'reply',opts:[[L('ไม่เอาครับ','mâi ao khráb','No, I don’t want one.'),1],[L('ไม่ใช่ครับ','mâi châi khráb','No, that’s not right.'),0]],clue:'want: ao. that’s right: châi',miss:'That tells him he’s got something wrong. He asked if you want it, so use his word, ao.',
  rule:'To say yes, repeat the word you were asked about. To say no, put mâi in front of it.',more:'mái asks, and mâi says no. Only the tone is different: mái is high, and mâi starts high and falls. English has one “no” for everything. Thai doesn’t.'},
 {k:'turn',how:'build',part:3,pic:'market',fig:[['zsuan',1310,830,1,-1]],set:'He offers to make you a fresh sandwich. Remember rule two.',lead:[['zsuan',L('ใส่ชีสไหมครับ','sài chéed mái khráb?','Shall I put cheese in it?')]],want:'No. (Don’t put it in.)',...no,me:L('ไม่ใส่ครับ','mâi sài khráb','No. (Don’t put it in.)'),extra:['mái','châi'],clue:'put in: sài',
  ok:[NOT,`ใส่=sài/เอา=ao`],them:[['zsuan',L('ได้ครับ','dâai khráb','All right.')]],then:'One sandwich, no cheese. Now something sweet, but not too sweet.'},
 {k:'turn',how:'say',part:4,pic:'market',fig:[['zlady',690,830,1,1]],set:'You go back to the first stall. There was something behind the salad that looked like cake.',want:'Do you have cake?',...is,miss:'So far that says there is cake. Add mái at the end to ask.',me:L('มีเค้กไหมครับ','mee kég mái khráb?','Do you have cake?'),extra:['nǎi'],clue:'have: mee. cake: kég',
  ok:[CAKE,MAI],them:[['zlady',L('มีค่ะ','mee khâ','Yes, I do.')]],then:'She puts a large one on the counter.'},
 {k:'turn',how:'say',part:4,pic:'market',fig:[['zlady',690,830,1,1]],set:'It’s bright blue. Rule three: nothing too sweet.',want:'Is it sweet?',...is,me:L('หวานไหมครับ','wǎan mái khráb?','Is it sweet?'),extra:['à-rai'],clue:'sweet: wǎan',
  ok:[`หวาน=wǎan/หวาน=wan`,MAI],them:[['zlady',L('หวานมากค่ะ','wǎan mâag khâ','Very.')]],then:'She says it proudly. You leave the cake where it is.'},
 {k:'turn',how:'say',part:4,pic:'market',fig:[['zlady',690,830,1,1]],set:'There’s also something wrapped in a leaf. It smells like ham, and you’re nearly sure. Check.',want:'This one’s ham, isn’t it?',...sure,me:L('อันนี้แฮมใช่ไหมครับ','an-née haem châi mái khráb?','This one’s ham, isn’t it?'),extra:['mâi'],clue:'this one: an-née. ham: haem. When you already think so, finish with châi mái',
  rule:'To check something you already think, say it, then add châi mái.',ok:[HAM,CHAI],them:[['zlady',L('ไม่ใช่ค่ะ ไก่ค่ะ','mâi châi khâ. gài khâ','No, it’s chicken.')]],then:'This time the answer was mâi châi, because you asked with châi mái.'},
 {k:'turn',how:'say',part:5,pic:'market',fig:[['zlady',690,830,1,1]],set:'She can see you’re interested, and holds out a small piece.',lead:[['zlady',L('ชิมไหมคะ','chim mái khá?','Would you like to taste it?')]],want:'Yes, please. (Taste it.)',...yes,me:L('ชิมครับ','chim khráb','Yes, please.'),extra:['mâi','mái'],clue:'taste: chim',
  ok:[`ชิม=chim`],then:'You put the whole piece in your mouth.'},
 {k:'turn',how:'say',part:5,pic:'market',fig:[['zlady',690,830,1,1]],set:'It’s the hottest thing you’ve ever eaten. She’s watching your face, and you’d like to be polite.',lead:[['zlady',L('เผ็ดไหมคะ','pèd mái khá?','Is it spicy?')]],want:'No, it isn’t.',...no,me:L('ไม่เผ็ดครับ','mâi pèd khráb','No, it isn’t.'),extra:['mái','châi'],clue:'spicy: pèd',
  ok:[NOT,SPICY],then:'There are tears running down your face. She gives you a glass of water without a word.'},
 {k:'turn',how:'free',part:6,pic:'market',fig:[['zoffice',1330,830,1,1]],set:'The last stall has burgers. A red sauce is running out of them, and your mouth is still burning.',ask:'What do you ask first?',want:'Is it spicy?',...is,me:L('เผ็ดไหมครับ','pèd mái khráb?','Is it spicy?'),extra:['à-rai'],clue:'spicy: pèd',
  ok:[SPICY,MAI],them:[['zoffice',L('ไม่เผ็ดค่ะ','mâi pèd khâ','No, it isn’t.')]],then:'It’s only tomato. That’s rule one.'},
 {k:'turn',how:'free',part:6,pic:'market',fig:[['zoffice',1330,830,1,1]],set:'There’s something yellow under the meat. Rule two comes to mind.',ask:'What do you ask now?',want:'Is there cheese in this one?',...is,me:L('อันนี้ใส่ชีสไหมครับ','an-née sài chéed mái khráb?','Is there cheese in this one?'),extra:['nǎi'],clue:'this one: an-née. put in: sài. cheese: chéed',
  ok:[CHEESE,MAI],again:{ok:[SPICY,MAI],them:['zoffice',L('ไม่เผ็ดค่ะ','mâi pèd khâ','No, it isn’t.')],note:'You’ve checked that. What was rule two?'},them:[['zoffice',L('ไม่ใส่ค่ะ ไข่ค่ะ','mâi sài khâ. kài khâ','No. It’s egg.')]],then:'No chilli and no cheese, and nobody puts sugar in a burger. You buy enough for everybody.'},
 {k:'turn',how:'free',part:6,pic:'market',fig:[['zoffice',1330,830,1,1]],set:'She hands you a cup of something hot and brown to drink while you wait. You’re nearly sure it’s coffee.',ask:'How do you check?',want:'It’s coffee, isn’t it?',...sure,me:L('กาแฟใช่ไหมครับ','gaa-fae châi mái khráb?','It’s coffee, isn’t it?'),extra:['mâi'],clue:'coffee: gaa-fae',
  ok:[COFFEE,CHAI],them:[['zoffice',L('ไม่ใช่ค่ะ ซุปค่ะ','mâi châi khâ. súb khâ','No, it’s soup.')]],then:'It’s very good soup.'},
 {k:'turn',how:'free',part:6,pic:'lunch',fig:[['zauntie',560,820,1.05,1]],set:'You’re back in time. The burgers are on the table, and Grandmother has just walked in. You’ve had nothing all morning but chilli and soup.',lead:[['zauntie',L('หิวไหมลูก','hǐu mái lûug?','Are you hungry, dear?')]],ask:'What do you say?',want:'Yes, I am.',...yes,no:`ไม่หิว=mâi hǐu/หิวไหม=hǐu mái`,me:L('หิวครับ','hǐu khráb','Yes, I am.'),extra:['mâi','mái'],clue:'hungry: hǐu',
  ok:[`หิว=hǐu/หิว=hiw/หิว=hew`],then:'Grandmother opens her burger and looks at it for a while. Then she takes a bottle of chilli sauce out of her bag, and empties half of it on top.'}],
check:[{want:'Is it spicy?',...is,me:L('เผ็ดไหมครับ','pèd mái khráb?','Is it spicy?'),ok:[SPICY,MAI],clue:'spicy: pèd'},{want:'It’s coffee, isn’t it? (You’re nearly sure.)',...sure,me:L('กาแฟใช่ไหมครับ','gaa-fae châi mái khráb?','It’s coffee, isn’t it?'),ok:[COFFEE,CHAI],clue:'coffee: gaa-fae'},{set:'Somebody asks: ao kég mái? (Do you want cake?)',want:'No, I don’t.',...no,me:L('ไม่เอาครับ','mâi ao khráb','No, I don’t.'),ok:[NOT,`เอา=ao`],clue:'want: ao'}]});

 const WHAT=`อะไร=à-rai/ไร=arai`, WHO=`ใคร=krai/คัย=krai`, HE=`เขา=káo/เค้า=kao/คนนั้น=khon nan/คนนี้=khon nee/นั่น=nan/นั้น=nan/นี่=nee/นี้=nee`, PARTY=w('ปาร์ตี้','bpaa-dtêe','party','patee'), DJ=w('ดีเจ','dee-jay','dj'), THIS=`นี่=nêe/นี้=née/นั่น=nân`;
 const what={shape:'what',order:'Swap them round. à-rai goes where the answer would go, at the end.',miss:'Now finish with à-rai, to ask what.',first:'You’ve got à-rai. Say what you’re asking about in front of it.',also:`อะไรเนี่ย=à-rai nîa/อะไรครับเนี่ย=à-rai khráb nîa/อะไรคะเนี่ย=à-rai khá nîa/อะไรนี่=à-rai nêe/อะไรครับนี่=à-rai khráb nêe/อะไรคะนี่=à-rai khá nêe`};
MORE.quests.push({id:'who',tag:'what? who?',at:'86% 50%',title:'The Wrong Party',sub:'Learn how to use the question words “what” and “who”',can:'ask what something is, who somebody is, who did something and whose it is',pat:'whatq',face:'zboy',v:1,
loan:['kég','bpaa-dtêe','gái','dee-jay','saem'],frame:['à-rai','krai'],
story:'Your friend Ton is having a party, in a block of flats you’ve never been to. You find the noisy flat, somebody pulls you inside, and there’s a plate in your hand before you can speak. You don’t know anybody, and you can’t see Ton.',
shape:{what:['… + à-rai?','What?'],who:['person + bpen krai?','Who is it?'],did:['krai + action?','Who did it?'],whose:['thing + kǒhng krai?','Whose is it?'],reply:['put the answer where the question word was','']},
who:{zboy:'A guest',zoffice:'Fon',zolder:'The host',zman:'The man by the cake',zauntie:'Grandma',zdeliv:'The DJ',zfit:'Ton'},
end:'It was a lovely party. It just wasn’t the right one.',
steps:[
 {k:'hear',part:1,pic:'party',fig:[['zboy',760,830,1,1],['zoffice',1010,830,1,-1]],set:'Two people by the window are looking across the room. Listen to what they say.',
  say:[['zboy',L('คนนั้นใคร','khon nán krai?','Who’s that?')],['zoffice',L('ไม่รู้ค่ะ','mâi rúu khâ','I don’t know.')]],then:'They mean you. It’s a fair question, and you have a few of your own.'},
 {k:'spot',part:2,pic:'party',ask:'Three questions you can hear around the room. Which part is in all of them?',shape:'what',ex:[L('นี่อะไร','nêe à-rai?','What’s this?'),L('ทำอะไร','tam à-rai?','What are you doing?'),L('ชื่ออะไร','chûe à-rai?','What’s your name?')],opts:['à-rai','nêe','chûe'],clue:'this: nêe. do: tam. be called: chûe',
  rule:'Put à-rai where the answer would go.',more:'nêe kég means “this is cake”, so nêe à-rai asks “what’s this?”. English moves “what” to the front. Thai leaves it where it is.'},
 {k:'turn',how:'build',part:3,pic:'party',fig:[['zoffice',1010,830,1,1]],set:'There’s something green on your plate. The woman by the window comes over. Ask her about it.',want:'What’s this?',...what,me:L('นี่อะไรครับ','nêe à-rai khráb?','What’s this?'),extra:['mái','nǎi'],clue:'this: nêe',
  ok:[THIS,WHAT],them:[['zoffice',L('ลองก่อนค่ะ','lohng gòhn khâ','Try it first.')]],then:'You try it. You still don’t know.'},
 {k:'turn',how:'build',part:3,pic:'party',fig:[['zoffice',1010,830,1,1]],set:'She seems friendly, and you need somebody on your side.',want:'What’s your name?',...what,also:'',order:'Swap them round. chûe first, then à-rai.',first:'You’ve got à-rai. Put chûe in front of it.',me:L('คุณชื่ออะไรครับ','khun chûe à-rai khráb?','What’s your name?'),extra:['krai','mái'],clue:'you: khun. be called: chûe',
  ok:[`ชื่อ=chûe`,WHAT],them:[['zoffice',L('ชื่อฝนค่ะ','chûe fǒn khâ','I’m Fon.')]],then:'Ton has never mentioned anybody called Fon.'},
 {k:'pick',part:2,pic:'party',fig:[['zdeliv',620,830,1,-1],['zoffice',1010,830,1,-1]],set:'Somebody in a green helmet is dancing behind the speakers. You’d like to know who that is. Which of these do you need?',shape:'who',opts:[[L('เขาเป็นใคร','káo bpen krai?','Who is he?'),1],[L('เขาเป็นอะไร','káo bpen à-rai?','What’s the matter with him?'),0]],clue:'he or she: káo. be: bpen',miss:'That asks what’s wrong with him. He’s only dancing.',
  rule:'For people, use krai.',more:'It goes where the answer would go, like à-rai. káo bpen à-rai is a real question too, but it’s what you ask when somebody looks ill.'},
 {k:'turn',how:'build',part:3,pic:'party',fig:[['zdeliv',620,830,1,-1],['zoffice',1010,830,1,-1]],set:'Ask Fon.',want:'Who is he?',shape:'who',order:'Swap them round. Say who you mean first, and finish with krai.',miss:'You’ve said who you mean. Finish with krai, to ask who.',first:'You’ve got krai. Say káo first, for “he”.',me:L('เขาเป็นใครครับ','káo bpen krai khráb?','Who is he?'),extra:['à-rai','nǎi'],clue:'he or she: káo. be: bpen',
  ok:[HE,WHO],them:[['zoffice',L('ดีเจค่ะ','dee-jay khâ','He’s the DJ.')]],then:'He also brought the pizza.'},
 {k:'turn',how:'say',part:4,pic:'party',fig:[['zman',1190,830,1,1]],set:'There’s an enormous blue cake. A man is guarding it. You’d like to say something nice to whoever made it.',want:'Who made the cake?',shape:'did',order:'Swap them round. You’re asking who did it, so krai comes first.',miss:'You’ve got krai. Now say what they did.',first:'You’ve got the action. Put krai in front of it, to ask who did it.',me:L('ใครทำเค้กครับ','krai tam kég khráb?','Who made the cake?'),extra:['à-rai'],clue:'make: tam. cake: kég',
  rule:'When you’re asking who did something, krai goes in front of the action, because the answer would too.',ok:[WHO,`ทำ=tam/อบ=ob`],them:[['zman',L('ดีเจทำครับ','dee-jay tam khráb','The DJ made it.')]],then:'The DJ waves.'},
 {k:'turn',how:'say',part:4,pic:'party',fig:[['zman',1190,830,1,1]],set:'There are eighty candles in a box next to the cake. Ton is thirty.',want:'Whose party is it?',also:`ใครเป็นเจ้าของปาร์ตี้=krai bpen jâo-kǒhng bpaa-dtêe`,shape:'whose',order:'Swap them round. Name the thing first, and finish with kǒhng krai.',miss:'You’ve named it. Finish with kǒhng krai, to ask whose.',first:'You’ve got the end right. Say “party” first.',me:L('ปาร์ตี้ของใครครับ','bpaa-dtêe kǒhng krai khráb?','Whose party is it?'),extra:['à-rai'],clue:'party: bpaa-dtêe. of, belonging to: kǒhng',
  rule:'To ask whose something is, name it, then say kǒhng krai.',ok:[PARTY,WHO],them:[['zman',L('ของคุณยายครับ','kǒhng khun yaai khráb','It’s Grandma’s.')]],then:'You put your plate down slowly. This isn’t Ton’s party.'},
 {k:'turn',how:'say',part:5,pic:'party',fig:[['zolder',1120,830,1,-1]],set:'Before you can get to the door, the host finds you. You could be a guide today. If you’d rather say your real job, do.',lead:[['zolder',L('ทำงานอะไรครับ','tam-ngaan à-rai khráb?','What do you do?')]],want:'I’m a guide.',ans:1,shape:'reply',order:'Swap them round. bpen first, then the job.',miss:'You’ve got bpen. Now add a job.',first:'You’ve got the job. Put bpen in front of it.',me:L('เป็นไกด์ครับ','bpen gái khráb','I’m a guide.'),extra:['krai','tam'],clue:'be: bpen. guide: gái',
  no:`อะไร=à-rai`,wrong:'à-rai asks the question again. Put the job where à-rai was.',rule:'To answer, put your answer where the question word was.',ok:[`เป็น=bpen`,w('ไกด์','gái','guide')+'/'+DJ+`/ครู=kruu/อาจารย์=aa-jaan/หมอ=mǒh/พยาบาล=pá-yaa-baan/นักเรียน=nák-rian/นักศึกษา=nák-sèuk-sǎa/วิศวกร=wít-sà-wá-gohn/เชฟ=chef/พนักงาน=pá-nák-ngaan/ทหาร=tá-hǎan/ตำรวจ=dtam-rùad/นักเขียน=nák-kǐan/ทนาย=tá-naai/แม่บ้าน=mâe-bâan/ไรเดอร์=rider/โปรแกรมเมอร์=programmer`],then:'He’s delighted, and asks you about it for ten minutes.'},
 {k:'turn',how:'say',part:5,pic:'party',fig:[['zolder',1120,830,1,-1]],set:'Then he stops, and looks at you more carefully.',lead:[['zolder',L('ใครชวนมาครับ','krai chuan maa khráb?','Who invited you?')]],want:'Ton invited me.',ans:1,shape:'reply',order:'Swap them round. krai was at the front, so the answer goes there too.',miss:'You’ve got the name. Now add chuan, for “invited”.',first:'Say who it was first. krai was at the front, so the answer goes there too.',me:L('ต้นชวนมาครับ','dtôn chuan maa khráb','Ton invited me.'),extra:['krai'],clue:'Ton: dtôn. invite: chuan. come: maa',
  no:WHO,wrong:'krai asks the question again. Say who it was instead.',ok:[w('ต้น','dtôn','ton','tone'),`ชวน=chuan`],also:w('ต้น','dtôn','ton'),them:[['zolder',L('ต้นไหนครับ','dtôn nǎi khráb?','Which Ton?')]],then:'The music has stopped. Everybody is looking at you.'},
 {k:'turn',how:'free',part:6,pic:'party',fig:[['zman',1190,830,1,1],['zoffice',1000,830,1,1]],set:'A phone starts to ring. It’s under the cake. You pull it out and hold it up, glad to be useful.',ask:'What do you ask the room?',want:'Whose is this?',also:`ใครเป็นเจ้าของ=krai bpen jâo-kǒhng/ใครลืมโทรศัพท์=krai luem toh-rá-sàb/ใครลืมโทรศัพท์ไว้=krai luem toh-rá-sàb wái`,shape:'whose',order:'Swap them round. kǒhng comes first, then krai.',miss:'You’ve got kǒhng. Now add krai, to ask whose.',first:'You’ve got krai, which asks who. Put kǒhng in front of it to ask whose.',me:L('ของใครครับ','kǒhng krai khráb?','Whose is this?'),extra:['à-rai'],clue:'of, belonging to: kǒhng',
  ok:[`ของ=kǒhng/โทรศัพท์=toh-rá-sàb/มือถือ=mue-tǔe`,WHO],them:[['zman',L('ของผมครับ','kǒhng phǒm khráb','It’s mine.')]],then:'He takes it, licks off the icing and answers it. The music starts again.'},
 {k:'turn',how:'free',part:6,pic:'party',fig:[['zdeliv',800,830,1,1]],set:'The DJ comes over to say hello, and gives you a cup. What’s in it is purple, and it’s moving.',ask:'What do you ask?',want:'What’s this?',...what,me:L('นี่อะไรครับ','nêe à-rai khráb?','What’s this?'),extra:['krai'],clue:'this: nêe',
  ok:[THIS,WHAT],them:[['zdeliv',L('เยลลี่ครับ','yen-lêe khráb','It’s jelly.')]],then:'The jelly is the best thing you’ve eaten all night.'},
 {k:'turn',how:'free',part:6,pic:'party',fig:[['zauntie',1030,830,1.05,1]],set:'A very old woman in pink takes your hand. It’s her party. In the example you’re called Sam, but use your own name.',lead:[['zauntie',L('ชื่ออะไรลูก','chûe à-rai lûug?','What’s your name, dear?')]],ask:'What do you say?',want:'My name’s Sam.',ans:1,shape:'reply',me:L('ชื่อแซมครับ','chûe saem khráb','My name’s Sam.'),extra:['krai'],clue:'be called: chûe. Then your name',
  no:`อะไร=à-rai`,wrong:'à-rai asks the question again. Put your name where à-rai was.',ok:[`ชื่อ=chûe`],also:w('แซม','saem','sam'),them:[['zauntie',L('ต้นอยู่ชั้นสามจ้ะ','dtôn yùu chán sǎam jâ','Ton lives on the third floor.')]],then:'You’re on the fourth. She has known all along. She cuts you a very large piece of cake, and sends you downstairs with it.'},
 {k:'turn',how:'free',part:6,pic:'door',fig:[['zfit',830,850,1.05,-1]],set:'Third floor. It’s quiet, and Ton is the only one there. Ton looks at your cake.',lead:[['zfit',L('ใครทำเค้ก','krai tam kég?','Who made the cake?')]],ask:'What do you say?',want:'The DJ made it.',ans:1,shape:'reply',order:'Swap them round. krai was at the front, so the answer goes there too.',me:L('ดีเจทำ','dee-jay tam','The DJ made it.'),extra:['krai'],clue:'The DJ: dee-jay. make: tam',
  no:WHO,wrong:'krai asks the question again. Say who it was instead.',ok:[DJ],then:'Ton thinks about this for a long time.'}],
check:[{want:'What’s this?',...what,me:L('นี่อะไรครับ','nêe à-rai khráb?','What’s this?'),ok:[THIS,WHAT],clue:'this: nêe'},{want:'Who made the cake?',shape:'did',order:'You’re asking who did it, so krai comes first.',miss:'You’ve got krai. Now say what they did.',first:'Put krai in front of the action.',me:L('ใครทำเค้กครับ','krai tam kég khráb?','Who made the cake?'),ok:[WHO,`ทำ=tam/อบ=ob`],clue:'make: tam. cake: kég'},{want:'Whose party is it?',also:`ใครเป็นเจ้าของปาร์ตี้=krai bpen jâo-kǒhng bpaa-dtêe`,shape:'whose',order:'Name the thing first, and finish with kǒhng krai.',miss:'Finish with kǒhng krai, to ask whose.',first:'Say “party” first.',me:L('ปาร์ตี้ของใครครับ','bpaa-dtêe kǒhng krai khráb?','Whose party is it?'),ok:[PARTY,WHO],clue:'party: bpaa-dtêe. of, belonging to: kǒhng'}]});

 const NOW=w('แล้ว','láew','laeo','leaw','leo','lew'), YET=`หรือยัง=rǔe yang/รึยัง=rue yang/หรือยัง=reu yang/ยัง=yang`, NOTYET=`ยังไม่ได้=yang mâi dâai/ยังไม่=yang mâi`, BOOK=`จอง=johng`, TAXI=w('แท็กซี่','tág-sêe','taxi','taksi'), IN=w('เช็คอิน','chég-in','check in'), OFF=`ปิด=bpìd`, COME=`มา=maa`;
 const done={ans:1,shape:'done',no:`หรือยัง=rǔe yang/รึยัง=rue yang/ยัง=yang`,wrong:'yang by itself means “not yet”. To say it’s done, finish with láew.',order:'Swap them round. Say the action first, then láew.',miss:'You’ve got the action. Finish with láew, to say it’s done.',first:'You’ve got láew. Say what’s done in front of it.'}, ask={shape:'yet',order:'Swap them round. rǔe yang comes last.',miss:'You’ve got the action. Finish with rǔe yang, to ask if it’s happened yet.',first:'You’ve got the end right. Say the action in front of it.'}, not={ans:1,shape:'not',no:`หรือยัง=rǔe yang/รึยัง=rue yang/แล้ว=láew`,wrong:'That isn’t “not yet”. Start with yang mâi dâai, then the action.',order:'Swap them round. yang mâi dâai comes first, then the action.',miss:'You’ve said “not yet”. Now add the action.',first:'Start with yang mâi dâai. mâi by itself sounds as if you don’t mean to.',also:`ยัง=yang/ยังเลย=yang loei`};
MORE.quests.push({id:'already',tag:'already',title:'Ten Minutes to Go',sub:'Learn how to say what has already happened',can:'say you’ve done something, say you haven’t yet, and ask whether somebody else has',pat:'ruyang',face:'zpuean',v:1,
loan:['tág-sêe','ree-sòhd','ae','gaa-fae','chég-in'],frame:['láew','rǔe','yang','mâi','dâai'],
story:'You and a friend are off to the beach at Hua Hin. A taxi is coming in ten minutes, and your friend has a long list of things to worry about.',
shape:{done:['action + láew','It’s done'],yet:['action + rǔe yang?','Is it done yet?'],not:['yang mâi dâai + action','Not yet']},
who:{zyaam:'The guard',zoffice:'A neighbour',zpuean:'Your friend',zman:'The driver'},
end:'You got there, and you can say so.',
steps:[
 {k:'hear',part:1,pic:'lobby',fig:[['zyaam',900,820,1,-1],['zoffice',690,820,1,1]],set:'You’ve come down to look for the taxi. The guard is talking to one of your neighbours, as he does every morning. Listen.',
  say:[['zyaam',L('กินกาแฟหรือยังครับ','gin gaa-fae rǔe yang khráb?','Have you had your coffee yet?')],['zoffice',L('กินแล้วค่ะ','gin láew khâ','Yes, I have.')]],then:'English changes the word: “eat”, “ate”, “eaten”. Neither of them changed gin at all.'},
 {k:'spot',part:2,pic:'flat',ask:'Three things people say when something is done. Which part is in all of them?',shape:'done',ex:[L('กินแล้ว','gin láew','I’ve eaten.'),L('จองแล้ว','johng láew','I’ve booked it.'),L('ถึงแล้ว','tǔeng láew','We’ve arrived.')],opts:['láew','gin','johng'],clue:'eat or drink: gin. book: johng. arrive: tǔeng',
  rule:'Say the action, then láew.',more:'The action word never changes. láew does the work of “have” and “already”. You don’t need a word for “I” when it’s clear who you mean.'},
 {k:'turn',how:'build',part:3,pic:'flat',fig:[['zpuean',1000,830,1,-1,'zsita']],set:'Back upstairs, your friend is walking up and down with a list. You booked the taxi last night.',lead:[['zpuean',L('จองแท็กซี่หรือยัง','johng tág-sêe rǔe yang?','Have you booked the taxi yet?')]],want:'I’ve booked the taxi.',...done,me:L('จองแท็กซี่แล้ว','johng tág-sêe láew','I’ve booked the taxi.'),extra:['mái','mâi'],clue:'book: johng. taxi: tág-sêe',
  ok:[BOOK,NOW],them:[['zpuean',L('ดีมาก','dee mâag','Very good.')]],then:'One thing is crossed off the list. There are eleven more.'},
 {k:'turn',how:'build',part:3,pic:'flat',fig:[['zpuean',1000,830,1,-1,'zsita']],set:'Your friend had one job, which was to book the resort. It’s your turn to ask.',want:'Have you booked the resort yet?',...ask,me:L('จองรีสอร์ตหรือยัง','johng ree-sòhd rǔe yang?','Have you booked the resort yet?'),extra:['láew','mâi'],clue:'book: johng. resort: ree-sòhd',
  rule:'To ask, put rǔe yang where láew was.',ok:[BOOK,YET],them:[['zpuean',L('จองแล้ว','johng láew','Yes, I have.')]],then:'There’s a short silence before the answer. You decide not to think about it.'},
 {k:'pick',part:2,pic:'flat',fig:[['zpuean',1000,830,1,-1,'zsita']],set:'The air con is still on. You’re going to turn it off, but not until you leave, because it’s thirty-six degrees outside.',lead:[['zpuean',L('ปิดแอร์หรือยัง','bpìd ae rǔe yang?','Have you turned off the air con yet?')]],shape:'not',opts:[[L('ยังไม่ได้ปิด','yang mâi dâai bpìd','I haven’t turned it off yet.'),1],[L('ไม่ปิด','mâi bpìd','I’m not turning it off.'),0]],clue:'turn off: bpìd. air con: ae',miss:'That sounds as if you’re refusing. You only mean “not yet”.',
  rule:'For “not yet”, say yang mâi dâai, then the action.',more:'yang by itself is fine too, and you’ll hear it a lot. mâi by itself sounds as if you don’t mean to do it.'},
 {k:'turn',how:'build',part:3,pic:'flat',fig:[['zpuean',1000,830,1,-1,'zsita']],set:'“You’ll do it in a minute”, you both agree. The resort wants you to check in online. You haven’t got round to it.',lead:[['zpuean',L('เช็คอินหรือยัง','chég-in rǔe yang?','Have you checked in yet?')]],want:'I haven’t checked in yet.',...not,me:L('ยังไม่ได้เช็คอิน','yang mâi dâai chég-in','I haven’t checked in yet.'),extra:['láew','mái'],clue:'check in: chég-in',
  ok:[NOTYET,IN],then:'Your friend sits down on a suitcase, and does it for you.'},
 {k:'turn',how:'say',part:4,pic:'lobby',fig:[['zyaam',900,820,1,-1]],set:'You carry everything down to the door. You can’t see a taxi. Ask the guard.',want:'Has the taxi come yet?',...ask,me:L('แท็กซี่มาหรือยังครับ','tág-sêe maa rǔe yang khráb?','Has the taxi come yet?'),extra:['láew'],clue:'taxi: tág-sêe. come: maa',
  ok:[COME,YET],them:[['zyaam',L('ยังครับ อีกห้านาที','yang khráb. ìig hâa naa-tee','Not yet. Five more minutes.')]],then:'Your friend goes pale.'},
 {k:'turn',how:'say',part:4,pic:'lobby',fig:[['zpuean',900,820,1,-1,'zsita']],set:'This is what happens when your friend gets up early. There’s a quick way to find out what’s wrong.',want:'Have you had coffee yet?',...ask,me:L('กินกาแฟหรือยัง','gin gaa-fae rǔe yang?','Have you had coffee yet?'),extra:['láew'],clue:'drink: gin. coffee: gaa-fae',
  ok:[`กิน=gin/ดื่ม=dùem`,YET],them:[['zpuean',L('แก้วเดียว','gâew diaw','Only one cup.')]],then:'That explains it. Your friend runs to the café on the corner to get another.'},
 {k:'turn',how:'say',part:4,pic:'lobby',fig:[['zyaam',900,820,1,-1]],set:'A pink taxi pulls up. Of course it does. You ring your friend.',want:'The taxi’s here.',shape:'done',order:'Swap them round. Say what has come, then maa láew.',miss:'You’ve said what it is. Now finish with maa láew, to say it’s here.',first:'You’ve got maa láew. Say what has come first.',me:L('แท็กซี่มาแล้ว','tág-sêe maa láew','The taxi’s here.'),extra:['yang'],clue:'taxi: tág-sêe. come: maa',
  rule:'láew also tells somebody that something has just changed: tág-sêe maa láew, the taxi’s here.',ok:[TAXI,NOW],them:[['zpuean',L('โอเค','oh-kay','OK.')]],then:'Your friend says OK, but doesn’t come.'},
 {k:'turn',how:'say',part:5,pic:'lobby',fig:[['zman',1090,820,1,-1]],set:'The driver puts the cases in the back, and looks at his phone.',lead:[['zman',L('จ่ายหรือยังครับ','jàai rǔe yang khráb?','Have you paid yet?')]],want:'I haven’t paid yet.',...not,me:L('ยังไม่ได้จ่ายครับ','yang mâi dâai jàai khráb','I haven’t paid yet.'),extra:['láew'],clue:'pay: jàai',
  ok:[NOTYET,`จ่าย=jàai`],them:[['zman',L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','That’s all right.')]],then:'You pay him. He looks up and down the street.'},
 {k:'turn',how:'say',part:5,pic:'lobby',fig:[['zman',1090,820,1,-1]],set:'He’d like to leave. There’s still nobody coming out of the café.',lead:[['zman',L('เพื่อนมาหรือยังครับ','pûean maa rǔe yang khráb?','Is your friend here yet?')]],want:'Not here yet.',...not,no:`หรือยัง=rǔe yang/รึยัง=rue yang/มาแล้ว=maa láew`,shape:'',first:'Start with yang mâi, then the action.',order:'Swap them round. yang mâi comes first, then the action.',wrong:'That isn’t “not yet”. Start with yang mâi, then the action.',me:L('ยังไม่มาครับ','yang mâi maa khráb','Not here yet.'),extra:['láew'],clue:'come: maa. With coming and arriving, leave out dâai',
  rule:'With things that come or arrive, “not yet” is usually yang mâi, without dâai.',ok:[NOTYET,COME],then:'He turns off the engine.'},
 {k:'turn',how:'free',part:6,pic:'lobby',fig:[['zman',1090,820,1,-1],['zpuean',860,820,1,1,'zsita']],set:'At last. Your friend comes round the corner with a coffee, not hurrying at all. The driver hasn’t noticed.',lead:[['zman',L('มาหรือยังครับ','maa rǔe yang khráb?','Here yet?')]],ask:'What do you tell him?',want:'Yes, here now.',...done,me:L('มาแล้วครับ','maa láew khráb','Yes, here now.'),extra:['yang'],clue:'come: maa',
  ok:[COME,NOW],then:'You’re off, and only fifteen minutes late.'},
 {k:'turn',how:'free',part:6,pic:'beach',fig:[['zman',1090,840,1,-1]],set:'Three hours later there’s sand on the road, and the driver has slowed down. You can see the sea. This could be the resort.',ask:'What do you ask him?',want:'Have we reached the resort yet?',...ask,me:L('ถึงรีสอร์ตหรือยังครับ','tǔeng ree-sòhd rǔe yang khráb?','Have we reached the resort yet?'),extra:['láew'],clue:'arrive at: tǔeng. resort: ree-sòhd',
  ok:[`ถึง=tǔeng`,YET],them:[['zman',L('ถึงแล้วครับ','tǔeng láew khráb','Yes, we’re here.')]],then:'He has already got the cases out.'},
 {k:'turn',how:'free',part:6,pic:'beach',fig:[['zpuean',1000,840,1,-1,'zsita']],set:'Your phone rings. It’s your neighbour from the lobby, who’d like to know how the journey went.',lead:[['zoffice',L('ถึงหรือยังคะ','tǔeng rǔe yang khá?','Have you arrived yet?')]],ask:'What do you say?',want:'Yes, we’ve arrived.',...done,me:L('ถึงแล้วครับ','tǔeng láew khráb','Yes, we’ve arrived.'),extra:['yang'],clue:'arrive: tǔeng',
  ok:[`ถึง=tǔeng`,NOW],them:[['zoffice',L('เที่ยวให้สนุกนะคะ','tîaw hâi sà-nùg ná khá','Have a lovely trip.')]],then:'You put your feet in the sea. You’ve thought of everything.'},
 {k:'turn',how:'free',part:6,pic:'beach',fig:[['zpuean',1000,840,1,-1,'zsita']],set:'Then your friend goes very quiet.',lead:[['zpuean',L('ปิดแอร์หรือยัง','bpìd ae rǔe yang?','Have you turned off the air con yet?')]],ask:'You think back. What do you say?',want:'I haven’t turned it off yet.',...not,me:L('ยังไม่ได้ปิด','yang mâi dâai bpìd','I haven’t turned it off yet.'),extra:['láew'],clue:'turn off: bpìd',
  ok:[NOTYET,OFF],then:'Your friend looks at the sea for a while. It’s very nice at home at the moment, and very cool.'}],
check:[{want:'I’ve booked the taxi.',...done,me:L('จองแท็กซี่แล้ว','johng tág-sêe láew','I’ve booked the taxi.'),ok:[BOOK,NOW],clue:'book: johng. taxi: tág-sêe'},{want:'Has the taxi come yet?',...ask,me:L('แท็กซี่มาหรือยังครับ','tág-sêe maa rǔe yang khráb?','Has the taxi come yet?'),ok:[COME,YET],clue:'taxi: tág-sêe. come: maa'},{want:'I haven’t paid yet.',...not,me:L('ยังไม่ได้จ่ายครับ','yang mâi dâai jàai khráb','I haven’t paid yet.'),ok:[NOTYET,`จ่าย=jàai`],clue:'pay: jàai'}]})}
(MORE.gloss??=[]).push(`chéed|ชีส|cheese
haem|แฮม|ham
sà-làd|สลัด|salad
boe-gôe|เบอร์เกอร์|burger
súb|ซุป|soup
bpaa-dtêe|ปาร์ตี้|party
gái|ไกด์|guide
dee-jay|ดีเจ|DJ
yen-lêe|เยลลี่|jelly
saem|แซม|Sam
dtôn|ต้น|Ton (a name)
ree-sòhd|รีสอร์ต|resort
tîaw|เที่ยว|travel or go out for fun`);
// CONTENT ONLY. Grammar Quest 5: where things are. How a quest is written, and the rule for nouns, is at the top of data/grammar-quests.js.
// The pictures show the cat in the place each line is about, so the place words are learnt from what can be seen. The cat has an English name, because of the rule for nouns.
{const SOFA=`โซฟา=soh-faa/โซฟา=sofa`, TV=`ทีวี=tee-wee/ทีวี=tv/โทรทัศน์=toh-rá-tád`, LIFT=`ลิฟต์=líb/ลิฟท์=lift/ลิฟ=lip`, DONUT=`แมว=maew/โดนัท=doh-nád/โดนัท=donut/โดนัต=doughnut`;
 const P={on:['บน','bon'],under:['ใต้','dtâi'],in:['ใน','nai'],next:['ข้าง','kâang'],front:['หน้า','nâa'],behind:['หลัง','lǎng']};
 // yùu and the place word count as one part, and the thing as the other. A short answer without yùu is right as well.
 // In no, the romanised forms include the thing, because yùu nâa would be found inside yùu nai
 const ways=t=>t.split('/').map(w=>w.split('=')), forms=(k,plain=1)=>{const [t,r]=P[k];return [...plain?[[t,r]]:[],['ข้าง'+t,'kâang-'+r],['ด้าน'+t,'dâan-'+r]]};
 const at=(k,thing)=>{const T=ways(thing),x=k==='next'?[['ข้าง','kâang'],['ข้างๆ','kâang-kâang'],['ด้านข้าง','dâan-kâang']]:forms(k),not=Object.keys(P).filter(q=>q!==k).flatMap(q=>q==='next'?[['ข้าง','kâang'],['ข้างๆ','kâang-kâang']]:forms(q));
  return {ans:1,shape:'at',ok:[x.map(([a,b])=>`อยู่${a}=yùu ${b}`).join('/'),thing],also:x.flatMap(([a,b])=>T.map(([c,d])=>`${a}${c}=${b} ${d}`)).join('/'),no:[...not.flatMap(([a,b])=>T.map(([c,d])=>`อยู่${a}${c}=yùu ${b} ${d}`)),'ไม่อยู่=mâi yùu/ไม่ได้อยู่=mâi dâai yùu'].join('/'),
  wrong:'That’s the word for a different place. Which place word do you need here?',order:'Swap them round. yùu and the place word come first, then the thing.',miss:'You’ve got yùu and the place word. Now name the thing.',first:`You’ve named the thing. Put yùu and the place word, ${P[k][1]}, in front of it.`}};
 const alone=(k,more='')=>{const x=forms(k,0).map(w=>w.join('=')).join('/')+more;return {ans:1,shape:'alone',ok:['อยู่=yùu',x],also:x,miss:'Say it with no thing after it. Put kâang in front of the place word.'}};
MORE.quests.push({id:'place',tag:'in, on, under',title:'Where’s Donut?',sub:'Learn how to say where things are: in, on, under and more',can:'say that something is in, on, under, next to, in front of or behind something else, and say “inside” and “upstairs” too',pat:'yuubon',face:'zpuean',v:1,
loan:['soh-faa','tee-wee','líb','doh-nád','ree-môhd','tág-sêe'],frame:['yùu','bon','dtâi','nai','kâang','nâa','lǎng','kâang-nai','kâang-bon'],
story:'Your friend is away for the weekend, and you’re looking after Donut, who is a cat. You have two jobs: feed him, and don’t lose him. Your friend rings every few minutes to check.',
shape:{at:['yùu + place word + thing','It’s in, on or under the…'],alone:['yùu + kâang + place word','It’s inside, or upstairs']},
who:{zpuean:'Your friend',zoffice:'The neighbour',zyaam:'The guard',zman:'The taxi driver'},
end:'Donut is on the sofa. Your friend never needs to know about the taxi.',
steps:[
 {k:'hear',part:1,pic:'cat-on',set:'The neighbour has let you in. She’s already on the phone to your friend. Listen to the question, and then to the answer.',
  say:[['zpuean',L('โดนัทอยู่ไหน','doh-nád yùu nǎi?','Where’s Donut?')],['zoffice',L('อยู่บนโซฟาค่ะ','yùu bon soh-faa khâ','He’s on the sofa.')]],then:'He’s there in the picture. Her answer has three small parts: yùu, then a word for the place, then the sofa.'},
 {k:'spot',part:2,pic:'cat-on',ask:'Three more answers to “where is he?” Which part is in all of them?',shape:'at',ex:[L('อยู่บนโซฟา','yùu bon soh-faa','He’s on the sofa.'),L('อยู่ใต้ทีวี','yùu dtâi tee-wee','He’s under the TV.'),L('อยู่ในลิฟต์','yùu nai líb','He’s in the lift.')],opts:['yùu','bon','soh-faa'],
  rule:'Say yùu, then the place word, then the thing.',more:'English says “is” for everything. To say where something is, Thai has a word of its own, yùu. After that, the order is the same as in English: on, then the sofa.'},
 {k:'turn',how:'build',part:3,pic:'cat-under',set:'The neighbour goes home. You turn round, and the sofa is empty. Then you see a tail on the rug. Your phone rings.',lead:[['zpuean',L('โดนัทอยู่ไหน','doh-nád yùu nǎi?','Where’s Donut?')]],want:'He’s under the sofa.',...at('under',SOFA),me:L('อยู่ใต้โซฟาครับ','yùu dtâi soh-faa khráb','He’s under the sofa.'),extra:['bon','bpen'],clue:'under: dtâi. sofa: soh-faa',
  them:[['zpuean',L('หลับเหรอ','làb rǒe?','Is he asleep?')]],then:'He is. This job is easy.'},
 {k:'turn',how:'build',part:3,pic:'cat-front',set:'There’s a big match on tonight. You sit down to watch it, and all you can see is cat.',lead:[['zpuean',L('โดนัทอยู่ไหน','doh-nád yùu nǎi?','Where’s Donut?')]],want:'He’s in front of the TV.',...at('front',TV),me:L('อยู่หน้าทีวีครับ','yùu nâa tee-wee khráb','He’s in front of the TV.'),extra:['dtâi','lǎng'],clue:'in front of: nâa. TV: tee-wee',
  them:[['zpuean',L('เขาชอบฟุตบอล','káo chôhb fúd-bon','He likes football.')]],then:'Somebody scores. You hear it, but you don’t see it.'},
 {k:'pick',part:2,pic:'cat-beside',set:'You ask him nicely, and he moves over a little. Where is he now?',shape:'at',opts:[[L('อยู่ข้างทีวีครับ','yùu kâang tee-wee khráb','He’s next to the TV.'),1],[L('อยู่หลังทีวีครับ','yùu lǎng tee-wee khráb','He’s behind the TV.'),0]],clue:'next to: kâang. behind: lǎng',miss:'That says he’s behind it, and then you couldn’t see all of him.',
  rule:'Only the place word changes. The rest stays where it is.',more:'You’ve now met all six: bon is on, dtâi is under, nai is in, kâang is next to, nâa is in front of and lǎng is behind. nâa also means “face” and lǎng also means “back”, which may help you remember those two. You’ll also hear kâang-kâang, which means the same as kâang.'},
 {k:'turn',how:'build',part:3,pic:'cat-behind',set:'It’s half-time, and he’s gone again. No, there he is: two ears and a very serious face.',lead:[['zpuean',L('โดนัทอยู่ไหน','doh-nád yùu nǎi?','Where’s Donut?')]],want:'He’s behind the sofa.',...at('behind',SOFA),me:L('อยู่หลังโซฟาครับ','yùu lǎng soh-faa khráb','He’s behind the sofa.'),extra:['nâa','kâang'],clue:'behind: lǎng. sofa: soh-faa',
  them:[['zpuean',L('เล่นซ่อนหาอยู่','lên sôhn-hǎa yùu','He’s playing hide and seek.')]],then:'Nobody told you that you were playing.'},
 {k:'turn',how:'say',part:4,pic:'cat-tele',set:'The second half starts. The picture goes fuzzy, because somebody is sitting between the aerials.',lead:[['zpuean',L('โดนัทอยู่ไหน','doh-nád yùu nǎi?','Where’s Donut?')]],want:'He’s on the TV.',...at('on',TV),me:L('อยู่บนทีวีครับ','yùu bon tee-wee khráb','He’s on the TV.'),extra:['nai','dtâi'],clue:'on: bon. TV: tee-wee',
  them:[['zpuean',L('อีกแล้วเหรอ','ìig láew rǒe?','Again?')]],then:'You lift him down, and go to the door to pay for your pizza.'},
 {k:'turn',how:'say',part:4,pic:'cat-lift',set:'You left the door open for about four seconds. The lift is open too, and so are two blue eyes. The neighbour puts her head out.',lead:[['zoffice',L('แมวอยู่ไหนคะ','maew yùu nǎi khá?','Where’s the cat?')]],want:'He’s in the lift.',...at('in',LIFT),me:L('อยู่ในลิฟต์ครับ','yùu nai líb khráb','He’s in the lift.'),extra:['bon','nâa'],clue:'in: nai. lift: líb',
  them:[['zoffice',L('ตายแล้ว','dtaai láew','Oh no.')]],then:'The doors close. The number over them goes from 3 to 2, and then to 1. You take the stairs.'},
 {k:'pick',part:2,pic:'cat-taxi',fig:[['zyaam',780,840,1,1]],set:'Outside, the guard is looking hard at a taxi. You both know which taxi he means, so he doesn’t name it. How do you say “he’s inside”, with nothing after it?',shape:'alone',opts:[[L('อยู่ข้างในครับ','yùu kâang-nai khráb','He’s inside.'),1],[L('อยู่ในครับ','yùu nai khráb','He’s in the…'),0]],clue:'in: nai',miss:'That stops half way. nai needs a thing after it: in the what?',
  rule:'With no thing after it, put kâang in front of the place word.',more:'nai líb is “in the lift”, and kâang-nai is just “inside”. In the same way, kâang-bon is “upstairs”, or “on top”. The word for “downstairs” is kâang-lâang.'},
 {k:'turn',how:'say',part:5,pic:'cat-taxi',fig:[['zman',780,840,1,1]],set:'The driver comes back with a coffee. The guard has told him that you’re looking for a cat.',lead:[['zman',L('แมวอยู่ไหนครับ','maew yùu nǎi khráb?','Where’s the cat?')]],want:'He’s inside.',...alone('in'),me:L('อยู่ข้างในครับ','yùu kâang-nai khráb','He’s inside.'),extra:['bon','nâa'],clue:'in: nai. There’s no thing after it, so put kâang in front',
  them:[['zman',L('แมวขับรถเป็นไหมครับ','maew kàb ród bpen mái khráb?','Can the cat drive?')]],then:'He opens the door, laughing. Donut goes past both of you and back into the building.'},
 {k:'turn',how:'say',part:5,pic:'cat-up',tall:1,fig:[['zyaam',1040,840,1,1]],set:'You look everywhere on the ground floor. Then you see the guard looking up, at a window. The neighbour calls from the door.',lead:[['zoffice',L('แมวอยู่ไหนคะ','maew yùu nǎi khá?','Where’s the cat?')]],want:'He’s upstairs.',...alone('on','/ชั้นบน=chán bon'),me:L('อยู่ข้างบนครับ','yùu kâang-bon khráb','He’s upstairs.'),extra:['nai','dtâi'],clue:'on: bon. There’s no thing after it, so put kâang in front',
  them:[['zoffice',L('เก่งจัง','gèng jang','Clever cat.')]],then:'He has gone home by himself. When you get there he’s sitting at the door, waiting for you to open it.'},
 {k:'turn',how:'free',part:6,pic:'cat-beside',set:'You shut the door, and lock it. Your phone rings. You’re out of breath, and you’d like to sound calm.',lead:[['zpuean',L('โดนัทอยู่ไหน','doh-nád yùu nǎi?','Where’s Donut?')]],ask:'What do you say?',want:'He’s next to the TV.',...at('next',TV),me:L('อยู่ข้างทีวีครับ','yùu kâang tee-wee khráb','He’s next to the TV.'),extra:['lǎng','nai'],clue:'next to: kâang. TV: tee-wee',
  them:[['zpuean',L('ดีมาก','dee mâag','Very good.')]],then:'It’s true, too.'},
 {k:'turn',how:'free',part:6,pic:'cat-on',set:'You’d like to see the end of the match, but the remote has gone. You look at Donut. A small grey corner is sticking out from under him.',lead:[['zpuean',L('รีโมทอยู่ไหน','ree-môhd yùu nǎi?','Where’s the remote?')]],ask:'Your friend can hear you looking for it. Where is it?',want:'It’s under Donut.',...at('under',DONUT),me:L('อยู่ใต้โดนัทครับ','yùu dtâi doh-nád khráb','It’s under Donut.'),extra:['bon','lǎng'],clue:'under: dtâi. Donut: doh-nád',
  them:[['zpuean',L('เขาไม่ให้หรอก','káo mâi hâi ròhg','He won’t give it to you.')]],then:'You reach for it. He gives it one push. It drops to the floor and slides under the sofa.'},
 {k:'turn',how:'free',part:6,pic:'cat-on',fig:[['zpuean',1220,840,1.05,-1]],set:'You’ve crawled right under the sofa to reach the remote when the door opens. Your friend is home early. There’s a cat on the sofa, and nobody else in the room.',lead:[['zpuean',L('อยู่ไหน','yùu nǎi?','Where are you?')]],ask:'What do you say?',want:'I’m under the sofa.',...at('under',SOFA),me:L('อยู่ใต้โซฟาครับ','yùu dtâi soh-faa khráb','I’m under the sofa.'),extra:['bon','nai'],clue:'under: dtâi. sofa: soh-faa',
  them:[['zpuean',L('เล่นกับโดนัทเหรอ','lên gàb doh-nád rǒe?','Playing with Donut?')]],then:'Nobody needed to be named: yùu is enough. You find the remote. The match finished ten minutes ago.'}],
check:[{set:'Somebody asks where the cat is. He’s on top of the sofa.',want:'He’s on the sofa.',...at('on',SOFA),me:L('อยู่บนโซฟาครับ','yùu bon soh-faa khráb','He’s on the sofa.'),clue:'on: bon. sofa: soh-faa'},{set:'Somebody asks where the cat is. The TV is hiding all of him.',want:'He’s behind the TV.',...at('behind',TV),me:L('อยู่หลังทีวีครับ','yùu lǎng tee-wee khráb','He’s behind the TV.'),clue:'behind: lǎng. TV: tee-wee'},{set:'You’re both looking at a taxi, and nobody has named it.',want:'He’s inside.',...alone('in'),me:L('อยู่ข้างในครับ','yùu kâang-nai khráb','He’s inside.'),clue:'in: nai'}]});}
// CONTENT ONLY. Grammar Quests 6 to 9: “I” and “you”, how many, small favours, and casual or polite. How a quest is written, and the rule for nouns, is at the top of data/grammar-quests.js.
// who: a person, and which line suits them. face: who it is (from the quest's own who). facts: what you can tell about them. opts: [line, 1 if it suits them, why it doesn't].
// pol: 1 if the polite word at the end is part of what is being learnt, so leaving it out isn't right.   prac: the shorter activity that practises the same thing, offered at the end.
{const w=(th,...r)=>r.map(x=>th+'='+x).join('/'), join=(a,b,th='')=>a.split('/').flatMap(x=>b.split('/').map(y=>{const [p,q]=x.split('='),[r,s]=y.split('=');return p+r+'='+q+' '+s})).join('/');
 const COFFEE=w('กาแฟ','gaa-fae','coffee'), COCOA=w('โกโก้','goh-gôh','cocoa','koko'), CAKE=w('เค้ก','kég','cake','kek'), PIZZA=w('พิซซ่า','píd-sâa','pizza','pit-sa'), DONUT=w('โดนัท','doh-nád','donut','doughnut'), COOKIE=w('คุกกี้','kúg-gêe','cookie','cookies'), FORM=w('ฟอร์ม','fohm','form')+'/แบบฟอร์ม=bàeb-fohm', REMOTE=w('รีโมท','ree-môhd','remote'), TV=w('ทีวี','tee-wee','tv')+'/โทรทัศน์=toh-rá-tád', AE=w('แอร์','ae','air'), ICE=w('ไอศกรีม','ai-sà-greem','ice cream')+'/ไอติม=ai-dtim';
 const MAI=`ไหม=mái/มั้ย=mai/ไม๊=mai/มัย=mai/หรือเปล่า=rǔe bplào/รึเปล่า=rue plao`, POL=`ครับ=khráb/คับ=khab/ค่ะ=khâ/คะ=khá`, NAME=`ชื่ออะไร=chûe à-rai/ชื่อไร=chue rai/ชื่อว่าอะไร=chûe wâa à-rai/ชื่อเล่นอะไร=chûe lên à-rai`;

 // I and you. One word for each person, and nothing else will do
 const CALL={pêe:'พี่=pêe/พี่=phi',nóhng:'น้อง=nóhng',lung:'ลุง=lung',bpâa:'ป้า=bpâa',khun:'คุณ=khun'};
 // As a mistake, khun counts only right before the verb (khun lung is polite and right), and bpâa only in Thai letters (typed, “krap ao” has “pa” in it)
 const NOTYOU={bpâa:'ป้า=',khun:'คุณเอา=khun ao/คุณรับ=khun ráb/คุณชื่อ=khun chûe'}, LAST=(p,what)=>join(join(what,'=/'+POL),p.map(k=>CALL[k]).join('/')); // “Want coffee, pêe?” is everyday Thai too
 const to=(p,what,more={})=>({ans:1,ok:[p.map(k=>CALL[k]).join('/'),what],no:Object.keys(CALL).filter(k=>!p.includes(k)).map(k=>NOTYOU[k]||CALL[k]).join('/'),wrong:'That’s the word for a different person. Look at who you’re speaking to.',first:'The question is right. Now put the word for this person in front of it.',...more});
 const drink=(p,d)=>to(p,join(d,MAI),{also:LAST(p,join('เอา=ao/รับ=ráb',join(d,MAI))),shape:'ask',order:'Swap them round. The word for the person comes first, where English has “you”.',miss:'You’ve got the word for the person. Now ask if they want it, and finish with mái.'}), named=p=>to(p,NAME,{also:LAST(p,NAME),shape:'name',order:'Swap them round. The word for the person comes first.',miss:'You’ve got the word for the person. Now add chûe à-rai, to ask what they’re called.'});
MORE.quests.push({id:'call',tag:'I and you',title:'What Do I Call You?',sub:'Learn how to choose a word for “you”',can:'choose the right word for “you”, use it in a question, and understand people who use the same words for “I”',pat:'peemai',prac:'who',face:'zoffice',v:1,
loan:['gaa-fae','goh-gôh'],frame:['pêe','nóhng','lung','bpâa','khun','mái'],
story:'It’s your first morning in a new office, and you’ve offered to fetch the coffee. You need to ask everybody what they’d like. Nobody has told you a single name.',
shape:{ask:['word for the person + … + mái?','Do you…?'],name:['word for the person + chûe à-rai?','What’s your name?']},
who:{zoffice:'The woman at the next desk',zboy:'The student',zolder:'The driver',zman:'The visitor',zmeera:'The woman in the doorway'},
end:'You learned everybody’s name, called nobody by the wrong word, and had no coffee.',
steps:[
 {k:'hear',part:1,pic:'office',fig:[['zboy',760,840,1,1],['zoffice',1080,840,1,-1]],set:'A student who’s working here for the summer is asking the woman at the next desk a question. Listen for the first word he says, and for the last word she says.',
  say:[['zboy',L('พี่เอากาแฟไหมครับ','pêe ao gaa-fae mái khráb?','Do you want coffee?')],['zoffice',L('ไม่เอาค่ะน้อง','mâi ao khâ nóhng','No, thank you.')]],then:'He called her pêe, which means “older sister”. She called him nóhng, “younger one”. They aren’t family. That’s how you say “you” to somebody a bit older, or a bit younger.'},
 {k:'spot',part:2,pic:'office',ask:'The same question to three different people. Which part changes?',shape:'ask',ex:[L('พี่เอากาแฟไหม','pêe ao gaa-fae mái?','Do you want coffee?'),L('น้องเอากาแฟไหม','nóhng ao gaa-fae mái?','Do you want coffee?'),L('ลุงเอากาแฟไหม','lung ao gaa-fae mái?','Do you want coffee?')],opts:['the first word','ao','mái'],clue:'want: ao',miss:'That’s the same in all three. Look for the part that’s different.',
  rule:'Pick the word that fits the person, and put it where English has “you”.',more:'pêe is for somebody a bit older than you, and nóhng is for somebody younger. For people about as old as your parents, say lung (uncle) to a man and bpâa (aunt) to a woman. Be careful with bpâa: plenty of women don’t like it, so if you’re not sure, say pêe. The rest of the question stays the same.'},
 {k:'who',part:2,pic:'office',face:'zoffice',facts:['A few years older than you','Sits next to you','Has already smiled at you'],ask:'You’d like to offer her some coffee. How do you start?',clue:'want: ao',
  opts:[[L('พี่เอากาแฟไหมครับ','pêe ao gaa-fae mái khráb?','Do you want coffee?'),1],[L('ป้าเอากาแฟไหมครับ','bpâa ao gaa-fae mái khráb?','Do you want coffee?'),0,'bpâa is for somebody about as old as your mother. She’d stop smiling.'],[L('น้องเอากาแฟไหมครับ','nóhng ao gaa-fae mái khráb?','Do you want coffee?'),0,'nóhng is for somebody younger than you.']],
  rule:'A bit older than you: pêe.',more:'It’s also the safest word when you can’t tell. Hardly anybody minds being called pêe.'},
 {k:'turn',how:'build',part:3,pic:'office',fig:[['zoffice',1080,840,1,-1]],set:'She’s looking at your list. Now ask her yourself.',want:'Do you want coffee?',...drink(['pêe'],COFFEE),me:L('พี่เอากาแฟไหมครับ','pêe ao gaa-fae mái khráb?','Do you want coffee?'),extra:['nóhng','bpâa'],clue:'you, for somebody a bit older: pêe. want: ao. coffee: gaa-fae',
  them:[['zoffice',L('เอาค่ะ หวานน้อยนะ','ao khâ. wǎan-nói ná','Yes, please. Not too sweet.')]],then:'She’d said no to the student. You must have asked nicely.'},
 {k:'who',part:3,pic:'office',face:'zboy',facts:['Still at university','Here for the summer','More nervous than you'],ask:'Now the student. What do you say to him?',clue:'want: ao. cocoa: goh-gôh',
  opts:[[L('น้องเอาโกโก้ไหมครับ','nóhng ao goh-gôh mái khráb?','Do you want cocoa?'),1],[L('พี่เอาโกโก้ไหมครับ','pêe ao goh-gôh mái khráb?','Do you want cocoa?'),0,'That makes him older than you. He’d look behind him to see who you meant.'],[L('ลุงเอาโกโก้ไหมครับ','lung ao goh-gôh mái khráb?','Do you want cocoa?'),0,'lung means “uncle”. He’s nineteen.']],
  rule:'Younger than you: nóhng.',more:'It’s friendly, and it does for men and women. pêe does for both as well.'},
 {k:'turn',how:'build',part:3,pic:'office',fig:[['zboy',760,840,1,1]],set:'He’s pretending to read a file, but he’s listening.',want:'Do you want cocoa?',...drink(['nóhng'],COCOA),me:L('น้องเอาโกโก้ไหมครับ','nóhng ao goh-gôh mái khráb?','Do you want cocoa?'),extra:['pêe','khun'],clue:'you, for somebody younger: nóhng. want: ao. cocoa: goh-gôh',
  them:[['zboy',L('เอาครับพี่','ao khráb pêe','Yes, please.')]],then:'Did you hear his last word? To him, you’re pêe.'},
 {k:'turn',how:'build',part:3,pic:'office',fig:[['zolder',1500,840,1,-1]],set:'A man is waiting by the door with some car keys. He’s about as old as your father.',want:'Do you want coffee?',...drink(['lung'],COFFEE),me:L('ลุงเอากาแฟไหมครับ','lung ao gaa-fae mái khráb?','Do you want coffee?'),extra:['nóhng','pêe'],clue:'you, for a man as old as your father: lung. want: ao. coffee: gaa-fae',
  them:[['zolder',L('ลุงไม่กินกาแฟ','lung mâi gin gaa-fae','I don’t drink coffee.')]],rule:'People use the same words for “I”.',then:'He said lung, and he meant himself. It isn’t somebody else’s uncle who doesn’t drink coffee.'},
 {k:'turn',how:'say',part:4,pic:'office',fig:[['zboy',760,840,1,1]],set:'It would be easier to write names on the cups. Start with the student.',want:'What’s your name?',...named(['nóhng']),me:L('น้องชื่ออะไรครับ','nóhng chûe à-rai khráb?','What’s your name?'),extra:['pêe'],clue:'you, for somebody younger: nóhng. be called: chûe. what: à-rai',
  them:[['zboy',L('บอลครับ','bohn khráb','Ball.')]],rule:'Once you know the name, put it after the word: nóhng Bohn.',then:'You write “Ball” on a cup. From now on he’s nóhng Bohn.'},
 {k:'turn',how:'say',part:4,pic:'office',fig:[['zoffice',1080,840,1,-1]],set:'Now the woman at the next desk. It’s a bit late to ask, but you still don’t know.',want:'What’s your name?',...named(['pêe']),me:L('พี่ชื่ออะไรครับ','pêe chûe à-rai khráb?','What’s your name?'),extra:['nóhng'],clue:'you, for somebody a bit older: pêe. be called: chûe. what: à-rai',
  them:[['zoffice',L('พี่ชื่อเมย์ค่ะ','pêe chûe may khâ','I’m May.')]],then:'She used pêe for “I”, just as the driver used lung.'},
 {k:'who',part:5,pic:'office',face:'zman',facts:['A customer','Here to sign something','You’ve never met'],ask:'A visitor sits down. He isn’t one of the team, and it matters that he’s happy. How do you ask him?',clue:'want, when you’re serving somebody: ráb',
  opts:[[L('คุณรับกาแฟไหมครับ','khun ráb gaa-fae mái khráb?','Would you like some coffee?'),1],[L('น้องรับกาแฟไหมครับ','nóhng ráb gaa-fae mái khráb?','Would you like some coffee?'),0,'He’s come to do business, and you’ve just told him he’s young.'],[L('ลุงรับกาแฟไหมครับ','lung ráb gaa-fae mái khráb?','Would you like some coffee?'),0,'Uncle is warm, but it’s a family word. It’s too familiar for somebody you’ve only just met on business.']],
  rule:'For somebody you want to be careful with: khun.',more:'It’s polite, and it keeps a little distance, so it suits customers and visitors. Between friends it can sound cold. It goes in front of first names too, the way “Mr” or “Ms” goes in front of a surname.'},
 {k:'turn',how:'say',part:5,pic:'office',fig:[['zman',1480,840,1,-1]],set:'He puts his phone away and looks up at you.',want:'Would you like some coffee?',...drink(['khun'],COFFEE),me:L('คุณรับกาแฟไหมครับ','khun ráb gaa-fae mái khráb?','Would you like some coffee?'),extra:['nóhng'],clue:'you, for a visitor: khun. want, when you’re serving somebody: ráb. coffee: gaa-fae',
  them:[['zman',L('ขอบคุณครับ','kòhb-khun khráb','Thank you.')]],then:'He says it to his phone, but he says it.'},
 {k:'turn',how:'free',part:6,pic:'office',fig:[['zmeera',1500,840,1,-1]],set:'A woman stops in the doorway. She might be thirty, and she might be forty-five. You really can’t tell.',ask:'Offer her some coffee. What do you call her?',want:'Do you want coffee?',...drink(['pêe','khun'],COFFEE),me:L('พี่เอากาแฟไหมครับ','pêe ao gaa-fae mái khráb?','Do you want coffee?'),extra:['bpâa','nóhng'],clue:'you, when you can’t tell: pêe. want: ao. coffee: gaa-fae',
  them:[['zmeera',L('เอาค่ะ น้องมาใหม่เหรอคะ','ao khâ. nóhng maa mài rǒe khá?','Yes, please. Are you new?')]],then:'She called you nóhng, so she has decided which of you is older.'},
 {k:'turn',how:'free',part:6,pic:'office',fig:[['zmeera',1500,840,1,-1]],set:'You nod, and hold up an empty cup and a pen.',ask:'What do you need to know?',want:'What’s your name?',...named(['pêe','khun']),me:L('พี่ชื่ออะไรครับ','pêe chûe à-rai khráb?','What’s your name?'),extra:['nóhng'],clue:'you: pêe. be called: chûe. what: à-rai',
  them:[['zmeera',L('แพรค่ะ พี่เป็นหัวหน้าที่นี่ค่ะ','prae khâ. pêe bpen hǔa-nâa têe-nêe khâ','Prae. I’m the boss here.')]],then:'You think about the other words you could have chosen, and feel cold.'},
 {k:'turn',how:'free',part:6,pic:'office',fig:[['zmeera',1500,840,1,-1]],set:'The coffee comes, and you hand it round. There’s one cup left, and it’s yours. The boss picks it up. It isn’t the one with her name on.',lead:[['zmeera',L('แก้วนี้ของใครคะ','gâew née kǒhng krai khá?','Whose is this one?')]],ask:'It’s your first day. What’s the wise answer?',want:'It’s yours.',...to(['pêe','khun'],''),ok:[`ของ=kǒhng`,CALL.pêe+'/'+CALL.khun],no:CALL.nóhng+'/ของผม=kǒhng phǒm/ของฉัน=kǒhng chǎn/ของใคร=kǒhng krai',wrong:'That’s true, or close to it, but it isn’t wise. Give it to her.',order:'Swap them round. kǒhng comes first, then the word for the person.',miss:'You’ve got kǒhng. Now add the word for her.',first:'You’ve got the word for her. Put kǒhng in front of it.',me:L('ของพี่ครับ','kǒhng pêe khráb','It’s yours.'),extra:['nóhng','bpâa'],clue:'belongs to: kǒhng. you: pêe',
  then:'She smiles, and drinks it in front of you. It smells very good.'}],
check:[{set:'You’re speaking to a woman a few years older than you.',want:'Do you want coffee?',...drink(['pêe'],COFFEE),me:L('พี่เอากาแฟไหมครับ','pêe ao gaa-fae mái khráb?','Do you want coffee?'),clue:'want: ao. coffee: gaa-fae'},{set:'You’re speaking to a teenager.',want:'What’s your name?',...named(['nóhng']),me:L('น้องชื่ออะไรครับ','nóhng chûe à-rai khráb?','What’s your name?'),clue:'be called: chûe. what: à-rai'},{set:'You’re speaking to a man about as old as your father. He has a kind face and a fishing rod.',want:'Do you want coffee?',...drink(['lung'],COFFEE),me:L('ลุงเอากาแฟไหมครับ','lung ao gaa-fae mái khráb?','Do you want coffee?'),clue:'want: ao. coffee: gaa-fae'}]});

 // How many. English order (two coffees) is the mistake to catch
 const NUM={2:'สอง=sǒng/สอง=song',3:'สาม=sǎam/สาม=sam'}, CW={gâew:'แก้ว=gâew/แก้ว=kaeo/แก้ว=kaew',chín:'ชิ้น=chín/ชิ้น=chin',an:'อัน=an',khon:'คน=khon/คน=kon',kan:'คัน=kan'}, OTHER={2:3,3:2};
 const num=(thing,n,c)=>({ans:1,shape:'full',ok:[thing,c.map(k=>join(NUM[n],CW[k])).join('/')],no:[join(NUM[n],thing),...c.map(k=>join(NUM[OTHER[n]],CW[k]))].join('/'),wrong:'Name the thing first. The number and the counting word come after it.',order:'Swap them round. Name the thing first, then how many.',miss:`You’ve named it. After it comes the number, then the counting word: ${c[0]}.`,first:'You’ve said how many. Put the thing in front.'});
 const just=(n,c)=>({ans:1,shape:'short',ok:[NUM[n],c.map(k=>CW[k]).join('/')],no:NUM[OTHER[n]],wrong:'Check the number.',order:'Swap them round. The number comes first, then the counting word.',miss:`You’ve got the number. It needs its counting word after it: ${c[0]}.`,first:'That’s the counting word. Put the number in front of it.'});
MORE.quests.push({id:'two',tag:'two of them',title:'Two of Everything',sub:'Learn how to say how many',can:'ask for two or three of anything, and answer when somebody asks how many',pat:'count',prac:'count',face:'zkid',v:1,
loan:['gaa-fae','goh-gôh','kég','doh-nád','kúg-gêe','píd-sâa','tág-sêe'],frame:['sǒng','sǎam','gâew','chín','an','khon','kan'],
story:'Your friend’s twins are seven today. You’ve offered to buy the party food. There’s only one rule: if one twin has something, the other must have exactly the same. Last year there was one blue balloon, and people still talk about it.',
shape:{full:['thing + number + counting word','How many of something'],short:['number + counting word','How many, when you both know what']},
who:{zlady:'The seller',zmeera:'A customer',zyaam:'The guard',zpuean:'Your friend',zkid:'One of the twins'},
end:'Nobody cried, everything matched, and you had two pieces of cake.',
steps:[
 {k:'hear',part:1,pic:'pairs',fig:[['zmeera',760,850,1,-1],['zlady',330,840,.96,1]],set:'There’s a stall that sells everything a party needs. Somebody is in front of you. Listen to what she asks for.',
  say:[['zmeera',L('เอากาแฟสองแก้วค่ะ','ao gaa-fae sǒng gâew khâ','Two coffees, please.')],['zlady',L('สองแก้วนะคะ','sǒng gâew ná khá','Two, yes?')]],then:'She said “coffee, two cups”. The thing came first. Then came the number, and then a word for what was being counted.'},
 {k:'spot',part:2,pic:'pairs',ask:'Three things people are buying. Which part is in all of them?',shape:'full',ex:[L('กาแฟสองแก้ว','gaa-fae sǒng gâew','two coffees'),L('เค้กสองชิ้น','kég sǒng chín','two pieces of cake'),L('โดนัทสองอัน','doh-nád sǒng an','two donuts')],opts:['sǒng','gâew','kég'],clue:'two: sǒng',
  rule:'Name the thing, then the number, then its counting word.',more:'English does this with “two cups of coffee” and “two pieces of cake”. Thai does it with nearly everything, even people and cars. gâew is for drinks in a cup or a glass, chín is for pieces, and an is for small things.'},
 {k:'turn',how:'build',part:3,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'It’s your turn. The twins both like cocoa.',want:'Two cocoas, please.',...num(COCOA,2,['gâew']),me:L('เอาโกโก้สองแก้วครับ','ao goh-gôh sǒng gâew khráb','Two cocoas, please.'),extra:['chín','sǎam'],clue:'want: ao. cocoa: goh-gôh. two: sǒng. cup or glass: gâew',
  them:[['zlady',L('ได้ค่ะ','dâai khâ','Of course.')]],then:'She fills them to exactly the same line. She has met twins before.'},
 {k:'turn',how:'build',part:3,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'The cake is already cut. You look for two pieces the same size.',want:'Two pieces of cake, please.',...num(CAKE,2,['chín','an']),me:L('เอาเค้กสองชิ้นครับ','ao kég sǒng chín khráb','Two pieces of cake, please.'),extra:['gâew','khon'],clue:'want: ao. cake: kég. two: sǒng. piece: chín',
  them:[['zlady',L('สองชิ้นนี้เท่ากันค่ะ','sǒng chín née tâo gan khâ','These two are the same size.')]],then:'She has measured them.'},
 {k:'pick',part:2,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'Next, two donuts. How do you ask for them?',shape:'full',opts:[[L('เอาโดนัทสองอันครับ','ao doh-nád sǒng an khráb','Two donuts, please.'),1],[L('เอาสองโดนัทครับ','ao sǒng doh-nád khráb','Two donuts, please.'),0]],clue:'want: ao. donut: doh-nád. two: sǒng',miss:'That’s the English order. She’d understand, but in Thai the donut comes first.',
  rule:'If you don’t know the counting word, say an.',more:'It works for most things you can pick up, and people will often tell you the usual word. Don’t use it for people. They’re counted with khon.'},
 {k:'turn',how:'build',part:3,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'There are biscuits too. You’ve had no breakfast, so you’ll need one for each twin and one for yourself.',want:'Three cookies, please.',...num(COOKIE,3,['an','chín']),me:L('เอาคุกกี้สามอันครับ','ao kúg-gêe sǎam an khráb','Three cookies, please.'),extra:['sǒng','khon'],clue:'want: ao. cookie: kúg-gêe. three: sǎam. small thing: an',
  them:[['zlady',L('อร่อยนะคะ','à-ròi ná khá','They’re good.')]],then:'Now there are two cookies.'},
 {k:'turn',how:'say',part:4,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'The pizza has just come out of the oven.',want:'Two pieces of pizza, please.',...num(PIZZA,2,['chín','an']),me:L('เอาพิซซ่าสองชิ้นครับ','ao píd-sâa sǒng chín khráb','Two pieces of pizza, please.'),extra:['gâew'],clue:'want: ao. pizza: píd-sâa. two: sǒng. piece: chín',
  them:[['zlady',L('กี่คนคะ','gèe khon khá?','How many people is it for?')]],then:'She’s looking at everything you’ve bought. gèe asks “how many”, and khon is the counting word for people.'},
 {k:'turn',how:'say',part:4,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'It’s all for the twins. You try to look like somebody who hasn’t eaten a cookie.',lead:[['zlady',L('กี่คนคะ','gèe khon khá?','How many people is it for?')]],want:'Two. (Two people.)',...just(2,['khon']),me:L('สองคนครับ','sǒng khon khráb','Two people.'),extra:['an'],clue:'two: sǒng. The counting word is in her question',
  rule:'When you both know what it is, leave the thing out.',them:[['zlady',L('ฝาแฝดเหรอคะ','fǎa-fàed rǒe khá?','Twins?')]],then:'She said it before you could. Then she changes one of the donuts, because the pink wasn’t quite the same.'},
 {k:'turn',how:'say',part:4,pic:'pairs',fig:[['zlady',330,840,.96,1]],set:'You remember that your friend will need coffee today. So will the grandmother, and so will you.',lead:[['zlady',L('กาแฟกี่แก้วคะ','gaa-fae gèe gâew khá?','How many coffees?')]],want:'Three.',...just(3,['gâew']),me:L('สามแก้วครับ','sǎam gâew khráb','Three.'),extra:['sǒng'],clue:'three: sǎam. The counting word is in her question',
  them:[['zlady',L('แข็งแรงจังเลยนะคะ','kǎeng-raeng jang loei ná khá','You’re very strong.')]],then:'She means your arms. You now have five cups and four bags.'},
 {k:'turn',how:'say',part:5,pic:'lobby',fig:[['zyaam',1060,840,1,1]],set:'You’ve bought a whole birthday cake too. Outside, you try to get everything into a taxi. When it’s all in, there’s no room for you. A guard comes over to help.',lead:[['zyaam',L('แท็กซี่กี่คันครับ','tág-sêe gèe kan khráb?','How many taxis?')]],want:'Two.',...just(2,['kan']),me:L('สองคันครับ','sǒng kan khráb','Two.'),extra:['khon','an'],clue:'two: sǒng. The counting word is in his question',
  rule:'Listen for the counting word in the question, and use it in your answer.',them:[['zyaam',L('เค้กนั่งคันแรกครับ','kég nâng kan râeg khráb','The cake goes in the first one.')]],then:'The cake wears a seat belt.'},
 {k:'turn',how:'free',part:6,pic:'party',fig:[['zpuean',1130,840,1,1],['zkid',620,840,1,1],['zkid',770,840,1,1]],set:'You get there just in time. The twins look at the donuts, then at each other, and then at you.',lead:[['zpuean',L('เด็กๆ อยากกินโดนัท','dèg-dèg yàag gin doh-nád','The children want donuts.')]],ask:'Your friend has the box. What do you ask for?',want:'Two donuts, please.',...num(DONUT,2,['an','chín']),me:L('เอาโดนัทสองอันครับ','ao doh-nád sǒng an khráb','Two donuts, please.'),extra:['gâew'],clue:'want: ao. donut: doh-nád. two: sǒng. small thing: an',
  them:[['zkid',L('เหมือนกันเลย','mǔean-gan loei','They’re just the same.')]],then:'They hold them up to the light to make sure.'},
 {k:'turn',how:'free',part:6,pic:'party',fig:[['zpuean',1130,840,1,1],['zkid',620,840,1,1],['zkid',770,840,1,1]],set:'Two pink mouths. Two thirsty faces. The cups you carried across the city are on the table behind your friend.',ask:'What do the twins need?',want:'Two cocoas, please.',...num(COCOA,2,['gâew']),me:L('เอาโกโก้สองแก้วครับ','ao goh-gôh sǒng gâew khráb','Two cocoas, please.'),extra:['chín','khon'],clue:'want: ao. cocoa: goh-gôh. two: sǒng. cup or glass: gâew',
  them:[['zpuean',L('เก่งมาก','gèng mâag','Well done.')]],then:'Your friend sits down for the first time since six o’clock.'},
 {k:'turn',how:'free',part:6,pic:'party',fig:[['zpuean',1130,840,1,1]],set:'The candles are out, and the cake is cut. There’s a lot of it left.',lead:[['zpuean',L('เอาเค้กกี่ชิ้น','ao kég gèe chín?','How many pieces of cake do you want?')]],ask:'You’ve carried it all day, and today has a rule. What do you say?',want:'Two.',...just(2,['chín','an']),me:L('สองชิ้นครับ','sǒng chín khráb','Two.'),extra:['sǎam','gâew'],clue:'two: sǒng. piece: chín',
  then:'They’re exactly the same size. You check.'}],
check:[{want:'Two coffees, please.',...num(COFFEE,2,['gâew']),me:L('เอากาแฟสองแก้วครับ','ao gaa-fae sǒng gâew khráb','Two coffees, please.'),clue:'want: ao. coffee: gaa-fae'},{want:'Three pieces of cake, please.',...num(CAKE,3,['chín','an']),me:L('เอาเค้กสามชิ้นครับ','ao kég sǎam chín khráb','Three pieces of cake, please.'),clue:'want: ao. cake: kég'},{set:'You go into a restaurant with a friend. Somebody asks: gèe khon khráb? (How many people?)',want:'Two.',...just(2,['khon']),me:L('สองคนครับ','sǒng khon khráb','Two people.'),clue:'two: sǒng'}]});

 // (ปิด, off, is found inside เปิด, on, so asking for “on” can’t look for “off” as a mistake.)
 // Small favours. nòi asks for one, ná asks somebody to go along with you
 const NOI=`หน่อย=nòi/หน่อย=noy`, GIVE=`ให้หน่อย=hâi nòi/หน่อย=nòi/หน่อย=noy/ให้ที=hâi tee/ได้ไหม=dâai mái`, NA=`นะ=ná/น้า=naa`, ON=`เปิด=bpòed/เปิด=poed/เปิด=perd`, OFF=`ปิด=bpìd/ปิด=pid`;
 const ask=T=>({shape:'ask',ok:[join(`ขอ=kǒh`,T),NOI],order:'Swap them round. Start with kǒh, and finish with nòi.',miss:'That asks for it. Add nòi at the end, to make it gentle.',first:'You’ve got nòi. Start with kǒh and the thing you’d like.'}), doit=(V,T,not)=>({ans:1,shape:'doit',ok:[join(V,T),GIVE],no:join('ขอ=kǒh',V)+(not?'/'+join(not,T):''),wrong:'Check the start. Say the action first, and make sure it’s the right one. With kǒh, you’d be asking to do it yourself.',order:'Swap them round. Say the action first, and finish with hâi nòi.',miss:'So far that’s an order. Add hâi nòi at the end, to ask for it as a favour.',first:'You’ve got the end right. Say the action in front of it.'});
 const wait={shape:'soft',ok:[`รอแป๊บ=roh bpáeb/รอเดี๋ยว=roh dǐaw/รอสักครู่=roh sàg-krûu/รอก่อน=roh gòhn/สักครู่=sàg-krûu/แป๊บ=bpáeb/แป๊ป=bpáep/แปบ=paep/เดี๋ยว=dǐaw`,NA],order:'Swap them round. ná comes at the end.',miss:'By itself that’s an order. Add ná, to make it “okay?”.',first:'You’ve got ná. Say what you’d like them to do in front of it.'};
MORE.quests.push({id:'favour',tag:'nòi and ná',title:'Donut Is Asleep',sub:'Learn how to ask for small favours, with nòi and ná',can:'ask for something, ask somebody to do something for you, and ask them to go along with you, without sounding bossy',pat:'koh',prac:'small',face:'zpuean',v:1,
loan:['gaa-fae','ree-môhd','kég','píd-sâa','tee-wee','ae','ai-sà-greem'],frame:['kǒh','nòi','hâi','ná'],
story:'You’re on your friend’s sofa when Donut, who is a cat, climbs onto you and goes to sleep. Everybody knows the law: now you can’t get up. Everything you need is on the other side of the room.',
shape:{ask:['kǒh + thing + nòi','Could I have…?'],doit:['action + hâi nòi','Could you… for me?'],soft:['… + ná','…, okay?']},
who:{zpuean:'Your friend',zoffice:'The neighbour'},
end:'Donut slept for three hours. You asked for everything nicely, and got most of it.',
steps:[
 {k:'hear',part:1,pic:'nap',fig:[['zoffice',1240,840,1,-1],['zpuean',1060,840,1,1]],set:'The neighbour has come round, as she does most mornings. Listen to how she asks.',
  say:[['zoffice',L('ขอกาแฟหน่อยค่ะ','kǒh gaa-fae nòi khâ','Could I have some coffee, please?')],['zpuean',L('ได้เลย','dâai loei','Of course.')]],then:'There’s a small word on each side of the coffee. kǒh asks for it. nòi makes it sound like a small thing, which is easy to say yes to.'},
 {k:'spot',part:2,pic:'nap',ask:'Three things people ask for in this flat. Which part is in all of them?',shape:'ask',ex:[L('ขอเค้กหน่อย','kǒh kég nòi','Could I have some cake?'),L('ขอรีโมทหน่อย','kǒh ree-môhd nòi','Could I have the remote?'),L('ขอพิซซ่าหน่อย','kǒh píd-sâa nòi','Could I have some pizza?')],opts:['kǒh … nòi','kég','ree-môhd'],
  rule:'Say kǒh, then the thing, then nòi.',more:'nòi means “a little”. It doesn’t make the cake any smaller. It makes the asking softer, as “just” does in English. Leave it out and you’ll still get your cake, but it sounds more like an order in a shop.'},
 {k:'turn',how:'build',part:3,pic:'nap',fig:[['zpuean',1160,840,1,1]],set:'You’d like some coffee too. The pot is two metres away. You lean, and a claw comes out.',want:'Could I have some coffee, please?',...ask(COFFEE),me:L('ขอกาแฟหน่อยครับ','kǒh gaa-fae nòi khráb','Could I have some coffee, please?'),extra:['ná','ae'],clue:'ask for: kǒh. coffee: gaa-fae. a little: nòi',
  them:[['zpuean',L('ได้ โดนัทหลับเหรอ','dâai. doh-nád làb rǒe?','Sure. Is Donut asleep?')]],then:'Nobody asks why you don’t get it yourself. They can see why.'},
 {k:'turn',how:'build',part:3,pic:'nap',fig:[['zpuean',1160,840,1,1]],set:'If you’re going to be here all day, you may as well watch something.',want:'Could I have the remote, please?',...ask(REMOTE),me:L('ขอรีโมทหน่อยครับ','kǒh ree-môhd nòi khráb','Could I have the remote, please?'),extra:['hâi','tee-wee'],clue:'ask for: kǒh. remote: ree-môhd. a little: nòi',
  them:[['zpuean',L('ถ่านหมดแล้ว','tàan mòd láew','The batteries are dead.')]],then:'You press every button anyway. Everybody does.'},
 {k:'pick',part:2,pic:'nap',fig:[['zpuean',1160,840,1,1]],set:'So somebody has to go and turn it on by hand. Which of these asks your friend to do that?',shape:'doit',opts:[[L('เปิดทีวีให้หน่อยครับ','bpòed tee-wee hâi nòi khráb','Could you turn the TV on for me, please?'),1],[L('ขอทีวีหน่อยครับ','kǒh tee-wee nòi khráb','Could I have the TV, please?'),0]],clue:'turn on: bpòed. TV: tee-wee',miss:'That asks your friend to give you the TV.',
  rule:'For something you’d like done, say the action, then hâi nòi.',more:'kǒh is for things you’d like to be given. For a job, start with the job. hâi means “for me” here, and nòi makes it a small favour.'},
 {k:'turn',how:'build',part:3,pic:'nap-both',fig:[['zpuean',1160,840,1,1]],set:'The air con is blowing straight at your feet, and your blanket is under the cat.',want:'Could you turn the air con off for me, please?',...doit(OFF,AE,ON),me:L('ปิดแอร์ให้หน่อยครับ','bpìd ae hâi nòi khráb','Could you turn the air con off for me, please?'),extra:['kǒh','bpòed'],clue:'turn off: bpìd. air con: ae',
  them:[['zpuean',L('แมวชอบเย็นๆ นะ','maew chôhb yen-yen ná','The cat likes it cool, you know.')]],then:'But it goes off. Donut opens one eye, looks at your friend, and closes it again.'},
 {k:'turn',how:'say',part:4,pic:'nap-tv',fig:[['zpuean',1160,840,1,1]],set:'It’s one o’clock, and you’re hungry. Your friend has a phone in one hand.',want:'Could you order a pizza for me, please?',...doit(`สั่ง=sàng/ซื้อ=súe/โทรสั่ง=toh sàng`,PIZZA),me:L('สั่งพิซซ่าให้หน่อยครับ','sàng píd-sâa hâi nòi khráb','Could you order a pizza for me, please?'),extra:['kǒh'],clue:'order: sàng. pizza: píd-sâa',
  them:[['zpuean',L('ถาดใหญ่นะ','tàad yài ná','A large one, okay?')]],then:'That was ná at the end. You’ll need it in a minute.'},
 {k:'turn',how:'say',part:4,pic:'nap-tv',fig:[['zpuean',1160,840,1,1]],set:'It arrives. Your friend opens the box, a long way away, and begins to eat.',want:'Could I have some pizza, please?',...ask(PIZZA),me:L('ขอพิซซ่าหน่อยครับ','kǒh píd-sâa nòi khráb','Could I have some pizza, please?'),extra:['ná'],clue:'ask for: kǒh. pizza: píd-sâa. a little: nòi',
  them:[['zpuean',L('อ้าปาก','âa bpàag','Open your mouth.')]],then:'You eat it without moving anything below your neck.'},
 {k:'pick',part:2,pic:'nap-tv',fig:[['zoffice',1240,840,1,-1]],set:'The neighbour is telling a story, and she’s getting to the loud part. One of Donut’s ears moves. How do you stop her without being rude?',shape:'soft',opts:[[L('เบาๆ นะครับ','bao-bao ná khráb','Quietly, okay?'),1],[L('เบาๆ สิครับ','bao-bao sì khráb','Be quiet, would you?'),0]],clue:'quietly: bao-bao. Two ways to finish: ná and sì',miss:'sì pushes. It sounds as if you’ve already asked her twice.',
  rule:'Add ná when you’d like somebody to go along with you.',more:'It’s like “okay?” at the end of a sentence in English. nòi asks for a favour, and ná asks somebody to agree. It goes just before the polite word.'},
 {k:'turn',how:'say',part:5,pic:'nap-tv',fig:[['zpuean',1160,840,1,1]],set:'Your friend has gone to the kitchen, and something heavy has fallen over in there.',lead:[['zpuean',L('มาช่วยหน่อย','maa chûay nòi','Come and help me.')]],want:'Wait a moment, okay?',...wait,me:L('รอแป๊บนะครับ','roh bpáeb ná khráb','Wait a moment, okay?'),extra:['kǒh','nòi'],clue:'wait: roh. a moment: bpáeb',
  them:[['zpuean',L('แป๊บนี่กี่ชั่วโมง','bpáeb nêe gèe chûa-mohng?','How many hours is a moment?')]],then:'Now it was your friend asking the favour, and you asking them to agree to something.'},
 {k:'turn',how:'free',part:6,pic:'nap-tv',fig:[['zoffice',1240,840,1,-1]],set:'The neighbour comes back with a tub and two spoons. It’s chocolate. She sits down where you can see it.',ask:'She hasn’t offered. What do you say?',want:'Could I have some ice cream, please?',...ask(ICE),me:L('ขอไอศกรีมหน่อยครับ','kǒh ai-sà-greem nòi khráb','Could I have some ice cream, please?'),extra:['hâi'],clue:'ask for: kǒh. ice cream: ai-sà-greem. a little: nòi',
  them:[['zoffice',L('นิดเดียวนะคะ','níd-diaw ná khá','Just a little, okay?')]],then:'It is a little.'},
 {k:'turn',how:'free',part:6,pic:'nap-tv',fig:[['zpuean',1160,840,1,1]],set:'The film finishes, and a very loud advertisement for soap begins. Both of Donut’s ears go up.',ask:'Quick. What do you ask your friend to do?',want:'Could you turn the TV off for me, please?',...doit(OFF,TV,ON),me:L('ปิดทีวีให้หน่อยครับ','bpìd tee-wee hâi nòi khráb','Could you turn the TV off for me, please?'),extra:['bpòed'],clue:'turn off: bpìd. TV: tee-wee',
  them:[['zpuean',L('ตื่นแล้ว','dtùen láew','He’s awake.')]],then:'He stands up, stretches, and steps off you as if you were a chair. Your legs have forgotten how to work. Then he walks over to your friend, lies down on both feet, and goes back to sleep.'},
 {k:'turn',how:'free',part:6,pic:'nap2',set:'You’re free. Your friend isn’t.',lead:[['zpuean',L('ขอกาแฟหน่อย','kǒh gaa-fae nòi','Could I have some coffee?')]],ask:'You’ve waited three hours for this. What do you say?',want:'Wait a moment, okay?',...wait,me:L('รอแป๊บนะครับ','roh bpáeb ná khráb','Wait a moment, okay?'),extra:['nòi','hâi'],clue:'wait: roh. a moment: bpáeb',
  then:'You have a biscuit first. Then another. Then you make the coffee, because it was asked for so nicely.'}],
check:[{want:'Could I have some cake, please?',...ask(CAKE),me:L('ขอเค้กหน่อยครับ','kǒh kég nòi khráb','Could I have some cake, please?'),clue:'ask for: kǒh. cake: kég'},{want:'Could you turn the TV on for me, please?',...doit(ON,TV),first:'Check the first word. You need the one for turning things on.',me:L('เปิดทีวีให้หน่อยครับ','bpòed tee-wee hâi nòi khráb','Could you turn the TV on for me, please?'),clue:'turn on: bpòed. TV: tee-wee'},{set:'A friend wants to leave, and you’re not quite ready.',want:'Wait a moment, okay?',...wait,me:L('รอแป๊บนะครับ','roh bpáeb ná khráb','Wait a moment, okay?'),clue:'wait: roh. a moment: bpáeb'}]});

 // Casual or polite. The friend gets the short version, so rób-guan, sâab and taan are wrong for her
 const BOTHER=`รบกวน=rób-guan/รบกวน=rop kuan`, SAAB=`ทราบ=sâab/ทราบ=sap`, RUU=`รู้=rúu`, NOT=`ไม่=mâi`, TAAN=`ทาน=taan/รับประทาน=ráb bprà-taan`, GIN=`กิน=gin/กิน=kin`;
 const SOFT=NOI+'/หน่อยได้ไหม=nòi dâai mái/ได้ไหม=dâai mái/ด้วย=dûay';
 const boss=(what,more)=>({ans:1,shape:'boss',pol:1,ok:[BOTHER,join(what,POL)],order:'Swap them round. rób-guan comes first.',miss:'You’ve got rób-guan. Now say what you’d like, then nòi, and finish with the polite word.',first:'That’s how you’d ask a friend. For the boss, start with rób-guan.',...more}), pal=(T,more)=>({ans:1,shape:'pal',ok:[join('ขอ=kǒh',T),NOI],no:BOTHER,wrong:'rób-guan is too much for a friend. She’d wonder what she’d done.',order:'Swap them round. Start with kǒh, and finish with nòi.',miss:'Nearly. Add nòi at the end.',first:'You’ve got nòi. Start with kǒh and the thing you’d like.',...more});
MORE.quests.push({id:'polite',tag:'casual or polite',title:'The Boss Is Listening',sub:'Learn how to say the same thing to a friend and to your boss',can:'say the same thing in a casual way and in a polite way, and tell which one a moment needs',pat:'robguan',prac:'formal',face:'zmeera',v:1,
loan:['fohm','gaa-fae','píd-sâa','ree-môhd','ae','kég'],frame:['kǒh','nòi','mái','mâi','rób-guan','sâab','rúu','taan','gin'],
story:'Your best friend works at the desk beside yours. Your boss works at the desk behind. You talk to both of them all day, about the same forms and the same lunch, but not in the same words.',
shape:{boss:['rób-guan + request + nòi + the polite word','To somebody you look up to'],pal:['kǒh + thing + nòi','To a friend'],know:['mâi sâab, or mâi rúu','I don’t know'],eat:['taan or gin + … + mái?','Would you like some? Want some?']},
who:{zpuean:'Your friend',zmeera:'The boss',zman:'A customer'},
end:'You said everything twice today, once for each of them, and nobody noticed. That means you did it well.',
steps:[
 {k:'hear',part:1,pic:'meeting',fig:[['zpuean',700,840,1,1],['zmeera',1420,840,1,-1]],set:'There’s pizza. Your friend offers you some. Then the boss walks in, and your friend offers it again.',
  say:[['zpuean',L('กินพิซซ่าไหม','gin píd-sâa mái?','Want some pizza?')],['zpuean',L('ทานพิซซ่าไหมคะ','taan píd-sâa mái khá?','Would you like some pizza?')],['zmeera',L('ขอบคุณค่ะ','kòhb-khun khâ','Thank you.')]],then:'The same person and the same pizza, five seconds apart. The first question was for you. The second was for the boss: a different word for “eat”, and a polite word at the end.'},
 {k:'spot',part:2,pic:'meeting',ask:'Three things people have asked the boss for today. Which word is in all of them?',shape:'boss',ex:[L('รบกวนขอฟอร์มหน่อยครับ','rób-guan kǒh fohm nòi khráb','Could I trouble you for the form, please?'),L('รบกวนขอรีโมทหน่อยครับ','rób-guan kǒh ree-môhd nòi khráb','Could I trouble you for the remote, please?'),L('รบกวนเปิดแอร์หน่อยครับ','rób-guan bpòed ae nòi khráb','Could I trouble you to turn the air con on, please?')],opts:['rób-guan','kǒh','fohm'],clue:'turn on: bpòed',
  rule:'To make a request more polite, put rób-guan in front of it.',more:'It means “to disturb”, so it’s like “sorry to trouble you”. The rest of the request stays the same. With the boss, always finish with the polite word too.'},
 {k:'who',part:2,pic:'meeting',face:'zpuean',facts:['Your best friend','The same age as you','Has eaten your lunch before now'],ask:'You need a form from her. What do you say?',
  opts:[[L('ขอฟอร์มหน่อย','kǒh fohm nòi','Can I have the form?'),1],[L('รบกวนขอฟอร์มหน่อยครับ','rób-guan kǒh fohm nòi khráb','Could I trouble you for the form, please?'),0,'It’s correct, but she’d ask why you were angry with her.']],
  rule:'With a close friend, short is friendly.',more:'You can even leave out the polite word at the end. nòi keeps it gentle. Being very polite to a close friend puts distance between you.'},
 {k:'who',part:2,pic:'meeting',face:'zmeera',facts:['Runs the whole office','Older than you','You started last month'],ask:'She doesn’t have the form. The boss does. What do you say?',
  opts:[[L('รบกวนขอฟอร์มหน่อยครับ','rób-guan kǒh fohm nòi khráb','Could I trouble you for the form, please?'),1],[L('ขอฟอร์มหน่อย','kǒh fohm nòi','Can I have the form?'),0,'That’s how you’d ask your friend. The boss would give you the form, and remember it.']],
  rule:'With somebody you look up to, take the longer way round.',more:'In Thai, as in English, longer usually means more polite.'},
 {k:'turn',how:'build',part:3,pic:'meeting',fig:[['zmeera',1420,840,1,-1]],set:'You knock on the side of her desk. She looks up.',want:'Could I trouble you for the form, please?',...boss(join(FORM,SOFT)),me:L('รบกวนขอฟอร์มหน่อยครับ','rób-guan kǒh fohm nòi khráb','Could I trouble you for the form, please?'),extra:['gin','rúu'],clue:'form: fohm',
  them:[['zmeera',L('ได้ค่ะ รอสักครู่นะคะ','dâai khâ. roh sàg-krûu ná khá','Of course. One moment, please.')]],then:'She’s polite to you as well. It goes both ways.'},
 {k:'turn',how:'build',part:3,pic:'meeting',fig:[['zpuean',700,840,1,1]],set:'Your friend has made a whole pot of coffee, and is keeping very quiet about it.',want:'Can I have some coffee?',...pal(COFFEE),me:L('ขอกาแฟหน่อย','kǒh gaa-fae nòi','Can I have some coffee?'),extra:['rób-guan','sâab'],clue:'coffee: gaa-fae',
  them:[['zpuean',L('จมูกไวจัง','jà-mùug wai jang','You’ve got a good nose.')]],then:'You get half a cup.'},
 {k:'pick',part:2,pic:'meeting',fig:[['zmeera',1420,840,1,-1]],set:'You’re sure the form was on your desk a minute ago. It isn’t there now. How do you tell the boss you don’t know?',lead:[['zmeera',L('ฟอร์มอยู่ไหนคะ','fohm yùu nǎi khá?','Where’s the form?')]],shape:'know',opts:[[L('ไม่ทราบครับ','mâi sâab khráb','I’m afraid I don’t know.'),1],[L('ไม่รู้','mâi rúu','No idea.'),0]],miss:'It’s true, but to a boss it sounds as if you don’t care.',
  rule:'A few everyday words have a polite twin.',more:'rúu and sâab both mean “know”. gin and taan both mean “eat”. The first of each pair is for friends, and the second is for people you want to be polite to. Neither rúu nor gin is a rude word.'},
 {k:'turn',how:'say',part:4,pic:'meeting',fig:[['zpuean',700,840,1,1]],set:'Your friend leans over as soon as the boss has gone.',lead:[['zpuean',L('ฟอร์มอยู่ไหน','fohm yùu nǎi?','Where’s the form?')]],want:'I don’t know.',ans:1,shape:'know',ok:[NOT,RUU],no:SAAB,wrong:'That’s for the boss. A friend gets the everyday word for “know”.',order:'Swap them round. mâi comes first.',miss:'You’ve got mâi. Now add the everyday word for “know”.',first:'That says you do know. Put mâi in front of it.',me:L('ไม่รู้','mâi rúu','I don’t know.'),extra:['sâab'],clue:'know, to a friend: rúu. not: mâi',
  them:[['zpuean',L('อยู่ใต้พิซซ่า','yùu dtâi píd-sâa','It’s under the pizza.')]],then:'So it is. It has a round mark on it now.'},
 {k:'turn',how:'say',part:4,pic:'meeting',fig:[['zmeera',1420,840,1,-1]],set:'It’s a good moment to be generous. The boss is walking past the box.',want:'Would you like some pizza?',ans:1,pol:1,shape:'eat',ok:[join(TAAN+'/รับ=ráb',join(PIZZA,MAI)),POL],no:GIN,wrong:'gin is for friends. The boss gets its polite twin, taan.',order:'Swap them round. The polite word comes last.',miss:'Good. With the boss, finish with the polite word.',first:'Start with taan, then the pizza, then mái.',me:L('ทานพิซซ่าไหมครับ','taan píd-sâa mái khráb?','Would you like some pizza?'),extra:['gin'],clue:'eat, to the boss: taan. pizza: píd-sâa',
  them:[['zmeera',L('ไว้ก่อนค่ะ ขอบคุณค่ะ','wái gòhn khâ. kòhb-khun khâ','Maybe later, thank you.')]],then:'She’s looking at the round mark on her form.'},
 {k:'turn',how:'say',part:4,pic:'meeting',fig:[['zpuean',700,840,1,1]],set:'More for the two of you, then. Your friend is staring at the last big piece.',want:'Want some pizza?',ans:1,shape:'eat',ok:[GIN+'/เอา=ao',join(PIZZA,MAI)],no:TAAN,wrong:'taan is for the boss. A friend gets gin.',order:'Swap them round. gin comes first.',miss:'You’ve got gin. Now add the pizza, and finish with mái.',first:'You’ve got the pizza. Put gin in front of it.',me:L('กินพิซซ่าไหม','gin píd-sâa mái?','Want some pizza?'),extra:['taan'],clue:'eat, to a friend: gin. pizza: píd-sâa',
  them:[['zpuean',L('รักเลย','rág loei','I love you.')]],then:'To you, or to the pizza. It isn’t clear.'},
 {k:'who',part:5,pic:'meeting',face:'zpuean',facts:['Still your best friend','But this is a meeting','The boss and a customer are at the table'],ask:'She has the remote for the screen. What do you say?',clue:'want: ao',
  opts:[[L('ขอรีโมทหน่อยครับ','kǒh ree-môhd nòi khráb','Could I have the remote, please?'),1],[L('ขอรีโมทหน่อย','kǒh ree-môhd nòi','Can I have the remote?'),0,'It’s fine at lunch. In front of a customer, it sounds a bit rough.'],[L('เอารีโมท','ao ree-môhd','I want the remote.'),0,'That’s an order, and everybody is listening.']],
  rule:'It also matters who’s listening.',more:'You don’t need rób-guan for her, even here. Adding the polite word at the end is enough to show everybody else that you’re at work.'},
 {k:'turn',how:'say',part:5,pic:'meeting',fig:[['zpuean',700,840,1,1],['zmeera',1420,840,1,-1],['zman',1640,840,1,-1]],set:'The meeting is going well, but the customer has started to fan himself with your report. Your friend is next to the switch.',want:'Could you turn the air con on, please? (to your friend)',ans:1,pol:1,ok:[join(ON,AE),POL],order:'Swap them round. The polite word comes last.',miss:'Fine for a friend, but the customer can hear you. Finish with the polite word.',first:'Check the first part: turn on, then the air con.',me:L('เปิดแอร์หน่อยครับ','bpòed ae nòi khráb','Could you turn the air con on, please?'),extra:['gin'],clue:'turn on: bpòed. air con: ae. a little: nòi',
  them:[['zpuean',L('ได้ค่ะ','dâai khâ','Of course.')]],then:'She has never said khâ to you before. You both look at the table, so as not to laugh.'},
 {k:'turn',how:'free',part:6,pic:'meeting',fig:[['zmeera',1420,840,1,-1]],set:'The customer has gone, and he has signed. Now you need the remote back, to turn off the screen. The boss is using it to scratch her ear.',ask:'What do you say to her?',want:'Could I trouble you for the remote, please?',...boss(join(REMOTE+'/รีโมทคืน=ree-môhd kuen',SOFT)),me:L('รบกวนขอรีโมทหน่อยครับ','rób-guan kǒh ree-môhd nòi khráb','Could I trouble you for the remote, please?'),extra:['rúu'],clue:'sorry to trouble you: rób-guan. ask for: kǒh. remote: ree-môhd',
  them:[['zmeera',L('อุ๊ย ขอโทษค่ะ','úi, kǒh-tôhd khâ','Oh, sorry.')]],then:'You didn’t see anything.'},
 {k:'turn',how:'free',part:6,pic:'meeting',fig:[['zpuean',700,840,1,1]],set:'Back at your desk, your friend has found a cake that was meant for the customer. There are already crumbs.',ask:'Nobody else is near. What do you say?',want:'Can I have some cake?',...pal(CAKE),me:L('ขอเค้กหน่อย','kǒh kég nòi','Can I have some cake?'),extra:['rób-guan','taan'],clue:'ask for: kǒh. cake: kég. a little: nòi',
  them:[['zpuean',L('เร็วๆ หัวหน้ามา','reo-reo, hǔa-nâa maa','Quick, the boss is coming.')]],then:'You swallow it whole.'},
 {k:'turn',how:'free',part:6,pic:'meeting',fig:[['zmeera',1420,840,1,-1]],set:'The boss stops at your desk with the pizza box. She sits on the edge of the desk, and suddenly she’s using the words you use with your friend.',lead:[['zmeera',L('กินพิซซ่าไหม','gin píd-sâa mái?','Want some pizza?')]],ask:'She can be casual with you. How do you say yes?',want:'Yes, please. (Eat it.)',ans:1,pol:1,ok:[TAAN+'/'+GIN+'/เอา=ao/ขอบคุณ=kòhb-khun',POL],no:`ไม่=mâi/ไหม=mái`,wrong:'You’re hungry, and she’s offering. Say yes with the word for “eat”, by itself.',order:'Swap them round. The polite word comes last.',miss:'She’s being casual, but she’s still the boss. Finish with the polite word.',first:'Say the word for “eat” in front of that.',me:L('ทานครับ','taan khráb','Yes, please.'),extra:['mâi','mái'],clue:'eat, to the boss: taan',
  then:'It’s cold, and the best pizza you’ve ever had. When somebody above you is casual, it’s a kindness. You can enjoy it without copying it.'}],
check:[{set:'You’re speaking to your boss.',want:'Could I trouble you for the form, please?',...boss(join(FORM,SOFT)),me:L('รบกวนขอฟอร์มหน่อยครับ','rób-guan kǒh fohm nòi khráb','Could I trouble you for the form, please?'),clue:'form: fohm'},{set:'You’re speaking to a close friend.',want:'Want some pizza?',ans:1,ok:[GIN+'/เอา=ao',join(PIZZA,MAI)],no:TAAN,wrong:'taan is for the boss. A friend gets gin.',me:L('กินพิซซ่าไหม','gin píd-sâa mái?','Want some pizza?'),clue:'pizza: píd-sâa'},{set:'Your boss asks you where somebody is, and you don’t know.',want:'I don’t know. (to your boss)',ans:1,pol:1,ok:[join(NOT,SAAB),POL],no:RUU,wrong:'That’s for a friend. The boss gets the polite twin.',miss:'With the boss, finish with the polite word.',me:L('ไม่ทราบครับ','mâi sâab khráb','I don’t know.'),clue:'not: mâi'}]});}
// CONTENT ONLY. Questions for the words in COMMON_JOB (game/common2.js), which do a job more than they name a thing.
// why: what the word does. which: "Which line means this?", and the first line is right. place: "Where does the word go?", before piece number `at` (counting from 0).
MORE.jobs={
c_tii:{why:'It links a thing to its place, or to what you say about it. Before a number it means first, second, third.',
 which:[{en:'The person I met yesterday is a doctor.',lines:[['คนที่ผมเจอเมื่อวานเป็นหมอ','khon têe phǒm joe mûea-waan bpen mǒh'],['เมื่อวานผมเจอหมอคนนี้','mûea-waan phǒm joe mǒh khon née'],['คนที่ผมเจอเมื่อวานไปหาหมอ','khon têe phǒm joe mûea-waan bpai hǎa mǒh']]},
  {en:'He lives in the second house.',lines:[['เขาอยู่บ้านหลังที่สอง','káo yùu bâan lǎng têe sǒng'],['เขามีบ้านสองหลัง','káo mee bâan sǒng lǎng'],['เขาอยู่บ้านหลังนั้น','káo yùu bâan lǎng nán']]}],
 place:[{en:'The shop you recommended is closed.',th:["ร้าน","คุณแนะนำ","ปิดแล้ว"],rom:["ráan","khun náe-nam","bpìd láew"],at:1},
  {en:'This is my third time.',th:["นี่","ครั้ง","สามแล้ว"],rom:["nêe","kráng","sǎam láew"],at:2}]},
c_kohngof:{why:'It goes between a thing and its owner: the thing first, then the owner.',
 which:[{en:'This is my friend’s car.',lines:[['นี่รถของเพื่อน','nêe ród kǒhng pûean'],['นี่รถของผม','nêe ród kǒhng phǒm'],['รถคันนี้เหมือนของเพื่อน','ród kan née mǔean kǒhng pûean']]},
  {en:'Whose bag is this?',lines:[['กระเป๋าใบนี้ของใคร','grà-bpǎo bai née kǒhng krai'],['กระเป๋าใบนี้ให้ใคร','grà-bpǎo bai née hâi krai'],['ใครเอากระเป๋าใบนี้มา','krai ao grà-bpǎo bai née maa']]}],
 place:[{en:'That’s Mum’s phone.',th:["นั่น","โทรศัพท์","แม่"],rom:["nân","toh-rá-sàb","mâe"],at:2},
  {en:'The food at this place is good.',th:["อาหาร","ร้านนี้","อร่อย"],rom:["aa-hǎan","ráan née","à-ròi"],at:1}]},
c_nii:{why:'It picks out the one near you, and comes after the thing or its counting word.',
 which:[{en:'This shirt is expensive.',lines:[['เสื้อตัวนี้แพง','sûea dtua née paeng'],['เสื้อตัวนั้นแพง','sûea dtua nán paeng'],['เสื้อตัวไหนแพง','sûea dtua nǎi paeng']]},
  {en:'I’m free this week.',lines:[['อาทิตย์นี้ผมว่าง','aa-tíd née phǒm wâang'],['อาทิตย์หน้าผมว่าง','aa-tíd nâa phǒm wâang'],['อาทิตย์ที่แล้วผมว่าง','aa-tíd têe-láew phǒm wâang']]}],
 place:[{en:'This dog is very cute.',th:["หมา","ตัว","น่ารักมาก"],rom:["mǎa","dtua","nâa-rág mâag"],at:2},
  {en:'I like this song a lot.',th:["ผม","ชอบ","เพลง","มาก"],rom:["phǒm","chôhb","playng","mâag"],at:3}]},
c_nan:{why:'It picks out one further away, or one you’ve already talked about, and comes after the thing or its counting word.',
 which:[{en:'That shop is closed.',lines:[['ร้านนั้นปิดแล้ว','ráan nán bpìd láew'],['ร้านนี้ปิดแล้ว','ráan née bpìd láew'],['ร้านไหนปิดแล้ว','ráan nǎi bpìd láew']]},
  {en:'I wasn’t here that day.',lines:[['วันนั้นผมไม่อยู่','wan nán phǒm mâi yùu'],['วันนี้ผมไม่อยู่','wan-née phǒm mâi yùu'],['บางวันผมไม่อยู่','baang wan phǒm mâi yùu']]}],
 place:[{en:'That bag isn’t mine.',th:["กระเป๋า","ใบ","ไม่ใช่ของผม"],rom:["grà-bpǎo","bai","mâi châi kǒhng phǒm"],at:2},
  {en:'That film’s really good.',th:["หนัง","เรื่อง","สนุกมาก"],rom:["nǎng","rûeang","sà-nùg mâag"],at:2}]},
c_nanthat:{why:'It stands on its own at the start, to say who or what that is. It has a falling tone.',
 which:[{en:'That’s my car.',lines:[['นั่นรถผม','nân ród phǒm'],['นี่รถผม','nêe ród phǒm'],['รถผมอยู่บ้าน','ród phǒm yùu bâan']]},
  {en:'What’s that?',lines:[['นั่นอะไร','nân à-rai'],['นี่อะไร','nêe à-rai'],['อันไหน','an nǎi']]}],
 place:[{en:'That isn’t my phone.',th:["ไม่ใช่","โทรศัพท์","ของผม"],rom:["mâi châi","toh-rá-sàb","kǒhng phǒm"],at:0},
  {en:'That’s Mum’s friend.',th:["เป็น","เพื่อน","ของแม่"],rom:["bpen","pûean","kǒhng mâe"],at:0}]},
c_niihere:{why:'It stands on its own at the start, to say who or what this is. It has a falling tone.',
 which:[{en:'This is my room.',lines:[['นี่ห้องผม','nêe hôhng phǒm'],['นั่นห้องผม','nân hôhng phǒm'],['ผมมีห้อง','phǒm mee hôhng']]},
  {en:'Here’s your coffee.',lines:[['นี่กาแฟคุณ','nêe gaa-fae khun'],['กาแฟคุณอยู่ไหน','gaa-fae khun yùu nǎi'],['คุณเอากาแฟไหม','khun ao gaa-fae mái']]}],
 place:[{en:'This isn’t my bag.',th:["ไม่ใช่","กระเป๋า","ของผม"],rom:["mâi châi","grà-bpǎo","kǒhng phǒm"],at:0},
  {en:'This is my friend from work.',th:["เพื่อน","ที่ทำงาน","ผม"],rom:["pûean","têe-tam-ngaan","phǒm"],at:0}]},
c_wasay:{why:'After words like say, think and know, it leads into what was said or thought.',
 which:[{en:'He said he wasn’t coming.',lines:[['เขาบอกว่าไม่มา','káo bòhg wâa mâi maa'],['เขาไม่มาบอก','káo mâi maa bòhg'],['เขาไม่ได้บอกว่าจะมา','káo mâi dâai bòhg wâa jà maa']]},
  {en:'I think it’s expensive.',lines:[['ผมว่าแพง','phǒm wâa paeng'],['ผมว่าไม่แพง','phǒm wâa mâi paeng'],['เขาว่าแพง','káo wâa paeng']]}],
 place:[{en:'I don’t know what time the shop opens.',th:["ผมไม่รู้","ร้าน","เปิดกี่โมง"],rom:["phǒm mâi rúu","ráan","bpòed gèe mohng"],at:1},
  {en:'Mum said not to come home late.',th:["แม่","บอก","อย่ากลับดึก"],rom:["mâe","bòhg","yàa glàb dùeg"],at:2}]},
c_kue:{why:'It explains: what comes after it says who or what the first part is.',
 which:[{en:'The problem is, I haven’t got time.',lines:[['ปัญหาคือผมไม่มีเวลา','bpan-hǎa kue phǒm mâi mee way-laa'],['ผมมีเวลา ไม่มีปัญหา','phǒm mee way-laa, mâi mee bpan-hǎa'],['ผมไม่มีเวลาแก้ปัญหา','phǒm mâi mee way-laa gâe bpan-hǎa']]},
  {en:'Who is Níd?',lines:[['พี่นิดคือใคร','pêe níd kue krai'],['ใครรู้จักพี่นิด','krai rúu-jàg pêe níd'],['พี่นิดชอบใคร','pêe níd chôhb krai']]}],
 place:[{en:'What is papaya salad?',th:["ส้มตำ","อะไร"],rom:["sôm-dtam","à-rai"],at:1},
  {en:'What I like best is the sea.',th:["ที่ผม","ชอบที่สุด","ทะเล"],rom:["têe phǒm","chôhb têe-sùd","tá-lay"],at:2}]},
c_suanasfor:{why:'It turns to the next person or thing, to say how they differ from the first.',
 which:[{en:'I’ll have coffee. She’ll have tea.',lines:[['ผมเอากาแฟ ส่วนเขาเอาชา','phǒm ao gaa-fae, sùan káo ao chaa'],['ผมเอากาแฟให้เขา','phǒm ao gaa-fae hâi káo'],['ผมกับเขาเอาชา','phǒm gàb káo ao chaa']]},
  {en:'Most people like it.',lines:[['คนส่วนใหญ่ชอบ','khon sùan yài chôhb'],['บางคนชอบ','baang khon chôhb'],['ไม่มีใครชอบ','mâi mee krai chôhb']]}],
 place:[{en:'I like cats. My partner likes dogs.',th:["ผมชอบแมว","แฟน","ชอบหมา"],rom:["phǒm chôhb maew","faen","chôhb mǎa"],at:1},
  {en:'This one’s fifty. As for that one, it’s a hundred.',th:["อันนี้ห้าสิบ","อันนั้น","ร้อยหนึ่ง"],rom:["an-née hâa-sìb","an nán","rói nùeng"],at:1}]},
c_tangwhole:{why:'Before a thing it means the whole of it. Before a number it means every one of them.',
 which:[{en:'It rained all day.',lines:[['ฝนตกทั้งวัน','fǒn dtòg táng wan'],['ฝนตกทุกวัน','fǒn dtòg túg-wan'],['ฝนตกบางวัน','fǒn dtòg baang wan']]},
  {en:'All three of us are going.',lines:[['เราไปกันทั้งสามคน','rao bpai gan táng sǎam khon'],['เราไปกันแค่สามคน','rao bpai gan kâe sǎam khon'],['อีกสามคนไม่ไป','ìig sǎam khon mâi bpai']]}],
 place:[{en:'The whole family’s coming.',th:["มา","กัน","ครอบครัว"],rom:["maa","gan","krôhb-krua"],at:2},
  {en:'The baby cried all night.',th:["เด็ก","ร้องไห้","คืน"],rom:["dèg","róhng-hâi","kuen"],at:2}]},
c_dtohn:{why:'It goes in front of a time of day, or of something that happened, to say when.',
 which:[{en:'I lived in Japan as a child.',lines:[['ตอนเด็กผมอยู่ญี่ปุ่น','dtohn-dèg phǒm yùu yêe-bpùn'],['ตอนนี้ผมอยู่ญี่ปุ่น','dtohn-née phǒm yùu yêe-bpùn'],['ลูกผมอยู่ญี่ปุ่น','lûug phǒm yùu yêe-bpùn']]},
  {en:'She’ll ring in the evening.',lines:[['เขาจะโทรมาตอนเย็น','káo jà toh maa dtohn-yen'],['เขาโทรมาเมื่อเย็น','káo toh maa mûea-yen'],['เขาโทรมาทุกเย็น','káo toh maa túg yen']]}],
 place:[{en:'I don’t like going out at noon.',th:["ผมไม่ชอบ","ออกไป","เที่ยง"],rom:["phǒm mâi chôhb","òhg bpai","tîang"],at:2},
  {en:'Where did you live as a child?',th:["เด็กๆ","คุณอยู่ที่ไหน"],rom:["dèg-dèg","khun yùu têe-nǎi"],at:0}]},
c_puag:{why:'It goes in front of a word for people or things, to make them a group.',
 which:[{en:'They’ve gone home.',lines:[['พวกเขากลับบ้านแล้ว','pûag káo glàb bâan láew'],['พวกเรากลับบ้านแล้ว','pûag rao glàb bâan láew'],['เพื่อนเขากลับบ้านแล้ว','pûean káo glàb bâan láew']]},
  {en:'I don’t like films like these.',lines:[['ผมไม่ชอบหนังพวกนี้','phǒm mâi chôhb nǎng pûag née'],['ผมไม่ชอบหนังเรื่องนี้','phǒm mâi chôhb nǎng rûeang née'],['ผมชอบหนังพวกนี้','phǒm chôhb nǎng pûag née']]}],
 place:[{en:'Where are you all going?',th:["คุณ","จะไป","ไหนกัน"],rom:["khun","jà bpai","nǎi gan"],at:0},
  {en:'Put those things over there.',th:["วาง","ของ","นั้น","ไว้ตรงโน้น"],rom:["waang","kǒhng","nán","wái dtrong nóhn"],at:2}]},
c_tangtii:{why:'It joins two facts that don’t seem to fit together, like “even though”.',
 which:[{en:'He went out even though he was ill.',lines:[['เขาออกไปทั้งที่ป่วย','káo òhg bpai táng-têe bpùay'],['เขาออกไปเพราะป่วย','káo òhg bpai próh bpùay'],['เขาป่วยเลยไม่ออกไป','káo bpùay loei mâi òhg bpai']]},
  {en:'I’m still hungry even though I’ve eaten.',lines:[['ยังหิวทั้งที่กินแล้ว','yang hǐu táng-têe gin láew'],['ไม่หิวเพราะกินแล้ว','mâi hǐu próh gin láew'],['หิวแต่ยังไม่ได้กิน','hǐu dtàe yang mâi dâai gin']]}],
 place:[{en:'It’s still hot even though it’s raining.',th:["ยังร้อน","ฝนตก"],rom:["yang róhn","fǒn dtòg"],at:1},
  {en:'She bought it even though it was expensive.',th:["เขา","ซื้อ","แพง"],rom:["káo","súe","paeng"],at:2}]},
c_peua:{why:'It goes in front of something that might happen, or someone you’re getting extra for.',
 which:[{en:'Take an umbrella in case it rains.',lines:[['เอาร่มไป เผื่อฝนตก','ao rôm bpai, pùea fǒn dtòg'],['ฝนตก เลยเอาร่มไป','fǒn dtòg, loei ao rôm bpai'],['ฝนไม่ตก ไม่ต้องเอาร่มไป','fǒn mâi dtòg, mâi dtông ao rôm bpai']]},
  {en:'I bought some for Mum as well.',lines:[['ผมซื้อเผื่อแม่ด้วย','phǒm súe pùea mâe dûay'],['ผมไปซื้อกับแม่','phǒm bpai súe gàb mâe'],['แม่ซื้อให้ผม','mâe súe hâi phǒm']]}],
 place:[{en:'Take something to put on in case it’s cold.',th:["เอา","เสื้อ","ไป","หนาว"],rom:["ao","sûea","bpai","nǎao"],at:3},
  {en:'Leave a bit early in case of traffic.',th:["ออกเร็วหน่อย","รถติด"],rom:["òhg reo nòi","ród-dtìd"],at:1}]},
c_ja:{why:'It goes right in front of an action that’s planned or about to happen.',
 which:[{en:'I’m going to buy a car.',lines:[['ผมจะซื้อรถ','phǒm jà súe ród'],['ผมซื้อรถแล้ว','phǒm súe ród láew'],['ผมเคยซื้อรถ','phǒm koei súe ród']]},
  {en:'It’s about to rain.',lines:[['ฝนจะตกแล้ว','fǒn jà dtòg láew'],['ฝนตกแล้ว','fǒn dtòg láew'],['ฝนหยุดตกแล้ว','fǒn yùd dtòg láew']]}],
 place:[{en:'I’ll come back tomorrow.',th:["ผม","กลับมา","พรุ่งนี้"],rom:["phǒm","glàb maa","prûng-née"],at:1},
  {en:'What are you going to eat?',th:["คุณ","กิน","อะไร"],rom:["khun","gin","à-rai"],at:1}]},
c_dai:{why:'After an action it means can. In front of one it means got to, and with mâi it means didn’t.',
 which:[{en:'I can’t go.',lines:[['ผมไปไม่ได้','phǒm bpai mâi dâai'],['ผมไม่ได้ไป','phǒm mâi dâai bpai'],['ผมได้ไปแล้ว','phǒm dâai bpai láew']]},
  {en:'I didn’t buy it.',lines:[['ผมไม่ได้ซื้อ','phǒm mâi dâai súe'],['ผมซื้อไม่ได้','phǒm súe mâi dâai'],['ผมไม่ต้องซื้อ','phǒm mâi dtông súe']]}],
 place:[{en:'I can’t read it.',th:["ผม","อ่าน","ไม่"],rom:["phǒm","àan","mâi"],at:3},
  {en:'Are pets allowed here?',th:["ที่นี่","เลี้ยงสัตว์","ไหม"],rom:["têe-nêe","líang sàd","mái"],at:2}]},
c_gan:{why:'It follows an action that people do together, or to each other.',
 which:[{en:'They know each other.',lines:[['เขารู้จักกัน','káo rúu-jàg gan'],['เขารู้จักผม','káo rúu-jàg phǒm'],['เขาไม่รู้จักใคร','káo mâi rúu-jàg krai']]},
  {en:'Let’s go and eat.',lines:[['ไปกินข้าวกัน','bpai gin kâaw gan'],['ไปกินข้าวแล้ว','bpai gin kâaw láew'],['ไปกินข้าวมา','bpai gin kâaw maa']]}],
 place:[{en:'We haven’t met for ages.',th:["เรา","ไม่ได้เจอ","นานแล้ว"],rom:["rao","mâi dâai joe","naan láew"],at:2},
  {en:'These two aren’t alike at all.',th:["สองอันนี้","ไม่","เหมือน","เลย"],rom:["sǒng an née","mâi","mǔean","loei"],at:3}]},
c_donehappen:{why:'It goes in front of an action that was done to someone, usually something unwelcome.',
 which:[{en:'He was bitten by a dog.',lines:[['เขาโดนหมากัด','káo dohn mǎa gàd'],['เขากัดหมา','káo gàd mǎa'],['หมาเขากัดคน','mǎa káo gàd khon']]},
  {en:'I got told off.',lines:[['ผมโดนดุ','phǒm dohn dù'],['ผมดุเขา','phǒm dù káo'],['ผมไม่ดุ','phǒm mâi dù']]}],
 place:[{en:'My phone’s been stolen.',th:["โทรศัพท์","ขโมย","ไปแล้ว"],rom:["toh-rá-sàb","kà-moi","bpai láew"],at:1},
  {en:'My car got hit.',th:["รถ","ผม","ชน"],rom:["ród","phǒm","chon"],at:2}]},
c_ayng:{why:'After an action it means by yourself. After an amount it means that’s all.',
 which:[{en:'I made it myself.',lines:[['ผมทำเอง','phǒm tam ayng'],['แม่ทำให้ผม','mâe tam-hâi phǒm'],['ผมทำให้แม่','phǒm tam-hâi mâe']]},
  {en:'It’s only ten baht.',lines:[['สิบบาทเอง','sìb bàad ayng'],['อีกสิบบาท','ìig sìb bàad'],['เกินสิบบาท','goen sìb bàad']]}],
 place:[{en:'Is this home-made, or did you buy it?',th:["อันนี้","ทำ","หรือซื้อ"],rom:["an-née","tam","rǔe súe"],at:2},
  {en:'I only waited five minutes.',th:["ผมรอ","ห้านาที"],rom:["phǒm roh","hâa naa-tee"],at:2}]},
c_duay:{why:'At the end it means too. In a request it adds “while you’re at it”.',
 which:[{en:'I want to go too.',lines:[['ผมอยากไปด้วย','phǒm yàag bpai dûay'],['ผมอยากไปเอง','phǒm yàag bpai ayng'],['ผมไม่อยากไป','phǒm mâi yàag bpai']]},
  {en:'Close the door, would you?',lines:[['ปิดประตูด้วยนะ','bpìd bprà-dtuu dûay ná'],['ปิดประตูแล้วนะ','bpìd bprà-dtuu láew ná'],['อย่าปิดประตูนะ','yàa bpìd bprà-dtuu ná']]}],
 place:[{en:'May I join you?',th:["ขอ","นั่ง","ได้ไหมครับ"],rom:["kǒh","nâng","dâai mái khráb"],at:2},
  {en:'Take an umbrella as well.',th:["เอา","ร่ม","ไป"],rom:["ao","rôm","bpai"],at:3}]},
c_laewalready:{why:'It comes after an action or a describing word, to say things have changed: it’s done, or it’s so now.',
 which:[{en:'I’ve eaten.',lines:[['ผมกินแล้ว','phǒm gin láew'],['ผมจะกิน','phǒm jà gin'],['ผมยังไม่ได้กิน','phǒm yang mâi dâai gin']]},
  {en:'It’s dark now.',lines:[['มืดแล้ว','mûed láew'],['ยังไม่มืด','yang mâi mûed'],['ใกล้จะมืด','glâi jà mûed']]}],
 place:[{en:'The bus has left.',th:["รถ","ออก","ครับ"],rom:["ród","òhg","khráb"],at:2},
  {en:'I’m not hungry any more.',th:["ผม","ไม่","หิว"],rom:["phǒm","mâi","hǐu"],at:3}]},
c_naaworth:{why:'It goes in front of an action, to say something makes you want to do it.',
 which:[{en:'That looks tasty.',lines:[['อันนั้นน่ากิน','an nán nâa gin'],['อันนั้นกินไม่ได้','an nán gin mâi dâai'],['อันนั้นกินหมดแล้ว','an nán gin mòd láew']]},
  {en:'This film looks worth watching.',lines:[['หนังเรื่องนี้น่าดู','nǎng rûeang née nâa duu'],['หนังเรื่องนี้ดูแล้ว','nǎng rûeang née duu láew'],['หนังเรื่องนี้ดูยาก','nǎng rûeang née duu yâag']]}],
 place:[{en:'This town’s a lovely place to live.',th:["เมืองนี้","อยู่","มาก"],rom:["mueang née","yùu","mâag"],at:1},
  {en:'It’s well worth visiting.',th:["ที่นั่น","ไป","มาก"],rom:["têe-nân","bpai","mâag"],at:1}]},
c_ying:{why:'It comes twice, in front of two things that grow together.',
 which:[{en:'The more you practise, the better you get.',lines:[['ยิ่งฝึกยิ่งเก่ง','yîng fùeg yîng gèng'],['ไม่ฝึกก็เก่ง','mâi fùeg gôh gèng'],['ฝึกแล้วไม่เก่ง','fùeg láew mâi gèng']]},
  {en:'The spicier the better.',lines:[['ยิ่งเผ็ดยิ่งดี','yîng pèd yîng dee'],['เผ็ดไปไม่ดี','pèd bpai mâi dee'],['ไม่เผ็ดก็ดี','mâi pèd gôh dee']]}],
 place:[{en:'The later you go, the cheaper it is.',th:["ยิ่งดึก","ถูก"],rom:["yîng dùeg","tùug"],at:1},
  {en:'The faster he talks, the more confused I get.',th:["เขายิ่งพูดเร็ว","ผม","งง"],rom:["káo yîng pûud reo","phǒm","ngong"],at:2}]},
c_maedtae:{why:'It goes in front of the one you’d least expect.',
 which:[{en:'Even children can eat it.',lines:[['แม้แต่เด็กก็กินได้','máe-dtàe dèg gôh gin dâai'],['เด็กเท่านั้นที่กินได้','dèg tâo-nán têe gin dâai'],['เด็กกินไม่ได้','dèg gin mâi dâai']]},
  {en:'I haven’t got a single baht.',lines:[['ผมไม่มีแม้แต่บาทเดียว','phǒm mâi mee máe-dtàe bàad diaw'],['ผมมีบาทเดียว','phǒm mee bàad diaw'],['ผมขาดบาทเดียว','phǒm kàad bàad diaw']]}],
 place:[{en:'Even Mum doesn’t know.',th:["แม่","ก็","ไม่รู้"],rom:["mâe","gôh","mâi rúu"],at:0},
  {en:'Nobody came, not even one person.',th:["ไม่มีใครมา","คนเดียว"],rom:["mâi mee krai maa","khon-diaw"],at:1}]},
c_yaang:{why:'It counts kinds of thing, such as the dishes in a meal, so the number goes in front of it.',
 which:[{en:'I like everything.',lines:[['ผมชอบทุกอย่าง','phǒm chôhb túg yàang'],['ผมชอบทุกคน','phǒm chôhb túg khon'],['ผมชอบบางอย่าง','phǒm chôhb baang yàang']]},
  {en:'Do it like this.',lines:[['ทำอย่างนี้','tam yàang-née'],['ทำอันนี้','tam an-née'],['ทำวันนี้','tam wan-née']]}],
 place:[{en:'Let’s order three dishes.',th:["สั่ง","กับข้าว","สาม","นะ"],rom:["sàng","gàb-kâaw","sǎam","ná"],at:3},
  {en:'He can do everything himself.',th:["เขา","ทำ","ทุก","เองได้"],rom:["káo","tam","túg","ayng dâai"],at:3}]},
c_an:{why:'It counts small things, and stands for the thing itself when you don’t name it.',
 which:[{en:'This one’s mine.',lines:[['อันนี้ของผม','an-née kǒhng phǒm'],['อันนั้นของผม','an nán kǒhng phǒm'],['อันนี้ของใคร','an-née kǒhng krai']]},
  {en:'How much are they each?',lines:[['อันละเท่าไหร่','an lá tâo-rài'],['วันละเท่าไหร่','wan lá tâo-rài'],['คนละเท่าไหร่','khon lá tâo-rài']]}],
 place:[{en:'I’ll take two.',th:["เอา","สอง","ครับ"],rom:["ao","sǒng","khráb"],at:2},
  {en:'Which one’s better?',th:["ไหน","ดี","กว่า"],rom:["nǎi","dee","gwàa"],at:0}]},
c_sag:{why:'It goes in front of a number, to make it sound small or not too exact.',
 which:[{en:'Wait for about five minutes.',lines:[['รอสักห้านาที','roh sàg hâa naa-tee'],['รอมาห้านาทีแล้ว','roh maa hâa naa-tee láew'],['รออีกห้านาที','roh ìig hâa naa-tee']]},
  {en:'I’d like to go just once.',lines:[['อยากไปสักครั้ง','yàag bpai sàg kráng'],['เคยไปครั้งเดียว','koei bpai kráng diaw'],['ไปทุกครั้ง','bpai túg kráng']]}],
 place:[{en:'Give me two days or so.',th:["ขอเวลา","สองวัน","นะ"],rom:["kǒh way-laa","sǒng wan","ná"],at:1},
  {en:'I didn’t see a single person.',th:["ไม่เห็น","ใคร","คน"],rom:["mâi hěn","krai","khon"],at:2}]},
c_laper:{why:'It goes between the counting word and the price or amount, and means for each one.',
 which:[{en:'Take it twice a day.',lines:[['กินวันละสองครั้ง','gin wan lá sǒng kráng'],['กินครั้งละสองเม็ด','gin kráng lá sǒng méd'],['กินมาสองวันแล้ว','gin maa sǒng wan láew']]},
  {en:'They’re twenty baht each.',lines:[['อันละยี่สิบบาท','an lá yêe-sìb bàad'],['อันนี้ยี่สิบบาท','an-née yêe-sìb bàad'],['มียี่สิบอัน','mee yêe-sìb an']]}],
 place:[{en:'It’s a hundred baht per person.',th:["คน","ร้อยบาท"],rom:["khon","rói bàad"],at:1},
  {en:'How much is it a month?',th:["เดือน","เท่าไหร่"],rom:["duean","tâo-rài"],at:1}]},
c_teelaone:{why:'It goes in front of a number or a counting word, and means that many at a time.',
 which:[{en:'Go in one at a time.',lines:[['เข้าทีละคน','kâo tee-lá khon'],['เข้าได้คนเดียว','kâo dâai khon-diaw'],['เข้าทุกคนเลย','kâo túg khon loei']]},
  {en:'Carry two boxes at a time.',lines:[['ยกทีละสองกล่อง','yóg tee-lá sǒng glòhng'],['ยกอีกสองกล่อง','yóg ìig sǒng glòhng'],['ยกแค่สองกล่อง','yóg kâe sǒng glòhng']]}],
 place:[{en:'Ask one question at a time.',th:["ถาม","ข้อ","นะ"],rom:["tǎam","kôh","ná"],at:1},
  {en:'Eat it one mouthful at a time.',th:["กิน","คำ","นะ"],rom:["gin","kam","ná"],at:1}]},
c_taonan:{why:'It comes at the end, after the thing that’s the limit. Kâe, which also means only, goes in front.',
 which:[{en:'Cash only.',lines:[['เงินสดเท่านั้น','ngoen-sòd tâo-nán'],['เงินสดก็ได้','ngoen-sòd gôh-dâai'],['ไม่มีเงินสด','mâi mee ngoen-sòd']]},
  {en:'There are only ten tickets left.',lines:[['เหลือตั๋วสิบใบเท่านั้น','lǔea dtǔa sìb bai tâo-nán'],['ขายตั๋วไปสิบใบแล้ว','kǎai dtǔa bpai sìb bai láew'],['ไม่เหลือตั๋วสักใบ','mâi lǔea dtǔa sàg bai']]}],
 place:[{en:'We’re only open on Saturdays.',th:["เปิด","วันเสาร์"],rom:["bpòed","wan-sǎo"],at:2},
  {en:'Only two people came.',th:["มี","คนมา","สองคน"],rom:["mee","khon maa","sǒng khon"],at:3}]},
c_maiask:{why:'It comes at the end, and turns a sentence into a yes-or-no question.',
 which:[{en:'Are you hungry?',lines:[['หิวไหม','hǐu mái'],['หิวมาก','hǐu mâag'],['ไม่หิว','mâi hǐu']]},
  {en:'Do you have iced tea?',lines:[['มีชาเย็นไหม','mee chaa-yen mái'],['มีชาเย็นครับ','mee chaa-yen khráb'],['ไม่มีชาเย็น','mâi mee chaa-yen']]}],
 place:[{en:'Can you drive?',th:["คุณ","ขับรถ","เป็น"],rom:["khun","kàb-ród","bpen"],at:3},
  {en:'Is the market far away?',th:["ตลาด","อยู่","ไกล"],rom:["dtà-làad","yùu","glai"],at:3}]},
c_bplaoornot:{why:'After rǔe it asks “or not?”. After a thing it means empty, or with nothing added.',
 which:[{en:'Is he Thai, or not?',lines:[['เขาเป็นคนไทยหรือเปล่า','káo bpen khon tai rǔe bplào'],['เขาไม่ใช่คนไทย','káo mâi châi khon tai'],['เขาเป็นคนไทยหรือลาว','káo bpen khon tai rǔe laao']]},
  {en:'Just plain water, please.',lines:[['ขอน้ำเปล่าครับ','kǒh nám-bplào khráb'],['ขอน้ำแข็งครับ','kǒh nám-kǎeng khráb'],['ขอน้ำร้อนครับ','kǒh náam róhn khráb']]}],
 place:[{en:'Is he coming or not?',th:["เขา","จะมา","หรือ"],rom:["káo","jà maa","rǔe"],at:3},
  {en:'There’s an empty bottle on the table.',th:["มี","ขวด","อยู่บนโต๊ะ"],rom:["mee","kùad","yùu bon dtó"],at:2}]},
c_baang:{why:'After a question it shows you expect more than one answer. After an action it means some, or now and then.',
 which:[{en:'What have you bought?',lines:[['ซื้ออะไรมาบ้าง','súe à-rai maa bâang'],['ไม่ได้ซื้ออะไรมา','mâi dâai súe à-rai maa'],['จะซื้ออะไรอีก','jà súe à-rai ìig']]},
  {en:'Let me have a go too.',lines:[['ให้ผมลองบ้าง','hâi phǒm lohng bâang'],['ให้ผมลองก่อน','hâi phǒm lohng gòhn'],['ผมไม่อยากลอง','phǒm mâi yàag lohng']]}],
 place:[{en:'What’s in the fridge?',th:["ในตู้เย็น","มี","อะไร"],rom:["nai dtûu-yen","mee","à-rai"],at:3},
  {en:'Do get some rest.',th:["พักผ่อน","เถอะนะ"],rom:["pág-pòhn","tòe ná"],at:1}]},
c_na:{why:'It comes near the end, just before khráb, and makes a line gentler. After a question it asks someone to repeat.',
 which:[{en:'See you tomorrow, OK?',lines:[['เจอกันพรุ่งนี้นะ','joe gan prûng-née ná'],['เจอกันพรุ่งนี้ไหม','joe gan prûng-née mái'],['เจอกันเมื่อวาน','joe gan mûea-waan']]},
  {en:'What was the name again?',lines:[['ชื่ออะไรนะ','chûe à-rai ná'],['ชื่ออะไรก็ได้','chûe à-rai gôh-dâai'],['ไม่รู้ชื่ออะไร','mâi rúu chûe à-rai']]}],
 place:[{en:'Drive carefully, won’t you?',th:["ขับรถ","ดีๆ","ครับ"],rom:["kàb-ród","dee-dee","khráb"],at:2},
  {en:'Wait for me a moment, OK?',th:["รอ","ผม","ก่อน","ครับ"],rom:["roh","phǒm","gòhn","khráb"],at:3}]},
c_lawhatabout:{why:'It comes at the end, and turns the question to someone or something else.',
 which:[{en:'And you?',lines:[['แล้วคุณล่ะ','láew khun lâ'],['แล้วแต่คุณ','láew-dtàe khun'],['ถึงคุณแล้ว','tǔeng khun láew']]},
  {en:'What about tomorrow?',lines:[['แล้วพรุ่งนี้ล่ะ','láew prûng-née lâ'],['พรุ่งนี้ก็ได้','prûng-née gôh-dâai'],['ไม่ใช่พรุ่งนี้','mâi châi prûng-née']]}],
 place:[{en:'I’m having tea. What about you?',th:["ผมเอาชา","แล้ว","คุณ"],rom:["phǒm ao chaa","láew","khun"],at:3},
  {en:'And what about that one?',th:["แล้ว","อันนั้น","ครับ"],rom:["láew","an nán","khráb"],at:2}]},
c_si:{why:'It comes at the end, to urge someone on, or to say “of course”.',
 which:[{en:'Go on, try it.',lines:[['ลองสิ','lohng sì'],['ลองแล้ว','lohng láew'],['ไม่ลอง','mâi lohng']]},
  {en:'Of course I’m going.',lines:[['ไปสิ','bpai sì'],['ไปไหม','bpai mái'],['ไม่ไปหรอก','mâi bpai ròhg']]}],
 place:[{en:'Go on, ask him.',th:["ถาม","เขา"],rom:["tǎam","káo"],at:2},
  {en:'Go on, open the door.',th:["เปิด","ประตู"],rom:["bpòed","bprà-dtuu"],at:2}]},
c_toelets:{why:'It comes at the end, to say “let’s” or to coax someone gently.',
 which:[{en:'Let’s go home.',lines:[['กลับบ้านกันเถอะ','glàb bâan gan tòe'],['กลับบ้านกันแล้ว','glàb bâan gan láew'],['เพิ่งกลับบ้านกัน','pôeng glàb bâan gan']]},
  {en:'Do have a rest.',lines:[['พักเถอะ','pág tòe'],['พักแล้ว','pág láew'],['ไม่ได้พัก','mâi dâai pág']]}],
 place:[{en:'Let’s go.',th:["เรา","ไป","กัน"],rom:["rao","bpai","gan"],at:3},
  {en:'Believe me.',th:["เชื่อ","ผม"],rom:["chûea","phǒm"],at:2}]},
c_jangso:{why:'It comes at the end, after a describing word, to say how strongly you feel it.',
 which:[{en:'It’s so hot.',lines:[['ร้อนจัง','róhn jang'],['ร้อนไหม','róhn mái'],['ไม่ร้อนเลย','mâi róhn loei']]},
  {en:'I’m so hungry.',lines:[['หิวจัง','hǐu jang'],['หิวไหม','hǐu mái'],['ไม่ค่อยหิว','mâi kôi hǐu']]}],
 place:[{en:'Your house is so pretty.',th:["บ้าน","คุณ","สวย"],rom:["bâan","khun","sǔay"],at:3},
  {en:'Why are you so late?',th:["ทำไม","มาสาย"],rom:["tam-mai","maa sǎai"],at:2}]},
c_gohdai:{why:'It comes at the end, to say something will do, or that either choice is fine.',
 which:[{en:'Anywhere’s fine.',lines:[['ที่ไหนก็ได้','têe-nǎi gôh-dâai'],['ที่ไหนก็ไม่ไป','têe-nǎi gôh mâi bpai'],['ไปที่ไหนได้บ้าง','bpai têe-nǎi dâai bâang']]},
  {en:'It’s fine to pay later.',lines:[['จ่ายทีหลังก็ได้','jàai tee-lǎng gôh-dâai'],['จ่ายไปแล้ว','jàai bpai láew'],['ต้องจ่ายก่อน','dtông jàai gòhn']]}],
 place:[{en:'Any day’s fine.',th:["วันไหน","ครับ"],rom:["wan nǎi","khráb"],at:1},
  {en:'We could walk, if you like.',th:["เดิน","ไป"],rom:["doen","bpai"],at:2}]},
c_mang:{why:'It comes at the end, to show you’re only guessing.',
 which:[{en:'He’s asleep, I suppose.',lines:[['เขาหลับแล้วมั้ง','káo làb láew máng'],['เขายังไม่หลับ','káo yang mâi làb'],['เขาหลับหรือยัง','káo làb rǔe yang']]},
  {en:'It’s about a hundred, I’d guess.',lines:[['ร้อยหนึ่งมั้ง','rói nùeng máng'],['ร้อยหนึ่งเอง','rói nùeng ayng'],['เกินร้อยแล้ว','goen rói láew']]}],
 place:[{en:'The shop’s closed, I suppose.',th:["ร้าน","ปิด","แล้ว"],rom:["ráan","bpìd","láew"],at:3},
  {en:'She’s away on a trip, I’d guess.',th:["เขา","ไปเที่ยว"],rom:["káo","bpai tîaw"],at:2}]}};
// CONTENT ONLY. Say-it-first lessons: the player is asked for a line, has time to say it, then hears it.
// One row per line: [what the player is asked to do, L(Thai, romanised, meaning), 1 if it comes back in later lessons]
// Lines grow from short whole sentences to longer ones made of the same pieces. The player says all of them, so they are written with phǒm and khráb.
// After changing, adding or moving a row, run:  python3 tools/lesson-audio.py plan
MORE.lessons=[
{t:'Running late',s:'Say how late you’ll be, and why',l:[
['Tell her you’ll be late today',L('วันนี้ไปสายนะ','wan-née bpai-sǎai ná','I’ll be late today')],
['Tell her politely you’ll be a little late today',L('วันนี้ไปสายหน่อยนะครับ','wan-née bpai-sǎai nòi ná khráb','I’ll be a little late today')],
['Say the traffic is really bad',L('รถติดมากเลย','ród-dtìd mâag loei','The traffic is really bad')],
['Tell her you’ll be a little late today, and that the traffic is really bad',L('วันนี้ไปสายหน่อยนะครับ รถติดมากเลย','wan-née bpai-sǎai nòi ná khráb. ród-dtìd mâag loei','I’ll be a little late today. The traffic is really bad'),1],
['Say you’ve only just left home',L('เพิ่งออกจากบ้านเอง','pôeng òhg jàag bâan ayng','I’ve only just left home')],
['Say you’re hurrying there now',L('กำลังรีบไปครับ','gam-lang rêeb bpai khráb','I’m hurrying there now')],
['Say you’re hurrying, and you’ll be there in ten minutes',L('กำลังรีบไปครับ อีกสิบนาทีถึง','gam-lang rêeb bpai khráb. ìig sìb naa-tee tǔeng','I’m hurrying there now. I’ll arrive in ten minutes'),1],
['Tell her there’s no need to wait',L('ไม่ต้องรอนะครับ','mâi dtông roh ná khráb','No need to wait')],
['Tell her to go ahead and order',L('สั่งก่อนได้เลยครับ','sàng gòhn dâai loei khráb','Go ahead and order')],
['Tell her not to wait, and to go ahead and order',L('ไม่ต้องรอนะครับ สั่งก่อนได้เลย','mâi dtông roh ná khráb. sàng gòhn dâai loei','No need to wait. Go ahead and order')],
['Say you’re nearly there',L('ใกล้ถึงแล้วครับ','glâi tǔeng láew khráb','I’m nearly there')],
['You’ve arrived. Say sorry for keeping her waiting',L('ขอโทษที่ให้รอนะครับ','kǒh-tôhd têe hâi roh ná khráb','Sorry to keep you waiting')]]},
{t:'Asking a favour',s:'Ask nicely, and say there’s no hurry',l:[
['Ask if he can help you',L('ช่วยหน่อยได้ไหม','chûay nòi dâai mái?','Can you help me?')],
['Ask if he can take a look for you',L('ช่วยดูให้หน่อยได้ไหม','chûay duu hâi nòi dâai mái?','Can you take a look for me?')],
['Ask politely if he can take in a delivery for you',L('ช่วยรับของให้หน่อยได้ไหมครับ','chûay ráb kǒhng hâi nòi dâai mái khráb?','Could you take in a delivery for me?'),1],
['Tell him there’s no hurry',L('ไม่รีบนะ','mâi rêeb ná','There’s no hurry')],
['Tell him he can do it whenever he’s free',L('ว่างเมื่อไหร่ค่อยทำก็ได้','wâang mûea-rài kôi tam gôh dâai','You can do it whenever you’re free')],
['Tell him there’s no hurry, he can do it whenever he’s free',L('ไม่รีบนะ ว่างเมื่อไหร่ค่อยทำก็ได้','mâi rêeb ná. wâang mûea-rài kôi tam gôh dâai','There’s no hurry. You can do it whenever you’re free')],
['Ask to borrow an umbrella',L('ขอยืมร่มหน่อยได้ไหม','kǒh yuem rôm nòi dâai mái?','Can I borrow an umbrella?')],
['Say you’ll bring it back soon',L('เดี๋ยวเอามาคืนนะ','dǐaw ao maa kuen ná','I’ll bring it back soon')],
['Ask to borrow an umbrella, and say you’ll bring it back soon',L('ขอยืมร่มหน่อยได้ไหม เดี๋ยวเอามาคืน','kǒh yuem rôm nòi dâai mái? dǐaw ao maa kuen','Can I borrow an umbrella? I’ll bring it back soon'),1],
['Ask her to buy some water for you while she’s out',L('ฝากซื้อน้ำหน่อยนะ','fàag súe náam nòi ná','Could you pick up some water for me?')],
['Say: if you’re going out, could you pick up some water for me?',L('ถ้าออกไปข้างนอก ฝากซื้อน้ำหน่อยนะ','tâa òhg bpai kâang-nôhg, fàag súe náam nòi ná','If you’re going out, could you pick up some water for me?')],
['Thank him ahead for his trouble',L('รบกวนด้วยนะครับ','rób-guan dûay ná khráb','Sorry to trouble you, and thank you')]]},
{t:'Saying no politely',s:'Turn something down without a flat no',l:[
['You’re offered food. Politely say no, you’re all right',L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','No thank you, I’m all right')],
['Say no thank you, you’re full now',L('ไม่เป็นไรครับ อิ่มแล้ว','mâi-bpen-rai khráb. ìm láew','No thank you. I’m full')],
['Say no thank you, you’ve just eaten',L('ไม่เป็นไรครับ เพิ่งกินมา','mâi-bpen-rai khráb. pôeng gin maa','No thank you. I’ve just eaten')],
['Say you’re not very free at the moment',L('ช่วงนี้ไม่ค่อยว่างเลย','chûang-née mâi kôi wâang loei','I’m not very free at the moment')],
['Say you’d like to go, but you’re not very free at the moment',L('อยากไปนะ แต่ช่วงนี้ไม่ค่อยว่างเลย','yàag bpai ná, dtàe chûang-née mâi kôi wâang loei','I’d like to go, but I’m not very free at the moment'),1],
['Say you probably can’t go',L('คงไปไม่ได้ครับ','kong bpai mâi dâai khráb','I probably can’t go')],
['Say you probably can’t go on Saturday',L('วันเสาร์คงไปไม่ได้ครับ','wan-sǎo kong bpai mâi dâai khráb','I probably can’t go on Saturday')],
['Say what a pity, you probably can’t go on Saturday',L('เสียดายจัง วันเสาร์คงไปไม่ได้ครับ','sǐa-daai jang. wan-sǎo kong bpai mâi dâai khráb','What a pity. I probably can’t go on Saturday')],
['Say: let’s leave it for next time',L('ไว้คราวหน้านะ','wái kraao nâa ná','Next time, then')],
['Say you’d like to think about it first',L('ขอคิดดูก่อนนะครับ','kǒh kíd duu gòhn ná khráb','Let me think about it first')],
['Say you’d like to think about it first, and then you’ll tell him',L('ขอคิดดูก่อนนะครับ แล้วจะบอก','kǒh kíd duu gòhn ná khráb. láew jà bòhg','Let me think about it first. Then I’ll tell you'),1],
['Thank her for the invitation',L('ขอบคุณที่ชวนนะครับ','kòhb-khun têe chuan ná khráb','Thank you for inviting me')]]},
{t:'A problem at home',s:'Tell the building office what’s wrong',l:[
['Say the air conditioner is broken',L('แอร์เสียครับ','ae sǐa khráb','The air conditioner is broken')],
['Say the air conditioner isn’t cold at all',L('แอร์ไม่เย็นเลย','ae mâi yen loei','The air conditioner isn’t cold at all')],
['Say the air conditioner comes on, but isn’t cold at all',L('แอร์เปิดได้ แต่ไม่เย็นเลย','ae bpòed dâai, dtàe mâi yen loei','The air conditioner comes on, but it isn’t cold at all'),1],
['Say there’s a water leak in the bathroom',L('น้ำรั่วในห้องน้ำครับ','náam rûa nai hôhng-náam khráb','There’s a water leak in the bathroom')],
['Say the bathroom has been leaking since last night',L('น้ำรั่วในห้องน้ำตั้งแต่เมื่อคืน','náam rûa nai hôhng-náam dtâng-dtàe mûea-kuen','The bathroom has been leaking since last night')],
['Say there’s a strange smell',L('มีกลิ่นแปลกๆ','mee glìn bplàeg-bplàeg','There’s a strange smell')],
['Say there’s a strange smell in the kitchen',L('ในครัวมีกลิ่นแปลกๆ','nai krua mee glìn bplàeg-bplàeg','There’s a strange smell in the kitchen')],
['Say it’s still the same',L('ยังเหมือนเดิมครับ','yang mǔean doem khráb','It’s still the same')],
['Say you’ve tried, but it’s still the same',L('ลองแล้ว แต่ยังเหมือนเดิมครับ','lohng láew, dtàe yang mǔean doem khráb','I’ve tried, but it’s still the same')],
['Ask if they can send a repairman to have a look',L('ส่งช่างมาดูหน่อยได้ไหมครับ','sòng châang maa duu nòi dâai mái khráb?','Could you send a repairman to have a look?')],
['Ask if they can send a repairman to have a look tomorrow',L('พรุ่งนี้ส่งช่างมาดูหน่อยได้ไหมครับ','prûng-née sòng châang maa duu nòi dâai mái khráb?','Could you send a repairman to have a look tomorrow?'),1],
['Ask what time the repairman is coming',L('ช่างจะมากี่โมงครับ','châang jà maa gèe mohng khráb?','What time is the repairman coming?')]]},
{t:'Making a plan',s:'Agree when, where and what if it rains',l:[
['Ask if she’s free this Saturday',L('เสาร์นี้ว่างไหม','sǎo née wâang mái?','Are you free this Saturday?')],
['Ask if she’s free this Saturday, and suggest going to eat together',L('เสาร์นี้ว่างไหม ไปกินข้าวกัน','sǎo née wâang mái? bpai gin kâaw gan','Are you free this Saturday? Let’s go and eat'),1],
['Ask what time would be good to meet',L('เจอกันกี่โมงดี','joe gan gèe mohng dee?','What time shall we meet?')],
['Ask where would be good to meet',L('เจอกันที่ไหนดี','joe gan têe-nǎi dee?','Where shall we meet?')],
['Say: let’s meet in front of the station',L('เจอกันหน้าสถานีนะ','joe gan nâa sà-tǎa-nee ná','Let’s meet in front of the station')],
['Say: let’s meet in front of the station at six in the evening',L('เจอกันหน้าสถานีตอนหกโมงเย็นนะ','joe gan nâa sà-tǎa-nee dtohn hòg mohng yen ná','Let’s meet in front of the station at six in the evening'),1],
['Say you’ll book a table',L('เดี๋ยวจองโต๊ะให้นะ','dǐaw johng dtó hâi ná','I’ll book a table for us')],
['Say you’ll book a table, and ask how many are going',L('เดี๋ยวจองโต๊ะให้ ไปกันกี่คน','dǐaw johng dtó hâi. bpai gan gèe khon?','I’ll book a table for us. How many of us are going?')],
['Say you can always change the place',L('ค่อยเปลี่ยนที่ก็ได้','kôi bplìan têe gôh dâai','We can always change the place')],
['Say: if it rains, we can always change the place',L('ถ้าฝนตก ค่อยเปลี่ยนที่ก็ได้','tâa fǒn dtòg, kôi bplìan têe gôh dâai','If it rains, we can always change the place')],
['Say: that’s agreed, then',L('ตกลงตามนี้นะ','dtòg-long dtaam née ná','That’s agreed, then')],
['Say: that’s agreed, then, see you',L('ตกลงตามนี้นะ แล้วเจอกัน','dtòg-long dtaam née ná. láew joe gan','That’s agreed, then. See you')]]},
{t:'Small talk with neighbours',s:'A friendly minute by the lift',l:[
['Greet your neighbour by asking where he’s been',L('ไปไหนมาครับ','bpai nǎi maa khráb?','Where have you been? (a friendly hello)')],
['Say you’ve been for a walk',L('ไปเดินเล่นมาครับ','bpai doen lên maa khráb','I’ve been for a walk')],
['Say you’ve been for a walk around here',L('ไปเดินเล่นแถวนี้มาครับ','bpai doen lên tǎew-née maa khráb','I’ve been for a walk around here')],
['Say it’s really hot today',L('วันนี้ร้อนมากเลยนะครับ','wan-née róhn mâag loei ná khráb','It’s really hot today, isn’t it?')],
['Say it’s really hot today, and there’s no rain at all',L('วันนี้ร้อนมากเลยนะครับ ฝนไม่ตกเลย','wan-née róhn mâag loei ná khráb. fǒn mâi dtòg loei','It’s really hot today, isn’t it? No rain at all'),1],
['Say her dog is so cute',L('หมาน่ารักจังครับ','mǎa nâa-rág jang khráb','Your dog is so cute')],
['Say her dog is so cute, and ask its name',L('หมาน่ารักจัง ชื่ออะไรครับ','mǎa nâa-rág jang. chûe à-rai khráb?','Your dog is so cute. What’s its name?')],
['Ask if she’s lived here long',L('อยู่ที่นี่นานหรือยังครับ','yùu têe-nêe naan rǔe yang khráb?','Have you lived here long?')],
['Say you’ve just moved in',L('ผมเพิ่งย้ายมาครับ','phǒm pôeng yáai maa khráb','I’ve just moved in')],
['Say you just moved in last month',L('ผมเพิ่งย้ายมาเมื่อเดือนที่แล้วครับ','phǒm pôeng yáai maa mûea duean têe láew khráb','I just moved in last month'),1],
['Ask which floor he lives on',L('อยู่ชั้นไหนครับ','yùu chán nǎi khráb?','Which floor do you live on?')],
['Say you’ll be off now',L('ไปก่อนนะครับ','bpai gòhn ná khráb','I’ll be off now')]]},
{t:'Complaining nicely',s:'Get it put right without a fuss',l:[
['Say you didn’t order this',L('อันนี้ไม่ได้สั่งครับ','an-née mâi dâai sàng khráb','I didn’t order this')],
['Say excuse me, you didn’t order this',L('ขอโทษนะครับ อันนี้ไม่ได้สั่ง','kǒh-tôhd ná khráb. an-née mâi dâai sàng','Excuse me. I didn’t order this'),1],
['Say the food hasn’t come yet',L('อาหารยังไม่มาเลยครับ','aa-hǎan yang mâi maa loei khráb','The food hasn’t come yet')],
['Say you’ve been waiting half an hour',L('รอมาครึ่งชั่วโมงแล้ว','roh maa krûeng chûa-mohng láew','I’ve been waiting half an hour')],
['Say you’ve waited half an hour, and there’s still no food',L('รอมาครึ่งชั่วโมงแล้ว อาหารยังไม่มาเลยครับ','roh maa krûeng chûa-mohng láew. aa-hǎan yang mâi maa loei khráb','I’ve been waiting half an hour. The food hasn’t come yet')],
['Ask if they can turn the sound down a little',L('ช่วยเบาเสียงหน่อยได้ไหมครับ','chûay bao sǐang nòi dâai mái khráb?','Could you turn the sound down a little?')],
['Say it’s late, and ask them to turn it down a little',L('ดึกแล้ว ช่วยเบาเสียงหน่อยได้ไหมครับ','dùeg láew. chûay bao sǐang nòi dâai mái khráb?','It’s late. Could you turn the sound down a little?'),1],
['Ask them to look at it once more',L('ช่วยดูอีกทีได้ไหมครับ','chûay duu ìig tee dâai mái khráb?','Could you look at it once more?')],
['Say the bill may be wrong',L('น่าจะคิดเงินผิดนะครับ','nâa-jà kíd ngoen pìd ná khráb','I think the bill is wrong')],
['Say the bill may be wrong, and ask them to look again',L('น่าจะคิดเงินผิด ช่วยดูอีกทีได้ไหมครับ','nâa-jà kíd ngoen pìd. chûay duu ìig tee dâai mái khráb?','I think the bill is wrong. Could you look at it once more?')],
['Ask if you can exchange it',L('ขอเปลี่ยนได้ไหมครับ','kǒh bplìan dâai mái khráb?','Can I exchange it?')],
['Say it’s all right, and thank them',L('ไม่เป็นไรครับ ขอบคุณครับ','mâi-bpen-rai khráb. kòhb-khun khráb','It’s all right. Thank you')]]},
{t:'How you feel',s:'Say more than sà-baai-dee',l:[
['Say you’re so tired',L('เหนื่อยจังเลย','nùeay jang loei','I’m so tired')],
['Say you’ve been very tired lately',L('ช่วงนี้เหนื่อยมากเลย','chûang-née nùeay mâag loei','I’ve been very tired lately')],
['Say you’ve been very tired lately, with a lot of work',L('ช่วงนี้เหนื่อยมากเลย งานเยอะ','chûang-née nùeay mâag loei. ngaan yóe','I’ve been very tired lately. There’s a lot of work'),1],
['Say you’re a little stressed',L('เครียดนิดหน่อย','krîad níd-nòi','I’m a little stressed')],
['Say you’re a little stressed about work',L('เครียดเรื่องงานนิดหน่อย','krîad rûeang ngaan níd-nòi','I’m a little stressed about work')],
['Say you’re a little stressed about work, but it’s all right',L('เครียดเรื่องงานนิดหน่อย แต่ไม่เป็นไร','krîad rûeang ngaan níd-nòi, dtàe mâi-bpen-rai','I’m a little stressed about work, but it’s all right')],
['Say you miss home',L('คิดถึงบ้านจัง','kíd-tǔeng bâan jang','I really miss home')],
['Say sometimes you miss home',L('บางทีก็คิดถึงบ้าน','baang-tee gôh kíd-tǔeng bâan','Sometimes I miss home')],
['She has good news. Say you’re happy for her',L('ดีใจด้วยนะ','dee-jai dûay ná','I’m happy for you')],
['Say you’re glad you got to see her',L('ดีใจที่ได้เจอนะ','dee-jai têe dâai joe ná','I’m glad I got to see you')],
['Say you feel better now',L('รู้สึกดีขึ้นแล้ว','rúu-sùeg dee kûen láew','I feel better now')],
['Say that now you’ve talked, you feel a lot better',L('ได้คุยแล้วรู้สึกดีขึ้นเยอะเลย','dâai kui láew rúu-sùeg dee kûen yóe loei','Now we’ve talked, I feel a lot better'),1]]},
{t:'Changing your mind',s:'Swap, move or call something off',l:[
['Say you’ve changed your mind',L('เปลี่ยนใจแล้วครับ','bplìan jai láew khráb','I’ve changed my mind')],
['Say sorry, you’ve changed your mind',L('ขอโทษนะครับ เปลี่ยนใจแล้ว','kǒh-tôhd ná khráb. bplìan jai láew','Sorry. I’ve changed my mind')],
['Say you don’t want this one any more',L('อันนี้ไม่เอาแล้วครับ','an-née mâi ao láew khráb','I don’t want this one any more')],
['Ask if you can have that one instead',L('ขออันนั้นแทนได้ไหมครับ','kǒh an nán taen dâai mái khráb?','Can I have that one instead?')],
['Say you don’t want this one any more, and ask for that one instead',L('อันนี้ไม่เอาแล้ว ขออันนั้นแทนได้ไหมครับ','an-née mâi ao láew. kǒh an nán taen dâai mái khráb?','I don’t want this one any more. Can I have that one instead?'),1],
['Tell him you’re not going today after all',L('วันนี้ไม่ไปแล้วนะ','wan-née mâi bpai láew ná','I’m not going today after all')],
['Tell him you’re not going today after all, because it’s raining',L('วันนี้ไม่ไปแล้วนะ ฝนตก','wan-née mâi bpai láew ná. fǒn dtòg','I’m not going today after all. It’s raining')],
['Ask if you can move it to tomorrow',L('เลื่อนเป็นพรุ่งนี้ได้ไหม','lûean bpen prûng-née dâai mái?','Can we move it to tomorrow?')],
['Ask politely if you could move it to next week',L('ขอเลื่อนเป็นอาทิตย์หน้าได้ไหมครับ','kǒh lûean bpen aa-tíd nâa dâai mái khráb?','Could I move it to next week?'),1],
['Say all right, you’ll go',L('ไปก็ได้','bpai gôh dâai','All right, I’ll go')],
['Say that on second thoughts, you’ll go',L('คิดดูอีกที ไปก็ได้','kíd duu ìig tee, bpai gôh dâai','On second thoughts, I’ll go')],
['Ask her if she’s sure',L('แน่ใจนะ','nâe-jai ná?','Are you sure?')]]},
{t:'Telling what happened',s:'A small story, from start to finish',l:[
['Say you’ve got something to tell her',L('มีเรื่องจะเล่าให้ฟัง','mee rûeang jà lâo hâi fang','I’ve got something to tell you')],
['Say something really funny happened yesterday',L('เมื่อวานมีเรื่องตลกมาก','mûea-waan mee rûeang dtà-lòg mâag','Something really funny happened yesterday')],
['Say you left your bag behind',L('ผมลืมกระเป๋าไว้','phǒm luem grà-bpǎo wái','I left my bag behind')],
['Say you left your bag on the Skytrain',L('ผมลืมกระเป๋าไว้บนรถไฟฟ้า','phǒm luem grà-bpǎo wái bon ród-fai-fáa','I left my bag on the Skytrain')],
['Say that yesterday you left your bag on the Skytrain',L('เมื่อวานผมลืมกระเป๋าไว้บนรถไฟฟ้า','mûea-waan phǒm luem grà-bpǎo wái bon ród-fai-fáa','Yesterday I left my bag on the Skytrain'),1],
['Say you got a real fright',L('ตกใจมากเลย','dtòg-jai mâag loei','I got a real fright')],
['Say you got a real fright at that moment',L('ตอนนั้นตกใจมากเลย','dtohn-nán dtòg-jai mâag loei','I got a real fright at that moment')],
['Say someone had kept it for you',L('มีคนเก็บไว้ให้','mee khon gèb wái hâi','Someone had kept it for me')],
['Say luckily someone had kept it for you',L('โชคดีมีคนเก็บไว้ให้','chôhg-dee mee khon gèb wái hâi','Luckily, someone had kept it for me')],
['Say luckily someone had kept it, so you got it back',L('โชคดีมีคนเก็บไว้ให้ ก็เลยได้คืน','chôhg-dee mee khon gèb wái hâi. gôh-loei dâai kuen','Luckily, someone had kept it for me. So I got it back'),1],
['Say that in the end it was nothing',L('สุดท้ายก็ไม่มีอะไร','sùd-táai gôh mâi mee à-rai','In the end it was nothing')],
['She’s telling a story now. Ask what happened next',L('แล้วเป็นไงต่อ','láew bpen ngai dtòh?','And then what happened?')]]}];
// The order each lesson asks for its lines. MADE BY tools/lesson-audio.py plan. 3 is this lesson's third line, 2.9 is the ninth line of lesson 2.
MORE.lessonPlan=[
'1 2 1 2 3 1 3 4 2 4 5 3 5 1 6 4 6 2 5 7 6 7 8 3 8 9 7 9 8 4 10 9 10 5 7 6 10 11 8 11 9 12 11 12 10 1 12 3 7 11 4 12 2 8 5 9 6 10 12 11',
'1 2 1 2 3 1 3 4 2 4 3 1 5 4 5 6 1.4 6 5 3 2 7 6 7 4 8 7 8 9 5 9 8 10 6 10 9 7 11 10 11 8 3 12 11 12 9 10 12 1.7 11 5 2 12 6 1 7 4 8 10 9 12 11',
'1 2 1 2 3 1 3 4 2 4 3 5 1 5 4 2.3 2 6 5 6 7 3 7 8 6 8 7 4 5 9 8 9 10 6 10 9 7 11 10 11 12 8 12 11 9 5 12 10 2.9 11 1 6 12 7 4 3 2 8 11 9 10 12',
'1 2 1 3 2 3 1 3.5 2 4 3 5 4 5 6 1 6 5 4 3 6 7 2 7 5 8 7 8 6 9 4 9 8 3.11 7 10 9 10 11 8 11 12 10 12 11 9 12 4 1 10 11 12 1.7 6 7 8 3 5 2 9 10 11 12',
'1 2 1 2 3 1 3 4 2 4 3 4.3 5 4 5 6 2 6 7 5 7 6 3 8 7 8 1 4 5 9 8 9 7 10 9 10 6 11 8 11 10 4.11 2 11 9 12 3 12 10 11 12 5 8 2.9 7 12 1 6 4 9 10 11 12',
'1 2 1 2 3 1 3 4 2 4 5 5.2 5 3 4 6 5 6 7 2 7 6 1 3 8 7 8 4 5 9 8 9 5.6 7 6 9 2 10 8 10 11 9 11 10 12 11 12 3 7 12 10 11 3.11 8 12 9 5 1 4 6 10 12 11',
'1 2 1 2 3 1 3 2 6.5 4 3 4 1 5 4 5 6 2 6 5 7 3 7 6 6.10 8 7 8 5 4 1 8 6 2 7 9 4.11 9 10 8 10 11 9 11 3 10 12 11 12 9 5 12 10 11 4 12 1.4 7 8 6 9 12 11 10',
'1 2 1 3 2 3 1 7.2 4 2 4 3 5 4 5 6 1 6 2 5 7 6 7 3 4 7.7 7 5 6 8 1 8 9 7 9 8 10 9 10 5.6 11 10 11 4 8 11 12 9 12 10 11 12 3 6 7 2 12 2.3 5 8 11 9 10 12',
'1 2 1 2 3 1 3 2 4 8.3 4 3 5 1 5 6 4 6 2 5 7 6 7 3 8.12 4 8 7 8 5 1 6 9 8 9 10 7 10 9 6.10 10 11 8 11 12 9 12 11 10 12 4 3 7 11 12 6 2 3.5 5 9 8 10 11 12',
'1 2 1 2 9.5 3 1 3 4 2 4 5 3 5 4 1 5 6 2 6 4 7 9.9 7 5 6 8 7 8 9 3 9 8 1 4 9 6 7 2 10 7.7 10 8 5 10 9 11 12 11 12 10 11 12 6 7 11 4.3 12 3 8 10 9 11 12'];
// Finished sound files, by lesson: size in MB. trial: made with a computer voice, only to find out whether a locked phone keeps playing.
MORE.lessonFile={1:{mb:2.6,trial:1}};
(MORE.gloss??=[]).push(`sǎo|เสาร์|Saturday`);
// CONTENT ONLY. The learning loop of a story part (src/61-loop.js): the problem first, then its words one or two at a time, an activity that uses them, the reply, the conversation, and once more with a twist.
// One entry for each conversation that has a loop. The engine makes the turns; this says what they are about. The pictures are in src/61b-loop-pictures.js.
//  who, place: who asks, and where.   see: what has happened, in English.   q: what they ask, at level 1 and from level 2.   art: how the picture starts
//  words: the word ids to teach at levels 1, 2 and 3 and up. One in {} has no card of its own.   how: what to do with each when it's new: {tap: something in the picture} or {art: what the picture then shows, do: the button, say: a line to hear}
//  play: the activity. title, how: what you do.   kind: say (choose what to say), ride (stay on or get off), out (tap what can't be yours).   at: 'twist' if it comes after the conversation
//   rounds, at level 1 and from level 2: art, see: what's in front of you, q, who, o: what you could say, is: which is true, ok: what happens then, no: what happens if you say the other.   any: both are fine, and this is what happens after each.   done, bad: the picture afterwards, right or wrong.   mem: remembers what you did, for a line in back later   end: how it turns out
//  tips: a note on how something works, before the words (see) or after one of them: a heading, the note, and lines to hear
//  reply: the line you'll need in the conversation, at level 1 and from level 2. gap: the word left out of it. ask: what to say, in English
//  then: the other thing the conversation asks at that level. new: a heading, if the line has something in it that hasn't been taught
//  twist: the same words in a new place, with less help. all is the longer version, from level 3
{const DAI=[L('ได้ครับ','dâai khráb','Yes, it does.'),L('ไม่ได้ครับ','mâi dâai khráb','No, it doesn’t.')],CHAIDAI=[L('ใช้ได้ครับ','chái dâai khráb','It works.'),L('ใช้ไม่ได้ครับ','chái mâi dâai khráb','It doesn’t work.')],
 CHAI=[L('ใช่ครับ','châi khráb','Yes, it is.'),L('ไม่ใช่ครับ','mâi châi khráb','No, it isn’t.')],MINE=[L('ของผมครับ','kǒhng phǒm khráb','It’s mine.'),L('ไม่ใช่ของผมครับ','mâi châi kǒhng phǒm khráb','It isn’t mine.')],
 BPAI=[L('ไปครับ','bpai khráb','Yes, I am.'),L('ไม่ไปครับ','mâi bpai khráb','No, I’m not.')],MEE=[L('มีครับ','mee khráb','Yes, there is.'),L('ไม่มีครับ','mâi mee khráb','No, there isn’t.')],
 TAP=[L('เปิดน้ำครับ','bpòed náam khráb','Turn it on, please.'),L('ปิดน้ำครับ','bpìd náam khráb','Turn it off, please.')],
 LIKE=[L('ชอบครับ','chôhb khráb','Yes, I like it.'),L('ไม่ชอบครับ','mâi chôhb khráb','No, I don’t like it.')],NEVER=[L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','Never mind.'),L('ขอโทษครับ','kǒh-tôhd khráb','I’m sorry.')],
 DAY=[L('วันนี้ครับ','wan-née khráb','Today.'),L('เมื่อวานครับ','mûea-waan khráb','Yesterday.')],TAKE=[L('เอาครับ','ao khráb','Yes, please.'),L('ไม่เอาครับ','mâi ao khráb','No, thank you.')],
 AGE=[L('ใหม่ครับ','mài khráb','It’s new.'),L('เก่าครับ','gào khráb','It’s old.')],BUY=[L('ซื้อครับ','súe khráb','Yes, let’s buy it.'),L('ไม่ซื้อครับ','mâi súe khráb','No, let’s not buy it.')],
 ILL=[L('ป่วยครับ','bpùay khráb','I’m ill.'),L('ไม่ได้ป่วยครับ','mâi dâai bpùay khráb','I’m not ill.')],EATEN=[L('กินแล้วครับ','gin láew khráb','Yes, I have.'),L('ยังครับ','yang khráb','Not yet.')],
 ATE=[L('กินครับ','gin khráb','Yes, I ate some.'),L('ไม่ได้กินครับ','mâi dâai gin khráb','No, I didn’t eat any.')],ITCH=[L('คันมากครับ','kan mâag khráb','Yes, very itchy.'),L('ไม่คันครับ','mâi kan khráb','No, I’m not itchy.')];
 const KAN={th:'คัน',rom:'kan',en:'itchy'},GUNG={th:'กุ้ง',rom:'gûng',en:'prawn, shrimp'},JEB={th:'เจ็บ',rom:'jèb',en:'hurt'},NOTD={th:'ไม่ได้',rom:'mâi dâai',en:'didn’t; am not'};
MORE.loops={
p_key:{who:'naen',place:'condo',art:'stuck',see:'Your new key is stuck in the door. Khun Naen comes over to help.',say:['Find out what’s wrong, and learn the words for it','Try the whole ring of keys','Tell a neighbour what works'],
 q:[L('กุญแจใช้ได้ไหมคะ','gun-jae chái dâai mái khá?','Does the key work?')],
 tips:{see:['Polite endings','Nearly every line ends in khráb, khâ or khá. They make it polite, and mean nothing by themselves. Men say khráb. Women say khâ, or khá when they ask something. Auntie Jíab says já or jâ, which are warmer. Close friends often leave them off.']},
 words:[['gunjae','c_dai','mai'],['gunjae','c_dai','mai','c_use','laeghohng'],['gunjae','bpradtuu','laeghohng','keegaad','lif']],
 how:{gunjae:{tap:'gunjae'},bpradtuu:{tap:'bpradtuu'},keegaad:{tap:'keegaad'},lif:{tap:'lif'},
  c_dai:{art:'open',do:'Watch a key that works',say:L('ใช้ได้','chái dâai','It works.')},
  mai:{art:'stuck',do:'Turn the key',say:L('ไม่ได้','mâi dâai','No, it doesn’t.')},
  c_use:{art:'stuck',do:'Turn the key',say:L('ใช้ไม่ได้','chái mâi dâai','It doesn’t work.')},
  laeghohng:{art:'plate',do:'Look at the door',say:L('แปดหนึ่งแปด','bpàed nùeng bpàed','eight one eight')}},
 play:{title:'True or not?',how:'Khun Naen has a whole ring of keys, and high hopes for every one. Watch what happens, and tell her.',kind:'say',end:'That’s the whole ring, and half of one is still in your door. The spare keys are down in her office, so down you go.',
  rounds:[[{art:'stuck',see:'She tries the first key in your door.',q:L('กุญแจนี้ใช้ได้ไหมคะ','gun-jae née chái dâai mái khá?','Does this key work?'),o:DAI,is:1,ok:'She tries it once more, harder. Then she agrees with you.',mem:'corridor',no:'She’s delighted, and says goodnight. You’re still in the corridor. Look at the door.'},
    {art:'wrong',see:'She tries the second key along the corridor. Door 808 opens. It isn’t your door, but the key does work. A man in a towel says hello.',q:L('กุญแจใช้ได้ไหมคะ','gun-jae chái dâai mái khá?','Does the key work?'),o:DAI,is:0,ok:'It works beautifully. It just isn’t your flat. You both say sorry to the man in the towel.',no:'The door is wide open, and so is his mouth. The key does work.'},
    {art:'snap',see:'Back at your own door, she tries the last one.',q:L('กุญแจนี้ใช้ได้ไหมคะ','gun-jae née chái dâai mái khá?','Does this key work?'),o:DAI,is:1,ok:'She looks at the half that’s left in her hand.',no:'She turns it proudly, with no key on the end. Look again.'}],
   [{art:'stuck',see:'She tries the first key in your door.',q:L('กุญแจนี้ใช้ได้ค่ะ','gun-jae née chái dâai khâ','This key works.'),o:CHAIDAI,is:1,ok:'She tries it once more, harder. Then she agrees with you.',mem:'corridor',no:'She’s delighted, and says goodnight. You’re still in the corridor. Look at the door.'},
    {art:'wrong',see:'She tries the second key along the corridor. Door 808 opens. It isn’t your door, but the key does work. A man in a towel says hello.',q:L('กุญแจใช้ได้ไหมคะ','gun-jae chái dâai mái khá?','Does the key work?'),o:CHAIDAI,is:0,ok:'It works beautifully. It just isn’t your flat. You both say sorry to the man in the towel.',no:'The door is wide open, and so is his mouth. The key does work.'},
    {art:'snap',see:'Back at your own door, she tries the last one.',q:L('กุญแจนี้ใช้ได้ค่ะ','gun-jae née chái dâai khâ','This key works.'),o:CHAIDAI,is:1,ok:'She looks at the half that’s left in her hand.',no:'She turns it proudly, with no key on the end. Look again.'}],
   [{art:'wrong',see:'The second key opens a door along the corridor. A man in a towel says hello. Khun Naen has left her glasses downstairs.',q:L('ห้องนี้เลขอะไรคะ','hôhng née lâyg à-rai khá?','What number is this room?'),o:[L('แปดศูนย์แปดครับ ไม่ใช่ห้องผม','bpàed sǔun bpàed khráb. mâi châi hôhng phǒm','Eight oh eight. It isn’t my room.'),L('แปดหนึ่งแปดครับ ห้องผมเอง','bpàed nùeng bpàed khráb. hôhng phǒm ayng','Eight one eight. It’s my room.')],is:0,ok:'She says sorry to the man in the towel, and then to the towel.',no:'The man in the towel says it’s his room, actually, and he’d like to finish his shower.'},
    {art:'snap',see:'Back at your own door, she tries the last one. There’s a crack, and she goes quiet.',q:L('กุญแจหักหรือประตูพังคะ','gun-jae hàg rǔe bprà-dtuu pang khá?','Has the key snapped, or is the door broken?'),o:[L('กุญแจหักครับ','gun-jae hàg khráb','The key’s snapped.'),L('ประตูพังครับ','bprà-dtuu pang khráb','The door’s broken.')],is:0,ok:'She looks at the half that’s left in her hand.',no:'She rings a man about a new door. He can come in March. Look at the key.'},
    {art:'stuck',see:'You have a key card too. It opened the door downstairs, and nothing since.',q:L('มีคีย์การ์ดไหมคะ','mee kee-gáad mái khá?','Have you got a key card?'),o:[L('มีครับ แต่เปิดประตูห้องไม่ได้','mee khráb. dtàe bpòed bprà-dtuu hôhng mâi dâai','Yes, but it won’t open the door to the flat.'),L('ไม่มีครับ กุญแจก็ไม่มี','mâi mee khráb. gun-jae gôh mâi mee','No. And I haven’t got a key either.')],is:0,ok:'She nods. It isn’t meant to. She just wondered.',no:'She looks at the card in your hand, and waits.'}]]},
 reply:[{art:'snap',l:DAI[1],gap:'dâai',not:['mâi','gun-jae'],ask:'The key doesn’t work. Tell her.'},{art:'snap',l:L('กุญแจใช้ไม่ได้ครับ','gun-jae chái mâi dâai khráb','The key doesn’t work.'),gap:'dâai',not:['bpàed','chái'],ask:'Tell Khun Naen what’s wrong.'}],
 then:[{see:'She’ll want to know which floor you’re on, too.',art:'floors',words:[{th:'แปด',rom:'bpàed',en:'eight',tap:'8'},{th:'สิบ',rom:'sìb',en:'ten',tap:'10'}]},
  {see:'She’ll want your room number, too.',art:'plate',new:'Your room number',ask:'Tell her your room number.',l:L('แปดหนึ่งแปดครับ','bpàed nùeng bpàed khráb','Eight one eight.')}],
 twist:{who:'jiab',back:{corridor:'She’s heard that somebody nearly slept in the corridor.'},see:'The spare key works. As you carry your suitcases in, Auntie Jíab from next door puts her head out. She’s having trouble with things too, and wonders if it’s only her.',
  t:[{art:'card',q:L('คีย์การ์ดใช้ได้ไหมจ๊ะ','kee-gáad chái dâai mái já?','Does your key card work?'),o:[DAI,CHAIDAI],is:0,look:'Your card opens the door.',ok:'It opens with a click. Auntie Jíab tries hers on it too, just to see.',no:'You try it again, to be polite. It opens again.'},
   {art:'lift',q:L('ลิฟต์ใช้ได้ไหมจ๊ะ','líb chái dâai mái já?','Does the lift work?'),o:[DAI,CHAIDAI],is:1,look:'You press the button. A red light comes on, and nothing moves.',ok:'She thought as much. She’s taken the stairs since Tuesday.',no:'You both wait. After a while, Auntie Jíab goes to get her knitting.'}],
  all:{art:'lift',q:L('คีย์การ์ดกับลิฟต์ใช้ได้ไหมจ๊ะ','kee-gáad gàb líb chái dâai mái já?','Do the key card and the lift work?'),look:'Your card opened the door downstairs, but the lift isn’t moving.',l:L('คีย์การ์ดใช้ได้ แต่ลิฟต์ใช้ไม่ได้ครับ','kee-gáad chái dâai, dtàe líb chái mâi dâai khráb','The key card works, but the lift doesn’t.')},
  end:'Auntie Jíab is glad it isn’t only her. She’s off to tell Khun Naen about the lift, and you’re home.'}},

p_parcel:{who:'gohf',place:'hdoor',art:'boxmu',see:'A parcel has come, but the label says Khun Mǔu. That isn’t you. You ring the rider, and he sounds very sure.',say:['Read the label, and learn the words for it','Ask round the building','Go through the lost property'],
 q:[L('พัสดุของพี่ใช่ไหมครับ','pád-sà-dù kǒhng pêe châi mái khráb?','This parcel is yours, isn’t it?'),L('ได้ของแล้วใช่ไหมครับพี่','dâai kǒhng láew châi mái khráb pêe?','You’ve got your parcel, haven’t you?')],
 words:[['pasadu','c_yesright','mai'],['pasadu','c_yesright','mai','c_kohngof','chan','c_yuu'],['pasadu','laeghohng','chan','haamaijoe','faag']],
 how:{pasadu:{tap:'pasadu'},laeghohng:{tap:'laeghohng'},
  c_yesright:{art:'boxme',do:'Look at a parcel that’s yours',say:L('ใช่','châi','Yes, that’s right.')},
  mai:{art:'boxmu',do:'Look at the parcel you’ve got',say:L('ไม่ใช่','mâi châi','No, that’s not right.')},
  c_kohngof:{art:'boxmu',do:'Read the label',say:L('ของคุณหมู','kǒhng khun Mǔu','Khun Mǔu’s')},
  chan:{art:'floor8',do:'Look at the lift',say:L('ชั้นแปด','chán bpàed','the eighth floor')},
  c_yuu:{art:'floor8',do:'Find your floor',say:L('อยู่ชั้นแปด','yùu chán bpàed','on the eighth floor')},
  haamaijoe:{art:'boxmu',do:'Look for the room number',say:L('หาไม่เจอ','hǎa-mâi-joe','I can’t find it.')},
  faag:{art:'boxmu',do:'Think of somebody who could keep it',say:L('ฝากพัสดุได้ไหม','fàag pád-sà-dù dâai mái?','Can I leave a parcel here?')}},
 play:{title:'Detective',how:'The rider is stuck in traffic, and says he’ll ring you back. Somebody in the building must have your parcel. You’re in room 818. Look at each label, and rule people out until there’s nobody left.',kind:'say',end:'Nobody has yours. Your phone rings. It’s the rider again.',
  rounds:[[{art:'line',who:'naen',n:'811',see:'Khun Naen has a box behind her desk.',q:L('พัสดุของคุณใช่ไหมคะ','pád-sà-dù kǒhng khun châi mái khá?','This parcel is yours, isn’t it?'),o:CHAI,is:1,ok:'She puts it back behind the desk.',bad:'babysocks',no:'You open it. It’s forty pairs of baby socks. You close it again. Read the number.'},
    {art:'line',who:'dtim',n:'881',see:'Bpâa Dtǐm has found one on the stairs.',q:L('พัสดุของคุณใช่ไหมคะ','pád-sà-dù kǒhng khun châi mái khá?','This parcel is yours, isn’t it?'),o:CHAI,is:1,ok:'She turns it the right way up, and carries it back along the corridor.',no:'You open it. It’s a rice cooker. You have one. Read the number.'},
    {art:'line',who:'jiab',n:'คุณหมู',see:'Auntie Jíab points at the box by your feet.',q:L('ของคุณหมูใช่ไหมจ๊ะ','kǒhng khun Mǔu châi mái já?','It’s Khun Mǔu’s, isn’t it?'),o:CHAI,is:0,ok:'She’s lived here for twenty years, and she’s never heard of a Khun Mǔu.',no:'She puts her glasses on, and reads the label out to you. Slowly.'}],
   [{art:'line',who:'naen',n:'811',see:'Khun Naen has a box behind her desk.',q:L('พัสดุของคุณใช่ไหมคะ','pád-sà-dù kǒhng khun châi mái khá?','This parcel is yours, isn’t it?'),o:MINE,is:1,ok:'She puts it back behind the desk.',bad:'babysocks',no:'You open it. It’s forty pairs of baby socks. You close it again. Read the number.'},
    {art:'line',who:'dtim',n:'8801',see:'Bpâa Dtǐm has found one on the stairs. She’s ready to carry it to its door.',q:L('คุณอยู่ชั้นแปดสิบแปดใช่ไหมคะ','khun yùu chán bpàed-sìb-bpàed châi mái khá?','You’re on floor eighty-eight, aren’t you?'),o:[L('อยู่ชั้นแปดครับ','yùu chán bpàed khráb','I’m on the eighth floor.'),L('ใช่ครับ','châi khráb','Yes, I am.')],is:0,ok:'She’s very relieved. There are only twelve floors.',no:'She starts climbing. You hear her stop on the twelfth floor, where the stairs end.'},
    {art:'line',who:'jiab',n:'คุณหมู',see:'Auntie Jíab points at the box by your feet.',q:L('พัสดุนี้ของใครจ๊ะ','pád-sà-dù née kǒhng krai já?','Whose parcel is this?'),o:[L('ของคุณหมูครับ','kǒhng khun Mǔu khráb','It’s Khun Mǔu’s.'),MINE[0]],is:0,ok:'She’s lived here for twenty years, and she’s never heard of a Khun Mǔu.',no:'She puts her glasses on, and reads the label out to you. Slowly.'}],
   [{art:'line',see:'Khun Naen has a box behind her desk. She hasn’t got her glasses on.',q:L('พัสดุนี้เลขห้องอะไรคะ','pád-sà-dù née lâyg-hôhng à-rai khá?','What room number is on this parcel?'),o:[L('แปดหนึ่งหนึ่งครับ ไม่ใช่ของผม','bpàed nùeng nùeng khráb. mâi châi kǒhng phǒm','Eight one one. It isn’t mine.'),L('แปดหนึ่งแปดครับ ของผมเอง','bpàed nùeng bpàed khráb. kǒhng phǒm ayng','Eight one eight. It’s mine.')],is:0,who:'naen',n:'811',ok:'She puts it back behind the desk.',bad:'babysocks',no:'You open it. It’s forty pairs of baby socks. You close it again. Read the number.'},
    {art:'line',see:'Bpâa Dtǐm has found one on the stairs. She’s about to carry it up.',q:L('ป้าเอาไปส่งชั้นแปดสิบแปดนะคะ','bpâa ao bpai sòng chán bpàed-sìb-bpàed ná khá','I’ll take it up to floor eighty-eight.'),o:[L('ไม่มีชั้นนั้นครับ','mâi mee chán nán khráb','There isn’t a floor like that.'),L('ขอบคุณครับ','kòhb-khun khráb','Thank you.')],is:0,who:'dtim',n:'8801',ok:'She’s very relieved. There are only twelve floors.',no:'She starts climbing. You hear her stop on the twelfth floor, where the stairs end.'},
    {art:'line',see:'You’ve knocked on every door, and nobody knows the name. Auntie Jíab looks at the box by your feet.',q:L('หาคุณหมูเจอไหมจ๊ะ','hǎa khun Mǔu joe mái já?','Did you find Khun Mǔu?'),o:[L('หาไม่เจอครับ ฝากไว้ที่ป้าได้ไหม','hǎa-mâi-joe khráb. fàag wái têe bpâa dâai mái?','No, I couldn’t. Can I leave it with you?'),L('เจอแล้วครับ อยู่ชั้นแปด','joe láew khráb. yùu chán bpàed','Yes, on the eighth floor.')],is:0,who:'jiab',n:'คุณหมู',ok:'She’d love to. Then she sees how big it is, and remembers something on the stove.',no:'She’s lived on the eighth floor for twenty years. She’d have noticed.'}]]},
 reply:[{l:CHAI[1],gap:'châi',not:['dâai','pád-sà-dù'],ask:'He asks if the parcel is yours. Tell him it isn’t.'},{l:L('พัสดุนี้ไม่ใช่ของผมครับ','pád-sà-dù née mâi châi kǒhng phǒm khráb','This parcel isn’t mine.'),gap:'kǒhng',not:['chán','yùu'],ask:'Tell him this parcel isn’t yours.'}],
 then:[{see:'He’ll ask if it’s Khun Mǔu’s, too. It is.',art:'boxmu',ask:'Tell him that’s right.',l:CHAI[0]},{see:'He’ll want to know which floor you’re on.',art:'floor8',ask:'Tell him you’re on the eighth floor.',l:L('ผมอยู่ชั้นแปดครับ','phǒm yùu chán bpàed khráb','I’m on the eighth floor.')}],
 twist:{who:'naen',see:'Khun Naen rings from the office. She’s tidying the lost property drawer, and some of it might be yours. She holds things up to the camera.',
  t:[{art:'lostkey',q:L('กุญแจนี้ของคุณใช่ไหมคะ','gun-jae née kǒhng khun châi mái khá?','This key is yours, isn’t it?'),o:[CHAI,MINE],is:0,look:'It has 818 on it.',ok:'It goes in an envelope with your name on.',no:'She tries it in her own front door, just in case. Look at the tag.'},
   {art:'lostbag',q:L('กระเป๋านี้ของคุณใช่ไหมคะ','grà-bpǎo née kǒhng khun châi mái khá?','This bag is yours, isn’t it?'),o:[CHAI,MINE],is:1,look:'You’ve never seen it before. There’s half a sandwich in it.',ok:'She closes it again quickly.',no:'You now own half a sandwich. It’s tuna, and it’s been in that drawer since March.'}],
  all:{art:'lostbag',q:L('กุญแจกับกระเป๋าของคุณใช่ไหมคะ','gun-jae gàb grà-bpǎo kǒhng khun châi mái khá?','The key and the bag are yours, aren’t they?'),look:'The key has 818 on it. You’ve never seen the bag before.',l:L('กุญแจของผมครับ แต่กระเป๋าไม่ใช่','gun-jae kǒhng phǒm khráb, dtàe grà-bpǎo mâi châi','The key’s mine, but the bag isn’t.')},
  end:'You have a spare key at last. Khun Naen shuts the bag in the drawer, sandwich and all.'}},

p_train:{who:'mana',place:'bts',art:'gate',see:'You got on the wrong train. Now the gate won’t let you out, and Khun Maa-ná comes over.',say:['Look at the gate, and learn the words for it','Say where you’re going','Ride back to Siam'],
 q:[L('ไปสยามไหมครับ','bpai sà-yǎam mái khráb?','Are you going to Siam?'),L('จะไปไหนครับ','jà bpai nǎi khráb?','Where are you trying to go?')],
 tips:{see:['Saying yes','Thai doesn’t have one word for yes. You say the main word of the question back. For no, you put mâi in front of it.',[L('ไปไหม','bpai mái?','are you going?'),L('ไป','bpai','yes'),L('ไม่ไป','mâi bpai','no')]]},
 words:[['bpai','mai','c_money','mee','bad'],['bpai','c_ja','sathaanii','mee','c_dtong','dtoemngoen'],['saai','sathaanii','paentii','taangohg','dtoemngoen']],
 how:{bpai:{art:'tosiam',do:'Watch the right train go',say:L('ไปสยาม','bpai sà-yǎam','It’s going to Siam.')},
  c_money:{art:'cash',do:'Look in your pocket',say:L('เงินร้อยบาท','ngoen rói bàad','a hundred baht')},
  mee:{art:'cash',do:'Look in your pocket',say:L('มีเงิน','mee ngoen','There’s some money.')},
  mai:{art:'gate',do:'Touch your card on the gate',say:L('ไม่มีเงิน','mâi mee ngoen','There’s no money.')},
  bad:{art:'cardempty',do:'Look at your card',say:L('ในบัตรไม่มีเงิน','nai bàd mâi mee ngoen','There’s no money on the card.')},
  c_ja:{art:'tosiam',do:'Point at the right train',say:L('จะไปสยาม','jà bpai sà-yǎam','I’m going to go to Siam.')},
  sathaanii:{art:'signsiam',do:'Look for the sign',say:L('สถานีสยาม','sà-tǎa-nee sà-yǎam','Siam station')},
  c_dtong:{art:'gate',do:'Try the gate',say:L('ต้องเติมเงิน','dtông dtoem-ngoen','You have to top up.')},
  dtoemngoen:{art:'topup',do:'Put some money on your card',say:L('เติมเงินแล้ว','dtoem-ngoen láew','It’s topped up.')},
  saai:{art:'tosiam',do:'Look at the line on the map',say:L('สายนี้ไปสยาม','sǎai née bpai sà-yǎam','This line goes to Siam.')},paentii:{tap:'paentii'},taangohg:{tap:'taangohg'}},
 warm:[[{art:'tosiam',see:'You wanted to go to Siam.',o:BPAI,is:0,ok:'He points at the other platform. The train there says so on the front.',no:'He’s puzzled. Everybody wants to go to Siam. Look at the sign.',q:L('ไปสยามไหมครับ','bpai sà-yǎam mái khráb?','Are you going to Siam?')},{art:'cardempty',see:'You hold your card up to the light.',o:MEE,is:1,ok:'He’s seen this before. He’s seen it today.',no:'You try the gate again. It hums, and stays shut.',q:L('ในบัตรมีเงินไหมครับ','nai bàd mee ngoen mái khráb?','Is there money on the card?')}],
  [{art:'tosiam',see:'You wanted to go to Siam.',o:[L('จะไปสยามครับ','jà bpai sà-yǎam khráb','I’m going to Siam.'),L('ไม่ไปสยามครับ','mâi bpai sà-yǎam khráb','I’m not going to Siam.')],is:0,ok:'He points at the other platform. The train there says so on the front.',no:'He’s puzzled. Everybody wants to go to Siam. Look at the sign.',q:L('จะไปไหนครับ','jà bpai nǎi khráb?','Where are you trying to go?')},{art:'gate',see:'The gate shows a red light, and a nought.',o:[L('เติมเงินแล้วครับ','dtoem-ngoen láew khráb','I’ve topped it up.'),L('ต้องเติมเงินครับ','dtông dtoem-ngoen khráb','I have to top it up.')],is:1,ok:'He’s seen this before. He’s seen it today.',no:'You try the gate again. It hums, and stays shut.',q:L('ในบัตรมีเงินไหมครับ','nai bàd mee ngoen mái khráb?','Is there money on the card?')}]],
 play:{at:'twist',title:'The ride',how:'You put some money on your card, and Khun Maa-ná lets you through. You set off for Siam. Listen each time, then stay on or get off.',kind:'ride',end:'You walk out at Siam with your card in your hand. The gate opens the first time.',
  rounds:[[{art:'win',scene:'city',q:L('รถนี้ไม่ไปสยามครับ','ród née mâi bpai sà-yǎam khráb','This train doesn’t go to Siam.'),is:1,ok:'You jump off just in time, and cross to the other side.',no:'The buildings get lower. There’s a rice field, and a buffalo watching you. You ride all the way back.',bad:'field',mem:'buffalo'},
    {art:'win',scene:'city',q:L('รถนี้ไปสยามครับ','ród née bpai sà-yǎam khráb','This train goes to Siam.'),is:0,ok:'You find a seat, next to somebody with a very large fish.',no:'The doors close behind you, and the right train leaves without you. You wait for the next one.',bad:'gone'},
    {art:'win',scene:'city',q:L('สถานีทองหล่อครับ','sà-tǎa-nee Tohng-lòh khráb','Thong Lo station.'),is:0,after:'thonglo',ok:'Lots of people get off here. You don’t. The fish doesn’t either.',no:'It’s a nice place to be, but it isn’t Siam. You get back on.',bad:'thonglo'},
    {art:'win',scene:'city',q:L('สถานีสยามครับ','sà-tǎa-nee sà-yǎam khráb','Siam station.'),is:1,after:'siam',ok:'This is it. You’re out before the doors close.',no:'Siam slides past the window. You see the sea before you see it again.',bad:'sea'}],null,
   [{art:'win',scene:'city',q:L('สายนี้ไม่ไปสยามครับ','sǎai née mâi bpai sà-yǎam khráb','This line doesn’t go to Siam.'),is:1,ok:'You jump off just in time, and cross to the other side.',no:'The buildings get lower. There’s a rice field, and a buffalo watching you. You ride all the way back.',bad:'field',mem:'buffalo'},
    {art:'win',scene:'city',q:L('รถช้าห้านาที แต่ไปสยามครับ','ród cháa hâa naa-tee, dtàe bpai sà-yǎam khráb','This train is running five minutes late, but it does go to Siam.'),is:0,ok:'You find a seat, next to somebody with a very large fish.',no:'You get off to save time. The slow train goes to Siam without you, and the next one is slower.',bad:'gone'},
    {art:'win',scene:'city',q:L('สถานีต่อไป สถานีสยามครับ','sà-tǎa-nee dtòh-bpai, sà-tǎa-nee sà-yǎam khráb','The next station is Siam.'),is:0,ok:'Not this one, then. You stand up, and so does the fish.',no:'He said the next one. You watch the fish go on to Siam without you.',bad:'gone'},
    {art:'win',scene:'city',q:L('สถานีสยามครับ เปลี่ยนสายที่นี่ครับ','sà-tǎa-nee sà-yǎam khráb. bplìan sǎai têe-nêe khráb','Siam station. Change lines here.'),is:1,after:'siam',ok:'This is it. You’re out before the doors close, and just behind the fish.',no:'Siam slides past the window. You see the sea before you see it again.',bad:'sea'}]]},
 reply:[{l:BPAI[0],gap:'bpai',not:['mee','ngoen'],ask:'He asks if you’re going to Siam. Tell him you are.'},{l:L('จะไปสถานีสยามครับ','jà bpai sà-tǎa-nee sà-yǎam khráb','I’m going to Siam station.'),gap:'sà-tǎa-nee',not:['dtông','bàd'],ask:'Tell him you’re going to Siam station.'}],
 then:[{see:'He’ll ask if there’s money on your card, too. There isn’t.',art:'cardempty',ask:'Tell him there isn’t any.',l:MEE[1]},{see:'He’ll tell you to top up your card.',art:'topup',new:'What to ask for',ask:'Ask him to top it up by two hundred.',l:L('เติมเงินสองร้อยครับ','dtoem-ngoen sǒng rói khráb','Top it up by two hundred, please.')}],
 twist:{who:'mana',see:'Your card has money on it again.',t:[],all:null,end:'You’re where you meant to be, two hours late. Now you can buy a few things for the flat.'}},

p_leak:{who:'eg',place:'hbath',art:'flood',see:'Water was running out from under the bathroom door. The shower has come off the wall. The plumber, Châang Èg, is here.',say:['Look at the damage, and learn the words for it','Tell the plumber which taps to turn','Get the room dry'],
 q:[L('น้ำมากไหมครับ','náam mâag mái khráb?','Is there a lot of water?'),L('น้ำมาจากตรงไหนครับ','náam maa jàag dtrong nǎi khráb?','Where is the water coming from?')],
 words:[['naam','maag','bpoed','bpid','mai'],['naam','bpoed','bpid','fagbua','c_from','c_under'],['fagbua','toh','leak','bpid','tuam']],
 how:{naam:{art:'flood',do:'Look at the floor',say:L('น้ำ','náam','water')},maag:{art:'flood',do:'Look at the floor',say:L('น้ำมาก','náam mâag','a lot of water')},
  bpoed:{art:'tapon',do:'Turn the tap',say:L('เปิดน้ำ','bpòed náam','turn the water on')},bpid:{art:'tapoff',do:'Turn the tap',say:L('ปิดน้ำ','bpìd náam','turn the water off')},
  mai:{art:'drip',do:'Look at the tap',say:L('ไม่มาก','mâi mâag','not a lot')},fagbua:{tap:'fagbua'},toh:{tap:'toh'},
  c_from:{art:'shower',do:'Look up',say:L('น้ำมาจากฝักบัว','náam maa jàag fàg-bua','The water’s coming from the shower.')},c_under:{art:'under',do:'Look under the basin',say:L('ใต้อ่าง','dtâi àang','under the basin')},
  leak:{art:'under',do:'Look under the basin',say:L('ท่อรั่ว','tôh rûa','The pipe is leaking.')},tuam:{art:'flood',do:'Look at the floor',say:L('น้ำท่วม','náam tûam','It’s flooded.')}},
 play:{title:'You’re in charge',how:'Châang Èg turns every tap in the room, looking for the right one. He does exactly what you tell him.',kind:'say',end:'Everything’s off now except the shower. That one must have a tap of its own.',
  rounds:[[{art:'over',see:'The basin is about to overflow.',q:L('ให้เปิดหรือปิดครับ','hâi bpòed rǔe bpìd khráb?','Shall I turn it on or off?'),o:TAP,is:1,ok:'He turns it off, with a finger’s width to spare.',no:'He turns it up as far as it goes. It fills his toolbox.',bad:'flood',done:'tapoff',mem:'toolbox'},
    {art:'mud',see:'His hands are black with mud, and that tap’s off now.',q:L('ให้เปิดหรือปิดครับ','hâi bpòed rǔe bpìd khráb?','Shall I turn it on or off?'),o:TAP,is:0,done:'clean',ok:'He washes his hands, and they turn out to be quite pink.',no:'It’s off already. He looks at his hands, then at your clean towels.'},
    {art:'hose',see:'The little hose by the toilet has started spraying the ceiling.',q:L('ให้เปิดหรือปิดครับ','hâi bpòed rǔe bpìd khráb?','Shall I turn it on or off?'),o:TAP,is:1,ok:'It drops to the floor, and lies still.',no:'He turns it right up. He’s soaked to the skin, and he thanks you politely.',bad:'soaked',done:'hosedown'}],
   [{art:'over',see:'The basin is about to overflow.',q:L('ให้เปิดหรือปิดครับ','hâi bpòed rǔe bpìd khráb?','Shall I turn it on or off?'),o:TAP,is:1,ok:'He turns it off, with a finger’s width to spare.',no:'He turns it up as far as it goes. It fills his toolbox.',bad:'flood',done:'tapoff',mem:'toolbox'},
    {art:'mud',see:'His hands are black with mud, and that tap’s off now.',q:L('ให้เปิดหรือปิดครับ','hâi bpòed rǔe bpìd khráb?','Shall I turn it on or off?'),o:TAP,is:0,done:'clean',ok:'He washes his hands, and they turn out to be quite pink.',no:'It’s off already. He looks at his hands, then at your clean towels.'},
    {art:'under',see:'There’s a drip under the basin as well.',q:L('น้ำมาจากตรงไหนครับ','náam maa jàag dtrong nǎi khráb?','Where is the water coming from?'),o:[L('จากฝักบัวครับ','jàag fàg-bua khráb','From the shower.'),L('จากใต้อ่างครับ','jàag dtâi àang khráb','From under the basin.')],is:1,ok:'He ties a rag round the pipe. It’s one of your socks.',no:'He climbs up to look at the shower. The basin goes on dripping behind him.'},
    {art:'hose',see:'The little hose by the toilet has started spraying the ceiling.',q:L('ให้เปิดหรือปิดครับ','hâi bpòed rǔe bpìd khráb?','Shall I turn it on or off?'),o:TAP,is:1,ok:'It drops to the floor, and lies still.',no:'He turns it right up. He’s soaked to the skin, and he thanks you politely.',bad:'soaked',done:'hosedown'}],
   [{art:'over',see:'The basin is about to overflow.',q:L('น้ำจะท่วมแล้วครับ ทำยังไงดี','náam jà tûam láew khráb. tam yang-ngai dee?','It’s about to flood. What should I do?'),o:[L('ปิดน้ำก่อนครับ','bpìd náam gòhn khráb','Turn the water off first.'),L('เปิดประตูครับ','bpòed bprà-dtuu khráb','Open the door.')],is:0,ok:'He turns it off, with a finger’s width to spare.',done:'tapoff',no:'He opens the door. The water goes to have a look at the bedroom.',bad:'flood',mem:'toolbox'},
    {art:'under',see:'There’s a drip under the basin as well.',q:L('ท่อรั่วหรือฝักบัวรั่วครับ','tôh rûa rǔe fàg-bua rûa khráb?','Is it the pipe that’s leaking, or the shower?'),o:[L('ท่อรั่วครับ อยู่ใต้อ่าง','tôh rûa khráb. yùu dtâi àang','The pipe. It’s under the basin.'),L('ฝักบัวรั่วครับ','fàg-bua rûa khráb','The shower’s leaking.')],is:0,ok:'He ties a rag round the pipe. It’s one of your socks.',no:'He climbs up to look at the shower. The basin goes on dripping behind him.'},
    {art:'hose',see:'The little hose by the toilet has started spraying the ceiling.',q:L('อันนี้ต้องปิดด้วยไหมครับ','an née dtông bpìd dûay mái khráb?','Do I have to turn this one off as well?'),o:[L('ปิดเลยครับ','bpìd loei khráb','Yes, turn it off now.'),L('ไม่ต้องปิดครับ','mâi dtông bpìd khráb','No, there’s no need.')],is:0,ok:'It drops to the floor, and lies still.',done:'hosedown',no:'He leaves it. He’s soaked to the skin, and he thanks you politely.',bad:'soaked'}]]},
 reply:[{l:L('มากครับ','mâag khráb','Yes, a lot.'),gap:'mâag',not:['bpìd','bpòed'],ask:'He asks if there’s a lot of water. There is.'},{l:L('จากฝักบัวครับ','jàag fàg-bua khráb','From the shower.'),gap:'fàg-bua',not:['bpìd','náam'],ask:'He wants to know where the water’s coming from. Tell him.'}],
 then:[{see:'He’ll ask whether to turn the shower on or off.',art:'shower',ask:'Tell him to turn the water off.',l:TAP[1]},{see:'He’ll ask where the main tap is.',art:'under',new:'Where to turn it off',ask:'Tell him it’s under the basin.',l:L('อยู่ใต้อ่างครับ','yùu dtâi àang khráb','It’s under the basin.')}],
 twist:{who:'jiab',see:'The water’s off. Auntie Jíab has come to help you dry the floor.',back:{toolbox:'Châang Èg is in the corridor, pouring the water out of his toolbox.'},
  t:[{art:'fan',q:L('เปิดพัดลมไหมจ๊ะ','bpòed pád-lom mái já?','Shall I put the fan on?'),o:[[L('เปิดครับ','bpòed khráb','Yes, please. Put it on.'),L('ไม่เปิดครับ','mâi bpòed khráb','No, leave it off.')],[L('เปิดครับ','bpòed khráb','Yes, please. Put it on.'),L('ไม่เปิดครับ','mâi bpòed khráb','No, leave it off.')]],is:0,look:'The floor’s still wet.',ok:'You both stand in front of it. It’s been a long day.',no:'She folds her arms, and you both watch the floor not drying.'},
   {art:'doorcat',q:L('ปิดประตูไหมจ๊ะ','bpìd bprà-dtuu mái já?','Shall I shut the door?'),o:[[L('ไม่ปิดครับ','mâi bpìd khráb','No, leave it open.'),L('ปิดครับ','bpìd khráb','Yes, please. Shut it.')],[L('ไม่ปิดครับ','mâi bpìd khráb','No, leave it open.'),L('ปิดครับ','bpìd khráb','Yes, please. Shut it.')]],is:1,look:'Somebody’s cat is about to walk across your clean floor.',ok:'The cat sits down on the other side of it, and waits.',no:'The cat walks all the way across your clean floor, and then all the way back.'}],
  all:{art:'fan',q:L('เปิดพัดลมแล้วปิดประตูไหมจ๊ะ','bpòed pád-lom láew bpìd bprà-dtuu mái já?','Shall I put the fan on and shut the door?'),look:'The floor’s wet, and you’d like some air in here.',l:L('เปิดพัดลมครับ แต่ไม่ต้องปิดประตู','bpòed pád-lom khráb, dtàe mâi dtông bpìd bprà-dtuu','Put the fan on, please, but there’s no need to shut the door.')},
  end:'The floor’s dry. Châang Èg goes home in one of your T-shirts, and Auntie Jíab takes the cat.'}},

p_pink:{who:'dtim',place:'hlaundry',art:'shirt',see:'Your best white shirt went into the machine white. Bpâa Dtǐm is holding it up, and it isn’t white now.',say:['Look at the shirt, and learn the words for it','Look through the rest of the washing','Wear it out'],
 q:[L('เสื้อเป็นสีชมพูไปแล้ว ขอโทษนะคะ','sûea bpen sěe-chom-puu bpai láew. kǒh-tôhd ná khá','Your shirt has gone pink. I’m sorry.'),L('เสื้อคุณเป็นสีชมพูไปแล้วค่ะ','sûea khun bpen sěe-chom-puu bpai láew khâ','Your shirt has turned pink.')],
 words:[['c_chohb','mai','c_sorry','c_maibpenrai','maag'],['suea','c_colour','siadaai','c_sorry','c_maibpenrai','c_chohb'],['suea','tungtaao','krueangsagpaa','siadaai','sagpaa']],
 how:{c_sorry:{art:'shirt',do:'Listen to her',say:L('ขอโทษค่ะ','kǒh-tôhd khâ','I’m sorry.')},c_maibpenrai:{art:'shirt',do:'Smile at her',say:L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','Never mind.')},
  c_chohb:{art:'shirtlike',do:'Hold it up to the light',say:L('ชอบสีชมพู','chôhb sěe-chom-puu','I like pink.')},mai:{art:'socks',do:'Look at your socks',say:L('ไม่ชอบ','mâi chôhb','I don’t like it.')},
  maag:{art:'shirtlike',do:'Look at it again',say:L('ชอบมาก','chôhb mâag','I like it a lot.')},suea:{tap:'suea'},tungtaao:{tap:'tungtaao'},krueangsagpaa:{tap:'krueangsagpaa'},
  c_colour:{art:'shirt',do:'Look at the shirt',say:L('สีชมพู','sěe-chom-puu','pink')},siadaai:{art:'shirt',do:'Remember it white',say:L('เสียดายจัง','sǐa-daai jang','What a shame.')},sagpaa:{art:'shirt',do:'Think back to this morning',say:L('ซักผ้าแล้ว','ság-pâa láew','The washing’s been done.')}},
 play:{title:'True or not?',how:'It wasn’t only the shirt. Bpâa Dtǐm holds up your clothes one by one, each a new shade of pink, and hopes you like them. Say what you think.',kind:'say',end:'That’s the whole basket. You own a lot of pink now.',
  rounds:[[{art:'hat',see:'It’s much pinker than it was. Do you like it? Either is fine.',q:L('ชอบไหมคะ','chôhb mái khá?','Do you like it?'),o:LIKE,any:['She puts it on your head, and steps back to look.','She tries it on herself, looks in the mirror, and doesn’t give it back.'],mem:'hat'},
    {art:'socks',see:'One is pink. The other one isn’t. Say what you really think.',q:L('ชอบไหมคะ','chôhb mái khá?','Do you like them?'),o:LIKE,any:['She’s so pleased that she promises to do all your socks this way.','She laughs, and hides them behind her back.'],mem:'socks'},
    {art:'towel',see:'It’s only a towel. You have six more.',q:L('ขอโทษค่ะ','kǒh-tôhd khâ','I’m sorry.'),o:NEVER,is:0,ok:'She folds it, and looks a little better.',no:'Now you’ve both said sorry. She says it again. This could go on all day.'}],
   [{art:'hat',see:'It’s much pinker than it was. Do you like it? Either is fine.',q:L('ชอบไหมคะ','chôhb mái khá?','Do you like it?'),o:[L('ชอบสีนี้ครับ','chôhb sěe née khráb','I like this colour.'),L('เสียดายจังครับ','sǐa-daai jang khráb','What a shame.')],any:['She puts it on your head, and steps back to look.','She tries it on herself, looks in the mirror, and doesn’t give it back.'],mem:'hat'},
    {art:'socks',see:'They were a present, and now only one is pink. You’re sorry about it.',q:L('ถุงเท้าเป็นสีชมพูไปแล้วค่ะ','tǔng-táao bpen sěe-chom-puu bpai láew khâ','Your socks have turned pink.'),o:[L('ชอบสีนี้ครับ','chôhb sěe née khráb','I like this colour.'),L('เสียดายจังครับ','sǐa-daai jang khráb','What a shame.')],is:1,ok:'She pats your arm. She thinks so too.',no:'She’s so pleased that she promises to do all your socks this way.'},
    {art:'towel',see:'It’s only a towel. You have six more.',q:L('ขอโทษค่ะ','kǒh-tôhd khâ','I’m sorry.'),o:NEVER,is:0,ok:'She folds it, and looks a little better.',no:'Now you’ve both said sorry. She says it again. This could go on all day.'}],
   [{art:'hat',see:'It’s much pinker than it was. What do you think? Either is fine.',q:L('ชอบหมวกสีนี้ไหมคะ','chôhb mùag sěe née mái khá?','Do you like the hat in this colour?'),o:[L('ชอบครับ สีสวยดี','chôhb khráb. sěe sǔay dee','Yes, it’s a nice colour.'),L('เสียดายครับ ชอบสีเก่ามากกว่า','sǐa-daai khráb. chôhb sěe gào mâag-gwàa','It’s a shame. I liked the old colour more.')],any:['She puts it on your head, and steps back to look.','She tries it on herself, looks in the mirror, and doesn’t give it back.'],mem:'hat'},
    {art:'redsock',see:'She holds up a small red sock. You know it well.',q:L('ถุงเท้าสีแดงอยู่ในเครื่องซักผ้าค่ะ ของใครคะ','tǔng-táao sěe-daeng yùu nai krûeang-ság-pâa khâ. kǒhng krai khá?','There was a red sock in the washing machine. Whose is it?'),o:[L('ของผมเองครับ ขอโทษครับ','kǒhng phǒm ayng khráb. kǒh-tôhd khráb','It’s mine, actually. I’m sorry.'),L('ไม่ใช่ของผมครับ','mâi châi kǒhng phǒm khráb','It isn’t mine.')],is:0,ok:'She’s too kind to say anything. She folds it, very neatly.',no:'She holds up the other one. It was in your drawer.'},
    {art:'towel',see:'The towels are pink as well. She’s ready to start again.',q:L('ซักผ้าใหม่อีกทีไหมคะ','ság-pâa mài ìig tee mái khá?','Shall I do the washing again?'),o:[L('ไม่เป็นไรครับ ไม่ต้องซักแล้ว','mâi-bpen-rai khráb. mâi dtông ság láew','Never mind. There’s no need to wash them again.'),L('ซักอีกทีครับ','ság ìig tee khráb','Yes, one more time, please.')],any:['She looks relieved. So does the machine.','An hour later they’re exactly as pink, and very clean.']}]]},
 reply:[{l:L('ชอบมากครับ','chôhb mâag khráb','Yes, I like it a lot.'),gap:'chôhb',not:['kǒh-tôhd','mâi'],ask:'She’ll ask if you like pink. You do, a lot.'},{l:L('ไม่เป็นไรครับ ผมชอบสีนี้','mâi-bpen-rai khráb. phǒm chôhb sěe née','Never mind. I like this colour.'),gap:'chôhb',not:['sûea','kǒh-tôhd'],ask:'Tell her never mind, and that you like this colour.'}],
 then:[{see:'First, she’ll say sorry about the shirt.',art:'shirt',ask:'Tell her it doesn’t matter.',l:NEVER[0]},{see:'First, she’ll show you what’s happened. Later she’ll offer to wash it again: ság hâi mài.',art:'shirt',new:'Something you can say',ask:'Say what a shame it is.',l:L('เสียดายจังเลยครับ','sǐa-daai jang loei khráb','What a shame.')}],
 twist:{who:'beem',see:'You wear the pink shirt out for coffee. Nóhng Beem is behind the counter.',back:{hat:{yes:'You’ve got the pink hat on as well.',no:'Bpâa Dtǐm is at the next table, in a pink hat you know well.'}},
  t:[{art:'coffee',q:L('ขอโทษค่ะ','kǒh-tôhd khâ','I’m sorry.'),o:[NEVER,NEVER],is:0,look:'She bumps your arm with the tray. Nothing spills.',ok:'She brings you a biscuit anyway.',no:'Now you’ve both said sorry, and the queue is getting longer.'},
   {art:'coffee',q:L('ชอบกาแฟไหมคะ','chôhb gaa-fae mái khá?','Do you like coffee?'),o:[LIKE,LIKE],is:0,look:'This is your third today.',ok:'She’s already making the fourth.',no:'She looks at the two empty cups in front of you, and waits.'}],
  all:{art:'shirt',q:L('ขอโทษค่ะ ชอบเสื้อสีชมพูไหมคะ','kǒh-tôhd khâ. chôhb sûea sěe-chom-puu mái khá?','Sorry. Do you like pink shirts?'),look:'She bumps your arm, and then she sees what you’re wearing.',l:L('ไม่เป็นไรครับ ชอบมากครับ','mâi-bpen-rai khráb. chôhb mâag khráb','Never mind. Yes, I like them a lot.')},
  end:'She says it goes well with the coffee. Nobody asks if it used to be white.'}},

p_card:{who:'pim',place:'bank',art:'atm',see:'This morning the cash machine took your card, thought about it, and wished you a pleasant day. Khun Pim can help.',say:['Work out what happened, and learn the words for it','Go back through your day','Help Khun Naen with her parcel book'],
 q:[L('บัตรหายวันนี้หรือเมื่อวานคะ','bàd hǎai wan-née rǔe mûea-waan khá?','Did you lose the card today or yesterday?'),L('เชิญค่ะ บัตรหายไปตอนไหนคะ','choen khâ. bàd hǎai bpai dtohn nǎi khá?','Come in. When did your card disappear?')],
 words:[['c_yesterday','c_today','c_ao','mai','ngoensod'],['dtuuatm','bad','c_eat','c_yesterday','c_mueagee','c_ja','tohnngoen'],['dtuuatm','tohnngoen','ngoensod','paadbpohd','sensign']],
 how:{c_today:{art:'today',do:'Look at the calendar',say:L('วันนี้','wan-née','today')},c_yesterday:{art:'yesterday',do:'Go back one day',say:L('เมื่อวาน','mûea-waan','yesterday')},
  ngoensod:{art:'notes',do:'Look at the counter',say:L('เงินสด','ngoen-sòd','cash')},c_ao:{art:'notes',do:'Hold out your hand',say:L('เอาเงินสด','ao ngoen-sòd','I’ll take cash.')},mai:{art:'atm',do:'Look at the machine',say:L('ไม่เอา','mâi ao','I don’t want it.')},
  dtuuatm:{tap:'dtuuatm'},bad:{art:'bankcard',do:'Remember what you’ve lost',say:L('บัตรหาย','bàd hǎai','My card’s gone.')},c_eat:{art:'atm',do:'Look at the machine',say:L('ตู้กินบัตร','dtûu gin bàd','The machine’s swallowed the card.')},
  c_mueagee:{art:'today',do:'Look at the time',say:L('เมื่อกี้','mûea-gêe','just now')},c_ja:{art:'notes',do:'Look at the counter',say:L('จะถอนเงิน','jà tǒhn-ngoen','I’m going to take some money out.')},tohnngoen:{art:'notes',do:'Look at the counter',say:L('ถอนเงิน','tǒhn-ngoen','take money out')},
  paadbpohd:{art:'passport',do:'Look in your bag',say:L('มีพาสปอร์ต','mee páad-bpòhd','I have my passport.')},sensign:{art:'passport',do:'Pick up the pen',say:L('เซ็นตรงนี้','sen dtrong-née','Sign here.')}},
 play:{title:'Retrace your day',how:'When did you last have the card? You turn out your pockets on her desk. Today is the 30th. Read each receipt, and put it on the right day.',kind:'say',board:1,end:'There it is. The card went into the machine this morning, and never came out.',
  rounds:[[{art:'slip',d:29,t:'19:40',i:'mohn',see:'A pillow for the new flat.',q:L('วันนี้หรือเมื่อวานคะ','wan-née rǔe mûea-waan khá?','Today or yesterday?'),o:DAY,is:1,ok:'You had the card last night, then.',no:'It isn’t twenty to eight tonight yet. Look at the date.'},
    {art:'slip',see:'A coffee.',q:L('กาแฟเมื่อวานใช่ไหมคะ','gaa-fae mûea-waan châi mái khá?','The coffee was yesterday, wasn’t it?'),o:[L('ใช่ครับ','châi khráb','Yes, it was.'),L('ไม่ใช่ครับ','mâi châi khráb','No, it wasn’t.')],is:1,d:30,t:'08:05',i:'k_gaafaedam',ok:'You still had the card at five past eight, then.',no:'It’s still on your sleeve. Look at the date.'},
    {art:'biscuit',see:'This one is stuck to a biscuit. She holds it out to you.',q:L('เอาไหมคะ','ao mái khá?','Do you want it?'),o:[L('เอาครับ','ao khráb','Yes, please.'),L('ไม่เอาครับ','mâi ao khráb','No, thank you.')],any:['It’s from the train. You eat it, and she waits.','She puts it in a drawer marked “Customers”.']},
    {art:'slip',see:'This one just says “Have a pleasant day”.',q:L('วันนี้หรือเมื่อวานคะ','wan-née rǔe mûea-waan khá?','Today or yesterday?'),o:[L('วันนี้ครับ','wan-née khráb','Today.'),L('เมื่อวานครับ','mûea-waan khráb','Yesterday.')],is:0,d:30,t:'08:20',i:'dtuuatm',ok:'She taps the slip with her pen. Eight twenty.',no:'The ink’s still wet. Look at the date.'}],
   [{art:'slip',d:29,t:'19:40',i:'mohn',see:'A pillow for the new flat.',q:L('ตอนไหนคะ','dtohn nǎi khá?','When was that?'),o:[L('เมื่อกี้ครับ','mûea-gêe khráb','Just now.'),DAY[1]],is:1,ok:'You had the card last night, then.',no:'It isn’t twenty to eight tonight yet. Look at the date.'},
    {art:'slip',d:30,t:'08:05',i:'k_gaafaedam',see:'A coffee. You paid with coins, and felt the card in your pocket.',q:L('ตอนนั้นมีบัตรไหมคะ','dtohn-nán mee bàd mái khá?','Did you have the card then?'),o:[L('มีครับ','mee khráb','Yes, I did.'),L('ไม่มีครับ','mâi mee khráb','No, I didn’t.')],is:0,ok:'She makes a note. You still had it at five past eight.',no:'That comes next. At five past eight it was still in your pocket.'},
    {art:'slip',d:30,t:'08:20',i:'dtuuatm',see:'It’s twenty-two minutes past eight now. This one just says “Have a pleasant day”.',q:L('ตอนไหนคะ','dtohn nǎi khá?','When was that?'),o:[L('เมื่อกี้ครับ','mûea-gêe khráb','Just now.'),DAY[1]],is:0,ok:'She taps the slip with her pen. Two minutes ago.',no:'The ink’s still wet. Look at the date.'}],
   [{art:'slip',see:'A pillow for the new flat. At the bottom it says “card”.',q:L('จ่ายเงินสดหรือจ่ายบัตรคะ','jàai ngoen-sòd rǔe jàai bàd khá?','Did you pay by cash or by card?'),o:[L('จ่ายบัตรครับ','jàai bàd khráb','By card.'),L('จ่ายเงินสดครับ','jàai ngoen-sòd khráb','In cash.')],is:0,d:29,t:'19:40',i:'mohn',ok:'You had the card last night, then.',no:'You’d need a lot of coins for a pillow like that. Read the bottom line again.'},
    {art:'slip',see:'It’s twenty-two minutes past eight now. This one just says “Have a pleasant day”.',q:L('ถอนเงินได้ไหมคะ','tǒhn-ngoen dâai mái khá?','Did you manage to take any money out?'),o:[L('ไม่ได้ครับ ตู้กินบัตร','mâi dâai khráb. dtûu gin bàd','No, the machine swallowed my card.'),L('ได้ครับ ได้เงินสดมาแล้ว','dâai khráb. dâai ngoen-sòd maa láew','Yes, I got some cash.')],is:0,d:30,t:'08:20',i:'dtuuatm',ok:'She looks past you at the machine. It looks quite innocent.',no:'She’s pleased for you, and says goodbye. You’re still at the desk.'},
    {art:'passport',see:'You’ll have to sign for a new card. She slides a pen across.',q:L('มีพาสปอร์ตไหมคะ','mee páad-bpòhd mái khá?','Have you got your passport?'),o:[L('มีครับ เซ็นตรงไหนครับ','mee khráb. sen dtrong nǎi khráb?','Yes. Where do I sign?'),L('ไม่มีครับ อยู่ในตู้เอทีเอ็ม','mâi mee khráb. yùu nai dtûu-ay-tee-em','No, it’s in the cash machine.')],is:0,ok:'Here, here, here, and once more for luck.',no:'She looks at the machine with new respect. Then she looks at the passport in your hand.'}]]},
 reply:[{l:DAY[0],gap:'wan-née',not:['mûea-waan','ngoen-sòd'],ask:'She’ll ask when you lost it. It was today.'},{l:L('เมื่อกี้ครับ ตู้เอทีเอ็มกินบัตรผม','mûea-gêe khráb. dtûu-ay-tee-em gin bàd phǒm','Just now. The cash machine has swallowed my card.'),gap:'gin',not:['jà','tǒhn-ngoen'],ask:'It was just now. The cash machine swallowed your card. Tell her.'}],
 then:[{see:'She’ll offer you some cash. You’ll need some for the party.',art:'notes',ask:'Say you’ll take some cash.',l:L('เอาเงินสดครับ','ao ngoen-sòd khráb','Yes, some cash, please.')},{see:'She’ll ask how much you want to take out. Listen for tâo-rài, “how much”.',art:'notes',new:'How much to ask for',ask:'Say you’d like to take out five thousand.',l:L('จะถอนเงินห้าพันครับ','jà tǒhn-ngoen hâa pan khráb','I’d like to withdraw five thousand.')}],
 twist:{who:'naen',see:'Khun Naen stops you on your way back in. She’s writing up her parcel book. There’s a box for Auntie Jíab on the desk, and nobody knows when it came.',
  t:[{art:'boxcat',q:L('พัสดุมาวันนี้หรือเมื่อวานคะ','pád-sà-dù maa wan-née rǔe mûea-waan khá?','Did the parcel come today or yesterday?'),o:[DAY,DAY],is:1,look:'It was there when you got home last night. So was the cat.',ok:'She writes down the date, and then “1 cat”.',no:'She looks at the cat, which has clearly been there all night.'},
   {art:'coffee',q:L('เอากาแฟไหมคะ','ao gaa-fae mái khá?','Would you like a coffee?'),o:[TAKE,TAKE],any:['She slides it across the desk, with a biscuit that looks familiar.','She drinks it herself, and offers the cat a biscuit.'],look:'She’s made one too many. It’s up to you.'}],
  all:{art:'boxcat',q:L('พัสดุมาวันนี้หรือเมื่อวานคะ แล้วเอากาแฟไหม','pád-sà-dù maa wan-née rǔe mûea-waan khá? láew ao gaa-fae mái?','Did the parcel come today or yesterday? And would you like a coffee?'),look:'It was there last night, with the cat on it. She’s made one coffee too many.',l:L('มาเมื่อวานครับ เอากาแฟครับ','maa mûea-waan khráb. ao gaa-fae khráb','It came yesterday. And yes, a coffee, please.')},
  end:'She writes it down in her best handwriting. You have cash, a coffee, and still no lantern for the party.'}},

p_chair:{who:'dtay',place:'hliving',art:'broken',see:'Dtây came to see the flat, and sat down on your only chair, instead of the sofa. Now it’s in pieces, and Dtây is on the floor.',say:['Look at the chair, and learn the words for it','Try out some other chairs','Walk to the shops'],
 q:[L('เก้าอี้เก่าหรือใหม่','gâo-êe gào rǔe mài?','Was the chair old or new?'),L('โอ๊ย ขอโทษนะ เก้าอี้หักแล้ว','óhy, kǒh-tôhd ná. gâo-êe hàg láew','Ow! Sorry, the chair’s broken.')],
 tips:{c_new:['Three that sound alike','Only the tune is different. Listen to each one a few times.',[L('ใหม่','mài','new, and low'),L('ไม่','mâi','not, and falling'),L('ไหม','mái','makes it a question, and high')]]},
 words:[['gaoii','c_old_thing','c_new','sue','bpai','mai'],['gaoii','hag',JEB,'c_old_thing','c_new','sue'],['gaoii','hag','sohfaa','sohm','sue']],
 how:{gaoii:{art:'broken',do:'Look at what’s left of it',say:L('เก้าอี้','gâo-êe','chair')},c_old_thing:{art:'old',do:'Look at it closely',say:L('เก้าอี้เก่า','gâo-êe gào','an old chair')},c_new:{art:'new',do:'Think of a better one',say:L('เก้าอี้ใหม่','gâo-êe mài','a new chair')},
  sue:{art:'sold',do:'Imagine it’s yours',say:L('ซื้อเก้าอี้','súe gâo-êe','buy a chair')},bpai:{art:'new',do:'Think of the shop',say:L('ไปซื้อ','bpai súe','go and buy it')},mai:{art:'old',do:'Look at the old one again',say:L('ไม่ใหม่','mâi mài','not new')},
  hag:{art:'broken',do:'Look at the leg',say:L('เก้าอี้หัก','gâo-êe hàg','The chair’s snapped.')},[JEB.th]:{art:'broken',do:'Look at Dtây',say:L('เจ็บไหม','jèb mái?','Are you hurt?')},
  sohfaa:{tap:'sohfaa'},sohm:{art:'old',do:'Get the tape out',say:L('ซ่อมเก้าอี้','sôhm gâo-êe','mend a chair')}},
 play:{title:'True or not?',how:'Auntie Jíab has lent you three chairs to try. Dtây wants to sit down, and would like to know what’s safe.',kind:'say',end:'They all have to go back to Auntie Jíab tonight, and the cat goes with them. You still need a chair of your own.',
  rounds:[[{art:'old',see:'It’s held together with tape.',q:L('เก้าอี้ใหม่','gâo-êe mài','It’s a new chair.'),o:AGE,is:1,ok:'Dtây takes one look at the tape, and stays standing.',no:'Dtây sits down hard. Now there are two broken chairs.',bad:'broken'},
    {art:'new',see:'The price is still on it. Dtây has stopped trusting chairs.',q:L('เก้าอี้เก่าใช่ไหม','gâo-êe gào châi mái?','It’s an old chair, isn’t it?'),o:[L('ใช่ครับ','châi khráb','Yes, it is.'),L('ไม่ใช่ครับ','mâi châi khráb','No, it isn’t.')],is:1,ok:'Dtây sits down very slowly. It holds.',no:'Dtây won’t go near it, and sits on a suitcase. Look at the price tag.'},
    {art:'cat',see:'It hasn’t been moved for years. Neither has the cat.',q:L('เก้าอี้เก่าใช่ไหม','gâo-êe gào châi mái?','It’s an old chair, isn’t it?'),o:[L('ใช่ครับ','châi khráb','Yes, it is.'),L('ไม่ใช่ครับ','mâi châi khráb','No, it isn’t.')],is:0,ok:'The cat opens one eye. The chair creaks.',no:'Dtây sits down. The cat was there first, and says so.',mem:'cat'}],
   [{art:'old',see:'It’s held together with tape.',q:L('เก้าอี้ใหม่','gâo-êe mài','It’s a new chair.'),o:AGE,is:1,ok:'Dtây takes one look at the tape, and stays standing.',no:'Dtây sits down hard. Now there are two broken chairs.',bad:'broken'},
    {art:'new',see:'The price is still on it.',q:L('เก้าอี้นี้จะหักไหม','gâo-êe née jà hàg mái?','Will this chair break?'),o:[L('ไม่หักครับ','mâi hàg khráb','No, it won’t.'),L('หักแล้วครับ','hàg láew khráb','It’s broken already.')],is:0,ok:'Dtây sits down very slowly. It holds.',no:'Dtây won’t go near it, and sits on a suitcase. Look again.'},
    {art:'cat',see:'Dtây sits on the cat’s chair. You hear a hiss, and a shout.',q:L('โอ๊ย','óhy','Ow!'),o:[L('เจ็บไหมครับ','jèb mái khráb?','Are you hurt?'),L('ซื้อไหมครับ','súe mái khráb?','Shall we buy it?')],is:0,ok:'It’s only a scratch. The cat looks quite pleased.',no:'Dtây doesn’t want to buy the chair, or the cat. Ask about the shout.'}],
   [{art:'old',see:'It’s held together with tape.',q:L('เก้าอี้ตัวนี้ซ่อมแล้วใช่ไหม','gâo-êe dtua née sôhm láew châi mái?','This chair’s been mended, hasn’t it?'),o:[L('ซ่อมแล้ว แต่อย่าเพิ่งนั่ง','sôhm láew, dtàe yàa pôeng nâng','It has, but don’t sit on it yet.'),L('ไม่ต้องซ่อม เก้าอี้ใหม่','mâi dtông sôhm, gâo-êe mài','It doesn’t need it. It’s a new chair.')],is:0,ok:'Dtây takes one look at the tape, and stays standing.',no:'Dtây sits down hard. Now there are two broken chairs.',bad:'broken'},
    {art:'new',see:'The price is still on it. Dtây thinks you should keep it.',q:L('ตัวนี้ซื้อเลยไหม','dtua née súe loei mái?','Shall we just buy this one?'),o:[L('ซื้อเลย','súe loei','Yes, let’s.'),L('ยังไม่ซื้อ แพงไป','yang mâi súe. paeng bpai','Not yet. It’s too expensive.')],any:['Auntie Jíab says it isn’t for sale. It was a present from her sister.','Dtây takes the price tag off, so that nobody can tell.']},
    {art:'cat',see:'Dtây sits on the cat’s chair. You hear a hiss, and a shout.',q:L('โอ๊ย เก้าอี้หักอีกแล้วเหรอ','óhy, gâo-êe hàg ìig láew rǒe?','Ow! Has the chair broken again?'),o:[L('เก้าอี้ไม่ได้หัก แมวกัด','gâo-êe mâi dâai hàg. maew gàd','The chair hasn’t broken. The cat bit you.'),L('หักอีกแล้ว','hàg ìig láew','Yes, again.')],is:0,ok:'It’s only a scratch. The cat looks quite pleased.',no:'Dtây feels around for the pieces. The cat bites again.'}]]},
 reply:[{l:L('เก่าครับ','gào khráb','It was old.'),gap:'gào',not:['súe','gâo-êe'],ask:'Dtây feels bad about the chair. Say it was old.'},{l:L('ไม่เป็นไร เจ็บไหม','mâi-bpen-rai. jèb mái?','Never mind. Are you hurt?'),gap:'jèb',not:['súe','gào'],ask:'Tell Dtây never mind, and ask about that fall.'}],
 then:[{see:'Dtây will want to go and buy a new one. You can say yes with two words you know.',art:'new',new:'Two words together',ask:'Say yes, let’s go and buy it.',l:L('ไปซื้อครับ','bpai súe khráb','Yes, let’s go and buy it.')},{see:'Dtây will say you have to buy a new one.',art:'new',new:'Something you can suggest',ask:'Suggest going to buy one together.',l:L('ไปซื้อด้วยกันไหม','bpai súe dûay-gan mái?','Shall we go and buy one together?')}],
 twist:{who:'dtay',see:'You walk to the shops together. Dtây has something to say about everything.',
  t:[{art:'shirt',q:L('เสื้อใหม่เหรอ','sûea mài rǒe?','Is that a new shirt?'),o:[AGE,AGE],is:1,look:'It’s the one that used to be white.',ok:'Dtây says pink suits you.',no:'Dtây feels the sleeve, and finds a very old soup stain.'},
   {art:'sofa',q:L('ซื้อโซฟาไหม','súe soh-faa mái?','Shall we buy a sofa?'),o:[BUY,BUY],is:1,look:'It costs ninety thousand baht, and you have a sofa already. You came for a chair.',ok:'Dtây gets up again, slowly.',no:'The assistant finds you a chair to sit on while you add up the total. It’s a very nice chair. It isn’t for sale.'}],
  all:{art:'sofa',q:L('เสื้อใหม่เหรอ ซื้อโซฟาไหม','sûea mài rǒe? súe soh-faa mái?','Is that a new shirt? Shall we buy a sofa?'),look:'The shirt’s the one that used to be white. The sofa costs ninety thousand baht.',l:L('เปล่าครับ เสื้อเก่า ไม่ซื้อโซฟาครับ','bplào khráb. sûea gào. mâi súe soh-faa khráb','No, it’s an old shirt. And we’re not buying a sofa.')},
  end:'The sofa stays in the shop. There isn’t a chair in the place you can afford, so you look for something else to cheer the flat up.'}},

hbed:{also:{'hǎai':'gone, so better','bpùay':'ill'},who:'jiab',place:'hbed',art:'fever',see:'You were going to send out the invitations tonight. Instead you’re in bed, shivering. Auntie Jíab from next door rings.',say:['Work out how you feel, and learn the words for it','Get it across to Auntie Jíab','Talk to Dtây the next morning'],
 q:[L('ป่วยเหรอลูก','bpùay rǒe lûug?','Are you ill, dear?'),L('เป็นยังไงบ้างลูก ไม่สบายเหรอ','bpen yang-ngai bâang lûug? mâi sà-baai rǒe?','How are you, dear? Not feeling well?')],
 tips:{[NOTD.rom]:['Two jobs for mâi dâai','By itself it’s “it doesn’t” or “can’t”. In front of another word it’s “didn’t” or “am not”.',[L('ไม่ได้','mâi dâai','it doesn’t; can’t'),L('ไม่ได้กิน','mâi dâai gin','didn’t eat'),L('ไม่ได้ป่วย','mâi dâai bpùay','am not ill')]]},
 words:[['c_ill',NOTD,'c_eat','c_yang','c_laewalready'],['bpenkai','c_ill','c_eat','c_yang','c_laewalready',NOTD],['bpenkai','jebkoh','naammuuglai','nohnmailab','pagpohn']],
 how:{c_ill:{art:'fever',do:'Take your temperature',say:L('ป่วย','bpùay','ill')},c_eat:{art:'empty',do:'Think of last night’s supper',say:L('กินข้าว','gin kâaw','eat a meal')},c_yang:{art:'full',do:'Look at the bowl',say:L('ยังไม่กิน','yang mâi gin','not eating yet')},
  c_laewalready:{art:'glass',do:'Look at your glass',say:L('กินน้ำแล้ว','gin náam láew','I’ve drunk my water.')},[NOTD.th]:{head:'A new job for two words you know',art:'full',do:'Look at the bowl',say:L('ไม่ได้กิน','mâi dâai gin','I didn’t eat.')},
  bpenkai:{art:'fever',do:'Take your temperature',say:L('เป็นไข้','bpen-kâi','I’ve got a fever.')},jebkoh:{art:'fever',do:'Try to swallow',say:L('เจ็บคอ','jèb-koh','My throat hurts.')},naammuuglai:{art:'tissues',do:'Reach for the tissues',say:L('น้ำมูกไหล','nám-mûug-lǎi','My nose is running.')},
  nohnmailab:{art:'clock',do:'Look at the clock',say:L('นอนไม่หลับ','nohn-mâi-làb','I can’t sleep.')},pagpohn:{art:'clock',do:'Close your eyes',say:L('พักผ่อน','pág-pòhn','rest')}},
 play:{title:'Get it across',how:'Auntie Jíab can’t see you down the phone, so she has to guess. Look at the picture, and tell her how things are. She has a big pan of porridge ready.',kind:'say',end:'She’s heard enough. The porridge is on its way.',
  rounds:[[{art:'fever',see:'Your thermometer says 38.9.',q:L('สบายดีไหมลูก','sà-baai-dee mái lûug?','Are you well, dear?'),o:ILL,is:0,ok:'She turns the heat up under the porridge.',mem:'dance',no:'She’s glad. She’ll see you in the park for dancing, then, at six in the morning. Look at the number.'},
    {art:'full',see:'You haven’t touched your rice.',q:L('กินข้าวหรือยังลูก','gin kâaw rǔe yang lûug?','Have you eaten yet, dear?'),o:EATEN,is:1,ok:'She adds another handful of rice.',no:'She’s so pleased. She puts the lid on the pan, and turns off the kitchen light. Look at your bowl.'},
    {art:'glass',see:'You’ve finished your water.',q:L('กินน้ำหรือยังลูก','gin náam rǔe yang lûug?','Have you had some water yet, dear?'),o:EATEN,is:0,ok:'She says you’re a good patient.',no:'She sends somebody round with six litres of it. Look at your glass.'}],
   [{art:'fever',see:'Your thermometer says 38.9.',q:L('สบายดีไหมลูก','sà-baai-dee mái lûug?','Are you well, dear?'),o:[L('เป็นไข้ครับ','bpen-kâi khráb','I’ve got a fever.'),ILL[1]],is:0,ok:'She turns the heat up under the porridge.',mem:'dance',no:'She’s glad. She’ll see you in the park for dancing, then, at six in the morning. Look at the number.'},
    {art:'full',see:'You haven’t touched your rice.',q:L('กินข้าวแล้วใช่ไหมลูก','gin kâaw láew châi mái lûug?','You’ve eaten, haven’t you, dear?'),o:[EATEN[0],L('ยังไม่ได้กินครับ','yang mâi dâai gin khráb','No, not yet.')],is:1,ok:'She adds another handful of rice.',no:'She’s so pleased. She puts the lid on the pan, and turns off the kitchen light. Look at your bowl.'},
    {art:'glass',see:'You’ve finished your water.',q:L('กินน้ำหรือยังลูก','gin náam rǔe yang lûug?','Have you had some water yet, dear?'),o:EATEN,is:0,ok:'She says you’re a good patient.',no:'She sends somebody round with six litres of it. Look at your glass.'}],
   [{art:'tissues',see:'Your throat is fine. Your nose isn’t. This is the second box.',q:L('เจ็บคอเหรอลูก','jèb-koh rǒe lûug?','Is it a sore throat, dear?'),o:[L('ไม่เจ็บครับ แต่น้ำมูกไหล','mâi jèb khráb, dtàe nám-mûug-lǎi','It isn’t sore, but my nose is running.'),L('เจ็บคอมากครับ','jèb-koh mâag khráb','Yes, very sore.')],is:0,ok:'She says to breathe over the porridge first, and then eat it.',no:'She sends round honey, lemon, and a scarf for a much longer neck. You blow your nose on it.'},
    {art:'clock',see:'It’s ten past three. It was ten past three the last time you looked.',q:L('เมื่อคืนนอนหลับดีไหมลูก','mûea-kuen nohn làb dee mái lûug?','Did you sleep well last night, dear?'),o:[L('นอนไม่หลับเลยครับ','nohn-mâi-làb loei khráb','I couldn’t sleep at all.'),L('หลับดีครับ','làb dee khráb','Yes, I slept well.')],is:0,ok:'She’ll be quiet in the mornings, then. She’ll tell her radio as well.',no:'She’s glad. She’ll ring again at five, since you’re such a good sleeper.'},
    {art:'fever',see:'Your thermometer says 38.9.',q:L('พรุ่งนี้ไปเต้นกับป้าไหมลูก','prûng-née bpai dtên gàb bpâa mái lûug?','Will you come dancing with me tomorrow, dear?'),o:[L('ไม่ไหวครับ ขอพักผ่อนก่อน','mâi wǎi khráb. kǒh pág-pòhn gòhn','I’m not up to it. Let me rest first.'),L('ไปครับ เจอกันตอนเช้า','bpai khráb. joe gan dtohn cháo','Yes. See you in the morning.')],is:0,ok:'She turns the heat up under the porridge.',mem:'dance',no:'She’s glad. It’s at six, in the park, and there are costumes. Look at the thermometer.'}]]},
 reply:[{l:ILL[0],gap:'bpùay',not:['láew','gin'],ask:'She asks if you’re ill. You are.'},{l:L('ผมเป็นไข้ครับ','phǒm bpen-kâi khráb','I’ve got a fever.'),gap:'bpen-kâi',not:['gin','láew'],ask:'She asks how you are. Tell her you have a fever.'}],
 then:[{see:'She’ll ask if you’ve eaten yet. You haven’t.',art:'full',ask:'Tell her not yet.',l:EATEN[1]},{see:'She’ll ask if you’ve eaten yet. You haven’t.',art:'full',ask:'Tell her you haven’t eaten yet.',l:L('ยังไม่ได้กินครับ','yang mâi dâai gin khráb','No, not yet.')}],
 twist:{who:'dtay',see:'It’s the next morning, and you feel a little better. Dtây rings to check on you.',back:{dance:'Auntie Jíab was at the door at six, in her dancing shoes.'},
  t:[{art:'empty',q:L('กินข้าวหรือยัง','gin kâaw rǔe yang?','Have you eaten yet?'),o:[EATEN,EATEN],is:0,look:'There isn’t a drop of porridge left.',ok:'Dtây is impressed. It was a big pan.',no:'Dtây offers to ask for more. You can hear Auntie Jíab through the wall, lighting the stove.'},
   {art:'fever',q:L('หายป่วยหรือยัง','hǎai bpùay rǔe yang?','Are you better yet?'),o:[[L('หายแล้วครับ','hǎai láew khráb','Yes, I’m better now.'),EATEN[1]],[L('หายแล้วครับ','hǎai láew khráb','Yes, I’m better now.'),EATEN[1]]],is:1,look:'Your thermometer still says 38.9.',ok:'Dtây tells you to stay exactly where you are.',no:'Dtây is glad, because there’s something heavy to carry upstairs. Look at the thermometer.'}],
  all:{art:'fever',q:L('กินข้าวหรือยัง หายป่วยหรือยัง','gin kâaw rǔe yang? hǎai bpùay rǔe yang?','Have you eaten yet? Are you better yet?'),look:'The bowl’s empty, but your thermometer still says 38.9.',l:L('กินข้าวแล้ว แต่ยังไม่หายครับ','gin kâaw láew, dtàe yang mâi hǎai khráb','I’ve eaten, but I’m not better yet.')},
  end:'You try to say goodbye, and cough instead. That’s new. Dtây will send the invitations. You’ll need some cough medicine.'}},

p_med:{also:{'hǔa':'head','fan':'tooth'},who:'aem',place:'pharm',art:'box',see:'You asked for cough medicine, paid, and went home. Then Dtây read you the box. It’s for an upset stomach, so here you are again.',say:['Read the box, and learn the words for it','Find the right box','Help Auntie Jíab at the counter'],
 q:[L('ไอหรือปวดท้องคะ','ai rǔe bpùad tóhng khá?','Is it a cough or a stomach ache?'),L('อ้าว ใครท้องเสียคะ','âaw, krai tóhng-sǐa khá?','Oh, who has the upset stomach?')],
 words:[['aicough','c_ache','c_belly','c_medicine','c_eat','c_yang'],['aicough','tohngsia','c_ache','c_medicine','c_eat','mai','mee'],['aicough','yaagaeai','tohngsia','kuenkohng','langaahaan']],
 how:{aicough:{art:'cough',do:'Try to explain',say:L('ไอ','ai','cough')},c_belly:{art:'belly',do:'Look at the box',say:L('ท้อง','tóhng','belly')},c_ache:{art:'belly',do:'Look at the box',say:L('ปวดท้อง','bpùad tóhng','a stomach ache')},c_medicine:{art:'box',do:'Pick up the box',say:L('ยา','yaa','medicine')},
  c_eat:{art:'box',do:'Look at the box',say:L('กินยา','gin yaa','take medicine')},c_yang:{art:'box',do:'Look inside the box',say:L('ยังไม่ได้กินยา','yang mâi dâai gin yaa','I haven’t taken any medicine yet.')},
  tohngsia:{art:'belly',do:'Look at the box',say:L('ยาแก้ท้องเสีย','yaa-gâe tóhng-sǐa','medicine for an upset stomach')},mai:{art:'belly',do:'Shake your head',say:L('ไม่ได้ท้องเสีย','mâi dâai tóhng-sǐa','I don’t have an upset stomach.')},mee:{art:'box',do:'Look at the counter',say:L('มียา','mee yaa','There’s some medicine.')},
  yaagaeai:{tap:'yaagaeai'},kuenkohng:{art:'box',do:'Put the box on the counter',say:L('คืนของได้ไหม','kuen-kǒhng dâai mái?','Can I return something?')},langaahaan:{art:'box',do:'Read the label',say:L('กินหลังอาหาร','gin lǎng-aa-hǎan','Take it after meals.')}},
 play:{title:'Detective',how:'Khun Aem puts four boxes on the counter. You have a cough. She tells you what some of them are for. Tap the one she means, to rule it out, until one is left.',kind:'out',left:'cough',end:'One box left. It has a cough on it, and so do you. After last time, Khun Aem wants to be quite sure.',
  rounds:[[{art:'boxes',q:L('นี่ยาแก้ปวดท้องค่ะ','nêe yaa-gâe bpùad tóhng khâ','This is for a stomach ache.'),hit:'belly',ok:'That’s the one you took home. Out it goes.'},
    {art:'boxes',q:L('นี่ยาแก้ปวดหัวค่ะ','nêe yaa-gâe bpùad hǔa khâ','This is for a headache.'),hit:'head',ok:'You’ll need that later, if this goes on. Not now.'},
    {art:'boxes',q:L('นี่ยาแก้ปวดฟันค่ะ','nêe yaa-gâe bpùad fan khâ','This is for toothache.'),hit:'tooth',ok:'You check with your tongue. All fine.'}],
   [{art:'boxes',q:L('นี่ยาแก้ท้องเสียค่ะ','nêe yaa-gâe tóhng-sǐa khâ','This is for an upset stomach.'),hit:'belly',ok:'That’s the one you took home. Out it goes.'},
    {art:'boxes',q:L('นี่ยาแก้ปวดหัวค่ะ','nêe yaa-gâe bpùad hǔa khâ','This is for a headache.'),hit:'head',ok:'You’ll need that later, if this goes on. Not now.'},
    {art:'boxes',q:L('นี่ยาแก้ปวดฟันค่ะ','nêe yaa-gâe bpùad fan khâ','This is for toothache.'),hit:'tooth',ok:'You check with your tongue. All fine.'}],
   [{art:'boxes',q:L('กล่องนี้แก้ท้องเสียค่ะ กินหลังอาหาร','glòhng née gâe tóhng-sǐa khâ. gin lǎng-aa-hǎan','This box is for an upset stomach. You take it after meals.'),hit:'belly',ok:'That’s the one you took home. Out it goes.'},
    {art:'boxes',q:L('อันนี้แก้ปวดหัวค่ะ กินตอนนอนได้','an née gâe bpùad hǔa khâ. gin dtohn nohn dâai','This one’s for headaches. You can take it at bedtime.'),hit:'head',ok:'You’ll need that later, if this goes on. Not now.'},
    {art:'boxes',q:L('อันนี้ไม่ใช่ยาแก้ไอนะคะ แก้ปวดฟันค่ะ','an née mâi châi yaa-gâe-ai ná khá. gâe bpùad fan khâ','This one isn’t cough medicine. It’s for toothache.'),hit:'tooth',ok:'You check with your tongue. All fine.',no:'She said what it isn’t first, and then what it is. Listen again.'}]]},
 reply:[{art:'cough',l:L('ไอครับ','ai khráb','A cough.'),gap:'ai',not:['yaa','tóhng'],ask:'She’ll ask what’s wrong. You have a cough.'},{art:'cough',l:L('ไม่มีใครครับ ผมไอ','mâi mee krai khráb. phǒm ai','Nobody. I’ve got a cough.'),gap:'ai',not:['yaa','tóhng-sǐa'],ask:'Nobody has an upset stomach. You have a cough. Tell her.'}],
 then:[{see:'She’ll ask if you’ve taken any of the wrong medicine. You haven’t.',art:'box',ask:'Tell her not yet.',l:EATEN[1]},{see:'She’ll give you the right one.',art:'cough',new:'Something to ask',ask:'Ask when to take it.',l:L('กินตอนไหนครับ','gin dtohn nǎi khráb?','When do I take it?')}],
 twist:{who:'jiab',see:'Auntie Jíab is at the counter too. She’s left her glasses at home, and all the boxes look the same to her.',
  t:[{art:'boxes',p:{kind:'out',ask:'Tap the box she needs',rounds:[[]]},q:L('ป้าปวดฟันจ้ะ','bpâa bpùad fan jâ','I’ve got toothache.'),hit:'tooth',look:'She holds on to your arm, and tells you what’s wrong with her.',ok:'She’s very grateful. She was about to buy the one for stomachs.',no:'She shakes it, and shakes her head. Listen again.'},
   {art:'spoon',q:L('กินยาหรือยังจ๊ะ','gin yaa rǔe yang já?','Have you taken your medicine yet?'),o:[EATEN,EATEN],is:0,look:'You’ve just had a spoonful. It tasted of cherries and floor polish.',ok:'She nods. She can smell it from there.',no:'She pours you another, and watches until you’ve swallowed it.'}],
  all:{art:'spoon',q:L('ปวดท้องเหรอ กินยาหรือยังจ๊ะ','bpùad tóhng rǒe? gin yaa rǔe yang já?','Is it your stomach? Have you taken your medicine yet?'),look:'It’s a cough, not your stomach. You’ve just had a spoonful of the new bottle.',l:L('ไม่ได้ปวดท้องครับ ผมไอ กินยาแล้วครับ','mâi dâai bpùad tóhng khráb. phǒm ai. gin yaa láew khráb','It isn’t my stomach. I’ve got a cough. I’ve taken my medicine.')},
  end:'She says what you need is more porridge. She’ll bring some round tonight, with something special in it.'}},

p_rash:{who:'ploi',place:'clinic',art:'spots',see:'Auntie Jíab’s rice porridge was delicious, and you ate nearly all of it. An hour later you’re covered in red spots.',say:['Look at the spots, and learn the words for it','Go back over what you ate','Face Auntie Jíab'],
 q:[L('คันไหมคะ','kan mái khá?','Are you itchy?'),L('คันมากไหมคะ','kan mâag mái khá?','Is it very itchy?')],
 tips:{[NOTD.rom]:['Did you, or will you?','dâai in front of a word asks if it happened. Without it, somebody may be offering.',[L('ได้กินไหม','dâai gin mái?','did you eat it?'),L('กินไหม','gin mái?','will you have some?'),L('ไม่ได้กิน','mâi dâai gin','didn’t eat')]]},
 words:[['c_eat','kai',KAN,NOTD,GUNG,'maag'],[KAN,'maag','c_eat','gunghaeng','pae',NOTD],['pueen','pae','gunghaeng','pill','pagpohn']],
 how:{[KAN.th]:{art:'spots',do:'Look at your arm',say:L('คัน','kan','itchy')},maag:{art:'spots',do:'Look at your other arm',say:L('คันมาก','kan mâag','very itchy')},c_eat:{art:'egg',do:'Think back to supper',say:L('กินไข่','gin kài','I ate eggs.')},kai:{art:'egg',do:'Think back to supper',say:L('ไข่','kài','egg')},
  [GUNG.th]:{art:'shrimp',do:'Look at the bottom of the bowl',say:L('กุ้ง','gûng','shrimp')},[NOTD.th]:{art:'fish',do:'Look at what you left',say:L('ไม่ได้กิน','mâi dâai gin','I didn’t eat it.')},
  gunghaeng:{art:'shrimp',do:'Look at the bottom of the bowl',say:L('กุ้งแห้ง','gûng-hâeng','dried shrimp')},pae:{art:'spots',do:'Put two and two together',say:L('แพ้กุ้ง','páe gûng','allergic to shrimp')},pueen:{art:'spots',do:'Look at your arm',say:L('มีผื่น','mee pùen','I have a rash.')},pill:{tap:'pill'},pagpohn:{art:'spots',do:'Sit down for a moment',say:L('พักผ่อน','pág-pòhn','rest')}},
 play:{title:'Retrace your day',how:'Doctor Ploi goes back over everything you had for supper. Look at each dish, and tell her if you ate it.',kind:'say',board:1,end:'She puts her pen down. She’s found it.',
  rounds:[[{art:'egg',see:'There’s nothing left but a bit of yolk.',q:L('ได้กินไข่ไหมคะ','dâai gin kài mái khá?','Did you eat any egg?'),o:ATE,is:0,ok:'She writes it down. It isn’t the eggs.',no:'She looks at the yolk on your collar, and waits.'},
    {ate:0,art:'fish',see:'You left this. It was looking at you.',q:L('ได้กินปลาไหมคะ','dâai gin bplaa mái khá?','Did you eat any fish?'),o:ATE,is:1,ok:'She crosses it out.',mem:'fish',no:'She writes down “fish”, and underlines it twice. Look at the plate. It’s all still there.'},
    {art:'shrimp',see:'There are three left at the bottom of the bowl. There used to be a lot more.',q:L('ได้กินกุ้งไหมคะ','dâai gin gûng mái khá?','Did you eat any shrimp?'),o:ATE,is:0,ok:'She looks at the spots, then at the bowl, then at you.',no:'She crosses shrimp off the list. Your ears start to itch.'}],
   [{art:'egg',see:'There’s nothing left but a bit of yolk.',q:L('ได้กินไข่ไหมคะ','dâai gin kài mái khá?','Did you eat any egg?'),o:[L('กินครับ','gin khráb','Yes, I ate some.'),L('ไม่ได้กินไข่ครับ','mâi dâai gin kài khráb','I didn’t eat any egg.')],is:0,ok:'She writes it down. It isn’t the eggs.',no:'She looks at the yolk on your collar, and waits.'},
    {ate:0,art:'fish',see:'You left this. It was looking at you.',q:L('ได้กินปลาไหมคะ','dâai gin bplaa mái khá?','Did you eat any fish?'),o:[L('กินครับ','gin khráb','Yes, I ate some.'),L('ไม่ได้กินปลาครับ','mâi dâai gin bplaa khráb','I didn’t eat the fish.')],is:1,ok:'Then it can’t be the fish. She crosses it out.',mem:'fish',no:'She writes down “fish”, and underlines it twice. Look at the plate. It’s all still there.'},
    {art:'shrimp',see:'There are three left at the bottom of the bowl. There used to be a lot more.',q:L('ในข้าวต้มมีอะไรคะ','nai kâaw-dtôm mee à-rai khá?','What was in the porridge?'),o:[L('กุ้งแห้งครับ','gûng-hâeng khráb','Dried shrimp.'),L('ไม่มีอะไรครับ','mâi mee à-rai khráb','Nothing.')],is:0,ok:'She looks at the spots, then at the bowl, then at you.',no:'Three small pink shrimp look up at you both.'},
    {art:'spots',see:'She’s nearly sure now. She’d like to hear it from you.',q:L('แพ้อะไรคะ','páe à-rai khá?','What are you allergic to?'),o:[L('แพ้กุ้งครับ','páe gûng khráb','I’m allergic to shrimp.'),L('แพ้ไข่ครับ','páe kài khráb','I’m allergic to eggs.')],is:0,ok:'She writes it at the top of the page, and underlines it.',no:'You’ve had eggs every morning this week. She waits.'}],
   [{art:'spots',see:'They weren’t there before supper.',q:L('ผื่นขึ้นตอนไหนคะ','pùen kûen dtohn nǎi khá?','When did the rash come up?'),o:[L('หลังกินข้าวต้มครับ','lǎng gin kâaw-dtôm khráb','After I ate the porridge.'),L('ก่อนกินข้าวต้มครับ','gòhn gin kâaw-dtôm khráb','Before I ate the porridge.')],is:0,ok:'She writes “porridge”, and a question mark.',no:'She asks what you had for lunch, and then for breakfast. You’re here for some time.'},
    {art:'fish',see:'You left this. It was looking at you. You’ve had plenty of fish before.',q:L('แพ้ปลาไหมคะ','páe bplaa mái khá?','Are you allergic to fish?'),o:[L('ไม่แพ้ครับ แต่ไม่ได้กิน','mâi páe khráb, dtàe mâi dâai gin','No, but I didn’t eat it.'),L('แพ้ปลาครับ','páe bplaa khráb','Yes, I am.')],is:0,ate:0,ok:'Then it can’t be the fish. She crosses it out.',mem:'fish',no:'No more fish, she says, for the rest of your life. You think about it, and correct yourself.'},
    {art:'shrimp',see:'There are three left at the bottom of the bowl. There used to be a lot more.',q:L('ในข้าวต้มมีกุ้งแห้งใช่ไหมคะ','nai kâaw-dtôm mee gûng-hâeng châi mái khá?','There was dried shrimp in the porridge, wasn’t there?'),o:[L('ใช่ครับ ผมแพ้กุ้งครับ','châi khráb. phǒm páe gûng khráb','Yes. I’m allergic to shrimp.'),L('ไม่ใช่ครับ มีแต่ไข่','mâi châi khráb. mee dtàe kài','No, only egg.')],is:0,ok:'She looks at the spots, then at the bowl, then at you.',no:'Three small pink shrimp look up at you both.'},
    {art:'pill',see:'She shakes one tablet out of the bottle. It’s the size of a ten-baht coin. Either answer is fine.',q:L('กินยาเม็ดได้ไหมคะ','gin yaa-méd dâai mái khá?','Can you take tablets?'),o:[L('ได้ครับ','dâai khráb','Yes, I can.'),L('ขอเป็นยาน้ำได้ไหมครับ','kǒh bpen yaa-náam dâai mái khráb?','Could I have it as a liquid?')],any:['It goes down on the third try. She pats your back.','She has it as a liquid too. It’s bright green, and she says sorry about the taste.']}]]},
 reply:[{l:ITCH[0],gap:'kan',not:['gin','kài'],ask:'She’ll ask if you’re itchy. You are, very.'},{l:ITCH[0],gap:'kan',not:['gin','páe'],ask:'She’ll ask if it’s very itchy. It is.'}],
 then:[{see:'She’ll ask if there was egg or shrimp in the porridge.',art:'shrimp',ask:'Tell her there was shrimp.',l:L('มีกุ้งครับ','mee gûng khráb','There was shrimp.')},{see:'She’ll ask what you’ve eaten.',art:'shrimp',ask:'Tell her you ate some dried shrimp.',l:L('กินกุ้งแห้งครับ','gin gûng-hâeng khráb','I ate some dried shrimp.')}],
 twist:{who:'jiab',see:'Auntie Jíab feels terrible. Doctor Ploi told her about the shrimp before you could. She’s at your door with another pan.',back:{fish:'She’s brought you a fish as well. The doctor said you liked fish.'},
  t:[{art:'fading',q:L('คันไหมลูก','kan mái lûug?','Are you itchy, dear?'),o:[ITCH,ITCH],is:1,look:'The tablets have worked. The spots are fading.',ok:'She counts the ones that are left. She makes it nine.',no:'She’s so upset that she goes home and throws out the whole jar of shrimp. Then the jar.'},
   {art:'egg2',q:L('กินไข่ไหมลูก','gin kài mái lûug?','Will you have some egg, dear?'),o:[[L('กินครับ','gin khráb','Yes, please.'),L('ไม่กินครับ','mâi gin khráb','No, thank you.')],[L('กินครับ','gin khráb','Yes, please.'),L('ไม่กินครับ','mâi gin khráb','No, thank you.')]],any:['She watches every mouthful go down.','She leaves the pan on your table, in case you change your mind in the night. You do.'],look:'It’s only eggs this time. She’s checked twice. She’s offering, so there’s no dâai.'}],
  all:{art:'egg2',q:L('กินกุ้งหรือกินไข่ลูก','gin gûng rǔe gin kài lûug?','Will you have shrimp or eggs, dear?'),look:'You’re allergic to one of these, and hungry enough for the other.',l:L('ไม่กินกุ้งครับ กินไข่ครับ','mâi gin gûng khráb. gin kài khráb','No shrimp for me. I’ll have the eggs, please.')},
  end:'She sits with you until bedtime, just in case. No spots.'}}};
// The one meaning a beginner needs for now, for words whose full meaning takes some explaining
MORE.plain={c_dai:{en:'can; get; yes, it does'},pae:{en:'allergic to'},c_laewalready:{en:'already'},c_duay:{en:'too; as well'},c_kohngof:{en:'of; belonging to'},c_ja:{en:'going to'},c_yuu:{en:'is in; is on'},c_belly:{en:'belly; stomach'},c_eat:{en:'eat; also drink, or take medicine'}};
// Words that turn up in a question before they've been taught, with the one meaning they have there. They're explained beside it the first two times. A lesson can give one its own meaning (also), or leave it for the picture to show (0)
MORE.also={'mái':'makes it a question','rǒe':'makes it a question','rǔe':'or','née':'this','nêe':'this is','kǒhng':'belonging to','khun':'you','khun Mǔu':'Mr or Ms Mǔu; khun goes before a name','pêe':'you (to somebody a bit older)','ná':'softens it','bpâa':'Auntie; I, when she says it','bpùad':'sore; ache','dâai':'did','phǒm':'I; my','chǎn':'I; my','lûug':'dear (to somebody younger)','hâi':'do you want me to','dtohn-nán':'then','jà':'going to','krai':'who','nǎi':'where','à-rai':'what','dtrong nǎi':'where exactly','dtohn nǎi':'when','láew':'already','nai':'in','jàag':'from','maa':'come','bpen':'is; has turned','chái':'use; work','hǎai':'gone; lost','jang':'really; so','yùu':'is in; is on','chán':'floor','bpàed':'eight','sìb':'ten','bpàed-sìb-bpàed':'eighty-eight','dtông':'have to','ao':'take; want','wan-née':'today','mûea-waan':'yesterday',
 'gun-jae':'key','kee-gáad':'key card','líb':'lift','grà-bpǎo':'bag','bprà-dtuu':'door','pád-lom':'fan','pád-sà-dù':'parcel','sà-yǎam':'Siam','Tohng-lòh':'Thong Lo','sà-tǎa-nee':'station','ród':'train or car','bàd':'card','ngoen':'money','àang':'basin','sûea':'shirt','sěe-chom-puu':'pink','tǔng-táao':'socks','gaa-fae':'coffee','soh-faa':'sofa','óhy':'ow!','sà-baai-dee':'well; fine','kâaw':'rice; a meal','yaa-gâe':'medicine for','hǔa':'head','fan':'tooth','bplaa':'fish','kài':'egg','kâaw-dtôm':'rice porridge'};}
// CONTENT ONLY. "This week's mission": one small thing to do in Thai in real life.
// id: never change one, the log uses it. do: the mission. say: lines to have ready, written with phǒm and khráb
MORE.missions=[
{id:'food',title:'Food and markets',list:[
{id:'mango',do:'Ask a stallholder where the mangoes come from.',say:[L('มะม่วงมาจากไหนครับ','má-mûang maa jàag nǎi khráb?','Where do the mangoes come from?'),L('หวานไหมครับ','wǎan mái khráb?','Are they sweet?'),L('เอากิโลหนึ่งครับ','ao gì-loh nùeng khráb','I’ll take a kilo.')]},
{id:'taste',do:'Ask to try a piece of fruit before you buy it.',say:[L('ขอชิมหน่อยได้ไหมครับ','kǒh chim nòi dâai mái khráb?','Can I try a bit?'),L('หวานดีครับ','wǎan dee khráb','It’s nice and sweet.')]},
{id:'today',do:'Ask someone selling food what’s good today, and order it.',say:[L('วันนี้มีอะไรอร่อยครับ','wan-née mee à-rai à-ròi khráb?','What’s good today?'),L('อันนี้เผ็ดไหมครับ','an-née pèd mái khráb?','Is this one spicy?'),L('งั้นเอาอันนี้ครับ','ngán ao an-née khráb','I’ll have this one, then.')]},
{id:'drink',do:'Order a drink exactly the way you like it, without pointing.',say:[L('ขอชาเย็นหวานน้อยครับ','kǒh chaa-yen wǎan-nói khráb','A Thai iced tea, less sweet, please.'),L('น้ำแข็งน้อยครับ','nám-kǎeng nói khráb','Not much ice, please.'),L('กลับบ้านครับ','glàb-bâan khráb','To take away, please.')]},
{id:'name',do:'Ask the name of a fruit or vegetable you don’t know.',say:[L('อันนี้เรียกว่าอะไรครับ','an-née rîag wâa à-rai khráb?','What’s this called?'),L('กินยังไงครับ','gin yang-ngai khráb?','How do you eat it?'),L('พูดอีกครั้งได้ไหมครับ','pûud ìig kráng dâai mái khráb?','Could you say that again?')]},
{id:'open',do:'Ask a stallholder how late they stay open.',say:[L('เปิดทุกวันไหมครับ','bpòed túg-wan mái khráb?','Are you open every day?'),L('ขายถึงกี่โมงครับ','kǎai tǔeng gèe mohng khráb?','What time do you sell until?'),L('พรุ่งนี้มาใหม่ครับ','prûng-née maa mài khráb','I’ll come back tomorrow.')]},
{id:'praise',do:'Tell a cook what you liked about the food.',say:[L('อร่อยมากครับ','à-ròi mâag khráb','That was delicious.'),L('ผมชอบน้ำซุปครับ','phǒm chôhb nám-súb khráb','I like the broth.'),L('แล้วจะมาอีกครับ','láew jà maa ìig khráb','I’ll come again.')]},
{id:'spice',do:'Order a dish and say how spicy you want it.',say:[L('เผ็ดนิดเดียวครับ','pèd níd-diaw khráb','Just a tiny bit spicy, please.'),L('ไม่ใส่ผักชีครับ','mâi sài pàg-chee khráb','No coriander, please.'),L('ขอไข่ดาวด้วยครับ','kǒh kài-daao dûay khráb','A fried egg too, please.')]},
{id:'half',do:'Buy something by weight and say how much you want.',say:[L('ขอครึ่งกิโลครับ','kǒh krûeng gì-loh khráb','Half a kilo, please.'),L('ทั้งหมดเท่าไหร่ครับ','táng-mòd tâo-rài khráb?','How much is it altogether?'),L('ไม่เอาถุงครับ','mâi ao tǔng khráb','I don’t need a bag.')]},
{id:'ripe',do:'Ask a fruit seller to choose one that’s ready to eat today.',say:[L('ช่วยเลือกให้หน่อยครับ','chûay lûeag hâi nòi khráb','Could you choose one for me?'),L('กินวันนี้ได้เลยไหมครับ','gin wan-née dâai loei mái khráb?','Is it ready to eat today?')]},
{id:'years',do:'Ask a stallholder if they have been selling there long.',say:[L('ขายที่นี่นานหรือยังครับ','kǎai têe-nêe naan rǔe yang khráb?','Have you been selling here long?'),L('วันนี้ขายดีไหมครับ','wan-née kǎai dee mái khráb?','Is business good today?'),L('ขอให้ขายดีนะครับ','kǒh hâi kǎai dee ná khráb','I hope it sells well.')]},
{id:'bill',do:'Ask for the bill, how to pay and a receipt, all in Thai.',say:[L('คิดเงินด้วยครับ','kíd ngoen dûay khráb','Can I pay, please?'),L('สแกนได้ไหมครับ','sà-gaen dâai mái khráb?','Can I pay by scanning?'),L('ขอใบเสร็จด้วยครับ','kǒh bai-sèd dûay khráb','Could I have a receipt too?')]}]},
{id:'go',title:'Getting around',list:[
{id:'lights',do:'Ask a driver to stop after the traffic lights.',say:[L('ผ่านไฟแดงแล้วจอดได้เลยครับ','pàan fai-daeng láew jòhd dâai loei khráb','You can stop once we’re past the traffic lights.'),L('ตรงนี้ครับ','dtrong-née khráb','Right here, please.')]},
{id:'soi',do:'Guide a driver to your door in Thai, turn by turn.',say:[L('เลี้ยวซ้ายซอยหน้าครับ','líaw sáai soi nâa khráb','Turn left at the next side street.'),L('ตรงไปอีกนิดครับ','dtrong bpai ìig níd khráb','Straight on a little further.'),L('จอดหน้าตึกเลยครับ','jòhd nâa dtùeg loei khráb','Stop right in front of the building.')]},
{id:'traffic',do:'Ask a driver which way is quicker.',say:[L('วันนี้รถติดไหมครับ','wan-née ród-dtìd mái khráb?','Is the traffic bad today?'),L('ทางไหนเร็วกว่าครับ','taang nǎi reo gwàa khráb?','Which way is quicker?'),L('ไม่รีบครับ','mâi rêeb khráb','I’m not in a hurry.')]},
{id:'driver',do:'Ask a driver how their day is going.',say:[L('วันนี้ขับทั้งวันเลยเหรอครับ','wan-née kàb táng wan loei rǒe khráb?','Have you been driving all day?'),L('เหนื่อยไหมครับ','nùeay mái khráb?','Are you tired?'),L('ขับรถดีๆ นะครับ','kàb-ród dee-dee ná khráb','Drive safely.')]},
{id:'exit',do:'Ask station staff which exit you need.',say:[L('ไปตลาดออกทางไหนครับ','bpai dtà-làad òhg taang nǎi khráb?','Which way out is it for the market?'),L('ทางออกนี้มีลิฟต์ไหมครับ','taang-òhg née mee líb mái khráb?','Is there a lift at this exit?')]},
{id:'bike',do:'Agree the fare with a motorbike taxi before you get on.',say:[L('ไปสถานีเท่าไหร่ครับ','bpai sà-tǎa-nee tâo-rài khráb?','How much is it to the station?'),L('ขอหมวกกันน็อกด้วยครับ','kǒh mùag-gan-nóg dûay khráb','Could I have a helmet too?'),L('ไปช้าๆ นะครับ','bpai cháa-cháa ná khráb','Go slowly, please.')]},
{id:'way',do:'Ask a stranger the way, even if you already know it.',say:[L('ขอโทษครับ','kǒh-tôhd khráb','Excuse me.'),L('สถานีไปทางไหนครับ','sà-tǎa-nee bpai taang nǎi khráb?','Which way is the station?'),L('เดินไปได้ไหมครับ','doen bpai dâai mái khráb?','Can I walk there?')]},
{id:'bus',do:'Ask on a bus whether it goes where you want.',say:[L('คันนี้ไปสยามไหมครับ','kan née bpai sà-yǎam mái khráb?','Does this one go to Siam?'),L('ลงป้ายไหนครับ','long bpâai nǎi khráb?','Which stop do I get off at?'),L('ถึงแล้วบอกด้วยนะครับ','tǔeng láew bòhg dûay ná khráb','Please tell me when we get there.')]},
{id:'seat',do:'Offer someone your seat.',say:[L('เชิญนั่งครับ','choen nâng khráb','Please, have a seat.'),L('ผมยืนได้ครับ','phǒm yuen dâai khráb','I’m fine standing.'),L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','It’s no trouble.')]},
{id:'time',do:'Ask a driver how long the trip will take.',say:[L('ใช้เวลานานไหมครับ','chái way-laa naan mái khráb?','Will it take long?'),L('ประมาณกี่นาทีครับ','bprà-maan gèe naa-tee khráb?','About how many minutes?'),L('ไม่ขึ้นทางด่วนนะครับ','mâi kûen taang-dùan ná khráb','Not the expressway, please.')]},
{id:'aircon',do:'Ask a taxi driver to turn the air con down.',say:[L('ช่วยเบาแอร์หน่อยได้ไหมครับ','chûay bao ae nòi dâai mái khráb?','Could you turn the air con down a bit?'),L('เย็นพอดีครับ','yen poh-dee khráb','That’s just right.')]}]},
{id:'home',title:'Neighbours and home',list:[
{id:'greet',do:'Greet a neighbour and ask one thing.',say:[L('สวัสดีครับ','sà-wàd-dee khráb','Hello.'),L('ไปไหนมาครับ','bpai nǎi maa khráb?','Where have you been? (a friendly hello)'),L('วันนี้ร้อนนะครับ','wan-née róhn ná khráb','It’s hot today, isn’t it?')]},
{id:'guard',do:'Learn the name of the guard or someone at the front desk.',say:[L('พี่ชื่ออะไรครับ','pêe chûe à-rai khráb?','What’s your name? (to someone a bit older)'),L('ผมอยู่ชั้นห้าครับ','phǒm yùu chán hâa khráb','I live on the fifth floor.'),L('กินข้าวหรือยังครับ','gin kâaw rǔe yang khráb?','Have you eaten yet? (a friendly question)')]},
{id:'parcel',do:'Ask whether a parcel has come for you.',say:[L('มีพัสดุของผมไหมครับ','mee pád-sà-dù kǒhng phǒm mái khráb?','Is there a parcel for me?'),L('ห้องสามศูนย์สองครับ','hôhng sǎam sǔun sǒng khráb','Room 302.')]},
{id:'cleaner',do:'Thank a cleaner and say something about their work.',say:[L('สะอาดมากครับ','sà-àad mâag khráb','It’s very clean.'),L('เหนื่อยไหมครับ','nùeay mái khráb?','Are you tired?'),L('ขอบคุณมากครับ','kòhb-khun mâag khráb','Thank you very much.')]},
{id:'pet',do:'Ask someone about their dog or cat.',say:[L('น่ารักจังเลยครับ','nâa-rág jang loei khráb','So cute.'),L('ชื่ออะไรครับ','chûe à-rai khráb?','What’s its name?'),L('จับได้ไหมครับ','jàb dâai mái khráb?','Can I stroke it?')]},
{id:'plant',do:'Ask someone about a plant they look after.',say:[L('ต้นนี้ชื่ออะไรครับ','dtôn née chûe à-rai khráb?','What’s this plant called?'),L('ต้องรดน้ำทุกวันไหมครับ','dtông ród-náam túg-wan mái khráb?','Do you have to water it every day?'),L('สวยมากครับ','sǔay mâag khráb','It’s beautiful.')]},
{id:'repair',do:'Report something broken at home, in Thai.',say:[L('แอร์ห้องผมเสียครับ','ae hôhng phǒm sǐa khráb','The air con in my flat is broken.'),L('ช่างมาได้เมื่อไหร่ครับ','châang maa dâai mûea-rài khráb?','When can the repair person come?'),L('ตอนเช้าสะดวกครับ','dtohn cháo sà-dùag khráb','Mornings are good for me.')]},
{id:'lift',do:'Say something to a stranger in the lift.',say:[L('ชั้นไหนครับ','chán nǎi khráb?','Which floor?'),L('วันนี้ร้อนนะครับ','wan-née róhn ná khráb','It’s hot today, isn’t it?'),L('ไปก่อนนะครับ','bpai gòhn ná khráb','I’ll be off, then.')]},
{id:'share',do:'Give a neighbour or a guard something to eat.',say:[L('ผมซื้อขนมมาฝากครับ','phǒm súe kà-nǒm maa fàag khráb','I’ve brought you some snacks.'),L('ลองชิมดูครับ','lohng chim duu khráb','Have a taste.')]},
{id:'bins',do:'Ask where to put bottles and rubbish in your building.',say:[L('ทิ้งขวดตรงไหนครับ','tíng kùad dtrong nǎi khráb?','Where do I put bottles?'),L('ต้องแยกไหมครับ','dtông yâeg mái khráb?','Do I need to separate things?'),L('เข้าใจแล้วครับ','kâo-jai láew khráb','I see.')]},
{id:'local',do:'Ask a neighbour where they like to eat nearby.',say:[L('แถวนี้ร้านไหนอร่อยครับ','tǎew-née ráan nǎi à-ròi khráb?','Which place is good around here?'),L('ปกติสั่งอะไรครับ','bpòg-gà-dtì sàng à-rai khráb?','What do you usually order?'),L('เดี๋ยวไปลองครับ','dǐaw bpai lohng khráb','I’ll give it a try.')]}]},
{id:'work',title:'Work and friends',list:[
{id:'weekend',do:'Ask someone at work about their weekend.',say:[L('เสาร์อาทิตย์ไปไหนมาครับ','sǎo-aa-tíd bpai nǎi maa khráb?','Where did you go at the weekend?'),L('สนุกไหมครับ','sà-nùg mái khráb?','Was it fun?'),L('ผมอยู่บ้านครับ','phǒm yùu bâan khráb','I stayed at home.')]},
{id:'lunch',do:'Ask someone to have lunch with you.',say:[L('ไปกินข้าวกันไหมครับ','bpai gin kâaw gan mái khráb?','Shall we go and eat?'),L('อยากกินอะไรครับ','yàag gin à-rai khráb?','What do you feel like eating?'),L('งั้นไปกันเลยครับ','ngán bpai gan loei khráb','Let’s go, then.')]},
{id:'help',do:'Offer someone a hand.',say:[L('ให้ช่วยไหมครับ','hâi chûay mái khráb?','Would you like some help?'),L('เดี๋ยวผมทำให้ครับ','dǐaw phǒm tam hâi khráb','I’ll do it for you.'),L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','It’s no trouble.')]},
{id:'coffee',do:'Offer to get someone a coffee, and check how they like it.',say:[L('เอากาแฟไหมครับ','ao gaa-fae mái khráb?','Would you like a coffee?'),L('ร้อนหรือเย็นครับ','róhn rǔe yen khráb?','Hot or iced?'),L('เดี๋ยวผมซื้อให้ครับ','dǐaw phǒm súe hâi khráb','I’ll get it for you.')]},
{id:'word',do:'Ask a Thai friend about a word you keep hearing.',say:[L('คำนี้แปลว่าอะไรครับ','kam née bplae wâa à-rai khráb?','What does this word mean?'),L('ใช้ตอนไหนครับ','chái dtohn nǎi khráb?','When do you use it?'),L('พูดแบบนี้ได้ไหมครับ','pûud bàeb-née dâai mái khráb?','Can I say it like this?')]},
{id:'nice',do:'Say something nice about what someone is wearing.',say:[L('เสื้อสวยครับ','sûea sǔay khráb','That’s a lovely top.'),L('ซื้อที่ไหนครับ','súe têe-nǎi khráb?','Where did you buy it?')]},
{id:'phone',do:'Phone someone in Thai instead of sending a message.',say:[L('ตอนนี้คุยได้ไหมครับ','dtohn-née kui dâai mái khráb?','Can you talk now?'),L('พูดช้าๆ หน่อยได้ไหมครับ','pûud cháa-cháa nòi dâai mái khráb?','Could you speak a bit more slowly?'),L('แค่นี้นะครับ','kâe-née ná khráb','That’s all. Bye.')]},
{id:'busy',do:'Ask someone at work how busy they are.',say:[L('วันนี้ยุ่งไหมครับ','wan-née yûng mái khráb?','Are you busy today?'),L('งานเยอะไหมครับ','ngaan yóe mái khráb?','Have you got a lot of work?'),L('พักบ้างนะครับ','pág bâang ná khráb','Get some rest too.')]},
{id:'meet',do:'Arrange to meet a friend, all in Thai.',say:[L('วันเสาร์ว่างไหมครับ','wan-sǎo wâang mái khráb?','Are you free on Saturday?'),L('เจอกันที่ไหนดีครับ','joe gan têe-nǎi dee khráb?','Where shall we meet?'),L('บ่ายสองได้ไหมครับ','bàai sǒng dâai mái khráb?','Is two o’clock all right?')]},
{id:'bye',do:'Say a proper goodbye when you leave work or a friend.',say:[L('กลับก่อนนะครับ','glàb gòhn ná khráb','I’m heading home.'),L('เจอกันพรุ่งนี้ครับ','joe gan prûng-née khráb','See you tomorrow.'),L('กลับบ้านดีๆ นะครับ','glàb bâan dee-dee ná khráb','Get home safely.')]},
{id:'hometown',do:'Ask someone about the place they grew up.',say:[L('บ้านเกิดอยู่ที่ไหนครับ','bâan-gòed yùu têe-nǎi khráb?','Where is your home town?'),L('ที่นั่นมีอะไรอร่อยครับ','têe-nân mee à-rai à-ròi khráb?','What’s good to eat there?'),L('กลับบ้านบ่อยไหมครับ','glàb bâan bòi mái khráb?','Do you go home often?')]},
{id:'film',do:'Ask someone to recommend a film or a series.',say:[L('แนะนำหนังหน่อยครับ','náe-nam nǎng nòi khráb','Can you recommend a film?'),L('เรื่องนี้สนุกไหมครับ','rûeang née sà-nùg mái khráb?','Is this one good?'),L('เดี๋ยวไปดูครับ','dǐaw bpai duu khráb','I’ll go and watch it.')]}]}
];
(MORE.gloss??=[]).push(`
kài-daao|ไข่ดาว|fried egg
táng-mòd|ทั้งหมด|altogether; all of it
pàan|ผ่าน|pass; go past
kàb|ขับ|drive
dee-dee|ดีๆ|carefully; nicely
cháa-cháa|ช้าๆ|slowly
bpâai|ป้าย|stop; sign
sǔun|ศูนย์|zero
sà-àad|สะอาด|clean
jàb|จับ|touch; hold
kà-nǒm|ขนม|snacks; sweets
tíng|ทิ้ง|throw away
yâeg|แยก|separate
tǎew-née|แถวนี้|around here
bplae|แปล|translate; (bplae wâa = it means)
kâe-née|แค่นี้|just this; that’s all
bâan-gòed|บ้านเกิด|home town
têe-nân|ที่นั่น|there`);
// CONTENT ONLY. How sentences work: one short sentence with a gap, that you can say a lot with. They are listed in this order: move a block to change it.
// lv: the speaking level it suits. The game offers the ones for your level first, after a chat. From level 3, three quick questions come first, and three right answers skip it. th, rom: the pattern, with … for the gap. what: what it does. rule: how to use it, in one line. ex: three lines that use it. key: the part that is the same in each.
// swap: words that sound natural in it. Row: Thai|romanised|the whole sentence in English. id also names its review card, so never change one.
MORE.patterns=[
{id:'maiq',lv:1,th:'…ไหม',rom:'… mái',key:'mái',what:'It asks a yes or no question',rule:'Say the thing, then add mái at the end to ask about it.',ex:[L('เจ็บไหม','jèb mái','Does it hurt?'),L('หนาวไหม','nǎao mái','Are you cold?'),L('คันมากไหม','kan mâag mái','Is it very itchy?')],swap:`
ร้อน|róhn|Are you hot?
หิว|hǐu|Are you hungry?
เหนื่อย|nùeay|Are you tired?
อร่อย|à-ròi|Is it tasty?
แพง|paeng|Is it expensive?
เผ็ด|pèd|Is it spicy?
ว่าง|wâang|Are you free?
ไกล|glai|Is it far?`},
{id:'mai',lv:1,th:'ไม่…',rom:'mâi …',key:'mâi',what:'It says something isn’t so',rule:'Put mâi in front of the word to say “not”.',ex:[L('ไม่เจ็บ','mâi jèb','It doesn’t hurt.'),L('ไม่ใช่ครับ','mâi châi khráb','No, it isn’t.'),L('ไม่ใส่น้ำแข็ง','mâi sài nám-kǎeng','No ice.')],swap:`
ร้อน|róhn|I’m not hot.
หิว|hǐu|I’m not hungry.
เหนื่อย|nùeay|I’m not tired.
แพง|paeng|It isn’t expensive.
เผ็ด|pèd|It isn’t spicy.
ชอบ|chôhb|I don’t like it.
ว่าง|wâang|I’m not free.
ไกล|glai|It isn’t far.`},
{id:'koh',lv:1,th:'ขอ…หน่อยครับ',rom:'kǒh … nòi khráb',key:'kǒh … nòi',what:'It asks for something politely',rule:'Say kǒh, then what you’d like, then nòi to make it gentle.',ex:[L('ขอปากกาหน่อยครับ','kǒh bpàag-gaa nòi khráb','Could I have a pen, please?'),L('ขอดูกระจกหน่อยครับ','kǒh duu grà-jòg nòi khráb','Could I have a look in the mirror?'),L('ขอเบอร์หน่อยครับ','kǒh boe nòi khráb','Could I have your number, please?')],swap:`
น้ำ|náam|Could I have some water, please?
น้ำแข็ง|nám-kǎeng|Could I have some ice, please?
เมนู|may-nuu|Could I have the menu, please?
ช้อน|chóhn|Could I have a spoon, please?
จาน|jaan|Could I have a plate, please?
ถุง|tǔng|Could I have a bag, please?
ทิชชู่|tíd-chûu|Could I have a tissue, please?
ใบเสร็จ|bai-sèd|Could I have the receipt, please?`},
{id:'peemai',lv:1,th:'พี่…ไหมครับ',rom:'pêe … mái khráb',key:'pêe … mái',what:'It asks somebody a bit older than you a question',rule:'Start with the word for the person, where English has “you”, and finish with mái.',ex:[L('พี่หิวไหมครับ','pêe hǐu mái khráb?','Are you hungry?'),L('พี่เอาเค้กไหมครับ','pêe ao kég mái khráb?','Do you want cake?'),L('พี่ว่างไหมครับ','pêe wâang mái khráb?','Are you free?')],swap:`
เอากาแฟ|ao gaa-fae|Do you want coffee?
เอาโกโก้|ao goh-gôh|Do you want cocoa?
เอาไอศกรีม|ao ai-sà-greem|Do you want ice cream?
เอาพิซซ่า|ao píd-sâa|Do you want pizza?
ร้อน|róhn|Are you hot?
เหนื่อย|nùeay|Are you tired?
ชอบกาแฟ|chôhb gaa-fae|Do you like coffee?
มีไฟล์|mee fai|Do you have the file?`},
// Only words Thai took from English, because the Grammar Quest brings beginners here (see data/grammar-quests.js)
{id:'yuunai',lv:1,th:'…อยู่ไหน',rom:'… yùu nǎi',key:'yùu nǎi',what:'It asks where something is',rule:'Name the thing, then say yùu nǎi to ask where it is.',ex:[L('คอนโดอยู่ไหน','kohn-doh yùu nǎi','Where’s the condo?'),L('รีโมทอยู่ไหน','ree-môhd yùu nǎi','Where’s the remote?'),L('บาร์อยู่ไหน','baa yùu nǎi','Where’s the bar?')],swap:`
แท็กซี่|tág-sêe|Where’s the taxi?
ลิฟต์|líb|Where’s the lift?
เอทีเอ็ม|ay-tee-em|Where’s the ATM?
คาเฟ่|kaa-fây|Where’s the café?
มินิมาร์ท|mí-nì-máad|Where’s the minimart?
คลินิก|klí-nìg|Where’s the clinic?
ไอศกรีม|ai-sà-greem|Where’s the ice cream?
กาแฟ|gaa-fae|Where’s the coffee?`},
{id:'yuubon',lv:1,th:'อยู่…',rom:'yùu …',key:'yùu',what:'It says where something is',rule:'Say yùu, then the place word, then the thing.',ex:[L('อยู่บนโซฟา','yùu bon soh-faa','It’s on the sofa.'),L('อยู่ใต้โซฟา','yùu dtâi soh-faa','It’s under the sofa.'),L('อยู่ในลิฟต์','yùu nai líb','It’s in the lift.')],swap:`
บนทีวี|bon tee-wee|It’s on the TV.
หลังทีวี|lǎng tee-wee|It’s behind the TV.
หน้าคอนโด|nâa kohn-doh|It’s in front of the condo.
ในแท็กซี่|nai tág-sêe|It’s in the taxi.
ข้างคาเฟ่|kâang kaa-fây|It’s next to the café.
หลังมินิมาร์ท|lǎng mí-nì-máad|It’s behind the minimart.
หน้าคลินิก|nâa klí-nìg|It’s in front of the clinic.
ข้างเอทีเอ็ม|kâang ay-tee-em|It’s next to the ATM.`},
{id:'whatq',lv:1,th:'…อะไร',rom:'… à-rai',key:'à-rai',what:'It asks what something is, or what somebody is doing',rule:'Put à-rai where the answer would go. For people, use krai instead.',ex:[L('นี่อะไร','nêe à-rai','What’s this?'),L('ชื่ออะไร','chûe à-rai','What’s your name?'),L('อยากกินอะไร','yàag gin à-rai','What would you like to eat?')],swap:`
ทำ|tam|What are you doing?
กิน|gin|What are you eating?
ซื้อ|súe|What are you buying?
ดู|duu|What are you watching?
หา|hǎa|What are you looking for?
อ่าน|àan|What are you reading?
รอ|roh|What are you waiting for?
พูด|pûud|What are you saying?`},
{id:'daimai',lv:2,th:'…ได้ไหม',rom:'… dâai mái',key:'dâai mái',what:'It asks if something is possible or allowed',rule:'Say what you want to do, then dâai mái to ask if you can.',ex:[L('แถมได้ไหม','tǎem dâai mái','Could you throw it in for free?'),L('ขอถ่ายรูปใหม่ได้ไหม','kǒh tàai rûub mài dâai mái','Could I have a new photo taken?'),L('ไปวันเสาร์ได้ไหม','bpai wan-sǎo dâai mái','Can you go on Saturday?')],swap:`
ลอง|lohng|Can I try it on?
จ่ายด้วยบัตร|jàai dûay bàd|Can I pay by card?
จอดตรงนี้|jòhd dtrong-née|Can I park here?
นั่งตรงนี้|nâng dtrong-née|Can I sit here?
เปิดแอร์|bpòed ae|Can I turn the air con on?
ลด|lód|Could you bring the price down?
คืนของ|kuen-kǒhng|Can I return something?
ถอนเงิน|tǒhn-ngoen|Can I withdraw money?`},
{id:'maidai',lv:2,th:'…ไม่ได้',rom:'… mâi dâai',key:'mâi dâai',what:'It says something can’t be done, or won’t work',rule:'Say the action first, then mâi dâai at the end.',ex:[L('กุญแจใช้ไม่ได้','gun-jae chái mâi dâai','The key doesn’t work.'),L('ผมกินเผ็ดไม่ได้','phǒm gin pèd mâi dâai','I can’t eat spicy food.'),L('จุดนี้จอดไม่ได้','jùd née jòhd mâi dâai','You can’t stop at this spot.')],swap:`
คีย์การ์ดใช้|kee-gáad chái|The key card doesn’t work.
ลิฟต์ใช้|líb chái|The lift doesn’t work.
ตั๋วใบนี้ใช้|dtǔa bai née chái|This ticket doesn’t work.
เปิดประตู|bpòed bprà-dtuu|I can’t open the door.
ถอนเงิน|tǒhn-ngoen|I can’t withdraw money.
ผมไปวันเสาร์|phǒm bpai wan-sǎo|I can’t go on Saturday.
จ่ายด้วยบัตร|jàai dûay bàd|You can’t pay by card.
ผมกินกุ้ง|phǒm gin gûng|I can’t eat prawns.`},
{id:'ja',lv:2,th:'ผมจะ…',rom:'phǒm jà …',key:'jà',what:'It says what is going to happen',rule:'Put jà in front of the action to say you’re going to do it.',ex:[L('ผมจะมาช่วยลุง','phǒm jà maa chûay lung','I’ll come and help you, Uncle.'),L('จะไปสถานีสยาม','jà bpai sà-tǎa-nee sà-yǎam','I’m going to Siam station.'),L('คืนนี้พายุจะเข้า','kuen-née paa-yú jà kâo','A storm is coming in tonight.')],swap:`
ไปตลาด|bpai dtà-làad|I’m going to the market.
กลับบ้าน|glàb bâan|I’m going home.
กินข้าว|gin kâaw|I’m going to eat.
พักผ่อน|pág-pòhn|I’m going to rest.
รอตรงนี้|roh dtrong-née|I’ll wait here.
สั่งอาหาร|sàng aa-hǎan|I’m going to order some food.
ถอนเงิน|tǒhn-ngoen|I’m going to withdraw money.
ทอดไข่|tôhd kài|I’m going to fry an egg.`},
{id:'count',lv:2,th:'เอาสอง…ครับ',rom:'ao sǒng … khráb',key:'ao sǒng',what:'It says how many you’ll take',rule:'Say ao, then the number, then the counting word for that kind of thing.',ex:[L('เอาสองอันครับ','ao sǒng an khráb','I’ll take two.'),L('เอาสองขวดครับ','ao sǒng kùad khráb','Two bottles, please.'),L('เอาสองกำครับ','ao sǒng gam khráb','Two bunches, please.')],swap:`
แก้ว|gâew|Two glasses, please.
จาน|jaan|Two plates, please.
ถุง|tǔng|Two bags, please.
ชิ้น|chín|Two pieces, please.
คู่|kûu|Two pairs, please.
กล่อง|glòhng|Two boxes, please.
ห่อ|hòh|Two packets, please.
แผ่น|pàen|Two sheets, please.`},
{id:'ruyang',lv:3,th:'…หรือยัง',rom:'… rǔe yang',key:'rǔe yang',what:'It asks if something has happened yet',rule:'Say the thing, then rǔe yang to ask “yet?”. Answer with láew for yes, or yang for not yet.',ex:[L('กินยาหรือยัง','gin yaa rǔe yang','Have you taken your medicine yet?'),L('จ่ายค่าไฟหรือยัง','jàai kâa-fai rǔe yang','Have you paid the electricity bill yet?'),L('ล็อกประตูหรือยัง','lóg bprà-dtuu rǔe yang','Have you locked the door yet?')],swap:`
กินข้าว|gin kâaw|Have you eaten yet?
จ่ายเงิน|jàai ngoen|Have you paid yet?
ถึงบ้าน|tǔeng bâan|Are you home yet?
อาบน้ำ|àab-náam|Have you had a shower yet?
ซักผ้า|ság-pâa|Have you done the laundry yet?
นัดหมอ|nád-mǒh|Have you made a doctor’s appointment yet?
ซื้อตั๋ว|súe dtǔa|Have you bought the ticket yet?
เช็คอิน|chég-in|Have you checked in yet?`},
{id:'gamlang',lv:3,th:'ผมกำลัง…อยู่',rom:'phǒm gam-lang … yùu',key:'gam-lang',what:'It says what is happening right now',rule:'Put gam-lang before the action. A yùu at the end says you’re still in the middle of it.',ex:[L('แม่กำลังทอดปลาอยู่','mâe gam-lang tôhd bplaa yùu','Mum’s frying fish.'),L('ผมกำลังล้างจานอยู่','phǒm gam-lang láang-jaan yùu','I’m doing the washing-up.'),L('ช่างกำลังซ่อมแอร์อยู่','châang gam-lang sôhm ae yùu','The technician is mending the air con.')],swap:`
กินข้าว|gin kâaw|I’m eating.
ขับรถ|kàb-ród|I’m driving.
อาบน้ำ|àab-náam|I’m having a shower.
รอเพื่อน|roh pûean|I’m waiting for a friend.
หากุญแจ|hǎa gun-jae|I’m looking for the key.
ซักผ้า|ság-pâa|I’m doing the laundry.
ดูหนัง|duu nǎng|I’m watching a film.
ต่อคิว|dtòh-kiw|I’m queuing.`},
{id:'gwaa',lv:3,th:'อันนี้…กว่า',rom:'an-née … gwàa',key:'gwàa',what:'It compares two things',rule:'Say what it’s like, then gwàa to say “more”.',ex:[L('ร้านนี้ถูกกว่า','ráan née tùug gwàa','This shop is cheaper.'),L('วิวจากข้างบนสวยกว่า','wiw jàag kâang-bon sǔay gwàa','The view is better from up there.'),L('ห้องเล็กอุ่นกว่า','hôhng lég ùn gwàa','The small room is warmer.')],swap:`
แพง|paeng|This one’s more expensive.
ถูก|tùug|This one’s cheaper.
ใหญ่|yài|This one’s bigger.
เล็ก|lég|This one’s smaller.
หวาน|wǎan|This one’s sweeter.
เผ็ด|pèd|This one’s spicier.
หนัก|nàg|This one’s heavier.
เบา|bao|This one’s lighter.`},
{id:'proh',lv:3,th:'ผมมาช้าเพราะ…',rom:'phǒm maa cháa próh …',key:'próh',what:'It gives the reason',rule:'Say what happened, then próh and the reason.',ex:[L('มาช้าเพราะรถเสีย','maa cháa próh ród-sǐa','I’m late because my car broke down.'),L('ยอดขายตกเพราะฝน','yôhd-kǎai dtòg próh fǒn','Sales are down because of the rain.'),L('รั้วพังเพราะควาย','rúa pang próh kwaai','The fence broke because of the buffalo.')],swap:`
รถติด|ród-dtìd|I’m late because of the traffic.
ฝนตก|fǒn dtòg|I’m late because it was raining.
ตื่นสาย|dtùen-sǎai|I’m late because I overslept.
หลงทาง|lǒng-taang|I’m late because I got lost.
ตกรถ|dtòg-ród|I’m late because I missed the bus.
รอเพื่อน|roh pûean|I’m late because I was waiting for a friend.
ไฟดับ|fai-dàb|I’m late because of a power cut.
ลืมกุญแจ|luem gun-jae|I’m late because I forgot my key.`},
{id:'robguan',lv:4,th:'รบกวนขอ…หน่อยครับ',rom:'rób-guan kǒh … nòi khráb',key:'rób-guan kǒh … nòi',what:'It asks for something from somebody you look up to',rule:'Put rób-guan in front of kǒh … nòi, as in “sorry to trouble you”.',ex:[L('รบกวนขอปากกาหน่อยครับ','rób-guan kǒh bpàag-gaa nòi khráb','Could I trouble you for a pen, please?'),L('รบกวนขอเบอร์หน่อยครับ','rób-guan kǒh boe nòi khráb','Could I trouble you for your number, please?'),L('รบกวนขอรีโมทหน่อยครับ','rób-guan kǒh ree-môhd nòi khráb','Could I trouble you for the remote, please?')],swap:`
ไฟล์|fai|Could I trouble you for the file, please?
กาแฟ|gaa-fae|Could I trouble you for some coffee, please?
เมนู|may-nuu|Could I trouble you for the menu, please?
น้ำ|náam|Could I trouble you for some water, please?
ที่อยู่|têe-yùu|Could I trouble you for the address, please?
ชื่อ|chûe|Could I trouble you for your name, please?
เวลา|way-laa|Could I trouble you for some of your time, please?
ใบเสร็จ|bai-sèd|Could I trouble you for the receipt, please?`},
{id:'hainoi',lv:4,th:'…ให้หน่อยครับ',rom:'… hâi nòi khráb',key:'hâi nòi',what:'It asks somebody to do something for you',rule:'Say the action first, then hâi nòi to ask for it as a favour.',ex:[L('เปิดแอร์ให้หน่อยครับ','bpòed ae hâi nòi khráb','Could you turn the air con on for me, please?'),L('เก็บโต๊ะให้หน่อยครับ','gèb dtó hâi nòi khráb','Could you clear the table, please?'),L('ส่งรีโมทให้หน่อย','sòng ree-môhd hâi nòi','Could you pass me the remote?')],swap:`
ปิดไฟ|bpìd fai|Could you turn the light off for me, please?
ถ่ายรูป|tàai rûub|Could you take a photo for me, please?
เรียกแท็กซี่|rîag tág-sêe|Could you call me a taxi, please?
ถือถุง|tǔe tǔng|Could you hold this bag for me, please?
เปิดประตู|bpòed bprà-dtuu|Could you open the door for me, please?
หยิบแก้ว|yìb gâew|Could you pass me a glass, please?
ดูแผนที่|duu pǎen-têe|Could you look at the map for me, please?
เติมน้ำ|dtoem náam|Could you top up my water, please?`},
{id:'taa',lv:4,th:'ถ้า…ก็ไม่ไป',rom:'tâa … gôh mâi bpai',key:'tâa … gôh',what:'It says what happens if something is so',rule:'Say tâa and the “if” part, then gôh and what follows from it.',ex:[L('ถ้าฝนตกก็ไม่ไป','tâa fǒn dtòg gôh mâi bpai','If it rains, I won’t go.'),L('ถ้าจืดก็เติมน้ำปลา','tâa jùed gôh dtoem nám-bplaa','If it’s bland, add some fish sauce.'),L('ถ้าหนาวก็ใส่เสื้อกันหนาว','tâa nǎao gôh sài sûea-gan-nǎao','If you’re cold, put a jumper on.')],swap:`
รถติด|ród-dtìd|If the traffic’s bad, I won’t go.
แพง|paeng|If it’s expensive, I won’t go.
ไกล|glai|If it’s far, I won’t go.
เหนื่อย|nùeay|If I’m tired, I won’t go.
ไม่ว่าง|mâi wâang|If I’m not free, I won’t go.
ร้านปิด|ráan bpìd|If the shop’s closed, I won’t go.
ไม่สบาย|mâi sà-baai|If I’m not well, I won’t go.
ร้อนมาก|róhn mâag|If it’s very hot, I won’t go.`},
{id:'koei',lv:4,th:'เคย…ไหม',rom:'koei … mái',key:'koei',what:'It asks if somebody has ever done something',rule:'Put koei before the action to ask about ever. For never, say mâi koei.',ex:[L('เคยไปเชียงใหม่ไหม','koei bpai chiang-mài mái','Have you ever been to Chiang Mai?'),L('เราเคยเจอกันไหม','rao koei joe gan mái','Have we met before?'),L('ผมไม่เคยนวดเลย','phǒm mâi koei nûad loei','I’ve never had a massage.')],swap:`
กินทุเรียน|gin tú-rian|Have you ever eaten durian?
นั่งเรือ|nâng ruea|Have you ever been on a boat?
เห็นงู|hěn nguu|Have you ever seen a snake?
ตกรถ|dtòg-ród|Have you ever missed a bus?
หลงทาง|lǒng-taang|Have you ever got lost?
ลองปลาร้า|lohng bplaa-ráa|Have you ever tried fermented fish?
ขายของ|kǎai kǒhng|Have you ever sold anything?
ไปน้ำตก|bpai nám-dtòg|Have you ever been to a waterfall?`},
{id:'tee',lv:4,th:'ร้านที่…อยู่ไหน',rom:'ráan têe … yùu nǎi',key:'têe',what:'It says which one you mean',rule:'Name the thing, then têe and what tells it apart from the others.',ex:[L('ร้านที่เปิดดึกอยู่ไหน','ráan têe bpòed dùeg yùu nǎi','Where’s the shop that’s open late?'),L('เสื้อที่ซื้อเมื่อวานเล็กไป','sûea têe súe mûea-waan lég bpai','The shirt I bought yesterday is too small.'),L('คนที่ใส่แว่นคือพี่ผม','khon têe sài wâen kue pêe phǒm','The one in glasses is my older brother.')],swap:`
ขายยา|kǎai yaa|Where’s the shop that sells medicine?
ขายดอกไม้|kǎai dòhg-mái|Where’s the shop that sells flowers?
ขายเสื้อ|kǎai sûea|Where’s the shop that sells shirts?
ซ่อมมือถือ|sôhm mue-tǔe|Where’s the shop that mends phones?
เปิดวันอาทิตย์|bpòed wan-aa-tíd|Where’s the shop that’s open on Sundays?
อร่อยที่สุด|à-ròi têe-sùd|Where’s the place with the best food?
ถูกที่สุด|tùug têe-sùd|Where’s the cheapest shop?
คนเยอะ|khon yóe|Where’s the shop that’s always busy?`}];
// CONTENT ONLY. "What they remember" under the picture at the housewarming (storyParty in src/08-stories.js). Told at a party: fond, funny, never a telling off.
// A line is offered only when the save shows that it happened, so each must be true of every way of getting there.
MORE.remember={
 // keep('loop.did'): something that went wrong in a lesson, or what you chose where either answer was fine. See the rounds with mem: in data/loops.js
 did:{
  corridor:[['naen','Khun Naen still remembers saying goodnight and leaving you in the corridor.']],
  buffalo:[['mana','Khun Maa-ná says the buffalo at the end of the line was asking after you.']],
  toolbox:[['eg','Châang Èg remembers you helping the flood along. He’s come in boots, just in case.']],
  hat:{yes:[['dtim','Bpâa Dtǐm still says the pink hat suited you. She put it on you herself.']],no:[['dtim','Bpâa Dtǐm has come in the pink hat. You’re not getting it back.']]},
  socks:{yes:[['dtim','Bpâa Dtǐm is still offering to turn the rest of your socks pink.']],no:[['dtim','Bpâa Dtǐm still won’t say where she hid those pink socks.']]},
  cat:[['dtay','Dtây now checks every chair for a cat before sitting down. Your advice about the old one didn’t help.']],
  dance:[['jiab','Auntie Jíab hasn’t forgotten your date to go dancing, in the park, at six in the morning.']],
  fish:[['jiab','Auntie Jíab has brought you a fish. She’s under the impression that you love them.'],['ploi','Mǒh Ploi says there’s still an awful lot about fish in your notes.']]},
 // a part of the housewarming story that you played, by its episode
 ep:{
  key:['naen','Khun Naen says you got into your own flat on the very first day. Eventually.'],
  parcel:['gohf','Nóhng Góhf remembers you turning down a parcel that wasn’t yours.'],
  train:['mana','Khun Maa-ná says you got out of that station and found your way back to Siam.'],
  leak:['eg','Châang Èg says you got the water stopped and agreed a price, all while standing in it.'],
  pink:['dtim','Bpâa Dtǐm says you stayed friendly about the shirt. Not everyone does.'],
  card:['pim','Khun Pim says you got your card back from the machine, and some cash. She calls that a good day.'],
  chair:['dtay','Dtây says you were very decent about the chair.'],
  ill:['jiab','Auntie Jíab says you look far better than the week she had to look after you.'],
  med:['aem','Khun Aem says you brought the wrong medicine back and got the right one.'],
  rash:['ploi','Mǒh Ploi says you got over those spots in time to eat everything tonight.'],
  visa:['wichai','Khun Wí-chai says your visa was stamped with a whole minute to spare.'],
  hair:['nog','Pêe Nóg says you took that fringe very kindly.'],
  shirt:['mint','Nóhng Mín remembers the price tag. You so nearly wore it.'],
  short:['fon','Nóhng Fǒn says you fed a party on a day with no limes and no garlic.'],
  burnt:['bee','Bee says the rice burnt, and you still fed everybody.']},
 // a finished farm quest
 quest:{
  fence:['daeng','Lung Daeng says a buffalo got into your vegetables, and you coped like a farmer.'],
  sale:['noi','Bpâa Nói says you sold her mangoes she was happy with. She doesn’t say that often.'],
  market:['mai','Jéh Mài says you did her shopping and came back with the right things.'],
  soup:['nit','Pêe Níd says the soup was saved, and gives you some of the credit.'],
  truck:['dtom','Châang Dtôhm says you explained what was wrong with that truck better than the truck did.'],
  back:['ploi','Mǒh Ploi says you explained Lung Daeng’s back better than he would have.'],
  plan:['saa','Yaai Sǎa says you got the fair ready when nothing had been hung up.'],
  fair:['saa','Yaai Sǎa says you told her the whole story of the fair, right to the end.']},
 // every part of the story played, none skipped
 all:['dtay','Dtây says you saw the whole thing through, from the wrong key to the karaoke.'],
 // any guest can tell these. {name} is the one telling, {n} a count, {thing} something in your flat
 chats:'{name} says the two of you have had {n} proper chats.',
 bought:'{name} has been counting. You’ve bought {n} things for the flat, and asked for them in Thai.',
 one:'{name} has spotted the {thing}. You asked for it in Thai.',
 haggled:'{name} heard you got the {thing} for less than the asking price. Word travels.',
 days:'{name} heard you’ve practised on {n} different days, and is quietly impressed.'};
// CONTENT ONLY for "Reading practice" (src/43-script-more.js).
// new: signs nobody has met anywhere else in the game. Thai | romanised | English | place | lettering | wrong readings. Rows as in signs.js.
//   A sign is shown once and never again, so don't reuse one from signs.js, a word list or a story. tests/script2.js checks that.
// look: pairs that are easy to mix up, commonest first. skip: words whose usual sound is longer or shorter than they are spelt, so three spoken versions side by side would give the answer away. เห็น is there because its other versions can be read two ways.
MORE.script={new:`
ต้มปลา|dtôm bplaa|fish soup|food|m|dtâam bplaa,dtôm bpee
ร้านอร่อย|ráan à-ròi|a place with good food|food|n|ráan rao,naan à-ròi
ร้านไก่ย่าง|ráan gài yâang|grilled chicken shop|food|b|ráan gài yaang,naan gài yâang
ร้านนวด|ráan nûad|massage shop|massage|w|ráan mûad,naan nûad
แกงไก่|gaeng gài|chicken curry|food|k|gayng gài,gaeng glai
ไข่ดาว|kài daao|fried egg|food|m|kài dtaao,gài daao
แกงส้ม|gaeng sôm|sour curry|food|k|gaeng lom,gayng sôm
หมูกรอบ|mǔu gròhb|crispy pork|food|m|nǔu gròhb,mǔu glòhb
หมูย่าง|mǔu yâang|grilled pork|food|m|mǔu yaang,nǔu yâang
สวนหลวง|sǔan lǔang|Suan Luang, a district of Bangkok|taxi|b|sǎan lǔang,sǔan lohng
ห้องเย็น|hôhng yen|cold room|super|b|tóhng yen,hôhng bpen
ข้าวมันไก่|kâaw man gài|rice with poached chicken|food|n|kâaw nan gài,kàaw man gài
ทางเท้า|taang-táao|pavement|town|b|haang-táao,taang-hâao
ข้าวผัดปู|kâaw pàd bpuu|crab fried rice|food|m|kâaw pád buu,kàaw pàd bpaa
จอดรับส่ง|jòhd ráb sòng|stop here to drop off or pick up|hospital|b|wôhd ráb sòng,jòhd lób sòng
สนามบิน|sà-nǎam-bin|airport|taxi|g|sà-nǎam-bpin,sà-mǎan-bin
ทางเดิน|taang-doen|walkway|bts|g|taang-dtoen,haang-doen
หนังสือมือสอง|nǎng-sǔe mue sǒhng|second-hand books|mall|w|nǎng-sǔe mee sǒhng,mǎng-sǔe mue sǒhng
พื้นเปียก|púen bpìag|wet floor|mall|r|fúen bpìag,púen bìag
ชาเขียว|chaa kǐaw|green tea|cafe|k|kaa kǐaw,chaa chǐaw
ชามะนาว|chaa má-naao|iced lime tea|cafe|k|kaa má-naao,chaa má-maao
ห้องประชุม|hôhng bprà-chum|meeting room|immig|b|hôhng brà-chum,tóhng bprà-chum
น้ำส้ม|nám-sôm|orange juice|super|m|nám-lom,mám-sôm
แจ้งของหาย|jâeng kǒhng hǎai|report lost property|bts|g|jâeng kǒhng kǎai,wâeng kǒhng hǎai
เปิดทุกวัน|bpòed túg wan|open every day|pharm|r|bòed túg wan,bpòed hùg wan
สุนัขดุ|sù-nág dù|beware: fierce dog|condo|r|sù-nág duu,lù-nág dù
ร้านตัดผม|ráan dtàd-phǒm|barber|salon|b|ráan dàd-phǒm,naan dtàd-phǒm
ร้านหนังสือ|ráan nǎng-sǔe|bookshop|mall|w|ráan nǎng-sěe,ráan mǎng-sǔe
โรงหนัง|rohng-nǎng|cinema|mall|n|rohng-mǎng,dtohng-nǎng
โปรดเงียบ|bpròhd ngîab|quiet, please|hospital|b|bròhd ngîab,bpròhd yîab
ที่นั่งสำรอง|têe-nâng sǎm-rohng|priority seat|bts|b|têe-nâng lǎm-rohng,hêe-nâng sǎm-rohng
โอนเงิน|ohn ngoen|money transfers|bank|g|ohm ngoen,oen ngoen
สวนสัตว์|sǔan-sàd|zoo|taxi|g|sǎan-sàd,sǔan-sùd
ติดต่อสอบถาม|dtìd-dtòh sòhb-tǎam|enquiries|immig|b|dìd-dtòh sòhb-tǎam,dtìd-dtòh lôhb-tǎam
สำนักงาน|sǎm-nág-ngaan|office|condo|b|sǎm-mág-ngaan,lam-nág-ngaan
ไอศกรีม|ai-sà-greem|ice cream|cafe|n|ai-kà-greem,ai-sà-kreem
ลดพิเศษ|lód pí-sàyd|special discount|super|r|lód pí-kàyd,sòd pí-sàyd
เขตปลอดบุหรี่|kàyd bplòhd bù-rèe|no-smoking area|mall|g|chàyd bplòhd bù-rèe,kàyd blòhd bù-rèe
ไปรษณีย์|bprai-sà-nee|post office|town|r|brai-sà-nee,bprai-sà-tee
หญิง|yǐng|women|mall|g|nǐng,hǐng
ห้องน้ำหญิง|hôhng-náam yǐng|women’s toilet|guest|p|hôhng-náam nǐng,tóhng-náam yǐng
ขออภัย|kǒh-à-pai|sorry for the trouble|bts|b|kǒh à-tai,chǒh à-pai
ปิดซ่อม|bpìd sôhm|closed for repairs|gym|p|bpìd chôhm,bìd sôhm
ร้านซักรีด|ráan ság-rêed|laundry shop|town|b|ráan chág-rêed,ráan ság-lêed
ทางออกฉุกเฉิน|taang òhg chùg-chǒen|emergency exit|mall|g|taang òhg nùg-chǒen,haang òhg chùg-chǒen
กาแฟเย็น|gaa-fae yen|iced coffee|cafe|k|gaa-pae yen,gaa-fae bpen
แถมฟรี|tǎem free|free with your purchase|super|r|tǎem pree,gaem free
ทางหนีไฟ|taang něe fai|fire escape|condo|g|taang něe pai,haang něe fai
สถานีรถไฟ|sà-tǎa-nee ród-fai|railway station|taxi|b|sà-gaa-nee ród-fai,sà-tǎa-nee ród-pai
รับฝากของ|ráb fàag kǒhng|bags kept here|mall|p|ráb pàag kǒhng,ráb fàag chǒhng
ฝากเงิน|fàag ngoen|pay in money|bank|g|pàag ngoen,fàag ngeen
ระวังฝุ่น|rá-wang fùn|mind the dust|garage|r|rá-wang pùn,lá-wang fùn
ก๋วยเตี๋ยวเรือ|gǔay-dtǐaw ruea|boat noodles|food|n|gǔay-dǐaw ruea,gǔay-dtǐaw suea
โจ๊กหมู|jóhg mǔu|rice porridge with pork|food|m|jòhg mǔu,jóhg nǔu
สนามกีฬา|sà-nǎam gee-laa|sports ground|gym|g|sà-nǎam gee-paa,sà-mǎan gee-laa
ห้ามติดโฆษณา|hâam dtìd kôhd-sà-naa|no posters|bts|r|hâam dtìd môhd-sà-naa,hâam dìd kôhd-sà-naa
ติ่มซำฮ่องกง|dtìm-sam hôhng-gong|Hong Kong dim sum|food|n|dtìm-sam òhng-gong,dìm-sam hôhng-gong
ผิดกฎหมาย|pìd gòd-mǎai|against the law|immig|r|pìd gòn-mǎai,fìd gòd-mǎai
สอนภาษาอังกฤษ|sǒhn paa-sǎa ang-grìd|English lessons|town|b|sǒhn taa-sǎa ang-grìd,sǒhn paa-bǎa ang-grìd
ลานกรีฑา|laan gree-taa|running track|gym|b|laan gree-maa,saan gree-taa
ศูนย์วัฒนธรรม|sǔun wád-tá-ná-tam|cultural centre|bts|g|kǔun wád-tá-ná-tam,sǔun wád-dtà-ná-tam
ปฏิทินปีใหม่|bpà-dtì-tin bpee mài|new year calendars|mall|r|bpà-tì-tin bpee mài,bpà-dtì-hin bpee mài
`.trim().split('\n').map(r=>{const [th,rom,en,at,look,no]=r.split('|');return {th,rom,en,at,look,no:no.split(',')}}),
look:'ดต บป นม ผพ ขช คด ถภ ชซ พฟ ผฝ ฟฝ ศค ษบ สล รธ หท ฉน ฐธ ญณ อฮ ฆม ฬพ ฑท ฎฏ ฤถ ฒต ฌณ'.split(' '),
skip:'น้ำ ได้ ไม้ เช้า เท้า เก้า ท่าน ก็ ไหม ไหว้ เปล่า ต้อง ส้อม ช้อน หน่อย ค่อย แน่น แล้ว เห็น'.split(' ')};
(MORE.gloss??=[]).push(`
sà-nǎam|สนาม|field; ground
sà-nǎam-bin|สนามบิน|airport
púen|พื้น|floor
lǔang|หลวง|royal; great
taang-táao|ทางเท้า|pavement
taang-doen|ทางเดิน|walkway
sǒhng|สอง|second; two
jâeng|แจ้ง|report; tell
sù-nág|สุนัข|dog (the polite word)
rohng-nǎng|โรงหนัง|cinema
bpròhd|โปรด|please (on signs)
têe-nâng|ที่นั่ง|seat
sǎm-rohng|สำรอง|reserved; spare
sǔan-sàd|สวนสัตว์|zoo
dtìd-dtòh|ติดต่อ|contact
sǎm-nág-ngaan|สำนักงาน|office
ai-sà-greem|ไอศกรีม|ice cream
kàyd|เขต|area; zone
bplòhd|ปลอด|free from
bprai-sà-nee|ไปรษณีย์|post
yǐng|หญิง|woman
à-pai|อภัย|forgive
ság-rêed|ซักรีด|laundry; wash and iron
kôhd-sà-naa|โฆษณา|advertisement
dtìm-sam|ติ่มซำ|dim sum
hôhng-gong|ฮ่องกง|Hong Kong
wád-tá-ná-tam|วัฒนธรรม|culture
`);
// CONTENT ONLY. Example sentences for the first words, which had none. Row: word id | Thai | romanised | English
(MORE.ex??=[]).push(`
maa|พี่นิดมาหรือยัง|pêe níd maa rǔe yang|Is Níd here yet?
maa|เดี๋ยวช่างมาตอนเย็นนะ|dǐaw châang maa dtohn-yen ná|The repairman’s coming this evening.
maa|มานั่งตรงนี้สิ|maa nâng dtrong-née sì|Come and sit here.
mee|มีน้ำแข็งไหมครับ|mee nám-kǎeng mái khráb|Do you have any ice?
mee|วันนี้ไม่มีเงินสดเลย|wan-née mâi mee ngoen-sòd loei|I’ve got no cash at all today.
mee|ในตู้เย็นมีอะไรบ้าง|nai dtûu-yen mee à-rai bâang|What’s in the fridge?
naan|รอนานไหมครับ|roh naan mái khráb|Have you been waiting long?
naan|ไม่เจอกันนานเลยนะ|mâi joe gan naan loei ná|Long time no see.
naan|อย่าไปนานนะ|yàa bpai naan ná|Don’t be gone long.
maag|ส้มตำร้านนี้อร่อยมาก|sôm-dtam ráan née à-ròi mâag|The papaya salad here is really good.
maag|วันนี้รถติดมากเลย|wan-née ród-dtìd mâag loei|The traffic’s terrible today.
maag|อย่ากินเผ็ดมากนะ|yàa gin pèd mâag ná|Don’t eat too much spicy food.
dee|หมอคนนี้ดีไหม|mǒh khon née dee mái|Is this doctor good?
dee|วันนี้อากาศดีจัง|wan-née aa-gàad dee jang|The weather’s so good today.
dee|แอร์ห้องผมไม่ค่อยดี|ae hôhng phǒm mâi kôi dee|The air con in my room isn’t very good.
bpee|อยู่กรุงเทพกี่ปีแล้ว|yùu grung-tâyb gèe bpee láew|How many years have you been in Bangkok?
bpee|ปีหน้าผมจะไปเชียงใหม่|bpee nâa phǒm jà bpai chiang-mài|I’m going to Chiang Mai next year.
bpee|ปีนี้ร้อนมากเลย|bpee née róhn mâag loei|It’s really hot this year.
bplaa|ปลาตัวนี้สดไหมครับ|bplaa dtua née sòd mái khráb|Is this fish fresh?
bplaa|แม่กำลังทอดปลาอยู่|mâe gam-lang tôhd bplaa yùu|Mum’s frying fish.
bplaa|ผมไม่ค่อยชอบกินปลา|phǒm mâi kôi chôhb gin bplaa|I don’t really like fish.
dtaa|ฝุ่นเข้าตาผม|fùn kâo dtaa phǒm|I’ve got dust in my eye.
dtaa|หลับตาก่อนนะ|làb dtaa gòhn ná|Close your eyes first, okay?
dtaa|ทำไมตาแดงล่ะ|tam-mai dtaa daeng lâ|Why are your eyes red?
dtee|อย่าตีน้องนะ|yàa dtee nóhng ná|Don’t hit your little brother.
dtee|ใครตีกลองเสียงดังจัง|krai dtee glohng sǐang-dang jang|Who’s hitting that drum so loudly?
dtee|แม่ไม่เคยตีผมเลย|mâe mâi koei dtee phǒm loei|My mum never hit me.
bpai|พรุ่งนี้ไปไหนครับ|prûng-née bpai nǎi khráb|Where are you going tomorrow?
bpai|ผมไปทำงานก่อนนะครับ|phǒm bpai tam-ngaan gòhn ná khráb|I’m off to work now.
bpai|ไปด้วยกันไหม|bpai dûay-gan mái|Do you want to go together?
mai|ผมไม่กินเผ็ดครับ|phǒm mâi gin pèd khráb|I don’t eat spicy food.
mai|ทำไมยังไม่นอนอีก|tam-mai yang mâi nohn ìig|Why aren’t you in bed yet?
mai|วันนี้ฝนไม่ตก|wan-née fǒn mâi dtòg|It’s not raining today.
gai|ขอข้าวผัดไก่จานหนึ่งครับ|kǒh kâaw-pàd gài jaan nùeng khráb|One chicken fried rice, please.
gai|ไก่ทอดหมดแล้วค่ะ|gài tôhd mòd láew khâ|The fried chicken’s all gone.
gai|บ้านยายมีไก่สิบตัว|bâan yaai mee gài sìb dtua|There are ten chickens at Grandma’s.
glai|สถานีอยู่ไกลไหมครับ|sà-tǎa-nee yùu glai mái khráb|Is the station far?
glai|บ้านเขาอยู่ไกลจากตลาด|bâan káo yùu glai jàag dtà-làad|Their house is a long way from the market.
glai|ไกลจัง เดินไม่ไหวแล้ว|glai jang, doen mâi wǎi láew|It’s so far. I can’t walk any more.
gee|ตอนนี้กี่โมงแล้วครับ|dtohn-née gèe mohng láew khráb|What time is it now?
gee|ต้องรออีกกี่นาที|dtông roh ìig gèe naa-tee|How many more minutes do I have to wait?
gee|ยังไม่รู้ว่าจะมากี่คน|yang mâi rúu wâa jà maa gèe khon|I don’t know how many people are coming yet.
bpaag|อ้าปากหน่อยครับ|âa bpàag nòi khráb|Open your mouth, please.
bpaag|เจ็บปาก กินเผ็ดไม่ได้|jèb bpàag, gin pèd mâi dâai|My mouth’s sore. I can’t eat spicy food.
bpaag|เช็ดปากก่อนนะลูก|chéd bpàag gòhn ná lûug|Wipe your mouth first, dear.
meed|มีดเล่มนี้คมมาก ระวังนะ|mêed lêm née kom mâag, rá-wang ná|This knife’s very sharp. Be careful.
meed|ขอยืมมีดหน่อยได้ไหม|kǒh yuem mêed nòi dâai mái|Could I borrow a knife?
meed|เก็บมีดไว้ในลิ้นชักนะ|gèb mêed wái nai lín-chág ná|Put the knife away in the drawer, okay?
kai|เอาไข่กี่ฟองคะ|ao kài gèe fohng khá|How many eggs would you like?
kai|ไข่แตกหมดเลย|kài dtàeg mòd loei|The eggs are all broken.
kai|ผมกินไข่ต้มทุกเช้า|phǒm gin kài dtôm túg cháo|I have boiled eggs every morning.
kaaw|ขอข้าวอีกจานครับ|kǒh kâaw ìig jaan khráb|Another plate of rice, please.
kaaw|หุงข้าวไว้แล้วนะ|hǔng kâaw wái láew ná|I’ve already cooked the rice.
kaaw|ลุงปลูกข้าวที่ไหน|lung bplùug kâaw têe-nǎi|Where do you grow your rice, Uncle?
naam|ขอน้ำหน่อยครับ|kǒh náam nòi khráb|Could I have some water, please?
naam|น้ำไม่ไหลตั้งแต่เช้า|náam mâi lǎi dtâng-dtàe cháo|There’s been no water since this morning.
naam|ดื่มน้ำเยอะๆ นะ|dùem náam yóe-yóe ná|Drink plenty of water.
muu|เอาหมูหรือไก่คะ|ao mǔu rǔe gài khá|Would you like pork or chicken?
muu|แฟนผมไม่กินหมูครับ|faen phǒm mâi gin mǔu khráb|My partner doesn’t eat pork.
muu|โห หมูตัวนี้ใหญ่จัง|hǒh, mǔu dtua née yài jang|Wow, this pig’s huge.
pag|ไม่ใส่ผักนะครับ|mâi sài pàg ná khráb|No vegetables in it, please.
pag|เด็กคนนี้ไม่ชอบกินผัก|dèg khon née mâi chôhb gin pàg|This child doesn’t like vegetables.
pag|ผักกำละเท่าไหร่ครับ|pàg gam lá tâo-rài khráb|How much are the vegetables a bunch?
dtalaad|ตลาดเปิดกี่โมงครับ|dtà-làad bpòed gèe mohng khráb|What time does the market open?
dtalaad|เดี๋ยวผมไปตลาด เอาอะไรไหม|dǐaw phǒm bpai dtà-làad, ao à-rai mái|I’m going to the market. Do you want anything?
dtalaad|ของที่ตลาดถูกกว่าเยอะ|kǒhng têe dtà-làad tùug gwàa yóe|Things are much cheaper at the market.
suan|ยายอยู่ในสวนหลังบ้าน|yaai yùu nai sǔan lǎng bâan|Grandma’s in the garden behind the house.
suan|ไปนั่งในสวนกันไหม|bpai nâng nai sǔan gan mái|Shall we go and sit in the garden?
suan|สวนบ้านพี่สวยจัง|sǔan bâan pêe sǔay jang|Your garden’s so pretty.
dtonmai|ต้นไม้ต้นนี้สูงจัง|dtôn-mái dtôn née sǔung jang|This tree’s so tall.
dtonmai|อย่าจอดรถใต้ต้นไม้|yàa jòhd ród dtâi dtôn-mái|Don’t park under the tree.
dtonmai|ใครปลูกต้นไม้ตรงนี้|krai bplùug dtôn-mái dtrong-née|Who planted a tree here?
dogmai|ซื้อดอกไม้ให้แม่หรือยัง|súe dòhg-mái hâi mâe rǔe yang|Have you bought flowers for Mum yet?
dogmai|ดอกไม้หอมจังเลย|dòhg-mái hǒhm jang loei|The flowers smell so nice.
dogmai|ขอดอกไม้สีขาวสิบดอกครับ|kǒh dòhg-mái sěe-kǎaw sìb dòhg khráb|Ten white flowers, please.
fon|ฝนจะตกแล้ว รีบกลับเถอะ|fǒn jà dtòg láew, rêeb glàb tòe|It’s about to rain. Let’s hurry back.
fon|ที่บ้านฝนตกไหม|têe bâan fǒn dtòg mái|Is it raining at home?
fon|ฝนตกทุกวันเลย เบื่อจัง|fǒn dtòg túg-wan loei, bùea jang|It rains every day. I’m so fed up.
tung|ไม่เอาถุงครับ|mâi ao tǔng khráb|I don’t need a bag, thanks.
tung|ขอถุงใหญ่ใบหนึ่งได้ไหม|kǒh tǔng yài bai nùeng dâai mái|Could I have a big bag?
tung|ถุงขาด ไข่แตกหมดเลย|tǔng kàad, kài dtàeg mòd loei|The bag tore and all the eggs broke.
gluay|กล้วยหวีนี้เท่าไหร่ครับ|glûay wěe née tâo-rài khráb|How much is this bunch of bananas?
gluay|กล้วยยังไม่สุกเลย|glûay yang mâi sùg loei|The bananas aren’t ripe yet.
gluay|กินกล้วยก่อนไปวิ่งสิ|gin glûay gòhn bpai wîng sì|Have a banana before you go for a run.
dtaengmoh|แตงโมลูกนี้หวานไหมครับ|dtaeng-moh lûug née wǎan mái khráb|Is this watermelon sweet?
dtaengmoh|ช่วยหั่นแตงโมให้หน่อย|chûay hàn dtaeng-moh hâi nòi|Could you cut up the watermelon for me?
dtaengmoh|ร้อนแบบนี้ อยากกินแตงโม|róhn bàeb-née, yàag gin dtaeng-moh|When it’s hot like this, I want watermelon.
nom|กาแฟไม่ใส่นมนะครับ|gaa-fae mâi sài nom ná khráb|Coffee with no milk, please.
nom|นมในตู้เย็นหมดอายุแล้ว|nom nai dtûu-yen mòd-aa-yú láew|The milk in the fridge is out of date.
nom|แม่ซื้อนมมาหรือยัง|mâe súe nom maa rǔe yang|Has Mum bought the milk yet?
kuad|เปิดขวดนี้ให้หน่อยได้ไหม|bpòed kùad née hâi nòi dâai mái|Could you open this bottle for me?
kuad|ผมซื้อน้ำปลามาสองขวด|phǒm súe nám-bplaa maa sǒng kùad|I bought two bottles of fish sauce.
kuad|ขวดเปล่าทิ้งที่ไหนครับ|kùad bplào tíng têe-nǎi khráb|Where do I throw away empty bottles?
paeng|แพงไป ลดหน่อยได้ไหมครับ|paeng bpai, lód nòi dâai mái khráb|That’s too expensive. Could you lower it a bit?
paeng|ค่าไฟเดือนนี้แพงมาก|kâa-fai duean née paeng mâag|The electricity’s really expensive this month.
paeng|ทำไมร้านนี้แพงจัง|tam-mai ráan née paeng jang|Why is this shop so expensive?
tuug|มีถูกกว่านี้ไหมครับ|mee tùug gwàa née mái khráb|Do you have anything cheaper?
tuug|ซื้อตอนเย็นถูกกว่า|súe dtohn-yen tùug gwàa|It’s cheaper to buy in the evening.
tuug|โห ถูกจัง เอาสองอันเลย|hǒh, tùug jang, ao sǒng an loei|Wow, that’s cheap. I’ll take two.
kaai|ป้าขายอะไรบ้างครับ|bpâa kǎai à-rai bâang khráb|What do you sell, Auntie?
kaai|ผมอยากขายรถคันเก่า|phǒm yàag kǎai ród kan gào|I want to sell my old car.
kaai|เจ๊ขายหมดแล้วจ้ะ|jéh kǎai mòd láew jâ|I’ve sold out, dear.
sue|เสื้อตัวนี้ซื้อที่ไหน|sûea dtua née súe têe-nǎi|Where did you buy this shirt?
sue|ลืมซื้อไข่อีกแล้ว|luem súe kài ìig láew|I forgot to buy eggs again.
sue|ซื้อน้ำแข็งมาด้วยนะ|súe nám-kǎeng maa dûay ná|Buy some ice too, okay?
lod|ลดอีกนิดได้ไหมครับ|lód ìig níd dâai mái khráb|Could you come down a bit more?
lod|ซื้อสองตัว ลดให้ห้าสิบบาท|súe sǒng dtua, lód hâi hâa-sìb bàad|Buy two and I’ll take fifty baht off.
lod|ลดไม่ได้แล้วจ้ะ ถูกมากแล้ว|lód mâi dâai láew jâ, tùug mâag láew|I can’t go any lower. It’s already very cheap.
yuem|ขอยืมปากกาหน่อยครับ|kǒh yuem bpàag-gaa nòi khráb|Could I borrow a pen, please?
yuem|ใครยืมร่มผมไป|krai yuem rôm phǒm bpai|Who borrowed my umbrella?
yuem|เขายืมไปแล้วไม่คืนเลย|káo yuem bpai láew mâi kuen loei|They borrowed it and never gave it back.
sohm|ซ่อมแอร์กี่วันเสร็จครับ|sôhm ae gèe wan sèd khráb|How many days will it take to repair the air con?
sohm|มอเตอร์ไซค์คันนี้ซ่อมไม่ได้แล้ว|moh-dtoe-sai kan née sôhm mâi dâai láew|This motorbike can’t be repaired any more.
sohm|ช่วยซ่อมก๊อกน้ำให้หน่อยครับ|chûay sôhm góhg-náam hâi nòi khráb|Could you repair the tap for me, please?
bon|บ่นอะไรอีกล่ะ|bòn à-rai ìig lâ|What are you complaining about now?
bon|เขาบ่นว่าร้อนทุกวัน|káo bòn wâa róhn túg-wan|They complain about the heat every day.
bon|หยุดบ่นได้แล้ว|yùd bòn dâai láew|That’s enough complaining.
kamoi|ใครขโมยรองเท้าผม|krai kà-moi rohng-táao phǒm|Who stole my shoes?
kamoi|จักรยานผมโดนขโมยเมื่อคืน|jàg-grà-yaan phǒm dohn kà-moi mûea-kuen|My bike got stolen last night.
kamoi|แมวขโมยปลาไปแล้ว|maew kà-moi bplaa bpai láew|The cat’s stolen the fish.
`);
(MORE.gloss??=[]).push(`
âa|อ้า|open wide (your mouth)
hǔng|หุง|cook (rice)
tíng|ทิ้ง|throw away
dohn|โดน|have something bad done to you
`);
// Extra example sentences for the first hundred words, two each: word|Thai|romanised|English. The player meets them in reviews.
(MORE.ex??=[]).push(`
naa|นาตรงนี้ของใครครับ|naa dtrong-née kǒhng krai khráb|Whose rice field is this?
naa|ปีนี้ในนาไม่มีน้ำเลย|bpee née nai naa mâi mee náam loei|There’s no water in the rice fields at all this year.
sug|มะม่วงลูกนี้สุกหรือยัง|má-mûang lûug née sùg rǔe yang|Is this mango ripe yet?
sug|เอาลูกที่สุกแล้วนะครับ|ao lûug têe sùg láew ná khráb|I’d like a ripe one, please.
dib|ลูกนี้ยังดิบอยู่หรือเปล่า|lûug née yang dìb yùu rǔe bplào|Is this one still unripe?
dib|กินมะม่วงดิบเยอะๆ เดี๋ยวปวดท้อง|gin má-mûang dìb yóe-yóe, dǐaw bpùad tóhng|Eat too much unripe mango and you’ll get stomach ache.
dtagraa|ตะกร้าใบนี้เท่าไหร่ครับ|dtà-grâa bai née tâo-rài khráb|How much is this basket?
dtagraa|ตะกร้าหนักมาก ช่วยยกหน่อย|dtà-grâa nàg mâag, chûay yóg nòi|This basket’s really heavy. Help me lift it.
kwaai|ควายตัวนี้ชื่ออะไร|kwaai dtua née chûe à-rai|What’s this buffalo called?
kwaai|ระวัง ควายอยู่กลางถนน|rá-wang, kwaai yùu glaang tà-nǒn|Watch out, there’s a buffalo in the road.
rua|แมวนั่งอยู่บนรั้ว|maew nâng yùu bon rúa|The cat’s sitting on the fence.
rua|ต้องซ่อมรั้วก่อนฝนตก|dtông sôhm rúa gòhn fǒn dtòg|We need to mend the fence before it rains.
maled|แตงโมลูกนี้ไม่มีเมล็ด|dtaeng-moh lûug née mâi mee má-léd|This watermelon is seedless.
maled|เมล็ดนี้ปลูกยังไงครับ|má-léd née bplùug yang-ngai khráb|How do I plant these seeds?
bpui|ปุ๋ยหมดแล้ว ซื้อที่ไหนดี|bpǔi mòd láew, súe têe-nǎi dee|We’re out of fertiliser. Where should we get some?
bpui|อย่าใส่ปุ๋ยเยอะ เดี๋ยวต้นไม้ตาย|yàa sài bpǔi yóe, dǐaw dtôn-mái dtaai|Don’t use too much fertiliser or the plant will die.
rodnaam|พรุ่งนี้ใครจะรดน้ำ|prûng-née krai jà ród-náam|Who’s watering the plants tomorrow?
rodnaam|ฝนตกแล้ว ไม่ต้องรดน้ำหรอก|fǒn dtòg láew, mâi dtông ród-náam ròhg|It’s raining now, so there’s no need to water them.
kum|แพงแต่คุ้มนะ|paeng dtàe kúm ná|It’s expensive, but it’s worth it.
kum|ซ่อมแล้วจะคุ้มไหม|sôhm láew jà kúm mái|Would it be worth repairing?
chang|ชั่งแล้วได้กี่กิโล|châng láew dâai gèe gì-loh|How many kilos did it come to?
chang|ยังไม่ได้ชั่งเลยครับ|yang mâi dâai châng loei khráb|I haven’t weighed it yet.
siadaai|เสียดายที่คุณมาไม่ได้|sǐa-daai têe khun maa mâi dâai|It’s a shame you can’t come.
siadaai|อย่าเพิ่งทิ้ง เสียดาย|yàa pôeng tíng, sǐa-daai|Don’t throw it out yet. It’d be a shame.
naamjai|ขอบคุณที่มีน้ำใจนะครับ|kòhb-khun têe mee náam-jai ná khráb|Thank you for being so kind.
naamjai|เพื่อนบ้านไม่มีน้ำใจเลย|pûean-bâan mâi mee náam-jai loei|The neighbours are so unhelpful.
jairohn|แฟนผมใจร้อนมาก|faen phǒm jai-róhn mâag|My partner is very impatient.
jairohn|ทำไมคุณใจร้อนจัง|tam-mai khun jai-róhn jang|Why are you so impatient?
gebgiaw|ปีนี้เก็บเกี่ยวช้าเพราะฝน|bpee née gèb-gìaw cháa próh fǒn|The harvest is late this year because of the rain.
gebgiaw|จะเก็บเกี่ยวเมื่อไหร่ครับ|jà gèb-gìaw mûea-rài khráb|When are you going to harvest?
nao|อะไรเน่าอยู่ในตู้เย็น|à-rai nâo yùu nai dtûu-yen|What’s gone rotten in the fridge?
nao|รีบกินก่อนมันจะเน่า|rêeb gin gòhn man jà nâo|Eat it soon, before it goes rotten.
bpaa|อย่าเข้าป่าคนเดียว|yàa kâo bpàa khon-diaw|Don’t go into the forest alone.
bpaa|ในป่านี้มีงูไหม|nai bpàa née mee nguu mái|Are there snakes in this forest?
dtaag|ฝนจะตก อย่าเพิ่งตากผ้า|fǒn jà dtòg, yàa pôeng dtàag pâa|It’s going to rain. Don’t hang the washing out yet.
dtaag|ต้องตากกี่วันครับ|dtông dtàag gèe wan khráb|How many days does it need to dry in the sun?
paayu|พายุมาแล้ว รีบเข้าบ้าน|paa-yú maa láew, rêeb kâo bâan|The storm’s here. Quick, get inside.
paayu|เมื่อคืนพายุแรงมาก|mûea-kuen paa-yú raeng mâag|The storm was really strong last night.
tuam|ถ้าฝนตกหนัก บ้านจะท่วมไหม|tâa fǒn dtòg nàg, bâan jà tûam mái|If it rains hard, will the house flood?
tuam|ซอยนี้ท่วมทุกปีเลย|soi née tûam túg bpee loei|This street floods every year.
dtaachang|ตาชั่งเสียหรือเปล่าครับ|dtaa-châng sǐa rǔe bplào khráb|Are the scales broken?
dtaachang|ขอยืมตาชั่งหน่อยได้ไหม|kǒh yuem dtaa-châng nòi dâai mái|Could I borrow your scales?
stall|แผงผลไม้อยู่ตรงไหนครับ|pǎeng pǒn-lá-mái yùu dtrong nǎi khráb|Where’s the fruit stall?
stall|วันนี้แผงป้าปิด|wan-née pǎeng bpâa bpìd|Auntie’s stall is closed today.
gunghaeng|ส้มตำไม่ใส่กุ้งแห้งได้ไหม|sôm-dtam mâi sài gûng-hâeng dâai mái|Can I have the papaya salad without dried shrimp?
gunghaeng|กุ้งแห้งถุงนี้เค็มไปหน่อย|gûng-hâeng tǔng née kem bpai nòi|This bag of dried shrimp is a bit too salty.
prig|ใส่พริกสองเม็ดพอ|sài príg sǒng méd poh|Just put two chillies in.
prig|ที่บ้านมีพริกเหลือไหม|têe bâan mee príg lǔea mái|Do we have any chillies left at home?
gratiam|ผมไม่กินกระเทียมครับ|phǒm mâi gin grà-tiam khráb|I don’t eat garlic.
gratiam|ต้องใช้กระเทียมกี่หัว|dtông chái grà-tiam gèe hǔa|How many heads of garlic do we need?
homdaeng|หอมแดงแพงขึ้นอีกแล้ว|hǒhm-daeng paeng kûen ìig láew|Shallots have gone up again.
homdaeng|หั่นหอมแดงแล้วแสบตา|hàn hǒhm-daeng láew sàeb dtaa|Slicing shallots makes my eyes sting.
manaao|มะนาวลูกนี้ไม่มีน้ำเลย|má-naao lûug née mâi mee náam loei|There’s no juice in this lime at all.
manaao|ขอมะนาวเพิ่มได้ไหมครับ|kǒh má-naao pôem dâai mái khráb|Could I have some more lime?
pagchee|ลืมบอกว่าไม่เอาผักชี|luem bòhg wâa mâi ao pàg-chee|I forgot to say no coriander.
pagchee|ทำไมใส่ผักชีเยอะจัง|tam-mai sài pàg-chee yóe jang|Why did you put so much coriander in?
ngoentohn|ลืมเงินทอนหรือเปล่าครับ|luem ngoen-tohn rǔe bplào khráb|Did you forget your change?
ngoentohn|เงินทอนไม่ครบครับ|ngoen-tohn mâi krób khráb|You haven’t given me enough change.
gam|กำละเท่าไหร่ครับ|gam lá tâo-rài khráb|How much is it per bunch?
gam|ผักกำนี้ไม่สดเลย|pàg gam née mâi sòd loei|This bunch of greens isn’t fresh at all.
taem|แถมให้หน่อยได้ไหม|tǎem hâi nòi dâai mái|Could you throw in a little extra?
taem|ป้าแถมมะนาวให้สองลูก|bpâa tǎem má-naao hâi sǒng lûug|Auntie threw in two limes for free.
mao|มีเท่าไหร่ เหมาหมดเลย|mee tâo-rài, mǎo mòd loei|However many you’ve got, I’ll take the lot.
mao|เมื่อวานมีคนเหมาไปแล้ว|mûea-waan mee khon mǎo bpai láew|Someone bought the lot yesterday.
maigrataang|ยกไม้กระถางเข้ามาหน่อย|yóg mái-grà-tǎang kâo maa nòi|Bring the pot plants in, would you?
maigrataang|ไม้กระถางล้มเพราะลม|mái-grà-tǎang lóm próh lom|The wind knocked the pot plant over.
gluaymai|กล้วยไม้ไม่ชอบแดดแรง|glûay-mái mâi chôhb dàed raeng|Orchids don’t like strong sun.
gluaymai|ซื้อกล้วยไม้ไปฝากแม่ดีไหม|súe glûay-mái bpai fàag mâe dee mái|Shall we get Mum an orchid?
giitaa|กีตาร์ตัวนี้ของใคร|gee-dtâa dtua née kǒhng krai|Whose guitar is this?
giitaa|ดึกแล้ว อย่าเล่นกีตาร์|dùeg láew, yàa lên gee-dtâa|It’s late. Don’t play the guitar.
ruubwaad|รูปวาดนี้คุณวาดเองเหรอ|rûub-wâad née khun wâad ayng rǒe|Did you paint this yourself?
ruubwaad|รูปวาดใหญ่ไป แขวนไม่ได้|rûub-wâad yài bpai, kwǎen mâi dâai|The painting’s too big to hang.
dtuubplaa|ต้องล้างตู้ปลาทุกอาทิตย์|dtông láang dtûu-bplaa túg aa-tíd|The fish tank needs cleaning every week.
dtuubplaa|ตู้ปลารั่ว น้ำเต็มพื้นเลย|dtûu-bplaa rûa, náam dtem púen loei|The fish tank’s leaking. There’s water all over the floor.
puangmaalai|พวงมาลัยมะลิหอมจัง|puang-maa-lai-má-lí hǒhm jang|The jasmine garland smells lovely.
puangmaalai|ขอพวงมาลัยมะลิสองพวงครับ|kǒh puang-maa-lai-má-lí sǒng puang khráb|Two jasmine garlands, please.
gaprao|ขอกะเพราหมูไม่เผ็ดครับ|kǒh gà-prao mǔu mâi pèd khráb|Pork with holy basil, not spicy, please.
gaprao|ลืมซื้อกะเพรา ทำยังไงดี|luem súe gà-prao, tam yang-ngai dee|I forgot to buy holy basil. What shall we do?
gradinglom|ลมแรง กระดิ่งลมดังทั้งคืน|lom raeng, grà-dìng-lom dang táng kuen|It was so windy that the wind chime rang all night.
gradinglom|แขวนกระดิ่งลมตรงนี้ดีไหม|kwǎen grà-dìng-lom dtrong-née dee mái|Shall we hang the wind chime here?
mohnkaang|มีหมอนข้างขายไหมครับ|mee mǒhn-kâang kǎai mái khráb|Do you sell bolsters?
mohnkaang|ไม่มีหมอนข้างแล้วนอนไม่หลับ|mâi mee mǒhn-kâang láew nohn-mâi-làb|I can’t sleep without a bolster.
dtuggadtaa|น้องร้องหาตุ๊กตาหมี|nóhng róhng hǎa dtúg-gà-dtaa-měe|The little one’s crying for the teddy bear.
dtuggadtaa|ตุ๊กตาหมีตัวใหญ่ราคาเท่าไหร่|dtúg-gà-dtaa-měe dtua yài raa-kaa tâo-rài|How much is the big teddy bear?
moh|หม้อใหญ่กว่านี้มีไหม|môh yài gwàa née mee mái|Do you have a bigger pot than this?
moh|อย่าลืมล้างหม้อด้วยนะ|yàa luem láang môh dûay ná|Don’t forget to wash the pot too.
grata|กระทะใบนี้เล็กไปหน่อย|grà-tá bai née lég bpai nòi|This wok’s a bit too small.
grata|ใช้กระทะหรือหม้อดี|chái grà-tá rǔe môh dee|Should I use a wok or a pot?
krog|ครกหนักมาก ยกไม่ไหว|króg nàg mâag, yóg mâi wǎi|The mortar’s so heavy I can’t lift it.
krog|ป้า ขอยืมครกหน่อยครับ|bpâa, kǒh yuem króg nòi khráb|Auntie, could I borrow your mortar?
saag|มีครกแต่ไม่มีสาก|mee króg dtàe mâi mee sàag|We’ve got a mortar but no pestle.
saag|เห็นสากไหม หาไม่เจอ|hěn sàag mái, hǎa-mâi-joe|Have you seen the pestle? I can’t find it.
kiang|หั่นหมูแล้วล้างเขียงด้วย|hàn mǔu láew láang kǐang dûay|Wash the chopping board after you cut the pork.
kiang|เขียงอันไหนใช้หั่นผัก|kǐang an nǎi chái hàn pàg|Which chopping board is for vegetables?
dtaliw|ตะหลิวอยู่ในลิ้นชักไหน|dtà-lǐw yùu nai lín-chág nǎi|Which drawer is the spatula in?
dtaliw|ตะหลิวหัก ต้องซื้อใหม่|dtà-lǐw hàg, dtông súe mài|The spatula’s snapped. We need to buy a new one.
tabpee|ขอทัพพีตักข้าวหน่อย|kǒh táb-pee dtàg kâaw nòi|Pass me the ladle for the rice, please.
tabpee|ทัพพีตกพื้น ล้างก่อนนะ|táb-pee dtòg púen, láang gòhn ná|The ladle fell on the floor. Wash it first.
nambplaa|ขอพริกน้ำปลาด้วยครับ|kǒh príg nám-bplaa dûay khráb|Some fish sauce with chillies too, please.
nambplaa|น้ำปลาหมด ใช้เกลือแทนได้ไหม|nám-bplaa mòd, chái gluea taen dâai mái|We’re out of fish sauce. Can I use salt instead?
sab|สับพริกแล้วล้างมือด้วยนะ|sàb príg láew láang mue dûay ná|Wash your hands after you chop the chillies.
sab|ต้องสับละเอียดแค่ไหน|dtông sàb lá-ìad kâe-nǎi|How finely should I chop it?
glomglohm|ยังไม่กลมกล่อม เติมน้ำตาลอีกนิด|yang mâi glom-glòhm, dtoem nám-dtaan ìig níd|It’s not quite balanced yet. Add a touch more sugar.
glomglohm|ทำยังไงให้กลมกล่อมแบบนี้|tam yang-ngai hâi glom-glòhm bàeb-née|How do you get the taste so well balanced?
burnt|ไข่ไหม้แล้ว ทอดใหม่ดีกว่า|kài mâi láew, tôhd mài dee gwàa|The egg’s burnt. Better fry another one.
burnt|ได้กลิ่นอะไรไหม้ไหม|dâai glìn à-rai mâi mái|Can you smell something burning?
lian|เลี่ยนจัง ขอมะนาวหน่อย|lîan jang, kǒh má-naao nòi|This is so rich. Pass me some lime.
lian|ใส่กะทิเยอะจะเลี่ยนไหม|sài gà-tí yóe jà lîan mái|Will it be too rich with a lot of coconut milk?
loh|ล้อกระเป๋าหักแล้ว|lóh grà-bpǎo hàg láew|The wheel on my suitcase has broken.
loh|ช่วยดูล้อหน้าให้หน่อยครับ|chûay duu lóh nâa hâi nòi khráb|Could you look at the front wheel for me?
yaang|ยางเส้นนี้ใช้ได้อีกนานไหม|yaang sên née chái dâai ìig naan mái|Will this tyre last much longer?
yaang|เติมลมยางด้วยครับ|dtoem lom yaang dûay khráb|Put some air in the tyres too, please.
baed|แบตเหลือนิดเดียว รีบพูดเลย|bàed lǔea níd-diaw, rêeb pûud loei|My battery’s nearly gone. Say it quickly.
baed|เปลี่ยนแบตราคาเท่าไหร่ครับ|bplìan bàed raa-kaa tâo-rài khráb|How much is it to change the battery?
oil|น้ำมันเครื่องเหลือน้อยแล้ว|nám-man-krûeang lǔea nói láew|The engine oil is getting low.
oil|ใช้น้ำมันเครื่องแบบไหนดีครับ|chái nám-man-krûeang bàeb nǎi dee khráb|Which engine oil should I use?
bprajae|ประแจอันนี้ใหญ่เกินไป|bprà-jae an-née yài goen bpai|This spanner’s too big.
bprajae|ใครเอาประแจผมไป|krai ao bprà-jae phǒm bpai|Who’s taken my spanner?
kaikuang|มีไขควงให้ยืมไหมครับ|mee kǎi-kuang hâi yuem mái khráb|Have you got a screwdriver I could borrow?
kaikuang|ไม่มีไขควงก็ซ่อมไม่ได้|mâi mee kǎi-kuang gôh sôhm mâi dâai|I can’t fix it without a screwdriver.
kohn|ค้อนหนักนะ ระวังมือ|kóhn nàg ná, rá-wang mue|The hammer’s heavy. Mind your hands.
kohn|ค้อนอยู่ไหน เมื่อกี้ยังเห็นอยู่|kóhn yùu nǎi, mûea-gêe yang hěn yùu|Where’s the hammer? I saw it just now.
alai|ไม่มีอะไหล่ ต้องสั่งก่อน|mâi mee à-lài, dtông sàng gòhn|We don’t have the part. We’ll have to order it.
alai|ค่าอะไหล่เท่าไหร่ครับ|kâa à-lài tâo-rài khráb|How much are the parts?
graba|เช่ารถกระบะขนของดีกว่า|châo ród-grà-bà kǒn kǒhng dee gwàa|Better to rent a pickup to move the stuff.
graba|รถกระบะใครจอดหน้าบ้าน|ród-grà-bà krai jòhd nâa bâan|Whose pickup is parked outside the house?
leak|ท่อรั่ว ต้องเรียกช่าง|tôh rûa, dtông rîag châang|The pipe’s leaking. We need to call a plumber.
leak|น้ำรั่วจากตรงไหนครับ|náam rûa jàag dtrong nǎi khráb|Where’s the water leaking from?
baen|ยางจักรยานแบนหรือเปล่า|yaang jàg-grà-yaan baen rǔe bplào|Is the bike tyre flat?
baen|ยางแบน วันนี้ไปไม่ได้|yaang baen, wan-née bpai mâi dâai|I’ve got a flat tyre. I can’t go today.
dab|ไฟดับทั้งซอยเลย|fai dàb táng soi loei|The power’s out on the whole street.
dab|ทำไมเครื่องดับบ่อยจัง|tam-mai krûeang dàb bòi jang|Why does the engine keep cutting out?
syringe|ใช้เข็มฉีดยาอันใหม่นะครับ|chái kěm-chèed-yaa an mài ná khráb|Use a new syringe, please.
syringe|อย่ามองเข็มฉีดยา มองหมอนะ|yàa mohng kěm-chèed-yaa, mohng mǒh ná|Don’t look at the needle. Look at the doctor.
bandage|ผ้าพันแผลแน่นไปไหมครับ|pâa-pan-plǎe nâen bpai mái khráb|Is the bandage too tight?
bandage|อย่าให้ผ้าพันแผลเปียกน้ำ|yàa hâi pâa-pan-plǎe bpìag náam|Don’t get the bandage wet.
pill|มียาเม็ดไหม ผมไม่ชอบยาน้ำ|mee yaa-méd mái, phǒm mâi chôhb yaa-náam|Do you have it in pills? I don’t like liquid medicine.
pill|ยาเม็ดใหญ่ไป กลืนไม่ลง|yaa-méd yài bpai, gluen mâi long|The pill’s too big. I can’t swallow it.
bparohd|ปรอทเสีย วัดไข้ไม่ได้|bpà-ròhd sǐa, wád kâi mâi dâai|The thermometer’s broken, so I can’t take your temperature.
bparohd|ที่บ้านมีปรอทไหมครับ|têe bâan mee bpà-ròhd mái khráb|Do you have a thermometer at home?
khonkai|วันนี้คนไข้เยอะมาก|wan-née khon-kâi yóe mâag|There are a lot of patients today.
khonkai|คนไข้ชื่ออะไรคะ|khon-kâi chûe à-rai khá|What’s the patient’s name?
maitao|ยายลืมไม้เท้าไว้ในรถ|yaai luem mái-táao wái nai ród|Grandma left her walking stick in the car.
maitao|เอาไม้เท้าไปด้วยไหมครับ|ao mái-táao bpai dûay mái khráb|Do you want to take your walking stick?
naagaag|ต้องใส่หน้ากากไหมครับ|dtông sài nâa-gàag mái khráb|Do I need to wear a mask?
naagaag|หน้ากากหมด ต้องไปซื้อ|nâa-gàag mòd, dtông bpai súe|We’re out of masks. I need to go and buy some.
aagaan|วันนี้อาการดีขึ้นแล้ว|wan-née aa-gaan dee kûen láew|The symptoms are better today.
aagaan|มีอาการตั้งแต่เมื่อไหร่ครับ|mee aa-gaan dtâng-dtàe mûea-rài khráb|When did the symptoms start?
wianhua|เวียนหัว ขอนั่งพักก่อน|wian-hǔa, kǒh nâng pág gòhn|I’m dizzy. Let me sit down for a bit.
wianhua|ยังเวียนหัวอยู่ไหมครับ|yang wian-hǔa yùu mái khráb|Are you still dizzy?
buam|ทำไมหน้าบวมแบบนี้|tam-mai nâa buam bàeb-née|Why is your face so swollen?
buam|ยุงกัด แขนบวมเลย|yung gàd, kǎen buam loei|A mosquito bit me and my arm’s swollen up.
kled|ข้อเท้าเคล็ด เดินไม่ไหว|kôh-táao kléd, doen mâi wǎi|I’ve sprained my ankle. I can’t walk.
kled|คอเคล็ด ช่วยนวดให้หน่อย|koh kléd, chûay nûad hâi nòi|I’ve strained my neck. Could you massage it for me?
pagpohn|วันเสาร์อยากพักผ่อนอยู่บ้าน|wan-sǎo yàag pág-pòhn yùu bâan|I want to rest at home on Saturday.
pagpohn|ช่วงนี้ได้พักผ่อนบ้างไหม|chûang-née dâai pág-pòhn bâang mái|Have you been getting any rest lately?
jaydee|ถ่ายรูปกับเจดีย์ได้ไหมครับ|tàai-rûub gàb jay-dee dâai mái khráb|Can I take a photo with the stupa?
jaydee|ต้องถอดรองเท้าก่อนขึ้นเจดีย์|dtông tòhd rohng-táao gòhn kûen jay-dee|You have to take your shoes off before you go up the stupa.
rakang|ระฆังใบนี้ใหญ่จัง|rá-kang bai née yài jang|This bell is huge.
rakang|ได้ยินเสียงระฆังไหม|dâai-yin sǐang rá-kang mái|Can you hear the temple bell?
tuub|ซื้อธูปได้ที่ไหนครับ|súe tûub dâai têe-nǎi khráb|Where can I buy incense?
tuub|ธูปดับแล้ว จุดใหม่นะ|tûub dàb láew, jùd mài ná|The incense has gone out. Light it again.
kohmfai|โคมไฟดับสองดวง|kohm-fai dàb sǒng duang|Two of the lanterns have gone out.
kohmfai|โคมไฟสีแดงราคาเท่าไหร่|kohm-fai sěe-daeng raa-kaa tâo-rài|How much is the red lantern?
puang|พวงมาลัยพวงละเท่าไหร่ครับ|puang-maa-lai puang lá tâo-rài khráb|How much are the garlands each?
puang|วางพวงมาลัยไว้ตรงไหนดี|waang puang-maa-lai wái dtrong nǎi dee|Where should I put the garland?
glohng|ใครตีกลองดังจัง|krai dtee glohng dang jang|Who’s drumming so loudly?
glohng|อยากลองตีกลองดูไหม|yàag lohng dtee glohng duu mái|Do you want to have a go on the drum?
waytee|ขึ้นไปร้องเพลงบนเวทีสิ|kûen bpai róhng-playng bon way-tee sì|Get up on stage and sing.
waytee|นั่งใกล้เวทีดีกว่าไหม|nâng glâi way-tee dee gwàa mái|Wouldn’t it be better to sit near the stage?
tong|ธงผืนนี้ของประเทศอะไร|tong pǔen née kǒhng bprà-tâyd à-rai|Which country’s flag is this?
tong|ธงตกพื้น ช่วยเก็บหน่อย|tong dtòg púen, chûay gèb nòi|A flag’s fallen on the ground. Could you pick it up?
borijaag|บริจาคเสื้อผ้าเก่าได้ไหมครับ|boh-rí-jàag sûea-pâa gào dâai mái khráb|Can I donate old clothes?
borijaag|ผมบริจาคไปแล้วครับ|phǒm boh-rí-jàag bpai láew khráb|I’ve already donated.
tambun|วันเกิดอยากไปทำบุญ|wan-gòed yàag bpai tam-bun|I want to go and make merit on my birthday.
tambun|ไปทำบุญด้วยกันไหม|bpai tam-bun dûay-gan mái|Do you want to come and make merit together?
kwaen|แขวนเสื้อไว้ตรงนี้ได้ไหม|kwǎen sûea wái dtrong-née dâai mái|Can I hang my shirt here?
kwaen|แขวนสูงไป มองไม่เห็น|kwǎen sǔung bpai, mohng mâi hěn|It’s hung too high. I can’t see it.
kabuan|รถติดเพราะมีขบวน|ród-dtìd próh mee kà-buan|The traffic’s bad because there’s a procession.
kabuan|ขบวนจะผ่านตรงนี้ไหมครับ|kà-buan jà pàan dtrong-née mái khráb|Will the procession come past here?
rodfaifaa|รถไฟฟ้าหมดกี่โมงครับ|ród-fai-fáa mòd gèe mohng khráb|What time does the Skytrain stop running?
rodfaifaa|รถติด ไปรถไฟฟ้าเถอะ|ród-dtìd, bpai ród-fai-fáa tòe|The traffic’s bad. Let’s take the Skytrain.
sathaanii|อีกกี่สถานีถึงครับ|ìig gèe sà-tǎa-nee tǔeng khráb|How many more stations till we get there?
sathaanii|บ้านผมอยู่ใกล้สถานี|bâan phǒm yùu glâi sà-tǎa-nee|My place is near the station.
bad|บัตรใบนี้เหลือเงินเท่าไหร่|bàd bai née lǔea ngoen tâo-rài|How much money is left on this card?
bad|ทำบัตรหาย ทำยังไงดีครับ|tam bàd hǎai, tam yang-ngai dee khráb|I’ve lost my card. What should I do?
btua|ตั๋วหมดแล้ว มาช้าไป|dtǔa mòd láew, maa cháa bpai|The tickets have sold out. We got here too late.
btua|จองตั๋วไว้สองใบครับ|johng dtǔa wái sǒng bai khráb|I’ve booked two tickets.
tuukaai|ตู้ขายตั๋วอยู่ตรงไหนครับ|dtûu-kǎai-dtǔa yùu dtrong nǎi khráb|Where’s the ticket machine?
tuukaai|ตู้ขายตั๋วเสีย ใช้อีกตู้นะ|dtûu-kǎai-dtǔa sǐa, chái ìig dtûu ná|This ticket machine’s broken. Use the other one.
paentii|ช่วยส่งแผนที่ให้หน่อยครับ|chûay sòng pǎen-têe hâi nòi khráb|Could you send me the map?
paentii|แผนที่บอกให้เลี้ยวซ้าย|pǎen-têe bòhg hâi líaw sáai|The map says to turn left.
chaanchaalaa|ไปเชียงใหม่ชานชาลาไหนครับ|bpai chiang-mài chaan-chaa-laa nǎi khráb|Which platform is it for Chiang Mai?
chaanchaalaa|ชานชาลานี้คนแน่นมาก|chaan-chaa-laa née khon nâen mâag|This platform is packed.
bandailuean|ของหนัก ใช้บันไดเลื่อนดีกว่า|kǒhng nàg, chái ban-dai-lûean dee gwàa|These things are heavy. Let’s take the escalator.
bandailuean|บันไดเลื่อนอยู่ทางไหนครับ|ban-dai-lûean yùu taang nǎi khráb|Which way is the escalator?
taangohg|ทางออกไหนใกล้ตลาดที่สุด|taang-òhg nǎi glâi dtà-làad têe-sùd|Which exit is nearest the market?
taangohg|ทางออกนี้ปิด ต้องไปอีกทาง|taang-òhg née bpìd, dtông bpai ìig taang|This exit’s closed. We’ll have to go another way.
dtoemngoen|ลืมเติมเงิน เข้าไม่ได้|luem dtoem-ngoen, kâo mâi dâai|I forgot to top up, so I can’t get in.
dtoemngoen|บัตรนี้เติมเงินที่ไหนครับ|bàd née dtoem-ngoen têe-nǎi khráb|Where can I top up this card?
`);
(MORE.gloss??=[]).push(`
tóhng|ท้อง|stomach; belly
tíng|ทิ้ง|throw away
pûean-bâan|เพื่อนบ้าน|neighbour
khon-diaw|คนเดียว|alone; by yourself
pâa|ผ้า|cloth; washing
pǒn-lá-mái|ผลไม้|fruit
sàeb|แสบ|sting; burn
pôem|เพิ่ม|more; add
lóm|ล้ม|fall over
dùeg|ดึก|late at night
wâad|วาด|draw; paint
láang|ล้าง|wash
róhng|ร้อง|cry; call out; sing
gluea|เกลือ|salt
gà-tí|กะทิ|coconut milk
kâe-nǎi|แค่ไหน|how much; to what extent
mûea-gêe|เมื่อกี้|just now; a moment ago
kâa|ค่า|cost; fee
châo|เช่า|rent
kǒn|ขน|move; carry (a load)
bòi|บ่อย|often
yaa-náam|ยาน้ำ|liquid medicine
gluen|กลืน|swallow
gàd|กัด|bite
tàai-rûub|ถ่ายรูป|take a photo
duang|ดวง|(counts lights, stars and stamps)
sěe-daeng|สีแดง|red
sûea-pâa|เสื้อผ้า|clothes
wan-gòed|วันเกิด|birthday
pàan|ผ่าน|pass; go past
`);
// Extra example sentences for reviews: wordId|Thai|romanised|English. Words 100 to 199.
(MORE.ex??=[]).push(`
saai|ไปตลาดต้องขึ้นสายไหนครับ|bpai dtà-làad dtông kûen sǎai nǎi khráb|Which line do I take to the market?
saai|สายนี้ไม่ผ่านบ้านผม|sǎai née mâi pàan bâan phǒm|This line doesn’t go past my place.
naen|แน่นไป รอคันหน้าดีกว่า|nâen bpai, roh kan nâa dee gwàa|This one’s too packed. Let’s wait for the next one.
naen|วันเสาร์ร้านนี้แน่นไหมคะ|wan-sǎo ráan née nâen mái khá|Is this place packed on Saturdays?
rodken|ของเยอะ เอารถเข็นดีกว่า|kǒhng yóe, ao ród-kěn dee gwàa|There’s a lot to carry. Let’s take a trolley.
rodken|รถเข็นคันนี้ล้อพัง|ród-kěn kan née lóh pang|This trolley’s got a broken wheel.
tungpaa|อ้าว ลืมถุงผ้าไว้ที่บ้าน|âaw, luem tǔng-pâa wái têe bâan|Oh no, I’ve left my cloth bag at home.
tungpaa|ใส่ถุงผ้าใบนี้เลยครับ|sài tǔng-pâa bai née loei khráb|Just put it in this cloth bag.
baised|คืนของต้องมีใบเสร็จไหมครับ|kuen-kǒhng dtông mee bai-sèd mái khráb|Do I need the receipt to return something?
baised|ใบเสร็จอยู่ในถุงแล้วนะคะ|bai-sèd yùu nai tǔng láew ná khá|Your receipt’s in the bag.
kanombpang|เช้านี้กินขนมปังกับไข่|cháo née gin kà-nǒm-bpang gàb kài|I’m having bread and eggs this morning.
kanombpang|ซื้อขนมปังมาให้หน่อยได้ไหม|súe kà-nǒm-bpang maa hâi nòi dâai mái|Could you get me some bread?
sabuu|สบู่หมดแล้ว อย่าลืมซื้อนะ|sà-bùu mòd láew, yàa luem súe ná|We’re out of soap. Don’t forget to buy some.
sabuu|ล้างมือด้วยสบู่ก่อนกินข้าว|láang mue dûay sà-bùu gòhn gin kâaw|Wash your hands with soap before you eat.
tidchuu|มีทิชชู่ไหม น้ำมูกไหล|mee tíd-chûu mái? nám-mûug-lǎi|Have you got a tissue? My nose is running.
tidchuu|อย่าทิ้งทิชชู่ลงชักโครกนะคะ|yàa tíng tíd-chûu long chág-krôhg ná khá|Please don’t put tissues down the toilet.
yaasiifan|ยาสีฟันหลอดนี้ใกล้หมดแล้ว|yaa-sěe-fan lòhd née glâi mòd láew|This tube of toothpaste is nearly finished.
yaasiifan|ขอใช้ยาสีฟันหน่อยได้ไหม|kǒh chái yaa-sěe-fan nòi dâai mái|Can I use some of your toothpaste?
kidngoen|เครื่องคิดเงินเสีย รอหน่อยนะคะ|krûeang-kíd-ngoen sǐa, roh nòi ná khá|The till isn’t working. Could you wait a moment?
kidngoen|ทำไมมีเครื่องคิดเงินแค่เครื่องเดียว|tam-mai mee krûeang-kíd-ngoen kâe krûeang diaw|Why is there only one till?
jaai|มื้อนี้ผมจ่ายเอง|múe née phǒm jàai ayng|This meal’s on me.
jaai|จ่ายค่าไฟหรือยัง|jàai kâa-fai rǔe yang|Have you paid the electricity bill yet?
ngoensod|ร้านนี้รับแต่เงินสดเหรอครับ|ráan née ráb dtàe ngoen-sòd rǒe khráb|Do you only take cash here?
ngoensod|จ่ายเงินสดลดได้ไหม|jàai ngoen-sòd lód dâai mái|Is there a discount if I pay cash?
sagaen|สแกนไม่ได้ ขอจ่ายเงินสดครับ|sà-gaen mâi dâai, kǒh jàai ngoen-sòd khráb|It won’t scan. I’ll pay cash, please.
sagaen|ที่นี่สแกนจ่ายได้ไหม|têe-nêe sà-gaen jàai dâai mái|Can I scan to pay here?
modaayu|ยานี้หมดอายุเมื่อไหร่|yaa née mòd-aa-yú mûea-rài|When does this medicine go out of date?
modaayu|วีซ่าผมหมดอายุเดือนหน้า|wee-sâa phǒm mòd-aa-yú duean nâa|My visa runs out next month.
mohtohd|เอาไก่ใส่หม้อทอดไร้น้ำมันเลย|ao gài sài môh-tôhd-rái-nám-man loei|Just put the chicken in the air fryer.
mohtohd|หม้อทอดไร้น้ำมันเครื่องนี้ราคาเท่าไหร่|môh-tôhd-rái-nám-man krûeang née raa-kaa tâo-rài|How much is this air fryer?
promched|พรมเช็ดเท้าเปียกแล้ว เอาไปตากหน่อย|prom-chéd-táao bpìag láew, ao bpai dtàag nòi|The bath mat’s wet. Hang it out to dry, will you?
promched|แมวนอนบนพรมเช็ดเท้าอีกแล้ว|maew nohn bon prom-chéd-táao ìig láew|The cat’s lying on the doormat again.
dtagraapaa|ตะกร้าผ้าเต็มแล้ว ต้องซักผ้า|dtà-grâa-pâa dtem láew, dtông ság-pâa|The laundry basket’s full. I’ve got to do the washing.
dtagraapaa|ถุงเท้าเปื้อนใส่ตะกร้าผ้านะ|tǔng-táao bpûean sài dtà-grâa-pâa ná|Dirty socks go in the laundry basket, OK?
lampohng|เบาเสียงลำโพงหน่อย ดึกแล้ว|bao sǐang lam-pohng nòi, dùeg láew|Turn the speaker down a bit. It’s late.
lampohng|ลำโพงนี้ต่อกับทีวีได้ไหม|lam-pohng née dtòh gàb tee-wee dâai mái|Can you connect this speaker to the TV?
hunyon|หุ่นยนต์ดูดฝุ่นติดอยู่ใต้โซฟา|hùn-yon-dùud-fùn dtìd yùu dtâi soh-faa|The robot vacuum’s stuck under the sofa.
hunyon|เปิดหุ่นยนต์ดูดฝุ่นก่อนออกจากบ้านนะ|bpòed hùn-yon-dùud-fùn gòhn òhg jàag bâan ná|Turn the robot vacuum on before you go out, OK?
gangrai|ขอยืมกรรไกรหน่อยได้ไหม|kǒh yuem gan-grai nòi dâai mái|Can I borrow some scissors?
gangrai|เก็บกรรไกรไว้ในลิ้นชักนะ|gèb gan-grai wái nai lín-chág ná|Put the scissors away in the drawer, OK?
wii|เห็นหวีในห้องน้ำไหม|hěn wěe nai hôhng-náam mái|Did you see a comb in the bathroom?
wii|หวีเล่มนี้หักแล้ว ต้องซื้อใหม่|wěe lêm née hàg láew, dtông súe mài|This comb’s broken. I need to buy a new one.
dai|ในห้องมีไดร์เป่าผมไหมครับ|nai hôhng mee dai-bpào-phǒm mái khráb|Is there a hairdryer in the room?
dai|อย่าใช้ไดร์เป่าผมใกล้น้ำนะ|yàa chái dai-bpào-phǒm glâi náam ná|Don’t use the hairdryer near water, OK?
grajog|ใครทำกระจกแตก|krai tam grà-jòg dtàeg|Who broke the mirror?
grajog|ดูในกระจกสิ หล่อมาก|duu nai grà-jòg sì, lòh mâag|Look in the mirror. Very handsome.
yaasaphom|ยาสระผมเข้าตา แสบมาก|yaa-sà-phǒm kâo dtaa, sàeb mâag|I’ve got shampoo in my eyes. It really stings.
yaasaphom|เด็กใช้ยาสระผมนี้ได้ไหมคะ|dèg chái yaa-sà-phǒm née dâai mái khá|Can children use this shampoo?
gaoii|เก้าอี้ไม่พอ เอามาอีกตัว|gâo-êe mâi poh, ao maa ìig dtua|There aren’t enough chairs. Bring one more.
gaoii|เก้าอี้ตัวนี้มีคนนั่งไหมครับ|gâo-êe dtua née mee khon nâng mái khráb|Is anyone sitting in this chair?
paakonnuu|ลืมเอาผ้าขนหนูเข้าห้องน้ำ|luem ao pâa-kǒn-nǔu kâo hôhng-náam|I forgot to take a towel into the bathroom.
paakonnuu|ผ้าขนหนูผืนนี้ยังเปียกอยู่เลย|pâa-kǒn-nǔu pǔen née yang bpìag yùu loei|This towel’s still wet.
siiyohm|ใช้สีย้อมผมสีอะไรดีคะ|chái sěe-yóhm-phǒm sěe à-rai dee khá|What colour hair dye should I use?
siiyohm|สีย้อมผมเปื้อนเสื้อแล้ว|sěe-yóhm-phǒm bpûean sûea láew|I’ve got hair dye on my shirt.
dtadphom|ตัดผมที่ไหนมา หล่อจัง|dtàd-phǒm têe-nǎi maa? lòh jang|Where did you get your hair cut? You look great.
dtadphom|พรุ่งนี้จะไปตัดผม|prûng-née jà bpai dtàd-phǒm|I’m getting my hair cut tomorrow.
lem|เล็มอย่างเดียวค่ะ ไม่ตัดสั้น|lem yàang diaw khâ, mâi dtàd sân|Just a trim, please. I don’t want it short.
lem|เล็มหน้าม้าให้หน่อยได้ไหมคะ|lem nâa-máa hâi nòi dâai mái khá|Could you trim my fringe for me?
san|กระโปรงตัวนี้สั้นไปไหมคะ|grà-bprohng dtua née sân bpai mái khá|Is this skirt too short?
san|ครั้งนี้เอาสั้นกว่าเดิมครับ|kráng née ao sân gwàa doem khráb|I’ll have it shorter than before this time.
naamaa|หน้าม้ายาวจนเข้าตาแล้ว|nâa-máa yaao jon kâo dtaa láew|My fringe is so long it’s getting in my eyes.
naamaa|ตัดหน้าม้าแล้วดูเด็กลง|dtàd nâa-máa láew duu dèg long|You look younger with a fringe.
maidtiiyung|ไม้ตียุงแบตหมด ชาร์จหน่อย|mái-dtee-yung bàed mòd, cháad nòi|The mosquito racket’s flat. Charge it, will you?
maidtiiyung|อย่าให้เด็กเล่นไม้ตียุงนะ|yàa hâi dèg lên mái-dtee-yung ná|Don’t let the kids play with the mosquito racket.
buarodnaam|บัวรดน้ำรั่ว เปียกหมดเลย|bua-ród-náam rûa, bpìag mòd loei|The watering can’s leaking. Everything’s wet.
buarodnaam|เติมน้ำในบัวรดน้ำให้หน่อย|dtoem náam nai bua-ród-náam hâi nòi|Could you fill up the watering can for me?
dtuujodmaai|ฝากกุญแจไว้ในตู้จดหมายได้ไหม|fàag gun-jae wái nai dtûu-jòd-mǎai dâai mái|Can I leave the key in the letterbox?
dtuujodmaai|ตู้จดหมายห้องผมเปิดไม่ออก|dtûu-jòd-mǎai hôhng phǒm bpòed mâi òhg|My letterbox won’t open.
grabpaodoentaang|ฝากกระเป๋าเดินทางไว้ก่อนได้ไหมครับ|fàag grà-bpǎo-doen-taang wái gòhn dâai mái khráb|Can I leave my suitcase here for now?
grabpaodoentaang|จัดกระเป๋าเดินทางเสร็จหรือยัง|jàd grà-bpǎo-doen-taang sèd rǔe yang|Have you finished packing your suitcase?
krueangfohg|เปิดเครื่องฟอกอากาศทั้งคืนได้ไหม|bpòed krûeang-fôhg-aa-gàad táng kuen dâai mái|Can I leave the air purifier on all night?
krueangfohg|เครื่องฟอกอากาศเครื่องนี้เงียบดี|krûeang-fôhg-aa-gàad krûeang née ngîab dee|This air purifier is nice and quiet.
gaew|แก้วใบนี้ยังไม่ได้ล้าง|gâew bai née yang mâi dâai láang|This glass hasn’t been washed yet.
gaew|เอาน้ำกี่แก้วคะ|ao náam gèe gâew khá|How many glasses of water would you like?
lohd|ขอหลอดสองอันได้ไหมครับ|kǒh lòhd sǒng an dâai mái khráb|Could I have two straws?
lohd|อ้าว ลืมใส่หลอดมาให้|âaw, luem sài lòhd maa hâi|Oh, they forgot to put a straw in.
keg|ใครกินเค้กของผมไป|krai gin kég kǒhng phǒm bpai|Who ate my cake?
keg|วันเกิดแม่ สั่งเค้กหรือยัง|wan-gòed mâe, sàng kég rǔe yang|It’s Mum’s birthday. Have you ordered a cake yet?
namkaeng|ขอน้ำแข็งเพิ่มหน่อยครับ|kǒh nám-kǎeng pôem nòi khráb|Could I have some more ice?
namkaeng|น้ำแข็งละลายหมดแล้ว|nám-kǎeng lá-laai mòd láew|The ice has all melted.
namdtaan|ใส่น้ำตาลกี่ช้อนครับ|sài nám-dtaan gèe chóhn khráb|How many spoons of sugar would you like?
namdtaan|หมอบอกให้กินน้ำตาลน้อยลง|mǒh bòhg hâi gin nám-dtaan nói long|The doctor told me to eat less sugar.
chaa|ชาแก้วนี้หวานไปหน่อย|chaa gâew née wǎan bpai nòi|This tea’s a bit too sweet.
chaa|รับชาหรือกาแฟดีคะ|ráb chaa rǔe gaa-fae dee khá|Would you like tea or coffee?
bplag|แถวนี้มีปลั๊กชาร์จมือถือไหมครับ|tǎew née mee bplág cháad mue-tǔe mái khráb|Is there a socket around here where I can charge my phone?
bplag|ถอดปลั๊กก่อนออกจากบ้านนะ|tòhd bplág gòhn òhg jàag bâan ná|Unplug it before you go out, OK?
menuu|มีเมนูภาษาอังกฤษไหมครับ|mee may-nuu paa-sǎa ang-grìd mái khráb|Do you have an English menu?
menuu|เมนูร้านนี้เยอะมาก เลือกยาก|may-nuu ráan née yóe mâag, lûeag yâag|There’s so much on the menu here. It’s hard to choose.
waannoi|สั่งหวานน้อย แต่ยังหวานอยู่เลย|sàng wǎan-nói, dtàe yang wǎan yùu loei|I asked for less sweet, but it’s still sweet.
waannoi|หวานน้อยหรือหวานปกติคะ|wǎan-nói rǔe wǎan bpòg-gà-dtì khá|Less sweet or normal?
glabbaan|ข้าวผัดสองกล่อง กลับบ้านครับ|kâaw-pàd sǒng glòhng, glàb-bâan khráb|Two boxes of fried rice to take away, please.
glabbaan|สั่งกลับบ้านได้ไหมครับ|sàng glàb-bâan dâai mái khráb|Can I order to take away?
bpan|เอามะม่วงปั่นแก้วหนึ่งครับ|ao má-mûang bpàn gâew nùeng khráb|I’ll have a mango smoothie, please.
bpan|กาแฟนี้ปั่นได้ไหมคะ|gaa-fae née bpàn dâai mái khá|Can I have this coffee blended?
rahad|ลืมรหัสเข้าตึก ทำยังไงดี|luem rá-hàd kâo dtùeg, tam yang-ngai dee|I’ve forgotten the code for the building. What should I do?
rahad|อย่าบอกรหัสกับใครนะ|yàa bòhg rá-hàd gàb krai ná|Don’t tell anyone the password, OK?
krueangchong|เครื่องชงกาแฟใช้ยังไงครับ|krûeang-chong-gaa-fae chái yang-ngai khráb|How do you use the coffee machine?
krueangchong|เครื่องชงกาแฟเสีย ต้องไปซื้อข้างนอก|krûeang-chong-gaa-fae sǐa, dtông bpai súe kâang-nôhg|The coffee machine’s broken. I’ll have to go out for a coffee.
krueangbpan|ใส่น้ำแข็งในเครื่องปั่นได้ไหม|sài nám-kǎeng nai krûeang-bpàn dâai mái|Can you put ice in the blender?
krueangbpan|ใช้เครื่องปั่นเสร็จแล้วล้างด้วยนะ|chái krûeang-bpàn sèd láew láang dûay ná|Wash the blender when you’ve finished with it, OK?
tianhohm|เทียนหอมกลิ่นนี้แรงไปหน่อย|tian-hǒhm glìn née raeng bpai nòi|This scented candle smells a bit too strong.
tianhohm|อย่าลืมดับเทียนหอมก่อนนอน|yàa luem dàb tian-hǒhm gòhn nohn|Don’t forget to put out the scented candle before bed.
maewgwag|แมวกวักตัวนี้น่ารักจัง|maew-gwàg dtua née nâa-rág jang|This beckoning cat is so cute.
maewgwag|วางแมวกวักไว้หน้าร้านดีไหม|waang maew-gwàg wái nâa ráan dee mái|Shall we put the beckoning cat at the front of the shop?
kohmhua|ปิดโคมไฟหัวเตียงหน่อย นอนไม่หลับ|bpìd kohm-fai-hǔa-dtiang nòi, nohn-mâi-làb|Turn off the bedside lamp, will you? I can’t sleep.
kohmhua|โคมไฟหัวเตียงเปิดไม่ติด|kohm-fai-hǔa-dtiang bpòed mâi dtìd|The bedside lamp won’t come on.
chohn|ทำช้อนตก ขอคันใหม่ครับ|tam chóhn dtòg, kǒh kan mài khráb|I’ve dropped my spoon. Could I have a new one?
chohn|ใส่เกลือครึ่งช้อนพอ|sài gluea krûeng chóhn poh|Half a spoon of salt is enough.
sohmfork|มีส้อมไหมครับ ใช้ตะเกียบไม่เป็น|mee sôhm mái khráb? chái dtà-gìab mâi bpen|Do you have a fork? I can’t use chopsticks.
sohmfork|คนไทยใช้ช้อนกับส้อม|khon tai chái chóhn gàb sôhm|Thai people use a spoon and fork.
dtagiab|กินก๋วยเตี๋ยวใช้ตะเกียบง่ายกว่า|gin gǔay-dtǐaw chái dtà-gìab ngâai gwàa|It’s easier to eat noodles with chopsticks.
dtagiab|ร้านไม่ได้ให้ตะเกียบมา|ráan mâi dâai hâi dtà-gìab maa|The shop didn’t give us any chopsticks.
jaan|ขอจานเพิ่มสองใบครับ|kǒh jaan pôem sǒng bai khráb|Could we have two more plates?
jaan|ข้าวผัดจานละเท่าไหร่|kâaw-pàd jaan lá tâo-rài|How much is a plate of fried rice?
dto|มีโต๊ะว่างไหมครับ สองคน|mee dtó wâang mái khráb? sǒng khon|Do you have a free table? There are two of us.
dto|เช็ดโต๊ะให้หน่อยได้ไหมครับ|chéd dtó hâi nòi dâai mái khráb|Could you wipe the table for us?
kaawniaw|เอาข้าวเหนียวหรือข้าวสวยคะ|ao kâaw-nǐaw rǔe kâaw-sǔay khá|Would you like sticky rice or steamed rice?
kaawniaw|ข้าวเหนียวมะม่วงร้านนี้อร่อยที่สุด|kâaw-nǐaw má-mûang ráan née à-ròi têe-sùd|This place does the best mango sticky rice.
somdtam|ส้มตำใส่พริกกี่เม็ดคะ|sôm-dtam sài príg gèe méd khá|How many chillies would you like in your papaya salad?
somdtam|เที่ยงนี้กินส้มตำกันไหม|tîang née gin sôm-dtam gan mái|Shall we have papaya salad for lunch today?
dtomyam|ต้มยำถ้วยนี้เปรี้ยวไปหน่อย|dtôm-yam tûay née bprîaw bpai nòi|This tom yam’s a bit too sour.
dtomyam|ต้มยำเผ็ดมากไหมคะ|dtôm-yam pèd mâag mái khá|Is the tom yam very spicy?
sang|อันนี้ผมไม่ได้สั่งครับ|an-née phǒm mâi dâai sàng khráb|I didn’t order this.
sang|สั่งอะไรดี หิวแล้ว|sàng à-rai dee? hǐu láew|What shall we order? I’m hungry.
chegbin|เช็คบิลแยกกันได้ไหมครับ|chég-bin yâeg gan dâai mái khráb|Could we have separate bills?
chegbin|เช็คบิลเลยไหม ดึกแล้ว|chég-bin loei mái? dùeg láew|Shall we get the bill? It’s late.
hoh|เป็นของขวัญครับ ช่วยห่อให้หน่อย|bpen kǒhng-kwǎn khráb, chûay hòh hâi nòi|It’s a present. Could you wrap it for me?
hoh|ห่อนี้หนักจัง มีอะไรข้างใน|hòh née nàg jang, mee à-rai kâang-nai|This parcel’s so heavy. What’s inside?
pae|คุณแพ้ยาอะไรไหมคะ|khun páe yaa à-rai mái khá|Are you allergic to any medicines?
pae|เมื่อคืนทีมผมแพ้อีกแล้ว|mûea-kuen teem phǒm páe ìig láew|My team lost again last night.
pasadu|ผมมารับพัสดุครับ|phǒm maa ráb pád-sà-dù khráb|I’m here to pick up a parcel.
pasadu|พัสดุยังไม่มาเลย ช้ามาก|pád-sà-dù yang mâi maa loei, cháa mâag|My parcel still hasn’t come. It’s so slow.
lif|ลิฟต์เต็มแล้ว ไปก่อนเลยครับ|líb dtem láew, bpai gòhn loei khráb|The lift’s full. You go ahead.
lif|กดลิฟต์ให้หน่อยครับ ชั้นห้า|gòd líb hâi nòi khráb, chán hâa|Could you press the lift button for me? Fifth floor.
gunjae|ใครเห็นกุญแจรถบ้าง|krai hěn gun-jae ród bâang|Has anyone seen the car keys?
gunjae|อย่าลืมเอากุญแจไปด้วยนะ|yàa luem ao gun-jae bpai dûay ná|Don’t forget to take your key with you.
keegaad|ทำคีย์การ์ดหาย ต้องจ่ายเท่าไหร่|tam kee-gáad hǎai, dtông jàai tâo-rài|I’ve lost my key card. How much do I have to pay?
keegaad|แตะคีย์การ์ดตรงนี้นะคะ|dtàe kee-gáad dtrong-née ná khá|Tap your key card here, please.
ae|หนาวจัง เบาแอร์หน่อยได้ไหม|nǎao jang, bao ae nòi dâai mái|I’m so cold. Can you turn the air con down a bit?
ae|แอร์น้ำหยดอีกแล้ว|ae náam yòd ìig láew|The air con’s dripping again.
jodmaai|มีจดหมายมาบ้างไหมครับ|mee jòd-mǎai maa bâang mái khráb|Have any letters come?
jodmaai|จดหมายนี้ไม่ใช่ของผมครับ|jòd-mǎai née mâi châi kǒhng phǒm khráb|This letter isn’t mine.
tangkaya|ถังขยะเต็มแล้ว ใครจะเอาไปทิ้ง|tǎng-kà-yà dtem láew, krai jà ao bpai tíng|The bin’s full. Who’s going to empty it?
tangkaya|ทิ้งในถังขยะสิ อย่าวางไว้ตรงนี้|tíng nai tǎng-kà-yà sì, yàa waang wái dtrong-née|Put it in the bin. Don’t leave it here.
bpradtuu|ปิดประตูด้วยนะ ยุงเข้า|bpìd bprà-dtuu dûay ná, yung kâo|Shut the door, will you? Mosquitoes are getting in.
bpradtuu|ล็อกประตูหรือยัง|lóg bprà-dtuu rǔe yang|Have you locked the door yet?
kaachao|ค่าเช่ารวมค่าน้ำค่าไฟไหมครับ|kâa-châo ruam kâa-náam kâa-fai mái khráb|Does the rent include water and electricity?
kaachao|เดือนหน้าค่าเช่าจะขึ้นอีกแล้ว|duean nâa kâa-châo jà kûen ìig láew|The rent’s going up again next month.
kaafai|เปิดแอร์ทั้งวัน ค่าไฟขึ้นแน่นอน|bpòed ae táng wan, kâa-fai kûen nâe-nohn|If the air con’s on all day, the electricity bill will definitely go up.
kaafai|จ่ายค่าไฟที่เซเว่นได้ไหมครับ|jàai kâa-fai têe say-wên dâai mái khráb|Can I pay my electricity bill at 7-Eleven?
laangae|ล้างแอร์เครื่องละเท่าไหร่ครับ|láang-ae krûeang lá tâo-rài khráb|How much do you charge to clean each air con?
laangae|ไม่ได้ล้างแอร์มานานแล้ว|mâi dâai láang-ae maa naan láew|I haven’t had the air con cleaned for ages.
siangdang|ขอโทษที่เมื่อคืนเสียงดังนะครับ|kǒh-tôhd têe mûea-kuen sǐang-dang ná khráb|Sorry about the noise last night.
siangdang|อย่าเสียงดัง ลูกหลับอยู่|yàa sǐang-dang, lûug làb yùu|Don’t be noisy. My child’s asleep.
tagsii|ฝนตก หาแท็กซี่ไม่ได้เลย|fǒn dtòg, hǎa tág-sêe mâi dâai loei|It’s raining and I can’t find a taxi anywhere.
tagsii|ไปแท็กซี่หรือรถไฟฟ้าดี|bpai tág-sêe rǔe ród-fai-fáa dee|Shall we go by taxi or Skytrain?
faidaeng|ไฟแดงนี้นานมาก|fai-daeng née naan mâag|These lights take ages.
faidaeng|จอดก่อนถึงไฟแดงนะครับ|jòhd gòhn tǔeng fai-daeng ná khráb|Stop before you get to the traffic lights, please.
sapaanloi|แถวนี้มีสะพานลอยไหมครับ|tǎew née mee sà-paan-loi mái khráb|Is there a footbridge around here?
sapaanloi|เจอกันใต้สะพานลอยนะ|joe gan dtâi sà-paan-loi ná|Let’s meet under the footbridge, OK?
mohdtoesai|เช่ามอเตอร์ไซค์วันละเท่าไหร่ครับ|châo moh-dtoe-sai wan lá tâo-rài khráb|How much is it to rent a motorbike for a day?
mohdtoesai|ข้ามถนนระวังมอเตอร์ไซค์ด้วยนะ|kâam tà-nǒn rá-wang moh-dtoe-sai dûay ná|Watch out for motorbikes when you cross the road.
soi|ซอยนี้รถเข้าได้ไหมครับ|soi née ród kâo dâai mái khráb|Can cars get into this soi?
soi|เข้าผิดซอยแล้วครับ|kâo pìd soi láew khráb|We’ve gone down the wrong soi.
bpaairodmee|ป้ายรถเมล์ที่ใกล้ที่สุดอยู่ไหนครับ|bpâai-ród-may têe glâi têe-sùd yùu nǎi khráb|Where’s the nearest bus stop?
bpaairodmee|ที่ป้ายรถเมล์คนเยอะ ไปแท็กซี่ดีกว่า|têe bpâai-ród-may khon yóe, bpai tág-sêe dee gwàa|There are a lot of people at the bus stop. Let’s get a taxi.
dtugdtug|นั่งตุ๊กตุ๊กสนุกดีนะ|nâng dtúg-dtúg sà-nùg dee ná|Riding in a tuk-tuk is good fun, isn’t it?
dtugdtug|เรียกตุ๊กตุ๊กไปวัดกันไหม|rîag dtúg-dtúg bpai wád gan mái|Shall we get a tuk-tuk to the temple?
muaggannog|มีหมวกกันน็อกอีกใบไหมครับ|mee mùag-gan-nóg ìig bai mái khráb|Do you have another helmet?
muaggannog|หมวกกันน็อกใบนี้หลวมไป|mùag-gan-nóg bai née lǔam bpai|This helmet’s too loose.
liaw|อย่าเพิ่งเลี้ยวนะครับ ตรงไปก่อน|yàa pôeng líaw ná khráb, dtrong bpai gòhn|Don’t turn yet. Go straight on first.
liaw|ข้างหน้าเลี้ยวซ้ายหรือขวาครับ|kâang-nâa líaw sáai rǔe kwǎa khráb|Do I turn left or right up ahead?
roddtid|ขอโทษที่มาช้าครับ รถติดมาก|kǒh-tôhd têe maa cháa khráb, ród-dtìd mâag|Sorry I’m late. The traffic was awful.
roddtid|รีบไปก่อนรถติดดีกว่า|rêeb bpai gòhn ród-dtìd dee gwàa|We’d better hurry and go before the traffic gets bad.
johd|จอดรถไว้ที่ไหน จำไม่ได้|jòhd ród wái têe-nǎi, jam mâi dâai|Where did I park the car? I can’t remember.
johd|ห้ามจอดหน้าบ้านนะคะ|hâam jòhd nâa bâan ná khá|No parking in front of the house, please.
taangduan|ไม่ต้องขึ้นทางด่วนครับ ไม่รีบ|mâi dtông kûen taang-dùan khráb, mâi rêeb|No need to take the expressway. I’m not in a hurry.
taangduan|ค่าทางด่วนเท่าไหร่ครับ|kâa taang-dùan tâo-rài khráb|How much is the expressway toll?
suea|เสื้อเปียกหมดเลย ต้องเปลี่ยน|sûea bpìag mòd loei, dtông bplìan|My top’s soaked. I need to change.
suea|พรุ่งนี้ใส่เสื้อตัวไหนดี|prûng-née sài sûea dtua nǎi dee|Which top should I wear tomorrow?
gaanggeeng|กางเกงตัวนี้ซักหรือยัง|gaang-gayng dtua née ság rǔe yang|Have these trousers been washed yet?
gaanggeeng|เข้าวัดต้องใส่กางเกงขายาวนะ|kâo wád dtông sài gaang-gayng kǎa yaao ná|You have to wear long trousers in the temple.
grabprohng|กระโปรงตัวนี้ใส่กับเสื้ออะไรดี|grà-bprohng dtua née sài gàb sûea à-rai dee|What top should I wear with this skirt?
grabprohng|อยากได้กระโปรงยาวกว่านี้ค่ะ|yàag dâai grà-bprohng yaao gwàa née khâ|I’d like a longer skirt than this.
rohngtaao|ใส่รองเท้าเบอร์อะไรคะ|sài rohng-táao boe à-rai khá|What size shoes do you take?
rohngtaao|รองเท้าใหม่กัด เจ็บเท้ามาก|rohng-táao mài gàd, jèb táao mâag|My new shoes are rubbing. My feet really hurt.
muag|แดดแรง เอาหมวกไปด้วยนะ|dàed raeng, ao mùag bpai dûay ná|The sun’s strong. Take a hat with you.
muag|หมวกใบนี้ลดได้อีกไหม|mùag bai née lód dâai ìig mái|Can you bring the price of this hat down any more?
grabpao|ใครลืมกระเป๋าไว้ตรงนี้|krai luem grà-bpǎo wái dtrong-née|Who left their bag here?
grabpao|เงินอยู่ในกระเป๋ากางเกง|ngoen yùu nai grà-bpǎo gaang-gayng|The money’s in my trouser pocket.
hohnglohng|ห้องลองเต็ม รอหน่อยนะคะ|hôhng-lohng dtem, roh nòi ná khá|The fitting rooms are full. Could you wait a moment?
hohnglohng|เอาเข้าห้องลองได้กี่ตัวคะ|ao kâo hôhng-lohng dâai gèe dtua khá|How many things can I take into the fitting room?
kemkad|กางเกงหลวม ต้องใส่เข็มขัด|gaang-gayng lǔam, dtông sài kěm-kàd|My trousers are loose. I need to wear a belt.
kemkad|เข็มขัดเส้นนี้ลดราคาไหมครับ|kěm-kàd sên née lód raa-kaa mái khráb|Is this belt in the sale?
lohng|ลองชิมดูไหมคะ อร่อยนะ|lohng chim duu mái khá? à-ròi ná|Would you like to try some? It’s delicious.
lohng|ลองแล้ว แต่ไม่ชอบครับ|lohng láew, dtàe mâi chôhb khráb|I’ve tried it on, but I don’t like it.
kab|รองเท้าคับมาก เดินไม่ไหว|rohng-táao káb mâag, doen mâi wǎi|These shoes are so tight I can’t walk.
kab|ช่วงนี้อ้วนขึ้น กางเกงคับหมด|chûang-née ûan kûen, gaang-gayng káb mòd|I’ve put on weight lately. All my trousers are too tight.
sai|มีไซซ์เล็กกว่านี้ไหมครับ|mee sái lég gwàa née mái khráb|Do you have a smaller size than this?
sai|ไซซ์นี้เหลือสีเดียวค่ะ|sái née lǔea sěe diaw khâ|There’s only one colour left in this size.
`);
(MORE.gloss??=[]).push(`
pàan|ผ่าน|pass; go past
láang|ล้าง|wash
tíng|ทิ้ง|throw away
diaw|เดียว|only one; single
múe|มื้อ|meal
dùeg|ดึก|late at night
sàeb|แสบ|sting
cháad|ชาร์จ|charge
wan-gòed|วันเกิด|birthday
pôem|เพิ่ม|more; add
lá-laai|ละลาย|melt
mue-tǔe|มือถือ|mobile phone
kâang-nôhg|ข้างนอก|outside
kâang-nai|ข้างใน|inside
kâang-nâa|ข้างหน้า|ahead; in front
nâa-rág|น่ารัก|cute; lovely
gluea|เกลือ|salt
kâaw-sǔay|ข้าวสวย|steamed rice
tîang|เที่ยง|midday
yâeg|แยก|separate
kǒhng-kwǎn|ของขวัญ|present; gift
teem|ทีม|team
dtàe|แตะ|tap; touch
lóg|ล็อก|lock
ruam|รวม|include; together
kâa-náam|ค่าน้ำ|water bill
kâa|ค่า|cost; fee
châo|เช่า|rent; hire
hâam|ห้าม|not allowed
gàd|กัด|bite; rub (shoes)
ûan|อ้วน|fat
`);
// Two more example sentences for words 200 to 299, so a review meets each word in new company. wordId|Thai|romanised|English
(MORE.ex??=[]).push(`
kuenkohng|เมื่อวานไปคืนของมา|mûea-waan bpai kuen-kǒhng maa|I went and returned something yesterday.
kuenkohng|ไม่มีใบเสร็จ คืนของได้ไหม|mâi mee bai-sèd, kuen-kǒhng dâai mái|Can I return something without a receipt?
yaagaeai|กินยาแก้ไอหรือยัง|gin yaa-gâe-ai rǔe yang|Have you taken your cough medicine yet?
yaagaeai|ยาแก้ไอขวดนี้หวานมาก|yaa-gâe-ai kùad née wǎan mâag|This cough medicine is really sweet.
yaagaebpuad|ปวดหัวมาก มียาแก้ปวดไหม|bpùad hǔa mâag, mee yaa-gâe-bpùad mái|I’ve got a terrible headache. Have you got any painkillers?
yaagaebpuad|อย่ากินยาแก้ปวดเยอะนะ|yàa gin yaa-gâe-bpùad yóe ná|Don’t take too many painkillers.
plaaddtoe|เจ็บเท้าเหรอ เอาพลาสเตอร์ไหม|jèb táao rǒe, ao pláad-dtôe mái|Is your foot sore? Do you want a plaster?
plaaddtoe|เปลี่ยนพลาสเตอร์ทุกวันนะคะ|bplìan pláad-dtôe túg-wan ná khá|Change the plaster every day.
yaayohddtaa|ตาแดงจัง มียาหยอดตาไหม|dtaa daeng jang, mee yaa-yòhd-dtaa mái|Your eyes are so red. Have you got any eye drops?
yaayohddtaa|ใช้ยาหยอดตาวันละสามครั้ง|chái yaa-yòhd-dtaa wan lá sǎam kráng|Use the eye drops three times a day.
kreemgandaed|ครีมกันแดดหมดแล้วเหรอ|kreem-gan-dàed mòd láew rǒe|Has the sunscreen run out already?
kreemgandaed|ครีมกันแดดหลอดนี้แพงไป|kreem-gan-dàed lòhd née paeng bpai|This tube of sunscreen is too expensive.
yaaganyung|ยุงเยอะมาก เอายากันยุงมาไหม|yung yóe mâag, ao yaa-gan-yung maa mái|There are so many mosquitoes. Did you bring any repellent?
yaaganyung|ทายากันยุงก่อนออกไปนะ|taa yaa-gan-yung gòhn òhg bpai ná|Put some mosquito repellent on before you go out.
gluearae|ท้องเสียเหรอ กินเกลือแร่สิ|tóhng-sǐa rǒe, gin gluea-râe sì|Upset stomach? Have some rehydration salts.
gluearae|เกลือแร่ซองละกี่บาท|gluea-râe sohng lá gèe bàad|How much is a sachet of rehydration salts?
widtaamin|วิตามินกินก่อนหรือหลังอาหาร|wí-dtaa-min gin gòhn rǔe lǎng-aa-hǎan|Do I take the vitamins before or after meals?
widtaamin|ลืมกินวิตามินอีกแล้ว|luem gin wí-dtaa-min ìig láew|I forgot to take my vitamins again.
tohngsia|วันนี้ไปไม่ได้ ท้องเสีย|wan-née bpai mâi dâai, tóhng-sǐa|I can’t go today. I’ve got an upset stomach.
tohngsia|กินอะไรมา ทำไมท้องเสีย|gin à-rai maa, tam-mai tóhng-sǐa|What did you eat to give you an upset stomach?
aicough|ทำไมไอเยอะจัง|tam-mai ai yóe jang|Why are you coughing so much?
aicough|ลูกไอทั้งคืน ไม่ได้นอนเลย|lûug ai táng kuen, mâi dâai nohn loei|My kid coughed all night. We didn’t sleep at all.
langaahaan|ยานี้กินหลังอาหารใช่ไหม|yaa née gin lǎng-aa-hǎan châi mái|I take this medicine after meals, right?
langaahaan|หลังอาหารอย่าเพิ่งนอนนะ|lǎng-aa-hǎan yàa pôeng nohn ná|Don’t lie down straight after a meal.
pueen|ผื่นหายหรือยังคะ|pùen hǎai rǔe yang khá|Has the rash gone yet?
pueen|แพ้กุ้ง กินแล้วผื่นขึ้น|páe gûng, gin láew pùen kûen|I’m allergic to prawns. They bring me out in a rash.
raankaaiyaa|แถวนี้มีร้านขายยาไหม|tǎew-née mee ráan-kǎai-yaa mái|Is there a pharmacy around here?
raankaaiyaa|ผมจะไปร้านขายยา เอาอะไรไหม|phǒm jà bpai ráan-kǎai-yaa, ao à-rai mái|I’m going to the pharmacy. Do you want anything?
dtuuatm|ตู้เอทีเอ็มอยู่ตรงไหนครับ|dtûu-ay-tee-em yùu dtrong nǎi khráb|Where’s the cash machine?
dtuuatm|ตู้เอทีเอ็มเสีย กดเงินไม่ได้|dtûu-ay-tee-em sǐa, gòd ngoen mâi dâai|The cash machine’s broken. I can’t get any money out.
samudbanchee|ขอดูสมุดบัญชีหน่อยค่ะ|kǒh duu sà-mùd-ban-chee nòi khâ|Could I see your bank book, please?
samudbanchee|สมุดบัญชีเต็มแล้ว ขอเล่มใหม่|sà-mùd-ban-chee dtem láew, kǒh lêm mài|My bank book is full. Could I have a new one?
rian|แลกเหรียญได้ที่ไหน|lâeg rǐan dâai têe-nǎi|Where can I get some coins?
rian|เครื่องซักผ้าใช้เหรียญเท่านั้น|krûeang-ság-pâa chái rǐan tâo-nán|The washing machine only takes coins.
badkiw|มีบัตรคิวหรือยังคะ|mee bàd-kiw rǔe yang khá|Have you got a queue ticket yet?
badkiw|บัตรคิวหาย ขอใหม่ได้ไหม|bàd-kiw hǎai, kǒh mài dâai mái|I’ve lost my queue ticket. Can I have a new one?
bpaaggaa|ใครเอาปากกาผมไป|krai ao bpàag-gaa phǒm bpai|Who’s taken my pen?
bpaaggaa|ปากกาเขียนไม่ติด|bpàag-gaa kǐan mâi dtìd|This pen won’t write.
badkreedid|จ่ายด้วยบัตรเครดิตได้ไหม|jàai dûay bàd-kray-dìd dâai mái|Can I pay by credit card?
badkreedid|ที่นี่ไม่รับบัตรเครดิตค่ะ|têe-nêe mâi ráb bàd-kray-dìd khâ|We don’t take credit cards here.
baisamag|ใบสมัครต้องใช้รูปถ่ายไหม|bai-sà-màg dtông chái rûub-tàai mái|Do I need a photo for the application form?
baisamag|ส่งใบสมัครไปแล้ว ยังไม่ตอบเลย|sòng bai-sà-màg bpai láew, yang mâi dtòhb loei|I’ve sent the application form, but they still haven’t replied.
cheg|อย่าลืมเซ็นเช็คนะครับ|yàa luem sen chég ná khráb|Don’t forget to sign the cheque.
cheg|เขาจ่ายเป็นเช็ค|káo jàai bpen chég|They paid by cheque.
banchee|เงินเข้าบัญชีหรือยัง|ngoen kâo ban-chee rǔe yang|Has the money gone into your account yet?
banchee|บัญชีนี้เหลือเงินเท่าไหร่|ban-chee née lǔea ngoen tâo-rài|How much is left in this account?
ohn|โอนแล้วนะ ดูให้หน่อย|ohn láew ná, duu hâi nòi|I’ve transferred it. Could you check?
ohn|โอนผิดบัญชี ทำยังไงดี|ohn pìd ban-chee, tam yang-ngai dee|I transferred it to the wrong account. What should I do?
tohnngoen|เงินสดหมด ต้องไปถอนเงิน|ngoen-sòd mòd, dtông bpai tǒhn-ngoen|I’m out of cash. I need to go and withdraw some money.
tohnngoen|ถอนเงินที่ตู้นี้ได้ไหม|tǒhn-ngoen têe dtûu née dâai mái|Can I withdraw money from this machine?
kaatamniam|ทำไมค่าธรรมเนียมแพงจัง|tam-mai kâa-tam-niam paeng jang|Why is the fee so high?
kaatamniam|โอนแบบนี้ไม่มีค่าธรรมเนียมค่ะ|ohn bàeb-née mâi mee kâa-tam-niam khâ|There’s no fee for this kind of transfer.
dambel|ใช้ดัมเบลเสร็จหรือยังครับ|chái dam-ben sèd rǔe yang khráb|Have you finished with the dumbbells?
dambel|ซื้อดัมเบลมา ไม่เคยใช้เลย|súe dam-ben maa, mâi koei chái loei|I bought some dumbbells and I’ve never used them.
luuwing|ลู่วิ่งเครื่องนี้ว่างไหมครับ|lûu-wîng krûeang née wâang mái khráb|Is this treadmill free?
luuwing|ไม่ชอบลู่วิ่ง วิ่งในสวนดีกว่า|mâi chôhb lûu-wîng, wîng nai sǔan dee gwàa|I don’t like the treadmill. I’d rather run in the park.
jaggrayaan|จอดจักรยานตรงนี้ได้ไหม|jòhd jàg-grà-yaan dtrong-née dâai mái|Can I park my bike here?
jaggrayaan|ยางจักรยานแบนอีกแล้ว|yaang jàg-grà-yaan baen ìig láew|My bike’s got a flat tyre again.
sueayohka|ต้องเอาเสื่อโยคะไปเองไหม|dtông ao sùea-yoh-ká bpai ayng mái|Do I need to bring my own yoga mat?
sueayohka|เสื่อโยคะผืนนี้นุ่มดี|sùea-yoh-ká pǔen née nûm dee|This yoga mat is nice and soft.
loggoe|เก็บกระเป๋าไว้ในล็อกเกอร์นะคะ|gèb grà-bpǎo wái nai lóg-gôe ná khá|Please keep your bag in a locker.
loggoe|ลืมกุญแจล็อกเกอร์อีกแล้ว|luem gun-jae lóg-gôe ìig láew|I’ve forgotten my locker key again.
gradtignaam|เอากระติกน้ำไปด้วยนะ อากาศร้อน|ao grà-dtìg-náam bpai dûay ná, aa-gàad róhn|Take your water flask with you. It’s hot out.
gradtignaam|ลืมกระติกน้ำไว้บนรถ|luem grà-dtìg-náam wái bon ród|I left my water flask in the car.
naaligaa|นาฬิกาสวยจัง ซื้อที่ไหน|naa-lí-gaa sǔay jang, súe têe-nǎi|What a nice watch. Where did you get it?
naaligaa|วันนี้ผมไม่ได้ใส่นาฬิกามา|wan-née phǒm mâi dâai sài naa-lí-gaa maa|I haven’t got my watch on today.
cheuaggradohd|เชือกกระโดดเส้นนี้สั้นไป|chûeag-grà-dòhd sên née sân bpai|This skipping rope is too short.
cheuaggradohd|ซื้อเชือกกระโดดให้ลูกดีไหม|súe chûeag-grà-dòhd hâi lûug dee mái|Shall we get the kids a skipping rope?
ohggamlang|ช่วงนี้ไม่ได้ออกกำลังกายเลย|chûang-née mâi dâai òhg-gam-lang-gaai loei|I haven’t been exercising at all lately.
ohggamlang|ไปออกกำลังกายด้วยกันไหม|bpai òhg-gam-lang-gaai dûay-gan mái|Do you want to go and work out together?
glaamneua|ปวดกล้ามเนื้อมาก ยกแขนไม่ไหว|bpùad glâam-núea mâag, yóg kǎen mâi wǎi|My muscles ache so much I can’t lift my arms.
glaamneua|กล้ามเนื้อขาแข็งแรงมากเลย|glâam-núea kǎa kǎeng-raeng mâag loei|Your leg muscles are really strong.
ngueasweat|เช็ดเหงื่อก่อนสิ|chéd ngùea gòhn sì|Wipe the sweat off first.
ngueasweat|เสื้อเปียกเหงื่อหมดเลย|sûea bpìag ngùea mòd loei|My shirt’s soaked with sweat.
yued|ยืดขาแบบนี้ใช่ไหมครับ|yûed kǎa bàeb-née châi mái khráb|I stretch my legs like this, right?
yued|ยืดหลังทุกเช้า ไม่ปวดแล้ว|yûed lǎng túg cháo, mâi bpùad láew|I stretch my back every morning, and it doesn’t ache any more.
luugbprakob|ใช้ลูกประคบด้วยไหมคะ|chái lûug-bprà-kób dûay mái khá|Would you like a herbal compress as well?
luugbprakob|ผมชอบกลิ่นลูกประคบ|phǒm chôhb glìn lûug-bprà-kób|I like the smell of herbal compresses.
naammannuad|ไม่ใช้น้ำมันนวดได้ไหมครับ|mâi chái nám-man-nûad dâai mái khráb|Could you do it without massage oil?
naammannuad|น้ำมันนวดเปื้อนเสื้อผมแล้ว|nám-man-nûad bpûean sûea phǒm láew|I’ve got massage oil on my shirt.
mohn|เอาหมอนวางใต้ขานะคะ|ao mǒhn waang dtâi kǎa ná khá|Put the pillow under your legs.
mohn|หมอนใบนี้นุ่มไป นอนไม่หลับ|mǒhn bai née nûm bpai, nohn-mâi-làb|This pillow’s too soft. I can’t sleep.
paahom|ผ้าห่มผืนนี้อุ่นดี|pâa-hòm pǔen née ùn dee|This blanket is nice and warm.
paahom|ตื่นแล้วพับผ้าห่มด้วยนะ|dtùen láew páb pâa-hòm dûay ná|Fold your blanket when you get up.
dtiang|แมวนอนอยู่ใต้เตียง|maew nohn yùu dtâi dtiang|The cat’s asleep under the bed.
dtiang|เตียงนี้เล็กไปสำหรับสองคน|dtiang née lég bpai sǎm-ràb sǒng khon|This bed’s too small for two people.
yaamohng|เมื่อยคอเหรอ เอายาหม่องไหม|mûeay koh rǒe, ao yaa-mòhng mái|Is your neck stiff? Do you want some balm?
yaamohng|ระวังยาหม่องเข้าตานะ|rá-wang yaa-mòhng kâo dtaa ná|Careful not to get the balm in your eyes.
galamang|ซักเสื้อในกะละมังได้ไหม|ság sûea nai gà-lá-mang dâai mái|Can I wash my shirt in the basin?
galamang|กะละมังรั่ว ซื้อใหม่เถอะ|gà-lá-mang rûa, súe mài tòe|The basin leaks. Let’s buy a new one.
paamaan|ผ้าม่านสีนี้สวยไหม|pâa-mâan sěe née sǔay mái|Do you like this colour for the curtains?
paamaan|แดดเข้าตา ต้องซื้อผ้าม่าน|dàed kâo dtaa, dtông súe pâa-mâan|The sun gets in my eyes. I need to buy curtains.
nuad|นวดเท้าก่อนกลับบ้านไหม|nûad táao gòhn glàb bâan mái|Shall we get a foot massage before we go home?
nuad|นวดแรงไปไหมคะ|nûad raeng bpai mái khá|Is the massage too hard?
bao|กระเป๋าใบนี้เบามาก|grà-bpǎo bai née bao mâag|This bag is really light.
bao|นวดเบาไป แรงอีกหน่อยครับ|nûad bao bpai, raeng ìig nòi khráb|That’s too gentle. A bit harder, please.
lai|นวดไหล่ให้หน่อยสิ|nûad lài hâi nòi sì|Give my shoulders a rub, would you?
lai|เจ็บไหล่ ยกแขนไม่ขึ้น|jèb lài, yóg kǎen mâi kûen|My shoulder hurts. I can’t lift my arm.
mueay|เมื่อยแล้ว นั่งพักก่อนเถอะ|mûeay láew, nâng pág gòhn tòe|I’m getting achy. Let’s sit down for a bit.
mueay|นั่งทั้งวัน เมื่อยหลังจัง|nâng táng wan, mûeay lǎng jang|I’ve been sitting all day. My back’s so stiff.
paadbpohd|ขอดูพาสปอร์ตหน่อยครับ|kǒh duu páad-bpòhd nòi khráb|Could I see your passport, please?
paadbpohd|พาสปอร์ตหมดอายุเดือนไหน|páad-bpòhd mòd-aa-yú duean nǎi|Which month does your passport run out?
ruubtaai|ต้องใช้รูปถ่ายกี่ใบครับ|dtông chái rûub-tàai gèe bai khráb|How many photos do I need?
ruubtaai|รูปถ่ายใบนี้สวยจัง|rûub-tàai bai née sǔay jang|What a lovely photo.
dtraayaang|ตรายางอยู่ในลิ้นชักไหม|dtraa-yaang yùu nai lín-chág mái|Is the rubber stamp in the drawer?
dtraayaang|เอกสารนี้ต้องปั๊มตรายางด้วย|àyg-gà-sǎan née dtông bpám dtraa-yaang dûay|This document has to be stamped too.
baebfohm|เขียนผิด ขอแบบฟอร์มใหม่ได้ไหม|kǐan pìd, kǒh bàeb-fohm mài dâai mái|I’ve made a mistake. Can I have a new form?
baebfohm|แบบฟอร์มนี้มีภาษาอังกฤษไหม|bàeb-fohm née mee paa-sǎa ang-grìd mái|Is there an English version of this form?
gaao|ใช้กาวติดรูปได้ไหม|chái gaao dtìd rûub dâai mái|Can I stick the photo on with glue?
gaao|กาวติดมือหมดเลย|gaao dtìd mue mòd loei|I’ve got glue all over my hands.
faem|แฟ้มสีแดงอยู่ไหน|fáem sěe-daeng yùu nǎi|Where’s the red folder?
faem|เก็บเอกสารใส่แฟ้มด้วยนะ|gèb àyg-gà-sǎan sài fáem dûay ná|Put the documents away in a folder, please.
samnao|ใช้สำเนาแทนได้ไหมครับ|chái sǎm-nao taen dâai mái khráb|Can I use a photocopy instead?
samnao|เซ็นชื่อบนสำเนาทุกใบนะคะ|sen chûe bon sǎm-nao túg bai ná khá|Please sign every photocopy.
tongchaad|ธงชาติไทยมีกี่สี|tong-châad tai mee gèe sěe|How many colours are there on the Thai flag?
tongchaad|เขาติดธงชาติไว้หน้าร้าน|káo dtìd tong-châad wái nâa ráan|They’ve put a national flag up outside the shop.
dtohwiisaa|ต่อวีซ่าต้องใช้อะไรบ้าง|dtòh-wee-sâa dtông chái à-rai bâang|What do I need to extend my visa?
dtohwiisaa|พรุ่งนี้ผมต้องไปต่อวีซ่า|prûng-née phǒm dtông bpai dtòh-wee-sâa|I have to go and extend my visa tomorrow.
teeyuu|ส่งที่อยู่มาให้หน่อย|sòng têe-yùu maa hâi nòi|Could you send me the address?
teeyuu|ย้ายบ้านแล้ว นี่ที่อยู่ใหม่ครับ|yáai bâan láew, nêe têe-yùu mài khráb|I’ve moved. Here’s my new address.
sensign|ต้องเซ็นตรงไหนครับ|dtông sen dtrong nǎi khráb|Where do I sign?
sensign|อย่าเพิ่งเซ็น อ่านก่อน|yàa pôeng sen, àan gòhn|Don’t sign yet. Read it first.
baianuyaad|มีใบอนุญาตทำงานหรือยังครับ|mee bai-à-nú-yâad-tam-ngaan rǔe yang khráb|Have you got a work permit yet?
baianuyaad|ทำใบอนุญาตทำงานกี่วันเสร็จ|tam bai-à-nú-yâad-tam-ngaan gèe wan sèd|How many days does it take to get a work permit?
rodpayaabaan|ทำไมรถพยาบาลยังไม่มา|tam-mai ród-pá-yaa-baan yang mâi maa|Why isn’t the ambulance here yet?
rodpayaabaan|ได้ยินเสียงรถพยาบาลไหม|dâai-yin sǐang ród-pá-yaa-baan mái|Can you hear the ambulance?
hohngchugchoen|ไปห้องฉุกเฉินเลยดีกว่า|bpai hôhng-chùg-chǒen loei dee gwàa|We’d better go straight to A&E.
hohngchugchoen|เมื่อคืนพาลูกไปห้องฉุกเฉิน|mûea-kuen paa lûug bpai hôhng-chùg-chǒen|I took my kid to A&E last night.
wiuchae|ทางนี้วีลแชร์ขึ้นได้ไหม|taang née wiu-chae kûen dâai mái|Can a wheelchair get up this way?
wiuchae|นั่งวีลแชร์ก่อนนะคะ อย่าเพิ่งเดิน|nâng wiu-chae gòhn ná khá, yàa pôeng doen|Sit in the wheelchair for now. Don’t walk yet.
naamgluea|น้ำเกลือจะหมดแล้วค่ะ|nám-gluea jà mòd láew khâ|The drip’s about to run out.
naamgluea|ให้น้ำเกลือแล้วรู้สึกดีขึ้น|hâi nám-gluea láew rúu-sùeg dee kûen|I feel better after the drip.
egsaray|ไปห้องเอกซเรย์ทางไหนครับ|bpai hôhng èg-sá-ray taang nǎi khráb|Which way is the X-ray room?
egsaray|เอกซเรย์แล้ว ไม่มีอะไรหัก|èg-sá-ray láew, mâi mee à-rai hàg|They’ve done an X-ray. Nothing’s broken.
fueag|ถอดเฝือกวันไหนครับ|tòhd fùeag wan nǎi khráb|What day does the cast come off?
fueag|อย่าให้เฝือกเปียกนะคะ|yàa hâi fùeag bpìag ná khá|Don’t let the cast get wet.
kwaamdan|ยืมเครื่องวัดความดันได้ไหมครับ|yuem krûeang-wád-kwaam-dan dâai mái khráb|Could I borrow the blood pressure monitor?
kwaamdan|ซื้อเครื่องวัดความดันให้แม่แล้ว|súe krûeang-wád-kwaam-dan hâi mâe láew|I’ve bought my mum a blood pressure monitor.
baisangyaa|ไม่มีใบสั่งยา ซื้อได้ไหม|mâi mee bai-sàng-yaa, súe dâai mái|Can I buy it without a prescription?
baisangyaa|หมอเขียนใบสั่งยาให้แล้ว|mǒh kǐan bai-sàng-yaa hâi láew|The doctor’s written me a prescription.
rohngpayaabaan|ไปโรงพยาบาลไหม เดี๋ยวพาไป|bpai rohng-pá-yaa-baan mái, dǐaw paa bpai|Do you want to go to hospital? I’ll take you.
rohngpayaabaan|แม่ออกจากโรงพยาบาลแล้ว|mâe òhg jàag rohng-pá-yaa-baan láew|Mum’s out of hospital now.
payaabaan|แฟนผมเป็นพยาบาล|faen phǒm bpen pá-yaa-baan|My partner’s a nurse.
payaabaan|พยาบาลคนนี้ใจดีมาก|pá-yaa-baan khon née jai-dee mâag|This nurse is really kind.
bpragan|ประกันจ่ายให้ไหมครับ|bprà-gan jàai hâi mái khráb|Will the insurance pay for it?
bpragan|ประกันหมดเดือนหน้า ต้องต่อ|bprà-gan mòd duean nâa, dtông dtòh|My insurance runs out next month. I need to renew it.
paadtad|กลัวผ่าตัดมากเลย|glua pàa-dtàd mâag loei|I’m really scared of having an operation.
paadtad|ผ่าตัดเสร็จแล้ว ไม่ต้องเป็นห่วง|pàa-dtàd sèd láew, mâi dtông bpen-hùang|The operation’s over. Don’t worry.
nadmoh|ขอเลื่อนนัดหมอได้ไหมครับ|kǒh lûean nád-mǒh dâai mái khráb|Could I move my doctor’s appointment?
nadmoh|เกือบลืมนัดหมอแล้ว|gùeab luem nád-mǒh láew|I almost forgot my doctor’s appointment.
klinig|คลินิกนี้หมอเก่งไหม|klí-nìg née mǒh gèng mái|Are the doctors at this clinic any good?
klinig|คลินิกแถวนี้ปิดวันอาทิตย์|klí-nìg tǎew-née bpìd wan-aa-tíd|The clinics around here are closed on Sundays.
hohngnaam|ขอเข้าห้องน้ำหน่อยครับ|kǒh kâo hôhng-náam nòi khráb|Could I use the toilet, please?
hohngnaam|ใครอยู่ในห้องน้ำ เร็วหน่อย|krai yùu nai hôhng-náam, reo nòi|Who’s in the bathroom? Hurry up.
gohgnaam|ลืมปิดก๊อกน้ำหรือเปล่า|luem bpìd góhg-náam rǔe bplào|Did you forget to turn the tap off?
gohgnaam|ก๊อกน้ำเสีย ปิดไม่ได้|góhg-náam sǐa, bpìd mâi dâai|The tap’s broken. It won’t turn off.
fagbua|ห้องนี้มีฝักบัวไหมครับ|hôhng née mee fàg-bua mái khráb|Does this room have a shower?
fagbua|ฝักบัวอันเก่ารั่ว เปลี่ยนเถอะ|fàg-bua an gào rûa, bplìan tòe|The old shower head leaks. Let’s change it.
aanglaangnaa|ล้างอ่างล้างหน้าหรือยัง|láang àang-láang-nâa rǔe yang|Have you cleaned the washbasin yet?
aanglaangnaa|แปรงสีฟันตกในอ่างล้างหน้า|bpraeng-sěe-fan dtòg nai àang-láang-nâa|My toothbrush fell in the washbasin.
chagkroog|อย่าทิ้งทิชชู่ลงชักโครกนะ|yàa tíng tíd-chûu long chág-krôhg ná|Don’t throw tissues down the toilet.
chagkroog|กุญแจตกในชักโครกแล้ว|gun-jae dtòg nai chág-krôhg láew|My keys have fallen in the toilet.
saaichid|สายฉีดชำระน้ำแรงไป|sǎai-chèed-cham-rá náam raeng bpai|The spray hose is too strong.
saaichid|ห้องน้ำนี้ไม่มีสายฉีดชำระเหรอ|hôhng-náam née mâi mee sǎai-chèed-cham-rá rǒe|Isn’t there a spray hose in this toilet?
bpraengsiifan|แปรงสีฟันอันไหนของผม|bpraeng-sěe-fan an nǎi kǒhng phǒm|Which toothbrush is mine?
bpraengsiifan|เปลี่ยนแปรงสีฟันทุกสามเดือน|bplìan bpraeng-sěe-fan túg sǎam duean|Change your toothbrush every three months.
krueangnaamun|เปิดเครื่องทำน้ำอุ่นยังไงครับ|bpòed krûeang-tam-nám-ùn yang-ngai khráb|How do I turn on the water heater?
krueangnaamun|หนาวมาก อยากได้เครื่องทำน้ำอุ่น|nǎao mâag, yàag dâai krûeang-tam-nám-ùn|I’m freezing. I want a water heater.
toh|กลิ่นนี้มาจากท่อหรือเปล่า|glìn née maa jàag tôh rǔe bplào|Is that smell coming from the drain?
toh|ท่อเก่ามาก ต้องเปลี่ยนใหม่|tôh gào mâag, dtông bplìan mài|The pipes are really old. They need replacing.
changbpaa|ช่างประปามากี่โมง|châang-bprà-bpaa maa gèe mohng|What time is the plumber coming?
changbpaa|ช่างประปาคนนี้เก่งมาก|châang-bprà-bpaa khon née gèng mâag|This plumber is really good.
dtan|ชักโครกตัน ใช้ไม่ได้|chág-krôhg dtan, chái mâi dâai|The toilet’s blocked. You can’t use it.
dtan|อย่าทิ้งผักลงอ่าง เดี๋ยวตัน|yàa tíng pàg long àang, dǐaw dtan|Don’t put vegetables down the sink, or it’ll get blocked.
yod|ทำไมแอร์น้ำหยดอีกแล้ว|tam-mai ae náam yòd ìig láew|Why is the air con dripping again?
yod|กาแฟหยดใส่เสื้อแล้ว|gaa-fae yòd sài sûea láew|You’ve dripped coffee on your shirt.
sia|ลิฟต์เสียอีกแล้วเหรอ|líb sǐa ìig láew rǒe|Is the lift broken again?
sia|แอร์เสีย ร้อนมากเลย|ae sǐa, róhn mâag loei|The air con’s broken. It’s so hot.
aabnaam|เดี๋ยวโทรกลับ อาบน้ำอยู่|dǐaw toh glàb, àab-náam yùu|I’ll call you back. I’m in the shower.
aabnaam|อาบน้ำหรือยัง จะไปแล้วนะ|àab-náam rǔe yang, jà bpai láew ná|Have you had a shower yet? We’re about to go.
dtuuyen|เก็บนมไว้ในตู้เย็นด้วยนะ|gèb nom wái nai dtûu-yen dûay ná|Put the milk in the fridge, please.
dtuuyen|ตู้เย็นไม่เย็น เสียหรือเปล่า|dtûu-yen mâi yen, sǐa rǔe bplào|The fridge isn’t cold. Is it broken?
maikrowef|จานนี้เข้าไมโครเวฟได้ไหม|jaan née kâo mai-kroh-wáyb dâai mái|Can this plate go in the microwave?
maikrowef|ที่ห้องมีแค่ไมโครเวฟ|têe hôhng mee kâe mai-kroh-wáyb|I’ve only got a microwave in my room.
mohhungkaaw|กดหม้อหุงข้าวหรือยัง|gòd môh-hǔng-kâaw rǔe yang|Have you switched the rice cooker on yet?
mohhungkaaw|ในหม้อหุงข้าวยังมีข้าวเหลือ|nai môh-hǔng-kâaw yang mee kâaw lǔea|There’s still some rice left in the rice cooker.
dtaogaed|เตาแก๊สจุดไม่ติด|dtao-gáed jùd mâi dtìd|The gas stove won’t light.
dtaogaed|ได้กลิ่นไหม เตาแก๊สรั่วหรือเปล่า|dâai glìn mái, dtao-gáed rûa rǔe bplào|Can you smell that? Is the gas stove leaking?
aanglaangjaan|ล้างมือที่อ่างล้างจานได้ไหม|láang mue têe àang-láang-jaan dâai mái|Can I wash my hands in the kitchen sink?
aanglaangjaan|จานเต็มอ่างล้างจานเลย|jaan dtem àang-láang-jaan loei|The sink’s full of plates.
gaanaam|เติมน้ำในกาน้ำหน่อย|dtoem náam nai gaa-náam nòi|Could you put some water in the kettle?
gaanaam|กาน้ำดังแล้ว ปิดไฟด้วย|gaa-náam dang láew, bpìd fai dûay|The kettle’s whistling. Turn the heat off, please.
fohngnaam|เอาฟองน้ำเช็ดโต๊ะหน่อย|ao fohng-náam chéd dtó nòi|Could you wipe the table with the sponge?
fohngnaam|ฟองน้ำอันนี้ใช้ล้างจานหรือเปล่า|fohng-náam an-née chái láang-jaan rǔe bplào|Is this sponge for washing the dishes?
naamyaa|ใช้น้ำยาล้างจานนิดเดียวก็พอ|chái nám-yaa-láang-jaan níd-diaw gôh poh|You only need a tiny bit of washing-up liquid.
naamyaa|น้ำยาล้างจานขวดนี้หอมดี|nám-yaa-láang-jaan kùad née hǒhm dee|This washing-up liquid smells nice.
han|หั่นแตงโมกินกันไหม|hàn dtaeng-moh gin gan mái|Shall we cut up a watermelon?
han|มีดไม่คม หั่นไม่เข้า|mêed mâi kom, hàn mâi kâo|The knife isn’t sharp. It won’t cut.
pad|เย็นนี้ผัดอะไรกินดี|yen née pàd à-rai gin dee|What shall we stir-fry this evening?
pad|อย่าผัดนานนะ ผักจะไม่อร่อย|yàa pàd naan ná, pàg jà mâi à-ròi|Don’t stir-fry it for long, or the vegetables won’t taste good.
`);
(MORE.gloss??=[]).push(`
lâeg|แลก|change (money); swap
lûean|เลื่อน|move to another time; put off
láang|ล้าง|wash; clean
tíng|ทิ้ง|throw away
jai-dee|ใจดี|kind
wan-aa-tíd|วันอาทิตย์|Sunday
sěe-daeng|สีแดง|red
tǎew-née|แถวนี้|around here
bpám|ปั๊ม|stamp (a document)
`);
// Two more sentences for each word in the home part of the word list, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
tohd|ปลาตัวนี้จะทอดหรือต้ม|bplaa dtua née jà tôhd rǔe dtôm|Shall we fry this fish or boil it?
tohd|อย่าทอดนาน เดี๋ยวไหม้|yàa tôhd naan, dǐaw mâi|Don’t fry it too long or it’ll burn.
chim|ขอชิมก่อนซื้อได้ไหม|kǒh chim gòhn súe dâai mái|Can I try some before I buy it?
chim|ชิมแล้ว ยังไม่ค่อยเค็ม|chim láew, yang mâi kôi kem|I’ve tasted it. It’s not very salty yet.
laangjaan|พี่ทำอาหาร เดี๋ยวผมล้างจานเอง|pêe tam aa-hǎan, dǐaw phǒm láang-jaan ayng|You cook and I’ll do the washing-up.
laangjaan|เบื่อล้างจานทุกวัน|bùea láang-jaan túg-wan|I’m fed up with washing up every day.
dtaeg|ใครทำแก้วแตก|krai tam gâew dtàeg|Who broke the glass?
dtaeg|จานไม่แตก โชคดีจัง|jaan mâi dtàeg, chôhg-dee jang|The plate didn’t break. That was lucky.
sohfaa|โซฟาตัวนี้นั่งสบายไหม|soh-faa dtua née nâng sà-baai mái|Is this sofa comfy?
sohfaa|เดี๋ยวผมนอนโซฟาเอง|dǐaw phǒm nohn soh-faa ayng|I’ll sleep on the sofa.
tiiwii|คืนนี้ทีวีมีอะไรดูบ้าง|kuen-née tee-wee mee à-rai duu bâang|What’s on TV tonight?
tiiwii|ช่วงนี้ไม่ค่อยได้ดูทีวี|chûang-née mâi kôi dâai duu tee-wee|I haven’t been watching much TV lately.
riimohd|ส่งรีโมทให้หน่อย|sòng ree-môhd hâi nòi|Could you pass me the remote?
riimohd|รีโมทเสียหรือแบตหมด|ree-môhd sǐa rǔe bàed mòd|Is the remote broken, or is the battery dead?
padlom|ห้องนี้มีแต่พัดลม ไม่มีแอร์|hôhng née mee dtàe pád-lom, mâi mee ae|This room only has a fan, no air con.
padlom|พัดลมตัวนี้เสียงดังมาก|pád-lom dtua née sǐang-dang mâag|This fan is really noisy.
prom|พรมนี้ซักยังไง|prom née ság yang-ngai|How do you wash this rug?
prom|อย่าใส่รองเท้าเดินบนพรม|yàa sài rohng-táao doen bon prom|Don’t walk on the rug with your shoes on.
lohdfai|หลอดไฟในห้องน้ำเสียอีกแล้ว|lòhd-fai nai hôhng-náam sǐa ìig láew|The bathroom bulb has gone again.
lohdfai|หลอดไฟแบบนี้มีขายไหมครับ|lòhd-fai bàeb-née mee kǎai mái khráb|Do you sell bulbs like this?
channangsue|ชั้นหนังสือเต็มแล้ว วางตรงไหนดี|chán-nǎng-sǔe dtem láew, waang dtrong nǎi dee|The bookshelf is full. Where should I put this?
channangsue|อยากได้ชั้นหนังสือใหม่|yàag dâai chán-nǎng-sǔe mài|I want a new bookshelf.
sawidfai|หาสวิตช์ไฟไม่เจอ มืดมาก|hǎa sà-wíd-fai mâi joe, mûed mâag|I can’t find the light switch. It’s so dark.
sawidfai|กดสวิตช์ไฟแล้วไฟไม่ติด|gòd sà-wíd-fai láew fai mâi dtìd|I pressed the switch but the light won’t come on.
bpoed|ร้านเปิดกี่โมง|ráan bpòed gèe mohng|What time does the shop open?
bpoed|ใครเปิดหน้าต่างไว้|krai bpòed nâa-dtàang wái|Who left the window open?
bpid|วันนี้ร้านปิดเหรอ|wan-née ráan bpìd rǒe|Is the shop closed today?
bpid|ลืมปิดหน้าต่างอีกแล้ว|luem bpìd nâa-dtàang ìig láew|I forgot to close the window again.
kaeg|แขกจะมากี่คน|kàeg jà maa gèe khon|How many guests are coming?
kaeg|แขกกลับหมดแล้ว เหนื่อยมาก|kàeg glàb mòd láew, nùeay mâag|The guests have all gone. I’m worn out.
kaad|กางเกงขาดตั้งแต่เมื่อไหร่|gaang-gayng kàad dtâng-dtàe mûea-rài|How long have these trousers been torn?
kaad|ถุงขาด ของตกหมดเลย|tǔng kàad, kǒhng dtòg mòd loei|The bag tore and everything fell out.
hag|อย่านั่งแรง เดี๋ยวหัก|yàa nâng raeng, dǐaw hàg|Don’t sit down hard or it’ll snap.
hag|กุญแจหัก เข้าห้องไม่ได้|gun-jae hàg, kâo hôhng mâi dâai|My key snapped and I can’t get into my room.
nanglen|นั่งเล่นตรงนี้ได้ไหมครับ|nâng-lên dtrong-née dâai mái khráb|Is it OK to sit here for a bit?
nanglen|วันเสาร์ไปนั่งเล่นร้านกาแฟกัน|wan-sǎo bpai nâng-lên ráan gaa-fae gan|Let’s hang out at a café on Saturday.
dtuusueapaa|หาในตู้เสื้อผ้าหรือยัง|hǎa nai dtûu-sûea-pâa rǔe yang|Have you looked in the wardrobe yet?
dtuusueapaa|เสื้อเยอะจนตู้เสื้อผ้าปิดไม่ได้|sûea yóe jon dtûu-sûea-pâa bpìd mâi dâai|I’ve got so many clothes the wardrobe won’t shut.
naaligaabplug|ไม่ได้ยินนาฬิกาปลุกเลย|mâi dâai-yin naa-lí-gaa-bplùg loei|I didn’t hear the alarm at all.
naaligaabplug|พรุ่งนี้ไม่ต้องตั้งนาฬิกาปลุก|prûng-née mâi dtông dtâng naa-lí-gaa-bplùg|No need to set an alarm tomorrow.
chudnohn|ชุดนอนนี้ใส่สบายมาก|chúd-nohn née sài sà-baai mâag|These pyjamas are really comfy.
chudnohn|ใส่ชุดนอนไปเซเว่นได้ไหม|sài chúd-nohn bpai say-wên dâai mái|Can I go to 7-Eleven in my pyjamas?
maikwaen|ขอไม้แขวนเสื้ออีกห้าอันครับ|kǒh mái-kwǎen-sûea ìig hâa an khráb|Could I have five more hangers?
maikwaen|ใช้ไม้แขวนเสื้อตากผ้าก็ได้|chái mái-kwǎen-sûea dtàag pâa gôh dâai|You can just use hangers to dry the clothes.
linchag|ลิ้นชักนี้เปิดยากจัง|lín-chág née bpòed yâag jang|This drawer is so hard to open.
linchag|อย่าลืมปิดลิ้นชักด้วย|yàa luem bpìd lín-chág dûay|Don’t forget to shut the drawer.
saaichaad|สายชาร์จผมหายไปไหน|sǎai-cháad phǒm hǎai bpai nǎi|Where’s my charger gone?
saaichaad|มีสายชาร์จยาวกว่านี้ไหม|mee sǎai-cháad yaao gwàa née mái|Do you have a longer charger cable than this?
tiibpidtaa|ลืมเอาที่ปิดตามา|luem ao têe-bpìd-dtaa maa|I forgot to bring my eye mask.
tiibpidtaa|ถ้าห้องไม่มืด ใช้ที่ปิดตาสิ|tâa hôhng mâi mûed, chái têe-bpìd-dtaa sì|If the room isn’t dark, use an eye mask.
yaadom|ยาดมกลิ่นนี้แรงไปไหม|yaa-dom glìn née raeng bpai mái|Does this inhaler smell too strong?
yaadom|ป้ามียาดมในกระเป๋าตลอด|bpâa mee yaa-dom nai grà-bpǎo dtà-lòhd|My aunt always has an inhaler in her bag.
bpenkai|เป็นไข้ก็พักผ่อนเถอะ|bpen-kâi gôh pág-pòhn tòe|If you’ve got a fever, just rest.
bpenkai|ลูกเป็นไข้ ไปทำงานไม่ได้|lûug bpen-kâi, bpai tam-ngaan mâi dâai|My kid has a fever, so I can’t go to work.
naammuuglai|น้ำมูกไหล มีทิชชู่ไหม|nám-mûug-lǎi, mee tíd-chûu mái|My nose is running. Have you got a tissue?
naammuuglai|น้ำมูกไหลแต่ไม่มีไข้|nám-mûug-lǎi dtàe mâi mee kâi|I’ve got a runny nose but no fever.
jebkoh|มียาแก้เจ็บคอไหมครับ|mee yaa gâe jèb-koh mái khráb|Do you have anything for a sore throat?
jebkoh|เจ็บคอตั้งแต่เมื่อไหร่|jèb-koh dtâng-dtàe mûea-rài|How long have you had a sore throat?
dtuen|ตื่นได้แล้ว แปดโมงแล้ว|dtùen dâai láew, bpàed mohng láew|Time to wake up. It’s eight already.
dtuen|ผมตื่นก่อนนาฬิกาปลุกทุกวัน|phǒm dtùen gòhn naa-lí-gaa-bplùg túg-wan|I wake up before the alarm every day.
nohnmailab|กินกาแฟตอนเย็นแล้วนอนไม่หลับ|gin gaa-fae dtohn-yen láew nohn-mâi-làb|If I have coffee in the evening, I can’t sleep.
nohnmailab|ทำไมนอนไม่หลับ มีเรื่องอะไรเหรอ|tam-mai nohn-mâi-làb, mee rûeang à-rai rǒe|Why can’t you sleep? Is something up?
faan|ฝันดีนะ|fǎn dee ná|Sweet dreams.
faan|ฝันเห็นงูอีกแล้ว|fǎn hěn nguu ìig láew|I dreamt about a snake again.
krueangsagpaa|เครื่องซักผ้าเสีย ต้องเรียกช่าง|krûeang-ság-pâa sǐa, dtông rîag châang|The washing machine is broken. We need to get someone to fix it.
krueangsagpaa|ใครใช้เครื่องซักผ้าอยู่|krai chái krûeang-ság-pâa yùu|Who’s using the washing machine?
raaodtaagpaa|ฝนตกแล้ว ยกราวตากผ้าเข้ามา|fǒn dtòg láew, yóg raao-dtàag-pâa kâo maa|It’s raining. Bring the clothes rail in.
raaodtaagpaa|วางราวตากผ้าที่ระเบียงดีไหม|waang raao-dtàag-pâa têe rá-biang dee mái|Shall we put the clothes rail on the balcony?
maineeb|ลมแรง ใช้ไม้หนีบด้วย|lom raeng, chái mái-nèeb dûay|It’s windy, so use pegs.
maineeb|ไม้หนีบหักไปหลายตัวแล้ว|mái-nèeb hàg bpai lǎai dtua láew|Quite a few of the pegs have snapped.
pongsagfohg|ใส่ผงซักฟอกนิดเดียวพอ|sài pǒng-ság-fôhg níd-diaw poh|You only need a little washing powder.
pongsagfohg|ผงซักฟอกถุงนี้เท่าไหร่ครับ|pǒng-ság-fôhg tǔng née tâo-rài khráb|How much is this bag of washing powder?
bprabpaanum|ไม่ต้องใส่น้ำยาปรับผ้านุ่มนะ|mâi dtông sài nám-yaa-bpràb-pâa-nûm ná|You don’t need to put softener in.
bprabpaanum|ผมแพ้น้ำยาปรับผ้านุ่มครับ|phǒm páe nám-yaa-bpràb-pâa-nûm khráb|I’m allergic to fabric softener.
dtaoriid|ที่นี่มีเตารีดให้ยืมไหมครับ|têe-nêe mee dtao-rêed hâi yuem mái khráb|Do you have an iron I could borrow?
dtaoriid|ลืมปิดเตารีด ต้องกลับบ้าน|luem bpìd dtao-rêed, dtông glàb bâan|I left the iron on. I have to go home.
tiirohngriid|ที่รองรีดเก็บไว้ที่ไหน|têe-rohng-rêed gèb wái têe-nǎi|Where do you keep the ironing board?
tiirohngriid|ไม่มีที่รองรีด รีดบนเตียงแทน|mâi mee têe-rohng-rêed, rêed bon dtiang taen|There’s no ironing board, so I iron on the bed.
maigwaad|แก้วแตก เอาไม้กวาดมาหน่อย|gâew dtàeg, ao mái-gwàad maa nòi|A glass broke. Could you bring the broom?
maigwaad|ไม้กวาดเก่าแล้ว ซื้อใหม่เถอะ|mái-gwàad gào láew, súe mài tòe|This broom is old. Let’s get a new one.
maituupuen|พื้นเปียก ไม้ถูพื้นอยู่ไหน|púen bpìag, mái-tǔu-púen yùu nǎi|The floor’s wet. Where’s the mop?
maituupuen|ไม้ถูพื้นอันนี้ใช้ดีกว่า|mái-tǔu-púen an-née chái dee gwàa|This mop works better.
tungtaao|เข้าบ้านต้องถอดถุงเท้าไหม|kâo bâan dtông tòhd tǔng-táao mái|Do I have to take my socks off to come in?
tungtaao|เท้าเย็น ขอใส่ถุงเท้าก่อน|táao yen, kǒh sài tǔng-táao gòhn|My feet are cold. Let me put some socks on.
sagpaa|ฝนตกแบบนี้ อย่าเพิ่งซักผ้า|fǒn dtòg bàeb-née, yàa pôeng ság-pâa|Don’t do the laundry yet, not in this rain.
sagpaa|ซักผ้าเสร็จแล้ว ตากให้ด้วยนะ|ság-pâa sèd láew, dtàag hâi dûay ná|The washing’s done. Could you hang it out?
riid|รีดกางเกงให้หน่อยได้ไหม|rêed gaang-gayng hâi nòi dâai mái|Could you iron these trousers for me?
riid|รอก่อน กำลังรีดเสื้ออยู่|roh gòhn, gam-lang rêed sûea yùu|Hang on, I’m ironing my shirt.
pab|ช่วยพับผ้าห่มหน่อย|chûay páb pâa-hòm nòi|Could you fold the blanket, please?
pab|เสื้อแบบนี้พับยังไง|sûea bàeb-née páb yang-ngai|How do you fold a shirt like this?
bpuean|มือเปื้อน ขอล้างก่อน|mue bpûean, kǒh láang gòhn|My hands are dirty. Let me wash them first.
bpuean|อย่าใส่สีขาว เดี๋ยวเปื้อน|yàa sài sěe-kǎaw, dǐaw bpûean|Don’t wear white, it’ll get dirty.
chanrohngtaao|ชั้นวางรองเท้าอยู่นอกห้องนะ|chán-waang-rohng-táao yùu nôhg hôhng ná|The shoe rack is outside the room.
chanrohngtaao|ต้องซื้อชั้นวางรองเท้าอันใหญ่กว่านี้|dtông súe chán-waang-rohng-táao an yài gwàa née|We need to buy a bigger shoe rack than this.
rohngtaaodtae|ใส่รองเท้าแตะเข้าวัดได้ไหม|sài rohng-táao-dtàe kâo wád dâai mái|Can I wear flip-flops to the temple?
rohngtaaodtae|รองเท้าแตะขาด เดินไม่ได้เลย|rohng-táao-dtàe kàad, doen mâi dâai loei|My flip-flop broke and I can’t walk.
rom|ใครเอาร่มผมไป|krai ao rôm phǒm bpai|Who took my umbrella?
rom|ลืมร่มไว้บนรถไฟฟ้า|luem rôm wái bon ród-fai-fáa|I left my umbrella on the Skytrain.
gring|ได้ยินเสียงกริ่งไหม|dâai-yin sǐang grìng mái|Did you hear the doorbell?
gring|กริ่งเสีย ถึงแล้วโทรมานะ|grìng sǐa, tǔeng láew toh maa ná|The bell’s broken, so call me when you get here.
dtaamaew|ประตูห้องผมไม่มีตาแมว|bprà-dtuu hôhng phǒm mâi mee dtaa-maew|My door doesn’t have a peephole.
dtaamaew|มองผ่านตาแมวแล้วไม่เห็นใคร|mohng pàan dtaa-maew láew mâi hěn krai|I looked through the peephole but didn’t see anyone.
laeghohng|จำเลขห้องไม่ได้ครับ|jam lâyg-hôhng mâi dâai khráb|I can’t remember the room number.
laeghohng|เขียนเลขห้องไว้บนกล่องด้วย|kǐan lâyg-hôhng wái bon glòhng dûay|Write the room number on the box too.
sueagunfon|เซเว่นมีเสื้อกันฝนขายไหม|say-wên mee sûea-gan-fǒn kǎai mái|Do they sell raincoats at 7-Eleven?
sueagunfon|เสื้อกันฝนขาด เปียกหมดเลย|sûea-gan-fǒn kàad, bpìag mòd loei|My raincoat’s torn and I’m soaked.
tangdabploeng|ใช้ถังดับเพลิงเป็นไหม|chái tǎng-dàb-ploeng bpen mái|Do you know how to use a fire extinguisher?
tangdabploeng|ทุกชั้นต้องมีถังดับเพลิง|túg chán dtông mee tǎng-dàb-ploeng|Every floor has to have a fire extinguisher.
glohngwongjohn|ขอดูกล้องวงจรปิดได้ไหมครับ|kǒh duu glôhng-wong-john-bpìd dâai mái khráb|Could I see the security camera footage?
glohngwongjohn|กล้องวงจรปิดตัวนี้เสียมานานแล้ว|glôhng-wong-john-bpìd dtua née sǐa maa naan láew|This security camera has been broken for ages.
bandainiifai|บันไดหนีไฟไปทางไหนครับ|ban-dai-něe-fai bpai taang nǎi khráb|Which way are the fire stairs?
bandainiifai|อย่าวางของไว้ตรงบันไดหนีไฟ|yàa waang kǒhng wái dtrong ban-dai-něe-fai|Don’t leave things on the fire stairs.
chan|ร้านอาหารอยู่ชั้นไหนครับ|ráan aa-hǎan yùu chán nǎi khráb|Which floor is the restaurant on?
chan|กดลิฟต์ผิดชั้น|gòd líb pìd chán|I pressed the wrong floor in the lift.
dtueg|ตึกนี้มีกี่ชั้น|dtùeg née mee gèe chán|How many floors does this building have?
dtueg|เจอกันหน้าตึกนะ|joe gan nâa dtùeg ná|See you in front of the building.
haamaijoe|หาไม่เจอเลย ช่วยหาหน่อย|hǎa-mâi-joe loei, chûay hǎa nòi|I can’t find it anywhere. Could you help me look?
haamaijoe|ถ้าหาไม่เจอ โทรมานะ|tâa hǎa-mâi-joe, toh maa ná|If you can’t find it, give me a call.
faag|ขอฝากกระเป๋าไว้ที่นี่ได้ไหมครับ|kǒh fàag grà-bpǎo wái têe-nêe dâai mái khráb|Could I leave my bag here?
faag|ฝากกุญแจไว้กับป้าแล้ว|fàag gun-jae wái gàb bpâa láew|I’ve left the key with Auntie.
`);
(MORE.gloss??=[]).push(`
pâa|ผ้า|cloth; clothes
láang|ล้าง|wash
pàan|ผ่าน|through; past
`);
// Two more sentences for each road-trip word, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
rodtuu|ไปรถตู้เร็วกว่ารถบัส|bpai ród-dtûu reo gwàa ród-bàd|It’s quicker by van than by bus.
rodtuu|รถตู้คันนี้ไปไหนครับ|ród-dtûu kan née bpai nǎi khráb|Where does this van go?
rodtua|รถทัวร์ถึงตอนเช้า|ród-tua tǔeng dtohn cháo|The coach arrives in the morning.
rodtua|ผมหลับบนรถทัวร์ตลอดทาง|phǒm làb bon ród-tua dtà-lòhd taang|I slept on the coach the whole way.
dtaaraangwelaa|ตารางเวลาเปลี่ยนแล้วครับ|dtaa-raang-way-laa bplìan láew khráb|The timetable has changed.
dtaaraangwelaa|ถ่ายรูปตารางเวลาไว้ก็ดี|tàai rûub dtaa-raang-way-laa wái gôh dee|It’s a good idea to take a photo of the timetable.
chohngkaaidtua|ช่องขายตั๋วปิดแล้ว|chôhng-kǎai-dtǔa bpìd láew|The ticket window has closed.
chohngkaaidtua|เจอกันหน้าช่องขายตั๋วนะ|joe gan nâa chôhng-kǎai-dtǔa ná|Meet me in front of the ticket window.
maanang|ม้านั่งตัวนี้เปียก|máa-nâng dtua née bpìag|This bench is wet.
maanang|มีแมวนอนอยู่บนม้านั่ง|mee maew nohn yùu bon máa-nâng|There’s a cat asleep on the bench.
grabpaobpee|กระเป๋าเป้ใบนี้หนักมาก|grà-bpǎo-bpây bai née nàg mâag|This backpack is very heavy.
grabpaobpee|น้ำอยู่ในกระเป๋าเป้|náam yùu nai grà-bpǎo-bpây|The water is in the backpack.
kohngfaag|แม่ชอบของฝากมาก|mâe chôhb kǒhng-fàag mâag|Mum loved the things I brought back.
kohngfaag|ไม่ต้องซื้อของฝากหรอก|mâi dtông súe kǒhng-fàag ròhg|You don’t have to bring anything back.
rohb|รอบสุดท้ายกี่โมงครับ|rôhb sùd-táai gèe mohng khráb|What time is the last one?
rohb|เราไปรอบเช้าดีกว่า|rao bpai rôhb cháo dee gwàa|We’d better take the morning one.
dtem|ที่จอดรถเต็มแล้ว|têe-jòhd-ród dtem láew|The car park is full.
dtem|กระเป๋าเต็มแล้ว ใส่ไม่ได้|grà-bpǎo dtem láew, sài mâi dâai|The bag is full. It won’t go in.
tiinang|ที่นั่งนี้ว่างไหมครับ|têe-nâng née wâang mái khráb|Is this seat free?
tiinang|ขอที่นั่งข้างหน้าครับ|kǒh têe-nâng kâang-nâa khráb|Could I have a seat at the front?
dtokrod|เมื่อวานผมตกรถ|mûea-waan phǒm dtòg-ród|I missed the bus yesterday.
dtokrod|ตื่นสายเลยตกรถ|dtùen sǎai loei dtòg-ród|I got up late, so I missed the bus.
dtohrod|ลงที่นี่แล้วต่อรถบัส|long têe-nêe láew dtòh-ród bàd|Get off here and change to a bus.
dtohrod|ผมไม่ชอบต่อรถ|phǒm mâi chôhb dtòh-ród|I don’t like having to change.
maorod|ใครเมารถนั่งข้างหน้าได้|krai mao-ród nâng kâang-nâa dâai|Anyone who gets carsick can sit in front.
maorod|กินยาแล้วไม่เมารถ|gin yaa láew mâi mao-ród|I took a pill, so I don’t feel carsick.
bpamnaamman|ข้างหน้ามีปั๊มน้ำมันไหม|kâang-nâa mee bpám-nám-man mái|Is there a petrol station up ahead?
bpamnaamman|ห้องน้ำที่ปั๊มน้ำมันสะอาดดี|hôhng-náam têe bpám-nám-man sà-àad dee|The toilets at the petrol station are nice and clean.
yaangalai|ยางอะไหล่อยู่ท้ายรถ|yaang-à-lài yùu táai ród|The spare tyre is in the back of the car.
yaangalai|รถคันนี้ไม่มียางอะไหล่|ród kan née mâi mee yaang-à-lài|This car has no spare tyre.
maeraeng|ใช้แม่แรงเป็นไหม|chái mâe-raeng bpen mái|Do you know how to use a jack?
maeraeng|แม่แรงอยู่ใต้ที่นั่ง|mâe-raeng yùu dtâi têe-nâng|The jack is under the seat.
krueangyon|เสียงเครื่องยนต์ดังมาก|sǐang krûeang-yon dang mâag|The engine is very loud.
krueangyon|ดับเครื่องยนต์ก่อนนะ|dàb krûeang-yon gòhn ná|Switch the engine off first.
bpaai|ป้ายนี้เขียนว่าอะไร|bpâai née kǐan wâa à-rai|What does this sign say?
bpaai|ผมอ่านป้ายไม่ออก|phǒm àan bpâai mâi òhg|I can’t read the sign.
taangyaeg|เลี้ยวขวาที่ทางแยก|líaw kwǎa têe taang-yâeg|Turn right at the junction.
taangyaeg|ทางแยกนี้รถเยอะ|taang-yâeg née ród yóe|There’s a lot of traffic at this junction.
saalaa|ฝนตก เข้าไปในศาลาก่อน|fǒn dtòg, kâo bpai nai sǎa-laa gòhn|It’s raining. Let’s get under the shelter first.
saalaa|มีคนรอรถอยู่ในศาลา|mee khon roh ród yùu nai sǎa-laa|There are people waiting for a bus in the shelter.
rodsia|มาช้าเพราะรถเสีย|maa cháa próh ród-sǐa|I’m late because my car broke down.
rodsia|รถเสียแบบนี้โทรหาช่างดีกว่า|ród-sǐa bàeb née toh hǎa châang dee gwàa|If it’s broken down like this, better ring a mechanic.
laag|ช่วยกันลากโต๊ะไปตรงนั้น|chûay gan lâag dtó bpai dtrong-nán|Help me drag the table over there.
laag|กระเป๋าใบใหญ่ต้องลาก|grà-bpǎo bai yài dtông lâag|A big bag has to be dragged.
longtaang|เราหลงทางหรือเปล่า|rao lǒng-taang rǔe bplào|Are we lost?
longtaang|มีแผนที่แล้วยังหลงทางอีก|mee pǎen-têe láew yang lǒng-taang ìig|You had a map and you still got lost.
dtrongbpai|ตรงไปแล้วเลี้ยวซ้าย|dtrong-bpai láew líaw sáai|Go straight on, then turn left.
dtrongbpai|ตรงไปเรื่อยๆ ครับ|dtrong-bpai rûeay-rûeay khráb|Just keep going straight.
dtrongkaam|บ้านเขาอยู่ตรงข้ามวัด|bâan káo yùu dtrong-kâam wád|Their house is opposite the temple.
dtrongkaam|ร้านตรงข้ามถูกกว่า|ráan dtrong-kâam tùug gwàa|The shop opposite is cheaper.
sanyaan|สัญญาณไม่ค่อยดีเลย|sǎn-yaan mâi kôi dee loei|The signal isn’t very good.
sanyaan|ขึ้นไปบนดอยแล้วไม่มีสัญญาณ|kûen bpai bon doi láew mâi mee sǎn-yaan|Once you’re up the mountain there’s no signal.
bple|เด็กหลับในเปล|dèg làb nai bplay|The child is asleep in the hammock.
bple|ผูกเปลไว้กับต้นไม้|pùug bplay wái gàb dtôn-mái|Tie the hammock to the tree.
mung|มุ้งหลังนี้ขาดแล้ว|múng lǎng née kàad láew|This mosquito net is torn.
mung|ยุงเข้ามาในมุ้ง|yung kâo maa nai múng|A mosquito has got inside the net.
pukao|ภูเขาลูกนี้สูงมาก|puu-kǎo lûug née sǔung mâag|This mountain is very high.
pukao|ชอบทะเลหรือภูเขา|chôhb tá-lay rǔe puu-kǎo|Do you prefer the sea or the mountains?
rabiang|ตากผ้าไว้ที่ระเบียง|dtàag pâa wái têe rá-biang|Hang the washing on the balcony.
rabiang|ห้องนี้มีระเบียงไหมครับ|hôhng née mee rá-biang mái khráb|Does this room have a balcony?
faichaai|ไฟฉายถ่านหมด|fai-chǎai tàan mòd|The torch’s batteries are flat.
faichaai|ไฟดับ หาไฟฉายหน่อย|fai dàb, hǎa fai-chǎai nòi|The power’s gone. Find a torch.
gohngfai|ดับกองไฟก่อนนอน|dàb gohng-fai gòhn nohn|Put out the campfire before you go to bed.
gohngfai|ร้องเพลงกันข้างกองไฟ|róhng-playng gan kâang gohng-fai|We sang together by the campfire.
dtonson|นอนใต้ต้นสนเย็นดี|nohn dtâi dtôn-sǒn yen dee|It’s nice and cool lying under a pine tree.
dtonson|ต้นสนต้นนี้สูงกว่าบ้าน|dtôn-sǒn dtôn née sǔung gwàa bâan|This pine tree is taller than the house.
naao|หนาวไหม เอาผ้าห่มอีกไหม|nǎao mái, ao pâa-hòm ìig mái|Are you cold? Do you want another blanket?
naao|กรุงเทพฯ ไม่ค่อยหนาว|grung-tâyb mâi kôi nǎao|Bangkok is rarely cold.
sueagannao|ใส่เสื้อกันหนาวด้วยนะ|sài sûea-gan-nǎao dûay ná|Put a jumper on too.
sueagannao|เสื้อกันหนาวตัวนี้เท่าไหร่|sûea-gan-nǎao dtua née tâo-rài|How much is this jumper?
chekin|เราเช็คอินแล้วครับ|rao chég-in láew khráb|We’ve checked in.
chekin|เช็คอินก่อน แล้วไปกินข้าว|chég-in gòhn, láew bpai gin kâaw|Let’s check in first, then go and eat.
wiw|ขอห้องวิวภูเขาครับ|kǒh hôhng wiw puu-kǎo khráb|A room with a mountain view, please.
wiw|วิวจากข้างบนสวยกว่า|wiw jàag kâang-bon sǔay gwàa|The view is better from up there.
duudaao|ในเมืองดูดาวไม่ได้|nai mueang duu-daao mâi dâai|You can’t see the stars in the city.
duudaao|เขาชอบดูดาวกับลูก|káo chôhb duu-daao gàb lûug|They like looking at the stars with their children.
laorueang|ยายเล่าเรื่องสนุกมาก|yaai lâo-rûeang sà-nùg mâag|Grandma tells wonderful stories.
laorueang|ใครจะเล่าเรื่องก่อน|krai jà lâo-rûeang gòhn|Who’s going to tell a story first?
malaengtohd|ลองแมลงทอดหรือยัง|lohng má-laeng-tôhd rǔe yang|Have you tried fried insects yet?
malaengtohd|แมลงทอดถุงนี้กรอบมาก|má-laeng-tôhd tǔng née gròhb mâag|This bag of fried insects is really crispy.
`);
(MORE.gloss??=[]).push(`
ród-bàd|รถบัส|bus
bàd|บัส|bus
dtâi|ใต้|under
dtrong-nán|ตรงนั้น|over there; that spot
pùug|ผูก|tie
dtôn-mái|ต้นไม้|tree
tàan|ถ่าน|battery; charcoal
gròhb|กรอบ|crispy
`);
// CONTENT ONLY. Two more sentences for each word in game/common2.js, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
c_dad|พ่ออยู่บ้านไหม|pôh yùu bâan mái|Is Dad at home?
c_dad|เย็นนี้ผมต้องไปรับพ่อที่สนามบิน|yen née phǒm dtông bpai ráb pôh têe sà-nǎam-bin|I have to pick my dad up from the airport this evening.
c_mum|แม่ผมไม่กินเผ็ดเลย|mâe phǒm mâi gin pèd loei|My mum doesn’t eat spicy food at all.
c_mum|แม่บอกว่าอย่ากลับดึก|mâe bòhg wâa yàa glàb dùeg|Mum says not to come home late.
c_ownchild|ลูกหลับหรือยัง|lûug làb rǔe yang|Is your little one asleep yet?
c_ownchild|ผมไปส่งลูกที่โรงเรียนทุกเช้า|phǒm bpai sòng lûug têe rohng-rian túg cháo|I take my child to school every morning.
c_kid|ร้านนี้มีเมนูเด็กไหมครับ|ráan née mee may-nuu dèg mái khráb|Does this place have a children’s menu?
c_kid|เด็กคนนี้พูดเก่งมาก|dèg khon née pûud gèng mâag|This child is quite a talker.
c_oldersib|พี่ผมอยู่ภูเก็ต|pêe phǒm yùu puu-gèd|My older brother lives in Phuket.
c_oldersib|ถามพี่คนนั้นดูสิ|tǎam pêe khon nán duu sì|Try asking the person over there.
c_youngersib|น้องผมยังเรียนอยู่|nóhng phǒm yang rian yùu|My younger brother is still studying.
c_youngersib|น้องชื่ออะไรครับ|nóhng chûe à-rai khráb|What’s your name?
c_family|ครอบครัวเขาใหญ่มาก|krôhb-krua káo yài mâag|They have a very big family.
c_family|ครอบครัวคุณอยู่ที่ไหนครับ|krôhb-krua khun yùu têe-nǎi khráb|Where does your family live?
c_partner|มีแฟนหรือยัง|mee faen rǔe yang|Are you seeing anyone?
c_partner|เขามากับแฟน|káo maa gàb faen|He came with his girlfriend.
c_husband|สามีฉันกลับดึกทุกวัน|sǎa-mee chǎn glàb dùeg túg-wan|My husband comes home late every day.
c_husband|เขามาเมืองไทยกับสามี|káo maa mueang tai gàb sǎa-mee|She came to Thailand with her husband.
c_wife|ภรรยาผมขับรถเก่งกว่าผม|pan-rá-yaa phǒm kàb-ród gèng gwàa phǒm|My wife is a better driver than me.
c_wife|ภรรยาสบายดีไหมครับ|pan-rá-yaa sà-baai-dee mái khráb|Is your wife well?
c_relative|เราเป็นญาติกัน|rao bpen yâad gan|We’re related.
c_relative|ปีใหม่ญาติๆ มากันเยอะมาก|bpee mài yâad-yâad maa gan yóe mâag|Lots of relatives come at New Year.
c_friend|ไปกับเพื่อนหรือไปคนเดียว|bpai gàb pûean rǔe bpai khon-diaw|Are you going with friends or on your own?
c_friend|เพื่อนที่ทำงานชวนไปวิ่ง|pûean têe-tam-ngaan chuan bpai wîng|A friend from work has asked me to go running.
c_marry|แต่งงานกันมากี่ปีแล้วครับ|dtàeng-ngaan gan maa gèe bpee láew khráb|How many years have you been married?
c_marry|เพื่อนผมจะแต่งงานเดือนหน้า|pûean phǒm jà dtàeng-ngaan duean nâa|My friend is getting married next month.
c_age|เขาอายุน้อยกว่าผม|káo aa-yú nói gwàa phǒm|He’s younger than me.
c_age|ไม่ควรถามอายุ|mâi kuan tǎam aa-yú|You shouldn’t ask people’s age.
c_growup|ลูกโตเร็วมาก|lûug dtoh reo mâag|Children grow up so fast.
c_growup|โตขึ้นอยากเป็นอะไร|dtoh kûen yàag bpen à-rai|What do you want to be when you grow up?
c_home|วันนี้ผมอยู่บ้านทั้งวัน|wan-née phǒm yùu bâan táng wan|I’m at home all day today.
c_home|บ้านหลังนี้สวยจัง|bâan lǎng née sǔay jang|This house is so pretty.
c_born|เกิดอะไรขึ้น|gòed à-rai kûen|What’s happened?
c_born|ลูกเกิดเดือนไหน|lûug gòed duean nǎi|Which month was your child born?
c_die|ปลาในตู้ตายไปสองตัว|bplaa nai dtûu dtaai bpai sǒng dtua|Two of the fish in the tank have died.
c_die|ถ้าไม่รดน้ำ มันจะตายนะ|tâa mâi ród-náam, man jà dtaai ná|It’ll die if you don’t water it.
c_lookafter|ดูแลตัวเองด้วยนะ|duu-lae dtua-ayng dûay ná|Take care of yourself.
c_lookafter|พยาบาลดูแลดีมากครับ|pá-yaa-baan duu-lae dee mâag khráb|The nurses looked after me very well.
c_person|มีกี่คนครับ|mee gèe khon khráb|How many people are there?
c_person|คนนั้นใคร|khon nán krai|Who’s that person?
c_teacher|ครูสอนสนุกมาก|kruu sǒhn sà-nùg mâag|The teacher makes lessons really fun.
c_teacher|วันนี้ครูไม่มา|wan-née kruu mâi maa|The teacher isn’t in today.
c_doctor|ไปหาหมอหรือยัง|bpai hǎa mǒh rǔe yang|Have you seen a doctor yet?
c_doctor|หมอฟันอยู่ชั้นสอง|mǒh fan yùu chán sǒng|The dentist is on the second floor.
c_repairer|เรียกช่างมาดูดีกว่า|rîag châang maa duu dee gwàa|We’d better get someone in to look at it.
c_repairer|ช่างบอกว่าต้องเปลี่ยนใหม่|châang bòhg wâa dtông bplìan mài|The repairman says it needs replacing.
c_police|ตำรวจอยู่หน้าซอย|dtam-rùad yùu nâa soi|There’s a policeman at the end of the street.
c_police|ผมไปแจ้งตำรวจแล้วครับ|phǒm bpai jâeng dtam-rùad láew khráb|I’ve already reported it to the police.
c_boss|ผมต้องถามหัวหน้าก่อน|phǒm dtông tǎam hǔa-nâa gòhn|I have to ask my boss first.
c_boss|วันนี้หัวหน้าไม่เข้าออฟฟิศ|wan-née hǔa-nâa mâi kâo óhf-fíd|The boss isn’t coming into the office today.
c_neighbour|เพื่อนบ้านช่วยรับพัสดุให้|pûean-bâan chûay ráb pád-sà-dù hâi|A neighbour took in the parcel for me.
c_neighbour|เสียงมาจากห้องเพื่อนบ้าน|sǐang maa jàag hôhng pûean-bâan|The noise is coming from next door.
c_westerner|ฝรั่งคนนั้นพูดไทยเก่ง|fà-ràng khon nán pûud tai gèng|That Westerner speaks good Thai.
c_westerner|เขาคิดว่าฝรั่งไม่กินเผ็ด|káo kíd-wâa fà-ràng mâi gin pèd|They think Westerners don’t eat spicy food.
c_monk|ที่นั่งนี้สำหรับพระครับ|têe-nâng née sǎm-ràb prá khráb|This seat is for monks.
c_monk|ห้องนี้มีหิ้งพระ|hôhng née mee hîng prá|There’s a Buddha shelf in this room.
c_heshe|เขาบอกว่าไม่ว่าง|káo bòhg wâa mâi wâang|She said she wasn’t free.
c_heshe|พวกเขามากันกี่คน|pûag káo maa gan gèe khon|How many of them are coming?
c_toe|เธอยิ้มสวยมาก|toe yím sǔay mâag|She has a lovely smile.
c_toe|ฉันคิดถึงเธอ|chǎn kíd-tǔeng toe|I miss you.
c_you|คุณว่างวันไหนครับ|khun wâang wan nǎi khráb|Which day are you free?
c_you|อันนี้ของคุณใช่ไหมครับ|an-née kǒhng khun châi mái khráb|Is this yours?
c_we|เราเคยเจอกันไหม|rao koei joe gan mái|Have we met before?
c_we|เรานั่งข้างนอกดีกว่า|rao nâng kâang-nôhg dee gwàa|We’d better sit outside.
c_ichan|ฉันทำเองได้|chǎn tam ayng dâai|I can do it myself.
c_ichan|เพื่อนฉันมาแล้ว|pûean chǎn maa láew|My friend’s here.
c_oneself|เขาชอบพูดกับตัวเอง|káo chôhb pûud gàb dtua-ayng|He likes talking to himself.
c_oneself|รู้จักตัวเองดีแค่ไหน|rúu-jàg dtua-ayng dee kâe-nǎi|How well do you know yourself?
c_woman|ผู้หญิงคนนั้นเป็นใคร|pûu-yǐng khon nán bpen krai|Who’s that woman?
c_woman|ร้านนี้ขายเสื้อผู้หญิง|ráan née kǎai sûea pûu-yǐng|This shop sells women’s clothes.
c_man|ผู้ชายที่ใส่เสื้อแดงคือพี่ผม|pûu-chaai têe sài sûea daeng kue pêe phǒm|The man in the red shirt is my brother.
c_man|ร้านนี้ตัดผมผู้ชายอย่างเดียว|ráan née dtàd-phǒm pûu-chaai yàang diaw|This place only does men’s haircuts.
c_member|สมัครสมาชิกฟรีครับ|sà-màg sà-maa-chíg free khráb|It’s free to join.
c_member|สมาชิกลดสิบเปอร์เซ็นต์|sà-maa-chíg lód sìb bpoe-sen|Members get ten per cent off.
c_room|มีห้องว่างไหมครับ|mee hôhng-wâang mái khráb|Do you have any rooms free?
c_room|ห้องผมอยู่ชั้นแปด|hôhng phǒm yùu chán bpàed|My flat is on the eighth floor.
c_shop|ร้านเปิดกี่โมงครับ|ráan bpòed gèe mohng khráb|What time does the shop open?
c_shop|แถวนี้มีร้านอาหารไหม|tǎew-née mee ráan-aa-hǎan mái|Are there any places to eat round here?
c_road|ข้ามถนนตรงนี้ได้ไหม|kâam tà-nǒn dtrong-née dâai mái|Can we cross the road here?
c_road|ถนนเส้นนี้รถติดทุกเย็น|tà-nǒn sên née ród-dtìd túg yen|This road is jammed every evening.
c_town|เข้าเมืองไปทางไหนครับ|kâo mueang bpai taang nǎi khráb|Which way is it into town?
c_town|เมืองนี้อาหารอร่อย|mueang née aa-hǎan à-ròi|The food in this town is good.
c_village|เขาซื้อบ้านในหมู่บ้านนี้|káo súe bâan nai mùu-bâan née|They’ve bought a house on this estate.
c_village|หน้าหมู่บ้านมีเซเว่น|nâa mùu-bâan mee say-wên|There’s a 7-Eleven at the front of the estate.
c_templewat|วัดนี้เข้าฟรีไหมครับ|wád née kâo free mái khráb|Is it free to go into this temple?
c_templewat|เข้าวัดต้องถอดรองเท้า|kâo wád dtông tòhd rohng-táao|You have to take your shoes off in a temple.
c_school|โรงเรียนเปิดเดือนไหน|rohng-rian bpòed duean nǎi|Which month does school start?
c_school|วันนี้เด็กไม่ไปโรงเรียน|wan-née dèg mâi bpai rohng-rian|The children aren’t at school today.
c_bank|ผมต้องไปธนาคารก่อน|phǒm dtông bpai tá-naa-kaan gòhn|I have to go to the bank first.
c_bank|วันนี้ธนาคารปิดครับ|wan-née tá-naa-kaan bpìd khráb|The bank is closed today.
c_hotel|เจอกันที่โรงแรมนะ|joe gan têe rohng-raem ná|I’ll see you at the hotel.
c_hotel|โรงแรมนี้มีอาหารเช้าไหมครับ|rohng-raem née mee aa-hǎan cháo mái khráb|Does this hotel do breakfast?
c_mall|ห้างปิดสามทุ่มครับ|hâang bpìd sǎam tûm khráb|The shopping centre closes at nine in the evening.
c_mall|ร้านนี้มีในห้างด้วย|ráan née mee nai hâang dûay|This shop has a branch in the shopping centre too.
c_bridge|บนสะพานรถติดมาก|bon sà-paan ród-dtìd mâag|The traffic on the bridge is terrible.
c_bridge|ร้านอยู่ใต้สะพาน|ráan yùu dtâi sà-paan|The shop is under the bridge.
c_sea|ทะเลที่นี่น้ำใสมาก|tá-lay têe-nêe náam sǎi mâag|The sea here is really clear.
c_sea|ผมชอบภูเขามากกว่าทะเล|phǒm chôhb puu-kǎo mâag gwàa tá-lay|I like the mountains more than the sea.
c_upcountry|ผมชอบอยู่ต่างจังหวัดมากกว่า|phǒm chôhb yùu dtàang-jang-wàd mâag gwàa|I’d rather live outside Bangkok.
c_upcountry|ช่วงวันหยุดคนไปต่างจังหวัดกันหมด|chûang wan-yùd khon bpai dtàang-jang-wàd gan mòd|Everyone leaves Bangkok for the holidays.
c_abroad|คุณไปต่างประเทศบ่อยไหม|khun bpai dtàang-bprà-tâyd bòi mái|Do you go abroad often?
c_abroad|ส่งไปต่างประเทศเท่าไหร่ครับ|sòng bpai dtàang-bprà-tâyd tâo-rài khráb|How much is it to send this abroad?
c_country|เคยไปมากี่ประเทศแล้ว|koei bpai maa gèe bprà-tâyd láew|How many countries have you been to?
c_country|ประเทศนี้ร้อนทั้งปี|bprà-tâyd née róhn táng bpee|This country is hot all year round.
c_thai|คุณชอบอาหารไทยไหม|khun chôhb aa-hǎan tai mái|Do you like Thai food?
c_thai|เขาเป็นคนไทยหรือเปล่า|káo bpen khon tai rǔe bplào|Is he Thai?
c_window|ขอที่นั่งติดหน้าต่างครับ|kǒh têe-nâng dtìd nâa-dtàang khráb|Could I have a window seat?
c_window|เปิดหน้าต่างแล้วยุงเข้า|bpòed nâa-dtàang láew yung kâo|Mosquitoes get in when the window’s open.
c_rubbish|ทิ้งขยะที่ไหนครับ|tíng kà-yà têe-nǎi khráb|Where do I put the rubbish?
c_rubbish|ขยะเต็มถังแล้ว|kà-yà dtem tǎng láew|The bin is full.
c_rent|เช่ารถวันละเท่าไหร่ครับ|châo ród wan lá tâo-rài khráb|How much a day is it to hire a car?
c_rent|ห้องนี้เช่าหรือซื้อ|hôhng née châo rǔe súe|Do you rent this flat, or did you buy it?
c_move|เขาย้ายไปอยู่หัวหิน|káo yáai bpai yùu hǔa-hǐn|They’ve moved to Hua Hin.
c_move|ย้ายไปนั่งตรงโน้นได้ไหมครับ|yáai bpai nâng dtrong nóhn dâai mái khráb|Could we move and sit over there?
c_inside|มีใครอยู่ในห้องไหม|mee krai yùu nai hôhng mái|Is there anyone in the room?
c_inside|ในซอยนี้มีร้านกาแฟไหม|nai soi née mee ráan-gaa-fae mái|Is there a coffee shop in this street?
c_ontop|อย่านั่งบนพื้นเลย|yàa nâng bon púen loei|Don’t sit on the floor.
c_ontop|วางไว้บนเตียงก็ได้|waang wái bon dtiang gôh-dâai|You can put it on the bed.
c_under|รองเท้าอยู่ใต้เก้าอี้|rohng-táao yùu dtâi gâo-êe|The shoes are under the chair.
c_under|จอดรถใต้ตึกได้ไหมครับ|jòhd ród dtâi dtùeg dâai mái khráb|Can I park under the building?
c_beside|ข้างบ้านมีหมาสามตัว|kâang bâan mee mǎa sǎam dtua|There are three dogs next door.
c_beside|ร้านยาอยู่ข้างธนาคาร|ráan yaa yùu kâang tá-naa-kaan|The chemist’s is next to the bank.
c_behind|ผมปวดหลังมาก|phǒm bpùad lǎng mâag|My back really hurts.
c_behind|โทรมาหลังหกโมงนะ|toh maa lǎng hòg mohng ná|Ring me after six.
c_facefront|ล้างหน้าก่อนนอน|láang nâa gòhn nohn|Wash your face before bed.
c_facefront|อาทิตย์หน้าว่างไหมครับ|aa-tíd nâa wâang mái khráb|Are you free next week?
c_inthere|รอข้างในดีกว่า ข้างนอกร้อน|roh kâang-nai dee gwàa, kâang-nôhg róhn|Better wait inside. It’s hot out here.
c_inthere|ข้างในกล่องว่างเปล่า|kâang-nai glòhng wâang bplào|There’s nothing inside the box.
c_outside|วางรองเท้าไว้ข้างนอกนะ|waang rohng-táao wái kâang-nôhg ná|Leave your shoes outside.
c_outside|วันนี้กินข้าวข้างนอกไหม|wan-née gin kâaw kâang-nôhg mái|Shall we eat out today?
c_between|ระหว่างทางแวะซื้อน้ำหน่อย|rá-wàang taang wáe súe náam nòi|Let’s stop for some water on the way.
c_between|เลือกไม่ถูก ระหว่างสองอันนี้|lûeag mâi tùug, rá-wàang sǒng an née|I can’t choose between these two.
c_from|เขาเพิ่งกลับจากทะเล|káo pôeng glàb jàag tá-lay|They’ve just got back from the seaside.
c_from|เดินจากสถานีห้านาที|doen jàag sà-tǎa-nee hâa naa-tee|It’s five minutes’ walk from the station.
c_exactly|รูปนี้แขวนไม่ตรง|rûub née kwǎen mâi dtrong|This picture isn’t hanging straight.
c_exactly|รถไฟมาตรงเวลาไหม|ród-fai maa dtrong way-laa mái|Is the train on time?
c_here|เจ็บตรงนี้ครับ|jèb dtrong-née khráb|It hurts here.
c_here|เซ็นตรงนี้เลยครับ|sen dtrong-née loei khráb|Sign just here, please.
c_aroundhere|คุณอยู่แถวไหน|khun yùu tǎew nǎi|Which part of town do you live in?
c_aroundhere|เข้าแถวตรงนี้ครับ|kâo tǎew dtrong-née khráb|Queue here, please.
c_left|บันไดอยู่ทางซ้ายมือ|ban-dai yùu taang sáai mue|The stairs are on the left.
c_left|เจ็บขาซ้าย|jèb kǎa sáai|My left leg hurts.
c_right|ห้องน้ำอยู่ทางขวา|hôhng-náam yùu taang kwǎa|The toilets are on the right.
c_right|ผมถนัดมือขวา|phǒm tà-nàd mue kwǎa|I’m right-handed.
c_way|ทางนี้ใกล้กว่า|taang née glâi gwàa|It’s shorter this way.
c_way|รถเยอะ ไปอีกทางดีกว่า|ród yóe, bpai ìig taang dee gwàa|There’s a lot of traffic. Let’s go another way.
c_corner|วางไว้มุมห้องก็ได้|waang wái mum hôhng gôh-dâai|You can put it in the corner of the room.
c_corner|ร้านอยู่มุมถนน|ráan yùu mum tà-nǒn|The shop is on the corner of the road.
c_allover|เขาไปมาทั่วประเทศแล้ว|káo bpai maa tûa bprà-tâyd láew|He’s been all over the country.
c_allover|ร้านนี้มีสาขาทั่วเมือง|ráan née mee sǎa-kǎa tûa mueang|This shop has branches all over the city.
c_walk|ผมเดินมาจากบ้าน|phǒm doen maa jàag bâan|I walked here from home.
c_walk|เดินช้าๆ หน่อย ผมตามไม่ทัน|doen cháa-cháa nòi, phǒm dtaam mâi tan|Walk a bit slower. I can’t keep up.
c_run|อย่าวิ่งบนบันได|yàa wîng bon ban-dai|Don’t run on the stairs.
c_run|ผมวิ่งไม่ไหวแล้ว|phǒm wîng mâi wǎi láew|I can’t run any more.
c_enter|เข้าทางไหนครับ|kâo taang nǎi khráb|Which way is the entrance?
c_enter|เข้าห้องไม่ได้ ลืมกุญแจ|kâo hôhng mâi dâai, luem gun-jae|I can’t get into my flat. I forgot my key.
c_goout|เขาออกไปเมื่อกี้|káo òhg bpai mûea-gêe|She went out a moment ago.
c_goout|ผมออกจากบ้านเจ็ดโมง|phǒm òhg jàag bâan jèd mohng|I leave home at seven.
c_goup|ขึ้นลิฟต์ไปชั้นห้านะ|kûen líb bpai chán hâa ná|Take the lift up to the fifth floor.
c_goup|ราคาขึ้นอีกแล้ว|raa-kaa kûen ìig láew|The price has gone up again.
c_godown|เดี๋ยวลงไปรับข้างล่าง|dǐaw long bpai ráb kâang-lâang|I’ll come down and get you.
c_godown|ผมลงตรงนี้ครับ|phǒm long dtrong-née khráb|I’m getting off here.
c_goback|เขากลับไปแล้ว|káo glàb bpai láew|She’s gone home.
c_goback|จะกลับมาเมื่อไหร่|jà glàb maa mûea-rài|When will you be back?
c_follow|ขับตามรถคันนั้นไป|kàb dtaam ród kan nán bpai|Drive after that car.
c_follow|เดินไปก่อน เดี๋ยวผมตามไป|doen bpai gòhn, dǐaw phǒm dtaam bpai|You go on ahead. I’ll catch up.
c_turnface|ผมเรียกแล้ว แต่เขาไม่หัน|phǒm rîag láew, dtàe káo mâi hǎn|I called, but he didn’t turn round.
c_turnface|หันพัดลมมาทางนี้ได้ไหม|hǎn pád-lom maa taang née dâai mái|Could you turn the fan this way?
c_drive|เขาขับรถเร็วไป|káo kàb-ród reo bpai|He drives too fast.
c_drive|วันนี้ผมไม่ได้ขับรถมา|wan-née phǒm mâi dâai kàb-ród maa|I didn’t come by car today.
c_sit|นั่งแท็กซี่ไปเร็วกว่า|nâng tág-sêe bpai reo gwàa|It’s quicker by taxi.
c_sit|นั่งรอสักครู่นะครับ|nâng roh sàg-krûu ná khráb|Please take a seat and wait a moment.
c_stand|ยืนรอตรงนี้ก่อนนะ|yuen roh dtrong-née gòhn ná|Stand and wait here for now.
c_stand|ใครยืนอยู่หน้าประตู|krai yuen yùu nâa bprà-dtuu|Who’s that standing at the door?
c_fall|ระวังตกน้ำ|rá-wang dtòg náam|Mind you don’t fall in.
c_fall|ระวังตกบันได|rá-wang dtòg ban-dai|Mind you don’t fall down the stairs.
c_travel|เดินทางปลอดภัยนะครับ|doen-taang bplòhd-pai ná khráb|Have a safe journey.
c_travel|ช่วงปีใหม่คนเดินทางเยอะ|chûang bpee mài khon doen-taang yóe|Lots of people travel around New Year.
c_gooutfun|เขาไปเที่ยวทะเลกับเพื่อน|káo bpai tîaw tá-lay gàb pûean|She’s gone to the seaside with friends.
c_gooutfun|มาเที่ยวหรือมาทำงานครับ|maa tîaw rǔe maa tam-ngaan khráb|Are you here on holiday or for work?
c_car|รถคันนี้ของใครครับ|ród kan née kǒhng krai khráb|Whose car is this?
c_car|วันนี้รถเยอะ|wan-née ród yóe|There’s a lot of traffic today.
c_train|รถไฟมาช้าครึ่งชั่วโมง|ród-fai maa cháa krûeng chûa-mohng|The train is half an hour late.
c_train|เด็กๆ ชอบนั่งรถไฟ|dèg-dèg chôhb nâng ród-fai|The kids love going by train.
c_plane|ผมไม่ค่อยชอบนั่งเครื่องบิน|phǒm mâi kôi chôhb nâng krûeang-bin|I don’t much like flying.
c_plane|ตั๋วเครื่องบินแพงมาก|dtǔa krûeang-bin paeng mâag|Plane tickets are really expensive.
c_crash|เมื่อกี้เดินชนโต๊ะ|mûea-gêe doen chon dtó|I just walked into the table.
c_crash|ขอโทษครับที่เดินชน|kǒh-tôhd khráb têe doen chon|Sorry I bumped into you.
c_fast|มาเร็วจัง|maa reo jang|You’re early.
c_fast|เร็วๆ หน่อย เดี๋ยวตกรถ|reo-reo nòi, dǐaw dtòg-ród|Hurry up or we’ll miss the bus.
c_slow|วันนี้เน็ตช้ามาก|wan-née néd cháa mâag|The internet’s very slow today.
c_slow|ขอโทษครับที่มาช้า|kǒh-tôhd khráb têe maa cháa|Sorry I’m late.
c_sendoff|เดี๋ยวผมไปส่งที่บ้าน|dǐaw phǒm bpai sòng têe bâan|I’ll take you home.
c_sendoff|ส่งรูปมาให้ดูหน่อย|sòng rûub maa hâi duu nòi|Send me the photo so I can see it.
c_receive|เย็นนี้ใครไปรับลูก|yen née krai bpai ráb lûug|Who’s picking the kids up this evening?
c_receive|รับของที่ชั้นล่างได้เลย|ráb kǒhng têe chán lâang dâai-loei|You can collect it downstairs.
c_hold|ถุงนี้หนัก ถือไหวไหม|tǔng née nàg, tǔe wǎi mái|This bag’s heavy. Can you manage?
c_hold|เขาถือร่มมาด้วย|káo tǔe rôm maa dûay|She’s brought an umbrella.
c_catch|จับราวไว้นะ|jàb raao wái ná|Hold on to the rail.
c_catch|แมวจับนกได้|maew jàb nóg dâai|The cat caught a bird.
c_lift|ยกเก้าอี้มาตรงนี้|yóg gâo-êe maa dtrong-née|Bring that chair over here.
c_lift|ผมยกไม่ไหว|phǒm yóg mâi wǎi|I can’t lift it.
c_putdown|วางตรงไหนดี|waang dtrong nǎi dee|Where shall I put it?
c_putdown|อย่าวางแก้วใกล้คอม|yàa waang gâew glâi kom|Don’t put your glass near the computer.
c_putin|ใส่เสื้อหนาๆ หน่อย ข้างนอกหนาว|sài sûea nǎa-nǎa nòi, kâang-nôhg nǎao|Wear something thick. It’s cold out.
c_putin|ใส่ถุงไหมคะ|sài tǔng mái khá|Would you like a bag?
c_keep|เก็บโต๊ะให้หน่อยครับ|gèb dtó hâi nòi khráb|Could you clear the table, please?
c_keep|เก็บของเสร็จหรือยัง|gèb kǒhng sèd rǔe yang|Have you finished packing?
c_throwaway|ข้าวบูดแล้ว ทิ้งเถอะ|kâaw bùud láew. tíng tòe|The rice has gone off. Throw it out.
c_throwaway|ขวดนี้ทิ้งถังไหนครับ|kùad née tíng tǎng nǎi khráb|Which bin does this bottle go in?
c_pull|ดึงแรงๆ เลย|dueng raeng-raeng loei|Pull it hard.
c_pull|อย่าดึงหางแมว|yàa dueng hǎang maew|Don’t pull the cat’s tail.
c_press|กดตรงไหนครับ|gòd dtrong nǎi khráb|Where do I press?
c_press|กดปุ่มนี้แล้วรอสักครู่|gòd bpùm née láew roh sàg-krûu|Press this button and wait a moment.
c_cut|ต้องตัดต้นไม้แล้ว|dtông dtàd dtôn-mái láew|The trees need cutting back.
c_cut|เขาโดนตัดน้ำ|káo dohn dtàd náam|They’ve had their water cut off.
c_use|ใช้บัตรได้ไหมครับ|chái bàd dâai mái khráb|Can I use a card?
c_use|ขอใช้ห้องน้ำหน่อยครับ|kǒh chái hôhng-náam nòi khráb|May I use your toilet?
c_change|เปลี่ยนเสื้อก่อนนะ|bplìan sûea gòhn ná|Let me change my shirt first.
c_change|เขาเปลี่ยนงานบ่อย|káo bplìan ngaan bòi|He changes jobs a lot.
c_arrange|เขาจัดดอกไม้สวยมาก|káo jàd dòhg-mái sǔay mâag|She arranges flowers beautifully.
c_arrange|ใครจัดงานนี้|krai jàd ngaan née|Who organised this party?
c_lookfor|หากุญแจไม่เจอ|hǎa gun-jae mâi joe|I can’t find my keys.
c_lookfor|ผมกำลังหาห้องเช่า|phǒm gam-lang hǎa hôhng châo|I’m looking for a flat to rent.
c_topup|เติมเต็มถังเลยครับ|dtoem dtem tǎng loei khráb|Fill it right up, please.
c_topup|ถ้าจืดก็เติมน้ำปลา|tâa jùed gôh dtoem nám-bplaa|If it’s bland, add some fish sauce.
c_share|แบ่งให้เพื่อนบ้าง|bàeng hâi pûean bâang|Give your friend some.
c_share|แบ่งเป็นสี่ชิ้น|bàeng bpen sèe chín|Cut it into four pieces.
c_letgo|ปล่อยเขาไปเถอะ|bplòi káo bpai tòe|Just let him be.
c_letgo|อย่าปล่อยหมาออกไปนะ|yàa bplòi mǎa òhg bpai ná|Don’t let the dog out.
c_separate|ขอน้ำแข็งแยกได้ไหมครับ|kǒh nám-kǎeng yâeg dâai mái khráb|Could I have the ice separately?
c_separate|ผ้าขาวซักแยกนะ|pâa kǎaw ság yâeg ná|Wash the whites separately.
c_comeoff|สายชาร์จหลุดอีกแล้ว|sǎai-cháad lùd ìig láew|The charger’s come out again.
c_comeoff|ระวังรองเท้าหลุดนะ|rá-wang rohng-táao lùd ná|Watch your shoe. It’s coming off.
c_speak|เขาพูดได้สามภาษา|káo pûud dâai sǎam paa-sǎa|She speaks three languages.
c_speak|พูดไทยได้นิดหน่อยครับ|pûud tai dâai níd-nòi khráb|I speak a little Thai.
c_chat|เขาคุยเก่งมาก|káo kui gèng mâag|He’s very chatty.
c_chat|คุยโทรศัพท์อยู่ เดี๋ยวมา|kui toh-rá-sàb yùu, dǐaw maa|I’m on the phone. Back in a moment.
c_tell|ถ้าจะมาบอกก่อนนะ|tâa jà maa bòhg gòhn ná|Let me know before you come.
c_tell|ใครบอก|krai bòhg|Who told you that?
c_ask|ลองถามพนักงานดู|lohng tǎam pá-nág-ngaan duu|Try asking the staff.
c_ask|เขาถามว่าคุณมาจากไหน|káo tǎam wâa khun maa jàag nǎi|He asked where you’re from.
c_answer|ถามแล้ว แต่เขาไม่ตอบ|tǎam láew, dtàe káo mâi dtòhb|I asked, but he didn’t answer.
c_answer|ตอบไม่ถูกเลย|dtòhb mâi tùug loei|I don’t know what to say to that.
c_recount|เขาเล่าเรื่องสนุกมาก|káo lâo-rûeang sà-nùg mâag|She tells a great story.
c_recount|เดี๋ยวเล่าให้ฟังทีหลัง|dǐaw lâo hâi fang tee-lǎng|I’ll tell you about it later.
c_call|เรียกรถให้หน่อยได้ไหม|rîag ród hâi nòi dâai mái|Could you get me a car?
c_call|เรียกผมว่าแดงก็ได้|rîag phǒm wâa daeng gôh-dâai|You can call me Daeng.
c_explain|ครูอธิบายเข้าใจง่าย|kruu à-tí-baai kâo-jai ngâai|The teacher explains things clearly.
c_explain|ผมอธิบายไม่ถูก|phǒm à-tí-baai mâi tùug|I don’t know how to explain it.
c_consult|ปรึกษาหมอก่อนดีกว่า|bprùeg-sǎa mǒh gòhn dee gwàa|Better ask a doctor first.
c_consult|เขาปรึกษาแม่ทุกเรื่อง|káo bprùeg-sǎa mâe túg rûeang|She asks her mum’s advice about everything.
c_warn|หมอเตือนว่าอย่ากินเค็ม|mǒh dtuean wâa yàa gin kem|The doctor warned me off salty food.
c_warn|เตือนแล้ว แต่เขาไม่ฟัง|dtuean láew, dtàe káo mâi fang|I warned him, but he wouldn’t listen.
c_translate|ช่วยแปลให้หน่อยได้ไหม|chûay bplae hâi nòi dâai mái|Could you translate this for me?
c_translate|แปลเป็นไทยว่ายังไง|bplae bpen tai wâa yang-ngai|How do you say that in Thai?
c_argue|อย่าทะเลาะกันเลย|yàa tá-lóh gan loei|Don’t argue, you two.
c_argue|เด็กๆ ทะเลาะกันอีกแล้ว|dèg-dèg tá-lóh gan ìig láew|The kids are fighting again.
c_lie|เขาไม่เคยโกหกผม|káo mâi koei goh-hòg phǒm|She’s never lied to me.
c_lie|รู้ได้ยังไงว่าเขาโกหก|rúu dâai yang-ngai wâa káo goh-hòg|How do you know he’s lying?
c_askfor|ขอเวลาอีกสิบนาทีครับ|kǒh way-laa ìig sìb naa-tee khráb|Could you give me ten more minutes?
c_askfor|เขาขอเงินแม่บ่อย|káo kǒh ngoen mâe bòi|He’s always asking his mum for money.
c_sorry|ขอโทษครับ ห้องน้ำอยู่ไหน|kǒh-tôhd khráb. hôhng-náam yùu nǎi|Excuse me, where’s the toilet?
c_sorry|เขาขอโทษแล้ว|káo kǒh-tôhd láew|He’s said sorry.
c_laugh|เขาหัวเราะเสียงดังมาก|káo hǔa-róh sǐang-dang mâag|She has a very loud laugh.
c_laugh|อย่าหัวเราะผมสิ|yàa hǔa-róh phǒm sì|Hey, don’t laugh at me.
c_cry|ดูหนังเรื่องนี้แล้วร้องไห้|duu nǎng rûeang née láew róhng-hâi|This film made me cry.
c_cry|ร้องไห้ทำไม|róhng-hâi tam-mai|Why are you crying?
c_sound|ไม่ค่อยได้ยินเสียงเลยครับ|mâi kôi dâai-yin sǐang loei khráb|I can hardly hear you.
c_sound|เสียงเขาเพราะมาก|sǐang káo próh mâag|She has a lovely voice.
c_language|คุณพูดได้กี่ภาษา|khun pûud dâai gèe paa-sǎa|How many languages can you speak?
c_language|เขาเรียนภาษาญี่ปุ่นอยู่|káo rian paa-sǎa yêe-bpùn yùu|He’s learning Japanese.
c_wordkam|ผมจำคำนี้ไม่ได้|phǒm jam kam née mâi dâai|I can’t remember this word.
c_wordkam|เรียนวันละห้าคำพอ|rian wan lá hâa kam poh|Five words a day is enough.
c_question|ขอคิดก่อน คำถามยากมาก|kǒh kíd gòhn, kam-tǎam yâag mâag|Let me think. That’s a hard question.
c_question|เขามีคำถามเยอะ|káo mee kam-tǎam yóe|She’s got lots of questions.
c_news|มีข่าวดีจะบอก|mee kàaw dee jà bòhg|I’ve got some good news to tell you.
c_news|พ่อดูข่าวทุกเช้า|pôh duu kàaw túg cháo|Dad watches the news every morning.
c_matter|เรื่องนี้อย่าบอกใครนะ|rûeang née yàa bòhg krai ná|Don’t tell anyone about this.
c_matter|หนังเรื่องนี้สนุกมาก|nǎng rûeang née sà-nùg mâag|This film’s really good.
c_name|ผมจำชื่อเขาไม่ได้|phǒm jam chûe káo mâi dâai|I can’t remember her name.
c_name|ร้านนั้นชื่ออะไรนะ|ráan nán chûe à-rai ná|What’s that place called again?
c_talkback|เขาเถียงเก่ง|káo tǐang gèng|He always has an answer.
c_talkback|เถียงกันเรื่องเงินอีกแล้ว|tǐang gan rûeang ngoen ìig láew|They’re arguing about money again.
c_job|หางานใหม่อยู่ครับ|hǎa ngaan mài yùu khráb|I’m looking for a new job.
c_job|งานเริ่มกี่โมง|ngaan rôem gèe mohng|What time does the event start?
c_towork|คุณทำงานอะไรครับ|khun tam-ngaan à-rai khráb|What do you do for a living?
c_towork|วันนี้ผมทำงานที่บ้าน|wan-née phǒm tam-ngaan têe bâan|I’m working from home today.
c_phone|ลืมโทรศัพท์ไว้ในรถ|luem toh-rá-sàb wái nai ród|I left my phone in the car.
c_phone|โทรศัพท์ใครดัง|toh-rá-sàb krai dang|Whose phone is ringing?
c_phonenumber|เบอร์นี้ไม่มีคนรับ|boe née mâi mee khon ráb|No one’s answering this number.
c_phonenumber|เปลี่ยนเบอร์หรือเปล่า|bplìan boe rǔe bplào|Have you changed your number?
c_takephoto|ที่นี่ถ่ายรูปได้ไหม|têe-nêe tàai-rûub dâai mái|Can I take photos here?
c_takephoto|เขาชอบถ่ายรูปอาหาร|káo chôhb tàai-rûub aa-hǎan|She loves taking pictures of her food.
c_picture|ในรูปคือใคร|nai rûub kue krai|Who’s that in the picture?
c_picture|เขาวาดรูปสวยมาก|káo wâad rûub sǔay mâag|She draws beautifully.
`);
// CONTENT ONLY. Two more sentences for each word in game/common2.js, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
c_company|เขาทำบริษัทญี่ปุ่น|káo tam boh-rí-sàd yêe-bpùn|He works for a Japanese company.
c_company|บริษัทนี้ใหญ่มาก|boh-rí-sàd née yài mâag|This is a very big company.
c_salary|เงินเดือนไม่ค่อยพอใช้|ngoen-duean mâi kôi poh chái|My salary hardly lasts the month.
c_salary|งานดี แต่เงินเดือนน้อย|ngaan dee, dtàe ngoen-duean nói|It’s a good job, but the pay is low.
c_dayoff|เขาลาป่วยวันนี้|káo laa bpùay wan-née|She’s off sick today.
c_dayoff|ปีนี้ลาไปกี่วันแล้ว|bpee née laa bpai gèe wan láew|How many days’ leave have you taken this year?
c_reserve|ผมจองไว้แล้วครับ|phǒm johng wái láew khráb|I’ve got a booking.
c_reserve|จองห้องออนไลน์ถูกกว่า|johng hôhng ohn-lai tùug gwàa|It’s cheaper to book a room online.
c_machine|เปิดเครื่องยังไง|bpòed krûeang yang-ngai|How do you turn it on?
c_machine|เครื่องนี้ราคาเท่าไหร่ครับ|krûeang née raa-kaa tâo-rài khráb|How much is this one?
c_errand|ไปทำธุระแป๊บเดียว|bpai tam tú-rá bpáeb diaw|I’m just nipping out on an errand.
c_errand|มีธุระอะไรหรือเปล่าครับ|mee tú-rá à-rai rǔe bplào khráb|Was there something you needed?
c_quit|เลิกบ่นได้แล้ว|lôeg bòn dâai láew|That’s enough moaning.
c_quit|เลิกกับแฟนแล้วเหรอ|lôeg gàb faen láew rǒe|Have you two broken up?
c_begin|เริ่มเรียนไทยเมื่อไหร่|rôem rian tai mûea-rài|When did you start learning Thai?
c_begin|เริ่มหิวแล้ว|rôem hǐu láew|I’m starting to get hungry.
c_end|อ่านจบหรือยัง|àan jòb rǔe yang|Have you finished reading it?
c_end|จบจากที่ไหนครับ|jòb jàag têe-nǎi khráb|Where did you study?
c_getready|ต้องเตรียมอะไรไปบ้าง|dtông dtriam à-rai bpai bâang|What do I need to bring?
c_getready|แม่เตรียมอาหารไว้ให้แล้ว|mâe dtriam aa-hǎan wái hâi láew|Mum’s got the food ready for us.
c_wrapup|สรุปว่าเจอกันหกโมงนะ|sà-rùb wâa joe gan hòg mohng ná|So we’re meeting at six, then.
c_wrapup|ช่วยสรุปให้หน่อยครับ|chûay sà-rùb hâi nòi khráb|Could you sum it up for me?
c_practise|ฝึกบ่อยๆ เดี๋ยวก็เก่ง|fùeg bòi-bòi, dǐaw gôh gèng|Practise a lot and you’ll soon be good.
c_practise|เขาฝึกว่ายน้ำอยู่|káo fùeg wâai-náam yùu|She’s practising her swimming.
c_responsible|เขามีความรับผิดชอบมาก|káo mee kwaam-ráb-pìd-chôhb mâag|She’s very responsible.
c_responsible|ผมรับผิดชอบเองครับ|phǒm ráb-pìd-chôhb ayng khráb|I’ll take responsibility.
c_study|วันนี้มีเรียนถึงสี่โมง|wan-née mee rian tǔeng sèe mohng|I’ve got classes till four today.
c_study|เรียนมาหกเดือนแล้วครับ|rian maa hòg duean láew khráb|I’ve been learning for six months.
c_teach|เขาสอนภาษาอังกฤษ|káo sǒhn paa-sǎa ang-grìd|He teaches English.
c_teach|ใครสอนคุณทำกับข้าว|krai sǒhn khun tam gàb-kâaw|Who taught you to cook?
c_read|ผมอ่านเมนูไม่ออก|phǒm àan may-nuu mâi òhg|I can’t read the menu.
c_read|เขาอ่านหนังสือก่อนนอน|káo àan nǎng-sǔe gòhn nohn|She reads before going to sleep.
c_write|เขียนให้ดูหน่อยได้ไหม|kǐan hâi duu nòi dâai mái|Could you write it down for me?
c_write|ผมเขียนไทยไม่เป็น|phǒm kǐan tai mâi bpen|I can’t write Thai.
c_listen|เขาชอบฟังเพลงในรถ|káo chôhb fang playng nai ród|He likes listening to music in the car.
c_listen|ฟังออก แต่พูดไม่ได้|fang òhg, dtàe pûud mâi dâai|I can follow it, but I can’t speak it.
c_book|ผมซื้อหนังสือมาสองเล่ม|phǒm súe nǎng-sǔe maa sǒng lêm|I bought two books.
c_book|เขาอ่านหนังสือเยอะ|káo àan nǎng-sǔe yóe|She reads a lot.
c_exam|สอบเป็นยังไงบ้าง|sòhb bpen yang-ngai bâang|How did the exam go?
c_exam|เขาสอบไม่ผ่าน|káo sòhb mâi pàan|He failed the exam.
c_knowfact|รู้ไหมว่าร้านปิดกี่โมง|rúu mái wâa ráan bpìd gèe mohng|Do you know what time the shop closes?
c_knowfact|เขารู้เรื่องนี้แล้ว|káo rúu rûeang née láew|She already knows about this.
c_knowperson|ผมไม่ค่อยรู้จักใครที่นี่|phǒm mâi kôi rúu-jàg krai têe-nêe|I hardly know anyone here.
c_knowperson|รู้จักร้านนี้ได้ยังไง|rúu-jàg ráan née dâai yang-ngai|How did you hear about this place?
c_knowpolite|ทราบแล้วครับ ขอบคุณครับ|sâab láew khráb. kòhb-khun khráb|I understand, thank you.
c_knowpolite|ทราบไหมครับว่าเขาอยู่ที่ไหน|sâab mái khráb wâa káo yùu têe-nǎi|Do you happen to know where he is?
c_notice|ผมไม่ทันสังเกตเลย|phǒm mâi tan sǎng-gàyd loei|I didn’t notice at all.
c_notice|สังเกตดีๆ มันไม่เหมือนกัน|sǎng-gàyd dee-dee, man mâi mǔean-gan|Look closely. They’re not the same.
c_knowledge|ผมไม่มีความรู้เรื่องนี้เลย|phǒm mâi mee kwaam-rúu rûeang née loei|I know nothing about this.
c_knowledge|ได้ความรู้เยอะเลย ขอบคุณครับ|dâai kwaam-rúu yóe loei, kòhb-khun khráb|I learned a lot. Thank you.
c_easy|ง่ายกว่าที่คิด|ngâai gwàa têe kíd|It’s easier than I thought.
c_easy|ร้านนี้หาง่ายไหมครับ|ráan née hǎa ngâai mái khráb|Is the shop easy to find?
c_difficult|แถวนี้หาที่จอดรถยาก|tǎew-née hǎa têe-jòhd-ród yâag|It’s hard to find parking round here.
c_difficult|ไม่ยากอย่างที่คิด|mâi yâag yàang têe kíd|It’s not as hard as you’d think.
c_wrong|ผมเข้าใจผิดเอง|phǒm kâo-jai-pìd ayng|I misunderstood. My mistake.
c_wrong|ผมสั่งผิดครับ ขอเปลี่ยนได้ไหม|phǒm sàng pìd khráb. kǒh bplìan dâai mái|I ordered the wrong one. Could I change it?
c_true|เรื่องนี้จริงหรือเปล่า|rûeang née jing rǔe bplào|Is this true?
c_true|ผมพูดจริงนะ|phǒm pûud jing ná|I’m serious.
c_look|คืนนี้ดูอะไรดี|kuen-née duu à-rai dee|What shall we watch tonight?
c_look|ดูแผนที่ก่อนดีกว่า|duu pǎen-têe gòhn dee gwàa|Better look at the map first.
c_see|ผมไม่เห็นอะไรเลย|phǒm mâi hěn à-rai loei|I can’t see a thing.
c_see|เห็นเขาเมื่อเช้า|hěn káo mûea-cháo|I saw him this morning.
c_lookat|เขามองผมทำไม|káo mohng phǒm tam-mai|Why is he looking at me?
c_lookat|มองไม่ค่อยเห็นครับ|mohng mâi kôi hěn khráb|I can’t see very well.
c_language_way|วิธีใช้เขียนอยู่ข้างกล่อง|wí-tee chái kǐan yùu kâang glòhng|The instructions are on the side of the box.
c_language_way|ลองวิธีอื่นดู|lohng wí-tee ùen duu|Try another way.
c_day|ผมอยู่ที่นี่อีกสามวัน|phǒm yùu têe-nêe ìig sǎam wan|I’m here for three more days.
c_day|วันนั้นคุณไม่อยู่|wan nán khun mâi yùu|You weren’t there that day.
c_month|จ่ายทุกสิ้นเดือนครับ|jàai túg sîn duean khráb|You pay at the end of every month.
c_month|เดือนหน้าผมไม่อยู่|duean nâa phǒm mâi yùu|I’m away next month.
c_week|เขาไปสองอาทิตย์|káo bpai sǒng aa-tíd|She’s gone for two weeks.
c_week|เจอกันอาทิตย์หน้า|joe gan aa-tíd nâa|See you next week.
c_hour|นวดหนึ่งชั่วโมงเท่าไหร่ครับ|nûad nùeng chûa-mohng tâo-rài khráb|How much is an hour’s massage?
c_hour|อีกชั่วโมงเดียวก็ถึง|ìig chûa-mohng diaw gôh tǔeng|We’ll be there in just an hour.
c_minute|เดินกี่นาทีครับ|doen gèe naa-tee khráb|How many minutes is it on foot?
c_minute|มาช้าไปนาทีเดียว|maa cháa bpai naa-tee diaw|I was just one minute late.
c_today|วันนี้ร้อนมาก|wan-née róhn mâag|It’s very hot today.
c_today|วันนี้พอแค่นี้ก่อน|wan-née poh kâe-née gòhn|Let’s leave it there for today.
c_tomorrow|เจอกันพรุ่งนี้เช้า|joe gan prûng-née cháo|See you tomorrow morning.
c_tomorrow|ค่อยทำพรุ่งนี้ก็ได้|kôi tam prûng-née gôh-dâai|You can do it tomorrow.
c_yesterday|เมื่อวานผมไม่สบาย|mûea-waan phǒm mâi sà-baai|I wasn’t well yesterday.
c_yesterday|ซื้อมาเมื่อวานนี้เอง|súe maa mûea-waan née ayng|I only bought it yesterday.
c_morning|เขาตื่นแต่เช้า|káo dtùen dtàe cháo|She gets up early.
c_morning|เช้าๆ อากาศดี|cháo-cháo aa-gàad dee|The air’s nice first thing in the morning.
c_afternoon|เจอกันบ่ายสอง|joe gan bàai sǒng|See you at two in the afternoon.
c_afternoon|ตอนบ่ายร้อนมาก|dtohn bàai róhn mâag|It’s very hot in the afternoons.
c_coolevening|ขอน้ำเย็นแก้วหนึ่งครับ|kǒh náam yen gâew nùeng khráb|A glass of cold water, please.
c_coolevening|กลับถึงบ้านตอนเย็น|glàb tǔeng bâan dtohn-yen|I get home in the evening.
c_noon|เจอกันตอนเที่ยงนะ|joe gan dtohn tîang ná|See you at noon.
c_noon|เที่ยงแล้วเหรอ|tîang láew rǒe|Is it noon already?
c_night|เมื่อคืนฝนตกหนัก|mûea-kuen fǒn dtòg nàg|It rained heavily last night.
c_night|เดี๋ยวคืนให้พรุ่งนี้|dǐaw kuen hâi prûng-née|I’ll give it back tomorrow.
c_latenight|ดึกแล้ว กลับบ้านกันเถอะ|dùeg láew. glàb bâan gan tòe|It’s late. Let’s go home.
c_latenight|อย่าโทรมาดึกๆ|yàa toh maa dùeg-dùeg|Don’t ring late at night.
c_holiday|พรุ่งนี้เป็นวันหยุดครับ|prûng-née bpen wan-yùd khráb|Tomorrow’s a holiday.
c_holiday|วันหยุดคนเยอะ ไปวันอื่นดีกว่า|wan-yùd khon yóe, bpai wan ùen dee gwàa|It’s crowded on holidays. Let’s go another day.
c_time|ถึงเวลานอนแล้ว|tǔeng way-laa nohn láew|It’s bedtime.
c_time|ไม่มีเวลากินข้าวเลย|mâi mee way-laa gin kâaw loei|I haven’t had time to eat.
c_occasion|กินยาวันละสามครั้ง|gin yaa wan lá sǎam kráng|Take the medicine three times a day.
c_occasion|ครั้งนี้ผมจ่ายเอง|kráng née phǒm jàai ayng|I’ll pay this time.
c_period|ช่วงเช้าผมไม่ว่าง|chûang cháo phǒm mâi wâang|I’m busy in the mornings.
c_period|ช่วงฝนตกรถติดมาก|chûang fǒn dtòg ród-dtìd mâag|The traffic’s awful when it rains.
c_since|เปิดตั้งแต่กี่โมงครับ|bpòed dtâng-dtàe gèe mohng khráb|What time are you open from?
c_since|เขารอตั้งแต่เช้า|káo roh dtâng-dtàe cháo|He’s been waiting since this morning.
c_within|ส่งถึงภายในสามวัน|sòng tǔeng paai-nai sǎam wan|It’ll be delivered within three days.
c_within|กินให้หมดภายในสองวัน|gin hâi mòd paai-nai sǒng wan|Eat it within two days.
c_atonce|ถึงแล้วโทรมาทันทีนะ|tǔeng láew toh maa tan-tee ná|Ring me the minute you arrive.
c_atonce|เขาตอบทันทีเลย|káo dtòhb tan-tee loei|He answered straight away.
c_always|ผมพกร่มเสมอ|phǒm póg rôm sà-mǒe|I always carry an umbrella.
c_always|เขายิ้มอยู่เสมอ|káo yím yùu sà-mǒe|He’s always smiling.
c_fromnowon|ลงสถานีต่อไปครับ|long sà-tǎa-nee dtòh-bpai khráb|I’m getting off at the next station.
c_fromnowon|ต่อไปจะไม่ลืมแล้ว|dtòh-bpai jà mâi luem láew|I won’t forget from now on.
c_last|ชิ้นสุดท้ายใครเอา|chín sùd-táai krai ao|Who wants the last piece?
c_last|วันนี้วันสุดท้ายแล้ว|wan-née wan sùd-táai láew|Today’s the last day.
c_firstone|วันแรกตื่นเต้นมาก|wan râeg dtùen-dtên mâag|I was very nervous on the first day.
c_firstone|ตอนแรกผมไม่ชอบ|dtohn râeg phǒm mâi chôhb|I didn’t like it at first.
c_lastweek|เจอกันปีที่แล้ว|joe gan bpee têe-láew|We met last year.
c_lastweek|เดือนที่แล้วค่าไฟแพงมาก|duean têe-láew kâa-fai paeng mâag|Last month’s electricity bill was huge.
c_usedto|เมื่อก่อนตรงนี้เป็นตลาด|mûea-gòhn dtrong-née bpen dtà-làad|This used to be a market.
c_usedto|เมื่อก่อนเขาไม่กินผัก|mûea-gòhn káo mâi gin pàg|She didn’t use to eat vegetables.
c_until|กินจนอิ่ม|gin jon ìm|I ate until I was full.
c_until|เหนื่อยจนเดินไม่ไหว|nùeay jon doen mâi wǎi|I’m so tired I can’t walk.
c_eat|ผมกินได้ทุกอย่างครับ|phǒm gin dâai túg yàang khráb|I can eat anything.
c_eat|กินน้ำเยอะๆ นะ|gin náam yóe-yóe ná|Drink plenty of water.
c_food|อาหารที่นี่ไม่แพง|aa-hǎan têe-nêe mâi paeng|The food here isn’t expensive.
c_food|แพ้อาหารอะไรไหมคะ|páe aa-hǎan à-rai mái khá|Do you have any food allergies?
c_drink|เขาไม่ดื่มกาแฟ|káo mâi dùem gaa-fae|She doesn’t drink coffee.
c_drink|น้ำนี้ดื่มได้ไหมครับ|náam née dùem dâai mái khráb|Is this water safe to drink?
c_hungry|ผมหิวข้าวมาก|phǒm hǐu kâaw mâag|I’m starving.
c_hungry|หิวน้ำจัง|hǐu náam jang|I’m so thirsty.
c_sweet|มะม่วงลูกนี้หวานมาก|má-mûang lûug née wǎan mâag|This mango is really sweet.
c_sweet|ผมไม่ชอบของหวาน|phǒm mâi chôhb kǒhng-wǎan|I don’t like sweet things.
c_snack|ซื้อขนมมาฝาก|súe kà-nǒm maa fàag|I’ve brought you a little something to eat.
c_snack|อย่ากินขนมก่อนข้าว|yàa gin kà-nǒm gòhn kâaw|Don’t eat sweets before your meal.
c_fruit|ซื้อผลไม้ที่ตลาดถูกกว่า|súe pǒn-lá-mái têe dtà-làad tùug gwàa|Fruit’s cheaper at the market.
c_fruit|กินผลไม้ทุกวันดีนะ|gin pǒn-lá-mái túg-wan dee ná|It’s good to eat fruit every day.
c_meat|ผมไม่กินเนื้อสัตว์|phǒm mâi gin núea sàd|I don’t eat meat.
c_meat|เนื้อนุ่มมาก|núea nûm mâag|The beef’s really tender.
c_meal|กินวันละสองมื้อ|gin wan lá sǒng múe|I eat two meals a day.
c_meal|มื้อเช้ากินที่ไหน|múe cháo gin têe-nǎi|Where do you have breakfast?
c_hot|วันนี้ร้อนกว่าเมื่อวาน|wan-née róhn gwàa mûea-waan|It’s hotter today than yesterday.
c_hot|กินตอนร้อนๆ อร่อยกว่า|gin dtohn róhn-róhn, à-ròi gwàa|It’s nicer while it’s hot.
c_warm|น้ำยังอุ่นอยู่|náam yang ùn yùu|The water’s still warm.
c_warm|ในผ้าห่มอุ่นดี|nai pâa-hòm ùn dee|It’s nice and warm under the blanket.
c_fragrant|ดอกไม้นี้หอมมาก|dòhg-mái née hǒhm mâag|This flower smells wonderful.
c_fragrant|ซักผ้าแล้วหอมดี|ság-pâa láew hǒhm dee|The clothes smell nice now they’re washed.
c_hard|ข้าวแข็ง หุงใหม่เถอะ|kâaw kǎeng, hǔng mài tòe|The rice is hard. Let’s cook it again.
c_hard|ขนมปังแข็งหมดแล้ว|kà-nǒm-bpang kǎeng mòd láew|The bread’s gone hard.
c_salty|ผมไม่ค่อยกินเค็ม|phǒm mâi kôi gin kem|I don’t eat much salty food.
c_salty|เค็มไหม เติมน้ำได้นะ|kem mái, dtoem náam dâai ná|Is it salty? You can add water.
c_head|ระวังหัวนะ|rá-wang hǔa ná|Mind your head.
c_head|อย่าจับหัวเขา|yàa jàb hǔa káo|Don’t touch his head.
c_hand|มือเย็นจัง|mue yen jang|Your hands are cold.
c_hand|จับมือกันไว้นะ|jàb mue gan wái ná|Hold hands, you two.
c_arm|แขนเสื้อยาวไป|kǎen sûea yaao bpai|The sleeves are too long.
c_arm|เจ็บแขนซ้ายครับ|jèb kǎen sáai khráb|My left arm hurts.
c_leg|ขาผมยังเจ็บอยู่|kǎa phǒm yang jèb yùu|My leg still hurts.
c_leg|โต๊ะนี้ขาหัก|dtó née kǎa hàg|This table has a broken leg.
c_foot|ล้างเท้าก่อนเข้าบ้าน|láang táao gòhn kâo bâan|Wash your feet before coming in.
c_foot|เขาเจ็บเท้า เดินไม่ไหว|káo jèb táao, doen mâi wǎi|Her foot hurts. She can’t walk.
c_ear|หูไม่ค่อยได้ยิน|hǔu mâi kôi dâai-yin|I’m a bit hard of hearing.
c_ear|เสียงดังจนปวดหู|sǐang-dang jon bpùad hǔu|It’s so loud it hurts my ears.
c_neck|คอแห้ง ขอน้ำหน่อย|koh hâeng, kǒh náam nòi|My throat’s dry. Could I have some water?
c_neck|นอนผิดท่า คอเคล็ดเลย|nohn pìd tâa, koh kléd loei|I slept badly and now I’ve got a stiff neck.
c_belly|เขาท้องห้าเดือนแล้ว|káo tóhng hâa duean láew|She’s five months pregnant.
c_belly|ที่นั่งนี้สำหรับคนท้อง|têe-nâng née sǎm-ràb khon tóhng|This seat is for pregnant women.
c_tooth|ผมปวดฟันมาก|phǒm bpùad fan mâag|I’ve got terrible toothache.
c_tooth|ไปหาหมอฟันพรุ่งนี้|bpai hǎa mǒh fan prûng-née|I’m going to the dentist tomorrow.
c_blood|พรุ่งนี้ต้องไปตรวจเลือด|prûng-née dtông bpai dtrùad lûead|I have to have a blood test tomorrow.
c_blood|เขากลัวเลือด|káo glua lûead|He’s scared of blood.
c_wound|อย่าให้แผลโดนน้ำ|yàa hâi plǎe dohn náam|Don’t get the cut wet.
c_wound|แผลนี้เจ็บไหม|plǎe née jèb mái|Does this cut hurt?
c_ache|นั่งนานๆ ปวดหลัง|nâng naan-naan, bpùad lǎng|Sitting for ages makes my back ache.
c_ache|ยังปวดอยู่ไหม|yang bpùad yùu mái|Does it still ache?
c_ill|ลูกป่วยบ่อย|lûug bpùay bòi|My child is often ill.
c_ill|ป่วยก็พักเถอะ|bpùay gôh pág tòe|If you’re ill, get some rest.
c_medicine|ยานี้กินก่อนอาหารไหมครับ|yaa née gin gòhn aa-hǎan mái khráb|Do I take this before meals?
c_medicine|ยาตัวนี้ทำให้ง่วง|yaa dtua née tam-hâi ngûang|This medicine makes you drowsy.
c_weight|ผมอยากลดน้ำหนัก|phǒm yàag lód nám-nàg|I want to lose weight.
c_weight|กระเป๋าน้ำหนักเกินครับ|grà-bpǎo nám-nàg goen khráb|Your bag is overweight.
c_sleep|ผมไปนอนก่อนนะ|phǒm bpai nohn gòhn ná|I’m off to bed.
c_sleep|นอนพักสักหน่อยเถอะ|nohn pág sàg nòi tòe|Have a lie-down for a while.
c_fallasleep|เมื่อคืนหลับสบายไหม|mûea-kuen làb sà-baai mái|Did you sleep well last night?
c_fallasleep|อย่าเสียงดัง เด็กหลับอยู่|yàa sǐang-dang, dèg làb yùu|Keep it down. The baby’s asleep.
c_well|เก้าอี้ตัวนี้นั่งสบาย|gâo-êe dtua née nâng sà-baai|This chair’s comfortable.
c_well|วันนี้ผมไม่ค่อยสบาย|wan-née phǒm mâi kôi sà-baai|I’m not feeling very well today.
c_strong|ลมแรงมาก|lom raeng mâag|The wind’s very strong.
c_strong|วันนี้ไม่มีแรงเลย|wan-née mâi mee raeng loei|I’ve got no energy today.
c_love|เขารักแมวมาก|káo rág maew mâag|She loves her cat.
c_love|รักนะ|rág ná|Love you.
c_hate|เขาเกลียดงานนี้มาก|káo glìad ngaan née mâag|He hates this job.
c_hate|ไม่ได้เกลียด แค่ไม่ชอบ|mâi dâai glìad, kâe mâi chôhb|I don’t hate it. I just don’t like it.
c_angry|อย่าโกรธนะ|yàa gròhd ná|Don’t be cross.
c_angry|เขาโกรธที่ผมมาสาย|káo gròhd têe phǒm maa sǎai|She was angry that I was late.
c_sad|ฟังเพลงนี้แล้วเศร้า|fang playng née láew sâo|This song makes me sad.
c_sad|ดูเขาเศร้าๆ นะ|duu káo sâo-sâo ná|He seems a bit down.
c_upset|เขาเสียใจมากที่สอบไม่ผ่าน|káo sǐa-jai mâag têe sòhb mâi pàan|She was very upset at failing the exam.
c_upset|อย่าเสียใจไปเลย|yàa sǐa-jai bpai loei|Don’t be upset.
c_startled|เสียงดังจนแมวตกใจ|sǐang-dang jon maew dtòg-jai|The noise frightened the cat.
c_startled|ไม่ต้องตกใจ ไม่มีอะไร|mâi dtông dtòg-jai, mâi mee à-rai|Don’t panic. It’s nothing.
c_excited|พูดไทยทีไรตื่นเต้นทุกที|pûud tai tee-rai dtùen-dtên túg tee|I get nervous every time I speak Thai.
c_excited|พรุ่งนี้จะไปเที่ยว ตื่นเต้นไหม|prûng-née jà bpai tîaw, dtùen-dtên mái|Are you excited about tomorrow’s trip?
c_worry|ผมกังวลเรื่องงาน|phǒm gang-won rûeang ngaan|I’m worried about work.
c_worry|เขากังวลเรื่องเงินมาก|káo gang-won rûeang ngoen mâag|He’s very worried about money.
c_concerned|ไม่ต้องเป็นห่วง ผมดูแลตัวเองได้|mâi dtông bpen-hùang, phǒm duu-lae dtua-ayng dâai|Don’t worry about me. I can look after myself.
c_concerned|ถึงแล้วโทรมาด้วย เป็นห่วง|tǔeng láew toh maa dûay, bpen-hùang|Ring when you get there. I’ll be worrying.
c_lonely|แมวเหงา ไม่มีใครเล่นด้วย|maew ngǎo, mâi mee krai lên dûay|The cat’s lonely. Nobody’s playing with it.
c_lonely|วันหยุดผมเหงามาก|wan-yùd phǒm ngǎo mâag|I get very lonely on my days off.
c_shy|ผมอายเวลาพูดไทย|phǒm aai way-laa pûud tai|I’m shy about speaking Thai.
c_shy|ร้องเพลงผิด อายมาก|róhng-playng pìd, aai mâag|I got the song wrong. It was so embarrassing.
c_confused|แผนที่นี้ดูแล้วงง|pǎen-têe née duu láew ngong|This map’s confusing.
c_confused|อย่าเพิ่งงงนะ|yàa pôeng ngong ná|Don’t get lost yet.
c_irritable|รถติดจนหงุดหงิด|ród-dtìd jon ngùd-ngìd|The traffic put me in a bad mood.
c_irritable|วันนี้หงุดหงิดอะไร|wan-née ngùd-ngìd à-rai|What’s put you in a mood today?
c_annoyed|ยุงเยอะ น่ารำคาญ|yung yóe, nâa ram-kaan|There are so many mosquitoes. It’s annoying.
c_annoyed|ถามบ่อยๆ เขารำคาญนะ|tǎam bòi-bòi, káo ram-kaan ná|If you keep asking, he’ll get annoyed.
c_uncomfortable|อยู่กับเขาแล้วอึดอัด|yùu gàb káo láew ùed-àd|I feel awkward around him.
c_uncomfortable|กางเกงคับ อึดอัดมาก|gaang-gayng káb, ùed-àd mâag|These trousers are tight and really uncomfortable.
c_surprised|ผมไม่แปลกใจเลย|phǒm mâi bplàeg-jai loei|I’m not surprised at all.
c_surprised|เขาแปลกใจที่ผมพูดไทยได้|káo bplàeg-jai têe phǒm pûud tai dâai|He was surprised I could speak Thai.
c_pity|น่าสงสารจัง|nâa sǒng-sǎan jang|Poor thing.
c_pity|สงสารช่าง ร้อนขนาดนี้|sǒng-sǎan châang, róhn kà-nàad-née|I feel for the repairman in this heat.
c_miss|ไม่เจอกันนาน คิดถึงนะ|mâi joe gan naan, kíd-tǔeng ná|It’s been ages. I’ve missed you.
c_miss|ผมคิดถึงกับข้าวแม่|phǒm kíd-tǔeng gàb-kâaw mâe|I miss Mum’s cooking.
c_confident|มั่นใจหน่อย คุณทำได้|mân-jai nòi, khun tam dâai|Be confident. You can do it.
c_confident|ใส่ชุดนี้แล้วมั่นใจขึ้น|sài chúd née láew mân-jai kûen|I feel more confident in this outfit.
c_atease|เอาที่สบายใจเลย|ao têe sà-baai-jai loei|Whatever makes you happy.
c_atease|จ่ายหนี้หมดแล้ว สบายใจจัง|jàai nêe mòd láew. sà-baai-jai jang|The debts are all paid. What a weight off my mind.
c_fun|เรียนไทยสนุกดี|rian tai sà-nùg dee|Learning Thai’s good fun.
c_fun|ไปเที่ยวให้สนุกนะ|bpai tîaw hâi sà-nùg ná|Have a great trip.
c_jealous|ผมอิจฉาคนที่นอนหลับง่าย|phǒm ìd-chǎa khon têe nohn làb ngâai|I envy people who fall asleep easily.
c_jealous|เขาอิจฉาที่คุณได้ไปทะเล|káo ìd-chǎa têe khun dâai bpai tá-lay|She’s jealous you got to go to the seaside.
c_mood|อย่าเพิ่งถาม เขาอารมณ์ไม่ดี|yàa pôeng tǎam, káo aa-rom mâi dee|Don’t ask yet. He’s in a bad mood.
c_mood|ผมไม่มีอารมณ์จะทำงานเลย|phǒm mâi mee aa-rom jà tam-ngaan loei|I’m not in the mood for work at all.
c_satisfied|ผมถูกใจร้านนี้มาก|phǒm tùug-jai ráan née mâag|This place is just my kind of thing.
c_satisfied|ยังไม่เจออันที่ถูกใจ|yang mâi joe an têe tùug-jai|I haven’t found one I really like yet.
c_heart|เปลี่ยนใจแล้วครับ|bplìan jai láew khráb|I’ve changed my mind.
c_heart|คุณอยู่ในใจผมเสมอ|khun yùu nai jai phǒm sà-mǒe|You’re always in my heart.
c_smile|เขายิ้มให้ผมทุกเช้า|káo yím hâi phǒm túg cháo|She smiles at me every morning.
c_smile|ยิ้มอะไรอยู่คนเดียว|yím à-rai yùu khon-diaw|What are you smiling to yourself about?
c_kind|ขอบคุณครับ ใจดีจัง|kòhb-khun khráb. jai-dee jang|Thank you. That’s so kind.
c_kind|หาหมอใจดีให้หน่อย|hǎa mǒh jai-dee hâi nòi|Could you find me a nice, kind doctor?
c_fierce|ครูคนนี้ดุมาก|kruu khon née dù mâag|This teacher’s very strict.
c_fierce|ผมโดนแม่ดุ|phǒm dohn mâe dù|Mum told me off.
c_hardworking|วันนี้ขยันจัง|wan-née kà-yǎn jang|You’re keen today.
c_hardworking|ขยันเรียนหน่อยนะ|kà-yǎn rian nòi ná|Study hard, won’t you?
c_lazy|ผมขี้เกียจออกกำลังกาย|phǒm kêe-gìad òhg-gam-lang-gaai|I’m too lazy to exercise.
c_lazy|แมวผมขี้เกียจมาก|maew phǒm kêe-gìad mâag|My cat’s very lazy.
c_intelligent|หมาตัวนี้ฉลาด|mǎa dtua née chà-làad|This is a clever dog.
c_intelligent|ซื้อตอนลดราคา ฉลาดดี|súe dtohn lód raa-kaa, chà-làad dee|Buying it in the sale was smart.
c_funny|หนังเรื่องนี้ไม่ตลกเลย|nǎng rûeang née mâi dtà-lòg loei|This film isn’t funny at all.
c_funny|เล่าเรื่องตลกให้ฟังหน่อย|lâo-rûeang dtà-lòg hâi fang nòi|Tell me a funny story.
c_polite|คำนี้สุภาพไหมครับ|kam née sù-pâab mái khráb|Is this word polite?
c_polite|แต่งตัวสุภาพหน่อยนะ วันนี้ไปวัด|dtàeng dtua sù-pâab nòi ná. wan-née bpai wád|Dress respectably. We’re going to a temple today.
c_cute|ลูกคุณน่ารักมาก|lûug khun nâa-rág mâag|Your little one’s adorable.
c_cute|พนักงานที่นี่น่ารักทุกคน|pá-nág-ngaan têe-nêe nâa-rág túg khon|The staff here are all lovely.
c_pretty|วิวตรงนี้สวยมาก|wiw dtrong-née sǔay mâag|The view from here is beautiful.
c_pretty|กระเป๋าใบนี้สวยแต่แพง|grà-bpǎo bai née sǔay dtàe paeng|This bag’s pretty, but it’s expensive.
c_character|ผมติดนิสัยนอนดึก|phǒm dtìd ní-sǎi nohn dùeg|I’ve got into the habit of going to bed late.
c_character|เราสองคนนิสัยไม่เหมือนกัน|rao sǒng khon ní-sǎi mâi mǔean-gan|The two of us are very different people.
c_looks|พี่น้องหน้าตาเหมือนกันมาก|pêe-nóhng nâa-dtaa mǔean-gan mâag|The brothers look very alike.
c_looks|อาหารจานนี้หน้าตาน่ากิน|aa-hǎan jaan née nâa-dtaa nâa gin|This dish looks tasty.
c_tall|ตึกนั้นสูงมาก|dtùeg nán sǔung mâag|That building’s very tall.
c_tall|ค่าไฟเดือนนี้สูงจัง|kâa-fai duean née sǔung jang|This month’s electricity bill is really high.
c_fat|แมวตัวนี้อ้วนมาก|maew dtua née ûan mâag|This cat’s very fat.
c_fat|กลัวอ้วน เลยไม่กินข้าวเย็น|glua ûan, loei mâi gin kâaw-yen|I’m scared of getting fat, so I skip dinner.
c_thin|ผอมไปแล้ว กินเยอะๆ|pǒhm bpai láew. gin yóe-yóe|You’re too thin. Eat up.
c_thin|หมาตัวนี้ผอมมาก น่าสงสาร|mǎa dtua née pǒhm mâag, nâa sǒng-sǎan|This dog’s so thin, poor thing.
c_old_age|ผมแก่กว่าเขาสองปี|phǒm gàe gwàa káo sǒng bpee|I’m two years older than him.
c_old_age|แก่แล้วลืมง่าย|gàe láew luem ngâai|You forget things when you get old.
c_rich|เพื่อนผมรวยมาก|pûean phǒm ruay mâag|My friend’s very rich.
c_rich|ไม่ต้องรวยก็มีความสุขได้|mâi dtông ruay gôh mee kwaam-sùg dâai|You don’t have to be rich to be happy.
c_crazy|เขาบ้าฟุตบอลมาก|káo bâa fúd-bon mâag|He’s football mad.
c_crazy|ราคานี้บ้าไปแล้ว|raa-kaa née bâa bpai láew|That price is crazy.
c_close|เพื่อนสนิทผมอยู่เชียงใหม่|pûean sà-nìd phǒm yùu chiang-mài|My best friend lives in Chiang Mai.
c_close|ยังไม่ค่อยสนิทกัน|yang mâi kôi sà-nìd gan|We don’t know each other that well yet.
c_big|ห้องใหญ่ดี|hôhng yài dee|It’s a nice big room.
c_big|เสื้อตัวนี้ใหญ่ไปหน่อย|sûea dtua née yài bpai nòi|This shirt’s a bit big.
c_small|ห้องเล็กแต่น่าอยู่|hôhng lég dtàe nâa yùu|It’s a small flat, but it’s a nice one to live in.
c_small|ตัวหนังสือเล็กมาก อ่านไม่ออก|dtua nǎng-sǔe lég mâag, àan mâi òhg|The writing’s so small I can’t read it.
c_long_length|คิวยาวมาก ไปร้านอื่นดีกว่า|kiw yaao mâag, bpai ráan ùen dee gwàa|The queue’s really long. Let’s go somewhere else.
c_long_length|เล็บยาวแล้ว ต้องตัด|léb yaao láew. dtông dtàd|My nails are long. They need cutting.
c_heavy|โต๊ะตัวนี้หนักมาก|dtó dtua née nàg mâag|This table’s very heavy.
c_heavy|เช้านี้ฝนตกหนัก|cháo née fǒn dtòg nàg|It rained heavily this morning.
c_new|ลองใหม่อีกที|lohng mài ìig tee|Try again.
c_new|เขาเพิ่งซื้อรถใหม่|káo pôeng súe ród mài|She’s just bought a new car.
c_old_thing|ตึกนี้เก่ามาก|dtùeg née gào mâag|This building’s very old.
c_old_thing|เสื้อเก่าไม่ใส่แล้ว ให้เขาไปเถอะ|sûea gào mâi sài láew. hâi káo bpai tòe|Give away the old clothes you don’t wear.
c_clean|แก้วนี้ไม่สะอาดครับ|gâew née mâi sà-àad khráb|This glass isn’t clean.
c_clean|ร้านเล็กๆ แต่สะอาด|ráan lég-lég, dtàe sà-àad|It’s a little place, but it’s clean.
c_dirty|มือสกปรก ไปล้างก่อน|mue sòg-gà-bpròg, bpai láang gòhn|Your hands are dirty. Go and wash them.
c_dirty|อย่าใช้ผ้าผืนนี้ มันสกปรก|yàa chái pâa pǔen née, man sòg-gà-bpròg|Don’t use this cloth. It’s filthy.
c_dry|พื้นยังไม่แห้ง ระวังลื่น|púen yang mâi hâeng, rá-wang lûen|The floor’s not dry yet. Mind you don’t slip.
c_dry|ปากแห้งมาก|bpàag hâeng mâag|My lips are very dry.
c_narrow|ห้องแคบ วางโต๊ะไม่ได้|hôhng kâeb, waang dtó mâi dâai|The room’s too small for a table.
c_narrow|ที่จอดรถแคบไป|têe-jòhd-ród kâeb bpai|The parking space is too tight.
c_loud|พูดดังๆ หน่อยได้ไหมครับ|pûud dang-dang nòi dâai mái khráb|Could you speak up a bit?
c_loud|ร้านนี้ดังมาก คนต่อคิวทุกวัน|ráan née dang mâag, khon dtòh kiw túg-wan|This place is famous. People queue every day.
c_dark|มืดแล้ว กลับกันเถอะ|mûed láew. glàb gan tòe|It’s dark. Let’s head home.
c_dark|ซอยนี้มืด อย่าเดินคนเดียว|soi née mûed, yàa doen khon-diaw|This street’s dark. Don’t walk down it alone.
c_strange|รสชาติแปลกๆ นะ|ród-châad bplàeg-bplàeg ná|It tastes a bit odd.
c_strange|เขาทำตัวแปลกๆ|káo tam dtua bplàeg-bplàeg|He’s acting strangely.
`);
// CONTENT ONLY. Two more sentences for each word in game/common2.js, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
c_ordinary|รถติดแบบนี้เรื่องธรรมดา|ród-dtìd bàeb-née rûeang tam-má-daa|Traffic like this is perfectly normal.
c_ordinary|วันธรรมดาคนไม่เยอะ|wan tam-má-daa khon mâi yóe|It isn’t busy on weekdays.
c_special|เอาพิเศษชามหนึ่งครับ|ao pí-sàyd chaam nùeng khráb|One large bowl, please.
c_special|วันนี้วันพิเศษ|wan-née wan pí-sàyd|Today’s a special day.
c_clear|ใส่แว่นแล้วเห็นชัดขึ้น|sài wâen láew hěn chád kûen|I can see better with my glasses on.
c_clear|คุณพูดไทยชัดมาก|khun pûud tai chád mâag|You speak very clear Thai.
c_neat|ห้องเขาเรียบร้อยมาก|hôhng káo rîab-rói mâag|His room’s very neat.
c_neat|จ่ายเงินเรียบร้อยแล้ว|jàai ngoen rîab-rói láew|It’s all paid for.
c_dangerous|ขับรถเร็วอันตราย|kàb-ród reo an-dtà-raai|Driving fast is dangerous.
c_dangerous|ซอยนี้กลางคืนอันตรายไหม|soi née glaang-kuen an-dtà-raai mái|Is this street dangerous at night?
c_safe|ถึงบ้านปลอดภัยแล้ว|tǔeng bâan bplòhd-pai láew|I’m home safe.
c_safe|ใส่หมวกกันน็อกปลอดภัยกว่า|sài mùag-gan-nóg bplòhd-pai gwàa|It’s safer with a helmet on.
c_important|วันนี้มีประชุมสำคัญ|wan-née mee bprà-chum sǎm-kan|I’ve got an important meeting today.
c_important|ไม่สำคัญหรอก|mâi sǎm-kan ròhg|It really doesn’t matter.
c_necessary|จำเป็นไหมครับ|jam-bpen mái khráb|Is that necessary?
c_necessary|เอาไปแค่ของที่จำเป็น|ao bpai kâe kǒhng têe jam-bpen|Just take what you need.
c_few|กินน้อยจัง|gin nói jang|You eat so little.
c_few|เขามีเวลาน้อย|káo mee way-laa nói|She doesn’t have much time.
c_awful|อากาศแย่ ใส่หน้ากากด้วยนะ|aa-gàad yâe, sài nâa-gàag dûay ná|The air’s terrible. Wear a mask.
c_awful|แย่แล้ว ลืมกระเป๋าเงิน|yâe láew. luem grà-bpǎo ngoen|Oh no, I’ve forgotten my wallet.
c_ready_free|มีโต๊ะว่างไหมครับ|mee dtó wâang mái khráb|Do you have a free table?
c_ready_free|ว่างเมื่อไหร่โทรมานะ|wâang mûea-rài toh maa ná|Ring me when you’re free.
c_interesting|มีที่ไหนน่าสนใจบ้างครับ|mee têe-nǎi nâa-sǒn-jai bâang khráb|Is there anywhere interesting to see?
c_interesting|งานนี้น่าสนใจดี|ngaan née nâa-sǒn-jai dee|This job sounds quite interesting.
c_colour|มีกี่สีครับ|mee gèe sěe khráb|How many colours does it come in?
c_colour|สีนี้ไม่ค่อยเหมาะกับผม|sěe née mâi kôi mòh gàb phǒm|This colour doesn’t really suit me.
c_red|เอาเสื้อสีแดงตัวนั้นครับ|ao sûea sěe-daeng dtua nán khráb|I’ll take that red shirt.
c_red|แกงแดงเผ็ดกว่าไหม|gaeng daeng pèd gwàa mái|Is the red curry hotter?
c_white|แมวสีขาวของใคร|maew sěe-kǎaw kǒhng krai|Whose is the white cat?
c_white|ผ้าปูที่นอนสีขาวซักยาก|pâa bpuu têe-nohn sěe-kǎaw ság yâag|White sheets are hard to keep clean.
c_black|กาแฟดำแก้วหนึ่งครับ|gaa-fae dam gâew nùeng khráb|One black coffee, please.
c_black|รถสีดำร้อนมาก|ród sěe dam róhn mâag|Black cars get really hot.
c_green|แกงเขียวเผ็ดไหม|gaeng kǐaw pèd mái|Is the green curry spicy?
c_green|กระเป๋าสีเขียวสวยดี|grà-bpǎo sěe kǐaw sǔay dee|The green bag’s nice.
c_yellow|แท็กซี่สีเขียวเหลือง|tág-sêe sěe kǐaw lǔeang|It’s a green and yellow taxi.
c_yellow|เสื้อเหลืองตัวนั้นราคาเท่าไหร่|sûea lǔeang dtua nán raa-kaa tâo-rài|How much is that yellow shirt?
c_skyblue|ผมหาเสื้อสีฟ้าอยู่|phǒm hǎa sûea sěe fáa yùu|I’m looking for a light blue shirt.
c_skyblue|ห้องนี้ทาสีฟ้า|hôhng née taa sěe fáa|This room’s painted light blue.
c_pink|ร้านนี้ทาสีชมพูทั้งร้าน|ráan née taa sěe-chom-puu táng ráan|The whole shop’s painted pink.
c_pink|มีสีชมพูไหมครับ|mee sěe-chom-puu mái khráb|Do you have it in pink?
c_grey|ท้องฟ้าสีเทา ฝนจะตกแล้ว|tóhng fáa sěe tao, fǒn jà dtòg láew|The sky’s grey. It’s about to rain.
c_grey|แมวสีเทาตัวนั้นน่ารัก|maew sěe tao dtua nán nâa-rág|That grey cat’s cute.
c_purple|รถไฟฟ้าสายสีม่วงไปไหน|ród-fai-fáa sǎai sěe mûang bpai nǎi|Where does the Purple Line go?
c_purple|ดอกไม้สีม่วงสวยดี|dòhg-mái sěe mûang sǔay dee|The purple flowers are pretty.
c_gold|เขาใส่ทองเส้นใหญ่|káo sài tohng sên yài|He’s wearing a big gold chain.
c_gold|วันนี้ทองราคาขึ้น|wan-née tohng raa-kaa kûen|The price of gold’s gone up today.
c_tenthousand|ค่าซ่อมหมื่นกว่าบาท|kâa sôhm mùen gwàa bàad|The repair cost over ten thousand baht.
c_tenthousand|เครื่องนี้ราคาสองหมื่น|krûeang née raa-kaa sǒng mùen|This one’s twenty thousand.
c_hundredthousand|เก็บเงินได้หนึ่งแสนแล้ว|gèb ngoen dâai nùeng sǎen láew|I’ve saved a hundred thousand.
c_hundredthousand|ค่าผ่าตัดเป็นแสน|kâa pàa-dtàd bpen sǎen|The operation costs a hundred thousand or more.
c_million|ถ้าได้ล้านหนึ่งจะทำอะไร|tâa dâai láan nùeng jà tam à-rai|What would you do with a million?
c_million|บ้านแถวนี้หลายล้าน|bâan tǎew-née lǎai láan|Houses round here cost several million.
c_pair|ถุงเท้าสามคู่ร้อย|tǔng-táao sǎam kûu rói|Socks are three pairs for a hundred.
c_pair|คู่นี้แต่งงานกันแล้ว|kûu née dtàeng-ngaan gan láew|This couple’s married.
c_modelgen|เราเรียนรุ่นเดียวกัน|rao rian rûn diaw gan|We were in the same year at school.
c_modelgen|รุ่นนี้ยังมีอะไหล่ไหมครับ|rûn née yang mee à-lài mái khráb|Can you still get parts for this model?
c_pieceof|เค้กชิ้นนี้ใหญ่ไป|kég chín née yài bpai|This slice of cake’s too big.
c_pieceof|ขออีกชิ้นได้ไหม|kǒh ìig chín dâai mái|Could I have another piece?
c_dot|นัดเจอจุดเดิมนะ|nád joe jùd doem ná|Let’s meet at the usual spot.
c_dot|เสื้อมีจุดดำเล็กๆ|sûea mee jùd dam lég-lég|There’s a small black spot on the shirt.
c_decide|ตัดสินใจหรือยังว่าจะไปไหน|dtàd-sǐn-jai rǔe yang wâa jà bpai nǎi|Have you decided where to go?
c_decide|ให้เขาตัดสินใจเอง|hâi káo dtàd-sǐn-jai ayng|Let her decide for herself.
c_intend|ผมตั้งใจจะไปตั้งแต่เมื่อวาน|phǒm dtâng-jai jà bpai dtâng-dtàe mûea-waan|I’ve been meaning to go since yesterday.
c_intend|เขาตั้งใจเรียนมาก|káo dtâng-jai rian mâag|She takes her studies seriously.
c_tryhard|พยายามแล้ว แต่ทำไม่ได้|pá-yaa-yaam láew, dtàe tam mâi dâai|I tried, but I couldn’t do it.
c_tryhard|พยายามอีกนิดเดียวก็ได้แล้ว|pá-yaa-yaam ìig níd-diaw gôh dâai láew|One more push and you’ll have it.
c_hope|หวังว่าจะเจอกันอีกนะครับ|wǎng wâa jà joe gan ìig ná khráb|I hope we’ll meet again.
c_hope|อย่าหวังมากนะ|yàa wǎng mâag ná|Don’t get your hopes up.
c_believe|เชื่อผมเถอะ|chûea phǒm tòe|Trust me.
c_believe|เขาไม่เชื่อที่ผมพูด|káo mâi chûea têe phǒm pûud|She doesn’t believe what I say.
c_interested|สนใจตัวไหนคะ|sǒn-jai dtua nǎi khá|Which one are you interested in?
c_interested|ผมสนใจอาหารไทยมาก|phǒm sǒn-jai aa-hǎan tai mâag|I’m very interested in Thai food.
c_require|ไม่ต้องการถุงครับ|mâi dtông-gaan tǔng khráb|I don’t need a bag.
c_require|เขาต้องการคนช่วย|káo dtông-gaan khon chûay|He needs someone to help.
c_oughtto|ไม่ควรกินก่อนนอน|mâi kuan gin gòhn nohn|You shouldn’t eat before bed.
c_oughtto|ผมควรทำยังไงดี|phǒm kuan tam yang-ngai dee|What should I do?
c_agreedeal|ตกลงจะไปไหม|dtòg-long jà bpai mái|So are you coming, then?
c_agreedeal|ตกลงกันแล้วว่าไปวันเสาร์|dtòg-long gan láew wâa bpai wan-sǎo|We’ve agreed to go on Saturday.
c_chance|ยังไม่มีโอกาสได้คุยกันเลย|yang mâi mee oh-gàad dâai kui gan loei|We haven’t had a chance to talk yet.
c_chance|โอกาสดีแบบนี้หายาก|oh-gàad dee bàeb-née hǎa yâag|Chances like this don’t come along often.
c_problem|ไม่มีปัญหาครับ|mâi mee bpan-hǎa khráb|No problem.
c_problem|แอร์มีปัญหาอีกแล้ว|ae mee bpan-hǎa ìig láew|The air con’s playing up again.
c_idea|เป็นความคิดของใคร|bpen kwaam-kíd kǒhng krai|Whose idea was it?
c_idea|ผมชอบความคิดนี้|phǒm chôhb kwaam-kíd née|I like this idea.
c_certainly|ยังไม่แน่นอนครับ|yang mâi nâe-nohn khráb|It’s not certain yet.
c_certainly|แน่นอนอยู่แล้ว|nâe-nohn yùu láew|Of course.
c_yesright|คุณมาจากอังกฤษใช่ไหม|khun maa jàag ang-grìd châi mái|You’re from England, aren’t you?
c_yesright|ไม่ใช่อันนี้ครับ|mâi châi an-née khráb|Not this one.
c_suit|ร้านนี้เหมาะกับเด็ก|ráan née mòh gàb dèg|This place is good for children.
c_suit|รองเท้าคู่นี้ไม่เหมาะใส่วิ่ง|rohng-táao kûu née mâi mòh sài wîng|These shoes aren’t right for running.
c_missout|ผมพลาดเอง ขอโทษครับ|phǒm plâad ayng, kǒh-tôhd khráb|It was my slip. Sorry.
c_missout|พลาดรถไฟไปนาทีเดียว|plâad ród-fai bpai naa-tee diaw|I missed the train by one minute.
c_guess|ลองเดาดูสิ|lohng dao duu sì|Have a guess.
c_guess|ไม่รู้ก็เดาไปก่อน|mâi rúu gôh dao bpai gòhn|If you don’t know, just guess for now.
c_bychance|บังเอิญจัง ผมก็อยู่ซอยนี้|bang-oen jang, phǒm gôh yùu soi née|What a coincidence. I live in this street too.
c_bychance|เจอร้านนี้โดยบังเอิญ|joe ráan née doi bang-oen|I found this place by chance.
c_lucky|โชคดีนะครับ|chôhg-dee ná khráb|Good luck.
c_lucky|วันนี้โชคดีได้ที่นั่ง|wan-née chôhg-dee dâai têe-nâng|I was lucky to get a seat today.
c_givein|แม่ไม่ยอมให้ไป|mâe mâi yohm hâi bpai|Mum won’t let me go.
c_givein|ผมยอมแล้ว|phǒm yohm láew|I give up.
c_forbid|ในนี้ห้ามถ่ายรูป|nai née hâam tàai-rûub|No photos in here.
c_forbid|หมอห้ามกินของทอด|mǒh hâam gin kǒhng tôhd|The doctor’s banned fried food.
c_really_infact|ที่จริงเขามาถึงก่อนผม|têe-jing káo maa tǔeng gòhn phǒm|She actually got here before me.
c_really_infact|ที่จริงไม่ต้องซื้อก็ได้|têe-jing mâi dtông súe gôh-dâai|You don’t actually have to buy one.
c_do|เย็นนี้ผมทำกับข้าวเอง|yen née phǒm tam gàb-kâaw ayng|I’m cooking this evening.
c_do|วันนี้ไม่ได้ทำอะไรเลย|wan-née mâi dâai tam à-rai loei|I haven’t done a thing today.
c_play|เด็กๆ ออกไปเล่นข้างนอก|dèg-dèg òhg bpai lên kâang-nôhg|The kids have gone out to play.
c_play|ผมพูดเล่น|phǒm pûud lên|I’m only joking.
c_stop|ฝนหยุดแล้ว ไปกันเถอะ|fǒn yùd láew. bpai gan tòe|The rain’s stopped. Let’s go.
c_stop|เขาหยุดวันจันทร์|káo yùd wan jan|She has Mondays off.
c_stay|พักก่อนไหม|pág gòhn mái|Shall we take a break?
c_stay|ขอพักห้านาทีนะ|kǒh pág hâa naa-tee ná|I’m taking five minutes’ rest.
c_wait|รอใครอยู่ครับ|roh krai yùu khráb|Who are you waiting for?
c_wait|ไม่ต้องรอผม กินก่อนเลย|mâi dtông roh phǒm, gin gòhn loei|Don’t wait for me. Start eating.
c_meet|เจอกุญแจแล้ว|joe gun-jae láew|I’ve found the key.
c_meet|เมื่อวานเจอเขาที่ตลาด|mûea-waan joe káo têe dtà-làad|I saw her at the market yesterday.
c_sing|ผมร้องเพลงไม่เป็น|phǒm róhng-playng mâi bpen|I can’t sing.
c_sing|ไปร้องเพลงกันไหม|bpai róhng-playng gan mái|Shall we go and sing karaoke?
c_song|ขอเพลงช้าๆ หน่อย|kǒh playng cháa-cháa nòi|Put on something slow.
c_song|ผมเรียนไทยจากเพลง|phǒm rian tai jàag playng|I learn Thai from songs.
c_dance|ผมเต้นไม่เป็น|phǒm dtên mâi bpen|I can’t dance.
c_dance|เด็กๆ กำลังเต้นอยู่หน้าทีวี|dèg-dèg gam-lang dtên yùu nâa tee-wee|The kids are dancing in front of the TV.
c_film|หนังเรื่องนี้ยาวไปหน่อย|nǎng rûeang née yaao bpai nòi|This film’s a bit long.
c_film|กระเป๋าหนังแพงกว่า|grà-bpǎo nǎng paeng gwàa|Leather bags cost more.
c_drama|ละครจบแล้วเหรอ|lá-kohn jòb láew rǒe|Is the drama over already?
c_drama|ผมดูละครฝึกฟังไทย|phǒm duu lá-kohn fùeg fang tai|I watch dramas to practise listening to Thai.
c_makecause|อะไรทำให้เปลี่ยนใจ|à-rai tam-hâi bplìan jai|What made you change your mind?
c_makecause|ชาทำให้นอนไม่หลับ|chaa tam-hâi nohn-mâi-làb|Tea keeps me awake.
c_raise|มื้อนี้ผมเลี้ยงครับ|múe née phǒm líang khráb|This one’s on me.
c_raise|เลี้ยงลูกคนเดียวเหนื่อยมาก|líang lûug khon-diaw nùeay mâag|Bringing up a child alone is exhausting.
c_give_up_trick|เขาแกล้งหลับ|káo glâeng làb|He’s pretending to be asleep.
c_give_up_trick|แกล้งผมหรือเปล่า|glâeng phǒm rǔe bplào|Are you pulling my leg?
c_hide|ซ่อนกุญแจไว้ไหน|sôhn gun-jae wái nǎi|Where did you hide the key?
c_hide|เด็กๆ ซ่อนขนมไว้|dèg-dèg sôhn kà-nǒm wái|The kids have hidden the sweets.
c_hug|เขากอดลูกก่อนไปทำงาน|káo gòhd lûug gòhn bpai tam-ngaan|She hugs her child before work.
c_hug|หมอนนี้กอดสบาย|mǒhn née gòhd sà-baai|This pillow’s nice to hug.
c_money|เงินไม่พอครับ|ngoen mâi poh khráb|I haven’t got enough money.
c_money|เขาใช้เงินเก่ง|káo chái ngoen gèng|She’s good at spending money.
c_price|ราคานี้รวมค่าส่งไหม|raa-kaa née ruam kâa sòng mái|Does this price include delivery?
c_price|ราคาไม่แพง แต่ของดี|raa-kaa mâi paeng, dtàe kǒhng dee|It’s good quality and not expensive.
c_costof|ใครจ่ายค่าอาหาร|krai jàai kâa aa-hǎan|Who’s paying for the food?
c_costof|ค่าแท็กซี่ร้อยห้าสิบ|kâa tág-sêe rói hâa-sìb|The taxi was a hundred and fifty.
c_include|ค่าห้องรวมค่าน้ำไหม|kâa hôhng ruam kâa-náam mái|Is water included in the rent?
c_include|รวมผมด้วยเป็นห้าคน|ruam phǒm dûay bpen hâa khon|That’s five people, counting me.
c_increase|เพิ่มข้าวเท่าไหร่ครับ|pôem kâaw tâo-rài khráb|How much is extra rice?
c_increase|ค่าเช่าเพิ่มขึ้นทุกปี|kâa-châo pôem kûen túg bpee|The rent goes up every year.
c_debt|จ่ายหนี้หมดแล้ว|jàai nêe mòd láew|I’ve paid off my debts.
c_debt|ผมไม่ชอบเป็นหนี้|phǒm mâi chôhb bpen nêe|I don’t like owing money.
c_savemoney|รถคันนี้ประหยัดน้ำมัน|ród kan née bprà-yàd nám-man|This car’s cheap to run.
c_savemoney|ทำกินเองประหยัดกว่า|tam gin ayng bprà-yàd gwàa|It’s cheaper to cook for yourself.
c_present|แกะของขวัญเลย|gàe kǒhng-kwǎn loei|Go on, open your present.
c_present|ของขวัญวันเกิดปีนี้อยากได้อะไร|kǒhng-kwǎn wan-gòed bpee née yàag dâai à-rai|What do you want for your birthday this year?
c_clothes|เสื้อผ้าร้านนี้ถูกดี|sûea-pâa ráan née tùug dee|The clothes here are nice and cheap.
c_clothes|เก็บเสื้อผ้าเข้าตู้ด้วย|gèb sûea-pâa kâo dtûu dûay|Put your clothes away in the wardrobe.
c_dog|หมาข้างบ้านเห่าทั้งคืน|mǎa kâang bâan hào táng kuen|Next door’s dog barked all night.
c_dog|ผมพาหมาไปเดินเล่น|phǒm paa mǎa bpai doen lên|I’m taking the dog for a walk.
c_cat|แมวไม่ยอมกินข้าว|maew mâi yohm gin kâaw|The cat won’t eat.
c_cat|เลี้ยงแมวกี่ตัว|líang maew gèe dtua|How many cats have you got?
c_bird|มีนกอยู่บนระเบียง|mee nóg yùu bon rá-biang|There’s a bird on the balcony.
c_bird|นกตัวนี้สีสวยมาก|nóg dtua née sěe sǔay mâag|This bird’s a beautiful colour.
c_animal|ลูกผมชอบสัตว์ทุกชนิด|lûug phǒm chôhb sàd túg chá-níd|My child loves all animals.
c_animal|พาเด็กไปดูสัตว์|paa dèg bpai duu sàd|I’m taking the kids to see the animals.
c_ghost|เขาบอกว่าบ้านนั้นมีผี|káo bòhg wâa bâan nán mee pěe|They say that house is haunted.
c_ghost|อย่าเล่าเรื่องผีตอนดึก|yàa lâo-rûeang pěe dtohn dùeg|Don’t tell ghost stories late at night.
c_bite|โดนยุงกัดทั้งตัว|dohn yung gàd táng dtua|I’ve been bitten all over by mosquitoes.
c_bite|อย่ากัดเล็บ|yàa gàd léb|Don’t bite your nails.
c_weather|อากาศเปลี่ยน ระวังไม่สบาย|aa-gàad bplìan, rá-wang mâi sà-baai|The weather’s changing. Mind you don’t get ill.
c_weather|อากาศในห้องไม่ดีเลย|aa-gàad nai hôhng mâi dee loei|The air in this room’s terrible.
c_sunshine|อย่ายืนกลางแดด|yàa yuen glaang dàed|Don’t stand out in the sun.
c_sunshine|เอาผ้าไปตากแดด|ao pâa bpai dtàag dàed|Hang the washing out in the sun.
c_wind|ลมแรง ปิดหน้าต่างหน่อย|lom raeng, bpìd nâa-dtàang nòi|It’s windy. Could you close the window?
c_wind|ยางไม่มีลม|yaang mâi mee lom|The tyre’s flat.
c_firelight|เมื่อคืนไฟดับ|mûea-kuen fai dàb|There was a power cut last night.
c_firelight|ไฟไหม้ตึกนั้น|fai mâi dtùeg nán|That building’s on fire.
c_world|เขาไปเที่ยวมารอบโลก|káo bpai tîaw maa rôhb lôhg|He’s travelled all round the world.
c_world|โลกร้อนขึ้นทุกปี|lôhg róhn kûen túg bpee|The world’s getting hotter every year.
c_life|เขาใช้ชีวิตง่ายๆ|káo chái chee-wíd ngâai-ngâai|He lives a simple life.
c_life|ในชีวิตผมไม่เคยกินแบบนี้เลย|nai chee-wíd phǒm mâi koei gin bàeb-née loei|I’ve never eaten anything like this in my life.
c_and|เขาพูดไทยและอังกฤษได้|káo pûud tai láe ang-grìd dâai|She speaks Thai and English.
c_and|ร้านนี้ขายผักและผลไม้|ráan née kǎai pàg láe pǒn-lá-mái|This shop sells fruit and vegetables.
c_inorderto|ผมเรียนไทยเพื่อคุยกับเพื่อนบ้าน|phǒm rian tai pûea kui gàb pûean-bâan|I’m learning Thai so I can talk to my neighbours.
c_inorderto|ผมตื่นเช้าเพื่อไปวิ่ง|phǒm dtùen cháo pûea bpai wîng|I get up early to go running.
c_meantfor|อันนี้สำหรับคุณ|an-née sǎm-ràb khun|This is for you.
c_meantfor|ห้องนี้เล็กไปสำหรับสามคน|hôhng née lég bpai sǎm-ràb sǎam khon|This room’s too small for three.
c_about|เขาถามเกี่ยวกับงานใหม่|káo tǎam gìaw-gàb ngaan mài|She asked about my new job.
c_about|ผมไม่รู้อะไรเกี่ยวกับรถเลย|phǒm mâi rúu à-rai gìaw-gàb ród loei|I don’t know anything about cars.
c_apartfrom|ทุกคนมาแล้ว นอกจากพี่นิด|túg khon maa láew, nôhg-jàag pêe níd|Everyone’s here except Níd.
c_apartfrom|ผมว่างทุกวันนอกจากวันอาทิตย์|phǒm wâang túg-wan nôhg-jàag wan-aa-tíd|I’m free every day apart from Sunday.
c_forexample|เช่นอะไรบ้างครับ|chên à-rai bâang khráb|Such as what?
c_forexample|แพ้อาหารทะเล เช่น กุ้ง ปู|páe aa-hǎan tá-lay, chên gûng, bpuu|I’m allergic to seafood, such as prawns and crab.
c_eachone|แต่ละคนชอบไม่เหมือนกัน|dtàe-lá khon chôhb mâi mǔean-gan|Everyone likes different things.
c_eachone|ค่าไฟแต่ละเดือนประมาณพันหนึ่ง|kâa-fai dtàe-lá duean bprà-maan pan nùeng|The electricity’s about a thousand each month.
c_some|บางคนไม่กินเนื้อ|baang khon mâi gin núea|Some people don’t eat beef.
c_some|บางร้านรับแต่เงินสด|baang ráan ráb dtàe ngoen-sòd|Some shops only take cash.
c_insteadof|ใครไปแทนผมได้บ้าง|krai bpai taen phǒm dâai bâang|Who could go in my place?
c_insteadof|ไม่มีมะนาว ใช้มะขามแทน|mâi mee má-naao, chái má-kǎam taen|There’s no lime, so use tamarind instead.
c_fairly|วันนี้ค่อนข้างยุ่งครับ|wan-née kôhn-kâang yûng khráb|I’m fairly busy today.
c_fairly|ค่อนข้างแพงนะ ร้านนี้|kôhn-kâang paeng ná. ráan née|This place is quite expensive.
c_hardly|เหนื่อยจนแทบเดินไม่ไหว|nùeay jon tâeb doen mâi wǎi|I’m so tired I can hardly walk.
c_hardly|อาทิตย์นี้แทบไม่มีเวลาเลย|aa-tíd née tâeb mâi mee way-laa loei|I’ve had hardly any time this week.
c_atleast|ต้องรออย่างน้อยครึ่งชั่วโมง|dtông roh yàang-nói krûeng chûa-mohng|You’ll have to wait at least half an hour.
c_atleast|โทรมาบอกอย่างน้อยก็ยังดี|toh maa bòhg yàang-nói gôh yang dee|You could at least have rung to tell me.
c_onlyone|ผมอยู่คนเดียว|phǒm yùu khon-diaw|I live alone.
c_onlyone|กินคำเดียวหมด|gin kam diaw mòd|I finished it in one mouthful.
c_regular|เขามากินที่นี่เป็นประจำ|káo maa gin têe-nêe bpen bprà-jam|She eats here regularly.
c_regular|รถเมล์สายนี้ผมนั่งประจำ|ród-may sǎai née phǒm nâng bprà-jam|I take this bus regularly.
c_sameasbefore|เขายังอยู่ที่เดิม|káo yang yùu têe doem|She still lives in the same place.
c_sameasbefore|เจอกันร้านเดิมนะ|joe gan ráan doem ná|See you at the usual place.
c_howmuch|ค่ารถไปสนามบินเท่าไหร่|kâa ród bpai sà-nǎam-bin tâo-rài|How much is the fare to the airport?
c_howmuch|ต้องจ่ายเพิ่มเท่าไหร่ครับ|dtông jàai pôem tâo-rài khráb|How much more do I need to pay?
c_what|นี่อะไรครับ|nêe à-rai khráb|What’s this?
c_what|ไม่มีอะไรครับ|mâi mee à-rai khráb|It’s nothing.
c_where|ซื้อมาจากที่ไหน|súe maa jàag têe-nǎi|Where did you buy it?
c_where|พรุ่งนี้ไม่ไปที่ไหนเลย|prûng-née mâi bpai têe-nǎi loei|I’m not going anywhere tomorrow.
c_which|คนไหนเป็นพี่|khon nǎi bpen pêe|Which one’s the older one?
c_which|ไปวันไหนก็ได้|bpai wan nǎi gôh-dâai|We can go any day.
c_who|ไปกับใครครับ|bpai gàb krai khráb|Who are you going with?
c_who|มีใครเห็นกระเป๋าผมไหม|mee krai hěn grà-bpǎo phǒm mái|Has anyone seen my bag?
c_when|มาถึงเมื่อไหร่|maa tǔeng mûea-rài|When did you get here?
c_when|ว่างเมื่อไหร่ก็โทรมา|wâang mûea-rài gôh toh maa|Ring whenever you’re free.
c_how|เป็นยังไงบ้างครับ|bpen yang-ngai bâang khráb|How are things?
c_how|คำนี้เขียนยังไง|kam née kǐan yang-ngai|How do you write this word?
c_it|เอามันออกไปได้ไหม|ao man òhg bpai dâai mái|Can you get it out of here?
c_it|มันไม่ได้แพงขนาดนั้น|man mâi dâai paeng kà-nàad-nán|It’s not that expensive.
c_carryon|แล้วไปไหนต่อ|láew bpai nǎi dtòh|Where are you off to next?
c_carryon|พรุ่งนี้ค่อยคุยต่อ|prûng-née kôi kui dtòh|Let’s carry on talking tomorrow.
c_tii|ร้านที่เปิดดึกอยู่ไหน|ráan têe bpòed dùeg yùu nǎi|Where’s a shop that opens late?
c_tii|วันที่สองสนุกกว่า|wan têe sǒng sà-nùg gwàa|The second day was more fun.
c_kohngof|รถของเขาสีแดง|ród kǒhng káo sěe-daeng|His car’s red.
c_kohngof|ห้องนี้เป็นของใคร|hôhng née bpen kǒhng krai|Whose room is this?
c_nii|ผมชอบเสื้อตัวนี้|phǒm chôhb sûea dtua née|I like this shirt.
c_nii|ปีนี้ร้อนมาก|bpee née róhn mâag|It’s very hot this year.
c_nan|คนนั้นเป็นเพื่อนผม|khon nán bpen pûean phǒm|That person’s a friend of mine.
c_nan|วันนั้นฝนตกทั้งวัน|wan nán fǒn dtòg táng wan|It rained all that day.
c_nanthat|นั่นไง รถมาแล้ว|nân ngai, ród maa láew|There it is. The bus is coming.
c_nanthat|นั่นบ้านผมครับ|nân bâan phǒm khráb|That’s my house.
c_niihere|นี่ราคาเท่าไหร่|nêe raa-kaa tâo-rài|How much is this?
c_niihere|นี่ไง เจอแล้ว|nêe ngai, joe láew|Here it is. I’ve found it.
c_wasay|รู้ไหมว่าเขาอยู่ไหน|rúu mái wâa káo yùu nǎi|Do you know where she is?
c_wasay|ป้ายเขียนว่าห้ามจอด|bpâai kǐan wâa hâam jòhd|The sign says no parking.
c_kue|คนนั้นคือครูผม|khon nán kue kruu phǒm|That’s my teacher.
c_kue|คือ ผมลืมกระเป๋าเงินครับ|kue, phǒm luem grà-bpǎo ngoen khráb|The thing is, I’ve forgotten my wallet.
c_suanasfor|ส่วนนี้เก็บไว้กินพรุ่งนี้|sùan née gèb wái gin prûng-née|Keep this part for tomorrow.
c_suanasfor|เอาแค่ส่วนของผมก็พอ|ao kâe sùan kǒhng phǒm gôh poh|I’ll just take my share.
c_tangwhole|ปวดทั้งตัวเลย|bpùad táng dtua loei|I ache all over.
c_tangwhole|ทั้งสองร้านอร่อยเหมือนกัน|táng sǒng ráan à-ròi mǔean-gan|Both places are equally good.
c_dtohn|โทรมาตอนไหนก็ได้|toh maa dtohn nǎi gôh-dâai|Ring any time.
c_dtohn|ตอนเขามา ผมไม่อยู่|dtohn káo maa, phǒm mâi yùu|I was out when she came.
c_puag|พวกเขาเป็นใคร|pûag káo bpen krai|Who are they?
c_puag|พวกนี้ลดครึ่งราคา|pûag née lód krûeng raa-kaa|These are half price.
c_tangtii|ทั้งที่กินแล้ว ก็ยังหิวอยู่|táng-têe gin láew, gôh yang hǐu yùu|I’ve eaten, and I’m still hungry.
c_tangtii|เขาไม่ใส่หมวกทั้งที่แดดแรง|káo mâi sài mùag táng-têe dàed raeng|She isn’t wearing a hat, though the sun’s so strong.
c_peua|ซื้อข้าวเผื่อผมด้วยนะ|súe kâaw pùea phǒm dûay ná|Get me some food too, would you?
c_peua|เผื่อเวลารถติดด้วย|pùea way-laa ród-dtìd dûay|Allow extra time for traffic.
c_yaang|ผมชอบทุกอย่างที่นี่|phǒm chôhb túg yàang têe-nêe|I like everything here.
c_yaang|อย่าพูดอย่างนั้น|yàa pûud yàang-nán|Don’t talk like that.
c_an|เอาสองอันครับ|ao sǒng an khráb|I’ll take two.
c_an|อันนั้นสวยกว่า|an nán sǔay gwàa|That one’s nicer.
c_sag|อยากไปญี่ปุ่นสักครั้ง|yàag bpai yêe-bpùn sàg kráng|I’d like to go to Japan just once.
c_sag|รอสักครู่นะครับ|roh sàg-krûu ná khráb|Just a moment, please.
c_laper|วันละร้อยบาท|wan lá rói bàad|It’s a hundred baht a day.
c_laper|เอาอย่างละหนึ่งครับ|ao yàang lá nùeng khráb|One of each, please.
c_teelaone|พูดทีละคนนะ|pûud tee-lá khon ná|One at a time, please.
c_teelaone|กินทีละนิด|gin tee-lá níd|Eat a little at a time.
c_taonan|ผมแค่ถามเท่านั้น|phǒm kâe tǎam tâo-nán|I was only asking.
c_taonan|เหลือสองที่เท่านั้น|lǔea sǒng têe tâo-nán|There are only two places left.
c_ja|ผมจะรอตรงนี้|phǒm jà roh dtrong-née|I’ll wait here.
c_ja|จะเอาอะไรเพิ่มไหม|jà ao à-rai pôem mái|Do you want anything else?
c_dai|ผมกินเผ็ดไม่ได้|phǒm gin pèd mâi dâai|I can’t eat spicy food.
c_dai|เมื่อวานไม่ได้ไปทำงาน|mûea-waan mâi dâai bpai tam-ngaan|I didn’t go to work yesterday.
c_gan|เขาไม่คุยกันแล้ว|káo mâi kui gan láew|They’re not speaking any more.
c_gan|ช่วยกันทำเร็วกว่า|chûay gan tam reo gwàa|It’s quicker if we do it together.
c_donehappen|ระวังโดนหลอก|rá-wang dohn lòhg|Mind you don’t get tricked.
c_donehappen|เขาโดนหัวหน้าว่า|káo dohn hǔa-nâa wâa|He got told off by his boss.
c_ayng|เขาซ่อมเองได้|káo sôhm ayng dâai|She can fix it herself.
c_ayng|ร้อยเดียวเอง|rói diaw ayng|It’s only a hundred.
c_duay|ขอน้ำแข็งด้วยครับ|kǒh nám-kǎeng dûay khráb|And some ice, please.
c_duay|ปิดแอร์ด้วยนะ|bpìd ae dûay ná|Turn the air con off, would you?
c_laewalready|เขาหลับแล้ว|káo làb láew|He’s asleep now.
c_laewalready|ไม่เอาแล้วครับ|mâi ao láew khráb|I don’t want any more.
c_naaworth|อากาศแบบนี้น่านอน|aa-gàad bàeb-née nâa nohn|This weather makes you want to stay in bed.
c_naaworth|ที่นี่น่าอยู่มาก|têe-nêe nâa yùu mâag|This is a lovely place to live.
c_ying|ยิ่งพูดเขายิ่งโกรธ|yîng pûud káo yîng gròhd|The more you say, the angrier he gets.
c_ying|ยิ่งเร็วยิ่งดี|yîng reo yîng dee|The sooner the better.
c_maedtae|เขาไม่พูดแม้แต่คำเดียว|káo mâi pûud máe-dtàe kam diaw|He didn’t say a single word.
c_maedtae|แม้แต่น้ำก็ไม่มี|máe-dtàe náam gôh mâi mee|There isn’t even any water.
c_maiask|คุณกินผักชีไหม|khun gin pàg-chee mái|Do you eat coriander?
c_maiask|อยากไปด้วยไหม|yàag bpai dûay mái|Do you want to come too?
c_bplaoornot|เปล่าครับ ไม่ได้โกรธ|bplào khráb. mâi dâai gròhd|No, I’m not angry.
c_bplaoornot|ขอน้ำเปล่าขวดหนึ่งครับ|kǒh nám-bplào kùad nùeng khráb|A bottle of water, please.
c_baang|ต้องใช้อะไรบ้าง|dtông chái à-rai bâang|What do I need?
c_baang|พักบ้างนะ|pág bâang ná|Take a break now and then.
c_na|อร่อยนะ ลองดู|à-ròi ná. lohng duu|It’s good, you know. Try it.
c_na|เมื่อกี้พูดว่าอะไรนะครับ|mûea-gêe pûud wâa à-rai ná khráb|Sorry, what did you say just now?
c_lawhatabout|แล้วข้าวล่ะ เอาไหม|láew kâaw lâ, ao mái|What about rice? Do you want some?
c_lawhatabout|ทำไมล่ะ|tam-mai lâ|Why’s that?
c_si|ชอบสิ|chôhb sì|Of course I like it.
c_si|ลองถามเขาสิ|lohng tǎam káo sì|Go on, ask her.
c_toelets|นอนเถอะ ดึกแล้ว|nohn tòe, dùeg láew|Go to sleep. It’s late.
c_toelets|พักก่อนเถอะ หน้าซีดแล้ว|pág gòhn tòe, nâa sêed láew|Have a rest. You look pale.
c_jangso|คิดถึงจัง|kíd-tǔeng jang|I miss you so much.
c_jangso|เร็วจัง เสร็จแล้วเหรอ|reo jang, sèd láew rǒe|That was quick. Have you finished?
c_gohdai|ถ้าไม่ว่าง ไม่ต้องมาก็ได้|tâa mâi wâang, mâi dtông maa gôh-dâai|You don’t have to come if you’re busy.
c_gohdai|ก็ได้ ไปก็ไป|gôh-dâai, bpai gôh bpai|All right then, let’s go.
c_mang|พรุ่งนี้มั้ง ไม่แน่ใจ|prûng-née máng, mâi nâe-jai|Tomorrow, I think. I’m not sure.
c_mang|คงไม่มาแล้วมั้ง|kong mâi maa láew máng|I don’t suppose they’re coming now.
`);
// Two or three more sentences for each word of the café story, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
k_fun|เปิดหน้าต่างหน่อยฝุ่นเยอะ|bpòed nâa-dtàang nòi fùn yóe|Open the window, it’s dusty in here.
k_fun|ผมแพ้ฝุ่นครับ|phǒm páe fùn khráb|I’m allergic to dust.
k_panang|อยากแขวนรูปบนผนังนี้|yàag kwǎen rûub bon pà-nǎng née|I’d like to hang a picture on this wall.
k_panang|ผนังห้องนี้บางมาก|pà-nǎng hôhng née baang mâag|The walls in this room are very thin.
k_pehdaan|เพดานห้องนี้สูงดี|pay-daan hôhng née sǔung dee|This room has a nice high ceiling.
k_pehdaan|ผนังทาสีแล้วเหลือเพดาน|pà-nǎng taa-sěe láew lǔea pay-daan|The walls are painted. That leaves the ceiling.
k_hun|หุ่นในร้านใส่เสื้อสวย|hùn nai ráan sài sûea sǔay|The dummy in the shop is wearing a lovely top.
k_hun|ช่วยยกหุ่นไปข้างหลังหน่อย|chûay yóg hùn bpai kâang-lǎng nòi|Could you carry the dummy to the back?
k_tamleh|ทำเลตรงนี้คนเดินผ่านเยอะ|tam-lay dtrong-née khon doen pàan yóe|Lots of people walk past this spot.
k_tamleh|ร้านดีแต่ทำเลไม่ดี|ráan dee dtàe tam-lay mâi dee|It’s a good shop in a bad location.
k_sanyaa|เซ็นสัญญาหรือยังครับ|sen sǎn-yaa rǔe yang khráb|Have you signed the contract yet?
k_sanyaa|สัญญานะว่าจะมา|sǎn-yaa ná wâa jà maa|You promise you’ll come?
k_matjam|มัดจำไว้แล้วสามพัน|mád-jam wái láew sǎam pan|I’ve already paid a three thousand baht deposit.
k_matjam|ได้มัดจำคืนไหมครับ|dâai mád-jam kuen mái khráb|Will I get the deposit back?
k_jaokohng|แมวตัวนี้ไม่มีเจ้าของ|maew dtua née mâi mee jâo-kǒhng|This cat doesn’t have an owner.
k_jaokohng|เจ้าของบ้านขึ้นค่าเช่าอีกแล้ว|jâo-kǒhng bâan kûen kâa-châo ìig láew|The landlord has put the rent up again.
k_laaohg|ทำไมถึงลาออกล่ะ|tam-mai tǔeng laa-òhg lâ|So why did you quit?
k_laaohg|เขาเพิ่งลาออกเดือนก่อน|kǎo pôeng laa-òhg duean gòhn|They only quit last month.
k_tun|ต้องใช้ทุนเท่าไหร่|dtông chái tun tâo-rài|How much money do you need to start?
k_tun|แม่ให้ทุนเปิดร้าน|mâe hâi tun bpòed ráan|My mum gave me the money to open the shop.
k_taasii|อยากทาสีห้องใหม่|yàag taa-sěe hôhng mài|I want to repaint the room.
k_taasii|ทาสีเองถูกกว่า|taa-sěe ayng tùug gwàa|It’s cheaper to paint it yourself.
k_rok|โต๊ะทำงานรกจัง|dtó tam-ngaan róg jang|This desk is such a mess.
k_rok|อย่ามองนะบ้านรกมาก|yàa mohng ná bâan róg mâag|Don’t look, the house is a tip.
k_mled|เมล็ดกาแฟถุงนี้มาจากเชียงใหม่|má-léd-gaa-fae tǔng née maa jàag chiang-mài|This bag of coffee beans is from Chiang Mai.
k_mled|เมล็ดกาแฟหมดแล้วเหรอ|má-léd-gaa-fae mòd láew rǒe|Have we run out of coffee beans?
k_kua|ร้านนี้คั่วกาแฟเอง|ráan née kûa gaa-fae ayng|This place roasts its own coffee.
k_kua|ถั่วคั่วใหม่ๆหอมมาก|tùa kûa mài-mài hǒhm mâag|Freshly roasted nuts smell lovely.
k_kom|ยานี้ขมมาก|yaa née kǒm mâag|This medicine is really bitter.
k_kom|ชาแช่นานเกินไปก็ขม|chaa châe naan goen-bpai gôh kǒm|Tea goes bitter if you leave it in too long.
k_briao|ส้มลูกนี้เปรี้ยวจัง|sôm lûug née bprîaw jang|This orange is really sour.
k_briao|อันนี้เปรี้ยวแต่ไม่ขม|an-née bprîaw dtàe mâi kǒm|This one’s sour, but not bitter.
k_glin|กลิ่นอะไรน่ะ|glìn à-rai nâ|What’s that smell?
k_glin|ได้กลิ่นขนมปังไหม|dâai glìn kà-nǒm-bpang mái|Can you smell bread?
k_kaisong|ซื้อขายส่งถูกกว่าเยอะ|súe kǎai-sòng tùug gwàa yóe|It’s much cheaper to buy wholesale.
k_kaisong|ตลาดนี้ขายส่งอย่างเดียว|dtà-làad née kǎai-sòng yàang diaw|This market only sells wholesale.
k_dtuayaang|ยกตัวอย่างได้ไหมครับ|yóg dtua-yàang dâai mái khráb|Could you give me an example?
k_dtuayaang|ตัวอย่างนี้ฟรีนะคะ|dtua-yàang née free ná khá|This sample is free.
k_dtontun|ต้นทุนขึ้นแต่ราคาไม่ขึ้น|dtôn-tun kûen dtàe raa-kaa mâi kûen|Costs have gone up, but prices haven’t.
k_dtontun|ขายเท่าต้นทุนเลยครับ|kǎai tâo dtôn-tun loei khráb|I’m selling it at cost.
k_dtohraakaa|แม่ต่อราคาเก่งมาก|mâe dtòh-raa-kaa gèng mâag|My mum is brilliant at haggling.
k_dtohraakaa|ต่อราคาได้ไหมครับ|dtòh-raa-kaa dâai mái khráb|Is the price open to haggling?
k_jadsong|จัดส่งถึงบ้านเลยครับ|jàd-sòng tǔeng bâan loei khráb|We deliver right to your door.
k_jadsong|สั่งวันนี้จัดส่งพรุ่งนี้|sàng wan-née jàd-sòng prûng-née|Order today and we’ll deliver tomorrow.
k_lukkaa|ลูกค้าคนนั้นสั่งอะไร|lûug-káa khon nán sàng à-rai|What did that customer order?
k_lukkaa|ลูกค้ารอนานแล้วนะ|lûug-káa roh naan láew ná|That customer has been waiting a while.
k_grasohb|ข้าวกระสอบนี้กี่กิโลครับ|kâaw grà-sòhb née gèe gì-loh khráb|How many kilos is this sack of rice?
k_grasohb|วางกระสอบไว้ตรงนี้เลย|waang grà-sòhb wái dtrong-née loei|Put the sack down right here.
k_kamkoh|คำขอนี้กรอกไม่ครบค่ะ|kam-kǒh née gròhg mâi krób khâ|This application isn’t completely filled in.
k_kamkoh|ยื่นคำขอวันนี้ได้ไหมครับ|yûen kam-kǒh wan-née dâai mái khráb|Can I hand in the application today?
k_baianuyaad|ใบอนุญาตหมดอายุเดือนหน้า|bai-à-nú-yâad mòd-aa-yú duean nâa|The permit runs out next month.
k_baianuyaad|ขอดูใบอนุญาตด้วยค่ะ|kǒh duu bai-à-nú-yâad dûay khâ|May I see your permit, please?
k_jaonaatii|เจ้าหน้าที่พักเที่ยงค่ะ|jâo-nâa-têe pág tîang khâ|The officer is on her lunch break.
k_jaonaatii|เจ้าหน้าที่คนไหนรับเรื่องครับ|jâo-nâa-têe khon nǎi ráb rûeang khráb|Which officer is dealing with it?
k_ehgasaan|ลืมเอกสารไว้บนรถไฟฟ้า|luem àyg-gà-sǎan wái bon ród-fai-fáa|I left the documents on the Skytrain.
k_ehgasaan|เซ็นเอกสารทุกหน้านะคะ|sen àyg-gà-sǎan túg nâa ná khá|Sign every page of the document, please.
k_tabianbaan|ทะเบียนบ้านอยู่ที่แม่|tá-bian-bâan yùu têe mâe|My mum has the house registration.
k_tabianbaan|ทำทะเบียนบ้านหายครับ|tam tá-bian-bâan hǎai khráb|I’ve lost the house registration.
k_badbprachaachon|ขอบัตรประชาชนด้วยค่ะ|kǒh bàd-bprà-chaa-chon dûay khâ|Your ID card, please.
k_badbprachaachon|รูปในบัตรประชาชนไม่เหมือนเลย|rûub nai bàd-bprà-chaa-chon mâi mǔean loei|The photo on my ID card looks nothing like me.
k_yuen|ยื่นเอกสารช่องสามค่ะ|yûen àyg-gà-sǎan chôhng sǎam khâ|Hand in your documents at window three.
k_yuen|ยื่นคำขอไปแล้วสองอาทิตย์|yûen kam-kǒh bpai láew sǒng aa-tíd|I handed in the application two weeks ago.
k_grohg|กรอกชื่อกับเบอร์โทรครับ|gròhg chûe gàb boe toh khráb|Fill in your name and phone number.
k_grohg|กรอกผิดช่องครับขอใบใหม่|gròhg pìd chôhng khráb kǒh bai mài|I filled in the wrong box. Could I have a new one?
k_khet|ไปสำนักงานเขตต้องลางาน|bpai sǎm-nág-ngaan-kàyd dtông laa-ngaan|I have to take time off to go to the district office.
k_khet|สำนักงานเขตอยู่ใกล้วัด|sǎm-nág-ngaan-kàyd yùu glâi wád|The district office is near the temple.
k_dtiddtoh|ติดต่อเจ้าหน้าที่ช่องสองค่ะ|dtìd-dtòh jâo-nâa-têe chôhng sǒng khâ|Please see the officer at window two.
k_dtiddtoh|ผมติดต่อเขาไม่ได้เลย|phǒm dtìd-dtòh kǎo mâi dâai loei|I can’t get hold of them at all.
k_anumad|ใครเป็นคนอนุมัติครับ|krai bpen khon à-nú-mád khráb|Who approves it?
k_anumad|หัวหน้ายังไม่อนุมัติ|hǔa-nâa yang mâi à-nú-mád|My boss hasn’t approved it yet.
k_got|กฎข้อนี้ไม่มีใครรู้|gòd kôh née mâi mee krai rúu|Nobody knows about this rule.
k_got|กฎของบ้านนี้คือถอดรองเท้า|gòd kǒhng bâan née kue tòhd rohng-táao|The rule in this house is shoes off.
k_dtuaagsohn|ตัวอักษรเล็กไปอ่านไม่เห็น|dtua-àg-sǒhn lég bpai àan mâi hěn|The letters are too small for me to read.
k_dtuaagsohn|ภาษาไทยมีตัวอักษรเยอะมาก|paa-sǎa tai mee dtua-àg-sǒhn yóe mâag|Thai has a lot of letters.
k_sagot|ชื่อพี่สะกดแบบนี้ถูกไหมครับ|chûe pêe sà-gòd bàeb-née tùug mái khráb|Is this how you spell your name?
k_sagot|สะกดผิดนิดเดียวเอง|sà-gòd pìd níd-diaw ayng|It’s only a tiny spelling mistake.
k_loogoo|ใครวาดโลโก้ให้ครับ|krai wâad loh-gôh hâi khráb|Who drew the logo for you?
k_loogoo|โลโก้ใหม่ใหญ่กว่าเดิม|loh-gôh mài yài gwàa doem|The new logo is bigger than the old one.
k_dtiddtang|ติดตั้งแอร์ฟรีครับ|dtìd-dtâng ae free khráb|The air con is installed for free.
k_dtiddtang|ติดตั้งเองได้ไหมครับ|dtìd-dtâng ayng dâai mái khráb|Can I install it myself?
k_kanaat|เอาขนาดเล็กหรือใหญ่ครับ|ao kà-nàad lég rǔe yài khráb|Do you want the small size or the large?
k_kanaat|ขนาดนี้ใส่ในรถได้ไหม|kà-nàad née sài nai ród dâai mái|Will something this size fit in the car?
k_gwaang|ถนนนี้กว้างดี|tà-nǒn née gwâang dee|This road is nice and wide.
k_gwaang|โต๊ะกว้างเท่าไหร่ครับ|dtó gwâang tâo-rài khráb|How wide is the table?
k_sangtam|เค้กนี้ต้องสั่งทำครับ|kég née dtông sàng-tam khráb|This cake has to be made to order.
k_sangtam|สั่งทำใช้เวลากี่วันครับ|sàng-tam chái way-laa gèe wan khráb|How many days does it take to have one made?
k_baeb|แบบนี้สวยที่สุด|bàeb née sǔay têe-sùd|This design is the prettiest.
k_baeb|แบบนี้สวยแต่แพง|bàeb née sǔay dtàe paeng|This design is lovely, but expensive.
k_bandai|บันไดนี้สูงไม่พอ|ban-dai née sǔung mâi poh|This ladder isn’t tall enough.
k_bandai|ลิฟต์เสียต้องขึ้นบันได|líb sǐa dtông kûen ban-dai|The lift’s broken, so we have to take the stairs.
k_sawaan|ขอยืมสว่านหน่อยครับ|kǒh yuem sà-wàan nòi khráb|Could I borrow your drill?
k_sawaan|ใครใช้สว่านตอนหกโมงเช้า|krai chái sà-wàan dtohn hòg mohng cháo|Who uses a drill at six in the morning?
k_dtabuu|ใช้ตะปูกี่ตัวครับ|chái dtà-bpuu gèe dtua khráb|How many nails do you need?
k_dtabuu|ผนังแข็งมากตะปูงอเลย|pà-nǎng kǎeng mâag dtà-bpuu ngoh loei|The wall’s so hard that the nail bent.
k_iang|รูปเอียงนิดหน่อยนะ|rûub iang níd-nòi ná|The picture is a bit crooked.
k_iang|โต๊ะเอียงน้ำเลยหก|dtó iang náam loei hòg|The table was tilted, so the water spilt.
k_suut|ขอสูตรหน่อยได้ไหมครับ|kǒh sùud nòi dâai mái khráb|Could I have the recipe?
k_suut|สูตรนี้ไม่บอกใครนะ|sùud née mâi bòhg krai ná|I don’t tell anyone this recipe.
k_suanpasom|ส่วนผสมนี้มีถั่วไหมครับ|sùan-pà-sǒm née mee tùa mái khráb|Are there any nuts in the ingredients?
k_suanpasom|ขาดส่วนผสมอย่างเดียว|kàad sùan-pà-sǒm yàang diaw|There’s just one ingredient missing.
k_nomkon|ขนมปังใส่นมข้นอร่อยดี|kà-nǒm-bpang sài nom-kôn à-ròi dee|Bread with condensed milk is really good.
k_nomkon|นมข้นกระป๋องนี้เปิดยังไง|nom-kôn grà-bpǒhng née bpòed yang-ngai|How do you open this tin of condensed milk?
k_chaayen|วันนี้กินชาเย็นไปสามแก้ว|wan-née gin chaa-yen bpai sǎam gâew|I’ve had three iced teas today.
k_chaayen|ชาเย็นร้านนี้หวานมาก|chaa-yen ráan née wǎan mâag|The iced tea here is very sweet.
k_gaafaedam|กาแฟดำไม่ใส่น้ำตาลครับ|gaa-fae-dam mâi sài nám-dtaan khráb|A black coffee, no sugar.
k_gaafaedam|เขากินแต่กาแฟดำ|kǎo gin dtàe gaa-fae-dam|They only ever drink black coffee.
k_googoo|โกโก้ร้อนหรือเย็นคะ|goh-gôh róhn rǔe yen khá|Would you like your cocoa hot or iced?
k_googoo|โกโก้แก้วนี้ไม่หวานเลย|goh-gôh gâew née mâi wǎan loei|This cocoa isn’t sweet at all.
k_dtuang|ตวงแป้งให้หน่อย|dtuang bpâeng hâi nòi|Measure out the flour for me, would you?
k_dtuang|แม่ไม่เคยตวงอะไรเลย|mâe mâi koei dtuang à-rai loei|My mum never measures anything.
k_gluea|ขอเกลือหน่อยครับ|kǒh gluea nòi khráb|Could I have the salt?
k_gluea|เกลือกับน้ำตาลเหมือนกันมาก|gluea gàb nám-dtaan mǔean-gan mâag|Salt and sugar look so alike.
k_dtangraakaa|ตั้งราคาสูงไปคนไม่ซื้อ|dtâng-raa-kaa sǔung bpai khon mâi súe|Set the price too high and people won’t buy.
k_dtangraakaa|ใครตั้งราคาเมนูนี้|krai dtâng-raa-kaa may-nuu née|Who set the price for this one?
k_kaidee|หน้าร้อนน้ำแข็งขายดี|nâa róhn nám-kǎeng kǎai-dee|Ice sells well in the hot season.
k_kaidee|แบบไหนขายดีที่สุดครับ|bàeb nǎi kǎai-dee têe-sùd khráb|Which kind sells best?
k_rotchaat|รสชาติเหมือนที่แม่ทำเลย|ród-châad mǔean têe mâe tam loei|It tastes just like my mum’s.
k_rotchaat|ผมชอบรสชาตินี้ครับ|phǒm chôhb ród-châad née khráb|I like this flavour.
k_krueangdueem|เครื่องดื่มรวมในราคาแล้วค่ะ|krûeang-dùem ruam nai raa-kaa láew khâ|Drinks are included in the price.
k_krueangdueem|เครื่องดื่มแก้วนี้ชื่ออะไรครับ|krûeang-dùem gâew née chûe à-rai khráb|What’s this drink called?
k_kukgii|ใครกินคุกกี้หมด|krai gin kúg-gêe mòd|Who ate all the biscuits?
k_kukgii|คุกกี้อบใหม่ๆหอมจัง|kúg-gêe òb mài-mài hǒhm jang|Freshly baked biscuits smell so good.
k_kruasohng|ครัวซองต์ชิ้นละเท่าไหร่ครับ|krua-sohng chín lá tâo-rài khráb|How much is a croissant?
k_kruasohng|ครัวซองต์เนยเยอะมาก|krua-sohng noei yóe mâag|There’s a lot of butter in a croissant.
k_paai|พายร้อนๆระวังลวกปากนะ|paai róhn-róhn rá-wang lûag bpàag ná|The pie’s hot. Don’t burn your mouth.
k_paai|เอาพายกล้วยสองชิ้นครับ|ao paai glûay sǒng chín khráb|Two pieces of banana pie, please.
k_dtaoop|เตาอบเล็กไปใส่ไก่ไม่ได้|dtao-òb lég bpai sài gài mâi dâai|The oven’s too small to fit a chicken.
k_dtaoop|ลืมปิดเตาอบหรือเปล่า|luem bpìd dtao-òb rǔe bplào|Did you forget to turn the oven off?
k_bpaeng|แป้งถุงนี้หมดอายุแล้ว|bpâeng tǔng née mòd-aa-yú láew|This bag of flour is out of date.
k_bpaeng|มีแป้งติดหน้าอยู่นะ|mee bpâeng dtìd nâa yùu ná|You’ve got flour on your face.
k_noei|ใส่เนยน้อยหน่อยก็ได้|sài noei nói nòi gôh-dâai|You can put in a bit less butter.
k_noei|เนยก้อนนี้แข็งมาก|noei gôhn née kǎeng mâag|This block of butter is very hard.
k_op|อบนานไปเลยไหม้|òb naan bpai loei mâi|I baked it too long, so it burnt.
k_op|ป้าอบขนมทุกเช้า|bpâa òb kà-nǒm túg cháo|Auntie bakes every morning.
k_yaangla|คุกกี้กับพายอย่างละชิ้นครับ|kúg-gêe gàb paai yàang-lá chín khráb|One biscuit and one piece of pie, please.
k_yaangla|ซื้อมาอย่างละนิด|súe maa yàang-lá níd|I bought a little of each.
k_jamnuan|จำนวนไม่ตรงกับใบเสร็จ|jam-nuan mâi dtrong gàb bai-sèd|The number doesn’t match the receipt.
k_jamnuan|จำกัดจำนวนคนละสองชิ้น|jam-gàd jam-nuan khon lá sǒng chín|It’s limited to two pieces each.
k_lueaa|เหลือเงินยี่สิบบาท|lǔea ngoen yêe-sìb bàad|I’ve got twenty baht left.
k_lueaa|กินไม่หมดเหลือเยอะเลย|gin mâi mòd lǔea yóe loei|We couldn’t finish it. There’s loads left.
k_yokloek|ขอยกเลิกออเดอร์นี้ครับ|kǒh yóg-lôeg oh-dôe née khráb|I’d like to cancel this order.
k_yokloek|ฝนตกหนักเลยยกเลิก|fǒn dtòg nàg loei yóg-lôeg|It rained hard, so it was cancelled.
k_glohng|กล่องนี้ใส่อะไร|glòhng née sài à-rai|What’s in this box?
k_glohng|ขอกล่องใหญ่กว่านี้ครับ|kǒh glòhng yài gwàa née khráb|Could I have a bigger box than this?
k_dtruat|ตรวจดูก่อนเซ็นนะครับ|dtrùad duu gòhn sen ná khráb|Check it before you sign.
k_dtruat|หมอตรวจแล้วไม่เป็นอะไร|mǒh dtrùad láew mâi bpen à-rai|The doctor checked and it’s nothing.
k_kwaamsaaat|ร้านนี้ได้คะแนนความสะอาดเต็ม|ráan née dâai ká-naen kwaam-sà-àad dtem|This place got full marks for cleanliness.
k_kwaamsaaat|เจ้าหน้าที่ดูความสะอาดก่อนเลย|jâo-nâa-têe duu kwaam-sà-àad gòhn loei|Cleanliness is the first thing the officer looks at.
k_tangdak|ถังดักไขมันเต็มแล้วครับ|tǎng-dàg-kǎi-man dtem láew khráb|The grease trap is full.
k_tangdak|ใครจะล้างถังดักไขมัน|krai jà láang tǎng-dàg-kǎi-man|Who’s going to clean the grease trap?
k_pubprakohb|ผู้ประกอบการต้องเซ็นเองค่ะ|pûu-bprà-gòhb-gaan dtông sen ayng khâ|The business owner has to sign it in person.
k_pubprakohb|กรอกชื่อผู้ประกอบการตรงนี้ค่ะ|gròhg chûe pûu-bprà-gòhb-gaan dtrong-née khâ|Fill in the business owner’s name here.
k_bairabrohng|ลาป่วยต้องมีใบรับรองแพทย์|laa-bpùay dtông mee bai-ráb-rohng-pâed|You need a medical certificate to take sick leave.
k_bairabrohng|ขอใบรับรองแพทย์ด้วยได้ไหมครับ|kǒh bai-ráb-rohng-pâed dûay dâai mái khráb|Could I have a medical certificate as well?
k_paan|ตรวจร้านผ่านไหมครับ|dtrùad ráan pàan mái khráb|Did the shop pass its inspection?
k_paan|รถเมล์ผ่านหน้าบ้านเลย|ród may pàan nâa bâan loei|The bus goes right past the house.
k_kaabprab|จอดตรงนี้เสียค่าปรับนะ|jòhd dtrong-née sǐa kâa-bpràb ná|You’ll get a fine if you park here.
k_kaabprab|ค่าปรับห้าร้อยแน่ะ|kâa-bpràb hâa rói nâe|The fine was five hundred, would you believe.
k_hamsuup|ห้ามสูบบุหรี่ในร้านนะครับ|hâam-sùub-bù-rèe nai ráan ná khráb|No smoking in the shop, please.
k_hamsuup|เห็นป้ายห้ามสูบบุหรี่ไหม|hěn bpâai hâam-sùub-bù-rèe mái|Can you see the no-smoking sign?
k_tungmue|ใส่ถุงมือล้างจานไหม|sài tǔng-mue láang jaan mái|Do you wear gloves to wash up?
k_tungmue|ถุงมือหายไปข้างหนึ่ง|tǔng-mue hǎai bpai kâang nùeng|One of my gloves has gone missing.
k_paaganbpuean|ใส่ผ้ากันเปื้อนก่อนทำครัว|sài pâa-gan-bpûean gòhn tam krua|Put an apron on before you cook.
k_paaganbpuean|ผ้ากันเปื้อนเปื้อนหมดแล้ว|pâa-gan-bpûean bpûean mòd láew|The apron’s covered in stains.
k_malaengsaap|กรี๊ดแมลงสาบบินได้|gréed má-laeng-sàab bin dâai|Eek! The cockroach can fly.
k_malaengsaap|แมลงสาบอยู่ใต้ตู้เย็น|má-laeng-sàab yùu dtâi dtûu-yen|There’s a cockroach under the fridge.
k_bprabbprung|ต้องปรับปรุงตรงไหนบ้างครับ|dtông bpràb-bprung dtrong nǎi bâang khráb|What needs to be improved?
k_bprabbprung|เขากำลังปรับปรุงห้องน้ำ|kǎo gam-lang bpràb-bprung hôhng-náam|They’re doing up the bathroom.
k_dtohkiw|ต่อคิวนานไหมครับ|dtòh-kiw naan mái khráb|Is it a long queue?
k_dtohkiw|อย่าแซงต่อคิวก่อนครับ|yàa saeng dtòh-kiw gòhn khráb|Don’t push in. Join the queue first.
k_faidap|ไฟดับอีกแล้วเหรอ|fai-dàb ìig láew rǒe|Has the power gone off again?
k_faidap|ไฟดับแอร์เลยไม่ติด|fai-dàb ae loei mâi dtìd|The power’s off, so the air con isn’t working.
k_breekgoe|ลองดูที่เบรกเกอร์ก่อน|lohng duu têe bràyg-gôe gòhn|Try checking the circuit breaker first.
k_breekgoe|ปิดเบรกเกอร์ก่อนซ่อมนะ|bpìd bràyg-gôe gòhn sôhm ná|Turn the breaker off before you repair it.
k_ngoenyoi|เตรียมเงินย่อยไว้ด้วยนะ|dtriam ngoen-yôi wái dûay ná|Have some small change ready.
k_ngoenyoi|ไม่มีเงินย่อยเลยครับ|mâi mee ngoen-yôi loei khráb|I haven’t got any small change.
k_qr|ขอคิวอาร์โค้ดหน่อยครับ|kǒh kiw-aa-kóhd nòi khráb|Could I have the QR code?
k_qr|สแกนคิวอาร์โค้ดนี้ไม่ได้|sà-gaen kiw-aa-kóhd née mâi dâai|This QR code won’t scan.
k_roek|รอฤกษ์ก่อนค่อยย้าย|roh rôeg gòhn kôi yáai|We’ll wait for the lucky time to move in.
k_roek|แม่ไปหาฤกษ์ที่วัด|mâe bpai hǎa rôeg têe wád|Mum went to the temple to get a lucky time.
k_dtadribbin|ตัดริบบิ้นแล้วถ่ายรูปกัน|dtàd-ríb-bîn láew tàai rûub gan|Cut the ribbon, then let’s take a photo.
k_dtadribbin|กรรไกรอยู่ไหนจะตัดริบบิ้นแล้ว|gan-grai yùu nǎi jà dtàd-ríb-bîn láew|Where are the scissors? It’s time to cut the ribbon.
k_ohdoe|ออเดอร์นี้ของโต๊ะไหน|oh-dôe née kǒhng dtó nǎi|Which table is this order for?
k_ohdoe|รับออเดอร์เลยไหมคะ|ráb oh-dôe loei mái khá|Shall I take your order now?
k_soef|เสิร์ฟน้ำก่อนนะ|sòef náam gòhn ná|Serve the water first.
k_soef|ใครเสิร์ฟโต๊ะลุง|krai sòef dtó lung|Who’s serving Uncle’s table?
k_taad|ถาดนี้ร้อนระวังนะ|tàad née róhn rá-wang ná|This tray’s hot. Be careful.
k_taad|วางแก้วบนถาดได้เลย|waang gâew bon tàad dâai loei|Just put the glasses on the tray.
k_hok|ระวังหกนะเต็มแก้วเลย|rá-wang hòg ná dtem gâew loei|Mind you don’t spill it, it’s right to the top.
k_hok|น้ำหกเช็ดก่อนเดี๋ยวลื่น|náam hòg chéd gòhn dǐaw lûen|There’s water on the floor. Wipe it up before someone slips.
k_panakngaan|พนักงานร้านนี้น่ารักทุกคน|pá-nág-ngaan ráan née nâa-rág túg khon|All the staff here are lovely.
k_panakngaan|รับพนักงานเพิ่มไหมครับ|ráb pá-nág-ngaan pôem mái khráb|Are you taking on more staff?
k_riiwiw|เขียนรีวิวให้ด้วยนะคะ|kǐan ree-wiw hâi dûay ná khá|Do write us a review.
k_riiwiw|รีวิวดีแต่ของจริงไม่อร่อย|ree-wiw dee dtàe kǒhng jing mâi à-ròi|The reviews were good, but the food wasn’t.
k_rohngrian|ร้องเรียนได้ที่ไหนครับ|róhng-rian dâai têe-nǎi khráb|Where can I make a complaint?
k_rohngrian|เพื่อนบ้านร้องเรียนเรื่องหมา|pûean-bâan róhng-rian rûeang mǎa|The neighbours have complained about the dog.
k_kamchom|ได้คำชมจากลูกค้าดีใจจัง|dâai kam-chom jàag lûug-káa dee-jai jang|A customer paid us a compliment. I’m so pleased.
k_kamchom|แม่ไม่ค่อยมีคำชมให้|mâe mâi kôi mee kam-chom hâi|My mum doesn’t hand out many compliments.
k_puudtiddtaam|ผู้ติดตามเพิ่มขึ้นทุกวัน|pûu-dtìd-dtaam pôem kûen túg wan|There are more followers every day.
k_puudtiddtaam|แมวตัวนี้มีผู้ติดตามเยอะมาก|maew dtua née mee pûu-dtìd-dtaam yóe mâag|This cat has a huge number of followers.
k_kohmmen|อย่าไปอ่านคอมเมนต์เลย|yàa bpai àan kohm-mén loei|Don’t go reading the comments.
k_kohmmen|มีคนคอมเมนต์ว่าร้านน่ารัก|mee khon kohm-mén wâa ráan nâa-rág|Someone commented that the shop is cute.
k_naenam|แนะนำร้านแถวนี้หน่อยครับ|náe-nam ráan tǎew-née nòi khráb|Could you recommend a place round here?
k_naenam|เพื่อนแนะนำมาครับ|pûean náe-nam maa khráb|A friend recommended it.
k_banyaagaat|บรรยากาศเงียบๆเหมาะกับการอ่านหนังสือ|ban-yaa-gàad ngîab-ngîab mòh gàb gaan àan nǎng-sǔe|It’s nice and quiet, just right for reading.
k_banyaagaat|อาหารธรรมดาแต่บรรยากาศดี|aa-hǎan tam-má-daa dtàe ban-yaa-gàad dee|The food is ordinary, but the atmosphere’s good.
k_bohrigaan|บริการจัดส่งฟรีค่ะ|boh-rí-gaan jàd-sòng free khâ|We offer free delivery.
k_bohrigaan|พนักงานบริการดีมาก|pá-nág-ngaan boh-rí-gaan dee mâag|The staff give very good service.
k_chotchoei|ร้านชดเชยให้เป็นเงิน|ráan chód-choei hâi bpen ngoen|The shop gave us money to make up for it.
k_chotchoei|มาสายเลยซื้อขนมมาชดเชย|maa sǎai loei súe kà-nǒm maa chód-choei|I was late, so I brought cake to make up for it.
k_tip|ใส่ทิปในกล่องได้เลย|sài tíb nai glòhng dâai loei|You can put the tip in the box.
k_tip|ปกติให้ทิปเท่าไหร่ครับ|bpòg-gà-dtì hâi tíb tâo-rài khráb|How much do people usually tip?
k_kaojaipit|อย่าเข้าใจผิดนะ|yàa kâo-jai-pìd ná|Don’t get the wrong idea.
k_kaojaipit|เราเข้าใจผิดกันนิดหน่อย|rao kâo-jai-pìd gan níd-nòi|We had a slight misunderstanding.
k_aep|แอบฟังอยู่เหรอ|àeb fang yùu rǒe|Were you listening in?
k_aep|ใครแอบกินเค้กในตู้เย็น|krai àeb gin kég nai dtûu-yen|Who’s been sneaking the cake in the fridge?
k_gamrai|ขายดีแต่กำไรน้อย|kǎai dee dtàe gam-rai nói|It sells well, but there’s not much profit.
k_gamrai|กำไรแก้วละห้าบาทเอง|gam-rai gâew lá hâa bàad ayng|The profit is only five baht a cup.
k_gamrai|มีกำไรแล้วไปฉลองกัน|mee gam-rai láew bpai chà-lǒhng gan|We’ve made a profit. Let’s go and celebrate.
k_kaadtun|ปีก่อนขาดทุนทั้งปี|bpee gòhn kàad-tun táng bpee|We made a loss all last year.
k_kaadtun|เดือนแรกขาดทุนเป็นเรื่องปกติ|duean râeg kàad-tun bpen rûeang bpòg-gà-dtì|It’s normal to make a loss in the first month.
k_yohdkaai|ยอดขายตกเพราะฝน|yôhd-kǎai dtòg próh fǒn|Sales are down because of the rain.
k_yohdkaai|ปิดร้านแล้วค่อยดูยอดขาย|bpìd ráan láew kôi duu yôhd-kǎai|We’ll look at the takings once we’ve closed.
k_yohdkaai|ยอดขายดีแต่ต้นทุนสูง|yôhd-kǎai dee dtàe dtôn-tun sǔung|Sales are good, but costs are high.
k_paasii|ยื่นภาษีหรือยัง|yûen paa-sěe rǔe yang|Have you done your tax return yet?
k_paasii|หักภาษีแล้วเหลือนิดเดียว|hàg paa-sěe láew lǔea níd-diaw|After tax there’s hardly anything left.
k_paasii|เรื่องภาษีถามนักบัญชีดีกว่า|rûeang paa-sěe tǎam nág-ban-chee dee gwàa|It’s better to ask an accountant about tax.
k_kaajaang|ค่าจ้างวันละเท่าไหร่ครับ|kâa-jâang wan lá tâo-rài khráb|How much is the pay per day?
k_kaajaang|ค่าจ้างออกแล้วไปกินกัน|kâa-jâang òhg láew bpai gin gan|I’ve been paid. Let’s go and eat.
k_kaajaang|ค่าจ้างช่างสองพันบาท|kâa-jâang châang sǒng pan bàad|The workman’s pay is two thousand baht.
k_hunsuan|หาหุ้นส่วนดีๆยากมาก|hǎa hûn-sùan dee-dee yâag mâag|It’s hard to find a good business partner.
k_hunsuan|หุ้นส่วนพี่ใจร้อนนิดหน่อย|hûn-sùan pêe jai-róhn níd-nòi|My business partner is a bit impatient.
k_hunsuan|ถามหุ้นส่วนก่อนนะ|tǎam hûn-sùan gòhn ná|Let me ask my partner first.
k_jeng|กลัวเจ๊งไหมครับ|glua jéng mái khráb|Are you scared of going bust?
k_jeng|เปิดได้สามเดือนก็เจ๊ง|bpòed dâai sǎam duean gôh jéng|It was open three months, then went bust.
k_jeng|ถ้าขาดทุนทุกเดือนเจ๊งแน่|tâa kàad-tun túg duean jéng nâe|If you lose money every month, you’ll go bust.
k_longtun|ใครลงทุนกับพี่บ้างครับ|krai long-tun gàb pêe bâang khráb|Who’s put money in with you?
k_longtun|ไม่กล้าลงทุนเยอะ|mâi glâa long-tun yóe|I don’t dare put much money in.
k_longtun|ลงทุนน้อยกำไรก็น้อย|long-tun nói gam-rai gôh nói|Put little in and you make little profit.
k_lukkaapra|ลูกค้าประจำมาทุกเช้า|lûug-káa-bprà-jam maa túg cháo|The regulars come every morning.
k_lukkaapra|ลูกค้าประจำไม่ต้องสั่งแล้ว|lûug-káa-bprà-jam mâi dtông sàng láew|Regulars don’t need to order any more.
k_lukkaapra|ลูกค้าประจำลดสิบบาทค่ะ|lûug-káa-bprà-jam lód sìb bàad khâ|Regulars get ten baht off.
k_chalohng|ฉลองอะไรกันอยู่ครับ|chà-lǒhng à-rai gan yùu khráb|What are you all celebrating?
k_chalohng|ฉลองวันเกิดกันไหม|chà-lǒhng wan-gòed gan mái|Shall we celebrate your birthday?
k_chalohng|สอบผ่านแล้วต้องฉลอง|sòhb pàan láew dtông chà-lǒhng|You passed your exam. That calls for a celebration.
k_saakaa|สาขานี้ปิดวันอาทิตย์|sǎa-kǎa née bpìd wan-aa-tíd|This branch is closed on Sundays.
k_saakaa|อยากเปิดสาขาสองแต่ทุนไม่พอ|yàag bpòed sǎa-kǎa sǒng dtàe tun mâi poh|I’d like to open a second branch, but there isn’t the money.
k_saakaa|เจอกันที่สาขาไหน|joe gan têe sǎa-kǎa nǎi|Which branch are we meeting at?
k_kidleek|ไม่ต้องใช้เครื่องคิดเลขหรอก|mâi dtông chái krûeang-kíd-lâyg ròhg|You don’t need a calculator for that.
k_kidleek|เครื่องคิดเลขแบตหมด|krûeang-kíd-lâyg bàed mòd|The calculator’s battery is dead.
k_kidleek|แม่ค้ากดเครื่องคิดเลขเร็วมาก|mâe-káa gòd krûeang-kíd-lâyg reo mâag|The stallholder is lightning fast on the calculator.
k_rohngrian|ไม่ต้องร้องเรียนหรอกคุยกันก่อน|mâi dtông róhng-rian ròhg kui gan gòhn|There’s no need to complain. Let’s talk first.
k_kamchom|คำชมนี้เป็นของพี่ครับ|kam-chom née bpen kǒhng pêe khráb|This compliment belongs to you.
k_puudtiddtaam|หุ่นของร้านมีผู้ติดตามแล้ว|hùn kǒhng ráan mee pûu-dtìd-dtaam láew|The shop dummy has followers now.
k_kohmmen|เขาคอมเมนต์มาตอนตีสอง|kǎo kohm-mén maa dtohn dtee sǒng|They posted that comment at two in the morning.
k_bohrigaan|ร้านนี้บริการเร็วมาก|ráan née boh-rí-gaan reo mâag|The service here is very quick.
k_tip|ทิปวันนี้ได้เท่าไหร่|tíb wan-née dâai tâo-rài|How much did we get in tips today?
k_dtadribbin|หุ้นส่วนสองคนตัดริบบิ้นพร้อมกัน|hûn-sùan sǒng khon dtàd-ríb-bîn próhm gan|The two partners cut the ribbon together.
k_kanaat|กล่องขนาดนี้พอไหมครับ|glòhng kà-nàad née poh mái khráb|Is a box this size big enough?
k_sangtam|ร้านนี้รับสั่งทำป้ายครับ|ráan née ráb sàng-tam bpâai khráb|This shop makes signs to order.
k_kaabprab|ค่าปรับจ่ายที่ไหนครับ|kâa-bpràb jàai têe-nǎi khráb|Where do I pay the fine?
k_pubprakohb|ผู้ประกอบการคือใครคะ|pûu-bprà-gòhb-gaan kue krai khá|Who is the business owner?
k_hamsuup|ตรงนี้ห้ามสูบบุหรี่ออกไปข้างนอกนะ|dtrong-née hâam-sùub-bù-rèe òhg bpai kâang-nôhg ná|No smoking here. Go outside.
k_roek|วันนี้ไม่มีฤกษ์ดีเลย|wan-née mâi mee rôeg dee loei|There’s no lucky time at all today.
k_ohdoe|จดออเดอร์ไว้ด้วยนะ|jòd oh-dôe wái dûay ná|Write the order down as well.
k_hok|ชาหกใส่สมุดหมดเลย|chaa hòg sài sà-mùd mòd loei|The tea went all over the notebook.
k_naenam|หมอแนะนำให้พักเยอะๆ|mǒh náe-nam hâi pág yóe-yóe|The doctor recommends plenty of rest.
k_chotchoei|จะชดเชยยังไงดี|jà chód-choei yang-ngai dee|How can I make it up to you?
k_aep|อย่าแอบอ่านสมุดพี่นะ|yàa àeb àan sà-mùd pêe ná|Don’t sneak a look at my notebook.
k_tun|ทุนหมดแล้วทำยังไงดี|tun mòd láew tam yang-ngai dee|The money’s all gone. What should we do?
k_panang|ผนังร้านสีอะไรดี|pà-nǎng ráan sěe à-rai dee|What colour should the café walls be?
k_dtontun|ต้นทุนขึ้นทุกเดือนเลย|dtôn-tun kûen túg duean loei|Costs go up every single month.
k_jadsong|จัดส่งถึงบ้านไหมครับ|jàd-sòng tǔeng bâan mái khráb|Do you deliver to people’s homes?
k_jaonaatii|เจ้าหน้าที่ใจดีมาก|jâo-nâa-têe jai-dee mâag|The officer was very kind.
k_jaonaatii|เจ้าหน้าที่อยู่ช่องสาม|jâo-nâa-têe yùu chôhng sǎam|The officer is at window three.
k_yuen|ยื่นวันไหนก็ได้ครับ|yûen wan nǎi gôh dâai khráb|You can hand it in any day.
k_baeb|ชอบแบบเก่ามากกว่า|chôhb bàeb gào mâag gwàa|I like the old design better.
k_op|ขนมนี้อบเองครับ|kà-nǒm née òb ayng khráb|I baked this myself.
k_panakngaan|พนักงานที่นี่ยิ้มเก่ง|pá-nág-ngaan têe-nêe yím gèng|The staff here smile a lot.`);
// Two more sentences for each word of the family story, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
y_puuyai|ผู้ใหญ่คุยกันอยู่ในบ้าน|pûu-yài kui gan yùu nai bâan|The grown-ups are talking in the house.
y_puuyai|ผู้ใหญ่นั่งก่อนนะ|pûu-yài nâng gòhn ná|Let the older people sit down first.
y_maarayaad|พูดแบบนี้ไม่มีมารยาท|pûud bàeb née mâi mee maa-rá-yâad|It’s bad manners to talk like that.
y_maarayaad|มารยาทไทยยากไหม|maa-rá-yâad tai yâag mái|Are Thai manners difficult?
y_naenamdtua|แนะนำตัวหรือยังครับ|náe-nam-dtua rǔe yang khráb|Have you introduced yourself yet?
y_naenamdtua|แนะนำตัวเป็นภาษาไทยได้ไหม|náe-nam-dtua bpen paa-sǎa tai dâai mái|Can you introduce yourself in Thai?
y_kob|คบกันมานานหรือยัง|kób gan maa naan rǔe yang|Have you been going out for long?
y_kob|เพื่อนคนนี้คบได้|pûean khon née kób dâai|He’s the kind of friend worth having.
y_sohm|วันนี้ซ้อมกี่โมงครับ|wan-née sóhm gèe mohng khráb|What time is practice today?
y_sohm|เขาซ้อมร้องเพลงทุกวัน|káo sóhm róhng playng túg wan|He practises singing every day.
y_turian|ทุเรียนลูกนี้หนักมาก|tú-rian lûug née nàg mâag|This durian is very heavy.
y_turian|โรงแรมห้ามเอาทุเรียนเข้า|rohng-raem hâam ao tú-rian kâo|The hotel doesn’t allow durian inside.
y_wai|เด็กไหว้สวยมาก|dèg wâi sǔay mâag|The child does a beautiful wai.
y_wai|ไปไหว้พระกันไหม|bpai wâi prá gan mái|Shall we go and pay our respects at the temple?
y_kaorob|ไหว้เพราะเคารพผู้ใหญ่|wâi próh kao-rób pûu-yài|People do a wai because they respect their elders.
y_kaorob|ทุกคนเคารพครูคนนี้|túg khon kao-rób kruu khon née|Everyone respects this teacher.
y_tohd|ถอดหมวกก่อนนะ|tòhd mùag gòhn ná|Take your hat off first.
y_tohd|ร้อนก็ถอดเสื้อกันหนาวสิ|róhn gôh tòhd sûea-gan-nǎao sì|If you’re hot, take your jumper off.
y_suea|เสื่อผืนนี้ใหญ่ดี|sùea pǔen née yài dee|This mat is a good size.
y_suea|เอาเสื่อไปสวนด้วยนะ|ao sùea bpai sǔan dûay ná|Take the mat to the park.
y_gom|ก้มดูใต้โต๊ะสิ|gôm duu dtâi dtó sì|Bend down and look under the table.
y_gom|ก้มนานๆแล้วเจ็บหลัง|gôm naan-naan láew jèb lǎng|My back hurts when I bend down for a long time.
y_huudtueng|พ่อเริ่มหูตึงแล้ว|pôh rôem hǔu-dtueng láew|Dad is starting to go deaf.
y_huudtueng|แมวตัวนี้หูตึงเหรอ|maew dtua née hǔu-dtueng rǒe|Is this cat hard of hearing?
y_pabpiab|ผมนั่งพับเพียบไม่เป็นครับ|phǒm nâng páb-pîab mâi bpen khráb|I can’t sit with my legs to one side.
y_pabpiab|ที่วัดต้องนั่งพับเพียบ|têe wád dtông nâng páb-pîab|At the temple you have to sit with your legs to one side.
y_neb|เหน็บกินขา ลุกไม่ได้|nèb gin kǎa. lúg mâi dâai|I’ve got pins and needles in my leg. I can’t get up.
y_neb|ขยับขาหน่อย เดี๋ยวเหน็บกิน|kà-yàb kǎa nòi. dǐaw nèb gin|Move your legs, or you’ll get pins and needles.
y_gabkaao|กับข้าวเย็นแล้ว|gàb-kâaw yen láew|The food has gone cold.
y_gabkaao|ซื้อกับข้าวกลับบ้านไหม|súe gàb-kâaw glàb bâan mái|Shall we buy some dishes to take home?
y_dtag|ตักน้ำแกงเยอะๆนะ|dtàg nám-gaeng yóe-yóe ná|Give me plenty of soup.
y_dtag|ตักเองได้เลยครับ|dtàg ayng dâai loei khráb|Help yourself.
y_chohnglaang|ใช้ช้อนกลางด้วยนะ|chái chóhn-glaang dûay ná|Use the serving spoon, please.
y_chohnglaang|ขอช้อนกลางสองคันครับ|kǒh chóhn-glaang sǒng kan khráb|Two serving spoons, please.
y_namprig|กินน้ำพริกกับผักสด|gin nám-príg gàb pàg sòd|Eat the chilli dip with fresh vegetables.
y_namprig|แม่ทำน้ำพริกทุกอาทิตย์|mâe tam nám-príg túg aa-tíd|Mum makes chilli dip every week.
y_bplaaraa|ไม่ใส่ปลาร้านะครับ|mâi sài bplaa-ráa ná khráb|No fermented fish, please.
y_bplaaraa|ปลาร้าเหม็นแต่อร่อย|bplaa-ráa měn dtàe à-ròi|Fermented fish smells, but it’s good.
y_fiimue|นี่ฝีมือใครครับ|nêe fěe-mue krai khráb|Whose work is this?
y_fiimue|ช่างคนนี้ฝีมือดี|châang khon née fěe-mue dee|This repairman is good at his job.
y_chom|ครูชมผมด้วยครับ|kruu chom phǒm dûay khráb|The teacher praised me.
y_chom|ชมบ่อยๆเดี๋ยวเขาอาย|chom bòi-bòi dǐaw káo aai|If you keep praising him, he’ll be embarrassed.
y_gliang|ข้าวหมดเกลี้ยงเลย|kâaw mòd glîang loei|The rice is all gone.
y_gliang|ล้างให้เกลี้ยงนะ|láang hâi glîang ná|Wash it until it’s completely clean.
y_sohd|คนนี้โสดหรือเปล่า|khon née sòhd rǔe bplào|Is this one single?
y_sohd|เป็นโสดก็สบายดี|bpen sòhd gôh sà-baai dee|Being single is fine too.
y_jingjang|เขาทำงานจริงจังมาก|káo tam-ngaan jing-jang mâag|He takes his work very seriously.
y_jingjang|อย่าจริงจังเลย แค่เล่น|yàa jing-jang loei. kâe lên|Don’t take it seriously. It’s only a game.
y_anaakod|ไม่มีใครรู้อนาคต|mâi mee krai rúu à-naa-kód|Nobody knows the future.
y_anaakod|อนาคตอยากเปิดร้านอาหาร|à-naa-kód yàag bpòed ráan aa-hǎan|I’d like to open a restaurant one day.
y_laan|หลานมาหาทุกวันเสาร์|lǎan maa hǎa túg wan-sǎo|My grandchildren come to see me every Saturday.
y_laan|หลานสาวผมอายุห้าขวบ|lǎan-sǎao phǒm aa-yú hâa kùab|My niece is five years old.
y_saew|อย่าแซวกันสิ|yàa saew gan sì|Don’t tease.
y_saew|เพื่อนแซวผมทั้งวัน|pûean saew phǒm táng wan|My friends teased me all day.
y_kiiaai|ตอนแรกเขาขี้อายมาก|dtohn-râeg káo kêe-aai mâag|He was very shy at first.
y_kiiaai|แมวตัวนี้ขี้อาย|maew dtua née kêe-aai|This cat is shy.
y_bplianrueang|อย่าเปลี่ยนเรื่องสิ|yàa bplìan-rûeang sì|Don’t change the subject.
y_bplianrueang|เขาเปลี่ยนเรื่องเร็วมาก|káo bplìan-rûeang reo mâag|He changed the subject very quickly.
y_kwaamlab|บอกความลับให้ฟังไหม|bòhg kwaam-láb hâi fang mái|Shall I tell you a secret?
y_kwaamlab|เรื่องนี้ไม่ใช่ความลับ|rûeang née mâi châi kwaam-láb|It isn’t a secret.
y_dtohndeg|ตอนเด็กผมกลัวผี|dtohn-dèg phǒm glua pěe|I was scared of ghosts as a child.
y_dtohndeg|ตอนเด็กอยู่ต่างจังหวัด|dtohn-dèg yùu dtàang-jang-wàd|I lived upcountry as a child.
y_baipad|ใบพัดหักหนึ่งใบ|bai-pád hàg nùeng bai|One of the blades is broken.
y_baipad|ระวังใบพัดนะ|rá-wang bai-pád ná|Mind the fan blades.
y_mun|หมุนไปทางขวาครับ|mǔn bpai taang kwǎa khráb|Turn it to the right.
y_mun|ล้อไม่หมุนแล้ว|lóh mâi mǔn láew|The wheel won’t turn any more.
y_sanim|มีดเล่มนี้มีสนิม|mêed lêm née mee sà-nǐm|This knife has rust on it.
y_sanim|โดนน้ำแล้วจะเป็นสนิม|dohn náam láew jà bpen sà-nǐm|It’ll rust if it gets wet.
y_puumjai|ผมภูมิใจในตัวเธอนะ|phǒm puum-jai nai dtua toe ná|I’m proud of you.
y_puumjai|แม่ภูมิใจในลูกมาก|mâe puum-jai nai lûug mâag|Mum is very proud of you.
y_kraaonaa|คราวหน้าผมจะทำกับข้าวเอง|kraao-nâa phǒm jà tam gàb-kâaw ayng|Next time I’ll do the cooking.
y_kraaonaa|คราวหน้าผมเลี้ยงเอง|kraao-nâa phǒm líang ayng|It’s my treat next time.`);
// Signs to read: Thai | romanised | English | place | lettering | wrong readings. Signs with the same meaning share the same English, so the progress check never offers both.
// Lettering: g station sign, b road or office sign, r warning or sale, w carved wood, n lit up at night, m marker pen on card, k chalkboard, p paper notice
// Written without spaces, as on the sign. Every symbol must be one that game/words.js teaches, or nobody will ever be shown the sign.
MORE.signs=`
นม|nom|milk|cafe|k|lom,nóg,yom
นก|nóg|birds|market|m|nom,gòg,nôhg
มีด|mêed|knives|market|m|rêed,mâag,mee
ดีมาก|dee mâag|very good (a button for rating the service)|immig|p|dtee mâag,mee mâag
ลด|lód|reduced|mall|r|ród,lom,long
ปลา|bplaa|fish|market|m|bpaa,laa,dtaa
ตาก|dtàag|Tak, a province in the north|taxi|b|bpàag,dtaa,mâag
ตลาด|dtà-làad|market|market|w|dtà-lòhd,dtà-lòg
ตลาดปลา|dtà-làad bplaa|fish market|market|b|dtà-làad yaa,dtà-lòhd bpee
ไตปลา|dtai-bplaa|fish-innards sauce, for a hot southern curry|market|m|dtaa bplaa,kài bplaa
น่าน|nâan|Nan, a province in the north|taxi|b|nâa,mâan,nân
ม่าน|mâan|curtains|mall|w|nâan,bâan,mâag
ไก่|gài|chicken|food|m|kài,bpai,gàe
ตราด|dtràad|Trat, a province in the east|taxi|b|dtà-làad,dtàag,dtraa
ยา|yaa|medicine|pharm|g|yaai,naa,dtaa
ยาดม|yaa-dom|nasal inhaler|pharm|p|yaa-lom,yaa dam
ยาลดกรด|yaa lód gròd|antacid, for an upset stomach|pharm|p|yaa lód kâi,yaa lód ùan
ออก|òhg|way out|super|g|òg,bòhg,ròhg
อร่อย|à-ròi|delicious|food|n|à-rai,rói,nói
ยาอม|yaa om|throat lozenges|pharm|p|yaa-dom,yaa-lom
ร้อน|róhn|hot|cafe|k|ráan,nohn,gòhn
ดอกไม้|dòhg-mái|flowers|market|w|dtôn-mái,nòh-mái
ต้นไม้|dtôn-mái|plants|market|m|dòhg-mái,nòh-mái
ร้านดอกไม้|ráan dòhg-mái|flower shop|market|w|ráan dtôn-mái,bâan dòhg-mái
ร้านยา|ráan yaa|pharmacy|pharm|g|ráan chaa,bâan yaai,ráan yaang
ไก่ต้ม|gài dtôm|boiled chicken|food|m|kài dtôm,gài gròhb
ปลาร้า|bplaa-ráa|fermented fish|market|m|bplaa yâang,bplaa nâa
ลง|long|way down|bts|g|lom,lód,ngong
ยาง|yaang|tyres|garage|b|yaa,yaao,naang
ตรายาง|dtraa-yaang|rubber stamps|market|w|dtaa-raang,ráan yaang
ไก่ย่าง|gài yâang|grilled chicken|food|n|kài yâang,gài dtôm
ปลาย่าง|bplaa yâang|grilled fish|food|m|bpàa yaang,bplaa-ráa
บางนา|baang-naa|Bang Na, an area and BTS station|bts|b|bâan naa,baang-bua,baang-yai
บางบอน|baang-bohn|Bang Bon, a district|taxi|b|baang-mód,baang-bua
บางกอกน้อย|baang-gòhg-nói|Bangkok Noi, a district|taxi|b|baang-gòhg-yài,bâan nôhg nói
บ่อตกปลา|bòh dtòg bplaa|fishing pond|farm|m|bòh líang bplaa,bòh dàg bplaa
ไก่อบ|gài òb|roast chicken|super|p|kài òb,gài gròhb,gài dtôm
ว่าง|wâang|free; not in use|mall|g|bâang,yâang,wâa
ไม่ว่าง|mâi wâang|busy; in use|mall|r|mâi yâang,mâi wǎan
นวด|nûad|massage|massage|n|bpùad,dùan,ùad
กล้วย|glûay|bananas|market|m|dûay,glua
ยาแก้ปวด|yaa-gâe-bpùad|painkillers|pharm|p|yaa-gâe-ai,yaa-gâe-páe
เปลี่ยนยาง|bplìan yaang|tyres changed|garage|b|bplìan taang,bpà yaang
เตารีด|dtao-rêed|irons|super|p|dtao-òb,dtao-tàan
เบเกอรี่|bay-goe-rêe|bakery|cafe|w|bàed-dtoe-rêe,kae-loh-rêe
ขาย|kǎai|for sale|condo|r|kǎaw,kǎa,yaai
ขายดี|kǎai dee|selling well|cafe|k|kǎai yaa,kǎaw dee
ร้านขายยา|ráan kǎai yaa|pharmacy|pharm|g|ráan kǎai chaa,ráan kǎai yaang
เข้า|kâo|way in|super|g|kâaw,kài,gào
ขาเข้า|kǎa kâo|arrivals; into town|taxi|b|kǎa òhg,kǎai kâaw
ขาออก|kǎa òhg|departures; out of town|taxi|b|kǎa kâo,kǎai òhg
ไข่|kài|eggs|market|m|gài,kǎai,kâo
ไข่ต้ม|kài dtôm|boiled eggs|food|k|gài dtôm,kài-daao
ไข่เยี่ยวม้า|kài-yîaw-máa|century eggs (dark preserved eggs)|super|p|kài jiaw mǔu,kài-daao mǔu
ข้าวต้ม|kâaw-dtôm|rice soup|food|n|kâaw bplào,kâaw mòg
ข้าวเปล่า|kâaw bplào|plain rice|food|k|kâaw-dtôm,kâaw gào
ขนม|kà-nǒm|snacks and sweets|super|b|kà-nàad,kà-nǔn
ขายบ้าน|kǎai bâan|house for sale|hdoor|r|glàb bâan,kâo bâan
ขายด่วน|kǎai dùan|for sale, urgent|condo|r|sòng dùan,kǎai dee
ขายแล้ว|kǎai láew|sold|condo|r|kâo láew,kǎai maew
แว่นตา|wâen-dtaa|glasses|mall|b|waew-dtaa,wâa dtaa
แบตเตอรี่|bàed-dtoe-rêe|batteries|garage|r|bay-goe-rêe,lóhd-dtoe-rêe
ยาแก้ไอ|yaa-gâe-ai|cough medicine|pharm|p|yaa-gâe-bpùad,yaa-gâe-páe
ปู|bpuu|crab|market|m|duu,nguu,bpee
ดูดวง|duu duang|fortune telling|market|n|duu daao,duu dtua
ลูกอม|lûug-om|boiled sweets|super|p|lûug óhd,lûug mǎa
สด|sòd|fresh|market|m|sòb,mòd,lód
นมสด|nom sòd|fresh milk|cafe|k|nom mòd,nom yen
ปลาสด|bplaa sòd|fresh fish|market|m|bplaa mòd,bplaa sôm
ตลาดสด|dtà-làad sòd|fresh-food market|market|b|dtà-làad nád,dtà-làad náam
ส้ม|sôm|oranges|market|m|sôhm,sòng
ส่งด่วน|sòng dùan|express delivery|condo|r|kǎai dùan,sùan dtua
สายสีแดง|sǎai sěe daeng|the Red Line|bts|r|sǎai sěe tohng,sǎai sěe dam
สายสีเขียว|sǎai sěe kǐaw|the Green Line|bts|g|sǎai sěe tohng,sǎai sěe kǎaw
สยาม|sà-yǎam|Siam, an area and BTS station|bts|b|sà-nǎam,sǎam,sà-mǎi
สีลม|sěe-lom|Si Lom, a road|bts|b|sěe sôm,sěe dam
ไส้กรอก|sâi-gròhg|sausages|super|p|sâi-grohng,sài gròhb
เสีย|sǐa|out of order|condo|p|sǔea,sǐang,sěe
หมด|mòd|sold out|food|k|sòd,lód,hòd
ห้ามเข้า|hâam kâo|no entry|hospital|r|hâam kǎai,hâam jàb
ห้ามรบกวน|hâam rób-guan|do not disturb|condo|r|hâam róhng playng,hâam róhng hâi
หมูสด|mǔu sòd|fresh pork|market|m|mǔu sàb,mǔu yâang
หมูแดง|mǔu daeng|red roast pork|food|w|mǔu yâang,mǔu dêng
ห้องว่าง|hôhng wâang|rooms available|condo|g|kǒhng-wâang,hôhng lâang
ห้องยา|hôhng yaa|where the hospital gives out medicine|hospital|g|hôhng yài,hôhng-náam
อาหาร|aa-hǎan|food|super|b|aa-kaan,tá-hǎan
ร้านอาหาร|ráan aa-hǎan|restaurant|food|w|raai-gaan aa-hǎan,jaan aa-hǎan
รายการอาหาร|raai-gaan aa-hǎan|menu|food|k|ráan aa-hǎan,raai-ngaan aa-hǎan
ขนมหวาน|kà-nǒm wǎan|desserts|cafe|k|kà-nǒm jeen,kà-nǒm-bpang
ห้ามเลี้ยวขวา|hâam líaw kwǎa|no right turn|taxi|r|hâam líaw sáai,hâam líang kwaai
สายไหม|sǎai-mǎi|candyfloss|market|n|sǔay mái,sài mái
ข้าวเหนียว|kâaw-nǐaw|sticky rice|market|m|kâaw kǐaw,kâaw gào
รับบัตร|ráb bàd|take a ticket (going into a car park)|mall|b|ráb dtàd,gèb bàd
ตัดแว่น|dtàd wâen|glasses made|mall|b|dtàd phǒm,dtàd sùud
ตลาดนัด|dtà-làad nád|street market held on set days|market|n|dtà-làad náam,dtà-làad sòd
อาหารตามสั่ง|aa-hǎan dtaam sàng|food cooked to order|food|r|aa-hǎan sǎam yàang,aa-hǎan dtaam wan
สั่งกลับบ้าน|sàng glàb bâan|order to take away|cafe|k|sòng glàb bâan,nâng glâi bâan
หน้ากากอนามัย|nâa-gàag à-naa-mai|face masks|pharm|p|pâa à-naa-mai,nâa-gàag dam-náam
ทางออก|taang òhg|way out|bts|g|taang kâo,taang yâeg
ทางเข้า|taang kâo|way in|temple|g|taang òhg,taang gào,taang kwǎa
ทางลง|taang long|way down|bts|g|taang dtrong,taang kûen
ทางม้าลาย|taang-máa-laai|zebra crossing|taxi|b|taang maa bâan,taang maa dtà-làad
ทองหล่อ|tohng-lòh|Thong Lo, an area and BTS station|bts|b|klohng-dtoei,sǒng lóh
ร้านทอง|ráan tohng|gold shop|market|r|ráan dohng,ráan kǒhng
นวดไทย|nûad tai|Thai massage|massage|w|nûad táao,nûad lài
ทางด่วน|taang-dùan|expressway|taxi|b|taang dtan,taang doen
สั่งที่นี่|sàng têe-nêe|order here|cafe|k|sòng têe-nêe,nâng têe-nêe
เย็น|yen|iced|cafe|k|bpen,len,hěn
เต็ม|dtem|full|mall|r|kem,dtôm,dèg
เห็ด|hèd|mushrooms|market|m|bpèd,hěn,dèg
นมเย็น|nom yen|iced pink milk|cafe|k|nom sòd,lom yen
เส้นเล็ก|sên lég|thin rice noodles|kitchen|k|sên yài,sên mèe
ลดราคา|lód raa-kaa|sale: prices cut|mall|r|kûen raa-kaa,bòhg raa-kaa
ค่าเข้า|kâa kâo|entrance fee|temple|w|kǎa kâo,kâa-châo
คลองเตย|klohng-dtoei|Khlong Toei, a district|bts|b|klohng-dtan,klohng-sǎan
รับสมัครงาน|ráb sà-màg ngaan|staff wanted|cafe|r|ráb jàd ngaan,ráb sà-màg rian
เค้ก|kég|cake|cafe|w|kem,lég,dèg
แคบหมู|kâeb-mǔu|pork crackling|market|m|kǎa mǔu,kâaw mǔu
ขยะ|kà-yà|rubbish|condo|g|rá-yá,kà-nǒm,chá-ná
ประตู|bprà-dtuu|gate; door|bts|b|bprà-gan,bprà-maan
มะม่วง|má-mûang|mangoes|market|m|má-naao,sěe mûang
มะนาว|má-naao|limes|market|m|mâi nǎao,má-práao
มะละกอ|má-lá-goh|papaya|market|m|má-gòhg,má-lí
ระวัง|rá-wang|be careful|condo|r|rá-kang,rá-yohng,rá-wàang
ระวังพื้นต่างระดับ|rá-wang púen dtàang rá-dàb|careful: uneven floor|bts|r|rá-wang púen lûen,rá-wang taang dtàang bprà-têed
จองแล้ว|johng láew|reserved|food|p|jòhd láew,jàai láew
ห้ามจอด|hâam jòhd|no parking|condo|r|hâam johng,hâam jàb
จุดรับส่ง|jùd ráb sòng|pick-up and drop-off point|hospital|b|jòhd láew sòng,jàd sòng dùan
จ่ายยา|jàai yaa|medicines given out here|clinic|g|jàai láew,hǎa yaa
อาหารเจ|aa-hǎan jay|food with no meat, for the vegetarian festival|food|r|aa-hǎan jeen,aa-hǎan yen
ใหม่|mài|new|mall|r|hâi,nǎi,yài
ใส่ไข่|sài kài|with an egg|food|m|sài gài,kǎai kài
ห้ามใส่กางเกงขาสั้น|hâam sài gaang-gayng kǎa sân|no shorts|temple|r|hâam sài gaang-gayng kǎa yaao,hâam sài gaang-gayng yeen
สินค้าใหม่|sǐn-káa mài|new products|super|r|sǐn-káa mòd,sǐn-káa tai
เปิด|bpòed|open|cafe|g|bpìd,gòed
ปิด|bpìd|closed|cafe|r|bpòed,dtìd
คลินิก|klí-nìg|clinic|clinic|g|bpìg-níg,klaa-sìg
บัตรคิว|bàd-kiw|queue tickets|bank|b|dtàd kiw,bàd dtem
แลกเงิน|lâeg ngoen|money changed|bank|b|jàeg ngoen,jàai ngoen
จ่ายเงิน|jàai ngoen|pay here|super|b|dâai ngoen,lâeg ngoen
ห้ามทิ้งขยะ|hâam tíng kà-yà|no dumping rubbish|condo|r|hâam gèb kà-yà,hâam tíng kà-nǒm
เงินสด|ngoen-sòd|cash|super|p|ngoen mòd,ngoen-duean
ล้างมือ|láang mue|wash your hands|hospital|b|láang mǔu,láang mêed
เครื่องดื่ม|krûeang-dùem|drinks|cafe|k|krûeang-bin,krûeang-bpàn
ระวังลื่น|rá-wang lûen|careful: slippery|super|r|rá-wang lûead,rá-wang ruea
ท่าเรือ|tâa-ruea|pier|taxi|b|tâa ród,hǎa ruea
เสื้อยืด|sûea-yûed|T-shirts|mall|m|sǔea yuen,sûea yeen
เนื้อย่าง|núea yâang|grilled beef|food|n|mǔu yâang,núea nûm
ตรวจคนเข้าเมือง|dtrùad khon kâo mueang|immigration|immig|b|dtrùad kǒhng kâo mueang,dtam-rùad nai mueang
พักเที่ยง|pág tîang|closed for lunch|immig|p|pàg yâang,pág têe-nêe
ห้ามพิง|hâam ping|do not lean here|bts|r|hâam tíng,hâam bpîng,hâam ying
กะเพรา|gà-prao|stir-fry with holy basil|food|k|grà-bpǎo,má-práao
สะพานควาย|sà-paan-kwaai|Saphan Khwai, an area and BTS station|bts|b|sà-paan-dtàag-sǐn,sà-paan kwǎa
ชาเย็น|chaa yen|Thai iced tea|cafe|k|chaam yen,chaa róhn
ให้เช่า|hâi châo|for rent|condo|g|hâi kâo,hâi kâaw
บ้านเช่า|bâan châo|house for rent|hdoor|r|bâan gào,bâan rao
ชาย|chaai|men|mall|b|chaa,yaai,sǎai
ชำระเงิน|cham-rá ngoen|pay here|bank|b|chûay ráb ngoen,chá-ná ngoen
ห้องน้ำ|hôhng-náam|toilets|mall|b|hôhng nohn,hôhng yaa
น้ำแข็ง|nám-kǎeng|ice|market|b|nám gaeng,nám daeng
น้ำดื่ม|nám-dùem|drinking water|gym|b|nám-sôm,nám daeng
ส้มตำ|sôm-dtam|papaya salad|market|m|sôm-oh,sěe dam
ตลาดน้ำ|dtà-làad náam|floating market|taxi|b|dtà-làad nád,dtà-làad bplaa
นวดน้ำมัน|nûad nám-man|oil massage|massage|n|bpám nám-man,nûad nâa
หยุด|yùd|stop|taxi|r|yòd,jùd,dùud
อ่อนนุช|òhn-núd|On Nut, an area and BTS station|bts|b|òhn nûm,nohn yùd
ห้ามสูบบุหรี่|hâam sùub bù-rèe|no smoking|gym|r|hâam súe bù-rèe,hâam sùub nám
ปิดปรับปรุง|bpìd bpràb-bprung|closed for improvements|gym|p|bpìd bprà-dtuu,bpìd bprà-chum
สุขา|sù-kǎa|toilets|gym|b|sǎa-kǎa,sùg láew
ผลัก|plàg|push|bank|b|pàg,lág,pàd
ตัดผม|dtàd phǒm|haircuts|salon|r|dàd phǒm,sà phǒm
ผัดไทย|pàd-tai|Thai fried noodles|food|n|pàd pàg,nûad tai
ผลไม้|pǒn-lá-mái|fruit|market|m|dòhg-mái,phǒm mái
ผู้ป่วยนอก|pûu-bpùay nôhg|out-patients|hospital|b|pûu-bpùay nai,pûu-bpùay nàg
รับรีดผ้า|ráb rêed pâa|ironing done|condo|m|ráb dtàd pâa,ráb láang pâa
โรงแรม|rohng-raem|hotel|taxi|n|rohng-rian,rohng-ngaan
โรงพยาบาล|rohng-pá-yaa-baan|hospital|hospital|b|hôhng pá-yaa-baan,naang pá-yaa-baan
โปรโมชั่น|bproh-moh-chân|special offer|super|r|bproh-graem,bproh-fai
คอนโดให้เช่า|kohn-doh hâi châo|condo for rent|condo|g|kohn-doh hâa chán,kohn-doh hâi kâo
ดึง|dueng|pull|bank|b|dùeg,tǔeng,dtueng
ขึ้น|kûen|way up|bts|g|kuen,lûen,kon
ทางขึ้น|taang kûen|way up|bts|g|taang lûen,taang long
ที่จอดรถ|têe jòhd ród|car park|mall|b|têe jòhd ruea,têe láang ród
ล้างรถ|láang ród|car wash|garage|b|yaang ród,kâang ród
กลับรถ|glàb ród|U-turn|taxi|b|kàb ród,lâeg ród
สอนขับรถ|sǒhn kàb ród|driving lessons|taxi|r|khon kàb ród,sòhb kàb ród
ห้ามถ่ายรูป|hâam tàai-rûub|no photos|temple|r|hâam kǎai rûub,hâam wâad rûub
ห้ามใช้มือถือ|hâam chái mue-tǔe|no mobile phones|bank|r|hâam súe mue-tǔe,hâam jàb mue-tǔe
สถานี|sà-tǎa-nee|station|bts|b|sà-tǎan-têe,sǎa-mee
สอบถาม|sòhb-tǎam|enquiries|immig|b|sòhb dtòg,sòng dtaam
อารีย์|aa-ree|Ari, an area and BTS station|bts|b|naa-ree,aa-rom
ล้างแอร์|láang ae|air conditioners cleaned|condo|m|sôhm ae,ráan ae
ห้ามนำสัตว์เลี้ยงเข้า|hâam nam sàd-líang kâo|no pets|mall|r|hâam nam aa-hǎan kâo,hâam hâi aa-hǎan sàd
กรุณากดกริ่ง|gà-rú-naa gòd grìng|please ring the bell|hdoor|p|gà-rú-naa yàa gòd grìng,gà-rú-naa gòd líb
กรุณารอสักครู่|gà-rú-naa roh sàg-krûu|please wait a moment|immig|b|gà-rú-naa roh khun-kruu,gà-rú-naa toh sàg kráng
กรุณาถอดรองเท้า|gà-rú-naa tòhd rohng-táao|please take off your shoes|massage|w|gà-rú-naa sài rohng-táao,gà-rú-naa kàd rohng-táao
ธนาคาร|tá-naa-kaan|bank|bank|b|tá-hǎan,aa-kaan
สวนสาธารณะ|sǔan sǎa-taa-rá-ná|public park|gym|g|hôhng-náam sǎa-taa-rá-ná,sǔan sàd
`.trim().split('\n').map(r=>{const [th,rom,en,at,look,no]=r.split('|');return {th,rom,en,at,look,no:no.split(',')}});
(MORE.gloss??=[]).push(`
nóg|นก|bird
dtai-bplaa|ไตปลา|fish-innards sauce
nâan|น่าน|Nan (a province)
mâan|ม่าน|curtain
dtràad|ตราด|Trat (a province)
gròd|กรด|acid
om|อม|suck (a sweet)
bplaa-ráa|ปลาร้า|fermented fish
yâang|ย่าง|grill
baang-naa|บางนา|Bang Na (an area)
baang-bohn|บางบอน|Bang Bon (a district)
baang-gòhg-nói|บางกอกน้อย|Bangkok Noi (a district)
bòh|บ่อ|pond
òb|อบ|bake; roast
bay-goe-rêe|เบเกอรี่|bakery
kài-yîaw-máa|ไข่เยี่ยวม้า|century egg
kâaw-dtôm|ข้าวต้ม|rice soup
kà-nǒm|ขนม|snack; sweet
dùan|ด่วน|urgent; express
wâen-dtaa|แว่นตา|glasses
wâen|แว่น|glasses
bàed-dtoe-rêe|แบตเตอรี่|battery
duang|ดวง|fortune; luck
ùu|อู่|repair garage
lûug-om|ลูกอม|boiled sweet
sôm|ส้ม|orange (the fruit)
kǐaw|เขียว|green
sěe-lom|สีลม|Si Lom (a road)
sâi-gròhg|ไส้กรอก|sausage
hâam|ห้าม|not allowed; don’t
rób-guan|รบกวน|disturb
raai-gaan|รายการ|list
sǎai-mǎi|สายไหม|candyfloss
à-naa-mai|อนามัย|hygiene; health
taang-máa-laai|ทางม้าลาย|zebra crossing
taang-dùan|ทางด่วน|expressway
tohng-lòh|ทองหล่อ|Thong Lo (an area)
tohng|ทอง|gold
hèd|เห็ด|mushroom
kâa|ค่า|cost; fee
klohng-dtoei|คลองเตย|Khlong Toei (a district)
sà-màg|สมัคร|apply
kâeb-mǔu|แคบหมู|pork crackling
kà-yà|ขยะ|rubbish
má-lá-goh|มะละกอ|papaya
dtàang|ต่าง|different
rá-dàb|ระดับ|level
jay|เจ|with no meat (vegetarian festival food)
sǐn-káa|สินค้า|goods; products
lâeg|แลก|exchange
tíng|ทิ้ง|throw away
láang|ล้าง|wash
krûeang-dùem|เครื่องดื่ม|drinks
lûen|ลื่น|slippery
tâa-ruea|ท่าเรือ|pier
sûea-yûed|เสื้อยืด|T-shirt
núea|เนื้อ|beef; meat
dtrùad|ตรวจ|check; inspect
tîang|เที่ยง|midday
ping|พิง|lean
sà-paan-kwaai|สะพานควาย|Saphan Khwai (an area)
châo|เช่า|rent
chaai|ชาย|man; male
cham-rá|ชำระ|pay (on forms and signs)
nám-dùem|น้ำดื่ม|drinking water
òhn-núd|อ่อนนุช|On Nut (an area)
sùub|สูบ|smoke (a cigarette)
bù-rèe|บุหรี่|cigarette
bpràb-bprung|ปรับปรุง|improve
sù-kǎa|สุขา|toilet (on signs)
plàg|ผลัก|push
pàd-tai|ผัดไทย|Thai fried noodles
pǒn-lá-mái|ผลไม้|fruit
pûu-bpùay|ผู้ป่วย|patient
pâa|ผ้า|cloth; clothes
rohng-raem|โรงแรม|hotel
bproh-moh-chân|โปรโมชั่น|special offer
dueng|ดึง|pull
kàb|ขับ|drive
tàai-rûub|ถ่ายรูป|take a photo
mue-tǔe|มือถือ|mobile phone
sòhb-tǎam|สอบถาม|ask; enquire
aa-ree|อารีย์|Ari (an area)
nam|นำ|bring; lead
sàd-líang|สัตว์เลี้ยง|pet
gà-rú-naa|กรุณา|please (on signs)
sàg-krûu|สักครู่|a moment
tá-naa-kaan|ธนาคาร|bank
sǎa-taa-rá-ná|สาธารณะ|public
`);
// Signs whose English could answer for each other, so they are never offered together in the progress check.
(MORE.alike??=[]).push(['reduced','sale: prices cut'],['snacks and sweets','desserts'],['medicines given out here','where the hospital gives out medicine']);
// CONTENT ONLY. "Small words": the same sentence with and without a small word, or with a different one.
// Word: Thai, romanised, what it does.
MORE.smallWords=[
 ['นะ','ná','Softens. It’s like adding “okay?” or “you know”.'],['หน่อย','nòi','Makes a request smaller: “just a little favour”.'],['สิ','sì','Pushes a little: “go on” or “of course”.'],
 ['ก็','gôh','Links to what was just said: “too”, or “well, all right”.'],['เลย','loei','Makes it stronger, or means “go right ahead”.'],['ด้วย','dûay','Adds on: “as well” or “me too”.'],
 ['จัง','jang','Lets your feeling out: “so…”.'],['เหรอ','rǒe','I’m surprised, or checking: “oh, really?”.'],['มั้ง','máng','I’m guessing: “probably”.'],
 ['แหละ','làe','That exact one: “that’s it”.'],['หรอก','ròhg','Goes with “not”. Gently puts someone right: “it isn’t, really”.'],['ล่ะ','lâ','Turns to something else: “and what about…?”.']
].map(([th,rom,en])=>({th,rom,en}));
// Item: id; w (the small word it teaches); t (food, go, home, work, friends); place (optional); s (the situation); b (the bare meaning); by:'them' when somebody else is speaking;
//   v: the versions [Thai, romanised, how it comes across]. The first is the best one for the situation; the game mixes them up.
MORE.small=[
{id:'drive',w:'ná',t:'go',s:'Your friend is driving home in heavy rain. You want to sound caring.',b:'Drive carefully.',v:[
 ['ขับดีๆ นะ','kàb dee-dee ná','Soft and caring. This is what you say to people you like.'],['ขับดีๆ','kàb dee-dee','Short, like an instruction.'],['ขับดีๆ สิ','kàb dee-dee sì','Pushes, as if you’re cross about how they drive.']]},
{id:'tomorrow',w:'ná',t:'friends',s:'You’re saying goodbye to a friend. You want a warm “see you tomorrow, okay?”',b:'See you tomorrow.',v:[
 ['เจอกันพรุ่งนี้นะ','joe gan prûng-née ná','Warm, and it checks you’ve both got the plan.'],['เจอกันพรุ่งนี้','joe gan prûng-née','A plain statement of the plan. Fine, just less warm.'],['เจอกันพรุ่งนี้มั้ง','joe gan prûng-née máng','I’m guessing. It sounds as if you might not turn up.']]},
{id:'waitshoes',w:'ná',t:'home',place:'hdoor',s:'Someone is at your door, and you can’t find your shoes. You ask them nicely to wait.',b:'Wait a moment.',v:[
 ['รอก่อนนะครับ','roh gòhn ná khráb','Soft. You’re asking for their patience.'],['รอก่อนครับ','roh gòhn khráb','Polite but brisk, like a clerk at a counter.'],['รอก่อนสิครับ','roh gòhn sì khráb','Pushes back, as if they’re rushing you.']]},
{id:'sent',w:'ná',t:'work',s:'You’ve just sent a colleague a file. She hasn’t asked, but you want to let her know in a friendly way.',b:'I’ve sent it.',v:[
 ['ส่งแล้วนะครับ','sòng láew ná khráb','A friendly heads-up: “just so you know”.'],['ส่งแล้วครับ','sòng láew khráb','A plain answer, best when someone has asked you.'],['ส่งแล้วเหรอครับ','sòng láew rǒe khráb?','Asks her whether she has sent it.']]},
{id:'stall',w:'ná',t:'food',s:'A friend is looking doubtfully at a street stall. You’ve eaten there and want to talk her round.',b:'It’s delicious.',v:[
 ['อร่อยนะ','à-ròi ná','“It’s good, you know.” Shares what you know, gently.'],['อร่อยจัง','à-ròi jang','A burst of feeling, for when you’re tasting it right now.'],['อร่อยเหรอ','à-ròi rǒe?','Asks whether it’s good, and sounds doubtful.']]},
{id:'traffic',w:'ná',t:'go',place:'taxi',by:'them',s:'You lean in at a taxi window. The driver wants to warn you about the roads in a friendly way.',b:'There’s a traffic jam.',v:[
 ['รถติดนะครับ','ród-dtìd ná khráb','A friendly warning, so you can decide.'],['รถติดจัง','ród-dtìd jang','A sigh about the traffic you’re both sitting in.'],['รถติดมั้งครับ','ród-dtìd máng khráb','Only a guess. He hasn’t seen it.']]},

{id:'chilli',w:'nòi',t:'food',place:'food',s:'The waiter is rushed off his feet. You want your request to sound as small as possible.',b:'Can I have some chilli?',v:[
 ['ขอพริกหน่อยครับ','kǒh príg nòi khráb','“Just a little favour.” Softens the asking.'],['ขอพริกครับ','kǒh príg khráb','Polite and direct. Fine, but a bit less gentle.'],['ขอพริกเลยครับ','kǒh príg loei khráb','Sounds as if you want it this minute.']]},
{id:'door',w:'nòi',t:'home',place:'condo',s:'Your arms are full of shopping. Someone is standing by the door.',b:'Open the door.',v:[
 ['เปิดประตูหน่อยครับ','bpòed bprà-dtuu nòi khráb','Turns an order into a small favour.'],['เปิดประตูครับ','bpòed bprà-dtuu khráb','Still an order, even with a polite ending.'],['เปิดประตูสิครับ','bpòed bprà-dtuu sì khráb','Impatient: “well, open it then”.']]},
{id:'gently',w:'nòi',t:'friends',place:'massage',s:'The massage hurts, but you don’t want to offend her.',b:'Gently.',v:[
 ['เบาๆ หน่อยครับ','bao-bao nòi khráb','“A bit more gently, please.” A small, polite request.'],['เบาๆ ครับ','bao-bao khráb','Clear but blunt.'],['เบาๆ สิครับ','bao-bao sì khráb','Sounds annoyed, as if you’ve already told her.']]},
{id:'noise',w:'nòi',t:'home',s:'It’s eleven at night and your neighbour’s music is loud. You want to stay on good terms.',b:'Turn the sound down.',v:[
 ['เบาเสียงหน่อยครับ','bao sǐang nòi khráb','Softens it into a request between neighbours.'],['เบาเสียงครับ','bao sǐang khráb','An order with good manners.'],['เบาเสียงสิครับ','bao sǐang sì khráb','You’ve lost patience.']]},

{id:'comein',w:'sì',t:'home',place:'hliving',s:'A shy friend is hovering at your open door. You want to wave her in warmly.',b:'Come in.',v:[
 ['เข้ามาสิ','kâo maa sì','“Come on in.” A warm little push.'],['เข้ามา','kâo maa','A bare order, like a head teacher’s office.'],['เข้ามาหน่อย','kâo maa nòi','“Come here a minute.” Sounds as if you need her for something.']]},
{id:'trysome',w:'sì',t:'food',place:'hkitchen',s:'You’ve cooked. Your friend is staring at the plate, and you’re sure he’ll love it.',b:'Taste it.',v:[
 ['ลองชิมดูสิ','lohng chim duu sì','“Go on, try it.” Cheerful and encouraging.'],['ลองชิมดู','lohng chim duu','“Have a taste.” Plain, with no push.'],['ลองชิมดูก็ได้','lohng chim duu gôh dâai','“You can try it if you like.” Doesn’t sound proud of the food.']]},
{id:'borrow',w:'sì',t:'friends',s:'A friend asks to borrow your umbrella. You’re happy to lend it.',b:'You can.',v:[
 ['ได้สิ','dâai sì','“Of course you can.” Generous, no second thoughts.'],['ได้','dâai','“Yes.” A plain answer that gives no feeling away.'],['ก็ได้','gôh dâai','“Oh, all right.” Sounds a bit unwilling.']]},
{id:'true',w:'sì',t:'friends',s:'You say you ran ten kilometres. Your friend laughs, and you insist it really happened.',b:'It’s true.',v:[
 ['จริงสิ','jing sì','“Of course it’s true.” Pushes back at the doubt.'],['จริงเหรอ','jing rǒe?','“Really?” This is what your friend would say.'],['จริงมั้ง','jing máng','“Probably true.” Not much help to your story.']]},

{id:'noodles',w:'gôh',t:'food',s:'You fancied rice, but your friend wants noodles. You’ll give in, but not very happily.',b:'Okay.',v:[
 ['ก็ได้','gôh dâai','“All right then.” You’re giving way, not jumping for joy.'],['ได้สิ','dâai sì','“Of course.” As if noodles were a favour you’re glad to do.'],['ได้เลย','dâai loei','“Go right ahead.” Gives permission with energy.']]},
{id:'newjob',w:'gôh',t:'work',s:'Someone asks about your new job. It’s all right, nothing special.',b:'It’s good.',v:[
 ['ก็ดี','gôh dee','“It’s all right.” Quiet, a bit undecided.'],['ดี','dee','“Good.” Plain and positive.'],['ดีมากเลย','dee mâag loei','“Really good.” Full of enthusiasm.']]},
{id:'metoo',w:'gôh',t:'work',s:'A colleague says she likes durian. So do you.',b:'I like it.',v:[
 ['ผมก็ชอบครับ','phǒm gôh chôhb khráb','“I like it too.” Joins your answer to hers.'],['ผมชอบครับ','phǒm chôhb khráb','“I like it.” As if she hadn’t spoken.']]},
{id:'corner',w:'gôh',t:'go',place:'taxi',s:'Your driver offers to go all the way round to your gate. You don’t mind walking the last bit.',b:'Stop here.',v:[
 ['จอดตรงนี้ก็ได้ครับ','jòhd dtrong-née gôh dâai khráb','“Here is fine too.” Easy-going.'],['จอดตรงนี้เลยครับ','jòhd dtrong-née loei khráb','“Right here, please.” Decided: this is the spot you want.'],['จอดตรงนี้ครับ','jòhd dtrong-née khráb','“Stop here, please.” Clear, with no hint that you’re being easy-going.']]},

{id:'notspicy',w:'loei',t:'food',place:'kitchen',s:'The cook asks whether it’s too hot for you. You can’t taste any chilli at all.',b:'It isn’t spicy.',v:[
 ['ไม่เผ็ดเลยครับ','mâi pèd loei khráb','“Not spicy at all.” As strong as it gets.'],['ไม่เผ็ดครับ','mâi pèd khráb','“It isn’t spicy.” A plain answer.'],['ไม่เผ็ดมั้งครับ','mâi pèd máng khráb','“Probably not spicy.” As if you hadn’t tried it.']]},
{id:'seat',w:'loei',t:'food',place:'cafe',s:'Someone points at the empty chair at your table and asks to sit. It’s free, and you’re glad to share.',b:'You can sit.',v:[
 ['นั่งได้เลยครับ','nâng dâai loei khráb','“Go right ahead.” Open and friendly.'],['นั่งก็ได้ครับ','nâng gôh dâai khráb','“You can if you want.” Not very welcoming.'],['นั่งได้มั้งครับ','nâng dâai máng khráb','“You probably can.” As if it weren’t up to you.']]},
{id:'start',w:'loei',t:'work',s:'Everyone is in the meeting room. A colleague asks whether she can begin, and you’re all ready.',b:'Start.',v:[
 ['เริ่มเลยครับ','rôem loei khráb','“Go ahead.” Gives her the green light.'],['เริ่มก็ได้ครับ','rôem gôh dâai khráb','“You can start, I suppose.” Lukewarm.'],['เริ่มสิครับ','rôem sì khráb','“Well, start then.” Can sound impatient.']]},

{id:'water',w:'dûay',t:'food',place:'food',s:'You’ve ordered your rice. As the waiter turns to go, you want to add a water.',b:'Can I have a water?',v:[
 ['ขอน้ำเปล่าด้วยครับ','kǒh nám-bplào dûay khráb','“A water as well, please.” Adds it to your order.'],['ขอน้ำเปล่าครับ','kǒh nám-bplào khráb','“A water, please.” Fine, but it doesn’t link to the rest.']]},
{id:'tagalong',w:'dûay',t:'friends',s:'Your friends are off to the night market. You’d love to join them.',b:'Go.',v:[
 ['ไปด้วย','bpai dûay','“I’m coming too.”'],['ไปสิ','bpai sì','“Go on, then.” Sends them off without you.'],['ไปเลย','bpai loei','“Off you go.” Or even “go away”, if you say it sharply.']]},
{id:'lights',w:'dûay',t:'home',s:'You’re leaving first. You remind your flatmate, nicely, about one more thing to do.',b:'Turn off the light.',v:[
 ['ปิดไฟด้วยนะ','bpìd fai dûay ná','“And turn off the light, okay?” One more thing, said softly.'],['ปิดไฟ','bpìd fai','A bare order.'],['ปิดไฟสิ','bpìd fai sì','“Turn it off, then.” Sounds fed up.']]},

{id:'newflat',w:'jang',t:'friends',s:'Your friend opens the door of her new flat, and the view takes your breath away.',b:'It’s beautiful.',v:[
 ['สวยจัง','sǔay jang','“It’s so beautiful.” Lets the feeling out.'],['สวย','sǔay','“Beautiful.” True, but flat for a moment like this.'],['ก็สวย','gôh sǔay','“It’s nice enough.” She’ll wonder what’s wrong with it.']]},
{id:'hot',w:'jang',t:'go',place:'bts',s:'You step off the cool train into the April heat and sigh to your friend.',b:'It’s hot.',v:[
 ['ร้อนจัง','róhn jang','“It’s so hot.” A sigh in one word.'],['ร้อนเหรอ','róhn rǒe?','“Are you hot?” Asks about your friend.'],['ร้อนมั้ง','róhn máng','“It’s probably hot.” But you can feel it.']]},
{id:'firstbite',w:'jang',t:'food',s:'You take the first spoonful and it’s wonderful.',b:'It’s delicious.',v:[
 ['อร่อยจัง','à-ròi jang','“This is so good.” Straight from the heart.'],['อร่อยมั้ง','à-ròi máng','“Probably good.” As if you hadn’t tasted it.'],['ก็อร่อย','gôh à-ròi','“It’s nice enough.” Hides how much you like it.']]},

{id:'japan',w:'rǒe',t:'friends',s:'A friend says she’s moving to Japan next month. You had no idea.',b:'True.',v:[
 ['จริงเหรอ','jing rǒe?','“Really?” Surprised, and wanting to hear more.'],['จริง','jing','“True.” You sound as if you already knew.'],['จริงสิ','jing sì','“Of course it’s true.” That’s her line, not yours.']]},
{id:'eaten',w:'rǒe',t:'home',s:'It’s ten in the morning, and your neighbour is already washing up after lunch. You’re surprised.',b:'You’ve eaten.',v:[
 ['กินแล้วเหรอครับ','gin láew rǒe khráb?','“You’ve eaten already?” Shows you’ve noticed and didn’t expect it.'],['กินหรือยังครับ','gin rǔe yang khráb?','“Have you eaten yet?” A friendly question with no surprise in it.'],['กินแล้วครับ','gin láew khráb','“I’ve eaten.” It’s about you, not your neighbour.']]},
{id:'busy',w:'rǒe',t:'work',s:'Your colleague is frowning behind a pile of paper. You can see how it is, and want to show you’ve noticed.',b:'You’re busy.',v:[
 ['ยุ่งเหรอครับ','yûng rǒe khráb?','“Busy, are you?” You’ve noticed, and you’re checking.'],['ยุ่งไหมครับ','yûng mái khráb?','“Are you busy?” An open question, as if you hadn’t seen the pile.'],['ยุ่งครับ','yûng khráb','“I’m busy.” Now it’s about you.']]},
{id:'staying',w:'rǒe',t:'friends',s:'Everyone has their shoes on except Dtây, who hasn’t moved. You thought he was coming.',b:'You’re not going.',v:[
 ['ไม่ไปเหรอ','mâi bpai rǒe?','“Oh, aren’t you coming?” You expected him to.'],['ไปไหม','bpai mái?','“Do you want to come?” As if you were only now inviting him.'],['ไม่ไปหรอก','mâi bpai ròhg','“I’m not going, you know.” That’s about you.']]},

{id:'late',w:'máng',t:'friends',s:'Bee is late. Someone asks why, and you can only guess.',b:'There’s a traffic jam.',v:[
 ['รถติดมั้ง','ród-dtìd máng','“Traffic, probably.” Clearly a guess.'],['รถติด','ród-dtìd','“There’s a traffic jam.” Sounds as if you know.'],['รถติดเหรอ','ród-dtìd rǒe?','“Is there a traffic jam?” Asks instead of answering.']]},
{id:'closed',w:'máng',t:'go',s:'From across the road, the shop looks dark. You think it’s shut, but you can’t be sure.',b:'It’s closed.',v:[
 ['ปิดแล้วมั้ง','bpìd láew máng','“It’s probably shut.” Leaves room to be wrong.'],['ปิดแล้ว','bpìd láew','“It’s shut.” No doubt about it.'],['ปิดแล้วเหรอ','bpìd láew rǒe?','“Is it shut already?” Asks your friend, who can’t see any better.']]},

{id:'thatone',w:'làe',t:'food',place:'mall',s:'The assistant has held up five phone cases. The sixth is the very one you saw in the window.',b:'This one.',v:[
 ['อันนี้แหละครับ','an-née làe khráb','“That’s the one.” The search is over.'],['อันนี้ครับ','an-née khráb','“This one.” Picks it out, without the “at last”.'],['อันนี้มั้งครับ','an-née máng khráb','“This one, I think.” Still unsure.']]},
{id:'righthere',w:'làe',t:'go',place:'taxi',s:'The driver slows down and asks “Here?” It’s exactly the spot.',b:'Here.',v:[
 ['ตรงนี้แหละครับ','dtrong-née làe khráb','“This is it.” The exact place.'],['ตรงนี้มั้งครับ','dtrong-née máng khráb','“Around here, I think.” He’ll keep driving slowly.'],['ตรงนี้เหรอครับ','dtrong-née rǒe khráb?','“Here?” You’ve asked him his own question.']]},

{id:'price',w:'ròhg',t:'food',s:'Your friend is nervous about the prices in a smart restaurant. You’ve been before and want to put her at ease.',b:'It isn’t expensive.',v:[
 ['ไม่แพงหรอก','mâi paeng ròhg','“It isn’t, honestly.” Answers the worry behind the question.'],['ไม่แพง','mâi paeng','“It isn’t expensive.” A bare fact.'],['ไม่แพงเหรอ','mâi paeng rǒe?','“Isn’t it expensive?” Now you sound worried too.']]},
{id:'carry',w:'ròhg',t:'home',s:'An older neighbour offers to carry your bag. You want to say no kindly.',b:'No need.',v:[
 ['ไม่ต้องหรอกครับ','mâi dtông ròhg khráb','“Oh, there’s no need.” A kind no.'],['ไม่ต้องครับ','mâi dtông khráb','“No need.” Polite but short.'],['ไม่ต้องเลยครับ','mâi dtông loei khráb','A very firm no, as if the offer were a bad idea.']]},

{id:'andyou',w:'lâ',t:'friends',s:'Dtây asks how you are. You answer, then turn the question back to him.',b:'And Dtây.',v:[
 ['แล้วเต้ล่ะ','láew dtây lâ?','“And what about you, Dtây?” Passes the question over.'],['เต้เหรอ','dtây rǒe?','“Is that Dtây?” As if you weren’t sure who he was.'],['เต้ด้วย','dtây dûay','“Dtây too.” Adds him, but asks nothing.']]},
{id:'rice',w:'lâ',t:'food',place:'food',s:'The curries are on the table, but the rice you ordered hasn’t come.',b:'The rice.',v:[
 ['แล้วข้าวล่ะครับ','láew kâaw lâ khráb?','“And what about the rice?” Points to what’s missing.'],['ข้าวเหรอครับ','kâaw rǒe khráb?','“Rice, is it?” As if someone had just handed you some.'],['ข้าวด้วยครับ','kâaw dûay khráb','“Rice too, please.” Sounds like a new order.']]}
].map(x=>({...x,v:x.v.map(([th,rom,feel])=>({th,rom,en:x.b,feel}))}));
(MORE.gloss??=[]).push(`
kàb|ขับ|drive
dee-dee|ดีๆ|well; carefully
nám-bplào|น้ำเปล่า|plain water
máng|มั้ง|(I’m guessing: “probably”)
làe|แหละ|(“that very one”)`);
// CONTENT ONLY. "Tell it again": topics for a short story told three times.
// title and hint are for the player. open: a way to begin (the player's own line). ask: three questions a listener might ask. words: useful words
MORE.tell={
hello:[
 L('เล่าให้ฟังหน่อยสิ','lâo hâi fang nòi sì','Go on, tell me about it.'),
 L('อยากฟังด้วย เล่าหน่อย','yàag fang dûay. lâo nòi','I want to hear it too. Tell me.'),
 L('ยังไม่ได้ฟังเลย เล่าอีกครั้งได้ไหม','yang mâi dâai fang loei. lâo ìig kráng dâai mái?','I haven’t heard it yet. Can you tell it again?')],
topics:[
{id:'ate',title:'What you ate yesterday',
 open:L('เมื่อวานตอนเช้าผมกิน…','mûea-waan dtohn cháo phǒm gin…','Yesterday morning I ate…'),
 ask:[L('เมื่อวานกินอะไรบ้าง','mûea-waan gin à-rai bâang?','What did you eat yesterday?'),L('กินที่ไหน กับใคร','gin têe-nǎi, gàb krai?','Where did you eat, and who with?'),L('แล้วอร่อยไหม','láew à-ròi mái?','And was it good?')],
 words:[L('ข้าวเที่ยง','kâaw-tîang','lunch'),L('ข้าวเย็น','kâaw-yen','dinner'),L('แล้วก็','láew gôh','and then'),L('อิ่ม','ìm','full (after eating)')]},
{id:'journey',title:'A journey that went wrong',
 open:L('วันนั้นผมจะไป…','wan nán phǒm jà bpai…','That day I was going to…'),
 ask:[L('ตอนนั้นจะไปไหน','dtohn-nán jà bpai nǎi?','Where were you going?'),L('เกิดอะไรขึ้น','gòed à-rai kûen?','What happened?'),L('แล้วทำยังไงต่อ','láew tam yang-ngai dtòh?','What did you do next?')],
 words:[L('หลงทาง','lǒng-taang','get lost'),L('ตกรถ','dtòg-ród','miss the bus or train'),L('รถติด','ród-dtìd','traffic jam'),L('ไปสาย','bpai-sǎai','be late'),L('สุดท้าย','sùd-táai','in the end')]},
{id:'neighbour',title:'A neighbour',
 open:L('เพื่อนบ้านผมชื่อ…','pûean-bâan phǒm chûe…','My neighbour is called…'),
 ask:[L('เขาเป็นคนยังไง','káo bpen khon yang-ngai?','What are they like?'),L('รู้จักกันนานหรือยัง','rúu-jàg gan naan rǔe yang?','Have you known each other long?'),L('คุยกันเรื่องอะไรบ้าง','kui gan rûeang à-rai bâang?','What do you talk about?')],
 words:[L('ใจดี','jai-dee','kind'),L('เงียบ','ngîab','quiet'),L('ข้างบ้าน','kâang bâan','next door'),L('ทักทาย','tág-taai','say hello')]},
{id:'weekend',title:'Your weekend',
 open:L('วันเสาร์ผม…','wan-sǎo phǒm…','On Saturday I…'),
 ask:[L('เสาร์อาทิตย์ที่แล้วทำอะไรบ้าง','sǎo-aa-tíd têe láew tam à-rai bâang?','What did you do last weekend?'),L('ไปไหน กับใคร','bpai nǎi, gàb krai?','Where did you go, and who with?'),L('ชอบอะไรที่สุด','chôhb à-rai têe-sùd?','What did you like best?')],
 words:[L('อยู่บ้าน','yùu bâan','stay at home'),L('ไปเที่ยว','bpai tîaw','go out for fun'),L('ดูหนัง','duu nǎng','watch a film'),L('ตื่นสาย','dtùen-sǎai','get up late'),L('พักผ่อน','pág-pòhn','rest')]},
{id:'bought',title:'Something you bought',
 open:L('ผมเพิ่งซื้อ…','phǒm pôeng súe…','I’ve just bought…'),
 ask:[L('ซื้ออะไรมา','súe à-rai maa?','What did you buy?'),L('ซื้อที่ไหน เท่าไหร่','súe têe-nǎi, tâo-rài?','Where did you buy it, and how much was it?'),L('ทำไมถึงเลือกอันนี้','tam-mai tǔeng lûeag an-née?','What made you choose this one?')],
 words:[L('คุ้ม','kúm','good value'),L('ลดราคา','lód raa-kaa','reduced in price'),L('ต่อราคา','dtòh raa-kaa','bargain'),L('ใช้ทุกวัน','chái túg-wan','use every day')]},
{id:'home',title:'Where you live',
 open:L('ตอนนี้ผมอยู่ที่…','dtohn-née phǒm yùu têe…','At the moment I live in…'),
 ask:[L('บ้านอยู่ที่ไหน','bâan yùu têe-nǎi?','Where is your home?'),L('อยู่มานานหรือยัง','yùu maa naan rǔe yang?','Have you lived there long?'),L('ชอบอะไรที่สุด','chôhb à-rai têe-sùd?','What do you like best?')],
 words:[L('คอนโด','kohn-doh','condo'),L('สะดวก','sà-dùag','convenient'),L('เงียบ','ngîab','quiet'),L('ใกล้รถไฟฟ้า','glâi ród-fai-fáa','near the Skytrain')]},
{id:'rain',title:'Getting caught in the rain',
 open:L('วันนั้นฝนตกหนักมาก','wan nán fǒn dtòg nàg mâag','It rained very hard that day.'),
 ask:[L('ตอนนั้นอยู่ที่ไหน','dtohn-nán yùu têe-nǎi?','Where were you at the time?'),L('มีร่มไหม','mee rôm mái?','Did you have an umbrella?'),L('แล้วทำยังไง','láew tam yang-ngai?','So what did you do?')],
 words:[L('เปียก','bpìag','wet'),L('หลบฝน','lòb fǒn','shelter from the rain'),L('ฝนหยุด','fǒn yùd','the rain stops'),L('น้ำท่วม','náam tûam','flooded')]},
{id:'lost',title:'Something you lost',
 open:L('วันนั้นผมหากุญแจไม่เจอ','wan nán phǒm hǎa gun-jae mâi joe','That day I couldn’t find my key.'),
 ask:[L('อะไรหาย','à-rai hǎai?','What went missing?'),L('หายที่ไหน','hǎai têe-nǎi?','Where did you lose it?'),L('แล้วเจอไหม','láew joe mái?','And did you find it?')],
 words:[L('ลืมไว้','luem wái','leave behind by mistake'),L('กระเป๋า','grà-bpǎo','bag; pocket'),L('เจอแล้ว','joe láew','found it'),L('โชคดี','chôhg-dee','lucky')]},
{id:'morning',title:'Your usual morning',
 open:L('ปกติผมตื่นหกโมง','bpòg-gà-dtì phǒm dtùen hòg mohng','I usually wake up at six.'),
 ask:[L('ปกติตื่นกี่โมง','bpòg-gà-dtì dtùen gèe mohng?','What time do you usually wake up?'),L('ตื่นแล้วทำอะไรก่อน','dtùen láew tam à-rai gòhn?','What do you do first?'),L('ไปทำงานยังไง','bpai tam-ngaan yang-ngai?','How do you get to work?')],
 words:[L('อาบน้ำ','àab-náam','have a shower'),L('แปรงฟัน','bpraeng-fan','brush your teeth'),L('ชงกาแฟ','chong gaa-fae','make coffee'),L('ออกจากบ้าน','òhg jàag bâan','leave the house'),L('รีบ','rêeb','hurry')]},
{id:'work',title:'A busy day at work',
 open:L('วันนั้นงานเยอะมาก','wan nán ngaan yóe mâag','There was a lot of work that day.'),
 ask:[L('วันนั้นต้องทำอะไรบ้าง','wan nán dtông tam à-rai bâang?','What did you have to do that day?'),L('ทำไมยุ่ง','tam-mai yûng?','Why was it busy?'),L('เลิกงานกี่โมง','lôeg-ngaan gèe mohng?','What time did you finish?')],
 words:[L('ประชุม','bprà-chum','have a meeting'),L('หัวหน้า','hǔa-nâa','boss'),L('เหนื่อย','nùeay','tired'),L('เสร็จ','sèd','finished')]},
{id:'friend',title:'A friend',
 open:L('ผมมีเพื่อนคนหนึ่ง','phǒm mee pûean khon nùeng','I have a friend.'),
 ask:[L('รู้จักกันได้ยังไง','rúu-jàg gan dâai yang-ngai?','How did you get to know each other?'),L('เขาเป็นคนยังไง','káo bpen khon yang-ngai?','What are they like?'),L('เจอกันบ่อยไหม','joe gan bòi mái?','Do you see each other often?')],
 words:[L('เพื่อนสนิท','pûean sà-nìd','close friend'),L('ตลก','dtà-lòg','funny'),L('นิสัยดี','ní-sǎi dee','nice (as a person)'),L('ตั้งแต่','dtâng-dtàe','since')]},
{id:'market',title:'A trip to the market',
 open:L('เมื่อเช้าผมไปตลาด','mûea-cháo phǒm bpai dtà-làad','I went to the market this morning.'),
 ask:[L('ไปตลาดไหน','bpai dtà-làad nǎi?','Which market did you go to?'),L('ซื้ออะไรบ้าง','súe à-rai bâang?','What did you buy?'),L('คนเยอะไหม','khon yóe mái?','Was it crowded?')],
 words:[L('แม่ค้า','mâe-káa','stallholder (a woman)'),L('สด','sòd','fresh'),L('ต่อราคา','dtòh raa-kaa','bargain'),L('แถม','tǎem','throw in for free')]},
{id:'ill',title:'A time you were ill',
 open:L('ตอนนั้นผมไม่สบาย','dtohn-nán phǒm mâi sà-baai','I was ill at the time.'),
 ask:[L('เป็นอะไร','bpen à-rai?','What was wrong?'),L('ได้ไปหาหมอไหม','dâai bpai hǎa mǒh mái?','Did you go to the doctor?'),L('กี่วันถึงหาย','gèe wan tǔeng hǎai?','How many days did it take to get better?')],
 words:[L('เป็นไข้','bpen-kâi','have a fever'),L('เจ็บคอ','jèb-koh','have a sore throat'),L('กินยา','gin yaa','take medicine'),L('หายแล้ว','hǎai láew','better now')]},
{id:'cook',title:'A dish you can make',
 open:L('ผมชอบทำไข่เจียว','phǒm chôhb tam kài-jiaw','I like making omelettes.'),
 ask:[L('ใส่อะไรบ้าง','sài à-rai bâang?','What do you put in it?'),L('ทำยังไง','tam yang-ngai?','How do you make it?'),L('ใครสอน','krai sǒhn?','Who taught you?')],
 words:[L('หั่น','hàn','slice'),L('ผัด','pàd','stir-fry'),L('ใส่','sài','put in'),L('ชิม','chim','taste (to check)'),L('หลังจากนั้น','lǎng jàag nán','after that')]},
{id:'restaurant',title:'A place you like to eat',
 open:L('ร้านประจำของผมอยู่ใกล้บ้าน','ráan bprà-jam kǒhng phǒm yùu glâi bâan','My regular place is near home.'),
 ask:[L('ร้านอยู่ที่ไหน','ráan yùu têe-nǎi?','Where is it?'),L('ปกติสั่งอะไร','bpòg-gà-dtì sàng à-rai?','What do you usually order?'),L('แพงไหม','paeng mái?','Is it expensive?')],
 words:[L('แนะนำ','náe-nam','recommend'),L('รอคิว','roh kiw','queue'),L('อร่อยที่สุด','à-ròi têe-sùd','the tastiest'),L('จอง','johng','book')]},
{id:'child',title:'When you were a child',
 open:L('ตอนเด็กผมชอบ…','dtohn-dèg phǒm chôhb…','When I was a child I liked…'),
 ask:[L('ตอนเด็กอยู่ที่ไหน','dtohn-dèg yùu têe-nǎi?','Where did you live as a child?'),L('ชอบเล่นอะไร','chôhb lên à-rai?','What did you like to play?'),L('ไปโรงเรียนยังไง','bpai rohng-rian yang-ngai?','How did you get to school?')],
 words:[L('พี่น้อง','pêe-nóhng','brothers and sisters'),L('ครู','kruu','teacher'),L('กลัว','glua','be afraid'),L('สนุก','sà-nùg','fun')]},
{id:'animal',title:'An animal you know',
 open:L('ข้างบ้านผมมีหมาตัวหนึ่ง','kâang bâan phǒm mee mǎa dtua nùeng','There’s a dog next door to me.'),
 ask:[L('ตัวใหญ่ไหม','dtua yài mái?','Is it big?'),L('ชอบทำอะไร','chôhb tam à-rai?','What does it like doing?'),L('ดุไหม','dù mái?','Is it fierce?')],
 words:[L('น่ารัก','nâa-rág','cute'),L('เห่า','hào','bark'),L('ซน','son','naughty; playful'),L('ขี้อาย','kêe-aai','shy')]},
{id:'trip',title:'A trip out of town',
 open:L('เดือนที่แล้วผมไป…','duean têe láew phǒm bpai…','Last month I went to…'),
 ask:[L('ไปไหนมา','bpai nǎi maa?','Where have you been?'),L('ไปยังไง','bpai yang-ngai?','How did you get there?'),L('พักที่ไหน','pág têe-nǎi?','Where did you stay?')],
 words:[L('ทะเล','tá-lay','sea'),L('ภูเขา','puu-kǎo','mountain'),L('โรงแรม','rohng-raem','hotel'),L('ค้างคืน','káang-kuen','stay the night'),L('ขับรถ','kàb-ród','drive')]},
{id:'mixup',title:'A mix-up in Thai',
 open:L('วันนั้นผมพูดผิด','wan nán phǒm pûud pìd','I said something wrong that day.'),
 ask:[L('พูดว่าอะไร','pûud wâa à-rai?','What did you say?'),L('เขาเข้าใจว่าอะไร','káo kâo-jai wâa à-rai?','What did they think you meant?'),L('แล้วทำยังไง','láew tam yang-ngai?','So what did you do?')],
 words:[L('เข้าใจผิด','kâo-jai-pìd','misunderstand'),L('ฟังไม่ออก','fang mâi òhg','can’t make out what someone says'),L('หัวเราะ','hǔa-róh','laugh'),L('อธิบาย','à-tí-baai','explain')]},
{id:'broke',title:'Something that broke at home',
 open:L('แอร์ที่บ้านผมเสีย','ae têe bâan phǒm sǐa','The air con at my place broke.'),
 ask:[L('อะไรเสีย','à-rai sǐa?','What broke?'),L('ซ่อมเองหรือเรียกช่าง','sôhm ayng rǔe rîag châang?','Did you fix it yourself or call someone?'),L('ค่าซ่อมเท่าไหร่','kâa sôhm tâo-rài?','How much was the repair?')],
 words:[L('รั่ว','rûa','leak'),L('พัง','pang','broken'),L('เปลี่ยน','bplìan','change'),L('รอช่าง','roh châang','wait for the repair person')]},
{id:'plans',title:'Plans for next weekend',
 open:L('เสาร์อาทิตย์หน้าผมจะ…','sǎo-aa-tíd nâa phǒm jà…','Next weekend I’m going to…'),
 ask:[L('จะไปไหน','jà bpai nǎi?','Where are you going?'),L('ไปกับใคร','bpai gàb krai?','Who are you going with?'),L('ต้องเตรียมอะไรบ้าง','dtông dtriam à-rai bâang?','What do you need to get ready?')],
 words:[L('ว่าง','wâang','free'),L('นัดเพื่อน','nád pûean','arrange to meet a friend'),L('อยาก','yàag','want to'),L('อาจจะ','àad-jà','might')]}
]};
(MORE.gloss??=[]).push(`
kâaw-tîang|ข้าวเที่ยง|lunch
kâaw-yen|ข้าวเย็น|dinner
ìm|อิ่ม|full (after eating)
dtohn-nán|ตอนนั้น|at that time
lǒng-taang|หลงทาง|get lost
dtòg-ród|ตกรถ|miss the bus or train
bpai-sǎai|ไปสาย|be late
sùd-táai|สุดท้าย|in the end
pûean-bâan|เพื่อนบ้าน|neighbour
kui|คุย|chat
jai-dee|ใจดี|kind
tág-taai|ทักทาย|say hello
sǎo-aa-tíd|เสาร์อาทิตย์|weekend
nǎng|หนัง|film
dtùen-sǎai|ตื่นสาย|get up late
sà-dùag|สะดวก|convenient
lòb|หลบ|shelter from; dodge
bpraeng-fan|แปรงฟัน|brush your teeth
chong|ชง|make (a hot drink)
lôeg-ngaan|เลิกงาน|finish work
bprà-chum|ประชุม|have a meeting
hǔa-nâa|หัวหน้า|boss
bòi|บ่อย|often
sà-nìd|สนิท|close (of friends)
dtà-lòg|ตลก|funny
ní-sǎi|นิสัย|character; what someone is like
mûea-cháo|เมื่อเช้า|this morning
mâe-káa|แม่ค้า|stallholder (a woman)
kài-jiaw|ไข่เจียว|omelette
bprà-jam|ประจำ|regular; usual
náe-nam|แนะนำ|recommend
kiw|คิว|queue
dtohn-dèg|ตอนเด็ก|as a child
pêe-nóhng|พี่น้อง|brothers and sisters
dù|ดุ|fierce; strict
nâa-rág|น่ารัก|cute; sweet
hào|เห่า|bark
son|ซน|naughty; playful
kêe-aai|ขี้อาย|shy
tá-lay|ทะเล|sea
puu-kǎo|ภูเขา|mountain
rohng-raem|โรงแรม|hotel
káang-kuen|ค้างคืน|stay the night
kàb-ród|ขับรถ|drive
kâo-jai-pìd|เข้าใจผิด|misunderstand
à-tí-baai|อธิบาย|explain
kâa|ค่า|cost of; fee`);
// CONTENT ONLY. "Words that go together": which verb goes with which thing, strings of verbs, and láew when it isn't about the past.
// MORE.together: one row per English verb. id, en (the English), share (what decides the verb), first:1 when the thing comes before the verb
//   v: verb|Thai|what it is for (finishes "… is for", or stands alone)
//   p: id|verb|thing in Thai|thing romanised|thing in English|the whole phrase in English|wrong verbs
//     Only verbs that are really wrong for that English phrase are listed as wrong. One that a Thai speaker might accept is left out altogether and noted in "left out" below.
//     ~ before a wrong verb: a real Thai phrase with another meaning, or nearly one. It is only offered when the English phrase is on screen, never under "which of these goes with…?"
//   use: pair|Thai|romanised|English    whole lines. The verb must stand in the line as a word of its own
// Left out as wrong answers because people do say them: ล้างผม (rinsing out dye), เล่น with any game or instrument, ใส่น้ำหอม, เปิดกล่อง, เปิดร่ม, หั่นหมู, ถือกระเป๋า when no strap is mentioned,
//   ถือพาสปอร์ต, แบกเป้, จับบอล, ติดหวัด, จับรถ, ทำนัด, ทำเตียง, จัดเตียง, ขอราคา, พลาดรถไฟ, ขาดโอกาส, จอเสีย, ตัดผัก (picking them), เล็มหนวด.
{const cut=t=>t.trim().split('\n').map(r=>r.split('|'));
MORE.together=[
{id:'wash',en:'wash',share:'It depends on what gets washed. láang is for hard things and skin, ság is for cloth, and sà is only for hair.',
 v:`
láang|ล้าง|is for dishes, hands, fruit and cars.
ság|ซัก|is for clothes and other cloth.
sà|สระ|is only for hair.
chéd|เช็ด|is for wiping something dry or clean with a cloth.`,
 p:`
jaan|láang|จาน|jaan|dishes|wash the dishes|ság sà
mue|láang|มือ|mue|hands|wash your hands|ság sà
rod|láang|รถ|ród|a car|wash the car|ság sà
paa|ság|ผ้า|pâa|clothes|wash the clothes|láang sà
sheet|ság|ผ้าปูที่นอน|pâa-bpuu-têe-nohn|bedsheets|wash the bedsheets|láang sà
hair|sà|ผม|phǒm|hair|wash your hair|ság ~chéd`,
 use:`
jaan|เดี๋ยวล้างจานให้ครับ|dǐaw láang jaan hâi khráb|I’ll wash the dishes for you.
mue|ล้างมือก่อนกินข้าวนะ|láang mue gòhn gin kâaw ná|Wash your hands before you eat, okay?
sheet|วันนี้ต้องซักผ้าปูที่นอนครับ|wan-née dtông ság pâa-bpuu-têe-nohn khráb|I need to wash the bedsheets today.`},
{id:'puton',en:'put on',share:'It depends on how it goes on. You wear a shirt, spread a cream, spray a scent and stick a plaster.',
 v:`
sài|ใส่|is for clothes, shoes, hats and glasses.
taa|ทา|is for creams and paint, spread over a surface.
chèed|ฉีด|is for sprays and injections.
hòm|ห่ม|is for a blanket over your body.
dtìd|ติด|is for things that stick on.
dtàeng|แต่ง|is for making something look good. With nâa, face, it means doing your make-up.`,
 p:`
shirt|sài|เสื้อ|sûea|a shirt|put on a shirt|taa ~chèed ~hòm
cream|taa|ครีมกันแดด|kreem-gan-dàed|sunscreen|put on sunscreen|hòm dtìd dtàeng
scent|chèed|น้ำหอม|nám-hǒhm|perfume|put on perfume|hòm dtìd dtàeng
blanket|hòm|ผ้า|pâa|a blanket|put a blanket over yourself|~taa ~chèed ~dtìd
plaster|dtìd|พลาสเตอร์|pláad-dtôe|a plaster|put on a plaster|taa hòm chèed
face|dtàeng|หน้า|nâa|make-up (literally “face”)|put on make-up|hòm ~chèed ~dtìd`,
 use:`
cream|ทาครีมกันแดดก่อนออกไปนะ|taa kreem-gan-dàed gòhn òhg bpai ná|Put some sunscreen on before you go out.
blanket|หนาวก็ห่มผ้านะ|nǎao gôh hòm pâa ná|If you’re cold, put a blanket over you.`},
{id:'open',en:'open and turn on',share:'bpòed opens doors and also turns on lights. Eyes, mouths, umbrellas and wrapping each have a verb of their own.',
 v:`
bpòed|เปิด|is for doors, shops, lights, taps and anything with a switch.
âa|อ้า|is for opening your mouth wide.
luem|ลืม|is for opening your eyes. In other lines it means “forget”.
gaang|กาง|is for spreading something out, such as an umbrella or a tent.
gàe|แกะ|is for peeling off a wrapper or tape.`,
 p:`
light|bpòed|ไฟ|fai|a light|turn on the light|gaang âa luem
door|bpòed|ประตู|bprà-dtuu|a door|open the door|gaang luem gàe
mouth|âa|ปาก|bpàag|your mouth|open your mouth|gaang luem ~gàe
eyes|luem|ตา|dtaa|your eyes|open your eyes|âa gàe
brolly|gaang|ร่ม|rôm|an umbrella|put up an umbrella|âa luem ~gàe
parcel|gàe|พัสดุ|pád-sà-dù|a parcel|open a parcel|âa luem gaang`,
 use:`
light|เปิดไฟให้หน่อยครับ|bpòed fai hâi nòi khráb|Could you turn the light on for me?
brolly|ฝนตกแล้ว กางร่มเร็ว|fǒn dtòg láew, gaang rôm reo|It’s raining. Quick, put the umbrella up.
parcel|แกะพัสดุหรือยัง|gàe pád-sà-dù rǔe yang?|Have you opened the parcel yet?`},
{id:'cut',en:'cut',share:'It depends on the tool and the result. Scissors dtàd, a kitchen knife hàn, and heavy chopping is sàb.',
 v:`
dtàd|ตัด|is for hair, nails, paper and cloth, usually with scissors.
hàn|หั่น|is for slicing food on a board.
sàb|สับ|is for chopping food finely with heavy blows.
pàa|ผ่า|is for splitting something open.
gohn|โกน|is for shaving.`,
 p:`
haircut|dtàd|ผม|phǒm|hair|cut your hair|hàn pàa sàb
nails|dtàd|เล็บ|léb|nails|cut your nails|hàn sàb gohn
veg|hàn|ผัก|pàg|vegetables|slice the vegetables|pàa gohn
pork|sàb|หมู|mǔu|pork|mince the pork|~pàa ~gohn
tache|gohn|หนวด|nùad|a moustache|shave off a moustache|hàn pàa sàb
melon|pàa|แตงโม|dtaeng-moh|a watermelon|cut a watermelon in half|gohn ~sàb`,
 use:`
veg|ช่วยหั่นผักให้หน่อย|chûay hàn pàg hâi nòi|Could you slice the vegetables for me?
nails|ตัดเล็บให้ลูกหรือยัง|dtàd léb hâi lûug rǔe yang?|Have you cut the little one’s nails yet?`},
{id:'carry',en:'carry',share:'Thai says how you hold it: in your hand, in your arms, on your back, or by the handles.',
 v:`
tǔe|ถือ|is for holding something in your hand.
ûm|อุ้ม|is for holding a child or an animal in your arms.
bàeg|แบก|is for something heavy on your shoulder or back.
sà-paai|สะพาย|is for a strap over your shoulder.
hîu|หิ้ว|is for something hanging from your hand by its handles.
póg|พก|is for small things you keep on you.`,
 p:`
child|ûm|เด็ก|dèg|a child|carry a child in your arms|tǔe póg ~hîu
cat|ûm|แมว|maew|a cat|carry a cat in your arms|tǔe póg ~sà-paai
sack|bàeg|กระสอบข้าว|grà-sòhb kâaw|a sack of rice|carry a sack of rice on your shoulder|póg ~sà-paai
umbrella|tǔe|ร่ม|rôm|an umbrella|carry an umbrella in your hand|~ûm ~sà-paai ~bàeg
bag|sà-paai|กระเป๋า|grà-bpǎo|a bag|carry a bag over your shoulder|~ûm ~tǔe ~póg
bags|hîu|ถุง|tǔng|carrier bags|carry bags by the handles|~ûm ~póg ~sà-paai
passport|póg|พาสปอร์ต|páad-bpòhd|a passport|carry your passport with you|ûm bàeg hîu`,
 use:`
passport|ต้องพกพาสปอร์ตไปด้วยไหมครับ|dtông póg páad-bpòhd bpai dûay mái khráb?|Do I need to carry my passport with me?
child|ช่วยอุ้มเด็กให้หน่อย|chûay ûm dèg hâi nòi|Could you hold the baby for me?`},
{id:'play',en:'play',share:'Games and instruments often take the verb for what your body does: kick, hit, pluck or blow. lên, the plain word for play, works for most of them too.',
 v:`
dtè|เตะ|is for kicking.
dtee|ตี|is for hitting: drums, and games with a racket.
dèed|ดีด|is for plucking strings.
bpào|เป่า|is for blowing.`,
 p:`
football|dtè|บอล|bohn|football|play football|dtee dèed bpào
badminton|dtee|แบด|bàed|badminton|play badminton|dtè dèed bpào
drums|dtee|กลอง|glohng|drums|play the drums|dtè dèed bpào
guitar|dèed|กีตาร์|gee-dtâa|a guitar|play the guitar|dtè bpào
flute|bpào|ขลุ่ย|klùi|a Thai flute|play the flute|dtè dtee dèed`,
 use:`
football|ไปเตะบอลกันไหม|bpai dtè bohn gan mái?|Shall we go and play football?
badminton|พรุ่งนี้ไปตีแบดกันไหม|prûng-née bpai dtee bàed gan mái?|Shall we play badminton tomorrow?`},
{id:'take',en:'take',share:'ao means taking something with you, or choosing it. For medicine, photos, buses and showers, Thai says what you really do.',
 v:`
gin|กิน|is for anything you swallow, including medicine.
tàai|ถ่าย|is for photos and videos.
nâng|นั่ง|means “sit”, and it’s what you do on a bus, a train or a plane.
àab|อาบ|is only for washing your whole body.
wád|วัด|is for measuring.
tòhd|ถอด|is for clothes, shoes and glasses coming off.
ao|เอา|is for taking something with you, or choosing it.`,
 p:`
medicine|gin|ยา|yaa|medicine|take medicine|~ao ~tàai nâng
photo|tàai|รูป|rûub|a photo|take a photo|~ao wád nâng
bus|nâng|รถเมล์|ród-may|a bus|take the bus|~ao gin àab
shower|àab|น้ำ|náam|a shower (literally “water”)|take a shower|~ao ~wád
fever|wád|ไข้|kâi|your temperature (literally “fever”)|take your temperature|~ao gin àab
shoes|tòhd|รองเท้า|rohng-táao|shoes|take off your shoes|~ao ~wád gin`,
 use:`
bus|นั่งรถเมล์ไปได้ไหมครับ|nâng ród-may bpai dâai mái khráb?|Can I take the bus there?
photo|ถ่ายรูปให้หน่อยได้ไหมครับ|tàai rûub hâi nòi dâai mái khráb?|Could you take a photo for me?
shoes|ต้องถอดรองเท้าไหมครับ|dtông tòhd rohng-táao mái khráb?|Do I need to take my shoes off?`},
{id:'catch',en:'catch',share:'You get on a bus, “are” a cold, receive a ball and grab a fish.',
 v:`
kûen|ขึ้น|is for getting on: a bus, a train, a lift.
bpen|เป็น|is what you say for having an illness.
ráb|รับ|is for receiving something that comes to you.
jàb|จับ|is for grabbing hold of something.
dtìd|ติด|is for sticking or being stuck.`,
 p:`
thebus|kûen|รถเมล์|ród-may|a bus|catch the bus|bpen dtìd ráb
cold|bpen|หวัด|wàd|a cold|catch a cold|kûen jàb ráb
ball|ráb|บอล|bohn|a ball|catch a ball|kûen bpen ~dtìd
fish|jàb|ปลา|bplaa|a fish|catch a fish with your hands|kûen bpen dtìd`,
 use:`
thebus|ขึ้นรถเมล์ตรงไหนครับ|kûen ród-may dtrong nǎi khráb?|Where do I catch the bus?
cold|ผมเป็นหวัดครับ|phǒm bpen wàd khráb|I’ve caught a cold.`},
{id:'make',en:'make',share:'tam covers food and work. Coffee is stirred up, a bed is spread, and a booking, an appointment and money each have a verb.',
 v:`
chong|ชง|is for coffee, tea and milk powder: anything you stir into hot water.
bpuu|ปู|is for spreading a sheet or a mat out flat.
johng|จอง|is for booking.
nád|นัด|is for arranging to meet someone.
hǎa|หา|is for looking for something, and for earning money.
tam|ทำ|is for food, work and things you build.`,
 p:`
coffee|chong|กาแฟ|gaa-fae|coffee|make coffee|bpuu ~johng ~nád
bed|bpuu|ที่นอน|têe-nohn|a bed|make the bed|chong nád ~johng
table|johng|โต๊ะ|dtó|a table|make a booking for a table|chong ~tam ~bpuu
doctor|nád|หมอ|mǒh|a doctor|make an appointment with the doctor|chong bpuu tam
money|hǎa|เงิน|ngoen|money|make money|chong bpuu johng
food|tam|กับข้าว|gàb-kâaw|food|make some food|chong bpuu ~johng`,
 use:`
table|จองโต๊ะไว้แล้วครับ|johng dtó wái láew khráb|I’ve made a booking.
coffee|เดี๋ยวชงกาแฟให้ครับ|dǐaw chong gaa-fae hâi khráb|I’ll make you a coffee.`},
{id:'cook',en:'cook',share:'Thai names the method, and rice has a verb of its own.',
 v:`
hǔng|หุง|is only for cooking rice.
dtôm|ต้ม|is for boiling.
pàd|ผัด|is for stir-frying in a wok.
yâang|ย่าง|is for grilling over heat.
tôhd|ทอด|is for frying in plenty of oil.
bpîng|ปิ้ง|is for toasting.`,
 p:`
rice|hǔng|ข้าว|kâaw|rice|cook some plain rice|~tôhd ~yâang ~bpîng
egg|dtôm|ไข่|kài|an egg|boil an egg|hǔng ~pàd ~tôhd
chicken|yâang|ไก่|gài|chicken|grill some chicken|hǔng ~dtôm ~pàd
greens|pàd|ผัก|pàg|vegetables|stir-fry some vegetables|hǔng ~dtôm
friedfish|tôhd|ปลา|bplaa|fish|deep-fry a fish|hǔng ~dtôm ~yâang
toast|bpîng|ขนมปัง|kà-nǒm-bpang|bread|toast some bread|hǔng dtôm pàd`,
 use:`
rice|หุงข้าวหรือยัง|hǔng kâaw rǔe yang?|Have you put the rice on yet?
egg|ต้มไข่กี่นาทีครับ|dtôm kài gèe naa-tee khráb?|How many minutes do I boil the eggs for?`},
{id:'ask',en:'ask',share:'Three different things in Thai: tǎam wants an answer, kǒh wants a thing, and chuan wants company.',
 v:`
tǎam|ถาม|is for asking a question.
kǒh|ขอ|is for asking to have something.
chuan|ชวน|is for asking someone to join in.`,
 p:`
way|tǎam|ทาง|taang|the way|ask the way|~kǒh chuan
menu|kǒh|เมนู|may-nuu|a menu|ask for the menu|~tǎam chuan
friend|chuan|เพื่อน|pûean|a friend|ask a friend to come along|~kǒh ~tǎam`,
 use:`
friend|ชวนเพื่อนมาด้วยได้ไหมครับ|chuan pûean maa dûay dâai mái khráb?|Can I ask a friend along?
menu|ขอเมนูหน่อยครับ|kǒh may-nuu nòi khráb|Could I have the menu, please?`},
{id:'miss',en:'miss',share:'Missing a train, missing home and missing a class are three different things in Thai.',
 v:`
dtòg|ตก|is for a bus, train or plane that leaves without you. By itself it means “fall”.
kíd-tǔeng|คิดถึง|is for people and places you long for.
plâad|พลาด|is for a chance or a target.
kàad|ขาด|is for not turning up.`,
 p:`
train|dtòg|รถไฟ|ród-fai|a train|miss the train|~kíd-tǔeng ~kàad
home|kíd-tǔeng|บ้าน|bâan|home|miss home|~dtòg ~plâad ~kàad
chance|plâad|โอกาส|oh-gàad|a chance|miss a chance|~kíd-tǔeng ~dtòg
class|kàad|เรียน|rian|class|miss a class|~kíd-tǔeng ~dtòg`,
 use:`
train|เร็วๆ เดี๋ยวตกรถไฟ|reo-reo, dǐaw dtòg ród-fai|Hurry up, or we’ll miss the train.
home|คิดถึงบ้านไหม|kíd-tǔeng bâan mái?|Do you miss home?`},
{id:'broken',en:'broken',first:1,share:'It depends on how it broke: smashed, snapped, torn, or just not working.',
 v:`
dtàeg|แตก|is for glass, plates and screens that smash or crack.
hàg|หัก|is for hard things that snap, such as bones and sticks.
sǐa|เสีย|is for machines that stop working, and food that goes off.
kàad|ขาด|is for cloth, paper and rope that tear.`,
 p:`
glass|dtàeg|แก้ว|gâew|a glass|a broken glass|hàg sǐa ~kàad
screen|dtàeg|จอ|joh|a screen|a cracked screen|hàg ~kàad
leg|hàg|ขา|kǎa|a leg|a broken leg|dtàeg ~kàad
aircon|sǐa|แอร์|ae|air con|air con that doesn’t work|hàg ~dtàeg ~kàad
torn|kàad|เสื้อ|sûea|a shirt|a torn shirt|dtàeg hàg sǐa`,
 use:`
aircon|แอร์เสียครับ|ae sǐa khráb|The air con isn’t working.
glass|ระวังแก้วแตกนะ|rá-wang gâew dtàeg ná|Careful you don’t break the glass.`},
].map(g=>({...g,v:Object.fromEntries(cut(g.v).map(([rom,th,is])=>[rom,{rom,th,is}])),
 p:cut(g.p).map(([id,v,th,rom,en,all,no])=>({id,v,th,rom,en,all,no:no.split(' ').map(w=>w.replace('~','')),only:no.split(' ').filter(w=>w[0]==='~').map(w=>w.slice(1))})),
 use:cut(g.use).map(([p,th,rom,en])=>({p,th,rom,en}))}));

// Strings of verbs. odd: one word doesn't belong. Each word is Thai/romanised; + marks a verb that can be tapped, * the one that doesn't belong. The line without it is right, and no other word can go instead.
// id|what you mean|the words|why it doesn't belong
MORE.chainOdd=cut(`
buyfood|I’m going to buy some food.|ผม/phǒm +ไป/bpai *ทำ/tam +ซื้อ/súe ข้าว/kâaw ครับ/khráb|Going and buying are already the two actions. There’s nothing left for tam, do, to add.
sitwait|She’s sitting waiting for a friend.|เขา/kǎo *เป็น/bpen +นั่ง/nâng +รอ/roh เพื่อน/pûean|Thai has no “is” in front of an action. The verbs stand on their own.
lietv|He lies down and watches TV.|เขา/kǎo *ทำ/tam +นอน/nohn +ดู/duu ทีวี/tee-wee|Lying and watching just follow each other. tam isn’t needed to start them.
walkwork|She walks to work.|เขา/kǎo +เดิน/doen *นั่ง/nâng +ไป/bpai ทำงาน/tam-ngaan|You can’t walk and sit at once. One verb says how she gets there.
drivehome|He drives home.|เขา/kǎo +ขับรถ/kàb-ród *เดิน/doen +กลับ/glàb บ้าน/bâan|He’s driving, so doen, walk, has no place here.
runin|The child ran into the room.|เด็ก/dèg +วิ่ง/wîng *ออก/òhg +เข้า/kâo +ไป/bpai ใน/nai ห้อง/hôhng|òhg is out and kâo is in. The room is where the child ended up, so out has to go.
brolly2|Take an umbrella with you.|+เอา/ao ร่ม/rôm +ไป/bpai *มา/maa ด้วย/dûay นะ/ná|bpai is away from here and maa is towards here. Taking something with you goes one way.
tryon|Can I try this one on?|+ขอ/kǒh *มี/mee +ลอง/lohng +ใส่/sài ตัว/dtua นี้/née หน่อย/nòi ครับ/khráb|kǒh goes straight before what you want to do. Nothing is being owned, so mee, have, is out.
ate|Yesterday I went to eat with friends.|เมื่อวาน/mûea-waan ผม/phǒm +ไป/bpai *เป็น/bpen +กิน/gin ข้าว/kâaw กับ/gàb เพื่อน/pûean ครับ/khráb|Thai doesn’t mark the past with “was”. mûea-waan, yesterday, does that job.
boxdown|Please help me carry the box downstairs.|+ช่วย/chûay +ยก/yóg กล่อง/glòhng *ขึ้น/kûen +ลง/long +ไป/bpai ข้างล่าง/kâang-lâang หน่อย/nòi|kûen is up and long is down. The box is going down.
sea|I want to go to the sea.|ผม/phǒm +อยาก/yàag *ชอบ/chôhb +ไป/bpai ทะเล/tá-lay ครับ/khráb|yàag, want to, goes straight before the action. chôhb, like, would say something else.
pickup|I have to pick up my child from school.|ผม/phǒm ต้อง/dtông +ไป/bpai *ส่ง/sòng +รับ/ráb ลูก/lûug ที่/têe โรงเรียน/rohng-rian ครับ/khráb|sòng is dropping someone off and ráb is picking them up. You can’t do both at once.
`).map(([id,en,w,why])=>{const l=w.split(' ').map(t=>{const k=t[0],[th,rom]=t.replace(/^[+*]/,'').split('/');return {th,rom,tap:k==='+'||k==='*',odd:k==='*'}}),ok=l.filter(x=>!x.odd),
 th=ok.map(x=>x.th).join(''),rom=ok.map(x=>x.rom).join(' ');return {id,en,why,w:l,th,rom}});
// Strings of verbs in the right order. id|meaning|Thai|right|wrong order|why|wrong order|why
MORE.chainOrder=cut(`
veg|I’m going to buy vegetables at the market.|ไปซื้อผักที่ตลาดครับ|bpai súe pàg têe dtà-làad khráb|súe bpai pàg têe dtà-làad khráb|You go before you buy, and súe needs the vegetables right after it.|súe pàg bpai têe dtà-làad khráb|This takes the vegetables to the market after buying them.
mum|Take the medicine to Mum.|เอายาไปให้แม่หน่อย|ao yaa bpai hâi mâe nòi|bpai ao yaa hâi mâe nòi|This one means “go and get some medicine for Mum”.|hâi ao yaa bpai mâe nòi|hâi goes right before the person who gets the thing.
water|Please bring me some water.|เอาน้ำมาให้หน่อยครับ|ao náam maa hâi nòi khráb|maa ao náam hâi nòi khráb|This asks someone to come here and fetch water.|hâi náam ao maa nòi khráb|First take hold of the water, then bring it, then give it: ao, maa, hâi.
walkout|She walked out of the room.|เขาเดินออกจากห้อง|kǎo doen òhg jàag hôhng|kǎo òhg jàag doen hôhng|jàag, from, needs the room straight after it, not another verb.|kǎo jàag doen òhg hôhng|How she moved comes first, then the direction, then from where.
godown|Go down and wait downstairs, okay?|ลงไปรอข้างล่างนะ|long bpai roh kâang-lâang ná|roh long bpai kâang-lâang ná|This says to wait first and go down later.|bpai long roh kâang-lâang ná|The direction comes before bpai: long bpai, go down.
bag|I’ll go up and get my bag.|เดี๋ยวขึ้นไปเอากระเป๋า|dǐaw kûen bpai ao grà-bpǎo|dǐaw ao grà-bpǎo kûen bpai|This one takes the bag up with you.|dǐaw bpai ao kûen grà-bpǎo|You go up first. ao comes last, right before the bag.
runback|He ran back to get his phone.|เขาวิ่งกลับไปเอาโทรศัพท์|kǎo wîng glàb bpai ao toh-rá-sàb|kǎo ao toh-rá-sàb wîng glàb bpai|Here he already has the phone and runs back with it.|kǎo bpai glàb wîng ao toh-rá-sàb|How he moved comes first, then back, then away: wîng glàb bpai.
sitwithus|Come and sit and eat with us.|มานั่งกินด้วยกัน|maa nâng gin dûay-gan|gin maa nâng dûay-gan|This puts eating before coming. The verbs go in the order things happen.|maa gin nâng dûay-gan|You sit down before you eat, so nâng comes first.
airport|Could you drive me to the airport?|ขับรถไปส่งที่สนามบินหน่อยได้ไหมครับ|kàb-ród bpai sòng têe sà-nǎam-bin nòi dâai mái khráb?|bpai sòng kàb-ród têe sà-nǎam-bin nòi dâai mái khráb?|This sounds like being dropped off to go and drive at the airport.|sòng kàb-ród bpai têe sà-nǎam-bin nòi dâai mái khráb?|Driving is how you get there, so it comes first.
key|I can’t find my key.|หากุญแจไม่เจอครับ|hǎa gun-jae mâi joe khráb|mâi hǎa gun-jae joe khráb|You did look. mâi goes with the part that failed: mâi joe, not find.|mâi joe hǎa gun-jae khráb|Looking comes first, and what came of it goes last.
sleep|I couldn’t sleep last night.|เมื่อคืนนอนไม่หลับครับ|mûea-kuen nohn mâi làb khráb|mûea-kuen mâi nohn làb khráb|You did lie down. It was làb, falling asleep, that didn’t happen, so mâi goes there.|mûea-kuen làb mâi nohn khráb|You lie down first. làb is the result, so it goes last.
toofast|I can’t keep up with what you’re saying.|ฟังไม่ทันครับ|fang mâi tan khráb|mâi fang tan khráb|You are listening. It’s tan, keeping up, that fails, so mâi goes there.|tan mâi fang khráb|Listening comes first, then how it went.
moved|They moved here to live in Bangkok.|เขาย้ายมาอยู่กรุงเทพ|kǎo yáai maa yùu grung-tâyb|kǎo yùu yáai maa grung-tâyb|You move first and live there afterwards.|kǎo maa yùu yáai grung-tâyb|The move comes first: yáai maa, move here, then yùu, live.
`).map(([id,en,th,rom,...n])=>({id,en,th,rom,no:[{rom:n[0],why:n[1]},{rom:n[2],why:n[3]}]}));

// láew in lines about now or later. k: what it does here (see MORE.laewKinds). by: someone else is speaking, so the line stays as it is.
// id|k|situation|Thai|romanised|what it means|wrong|wrong|by
MORE.laewKinds={
 now:'Here láew marks a change: it wasn’t so before, and it is now.',
 soon:'With jà, glâi or a time still to come, láew means it’s about to happen.',
 nomore:'After mâi, láew means “not any more”.',
 sofar:'After a length of time, láew counts up to now. It’s still going on.',
 then:'Here láew means “then”: after this, what comes next.'};
MORE.laew=cut(`
off|now|You’re at the door with your bag on your shoulder.|ไปแล้วนะครับ|bpai láew ná khráb|I’m off now.|I went there yesterday.|I’ve changed my mind and I’m staying.
rain|soon|The sky has gone dark, but the ground is dry.|ฝนจะตกแล้ว|fǒn jà dtòg láew|It’s about to rain.|It rained earlier.|The rain has stopped.
here|now|The taxi pulls up at your building.|ถึงแล้วครับ|tǔeng láew khráb|We’re here.|We were here before.|We’re not there yet.|by
nearly|soon|Your friend rings to ask where you are.|ใกล้ถึงแล้วครับ|glâi tǔeng láew khráb|I’m nearly there.|I got there a while ago.|I’ve just left home.
enough|now|Your host keeps piling food on your plate.|พอแล้วครับ|poh láew khráb|That’s enough now, thanks.|It was enough last time.|It isn’t enough yet.
hungry|now|It’s half past twelve and nobody has mentioned lunch.|หิวแล้ว|hǐu láew|I’m getting hungry.|I was hungry before, but not now.|I’m not hungry yet.
isee|now|A colleague has explained it a second time.|เข้าใจแล้วครับ|kâo-jai láew khráb|I see, I get it now.|I used to understand it.|I’m starting to forget it.
nothanks|nomore|You were going to buy two. Now you’re not so sure.|ไม่เอาแล้วครับ|mâi ao láew khráb|I don’t want it any more.|I haven’t been given it yet.|I already have one.
none|nomore|You ask for mango and sticky rice, late in the evening.|ไม่มีแล้วค่ะ|mâi mee láew khâ|There’s none left.|We’ve never had any.|It isn’t ready yet.|by
notgoing|nomore|It’s pouring, and you had plans to go out.|ไม่ไปแล้ว|mâi bpai láew|I’m not going any more.|I didn’t go last time.|I’ve already been.
eating|soon|Everyone is served, and your fork is in your hand.|จะกินแล้วนะ|jà gin láew ná|I’m going to start eating now.|I’ve finished eating.|I ate before I came.
late|now|You look at your watch. The film starts in five minutes.|สายแล้ว|sǎai láew|We’re late.|We were late last time.|We’re too early.
thirty|now|Someone asks a new father how old he is.|สามสิบแล้วครับ|sǎam-sìb láew khráb|I’m thirty now.|I was thirty a few years ago.|I’ll be thirty soon.|by
twoyears|sofar|A neighbour asks how long you’ve been in this building.|อยู่ที่นี่สองปีแล้วครับ|yùu têe-nêe sǒng bpee láew khráb|I’ve lived here for two years.|I lived here two years ago.|I’ll be here for two more years.
learning|sofar|You’re in a taxi, and the driver likes your Thai.|เรียนภาษาไทยมาสามปีแล้วครับ|rian paa-sǎa tai maa sǎam bpee láew khráb|I’ve been learning Thai for three years.|I stopped learning Thai three years ago.|I’m going to learn Thai for three years.
closing|soon|It’s five to nine, and the shop assistant comes over to you.|จะปิดแล้วค่ะ|jà bpìd láew khâ|We’re about to close.|We closed an hour ago.|We’ve just opened.|by
nightfall|now|You’ve been talking for hours, and one of you yawns.|ดึกแล้ว กลับบ้านกันเถอะ|dùeg láew. glàb bâan gan tòe|It’s late. Let’s go home.|It was late when we got home.|It’s still early. Let’s stay.
friday|soon|You look up from a busy week and see the calendar.|พรุ่งนี้วันศุกร์แล้ว|prûng-née wan-sùg láew|It’s Friday tomorrow already.|It was Friday yesterday.|Friday is still a long way off.
eatfirst|then|Dtây has his keys in his hand, but you’ve just cooked.|กินข้าวแล้วค่อยไป|gin kâaw láew kôi bpai|Eat first, then go.|You’ve eaten and you’ve been.|Go first and eat afterwards.
callme|then|A friend is setting off on a long drive home.|ถึงบ้านแล้วโทรมานะ|tǔeng bâan láew toh maa ná|Call me when you get home.|You called me when you got home.|Call me before you set off.
turnleft|then|You’re telling the driver the way.|เลี้ยวซ้ายแล้วตรงไปครับ|líaw sáai láew dtrong-bpai khráb|Turn left, then go straight on.|You’ve already turned left.|Go straight on, then turn left.
fine|now|You had a stomach ache this morning. A friend asks how you are.|ไม่เป็นไรแล้วครับ|mâi-bpen-rai láew khráb|I’m all right now.|I was all right yesterday.|I’m still not all right.
seeyou|then|You’re leaving work, and you’ll meet the others for dinner.|แล้วเจอกันนะ|láew joe gan ná|See you later.|We’ve already met.|It was good to see you.
openup|now|You walk past the new café with a friend and see people inside.|ร้านเปิดแล้ว|ráan bpòed láew|The café is open now.|The café used to be open.|The café opens next week.
better|soon|Your friend has a cold and feels sorry for himself.|เดี๋ยวก็หายแล้ว|dǐaw gôh hǎai láew|You’ll be better in no time.|You were better yesterday.|You won’t get better.
`).map(([id,k,s,th,rom,en,a,b,by])=>({id,k,s,th,rom,en,no:[a,b],by}));

}
(MORE.gloss??=[]).push(`láang|ล้าง|wash
ság|ซัก|wash (cloth)
sà|สระ|wash (hair)
chéd|เช็ด|wipe
sài|ใส่|put on; wear; put in
taa|ทา|spread on; paint
chèed|ฉีด|spray; inject
hòm|ห่ม|put over you (a blanket)
dtàeng|แต่ง|decorate; dress up
bpòed|เปิด|open; turn on
âa|อ้า|open wide
gaang|กาง|spread out; put up
gàe|แกะ|peel off; unwrap
dtàd|ตัด|cut
hàn|หั่น|slice
sàb|สับ|chop finely
pàa|ผ่า|split; cut open
gohn|โกน|shave
tǔe|ถือ|hold; carry in your hand
ûm|อุ้ม|carry in your arms
bàeg|แบก|carry on your back or shoulder
sà-paai|สะพาย|carry over your shoulder
hîu|หิ้ว|carry by the handle
póg|พก|keep on you
dtè|เตะ|kick
dtee|ตี|hit
dèed|ดีด|pluck
bpào|เป่า|blow
gin|กิน|eat
tàai|ถ่าย|take (a photo)
nâng|นั่ง|sit
àab|อาบ|bathe
wád|วัด|measure
tòhd|ถอด|take off
ao|เอา|want; take
kûen|ขึ้น|go up; get on
bpen|เป็น|be
ráb|รับ|receive; pick up
jàb|จับ|catch; hold
chong|ชง|make (a hot drink)
bpuu|ปู|spread out flat
johng|จอง|book
nád|นัด|arrange to meet
hǎa|หา|look for
tam|ทำ|do; make
hǔng|หุง|cook (rice)
dtôm|ต้ม|boil
pàd|ผัด|stir-fry
yâang|ย่าง|grill
tôhd|ทอด|fry
bpîng|ปิ้ง|toast; grill
tǎam|ถาม|ask
kǒh|ขอ|ask for; may I have
chuan|ชวน|invite
kíd-tǔeng|คิดถึง|miss; think of
plâad|พลาด|miss (a chance)
kàad|ขาด|missing; torn
dtàeg|แตก|break; crack
hàg|หัก|break; snap
sǐa|เสีย|broken; not working
pâa-bpuu-têe-nohn|ผ้าปูที่นอน|bedsheet
phǒm|ผม|I (used by men); hair
luem|ลืม|open (your eyes); forget
dtòg|ตก|fall; miss (a bus or train)
dtìd|ติด|stick; be stuck
léb|เล็บ|nail (on a finger or toe)
grà-sòhb|กระสอบ|sack
bohn|บอล|football; ball
bàed|แบด|badminton
klùi|ขลุ่ย|Thai flute
wàd|หวัด|a cold
joh|จอ|screen
ród-may|รถเมล์|bus
sà-nǎam-bin|สนามบิน|airport
toh-rá-sàb|โทรศัพท์|phone
mûea-kuen|เมื่อคืน|last night
têe-nêe|ที่นี่|here
dtrong|ตรง|at (a spot); straight
paa-sǎa|ภาษา|language
rûub|รูป|picture; photo`);
// Hearing tones (src/23-tones.js and src/23b-pitch.js).
// shapes: tone letter -> name, what it does, and its line: points across (0 to 1) and up (0 low, 1 high).
MORE.tones={shapes:{m:['Mid','stays level',[[0,.5],[1,.44]]],l:['Low','starts low and sinks a little',[[0,.3],[1,.12]]],f:['Falling','climbs to a peak, then drops',[[0,.72],[.3,.95],[1,.12]]],h:['High','drifts up and ends high',[[0,.62],[.4,.66],[1,.96]]],r:['Rising','dips, then climbs',[[0,.3],[.4,.1],[1,.88]]]},
// sets: real words that differ in tone and in nothing else, vowel length included. So near-misses such as ไม่ and ไม้, or เก่า and เก้า, are left out on purpose. Thai romanised tone meaning; next word
sets:`มา maa m come;ม้า máa h horse;หมา mǎa r dog
ข่าว kàaw l news;ข้าว kâaw f rice;ขาว kǎaw r white
เสื่อ sùea l mat;เสื้อ sûea f shirt;เสือ sǔea r tiger
ไกล glai m far;ใกล้ glâi f near
ใหม่ mài l new;ไม่ mâi f not
ไข่ kài l egg;ไข้ kâi f fever
นา naa m rice field;หน้า nâa f face;น้า náa h your mum’s younger sister or brother;หนา nǎa r thick
ปา bpaa m throw;ป่า bpàa l forest;ป้า bpâa f auntie
พอ poh m enough;พ่อ pôh f father
เข่า kào l knee;เข้า kâo f go in
ห้า hâa f five;หา hǎa r look for
สี่ sèe l four;สี sěe r colour
ทา taa m put on (cream or paint);ถ้า tâa f if
ปู bpuu m crab;ปู่ bpùu l your dad’s dad
ยา yaa m medicine;อย่า yàa l don’t;ย่า yâa f your dad’s mum
ใช่ châi f yes, that’s right;ใช้ chái h use
ข่า kàa l galangal, a root like ginger;ค่า kâa f cost, fee;ขา kǎa r leg
ค่ะ khâ f a woman’s polite ending;คะ khá h a woman’s polite ending for questions
วาง waang m put down;ว่าง wâang f free, not busy
ห่าง hàang l far apart;ห้าง hâang f shopping centre;หาง hǎang r tail
หนี้ nêe f debt;หนี něe r run away
พา paa m take someone somewhere;ผ่า pàa l cut open;ผ้า pâa f cloth
พี่ pêe f older brother or sister;ผี pěe r ghost
สื่อ sùe l the media;ซื่อ sûe f honest;ซื้อ súe h buy
ส่วน sùan l part;สวน sǔan r garden
ทราย saai m sand;ซ้าย sáai h left;สาย sǎai r late
หมู่ mùu l group;หมู mǔu r pig
หม้อ môh f cooking pot;หมอ mǒh r doctor
กาว gaaw m glue;ก้าว gâaw f a step
เกา gao m scratch;เก่า gào l old (for things)
คอ koh m neck;ข้อ kôh f joint; point;ขอ kǒh r ask for
ก่อน gòhn l before, first;ก้อน gôhn f lump
ไฟ fai m light, fire;ไฝ fǎi r a mole on your skin
ฝ่า fàa l go through (a red light);ฟ้า fáa h sky;ฝา fǎa r lid
ล่าง lâang f lower, bottom;ล้าง láang h wash
ทัวร์ tua m tour;ถั่ว tùa l nuts, beans;ทั่ว tûa f all over
เนื้อ núea h beef, meat;เหนือ nǔea r north
นั่ง nâng f sit;หนัง nǎng r film
นอน nohn m lie down, sleep;หนอน nǒhn r worm
ผัด pàd l stir-fry;พัด pád h a hand fan
ผัก pàg l vegetables;พัก pág h rest
เผ็ด pèd l spicy;เพชร péd h diamond
ขาด kàad l torn, missing;คาด kâad f fasten (a seat belt)
สิบ sìb l ten;ซิป síb h zip
เหล็ก lèg l iron, steel;เล็ก lég h small
หมด mòd l used up;มด mód h ant
หลับ làb l asleep;ลับ láb h secret
ไหล่ lài l shoulder;ไล่ lâi f chase away;ไหล lǎi r flow
หล่อ lòh l handsome;ล้อ lóh h wheel
ลม lom m wind;ล้ม lóm h fall over
เตา dtao m stove;เต่า dtào l turtle
ตังค์ dtang m money (casual);ตั้ง dtâng f set up
แก่ gàe l old (for people);แก้ gâe f fix
แพง paeng m expensive;แผง pǎeng r market stall
ยาย yaai m your mum’s mum;ย้าย yáai h move house
ชา chaa m tea;ช้า cháa h slow
คำ kam m word;ค่ำ kâm f evening;ขำ kǎm r funny
ทำ tam m do, make;ถ้ำ tâm f cave
ลาน laan m open yard;ล้าน láan h million;หลาน lǎan r grandchild, niece or nephew
มัน man m it;หมั้น mân f get engaged
ตำ dtam m pound;ต่ำ dtàm l low
ทุ่ง tûng f field;ถุง tǔng r bag
เสี่ยง sìang l risky, take a risk;เสียง sǐang r sound, voice
กล่อง glòhng l box;กล้อง glôhng f camera
คาง kaang m chin;ข้าง kâang f side;ค้าง káang h stay overnight
เขี้ยว kîaw f fang;เคี้ยว kíaw h chew;เขียว kǐaw r green
ซ้อน sóhn h overlap; ride on the back of a bike;สอน sǒhn r teach
รู ruu m hole;รู้ rúu h know;หรู rǔu r fancy, luxurious
ยิม yim m gym;ยิ้ม yím h smile
หิ้ว hîu f carry in your hand;หิว hǐu r hungry
คิว kiw m queue;คิ้ว kíw h eyebrow
เค็ม kem m salty;เข็ม kěm r needle
ใส่ sài l put in, wear;ไส้ sâi f filling;ใส sǎi r clear, see-through
ทาย taai m guess;ถ่าย tàai l take (a photo);ท้าย táai h the end, the back
สั่น sàn l shake;สั้น sân f short
ฟัน fan m tooth;ฝัน fǎn r dream
หั่น hàn l slice;หัน hǎn r turn
บน bon m on;บ่น bòn l complain
ขับ kàb l drive;คับ káb h too tight
ผิด pìd l wrong;พิษ píd h poison
หนวด nùad l moustache;นวด nûad f massage
เงา ngao m shadow;เหงา ngǎo r lonely
ไว wai m quick;ไหว wǎi r have the strength for`.split('\n').map(l=>l.split(/;(?=[\u0e00-\u0e7f])/).map(x=>{const [th,rom,t,...en]=x.split(' ');return {th,rom,t,en:en.join(' ')}})),
// lines: what the speaker means to say, with the word to listen for in [brackets]. The last column is the wrong word that may be read instead: always from the same set above.
lines:`ยังไม่ได้กิน[ข้าว]เลย|yang mâi dâai gin [kâaw] loei|I haven’t eaten yet.|ข่าว
ที่บ้านเลี้ยง[หมา]สองตัว|têe bâan líang [mǎa] sǒng dtua|We have two dogs at home.|ม้า
เพิ่งซื้อ[เสื้อ]ใหม่มา|pôeng súe [sûea] mài maa|I’ve just bought a new shirt.|เสื่อ
บ้านอยู่[ใกล้]มาก|bâan yùu [glâi] mâag|The house is very near.|ไกล
ผมไม่กิน[ไข่]ครับ|phǒm mâi gin [kài] khráb|I don’t eat eggs.|ไข้
อยู่ชั้น[ห้า]ครับ|yùu chán [hâa] khráb|It’s on the fifth floor.|หา
เราไปกัน[สี่]คน|rao bpai gan [sèe] khon|Four of us are going.|สี
[พี่]อยู่ข้างบน|[pêe] yùu kâang-bon|My older brother is upstairs.|ผี
เพิ่งไปหา[หมอ]มา|pôeng bpai hǎa [mǒh] maa|I’ve just been to the doctor.|หม้อ
วันนี้[ฟ้า]สวยมาก|wan-née [fáa] sǔay mâag|The sky is beautiful today.|ฝา
ไปกิน[ชา]กันไหม|bpai gin [chaa] gan mái|Shall we go for tea?|ช้า
เมื่อคืน[ฝัน]แปลกมาก|mûea-kuen [fǎn] bplàeg mâag|I had a very strange dream last night.|ฟัน
ปวด[ฟัน]มากเลย|bpùad [fan] mâag loei|My tooth really hurts.|ฝัน
กำลัง[ทำ]อะไรอยู่|gam-lang [tam] à-rai yùu|What are you doing?|ถ้ำ
ลูกไม่ชอบกิน[ผัก]|lûug mâi chôhb gin [pàg]|My child doesn’t like vegetables.|พัก
ขอ[พัก]ห้านาที|kǒh [pág] hâa naa-tee|Let me rest for five minutes.|ผัก
เดี๋ยวผม[ขับ]เอง|dǐaw phǒm [kàb] ayng|I’ll drive.|คับ
แบต[หมด]แล้ว|bàed [mòd] láew|The battery’s flat.|มด
ห้อง[เล็ก]ไปหน่อย|hôhng [lég] bpai nòi|The room is a bit too small.|เหล็ก
อย่า[บ่น]ได้ไหม|yàa [bòn] dâai mái|Can you stop complaining?|บน
เดือนหน้าจะ[ย้าย]บ้าน|duean-nâa jà [yáai] bâan|I’m moving house next month.|ยาย
ช่วย[แก้]ให้หน่อย|chûay [gâe] hâi nòi|Please fix it for me.|แก่
ไม่[รู้]เลย|mâi [rúu] loei|I have no idea.|รู
ไม่[เผ็ด]เลย|mâi [pèd] loei|It isn’t spicy at all.|เพชร
[หิว]มากเลย|[hǐu] mâag loei|I’m really hungry.|หิ้ว
[ถ้า]ฝนตกก็ไม่ไป|[tâa] fǒn dtòg gôh mâi bpai|If it rains, I won’t go.|ทา
วันนี้ไม่[ว่าง]|wan-née mâi [wâang]|I’m not free today.|วาง
อัน[ใหม่]ดีกว่า|an [mài] dee gwàa|The new one is better.|ไม่
ไป[นวด]กันไหม|bpai [nûad] gan mái|Shall we go for a massage?|หนวด
แถวนี้[แพง]มาก|tǎew-née [paeng] mâag|It’s very expensive around here.|แผง
เลี้ยว[ซ้าย]ข้างหน้า|líaw [sáai] kâang-nâa|Turn left up ahead.|สาย
ขอโทษที่มา[สาย]|kǒh-tôhd têe maa [sǎai]|Sorry I’m late.|ซ้าย
อย่าลืมกิน[ยา]|yàa luem gin [yaa]|Don’t forget to take your medicine.|ย่า
ไปดู[หนัง]กันไหม|bpai duu [nǎng] gan mái|Shall we go and see a film?|นั่ง
แกงนี้[เค็ม]ไป|gaeng née [kem] bpai|This curry is too salty.|เข็ม
อยู่[บน]โต๊ะ|yùu [bon] dtó|It’s on the table.|บ่น
แมว[นอน]อยู่|maew [nohn] yùu|The cat is asleep.|หนอน
[ล้าง]มือก่อน|[láang] mue gòhn|Wash your hands first.|ล่าง
เปิด[กล้อง]หน่อย|bpòed [glôhng] nòi|Turn your camera on, please.|กล่อง
สอง[ล้าน]บาท|sǒng [láan] bàad|Two million baht.|หลาน
[เสียง]ดังไปหน่อย|[sǐang] dang bpai nòi|The sound is a bit too loud.|เสี่ยง
ขอ[ถุง]หน่อย|kǒh [tǔng] nòi|Could I have a bag?|ทุ่ง`.split('\n').map(l=>{const [th,rom,en,bad]=l.split('|'),w=th.match(/\[(.+)\]/)[1],off=s=>s.replace(/[[\]]/g,'');return {th:off(th),rom:off(rom),en,w,bad,swap:th.replace(`[${w}]`,bad)}}),
// check: words almost everybody knows, by tone. Two of each are used to test the voice.
check:{m:'มา ชา แพง ไกล ทำ',l:'ไข่ สี่ เก่า ผัก เผ็ด',f:'ข้าว ใกล้ ใช่ ห้า นั่ง',h:'ช้า ซื้อ ซ้าย รู้ เล็ก',r:'หมา หมู หิว หมอ ขอ'},
// mirror: words that are easy to hold, two for each tone
mirror:'มา นา ป่า ปู่ ข้าว ป้า ม้า ช้า หมา หา'.split(' ')};
// Meanings for the words above, for anyone who taps them.
(MORE.gloss??=[]).push(MORE.tones.sets.flat().map(w=>`${w.rom}|${w.th}|${w.en}`).join('\n'));
(MORE.gloss??=[]).push(`líang|เลี้ยง|keep (a pet); look after
duean-nâa|เดือนหน้า|next month
kâang-nâa|ข้างหน้า|ahead; in front
tǎew-née|แถวนี้|around here`);
// Real voices (src/47-real-voices.js).
// lines: the fast-ears lines read aloud by people, by their everyday form in data/fast.js, in reading order. Once anyone has recorded them, add new ones at the end only.
// clips: MADE BY tools/voices.py. Don't edit it by hand. One row for each line a person read, once somebody has listened and agreed the words:
//   {k: the line, p: person number, c: [start, end] of the careful reading in seconds, e: [start, end] of the everyday one, and if they said it another way: fth, from, gap}
// The recordings (game/voices/) and people's names are never kept here, because this file is public.
MORE.voices={lines:`ไปละนะ
กินข้าวยัง
จริงป่ะ
เค้าไม่อยู่
ทำไงดี
ไรนะ
งี้ก็ได้
ไม่มีตังค์
ใก้ถึงละ
เรียนมหาลัย
เติมเงินเท่าไหร่ดี
รอนานรึยัง
จะไปยังไงดี
นั่งมอไซค์เร็วกว่า
เผ็ดมะ
ยี่บห้าบาท
หวานไปป่าว
เจอกันเมื่อไหร่ดี
ลิฟต์เสียอีกละ
โลละเท่าไหร่
ขายอะไรมั่ง
เป็นไงบ้าง
ฝนจะตกรึเปล่า
น้ำท่วมเหรอ
ลุงอยู่โรงบาล
พุ่งนี้ไปวัดกัน
งั้นไปก่อนนะ
เปิดปะตูหน่อย
กับบ้านกัน
อยู่ไหนแล้ว`.split('\n'),
clips:[]};
// CONTENT ONLY. "Who am I talking to?": what to call people, and yourself.
// Scene: id; face (someone from PEOPLE) or nobody for a stranger; place (optional: where in the game it happens); t (food, go, home, work, friends);
//   who, f (what you can tell about them, always compared with you); s (the scene); want (what you mean to say); ask (optional question);
//   o: the lines to choose from [grade, Thai, romanised, reason]. fo: the same for players who say chǎn and khâ, where swapping the endings isn't enough.
// Grades: yes fits. stiff / close / near are all fine to say, but a bit stiff / a bit familiar / not the usual word. no raises an eyebrow.
// Lines are written with ผม and ครับ. For the chǎn version, khráb becomes khá before a comma or a question mark, and khâ anywhere else, so punctuate with care.
MORE.who=[
{id:'cook',face:'nit',place:'kitchen',t:'food',who:'The cook at a noodle shop',f:['A few years older than you','He’s waiting for your order'],s:'You’ve chosen a table and he looks up from the pot.',want:'Excuse me, can I order?',o:[
 ['yes','พี่ครับ สั่งหน่อยครับ','pêe khráb, sàng nòi khráb','Pêe is warm and polite for anyone a bit older, even a stranger.'],
 ['stiff','คุณครับ สั่งหน่อยครับ','khun khráb, sàng nòi khráb','Khun is polite but distant, more office than noodle shop.'],
 ['no','ลุงครับ สั่งหน่อยครับ','lung khráb, sàng nòi khráb','Lung is for a man around your parents’ age, so you’ve just added twenty years.']]},
{id:'mango',t:'food',who:'A woman selling fruit by the road',f:['About your mother’s age','You’ve never met'],s:'Her mangoes look good and there’s no price on them.',want:'How much is a kilo?',o:[
 ['yes','ป้าครับ กิโลละเท่าไหร่ครับ','bpâa khráb, gì-loh lá tâo-rài khráb?','Bpâa is friendly for a stallholder who is clearly your mother’s age.'],
 ['yes','พี่ครับ กิโลละเท่าไหร่ครับ','pêe khráb, gì-loh lá tâo-rài khráb?','Pêe takes a few years off her, and nobody minds that.'],
 ['stiff','คุณครับ กิโลละเท่าไหร่ครับ','khun khráb, gì-loh lá tâo-rài khráb?','It’s polite, but it keeps her at arm’s length at a friendly fruit stall.'],
 ['no','ยายครับ กิโลละเท่าไหร่ครับ','yaai khráb, gì-loh lá tâo-rài khráb?','Yaai is for someone your grandmother’s age, so she may not thank you.']]},
{id:'shirt',t:'food',place:'market',who:'A woman selling shirts at the market',f:['Perhaps five years older than you','You’ve never met'],s:'You like a shirt, but it looks small.',want:'Do you have a bigger size?',o:[
 ['yes','พี่ครับ มีไซซ์ใหญ่กว่านี้ไหมครับ','pêe khráb, mee sái yài gwàa née mái khráb?','Pêe is right for a woman a little older than you.'],
 ['stiff','คุณครับ มีไซซ์ใหญ่กว่านี้ไหมครับ','khun khráb, mee sái yài gwàa née mái khráb?','Nothing rude about it, but market talk is usually warmer than khun.'],
 ['no','ป้าครับ มีไซซ์ใหญ่กว่านี้ไหมครับ','bpâa khráb, mee sái yài gwàa née mái khráb?','Bpâa tells a woman only slightly older than you that she looks like your mother.']]},
{id:'jeh',t:'food',place:'market',face:'mai',who:'The owner of a busy market stall',f:['Ten years older than you','Everyone calls her jéh'],s:'You’ve heard three customers call her jéh. You’re buying a lot today.',want:'Can you knock a bit off?',o:[
 ['yes','เจ๊ครับ ลดหน่อยได้ไหมครับ','jéh khráb, lód nòi dâai mái khráb?','Jéh means big sister in Thai-Chinese families, and the other customers have shown you she’s happy with it.'],
 ['yes','พี่ครับ ลดหน่อยได้ไหมครับ','pêe khráb, lód nòi dâai mái khráb?','Pêe always works for someone older, whether or not the family is Chinese.'],
 ['stiff','คุณครับ ลดหน่อยได้ไหมครับ','khun khráb, lód nòi dâai mái khráb?','Khun is so formal that it doesn’t help you haggle.'],
 ['no','น้องครับ ลดหน่อยได้ไหมครับ','nóhng khráb, lód nòi dâai mái khráb?','Nóhng is for someone younger, and she’s ten years older than you.']]},
{id:'hia',t:'food',who:'The owner of a hardware shop',f:['A man about ten years older than you','His staff call him hia'],s:'He’s at the counter with his accounts. You need a light bulb.',want:'Do you have light bulbs?',o:[
 ['yes','เฮียครับ มีหลอดไฟไหมครับ','hia khráb, mee lòhd-fai mái khráb?','Hia means big brother in Thai-Chinese families, and it’s what people already call him here. Keep the tone flat, because with a falling tone it’s a strong insult.'],
 ['yes','พี่ครับ มีหลอดไฟไหมครับ','pêe khráb, mee lòhd-fai mái khráb?','Pêe is the safe choice for any man somewhat older than you.'],
 ['stiff','คุณครับ มีหลอดไฟไหมครับ','khun khráb, mee lòhd-fai mái khráb?','It’s correct, but it sounds like a letter from the bank.'],
 ['no','ตาครับ มีหลอดไฟไหมครับ','dtaa khráb, mee lòhd-fai mái khráb?','Dtaa is for a man your grandfather’s age.']]},
{id:'waiter',t:'food',place:'food',who:'A student waiting tables in the evening',f:['Clearly younger than you','You’ve never met'],s:'You’ve finished eating and you catch his eye.',want:'Could we have the bill, please?',o:[
 ['yes','น้องครับ เช็คบิลด้วยครับ','nóhng khráb, chég-bin dûay khráb','Nóhng is the usual friendly word for a younger waiter.'],
 ['stiff','คุณครับ เช็คบิลด้วยครับ','khun khráb, chég-bin dûay khráb','He’ll come, but khun sounds a little cool to someone so much younger.'],
 ['no','ลูกครับ เช็คบิลด้วยครับ','lûug khráb, chég-bin dûay khráb','Lûug means my child, so it only suits someone old enough to be his parent.']]},
{id:'till',t:'food',place:'super',face:'fon',who:'The cashier at the supermarket',f:['Younger than you','She’s already serving you'],s:'She’s scanning your shopping, and you’d like a bag.',want:'A bag too, please.',o:[
 ['yes','ขอถุงด้วยครับ','kǒh tǔng dûay khráb','She’s already looking at you, so you don’t need to call her anything.'],
 ['yes','น้องครับ ขอถุงด้วยครับ','nóhng khráb, kǒh tǔng dûay khráb','Nóhng is friendly, and handy if she has looked away.'],
 ['stiff','คุณครับ ขอถุงด้วยครับ','khun khráb, kǒh tǔng dûay khráb','It’s polite, but leaving it out would sound more natural.'],
 ['no','เธอ ขอถุงด้วย','toe, kǒh tǔng dûay','Toe is for close friends and couples, so to a cashier it sounds rude.']]},
{id:'usual',t:'food',place:'cafe',face:'beem',who:'Beem, who makes your coffee',f:['Younger than you','You chat most mornings'],s:'He told you his name weeks ago. You want what you always have.',want:'The usual, please.',o:[
 ['yes','น้องบีม เอาเหมือนเดิมครับ','nóhng beem, ao mǔean doem khráb','Nóhng plus his name is friendly and shows you remember him.'],
 ['stiff','คุณบีม เอาเหมือนเดิมครับ','khun beem, ao mǔean doem khráb','Khun plus a name is polite, but you’re past that after weeks of chatting.'],
 ['close','บีม เอาเหมือนเดิมครับ','beem, ao mǔean doem khráb','His name alone is how his friends talk to him, so it depends how close you feel.']]},

{id:'taxi',t:'go',place:'taxi',face:'chai',who:'Your taxi driver',f:['About your father’s age','He’s driving you home'],s:'You’re nearly home and want to get out at the corner.',want:'Stop here, please.',o:[
 ['yes','ลุงครับ จอดตรงนี้ครับ','lung khráb, jòhd dtrong-née khráb','Lung is warm and respectful for a man your father’s age.'],
 ['yes','พี่ครับ จอดตรงนี้ครับ','pêe khráb, jòhd dtrong-née khráb','Pêe works for almost any driver.'],
 ['stiff','คุณครับ จอดตรงนี้ครับ','khun khráb, jòhd dtrong-née khráb','He’ll stop, but Thai passengers rarely call a driver khun.'],
 ['no','น้องครับ จอดตรงนี้ครับ','nóhng khráb, jòhd dtrong-née khráb','Nóhng makes him your junior, and he’s your father’s age.']]},
{id:'motosai',t:'go',who:'A motorbike taxi rider in a helmet',f:['You can’t tell his age','You’ve never met'],s:'He could be a bit older or a bit younger than you. It’s hard to say under the helmet.',want:'How much to the market?',o:[
 ['yes','พี่ครับ ไปตลาดเท่าไหร่ครับ','pêe khráb, bpai dtà-làad tâo-rài khráb?','When you can’t tell, pêe is the safe guess, because aiming a little high is polite.'],
 ['close','น้องครับ ไปตลาดเท่าไหร่ครับ','nóhng khráb, bpai dtà-làad tâo-rài khráb?','It’s fine if he’s younger, but awkward if the helmet comes off and he isn’t.'],
 ['stiff','คุณครับ ไปตลาดเท่าไหร่ครับ','khun khráb, bpai dtà-làad tâo-rài khráb?','Khun avoids guessing his age, but it sounds formal at the side of the road.']]},
{id:'station',t:'go',place:'bts',face:'mana',who:'A member of staff at the BTS',f:['About your age','In uniform'],s:'You can’t find the right way out.',want:'Excuse me, where is exit two?',o:[
 ['yes','ขอโทษครับ ทางออกสองอยู่ไหนครับ','kǒh-tôhd khráb. taang-òhg sǒng yùu nǎi khráb?','Excuse me works on anybody, so you don’t have to call him anything.'],
 ['yes','พี่ครับ ทางออกสองอยู่ไหนครับ','pêe khráb, taang-òhg sǒng yùu nǎi khráb?','Pêe is common for staff who are helping you, even if they’re about your age.'],
 ['stiff','คุณครับ ทางออกสองอยู่ไหนครับ','khun khráb, taang-òhg sǒng yùu nǎi khráb?','It’s correct and a bit formal.'],
 ['no','ลุงครับ ทางออกสองอยู่ไหนครับ','lung khráb, taang-òhg sǒng yùu nǎi khráb?','Lung puts him in your father’s generation.']]},
{id:'rider',t:'go',place:'hdoor',face:'gohf',who:'A delivery rider on the phone',f:['He sounds younger than you','He calls you pêe'],s:'He’s downstairs with your dinner. You tell him you’re on your way.',want:'I’ll be right down.',ask:'What do you call yourself?',o:[
 ['yes','เดี๋ยวพี่ลงไปนะครับ','dǐaw pêe long bpai ná khráb','He calls you pêe, so you can call yourself pêe too, and it sounds kind.'],
 ['yes','เดี๋ยวลงไปนะครับ','dǐaw long bpai ná khráb','Leaving yourself out is very natural, since it’s clear who is coming down.'],
 ['no','เดี๋ยวหนูลงไปนะครับ','dǐaw nǔu long bpai ná khráb','Nǔu makes you the younger one, and he has just called you pêe. Grown men don’t normally call themselves nǔu at all.']],fo:[
 ['yes','เดี๋ยวพี่ลงไปนะคะ','dǐaw pêe long bpai ná khá','He calls you pêe, so you can call yourself pêe too, and it sounds kind.'],
 ['yes','เดี๋ยวลงไปนะคะ','dǐaw long bpai ná khá','Leaving yourself out is very natural, since it’s clear who is coming down.'],
 ['no','เดี๋ยวหนูลงไปนะคะ','dǐaw nǔu long bpai ná khá','Nǔu makes you the younger one, and he has just called you pêe.']]},
{id:'oldman',t:'go',who:'An old man at the bus stop',f:['Your grandfather’s age','You’ve never met'],s:'He’s been sitting there a while, so he may know about the bus.',want:'Has the bus come yet?',o:[
 ['yes','คุณตาครับ รถเมล์มาหรือยังครับ','khun dtaa khráb, ród-may maa rǔe yang khráb?','Khun in front of dtaa makes it both warm and respectful.'],
 ['yes','ลุงครับ รถเมล์มาหรือยังครับ','lung khráb, ród-may maa rǔe yang khráb?','Lung is kind to any older man, and he won’t mind losing a few years.'],
 ['stiff','คุณครับ รถเมล์มาหรือยังครับ','khun khráb, ród-may maa rǔe yang khráb?','Khun on its own is polite but a little cold to an old man.'],
 ['no','น้องครับ รถเมล์มาหรือยังครับ','nóhng khráb, ród-may maa rǔe yang khráb?','Nóhng is for someone younger than you, so it could sound like a joke at his expense.']]},

{id:'daeng',t:'home',place:'farm',face:'daeng',who:'Your neighbour, whose name is Daeng',f:['Your father’s age','You see him every day'],s:'He’s feeding his chickens as you walk past.',want:'Hello.',o:[
 ['yes','สวัสดีครับลุงแดง','sà-wàd-dee khráb lung daeng','Lung plus his name is just what a good neighbour says.'],
 ['stiff','สวัสดีครับคุณแดง','sà-wàd-dee khráb khun daeng','Khun Daeng is polite, but you’ve lived next door too long for it.'],
 ['no','สวัสดีครับแดง','sà-wàd-dee khráb daeng','A bare name for someone your father’s age sounds disrespectful.']]},
{id:'full',t:'home',place:'temple',face:'saa',who:'Grandma Sǎa, who keeps feeding you',f:['Your grandmother’s age','She calls you lûug'],s:'She’s holding out a third helping, and you really can’t.',want:'I’m full now.',ask:'What do you call yourself?',o:[
 ['yes','อิ่มแล้วครับยาย','ìm láew khráb yaai','You can leave yourself out, because it’s obvious who is full.'],
 ['yes','ผมอิ่มแล้วครับยาย','phǒm ìm láew khráb yaai','Phǒm with khráb is always polite to someone older.'],
 ['close','เราอิ่มแล้วยาย','rao ìm láew yaai','Rao with no khráb is how you talk to friends, though a grandma who loves you may let it go.'],
 ['no','พี่อิ่มแล้วครับยาย','pêe ìm láew khráb yaai','Pêe makes you the older one, which can’t be right with a grandma.']],fo:[
 ['yes','อิ่มแล้วค่ะยาย','ìm láew khâ yaai','You can leave yourself out, because it’s obvious who is full.'],
 ['yes','หนูอิ่มแล้วค่ะยาย','nǔu ìm láew khâ yaai','Many women call themselves nǔu with someone much older, and it sounds sweet and respectful.'],
 ['stiff','ฉันอิ่มแล้วค่ะยาย','chǎn ìm láew khâ yaai','Chǎn is correct, but a little cool to a grandma who calls you lûug.'],
 ['no','พี่อิ่มแล้วค่ะยาย','pêe ìm láew khâ yaai','Pêe makes you the older one, which can’t be right with a grandma.']]},
{id:'mum',t:'friends',who:'Your friend’s mother',f:['Your friend is about your age','You’re meeting for the first time'],s:'Your friend has brought you home for lunch, and she opens the door.',want:'Hello.',o:[
 ['yes','สวัสดีครับคุณแม่','sà-wàd-dee khráb khun mâe','People often call a friend’s mother khun mâe, and it makes you part of the family.'],
 ['close','สวัสดีครับป้า','sà-wàd-dee khráb bpâa','Bpâa is friendly and many people say it, but khun mâe is the more careful choice the first time.'],
 ['no','สวัสดีครับคุณ','sà-wàd-dee khráb khun','Khun on its own after hello sounds as if you’ve forgotten who she is.']]},
{id:'cleaner',t:'home',place:'hlaundry',face:'dtim',who:'Dtǐm, who cleans your flat',f:['About your mother’s age','She comes every week'],s:'You’re looking for the shirt she washed.',want:'Where’s the shirt?',o:[
 ['yes','ป้าติ๋มครับ เสื้ออยู่ไหนครับ','bpâa dtǐm khráb, sûea yùu nǎi khráb?','Bpâa plus her name is respectful and shows you know her.'],
 ['stiff','แม่บ้านครับ เสื้ออยู่ไหนครับ','mâe-bâan khráb, sûea yùu nǎi khráb?','Mâe-bâan is her job, which is fine for a stranger but distant when you know her name.'],
 ['no','ติ๋ม เสื้ออยู่ไหน','dtǐm, sûea yùu nǎi?','A bare name to a woman your mother’s age sounds like giving orders.']]},
{id:'plumber',t:'home',place:'hbath',face:'eg',who:'The plumber at your door',f:['A bit older than you','Here to fix your bathroom'],s:'He’s asking what the problem is.',want:'The water isn’t running.',o:[
 ['yes','ช่างครับ น้ำไม่ไหลครับ','châang khráb, náam mâi lǎi khráb','Châang respects his skill, and it works for plumbers, electricians and mechanics.'],
 ['yes','พี่ช่างครับ น้ำไม่ไหลครับ','pêe châang khráb, náam mâi lǎi khráb','Pêe in front of the job makes it friendlier still.'],
 ['stiff','คุณครับ น้ำไม่ไหลครับ','khun khráb, náam mâi lǎi khráb','It’s polite, but his job is the more natural thing to call him.'],
 ['no','ครูครับ น้ำไม่ไหลครับ','kruu khráb, náam mâi lǎi khráb','Kruu is for teachers, so he’ll wonder who you mean.']]},
{id:'manager',t:'home',place:'condo',face:'naen',who:'Naen, the manager of your building',f:['A little older than you','You’ve met twice, on business'],s:'You drop in at her office about the air con.',want:'My air con is broken.',o:[
 ['yes','คุณแนนครับ แอร์เสียครับ','khun naen khráb, ae sǐa khráb','This is where khun shines: with a name, in an office, with someone you don’t know well.'],
 ['close','พี่แนนครับ แอร์เสียครับ','pêe naen khráb, ae sǐa khráb','Pêe Naen is friendly, and will fit once you know each other better.'],
 ['no','แนน แอร์เสีย','naen, ae sǐa','A bare name with no polite ending sounds as if she works for you.']]},
{id:'guard',t:'home',place:'condo',who:'The security guard downstairs',f:['Perhaps five years older than you','You pass him every day'],s:'You’re expecting a parcel.',want:'Is there a parcel for me?',o:[
 ['yes','พี่ครับ มีพัสดุไหมครับ','pêe khráb, mee pád-sà-dù mái khráb?','Pêe treats him as a person first, not a uniform.'],
 ['stiff','คุณครับ มีพัสดุไหมครับ','khun khráb, mee pád-sà-dù mái khráb?','Khun is polite but cool for someone you greet every day.'],
 ['no','ยาม มีพัสดุไหม','yaam, mee pád-sà-dù mái?','Yaam is just the word guard, and calling someone that sounds as if you’re looking down on him.']]},
{id:'child',t:'home',who:'A girl from the flat next door',f:['About six years old','She’s staring at you in the lift'],s:'She smiles, so you say hello and ask her name.',want:'What’s your name?',ask:'What do you call her?',o:[
 ['yes','หนูชื่ออะไรครับ','nǔu chûe à-rai khráb?','Nǔu also means you, when you’re talking to a small child.'],
 ['yes','น้องชื่ออะไรครับ','nóhng chûe à-rai khráb?','Nóhng is friendly for any child you don’t know.'],
 ['stiff','คุณชื่ออะไรครับ','khun chûe à-rai khráb?','She’ll understand, but khun to a six-year-old sounds like an interview.']]},
{id:'fence',t:'home',place:'farm',face:'noi',who:'Nói, who runs the farm stall',f:['Your mother’s age','She calls herself bpâa'],s:'You’ve known her for months, but you haven’t seen her all week.',want:'How are you?',ask:'How do you say “you” to her?',o:[
 ['yes','ป้าน้อยสบายดีไหมครับ','bpâa nói sà-baai-dee mái khráb?','What you call her can stand in for you, so there’s no need for khun at all.'],
 ['stiff','คุณสบายดีไหมครับ','khun sà-baai-dee mái khráb?','Khun is what textbooks teach, but to someone you know well it sounds distant.'],
 ['no','น้อยสบายดีไหม','nói sà-baai-dee mái?','Her bare name leaves out the respect her age deserves.']]},

{id:'goi',t:'work',who:'Gôi, who sits next to you at work',f:['Two years older than you','Everyone calls her Pêe Gôi'],s:'You’re stuck and need a minute of her time.',want:'Can I ask you something?',o:[
 ['yes','พี่ก้อยครับ ขอถามหน่อยครับ','pêe gôi khráb, kǒh tǎam nòi khráb','Two years is enough to make her pêe, and your workmates already call her that.'],
 ['stiff','คุณก้อยครับ ขอถามหน่อยครับ','khun gôi khráb, kǒh tǎam nòi khráb','Khun Gôi suits emails and other departments more than the next desk.'],
 ['no','ก้อย ขอถามหน่อย','gôi, kǒh tǎam nòi','Everyone else says pêe, so her bare name stands out in the wrong way.']]},
{id:'client',t:'work',who:'Sǒm-chaai, a new customer',f:['A bit older than you','This is your first meeting'],s:'He has just come into the meeting room.',want:'Please take a seat.',o:[
 ['yes','คุณสมชายครับ เชิญนั่งครับ','khun sǒm-chaai khráb, choen nâng khráb','Khun plus the first name is the standard polite form in business, and Thais use first names even here.'],
 ['close','พี่สมชายครับ เชิญนั่งครับ','pêe sǒm-chaai khráb, choen nâng khráb','Many customers do become pêe, but it’s better to wait until you know each other.'],
 ['no','สมชาย เชิญนั่งครับ','sǒm-chaai, choen nâng khráb','First names are normal in Thailand, but not without khun or pêe in front.']]},
{id:'intro',t:'work',who:'A room of new customers',f:['Most are older than you','A formal meeting'],s:'It’s your turn to introduce yourself. You begin with where you work.',want:'I work in Bangkok.',ask:'What do you call yourself?',o:[
 ['yes','ผมทำงานที่กรุงเทพครับ','phǒm tam-ngaan têe grung-tâyb khráb','Phǒm is right for a man in any meeting, from the newest member of staff to the boss.'],
 ['close','เราทำงานที่กรุงเทพครับ','rao tam-ngaan têe grung-tâyb khráb','Rao is relaxed and can also mean we, so it’s a little loose for a formal meeting.'],
 ['no','พี่ทำงานที่กรุงเทพครับ','pêe tam-ngaan têe grung-tâyb khráb','Pêe puts you above a room of people older than you.']],fo:[
 ['yes','ดิฉันทำงานที่กรุงเทพค่ะ','dì-chǎn tam-ngaan têe grung-tâyb khâ','Dì-chǎn is the formal way for a woman to say I, and this is the place for it.'],
 ['close','เราทำงานที่กรุงเทพค่ะ','rao tam-ngaan têe grung-tâyb khâ','Rao is relaxed and can also mean we, so it’s a little loose for a formal meeting.'],
 ['no','พี่ทำงานที่กรุงเทพค่ะ','pêe tam-ngaan têe grung-tâyb khâ','Pêe puts you above a room of people older than you.']]},
{id:'teacher',t:'work',who:'Your Thai teacher',f:['Younger than you','She teaches at a language school'],s:'There’s a word on the board you don’t know.',want:'What does this word mean?',o:[
 ['yes','ครูครับ คำนี้แปลว่าอะไรครับ','kruu khráb, kam née bplae wâa à-rai khráb?','Her job matters more than her age, so a younger teacher is still kruu.'],
 ['stiff','อาจารย์ครับ คำนี้แปลว่าอะไรครับ','aa-jaan khráb, kam née bplae wâa à-rai khráb?','Aa-jaan is respectful but a little grand here, as it’s used mostly at universities.'],
 ['no','น้องครับ คำนี้แปลว่าอะไรครับ','nóhng khráb, kam née bplae wâa à-rai khráb?','She may be younger, but calling your teacher nóhng forgets who is teaching.']]},
{id:'lecturer',t:'work',who:'A university lecturer',f:['Older than you','She’s just given a talk'],s:'You go up to her afterwards with a question.',want:'May I ask you something?',o:[
 ['yes','อาจารย์ครับ ขอถามหน่อยครับ','aa-jaan khráb, kǒh tǎam nòi khráb','Aa-jaan is what everybody calls a lecturer, even outside the university.'],
 ['near','ครูครับ ขอถามหน่อยครับ','kruu khráb, kǒh tǎam nòi khráb','Kruu is for school teachers, so it’s kind but not quite her job.'],
 ['no','คุณครับ ขอถามหน่อยครับ','khun khráb, kǒh tǎam nòi khráb','To a lecturer, plain khun leaves out the respect her work earns.']]},
{id:'doctor',t:'work',place:'clinic',face:'ploi',who:'The doctor at the clinic',f:['Younger than you','This is your first visit'],s:'She asks what’s wrong.',want:'I have a sore throat.',o:[
 ['yes','คุณหมอครับ เจ็บคอครับ','khun mǒh khráb, jèb-koh khráb','Khun mǒh is polite for any doctor, whatever their age.'],
 ['yes','หมอครับ เจ็บคอครับ','mǒh khráb, jèb-koh khráb','Plain mǒh is everyday and perfectly respectful.'],
 ['near','พี่ครับ เจ็บคอครับ','pêe khráb, jèb-koh khráb','She won’t be offended, but people use the job here, not the age.'],
 ['no','น้องครับ เจ็บคอครับ','nóhng khráb, jèb-koh khráb','She is younger, but nóhng treats the doctor like a shop assistant.']]},
{id:'nurse',t:'work',place:'hospital',face:'joi',who:'A nurse at the hospital',f:['A few years older than you','She’s walking past'],s:'You need the toilet, and there are no signs.',want:'Where’s the toilet?',o:[
 ['yes','พี่พยาบาลครับ ห้องน้ำอยู่ไหนครับ','pêe pá-yaa-baan khráb, hôhng-náam yùu nǎi khráb?','Pêe plus the job is friendly and clear.'],
 ['yes','คุณพยาบาลครับ ห้องน้ำอยู่ไหนครับ','khun pá-yaa-baan khráb, hôhng-náam yùu nǎi khráb?','Khun plus the job is a touch more formal and just as good.'],
 ['near','หมอครับ ห้องน้ำอยู่ไหนครับ','mǒh khráb, hôhng-náam yùu nǎi khráb?','She may answer with a smile, but she isn’t the doctor.'],
 ['no','ป้าครับ ห้องน้ำอยู่ไหนครับ','bpâa khráb, hôhng-náam yùu nǎi khráb?','She’s only a few years older than you, and bpâa makes her your mother’s age.']]},
{id:'officer',t:'work',place:'immig',face:'wichai',who:'An immigration officer',f:['A bit older than you','In uniform, with a long queue'],s:'He pushes a form across the counter.',want:'Where do I have to sign?',o:[
 ['yes','ขอโทษครับ ต้องเซ็นตรงไหนครับ','kǒh-tôhd khráb. dtông sen dtrong nǎi khráb?','Excuse me and a polite ending are all you need at a counter.'],
 ['yes','พี่ครับ ต้องเซ็นตรงไหนครับ','pêe khráb, dtông sen dtrong nǎi khráb?','Thais often call officials pêe to keep things friendly.'],
 ['stiff','คุณครับ ต้องเซ็นตรงไหนครับ','khun khráb, dtông sen dtrong nǎi khráb?','It’s correct, though it can sound as if you’re about to complain.'],
 ['no','น้องครับ ต้องเซ็นตรงไหนครับ','nóhng khráb, dtông sen dtrong nǎi khráb?','He’s older than you and in charge of your form, so don’t make him your junior.']]},
{id:'change',t:'food',place:'super',face:'fon',who:'The cashier, giving you your change',f:['Younger than you','She says kòhb-khun khâ'],s:'She puts the coins in your hand and smiles.',want:'Thank you.',ask:'How do you thank her?',o:[
 ['yes','ขอบคุณครับ','kòhb-khun khráb','You choose the ending by who is speaking, and you say khráb.'],
 ['close','ขอบคุณ','kòhb-khun','It’s fine from an older customer to a younger cashier, but the ending makes it warmer.'],
 ['no','ขอบคุณค่ะ','kòhb-khun khâ','Khâ is what she says, and copying it is a very common slip for men learning Thai.']],fo:[
 ['yes','ขอบคุณค่ะ','kòhb-khun khâ','Khâ, with a falling tone, goes on statements and thanks.'],
 ['close','ขอบคุณ','kòhb-khun','It’s fine from an older customer to a younger cashier, but the ending makes it warmer.'],
 ['no','ขอบคุณคะ','kòhb-khun khá','Khá, with a high tone, is for questions, so your thanks sounds unfinished.']]},

{id:'hungry',t:'friends',place:'hkitchen',face:'bee',who:'Bee, a close friend',f:['Exactly your age','You talk every day'],s:'The rice still isn’t ready.',want:'I’m hungry.',ask:'What do you call yourself?',o:[
 ['yes','หิวแล้ว','hǐu láew','Between friends you can leave yourself out completely.'],
 ['yes','เราหิวแล้ว','rao hǐu láew','Rao is an easy, friendly way to say I with people your own age.'],
 ['stiff','ผมหิวแล้วครับ','phǒm hǐu láew khráb','It’s polite and correct, but with a close friend it sounds like a meeting.'],
 ['no','พี่หิวแล้ว','pêe hǐu láew','Bee is exactly your age, so pêe sounds as if you’re pulling rank.']]},
{id:'dtay',t:'friends',place:'hliving',face:'dtay',who:'Dtây, an old friend',f:['Exactly your age','You were at school together'],s:'He’s still on your sofa at one o’clock.',want:'Let’s go and eat.',o:[
 ['yes','เต้ ไปกินข้าวกัน','dtây, bpai gin kâaw gan','Same age and close friends, so his name alone is just right.'],
 ['stiff','คุณเต้ ไปกินข้าวกันครับ','khun dtây, bpai gin kâaw gan khráb','So polite that he’ll wonder whether you’re joking or cross.'],
 ['no','น้องเต้ ไปกินข้าวกัน','nóhng dtây, bpai gin kâaw gan','You were in the same class, so nóhng makes him your junior for no reason.']]},
{id:'sister',t:'friends',who:'Bpâeng, your friend’s big sister',f:['Three years older than you','You’ve met a few times'],s:'You’re ordering for the table and it’s her turn.',want:'What would you like to eat?',ask:'How do you say “you” to her?',o:[
 ['yes','พี่แป้งกินอะไรดีครับ','pêe bpâeng gin à-rai dee khráb?','Pêe plus her name can stand in for you, and it’s what Thais do most.'],
 ['stiff','คุณกินอะไรดีครับ','khun gin à-rai dee khráb?','Khun is the word learners reach for, but it keeps a friend’s sister at a distance.'],
 ['no','แป้งกินอะไรดี','bpâeng gin à-rai dee?','She’s older than you, so her bare name needs an invitation first.']]},
{id:'party',t:'friends',who:'Another guest at a party',f:['About your age','You’ve never met'],s:'You’ve been talking for ten minutes and still don’t know each other’s names.',want:'What’s your name?',o:[
 ['yes','คุณชื่ออะไรครับ','khun chûe à-rai khráb?','Two strangers of about the same age is just when khun sounds natural.'],
 ['yes','ชื่ออะไรครับ','chûe à-rai khráb?','You can leave out the you, because you’re looking at them.'],
 ['close','เธอชื่ออะไร','toe chûe à-rai?','Toe is for close friends, and to a stranger it can sound like flirting.']]},
{id:'free',t:'friends',place:'salon',face:'nog',who:'Nóg, who cuts your hair',f:['A few years older than you','A woman you know well'],s:'You’re on the phone, hoping for a haircut today.',want:'Are you free today?',ask:'How do you finish the question?',o:[
 ['yes','พี่นก วันนี้ว่างไหมครับ','pêe nóg, wan-née wâang mái khráb?','The ending depends on you, not on her, so it’s khráb in questions too.'],
 ['close','พี่นก วันนี้ว่างไหม','pêe nóg, wan-née wâang mái?','You know her well enough to get away with it, but the ending keeps it polite.'],
 ['no','พี่นก วันนี้ว่างไหมคะ','pêe nóg, wan-née wâang mái khá?','Khá is a woman’s ending, even when you’re talking to a woman.']],fo:[
 ['yes','พี่นก วันนี้ว่างไหมคะ','pêe nóg, wan-née wâang mái khá?','Questions take khá, with a high tone.'],
 ['close','พี่นก วันนี้ว่างไหม','pêe nóg, wan-née wâang mái?','You know her well enough to get away with it, but the ending keeps it polite.'],
 ['no','พี่นก วันนี้ว่างไหมค่ะ','pêe nóg, wan-née wâang mái khâ?','Khâ, with a falling tone, belongs on statements, so it jars at the end of a question.']]},
{id:'massage',t:'friends',place:'massage',face:'lek',who:'Lég, who does your massage',f:['A few years older than you','You come every week'],s:'She has very strong thumbs.',want:'A bit more gently, please.',o:[
 ['yes','พี่เล็กครับ เบาๆ หน่อยครับ','pêe lég khráb, bao-bao nòi khráb','Pêe plus her name is right for someone a little older you see every week.'],
 ['stiff','คุณครับ เบาๆ หน่อยครับ','khun khráb, bao-bao nòi khráb','You know her name, so plain khun sounds as if you’re annoyed.'],
 ['no','ป้าครับ เบาๆ หน่อยครับ','bpâa khráb, bao-bao nòi khráb','She’s only a few years older than you, and those thumbs are not to be upset.']]}
].map(s=>{for(const k of ['o','fo'])if(s[k])s[k]=s[k].map(([g,th,rom,why])=>({g,th,rom,en:s.want,why}));return s});

// The quick guide on the opening screen: Thai, romanised, when to use it
MORE.whoGuide=[
 ['พี่','pêe','a bit older than you, or you can’t tell'],['น้อง','nóhng','clearly younger than you'],['ป้า','bpâa','a woman about your mother’s age'],['ลุง','lung','a man about your father’s age'],
 ['ยาย','yaai','a woman about your grandmother’s age'],['ตา','dtaa','a man about your grandfather’s age'],['คุณ','khun','business, offices, and strangers about your age'],['ช่าง','châang','anyone who repairs or builds things'],
 ['หมอ','mǒh','doctors'],['ครู','kruu','teachers'],['อาจารย์','aa-jaan','university lecturers'],['เจ๊','jéh','an older woman in a Thai-Chinese shop, if others say it'],['เฮีย','hia','an older man in a Thai-Chinese shop, if others say it; keep the tone flat, as a falling tone makes it a swear word']
].map(([th,rom,en])=>({th,rom,en}));
(MORE.gloss??=[]).push(`
hia|เฮีย|big brother (Thai-Chinese)
aa-jaan|อาจารย์|lecturer; professor
nǔu|หนู|I (a child, or a woman to someone older); you (to a child)
dì-chǎn|ดิฉัน|I (formal, used by women)
mâe-bâan|แม่บ้าน|cleaner; housekeeper
yaam|ยาม|guard
bplae|แปล|mean; translate
ìm|อิ่ม|full (after eating)
ród-may|รถเมล์|bus
bao-bao|เบาๆ|gently
dtǐm|ติ๋ม|Dtǐm (her name)
naen|แนน|Naen (her name)
beem|บีม|Beem (his name)
dtây|เต้|Dtây (his name)
gôi|ก้อย|Gôi (her name)
bpâeng|แป้ง|Bpâeng (her name)
nóg|นก|Nóg (her name)
sǒm-chaai|สมชาย|Sǒm-chaai (his name)`);
// These words have another everyday meaning, so in these lines they are looked up here first.
MORE.whoFirst=`dtaa|คุณตา|grandfather
dtaa|ตาครับ|grandfather
dtaa|ตาคะ|grandfather
lég|พี่เล็ก|Lég (her name)`;
// Tones inside words (src/46-word-tones.js).
// wordTones: a two-syllable word as Thai people say it, then respelt so that a voice reads one syllable with another tone.
// The respelling is built from syllables that are words themselves wherever one fits, since voices read those best. It never gives a rude word or another everyday word.
// real word | romanised | meaning | respelt | romanised
MORE.wordTones=`
อา/หาร|aa-hǎan|food|อา/ห่าน|aa-hàan
มะ/นาว|má-naao|lime|มะ/น้าว|má-náao
มะ/ม่วง|má-mûang|mango|มะ/มวง|má-muang
มะ/พร้าว|má-práaw|coconut|มะ/พราว|má-praaw
แตง/กวา|dtaeng-gwaa|cucumber|แตง/กว่า|dtaeng-gwàa
ผัก/ชี|pàg-chee|coriander|ผัก/ชี้|pàg-chée
เต้า/หู้|dtâo-hûu|tofu|เต่า/หู้|dtào-hûu
บะ/หมี่|bà-mèe|egg noodles|บะ/หมี|bà-měe
ส้ม/ตำ|sôm-dtam|papaya salad|ส้ม/ต่ำ|sôm-dtàm
ต้ม/ยำ|dtôm-yam|hot and sour soup|ต้ม/ย่ำ|dtôm-yâm
ข้าว/เหนียว|kâaw-nǐaw|sticky rice|ข้าว/เนียว|kâaw-niaw
ไข่/ดาว|kài-daao|fried egg|ไข้/ดาว|kâi-daao
ไก่/ย่าง|gài-yâang|grilled chicken|ไก่/ย้าง|gài-yáang
น้ำ/แข็ง|nám-kǎeng|ice|น้ำ/แข่ง|nám-kàeng
น้ำ/มัน|nám-man|oil; petrol|น้ำ/มั่น|nám-mân
กา/แฟ|gaa-fae|coffee|ก่า/แฟ|gàa-fae
ชา/เขียว|chaa-kǐaw|green tea|ชา/เขี้ยว|chaa-kîaw
กระ/เป๋า|grà-bpǎo|bag|กระ/เปา|grà-bpao
รอง/เท้า|rohng-táao|shoes|รอง/ทาว|rohng-taao
ถุง/เท้า|tǔng-táao|socks|ทุ่ง/เท้า|tûng-táao
เสื้อ/ผ้า|sûea-pâa|clothes|เสื้อ/พา|sûea-paa
กาง/เกง|gaang-gayng|trousers|ก้าง/เกง|gâang-gayng
แว่น/ตา|wâen-dtaa|glasses|แหวน/ตา|wǎen-dtaa
หนัง/สือ|nǎng-sǔe|book|หนัง/สื่อ|nǎng-sùe
ดิน/สอ|din-sǒh|pencil|ดิน/ส่อ|din-sòh
มือ/ถือ|mue-tǔe|mobile phone|มือ/ทื่อ|mue-tûe
ประ/ตู|bprà-dtuu|door|ประ/ตู้|bprà-dtûu
หน้า/ต่าง|nâa-dtàang|window|หน้า/ตาง|nâa-dtaang
ห้อง/น้ำ|hôhng-náam|bathroom, toilet|ห้อง/หนาม|hôhng-nǎam
ต้น/ไม้|dtôn-mái|tree|ตน/ไม้|dton-mái
พัด/ลม|pád-lom|fan|พัด/หล่ม|pád-lòm
ร้าน/ค้า|ráan-káa|shop|ร้าน/คา|ráan-kaa
โรง/เรียน|rohng-rian|school|โรง/เหรียญ|rohng-rǐan
รถ/ไฟ|ród-fai|train|รถ/ไฝ|ród-fǎi
ไฟ/ฟ้า|fai-fáa|electricity|ไฟ/ฝา|fai-fǎa
ศา/ลา|sǎa-laa|roadside shelter; pavilion|ศา/ล้า|sǎa-láa
ภู/เขา|puu-kǎo|mountain|ภู/เข่า|puu-kào
ทะ/เล|tá-lay|sea|ทะ/เหล่|tá-lày
อา/จารย์|aa-jaan|teacher; lecturer|อา/จ้าน|aa-jâan
น้อง/สาว|nóhng-sǎao|younger sister|น้อง/ซาว|nóhng-saao
ผี/เสื้อ|pěe-sûea|butterfly|ผี/เสื่อ|pěe-sùea
กระ/ต่าย|grà-dtàai|rabbit|กระ/ต้าย|grà-dtâai
วัน/นี้|wan-née|today|วัน/หนี|wan-něe
เมื่อ/วาน|mûea-waan|yesterday|เมื่อ/หวาน|mûea-wǎan
วัน/เสาร์|wan-sǎo|Saturday|วัน/เซา|wan-sao
รา/คา|raa-kaa|price|รา/ข่า|raa-kàa
ประ/มาณ|bprà-maan|about; roughly|ประ/ม่าน|bprà-mâan
ประ/ชุม|bprà-chum|have a meeting|ประ/ชุ่ม|bprà-chûm
ทำ/ไม|tam-mai|why|ถ้ำ/ไม|tâm-mai
ระ/วัง|rá-wang|be careful|ระ/หวัง|rá-wǎng
อ/ร่อย|à-ròi|delicious|อะ/ร้อย|à-rói
ส/บาย|sà-baai|comfortable; well|สะ/บ่าย|sà-bàai
สง/สัย|sǒng-sǎi|suspect; wonder|สง/ใส่|sǒng-sài
เสีย/ดาย|sǐa-daai|what a shame|เสี่ย/ดาย|sìa-daai
เข้า/ใจ|kâo-jai|understand|เข่า/ใจ|kào-jai
ใจ/ร้อน|jai-róhn|hot-tempered; impatient|ใจ/ร่อน|jai-rôhn
ขอบ/คุณ|kòhb-khun|thank you|ขอบ/คุ้น|kòhb-khún
ขอ/โทษ|kǒh-tôhd|sorry|ข้อ/โทษ|kôh-tôhd
นิด/หน่อย|níd-nòi|a little|นิด/หนอย|níd-nǒi
ตื่น/เต้น|dtùen-dtên|excited|ตื่น/เต็นท์|dtùen-dten
ง่วง/นอน|ngûang-nohn|sleepy|งวง/นอน|nguang-nohn
ร้อง/เพลง|róhng-playng|sing|รอง/เพลง|rohng-playng
การ/บ้าน|gaan-bâan|homework|ก้าน/บ้าน|gâan-bâan`.trim().split('\n').map(l=>{const [th,rom,en,wth,wrongRom]=l.split('|'),a=rom.split('-'),b=wrongRom.split('-');return {th:th.replace('/',''),syl:th,rom,en,wrongTh:wth.replace('/',''),wrongSyl:wth,wrongRom,at:a[0]!==b[0]?0:1}});
// The twenty pairs a Thai listener is asked about on the tutor page, before anyone relies on the rest. They cover first and second syllables and many different changes of tone.
MORE.pairCheck='อาหาร มะนาว มะพร้าว แตงกวา เต้าหู้ บะหมี่ ส้มตำ ไก่ย่าง กระเป๋า ถุงเท้า แว่นตา หนังสือ ประตู ภูเขา เมื่อวาน ประชุม ระวัง สบาย เข้าใจ ร้องเพลง'.split(' ').map(t=>{const {th,rom,en,wrongTh,wrongRom}=MORE.wordTones.find(w=>w.th===t);return {th,rom,en,wrongTh,wrongRom}});
// Meanings of the words the game didn’t have yet.
(MORE.gloss??=[]).push(`
dtaeng-gwaa|แตงกวา|cucumber
dtâo-hûu|เต้าหู้|tofu
bà-mèe|บะหมี่|egg noodles
gài-yâang|ไก่ย่าง|grilled chicken
`);
