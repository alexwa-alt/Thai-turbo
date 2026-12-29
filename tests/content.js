const fs=require("fs");eval(["words","quests","city","roles","story","trip","cafe","family","links","common","common2"].map(f=>fs.readFileSync(__dirname+"/../game/"+f+".js","utf8")).join("\n").replace(/^const /gm,"var "));
const rows=t=>t.trim().split('\n').map(r=>r.split('|')),ids={};let bad=[];const LS=new Set(LETTERS.map(l=>l.c));
const all={notes:rows(NOTES_WORDS),new:rows(NEW_WORDS),read:rows(READ_WORDS)};for(const k in PLACE_WORDS)all[k]=rows(PLACE_WORDS[k]);for(const k in COMMON_SETS)all['common: '+k]=rows(COMMON_SETS[k]);
for(const k in all)for(const r of all[k]){if(ids[r[0]])bad.push('dup id '+r[0]);ids[r[0]]=r;if(r[1].split('/').length!==r[2].split('-').length)bad.push('syl '+r[0]);
 for(const m of r[2].matchAll(/\{([^:]+):(.)\}/g))if(!r[1].includes(m[2])||!LS.has(m[2]))bad.push('letter '+r[0]+' '+m[2])}
const th={};for(const i in ids){const t=ids[i][1].replace(/[/*]/g,'');if(th[t])bad.push('dup thai '+t+' '+i+' '+th[t]);th[t]=i}
for(const t of TALKS){for(const w of t.words)if(!ids[w])bad.push('talk word '+t.id+' '+w);if(!PEOPLE[t.who])bad.push('who')}
for(const q of QUESTS)for(const s of q.steps)if(s.t==='talk'&&!TALKS.some(t=>t.id===s.id)||s.place&&!PLACES.some(p=>p.id===s.place)||s.who&&!SELLS[s.who])bad.push('quest '+q.id);
for(const k in SELLS)for(const g of SELLS[k])if(!GOODS[g])bad.push('good '+g);
const know=new Set();for(const l of LETTERS){know.add(l.c);const n=Object.values(ids).filter(r=>!r[1].includes('*')&&[...r[1].replace(/\//g,'')].every(c=>know.has(c)));if(l===LETTERS.at(-1)||l.c==='่')console.log('readable after',l.c,n.length);const nw=n.filter(r=>r[1].includes(l.c)).length;if(nw<2&&know.size>1)console.log('few words for',l.c,nw)}
console.log(Object.entries(all).map(([k,v])=>k+':'+v.length).join(' '),'letters',LETTERS.length,'BAD',bad);
if(process.argv[2])console.log([...all.notes,...all.new].map(r=>r[0]+'='+r[3]).join(', '))
const lb=[];for(const p in ALSO){if(!PLACES.some(x=>x.id===p))lb.push('place '+p);for(const w of ALSO[p]){if(!ids[w])lb.push('also '+p+' '+w);if((all[p]||[]).some(r=>r[0]===w))lb.push('own '+p+' '+w)}}
const isNew=new Set(Object.values(PLACE_WORDS).flatMap(t=>rows(t).map(r=>r[0])).concat(all.new.map(r=>r[0])));for(const p in ALSO)for(const w of ALSO[p])if(!isNew.has(w))lb.push('notnew '+w);
const cnt={};for(const g of LINKS){if(g.m.length<2||!g.note)lb.push('link '+g.title);for(const x of g.m){cnt[x.id]=(cnt[x.id]||0)+1;if(!ids[x.id]||!x.cue)lb.push('link '+g.title+' '+x.id)}}
console.log('links',LINKS.length,'words linked',Object.keys(cnt).length,'in two sets',Object.keys(cnt).filter(k=>cnt[k]>1),'BAD',lb);
const sb=[];for(const x of STORIES)for(const c of x.chapters)for(const e of c.eps||[]){if(!PEOPLE[e.who]||!e.so)sb.push(e.id);for(const s of e.steps)if(s.t==='talk'&&!TALKS.some(t=>t.id===s.id)||s.place&&!PLACES.some(p=>p.id===s.place)||s.who&&!SELLS[s.who])sb.push(e.id+' '+s.t)}
for(const t of STORY_TALKS)if(!STORIES.some(x=>x.chapters.some(c=>c.eps?.some(e=>e.steps.some(s=>s.id===t.id)))))sb.push('unused '+t.id);console.log('story BAD',sb);
// Twenty small words are taught twice on purpose: once to say (c_) and once to read (r_).
const wrong=[...bad.filter(x=>!/^dup thai \S+ c_\w+ r_\w+$/.test(x)),...lb,...sb];if(wrong.length){console.log('FAIL',wrong.join('; '));process.exitCode=1}
