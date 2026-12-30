// Pictures for Grammar Quests 6 to 9: an office, a meeting table, a stall where everything comes in twos, and the cat asleep. Needs paint16.js and paint17.js. Run: node quests.js office meeting pairs nap nap-both nap-tv nap2
const qcup=(x,y,s=1,c='cream')=>T(x,y,s,f(c,'M-16-40H16L12 0H-12Z')+line('M-15-30H15',G,3)+f('woodD','M-18-46H18V-38H-18Z',{w:1.6})), qdonut=(x,y,s=1)=>T(x,y,s,f('#e99aa2',C9(0,-22,22))+f('cream',C9(0,-22,8),{w:1.8})+line('M-12-34l4 4M8-38l2 5M12-14l-5 2M-10-10l4-3',"#fffaf0",3)), qslice=(x,y,s=1)=>T(x,y,s,f('#8fc4bd','M-26-34L26-44V0H-26Z')+f('cream','M-26-34L26-44V-32L-26-22Z')+f('comb',C9(6,-48,6),{w:1.4}));
const qpizza=(x,y,s=1)=>T(x,y,s,f('cream','M-80-8H80V4H-80Z')+f('gold','M-66-8Q0-34 66-8Z')+f('comb',C9(-30,-15,7)+C9(2,-20,7)+C9(32,-15,7),{w:1.4})), qcomp=(x,y,s=1)=>T(x,y,s,f('dark','M-52-92H52V-20H-52Z',{line:K})+f('#8fc4c4','M-44-84H44V-28H-44Z',{flat:1})+line('M-30-68H16M-30-54H26M-30-40H4','#fffaf0',4)+f('dark','M-10-20H10V-6H-10ZM-30-6H30V2H-30Z'));
const qdesk=(x,y,w,top='')=>shade(x+w/2,y+4,w*.5)+f('wood',R(x,y-160,w,22),{line:K})+f('woodD',R(x+14,y-138,18,138),{line:K})+f('woodD',R(x+w-130,y-138,110,138),{line:K})+line(`M${x+w-114} ${y-98}H${x+w-36}M${x+w-114} ${y-54}H${x+w-36}`,G,3)+top;
const qac=on=>f('cream',R(250,90,330,100),{line:G,w:3})+line('M270 166H560','#a9843e',4)+f(on?'#6f9a4c':'#9a9488',C9(550,116,7),{w:1.2});
const qoff=()=>T(0,62,1,f('dark','M1386 416H1568V612H1386Z',{line:K,w:4})+line('M1404 440L1450 432','#5d6670',5));
const qnap=(on,tv)=>qflat(qac(on)+(on?line('M300 206q14 24 0 48t0 48M400 206q14 24 0 48t0 48M500 206q14 24 0 48t0 48','#8fc4c4',6):''),f('yel','M560 640Q740 606 930 642L960 742Q740 770 540 742Z',{line:K})+line('M580 670Q740 640 920 672M566 706Q740 678 940 706','#c8523e',6)+qcat(745,660,1.5,'catsleep'),tv?'':qoff());
Object.assign(QB,{
 office:()=>qroom('hliving').replace(/Baan Dee/g,'')+f('#8fb4a8',R(60,90,420,300),{line:K})+f('cream',R(84,114,372,252),{line:G,w:3})+line('M120 320L190 250L250 280L330 190L420 160','#a8412f',7)+line('M110 150V340H436',K,4)
  +qdesk(80,770,520,qcomp(230,606,1.15)+qcup(420,608,.9,'#8fc4bd')+f('cream','M470 594H560V608H470Z')+f('comb','M476 580H554V594H476Z'))
  // the coffee table by the window
  +qdesk(1240,770,330,f('#5d6670',R(1270,480,120,130),{line:K})+f('dark',R(1286,540,88,54),{line:G,w:3})+qcup(1330,594,.75)+f('gold',C9(1372,506,7),{w:1.4})+[1430,1475,1520].map(x=>qcup(x,608,.8)).join('')),
 meeting:()=>qroom('hliving').replace(/Baan Dee/g,'')+f('dark',R(120,60,560,330),{line:K})+f('#cfe3dc',R(140,80,520,290),{line:G,w:3})+[[200,150,'#2b7a78'],[300,210,'#c98a5c'],[400,110,'#a8412f'],[500,170,'#6f9a4c']].map(([x,y,c])=>f(c,R(x,y,64,340-y),{line:K,w:3})).join('')+line('M176 344H624',K,4)
  +shade(1060,806,520)+f('wood',R(560,620,1000,26),{line:K})+f('#2b7a78','M580 646H1540L1524 690H596Z',{line:G,w:3})+f('woodD',R(640,690,26,116),{line:K})+f('woodD',R(1454,690,26,116),{line:K})
  +f('straw',R(880,596,250,22),{line:K})+qpizza(1005,598,1.35)+f('comb',R(1190,602,110,16),{line:K})+f('cream',R(1184,588,110,14),{line:G,w:3})+qcup(790,618,1)+qcup(1390,618,1,'#8fc4bd'),
 // two of everything
 pairs:()=>qsky([[260,110,.9,QP.cl],[1840,140,.8,QP.cl,-1]])+orb(1600,120,66,QP)+rock(1500,540,.8,QP.r1,QP.r1b)+qland(530)+tree(70,600,1,'palm','#1f5a45')+palm(1930,600,1)+qpath(610,330)
  +booth(520,760,1120,390,'comb',f('#f7dfae',R(530,380,1100,260))+f('woodD',R(560,500,1040,16),{line:K})+qcounter(530,760,1100,'#2b7a78')
   +[640,730].map(x=>qcup(x,498,1.35)).join('')+[900,990].map(x=>qcup(x,498,1.35,'#8fc4bd')).join('')+[1170,1290].map(x=>T(x,498,.86,qcake(0,0))).join('')+[1440,1530].map(x=>qdonut(x,500,1.2)).join('')
   +[640,730].map(x=>qdonut(x,624,1.5)).join('')+[900,1000].map(x=>qslice(x,622,1.5)).join('')+[1180,1330].map(x=>qpizza(x,622,.8)).join('')+[1470,1550].map(x=>f('#c98a5c',C9(x,598,24))+f('dark',C9(x-8,592,4)+C9(x+8,602,4)+C9(x+4,586,4),{w:1})).join(''))
  +[[430,250,'comb'],[480,210,'comb'],[1690,250,'yel'],[1740,210,'yel']].map(b=>qballoon(...b)).join(''),
 // asleep on a blanket: the air con on, then the TV as well, then only the TV
 nap:()=>qnap(1,0),'nap-both':()=>qnap(1,1),'nap-tv':()=>qnap(0,1),
 // now it's your friend who can't move
 nap2:()=>qflat(qac(0),f('yel','M520 652Q600 630 700 654L716 740Q610 760 508 738Z',{line:K})+line('M536 680Q610 660 696 682','#c8523e',6))+qoff()+T(1160,850,1,T(-12,-98,1,QF.zpueanl())+T(14,-98,1,QF.zpueanl())+QF.zpuean())+qcat(1165,866,1.15,'catsleep')});
