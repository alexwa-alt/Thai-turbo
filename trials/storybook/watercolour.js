/* Style A: watercolour. Mostly white paper, thin broken pencil line, colour in many small brush dabs.
   After stills from The Tale of the Princess Kaguya, the Dordogne game, and Te Wei's ink-wash tadpoles. */
const WC=(()=>{const INK='#4d4038',PAPER='#fbf9f2';
 const pencil=(p,o={})=>{line(p,{w:3.6,color:INK,gap:.14,alpha:.9,taper:false,...o});line(p.map(q=>[q[0]+2.5,q[1]+1.5]),{w:1.5,color:INK,gap:.45,alpha:.55,taper:false,closed:o.closed})};
 const pale=p=>fill(p,PAPER);
 function paper(){add(c=>{c.fillStyle=PAPER;c.fillRect(0,0,W,H)})}
 function part(p,color,{a=.62,s=1,closed=true,gap=.14}={}){pale(p);wash(p,color,{a,j:.07,layers:8,soft:.6,edge:.1});pencil(p,{closed,w:3.8*s,gap})}
 function calf(x,y,s,o){const k=calfParts(x,y,s,o),G='#8f8a93';
  pencil(k.tail,{w:4*s});wash(k.tuft,'#4d4852',{a:.85,j:.18,layers:7});
  for(const p of k.far)part(p,'#77717d',{a:.7,s});
  pale(k.neck);pale(k.body);wash(k.body,G,{a:.5,j:.08,soft:.7});wash(k.neck,G,{a:.4,j:.06,soft:.4});
  clump(x-10*s*k.f,y-(o.sit?70:105)*s,70*s,22*s,['#6b6478','#7d6f70'],9,34*s,{a:.14});
  pencil(k.body,{closed:true,w:4.2*s,gap:.3});
  for(const p of k.near)part(p,'#89838e',{a:.65,s,gap:.22});
  for(const e of k.ears)part(e,G,{s});for(const e of k.earIn)wash(e,'#dd9a90',{a:.65,j:.1,layers:6});
  for(const h of k.horns)part(h,'#9a805c',{s});
  part(k.head,G,{a:.52,s,gap:.2});part(k.muzzle,'#d3aa9a',{a:.5,s,gap:.25});
  for(const n of k.nostrils)dot(n[0],n[1],4.5*s,INK);pencil(k.mouth,{w:3.6*s,gap:0});
  for(const e of k.eyes){if(o.sit)pencil([[e[0]-11*s,e[1]-2*s],[e[0],e[1]+6*s],[e[0]+11*s,e[1]-2*s]],{w:4*s,gap:0});else{dot(e[0],e[1],7.5*s,'#2b211c');dot(e[0]+2.5*s,e[1]-3*s,2.6*s,PAPER)}
   dab(e[0]+(e[0]<k.head[0][0]+50*s?-6:6)*s,e[1]+25*s,15*s,9*s,0,'#e88a76',.32)}
  pencil(k.tufts,{w:2.8*s,gap:0})}
 function mum(x,y,s){const m=mumParts(x,y,s);for(const p of [m.hump,m.head,...m.ears])part(p,'#806655',{a:.7,s,closed:false});for(const h of m.horns)part(h,'#a5895f',{s});
  for(const e of m.eyes){dot(e[0],e[1],5.5*s,'#2b211c');dot(e[0]+2*s,e[1]-2*s,2*s,PAPER)}}
 function mud(x,y,s){clump(x+30*s,y+20*s,220*s,20*s,['#9a7450','#7d5a3c','#b58f63'],70,54*s,{a:.28,spin:.1,flat:.3,even:true});for(let i=0;i<6;i++){const lx=x+rnd(-190,180)*s,ly=y+rnd(4,46)*s;pencil([[lx,ly],[lx+rnd(25,75)*s,ly+rnd(-4,4)]],{w:2.6,gap:.3})}}
 /* long grass drawn blade by blade, as in the Kaguya stills */
 function grass(x,y,spread,n,h){const cols=['#5f8a4e','#86a84f','#4c7a5c','#a9b85a'];for(let i=0;i<n;i++){const bx=x+gauss()*spread,by=y+rnd(-8,26),len=rnd(h*.35,h),lean=gauss()*h*.7,col=cols[R()*4|0];
   blade(bx,by,len,lean,rnd(7,15),col,rnd(.45,.8));if(i%3==0)line([[bx,by],[bx+lean*.3,by-len*.62],[bx+lean,by-len]],{w:1.8,color:'#3f4f36',alpha:.7,gap:.2})}}
 function flower(x,y,h,col){const tx=x+gauss()*30,ty=y-h;line([[x,y],[x+(tx-x)*.3,y-h*.6],[tx,ty]],{w:2.4,color:'#557044'});blade((x+tx)/2,y-h*.4,34,gauss()*40,11,'#6b9255',.7);
  for(let i=0;i<5;i++){const a=i*TAU/5+rnd(0,1);dab(tx+Math.cos(a)*9,ty+Math.sin(a)*8,11,8,a,col,.75)}dot(tx,ty,4,'#b9761f')}
 /* a pale wood in the far distance */
 function farTrees(x0,x1,y,h,a){const mid=(x0+x1)/2,half=(x1-x0)/2,cols=['#8fb89a','#a9c493','#7fa9a4','#c0cf9a'];
  clump(mid,y-h*.75,half,h*.3,cols,(half/7)|0,34,{a:a*.6,flat:.7,even:true});
  for(let x=x0+20;x<x1;x+=rnd(28,75)){const th=rnd(h*.35,h*1.25);line([[x,y],[x+gauss()*14,y-th*.55],[x+gauss()*22,y-th]],{w:rnd(2,6),color:'#948a82',alpha:.5,gap:.2});
   clump(x,y-th,30,22,cols,rnd(4,10)|0,rnd(18,34),{a:a*.8,flat:.65})}
  clump(mid,y-6,half,12,['#9fbd8a','#c3cf8e','#7fa18a'],(half/6)|0,34,{a:.2,spin:.1,flat:.4,even:true})}
 /* the big old tree that frames the right-hand side */
 function tree(x,y,s){const trunk=[[x-60*s,y],[x-22*s,y-130*s],[x-18*s,y-380*s],[x-60*s,y-640*s],[x+90*s,y-640*s],[x+70*s,y-380*s],[x+110*s,y-140*s],[x+190*s,y]];
  pale(trunk);wash(trunk,'#9b8577',{a:.6,j:.05,layers:10,soft:.5});clump(x+40*s,y-260*s,24*s,120*s,['#6d5a52','#8a7b6a','#7a8a6a'],26,34*s,{a:.24,ang:1.55,spin:.15,flat:.3});
  pencil(trunk.slice(0,4),{w:4.5});pencil(trunk.slice(4),{w:4.5});for(let i=0;i<34;i++){const bx=x+rnd(-12,90)*s,by=y-rnd(20,560)*s;pencil([[bx,by],[bx+rnd(-6,6),by-rnd(25,80)*s]],{w:2.2,gap:.2})}
  pencil([[x-10*s,y-430*s],[x-120*s,y-520*s],[x-230*s,y-545*s]],{w:6,gap:0});
  for(const [dx,dy,rx] of [[-230,-585,80],[-130,-630,100],[-30,-665,100],[40,-600,90],[90,-665,120],[-310,-525,55],[200,-590,75],[10,-540,50]])clump(x+dx*s,y+dy*s,rx*s,40*s,['#6f9a72','#90ad5e','#4f7d6e','#b5c06a'],38,30*s,{a:.42,flat:.45,spin:1.4})}
 function paddy(y0,y1,x0,x1,cols){for(let y=y0;y<y1;y+=34)clump((x0+x1)/2+rnd(-80,80),y,(x1-x0)*.5,9,cols,28,70,{a:.17,spin:.04,flat:.2,even:true});
  for(let i=0;i<150;i++){const x=rnd(x0,x1),y=rnd(y0,y1+20);line([[x,y],[x+rnd(-4,4),y-rnd(7,18)]],{w:1.8,color:'#6f8a4c',alpha:.6})}}
 return{
  morning(){paper();
   clump(1180,330,70,50,['#f7cf72','#f3ab5a'],16,70,{a:.16,flat:.9});dab(1185,335,62,62,0,'#ee9547',.62);
   clump(760,230,300,35,['#bcd8df','#d3e3da'],18,110,{a:.16,spin:.1,flat:.3});
   farTrees(230,1080,620,120,.28);paddy(660,840,200,1800,['#cbd584','#a9c67c','#e2d585']);
   tree(1660,930,1);mud(540,765,.9);mum(525,775,.82);
   grass(440,825,60,22,80);grass(700,818,50,18,70);
   clump(1180,975,190,22,['#8fae62','#b9c36a'],40,55,{a:.2,spin:.1,flat:.3});
   calf(1170,955,1.4,{f:-1});
   grass(1160,1005,150,80,150);grass(330,1080,150,120,290);grass(1720,1100,120,90,300);grass(760,1110,190,60,160);
   for(const [x,y,h,c] of [[300,1060,200,'#5f93d4'],[430,1085,150,'#5f93d4'],[520,1070,230,'#efb52c'],[1560,1080,170,'#efb52c'],[1650,1060,120,'#d96f78'],[880,1090,110,'#efb52c'],[245,990,130,'#efb52c']])flower(x,y,h,c);
   grain(.3)},
  duck(){paper();
   farTrees(820,1780,560,130,.28);farTrees(220,520,520,90,.2);paddy(590,700,230,1780,['#cbd584','#b4c97c','#e2d585']);
   mud(470,645,.6);mum(458,652,.54);grass(330,680,50,18,60);
   for(let y=790;y<1110;y+=30)clump(640,y,400+(y-790)*.3,8,['#8fc0c6','#6ba3ae','#b7d8d2'],18,85,{a:.22,spin:.04,flat:.17,even:true});
   for(const [x,y,r] of [[320,1000,105],[500,1060,80],[1000,1010,95]]){const p=ell(x,y,r,r*.36);wash(p,'#56806e',{a:.72,j:.1,layers:10});for(let i=0;i<9;i++){const a=i*TAU/9;pencil([[x,y],[x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.32]],{w:2,gap:.2})}}
   for(let i=-3;i<=3;i++){const a=-Math.PI/2+i*.4;dab(330+Math.cos(a)*30,955+Math.sin(a)*30,36,13,a,'#e25f86',.55)}dot(330,945,9,'#f0b429');pencil([[320,1000],[326,975],[330,955]],{w:4,gap:0});
   const d=duckParts(660,925,1.45);
   for(const r of [160,225])pencil([[660-r,925+r*.07],[660,925+r*.2],[660+r,925+r*.07]],{w:2.6,gap:.35});
   pale(d.body);wash(d.body,'#ecd59a',{a:.45,j:.07,layers:8});pencil(d.body,{closed:true});pale(d.head);wash(d.head,'#ecd59a',{a:.3,j:.05,layers:6});pencil(d.head);
   wash(d.wing,'#b98f57',{a:.6,j:.1,layers:8});pencil(d.wing,{gap:.3});part(d.bill,'#e8862c',{a:.85});dot(d.eye[0],d.eye[1],7,'#2b211c');dot(d.eye[0]+2.5,d.eye[1]-2.5,2.5,PAPER);
   clump(1400,955,190,30,['#8fae62','#b9c36a','#c9a96a'],55,58,{a:.2,spin:.1,flat:.32});
   calf(1360,920,1.3,{f:-1});
   grass(1370,965,170,70,120);grass(1110,1075,50,55,260);grass(1750,1070,100,80,330);grass(225,930,40,30,300);
   for(const [x,y,h,c] of [[1700,1060,180,'#efb52c'],[1600,1100,130,'#5f93d4'],[1120,1080,130,'#5f93d4']])flower(x,y,h,c);
   grain(.3)},
  dusk(){paper();
   clump(1000,250,850,150,['#8d86c4','#7f8fcb','#a89ac8'],190,120,{a:.15,spin:.3,flat:.5,even:true});clump(1000,460,880,80,['#e99a86','#f0b477','#d88ba0'],110,115,{a:.17,spin:.12,flat:.38,even:true});
   clump(1000,565,850,30,['#f6c36a','#ef9a66'],50,120,{a:.18,spin:.06,flat:.25,even:true});
   dab(1530,280,52,52,0,PAPER,1,'source-over');dab(1530,280,47,47,0,'#fdefb8',.9,'source-over');
   farTrees(230,1780,655,115,.42);clump(1000,645,780,8,['#5a639a','#6b6aa0','#4f6f86'],90,38,{a:.22,flat:.55,even:true});
   paddy(670,860,200,1800,['#7f9a9a','#8d8fae','#8aa283']);
   clump(1000,940,880,130,['#6f7fa6','#7f9488','#8a7fae'],130,120,{a:.13,spin:.1,flat:.3,even:true});
   mud(570,770,.85);mum(555,780,.76);grass(430,825,50,18,70);
   glow(1230,930,260,'#fff6dccc');calf(1210,975,1.45,{sit:true,f:-1});
   grass(1210,1035,200,75,110);grass(320,1085,140,90,300);grass(1730,1095,120,80,320);
   for(let i=0;i<30;i++){const x=rnd(260,1750),y=rnd(620,980);glow(x,y,26,'#fff0a0cc');dot(x,y,4,'#fffbe0')}
   grain(.35)}}})();
