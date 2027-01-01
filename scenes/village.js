// Out in the village
const TT={pickup:{D:46,t0:38,at:[[0,-420,1],[6,1180,1],[14,1180,1],[19,2420,1],[46,2420,1]]},bike:{D:44,t0:8,at:[[0,-260,1],[18,2220,1],[22,2220,1],[22.01,2220,-1],[40,-260,-1],[44,-260,-1]]},sampan:{D:80,t0:16,at:[[0,-360,1],[62,2360,1],[80,2360,1]]},ducks:{D:70,t0:14,at:[[0,1560,-1],[32,520,-1],[34,520,-1],[34.01,520,1],[66,1560,1],[70,1560,1]]},flock:{D:44,t0:10,at:[[0,-300,1],[26,2100,1],[44,2100,1]]},two:{D:36,t0:20,at:[[0,-300,1],[30,2100,1],[36,2100,1]]}};
// The two wooden houses and the shelter aren't places, so they only stand in front of the fields.
const AREA={name:'Out in the village',doors:[['temple',30,320,470,768],['market',1335,545,1598,768],['kitchen',1598,525,1870,768],[null,535,430,870,768],[null,912,430,1240,768],[null,1866,470,2160,768],['farm',980,740,1170,900],['farm',-620,586,2620,692,.13]],stars:270,orb:[1600,200,105],line:906,foot:1114,
 names:[['Blue far hills',860,260,.42],['Purple hills',480,370,.28],['Rice fields',508,640,.13],['Golden chedi',928,420,.13],['Temple',250,470,0],['Stilt houses',700,560,0],['Fruit stall',1480,650,0],['Noodle stall',1732,625,0],['Buffalo',1060,850,0],['Earth road',1500,810,0],['Canal',520,1080,0],['Fishing net',1210,900,-.07],['Pier',390,900,-.07],['Banana leaves at the front',20,900,-.42]],
 draw(g){const t=g.t,S=Math.sin;
  g.sky(this.orb);g.clouds([[320,130,1.05,1,7],[1080,110,.9,2,5],[2050,250,.8,1,6]],.85);g.lanterns(12,600,-60,2060,.16,.2);
  g.layer('far');g.fog(500,40,.55,.36,1);g.layer('hills');g.at(.28);const f=when(TT.flock,t),b=when(TT.two,t);g.birds(f.x,240,4,.36);g.birds(b.x,330,3,.24);g.fog(556,34,.5,.2,-1.3);g.layer('field');
  g.at(0);const kx=742+S(t*.5)*46,ky=330+S(t*.8)*26;g.layer('village');g.at(0);
  g.spr('zflag',470,566,.72,{r:S(t*2.7)*4,wave:.03});g.spr('zflag',14,566,.72,{r:S(t*2.4+1)*4,wave:.03});g.steam(1690,700,.5);g.steam(1712,704,.42,1);
  for(const [x,y,r,a] of [[250,690,170,.6],[630,620,110,.45],[1010,620,110,.45],[1480,600,170,.65],[1732,640,170,.75],[2030,640,80,.4]])g.light(x,y,r,[1,.7,.34],a*(.93+.07*S(t*5+x)),{h:r*.8});
  g.rig(800,772,.7,1,[['zdtail',-58,-6,1,{r:S(t*6)*14*Math.max(0,S(t*.5))}],['zdog',0,0]]);
  const p=when(TT.pickup,t,1);g.rig(p.x,822,.72,p.dir,[M=>g.beam(252,-84,1,330,M),['zload',0,-116],['zpickup',0,0],...[-176,188].map(x=>['zwheel',x,-42,1.2,{r:g.roll(p.x,31)}])],{bob:1.2});
  const k=when(TT.bike,t),q=k.still?0:S(k.x/80*3.14)*22;g.rig(k.x,848,.9,k.dir,[['zcalf',-10,-142,1,{r:-q}],...[-80,84].map(x=>['zbikew',x,-56,1,{r:g.roll(k.x*k.dir,50)}]),['zbike',0,0],['zgirl',-26,8],['zcalf',-10,-142,1,{r:q}]]);
  g.thread(628,786,kx,ky,1.6,{op:.8});g.spr('zktail',kx,ky+34,.8,{r:S(t*3)*9});g.spr('zkite',kx,ky,.8,{r:S(t*.9)*6});g.spr('zkid',600,878,.86,{sy:1+S(t*1.7)*.008});
  g.layer('water');g.water();g.layer('edge');g.at(0);
  g.rig(1060,892,.9,1,[['zbtail',-94,-104,1,{r:S(t*2)*12}],['zbuff',0,0],['zbhead',74,-130,1,{r:Math.max(0,S(t*.45))*13}]]);
  [['zhen',1330,884,.8],['zhen2',1420,890,.8],['zchick',1376,894,.9],['zchick',1462,888,.9]].forEach(([id,x,y,s],i)=>g.spr(id,x,y,s,{flip:i%2,r:Math.max(0,S(t*(1.7+i*.3)+i*1.3)*S(t*6+i))*13}));
  g.layer('pier');g.at(0);
  const boat=[['zmom',-120,-14],['zgoods',0,-6],['zsampan',0,0],['zpaddle',-52,-96,1,{r:S(t*1.6)*13}]],m=when(TT.sampan,t),Y=1000+S(t*1.3)*3;g.rig(m.x,Y+10,.92,1,boat,{mirror:1,op:.26});g.rig(m.x,Y,.92,1,boat);
  const d=when(TT.ducks,t),fam=[['zduck',70,0],['zduck',-20,6,.7],['zduck',-90,4,.7]];g.rig(d.x,1048,.62,d.dir,fam,{mirror:1,op:.24});g.rig(d.x,1044+S(t*1.8)*2,.62,d.dir,fam);
  g.floats(16,950,1090);g.lanterns(9,820,-60,2060,.45,.5);g.layer('front');g.at(-.07);g.flies(18,-60,2060,760,1060);g.layer('near')}};
