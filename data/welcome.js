// CONTENT ONLY. The first five minutes for somebody new: five words, then a coffee ordered with them (src/59-welcome.js).
// id: the word in the coffee shop's list, if it has one, so that it comes back in reviews.
MORE.welcome={
 words:[
  {...L('กาแฟ','gaa-fae','coffee')},{...L('เย็น','yen','cold; iced')},{id:'gaew',...L('แก้ว','gâew','a cup or a glass')},{id:'waannoi',...L('หวานน้อย','wǎan-nói','not too sweet')},{...L('ขอ','kǒh','could I have')}],
 // the order, one tile at a time
 tiles:[['kǒh','could I have'],['gaa-fae','coffee'],['yen','iced'],['gâew nùeng','one glass'],['khráb','a polite ending']],
 order:L('ขอกาแฟเย็นแก้วหนึ่งครับ','kǒh gaa-fae yen gâew nùeng khráb','Could I have an iced coffee, please?'),
 ask:L('รับอะไรดีครับ','ráb à-rai dee khráb?','What can I get you?'),
 sweet:L('หวานไหมครับ','wǎan mái khráb?','Would you like it sweet?'),
 less:L('หวานน้อยครับ','wǎan-nói khráb','Not too sweet, please.'),
 other:L('เย็นครับ','yen khráb','Iced, please.'),
 done:L('ได้ครับ รอสักครู่นะครับ','dâai khráb. roh sàg-krûu ná khráb','Sure. It won’t be long.')};
