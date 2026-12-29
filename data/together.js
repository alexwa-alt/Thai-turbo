// CONTENT ONLY. "Words that go together": which verb goes with which thing, strings of verbs, and láew when it isn't about the past.
// MORE.together: one row per English verb. id, en (the English), share (what decides the verb), first:1 when the thing comes before the verb
//   v: verb|Thai|what it is for (finishes "… is for", or stands alone)
//   p: id|verb|thing in Thai|thing romanised|thing in English|the whole phrase in English|wrong verbs
//     Only verbs that are really wrong for that English phrase are listed as wrong. One that a Thai speaker might accept is left out altogether and noted in "left out" below.
//     ~ before a wrong verb: a real Thai phrase with another meaning, or nearly one. It is only offered when the English phrase is on screen, never under "which of these goes with…?"
//   use: pair|Thai|romanised|English    whole lines. The verb must stand in the line as a word of its own
// Left out as wrong answers because people do say them: ล้างผม (rinsing out dye), เล่น with any game or instrument, ใส่น้ำหอม, เปิดกล่อง, เปิดร่ม, หั่นหมู, ถือกระเป๋า when no strap is mentioned,
//   ถือพาสปอร์ต, แบกเป้, จับบอล, ติดหวัด, จับรถ, ทำนัด, ทำเตียง, จัดเตียง, ขอราคา, พลาดรถไฟ, ขาดโอกาส, จอเสีย, ตัดผัก (picking them), เล็มหนวด.
{const cut=t=>t.trim().split('\n').map(r=>r.split('|'));
MORE.together=[
{id:'wash',en:'wash',share:'It depends on what gets washed. láang is for hard things and skin, ság is for cloth, and sà is only for hair.',
 v:`
láang|ล้าง|is for dishes, hands, fruit and cars.
ság|ซัก|is for clothes and other cloth.
sà|สระ|is only for hair.
chéd|เช็ด|is for wiping something dry or clean with a cloth.`,
 p:`
jaan|láang|จาน|jaan|dishes|wash the dishes|ság sà
mue|láang|มือ|mue|hands|wash your hands|ság sà
rod|láang|รถ|ród|a car|wash the car|ság sà
paa|ság|ผ้า|pâa|clothes|wash the clothes|láang sà
sheet|ság|ผ้าปูที่นอน|pâa-bpuu-têe-nohn|bedsheets|wash the bedsheets|láang sà
hair|sà|ผม|phǒm|hair|wash your hair|ság ~chéd`,
 use:`
jaan|เดี๋ยวล้างจานให้ครับ|dǐaw láang jaan hâi khráb|I’ll wash the dishes for you.
mue|ล้างมือก่อนกินข้าวนะ|láang mue gòhn gin kâaw ná|Wash your hands before you eat, okay?
sheet|วันนี้ต้องซักผ้าปูที่นอนครับ|wan-née dtông ság pâa-bpuu-têe-nohn khráb|I need to wash the bedsheets today.`},
{id:'puton',en:'put on',share:'It depends on how it goes on. You wear a shirt, spread a cream, spray a scent and stick a plaster.',
 v:`
sài|ใส่|is for clothes, shoes, hats and glasses.
taa|ทา|is for creams and paint, spread over a surface.
chèed|ฉีด|is for sprays and injections.
hòm|ห่ม|is for a blanket over your body.
dtìd|ติด|is for things that stick on.
dtàeng|แต่ง|is for making something look good. With nâa, face, it means doing your make-up.`,
 p:`
shirt|sài|เสื้อ|sûea|a shirt|put on a shirt|taa ~chèed ~hòm
cream|taa|ครีมกันแดด|kreem-gan-dàed|sunscreen|put on sunscreen|hòm dtìd dtàeng
scent|chèed|น้ำหอม|nám-hǒhm|perfume|put on perfume|hòm dtìd dtàeng
blanket|hòm|ผ้า|pâa|a blanket|put a blanket over yourself|~taa ~chèed ~dtìd
plaster|dtìd|พลาสเตอร์|pláad-dtôe|a plaster|put on a plaster|taa hòm chèed
face|dtàeng|หน้า|nâa|make-up (literally “face”)|put on make-up|hòm ~chèed ~dtìd`,
 use:`
cream|ทาครีมกันแดดก่อนออกไปนะ|taa kreem-gan-dàed gòhn òhg bpai ná|Put some sunscreen on before you go out.
blanket|หนาวก็ห่มผ้านะ|nǎao gôh hòm pâa ná|If you’re cold, put a blanket over you.`},
{id:'open',en:'open and turn on',share:'bpòed opens doors and also turns on lights. Eyes, mouths, umbrellas and wrapping each have a verb of their own.',
 v:`
bpòed|เปิด|is for doors, shops, lights, taps and anything with a switch.
âa|อ้า|is for opening your mouth wide.
luem|ลืม|is for opening your eyes. In other lines it means “forget”.
gaang|กาง|is for spreading something out, such as an umbrella or a tent.
gàe|แกะ|is for peeling off a wrapper or tape.`,
 p:`
light|bpòed|ไฟ|fai|a light|turn on the light|gaang âa luem
door|bpòed|ประตู|bprà-dtuu|a door|open the door|gaang luem gàe
mouth|âa|ปาก|bpàag|your mouth|open your mouth|gaang luem ~gàe
eyes|luem|ตา|dtaa|your eyes|open your eyes|âa gàe
brolly|gaang|ร่ม|rôm|an umbrella|put up an umbrella|âa luem ~gàe
parcel|gàe|พัสดุ|pád-sà-dù|a parcel|open a parcel|âa luem gaang`,
 use:`
light|เปิดไฟให้หน่อยครับ|bpòed fai hâi nòi khráb|Could you turn the light on for me?
brolly|ฝนตกแล้ว กางร่มเร็ว|fǒn dtòg láew, gaang rôm reo|It’s raining. Quick, put the umbrella up.
parcel|แกะพัสดุหรือยัง|gàe pád-sà-dù rǔe yang?|Have you opened the parcel yet?`},
{id:'cut',en:'cut',share:'It depends on the tool and the result. Scissors dtàd, a kitchen knife hàn, and heavy chopping is sàb.',
 v:`
dtàd|ตัด|is for hair, nails, paper and cloth, usually with scissors.
hàn|หั่น|is for slicing food on a board.
sàb|สับ|is for chopping food finely with heavy blows.
pàa|ผ่า|is for splitting something open.
gohn|โกน|is for shaving.`,
 p:`
haircut|dtàd|ผม|phǒm|hair|cut your hair|hàn pàa sàb
nails|dtàd|เล็บ|léb|nails|cut your nails|hàn sàb gohn
veg|hàn|ผัก|pàg|vegetables|slice the vegetables|pàa gohn
pork|sàb|หมู|mǔu|pork|mince the pork|~pàa ~gohn
tache|gohn|หนวด|nùad|a moustache|shave off a moustache|hàn pàa sàb
melon|pàa|แตงโม|dtaeng-moh|a watermelon|cut a watermelon in half|gohn ~sàb`,
 use:`
veg|ช่วยหั่นผักให้หน่อย|chûay hàn pàg hâi nòi|Could you slice the vegetables for me?
nails|ตัดเล็บให้ลูกหรือยัง|dtàd léb hâi lûug rǔe yang?|Have you cut the little one’s nails yet?`},
{id:'carry',en:'carry',share:'Thai says how you hold it: in your hand, in your arms, on your back, or by the handles.',
 v:`
tǔe|ถือ|is for holding something in your hand.
ûm|อุ้ม|is for holding a child or an animal in your arms.
bàeg|แบก|is for something heavy on your shoulder or back.
sà-paai|สะพาย|is for a strap over your shoulder.
hîu|หิ้ว|is for something hanging from your hand by its handles.
póg|พก|is for small things you keep on you.`,
 p:`
child|ûm|เด็ก|dèg|a child|carry a child in your arms|tǔe póg ~hîu
cat|ûm|แมว|maew|a cat|carry a cat in your arms|tǔe póg ~sà-paai
sack|bàeg|กระสอบข้าว|grà-sòhb kâaw|a sack of rice|carry a sack of rice on your shoulder|póg ~sà-paai
umbrella|tǔe|ร่ม|rôm|an umbrella|carry an umbrella in your hand|~ûm ~sà-paai ~bàeg
bag|sà-paai|กระเป๋า|grà-bpǎo|a bag|carry a bag over your shoulder|~ûm ~tǔe ~póg
bags|hîu|ถุง|tǔng|carrier bags|carry bags by the handles|~ûm ~póg ~sà-paai
passport|póg|พาสปอร์ต|páad-bpòhd|a passport|carry your passport with you|ûm bàeg hîu`,
 use:`
passport|ต้องพกพาสปอร์ตไปด้วยไหมครับ|dtông póg páad-bpòhd bpai dûay mái khráb?|Do I need to carry my passport with me?
child|ช่วยอุ้มเด็กให้หน่อย|chûay ûm dèg hâi nòi|Could you hold the baby for me?`},
{id:'play',en:'play',share:'Games and instruments often take the verb for what your body does: kick, hit, pluck or blow. lên, the plain word for play, works for most of them too.',
 v:`
dtè|เตะ|is for kicking.
dtee|ตี|is for hitting: drums, and games with a racket.
dèed|ดีด|is for plucking strings.
bpào|เป่า|is for blowing.`,
 p:`
football|dtè|บอล|bohn|football|play football|dtee dèed bpào
badminton|dtee|แบด|bàed|badminton|play badminton|dtè dèed bpào
drums|dtee|กลอง|glohng|drums|play the drums|dtè dèed bpào
guitar|dèed|กีตาร์|gee-dtâa|a guitar|play the guitar|dtè bpào
flute|bpào|ขลุ่ย|klùi|a Thai flute|play the flute|dtè dtee dèed`,
 use:`
football|ไปเตะบอลกันไหม|bpai dtè bohn gan mái?|Shall we go and play football?
badminton|พรุ่งนี้ไปตีแบดกันไหม|prûng-née bpai dtee bàed gan mái?|Shall we play badminton tomorrow?`},
{id:'take',en:'take',share:'ao means taking something with you, or choosing it. For medicine, photos, buses and showers, Thai says what you really do.',
 v:`
gin|กิน|is for anything you swallow, including medicine.
tàai|ถ่าย|is for photos and videos.
nâng|นั่ง|means “sit”, and it’s what you do on a bus, a train or a plane.
àab|อาบ|is only for washing your whole body.
wád|วัด|is for measuring.
tòhd|ถอด|is for clothes, shoes and glasses coming off.
ao|เอา|is for taking something with you, or choosing it.`,
 p:`
medicine|gin|ยา|yaa|medicine|take medicine|~ao ~tàai nâng
photo|tàai|รูป|rûub|a photo|take a photo|~ao wád nâng
bus|nâng|รถเมล์|ród-may|a bus|take the bus|~ao gin àab
shower|àab|น้ำ|náam|a shower (literally “water”)|take a shower|~ao ~wád
fever|wád|ไข้|kâi|your temperature (literally “fever”)|take your temperature|~ao gin àab
shoes|tòhd|รองเท้า|rohng-táao|shoes|take off your shoes|~ao ~wád gin`,
 use:`
bus|นั่งรถเมล์ไปได้ไหมครับ|nâng ród-may bpai dâai mái khráb?|Can I take the bus there?
photo|ถ่ายรูปให้หน่อยได้ไหมครับ|tàai rûub hâi nòi dâai mái khráb?|Could you take a photo for me?
shoes|ต้องถอดรองเท้าไหมครับ|dtông tòhd rohng-táao mái khráb?|Do I need to take my shoes off?`},
{id:'catch',en:'catch',share:'You get on a bus, “are” a cold, receive a ball and grab a fish.',
 v:`
kûen|ขึ้น|is for getting on: a bus, a train, a lift.
bpen|เป็น|is what you say for having an illness.
ráb|รับ|is for receiving something that comes to you.
jàb|จับ|is for grabbing hold of something.
dtìd|ติด|is for sticking or being stuck.`,
 p:`
thebus|kûen|รถเมล์|ród-may|a bus|catch the bus|bpen dtìd ráb
cold|bpen|หวัด|wàd|a cold|catch a cold|kûen jàb ráb
ball|ráb|บอล|bohn|a ball|catch a ball|kûen bpen ~dtìd
fish|jàb|ปลา|bplaa|a fish|catch a fish with your hands|kûen bpen dtìd`,
 use:`
thebus|ขึ้นรถเมล์ตรงไหนครับ|kûen ród-may dtrong nǎi khráb?|Where do I catch the bus?
cold|ผมเป็นหวัดครับ|phǒm bpen wàd khráb|I’ve caught a cold.`},
{id:'make',en:'make',share:'tam covers food and work. Coffee is stirred up, a bed is spread, and a booking, an appointment and money each have a verb.',
 v:`
chong|ชง|is for coffee, tea and milk powder: anything you stir into hot water.
bpuu|ปู|is for spreading a sheet or a mat out flat.
johng|จอง|is for booking.
nád|นัด|is for arranging to meet someone.
hǎa|หา|is for looking for something, and for earning money.
tam|ทำ|is for food, work and things you build.`,
 p:`
coffee|chong|กาแฟ|gaa-fae|coffee|make coffee|bpuu ~johng ~nád
bed|bpuu|ที่นอน|têe-nohn|a bed|make the bed|chong nád ~johng
table|johng|โต๊ะ|dtó|a table|make a booking for a table|chong ~tam ~bpuu
doctor|nád|หมอ|mǒh|a doctor|make an appointment with the doctor|chong bpuu tam
money|hǎa|เงิน|ngoen|money|make money|chong bpuu johng
food|tam|กับข้าว|gàb-kâaw|food|make some food|chong bpuu ~johng`,
 use:`
table|จองโต๊ะไว้แล้วครับ|johng dtó wái láew khráb|I’ve made a booking.
coffee|เดี๋ยวชงกาแฟให้ครับ|dǐaw chong gaa-fae hâi khráb|I’ll make you a coffee.`},
{id:'cook',en:'cook',share:'Thai names the method, and rice has a verb of its own.',
 v:`
hǔng|หุง|is only for cooking rice.
dtôm|ต้ม|is for boiling.
pàd|ผัด|is for stir-frying in a wok.
yâang|ย่าง|is for grilling over heat.
tôhd|ทอด|is for frying in plenty of oil.
bpîng|ปิ้ง|is for toasting.`,
 p:`
rice|hǔng|ข้าว|kâaw|rice|cook some plain rice|~tôhd ~yâang ~bpîng
egg|dtôm|ไข่|kài|an egg|boil an egg|hǔng ~pàd ~tôhd
chicken|yâang|ไก่|gài|chicken|grill some chicken|hǔng ~dtôm ~pàd
greens|pàd|ผัก|pàg|vegetables|stir-fry some vegetables|hǔng ~dtôm
friedfish|tôhd|ปลา|bplaa|fish|deep-fry a fish|hǔng ~dtôm ~yâang
toast|bpîng|ขนมปัง|kà-nǒm-bpang|bread|toast some bread|hǔng dtôm pàd`,
 use:`
rice|หุงข้าวหรือยัง|hǔng kâaw rǔe yang?|Have you put the rice on yet?
egg|ต้มไข่กี่นาทีครับ|dtôm kài gèe naa-tee khráb?|How many minutes do I boil the eggs for?`},
{id:'ask',en:'ask',share:'Three different things in Thai: tǎam wants an answer, kǒh wants a thing, and chuan wants company.',
 v:`
tǎam|ถาม|is for asking a question.
kǒh|ขอ|is for asking to have something.
chuan|ชวน|is for asking someone to join in.`,
 p:`
way|tǎam|ทาง|taang|the way|ask the way|~kǒh chuan
menu|kǒh|เมนู|may-nuu|a menu|ask for the menu|~tǎam chuan
friend|chuan|เพื่อน|pûean|a friend|ask a friend to come along|~kǒh ~tǎam`,
 use:`
friend|ชวนเพื่อนมาด้วยได้ไหมครับ|chuan pûean maa dûay dâai mái khráb?|Can I ask a friend along?
menu|ขอเมนูหน่อยครับ|kǒh may-nuu nòi khráb|Could I have the menu, please?`},
{id:'miss',en:'miss',share:'Missing a train, missing home and missing a class are three different things in Thai.',
 v:`
dtòg|ตก|is for a bus, train or plane that leaves without you. By itself it means “fall”.
kíd-tǔeng|คิดถึง|is for people and places you long for.
plâad|พลาด|is for a chance or a target.
kàad|ขาด|is for not turning up.`,
 p:`
train|dtòg|รถไฟ|ród-fai|a train|miss the train|~kíd-tǔeng ~kàad
home|kíd-tǔeng|บ้าน|bâan|home|miss home|~dtòg ~plâad ~kàad
chance|plâad|โอกาส|oh-gàad|a chance|miss a chance|~kíd-tǔeng ~dtòg
class|kàad|เรียน|rian|class|miss a class|~kíd-tǔeng ~dtòg`,
 use:`
train|เร็วๆ เดี๋ยวตกรถไฟ|reo-reo, dǐaw dtòg ród-fai|Hurry up, or we’ll miss the train.
home|คิดถึงบ้านไหม|kíd-tǔeng bâan mái?|Do you miss home?`},
{id:'broken',en:'broken',first:1,share:'It depends on how it broke: smashed, snapped, torn, or just not working.',
 v:`
dtàeg|แตก|is for glass, plates and screens that smash or crack.
hàg|หัก|is for hard things that snap, such as bones and sticks.
sǐa|เสีย|is for machines that stop working, and food that goes off.
kàad|ขาด|is for cloth, paper and rope that tear.`,
 p:`
glass|dtàeg|แก้ว|gâew|a glass|a broken glass|hàg sǐa ~kàad
screen|dtàeg|จอ|joh|a screen|a cracked screen|hàg ~kàad
leg|hàg|ขา|kǎa|a leg|a broken leg|dtàeg ~kàad
aircon|sǐa|แอร์|ae|air con|air con that doesn’t work|hàg ~dtàeg ~kàad
torn|kàad|เสื้อ|sûea|a shirt|a torn shirt|dtàeg hàg sǐa`,
 use:`
aircon|แอร์เสียครับ|ae sǐa khráb|The air con isn’t working.
glass|ระวังแก้วแตกนะ|rá-wang gâew dtàeg ná|Careful you don’t break the glass.`},
].map(g=>({...g,v:Object.fromEntries(cut(g.v).map(([rom,th,is])=>[rom,{rom,th,is}])),
 p:cut(g.p).map(([id,v,th,rom,en,all,no])=>({id,v,th,rom,en,all,no:no.split(' ').map(w=>w.replace('~','')),only:no.split(' ').filter(w=>w[0]==='~').map(w=>w.slice(1))})),
 use:cut(g.use).map(([p,th,rom,en])=>({p,th,rom,en}))}));

// Strings of verbs. odd: one word doesn't belong. Each word is Thai/romanised; + marks a verb that can be tapped, * the one that doesn't belong. The line without it is right, and no other word can go instead.
// id|what you mean|the words|why it doesn't belong
MORE.chainOdd=cut(`
buyfood|I’m going to buy some food.|ผม/phǒm +ไป/bpai *ทำ/tam +ซื้อ/súe ข้าว/kâaw ครับ/khráb|Going and buying are already the two actions. There’s nothing left for tam, do, to add.
sitwait|She’s sitting waiting for a friend.|เขา/kǎo *เป็น/bpen +นั่ง/nâng +รอ/roh เพื่อน/pûean|Thai has no “is” in front of an action. The verbs stand on their own.
lietv|He lies down and watches TV.|เขา/kǎo *ทำ/tam +นอน/nohn +ดู/duu ทีวี/tee-wee|Lying and watching just follow each other. tam isn’t needed to start them.
walkwork|She walks to work.|เขา/kǎo +เดิน/doen *นั่ง/nâng +ไป/bpai ทำงาน/tam-ngaan|You can’t walk and sit at once. One verb says how she gets there.
drivehome|He drives home.|เขา/kǎo +ขับรถ/kàb-ród *เดิน/doen +กลับ/glàb บ้าน/bâan|He’s driving, so doen, walk, has no place here.
runin|The child ran into the room.|เด็ก/dèg +วิ่ง/wîng *ออก/òhg +เข้า/kâo +ไป/bpai ใน/nai ห้อง/hôhng|òhg is out and kâo is in. The room is where the child ended up, so out has to go.
brolly2|Take an umbrella with you.|+เอา/ao ร่ม/rôm +ไป/bpai *มา/maa ด้วย/dûay นะ/ná|bpai is away from here and maa is towards here. Taking something with you goes one way.
tryon|Can I try this one on?|+ขอ/kǒh *มี/mee +ลอง/lohng +ใส่/sài ตัว/dtua นี้/née หน่อย/nòi ครับ/khráb|kǒh goes straight before what you want to do. Nothing is being owned, so mee, have, is out.
ate|Yesterday I went to eat with friends.|เมื่อวาน/mûea-waan ผม/phǒm +ไป/bpai *เป็น/bpen +กิน/gin ข้าว/kâaw กับ/gàb เพื่อน/pûean ครับ/khráb|Thai doesn’t mark the past with “was”. mûea-waan, yesterday, does that job.
boxdown|Please help me carry the box downstairs.|+ช่วย/chûay +ยก/yóg กล่อง/glòhng *ขึ้น/kûen +ลง/long +ไป/bpai ข้างล่าง/kâang-lâang หน่อย/nòi|kûen is up and long is down. The box is going down.
sea|I want to go to the sea.|ผม/phǒm +อยาก/yàag *ชอบ/chôhb +ไป/bpai ทะเล/tá-lay ครับ/khráb|yàag, want to, goes straight before the action. chôhb, like, would say something else.
pickup|I have to pick up my child from school.|ผม/phǒm ต้อง/dtông +ไป/bpai *ส่ง/sòng +รับ/ráb ลูก/lûug ที่/têe โรงเรียน/rohng-rian ครับ/khráb|sòng is dropping someone off and ráb is picking them up. You can’t do both at once.
`).map(([id,en,w,why])=>{const l=w.split(' ').map(t=>{const k=t[0],[th,rom]=t.replace(/^[+*]/,'').split('/');return {th,rom,tap:k==='+'||k==='*',odd:k==='*'}}),ok=l.filter(x=>!x.odd),
 th=ok.map(x=>x.th).join(''),rom=ok.map(x=>x.rom).join(' ');return {id,en,why,w:l,th,rom}});
// Strings of verbs in the right order. id|meaning|Thai|right|wrong order|why|wrong order|why
MORE.chainOrder=cut(`
veg|I’m going to buy vegetables at the market.|ไปซื้อผักที่ตลาดครับ|bpai súe pàg têe dtà-làad khráb|súe bpai pàg têe dtà-làad khráb|You go before you buy, and súe needs the vegetables right after it.|súe pàg bpai têe dtà-làad khráb|This takes the vegetables to the market after buying them.
mum|Take the medicine to Mum.|เอายาไปให้แม่หน่อย|ao yaa bpai hâi mâe nòi|bpai ao yaa hâi mâe nòi|This one means “go and get some medicine for Mum”.|hâi ao yaa bpai mâe nòi|hâi goes right before the person who gets the thing.
water|Please bring me some water.|เอาน้ำมาให้หน่อยครับ|ao náam maa hâi nòi khráb|maa ao náam hâi nòi khráb|This asks someone to come here and fetch water.|hâi náam ao maa nòi khráb|First take hold of the water, then bring it, then give it: ao, maa, hâi.
walkout|She walked out of the room.|เขาเดินออกจากห้อง|kǎo doen òhg jàag hôhng|kǎo òhg jàag doen hôhng|jàag, from, needs the room straight after it, not another verb.|kǎo jàag doen òhg hôhng|How she moved comes first, then the direction, then from where.
godown|Go down and wait downstairs, okay?|ลงไปรอข้างล่างนะ|long bpai roh kâang-lâang ná|roh long bpai kâang-lâang ná|This says to wait first and go down later.|bpai long roh kâang-lâang ná|The direction comes before bpai: long bpai, go down.
bag|I’ll go up and get my bag.|เดี๋ยวขึ้นไปเอากระเป๋า|dǐaw kûen bpai ao grà-bpǎo|dǐaw ao grà-bpǎo kûen bpai|This one takes the bag up with you.|dǐaw bpai ao kûen grà-bpǎo|You go up first. ao comes last, right before the bag.
runback|He ran back to get his phone.|เขาวิ่งกลับไปเอาโทรศัพท์|kǎo wîng glàb bpai ao toh-rá-sàb|kǎo ao toh-rá-sàb wîng glàb bpai|Here he already has the phone and runs back with it.|kǎo bpai glàb wîng ao toh-rá-sàb|How he moved comes first, then back, then away: wîng glàb bpai.
sitwithus|Come and sit and eat with us.|มานั่งกินด้วยกัน|maa nâng gin dûay-gan|gin maa nâng dûay-gan|This puts eating before coming. The verbs go in the order things happen.|maa gin nâng dûay-gan|You sit down before you eat, so nâng comes first.
airport|Could you drive me to the airport?|ขับรถไปส่งที่สนามบินหน่อยได้ไหมครับ|kàb-ród bpai sòng têe sà-nǎam-bin nòi dâai mái khráb?|bpai sòng kàb-ród têe sà-nǎam-bin nòi dâai mái khráb?|This sounds like being dropped off to go and drive at the airport.|sòng kàb-ród bpai têe sà-nǎam-bin nòi dâai mái khráb?|Driving is how you get there, so it comes first.
key|I can’t find my key.|หากุญแจไม่เจอครับ|hǎa gun-jae mâi joe khráb|mâi hǎa gun-jae joe khráb|You did look. mâi goes with the part that failed: mâi joe, not find.|mâi joe hǎa gun-jae khráb|Looking comes first, and what came of it goes last.
sleep|I couldn’t sleep last night.|เมื่อคืนนอนไม่หลับครับ|mûea-kuen nohn mâi làb khráb|mûea-kuen mâi nohn làb khráb|You did lie down. It was làb, falling asleep, that didn’t happen, so mâi goes there.|mûea-kuen làb mâi nohn khráb|You lie down first. làb is the result, so it goes last.
toofast|I can’t keep up with what you’re saying.|ฟังไม่ทันครับ|fang mâi tan khráb|mâi fang tan khráb|You are listening. It’s tan, keeping up, that fails, so mâi goes there.|tan mâi fang khráb|Listening comes first, then how it went.
moved|They moved here to live in Bangkok.|เขาย้ายมาอยู่กรุงเทพ|kǎo yáai maa yùu grung-tâyb|kǎo yùu yáai maa grung-tâyb|You move first and live there afterwards.|kǎo maa yùu yáai grung-tâyb|The move comes first: yáai maa, move here, then yùu, live.
`).map(([id,en,th,rom,...n])=>({id,en,th,rom,no:[{rom:n[0],why:n[1]},{rom:n[2],why:n[3]}]}));

// láew in lines about now or later. k: what it does here (see MORE.laewKinds). by: someone else is speaking, so the line stays as it is.
// id|k|situation|Thai|romanised|what it means|wrong|wrong|by
MORE.laewKinds={
 now:'Here láew marks a change: it wasn’t so before, and it is now.',
 soon:'With jà, glâi or a time still to come, láew means it’s about to happen.',
 nomore:'After mâi, láew means “not any more”.',
 sofar:'After a length of time, láew counts up to now. It’s still going on.',
 then:'Here láew means “then”: after this, what comes next.'};
MORE.laew=cut(`
off|now|You’re at the door with your bag on your shoulder.|ไปแล้วนะครับ|bpai láew ná khráb|I’m off now.|I went there yesterday.|I’ve changed my mind and I’m staying.
rain|soon|The sky has gone dark, but the ground is dry.|ฝนจะตกแล้ว|fǒn jà dtòg láew|It’s about to rain.|It rained earlier.|The rain has stopped.
here|now|The taxi pulls up at your building.|ถึงแล้วครับ|tǔeng láew khráb|We’re here.|We were here before.|We’re not there yet.|by
nearly|soon|Your friend rings to ask where you are.|ใกล้ถึงแล้วครับ|glâi tǔeng láew khráb|I’m nearly there.|I got there a while ago.|I’ve just left home.
enough|now|Your host keeps piling food on your plate.|พอแล้วครับ|poh láew khráb|That’s enough now, thanks.|It was enough last time.|It isn’t enough yet.
hungry|now|It’s half past twelve and nobody has mentioned lunch.|หิวแล้ว|hǐu láew|I’m getting hungry.|I was hungry before, but not now.|I’m not hungry yet.
isee|now|A colleague has explained it a second time.|เข้าใจแล้วครับ|kâo-jai láew khráb|I see, I get it now.|I used to understand it.|I’m starting to forget it.
nothanks|nomore|You were going to buy two. Now you’re not so sure.|ไม่เอาแล้วครับ|mâi ao láew khráb|I don’t want it any more.|I haven’t been given it yet.|I already have one.
none|nomore|You ask for mango and sticky rice, late in the evening.|ไม่มีแล้วค่ะ|mâi mee láew khâ|There’s none left.|We’ve never had any.|It isn’t ready yet.|by
notgoing|nomore|It’s pouring, and you had plans to go out.|ไม่ไปแล้ว|mâi bpai láew|I’m not going any more.|I didn’t go last time.|I’ve already been.
eating|soon|Everyone is served, and your fork is in your hand.|จะกินแล้วนะ|jà gin láew ná|I’m going to start eating now.|I’ve finished eating.|I ate before I came.
late|now|You look at your watch. The film starts in five minutes.|สายแล้ว|sǎai láew|We’re late.|We were late last time.|We’re too early.
thirty|now|Someone asks a new father how old he is.|สามสิบแล้วครับ|sǎam-sìb láew khráb|I’m thirty now.|I was thirty a few years ago.|I’ll be thirty soon.|by
twoyears|sofar|A neighbour asks how long you’ve been in this building.|อยู่ที่นี่สองปีแล้วครับ|yùu têe-nêe sǒng bpee láew khráb|I’ve lived here for two years.|I lived here two years ago.|I’ll be here for two more years.
learning|sofar|You’re in a taxi, and the driver likes your Thai.|เรียนภาษาไทยมาสามปีแล้วครับ|rian paa-sǎa tai maa sǎam bpee láew khráb|I’ve been learning Thai for three years.|I stopped learning Thai three years ago.|I’m going to learn Thai for three years.
closing|soon|It’s five to nine, and the shop assistant comes over to you.|จะปิดแล้วค่ะ|jà bpìd láew khâ|We’re about to close.|We closed an hour ago.|We’ve just opened.|by
nightfall|now|You’ve been talking for hours, and one of you yawns.|ดึกแล้ว กลับบ้านกันเถอะ|dùeg láew. glàb bâan gan tòe|It’s late. Let’s go home.|It was late when we got home.|It’s still early. Let’s stay.
friday|soon|You look up from a busy week and see the calendar.|พรุ่งนี้วันศุกร์แล้ว|prûng-née wan-sùg láew|It’s Friday tomorrow already.|It was Friday yesterday.|Friday is still a long way off.
eatfirst|then|Dtây has his keys in his hand, but you’ve just cooked.|กินข้าวแล้วค่อยไป|gin kâaw láew kôi bpai|Eat first, then go.|You’ve eaten and you’ve been.|Go first and eat afterwards.
callme|then|A friend is setting off on a long drive home.|ถึงบ้านแล้วโทรมานะ|tǔeng bâan láew toh maa ná|Call me when you get home.|You called me when you got home.|Call me before you set off.
turnleft|then|You’re telling the driver the way.|เลี้ยวซ้ายแล้วตรงไปครับ|líaw sáai láew dtrong-bpai khráb|Turn left, then go straight on.|You’ve already turned left.|Go straight on, then turn left.
fine|now|You had a stomach ache this morning. A friend asks how you are.|ไม่เป็นไรแล้วครับ|mâi-bpen-rai láew khráb|I’m all right now.|I was all right yesterday.|I’m still not all right.
seeyou|then|You’re leaving work, and you’ll meet the others for dinner.|แล้วเจอกันนะ|láew joe gan ná|See you later.|We’ve already met.|It was good to see you.
openup|now|You walk past the new café with a friend and see people inside.|ร้านเปิดแล้ว|ráan bpòed láew|The café is open now.|The café used to be open.|The café opens next week.
better|soon|Your friend has a cold and feels sorry for himself.|เดี๋ยวก็หายแล้ว|dǐaw gôh hǎai láew|You’ll be better in no time.|You were better yesterday.|You won’t get better.
`).map(([id,k,s,th,rom,en,a,b,by])=>({id,k,s,th,rom,en,no:[a,b],by}));

}
(MORE.gloss??=[]).push(`láang|ล้าง|wash
ság|ซัก|wash (cloth)
sà|สระ|wash (hair)
chéd|เช็ด|wipe
sài|ใส่|put on; wear; put in
taa|ทา|spread on; paint
chèed|ฉีด|spray; inject
hòm|ห่ม|put over you (a blanket)
dtàeng|แต่ง|decorate; dress up
bpòed|เปิด|open; turn on
âa|อ้า|open wide
gaang|กาง|spread out; put up
gàe|แกะ|peel off; unwrap
dtàd|ตัด|cut
hàn|หั่น|slice
sàb|สับ|chop finely
pàa|ผ่า|split; cut open
gohn|โกน|shave
tǔe|ถือ|hold; carry in your hand
ûm|อุ้ม|carry in your arms
bàeg|แบก|carry on your back or shoulder
sà-paai|สะพาย|carry over your shoulder
hîu|หิ้ว|carry by the handle
póg|พก|keep on you
dtè|เตะ|kick
dtee|ตี|hit
dèed|ดีด|pluck
bpào|เป่า|blow
gin|กิน|eat
tàai|ถ่าย|take (a photo)
nâng|นั่ง|sit
àab|อาบ|bathe
wád|วัด|measure
tòhd|ถอด|take off
ao|เอา|want; take
kûen|ขึ้น|go up; get on
bpen|เป็น|be
ráb|รับ|receive; pick up
jàb|จับ|catch; hold
chong|ชง|make (a hot drink)
bpuu|ปู|spread out flat
johng|จอง|book
nád|นัด|arrange to meet
hǎa|หา|look for
tam|ทำ|do; make
hǔng|หุง|cook (rice)
dtôm|ต้ม|boil
pàd|ผัด|stir-fry
yâang|ย่าง|grill
tôhd|ทอด|fry
bpîng|ปิ้ง|toast; grill
tǎam|ถาม|ask
kǒh|ขอ|ask for; may I have
chuan|ชวน|invite
kíd-tǔeng|คิดถึง|miss; think of
plâad|พลาด|miss (a chance)
kàad|ขาด|missing; torn
dtàeg|แตก|break; crack
hàg|หัก|break; snap
sǐa|เสีย|broken; not working
pâa-bpuu-têe-nohn|ผ้าปูที่นอน|bedsheet
phǒm|ผม|I (used by men); hair
luem|ลืม|open (your eyes); forget
dtòg|ตก|fall; miss (a bus or train)
dtìd|ติด|stick; be stuck
léb|เล็บ|nail (on a finger or toe)
grà-sòhb|กระสอบ|sack
bohn|บอล|football; ball
bàed|แบด|badminton
klùi|ขลุ่ย|Thai flute
wàd|หวัด|a cold
joh|จอ|screen
ród-may|รถเมล์|bus
sà-nǎam-bin|สนามบิน|airport
toh-rá-sàb|โทรศัพท์|phone
mûea-kuen|เมื่อคืน|last night
têe-nêe|ที่นี่|here
dtrong|ตรง|at (a spot); straight
paa-sǎa|ภาษา|language
rûub|รูป|picture; photo`);
