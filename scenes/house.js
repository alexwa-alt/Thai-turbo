// My home
const TT={lift:{D:22,t0:5,at:[[0,852],[4,852],[8,590],[13,590],[17,852],[22,852]]},rider:{D:34,t0:9,at:[[0,-300,1],[6,1010,1],[18,1010,1],[24,2300,1],[34,2300,1]]},w1:{D:64,t0:12,at:[[0,-100,1],[40,2100,1],[64,2100,1]]},swim:{D:52,t0:9,at:[[0,340,1],[22,1360,1],[24,1360,1],[24.01,1360,-1],[48,340,-1],[52,340,-1]]},flock:{D:40,t0:12,at:[[0,-300,1],[24,2100,1],[40,2100,1]]}};
// front crawl: each arm swings over from behind the shoulder, then slides through the water unseen
const arm=o=>{const q=(AREA.t/1.7+o)%1;return q<.6?{r:-70+q/.6*130,op:Math.min(1,q*9,(.6-q)*9)}:{op:0}};
const AREA={name:'My home',doors:[['hlaundry',206,272,408,600],['hbath',412,272,702,592],['hkitchen',706,272,1056,592],['hdoor',1062,272,1174,592],['hliving',1178,272,1580,592],['hbed',1584,272,1788,592],['condo',1164,622,1396,854]],stars:440,orb:[1840,188,101],line:956,pool:1,foot:1116,dry:[412,262,1790,620],
 names:[['City skyline',40,560,.2],['Roof garden',392,120,0],['Spirit house',760,110,0],['Laundry balcony',310,430,0],['Bathroom',560,440,.02],['Kitchen',880,440,.02],['Lift',1118,560,.02],['Living room',1380,440,.02],['Bedroom',1684,440,.02],['Neighbours’ balconies',520,745,0],['Front door',1281,700,0],['Swimming pool',800,1010,0],['Loungers and parasol',690,880,-.07],['Big leaves at the front',30,1080,-.42]],
 draw(g){const t=this.t=g.t,S=Math.sin;
  g.sky(this.orb);g.clouds([[260,110,.9,1,6],[1240,130,.8,2,5],[2000,230,.8,1,7]],.8);g.lanterns(9,620,-60,2060,.16,.2);
  g.at(.34);const f=when(TT.flock,t);g.birds(f.x,96,4,.34);g.layer('far');g.layer('city');g.layer('back');
  g.at(.01);const l=when(TT.lift,t,1);g.spr('zlift',1118,l.x,.98,{lit:1,hot:.7});g.light(1118,l.x-120,130,[1,.78,.45],.5);
  g.layer('block');g.at(0);[[246,'zcl1'],[304,'zcl2'],[360,'zcl3']].forEach(([x,c],i)=>g.spr(c,x,308,.62,{r:S(t*(1.7+i*.2)+i)*(4+g.rain*5)}));
  // shower, kettle, cook, curtains, cat, fan, the evening film
  for(let i=0;i<14;i++){const q=(t*1.7+chance(i+3)*3)%1;g.light(463+(i%8)*8-q*3,372+q*196,5,[.8,.95,1],1.6*(1-q*.6),{h:15,day:1})}
  g.spr('bee',985,596,.66,{lit:1,sy:1+S(t*1.8)*.006});g.spr('zpan',866,474,.52,{r:-Math.max(0,S(t*2.1))*13});g.steam(1008,436,.5);g.steam(862,446,.5,1);
  for(const [x,d] of [[1222,1],[1332,-1]])g.spr('zcurt',x,300,.94,{lit:1,r:d*(1.6+S(t*1.2+x)*2.4)});
  g.rig(1262,556,.62,1,[['ztail',-50,-6,1,{r:S(t*2.2)*12}],['zcat',0,0,1,{lit:1}]]);g.spr('zfan',1452,594,.68);g.spr('zblade',1452,503,.68,{r:t*560});g.spr('zcage',1452,503,.68);
  g.spr('dtay',1392,604,.7,{lit:1,sy:1+S(t*1.5)*.006});g.light(1524,508,130,[.5,.75,1],.42+.2*S(t*3.1)*S(t*1.3));
  for(const [x,y,r] of [[880,350,150],[1390,350,170],[1761,520,90],[620,330,120]])g.light(x,y,r,[1,.75,.4],.5);
  for(const [x,i] of [[312,0],[728,2],[1500,3],[1702,4]])g.light(x,710,130,[1,.7,.35],.3+.1*S(t*.5+i),{h:90});g.light(1281,730,120,[1,.78,.45],.14);
  g.layer('balcony');g.at(0);const w=when(TT.w1,t);g.walker('zmeera',w.x,904,.86,w.dir,{st:44});const r=when(TT.rider,t,1);g.rig(r.x,922,.7,r.dir,[M=>g.beam(130,-118,1,330,M),['zrider',0,0],...[-92,108].map(x=>['zwheel',x,-40,1.1,{r:g.roll(r.x,34)}])],{bob:1});
  g.layer('pool');g.water();g.at(0);const s=when(TT.swim,t);g.rig(s.x,1012+S(t*1.6)*2,1,s.dir,s.still?[['zswim',0,0]]:[['zstroke',14,-14,1,arm(.5)],['zswim',0,0],['zstroke',-8,-10,1,arm(0)]]);
  g.spr('zduck',1560,1016+S(t*1.4)*3,1,{r:S(t*1.1)*4});g.floats(12,1000,1092);g.lanterns(8,760,-60,2060,.45,.5);g.layer('front');g.layer('near')}};
