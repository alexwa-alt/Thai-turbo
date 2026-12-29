// CONTENT ONLY. How sentences work: one short sentence with a gap, that you can say a lot with. They are listed in this order: move a block to change it.
// lv: the speaking level it suits. The game offers the ones for your level first, after a chat that used one. th, rom: the pattern, with … for the gap. what: what it does. rule: how to use it, in one line. ex: three lines that use it. key: the part that is the same in each.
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
{id:'yuunai',lv:1,th:'…อยู่ไหน',rom:'… yùu nǎi',key:'yùu nǎi',what:'It asks where something is',rule:'Name the thing, then say yùu nǎi to ask where it is.',ex:[L('ตลาดอยู่ไหน','dtà-làad yùu nǎi','Where is the market?'),L('รีโมทอยู่ไหน','ree-môhd yùu nǎi','Where’s the remote?'),L('ห้องน้ำผู้ชายอยู่ไหน','hôhng-náam pûu-chaai yùu nǎi','Where’s the gents’?')],swap:`
ห้องน้ำ|hôhng-náam|Where’s the toilet?
ลิฟต์|líb|Where’s the lift?
ทางออก|taang-òhg|Where’s the exit?
กุญแจ|gun-jae|Where’s the key?
ห้องลอง|hôhng-lohng|Where’s the fitting room?
สถานี|sà-tǎa-nee|Where’s the station?
รถเข็น|ród-kěn|Where’s the trolley?
แมว|maew|Where’s the cat?`},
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
{id:'ja',lv:2,th:'ผมจะ…',rom:'phǒm jà …',key:'jà',what:'It says what is going to happen',rule:'Put jà in front of the action to say you’re going to do it.',ex:[L('ผมจะมาช่วยลุง','phǒm jà maa chûay lung','I’ll come and help you, Uncle.'),L('จะไปสถานีสยาม','jà bpai sà-tǎa-nee sà-yǎam','I’m going to Siam station.'),L('คืนนี้พายุจะเข้า','kuen née paa-yú jà kâo','A storm is coming in tonight.')],swap:`
ไปตลาด|bpai dtà-làad|I’m going to go to the market.
กลับบ้าน|glàb bâan|I’m going to go home.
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
แผ่น|pàen|Two sheets, please.`}];
