// Upcountry
const TT={van:{D:46,t0:5.2,at:[[0,-420,1],[6,980,1],[12,980,1],[19,2420,1],[46,2420,1]]},coach:{D:58,t0:32,at:[[0,2500,-1],[11,-520,-1],[58,-520,-1]]},pickup:{D:52,t0:20,at:[[0,2420,-1],[12,-420,-1],[52,-420,-1]]},rider:{D:34,t0:26,at:[[0,-300,1],[10,2300,1],[34,2300,1]]},flock:{D:44,t0:10,at:[[0,-300,1],[26,2100,1],[44,2100,1]]},two:{D:36,t0:20,at:[[0,-300,1],[30,2100,1],[36,2100,1]]}};
// The road over the pass: x, y and how big the van is there, as in the game.
const PASS=[[905,838,.307],[946,809,.273],[1010,776,.233],[1104,760,.21],[1190,748,.193],[1232,730,.179],[1236,712,.167],[1195,697,.156],[1120,684,.147],[1011,676,.138],[900,668,.13],[823,656,.122],[776,642,.113],[772,626,.105],[800,610,.097],[864,600,.09],[940,592,.083],[1011,584,.077],[1064,574,.07],[1077,561,.063],[1062,548,.057],[1015,540,.051],[960,532,.047],[922,523,.042],[900,514,.037],[908,504,.032],[930,494,.028],[959,485,.024],[985,478,.02]];
const LEN=PASS.reduce((l,p,i)=>{const o=PASS[i-1];l.push(i?l[i-1]+Math.hypot(p[0]-o[0],(p[1]-o[1])*2)/(p[2]+.04):0);return l},[]);
const climb=t=>{t=(t+15)%74;const up=t<37,k=up?Math.min(1,Math.max(0,(t-4)/30)):1-Math.min(1,Math.max(0,(t-40)/28)),d=k*LEN.at(-1);let i=1;while(i<LEN.length-1&&LEN[i]<d)i++;const a=PASS[i-1],b=PASS[i],q=(d-LEN[i-1])/(LEN[i]-LEN[i-1]),m=j=>a[j]+(b[j]-a[j])*q;return {x:m(0),y:m(1),s:m(2)*.92,dir:(Math.sign(b[0]-a[0])||1)*(up?1:-1),d}};
const AREA={name:'Upcountry',stars:270,orb:[1563,195,106],roadY:806,foot:1114,
 names:[['Three lines of mountains',900,330,.4],['Mist',520,540,.2],['Terraced fields',330,690,.12],['Winding road',1010,690,.12],['Hilltop chedi',1560,540,.12],['Strawberry stand',500,690,0],['Wooden lodges',1690,600,0],['Main road',1160,850,0],['Camp fire',410,960,-.07],['Tent',860,960,-.07],['Terrace',1580,870,-.07],['Pine branches at the front',60,120,-.42],['Flowers at the front',900,1090,-.42]],
 draw(g){const t=g.t,S=Math.sin;
  g.sky(this.orb);g.clouds([[300,130,1,1,6],[1100,120,.9,2,5],[1960,250,.8,1,7]],.85);g.lanterns(14,560,-60,2060,.14,.2);
  g.layer('far');g.fog(430,46,.6,.45,1.2);g.layer('far2');g.fog(476,48,.7,.33,-1.5);g.at(.33);const f=when(TT.flock,t),b=when(TT.two,t);g.birds(b.x,330,3,.24);g.layer('doi');g.at(.27);g.birds(f.x,230,4,.36);g.fog(556,46,.85,.2,1.8);
  g.layer('hill');g.at(.12);const c=climb(t);g.rig(c.x,c.y,c.s,c.dir,[M=>g.beam(196,-88,1,330,M),['zvan',0,0],['zwh',-160,-34],['zwh',150,-34]]);
  const van=(k,y,s,parts,bx,by,r)=>{const v=when(TT[k],t,1);g.rig(v.x,y,s,v.dir,[M=>g.beam(bx,by,1,330,M),...parts.map(([id,x,h,z,w])=>[id,x,h,z,w?{r:g.roll(v.x*v.dir,r)}:{}])],{bob:1})};
  g.layer('road');g.at(0);for(const [x,y,s] of [[1722,556,1],[1976,560,1.2]])for(let i=0;i<4;i++){const q=(t*.09+i/4+x*.001)%1;g.spr('zsteam',x+S(t*.5+i)*8+q*46,y-q*150,s*(.6+q*1.5),{op:S(q*3.14)*.5})}
  for(const [x,y,r] of [[1480,730,90],[1690,725,80],[1916,730,100],[500,690,140]])g.light(x,y,r,[1,.7,.34],.6);
  van('coach',868,.52,[['zcoach',0,0],['zwh',-240,-36,1.06,1],['zwh',-160,-36,1.06,1],['zwh',200,-36,1.06,1]],330,-80,19);van('pickup',868,.56,[['zload',0,-116],['zpickup',0,0],['zwheel',-176,-42,1.2,1],['zwheel',188,-42,1.2,1]],252,-84,25);van('van',888,.66,[['zvan',0,0],['zwh',-160,-34,1,1],['zwh',150,-34,1,1]],196,-88,22);van('rider',886,.7,[['zrider',0,0],['zwheel',-92,-40,1.1,1],['zwheel',108,-40,1.1,1]],130,-118,28);
  g.water();g.lanterns(6,700,-60,2060,.34,.3);g.layer('camp');g.at(-.07);
  g.spr('kaeo',1690,916,.5,{lit:1,sy:1+S(t*1.6)*.006});g.light(1580,800,230,[1,.72,.36],.5,{h:170});g.light(410,960,460,[1,.5,.16],.55+.05*S(t*3.4)*S(t*1.3),{h:190,day:.12});
  for(const [id,x] of [['dtay',556],['bee',252]])g.spr(id,x,985,.6,{lit:1,sy:1+S(t*1.5+x)*.006});g.rig(690,1030,.7,1,[['zdtail',-58,-6,1,{r:S(t*6)*13*Math.max(0,S(t*.5))}],['zdog',0,0]]);
  g.rig(1220,960,.6,1,[['zbtail',-94,-104,1,{r:S(t*2)*12}],['zbuff',0,0],['zbhead',74,-130,1,{r:Math.max(0,S(t*.45))*13}]]);
  const wet=1-g.rain*.35;[['zflamb',-34,.62,5],['zflame',38,.6,7],['zflame',0,1.12,6]].forEach(([id,a,z,v],i)=>g.spr(id,410+a,991,z*1.05*wet,{sy:1+S(t*v*.45+i)*.035+S(t*v*1.1+i)*.015,r:S(t*v*.3+i*2)*1.6,hot:1}));g.spr('zlogs',410,1000,1.05);
  for(let i=0;i<7;i++){const q=(t*(.13+chance(i)*.1)+chance(i+9))%1;g.light(410+(chance(i+20)-.5)*60+S(t*1.2+i)*12*q,960-q*230,6,[1,.6,.2],3*(1-q)*wet,{day:.4})}
  for(const i of [0,1,2])g.steam(394+i*17,850,.8,i);g.flies(20,-40,2040,890,1090);g.layer('near')}};
