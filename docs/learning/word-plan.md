# Which words come back where

For each conversation, in the order a level 1 player meets them: what it teaches, and which older everyday words to bring back, so that every everyday word is needed in at least three conversations. First made by `tools/word-plan.js` on 1 January 2027. **Edit it by hand from now on:** `tests/recur.js` reads the table.

**Play order:** the essentials path (rows 1 to 6), the housewarming story, the trip, the café, the family side quest, then the other conversations in the order the game lists them.

**Everyday:** rank 3,000 or better in [word-frequency.md](word-frequency.md), plus these compounds the lists miss: เช็คบิล หวานน้อย เติมเงิน เงินสด เงินย่อย ค่าไฟ คิวอาร์โค้ด รถติด หาไม่เจอ ท้องเสีย เป็นไข้ เจ็บคอ น้ำมูกไหล ยาแก้ไอ ซักผ้า ล้างจาน คืนของ เลขห้อง ห้องลอง วันเสาร์ วันอาทิตย์ ห้องครัว. 301 of the 503 words taught.

## For whoever is rewriting lessons

1. Take your conversation’s row. Every word under **Bring back** and **Keep** must be in a line the level 1 player is shown: the easy chat (`data/easy_first.js`) or the level 1 turns of the lesson (`data/loops*.js`, `data/loop-hands*.js`). Write the word exactly as the row spells it, in Thai and in romanised form, or it isn’t counted.
2. **Teaches** words stay taught, and must be in those lines too. You may swap a rare one (see below), keeping the story events. Then change the row, and every later row that brings it back.
3. A bring-back that doesn’t fit the scene can move to a later conversation: move it in this table, don’t just drop it. Aim for at most 4 in a row.
4. When the lines are written, add the conversation’s id to `tests/recur-done.txt`, then run `./build.sh && tests/run.sh recur`.
5. Review cards don’t count, and neither do lines the AI makes up.

## Limits

- The plan asks for 423 bring-backs. 63 of the 80 conversations have more than 4, and none more than 6.
- Fit was judged by topic only (home, food, travel and so on). 124 bring-backs are outside their word’s topic, so check each against the scene.
- 0 everyday words can’t reach three, because too few conversations come after the one that teaches them. Teach them earlier, or accept it: none.

## Suggested swaps of rare or stiff words

Suggestions only, and not checked by a Thai speaker.

| Instead of | Use | Taught in |
|---|---|---|
| เกลี้ยง glîang (with nothing left (a plate)) | หมด mòd | f_lunch |
| กลมกล่อม glom-glòhm (well balanced (taste)) | อร่อย à-ròi | soup |
| ออเดอร์ oh-dôe (order (from a customer)) | สั่ง sàng | c_opening |
| ผู้ประกอบการ pûu-bprà-gòhb-gaan (business owner (formal)) | เจ้าของ jâo-kǒhng | c_inspect |
| อนุมัติ à-nú-mád (approve (formal)) | ผ่าน pàan | c_permit |
| ต้นทุน dtôn-tun (cost (what it costs the seller)) | ทุน tun | c_beans |
| คำชม kam-chom (compliment) | ชม chom | c_review |
| เครื่องดื่ม krûeang-dùem (drink (something to drink)) | น้ำ náam | c_menu |
| เบรกเกอร์ bràyg-gôe (circuit breaker) | ไฟ fai | c_opening |
| ตัดริบบิ้น dtàd-ríb-bîn (cut the ribbon) | เปิด bpòed | c_opening |

## The table

| # | Conversation | Title | Teaches: everyday | Teaches: rarer | Bring back | Keep |
|---|---|---|---|---|---|---|
| 1 | hdoor | The rider is lost | ตึก dtùeg · ชั้น chán · เลขห้อง lâyg-hôhng · หาไม่เจอ hǎa-mâi-joe · ฝาก fàag · ไม่ mâi · ได้ dâai · หนึ่ง nùeng · สอง sǒng |  |  |  |
| 2 | taxi | Are we there yet? | ไป bpai · รถติด ród-dtìd · จอด jòhd · ใช่ châi · ซ้าย sáai · ขวา kwǎa · ตรงนี้ dtrong-née | ทางด่วน taang-dùan · เลี้ยว líaw | ตึก dtùeg · ชั้น chán · เลขห้อง lâyg-hôhng · หาไม่เจอ hǎa-mâi-joe | ไม่ mâi |
| 3 | cafe | Your usual, or something new | ขอ kǒh · หวานน้อย wǎan-nói · น้ำแข็ง nám-kǎeng · กลับบ้าน glàb-bâan · รหัส rá-hàd · ร้อน róhn · เย็น yen · ที่นี่ têe-nêe | ปั่น bpàn | รถติด ród-dtìd · จอด jòhd · ซ้าย sáai · ขวา kwǎa |  |
| 4 | food | Dinner for four | สั่ง sàng · แพ้ páe · โต๊ะ dtó · ห่อ hòh · เช็คบิล chég-bin · คน khon · สี่ sèe · กุ้ง gûng | เผ็ด pèd | หวานน้อย wǎan-nói · น้ำแข็ง nám-kǎeng · กลับบ้าน glàb-bâan | ไม่ mâi · สอง sǒng |
| 5 | super | At the check-out | จ่าย jàai · เงินสด ngoen-sòd · รับ ráb · ถุง tǔng · บัตร bàd · เท่าไหร่ tâo-rài | ถุงผ้า tǔng-pâa · ใบเสร็จ bai-sèd · หมดอายุ mòd-aa-yú | แพ้ páe · โต๊ะ dtó · น้ำแข็ง nám-kǎeng · กุ้ง gûng |  |
| 6 | condo | Trouble upstairs | แอร์ ae · ค่าไฟ kâa-fai · ไฟ fai · วันนี้ wan-née · เมื่อวาน mûea-waan · เสีย sǐa | เสียงดัง sǐang-dang · พัสดุ pád-sà-dù | จ่าย jàai · รับ ráb · โต๊ะ dtó · รหัส rá-hàd |  |
| 7 | p_key | The key won’t turn | กุญแจ gun-jae · ประตู bprà-dtuu · แปด bpàed · สิบ sìb | คีย์การ์ด kee-gáad · ลิฟต์ líb | แอร์ ae · ค่าไฟ kâa-fai · ไฟ fai | ชั้น chán · ได้ dâai |
| 8 | p_parcel | This isn’t my parcel | หาไม่เจอ hǎa-mâi-joe |  | ค่าไฟ kâa-fai · จ่าย jàai · เงินสด ngoen-sòd · ตึก dtùeg · เลขห้อง lâyg-hôhng · ฝาก fàag | ใช่ châi · กุญแจ gun-jae |
| 9 | p_train | On the wrong train | สาย sǎai · สถานี sà-tǎa-nee · แผนที่ pǎen-têe · ทางออก taang-òhg · เติมเงิน dtoem-ngoen · ไป bpai · มี mee · เงิน ngoen |  | แปด bpàed · เย็น yen | บัตร bàd |
| 10 | p_leak | Water everywhere | ท่อ tôh · รั่ว rûa · ปิด bpìd · น้ำ náam · มาก mâag · เปิด bpòed · ที่ไหน têe-nǎi | ฝักบัว fàg-bua · ท่วม tûam | ที่นี่ têe-nêe · กลับบ้าน glàb-bâan | ประตู bprà-dtuu |
| 11 | p_pink | The pink shirt | เสื้อ sûea · เสียดาย sǐa-daai · ซักผ้า ság-pâa · ไม่เป็นไร mâi-bpen-rai · ขอโทษ kǒh-tôhd · ชอบ chôhb | ถุงเท้า tǔng-táao · เครื่องซักผ้า krûeang-ság-pâa | ท่อ tôh · รั่ว rûa · เติมเงิน dtoem-ngoen · เช็คบิล chég-bin | ไป bpai · มาก mâag |
| 12 | p_card | The machine ate my card | เซ็น sen · เอา ao | ตู้เอทีเอ็ม dtûu-ay-tee-em · ถอนเงิน tǒhn-ngoen · พาสปอร์ต páad-bpòhd | เติมเงิน dtoem-ngoen · รับ ráb | ใช่ châi · เงินสด ngoen-sòd · บัตร bàd · วันนี้ wan-née · เมื่อวาน mûea-waan |
| 13 | p_chair | The only chair | เก้าอี้ gâo-êe · หัก hàg · ซ่อม sôhm · ซื้อ súe · เก่า gào · ใหม่ mài | โซฟา soh-faa | สาย sǎai · สถานี sà-tǎa-nee · แผนที่ pǎen-têe · ทางออก taang-òhg | ไป bpai · เสื้อ sûea |
| 14 | hbed | Ill in bed | เป็นไข้ bpen-kâi · เจ็บคอ jèb-koh · น้ำมูกไหล nám-mûug-lǎi · พักผ่อน pág-pòhn · ป่วย bpùay · ยัง yang · กิน gin · แล้ว láew · ไม่ได้ mâi dâai | นอนไม่หลับ nohn-mâi-làb | เก้าอี้ gâo-êe · หัก hàg · ซักผ้า ság-pâa · แอร์ ae | ได้ dâai · น้ำ náam |
| 15 | p_med | The wrong medicine | ไอ ai · ยาแก้ไอ yaa-gâe-ai · ท้องเสีย tóhng-sǐa · คืนของ kuen-kǒhng · ปวด bpùad · ท้อง tóhng · ยา yaa | หลังอาหาร lǎng-aa-hǎan | เป็นไข้ bpen-kâi · เจ็บคอ jèb-koh · น้ำมูกไหล nám-mûug-lǎi · พักผ่อน pág-pòhn · เย็น yen | ยัง yang · กิน gin · แล้ว láew · ไม่ได้ mâi dâai |
| 16 | p_rash | Covered in spots | ไข่ kài · คัน kan · กุ้ง gûng | ผื่น pùen · กุ้งแห้ง gûng-hâeng · ยาเม็ด yaa-méd | ไอ ai · ยาแก้ไอ yaa-gâe-ai · ท้องเสีย tóhng-sǐa · ยา yaa · ที่นี่ têe-nêe · ซักผ้า ság-pâa | มี mee · มาก mâag · เอา ao · ยัง yang · กิน gin · แล้ว láew · ไม่ได้ mâi dâai · ที่ไหน têe-nǎi |
| 17 | p_visa | One paper short | สำเนา sǎm-nao · ที่อยู่ têe-yùu · ขอ kǒh · ถ่ายรูป tàai-rûub | รูปถ่าย rûub-tàai · แบบฟอร์ม bàeb-fohm · ปากกา bpàag-gaa | ไอ ai · ยาแก้ไอ yaa-gâe-ai · คืนของ kuen-kǒhng · ป่วย bpùay · เซ็น sen | มี mee · น้ำ náam · ชอบ chôhb · ใหม่ mài |
| 18 | p_hair | Rather too short | สั้น sân · กระจก grà-jòg · ตัด dtàd · ใส่ sài | หน้าม้า nâa-máa · หมวก mùag | สำเนา sǎm-nao · ที่อยู่ têe-yùu · พักผ่อน pág-pòhn · สาย sǎai · ทางออก taang-òhg · เสียดาย sǐa-daai |  |
| 19 | mall | Something to wear | ลอง lohng · ห้องลอง hôhng-lohng · ขาว kǎaw · ใหญ่ yài · เล็ก lég · ตัว dtua | คับ káb · ไซซ์ sái | กระจก grà-jòg · ตัด dtàd · ถ่ายรูป tàai-rûub | เสื้อ sûea · ชอบ chôhb · เอา ao · เก่า gào · ใหม่ mài · ใส่ sài · ที่ไหน têe-nǎi |
| 20 | p_short | Empty shelves | หา hǎa · ตลาด dtà-làad · หมด mòd | มะนาว má-naao · กระเทียม grà-tiam · น้ำปลา nám-bplaa · รถเข็น ród-kěn | ห้องลอง hôhng-lohng · ขาว kǎaw · กุ้ง gûng · รับ ráb · แผนที่ pǎen-têe · เสียดาย sǐa-daai · น้ำมูกไหล nám-mûug-lǎi | ซ้าย sáai · ขวา kwǎa · ไข่ kài |
| 21 | p_burnt | Something is burning | ไหม้ mâi · ทอด tôhd · อาหาร aa-hǎan | หม้อหุงข้าว môh-hǔng-kâaw · เตาแก๊ส dtao-gáed | หา hǎa · ตลาด dtà-làad · กระจก grà-jòg · กุ้ง gûng · เก้าอี้ gâo-êe · กลับบ้าน glàb-bâan · ห่อ hòh | สอง sǒng · สั่ง sàng · ปิด bpìd · ไข่ kài |
| 22 | p_noise | A knock at the door | แขก kàeg · เข้า kâo · มา maa · เชิญ choen · ปาร์ตี้ bpaa-dtêe |  | ไหม้ mâi · ทอด tôhd · ขาว kǎaw · เป็นไข้ bpen-kâi · หัก hàg · หาไม่เจอ hǎa-mâi-joe · สำเนา sǎm-nao | ปิด bpìd · เปิด bpòed · คัน kan |
| 23 | p_toast | Say a few words | น้ำใจ náam-jai · บ้าน bâan · ทุก túg · ช่วย chûay |  | แขก kàeg · เข้า kâo · อาหาร aa-hǎan · คืนของ kuen-kǒhng · ท่อ tôh · รั่ว rûa · ท้องเสีย tóhng-sǐa | คน khon · กุญแจ gun-jae · เปิด bpòed · ไม่เป็นไร mâi-bpen-rai · คัน kan · สั้น sân · หา hǎa |
| 24 | t_plan | A week off | ภูเขา puu-kǎo · หนาว nǎao · เที่ยว tîaw · รถไฟ ród-fai | รถตู้ ród-dtûu · รถทัวร์ ród-tua · เมารถ mao-ród | น้ำใจ náam-jai · แขก kàeg · ปาร์ตี้ bpaa-dtêe · ที่อยู่ têe-yùu · รถติด ród-dtìd |  |
| 25 | t_pack | The last jumper in Bangkok | ลด lód · เกิน goen | เสื้อกันหนาว sûea-gan-nǎao | เที่ยว tîaw · รถไฟ ród-fai · ไหม้ mâi · ห้องลอง hôhng-lohng · จอด jòhd | ใหญ่ yài · ตัว dtua · หนาว nǎao |
| 26 | t_ticket | Red cliff or red forest? | รอบ rôhb · เต็ม dtem · ที่นั่ง têe-nâng · เช้า cháo · บ่าย bàai | ตั๋ว dtǔa | ลด lód · เกิน goen · รถไฟ ród-fai · ตลาด dtà-làad · เท่าไหร่ tâo-rài |  |
| 27 | t_stop | The van has gone | ศาลา sǎa-laa · รอ roh | ตกรถ dtòg-ród · ปั๊มน้ำมัน bpám-nám-man · กระเป๋าเป้ grà-bpǎo-bpây | รอบ rôhb · ที่นั่ง têe-nâng · บ่าย bàai · ถ่ายรูป tàai-rûub · ตรงนี้ dtrong-née |  |
| 28 | t_flat | One nail, twelve passengers | ลาก lâag · ยาง yaang | รถเสีย ród-sǐa · เครื่องยนต์ krûeang-yon · ยางอะไหล่ yaang-à-lài · แม่แรง mâe-raeng · แบน baen | ศาลา sǎa-laa · เต็ม dtem · ที่นั่ง têe-nâng · เจ็บคอ jèb-koh | ช่วย chûay |
| 29 | t_lost | Left at the buffalo | ตรงข้าม dtrong-kâam · เห็น hěn · ควาย kwaai | หลงทาง lǒng-taang · ทางแยก taang-yâeg · ตรงไป dtrong-bpai | ลาก lâag · ยาง yaang · ศาลา sǎa-laa · ภูเขา puu-kǎo |  |
| 30 | t_room | Dinner for three, last Friday | นอน nohn · ข้างนอก kâang-nôhg | เช็คอิน chég-in · ระเบียง rá-biang · เปล bplay · มุ้ง múng · ผ้าห่ม pâa-hòm | ตรงข้าม dtrong-kâam · ลาก lâag · ยาง yaang · น้ำใจ náam-jai · เช็คบิล chég-bin | เต็ม dtem |
| 31 | t_ill | It wasn’t the insects | อาการ aa-gaan · แมลง má-laeng | แมลงทอด má-laeng-tôhd · เกลือแร่ gluea-râe · มะม่วง má-mûang | ข้างนอก kâang-nôhg · เห็น hěn · เช้า cháo · ทอด tôhd · ป่วย bpùay | ปวด bpùad · ท้อง tóhng |
| 32 | t_jumper | The buffalo’s new clothes | ให้ hâi | กองไฟ gohng-fai | อาการ aa-gaan · แมลง má-laeng · นอน nohn · บ่าย bàai | ตัว dtua · ควาย kwaai |
| 33 | t_fire | Tell us everything | สนุก sà-nùg · ใจดี jai-dee | เล่าเรื่อง lâo-rûeang · ดูดาว duu-daao | อาการ aa-gaan · นอน nohn · ข้างนอก kâang-nôhg · ตรงข้าม dtrong-kâam | เที่ยว tîaw |
| 34 | c_keys | What have I done? | ลาออก laa-òhg · ทุน tun · สัญญา sǎn-yaa · เจ้าของ jâo-kǒhng · ฝุ่น fùn · ผนัง pà-nǎng · หุ่น hùn · ร้าน ráan · สวย sǔay · ใกล้ glâi | ทำเล tam-lay · มัดจำ mád-jam · รก róg · เพดาน pay-daan · ทาสี taa-sěe | ใจดี jai-dee · แมลง má-laeng · เช้า cháo · ปาร์ตี้ bpaa-dtêe | หนึ่ง nùeng · คน khon · สถานี sà-tǎa-nee · เก่า gào · ขอ kǒh · มา maa · ช่วย chûay |
| 35 | c_beans | A price for a neighbour | กลิ่น glìn · ตัวอย่าง dtua-yàang · ต้นทุน dtôn-tun · ลูกค้า lûug-káa · แพง paeng | เมล็ดกาแฟ má-léd-gaa-fae · ขม kǒm · เปรี้ยว bprîaw · ขายส่ง kǎai-sòng · ต่อราคา dtòh-raa-kaa · จัดส่ง jàd-sòng · คั่ว kûa · กระสอบ grà-sòhb | ลาออก laa-òhg · ทุน tun · สัญญา sǎn-yaa · เจ้าของ jâo-kǒhng · ผนัง pà-nǎng · ใกล้ glâi | ขอโทษ kǒh-tôhd · ซื้อ súe · ขอ kǒh · ใส่ sài · ลอง lohng · มา maa · บ้าน bâan · ทุก túg · ลด lód · เห็น hěn |
| 36 | c_permit | Window three, by phone | คำขอ kam-kǒh · ยื่น yûen · อนุมัติ à-nú-mád · เจ้าหน้าที่ jâo-nâa-têe · เอกสาร àyg-gà-sǎan · ติดต่อ dtìd-dtòh · กฎ gòd | ใบอนุญาต bai-à-nú-yâad · ทะเบียนบ้าน tá-bian-bâan · บัตรประชาชน bàd-bprà-chaa-chon · สำนักงานเขต sǎm-nág-ngaan-kàyd · กรอก gròhg | กลิ่น glìn · ตัวอย่าง dtua-yàang · ต้นทุน dtôn-tun · ลูกค้า lûug-káa · ทุน tun · สัญญา sǎn-yaa | อาหาร aa-hǎan · รอ roh · ร้าน ráan |
| 37 | c_sign | Left a bit, right a bit | ติดตั้ง dtìd-dtâng · บันได ban-dai · เอียง iang · กว้าง gwâang · ตัวอักษร dtua-àg-sǒhn · ขนาด kà-nàad · แบบ bàeb · ตรง dtrong · ขึ้น kûen · ลง long · อีก ìig | สว่าน sà-wàan · ตะปู dtà-bpuu · สะกด sà-gòd · โลโก้ loh-gôh · สั่งทำ sàng-tam | คำขอ kam-kǒh · ยื่น yûen · อนุมัติ à-nú-mád · เจ้าหน้าที่ jâo-nâa-têe · เอกสาร àyg-gà-sǎan · ติดต่อ dtìd-dtòh | หวานน้อย wǎan-nói · ประตู bprà-dtuu · ใหญ่ yài · เกิน goen · ให้ hâi · สวย sǔay |
| 38 | c_menu | Honest opinions only | รสชาติ ród-châad · สูตร sùud · เกลือ gluea · อร่อย à-ròi · หวาน wǎan | เครื่องดื่ม krûeang-dùem · ขายดี kǎai-dee · ชาเย็น chaa-yen · ตั้งราคา dtâng-raa-kaa · ส่วนผสม sùan-pà-sǒm · นมข้น nom-kôn · กาแฟดำ gaa-fae-dam · โกโก้ goh-gôh · ตวง dtuang · เค็ม kem | ติดตั้ง dtìd-dtâng · บันได ban-dai · เอียง iang · กว้าง gwâang · ตัวอักษร dtua-àg-sǒhn · ขนาด kà-nàad | สี่ sèe · วันนี้ wan-née · ลอง lohng · หมด mòd · ร้าน ráan |
| 39 | c_cakes | A hundred and twenty | จำนวน jam-nuan · กล่อง glòhng · ยกเลิก yóg-lôeg · เหลือ lǔea · แป้ง bpâeng · ดี dee · สามสิบ sǎam-sìb | อย่างละ yàang-lá · ครัวซองต์ krua-sohng · คุกกี้ kúg-gêe · พาย paai · เตาอบ dtao-òb · เนย noei · อบ òb | รสชาติ ród-châad · สูตร sùud · เกลือ gluea · ติดตั้ง dtìd-dtâng · เอียง iang · กว้าง gwâang | สั่ง sàng · สี่ sèe · สิบ sìb · หมด mòd · ทุก túg |
| 40 | c_inspect | Exactly on time | ตรวจ dtrùad · ปรับปรุง bpràb-bprung · ผ่าน pàan · ผู้ประกอบการ pûu-bprà-gòhb-gaan · สะอาด sà-àad | ความสะอาด kwaam-sà-àad · ใบรับรองแพทย์ bai-ráb-rohng-pâed · ถังดักไขมัน tǎng-dàg-kǎi-man · ค่าปรับ kâa-bpràb · ห้ามสูบบุหรี่ hâam-sùub-bù-rèe · ถุงมือ tǔng-mue · ผ้ากันเปื้อน pâa-gan-bpûean · แมลงสาบ má-laeng-sàab | จำนวน jam-nuan · กล่อง glòhng · ยกเลิก yóg-lôeg · เหลือ lǔea · แป้ง bpâeng · สามสิบ sǎam-sìb | หนึ่ง nùeng · ขอโทษ kǒh-tôhd · เข้า kâo · เชิญ choen · หุ่น hùn · อร่อย à-ròi · หวาน wǎan · ดี dee |
| 41 | c_opening | Two coffees and a meeting | เงินย่อย ngoen-yôi · คิวอาร์โค้ด kiw-aa-kóhd · หก hòg · พนักงาน pá-nág-ngaan · หน่อย nòi | ออเดอร์ oh-dôe · ต่อคิว dtòh-kiw · เสิร์ฟ sòef · ไฟดับ fai-dàb · ฤกษ์ rôeg · ตัดริบบิ้น dtàd-ríb-bîn · เบรกเกอร์ bràyg-gôe · ถาด tàad · สแกน sà-gaen | ปรับปรุง bpràb-bprung · ผู้ประกอบการ pûu-bprà-gòhb-gaan · สะอาด sà-àad · จำนวน jam-nuan · เหลือ lǔea · สามสิบ sǎam-sìb | ไฟ fai · เชิญ choen · รอ roh · ให้ hâi · อีก ìig · ดี dee · ผ่าน pàan |
| 42 | c_review | Two hours of washing-up | บริการ boh-rí-gaan · แนะนำ náe-nam · บรรยากาศ ban-yaa-gàad · แอบ àeb · จริงๆ jing-jing | รีวิว ree-wiw · เข้าใจผิด kâo-jai-pìd · ชดเชย chód-choei · ผู้ติดตาม pûu-dtìd-dtaam · คอมเมนต์ kohm-mén · ร้องเรียน róhng-rian · คำชม kam-chom · ทิป tíb | เงินย่อย ngoen-yôi · คิวอาร์โค้ด kiw-aa-kóhd · หก hòg · สะอาด sà-àad · ยกเลิก yóg-lôeg · แป้ง bpâeng | ไม่เป็นไร mâi-bpen-rai · คำขอ kam-kǒh · แบบ bàeb · ตรวจ dtrùad · ปรับปรุง bpràb-bprung · พนักงาน pá-nág-ngaan · หน่อย nòi |
| 43 | c_sums | The month in numbers | กำไร gam-rai · ภาษี paa-sěe · ค่าจ้าง kâa-jâang · ลงทุน long-tun · ฉลอง chà-lǒhng · สาขา sǎa-kǎa | ยอดขาย yôhd-kǎai · ขาดทุน kàad-tun · เครื่องคิดเลข krûeang-kíd-lâyg · หุ้นส่วน hûn-sùan · เจ๊ง jéng · ลูกค้าประจำ lûug-káa-bprà-jam | แนะนำ náe-nam · แอบ àeb · จริงๆ jing-jing · เงินย่อย ngoen-yôi · คิวอาร์โค้ด kiw-aa-kóhd · หก hòg | แปด bpàed · สิบ sìb · เงิน ngoen · รอบ rôhb · สนุก sà-nùg · ลาออก laa-òhg · หุ่น hùn · อีก ìig · กล่อง glòhng · ตรวจ dtrùad · ผู้ประกอบการ pûu-bprà-gòhb-gaan · บริการ boh-rí-gaan · บรรยากาศ ban-yaa-gàad |
| 44 | c_party | Partner | ตกลง dtòg-long |  | กำไร gam-rai · ภาษี paa-sěe · ค่าจ้าง kâa-jâang · ลงทุน long-tun · ฉลอง chà-lǒhng · สาขา sǎa-kǎa | สนุก sà-nùg |
| 45 | f_rehearse | Five days to go | ผู้ใหญ่ pûu-yài · มารยาท maa-rá-yâad · คบ kób · ซ้อม sóhm · พร้อม próhm · ไหว้ wâi · พูด pûud · ก่อน gòhn | แนะนำตัว náe-nam-dtua · ทุเรียน tú-rian | ตกลง dtòg-long · กำไร gam-rai · ภาษี paa-sěe · ค่าจ้าง kâa-jâang · ตัวอักษร dtua-àg-sǒhn · อนุมัติ à-nú-mád | ฝาก fàag · ซ่อม sôhm · ซื้อ súe · สวย sǔay · ขึ้น kûen · หน่อย nòi |
| 46 | f_yaai | Say that again | ถอด tòhd · เคารพ kao-rób · ก้ม gôm · นิดหน่อย níd-nòi · เจ็บ jèb | เสื่อ sùea · พับเพียบ páb-pîab · เหน็บ nèb · หูตึง hǔu-dtueng | ผู้ใหญ่ pûu-yài · มารยาท maa-rá-yâad · คบ kób · ซ้อม sóhm · ขนาด kà-nàad · เจ้าหน้าที่ jâo-nâa-têe | แพง paeng · ผ่าน pàan · ไหว้ wâi · พูด pûud |
| 47 | f_lunch | The fourth helping | กับข้าว gàb-kâaw · ตัก dtàg · ฝีมือ fěe-mue · ชม chom · อิ่ม ìm | น้ำพริก nám-príg · ปลาร้า bplaa-ráa · เกลี้ยง glîang · ช้อนกลาง chóhn-glaang | ถอด tòhd · เคารพ kao-rób · ก้ม gôm · นิดหน่อย níd-nòi · ฉลอง chà-lǒhng · สูตร sùud | ห่อ hòh · บ้าน bâan · อร่อย à-ròi · หวาน wǎan |
| 48 | f_album | The photo album | หลาน lǎan · จริงจัง jing-jang · อนาคต à-naa-kód · รู้ rúu · น่ารัก nâa-rág | ตอนเด็ก dtohn-dèg · ขี้อาย kêe-aai · แซว saew · ความลับ kwaam-láb · เปลี่ยนเรื่อง bplìan-rûeang · โสด sòhd | กับข้าว gàb-kâaw · ตัก dtàg · ฝีมือ fěe-mue · ชม chom · ถอด tòhd · ก้ม gôm | เงิน ngoen · ก่อน gòhn |
| 49 | f_fan | Hold this | หมุน mǔn · ภูมิใจ puum-jai · คราวหน้า kraao-nâa | ใบพัด bai-pád · สนิม sà-nǐm | หลาน lǎan · จริงจัง jing-jang · อนาคต à-naa-kód · รู้ rúu · ชม chom · เคารพ kao-rób | ซ่อม sôhm · ซ้อม sóhm |
| 50 | bts | Getting across town | แน่น nâen |  | หมุน mǔn · ภูมิใจ puum-jai · อนาคต à-naa-kód · น่ารัก nâa-rág · บรรยากาศ ban-yaa-gàad · ตรง dtrong |  |
| 51 | salon | A haircut, not a disaster |  | ตัดผม dtàd-phǒm · เล็ม lem | แน่น nâen · คราวหน้า kraao-nâa · จริงจัง jing-jang · ตัก dtàg · พร้อม próhm · เอกสาร àyg-gà-sǎan | สั้น sân · ตัด dtàd |
| 52 | pharm | Something for my stomach | หัว hǔa |  | แน่น nâen · ภูมิใจ puum-jai · หลาน lǎan · กับข้าว gàb-kâaw · เจ็บ jèb · ติดต่อ dtìd-dtòh | แพ้ páe · ปวด bpùad · ท้อง tóhng · ยา yaa |
| 53 | hospital | A fall on the stairs | ประกัน bprà-gan · โรงพยาบาล rohng-pá-yaa-baan · แขน kǎen · ขา kǎa | นัดหมอ nád-mǒh · เอกซเรย์ èg-sá-ray · ใบสั่งยา bai-sàng-yaa | หัว hǔa · หมุน mǔn · คราวหน้า kraao-nâa · น่ารัก nâa-rág · พูด pûud · บริการ boh-rí-gaan | เจ็บ jèb |
| 54 | bank | Opening an account | บัญชี ban-chee · โอน ohn · ค่าธรรมเนียม kâa-tam-niam | ใบสมัคร bai-sà-màg · บัตรคิว bàd-kiw | ประกัน bprà-gan · โรงพยาบาล rohng-pá-yaa-baan · แขน kǎen · ขา kǎa · สาขา sǎa-kǎa · พนักงาน pá-nág-ngaan |  |
| 55 | gym | First day at the gym | ออกกำลังกาย òhg-gam-lang-gaai · กล้ามเนื้อ glâam-núea · ยืด yûed | ลู่วิ่ง lûu-wîng · ดัมเบล dam-ben | บัญชี ban-chee · โอน ohn · ค่าธรรมเนียม kâa-tam-niam · ประกัน bprà-gan · แขน kǎen · กฎ gòd |  |
| 56 | massage | Not so hard! | นวด nûad · ไหล่ lài · เบา bao · แรง raeng · หลัง lǎng | เมื่อย mûeay · ลูกประคบ lûug-bprà-kób | ออกกำลังกาย òhg-gam-lang-gaai · กล้ามเนื้อ glâam-núea · ยืด yûed · บัญชี ban-chee · โรงพยาบาล rohng-pá-yaa-baan · หัว hǔa |  |
| 57 | immig | One more document |  | ต่อวีซ่า dtòh-wee-sâa · ใบอนุญาตทำงาน bai-à-nú-yâad-tam-ngaan | นวด nûad · ไหล่ lài · เบา bao · แรง raeng · พร้อม próhm · ยื่น yûen | เซ็น sen |
| 58 | mango | Mangoes for Auntie | สุก sùg · ดิบ dìb · กี่ gèe | ตะกร้า dtà-grâa · ชั่ง châng | นวด nûad · ไหล่ lài · เบา bao · ออกกำลังกาย òhg-gam-lang-gaai · อิ่ม ìm · กลิ่น glìn | แพง paeng |
| 59 | bpui | Haggle over fertiliser | คุ้ม kúm · เมล็ด má-léd | ปุ๋ย bpǔi | สุก sùg · ดิบ dìb · กี่ gèe · แรง raeng · แอบ àeb · ตัวอย่าง dtua-yàang | ถุง tǔng · เล็ก lég |
| 60 | kwaai | The buffalo and the fence | รั้ว rúa | ใจร้อน jai-róhn · พัง pang | คุ้ม kúm · เมล็ด má-léd · ดิบ dìb · กี่ gèe · คบ kób · ต้นทุน dtôn-tun | ควาย kwaai |
| 61 | shop | Shopping for the soup | พริก príg · กำ gam · แถม tǎem · เหมา mǎo · ด้วย dûay |  | รั้ว rúa · คุ้ม kúm · เมล็ด má-léd · สุก sùg · โอน ohn · ลูกค้า lûug-káa |  |
| 62 | soup | Something is wrong with the soup | พอ poh | กลมกล่อม glom-glòhm · เลี่ยน lîan · สับ sàb | พริก príg · กำ gam · แถม tǎem · เหมา mǎo · รสชาติ ród-châad · เจ้าของ jâo-kǒhng |  |
| 63 | truck | The truck that won’t start | ดับ dàb · เสีย sǐa · เปลี่ยน bplìan | แบต bàed · อะไหล่ à-lài | พอ poh · พริก príg · กำ gam · แถม tǎem · แบบ bàeb · ตรง dtrong | เมื่อวาน mûea-waan |
| 64 | back | Explain Uncle’s bad back | ยก yóg · หนัก nàg | เคล็ด kléd · บวม buam · เวียนหัว wian-hǔa | ดับ dàb · เสีย sǐa · เปลี่ยน bplìan · พอ poh · กล้ามเนื้อ glâam-núea · ยืด yûed | ขา kǎa · หลัง lǎng |
| 65 | plan | Plan the temple fair | เวที way-tee · ขบวน kà-buan · หน้า nâa | แขวน kwǎen · โคมไฟ kohm-fai · กลอง glohng | ยก yóg · หนัก nàg · ดับ dàb · เปลี่ยน bplìan · ไหว้ wâi · ใกล้ glâi | ก่อน gòhn · หลัง lǎng |
| 66 | storm | Before the storm | ยืม yuem · ฝน fǒn · ตก dtòg | พายุ paa-yú · เก็บเกี่ยว gèb-gìaw | เวที way-tee · ขบวน kà-buan · หน้า nâa · ยก yóg · รั้ว rúa |  |
| 67 | fair | The night of the fair | ทำบุญ tam-bun · บริจาค boh-rí-jàag |  | ยืม yuem · ฝน fǒn · ตก dtòg · เวที way-tee · ขบวน kà-buan · หน้า nâa |  |
| 68 | hbath | The plumber is here | ตัน dtan · ห้องน้ำ hôhng-náam · พรุ่งนี้ prûng-née · ห้องครัว hôhng-krua | ก๊อกน้ำ góhg-náam · หยด yòd · เครื่องทำน้ำอุ่น krûeang-tam-nám-ùn | ทำบุญ tam-bun · บริจาค boh-rí-jàag · ยืม yuem · ฝน fǒn · ด้วย dûay · ฝุ่น fùn |  |
| 69 | hkitchen | Cooking together | ผัด pàd · ล้างจาน láang-jaan · หิว hǐu · ผัก pàg | ตู้เย็น dtûu-yen · หั่น hàn · ชิม chim | ตัน dtan · ห้องน้ำ hôhng-náam · พรุ่งนี้ prûng-née · ห้องครัว hôhng-krua · เกลือ gluea · ผนัง pà-nǎng |  |
| 70 | hliving | A friend comes round | ดู duu · หนัง nǎng | นั่งเล่น nâng-lên · พัดลม pád-lom | ล้างจาน láang-jaan · หิว hǐu · ผัก pàg · ห้องน้ำ hôhng-náam · ผู้ใหญ่ pûu-yài · มารยาท maa-rá-yâad | ร้อน róhn |
| 71 | hlaundry | Sorting the laundry | รีด rêed · เปื้อน bpûean · กางเกง gaang-gayng | พับ páb | ดู duu · หนัง nǎng · ล้างจาน láang-jaan · ตัน dtan · หนัก nàg · ฝุ่น fùn |  |
| 72 | vans | A seat by the window | ทะเล tá-lay · วันเสาร์ wan-sǎo · วันอาทิตย์ wan-aa-tíd | ตารางเวลา dtaa-raang-way-laa · ต่อรถ dtòh-ród | รีด rêed · เปื้อน bpûean · ผัก pàg · บริจาค boh-rí-jàag · เหมา mǎo · ขึ้น kûen | ภูเขา puu-kǎo |
| 73 | gifts | Something to take home |  | ของฝาก kǒhng-fàag | ทะเล tá-lay · กางเกง gaang-gayng · ผัด pàd · หิว hǐu · ค่าธรรมเนียม kâa-tam-niam · ลง long |  |
| 74 | roadside | A noise from the engine | สัญญาณ sǎn-yaan · น้ำมัน nám-man | น้ำมันเครื่อง nám-man-krûeang | ทะเล tá-lay · เปื้อน bpûean · หนัง nǎng · พรุ่งนี้ prûng-née · ด้วย dûay | เสีย sǐa |
| 75 | waterfall | The way to the waterfall | ป้าย bpâai · ทาง taang |  | สัญญาณ sǎn-yaan · น้ำมัน nám-man · ดู duu · ห้องครัว hôhng-krua · ตก dtòg | รู้ rúu |
| 76 | guest | A room with a view | คืน kuen | วิว wiw | ป้าย bpâai · ทาง taang · น้ำมัน nám-man · รีด rêed · บันได ban-dai · ลง long |  |
| 77 | stars | Too many stars to sleep | ชา chaa | ไฟฉาย fai-chǎai · กาน้ำ gaa-náam | คืน kuen · ทาง taang · วันเสาร์ wan-sǎo · ทำบุญ tam-bun · กฎ gòd · ใจดี jai-dee | ร้อน róhn · หนาว nǎao |
| 78 | cafe_step | Two teas on the step | เหนื่อย nùeay |  | ชา chaa · ป้าย bpâai · วันเสาร์ wan-sǎo · วันอาทิตย์ wan-aa-tíd · ตกลง dtòg-long · ลงทุน long-tun | นิดหน่อย níd-nòi |
| 79 | cafe_bag | A small bag for home |  |  | เหนื่อย nùeay · คืน kuen · กางเกง gaang-gayng · ผัด pàd · แนะนำ náe-nam · จริงๆ jing-jing | ถุง tǔng · เล็ก lég |
| 80 | f_sunday | Just passing |  |  | เหนื่อย nùeay · ชา chaa · สัญญาณ sǎn-yaan · วันอาทิตย์ wan-aa-tíd · ฝีมือ fěe-mue · อิ่ม ìm |  |
