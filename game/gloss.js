// CONTENT ONLY. Meanings shown when you tap a word in a romanised line. Row: romanised | Thai | meaning
// The Thai spelling picks the right meaning when two words sound the same (mâi = ไม่ not, or ไหม้ burnt). Names go first.
// Words already in words.js don't need repeating here unless a clearer meaning helps.
const GLOSS = `
nói|ป้าน้อย|Nói (her name)
mài|เจ๊ใหม่|Mài (her name)
níd|พี่นิด|Níd (his name)
daeng|ลุงแดง|Daeng (his name)
dtôhm|ต้อม|Dtôhm (his name)
sǎa|สา|Sǎa (her name)
ploi|พลอย|Ploi (her name)
âaw|อ้าว|oh! (surprise)
ǒh|อ๋อ|oh, I see
óh|โอ้|oh!
poh-dee|พอดี|just right; at just the right time
poh|พอ|enough
loei|เลย|completely; right away (adds emphasis)
yàag|อยาก|want to
má-mûang|มะม่วง|mango
ao|เอา|want; take
têe|ที่|that, which; at
ná|นะ|(softens the sentence: “okay?”, “you know”)
mái|ไหม|(makes it a yes-or-no question)
mái|มั้ย|(makes it a yes-or-no question)
mâi|ไม่|not
mâi|ไหม้|burnt; to burn
mài|ใหม่|new; again
née|นี้|this
nán|นั้น|that
nân|นั่น|that; there
rói|ร้อย|hundred
pan|พัน|thousand
bàad|บาท|baht
kǒhng|ของ|of, belonging to; things
jà|จะ|will; going to
kǒh-tôhd|ขอโทษ|sorry; excuse me
kǒh|ขอ|ask for; may I have
lung|ลุง|uncle
bpâa|ป้า|auntie
yaai|ยาย|grandma
jéh|เจ๊|big sister (Thai-Chinese)
pêe|พี่|older brother or sister; also “I” or “you”
nóhng|น้อง|younger brother or sister; also “you”
mǒh|หมอ|doctor
châang|ช่าง|mechanic; skilled tradesperson
tam|ทำ|do; make; cause
pang|พัง|broken; collapsed
gôh|ก็|also; then; well
gin|กิน|eat
taan|ทาน|eat (polite)
khun|คุณ|you
mòd|หมด|all gone; used up; completely
hâi|ให้|give; let; for someone
yang-ngai|ยังไง|how
à-rai|อะไร|what; something
wan-née|วันนี้|today
yài|ใหญ่|big
yóe|เยอะ|a lot
yóe-yóe|เยอะๆ|lots and lots
chim|ชิม|taste, try (food)
bpen|เป็น|be; also “have” an illness
bâang|บ้าง|some; at all (expects a list or details)
wâa|ว่า|that; think or say that
man|มัน|it
kàad|ขาด|torn; missing
sàg|สัก|just; about
yàang|อย่าง|kind; thing; way
kan|คัน|(counts vehicles, umbrellas and spoons); itchy
châi|ใช่|yes, that’s right
rôem|เริ่ม|start
sǐa|เสีย|broken down; spoiled
dtâng-dtàe|ตั้งแต่|since
mûea-rài|เมื่อไหร่|when
mûea-rài|เมื่อไร|when
khá|คะ|(polite ending, used by women)
khá|ค่ะ|(polite ending, used by women)
khâ|ค่ะ|(polite ending, used by women)
khráb|ครับ|(polite ending, used by men)
jèb|เจ็บ|hurt; sore
bpùad|ปวด|ache
hâa-sìb|ห้าสิบ|fifty
yêe-sìb|ยี่สิบ|twenty
sìb|สิบ|ten
nùeng|หนึ่ง|one
sèe|สี่|four
hâa|ห้า|five
hòg|หก|six
jèd|เจ็ด|seven
bpàed|แปด|eight
gâo|เก้า|nine
bai|ใบ|(counts bags, containers, lanterns and leaves)
lûug|ลูก|(counts round things such as fruit); also “child”, “dear”
fohng|ฟอง|(counts eggs)
wěe|หวี|comb; bunch of bananas
hǔa|หัว|head; (counts heads of garlic)
dtua|ตัว|body; (counts animals)
gam|กำ|bunch; handful
chaam|ชาม|bowl
kùad|ขวด|bottle
gâew|แก้ว|glass; cup
tûay|ถ้วย|cup
jaan|จาน|plate
sên|เส้น|(counts long thin things, such as ropes and tyres)
gôhn|ก้อน|lump; (counts solid blocks)
gòhn|ก้อน|lump; (counts solid blocks)
an|อัน|(counts small objects)
chín|ชิ้น|piece
méd|เม็ด|(counts pills and seeds)
múan|ม้วน|roll
pàen|แผ่น|sheet
lêm|เล่ม|(counts candles, knives and books)
dòhg|ดอก|(counts flowers, sticks of incense and keys)
puang|พวง|bunch; garland
pěun|ผืน|(counts cloth and flags)
pǔen|ผืน|(counts cloth and flags)
grà-bòhg|กระบอก|tube; (counts torches)
tǔng|ถุง|bag
kûu|คู่|pair
dtàe|แต่|but
yang|ยัง|still; yet
dtrong|ตรง|at (an exact spot); straight
nǎi|ไหน|where; which
lom|ลม|wind
raeng|แรง|strong; strength
kûen|ขึ้น|go up; more and more
rûeay-rûeay|เรื่อยๆ|steadily; continuously
tâa|ถ้า|if
gwàa|กว่า|more than; (gwàa jà = by the time)
tǔeng|ถึง|reach; arrive; until
nùeay|เหนื่อย|tired; tiring
lâo|เล่า|tell (a story)
fang|ฟัง|listen
nòi|หน่อย|a little; please (softens a request)
nói|น้อย|a little; few
sì|สิ|(urges someone on: “go on!”)
gòed|เกิด|happen; be born
gǔay-dtǐaw|ก๋วยเตี๋ยว|noodle soup
gaa-fae|กาแฟ|coffee
tian|เทียน|candle
chûeag|เชือก|rope
grà-sòhb-saai|กระสอบทราย|sandbag
grà-sòhb|กระสอบ|sack
fai-chǎai|ไฟฉาย|torch
rôm|ร่ม|umbrella
kâo|เข้า|enter; come in
kǎo|เขา|he; she; they
káo|เขา|he; she; they
nai|ใน|in; inside
dûay-gan|ด้วยกัน|together
dûay|ด้วย|too; with; using
gan|กัน|together; each other
kòhb-khun|ขอบคุณ|thank you
kòhb-jai|ขอบใจ|thank you (to someone younger)
kǎeng-raeng|แข็งแรง|strong; sturdy
doem|เดิม|the original; the one before
ìig|อีก|again; more
ngaan-wád|งานวัด|temple fair
wád|วัดไข้|measure; take a temperature
wád|วัด|temple
dtông|ต้อง|must; have to
dtriam|เตรียม|prepare
chûay|ช่วย|help; please
gèng|เก่ง|good at it; clever
prûng-née|พรุ่งนี้|tomorrow
mûea-waan|เมื่อวาน|yesterday
hǎa|หา|look for; go and see
sòng|ส่ง|send; deliver
khon|คน|person; people
yûng|ยุ่ง|busy
krób|ครบ|complete; all there
nám-súb|น้ำซุป|broth
ród-châad|รสชาติ|taste; flavour
bplàeg-bplàeg|แปลกๆ|a bit strange
bplàeg|แปลก|strange
à-ròi|อร่อย|delicious
ród|รถ|car; vehicle
ród|รด|water (plants)
sèd|เสร็จ|finished
toh|โทร|phone; ring up
lǎng|หลัง|back; behind; after
paa|พา|take (someone somewhere)
pûud|พูด|speak
kôi|ค่อย|(with mâi: hardly, not very)
wǎi|ไหว|be able to manage (physically)
taen|แทน|instead; on someone’s behalf
pág|พัก|rest; stay
wan|วัน|day
hǎai|หาย|get better; disappear
yùu|อยู่|be (somewhere); stay; still doing
jàd|จัด|arrange; set up
dâai-yin|ได้ยิน|hear
dâai|ได้|can; get
kuen-née|คืนนี้|tonight
kuen|คืน|night; give back
rêeb|รีบ|hurry
glàb|กลับ|go back; return
râi-naa|ไร่นา|farm; fields
fáa|ฟ้า|sky; blue
mûed|มืด|dark
gam-lang|กำลัง|in the middle of doing
gòhn|ก่อน|before; first
chôhg-dee|โชคดี|lucky; good luck
tòe|เถอะ|let’s; go on
rǒe|เหรอ|really?; is that so?
lǔea|เหลือ|left over; remaining
níd-diaw|นิดเดียว|just a tiny bit
níd-nòi|นิดหน่อย|a little bit
têe-sùd|ที่สุด|the most
túg|ทุก|every
túg-wan|ทุกวัน|every day
bprîaw|เปรี้ยว|sour
wǎan|หวาน|sweet
kem|เค็ม|salty
pèd|เผ็ด|spicy; hot
sài|ใส่|put in; add; wear
long|ลง|go down
próh|เพราะ|because; lovely (of a sound)
bplùug|ปลูก|plant; grow
yàa|อย่า|don’t
luem|ลืม|forget
duean|เดือน|month; moon
wái|ไว้|keep; leave in place
dàed|แดด|sunshine
tà-nǒn|ถนน|road
waang|วาง|put down; place
bon|บน|on; on top of
sòd|สด|fresh
lá-ìad|ละเอียด|fine; in detail
gì-loh|กิโล|kilo
lá|ละ|per; each
tâo-rài|เท่าไหร่|how much
tâo-rài|เท่าไร|how much
bèeb|บีบ|squeeze
tohn|ทอน|give change
ngoen|เงิน|money
dtâng|ตั้ง|set up; put (on the stove)
dtam|ตำ|pound (in a mortar)
kâang|ข้าง|beside; side
hàn|หั่น|slice
chái|ใช้|use
plíg|พลิก|flip; turn over
dtàg|ตัก|scoop; ladle
dtoem|เติม|top up; add more
rá-wang|ระวัง|be careful
dǐaw|เดี๋ยว|in a moment; or else
gaeng|แกง|curry
lǔam|หลวม|loose
bplìan|เปลี่ยน|change
boe|เบอร์|number; size
glòhng|กล่อง|box
sà-dtáad|สตาร์ท|start (an engine)
sà-dtáad|สตาร์ต|start (an engine)
dtìd|ติด|catch, start; stuck
nám-man|น้ำมัน|oil; petrol
krûeang|เครื่อง|engine; machine
taang|ทาง|way; road
phǒm|ผม|I (used by men); hair
glua|กลัว|be afraid
aa-hǎan|อาหาร|food
kâi|ไข้|fever
lúg|ลุก|get up; stand up
kôh-táao|ข้อเท้า|ankle
yóg|ยก|lift
nàg|หนัก|heavy
ong|องค์|(counts stupas and Buddha images)
kráng|ครั้ง|time; occasion
jùd|จุด|light (a flame); point
wâi|ไหว้|pay respects (palms together)
prá|พระ|monk; Buddha image
sǐang|เสียง|sound; voice
nâa|หน้า|front, in front of; face; next
nâa|น่า|worth; -able
dtaam|ตาม|along; follow
cháo|เช้า|morning
dtohn-yen|ตอนเย็น|evening
dtohn-née|ตอนนี้|now
dtohn|ตอน|when; part of the day
yen|เย็น|cool; evening
roh|รอ|wait
rao|เรา|we; I
gèe|กี่|how many
daeng|แดง|red
gàb|กับ|with; and
láe|และ|and
rǔe|หรือ|or
bplào|เปล่า|or not; empty
jing|จริง|true; real
jing-jing|จริงๆ|really; truly
tam-mai|ทำไม|why
krai|ใคร|who
yàang-née|อย่างนี้|like this
yàang-nán|อย่างนั้น|like that
bàeb-née|แบบนี้|like this
an-née|อันนี้|this one
têe-nêe|ที่นี่|here
têe-nǎi|ที่ไหน|where
dtrong-née|ตรงนี้|right here
kon|คน|person; people
kâw-jai|เข้าใจ|understand
kâo-jai|เข้าใจ|understand
kít|คิด|think
chôhb|ชอบ|like
yùd|หยุด|stop
bpìd|ปิด|close; turn off
bpòed|เปิด|open; turn on
hěn|เห็น|see
jam|จำ|remember
rîag|เรียก|call
rîak|เรียก|call
chûe|ชื่อ|name; be called
tăam|ถาม|ask
tǎam|ถาม|ask
dtòhb|ตอบ|answer
bâan|บ้าน|home; house
láew-gan|แล้วกัน|then (settling on something)
dâai-loei|ได้เลย|go ahead; of course
mâi-bpen-rai|ไม่เป็นไร|never mind; it’s fine
bpen-rai|เป็นไร|what’s wrong; (mâi bpen-rai = never mind)
dtòh|ต่อ|continue; haggle; per
raa-kaa|ราคา|price
ród|รถ|car; traffic
ród-fai-fáa|รถไฟฟ้า|the Skytrain; electric train
bprà-maan|ประมาณ|about; roughly
séd|เสร็จ|finished
lék|เล็ก|small
nít|นิด|a little
níd|นิด|a little
reo|เร็ว|fast
cháa|ช้า|slow
ngâai|ง่าย|easy
yâag|ยาก|difficult
sà-baai|สบาย|comfortable; well
sà-baai-dee|สบายดี|well; fine
dee-jai|ดีใจ|glad
sǐa-jai|เสียใจ|sad; sorry
bpen-hùang|เป็นห่วง|worry about
dtòg-jai|ตกใจ|startled
dtòg-long|ตกลง|agreed; okay
nâe-jai|แน่ใจ|sure
nâe-nohn|แน่นอน|certainly
gà|กะ|with; and
jâ|จ้ะ|(warm, friendly ending)
já|จ๊ะ|(warm, friendly ending to a question)
jâa|จ้า|(warm, friendly ending)
nâ|น่า|(coaxing ending: “come on”)
là|ล่ะ|(“and what about…?”)
lâ|ล่ะ|(“and what about…?”)
ngán|งั้น|in that case
sâb|ทราบ|know (polite)
sâab|ทราบ|know (polite)
maa-ná|มานะ|Maa-ná (his name)
sà-wàd-dee|สวัสดี|hello
ráb|รับ|take; accept; would like
sà-maa-chíg|สมาชิก|member
choen|เชิญ|please (inviting someone)
nâng|นั่ง|sit; ride
bàeb|แบบ|style; type
johng|จอง|book; reserve
sǒn-jai|สนใจ|interested in
gaa-fae-yen|กาแฟเย็น|iced coffee
chaa-yen|ชาเย็น|Thai iced tea
nám-sôm|น้ำส้ม|orange juice
saen-wíd|แซนด์วิช|sandwich
kâaw-pàd|ข้าวผัด|fried rice
bia|เบียร์|beer
rǐan|เหรียญ|coin
joe|เจอ|meet; find
sà-yǎam|สยาม|Siam (the interchange station)
hǒhm|หอม|smells nice
kom|คม|sharp
goen|เกิน|too much; over
kâang-kâang|ข้าง|the sides
dtàd|ตัด|cut
glâi|ใกล้|near
nêe|นี่|here; this
waai-faai|ไวไฟ|wifi
gûng|กุ้ง|prawn
tùa|ถั่ว|nuts; beans
doen|เดิน|walk
hôhng|ห้อง|room; flat
dtùeg|ตึก|building
nád|นัด|make an appointment
kâang-bon|ข้างบน|upstairs; above
sáai|ซ้าย|left
kâam|ข้าม|cross
kwǎa|ขวา|right (side)
say-wên|เซเว่น|7-Eleven
sěe|สี|colour
dam|ดำ|black
krûeng|ครึ่ง|half
tòhd|ถอด|take off
lòh|หล่อ|handsome
paai-nai|ภายใน|within
tǎew|แถว|row; area; loaf (counting word)
pǎeng|แผง|market stall; strip (of pills)
dtûu-yen|ตู้เย็น|fridge
taa|ทา|put on; rub on; paint
dùem|ดื่ม|drink
kǎen|แขน|arm
sohng|ซอง|sachet; envelope
gòd|กด|press
gròhg|กรอก|fill in
fàag|ฝาก|leave with someone; deposit; bring as a gift
ang-grìd|อังกฤษ|England; English
naa-tee|นาที|minute
sǎam-sìb|สามสิบ|thirty
bpuu|ปู|crab; lay out, spread
dtem|เต็ม|full
nǎao|หนาว|cold (feeling cold)
nohn|นอน|lie down; sleep
châe|แช่|soak
táao|เท้า|foot
tai|ไทย|Thai
chûa-mohng|ชั่วโมง|hour
kǎa|ขา|leg
chád|ชัด|clear
àyg-gà-sǎan|เอกสาร|document
kǐan|เขียน|write
râeg|แรก|first
chôhng|ช่อง|counter; window
òhg|ออก|come out
jàg-grà-yaan|จักรยาน|bicycle
mohng|โมง|o’clock
aa-tíd|อาทิตย์|week
èg|เอก|Èg (the plumber’s name)
hǐu|หิว|hungry
hǒh|โห|wow
jang|จัง|so; really (adds feeling)
koh|คอ|neck
bpìag|เปียก|wet
lǎi|ไหล|flow
nâa-dtàang|หน้าต่าง|window
púen|พื้น|floor
jàag|จาก|from
dtâi|ใต้|under
hôhng-nohn|ห้องนอน|bedroom
táng|ทั้ง|whole; all
àang|อ่าง|basin
pay-daan|เพดาน|ceiling
krûeang-ság-pâa|เครื่องซักผ้า|washing machine
ùn|อุ่น|warm; warm up
lég|เล็ก|small
làb|หลับ|asleep
nûm|นุ่ม|soft
fai|ไฟ|light; fire; electricity
yêe-sìb|ยี่สิบ|twenty
sèe-sìb|สี่สิบ|forty
hòg-sìb|หกสิบ|sixty
jèd-sìb|เจ็ดสิบ|seventy
bpàed-sìb|แปดสิบ|eighty
gâo-sìb|เก้าสิบ|ninety
èd|เอ็ด|one (at the end of a number)
chéd|เช็ด|wipe
nǔea|เหนือ|above; north
rûub|รูป|picture
kíd|คิด|think
dtôn|ต้น|(counting word for plants)
tam-ngaan|ทำงาน|work
grung-tâyb|กรุงเทพ|Bangkok
mùu-bâan|หมู่บ้าน|village
jíab|ป้าเจี๊ยบ|Jíab (her name)
dtǐm|ป้าติ๋ม|Dtǐm (her name)
góhf|กอล์ฟ|Góhf (his name)
han-lǒh|ฮัลโหล|hello (on the phone)
ság|ซัก|wash (clothes)
pǒm|ผม|I (used by men); hair
kohn-doh|คอนโด|condo; block of flats
dtûu|ตู้|cupboard; cabinet
glôhng|กล้อง|camera
mûea-kuen|เมื่อคืน|last night
glìn|กลิ่น|smell
gèb|เก็บ|put away; keep
wan-sǎo|วันเสาร์|Saturday
dtòg|ตก|fall
ay|เอ|the letter A
bee|บี|the letter B
roh-bpoh-poh|รปภ.|security guard (short for the full title)
rá-biang|ระเบียง|balcony
gòhd|กอด|hug
yung|ยุง|mosquito
bin|บิล|bill
fùn|ฝุ่น|dust
lûug-káa|ลูกค้า|customer
àan|อ่าน|read
nǎng-sǔe|หนังสือ|book
jai-yen-yen|ใจเย็นๆ|calm down; take it easy
sěe-kǎaw|สีขาว|white
sěe-chom-puu|สีชมพู|pink
chom-puu|ชมพู|pink
óhy|โอ๊ย|ow!
dtâng-jai|ตั้งใจ|mean to; do on purpose
gâe|แก้|treat; fix
ngîab|เงียบ|quiet
ngîab-ngîab|เงียบๆ|quietly; be quiet
dang|ดัง|loud
ayng|เอง|self; (it’s) me, it’s you
yin-dee|ยินดี|glad to
dtôhn-ráb|ต้อนรับ|welcome
chuan|ชวน|invite
kong|คง|probably
pìd|ผิด|wrong
wan-lǎng|วันหลัง|another day; next time
ôh-hǒh|โอ้โห|wow; goodness
kâang-lâang|ข้างล่าง|below; downstairs
rûeang|เรื่อง|matter; story
gròhd|โกรธ|angry
lôhng|โล่ง|bare; empty and open
dtàeng|แต่ง|decorate
wan-ngaan|วันงาน|the day of the party
dtôm|ต้ม|boil
jóhg|โจ๊ก|rice porridge
reo-reo|เร็วๆ|quickly; soon
tîaw|เที่ยว|go out; visit for fun
aa-gàad|อากาศ|air; weather
wee-sâa|วีซ่า|visa
pôeng|เพิ่ง|only just
kún-kún|คุ้นๆ|rather familiar
tây|เท่|cool; stylish
free|ฟรี|free of charge
sà-nùg|สนุก|fun
áy|เอ๊ะ|huh? hang on
róhng-playng|ร้องเพลง|sing
chǎn|ฉัน|I (used mostly by women)
yáai|ย้าย|move (house)
gaan|การ|(turns an action into a noun, like “-ing”)
kwaam|ความ|(turns a quality into a noun, like “-ness”)
mûea|เมื่อ|when (for the past)
kue|คือ|is; that is
pûea|เพื่อ|in order to; for
chên|เช่น|for example
tam-hâi|ทำให้|make; cause
àad|อาจ|might
àad-jà|อาจจะ|might
jon|จน|until; so much that
toe|เธอ|she; you (to someone close)
dèg|เด็ก|child
mǔean|เหมือน|like; the same as
mǔean-gan|เหมือนกัน|too; the same
koei|เคย|have done before; used to
baang|บาง|some
baang-tee|บางที|maybe; sometimes
baang-kráng|บางครั้ง|sometimes
kam|คำ|word
lǎai|หลาย|several; many
sìng|สิ่ง|thing
ùen|อื่น|other; else
kuan|ควร|should
mueang|เมือง|town; city
jai|ใจ|heart; mind
chee-wíd|ชีวิต|life
pûean|เพื่อน|friend
mohng|มอง|look at
rág|รัก|love
pôh|พ่อ|father
mâe|แม่|mother
dtòh-bpai|ต่อไป|next; from now on
sǎm-kan|สำคัญ|important
sǎm-ràb|สำหรับ|for
paa-sǎa|ภาษา|language
rian|เรียน|study; learn
rúu-sùeg|รู้สึก|feel
tâo-nán|เท่านั้น|only; that’s all
dtông-gaan|ต้องการ|want; need
mue|มือ|hand
sǔung|สูง|tall; high
dtà-lòhd|ตลอด|all the time; all the way
lûeag|เลือก|choose
pá-yaa-yaam|พยายาม|try hard
bprà-tâyd|ประเทศ|country
oh-gàad|โอกาส|chance
rúu-jàg|รู้จัก|know (a person or place)
kruu|ครู|teacher
próhm|พร้อม|ready
ròhg|หรอก|(softens a “no”: “not really”)
gae|แก|he; she; you (casual)
aa-yú|อายุ|age
gìaw-gàb|เกี่ยวกับ|about
chûea|เชื่อ|believe
rohng-rian|โรงเรียน|school
dtàe-lá|แต่ละ|each
doen-taang|เดินทาง|travel
nâ|น่ะ|(points at something you both know: “you know, that one”)
jam-bpen|จำเป็น|necessary
yuen|ยืน|stand
bpan-hǎa|ปัญหา|problem
sǒhn|สอน|teach
playng|เพลง|song
yím|ยิ้ม|smile
sàd|สัตว์|animal
jòb|จบ|end; finish
tan-tee|ทันที|at once
dtua-ayng|ตัวเอง|oneself
krôhb-krua|ครอบครัว|family
sà-mǒe|เสมอ|always
hàyd-pǒn|เหตุผล|reason
wîng|วิ่ง|run
hǔa-róh|หัวเราะ|laugh
kíd-tǔeng|คิดถึง|miss (someone)
bùea|เบื่อ|bored; fed up
bpòg-gà-dtì|ปกติ|normal; normally
gùeab|เกือบ|almost
kâe|แค่|only; just
dtùen-dtên|ตื่นเต้น|excited
chûang-née|ช่วงนี้|these days
faen|แฟน|boyfriend, girlfriend, partner
nôhg-jàag|นอกจาก|apart from
rá-wàang|ระหว่าง|between; during
sǎai|สาย|line; route; late
dtaa|ตา|eye; grandfather
dtee|ตี|hit; beat (a drum); o’clock (1 to 5 in the morning)
bpaa|ปา|throw; (bplaa without the l: fish)
bpám|ปั๊ม|petrol station; pump; stamp (a document)
bpàn|ปั่น|blend; cycle (a bicycle)
duang|ดวง|fortune; luck; (counts lights, stars and stamps)`;
