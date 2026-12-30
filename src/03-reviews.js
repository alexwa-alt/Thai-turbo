/* ---------- spaced repetition: one card per skill, e.g. "gai.hear", "gai.say", "gai.read" ---------- */
const F=FSRS.fsrs({request_retention:.9,enable_fuzz:true}), LIGHT=FSRS.fsrs({request_retention:.85,enable_fuzz:true}), R=FSRS.Rating; // aims to have you remember 90% of words, or 85% on “Lighter”
const pack=c=>({...c,due:+new Date(c.due),last_review:c.last_review?+new Date(c.last_review):null,t:now()});
const unpack=c=>{const {t,...x}=c;return {...x,due:new Date(c.due),last_review:c.last_review?new Date(c.last_review):undefined}};
const fresh=(due=now())=>({...pack(FSRS.createEmptyCard(new Date(due)))});
// A device whose clock ran ahead leaves reviews dated later than now. Those count as just done. A card without usable figures starts again.
function grade(k,r){let c=S.cards[k]&&unpack(S.cards[k]);const t=new Date();if(c?.state&&!(c.stability>0&&c.difficulty>0))c=null;if(c?.last_review>t)c.last_review=t;S.cards[k]=pack((S.set.light?LIGHT:F).next(c||FSRS.createEmptyCard(),t,r).card)}
const parts=k=>{const i=k.lastIndexOf('.');return [k.slice(0,i),k.slice(i+1)]};
const live=k=>{const [id,s]=parts(k),x=SKILLS[s];return (SYM.has(s)||READSKILL.has(s))&&!reads('script')?false:x?on(x.feat)&&!!self.MORE&&x.live(id):SYM.has(s)?LETTERS.some(l=>l.c===id&&rungs(l).includes(s)):s==='lword'?!!BY[id]:s==='fix'?S.fixes[id]&&!S.fixes[id].gone:!!word(id)&&!S.mine[id]?.gone&&!(isJob(id)&&(s==='hear'||s==='say'))};
const due=()=>Object.keys(S.cards).filter(k=>(S.cards[k].due<=now()||S.cards[k].t>now()+DAY)&&live(k)).sort((a,b)=>S.cards[a].due-S.cards[b].due);

