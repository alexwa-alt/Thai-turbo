// Signs to read: Thai | romanised | English | place | lettering | wrong readings. Signs with the same meaning share the same English, so the progress check never offers both.
// Lettering: g station sign, b road or office sign, r warning or sale, w carved wood, n lit up at night, m marker pen on card, k chalkboard, p paper notice
// Written without spaces, as on the sign. Every symbol must be one that game/words.js teaches, or nobody will ever be shown the sign.
MORE.signs=`
นม|nom|milk|cafe|k|lom,nóg,yom
นก|nóg|birds|market|m|nom,gòg,nôhg
มีด|mêed|knives|market|m|rêed,mâag,mee
ดีมาก|dee mâag|very good (a button for rating the service)|immig|p|dtee mâag,mee mâag
ลด|lód|reduced|mall|r|ród,lom,long
ปลา|bplaa|fish|market|m|bpaa,laa,dtaa
ตาก|dtàag|Tak, a province in the north|taxi|b|bpàag,dtaa,mâag
ตลาด|dtà-làad|market|market|w|dtà-lòhd,dtà-lòg
ตลาดปลา|dtà-làad bplaa|fish market|market|b|dtà-làad yaa,dtà-lòhd bpee
ไตปลา|dtai-bplaa|fish-innards sauce, for a hot southern curry|market|m|dtaa bplaa,kài bplaa
น่าน|nâan|Nan, a province in the north|taxi|b|nâa,mâan,nân
ม่าน|mâan|curtains|mall|w|nâan,bâan,mâag
ไก่|gài|chicken|food|m|kài,bpai,gàe
ตราด|dtràad|Trat, a province in the east|taxi|b|dtà-làad,dtàag,dtraa
ยา|yaa|medicine|pharm|g|yaai,naa,dtaa
ยาดม|yaa-dom|nasal inhaler|pharm|p|yaa-lom,yaa dam
ยาลดกรด|yaa lód gròd|antacid, for an upset stomach|pharm|p|yaa lód kâi,yaa lód ùan
ออก|òhg|way out|super|g|òg,bòhg,ròhg
อร่อย|à-ròi|delicious|food|n|à-rai,rói,nói
ยาอม|yaa om|throat lozenges|pharm|p|yaa-dom,yaa-lom
ร้อน|róhn|hot|cafe|k|ráan,nohn,gòhn
ดอกไม้|dòhg-mái|flowers|market|w|dtôn-mái,nòh-mái
ต้นไม้|dtôn-mái|plants|market|m|dòhg-mái,nòh-mái
ร้านดอกไม้|ráan dòhg-mái|flower shop|market|w|ráan dtôn-mái,bâan dòhg-mái
ร้านยา|ráan yaa|pharmacy|pharm|g|ráan chaa,bâan yaai,ráan yaang
ไก่ต้ม|gài dtôm|boiled chicken|food|m|kài dtôm,gài gròhb
ปลาร้า|bplaa-ráa|fermented fish|market|m|bplaa yâang,bplaa nâa
ลง|long|way down|bts|g|lom,lód,ngong
ยาง|yaang|tyres|garage|b|yaa,yaao,naang
ตรายาง|dtraa-yaang|rubber stamps|market|w|dtaa-raang,ráan yaang
ไก่ย่าง|gài yâang|grilled chicken|food|n|kài yâang,gài dtôm
ปลาย่าง|bplaa yâang|grilled fish|food|m|bpàa yaang,bplaa-ráa
บางนา|baang-naa|Bang Na, an area and BTS station|bts|b|bâan naa,baang-bua,baang-yai
บางบอน|baang-bohn|Bang Bon, a district|taxi|b|baang-mód,baang-bua
บางกอกน้อย|baang-gòhg-nói|Bangkok Noi, a district|taxi|b|baang-gòhg-yài,bâan nôhg nói
บ่อตกปลา|bòh dtòg bplaa|fishing pond|farm|m|bòh líang bplaa,bòh dàg bplaa
ไก่อบ|gài òb|roast chicken|super|p|kài òb,gài gròhb,gài dtôm
ว่าง|wâang|free; not in use|mall|g|bâang,yâang,wâa
ไม่ว่าง|mâi wâang|busy; in use|mall|r|mâi yâang,mâi wǎan
นวด|nûad|massage|massage|n|bpùad,dùan,ùad
กล้วย|glûay|bananas|market|m|dûay,glua
ยาแก้ปวด|yaa-gâe-bpùad|painkillers|pharm|p|yaa-gâe-ai,yaa-gâe-páe
เปลี่ยนยาง|bplìan yaang|tyres changed|garage|b|bplìan taang,bpà yaang
เตารีด|dtao-rêed|irons|super|p|dtao-òb,dtao-tàan
เบเกอรี่|bay-goe-rêe|bakery|cafe|w|bàed-dtoe-rêe,kae-loh-rêe
ขาย|kǎai|for sale|condo|r|kǎaw,kǎa,yaai
ขายดี|kǎai dee|selling well|cafe|k|kǎai yaa,kǎaw dee
ร้านขายยา|ráan kǎai yaa|pharmacy|pharm|g|ráan kǎai chaa,ráan kǎai yaang
เข้า|kâo|way in|super|g|kâaw,kài,gào
ขาเข้า|kǎa kâo|arrivals; into town|taxi|b|kǎa òhg,kǎai kâaw
ขาออก|kǎa òhg|departures; out of town|taxi|b|kǎa kâo,kǎai òhg
ไข่|kài|eggs|market|m|gài,kǎai,kâo
ไข่ต้ม|kài dtôm|boiled eggs|food|k|gài dtôm,kài-daao
ไข่เยี่ยวม้า|kài-yîaw-máa|century eggs (dark preserved eggs)|super|p|kài jiaw mǔu,kài-daao mǔu
ข้าวต้ม|kâaw-dtôm|rice soup|food|n|kâaw bplào,kâaw mòg
ข้าวเปล่า|kâaw bplào|plain rice|food|k|kâaw-dtôm,kâaw gào
ขนม|kà-nǒm|snacks and sweets|super|b|kà-nàad,kà-nǔn
ขายบ้าน|kǎai bâan|house for sale|hdoor|r|glàb bâan,kâo bâan
ขายด่วน|kǎai dùan|for sale, urgent|condo|r|sòng dùan,kǎai dee
ขายแล้ว|kǎai láew|sold|condo|r|kâo láew,kǎai maew
แว่นตา|wâen-dtaa|glasses|mall|b|waew-dtaa,wâa dtaa
แบตเตอรี่|bàed-dtoe-rêe|batteries|garage|r|bay-goe-rêe,lóhd-dtoe-rêe
ยาแก้ไอ|yaa-gâe-ai|cough medicine|pharm|p|yaa-gâe-bpùad,yaa-gâe-páe
ปู|bpuu|crab|market|m|duu,nguu,bpee
ดูดวง|duu duang|fortune telling|market|n|duu daao,duu dtua
ลูกอม|lûug-om|boiled sweets|super|p|lûug óhd,lûug mǎa
สด|sòd|fresh|market|m|sòb,mòd,lód
นมสด|nom sòd|fresh milk|cafe|k|nom mòd,nom yen
ปลาสด|bplaa sòd|fresh fish|market|m|bplaa mòd,bplaa sôm
ตลาดสด|dtà-làad sòd|fresh-food market|market|b|dtà-làad nád,dtà-làad náam
ส้ม|sôm|oranges|market|m|sôhm,sòng
ส่งด่วน|sòng dùan|express delivery|condo|r|kǎai dùan,sùan dtua
สายสีแดง|sǎai sěe daeng|the Red Line|bts|r|sǎai sěe tohng,sǎai sěe dam
สายสีเขียว|sǎai sěe kǐaw|the Green Line|bts|g|sǎai sěe tohng,sǎai sěe kǎaw
สยาม|sà-yǎam|Siam, an area and BTS station|bts|b|sà-nǎam,sǎam,sà-mǎi
สีลม|sěe-lom|Si Lom, a road|bts|b|sěe sôm,sěe dam
ไส้กรอก|sâi-gròhg|sausages|super|p|sâi-grohng,sài gròhb
เสีย|sǐa|out of order|condo|p|sǔea,sǐang,sěe
หมด|mòd|sold out|food|k|sòd,lód,hòd
ห้ามเข้า|hâam kâo|no entry|hospital|r|hâam kǎai,hâam jàb
ห้ามรบกวน|hâam rób-guan|do not disturb|condo|r|hâam róhng playng,hâam róhng hâi
หมูสด|mǔu sòd|fresh pork|market|m|mǔu sàb,mǔu yâang
หมูแดง|mǔu daeng|red roast pork|food|w|mǔu yâang,mǔu dêng
ห้องว่าง|hôhng wâang|rooms available|condo|g|kǒhng-wâang,hôhng lâang
ห้องยา|hôhng yaa|where the hospital gives out medicine|hospital|g|hôhng yài,hôhng-náam
อาหาร|aa-hǎan|food|super|b|aa-kaan,tá-hǎan
ร้านอาหาร|ráan aa-hǎan|restaurant|food|w|raai-gaan aa-hǎan,jaan aa-hǎan
รายการอาหาร|raai-gaan aa-hǎan|menu|food|k|ráan aa-hǎan,raai-ngaan aa-hǎan
ขนมหวาน|kà-nǒm wǎan|desserts|cafe|k|kà-nǒm jeen,kà-nǒm-bpang
ห้ามเลี้ยวขวา|hâam líaw kwǎa|no right turn|taxi|r|hâam líaw sáai,hâam líang kwaai
สายไหม|sǎai-mǎi|candyfloss|market|n|sǔay mái,sài mái
ข้าวเหนียว|kâaw-nǐaw|sticky rice|market|m|kâaw kǐaw,kâaw gào
รับบัตร|ráb bàd|take a ticket (going into a car park)|mall|b|ráb dtàd,gèb bàd
ตัดแว่น|dtàd wâen|glasses made|mall|b|dtàd phǒm,dtàd sùud
ตลาดนัด|dtà-làad nád|street market held on set days|market|n|dtà-làad náam,dtà-làad sòd
อาหารตามสั่ง|aa-hǎan dtaam sàng|food cooked to order|food|r|aa-hǎan sǎam yàang,aa-hǎan dtaam wan
สั่งกลับบ้าน|sàng glàb bâan|order to take away|cafe|k|sòng glàb bâan,nâng glâi bâan
หน้ากากอนามัย|nâa-gàag à-naa-mai|face masks|pharm|p|pâa à-naa-mai,nâa-gàag dam-náam
ทางออก|taang òhg|way out|bts|g|taang kâo,taang yâeg
ทางเข้า|taang kâo|way in|temple|g|taang òhg,taang gào,taang kwǎa
ทางลง|taang long|way down|bts|g|taang dtrong,taang kûen
ทางม้าลาย|taang-máa-laai|zebra crossing|taxi|b|taang maa bâan,taang maa dtà-làad
ทองหล่อ|tohng-lòh|Thong Lo, an area and BTS station|bts|b|klohng-dtoei,sǒng lóh
ร้านทอง|ráan tohng|gold shop|market|r|ráan dohng,ráan kǒhng
นวดไทย|nûad tai|Thai massage|massage|w|nûad táao,nûad lài
ทางด่วน|taang-dùan|expressway|taxi|b|taang dtan,taang doen
สั่งที่นี่|sàng têe-nêe|order here|cafe|k|sòng têe-nêe,nâng têe-nêe
เย็น|yen|iced|cafe|k|bpen,len,hěn
เต็ม|dtem|full|mall|r|kem,dtôm,dèg
เห็ด|hèd|mushrooms|market|m|bpèd,hěn,dèg
นมเย็น|nom yen|iced pink milk|cafe|k|nom sòd,lom yen
เส้นเล็ก|sên lég|thin rice noodles|kitchen|k|sên yài,sên mèe
ลดราคา|lód raa-kaa|sale: prices cut|mall|r|kûen raa-kaa,bòhg raa-kaa
ค่าเข้า|kâa kâo|entrance fee|temple|w|kǎa kâo,kâa-châo
คลองเตย|klohng-dtoei|Khlong Toei, a district|bts|b|klohng-dtan,klohng-sǎan
รับสมัครงาน|ráb sà-màg ngaan|staff wanted|cafe|r|ráb jàd ngaan,ráb sà-màg rian
เค้ก|kég|cake|cafe|w|kem,lég,dèg
แคบหมู|kâeb-mǔu|pork crackling|market|m|kǎa mǔu,kâaw mǔu
ขยะ|kà-yà|rubbish|condo|g|rá-yá,kà-nǒm,chá-ná
ประตู|bprà-dtuu|gate; door|bts|b|bprà-gan,bprà-maan
มะม่วง|má-mûang|mangoes|market|m|má-naao,sěe mûang
มะนาว|má-naao|limes|market|m|mâi nǎao,má-práao
มะละกอ|má-lá-goh|papaya|market|m|má-gòhg,má-lí
ระวัง|rá-wang|be careful|condo|r|rá-kang,rá-yohng,rá-wàang
ระวังพื้นต่างระดับ|rá-wang púen dtàang rá-dàb|careful: uneven floor|bts|r|rá-wang púen lûen,rá-wang taang dtàang bprà-têed
จองแล้ว|johng láew|reserved|food|p|jòhd láew,jàai láew
ห้ามจอด|hâam jòhd|no parking|condo|r|hâam johng,hâam jàb
จุดรับส่ง|jùd ráb sòng|pick-up and drop-off point|hospital|b|jòhd láew sòng,jàd sòng dùan
จ่ายยา|jàai yaa|medicines given out here|clinic|g|jàai láew,hǎa yaa
อาหารเจ|aa-hǎan jay|food with no meat, for the vegetarian festival|food|r|aa-hǎan jeen,aa-hǎan yen
ใหม่|mài|new|mall|r|hâi,nǎi,yài
ใส่ไข่|sài kài|with an egg|food|m|sài gài,kǎai kài
ห้ามใส่กางเกงขาสั้น|hâam sài gaang-gayng kǎa sân|no shorts|temple|r|hâam sài gaang-gayng kǎa yaao,hâam sài gaang-gayng yeen
สินค้าใหม่|sǐn-káa mài|new products|super|r|sǐn-káa mòd,sǐn-káa tai
เปิด|bpòed|open|cafe|g|bpìd,gòed
ปิด|bpìd|closed|cafe|r|bpòed,dtìd
คลินิก|klí-nìg|clinic|clinic|g|bpìg-níg,klaa-sìg
บัตรคิว|bàd-kiw|queue tickets|bank|b|dtàd kiw,bàd dtem
แลกเงิน|lâeg ngoen|money changed|bank|b|jàeg ngoen,jàai ngoen
จ่ายเงิน|jàai ngoen|pay here|super|b|dâai ngoen,lâeg ngoen
ห้ามทิ้งขยะ|hâam tíng kà-yà|no dumping rubbish|condo|r|hâam gèb kà-yà,hâam tíng kà-nǒm
เงินสด|ngoen-sòd|cash|super|p|ngoen mòd,ngoen-duean
ล้างมือ|láang mue|wash your hands|hospital|b|láang mǔu,láang mêed
เครื่องดื่ม|krûeang-dùem|drinks|cafe|k|krûeang-bin,krûeang-bpàn
ระวังลื่น|rá-wang lûen|careful: slippery|super|r|rá-wang lûead,rá-wang ruea
ท่าเรือ|tâa-ruea|pier|taxi|b|tâa ród,hǎa ruea
เสื้อยืด|sûea-yûed|T-shirts|mall|m|sǔea yuen,sûea yeen
เนื้อย่าง|núea yâang|grilled beef|food|n|mǔu yâang,núea nûm
ตรวจคนเข้าเมือง|dtrùad khon kâo mueang|immigration|immig|b|dtrùad kǒhng kâo mueang,dtam-rùad nai mueang
พักเที่ยง|pág tîang|closed for lunch|immig|p|pàg yâang,pág têe-nêe
ห้ามพิง|hâam ping|do not lean here|bts|r|hâam tíng,hâam bpîng,hâam ying
กะเพรา|gà-prao|stir-fry with holy basil|food|k|grà-bpǎo,má-práao
สะพานควาย|sà-paan-kwaai|Saphan Khwai, an area and BTS station|bts|b|sà-paan-dtàag-sǐn,sà-paan kwǎa
ชาเย็น|chaa yen|Thai iced tea|cafe|k|chaam yen,chaa róhn
ให้เช่า|hâi châo|for rent|condo|g|hâi kâo,hâi kâaw
บ้านเช่า|bâan châo|house for rent|hdoor|r|bâan gào,bâan rao
ชาย|chaai|men|mall|b|chaa,yaai,sǎai
ชำระเงิน|cham-rá ngoen|pay here|bank|b|chûay ráb ngoen,chá-ná ngoen
ห้องน้ำ|hôhng-náam|toilets|mall|b|hôhng nohn,hôhng yaa
น้ำแข็ง|nám-kǎeng|ice|market|b|nám gaeng,nám daeng
น้ำดื่ม|nám-dùem|drinking water|gym|b|nám-sôm,nám daeng
ส้มตำ|sôm-dtam|papaya salad|market|m|sôm-oh,sěe dam
ตลาดน้ำ|dtà-làad náam|floating market|taxi|b|dtà-làad nád,dtà-làad bplaa
นวดน้ำมัน|nûad nám-man|oil massage|massage|n|bpám nám-man,nûad nâa
หยุด|yùd|stop|taxi|r|yòd,jùd,dùud
อ่อนนุช|òhn-núd|On Nut, an area and BTS station|bts|b|òhn nûm,nohn yùd
ห้ามสูบบุหรี่|hâam sùub bù-rèe|no smoking|gym|r|hâam súe bù-rèe,hâam sùub nám
ปิดปรับปรุง|bpìd bpràb-bprung|closed for improvements|gym|p|bpìd bprà-dtuu,bpìd bprà-chum
สุขา|sù-kǎa|toilets|gym|b|sǎa-kǎa,sùg láew
ผลัก|plàg|push|bank|b|pàg,lág,pàd
ตัดผม|dtàd phǒm|haircuts|salon|r|dàd phǒm,sà phǒm
ผัดไทย|pàd-tai|Thai fried noodles|food|n|pàd pàg,nûad tai
ผลไม้|pǒn-lá-mái|fruit|market|m|dòhg-mái,phǒm mái
ผู้ป่วยนอก|pûu-bpùay nôhg|out-patients|hospital|b|pûu-bpùay nai,pûu-bpùay nàg
รับรีดผ้า|ráb rêed pâa|ironing done|condo|m|ráb dtàd pâa,ráb láang pâa
โรงแรม|rohng-raem|hotel|taxi|n|rohng-rian,rohng-ngaan
โรงพยาบาล|rohng-pá-yaa-baan|hospital|hospital|b|hôhng pá-yaa-baan,naang pá-yaa-baan
โปรโมชั่น|bproh-moh-chân|special offer|super|r|bproh-graem,bproh-fai
คอนโดให้เช่า|kohn-doh hâi châo|condo for rent|condo|g|kohn-doh hâa chán,kohn-doh hâi kâo
ดึง|dueng|pull|bank|b|dùeg,tǔeng,dtueng
ขึ้น|kûen|way up|bts|g|kuen,lûen,kon
ทางขึ้น|taang kûen|way up|bts|g|taang lûen,taang long
ที่จอดรถ|têe jòhd ród|car park|mall|b|têe jòhd ruea,têe láang ród
ล้างรถ|láang ród|car wash|garage|b|yaang ród,kâang ród
กลับรถ|glàb ród|U-turn|taxi|b|kàb ród,lâeg ród
สอนขับรถ|sǒhn kàb ród|driving lessons|taxi|r|khon kàb ród,sòhb kàb ród
ห้ามถ่ายรูป|hâam tàai-rûub|no photos|temple|r|hâam kǎai rûub,hâam wâad rûub
ห้ามใช้มือถือ|hâam chái mue-tǔe|no mobile phones|bank|r|hâam súe mue-tǔe,hâam jàb mue-tǔe
สถานี|sà-tǎa-nee|station|bts|b|sà-tǎan-têe,sǎa-mee
สอบถาม|sòhb-tǎam|enquiries|immig|b|sòhb dtòg,sòng dtaam
อารีย์|aa-ree|Ari, an area and BTS station|bts|b|naa-ree,aa-rom
ล้างแอร์|láang ae|air conditioners cleaned|condo|m|sôhm ae,ráan ae
ห้ามนำสัตว์เลี้ยงเข้า|hâam nam sàd-líang kâo|no pets|mall|r|hâam nam aa-hǎan kâo,hâam hâi aa-hǎan sàd
กรุณากดกริ่ง|gà-rú-naa gòd grìng|please ring the bell|hdoor|p|gà-rú-naa yàa gòd grìng,gà-rú-naa gòd líb
กรุณารอสักครู่|gà-rú-naa roh sàg-krûu|please wait a moment|immig|b|gà-rú-naa roh khun-kruu,gà-rú-naa toh sàg kráng
กรุณาถอดรองเท้า|gà-rú-naa tòhd rohng-táao|please take off your shoes|massage|w|gà-rú-naa sài rohng-táao,gà-rú-naa kàd rohng-táao
ธนาคาร|tá-naa-kaan|bank|bank|b|tá-hǎan,aa-kaan
สวนสาธารณะ|sǔan sǎa-taa-rá-ná|public park|gym|g|hôhng-náam sǎa-taa-rá-ná,sǔan sàd
`.trim().split('\n').map(r=>{const [th,rom,en,at,look,no]=r.split('|');return {th,rom,en,at,look,no:no.split(',')}});
(MORE.gloss??=[]).push(`
nóg|นก|bird
dtai-bplaa|ไตปลา|fish-innards sauce
nâan|น่าน|Nan (a province)
mâan|ม่าน|curtain
dtràad|ตราด|Trat (a province)
gròd|กรด|acid
om|อม|suck (a sweet)
bplaa-ráa|ปลาร้า|fermented fish
yâang|ย่าง|grill
baang-naa|บางนา|Bang Na (an area)
baang-bohn|บางบอน|Bang Bon (a district)
baang-gòhg-nói|บางกอกน้อย|Bangkok Noi (a district)
bòh|บ่อ|pond
òb|อบ|bake; roast
bay-goe-rêe|เบเกอรี่|bakery
kài-yîaw-máa|ไข่เยี่ยวม้า|century egg
kâaw-dtôm|ข้าวต้ม|rice soup
kà-nǒm|ขนม|snack; sweet
dùan|ด่วน|urgent; express
wâen-dtaa|แว่นตา|glasses
wâen|แว่น|glasses
bàed-dtoe-rêe|แบตเตอรี่|battery
duang|ดวง|fortune; luck
ùu|อู่|repair garage
lûug-om|ลูกอม|boiled sweet
sôm|ส้ม|orange (the fruit)
kǐaw|เขียว|green
sěe-lom|สีลม|Si Lom (a road)
sâi-gròhg|ไส้กรอก|sausage
hâam|ห้าม|not allowed; don’t
rób-guan|รบกวน|disturb
raai-gaan|รายการ|list
sǎai-mǎi|สายไหม|candyfloss
à-naa-mai|อนามัย|hygiene; health
taang-máa-laai|ทางม้าลาย|zebra crossing
taang-dùan|ทางด่วน|expressway
tohng-lòh|ทองหล่อ|Thong Lo (an area)
tohng|ทอง|gold
hèd|เห็ด|mushroom
kâa|ค่า|cost; fee
klohng-dtoei|คลองเตย|Khlong Toei (a district)
sà-màg|สมัคร|apply
kâeb-mǔu|แคบหมู|pork crackling
kà-yà|ขยะ|rubbish
má-lá-goh|มะละกอ|papaya
dtàang|ต่าง|different
rá-dàb|ระดับ|level
jay|เจ|with no meat (vegetarian festival food)
sǐn-káa|สินค้า|goods; products
lâeg|แลก|exchange
tíng|ทิ้ง|throw away
láang|ล้าง|wash
krûeang-dùem|เครื่องดื่ม|drinks
lûen|ลื่น|slippery
tâa-ruea|ท่าเรือ|pier
sûea-yûed|เสื้อยืด|T-shirt
núea|เนื้อ|beef; meat
dtrùad|ตรวจ|check; inspect
tîang|เที่ยง|midday
ping|พิง|lean
sà-paan-kwaai|สะพานควาย|Saphan Khwai (an area)
châo|เช่า|rent
chaai|ชาย|man; male
cham-rá|ชำระ|pay (on forms and signs)
nám-dùem|น้ำดื่ม|drinking water
òhn-núd|อ่อนนุช|On Nut (an area)
sùub|สูบ|smoke (a cigarette)
bù-rèe|บุหรี่|cigarette
bpràb-bprung|ปรับปรุง|improve
sù-kǎa|สุขา|toilet (on signs)
plàg|ผลัก|push
pàd-tai|ผัดไทย|Thai fried noodles
pǒn-lá-mái|ผลไม้|fruit
pûu-bpùay|ผู้ป่วย|patient
pâa|ผ้า|cloth; clothes
rohng-raem|โรงแรม|hotel
bproh-moh-chân|โปรโมชั่น|special offer
dueng|ดึง|pull
kàb|ขับ|drive
tàai-rûub|ถ่ายรูป|take a photo
mue-tǔe|มือถือ|mobile phone
sòhb-tǎam|สอบถาม|ask; enquire
aa-ree|อารีย์|Ari (an area)
nam|นำ|bring; lead
sàd-líang|สัตว์เลี้ยง|pet
gà-rú-naa|กรุณา|please (on signs)
sàg-krûu|สักครู่|a moment
tá-naa-kaan|ธนาคาร|bank
sǎa-taa-rá-ná|สาธารณะ|public
`);
// Signs whose English could answer for each other, so they are never offered together in the progress check.
(MORE.alike??=[]).push(['reduced','sale: prices cut'],['snacks and sweets','desserts'],['medicines given out here','where the hospital gives out medicine']);
