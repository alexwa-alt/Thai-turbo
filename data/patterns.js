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
// Comes back after the quest Lost Property, so its words are ones that quest or English already gave
{id:'kohng',lv:1,th:'…ของผมครับ',rom:'… kǒhng phǒm khráb',key:'kǒhng',what:'It says whose something is',rule:'Name the thing, then say kǒhng and the person it belongs to.',ex:[L('กระเป๋าของผมครับ','grà-bpǎo kǒhng phǒm khráb','It’s my bag.'),L('กีตาร์ของเพื่อนครับ','gee-dtâa kǒhng pûean khráb','It’s my friend’s guitar.'),L('รีโมทของใครครับ','ree-môhd kǒhng krai khráb','Whose remote is it?')],swap:`
กีตาร์|gee-dtâa|It’s my guitar.
รีโมท|ree-môhd|It’s my remote.
กาแฟ|gaa-fae|It’s my coffee.
พิซซ่า|píd-sâa|It’s my pizza.
เค้ก|kég|It’s my cake.
โซฟา|soh-faa|It’s my sofa.
กระเป๋าสีดำ|grà-bpǎo sěe dam|It’s my black bag.
แก้ว|gâew|It’s my glass.`},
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
{id:'yaag',lv:2,th:'ผมอยาก…',rom:'phǒm yàag …',key:'yàag',what:'It says what you want to do',rule:'Say yàag, then the action. For something you’d like to have, say yàag dâai and then the thing.',ex:[L('ผมอยากกินพิซซ่า','phǒm yàag gin píd-sâa','I want to eat pizza.'),L('ผมอยากได้กีตาร์','phǒm yàag dâai gee-dtâa','I want a guitar.'),L('ผมไม่อยากไป','phǒm mâi yàag bpai','I don’t want to go.')],swap:`
นอน|nohn|I want to sleep.
กลับบ้าน|glàb bâan|I want to go home.
กินเค้ก|gin kég|I want to eat cake.
ไปคาเฟ่|bpai kaa-fây|I want to go to a café.
ดูทีวี|duu tee-wee|I want to watch TV.
พักผ่อน|pág-pòhn|I want to rest.
ได้โซฟา|dâai soh-faa|I want a sofa.
ได้กาแฟ|dâai gaa-fae|I want some coffee.`},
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
{id:'baang',lv:3,th:'…อะไรบ้าง',rom:'… à-rai bâang',key:'à-rai bâang',what:'It asks for the whole list, not just one thing',rule:'Ask the question, then add bâang to show you expect more than one answer.',ex:[L('กินอะไรบ้าง','gin à-rai bâang','What did you eat?'),L('ใครไปบ้าง','krai bpai bâang','Who’s going?'),L('เป็นยังไงบ้าง','bpen yang-ngai bâang','How are things?')],swap:`
ซื้อ|súe|What are you buying, altogether?
สั่ง|sàng|What did you order, altogether?
ทำ|tam|What are all the things you do?
ชอบกิน|chôhb gin|What sort of things do you like to eat?
อยากได้|yàag dâai|What are all the things you’d like?
ต้องใช้|dtông chái|What are all the things I need?
มี|mee|What have you got?
เอา|ao|What would you like, altogether?`},
{id:'gwaa',lv:3,th:'อันนี้…กว่า',rom:'an-née … gwàa',key:'gwàa',what:'It compares two things',rule:'Say what it’s like, then gwàa to say “more”.',ex:[L('ร้านนี้ถูกกว่า','ráan née tùug gwàa','This shop is cheaper.'),L('วิวจากข้างบนสวยกว่า','wiw jàag kâang-bon sǔay gwàa','The view is better from up there.'),L('ห้องเล็กอุ่นกว่า','hôhng lég ùn gwàa','The small room is warmer.')],swap:`
แพง|paeng|This one’s more expensive.
ถูก|tùug|This one’s cheaper.
ใหญ่|yài|This one’s bigger.
เล็ก|lég|This one’s smaller.
หวาน|wǎan|This one’s sweeter.
เผ็ด|pèd|This one’s spicier.
หนัก|nàg|This one’s heavier.
เบา|bao|This one’s lighter.`},
{id:'same',lv:3,th:'…เหมือนกันไหม',rom:'… mǔean-gan mái',key:'mǔean-gan',what:'It asks if two things are the same',rule:'Name what you’re comparing, then say mǔean-gan. For the same amount or the same price, say tâo-gan instead.',ex:[L('กาแฟเหมือนกันไหม','gaa-fae mǔean-gan mái','Are the coffees the same?'),L('ไม่เหมือนกัน','mâi mǔean-gan','They aren’t the same.'),L('ราคาเท่ากัน','raa-kaa tâo-gan','They’re the same price.')],swap:`
เค้ก|kég|Are the cakes the same?
โซฟา|soh-faa|Are the sofas the same?
กระเป๋า|grà-bpǎo|Are the bags the same?
สี|sěe|Are the colours the same?
ห้อง|hôhng|Are the rooms the same?
เมนู|may-nuu|Are the menus the same?
สองอันนี้|sǒng an née|Are these two the same?
ตั๋ว|dtǔa|Are the tickets the same?`},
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
คนเยอะ|khon yóe|Where’s the shop that’s always busy?`},
{id:'ruujak',lv:2,th:'รู้จัก…ไหม',rom:'rúu-jàg … mái',key:'rúu-jàg mái',what:'It asks if somebody knows a person or a place',rule:'Say rúu-jàg, then who or what, then mái. For a fact it’s rúu, and for a skill it’s the action, then bpen.',ex:[L('รู้จักพี่เล็กไหม','rúu-jàg pêe Lég mái?','Do you know Lek?'),L('รู้จักร้านนี้ไหม','rúu-jàg ráan née mái?','Do you know this shop?'),L('รู้จักเขาไหม','rúu-jàg káo mái?','Do you know them?')],swap:`ครูแดง|kruu Daeng|Do you know Teacher Daeng?
หมอคนนี้|mǒh khon née|Do you know this doctor?
ร้านกาแฟนี้|ráan gaa-fae née|Do you know this café?
ตลาดนั้น|dtà-làad nán|Do you know that market?
วัดนี้|wád née|Do you know this temple?
เพลงนี้|playng née|Do you know this song?
ผู้หญิงคนนั้น|pûu-yǐng khon nán|Do you know that woman?
โรงแรมนี้|rohng-raem née|Do you know this hotel?`},
];
