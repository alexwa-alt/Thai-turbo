// Close sounds (src/46-word-tones.js): real words that differ in one sound English speakers tend to run together, and in nothing else, tone included.
// id -> title, how to tell them apart, sets. A set is: Thai romanised meaning; next word
MORE.closeSounds=Object.entries({
bp:['b, bp and p','b hums from the very start. bp is the p in “spin”: no hum, and no puff of air. p is the p in “pin”: hold a hand to your mouth and you’ll feel the puff.',`บ้า bâa crazy;ป้า bpâa auntie;ผ้า pâa cloth
บ่า bàa shoulder;ป่า bpàa forest;ผ่า pàa cut open
บิด bìd twist;ปิด bpìd close;ผิด pìd wrong
บัตร bàd card;ปัด bpàd swipe (a screen);ผัด pàd stir-fry
เบ็ด bèd fish hook;เป็ด bpèd duck;เผ็ด pèd spicy
ใบ bai leaf;ไป bpai go
บน bon on;ปน bpon mixed in
บอก bòhg tell;ปอก bpòhg peel
บาท bàad baht;ปาด bpàad spread (butter on bread)
บวช bùad become a monk;ปวด bpùad ache
ปัก bpàg stick (something) in;ผัก pàg vegetables
ปา bpaa throw;พา paa take someone somewhere`],
dt:['d, dt and t','d hums from the very start. dt is the t in “stop”: no hum, and no puff of air. t is the t in “top”, with a puff.',`ดำ dam black;ตำ dtam pound;ทำ tam do, make
ดี dee good;ตี dtee hit;ที tee a time, a go
เดา dao guess;เตา dtao stove;เทา tao grey
ดัด dàd bend;ตัด dtàd cut;ถัด tàd next along
ดัง dang loud;ตังค์ dtang money (casual)
ดึง dueng pull;ตึง dtueng tight
เดือน duean month;เตือน dtuean remind; warn
ดอก dòhg flower;ตอก dtòhg hammer in
ดอง dohng pickled;ทอง tohng gold
ตา dtaa eye;ทา taa put on (cream or paint)
ตาย dtaai die;ทาย taai guess (a riddle)
โต dtoh big, grown up;โท toh two, in a phone number`],
gk:['g and k','g is the k in “skin”: no hum, and no puff of air. k is the k in “kin”, with a puff.',`ไก่ gài chicken;ไข่ kài egg
เก่า gào old (for things);เข่า kào knee
ก้าว gâaw a step;ข้าว kâaw rice
กัน gan each other;คัน kan itchy
แก้ gâe fix;แค่ kâe only
กลอง glohng drum;คลอง klohng canal
กาง gaang open out (an umbrella, a tent);คาง kaang chin
กำ gam grip;คำ kam word`],
ng:['ng at the start','This is the end of “sing”, moved to the front of the word. Say “sing-ah”, then leave off the “si”. English ears often take it for n, or miss it altogether.',`งาน ngaan work; party;นาน naan a long time
งอน ngohn sulk;นอน nohn lie down, sleep
งก ngóg stingy;นก nóg bird
งา ngaa sesame; tusk;นา naa rice field
เงา ngao shadow;เอา ao take, want`],
len:['Short and long','The tone and the letters around it stay the same. One vowel is quick, and the other is held about twice as long. In our spelling the long ones have a double letter or an h.',`เข้า kâo go in;ข้าว kâaw rice
ไอ ai cough;อาย aai shy
ใส sǎi clear, see-through;สาย sǎai late
ไทย tai Thai;ทาย taai guess (a riddle)
วัง wang palace;วาง waang put down
ยัง yang still; not yet;ยาง yaang rubber; tyre
ตัก dtàg scoop, serve;ตาก dtàag dry in the sun
ปัก bpàg stick (something) in;ปาก bpàag mouth
ขุด kùd dig;ขูด kùud scrape
สุด sùd the furthest, the most;สูด sùud breathe in
จน jon poor;โจร john robber
สด sòd fresh;โสด sòhd single
หมด mòd used up;โหมด mòhd mode (on a phone)`]}).map(([id,[title,how,l]])=>({id,title,how,sets:l.split('\n').map(s=>s.split(/;(?=[\u0e00-\u0e7f])/).map(w=>{const [,th,rom,en]=w.match(/^(\S+) (\S+) (.+)$/);return {th,rom,en}}))}));
// Meanings of the words the game didn’t have yet.
(MORE.gloss??=[]).push(`
bâa|บ้า|crazy
bàa|บ่า|shoulder
bìd|บิด|twist
bpàd|ปัด|swipe (a screen)
bèd|เบ็ด|fish hook
bpèd|เป็ด|duck
bpon|ปน|mixed in
bpòhg|ปอก|peel
bpàad|ปาด|spread (butter on bread)
bùad|บวช|become a monk
bpàg|ปัก|stick (something) in
dao|เดา|guess
tao|เทา|grey
dàd|ดัด|bend
tàd|ถัด|next along
dtueng|ตึง|tight
dtuean|เตือน|remind; warn
dtòhg|ตอก|hammer in
dohng|ดอง|pickled
toh|โท|two, in a phone number
klohng|คลอง|canal
ngohn|งอน|sulk
ngóg|งก|stingy
ngaa|งา|sesame; tusk
wang|วัง|palace
kùd|ขุด|dig
kùud|ขูด|scrape
sùd|สุด|the furthest, the most
sùud|สูด|breathe in
john|โจร|robber
sòhd|โสด|single
mòhd|โหมด|mode (on a phone)
`);
