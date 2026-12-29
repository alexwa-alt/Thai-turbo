// CONTENT ONLY. "Everyday or formal?": the same thing said to a friend, to someone you're polite with, and to an official.
// MORE.formalWords: what to compare. id, title, note
// MORE.formal: id; w (its group); en (the bare meaning); s (an extra word on the situation, optional); by:1 when it's said to you, so the line stays as it is;
//   v: the versions, [level, Thai, romanised, person]. Levels: f friend, e everyday polite, o formal. The person is who it's said to (or, with by, who says it);
//      leave it out for the usual ones in MORE.formalPeople. she: [Thai, romanised] for players who say chǎn and khâ, where changing the ending isn't enough.
// The versions of one item must be clearly apart: if two of them would do equally well for one of the people, the item isn't fair.
// Lines are written with ผม and ครับ. For the chǎn version, khráb becomes khá before a question mark, so punctuate with care.
{const f=(th,rom,who)=>({l:'f',th,rom,who}),e=(th,rom,who)=>({l:'e',th,rom,who}),o=(th,rom,who,she)=>({l:'o',th,rom,who,she});
MORE.formalPeople={f:'a close friend',e:'a shopkeeper',o:'an official at a counter'};
MORE.formalWords=[
 {id:'eat',title:'Eating',note:'gin is the everyday word, and with khráb or khâ it’s fine almost anywhere. taan shows more respect, so staff use it with customers. ráb-bprà-taan belongs to formal dinners and medicine labels.'},
 {id:'ask',title:'Asking for something',note:'nòi alone is enough for a friend. Add kǒh or dâai mái and an ending for someone you don’t know. rób-guan, “sorry to bother you”, is a step up, and kǒh kwaam-gà-rú-naa is for letters and announcements.'},
 {id:'know',title:'Knowing and finding out',note:'rúu is everyday. sâab is the polite one, and mâi sâab wâa is a soft way into a question.'},
 {id:'sorry',title:'Thanks, sorry and goodbye',note:'The longer the word, the more formal it is: kòhb-jai, kòhb-khun, kòhb-prá-khun.'},
 {id:'me',title:'You and I',note:'Friends often call themselves rao. Leaving “I” out altogether is polite nearly everywhere.'},
 {id:'do',title:'Shops and offices',note:'Offices have their own words for things you do every day.'}];
MORE.formal=[
{id:'pen',w:'ask',en:'Can I borrow a pen?',v:[f('ยืมปากกาหน่อย','yuem bpàag-gaa nòi'),e('ขอยืมปากกาหน่อยครับ','kǒh yuem bpàag-gaa nòi khráb'),o('รบกวนขอยืมปากกาหน่อยได้ไหมครับ','rób-guan kǒh yuem bpàag-gaa nòi dâai mái khráb?','a senior official you’ve never met')]},
{id:'wait',w:'ask',en:'Wait a moment.',v:[f('รอแป๊บนึง','roh bpáeb nueng'),e('รอแป๊บนึงนะครับ','roh bpáeb nueng ná khráb'),o('รบกวนรอสักครู่ครับ','rób-guan roh sàg-krûu khráb','a customer of your company, on the phone')]},
{id:'check',w:'ask',en:'Could you check this for me?',v:[f('ดูให้หน่อย','duu hâi nòi'),e('ช่วยดูให้หน่อยครับ','chûay duu hâi nòi khráb'),o('รบกวนช่วยตรวจเอกสารให้หน่อยครับ','rób-guan chûay dtrùad àyg-gà-sǎan hâi nòi khráb')]},
{id:'again',w:'ask',en:'Could you say that again?',v:[f('อะไรนะ','à-rai ná?'),e('พูดอีกทีได้ไหมครับ','pûud ìig tee dâai mái khráb?'),o('รบกวนพูดอีกครั้งได้ไหมครับ','rób-guan pûud ìig kráng dâai mái khráb?','a director on the phone')]},
{id:'slow',w:'ask',en:'Could you speak more slowly?',v:[f('พูดช้าๆ หน่อย','pûud cháa-cháa nòi'),e('พูดช้าๆ หน่อยได้ไหมครับ','pûud cháa-cháa nòi dâai mái khráb?'),o('รบกวนพูดช้าลงหน่อยได้ไหมครับ','rób-guan pûud cháa long nòi dâai mái khráb?','a director on the phone')]},
{id:'quick',w:'ask',en:'Could you be quick?',v:[f('เร็วๆ หน่อย','reo-reo nòi'),e('ขอเร็วหน่อยได้ไหมครับ','kǒh reo nòi dâai mái khráb?'),o('รบกวนช่วยเร่งให้หน่อยได้ไหมครับ','rób-guan chûay rêng hâi nòi dâai mái khráb?')]},
{id:'aircon',w:'ask',en:'Turn on the air con, please.',v:[f('เปิดแอร์หน่อย','bpòed ae nòi'),e('เปิดแอร์หน่อยได้ไหมครับ','bpòed ae nòi dâai mái khráb?','a taxi driver')]},
{id:'photo',w:'ask',en:'Could you take a photo for me?',v:[f('ถ่ายรูปให้หน่อย','tàai-rûub hâi nòi'),e('ช่วยถ่ายรูปให้หน่อยได้ไหมครับ','chûay tàai-rûub hâi nòi dâai mái khráb?','a stranger at a viewpoint')]},
{id:'file',w:'ask',en:'Send me the documents.',v:[f('ส่งเอกสารมาหน่อย','sòng àyg-gà-sǎan maa nòi'),e('ส่งเอกสารให้หน่อยได้ไหมครับ','sòng àyg-gà-sǎan hâi nòi dâai mái khráb?','a colleague'),o('ขอความกรุณาส่งเอกสารให้ด้วยครับ','kǒh kwaam-gà-rú-naa sòng àyg-gà-sǎan hâi dûay khráb','a government office')]},
{id:'noise',w:'ask',en:'Please keep the noise down.',v:[f('เบาๆ หน่อย','bao-bao nòi'),e('เบาเสียงหน่อยได้ไหมครับ','bao sǐang nòi dâai mái khráb?','the neighbour across the hall'),o('ขอความกรุณาลดเสียงลงด้วยครับ','kǒh kwaam-gà-rú-naa lód sǐang long dûay khráb','a hall full of people, over the speakers')]},
{id:'goin',w:'ask',en:'Can I come in?',v:[f('เข้าไปนะ','kâo bpai ná'),e('เข้าไปได้ไหมครับ','kâo bpai dâai mái khráb?'),o('ขออนุญาตเข้าไปข้างในครับ','kǒh à-nú-yâad kâo bpai kâang-nai khráb')]},

{id:'eaten',w:'eat',en:'Have you eaten yet?',v:[f('กินข้าวยัง','gin kâaw yang?'),e('ทานข้าวหรือยังครับ','taan kâaw rǔe yang khráb?','an older neighbour'),o('รับประทานอาหารหรือยังครับ','ráb-bprà-taan aa-hǎan rǔe yang khráb?','an important guest at a formal event')]},
{id:'join',w:'eat',en:'Come and eat with us.',v:[f('มากินข้าวด้วยกัน','maa gin kâaw dûay-gan'),e('มาทานข้าวด้วยกันไหมครับ','maa taan kâaw dûay-gan mái khráb?','an older neighbour'),o('ขอเชิญรับประทานอาหารครับ','kǒh choen ráb-bprà-taan aa-hǎan khráb','the guests at a formal dinner')]},
{id:'meals',w:'eat',by:1,en:'Take it after meals.',v:[f('กินหลังข้าวนะ','gin lǎng kâaw ná'),e('ทานหลังอาหารนะคะ','taan lǎng aa-hǎan ná khá','a pharmacist'),o('รับประทานหลังอาหาร','ráb-bprà-taan lǎng aa-hǎan','the printed label on the box')]},
{id:'whateat',w:'eat',by:1,en:'What would you like to eat?',v:[f('กินอะไรดี','gin à-rai dee?'),e('ทานอะไรดีคะ','taan à-rai dee khá?','a waitress')]},

{id:'toilet',w:'know',en:'Where’s the toilet?',v:[f('ห้องน้ำอยู่ไหน','hôhng-náam yùu nǎi?'),e('ห้องน้ำอยู่ไหนครับ','hôhng-náam yùu nǎi khráb?'),o('ไม่ทราบว่าห้องน้ำอยู่ที่ไหนครับ','mâi sâab wâa hôhng-náam yùu têe-nǎi khráb?')]},
{id:'dunno',w:'know',en:'I don’t know.',v:[f('ไม่รู้เหมือนกัน','mâi rúu mǔean-gan'),o('ไม่ทราบครับ','mâi sâab khráb')]},
{id:'where',w:'know',en:'Do you know where he is?',v:[f('รู้ไหมเขาอยู่ไหน','rúu mái kǎo yùu nǎi?'),o('ทราบไหมครับว่าเขาอยู่ที่ไหน','sâab mái khráb wâa kǎo yùu têe-nǎi?','his manager',['ทราบไหมคะว่าเขาอยู่ที่ไหน','sâab mái khá wâa kǎo yùu têe-nǎi?'])]},
{id:'question',w:'know',en:'Can I ask you something?',v:[f('ถามหน่อย','tǎam nòi'),e('ขอถามหน่อยครับ','kǒh tǎam nòi khráb'),o('รบกวนสอบถามหน่อยครับ','rób-guan sòhb-tǎam nòi khráb','a senior official you’ve never met')]},
{id:'yourname',w:'know',by:1,en:'What’s your name?',v:[f('ชื่ออะไร','chûe à-rai?','someone your age at a friend’s party'),e('ชื่ออะไรครับ','chûe à-rai khráb?','a man in the next seat on the train'),o('ขอทราบชื่อด้วยครับ','kǒh sâab chûe dûay khráb','a man at an office counter')]},
{id:'number',w:'know',en:'Can I have your phone number?',v:[f('ขอเบอร์หน่อย','kǒh boe nòi'),e('ขอเบอร์หน่อยได้ไหมครับ','kǒh boe nòi dâai mái khráb?'),o('ขอทราบเบอร์ติดต่อด้วยครับ','kǒh sâab boe dtìd-dtòh dûay khráb','a visitor signing in at your office')]},
{id:'free',w:'know',en:'Are you free tomorrow?',v:[f('พรุ่งนี้ว่างไหม','prûng-née wâang mái?'),e('พรุ่งนี้ว่างไหมครับ','prûng-née wâang mái khráb?','a colleague you don’t know well'),o('ไม่ทราบว่าพรุ่งนี้สะดวกไหมครับ','mâi sâab wâa prûng-née sà-dùag mái khráb?','a director at another company')]},

{id:'thanks',w:'sorry',en:'Thank you.',v:[f('ขอบใจนะ','kòhb-jai ná'),e('ขอบคุณครับ','kòhb-khun khráb'),o('ขอบพระคุณมากครับ','kòhb-prá-khun mâag khráb','a senior official who has gone out of their way for you')]},
{id:'late',w:'sorry',en:'Sorry I’m late.',v:[f('โทษที มาสาย','tôhd-tee, maa sǎai'),e('ขอโทษที่มาสายครับ','kǒh-tôhd têe maa sǎai khráb','your Thai teacher'),o('ต้องขออภัยที่มาช้าครับ','dtông kǒh-à-pai têe maa cháa khráb','a room full of directors')]},
{id:'leaving',w:'sorry',en:'I’m off now.',v:[f('ไปก่อนนะ','bpai gòhn ná'),e('ไปก่อนนะครับ','bpai gòhn ná khráb','a colleague'),o('ขออนุญาตกลับก่อนนะครับ ขอบพระคุณมากครับ','kǒh à-nú-yâad glàb gòhn ná khráb. kòhb-prá-khun mâag khráb','the hosts of a formal dinner')]},
{id:'congrats',w:'sorry',en:'Congratulations.',v:[f('ดีใจด้วยนะ','dee-jai dûay ná'),o('ขอแสดงความยินดีด้วยครับ','kǒh sà-daeng kwaam-yin-dee dûay khráb','your company’s new director')]},
{id:'noneed',w:'sorry',en:'No, thanks.',v:[f('ไม่เอา','mâi ao'),e('ไม่เอาครับ ขอบคุณครับ','mâi ao khráb, kòhb-khun khráb','a man selling lottery tickets',['ไม่เอาค่ะ ขอบคุณค่ะ','mâi ao khâ, kòhb-khun khâ'])]},

{id:'cantgo',w:'me',en:'I can’t make it.',v:[f('เราไปไม่ได้นะ','rao bpai mâi dâai ná'),e('ผมไปไม่ได้ครับ','phǒm bpai mâi dâai khráb','a colleague'),o('ต้องขออภัยด้วยครับ ผมไม่สะดวกครับ','dtông kǒh-à-pai dûay khráb. phǒm mâi sà-dùag khráb','a director’s secretary',['ต้องขออภัยด้วยค่ะ ดิฉันไม่สะดวกค่ะ','dtông kǒh-à-pai dûay khâ. dì-chǎn mâi sà-dùag khâ'])]},
{id:'dad',w:'me',en:'This is my dad.',v:[f('นี่พ่อเรา','nêe pôh rao'),e('นี่คุณพ่อผมครับ','nêe khun pôh phǒm khráb','your Thai teacher')]},
{id:'callback',w:'do',en:'I’ll call you back.',v:[f('เดี๋ยวโทรกลับนะ','dǐaw toh glàb ná'),e('เดี๋ยวโทรกลับนะครับ','dǐaw toh glàb ná khráb'),o('จะติดต่อกลับอีกครั้งนะครับ','jà dtìd-dtòh glàb ìig kráng ná khráb','a customer of your company')]},
{id:'sit',w:'do',en:'Have a seat.',v:[f('นั่งเลย','nâng loei'),e('เชิญนั่งครับ','choen nâng khráb','a visitor you’ve just met')]},
{id:'live',w:'me',by:1,en:'Where do you live?',v:[f('บ้านอยู่ไหน','bâan yùu nǎi?','someone your age at a friend’s party'),e('บ้านอยู่แถวไหนครับ','bâan yùu tǎew nǎi khráb?','a taxi driver'),o('ปัจจุบันพักอยู่ที่ไหนครับ','bpàd-jù-ban pág yùu têe-nǎi khráb?','an immigration officer')]},
{id:'job',w:'me',by:1,en:'What do you do?',v:[f('ทำงานอะไร','tam-ngaan à-rai?','someone your age at a friend’s party'),e('ทำงานอะไรครับ','tam-ngaan à-rai khráb?','a taxi driver'),o('ประกอบอาชีพอะไรครับ','bprà-gòhb aa-chêeb à-rai khráb?','an officer filling in a form')]},

{id:'pay',w:'do',en:'Where do I pay?',v:[f('จ่ายตรงไหน','jàai dtrong nǎi?'),e('จ่ายเงินตรงไหนครับ','jàai ngoen dtrong nǎi khráb?'),o('ชำระเงินได้ที่ไหนครับ','cham-rá ngoen dâai têe-nǎi khráb?')]},
{id:'price',w:'do',en:'How much is it?',v:[f('เท่าไหร่','tâo-rài?','a close friend who’s selling you a bike'),e('เท่าไหร่ครับ','tâo-rài khráb?'),o('ค่าธรรมเนียมเท่าไหร่ครับ','kâa-tam-niam tâo-rài khráb?')]},
{id:'signhere',w:'do',by:1,en:'Sign here.',v:[f('เซ็นตรงนี้','sen dtrong-née'),e('เซ็นตรงนี้หน่อยครับ','sen dtrong-née nòi khráb','a delivery rider'),o('กรุณาลงชื่อตรงนี้ครับ','gà-rú-naa long chûe dtrong-née khráb')]},
{id:'passport',w:'do',by:1,en:'Can I see your passport?',v:[f('ขอดูพาสปอร์ตหน่อย','kǒh duu páad-bpòhd nòi'),e('ขอดูพาสปอร์ตหน่อยครับ','kǒh duu páad-bpòhd nòi khráb','a man at a small guesthouse'),o('ขอหนังสือเดินทางด้วยครับ','kǒh nǎng-sǔe-doen-taang dûay khráb','an immigration officer')]},
{id:'next',w:'do',by:1,en:'You’re next.',v:[f('ถึงคิวแล้ว','tǔeng kiw láew'),e('คิวต่อไปค่ะ','kiw dtòh-bpai khâ','a woman at a food stall'),o('ขอเชิญหมายเลขสิบสองค่ะ','kǒh choen mǎai-lâyg sìb-sǒng khâ','the speakers at a bank')]},
{id:'park',w:'do',by:1,en:'You can’t park here.',v:[f('อย่าจอดตรงนี้','yàa jòhd dtrong-née'),e('ตรงนี้จอดไม่ได้นะครับ','dtrong-née jòhd mâi dâai ná khráb','a man outside his shop'),o('กรุณาอย่าจอดรถบริเวณนี้ครับ','gà-rú-naa yàa jòhd ród boh-rí-wayn née khráb','an announcement over the speakers')]},
{id:'shoes',w:'do',by:1,en:'Take your shoes off.',v:[f('ถอดรองเท้าด้วย','tòhd rohng-táao dûay'),e('ถอดรองเท้าก่อนนะคะ','tòhd rohng-táao gòhn ná khá','a woman at a massage shop'),o('กรุณาถอดรองเท้าก่อนเข้าค่ะ','gà-rú-naa tòhd rohng-táao gòhn kâo khâ','a guide in uniform at a museum')]},
{id:'wrong',w:'do',by:1,en:'What’s the matter?',v:[f('เป็นอะไร','bpen à-rai?'),e('เป็นอะไรมาคะ','bpen à-rai maa khá?','a pharmacist'),o('วันนี้มาด้วยอาการอะไรคะ','wan-née maa dûay aa-gaan à-rai khá?','a nurse with a form at a big hospital')]},
];}
(MORE.gloss??=[]).push(`bpáeb|แป๊บ|a moment
nueng|นึง|one; a (worn down from nùeng)
rêng|เร่ง|hurry; speed up
bao-bao|เบาๆ|quietly; gently
kwaam-gà-rú-naa|ความกรุณา|kindness (kǒh kwaam-gà-rú-naa: kindly…)
à-nú-yâad|อนุญาต|permission; allow
ráb-bprà-taan|รับประทาน|eat (formal)
sâab|ทราบ|know (polite)
dtìd-dtòh|ติดต่อ|contact
kòhb-prá-khun|ขอบพระคุณ|thank you (formal)
tôhd-tee|โทษที|sorry (casual)
kǒh-à-pai|ขออภัย|apologise (formal)
kǒh-dtua|ขอตัว|excuse yourself; take your leave
sà-daeng|แสดง|show; express
kwaam-yin-dee|ความยินดี|gladness; joy
dì-chǎn|ดิฉัน|I (formal, used by women)
bpàd-jù-ban|ปัจจุบัน|at present
bprà-gòhb|ประกอบ|carry on (a job)
aa-chêeb|อาชีพ|occupation
nǎng-sǔe-doen-taang|หนังสือเดินทาง|passport (formal)
mǎai-lâyg|หมายเลข|number (formal)
boh-rí-wayn|บริเวณ|area
sìb-sǒng|สิบสอง|twelve`);
