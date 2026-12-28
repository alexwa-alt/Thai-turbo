// CONTENT ONLY. "Stories to read": one serial in eight chapters, about a soi where broken things vanish and come back mended. src/29-reader.js shows it.
// chapter: id, title, th (its Thai title), tease, key (the words it repeats, with spaces between), lines, q (question, right answer, wrong answers)
// line: [who is speaking ('' for the storyteller), its words, English]. word: ['Thai','romanised'] or ['Thai','romanised','meaning in this line'], when the usual meaning would mislead.
// A plain ',' or '?' in a line belongs to the word before it. Other meanings are in the word lists, gloss.js or the rows below.
(MORE.gloss??=[]).push(`may|เมย์|May (her name)
bpoh|ปอ|Bpoh (his name)
bua|บัว|Bua (her name)
chai|ชัย|Chai (his name)
jíab|เจี๊ยบ|Jíab (her name)
beem|บีม|Beem (his name)
nâa-rág|น่ารัก|lovely; cute
dtòh-maa|ต่อมา|after that; the next (day)
tíng|ทิ้ง|throw away
kùab|ขวบ|years old (for children)
nág-sùeb|นักสืบ|detective
dtohn-cháo|ตอนเช้า|in the morning
jai-dee|ใจดี|kind
sà-mùd|สมุด|notebook
mûea-gòhn|เมื่อก่อน|before; in the past
kâang-lǎng|ข้างหลัง|the back; behind
kâang-nai|ข้างใน|inside
sěe-daeng|สีแดง|red
sěe-sôm|สีส้ม|orange (the colour)
sěe-fáa|สีฟ้า|light blue
gào-gào|เก่าๆ|old
nâe-nâe|แน่ๆ|definitely
kàb|ขับ|drive
kâang-kâang|ข้างๆ|next to
mûea-cháo|เมื่อเช้า|this morning (earlier today)
kui|คุย|chat; talk
diaw|เดียว|alone; only one
grà-dàad|กระดาษ|paper
tee-lá|ทีละ|(so many) at a time
dtua-nǎng-sǔe|ตัวหนังสือ|writing; letters
tee|ที|time; occasion
kà-nǒm|ขนม|snack; something sweet
tûm|ทุ่ม|o’clock in the evening (one tûm is 7 p.m., two is 8)
nêe-ayng|นี่เอง|(so it was) this, all along
sùd-soi|สุดซอย|the end of the soi
kóh|เคาะ|knock
tǔe|ถือ|hold; carry
kwaam-láb|ความลับ|secret
wíd-tá-yú|วิทยุ|radio
chong|ชง|make (tea, coffee)
hǔa-jai|หัวใจ|heart
wan-aa-tíd|วันอาทิตย์|Sunday
róhng-hâi|ร้องไห้|cry`);
MORE.chapters=[
{id:'fan',title:'The fan that went out at night',th:[['พัดลม','pád-lom'],['หาย','hǎai','disappear; go missing'],['ไป','bpai']],tease:'May’s fan breaks. By morning it’s gone.',key:'พัดลม เสีย หาย นักสืบ',lines:[
 ['',[['เมย์','may'],['เพิ่ง','pôeng'],['ย้าย','yáai'],['มา','maa'],['อยู่','yùu'],['ซอย','soi'],['นี้','née']],'May has only just moved to this soi.'],
 ['',[['เมย์','may'],['เปิด','bpòed'],['พัดลม','pád-lom'],',',['แต่','dtàe'],['ไม่','mâi'],['มี','mee'],['ลม','lom'],['เลย','loei']],'May turns on the fan, but no air comes out at all.'],
 ['May',[['อ้าว','âaw'],',',['พัดลม','pád-lom'],['เสีย','sǐa'],['อีก','ìig'],['แล้ว','láew']],'Oh no, the fan’s broken again.'],
 ['',[['เมย์','may'],['เอา','ao'],['พัดลม','pád-lom'],['เสีย','sǐa'],['ไป','bpai'],['วาง','waang'],['หน้า','nâa','in front of; face'],['บ้าน','bâan']],'May puts the broken fan outside the house.'],
 ['May',[['พรุ่งนี้','prûng-née'],['ค่อย','kôi','then; not until'],['ทิ้ง','tíng'],['แล้วกัน','láew-gan']],'I’ll throw it out tomorrow.'],
 ['',[['เช้า','cháo'],['วัน','wan'],['ต่อมา','dtòh-maa'],',',['พัดลม','pád-lom'],['หาย','hǎai','disappear; go missing'],['ไป','bpai']],'The next morning, the fan is gone.'],
 ['',[['เด็ก','dèg'],['คน','khon'],['หนึ่ง','nùeng'],['เดิน','doen'],['มา','maa'],['หา','hǎa'],['เมย์','may']],'A child walks up to May.'],
 ['Bpoh',[['สวัสดี','sà-wàd-dee'],['ครับ','khráb'],',',['ผม','phǒm'],['ชื่อ','chûe'],['ปอ','bpoh'],',',['ผม','phǒm'],['เป็น','bpen'],['นักสืบ','nág-sùeb']],'Hello. My name’s Bpoh. I’m a detective.'],
 ['May',[['นักสืบ','nág-sùeb'],['เหรอ','rǒe'],'?',['อายุ','aa-yú'],['เท่าไหร่','tâo-rài'],['จ๊ะ','já'],'?'],'A detective? How old are you?'],
 ['Bpoh',[['เก้า','gâo'],['ขวบ','kùab'],['ครับ','khráb'],',',['แต่','dtàe'],['ผม','phǒm'],['เก่ง','gèng'],['มาก','mâag']],'Nine. But I’m very good.'],
 ['Bpoh',[['ถ้า','tâa'],['ของ','kǒhng'],['หาย','hǎai','disappear; go missing'],',',['ทุก','túg'],['คน','khon'],['มา','maa'],['หา','hǎa'],['ผม','phǒm']],'When things go missing, everyone comes to me.'],
 ['May',[['แล้ว','láew'],['หา','hǎa'],['เจอ','joe'],['ไหม','mái'],'?'],'And do you find them?'],
 ['Bpoh',[['ยัง','yang'],['ไม่','mâi'],['เคย','koei'],['เจอ','joe'],['ครับ','khráb']],'Not so far.'],
 ['Bpoh',[['วันนี้','wan-née'],['อะไร','à-rai'],['หาย','hǎai','disappear; go missing'],['ครับ','khráb'],'?'],'What’s missing today?'],
 ['May',[['พัดลม','pád-lom'],['หาย','hǎai','disappear; go missing'],['จ้ะ','jâ'],',',['แต่','dtàe'],['มัน','man'],['เสีย','sǐa'],['แล้ว','láew'],['นะ','ná']],'My fan. But it was broken, you know.'],
 ['',[['นักสืบ','nág-sùeb'],['ปอ','bpoh'],['ดู','duu'],['ประตู','bprà-dtuu'],',',['แล้ว','láew','then'],['ก็','gôh'],['ดู','duu'],['เมย์','may']],'Detective Bpoh looks at the door, and then looks at May.'],
 ['Bpoh',[['ขโมย','kà-moi','thief; steal'],['จะ','jà'],['เอา','ao'],['พัดลม','pád-lom'],['เสีย','sǐa'],['ไป','bpai'],['ทำไม','tam-mai'],['ครับ','khráb'],'?'],'Why would a thief take a broken fan?'],
 ['Bpoh',[['นักสืบ','nág-sùeb'],['ชอบ','chôhb'],['เรื่อง','rûeang'],['แปลก','bplàeg']],'Detectives like strange things.'],
 ['',[['คืน','kuen','night'],['นั้น','nán'],['เมย์','may'],['นอน','nohn'],['ไม่','mâi'],['หลับ','làb'],',',['เพราะ','próh'],['ร้อน','róhn'],['มาก','mâag']],'That night May can’t sleep, because it’s so hot.'],
 ['',[['ตอนเช้า','dtohn-cháo'],['เมย์','may'],['เปิด','bpòed'],['ประตู','bprà-dtuu'],['บ้าน','bâan']],'In the morning, May opens the front door.'],
 ['',[['พัดลม','pád-lom'],['กลับ','glàb'],['มา','maa'],['แล้ว','láew']],'The fan is back.']],
 q:[['What was wrong with May’s fan before it disappeared?','It didn’t work','It was too loud','It belonged to someone else','It had fallen over'],
  ['How many missing things has Bpoh found so far?','None','One','Nine','Everything he was asked to find'],
  ['What puzzles Bpoh about the thief?','They took something broken','They came in the daytime','They left the door open','They took only one shoe'],
  ['What does May find at the end?','The fan is back','A new fan','A note from Bpoh','Bpoh asleep at the door']]},
{id:'kind',title:'The kind thief',th:[['ขโมย','kà-moi'],['ใจดี','jai-dee']],tease:'The fan is back, and something about it has changed.',key:'ซ่อม ขโมย จุด ใจดี',lines:[
 ['',[['เมย์','may'],['เอา','ao'],['พัดลม','pád-lom'],['เข้า','kâo'],['บ้าน','bâan'],',',['แล้ว','láew','then'],['ลอง','lohng'],['เปิด','bpòed'],['ดู','duu']],'May takes it indoors and tries turning it on.'],
 ['May',[['โห','hǒh'],',',['เย็น','yen'],['จัง','jang']],'Wow, that’s nice and cool.'],
 ['',[['เมย์','may'],['รีบ','rêeb'],['ไป','bpai'],['หา','hǎa'],['ปอ','bpoh']],'May hurries off to find Bpoh.'],
 ['May',[['ปอ','bpoh'],',',['พัดลม','pád-lom'],['กลับ','glàb'],['มา','maa'],['แล้ว','láew'],',',['มี','mee'],['คน','khon'],['ซ่อม','sôhm'],['ให้','hâi','for (someone)'],['ด้วย','dûay']],'Bpoh, the fan’s back. And someone’s repaired it for me.'],
 ['Bpoh',[['ขโมย','kà-moi'],['ซ่อม','sôhm'],['พัดลม','pád-lom'],['ให้','hâi','for (someone)'],['พี่','pêe','you (to someone older)'],['เหรอ','rǒe'],['ครับ','khráb'],'?'],'The thief repaired your fan for you?'],
 ['May',[['ใช่','châi'],['จ้ะ','jâ'],',',['ขโมย','kà-moi'],['ซ่อม','sôhm'],['ให้','hâi','for (someone)'],',',['ใจดี','jai-dee'],['มาก','mâag']],'Yes, the thief did. Very kind.'],
 ['Bpoh',[['ขโมย','kà-moi'],['ที่ไหน','têe-nǎi'],['ใจดี','jai-dee'],['แบบนี้','bàeb-née']],'What sort of thief is as kind as that?'],
 ['',[['ปอ','bpoh'],['เขียน','kǐan'],['ใน','nai'],['สมุด','sà-mùd'],['ว่า','wâa'],',',['ขโมย','kà-moi'],['ใจดี','jai-dee']],'Bpoh writes in his notebook: kind thief.'],
 ['Bpoh',[['เมื่อคืน','mûea-kuen'],['พี่','pêe','you (to someone older)'],['ได้ยิน','dâai-yin'],['เสียง','sǐang'],['อะไร','à-rai'],['ไหม','mái'],['ครับ','khráb'],'?'],'Did you hear anything last night?'],
 ['May',[['ได้ยิน','dâai-yin'],['แต่','dtàe','only'],['เสียง','sǐang'],['แมว','maew']],'Only a cat.'],
 ['',[['ปอ','bpoh'],['ดู','duu'],['ข้างหลัง','kâang-lǎng'],['พัดลม','pád-lom']],'Bpoh looks at the back of the fan.'],
 ['Bpoh',[['พี่','pêe'],['เมย์','may'],',',['ดู','duu'],['นี่','nêe','this; here'],['ครับ','khráb'],',',['มี','mee'],['จุด','jùd','dot; point'],['สีแดง','sěe-daeng']],'May, look at this. There’s a red dot.'],
 ['May',[['จุด','jùd','dot; point'],['แดง','daeng'],['เหรอ','rǒe'],'?',['เมื่อก่อน','mûea-gòhn'],['ไม่','mâi'],['มี','mee'],['จุด','jùd','dot; point'],['นี้','née'],['นะ','ná']],'A red dot? That wasn’t there before.'],
 ['Bpoh',[['คน','khon'],['ที่','têe'],['ซ่อม','sôhm'],['ทำ','tam'],['จุด','jùd','dot; point'],['นี้','née'],['ไว้','wái'],['ครับ','khráb']],'Whoever did the repair left it there.'],
 ['May',[['คน','khon'],['ใจดี','jai-dee'],['คน','khon'],['นี้','née'],['เป็น','bpen'],['ใคร','krai'],['ล่ะ','lâ'],'?'],'And who is this kind person?'],
 ['Bpoh',[['ยัง','yang'],['ไม่','mâi'],['รู้','rúu'],['ครับ','khráb'],',',['แต่','dtàe'],['ผม','phǒm'],['เป็น','bpen'],['นักสืบ','nág-sùeb'],',',['เดี๋ยว','dǐaw'],['ก็','gôh','(so, then)'],['รู้','rúu']],'I don’t know yet. But I’m a detective. I soon will.'],
 ['',[['แมว','maew'],['สีส้ม','sěe-sôm'],['ตัว','dtua'],['หนึ่ง','nùeng'],['เดิน','doen'],['มา','maa'],['นั่ง','nâng'],['หน้า','nâa','in front of; face'],['พัดลม','pád-lom']],'An orange cat walks over and sits down in front of the fan.'],
 ['Bpoh',[['ชื่อ','chûe'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['ครับ','khráb'],',',['เป็น','bpen'],['แมว','maew'],['ของ','kǒhng'],['ทุก','túg'],['คน','khon']],'He’s called Fried Rice. He’s everybody’s cat.'],
 ['Bpoh',[['มัน','man'],['ชอบ','chôhb'],['กิน','gin'],['ปลา','bplaa'],['มาก','mâag']],'He really loves fish.'],
 ['May',[['แล้ว','láew'],['ทำไม','tam-mai'],['ไม่','mâi'],['ชื่อ','chûe'],['ปลา','bplaa'],['ล่ะ','lâ'],'?'],'So why isn’t he called Fish?'],
 ['Bpoh',[['ชื่อ','chûe'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['น่ารัก','nâa-rág'],['กว่า','gwàa'],['ครับ','khráb']],'Fried Rice is a cuter name.'],
 ['',[['มี','mee'],['เสียง','sǐang'],['ดัง','dang'],['มา','maa'],['จาก','jàag'],['บ้าน','bâan'],['ป้า','bpâa'],['เจี๊ยบ','jíab']],'There’s a loud noise from Auntie Jíab’s house.'],
 ['Bpâa Jíab',[['ขโมย','kà-moi'],',',['ร่ม','rôm'],['ฉัน','chǎn'],['หาย','hǎai','disappear; go missing']],'Thief! My umbrella’s gone!']],
 q:[['What is different about the fan now?','It works, and it has a red dot','It’s a new colour','It’s noisier than before','One part is missing'],
  ['What did May hear in the night?','A cat','Someone walking','A motorbike','Rain'],
  ['Who does the orange cat belong to?','Everybody in the soi','May','Bpoh’s mother','Nobody knows'],
  ['What has Auntie Jíab lost?','Her umbrella','Her cat','Her fan','Her keys']]},
{id:'umbrella',title:'The umbrella and the chair',th:[['ร่ม','rôm'],['กับ','gàb'],['เก้าอี้','gâo-êe']],tease:'Two neighbours each think the other one did it.',key:'ร่ม เก้าอี้ หัก',lines:[
 ['May',[['ใจเย็นๆ','jai-yen-yen'],['ค่ะ','khâ'],',',['ร่ม','rôm'],['สี','sěe'],['อะไร','à-rai'],['คะ','khá'],'?'],'Don’t worry. What colour is the umbrella?'],
 ['Bpâa Jíab',[['สีฟ้า','sěe-fáa'],['จ้ะ','jâ'],',',['คัน','kan'],['ใหญ่','yài'],',',['แต่','dtàe'],['มัน','man'],['หัก','hàg'],['แล้ว','láew']],'Blue. A big one. But it was broken.'],
 ['Bpoh',[['ร่ม','rôm'],['หัก','hàg'],['เหรอ','rǒe'],['ครับ','khráb'],'?',['วาง','waang'],['ไว้','wái'],['ที่ไหน','têe-nǎi'],'?'],'A broken umbrella? Where did you leave it?'],
 ['Bpâa Jíab',[['หน้า','nâa','in front of; face'],['บ้าน','bâan'],',',['ป้า','bpâa','I (an older woman speaking)'],['ว่า','wâa','(with jà: was planning to)'],['จะ','jà'],['ทิ้ง','tíng'],['วันนี้','wan-née']],'Outside the house. I was going to throw it out today.'],
 ['Bpâa Jíab',[['ป้า','bpâa','I (an older woman speaking)'],['รู้','rúu'],['แล้ว','láew'],',',['ลุง','lung'],['ชัย','chai'],['เอา','ao'],['ไป','bpai'],['แน่ๆ','nâe-nâe']],'I know. Uncle Chai took it, for certain.'],
 ['',[['ลุง','lung'],['ชัย','chai'],['ขับ','kàb'],['แท็กซี่','tág-sêe'],',',['อยู่','yùu'],['บ้าน','bâan'],['ข้างๆ','kâang-kâang']],'Uncle Chai drives a taxi. He lives next door.'],
 ['Lung Chai',[['ผม','phǒm'],['ไม่','mâi'],['ได้','dâai','(with mâi: did not)'],['เอา','ao'],['ไป','bpai'],',',['ผม','phǒm'],['มี','mee'],['รถ','ród'],',',['ไม่','mâi'],['ต้อง','dtông'],['ใช้','chái'],['ร่ม','rôm']],'I didn’t take it. I’ve got a car. I don’t need an umbrella.'],
 ['Bpâa Jíab',[['แล้ว','láew'],['เมื่อเช้า','mûea-cháo'],['ยิ้ม','yím'],['ทำไม','tam-mai'],'?'],'Then why were you smiling this morning?'],
 ['Lung Chai',[['ผม','phǒm'],['ยิ้ม','yím'],['ทุกวัน','túg-wan'],',',['แล้ว','láew'],['เก้าอี้','gâo-êe'],['ผม','phǒm'],['ล่ะ','lâ'],'?',['ป้า','bpâa'],['เอา','ao'],['ไป','bpai'],['ใช่','châi'],['ไหม','mái'],'?'],'I smile every day. And what about my chair? You took it, didn’t you?'],
 ['Bpâa Jíab',[['เก้าอี้','gâo-êe'],['ขา','kǎa'],['หัก','hàg'],['น่ะ','nâ'],['เหรอ','rǒe'],'?',['ใคร','krai'],['จะ','jà'],['อยาก','yàag'],['ได้','dâai','get']],'The one with the broken leg? Who’d want it?'],
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['กับ','gàb'],['ลุง','lung'],['ชัย','chai'],['ไม่','mâi'],['คุย','kui'],['กัน','gan'],['ทั้ง','táng'],['วัน','wan']],'Auntie Jíab and Uncle Chai don’t speak to each other all day.'],
 ['',[['ตอนเช้า','dtohn-cháo'],['เมย์','may'],['ได้ยิน','dâai-yin'],['เสียง','sǐang'],['หัวเราะ','hǔa-róh']],'In the morning, May hears laughter.'],
 ['Bpâa Jíab',[['ขโมย','kà-moi','thief; steal'],['เอา','ao'],['ร่ม','rôm'],['มา','maa'],['คืน','kuen','give back'],['แล้ว','láew'],',',['ไม่','mâi'],['หัก','hàg'],['แล้ว','láew'],['ด้วย','dûay']],'The thief’s brought my umbrella back. And it isn’t broken any more.'],
 ['Lung Chai',[['เก้าอี้','gâo-êe'],['ผม','phǒm'],['ก็','gôh','also'],['กลับ','glàb'],['มา','maa'],',',['นั่ง','nâng'],['ได้','dâai'],['แล้ว','láew']],'My chair’s come back too. I can sit on it now.'],
 ['',[['ที่','têe','at'],['ร่ม','rôm'],['มี','mee'],['จุด','jùd','dot; point'],['แดง','daeng'],',',['ที่','têe','at'],['เก้าอี้','gâo-êe'],['ก็','gôh','also'],['มี','mee']],'There’s a red dot on the umbrella, and one on the chair too.'],
 ['Bpâa Jíab',[['ขอโทษ','kǒh-tôhd'],['นะ','ná'],['ลุง','lung']],'I’m sorry, Uncle.'],
 ['Lung Chai',[['ไม่เป็นไร','mâi-bpen-rai'],',',['มา','maa'],['นั่ง','nâng'],['เก้าอี้','gâo-êe'],['ผม','phǒm'],['สิ','sì']],'Never mind. Come and sit on my chair.'],
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['นั่ง','nâng'],',',['แล้ว','láew','then'],['ฝน','fǒn'],['ก็','gôh','(so, then)'],['ตก','dtòg']],'Auntie Jíab sits down, and it starts to rain.'],
 ['Bpâa Jíab',[['ร่ม','rôm'],['คัน','kan'],['นี้','née'],['ใหญ่','yài'],',',['ใช้','chái'],['ด้วยกัน','dûay-gan'],['ได้','dâai'],['นะ','ná']],'This umbrella’s big. We can share it.'],
 ['May',[['ปอ','bpoh'],',',['อย่า','yàa'],['บอก','bòhg'],['ใคร','krai'],['นะ','ná'],['ว่า','wâa','that'],['ขโมย','kà-moi','thief; steal'],['ซ่อม','sôhm'],['ของ','kǒhng'],['ให้','hâi','for (someone)']],'Bpoh, don’t tell anyone that the thief repairs things.'],
 ['',[['แต่','dtàe'],['ป้า','bpâa'],['เจี๊ยบ','jíab'],['โทร','toh'],['หา','hǎa'],['เพื่อน','pûean'],['แล้ว','láew']],'But Auntie Jíab has already phoned her friends.']],
 q:[['Who does Auntie Jíab blame at first?','Uncle Chai','May','Bpoh','The cat'],
  ['What had happened to Uncle Chai’s chair?','A leg had broken, and it had disappeared','He had lent it to someone','It was left out in the rain','Auntie Jíab had sat on it'],
  ['How do the two neighbours end up?','Friends again, sharing the umbrella','Still not speaking','Swapping houses','Looking for the thief together'],
  ['What does May ask Bpoh to do?','Keep quiet about the repairs','Tell everyone in the soi','Hide the umbrella','Go home and sleep']]},
{id:'full',title:'A soi full of broken things',th:[['ของ','kǒhng'],['เสีย','sǐa'],['เต็ม','dtem'],['ซอย','soi']],tease:'Once Auntie Jíab knows, everybody knows.',key:'นาฬิกา กระดาษ มอเตอร์ไซค์',lines:[
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['บอก','bòhg'],['ทุก','túg'],['คน','khon'],['แล้ว','láew']],'Auntie Jíab has told everyone.'],
 ['',[['เย็น','yen','evening'],['วัน','wan'],['นั้น','nán'],',',['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['ทุก','túg'],['หลัง','lǎng','(counts houses)'],['มี','mee'],['ของ','kǒhng'],['เสีย','sǐa']],'That evening there are broken things outside every house.'],
 ['',[['มี','mee'],['ทีวี','tee-wee'],',',['เตารีด','dtao-rêed'],',',['แล้ว','láew','then'],['ก็','gôh'],['กีตาร์','gee-dtâa'],['หัก','hàg']],'A TV, an iron and a broken guitar.'],
 ['May',[['โอ้โห','ôh-hǒh'],',',['ของ','kǒhng'],['เสีย','sǐa'],['เต็ม','dtem'],['ซอย','soi'],['เลย','loei']],'Goodness, the whole soi’s full of broken things.'],
 ['',[['กอล์ฟ','góhf'],['เอา','ao'],['มอเตอร์ไซค์','moh-dtoe-sai'],['มา','maa'],['จอด','jòhd'],['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['เมย์','may']],'Góhf parks his motorbike outside May’s house.'],
 ['Góhf',[['ขโมย','kà-moi','thief; steal'],['ซ่อม','sôhm'],['มอเตอร์ไซค์','moh-dtoe-sai'],['ได้','dâai'],['ไหม','mái'],['ครับ','khráb'],'?'],'Can the thief repair motorbikes?'],
 ['May',[['ไม่','mâi'],['รู้','rúu'],',',['แต่','dtàe'],['มอเตอร์ไซค์','moh-dtoe-sai'],['ใหญ่','yài'],['ไป','bpai','too much'],['นะ','ná']],'I don’t know. But a motorbike’s a bit big.'],
 ['',[['ลุง','lung'],['ชัย','chai'],['เอา','ao'],['เก้าอี้','gâo-êe'],['มา','maa'],['นั่ง','nâng'],['รอ','roh'],['หน้า','nâa','in front of; face'],['บ้าน','bâan']],'Uncle Chai brings out his chair and sits waiting outside his house.'],
 ['Lung Chai',[['รอ','roh'],['ขโมย','kà-moi','thief; steal'],',',['หลัง','lǎng','back; behind'],['ผม','phǒm'],['เสีย','sǐa'],',',['ซ่อม','sôhm'],['ได้','dâai'],['ไหม','mái'],'?'],'Waiting for the thief. My back’s broken down. Can it be repaired?'],
 ['Bpâa Jíab',[['ลุง','lung'],['เก่า','gào'],['เกิน','goen'],['ไป','bpai','(with goen: too)'],['แล้ว','láew'],',',['ซ่อม','sôhm'],['ไม่','mâi'],['ได้','dâai'],['หรอก','ròhg']],'You’re too old a model. There’s no repairing you.'],
 ['',[['ปอ','bpoh'],['เอา','ao'],['นาฬิกา','naa-lí-gaa'],['ของ','kǒhng'],['แม่','mâe'],['มา','maa'],['วาง','waang']],'Bpoh brings out his mother’s clock.'],
 ['Bpoh',[['นาฬิกา','naa-lí-gaa'],['ไม่','mâi'],['เดิน','doen','(of a clock) run'],['มา','maa'],['นาน','naan'],['แล้ว','láew'],['ครับ','khráb']],'It hasn’t run for a long time.'],
 ['',[['วัน','wan'],['ต่อมา','dtòh-maa'],',',['ทุก','túg'],['คน','khon'],['ตื่น','dtùen'],['เช้า','cháo'],['มาก','mâag']],'The next day, everyone wakes up very early.'],
 ['Bpâa Jíab',[['ทีวี','tee-wee'],['ฉัน','chǎn'],['ยัง','yang'],['เสีย','sǐa'],['อยู่','yùu']],'My TV’s still broken.'],
 ['Góhf',[['มอเตอร์ไซค์','moh-dtoe-sai'],['ผม','phǒm'],['ก็','gôh','also'],['ยัง','yang'],['เสีย','sǐa']],'So is my motorbike.'],
 ['Lung Chai',[['หลัง','lǎng','back; behind'],['ผม','phǒm'],['ก็','gôh','also'],['เหมือนกัน','mǔean-gan']],'So is my back.'],
 ['Bpoh',[['แต่','dtàe'],['นาฬิกา','naa-lí-gaa'],['ของ','kǒhng'],['แม่','mâe'],['เดิน','doen','(of a clock) run'],['แล้ว','láew'],['ครับ','khráb']],'But Mum’s clock is running.'],
 ['',[['ใต้','dtâi'],['นาฬิกา','naa-lí-gaa'],['มี','mee'],['กระดาษ','grà-dàad'],',',['เขียน','kǐan'],['ว่า','wâa'],',',['ทีละ','tee-lá'],['อัน','an'],['นะ','ná'],',',['เหนื่อย','nùeay']],'Under the clock is a piece of paper. It says: one at a time, please. I’m tired.'],
 ['Bpoh',[['ขโมย','kà-moi','thief; steal'],['บ่น','bòn'],['ด้วย','dûay']],'The thief complains as well.'],
 ['',[['เมย์','may'],['ดู','duu'],['กระดาษ','grà-dàad'],['อีก','ìig'],['ที','tee','time; occasion']],'May looks at the paper again.'],
 ['May',[['ตัวหนังสือ','dtua-nǎng-sǔe'],['ใหญ่','yài'],['มาก','mâag'],',',['เขา','káo'],['คง','kong'],['มอง','mohng'],['ไม่','mâi'],['ค่อย','kôi','(with mâi: hardly, not very)'],['เห็น','hěn']],'The writing’s very big. Perhaps they can’t see very well.'],
 ['Bpoh',[['กระดาษ','grà-dàad'],['นี้','née'],['สำคัญ','sǎm-kan']],'This paper is important.'],
 ['',[['ปอ','bpoh'],['เก็บ','gèb'],['กระดาษ','grà-dàad'],['ไว้','wái']],'Bpoh puts the paper away safely.'],
 ['Bpoh',[['คืนนี้','kuen-née'],['ผม','phǒm'],['จะ','jà'],['ไม่','mâi'],['นอน','nohn'],',',['จะ','jà'],['รอ','roh'],['ขโมย','kà-moi','thief; steal']],'I’m not going to sleep tonight. I’m going to wait for the thief.']],
 q:[['Why is the soi full of broken things?','People hope the thief will repair them','It’s the day the rubbish goes','There was a storm','Someone is moving house'],
  ['What does Uncle Chai want repaired?','His back','His taxi','His chair','His TV'],
  ['Which thing was repaired that night?','The clock','The motorbike','The TV','The guitar'],
  ['What does the note say?','One at a time, because the writer is tired','Stop leaving rubbish here','Come and collect your things','The motorbike costs too much']]},
{id:'awake',title:'The night nobody slept',th:[['คืน','kuen','night'],['ที่','têe'],['ไม่','mâi'],['มี','mee'],['ใคร','krai','anyone'],['นอน','nohn']],tease:'May and Bpoh wait up for the thief, with coffee and milk.',key:'หลับ ไฟฉาย ผ้าห่ม',lines:[
 ['',[['คืนนี้','kuen-née'],['เมย์','may'],['กับ','gàb'],['ปอ','bpoh'],['นั่ง','nâng'],['อยู่','yùu'],['หลัง','lǎng','behind'],['ประตู','bprà-dtuu']],'Tonight May and Bpoh are sitting behind the door.'],
 ['May',[['แม่','mâe'],['รู้','rúu'],['ไหม','mái'],['ว่า','wâa'],['ปอ','bpoh'],['อยู่','yùu'],['ที่นี่','têe-nêe'],'?'],'Does your mum know you’re here?'],
 ['Bpoh',[['รู้','rúu'],['ครับ','khráb'],',',['แม่','mâe'],['ฝาก','fàag','send (something) with someone'],['ขนม','kà-nǒm'],['มา','maa'],['ด้วย','dûay']],'Yes. She sent some snacks too.'],
 ['',[['บีม','beem'],['เอา','ao'],['กาแฟ','gaa-fae'],['มา','maa'],['ให้','hâi'],['เมย์','may']],'Beem from the café brings May a coffee.'],
 ['Beem',[['นี่','nêe','this; here'],['นม','nom'],['ของ','kǒhng'],['นักสืบ','nág-sùeb'],['ครับ','khráb']],'And here’s the detective’s milk.'],
 ['Bpoh',[['ผม','phǒm'],['อยาก','yàag'],['กิน','gin','drink; eat'],['กาแฟ','gaa-fae']],'I want coffee.'],
 ['May',[['ไม่','mâi'],['ได้','dâai'],',',['เดี๋ยว','dǐaw'],['นอน','nohn'],['ไม่','mâi'],['หลับ','làb']],'No. You won’t be able to sleep.'],
 ['Bpoh',[['แต่','dtàe'],['คืนนี้','kuen-née'],['เรา','rao'],['ไม่','mâi'],['นอน','nohn'],['ครับ','khráb']],'But we’re not sleeping tonight.'],
 ['',[['ปอ','bpoh'],['มี','mee'],['ไฟฉาย','fai-chǎai'],['เก่าๆ','gào-gào']],'Bpoh has an old torch.'],
 ['May',[['ไฟฉาย','fai-chǎai'],['ใช้','chái'],['ได้','dâai'],['ไหม','mái'],'?'],'Does the torch work?'],
 ['Bpoh',[['ไม่','mâi'],['ได้','dâai'],['ครับ','khráb'],',',['แต่','dtàe'],['นักสืบ','nág-sùeb'],['ต้อง','dtông'],['มี','mee'],['ไฟฉาย','fai-chǎai']],'No. But a detective has to have a torch.'],
 ['',[['ปอ','bpoh'],['ดู','duu'],['นาฬิกา','naa-lí-gaa'],',',['สี่','sèe'],['ทุ่ม','tûm'],['แล้ว','láew'],',',['ซอย','soi'],['เงียบ','ngîab']],'Bpoh looks at the clock. It’s ten. The soi is quiet.'],
 ['Bpoh',[['เสียง','sǐang'],['อะไร','à-rai'],['ครับ','khráb'],'?'],'What’s that sound?'],
 ['May',[['เงียบๆ','ngîab-ngîab'],['นะ','ná'],',',['มี','mee'],['คน','khon'],['เดิน','doen'],['มา','maa']],'Quiet. Someone’s coming.'],
 ['',[['แต่','dtàe'],['ไม่','mâi'],['ใช่','châi'],['คน','khon'],',',['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['นี่เอง','nêe-ayng']],'But it isn’t a person. It’s only Fried Rice.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['นั่ง','nâng'],['รอ','roh'],['ใคร','krai','someone'],['สัก','sàg','(with krai: someone or other)'],['คน','khon']],'Fried Rice sits and waits for somebody.'],
 ['',[['ตี','dtee','o’clock (in the small hours)'],['สอง','sǒng'],',',['ปอ','bpoh'],['หลับ','làb'],['แล้ว','láew']],'Two in the morning. Bpoh is asleep.'],
 ['May',[['ปอ','bpoh'],',',['อย่า','yàa'],['หลับ','làb'],['นะ','ná']],'Bpoh, don’t fall asleep.'],
 ['',[['แต่','dtàe'],['ไม่','mâi'],['นาน','naan'],',',['เมย์','may'],['ก็','gôh','also'],['หลับ','làb'],['เหมือนกัน','mǔean-gan']],'But before long May is asleep too.'],
 ['',[['ตอนเช้า','dtohn-cháo'],['เมย์','may'],['ตื่น','dtùen'],',',['มี','mee'],['ผ้าห่ม','pâa-hòm'],['อยู่','yùu'],['บน','bon'],['ตัว','dtua']],'In the morning May wakes up. There’s a blanket over her.'],
 ['May',[['ผ้าห่ม','pâa-hòm'],['ใคร','krai'],'?',['ปอ','bpoh'],['ก็','gôh','also'],['มี','mee'],['ผ้าห่ม','pâa-hòm'],['เหมือนกัน','mǔean-gan']],'Whose blanket is this? You’ve got one too.'],
 ['',[['ปอ','bpoh'],['ลอง','lohng'],['เปิด','bpòed'],['ไฟฉาย','fai-chǎai'],',',['ไฟฉาย','fai-chǎai'],['ติด','dtìd','come on, start; stuck'],['แล้ว','láew'],',',['มี','mee'],['จุด','jùd','dot; point'],['แดง','daeng'],['ด้วย','dûay']],'Bpoh tries the torch. It works. And it has a red dot.'],
 ['Bpoh',[['ขโมย','kà-moi','thief; steal'],['มา','maa'],['แล้ว','láew'],',',['แล้ว','láew','then'],['ก็','gôh'],['ไป','bpai'],['แล้ว','láew']],'The thief has been. And gone.'],
 ['May',[['เขา','káo'],['กลัว','glua'],['เรา','rao'],['หนาว','nǎao'],['ด้วย','dûay']],'They were worried we’d be cold, too.'],
 ['Bpoh',[['ผ้าห่ม','pâa-hòm'],['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa'],['ครับ','khráb']],'The blanket smells of fish.'],
 ['Bpoh',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['รู้','rúu'],['ว่า','wâa'],['ขโมย','kà-moi','thief; steal'],['เป็น','bpen'],['ใคร','krai'],['ครับ','khráb']],'Fried Rice knows who the thief is.']],
 q:[['Why does May say no to coffee for Bpoh?','It would keep him awake','It’s too hot','There’s only one cup','His mother said no'],
  ['Why has Bpoh brought a torch that doesn’t work?','He thinks a detective has to have one','He wants May to buy a new one','He didn’t know it was broken','It belongs to his mother'],
  ['What happened while they were asleep?','Someone covered them up and mended the torch','The cat ate the snacks','Bpoh’s mother took him home','It rained on them'],
  ['What is the clue in the morning?','The blanket smells of fish','A shoe left by the door','Another note','Red paint on the road']]},
{id:'follow',title:'Follow that cat',th:[['ตาม','dtaam'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['ไป','bpai']],tease:'Only one person in the soi knows the thief, and he isn’t a person.',key:'กลิ่น สุดซอย เคาะ',lines:[
 ['',[['เย็น','yen','evening'],['วัน','wan'],['นั้น','nán'],['เมย์','may'],['กับ','gàb'],['ปอ','bpoh'],['ตาม','dtaam'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['ไป','bpai']],'That evening May and Bpoh follow Fried Rice.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['หยุด','yùd'],['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['ลุง','lung'],['ชัย','chai'],',',['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa']],'Fried Rice stops outside Uncle Chai’s. There’s a smell of fish.'],
 ['Bpoh',[['ลุง','lung'],['ชัย','chai'],['เป็น','bpen'],['คน','khon'],['ซ่อม','sôhm'],['ใช่','châi'],['ไหม','mái'],['ครับ','khráb'],'?'],'Uncle Chai, you’re the one who does the repairs, aren’t you?'],
 ['Lung Chai',[['ลุง','lung','I (an older man speaking)'],['เหรอ','rǒe'],'?',['ลุง','lung','I (an older man speaking)'],['ขับ','kàb'],['รถ','ród'],['เป็น','bpen','know how to'],['อย่าง','yàang'],['เดียว','diaw']],'Me? Driving is the only thing I can do.'],
 ['Lung Chai',[['ก๊อกน้ำ','góhg-náam'],['บ้าน','bâan'],['ลุง','lung','I (an older man speaking)'],['ยัง','yang'],['รั่ว','rûa'],['อยู่','yùu'],['เลย','loei']],'My own tap’s still leaking.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['กิน','gin'],['ปลา','bplaa'],['ลุง','lung'],['ชัย','chai'],['ไป','bpai'],['หนึ่ง','nùeng'],['ตัว','dtua'],',',['แล้ว','láew','then'],['เดิน','doen'],['ต่อ','dtòh']],'Fried Rice eats one of Uncle Chai’s fish, then walks on.'],
 ['Bpoh',[['ไม่','mâi'],['ใช่','châi'],['กลิ่น','glìn'],['นี้','née'],['ครับ','khráb'],',',['กลิ่น','glìn'],['ผ้าห่ม','pâa-hòm'],['หอม','hǒhm'],['กว่า','gwàa']],'It’s not this smell. The blanket smelled better.'],
 ['',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['เดิน','doen'],['ไป','bpai'],['ถึง','tǔeng'],['บ้าน','bâan'],['สุดซอย','sùd-soi']],'Fried Rice walks to the house at the end of the soi.'],
 ['May',[['บ้าน','bâan'],['สุดซอย','sùd-soi'],['บ้าน','bâan'],['ใคร','krai'],'?'],'Whose is the house at the end?'],
 ['Bpoh',[['ยาย','yaai'],['บัว','bua'],['ครับ','khráb'],',',['ยาย','yaai'],['อยู่','yùu'],['คน','khon'],['เดียว','diaw']],'Grandma Bua’s. She lives alone.'],
 ['',[['ป้า','bpâa'],['เจี๊ยบ','jíab'],['ถือ','tǔe'],['ร่ม','rôm'],['ตาม','dtaam'],['มา','maa'],['ด้วย','dûay']],'Auntie Jíab is following them, holding her umbrella.'],
 ['May',[['ป้า','bpâa'],['ตาม','dtaam'],['เรา','rao'],['มา','maa'],['ทำไม','tam-mai'],['คะ','khá'],'?'],'Why are you following us, Auntie?'],
 ['Bpâa Jíab',[['ไม่','mâi'],['ได้','dâai','(with mâi: did not)'],['ตาม','dtaam'],',',['แค่','kâe'],['เดิน','doen'],['ไป','bpai'],['สุดซอย','sùd-soi'],['เหมือนกัน','mǔean-gan']],'I’m not. I just happen to be walking to the end of the soi too.'],
 ['Bpâa Jíab',[['ไม่','mâi'],['ใช่','châi'],['ยาย','yaai'],['หรอก','ròhg'],',',['ยาย','yaai'],['นอน','nohn'],['สอง','sǒng'],['ทุ่ม','tûm'],['ทุกวัน','túg-wan']],'It won’t be Grandma. She goes to bed at eight every night.'],
 ['',[['บ้าน','bâan'],['สุดซอย','sùd-soi'],['เปิด','bpòed'],['ไฟ','fai'],['อยู่','yùu'],',',['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa'],['หอม','hǒhm'],['มาก','mâag']],'The light’s on in the last house. There’s a lovely smell of fish.'],
 ['Bpoh',[['กลิ่น','glìn'],['นี้','née'],['ครับ','khráb'],',',['พี่','pêe','you (to someone older)'],['เคาะ','kóh'],['สิ','sì']],'This is the smell. Knock.'],
 ['',[['เมย์','may'],['เคาะ','kóh'],['ประตู','bprà-dtuu'],',',['ไม่','mâi'],['มี','mee'],['ใคร','krai'],['ตอบ','dtòhb']],'May knocks at the door. Nobody answers.'],
 ['',[['ปอ','bpoh'],['เคาะ','kóh'],['อีก','ìig'],['ครั้ง','kráng']],'Bpoh knocks again.'],
 ['Yaai Bua',[['เข้า','kâo'],['มา','maa'],['สิ','sì'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],',',['ทำไม','tam-mai'],['วันนี้','wan-née'],['เคาะ','kóh'],['ประตู','bprà-dtuu'],['ล่ะ','lâ'],'?'],'Come in, Fried Rice. Why are you knocking today?'],
 ['',[['ประตู','bprà-dtuu'],['เปิด','bpòed'],',',['ยาย','yaai'],['บัว','bua'],['ถือ','tǔe'],['ไขควง','kǎi-kuang'],['อยู่','yùu']],'The door opens. Grandma Bua is holding a screwdriver.'],
 ['',[['ที่','têe','at'],['มือ','mue'],['ยาย','yaai'],['มี','mee'],['สีแดง','sěe-daeng']],'There’s red paint on her hand.'],
 ['Yaai Bua',[['อ้าว','âaw'],',',['ไม่','mâi'],['ใช่','châi'],['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['นี่','nêe','(shows surprise)']],'Oh. You’re not Fried Rice.']],
 q:[['Why do they decide Uncle Chai isn’t the one?','All he can do is drive, and his own tap leaks','He was away that night','He doesn’t like cats','He has no fish'],
  ['What does Auntie Jíab say when they catch her following them?','She’s just walking to the end of the soi too','She’s looking for the cat','She lives at the end of the soi','She heard a noise'],
  ['Why does Auntie Jíab think it can’t be Grandma Bua?','She goes to bed at eight','She’s away','She can’t stand cats','She has never left the house'],
  ['Who does Grandma Bua think is at the door?','The cat','Her son','The police','Uncle Chai']]},
{id:'secret',title:'Grandma Bua’s secret',th:[['ความลับ','kwaam-láb'],['ของ','kǒhng'],['ยาย','yaai'],['บัว','bua']],tease:'Tea, a very full house, and one thing that won’t mend.',key:'ความลับ บอก วิทยุ',lines:[
 ['',[['บ้าน','bâan'],['ยาย','yaai'],['บัว','bua'],['มี','mee'],['กลิ่น','glìn'],['ปลา','bplaa'],',',['และ','láe'],['มี','mee'],['ของ','kǒhng'],['เต็ม','dtem'],['ไป','bpai'],['หมด','mòd','(with dtem: completely, all over)']],'Grandma Bua’s house smells of fish, and there are things everywhere.'],
 ['Bpâa Jíab',[['นั่น','nân'],['ทีวี','tee-wee'],['ฉัน','chǎn'],['นี่','nêe','(shows surprise)']],'That’s my TV.'],
 ['Yaai Bua',[['ใกล้','glâi'],['เสร็จ','sèd'],['แล้ว','láew'],['จ้ะ','jâ']],'It’s nearly done, dear.'],
 ['Bpoh',[['ยาย','yaai'],['เป็น','bpen'],['ขโมย','kà-moi','thief; steal'],['ใจดี','jai-dee'],['เหรอ','rǒe'],['ครับ','khráb'],'?'],'Are you the kind thief?'],
 ['Yaai Bua',[['ยาย','yaai','I (a grandmother speaking)'],['ไม่','mâi'],['ได้','dâai','(with mâi: did not)'],['ขโมย','kà-moi'],',',['แค่','kâe'],['ยืม','yuem'],['ไป','bpai'],['ซ่อม','sôhm']],'I didn’t steal anything. I only borrowed things to repair.'],
 ['May',[['ทำไม','tam-mai'],['ไม่','mâi'],['บอก','bòhg'],['ใคร','krai'],['คะ','khá'],'?'],'Why didn’t you tell anyone?'],
 ['Yaai Bua',[['มัน','man'],['เป็น','bpen'],['ความลับ','kwaam-láb'],['จ้ะ','jâ']],'It’s a secret.'],
 ['',[['ยาย','yaai'],['บัว','bua'],['ชง','chong'],['ชา','chaa'],',',['แล้ว','láew','then'],['เล่า','lâo'],['ให้','hâi'],['ฟัง','fang']],'Grandma Bua makes tea and tells them the story.'],
 ['Yaai Bua',[['เมื่อก่อน','mûea-gòhn'],['ยาย','yaai','I (a grandmother speaking)'],['กับ','gàb'],['ตา','dtaa','grandfather'],['มี','mee'],['ร้าน','ráan'],['ซ่อม','sôhm'],['ของ','kǒhng']],'Grandpa and I used to have a repair shop.'],
 ['Yaai Bua',[['ตา','dtaa','grandfather'],['ทำ','tam'],['จุด','jùd','dot; point'],['แดง','daeng'],['ไว้','wái'],['ทุก','túg'],['อัน','an'],',',['บอก','bòhg'],['ว่า','wâa'],['เหมือน','mǔean'],['หัวใจ','hǔa-jai']],'Grandpa put a red dot on everything. He said it was like a heart.'],
 ['Yaai Bua',[['พอ','poh','once; when'],['ตา','dtaa','grandfather'],['เสีย','sǐa','pass away (a gentle word for dying)'],',',['ร้าน','ráan'],['ก็','gôh','(so, then)'],['ปิด','bpìd']],'When Grandpa passed away, the shop closed.'],
 ['Yaai Bua',[['ลูก','lûug','son or daughter'],['บอก','bòhg'],['ให้','hâi','(tell someone) to'],['ยาย','yaai','I (a grandmother speaking)'],['พักผ่อน','pág-pòhn'],',',['แต่','dtàe'],['นอน','nohn'],['ไม่','mâi'],['หลับ','làb']],'My son tells me to rest, but I can’t sleep.'],
 ['Yaai Bua',[['ก็','gôh','(so, then)'],['เลย','loei','so; that’s why'],['เดิน','doen'],['ดู','duu'],['ว่า','wâa'],['ใคร','krai'],['มี','mee'],['ของ','kǒhng'],['เสีย','sǐa']],'So I walk around and see who has something broken.'],
 ['Yaai Bua',[['ถ้า','tâa'],['ลูก','lûug','son or daughter'],['รู้','rúu'],['ความลับ','kwaam-láb'],['นี้','née'],',',['เขา','káo'],['จะ','jà'],['บ่น','bòn']],'If my son finds out this secret, he’ll grumble.'],
 ['Bpoh',[['ข้าวผัด','kâaw-pàd','Fried Rice (the cat’s name)'],['รู้','rúu'],['ความลับ','kwaam-láb'],['ไหม','mái'],['ครับ','khráb'],'?'],'Does Fried Rice know the secret?'],
 ['Yaai Bua',[['รู้','rúu'],['สิ','sì'],',',['ยาย','yaai','I (a grandmother speaking)'],['ให้','hâi'],['ปลา','bplaa'],['มัน','man'],['ทุก','túg'],['คืน','kuen','night'],',',['มัน','man'],['เลย','loei','so; that’s why'],['ไม่','mâi'],['บอก','bòhg'],['ใคร','krai']],'Of course. I give him fish every night, so he doesn’t tell anyone.'],
 ['Bpâa Jíab',[['ฉัน','chǎn'],['เก็บ','gèb'],['ความลับ','kwaam-láb'],['เก่ง','gèng'],['นะ','ná']],'I’m good at keeping secrets.'],
 ['',[['ทุก','túg'],['คน','khon'],['มอง','mohng'],['ป้า','bpâa'],['เจี๊ยบ','jíab']],'Everyone looks at Auntie Jíab.'],
 ['',[['บน','bon'],['โต๊ะ','dtó'],['มี','mee'],['วิทยุ','wíd-tá-yú'],['เก่า','gào']],'On the table is an old radio.'],
 ['Bpoh',[['วิทยุ','wíd-tá-yú'],['นี้','née'],['ของ','kǒhng'],['ใคร','krai'],['ครับ','khráb'],'?'],'Whose radio is this?'],
 ['Yaai Bua',[['วิทยุ','wíd-tá-yú'],['ของ','kǒhng'],['ตา','dtaa','grandfather'],['จ้ะ','jâ'],',',['ข้างใน','kâang-nai'],['เล็ก','lég'],['มาก','mâag'],',',['ยาย','yaai','I (a grandmother speaking)'],['มอง','mohng'],['ไม่','mâi'],['เห็น','hěn']],'Grandpa’s. It’s very small inside, and I can’t see it.'],
 ['Yaai Bua',[['ซ่อม','sôhm'],['ได้','dâai'],['ทุก','túg'],['อย่าง','yàang'],',',['แต่','dtàe'],['ซ่อม','sôhm'],['วิทยุ','wíd-tá-yú'],['นี้','née'],['ไม่','mâi'],['ได้','dâai']],'I can repair anything. But I can’t repair this radio.']],
 q:[['What does Grandma Bua say about taking the things?','She was only borrowing them','She thought they were rubbish','The cat brought them','She meant to sell them'],
  ['What did the red dot mean to her husband?','It was like a heart','It meant the thing was sold','It meant danger','It was a mistake with the paint'],
  ['Why did she keep it secret?','Her son wants her to rest and would grumble','She was afraid of Auntie Jíab','It’s against the rules of the soi','She wanted to be paid'],
  ['Which thing can’t she repair?','Her husband’s radio','Auntie Jíab’s TV','The motorbike','Her own tap']]},
{id:'radio',title:'Grandpa’s radio',th:[['วิทยุ','wíd-tá-yú'],['ของ','kǒhng'],['ตา','dtaa','grandfather']],tease:'Now something has gone missing from the last house in the soi.',key:'วิทยุ เพลง อะไหล่',lines:[
 ['',[['เช้า','cháo'],['วันเสาร์','wan-sǎo'],',',['ยาย','yaai'],['บัว','bua'],['เคาะ','kóh'],['ประตู','bprà-dtuu'],['บ้าน','bâan'],['ปอ','bpoh']],'On Saturday morning, Grandma Bua knocks at Bpoh’s door.'],
 ['Yaai Bua',[['นักสืบ','nág-sùeb'],',',['ช่วย','chûay'],['ยาย','yaai','I (a grandmother speaking)'],['หน่อย','nòi'],',',['วิทยุ','wíd-tá-yú'],['ของ','kǒhng'],['ตา','dtaa','grandfather'],['หาย','hǎai','disappear; go missing']],'Detective, help me. Grandpa’s radio is missing.'],
 ['Bpoh',[['แปลก','bplàeg'],['จัง','jang'],',',['พรุ่งนี้','prûng-née'],['อาจจะ','àad-jà'],['กลับ','glàb'],['มา','maa'],['นะ','ná'],['ครับ','khráb']],'How strange. It might come back tomorrow.'],
 ['',[['ปอ','bpoh'],['พูด','pûud'],['แต่','dtàe'],['ไม่','mâi'],['มอง','mohng'],['ยาย','yaai']],'Bpoh says this without looking at her.'],
 ['',[['วิทยุ','wíd-tá-yú'],['อยู่','yùu'],['บ้าน','bâan'],['ลุง','lung'],['ชัย','chai']],'The radio is at Uncle Chai’s.'],
 ['Bpâa Jíab',[['นี่','nêe','this; here'],['เป็น','bpen'],['ความลับ','kwaam-láb'],',',['ป้า','bpâa','I (an older woman speaking)'],['บอก','bòhg'],['แค่','kâe'],['สิบ','sìb'],['คน','khon']],'This is a secret, mind. I’ve only told ten people.'],
 ['May',[['อะไหล่','à-lài'],['ชิ้น','chín'],['นี้','née'],['เสีย','sǐa'],['ค่ะ','khâ']],'This part’s broken.'],
 ['Góhf',[['อะไหล่','à-lài'],['วิทยุ','wíd-tá-yú'],['เก่า','gào'],['หา','hǎa'],['ยาก','yâag'],['ครับ','khráb']],'Parts for old radios are hard to find.'],
 ['',[['กอล์ฟ','góhf'],['โทร','toh'],['หา','hǎa'],['เพื่อน','pûean'],['สิบ','sìb'],['คน','khon'],',',['คน','khon'],['ที่','têe','(makes “tenth” from “ten”)'],['สิบ','sìb'],['มี','mee'],['อะไหล่','à-lài']],'Góhf phones ten friends. The tenth has the part.'],
 ['Lung Chai',[['มอเตอร์ไซค์','moh-dtoe-sai'],['เสีย','sǐa'],',',['ก็','gôh','(so, then)'],['ขึ้น','kûen','get in (a vehicle)'],['รถ','ród'],['ลุง','lung','I (an older man speaking)'],['สิ','sì']],'If your motorbike’s broken, get in my car.'],
 ['',[['คืน','kuen','night'],['นั้น','nán'],['ลุง','lung'],['ชัย','chai'],['ถือ','tǔe'],['ไฟฉาย','fai-chǎai'],',',['ปอ','bpoh'],['ใส่','sài'],['อะไหล่','à-lài']],'That night Uncle Chai holds the torch while Bpoh puts in the part.'],
 ['Bpoh',[['มือ','mue'],['ผม','phǒm'],['เล็ก','lég'],',',['ทำ','tam'],['ได้','dâai'],['ครับ','khráb']],'I’ve got small hands. I can do it.'],
 ['',[['วันอาทิตย์','wan-aa-tíd'],',',['วิทยุ','wíd-tá-yú'],['กลับ','glàb'],['มา','maa'],['แล้ว','láew']],'On Sunday the radio is back.'],
 ['',[['ยาย','yaai'],['เปิด','bpòed'],['วิทยุ','wíd-tá-yú'],',',['ได้ยิน','dâai-yin'],['เพลง','playng'],['เก่า','gào']],'Grandma turns on the radio and hears an old song.'],
 ['Yaai Bua',[['เพลง','playng'],['นี้','née'],['ตา','dtaa','grandfather'],['ชอบ','chôhb'],['มาก','mâag'],',',['เพลง','playng'],['ของ','kǒhng'],['เรา','rao']],'Grandpa loved this song. Our song.'],
 ['',[['ยาย','yaai'],['หัวเราะ','hǔa-róh'],',',['แล้ว','láew','then'],['ก็','gôh'],['ร้องไห้','róhng-hâi']],'Grandma laughs, and then she cries.'],
 ['',[['ข้างหลัง','kâang-lǎng'],['วิทยุ','wíd-tá-yú'],['มี','mee'],['จุด','jùd','dot; point'],['แดง','daeng']],'On the back of the radio is a red dot.'],
 ['Yaai Bua',[['ขโมย','kà-moi','thief; steal'],['คน','khon'],['นี้','née'],['ใจดี','jai-dee'],['จัง','jang'],',',['นักสืบ','nág-sùeb'],['หา','hǎa'],['เจอ','joe'],['ไหม','mái'],'?'],'What a kind thief. Did the detective find them?'],
 ['Bpoh',[['ยัง','yang'],['ไม่','mâi'],['เจอ','joe'],['ครับ','khráb']],'Not yet.'],
 ['',[['ตอนนี้','dtohn-née'],['หน้า','nâa','in front of; face'],['บ้าน','bâan'],['สุดซอย','sùd-soi'],['มี','mee'],['กระดาษ','grà-dàad'],['เขียน','kǐan'],['ว่า','wâa'],',',['ร้าน','ráan'],['ซ่อม','sôhm'],['ของ','kǒhng'],['ยาย','yaai'],['บัว','bua']],'Now there’s a notice outside the last house. It says: Grandma Bua’s repair shop.'],
 ['',[['ยาย','yaai'],['เปิด','bpòed'],['เพลง','playng'],',',['สอน','sǒhn'],['ลูก','lûug','son or daughter'],['กับ','gàb'],['ปอ','bpoh'],['ซ่อม','sôhm'],['ของ','kǒhng'],',',['ทีละ','tee-lá'],['อัน','an']],'Grandma plays songs and teaches her son and Bpoh to repair things, one at a time.'],
 ['Lung Chai',[['ยาย','yaai'],['ครับ','khráb'],',',['หลัง','lǎng','back; behind'],['ผม','phǒm'],['ซ่อม','sôhm'],['ได้','dâai'],['หรือ','rǔe'],['ยัง','yang'],'?'],'Grandma, can you repair my back now?']],
 q:[['Where was the radio really?','At Uncle Chai’s, being repaired','At a shop in town','Under Grandma Bua’s bed','In Bpoh’s notebook'],
  ['How did they get the part they needed?','The tenth friend Góhf phoned had one','They took it from the TV','Grandma Bua had a spare','The cat found it'],
  ['Why did Bpoh put the part in?','His hands were small enough','He had done it before','Nobody else was awake','Uncle Chai had gone home'],
  ['What is the last house in the soi now?','A repair shop','A coffee shop','Empty','A home for cats']]}
];
