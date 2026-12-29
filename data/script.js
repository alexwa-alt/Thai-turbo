// CONTENT ONLY for "Reading practice" (src/43-script-more.js).
// new: signs nobody has met anywhere else in the game. Thai | romanised | English | place | lettering | wrong readings. Rows as in signs.js.
//   A sign is shown once and never again, so don't reuse one from signs.js, a word list or a story. tests/script2.js checks that.
// look: pairs that are easy to mix up, commonest first. skip: words whose usual sound is longer or shorter than they are spelt, so three spoken versions side by side would give the answer away. เห็น is there because its other versions can be read two ways.
MORE.script={new:`
ต้มปลา|dtôm bplaa|fish soup|food|m|dtâam bplaa,dtôm bpee
ร้านอร่อย|ráan à-ròi|a place with good food|food|n|ráan rao,naan à-ròi
ร้านไก่ย่าง|ráan gài yâang|grilled chicken shop|food|b|ráan gài yaang,naan gài yâang
ร้านนวด|ráan nûad|massage shop|massage|w|ráan mûad,naan nûad
แกงไก่|gaeng gài|chicken curry|food|k|gayng gài,gaeng glai
ไข่ดาว|kài daao|fried egg|food|m|kài dtaao,gài daao
ขายส่ง|kǎai sòng|sold wholesale|market|r|kàai sòng,kǎai long
แกงส้ม|gaeng sôm|sour curry|food|k|gaeng lom,gayng sôm
หมูกรอบ|mǔu gròhb|crispy pork|food|m|nǔu gròhb,mǔu glòhb
หมูย่าง|mǔu yâang|grilled pork|food|m|mǔu yaang,nǔu yâang
สวนหลวง|sǔan lǔang|Suan Luang, a district of Bangkok|taxi|b|sǎan lǔang,sǔan lohng
ห้องเย็น|hôhng yen|cold room|super|b|tóhng yen,hôhng bpen
บันได|ban-dai|stairs|mall|g|bâan dai,bpan-dai
ข้าวมันไก่|kâaw man gài|rice with poached chicken|food|n|kâaw nan gài,kàaw man gài
ทางเท้า|taang-táao|pavement|town|b|haang-táao,taang-hâao
ข้าวผัดปู|kâaw pàd bpuu|crab fried rice|food|m|kâaw pád buu,kàaw pàd bpaa
จอดรับส่ง|jòhd ráb sòng|stop here to drop off or pick up|hospital|b|wôhd ráb sòng,jòhd lób sòng
สนามบิน|sà-nǎam-bin|airport|taxi|g|sà-nǎam-bpin,sà-mǎan-bin
ทางเดิน|taang-doen|walkway|bts|g|taang-dtoen,haang-doen
หนังสือมือสอง|nǎng-sǔe mue sǒhng|second-hand books|mall|w|nǎng-sǔe mee sǒhng,mǎng-sǔe mue sǒhng
พื้นเปียก|púen bpìag|wet floor|mall|r|fúen bpìag,púen bìag
ชาเขียว|chaa kǐaw|green tea|cafe|k|kaa kǐaw,chaa chǐaw
ชามะนาว|chaa má-naao|iced lime tea|cafe|k|kaa má-naao,chaa má-maao
ห้องประชุม|hôhng bprà-chum|meeting room|immig|b|hôhng brà-chum,tóhng bprà-chum
น้ำส้ม|nám-sôm|orange juice|super|m|nám-lom,mám-sôm
แจ้งของหาย|jâeng kǒhng hǎai|report lost property|bts|g|jâeng kǒhng kǎai,wâeng kǒhng hǎai
เปิดทุกวัน|bpòed túg wan|open every day|pharm|r|bòed túg wan,bpòed hùg wan
สุนัขดุ|sù-nág dù|beware: fierce dog|condo|r|sù-nág duu,lù-nág dù
ร้านตัดผม|ráan dtàd-phǒm|barber|salon|b|ráan dàd-phǒm,naan dtàd-phǒm
ร้านหนังสือ|ráan nǎng-sǔe|bookshop|mall|w|ráan nǎng-sěe,ráan mǎng-sǔe
โรงหนัง|rohng-nǎng|cinema|mall|n|rohng-mǎng,dtohng-nǎng
โปรดเงียบ|bpròhd ngîab|quiet, please|hospital|b|bròhd ngîab,bpròhd yîab
ที่นั่งสำรอง|têe-nâng sǎm-rohng|priority seat|bts|b|têe-nâng lǎm-rohng,hêe-nâng sǎm-rohng
โอนเงิน|ohn ngoen|money transfers|bank|g|ohm ngoen,oen ngoen
สวนสัตว์|sǔan-sàd|zoo|taxi|g|sǎan-sàd,sǔan-sùd
ติดต่อสอบถาม|dtìd-dtòh sòhb-tǎam|enquiries|immig|b|dìd-dtòh sòhb-tǎam,dtìd-dtòh lôhb-tǎam
สำนักงาน|sǎm-nág-ngaan|office|condo|b|sǎm-mág-ngaan,lam-nág-ngaan
ไอศกรีม|ai-sà-greem|ice cream|cafe|n|ai-kà-greem,ai-sà-kreem
ลดพิเศษ|lód pí-sàyd|special discount|super|r|lód pí-kàyd,sòd pí-sàyd
เขตปลอดบุหรี่|kàyd bplòhd bù-rèe|no-smoking area|mall|g|chàyd bplòhd bù-rèe,kàyd blòhd bù-rèe
ไปรษณีย์|bprai-sà-nee|post office|town|r|brai-sà-nee,bprai-sà-tee
หญิง|yǐng|women|mall|g|nǐng,hǐng
ห้องน้ำหญิง|hôhng-náam yǐng|women’s toilet|guest|p|hôhng-náam nǐng,tóhng-náam yǐng
ขออภัย|kǒh à-pai|sorry for the trouble|bts|b|kǒh à-tai,chǒh à-pai
ปิดซ่อม|bpìd sôhm|closed for repairs|gym|p|bpìd chôhm,bìd sôhm
ร้านซักรีด|ráan ság-rêed|laundry shop|town|b|ráan chág-rêed,ráan ság-lêed
ทางออกฉุกเฉิน|taang òhg chùg-chǒen|emergency exit|mall|g|taang òhg nùg-chǒen,haang òhg chùg-chǒen
กาแฟเย็น|gaa-fae yen|iced coffee|cafe|k|gaa-pae yen,gaa-fae bpen
แถมฟรี|tǎem free|free with your purchase|super|r|tǎem pree,gaem free
ทางหนีไฟ|taang něe fai|fire escape|condo|g|taang něe pai,haang něe fai
สถานีรถไฟ|sà-tǎa-nee ród-fai|railway station|taxi|b|sà-gaa-nee ród-fai,sà-tǎa-nee ród-pai
รับฝากของ|ráb fàag kǒhng|bags kept here|mall|p|ráb pàag kǒhng,ráb fàag chǒhng
ฝากเงิน|fàag ngoen|pay in money|bank|g|pàag ngoen,fàag ngeen
ระวังฝุ่น|rá-wang fùn|mind the dust|garage|r|rá-wang pùn,lá-wang fùn
ก๋วยเตี๋ยวเรือ|gǔay-dtǐaw ruea|boat noodles|food|n|gǔay-dǐaw ruea,gǔay-dtǐaw suea
โจ๊กหมู|jóhg mǔu|rice porridge with pork|food|m|jòhg mǔu,jóhg nǔu
สนามกีฬา|sà-nǎam gee-laa|sports ground|gym|g|sà-nǎam gee-paa,sà-mǎan gee-laa
ห้ามติดโฆษณา|hâam dtìd kôhd-sà-naa|no posters|bts|r|hâam dtìd môhd-sà-naa,hâam dìd kôhd-sà-naa
ติ่มซำฮ่องกง|dtìm-sam hôhng-gong|Hong Kong dim sum|food|n|dtìm-sam òhng-gong,dìm-sam hôhng-gong
ผิดกฎหมาย|pìd gòd-mǎai|against the law|immig|r|pìd gòn-mǎai,fìd gòd-mǎai
สอนภาษาอังกฤษ|sǒhn paa-sǎa ang-grìd|English lessons|town|b|sǒhn taa-sǎa ang-grìd,sǒhn paa-bǎa ang-grìd
ลานกรีฑา|laan gree-taa|running track|gym|b|laan gree-maa,saan gree-taa
ศูนย์วัฒนธรรม|sǔun wád-tá-ná-tam|cultural centre|bts|g|kǔun wád-tá-ná-tam,sǔun wád-dtà-ná-tam
ปฏิทินปีใหม่|bpà-dtì-tin bpee mài|new year calendars|mall|r|bpà-tì-tin bpee mài,bpà-dtì-hin bpee mài
`.trim().split('\n').map(r=>{const [th,rom,en,at,look,no]=r.split('|');return {th,rom,en,at,look,no:no.split(',')}}),
look:'ดต บป นม ผพ ขช คด ถภ ชซ พฟ ผฝ ฟฝ ศค ษบ สล รธ หท ฉน ฐธ ญณ อฮ ฆม ฬพ ฑท ฎฏ ฤถ ฒต ฌณ'.split(' '),
skip:'น้ำ ได้ ไม้ เช้า เท้า เก้า ท่าน ก็ ไหม ไหว้ เปล่า ต้อง ส้อม ช้อน หน่อย ค่อย แน่น แล้ว เห็น'.split(' ')};
(MORE.gloss??=[]).push(`
sà-nǎam|สนาม|field; ground
sà-nǎam-bin|สนามบิน|airport
púen|พื้น|floor
lǔang|หลวง|royal; great
ban-dai|บันได|stairs
taang-táao|ทางเท้า|pavement
taang-doen|ทางเดิน|walkway
sǒhng|สอง|second; two
jâeng|แจ้ง|report; tell
sù-nág|สุนัข|dog (the polite word)
rohng-nǎng|โรงหนัง|cinema
bpròhd|โปรด|please (on signs)
têe-nâng|ที่นั่ง|seat
sǎm-rohng|สำรอง|reserved; spare
sǔan-sàd|สวนสัตว์|zoo
dtìd-dtòh|ติดต่อ|contact
sǎm-nág-ngaan|สำนักงาน|office
ai-sà-greem|ไอศกรีม|ice cream
kàyd|เขต|area; zone
bplòhd|ปลอด|free from
bprai-sà-nee|ไปรษณีย์|post
yǐng|หญิง|woman
à-pai|อภัย|forgive
ság-rêed|ซักรีด|laundry; wash and iron
kôhd-sà-naa|โฆษณา|advertisement
dtìm-sam|ติ่มซำ|dim sum
hôhng-gong|ฮ่องกง|Hong Kong
wád-tá-ná-tam|วัฒนธรรม|culture
`);
