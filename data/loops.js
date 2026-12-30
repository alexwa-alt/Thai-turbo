// CONTENT ONLY. The learning loop of a story part (src/61-loop.js): the problem first, then its words one or two at a time, each brought back from memory, then the reply, the conversation, and once more with a twist.
// One entry for each conversation that has a loop. The engine makes the turns; this says what they are about.
//  who, place: who asks, and the picture it happens in.   see: what has happened, in English.   q: what they ask.   art: how the picture starts
//  words: the word ids to teach at levels 1, 2 and 3 and up.   how: what to do with each one when it's new: {tap: something in the picture} or {art: what the picture then shows, do: the button, say: a line to hear}
//  pair: [what the picture shows, the reply that fits it], and the same for the other. join: the two pairs at each level
//  reply: the line you'll need in the conversation. gap: the word left out of it. ask: what to say, in English
//  then: what else the conversation asks at that level, taught after the reply
//  twist: the same words in a new place, with less help. art, q, then the reply that's true and the one that isn't
MORE.loops={p_key:{who:'naen',place:'condo',art:'stuck',see:'Your new key is stuck in the door. Khun Naen comes over to help.',
 q:L('กุญแจใช้ได้ไหมคะ','gun-jae chái dâai mái khá?','Does the key work?'),
 words:[['gunjae','c_dai','mai'],['gunjae','c_dai','mai','c_use','laeghohng'],['gunjae','bpradtuu','laeghohng','keegaad','lif']],
 how:{gunjae:{tap:'gunjae'},bpradtuu:{tap:'bpradtuu'},keegaad:{tap:'keegaad'},lif:{tap:'lif'},
  c_dai:{art:'open',do:'Watch a key that works',say:L('ใช้ได้','chái dâai','It works.')},
  mai:{art:'stuck',do:'Turn the key',say:L('ไม่ได้','mâi dâai','No, it doesn’t.')},
  c_use:{art:'stuck',do:'Turn the key',say:L('ใช้ไม่ได้','chái mâi dâai','It doesn’t work.')},
  laeghohng:{art:'plate',do:'Look at the door',say:L('แปดหนึ่งแปด','bpàed nùeng bpàed','eight one eight')}},
 join:[[['open',L('ได้ครับ','dâai khráb','Yes, it does.')],['stuck',L('ไม่ได้ครับ','mâi dâai khráb','No, it doesn’t.')]],
  [['open',L('ใช้ได้ครับ','chái dâai khráb','It works.')],['stuck',L('ใช้ไม่ได้ครับ','chái mâi dâai khráb','It doesn’t work.')]]],
 reply:[{l:L('ไม่ได้ครับ','mâi dâai khráb','No, it doesn’t.'),gap:'dâai',not:['bpàed','gun-jae'],ask:'The key doesn’t work. Tell her.'},
  {l:L('กุญแจใช้ไม่ได้ครับ','gun-jae chái mâi dâai khráb','The key doesn’t work.'),gap:'dâai',not:['bpàed','chái'],ask:'Tell Khun Naen what’s wrong.'}],
 then:[{see:'She’ll want to know which floor you’re on, too.',art:'floors',words:[{th:'แปด',rom:'bpàed',en:'eight',tap:'8'},{th:'สิบ',rom:'sìb',en:'ten',tap:'10'}]},
  {see:'She’ll want your room number, too.',art:'plate',ask:'Tell her your room number.',l:L('แปดหนึ่งแปดครับ','bpàed nùeng bpàed khráb','Eight one eight.')}],
 twist:{who:'jiab',see:'The right key works. As you carry your suitcases in, Auntie Jíab from next door puts her head out. She’s having trouble with things too, and wonders if it’s only her.',
  t:[{art:'card',q:L('คีย์การ์ดใช้ได้ไหมจ๊ะ','kee-gáad chái dâai mái já?','Does your key card work?'),is:0,look:'Your card opens the door.'},
   {art:'lift',q:L('ลิฟต์ใช้ได้ไหมจ๊ะ','líb chái dâai mái já?','Does the lift work?'),is:1,look:'You press the button. A red light comes on, and nothing moves.'}],
  all:{art:'lift',q:L('คีย์การ์ดกับลิฟต์ใช้ได้ไหมจ๊ะ','kee-gáad gàb líb chái dâai mái já?','Do the key card and the lift work?'),look:'Your card opened the door, but the lift isn’t moving.',l:L('คีย์การ์ดใช้ได้ แต่ลิฟต์ใช้ไม่ได้ครับ','kee-gáad chái dâai, dtàe líb chái mâi dâai khráb','The key card works, but the lift doesn’t.')},
  end:'Auntie Jíab is glad it isn’t only her. She’s off to tell Khun Naen about the lift, and you’re home.'}}};
// The one meaning a beginner needs for now, for words whose full meaning takes some explaining
MORE.plain={c_dai:{en:'can; yes, it does'},c_laewalready:{en:'already'},c_duay:{en:'too; as well'}};
