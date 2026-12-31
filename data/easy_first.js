// CONTENT ONLY. The conversations as speaking level 1 has them (src/52-easy-chats.js). Levels 2 and up use data/easy.js and data/easy_more.js, or talk freely.
// The rule: the other person asks an either-or or a yes-or-no question, and there are two answers. Only one is true of you, and "you" says which. The answers are shown in Thai only, so it takes Thai to choose.
// Nothing here is asked for before it has been taught: every word in both answers is in "learn", or in the learn of an earlier part of the same story. tests/first-steps.js checks that, and how long the answers are.
// id|step|learn|extra. step: 1 one-word answers, 2 up to two words, 3 up to three, 4 a short sentence (up to five). learn: word ids, taught just before if you haven't met them, four at most that are new.
//   extra: words that aren't in the word lists, taught at the same time but never reviewed: Thai=romanised=English, with ; between them
// ?|what they ask first, + the true answer, - the other one. Then the same again. ! what happens if you say the other one. you and end, where given, stand in for the usual ones.
{const rows=t=>{const o={};let c;for(const r of t.trim().split('\n')){const [a,...x]=r.split('|');if(a.length===1&&'?+-'.includes(a)){const l=L(...x);if(a==='?')c.t.push({q:l});else c.t.at(-1)[a==='+'?'yes':'no']=l}else if(a==='!')c.t.at(-1).slip=x.join('|');else if(a==='you'||a==='end')c[a]=x.join('|');else{c=o[a]={step:+x[0],learn:x[1].split(' '),extra:(x[2]||'').split(';').filter(Boolean).map(w=>L(...w.split('='))),t:[]}}}
 // "mâi" is taught with the first answer that needs it
 for(const id in o)if(o[id].t.some(t=>/(^| )mâi (?!láew)/.test(t.yes.rom+' | '+t.no.rom)))o[id].learn.unshift('mai');return o};
MORE.begin=rows(`
p_key|1|gunjae c_dai|แปด=bpàed=eight;สิบ=sìb=ten
you|You’re down in the office now. Khun Naen is filling in a form for a spare key. The one you have doesn’t work, and your flat is on floor 8.
?|กุญแจใช้ได้ไหมคะ|gun-jae chái dâai mái khá?|Does the key work?
+|ไม่ได้ครับ|mâi dâai khráb|No, it doesn’t.
-|ได้ครับ|dâai khráb|Yes, it does.
!|She closes the form. You open your hand, and show her half a key.
?|ชั้นแปดหรือชั้นสิบคะ|chán bpàed rǔe chán sìb khá?|Floor eight or floor ten?
+|แปดครับ|bpàed khráb|Eight.
-|สิบครับ|sìb khráb|Ten.
!|She takes you up to floor 10. A family is having dinner. They’re very nice about it.
p_parcel|1|c_yesright pasadu
you|The rider has rung back. The label says Khun Mǔu, and that isn’t you.
?|พัสดุของพี่ใช่ไหมครับ|pád-sà-dù kǒhng pêe châi mái khráb?|This parcel is yours, isn’t it?
+|ไม่ใช่ครับ|mâi châi khráb|No, it isn’t.
-|ใช่ครับ|châi khráb|Yes, it is.
!|He’s delighted. “Then there’s no problem,” he says. There is still a problem.
?|ของคุณหมูใช่ไหมครับ|kǒhng khun Mǔu châi mái khráb?|It’s Khun Mǔu’s, isn’t it?
+|ใช่ครับ|châi khráb|Yes, it is.
-|ไม่ใช่ครับ|mâi châi khráb|No, it isn’t.
!|He asks who it’s for, then. You read him the label, and he says “Khun Mǔu” very slowly.
p_train|1|bpai mee c_money bad
you|The gate still won’t let you out. You want to go to Siam, and there’s no money left on your card.
?|ไปสยามไหมครับ|bpai sà-yǎam mái khráb?|Are you going to Siam?
+|ไปครับ|bpai khráb|Yes, I am.
-|ไม่ไปครับ|mâi bpai khráb|No, I’m not.
!|He points at the way out, and looks at the shut gate, and then at you.
?|ในบัตรมีเงินไหมครับ|nai bàd mee ngoen mái khráb?|Is there money on the card?
+|ไม่มีครับ|mâi mee khráb|No, there isn’t.
-|มีครับ|mee khráb|Yes, there is.
!|He asks you to try the gate again. It hums at you both.
p_leak|2|naam maag bpoed bpid
you|The shower is still running, and there’s more water than before. Châang Èg is under the basin, looking for its tap, and can’t see the floor from there.
?|น้ำมากไหมครับ|náam mâag mái khráb?|Is there a lot of water?
+|มากครับ|mâag khráb|Yes, a lot.
-|ไม่มากครับ|mâi mâag khráb|No, not much.
!|He says that’s good. Then his toolbox floats past.
?|ให้เปิดหรือปิดน้ำครับ|hâi bpòed rǔe bpìd náam khráb?|Shall I turn the water on or off?
+|ปิดน้ำครับ|bpìd náam khráb|Turn it off, please.
-|เปิดน้ำครับ|bpòed náam khráb|Turn it on, please.
!|The water gets louder. He says he thinks that was the wrong way.
p_pink|2|c_maibpenrai c_sorry c_chohb
you|Bpâa Dtǐm can’t stop saying sorry about your shirt. You aren’t cross. You like the new colour a lot.
?|เสื้อเป็นสีชมพูไปแล้ว ขอโทษนะคะ|sûea bpen sěe-chom-puu bpai láew. kǒh-tôhd ná khá|Your shirt has gone pink. I’m sorry.
+|ไม่เป็นไรครับ|mâi-bpen-rai khráb|Never mind.
-|ขอโทษครับ|kǒh-tôhd khráb|I’m sorry.
!|Now she’s sorry that you’re sorry.
?|ชอบสีชมพูไหมคะ|chôhb sěe-chom-puu mái khá?|Do you like pink?
+|ชอบมากครับ|chôhb mâag khráb|Yes, I like it a lot.
-|ไม่ชอบครับ|mâi chôhb khráb|No, I don’t.
!|She takes the shirt back to the machine, very slowly, hoping you’ll change your mind.
p_card|2|c_today c_yesterday c_ao ngoensod
you|Khun Pim has a form to fill in, so she asks you again. The machine kept your card this morning, and you need some cash.
?|บัตรหายวันนี้หรือเมื่อวานคะ|bàd hǎai wan-née rǔe mûea-waan khá?|Did you lose the card today or yesterday?
+|วันนี้ครับ|wan-née khráb|Today.
-|เมื่อวานครับ|mûea-waan khráb|Yesterday.
!|She finds yesterday’s form. It’s green. This one has to be pink.
?|เอาเงินสดไหมคะ|ao ngoen-sòd mái khá?|Would you like some cash?
+|เอาเงินสดครับ|ao ngoen-sòd khráb|Yes, some cash, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
!|She puts the notes away again. You watch them go.
p_chair|2|gaoii c_old_thing c_new sue
you|The borrowed chairs have gone back. Dtây still feels bad about yours. It was an old chair, and you’d be glad to go and buy another.
?|เก้าอี้เก่าหรือใหม่|gâo-êe gào rǔe mài?|Was that chair old or new?
+|เก่าครับ|gào khráb|Old.
-|ใหม่ครับ|mài khráb|New.
!|Dtây goes white, and asks how much it cost.
?|ไปซื้อเก้าอี้ไหม|bpai súe gâo-êe mái?|Shall we go and buy a chair?
+|ไปซื้อครับ|bpai súe khráb|Yes, let’s go and buy one.
-|ไม่ซื้อครับ|mâi súe khráb|No, I’m not buying one.
!|Dtây looks round the room, and sits down on the floor again.
end|Dtây laughs, and promises to sit down more gently next time. You’ll look for some chairs together, and everyone else can sit on the floor.
hbed|2|c_ill c_yang c_eat c_laewalready c_dai
you|You’re ill in bed, and haven’t eaten a thing. Auntie Jíab is on her way over, but she rings again to check.
?|ป่วยเหรอลูก|bpùay rǒe lûug?|Are you ill, dear?
+|ป่วยครับ|bpùay khráb|Yes, I’m ill.
-|ไม่ได้ป่วยครับ|mâi dâai bpùay khráb|No, I’m not ill.
!|She says you sound ill for somebody who isn’t.
?|กินข้าวหรือยังลูก|gin kâaw rǔe yang lûug?|Have you eaten yet, dear?
+|ยังครับ|yang khráb|Not yet.
-|กินแล้วครับ|gin láew khráb|Yes, I’ve eaten.
!|She puts half of it back in the pan. Your stomach makes a noise.
p_med|2|aicough c_ache c_belly c_medicine
you|Khun Aem wants to be quite sure this time. You have a cough, and you haven’t taken any of the medicine you took home.
?|ไอหรือปวดท้องคะ|ai rǔe bpùad tóhng khá?|Is it a cough or a stomach ache?
+|ไอครับ|ai khráb|A cough.
-|ปวดท้องครับ|bpùad tóhng khráb|A stomach ache.
!|She reaches for the box you’ve just brought back.
?|กินยาหรือยังคะ|gin yaa rǔe yang khá?|Have you taken the medicine yet?
+|ยังครับ|yang khráb|Not yet.
-|กินแล้วครับ|gin láew khráb|Yes, I have.
!|She looks at the box. It’s still sealed.
end|After meals, she says. She changes the medicine for one that’s right for a cough, and you both laugh about the mix-up.
p_rash|2|kai c_eat maag|คัน=kan=itchy;กุ้ง=gûng=prawn, shrimp
you|Doctor Ploi reads her notes back to you, to check. You’re very itchy, and there was shrimp in the porridge.
?|คันไหมคะ|kan mái khá?|Are you itchy?
+|คันมากครับ|kan mâag khráb|Yes, very itchy.
-|ไม่คันครับ|mâi kan khráb|No, I’m not itchy.
!|She looks at your hand, which is scratching your other hand.
?|ในข้าวต้มมีไข่หรือมีกุ้งคะ|nai kâaw-dtôm mee kài rǔe mee gûng khá?|Was there egg or shrimp in the porridge?
+|มีกุ้งครับ|mee gûng khráb|There was shrimp.
-|มีไข่ครับ|mee kài khráb|There was egg.
!|There was, but it isn’t the egg that’s itching. She turns back a page, and looks at the word “shrimp”.
kwaai|3|kwaai rua c_pang c_maibpenrai c_laewalready
you|You’re the farmer whose vegetables were eaten. You don’t mind that so much, but the fence is broken as well.
?|ควายกินผัก ขอโทษนะ|kwaai gin pàg. kǒh-tôhd ná|The buffalo ate your vegetables. Sorry.
+|ไม่เป็นไรครับลุง|mâi-bpen-rai khráb lung|Never mind, Uncle.
-|รั้วไม่พังครับลุง|rúa mâi pang khráb lung|The fence isn’t broken, Uncle.
?|รั้วพังไหม|rúa pang mái?|Is the fence broken?
+|รั้วพังแล้วครับ|rúa pang láew khráb|Yes, the fence is broken.
-|รั้วไม่พังครับ|rúa mâi pang khráb|The fence isn’t broken.
mango|3|sug paeng c_laewalready c_yang|มะม่วง=má-mûang=mango
you|You’re the farmer, with mangoes to sell. They’re ripe, and they aren’t expensive this week.
?|มะม่วงสุกไหม|má-mûang sùg mái?|Are the mangoes ripe?
+|สุกแล้วครับ|sùg láew khráb|Yes, they’re ripe.
-|ยังไม่สุกครับ|yang mâi sùg khráb|They aren’t ripe yet.
?|แพงไหม|paeng mái?|Are they expensive?
+|มะม่วงไม่แพงครับ|má-mûang mâi paeng khráb|The mangoes aren’t expensive.
-|มะม่วงแพงครับ|má-mûang paeng khráb|The mangoes are expensive.
end|Auntie Nói gives a few of them a gentle squeeze, and goes off happy with the three best.
shop|3|prig gratiam manaao c_ao c_duay
you|You’re shopping for the noodle shop. It needs chillies and limes.
?|เอาพริกหรือกระเทียม|ao príg rǔe grà-tiam?|Would you like chillies or garlic?
+|เอาพริกครับ|ao príg khráb|Chillies, please.
-|เอากระเทียมครับ|ao grà-tiam khráb|Garlic, please.
?|เอามะนาวด้วยไหม|ao má-naao dûay mái?|Would you like limes too?
+|เอามะนาวด้วยครับ|ao má-naao dûay khráb|Yes, limes too, please.
-|ไม่เอามะนาวครับ|mâi ao má-naao khráb|No limes, thank you.
end|Jéh Mài picks out the reddest chillies for you, and drops a bunch of coriander into your bag for nothing.
soup|3|c_salty c_putin c_iig c_poh maag c_laewalready
you|You’re a friend tasting the broth. It isn’t salty enough, so it needs more fish sauce.
?|ชิมหน่อย เค็มไหม|chim nòi. kem mái?|Have a taste. Is it salty?
+|ไม่เค็มครับ|mâi kem khráb|No, it isn’t salty.
-|เค็มมากครับ|kem mâag khráb|Yes, very salty.
?|ใส่น้ำปลาอีกไหม|sài nám-bplaa ìig mái?|Shall I put in more fish sauce?
+|ใส่อีกครับ|sài ìig khráb|Yes, put in some more.
-|พอแล้วครับ|poh láew khráb|That’s enough.
truck|3|sia c_change c_today c_yesterday baed
you|You’re explaining what happened to the noodle shop’s pickup. It broke down yesterday, and you want the battery changed.
?|รถเสียวันนี้หรือเมื่อวานครับ|ród sǐa wan-née rǔe mûea-waan khráb?|Did it break down today or yesterday?
+|เสียเมื่อวานครับ|sǐa mûea-waan khráb|It broke down yesterday.
-|เสียวันนี้ครับ|sǐa wan-née khráb|It broke down today.
?|เปลี่ยนแบตไหมครับ|bplìan bàed mái khráb?|Shall I change the battery?
+|เปลี่ยนแบตครับ|bplìan bàed khráb|Yes, change the battery, please.
-|ไม่เปลี่ยนครับ|mâi bplìan khráb|No, don’t change it.
end|About fifteen hundred baht. He’ll check the tyre and the oil as well, and ring you when it’s ready.
back|3|c_ache c_leg c_lift c_heavy c_dai|หลัง=lǎng=back (of the body)
you|You’re speaking for Uncle Daeng, who is too sore to talk. His back hurts, because he lifted something heavy.
?|ลุงปวดหลังหรือปวดขาคะ|lung bpùad lǎng rǔe bpùad kǎa khá?|Is it his back that hurts, or his leg?
+|ปวดหลังครับ|bpùad lǎng khráb|His back hurts.
-|ปวดขาครับ|bpùad kǎa khráb|His leg hurts.
?|ลุงไปยกของหนักมาไหมคะ|lung bpai yóg kǒhng nàg maa mái khá?|Did he lift something heavy?
+|ยกของหนักครับ|yóg kǒhng nàg khráb|Yes, he lifted something heavy.
-|ไม่ได้ยกครับ|mâi dâai yóg khráb|No, he didn’t lift anything.
plan|3|waytee c_facefront c_behind dee
you|You’re helping Grandma set up the temple fair. The lanterns look best in front of the stage, and starting with the drums is a good idea.
?|โคมไฟหน้าเวทีหรือหลังเวทีลูก|kohm-fai nâa way-tee rǔe lǎng way-tee lûug?|Lanterns in front of the stage, or behind it?
+|หน้าเวทีครับยาย|nâa way-tee khráb yaai|In front of the stage, Grandma.
-|หลังเวทีครับยาย|lǎng way-tee khráb yaai|Behind the stage, Grandma.
?|กลองก่อนดีไหม|glohng gòhn dee mái?|Drums first: is that a good idea?
+|ดีครับยาย|dee khráb yaai|Yes, that’s good, Grandma.
-|ไม่ดีครับยาย|mâi dee khráb yaai|No, that’s not good, Grandma.
storm|3|fon c_fall c_chuay c_dai c_laewalready c_yang
you|You’re the farmer next door. The first rain is falling, and you have time to help.
?|ฝนตกหรือยัง|fǒn dtòg rǔe yang?|Has the rain started yet?
+|ฝนตกแล้วครับลุง|fǒn dtòg láew khráb lung|Yes, it’s raining, Uncle.
-|ฝนยังไม่ตกครับลุง|fǒn yang mâi dtòg khráb lung|It isn’t raining yet, Uncle.
?|ช่วยลุงได้ไหม|chûay lung dâai mái?|Can you help me?
+|ช่วยได้ครับลุง|chûay dâai khráb lung|Yes, I can help, Uncle.
-|ช่วยไม่ได้ครับลุง|chûay mâi dâai khráb lung|I can’t help, Uncle.
end|You bring the rice in together and stack the sandbags. The heavy rain comes just as you finish.
fair|3|c_fun c_tug c_person c_chuay maag mee
you|You’re telling Grandma about the fair and the busy days before it. It’s great fun, and everyone helped.
?|งานสนุกไหมลูก|ngaan sà-nùg mái lûug?|Is the fair fun, dear?
+|สนุกมากครับยาย|sà-nùg mâag khráb yaai|It’s great fun, Grandma.
-|ไม่สนุกครับยาย|mâi sà-nùg khráb yaai|It isn’t fun, Grandma.
?|ใครช่วยลูก|krai chûay lûug?|Who helped, dear?
+|ทุกคนช่วยครับ|túg khon chûay khráb|Everyone helped.
-|ไม่มีครับ|mâi mee khráb|Nobody did.
p_visa|4|c_askfor c_takephoto c_new bpaaggaa mee
you|Your visa runs out today. You’re smiling in your photo and you don’t have another, and your pen has run dry.
?|รูปใช้ไม่ได้ มีรูปใหม่ไหมครับ|rûub chái mâi dâai. mee rûub mài mái khráb?|I can’t use this photo. Do you have a new one?
+|ไม่มีครับ ขอถ่ายรูปใหม่ครับ|mâi mee khráb. kǒh tàai-rûub mài khráb|No. Could I have a new photo taken, please?
-|มีครับ รูปใหม่ครับ|mee khráb. rûub mài khráb|Yes. Here’s a new photo.
!|You give him the same one. He covers up the smile with his thumb, and looks sad about it.
?|เขียนที่อยู่ตรงนี้ด้วยครับ|kǐan têe-yùu dtrong-née dûay khráb|Write your address here too, please.
+|ขอปากกาครับ|kǒh bpàag-gaa khráb|Could I have a pen, please?
-|ขอน้ำครับ|kǒh náam khráb|Could I have some water, please?
!|He brings you a glass of water, and a straw. You look at the form, and then at the straw.
p_hair|4|c_cut san c_putin muag
you|You asked for a trim. Your fringe is now one centimetre long, which is too short, and you’ll happily wear a hat.
?|ผมสั้นไปไหมคะ|phǒm sân bpai mái khá?|Is your hair too short?
+|สั้นไปครับ|sân bpai khráb|Yes, it’s too short.
-|ไม่สั้นครับ|mâi sân khráb|No, it isn’t short.
!|She’s so pleased. She picks up the scissors again.
?|ใส่หมวกไหมคะ|sài mùag mái khá?|How about wearing a hat?
+|ใส่หมวกครับ|sài mùag khráb|I’ll wear a hat.
-|ไม่ใส่หมวกครับ|mâi sài mùag khráb|I won’t wear a hat.
!|She holds up the mirror for you, and waits. You ask for the hat.
mall|4|c_white c_big c_small c_ao|ตัว=dtua=(counts clothes) one
you|You’re a customer looking for a shirt. You want a white one, and you take a large.
?|เอาตัวขาวไหมคะ|ao dtua kǎaw mái khá?|Would you like the white one?
+|เอาตัวขาวครับ|ao dtua kǎaw khráb|The white one, please.
-|ไม่เอาตัวขาวครับ|mâi ao dtua kǎaw khráb|Not the white one, thank you.
!|She looks at the shirt you’re wearing, says of course, and goes to find you something else in pink.
?|ตัวใหญ่หรือตัวเล็กคะ|dtua yài rǔe dtua lég khá?|The big one, or the small one?
+|ตัวใหญ่ครับ|dtua yài khráb|The big one, please.
-|ตัวเล็กครับ|dtua lég khráb|The small one, please.
!|You get one arm into it. It’s a lovely sleeve.
p_short|4|c_lookfor manaao dtalaad
you|It’s the morning of the party. You have thirty eggs, and you’re still looking for limes. You’d go anywhere to find them.
?|หามะนาวหรือหาไข่คะ|hǎa má-naao rǔe hǎa kài khá?|Are you looking for limes or eggs?
+|หามะนาวครับ|hǎa má-naao khráb|I’m looking for limes.
-|หาไข่ครับ|hǎa kài khráb|I’m looking for eggs.
!|She looks at the thirty eggs under your arm. She says you’re getting warm.
?|หมดแล้วค่ะ ไปตลาดไหมคะ|mòd láew khâ. bpai dtà-làad mái khá?|They’ve sold out. How about the market?
+|ไปตลาดครับ|bpai dtà-làad khráb|Yes, I’ll go to the market.
-|ไม่ไปตลาดครับ|mâi bpai dtà-làad khráb|No, I’m not going to the market.
!|You both look at the empty crate for a while. It stays empty. She draws you a map.
p_burnt|4|sang c_food tohd kai
you|The guests come in an hour, and the rice is black. There’s time to order some food, and you have thirty eggs to fry.
?|ข้าวไหม้แล้ว สั่งอาหารไหม|kâaw mâi láew. sàng aa-hǎan mái?|The rice is burnt. Shall we order some food?
+|สั่งอาหารครับ|sàng aa-hǎan khráb|Let’s order some food.
-|ไม่สั่งครับ|mâi sàng khráb|No, let’s not order any.
!|Bee gets out thirty plates, and puts a small piece of black rice on each one. You reach for your phone.
?|ทอดไข่ไหม|tôhd kài mái?|Shall we fry some eggs?
+|ทอดไข่ครับ|tôhd kài khráb|Let’s fry some eggs.
-|ไม่ทอดไข่ครับ|mâi tôhd kài khráb|No, let’s not fry any eggs.
!|Bee asks what the eggs are for, then. All thirty of them wait to hear.
p_noise|4|c_enter maa c_yesright pasadu mee|เชิญ=choen=please do (inviting);ปาร์ตี้=bpaa-dtêe=party
you|There’s a man in pyjamas at your door, holding a large box. It’s your parcel. He has heard the party, and he’s welcome to come in.
?|พัสดุของคุณใช่ไหมครับ|pád-sà-dù kǒhng khun châi mái khráb?|This is your parcel, isn’t it?
+|ใช่ครับ พัสดุของผมครับ|châi khráb. pád-sà-dù kǒhng phǒm khráb|Yes, it’s my parcel.
-|ไม่ใช่พัสดุของผมครับ|mâi châi pád-sà-dù kǒhng phǒm khráb|It isn’t my parcel.
!|He sighs, and turns round. He’s carried it to every door in the building. You see your name on the back.
?|มีปาร์ตี้เหรอครับ|mee bpaa-dtêe rǒe khráb?|Is there a party?
+|มีครับ เชิญเข้ามาครับ|mee khráb. choen kâo maa khráb|Yes. Please come in.
-|ไม่มีปาร์ตี้ครับ|mâi mee bpaa-dtêe khráb|There’s no party.
!|Somebody behind you starts to sing. You both listen until the end of the verse.
p_toast|4|c_home c_new c_tug c_person c_chuay mee
you|The room has gone quiet, and everyone is looking at you. Your new home is a very good one, and everyone helped you.
?|บ้านใหม่ดีไหม|bâan mài dee mái?|Is it good, your new home?
+|บ้านใหม่ดีมากครับ|bâan mài dee mâag khráb|My new home is very good.
-|บ้านใหม่ไม่ดีครับ|bâan mài mâi dee khráb|My new home isn’t good.
!|Thirty people stop chewing. Then the lights flicker, as if the flat had heard you.
?|ใครช่วย|krai chûay?|Who helped you?
+|ทุกคนช่วยครับ ขอบคุณครับ|túg khon chûay khráb. kòhb-khun khráb|Everyone helped. Thank you.
-|ไม่มีครับ|mâi mee khráb|Nobody did.
!|You can hear Auntie Jíab putting down her fork.
bts|1|c_yesright mee bad
you|You’re a passenger who wants to get to the river. You have a train card.
?|ไปแม่น้ำใช่ไหมครับ|bpai mâe-náam châi mái khráb?|You’re going to the river, aren’t you?
+|ใช่ครับ|châi khráb|Yes, I am.
-|ไม่ใช่ครับ|mâi châi khráb|No, I’m not.
?|มีบัตรไหมครับ|mee bàd mái khráb?|Do you have a card?
+|มีครับ|mee khráb|Yes, I do.
-|ไม่มีครับ|mâi mee khráb|No, I don’t.
super|1|c_receive tung ngoensod bad
you|You’re at the till with a full basket. You’ve brought your own bag, and you’re paying in cash.
?|รับถุงไหมคะ|ráb tǔng mái khá?|Would you like a bag?
+|ไม่รับครับ|mâi ráb khráb|No, thank you.
-|รับครับ|ráb khráb|Yes, please.
?|เงินสดหรือบัตรคะ|ngoen-sòd rǔe bàd khá?|Cash or card?
+|เงินสดครับ|ngoen-sòd khráb|Cash.
-|บัตรครับ|bàd khráb|Card.
end|She spots that your milk is out of date, and swaps it for a fresh one. The receipt goes into your cloth bag.
salon|1|c_cut san
you|You’re in the chair for a haircut. You don’t want it short.
?|ตัดผมไหมคะ|dtàd phǒm mái khá?|Would you like a haircut?
+|ตัดครับ|dtàd khráb|Yes, please.
-|ไม่ตัดครับ|mâi dtàd khráb|No, thank you.
?|ตัดสั้นไหมคะ|dtàd sân mái khá?|Shall I cut it short?
+|ไม่สั้นครับ|mâi sân khráb|Not short.
-|สั้นครับ|sân khráb|Yes, short.
end|Pêe Nóg sighs, but she listens. She takes off just the ends, and in the mirror you still look like you.
cafe|1|c_hot c_coolevening glabbaan|ที่นี่=têe-nêe=here
you|You’re a customer. You’d like an iced coffee to take away.
?|กาแฟร้อนหรือเย็นครับ|gaa-fae róhn rǔe yen khráb?|Hot coffee or iced?
+|เย็นครับ|yen khráb|Iced, please.
-|ร้อนครับ|róhn khráb|Hot, please.
?|กินที่นี่หรือกลับบ้านครับ|gin têe-nêe rǔe glàb-bâan khráb?|To have here, or to take away?
+|กลับบ้านครับ|glàb-bâan khráb|To take away.
-|ที่นี่ครับ|têe-nêe khráb|Here.
end|Your coffee is just right, and he talks you into a slice of coconut cake to go with it.
food|2|c_person c_pedhot|สอง=sǒng=two;สี่=sèe=four
you|You’re eating out with three friends, so there are four of you. Nobody wants anything spicy.
?|สองคนหรือสี่คนคะ|sǒng khon rǔe sèe khon khá?|Two people or four?
+|สี่คนครับ|sèe khon khráb|Four people.
-|สองคนครับ|sǒng khon khráb|Two people.
?|เผ็ดไหมคะ|pèd mái khá?|Spicy?
+|ไม่เผ็ดครับ|mâi pèd khráb|Not spicy.
-|เผ็ดครับ|pèd khráb|Yes, spicy.
end|The food is good, and there isn’t a chilli in sight. Pêe Ôi wraps up what’s left when she brings the bill.
taxi|1|c_yesright c_left c_right
you|You’re the passenger, on your way home to Silom. Your building is on the right.
?|ไปสีลมใช่ไหมครับ|bpai sěe-lom châi mái khráb?|You’re going to Silom, aren’t you?
+|ใช่ครับ|châi khráb|Yes, I am.
-|ไม่ใช่ครับ|mâi châi khráb|No, I’m not.
?|ซ้ายหรือขวาครับ|sáai rǔe kwǎa khráb?|Left or right?
+|ขวาครับ|kwǎa khráb|Right.
-|ซ้ายครับ|sáai khráb|Left.
end|Lung Chai stops on the right, just outside your building, and wishes you good night.
condo|1|ae c_firelight c_today c_yesterday
you|You live on the eighth floor. Your air con broke down yesterday.
?|อะไรเสียคะ แอร์หรือไฟ|à-rai sǐa khá? ae rǔe fai?|What’s broken? The air con or the light?
+|แอร์ครับ|ae khráb|The air con.
-|ไฟครับ|fai khráb|The light.
?|เสียวันนี้หรือเมื่อวานคะ|sǐa wan-née rǔe mûea-waan khá?|Did it break today or yesterday?
+|เมื่อวานครับ|mûea-waan khráb|Yesterday.
-|วันนี้ครับ|wan-née khráb|Today.
end|The technician will come tomorrow morning. There’s a parcel for you as well, and she hands it over.
pharm|2|c_ache c_head c_belly pae
you|You’re a customer with a stomach ache. You aren’t allergic to any medicine.
?|ปวดหัวหรือปวดท้องคะ|bpùad hǔa rǔe bpùad tóhng khá?|A headache or a stomach ache?
+|ปวดท้องครับ|bpùad tóhng khráb|A stomach ache.
-|ปวดหัวครับ|bpùad hǔa khráb|A headache.
?|แพ้ยาไหมคะ|páe yaa mái khá?|Are you allergic to any medicine?
+|ไม่แพ้ครับ|mâi páe khráb|No, I’m not.
-|แพ้ครับ|páe khráb|Yes, I am.
end|She gives you some rehydration salts, to drink little by little through the day. If you aren’t better soon, she says, go and see a doctor.
hospital|1|c_arm c_leg mee bpragan
you|You fell on the BTS stairs and your arm hurts. You do have insurance.
?|เจ็บแขนหรือเจ็บขาคะ|jèb kǎen rǔe jèb kǎa khá?|Does your arm hurt, or your leg?
+|แขนครับ|kǎen khráb|My arm.
-|ขาครับ|kǎa khráb|My leg.
?|มีประกันไหมคะ|mee bprà-gan mái khá?|Do you have insurance?
+|มีครับ|mee khráb|Yes, I do.
-|ไม่มีครับ|mâi mee khráb|No, I don’t.
bank|1|bpoed banchee mee
you|You’re a customer who wants to open an account. You have your passport with you.
?|เปิดบัญชีไหมคะ|bpòed ban-chee mái khá?|Would you like to open an account?
+|เปิดครับ|bpòed khráb|Yes, I would.
-|ไม่เปิดครับ|mâi bpòed khráb|No, I wouldn’t.
?|มีพาสปอร์ตไหมคะ|mee páad-bpòhd mái khá?|Do you have your passport?
+|มีครับ|mee khráb|Yes, I do.
-|ไม่มีครับ|mâi mee khráb|No, I don’t.
gym|1|c_yesright c_ache
you|You’re thinking of joining the gym. It’s your first time here, and your back aches.
?|มาครั้งแรกใช่ไหมครับ|maa kráng râeg châi mái khráb?|It’s your first time, isn’t it?
+|ใช่ครับ|châi khráb|Yes, it is.
-|ไม่ใช่ครับ|mâi châi khráb|No, it isn’t.
?|ปวดหลังไหมครับ|bpùad lǎng mái khráb?|Does your back ache?
+|ปวดครับ|bpùad khráb|Yes, it does.
-|ไม่ปวดครับ|mâi bpùad khráb|No, it doesn’t.
massage|2|c_ache lai c_strong|หลัง=lǎng=back (of the body)
you|You’re a customer with aching shoulders after a long week. The first squeeze is far too hard.
?|ปวดไหล่หรือปวดหลังคะ|bpùad lài rǔe bpùad lǎng khá?|Do your shoulders ache, or your back?
+|ปวดไหล่ครับ|bpùad lài khráb|My shoulders ache.
-|ปวดหลังครับ|bpùad lǎng khráb|My back aches.
?|แรงไหมคะ|raeng mái khá?|Is that hard?
+|แรงครับ|raeng khráb|Yes, it’s hard.
-|ไม่แรงครับ|mâi raeng khráb|No, it isn’t hard.
immig|2|c_yesright sensign c_yang c_laewalready
you|You’re extending your visa, and you’ve brought your documents. You haven’t signed them.
?|ต่อวีซ่าใช่ไหมครับ|dtòh-wee-sâa châi mái khráb?|You’re extending your visa, aren’t you?
+|ใช่ครับ|châi khráb|Yes, I am.
-|ไม่ใช่ครับ|mâi châi khráb|No, I’m not.
?|เซ็นหรือยังครับ|sen rǔe yang khráb?|Have you signed yet?
+|ยังครับ|yang khráb|Not yet.
-|เซ็นแล้วครับ|sen láew khráb|Yes, I’ve signed.
bpui|2|tung c_big c_small paeng
you|You’re the farmer, buying fertiliser. You need a big bag, and you think three hundred baht is expensive.
?|ถุงใหญ่หรือถุงเล็ก|tǔng yài rǔe tǔng lég?|A big bag or a small bag?
+|ถุงใหญ่ครับ|tǔng yài khráb|A big bag.
-|ถุงเล็กครับ|tǔng lég khráb|A small bag.
?|สามร้อย แพงไหม|sǎam rói. paeng mái?|Three hundred. Is that expensive?
+|แพงครับ|paeng khráb|Yes, it’s expensive.
-|ไม่แพงครับ|mâi paeng khráb|No, it isn’t.
end|Two hundred and fifty, then. She throws in a packet of seeds, and says you’re learning.
hbath|1|hohngnaam c_today c_tomorrow|ห้องครัว=hôhng-krua=kitchen
you|You’re at home, and the plumber has just knocked on your door. The bathroom tap drips, and you’d like it mended today.
?|ห้องน้ำหรือห้องครัวครับ|hôhng-náam rǔe hôhng-krua khráb?|The bathroom or the kitchen?
+|ห้องน้ำครับ|hôhng-náam khráb|The bathroom.
-|ห้องครัวครับ|hôhng-krua khráb|The kitchen.
?|ซ่อมวันนี้หรือพรุ่งนี้ครับ|sôhm wan-née rǔe prûng-née khráb?|Shall I mend it today or tomorrow?
+|วันนี้ครับ|wan-née khráb|Today.
-|พรุ่งนี้ครับ|prûng-née khráb|Tomorrow.
end|He turns the water off, whistles for an hour, and turns it on again. No drip.
hkitchen|2|c_hungry c_eat kai pag
you|You’re at home with your friend Bee, and you’re hungry. There are eggs in the fridge, but no vegetables.
?|หิวไหม|hǐu mái?|Are you hungry?
+|หิวครับ|hǐu khráb|Yes, I’m hungry.
-|ไม่หิวครับ|mâi hǐu khráb|No, I’m not hungry.
?|กินไข่หรือกินผัก|gin kài rǔe gin pàg?|Shall we have eggs or vegetables?
+|กินไข่ครับ|gin kài khráb|Let’s have eggs.
-|กินผักครับ|gin pàg khráb|Let’s have vegetables.
hliving|1|c_dai c_look c_film
you|You’re at home, and your friend Dtây has just come in, very hot. Say yes to the fan, and to a film.
?|ร้อนจัง เปิดพัดลมได้ไหม|róhn jang. bpòed pád-lom dâai mái?|It’s so hot. Can I turn the fan on?
+|ได้ครับ|dâai khráb|Yes, you can.
-|ไม่ได้ครับ|mâi dâai khráb|No, you can’t.
?|ดูหนังไหม|duu nǎng mái?|Shall we watch a film?
+|ดูครับ|duu khráb|Yes, let’s.
-|ไม่ดูครับ|mâi duu khráb|No, let’s not.
end|Dtây takes the sofa, the fan and most of the fruit. You both want to watch a film, and argue about which one.
hlaundry|1|suea gaanggeeng riid
you|You’re at home, and Auntie Dtǐm has come to do your laundry. It’s all shirts today, and you don’t want them ironed.
?|ซักเสื้อหรือกางเกงคะ|ság sûea rǔe gaang-gayng khá?|Shall I wash shirts or trousers?
+|เสื้อครับ|sûea khráb|Shirts.
-|กางเกงครับ|gaang-gayng khráb|Trousers.
?|รีดไหมคะ|rêed mái khá?|Shall I iron them?
+|ไม่รีดครับ|mâi rêed khráb|No ironing.
-|รีดครับ|rêed khráb|Yes, please.
end|The clean clothes are folded on your bed by lunchtime, and you need more washing powder.
hdoor|2|dtueg c_dai|หนึ่ง=nùeng=one;สอง=sǒng=two
you|You’re at home, and a delivery rider can’t find your flat. You’re in building one. It’s fine to leave the parcel downstairs.
?|ตึกหนึ่งหรือตึกสองครับ|dtùeg nùeng rǔe dtùeg sǒng khráb?|Building one or building two?
+|ตึกหนึ่งครับ|dtùeg nùeng khráb|Building one.
-|ตึกสองครับ|dtùeg sǒng khráb|Building two.
?|ฝากไว้ข้างล่างได้ไหมครับ|fàag wái kâang-lâang dâai mái khráb?|Can I leave it downstairs?
+|ได้ครับ|dâai khráb|Yes, you can.
-|ไม่ได้ครับ|mâi dâai khráb|No, you can’t.
end|Góhf leaves the parcel with security, and sends you a photo of it to be sure.
vans|1|c_sea pukao|วันเสาร์=wan-sǎo=Saturday;วันอาทิตย์=wan-aa-tíd=Sunday
you|You’re at the ticket window, with Saturday off. You want to go to the sea.
?|ไปทะเลหรือไปภูเขาคะ|bpai tá-lay rǔe bpai puu-kǎo khá?|Are you going to the sea or the mountains?
+|ทะเลครับ|tá-lay khráb|The sea.
-|ภูเขาครับ|puu-kǎo khráb|The mountains.
?|วันเสาร์หรือวันอาทิตย์คะ|wan-sǎo rǔe wan-aa-tíd khá?|Saturday or Sunday?
+|วันเสาร์ครับ|wan-sǎo khráb|Saturday.
-|วันอาทิตย์ครับ|wan-aa-tíd khráb|Sunday.
end|Nine o’clock, platform four, 250 baht. You have to change vans halfway, but you get a window seat.
gifts|2|chim c_aroi maag
you|Your van leaves in ten minutes, and you’ve bought nothing for anyone. You’d like to try the sweets, and they turn out to be delicious.
?|ชิมไหมคะ|chim mái khá?|Would you like to try some?
+|ชิมครับ|chim khráb|Yes, please.
-|ไม่ชิมครับ|mâi chim khráb|No, thank you.
?|อร่อยไหมคะ|à-ròi mái khá?|Is it good?
+|อร่อยมากครับ|à-ròi mâag khráb|It’s delicious.
-|ไม่อร่อยครับ|mâi à-ròi khráb|It isn’t good.
roadside|1|sia mee|น้ำมัน=nám-man=petrol, oil
you|You’re driving a borrowed car. It has broken down with a noise like a duck, but there’s petrol in it.
?|รถเสียเหรอ|ród sǐa rǒe?|Has the car broken down?
+|เสียครับ|sǐa khráb|Yes, it has.
-|ไม่เสียครับ|mâi sǐa khráb|No, it hasn’t.
?|มีน้ำมันไหม|mee nám-man mái?|Is there any petrol in it?
+|มีครับ|mee khráb|Yes, there is.
-|ไม่มีครับ|mâi mee khráb|No, there isn’t.
end|It’s the engine oil that has run out. He tops it up, and you can drive on slowly. Under the bonnet he finds a duck’s feather. He doesn’t explain it.
waterfall|1|bpai c_knowfact c_way
you|You want to go to the waterfall. Everyone says it’s easy to find, but you don’t know the way.
?|ไปน้ำตกเหรอ|bpai nám-dtòg rǒe?|Are you going to the waterfall?
+|ไปครับ|bpai khráb|Yes, I am.
-|ไม่ไปครับ|mâi bpai khráb|No, I’m not.
?|รู้ทางไหม|rúu taang mái?|Do you know the way?
+|ไม่รู้ครับ|mâi rúu khráb|No, I don’t.
-|รู้ครับ|rúu khráb|Yes, I do.
end|Straight on, then left. And don’t trust the sign at the fork, he says: a buffalo leaned on it. You get lost only once, and the water is lovely.
guest|2|c_night c_ao|หนึ่ง=nùeng=one;สอง=sǒng=two
you|You’ve just walked up the hill to the guesthouse with your bag. You’re staying two nights, and you’d like a blanket.
?|หนึ่งคืนหรือสองคืนลูก|nùeng kuen rǔe sǒng kuen lûug?|One night or two, dear?
+|สองคืนครับ|sǒng kuen khráb|Two nights.
-|หนึ่งคืนครับ|nùeng kuen khráb|One night.
?|เอาผ้าห่มไหม|ao pâa-hòm mái?|Would you like a blanket?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
stars|1|naao c_ao chaa
you|It’s late, you can’t sleep, and Auntie Gâew is sitting by the fire. You’re cold, and hot tea sounds perfect.
?|หนาวไหมลูก|nǎao mái lûug?|Are you cold, dear?
+|หนาวครับ|nǎao khráb|Yes, I am.
-|ไม่หนาวครับ|mâi nǎao khráb|No, I’m not.
?|เอาชาร้อนไหม|ao chaa róhn mái?|Would you like some hot tea?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
end|She has been here twenty years, she says. She came from Bangkok for one week and forgot to go back. You fetch the wood, and she keeps your tea warm.
t_plan|3|bpai c_gooutfun rodtuu c_train
you|Dtây has a week off, a map and a lot of enthusiasm. You’d love a trip, and you want to go by van.
?|ไปเที่ยวดอยไหม|bpai tîaw doi mái?|Shall we take a trip to the hills?
+|ไปเที่ยวครับ|bpai tîaw khráb|Yes, let’s take a trip.
-|ไม่ไปเที่ยวครับ|mâi bpai tîaw khráb|No, I’m not going on a trip.
?|ไปรถตู้หรือรถไฟ|bpai ród-dtûu rǔe ród-fai?|Shall we go by van or by train?
+|ไปรถตู้ครับ|bpai ród-dtûu khráb|Let’s go by van.
-|ไปรถไฟครับ|bpai ród-fai khráb|Let’s go by train.
end|By van it is, then. Dtây already has a list of what to pack, and it’s two pages long. Does Auntie Gâew know you’re coming? Yes, says Dtây, a little too quickly.
t_pack|3|naao maag c_big c_goen bpai
you|It’s thirty-three degrees outside, and you’re shopping for a jumper. It’s very cold in the hills. The only jumper left is too big for you.
?|บนดอยหนาวไหมคะ|bon doi nǎao mái khá?|Is it cold up in the hills?
+|หนาวมากครับ|nǎao mâag khráb|Yes, it’s very cold.
-|ไม่หนาวครับ|mâi nǎao khráb|No, it isn’t cold.
?|ตัวนี้ใหญ่ไหมคะ|dtua née yài mái khá?|Is this one big on you?
+|ใหญ่เกินไปครับ|yài goen bpai khráb|Yes, it’s too big.
-|ไม่ใหญ่ครับ|mâi yài khráb|No, it isn’t big.
end|You buy it anyway. She takes something off for the size and something more for the buffalo on the front. She waves goodbye to it.
t_ticket|3|c_morning c_afternoon bpai
you|You need three seats to Pǎa-daeng, the red cliff, and not to Bpàa-daeng, the red forest. You’d like to go in the morning.
?|ไปผาแดงหรือป่าแดงคะ|bpai Pǎa-daeng rǔe Bpàa-daeng khá?|To Pǎa-daeng or to Bpàa-daeng?
+|ไปผาแดงครับ|bpai Pǎa-daeng khráb|To Pǎa-daeng.
-|ไปป่าแดงครับ|bpai Bpàa-daeng khráb|To Bpàa-daeng.
?|ไปเช้าหรือบ่ายคะ|bpai cháo rǔe bàai khá?|Are you going in the morning or the afternoon?
+|ไปเช้าครับ|bpai cháo khráb|In the morning.
-|ไปบ่ายครับ|bpai bàai khráb|In the afternoon.
t_stop|3|dtokrod c_wait c_dai
you|The van has gone, with your bag and both your friends on it. You’ve missed it, but you can wait.
?|ตกรถเหรอคะ|dtòg-ród rǒe khá?|Did you miss the van?
+|ตกรถครับ|dtòg-ród khráb|Yes, I missed it.
-|ไม่ได้ตกรถครับ|mâi dâai dtòg-ród khráb|No, I didn’t miss it.
?|รอได้ไหมคะ|roh dâai mái khá?|Can you wait?
+|รอได้ครับ|roh dâai khráb|Yes, I can wait.
-|รอไม่ได้ครับ|roh mâi dâai khráb|No, I can’t wait.
t_flat|3|yaang baen c_chuay c_dai
you|Everyone is looking at you, because the van only came back for you. Now it has a flat tyre, and you’re happy to help.
?|ยางแบนเหรอ|yaang baen rǒe?|Is the tyre flat?
+|ยางแบนครับลุง|yaang baen khráb lung|Yes, the tyre’s flat, Uncle.
-|ยางไม่แบนครับลุง|yaang mâi baen khráb lung|The tyre isn’t flat, Uncle.
?|ช่วยลุงได้ไหม|chûay lung dâai mái?|Can you help me?
+|ช่วยได้ครับลุง|chûay dâai khráb lung|Yes, I can help, Uncle.
-|ช่วยไม่ได้ครับลุง|chûay mâi dâai khráb lung|I can’t help, Uncle.
t_lost|3|longtaang c_see kwaai c_dai
you|You’re on top of a hill with one bar of signal and a mechanic’s phone number. You’re lost, and all you can see is a buffalo.
?|หลงทางเหรอ|lǒng-taang rǒe?|Are you lost?
+|หลงทางครับลุง|lǒng-taang khráb lung|Yes, I’m lost, Uncle.
-|ไม่ได้หลงทางครับลุง|mâi dâai lǒng-taang khráb lung|No, I’m not lost, Uncle.
?|เห็นควายไหม|hěn kwaai mái?|Can you see a buffalo?
+|เห็นควายครับ|hěn kwaai khráb|Yes, I can see a buffalo.
-|ไม่เห็นควายครับ|mâi hěn kwaai khráb|No, I can’t see a buffalo.
t_room|3|c_sleep c_outside c_dai paahom c_ao
you|It’s dark, it’s cold, and Auntie Gâew was expecting you a week ago. Sleeping outside is fine by you, if there’s a blanket.
?|ห้องเต็มแล้ว นอนข้างนอกได้ไหมลูก|hôhng dtem láew. nohn kâang-nôhg dâai mái lûug?|The rooms are full. Can you sleep outside, dear?
+|นอนข้างนอกได้ครับ|nohn kâang-nôhg dâai khráb|Yes, I can sleep outside.
-|นอนข้างนอกไม่ได้ครับ|nohn kâang-nôhg mâi dâai khráb|I can’t sleep outside.
?|เอาผ้าห่มไหม|ao pâa-hòm mái?|Would you like a blanket?
+|เอาผ้าห่มครับ|ao pâa-hòm khráb|Yes, a blanket, please.
-|ไม่เอาผ้าห่มครับ|mâi ao pâa-hòm khráb|No blanket, thank you.
t_ill|3|c_ache maag c_eat|มะม่วง=má-mûang=mango;แมลง=má-laeng=insect
you|Last night at the night market you ate a whole bag of green mango. This morning your stomach hurts a lot.
?|ปวดท้องไหมคะ|bpùad tóhng mái khá?|Does your stomach hurt?
+|ปวดมากครับ|bpùad mâag khráb|Yes, it hurts a lot.
-|ไม่ปวดครับ|mâi bpùad khráb|No, it doesn’t hurt.
?|กินแมลงหรือกินมะม่วงคะ|gin má-laeng rǔe gin má-mûang khá?|Did you eat insects, or mango?
+|กินมะม่วงครับ|gin má-mûang khráb|I ate mango.
-|กินแมลงครับ|gin má-laeng khráb|I ate insects.
end|That’s the one, she says: green mango on an empty stomach. Rest today, and you can go to the fire tomorrow.
t_jumper|3|c_yesright c_hai kwaai suea
you|Lung Dam has ridden two hours up the hill with a bag on his handlebars. It’s your jumper, but the buffalo loves it, and you’d like him to have it.
?|เสื้อตัวนี้ใช่ไหม|sûea dtua née châi mái?|This is the jumper, isn’t it?
+|ใช่ครับลุง|châi khráb lung|Yes, it is, Uncle.
-|ไม่ใช่ครับลุง|mâi châi khráb lung|No, it isn’t, Uncle.
?|ควายชอบเสื้อ ให้ควายไหม|kwaai chôhb sûea. hâi kwaai mái?|The buffalo likes the jumper. Will you give it to him?
+|ให้ควายครับลุง|hâi kwaai khráb lung|Yes, I’ll give it to the buffalo, Uncle.
-|ไม่ให้ควายครับลุง|mâi hâi kwaai khráb lung|No, I won’t give it to the buffalo, Uncle.
t_fire|3|c_fun maag c_kind
you|The fire is warm, everyone has a sweet potato, and they’re all looking at you. The trip was great fun, and the kindest person on it was Lung Dam.
?|เที่ยวสนุกไหมลูก|tîaw sà-nùg mái lûug?|Was the trip fun, dear?
+|สนุกมากครับป้า|sà-nùg mâag khráb bpâa|It was great fun, Auntie.
-|ไม่สนุกครับป้า|mâi sà-nùg khráb bpâa|It wasn’t fun, Auntie.
?|ใครใจดีที่สุด ลุงดำหรือเต้|krai jai-dee têe-sùd? lung dam rǔe Dtây?|Who was the kindest? Lung Dam or Dtây?
+|ลุงดำใจดีครับ|lung dam jai-dee khráb|Lung Dam is kind.
-|เต้ใจดีครับ|Dtây jai-dee khráb|Dtây is kind.
c_keys|3|c_shop c_pretty c_glaiclose maag
you|Pêe Wǎan is sitting on a paint tin in her new shop, looking at the lease. It’s a very pretty shop, and very near the station.
?|ร้านสวยไหม|ráan sǔay mái?|Is the shop pretty?
+|ร้านสวยมากครับ|ráan sǔay mâag khráb|The shop’s very pretty.
-|ร้านไม่สวยครับ|ráan mâi sǔay khráb|The shop isn’t pretty.
?|ใกล้สถานีไหม|glâi sà-tǎa-nee mái?|Is it near the station?
+|ใกล้มากครับ|glâi mâag khráb|Yes, very near.
-|ไม่ใกล้ครับ|mâi glâi khráb|No, it isn’t near.
c_beans|3|k_briao paeng maag
you|You’ve had nine small cups of coffee, and the deal is up to you. The last coffee isn’t sour, which is good. Three hundred and eighty baht is very expensive.
?|เปรี้ยวไหม|bprîaw mái?|Is it sour?
+|ไม่เปรี้ยวครับ|mâi bprîaw khráb|No, it isn’t sour.
-|เปรี้ยวมากครับ|bprîaw mâag khráb|Yes, it’s very sour.
?|สามร้อยแปดสิบ แพงไหม|sǎam rói bpàed-sìb. paeng mái?|Three hundred and eighty. Is that expensive?
+|แพงมากครับ|paeng mâag khráb|Yes, it’s very expensive.
-|ไม่แพงครับ|mâi paeng khráb|No, it isn’t expensive.
c_permit|3|c_shop c_food c_wait c_dai
you|After forty minutes of music, a real person has picked up the phone. You want to open a coffee shop, and you can wait a few days.
?|ร้านอาหารหรือร้านกาแฟคะ|ráan aa-hǎan rǔe ráan gaa-fae khá?|A restaurant or a coffee shop?
+|ร้านกาแฟครับ|ráan gaa-fae khráb|A coffee shop.
-|ร้านอาหารครับ|ráan aa-hǎan khráb|A restaurant.
?|รอสามวันได้ไหมคะ|roh sǎam wan dâai mái khá?|Can you wait three days?
+|รอได้ครับ|roh dâai khráb|Yes, I can wait.
-|รอไม่ได้ครับ|roh mâi dâai khráb|No, I can’t wait.
c_sign|3|c_exactly c_goup c_godown c_iig
you|Châang Èg is up the ladder with one end of the sign. From the street you can see that it isn’t straight: his end needs to go up more.
?|ตรงไหมครับ|dtrong mái khráb?|Is it straight?
+|ไม่ตรงครับ|mâi dtrong khráb|No, it isn’t straight.
-|ตรงครับ|dtrong khráb|Yes, it’s straight.
?|ขึ้นหรือลงครับ|kûen rǔe long khráb?|Up or down?
+|ขึ้นอีกครับ|kûen ìig khráb|Up some more.
-|ลงอีกครับ|long ìig khráb|Down some more.
c_menu|3|c_aroi c_salty c_sweet maag
you|Six drinks are lined up on the counter, and Bee has a pen. The cocoa is delicious. The iced tea is supposed to be sweet, but it’s very salty.
?|โกโก้อร่อยไหม|goh-gôh à-ròi mái?|Is the cocoa good?
+|อร่อยมากครับ|à-ròi mâag khráb|It’s delicious.
-|ไม่อร่อยครับ|mâi à-ròi khráb|It isn’t good.
?|ชาเย็นหวานหรือเค็ม|chaa-yen wǎan rǔe kem?|Is the iced tea sweet or salty?
+|เค็มมากครับ|kem mâag khráb|It’s very salty.
-|หวานมากครับ|wǎan mâag khráb|It’s very sweet.
end|Somebody put salt in the iced tea instead of sugar. The cocoa goes on the menu, and Pêe Wǎan has heard every word from behind the counter.
c_cakes|3|k_glohng dee|สิบ=sìb=ten;สามสิบ=sǎam-sìb=thirty
you|There are thirty boxes on the counter, and Bpâa Nuan is very pleased with herself. You wanted ten. Selling the rest at the temple is a good idea.
?|เอาสิบกล่องหรือสามสิบกล่องลูก|ao sìb glòhng rǔe sǎam-sìb glòhng lûug?|Did you want ten boxes, dear, or thirty?
+|สิบกล่องครับป้า|sìb glòhng khráb bpâa|Ten boxes, Auntie.
-|สามสิบกล่องครับป้า|sǎam-sìb glòhng khráb bpâa|Thirty boxes, Auntie.
?|ขายที่วัดดีไหม|kǎai têe wád dee mái?|Would it be good to sell them at the temple?
+|ดีครับป้า|dee khráb bpâa|Yes, that’s good, Auntie.
-|ไม่ดีครับป้า|mâi dee khráb bpâa|No, that isn’t good, Auntie.
c_inspect|3|c_clean maag mee c_yang c_laewalready
you|Pêe Wǎan has lost her voice from nerves, so you’re doing the talking. The kitchen is very clean, but there’s no no-smoking sign yet.
?|ครัวสะอาดไหมคะ|krua sà-àad mái khá?|Is the kitchen clean?
+|สะอาดมากครับ|sà-àad mâag khráb|Yes, it’s very clean.
-|ไม่สะอาดครับ|mâi sà-àad khráb|No, it isn’t clean.
?|มีป้ายห้ามสูบบุหรี่ไหมคะ|mee bpâai hâam-sùub-bù-rèe mái khá?|Do you have a no-smoking sign?
+|ยังไม่มีครับ|yang mâi mee khráb|No, not yet.
-|มีแล้วครับ|mee láew khráb|Yes, we already have one.
c_opening|3|c_dai c_wait c_noi sagaen
you|You’re wearing an apron now. Khun Pim from the bank is next, and she has looked at her watch twice. You can make her coffee if she waits a little, and she can scan to pay.
?|ขอกาแฟได้ไหมคะ|kǒh gaa-fae dâai mái khá?|Could I have a coffee?
+|ได้ครับ รอหน่อยนะครับ|dâai khráb. roh nòi ná khráb|Yes, you can. Just a moment, please.
-|ไม่ได้ครับ|mâi dâai khráb|No, you can’t.
?|สแกนได้ไหมคะ|sà-gaen dâai mái khá?|Can I scan to pay?
+|สแกนได้ครับ|sà-gaen dâai khráb|Yes, you can scan.
-|สแกนไม่ได้ครับ|sà-gaen mâi dâai khráb|No, you can’t scan.
end|The code works the second time. One coffee gets knocked over and you make another. Tomorrow, she says, she’s bringing the whole office.
c_review|3|c_sorry c_jingjing c_maibpenrai mee c_mod c_laewalready
you|You’ve just seen the food page on Nóhng Múg’s phone. She came to write about the café, and you had her washing up by mistake. You’re really sorry, and there’s cocoa to say so with.
?|หนูล้างแก้วร้อยใบแล้วค่ะ|nǔu láang gâew rói bai láew khâ|I’ve washed a hundred cups.
+|ขอโทษจริงๆ ครับ|kǒh-tôhd jing-jing khráb|I’m really sorry.
-|ไม่เป็นไรครับ|mâi-bpen-rai khráb|That’s all right.
?|มีโกโก้ไหมคะ|mee goh-gôh mái khá?|Is there any cocoa?
+|มีโกโก้ครับ|mee goh-gôh khráb|Yes, there’s cocoa.
-|โกโก้หมดแล้วครับ|goh-gôh mòd láew khráb|The cocoa’s all gone.
c_sums|3|k_gamrai k_kaadtun dee maag
you|The table is covered in receipts, and Pêe Wǎan is holding the calculator like a phone with bad news. It says a profit of forty baht. For a first month, that’s very good.
?|กำไรหรือขาดทุน|gam-rai rǔe kàad-tun?|A profit or a loss?
+|กำไรครับพี่|gam-rai khráb pêe|A profit, Pêe Wǎan.
-|ขาดทุนครับพี่|kàad-tun khráb pêe|A loss, Pêe Wǎan.
?|สี่สิบบาท ดีไหม|sèe-sìb bàad. dee mái?|Forty baht. Is that good?
+|ดีมากครับ|dee mâag khráb|Yes, very good.
-|ไม่ดีครับ|mâi dee khráb|No, that isn’t good.
c_party|3|c_fun maag c_agreedeal
you|There are lights in the window, everybody’s here, and it’s great fun. Pêe Wǎan has something behind her back, and whatever she asks, your answer is yes.
?|สนุกไหม|sà-nùg mái?|Are you having fun?
+|สนุกมากครับ|sà-nùg mâag khráb|Yes, it’s great fun.
-|ไม่สนุกครับ|mâi sà-nùg khráb|No, it isn’t fun.
?|เป็นหุ้นส่วนกับพี่ไหม|bpen hûn-sùan gàb pêe mái?|Will you be my business partner?
+|ตกลงครับพี่|dtòg-long khráb pêe|It’s a deal, Pêe Wǎan.
-|ไม่ตกลงครับพี่|mâi dtòg-long khráb pêe|No deal, Pêe Wǎan.
cafe_step|2|c_ao c_nueay c_nidnoi
you|Pêe Wǎan from the flat below is having a break on the step outside her shop, and there’s room for you. You’re a little tired, and you’d love some iced tea.
?|เอาชาเย็นไหม|ao chaa-yen mái?|Would you like some iced tea?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
?|เหนื่อยไหม|nùeay mái?|Are you tired?
+|เหนื่อยนิดหน่อยครับ|nùeay níd-nòi khráb|Yes, a little.
-|ไม่เหนื่อยครับ|mâi nùeay khráb|No, I’m not tired.
end|She left a job with numbers to open this shop, she says. Her advice, if you ever want one: save six months’ rent first, and never count ceiling tiles.
cafe_bag|2|c_chohb k_kom k_briao c_ao
you|Hia Léng’s pick-up is parked in the soi with the back open, and it smells wonderful. You like your coffee bitter, and you’d like a small bag.
?|ชอบขมหรือเปรี้ยว|chôhb kǒm rǔe bprîaw?|Do you like it bitter or sour?
+|ชอบขมครับ|chôhb kǒm khráb|I like it bitter.
-|ชอบเปรี้ยวครับ|chôhb bprîaw khráb|I like it sour.
?|เอาถุงเล็กไหม|ao tǔng lég mái?|Would you like a small bag?
+|เอาครับ|ao khráb|Yes, please.
-|ไม่เอาครับ|mâi ao khráb|No, thank you.
f_rehearse|2|c_prohm y_wai c_speak c_gohn
you|Wednesday evening, on the sofa. Your partner is going to be everyone in the family, one at a time, so that you can practise. You’re ready, and you know that the wâi comes before anything you say.
?|พร้อมไหม|próhm mái?|Are you ready?
+|พร้อมครับ|próhm khráb|I’m ready.
-|ไม่พร้อมครับ|mâi próhm khráb|I’m not ready.
?|ไหว้ก่อนหรือพูดก่อน|wâi gòhn rǔe pûud gòhn?|Do you wâi first, or speak first?
+|ไหว้ก่อนครับ|wâi gòhn khráb|I wâi first.
-|พูดก่อนครับ|pûud gòhn khráb|I speak first.
f_yaai|2|c_yesright c_nidnoi|เจ็บ=jèb=hurt
you|You’re on the mat. Khun Yaai has moved closer, to have a proper look at you. You two are a couple, and your legs hurt a little from sitting on the floor.
?|เป็นแฟนกันใช่ไหมลูก|bpen faen gan châi mái lûug?|You two are a couple, aren’t you, dear?
+|ใช่ครับยาย|châi khráb yaai|Yes, we are, Grandma.
-|ไม่ใช่ครับยาย|mâi châi khráb yaai|No, we aren’t, Grandma.
?|เจ็บขาไหม|jèb kǎa mái?|Do your legs hurt?
+|เจ็บนิดหน่อยครับ|jèb níd-nòi khráb|Yes, a little.
-|ไม่เจ็บครับ|mâi jèb khráb|No, they don’t hurt.
f_lunch|2|c_aroi c_im c_laewalready c_yang
you|Your plate was empty for about four seconds. Mâe Ohn is holding the rice spoon. It’s delicious, and you’re full.
?|อร่อยไหมลูก|à-ròi mái lûug?|Is it good, dear?
+|อร่อยครับแม่|à-ròi khráb mâe|It’s delicious, Mum.
-|ไม่อร่อยครับแม่|mâi à-ròi khráb mâe|It isn’t good, Mum.
?|กินอีกไหมลูก|gin ìig mái lûug?|Will you have some more, dear?
+|อิ่มแล้วครับแม่|ìm láew khráb mâe|I’m full, Mum.
-|ยังไม่อิ่มครับแม่|yang mâi ìm khráb mâe|I’m not full yet, Mum.
f_album|2|c_knowfact c_cute maag
you|Bpâa Jǔm has put the album on your knees, so you can’t get up. You don’t know who the child in the photo is, but it’s a very cute one.
?|นี่ใคร รู้ไหม|nêe krai? rúu mái?|Who’s this? Do you know?
+|ไม่รู้ครับ|mâi rúu khráb|No, I don’t know.
-|รู้ครับ|rúu khráb|Yes, I know.
?|น่ารักไหม|nâa-rág mái?|Cute?
+|น่ารักมากครับ|nâa-rág mâag khráb|Very cute.
-|ไม่น่ารักครับ|mâi nâa-rág khráb|Not cute.
end|It’s your partner, aged six. Then she tells you the secret: that was the year your partner ran away from home, got as far as the shop next door, and fell asleep behind the rice sacks.
f_fan|2|c_chuay c_dai y_mun c_laewalready
you|You’re on the floor with Pôh and a fan in pieces. He has said four words since lunch. You can help him, and in the end the blades turn.
?|ช่วยได้ไหม|chûay dâai mái?|Can you help?
+|ช่วยได้ครับพ่อ|chûay dâai khráb pôh|Yes, I can help, Dad.
-|ช่วยไม่ได้ครับพ่อ|chûay mâi dâai khráb pôh|I can’t help, Dad.
?|หมุนไหม|mǔn mái?|Is it turning?
+|หมุนแล้วครับพ่อ|mǔn láew khráb pôh|Yes, it’s turning, Dad.
-|ไม่หมุนครับพ่อ|mâi mǔn khráb pôh|It isn’t turning, Dad.
f_sunday|2|c_yang c_eat c_laewalready c_ao
you|You were passing, more or less. The gate is open, and something is frying. You haven’t eaten, and you’d love to take some fish home.
?|กินข้าวหรือยังลูก|gin kâaw rǔe yang lûug?|Have you eaten yet, dear?
+|ยังครับแม่|yang khráb mâe|Not yet, Mum.
-|กินแล้วครับแม่|gin láew khráb mâe|Yes, I’ve eaten, Mum.
?|เอาปลากลับบ้านไหม|ao bplaa glàb bâan mái?|Would you like to take some fish home?
+|เอาครับแม่|ao khráb mâe|Yes, please, Mum.
-|ไม่เอาครับแม่|mâi ao khráb mâe|No, thank you, Mum.
end|She had packed five bags. You settle on two, and a third that you only find when you get home.
`)}
