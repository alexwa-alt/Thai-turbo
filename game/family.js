// CONTENT ONLY. The side story: meeting your partner's family. Only what the first screen needs. The rest is in data/family.js, and src/51-family.js joins them.
// {N} is the name the player types for their partner. {he} {him} {his} follow what they chose, with a capital when written {He} {His}. src/51-family.js fills them in.
// Thai lines never hold the name, so they can all be checked by a Thai speaker as they stand.
PLACE_WORDS.family=`
y_puuyai|ผู้/ใหญ่|pûu-yài|grown-ups; your elders|khon คน
y_maarayaad|มา/ร*/ยาท*|{m:ม}aa-{r:ร}á-{y:ย}âad|manners
y_naenamdtua|แนะ/นำ/ตัว|{n:น}áe-{n:น}am-{dt:ต}ua|introduce yourself
y_kob|คบ*|kó{b:บ}|go out with; be friends with
y_sohm|ซ้อม|sóh{m:ม}|rehearse; practise
y_turian|ทุ/เรียน|tú-{r:ร}ia{n:น}|durian|lûug ลูก
y_wai|ไหว้|{w:ว}âi|greet with palms together
y_kaorob|เคา/รพ*|{k:ค}ao-{r:ร}ób|respect
y_tohd|ถอด|tòh{d:ด}|take off (shoes, clothes)
y_suea|เสื่อ|{s:ส}ùea|woven mat|pǔen ผืน
y_gom|ก้ม*|{g:ก}ô{m:ม}|bend down; lower your head
y_huudtueng|หู/ตึง|{h:ห}ǔu-{dt:ต}ue{ng:ง}|hard of hearing
y_pabpiab|พับ/เพียบ|pá{b:บ}-pîa{b:บ}|sit with both legs to one side
y_neb|เหน็บ|{n:น}è{b:บ}|pins and needles
y_gabkaao|กับ/ข้าว|{g:ก}à{b:บ}-{k:ข}âaw|dishes to eat with rice|yàang อย่าง
y_dtag|ตัก|{dt:ต}à{g:ก}|scoop; serve (food)
y_chohnglaang|ช้อน/กลาง|chóh{n:น}-{g:ก}{l:ล}aa{ng:ง}|serving spoon|kan คัน
y_namprig|น้ำ/พริก|{n:น}ám-p{r:ร}í{g:ก}|chilli dip|tûay ถ้วย
y_bplaaraa|ปลา/ร้า|{bp:ป}{l:ล}aa-{r:ร}áa|fermented fish
y_fiimue|ฝี/มือ|fěe-mue|skill; someone’s cooking
y_chom|ชม*|cho{m:ม}|praise; compliment
y_gliang|เกลี้ยง|{g:ก}{l:ล}îa{ng:ง}|with nothing left (a plate)
y_sohd|โสด|{s:ส}òh{d:ด}|single; not in a relationship
y_jingjang|จริง*/จัง|ji{ng:ง}-ja{ng:ง}|serious; in earnest
y_anaakod|อ*/นา/คต*|à-{n:น}aa-kód|future
y_laan|หลาน|{l:ล}ǎa{n:น}|grandchild; niece or nephew|khon คน
y_saew|แซว|sae{w:ว}|tease
y_kiiaai|ขี้/อาย|{k:ข}êe-aai|shy
y_bplianrueang|เปลี่ยน/เรื่อง|{bp:ป}{l:ล}ìa{n:น}-{r:ร}ûea{ng:ง}|change the subject
y_kwaamlab|ความ/ลับ|k{w:ว}aa{m:ม}-{l:ล}á{b:บ}|secret|rûeang เรื่อง
y_dtohndeg|ตอน/เด็ก|{dt:ต}oh{n:น}-{d:ด}è{g:ก}|as a child
y_baipad|ใบ/พัด|{b:บ}ai-pá{d:ด}|fan blade; propeller|bai ใบ
y_mun|หมุน|{m:ม}ǔ{n:น}|turn; spin
y_sanim|ส*/นิม|{s:ส}à-{n:น}ǐ{m:ม}|rust
y_puumjai|ภูมิ*/ใจ|puu{m:ม}-jai|proud
y_kraaonaa|คราว/หน้า|k{r:ร}aao-{n:น}âa|next time`;

Object.assign(PEOPLE,{ohn:{name:'Mâe Ohn',role:'{N}’s mother',place:'family',level:'friend'},pohw:{name:'Pôh',role:'{N}’s father, a man of few words',place:'family',level:'friend'},yaaip:{name:'Khun Yaai',role:'{N}’s grandmother, 84',place:'family',level:'friend'},jum:{name:'Bpâa Jǔm',role:'{N}’s aunt',place:'family',level:'friend'},faen:{name:'{N}',role:'Your partner',place:'family',level:'friend'}});
PLACES.push({id:'family',name:'{N}’s family home',rom:'bâan faen',at:'at the family home',story:'family'});

// Conversations. What each character knows is in data/family.js.
const FAMILY_TALKS=[
 {id:'f_rehearse',who:'faen',at:'hliving',role:'The learner’s partner, playing one relative after another',title:'Five days to go',words:['y_puuyai','y_maarayaad','y_naenamdtua','y_kob','y_sohm'],goal:'Rehearse meeting the family with {N}, and find out what to say to each of them.'},
 {id:'f_yaai',who:'yaaip',title:'Say that again',words:['y_wai','y_suea','y_tohd','y_pabpiab','y_neb'],goal:'Tell Khun Yaai who you are, clearly, until she’s happy with the answer.'},
 {id:'f_lunch',who:'ohn',title:'The fourth helping',words:['y_gabkaao','y_dtag','y_namprig','y_bplaaraa','y_fiimue','y_gliang'],goal:'Praise the food, find out what’s in one dish, and turn down more rice without hurting anyone’s feelings.'},
 {id:'f_album',who:'jum',title:'The photo album',words:['y_dtohndeg','y_laan','y_kiiaai','y_saew','y_kwaamlab','y_bplianrueang'],goal:'Look through the album with Bpâa Jǔm, hear a secret about {N}, and keep one of your own.'},
 {id:'f_fan',who:'pohw',title:'Hold this',words:['y_mun','y_baipad','y_sanim','y_puumjai','y_kraaonaa'],goal:'Mend the fan with Pôh. He uses very few words, so you do the talking.'},
 {id:'f_sunday',who:'ohn',free:1,after:'family',title:'Just passing',words:['y_gabkaao','y_dtag','y_namprig','y_fiimue','y_kraaonaa'],goal:'Drop in on Mâe Ohn, find out how she makes one dish, and leave with less food than she wants to give you.'}
];
for(const t of FAMILY_TALKS){t.brief='';ROLES[t.id]={you:'',idea:''};TALKS.push(t);if(!t.free){t.story=1;STORY_TALKS.push(t)}}

// side: it never joins the queue of main stories, and starts only from its own card or from the Menu.
STORIES.push({id:'family',side:1,title:'Meeting the family',face:'ohn',hook:'A side quest, whenever you like',ask:'Your partner’s family wants to meet you',tease:'Saturday lunch at the family home, with an aunt who has questions.',
 context:'The learner has been going out with {N} for a year. {N} has now taken the learner to meet the family for the first time, at Saturday lunch in their old wooden house in Bangkok: the mother, Mâe Ohn (แม่อร), the father, the grandmother and the aunt, Bpâa Jǔm (ป้าจุ๋ม). The dog is called Kài-dtǔn (ไข่ตุ๋น). {N} is {gender}.',
 finale:{place:'family',title:'Your own plate',go:'Stay a little longer',again:'See the last evening again',cast:['yaaip','jum','faen','ohn','pohw'],
  text:'Khun Yaai has fallen asleep in front of the fan. Bpâa Jǔm has opened her fourth album. Your shoe came back, slightly chewed, and nobody has said who took it. There are six enamel plates on the rack now.',hint:'Your plate is on the wall of your own kitchen. The conversations are in the Menu, under All conversations, and the scenes are under Extra practice. You can drop in on Mâe Ohn at any time.',close:'Say goodbye, for now'},
 chapters:[{title:'Saturday lunch',eps:[
   {id:'invite',who:'faen',at:'hliving',title:'Saturday',coins:60,so:'You have been going out with {N} for a year. {N} invited you to lunch to meet the family, and you rehearsed on the balcony all week.',
    steps:[{t:'words',in:'family',from:0,n:6,of:'the big day'},{t:'scene',id:'f_gift',with:'faen',place:'market'},{t:'loop',id:'f_rehearse',part:'words',place:'hliving'},{t:'loop',id:'f_rehearse',part:'join',place:'hliving'},{t:'talk',id:'f_rehearse'},{t:'loop',id:'f_rehearse',part:'twist',place:'hliving'}]},
   {id:'shoes',who:'ohn',outWho:'yaaip',also:['yaaip'],title:'Shoes off',coins:70,so:'You arrived at the family home in Bangkok and greeted Khun Yaai first, which everybody noticed. The dog, Kài-dtǔn, went off with one of your shoes.',
    steps:[{t:'words',in:'family',from:6,n:4,of:'going in'},{t:'scene',id:'f_greet',with:'yaaip',place:'family'},{t:'words',in:'family',from:10,n:4,of:'sitting down'},{t:'hunt',place:'family',n:4,again:1},{t:'loop',id:'f_yaai',part:'words',place:'family'},{t:'loop',id:'f_yaai',part:'join',place:'family'},{t:'talk',id:'f_yaai'},{t:'loop',id:'f_yaai',part:'twist',place:'family'}]},
   {id:'rice',who:'ohn',title:'A little more rice',coins:70,so:'Mâe Ohn cooked nine dishes and filled your plate every time it was empty. You tried the fermented fish.',
    steps:[{t:'words',in:'family',from:14,n:4,of:'the table'},{t:'scene',id:'f_table',with:'ohn',place:'family'},{t:'words',in:'family',from:18,n:4,of:'the cooking'},{t:'hunt',place:'family',n:5,again:1},{t:'loop',id:'f_lunch',part:'words',place:'family'},{t:'loop',id:'f_lunch',part:'join',place:'family'},{t:'talk',id:'f_lunch'},{t:'loop',id:'f_lunch',part:'twist',place:'family'}]},
   {id:'questions',who:'jum',title:'Twenty questions',coins:70,so:'Bpâa Jǔm asked about your salary and the wedding date, and you dodged both. Then she told you a secret about {N} at the age of six.',
    steps:[{t:'words',in:'family',from:22,n:5,of:'love and family'},{t:'scene',id:'f_aunt',with:'jum',place:'family'},{t:'words',in:'family',from:27,n:4,of:'the photo album'},{t:'loop',id:'f_album',part:'words',place:'family'},{t:'loop',id:'f_album',part:'join',place:'family'},{t:'talk',id:'f_album'},{t:'loop',id:'f_album',part:'twist',place:'family'}]},
   {id:'fan',who:'pohw',outWho:'ohn',also:['ohn'],title:'The fan',coins:120,so:'You helped Pôh mend the fan. He had heard you rehearsing outside the gate. Then you were given an enamel plate of your own, with your name on it.',
    steps:[{t:'words',in:'family',from:31,n:5,of:'the broken fan'},{t:'scene',id:'f_mend',with:'pohw',place:'family'},{t:'hunt',place:'family',n:5,again:1},{t:'loop',id:'f_fan',part:'words',place:'family'},{t:'loop',id:'f_fan',part:'join',place:'family'},{t:'talk',id:'f_fan'},{t:'loop',id:'f_fan',part:'twist',place:'family'}]}]}],
 end:'It’s an enamel plate, like theirs. Pôh has painted your name on it, and he’s spelt it almost right. Tonight it hangs on your kitchen wall.'});
// Who is in the house, episode by episode. After the story it's Mâe Ohn.
const FAMILY_WHO=['ohn','ohn yaaip','ohn yaaip','jum yaaip','pohw ohn','ohn pohw'];
