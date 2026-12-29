// CONTENT ONLY. Correct Thai, spelling or meanings here; no game code lives in this file.
// Word row: id | Thai, split into syllables with "/" | romanisation, split with "-" | English | classifier
//   {dt:ต} in the romanisation means "these letters are written with ต", so they can turn into Thai once ต is learnt.
//   * after a Thai syllable means it hides an unwritten vowel, so it stays romanised for now.
const NOTES_WORDS = `
maa|มา|{m:ม}aa|come|
mee|มี|{m:ม}ee|have; there is|
naan|นาน|{n:น}aa{n:น}|a long time|
maag|มาก|{m:ม}âa{g:ก}|very; a lot|
dee|ดี|{d:ด}ee|good|
bpee|ปี|{bp:ป}ee|year|
bplaa|ปลา|{bp:ป}{l:ล}aa|fish|dtua ตัว
dtaa|ตา|{dt:ต}aa|eye|
dtee|ตี|{dt:ต}ee|hit|
bpai|ไป|{bp:ป}ai|go|
mai|ไม่|{m:ม}âi|not|
gai|ไก่|{g:ก}ài|chicken|dtua ตัว
glai|ไกล|{g:ก}{l:ล}ai|far|
gee|กี่|{g:ก}èe|how many|
bpaag|ปาก|{bp:ป}àa{g:ก}|mouth|
meed|มีด|{m:ม}êe{d:ด}|knife|lêm เล่ม
kai|ไข่|{k:ข}ài|egg|fohng ฟอง
kaaw|ข้าว|{k:ข}âaw|rice|
naam|น้ำ|{n:น}áam|water|
muu|หมู|mǔu|pig; pork|dtua ตัว
pag|ผัก|pà{g:ก}|vegetable|
dtalaad|ต*/ลาด|{dt:ต}à-{l:ล}àa{d:ด}|market|
suan|สวน|{s:ส}ǔa{n:น}|garden|
dtonmai|ต้น*/ไม้|{dt:ต}ô{n:น}-{m:ม}ái|tree|dtôn ต้น
dogmai|ดอก/ไม้|{d:ด}òh{g:ก}-{m:ม}ái|flower|dòhg ดอก
fon|ฝน*|fǒ{n:น}|rain|
tung|ถุง|tǔ{ng:ง}|bag|bai ใบ
gluay|กล้วย|{g:ก}{l:ล}ûay|banana|lûug ลูก
dtaengmoh|แตง/โม|{dt:ต}ae{ng:ง}-{m:ม}oh|watermelon|lûug ลูก
nom|นม*|{n:น}o{m:ม}|milk|
kuad|ขวด|{k:ข}ùa{d:ด}|bottle|bai ใบ
paeng|แพง|pae{ng:ง}|expensive|
tuug|ถูก|tùu{g:ก}|cheap|
kaai|ขาย|{k:ข}ǎai|sell|
sue|ซื้อ|súe|buy|
lod|ลด*|{l:ล}ó{d:ด}|reduce (a price)|
yuem|ยืม|{y:ย}ue{m:ม}|borrow|
sohm|ซ่อม|sôh{m:ม}|repair; fix|
bon|บ่น*|{b:บ}ò{n:น}|complain|
kamoi|ข*/โมย|{k:ข}à-{m:ม}oi|steal|`;

// New words add: | example in Thai | romanised | English | note
const NEW_WORDS = `
naa|นา|{n:น}aa|rice field||ลุงไปนาทุกวัน|lung bpai naa túg-wan|Uncle goes to the rice field every day.|
sug|สุก|{s:ส}ù{g:ก}|ripe||มะม่วงลูกนี้สุกแล้ว|má-mûang lûug née sùg láew|This mango is ripe now.|Also means "cooked".
dib|ดิบ|{d:ด}ì{b:บ}|unripe||มะม่วงดิบเปรี้ยวมาก|má-mûang dìb bprîaw mâag|Unripe mango is very sour.|Also means "raw". The opposite of sùg.
dtagraa|ตะ/กร้า|{dt:ต}à-{g:ก}{r:ร}âa|basket|bai ใบ|เอาไข่ใส่ตะกร้า|ao kài sài dtà-grâa|Put the eggs in the basket.|
kwaai|ควาย|kwaai|buffalo|dtua ตัว|ควายลงไปในน้ำ|kwaai long bpai nai náam|The buffalo went down into the water.|Never say it to or about a person: it means “stupid”.
rua|รั้ว|{r:ร}úa|fence||รั้วพังเพราะควาย|rúa pang próh kwaai|The fence broke because of the buffalo.|
maled|เม*/ล็ด|{m:ม}á-{l:ล}é{d:ด}|seed||เอาเมล็ดไปปลูก|ao má-léd bpai bplùug|Take the seeds and plant them.|
bpui|ปุ๋ย|{bp:ป}ǔi|fertiliser||ใส่ปุ๋ยนิดหน่อยก็พอ|sài bpǔi níd-nòi gôh poh|A little fertiliser is enough.|
rodnaam|รด*/น้ำ|{r:ร}ó{d:ด}-{n:น}áam|to water (plants)||อย่าลืมรดน้ำต้นไม้|yàa luem ród-náam dtôn-mái|Don't forget to water the plants.|You know náam. ród is the pouring.
kum|คุ้ม|kú{m:ม}|worth it; good value||ซื้อสองถุงคุ้มกว่า|súe sǒng tǔng kúm gwàa|Buying two bags is better value.|
chang|ชั่ง|châ{ng:ง}|weigh||ช่วยชั่งให้หน่อย|chûay châng hâi nòi|Please weigh it for me.|
siadaai|เสีย/ดาย|{s:ส}ǐa-{d:ด}aai|what a shame||เสียดาย ปลาหมดแล้ว|sǐa-daai, bplaa mòd láew|What a shame, the fish has run out.|
naamjai|น้ำ/ใจ|{n:น}áam-jai|kindness; generosity||ป้ามีน้ำใจมาก|bpâa mee náam-jai mâag|Auntie is very kind.|náam (water) + jai (heart).
jairohn|ใจ/ร้อน|jai-{r:ร}óh{n:น}|hot-tempered; impatient||อย่าใจร้อน รอก่อน|yàa jai-róhn, roh gòhn|Don't be impatient. Wait a moment.|jai (heart) + róhn (hot). The opposite is jai-yen.
gebgiaw|เก็บ/เกี่ยว|{g:ก}è{b:บ}-{g:ก}ìaw|harvest||เดือนนี้ต้องเก็บเกี่ยวข้าว|duean née dtông gèb-gìaw kâaw|We have to harvest the rice this month.|You know gèb, to collect.
nao|เน่า|{n:น}âo|rotten||ผักเน่าหมดแล้ว|pàg nâo mòd láew|The vegetables have all gone rotten.|
bpaa|ป่า|{bp:ป}àa|forest||ไก่ป่าอยู่ในป่า|gài bpàa yùu nai bpàa|Wild chickens live in the forest.|
dtaag|ตาก|{dt:ต}àa{g:ก}|dry in the sun||ตากปลาไว้กลางแดด|dtàag bplaa wái glaang dàed|Leave the fish out to dry in the sun.|
paayu|พา/ยุ|paa-{y:ย}ú|storm||คืนนี้พายุจะเข้า|kuen née paa-yú jà kâo|A storm is coming in tonight.|
tuam|ท่วม|tûa{m:ม}|to flood||น้ำท่วมถนน|náam tûam tà-nǒn|Water flooded the road.|`;

// Words for each new place: same columns as NEW_WORDS.
const PLACE_WORDS = {
market:`
dtaachang|ตา/ชั่ง|{dt:ต}aa-châ{ng:ง}|scales|krûeang เครื่อง|วางบนตาชั่งได้เลย|waang bon dtaa-châng dâai loei|You can put it on the scales.|You know châng, to weigh.
stall|แผง|pǎe{ng:ง}|market stall|pǎeng แผง|แผงนี้ขายปลาสด|pǎeng née kǎai bplaa sòd|This stall sells fresh fish.|
gunghaeng|กุ้ง/แห้ง|{g:ก}û{ng:ง}-{h:ห}âe{ng:ง}|dried shrimp||ใส่กุ้งแห้งนิดหน่อย|sài gûng-hâeng níd-nòi|Add a little dried shrimp.|gûng (shrimp) + hâeng (dry).
prig|พริก|p{r:ร}í{g:ก}|chilli|méd เม็ด|พริกนี้เผ็ดมาก|príg née pèd mâag|This chilli is very hot.|
gratiam|กระ/เทียม|{g:ก}{r:ร}à-tia{m:ม}|garlic|hǔa หัว|สับกระเทียมให้ละเอียด|sàb grà-tiam hâi lá-ìad|Chop the garlic finely.|
homdaeng|หอม/แดง|{h:ห}ǒh{m:ม}-{d:ด}ae{ng:ง}|shallot|hǔa หัว|หอมแดงกิโลละเท่าไหร่|hǒhm-daeng gì-loh lá tâo-rài|How much are shallots per kilo?|
manaao|มะ/นาว|{m:ม}á-{n:น}aao|lime|lûug ลูก|บีบมะนาวใส่ด้วย|bèeb má-naao sài dûay|Squeeze some lime in too.|
pagchee|ผัก/ชี|pà{g:ก}-chee|coriander|dtôn ต้น|ไม่ใส่ผักชีนะครับ|mâi sài pàg-chee ná khráb|No coriander, please.|
ngoentohn|เงิน/ทอน|{ng:ง}oe{n:น}-toh{n:น}|change (from a payment)||ไม่ต้องทอนเงินครับ|mâi dtông tohn ngoen khráb|Keep the change.|tohn on its own means to give change.
gam|กำ|{g:ก}am|bunch; handful||เอาผักชีสองกำ|ao pàg-chee sǒng gam|I'll take two bunches of coriander.|Use it to count herbs and leafy vegetables.
taem|แถม|tǎe{m:ม}|throw in for free||ซื้อสามแถมหนึ่ง|súe sǎam tǎem nùeng|Buy three, get one free.|
mao|เหมา|mǎo|buy the whole lot||เหมาหมดลดไหม|mǎo mòd lód mái|If I take the lot, is there a discount?|`,
kitchen:`
moh|หม้อ|môh|pot|bai ใบ|หม้อใบนี้ร้อนมาก|môh bai née róhn mâag|This pot is very hot.|
grata|กระ/ทะ|{g:ก}{r:ร}à-tá|wok|bai ใบ|ตั้งกระทะให้ร้อนก่อน|dtâng grà-tá hâi róhn gòhn|Heat the wok first.|
krog|ครก*|k{r:ร}ó{g:ก}|mortar|bai ใบ|ตำพริกในครก|dtam príg nai króg|Pound the chillies in the mortar.|
saag|สาก|{s:ส}àa{g:ก}|pestle|an อัน|สากอยู่ข้างครก|sàag yùu kâang króg|The pestle is next to the mortar.|
kiang|เขียง|{k:ข}ǐa{ng:ง}|chopping board|an อัน|หั่นบนเขียง|hàn bon kǐang|Slice it on the chopping board.|
dtaliw|ตะ/หลิว|{dt:ต}à-lǐw|spatula|an อัน|ใช้ตะหลิวพลิกไข่|chái dtà-lǐw plíg kài|Use the spatula to flip the egg.|
tabpee|ทัพ/พี|táb-pee|ladle|an อัน|ตักด้วยทัพพี|dtàg dûay táb-pee|Scoop it with the ladle.|
nambplaa|น้ำ/ปลา|{n:น}ám-{bp:ป}{l:ล}aa|fish sauce|kùad ขวด|เติมน้ำปลาอีกหน่อย|dtoem nám-bplaa ìig nòi|Add a bit more fish sauce.|
sab|สับ|{s:ส}à{b:บ}|chop finely||สับหมูให้หน่อย|sàb mǔu hâi nòi|Please chop the pork for me.|
glomglohm|กลม*/กล่อม|{g:ก}{l:ล}o{m:ม}-{g:ก}{l:ล}òh{m:ม}|well balanced (taste)||น้ำซุปกลมกล่อมมาก|nám-súb glom-glòhm mâag|The broth is beautifully balanced.|
burnt|ไหม้|mâi|burnt||ระวัง เดี๋ยวกระเทียมไหม้|rá-wang, dǐaw grà-tiam mâi|Careful, or the garlic will burn.|Sounds just like mâi (not). Context tells you which.
lian|เลี่ยน|{l:ล}îa{n:น}|too rich; greasy||แกงนี้เลี่ยนไปหน่อย|gaeng née lîan bpai nòi|This curry is a bit too rich.|`,
garage:`
loh|ล้อ|{l:ล}óh|wheel|lóh ล้อ|ล้อหลังหลวม|lóh lǎng lǔam|The back wheel is loose.|
yaang|ยาง|{y:ย}aa{ng:ง}|tyre|sên เส้น|ต้องเปลี่ยนยาง|dtông bplìan yaang|The tyre needs changing.|Also means "rubber".
baed|แบต|{b:บ}àed|battery|lûug ลูก|แบตหมดแล้ว|bàed mòd láew|The battery is dead.|Short for bàed-dter-rêe. Works for phones too.
oil|น้ำ/มัน/เครื่อง|{n:น}ám-{m:ม}a{n:น}-krûea{ng:ง}|engine oil||ถึงเวลาเปลี่ยนน้ำมันเครื่อง|tǔeng way-laa bplìan nám-man-krûeang|It's time to change the engine oil.|nám-man (oil) + krûeang (engine).
bprajae|ประ/แจ|{bp:ป}{r:ร}à-jae|spanner|dtua ตัว|ขอประแจเบอร์สิบ|kǒh bprà-jae boe sìb|Pass me the number ten spanner.|
kaikuang|ไข/ควง|{k:ข}ǎi-kua{ng:ง}|screwdriver|an อัน|ไขควงอยู่ในกล่อง|kǎi-kuang yùu nai glòhng|The screwdriver is in the box.|
kohn|ค้อน|kóh{n:น}|hammer|an อัน|เอาค้อนมาให้หน่อย|ao kóhn maa hâi nòi|Bring me the hammer, please.|
alai|อะ/ไหล่|à-lài|spare part|chín ชิ้น|ต้องรออะไหล่สองวัน|dtông roh à-lài sǒng wan|You'll have to wait two days for the part.|
graba|รถ*/กระ/บะ|{r:ร}ód-{g:ก}{r:ร}à-{b:บ}à|pickup truck|kan คัน|รถกระบะสตาร์ทไม่ติด|ród-grà-bà sà-dtáad mâi dtìd|The pickup won't start.|
leak|รั่ว|{r:ร}ûa|leak||น้ำมันรั่ว|nám-man rûa|Oil is leaking.|Falling tone. With a high tone, rúa is a fence.
baen|แบน|{b:บ}ae{n:น}|flat||ยางแบนอีกแล้ว|yaang baen ìig láew|The tyre is flat again.|
dab|ดับ|{d:ด}à{b:บ}|cut out; go out||เครื่องดับกลางทาง|krûeang dàb glaang taang|The engine cut out on the way.|Also used for lights and fires.`,
clinic:`
syringe|เข็ม/ฉีด/ยา|{k:ข}ě{m:ม}-chèe{d:ด}-{y:ย}aa|syringe|lêm เล่ม|ผมกลัวเข็มฉีดยา|phǒm glua kěm-chèed-yaa|I'm scared of needles.|
bandage|ผ้า/พัน/แผล|pâa-pa{n:น}-p{l:ล}ǎe|bandage|múan ม้วน|เปลี่ยนผ้าพันแผลทุกวัน|bplìan pâa-pan-plǎe túg-wan|Change the bandage every day.|pâa (cloth) + pan (wrap) + plǎe (wound).
pill|ยา/เม็ด|{y:ย}aa-{m:ม}é{d:ด}|pill|méd เม็ด|กินยาเม็ดหลังอาหาร|gin yaa-méd lǎng aa-hǎan|Take the pills after food.|
bparohd|ป*/รอท|{bp:ป}à-{r:ร}òhd|thermometer|an อัน|เอาปรอทวัดไข้|ao bpà-ròhd wád kâi|Use the thermometer to check for a fever.|
khonkai|คน*/ไข้|kho{n:น}-{k:ข}âi|patient|khon คน|คนไข้นอนพักอยู่|khon-kâi nohn pág yùu|The patient is lying down resting.|khon (person) + kâi (fever).
maitao|ไม้/เท้า|{m:ม}ái-táao|walking stick|an อัน|ลุงต้องใช้ไม้เท้า|lung dtông chái mái-táao|Uncle has to use a walking stick.|mái (wood) + táo (foot).
naagaag|หน้า/กาก|nâa-{g:ก}àa{g:ก}|mask|chín ชิ้น|ใส่หน้ากากด้วยนะ|sài nâa-gàag dûay ná|Put a mask on too.|
aagaan|อา/การ*|aa-{g:ก}aan|symptom; condition||อาการเป็นยังไงบ้าง|aa-gaan bpen yang-ngai bâang|What are the symptoms?|
wianhua|เวียน/หัว|{w:ว}ia{n:น}-{h:ห}ǔa|dizzy||ลุกแล้วเวียนหัว|lúg láew wian-hǔa|I get dizzy when I stand up.|
buam|บวม|{b:บ}ua{m:ม}|swollen||ข้อเท้าบวม|kôh-táao buam|My ankle is swollen.|
kled|เคล็ด|k{l:ล}é{d:ด}|sprained; strained||หลังเคล็ดเพราะยกของหนัก|lǎng kléd próh yóg kǒhng nàg|I strained my back lifting something heavy.|
pagpohn|พัก/ผ่อน|pá{g:ก}-pòh{n:น}|rest||ต้องพักผ่อนเยอะๆ|dtông pág-pòhn yóe-yóe|You need plenty of rest.|`,
temple:`
jaydee|เจ/ดีย์|jay-{d:ด}ee|stupa|ong องค์|เจดีย์องค์นี้เก่ามาก|jay-dee ong née gào mâag|This stupa is very old.|
rakang|ระ/ฆัง|{r:ร}á-ka{ng:ง}|temple bell|bai ใบ|ตีระฆังสามครั้ง|dtee rá-kang sǎam kráng|Ring the bell three times.|
tuub|ธูป|tûu{b:ป}|incense|dòhg ดอก|จุดธูปสามดอก|jùd tûub sǎam dòhg|Light three sticks of incense.|
kohmfai|โคม/ไฟ|koh{m:ม}-fai|lantern|bai ใบ|โคมไฟสวยมาก|kohm-fai sǔay mâag|The lanterns are beautiful.|
puang|พวง/มา/ลัย|pua{ng:ง}-{m:ม}aa-{l:ล}ai|flower garland|puang พวง|ซื้อพวงมาลัยไหว้พระ|súe puang-maa-lai wâi prá|Buy a garland to offer at the temple.|
glohng|กลอง|{g:ก}{l:ล}oh{ng:ง}|drum|bai ใบ|ได้ยินเสียงกลอง|dâai-yin sǐang glohng|I can hear drums.|
waytee|เว/ที|{w:ว}ay-tee|stage||เวทีอยู่หน้าวัด|way-tee yùu nâa wád|The stage is in front of the temple.|
tong|ธง*|to{ng:ง}|flag|pǔen ผืน|แขวนธงตามถนน|kwǎen tong dtaam tà-nǒn|Hang flags along the road.|
borijaag|บ*/ริ/จาค|{b:บ}oh-{r:ร}í-jàag|donate||บริจาคเงินให้วัด|boh-rí-jàag ngoen hâi wád|Donate money to the temple.|
tambun|ทำ/บุญ|tam-{b:บ}un|make merit||ยายไปทำบุญทุกเช้า|yaai bpai tam-bun túg cháo|Grandma goes to make merit every morning.|
kwaen|แขวน|{k:ข}{w:ว}ǎe{n:น}|hang up||ช่วยแขวนโคมไฟหน่อย|chûay kwǎen kohm-fai nòi|Please help hang the lanterns.|
kabuan|ข*/บวน|{k:ข}à-{b:บ}ua{n:น}|procession||ขบวนเริ่มตอนเย็น|kà-buan rôem dtohn-yen|The procession starts in the evening.|`};

// Everyday words you already say. They are used only for reading practice, never as new vocabulary.
const READ_WORDS = `
r_raag|ราก|{r:ร}âa{g:ก}|root
r_rai|ไร่|{r:ร}âi|crop field
r_yaa|ยา|{y:ย}aa|medicine
r_yaag|ยาก|{y:ย}âa{g:ก}|difficult
r_yaai|ยาย|{y:ย}aai|grandmother
r_dtaai|ตาย|{dt:ต}aai|die
r_roh|รอ|{r:ร}oh|wait
r_nohn|นอน|{n:น}oh{n:น}|sleep
r_nohg|นอก|{n:น}ôh{g:ก}|outside
r_ohg|ออก|òh{g:ก}|exit; go out
r_aai|อาย|aai|shy
r_bpaa|ป้า|{bp:ป}âa|auntie
r_raan|ร้าน|{r:ร}áa{n:น}|shop
r_dai|ได้|{d:ด}âai|can; get
r_rohn|ร้อน|{r:ร}óh{n:น}|hot
r_noi|น้อย|{n:น}ói|a little
r_ngaan|งาน|{ng:ง}aa{n:น}|work; event
r_nong|น้อง|{n:น}óh{ng:ง}|younger sibling
r_glaang|กลาง|{g:ก}{l:ล}aa{ng:ง}|middle
r_baan|บ้าน|{b:บ}âa{n:น}|house
r_bohg|บอก|{b:บ}òh{g:ก}|tell
r_baai|บ่าย|{b:บ}àai|afternoon
r_yaao|ยาว|{y:ย}aao|long
r_waang|ว่าง|{w:ว}âa{ng:ง}|free; available
r_daao|ดาว|{d:ด}aao|star
r_rao|เรา|{r:ร}ao|we
r_gao|เก่า|{g:ก}ào|old (things)
r_len|เล่น|{l:ล}ê{n:น}|play
r_waylaa|เว/ลา|{w:ว}ay-{l:ล}aa|time
r_koh|ขอ|{k:ข}ǒh|ask for
r_mae|แม่|{m:ม}âe|mother
r_maew|แมว|{m:ม}aew|cat
r_laew|แล้ว|{l:ล}áew|already
r_daeng|แดง|{d:ด}ae{ng:ง}|red
r_duu|ดู|{d:ด}uu|look; watch
r_ruu|รู้|{r:ร}úu|know
r_luug|ลูก|{l:ล}ûu{g:ก}|child; fruit counter
r_nguu|งู|{ng:ง}uu|snake
r_song|สอง|{s:ส}ǒ{ng:ง}|two
r_saam|สาม|{s:ส}ǎa{m:ม}|three
r_suay|สวย|{s:ส}ǔay|beautiful
r_haa|ห้า|{h:ห}âa|five
r_maa|หมา|{m:ม}ǎa|dog
r_hong|ห้อง|{h:ห}ôh{ng:ง}|room
r_rag|รัก|{r:ร}á{g:ก}|love
r_wan|วัน|{w:ว}a{n:น}|day
r_gab|กับ|{g:ก}à{b:บ}|with; and
r_wad|วัด|{w:ว}á{d:ด}|temple
r_taang|ทาง|{t:ท}aa{ng:ง}|way; road
r_tee|ที่|{t:ท}êe|at; that
r_tohng|ทอง|{t:ท}oh{ng:ง}|gold
r_tohngbelly|ท้อง|{t:ท}óh{ng:ง}|belly
r_bpen|เป็น|{bp:ป}e{n:น}|be
r_deg|เด็ก|{d:ด}è{g:ก}|child; young person
r_leg|เล็ก|{l:ล}é{g:ก}|small
r_hen|เห็น|{h:ห}ě{n:น}|see
r_yen|เย็น|{y:ย}e{n:น}|cool; evening
r_khrab|ครับ|{kh:ค}{r:ร}á{b:บ}|polite ending (men)
r_kruu|ครู|{k:ค}{r:ร}uu|teacher
r_krua|ครัว|{k:ค}{r:ร}ua|kitchen
r_kem|เค็ม|{k:ค}e{m:ม}|salty
r_na|นะ|{n:น}á|small word that softens a sentence
r_lae|และ|{l:ล}áe|and
r_kha|ค่ะ|{kh:ค}â|polite ending (women)
r_khaask|คะ|{kh:ค}á|polite ending in questions (women)
r_arai|อะ/ไร|à-{r:ร}ai|what
r_ja|จะ|{j:จ}à|will; going to
r_jaag|จาก|{j:จ}àa{g:ก}|from
r_johng|จอง|{j:จ}oh{ng:ง}|book; reserve
r_nai|ใน|{n:น}ai|in; inside
r_hai|ให้|{h:ห}âi|give; let
r_krai|ใคร|{k:ค}{r:ร}ai|who
r_jai|ใจ|{j:จ}ai|heart; mind
r_glainear|ใกล้|{g:ก}{l:ล}âi|near
r_gin|กิน|{g:ก}i{n:น}|eat
r_kid|คิด|{k:ค}í{d:ด}|think
r_bin|บิน|{b:บ}i{n:น}|fly
r_doen|เดิน|{d:ด}oe{n:น}|walk
r_mue|มือ|{m:ม}ue|hand
r_kuen|คืน|{k:ค}ue{n:น}|night; give back
r_rue|หรือ|{r:ร}ǔe|or
r_ruea|เรือ|{r:ร}uea|boat
r_mueang|เมือง|{m:ม}uea{ng:ง}|town; city
r_poh|พ่อ|{p:พ}ôh|father
r_pee|พี่|{p:พ}êe|older brother or sister
r_puud|พูด|{p:พ}ûu{d:ด}|speak
r_puean|เพื่อน|{p:พ}ûea{n:น}|friend
r_chaa|ช้า|{ch:ช}áa|slow
r_chao|เช้า|{ch:ช}áo|morning
r_chohb|ชอบ|{ch:ช}ôh{b:บ}|like
r_chue|ชื่อ|{ch:ช}ûe|name; be called
r_chuay|ช่วย|{ch:ช}ûay|help
r_tam|ทำ|{t:ท}am|do; make
r_dam|ดำ|{d:ด}am|black
r_jam|จำ|{j:จ}am|remember
r_kam|คำ|{k:ค}am|word
r_tug|ทุก|{t:ท}ú{g:ก}|every
r_lung|ลุง|{l:ล}u{ng:ง}|uncle
r_yung|ยุง|{y:ย}u{ng:ง}|mosquito
r_gung|กุ้ง|{g:ก}û{ng:ง}|prawn
r_paa|ผ้า|{p:ผ}âa|cloth
r_pid|ผิด|{p:ผ}ì{d:ด}|wrong
r_ped|เผ็ด|{p:ผ}è{d:ด}|spicy
r_puuchaai|ผู้/ชาย|{p:ผ}ûu-{ch:ช}aai|man
r_dtoh|โต|{dt:ต}oh|big; grown up
r_mohng|โมง|{m:ม}oh{ng:ง}|o’clock
r_rohngrian|โรง/เรียน|{r:ร}oh{ng:ง}-{r:ร}ia{n:น}|school
r_rohngraem|โรง/แรม|{r:ร}oh{ng:ง}-{r:ร}ae{m:ม}|hotel
r_nueng|หนึ่ง|{n:น}ùe{ng:ง}|one
r_lueg|ลึก|{l:ล}úe{g:ก}|deep
r_dueng|ดึง|{d:ด}ue{ng:ง}|pull
r_taam|ถาม|{t:ถ}ǎa{m:ม}|ask
r_tueng|ถึง|{t:ถ}ǔe{ng:ง}|arrive; until
r_taa|ถ้า|{t:ถ}âa|if
r_tua|ถั่ว|{t:ถ}ùa|nuts; beans
r_boe|เบอร์|{b:บ}oe|number
r_sad|สัตว์|{s:ส}à{d:ต}|animal
r_wansao|วัน/เสาร์|{w:ว}a{n:น}-{s:ส}ǎo|Saturday
r_aatid|อา/ทิตย์|aa-{t:ท}í{d:ต}|week
r_aajaan|อา/จารย์|aa-{j:จ}aa{n:ร}|teacher; lecturer
r_khun|คุณ|{kh:ค}u{n:ณ}|you
r_kohbkhun|ขอบ/คุณ|{k:ข}òh{b:บ}-{kh:ค}u{n:ณ}|thank you
r_bpramaan|ประ/มาณ|{bp:ป}{r:ร}à-{m:ม}aa{n:ณ}|about; roughly
r_bohraan|โบ/ราณ|{b:บ}oh-{r:ร}aa{n:ณ}|ancient
r_witee|วิ/ธี|{w:ว}í-{t:ธ}ee|way; method
r_tura|ธุ/ระ|{t:ธ}ú-{r:ร}á|errand; business
r_wanpud|วัน/พุธ|{w:ว}a{n:น}-{p:พ}ú{d:ธ}|Wednesday
r_wansug|วัน/ศุกร์|{w:ว}a{n:น}-{s:ศ}ù{g:ก}|Friday
r_aagaad|อา/กาศ|aa-{g:ก}àa{d:ศ}|weather; air
r_bpratayd|ประ/เทศ|{bp:ป}{r:ร}à-{t:ท}ây{d:ศ}|country
r_suun|ศูนย์|{s:ศ}ǔu{n:น}|centre; zero
r_kohtohd|ขอ/โทษ|{k:ข}ǒh-{t:ท}ôh{d:ษ}|sorry; excuse me
r_gradaad|กระ/ดาษ|{g:ก}{r:ร}à-{d:ด}àa{d:ษ}|paper
r_pisayd|พิ/เศษ|{p:พ}í-{s:ศ}ày{d:ษ}|special
r_ragsaa|รัก/ษา|{r:ร}á{g:ก}-{s:ษ}ǎa|look after; treat (an illness)
r_puuying|ผู้/หญิง|{p:ผ}ûu-{y:ญ}ǐ{ng:ง}|woman
r_yai|ใหญ่|{y:ญ}ài|big
r_yeebpun|ญี่/ปุ่น|{y:ญ}êe-{bp:ป}ù{n:น}|Japan
r_paasaa|ภา/ษา|{p:ภ}aa-{s:ษ}ǎa|language
r_paab|ภาพ|{p:ภ}âa{b:พ}|picture
r_supaab|สุ/ภาพ|{s:ส}ù-{p:ภ}âa{b:พ}|polite
r_puuged|ภู/เก็ต|{p:ภ}uu-{g:ก}è{d:ต}|Phuket
r_saai|ซ้าย|{s:ซ}áai|left
r_sam|ซ้ำ|{s:ซ}ám|again; repeated
r_sohn|ซ่อน|{s:ซ}ôh{n:น}|hide
r_chaachaa|ช้า/ๆ|{ch:ช}áa-cháa|slowly
r_boiboi|บ่อย/ๆ|{b:บ}òi-bòi|often
r_reoreo|เร็ว/ๆ|{r:ร}eo-reo|quickly
r_baobao|เบา/ๆ|{b:บ}ao-bao|gently; quietly
r_chan|ฉัน|{ch:ฉ}ǎ{n:น}|I (women, and in songs)
r_cheed|ฉีด|{ch:ฉ}èe{d:ด}|spray; inject
r_choeichoei|เฉย/ๆ|{ch:ฉ}ǒei-chǒei|just so; nothing special
r_chugchoen|ฉุก/เฉิน|{ch:ฉ}ù{g:ก}-{ch:ฉ}ǒe{n:น}|emergency
r_lagtaan|หลัก/ฐาน|{l:ล}à{g:ก}-{t:ฐ}ǎa{n:น}|evidence; proof
r_puentaan|พื้น/ฐาน|{p:พ}úe{n:น}-{t:ฐ}ǎa{n:น}|basics
r_saydtee|เศรษ/ฐี|{s:ศ}ày{d:ษ}-{t:ฐ}ěe|millionaire
r_fai|ไฟ|{f:ฟ}ai|fire; light
r_fang|ฟัง|{f:ฟ}a{ng:ง}|listen
r_free|ฟรี|{f:ฟ}{r:ร}ee|free of charge
r_gaafae|กา/แฟ|{g:ก}aa-{f:ฟ}ae|coffee
r_faa|ฝา|{f:ฝ}ǎa|lid
r_sideof|ฝั่ง|{f:ฝ}à{ng:ง}|side (of a road or river)
r_fueg|ฝึก|{f:ฝ}ùe{g:ก}|practise
r_gwaydtiaw|ก๋วย/เตี๋ยว|{g:ก}ǔay-{dt:ต}ǐaw|noodle soup
r_godmaai|กฎ*/หมาย|{g:ก}ò{d:ฎ}-{m:ม}ǎai|law
r_geelaa|กี/ฬา|{g:ก}ee-{l:ฬ}aa|sport
r_mayg|เมฆ|{m:ม}ây{g:ฆ}|cloud
r_kohng|ฆ้อง|{k:ฆ}óh{ng:ง}|gong
r_hanloh|ฮัล/โหล|{h:ฮ}a{n:ล}-{l:ล}ǒh|hello (on the phone)
r_hid|ฮิต|{h:ฮ}í{d:ต}|popular
r_monggud|มง*/กุฎ|{m:ม}o{ng:ง}-{g:ก}ù{d:ฎ}|crown
r_anggrid|อัง/กฤษ|a{ng:ง}-{g:ก}rì{d:ษ}|England; English
r_rueduu|ฤ/ดู|rúe-{d:ด}uu|season
r_bandid|บัณ/ฑิต|{b:บ}a{n:ณ}-{d:ฑ}ì{d:ต}|graduate
r_greetaa|กรี/ฑา|{g:ก}{r:ร}ee-{t:ฑ}aa|athletics
r_puutao|ผู้/เฒ่า|{p:ผ}ûu-{t:ฒ}âo|old person
r_bpadtitin|ป*/ฏิ/ทิน|{bp:ป}à-{dt:ฏ}ì-{t:ท}i{n:น}|calendar
r_bpadtisayd|ป*/ฏิ/เสธ|{bp:ป}à-{dt:ฏ}ì-{s:ส}ày{d:ธ}|refuse
r_chaabpana|ฌา/ป*/น*/ส*/ถาน|{ch:ฌ}aa-{bp:ป}à-{n:น}á-{s:ส}à-{t:ถ}ǎa{n:น}|crematorium (on temple signs)`;

// Symbols, in teaching order. say = what the voice reads out. Add new ones at the end: players are part-way through this order.
const LETTERS = [
 {c:'ม', s:'m',  name:'moh máa',  say:'มอ ม้า', of:'horse', tip:'Two small loops, both on the left: one at the top, one at the bottom.'},
 {c:'า', s:'aa', name:'sà-rà aa', say:'อา', of:'', tip:'Like a walking stick. It goes after the consonant, just as you say it.', kind:'vowel'},
 {c:'น', s:'n',  name:'noh nǔu',  say:'นอ หนู', of:'mouse', tip:'Like ม, but the bottom loop has moved to the right.'},
 {c:'ก', s:'g',  name:'goh gài',  say:'กอ ไก่', of:'chicken', tip:'No loop at all. The notch on the left is the chicken’s beak.'},
 {c:'ี', s:'ee', name:'sà-rà ee', say:'อี', of:'', tip:'Sits on top of the consonant. Look for the upright tick at its right end.', kind:'vowel', mark:true},
 {c:'ด', s:'d',  name:'doh dèg',  say:'ดอ เด็ก', of:'child', tip:'Its small loop is tucked inside, and the top is smooth.'},
 {c:'ป', s:'bp', name:'bpoh bplaa', say:'ปอ ปลา', of:'fish', tip:'An open cup whose right side stretches up tall.'},
 {c:'ล', s:'l',  name:'loh ling', say:'ลอ ลิง', of:'monkey', tip:'Starts with a loop low on the left, then climbs over and down the right side.'},
 {c:'ต', s:'dt', name:'dtoh dtào', say:'ตอ เต่า', of:'turtle', tip:'Just like ด, but with a dent in the top.'},
 {c:'ไ', s:'ai', name:'mái má-laai', say:'ไอ', of:'', tip:'Written before the consonant but said after it: ไป is bp + ai.', kind:'vowel'},
 {c:'่', s:'tone mark', name:'mái èhg', say:'ไม้เอก', of:'', tip:'A short tick above the consonant. It changes the tone: with ก the tone is low (gài), with ม it falls (mâi).', kind:'tone', mark:true},
 {c:'ร', s:'r',  name:'roh ruea', say:'รอ เรือ', of:'boat', tip:'A small loop at the foot, a tall back, and a flat wave on top.'},
 {c:'ย', s:'y',  name:'yoh yág',  say:'ยอ ยักษ์', of:'giant', tip:'Open at the top, with a dent in its left side. At the end of a word it sounds like “i”: ยาย is yaai.'},
 {c:'อ', s:'oh', name:'oh àang', say:'ออ อ่าง', of:'basin', tip:'It has two jobs. After a consonant it is the vowel “oh” (รอ, roh). At the start of a word it is silent and just carries a vowel (อา, aa).'},
 {c:'้', s:'second tone mark', name:'mái toh', say:'ไม้โท', of:'', tip:'A small curl above the consonant. With ป the tone falls (bpâa, auntie). With ร it is high (ráan, shop).', kind:'tone', mark:true},
 {c:'ง', s:'ng', name:'ngoh nguu', say:'งอ งู', of:'snake', tip:'One loop up high, then a long slide down and a kick back up.'},
 {c:'บ', s:'b',  name:'boh bai-mái', say:'บอ ใบไม้', of:'leaf', tip:'Like ป, but both sides are the same height.'},
 {c:'ว', s:'w',  name:'woh wǎen', say:'วอ แหวน', of:'ring', tip:'A loop at the bottom left and one curve over the top. Between two consonants it is the vowel “ua”.'},
 {c:'เ', s:'ay', name:'sà-rà ay', say:'เอ', of:'', tip:'Written before the consonant, said after it. Paired with า it makes “ao”: เรา is rao.', kind:'vowel'},
 {c:'ข', s:'k (rising group)',  name:'kǒh kài', say:'ขอ ไข่', of:'egg', tip:'A curled loop on the left, then a cup. Words starting with it often have a rising or low tone.'},
 {c:'แ', s:'ae', name:'sà-rà ae', say:'แอ', of:'', tip:'Two เ side by side. It also goes before the consonant.', kind:'vowel'},
 {c:'ู', s:'uu', name:'sà-rà uu', say:'อู', of:'', tip:'Hangs underneath the consonant, with a tail that rises on the right.', kind:'vowel', mark:true, below:true},
 {c:'ส', s:'s',  name:'sǒh sǔea', say:'สอ เสือ', of:'tiger', tip:'Like ล with a small tail on its top right.'},
 {c:'ห', s:'h',  name:'hǒh hèeb', say:'หอ หีบ', of:'chest', tip:'Two uprights joined by a knot. In front of ม, น or ล it is silent and only changes the tone: หมู is mǔu.'},
 {c:'ั', s:'a', name:'mái hǎn-aa-gàad', say:'อะ', of:'', tip:'A small ring with a tail, above the consonant. It is a short “a” in the middle of a syllable: รัก is rág, love.', kind:'vowel', mark:true},
 {c:'ท', s:'t',  name:'toh tá-hǎan', say:'ทอ ทหาร', of:'soldier', tip:'One loop at the top left; ห has a second one at the top right. It is “t” with a puff of air: ทาง is taang, way.'},
 {c:'็', s:'shortening mark', name:'mái dtài-kúu', say:'ไม้ไต่คู้', of:'', tip:'It has no sound of its own; it makes the vowel short. เ is a long “ay”, but เป็น is a quick bpen.', kind:'short', mark:true},
 {c:'ค', s:'k',  name:'koh kwaai', say:'คอ ควาย', of:'buffalo', tip:'The loop joins the left side up high; in ด its line runs down to the bottom corner. ครู is kruu, teacher.'},
 {c:'ะ', s:'a', name:'sà-rà a', say:'อะ', of:'', tip:'Two small hooks after the consonant. A short, clipped “a” that ends the syllable: นะ is ná. The long one is า.', kind:'vowel'},
 {c:'จ', s:'j',  name:'joh jaan', say:'จอ จาน', of:'plate', tip:'Like ว with a short foot under its loop, so the loop sits in the middle. จาก is jàag, from.'},
 {c:'ใ', s:'ai', name:'mái múan', say:'ไอ', of:'', tip:'The same sound as ไ, but its top is a round curl, not a zigzag. Only twenty words use it, such as ใน, nai (in).', kind:'vowel'},
 {c:'ิ', s:'i', name:'sà-rà i', say:'อิ', of:'', tip:'A plain cap with no tick. It is the short “i” in กิน, gin (eat); with a tick it is อี, the long “ee”.', kind:'vowel', mark:true},
 {c:'ื', s:'ue (long)', name:'sà-rà ue', say:'อือ', of:'', tip:'The cap with two ticks. Say “ee”, then pull your tongue back, lips flat: มือ is mue, hand.', kind:'vowel', mark:true},
 {c:'พ', s:'p',  name:'poh paan', say:'พอ พาน', of:'offering tray', tip:'A tall “w” whose loop faces outwards. It is “p” with a puff of air: พ่อ is pôh, father.'},
 {c:'ช', s:'ch', name:'choh cháang', say:'ชอ ช้าง', of:'elephant', tip:'Like ข, but with a nick and a small tail at the top right. ช้า is cháa, slow.'},
 {c:'ำ', s:'am', name:'sà-rà am', say:'อำ', of:'', tip:'A small ring above, then า. Together they say a short “am”, with the m built in: ทำ is tam, do.', kind:'vowel', mark:true},
 {c:'ุ', s:'u', name:'sà-rà u', say:'อุ', of:'', tip:'One short leg underneath: a short “u”. ลุง is lung, uncle. With two sides it is อู, the long “uu”.', kind:'vowel', mark:true, below:true},
 {c:'ผ', s:'p (rising group)', name:'pǒh pûeng', say:'ผอ ผึ้ง', of:'bee', tip:'The loop faces in; in พ it faces out. The same “p”, but its tone is often rising, low or falling: ผ้า is pâa, cloth.'},
 {c:'โ', s:'oh', name:'sà-rà oh', say:'โอ', of:'', tip:'Written before the consonant, said after it: โต is dtoh, big. We spell อ “oh” too, but for โ push your lips forward, as in “go”.', kind:'vowel'},
 {c:'ึ', s:'ue (short)', name:'sà-rà ue', say:'อึ', of:'', tip:'The cap with a ring on the right: a short “ue”. ลึก is lúeg, deep. The long one, อื, has two ticks.', kind:'vowel', mark:true},
 {c:'ถ', s:'t (rising group)', name:'tǒh tǔng', say:'ถอ ถุง', of:'bag', tip:'Like ก with a loop at its left foot. The same “t” as ท, but often with a rising, low or falling tone: ถาม is tǎam, ask.'},
 {c:'์', s:'silencing mark', name:'gaa-ran', say:'การันต์', of:'', tip:'The letter under it is not said. เบอร์ is just boe, number: the ร is silent.', kind:'silent', mark:true},
 {c:'ณ', s:'n',  name:'noh nayn', say:'ณอ เณร', of:'novice monk', tip:'Like ถ joined to the end of น. It sounds just like น but is much rarer. You’ll see it most in คุณ, khun (you).'},
 {c:'ธ', s:'t',  name:'toh tong', say:'ธอ ธง', of:'flag', tip:'A wavy top like ร, but closed into a box with no loop. It sounds just like ท but is rarer: วิธี is wí-tee, way.'},
 // The next ten. After ๆ the words that repeat something can be read too.
 {c:'ศ', s:'s',  name:'sǒh sǎa-laa', say:'สอ ศาลา', of:'pavilion', tip:'Like ค, with a small tail at the top right. It sounds just like ส. At the end of a word it is “d”: ประเทศ is bprà-tâyd, country.'},
 {c:'ษ', s:'s',  name:'sǒh rue-sěe', say:'สอ ฤๅษี', of:'hermit', tip:'Like บ, with a line cut across its right side. It sounds just like ส. At the end of a word it is “d”: กระดาษ is grà-dàad, paper.'},
 {c:'ญ', s:'y',  name:'yoh yǐng', say:'ยอ หญิง', of:'woman', tip:'A wide letter with a curl hanging underneath. It sounds just like ย: ใหญ่ is yài, big. At the end of a syllable it is “n”.'},
 {c:'ภ', s:'p',  name:'poh sǎm-pao', say:'พอ สำเภา', of:'sailing ship', tip:'Like ถ, but the loop at its left foot faces out, not in. It sounds just like พ: ภาพ is pâab, picture.'},
 {c:'ซ', s:'s',  name:'soh sôh', say:'ซอ โซ่', of:'chain', tip:'Like ช, but the loop at its top left has a dent. It is the “s” that often stays level or goes high: ซ้าย is sáai, left.'},
 {c:'ๆ', s:'say it again', name:'mái yá-móg', say:'ไม้ยมก', of:'', tip:'Say the word before it once more. ช้าๆ is cháa-cháa, slowly. It has no sound of its own, so what you say depends on the word it follows.', kind:'repeat'},
 {c:'ฉ', s:'ch (rising group)', name:'chǒh chìng', say:'ฉอ ฉิ่ง', of:'small cymbals', tip:'A round hood with one loop inside it and another at its bottom right. The same “ch” as ช, but often with a rising or low tone: ฉัน is chǎn, I.'},
 {c:'ฐ', s:'t (rising group)', name:'tǒh tǎan', say:'ถอ ฐาน', of:'base', tip:'A small letter with a curly foot hanging under it, like a stand. It sounds just like ถ but is much rarer: หลักฐาน is làg-tǎan, evidence.'},
 {c:'ฟ', s:'f',  name:'foh fan', say:'ฟอ ฟัน', of:'tooth', tip:'Like พ, with its right side stretched up tall: ไฟ is fai, fire or a light.'},
 {c:'ฝ', s:'f (rising group)', name:'fǒh fǎa', say:'ฝอ ฝา', of:'lid', tip:'Like ผ, with its right side stretched up tall. The same “f” as ฟ, but often with a rising or low tone: ฝึก is fùeg, practise.'},
 // The last eleven, commonest first. see: you learn to recognise these, never to write them.
 {c:'๋', s:'fourth tone mark', name:'mái jàd-dtà-waa', say:'ไม้จัตวา', of:'', tip:'A small cross above the consonant. The tone rises: ก๋วยเตี๋ยว is gǔay-dtǐaw, noodle soup.', kind:'tone', mark:true, see:1},
 {c:'๊', s:'third tone mark', name:'mái dtree', say:'ไม้ตรี', of:'', tip:'A squiggle above the consonant with a tail on its right. The tone is high: โต๊ะ is dtó, table.', kind:'tone', mark:true, see:1},
 {c:'ฬ', s:'l',  name:'loh jù-laa', say:'ลอ จุฬา', of:'kite', tip:'Like พ, with a curl at the top right. It sounds just like ล: กีฬา is gee-laa, sport.', see:1},
 {c:'ฆ', s:'k',  name:'koh rá-kang', say:'คอ ระฆัง', of:'bell', tip:'Like ม, but the loop at its top left has a dent. It sounds just like ค: เมฆ is mâyg, cloud.', see:1},
 {c:'ฮ', s:'h',  name:'hoh nóg-hûug', say:'ฮอ นกฮูก', of:'owl', tip:'Like อ, with a curl on top. The same “h” as ห, but often level or high: ฮิต is híd, popular.', see:1},
 {c:'ฎ', s:'d',  name:'doh chá-daa', say:'ดอ ชฎา', of:'dancer’s crown', tip:'Its foot curls back underneath. It sounds just like ด. You’ll see it most in กฎหมาย, gòd-mǎai, law.', see:1},
 {c:'ฤ', s:'rue, ri or roe', name:'dtua rúe', say:'ตัวรึ', of:'', tip:'Like ถ with a tail that drops below the line. It is an “r” and its vowel in one: ฤดู is rúe-duu, season, and อังกฤษ is ang-grìd, English. In ฤกษ์, rôeg, a lucky time, it is “roe”.', kind:'vowel', see:1},
 {c:'ฑ', s:'t',  name:'toh mon-toh', say:'ทอ มณโฑ', of:'Montho, a queen in an old story', tip:'Like ท, but its loop has a dent. Usually “t”, but in บัณฑิต it is “d”: ban-dìd, graduate.', see:1},
 {c:'ฒ', s:'t',  name:'toh pûu-tâo', say:'ทอ ผู้เฒ่า', of:'old man', tip:'A wide letter that starts like ต, with a dent in the top. It sounds just like ท: ผู้เฒ่า is pûu-tâo, old person.', see:1},
 {c:'ฏ', s:'dt', name:'dtoh bpà-dtàg', say:'ตอ ปฏัก', of:'goad', tip:'Like ฎ, but its foot has an extra kink. It sounds just like ต: ปฏิทิน is bpà-dtì-tin, calendar.', see:1},
 {c:'ฌ', s:'ch', name:'choh choe', say:'ชอ เฌอ', of:'tree', tip:'Easy to take for ณ. It sounds just like ช. You may see it at a temple: ฌาปนสถาน is chaa-bpà-ná-sà-tǎan, crematorium.', see:1},
];

const SPELLING = `Romanisation rules (follow exactly):
- unaspirated: g (ก), d (ด), dt (ต), b (บ), bp (ป), j (จ). Aspirated: k, t, p, ch, but always write phǒm, khun, khráb, khâ, khon.
- syllable-final stops are b, d, g: gàb, dtòhg, sùg, bàad, mâag.
- long vowels: aa, ee, uu, oh (both โ and long ออ), ae. ue for อึ/อือ, oe for เออ, ai, ao, aaw (kâaw), aai.
- ALWAYS mark tones on the vowel: à low, â falling, á high, ǎ rising, nothing for mid. Hyphens join syllables of one word; spaces separate words.
- examples: ข้าว kâaw, ที่ têe, ได้ dâai, ไหม mái, ผมไม่มี phǒm mâi mee, เท่าไหร่ tâo-rài, ใกล้ glâi, ขอ kǒh, ขอบคุณ kòhb-khun, เปิด bpòed, สี sěe.
- NEVER write ph, th or kh (except the words listed above), ɔ, ɛ, ə, ʉ, ii or oo, and never end a syllable in p, t or k.`;
