// CONTENT ONLY. Short exchanges with people in the background, one or two for each place. Same shape as in data/background.js, which must come first.
// The comment beside each id says which figures it can go with: the other person's lines are written for a man or for a woman.
Object.assign(MORE.exchanges,{
/* super. Women: zauntie zmeera zoffice zpuean */
trolleyq:{title:'Is this the queue?',who:'A shopper',goal:'There are trolleys everywhere, and one of these lines must be the queue.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ ต่อคิวตรงนี้หรือเปล่าครับ','kǒh-tôhd khráb. dtòh-kiw dtrong-née rǔe bplào khráb?','Excuse me. Is this where I queue?'),no:L('ขอโทษครับ วันนี้วันอะไรครับ','kǒh-tôhd khráb. wan-née wan à-rai khráb?','Excuse me. What day is it today?')},
   L('ใช่ค่ะ ต่อจากพี่ได้เลย','châi khâ. dtòh jàag pêe dâai loei','Yes. You can go behind me.'),
   {me:1,...L('คิวยาวเหมือนกันนะครับ','kiw yaao mǔean-gan ná khráb','It’s quite a long queue.'),no:L('น้ำลึกเหมือนกันนะครับ','náam lúeg mǔean-gan ná khráb','The water’s quite deep.')},
   L('วันนี้คนเยอะค่ะ ช่องโน้นสั้นกว่านะคะ','wan-née khon yóe khâ. chôhng nóhn sân gwàa ná khá','It’s busy today. The one over there is shorter.'),
   {me:1,...L('งั้นผมไปช่องโน้นนะครับ','ngán phǒm bpai chôhng nóhn ná khráb','I’ll go to that one, then.'),no:L('งั้นผมไปนอนนะครับ','ngán phǒm bpai nohn ná khráb','I’ll go to bed, then.')}],end:'You change queues. The one you left starts moving at once.'},
  {say:[
   {me:1,...L('ขอโทษครับ ต่อคิวตรงนี้หรือเปล่าครับ','kǒh-tôhd khráb. dtòh-kiw dtrong-née rǔe bplào khráb?','Excuse me. Is this where I queue?'),no:L('ขอโทษครับ วันนี้วันอะไรครับ','kǒh-tôhd khráb. wan-née wan à-rai khráb?','Excuse me. What day is it today?')},
   L('เปล่าค่ะ พี่รอเพื่อนอยู่ คิวอยู่ทางโน้นค่ะ','bplào khâ. pêe roh pûean yùu. kiw yùu taang nóhn khâ','No, I’m waiting for a friend. The queue’s over there.'),
   {me:1,...L('ทางซ้ายใช่ไหมครับ','taang sáai châi mái khráb?','On the left?'),no:L('สีแดงใช่ไหมครับ','sěe-daeng châi mái khráb?','The red one?')},
   L('ใช่ค่ะ ยาวหน่อยนะคะ','châi khâ. yaao nòi ná khá','That’s it. It’s a bit long.'),
   {me:1,...L('ไม่เป็นไรครับ ขอบคุณครับ','mâi-bpen-rai khráb. kòhb-khun khráb','That’s all right. Thank you.'),no:L('ไม่เผ็ดครับ ขอบคุณครับ','mâi pèd khráb. kòhb-khun khráb','It isn’t spicy. Thank you.')}],end:'It is a bit long. You can’t see the front of it.'}]},
/* food. Women: zauntie zmeera zoffice zpuean zsit */
dish:{title:'What’s that dish?',who:'A customer',goal:'Someone has a plate of something that looks very good, and you’d like to know what it is.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ อันนี้อะไรครับ น่ากินจัง','kǒh-tôhd khráb. an-née à-rai khráb? nâa gin jang','Excuse me. What’s this? It looks so good.'),no:L('ขอโทษครับ ตรงนี้จอดรถได้ไหมครับ','kǒh-tôhd khráb. dtrong-née jòhd ród dâai mái khráb?','Excuse me. Can I park here?')},
   L('กะเพราหมูกรอบค่ะ','gà-prao mǔu gròhb khâ','Crispy pork with holy basil.'),
   {me:1,...L('เผ็ดไหมครับ','pèd mái khráb?','Is it spicy?'),no:L('ไกลไหมครับ','glai mái khráb?','Is it far?')},
   L('นิดหน่อยค่ะ แต่อร่อย','níd-nòi khâ. dtàe à-ròi','A little, but it’s delicious.'),
   {me:1,...L('ร้านไหนครับ','ráan nǎi khráb?','Which stall?'),no:L('วันไหนครับ','wan nǎi khráb?','Which day?')},
   L('ร้านโน้นค่ะ คิวยาวหน่อยนะคะ','ráan nóhn khâ. kiw yaao nòi ná khá','That one over there. The queue’s a bit long.')],end:'You join the queue. It’s a bit long, as promised.'}]},
/* salon. Women: zsit zauntie zmeera zoffice zpuean */
waited:{title:'Have you waited long?',who:'A customer',goal:'You’re both waiting for the hairdresser, and she turns to you.',
 ways:[{say:[
   L('รอนานหรือยังคะ','roh naan rǔe yang khá?','Have you been waiting long?'),
   {me:1,...L('เพิ่งมาครับ','pôeng maa khráb','I’ve only just got here.'),no:L('สองร้อยบาทครับ','sǒng rói bàad khráb','Two hundred baht.')},
   L('พี่รอมาครึ่งชั่วโมงแล้ว','pêe roh maa krûeng chûa-mohng láew','I’ve been waiting half an hour.'),
   {me:1,...L('โห นานเหมือนกันนะครับ','hǒh. naan mǔean-gan ná khráb','Wow. That’s quite a while.'),no:L('โห ถูกเหมือนกันนะครับ','hǒh. tùug mǔean-gan ná khráb','Wow. That’s quite cheap.')},
   L('นานค่ะ แต่ช่างที่นี่ตัดสวย','naan khâ. dtàe châang têe-nêe dtàd sǔay','It is, but they cut hair beautifully here.'),
   {me:1,...L('งั้นผมรอได้ครับ','ngán phǒm roh dâai khráb','Then I can wait.'),no:L('งั้นผมว่ายน้ำได้ครับ','ngán phǒm wâai-náam dâai khráb','Then I can swim.')}],end:'You both go back to watching the hairdresser, who is in no hurry at all.'}]},
/* mall. Women: zoffice zmeera zpuean zauntie */
suit:{title:'Does this suit me?',who:'A shopper',goal:'A shopper is at the mirror in a new top, and turns to you.',
 ways:[{say:[
   L('ขอโทษนะคะ ตัวนี้ใส่แล้วดูดีไหมคะ','kǒh-tôhd ná khá. dtua née sài láew duu dee mái khá?','Excuse me. Does this one look good on me?'),
   {me:1,...L('ดูดีครับ สีสวยด้วย','duu dee khráb. sěe sǔay dûay','It does. It’s a nice colour too.'),no:L('ไม่ไกลครับ เดินไปได้','mâi glai khráb. doen bpai dâai','It’s not far. You can walk.')},
   L('ไม่ใหญ่ไปเหรอคะ','mâi yài bpai rǒe khá?','Isn’t it too big?'),
   {me:1,...L('ไม่ครับ พอดีเลย','mâi khráb. poh-dee loei','No, it’s just right.'),no:L('ไม่ครับ ร้านยังไม่เปิด','mâi khráb. ráan yang mâi bpòed','No, the shop isn’t open yet.')},
   L('งั้นเอาตัวนี้แหละ ขอบคุณนะคะ','ngán ao dtua née làe. kòhb-khun ná khá','I’ll take this one, then. Thank you.')],end:'She heads for the till before either of you can change your mind.'}]},
/* bts. ztour (a man) */
siam:{title:'Does this train go to Siam?',who:'A tourist',goal:'A tourist is looking from the map to the train and back again.',
 ways:[{say:[
   L('ขอโทษครับ รถไฟไปสยามไหมครับ','kǒh-tôhd khráb. ród-fai bpai sà-yǎam mái khráb?','Excuse me. Does the train go to Siam?'),
   {me:1,...L('ไปครับ ขึ้นได้เลย','bpai khráb. kûen dâai loei','It does. You can get on.'),no:L('ไม่เผ็ดครับ กินได้เลย','mâi pèd khráb. gin dâai loei','It isn’t spicy. You can eat it.')},
   L('ต้องเปลี่ยนรถไหมครับ','dtông bplìan ród mái khráb?','Do I have to change?'),
   {me:1,...L('ไม่ต้องครับ ลงที่สยามได้เลย','mâi dtông khráb. long têe sà-yǎam dâai loei','No need. Just get off at Siam.'),no:L('ไม่ต้องครับ อาบน้ำแล้ว','mâi dtông khráb. àab-náam láew','No need. I’ve had a shower.')},
   L('ขอบคุณครับ ผมพูดไทยไม่เก่ง','kòhb-khun khráb. phǒm pûud tai mâi gèng','Thank you. I don’t speak Thai well.'),
   {me:1,...L('เก่งแล้วครับ','gèng láew khráb','You speak it well.'),no:L('สุกแล้วครับ','sùg láew khráb','It’s ripe.')}],end:'He gets on, still holding the map, and looking a little taller.'},
  {say:[
   L('ขอโทษครับ รถไฟไปสยามไหมครับ','kǒh-tôhd khráb. ród-fai bpai sà-yǎam mái khráb?','Excuse me. Does the train go to Siam?'),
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
seat:{title:'Is this seat free?',who:'A man waiting',goal:'The waiting room is nearly full. There’s an empty seat next to him, with a bag on it.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ นั่งตรงนี้ได้ไหมครับ','kǒh-tôhd khráb. nâng dtrong-née dâai mái khráb?','Excuse me. Can I sit here?'),no:L('ขอโทษครับ ปลูกผักตรงนี้ได้ไหมครับ','kǒh-tôhd khráb. bplùug pàg dtrong-née dâai mái khráb?','Excuse me. Can I grow vegetables here?')},
   L('ได้ครับ เดี๋ยวเอากระเป๋าออกให้','dâai khráb. dǐaw ao grà-bpǎo òhg hâi','You can. I’ll move my bag.'),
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
using:{title:'Are you using this?',who:'A man at the gym',goal:'You’d like to use the machine, but he’s sitting on it.',
 ways:[{say:[
   {me:1,...L('ขอโทษครับ เครื่องนี้ใช้อยู่ไหมครับ','kǒh-tôhd khráb. krûeang née chái yùu mái khráb?','Excuse me. Are you using this machine?'),no:L('ขอโทษครับ เครื่องนี้ซักผ้าได้ไหมครับ','kǒh-tôhd khráb. krûeang née ság pâa dâai mái khráb?','Excuse me. Can this machine wash clothes?')},
   L('อีกเซตเดียวครับ','ìig séd diaw khráb','Just one more set.'),
   {me:1,...L('ตามสบายครับ','dtaam-sà-baai khráb','Take your time.'),no:L('เช็คบิลด้วยครับ','chég-bin dûay khráb','Can I have the bill, please?')},
   L('เสร็จแล้วครับ เชิญเลย','sèd láew khráb. choen loei','I’m done. It’s all yours.'),
   {me:1,...L('ขอบคุณครับ หนักกี่โลครับ','kòhb-khun khráb. nàg gèe loh khráb?','Thank you. How many kilos is it?'),no:L('ขอบคุณครับ โลละเท่าไหร่ครับ','kòhb-khun khráb. loh lá tâo-rài khráb?','Thank you. How much is it a kilo?')},
   L('หกสิบครับ เอาออกบ้างก็ได้นะ','hòg-sìb khráb. ao òhg bâang gôh dâai ná','Sixty. You can take some off.')],end:'You take some off. Then you take some more off.'}]},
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
shoes:{title:'Where do my shoes go?',who:'An auntie at the house',goal:'You’ve just arrived at the house, and everyone else is barefoot.',
 ways:[{say:[
   {me:1,...L('วางรองเท้าตรงไหนครับ','waang rohng-táao dtrong nǎi khráb?','Where do I put my shoes?'),no:L('จอดเรือตรงไหนครับ','jòhd ruea dtrong nǎi khráb?','Where do I park the boat?')},
   L('ตรงบันไดได้เลยจ้ะ','dtrong ban-dai dâai loei jâ','Just there by the steps.'),
   {me:1,...L('ตรงนี้ได้ไหมครับ','dtrong-née dâai mái khráb?','Is here all right?'),no:L('พรุ่งนี้ได้ไหมครับ','prûng-née dâai mái khráb?','Is tomorrow all right?')},
   L('ได้จ้ะ ระวังหมานะ มันชอบคาบไป','dâai jâ. rá-wang mǎa ná. man chôhb kâab bpai','That’s fine. Watch out for the dog. It likes to carry them off.'),
   {me:1,...L('งั้นวางสูงๆ ดีกว่าครับ','ngán waang sǔung-sǔung dee gwàa khráb','Then I’d better put them up high.'),no:L('งั้นเปิดแอร์ดีกว่าครับ','ngán bpòed ae dee gwàa khráb','Then I’d better turn on the air conditioner.')}],end:'You put them up high. Everyone else’s are on the ground, but you were warned.'}]},
/* hlaundry. Women: zauntie zmeera zpuean zoffice */
balcony:{title:'Hello across the balcony',who:'A neighbour',goal:'Your neighbour is out on the next balcony, and says hello.',
 ways:[{say:[
   L('สวัสดีค่ะ ตากผ้าเหมือนกันเลย','sà-wàd-dee khâ. dtàag pâa mǔean-gan loei','Hello. You’re hanging out washing too.'),
   {me:1,...L('สวัสดีครับ วันนี้แดดดีนะครับ','sà-wàd-dee khráb. wan-née dàed dee ná khráb','Hello. The sun’s good today.'),no:L('สวัสดีครับ ขอเมนูหน่อยครับ','sà-wàd-dee khráb. kǒh may-nuu nòi khráb','Hello. Can I have the menu, please?')},
   L('ดีค่ะ แต่เย็นนี้ฝนน่าจะตก','dee khâ. dtàe yen née fǒn nâa-jà dtòg','It is, but it’ll probably rain this evening.'),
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
   L('ให้พี่ถ่ายให้ไหมคะ','hâi pêe tàai hâi mái khá?','Shall I take one of you?'),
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
