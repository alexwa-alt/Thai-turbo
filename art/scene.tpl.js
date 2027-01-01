// Draws the farm and the villagers. farmSVG(view) gets plain data and returns markup; it holds no game rules.
// view = {plots:[{id,stage,thirsty,label}], letters:[{c,state}], own:{}, sign(id)->svg text spans, label(id)->spoken name, mark, broken, mood}
// Villagers. mark: '!' = your quest needs them, '' = happy to chat
const CAST={noi:{name:'Auntie Nói'},daeng:{name:'Uncle Daeng'},mai:{name:'Jéh Mài'},nit:{name:'Pêe Níd'},dtom:{name:'Châang Dtôhm'},ploi:{name:'Doctor Ploi'},saa:{name:'Grandma Sǎa'},mana:{name:'Khun Maa-ná'},fon:{name:'Nóhng Fǒn'},nog:{name:'Pêe Nóg'},beem:{name:'Nóhng Beem'},ohi:{name:'Pêe Ôi'},naen:{name:'Khun Naen'},chai:{name:'Lung Chai'},mint:{name:'Nóhng Mín'},aem:{name:'Khun Aem'},joi:{name:'Pêe Joi'},pim:{name:'Khun Pim'},gong:{name:'Pêe Gôhng'},lek:{name:'Pêe Lég'},wichai:{name:'Khun Wí-chai'},eg:{name:'Châang Èg'},bee:{name:'Bee'},dtay:{name:'Dtây'},jiab:{name:'Bpâa Jíab'},dtim:{name:'Bpâa Dtǐm'},nokt:{name:'Pêe Maew'},gohf:{name:'Nóhng Góhf'},som:{name:'Pêe Sôm'},dam:{name:'Lung Dam'},kaeo:{name:'Bpâa Gâew'},wan:{name:'Pêe Wǎan'},leng:{name:'Hia Léng'},suda:{name:'Khun Sù-daa'},nuan:{name:'Bpâa Nuan'},mug:{name:'Nóhng Múg'},ohn:{name:'Mâe Ohn'},pohw:{name:'Pôh'},yaaip:{name:'Khun Yaai'},jum:{name:'Bpâa Jǔm'},faen:{name:'Your partner'}};
// Anything you can tap to hear its name, and find in a search
const thing=(id,x,y,art,v)=>`<g class="hit thing" role="button" tabindex="0" data-act="item" data-id="${id}" aria-label="${v.label(id)}" transform="translate(${x} ${y})">${art}</g>`;

// The farm is painted artwork (watercolour with temple-mural gold), one picture per object, stored in art/.
// Each entry: picture width, height, and its foot point, in art pixels (two per scene unit). Made by naa-dee-art/render.js
const PIC=__PIC__;
const LIKE={}; // a person whose picture depends on what you chose: {id: the picture to use}
const artOf=id=>LIKE[id]?artOf(LIKE[id]):SPRITE[id]||(SMALL.has(id)?BLANK+'#'+id:`art/${id}.webp`); // small pictures live together in sprites.js; load.js fills in the blanks when it arrives
const pic=(id,x=0,y=0,s=1)=>{const [w,h,ax,ay]=PIC[id],k=s/2;hold(id);return `<image href="${artOf(id)}" x="${x-ax*k}" y="${y-ay*k}" width="${w*k}" height="${h*k}"/>`};
const lookNow=()=>document.documentElement.dataset.look; // day (the morning), jade (the afternoon), sunset or night: index.html and src/63-sky.js
const isNight=()=>lookNow()==='night';
const hold=k=>{if(typeof Image!=='undefined'&&!SMALL.has(k))grab(artOf(k)).catch(()=>{})}; // pictures you have seen are held so redraws don't flicker
const tap=(id,v,art)=>`<g class="hit thing" role="button" tabindex="0" data-act="item" data-id="${id}" aria-label="${v.label(id)}">${art}</g>`;
const post=(x,y,w,id,v)=>`<g class="hit board" role="button" tabindex="0" data-act="say" data-id="${id}" transform="translate(${x} ${y})">${pic(w>80?'signw':'sign')}<text y="-1" text-anchor="middle" class="sign">${v.sign(id)}</text></g>`;
const painted=(id,x,y,v)=>{const m=v.mark===id;return `<g class="hit who" role="button" tabindex="0" data-act="talk-menu" data-who="${id}" aria-label="Talk to ${CAST[id].name}${m?', your quest':''}" transform="translate(${x} ${y})"><ellipse cy="2" rx="27" ry="6" fill="#3b231d40"/>${pic(id)}<g class="bob">${(([a,b])=>m?pic('mark',a-4,b):pic('bubble',a,b))(TALK[id]||[34,-98])}</g></g>`};
function farmSVG(v){const o=v.own;
 const plots=v.plots.map((p,i)=>{const r=Math.floor(i/4),c=i%4,x=352+c*84-r*24,y=366+r*56;
  return `<g class="hit plot" role="button" tabindex="0" data-act="plot" data-id="${p.id||''}" aria-label="${p.id?(p.thirsty?'Word due for review: ':'Word you know: ')+p.label:'Empty plot'}" transform="translate(${x} ${y})">${pic('plot'+p.stage)}${p.thirsty?`<g class="bob">${pic('drop',2,-16)}</g>`:''}</g>`}).join('');
 const letters=v.letters.map((l,i)=>{const r=i/13|0,x=730+i%13*20.6-r*2,y=434+r*20;
  return `<g class="hit" role="button" tabindex="0" data-act="letter" data-i="${i}" aria-label="Thai symbol ${i+1}" transform="translate(${x} ${y}) scale(.56)">${l.state==='grown'?pic('bloom',0,1,.86)+`<text y="-9" text-anchor="middle" class="bloom">${l.c.mark?'อ'+l.c.c:l.c.c}</text>`:l.state==='next'?`<g class="bob">${pic('seed',0,6)}</g>`:pic('hole',0,6)}</g>`}).join('');
 return `<svg viewBox="0 0 1000 560" role="group" aria-label="Your farm">
${tap('bpaa',v,pic('trees',20,304))}${post(96,322,64,'bpaa',v)}
${o.lanterns?`<g pointer-events="none">${pic('lanterns',340,258)}</g>`:''}${o.cat?pic('cat',322,297,.8):''}
${tap('gai',v,pic('coop',448,340))}${post(612,306,62,'gai',v)}
${tap('bplaa',v,'<ellipse cx="116" cy="418" rx="112" ry="46" fill="transparent"/>'+(o.lotus?pic('lotus',36,426):''))}${o.boat?`<g pointer-events="none">${pic('boat',70,436)}</g>`:''}${post(206,384,68,'bplaa',v)}
${plots}${post(690,376,56,'naa',v)}
${tap('dtalaad',v,pic('stall',806,390))}${painted('noi',892,406,v)}${post(862,228,104,'dtalaad',v)}
<g>${letters}</g>${o.shrine?pic('shrine',662,512):''}${o.scarecrow?pic('scarecrow',590,546):''}
${tap('rua',v,pic(v.broken?'fence0':'fence',6,536))}${tap('kwaai',v,'<ellipse cx="156" cy="524" rx="66" ry="7" fill="#3b231d40"/>'+pic('kwaai',150,524,.84))}${painted('daeng',278,540,v)}
${o.kite?`<g pointer-events="none">${pic('kite',636,128)}</g>`:''}${v.mood==='storm'?'<image href="art/storm.webp" width="1000" height="560" pointer-events="none"/>':''}</svg>`}
const HEADS={daeng:'34 4 124 137',noi:'36 18 94 103',mai:'70 86 112 124',nit:'80 58 128 142',dtom:'68 82 116 128',ploi:'70 86 112 124',saa:'66 68 120 132',mana:'92 100 116 128',nog:'94 106 112 124',chai:'94 106 112 124',fon:'70 106 112 124',beem:'70 106 112 124',ohi:'70 106 112 124',mint:'70 106 112 124',naen:'66 84 120 132',joi:'66 84 120 132',lek:'66 84 120 132',aem:'70 106 112 124',pim:'94 106 112 124',gong:'94 106 112 124',wichai:'94 106 112 124',eg:'94 100 112 124',bee:'94 106 112 124',dtay:'94 100 112 124',jiab:'78 104 144 159',gohf:'78 104 144 159',dtim:'94 100 112 124',nokt:'92 110 116 128',som:'94 106 112 124',dam:'80 92 140 155',kaeo:'90 88 120 133',wan:'90 88 120 133',leng:'92 94 116 128',suda:'90 90 120 133',nuan:'88 90 124 137',mug:'92 96 116 128',ohn:'90 88 120 133',pohw:'90 90 120 133',yaaip:'90 88 120 133',jum:'86 82 128 142',faen:'90 90 120 133',faen_m:'90 90 120 133',faen_f:'90 90 120 133'};
const TALK={mai:[-40,-138],nit:[42,-156],dtom:[-42,-140],ploi:[40,-140],saa:[42,-144],mana:[42,-150],nog:[42,-146],chai:[42,-146],naen:[42,-156],fon:[-42,-146],beem:[-42,-146],ohi:[-42,-146],mint:[-42,-146],aem:[-42,-146],pim:[42,-146],gong:[42,-146],wichai:[42,-146],joi:[-42,-152],lek:[42,-156],eg:[42,-150],bee:[42,-146],dtay:[42,-150],jiab:[46,-210],gohf:[46,-210],dtim:[42,-150],nokt:[42,-150],som:[30,-152],dam:[48,-152],kaeo:[42,-152],wan:[44,-154],leng:[42,-150],suda:[42,-152],nuan:[46,-152],mug:[42,-150],ohn:[44,-152],pohw:[42,-152],yaaip:[42,-140],jum:[46,-154],faen:[42,-150]}; // where each speech bubble sits
const FACE=id=>{return `<svg viewBox="${HEADS[id]}" class="face" aria-hidden="true"><rect width="300" height="300" fill="#d98d63"/><image href="${artOf(id)}" width="${PIC[id][0]}" height="${PIC[id][1]}"/></svg>`};
