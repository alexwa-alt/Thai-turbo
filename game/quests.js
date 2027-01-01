// STORY CONTENT: people, places, conversations, orders and quests. No game code.
const PEOPLE = {
 noi:{name:'Bpâa Nói', role:'Auntie at the farm stall', place:'farm',level:'friend'}, daeng:{name:'Lung Daeng', role:'Uncle next door', place:'farm',level:'friend'},
 mai:{name:'Jéh Mài', role:'Shopkeeper at the market', place:'market',level:'friend',minds:1}, nit:{name:'Pêe Níd', role:'Cook at the noodle shop', place:'kitchen',level:'friend'},
 dtom:{name:'Châang Dtôhm', role:'Mechanic', place:'garage',level:'friend'}, ploi:{name:'Mǒh Ploi', role:'Village doctor', place:'clinic',level:'everyday'},
 saa:{name:'Yaai Sǎa', role:'Grandma who runs the temple fair', place:'temple',level:'friend'}};
const PLACES = [
 {id:'farm', name:'Farm', rom:'râi-naa'}, {id:'market', name:'Market', rom:'dtà-làad'}, {id:'kitchen', name:'Noodle shop', rom:'ráan gǔay-dtǐaw'},
 {id:'garage', name:'Garage', rom:'ùu sôhm-ród'}, {id:'clinic', name:'Clinic', rom:'klí-nìg'}, {id:'temple', name:'Temple', rom:'wád'}];
const L=(th,rom,en)=>({th,rom,en});
const TALKS = [
 {id:'mango', who:'noi', title:'Mangoes for Auntie', words:['sug','dib','dtagraa','chang','gee'], goal:'Sell Auntie three mangoes she will be happy with.',
  brief:'You run the farm stall and want exactly three ripe mangoes for sticky rice. You are warm, chatty and picky: you worry some are unripe, ask how many days until the others ripen, ask what to carry them in, and ask for them to be weighed. The learner is the farmer selling to you.',
  open:L('อ้าว มาพอดีเลย มีมะม่วงสุกไหม','âaw, maa poh-dee loei. mee má-mûang sùg mái?','Oh, perfect timing! Do you have any ripe mangoes?')},
 {id:'bpui', who:'noi', title:'Haggle over fertiliser', words:['bpui','paeng','lod','kum','maled'], goal:'Get a better price, or something extra thrown in.',
  brief:'You are selling fertiliser at 300 baht a bag. You start firm and playful. You drop the price only when the learner gives a decent reason or a clever offer, and never below 220 baht. You may offer free seeds instead. The learner is the farmer buying from you.',
  open:L('ถุงละสามร้อยบาท เอากี่ถุง','tǔng lá sǎam rói bàad. ao gèe tǔng?','It’s 300 baht a bag. How many bags would you like?')},
 {id:'kwaai', who:'daeng', title:'The buffalo and the fence', words:['kwaai','rua','sohm','siadaai','naamjai','c_pang'], goal:'Agree what Uncle will do about the damage.',
  brief:'Your buffalo broke the learner’s fence and ate all their vegetables. You are embarrassed and a little defensive: you say the fence was already old. You can offer to repair the fence, give eggs, or lend the buffalo for ploughing. You want to stay on good terms.',
  open:L('ขอโทษนะ ควายลุงกินผักคุณหมดเลย','kǒh-tôhd ná. kwaai lung gin pàg khun mòd loei','I’m sorry. My buffalo ate all your vegetables.')},
 {id:'shop', who:'mai', title:'Shopping for the soup', words:['prig','manaao','gam','taem','mao'], goal:'Buy chillies, limes and coriander for the noodle shop, and get something thrown in for free.',
  brief:'You are a brisk, funny Thai-Chinese stallholder who calls herself jéh. You sell chillies, limes, garlic, shallots, coriander and dried shrimp. Ask how much or how many of each. You give a freebie only if the learner buys a lot or charms you.',
  open:L('เอาอะไรดี วันนี้พริกสวยนะ','ao à-rai dee? wan-née príg sǔay ná','What would you like? The chillies are lovely today.')},
 {id:'soup', who:'nit', title:'Something is wrong with the soup', words:['c_salty','nambplaa','c_putin','c_poh','burnt','c_aroi'], goal:'Work out what is wrong with the broth and how to fix it.',
  brief:'You are a perfectionist cook in a small noodle shop, calling yourself pêe. The broth is too rich, the garlic got burnt, and it lacks fish sauce, but you have been tasting all day and cannot tell. Ask what the learner tastes and what they would do, then try their suggestion and react.',
  open:L('ชิมหน่อย ขาดอะไรไหม','chim nòi. kàad à-rai mái?','Try some. Is anything missing?')},
 {id:'truck', who:'dtom', title:'The truck that won’t start', words:['sia','dab','leak','baed','c_change','alai'], goal:'Explain what is wrong with the pickup and agree a price and a time.',
  brief:'You are a calm, dry-humoured mechanic. The noodle shop’s pickup cut out on the road; there is oil under it, one tyre is flat and the battery is weak. Ask what happened, what they saw under the truck, and about the tyres. Then say a part must be ordered and settle price (about 1,500 baht) and day.',
  open:L('รถเริ่มเสียตั้งแต่เมื่อไหร่','ród rôem sǐa dtâng-dtàe mûea-rài?','When did the truck start playing up?')},
 {id:'back', who:'ploi', title:'Explain Uncle’s bad back', words:['aagaan','kled','buam','wianhua','pagpohn'], goal:'Tell the doctor what happened to Uncle Daeng and find out what he must do.',
  brief:'You are a kind, efficient village doctor. Uncle Daeng strained his back lifting fence posts and is too sore to talk, so the learner explains for him. Ask what he was doing, where it hurts, whether anything is swollen, and whether he feels dizzy. Then give clear instructions: rest for three days, pills after meals, no lifting.',
  open:L('ลุงแดงเป็นอะไรมาคะ','lung daeng bpen à-rai maa khá?','What’s the matter with Uncle Daeng?')},
 {id:'plan', who:'saa', title:'Plan the temple fair', words:['kwaen','kohmfai','waytee','glohng','kabuan'], goal:'Decide with Grandma where things go and what happens first.',
  brief:'You are a lively grandmother organising the temple fair and you call the learner lûug. You need to decide where to hang the lanterns, where the stage goes, and whether the drums or the procession come first. You have opinions but can be persuaded by a good reason.',
  open:L('แขวนโคมไฟตรงไหนดีลูก','kwǎen kohm-fai dtrong nǎi dee lûug?','Where shall we hang the lanterns, dear?')},
 {id:'storm', who:'daeng', title:'Before the storm', words:['paayu','tuam','gebgiaw','siadaai','yuem'], goal:'Agree a plan to protect both farms tonight.',
  brief:'A storm is coming tonight. You worry the fields will flood before the rice is harvested. You have rope, sandbags and one torch, but your back is still sore. Discuss what to do first, what to borrow and what to do if the water rises.',
  open:L('ลมแรงมากเลย ทำยังไงดี','lom raeng mâag loei. tam yang-ngai dee?','The wind is really strong. What shall we do?')},
 {id:'fair', who:'saa', title:'The night of the fair', words:['naamjai','tambun','borijaag','kwaai','paayu'], goal:'Tell Grandma the story of everything that happened before the fair.',
  brief:'It is the night of the fair and everything looks beautiful. You want to hear the story of how the learner helped: the buffalo, the soup, the truck, Uncle’s back and the storm. Ask follow-up questions, react with surprise and pride, and ask who was kindest.',
  open:L('เล่าให้ยายฟังหน่อยสิลูก','lâo hâi yaai fang nòi sì lûug','Tell Grandma all about it, dear.')},
];
// Things villagers order: id | Thai | romanised | English | counting word | romanised
const GOODS = Object.fromEntries(`
kai|ไข่|kài|eggs|ฟอง|fohng
mamuang|มะม่วง|má-mûang|mangoes|ลูก|lûug
dtaengmoh|แตงโม|dtaeng-moh|watermelons|ลูก|lûug
gluay|กล้วย|glûay|bunches of bananas|หวี|wěe
bplaa|ปลา|bplaa|fish|ตัว|dtua
prig|พริก|príg|chillies|เม็ด|méd
manaao|มะนาว|má-naao|limes|ลูก|lûug
gratiam|กระเทียม|grà-tiam|heads of garlic|หัว|hǔa
gunghaeng|กุ้งแห้ง|gûng-hâeng|bags of dried shrimp|ถุง|tǔng
pagchee|ผักชี|pàg-chee|bunches of coriander|กำ|gam
noodles|ก๋วยเตี๋ยว|gǔay-dtǐaw|bowls of noodles|ชาม|chaam
naam|น้ำ|náam|bottles of water|ขวด|kùad
gaafae|กาแฟ|gaa-fae|cups of coffee|แก้ว|gâew
kaaw|ข้าว|kâaw|plates of rice|จาน|jaan
yaang|ยาง|yaang|tyres|เส้น|sên
baed|แบต|bàed|batteries|ลูก|lûug
bprajae|ประแจ|bprà-jae|spanners|ตัว|dtua
alai|อะไหล่|à-lài|spare parts|ชิ้น|chín
pill|ยา|yaa|pills|เม็ด|méd
bandage|ผ้าพันแผล|pâa-pan-plǎe|rolls of bandage|ม้วน|múan
naagaag|หน้ากาก|nâa-gàag|masks|ชิ้น|chín
bparohd|ปรอท|bpà-ròhd|thermometers|อัน|an
tian|เทียน|tian|candles|เล่ม|lêm
tuub|ธูป|tûub|sticks of incense|ดอก|dòhg
puang|พวงมาลัย|puang-maa-lai|garlands|พวง|puang
kohmfai|โคมไฟ|kohm-fai|lanterns|ใบ|bai
tong|ธง|tong|flags|ผืน|pǔen
cheuag|เชือก|chûeag|ropes|เส้น|sên
saai|กระสอบทราย|grà-sòhb-saai|sandbags|ลูก|lûug
faichaai|ไฟฉาย|fai-chǎai|torches|กระบอก|grà-bòhg
rom|ร่ม|rôm|umbrellas|คัน|kan`.trim().split('\n').map(r=>{const [id,th,rom,en,cth,crom]=r.split('|');return [id,{id,th,rom,en,cth,crom}]}));
const SELLS = {noi:['kai','mamuang','dtaengmoh','gluay','bplaa'],mai:['prig','manaao','gratiam','gunghaeng','pagchee'],nit:['noodles','naam','gaafae','kaaw','kai'],dtom:['yaang','baed','bprajae','alai','naam'],ploi:['pill','bandage','naagaag','bparohd','naam'],saa:['tian','tuub','puang','kohmfai','tong'],daeng:['cheuag','saai','faichaai','rom','naam']};
const NUM=[['หนึ่ง','nùeng'],['สอง','sǒng'],['สาม','sǎam'],['สี่','sèe'],['ห้า','hâa'],['หก','hòg'],['เจ็ด','jèd'],['แปด','bpàed'],['เก้า','gâo']];
// Steps: loop part of a lesson (data/new-lessons-village.js) | meet n words of a place | hunt n things in a scene | talk | order (level 1-3, n of them) | letter n symbols | water n reviews
const QUESTS = [
 {id:'fence', who:'daeng', title:'Mend the fence', coins:40, story:'You’ve just taken over Naa Dee farm, and the village temple fair is coming. First problem: a buffalo has been in your vegetables.',
  intro:L('ขอโทษนะ ควายของลุงเข้าไปในสวนของคุณ มาดูด้วยกันหน่อย','kǒh-tôhd ná. kwaai kǒhng lung kâo bpai nai sǔan kǒhng khun. maa duu dûay-gan nòi','I’m sorry, my buffalo got into your garden. Come and take a look with me.'),
  steps:[{t:'hunt',place:'farm',n:4},{t:'loop',id:'kwaai',part:'words',place:'farm'},{t:'loop',id:'kwaai',part:'join',place:'farm'},{t:'talk',id:'kwaai'},{t:'loop',id:'kwaai',part:'twist',place:'farm'},{t:'letter',n:1}],
  outro:L('ขอบคุณมากนะ รั้วใหม่แข็งแรงกว่าเดิมเยอะเลย','kòhb-khun mâag ná. rúa mài kǎeng-raeng gwàa doem yóe loei','Thank you so much. The new fence is far stronger than the old one.')},
 {id:'sale', who:'noi', title:'Your first sale', coins:50, story:'Auntie Nói is cooking for the fair. Sell her what she needs and she’ll introduce you at the market.',
  intro:L('อีกไม่นานจะมีงานวัดแล้วนะ ป้าต้องเตรียมของเยอะเลย ช่วยป้าหน่อยได้ไหม','ìig mâi naan jà mee ngaan-wád láew ná. bpâa dtông dtriam kǒhng yóe loei. chûay bpâa nòi dâai mái?','The temple fair is coming soon. Auntie has so much to get ready. Can you help me?'),
  steps:[{t:'loop',id:'mango',part:'words',place:'farm'},{t:'loop',id:'mango',part:'join',place:'farm'},{t:'talk',id:'mango'},{t:'loop',id:'mango',part:'twist',place:'farm'},{t:'order',who:'noi',lv:1,n:3}],
  outro:L('เก่งมาก พรุ่งนี้ไปหาเจ๊ใหม่ที่ตลาดนะ บอกว่าป้าน้อยส่งมา','gèng mâag. prûng-née bpai hǎa jéh mài têe dtà-làad ná. bòhg wâa bpâa nói sòng maa','Well done. Tomorrow, go and see Jéh Mài at the market. Tell her Auntie Nói sent you.')},
 {id:'market', who:'mai', title:'Market morning', coins:60, story:'Jéh Mài is run off her feet. Learn her stall, then buy what the noodle shop needs.',
  intro:L('อ๋อ คนที่ป้าน้อยส่งมาใช่ไหม วันนี้ยุ่งมาก มาช่วยเจ๊หน่อย','ǒh, khon têe bpâa nói sòng maa châi mái? wan-née yûng mâag. maa chûay jéh nòi','Ah, you’re the one Auntie Nói sent? It’s so busy today. Come and help me.'),
  steps:[{t:'loop',id:'shop',part:'words',place:'market'},{t:'loop',id:'shop',part:'join',place:'market'},{t:'talk',id:'shop'},{t:'loop',id:'shop',part:'twist',place:'market'},{t:'hunt',place:'market',n:5},{t:'letter',n:1}],
  outro:L('ของครบแล้ว เอาไปส่งที่ร้านพี่นิดนะ','kǒhng krób láew. ao bpai sòng têe ráan pêe níd ná','That’s everything. Take it over to Pêe Níd’s shop.')},
 {id:'soup', who:'nit', title:'Save the soup', coins:60, story:'Pêe Níd is making noodles for the whole fair, but today’s broth tastes wrong.',
  intro:L('มาพอดีเลย น้ำซุปวันนี้รสชาติแปลกๆ มาช่วยชิมหน่อย','maa poh-dee loei. nám-súb wan-née ród-châad bplàeg-bplàeg. maa chûay chim nòi','Perfect timing. The broth tastes odd today. Come and try it.'),
  steps:[{t:'loop',id:'soup',part:'words',place:'kitchen'},{t:'loop',id:'soup',part:'join',place:'kitchen'},{t:'talk',id:'soup'},{t:'loop',id:'soup',part:'twist',place:'kitchen'},{t:'hunt',place:'kitchen',n:5},{t:'order',who:'nit',lv:2,n:3}],
  outro:L('อร่อยแล้ว แต่รถส่งของเสียอีกแล้ว ไปหาช่างต้อมให้หน่อยได้ไหม','à-ròi láew. dtàe ród sòng kǒhng sǐa ìig láew. bpai hǎa châang dtôhm hâi nòi dâai mái?','It’s delicious now. But the delivery truck has broken down again. Could you go and see Châang Dtôhm for me?')},
 {id:'truck', who:'dtom', title:'The truck won’t start', coins:70, story:'No truck means no noodles at the fair. Describe the problem to the mechanic.',
  intro:L('รถเป็นอะไรครับ เล่าให้ช่างฟังหน่อย','ród bpen à-rai khráb? lâo hâi châang fang nòi','What’s wrong with the truck? Tell me about it.'),
  steps:[{t:'loop',id:'truck',part:'words',place:'garage'},{t:'loop',id:'truck',part:'join',place:'garage'},{t:'talk',id:'truck'},{t:'loop',id:'truck',part:'twist',place:'garage'},{t:'hunt',place:'garage',n:5},{t:'letter',n:1}],
  outro:L('ซ่อมเสร็จแล้วครับ ลุงแดงโทรมา บอกว่าปวดหลังมาก พาไปหาหมอหน่อยนะ','sôhm sèd láew khráb. lung daeng toh maa, bòhg wâa bpùad lǎng mâag. paa bpai hǎa mǒh nòi ná','All fixed. Uncle Daeng rang to say his back is really hurting. Take him to the doctor, would you?')},
 {id:'back', who:'ploi', title:'Uncle’s bad back', coins:70, story:'Uncle Daeng hurt himself mending your fence. He needs you to do the talking.',
  intro:L('ลุงแดงพูดไม่ค่อยไหว คุณช่วยเล่าแทนได้ไหมคะ','lung daeng pûud mâi kôi wǎi. khun chûay lâo taen dâai mái khá?','Uncle Daeng can hardly speak. Could you explain for him?'),
  steps:[{t:'loop',id:'back',part:'words',place:'clinic'},{t:'loop',id:'back',part:'join',place:'clinic'},{t:'talk',id:'back'},{t:'loop',id:'back',part:'twist',place:'clinic'},{t:'hunt',place:'clinic',n:5},{t:'order',who:'ploi',lv:2,n:3}],
  outro:L('พักสองสามวันก็หายค่ะ ยายสารออยู่ที่วัดนะคะ','pág sǒng sǎam wan gôh hǎai khâ. yaai sǎa roh yùu têe wád ná khá','A few days’ rest and he’ll be fine. Yaai Sǎa is waiting for you at the temple.')},
 {id:'plan', who:'saa', title:'Get the fair ready', coins:80, story:'The fair is nearly here and nothing has been hung up yet.',
  intro:L('งานวัดปีนี้ต้องสวยกว่าปีที่แล้ว มาช่วยยายจัดหน่อยนะลูก','ngaan-wád bpee née dtông sǔay gwàa bpee têe láew. maa chûay yaai jàd nòi ná lûug','This year’s fair has to be prettier than last year’s. Come and help Grandma set it up, dear.'),
  steps:[{t:'loop',id:'plan',part:'words',place:'temple'},{t:'loop',id:'plan',part:'join',place:'temple'},{t:'talk',id:'plan'},{t:'loop',id:'plan',part:'twist',place:'temple'},{t:'hunt',place:'temple',n:5},{t:'letter',n:1}],
  outro:L('ดีมาก แต่ยายได้ยินว่าคืนนี้พายุจะเข้า รีบกลับไปดูไร่นานะ','dee mâag. dtàe yaai dâai-yin wâa kuen-née paa-yú jà kâo. rêeb glàb bpai duu râi-naa ná','Very good. But I hear a storm is coming tonight. Hurry home and see to your fields.')},
 {id:'storm', who:'daeng', title:'Before the storm', coins:90, story:'Dark clouds are rolling in. Protect both farms before nightfall.',
  intro:L('ฟ้ามืดแล้ว พายุกำลังมา เราต้องทำอะไรก่อนดี','fáa mûed láew. paa-yú gam-lang maa. rao dtông tam à-rai gòhn dee?','The sky’s gone dark. The storm is coming. What should we do first?'),
  steps:[{t:'loop',id:'storm',part:'words',place:'farm'},{t:'loop',id:'storm',part:'join',place:'farm'},{t:'talk',id:'storm'},{t:'loop',id:'storm',part:'twist',place:'farm'},{t:'order',who:'daeng',lv:3,n:3},{t:'water',n:8}],
  outro:L('โชคดีนะ น้ำไม่ท่วม ไปงานวัดกันเถอะ','chôhg-dee ná. náam mâi tûam. bpai ngaan-wád gan tòe','We were lucky, it didn’t flood. Let’s go to the fair!')},
 {id:'fair', who:'saa', title:'The night of the fair', coins:150, story:'The lanterns are lit. One last push, then tell Grandma the whole story.',
  intro:L('มาแล้วเหรอลูก เหลืออีกนิดเดียวก็เสร็จแล้ว','maa láew rǒe lûug? lǔea ìig níd-diaw gôh sèd láew','You’re here, dear! There’s just a little left to do.'),
  steps:[{t:'order',who:'saa',lv:3,n:3},{t:'loop',id:'fair',part:'words',place:'temple'},{t:'loop',id:'fair',part:'join',place:'temple'},{t:'talk',id:'fair'},{t:'loop',id:'fair',part:'twist',place:'temple'}],
  outro:L('ปีนี้งานสวยที่สุดเลย ขอบใจทุกคนที่มีน้ำใจนะ','bpee née ngaan sǔay têe-sùd loei. kòhb-jai túg khon têe mee náam-jai ná','This year’s fair is the most beautiful yet. Thank you all for your kindness.')},
];
