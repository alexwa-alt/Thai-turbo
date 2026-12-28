// CONTENT ONLY. Everything here was written without a native speaker's check.
// Symbols in teaching order: the 24 in the live game, ten more, then ten after that. char|sound
const SYMS=`ม|m
า|aa
น|n
ก|g
ี|ee
ด|d
ป|bp
ล|l
ต|dt
ไ|ai
่|tone mark 1
ร|r
ย|y
อ|oh, or silent
้|tone mark 2
ง|ng
บ|b
ว|w; ua
เ|ay
ข|k (rising group)
แ|ae
ู|uu
ส|s
ห|h
ั|a (short)
ท|t (as in “top”)
็|shortens the vowel
ค|k
ะ|a (short, at the end)
จ|j
ใ|ai
ิ|i (short)
ื|ue
พ|p (as in “pot”)
ช|ch
ำ|am
ุ|u (short)
ผ|p (rising group)
โ|oh
ึ|ue (short)
ถ|t (rising group)
์|silences a letter
ณ|n (rarer)
ธ|t (rarer)`.split('\n').map(l=>l.split('|'));
// How much of everyday written Thai you can read in full at each stage (counted from the Thai National Corpus word list).
const COVER={24:34,34:73,44:91};
const NEWTIPS={'ั':'A small curl above. Short “a” in the middle of a syllable: ห้าม has long aa, รัก (love) has this one.','ท':'A loop, then a tall hump. “t” with a puff of air, unlike ต.','็':'A tiny figure above the letter. It makes the vowel short: เย็น.','ค':'Like ด, but its loop faces right, at the foot of the curl. A “k” sound.','ะ':'Two small loops after the letter. A short, clipped “a”.','จ':'One loop in the middle and a round back. “j”.','ใ':'Says “ai”, just like ไ, but starts with a curl. Only about twenty words use it.','ิ':'A smooth cap above. Short “i”. With a tick it becomes ี, the long one.','ื':'The cap with two ticks. “ue”: say “ee” with your lips spread, tongue further back.','พ':'Like a “w” with a loop. “p” with a puff of air.'};
// Signs: Thai | sounds | meaning | place picture | look (w wood, m metal, n neon, r red, b blue, g green) | two wrong readings
const ROUNDS=[
{n:['ั','ท'],s:`ทางออก|taang-òhg|exit|bts|g|taang-kâo,dtaang-ngóhg
ทางเข้า|taang-kâo|entrance|mall|g|taang-kâang,taa-ngâo
บางนา|baang-naa|Bang Na, a district|bts|b|bpaang-maa,baan-ngaa
ทางลง|taang-long|way down|bts|g|taang-ngong,baang-lom
ทองหล่อ|tohng-lòh|Thong Lo, a BTS stop|bts|b|dtohng-sòh,tohng-lâo
สั่งที่นี่|sàng têe-nêe|order here|cafe|w|sòng têe-nâi,sàng dtêe-mêe`},
{n:['็','ค','ะ'],s:`เย็น|yen|cold; iced|cafe|n|yeen,bpen
เอกมัย|àyg-gà-mai|Ekkamai, a BTS stop|bts|b|òhg-gà-nai,àyg-dtà-mai
ลดราคา|lód raa-kaa|sale; prices reduced|mall|r|bòd raa-daa,lód laa-gaa
ระวัง|rá-wang|be careful|mall|r|lá-waan,rá-ngang
รับสมัครงาน|ráb sà-màg ngaan|staff wanted|cafe|r|rág sà-màn ngaay,láb sà-bpàg ngaan
นมเย็น|nom-yen|iced pink milk|cafe|n|mon-yen,nom-len`},
{n:['จ','ใ','ิ'],s:`เปิด|bpòed|open|cafe|g|bpìd,bòed
ปิด|bpìd|closed|cafe|r|bpòed,bìd
จ่ายเงิน|jàai-ngoen|pay here|super|b|dàai-ngoen,jàai-yoen
ห้ามจอด|hâam jòhd|no parking|condo|r|hâam dòhd,nâam jòhd
ใส่ไข่|sài kài|with an egg|food|w|sài gài,lài kài
คลินิก|klí-nìg|clinic|pharm|n|glì-nìm,klí-bpìg`},
{n:['ื','พ'],s:`พักเที่ยง|pág-tîang|closed for lunch|bank|r|pàg-dtîang,mág-tîang
ระวังลื่น|rá-wang lûen|slippery floor|super|r|rá-wang lîin,lá-wang rûen
พระราม|prá-raam|Rama: roads and bridges named after kings|bts|b|pá-laam,prá-raan
เนื้อย่าง|núea yâang|grilled beef|food|w|mǔu yâang,núea yaang
เมืองไทย|mueang tai|Thailand|market|n|mueang tay,meeang tai
อาหารพร้อมทาน|aa-hǎan próhm taan|ready to eat|super|b|aa-hǎan dtóhm taan,aa-yǎan próhm naan`}];
// Two people outside a flat door. thai|sounds|meaning. "/" starts a new speaker's line.
const TALE=[['w',"ขอโทษ|kǒh-tôhd|sorry; excuse me,ครับ|khráb|(polite ending),อ้าว|âaw|oh!,คุณ|khun|you,นี่|nêe|(it is) here,เอง|ayng|yourself: “it’s you!”","Excuse me. Oh, it’s you!"],
['y',"กล่อง|glòhng|box,นี้|née|this,ของ|kǒhng|belonging to,ใคร|krai|who","Whose box is this?"],
['w',"ผม|phǒm|I,ไม่|mâi|not,รู้|rúu|know,แต่|dtàe|but,มัน|man|it,หนัก|nàg|heavy,มาก|mâag|very","I don’t know, but it’s very heavy."],
['y',"เปิด|bpòed|open,ดู|duu|look,ได้|dâai|can,ไหม|mái|(yes-or-no question)","Can we open it and look?"],
['w',"ได้|dâai|can,เลย|loei|go right ahead,ใน|nai|in,กล่อง|glòhng|box,มี|mee|there is,อะไร|à-rai|what","Go ahead. What’s in the box?"],
['y',"มี|mee|there is,โคมไฟ|kohm-fai|lantern,กับ|gàb|and; with,หมอน|mǒhn|pillow,ของ|kǒhng|belonging to,คุณ|khun|you,หรือเปล่า|rǔe bplàao|or not?","A lantern and a pillow. Are they yours?"],
['w',"ไม่ใช่|mâi châi|no; it isn’t,เรา|rao|we,ไป|bpai|go,ถาม|tǎam|ask,ชั้น|chán|floor,บน|bon|above,ก่อน|gòhn|first","No. Let’s ask upstairs first."]].map(([p,w,e])=>({p,en:e,w:w.split(',').map(x=>x.split('|'))}));
// Careful speech -> everyday speech. th, rom, fast th, fast rom, meaning, word that changes [careful, fast, a wrong one], note
const FAST=`ไปด้วยกันไหม|bpai dûay-gan mái|ไปด้วยกันมะ|bpai dûay-gan má|Want to come along?|mái,má,ná|Between friends, ไหม is often cut down to a quick má.
ไปแล้วนะ|bpai láew ná|ไปละนะ|bpai lá ná|I’m off now.|láew,lá,lǎe|แล้ว is one of the commonest words in Thai, so it wears down to lá.
กินข้าวหรือยัง|gin kâaw rǔe yang|กินข้าวยัง|gin kâaw yang|Have you eaten yet?|rǔe yang,yang,yàang|rǔe simply disappears. The question is still clear from yang.
จริงหรือเปล่า|jing rǔe bplàao|จริงป่ะ|jing bpà|Really?|rǔe bplàao,bpà,bpai|Three syllables become one: rǔe goes, and bplàao shrinks to bpà.
เขาไม่อยู่|kǎo mâi yùu|เค้าไม่อยู่|káo mâi yùu|She isn’t in.|kǎo,káo,kâo|Written with a rising tone, but nearly always said high and short: káo.
ทำอย่างไรดี|tam yàang-rai dee|ทำไงดี|tam ngai dee|What should we do?|yàang-rai,ngai,nai|yàang-rai is for writing. In between is yang-ngai; at speed only ngai is left.
อะไรนะ|à-rai ná|ไรนะ|rai ná|Sorry, what was that?|à-rai,rai,krai|A weak first syllable is the first thing to go.
อย่างนี้ก็ได้|yàang-née gôh dâai|งี้ก็ได้|ngée gôh dâai|Like this is fine too.|yàang-née,ngée,née|The ng at the end of yàang jumps onto née, and the rest drops off.
ไปกับใคร|bpai gàb krai|ไปกะใคร|bpai gà krai|Who are you going with?|gàb,gà,gôh|gàb loses its final b and its vowel gets shorter.
ไม่มีสตางค์|mâi mee sà-dtaang|ไม่มีตังค์|mâi mee dtang|I haven’t got any money.|sà-dtaang,dtang,dtaang|The weak first syllable goes, and the long vowel turns short.
มีปลาสองตัว|mee bplaa sǒng dtua|มีปาสองตัว|mee bpaa sǒng dtua|There are two fish.|bplaa,bpaa,bpâa|In relaxed speech l and r often vanish after another consonant. Context tells you it’s a fish.
ใกล้ถึงแล้ว|glâi tǔeng láew|ใก้ถึงละ|gâi tǔeng lá|Nearly there.|glâi,gâi,gài|Two changes at once: the l of glâi, and láew becoming lá.
เรียนมหาวิทยาลัย|rian mà-hǎa-wít-tá-yaa-lai|เรียนมหาลัย|rian mà-hǎa-lai|I’m at university.|mà-hǎa-wít-tá-yaa-lai,mà-hǎa-lai,mà-hǎa-chai|Long formal words get everyday short forms that everyone uses.
ขอบคุณครับ|kòhb-khun khráb|ขอบคุณคับ|kòhb-khun kháb|Thank you.|khráb,kháb,khâ|The r goes. You’ll even see คับ written like this in messages.`.split('\n').map(l=>{const [th,rom,fth,from,en,gap,note]=l.split('|');return {th,rom,fth,from,en,gap:gap.split(','),note}});
// Tones: m mid, l low, f falling, h high, r rising
const TONES={m:['Mid','stays level',[[0,.5],[1,.44]]],l:['Low','starts low and sinks a little',[[0,.3],[1,.12]]],f:['Falling','climbs to a peak, then drops',[[0,.72],[.3,.95],[1,.12]]],h:['High','drifts up and ends high',[[0,.62],[.4,.66],[1,.96]]],r:['Rising','dips, then climbs',[[0,.3],[.4,.1],[1,.88]]]};
// Families of words that differ only (or almost only) in tone. th rom tone meaning
const FAMS=`มา maa m come;ม้า máa h horse;หมา mǎa r dog
ข่าว kàao l news;ข้าว kâaw f rice;ขาว kǎao r white
เสื่อ sùea l mat;เสื้อ sûea f shirt;เสือ sǔea r tiger
ไกล glai m far;ใกล้ glâi f near
ใหม่ mài l new;ไม่ mâi f not;ไม้ mái h wood
ไข่ kài l egg;ไข้ kâi f fever
นา naa m rice field;หน้า nâa f face;หนา nǎa r thick;น้า náa h aunt (mum’s younger sister)
เก่า gào l old;เก้า gâo f nine
ปา bpaa m throw;ป่า bpàa l forest;ป้า bpâa f auntie
พอ poh m enough;พ่อ pôh f father`.split('\n').map(l=>l.split(';').map(x=>{const [th,rom,t,...en]=x.split(' ');return {th,rom,t,en:en.join(' ')}}));
