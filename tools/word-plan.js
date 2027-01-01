// Writes docs/learning/word-plan.md: for each conversation, in play order, what it teaches and which older everyday words it should bring back.
// Run: ./build.sh && node tools/word-plan.js. Don't remake it once lessons are being rewritten from it: the rows are then edited by hand, and tests/recur.js reads them.
const fs=require('fs'),path=require('path'),{run}=require('../tests/lib.js'),C=require('./corpus.js');
const F=path.join(__dirname,'../docs/learning/word-plan.md'),AIM=4,MOST=6;

// Topics, to keep a word where it fits. H home, F food and drink, S shopping and money, T travel, B body and health, P people, W work and papers, N country and weather, C clothes and looks.
const map=s=>Object.fromEntries(s.split(';').flatMap(g=>{const [t,l]=g.split(':');return l.trim().split(/\s+/).map(x=>[x,t.trim()])}));
const TALK=map(`H:p_key p_leak p_chair condo hbath; HT:hdoor; HS:p_parcel; T:taxi p_train t_stop t_flat bts truck roadside; TN:t_lost waterfall; TS:t_ticket vans; F:cafe c_menu soup; FP:food f_lunch f_sunday; FS:super p_short shop cafe_bag;
 HC:p_pink hlaundry; SW:p_card bank c_sums; HB:hbed; B:p_med pharm gym massage back; BF:p_rash t_ill; W:c_permit immig p_visa; C:p_hair salon; CS:mall; FH:p_burnt hkitchen; HP:p_noise hliving; P:p_toast fair plan f_rehearse f_yaai f_album;
 TPN:t_plan; CST:t_pack; HTP:t_room; PNC:t_jumper; PT:t_fire; WPH:c_keys; FSW:c_beans c_opening; WH:c_sign; FW:c_cakes; WFH:c_inspect; FWP:c_review cafe_step; WP:c_party; PH:f_fan; BW:hospital; FSN:mango; SN:bpui; NP:kwaai stars; N:storm; STF:gifts; HT:guest`);
const WORD=map(`H:ตึก ชั้น เลขห้อง แอร์ ค่าไฟ ไฟ ท่อ รั่ว ซักผ้า เก้าอี้ หัก ติดตั้ง บันได ผนัง ฝุ่น ห้องน้ำ ห้องครัว ตัน ล้างจาน รีด สะอาด; HS:หาไม่เจอ ฝาก; T:รถติด จอด ซ้าย ขวา สาย สถานี แผนที่ ทางออก เที่ยว รถไฟ รอบ ที่นั่ง ศาลา ลาก ยาง ตรงข้าม ทาง ตรง ขึ้น ลง ทะเล น้ำมัน ป้าย;
 F:หวานน้อย น้ำแข็ง กลับบ้าน อาหาร ทอด กุ้ง รสชาติ สูตร เกลือ แป้ง ผัด ผัก หิว พริก กับข้าว ตัก ฝีมือ อิ่ม สุก ดิบ ชา; FS:ตลาด กำ; S:จ่าย เงินสด เติมเงิน ลด เงินย่อย คิวอาร์โค้ด โอน บัญชี ค่าธรรมเนียม คุ้ม แถม เหมา;
 FSH:โต๊ะ; W:รหัส เซ็น สำเนา ที่อยู่ คำขอ ยื่น อนุมัติ เจ้าหน้าที่ เอกสาร ติดต่อ กฎ ลาออก ทุน สัญญา เจ้าของ ต้นทุน ลูกค้า กำไร ภาษี ค่าจ้าง ลงทุน สาขา ผู้ประกอบการ พนักงาน บริการ ประกัน ยกเลิก; B:แพ้ เป็นไข้ เจ็บคอ น้ำมูกไหล พักผ่อน ป่วย ไอ ยาแก้ไอ ท้องเสีย ยา อาการ หัว โรงพยาบาล แขน ขา ออกกำลังกาย กล้ามเนื้อ ยืด นวด ไหล่ เบา แรง หนัก เจ็บ เหนื่อย;
 C:ตัด กระจก ห้องลอง ขาว เปื้อน กางเกง; P:แขก ปาร์ตี้ น้ำใจ ผู้ใหญ่ มารยาท คบ ไหว้ เคารพ ก้ม ชม หลาน อนาคต น่ารัก ภูมิใจ ฉลอง ทำบุญ บริจาค วันเสาร์ วันอาทิตย์; N:ภูเขา ฝน รั้ว เมล็ด ยืม ตก`);

// Rare or stiff words a commoner taught one could stand in for, where nothing in the story is lost: [word, instead]
const SWAPS=[['เกลี้ยง','หมด'],['กลมกล่อม','อร่อย'],['ออเดอร์','สั่ง'],['ผู้ประกอบการ','เจ้าของ'],['อนุมัติ','ผ่าน'],['ต้นทุน','ทุน'],['คำชม','ชม'],['เครื่องดื่ม','น้ำ'],['เบรกเกอร์','ไฟ'],['ตัดริบบิ้น','เปิด']];

run(async({open,ok})=>{const g=await open(),talks=await C.load(g),words=C.count(talks),ev=C.everyday(),E=words.filter(ev),load=talks.map(()=>[]),short=[];
 const tags=(m,k)=>m[k]||'',fit=(w,i)=>{const t=tags(WORD,w.th);return (!t?2:[...t].some(c=>tags(TALK,talks[i].id).includes(c))?4:0)+(talks[i].at===talks[w.first].at?1:0)};
 // Words with the fewest later conversations go first
 for(const w of [...E].sort((a,b)=>b.first-a.first)){let need=3-w.in.length;const got=[...w.in];
  for(const cap of [AIM,MOST])while(need>0){let best=-1,score=-1e9;for(let i=w.first+1;i<talks.length;i++){if(got.includes(i)||load[i].length>=cap)continue;
     const gap=Math.min(...got.map(j=>Math.abs(i-j))),s=fit(w,i)*10-load[i].length*4+Math.min(gap,6)-Math.max(0,gap-15)*.3;if(s>score){score=s;best=i}}
   if(best<0)break;load[best].push(w);got.push(best);need--}
  if(need>0)short.push([w,need])}
 const R=C.ranks(),cell=l=>l.map(w=>`${w.th} ${w.rom}`).join(' · '),by=new Map(words.map(w=>[w.key,w]));
 const rows=talks.map((t,i)=>{const teach=words.filter(w=>w.first===i).sort((a,b)=>ev(b)-ev(a)),keep=E.filter(w=>w.first<i&&w.in.slice(1,3).includes(i));
  return `| ${i+1} | ${t.id} | ${t.title} | ${cell(teach.filter(ev))} | ${cell(teach.filter(w=>!ev(w)))} | ${cell(load[i])} | ${cell(keep)} |`});
 const n=load.reduce((s,l)=>s+l.length,0),over=load.filter(l=>l.length>AIM).length,poor=load.flatMap((l,i)=>l.filter(w=>fit(w,i)<2).map(w=>w.th)).length;
 const swaps=SWAPS.map(([a,b])=>[words.find(w=>w.th===a),words.find(w=>w.th===b)]).filter(x=>x[0]&&x[1]);
 fs.writeFileSync(F,`# Which words come back where

For each conversation, in the order a level 1 player meets them: what it teaches, and which older everyday words to bring back, so that every everyday word is needed in at least three conversations. First made by \`tools/word-plan.js\` on 1 January 2027. **Edit it by hand from now on:** \`tests/recur.js\` reads the table.

**Play order:** the essentials path (rows 1 to ${C.ESSENTIALS.length}), the housewarming story, the trip, the café, the family side quest, then the other conversations in the order the game lists them.

**Everyday:** rank 3,000 or better in [word-frequency.md](word-frequency.md), plus these compounds the lists miss: ${C.COMPOUNDS.join(' ')}. ${E.length} of the ${words.length} words taught.

## For whoever is rewriting lessons

1. Take your conversation’s row. Every word under **Bring back** and **Keep** must be in a line the level 1 player is shown: the easy chat (\`data/easy_first.js\`) or the level 1 turns of the lesson (\`data/loops*.js\`, \`data/loop-hands*.js\`). Write the word exactly as the row spells it, in Thai and in romanised form, or it isn’t counted.
2. **Teaches** words stay taught, and must be in those lines too. You may swap a rare one (see below), keeping the story events. Then change the row, and every later row that brings it back.
3. A bring-back that doesn’t fit the scene can move to a later conversation: move it in this table, don’t just drop it. Aim for at most ${AIM} in a row.
4. When the lines are written, add the conversation’s id to \`tests/recur-done.txt\`, then run \`./build.sh && tests/run.sh recur\`.
5. Review cards don’t count, and neither do lines the AI makes up.

## Limits

- The plan asks for ${n} bring-backs. ${over} of the ${talks.length} conversations have more than ${AIM}, and none more than ${MOST}.
- Fit was judged by topic only (home, food, travel and so on). ${poor} bring-backs are outside their word’s topic, so check each against the scene.
- ${short.length} everyday words can’t reach three, because too few conversations come after the one that teaches them. Teach them earlier, or accept it: ${short.map(([w,k])=>`${w.th} ${w.rom} (short by ${k})`).join(', ')||'none'}.

## Suggested swaps of rare or stiff words

Suggestions only, and not checked by a Thai speaker.

| Instead of | Use | Taught in |
|---|---|---|
${swaps.map(([a,b])=>`| ${a.th} ${a.rom} (${a.en}) | ${b.th} ${b.rom} | ${talks[a.first].id} |`).join('\n')}

## The table

| # | Conversation | Title | Teaches: everyday | Teaches: rarer | Bring back | Keep |
|---|---|---|---|---|---|---|
${rows.join('\n')}
`);
 ok('plan written',rows.length===talks.length,`${n} bring-backs, ${over} rows over ${AIM}, ${poor} off topic, ${short.length} words short`);
 console.log(Object.keys(WORD).filter(k=>!E.some(w=>w.th===k)).join(' '),'| untagged talks',talks.filter(t=>!TALK[t.id]).map(t=>t.id).join(' '))});
