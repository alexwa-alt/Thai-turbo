// The Tales tab (src/76 to 78): read-aloud storybooks. Ids, levels and titles come from docs/stories/story-briefs.md.
// MORE.tales.shelf: [id, speaking level, title, who it's for (c children, a adults), topics for the filter (TL_TOPICS in src/76)]. A story with a book in MORE.tales.books can be opened; the others are shown as coming soon.
// A book's line: [Thai, romanised, English, its Thai words in order, split by spaces]. There is one Thai word for each romanised word, so each can be shown in script on its own.
// The Thai is NOT checked: each line carries the "Not checked yet" mark until it is in data/checked.js.
MORE.tales={shelf:[
 ['1A2',1,'Little buffalo looks for Mum','c','animals family'],['1A3',1,'Goodnight, house on stilts','c','family'],['1B1',1,'Frog under the coconut shell','c','folk animals'],['1B3',1,'Grandma’s beans','c','folk funny'],['1C3',1,'Power cut party','a','everyday'],
 ['2A2',2,'The elephant who would not get wet','c','animals family'],['2A3',2,'The lantern that lit the way','c','magic family'],['2B1',2,'Ta In and Ta Na share a fish','c','folk'],['2B2',2,'Mekhala and Ramasun','c','folk magic'],['2B3',2,'Toad King brings the rain','c','folk animals magic'],['2C2',2,'Wrong bag on the night bus','a','everyday mystery'],['2C3',2,'The golden-leaf customer','a','everyday mystery'],
 ['3A1',3,'Sudsakorn and the dragon horse','c','folk magic animals'],['3A3',3,'Where the colours go at night','c','magic family'],['3B2',3,'Kraithong and Chalawan','a','folk magic'],['3C1',3,'One stall, two mango sellers','a','everyday funny'],['3C3',3,'Back for the rice harvest','a','everyday family'],
 ['4A1',4,'Escape from the sea ogress','c','folk magic'],['4A3',4,'The young naga goes to town','c','magic animals funny'],['4B1',4,'Mae Nak Phra Khanong','a','folk mystery love'],['4B3',4,'Sri Thanonchai takes you at your word','c','folk funny'],['4C1',4,'Love letters on the ferry','a','love mystery'],['4C3',4,'Meeting the parents','a','family love funny'],
 ['5A1',5,'The story that would not stay still','c','family funny'],['5A3',5,'The strangest animal in Himmaphan','c','magic animals funny'],['5B1',5,'Khun Chang, Khun Phaen and Wanthong','a','folk love'],['5B2',5,'Wanthong’s side','a','folk love'],['5C1',5,'The poet’s last notebook','a','mystery'],['5C2',5,'Last fare of the night','a','mystery']],
books:{'1A2':{art:'art/books/1a2/',blurb:'A buffalo calf asks everyone where Mum is',
 title:['ลูกควายหาแม่','Lûug kwaai hǎa mâe','Little buffalo looks for Mum','ลูก ควาย หา แม่'],
 pages:[
  [['ตื่นแล้ว','Dtùen láew','I’m awake.','ตื่น แล้ว'],['แม่อยู่ไหน','Mâe yùu nǎi','Where is Mum?','แม่ อยู่ ไหน']],
  [['พี่เป็ด เห็นแม่ไหม','“Pêe bpèd, hěn mâe mái”','“Duck, have you seen Mum?”','พี่ เป็ด เห็น แม่ ไหม'],['ไม่เห็น ดูในน้ำสิ','“Mâi hěn. Duu nai náam sì”','“No. Look in the water.”','ไม่ เห็น ดู ใน น้ำ สิ'],['ก้าบ ก้าบ','“Gâab gâab”','“Quack quack.”','ก้าบ ก้าบ']],
  [['พี่กบ เห็นแม่ไหม','“Pêe gòb, hěn mâe mái”','“Frog, have you seen Mum?”','พี่ กบ เห็น แม่ ไหม'],['ไม่เห็น ดูใต้บ้านสิ','“Mâi hěn. Duu dtâi bâan sì”','“No. Look under the house.”','ไม่ เห็น ดู ใต้ บ้าน สิ'],['อ๊บ อ๊บ','“Ób ób”','“Ribbit ribbit.”','อ๊บ อ๊บ']],
  [['พี่หมา เห็นแม่ไหม','“Pêe mǎa, hěn mâe mái”','“Dog, have you seen Mum?”','พี่ หมา เห็น แม่ ไหม'],['ไม่เห็น ดูบนถนนสิ','“Mâi hěn. Duu bon tà-nǒn sì”','“No. Look on the road.”','ไม่ เห็น ดู บน ถนน สิ'],['โฮ่ง โฮ่ง','“Hôhng hôhng”','“Woof woof.”','โฮ่ง โฮ่ง']],
  [['ป้าไก่ เห็นแม่ไหม','“Bpâa gài, hěn mâe mái”','“Auntie Hen, have you seen Mum?”','ป้า ไก่ เห็น แม่ ไหม'],['ไม่เห็น ลองเรียกแม่สิ','“Mâi hěn. Lohng rîag mâe sì”','“No. Try calling her.”','ไม่ เห็น ลอง เรียก แม่ สิ'],['กุ๊ก กุ๊ก','“Gúg gúg”','“Cluck cluck.”','กุ๊ก กุ๊ก']],
  [['เย็นแล้ว','Yen láew','It’s evening.','เย็น แล้ว'],['หนูคิดถึงแม่','Nǔu kíd-tǔeng mâe','I miss Mum.','หนู คิดถึง แม่']],
  [['มอ… ลูกจ๋า','“Moh … lûug jǎa”','“Moo … my child.”','มอ ลูก จ๋า'],['ใครนะ','Krai ná','Who’s that?','ใคร นะ']],
  [['แม่ แม่อยู่ในโคลน','“Mâe! Mâe yùu nai klohn”','“Mum! Mum’s in the mud!”','แม่ แม่ อยู่ ใน โคลน'],['แม่อยู่นี่ ลูก','“Mâe yùu nêe, lûug”','“I’m here, my love.”','แม่ อยู่ นี่ ลูก']],
  [['มอ สนุกจัง','“Moh! Sà-nùg jang”','“Moo! This is fun.”','มอ สนุก จัง']]]}}};
// The card that comes up when a story has been read to the end, with the button back to the shelf (src/77). Every story gets it; a book may give its own `end`.
MORE.tales.end={th:'จบแล้ว',rom:'Jòb láew',en:'The End'};
// The child who asks you to read to her between two parts of the main story (src/79b-story-child.js). book: the one she's holding. try: the questions that book is made of, each with a wrong meaning beside it and a note on how it works
MORE.tales.child={book:'1A2',name:'Nóhng Bai-bua',
 see:'Bpâa Dtǐm’s granddaughter is sitting on a laundry basket outside your door. Her name is Nóhng Bai-bua, and Bpâa Dtǐm still has three floors to clean. She holds up her book.',
 ask:L('อ่านให้หนูฟังได้ไหมคะ','àan hâi nǔu fang dâai mái khá?','Can you read to me?'),also:[['àan','read'],['nǔu','me (when a child says it)'],['fang','listen']],
 answers:[L('ได้ครับ','dâai khráb','Yes, I can.'),L('พรุ่งนี้ครับ','prûng-née khráb','Tomorrow.')],
 wait:L('ได้ค่ะ หนูรอนะคะ','dâai khâ. nǔu roh ná khá','All right. I’ll wait.'),later:'She opens the book again, upside down, and reads it to the basket. You’ll find her at the top of the Tales tab whenever you’re ready.',
 try:[{see:'A little buffalo has woken up by himself. This is the first thing he says.',l:L('แม่อยู่ไหน','mâe yùu nǎi','Where is Mum?'),not:'This is Mum.',hint:'<b>mâe</b> is “Mum”. <b>yùu nǎi</b> asks where somebody or something is, and it goes at the end.'},
  {see:'Then he asks everybody he meets.',l:L('เห็นแม่ไหม','hěn mâe mái','Have you seen Mum?'),not:'Where is Mum?',hint:'<b>hěn</b> is “see”. <b>mái</b> at the end makes it a yes-or-no question. He asks these two things all the way through, so you can follow the whole story.'}],
 how:[['Turn the page','with the arrows, or by swiping.'],['Tap any word','to see what it means. Tap a face to hear what they say.'],['Press Practise','to take a page one line at a time. Listen, say it, and hear yourself.']],
 thanks:L('สนุกมากค่ะ ขอบคุณค่ะ','sà-nùg mâag khâ. kòhb-khun khâ','That was fun. Thank you.'),end:'Bpâa Dtǐm is back for her basket, and for her granddaughter. You’ve just read a whole book in Thai, out loud, to somebody who would have told you if it was wrong.',
 card:'She has a book about a little buffalo. It needs only “where” and questions with mái.'};
// Meanings for the words in the book that the game didn't have. A meaning that starts with a bracket is a sound or a small word, with nothing to practise.
(MORE.gloss??=[]).push(`dtùen|ตื่น|wake up
láew|แล้ว|already; now
bpèd|เป็ด|duck
duu|ดู|look
náam|น้ำ|water
gâab|ก้าบ|(what a duck says)
gòb|กบ|frog
ób|อ๊บ|(what a frog says)
mǎa|หมา|dog
hôhng|โฮ่ง|(what a dog says)
gài|ไก่|chicken
lohng|ลอง|try
gúg|กุ๊ก|(what a hen says)
nǔu|หนู|I, me (a child to a grown-up)
moh|มอ|(what cattle say)
jǎa|จ๋า|(said fondly after a name)
klohn|โคลน|mud
ná|นะ|(softens the sentence)
kwaai|ควาย|buffalo
hǎa|หา|look for`);

// How each word in the books sounds, beside British English, for the Practise panel. Each reads after “Sounds like”. The tone isn't written here: src/78 reads it off the word's own marks.
// romanised|sound
MORE.tales.sounds=Object.fromEntries(`lûug|“Luke”. Stop the k at the back of your mouth, with no puff of air
kwaai|the “qu” in “queen”, then “eye” with a long “ah”
hǎa|“ha”, with a long “a” as in “father”
mâe|“mare”, with no r sound at all
dtùen|the t in “stop”, then “oo” said with your lips spread as if smiling (English has no vowel like it), then n
láew|“lair” with no r, sliding into a w
yùu|“you”
nǎi|“nigh”
pêe|“pee”
bpèd|“bed”, but start with the p in “spot”. Don’t let the d pop
hěn|“hen”, a female chicken
mái|“my”
mâi|“my”
duu|“do”, held a little longer
nai|“nigh”, said quickly
náam|“n”, then the “a” in “father” held long, then “m”
sì|“sit” without the t
gâab|“garb” with no r, starting with the k in “skin”. Close your lips for the b and keep the air in
gòb|“gob”, starting with the k in “skin”. Close your lips for the b and keep the air in
dtâi|“tie”, with the t in “stop”
bâan|“barn”, with no r
ób|the “ob” in “job”. Close your lips for the b and keep the air in
mǎa|“ma”, with a long “a” as in “father”
bon|the start of “bonfire”
tà-nǒn|“ta” as in “ta-ta”, then “non” as in “nonsense”
hôhng|“hoe” with “ng” on the end
bpâa|“pa”, with the p in “spot”
gài|“guy”, but start with the k in “skin”
lohng|“long”, with a longer vowel, as in “law”
rîag|a lightly rolled r, then “ear” with no r, stopping on a k with no puff of air
gúg|“cook”, but start with the k in “skin” and don’t let the last k pop
yen|“yen”, the Japanese money
nǔu|the “noo” in “noodle”
kíd-tǔeng|“kid”, then t with “oo” said with your lips spread, then “ng”
moh|“more” with no r
jǎa|“jar” with no r
krai|“cry”, with a lightly rolled r
ná|“nah”, said quickly
klohn|“clone”
nêe|“knee”
sà-nùg|the “su” in “sun”, then “nook”, without letting the k pop
jang|the “jung” in “jungle”`.split('\n').map(r=>r.split('|')));

// The warm-up before a story (src/80). It must not give the story away: teach only what its first pages open with, use no picture or line from later on,
// and say nothing in the hook that the blurb doesn't. words: romanised: {th: Thai, en: English, pic: a picture from the book, note}. steps, in order: meet a word, recall it later
// with other things between, and build a line: ['build', Thai, romanised, English, its words as on the tiles]. Nothing is built before each of its words is met.
MORE.tales.books['1A2'].warm={hook:'A little buffalo wakes up and can’t find Mum. It asks everyone it meets. Will you be able to follow?',
 words:{'mâe':{th:'แม่',en:'Mum'},'nǎi':{th:'ไหน',en:'where?',pic:'calf-call'},'yùu':{th:'อยู่',en:'is (somewhere)',note:'It says where something or somebody is.'},
  'hěn':{th:'เห็น',en:'see',pic:'calf'},'mái':{th:'ไหม',en:'(makes it a yes-or-no question)',note:'Put it at the end of a sentence to ask yes or no.'}},
 steps:[['meet','mâe'],['meet','nǎi'],['recall','mâe'],['meet','yùu'],['recall','nǎi'],['recall','yùu'],
  ['build','แม่อยู่ไหน','Mâe yùu nǎi','Where is Mum?','mâe yùu nǎi'],
  ['meet','hěn'],['meet','mái'],['recall','hěn'],['recall','mâe'],['recall','mái'],
  ['build','เห็นแม่ไหม','Hěn mâe mái','Have you seen Mum?','hěn mâe mái']]};

// Who says each line, so that the book can show it with a face beside the words (docs/stories/storybook-in-the-app.md).
// cast: [name, colour (dark enough to read on the page), the book's picture the face is cut from, then where the face is in it: centre across, centre down
// and half its width, each as a share of the picture]. No picture: a "?" face, for a voice the reader mustn't know yet.
// who: a list for each page with one entry a line. '' is the narrator, shown in plain ink with no face.
Object.assign(MORE.tales.books['1A2'],{cast:{calf:['Little buffalo','#5b3a9e','calf',.4,.29,.33],mum:['Mum','#7a4320','mum-happy',.55,.45,.3],duck:['Duck','#0b617c','duck',.73,.24,.24],
  frog:['Frog','#2f6a1c','frog',.5,.3,.3],dog:['Dog','#8f4d00','dog',.33,.22,.26],hen:['Auntie Hen','#a81e2c','hen',.24,.22,.24],voice:['Somebody','#4d4a52','']},
 who:[['calf','calf'],['calf','duck','duck'],['calf','frog','frog'],['calf','dog','dog'],['calf','hen','hen'],['','calf'],['voice','calf'],['calf','mum'],['calf']]});

// 2B2, Mekhala and Ramasun, a paper theatre. `paper`: it has a player of its own (src/tales/2b2), which takes these lines in order, a page to each stop along the wall.
MORE.tales.books['2B2']={art:'art/books/2b2/',paper:true,blurb:'A noise in the sky, and Grandma has a story about it',
 title:['เมขลากับรามสูร','Mêek-kà-lǎa gàb Raam-má-sǔun','Mekhala and Ramasun','เมขลา กับ รามสูร'],
 pages:[
  [['บ้านยายอยู่ที่ทะเล','Bâan yaai yùu têe tá-lay','Grandma’s house is by the sea.','บ้าน ยาย อยู่ ที่ ทะเล'],['ยาย เสียงอะไร','“Yaai, sǐang à-rai”','“Grandma, what’s that noise?”','ยาย เสียง อะไร'],['ฟังยายนะ','“Fang yaai ná”','“Listen to Grandma.”','ฟัง ยาย นะ']],
  [['นี่คือเมขลา นางฟ้าของทะเล','Nêe kue Mêek-kà-lǎa, naang-fáa kǒhng tá-lay','This is Mekhala, goddess of the sea.','นี่ คือ เมขลา นางฟ้า ของ ทะเล'],['เมขลามีลูกแก้ว','Mêek-kà-lǎa mee lûug-gâew','Mekhala has a crystal.','เมขลา มี ลูกแก้ว'],['เมขลาเต้นรำบนเมฆ','Mêek-kà-lǎa dtên-ram bon mêek','She dances on the clouds.','เมขลา เต้นรำ บน เมฆ'],['ลูกแก้วของฉันสวยไหม','“Lûug-gâew kǒhng chǎn sǔay mái”','“Is my crystal pretty?”','ลูกแก้ว ของ ฉัน สวย ไหม']],
  [['นี่คือยักษ์รามสูร รามสูรมีขวาน','Nêe kue yág Raam-má-sǔun. Raam-má-sǔun mee kwǎan','This is the giant Ramasun. Ramasun has an axe.','นี่ คือ ยักษ์ รามสูร รามสูร มี ขวาน'],['รามสูรเห็นลูกแก้ว','Raam-má-sǔun hěn lûug-gâew','Ramasun sees the crystal.','รามสูร เห็น ลูกแก้ว'],['สวยมาก ผมอยากได้','“Sǔay mâag. Phǒm yàag dâai”','“Very pretty! I want it.”','สวย มาก ผม อยาก ได้']],
  [['ขอลูกแก้วได้ไหม','“Kǒh lûug-gâew dâai mái”','“May I have the crystal?”','ขอ ลูกแก้ว ได้ ไหม'],['ไม่ให้ ลูกแก้วของฉัน','“Mâi hâi. Lûug-gâew kǒhng chǎn”','“No. It’s my crystal.”','ไม่ ให้ ลูกแก้ว ของ ฉัน'],['รามสูรโกรธมาก','Raam-má-sǔun gròhd mâag','Ramasun is very angry.','รามสูร โกรธ มาก']],
  [['เมขลาวิ่ง รามสูรก็วิ่ง','Mêek-kà-lǎa wîng. Raam-má-sǔun gôh wîng','Mekhala runs. Ramasun runs too.','เมขลา วิ่ง รามสูร ก็ วิ่ง'],['รอด้วย','“Roh dûay”','“Wait for me!”','รอ ด้วย'],['จับฉันสิ','“Jàb chǎn sì”','“Catch me!”','จับ ฉัน สิ']],
  [['เมขลายกลูกแก้วขึ้น','Mêek-kà-lǎa yóg lûug-gâew kûen','Mekhala lifts the crystal up.','เมขลา ยก ลูกแก้ว ขึ้น'],['ดูสิ สว่างไหม','“Duu sì. Sà-wàang mái”','“Look! Is it bright?”','ดู สิ สว่าง ไหม'],['โอ๊ย สว่างมาก ผมไม่เห็น','“Óhy, sà-wàang mâag. Phǒm mâi hěn”','“Ow! So bright. I can’t see.”','โอ๊ย สว่าง มาก ผม ไม่ เห็น'],['แสงนี้คือฟ้าแลบ','“Sǎeng née kue fáa-lâeb”','“This light is lightning.”','แสง นี้ คือ ฟ้าแลบ']],
  [['รามสูรขว้างขวาน','Raam-má-sǔun kwâang kwǎan','Ramasun throws his axe.','รามสูร ขว้าง ขวาน'],['ขวานไม่โดนเมขลา','Kwǎan mâi dohn Mêek-kà-lǎa','The axe misses Mekhala.','ขวาน ไม่ โดน เมขลา'],['ขวานกลับมา','Kwǎan glàb maa','The axe comes back.','ขวาน กลับ มา'],['ดังมาก','“Dang mâag”','“So loud!”','ดัง มาก'],['เสียงขวานคือฟ้าร้อง','“Sǐang kwǎan kue fáa-róhng”','“The sound of the axe is thunder.”','เสียง ขวาน คือ ฟ้าร้อง']],
  [['มีฟ้าแลบ มีฟ้าร้อง ฝนก็มา','Mee fáa-lâeb, mee fáa-róhng, fǒn gôh maa','There’s lightning and thunder, and the rain comes.','มี ฟ้าแลบ มี ฟ้าร้อง ฝน ก็ มา'],['ชาวนาอยากได้ฝน','Chaao-naa yàag dâai fǒn','The farmers want rain.','ชาวนา อยาก ได้ ฝน'],['ชาวนาดีใจ','Chaao-naa dee-jai','The farmers are happy.','ชาวนา ดีใจ']],
  [['ฝนหยุดแล้ว รามสูรไม่ได้ลูกแก้ว','Fǒn yùd láew. Raam-má-sǔun mâi dâai lûug-gâew','The rain stops. Ramasun doesn’t get the crystal.','ฝน หยุด แล้ว รามสูร ไม่ ได้ ลูกแก้ว'],['พรุ่งนี้ผมจะมาอีก','“Prûng-née phǒm jà maa ìig”','“I’ll come again tomorrow.”','พรุ่งนี้ ผม จะ มา อีก'],['มาสิ','“Maa sì”','“Come on, then!”','มา สิ']],
  [['พรุ่งนี้มาอีกไหม','“Prûng-née maa ìig mái”','“Will they come again tomorrow?”','พรุ่งนี้ มา อีก ไหม'],['ฝนมา เขาก็มา','“Fǒn maa, káo gôh maa”','“When the rain comes, they come.”','ฝน มา เขา ก็ มา']]],
 cast:{child:['Child','#55563a','face-child',.5,.5,.5],gran:['Grandma','#5b6f7c','face-gran',.5,.5,.5],mek:['Mekhala','#874d38','face-mek',.5,.5,.5],ram:['Ramasun','#3f5a33','face-ram',.5,.5,.5]},
 who:[['','child','gran'],['','','','mek'],['','','ram'],['ram','mek',''],['','ram','mek'],['','mek','ram','gran'],['','','','child','gran'],['','',''],['','ram','mek'],['child','gran']],
 warm:{hook:'A noise comes from the sky, and a child asks Grandma what it is. Will you be able to follow her story?',
  words:{'yág':{th:'ยักษ์',en:'giant'},'kwǎan':{th:'ขวาน',en:'axe'},'naang-fáa':{th:'นางฟ้า',en:'goddess'},'lûug-gâew':{th:'ลูกแก้ว',en:'crystal ball'},'fáa-lâeb':{th:'ฟ้าแลบ',en:'lightning'},'fáa-róhng':{th:'ฟ้าร้อง',en:'thunder'}},
  steps:[['meet','naang-fáa'],['meet','lûug-gâew'],['recall','naang-fáa'],['meet','yág'],['recall','lûug-gâew'],['meet','kwǎan'],['recall','yág'],['recall','naang-fáa'],['recall','kwǎan'],
   ['build','เมขลามีลูกแก้ว','Mêek-kà-lǎa mee lûug-gâew','Mekhala has a crystal.','mêek-kà-lǎa mee lûug-gâew'],
   ['meet','fáa-lâeb'],['meet','fáa-róhng'],['recall','fáa-lâeb'],['recall','yág'],['recall','fáa-róhng'],['recall','lûug-gâew'],['recall','kwǎan'],
   ['build','มีฟ้าแลบ มีฟ้าร้อง','Mee fáa-lâeb, mee fáa-róhng','There’s lightning and thunder.','mee fáa-lâeb mee fáa-róhng']]}};
(MORE.gloss??=[]).push(`mêek-kà-lǎa|เมขลา|Mekhala (name)
raam-má-sǔun|รามสูร|Ramasun (name)
naang-fáa|นางฟ้า|goddess; angel
lûug-gâew|ลูกแก้ว|crystal ball
dtên-ram|เต้นรำ|dance
mêek|เมฆ|cloud
yág|ยักษ์|giant
kwǎan|ขวาน|axe
sǎeng|แสง|light
fáa-lâeb|ฟ้าแลบ|lightning
kwâang|ขว้าง|throw
fáa-róhng|ฟ้าร้อง|thunder
sà-wàang|สว่าง|bright
chaao-naa|ชาวนา|farmer`);
Object.assign(MORE.tales.sounds,Object.fromEntries(`mêek-kà-lǎa|“make” without letting the k pop, “ka” as in “car” said quickly, then “la” with a long “ah”
gàb|“gap”, starting with the k in “skin”. Don’t let the p pop
raam-má-sǔun|“rahm” with a lightly rolled r, “ma” said quickly, then “soon”
yaai|“yah” sliding into “ee”, like a long “eye”
têe|“tea”, with the t in “stop”
tá-lay|“ta” as in “ta-ta”, with the t in “stop”, then “lay”
sǐang|“see” and “ang” run together
à-rai|“a” as in “about”, then “rye” with a lightly rolled r
fang|“fung”, as in “fungus”
kue|k with “oo” said with your lips spread (English has no vowel like it)
naang-fáa|“nang” with a long “ah”, then “fa” as in “far”
kǒhng|“kong”, with a longer vowel, as in “kaw”
mee|“me”
lûug-gâew|“Luke” without the pop of the k, then “gay” sliding into a w, starting with the k in “skin”
dtên-ram|“ten” with the t in “stop”, then “rum” with a longer vowel
mêek|“make”, without the y glide, and don’t let the k pop
chǎn|“chun”, as in “chunk”
sǔay|“sue” sliding quickly into “eye”
yág|“yak”, said quickly, without letting the k pop
kwǎan|“kwahn”, like “qu” in “queen” then a long “ah” and n
mâag|“mark” with no r, without letting the k pop
phǒm|“pom”, with a puff of air on the p and a rounder o
yàag|“yark” with no r, without letting the k pop
dâai|“die”, held long
kǒh|“caw”, with a puff of air
hâi|“high”
gròhd|a g like the k in “skin”, a lightly rolled r, then “oat” without the pop of the t
wîng|“wing”
gôh|“go”, said like “gaw”, starting with the k in “skin”
roh|“raw”, with a lightly rolled r
dûay|“do” sliding quickly into “eye”
jàb|“jup” as in “jump” without the m. Don’t let the p pop
yóg|“yoke”, shorter, without letting the k pop
kûen|k with a puff of air, then “oo” said with lips spread, then n
sà-wàang|“su” in “sun”, then “wahng”
óhy|“oh-ee”, run together
sǎeng|“sang”, with the vowel of “air”
née|“knee”, said quickly
fáa-lâeb|“far” with no r, then “lap” with the vowel of “air”. Don’t let the p pop
kwâang|“kw” as in “queen”, then “ahng”
dohn|the t in “stop”, said as a d, then “own”
glàb|“glup”, starting with the k in “skin”. Don’t let the p pop
maa|“ma”, with a long “ah”
dang|“dung”
fáa-róhng|“far” with no r, then “raw” ending in “ng”
fǒn|“fon” as in “font”, without the t
chaao-naa|“chow” held long, then “nah”
dee-jai|“dee”, then j like the “tch” in “hatch” with no puff, and “eye”
yùd|“yoot”, as in “put”, without letting the t pop
prûng-née|p, a lightly rolled r, “oong” as in the “oo” of “book”, then “knee”
jà|j with no puff of air, then “a” as in “about”
ìig|“eek”, without letting the k pop
káo|“cow”, said quickly`.split('\n').map(r=>r.split('|'))));
