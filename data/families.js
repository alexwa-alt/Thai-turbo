// CONTENT ONLY. Word families: words that share a part, so a new one can be guessed.
// Family: id | parts: the shared part or parts | about: one sentence on how it works
// Words: id|Thai|romanised|English|its parts, romanised=meaning, joined by +|example|romanised|English|note (optional)
{const words=t=>t.trim().split('\n').map(r=>{const [id,th,rom,en,parts,ex,exr,exe,note]=r.split('|');return {id,th,rom,en,note,parts:parts.split('+').map(p=>p.split('=')),ex:{th:ex,rom:exr,en:exe}}});
MORE.families=[
{id:'jai',parts:[{th:'ใจ',rom:'jai',en:'heart; mind'}],
 about:'Feelings and character. With jai at the end it’s usually how you feel. With jai at the front it’s usually what someone is like.',
 words:words(`
deejai|ดีใจ|dee-jai|glad|dee=good+jai=heart|ดีใจที่ได้เจอนะครับ|dee-jai têe dâai joe ná khráb|I’m glad to see you.
siajai|เสียใจ|sǐa-jai|sad; sorry|sǐa=broken, lost+jai=heart|เสียใจด้วยนะครับ|sǐa-jai dûay ná khráb|I’m so sorry to hear that.|For sympathy. To apologise, say kǒh-tôhd.
dtogjai|ตกใจ|dtòg-jai|startled|dtòg=fall+jai=heart|ตกใจหมดเลย|dtòg-jai mòd loei|You made me jump.
sonjai|สนใจ|sǒn-jai|interested in|sǒn=take notice+jai=mind|ผมสนใจห้องนี้ครับ|phǒm sǒn-jai hôhng née khráb|I’m interested in this room.
kaojai|เข้าใจ|kâo-jai|understand|kâo=enter+jai=mind|เข้าใจแล้วครับ|kâo-jai láew khráb|I understand now.
naejai|แน่ใจ|nâe-jai|sure|nâe=certain+jai=mind|แน่ใจไหมครับ|nâe-jai mái khráb|Are you sure?
dtangjai|ตั้งใจ|dtâng-jai|mean to; do on purpose|dtâng=set up+jai=mind|ขอโทษครับ ไม่ได้ตั้งใจ|kǒh-tôhd khráb. mâi dâai dtâng-jai|Sorry, I didn’t mean to.
jaidee|ใจดี|jai-dee|kind|jai=heart+dee=good|ป้าใจดีมาก|bpâa jai-dee mâag|Auntie is very kind.|Turn it round and you get dee-jai, glad.
jairohn|ใจร้อน|jai-róhn|hot-tempered; impatient|jai=heart+róhn=hot|เขาเป็นคนใจร้อน|káo bpen khon jai-róhn|He’s an impatient person.
jaiyen|ใจเย็น|jai-yen|calm; patient|jai=heart+yen=cool|ครูใจเย็นมาก|kruu jai-yen mâag|The teacher is very patient.|Say jai-yen-yen to calm someone down.
naamjai|น้ำใจ|náam-jai|kindness; generosity|náam=water+jai=heart|เขามีน้ำใจมาก|káo mee náam-jai mâag|She’s very kind and helpful.`)},
{id:'naam',parts:[{th:'น้ำ',rom:'náam',en:'water; liquid'}],
 about:'Almost anything liquid. At the front of a longer word it’s usually said short, as nám.',
 words:words(`
namkaeng|น้ำแข็ง|nám-kǎeng|ice|nám=water+kǎeng=hard|ไม่ใส่น้ำแข็งครับ|mâi sài nám-kǎeng khráb|No ice, please.
nambplaa|น้ำปลา|nám-bplaa|fish sauce|nám=liquid+bplaa=fish|เติมน้ำปลาอีกหน่อย|dtoem nám-bplaa ìig nòi|Add a bit more fish sauce.
namman|น้ำมัน|nám-man|oil; petrol|nám=liquid+man=oily|เติมน้ำมันก่อนนะ|dtoem nám-man gòhn ná|Let’s fill up with petrol first.
namsom|น้ำส้ม|nám-sôm|orange juice|nám=water+sôm=orange|ขอน้ำส้มแก้วหนึ่งครับ|kǒh nám-sôm gâew nùeng khráb|An orange juice, please.
namsub|น้ำซุป|nám-súb|broth|nám=water+súb=soup|น้ำซุปอร่อยมาก|nám-súb à-ròi mâag|The broth is delicious.
namdtaa|น้ำตา|nám-dtaa|tears|nám=water+dtaa=eye|น้ำตาไหลเลย|nám-dtaa lǎi loei|I had tears running down my face.
namhohm|น้ำหอม|nám-hǒhm|perfume|nám=water+hǒhm=smells nice|เขาชอบน้ำหอมกลิ่นนี้|káo chôhb nám-hǒhm glìn née|She likes the smell of this perfume.
namnag|น้ำหนัก|nám-nàg|weight|nám=water+nàg=heavy|น้ำหนักขึ้นสองกิโล|nám-nàg kûen sǒng gì-loh|I’ve put on two kilos.|No water in this one. The parts don’t always explain a word.`)},
{id:'rod',parts:[{th:'รถ',rom:'ród',en:'car; vehicle'}],
 about:'Anything on wheels, from a trolley to a train. The second part usually says what kind.',
 words:words(`
rodfai|รถไฟ|ród-fai|train|ród=vehicle+fai=fire|ไปรถไฟดีกว่า|bpai ród-fai dee gwàa|It’s better to go by train.|The first trains were steam trains, with a fire to heat the water.
rodfaifaa|รถไฟฟ้า|ród-fai-fáa|Skytrain; electric train|ród=vehicle+fai-fáa=electricity|นั่งรถไฟฟ้าเร็วกว่า|nâng ród-fai-fáa reo gwàa|Taking the Skytrain is faster.
rodmay|รถเมล์|ród-may|bus|ród=vehicle+may=mail (from English)|รถเมล์คันนี้ไปสยามไหมครับ|ród-may kan née bpai sà-yǎam mái khráb|Does this bus go to Siam?
roddtuu|รถตู้|ród-dtûu|minivan|ród=vehicle+dtûu=cupboard|เราเช่ารถตู้ไป|rao châo ród-dtûu bpai|We went in a hired minivan.
roddtid|รถติด|ród-dtìd|traffic jam|ród=car+dtìd=stuck|วันนี้รถติดมาก|wan-née ród-dtìd mâag|The traffic is terrible today.
rodpayaabaan|รถพยาบาล|ród-pá-yaa-baan|ambulance|ród=vehicle+pá-yaa-baan=nurse; to nurse|เรียกรถพยาบาลหน่อยครับ|rîag ród-pá-yaa-baan nòi khráb|Please call an ambulance.
rodken|รถเข็น|ród-kěn|trolley|ród=vehicle+kěn=push|ขอรถเข็นหน่อยครับ|kǒh ród-kěn nòi khráb|Could I have a trolley, please?|Also a pushchair, a wheelchair or a street food cart.
rodtua|รถทัวร์|ród-tua|long-distance coach|ród=vehicle+tua=tour (from English)|รถทัวร์ออกกี่โมงครับ|ród-tua òhg gèe mohng khráb|What time does the coach leave?`)},
{id:'hohng',parts:[{th:'ห้อง',rom:'hôhng',en:'room'}],
 about:'Most rooms are hôhng plus what you do in it or what it’s for.',
 words:words(`
hohngnaam|ห้องน้ำ|hôhng-náam|bathroom; toilet|hôhng=room+náam=water|ห้องน้ำอยู่ไหนครับ|hôhng-náam yùu nǎi khráb|Where’s the toilet, please?
hohngnohn|ห้องนอน|hôhng-nohn|bedroom|hôhng=room+nohn=sleep|มีกี่ห้องนอนครับ|mee gèe hôhng-nohn khráb|How many bedrooms does it have?
hohngkrua|ห้องครัว|hôhng-krua|kitchen|hôhng=room+krua=kitchen|ห้องครัวเล็กไปหน่อย|hôhng-krua lég bpai nòi|The kitchen is a bit small.
hohngnanglen|ห้องนั่งเล่น|hôhng-nâng-lên|living room|hôhng=room+nâng-lên=sit and relax|พ่ออยู่ในห้องนั่งเล่น|pôh yùu nai hôhng-nâng-lên|Dad’s in the living room.
hohngrian|ห้องเรียน|hôhng-rian|classroom|hôhng=room+rian=study|ครูอยู่ในห้องเรียน|kruu yùu nai hôhng-rian|The teacher is in the classroom.
hohngbprachum|ห้องประชุม|hôhng-bprà-chum|meeting room|hôhng=room+bprà-chum=hold a meeting|ห้องประชุมอยู่ชั้นสาม|hôhng-bprà-chum yùu chán sǎam|The meeting room is on the third floor.
hohnglohng|ห้องลอง|hôhng-lohng|fitting room|hôhng=room+lohng=try|ห้องลองอยู่ตรงไหนครับ|hôhng-lohng yùu dtrong nǎi khráb|Where’s the fitting room, please?
hohngwaang|ห้องว่าง|hôhng-wâang|vacant room|hôhng=room+wâang=free|มีห้องว่างไหมครับ|mee hôhng-wâang mái khráb|Do you have any rooms free?
hohngchugchoen|ห้องฉุกเฉิน|hôhng-chùg-chǒen|accident and emergency|hôhng=room+chùg-chǒen=emergency|ห้องฉุกเฉินไปทางไหนครับ|hôhng-chùg-chǒen bpai taang nǎi khráb|Which way is accident and emergency?`)},
{id:'tee',parts:[{th:'ที่',rom:'têe',en:'place; thing for'}],
 about:'Put têe in front of an action and you usually get the place where you do it, or the thing you do it with. A few words have a thing after têe instead.',
 words:words(`
teejohdrod|ที่จอดรถ|têe-jòhd-ród|parking space|têe=place+jòhd=park+ród=car|มีที่จอดรถไหมครับ|mee têe-jòhd-ród mái khráb|Is there anywhere to park?
teenohn|ที่นอน|têe-nohn|mattress; bed|têe=place+nohn=sleep|ที่นอนนุ่มมาก|têe-nohn nûm mâag|The mattress is very soft.
teenang|ที่นั่ง|têe-nâng|seat|têe=place+nâng=sit|มีที่นั่งว่างไหมครับ|mee têe-nâng wâang mái khráb|Are there any free seats?
teeyuu|ที่อยู่|têe-yùu|address|têe=place+yùu=be, live|ส่งที่อยู่มาหน่อยครับ|sòng têe-yùu maa nòi khráb|Send me the address, please.
teetamngaan|ที่ทำงาน|têe-tam-ngaan|workplace|têe=place+tam-ngaan=work|ที่ทำงานไกลบ้านมาก|têe-tam-ngaan glai bâan mâag|My workplace is a long way from home.
teechaad|ที่ชาร์จ|têe-cháad|charger|têe=thing for+cháad=charge|ขอยืมที่ชาร์จหน่อยครับ|kǒh yuem têe-cháad nòi khráb|Could I borrow a charger?
teebpoedkuad|ที่เปิดขวด|têe-bpòed-kùad|bottle opener|têe=thing for+bpòed=open+kùad=bottle|มีที่เปิดขวดไหมครับ|mee têe-bpòed-kùad mái khráb|Have you got a bottle opener?
teedin|ที่ดิน|têe-din|land|têe=place+din=soil|เขามีที่ดินเยอะ|káo mee têe-din yóe|He owns a lot of land.`)},
{id:'kwaam',parts:[{th:'ความ',rom:'kwaam',en:'-ness'},{th:'การ',rom:'gaan',en:'-ing'}],
 about:'These two turn words into things. As a rule, kwaam goes with qualities and feelings, and gaan goes with actions.',
 words:words(`
kwaamsug|ความสุข|kwaam-sùg|happiness|kwaam=-ness+sùg=happy|ขอให้มีความสุขนะครับ|kǒh hâi mee kwaam-sùg ná khráb|I hope you’ll be very happy.
kwaamrag|ความรัก|kwaam-rág|love|kwaam=-ness+rág=to love|เพลงนี้เกี่ยวกับความรัก|playng née gìaw-gàb kwaam-rág|This song is about love.
kwaamjing|ความจริง|kwaam-jing|truth|kwaam=-ness+jing=true|พูดความจริงเถอะ|pûud kwaam-jing tòe|Just tell the truth.
kwaamruu|ความรู้|kwaam-rúu|knowledge|kwaam=-ness+rúu=know|เขามีความรู้เยอะ|káo mee kwaam-rúu yóe|He knows a great deal.
kwaamkid|ความคิด|kwaam-kíd|idea; thought|kwaam=-ness+kíd=think|เป็นความคิดที่ดีครับ|bpen kwaam-kíd têe dee khráb|That’s a good idea.
kwaamfan|ความฝัน|kwaam-fǎn|dream|kwaam=-ness+fǎn=to dream|มันเป็นความฝันของผม|man bpen kwaam-fǎn kǒhng phǒm|It’s my dream.
gaanbaan|การบ้าน|gaan-bâan|homework|gaan=-ing; work+bâan=home|ยังไม่ได้ทำการบ้านเลย|yang mâi dâai tam gaan-bâan loei|I haven’t done my homework yet.|An older meaning: here gaan is “work”.
gaandoentaang|การเดินทาง|gaan-doen-taang|travelling|gaan=-ing+doen-taang=travel|การเดินทางใช้เวลานาน|gaan-doen-taang chái way-laa naan|The journey takes a long time.
gaanrian|การเรียน|gaan-rian|studying; studies|gaan=-ing+rian=study|การเรียนเป็นยังไงบ้าง|gaan-rian bpen yang-ngai bâang|How are your studies going?`)},
{id:'chaang',parts:[{th:'ช่าง',rom:'châang',en:'skilled worker'},{th:'นัก',rom:'nág',en:'person who does it a lot'},{th:'คน',rom:'khon',en:'person'}],
 about:'Three ways to name people by what they do. A châang works with their hands, a nág does it as a job or a serious interest, and khon is any person.',
 words:words(`
chaangfai|ช่างไฟ|châang-fai|electrician|châang=skilled worker+fai=electricity|เรียกช่างไฟมาดูหน่อย|rîag châang-fai maa duu nòi|Get an electrician to look at it.
changbpaa|ช่างประปา|châang-bprà-bpaa|plumber|châang=skilled worker+bprà-bpaa=mains water|ต้องเรียกช่างประปา|dtông rîag châang-bprà-bpaa|We’ll have to call a plumber.
chaangdtadphom|ช่างตัดผม|châang-dtàd-phǒm|barber; hairdresser|châang=skilled worker+dtàd-phǒm=cut hair|ช่างตัดผมคนนี้เก่งมาก|châang-dtàd-phǒm khon née gèng mâag|This barber is very good.
chaangpaab|ช่างภาพ|châang-pâab|photographer|châang=skilled worker+pâab=picture|พี่เขาเป็นช่างภาพ|pêe káo bpen châang-pâab|He’s a photographer.
nagrian|นักเรียน|nág-rian|pupil; school student|nág=person who does+rian=study|นักเรียนกลับบ้านแล้ว|nág-rian glàb bâan láew|The pupils have gone home.
nagrohng|นักร้อง|nág-róhng|singer|nág=person who does+róhng=sing|นักร้องคนนี้เสียงดีมาก|nág-róhng khon née sǐang dee mâag|This singer has a great voice.
nagtohngtiaw|นักท่องเที่ยว|nág-tôhng-tîaw|tourist|nág=person who does+tôhng-tîaw=travel for fun|ที่นี่นักท่องเที่ยวเยอะ|têe-nêe nág-tôhng-tîaw yóe|There are lots of tourists here.
khonkab|คนขับ|khon-kàb|driver|khon=person+kàb=drive|คนขับใจดีมาก|khon-kàb jai-dee mâag|The driver was very kind.
khonkai|คนไข้|khon-kâi|patient|khon=person+kâi=fever|วันนี้คนไข้เยอะมาก|wan-née khon-kâi yóe mâag|There are a lot of patients today.
khonkaai|คนขาย|khon-kǎai|seller|khon=person+kǎai=sell|ถามคนขายก่อน|tǎam khon-kǎai gòhn|Ask the seller first.`)},
{id:'raan',parts:[{th:'ร้าน',rom:'ráan',en:'shop'}],
 about:'Every shop, café and restaurant is ráan plus what it sells or does.',
 words:words(`
raanaahaan|ร้านอาหาร|ráan-aa-hǎan|restaurant|ráan=shop+aa-hǎan=food|แถวนี้มีร้านอาหารไหมครับ|tǎew-née mee ráan-aa-hǎan mái khráb|Is there a restaurant near here?
raangaafae|ร้านกาแฟ|ráan-gaa-fae|café|ráan=shop+gaa-fae=coffee|เจอกันที่ร้านกาแฟนะ|joe gan têe ráan-gaa-fae ná|See you at the café.
raankaaiyaa|ร้านขายยา|ráan-kǎai-yaa|pharmacy|ráan=shop+kǎai=sell+yaa=medicine|ร้านขายยาปิดกี่โมงครับ|ráan-kǎai-yaa bpìd gèe mohng khráb|What time does the pharmacy close?
raanguaydtiaw|ร้านก๋วยเตี๋ยว|ráan-gǔay-dtǐaw|noodle shop|ráan=shop+gǔay-dtǐaw=noodles|ร้านก๋วยเตี๋ยวร้านนี้อร่อยมาก|ráan-gǔay-dtǐaw ráan née à-ròi mâag|This noodle shop is really good.
raandtadphom|ร้านตัดผม|ráan-dtàd-phǒm|barber’s; hairdresser’s|ráan=shop+dtàd-phǒm=cut hair|วันนี้ร้านตัดผมปิด|wan-née ráan-dtàd-phǒm bpìd|The barber’s is closed today.
raannangsue|ร้านหนังสือ|ráan-nǎng-sǔe|bookshop|ráan=shop+nǎng-sǔe=book|ร้านหนังสืออยู่ชั้นสอง|ráan-nǎng-sǔe yùu chán sǒng|The bookshop is on the second floor.
raansagpaa|ร้านซักผ้า|ráan-ság-pâa|laundry|ráan=shop+ság-pâa=wash clothes|แถวนี้มีร้านซักผ้าไหมครับ|tǎew-née mee ráan-ság-pâa mái khráb|Is there a laundry near here?
raandohgmai|ร้านดอกไม้|ráan-dòhg-mái|flower shop|ráan=shop+dòhg-mái=flower|ร้านดอกไม้อยู่ข้างวัด|ráan-dòhg-mái yùu kâang wád|The flower shop is next to the temple.`)},
{id:'krueang',parts:[{th:'เครื่อง',rom:'krûeang',en:'machine; set of things'}],
 about:'Usually a machine, followed by what it does. In a few words it means a set of things instead.',
 words:words(`
krueangsagpaa|เครื่องซักผ้า|krûeang-ság-pâa|washing machine|krûeang=machine+ság-pâa=wash clothes|เครื่องซักผ้าเสียครับ|krûeang-ság-pâa sǐa khráb|The washing machine is broken.
krueangbin|เครื่องบิน|krûeang-bin|plane|krûeang=machine+bin=fly|เครื่องบินออกกี่โมงครับ|krûeang-bin òhg gèe mohng khráb|What time does the plane leave?
krueangbpan|เครื่องปั่น|krûeang-bpàn|blender|krûeang=machine+bpàn=spin, blend|เครื่องปั่นเสียงดังมาก|krûeang-bpàn sǐang dang mâag|The blender is very loud.
krueangchong|เครื่องชงกาแฟ|krûeang-chong-gaa-fae|coffee machine|krûeang=machine+chong=brew+gaa-fae=coffee|ที่ทำงานมีเครื่องชงกาแฟ|têe-tam-ngaan mee krûeang-chong-gaa-fae|There’s a coffee machine at work.
krueangkidlayg|เครื่องคิดเลข|krûeang-kíd-lâyg|calculator|krûeang=machine+kíd=think+lâyg=number|ขอยืมเครื่องคิดเลขหน่อยครับ|kǒh yuem krûeang-kíd-lâyg nòi khráb|Could I borrow a calculator?
krueangduem|เครื่องดื่ม|krûeang-dùem|drinks|krûeang=set of things+dùem=drink|รับเครื่องดื่มอะไรดีคะ|ráb krûeang-dùem à-rai dee khá|What would you like to drink?
krueangkian|เครื่องเขียน|krûeang-kǐan|stationery|krûeang=set of things+kǐan=write|เครื่องเขียนอยู่ชั้นสอง|krûeang-kǐan yùu chán sǒng|Stationery is on the second floor.
krueangbprung|เครื่องปรุง|krûeang-bprung|seasonings|krûeang=set of things+bprung=season|เครื่องปรุงอยู่บนโต๊ะ|krûeang-bprung yùu bon dtó|The seasonings are on the table.`)},
{id:'dtuu',parts:[{th:'ตู้',rom:'dtûu',en:'cupboard; cabinet'}],
 about:'Anything like a cupboard or a big box you put things in or get things out of.',
 words:words(`
dtuuyen|ตู้เย็น|dtûu-yen|fridge|dtûu=cupboard+yen=cold|นมอยู่ในตู้เย็น|nom yùu nai dtûu-yen|The milk is in the fridge.
dtuusueapaa|ตู้เสื้อผ้า|dtûu-sûea-pâa|wardrobe|dtûu=cupboard+sûea-pâa=clothes|แขวนไว้ในตู้เสื้อผ้า|kwǎen wái nai dtûu-sûea-pâa|Hang it in the wardrobe.
dtuubplaa|ตู้ปลา|dtûu-bplaa|fish tank|dtûu=cabinet+bplaa=fish|ต้องล้างตู้ปลาแล้ว|dtông láang dtûu-bplaa láew|The fish tank needs cleaning.
dtuujodmaai|ตู้จดหมาย|dtûu-jòd-mǎai|letterbox|dtûu=cabinet+jòd-mǎai=letter|ในตู้จดหมายไม่มีอะไร|nai dtûu-jòd-mǎai mâi mee à-rai|There’s nothing in the letterbox.
dtuuatm|ตู้เอทีเอ็ม|dtûu-ay-tee-em|cash machine|dtûu=cabinet+ay-tee-em=ATM|แถวนี้มีตู้เอทีเอ็มไหมครับ|tǎew-née mee dtûu-ay-tee-em mái khráb|Is there a cash machine near here?
tuukaai|ตู้ขายตั๋ว|dtûu-kǎai-dtǔa|ticket machine|dtûu=cabinet+kǎai=sell+dtǔa=ticket|ซื้อที่ตู้ขายตั๋วได้เลย|súe têe dtûu-kǎai-dtǔa dâai loei|You can buy one at the ticket machine.
dtuunangsue|ตู้หนังสือ|dtûu-nǎng-sǔe|bookcase|dtûu=cupboard+nǎng-sǔe=book|ตู้หนังสือเต็มแล้ว|dtûu-nǎng-sǔe dtem láew|The bookcase is full.
dtuuchae|ตู้แช่|dtûu-châe|drinks chiller (in a shop)|dtûu=cabinet+châe=keep chilled; soak|น้ำอยู่ในตู้แช่|náam yùu nai dtûu-châe|The water is in the chiller.`)},
{id:'naa',parts:[{th:'หน้า',rom:'nâa',en:'face; front; season; page'}],
 about:'A face, the front of something, a page or a time of year. The other part tells you which.',
 words:words(`
naarohn|หน้าร้อน|nâa-róhn|hot season|nâa=season+róhn=hot|หน้าร้อนปีนี้ร้อนมาก|nâa-róhn bpee née róhn mâag|This year’s hot season is really hot.
naafon|หน้าฝน|nâa-fǒn|rainy season|nâa=season+fǒn=rain|หน้าฝนต้องมีร่ม|nâa-fǒn dtông mee rôm|You need an umbrella in the rainy season.
naanaao|หน้าหนาว|nâa-nǎao|cool season|nâa=season+nǎao=cold|หน้าหนาวอากาศดี|nâa-nǎao aa-gàad dee|The weather is lovely in the cool season.
naabaan|หน้าบ้าน|nâa-bâan|in front of the house|nâa=front+bâan=house|จอดหน้าบ้านได้เลย|jòhd nâa-bâan dâai loei|You can park in front of the house.
kaangnaa|ข้างหน้า|kâang-nâa|up ahead; in front|kâang=side+nâa=front|จอดข้างหน้าครับ|jòhd kâang-nâa khráb|Stop just up ahead, please.
naajoh|หน้าจอ|nâa-joh|screen|nâa=front+joh=screen|หน้าจอแตกแล้ว|nâa-joh dtàeg láew|The screen has cracked.
naadtaa|หน้าตา|nâa-dtaa|looks; appearance|nâa=face+dtaa=eye|เขาหน้าตาดีมาก|káo nâa-dtaa dee mâag|He’s very good-looking.
naamaa|หน้าม้า|nâa-máa|fringe (hair)|nâa=face+máa=horse|ตัดหน้าม้าด้วยไหมคะ|dtàd nâa-máa dûay mái khá|Shall I cut your fringe too?
naaraeg|หน้าแรก|nâa-râeg|first page|nâa=page+râeg=first|ดูหน้าแรกก่อน|duu nâa-râeg gòhn|Look at the first page first.`)},
{id:'kohng',parts:[{th:'ของ',rom:'kǒhng',en:'things'}],
 about:'Things of one kind: things to eat, things to play with, things to give.',
 words:words(`
kohnggin|ของกิน|kǒhng-gin|things to eat|kǒhng=things+gin=eat|ซื้อของกินมาเยอะเลย|súe kǒhng-gin maa yóe loei|I’ve bought lots of things to eat.
kohngkwan|ของขวัญ|kǒhng-kwǎn|present; gift|kǒhng=things+kwǎn=spirit; morale|ซื้อของขวัญให้แม่|súe kǒhng-kwǎn hâi mâe|I’m buying a present for Mum.
kohngfaag|ของฝาก|kǒhng-fàag|small gift from a trip|kǒhng=things+fàag=leave with someone|มีของฝากมาให้|mee kǒhng-fàag maa hâi|I’ve brought you something from my trip.
kohnglen|ของเล่น|kǒhng-lên|toy|kǒhng=things+lên=play|เก็บของเล่นด้วยนะ|gèb kǒhng-lên dûay ná|Put your toys away, please.
kohngwaan|ของหวาน|kǒhng-wǎan|dessert|kǒhng=things+wǎan=sweet|รับของหวานไหมคะ|ráb kǒhng-wǎan mái khá|Would you like dessert?
kohngsod|ของสด|kǒhng-sòd|fresh food|kǒhng=things+sòd=fresh|ของสดอยู่ข้างใน|kǒhng-sòd yùu kâang-nai|The fresh food is inside.
kohnggao|ของเก่า|kǒhng-gào|old things; antiques|kǒhng=things+gào=old|ร้านนี้ขายของเก่า|ráan née kǎai kǒhng-gào|This shop sells old things.
kohngtae|ของแท้|kǒhng-táe|the real thing, not a fake|kǒhng=things+táe=genuine|ของแท้ไหมครับ|kǒhng-táe mái khráb|Is it genuine?`)},
];
(MORE.gloss??=[]).push(MORE.families.flatMap(f=>[...f.parts,...f.words]).map(w=>`${w.rom}|${w.th}|${w.en}`).join('\n'));
}
(MORE.gloss??=[]).push(`nág|นัก|person who does something a lot or as a job
châo|เช่า|rent; hire
tǎew-née|แถวนี้|around here
láang|ล้าง|wash; clean
kâang-nai|ข้างใน|inside
dtàeg|แตก|crack; break`);
