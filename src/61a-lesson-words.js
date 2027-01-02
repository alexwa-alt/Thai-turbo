/* ---------- words a lesson teaches that aren't in the word lists (kan, gûng, the numbers in a reply) get review cards too ---------- */
// Their id is l_ and the Thai, so the saved keys are l_<Thai>.hear and .say. Never change how one is written once it's out: its card is found by it.
// They are in BY, so they can be reviewed, but not in WORDS: no place counts them.
let lessonIds=[];
const lessonId=w=>(WORDS.find(x=>x.th===w.th&&x.rom===w.rom)||{id:'l_'+w.th}).id;
// Gives a lesson word its cards, if it has none. Say comes a little later, as for any new word.
function lessonCard(w){const id=lessonId(w);let added=0;for(const s of skillsOf(id))if(!S.cards[id+'.'+s]){S.cards[id+'.'+s]=fresh(s==='say'?now()+10*MIN:now());added=1}return added}
// Called when more.js arrives. Words met in a lesson before this was built get their cards now.
function lessonWords(){const l=[...Object.values(MORE.loops).flatMap(L=>[...L.words.flat(),...(L.then||[]).flatMap(t=>t.words||[])].filter(w=>w.th)),...Object.values(MORE.begin).flatMap(b=>b.extra)];
 for(const w of l){const id=lessonId(w);if(!BY[id]){BY[id]={id,isNew:false,place:'',syl:[],th:w.th,rom:w.rom,en:w.en};lessonIds.push(id)}}
 const met=keep('loop.met');if(l.filter(w=>met[w.rom]&&lessonCard(w)).length)save()}
