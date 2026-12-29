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
