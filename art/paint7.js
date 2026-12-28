// The three area screens: Sukhumvit at street level, a condo with its front wall taken away, and the village by the canal.
// LAYERS are full pictures; everything called z… is a separate moving part. Run: node live.js town- house- village- z, then python3 live.py
const pi=(id,x,y,s=1,r=0)=>T(x,y,s,paintItem(id).art,r), man=(id,x,y,s)=>T(x,y,s,SPR[id][4]());
const word=(x,y,t,s=36,c='#f8ecd0')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Mali,sans-serif" font-weight="700" font-size="${s}" fill="${c}">${t}</text>`;
const scal=(x,w,y,h,c,k=Math.round(w/46))=>{let o='';const u=w/k,v=(w+28)/k;for(let i=0;i<k;i++){const a=x-14+i*v;o+=f(i%2?'cream':c,`M${x+i*u} ${y}H${x+(i+1)*u}L${a+v} ${y+h}Q${a+v/2} ${y+h+22} ${a} ${y+h}Z`,{w:1.9})}return o+line(`M${x} ${y}H${x+w}`,G,3.4)};
const glow=(x,y,r,o=.3)=>`<circle cx=${x} cy=${y} r=${r} fill="#ffd76a" opacity="${o}"/>`;
const aircon=(x,y)=>f('cream',R(x,y,46,32),{w:1.8})+`<circle cx=${x+18} cy=${y+16} r=11 fill="none" stroke="#5e6b75" stroke-width=2.4 />`+line(`M${x+34} ${y+8}v16M${x+40} ${y+8}v16`,'#5e6b75',1.8);
const win=(x,y,w,h,lit,shut,n)=>f(lit?'#f2c25c':n?'#2f4a5c':'#8fc4c4',R(x,y,w,h),{line:K,w:2.2})+line(`M${x+w/2} ${y}V${y+h}M${x} ${y+h*.42}H${x+w}`,'#5a2c1c',2)+(shut?f(shut,R(x-w*.42,y-2,w*.36,h+4),{w:1.8})+f(shut,R(x+w*1.06,y-2,w*.36,h+4),{w:1.8})+line([.25,.5,.75].map(k=>`M${x-w*.38} ${y+h*k}h${w*.28}M${x+w*1.1} ${y+h*k}h${w*.28}`).join(''),G,1.8):'');
const rail=(x,y,w,h=44)=>line(Array.from({length:Math.floor(w/13)+1},(_,i)=>`M${x+i*13} ${y-h}V${y}`).join(''),'#3b4a4c',2.2)+f('sarong',R(x-6,y-h-7,w+12,9),{w:1.8})+f('sarong',R(x-6,y-3,w+12,8),{w:1.8});
const shrub=(x,y,s,n)=>T(x,y,s,clump(-26,-24,30,'palm','#1f5a45')+clump(26,-22,28,'#6f9a4c','#3f6b2c')+clump(0,-40,32,n?'palm':'#6f9a4c','#1f5a45'));
const tub=(x,y,s,kind=0)=>T(x,y,s,(kind?[-34,-14,8,30].map((a,i)=>line(`M0-44Q${a*.5}-86 ${a}-${104+i%2*16}`,'#4b8f68',4)+flower(a,-(104+i%2*16),.62,i%2?'#e99aa2':'#f6e3bd')).join(''):[-48,-24,0,24,48].map(a=>T(0,-42,.66,f(a%48?'palm':'#6f9a4c','M0 0C-22-40-16-90 0-124C16-90 22-40 0 0Z')+line('M0-6V-104',G,2),a)).join(''))+f('#b5593c','M-30-50H30L22 0H-22Z')+line('M-28-36H28',G,2.4));
/* ---------- Sukhumvit ---------- */
const DECK=322, SHOPS=[
 {w:236,c:'#cfe3d0',n:'#2c4a44',top:226,a:'sarong',s:'sarong',t:'kǎai-yaa',z:34,sh:'#27695f'},
 {w:238,c:'#e7c9a0',n:'#4a3626',top:262,a:'#8c5427',s:'#73402a',t:'gaa-fae',z:36,sh:'#73402a'},
 {w:232,c:'#e9b8a4',n:'#4c2c34',top:206,a:'comb',s:'comb',t:'nûad',z:40,sh:'#b5412d'},
 {w:244,c:'#f1d99c',n:'#4a3b20',top:250,a:'yel',s:'#b5412d',t:'gǔay-dtǐaw',z:31,sh:'#27695f'},
 {w:236,c:'#b9d0d6',n:'#263c4e',top:216,a:'blue',s:'blue',t:'sûea-pâa',z:34,sh:'#3f6f8f'},
 {w:230,c:'#e6bcc4',n:'#49293c',top:258,a:'plum',s:'plum',t:'tam-phǒm',z:33,sh:'#7f5678'},
 {w:240,c:'#f3e2b8',n:'#4b3a22',top:200,a:'comb',s:'comb',t:'aa-hǎan',z:35,sh:'#b93a2a'},
 {w:236,c:'#c9d8b0',n:'#33462e',top:246,a:'#e2a634',s:'#8f281d',t:'tá-naa-kaan',z:28,sh:'#27695f'},
 {w:240,c:'#d8c3a4',n:'#40322a',top:222,a:'sarong',s:'#27695f',t:'fíd-nêd',z:42,sh:'#73402a'}];
const FRONT=[ // what you see through each shop's glass, drawn from the shop's left edge
 (x,n)=>shelfW(x+18,632,96)+shelfW(x+18,684,96)+[0,1,2,3].map(i=>f(['comb','cream','blue','yel'][i],R(x+30+i*20,608,14,24),{w:1.5})+f(['cream','sarong','cream','comb'][i],R(x+30+i*20,660,14,24),{w:1.5})).join(''),
 (x,n)=>pi('krueangchong',x+66,700,.62)+f('wood',R(x+16,704,104,34)),
 (x,n)=>f('cream',R(x+22,700,92,22))+f('comb','M'+(x+22)+' 700q20-22 40 0z')+lotus(x+90,686,.42)+line(`M${x+20} 640Q${x+68} 668 ${x+116} 640`,G,3),
 (x,n)=>f('#aeb7bf',R(x+18,692,104,46))+f('#c9d3da','M'+(x+30)+' 692q26-40 52 0z')+line(`M${x+98} 692v-52M${x+108} 692v-46`,'#5b6470',4)+[0,1,2].map(i=>f(i%2?'cream':'#8fb8b5',R(x+88,682-i*9,30,9),{w:1.4})).join(''),
 (x,n)=>line(`M${x+18} 628H${x+122}`,'#5b6470',6)+[0,1,2,3].map(i=>T(x+34+i*24,632,.34,f(['comb','yel','sarong','#e99aa2'][i],'M-34 6L-12 0H12L34 6L50 40L34 48V150H-34V48L-50 40Z'))).join(''),
 (x,n)=>f('cream',`M${x+30} 640a34 42 0 0 1 68 0v40h-68z`,{line:G,w:4})+f('comb',R(x+36,700,60,38)),
 (x,n)=>f('wood',R(x+20,706,100,10))+f('wood',R(x+64,716,12,22))+T(x+48,706,.5,f('cream','M-34-26H34Q26 0 0 0T-34-26Z')+line('M-12-40q-6-10 0-20M10-40q-6-10 0-20',G,3))+T(x+96,706,.5,f('#8fc4c4','M-14-50H14L10 0H-10Z')),
 (x,n)=>f('#5e6b75',R(x+36,622,70,112))+f('#8fc4c4',R(x+46,634,50,32))+line(`M${x+48} 684h46M${x+48} 698h46M${x+48} 712h46`,'#f8ecd0',4),
 (x,n)=>line(`M${x+24} 726H${x+118}`,'#33383f',8)+f('#33383f',R(x+22,704,18,44))+f('#33383f',R(x+102,704,18,44))+T(x+70,690,.7,f('comb','M-30-34a30 30 0 1 0 60 0a30 30 0 1 0-60 0Z'))];
const shopRow=n=>{let x=-46,o='';SHOPS.forEach((s,i)=>{const c=n?s.n:s.c,W=s.w,mid=x+W/2,r=k=>n&&rnd(i*9+k)>.38;
 o+=f(c,R(x,s.top,W,540),{flat:1})+f(s.a,R(x-4,s.top-10,W+8,22),{line:G,w:2.6})+line(`M${x+8} ${s.top+26}H${x+W-8}`,G,2.2)+(i%3===0?f(s.a,`M${x+W*.3} ${s.top-10}Q${mid} ${s.top-62} ${x+W*.7} ${s.top-10}Z`,{line:G,w:3})+flower(mid,s.top-22,.7):i%3===1?tub(x+50,s.top-10,.62)+tub(x+W-54,s.top-10,.52,1):f('#aeb7bf',R(x+W-88,s.top-58,54,48))+line(`M${x+W-88} ${s.top-42}h54M${x+W-88} ${s.top-26}h54`,'#5e6b75',2));
 [386,476].forEach((y,v)=>[.24,.5,.76].forEach((k,j)=>{o+=win(x+W*k-17,y-(v?6:12),34,54,r(v*3+j),j===1?0:s.sh,n)}));
 if(i%2)o+=f('sarong',R(x+W*.34,442,W*.32,7),{w:1.6})+line(Array.from({length:7},(_,j)=>`M${x+W*.36+j*12} 418v24`).join('')+`M${x+W*.34} 418h${W*.32}`,'#33383f',2.4);else o+=aircon(x+W*.62,440);
 o+=f(n?'#e9b659':'#f7dfae',R(x+12,590,W-24,152),{w:2})+(n?`<rect x="${x+12}" y=590 width="${W-24}" height=152 fill="#ffd76a" opacity=".25"/>`:'')+FRONT[i](x,n)
  +`<path d="${R(x+14,594,118,144)}" fill="#dff6f6" opacity="${n?.06:.2}"/>`+line(`M${x+26} 612l26-20M${x+30} 640l60-46`,'#ffffff99',4)+f(s.s,R(x+140,600,W-160,142),{w:2.4})+f(n?'#ffdf94':'#bfe0dc',R(x+150,612,W-180,78),{w:1.8})+line(`M${x+150} 708h${W-180}`,G,2.6)+`<circle cx="${x+150}" cy=716 r=4.5 fill="${G}"/>`+line(`M${x+136} 592V742`,'#5a2c1c',4)
  +f(s.s,R(x+28,520,W-56,50),{line:G,w:3.6,flat:1})+word(mid,520+25+s.z*.34,s.t,s.z)+scal(x+14,W-28,572,24,s.a);
 x+=W});return o};
const pillar=(x,n)=>f(n?'#4a4650':'#c0b19c',`M${x-27} 392H${x+27}V872H${x-27}Z`,{line:G,w:2.6})+f(n?'#54505a':'#cfc1aa',`M${x-92} ${DECK+44}H${x+92}L${x+27} 410H${x-27}Z`,{line:G,w:2.8})+line(`M${x-13} 420V850M${x+13} 420V850`,n?'#38343e':'#a3927c',2.4)+T(x,560,1,f('sarong','M-21-30H21V30H-21Z',{line:G,w:2.8})+flower(0,8,.85))+[-1,0,1].map(i=>line(`M${x-27} ${640+i*12}h54`,'#b93a2a',4)).join('');
const zeb=(x,n)=>Array.from({length:6},(_,i)=>`<path d="M${x+i*46} 790h26L${x+i*50+18} 960h-30Z" fill="${n?'#a99f8e':'#f3e6c8'}" opacity=".8" filter="url(#p)"/>`).join('');
const wires=(n)=>[[-60,428,444],[428,904,440],[904,1370,446],[1370,1846,440],[1846,2300,444]].flatMap(([a,b,y])=>[0,9,21,34].map((d,i)=>line(`M${a} ${y-20+d}Q${(a+b)/2} ${y+36+d*1.3+i*4} ${b} ${y-16+d}`,'#2b2530',2.6))).join('');
const pole=(x,n)=>f(n?'#4d4854':'#a99b88',R(x-9,400,18,390),{w:2})+f('woodD',R(x-44,424,88,10),{line:K})+f('#5e6b75',R(x+12,446,30,44),{w:2})+line(`M${x-36} 424v-12M${x-14} 424v-12M${x+16} 424v-12M${x+36} 424v-12`,'#f8ecd0',5);
LAYERS.town=[
 n=>{const P=PAL(n);return sky(n,P)+orb(1610,206,84,P)+[[260,150,1.0,P.cl],[860,120,.95,P.cl2,-1],[1330,230,.7,P.cl]].map(c=>cloud(...c)).join('')},
 n=>{const P=PAL(n);return skyline(n,P,640,1.12)+shopRow(n)+wash('M-80 740H2080V800H-80Z',n?'#5a5150':'#dcc9a6',n?'#3d3636':'#bda480',0)+line('M-20 768H2020'+Array.from({length:26},(_,i)=>`M${i*82} 742l-10 50`).join(''),n?'#2a2224':'#8c7355',2)
  +f(n?'#77706c':'#efe2c4',R(-40,790,2100,12),{w:2})+f(n?'#2b2a36':'#8d8a8c',R(-40,802,2100,330),{flat:1,line:K})+zeb(955,n)+`<path d="M-20 866H2020" stroke="${n?'#c9a24a':'#f3cf6a'}" stroke-width=7 stroke-dasharray="62 40" filter="url(#p)"/>`+pole(428,n)+pole(904,n)+pole(1370,n)+pole(1846,n)+wires(n)
  +[330,770,1490].map((x,i)=>tub(x,786,.6,i%2)).join('')},
 n=>{const P=PAL(n);return f(n?'#54505a':'#d2c5ae',`M-40 ${DECK}H2040V${DECK+50}H-40Z`,{line:G,w:3.4,flat:1})+line(`M-40 ${DECK+14}H2040`,G,3)+Array.from({length:21},(_,i)=>line(`M${i*100} ${DECK+22}v22`,n?'#38343e':'#a3927c',2.4)).join('')+[190,660,1140,1610].map(x=>pillar(x,n)).join('')
  +f(n?'#6a625e':'#d9c8a8','M-40 862H2040V880H-40Z',{line:K,w:2.2})+[60,330,520,800,1300,1450,1760,1900].map((x,i)=>shrub(x,872,.62,n)+(i%2?[-30,0,28].map(a=>flower(x+a,846-(a?0:14),.5,'#e99aa2')).join(''):'')).join('')
  +f(n?'#77706c':'#efe2c4',R(-40,972,2100,16),{w:2.2})+wash('M-80 988H2080V1200H-80Z',n?'#5a4a48':'#d8b08c',n?'#3e3233':'#b98663',0)+line('M-20 1048H2020'+Array.from({length:22},(_,i)=>`M${i*100-30} 990l-24 130`).join(''),n?'#2a1f20':'#8c5f45',2.2)+Array.from({length:52},(_,i)=>f('yel',R(i*40-10,1000,33,24),{w:1.4})+[8,16,24].map(d=>`<circle cx=${i*40-10+d} cy=1012 r=2.6 fill="#b3801f"/>`).join('')).join('')}];
/* ---------- the condo ---------- */
const FL=594, room=(x,w,c,c2,n,fl)=>`<rect x="${x}" y=262 width="${w}" height="${FL-262}" fill="${c}"/><path d="${R(x,262,w,FL-262)}" fill="${c2}" opacity=".55" filter="url(#w)"/><g opacity=".5">${Array.from({length:Math.floor(w/52)*5},(_,i)=>flower(x+26+(i%Math.floor(w/52))*52+(Math.floor(i/Math.floor(w/52))%2)*18,304+Math.floor(i/Math.floor(w/52))*56,.3,fl)).join('')}</g>`+line(R(x,262,w,FL-262),K,3);
const flat=(x,w,n,i)=>f(n?(i%2?'#e9b659':'#2f3f55'):'#a9cfd0',R(x,640,w,126),{w:2.4})+line(`M${x+w/3} 640v126M${x+w*2/3} 640v126`,'#5a2c1c',3)+(i%3===0?f('comb',`M${x} 640h${w*.24}q-4 70 0 126h-${w*.24}z`,{w:1.8}):i%3===1?f('yel',`M${x+w*.76} 640h${w*.24}v126h-${w*.24}q6-60 0-126z`,{w:1.8}):'')+rail(x-8,790,w+16,46)+aircon(x+w-40,802);
LAYERS.house=[
 n=>{const P=PAL(n);return sky(n,P)+orb(1700,190,84,P)+[[250,170,1.05,P.cl],[1050,110,.9,P.cl2,-1],[1480,150,.75,P.cl]].map(c=>cloud(...c)).join('')},
 n=>{const P=PAL(n),L1=1056;let o=`<rect y=700 width=2000 height=300 fill="${n?'#3d2a35':'#dcae84'}"/>`+skyline(n,P,884,1.25);
  // roof garden
  o+=T(420,232,.6,tree(0,0,1,'palm','#1f5a45'))+T(520,232,.46,tree(0,0,1,'#6f9a4c','#3f6b2c'))+tub(610,232,.7,1)+tub(330,232,.7)+T(760,234,.72,SPR.shrine[4]())+f('#8fb0b0','M1300 232V168Q1345 150 1390 168V232Z',{line:G,w:3})+line('M1300 186H1390M1300 208H1390','#5e6b75',2.4)+line('M1440 232V176','#5e6b75',6)+f('cream','M1404 190Q1410 146 1462 142Q1468 184 1404 190Z')+tub(1530,232,.66,1)+shrub(1620,232,.7,n)
   +line('M900 232V150M1190 232V150','#73402a',7)+bunting(900,1190,152,22);
  // the block
  o+=f(n?'#54404a':'#ead0ae',R(196,232,1608,640),{flat:1,line:K,w:3})+f('comb',R(176,226,1648,34),{line:G,w:3.4,flat:1})+line(Array.from({length:32},(_,i)=>`M${196+i*51} 250l12-12 12 12-12 12z`).join(''),G,2.4);
  // laundry balcony, bathroom, kitchen, lift, living room, bedroom
  o+=f(n?'#24344a':'#d8ead8',R(214,262,196,FL-262),{line:K,w:3})+skyBit(214,262,196,n,P)+f('cream',R(232,470,92,120))+`<circle cx=278 cy=536 r=32 fill="#8fc4c4" stroke="${K}" stroke-width=3 /><circle cx=278 cy=536 r=22 fill="#4f8f94"/>`+line('M244 488h40',G,4)+line('M222 306H402','#33383f',3)+pi('dtagraapaa',368,590,.44);
  o+=room(410,296,n?'#4f7d84':'#cfe6de',n?'#35606a':'#a9d0cb',n,'#fbf6e4')+`<g filter="url(#p)">${Array.from({length:30},(_,i)=>`<rect x="${412+(i%6)*49}" y="${438+Math.floor(i/6)*31}" width=49 height=31 fill="${(i*3)%7===0?'#8fbfbd':n?'#5f9096':'#b4d6d0'}" stroke="${n?'#182c35':'#fbf6e4'}" stroke-width=2.4 />`).join('')}</g>`+pi('fagbua',450,540,.56)+f('cream',R(414,580,104,14),{line:G,w:2.4})+`<path d="${R(414,330,104,250)}" fill="#dff6f6" opacity=".2"/>`+f(n?'#5f98a0':'#dff0ee',R(516,316,8,278),{line:G,w:2})+pi('chagkroog',572,594,.52)+pi('aanglaangnaa',656,530,.38)+f('gold','M626 412a32 42 0 1 0 64 0a32 42 0 1 0-64 0Z')+f('#bfe0e4','M634 412a24 34 0 1 0 48 0a24 34 0 1 0-48 0Z')+line('M644 408l22-22',"#ffffffaa",4)+line('M658 528V570q0 10 14 10','#8a8f98',7);
  o+=room(706,350,n?'#a98544':'#f5e2ac',n?'#86642c':'#e5c67c',n,'#fbf3d6')+pi('dtuuyen',766,594,.56)+Array.from({length:8},(_,i)=>f(i%2?'cream':'#5fa394',R(812+i*30,448,30,34),{w:1.4})).join('')+f('sarong',R(812,500,240,92),{flat:1})+f('cream',R(806,488,250,16),{flat:1})+line(R(826,520,96,58)+R(940,520,96,58),G,2.4)+flower(874,556,.6)+flower(988,556,.6)+pi('dtaogaed',880,490,.42)+shelfW(820,392,150)+pi('gaanaam',854,392,.3)+[0,1,2,3].map(i=>f(['comb','cream','blue','yel'][i],R(894+i*16,366,12,26),{w:1.4})).join('')+pi('mohhungkaaw',1010,488,.34);
  // lift shaft runs down to the lobby
  o+=f(n?'#2a2630':'#6d6470',R(L1,262,124,592),{line:K,w:3})+line(`M${L1+20} 262V852M${L1+104} 262V852`,'#a9a3ad',3)+line(`M${L1+62} 262V600`,'#33383f',2.4);
  o+=room(1180,400,n?'#a06a62':'#f1d3bd',n?'#7c4c4c':'#dfa994',n,'#fbeed8')+f('woodD',R(1206,306,140,116),{line:G,w:3})+`<clipPath id=hw><path d="${R(1214,314,124,100)}"/></clipPath><g clip-path="url(#hw)">${f(P.sky1,R(1210,310,132,108),{none:1})}${tower(1224,420,30,60,P.r1b,n,1)}${tower(1266,420,26,42,P.r2b,n)}${tower(1300,420,34,70,P.r1b,n,2)}</g>`+line('M1276 310V418','#73402a',5)+f('sarong',R(1470,300,72,88),{line:G,w:4})+chedi(1506,378,.26,'#f1d99c')+pi('prom',1350,594,.5)+pi('sohfaa',1306,590,.46)+f('wood',R(1478,540,92,14))+f('woodD','M1486 554h10v38h-10zM1552 554h10v38h-10z',{line:K})+pi('tiiwii',1524,540,.4);
  o+=room(1580,206,n?'#6a6690':'#dcd5e8',n?'#4a4670':'#b3a6cc',n,'#fbf4e4')+f('woodD',R(1622,316,86,84),{line:G,w:3})+f(P.sky1,R(1629,323,72,70),{none:1})+tower(1636,392,22,40,P.r1b,n,1)+tower(1668,392,26,30,P.r2b,n)+line('M1665 320V396','#73402a',4)+f('plum',R(1728,330,44,54),{line:G,w:3})+flower(1750,357,.6,'#f8ecd0')+pi('dtiang',1662,592,.27)+pi('mohn',1636,570,.26)+pi('paahom',1682,572,.3)+f('woodD',R(1742,546,36,46),{line:K})+line('M1748 568H1772',G,3)+f('yel','M1748 520H1772L1778 498H1742Z')+line('M1760 520V546','#5a2c1c',4);
  // floor slab
  o+=f('woodD',R(196,FL,1608,26),{line:G,w:3,flat:1});
  o+=f(n?'#2a2630':'#6d6470',R(L1,FL-6,124,40),{none:1})+line(`M${L1} ${FL-6}v40M${L1+124} ${FL-6}v40`,K,3);
  // the neighbours and the lobby
  [[232,160],[440,160],[648,160],[1420,160],[1622,160]].forEach(([x,w],i)=>o+=flat(x,w,n,i));
  o+=f(n?'#e9b659':'#f3dcae',R(846,640,210,214),{w:2.6})+f(n?'#e9b659':'#f3dcae',R(1180,640,200,214),{w:2.6})+f('#5e6b75',R(866,668,150,60))+line('M866 688h150M866 708h150M896 668v60M926 668v60M956 668v60M986 668v60',G,2)+f('wood',R(866,774,150,80))+f('cream',R(858,762,166,16))+line(R(880,792,122,48),G,2.6)+tub(1036,852,.62)
   +f('#8fc4c4',R(1206,664,150,190),{line:K,w:3})+line('M1281 664V854M1270 750v36M1292 750v36',G,4)+f('comb',R(1190,626,182,40),{line:G,w:3.4,flat:1})+word(1281,656,'kohn-doh',32)+scal(1184,194,668,20,'comb');
  // drive and garden
  o+=wash('M-80 852H2080V1200H-80Z',P.g,P.gb)+wash('M-80 868H2080V926H-80Z',n?'#5a5150':'#dcc9a6',n?'#3d3636':'#bda480',.7)+tufts(n,14,862,870);
  return o},
 n=>{const P=PAL(n);return rail(218,FL,186,60)+palm(96,900,1.05)+palm(1900,896,1.12)+shrub(210,870,.8,n)+shrub(1790,872,.8,n)+f(n?'#77706c':'#efe2c4','M-40 946Q1000 916 2040 946V966Q1000 938-40 966Z',{line:G,w:2.6})+`<clipPath id=pl><path d="M-40 966Q1000 938 2040 966V1160H-40Z"/></clipPath><g clip-path="url(#pl)"><rect y=930 width=2000 height=220 fill="${n?'#1d5666':'#6fc0c4'}"/>${waves(0,944,2000,1140,58,n?'#1d5666':'#74c2c4',n?'#69a8b0':'#c8ece4')}<rect y=930 width=2000 height=220 fill="${n?'#0f3f4f':'#3f9aa6'}" opacity=".35" filter="url(#W)"/></g>`}];
function skyBit(x,y,w,n,P){return `<clipPath id=sb${x}><path d="${R(x+2,y+2,w-4,FL-y-4)}"/></clipPath><g clip-path="url(#sb${x})"><rect x="${x}" y="${y}" width="${w}" height="340" fill="${P.sky1}"/>${tower(x+14,FL,56,170,P.r1b,n,1)}${tower(x+84,FL,48,120,P.r2b,n)}${tower(x+140,FL,58,200,P.r1b,n,2)}</g>`}
/* ---------- the village ---------- */
const hut=(x,y,s,n,roof='roof')=>T(x,y,s,f('woodD','M-120-70H-106V0H-120ZM106-70H120V0H106ZM-8-70H8V0H-8Z',{line:K})+f(n?'#7d5a3c':'#c98a5c',R(-128,-196,256,130))+line('M-128-164H128M-128-132H128M-128-100H128','#73402a',2)+f(n?'#f2c25c':'#3d211b',R(-96,-172,56,60),{line:G,w:3})+f(n?'#f2c25c':'#3d211b',R(26,-176,58,110),{line:G,w:3})+f(roof,'M-164-186Q-60-250 0-316Q60-250 164-186Q0-206-164-186Z')+line('M-164-186Q-60-250 0-316Q60-250 164-186',G,6)+line('M-150-190Q0-210 150-190M-104-222Q0-240 104-222M-58-256Q0-268 58-256','#8b2c20',2.4)+f('wood','M44-66L84 0H98L58-66Z')+line('M54-48h22M66-28h22M78-8h22','#5a2c1c',4));
const hall=(x,y,s)=>T(x,y,s,f('cream','M-150-150H150V0H-150Z')+[-134,-60,46,120].map(q=>f('comb',R(q,-150,14,150))).join('')+f('dark','M-26 0V-90Q0-124 26-90V0Z',{line:G,w:3})+f('gold','M-170-12H170V4H-170Z')+f('roof','M-206-146C-130-168-60-220 0-300C60-220 130-168 206-146Z')+f('palmD','M-150-196C-90-220-40-262 0-330C40-262 90-220 150-196C90-214 40-232 0-290C-40-232-90-214-150-196Z',{line:K})+f('gold','M-206-146C-222-150-230-164-230-178C-210-160-120-190 0-352C120-190 210-160 230-178C230-164 222-150 206-146C130-172 60-226 0-318C-60-226-130-172-206-146ZM-6-344L0-392L6-344Z')+flower(0,-206,1));
const booth=(x,y,w,h,c,body)=>f('woodD',R(x,y-h,10,h),{line:K})+f('woodD',R(x+w-10,y-h,10,h),{line:K})+body+scal(x-8,w+16,y-h-26,38,c);
const paddy=(x,y,w,h,n)=>f(n?'#2f5a68':'#8fc4bd',`M${x} ${y}H${x+w}L${x+w+h*.5} ${y+h}H${x-h*.5}Z`,{line:G,w:3})+Array.from({length:3},(_,r)=>Array.from({length:Math.floor(w/42)},(_,i)=>T(x+18+i*42-r*8,y+16+r*(h-18)/2.4,.52+r*.06,L(RICE.slice(0,1)))).join('')).join('');
LAYERS.village=[
 n=>{const P=PAL(n);return sky(n,P)+orb(1500,200,88,P)+[[290,170,1.1,P.cl],[820,120,.95,P.cl2,-1],[1180,250,.7,P.cl],[1840,250,.85,P.cl2,-1]].map(c=>cloud(...c)).join('')},
 n=>{const P=PAL(n);return rock(110,590,1.15,P.r1,P.r1b)+rock(520,590,1.1,P.r2,P.r2b,-1)+rock(980,590,1.2,P.r1,P.r1b)+rock(1420,590,1.05,P.r2,P.r2b)+rock(1860,590,1.2,P.r1,P.r1b,-1)
  +wash('M-80 540C300 500 700 530 1100 520S1800 500 2080 530V1200H-80Z',P.h1,P.h1b)+chedi(930,566,1.05,n?'#caa04a':'#f1d99c')+wash('M-80 590C400 560 900 590 1300 580S1800 570 2080 590V1200H-80Z',P.g,P.gb)+tufts(n,18,610,720)+paddy(860,600,430,60,n)+paddy(824,676,500,60,n)
  +palm(70,720,.85)+hall(270,752,.86)+palm(520,742,.92)+hut(690,756,.8,n)+[466,60].map(x=>f('woodD',R(x-4,560,8,196),{line:K})+`<circle cx=${x} cy=556 r=8 fill="${G}"/>`).join('')
  +palm(1330,730,.8)+booth(1348,764,240,190,'sarong',f(n?'#6d4a30':'#c98a5c',R(1348,672,240,92))+line('M1348 704h240M1348 736h240','#5a2c1c',2)+[0,1,2,3].map(i=>oranges(1384+i*56,674,.34)).join(''))
  +booth(1618,764,218,206,'comb',f(n?'#e9b659':'#f7dfae',R(1626,590,202,176))+f('#aeb7bf',R(1634,690,120,74))+f('#c9d3da','M1650 690q32-44 64 0z')+f('comb',R(1640,594,176,40),{line:G,w:3})+word(1728,624,'gǔay-dtǐaw',26)+f('wood',R(1764,706,60,58)))
  +palm(1920,740,.95)
  +wash('M-80 764C500 744 1400 756 2080 760V868H-80Z',P.path,P.pathb)+line('M-20 830Q500 816 1000 826T2020 824',n?'#4a3020':'#b98a4c',3)
  +wash('M-80 852C500 838 1400 846 2080 850V1200H-80Z',P.g,P.gb)+tufts(n,16,858,884)
  +`<clipPath id=cn><path d="M-20 906Q500 884 1000 904T2020 898V1140H-20Z"/></clipPath><g clip-path="url(#cn)"><rect y=870 width=2000 height=270 fill="${P.w1}"/>${waves(0,888,2000,1130,64,P.w1,P.w2)}<rect y=870 width=2000 height=270 fill="${n?'#0f2f3f':'#2f7d8a'}" opacity=".45" filter="url(#W)"/></g>${line('M-20 906Q500 884 1000 904T2020 898',G,4)}`},
 n=>f('woodD','M300 884H316V990H300ZM460 884H476V990H460Z',{line:K})+f('wood','M270 880H506V898H270Z')+line('M310 880v18M350 880v18M390 880v18M430 880v18M470 880v18','#5a2c1c',2)+[[1690,1000,.86],[1800,1034,1.05],[60,1010,.8],[860,1060,.9]].map(a=>lotus(...a)).join('')+[[1620,1010,1],[1750,1052,1.1],[130,1032,1],[930,1078,1.1]].map(a=>pad(...a)).join('')
  +[0,1,2,3,4,5,6,7,8].map(i=>T(1880+i*17,1030+(i%3)*12,1,line(`M0 0Q${-6+i*2}-70 ${-14+i*4}-${130+rnd(i)*50}`,'#4b8f68',5)+f('#8c5427',`M${-20+i*4}-${130+rnd(i)*50}h11v-34h-11z`,{w:1.6}))).join('')];
/* ---------- moving parts ---------- */
const SP={};
// People who walk to the right. The legs and the swinging arm are separate, hung from the hip and the shoulder.
const legOf=(c,shoe='dark',bare)=>f(c,bare?'M-9-2H9L6 84H-6Z':'M-14-4H14L11 86H-10Z')+f(shoe,'M-10 82H10Q24 86 24 96H-11Z');
const armOf=(sl,skin)=>f(skin,'M-7 20H8L10 74Q2 84-6 74Z')+f(sl,'M-10-6Q0-14 11-6L12 34H-11Z');
const headR=(skin,skD,hair)=>hair+T(4,0,1,headOf(skin,skD))+T(9,0,1,face());
SP.zmeera=()=>f('hair','M-34-204C-40-254 34-258 32-206C28-190-8-190-14-140C-34-140-40-170-34-204Z')+f('cream','M-34-170Q-32-184-10-187H12Q32-184 34-166L32-104H-34Z')+f('blue','M-36-106H34Q42-70 34-44H-38Q-44-74-36-106Z')+line('M-34-98H32',G,3)+headR('#e2b388','#c58f63','')+crop('hair')+f('comb','M22-120H58V-82H22Z',{w:2})+line('M28-120q12-26 24 0','#8f281d',3.4);
SP.zmeeral=()=>T(0,40,[1,.6],legOf('#e2b388','comb',1));SP.zmeeraa=()=>armOf('cream','#e2b388');
SP.zboy=()=>f('comb','M-58-172Q-24-190-18-168V-104H-54Q-62-140-58-172Z')+line('M-54-138H-22',G,3)+f('cream','M-34-168Q-32-185-10-187H12Q34-184 36-166L34-98H-34Z')+f('#2c5068','M-36-102H36V-84H-36Z')+headR('#d49a68','#b67a4c','')+f('hair','M-26-212C-32-252 38-254 34-216C22-230 4-226-26-212Z');
SP.zboyl=()=>legOf('#2c5068','cream');SP.zboya=()=>armOf('cream','#d49a68');
SP.zauntie=()=>f('#c9c4bb','M-20-250a19 17 0 1 0 38 0a19 17 0 1 0-38 0Z')+f('#e99aa2','M-38-168Q-34-185-10-187H12Q36-184 39-166L38-98H-38Z')+[[-20,-150],[12,-136],[-8,-116],[22,-164]].map(([x,y])=>flower(x,y,.4,'#fbf3de')).join('')+f('plum','M-39-104H39Q46-60 38-34H-40Q-46-66-39-104Z')+headR('#d49a68','#b67a4c','')+f('#c9c4bb','M-25-212C-30-248 36-248 35-212C24-232-8-236-25-212Z')+f('yel','M16-108H56L50-60H22Z')+line('M24-108q12-26 24 0','#b3801f',3);
SP.zauntiel=()=>T(0,56,[1,.44],legOf('#d49a68','dark',1));SP.zauntiea=()=>armOf('#e99aa2','#d49a68');
SP.zlady=()=>T(0,0,1,f('blue','M-36-168Q-32-185-10-187H12Q36-184 38-166L36-98H-36Z')+f('cream','M2-176H34L42-46Q24-38 4-46Z')+line('M8-88H34V-64H10Z','#b93a2a',2.2)+f('plum','M-38-104H38Q46-60 34-20H-38Q-46-62-38-104Z')+line('M-42-40Q0-28 38-40M-41-30Q0-18 36-30',G,2.8)+f('cream','M4-104H36L40-52Q22-44 6-52Z')+f('skin','M8-168C36-160 62-146 96-130L90-114C56-120 28-132 6-142Z')+f('blue','M2-178C24-178 46-164 58-152L48-128C30-134 14-140 2-144Z')+headR('#d49a68','#b67a4c','')+f('hat','M-66-218Q4-300 74-218Q4-198-66-218Z')+line('M-40-226Q4-274 48-226M-20-232Q4-262 28-232M4-262V-212','#8d6426',2),4);
SP.zladyl=()=>T(0,62,[1,.36],legOf('#d49a68','comb',1));
SP.zcart=()=>line('M-150-128H-204M-150-112H-196','#73402a',9)+f('sarong',R(-150,-128,300,74),{flat:1})+line(R(-140,-118,280,54),G,2.8)+[-90,0,90].map(x=>flower(x,-80,.9)).join('')+line('M-90-60l10 10 10-10 10 10 10-10M50-60l10 10 10-10 10 10 10-10',G,2.4)
 +f('#dff3f6',R(-138,-206,276,80),{w:2})+f('#eef8f8',R(-134,-146,268,20),{none:1})
 +f('palm','M-124-134a36 34 0 0 1 72 0z')+f('#d8483a','M-116-136a28 26 0 0 1 56 0z',{w:1.6})+[-104,-92,-80,-70].map((x,i)=>`<circle cx=${x} cy=${-143-i%2*7} r=2.4 fill="${K}"/>`).join('')
 +[0,28].map(d=>T(-28+d,-134,.52,f('#d9a13e','M-20 0C-32-24-20-46 0-48C20-46 30-22 20 0Z')+line('M-16-34l28 30M14-34l-28 30','#8d5a22',2)+f('palm','M0-46C-14-62-16-74-26-82C-4-80 2-74 6-66C10-78 26-84 40-86C30-74 28-58 0-46Z'))).join('')
 +[32,58,46].map((x,i)=>f('yel',`M${x-14} ${-136-(i>1?22:0)}q2-22 18-20q14 6 8 22q-14 10-26-2z`,{w:1.7})).join('')+[88,114,101].map((x,i)=>f('#8fbf6a',`M${x-14} ${-148-(i>1?22:0)}a14 14 0 1 0 28 0a14 14 0 1 0-28 0Z`,{w:1.7})).join('')
 +f('wood',R(-146,-214,292,12))+line('M-138-206V-128M138-206V-128M0-206V-128','#a9623f',5)+line('M-128-196l22 22M20-198l30 30','#ffffffcc',4)
 +line('M-6-214V-352','#73402a',7)+[0,1,2,3,4,5].map(i=>f(i%2?'cream':'comb',`M-6-420Q${-150+i*50}-404 ${-174+i*56}-338Q${-146+i*56}-326 ${-118+i*56}-338Q${-100+i*50}-404-6-420Z`)).join('')+line('M-6-420V-434',G,7)+line('M-174-338Q-6-368 162-338',G,2.6)
 +f('comb',R(150,-128,12,60));
SP.zcartw=()=>f('#33383f','M-40 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z')+f('cream','M-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0Z')+line('M-30 0H30M0-30V30M-21-21L21 21M21-21L-21 21','#8c5427',4)+f('yel','M-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z');
SP.zbag=()=>line('M0 0V14','#8f281d',3)+f('#e99aa2','M-13 12Q0 4 13 12L17 50Q0 60-17 50Z');
// vehicles without their wheels
const noWheel=(id,ws)=>{let a=ART[id];ws.forEach(([x,r])=>{const w=wheel(x,r);if(!a.includes(w))console.log('NO WHEEL',id,x);a=a.replace(w,'')});ART['q'+id]=a.replace(/<ellipse[^>]*shade[^>]*>/,'');BIG.add('q'+id);GOLD['q'+id]=GOLD[id];return paintItem('q'+id).art};
SP.ztaxi=()=>noWheel('tagsii',[[-82,22],[82,22]]);
SP.zwheel=()=>paintItem('tukwheel').art;
const rider=(top,helm,bottom='#2c5068')=>f(bottom,'M-46-126H6L46-96L40-34H16L18-78L-20-92H-50Z')+f('dark','M12-40H46V-26H12Z')+f(top,'M-52-232Q-46-248-22-248H-8Q14-244 14-226L6-122H-48Z')+line('M-30-246V-124M-6-246V-124','#f8ecd0',4)+f('skin','M-20-226C8-212 44-190 82-160L72-146C40-158 4-176-26-200Z')+f(top,'M-28-240Q0-240 26-216L12-190Q-10-202-30-206Z')+T(-10,-54,1,headOf('skin','skinD')+T(8,0,1,face())+f(helm,'M-32-208C-36-262 36-264 34-216L6-222Q-4-206-32-208Z')+line('M-28-226Q0-240 32-226',G,3));
SP.zwin=()=>noWheel('mohdtoesai',[[-46,20],[54,20]])+T(-8,10,.86,rider('#e8843a','comb'));
SP.zrider=()=>noWheel('mohdtoesai',[[-46,20],[54,20]])+f('#4b8f68',R(-140,-196,82,78),{w:2.6})+line(R(-130,-186,62,58),'#f8ecd0',3)+T(-6,10,.86,rider('#4b8f68','cream'));
SP.zpickup=()=>f('comb','M-276-40V-124H-40V-208H96Q124-212 148-132L256-116Q280-108 280-40Z',{flat:1})+f('#8fc4c4','M-20-188H88Q108-184 124-128H-20Z')+line('M48-188V-128M-40-124V-44M132-124V-44','#8f281d',4)+line('M-276-124H-40','#8f281d',12)+line('M-262-78H-60M-20-84H16',G,3.4)+f('gold',R(262,-70,22,26))+f('#ffd76a','M250-92a13 13 0 1 0 26 0a13 13 0 1 0-26 0Z');
SP.zload=()=>oranges(-216,0,.62)+f('palm','M-150 0q-8-60 30-66q40 6 32 66z')+line('M-138-50q10 20 8 48M-116-60v60M-98-50q-8 20-6 48','#1f5a45',3)+f('straw',R(-86,-40,44,40));
SP.zbike=()=>line('M-80-56L-40-144H48L0-56H-80M0-56L-48-160M84-56L44-168','#b93a2a',9)+line('M44-168H82','#33383f',9)+f('dark',R(-76,-178,56,14))+f('straw','M62-160H116L108-112H70Z')+line('M66-146H112M70-130H110','#8d6426',2.2)+flower(80,-162,.6,'#e99aa2')+flower(100,-166,.6,'#f6e3bd');
SP.zbikew=()=>`<circle r=52 fill="none" stroke="#33383f" stroke-width=9 filter="url(#p)"/>`+line('M-48 0H48M0-48V48M-34-34L34 34M34-34L-34 34','#aeb7bf',2.4)+f('gold','M-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z');
SP.zgirl=()=>f('hair','M-46-342C-76-330-72-280-90-262C-60-262-48-290-34-310Z')+f('#e2a634','M-62-272Q-56-290-32-292H-10Q12-288 12-270L6-180H-62Z')+f('plum','M-64-186H8Q34-176 40-158L-10-128H-60Z')+f('skin','M-10-266C16-246 48-220 80-190L70-176C38-190 4-212-20-238Z')+f('#e2a634','M-18-284Q6-282 26-258L12-232Q-8-242-22-248Z')+T(-20,-98,1,headOf('#dda97c','#c08b5e')+T(8,0,1,face())+f('hair','M-28-212C-32-252 34-252 32-214C20-230 0-228-28-212Z')+f('hair','M-46-226a15 14 0 1 0 30 0a15 14 0 1 0-30 0Z'));
SP.zcalf=()=>f('#dda97c','M-10-4H10L7 84H-6Z')+f('comb','M-9 80H12Q24 84 24 92H-10Z');
// kitchen, balcony and lift
SP.zpan=()=>f('#33383f','M-40-16H40Q34 10 0 10T-40-16Z')+line('M38-12L86-22','#73402a',8)+[[-20,-20,'#e08a34'],[-2,-26,'palm'],[16,-20,'comb'],[4,-16,'yel']].map(([x,y,c])=>f(c,`M${x-9} ${y}a9 7 0 1 0 18 0a9 7 0 1 0-18 0Z`,{w:1.4})).join('');
const cloth=(d,c,e='')=>()=>line('M-22-6V8M22-6V8','#e2a634',5)+f(c,d)+e;
SP.zcl1=cloth('M-34 0L-12-2Q0 8 12-2L34 0L52 26L36 36V92H-36V36L-52 26Z','comb',line('M-36 72H36',G,3));SP.zcl2=cloth('M-26 0H26L30 88H6L0 30L-6 88H-30Z','#3f6f8f');SP.zcl3=cloth('M-34 0H34V84H-34Z','#f6e3bd',line('M-34 14H34M-34 24H34M-34 64H34','#dc7484',3));
SP.zcurt=()=>f('comb','M-24 0H24Q18 70 30 132H-30Q-16 70-24 0Z')+line('M-8 4Q-2 70-10 130M10 4Q8 70 14 130','#8f281d',2.4)+line('M-28 120H28',G,3);
SP.zblade=()=>[0,120,240].map(a=>`<g transform="rotate(${a})">${f('#3f6f8f','M0 0C-22-10-20-34-4-34C10-32 10-12 0 0Z',{w:1.8})}</g>`).join('')+f('yel','M-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0Z');
SP.zfan=()=>f('#5e6b75','M-26-6H26V2H-26Z')+f('#8a8f98',R(-4,-90,8,86))+f('#dff3f6','M-44-134a44 44 0 1 0 88 0a44 44 0 1 0-88 0Z');
SP.zcage=()=>`<circle r=44 fill="none" stroke="#5e6b75" stroke-width=5 filter="url(#p)"/><circle r=26 fill="none" stroke="#5e6b75" stroke-width=2 />`+line('M-44 0H44M0-44V44M-31-31L31 31M31-31L-31 31','#5e6b7599',1.8);
SP.zlift=()=>f('#e9c878',R(-52,-190,104,190),{line:G,w:3.4})+`<rect x=-46 y=-184 width=92 height=40 fill="#ffe9a8" opacity=".7"/>`+T(-14,-4,.5,SPR.naen[4]())+line('M-52-6H52','#73402a',8)+f('comb',R(-56,-204,112,18),{line:G,w:2.4});
SP.zcat=()=>f('cream','M-52-4C-60-34-20-46 14-42C40-40 52-22 48-2Z')+f('cream','M20-34C16-60 60-64 62-38C64-18 24-16 20-34Z')+f('hair','M22-44L20-66L38-56ZM48-56L62-68L62-44Z')+line('M32-36q5-4 9 0M46-36q5-4 9 0',K,2.4)+line('M-40-30q10 10 24 8',G,2);
SP.ztail=()=>line('M0 0C-26 4-40-16-30-38','#5a4038',10);
SP.zswim=()=>f('hair','M-22-30C-24-62 24-62 24-30Z')+f('skin','M-20-20C-20-48 24-48 24-20C22 2-16 2-20-20Z')+f('comb','M-24-34C-24-66 28-66 28-36Z')+line('M4-22q5-4 9 0M16-10q-6 5-12 1',K,2.6);
SP.zstroke=()=>f('skin','M-6 4C-10-30 16-58 44-52C52-46 48-36 38-36C22-36 12-18 10 4Z');
SP.zduck=()=>f('yel','M-34-18C-40-34-26-30-14-30C-10-34-8-60 14-60C36-58 34-34 24-28C36-10 16 2-6 0C-24 0-32-6-34-18Z')+f('#e8843a','M30-48L46-44L30-38Z')+`<circle cx=20 cy=-48 r=3.4 fill="${K}"/>`+line('M-22-18Q-6-8 8-18',G,2.4);
// village life
SP.zbuff=()=>T(0,0,.62,L([0,3,4,5,6].map(i=>BUFF[i]))+line('M-60-196C-30-190 0-190 30-196M-90-88C-40-76 30-76 90-88','#252a38',2)+f('straw','M-30-222Q0-236 34-222L28-206H-24Z'));
SP.zbhead=()=>T(-74,130,.62,L([2,7,8,9,10].map(i=>BUFF[i]))+line('M206-150C180-176 150-190 128-186','#b93a2a',5)+line('M176-196q8-7 15 1',K,3)+`<circle cx=184 cy=-190 r=5 fill="${K}"/>`);
SP.zbtail=()=>f('buff','M4-4C-20 10-14 46-22 78H-12C-4 50 0 30 12 10Z',{w:2})+f('buffD','M-26 74H-8L-14 100Z');
SP.zmom=()=>T(0,0,1,f('sarong','M-44 0C-52-40-36-62 0-62C36-62 52-40 44 0Z')+f('comb','M-38-148Q-34-166-10-168H12Q36-166 38-148L34-56H-34Z')+headless(0)+f('skin','M10-150C32-140 48-120 62-98L50-88C34-104 18-116 4-124Z')+f('comb','M4-160Q28-156 42-138L28-114Q12-122 2-126Z')+T(0,20,1,headR('#d49a68','#b67a4c','')+f('hat','M-66-218Q4-300 74-218Q4-198-66-218Z')+line('M-40-226Q4-274 48-226M4-262V-212','#8d6426',2)));
function headless(){return line('M-34-70H34',G,3)}
SP.zpaddle=()=>line('M0-40V96','#8c5427',8)+f('wood','M-13 84H13L10 140Q0 150-10 140Z');
SP.zsampan=()=>f('woodD','M-250-46C-150-10 150-10 250-46C220 14 120 34 0 34S-220 14-250-46Z',{line:K})+f('wood','M-250-46C-150-10 150-10 250-46C230-10 130 14 0 14S-230-10-250-46Z')+line('M-226-34C-120-2 120-2 226-34',G,3.4);
SP.zgoods=()=>oranges(110,-14,.6)+oranges(36,-10,.5)+f('palm','M150-24q-4-50 26-54q32 6 24 50z')+line('M164-68q6 20 2 40M182-74v46','#1f5a45',3);
SP.zhen=()=>T(0,0,.9,henArt('hen'));SP.zhen2=()=>T(0,0,.8,henArt('#b9663a'));SP.zchick=()=>T(0,0,.42,henArt('yel'));
SP.zkid=()=>T(0,0,.7,f('#e2a634','M-36-166Q-34-184-12-187H12Q34-184 38-166L36-96H-36Z')+f('blue','M-37-100H37L38-46H8L0-68L-8-46H-38Z')+f('skin','M-30-48H-12V0H-32ZM12-48H30V0H12Z')+mir(armDown('skin')+slv('#e2a634'))+armUp('skin')+slv('#e2a634')+headOf('skin','skinD')+crop('hair')+face());
SP.zkite=()=>f('comb','M0-84L56-30L0 56L-56-30Z',{line:G,w:3})+f('yel','M0-84L56-30L0 56Z',{line:G,w:3})+T(0,-24,.9,flower(0,0,1));
SP.zktail=()=>line('M0 0C26 34-22 50 6 92C24 118-10 130 0 150','#b93a2a',6)+[40,86,128].map((y,i)=>f(i%2?'yel':'sarong',`M-12 ${y}L12 ${y-10}V${y+10}Z`,{w:1.4})).join('');
SP.zflag=()=>f('yel','M0 0Q26-10 50 0T100-2V56Q74 66 50 56T0 58Z',{line:G,w:2.6})+T(50,38,.8,flower(0,0,1,'#b93a2a'));
SP.zrice=()=>Array.from({length:12},(_,i)=>T(-150+i*27+rnd(i)*8,rnd(i+4)*8,.9,L(RICE))).join('');
SP.zbirdb=()=>f('cream','M-30-2C-14-12 14-12 30-4L54-8L34 6C10 12-14 10-46 8Z');SP.zwing=()=>f('cream','M-14 0C-18-22-4-44 18-58C20-34 18-14 14 0Z')+line('M-2-6Q0-26 12-42',G,2);
SP.zdog=()=>f('#c98a4c','M-60 0C-66-34-24-44 14-40C38-38 46-20 44 0Z')+f('#c98a4c','M26-22C22-50 66-54 68-28L84-20Q84-8 66-8C44-4 30-6 26-22Z')+f('#8c5427','M30-40L22-62L44-50Z')+line('M46-28q6-4 10 0M-40-4h26M10-4h24',K,2.6)+f('ink','M78-22h9v7h-9z',{none:1});
SP.zdtail=()=>line('M0 0C-20-4-32-22-24-38','#c98a4c',11);
SP.zlamp=()=>hung(0,60,.8,'comb');SP.zlampy=()=>hung(0,60,.8,'yel');
SP.zsteam=()=>line('M-10 0q-9-12 0-24t0-24M10 0q9-12 0-24t0-24','#fffaf0',6);
for(const [k,q] of Object.entries(SP)){const box=document.createElementNS('http://www.w3.org/2000/svg','svg');const a=q();box.innerHTML=`<g>${a}</g>`;document.body.append(box);const b=box.firstChild.getBBox(),p=12;box.remove();SPR5[k]=[Math.ceil(b.width+2*p),Math.ceil(b.height+2*p),Math.ceil(p-b.x),Math.ceil(p-b.y),()=>a]}
