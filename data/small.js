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
