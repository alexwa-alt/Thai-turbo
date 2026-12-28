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
