/* ---------- the Tales tab: a shelf of read-aloud storybooks, and the book that opens from it (src/77 plays it, src/78 is the practice panel) ---------- */
// The list of stories and their words are in data/tales.js. Saved: keep('tales'), with at_<id> (the page reached) and done_<id> (read to the end).
let tl=null; // the book that is open: {id, book, player}

/* drawings for the stories still to come: simple shapes, 160 × 90, shown greyed */
const tlR=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`, tlC=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
 tlE=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`, tlP=(d,f)=>`<path d="${d}" fill="${f}"/>`, tlL=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tlSky=(f,g,gy=66)=>tlR(0,0,160,90,f)+tlR(0,gy,160,90-gy,g), tlWater=y=>tlR(0,y,160,90-y,'#3f8fb0')+tlL(`M10 ${y+8}q6-4 12 0t12 0M96 ${y+14}q6-4 12 0t12 0`,'#cfeaf2'),
 tlMoon=(x,y)=>tlC(x,y,11,'#fbeeb4'), tlStars=()=>[[18,14],[42,8],[70,20],[98,10],[140,30],[30,32]].map(([x,y])=>tlC(x,y,1.3,'#fff6d0')).join(''),
 tlBody=(x,y,f,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${tlC(0,-22,6,f)+tlP('M-8 0q0-17 8-17t8 17z',f)}</g>`,
 tlPalm=(x,y)=>tlL(`M${x} ${y}q3-18-1-32`,'#7a5a34',4)+tlL(`M${x-1} ${y-32}q-14-6-20 6M${x-1} ${y-32}q14-8 22 4M${x-1} ${y-32}q-8-14-18-8M${x-1} ${y-32}q8-14 18-6`,'#3f7d45',4),
 tlHouse=(x,y,f='#8a5a36')=>tlL(`M${x+4} ${y}v-14M${x+36} ${y}v-14`,'#5c3d24',3)+tlR(x,y-34,40,20,f)+tlP(`M${x-6} ${y-32}L${x+20} ${y-52}L${x+46} ${y-32}z`,'#a8432f')+tlR(x+15,y-28,10,14,'#f4d98a'),
 tlFish=(x,y,f,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${tlE(0,0,18,9,f)+tlP('M14 0l14-10v20z',f)+tlC(-9,-2,1.8,'#222')}</g>`,
 tlLamp=(x,y,f='#f0a53a')=>tlC(x,y,14,'#ffe9a855')+tlR(x-6,y-9,12,18,f,5)+tlR(x-4,y-12,8,3,'#7a3d22'),
 tlCloud=(x,y,f='#f3f1ee')=>tlE(x,y,20,9,f)+tlC(x-6,y-6,9,f)+tlC(x+8,y-4,7,f), tlWave=(y,f)=>tlP(`M0 ${y}q20-12 40 0t40 0t40 0t40 0V90H0z`,f),
 tlTemple=(x,y)=>tlR(x-22,y-16,44,16,'#e9c56a')+tlP(`M${x-30} ${y-14}L${x} ${y-40}L${x+30} ${y-14}z`,'#b3432c')+tlL(`M${x} ${y-40}v-14`,'#e9a92f',3);
const TL_ART={
 '1A3':()=>tlSky('#2b3763','#2f4a38')+tlStars()+tlMoon(130,20)+tlHouse(44,76),
 '1B1':()=>tlSky('#9fd3e0','#7fae55',60)+tlP('M50 66a30 26 0 0 1 60 0z','#7a4f2c')+tlE(80,70,15,10,'#4f9a4a')+tlC(73,60,5,'#4f9a4a')+tlC(87,60,5,'#4f9a4a')+tlC(73,59,2,'#222')+tlC(87,59,2,'#222'),
 '1B3':()=>tlSky('#f6dfae','#a87d4a')+tlBody(52,76,'#7d4a6a',1.6)+[0,1,2,3].map(i=>tlL(`M${90+i*16} 76v-18`,'#3f7d45',3)+tlE(90+i*16,56,6,4,'#6aa84f')).join(''),
 '1C3':()=>tlSky('#231f33','#3a2f2a')+[[10,44],[122,36]].map(([x,y])=>tlR(x,y,28,66-y,'#14111f')).join('')+tlC(80,58,22,'#f0a53a55')+tlR(77,60,6,14,'#efe6cf')+tlE(80,56,3,5,'#ffcf4a')+tlBody(52,78,'#0f0c16')+tlBody(110,78,'#0f0c16'),
 '2A2':()=>tlSky('#f4c99a','#6f9c50',56)+tlWater(66)+tlE(62,50,24,18,'#8d93a3')+tlC(88,42,14,'#8d93a3')+tlL('M98 46q14 4 12 22','#8d93a3',7)+tlE(84,44,6,10,'#a9aebc')+tlC(94,38,1.8,'#222')+tlR(46,60,8,12,'#8d93a3')+tlR(70,60,8,12,'#8d93a3'),
 '2A3':()=>tlSky('#2e2a55','#24402f')+tlStars()+tlLamp(96,30)+tlLamp(126,48,'#e2683c')+tlBody(48,78,'#c9556a',1.3)+tlL('M56 56L90 34','#e8d9b0',1),
 '2B1':()=>tlSky('#bfe3ee','#d9bd82',58)+tlWater(70)+tlFish(82,62,'#7aa3b8',1.4)+tlBody(32,70,'#7a4a2c')+tlBody(134,70,'#2f6b63'),
 '2B2':()=>tlSky('#4a4a7a','#4a4a7a')+tlCloud(36,66)+tlCloud(118,70)+tlBody(46,62,'#e9c56a',1.3)+tlC(62,30,6,'#bff3ff')+tlBody(118,66,'#3f7d5a',1.6)+tlL('M106 30l-12 14h10l-12 16','#ffe34d',3),
 '2B3':()=>tlSky('#9aa9b8','#8a6a3e',62)+tlCloud(40,22,'#c9d1da')+tlE(84,66,28,18,'#7d8f3f')+tlC(72,48,7,'#7d8f3f')+tlC(96,48,7,'#7d8f3f')+tlC(72,47,2.5,'#222')+tlC(96,47,2.5,'#222')+tlP('M74 38l4-10 6 7 6-7 4 10z','#e9b92f')+tlL('M122 14l-4 10M134 20l-4 10M20 40l-4 10','#4d86b8'),
 '2C2':()=>tlSky('#252f55','#3a3f47')+tlStars()+tlR(30,30,104,38,'#d8603c',8)+[0,1,2,3].map(i=>tlR(38+i*23,38,17,14,'#f8e7a6',2)).join('')+tlC(52,70,8,'#151515')+tlC(112,70,8,'#151515')+tlR(136,58,16,16,'#3d7a5c',3),
 '2C3':()=>tlSky('#f2d7a0','#8c5a3a')+tlTemple(116,66)+tlR(20,50,54,24,'#a8432f')+tlP('M14 52L47 34L80 52z','#e9a92f')+tlP('M48 62q10-16 20-6-10 16-20 6z','#f6cf3a'),
 '3A1':()=>tlSky('#a9d8e8','#4f8fa8',62)+tlWave(70,'#3f7f9a')+tlP('M36 68q8-30 34-24l10-22 22 4-6 12-12-2-4 14q26 0 30 20-22-6-40 4-18 8-34-6z','#8a3d6a')+tlC(92,28,2,'#fff'),
 '3A3':()=>tlSky('#1f2547','#232c3a')+tlStars()+tlMoon(26,22)+['#e2574c','#f0a53a','#f3d34a','#5aa85a','#4d86b8','#8a5aa8'].map((c,i)=>tlL(`M${34+i*4} 84Q90 ${8+i*8} ${152-i*4} 66`,c,4)).join(''),
 '3B2':()=>tlSky('#c6e3d0','#3f7f6a',48)+tlWater(58)+tlP('M26 66q30-18 74-6l44 2-40 10q-44 12-78-6z','#4a7a3a')+tlL('M100 63l6 5 6-5 6 5 6-5 6 4','#fff',2)+tlC(52,56,4,'#4a7a3a')+tlC(52,55,1.6,'#222'),
 '3C1':()=>tlSky('#f7e0b0','#b98a5a')+[18,92].map((x,i)=>tlR(x,44,50,30,'#8a5a36')+tlP(`M${x-4} 46l29-18 29 18z`,i?'#2f7d6b':'#c4452f')+[0,1,2].map(j=>tlE(x+12+j*13,44,6,4.5,'#f3c13a')).join('')).join(''),
 '3C3':()=>tlSky('#f6cf8a','#d9a83a',52)+tlC(128,30,11,'#f08a3a')+tlPalm(26,58)+[0,1,2,3,4,5,6,7,8].map(i=>tlL(`M${14+i*16} 86q2-14 8-18`,'#8a6a1e',2.5)).join('')+tlBody(80,76,'#3d5a7a',1.2),
 '4A1':()=>tlSky('#4a5a80','#2f4f66',54)+tlWave(62,'#2f5f7a')+tlP('M40 66h56l-10 12H52z','#7a4a2c')+tlL('M68 66V36','#5c3d24',3)+tlP('M70 38l22 20H70z','#f2e6c8')+tlBody(128,70,'#6a2f5a',2.2),
 '4A3':()=>tlSky('#f3c9b0','#3f7a8a',56)+[104,124,142].map((x,i)=>tlR(x,30+i*6,14,30-i*6,'#6a6f8a')).join('')+tlL('M10 78q14-30 30-6t32-6q6-26 22-32','#3f9a6a',10)+tlP('M88 36l18-10-6 16z','#e9b92f')+tlC(96,34,2,'#222'),
 '4B1':()=>tlSky('#1c2238','#1f3a3a',60)+tlMoon(128,20)+tlWater(70)+tlHouse(20,70,'#5a4434')+tlP('M104 70q-4-34 8-34t10 34z','#dfe6ee')+tlC(112,36,6,'#dfe6ee')+tlP('M105 36q7-12 14 0l2 16-5-12h-8l-5 12z','#14141c'),
 '4B3':()=>tlSky('#f4dcae','#a8432f',64)+tlBody(58,70,'#2f6b63',1.8)+tlBody(116,66,'#e9a92f',1.5)+tlC(116,30,4,'#e9a92f')+tlC(34,22,7,'#fff')+tlL('M31 21q3 3 6 0','#333',1.5),
 '4C1':()=>tlSky('#f3c6a6','#4d86a0',54)+tlWater(62)+tlP('M26 64h72l-10 12H38z','#8a3d2f')+tlR(42,50,38,14,'#e9d9b0',3)+tlR(108,24,36,24,'#fffaf0',2)+tlL('M108 25l18 14 18-14','#b3432c',1.6)+tlP('M126 42q-7-5-3-8t3 1q0-4 3-1t-3 8z','#d2455a'),
 '4C3':()=>tlSky('#efd9bd','#9a6a44',62)+tlE(80,66,46,12,'#7a4a2c')+[56,80,104].map(x=>tlE(x,63,9,3.5,'#fff')+tlE(x,61,5,2.5,'#e2913a')).join('')+tlBody(24,72,'#3d5a7a',1.5)+tlBody(136,72,'#7d4a6a',1.5)+tlBody(80,52,'#2f6b63'),
 '5A1':()=>tlSky('#f0a860','#5a3320',70)+tlP('M20 70V20q20 14 0 50M140 70V20q-20 14 0 50','#7a2118')+tlR(52,44,56,30,'#fff6e0',3)+tlL('M80 46v26M58 52h16M58 58h16M86 52h16','#7a5a3a',1.5)+tlL('M96 40q10-20 22-12t-2 16','#222',2),
 '5A3':()=>tlSky('#cfe3c8','#7a9a5a',64)+tlP('M0 64L40 24 66 52 100 16 160 64z','#8fa9c0')+tlE(78,62,22,14,'#d8603c')+tlC(102,46,11,'#e9b92f')+tlL('M58 60q-18-4-14-28','#3f9a6a',6)+tlP('M68 54l-14-22 26 14z','#8a5aa8')+tlL('M70 74v8M90 74v8','#d8603c',4)+tlC(105,44,2,'#222'),
 '5B1':()=>tlSky('#e9c98a','#8c5a3a',66)+tlTemple(80,66)+tlBody(32,76,'#2f4f7a',1.4)+tlBody(128,76,'#8a2f2a',1.4)+tlBody(80,80,'#d2455a',1.2)+tlL('M22 60l-10-24M138 60l10-24','#ddd',2.5),
 '5B2':()=>tlSky('#d9885a','#3a2620',68)+tlC(80,38,30,'#f6cf8a')+tlBody(80,76,'#1f1412',2.2)+tlP('M58 76q22-20 44 0z','#1f1412')+[[28,50],[36,62],[132,44],[122,60]].map(([x,y])=>tlC(x,y,4,'#fff3e0')).join(''),
 '5C1':()=>tlSky('#3a3252','#5a3d2a',62)+tlMoon(128,22)+tlR(36,56,56,20,'#fffaf0',2)+tlL('M64 58v16M42 62h16M42 68h16M70 62h16','#7a5a3a',1.5)+tlL('M96 70l20-30','#8a3d2f',3)+tlLamp(24,48),
 '5C2':()=>tlSky('#181d33','#2a2d36',60)+tlStars()+[[8,26],[36,38],[126,22]].map(([x,y])=>tlR(x,y,24,60-y,'#2c3354')+tlR(x+6,y+8,5,5,'#f3d34a')).join('')+tlP('M48 70v-10l14-4 8-12h30l10 12 12 4v10z','#d9579a')+tlC(66,72,7,'#111')+tlC(108,72,7,'#111')+tlC(120,62,3,'#fff1b0')};

const tlArt=id=>`<svg viewBox="0 0 160 90" aria-hidden="true">${TL_ART[id]?.()||tlSky('#ddd','#bbb')}</svg>`;
const tlStatus=id=>{const k=keep('tales'),at=k['at_'+id]||0;return at?`Carry on at page ${at}`:k['done_'+id]?'Read. Open it again':'Ready to read'};
// Filtering the shelf: who a story is for, and what it's about. Held only while the game is open, so a story is never hidden by a forgotten choice
const TL_FOR=[['','Everyone'],['c','Children'],['a','Adults']];
const TL_TOPICS=[['','Anything'],['animals','Animals'],['family','Family'],['folk','Folk tales'],['funny','Funny'],['magic','Magic and adventure'],['love','Love'],['mystery','Mystery and spooky'],['everyday','Everyday life']];
const tlPick={for:'',topic:''};
const tlFits=([,,,aud,topics])=>(!tlPick.for||aud===tlPick.for)&&(!tlPick.topic||topics.split(' ').includes(tlPick.topic));
const tlTags=([,,,aud,topics])=>`<span class="tale-tags">${[TL_FOR.find(x=>x[0]===aud)[1],...topics.split(' ').map(t=>TL_TOPICS.find(x=>x[0]===t)[1])].map(t=>`<i>${t}</i>`).join('')}</span>`;
function tlFilters(n,all){const row=(k,label,l)=>`<div class="tale-chips" role="group" aria-label="${label}"><b>${label}</b>${l.map(([v,t])=>`<button data-act="tale-filter" data-f="${k}" data-v="${v}" aria-pressed="${tlPick[k]===v}">${t}</button>`).join('')}</div>`;
 return `<div class="tale-filter">${row('for','For',TL_FOR)}${row('topic','About',TL_TOPICS)}<p class="secsub" role="status">${n===all?`All ${all} stories`:`${n} of ${all} stories`}${n===all?'':' <button class="link" data-act="tale-filter-clear">Show all</button>'}</p></div>`}
function talesPage(){const head='<h2 class="pg">Tales</h2><p class="secsub">Picture stories to read aloud, for your pronunciation and fluency.</p>';
 if(!self.MORE){more().catch(()=>toast('The stories didn’t load. Check your connection.'));return `${head}<p class="secsub">Fetching the books…</p>`}
 const {shelf,books}=MORE.tales,card=row=>{const [id,,title]=row,b=books[id];return b?`<li><button data-act="tale-open" data-id="${id}"${tlHow?'':' disabled'}><span class="tale-pic"><img src="${b.art}cover.webp" width="800" height="450" alt=""></span><strong>${esc(title)}</strong>${tlTags(row)}<small>${tlStatus(id)}</small></button></li>`
  :`<li class="soon"><div><span class="tale-pic">${tlArt(id)}<em>Coming soon</em></span><strong>${esc(title)}</strong>${tlTags(row)}</div></li>`};
 const fit=shelf.filter(tlFits);
 return head+childCard('tales')+tlChooser()+tlFilters(fit.length,shelf.length)+(fit.length?'':'<p class="secsub">No story matches both. Try another choice.</p>')+SPEAKS.map((s,i)=>{const l=fit.filter(x=>x[1]===i+1);return l.length?`<h3 class="pgh">${s.n}${spLevel()===i+1?' <small class="tale-you">your level</small>':''}</h3><ul class="tales">${l.map(card).join('')}</ul>`:''}).join('')}

/* the last thing in every story: The End, in Thai, and the way back to the shelf. The player (src/77) says when it shows */
const tlEndCard=l=>`<div class="tale-end" role="group" aria-label="${esc(l.en)}" hidden><p class="th" lang="th">${esc(l.th)}</p><p class="rom">${esc(l.rom)}</p><p class="en">${esc(l.en)}</p>${unsure(l)}<button class="go" data-act="tale-close">Back to Tales</button></div>`;

// One word in Thai, as a picture: grey, with what the reader knows in dark ink on yellow. A mark above or below a letter is judged by itself, so a known
// letter doesn't light up an unknown mark: the dark letters are drawn without any marks, and each known mark is cut out on its own and added
function tlThaiPic(w){const font=`500 50px 'Noto Sans Thai Looped'`,ch=[...w],mark=c=>/\p{M}/u.test(c),make=(a,b)=>{const e=document.createElement('canvas');e.width=a;e.height=b;return e},meas=make(1,1).getContext('2d');meas.font=font;const wide=t=>meas.measureText(t).width,W0=Math.ceil(wide(w))+20;
 const sheetOf=()=>{const e=make(W0,100),g=e.getContext('2d');g.font=font;return [e,g]},[out,g]=sheetOf(),write=(g,t,col)=>{g.fillStyle=col;g.fillText(t,10,68)};
 let bare=ch.filter(c=>!mark(c)).join('');if(!knows('ำ'))bare=bare.replaceAll('ำ','า');
 const cols=ch.map((c,i)=>!mark(c)&&knows(c)?[10+wide(ch.slice(0,i).join('')),wide(ch.slice(0,i+1).join(''))-wide(ch.slice(0,i).join(''))]:null).filter(Boolean);
 for(const [a,b] of cols){g.fillStyle='#ffdc6b';g.beginPath();g.roundRect(a-1,41,b+2,30,4);g.fill()}
 write(g,w,'#8d8278');
 for(const [a,b] of cols){g.save();g.beginPath();g.rect(a,0,b,100);g.clip();write(g,bare,'#1d1410');g.restore()}
 ch.forEach((c,i)=>{if(!mark(c)||!knows(c))return;const [e,h]=sheetOf();write(h,ch.filter((x,k)=>k===i||!mark(x)).join(''),'#1d1410');h.globalCompositeOperation='destination-out';const plain=ch.filter(x=>!mark(x)).join('');write(h,plain,'#000');write(h,plain,'#000');g.drawImage(e,0,0)});
 return out}

/* the open book: a full-screen dialog of its own, so the practice panel can open over it */
function tlOpen(id){const book=MORE.tales.books[id];if(!book||tl||!tlHow)return;hush();
 const d=document.createElement('dialog');d.id='tale';d.setAttribute('aria-label',book.title[2]);
 d.innerHTML=`<div class="tale-view" tabindex="-1" data-how="${tlHow}"${book.paper?` data-paper data-own="${book.own||'TalePaper'}"`:''}>${book.paper?'':'<canvas role="img"></canvas><div class="tale-words"></div>'}<p class="tale-wait" role="status">Mixing the paints…</p>
  ${tlEndCard(book.end||MORE.tales.end)}
  <div class="tale-bar"><button data-tale="prev" aria-label="Previous page">‹</button><button data-tale="next" aria-label="Next page">›</button><button data-tale="en">English</button><button data-tale="thai" hidden>Thai letters</button><button data-tale="again">${book.paper&&!book.own?'Replay line':'Replay page'}</button>${book.paper&&!book.own?'<button data-tale="sound">Sound on</button>':''}</div>
  <div class="tale-left"><button class="tale-help" data-tale="help" data-act="tale-help" hidden${tlHow==='friend'?' disabled title="Switched off while you read to your friend"':''}>${tlHow==='ai'?'Read to AI':'Practise'}</button>${tlHow==='mp3'?'<button data-act="tale-rec">● Record</button>':''}</div><button class="tale-x" data-act="tale-close" aria-label="Close the story">✕</button></div>`;
 document.body.append(d);d.showModal();d.querySelector('.tale-view').focus({preventScroll:true});
 const me=tl={id,book,d},saved=keep('tales')['at_'+id]||0;
 me.player=(book.paper?tlPaper:tlPlayer)(d,book,saved,i=>{const last=book.pages.length,at=i===last?0:i,k=keep('tales');
  if((k['at_'+id]||0)!==at||i===last&&!k['done_'+id])setKeep('tales',{['at_'+id]:at,...i===last&&{['done_'+id]:1}})});
 me.player.job.then(()=>d.querySelector('.tale-wait')?.remove()).catch(()=>{const w=d.querySelector('.tale-wait');if(w)w.innerHTML='A picture didn’t load. <button class="go" data-act="tale-again">Try again</button>'});
 d.addEventListener('close',()=>{if(tl!==me)return;tl=null;me.player.stop();d.remove();hush();tlRecStop();
  try{window.screen.orientation?.unlock?.();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch{}render();$(`[data-act="tale-open"][data-id="${id}"]`)?.focus({preventScroll:true});childHeard(id)})}
Object.assign(EXTRA,{'tale-filter':b=>{const {f,v}=b.dataset;tlPick[f]=v;render();$(`[data-act="tale-filter"][data-f="${f}"][data-v="${v}"]`)?.focus({preventScroll:true})},
 'tale-filter-clear':()=>{tlPick.for=tlPick.topic='';render();$('[data-act="tale-filter"]')?.focus({preventScroll:true})}});
Object.assign(EXTRA,{'tale-open':b=>tlHow==='solo'?tlWarmOffer(b.dataset.id):tlOpen(b.dataset.id),'tale-close':()=>tl?.d.close(),'tale-again':()=>{const id=tl.id;tl.d.close();setTimeout(()=>tlOpen(id),50)}});
// A line as the reader sees it: Thai letters for each word they can read (the same rule as Stories to read), romanised otherwise. Thai puts no space between the words of a phrase.
const tlShown=l=>tlParts(l).join('');
// Who says line n of page i (the cover is page 0): [name, colour], or nothing for the title and the storyteller
const tlWho=(book,i,n)=>book.cast?.[book.who?.[i-1]?.[n]];
// In the practice panel the face and name are a button too, which reads that line
const tlTag=(book,i,n)=>{const w=tlWho(book,i,n);if(!w)return '';const [name,ink,pic,x,y,r]=w;
 return `<button class="tale-who" data-act="speak" data-t="${esc(book.pages[i-1][n][0])}" aria-label="Hear ${esc(name)}" style="color:${ink}"><i aria-hidden="true">${pic?`<img src="${book.art}${pic}.webp" alt="" style="width:${50/r}%;transform:translate(${-x*100}%,${-y*100}%)">`:'?'}</i><b>${esc(name)}</b></button>`};
// Thai above the words: each word's Thai over its romanised form, with the symbols this reader knows picked out. The Menu can remove it altogether
// (S.set.noabove), and a button in the book turns it off and on (S.set.talehide). With no symbol known yet, there's nothing to pick out, so neither shows
const tlAboveCan=()=>!S.set.noabove&&reads('story')!=='only'&&Object.keys(S.gr).some(knows);
function tlAboveMenu(b){setS('noabove',S.set.noabove?0:1);b.setAttribute('aria-checked',!S.set.noabove);b.querySelector('small').innerHTML=tlAboveNote()}
const tlAboveNote=()=>`<b>${S.set.noabove?'Off':'On'}</b>. In stories, each word’s Thai with the symbols you know picked out`;
Object.assign(EXTRA,{'tale-above':tlAboveMenu});
// The same line in pieces: every second piece is a word, in the order of the line's words, so each one can be found and tapped
function tlParts(l){const th=l[3].split(' ');let i=0;
 return l[1].split(/(\p{L}[\p{L}\p{M}-]*)/u).map((p,n,a)=>{if(n%2){const w=th[i++];return inThai(w)?w:p}
  // Thai uses no commas or full stops, and puts no space between the words of a phrase: between two words both in Thai, only the Thai line's own space is kept
  if(i&&inThai(th[i-1])){if(i<th.length&&inThai(th[i]))return tlSpaced(l[0],th,i)?' ':'';return p.replace(/^[.,]/,'')}return p})}
// Is there a space in the Thai line before its i-th word?
function tlSpaced(line,th,i){let at=0;for(let k=0;k<i;k++)at=line.indexOf(th[k],at)+th[k].length;return line.indexOf(th[i],at)>at}
