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
