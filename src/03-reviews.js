/* ---------- spaced repetition: one card per skill, e.g. "gai.hear", "gai.say", "gai.read" ---------- */
const F=FSRS.fsrs({request_retention:.9,enable_fuzz:true}), LIGHT=FSRS.fsrs({request_retention:.85,enable_fuzz:true}), R=FSRS.Rating; // aims to have you remember 90% of words, or 85% on “Lighter”
const pack=c=>({...c,due:+new Date(c.due),last_review:c.last_review?+new Date(c.last_review):null,t:now()});
const unpack=c=>{const {t,...x}=c;return {...x,due:new Date(c.due),last_review:c.last_review?new Date(c.last_review):undefined}};
const fresh=(due=now())=>({...pack(FSRS.createEmptyCard(new Date(due)))});
function grade(k,r){S.cards[k]=pack((S.set.light?LIGHT:F).next(S.cards[k]?unpack(S.cards[k]):FSRS.createEmptyCard(),new Date(),r).card)}
const parts=k=>{const i=k.lastIndexOf('.');return [k.slice(0,i),k.slice(i+1)]};
const live=k=>{const [id,s]=parts(k),x=SKILLS[s];return x?on(x.feat)&&!!self.MORE&&x.live(id):SYM.has(s)?LETTERS.some(l=>l.c===id):s==='lword'?!!BY[id]:s==='fix'?S.fixes[id]&&!S.fixes[id].gone:!!word(id)&&!S.mine[id]?.gone};
const due=()=>Object.keys(S.cards).filter(k=>S.cards[k].due<=now()&&live(k)).sort((a,b)=>S.cards[a].due-S.cards[b].due);

