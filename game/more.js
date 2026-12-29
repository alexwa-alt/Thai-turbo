// Content for the extra activities. MADE BY build.sh from data/: change it there.
var MORE={};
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
// Thai that a Thai speaker has checked. Add the Thai line or word here, exactly as written, and its "Not checked yet" mark disappears.
MORE.checked=[];
// CONTENT ONLY. Counting things: which counting word goes with what.
// One set per counting word: id, th, rom | share: what these things have in common, honestly | near: sets that could also be right for some of these things, so they are never offered as wrong answers
// an:1 means อัน is an acceptable fallback in speech for these things | times:1 means the set counts occasions, not things
// items, one per row. A word from the word lists: id|English for several of them. Any other word: id|Thai|romanised|English|English for several|picture
//   A ~ before the id turns the set's an rule round for that one thing (~kwaai: never อัน, although its set allows it). A picture that starts with @ is a person's portrait
// use: whole requests and questions, said by the player unless the ending shows otherwise. A noun followed by a number and the counting word also gives a wrong-order answer
{const l=(th,rom,en)=>({th,rom,en});
 const items=t=>t.trim().split('\n').map(r=>{let [id,...c]=r.split('|');const flip=id[0]==='~';if(flip)id=id.slice(1);return c.length===1?{id,flip,many:c[0]}:{id,flip,th:c[0],rom:c[1],en:c[2],many:c[3],pic:c[4]}});
MORE.count=[
{id:'dtua',th:'ตัว',rom:'dtua',an:1,near:['krueang','an'],
 share:'Animals, clothes and furniture: things with a body, or with arms and legs. Fans, speakers and guitars are in the group too, so the rule isn’t perfect.',
 items:items(`
gaoii|chairs
dto|tables
suea|shirts
gaanggeeng|pairs of trousers
grabprohng|skirts
~kwaai|buffalo
~gai|chickens
~cat|แมว|maew|cat|cats|cat
sohfaa|sofas
giitaa|guitars`),
 use:[l('เอาเสื้อสองตัวครับ','ao sûea sǒng dtua khráb','I’ll take two shirts, please.'),l('เอาสามตัวนี้ครับ','ao sǎam dtua née khráb','I’ll take these three shirts.'),l('เอาตัวไหนดีครับ','ao dtua nǎi dee khráb','Which shirt shall I get?')]},
{id:'an',th:'อัน',rom:'an',near:['dtua','bai','chin','kan','lem','paen'],
 share:'Small objects that have no special counting word of their own. It’s also the safe choice when you don’t know the right one, but never for people or animals.',
 items:items(`
maikwaen|coat hangers
kaikuang|screwdrivers
kohn|hammers
dtaliw|spatulas
tabpee|ladles
kiang|chopping boards
tiibpidtaa|eye masks
maitao|walking sticks`),
 use:[l('เอาไม้แขวนเสื้อห้าอันครับ','ao mái-kwǎen-sûea hâa an khráb','I’ll take five coat hangers, please.'),l('เอาสามอันนี้ครับ','ao sǎam an née khráb','I’ll take these three hangers.'),l('ใช้อันไหนดีครับ','chái an nǎi dee khráb','Which screwdriver should I use?')]},
{id:'bai',th:'ใบ',rom:'bai',an:1,near:['luug','paen','an','kuad','gaew','jaan','tung','glohng'],
 share:'Things that hold something, such as bags, pots and plates, and also cards and tickets. Hats and pillows are in the group too, for no obvious reason.',
 items:items(`
grabpao|bags
jaan|plates
muag|hats
mohn|pillows
moh|pots
grata|woks
btua|tickets
bad|cards
grabpaodoentaang|suitcases`),
 use:[l('ขอจานสองใบครับ','kǒh jaan sǒng bai khráb','Could I have two plates, please?'),l('เอาใบนี้ครับ','ao bai née khráb','I’ll take this bag.'),l('ใบไหนถูกกว่าครับ','bai nǎi tùug gwàa khráb','Which bag is cheaper?')]},
{id:'gaew',th:'แก้ว',rom:'gâew',near:['kuad','tung','glohng','bai'],
 share:'Drinks served in a glass or a cup. You count the container, so the same water in a bottle takes a different word.',
 items:items(`
coffee|กาแฟ|gaa-fae|coffee|cups of coffee|gaew
icedtea|ชาเย็น|chaa-yen|Thai iced tea|glasses of iced tea|
orangejuice|น้ำส้ม|nám-sôm|orange juice|glasses of orange juice|
naam|glasses of water
nom|glasses of milk`),
 use:[l('ขอกาแฟสองแก้วครับ','kǒh gaa-fae sǒng gâew khráb','Two coffees, please.'),l('ขอน้ำอีกแก้วครับ','kǒh náam ìig gâew khráb','Another glass of water, please.'),l('แก้วละเท่าไหร่ครับ','gâew lá tâo-rài khráb','How much is it for a glass?')]},
{id:'kuad',th:'ขวด',rom:'kùad',near:['gaew','tung','glohng','bai'],
 share:'Liquids that come in a bottle: you count the bottles. An empty bottle is different, because then it’s a container and takes bai.',
 items:items(`
naam|bottles of water
nambplaa|bottles of fish sauce
yaasaphom|bottles of shampoo
yaagaeai|bottles of cough medicine
naamyaa|bottles of washing-up liquid
naammannuad|bottles of massage oil`),
 use:[l('เอาน้ำสองขวดครับ','ao náam sǒng kùad khráb','Two bottles of water, please.'),l('เอาขวดเล็กครับ','ao kùad lég khráb','I’ll have the small bottle.'),l('ขวดนี้เท่าไหร่ครับ','kùad née tâo-rài khráb','How much is this bottle?')]},
{id:'khon',th:'คน',rom:'khon',living:1,near:[],
 share:'People of every kind. It’s also the word for “person”. Monks are the exception: they’re counted with rûub.',
 items:items(`
doctor|หมอ|mǒh|doctor|doctors|@ploi
changbpaa|plumbers
kaeg|guests
payaabaan|nurses
friend|เพื่อน|pûean|friend|friends|@bee
kid|เด็ก|dèg|child|children|
teacher|ครู|kruu|teacher|teachers|`),
 use:[l('มาสองคนครับ','maa sǒng khon khráb','There are two of us.'),l('มีลูกสามคนครับ','mee lûug sǎam khon khráb','I have three children.'),l('มากี่คนคะ','maa gèe khon khá','How many of you are there?')]},
{id:'kan',th:'คัน',rom:'kan',near:['an'],
 share:'Things you drive or push, and things you hold by a long handle, such as umbrellas, spoons and forks. Trains and planes take other words.',
 items:items(`
tagsii|taxis
mohdtoesai|motorbikes
dtugdtug|tuk-tuks
jaggrayaan|bicycles
graba|pickup trucks
~rom|umbrellas
~chohn|spoons
~sohmfork|forks`),
 use:[l('ขอร่มสองคันครับ','kǒh rôm sǒng kan khráb','Two umbrellas, please.'),l('คันนี้ไปสยามไหมครับ','kan née bpai sà-yǎam mái khráb','Does this bus go to Siam?'),l('คันไหนของคุณครับ','kan nǎi kǒhng khun khráb','Which car is yours?')]},
{id:'lem',th:'เล่ม',rom:'lêm',an:1,near:['paen','an'],
 share:'Books and anything bound like a book, and also knives, scissors, needles and candles. The two halves have nothing obvious in common, so learn both.',
 items:items(`
book|หนังสือ|nǎng-sǔe|book|books|
notebook|สมุด|sà-mùd|notebook|notebooks|samudbanchee
paadbpohd|passports
menuu|menus
meed|knives
gangrai|pairs of scissors
candle|เทียน|tian|candle|candles|`),
 use:[l('ขอเมนูสองเล่มครับ','kǒh may-nuu sǒng lêm khráb','Could we have two menus, please?'),l('ขอดูเล่มนั้นหน่อยครับ','kǒh duu lêm nán nòi khráb','Could I see that book, please?'),l('เล่มไหนสนุกครับ','lêm nǎi sà-nùg khráb','Which book is good fun?')]},
{id:'jaan',th:'จาน',rom:'jaan',near:['tung','glohng','chin','bai'],
 share:'Food served on a plate: you count the plates. Soup and noodles in broth come in a bowl, so they take chaam or tûay.',
 items:items(`
somdtam|plates of papaya salad
friedrice|ข้าวผัด|kâaw-pàd|fried rice|plates of fried rice|
padthai|ผัดไทย|pàd-tai|pad thai|plates of pad thai|
chickenrice|ข้าวมันไก่|kâaw-man-gài|chicken rice|plates of chicken rice|
basil|ผัดกะเพรา|pàd-gà-prao|stir-fry with holy basil|plates of basil stir-fry|`),
 use:[l('ขอข้าวผัดสองจานครับ','kǒh kâaw-pàd sǒng jaan khráb','Two plates of fried rice, please.'),l('เอาส้มตำจานหนึ่งครับ','ao sôm-dtam jaan nùeng khráb','One plate of papaya salad, please.'),l('ขออีกจานครับ','kǒh ìig jaan khráb','Another plate of that, please.')]},
{id:'luug',th:'ลูก',rom:'lûug',near:['bai','tung','glohng'],
 share:'Round things, mostly fruit and balls. Bananas count too, though they aren’t round, and so does a car battery.',
 items:items(`
manaao|limes
mango|มะม่วง|má-mûang|mango|mangoes|
dtaengmoh|watermelons
gluay|bananas
coconut|มะพร้าว|má-práaw|coconut|coconuts|
ball|ลูกบอล|lûug-bohn|ball|balls|
baed|car batteries`),
 use:[l('เอามะม่วงสามลูกครับ','ao má-mûang sǎam lûug khráb','Three mangoes, please.'),l('เอาสองลูกนี้ครับ','ao sǒng lûug née khráb','I’ll take these two mangoes.'),l('ลูกไหนสุกแล้วครับ','lûug nǎi sùg láew khráb','Which mango is ripe?')]},
{id:'paen',th:'แผ่น',rom:'pàen',near:['bai','chin','lem','glohng','puen'],
 share:'Flat, thin things: sheets of paper, slices of bread, tiles. Cards and tickets look as if they belong here, but they usually take bai.',
 items:items(`
paper|กระดาษ|grà-dàad|paper|sheets of paper|
~plaaddtoe|sticking plasters
~paentii|maps
kanombpang|slices of bread
tile|กระเบื้อง|grà-bûeang|tile|tiles|`),
 use:[l('ขอกระดาษสองแผ่นครับ','kǒh grà-dàad sǒng pàen khráb','Two sheets of paper, please.'),l('เอาขนมปังสามแผ่นครับ','ao kà-nǒm-bpang sǎam pàen khráb','Three slices of bread, please.'),l('ขออีกแผ่นครับ','kǒh ìig pàen khráb','Another sheet of paper, please.')]},
{id:'hohng',th:'ห้อง',rom:'hôhng',near:[],
 share:'Every kind of room. The word simply repeats: two bedrooms is hôhng-nohn sǒng hôhng. A whole house takes lǎng.',
 items:items(`
bedroom|ห้องนอน|hôhng-nohn|bedroom|bedrooms|
hohngnaam|bathrooms
hohnglohng|fitting rooms
classroom|ห้องเรียน|hôhng-rian|classroom|classrooms|
meetingroom|ห้องประชุม|hôhng-bprà-chum|meeting room|meeting rooms|`),
 use:[l('ขอสองห้องครับ','kǒh sǒng hôhng khráb','Two rooms, please.'),l('มีห้องนอนกี่ห้องครับ','mee hôhng-nohn gèe hôhng khráb','How many bedrooms are there?'),l('เอาห้องนี้ครับ','ao hôhng née khráb','I’ll take this room.')]},
{id:'kuu',th:'คู่',rom:'kûu',near:[],
 share:'Things that come in twos. One shoe on its own is kâang. Trousers and scissors are pairs in English but not in Thai.',
 items:items(`
rohngtaao|pairs of shoes
tungtaao|pairs of socks
dtagiab|pairs of chopsticks
rohngtaaodtae|pairs of flip-flops
glove|ถุงมือ|tǔng-mue|gloves|pairs of gloves|
earring|ต่างหู|dtàang-hǔu|earrings|pairs of earrings|`),
 use:[l('ขอตะเกียบสองคู่ครับ','kǒh dtà-gìab sǒng kûu khráb','Two pairs of chopsticks, please.'),l('เอารองเท้าคู่นี้ครับ','ao rohng-táao kûu née khráb','I’ll take this pair of shoes.'),l('คู่ไหนสวยกว่าครับ','kûu nǎi sǔay gwàa khráb','Which pair of shoes looks nicer?')]},
{id:'chin',th:'ชิ้น',rom:'chín',an:1,near:['an','paen','glohng','jaan','tung','dtua'],
 share:'Pieces and single items: a slice of cake, a spare part, a parcel. A slice of bread is flat and thin, so it takes pàen instead.',
 items:items(`
keg|pieces of cake
pizza|พิซซ่า|píd-sâa|pizza|slices of pizza|
sandwich|แซนด์วิช|saen-wíd|sandwich|sandwiches|
friedchicken|ไก่ทอด|gài-tôhd|fried chicken|pieces of fried chicken|
alai|spare parts
pasadu|parcels
naagaag|masks`),
 use:[l('ขอเค้กสองชิ้นครับ','kǒh kég sǒng chín khráb','Two pieces of cake, please.'),l('เอาสามชิ้นนี้ครับ','ao sǎam chín née khráb','I’ll take these three pieces of cake.'),l('ชิ้นละเท่าไหร่ครับ','chín lá tâo-rài khráb','How much is it for a piece?')]},
{id:'tung',th:'ถุง',rom:'tǔng',near:['glohng','gaew','kuad','jaan','chin','luug','bai'],
 share:'Anything sold by the bag: you count the bags. A bag with nothing in it is just a container, so it takes bai.',
 items:items(`
namkaeng|bags of ice
gunghaeng|bags of dried shrimp
bpui|bags of fertiliser
snack|ขนม|kà-nǒm|snack; sweet|bags of snacks|
rawrice|ข้าวสาร|kâaw-sǎan|uncooked rice|bags of uncooked rice|
fruit|ผลไม้|pǒn-lá-mái|fruit|bags of fruit|`),
 use:[l('เอาน้ำแข็งสองถุงครับ','ao nám-kǎeng sǒng tǔng khráb','Two bags of ice, please.'),l('เอาถุงใหญ่ครับ','ao tǔng yài khráb','I’ll take the big bag.'),l('ถุงละเท่าไหร่ครับ','tǔng lá tâo-rài khráb','How much is it for a bag?')]},
{id:'glohng',th:'กล่อง',rom:'glòhng',near:['tung','gaew','kuad','jaan','chin','paen','luug','bai'],
 share:'Anything sold by the box or the carton: you count the boxes. Change the packet and the word changes with it.',
 items:items(`
pongsagfohg|boxes of washing powder
nom|cartons of milk
plaaddtoe|boxes of plasters
naagaag|boxes of masks
cookie|คุกกี้|kúg-gêe|biscuit; cookie|boxes of biscuits|
tea|ชา|chaa|tea|boxes of tea|`),
 use:[l('เอานมสองกล่องครับ','ao nom sǒng glòhng khráb','Two cartons of milk, please.'),l('เอากล่องเล็กครับ','ao glòhng lég khráb','I’ll take the small box.'),l('กล่องนี้เท่าไหร่ครับ','glòhng née tâo-rài khráb','How much is this box?')]},
{id:'krang',th:'ครั้ง',rom:'kráng',times:1,near:[],
 share:'Not things but occasions: how many times something happens. In everyday speech you’ll also hear tee used the same way.',
 items:items(`
ringbell|ตีระฆัง|dtee rá-kang|ring the bell|ring the bell|rakang
takepill|กินยา|gin yaa|take medicine|take medicine|pill
gonorth|ไปเชียงใหม่|bpai chiang-mài|go to Chiang Mai|go to Chiang Mai|
washhands|ล้างมือ|láang mue|wash your hands|wash your hands|sabuu
seedoctor|ไปหาหมอ|bpai hǎa mǒh|go to the doctor|go to the doctor|@ploi`),
 use:[l('เคยไปเชียงใหม่สองครั้งครับ','koei bpai chiang-mài sǒng kráng khráb','I’ve been to Chiang Mai twice.'),l('ขออีกครั้งครับ','kǒh ìig kráng khráb','One more time, please.'),l('กินวันละสามครั้งค่ะ','gin wan lá sǎam kráng khâ','Take it three times a day.')]},
{id:'krueang',th:'เครื่อง',rom:'krûeang',an:1,near:['dtua','bai'],
 share:'Machines, mostly the kind you plug in, and phones. Fans and speakers usually take dtua, and cars take kan.',
 items:items(`
ae|air conditioners
tiiwii|TVs
krueangsagpaa|washing machines
maikrowef|microwaves
krueangbpan|blenders
krueangchong|coffee machines
phone|มือถือ|mue-tǔe|mobile phone|mobile phones|
computer|คอมพิวเตอร์|kohm-piw-dtôe|computer|computers|`),
 use:[l('ห้องนี้มีแอร์สองเครื่องครับ','hôhng née mee ae sǒng krûeang khráb','This room has two air conditioners.'),l('เครื่องนี้เสียครับ','krûeang née sǐa khráb','This washing machine is broken.'),l('เครื่องไหนดีกว่าครับ','krûeang nǎi dee gwàa khráb','Which phone is better?')]},
{id:'puen',th:'ผืน',rom:'pǔen',an:1,near:['paen'],
 share:'Pieces of cloth and mats that lie or hang flat: towels, blankets, curtains, flags. Once cloth is made into clothes it takes dtua.',
 items:items(`
paakonnuu|towels
paahom|blankets
paamaan|curtains
prom|rugs
tong|flags
sueayohka|yoga mats`),
 use:[l('ขอผ้าขนหนูสองผืนครับ','kǒh pâa-kǒn-nǔu sǒng pǔen khráb','Two towels, please.'),l('ผืนนี้นุ่มกว่าครับ','pǔen née nûm gwàa khráb','This blanket is softer.'),l('เอาผืนไหนดีครับ','ao pǔen nǎi dee khráb','Which rug shall I get?')]},
{id:'sen',th:'เส้น',rom:'sên',an:1,near:[],
 share:'Long, thin things that bend: belts, ropes, cables, necklaces. A tyre is in the group too, although it’s a ring.',
 items:items(`
kemkad|belts
yaang|tyres
saaichaad|charger cables
cheuaggradohd|skipping ropes
rope|เชือก|chûeag|rope|ropes|
necklace|สร้อยคอ|sôi-koh|necklace|necklaces|`),
 use:[l('เปลี่ยนยางสองเส้นครับ','bplìan yaang sǒng sên khráb','I need two tyres changed.'),l('เอาเข็มขัดเส้นนี้ครับ','ao kěm-kàd sên née khráb','I’ll take this belt.'),l('เส้นไหนยาวกว่าครับ','sên nǎi yaao gwàa khráb','Which cable is longer?')]},
];
(MORE.gloss??=[]).push(MORE.count.flatMap(s=>s.items).filter(i=>i.th&&!i.rom.includes(' ')).map(i=>`${i.rom}|${i.th}|${i.en}`).join('\n'));
}
(MORE.gloss??=[]).push(`kûu|คู่|pair; (counts things that come in twos)
láang|ล้าง|wash
chiang-mài|เชียงใหม่|Chiang Mai (a city)`);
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
// Fast ears: the careful form of a line, then how it sounds at everyday speed.
// careful Thai | romanised | everyday Thai | romanised | English | careful form, everyday form, wrong form | kind of change | place it belongs to, or empty | note
MORE.fastKinds={
 small:['Small words wear down','The commonest little words are said so often that they lose their ends or their length.'],
 joined:['Several sounds become one','Two or three syllables run together until only the last part is left.'],
 first:['The weak start drops off','Thai leans on the end of a word, so a light first syllable is easily lost.'],
 middle:['Long words lose their middle','Everyone uses these shorter versions in conversation.'],
 rl:['r and l disappear','After another consonant, r and l are often left out. The rest of the line tells you which word it is.'],
 tune:['The tone changes','A few very common words are nearly always said with a different tone from the one they’re written with.']};
MORE.fast=`
ไปด้วยกันไหม|bpai dûay-gan mái|ไปด้วยกันมะ|bpai dûay-gan má|Want to come along?|mái,má,ná|small||Between friends, mái is often cut down to a quick má.
ไปแล้วนะ|bpai láew ná|ไปละนะ|bpai lá ná|I’m off now.|láew,lá,lâi|small||láew is one of the commonest words in Thai, so it wears down to lá.
กินข้าวหรือยัง|gin kâaw rǔe yang|กินข้าวยัง|gin kâaw yang|Have you eaten yet?|rǔe yang,yang,yàang|small|kitchen|rǔe simply disappears. The question is still clear from yang.
จริงหรือเปล่า|jing rǔe bplào|จริงป่ะ|jing bpà|Really?|rǔe bplào,bpà,bpai|joined||Two syllables become one: rǔe goes, and bplào shrinks to bpà.
เขาไม่อยู่|kǎo mâi yùu|เค้าไม่อยู่|káo mâi yùu|She isn’t in.|kǎo,káo,kâo|tune|condo|Written with a rising tone, but nearly always said high: káo.
ทำอย่างไรดี|tam yàang-rai dee|ทำไงดี|tam ngai dee|What should we do?|yàang-rai,ngai,nai|joined||yàang-rai is mostly for writing. In between is yang-ngai. At speed only ngai is left.
อะไรนะ|à-rai ná|ไรนะ|rai ná|Sorry, what was that?|à-rai,rai,krai|first||The light à at the start is the first thing to go.
อย่างนี้ก็ได้|yàang-née gôh dâai|งี้ก็ได้|ngée gôh dâai|Like this is fine too.|yàang-née,ngée,née|joined|cafe|The ng at the end of yàang jumps onto née, and the rest drops off.
ไปกับใคร|bpai gàb krai|ไปกะใคร|bpai gà krai|Who are you going with?|gàb,gà,gôh|small||gàb loses the b at the end.
ไม่มีสตางค์|mâi mee sà-dtaang|ไม่มีตังค์|mâi mee dtang|I haven’t got any money.|sà-dtaang,dtang,dtaang|first||The light first syllable goes, and the long vowel turns short.
มีปลาสองตัว|mee bplaa sǒng dtua|มีปาสองตัว|mee bpaa sǒng dtua|There are two fish.|bplaa,bpaa,bpâa|rl|market|The l goes, so bplaa sounds like the word for “throw”. The rest of the line tells you it’s a fish.
ใกล้ถึงแล้ว|glâi tǔeng láew|ใก้ถึงละ|gâi tǔeng lá|Nearly there.|glâi,gâi,gài|rl|taxi|Two changes at once: the l of glâi goes, and láew becomes lá.
เรียนมหาวิทยาลัย|rian má-hǎa-wít-tá-yaa-lai|เรียนมหาลัย|rian má-hǎa-lai|I’m at university.|má-hǎa-wít-tá-yaa-lai,má-hǎa-lai,má-hǎa-chai|middle||Six syllables become three.
ขอบคุณครับ|kòhb-khun khráb|ขอบคุณคับ|kòhb-khun kháb|Thank you.|khráb,kháb,khâ|rl||The r goes. People even spell it this way in messages.
เปลี่ยนรถที่ไหน|bplìan ród têe-nǎi|เปี่ยนรถที่ไหน|bpìan ród têe-nǎi|Where do we change trains?|bplìan,bpìan,rian|rl|bts|The l goes, and bplìan becomes bpìan.
เติมเงินเท่าไรดี|dtoem-ngoen tâo-rai dee|เติมเงินเท่าไหร่ดี|dtoem-ngoen tâo-rài dee|How much should we top up?|tâo-rai,tâo-rài,tâo-gan|tune|bts|tâo-rai is the more formal form, used mostly in writing. In conversation the end is said low: tâo-rài.
รอนานหรือยัง|roh naan rǔe yang|รอนานรึยัง|roh naan rúe yang|Have you been waiting long?|rǔe yang,rúe yang,láew yang|small|bts|rǔe turns short and high. Said faster still, it disappears.
จอดตรงนี้ครับ|jòhd dtrong-née khráb|จอดตงนี้ครับ|jòhd dtong-née khráb|Stop here, please.|dtrong-née,dtong-née,dtohn-née|rl|taxi|The r of dtrong is often left out.
จะไปอย่างไรดี|jà bpai yàang-rai dee|จะไปยังไงดี|jà bpai yang-ngai dee|What’s the best way to get there?|yàang-rai,yang-ngai,yàang-née|joined|taxi|The r turns into a second ng. This is the normal spoken word for “how”, not slang.
นั่งมอเตอร์ไซค์เร็วกว่า|nâng moh-dtoe-sai reo gwàa|นั่งมอไซค์เร็วกว่า|nâng moh-sai reo gwàa|It’s quicker by motorbike.|moh-dtoe-sai,moh-sai,moh-fai|middle|taxi|The dtoe in the middle is dropped.
เอาอะไรดี|ao à-rai dee|เอาไรดี|ao rai dee|What shall we have?|à-rai,rai,lai|first|food|à-rai loses its light start once another word comes before it.
เผ็ดไหม|pèd mái|เผ็ดมะ|pèd má|Is it spicy?|mái,má,maa|small|food|A quick má does the same job as mái. Keep it for people you know well.
ยี่สิบห้าบาท|yêe-sìb hâa bàad|ยี่บห้าบาท|yîb hâa bàad|Twenty-five baht.|yêe-sìb,yîb,sìb|joined|food|yêe-sìb is squeezed into yîb when another number follows: 21 to 29.
หวานไปหรือเปล่า|wǎan bpai rǔe bplào|หวานไปป่าว|wǎan bpai bpàaw|Is it too sweet?|rǔe bplào,bpàaw,bpâa|joined|cafe|rǔe goes, and bplào loses its l.
เจอกันเมื่อไรดี|joe gan mûea-rai dee|เจอกันเมื่อไหร่ดี|joe gan mûea-rài dee|When shall we meet?|mûea-rai,mûea-rài,mûea-waan|tune|cafe|Like tâo-rài: the end is said low in conversation.
ลิฟต์เสียอีกแล้ว|líb sǐa ìig láew|ลิฟต์เสียอีกละ|líb sǐa ìig lá|The lift’s broken again.|láew,lá,ná|small|condo|At the end of a line láew is often just lá.
ลืมกุญแจหรือเปล่า|luem gun-jae rǔe bplào|ลืมกุญแจป่ะ|luem gun-jae bpà|Did you forget your keys?|rǔe bplào,bpà,bpàaw|joined|condo|bpà is the shortest form of rǔe bplào. It’s for friends and family.
สวัสดีครับป้า|sà-wàd-dee khráb bpâa|หวัดดีครับป้า|wàd-dee khráb bpâa|Hello, auntie.|sà-wàd-dee,wàd-dee,wan-dee|first||The light sà drops off. It’s friendly, so save it for people you know.
กิโลละเท่าไหร่|gì-loh lá tâo-rài|โลละเท่าไหร่|loh lá tâo-rài|How much is it a kilo?|gì-loh,loh,lûug|first|market|Shoppers and sellers both say loh for a kilo.
ขายอะไรบ้าง|kǎai à-rai bâang|ขายอะไรมั่ง|kǎai à-rai mâng|What do they sell?|bâang,mâng,mâag|small|market|bâang is often said mâng: a softer first sound and a shorter vowel.
เอาพริกด้วยไหม|ao príg dûay mái|เอาพิกด้วยไหม|ao píg dûay mái|Do you want chillies as well?|príg,píg,bpìd|rl|kitchen|The r goes, so príg sounds like píg.
อร่อยใช่ไหม|à-ròi châi mái|อร่อยใช่มะ|à-ròi châi má|It’s good, isn’t it?|mái,má,mâi|small|kitchen|mái shrinks here too, just as it does in other questions.
กล้วยสุกแล้ว|glûay sùg láew|ก้วยสุกแล้ว|gûay sùg láew|The bananas are ripe.|glûay,gûay,dûay|rl|farm|The l of glûay goes.
ฝนจะตกหรือเปล่า|fǒn jà dtòg rǔe bplào|ฝนจะตกรึเปล่า|fǒn jà dtòg rúe bplào|Is it going to rain?|rǔe,rúe,rohng|small|farm|rǔe turns short and high. This is the most usual way to say rǔe bplào.
น้ำท่วมหรือ|náam tûam rǔe|น้ำท่วมเหรอ|náam tûam rǒe|Is it flooded, then?|rǔe,rǒe,roh|small|farm|At the end of a question, rǔe becomes rǒe. You’ll hear this one many times a day.
ลุงอยู่โรงพยาบาล|lung yùu rohng-pá-yaa-baan|ลุงอยู่โรงบาล|lung yùu rohng-baan|Uncle is in hospital.|rohng-pá-yaa-baan,rohng-baan,rohng-rian|middle|clinic|The two light syllables in the middle go.
พรุ่งนี้ไปวัดกัน|prûng-née bpai wád gan|พุ่งนี้ไปวัดกัน|pûng-née bpai wád gan|Let’s go to the temple tomorrow.|prûng-née,pûng-née,mûea-née|rl|temple|The r of prûng is often left out.
อย่างนั้นไปก่อนนะ|yàang-nán bpai gòhn ná|งั้นไปก่อนนะ|ngán bpai gòhn ná|I’ll be off, then.|yàang-nán,ngán,nán|joined||yàang-nán shrinks to ngán. At the start of a line it means “in that case”.
เปิดประตูหน่อย|bpòed bprà-dtuu nòi|เปิดปะตูหน่อย|bpòed bpà-dtuu nòi|Open the door, would you?|bprà-dtuu,bpà-dtuu,dtûu|rl||The r in a light first syllable hardly ever survives at speed.
กลับบ้านกัน|glàb-bâan gan|กับบ้านกัน|gàb-bâan gan|Let’s go home.|glàb-bâan,gàb-bâan,gâo-bâan|rl||Without its l, glàb sounds exactly like gàb, “with”. Here bâan makes it clear.
ทำอย่างนั้นไม่ได้|tam yàang-nán mâi dâai|ทำงั้นไม่ได้|tam ngán mâi dâai|You can’t do that.|yàang-nán,ngán,ngaan|joined||The same change as ngée for yàang-née: only the last part is left.
ฉันไม่รู้|chǎn mâi rúu|ชั้นไม่รู้|chán mâi rúu|I don’t know.|chǎn,chán,chan|tune||Written with a rising tone, but usually said high: chán.
ดูอะไรอยู่|duu à-rai yùu|ดูไรอยู่|duu rai yùu|What are you watching?|à-rai,rai,rao|first||Only the second half of à-rai is left.
อยู่บ้านหรือเปล่า|yùu bâan rǔe bplào|อยู่บ้านป่าว|yùu bâan bpàaw|Are you at home?|rǔe bplào,bpàaw,bpai|joined||rǔe goes, and bplào loses its l.
คิดว่าอย่างไร|kíd wâa yàang-rai|คิดว่าไง|kíd wâa ngai|What do you think?|yàang-rai,ngai,rai|joined||At the end of a question, “how” is often just ngai.
มาสิ|maa sì|มาดิ|maa dì|Come on!|sì,dì,têe|small||Among friends sì is often said dì. It sounds a bit pushy with anyone else.
อยู่ที่ไหนแล้ว|yùu têe-nǎi láew|อยู่ไหนแล้ว|yùu nǎi láew|Where have you got to?|têe-nǎi,nǎi,nâi|first||têe drops off. After yùu or bpai, nǎi is enough.
เป็นอย่างไรบ้าง|bpen yàang-rai bâang|เป็นไงบ้าง|bpen ngai bâang|How are things?|yàang-rai,ngai,rai|joined||This is how friends ask each other. The careful version sounds like a letter.
`.trim().split('\n').map(l=>{const [th,rom,fth,from,en,gap,kind,at,note]=l.split('|');return {th,rom,fth,from,en,gap:gap.split(','),kind,note,...at&&{at}}});
// Meanings of the careful words that weren't in the game yet, and of the short forms. Brackets keep the short forms out of the player's own word reviews.
(MORE.gloss??=[]).push(`
yàang-rai|อย่างไร|how
tâo-rai|เท่าไร|how much
mûea-rai|เมื่อไร|when
sà-dtaang|สตางค์|money
má-hǎa-wít-tá-yaa-lai|มหาวิทยาลัย|university
má|มะ|(short for mái: makes it a question)
bpà|ป่ะ|(short for rǔe bplào: or not?)
bpàaw|ป่าว|(short for rǔe bplào: or not?)
káo|เค้า|(everyday sound of kǎo: he; she; they)
ngai|ไง|(short for yàang-rai: how)
rai|ไร|(short for à-rai: what)
ngée|งี้|(short for yàang-née: like this)
dtang|ตังค์|(short for sà-dtaang: money)
bpaa|ปา|(bplaa without the l: fish)
gâi|ใก้|(glâi without the l: near)
má-hǎa-lai|มหาลัย|(short for university)
kháb|คับ|(khráb without the r: polite ending, used by men)
bpìan|เปี่ยน|(bplìan without the l: change)
rúe|รึ|(short for rǔe: or)
dtong-née|ตงนี้|(dtrong-née without the r: right here)
moh-sai|มอไซค์|(short for moh-dtoe-sai: motorbike)
yîb|ยี่บ|(short for yêe-sìb: twenty)
wàd-dee|หวัดดี|(short for sà-wàd-dee: hello)
loh|โล|(short for gì-loh: kilo)
mâng|มั่ง|(everyday sound of bâang: some; what things)
píg|พิก|(príg without the r: chilli)
gûay|ก้วย|(glûay without the l: banana)
rohng-baan|โรงบาล|(short for hospital)
pûng-née|พุ่งนี้|(prûng-née without the r: tomorrow)
bpà-dtuu|ปะตู|(bprà-dtuu without the r: door)
gàb-bâan|กับบ้าน|(glàb-bâan without the l: go home)
dì|ดิ|(everyday sound of sì: urges someone on)
`);
// Lines whose English could answer for each other, so they are never offered together.
(MORE.alike??=[]).push(['I’m off now.','I’ll be off, then.']);
// Thai that a tutor has corrected. tools/checked.py writes these rows. The lines themselves are corrected where they are written;
// the rows here correct copies already saved in people's reviews (src/40-tutor-page.js), so never remove one.
// th, rom: the old line. to, torom: the new one. A row with no torom waits until it has one. en: what it means. d: when
MORE.fixes=[
];
// Questions about Thai still open, shown on the "Check the Thai" page. th, rom, en, say: the question
MORE.tutorAsk=[
{th:'เขา',rom:'káo',en:'he; she; they',say:'When people say this out loud, does it sound like เค้า? The game spells it two ways, kǎo and káo.'},
{th:'เมื่อกี้',rom:'mûea-gêe',en:'just now',say:'Is this how people usually say it?'},
{th:'ปกติ',rom:'bpòg-gà-dtì',en:'normally',say:'Is this how people usually say it, with three parts?'},
{th:'เจ๊',rom:'jéh',en:'big sister (Thai-Chinese)',say:'Is it jéh or jáy?'},
{th:'พลาสเตอร์',rom:'pláad-dtôe',en:'sticking plaster',say:'What tone does the last part take?'},
{th:'พาสปอร์ต',rom:'páad-bpòhd',en:'passport',say:'Two parts (páad-bpòhd) or three (pâad-sà-bpòhd)?'},
{th:'คีย์การ์ด',rom:'kee-gáad',en:'key card',say:'Is the last part gáad or gàad?'},
{th:'คลินิก',rom:'klí-nìg',en:'clinic',say:'Is it klí-nìg or klí-níg?'},
{th:'เอกซเรย์',rom:'èg-sá-ray',en:'X-ray',say:'Is the middle part high (sá) or low (sà)?'},
{th:'น้ำใจ',rom:'náam-jai',en:'kindness',say:'Is the first part short (nám) or long (náam)?'},
{th:'ห้อง',rom:'hôhng',en:'room',say:'Is the vowel long or short in ordinary speech? The same for น้อง.'},
{th:'เทียนหอม',rom:'tian-hǒhm',en:'scented candle',say:'How do you count one in a jar: เล่ม, อัน or แก้ว?'},
{th:'โคมไฟ',rom:'kohm-fai',en:'lamp; lantern',say:'How do you count a bedside lamp: ดวง, ตัว or ใบ?'},
{th:'คู่',rom:'kûu',en:'pair',say:'Is this usual for counting sandwiches?'},
{th:'ตัว',rom:'dtua',en:'counting word for furniture, clothes and animals',say:'Do people count floor lamps, letterboxes and air purifiers with this?'},
{th:'มาดิ',rom:'maa dì',en:'Come on!',say:'Does this fast form sound natural?'},
{th:'เผ็ดมะ',rom:'pèd má',en:'Is it spicy?',say:'Does this fast form sound natural?'},
{th:'สวัสดีครับป้า',rom:'sà-wàd-dee khráb bpâa',en:'Hello, auntie',say:'To a friend’s mother, is this too familiar?'},
{th:'คุณครับ',rom:'khun khráb',en:'Excuse me',say:'To a lecturer, would this raise an eyebrow?'},
{th:'ผ่านไฟแดงแล้วจอดได้เลยครับ',rom:'pàan fai-daeng láew jòhd dâai loei khráb',en:'You can stop once we’re past the lights',say:'Would you say this to a taxi driver?'},
{th:'ช่วยเบาแอร์หน่อยได้ไหมครับ',rom:'chûay bao ae nòi dâai mái khráb',en:'Could you turn the air con down?',say:'Does this mean less cold, or a slower fan?'},
{th:'กดชักโครกไม่ลง',rom:'gòd chág-krôhg mâi long',en:'The toilet won’t flush',say:'Is this natural?'},
];
// CONTENT ONLY. "This week's mission": one small thing to do in Thai in real life.
// id: never change one, the log uses it. do: the mission. say: lines to have ready, written with phǒm and khráb
MORE.missions=[
{id:'food',title:'Food and markets',list:[
{id:'mango',do:'Ask a stallholder where the mangoes come from.',say:[L('มะม่วงมาจากไหนครับ','má-mûang maa jàag nǎi khráb?','Where do the mangoes come from?'),L('หวานไหมครับ','wǎan mái khráb?','Are they sweet?'),L('เอากิโลหนึ่งครับ','ao gì-loh nùeng khráb','I’ll take a kilo.')]},
{id:'taste',do:'Ask to try a piece of fruit before you buy it.',say:[L('ขอชิมหน่อยได้ไหมครับ','kǒh chim nòi dâai mái khráb?','Can I try a bit?'),L('หวานดีครับ','wǎan dee khráb','It’s nice and sweet.')]},
{id:'today',do:'Ask someone selling food what’s good today, and order it.',say:[L('วันนี้มีอะไรอร่อยครับ','wan-née mee à-rai à-ròi khráb?','What’s good today?'),L('อันนี้เผ็ดไหมครับ','an-née pèd mái khráb?','Is this one spicy?'),L('งั้นเอาอันนี้ครับ','ngán ao an-née khráb','I’ll have this one, then.')]},
{id:'drink',do:'Order a drink exactly the way you like it, without pointing.',say:[L('ขอชาเย็นหวานน้อยครับ','kǒh chaa-yen wǎan-nói khráb','A Thai iced tea, less sweet, please.'),L('น้ำแข็งน้อยครับ','nám-kǎeng nói khráb','Not much ice, please.'),L('กลับบ้านครับ','glàb-bâan khráb','To take away, please.')]},
{id:'name',do:'Ask the name of a fruit or vegetable you don’t know.',say:[L('อันนี้เรียกว่าอะไรครับ','an-née rîag wâa à-rai khráb?','What’s this called?'),L('กินยังไงครับ','gin yang-ngai khráb?','How do you eat it?'),L('พูดอีกครั้งได้ไหมครับ','pûud ìig kráng dâai mái khráb?','Could you say that again?')]},
{id:'open',do:'Ask a stallholder how late they stay open.',say:[L('เปิดทุกวันไหมครับ','bpòed túg-wan mái khráb?','Are you open every day?'),L('ขายถึงกี่โมงครับ','kǎai tǔeng gèe mohng khráb?','What time do you sell until?'),L('พรุ่งนี้มาใหม่ครับ','prûng-née maa mài khráb','I’ll come back tomorrow.')]},
{id:'praise',do:'Tell a cook what you liked about the food.',say:[L('อร่อยมากครับ','à-ròi mâag khráb','That was delicious.'),L('ผมชอบน้ำซุปครับ','phǒm chôhb nám-súb khráb','I like the broth.'),L('แล้วจะมาอีกครับ','láew jà maa ìig khráb','I’ll come again.')]},
{id:'spice',do:'Order a dish and say how spicy you want it.',say:[L('เผ็ดนิดเดียวครับ','pèd níd-diaw khráb','Just a tiny bit spicy, please.'),L('ไม่ใส่ผักชีครับ','mâi sài pàg-chee khráb','No coriander, please.'),L('ขอไข่ดาวด้วยครับ','kǒh kài-daao dûay khráb','A fried egg too, please.')]},
{id:'half',do:'Buy something by weight and say how much you want.',say:[L('ขอครึ่งกิโลครับ','kǒh krûeng gì-loh khráb','Half a kilo, please.'),L('ทั้งหมดเท่าไหร่ครับ','táng-mòd tâo-rài khráb?','How much is it altogether?'),L('ไม่เอาถุงครับ','mâi ao tǔng khráb','I don’t need a bag.')]},
{id:'ripe',do:'Ask a fruit seller to choose one that’s ready to eat today.',say:[L('ช่วยเลือกให้หน่อยครับ','chûay lûeag hâi nòi khráb','Could you choose one for me?'),L('กินวันนี้ได้เลยไหมครับ','gin wan-née dâai loei mái khráb?','Is it ready to eat today?')]},
{id:'years',do:'Ask a stallholder if they have been selling there long.',say:[L('ขายที่นี่นานหรือยังครับ','kǎai têe-nêe naan rǔe yang khráb?','Have you been selling here long?'),L('วันนี้ขายดีไหมครับ','wan-née kǎai dee mái khráb?','Is business good today?'),L('ขอให้ขายดีนะครับ','kǒh hâi kǎai dee ná khráb','I hope it sells well.')]},
{id:'bill',do:'Ask for the bill, how to pay and a receipt, all in Thai.',say:[L('คิดเงินด้วยครับ','kíd ngoen dûay khráb','Can I pay, please?'),L('สแกนได้ไหมครับ','sà-gaen dâai mái khráb?','Can I pay by scanning?'),L('ขอใบเสร็จด้วยครับ','kǒh bai-sèd dûay khráb','Could I have a receipt too?')]}]},
{id:'go',title:'Getting around',list:[
{id:'lights',do:'Ask a driver to stop after the traffic lights.',say:[L('ผ่านไฟแดงแล้วจอดได้เลยครับ','pàan fai-daeng láew jòhd dâai loei khráb','You can stop once we’re past the traffic lights.'),L('ตรงนี้ครับ','dtrong-née khráb','Right here, please.')]},
{id:'soi',do:'Guide a driver to your door in Thai, turn by turn.',say:[L('เลี้ยวซ้ายซอยหน้าครับ','líaw sáai soi nâa khráb','Turn left at the next side street.'),L('ตรงไปอีกนิดครับ','dtrong bpai ìig níd khráb','Straight on a little further.'),L('จอดหน้าตึกเลยครับ','jòhd nâa dtùeg loei khráb','Stop right in front of the building.')]},
{id:'traffic',do:'Ask a driver which way is quicker.',say:[L('วันนี้รถติดไหมครับ','wan-née ród-dtìd mái khráb?','Is the traffic bad today?'),L('ทางไหนเร็วกว่าครับ','taang nǎi reo gwàa khráb?','Which way is quicker?'),L('ไม่รีบครับ','mâi rêeb khráb','I’m not in a hurry.')]},
{id:'driver',do:'Ask a driver how their day is going.',say:[L('วันนี้ขับทั้งวันเลยเหรอครับ','wan-née kàb táng wan loei rǒe khráb?','Have you been driving all day?'),L('เหนื่อยไหมครับ','nùeay mái khráb?','Are you tired?'),L('ขับรถดีๆ นะครับ','kàb-ród dee-dee ná khráb','Drive safely.')]},
{id:'exit',do:'Ask station staff which exit you need.',say:[L('ไปตลาดออกทางไหนครับ','bpai dtà-làad òhg taang nǎi khráb?','Which way out is it for the market?'),L('ทางออกนี้มีลิฟต์ไหมครับ','taang-òhg née mee líb mái khráb?','Is there a lift at this exit?')]},
{id:'bike',do:'Agree the fare with a motorbike taxi before you get on.',say:[L('ไปสถานีเท่าไหร่ครับ','bpai sà-tǎa-nee tâo-rài khráb?','How much is it to the station?'),L('ขอหมวกกันน็อกด้วยครับ','kǒh mùag-gan-nóg dûay khráb','Could I have a helmet too?'),L('ไปช้าๆ นะครับ','bpai cháa-cháa ná khráb','Go slowly, please.')]},
{id:'way',do:'Ask a stranger the way, even if you already know it.',say:[L('ขอโทษครับ','kǒh-tôhd khráb','Excuse me.'),L('สถานีไปทางไหนครับ','sà-tǎa-nee bpai taang nǎi khráb?','Which way is the station?'),L('เดินไปได้ไหมครับ','doen bpai dâai mái khráb?','Can I walk there?')]},
{id:'bus',do:'Ask on a bus whether it goes where you want.',say:[L('คันนี้ไปสยามไหมครับ','kan née bpai sà-yǎam mái khráb?','Does this one go to Siam?'),L('ลงป้ายไหนครับ','long bpâai nǎi khráb?','Which stop do I get off at?'),L('ถึงแล้วบอกด้วยนะครับ','tǔeng láew bòhg dûay ná khráb','Please tell me when we get there.')]},
{id:'seat',do:'Offer someone your seat.',say:[L('เชิญนั่งครับ','choen nâng khráb','Please, have a seat.'),L('ผมยืนได้ครับ','phǒm yuen dâai khráb','I’m fine standing.'),L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','It’s no trouble.')]},
{id:'time',do:'Ask a driver how long the trip will take.',say:[L('ใช้เวลานานไหมครับ','chái way-laa naan mái khráb?','Will it take long?'),L('ประมาณกี่นาทีครับ','bprà-maan gèe naa-tee khráb?','About how many minutes?'),L('ไม่ขึ้นทางด่วนนะครับ','mâi kûen taang-dùan ná khráb','Not the expressway, please.')]},
{id:'aircon',do:'Ask a taxi driver to turn the air con down.',say:[L('ช่วยเบาแอร์หน่อยได้ไหมครับ','chûay bao ae nòi dâai mái khráb?','Could you turn the air con down a bit?'),L('เย็นพอดีครับ','yen poh-dee khráb','That’s just right.')]}]},
{id:'home',title:'Neighbours and home',list:[
{id:'greet',do:'Greet a neighbour and ask one thing.',say:[L('สวัสดีครับ','sà-wàd-dee khráb','Hello.'),L('ไปไหนมาครับ','bpai nǎi maa khráb?','Where have you been? (a friendly hello)'),L('วันนี้ร้อนนะครับ','wan-née róhn ná khráb','It’s hot today, isn’t it?')]},
{id:'guard',do:'Learn the name of the guard or someone at the front desk.',say:[L('พี่ชื่ออะไรครับ','pêe chûe à-rai khráb?','What’s your name? (to someone a bit older)'),L('ผมอยู่ชั้นห้าครับ','phǒm yùu chán hâa khráb','I live on the fifth floor.'),L('กินข้าวหรือยังครับ','gin kâaw rǔe yang khráb?','Have you eaten yet? (a friendly question)')]},
{id:'parcel',do:'Ask whether a parcel has come for you.',say:[L('มีพัสดุของผมไหมครับ','mee pád-sà-dù kǒhng phǒm mái khráb?','Is there a parcel for me?'),L('ห้องสามศูนย์สองครับ','hôhng sǎam sǔun sǒng khráb','Room 302.')]},
{id:'cleaner',do:'Thank a cleaner and say something about their work.',say:[L('สะอาดมากครับ','sà-àad mâag khráb','It’s very clean.'),L('เหนื่อยไหมครับ','nùeay mái khráb?','Are you tired?'),L('ขอบคุณมากครับ','kòhb-khun mâag khráb','Thank you very much.')]},
{id:'pet',do:'Ask someone about their dog or cat.',say:[L('น่ารักจังเลยครับ','nâa-rág jang loei khráb','So cute.'),L('ชื่ออะไรครับ','chûe à-rai khráb?','What’s its name?'),L('จับได้ไหมครับ','jàb dâai mái khráb?','Can I stroke it?')]},
{id:'plant',do:'Ask someone about a plant they look after.',say:[L('ต้นนี้ชื่ออะไรครับ','dtôn née chûe à-rai khráb?','What’s this plant called?'),L('ต้องรดน้ำทุกวันไหมครับ','dtông ród-náam túg-wan mái khráb?','Do you have to water it every day?'),L('สวยมากครับ','sǔay mâag khráb','It’s beautiful.')]},
{id:'repair',do:'Report something broken at home, in Thai.',say:[L('แอร์ห้องผมเสียครับ','ae hôhng phǒm sǐa khráb','The air con in my flat is broken.'),L('ช่างมาได้เมื่อไหร่ครับ','châang maa dâai mûea-rài khráb?','When can the repair person come?'),L('ตอนเช้าสะดวกครับ','dtohn cháo sà-dùag khráb','Mornings are good for me.')]},
{id:'lift',do:'Say something to a stranger in the lift.',say:[L('ชั้นไหนครับ','chán nǎi khráb?','Which floor?'),L('วันนี้ร้อนนะครับ','wan-née róhn ná khráb','It’s hot today, isn’t it?'),L('ไปก่อนนะครับ','bpai gòhn ná khráb','I’ll be off, then.')]},
{id:'share',do:'Give a neighbour or a guard something to eat.',say:[L('ผมซื้อขนมมาฝากครับ','phǒm súe kà-nǒm maa fàag khráb','I’ve brought you some snacks.'),L('ลองชิมดูครับ','lohng chim duu khráb','Have a taste.')]},
{id:'bins',do:'Ask where to put bottles and rubbish in your building.',say:[L('ทิ้งขวดตรงไหนครับ','tíng kùad dtrong nǎi khráb?','Where do I put bottles?'),L('ต้องแยกไหมครับ','dtông yâeg mái khráb?','Do I need to separate things?'),L('เข้าใจแล้วครับ','kâo-jai láew khráb','I see.')]},
{id:'local',do:'Ask a neighbour where they like to eat nearby.',say:[L('แถวนี้ร้านไหนอร่อยครับ','tǎew-née ráan nǎi à-ròi khráb?','Which place is good around here?'),L('ปกติสั่งอะไรครับ','bpòg-gà-dtì sàng à-rai khráb?','What do you usually order?'),L('เดี๋ยวไปลองครับ','dǐaw bpai lohng khráb','I’ll give it a try.')]}]},
{id:'work',title:'Work and friends',list:[
{id:'weekend',do:'Ask someone at work about their weekend.',say:[L('เสาร์อาทิตย์ไปไหนมาครับ','sǎo-aa-tíd bpai nǎi maa khráb?','Where did you go at the weekend?'),L('สนุกไหมครับ','sà-nùg mái khráb?','Was it fun?'),L('ผมอยู่บ้านครับ','phǒm yùu bâan khráb','I stayed at home.')]},
{id:'lunch',do:'Ask someone to have lunch with you.',say:[L('ไปกินข้าวกันไหมครับ','bpai gin kâaw gan mái khráb?','Shall we go and eat?'),L('อยากกินอะไรครับ','yàag gin à-rai khráb?','What do you feel like eating?'),L('งั้นไปกันเลยครับ','ngán bpai gan loei khráb','Let’s go, then.')]},
{id:'help',do:'Offer someone a hand.',say:[L('ให้ช่วยไหมครับ','hâi chûay mái khráb?','Would you like some help?'),L('เดี๋ยวผมทำให้ครับ','dǐaw phǒm tam hâi khráb','I’ll do it for you.'),L('ไม่เป็นไรครับ','mâi-bpen-rai khráb','It’s no trouble.')]},
{id:'coffee',do:'Offer to get someone a coffee, and check how they like it.',say:[L('เอากาแฟไหมครับ','ao gaa-fae mái khráb?','Would you like a coffee?'),L('ร้อนหรือเย็นครับ','róhn rǔe yen khráb?','Hot or iced?'),L('เดี๋ยวผมซื้อให้ครับ','dǐaw phǒm súe hâi khráb','I’ll get it for you.')]},
{id:'word',do:'Ask a Thai friend about a word you keep hearing.',say:[L('คำนี้แปลว่าอะไรครับ','kam née bplae wâa à-rai khráb?','What does this word mean?'),L('ใช้ตอนไหนครับ','chái dtohn nǎi khráb?','When do you use it?'),L('พูดแบบนี้ได้ไหมครับ','pûud bàeb-née dâai mái khráb?','Can I say it like this?')]},
{id:'nice',do:'Say something nice about what someone is wearing.',say:[L('เสื้อสวยครับ','sûea sǔay khráb','That’s a lovely top.'),L('ซื้อที่ไหนครับ','súe têe-nǎi khráb?','Where did you buy it?')]},
{id:'phone',do:'Phone someone in Thai instead of sending a message.',say:[L('ตอนนี้คุยได้ไหมครับ','dtohn-née kui dâai mái khráb?','Can you talk now?'),L('พูดช้าๆ หน่อยได้ไหมครับ','pûud cháa-cháa nòi dâai mái khráb?','Could you speak a bit more slowly?'),L('แค่นี้นะครับ','kâe-née ná khráb','That’s all. Bye.')]},
{id:'busy',do:'Ask someone at work how busy they are.',say:[L('วันนี้ยุ่งไหมครับ','wan-née yûng mái khráb?','Are you busy today?'),L('งานเยอะไหมครับ','ngaan yóe mái khráb?','Have you got a lot of work?'),L('พักบ้างนะครับ','pág bâang ná khráb','Get some rest too.')]},
{id:'meet',do:'Arrange to meet a friend, all in Thai.',say:[L('วันเสาร์ว่างไหมครับ','wan-sǎo wâang mái khráb?','Are you free on Saturday?'),L('เจอกันที่ไหนดีครับ','joe gan têe-nǎi dee khráb?','Where shall we meet?'),L('บ่ายสองได้ไหมครับ','bàai sǒng dâai mái khráb?','Is two o’clock all right?')]},
{id:'bye',do:'Say a proper goodbye when you leave work or a friend.',say:[L('กลับก่อนนะครับ','glàb gòhn ná khráb','I’m heading home.'),L('เจอกันพรุ่งนี้ครับ','joe gan prûng-née khráb','See you tomorrow.'),L('กลับบ้านดีๆ นะครับ','glàb bâan dee-dee ná khráb','Get home safely.')]},
{id:'hometown',do:'Ask someone about the place they grew up.',say:[L('บ้านเกิดอยู่ที่ไหนครับ','bâan-gòed yùu têe-nǎi khráb?','Where is your home town?'),L('ที่นั่นมีอะไรอร่อยครับ','têe-nân mee à-rai à-ròi khráb?','What’s good to eat there?'),L('กลับบ้านบ่อยไหมครับ','glàb bâan bòi mái khráb?','Do you go home often?')]},
{id:'film',do:'Ask someone to recommend a film or a series.',say:[L('แนะนำหนังหน่อยครับ','náe-nam nǎng nòi khráb','Can you recommend a film?'),L('เรื่องนี้สนุกไหมครับ','rûeang née sà-nùg mái khráb?','Is this one good?'),L('เดี๋ยวไปดูครับ','dǐaw bpai duu khráb','I’ll go and watch it.')]}]}
];
(MORE.gloss??=[]).push(`
kài-daao|ไข่ดาว|fried egg
táng-mòd|ทั้งหมด|altogether; all of it
pàan|ผ่าน|pass; go past
kàb|ขับ|drive
dee-dee|ดีๆ|carefully; nicely
cháa-cháa|ช้าๆ|slowly
bpâai|ป้าย|stop; sign
sǔun|ศูนย์|zero
sà-àad|สะอาด|clean
jàb|จับ|touch; hold
kà-nǒm|ขนม|snacks; sweets
tíng|ทิ้ง|throw away
yâeg|แยก|separate
tǎew-née|แถวนี้|around here
bplae|แปล|translate; (bplae wâa = it means)
kâe-née|แค่นี้|just this; that’s all
bâan-gòed|บ้านเกิด|home town
têe-nân|ที่นั่น|there`);
// CONTENT ONLY. Example sentences for the first words, which had none. Row: word id | Thai | romanised | English
(MORE.ex??=[]).push(`
maa|พี่นิดมาหรือยัง|pêe níd maa rǔe yang|Is Níd here yet?
maa|เดี๋ยวช่างมาตอนเย็นนะ|dǐaw châang maa dtohn-yen ná|The repairman’s coming this evening.
maa|มานั่งตรงนี้สิ|maa nâng dtrong-née sì|Come and sit here.
mee|มีน้ำแข็งไหมครับ|mee nám-kǎeng mái khráb|Do you have any ice?
mee|วันนี้ไม่มีเงินสดเลย|wan-née mâi mee ngoen-sòd loei|I’ve got no cash at all today.
mee|ในตู้เย็นมีอะไรบ้าง|nai dtûu-yen mee à-rai bâang|What’s in the fridge?
naan|รอนานไหมครับ|roh naan mái khráb|Have you been waiting long?
naan|ไม่เจอกันนานเลยนะ|mâi joe gan naan loei ná|Long time no see.
naan|อย่าไปนานนะ|yàa bpai naan ná|Don’t be gone long.
maag|ส้มตำร้านนี้อร่อยมาก|sôm-dtam ráan née à-ròi mâag|The papaya salad here is really good.
maag|วันนี้รถติดมากเลย|wan-née ród-dtìd mâag loei|The traffic’s terrible today.
maag|อย่ากินเผ็ดมากนะ|yàa gin pèd mâag ná|Don’t eat too much spicy food.
dee|หมอคนนี้ดีไหม|mǒh khon née dee mái|Is this doctor good?
dee|วันนี้อากาศดีจัง|wan-née aa-gàad dee jang|The weather’s so good today.
dee|แอร์ห้องผมไม่ค่อยดี|ae hôhng phǒm mâi kôi dee|The air con in my room isn’t very good.
bpee|อยู่กรุงเทพกี่ปีแล้ว|yùu grung-tâyb gèe bpee láew|How many years have you been in Bangkok?
bpee|ปีหน้าผมจะไปเชียงใหม่|bpee nâa phǒm jà bpai chiang-mài|I’m going to Chiang Mai next year.
bpee|ปีนี้ร้อนมากเลย|bpee née róhn mâag loei|It’s really hot this year.
bplaa|ปลาตัวนี้สดไหมครับ|bplaa dtua née sòd mái khráb|Is this fish fresh?
bplaa|แม่กำลังทอดปลาอยู่|mâe gam-lang tôhd bplaa yùu|Mum’s frying fish.
bplaa|ผมไม่ค่อยชอบกินปลา|phǒm mâi kôi chôhb gin bplaa|I don’t really like fish.
dtaa|ฝุ่นเข้าตาผม|fùn kâo dtaa phǒm|I’ve got dust in my eye.
dtaa|หลับตาก่อนนะ|làb dtaa gòhn ná|Close your eyes first, okay?
dtaa|ทำไมตาแดงล่ะ|tam-mai dtaa daeng lâ|Why are your eyes red?
dtee|อย่าตีน้องนะ|yàa dtee nóhng ná|Don’t hit your little brother.
dtee|ใครตีกลองเสียงดังจัง|krai dtee glohng sǐang-dang jang|Who’s hitting that drum so loudly?
dtee|แม่ไม่เคยตีผมเลย|mâe mâi koei dtee phǒm loei|My mum never hit me.
bpai|พรุ่งนี้ไปไหนครับ|prûng-née bpai nǎi khráb|Where are you going tomorrow?
bpai|ผมไปทำงานก่อนนะครับ|phǒm bpai tam-ngaan gòhn ná khráb|I’m off to work now.
bpai|ไปด้วยกันไหม|bpai dûay-gan mái|Do you want to go together?
mai|ผมไม่กินเผ็ดครับ|phǒm mâi gin pèd khráb|I don’t eat spicy food.
mai|ทำไมยังไม่นอนอีก|tam-mai yang mâi nohn ìig|Why aren’t you in bed yet?
mai|วันนี้ฝนไม่ตก|wan-née fǒn mâi dtòg|It’s not raining today.
gai|ขอข้าวผัดไก่จานหนึ่งครับ|kǒh kâaw-pàd gài jaan nùeng khráb|One chicken fried rice, please.
gai|ไก่ทอดหมดแล้วค่ะ|gài tôhd mòd láew khâ|The fried chicken’s all gone.
gai|บ้านยายมีไก่สิบตัว|bâan yaai mee gài sìb dtua|There are ten chickens at Grandma’s.
glai|สถานีอยู่ไกลไหมครับ|sà-tǎa-nee yùu glai mái khráb|Is the station far?
glai|บ้านเขาอยู่ไกลจากตลาด|bâan káo yùu glai jàag dtà-làad|Their house is a long way from the market.
glai|ไกลจัง เดินไม่ไหวแล้ว|glai jang, doen mâi wǎi láew|It’s so far. I can’t walk any more.
gee|ตอนนี้กี่โมงแล้วครับ|dtohn-née gèe mohng láew khráb|What time is it now?
gee|ต้องรออีกกี่นาที|dtông roh ìig gèe naa-tee|How many more minutes do I have to wait?
gee|ยังไม่รู้ว่าจะมากี่คน|yang mâi rúu wâa jà maa gèe khon|I don’t know how many people are coming yet.
bpaag|อ้าปากหน่อยครับ|âa bpàag nòi khráb|Open your mouth, please.
bpaag|เจ็บปาก กินเผ็ดไม่ได้|jèb bpàag, gin pèd mâi dâai|My mouth’s sore. I can’t eat spicy food.
bpaag|เช็ดปากก่อนนะลูก|chéd bpàag gòhn ná lûug|Wipe your mouth first, dear.
meed|มีดเล่มนี้คมมาก ระวังนะ|mêed lêm née kom mâag, rá-wang ná|This knife’s very sharp. Be careful.
meed|ขอยืมมีดหน่อยได้ไหม|kǒh yuem mêed nòi dâai mái|Could I borrow a knife?
meed|เก็บมีดไว้ในลิ้นชักนะ|gèb mêed wái nai lín-chág ná|Put the knife away in the drawer, okay?
kai|เอาไข่กี่ฟองคะ|ao kài gèe fohng khá|How many eggs would you like?
kai|ไข่แตกหมดเลย|kài dtàeg mòd loei|The eggs are all broken.
kai|ผมกินไข่ต้มทุกเช้า|phǒm gin kài dtôm túg cháo|I have boiled eggs every morning.
kaaw|ขอข้าวอีกจานครับ|kǒh kâaw ìig jaan khráb|Another plate of rice, please.
kaaw|หุงข้าวไว้แล้วนะ|hǔng kâaw wái láew ná|I’ve already cooked the rice.
kaaw|ลุงปลูกข้าวที่ไหน|lung bplùug kâaw têe-nǎi|Where do you grow your rice, Uncle?
naam|ขอน้ำหน่อยครับ|kǒh náam nòi khráb|Could I have some water, please?
naam|น้ำไม่ไหลตั้งแต่เช้า|náam mâi lǎi dtâng-dtàe cháo|There’s been no water since this morning.
naam|ดื่มน้ำเยอะๆ นะ|dùem náam yóe-yóe ná|Drink plenty of water.
muu|เอาหมูหรือไก่คะ|ao mǔu rǔe gài khá|Would you like pork or chicken?
muu|แฟนผมไม่กินหมูครับ|faen phǒm mâi gin mǔu khráb|My partner doesn’t eat pork.
muu|โห หมูตัวนี้ใหญ่จัง|hǒh, mǔu dtua née yài jang|Wow, this pig’s huge.
pag|ไม่ใส่ผักนะครับ|mâi sài pàg ná khráb|No vegetables in it, please.
pag|เด็กคนนี้ไม่ชอบกินผัก|dèg khon née mâi chôhb gin pàg|This child doesn’t like vegetables.
pag|ผักกำละเท่าไหร่ครับ|pàg gam lá tâo-rài khráb|How much are the vegetables a bunch?
dtalaad|ตลาดเปิดกี่โมงครับ|dtà-làad bpòed gèe mohng khráb|What time does the market open?
dtalaad|เดี๋ยวผมไปตลาด เอาอะไรไหม|dǐaw phǒm bpai dtà-làad, ao à-rai mái|I’m going to the market. Do you want anything?
dtalaad|ของที่ตลาดถูกกว่าเยอะ|kǒhng têe dtà-làad tùug gwàa yóe|Things are much cheaper at the market.
suan|ยายอยู่ในสวนหลังบ้าน|yaai yùu nai sǔan lǎng bâan|Grandma’s in the garden behind the house.
suan|ไปนั่งในสวนกันไหม|bpai nâng nai sǔan gan mái|Shall we go and sit in the garden?
suan|สวนบ้านพี่สวยจัง|sǔan bâan pêe sǔay jang|Your garden’s so pretty.
dtonmai|ต้นไม้ต้นนี้สูงจัง|dtôn-mái dtôn née sǔung jang|This tree’s so tall.
dtonmai|อย่าจอดรถใต้ต้นไม้|yàa jòhd ród dtâi dtôn-mái|Don’t park under the tree.
dtonmai|ใครปลูกต้นไม้ตรงนี้|krai bplùug dtôn-mái dtrong-née|Who planted a tree here?
dogmai|ซื้อดอกไม้ให้แม่หรือยัง|súe dòhg-mái hâi mâe rǔe yang|Have you bought flowers for Mum yet?
dogmai|ดอกไม้หอมจังเลย|dòhg-mái hǒhm jang loei|The flowers smell so nice.
dogmai|ขอดอกไม้สีขาวสิบดอกครับ|kǒh dòhg-mái sěe-kǎaw sìb dòhg khráb|Ten white flowers, please.
fon|ฝนจะตกแล้ว รีบกลับเถอะ|fǒn jà dtòg láew, rêeb glàb tòe|It’s about to rain. Let’s hurry back.
fon|ที่บ้านฝนตกไหม|têe bâan fǒn dtòg mái|Is it raining at home?
fon|ฝนตกทุกวันเลย เบื่อจัง|fǒn dtòg túg-wan loei, bùea jang|It rains every day. I’m so fed up.
tung|ไม่เอาถุงครับ|mâi ao tǔng khráb|I don’t need a bag, thanks.
tung|ขอถุงใหญ่ใบหนึ่งได้ไหม|kǒh tǔng yài bai nùeng dâai mái|Could I have a big bag?
tung|ถุงขาด ไข่แตกหมดเลย|tǔng kàad, kài dtàeg mòd loei|The bag tore and all the eggs broke.
gluay|กล้วยหวีนี้เท่าไหร่ครับ|glûay wěe née tâo-rài khráb|How much is this bunch of bananas?
gluay|กล้วยยังไม่สุกเลย|glûay yang mâi sùg loei|The bananas aren’t ripe yet.
gluay|กินกล้วยก่อนไปวิ่งสิ|gin glûay gòhn bpai wîng sì|Have a banana before you go for a run.
dtaengmoh|แตงโมลูกนี้หวานไหมครับ|dtaeng-moh lûug née wǎan mái khráb|Is this watermelon sweet?
dtaengmoh|ช่วยหั่นแตงโมให้หน่อย|chûay hàn dtaeng-moh hâi nòi|Could you cut up the watermelon for me?
dtaengmoh|ร้อนแบบนี้ อยากกินแตงโม|róhn bàeb-née, yàag gin dtaeng-moh|When it’s hot like this, I want watermelon.
nom|กาแฟไม่ใส่นมนะครับ|gaa-fae mâi sài nom ná khráb|Coffee with no milk, please.
nom|นมในตู้เย็นหมดอายุแล้ว|nom nai dtûu-yen mòd-aa-yú láew|The milk in the fridge is out of date.
nom|แม่ซื้อนมมาหรือยัง|mâe súe nom maa rǔe yang|Has Mum bought the milk yet?
kuad|เปิดขวดนี้ให้หน่อยได้ไหม|bpòed kùad née hâi nòi dâai mái|Could you open this bottle for me?
kuad|ผมซื้อน้ำปลามาสองขวด|phǒm súe nám-bplaa maa sǒng kùad|I bought two bottles of fish sauce.
kuad|ขวดเปล่าทิ้งที่ไหนครับ|kùad bplào tíng têe-nǎi khráb|Where do I throw away empty bottles?
paeng|แพงไป ลดหน่อยได้ไหมครับ|paeng bpai, lód nòi dâai mái khráb|That’s too expensive. Could you lower it a bit?
paeng|ค่าไฟเดือนนี้แพงมาก|kâa-fai duean née paeng mâag|The electricity’s really expensive this month.
paeng|ทำไมร้านนี้แพงจัง|tam-mai ráan née paeng jang|Why is this shop so expensive?
tuug|มีถูกกว่านี้ไหมครับ|mee tùug gwàa née mái khráb|Do you have anything cheaper?
tuug|ซื้อตอนเย็นถูกกว่า|súe dtohn-yen tùug gwàa|It’s cheaper to buy in the evening.
tuug|โห ถูกจัง เอาสองอันเลย|hǒh, tùug jang, ao sǒng an loei|Wow, that’s cheap. I’ll take two.
kaai|ป้าขายอะไรบ้างครับ|bpâa kǎai à-rai bâang khráb|What do you sell, Auntie?
kaai|ผมอยากขายรถคันเก่า|phǒm yàag kǎai ród kan gào|I want to sell my old car.
kaai|เจ๊ขายหมดแล้วจ้ะ|jéh kǎai mòd láew jâ|I’ve sold out, dear.
sue|เสื้อตัวนี้ซื้อที่ไหน|sûea dtua née súe têe-nǎi|Where did you buy this shirt?
sue|ลืมซื้อไข่อีกแล้ว|luem súe kài ìig láew|I forgot to buy eggs again.
sue|ซื้อน้ำแข็งมาด้วยนะ|súe nám-kǎeng maa dûay ná|Buy some ice too, okay?
lod|ลดอีกนิดได้ไหมครับ|lód ìig níd dâai mái khráb|Could you come down a bit more?
lod|ซื้อสองตัว ลดให้ห้าสิบบาท|súe sǒng dtua, lód hâi hâa-sìb bàad|Buy two and I’ll take fifty baht off.
lod|ลดไม่ได้แล้วจ้ะ ถูกมากแล้ว|lód mâi dâai láew jâ, tùug mâag láew|I can’t go any lower. It’s already very cheap.
yuem|ขอยืมปากกาหน่อยครับ|kǒh yuem bpàag-gaa nòi khráb|Could I borrow a pen, please?
yuem|ใครยืมร่มผมไป|krai yuem rôm phǒm bpai|Who borrowed my umbrella?
yuem|เขายืมไปแล้วไม่คืนเลย|káo yuem bpai láew mâi kuen loei|They borrowed it and never gave it back.
sohm|ซ่อมแอร์กี่วันเสร็จครับ|sôhm ae gèe wan sèd khráb|How many days will it take to repair the air con?
sohm|มอเตอร์ไซค์คันนี้ซ่อมไม่ได้แล้ว|moh-dtoe-sai kan née sôhm mâi dâai láew|This motorbike can’t be repaired any more.
sohm|ช่วยซ่อมก๊อกน้ำให้หน่อยครับ|chûay sôhm góhg-náam hâi nòi khráb|Could you repair the tap for me, please?
bon|บ่นอะไรอีกล่ะ|bòn à-rai ìig lâ|What are you complaining about now?
bon|เขาบ่นว่าร้อนทุกวัน|káo bòn wâa róhn túg-wan|They complain about the heat every day.
bon|หยุดบ่นได้แล้ว|yùd bòn dâai láew|That’s enough complaining.
kamoi|ใครขโมยรองเท้าผม|krai kà-moi rohng-táao phǒm|Who stole my shoes?
kamoi|จักรยานผมโดนขโมยเมื่อคืน|jàg-grà-yaan phǒm dohn kà-moi mûea-kuen|My bike got stolen last night.
kamoi|แมวขโมยปลาไปแล้ว|maew kà-moi bplaa bpai láew|The cat’s stolen the fish.
`);
(MORE.gloss??=[]).push(`
âa|อ้า|open wide (your mouth)
hǔng|หุง|cook (rice)
tíng|ทิ้ง|throw away
dohn|โดน|have something bad done to you
`);
// Extra example sentences for the first hundred words, two each: word|Thai|romanised|English. The player meets them in reviews.
(MORE.ex??=[]).push(`
naa|นาตรงนี้ของใครครับ|naa dtrong-née kǒhng krai khráb|Whose rice field is this?
naa|ปีนี้ในนาไม่มีน้ำเลย|bpee née nai naa mâi mee náam loei|There’s no water in the rice fields at all this year.
sug|มะม่วงลูกนี้สุกหรือยัง|má-mûang lûug née sùg rǔe yang|Is this mango ripe yet?
sug|เอาลูกที่สุกแล้วนะครับ|ao lûug têe sùg láew ná khráb|I’d like a ripe one, please.
dib|ลูกนี้ยังดิบอยู่หรือเปล่า|lûug née yang dìb yùu rǔe bplào|Is this one still unripe?
dib|กินมะม่วงดิบเยอะๆ เดี๋ยวปวดท้อง|gin má-mûang dìb yóe-yóe, dǐaw bpùad tóhng|Eat too much unripe mango and you’ll get stomach ache.
dtagraa|ตะกร้าใบนี้เท่าไหร่ครับ|dtà-grâa bai née tâo-rài khráb|How much is this basket?
dtagraa|ตะกร้าหนักมาก ช่วยยกหน่อย|dtà-grâa nàg mâag, chûay yóg nòi|This basket’s really heavy. Help me lift it.
kwaai|ควายตัวนี้ชื่ออะไร|kwaai dtua née chûe à-rai|What’s this buffalo called?
kwaai|ระวัง ควายอยู่กลางถนน|rá-wang, kwaai yùu glaang tà-nǒn|Watch out, there’s a buffalo in the road.
rua|แมวนั่งอยู่บนรั้ว|maew nâng yùu bon rúa|The cat’s sitting on the fence.
rua|ต้องซ่อมรั้วก่อนฝนตก|dtông sôhm rúa gòhn fǒn dtòg|We need to mend the fence before it rains.
maled|แตงโมลูกนี้ไม่มีเมล็ด|dtaeng-moh lûug née mâi mee má-léd|This watermelon is seedless.
maled|เมล็ดนี้ปลูกยังไงครับ|má-léd née bplùug yang-ngai khráb|How do I plant these seeds?
bpui|ปุ๋ยหมดแล้ว ซื้อที่ไหนดี|bpǔi mòd láew, súe têe-nǎi dee|We’re out of fertiliser. Where should we get some?
bpui|อย่าใส่ปุ๋ยเยอะ เดี๋ยวต้นไม้ตาย|yàa sài bpǔi yóe, dǐaw dtôn-mái dtaai|Don’t use too much fertiliser or the plant will die.
rodnaam|พรุ่งนี้ใครจะรดน้ำ|prûng-née krai jà ród-náam|Who’s watering the plants tomorrow?
rodnaam|ฝนตกแล้ว ไม่ต้องรดน้ำหรอก|fǒn dtòg láew, mâi dtông ród-náam ròhg|It’s raining now, so there’s no need to water them.
kum|แพงแต่คุ้มนะ|paeng dtàe kúm ná|It’s expensive, but it’s worth it.
kum|ซ่อมแล้วจะคุ้มไหม|sôhm láew jà kúm mái|Would it be worth repairing?
chang|ชั่งแล้วได้กี่กิโล|châng láew dâai gèe gì-loh|How many kilos did it come to?
chang|ยังไม่ได้ชั่งเลยครับ|yang mâi dâai châng loei khráb|I haven’t weighed it yet.
siadaai|เสียดายที่คุณมาไม่ได้|sǐa-daai têe khun maa mâi dâai|It’s a shame you can’t come.
siadaai|อย่าเพิ่งทิ้ง เสียดาย|yàa pôeng tíng, sǐa-daai|Don’t throw it out yet. It’d be a shame.
naamjai|ขอบคุณที่มีน้ำใจนะครับ|kòhb-khun têe mee náam-jai ná khráb|Thank you for being so kind.
naamjai|เพื่อนบ้านไม่มีน้ำใจเลย|pûean-bâan mâi mee náam-jai loei|The neighbours are so unhelpful.
jairohn|แฟนผมใจร้อนมาก|faen phǒm jai-róhn mâag|My partner is very impatient.
jairohn|ทำไมคุณใจร้อนจัง|tam-mai khun jai-róhn jang|Why are you so impatient?
gebgiaw|ปีนี้เก็บเกี่ยวช้าเพราะฝน|bpee née gèb-gìaw cháa próh fǒn|The harvest is late this year because of the rain.
gebgiaw|จะเก็บเกี่ยวเมื่อไหร่ครับ|jà gèb-gìaw mûea-rài khráb|When are you going to harvest?
nao|อะไรเน่าอยู่ในตู้เย็น|à-rai nâo yùu nai dtûu-yen|What’s gone rotten in the fridge?
nao|รีบกินก่อนมันจะเน่า|rêeb gin gòhn man jà nâo|Eat it soon, before it goes rotten.
bpaa|อย่าเข้าป่าคนเดียว|yàa kâo bpàa khon-diaw|Don’t go into the forest alone.
bpaa|ในป่านี้มีงูไหม|nai bpàa née mee nguu mái|Are there snakes in this forest?
dtaag|ฝนจะตก อย่าเพิ่งตากผ้า|fǒn jà dtòg, yàa pôeng dtàag pâa|It’s going to rain. Don’t hang the washing out yet.
dtaag|ต้องตากกี่วันครับ|dtông dtàag gèe wan khráb|How many days does it need to dry in the sun?
paayu|พายุมาแล้ว รีบเข้าบ้าน|paa-yú maa láew, rêeb kâo bâan|The storm’s here. Quick, get inside.
paayu|เมื่อคืนพายุแรงมาก|mûea-kuen paa-yú raeng mâag|The storm was really strong last night.
tuam|ถ้าฝนตกหนัก บ้านจะท่วมไหม|tâa fǒn dtòg nàg, bâan jà tûam mái|If it rains hard, will the house flood?
tuam|ซอยนี้ท่วมทุกปีเลย|soi née tûam túg bpee loei|This street floods every year.
dtaachang|ตาชั่งเสียหรือเปล่าครับ|dtaa-châng sǐa rǔe bplào khráb|Are the scales broken?
dtaachang|ขอยืมตาชั่งหน่อยได้ไหม|kǒh yuem dtaa-châng nòi dâai mái|Could I borrow your scales?
stall|แผงผลไม้อยู่ตรงไหนครับ|pǎeng pǒn-lá-mái yùu dtrong nǎi khráb|Where’s the fruit stall?
stall|วันนี้แผงป้าปิด|wan-née pǎeng bpâa bpìd|Auntie’s stall is closed today.
gunghaeng|ส้มตำไม่ใส่กุ้งแห้งได้ไหม|sôm-dtam mâi sài gûng-hâeng dâai mái|Can I have the papaya salad without dried shrimp?
gunghaeng|กุ้งแห้งถุงนี้เค็มไปหน่อย|gûng-hâeng tǔng née kem bpai nòi|This bag of dried shrimp is a bit too salty.
prig|ใส่พริกสองเม็ดพอ|sài príg sǒng méd poh|Just put two chillies in.
prig|ที่บ้านมีพริกเหลือไหม|têe bâan mee príg lǔea mái|Do we have any chillies left at home?
gratiam|ผมไม่กินกระเทียมครับ|phǒm mâi gin grà-tiam khráb|I don’t eat garlic.
gratiam|ต้องใช้กระเทียมกี่หัว|dtông chái grà-tiam gèe hǔa|How many heads of garlic do we need?
homdaeng|หอมแดงแพงขึ้นอีกแล้ว|hǒhm-daeng paeng kûen ìig láew|Shallots have gone up again.
homdaeng|หั่นหอมแดงแล้วแสบตา|hàn hǒhm-daeng láew sàeb dtaa|Slicing shallots makes my eyes sting.
manaao|มะนาวลูกนี้ไม่มีน้ำเลย|má-naao lûug née mâi mee náam loei|There’s no juice in this lime at all.
manaao|ขอมะนาวเพิ่มได้ไหมครับ|kǒh má-naao pôem dâai mái khráb|Could I have some more lime?
pagchee|ลืมบอกว่าไม่เอาผักชี|luem bòhg wâa mâi ao pàg-chee|I forgot to say no coriander.
pagchee|ทำไมใส่ผักชีเยอะจัง|tam-mai sài pàg-chee yóe jang|Why did you put so much coriander in?
ngoentohn|ลืมเงินทอนหรือเปล่าครับ|luem ngoen-tohn rǔe bplào khráb|Did you forget your change?
ngoentohn|เงินทอนไม่ครบครับ|ngoen-tohn mâi krób khráb|You haven’t given me enough change.
gam|กำละเท่าไหร่ครับ|gam lá tâo-rài khráb|How much is it per bunch?
gam|ผักกำนี้ไม่สดเลย|pàg gam née mâi sòd loei|This bunch of greens isn’t fresh at all.
taem|แถมให้หน่อยได้ไหม|tǎem hâi nòi dâai mái|Could you throw in a little extra?
taem|ป้าแถมมะนาวให้สองลูก|bpâa tǎem má-naao hâi sǒng lûug|Auntie threw in two limes for free.
mao|มีเท่าไหร่ เหมาหมดเลย|mee tâo-rài, mǎo mòd loei|However many you’ve got, I’ll take the lot.
mao|เมื่อวานมีคนเหมาไปแล้ว|mûea-waan mee khon mǎo bpai láew|Someone bought the lot yesterday.
maigrataang|ยกไม้กระถางเข้ามาหน่อย|yóg mái-grà-tǎang kâo maa nòi|Bring the pot plants in, would you?
maigrataang|ไม้กระถางล้มเพราะลม|mái-grà-tǎang lóm próh lom|The wind knocked the pot plant over.
gluaymai|กล้วยไม้ไม่ชอบแดดแรง|glûay-mái mâi chôhb dàed raeng|Orchids don’t like strong sun.
gluaymai|ซื้อกล้วยไม้ไปฝากแม่ดีไหม|súe glûay-mái bpai fàag mâe dee mái|Shall we get Mum an orchid?
giitaa|กีตาร์ตัวนี้ของใคร|gee-dtâa dtua née kǒhng krai|Whose guitar is this?
giitaa|ดึกแล้ว อย่าเล่นกีตาร์|dùeg láew, yàa lên gee-dtâa|It’s late. Don’t play the guitar.
ruubwaad|รูปวาดนี้คุณวาดเองเหรอ|rûub-wâad née khun wâad ayng rǒe|Did you paint this yourself?
ruubwaad|รูปวาดใหญ่ไป แขวนไม่ได้|rûub-wâad yài bpai, kwǎen mâi dâai|The painting’s too big to hang.
dtuubplaa|ต้องล้างตู้ปลาทุกอาทิตย์|dtông láang dtûu-bplaa túg aa-tíd|The fish tank needs cleaning every week.
dtuubplaa|ตู้ปลารั่ว น้ำเต็มพื้นเลย|dtûu-bplaa rûa, náam dtem púen loei|The fish tank’s leaking. There’s water all over the floor.
puangmaalai|พวงมาลัยมะลิหอมจัง|puang-maa-lai-má-lí hǒhm jang|The jasmine garland smells lovely.
puangmaalai|ขอพวงมาลัยมะลิสองพวงครับ|kǒh puang-maa-lai-má-lí sǒng puang khráb|Two jasmine garlands, please.
gaprao|ขอกะเพราหมูไม่เผ็ดครับ|kǒh gà-prao mǔu mâi pèd khráb|Pork with holy basil, not spicy, please.
gaprao|ลืมซื้อกะเพรา ทำยังไงดี|luem súe gà-prao, tam yang-ngai dee|I forgot to buy holy basil. What shall we do?
gradinglom|ลมแรง กระดิ่งลมดังทั้งคืน|lom raeng, grà-dìng-lom dang táng kuen|It was so windy that the wind chime rang all night.
gradinglom|แขวนกระดิ่งลมตรงนี้ดีไหม|kwǎen grà-dìng-lom dtrong-née dee mái|Shall we hang the wind chime here?
mohnkaang|มีหมอนข้างขายไหมครับ|mee mǒhn-kâang kǎai mái khráb|Do you sell bolsters?
mohnkaang|ไม่มีหมอนข้างแล้วนอนไม่หลับ|mâi mee mǒhn-kâang láew nohn-mâi-làb|I can’t sleep without a bolster.
dtuggadtaa|น้องร้องหาตุ๊กตาหมี|nóhng róhng hǎa dtúg-gà-dtaa-měe|The little one’s crying for the teddy bear.
dtuggadtaa|ตุ๊กตาหมีตัวใหญ่ราคาเท่าไหร่|dtúg-gà-dtaa-měe dtua yài raa-kaa tâo-rài|How much is the big teddy bear?
moh|หม้อใหญ่กว่านี้มีไหม|môh yài gwàa née mee mái|Do you have a bigger pot than this?
moh|อย่าลืมล้างหม้อด้วยนะ|yàa luem láang môh dûay ná|Don’t forget to wash the pot too.
grata|กระทะใบนี้เล็กไปหน่อย|grà-tá bai née lég bpai nòi|This wok’s a bit too small.
grata|ใช้กระทะหรือหม้อดี|chái grà-tá rǔe môh dee|Should I use a wok or a pot?
krog|ครกหนักมาก ยกไม่ไหว|króg nàg mâag, yóg mâi wǎi|The mortar’s so heavy I can’t lift it.
krog|ป้า ขอยืมครกหน่อยครับ|bpâa, kǒh yuem króg nòi khráb|Auntie, could I borrow your mortar?
saag|มีครกแต่ไม่มีสาก|mee króg dtàe mâi mee sàag|We’ve got a mortar but no pestle.
saag|เห็นสากไหม หาไม่เจอ|hěn sàag mái, hǎa-mâi-joe|Have you seen the pestle? I can’t find it.
kiang|หั่นหมูแล้วล้างเขียงด้วย|hàn mǔu láew láang kǐang dûay|Wash the chopping board after you cut the pork.
kiang|เขียงอันไหนใช้หั่นผัก|kǐang an nǎi chái hàn pàg|Which chopping board is for vegetables?
dtaliw|ตะหลิวอยู่ในลิ้นชักไหน|dtà-lǐw yùu nai lín-chág nǎi|Which drawer is the spatula in?
dtaliw|ตะหลิวหัก ต้องซื้อใหม่|dtà-lǐw hàg, dtông súe mài|The spatula’s snapped. We need to buy a new one.
tabpee|ขอทัพพีตักข้าวหน่อย|kǒh táb-pee dtàg kâaw nòi|Pass me the ladle for the rice, please.
tabpee|ทัพพีตกพื้น ล้างก่อนนะ|táb-pee dtòg púen, láang gòhn ná|The ladle fell on the floor. Wash it first.
nambplaa|ขอพริกน้ำปลาด้วยครับ|kǒh príg nám-bplaa dûay khráb|Some fish sauce with chillies too, please.
nambplaa|น้ำปลาหมด ใช้เกลือแทนได้ไหม|nám-bplaa mòd, chái gluea taen dâai mái|We’re out of fish sauce. Can I use salt instead?
sab|สับพริกแล้วล้างมือด้วยนะ|sàb príg láew láang mue dûay ná|Wash your hands after you chop the chillies.
sab|ต้องสับละเอียดแค่ไหน|dtông sàb lá-ìad kâe-nǎi|How finely should I chop it?
glomglohm|ยังไม่กลมกล่อม เติมน้ำตาลอีกนิด|yang mâi glom-glòhm, dtoem nám-dtaan ìig níd|It’s not quite balanced yet. Add a touch more sugar.
glomglohm|ทำยังไงให้กลมกล่อมแบบนี้|tam yang-ngai hâi glom-glòhm bàeb-née|How do you get the taste so well balanced?
burnt|ไข่ไหม้แล้ว ทอดใหม่ดีกว่า|kài mâi láew, tôhd mài dee gwàa|The egg’s burnt. Better fry another one.
burnt|ได้กลิ่นอะไรไหม้ไหม|dâai glìn à-rai mâi mái|Can you smell something burning?
lian|เลี่ยนจัง ขอมะนาวหน่อย|lîan jang, kǒh má-naao nòi|This is so rich. Pass me some lime.
lian|ใส่กะทิเยอะจะเลี่ยนไหม|sài gà-tí yóe jà lîan mái|Will it be too rich with a lot of coconut milk?
loh|ล้อกระเป๋าหักแล้ว|lóh grà-bpǎo hàg láew|The wheel on my suitcase has broken.
loh|ช่วยดูล้อหน้าให้หน่อยครับ|chûay duu lóh nâa hâi nòi khráb|Could you look at the front wheel for me?
yaang|ยางเส้นนี้ใช้ได้อีกนานไหม|yaang sên née chái dâai ìig naan mái|Will this tyre last much longer?
yaang|เติมลมยางด้วยครับ|dtoem lom yaang dûay khráb|Put some air in the tyres too, please.
baed|แบตเหลือนิดเดียว รีบพูดเลย|bàed lǔea níd-diaw, rêeb pûud loei|My battery’s nearly gone. Say it quickly.
baed|เปลี่ยนแบตราคาเท่าไหร่ครับ|bplìan bàed raa-kaa tâo-rài khráb|How much is it to change the battery?
oil|น้ำมันเครื่องเหลือน้อยแล้ว|nám-man-krûeang lǔea nói láew|The engine oil is getting low.
oil|ใช้น้ำมันเครื่องแบบไหนดีครับ|chái nám-man-krûeang bàeb nǎi dee khráb|Which engine oil should I use?
bprajae|ประแจอันนี้ใหญ่เกินไป|bprà-jae an-née yài goen bpai|This spanner’s too big.
bprajae|ใครเอาประแจผมไป|krai ao bprà-jae phǒm bpai|Who’s taken my spanner?
kaikuang|มีไขควงให้ยืมไหมครับ|mee kǎi-kuang hâi yuem mái khráb|Have you got a screwdriver I could borrow?
kaikuang|ไม่มีไขควงก็ซ่อมไม่ได้|mâi mee kǎi-kuang gôh sôhm mâi dâai|I can’t fix it without a screwdriver.
kohn|ค้อนหนักนะ ระวังมือ|kóhn nàg ná, rá-wang mue|The hammer’s heavy. Mind your hands.
kohn|ค้อนอยู่ไหน เมื่อกี้ยังเห็นอยู่|kóhn yùu nǎi, mûea-gêe yang hěn yùu|Where’s the hammer? I saw it just now.
alai|ไม่มีอะไหล่ ต้องสั่งก่อน|mâi mee à-lài, dtông sàng gòhn|We don’t have the part. We’ll have to order it.
alai|ค่าอะไหล่เท่าไหร่ครับ|kâa à-lài tâo-rài khráb|How much are the parts?
graba|เช่ารถกระบะขนของดีกว่า|châo ród-grà-bà kǒn kǒhng dee gwàa|Better to rent a pickup to move the stuff.
graba|รถกระบะใครจอดหน้าบ้าน|ród-grà-bà krai jòhd nâa bâan|Whose pickup is parked outside the house?
leak|ท่อรั่ว ต้องเรียกช่าง|tôh rûa, dtông rîag châang|The pipe’s leaking. We need to call a plumber.
leak|น้ำรั่วจากตรงไหนครับ|náam rûa jàag dtrong nǎi khráb|Where’s the water leaking from?
baen|ยางจักรยานแบนหรือเปล่า|yaang jàg-grà-yaan baen rǔe bplào|Is the bike tyre flat?
baen|ยางแบน วันนี้ไปไม่ได้|yaang baen, wan-née bpai mâi dâai|I’ve got a flat tyre. I can’t go today.
dab|ไฟดับทั้งซอยเลย|fai dàb táng soi loei|The power’s out on the whole street.
dab|ทำไมเครื่องดับบ่อยจัง|tam-mai krûeang dàb bòi jang|Why does the engine keep cutting out?
syringe|ใช้เข็มฉีดยาอันใหม่นะครับ|chái kěm-chèed-yaa an mài ná khráb|Use a new syringe, please.
syringe|อย่ามองเข็มฉีดยา มองหมอนะ|yàa mohng kěm-chèed-yaa, mohng mǒh ná|Don’t look at the needle. Look at the doctor.
bandage|ผ้าพันแผลแน่นไปไหมครับ|pâa-pan-plǎe nâen bpai mái khráb|Is the bandage too tight?
bandage|อย่าให้ผ้าพันแผลเปียกน้ำ|yàa hâi pâa-pan-plǎe bpìag náam|Don’t get the bandage wet.
pill|มียาเม็ดไหม ผมไม่ชอบยาน้ำ|mee yaa-méd mái, phǒm mâi chôhb yaa-náam|Do you have it in pills? I don’t like liquid medicine.
pill|ยาเม็ดใหญ่ไป กลืนไม่ลง|yaa-méd yài bpai, gluen mâi long|The pill’s too big. I can’t swallow it.
bparohd|ปรอทเสีย วัดไข้ไม่ได้|bpà-ròhd sǐa, wád kâi mâi dâai|The thermometer’s broken, so I can’t take your temperature.
bparohd|ที่บ้านมีปรอทไหมครับ|têe bâan mee bpà-ròhd mái khráb|Do you have a thermometer at home?
khonkai|วันนี้คนไข้เยอะมาก|wan-née khon-kâi yóe mâag|There are a lot of patients today.
khonkai|คนไข้ชื่ออะไรคะ|khon-kâi chûe à-rai khá|What’s the patient’s name?
maitao|ยายลืมไม้เท้าไว้ในรถ|yaai luem mái-táao wái nai ród|Grandma left her walking stick in the car.
maitao|เอาไม้เท้าไปด้วยไหมครับ|ao mái-táao bpai dûay mái khráb|Do you want to take your walking stick?
naagaag|ต้องใส่หน้ากากไหมครับ|dtông sài nâa-gàag mái khráb|Do I need to wear a mask?
naagaag|หน้ากากหมด ต้องไปซื้อ|nâa-gàag mòd, dtông bpai súe|We’re out of masks. I need to go and buy some.
aagaan|วันนี้อาการดีขึ้นแล้ว|wan-née aa-gaan dee kûen láew|The symptoms are better today.
aagaan|มีอาการตั้งแต่เมื่อไหร่ครับ|mee aa-gaan dtâng-dtàe mûea-rài khráb|When did the symptoms start?
wianhua|เวียนหัว ขอนั่งพักก่อน|wian-hǔa, kǒh nâng pág gòhn|I’m dizzy. Let me sit down for a bit.
wianhua|ยังเวียนหัวอยู่ไหมครับ|yang wian-hǔa yùu mái khráb|Are you still dizzy?
buam|ทำไมหน้าบวมแบบนี้|tam-mai nâa buam bàeb-née|Why is your face so swollen?
buam|ยุงกัด แขนบวมเลย|yung gàd, kǎen buam loei|A mosquito bit me and my arm’s swollen up.
kled|ข้อเท้าเคล็ด เดินไม่ไหว|kôh-táao kléd, doen mâi wǎi|I’ve sprained my ankle. I can’t walk.
kled|คอเคล็ด ช่วยนวดให้หน่อย|koh kléd, chûay nûad hâi nòi|I’ve strained my neck. Could you massage it for me?
pagpohn|วันเสาร์อยากพักผ่อนอยู่บ้าน|wan-sǎo yàag pág-pòhn yùu bâan|I want to rest at home on Saturday.
pagpohn|ช่วงนี้ได้พักผ่อนบ้างไหม|chûang-née dâai pág-pòhn bâang mái|Have you been getting any rest lately?
jaydee|ถ่ายรูปกับเจดีย์ได้ไหมครับ|tàai-rûub gàb jay-dee dâai mái khráb|Can I take a photo with the stupa?
jaydee|ต้องถอดรองเท้าก่อนขึ้นเจดีย์|dtông tòhd rohng-táao gòhn kûen jay-dee|You have to take your shoes off before you go up the stupa.
rakang|ระฆังใบนี้ใหญ่จัง|rá-kang bai née yài jang|This bell is huge.
rakang|ได้ยินเสียงระฆังไหม|dâai-yin sǐang rá-kang mái|Can you hear the temple bell?
tuub|ซื้อธูปได้ที่ไหนครับ|súe tûub dâai têe-nǎi khráb|Where can I buy incense?
tuub|ธูปดับแล้ว จุดใหม่นะ|tûub dàb láew, jùd mài ná|The incense has gone out. Light it again.
kohmfai|โคมไฟดับสองดวง|kohm-fai dàb sǒng duang|Two of the lanterns have gone out.
kohmfai|โคมไฟสีแดงราคาเท่าไหร่|kohm-fai sěe-daeng raa-kaa tâo-rài|How much is the red lantern?
puang|พวงมาลัยพวงละเท่าไหร่ครับ|puang-maa-lai puang lá tâo-rài khráb|How much are the garlands each?
puang|วางพวงมาลัยไว้ตรงไหนดี|waang puang-maa-lai wái dtrong nǎi dee|Where should I put the garland?
glohng|ใครตีกลองดังจัง|krai dtee glohng dang jang|Who’s drumming so loudly?
glohng|อยากลองตีกลองดูไหม|yàag lohng dtee glohng duu mái|Do you want to have a go on the drum?
waytee|ขึ้นไปร้องเพลงบนเวทีสิ|kûen bpai róhng-playng bon way-tee sì|Get up on stage and sing.
waytee|นั่งใกล้เวทีดีกว่าไหม|nâng glâi way-tee dee gwàa mái|Wouldn’t it be better to sit near the stage?
tong|ธงผืนนี้ของประเทศอะไร|tong pǔen née kǒhng bprà-tâyd à-rai|Which country’s flag is this?
tong|ธงตกพื้น ช่วยเก็บหน่อย|tong dtòg púen, chûay gèb nòi|A flag’s fallen on the ground. Could you pick it up?
borijaag|บริจาคเสื้อผ้าเก่าได้ไหมครับ|boh-rí-jàag sûea-pâa gào dâai mái khráb|Can I donate old clothes?
borijaag|ผมบริจาคไปแล้วครับ|phǒm boh-rí-jàag bpai láew khráb|I’ve already donated.
tambun|วันเกิดอยากไปทำบุญ|wan-gòed yàag bpai tam-bun|I want to go and make merit on my birthday.
tambun|ไปทำบุญด้วยกันไหม|bpai tam-bun dûay-gan mái|Do you want to come and make merit together?
kwaen|แขวนเสื้อไว้ตรงนี้ได้ไหม|kwǎen sûea wái dtrong-née dâai mái|Can I hang my shirt here?
kwaen|แขวนสูงไป มองไม่เห็น|kwǎen sǔung bpai, mohng mâi hěn|It’s hung too high. I can’t see it.
kabuan|รถติดเพราะมีขบวน|ród-dtìd próh mee kà-buan|The traffic’s bad because there’s a procession.
kabuan|ขบวนจะผ่านตรงนี้ไหมครับ|kà-buan jà pàan dtrong-née mái khráb|Will the procession come past here?
rodfaifaa|รถไฟฟ้าหมดกี่โมงครับ|ród-fai-fáa mòd gèe mohng khráb|What time does the Skytrain stop running?
rodfaifaa|รถติด ไปรถไฟฟ้าเถอะ|ród-dtìd, bpai ród-fai-fáa tòe|The traffic’s bad. Let’s take the Skytrain.
sathaanii|อีกกี่สถานีถึงครับ|ìig gèe sà-tǎa-nee tǔeng khráb|How many more stations till we get there?
sathaanii|บ้านผมอยู่ใกล้สถานี|bâan phǒm yùu glâi sà-tǎa-nee|My place is near the station.
bad|บัตรใบนี้เหลือเงินเท่าไหร่|bàd bai née lǔea ngoen tâo-rài|How much money is left on this card?
bad|ทำบัตรหาย ทำยังไงดีครับ|tam bàd hǎai, tam yang-ngai dee khráb|I’ve lost my card. What should I do?
btua|ตั๋วหมดแล้ว มาช้าไป|dtǔa mòd láew, maa cháa bpai|The tickets have sold out. We got here too late.
btua|จองตั๋วไว้สองใบครับ|johng dtǔa wái sǒng bai khráb|I’ve booked two tickets.
tuukaai|ตู้ขายตั๋วอยู่ตรงไหนครับ|dtûu-kǎai-dtǔa yùu dtrong nǎi khráb|Where’s the ticket machine?
tuukaai|ตู้ขายตั๋วเสีย ใช้อีกตู้นะ|dtûu-kǎai-dtǔa sǐa, chái ìig dtûu ná|This ticket machine’s broken. Use the other one.
paentii|ช่วยส่งแผนที่ให้หน่อยครับ|chûay sòng pǎen-têe hâi nòi khráb|Could you send me the map?
paentii|แผนที่บอกให้เลี้ยวซ้าย|pǎen-têe bòhg hâi líaw sáai|The map says to turn left.
chaanchaalaa|ไปเชียงใหม่ชานชาลาไหนครับ|bpai chiang-mài chaan-chaa-laa nǎi khráb|Which platform is it for Chiang Mai?
chaanchaalaa|ชานชาลานี้คนแน่นมาก|chaan-chaa-laa née khon nâen mâag|This platform is packed.
bandailuean|ของหนัก ใช้บันไดเลื่อนดีกว่า|kǒhng nàg, chái ban-dai-lûean dee gwàa|These things are heavy. Let’s take the escalator.
bandailuean|บันไดเลื่อนอยู่ทางไหนครับ|ban-dai-lûean yùu taang nǎi khráb|Which way is the escalator?
taangohg|ทางออกไหนใกล้ตลาดที่สุด|taang-òhg nǎi glâi dtà-làad têe-sùd|Which exit is nearest the market?
taangohg|ทางออกนี้ปิด ต้องไปอีกทาง|taang-òhg née bpìd, dtông bpai ìig taang|This exit’s closed. We’ll have to go another way.
dtoemngoen|ลืมเติมเงิน เข้าไม่ได้|luem dtoem-ngoen, kâo mâi dâai|I forgot to top up, so I can’t get in.
dtoemngoen|บัตรนี้เติมเงินที่ไหนครับ|bàd née dtoem-ngoen têe-nǎi khráb|Where can I top up this card?
`);
(MORE.gloss??=[]).push(`
tóhng|ท้อง|stomach; belly
tíng|ทิ้ง|throw away
pûean-bâan|เพื่อนบ้าน|neighbour
khon-diaw|คนเดียว|alone; by yourself
pâa|ผ้า|cloth; washing
pǒn-lá-mái|ผลไม้|fruit
sàeb|แสบ|sting; burn
pôem|เพิ่ม|more; add
lóm|ล้ม|fall over
dùeg|ดึก|late at night
wâad|วาด|draw; paint
láang|ล้าง|wash
róhng|ร้อง|cry; call out; sing
gluea|เกลือ|salt
gà-tí|กะทิ|coconut milk
kâe-nǎi|แค่ไหน|how much; to what extent
mûea-gêe|เมื่อกี้|just now; a moment ago
kâa|ค่า|cost; fee
châo|เช่า|rent
kǒn|ขน|move; carry (a load)
bòi|บ่อย|often
yaa-náam|ยาน้ำ|liquid medicine
gluen|กลืน|swallow
gàd|กัด|bite
tàai-rûub|ถ่ายรูป|take a photo
duang|ดวง|(counts lights, stars and stamps)
sěe-daeng|สีแดง|red
sûea-pâa|เสื้อผ้า|clothes
wan-gòed|วันเกิด|birthday
pàan|ผ่าน|pass; go past
`);
// Extra example sentences for reviews: wordId|Thai|romanised|English. Words 100 to 199.
(MORE.ex??=[]).push(`
saai|ไปตลาดต้องขึ้นสายไหนครับ|bpai dtà-làad dtông kûen sǎai nǎi khráb|Which line do I take to the market?
saai|สายนี้ไม่ผ่านบ้านผม|sǎai née mâi pàan bâan phǒm|This line doesn’t go past my place.
naen|แน่นไป รอคันหน้าดีกว่า|nâen bpai, roh kan nâa dee gwàa|This one’s too packed. Let’s wait for the next one.
naen|วันเสาร์ร้านนี้แน่นไหมคะ|wan-sǎo ráan née nâen mái khá|Is this place packed on Saturdays?
rodken|ของเยอะ เอารถเข็นดีกว่า|kǒhng yóe, ao ród-kěn dee gwàa|There’s a lot to carry. Let’s take a trolley.
rodken|รถเข็นคันนี้ล้อพัง|ród-kěn kan née lóh pang|This trolley’s got a broken wheel.
tungpaa|อ้าว ลืมถุงผ้าไว้ที่บ้าน|âaw, luem tǔng-pâa wái têe bâan|Oh no, I’ve left my cloth bag at home.
tungpaa|ใส่ถุงผ้าใบนี้เลยครับ|sài tǔng-pâa bai née loei khráb|Just put it in this cloth bag.
baised|คืนของต้องมีใบเสร็จไหมครับ|kuen-kǒhng dtông mee bai-sèd mái khráb|Do I need the receipt to return something?
baised|ใบเสร็จอยู่ในถุงแล้วนะคะ|bai-sèd yùu nai tǔng láew ná khá|Your receipt’s in the bag.
kanombpang|เช้านี้กินขนมปังกับไข่|cháo née gin kà-nǒm-bpang gàb kài|I’m having bread and eggs this morning.
kanombpang|ซื้อขนมปังมาให้หน่อยได้ไหม|súe kà-nǒm-bpang maa hâi nòi dâai mái|Could you get me some bread?
sabuu|สบู่หมดแล้ว อย่าลืมซื้อนะ|sà-bùu mòd láew, yàa luem súe ná|We’re out of soap. Don’t forget to buy some.
sabuu|ล้างมือด้วยสบู่ก่อนกินข้าว|láang mue dûay sà-bùu gòhn gin kâaw|Wash your hands with soap before you eat.
tidchuu|มีทิชชู่ไหม น้ำมูกไหล|mee tíd-chûu mái? nám-mûug-lǎi|Have you got a tissue? My nose is running.
tidchuu|อย่าทิ้งทิชชู่ลงชักโครกนะคะ|yàa tíng tíd-chûu long chág-krôhg ná khá|Please don’t put tissues down the toilet.
yaasiifan|ยาสีฟันหลอดนี้ใกล้หมดแล้ว|yaa-sěe-fan lòhd née glâi mòd láew|This tube of toothpaste is nearly finished.
yaasiifan|ขอใช้ยาสีฟันหน่อยได้ไหม|kǒh chái yaa-sěe-fan nòi dâai mái|Can I use some of your toothpaste?
kidngoen|เครื่องคิดเงินเสีย รอหน่อยนะคะ|krûeang-kíd-ngoen sǐa, roh nòi ná khá|The till isn’t working. Could you wait a moment?
kidngoen|ทำไมมีเครื่องคิดเงินแค่เครื่องเดียว|tam-mai mee krûeang-kíd-ngoen kâe krûeang diaw|Why is there only one till?
jaai|มื้อนี้ผมจ่ายเอง|múe née phǒm jàai ayng|This meal’s on me.
jaai|จ่ายค่าไฟหรือยัง|jàai kâa-fai rǔe yang|Have you paid the electricity bill yet?
ngoensod|ร้านนี้รับแต่เงินสดเหรอครับ|ráan née ráb dtàe ngoen-sòd rǒe khráb|Do you only take cash here?
ngoensod|จ่ายเงินสดลดได้ไหม|jàai ngoen-sòd lód dâai mái|Is there a discount if I pay cash?
sagaen|สแกนไม่ได้ ขอจ่ายเงินสดครับ|sà-gaen mâi dâai, kǒh jàai ngoen-sòd khráb|It won’t scan. I’ll pay cash, please.
sagaen|ที่นี่สแกนจ่ายได้ไหม|têe-nêe sà-gaen jàai dâai mái|Can I scan to pay here?
modaayu|ยานี้หมดอายุเมื่อไหร่|yaa née mòd-aa-yú mûea-rài|When does this medicine go out of date?
modaayu|วีซ่าผมหมดอายุเดือนหน้า|wee-sâa phǒm mòd-aa-yú duean nâa|My visa runs out next month.
mohtohd|เอาไก่ใส่หม้อทอดไร้น้ำมันเลย|ao gài sài môh-tôhd-rái-nám-man loei|Just put the chicken in the air fryer.
mohtohd|หม้อทอดไร้น้ำมันเครื่องนี้ราคาเท่าไหร่|môh-tôhd-rái-nám-man krûeang née raa-kaa tâo-rài|How much is this air fryer?
promched|พรมเช็ดเท้าเปียกแล้ว เอาไปตากหน่อย|prom-chéd-táao bpìag láew, ao bpai dtàag nòi|The bath mat’s wet. Hang it out to dry, will you?
promched|แมวนอนบนพรมเช็ดเท้าอีกแล้ว|maew nohn bon prom-chéd-táao ìig láew|The cat’s lying on the doormat again.
dtagraapaa|ตะกร้าผ้าเต็มแล้ว ต้องซักผ้า|dtà-grâa-pâa dtem láew, dtông ság-pâa|The laundry basket’s full. I’ve got to do the washing.
dtagraapaa|ถุงเท้าเปื้อนใส่ตะกร้าผ้านะ|tǔng-táao bpûean sài dtà-grâa-pâa ná|Dirty socks go in the laundry basket, OK?
lampohng|เบาเสียงลำโพงหน่อย ดึกแล้ว|bao sǐang lam-pohng nòi, dùeg láew|Turn the speaker down a bit. It’s late.
lampohng|ลำโพงนี้ต่อกับทีวีได้ไหม|lam-pohng née dtòh gàb tee-wee dâai mái|Can you connect this speaker to the TV?
hunyon|หุ่นยนต์ดูดฝุ่นติดอยู่ใต้โซฟา|hùn-yon-dùud-fùn dtìd yùu dtâi soh-faa|The robot vacuum’s stuck under the sofa.
hunyon|เปิดหุ่นยนต์ดูดฝุ่นก่อนออกจากบ้านนะ|bpòed hùn-yon-dùud-fùn gòhn òhg jàag bâan ná|Turn the robot vacuum on before you go out, OK?
gangrai|ขอยืมกรรไกรหน่อยได้ไหม|kǒh yuem gan-grai nòi dâai mái|Can I borrow some scissors?
gangrai|เก็บกรรไกรไว้ในลิ้นชักนะ|gèb gan-grai wái nai lín-chág ná|Put the scissors away in the drawer, OK?
wii|เห็นหวีในห้องน้ำไหม|hěn wěe nai hôhng-náam mái|Did you see a comb in the bathroom?
wii|หวีเล่มนี้หักแล้ว ต้องซื้อใหม่|wěe lêm née hàg láew, dtông súe mài|This comb’s broken. I need to buy a new one.
dai|ในห้องมีไดร์เป่าผมไหมครับ|nai hôhng mee dai-bpào-phǒm mái khráb|Is there a hairdryer in the room?
dai|อย่าใช้ไดร์เป่าผมใกล้น้ำนะ|yàa chái dai-bpào-phǒm glâi náam ná|Don’t use the hairdryer near water, OK?
grajog|ใครทำกระจกแตก|krai tam grà-jòg dtàeg|Who broke the mirror?
grajog|ดูในกระจกสิ หล่อมาก|duu nai grà-jòg sì, lòh mâag|Look in the mirror. Very handsome.
yaasaphom|ยาสระผมเข้าตา แสบมาก|yaa-sà-phǒm kâo dtaa, sàeb mâag|I’ve got shampoo in my eyes. It really stings.
yaasaphom|เด็กใช้ยาสระผมนี้ได้ไหมคะ|dèg chái yaa-sà-phǒm née dâai mái khá|Can children use this shampoo?
gaoii|เก้าอี้ไม่พอ เอามาอีกตัว|gâo-êe mâi poh, ao maa ìig dtua|There aren’t enough chairs. Bring one more.
gaoii|เก้าอี้ตัวนี้มีคนนั่งไหมครับ|gâo-êe dtua née mee khon nâng mái khráb|Is anyone sitting in this chair?
paakonnuu|ลืมเอาผ้าขนหนูเข้าห้องน้ำ|luem ao pâa-kǒn-nǔu kâo hôhng-náam|I forgot to take a towel into the bathroom.
paakonnuu|ผ้าขนหนูผืนนี้ยังเปียกอยู่เลย|pâa-kǒn-nǔu pǔen née yang bpìag yùu loei|This towel’s still wet.
siiyohm|ใช้สีย้อมผมสีอะไรดีคะ|chái sěe-yóhm-phǒm sěe à-rai dee khá|What colour hair dye should I use?
siiyohm|สีย้อมผมเปื้อนเสื้อแล้ว|sěe-yóhm-phǒm bpûean sûea láew|I’ve got hair dye on my shirt.
dtadphom|ตัดผมที่ไหนมา หล่อจัง|dtàd-phǒm têe-nǎi maa? lòh jang|Where did you get your hair cut? You look great.
dtadphom|พรุ่งนี้จะไปตัดผม|prûng-née jà bpai dtàd-phǒm|I’m getting my hair cut tomorrow.
lem|เล็มอย่างเดียวค่ะ ไม่ตัดสั้น|lem yàang diaw khâ, mâi dtàd sân|Just a trim, please. I don’t want it short.
lem|เล็มหน้าม้าให้หน่อยได้ไหมคะ|lem nâa-máa hâi nòi dâai mái khá|Could you trim my fringe for me?
san|กระโปรงตัวนี้สั้นไปไหมคะ|grà-bprohng dtua née sân bpai mái khá|Is this skirt too short?
san|ครั้งนี้เอาสั้นกว่าเดิมครับ|kráng née ao sân gwàa doem khráb|I’ll have it shorter than before this time.
naamaa|หน้าม้ายาวจนเข้าตาแล้ว|nâa-máa yaao jon kâo dtaa láew|My fringe is so long it’s getting in my eyes.
naamaa|ตัดหน้าม้าแล้วดูเด็กลง|dtàd nâa-máa láew duu dèg long|You look younger with a fringe.
maidtiiyung|ไม้ตียุงแบตหมด ชาร์จหน่อย|mái-dtee-yung bàed mòd, cháad nòi|The mosquito racket’s flat. Charge it, will you?
maidtiiyung|อย่าให้เด็กเล่นไม้ตียุงนะ|yàa hâi dèg lên mái-dtee-yung ná|Don’t let the kids play with the mosquito racket.
buarodnaam|บัวรดน้ำรั่ว เปียกหมดเลย|bua-ród-náam rûa, bpìag mòd loei|The watering can’s leaking. Everything’s wet.
buarodnaam|เติมน้ำในบัวรดน้ำให้หน่อย|dtoem náam nai bua-ród-náam hâi nòi|Could you fill up the watering can for me?
dtuujodmaai|ฝากกุญแจไว้ในตู้จดหมายได้ไหม|fàag gun-jae wái nai dtûu-jòd-mǎai dâai mái|Can I leave the key in the letterbox?
dtuujodmaai|ตู้จดหมายห้องผมเปิดไม่ออก|dtûu-jòd-mǎai hôhng phǒm bpòed mâi òhg|My letterbox won’t open.
grabpaodoentaang|ฝากกระเป๋าเดินทางไว้ก่อนได้ไหมครับ|fàag grà-bpǎo-doen-taang wái gòhn dâai mái khráb|Can I leave my suitcase here for now?
grabpaodoentaang|จัดกระเป๋าเดินทางเสร็จหรือยัง|jàd grà-bpǎo-doen-taang sèd rǔe yang|Have you finished packing your suitcase?
krueangfohg|เปิดเครื่องฟอกอากาศทั้งคืนได้ไหม|bpòed krûeang-fôhg-aa-gàad táng kuen dâai mái|Can I leave the air purifier on all night?
krueangfohg|เครื่องฟอกอากาศเครื่องนี้เงียบดี|krûeang-fôhg-aa-gàad krûeang née ngîab dee|This air purifier is nice and quiet.
gaew|แก้วใบนี้ยังไม่ได้ล้าง|gâew bai née yang mâi dâai láang|This glass hasn’t been washed yet.
gaew|เอาน้ำกี่แก้วคะ|ao náam gèe gâew khá|How many glasses of water would you like?
lohd|ขอหลอดสองอันได้ไหมครับ|kǒh lòhd sǒng an dâai mái khráb|Could I have two straws?
lohd|อ้าว ลืมใส่หลอดมาให้|âaw, luem sài lòhd maa hâi|Oh, they forgot to put a straw in.
keg|ใครกินเค้กของผมไป|krai gin kég kǒhng phǒm bpai|Who ate my cake?
keg|วันเกิดแม่ สั่งเค้กหรือยัง|wan-gòed mâe, sàng kég rǔe yang|It’s Mum’s birthday. Have you ordered a cake yet?
namkaeng|ขอน้ำแข็งเพิ่มหน่อยครับ|kǒh nám-kǎeng pôem nòi khráb|Could I have some more ice?
namkaeng|น้ำแข็งละลายหมดแล้ว|nám-kǎeng lá-laai mòd láew|The ice has all melted.
namdtaan|ใส่น้ำตาลกี่ช้อนครับ|sài nám-dtaan gèe chóhn khráb|How many spoons of sugar would you like?
namdtaan|หมอบอกให้กินน้ำตาลน้อยลง|mǒh bòhg hâi gin nám-dtaan nói long|The doctor told me to eat less sugar.
chaa|ชาแก้วนี้หวานไปหน่อย|chaa gâew née wǎan bpai nòi|This tea’s a bit too sweet.
chaa|รับชาหรือกาแฟดีคะ|ráb chaa rǔe gaa-fae dee khá|Would you like tea or coffee?
bplag|แถวนี้มีปลั๊กชาร์จมือถือไหมครับ|tǎew née mee bplág cháad mue-tǔe mái khráb|Is there a socket around here where I can charge my phone?
bplag|ถอดปลั๊กก่อนออกจากบ้านนะ|tòhd bplág gòhn òhg jàag bâan ná|Unplug it before you go out, OK?
menuu|มีเมนูภาษาอังกฤษไหมครับ|mee may-nuu paa-sǎa ang-grìd mái khráb|Do you have an English menu?
menuu|เมนูร้านนี้เยอะมาก เลือกยาก|may-nuu ráan née yóe mâag, lûeag yâag|There’s so much on the menu here. It’s hard to choose.
waannoi|สั่งหวานน้อย แต่ยังหวานอยู่เลย|sàng wǎan-nói, dtàe yang wǎan yùu loei|I asked for less sweet, but it’s still sweet.
waannoi|หวานน้อยหรือหวานปกติคะ|wǎan-nói rǔe wǎan bpòg-gà-dtì khá|Less sweet or normal?
glabbaan|ข้าวผัดสองกล่อง กลับบ้านครับ|kâaw-pàd sǒng glòhng, glàb-bâan khráb|Two boxes of fried rice to take away, please.
glabbaan|สั่งกลับบ้านได้ไหมครับ|sàng glàb-bâan dâai mái khráb|Can I order to take away?
bpan|เอามะม่วงปั่นแก้วหนึ่งครับ|ao má-mûang bpàn gâew nùeng khráb|I’ll have a mango smoothie, please.
bpan|กาแฟนี้ปั่นได้ไหมคะ|gaa-fae née bpàn dâai mái khá|Can I have this coffee blended?
rahad|ลืมรหัสเข้าตึก ทำยังไงดี|luem rá-hàd kâo dtùeg, tam yang-ngai dee|I’ve forgotten the code for the building. What should I do?
rahad|อย่าบอกรหัสกับใครนะ|yàa bòhg rá-hàd gàb krai ná|Don’t tell anyone the password, OK?
krueangchong|เครื่องชงกาแฟใช้ยังไงครับ|krûeang-chong-gaa-fae chái yang-ngai khráb|How do you use the coffee machine?
krueangchong|เครื่องชงกาแฟเสีย ต้องไปซื้อข้างนอก|krûeang-chong-gaa-fae sǐa, dtông bpai súe kâang-nôhg|The coffee machine’s broken. I’ll have to go out for a coffee.
krueangbpan|ใส่น้ำแข็งในเครื่องปั่นได้ไหม|sài nám-kǎeng nai krûeang-bpàn dâai mái|Can you put ice in the blender?
krueangbpan|ใช้เครื่องปั่นเสร็จแล้วล้างด้วยนะ|chái krûeang-bpàn sèd láew láang dûay ná|Wash the blender when you’ve finished with it, OK?
tianhohm|เทียนหอมกลิ่นนี้แรงไปหน่อย|tian-hǒhm glìn née raeng bpai nòi|This scented candle smells a bit too strong.
tianhohm|อย่าลืมดับเทียนหอมก่อนนอน|yàa luem dàb tian-hǒhm gòhn nohn|Don’t forget to put out the scented candle before bed.
maewgwag|แมวกวักตัวนี้น่ารักจัง|maew-gwàg dtua née nâa-rág jang|This beckoning cat is so cute.
maewgwag|วางแมวกวักไว้หน้าร้านดีไหม|waang maew-gwàg wái nâa ráan dee mái|Shall we put the beckoning cat at the front of the shop?
kohmhua|ปิดโคมไฟหัวเตียงหน่อย นอนไม่หลับ|bpìd kohm-fai-hǔa-dtiang nòi, nohn-mâi-làb|Turn off the bedside lamp, will you? I can’t sleep.
kohmhua|โคมไฟหัวเตียงเปิดไม่ติด|kohm-fai-hǔa-dtiang bpòed mâi dtìd|The bedside lamp won’t come on.
chohn|ทำช้อนตก ขอคันใหม่ครับ|tam chóhn dtòg, kǒh kan mài khráb|I’ve dropped my spoon. Could I have a new one?
chohn|ใส่เกลือครึ่งช้อนพอ|sài gluea krûeng chóhn poh|Half a spoon of salt is enough.
sohmfork|มีส้อมไหมครับ ใช้ตะเกียบไม่เป็น|mee sôhm mái khráb? chái dtà-gìab mâi bpen|Do you have a fork? I can’t use chopsticks.
sohmfork|คนไทยใช้ช้อนกับส้อม|khon tai chái chóhn gàb sôhm|Thai people use a spoon and fork.
dtagiab|กินก๋วยเตี๋ยวใช้ตะเกียบง่ายกว่า|gin gǔay-dtǐaw chái dtà-gìab ngâai gwàa|It’s easier to eat noodles with chopsticks.
dtagiab|ร้านไม่ได้ให้ตะเกียบมา|ráan mâi dâai hâi dtà-gìab maa|The shop didn’t give us any chopsticks.
jaan|ขอจานเพิ่มสองใบครับ|kǒh jaan pôem sǒng bai khráb|Could we have two more plates?
jaan|ข้าวผัดจานละเท่าไหร่|kâaw-pàd jaan lá tâo-rài|How much is a plate of fried rice?
dto|มีโต๊ะว่างไหมครับ สองคน|mee dtó wâang mái khráb? sǒng khon|Do you have a free table? There are two of us.
dto|เช็ดโต๊ะให้หน่อยได้ไหมครับ|chéd dtó hâi nòi dâai mái khráb|Could you wipe the table for us?
kaawniaw|เอาข้าวเหนียวหรือข้าวสวยคะ|ao kâaw-nǐaw rǔe kâaw-sǔay khá|Would you like sticky rice or steamed rice?
kaawniaw|ข้าวเหนียวมะม่วงร้านนี้อร่อยที่สุด|kâaw-nǐaw má-mûang ráan née à-ròi têe-sùd|This place does the best mango sticky rice.
somdtam|ส้มตำใส่พริกกี่เม็ดคะ|sôm-dtam sài príg gèe méd khá|How many chillies would you like in your papaya salad?
somdtam|เที่ยงนี้กินส้มตำกันไหม|tîang née gin sôm-dtam gan mái|Shall we have papaya salad for lunch today?
dtomyam|ต้มยำถ้วยนี้เปรี้ยวไปหน่อย|dtôm-yam tûay née bprîaw bpai nòi|This tom yam’s a bit too sour.
dtomyam|ต้มยำเผ็ดมากไหมคะ|dtôm-yam pèd mâag mái khá|Is the tom yam very spicy?
sang|อันนี้ผมไม่ได้สั่งครับ|an-née phǒm mâi dâai sàng khráb|I didn’t order this.
sang|สั่งอะไรดี หิวแล้ว|sàng à-rai dee? hǐu láew|What shall we order? I’m hungry.
chegbin|เช็คบิลแยกกันได้ไหมครับ|chég-bin yâeg gan dâai mái khráb|Could we have separate bills?
chegbin|เช็คบิลเลยไหม ดึกแล้ว|chég-bin loei mái? dùeg láew|Shall we get the bill? It’s late.
hoh|เป็นของขวัญครับ ช่วยห่อให้หน่อย|bpen kǒhng-kwǎn khráb, chûay hòh hâi nòi|It’s a present. Could you wrap it for me?
hoh|ห่อนี้หนักจัง มีอะไรข้างใน|hòh née nàg jang, mee à-rai kâang-nai|This parcel’s so heavy. What’s inside?
pae|คุณแพ้ยาอะไรไหมคะ|khun páe yaa à-rai mái khá|Are you allergic to any medicines?
pae|เมื่อคืนทีมผมแพ้อีกแล้ว|mûea-kuen teem phǒm páe ìig láew|My team lost again last night.
pasadu|ผมมารับพัสดุครับ|phǒm maa ráb pád-sà-dù khráb|I’m here to pick up a parcel.
pasadu|พัสดุยังไม่มาเลย ช้ามาก|pád-sà-dù yang mâi maa loei, cháa mâag|My parcel still hasn’t come. It’s so slow.
lif|ลิฟต์เต็มแล้ว ไปก่อนเลยครับ|líb dtem láew, bpai gòhn loei khráb|The lift’s full. You go ahead.
lif|กดลิฟต์ให้หน่อยครับ ชั้นห้า|gòd líb hâi nòi khráb, chán hâa|Could you press the lift button for me? Fifth floor.
gunjae|ใครเห็นกุญแจรถบ้าง|krai hěn gun-jae ród bâang|Has anyone seen the car keys?
gunjae|อย่าลืมเอากุญแจไปด้วยนะ|yàa luem ao gun-jae bpai dûay ná|Don’t forget to take your key with you.
keegaad|ทำคีย์การ์ดหาย ต้องจ่ายเท่าไหร่|tam kee-gáad hǎai, dtông jàai tâo-rài|I’ve lost my key card. How much do I have to pay?
keegaad|แตะคีย์การ์ดตรงนี้นะคะ|dtàe kee-gáad dtrong-née ná khá|Tap your key card here, please.
ae|หนาวจัง เบาแอร์หน่อยได้ไหม|nǎao jang, bao ae nòi dâai mái|I’m so cold. Can you turn the air con down a bit?
ae|แอร์น้ำหยดอีกแล้ว|ae náam yòd ìig láew|The air con’s dripping again.
jodmaai|มีจดหมายมาบ้างไหมครับ|mee jòd-mǎai maa bâang mái khráb|Have any letters come?
jodmaai|จดหมายนี้ไม่ใช่ของผมครับ|jòd-mǎai née mâi châi kǒhng phǒm khráb|This letter isn’t mine.
tangkaya|ถังขยะเต็มแล้ว ใครจะเอาไปทิ้ง|tǎng-kà-yà dtem láew, krai jà ao bpai tíng|The bin’s full. Who’s going to empty it?
tangkaya|ทิ้งในถังขยะสิ อย่าวางไว้ตรงนี้|tíng nai tǎng-kà-yà sì, yàa waang wái dtrong-née|Put it in the bin. Don’t leave it here.
bpradtuu|ปิดประตูด้วยนะ ยุงเข้า|bpìd bprà-dtuu dûay ná, yung kâo|Shut the door, will you? Mosquitoes are getting in.
bpradtuu|ล็อกประตูหรือยัง|lóg bprà-dtuu rǔe yang|Have you locked the door yet?
kaachao|ค่าเช่ารวมค่าน้ำค่าไฟไหมครับ|kâa-châo ruam kâa-náam kâa-fai mái khráb|Does the rent include water and electricity?
kaachao|เดือนหน้าค่าเช่าจะขึ้นอีกแล้ว|duean nâa kâa-châo jà kûen ìig láew|The rent’s going up again next month.
kaafai|เปิดแอร์ทั้งวัน ค่าไฟขึ้นแน่นอน|bpòed ae táng wan, kâa-fai kûen nâe-nohn|If the air con’s on all day, the electricity bill will definitely go up.
kaafai|จ่ายค่าไฟที่เซเว่นได้ไหมครับ|jàai kâa-fai têe say-wên dâai mái khráb|Can I pay my electricity bill at 7-Eleven?
laangae|ล้างแอร์เครื่องละเท่าไหร่ครับ|láang-ae krûeang lá tâo-rài khráb|How much do you charge to clean each air con?
laangae|ไม่ได้ล้างแอร์มานานแล้ว|mâi dâai láang-ae maa naan láew|I haven’t had the air con cleaned for ages.
siangdang|ขอโทษที่เมื่อคืนเสียงดังนะครับ|kǒh-tôhd têe mûea-kuen sǐang-dang ná khráb|Sorry about the noise last night.
siangdang|อย่าเสียงดัง ลูกหลับอยู่|yàa sǐang-dang, lûug làb yùu|Don’t be noisy. My child’s asleep.
tagsii|ฝนตก หาแท็กซี่ไม่ได้เลย|fǒn dtòg, hǎa tág-sêe mâi dâai loei|It’s raining and I can’t find a taxi anywhere.
tagsii|ไปแท็กซี่หรือรถไฟฟ้าดี|bpai tág-sêe rǔe ród-fai-fáa dee|Shall we go by taxi or Skytrain?
faidaeng|ไฟแดงนี้นานมาก|fai-daeng née naan mâag|These lights take ages.
faidaeng|จอดก่อนถึงไฟแดงนะครับ|jòhd gòhn tǔeng fai-daeng ná khráb|Stop before you get to the traffic lights, please.
sapaanloi|แถวนี้มีสะพานลอยไหมครับ|tǎew née mee sà-paan-loi mái khráb|Is there a footbridge around here?
sapaanloi|เจอกันใต้สะพานลอยนะ|joe gan dtâi sà-paan-loi ná|Let’s meet under the footbridge, OK?
mohdtoesai|เช่ามอเตอร์ไซค์วันละเท่าไหร่ครับ|châo moh-dtoe-sai wan lá tâo-rài khráb|How much is it to rent a motorbike for a day?
mohdtoesai|ข้ามถนนระวังมอเตอร์ไซค์ด้วยนะ|kâam tà-nǒn rá-wang moh-dtoe-sai dûay ná|Watch out for motorbikes when you cross the road.
soi|ซอยนี้รถเข้าได้ไหมครับ|soi née ród kâo dâai mái khráb|Can cars get into this soi?
soi|เข้าผิดซอยแล้วครับ|kâo pìd soi láew khráb|We’ve gone down the wrong soi.
bpaairodmee|ป้ายรถเมล์ที่ใกล้ที่สุดอยู่ไหนครับ|bpâai-ród-may têe glâi têe-sùd yùu nǎi khráb|Where’s the nearest bus stop?
bpaairodmee|ที่ป้ายรถเมล์คนเยอะ ไปแท็กซี่ดีกว่า|têe bpâai-ród-may khon yóe, bpai tág-sêe dee gwàa|There are a lot of people at the bus stop. Let’s get a taxi.
dtugdtug|นั่งตุ๊กตุ๊กสนุกดีนะ|nâng dtúg-dtúg sà-nùg dee ná|Riding in a tuk-tuk is good fun, isn’t it?
dtugdtug|เรียกตุ๊กตุ๊กไปวัดกันไหม|rîag dtúg-dtúg bpai wád gan mái|Shall we get a tuk-tuk to the temple?
muaggannog|มีหมวกกันน็อกอีกใบไหมครับ|mee mùag-gan-nóg ìig bai mái khráb|Do you have another helmet?
muaggannog|หมวกกันน็อกใบนี้หลวมไป|mùag-gan-nóg bai née lǔam bpai|This helmet’s too loose.
liaw|อย่าเพิ่งเลี้ยวนะครับ ตรงไปก่อน|yàa pôeng líaw ná khráb, dtrong bpai gòhn|Don’t turn yet. Go straight on first.
liaw|ข้างหน้าเลี้ยวซ้ายหรือขวาครับ|kâang-nâa líaw sáai rǔe kwǎa khráb|Do I turn left or right up ahead?
roddtid|ขอโทษที่มาช้าครับ รถติดมาก|kǒh-tôhd têe maa cháa khráb, ród-dtìd mâag|Sorry I’m late. The traffic was awful.
roddtid|รีบไปก่อนรถติดดีกว่า|rêeb bpai gòhn ród-dtìd dee gwàa|We’d better hurry and go before the traffic gets bad.
johd|จอดรถไว้ที่ไหน จำไม่ได้|jòhd ród wái têe-nǎi, jam mâi dâai|Where did I park the car? I can’t remember.
johd|ห้ามจอดหน้าบ้านนะคะ|hâam jòhd nâa bâan ná khá|No parking in front of the house, please.
taangduan|ไม่ต้องขึ้นทางด่วนครับ ไม่รีบ|mâi dtông kûen taang-dùan khráb, mâi rêeb|No need to take the expressway. I’m not in a hurry.
taangduan|ค่าทางด่วนเท่าไหร่ครับ|kâa taang-dùan tâo-rài khráb|How much is the expressway toll?
suea|เสื้อเปียกหมดเลย ต้องเปลี่ยน|sûea bpìag mòd loei, dtông bplìan|My top’s soaked. I need to change.
suea|พรุ่งนี้ใส่เสื้อตัวไหนดี|prûng-née sài sûea dtua nǎi dee|Which top should I wear tomorrow?
gaanggeeng|กางเกงตัวนี้ซักหรือยัง|gaang-gayng dtua née ság rǔe yang|Have these trousers been washed yet?
gaanggeeng|เข้าวัดต้องใส่กางเกงขายาวนะ|kâo wád dtông sài gaang-gayng kǎa yaao ná|You have to wear long trousers in the temple.
grabprohng|กระโปรงตัวนี้ใส่กับเสื้ออะไรดี|grà-bprohng dtua née sài gàb sûea à-rai dee|What top should I wear with this skirt?
grabprohng|อยากได้กระโปรงยาวกว่านี้ค่ะ|yàag dâai grà-bprohng yaao gwàa née khâ|I’d like a longer skirt than this.
rohngtaao|ใส่รองเท้าเบอร์อะไรคะ|sài rohng-táao boe à-rai khá|What size shoes do you take?
rohngtaao|รองเท้าใหม่กัด เจ็บเท้ามาก|rohng-táao mài gàd, jèb táao mâag|My new shoes are rubbing. My feet really hurt.
muag|แดดแรง เอาหมวกไปด้วยนะ|dàed raeng, ao mùag bpai dûay ná|The sun’s strong. Take a hat with you.
muag|หมวกใบนี้ลดได้อีกไหม|mùag bai née lód dâai ìig mái|Can you bring the price of this hat down any more?
grabpao|ใครลืมกระเป๋าไว้ตรงนี้|krai luem grà-bpǎo wái dtrong-née|Who left their bag here?
grabpao|เงินอยู่ในกระเป๋ากางเกง|ngoen yùu nai grà-bpǎo gaang-gayng|The money’s in my trouser pocket.
hohnglohng|ห้องลองเต็ม รอหน่อยนะคะ|hôhng-lohng dtem, roh nòi ná khá|The fitting rooms are full. Could you wait a moment?
hohnglohng|เอาเข้าห้องลองได้กี่ตัวคะ|ao kâo hôhng-lohng dâai gèe dtua khá|How many things can I take into the fitting room?
kemkad|กางเกงหลวม ต้องใส่เข็มขัด|gaang-gayng lǔam, dtông sài kěm-kàd|My trousers are loose. I need to wear a belt.
kemkad|เข็มขัดเส้นนี้ลดราคาไหมครับ|kěm-kàd sên née lód raa-kaa mái khráb|Is this belt in the sale?
lohng|ลองชิมดูไหมคะ อร่อยนะ|lohng chim duu mái khá? à-ròi ná|Would you like to try some? It’s delicious.
lohng|ลองแล้ว แต่ไม่ชอบครับ|lohng láew, dtàe mâi chôhb khráb|I’ve tried it on, but I don’t like it.
kab|รองเท้าคับมาก เดินไม่ไหว|rohng-táao káb mâag, doen mâi wǎi|These shoes are so tight I can’t walk.
kab|ช่วงนี้อ้วนขึ้น กางเกงคับหมด|chûang-née ûan kûen, gaang-gayng káb mòd|I’ve put on weight lately. All my trousers are too tight.
sai|มีไซซ์เล็กกว่านี้ไหมครับ|mee sái lég gwàa née mái khráb|Do you have a smaller size than this?
sai|ไซซ์นี้เหลือสีเดียวค่ะ|sái née lǔea sěe diaw khâ|There’s only one colour left in this size.
`);
(MORE.gloss??=[]).push(`
pàan|ผ่าน|pass; go past
láang|ล้าง|wash
tíng|ทิ้ง|throw away
diaw|เดียว|only one; single
múe|มื้อ|meal
dùeg|ดึก|late at night
sàeb|แสบ|sting
cháad|ชาร์จ|charge
wan-gòed|วันเกิด|birthday
pôem|เพิ่ม|more; add
lá-laai|ละลาย|melt
mue-tǔe|มือถือ|mobile phone
kâang-nôhg|ข้างนอก|outside
kâang-nai|ข้างใน|inside
kâang-nâa|ข้างหน้า|ahead; in front
nâa-rág|น่ารัก|cute; lovely
gluea|เกลือ|salt
kâaw-sǔay|ข้าวสวย|steamed rice
tîang|เที่ยง|midday
yâeg|แยก|separate
kǒhng-kwǎn|ของขวัญ|present; gift
teem|ทีม|team
dtàe|แตะ|tap; touch
lóg|ล็อก|lock
ruam|รวม|include; together
kâa-náam|ค่าน้ำ|water bill
kâa|ค่า|cost; fee
châo|เช่า|rent; hire
hâam|ห้าม|not allowed
gàd|กัด|bite; rub (shoes)
ûan|อ้วน|fat
`);
// Two more example sentences for words 200 to 299, so a review meets each word in new company. wordId|Thai|romanised|English
(MORE.ex??=[]).push(`
kuenkohng|เมื่อวานไปคืนของมา|mûea-waan bpai kuen-kǒhng maa|I went and returned something yesterday.
kuenkohng|ไม่มีใบเสร็จ คืนของได้ไหม|mâi mee bai-sèd, kuen-kǒhng dâai mái|Can I return something without a receipt?
yaagaeai|กินยาแก้ไอหรือยัง|gin yaa-gâe-ai rǔe yang|Have you taken your cough medicine yet?
yaagaeai|ยาแก้ไอขวดนี้หวานมาก|yaa-gâe-ai kùad née wǎan mâag|This cough medicine is really sweet.
yaagaebpuad|ปวดหัวมาก มียาแก้ปวดไหม|bpùad hǔa mâag, mee yaa-gâe-bpùad mái|I’ve got a terrible headache. Have you got any painkillers?
yaagaebpuad|อย่ากินยาแก้ปวดเยอะนะ|yàa gin yaa-gâe-bpùad yóe ná|Don’t take too many painkillers.
plaaddtoe|เจ็บเท้าเหรอ เอาพลาสเตอร์ไหม|jèb táao rǒe, ao pláad-dtôe mái|Is your foot sore? Do you want a plaster?
plaaddtoe|เปลี่ยนพลาสเตอร์ทุกวันนะคะ|bplìan pláad-dtôe túg-wan ná khá|Change the plaster every day.
yaayohddtaa|ตาแดงจัง มียาหยอดตาไหม|dtaa daeng jang, mee yaa-yòhd-dtaa mái|Your eyes are so red. Have you got any eye drops?
yaayohddtaa|ใช้ยาหยอดตาวันละสามครั้ง|chái yaa-yòhd-dtaa wan lá sǎam kráng|Use the eye drops three times a day.
kreemgandaed|ครีมกันแดดหมดแล้วเหรอ|kreem-gan-dàed mòd láew rǒe|Has the sunscreen run out already?
kreemgandaed|ครีมกันแดดหลอดนี้แพงไป|kreem-gan-dàed lòhd née paeng bpai|This tube of sunscreen is too expensive.
yaaganyung|ยุงเยอะมาก เอายากันยุงมาไหม|yung yóe mâag, ao yaa-gan-yung maa mái|There are so many mosquitoes. Did you bring any repellent?
yaaganyung|ทายากันยุงก่อนออกไปนะ|taa yaa-gan-yung gòhn òhg bpai ná|Put some mosquito repellent on before you go out.
gluearae|ท้องเสียเหรอ กินเกลือแร่สิ|tóhng-sǐa rǒe, gin gluea-râe sì|Upset stomach? Have some rehydration salts.
gluearae|เกลือแร่ซองละกี่บาท|gluea-râe sohng lá gèe bàad|How much is a sachet of rehydration salts?
widtaamin|วิตามินกินก่อนหรือหลังอาหาร|wí-dtaa-min gin gòhn rǔe lǎng-aa-hǎan|Do I take the vitamins before or after meals?
widtaamin|ลืมกินวิตามินอีกแล้ว|luem gin wí-dtaa-min ìig láew|I forgot to take my vitamins again.
tohngsia|วันนี้ไปไม่ได้ ท้องเสีย|wan-née bpai mâi dâai, tóhng-sǐa|I can’t go today. I’ve got an upset stomach.
tohngsia|กินอะไรมา ทำไมท้องเสีย|gin à-rai maa, tam-mai tóhng-sǐa|What did you eat to give you an upset stomach?
aicough|ทำไมไอเยอะจัง|tam-mai ai yóe jang|Why are you coughing so much?
aicough|ลูกไอทั้งคืน ไม่ได้นอนเลย|lûug ai táng kuen, mâi dâai nohn loei|My kid coughed all night. We didn’t sleep at all.
langaahaan|ยานี้กินหลังอาหารใช่ไหม|yaa née gin lǎng-aa-hǎan châi mái|I take this medicine after meals, right?
langaahaan|หลังอาหารอย่าเพิ่งนอนนะ|lǎng-aa-hǎan yàa pôeng nohn ná|Don’t lie down straight after a meal.
pueen|ผื่นหายหรือยังคะ|pùen hǎai rǔe yang khá|Has the rash gone yet?
pueen|แพ้กุ้ง กินแล้วผื่นขึ้น|páe gûng, gin láew pùen kûen|I’m allergic to prawns. They bring me out in a rash.
raankaaiyaa|แถวนี้มีร้านขายยาไหม|tǎew-née mee ráan-kǎai-yaa mái|Is there a pharmacy around here?
raankaaiyaa|ผมจะไปร้านขายยา เอาอะไรไหม|phǒm jà bpai ráan-kǎai-yaa, ao à-rai mái|I’m going to the pharmacy. Do you want anything?
dtuuatm|ตู้เอทีเอ็มอยู่ตรงไหนครับ|dtûu-ay-tee-em yùu dtrong nǎi khráb|Where’s the cash machine?
dtuuatm|ตู้เอทีเอ็มเสีย กดเงินไม่ได้|dtûu-ay-tee-em sǐa, gòd ngoen mâi dâai|The cash machine’s broken. I can’t get any money out.
samudbanchee|ขอดูสมุดบัญชีหน่อยค่ะ|kǒh duu sà-mùd-ban-chee nòi khâ|Could I see your bank book, please?
samudbanchee|สมุดบัญชีเต็มแล้ว ขอเล่มใหม่|sà-mùd-ban-chee dtem láew, kǒh lêm mài|My bank book is full. Could I have a new one?
rian|แลกเหรียญได้ที่ไหน|lâeg rǐan dâai têe-nǎi|Where can I get some coins?
rian|เครื่องซักผ้าใช้เหรียญเท่านั้น|krûeang-ság-pâa chái rǐan tâo-nán|The washing machine only takes coins.
badkiw|มีบัตรคิวหรือยังคะ|mee bàd-kiw rǔe yang khá|Have you got a queue ticket yet?
badkiw|บัตรคิวหาย ขอใหม่ได้ไหม|bàd-kiw hǎai, kǒh mài dâai mái|I’ve lost my queue ticket. Can I have a new one?
bpaaggaa|ใครเอาปากกาผมไป|krai ao bpàag-gaa phǒm bpai|Who’s taken my pen?
bpaaggaa|ปากกาเขียนไม่ติด|bpàag-gaa kǐan mâi dtìd|This pen won’t write.
badkreedid|จ่ายด้วยบัตรเครดิตได้ไหม|jàai dûay bàd-kray-dìd dâai mái|Can I pay by credit card?
badkreedid|ที่นี่ไม่รับบัตรเครดิตค่ะ|têe-nêe mâi ráb bàd-kray-dìd khâ|We don’t take credit cards here.
baisamag|ใบสมัครต้องใช้รูปถ่ายไหม|bai-sà-màg dtông chái rûub-tàai mái|Do I need a photo for the application form?
baisamag|ส่งใบสมัครไปแล้ว ยังไม่ตอบเลย|sòng bai-sà-màg bpai láew, yang mâi dtòhb loei|I’ve sent the application form, but they still haven’t replied.
cheg|อย่าลืมเซ็นเช็คนะครับ|yàa luem sen chég ná khráb|Don’t forget to sign the cheque.
cheg|เขาจ่ายเป็นเช็ค|káo jàai bpen chég|They paid by cheque.
banchee|เงินเข้าบัญชีหรือยัง|ngoen kâo ban-chee rǔe yang|Has the money gone into your account yet?
banchee|บัญชีนี้เหลือเงินเท่าไหร่|ban-chee née lǔea ngoen tâo-rài|How much is left in this account?
ohn|โอนแล้วนะ ดูให้หน่อย|ohn láew ná, duu hâi nòi|I’ve transferred it. Could you check?
ohn|โอนผิดบัญชี ทำยังไงดี|ohn pìd ban-chee, tam yang-ngai dee|I transferred it to the wrong account. What should I do?
tohnngoen|เงินสดหมด ต้องไปถอนเงิน|ngoen-sòd mòd, dtông bpai tǒhn-ngoen|I’m out of cash. I need to go and withdraw some money.
tohnngoen|ถอนเงินที่ตู้นี้ได้ไหม|tǒhn-ngoen têe dtûu née dâai mái|Can I withdraw money from this machine?
kaatamniam|ทำไมค่าธรรมเนียมแพงจัง|tam-mai kâa-tam-niam paeng jang|Why is the fee so high?
kaatamniam|โอนแบบนี้ไม่มีค่าธรรมเนียมค่ะ|ohn bàeb-née mâi mee kâa-tam-niam khâ|There’s no fee for this kind of transfer.
dambel|ใช้ดัมเบลเสร็จหรือยังครับ|chái dam-ben sèd rǔe yang khráb|Have you finished with the dumbbells?
dambel|ซื้อดัมเบลมา ไม่เคยใช้เลย|súe dam-ben maa, mâi koei chái loei|I bought some dumbbells and I’ve never used them.
luuwing|ลู่วิ่งเครื่องนี้ว่างไหมครับ|lûu-wîng krûeang née wâang mái khráb|Is this treadmill free?
luuwing|ไม่ชอบลู่วิ่ง วิ่งในสวนดีกว่า|mâi chôhb lûu-wîng, wîng nai sǔan dee gwàa|I don’t like the treadmill. I’d rather run in the park.
jaggrayaan|จอดจักรยานตรงนี้ได้ไหม|jòhd jàg-grà-yaan dtrong-née dâai mái|Can I park my bike here?
jaggrayaan|ยางจักรยานแบนอีกแล้ว|yaang jàg-grà-yaan baen ìig láew|My bike’s got a flat tyre again.
sueayohka|ต้องเอาเสื่อโยคะไปเองไหม|dtông ao sùea-yoh-ká bpai ayng mái|Do I need to bring my own yoga mat?
sueayohka|เสื่อโยคะผืนนี้นุ่มดี|sùea-yoh-ká pǔen née nûm dee|This yoga mat is nice and soft.
loggoe|เก็บกระเป๋าไว้ในล็อกเกอร์นะคะ|gèb grà-bpǎo wái nai lóg-gôe ná khá|Please keep your bag in a locker.
loggoe|ลืมกุญแจล็อกเกอร์อีกแล้ว|luem gun-jae lóg-gôe ìig láew|I’ve forgotten my locker key again.
gradtignaam|เอากระติกน้ำไปด้วยนะ อากาศร้อน|ao grà-dtìg-náam bpai dûay ná, aa-gàad róhn|Take your water flask with you. It’s hot out.
gradtignaam|ลืมกระติกน้ำไว้บนรถ|luem grà-dtìg-náam wái bon ród|I left my water flask in the car.
naaligaa|นาฬิกาสวยจัง ซื้อที่ไหน|naa-lí-gaa sǔay jang, súe têe-nǎi|What a nice watch. Where did you get it?
naaligaa|วันนี้ผมไม่ได้ใส่นาฬิกามา|wan-née phǒm mâi dâai sài naa-lí-gaa maa|I haven’t got my watch on today.
cheuaggradohd|เชือกกระโดดเส้นนี้สั้นไป|chûeag-grà-dòhd sên née sân bpai|This skipping rope is too short.
cheuaggradohd|ซื้อเชือกกระโดดให้ลูกดีไหม|súe chûeag-grà-dòhd hâi lûug dee mái|Shall we get the kids a skipping rope?
ohggamlang|ช่วงนี้ไม่ได้ออกกำลังกายเลย|chûang-née mâi dâai òhg-gam-lang-gaai loei|I haven’t been exercising at all lately.
ohggamlang|ไปออกกำลังกายด้วยกันไหม|bpai òhg-gam-lang-gaai dûay-gan mái|Do you want to go and work out together?
glaamneua|ปวดกล้ามเนื้อมาก ยกแขนไม่ไหว|bpùad glâam-núea mâag, yóg kǎen mâi wǎi|My muscles ache so much I can’t lift my arms.
glaamneua|กล้ามเนื้อขาแข็งแรงมากเลย|glâam-núea kǎa kǎeng-raeng mâag loei|Your leg muscles are really strong.
ngueasweat|เช็ดเหงื่อก่อนสิ|chéd ngùea gòhn sì|Wipe the sweat off first.
ngueasweat|เสื้อเปียกเหงื่อหมดเลย|sûea bpìag ngùea mòd loei|My shirt’s soaked with sweat.
yued|ยืดขาแบบนี้ใช่ไหมครับ|yûed kǎa bàeb-née châi mái khráb|I stretch my legs like this, right?
yued|ยืดหลังทุกเช้า ไม่ปวดแล้ว|yûed lǎng túg cháo, mâi bpùad láew|I stretch my back every morning, and it doesn’t ache any more.
luugbprakob|ใช้ลูกประคบด้วยไหมคะ|chái lûug-bprà-kób dûay mái khá|Would you like a herbal compress as well?
luugbprakob|ผมชอบกลิ่นลูกประคบ|phǒm chôhb glìn lûug-bprà-kób|I like the smell of herbal compresses.
naammannuad|ไม่ใช้น้ำมันนวดได้ไหมครับ|mâi chái nám-man-nûad dâai mái khráb|Could you do it without massage oil?
naammannuad|น้ำมันนวดเปื้อนเสื้อผมแล้ว|nám-man-nûad bpûean sûea phǒm láew|I’ve got massage oil on my shirt.
mohn|เอาหมอนวางใต้ขานะคะ|ao mǒhn waang dtâi kǎa ná khá|Put the pillow under your legs.
mohn|หมอนใบนี้นุ่มไป นอนไม่หลับ|mǒhn bai née nûm bpai, nohn-mâi-làb|This pillow’s too soft. I can’t sleep.
paahom|ผ้าห่มผืนนี้อุ่นดี|pâa-hòm pǔen née ùn dee|This blanket is nice and warm.
paahom|ตื่นแล้วพับผ้าห่มด้วยนะ|dtùen láew páb pâa-hòm dûay ná|Fold your blanket when you get up.
dtiang|แมวนอนอยู่ใต้เตียง|maew nohn yùu dtâi dtiang|The cat’s asleep under the bed.
dtiang|เตียงนี้เล็กไปสำหรับสองคน|dtiang née lég bpai sǎm-ràb sǒng khon|This bed’s too small for two people.
yaamohng|เมื่อยคอเหรอ เอายาหม่องไหม|mûeay koh rǒe, ao yaa-mòhng mái|Is your neck stiff? Do you want some balm?
yaamohng|ระวังยาหม่องเข้าตานะ|rá-wang yaa-mòhng kâo dtaa ná|Careful not to get the balm in your eyes.
galamang|ซักเสื้อในกะละมังได้ไหม|ság sûea nai gà-lá-mang dâai mái|Can I wash my shirt in the basin?
galamang|กะละมังรั่ว ซื้อใหม่เถอะ|gà-lá-mang rûa, súe mài tòe|The basin leaks. Let’s buy a new one.
paamaan|ผ้าม่านสีนี้สวยไหม|pâa-mâan sěe née sǔay mái|Do you like this colour for the curtains?
paamaan|แดดเข้าตา ต้องซื้อผ้าม่าน|dàed kâo dtaa, dtông súe pâa-mâan|The sun gets in my eyes. I need to buy curtains.
nuad|นวดเท้าก่อนกลับบ้านไหม|nûad táao gòhn glàb bâan mái|Shall we get a foot massage before we go home?
nuad|นวดแรงไปไหมคะ|nûad raeng bpai mái khá|Is the massage too hard?
bao|กระเป๋าใบนี้เบามาก|grà-bpǎo bai née bao mâag|This bag is really light.
bao|นวดเบาไป แรงอีกหน่อยครับ|nûad bao bpai, raeng ìig nòi khráb|That’s too gentle. A bit harder, please.
lai|นวดไหล่ให้หน่อยสิ|nûad lài hâi nòi sì|Give my shoulders a rub, would you?
lai|เจ็บไหล่ ยกแขนไม่ขึ้น|jèb lài, yóg kǎen mâi kûen|My shoulder hurts. I can’t lift my arm.
mueay|เมื่อยแล้ว นั่งพักก่อนเถอะ|mûeay láew, nâng pág gòhn tòe|I’m getting achy. Let’s sit down for a bit.
mueay|นั่งทั้งวัน เมื่อยหลังจัง|nâng táng wan, mûeay lǎng jang|I’ve been sitting all day. My back’s so stiff.
paadbpohd|ขอดูพาสปอร์ตหน่อยครับ|kǒh duu páad-bpòhd nòi khráb|Could I see your passport, please?
paadbpohd|พาสปอร์ตหมดอายุเดือนไหน|páad-bpòhd mòd-aa-yú duean nǎi|Which month does your passport run out?
ruubtaai|ต้องใช้รูปถ่ายกี่ใบครับ|dtông chái rûub-tàai gèe bai khráb|How many photos do I need?
ruubtaai|รูปถ่ายใบนี้สวยจัง|rûub-tàai bai née sǔay jang|What a lovely photo.
dtraayaang|ตรายางอยู่ในลิ้นชักไหม|dtraa-yaang yùu nai lín-chág mái|Is the rubber stamp in the drawer?
dtraayaang|เอกสารนี้ต้องปั๊มตรายางด้วย|àyg-gà-sǎan née dtông bpám dtraa-yaang dûay|This document has to be stamped too.
baebfohm|เขียนผิด ขอแบบฟอร์มใหม่ได้ไหม|kǐan pìd, kǒh bàeb-fohm mài dâai mái|I’ve made a mistake. Can I have a new form?
baebfohm|แบบฟอร์มนี้มีภาษาอังกฤษไหม|bàeb-fohm née mee paa-sǎa ang-grìd mái|Is there an English version of this form?
gaao|ใช้กาวติดรูปได้ไหม|chái gaao dtìd rûub dâai mái|Can I stick the photo on with glue?
gaao|กาวติดมือหมดเลย|gaao dtìd mue mòd loei|I’ve got glue all over my hands.
faem|แฟ้มสีแดงอยู่ไหน|fáem sěe-daeng yùu nǎi|Where’s the red folder?
faem|เก็บเอกสารใส่แฟ้มด้วยนะ|gèb àyg-gà-sǎan sài fáem dûay ná|Put the documents away in a folder, please.
samnao|ใช้สำเนาแทนได้ไหมครับ|chái sǎm-nao taen dâai mái khráb|Can I use a photocopy instead?
samnao|เซ็นชื่อบนสำเนาทุกใบนะคะ|sen chûe bon sǎm-nao túg bai ná khá|Please sign every photocopy.
tongchaad|ธงชาติไทยมีกี่สี|tong-châad tai mee gèe sěe|How many colours are there on the Thai flag?
tongchaad|เขาติดธงชาติไว้หน้าร้าน|káo dtìd tong-châad wái nâa ráan|They’ve put a national flag up outside the shop.
dtohwiisaa|ต่อวีซ่าต้องใช้อะไรบ้าง|dtòh-wee-sâa dtông chái à-rai bâang|What do I need to extend my visa?
dtohwiisaa|พรุ่งนี้ผมต้องไปต่อวีซ่า|prûng-née phǒm dtông bpai dtòh-wee-sâa|I have to go and extend my visa tomorrow.
teeyuu|ส่งที่อยู่มาให้หน่อย|sòng têe-yùu maa hâi nòi|Could you send me the address?
teeyuu|ย้ายบ้านแล้ว นี่ที่อยู่ใหม่ครับ|yáai bâan láew, nêe têe-yùu mài khráb|I’ve moved. Here’s my new address.
sensign|ต้องเซ็นตรงไหนครับ|dtông sen dtrong nǎi khráb|Where do I sign?
sensign|อย่าเพิ่งเซ็น อ่านก่อน|yàa pôeng sen, àan gòhn|Don’t sign yet. Read it first.
baianuyaad|มีใบอนุญาตทำงานหรือยังครับ|mee bai-à-nú-yâad-tam-ngaan rǔe yang khráb|Have you got a work permit yet?
baianuyaad|ทำใบอนุญาตทำงานกี่วันเสร็จ|tam bai-à-nú-yâad-tam-ngaan gèe wan sèd|How many days does it take to get a work permit?
rodpayaabaan|ทำไมรถพยาบาลยังไม่มา|tam-mai ród-pá-yaa-baan yang mâi maa|Why isn’t the ambulance here yet?
rodpayaabaan|ได้ยินเสียงรถพยาบาลไหม|dâai-yin sǐang ród-pá-yaa-baan mái|Can you hear the ambulance?
hohngchugchoen|ไปห้องฉุกเฉินเลยดีกว่า|bpai hôhng-chùg-chǒen loei dee gwàa|We’d better go straight to A&E.
hohngchugchoen|เมื่อคืนพาลูกไปห้องฉุกเฉิน|mûea-kuen paa lûug bpai hôhng-chùg-chǒen|I took my kid to A&E last night.
wiuchae|ทางนี้วีลแชร์ขึ้นได้ไหม|taang née wiu-chae kûen dâai mái|Can a wheelchair get up this way?
wiuchae|นั่งวีลแชร์ก่อนนะคะ อย่าเพิ่งเดิน|nâng wiu-chae gòhn ná khá, yàa pôeng doen|Sit in the wheelchair for now. Don’t walk yet.
naamgluea|น้ำเกลือจะหมดแล้วค่ะ|nám-gluea jà mòd láew khâ|The drip’s about to run out.
naamgluea|ให้น้ำเกลือแล้วรู้สึกดีขึ้น|hâi nám-gluea láew rúu-sùeg dee kûen|I feel better after the drip.
egsaray|ไปห้องเอกซเรย์ทางไหนครับ|bpai hôhng èg-sá-ray taang nǎi khráb|Which way is the X-ray room?
egsaray|เอกซเรย์แล้ว ไม่มีอะไรหัก|èg-sá-ray láew, mâi mee à-rai hàg|They’ve done an X-ray. Nothing’s broken.
fueag|ถอดเฝือกวันไหนครับ|tòhd fùeag wan nǎi khráb|What day does the cast come off?
fueag|อย่าให้เฝือกเปียกนะคะ|yàa hâi fùeag bpìag ná khá|Don’t let the cast get wet.
kwaamdan|ยืมเครื่องวัดความดันได้ไหมครับ|yuem krûeang-wád-kwaam-dan dâai mái khráb|Could I borrow the blood pressure monitor?
kwaamdan|ซื้อเครื่องวัดความดันให้แม่แล้ว|súe krûeang-wád-kwaam-dan hâi mâe láew|I’ve bought my mum a blood pressure monitor.
baisangyaa|ไม่มีใบสั่งยา ซื้อได้ไหม|mâi mee bai-sàng-yaa, súe dâai mái|Can I buy it without a prescription?
baisangyaa|หมอเขียนใบสั่งยาให้แล้ว|mǒh kǐan bai-sàng-yaa hâi láew|The doctor’s written me a prescription.
rohngpayaabaan|ไปโรงพยาบาลไหม เดี๋ยวพาไป|bpai rohng-pá-yaa-baan mái, dǐaw paa bpai|Do you want to go to hospital? I’ll take you.
rohngpayaabaan|แม่ออกจากโรงพยาบาลแล้ว|mâe òhg jàag rohng-pá-yaa-baan láew|Mum’s out of hospital now.
payaabaan|แฟนผมเป็นพยาบาล|faen phǒm bpen pá-yaa-baan|My partner’s a nurse.
payaabaan|พยาบาลคนนี้ใจดีมาก|pá-yaa-baan khon née jai-dee mâag|This nurse is really kind.
bpragan|ประกันจ่ายให้ไหมครับ|bprà-gan jàai hâi mái khráb|Will the insurance pay for it?
bpragan|ประกันหมดเดือนหน้า ต้องต่อ|bprà-gan mòd duean nâa, dtông dtòh|My insurance runs out next month. I need to renew it.
paadtad|กลัวผ่าตัดมากเลย|glua pàa-dtàd mâag loei|I’m really scared of having an operation.
paadtad|ผ่าตัดเสร็จแล้ว ไม่ต้องเป็นห่วง|pàa-dtàd sèd láew, mâi dtông bpen-hùang|The operation’s over. Don’t worry.
nadmoh|ขอเลื่อนนัดหมอได้ไหมครับ|kǒh lûean nád-mǒh dâai mái khráb|Could I move my doctor’s appointment?
nadmoh|เกือบลืมนัดหมอแล้ว|gùeab luem nád-mǒh láew|I almost forgot my doctor’s appointment.
klinig|คลินิกนี้หมอเก่งไหม|klí-nìg née mǒh gèng mái|Are the doctors at this clinic any good?
klinig|คลินิกแถวนี้ปิดวันอาทิตย์|klí-nìg tǎew-née bpìd wan-aa-tíd|The clinics around here are closed on Sundays.
hohngnaam|ขอเข้าห้องน้ำหน่อยครับ|kǒh kâo hôhng-náam nòi khráb|Could I use the toilet, please?
hohngnaam|ใครอยู่ในห้องน้ำ เร็วหน่อย|krai yùu nai hôhng-náam, reo nòi|Who’s in the bathroom? Hurry up.
gohgnaam|ลืมปิดก๊อกน้ำหรือเปล่า|luem bpìd góhg-náam rǔe bplào|Did you forget to turn the tap off?
gohgnaam|ก๊อกน้ำเสีย ปิดไม่ได้|góhg-náam sǐa, bpìd mâi dâai|The tap’s broken. It won’t turn off.
fagbua|ห้องนี้มีฝักบัวไหมครับ|hôhng née mee fàg-bua mái khráb|Does this room have a shower?
fagbua|ฝักบัวอันเก่ารั่ว เปลี่ยนเถอะ|fàg-bua an gào rûa, bplìan tòe|The old shower head leaks. Let’s change it.
aanglaangnaa|ล้างอ่างล้างหน้าหรือยัง|láang àang-láang-nâa rǔe yang|Have you cleaned the washbasin yet?
aanglaangnaa|แปรงสีฟันตกในอ่างล้างหน้า|bpraeng-sěe-fan dtòg nai àang-láang-nâa|My toothbrush fell in the washbasin.
chagkroog|อย่าทิ้งทิชชู่ลงชักโครกนะ|yàa tíng tíd-chûu long chág-krôhg ná|Don’t throw tissues down the toilet.
chagkroog|กุญแจตกในชักโครกแล้ว|gun-jae dtòg nai chág-krôhg láew|My keys have fallen in the toilet.
saaichid|สายฉีดชำระน้ำแรงไป|sǎai-chèed-cham-rá náam raeng bpai|The spray hose is too strong.
saaichid|ห้องน้ำนี้ไม่มีสายฉีดชำระเหรอ|hôhng-náam née mâi mee sǎai-chèed-cham-rá rǒe|Isn’t there a spray hose in this toilet?
bpraengsiifan|แปรงสีฟันอันไหนของผม|bpraeng-sěe-fan an nǎi kǒhng phǒm|Which toothbrush is mine?
bpraengsiifan|เปลี่ยนแปรงสีฟันทุกสามเดือน|bplìan bpraeng-sěe-fan túg sǎam duean|Change your toothbrush every three months.
krueangnaamun|เปิดเครื่องทำน้ำอุ่นยังไงครับ|bpòed krûeang-tam-nám-ùn yang-ngai khráb|How do I turn on the water heater?
krueangnaamun|หนาวมาก อยากได้เครื่องทำน้ำอุ่น|nǎao mâag, yàag dâai krûeang-tam-nám-ùn|I’m freezing. I want a water heater.
toh|กลิ่นนี้มาจากท่อหรือเปล่า|glìn née maa jàag tôh rǔe bplào|Is that smell coming from the drain?
toh|ท่อเก่ามาก ต้องเปลี่ยนใหม่|tôh gào mâag, dtông bplìan mài|The pipes are really old. They need replacing.
changbpaa|ช่างประปามากี่โมง|châang-bprà-bpaa maa gèe mohng|What time is the plumber coming?
changbpaa|ช่างประปาคนนี้เก่งมาก|châang-bprà-bpaa khon née gèng mâag|This plumber is really good.
dtan|ชักโครกตัน ใช้ไม่ได้|chág-krôhg dtan, chái mâi dâai|The toilet’s blocked. You can’t use it.
dtan|อย่าทิ้งผักลงอ่าง เดี๋ยวตัน|yàa tíng pàg long àang, dǐaw dtan|Don’t put vegetables down the sink, or it’ll get blocked.
yod|ทำไมแอร์น้ำหยดอีกแล้ว|tam-mai ae náam yòd ìig láew|Why is the air con dripping again?
yod|กาแฟหยดใส่เสื้อแล้ว|gaa-fae yòd sài sûea láew|You’ve dripped coffee on your shirt.
sia|ลิฟต์เสียอีกแล้วเหรอ|líb sǐa ìig láew rǒe|Is the lift broken again?
sia|แอร์เสีย ร้อนมากเลย|ae sǐa, róhn mâag loei|The air con’s broken. It’s so hot.
aabnaam|เดี๋ยวโทรกลับ อาบน้ำอยู่|dǐaw toh glàb, àab-náam yùu|I’ll call you back. I’m in the shower.
aabnaam|อาบน้ำหรือยัง จะไปแล้วนะ|àab-náam rǔe yang, jà bpai láew ná|Have you had a shower yet? We’re about to go.
dtuuyen|เก็บนมไว้ในตู้เย็นด้วยนะ|gèb nom wái nai dtûu-yen dûay ná|Put the milk in the fridge, please.
dtuuyen|ตู้เย็นไม่เย็น เสียหรือเปล่า|dtûu-yen mâi yen, sǐa rǔe bplào|The fridge isn’t cold. Is it broken?
maikrowef|จานนี้เข้าไมโครเวฟได้ไหม|jaan née kâo mai-kroh-wáyb dâai mái|Can this plate go in the microwave?
maikrowef|ที่ห้องมีแค่ไมโครเวฟ|têe hôhng mee kâe mai-kroh-wáyb|I’ve only got a microwave in my room.
mohhungkaaw|กดหม้อหุงข้าวหรือยัง|gòd môh-hǔng-kâaw rǔe yang|Have you switched the rice cooker on yet?
mohhungkaaw|ในหม้อหุงข้าวยังมีข้าวเหลือ|nai môh-hǔng-kâaw yang mee kâaw lǔea|There’s still some rice left in the rice cooker.
dtaogaed|เตาแก๊สจุดไม่ติด|dtao-gáed jùd mâi dtìd|The gas stove won’t light.
dtaogaed|ได้กลิ่นไหม เตาแก๊สรั่วหรือเปล่า|dâai glìn mái, dtao-gáed rûa rǔe bplào|Can you smell that? Is the gas stove leaking?
aanglaangjaan|ล้างมือที่อ่างล้างจานได้ไหม|láang mue têe àang-láang-jaan dâai mái|Can I wash my hands in the kitchen sink?
aanglaangjaan|จานเต็มอ่างล้างจานเลย|jaan dtem àang-láang-jaan loei|The sink’s full of plates.
gaanaam|เติมน้ำในกาน้ำหน่อย|dtoem náam nai gaa-náam nòi|Could you put some water in the kettle?
gaanaam|กาน้ำดังแล้ว ปิดไฟด้วย|gaa-náam dang láew, bpìd fai dûay|The kettle’s whistling. Turn the heat off, please.
fohngnaam|เอาฟองน้ำเช็ดโต๊ะหน่อย|ao fohng-náam chéd dtó nòi|Could you wipe the table with the sponge?
fohngnaam|ฟองน้ำอันนี้ใช้ล้างจานหรือเปล่า|fohng-náam an-née chái láang-jaan rǔe bplào|Is this sponge for washing the dishes?
naamyaa|ใช้น้ำยาล้างจานนิดเดียวก็พอ|chái nám-yaa-láang-jaan níd-diaw gôh poh|You only need a tiny bit of washing-up liquid.
naamyaa|น้ำยาล้างจานขวดนี้หอมดี|nám-yaa-láang-jaan kùad née hǒhm dee|This washing-up liquid smells nice.
han|หั่นแตงโมกินกันไหม|hàn dtaeng-moh gin gan mái|Shall we cut up a watermelon?
han|มีดไม่คม หั่นไม่เข้า|mêed mâi kom, hàn mâi kâo|The knife isn’t sharp. It won’t cut.
pad|เย็นนี้ผัดอะไรกินดี|yen née pàd à-rai gin dee|What shall we stir-fry this evening?
pad|อย่าผัดนานนะ ผักจะไม่อร่อย|yàa pàd naan ná, pàg jà mâi à-ròi|Don’t stir-fry it for long, or the vegetables won’t taste good.
`);
(MORE.gloss??=[]).push(`
lâeg|แลก|change (money); swap
lûean|เลื่อน|move to another time; put off
láang|ล้าง|wash; clean
tíng|ทิ้ง|throw away
jai-dee|ใจดี|kind
wan-aa-tíd|วันอาทิตย์|Sunday
sěe-daeng|สีแดง|red
tǎew-née|แถวนี้|around here
bpám|ปั๊ม|stamp (a document)
`);
// Two more sentences for each word in the home part of the word list, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
tohd|ปลาตัวนี้จะทอดหรือต้ม|bplaa dtua née jà tôhd rǔe dtôm|Shall we fry this fish or boil it?
tohd|อย่าทอดนาน เดี๋ยวไหม้|yàa tôhd naan, dǐaw mâi|Don’t fry it too long or it’ll burn.
chim|ขอชิมก่อนซื้อได้ไหม|kǒh chim gòhn súe dâai mái|Can I try some before I buy it?
chim|ชิมแล้ว ยังไม่ค่อยเค็ม|chim láew, yang mâi kôi kem|I’ve tasted it. It’s not very salty yet.
laangjaan|พี่ทำอาหาร เดี๋ยวผมล้างจานเอง|pêe tam aa-hǎan, dǐaw phǒm láang-jaan ayng|You cook and I’ll do the washing-up.
laangjaan|เบื่อล้างจานทุกวัน|bùea láang-jaan túg-wan|I’m fed up with washing up every day.
dtaeg|ใครทำแก้วแตก|krai tam gâew dtàeg|Who broke the glass?
dtaeg|จานไม่แตก โชคดีจัง|jaan mâi dtàeg, chôhg-dee jang|The plate didn’t break. That was lucky.
sohfaa|โซฟาตัวนี้นั่งสบายไหม|soh-faa dtua née nâng sà-baai mái|Is this sofa comfy?
sohfaa|เดี๋ยวผมนอนโซฟาเอง|dǐaw phǒm nohn soh-faa ayng|I’ll sleep on the sofa.
tiiwii|คืนนี้ทีวีมีอะไรดูบ้าง|kuen-née tee-wee mee à-rai duu bâang|What’s on TV tonight?
tiiwii|ช่วงนี้ไม่ค่อยได้ดูทีวี|chûang-née mâi kôi dâai duu tee-wee|I haven’t been watching much TV lately.
riimohd|ส่งรีโมทให้หน่อย|sòng ree-môhd hâi nòi|Could you pass me the remote?
riimohd|รีโมทเสียหรือแบตหมด|ree-môhd sǐa rǔe bàed mòd|Is the remote broken, or is the battery dead?
padlom|ห้องนี้มีแต่พัดลม ไม่มีแอร์|hôhng née mee dtàe pád-lom, mâi mee ae|This room only has a fan, no air con.
padlom|พัดลมตัวนี้เสียงดังมาก|pád-lom dtua née sǐang-dang mâag|This fan is really noisy.
prom|พรมนี้ซักยังไง|prom née ság yang-ngai|How do you wash this rug?
prom|อย่าใส่รองเท้าเดินบนพรม|yàa sài rohng-táao doen bon prom|Don’t walk on the rug with your shoes on.
lohdfai|หลอดไฟในห้องน้ำเสียอีกแล้ว|lòhd-fai nai hôhng-náam sǐa ìig láew|The bathroom bulb has gone again.
lohdfai|หลอดไฟแบบนี้มีขายไหมครับ|lòhd-fai bàeb-née mee kǎai mái khráb|Do you sell bulbs like this?
channangsue|ชั้นหนังสือเต็มแล้ว วางตรงไหนดี|chán-nǎng-sǔe dtem láew, waang dtrong nǎi dee|The bookshelf is full. Where should I put this?
channangsue|อยากได้ชั้นหนังสือใหม่|yàag dâai chán-nǎng-sǔe mài|I want a new bookshelf.
sawidfai|หาสวิตช์ไฟไม่เจอ มืดมาก|hǎa sà-wíd-fai mâi joe, mûed mâag|I can’t find the light switch. It’s so dark.
sawidfai|กดสวิตช์ไฟแล้วไฟไม่ติด|gòd sà-wíd-fai láew fai mâi dtìd|I pressed the switch but the light won’t come on.
bpoed|ร้านเปิดกี่โมง|ráan bpòed gèe mohng|What time does the shop open?
bpoed|ใครเปิดหน้าต่างไว้|krai bpòed nâa-dtàang wái|Who left the window open?
bpid|วันนี้ร้านปิดเหรอ|wan-née ráan bpìd rǒe|Is the shop closed today?
bpid|ลืมปิดหน้าต่างอีกแล้ว|luem bpìd nâa-dtàang ìig láew|I forgot to close the window again.
kaeg|แขกจะมากี่คน|kàeg jà maa gèe khon|How many guests are coming?
kaeg|แขกกลับหมดแล้ว เหนื่อยมาก|kàeg glàb mòd láew, nùeay mâag|The guests have all gone. I’m worn out.
kaad|กางเกงขาดตั้งแต่เมื่อไหร่|gaang-gayng kàad dtâng-dtàe mûea-rài|How long have these trousers been torn?
kaad|ถุงขาด ของตกหมดเลย|tǔng kàad, kǒhng dtòg mòd loei|The bag tore and everything fell out.
hag|อย่านั่งแรง เดี๋ยวหัก|yàa nâng raeng, dǐaw hàg|Don’t sit down hard or it’ll snap.
hag|กุญแจหัก เข้าห้องไม่ได้|gun-jae hàg, kâo hôhng mâi dâai|My key snapped and I can’t get into my room.
nanglen|นั่งเล่นตรงนี้ได้ไหมครับ|nâng-lên dtrong-née dâai mái khráb|Is it OK to sit here for a bit?
nanglen|วันเสาร์ไปนั่งเล่นร้านกาแฟกัน|wan-sǎo bpai nâng-lên ráan gaa-fae gan|Let’s hang out at a café on Saturday.
dtuusueapaa|หาในตู้เสื้อผ้าหรือยัง|hǎa nai dtûu-sûea-pâa rǔe yang|Have you looked in the wardrobe yet?
dtuusueapaa|เสื้อเยอะจนตู้เสื้อผ้าปิดไม่ได้|sûea yóe jon dtûu-sûea-pâa bpìd mâi dâai|I’ve got so many clothes the wardrobe won’t shut.
naaligaabplug|ไม่ได้ยินนาฬิกาปลุกเลย|mâi dâai-yin naa-lí-gaa-bplùg loei|I didn’t hear the alarm at all.
naaligaabplug|พรุ่งนี้ไม่ต้องตั้งนาฬิกาปลุก|prûng-née mâi dtông dtâng naa-lí-gaa-bplùg|No need to set an alarm tomorrow.
chudnohn|ชุดนอนนี้ใส่สบายมาก|chúd-nohn née sài sà-baai mâag|These pyjamas are really comfy.
chudnohn|ใส่ชุดนอนไปเซเว่นได้ไหม|sài chúd-nohn bpai say-wên dâai mái|Can I go to 7-Eleven in my pyjamas?
maikwaen|ขอไม้แขวนเสื้ออีกห้าอันครับ|kǒh mái-kwǎen-sûea ìig hâa an khráb|Could I have five more hangers?
maikwaen|ใช้ไม้แขวนเสื้อตากผ้าก็ได้|chái mái-kwǎen-sûea dtàag pâa gôh dâai|You can just use hangers to dry the clothes.
linchag|ลิ้นชักนี้เปิดยากจัง|lín-chág née bpòed yâag jang|This drawer is so hard to open.
linchag|อย่าลืมปิดลิ้นชักด้วย|yàa luem bpìd lín-chág dûay|Don’t forget to shut the drawer.
saaichaad|สายชาร์จผมหายไปไหน|sǎai-cháad phǒm hǎai bpai nǎi|Where’s my charger gone?
saaichaad|มีสายชาร์จยาวกว่านี้ไหม|mee sǎai-cháad yaao gwàa née mái|Do you have a longer charger cable than this?
tiibpidtaa|ลืมเอาที่ปิดตามา|luem ao têe-bpìd-dtaa maa|I forgot to bring my eye mask.
tiibpidtaa|ถ้าห้องไม่มืด ใช้ที่ปิดตาสิ|tâa hôhng mâi mûed, chái têe-bpìd-dtaa sì|If the room isn’t dark, use an eye mask.
yaadom|ยาดมกลิ่นนี้แรงไปไหม|yaa-dom glìn née raeng bpai mái|Does this inhaler smell too strong?
yaadom|ป้ามียาดมในกระเป๋าตลอด|bpâa mee yaa-dom nai grà-bpǎo dtà-lòhd|My aunt always has an inhaler in her bag.
bpenkai|เป็นไข้ก็พักผ่อนเถอะ|bpen-kâi gôh pág-pòhn tòe|If you’ve got a fever, just rest.
bpenkai|ลูกเป็นไข้ ไปทำงานไม่ได้|lûug bpen-kâi, bpai tam-ngaan mâi dâai|My kid has a fever, so I can’t go to work.
naammuuglai|น้ำมูกไหล มีทิชชู่ไหม|nám-mûug-lǎi, mee tíd-chûu mái|My nose is running. Have you got a tissue?
naammuuglai|น้ำมูกไหลแต่ไม่มีไข้|nám-mûug-lǎi dtàe mâi mee kâi|I’ve got a runny nose but no fever.
jebkoh|มียาแก้เจ็บคอไหมครับ|mee yaa gâe jèb-koh mái khráb|Do you have anything for a sore throat?
jebkoh|เจ็บคอตั้งแต่เมื่อไหร่|jèb-koh dtâng-dtàe mûea-rài|How long have you had a sore throat?
dtuen|ตื่นได้แล้ว แปดโมงแล้ว|dtùen dâai láew, bpàed mohng láew|Time to wake up. It’s eight already.
dtuen|ผมตื่นก่อนนาฬิกาปลุกทุกวัน|phǒm dtùen gòhn naa-lí-gaa-bplùg túg-wan|I wake up before the alarm every day.
nohnmailab|กินกาแฟตอนเย็นแล้วนอนไม่หลับ|gin gaa-fae dtohn-yen láew nohn-mâi-làb|If I have coffee in the evening, I can’t sleep.
nohnmailab|ทำไมนอนไม่หลับ มีเรื่องอะไรเหรอ|tam-mai nohn-mâi-làb, mee rûeang à-rai rǒe|Why can’t you sleep? Is something up?
faan|ฝันดีนะ|fǎn dee ná|Sweet dreams.
faan|ฝันเห็นงูอีกแล้ว|fǎn hěn nguu ìig láew|I dreamt about a snake again.
krueangsagpaa|เครื่องซักผ้าเสีย ต้องเรียกช่าง|krûeang-ság-pâa sǐa, dtông rîag châang|The washing machine is broken. We need to get someone to fix it.
krueangsagpaa|ใครใช้เครื่องซักผ้าอยู่|krai chái krûeang-ság-pâa yùu|Who’s using the washing machine?
raaodtaagpaa|ฝนตกแล้ว ยกราวตากผ้าเข้ามา|fǒn dtòg láew, yóg raao-dtàag-pâa kâo maa|It’s raining. Bring the clothes rail in.
raaodtaagpaa|วางราวตากผ้าที่ระเบียงดีไหม|waang raao-dtàag-pâa têe rá-biang dee mái|Shall we put the clothes rail on the balcony?
maineeb|ลมแรง ใช้ไม้หนีบด้วย|lom raeng, chái mái-nèeb dûay|It’s windy, so use pegs.
maineeb|ไม้หนีบหักไปหลายตัวแล้ว|mái-nèeb hàg bpai lǎai dtua láew|Quite a few of the pegs have snapped.
pongsagfohg|ใส่ผงซักฟอกนิดเดียวพอ|sài pǒng-ság-fôhg níd-diaw poh|You only need a little washing powder.
pongsagfohg|ผงซักฟอกถุงนี้เท่าไหร่ครับ|pǒng-ság-fôhg tǔng née tâo-rài khráb|How much is this bag of washing powder?
bprabpaanum|ไม่ต้องใส่น้ำยาปรับผ้านุ่มนะ|mâi dtông sài nám-yaa-bpràb-pâa-nûm ná|You don’t need to put softener in.
bprabpaanum|ผมแพ้น้ำยาปรับผ้านุ่มครับ|phǒm páe nám-yaa-bpràb-pâa-nûm khráb|I’m allergic to fabric softener.
dtaoriid|ที่นี่มีเตารีดให้ยืมไหมครับ|têe-nêe mee dtao-rêed hâi yuem mái khráb|Do you have an iron I could borrow?
dtaoriid|ลืมปิดเตารีด ต้องกลับบ้าน|luem bpìd dtao-rêed, dtông glàb bâan|I left the iron on. I have to go home.
tiirohngriid|ที่รองรีดเก็บไว้ที่ไหน|têe-rohng-rêed gèb wái têe-nǎi|Where do you keep the ironing board?
tiirohngriid|ไม่มีที่รองรีด รีดบนเตียงแทน|mâi mee têe-rohng-rêed, rêed bon dtiang taen|There’s no ironing board, so I iron on the bed.
maigwaad|แก้วแตก เอาไม้กวาดมาหน่อย|gâew dtàeg, ao mái-gwàad maa nòi|A glass broke. Could you bring the broom?
maigwaad|ไม้กวาดเก่าแล้ว ซื้อใหม่เถอะ|mái-gwàad gào láew, súe mài tòe|This broom is old. Let’s get a new one.
maituupuen|พื้นเปียก ไม้ถูพื้นอยู่ไหน|púen bpìag, mái-tǔu-púen yùu nǎi|The floor’s wet. Where’s the mop?
maituupuen|ไม้ถูพื้นอันนี้ใช้ดีกว่า|mái-tǔu-púen an-née chái dee gwàa|This mop works better.
tungtaao|เข้าบ้านต้องถอดถุงเท้าไหม|kâo bâan dtông tòhd tǔng-táao mái|Do I have to take my socks off to come in?
tungtaao|เท้าเย็น ขอใส่ถุงเท้าก่อน|táao yen, kǒh sài tǔng-táao gòhn|My feet are cold. Let me put some socks on.
sagpaa|ฝนตกแบบนี้ อย่าเพิ่งซักผ้า|fǒn dtòg bàeb-née, yàa pôeng ság-pâa|Don’t do the laundry yet, not in this rain.
sagpaa|ซักผ้าเสร็จแล้ว ตากให้ด้วยนะ|ság-pâa sèd láew, dtàag hâi dûay ná|The washing’s done. Could you hang it out?
riid|รีดกางเกงให้หน่อยได้ไหม|rêed gaang-gayng hâi nòi dâai mái|Could you iron these trousers for me?
riid|รอก่อน กำลังรีดเสื้ออยู่|roh gòhn, gam-lang rêed sûea yùu|Hang on, I’m ironing my shirt.
pab|ช่วยพับผ้าห่มหน่อย|chûay páb pâa-hòm nòi|Could you fold the blanket, please?
pab|เสื้อแบบนี้พับยังไง|sûea bàeb-née páb yang-ngai|How do you fold a shirt like this?
bpuean|มือเปื้อน ขอล้างก่อน|mue bpûean, kǒh láang gòhn|My hands are dirty. Let me wash them first.
bpuean|อย่าใส่สีขาว เดี๋ยวเปื้อน|yàa sài sěe-kǎaw, dǐaw bpûean|Don’t wear white, it’ll get dirty.
chanrohngtaao|ชั้นวางรองเท้าอยู่นอกห้องนะ|chán-waang-rohng-táao yùu nôhg hôhng ná|The shoe rack is outside the room.
chanrohngtaao|ต้องซื้อชั้นวางรองเท้าอันใหญ่กว่านี้|dtông súe chán-waang-rohng-táao an yài gwàa née|We need to buy a bigger shoe rack than this.
rohngtaaodtae|ใส่รองเท้าแตะเข้าวัดได้ไหม|sài rohng-táao-dtàe kâo wád dâai mái|Can I wear flip-flops to the temple?
rohngtaaodtae|รองเท้าแตะขาด เดินไม่ได้เลย|rohng-táao-dtàe kàad, doen mâi dâai loei|My flip-flop broke and I can’t walk.
rom|ใครเอาร่มผมไป|krai ao rôm phǒm bpai|Who took my umbrella?
rom|ลืมร่มไว้บนรถไฟฟ้า|luem rôm wái bon ród-fai-fáa|I left my umbrella on the Skytrain.
gring|ได้ยินเสียงกริ่งไหม|dâai-yin sǐang grìng mái|Did you hear the doorbell?
gring|กริ่งเสีย ถึงแล้วโทรมานะ|grìng sǐa, tǔeng láew toh maa ná|The bell’s broken, so call me when you get here.
dtaamaew|ประตูห้องผมไม่มีตาแมว|bprà-dtuu hôhng phǒm mâi mee dtaa-maew|My door doesn’t have a peephole.
dtaamaew|มองผ่านตาแมวแล้วไม่เห็นใคร|mohng pàan dtaa-maew láew mâi hěn krai|I looked through the peephole but didn’t see anyone.
laeghohng|จำเลขห้องไม่ได้ครับ|jam lâyg-hôhng mâi dâai khráb|I can’t remember the room number.
laeghohng|เขียนเลขห้องไว้บนกล่องด้วย|kǐan lâyg-hôhng wái bon glòhng dûay|Write the room number on the box too.
sueagunfon|เซเว่นมีเสื้อกันฝนขายไหม|say-wên mee sûea-gan-fǒn kǎai mái|Do they sell raincoats at 7-Eleven?
sueagunfon|เสื้อกันฝนขาด เปียกหมดเลย|sûea-gan-fǒn kàad, bpìag mòd loei|My raincoat’s torn and I’m soaked.
tangdabploeng|ใช้ถังดับเพลิงเป็นไหม|chái tǎng-dàb-ploeng bpen mái|Do you know how to use a fire extinguisher?
tangdabploeng|ทุกชั้นต้องมีถังดับเพลิง|túg chán dtông mee tǎng-dàb-ploeng|Every floor has to have a fire extinguisher.
glohngwongjohn|ขอดูกล้องวงจรปิดได้ไหมครับ|kǒh duu glôhng-wong-john-bpìd dâai mái khráb|Could I see the security camera footage?
glohngwongjohn|กล้องวงจรปิดตัวนี้เสียมานานแล้ว|glôhng-wong-john-bpìd dtua née sǐa maa naan láew|This security camera has been broken for ages.
bandainiifai|บันไดหนีไฟไปทางไหนครับ|ban-dai-něe-fai bpai taang nǎi khráb|Which way are the fire stairs?
bandainiifai|อย่าวางของไว้ตรงบันไดหนีไฟ|yàa waang kǒhng wái dtrong ban-dai-něe-fai|Don’t leave things on the fire stairs.
chan|ร้านอาหารอยู่ชั้นไหนครับ|ráan aa-hǎan yùu chán nǎi khráb|Which floor is the restaurant on?
chan|กดลิฟต์ผิดชั้น|gòd líb pìd chán|I pressed the wrong floor in the lift.
dtueg|ตึกนี้มีกี่ชั้น|dtùeg née mee gèe chán|How many floors does this building have?
dtueg|เจอกันหน้าตึกนะ|joe gan nâa dtùeg ná|See you in front of the building.
haamaijoe|หาไม่เจอเลย ช่วยหาหน่อย|hǎa-mâi-joe loei, chûay hǎa nòi|I can’t find it anywhere. Could you help me look?
haamaijoe|ถ้าหาไม่เจอ โทรมานะ|tâa hǎa-mâi-joe, toh maa ná|If you can’t find it, give me a call.
faag|ขอฝากกระเป๋าไว้ที่นี่ได้ไหมครับ|kǒh fàag grà-bpǎo wái têe-nêe dâai mái khráb|Could I leave my bag here?
faag|ฝากกุญแจไว้กับป้าแล้ว|fàag gun-jae wái gàb bpâa láew|I’ve left the key with Auntie.
`);
(MORE.gloss??=[]).push(`
pâa|ผ้า|cloth; clothes
láang|ล้าง|wash
pàan|ผ่าน|through; past
`);
// Two more sentences for each road-trip word, so a review shows the word in new company. Row: word|Thai|romanised|English.
(MORE.ex??=[]).push(`
rodtuu|ไปรถตู้เร็วกว่ารถบัส|bpai ród-dtûu reo gwàa ród-bàd|It’s quicker by van than by bus.
rodtuu|รถตู้คันนี้ไปไหนครับ|ród-dtûu kan née bpai nǎi khráb|Where does this van go?
rodtua|รถทัวร์ถึงตอนเช้า|ród-tua tǔeng dtohn cháo|The coach arrives in the morning.
rodtua|ผมหลับบนรถทัวร์ตลอดทาง|phǒm làb bon ród-tua dtà-lòhd taang|I slept on the coach the whole way.
dtaaraangwelaa|ตารางเวลาเปลี่ยนแล้วครับ|dtaa-raang-way-laa bplìan láew khráb|The timetable has changed.
dtaaraangwelaa|ถ่ายรูปตารางเวลาไว้ก็ดี|tàai rûub dtaa-raang-way-laa wái gôh dee|It’s a good idea to take a photo of the timetable.
chohngkaaidtua|ช่องขายตั๋วปิดแล้ว|chôhng-kǎai-dtǔa bpìd láew|The ticket window has closed.
chohngkaaidtua|เจอกันหน้าช่องขายตั๋วนะ|joe gan nâa chôhng-kǎai-dtǔa ná|Meet me in front of the ticket window.
maanang|ม้านั่งตัวนี้เปียก|máa-nâng dtua née bpìag|This bench is wet.
maanang|มีแมวนอนอยู่บนม้านั่ง|mee maew nohn yùu bon máa-nâng|There’s a cat asleep on the bench.
grabpaobpee|กระเป๋าเป้ใบนี้หนักมาก|grà-bpǎo-bpây bai née nàg mâag|This backpack is very heavy.
grabpaobpee|น้ำอยู่ในกระเป๋าเป้|náam yùu nai grà-bpǎo-bpây|The water is in the backpack.
kohngfaag|แม่ชอบของฝากมาก|mâe chôhb kǒhng-fàag mâag|Mum loved the things I brought back.
kohngfaag|ไม่ต้องซื้อของฝากหรอก|mâi dtông súe kǒhng-fàag ròhg|You don’t have to bring anything back.
rohb|รอบสุดท้ายกี่โมงครับ|rôhb sùd-táai gèe mohng khráb|What time is the last one?
rohb|เราไปรอบเช้าดีกว่า|rao bpai rôhb cháo dee gwàa|We’d better take the morning one.
dtem|ที่จอดรถเต็มแล้ว|têe-jòhd-ród dtem láew|The car park is full.
dtem|กระเป๋าเต็มแล้ว ใส่ไม่ได้|grà-bpǎo dtem láew, sài mâi dâai|The bag is full. It won’t go in.
tiinang|ที่นั่งนี้ว่างไหมครับ|têe-nâng née wâang mái khráb|Is this seat free?
tiinang|ขอที่นั่งข้างหน้าครับ|kǒh têe-nâng kâang-nâa khráb|Could I have a seat at the front?
dtokrod|เมื่อวานผมตกรถ|mûea-waan phǒm dtòg-ród|I missed the bus yesterday.
dtokrod|ตื่นสายเลยตกรถ|dtùen sǎai loei dtòg-ród|I got up late, so I missed the bus.
dtohrod|ลงที่นี่แล้วต่อรถบัส|long têe-nêe láew dtòh-ród bàd|Get off here and change to a bus.
dtohrod|ผมไม่ชอบต่อรถ|phǒm mâi chôhb dtòh-ród|I don’t like having to change.
maorod|ใครเมารถนั่งข้างหน้าได้|krai mao-ród nâng kâang-nâa dâai|Anyone who gets carsick can sit in front.
maorod|กินยาแล้วไม่เมารถ|gin yaa láew mâi mao-ród|I took a pill, so I don’t feel carsick.
bpamnaamman|ข้างหน้ามีปั๊มน้ำมันไหม|kâang-nâa mee bpám-nám-man mái|Is there a petrol station up ahead?
bpamnaamman|ห้องน้ำที่ปั๊มน้ำมันสะอาดดี|hôhng-náam têe bpám-nám-man sà-àad dee|The toilets at the petrol station are nice and clean.
yaangalai|ยางอะไหล่อยู่ท้ายรถ|yaang-à-lài yùu táai ród|The spare tyre is in the back of the car.
yaangalai|รถคันนี้ไม่มียางอะไหล่|ród kan née mâi mee yaang-à-lài|This car has no spare tyre.
maeraeng|ใช้แม่แรงเป็นไหม|chái mâe-raeng bpen mái|Do you know how to use a jack?
maeraeng|แม่แรงอยู่ใต้ที่นั่ง|mâe-raeng yùu dtâi têe-nâng|The jack is under the seat.
krueangyon|เสียงเครื่องยนต์ดังมาก|sǐang krûeang-yon dang mâag|The engine is very loud.
krueangyon|ดับเครื่องยนต์ก่อนนะ|dàb krûeang-yon gòhn ná|Switch the engine off first.
bpaai|ป้ายนี้เขียนว่าอะไร|bpâai née kǐan wâa à-rai|What does this sign say?
bpaai|ผมอ่านป้ายไม่ออก|phǒm àan bpâai mâi òhg|I can’t read the sign.
taangyaeg|เลี้ยวขวาที่ทางแยก|líaw kwǎa têe taang-yâeg|Turn right at the junction.
taangyaeg|ทางแยกนี้รถเยอะ|taang-yâeg née ród yóe|There’s a lot of traffic at this junction.
saalaa|ฝนตก เข้าไปในศาลาก่อน|fǒn dtòg, kâo bpai nai sǎa-laa gòhn|It’s raining. Let’s get under the shelter first.
saalaa|มีคนรอรถอยู่ในศาลา|mee khon roh ród yùu nai sǎa-laa|There are people waiting for a bus in the shelter.
rodsia|มาช้าเพราะรถเสีย|maa cháa próh ród-sǐa|I’m late because my car broke down.
rodsia|รถเสียแบบนี้โทรหาช่างดีกว่า|ród-sǐa bàeb née toh hǎa châang dee gwàa|If it’s broken down like this, better ring a mechanic.
laag|ช่วยกันลากโต๊ะไปตรงนั้น|chûay gan lâag dtó bpai dtrong-nán|Help me drag the table over there.
laag|กระเป๋าใบใหญ่ต้องลาก|grà-bpǎo bai yài dtông lâag|A big bag has to be dragged.
longtaang|เราหลงทางหรือเปล่า|rao lǒng-taang rǔe bplào|Are we lost?
longtaang|มีแผนที่แล้วยังหลงทางอีก|mee pǎen-têe láew yang lǒng-taang ìig|You had a map and you still got lost.
dtrongbpai|ตรงไปแล้วเลี้ยวซ้าย|dtrong-bpai láew líaw sáai|Go straight on, then turn left.
dtrongbpai|ตรงไปเรื่อยๆ ครับ|dtrong-bpai rûeay-rûeay khráb|Just keep going straight.
dtrongkaam|บ้านเขาอยู่ตรงข้ามวัด|bâan káo yùu dtrong-kâam wád|Their house is opposite the temple.
dtrongkaam|ร้านตรงข้ามถูกกว่า|ráan dtrong-kâam tùug gwàa|The shop opposite is cheaper.
sanyaan|สัญญาณไม่ค่อยดีเลย|sǎn-yaan mâi kôi dee loei|The signal isn’t very good.
sanyaan|ขึ้นไปบนดอยแล้วไม่มีสัญญาณ|kûen bpai bon doi láew mâi mee sǎn-yaan|Once you’re up the mountain there’s no signal.
bple|เด็กหลับในเปล|dèg làb nai bplay|The child is asleep in the hammock.
bple|ผูกเปลไว้กับต้นไม้|pùug bplay wái gàb dtôn-mái|Tie the hammock to the tree.
mung|มุ้งหลังนี้ขาดแล้ว|múng lǎng née kàad láew|This mosquito net is torn.
mung|ยุงเข้ามาในมุ้ง|yung kâo maa nai múng|A mosquito has got inside the net.
pukao|ภูเขาลูกนี้สูงมาก|puu-kǎo lûug née sǔung mâag|This mountain is very high.
pukao|ชอบทะเลหรือภูเขา|chôhb tá-lay rǔe puu-kǎo|Do you prefer the sea or the mountains?
rabiang|ตากผ้าไว้ที่ระเบียง|dtàag pâa wái têe rá-biang|Hang the washing on the balcony.
rabiang|ห้องนี้มีระเบียงไหมครับ|hôhng née mee rá-biang mái khráb|Does this room have a balcony?
faichaai|ไฟฉายถ่านหมด|fai-chǎai tàan mòd|The torch’s batteries are flat.
faichaai|ไฟดับ หาไฟฉายหน่อย|fai dàb, hǎa fai-chǎai nòi|The power’s gone. Find a torch.
gohngfai|ดับกองไฟก่อนนอน|dàb gohng-fai gòhn nohn|Put out the campfire before you go to bed.
gohngfai|ร้องเพลงกันข้างกองไฟ|róhng-playng gan kâang gohng-fai|We sang together by the campfire.
dtonson|นอนใต้ต้นสนเย็นดี|nohn dtâi dtôn-sǒn yen dee|It’s nice and cool lying under a pine tree.
dtonson|ต้นสนต้นนี้สูงกว่าบ้าน|dtôn-sǒn dtôn née sǔung gwàa bâan|This pine tree is taller than the house.
naao|หนาวไหม เอาผ้าห่มอีกไหม|nǎao mái, ao pâa-hòm ìig mái|Are you cold? Do you want another blanket?
naao|กรุงเทพฯ ไม่ค่อยหนาว|grung-tâyb mâi kôi nǎao|Bangkok is rarely cold.
sueagannao|ใส่เสื้อกันหนาวด้วยนะ|sài sûea-gan-nǎao dûay ná|Put a jumper on too.
sueagannao|เสื้อกันหนาวตัวนี้เท่าไหร่|sûea-gan-nǎao dtua née tâo-rài|How much is this jumper?
chekin|เราเช็คอินแล้วครับ|rao chég-in láew khráb|We’ve checked in.
chekin|เช็คอินก่อน แล้วไปกินข้าว|chég-in gòhn, láew bpai gin kâaw|Let’s check in first, then go and eat.
wiw|ขอห้องวิวภูเขาครับ|kǒh hôhng wiw puu-kǎo khráb|A room with a mountain view, please.
wiw|วิวจากข้างบนสวยกว่า|wiw jàag kâang-bon sǔay gwàa|The view is better from up there.
duudaao|ในเมืองดูดาวไม่ได้|nai mueang duu-daao mâi dâai|You can’t see the stars in the city.
duudaao|เขาชอบดูดาวกับลูก|káo chôhb duu-daao gàb lûug|They like looking at the stars with their children.
laorueang|ยายเล่าเรื่องสนุกมาก|yaai lâo-rûeang sà-nùg mâag|Grandma tells wonderful stories.
laorueang|ใครจะเล่าเรื่องก่อน|krai jà lâo-rûeang gòhn|Who’s going to tell a story first?
malaengtohd|ลองแมลงทอดหรือยัง|lohng má-laeng-tôhd rǔe yang|Have you tried fried insects yet?
malaengtohd|แมลงทอดถุงนี้กรอบมาก|má-laeng-tôhd tǔng née gròhb mâag|This bag of fried insects is really crispy.
`);
(MORE.gloss??=[]).push(`
ród-bàd|รถบัส|bus
bàd|บัส|bus
dtâi|ใต้|under
dtrong-nán|ตรงนั้น|over there; that spot
pùug|ผูก|tie
dtôn-mái|ต้นไม้|tree
tàan|ถ่าน|battery; charcoal
gròhb|กรอบ|crispy
`);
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
// CONTENT ONLY. "Small words": the same sentence with and without a small word, or with a different one.
// Word: Thai, romanised, what it does.
MORE.smallWords=[
 ['นะ','ná','Softens. It’s like adding “okay?” or “you know”.'],['หน่อย','nòi','Makes a request smaller: “just a little favour”.'],['สิ','sì','Pushes a little: “go on” or “of course”.'],
 ['ก็','gôh','Links to what was just said: “too”, or “well, all right”.'],['เลย','loei','Makes it stronger, or means “go right ahead”.'],['ด้วย','dûay','Adds on: “as well” or “me too”.'],
 ['จัง','jang','Lets your feeling out: “so…”.'],['เหรอ','rǒe','I’m surprised, or checking: “oh, really?”.'],['มั้ง','máng','I’m guessing: “probably”.'],
 ['แหละ','làe','That exact one: “that’s it”.'],['หรอก','ròhg','Goes with “not”. Gently puts someone right: “it isn’t, really”.'],['ล่ะ','lâ','Turns to something else: “and what about…?”.']
].map(([th,rom,en])=>({th,rom,en}));
// Item: id; w (the small word it teaches); t (food, go, home, work, friends); place (optional); s (the situation); b (the bare meaning); by:'them' when somebody else is speaking;
//   v: the versions [Thai, romanised, how it comes across]. The first is the best one for the situation; the game mixes them up.
MORE.small=[
{id:'drive',w:'ná',t:'go',s:'Your friend is driving home in heavy rain. You want to sound caring.',b:'Drive carefully.',v:[
 ['ขับดีๆ นะ','kàb dee-dee ná','Soft and caring. This is what you say to people you like.'],['ขับดีๆ','kàb dee-dee','Short, like an instruction.'],['ขับดีๆ สิ','kàb dee-dee sì','Pushes, as if you’re cross about how they drive.']]},
{id:'tomorrow',w:'ná',t:'friends',s:'You’re saying goodbye to a friend. You want a warm “see you tomorrow, okay?”',b:'See you tomorrow.',v:[
 ['เจอกันพรุ่งนี้นะ','joe gan prûng-née ná','Warm, and it checks you’ve both got the plan.'],['เจอกันพรุ่งนี้','joe gan prûng-née','A plain statement of the plan. Fine, just less warm.'],['เจอกันพรุ่งนี้มั้ง','joe gan prûng-née máng','I’m guessing. It sounds as if you might not turn up.']]},
{id:'waitshoes',w:'ná',t:'home',place:'hdoor',s:'Someone is at your door, and you can’t find your shoes. You ask them nicely to wait.',b:'Wait a moment.',v:[
 ['รอก่อนนะครับ','roh gòhn ná khráb','Soft. You’re asking for their patience.'],['รอก่อนครับ','roh gòhn khráb','Polite but brisk, like a clerk at a counter.'],['รอก่อนสิครับ','roh gòhn sì khráb','Pushes back, as if they’re rushing you.']]},
{id:'sent',w:'ná',t:'work',s:'You’ve just sent a colleague a file. She hasn’t asked, but you want to let her know in a friendly way.',b:'I’ve sent it.',v:[
 ['ส่งแล้วนะครับ','sòng láew ná khráb','A friendly heads-up: “just so you know”.'],['ส่งแล้วครับ','sòng láew khráb','A plain answer, best when someone has asked you.'],['ส่งแล้วเหรอครับ','sòng láew rǒe khráb?','Asks her whether she has sent it.']]},
{id:'stall',w:'ná',t:'food',s:'A friend is looking doubtfully at a street stall. You’ve eaten there and want to talk her round.',b:'It’s delicious.',v:[
 ['อร่อยนะ','à-ròi ná','“It’s good, you know.” Shares what you know, gently.'],['อร่อยจัง','à-ròi jang','A burst of feeling, for when you’re tasting it right now.'],['อร่อยเหรอ','à-ròi rǒe?','Asks whether it’s good, and sounds doubtful.']]},
{id:'traffic',w:'ná',t:'go',place:'taxi',by:'them',s:'You lean in at a taxi window. The driver wants to warn you about the roads in a friendly way.',b:'There’s a traffic jam.',v:[
 ['รถติดนะครับ','ród-dtìd ná khráb','A friendly warning, so you can decide.'],['รถติดจัง','ród-dtìd jang','A sigh about the traffic you’re both sitting in.'],['รถติดมั้งครับ','ród-dtìd máng khráb','Only a guess. He hasn’t seen it.']]},

{id:'chilli',w:'nòi',t:'food',place:'food',s:'The waiter is rushed off his feet. You want your request to sound as small as possible.',b:'Can I have some chilli?',v:[
 ['ขอพริกหน่อยครับ','kǒh príg nòi khráb','“Just a little favour.” Softens the asking.'],['ขอพริกครับ','kǒh príg khráb','Polite and direct. Fine, but a bit less gentle.'],['ขอพริกเลยครับ','kǒh príg loei khráb','Sounds as if you want it this minute.']]},
{id:'door',w:'nòi',t:'home',place:'condo',s:'Your arms are full of shopping. Someone is standing by the door.',b:'Open the door.',v:[
 ['เปิดประตูหน่อยครับ','bpòed bprà-dtuu nòi khráb','Turns an order into a small favour.'],['เปิดประตูครับ','bpòed bprà-dtuu khráb','Still an order, even with a polite ending.'],['เปิดประตูสิครับ','bpòed bprà-dtuu sì khráb','Impatient: “well, open it then”.']]},
{id:'gently',w:'nòi',t:'friends',place:'massage',s:'The massage hurts, but you don’t want to offend her.',b:'Gently.',v:[
 ['เบาๆ หน่อยครับ','bao-bao nòi khráb','“A bit more gently, please.” A small, polite request.'],['เบาๆ ครับ','bao-bao khráb','Clear but blunt.'],['เบาๆ สิครับ','bao-bao sì khráb','Sounds annoyed, as if you’ve already told her.']]},
{id:'noise',w:'nòi',t:'home',s:'It’s eleven at night and your neighbour’s music is loud. You want to stay on good terms.',b:'Turn the sound down.',v:[
 ['เบาเสียงหน่อยครับ','bao sǐang nòi khráb','Softens it into a request between neighbours.'],['เบาเสียงครับ','bao sǐang khráb','An order with good manners.'],['เบาเสียงสิครับ','bao sǐang sì khráb','You’ve lost patience.']]},

{id:'comein',w:'sì',t:'home',place:'hliving',s:'A shy friend is hovering at your open door. You want to wave her in warmly.',b:'Come in.',v:[
 ['เข้ามาสิ','kâo maa sì','“Come on in.” A warm little push.'],['เข้ามา','kâo maa','A bare order, like a head teacher’s office.'],['เข้ามาหน่อย','kâo maa nòi','“Come here a minute.” Sounds as if you need her for something.']]},
{id:'trysome',w:'sì',t:'food',place:'hkitchen',s:'You’ve cooked. Your friend is staring at the plate, and you’re sure he’ll love it.',b:'Taste it.',v:[
 ['ลองชิมดูสิ','lohng chim duu sì','“Go on, try it.” Cheerful and encouraging.'],['ลองชิมดู','lohng chim duu','“Have a taste.” Plain, with no push.'],['ลองชิมดูก็ได้','lohng chim duu gôh dâai','“You can try it if you like.” Doesn’t sound proud of the food.']]},
{id:'borrow',w:'sì',t:'friends',s:'A friend asks to borrow your umbrella. You’re happy to lend it.',b:'You can.',v:[
 ['ได้สิ','dâai sì','“Of course you can.” Generous, no second thoughts.'],['ได้','dâai','“Yes.” A plain answer that gives no feeling away.'],['ก็ได้','gôh dâai','“Oh, all right.” Sounds a bit unwilling.']]},
{id:'true',w:'sì',t:'friends',s:'You say you ran ten kilometres. Your friend laughs, and you insist it really happened.',b:'It’s true.',v:[
 ['จริงสิ','jing sì','“Of course it’s true.” Pushes back at the doubt.'],['จริงเหรอ','jing rǒe?','“Really?” This is what your friend would say.'],['จริงมั้ง','jing máng','“Probably true.” Not much help to your story.']]},

{id:'noodles',w:'gôh',t:'food',s:'You fancied rice, but your friend wants noodles. You’ll give in, but not very happily.',b:'Okay.',v:[
 ['ก็ได้','gôh dâai','“All right then.” You’re giving way, not jumping for joy.'],['ได้สิ','dâai sì','“Of course.” As if noodles were a favour you’re glad to do.'],['ได้เลย','dâai loei','“Go right ahead.” Gives permission with energy.']]},
{id:'newjob',w:'gôh',t:'work',s:'Someone asks about your new job. It’s all right, nothing special.',b:'It’s good.',v:[
 ['ก็ดี','gôh dee','“It’s all right.” Quiet, a bit undecided.'],['ดี','dee','“Good.” Plain and positive.'],['ดีมากเลย','dee mâag loei','“Really good.” Full of enthusiasm.']]},
{id:'metoo',w:'gôh',t:'work',s:'A colleague says she likes durian. So do you.',b:'I like it.',v:[
 ['ผมก็ชอบครับ','phǒm gôh chôhb khráb','“I like it too.” Joins your answer to hers.'],['ผมชอบครับ','phǒm chôhb khráb','“I like it.” As if she hadn’t spoken.']]},
{id:'corner',w:'gôh',t:'go',place:'taxi',s:'Your driver offers to go all the way round to your gate. You don’t mind walking the last bit.',b:'Stop here.',v:[
 ['จอดตรงนี้ก็ได้ครับ','jòhd dtrong-née gôh dâai khráb','“Here is fine too.” Easy-going.'],['จอดตรงนี้เลยครับ','jòhd dtrong-née loei khráb','“Right here, please.” Decided: this is the spot you want.'],['จอดตรงนี้ครับ','jòhd dtrong-née khráb','“Stop here, please.” Clear, with no hint that you’re being easy-going.']]},

{id:'notspicy',w:'loei',t:'food',place:'kitchen',s:'The cook asks whether it’s too hot for you. You can’t taste any chilli at all.',b:'It isn’t spicy.',v:[
 ['ไม่เผ็ดเลยครับ','mâi pèd loei khráb','“Not spicy at all.” As strong as it gets.'],['ไม่เผ็ดครับ','mâi pèd khráb','“It isn’t spicy.” A plain answer.'],['ไม่เผ็ดมั้งครับ','mâi pèd máng khráb','“Probably not spicy.” As if you hadn’t tried it.']]},
{id:'seat',w:'loei',t:'food',place:'cafe',s:'Someone points at the empty chair at your table and asks to sit. It’s free, and you’re glad to share.',b:'You can sit.',v:[
 ['นั่งได้เลยครับ','nâng dâai loei khráb','“Go right ahead.” Open and friendly.'],['นั่งก็ได้ครับ','nâng gôh dâai khráb','“You can if you want.” Not very welcoming.'],['นั่งได้มั้งครับ','nâng dâai máng khráb','“You probably can.” As if it weren’t up to you.']]},
{id:'start',w:'loei',t:'work',s:'Everyone is in the meeting room. A colleague asks whether she can begin, and you’re all ready.',b:'Start.',v:[
 ['เริ่มเลยครับ','rôem loei khráb','“Go ahead.” Gives her the green light.'],['เริ่มก็ได้ครับ','rôem gôh dâai khráb','“You can start, I suppose.” Lukewarm.'],['เริ่มสิครับ','rôem sì khráb','“Well, start then.” Can sound impatient.']]},

{id:'water',w:'dûay',t:'food',place:'food',s:'You’ve ordered your rice. As the waiter turns to go, you want to add a water.',b:'Can I have a water?',v:[
 ['ขอน้ำเปล่าด้วยครับ','kǒh nám-bplào dûay khráb','“A water as well, please.” Adds it to your order.'],['ขอน้ำเปล่าครับ','kǒh nám-bplào khráb','“A water, please.” Fine, but it doesn’t link to the rest.']]},
{id:'tagalong',w:'dûay',t:'friends',s:'Your friends are off to the night market. You’d love to join them.',b:'Go.',v:[
 ['ไปด้วย','bpai dûay','“I’m coming too.”'],['ไปสิ','bpai sì','“Go on, then.” Sends them off without you.'],['ไปเลย','bpai loei','“Off you go.” Or even “go away”, if you say it sharply.']]},
{id:'lights',w:'dûay',t:'home',s:'You’re leaving first. You remind your flatmate, nicely, about one more thing to do.',b:'Turn off the light.',v:[
 ['ปิดไฟด้วยนะ','bpìd fai dûay ná','“And turn off the light, okay?” One more thing, said softly.'],['ปิดไฟ','bpìd fai','A bare order.'],['ปิดไฟสิ','bpìd fai sì','“Turn it off, then.” Sounds fed up.']]},

{id:'newflat',w:'jang',t:'friends',s:'Your friend opens the door of her new flat, and the view takes your breath away.',b:'It’s beautiful.',v:[
 ['สวยจัง','sǔay jang','“It’s so beautiful.” Lets the feeling out.'],['สวย','sǔay','“Beautiful.” True, but flat for a moment like this.'],['ก็สวย','gôh sǔay','“It’s nice enough.” She’ll wonder what’s wrong with it.']]},
{id:'hot',w:'jang',t:'go',place:'bts',s:'You step off the cool train into the April heat and sigh to your friend.',b:'It’s hot.',v:[
 ['ร้อนจัง','róhn jang','“It’s so hot.” A sigh in one word.'],['ร้อนเหรอ','róhn rǒe?','“Are you hot?” Asks about your friend.'],['ร้อนมั้ง','róhn máng','“It’s probably hot.” But you can feel it.']]},
{id:'firstbite',w:'jang',t:'food',s:'You take the first spoonful and it’s wonderful.',b:'It’s delicious.',v:[
 ['อร่อยจัง','à-ròi jang','“This is so good.” Straight from the heart.'],['อร่อยมั้ง','à-ròi máng','“Probably good.” As if you hadn’t tasted it.'],['ก็อร่อย','gôh à-ròi','“It’s nice enough.” Hides how much you like it.']]},

{id:'japan',w:'rǒe',t:'friends',s:'A friend says she’s moving to Japan next month. You had no idea.',b:'True.',v:[
 ['จริงเหรอ','jing rǒe?','“Really?” Surprised, and wanting to hear more.'],['จริง','jing','“True.” You sound as if you already knew.'],['จริงสิ','jing sì','“Of course it’s true.” That’s her line, not yours.']]},
{id:'eaten',w:'rǒe',t:'home',s:'It’s ten in the morning, and your neighbour is already washing up after lunch. You’re surprised.',b:'You’ve eaten.',v:[
 ['กินแล้วเหรอครับ','gin láew rǒe khráb?','“You’ve eaten already?” Shows you’ve noticed and didn’t expect it.'],['กินหรือยังครับ','gin rǔe yang khráb?','“Have you eaten yet?” A friendly question with no surprise in it.'],['กินแล้วครับ','gin láew khráb','“I’ve eaten.” It’s about you, not your neighbour.']]},
{id:'busy',w:'rǒe',t:'work',s:'Your colleague is frowning behind a pile of paper. You can see how it is, and want to show you’ve noticed.',b:'You’re busy.',v:[
 ['ยุ่งเหรอครับ','yûng rǒe khráb?','“Busy, are you?” You’ve noticed, and you’re checking.'],['ยุ่งไหมครับ','yûng mái khráb?','“Are you busy?” An open question, as if you hadn’t seen the pile.'],['ยุ่งครับ','yûng khráb','“I’m busy.” Now it’s about you.']]},
{id:'staying',w:'rǒe',t:'friends',s:'Everyone has their shoes on except Dtây, who hasn’t moved. You thought he was coming.',b:'You’re not going.',v:[
 ['ไม่ไปเหรอ','mâi bpai rǒe?','“Oh, aren’t you coming?” You expected him to.'],['ไปไหม','bpai mái?','“Do you want to come?” As if you were only now inviting him.'],['ไม่ไปหรอก','mâi bpai ròhg','“I’m not going, you know.” That’s about you.']]},

{id:'late',w:'máng',t:'friends',s:'Bee is late. Someone asks why, and you can only guess.',b:'There’s a traffic jam.',v:[
 ['รถติดมั้ง','ród-dtìd máng','“Traffic, probably.” Clearly a guess.'],['รถติด','ród-dtìd','“There’s a traffic jam.” Sounds as if you know.'],['รถติดเหรอ','ród-dtìd rǒe?','“Is there a traffic jam?” Asks instead of answering.']]},
{id:'closed',w:'máng',t:'go',s:'From across the road, the shop looks dark. You think it’s shut, but you can’t be sure.',b:'It’s closed.',v:[
 ['ปิดแล้วมั้ง','bpìd láew máng','“It’s probably shut.” Leaves room to be wrong.'],['ปิดแล้ว','bpìd láew','“It’s shut.” No doubt about it.'],['ปิดแล้วเหรอ','bpìd láew rǒe?','“Is it shut already?” Asks your friend, who can’t see any better.']]},

{id:'thatone',w:'làe',t:'food',place:'mall',s:'The assistant has held up five phone cases. The sixth is the very one you saw in the window.',b:'This one.',v:[
 ['อันนี้แหละครับ','an-née làe khráb','“That’s the one.” The search is over.'],['อันนี้ครับ','an-née khráb','“This one.” Picks it out, without the “at last”.'],['อันนี้มั้งครับ','an-née máng khráb','“This one, I think.” Still unsure.']]},
{id:'righthere',w:'làe',t:'go',place:'taxi',s:'The driver slows down and asks “Here?” It’s exactly the spot.',b:'Here.',v:[
 ['ตรงนี้แหละครับ','dtrong-née làe khráb','“This is it.” The exact place.'],['ตรงนี้มั้งครับ','dtrong-née máng khráb','“Around here, I think.” He’ll keep driving slowly.'],['ตรงนี้เหรอครับ','dtrong-née rǒe khráb?','“Here?” You’ve asked him his own question.']]},

{id:'price',w:'ròhg',t:'food',s:'Your friend is nervous about the prices in a smart restaurant. You’ve been before and want to put her at ease.',b:'It isn’t expensive.',v:[
 ['ไม่แพงหรอก','mâi paeng ròhg','“It isn’t, honestly.” Answers the worry behind the question.'],['ไม่แพง','mâi paeng','“It isn’t expensive.” A bare fact.'],['ไม่แพงเหรอ','mâi paeng rǒe?','“Isn’t it expensive?” Now you sound worried too.']]},
{id:'carry',w:'ròhg',t:'home',s:'An older neighbour offers to carry your bag. You want to say no kindly.',b:'No need.',v:[
 ['ไม่ต้องหรอกครับ','mâi dtông ròhg khráb','“Oh, there’s no need.” A kind no.'],['ไม่ต้องครับ','mâi dtông khráb','“No need.” Polite but short.'],['ไม่ต้องเลยครับ','mâi dtông loei khráb','A very firm no, as if the offer were a bad idea.']]},

{id:'andyou',w:'lâ',t:'friends',s:'Dtây asks how you are. You answer, then turn the question back to him.',b:'And Dtây.',v:[
 ['แล้วเต้ล่ะ','láew dtây lâ?','“And what about you, Dtây?” Passes the question over.'],['เต้เหรอ','dtây rǒe?','“Is that Dtây?” As if you weren’t sure who he was.'],['เต้ด้วย','dtây dûay','“Dtây too.” Adds him, but asks nothing.']]},
{id:'rice',w:'lâ',t:'food',place:'food',s:'The curries are on the table, but the rice you ordered hasn’t come.',b:'The rice.',v:[
 ['แล้วข้าวล่ะครับ','láew kâaw lâ khráb?','“And what about the rice?” Points to what’s missing.'],['ข้าวเหรอครับ','kâaw rǒe khráb?','“Rice, is it?” As if someone had just handed you some.'],['ข้าวด้วยครับ','kâaw dûay khráb','“Rice too, please.” Sounds like a new order.']]}
].map(x=>({...x,v:x.v.map(([th,rom,feel])=>({th,rom,en:x.b,feel}))}));
(MORE.gloss??=[]).push(`
kàb|ขับ|drive
dee-dee|ดีๆ|well; carefully
nám-bplào|น้ำเปล่า|plain water
máng|มั้ง|(I’m guessing: “probably”)
làe|แหละ|(“that very one”)`);
// CONTENT ONLY. "Tell it again": topics for a short story told three times.
// title and hint are for the player. open: a way to begin (the player's own line). ask: three questions a listener might ask. words: useful words
MORE.tell={
hello:[
 L('เล่าให้ฟังหน่อยสิ','lâo hâi fang nòi sì','Go on, tell me about it.'),
 L('อยากฟังด้วย เล่าหน่อย','yàag fang dûay. lâo nòi','I want to hear it too. Tell me.'),
 L('ยังไม่ได้ฟังเลย เล่าอีกครั้งได้ไหม','yang mâi dâai fang loei. lâo ìig kráng dâai mái?','I haven’t heard it yet. Can you tell it again?')],
topics:[
{id:'ate',title:'What you ate yesterday',
 open:L('เมื่อวานตอนเช้าผมกิน…','mûea-waan dtohn cháo phǒm gin…','Yesterday morning I ate…'),
 ask:[L('เมื่อวานกินอะไรบ้าง','mûea-waan gin à-rai bâang?','What did you eat yesterday?'),L('กินที่ไหน กับใคร','gin têe-nǎi, gàb krai?','Where did you eat, and who with?'),L('แล้วอร่อยไหม','láew à-ròi mái?','And was it good?')],
 words:[L('ข้าวเที่ยง','kâaw-tîang','lunch'),L('ข้าวเย็น','kâaw-yen','dinner'),L('แล้วก็','láew gôh','and then'),L('อิ่ม','ìm','full (after eating)')]},
{id:'journey',title:'A journey that went wrong',
 open:L('วันนั้นผมจะไป…','wan nán phǒm jà bpai…','That day I was going to…'),
 ask:[L('ตอนนั้นจะไปไหน','dtohn-nán jà bpai nǎi?','Where were you going?'),L('เกิดอะไรขึ้น','gòed à-rai kûen?','What happened?'),L('แล้วทำยังไงต่อ','láew tam yang-ngai dtòh?','What did you do next?')],
 words:[L('หลงทาง','lǒng-taang','get lost'),L('ตกรถ','dtòg-ród','miss the bus or train'),L('รถติด','ród-dtìd','traffic jam'),L('ไปสาย','bpai-sǎai','be late'),L('สุดท้าย','sùd-táai','in the end')]},
{id:'neighbour',title:'A neighbour',
 open:L('เพื่อนบ้านผมชื่อ…','pûean-bâan phǒm chûe…','My neighbour is called…'),
 ask:[L('เขาเป็นคนยังไง','káo bpen khon yang-ngai?','What are they like?'),L('รู้จักกันนานหรือยัง','rúu-jàg gan naan rǔe yang?','Have you known each other long?'),L('คุยกันเรื่องอะไรบ้าง','kui gan rûeang à-rai bâang?','What do you talk about?')],
 words:[L('ใจดี','jai-dee','kind'),L('เงียบ','ngîab','quiet'),L('ข้างบ้าน','kâang bâan','next door'),L('ทักทาย','tág-taai','say hello')]},
{id:'weekend',title:'Your weekend',
 open:L('วันเสาร์ผม…','wan-sǎo phǒm…','On Saturday I…'),
 ask:[L('เสาร์อาทิตย์ที่แล้วทำอะไรบ้าง','sǎo-aa-tíd têe láew tam à-rai bâang?','What did you do last weekend?'),L('ไปไหน กับใคร','bpai nǎi, gàb krai?','Where did you go, and who with?'),L('ชอบอะไรที่สุด','chôhb à-rai têe-sùd?','What did you like best?')],
 words:[L('อยู่บ้าน','yùu bâan','stay at home'),L('ไปเที่ยว','bpai tîaw','go out for fun'),L('ดูหนัง','duu nǎng','watch a film'),L('ตื่นสาย','dtùen-sǎai','get up late'),L('พักผ่อน','pág-pòhn','rest')]},
{id:'bought',title:'Something you bought',
 open:L('ผมเพิ่งซื้อ…','phǒm pôeng súe…','I’ve just bought…'),
 ask:[L('ซื้ออะไรมา','súe à-rai maa?','What did you buy?'),L('ซื้อที่ไหน เท่าไหร่','súe têe-nǎi, tâo-rài?','Where did you buy it, and how much was it?'),L('ทำไมถึงเลือกอันนี้','tam-mai tǔeng lûeag an-née?','What made you choose this one?')],
 words:[L('คุ้ม','kúm','good value'),L('ลดราคา','lód raa-kaa','reduced in price'),L('ต่อราคา','dtòh raa-kaa','bargain'),L('ใช้ทุกวัน','chái túg-wan','use every day')]},
{id:'home',title:'Where you live',
 open:L('ตอนนี้ผมอยู่ที่…','dtohn-née phǒm yùu têe…','At the moment I live in…'),
 ask:[L('บ้านอยู่ที่ไหน','bâan yùu têe-nǎi?','Where is your home?'),L('อยู่มานานหรือยัง','yùu maa naan rǔe yang?','Have you lived there long?'),L('ชอบอะไรที่สุด','chôhb à-rai têe-sùd?','What do you like best?')],
 words:[L('คอนโด','kohn-doh','condo'),L('สะดวก','sà-dùag','convenient'),L('เงียบ','ngîab','quiet'),L('ใกล้รถไฟฟ้า','glâi ród-fai-fáa','near the Skytrain')]},
{id:'rain',title:'Getting caught in the rain',
 open:L('วันนั้นฝนตกหนักมาก','wan nán fǒn dtòg nàg mâag','It rained very hard that day.'),
 ask:[L('ตอนนั้นอยู่ที่ไหน','dtohn-nán yùu têe-nǎi?','Where were you at the time?'),L('มีร่มไหม','mee rôm mái?','Did you have an umbrella?'),L('แล้วทำยังไง','láew tam yang-ngai?','So what did you do?')],
 words:[L('เปียก','bpìag','wet'),L('หลบฝน','lòb fǒn','shelter from the rain'),L('ฝนหยุด','fǒn yùd','the rain stops'),L('น้ำท่วม','náam tûam','flooded')]},
{id:'lost',title:'Something you lost',
 open:L('วันนั้นผมหากุญแจไม่เจอ','wan nán phǒm hǎa gun-jae mâi joe','That day I couldn’t find my key.'),
 ask:[L('อะไรหาย','à-rai hǎai?','What went missing?'),L('หายที่ไหน','hǎai têe-nǎi?','Where did you lose it?'),L('แล้วเจอไหม','láew joe mái?','And did you find it?')],
 words:[L('ลืมไว้','luem wái','leave behind by mistake'),L('กระเป๋า','grà-bpǎo','bag; pocket'),L('เจอแล้ว','joe láew','found it'),L('โชคดี','chôhg-dee','lucky')]},
{id:'morning',title:'Your usual morning',
 open:L('ปกติผมตื่นหกโมง','bpòg-gà-dtì phǒm dtùen hòg mohng','I usually wake up at six.'),
 ask:[L('ปกติตื่นกี่โมง','bpòg-gà-dtì dtùen gèe mohng?','What time do you usually wake up?'),L('ตื่นแล้วทำอะไรก่อน','dtùen láew tam à-rai gòhn?','What do you do first?'),L('ไปทำงานยังไง','bpai tam-ngaan yang-ngai?','How do you get to work?')],
 words:[L('อาบน้ำ','àab-náam','have a shower'),L('แปรงฟัน','bpraeng-fan','brush your teeth'),L('ชงกาแฟ','chong gaa-fae','make coffee'),L('ออกจากบ้าน','òhg jàag bâan','leave the house'),L('รีบ','rêeb','hurry')]},
{id:'work',title:'A busy day at work',
 open:L('วันนั้นงานเยอะมาก','wan nán ngaan yóe mâag','There was a lot of work that day.'),
 ask:[L('วันนั้นต้องทำอะไรบ้าง','wan nán dtông tam à-rai bâang?','What did you have to do that day?'),L('ทำไมยุ่ง','tam-mai yûng?','Why was it busy?'),L('เลิกงานกี่โมง','lôeg-ngaan gèe mohng?','What time did you finish?')],
 words:[L('ประชุม','bprà-chum','have a meeting'),L('หัวหน้า','hǔa-nâa','boss'),L('เหนื่อย','nùeay','tired'),L('เสร็จ','sèd','finished')]},
{id:'friend',title:'A friend',
 open:L('ผมมีเพื่อนคนหนึ่ง','phǒm mee pûean khon nùeng','I have a friend.'),
 ask:[L('รู้จักกันได้ยังไง','rúu-jàg gan dâai yang-ngai?','How did you get to know each other?'),L('เขาเป็นคนยังไง','káo bpen khon yang-ngai?','What are they like?'),L('เจอกันบ่อยไหม','joe gan bòi mái?','Do you see each other often?')],
 words:[L('เพื่อนสนิท','pûean sà-nìd','close friend'),L('ตลก','dtà-lòg','funny'),L('นิสัยดี','ní-sǎi dee','nice (as a person)'),L('ตั้งแต่','dtâng-dtàe','since')]},
{id:'market',title:'A trip to the market',
 open:L('เมื่อเช้าผมไปตลาด','mûea-cháo phǒm bpai dtà-làad','I went to the market this morning.'),
 ask:[L('ไปตลาดไหน','bpai dtà-làad nǎi?','Which market did you go to?'),L('ซื้ออะไรบ้าง','súe à-rai bâang?','What did you buy?'),L('คนเยอะไหม','khon yóe mái?','Was it crowded?')],
 words:[L('แม่ค้า','mâe-káa','stallholder (a woman)'),L('สด','sòd','fresh'),L('ต่อราคา','dtòh raa-kaa','bargain'),L('แถม','tǎem','throw in for free')]},
{id:'ill',title:'A time you were ill',
 open:L('ตอนนั้นผมไม่สบาย','dtohn-nán phǒm mâi sà-baai','I was ill at the time.'),
 ask:[L('เป็นอะไร','bpen à-rai?','What was wrong?'),L('ได้ไปหาหมอไหม','dâai bpai hǎa mǒh mái?','Did you go to the doctor?'),L('กี่วันถึงหาย','gèe wan tǔeng hǎai?','How many days did it take to get better?')],
 words:[L('เป็นไข้','bpen-kâi','have a fever'),L('เจ็บคอ','jèb-koh','have a sore throat'),L('กินยา','gin yaa','take medicine'),L('หายแล้ว','hǎai láew','better now')]},
{id:'cook',title:'A dish you can make',
 open:L('ผมชอบทำไข่เจียว','phǒm chôhb tam kài-jiaw','I like making omelettes.'),
 ask:[L('ใส่อะไรบ้าง','sài à-rai bâang?','What do you put in it?'),L('ทำยังไง','tam yang-ngai?','How do you make it?'),L('ใครสอน','krai sǒhn?','Who taught you?')],
 words:[L('หั่น','hàn','slice'),L('ผัด','pàd','stir-fry'),L('ใส่','sài','put in'),L('ชิม','chim','taste (to check)'),L('หลังจากนั้น','lǎng jàag nán','after that')]},
{id:'restaurant',title:'A place you like to eat',
 open:L('ร้านประจำของผมอยู่ใกล้บ้าน','ráan bprà-jam kǒhng phǒm yùu glâi bâan','My regular place is near home.'),
 ask:[L('ร้านอยู่ที่ไหน','ráan yùu têe-nǎi?','Where is it?'),L('ปกติสั่งอะไร','bpòg-gà-dtì sàng à-rai?','What do you usually order?'),L('แพงไหม','paeng mái?','Is it expensive?')],
 words:[L('แนะนำ','náe-nam','recommend'),L('รอคิว','roh kiw','queue'),L('อร่อยที่สุด','à-ròi têe-sùd','the tastiest'),L('จอง','johng','book')]},
{id:'child',title:'When you were a child',
 open:L('ตอนเด็กผมชอบ…','dtohn-dèg phǒm chôhb…','When I was a child I liked…'),
 ask:[L('ตอนเด็กอยู่ที่ไหน','dtohn-dèg yùu têe-nǎi?','Where did you live as a child?'),L('ชอบเล่นอะไร','chôhb lên à-rai?','What did you like to play?'),L('ไปโรงเรียนยังไง','bpai rohng-rian yang-ngai?','How did you get to school?')],
 words:[L('พี่น้อง','pêe-nóhng','brothers and sisters'),L('ครู','kruu','teacher'),L('กลัว','glua','be afraid'),L('สนุก','sà-nùg','fun')]},
{id:'animal',title:'An animal you know',
 open:L('ข้างบ้านผมมีหมาตัวหนึ่ง','kâang bâan phǒm mee mǎa dtua nùeng','There’s a dog next door to me.'),
 ask:[L('ตัวใหญ่ไหม','dtua yài mái?','Is it big?'),L('ชอบทำอะไร','chôhb tam à-rai?','What does it like doing?'),L('ดุไหม','dù mái?','Is it fierce?')],
 words:[L('น่ารัก','nâa-rág','cute'),L('เห่า','hào','bark'),L('ซน','son','naughty; playful'),L('ขี้อาย','kêe-aai','shy')]},
{id:'trip',title:'A trip out of town',
 open:L('เดือนที่แล้วผมไป…','duean têe láew phǒm bpai…','Last month I went to…'),
 ask:[L('ไปไหนมา','bpai nǎi maa?','Where have you been?'),L('ไปยังไง','bpai yang-ngai?','How did you get there?'),L('พักที่ไหน','pág têe-nǎi?','Where did you stay?')],
 words:[L('ทะเล','tá-lay','sea'),L('ภูเขา','puu-kǎo','mountain'),L('โรงแรม','rohng-raem','hotel'),L('ค้างคืน','káang-kuen','stay the night'),L('ขับรถ','kàb-ród','drive')]},
{id:'mixup',title:'A mix-up in Thai',
 open:L('วันนั้นผมพูดผิด','wan nán phǒm pûud pìd','I said something wrong that day.'),
 ask:[L('พูดว่าอะไร','pûud wâa à-rai?','What did you say?'),L('เขาเข้าใจว่าอะไร','káo kâo-jai wâa à-rai?','What did they think you meant?'),L('แล้วทำยังไง','láew tam yang-ngai?','So what did you do?')],
 words:[L('เข้าใจผิด','kâo-jai-pìd','misunderstand'),L('ฟังไม่ออก','fang mâi òhg','can’t make out what someone says'),L('หัวเราะ','hǔa-róh','laugh'),L('อธิบาย','à-tí-baai','explain')]},
{id:'broke',title:'Something that broke at home',
 open:L('แอร์ที่บ้านผมเสีย','ae têe bâan phǒm sǐa','The air con at my place broke.'),
 ask:[L('อะไรเสีย','à-rai sǐa?','What broke?'),L('ซ่อมเองหรือเรียกช่าง','sôhm ayng rǔe rîag châang?','Did you fix it yourself or call someone?'),L('ค่าซ่อมเท่าไหร่','kâa sôhm tâo-rài?','How much was the repair?')],
 words:[L('รั่ว','rûa','leak'),L('พัง','pang','broken'),L('เปลี่ยน','bplìan','change'),L('รอช่าง','roh châang','wait for the repair person')]},
{id:'plans',title:'Plans for next weekend',
 open:L('เสาร์อาทิตย์หน้าผมจะ…','sǎo-aa-tíd nâa phǒm jà…','Next weekend I’m going to…'),
 ask:[L('จะไปไหน','jà bpai nǎi?','Where are you going?'),L('ไปกับใคร','bpai gàb krai?','Who are you going with?'),L('ต้องเตรียมอะไรบ้าง','dtông dtriam à-rai bâang?','What do you need to get ready?')],
 words:[L('ว่าง','wâang','free'),L('นัดเพื่อน','nád pûean','arrange to meet a friend'),L('อยาก','yàag','want to'),L('อาจจะ','àad-jà','might')]}
]};
(MORE.gloss??=[]).push(`
kâaw-tîang|ข้าวเที่ยง|lunch
kâaw-yen|ข้าวเย็น|dinner
ìm|อิ่ม|full (after eating)
dtohn-nán|ตอนนั้น|at that time
lǒng-taang|หลงทาง|get lost
dtòg-ród|ตกรถ|miss the bus or train
bpai-sǎai|ไปสาย|be late
sùd-táai|สุดท้าย|in the end
pûean-bâan|เพื่อนบ้าน|neighbour
kui|คุย|chat
jai-dee|ใจดี|kind
tág-taai|ทักทาย|say hello
sǎo-aa-tíd|เสาร์อาทิตย์|weekend
nǎng|หนัง|film
dtùen-sǎai|ตื่นสาย|get up late
sà-dùag|สะดวก|convenient
lòb|หลบ|shelter from; dodge
bpraeng-fan|แปรงฟัน|brush your teeth
chong|ชง|make (a hot drink)
lôeg-ngaan|เลิกงาน|finish work
bprà-chum|ประชุม|have a meeting
hǔa-nâa|หัวหน้า|boss
bòi|บ่อย|often
sà-nìd|สนิท|close (of friends)
dtà-lòg|ตลก|funny
ní-sǎi|นิสัย|character; what someone is like
mûea-cháo|เมื่อเช้า|this morning
mâe-káa|แม่ค้า|stallholder (a woman)
kài-jiaw|ไข่เจียว|omelette
bprà-jam|ประจำ|regular; usual
náe-nam|แนะนำ|recommend
kiw|คิว|queue
dtohn-dèg|ตอนเด็ก|as a child
pêe-nóhng|พี่น้อง|brothers and sisters
dù|ดุ|fierce; strict
nâa-rág|น่ารัก|cute; sweet
hào|เห่า|bark
son|ซน|naughty; playful
kêe-aai|ขี้อาย|shy
tá-lay|ทะเล|sea
puu-kǎo|ภูเขา|mountain
rohng-raem|โรงแรม|hotel
káang-kuen|ค้างคืน|stay the night
kàb-ród|ขับรถ|drive
kâo-jai-pìd|เข้าใจผิด|misunderstand
à-tí-baai|อธิบาย|explain
kâa|ค่า|cost of; fee`);
// Hearing tones (src/23-tones.js and src/23b-pitch.js).
// shapes: tone letter -> name, what it does, and its line: points across (0 to 1) and up (0 low, 1 high).
MORE.tones={shapes:{m:['Mid','stays level',[[0,.5],[1,.44]]],l:['Low','starts low and sinks a little',[[0,.3],[1,.12]]],f:['Falling','climbs to a peak, then drops',[[0,.72],[.3,.95],[1,.12]]],h:['High','drifts up and ends high',[[0,.62],[.4,.66],[1,.96]]],r:['Rising','dips, then climbs',[[0,.3],[.4,.1],[1,.88]]]},
// sets: real words that differ in tone and in nothing else, vowel length included. So near-misses such as ไม่ and ไม้, or เก่า and เก้า, are left out on purpose. Thai romanised tone meaning; next word
sets:`มา maa m come;ม้า máa h horse;หมา mǎa r dog
ข่าว kàaw l news;ข้าว kâaw f rice;ขาว kǎaw r white
เสื่อ sùea l mat;เสื้อ sûea f shirt;เสือ sǔea r tiger
ไกล glai m far;ใกล้ glâi f near
ใหม่ mài l new;ไม่ mâi f not
ไข่ kài l egg;ไข้ kâi f fever
นา naa m rice field;หน้า nâa f face;น้า náa h your mum’s younger sister or brother;หนา nǎa r thick
ปา bpaa m throw;ป่า bpàa l forest;ป้า bpâa f auntie
พอ poh m enough;พ่อ pôh f father
เข่า kào l knee;เข้า kâo f go in
ห้า hâa f five;หา hǎa r look for
สี่ sèe l four;สี sěe r colour
ทา taa m put on (cream or paint);ถ้า tâa f if
ปู bpuu m crab;ปู่ bpùu l your dad’s dad
ยา yaa m medicine;อย่า yàa l don’t;ย่า yâa f your dad’s mum
ใช่ châi f yes, that’s right;ใช้ chái h use
ข่า kàa l galangal, a root like ginger;ค่า kâa f cost, fee;ขา kǎa r leg
ค่ะ khâ f a woman’s polite ending;คะ khá h a woman’s polite ending for questions
วาง waang m put down;ว่าง wâang f free, not busy
ห่าง hàang l far apart;ห้าง hâang f shopping centre;หาง hǎang r tail
หนี้ nêe f debt;หนี něe r run away
พา paa m take someone somewhere;ผ่า pàa l cut open;ผ้า pâa f cloth
พี่ pêe f older brother or sister;ผี pěe r ghost
สื่อ sùe l the media;ซื่อ sûe f honest;ซื้อ súe h buy
ส่วน sùan l part;สวน sǔan r garden
ทราย saai m sand;ซ้าย sáai h left;สาย sǎai r late
หมู่ mùu l group;หมู mǔu r pig
หม้อ môh f cooking pot;หมอ mǒh r doctor
กาว gaaw m glue;ก้าว gâaw f a step
เกา gao m scratch;เก่า gào l old (for things)
คอ koh m neck;ข้อ kôh f joint; point;ขอ kǒh r ask for
ก่อน gòhn l before, first;ก้อน gôhn f lump
ไฟ fai m light, fire;ไฝ fǎi r a mole on your skin
ฝ่า fàa l go through (a red light);ฟ้า fáa h sky;ฝา fǎa r lid
ล่าง lâang f lower, bottom;ล้าง láang h wash
ทัวร์ tua m tour;ถั่ว tùa l nuts, beans;ทั่ว tûa f all over
เนื้อ núea h beef, meat;เหนือ nǔea r north
นั่ง nâng f sit;หนัง nǎng r film
นอน nohn m lie down, sleep;หนอน nǒhn r worm
ผัด pàd l stir-fry;พัด pád h a hand fan
ผัก pàg l vegetables;พัก pág h rest
เผ็ด pèd l spicy;เพชร péd h diamond
ขาด kàad l torn, missing;คาด kâad f fasten (a seat belt)
สิบ sìb l ten;ซิป síb h zip
เหล็ก lèg l iron, steel;เล็ก lég h small
หมด mòd l used up;มด mód h ant
หลับ làb l asleep;ลับ láb h secret
ไหล่ lài l shoulder;ไล่ lâi f chase away;ไหล lǎi r flow
หล่อ lòh l handsome;ล้อ lóh h wheel
ลม lom m wind;ล้ม lóm h fall over
เตา dtao m stove;เต่า dtào l turtle
ตังค์ dtang m money (casual);ตั้ง dtâng f set up
แก่ gàe l old (for people);แก้ gâe f fix
แพง paeng m expensive;แผง pǎeng r market stall
ยาย yaai m your mum’s mum;ย้าย yáai h move house
ชา chaa m tea;ช้า cháa h slow
คำ kam m word;ค่ำ kâm f evening;ขำ kǎm r funny
ทำ tam m do, make;ถ้ำ tâm f cave
ลาน laan m open yard;ล้าน láan h million;หลาน lǎan r grandchild, niece or nephew
มัน man m it;หมั้น mân f get engaged
ตำ dtam m pound;ต่ำ dtàm l low
ทุ่ง tûng f field;ถุง tǔng r bag
เสี่ยง sìang l risky, take a risk;เสียง sǐang r sound, voice
กล่อง glòhng l box;กล้อง glôhng f camera
คาง kaang m chin;ข้าง kâang f side;ค้าง káang h stay overnight
เขี้ยว kîaw f fang;เคี้ยว kíaw h chew;เขียว kǐaw r green
ซ้อน sóhn h overlap; ride on the back of a bike;สอน sǒhn r teach
รู ruu m hole;รู้ rúu h know;หรู rǔu r fancy, luxurious
ยิม yim m gym;ยิ้ม yím h smile
หิ้ว hîu f carry in your hand;หิว hǐu r hungry
คิว kiw m queue;คิ้ว kíw h eyebrow
เค็ม kem m salty;เข็ม kěm r needle
ใส่ sài l put in, wear;ไส้ sâi f filling;ใส sǎi r clear, see-through
ทาย taai m guess;ถ่าย tàai l take (a photo);ท้าย táai h the end, the back
สั่น sàn l shake;สั้น sân f short
ฟัน fan m tooth;ฝัน fǎn r dream
หั่น hàn l slice;หัน hǎn r turn
บน bon m on;บ่น bòn l complain
ขับ kàb l drive;คับ káb h too tight
ผิด pìd l wrong;พิษ píd h poison
หนวด nùad l moustache;นวด nûad f massage
เงา ngao m shadow;เหงา ngǎo r lonely
ไว wai m quick;ไหว wǎi r have the strength for`.split('\n').map(l=>l.split(/;(?=[\u0e00-\u0e7f])/).map(x=>{const [th,rom,t,...en]=x.split(' ');return {th,rom,t,en:en.join(' ')}})),
// lines: what the speaker means to say, with the word to listen for in [brackets]. The last column is the wrong word that may be read instead: always from the same set above.
lines:`ยังไม่ได้กิน[ข้าว]เลย|yang mâi dâai gin [kâaw] loei|I haven’t eaten yet.|ข่าว
ที่บ้านเลี้ยง[หมา]สองตัว|têe bâan líang [mǎa] sǒng dtua|We have two dogs at home.|ม้า
เพิ่งซื้อ[เสื้อ]ใหม่มา|pôeng súe [sûea] mài maa|I’ve just bought a new shirt.|เสื่อ
บ้านอยู่[ใกล้]มาก|bâan yùu [glâi] mâag|The house is very near.|ไกล
ผมไม่กิน[ไข่]ครับ|phǒm mâi gin [kài] khráb|I don’t eat eggs.|ไข้
อยู่ชั้น[ห้า]ครับ|yùu chán [hâa] khráb|It’s on the fifth floor.|หา
เราไปกัน[สี่]คน|rao bpai gan [sèe] khon|Four of us are going.|สี
[พี่]อยู่ข้างบน|[pêe] yùu kâang-bon|My older brother is upstairs.|ผี
เพิ่งไปหา[หมอ]มา|pôeng bpai hǎa [mǒh] maa|I’ve just been to the doctor.|หม้อ
วันนี้[ฟ้า]สวยมาก|wan-née [fáa] sǔay mâag|The sky is beautiful today.|ฝา
ไปกิน[ชา]กันไหม|bpai gin [chaa] gan mái|Shall we go for tea?|ช้า
เมื่อคืน[ฝัน]แปลกมาก|mûea-kuen [fǎn] bplàeg mâag|I had a very strange dream last night.|ฟัน
ปวด[ฟัน]มากเลย|bpùad [fan] mâag loei|My tooth really hurts.|ฝัน
กำลัง[ทำ]อะไรอยู่|gam-lang [tam] à-rai yùu|What are you doing?|ถ้ำ
ลูกไม่ชอบกิน[ผัก]|lûug mâi chôhb gin [pàg]|My child doesn’t like vegetables.|พัก
ขอ[พัก]ห้านาที|kǒh [pág] hâa naa-tee|Let me rest for five minutes.|ผัก
เดี๋ยวผม[ขับ]เอง|dǐaw phǒm [kàb] ayng|I’ll drive.|คับ
แบต[หมด]แล้ว|bàed [mòd] láew|The battery’s flat.|มด
ห้อง[เล็ก]ไปหน่อย|hôhng [lég] bpai nòi|The room is a bit too small.|เหล็ก
อย่า[บ่น]ได้ไหม|yàa [bòn] dâai mái|Can you stop complaining?|บน
เดือนหน้าจะ[ย้าย]บ้าน|duean-nâa jà [yáai] bâan|I’m moving house next month.|ยาย
ช่วย[แก้]ให้หน่อย|chûay [gâe] hâi nòi|Please fix it for me.|แก่
ไม่[รู้]เลย|mâi [rúu] loei|I have no idea.|รู
ไม่[เผ็ด]เลย|mâi [pèd] loei|It isn’t spicy at all.|เพชร
[หิว]มากเลย|[hǐu] mâag loei|I’m really hungry.|หิ้ว
[ถ้า]ฝนตกก็ไม่ไป|[tâa] fǒn dtòg gôh mâi bpai|If it rains, I won’t go.|ทา
วันนี้ไม่[ว่าง]|wan-née mâi [wâang]|I’m not free today.|วาง
อัน[ใหม่]ดีกว่า|an [mài] dee gwàa|The new one is better.|ไม่
ไป[นวด]กันไหม|bpai [nûad] gan mái|Shall we go for a massage?|หนวด
แถวนี้[แพง]มาก|tǎew-née [paeng] mâag|It’s very expensive around here.|แผง
เลี้ยว[ซ้าย]ข้างหน้า|líaw [sáai] kâang-nâa|Turn left up ahead.|สาย
ขอโทษที่มา[สาย]|kǒh-tôhd têe maa [sǎai]|Sorry I’m late.|ซ้าย
อย่าลืมกิน[ยา]|yàa luem gin [yaa]|Don’t forget to take your medicine.|ย่า
ไปดู[หนัง]กันไหม|bpai duu [nǎng] gan mái|Shall we go and see a film?|นั่ง
แกงนี้[เค็ม]ไป|gaeng née [kem] bpai|This curry is too salty.|เข็ม
อยู่[บน]โต๊ะ|yùu [bon] dtó|It’s on the table.|บ่น
แมว[นอน]อยู่|maew [nohn] yùu|The cat is asleep.|หนอน
[ล้าง]มือก่อน|[láang] mue gòhn|Wash your hands first.|ล่าง
เปิด[กล้อง]หน่อย|bpòed [glôhng] nòi|Turn your camera on, please.|กล่อง
สอง[ล้าน]บาท|sǒng [láan] bàad|Two million baht.|หลาน
[เสียง]ดังไปหน่อย|[sǐang] dang bpai nòi|The sound is a bit too loud.|เสี่ยง
ขอ[ถุง]หน่อย|kǒh [tǔng] nòi|Could I have a bag?|ทุ่ง`.split('\n').map(l=>{const [th,rom,en,bad]=l.split('|'),w=th.match(/\[(.+)\]/)[1],off=s=>s.replace(/[[\]]/g,'');return {th:off(th),rom:off(rom),en,w,bad,swap:th.replace(`[${w}]`,bad)}}),
// check: words almost everybody knows, by tone. Two of each are used to test the voice.
check:{m:'มา ชา แพง ไกล ทำ',l:'ไข่ สี่ เก่า ผัก เผ็ด',f:'ข้าว ใกล้ ใช่ ห้า นั่ง',h:'ช้า ซื้อ ซ้าย รู้ เล็ก',r:'หมา หมู หิว หมอ ขอ'},
// mirror: words that are easy to hold, two for each tone
mirror:'มา นา ป่า ปู่ ข้าว ป้า ม้า ช้า หมา หา'.split(' ')};
// Meanings for the words above, for anyone who taps them.
(MORE.gloss??=[]).push(MORE.tones.sets.flat().map(w=>`${w.rom}|${w.th}|${w.en}`).join('\n'));
(MORE.gloss??=[]).push(`líang|เลี้ยง|keep (a pet); look after
duean-nâa|เดือนหน้า|next month
kâang-nâa|ข้างหน้า|ahead; in front
tǎew-née|แถวนี้|around here`);
// CONTENT ONLY. "Who am I talking to?": what to call people, and yourself.
// Scene: id; face (someone from PEOPLE) or nobody for a stranger; place (optional: where in the game it happens); t (food, go, home, work, friends);
//   who, f (what you can tell about them, always compared with you); s (the scene); want (what you mean to say); ask (optional question);
//   o: the lines to choose from [grade, Thai, romanised, reason]. fo: the same for players who say chǎn and khâ, where swapping the endings isn't enough.
// Grades: yes fits. stiff / close / near are all fine to say, but a bit stiff / a bit familiar / not the usual word. no raises an eyebrow.
// Lines are written with ผม and ครับ. For the chǎn version, khráb becomes khá before a comma or a question mark, and khâ anywhere else, so punctuate with care.
MORE.who=[
{id:'cook',face:'nit',place:'kitchen',t:'food',who:'The cook at a noodle shop',f:['A few years older than you','He’s waiting for your order'],s:'You’ve chosen a table and he looks up from the pot.',want:'Excuse me, can I order?',o:[
 ['yes','พี่ครับ สั่งหน่อยครับ','pêe khráb, sàng nòi khráb','Pêe is warm and polite for anyone a bit older, even a stranger.'],
 ['stiff','คุณครับ สั่งหน่อยครับ','khun khráb, sàng nòi khráb','Khun is polite but distant, more office than noodle shop.'],
 ['no','ลุงครับ สั่งหน่อยครับ','lung khráb, sàng nòi khráb','Lung is for a man around your parents’ age, so you’ve just added twenty years.']]},
{id:'mango',t:'food',who:'A woman selling fruit by the road',f:['About your mother’s age','You’ve never met'],s:'Her mangoes look good and there’s no price on them.',want:'How much is a kilo?',o:[
 ['yes','ป้าครับ กิโลละเท่าไหร่ครับ','bpâa khráb, gì-loh lá tâo-rài khráb?','Bpâa is friendly for a stallholder who is clearly your mother’s age.'],
 ['yes','พี่ครับ กิโลละเท่าไหร่ครับ','pêe khráb, gì-loh lá tâo-rài khráb?','Pêe takes a few years off her, and nobody minds that.'],
 ['stiff','คุณครับ กิโลละเท่าไหร่ครับ','khun khráb, gì-loh lá tâo-rài khráb?','It’s polite, but it keeps her at arm’s length at a friendly fruit stall.'],
 ['no','ยายครับ กิโลละเท่าไหร่ครับ','yaai khráb, gì-loh lá tâo-rài khráb?','Yaai is for someone your grandmother’s age, so she may not thank you.']]},
{id:'shirt',t:'food',place:'market',who:'A woman selling shirts at the market',f:['Perhaps five years older than you','You’ve never met'],s:'You like a shirt, but it looks small.',want:'Do you have a bigger size?',o:[
 ['yes','พี่ครับ มีไซซ์ใหญ่กว่านี้ไหมครับ','pêe khráb, mee sái yài gwàa née mái khráb?','Pêe is right for a woman a little older than you.'],
 ['stiff','คุณครับ มีไซซ์ใหญ่กว่านี้ไหมครับ','khun khráb, mee sái yài gwàa née mái khráb?','Nothing rude about it, but market talk is usually warmer than khun.'],
 ['no','ป้าครับ มีไซซ์ใหญ่กว่านี้ไหมครับ','bpâa khráb, mee sái yài gwàa née mái khráb?','Bpâa tells a woman only slightly older than you that she looks like your mother.']]},
{id:'jeh',t:'food',place:'market',face:'mai',who:'The owner of a busy market stall',f:['Ten years older than you','Everyone calls her jéh'],s:'You’ve heard three customers call her jéh. You’re buying a lot today.',want:'Can you knock a bit off?',o:[
 ['yes','เจ๊ครับ ลดหน่อยได้ไหมครับ','jéh khráb, lód nòi dâai mái khráb?','Jéh means big sister in Thai-Chinese families, and the other customers have shown you she’s happy with it.'],
 ['yes','พี่ครับ ลดหน่อยได้ไหมครับ','pêe khráb, lód nòi dâai mái khráb?','Pêe always works for someone older, whether or not the family is Chinese.'],
 ['stiff','คุณครับ ลดหน่อยได้ไหมครับ','khun khráb, lód nòi dâai mái khráb?','Khun is so formal that it doesn’t help you haggle.'],
 ['no','น้องครับ ลดหน่อยได้ไหมครับ','nóhng khráb, lód nòi dâai mái khráb?','Nóhng is for someone younger, and she’s ten years older than you.']]},
{id:'hia',t:'food',who:'The owner of a hardware shop',f:['A man about ten years older than you','His staff call him hia'],s:'He’s at the counter with his accounts. You need a light bulb.',want:'Do you have light bulbs?',o:[
 ['yes','เฮียครับ มีหลอดไฟไหมครับ','hia khráb, mee lòhd-fai mái khráb?','Hia means big brother in Thai-Chinese families, and it’s what people already call him here. Keep the tone flat, because with a falling tone it’s a strong insult.'],
 ['yes','พี่ครับ มีหลอดไฟไหมครับ','pêe khráb, mee lòhd-fai mái khráb?','Pêe is the safe choice for any man somewhat older than you.'],
 ['stiff','คุณครับ มีหลอดไฟไหมครับ','khun khráb, mee lòhd-fai mái khráb?','It’s correct, but it sounds like a letter from the bank.'],
 ['no','ตาครับ มีหลอดไฟไหมครับ','dtaa khráb, mee lòhd-fai mái khráb?','Dtaa is for a man your grandfather’s age.']]},
{id:'waiter',t:'food',place:'food',who:'A student waiting tables in the evening',f:['Clearly younger than you','You’ve never met'],s:'You’ve finished eating and you catch his eye.',want:'Could we have the bill, please?',o:[
 ['yes','น้องครับ เช็คบิลด้วยครับ','nóhng khráb, chég-bin dûay khráb','Nóhng is the usual friendly word for a younger waiter.'],
 ['stiff','คุณครับ เช็คบิลด้วยครับ','khun khráb, chég-bin dûay khráb','He’ll come, but khun sounds a little cool to someone so much younger.'],
 ['no','ลูกครับ เช็คบิลด้วยครับ','lûug khráb, chég-bin dûay khráb','Lûug means my child, so it only suits someone old enough to be his parent.']]},
{id:'till',t:'food',place:'super',face:'fon',who:'The cashier at the supermarket',f:['Younger than you','She’s already serving you'],s:'She’s scanning your shopping, and you’d like a bag.',want:'A bag too, please.',o:[
 ['yes','ขอถุงด้วยครับ','kǒh tǔng dûay khráb','She’s already looking at you, so you don’t need to call her anything.'],
 ['yes','น้องครับ ขอถุงด้วยครับ','nóhng khráb, kǒh tǔng dûay khráb','Nóhng is friendly, and handy if she has looked away.'],
 ['stiff','คุณครับ ขอถุงด้วยครับ','khun khráb, kǒh tǔng dûay khráb','It’s polite, but leaving it out would sound more natural.'],
 ['no','เธอ ขอถุงด้วย','toe, kǒh tǔng dûay','Toe is for close friends and couples, so to a cashier it sounds rude.']]},
{id:'usual',t:'food',place:'cafe',face:'beem',who:'Beem, who makes your coffee',f:['Younger than you','You chat most mornings'],s:'He told you his name weeks ago. You want what you always have.',want:'The usual, please.',o:[
 ['yes','น้องบีม เอาเหมือนเดิมครับ','nóhng beem, ao mǔean doem khráb','Nóhng plus his name is friendly and shows you remember him.'],
 ['stiff','คุณบีม เอาเหมือนเดิมครับ','khun beem, ao mǔean doem khráb','Khun plus a name is polite, but you’re past that after weeks of chatting.'],
 ['close','บีม เอาเหมือนเดิมครับ','beem, ao mǔean doem khráb','His name alone is how his friends talk to him, so it depends how close you feel.']]},

{id:'taxi',t:'go',place:'taxi',face:'chai',who:'Your taxi driver',f:['About your father’s age','He’s driving you home'],s:'You’re nearly home and want to get out at the corner.',want:'Stop here, please.',o:[
 ['yes','ลุงครับ จอดตรงนี้ครับ','lung khráb, jòhd dtrong-née khráb','Lung is warm and respectful for a man your father’s age.'],
 ['yes','พี่ครับ จอดตรงนี้ครับ','pêe khráb, jòhd dtrong-née khráb','Pêe works for almost any driver.'],
 ['stiff','คุณครับ จอดตรงนี้ครับ','khun khráb, jòhd dtrong-née khráb','He’ll stop, but Thai passengers rarely call a driver khun.'],
 ['no','น้องครับ จอดตรงนี้ครับ','nóhng khráb, jòhd dtrong-née khráb','Nóhng makes him your junior, and he’s your father’s age.']]},
{id:'motosai',t:'go',who:'A motorbike taxi rider in a helmet',f:['You can’t tell his age','You’ve never met'],s:'He could be a bit older or a bit younger than you. It’s hard to say under the helmet.',want:'How much to the market?',o:[
 ['yes','พี่ครับ ไปตลาดเท่าไหร่ครับ','pêe khráb, bpai dtà-làad tâo-rài khráb?','When you can’t tell, pêe is the safe guess, because aiming a little high is polite.'],
 ['close','น้องครับ ไปตลาดเท่าไหร่ครับ','nóhng khráb, bpai dtà-làad tâo-rài khráb?','It’s fine if he’s younger, but awkward if the helmet comes off and he isn’t.'],
 ['stiff','คุณครับ ไปตลาดเท่าไหร่ครับ','khun khráb, bpai dtà-làad tâo-rài khráb?','Khun avoids guessing his age, but it sounds formal at the side of the road.']]},
{id:'station',t:'go',place:'bts',face:'mana',who:'A member of staff at the BTS',f:['About your age','In uniform'],s:'You can’t find the right way out.',want:'Excuse me, where is exit two?',o:[
 ['yes','ขอโทษครับ ทางออกสองอยู่ไหนครับ','kǒh-tôhd khráb. taang-òhg sǒng yùu nǎi khráb?','Excuse me works on anybody, so you don’t have to call him anything.'],
 ['yes','พี่ครับ ทางออกสองอยู่ไหนครับ','pêe khráb, taang-òhg sǒng yùu nǎi khráb?','Pêe is common for staff who are helping you, even if they’re about your age.'],
 ['stiff','คุณครับ ทางออกสองอยู่ไหนครับ','khun khráb, taang-òhg sǒng yùu nǎi khráb?','It’s correct and a bit formal.'],
 ['no','ลุงครับ ทางออกสองอยู่ไหนครับ','lung khráb, taang-òhg sǒng yùu nǎi khráb?','Lung puts him in your father’s generation.']]},
{id:'rider',t:'go',place:'hdoor',face:'gohf',who:'A delivery rider on the phone',f:['He sounds younger than you','He calls you pêe'],s:'He’s downstairs with your dinner. You tell him you’re on your way.',want:'I’ll be right down.',ask:'What do you call yourself?',o:[
 ['yes','เดี๋ยวพี่ลงไปนะครับ','dǐaw pêe long bpai ná khráb','He calls you pêe, so you can call yourself pêe too, and it sounds kind.'],
 ['yes','เดี๋ยวลงไปนะครับ','dǐaw long bpai ná khráb','Leaving yourself out is very natural, since it’s clear who is coming down.'],
 ['no','เดี๋ยวหนูลงไปนะครับ','dǐaw nǔu long bpai ná khráb','Nǔu makes you the younger one, and he has just called you pêe. Grown men don’t normally call themselves nǔu at all.']],fo:[
 ['yes','เดี๋ยวพี่ลงไปนะคะ','dǐaw pêe long bpai ná khá','He calls you pêe, so you can call yourself pêe too, and it sounds kind.'],
 ['yes','เดี๋ยวลงไปนะคะ','dǐaw long bpai ná khá','Leaving yourself out is very natural, since it’s clear who is coming down.'],
 ['no','เดี๋ยวหนูลงไปนะคะ','dǐaw nǔu long bpai ná khá','Nǔu makes you the younger one, and he has just called you pêe.']]},
{id:'oldman',t:'go',who:'An old man at the bus stop',f:['Your grandfather’s age','You’ve never met'],s:'He’s been sitting there a while, so he may know about the bus.',want:'Has the bus come yet?',o:[
 ['yes','คุณตาครับ รถเมล์มาหรือยังครับ','khun dtaa khráb, ród-may maa rǔe yang khráb?','Khun in front of dtaa makes it both warm and respectful.'],
 ['yes','ลุงครับ รถเมล์มาหรือยังครับ','lung khráb, ród-may maa rǔe yang khráb?','Lung is kind to any older man, and he won’t mind losing a few years.'],
 ['stiff','คุณครับ รถเมล์มาหรือยังครับ','khun khráb, ród-may maa rǔe yang khráb?','Khun on its own is polite but a little cold to an old man.'],
 ['no','น้องครับ รถเมล์มาหรือยังครับ','nóhng khráb, ród-may maa rǔe yang khráb?','Nóhng is for someone younger than you, so it could sound like a joke at his expense.']]},

{id:'daeng',t:'home',place:'farm',face:'daeng',who:'Your neighbour, whose name is Daeng',f:['Your father’s age','You see him every day'],s:'He’s feeding his chickens as you walk past.',want:'Hello.',o:[
 ['yes','สวัสดีครับลุงแดง','sà-wàd-dee khráb lung daeng','Lung plus his name is just what a good neighbour says.'],
 ['stiff','สวัสดีครับคุณแดง','sà-wàd-dee khráb khun daeng','Khun Daeng is polite, but you’ve lived next door too long for it.'],
 ['no','สวัสดีครับแดง','sà-wàd-dee khráb daeng','A bare name for someone your father’s age sounds disrespectful.']]},
{id:'full',t:'home',place:'temple',face:'saa',who:'Grandma Sǎa, who keeps feeding you',f:['Your grandmother’s age','She calls you lûug'],s:'She’s holding out a third helping, and you really can’t.',want:'I’m full now.',ask:'What do you call yourself?',o:[
 ['yes','อิ่มแล้วครับยาย','ìm láew khráb yaai','You can leave yourself out, because it’s obvious who is full.'],
 ['yes','ผมอิ่มแล้วครับยาย','phǒm ìm láew khráb yaai','Phǒm with khráb is always polite to someone older.'],
 ['close','เราอิ่มแล้วยาย','rao ìm láew yaai','Rao with no khráb is how you talk to friends, though a grandma who loves you may let it go.'],
 ['no','พี่อิ่มแล้วครับยาย','pêe ìm láew khráb yaai','Pêe makes you the older one, which can’t be right with a grandma.']],fo:[
 ['yes','อิ่มแล้วค่ะยาย','ìm láew khâ yaai','You can leave yourself out, because it’s obvious who is full.'],
 ['yes','หนูอิ่มแล้วค่ะยาย','nǔu ìm láew khâ yaai','Many women call themselves nǔu with someone much older, and it sounds sweet and respectful.'],
 ['stiff','ฉันอิ่มแล้วค่ะยาย','chǎn ìm láew khâ yaai','Chǎn is correct, but a little cool to a grandma who calls you lûug.'],
 ['no','พี่อิ่มแล้วค่ะยาย','pêe ìm láew khâ yaai','Pêe makes you the older one, which can’t be right with a grandma.']]},
{id:'mum',t:'friends',who:'Your friend’s mother',f:['Your friend is about your age','You’re meeting for the first time'],s:'Your friend has brought you home for lunch, and she opens the door.',want:'Hello.',o:[
 ['yes','สวัสดีครับคุณแม่','sà-wàd-dee khráb khun mâe','People often call a friend’s mother khun mâe, and it makes you part of the family.'],
 ['close','สวัสดีครับป้า','sà-wàd-dee khráb bpâa','Bpâa is friendly and many people say it, but khun mâe is the more careful choice the first time.'],
 ['no','สวัสดีครับคุณ','sà-wàd-dee khráb khun','Khun on its own after hello sounds as if you’ve forgotten who she is.']]},
{id:'cleaner',t:'home',place:'hlaundry',face:'dtim',who:'Dtǐm, who cleans your flat',f:['About your mother’s age','She comes every week'],s:'You’re looking for the shirt she washed.',want:'Where’s the shirt?',o:[
 ['yes','ป้าติ๋มครับ เสื้ออยู่ไหนครับ','bpâa dtǐm khráb, sûea yùu nǎi khráb?','Bpâa plus her name is respectful and shows you know her.'],
 ['stiff','แม่บ้านครับ เสื้ออยู่ไหนครับ','mâe-bâan khráb, sûea yùu nǎi khráb?','Mâe-bâan is her job, which is fine for a stranger but distant when you know her name.'],
 ['no','ติ๋ม เสื้ออยู่ไหน','dtǐm, sûea yùu nǎi?','A bare name to a woman your mother’s age sounds like giving orders.']]},
{id:'plumber',t:'home',place:'hbath',face:'eg',who:'The plumber at your door',f:['A bit older than you','Here to fix your bathroom'],s:'He’s asking what the problem is.',want:'The water isn’t running.',o:[
 ['yes','ช่างครับ น้ำไม่ไหลครับ','châang khráb, náam mâi lǎi khráb','Châang respects his skill, and it works for plumbers, electricians and mechanics.'],
 ['yes','พี่ช่างครับ น้ำไม่ไหลครับ','pêe châang khráb, náam mâi lǎi khráb','Pêe in front of the job makes it friendlier still.'],
 ['stiff','คุณครับ น้ำไม่ไหลครับ','khun khráb, náam mâi lǎi khráb','It’s polite, but his job is the more natural thing to call him.'],
 ['no','ครูครับ น้ำไม่ไหลครับ','kruu khráb, náam mâi lǎi khráb','Kruu is for teachers, so he’ll wonder who you mean.']]},
{id:'manager',t:'home',place:'condo',face:'naen',who:'Naen, the manager of your building',f:['A little older than you','You’ve met twice, on business'],s:'You drop in at her office about the air con.',want:'My air con is broken.',o:[
 ['yes','คุณแนนครับ แอร์เสียครับ','khun naen khráb, ae sǐa khráb','This is where khun shines: with a name, in an office, with someone you don’t know well.'],
 ['close','พี่แนนครับ แอร์เสียครับ','pêe naen khráb, ae sǐa khráb','Pêe Naen is friendly, and will fit once you know each other better.'],
 ['no','แนน แอร์เสีย','naen, ae sǐa','A bare name with no polite ending sounds as if she works for you.']]},
{id:'guard',t:'home',place:'condo',who:'The security guard downstairs',f:['Perhaps five years older than you','You pass him every day'],s:'You’re expecting a parcel.',want:'Is there a parcel for me?',o:[
 ['yes','พี่ครับ มีพัสดุไหมครับ','pêe khráb, mee pád-sà-dù mái khráb?','Pêe treats him as a person first, not a uniform.'],
 ['stiff','คุณครับ มีพัสดุไหมครับ','khun khráb, mee pád-sà-dù mái khráb?','Khun is polite but cool for someone you greet every day.'],
 ['no','ยาม มีพัสดุไหม','yaam, mee pád-sà-dù mái?','Yaam is just the word guard, and calling someone that sounds as if you’re looking down on him.']]},
{id:'child',t:'home',who:'A girl from the flat next door',f:['About six years old','She’s staring at you in the lift'],s:'She smiles, so you say hello and ask her name.',want:'What’s your name?',ask:'What do you call her?',o:[
 ['yes','หนูชื่ออะไรครับ','nǔu chûe à-rai khráb?','Nǔu also means you, when you’re talking to a small child.'],
 ['yes','น้องชื่ออะไรครับ','nóhng chûe à-rai khráb?','Nóhng is friendly for any child you don’t know.'],
 ['stiff','คุณชื่ออะไรครับ','khun chûe à-rai khráb?','She’ll understand, but khun to a six-year-old sounds like an interview.']]},
{id:'fence',t:'home',place:'farm',face:'noi',who:'Nói, who runs the farm stall',f:['Your mother’s age','She calls herself bpâa'],s:'You’ve known her for months, but you haven’t seen her all week.',want:'How are you?',ask:'How do you say “you” to her?',o:[
 ['yes','ป้าน้อยสบายดีไหมครับ','bpâa nói sà-baai-dee mái khráb?','What you call her can stand in for you, so there’s no need for khun at all.'],
 ['stiff','คุณสบายดีไหมครับ','khun sà-baai-dee mái khráb?','Khun is what textbooks teach, but to someone you know well it sounds distant.'],
 ['no','น้อยสบายดีไหม','nói sà-baai-dee mái?','Her bare name leaves out the respect her age deserves.']]},

{id:'goi',t:'work',who:'Gôi, who sits next to you at work',f:['Two years older than you','Everyone calls her Pêe Gôi'],s:'You’re stuck and need a minute of her time.',want:'Can I ask you something?',o:[
 ['yes','พี่ก้อยครับ ขอถามหน่อยครับ','pêe gôi khráb, kǒh tǎam nòi khráb','Two years is enough to make her pêe, and your workmates already call her that.'],
 ['stiff','คุณก้อยครับ ขอถามหน่อยครับ','khun gôi khráb, kǒh tǎam nòi khráb','Khun Gôi suits emails and other departments more than the next desk.'],
 ['no','ก้อย ขอถามหน่อย','gôi, kǒh tǎam nòi','Everyone else says pêe, so her bare name stands out in the wrong way.']]},
{id:'client',t:'work',who:'Sǒm-chaai, a new customer',f:['A bit older than you','This is your first meeting'],s:'He has just come into the meeting room.',want:'Please take a seat.',o:[
 ['yes','คุณสมชายครับ เชิญนั่งครับ','khun sǒm-chaai khráb, choen nâng khráb','Khun plus the first name is the standard polite form in business, and Thais use first names even here.'],
 ['close','พี่สมชายครับ เชิญนั่งครับ','pêe sǒm-chaai khráb, choen nâng khráb','Many customers do become pêe, but it’s better to wait until you know each other.'],
 ['no','สมชาย เชิญนั่งครับ','sǒm-chaai, choen nâng khráb','First names are normal in Thailand, but not without khun or pêe in front.']]},
{id:'intro',t:'work',who:'A room of new customers',f:['Most are older than you','A formal meeting'],s:'It’s your turn to introduce yourself. You begin with where you work.',want:'I work in Bangkok.',ask:'What do you call yourself?',o:[
 ['yes','ผมทำงานที่กรุงเทพครับ','phǒm tam-ngaan têe grung-tâyb khráb','Phǒm is right for a man in any meeting, from the newest member of staff to the boss.'],
 ['close','เราทำงานที่กรุงเทพครับ','rao tam-ngaan têe grung-tâyb khráb','Rao is relaxed and can also mean we, so it’s a little loose for a formal meeting.'],
 ['no','พี่ทำงานที่กรุงเทพครับ','pêe tam-ngaan têe grung-tâyb khráb','Pêe puts you above a room of people older than you.']],fo:[
 ['yes','ดิฉันทำงานที่กรุงเทพค่ะ','dì-chǎn tam-ngaan têe grung-tâyb khâ','Dì-chǎn is the formal way for a woman to say I, and this is the place for it.'],
 ['close','เราทำงานที่กรุงเทพค่ะ','rao tam-ngaan têe grung-tâyb khâ','Rao is relaxed and can also mean we, so it’s a little loose for a formal meeting.'],
 ['no','พี่ทำงานที่กรุงเทพค่ะ','pêe tam-ngaan têe grung-tâyb khâ','Pêe puts you above a room of people older than you.']]},
{id:'teacher',t:'work',who:'Your Thai teacher',f:['Younger than you','She teaches at a language school'],s:'There’s a word on the board you don’t know.',want:'What does this word mean?',o:[
 ['yes','ครูครับ คำนี้แปลว่าอะไรครับ','kruu khráb, kam née bplae wâa à-rai khráb?','Her job matters more than her age, so a younger teacher is still kruu.'],
 ['stiff','อาจารย์ครับ คำนี้แปลว่าอะไรครับ','aa-jaan khráb, kam née bplae wâa à-rai khráb?','Aa-jaan is respectful but a little grand here, as it’s used mostly at universities.'],
 ['no','น้องครับ คำนี้แปลว่าอะไรครับ','nóhng khráb, kam née bplae wâa à-rai khráb?','She may be younger, but calling your teacher nóhng forgets who is teaching.']]},
{id:'lecturer',t:'work',who:'A university lecturer',f:['Older than you','She’s just given a talk'],s:'You go up to her afterwards with a question.',want:'May I ask you something?',o:[
 ['yes','อาจารย์ครับ ขอถามหน่อยครับ','aa-jaan khráb, kǒh tǎam nòi khráb','Aa-jaan is what everybody calls a lecturer, even outside the university.'],
 ['near','ครูครับ ขอถามหน่อยครับ','kruu khráb, kǒh tǎam nòi khráb','Kruu is for school teachers, so it’s kind but not quite her job.'],
 ['no','คุณครับ ขอถามหน่อยครับ','khun khráb, kǒh tǎam nòi khráb','To a lecturer, plain khun leaves out the respect her work earns.']]},
{id:'doctor',t:'work',place:'clinic',face:'ploi',who:'The doctor at the clinic',f:['Younger than you','This is your first visit'],s:'She asks what’s wrong.',want:'I have a sore throat.',o:[
 ['yes','คุณหมอครับ เจ็บคอครับ','khun mǒh khráb, jèb-koh khráb','Khun mǒh is polite for any doctor, whatever their age.'],
 ['yes','หมอครับ เจ็บคอครับ','mǒh khráb, jèb-koh khráb','Plain mǒh is everyday and perfectly respectful.'],
 ['near','พี่ครับ เจ็บคอครับ','pêe khráb, jèb-koh khráb','She won’t be offended, but people use the job here, not the age.'],
 ['no','น้องครับ เจ็บคอครับ','nóhng khráb, jèb-koh khráb','She is younger, but nóhng treats the doctor like a shop assistant.']]},
{id:'nurse',t:'work',place:'hospital',face:'joi',who:'A nurse at the hospital',f:['A few years older than you','She’s walking past'],s:'You need the toilet, and there are no signs.',want:'Where’s the toilet?',o:[
 ['yes','พี่พยาบาลครับ ห้องน้ำอยู่ไหนครับ','pêe pá-yaa-baan khráb, hôhng-náam yùu nǎi khráb?','Pêe plus the job is friendly and clear.'],
 ['yes','คุณพยาบาลครับ ห้องน้ำอยู่ไหนครับ','khun pá-yaa-baan khráb, hôhng-náam yùu nǎi khráb?','Khun plus the job is a touch more formal and just as good.'],
 ['near','หมอครับ ห้องน้ำอยู่ไหนครับ','mǒh khráb, hôhng-náam yùu nǎi khráb?','She may answer with a smile, but she isn’t the doctor.'],
 ['no','ป้าครับ ห้องน้ำอยู่ไหนครับ','bpâa khráb, hôhng-náam yùu nǎi khráb?','She’s only a few years older than you, and bpâa makes her your mother’s age.']]},
{id:'officer',t:'work',place:'immig',face:'wichai',who:'An immigration officer',f:['A bit older than you','In uniform, with a long queue'],s:'He pushes a form across the counter.',want:'Where do I have to sign?',o:[
 ['yes','ขอโทษครับ ต้องเซ็นตรงไหนครับ','kǒh-tôhd khráb. dtông sen dtrong nǎi khráb?','Excuse me and a polite ending are all you need at a counter.'],
 ['yes','พี่ครับ ต้องเซ็นตรงไหนครับ','pêe khráb, dtông sen dtrong nǎi khráb?','Thais often call officials pêe to keep things friendly.'],
 ['stiff','คุณครับ ต้องเซ็นตรงไหนครับ','khun khráb, dtông sen dtrong nǎi khráb?','It’s correct, though it can sound as if you’re about to complain.'],
 ['no','น้องครับ ต้องเซ็นตรงไหนครับ','nóhng khráb, dtông sen dtrong nǎi khráb?','He’s older than you and in charge of your form, so don’t make him your junior.']]},
{id:'change',t:'food',place:'super',face:'fon',who:'The cashier, giving you your change',f:['Younger than you','She says kòhb-khun khâ'],s:'She puts the coins in your hand and smiles.',want:'Thank you.',ask:'How do you thank her?',o:[
 ['yes','ขอบคุณครับ','kòhb-khun khráb','You choose the ending by who is speaking, and you say khráb.'],
 ['close','ขอบคุณ','kòhb-khun','It’s fine from an older customer to a younger cashier, but the ending makes it warmer.'],
 ['no','ขอบคุณค่ะ','kòhb-khun khâ','Khâ is what she says, and copying it is a very common slip for men learning Thai.']],fo:[
 ['yes','ขอบคุณค่ะ','kòhb-khun khâ','Khâ, with a falling tone, goes on statements and thanks.'],
 ['close','ขอบคุณ','kòhb-khun','It’s fine from an older customer to a younger cashier, but the ending makes it warmer.'],
 ['no','ขอบคุณคะ','kòhb-khun khá','Khá, with a high tone, is for questions, so your thanks sounds unfinished.']]},

{id:'hungry',t:'friends',place:'hkitchen',face:'bee',who:'Bee, a close friend',f:['Exactly your age','You talk every day'],s:'The rice still isn’t ready.',want:'I’m hungry.',ask:'What do you call yourself?',o:[
 ['yes','หิวแล้ว','hǐu láew','Between friends you can leave yourself out completely.'],
 ['yes','เราหิวแล้ว','rao hǐu láew','Rao is an easy, friendly way to say I with people your own age.'],
 ['stiff','ผมหิวแล้วครับ','phǒm hǐu láew khráb','It’s polite and correct, but with a close friend it sounds like a meeting.'],
 ['no','พี่หิวแล้ว','pêe hǐu láew','Bee is exactly your age, so pêe sounds as if you’re pulling rank.']]},
{id:'dtay',t:'friends',place:'hliving',face:'dtay',who:'Dtây, an old friend',f:['Exactly your age','You were at school together'],s:'He’s still on your sofa at one o’clock.',want:'Let’s go and eat.',o:[
 ['yes','เต้ ไปกินข้าวกัน','dtây, bpai gin kâaw gan','Same age and close friends, so his name alone is just right.'],
 ['stiff','คุณเต้ ไปกินข้าวกันครับ','khun dtây, bpai gin kâaw gan khráb','So polite that he’ll wonder whether you’re joking or cross.'],
 ['no','น้องเต้ ไปกินข้าวกัน','nóhng dtây, bpai gin kâaw gan','You were in the same class, so nóhng makes him your junior for no reason.']]},
{id:'sister',t:'friends',who:'Bpâeng, your friend’s big sister',f:['Three years older than you','You’ve met a few times'],s:'You’re ordering for the table and it’s her turn.',want:'What would you like to eat?',ask:'How do you say “you” to her?',o:[
 ['yes','พี่แป้งกินอะไรดีครับ','pêe bpâeng gin à-rai dee khráb?','Pêe plus her name can stand in for you, and it’s what Thais do most.'],
 ['stiff','คุณกินอะไรดีครับ','khun gin à-rai dee khráb?','Khun is the word learners reach for, but it keeps a friend’s sister at a distance.'],
 ['no','แป้งกินอะไรดี','bpâeng gin à-rai dee?','She’s older than you, so her bare name needs an invitation first.']]},
{id:'party',t:'friends',who:'Another guest at a party',f:['About your age','You’ve never met'],s:'You’ve been talking for ten minutes and still don’t know each other’s names.',want:'What’s your name?',o:[
 ['yes','คุณชื่ออะไรครับ','khun chûe à-rai khráb?','Two strangers of about the same age is just when khun sounds natural.'],
 ['yes','ชื่ออะไรครับ','chûe à-rai khráb?','You can leave out the you, because you’re looking at them.'],
 ['close','เธอชื่ออะไร','toe chûe à-rai?','Toe is for close friends, and to a stranger it can sound like flirting.']]},
{id:'free',t:'friends',place:'salon',face:'nog',who:'Nóg, who cuts your hair',f:['A few years older than you','A woman you know well'],s:'You’re on the phone, hoping for a haircut today.',want:'Are you free today?',ask:'How do you finish the question?',o:[
 ['yes','พี่นก วันนี้ว่างไหมครับ','pêe nóg, wan-née wâang mái khráb?','The ending depends on you, not on her, so it’s khráb in questions too.'],
 ['close','พี่นก วันนี้ว่างไหม','pêe nóg, wan-née wâang mái?','You know her well enough to get away with it, but the ending keeps it polite.'],
 ['no','พี่นก วันนี้ว่างไหมคะ','pêe nóg, wan-née wâang mái khá?','Khá is a woman’s ending, even when you’re talking to a woman.']],fo:[
 ['yes','พี่นก วันนี้ว่างไหมคะ','pêe nóg, wan-née wâang mái khá?','Questions take khá, with a high tone.'],
 ['close','พี่นก วันนี้ว่างไหม','pêe nóg, wan-née wâang mái?','You know her well enough to get away with it, but the ending keeps it polite.'],
 ['no','พี่นก วันนี้ว่างไหมค่ะ','pêe nóg, wan-née wâang mái khâ?','Khâ, with a falling tone, belongs on statements, so it jars at the end of a question.']]},
{id:'massage',t:'friends',place:'massage',face:'lek',who:'Lég, who does your massage',f:['A few years older than you','You come every week'],s:'She has very strong thumbs.',want:'A bit more gently, please.',o:[
 ['yes','พี่เล็กครับ เบาๆ หน่อยครับ','pêe lég khráb, bao-bao nòi khráb','Pêe plus her name is right for someone a little older you see every week.'],
 ['stiff','คุณครับ เบาๆ หน่อยครับ','khun khráb, bao-bao nòi khráb','You know her name, so plain khun sounds as if you’re annoyed.'],
 ['no','ป้าครับ เบาๆ หน่อยครับ','bpâa khráb, bao-bao nòi khráb','She’s only a few years older than you, and those thumbs are not to be upset.']]}
].map(s=>{for(const k of ['o','fo'])if(s[k])s[k]=s[k].map(([g,th,rom,why])=>({g,th,rom,en:s.want,why}));return s});

// The quick guide on the opening screen: Thai, romanised, when to use it
MORE.whoGuide=[
 ['พี่','pêe','a bit older than you, or you can’t tell'],['น้อง','nóhng','clearly younger than you'],['ป้า','bpâa','a woman about your mother’s age'],['ลุง','lung','a man about your father’s age'],
 ['ยาย','yaai','a woman about your grandmother’s age'],['ตา','dtaa','a man about your grandfather’s age'],['คุณ','khun','business, offices, and strangers about your age'],['ช่าง','châang','anyone who repairs or builds things'],
 ['หมอ','mǒh','doctors'],['ครู','kruu','teachers'],['อาจารย์','aa-jaan','university lecturers'],['เจ๊','jéh','an older woman in a Thai-Chinese shop, if others say it'],['เฮีย','hia','an older man in a Thai-Chinese shop, if others say it; keep the tone flat, as a falling tone makes it a swear word']
].map(([th,rom,en])=>({th,rom,en}));
(MORE.gloss??=[]).push(`
hia|เฮีย|big brother (Thai-Chinese)
aa-jaan|อาจารย์|lecturer; professor
nǔu|หนู|I (a child, or a woman to someone older); you (to a child)
dì-chǎn|ดิฉัน|I (formal, used by women)
mâe-bâan|แม่บ้าน|cleaner; housekeeper
yaam|ยาม|guard
bplae|แปล|mean; translate
ìm|อิ่ม|full (after eating)
ród-may|รถเมล์|bus
bao-bao|เบาๆ|gently
dtǐm|ติ๋ม|Dtǐm (her name)
naen|แนน|Naen (her name)
beem|บีม|Beem (his name)
dtây|เต้|Dtây (his name)
gôi|ก้อย|Gôi (her name)
bpâeng|แป้ง|Bpâeng (her name)
nóg|นก|Nóg (her name)
sǒm-chaai|สมชาย|Sǒm-chaai (his name)`);
// These words have another everyday meaning, so in these lines they are looked up here first.
MORE.whoFirst=`dtaa|คุณตา|grandfather
dtaa|ตาครับ|grandfather
dtaa|ตาคะ|grandfather
lég|พี่เล็ก|Lég (her name)`;
