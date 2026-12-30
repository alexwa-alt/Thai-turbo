// The Ancient City: four pictures for the first Grammar Quest (src/58-grammar-quests.js) and the three people only met there. Needs paint12.js. Run: node quests.js && python3 folk.py
const QP=PAL(0), qsky=(a=[])=>sky(0,QP)+a.map(c=>cloud(...c)).join(''), qland=y=>wash(`M-80 ${y}C400 ${y-24} 900 ${y+6} 1300 ${y-6}S1800 ${y-16} 2080 ${y}V1200H-80Z`,QP.g,QP.gb);
const qpath=(y,h)=>wash(`M-80 ${y}C500 ${y-18} 1400 ${y-6} 2080 ${y-2}V${y+h}H-80Z`,QP.path,QP.pathb);
const qwater=(y,h)=>`<clipPath id=qc><path d="M-20 ${y}Q500 ${y-16} 1000 ${y}T2020 ${y-4}V${y+h}H-20Z"/></clipPath><g clip-path="url(#qc)"><rect y=${y-20} width=2000 height=${h+40} fill="${QP.w1}"/>${waves(0,y-10,2000,y+h,64,QP.w1,QP.w2)}<rect y=${y-20} width=2000 height=${h+40} fill="#2f7d8a" opacity=".45" filter="url(#W)"/></g>${line(`M-20 ${y}Q500 ${y-16} 1000 ${y}T2020 ${y-4}`,G,4)}`;
const qpost=(x,y,arms)=>f('woodD',R(x-7,y-190,14,190),{line:K})+arms.map(([dy,c,d])=>T(x,y-dy,[d,1],f(c,'M-20-22H104L128 0L104 22H-20Z')+line('M4-6H86M4 7H64','#f8ecd0',4))).join('');
const QB={
 gate:()=>qsky([[300,130,1,QP.cl],[1720,150,.9,QP.cl2,-1]])+orb(1480,150,76,QP)+rock(90,560,.9,QP.r1,QP.r1b)+rock(1900,560,.95,QP.r2,QP.r2b,-1)+prang(420,560,.8,'#d9c08c')+chedi(1640,560,1.25,'#f1d99c')+tree(250,580,1,'palm','#1f5a45')+tree(1800,590,1.05,'#6f9a4c','#3f6b2c')+qland(556)
  // the wall, and the great gate in the middle of it
  +f('cream',R(300,470,1400,130),{line:G,w:3})+line('M300 500H1700',G,3)+Array.from({length:24},(_,i)=>f('comb',`M${306+i*58} 470L${330+i*58} 436L${354+i*58} 470Z`,{w:1.6})).join('')
  +T(1000,612,1.24,hall(0,0,1).replace(/<g transform="translate\(0 0\)[^>]*>/,'<g>'))+qpath(604,150)+wash('M880 610H1120L1240 960H760Z',QP.path,QP.pathb,0)+tufts(0,14,770,880)
  +f('woodD',R(180,560,14,220),{line:K})+f('woodD',R(420,560,14,220),{line:K})+f('cream',R(160,500,294,176),{line:G,w:4})+f('#8fc4bd','M180 610C240 570 300 640 434 590V660H180Z',{w:1.6})+chedi(240,590,.26,'gold')+prang(360,586,.17,'#c98a5c')+line('M200 540q60 30 120 0t110 14','#b93a2a',5)+qpost(1590,800,[[168,'sarong',1],[112,'comb',-1],[56,'#3f6f8f',1]])+tub(690,790,1,1)+tub(1330,790,1,1),
 pier:()=>qsky([[420,150,1.1,QP.cl,-1],[1500,110,.9,QP.cl2]])+orb(960,170,70,QP)+rock(1800,520,.9,QP.r1,QP.r1b)+chedi(1500,520,1,'#f1d99c')+qland(520)+palm(120,600,1.1)+palm(1880,600,1)+hut(420,620,1.05,0)+hut(760,610,.9,0,'sarong')+hut(1160,612,.95,0)+qwater(630,300)
  +f('wood','M980 640H1960V668H980Z')+[1010,1200,1400,1600,1800,1930].map(x=>f('woodD',R(x,662,18,130),{line:K})).join('')+line('M1040 640v28M1120 640v28M1200 640v28M1280 640v28M1360 640v28M1440 640v28M1520 640v28M1600 640v28M1680 640v28M1760 640v28M1840 640v28','#5a2c1c',2)
  +booth(1500,640,300,210,'comb',f('#f7dfae',R(1510,480,280,160))+f('dark',R(1560,500,130,76),{line:G,w:3})+f('wood',R(1540,576,170,18)))+qpost(1880,640,[[150,'sarong',-1]])
  // two boats, one with fruit for sale
  +T(440,800,1.4,f('wood','M-190-34Q-150 12-70 14H70Q150 12 190-34Q120-14 0-14T-190-34Z')+line('M-150-14Q0 6 150-14',G,3)+oranges(-60,-6,.5)+oranges(30,-6,.5))
  +T(1130,810,1.3,f('#8c5427','M-210-38Q-160 12-80 14H80Q160 12 210-38Q120-14 0-14T-210-38Z')+f('comb','M-110-110Q0-140 110-110V-96H-110Z')+line('M-96-98V-14M96-98V-14M-32-104V-14M32-104V-14','#5a2c1c',5)),
 temple:()=>qsky([[700,130,.9,QP.cl],[1300,100,.8,QP.cl2],[1820,190,.9,QP.cl,-1]])+orb(380,150,70,QP)+rock(1960,560,.9,QP.r2,QP.r2b,-1)+tree(120,600,1.2,'palm','#1f5a45')+tree(1900,600,1.2,'#6f9a4c','#3f6b2c')+qland(566)
  +prang(1000,580,1.28,'#e8cf98')+prang(560,590,.8,'#d9b878')+prang(1440,590,.8,'#d9b878')+f('#d9c08c',R(360,560,1280,70),{line:G,w:3})+f('#e8d6a4',R(300,622,1400,46),{line:G,w:3})+line('M340 594H1660M320 646H1680','#a9843e',2.4)
  +f('#c98a5c','M900 560H1100L1150 690H850Z')+line('M888 590H1112M877 620H1123M866 650H1134','#73402a',3)+qpath(684,120)+tufts(0,18,810,890)
  +[260,700,1300,1740].map(x=>T(x,770,1,clump(0,-40,44,'palm','#1f5a45')+clump(0,-104,32,'#6f9a4c','#3f6b2c')+clump(0,-152,20,'palm','#1f5a45')+f('trunk',R(-6,-14,12,20)))).join(''),
 ice:()=>qsky([[700,110,.9,QP.cl],[1650,150,1,QP.cl2,-1]])+orb(250,150,70,QP)+rock(1000,540,.8,QP.r1,QP.r1b)+chedi(760,540,.9,'#f1d99c')+qland(530)+tree(90,600,1.1,'#6f9a4c','#3f6b2c')+palm(1910,640,1.1)+qwater(650,240)
  // the red bridge
  +f('comb','M60 690Q480 380 900 690H820Q480 470 140 690Z',{line:G,w:4})+line('M150 612Q480 340 810 612','#8f281d',12)+[170,260,350,430,530,610,700,790].map(x=>{const y=690-(1-((x-480)/420)**2)*150;return line(`M${x} ${y+4}V${y-72}`,'#8f281d',9)}).join('')
  +wash('M940 640C1200 620 1700 640 2080 632V960H980Z',QP.path,QP.pathb)
  // the ice cream shop, with a cone you can see from the bridge
  +booth(1180,770,560,300,'#e99aa2',f('cream',R(1192,480,536,290))+f('#8fc4c4',R(1230,520,300,110),{line:G,w:3})+f('wood',R(1186,640,550,130),{flat:1})+f('woodD',R(1170,626,580,22),{line:K})+[1270,1340,1410,1480].map((x,i)=>f(['#e99aa2','cream','#9fb87a','#8a5a3a'][i],C9(x,606,26,22))).join('')+[1300,1420,1540,1660].map(x=>line(`M${x} 710l16-16 16 16-16 16z`,G,3)).join(''))
  +T(1650,560,1.5,f('straw','M-30-40H30L0 42Z')+line('M-20-20L10 14M20-20L-10 14M-8-40L16-4M8-40L-16-4','#8d6426',2)+f('#e99aa2',C9(0,-62,32,30))+f('cream',C9(0,-98,24,22))+f('comb',C9(4,-124,8)))
  +tub(1100,800,1.1,1)+tub(1850,800,1.1,1)};
// Standing, drawn like the people in FOLK. The friend holds an ice cream
const QF={
 zyaam:()=>f('#5f7f9a','M-36-168Q-32-186-10-188H12Q36-184 38-166L36-96H-37Z')+line('M-37-104H36',G,2.6)+f('dark','M-36-104H36V-90H-36Z')+f('#3f5468','M-36-92H36V-78H-36Z')+headR('#b98256','#925d38','')+f('#3f5468','M-30-216C-32-250 36-252 36-216Q4-226-30-216Z')+f('dark','M26-220Q52-218 56-208Q36-210 20-212Z')+f('gold',C9(6,-230,6),{w:1.4})+f('gold','M12-160h14v10l-7 6-7-6z',{w:1.4}),
 zyaaml:()=>legOf('#3f5468','dark'),zyaama:()=>armOf('#5f7f9a','#b98256'),
 zsuan:()=>f('#6f9a4c','M-36-168Q-32-186-10-188H12Q36-184 38-166L36-96H-37Z')+line('M-37-104H36M-12-184V-104M16-184V-104',G,2.6)+f('#5b6278','M-36-98H36V-80H-36Z')+headR('#b98256','#925d38','')+f('hat','M-52-208Q4-190 60-208L6-256Z')+line('M-34-210Q4-198 42-210M-20-224Q4-216 30-224','#c4923f',2.4)+f('comb','M-20-182Q4-168 26-182L20-170H-12Z',{w:1.6}),
 zsuanl:()=>legOf('#5b6278','woodD'),zsuana:()=>armOf('#6f9a4c','#b98256'),
 zpuean:()=>f('hair','M-34-214C-38-256 40-258 36-214C38-196 30-176 22-172H-24C-36-180-38-200-34-214Z')+f('yel','M-36-168Q-32-186-10-188H12Q36-184 38-166L36-96H-37Z')+line('M-37-104H36M-34-150H36',G,2.6)+f('#3f6f8f','M-36-98H36V-80H-36Z')+headR('#dcab7e','#b98556','')+f('hair','M-28-208C-34-252 38-254 34-212C24-232 10-234 0-232C-12-230-22-222-28-208Z'),
 zpueanl:()=>legOf('#3f6f8f','cream'),
 zpueana:()=>f('#dcab7e','M-7 18L7 20L12 44L46 26L52 38L12 64Q-2 62-5 46Z')+f('yel','M-10-6Q0-14 11-6L11 28H-11Z')+T(52,20,.62,f('straw','M-20-20H20L0 44Z')+f('#e99aa2',C9(0,-34,24,22))+f('cream',C9(0,-60,17,15)))};
for(const [k,q] of Object.entries(QF)){const box=document.createElementNS('http://www.w3.org/2000/svg','svg'),a=q();box.innerHTML=`<g>${a}</g>`;document.body.append(box);const b=box.firstChild.getBBox(),p=12;box.remove();SPR5[k]=[Math.ceil(b.width+2*p),Math.ceil(b.height+2*p),Math.ceil(p-b.x),Math.ceil(p-b.y),()=>a]}
