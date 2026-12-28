// Content checks from the full review: tap meanings, spellings, shop counting words, and wrong answers that are really right.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{const g=await open({state:seed({words:['mai','burnt','sohm','sohmfork','hoh','pasadu','tung','grabpao','dtaoriid','riid','sia','naam','maa','mee'],set:{me:'f'}})});
 // a word tapped in a line shows a meaning that fits that line
 const taps=[['kan','คันมากไหมคะ',/itchy/],['wěe','หวีเล่มนี้หักแล้ว',/comb/],['pǎeng','แผงผลไม้อยู่ตรงไหน',/stall/],['sǎai','ขอโทษที่มาสาย',/late/],['dtaa','คุณตา',/grandfather/],['bpàn','ปั่นจักรยานสามสิบนาที',/cycle/],['boe','ใส่รองเท้าเบอร์อะไรคะ',/size/],['bpám','ต้องปั๊มตรายางด้วย',/stamp/],['próh','เสียงเพราะมาก',/sound/],['dòhg','ดอกนี้ใช้ได้ค่ะ',/keys/],['fàag','ผมซื้อขนมมาฝากครับ',/gift/]];
 for(const [r,th,want] of taps){const m=await g.ev((r,th)=>meaning(wkey(r),th),r,th);ok(`tap ${r} in ${th}`,want.test(m),m)}
 // one word, one spelling
 const said=await g.ev(()=>({x:BY.egsaray.rom,nong:BY.r_nong.rom,hong:BY.r_hong.rom,ex:MORE.ex.join('\n'),signs:MORE.signs.flatMap(s=>s.no),sets:MORE.tones.sets.flat().map(w=>w.rom),neen:LETTERS.find(l=>l.c==='ณ').name}));
 ok('X-ray is èg-sá-ray everywhere',said.x==='èg-sá-ray'&&!/ég-sà-ray/.test(said.ex),said.x);
 ok('nóhng and hôhng',said.nong==='nóhng'&&said.hong==='hôhng',said.nong+' '+said.hong);
 ok('bus, under and tree',!/bád(?![\p{L}\p{M}])|dtâai|dtôn-máai/u.test(said.ex));
 ok('wrong readings on signs',!said.signs.some(n=>/pleng|dèng|kài dao/.test(n)),said.signs.filter(n=>/pleng|dèng|kài dao/.test(n)).join());
 ok('queue and eyebrow',said.sets.includes('kiw')&&said.sets.includes('kíw'));ok('the letter ณ',said.neen==='noh nayn',said.neen);
 // calling someone takes khá, never khâ
 const call=await g.ev(()=>MORE.ex.join('\n').split('\n').filter(r=>/\|(ป้า|ลุง|พี่|น้อง|คุณ)ครับ /.test(r)).map(r=>{const [,th,rom]=r.split('|');return asShe(th,rom)[0]}).filter(t=>/^\S+ค่ะ /.test(t)));ok('calling auntie',!call.length,call.join());
 // the shop: the two other counting words must not be ones people really use for the thing
 const used={dtuubplaa:'ใบ ตัว',dtuujodmaai:'ใบ ตัว',krueangchong:'ตัว',mohtohd:'ตัว',kohmhua:'ตัว',gluaymai:'ดอก'};
 const cl=await g.ev(()=>Object.fromEntries(HOMEWARE.map(h=>[h.id,h.cl.map(c=>c.th)])));
 for(const id in used)ok('counting words for '+id,!cl[id].slice(1).some(c=>used[id].split(' ').includes(c)),cl[id].join(' '));
 ok('three different counting words each',Object.values(cl).every(c=>new Set(c).size===3));
 // a wrong answer never sounds the same as the right one or means the same
 const bad=await g.ev(()=>{const out=new Set(),both=[['mai','burnt'],['sohm','sohmfork'],['hoh','pasadu'],['tung','grabpao'],['dtaoriid','riid'],['sia','c_pang'],['sohm','c_gaefix'],['c_long','longtaang']];
  for(const [a,b] of [...both,...both.map(x=>[...x].reverse())])for(let i=0;i<4;i++)if(others([BY[b],BY.naam,BY.maa,BY.mee],x=>x.en,BY[a],3,[BY[b]]).includes(BY[b]))out.add(a+' offered '+b);return [...out]});
 ok('no wrong answer that is right',!bad.length,bad.join(', '));
 const few=await g.ev(()=>WORDS.filter(w=>others(WORDS,x=>x.en,w).length<3||others(WORDS,x=>x.rom,w).length<3).length);ok('still three wrong answers for every word',few===0,few);
});
