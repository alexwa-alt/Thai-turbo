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
