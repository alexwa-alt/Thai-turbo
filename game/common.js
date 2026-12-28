// CONTENT ONLY. The commonest everyday words, which belong to no single place. Taught in small sets, each word inside a phrase.
// Set: a title (what the words let you do), then word rows exactly as in words.js: id|Thai|romanised|English|counting word|example|romanised|English|note
// COMMON_GLOSS: extra meanings for tapped words in these examples: romanised|Thai|meaning
const COMMON_SETS={
'Saying when':`
c_poeng|เพิ่ง|pôe{ng:ง}|only just||ผมเพิ่งกินข้าวครับ|phǒm pôeng gin kâaw khráb|I’ve only just eaten.|It goes before the action: pôeng maa, just arrived.
c_diaw|เดี๋ยว|{d:ด}ǐaw|in a moment; or else||เดี๋ยวโทรกลับนะครับ|dǐaw toh glàb ná khráb|I’ll call you back in a moment.|In a warning it means “or else”: dǐaw dtòg, or it’ll fall.
c_dtohnnee|ตอน/นี้|{dt:ต}oh{n:น}-{n:น}ée|now||ตอนนี้อยู่ที่ไหน|dtohn-née yùu têe-nǎi|Where are you now?|
c_mueagee|เมื่อ/กี้|{m:ม}ûea-{g:ก}êe|just now; a moment ago||เมื่อกี้ใครโทรมา|mûea-gêe krai toh maa|Who rang just now?|Only for what has already happened.
c_gohn|ก่อน|{g:ก}òh{n:น}|first; before||ขอคิดดูก่อนนะครับ|kǒh kíd duu gòhn ná khráb|Let me think about it first.|A polite way to leave a stall without buying.
c_teelang|ที/หลัง|tee-lǎ{ng:ง}|later; afterwards||กินก่อน จ่ายทีหลัง|gin gòhn, jàai tee-lǎng|Eat first, pay later.|`,
'Saying whether it’s done':`
c_yang|ยัง|{y:ย}a{ng:ง}|still; not yet||ยังไม่เสร็จครับ|yang mâi sèd khráb|It’s not finished yet.|As a whole answer, yang means “not yet”.
c_gamlang|กำ/ลัง|{g:ก}am-{l:ล}a{ng:ง}|in the middle of (doing)||กำลังไปครับ|gam-lang bpai khráb|I’m on my way.|
c_set|เสร็จ|{s:ส}èd|finished||ซ่อมรถเสร็จหรือยัง|sôhm ród sèd rǔe yang|Have you finished repairing the car?|rǔe yang at the end asks “yet?”
c_mod|หมด*|mò{d:ด}|all gone; used up||ข้าวเหนียวหมดแล้ว|kâaw-nǐaw mòd láew|The sticky rice has all gone.|
c_yuu|อยู่*|yùu|be (somewhere); still doing||ทำอะไรอยู่|tam à-rai yùu|What are you doing?|After an action, it means the action is going on now.
c_prohm|พร้อม|próh{m:ม}|ready||พร้อมแล้ว ไปกันเลย|próhm láew. bpai gan loei|I’m ready. Let’s go.|`,
'Saying how often':`
c_boi|บ่อย|{b:บ}òi|often||ไปตลาดบ่อยไหมครับ|bpai dtà-làad bòi mái khráb|Do you go to the market often?|
c_tug|ทุก|tú{g:ก}|every||ผมวิ่งทุกเช้าครับ|phǒm wîng túg cháo khráb|I go running every morning.|
c_dtalohd|ต*/ลอด|{dt:ต}à-{l:ล}òh{d:ด}|all the time; all the way||ซอยนี้รถติดตลอด|soi née ród-dtìd dtà-lòhd|This street is always jammed.|
c_baangtee|บาง/ที|{b:บ}aa{ng:ง}-tee|sometimes; maybe||บางทีก็เดินไปทำงาน|baang-tee gôh doen bpai tam-ngaan|Sometimes I walk to work.|
c_bpoggadti|ป*/ก*/ติ|{bp:ป}òg-{g:ก}à-{dt:ต}ì|normally; normal||ปกติตื่นกี่โมง|bpòg-gà-dtì dtùen gèe mohng|What time do you usually get up?|`,
'Joining things up':`
c_dtae|แต่|{dt:ต}àe|but||อยากไป แต่ไม่ว่าง|yàag bpai, dtàe mâi wâang|I’d like to go, but I’m not free.|
c_goh|ก็*|{g:ก}ôh|also; then; well||ผมก็ชอบครับ|phǒm gôh chôhb khráb|I like it too.|It ties what you say to what came before, and often has no English word of its own.
c_laewgoh|แล้ว/ก็*|{l:ล}áew-{g:ก}ôh|and then; and also||เอาส้มตำ แล้วก็ข้าวเหนียวครับ|ao sôm-dtam, láew-gôh kâaw-nǐaw khráb|I’ll have papaya salad, and sticky rice too.|
c_rue|หรือ|rǔe|or||เอาร้อนหรือเย็น|ao róhn rǔe yen|Do you want it hot or iced?|
c_gab|กับ|{g:ก}à{b:บ}|with; and||ผมมากับเพื่อนครับ|phǒm maa gàb pûean khráb|I came with a friend.|
c_taa|ถ้า|tâa|if||ถ้าฝนตกก็ไม่ไป|tâa fǒn dtòg gôh mâi bpai|If it rains, I won’t go.|`,
'Giving a reason':`
c_proh|เพราะ|próh|because||ไม่ได้ไปเพราะฝนตก|mâi dâai bpai próh fǒn dtòg|I didn’t go because it rained.|
c_gohloei|ก็*/เลย*|{g:ก}ôh-{l:ล}oei|so (as a result)||รถเสีย ก็เลยนั่งแท็กซี่มา|ród sǐa, gôh-loei nâng tág-sêe maa|My car broke down, so I came by taxi.|
c_tammai|ทำ/ไม|tam-{m:ม}ai|why||ทำไมแพงจัง|tam-mai paeng jang|Why is it so expensive?|
c_jadai|จะ/ได้|jà-{d:ด}âai|so that||จดไว้ จะได้ไม่ลืม|jòd wái, jà-dâai mâi luem|Write it down so you don’t forget.|
c_pohdee|พอ/ดี|poh-{d:ด}ee|as it happens; just right||พอดีติดงานครับ|poh-dee dtìd ngaan khráb|It’s just that I’m tied up with work.|At the start of an excuse, it makes the excuse gentler.`,
'Saying how sure you are':`
c_naaja|น่า/จะ|{n:น}âa-jà|should; is likely to||พรุ่งนี้ฝนน่าจะตก|prûng-née fǒn nâa-jà dtòg|It’ll probably rain tomorrow.|It also gives gentle advice: nâa-jà bpai, you should go.
c_kongja|คง*/จะ|ko{ng:ง}-jà|probably; I expect||เขาคงจะลืมแล้ว|kǎo kong-jà luem láew|They’ve probably forgotten.|Often shortened to kong.
c_aadja|อาจ/จะ|àad-jà|might||เย็นนี้อาจจะกลับดึก|yen née àad-jà glàb dùeg|I might be back late this evening.|
c_naejai|แน่/ใจ|{n:น}âe-jai|sure; certain||แน่ใจนะว่าร้านเปิด|nâe-jai ná wâa ráan bpòed|Are you sure the shop’s open?|
c_songsai|สง*/สัย|{s:ส}ǒ{ng:ง}-{s:ส}ǎi|I suspect; wonder||สงสัยแบตหมด|sǒng-sǎi bàed mòd|The battery must be dead.|At the start of a sentence it means “it must be that…”.`,
'Saying what you want':`
c_yaag|อยาก*|yàa{g:ก}|want to||อยากกินอะไร|yàag gin à-rai|What do you feel like eating?|Use it before an action. For a thing, use ao to choose it, or yàag dâai to say you’d like to have it.
c_ao|เอา|ao|take; want (a thing)||เอาอันนี้ครับ|ao an-née khráb|I’ll take this one.|
c_dtong|ต้อง|{dt:ต}ô{ng:ง}|must; have to||พรุ่งนี้ต้องตื่นเช้า|prûng-née dtông dtùen cháo|I have to get up early tomorrow.|mâi dtông means “don’t need to”, not “mustn’t”.
c_chohb|ชอบ|chôh{b:บ}|like||ชอบแบบไหน|chôhb bàeb nǎi|Which kind do you like?|
c_lueag|เลือก|{l:ล}ûea{g:ก}|choose||ช่วยเลือกให้หน่อยครับ|chûay lûeag hâi nòi khráb|Could you choose one for me, please?|Handy when buying a watermelon.`,
'Giving your opinion':`
c_kidwaa|คิด/ว่า|kí{d:ด}-{w:ว}âa|think (that)||คิดว่ายังไงบ้าง|kíd-wâa yang-ngai bâang|What do you think?|
c_ruusueg|รู้/สึก|{r:ร}úu-{s:ส}ùe{g:ก}|feel||รู้สึกดีขึ้นแล้วครับ|rúu-sùeg dee kûen láew khráb|I’m feeling better now.|
c_muean|เหมือน|mǔea{n:น}|similar to; as if||เหมือนฝนจะตก|mǔean fǒn jà dtòg|It looks like rain.|
c_henduay|เห็น/ด้วย|{h:ห}ě{n:น}-{d:ด}ûay|agree||เห็นด้วยครับ ไปพรุ่งนี้ดีกว่า|hěn-dûay khráb. bpai prûng-née dee gwàa|I agree. It’s better to go tomorrow.|hěn (see) + dûay (too).
c_laewdtae|แล้ว/แต่|{l:ล}áew-{dt:ต}àe|up to; depends on||แล้วแต่คุณเลยครับ|láew-dtàe khun loei khráb|It’s completely up to you.|
c_jingjing|จริง*/ๆ|ji{ng:ง}-jing|really; truly||อร่อยจริงๆ ครับ|à-ròi jing-jing khráb|It’s really delicious.|`,
'Comparing things':`
c_gwaa|กว่า|{g:ก}{w:ว}àa|more than; -er||ร้านนี้ถูกกว่า|ráan née tùug gwàa|This shop is cheaper.|It comes after the describing word: tùug gwàa, cheaper.
c_teesud|ที่/สุด|têe-{s:ส}ù{d:ด}|the most||ร้านไหนอร่อยที่สุด|ráan nǎi à-ròi têe-sùd|Which place has the best food?|
c_taogan|เท่า/กัน|tâo-{g:ก}a{n:น}|equal; the same amount||สองอันนี้ราคาเท่ากัน|sǒng an née raa-kaa tâo-gan|These two are the same price.|
c_mueangan|เหมือน/กัน|mǔea{n:น}-{g:ก}a{n:น}|the same; too||ผมก็หิวเหมือนกัน|phǒm gôh hǐu mǔean-gan|I’m hungry too.|
c_dtaanggan|ต่าง/กัน|{dt:ต}àa{ng:ง}-{g:ก}a{n:น}|different (from each other)||สองแบบนี้ต่างกันยังไง|sǒng bàeb née dtàang-gan yang-ngai|How are these two different?|
c_uen|อื่น|ùe{n:น}|other; else||มีสีอื่นไหมครับ|mee sěe ùen mái khráb|Do you have it in another colour?|`,
'Softening a no':`
c_maibpenrai|ไม่/เป็น/ไร|{m:ม}âi-{bp:ป}e{n:น}-{r:ร}ai|never mind; no, thanks||ไม่เป็นไรครับ อิ่มแล้ว|mâi-bpen-rai khráb, ìm láew|No, thanks. I’m full.|Turns down an offer politely, and also answers “sorry”.
c_wai|ไว้|{w:ว}ái|leave for later; keep||ไว้คราวหน้านะครับ|wái kraao nâa ná khráb|Another time, then.|At the start it puts something off. After an action it means leaving things that way.
c_koi|ค่อย|kôi|(after mâi) not very; hardly||ช่วงนี้ไม่ค่อยว่างครับ|chûang-née mâi kôi wâang khráb|I’m not very free at the moment.|
c_rohg|หรอก|ròh{g:ก}|(softens a no) not really||ไม่แพงหรอก|mâi paeng ròhg|It’s not that expensive.|It goes with a “no”, and gently corrects what someone thinks.
c_grayngjai|เกรง/ใจ|{g:ก}{r:ร}ay{ng:ง}-jai|not want to trouble someone||เกรงใจครับ ผมทำเองได้|grayng-jai khráb, phǒm tam ayng dâai|I don’t want to trouble you. I can do it myself.|`,
'Saying how much':`
c_yoe|เยอะ|{y:ย}óe|loads of; so many||วันนี้คนเยอะมาก|wan-née khon yóe mâag|There are so many people today.|
c_nidnoi|นิด/หน่อย|{n:น}í{d:ด}-nòi|a little||ใส่น้ำตาลนิดหน่อยครับ|sài nám-dtaan níd-nòi khráb|Just a little sugar, please.|
c_poh|พอ|poh|enough||พอแล้วครับ ขอบคุณครับ|poh láew khráb. kòhb-khun khráb|That’s enough, thank you.|
c_goen|เกิน|{g:ก}oe{n:น}|too (much); over||อันนี้ใหญ่เกินไป|an-née yài goen bpai|This one is too big.|goen bpai goes after the describing word.
c_loei|เลย*|{l:ล}oei|(after a no) at all; right away||ไม่หิวเลยครับ|mâi hǐu loei khráb|I’m not hungry at all.|Without a “no” it means “right away” or adds force: bpai loei, just go.
c_iig|อีก|ìi{g:ก}|more; another||ขอน้ำอีกขวดครับ|kǒh náam ìig kùad khráb|Another bottle of water, please.|`,
'Giving a rough number':`
c_gueab|เกือบ|{g:ก}ùea{b:บ}|almost||เกือบลืมกุญแจ|gùeab luem gun-jae|I almost forgot my keys.|
c_bpramaan|ประ/มาณ|{bp:ป}{r:ร}à-{m:ม}aan|about; roughly||อีกประมาณสิบนาทีครับ|ìig bprà-maan sìb naa-tee khráb|About ten more minutes.|
c_laai|หลาย|lǎai|several; many||โทรไปหลายครั้งแล้ว|toh bpai lǎai kráng láew|I’ve rung several times.|
c_krueng|ครึ่ง|krûe{ng:ง}|half||ขอครึ่งกิโลครับ|kǒh krûeng gì-loh khráb|Half a kilo, please.|
c_kae|แค่|kâe|only; just||เอาแค่นี้ครับ|ao kâe née khráb|Just this, please.|
c_tangmod|ทั้ง/หมด*|tá{ng:ง}-mò{d:ด}|altogether; all of it||ทั้งหมดเท่าไหร่ครับ|táng-mòd tâo-rài khráb|How much is it altogether?|`,
'Asking for a favour':`
c_chuay|ช่วย|chûay|help; please (do)||ช่วยเรียกแท็กซี่ให้หน่อยครับ|chûay rîag tág-sêe hâi nòi khráb|Could you call me a taxi, please?|
c_noi|หน่อย|nòi|a bit; please||ขอทางหน่อยครับ|kǒh taang nòi khráb|Excuse me, could I get past?|Put it at the end to make a request sound lighter.
c_hai|ให้|{h:ห}âi|give; for (someone); let||เดี๋ยวผมถือให้ครับ|dǐaw phǒm tǔe hâi khráb|I’ll carry it for you.|After an action it means doing it for someone.
c_yaadont|อย่า*|yàa|don’t||อย่าลืมปิดไฟนะ|yàa luem bpìd fai ná|Don’t forget to turn off the lights.|
c_rawang|ระ/วัง|{r:ร}á-{w:ว}a{ng:ง}|be careful; watch out||ระวังรถด้วยนะ|rá-wang ród dûay ná|Watch out for the traffic.|
c_paa|พา|paa|take (someone somewhere)||พาไปดูหน่อยได้ไหม|paa bpai duu nòi dâai mái|Could you take me to see it?|For people. For things, use ao bpai.`,
'Saying what you can do':`
koei|เคย|koei|have ever; used to||เคยไปเชียงใหม่ไหมครับ|koei bpai chiang-mài mái khráb|Have you ever been to Chiang Mai?|mâi koei means never.
c_bpen|เป็น|{bp:ป}e{n:น}|be; know how to||ว่ายน้ำเป็นไหมครับ|wâai-náam bpen mái khráb|Can you swim?|After an action, it means you’ve learnt how to do it.
c_waimanage|ไหว|wǎi|have the strength to; manage||เดินไหวไหมครับ|doen wǎi mái khráb|Can you manage to walk?|
c_tan|ทัน|ta{n:น}|in time||ไปทันไหม|bpai tan mái|Will we make it in time?|
c_geng|เก่ง|{g:ก}è{ng:ง}|good at; clever||ทำกับข้าวเก่งมาก|tam gàb-kâaw gèng mâag|You’re a really good cook.|
c_dailoei|ได้/เลย*|{d:ด}âai-{l:ล}oei|go ahead; of course||นั่งตรงนี้ได้เลยครับ|nâng dtrong-née dâai-loei khráb|Go ahead, you can sit here.|`,
'Saying how you feel':`
c_nueay|เหนื่อย|nùeay|tired||วันนี้เหนื่อยมาก อยากนอน|wan-née nùeay mâag. yàag nohn|I’m very tired today. I want to sleep.|
c_nguang|ง่วง|{ng:ง}ûa{ng:ง}|sleepy||กินข้าวแล้วง่วง|gin kâaw láew ngûang|I get sleepy after eating.|
c_deejai|ดี/ใจ|{d:ด}ee-jai|glad; happy||ดีใจที่ได้เจอกันครับ|dee-jai têe dâai joe gan khráb|I’m glad we met.|dee (good) + jai (heart).
c_glua|กลัว|{g:ก}{l:ล}ua|be afraid of||กลัวหมาไหมครับ|glua mǎa mái khráb|Are you afraid of dogs?|
c_buea|เบื่อ|{b:บ}ùea|bored; fed up||เบื่อแล้ว ไปเที่ยวกันไหม|bùea láew. bpai tîaw gan mái|I’m bored. Shall we go out?|
c_kriad|เครียด|krîa{d:ด}|stressed; stressful||ช่วงนี้งานเครียดมาก|chûang-née ngaan krîad mâag|Work is very stressful at the moment.|`,
'Getting there':`
c_tueng|ถึง|tǔe{ng:ง}|arrive; reach||ถึงบ้านแล้วบอกด้วยนะ|tǔeng bâan láew bòhg dûay ná|Let me know when you get home.|
c_reeb|รีบ|{r:ร}êe{b:บ}|hurry||ไม่ต้องรีบนะครับ|mâi dtông rêeb ná khráb|There’s no need to hurry.|
c_long|หลง*|lǒ{ng:ง}|get lost; lose your way||ผมหลงทางครับ|phǒm lǒng taang khráb|I’m lost.|For people losing their way. A lost thing is hǎai.
c_glaiclose|ใกล้|{g:ก}{l:ล}âi|near||ใกล้ถึงหรือยัง|glâi tǔeng rǔe yang|Are we nearly there?|Falling tone. With a level tone, glai means far.
c_wae|แวะ|{w:ว}áe|stop by; drop in||แวะเซเว่นก่อนนะ|wáe say-wên gòhn ná|Let’s stop at 7-Eleven first.|`,
'Making plans around work':`
c_yung|ยุ่ง|{y:ย}û{ng:ง}|busy||อาทิตย์นี้ยุ่งไหม|aa-tíd née yûng mái|Are you busy this week?|
c_loegngaan|เลิก/งาน|{l:ล}ôe{g:ก}-{ng:ง}aa{n:น}|finish work (for the day)||เลิกงานกี่โมง|lôeg-ngaan gèe mohng|What time do you finish work?|
c_bprachum|ประ/ชุม|{bp:ป}{r:ร}à-chu{m:ม}|meeting; have a meeting||ตอนบ่ายมีประชุมครับ|dtohn bàai mee bprà-chum khráb|I’ve got a meeting this afternoon.|
c_nad|นัด|{n:น}á{d:ด}|arrange to meet||นัดกันกี่โมงดี|nád gan gèe mohng dee|What time shall we meet?|
c_saduag|สะ/ดวก|{s:ส}à-{d:ด}ùa{g:ก}|convenient||วันเสาร์สะดวกไหมครับ|wan-sǎo sà-dùag mái khráb|Is Saturday good for you?|
c_chuan|ชวน|chua{n:น}|invite; ask along||เพื่อนชวนไปกินข้าว|pûean chuan bpai gin kâaw|A friend has asked me out for a meal.|`,
'Talking about food':`
c_aroi|อ*/ร่อย|à-{r:ร}òi|delicious||ร้านนี้อร่อยไหมครับ|ráan née à-ròi mái khráb|Is the food good here?|
c_pedhot|เผ็ด|pè{d:ด}|spicy||ไม่เอาเผ็ดมากครับ|mâi ao pèd mâag khráb|Not too spicy, please.|
c_jued|จืด|jùe{d:ด}|bland||แกงนี้จืดไปหน่อย|gaeng née jùed bpai nòi|This curry is a bit bland.|
c_sod|สด*|{s:ส}ò{d:ด}|fresh||วันนี้ปลาสดไหมครับ|wan-née bplaa sòd mái khráb|Is the fish fresh today?|
c_im|อิ่ม|ì{m:ม}|full (after eating)||อิ่มมากครับ กินไม่ไหวแล้ว|ìm mâag khráb. gin mâi wǎi láew|I’m so full. I can’t eat any more.|`,
'Sorting out problems at home':`
c_pang|พัง|pa{ng:ง}|broken; ruined||เครื่องซักผ้าพังอีกแล้ว|krûeang-ság-pâa pang ìig láew|The washing machine has broken again.|
c_gaefix|แก้|{g:ก}âe|fix; put right||ช่างแก้ให้แล้วครับ|châang gâe hâi láew khráb|The repairman has fixed it for me.|
c_haai|หาย|{h:ห}ǎai|go missing; get better||กุญแจหายครับ|gun-jae hǎai khráb|I’ve lost my key.|Of an illness, it means it has gone: hǎai láew, better now.
c_luem|ลืม|{l:ล}ue{m:ม}|forget||ผมลืมคีย์การ์ดไว้ในห้องครับ|phǒm luem kee-gáad wái nai hôhng khráb|I left my key card in my room.|
c_robguan|รบ*/กวน|{r:ร}ó{b:บ}-{g:ก}ua{n:น}|disturb; bother||ขอรบกวนหน่อยครับ|kǒh rób-guan nòi khráb|Sorry to bother you for a moment.|
c_ngiab|เงียบ|{ng:ง}îa{b:บ}|quiet||ซอยนี้เงียบดีครับ|soi née ngîab dee khráb|This street is nice and quiet.|`,
'Keeping a conversation going':`
c_roe|เหรอ|rǒe|really?; is that so?||ย้ายบ้านเหรอ|yáai bâan rǒe|Oh, are you moving house?|It shows you’re interested or a little surprised.
c_ngan|งั้น|{ng:ง}á{n:น}|in that case||งั้นเจอกันพรุ่งนี้นะ|ngán joe gan prûng-née ná|See you tomorrow, then.|mâi ngán means “otherwise”.
c_waadtae|ว่า/แต่|{w:ว}âa-{dt:ต}àe|by the way; but tell me||ว่าแต่คุณทำงานที่ไหนครับ|wâa-dtàe khun tam-ngaan têe-nǎi khráb|By the way, where do you work?|
c_kaojai|เข้า/ใจ|{k:ข}âo-jai|understand||ไม่ค่อยเข้าใจครับ|mâi kôi kâo-jai khráb|I don’t really understand.|kâo (enter) + jai (heart).
c_maaikwaam|หมาย/ความ/ว่า|mǎai-kwaa{m:ม}-{w:ว}âa|mean (that)||หมายความว่าอะไรครับ|mǎai-kwaam-wâa à-rai khráb|What does that mean?|
c_jam|จำ|jam|remember||จำผมได้ไหมครับ|jam phǒm dâai mái khráb|Do you remember me?|`};
const COMMON_GLOSS=`chiang-mài|เชียงใหม่|Chiang Mai (a city)
jòd|จด|write down; make a note
dùeg|ดึก|late at night
kraao|คราว|time; occasion
wâai-náam|ว่ายน้ำ|swim
gàb-kâaw|กับข้าว|dishes to eat with rice; cooking
tǔe|ถือ|hold; carry`;
