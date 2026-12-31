// Around Bangkok
const LAMPS=[72,309,544,782,1022,1255,1490,1728,1964],LCOL=[[.5,.88,.75],[1,.76,.48],[1,.6,.52],[1,.6,.52],[.55,.78,1],[.88,.65,1],[1,.69,.54],[1,.76,.48],[.5,.88,.75]];
const TT={train:{D:24,t0:2.6,at:[[0,-1800],[5.6,2460],[11,2460],[16.6,-1800],[24,-1800]]},cart:{D:84,t0:17,at:[[0,2560,-1],[22,1240,-1],[34,1240,-1],[52,560,-1],[62,560,-1],[80,-640,-1],[84,-640,-1]]},taxi:{D:22,t0:6,at:[[0,-520,1],[5,520,1],[8,520,1],[14,2520,1],[22,2520,1]]},win:{D:17,t0:4,at:[[0,-440,1],[9,2440,1],[17,2440,1]]},tuk:{D:31,t0:28,at:[[0,2540,-1],[5,1500,-1],[8.5,1500,-1],[15,-540,-1],[31,-540,-1]]},rider:{D:26,t0:12,at:[[0,2460,-1],[8,-460,-1],[26,-460,-1]]},w1:{D:66,t0:18,at:[[0,-320,1],[49,2320,1],[66,2320,1]]},w2:{D:58,t0:14,at:[[0,2320,-1],[42,-320,-1],[58,-320,-1]]},w3:{D:106,t0:52,at:[[0,-320,1],[42,980,1],[56,980,1],[100,2320,1],[106,2320,1]]},flock:{D:38,t0:9,at:[[0,-300,1],[22,2100,1],[38,2100,1]]}};
// Each shop goes to the place on its sign. The train and its track go to the station, and the pink taxi to the taxi stand.
const shop=(id,l,r)=>[id,l,505,r,752];
const DOORS=[t=>{const x=when(TT.taxi,t,1).x;return ['taxi',x-206,690,x+206,866]},t=>{const x=when(TT.train,t,1).x;return ['bts',x,140,x+1465,322,-.06]},['bts',-620,318,2620,372,-.06],
 shop('pharm',-198,-8),['pharm',-86,238,-8,392],shop('cafe',12,202),shop('massage',384,612),shop('kitchen',630,820),shop('mall',855,1052),shop('salon',1190,1402),shop('food',1466,1682),shop('bank',1690,1900),shop('gym',1905,2142),['gym',1914,384,2036,505]];
const AREA={name:'Around Bangkok',ends:[-172,2110],doors:DOORS,stars:440,orb:[1732,207,101],roadY:812,foot:1116,
 names:[['City skyline',1010,170,.2],['Side lane',330,600,.09],['Shop signs',544,545,0],['Banyan tree',1108,470,0],['Fruit seller’s cart',t=>when(TT.cart,t).x,880,-.06],['Power lines',940,445,-.02],['Skytrain and its columns',1500,335,-.06],['Flowers in the middle of the road',330,850,-.06],['Front pavement',1240,1010,-.06],['Umbrellas and leaves at the front',1000,1060,-.42]],
 draw(g){const t=g.t,S=Math.sin;
  g.sky(this.orb);g.clouds([[300,130,1,1,7],[1080,230,.8,2,5],[1900,110,.9,1,6]],.8);g.lanterns(9,640,-60,2060,.16,.2);
  g.at(.34);const f=when(TT.flock,t);g.birds(f.x,150,4,.34);g.layer('far');g.layer('city');g.layer('lane');g.layer('street');
  g.at(0);LAMPS.forEach((x,i)=>{const b=.75+.25*S(t*1.3+i*2)*(S(t*.7+i)>-.9?1:.2);g.light(x,545,170,LCOL[i],.55*b,{h:70});g.light(x,740,150,[1,.72,.36],.35,{h:90})});
  [[742,672,.7],[766,676,.6],[1432,690,.45]].forEach((v,i)=>g.steam(...v,i));g.at(0);
  g.rig(1062,785,.62,1,[['zdtail',-58,-6,1,{r:S(t*6)*14*Math.max(0,S(t*.6))}],['zdog',0,0]]);
  for(const [k,id,y,s,st] of [['w1','zmeera',784,.62,32],['w2','zboy',787,.62,36],['w3','zauntie',789,.6,24]]){const w=when(TT[k],t);g.walker(id,w.x,y,s,w.dir,{still:w.still,st})}
  const car=(k,y,s,body,wh,bx,by,o)=>{const c=when(TT[k],t,1);g.rig(c.x,y,s,c.dir,[M=>g.beam(bx,by,1,330,M),[body,0,0],...wh.map(([w,x,h,z,r])=>[w,x,h,z,{r:g.roll(c.x*c.dir,r)}])],{bob:1.1})};
  car('taxi',858,.74,'ztaxi',[['zwheel',-164,-44,1.2,39],['zwheel',164,-44,1.2,39]],236,-78);car('win',856,.72,'zwin',[['zwheel',-92,-40,1.1,29],['zwheel',108,-40,1.1,29]],130,-118);
  g.layer('wires');if(g.fest>.01){g.at(-.02);for(let i=0;i<44;i++){const X=-180+i*54,q=((X+200)%310)/310;g.light(X,430+Math.sin(q*3.14)*34,15,[[1,.35,.25],[1,.8,.3],[.35,.9,.6],[.5,.7,1]][i%4],g.fest*(1.2+.5*S(t*2+i)),{day:.55})}}
  g.at(-.06);const tr=when(TT.train,t,1),z=.72,W=g.R.size('traind'),y=147+W[3]*z+S(t*22)*.4;for(const [n,o] of [['traind',1],['trainn',2]]){g.spr(n,tr.x+(W[0]-W[2])*z,y,z,{flip:1,only:o,hot:o===2?.9:0});g.spr(n,tr.x+697+W[2]*z,y,z,{only:o,hot:o===2?.9:0})}
  g.layer('rail');g.at(-.06);
  car('tuk',934,1.1,'tukbody',[['tukwheel',-92,-36,1,44],['tukwheel',104,-36,1,44]],130,-98);car('rider',938,.9,'zrider',[['zwheel',-92,-40,1.1,36],['zwheel',108,-40,1.1,36]],130,-118);
  const c=when(TT.cart,t),a=c.still?0:S(c.x/46*3.14)*18;g.rig(c.x,944,.86,c.dir,[['zladyl',-268,-98,1,{r:-a}],['zladyl',-268,-98,1,{r:a}],['zlady',-268,0],['zcart',0,0],['zbag',163,-128,1,{r:S(t*3)*4}],['zbag',172,-124,.86,{r:S(t*3+1)*5}],['zcartw',-78,-40,1,{r:g.roll(c.x*c.dir,34)}],['zcartw',78,-40,1,{r:g.roll(c.x*c.dir,34)}]]);
  g.water();g.lanterns(8,760,-60,2060,.45,.5);g.layer('near');g.at(-.42);for(const i of [0,1])g.steam(-122+i*26,994,1.5,i)}};
