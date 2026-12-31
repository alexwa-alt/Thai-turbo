// CONTENT ONLY. "What they remember" under the picture at the housewarming (storyParty in src/08-stories.js). Told at a party: fond, funny, never a telling off.
// A line is offered only when the save shows that it happened, so each must be true of every way of getting there.
MORE.remember={
 // keep('loop.did'): something that went wrong in a lesson, or what you chose where either answer was fine. See the rounds with mem: in data/loops.js
 did:{
  corridor:[['naen','Khun Naen still remembers saying goodnight and leaving you in the corridor.']],
  buffalo:[['mana','Khun Maa-ná says the buffalo at the end of the line was asking after you.']],
  toolbox:[['eg','Châang Èg remembers you helping the flood along. He’s come in boots, just in case.']],
  hat:{yes:[['dtim','Bpâa Dtǐm still says the pink hat suited you. She put it on you herself.']],no:[['dtim','Bpâa Dtǐm has come in the pink hat. You’re not getting it back.']]},
  socks:{yes:[['dtim','Bpâa Dtǐm is still offering to turn the rest of your socks pink.']],no:[['dtim','Bpâa Dtǐm still won’t say where she hid those pink socks.']]},
  cat:[['dtay','Dtây now checks every chair for a cat before sitting down. Your advice about the old one didn’t help.']],
  dance:[['jiab','Auntie Jíab hasn’t forgotten your date to go dancing, in the park, at six in the morning.']],
  fish:[['jiab','Auntie Jíab has brought you a fish. She’s under the impression that you love them.'],['ploi','Mǒh Ploi says there’s still an awful lot about fish in your notes.']],
  photo:{yes:[['wichai','Khun Wí-chai says you were the first person that day who liked their own photo.']],no:[['wichai','Khun Wí-chai says that disliking your own photo is a good sign. He dislikes his.']]},
  hair:{yes:[['nog','Pêe Nóg remembers you asking for the side to go as well. She says you’ve got lovely ears.']],no:[['nog','Pêe Nóg has been looking at the long bit over your ear all evening. She’s brought her scissors.']]},
  frill:{yes:[['mint','Nóhng Mín says nobody else has ever wanted that frilly shirt.']],no:[['mint','Nóhng Mín says the frilly shirt is still there, if you change your mind.']]},
  egg:{yes:[['bee','Bee still says you never mentioned taking it out of the shell.']],no:[['bee','Bee still has one egg in the box, and won’t hear of frying it.']]},
  sing:{yes:[['wichai','Khun Wí-chai says you sing with a lot of courage.']],no:[['wichai','Khun Wí-chai has kept a song for you, in case you feel like it now.']]}},
 // a part of the housewarming story that you played, by its episode
 ep:{
  key:['naen','Khun Naen says you got into your own flat on the very first day. Eventually.'],
  parcel:['gohf','Nóhng Góhf remembers you turning down a parcel that wasn’t yours.'],
  train:['mana','Khun Maa-ná says you got out of that station and found your way back to Siam.'],
  leak:['eg','Châang Èg says you got the water stopped and agreed a price, all while standing in it.'],
  pink:['dtim','Bpâa Dtǐm says you stayed friendly about the shirt. Not everyone does.'],
  card:['pim','Khun Pim says you got your card back from the machine, and some cash. She calls that a good day.'],
  chair:['dtay','Dtây says you were very decent about the chair.'],
  ill:['jiab','Auntie Jíab says you look far better than the week she had to look after you.'],
  med:['aem','Khun Aem says you brought the wrong medicine back and got the right one.'],
  rash:['ploi','Mǒh Ploi says you got over those spots in time to eat everything tonight.'],
  visa:['wichai','Khun Wí-chai says your visa was stamped with a whole minute to spare.'],
  hair:['nog','Pêe Nóg says you took that fringe very kindly.'],
  shirt:['mint','Nóhng Mín remembers the price tag. You so nearly wore it.'],
  short:['fon','Nóhng Fǒn says you fed a party on a day with no limes and no garlic.'],
  burnt:['bee','Bee says the rice burnt, and you still fed everybody.']},
 // a finished farm quest
 quest:{
  fence:['daeng','Lung Daeng says a buffalo got into your vegetables, and you coped like a farmer.'],
  sale:['noi','Bpâa Nói says you sold her mangoes she was happy with. She doesn’t say that often.'],
  market:['mai','Jéh Mài says you did her shopping and came back with the right things.'],
  soup:['nit','Pêe Níd says the soup was saved, and gives you some of the credit.'],
  truck:['dtom','Châang Dtôhm says you explained what was wrong with that truck better than the truck did.'],
  back:['ploi','Mǒh Ploi says you explained Lung Daeng’s back better than he would have.'],
  plan:['saa','Yaai Sǎa says you got the fair ready when nothing had been hung up.'],
  fair:['saa','Yaai Sǎa says you told her the whole story of the fair, right to the end.']},
 // every part of the story played, none skipped
 all:['dtay','Dtây says you saw the whole thing through, from the wrong key to the karaoke.'],
 // any guest can tell these. {name} is the one telling, {n} a count, {thing} something in your flat
 chats:'{name} says the two of you have had {n} proper chats.',
 bought:'{name} has been counting. You’ve bought {n} things for the flat, and asked for them in Thai.',
 one:'{name} has spotted the {thing}. You asked for it in Thai.',
 haggled:'{name} heard you got the {thing} for less than the asking price. Word travels.',
 days:'{name} heard you’ve practised on {n} different days, and is quietly impressed.'};
