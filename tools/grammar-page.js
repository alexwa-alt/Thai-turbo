// Makes the clickable grammar checklist from docs/learning/grammar-checklist.md, which stays the master copy.
//   node tools/grammar-page.js [out.html]      (default: build/grammar-checklist.html)
// It stops if the marks in the tables don't add up to the totals at the top of the file.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=process.argv[2]||path.join(root,'build/grammar-checklist.html');
const md=fs.readFileSync(path.join(root,'docs/learning/grammar-checklist.md'),'utf8');
const die=m=>{console.error('grammar-page: '+m);process.exit(1)};

const MARKS={'✅ covered':'yes','🟡 partly':'part','⬜ not yet':'no'};
const chapters=[];let chapter,head;
for(const line of md.split('\n')){
  if(line.startsWith('## ')){chapter={name:line.slice(3),topics:[]};chapters.push(chapter);head=null;continue}
  if(!line.startsWith('|')){head=null;continue}
  const cells=line.split('|').slice(1,-1).map(c=>c.trim());
  if(cells[0]==='No.'){head=cells;continue}
  if(!head||/^-+$/.test(cells[0]))continue;
  if(cells.length!==head.length)die('wrong number of columns: '+line);
  const row=Object.fromEntries(head.map((h,i)=>[h,cells[i]])),mark=MARKS[row.Mark];
  if(!mark)die('unknown mark: '+line);
  chapter.topics.push({no:row['No.'],name:row.Topic,page:row.Page,mark,where:row['Where, or what’s missing'],plan:row.Planned||''});
}
const list=chapters.filter(c=>c.topics.length),all=list.flatMap(c=>c.topics);
const count=(t,m)=>t.filter(x=>x.mark===m).length;
const totals=md.match(/On (.+?): \*\*(\d+) covered, (\d+) partly, (\d+) not yet\*\*, out of (\d+)/);
if(!totals)die('can’t find the totals line');
const [,date,...said]=totals,found=[count(all,'yes'),count(all,'part'),count(all,'no'),all.length];
if(said.join()!==found.join())die(`the totals say ${said.join(', ')} but the tables hold ${found.join(', ')} (covered, partly, not yet, all)`);
if(new Set(all.map(t=>t.no)).size!==all.length)die('two topics share a number');

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const text=s=>esc(s).replace(/\*([^*]+)\*/g,'<i>$1</i>');
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[*“”"’']/g,'').toLowerCase();
const NAMES={yes:'Covered',part:'Partly',no:'Not yet'};
const bar=t=>`<span class="bar" aria-hidden="true">${['yes','part','no'].map(m=>count(t,m)?`<i class="${m}" style="flex:${count(t,m)}"></i>`:'').join('')}</span>`;
const topic=t=>`<details class="topic" data-mark="${t.mark}" data-find="${esc(plain([t.no,t.name,t.where,t.plan].join(' ')))}">
<summary><span class="no">${esc(t.no)}</span><span class="name">${text(t.name.replace(/ †$/,''))}</span><span class="tag ${t.mark}">${NAMES[t.mark]}</span></summary>
<div class="more"><p>${t.where?text(t.where):t.mark==='no'?'Nothing found in the game.':''}</p>${t.plan?`<p>Planned: ${text(t.plan)}</p>`:''}<p class="page">Book page ${esc(t.page)}${/†$/.test(t.name)?'. Compared with the book’s own pages.':''}</p></div></details>`;
const section=c=>`<details class="chapter">
<summary><h2>${text(c.name)}</h2><span class="sum">${count(c.topics,'yes')} of ${c.topics.length} covered</span>${bar(c.topics)}</summary>
${c.topics.map(topic).join('\n')}
</details>`;

const html=`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Yak Rian grammar checklist</title>
<meta name="claude:search" content="A clickable checklist of Thai grammar topics for the Yak Rian language game, marked covered, partly or not yet. Filter by mark, search, and open a chapter or topic to see where it is taught or what is missing.">
<style>
:root{color-scheme:light dark;--bg:light-dark(#f7f0e0,#10231f);--paper:light-dark(#fffaf0,#16332a);--ink:light-dark(#2b2118,#f6efdf);--soft:light-dark(#6a5a48,#c2cdbd);--line:light-dark(#e7d9bf,#2f5446);--accent:light-dark(#a8281d,#f7ab94);--yes:light-dark(#1f7a3f,#7fdc9a);--part:light-dark(#8a5a00,#f3c45b);--no:light-dark(#6f6a63,#a7b2a6)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
main{max-width:760px;margin:0 auto;padding:20px 14px 60px}
h1{margin:0;font-size:26px;line-height:1.25;color:var(--accent)}
.lead{margin:4px 0 16px;color:var(--soft)}
button,input{font:inherit;color:inherit}
button{cursor:pointer;background:var(--paper);border:2px solid var(--line);border-radius:12px;min-height:44px}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.tallies{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.tallies button{padding:8px 4px;line-height:1.2}
.tallies b{display:block;font-size:24px}
.tallies span{font-size:14px}
.tallies [aria-pressed=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.tools{display:flex;gap:8px;margin:10px 0 16px}
.tools input{flex:1;min-width:0;min-height:44px;padding:6px 12px;background:var(--paper);border:2px solid var(--line);border-radius:12px}
.tools button{padding:0 12px}
.chapter{background:var(--paper);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;overflow:hidden}
summary{cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
.chapter>summary{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:12px 14px}
h2{margin:0;font-size:17px;line-height:1.3}
h2::before,.name::after{content:'';display:inline-block;width:7px;height:7px;border:solid var(--soft);border-width:2px 2px 0 0;rotate:45deg}
h2::before{margin:0 10px 1px 0}
.name::after{margin:0 0 1px 8px}
[open]>summary h2::before,[open]>summary .name::after{rotate:135deg}
.sum{color:var(--soft);font-size:14px;white-space:nowrap}
.bar{grid-column:1/-1;display:flex;gap:2px;height:6px;border-radius:3px;overflow:hidden}
.bar .yes{background:var(--yes)}.bar .part{background:var(--part)}.bar .no{background:var(--line)}
.topic{border-top:1px solid var(--line)}
.topic>summary{display:grid;grid-template-columns:3em 1fr auto;gap:8px;align-items:center;min-height:48px;padding:8px 14px}
.no{color:var(--soft);font-size:14px;font-variant-numeric:tabular-nums}
.tag{font-size:13px;font-weight:600;border:1.5px solid;border-radius:99px;padding:1px 9px;white-space:nowrap}
.tag.yes{color:var(--yes)}.tag.part{color:var(--part)}.tag.no{color:var(--no)}
.more{padding:0 14px 12px calc(14px + 3em + 8px);overflow-wrap:anywhere}
.more p{margin:0 0 4px}
.page{color:var(--soft);font-size:14px}
[hidden]{display:none!important}
#none{color:var(--soft)}
</style></head><body><main>
<h1>Grammar checklist</h1>
<p class="lead">Every topic in the contents of <i>Thai Reference Grammar</i>, as it stood on ${esc(date)}. Tap a number to filter, a chapter to open it, and a topic to see where it’s taught or what’s missing.</p>
<div class="tallies" role="group" aria-label="Show">
${[['','All',all.length],...Object.entries(NAMES).map(([m,n])=>[m,n,count(all,m)])].map(([m,n,c])=>`<button type="button" data-show="${m}" aria-pressed="${!m}"><b>${c}</b><span>${n}</span></button>`).join('\n')}
</div>
<div class="tools"><input id="find" type="search" placeholder="Search topics" aria-label="Search topics" autocomplete="off"><button type="button" id="fold">Open all</button></div>
<p id="none" role="status" hidden>No topics match.</p>
${list.map(section).join('\n')}
</main>
<script>
const $=s=>[...document.querySelectorAll(s)],find=document.getElementById('find'),fold=document.getElementById('fold');
let show='',before=null;
const label=()=>{fold.textContent=$('.chapter:not([hidden])').some(c=>c.open)?'Close all':'Open all'};
function filter(){
  const q=find.value.trim().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[*“”"’']/g,'').toLowerCase(),on=!!(q||show);
  // remember which chapters were open, and put them back when the filter is cleared
  if(on&&!before)before=$('.chapter').map(c=>c.open);
  let any=false;
  $('.chapter').forEach((c,i)=>{
    let n=0;
    c.querySelectorAll('.topic').forEach(t=>{t.hidden=!((!show||t.dataset.mark===show)&&t.dataset.find.includes(q));if(!t.hidden)n++});
    c.hidden=!n;any=any||!!n;
    if(on)c.open=true;else if(before)c.open=before[i];
  });
  if(!on)before=null;
  document.getElementById('none').hidden=any;
  label();
}
$('[data-show]').forEach(b=>b.onclick=()=>{show=b.dataset.show;$('[data-show]').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()});
find.oninput=filter;
fold.onclick=()=>{const open=fold.textContent==='Open all';$('.chapter:not([hidden])').forEach(c=>c.open=open);label()};
$('.chapter').forEach(c=>c.addEventListener('toggle',label));
</script>
</body></html>
`;
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,html);
console.log(`${out}: ${found[3]} topics in ${list.length} chapters (${found[0]} covered, ${found[1]} partly, ${found[2]} not yet)`);
