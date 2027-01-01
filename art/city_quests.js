// CONTENT ONLY. Bangkok places: people, conversations and orders. Words are generated from naa-dee-art/city_words.txt.
Object.assign(PEOPLE,{
 mana:{name:'Khun Maa-ná', role:'Station staff at the BTS kiosk', place:'bts',level:'formal'}, fon:{name:'Nóhng Fǒn', role:'Cashier at the supermarket', place:'super',level:'everyday'},
 nog:{name:'Pêe Nóg', role:'Hairdresser', place:'salon',level:'everyday'}, beem:{name:'Nóhng Beem', role:'Barista', place:'cafe',level:'everyday'}, ohi:{name:'Pêe Ôi', role:'Waitress at the restaurant', place:'food',level:'everyday'},
 naen:{name:'Khun Naen', role:'Manager at the condo office', place:'condo',level:'formal'}, chai:{name:'Lung Chai', role:'Taxi driver', place:'taxi',level:'everyday'}, mint:{name:'Nóhng Mín', role:'Assistant at the clothes shop', place:'mall',level:'everyday'}});
PLACES.unshift(
 {id:'bts', name:'BTS station', rom:'sà-tǎa-nee ród-fai-fáa', at:'at the BTS station'}, {id:'super', name:'Supermarket', rom:'suu-bpôe-maa-gèd', at:'at the supermarket'},
 {id:'salon', name:'Hair salon', rom:'ráan tam-phǒm', at:'at the hair salon'}, {id:'cafe', name:'Coffee shop', rom:'ráan gaa-fae', at:'at the coffee shop'},
 {id:'food', name:'Restaurant', rom:'ráan aa-hǎan', at:'at the restaurant'}, {id:'taxi', name:'Taxi stand', rom:'jùd-jòhd tág-sêe', at:'at the taxi stand'},
 {id:'mall', name:'Clothes shop', rom:'ráan sûea-pâa', at:'at the clothes shop'}, {id:'condo', name:'Condo lobby', rom:'kohn-doh', at:'in the condo lobby'});
const HOME_LINE=L('วันนี้อยากเรียนอะไร','wan-née yàag rian à-rai?','What do you want to learn today?');
TALKS.unshift(
 {id:'bts', who:'mana', title:'Getting across town', words:['bad','dtoemngoen','saai','taangohg','naen'], goal:'Top up your card and find out how to get to the river.',
  brief:'You are patient, precise station staff at a BTS Skytrain kiosk in Bangkok. Find out where the learner is going, whether they have a card or need a ticket, and how much they want to put on it. To reach the river pier they must change lines at Siam and take exit two at Saphan Taksin. Warn them that it is rush hour.',
  open:L('สวัสดีครับ จะไปสถานีไหนครับ','sà-wàd-dee khráb. jà bpai sà-tǎa-nee nǎi khráb?','Hello. Which station are you going to?')},
 {id:'super', who:'fon', title:'At the check-out', words:['jaai','ngoensod','tungpaa','baised','modaayu'], goal:'Pay for your shopping and sort out one problem with it.',
  brief:'You are a quick, friendly young supermarket cashier in Bangkok. You ask about bags, a member card and how the learner wants to pay. While scanning you notice that the milk is out of date and ask what they would like to do. The total is 385 baht. The QR scanner is a little slow today.',
  open:L('สวัสดีค่ะ รับถุงไหมคะ','sà-wàd-dee khâ. ráb tǔng mái khá?','Hello. Would you like a bag?')},
 {id:'salon', who:'nog', title:'A haircut, not a disaster', words:['dtadphom','lem','san','naamaa','grajog'], goal:'Explain the haircut you want, and stop it going too far.',
  brief:'You are a chatty, confident hairdresser in Bangkok who calls herself pêe. You love bold styles and keep suggesting something shorter, a fringe or a new colour. Ask how they want the sides, the back and the front, and whether they want it washed. You do listen when they say no clearly.',
  open:L('วันนี้อยากทำผมแบบไหนคะ','wan-née yàag tam phǒm bàeb nǎi khá?','How would you like your hair done today?')},
 {id:'cafe', who:'beem', title:'Your usual, or something new', words:['waannoi','namkaeng','glabbaan','bpan','rahad'], goal:'Order a drink exactly how you like it and get the wifi password.',
  brief:'You are a relaxed young barista in a small Bangkok coffee shop. Ask what the learner wants, hot, iced or blended, how sweet, and whether to drink in or take away. The oat milk has run out. You recommend the coconut cake. You only give the wifi password if asked; it is printed on the receipt.',
  open:L('รับอะไรดีครับ','ráb à-rai dee khráb?','What can I get you?')},
 {id:'food', who:'ohi', title:'Dinner for four', words:['sang','pae','dto','hoh','chegbin'], goal:'Get a table, order for a friend with an allergy, and ask for the bill.',
  brief:'You are a cheerful, busy waitress at an Isaan restaurant in Bangkok. Ask how many people and whether they booked. Recommend the papaya salad and the tom yam. Ask how spicy, and take any allergy seriously by suggesting something else. At the end offer to wrap up the leftovers and bring the bill.',
  open:L('สวัสดีค่ะ กี่ที่คะ','sà-wàd-dee khâ. gèe têe khá?','Hello. How many of you?')},
 {id:'taxi', who:'chai', title:'Are we there yet?', words:['roddtid','taangduan','liaw','faidaeng','johd'], goal:'Get home by the best route and tell the driver where to stop.',
  brief:'You are an easy-going Bangkok taxi driver who enjoys a chat and calls himself lung. Ask where they are going and whether to take the expressway, which costs 50 baht more. The traffic is heavy. As you get close you need directions: which soi, left or right, and where exactly to stop.',
  open:L('ไปไหนครับ ตอนนี้รถติดมากเลยนะ','bpai nǎi khráb? dtohn-née ród-dtìd mâag loei ná','Where to? The traffic is really bad right now.')},
 {id:'mall', who:'mint', title:'Something to wear', words:['lohng','kab','sai','hohnglohng','kuenkohng'], goal:'Find a shirt that fits, and check you can bring it back.',
  brief:'You are a stylish, honest young shop assistant in a Bangkok shopping centre. Ask what the outfit is for, the colour and the size. The first shirt they try is too tight and the bigger size comes only in another colour. There is a discount for buying two. Things can be returned within seven days with the receipt.',
  open:L('สนใจตัวไหนคะ ลองได้นะคะ','sǒn-jai dtua nǎi khá? lohng dâai ná khá','Is there one you like? You’re welcome to try it on.')},
 {id:'condo', who:'naen', title:'Trouble upstairs', words:['ae','laangae','siangdang','pasadu','kaafai'], goal:'Report two problems with your flat and collect your parcel.',
  brief:'You are the polite, organised manager of a condo building in Bangkok. The learner lives on the eighth floor. Find out what is wrong: the air con, noise, or the electricity bill. Ask since when, suggest a time for the technician, and remember that a parcel is waiting for them, for which you need their room number.',
  open:L('สวัสดีค่ะ มีอะไรให้ช่วยไหมคะ','sà-wàd-dee khâ. mee à-rai hâi chûay mái khá?','Hello. Is there anything I can help you with?')});
for(const r of `icecoffee|กาแฟเย็น|gaa-fae-yen|iced coffees|แก้ว|gâew
icetea|ชาเย็น|chaa-yen|Thai iced teas|แก้ว|gâew
cake|เค้ก|kég|slices of cake|ชิ้น|chín
juice|น้ำส้ม|nám-sôm|orange juices|แก้ว|gâew
sandwich|แซนด์วิช|saen-wíd|sandwiches|ชิ้น|chín
friedrice|ข้าวผัด|kâaw-pàd|plates of fried rice|จาน|jaan
papaya|ส้มตำ|sôm-dtam|papaya salads|จาน|jaan
tomyam|ต้มยำ|dtôm-yam|bowls of tom yam|ถ้วย|tûay
sticky|ข้าวเหนียว|kâaw-nǐaw|portions of sticky rice|ห่อ|hòh
beer|เบียร์|bia|bottles of beer|ขวด|kùad
bread|ขนมปัง|kà-nǒm-bpang|loaves of bread|แถว|tǎew
milk|นม|nom|bottles of milk|ขวด|kùad
tissue|ทิชชู่|tíd-chûu|packs of tissues|ห่อ|hòh
soap|สบู่|sà-bùu|bars of soap|ก้อน|gôhn
tooth|ยาสีฟัน|yaa-sěe-fan|tubes of toothpaste|หลอด|lòhd`.split('\n')){const [id,th,rom,en,cth,crom]=r.split('|');GOODS[id]={id,th,rom,en,cth,crom}}
Object.assign(SELLS,{beem:['icecoffee','icetea','cake','juice','sandwich'],ohi:['friedrice','papaya','tomyam','sticky','beer'],fon:['bread','milk','tissue','soap','tooth']});
// Second set of Bangkok places
Object.assign(PEOPLE,{aem:{name:'Khun Aem',role:'Pharmacist',place:'pharm',level:'everyday'},pim:{name:'Khun Pim',role:'Bank clerk',place:'bank',level:'formal',minds:1},gong:{name:'Pêe Gôhng',role:'Trainer at the gym',place:'gym',level:'everyday'},lek:{name:'Pêe Lég',role:'Massage therapist',place:'massage',level:'everyday'},wichai:{name:'Khun Wí-chai',role:'Immigration officer',place:'immig',level:'formal',minds:1}});
PLACES.splice(8,0,{id:'pharm',name:'Pharmacy',rom:'ráan kǎai-yaa',at:'at the pharmacy'},{id:'bank',name:'Bank',rom:'tá-naa-kaan',at:'at the bank'},{id:'gym',name:'Gym',rom:'fíd-nêd',at:'at the gym'},{id:'massage',name:'Massage shop',rom:'ráan nûad',at:'at the massage shop'},{id:'immig',name:'Immigration office',rom:'dtoh-moh',at:'at the immigration office'});
TALKS.splice(8,0,
 {id:'pharm',who:'aem',title:'Something for my stomach',words:['tohngsia','aicough','gluearae','langaahaan','pueen'],goal:'Explain what is wrong and find out how to take the medicine.',
  brief:'You are a kind, careful pharmacist in Bangkok. Find out what is wrong: an upset stomach, a cough or a rash, and since when. Always ask about allergies. Suggest rehydration salts and simple medicine in general terms, say whether it is taken before or after meals, and tell them to see a doctor if it does not get better. This is language practice, so never give real doses.',
  open:L('สวัสดีค่ะ เป็นอะไรมาคะ','sà-wàd-dee khâ. bpen à-rai maa khá?','Hello. What seems to be the matter?')},
 {id:'bank',who:'pim',title:'Opening an account',words:['banchee','baisamag','ohn','kaatamniam','badkiw'],goal:'Open an account and ask what it costs to send money home.',
  brief:'You are a polite, precise bank clerk in Bangkok. Ask whether the learner has a queue ticket, what they need today, and for their passport and work permit. They must fill in a form. Sending money abroad has a fee of 400 baht and takes two days. Never ask for real account numbers or passwords.',
  open:L('สวัสดีค่ะ วันนี้มาทำอะไรคะ','sà-wàd-dee khâ. wan-née maa tam à-rai khá?','Hello. What can we do for you today?')},
 {id:'gym',who:'gong',title:'First day at the gym',words:['ohggamlang','glaamneua','luuwing','dambel','yued'],goal:'Tell the trainer what you want to achieve and agree a plan.',
  brief:'You are a cheerful, slightly pushy trainer at a Bangkok gym. Find out how often the learner exercises, what they want to achieve and whether anything hurts. Make them stretch first. Half the treadmills are broken, so suggest something else. You would love to sell them ten personal sessions, but you accept a clear no.',
  open:L('สวัสดีครับ มาครั้งแรกหรือเปล่าครับ','sà-wàd-dee khráb. maa kráng râeg rǔe bplào khráb?','Hello. Is this your first time here?')},
 {id:'massage',who:'lek',title:'Not so hard!',words:['nuad','mueay','lai','bao','luugbprakob'],goal:'Choose a massage, say where you ache, and get the pressure right.',
  brief:'You are a warm, chatty therapist at a respectable traditional Thai massage shop in Bangkok, with very strong hands. Ask whether they want a foot, oil or Thai massage, for one hour or two, and where they ache. You start too hard, so they need to ask you to go more gently. Offer the herbal compress for 100 baht more.',
  open:L('เชิญค่ะ ปวดตรงไหนบ้างคะ','choen khâ. bpùad dtrong nǎi bâang khá?','Come in. Where does it hurt?')},
 {id:'immig',who:'wichai',title:'One more document',words:['dtohwiisaa','baianuyaad','samnao','sensign','teeyuu'],goal:'Get your visa extended without having to come back tomorrow.',
  brief:'You are a formal but fair officer at an immigration office in Bangkok. The learner wants to extend their visa. Go through the documents one at a time: passport, photos, work permit, copies of everything, address. One copy is missing and one page is not signed, but there is a copy shop downstairs. The office closes for lunch in half an hour. Never ask for real passport numbers or a real address; made-up ones are fine.',
  open:L('มาต่อวีซ่าหรือเปล่าครับ','maa dtòh-wee-sâa rǔe bplào khráb?','Are you here to extend your visa?')});
for(const r of `cough|ยาแก้ไอ|yaa-gâe-ai|bottles of cough medicine|ขวด|kùad
pain|ยาแก้ปวด|yaa-gâe-bpùad|strips of painkillers|แผง|pǎeng
plaster|พลาสเตอร์|pláad-dtôe|packs of plasters|กล่อง|glòhng
salts|เกลือแร่|gluea-râe|sachets of rehydration salts|ซอง|sohng
suncream|ครีมกันแดด|kreem-gan-dàed|tubes of sunscreen|หลอด|lòhd`.split('\n')){const [id,th,rom,en,cth,crom]=r.split('|');GOODS[id]={id,th,rom,en,cth,crom}}
SELLS.aem=['cough','pain','plaster','salts','suncream'];
PEOPLE.joi={name:'Pêe Joi',role:'Nurse at the hospital',place:'hospital',level:'everyday'};
PLACES.splice(9,0,{id:'hospital',name:'Hospital',rom:'rohng-pá-yaa-baan',at:'at the hospital'});
TALKS.splice(9,0,{id:'hospital',who:'joi',title:'A fall on the stairs',words:['nadmoh','bpragan','egsaray','baisangyaa','rohngpayaabaan'],goal:'Explain what happened, sort out your insurance and find out what comes next.',
 brief:'You are a calm, efficient nurse at the front desk of a big Bangkok hospital. The learner fell on the BTS stairs and their arm hurts. Ask what happened, whether they have an appointment, whether they have insurance, and about allergies. They will need an X-ray before seeing the doctor, and will leave with a prescription. Reassure them. This is language practice, so never give real medical advice.',
 open:L('สวัสดีค่ะ มีนัดหมอไว้หรือเปล่าคะ','sà-wàd-dee khâ. mee nád-mǒh wái rǔe bplào khá?','Hello. Do you have a doctor’s appointment?')});
// The clinic is listed with the Bangkok places, between the pharmacy and the hospital. The farm story still visits it.
PLACES.splice(PLACES.findIndex(p=>p.id==='hospital'),0,...PLACES.splice(PLACES.findIndex(p=>p.id==='clinic'),1));PEOPLE.ploi.role='Doctor at the clinic';
// Your own home. Nobody is here without a reason: each room says who has come round and why.
Object.assign(PEOPLE,{eg:{name:'Châang Èg',role:'Plumber, here to fix your bathroom',place:'hbath',level:'everyday'},bee:{name:'Bee',role:'Friend, cooking with you',place:'hkitchen',level:'friend',minds:1},dtay:{name:'Dtây',role:'Friend, visiting your new flat',place:'hliving',level:'friend',minds:1},jiab:{name:'Bpâa Jíab',role:'Neighbour, on the phone',place:'hbed',level:'friend'},dtim:{name:'Bpâa Dtǐm',role:'Cleaner, here for the laundry',place:'hlaundry',level:'everyday'},gohf:{name:'Nóhng Góhf',role:'Delivery rider, on the phone',place:'hdoor',level:'everyday'}});
PLACES.splice(PLACES.findIndex(p=>p.id==='farm'),0,{id:'hbath',name:'Bathroom',rom:'hôhng-náam',at:'in your bathroom',here:'Châang Èg, the plumber, is at the door'},{id:'hkitchen',name:'Your kitchen',rom:'hôhng-krua',at:'in your kitchen',here:'Bee is here to cook with you'},{id:'hliving',name:'Living room',rom:'hôhng-nâng-lên',at:'in your living room',here:'Dtây has come to see your flat'},{id:'hbed',name:'Bedroom',rom:'hôhng-nohn',at:'in your bedroom',here:'Bpâa Jíab, your neighbour, is on the phone'},{id:'hlaundry',name:'Laundry balcony',rom:'rá-biang',at:'on your laundry balcony',here:'Bpâa Dtǐm, the cleaner, is sorting your clothes'},{id:'hdoor',name:'Front door',rom:'nâa bprà-dtuu',at:'at your front door',here:'Nóhng Góhf, a delivery rider, is on the phone'});
const HOUSE=new Set(['hbath','hkitchen','hliving','hbed','hlaundry','hdoor']); // listed under "My home"
TALKS.push(
 {id:'hbath',who:'eg',title:'The plumber is here',words:['gohgnaam','yod','dtan','krueangnaamun','sia'],goal:'Explain two problems in your bathroom, then agree a price and a time.',
  brief:'You are a practical, good-humoured plumber in Bangkok. Khun Naen from the condo office sent you. You are standing at the bathroom door of the learner’s flat with your toolbox and cannot see the problem yet. Ask what is wrong, since when, and whether it happens all the time. A dripping tap is quick and costs 300 baht. A blocked drain costs 500. A broken water heater needs a new part, so you would have to come back, and you ask which day suits them. Tell them before you turn the water off.',
  open:L('สวัสดีครับ ห้องน้ำเป็นอะไรครับ','sà-wàd-dee khráb. hôhng-náam bpen à-rai khráb?','Hello. What’s wrong with the bathroom?')},
 {id:'hkitchen',who:'bee',title:'Cooking together',words:['dtuuyen','han','pad','chim','laangjaan'],goal:'Decide what to cook, share out the jobs, and settle who washes up.',
  brief:'You are Bee, the learner’s cheerful friend, who cooks well and is hungry. You are both standing in the learner’s kitchen in Bangkok. Ask what is in the fridge and decide together on something simple, such as stir-fried vegetables or fried eggs with rice. Ask where things are kept, and ask them to tell you what to do: cut, fry, add, taste. Something is slightly too salty. Speak casually, as friends do. At the end, settle who washes up.',
  open:L('หิวแล้ว วันนี้ทำอะไรกินดี','hǐu láew! wan-née tam à-rai gin dee?','I’m hungry! What shall we cook today?')},
 {id:'hliving',who:'dtay',title:'A friend comes round',words:['kaeg','nanglen','bpoed','padlom','sohfaa'],goal:'Make your friend feel at home, show them round, and decide what to do this evening.',
  brief:'You are Dtây, an easy-going friend who has brought fruit and is seeing the learner’s Bangkok flat for the first time. You are in the living room. You are curious: ask how long they have lived here, what the rent is like and whether the neighbours are noisy. You feel hot, so you hope they will offer a cold drink or turn something on. Suggest watching a film or going out to eat, and let them choose. Speak casually, as friends do.',
  open:L('ห้องสวยจัง อยู่นานหรือยัง','hôhng sǔay jang! yùu naan rǔe yang?','What a lovely flat! Have you lived here long?')},
 {id:'hbed',who:'jiab',title:'Ill in bed',words:['bpenkai','jebkoh','naammuuglai','nohnmailab','pagpohn'],goal:'Tell Auntie Jíab how you feel and since when, then accept or politely turn down what she offers.',
  brief:'You are Auntie Jíab, a kind, slightly bossy neighbour in her sixties who treats the learner like one of her own children. This is a phone call: the learner is ill in bed in their flat and you are in your kitchen down the hall, so you cannot see them. Ask what is wrong, since when, whether they slept and whether they have eaten. Offer things one at a time: rice soup, a lift to the clinic, an inhaler, coming round to clean. If they turn something down, fuss a little, then respect it. Agree what you will bring and when. This is language practice, so never give real medical advice.',
  open:L('เป็นยังไงบ้างลูก ไม่สบายเหรอ','bpen yang-ngai bâang lûug? mâi sà-baai rǒe?','How are you, dear? Not feeling well?')},
 {id:'hlaundry',who:'dtim',title:'Sorting the laundry',words:['sagpaa','riid','pab','bpuean','tungtaao'],goal:'Say what to wash, what to iron and what to leave alone, then say where the clean clothes go.',
  brief:'You are Auntie Dtǐm, a careful, cheerful cleaner who comes to the learner’s Bangkok flat once a week. You are both on the laundry balcony in front of a pile of clothes. Ask what to wash, whether the white things go in separately, what needs ironing and what must not go in the machine. You find a shirt with a stain and ask what it is. The washing powder has nearly run out. At the end, ask where to put the clean clothes.',
  open:L('สวัสดีค่ะ วันนี้ให้ซักอะไรบ้างคะ','sà-wàd-dee khâ. wan-née hâi ság à-rai bâang khá?','Hello. What would you like me to wash today?')},
 {id:'hdoor',who:'gohf',title:'The rider is lost',words:['dtueg','chan','laeghohng','c_wait','faag'],goal:'Tell the rider where you live, then agree where to meet, or where he can leave your dinner.',
  brief:'You are Góhf, a polite young delivery rider with the learner’s dinner, in a hurry but friendly. This is a phone call: the learner is inside their flat, and you are outside the condo and cannot find the way. You cannot see each other. There are two buildings, and the lift needs a key card. Ask which building, which floor and which room number, one at a time, and repeat back what you hear so they can correct you. Something goes wrong once: you are at the wrong building, or the lift will not move without a card. They can come down, ask you to wait, send you to security, or ask you to leave it somewhere. End by saying where you are waiting, or where you left the food.',
  open:L('ส่งอาหารครับ ถึงแล้วครับ อยู่ตึกไหนครับ','sòng aa-hǎan khráb. tǔeng láew khráb. yùu dtùeg nǎi khráb?','I’ve got your food. I’m here. Which building are you in?')});
