// The words a beginner meets first (data/welcome.js) are ones people really say. How common each one is in spoken Thai, 1 being the commonest:
// worked out from the Thai film and television subtitles in github.com/hermitdave/FrequencyWords, split into words first. New ones need a number, or a reason, here.
const RANK={"bpid": 841, "bpoed": 304, "c_ao": 59, "c_aroi": 519, "c_askfor": 207, "c_big": 1058, "c_chohb": 253, "c_chuay": 126, "c_coolevening": 761, "c_dai": 10, "c_eat": 594, "c_friend": 132, "c_glaiclose": 719, "c_godown": 252, "c_goup": 80, "c_here": 330, "c_hot": 1036, "c_howmuch": 767, "c_hungry": 710, "c_ill": 1814, "c_kaojai": 57, "c_left": 1139, "c_maibpenrai": 50, "c_medicine": 637, "c_name": 181, "c_nidnoi": 789, "c_poh": 341, "c_right": 700, "c_small": 848, "c_sorry": 28, "c_speak": 85, "c_towork": 420, "c_wait": 154, "c_well": 846, "c_where": 177, "c_you": 6, "glai": 1714, "gunjae": 1176, "hohngnaam": 1432, "johd": 1878, "mai": 1, "mee": 23, "naam": 1018, "ngoensod": 2448, "pae": 1137, "paeng": 2981, "sathaanii": 2131, "sia": 1294, "taangohg": 2342, "tuug": 137};
// Less common in films, but needed from the first day
const NEEDED={
 "c_ache": "what you tell a pharmacist",
 "c_gooutfun": "the first thing strangers ask",
 "c_pedhot": "asked with almost every order",
 "c_sweet": "asked with every drink",
 "chegbin": "how every meal out ends",
 "dtrongbpai": "the driver can’t do without it. It counts as two words in the list",
 "tohngsia": "what visitors most often need a pharmacist for",
 "tung": "asked at every till"
};
const {run,seed}=require('./lib');
run(async({ok,open})=>{const g=await open({state:seed()}),W=await g.ev(()=>({first:Object.entries(WELCOME.first).map(([p,x])=>[p,x.ids]),talks:Object.entries(WELCOME.talks).map(([k,t])=>[k,t.words.flatMap(x=>x.id||[]),t.turns.map(q=>q.two.length)]),needs:Object.values(WELCOME.needs),miss:[...Object.values(WELCOME.first).flatMap(x=>x.ids),...Object.values(WELCOME.talks).flatMap(t=>t.words.flatMap(x=>x.id||[]))].filter(id=>!word(id))}));
 ok('every word is in the game',!W.miss.length,W.miss.join(' '));
 const all=[...new Set([...W.first.flatMap(x=>x[1]),...W.talks.flatMap(x=>x[1])])],odd=all.filter(id=>!(RANK[id]<=3000)&&!NEEDED[id]);ok('each is among the 3,000 most often said, or needed from the first day',!odd.length,odd.join(' '));
 ok('most are common',all.filter(id=>RANK[id]).length>=all.length*.8,`${all.filter(id=>RANK[id]).length} of ${all.length}`);
 for(const [p,ids] of W.first)ok(p+': five or more, none twice',ids.length>=5&&new Set(ids).size===ids.length);
 ok('two answers to every question',W.talks.every(t=>t[2].every(n=>n===2)));ok('every choice leads to a conversation and three places with a list',W.needs.every(n=>W.talks.some(t=>t[0]===n.talk)&&n.next.length===3&&n.next.every(p=>W.first.some(f=>f[0]===p))));
 ok('getting around starts with left and right',W.first.find(f=>f[0]==='taxi')[1].slice(0,2).join()==='c_left,c_right');
 // a beginner who finds the taxi alone gets them first as well, and somebody further on doesn't
 const b=await open({state:seed({set:{sp:1,lvl:'new'}})});ok('a beginner meets them first anywhere',await b.ev(()=>{startMeet('taxi',5);return meet.q.map(w=>w.id).join()})==='c_left,c_right,dtrongbpai');
 ok('others get the place’s own words',!(await g.ev(()=>{startMeet('taxi',5);return meet.q.map(w=>w.id)})).includes('c_left'))});
