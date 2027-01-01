// The Tales tab (src/76 to 78): read-aloud storybooks. Ids, levels and titles come from docs/story-briefs.md.
// MORE.tales.shelf: [id, speaking level, title]. A story with a book in MORE.tales.books can be opened; the others are shown as coming soon.
// A book's line: [Thai, romanised, English, its Thai words in order, split by spaces]. There is one Thai word for each romanised word, so each can be shown in script on its own.
// The Thai is NOT checked: each line carries the "Not checked yet" mark until it is in data/checked.js.
MORE.tales={shelf:[
 ['1A2',1,'Little buffalo looks for Mum'],['1A3',1,'Goodnight, house on stilts'],['1B1',1,'Frog under the coconut shell'],['1B3',1,'Grandma’s beans'],['1C3',1,'Power cut party'],
 ['2A2',2,'The elephant who would not get wet'],['2A3',2,'The lantern that lit the way'],['2B1',2,'Ta In and Ta Na share a fish'],['2B2',2,'Mekhala and Ramasun'],['2B3',2,'Toad King brings the rain'],['2C2',2,'Wrong bag on the night bus'],['2C3',2,'The golden-leaf customer'],
 ['3A1',3,'Sudsakorn and the dragon horse'],['3A3',3,'Where the colours go at night'],['3B2',3,'Kraithong and Chalawan'],['3C1',3,'One stall, two mango sellers'],['3C3',3,'Back for the rice harvest'],
 ['4A1',4,'Escape from the sea ogress'],['4A3',4,'The young naga goes to town'],['4B1',4,'Mae Nak Phra Khanong'],['4B3',4,'Sri Thanonchai takes you at your word'],['4C1',4,'Love letters on the ferry'],['4C3',4,'Meeting the parents'],
 ['5A1',5,'The story that would not stay still'],['5A3',5,'The strangest animal in Himmaphan'],['5B1',5,'Khun Chang, Khun Phaen and Wanthong'],['5B2',5,'Wanthong’s side'],['5C1',5,'The poet’s last notebook'],['5C2',5,'Last fare of the night']],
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
// and say nothing in the hook that the blurb doesn't. words: romanised: [Thai, English, a picture from the book, a note]. steps, in order: meet a word, recall it later
// with other things between, and build a line: ['build', Thai, romanised, English, its words as on the tiles]. Nothing is built before each of its words is met.
MORE.tales.books['1A2'].warm={hook:'A little buffalo wakes up and can’t find Mum. It asks everyone it meets. Will you be able to follow?',
 words:{'mâe':['แม่','Mum',''],'nǎi':['ไหน','where?','calf-call'],'yùu':['อยู่','is (somewhere)','','It says where something or somebody is.'],
  'hěn':['เห็น','see','calf'],'mái':['ไหม','(makes it a yes-or-no question)','','Put it at the end of a sentence to ask yes or no.']},
 steps:[['meet','mâe'],['meet','nǎi'],['recall','mâe'],['meet','yùu'],['recall','nǎi'],['recall','yùu'],
  ['build','แม่อยู่ไหน','Mâe yùu nǎi','Where is Mum?','mâe yùu nǎi'],
  ['meet','hěn'],['meet','mái'],['recall','hěn'],['recall','mâe'],['recall','mái'],
  ['build','เห็นแม่ไหม','Hěn mâe mái','Have you seen Mum?','hěn mâe mái']]};
