// CONTENT ONLY. Things for your home: id | shop | room | price in baht (1 coin = 1 baht) | x,y in the room, then the label's x,y | counting word first, then two that don't fit
const HOMEWARE=`gaewgaafae|cafe|hkitchen|50|556,440,556,452|ใบ bai,ตัว dtua,เล่ม lêm
puangmaalai|market|hdoor|60|498,212,392,216|พวง puang,ตัว dtua,เล่ม lêm
gaprao|market|hlaundry|75|716,372,716,376|ต้น dtôn,ผืน pǔen,ตัว dtua
tianhohm|cafe|hbath|95|356,378,300,314|เล่ม lêm,ใบ bai,ตัว dtua
buarodnaam|super|hlaundry|110|424,528,454,534|อัน an,ต้น dtôn,คน khon
maigrataang|market|hkitchen|120|690,222,690,234|ต้น dtôn,ผืน pǔen,เล่ม lêm
maidtiiyung|super|hlaundry|130|218,166,218,22|อัน an,คน khon,ต้น dtôn
promched|super|hbath|135|612,552,560,522|ผืน pǔen,ใบ bai,ตัว dtua
gluaymai|market|hbath|160|470,236,470,248|ต้น dtôn,เล่ม lêm,คัน kan
dtagraapaa|super|hbath|165|742,506,742,512|ใบ bai,ผืน pǔen,ต้น dtôn
gradinglom|market|hlaundry|180|804,160,804,164|อัน an,คน khon,ต้น dtôn
mohnkaang|market|hbed|220|366,460,338,482|ใบ bai,ต้น dtôn,คัน kan
maewgwag|cafe|hdoor|230|748,416,806,420|ตัว dtua,ผืน pǔen,คัน kan
krueangbpan|cafe|hkitchen|240|482,132,482,22|เครื่อง krûeang,ผืน pǔen,เล่ม lêm
ruubwaad|market|hliving|270|466,372,466,250|รูป rûub,ตัว dtua,คัน kan
lampohng|super|hliving|280|42,264,60,272|ตัว dtua,ใบ bai,ผืน pǔen
dtuggadtaa|market|hbed|290|516,452,532,494|ตัว dtua,ผืน pǔen,ต้น dtôn
kohmhua|cafe|hbed|310|222,376,222,380|ดวง duang,ต้น dtôn,เล่ม lêm
giitaa|market|hliving|340|590,392,590,214|ตัว dtua,คัน kan,ใบ bai
dtuujodmaai|super|hdoor|360|364,292,364,294|ตู้ dtûu,ผืน pǔen,คัน kan
mohtohd|super|hkitchen|390|270,132,262,22|ใบ bai,ผืน pǔen,เล่ม lêm
dtuubplaa|market|hliving|420|784,298,784,206|ตู้ dtûu,ผืน pǔen,เล่ม lêm
krueangchong|cafe|hkitchen|450|376,132,376,138|เครื่อง krûeang,ต้น dtôn,ผืน pǔen
grabpaodoentaang|super|hdoor|650|150,540,140,534|ใบ bai,ดวง duang,ผืน pǔen
hunyon|super|hliving|890|790,550,790,502|ตัว dtua,คัน kan,ผืน pǔen
krueangfohg|super|hbed|950|567,508,528,352|เครื่อง krûeang,ต้น dtôn,ผืน pǔen`.split('\n').map(r=>{const [id,shop,room,price,at,cl]=r.split('|');return {id,shop,room,price:+price,at:at.split(',').map(Number),cl:cl.split(',').map(c=>{const [th,rom]=c.split(' ');return {th,rom}})}});
// How each seller ends a sentence. Only the market lets you bargain.
const SELLER={super:{who:'fon',end:['ค่ะ','khâ'],q:['คะ','khá']},cafe:{who:'beem',end:['ครับ','khráb'],q:['ครับ','khráb']},market:{who:'mai',end:['จ้ะ','jâ'],q:['จ๊ะ','já'],haggle:1}};
const THINK={th:'ขอคิดดูก่อน',rom:'kǒh kíd duu gòhn',en:'Let me think about it.'};
const HAGGLE=[{th:'ลดหน่อยได้ไหม',rom:'lód nòi dâai mái',en:'Could you bring the price down a little?'},{th:'เอาแพงกว่านี้ได้ไหม',rom:'ao paeng gwàa née dâai mái',en:'Could I have it more expensive?'},{th:'มีใหญ่กว่านี้ไหม',rom:'mee yài gwàa née mái',en:'Have you got a bigger one?'}];
const baht=n=>{const h=n/100|0,t=(n%100)/10|0,u=n%10,a=[];if(h)a.push(NUM[h-1],['ร้อย','rói']);if(t)a.push(t===1?['สิบ','sìb']:[(t===2?'ยี่':NUM[t-1][0])+'สิบ',(t===2?'yêe':NUM[t-1][1])+'-sìb']);if(u)a.push(u===1&&n>10?['เอ็ด','èd']:NUM[u-1]);return {th:a.map(x=>x[0]).join('')+'บาท',rom:a.map(x=>x[1]).join(' ')+' bàad'}};
