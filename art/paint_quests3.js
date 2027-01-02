// Pictures for Grammar Quests 10 to 22 (data/grammar-quests5.js and up). Needs paint16.js, paint17.js and paint_quests2.js. Run: node quests.js bag lost lost2 ...
const qbag=(x,y,s=1,c='#2b7a78')=>T(x,y,s,line('M-26-92Q-26-132 0-132T26-92','#5a2c1c',8)+f(c,'M-62-74Q-62-96-40-96H40Q62-96 62-74V-10Q62 0 52 0H-52Q-62 0-62-10Z',{line:K})+f(c,'M-62-74Q-62-96-40-96H40Q62-96 62-74L50-48H-50Z',{line:G,w:3})+f('gold','M-10-56H10V-38H-10Z',{w:1.6})+line('M-50-14H50',G,2.6));
const qgtr=(x,y,s=1,c='comb',r=0)=>T(x,y,s,f('woodD','M-7-250H7V-120H-7Z',{line:K})+f('dark','M-12-282H12L9-248H-9Z',{line:K})+f(c,'M0-142C30-142 40-120 30-96C24-84 52-76 52-42C52-12 28 0 0 0S-52-12-52-42C-52-76-24-84-30-96C-40-120-30-142 0-142Z',{line:K})+f('dark',C9(0,-76,15),{line:G,w:3})+line('M-16-28H16M0-28V-262M-5-28V-262M5-28V-262','#f8ecd0',1.6),r);
const qhat=(x,y,s=1,c='#c8523e')=>T(x,y,s,f('hat','M-70-8Q0-30 70-8Q76 8 0 10T-70-8Z',{line:K})+f('hat','M-38-14Q-40-64 0-64T38-14Q0-2-38-14Z',{line:K})+f(c,'M-39-26Q0-12 39-26L38-12Q0 2-38-12Z',{w:1.8}));
const qtable=(x,y,w)=>shade(x+w/2,y+4,w*.5)+f('wood',R(x,y-170,w,24),{line:K})+f('woodD',R(x+30,y-146,22,146),{line:K})+f('woodD',R(x+w-52,y-146,22,146),{line:K});
const qtext=(x,y,t,z=40,c='#3d211b')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Mali,sans-serif" font-weight="700" font-size="${z}" fill="${c}">${t}</text>`;
const qbox=(x,y,s=1)=>T(x,y,s,f('straw','M-56-84H56V0H-56Z',{line:K})+f('wood','M-10-84H10V0H-10Z',{none:1})+line('M-56-62H56',G,3)), qbed=(x,y,w,c)=>shade(x+w/2,y+4,w*.5)+f('woodD',R(x,y-120,18,120),{line:K})+f('woodD',R(x+w-18,y-70,18,70),{line:K})+f('cream',R(x+14,y-62,w-28,34),{line:K})+f(c,R(x+w*.36,y-70,w*.64-16,44),{line:G,w:3})+f('cream',`M${x+22} ${y-62}q0-28 30-28h${w*.14}q24 0 24 28Z`,{w:2});
const wallOnly=()=>qroom('hliving').replace(/Baan Dee/g,''), bagsOn=(y,l)=>l.map(([x,c,s])=>qbag(x,y,s||1,c)).join('');
const B='#3f6f8f',V='#7a5a8a',M='#6f9a4c',D='#3b3a40',W='#c98a5c';
const qlost=()=>wallOnly()+f('#e8d3a8',R(190,40,1620,600),{line:K})+f('woodD',R(170,20,20,640),{line:K})+f('woodD',R(1810,20,20,640),{line:K})
 +bagsOn(210,[[290,D],[440,B],[590,D,.8],[730,'comb'],[880,D,1.1],[1040,V],[1190,D],[1340,M,.85],[1490,D],[1640,'yel'],[1750,D,.6]])+f('wood',R(170,210,1660,20),{line:K})
 +bagsOn(410,[[280,M],[430,D,.9],[570,V,.8],[700,D,1.1],[1290,D],[1440,'comb',.85],[1580,D,.8],[1720,B]])+qcase(860,398,.95,'yel')+qcase(1010,398,1.05,D)+qcase(1150,398,.8)+f('wood',R(170,410,1660,20),{line:K})
 +qcase(290,622,1.15,D)+qcase(440,622,1,B)+bagsOn(630,[[600,D,1.1],[1400,D],[1560,M,1.1],[1720,D,.9]])+f('wood',R(170,630,1660,20),{line:K});
// a guesthouse with its front wall off: [x, width, wall, sign]
const qinn=()=>{const rooms=[[70,880,'#f1d3bd','900'],[980,560,'#cfe3dc','600'],[1570,360,'#f6e3a8','300']];return qsky([])+qland(700)+qpath(780,200)
 +rooms.map(([x,w,c,p])=>f(c,R(x,90,w,560),{line:K})+f('wood',R(x,650,w,70),{line:K})+line(`M${x+10} 684H${x+w-10}`,G,3)+f('cream',R(x+w/2-62,736,124,62),{line:K})+qtext(x+w/2,782,p)).join('')+f('comb','M20 90L90 10H1910L1980 90Z',{line:K})+line('M60 66H1940M90 40H1910',G,3)
 +win(600,180,260,190,0)+f('cream',R(150,130,250,70),{line:G,w:3})+T(-1220,-98,1,qtele())+qbed(500,706,420,'comb')
 +win(1070,190,160,160,0)+qbed(1230,706,280,'#2b7a78')+T(1100,690,.9,tub(0,0,1,1))
 +win(1700,200,90,90,0)+qbed(1640,706,230,'yel')+line('M1620 130q60 40 110 0','#5a2c1c',3)};
const qstop=(wet,van)=>qsky(wet?[[300,110,1.2,QP.cl],[900,90,1.3,QP.cl2],[1500,120,1.2,QP.cl,-1]]:[[300,110,.9,QP.cl],[1500,120,.9,QP.cl2,-1]])+(wet?'':orb(960,130,66,QP))+rock(360,560,.8,QP.r1,QP.r1b)+rock(1560,560,.9,QP.r2,QP.r2b,-1)+qland(560)+tree(120,620,1.1,'palm','#1f5a45')+palm(1880,620,1.2)+qpath(640,260)
 +line('M40 860H300M480 860H740M920 860H1180M1360 860H1620M1800 860H1980','#f8ecd0',8)+shade(560,690,330)+f('woodD',R(270,330,18,360),{line:K})+f('woodD',R(840,330,18,360),{line:K})+f('comb','M220 336L280 270H850L910 336Z',{line:K})+f('wood',R(330,590,460,22),{line:K})+f('woodD',R(360,612,18,78),{line:K})+f('woodD',R(742,612,18,78),{line:K})
 +f('#5d6670',R(1000,400,14,290),{line:K})+f('#2b7a78',R(930,340,154,84),{line:G,w:3})+T(1007,404,.34,f('cream','M-180-10V-110Q-180-150-140-150H120L180-70V-10Z'))
 +(van?shade(1500,800,330)+T(1500,800,1.2,f('cream','M-230-34V-190Q-230-216-200-216H110Q150-214 176-150L226-120Q236-110 236-34Z',{line:K})+f('#2b7a78','M-230-96H234V-70H-230Z',{w:2})+[-200,-106,-12].map(x=>f('#8fc4c4',R(x,-190,80,70),{w:2})).join('')+f('#8fc4c4','M84-190H110Q134-186 154-124H84Z',{w:2})+[-140,140].map(a=>f('dark',C9(a,-30,38))+f('cream',C9(a,-30,16),{w:1.8})).join('')):'')
 +(wet?Array.from({length:70},(_,i)=>{const x=(i*283)%2000,y=(i*167)%860;return line(`M${x} ${y}l-12 46`,'#dff0f2',3.4)}).join(''):'');
const qdumb=(x,y,s=1)=>T(x,y,s,f('#5d6670','M-40-22H40V-10H-40Z')+f('dark','M-62-40H-40V8H-62ZM40-40H62V8H40Z',{line:K}));
Object.assign(QB,{
 bag:()=>wallOnly()+qtable(620,860,760)+qbag(1000,690,3.6,'#2b7a78'),
 lost:()=>qlost(),
 lost2:()=>qlost()+qdesk(1290,830,420)+qbag(1400,668,1,D)+qgtr(1600,810,1.15,'comb',8),
 hat:()=>wallOnly()+qtable(620,860,760)+qhat(1000,670,4),
 pool:()=>qsky([[1500,110,.9,QP.cl],[1040,90,.8,QP.cl2]])+orb(1240,130,66,QP)+qland(520)+f('cream',R(60,-20,560,600),{line:G,w:4})+[110,270,430].map(x=>[20,160,300].map(y=>win(x,y,110,96,0)).join('')).join('')+f('comb',R(40,440,600,36),{line:G,w:3})+tree(800,570,1,'palm','#1f5a45')+palm(1880,580,1.1)+palm(1660,560,.9)+qpath(560,360)
  +f('#e8d3a8','M700 640H1900L1960 860H620Z',{line:K})+f('#4aa3ad','M760 664H1846L1890 834H690Z',{line:K})+line('M860 700q40-18 80 0t80 0M1180 740q40-18 80 0t80 0M900 790q40-18 80 0t80 0M1500 700q40-18 80 0t80 0M1480 800q40-18 80 0t80 0','#dff0f2',5)
  +line('M1010 620V470','#5a2c1c',8)+f('yel','M890 500Q910 420 1010 414Q1110 420 1130 500Q1070 478 1010 500Q950 478 890 500Z')
  +f('woodD',R(1420,540,14,110),{line:K})+f('woodD',R(1596,540,14,110),{line:K})+f('cream',R(1380,390,270,170),{line:K})+line('M1410 430H1620M1410 462H1590M1410 494H1612M1410 526H1560','#a8412f',6),
 shop:()=>wallOnly()+f('#8fb4a8',R(110,60,1780,470),{line:K})+[[250,'comb'],[470,W],[690,'yel'],[1310,'#2b7a78'],[1530,V],[1750,'comb']].map(([x,c])=>qgtr(x,440,1.1,c)).join('')+f('wood',R(110,470,1780,18),{line:K})+f('dark',R(880,110,240,110),{line:G,w:3})+T(1000,196,.42,qgtr(0,0,1,'yel',-70))+qdesk(1290,780,430,f('#5d6670',R(1480,560,110,60),{line:K})),
 // a flat roof in the evening
 roof:()=>{const N=PAL(1);return sky(1,N)+cloud(300,120,.9,N.cl)+cloud(1650,160,.8,N.cl,-1)+orb(1500,130,54,N)+[[40,300,170],[230,220,140],[390,340,190],[1560,280,180],[1760,210,150],[1930,330,160],[610,400,160],[1340,390,190]].map(([x,y,w])=>f('#3a4560',R(x,y,w,360),{line:G,w:2})+[0,1,2].map(i=>[0,1,2].map(j=>(i*3+j+x)%4?f('#f2c25c',R(x+18+i*(w-36)/3,y+24+j*56,22,26),{w:1.2}):'').join('')).join('')).join('')
  +f('#8a6a5a',R(-20,610,2040,310),{line:K})+f('wood',R(-20,560,2040,50),{line:G,w:3})+line('M0 720H2000M0 820H2000M420 610L330 900M1000 610V900M1580 610L1670 900',G,3)+line('M0 210Q500 330 1000 220T2000 210','#5a2c1c',4)+Array.from({length:17},(_,i)=>f('#ffd76a',C9(60+i*118,i%8<4?252+Math.sin(i)*12:236,11),{w:1.4})).join('')+qtable(800,850,400)+qpizza(1000,676,1.5)+qcup(850,680,1)+qcup(1150,680,1,'#8fc4bd')},
 gym:()=>wallOnly()+f('#5d6670',R(90,70,520,420),{line:K})+f('#cfe3dc',R(108,88,484,384),{line:G,w:3})+line('M180 430L300 130M260 440L400 110','#fffaf0',7)+f('woodD',R(1290,420,560,20),{line:K})+[1370,1510,1650,1780].map(x=>qdumb(x,410,.9)).join('')+f('woodD',R(1290,560,560,20),{line:K})+[1370,1510,1650,1780].map(x=>qdumb(x,552,1)).join('')
  +f('#2b7a78','M240 760H760L820 830H190Z',{line:K})+f('#7a5a8a','M960 760H1480L1540 830H910Z',{line:K})+f('comb',C9(1700,770,76),{line:G,w:3}),
 stairs:()=>wallOnly()+Array.from({length:8},(_,i)=>f(i%2?'wood':W,R(1180+i*105,610-i*76,860-i*105,300+i*76),{line:K})).join('')+line('M1190 470L1960-90','#73402a',16)+[0,1,2,3,4,5].map(i=>line(`M${1240+i*130} ${600-i*94}V${440-i*94}`,'#73402a',8)).join('')+qbox(190,850,1.2)+qbox(330,850,1)+qbox(255,738,.9),
 stairs2:()=>QB.stairs()+T(-60,90,1,qsofa()),
 room:()=>wallOnly()+qbed(1180,800,560,'#2b7a78')+f('cream',R(250,90,330,100),{line:G,w:3})+qtable(200,780,300)+qcup(350,606,1.2),
 rooms:()=>qinn(),
 van:()=>qstop(0,0),'van-rain':()=>qstop(1,0),'van-here':()=>qstop(0,1),
 fair:()=>qsky([[260,110,.9,QP.cl],[1840,140,.8,QP.cl,-1]])+orb(720,120,66,QP)+chedi(1000,540,1.3,'#f1d99c')+qland(530)+tree(60,600,1,'palm','#1f5a45')+palm(1940,600,1)+qpath(600,340)+bunting(0,1000,50,26)+bunting(1000,2000,50,26)
  +booth(130,740,400,320,'comb',f('#f7dfae',R(140,430,380,200))+qcounter(140,740,380,'#2b7a78')+[200,290,380,470].map(x=>qhat(x,612,.8,x%4?'#c8523e':B)).join(''))
  +booth(1420,740,440,320,'yel',f('#f7dfae',R(1430,430,420,200))+qcounter(1430,740,420,'#a8412f')+qdonut(1490,616,1.4)+qdonut(1560,616,1.4)+qcake(1660,612,.8)+qcup(1750,618,1.1)+qcup(1800,618,1.1))
  +[[600,300,'comb'],[650,250,'yel'],[1330,280,'#8fc4bd'],[1380,240,'#e99aa2']].map(b=>qballoon(...b)).join(''),
 taste:()=>wallOnly()+qtable(560,860,880)+[[760,'cream','1','200'],[1240,'#8fc4bd','2','40']].map(([x,c,n,p])=>qcup(x,690,3.2,c)+qtext(x,660,n,54)+f('cream',R(x+84,636,112,54),{line:K})+qtext(x+140,677,p,36)).join(''),
 gone:()=>QB.meeting().replace(qpizza(1005,598,1.35),f('cream',R(900,586,210,12),{line:K})+[930,960,1010,1050,1080].map((x,i)=>f('wood',C9(x,582-i%2*3,4),{w:1})).join(''))});
