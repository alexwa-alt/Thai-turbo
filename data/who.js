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
