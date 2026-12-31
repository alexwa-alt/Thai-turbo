/* Style B: temple mural. Aged plaster, flowing rock ridges, white-trunked trees full of small leaves (Wat Phumin);
   gold flame arch, pale edge round figures and dense foliage (Hem Vejakorn). */
const MU=(()=>{const INK='#2b1a14',GOLD='#e2b03a',RED='#a6301f';
 const F=(p,c,lw=2.6)=>fill(p,c,{line:INK,lw});
 function plaster(base,light,dark){add(c=>{c.fillStyle=base;c.fillRect(0,0,W,H)});
  for(let i=0;i<90;i++)glow(rnd(0,W),rnd(0,H),rnd(70,260),(i%2?light:dark)+'55');
  const f=Array.from({length:2600},()=>[rnd(0,W),rnd(0,H),rnd(1,3.6),R()<.5?light:dark]);add(c=>{c.globalAlpha=.55;for(const d of f){c.fillStyle=d[3];c.fillRect(d[0],d[1],d[2],d[2])}c.globalAlpha=1})}
 /* cracks and lost paint, over the finished picture */
 function age(){for(let i=0;i<14;i++){let x=rnd(0,W),y=rnd(0,H);const p=[[x,y]];for(let k=0;k<7;k++){x+=rnd(-35,50);y+=rnd(-10,45);p.push([x,y])}line(p,{w:1.4,color:'#5a3b25',alpha:.35,gap:.25,jit:2})}
  for(let i=0;i<7;i++){const x=R()<.5?rnd(0,220):rnd(1780,2000),y=rnd(0,H);clump(x,y,14,10,['#e8cf9e'],6,11,{a:.3,op:'source-over'})}}
 /* a ridge of rock: a flowing top edge, shaded in bands like the Nan murals */
 function ridge(top,col,shade,bottom=1240){const p=[...spline(top,false,10),[top[top.length-1][0],bottom],[top[0][0],bottom]];F0(p,col);
  for(const [dy,w,a] of [[9,20,.55],[28,18,.3],[48,16,.16],[96,5,.35]])line(top.map((q,i)=>[q[0]+Math.sin(i*2.1)*dy*.25,q[1]+dy]),{w,color:shade,alpha:a,taper:false,jit:.4});
  line(top,{w:4.5,color:INK,alpha:1,taper:false,jit:.4})}
 const F0=(p,col)=>add(c=>{c.fillStyle=col;path(c,p);c.fill()});
 function tree(x,y,h,w,dark=['#1f3326','#2d4a30','#3f5f37']){clump(x,y-h,w*.42,h*.14,[dark[0]],22,w*.3,{a:.92,flat:.75,op:'source-over'});
  const limb=(x0,y0,ang,len,wd,depth)=>{const mx=x0+Math.cos(ang)*len*.55+rnd(-14,14),my=y0+Math.sin(ang)*len*.55,x1=x0+Math.cos(ang)*len,y1=y0+Math.sin(ang)*len;line([[x0,y0],[mx,my],[x1,y1]],{w:wd,color:'#f0e4c8',alpha:1});if(depth){limb(x1,y1,ang-rnd(.35,.8),len*.68,wd*.62,depth-1);limb(mx,my,ang+rnd(.45,.9),len*.62,wd*.55,depth-1)}};
  limb(x,y,-Math.PI/2+rnd(-.12,.12),h*.52,w*.075,3);
  const leaves=Array.from({length:Math.round(w*1.5)},()=>[x+gauss()*w*.62,y-h+gauss()*h*.3,rnd(0,TAU),dark[1+(R()<.5)]]);
  for(let k=0;k<leaves.length;k+=40){const part=leaves.slice(k,k+40);add(c=>{for(const l of part){c.save();c.translate(l[0],l[1]);c.rotate(l[2]);c.fillStyle=l[3];c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(0,-6,11,0);c.quadraticCurveTo(0,6,-10,0);c.fill();c.restore()}})}
  for(let i=0;i<w/5;i++){const fx=x+gauss()*w*.55,fy=y-h+gauss()*h*.27;for(let k=0;k<4;k++)dot(fx+rnd(-9,9),fy+rnd(-9,9),3.6,k?'#d9601f':'#f0a23a')}}
 function flame(x,y,l,ang,col,edge=INK){add(c=>{c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.strokeStyle=edge;c.lineWidth=2;c.beginPath();c.moveTo(0,-l*.3);c.bezierCurveTo(l*.5,-l*.55,l*.6,-l*.02,l*1.15,-l*.2);c.bezierCurveTo(l*.85,l*.1,l*.75,l*.45,l*.25,l*.3);c.bezierCurveTo(l*.1,l*.25,0,l*.3,0,l*.3);c.closePath();c.fill();c.stroke();c.restore()})}
 /* the gold arch that marks the figure who matters, after Vejakorn */
 function arch(x,y,r){for(let i=0;i<22;i++){const a=Math.PI*.82+i/21*Math.PI*1.36;flame(x+Math.cos(a)*(r+22),y+Math.sin(a)*(r+22),r*.3,a+(i<11?-.5:.5),i%2?GOLD:'#c4432a')}
  F(ell(x,y,r+30,r+30,28),RED,3);F(ell(x,y,r+17,r+17,28),GOLD,2.4);F(ell(x,y,r,r,28),'#f4d45a',2.4);
  for(let i=0;i<34;i++){const a=i/34*TAU;dot(x+Math.cos(a)*(r+23),y+Math.sin(a)*(r+23),4,'#fff0b8')}
  flame(x,y-r-28,r*.42,-Math.PI/2,GOLD)}
 /* big leaves and flowers crowding the near edge */
 function leaf(x,y,l,ang,col,split){const c0=Math.cos(ang),s0=Math.sin(ang),P=(u,v)=>[x+u*c0-v*s0,y+u*s0+v*c0],up=[],dn=[];
  for(let i=0;i<=12;i++){const t=i/12,wd=Math.sin(Math.PI*Math.pow(t,.75))*l*.27*(split&&i%3==2?.35:1);up.push(P(t*l,-wd));dn.unshift(P(t*l,wd))}
  F([...up,...dn],col,2.4);line([P(0,0),P(l*.5,-l*.03),P(l*.93,0)],{w:4,color:'#e8d58a',alpha:.9});
  for(let i=1;i<6;i++){const u=l*i/7;for(const s of [-1,1])line([P(u,0),P(u+l*.08,s*l*.09),P(u+l*.13,s*l*.16)],{w:2,color:'#d6cd7e',alpha:.75})}}
 function jungle(x,y,s){const g=['#39603a','#557d3c','#2e5141','#7d9a3f'];for(let i=0;i<13;i++)leaf(x+rnd(-90,90)*s,y+rnd(0,60)*s,rnd(130,250)*s,-Math.PI/2+gauss()*1.5,g[i%4],i%3==0);
  for(let i=0;i<6;i++){const fx=x+gauss()*110*s,fy=y-rnd(20,130)*s,col=i%2?'#cf3a2c':'#f0b31f';for(let k=0;k<5;k++)leafShape(fx,fy,23*s,11*s,k*TAU/5+i,col,INK);dot(fx,fy,6*s,i%2?'#f6d774':'#a8381d')}}
 function temple(x,y,s){const T=p=>at(p,x,y,s);F(T([[-90,0],[-90,-60],[90,-60],[90,0]]),'#f3e6c6');for(let i=-2;i<=2;i++)F(T([[i*34-9,0],[i*34-9,-42],[i*34,-52],[i*34+9,-42],[i*34+9,0]]),RED,2);
  for(const [w,h,b] of [[118,52,-56],[86,48,-92],[54,48,-128]]){F(T([[-w,b],[0,b-h],[w,b]]),RED);F(T([[-w*.72,b-5],[0,b-h+9],[w*.72,b-5]]),GOLD,2);for(const f of [-1,1])flame(x+f*w*s,y+b*s,24*s,f>0?-.7:-2.45,GOLD)}
  line(T([[0,-176],[0,-228]]),{w:6*s,color:GOLD,alpha:1})}
 function water(top){const p=[...spline(top,false,10),[top[top.length-1][0],1240],[top[0][0],1240]];F0(p,'#3a6f93');const ys=Math.min(...top.map(q=>q[1]));
  for(let y=ys;y<1200;y+=13){const seg=Array.from({length:14},()=>[rnd(-60,1300),y+rnd(-3,3),rnd(50,170),R()<.3?'#e9efe4':'#1f4566']);add(c=>{c.save();path(c,p);c.clip();c.lineWidth=2.2;for(const g of seg){c.strokeStyle=g[3];c.beginPath();c.moveTo(g[0],g[1]);c.quadraticCurveTo(g[0]+g[2]/2,g[1]+3,g[0]+g[2],g[1]);c.stroke()}c.restore()})}
  line(top,{w:5,color:INK,alpha:1,taper:false})}
 const rimmed=parts=>{for(const p of parts){const q=spline(p,true);add(c=>{c.lineJoin='round';c.strokeStyle='#fbefd2';c.lineWidth=17;path(c,q);c.stroke()})}};
 const hatch=(p,n,col)=>{const q=spline(p,true),xs=q.map(v=>v[0]),ys=q.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y1=Math.max(...ys),h=y1-Math.min(...ys);const l=Array.from({length:n},()=>[rnd(x0,x1),y1-rnd(0,h*.45),rnd(12,30)]);add(c=>{c.save();path(c,q);c.clip();c.strokeStyle=col;c.lineWidth=2;for(const s of l){c.beginPath();c.moveTo(s[0],s[1]);c.quadraticCurveTo(s[0]+s[2]*.2,s[1]+s[2]*.6,s[0]-s[2]*.2,s[1]+s[2]);c.stroke()}c.restore()})};
 function calf(x,y,s,o){const k=calfParts(x,y,s,o),g='#b8a9b4',d='#8d7a8a';
  rimmed([k.tuft,...k.far,k.neck,k.body,...k.near,...k.ears,...k.horns,k.head,k.muzzle]);
  line(k.tail,{w:8*s,color:INK,alpha:1});F(k.tuft,'#3b2430');k.far.forEach(p=>F(p,d));F(k.neck,g);F(k.body,g);hatch(k.body,90,'#5d4a62');
  k.near.forEach(p=>{F(p,g);hatch(p,16,'#5d4a62')});
  if(!o.sit)k.near.concat(k.far).forEach(p=>{const ys=p.map(q=>q[1]),low=Math.max(...ys),xs=p.filter(q=>q[1]>low-12*s).map(q=>q[0]);F([[Math.min(...xs),low-15*s],[Math.max(...xs),low-15*s],[Math.max(...xs),low],[Math.min(...xs),low]],'#3b2430',2);line([[Math.min(...xs),low-23*s],[Math.max(...xs),low-23*s]],{w:6*s,color:GOLD,alpha:1,taper:false})});
  k.ears.forEach(e=>F(e,g));k.earIn.forEach(e=>F(e,'#d9817c',2));k.horns.forEach(h=>F(h,GOLD));
  F(k.head,g);F(k.muzzle,'#f2dccb');k.nostrils.forEach(n=>dot(n[0],n[1],4.5*s,INK));line(k.mouth,{w:3.2*s,color:INK,alpha:1});
  for(const e of k.eyes){if(o.sit)line([[e[0]-13*s,e[1]-4*s],[e[0],e[1]+6*s],[e[0]+13*s,e[1]-4*s]],{w:4*s,color:INK,alpha:1});else{F(ell(e[0],e[1],14*s,10*s),'#fffaf0',2.2);dot(e[0],e[1]+1*s,7*s,INK);dot(e[0]+2.5*s,e[1]-2*s,2.2*s,'#fff')}}
  line(k.tufts,{w:2.8*s,color:INK,alpha:1});
  const c=k.chevron;line(c,{w:14*s,color:RED,alpha:1,taper:false});line(c,{w:5*s,color:GOLD,alpha:1,taper:false});for(const p of spline(c,false,18*s))dot(p[0],p[1]+13*s,4.5*s,GOLD)}
 function mum(x,y,s){const m=mumParts(x,y,s);rimmed([m.hump,m.head,...m.horns]);F(m.hump,'#8b6350');F(m.head,'#8b6350');hatch(m.hump,30,'#4f3227');m.ears.forEach(e=>F(e,'#8b6350'));m.horns.forEach(h=>F(h,'#f0dca6'));
  m.eyes.forEach(e=>{F(ell(e[0],e[1],10*s,8*s),'#fffaf0',2);dot(e[0],e[1],5*s,INK)})}
 function mud(x,y,s){F(ell(x+30*s,y+16*s,250*s,50*s),'#6b4430',4);for(let i=0;i<9;i++){const lx=x+rnd(-190,190)*s,ly=y+rnd(10,52)*s;line([[lx,ly],[lx+26*s,ly+8*s],[lx+54*s,ly]],{w:2.6,color:'#c79b72',alpha:1})}}
 function sinthao(y){const up=[];for(let x=-20,i=0;x<=W+40;x+=44,i++)up.push([x,y+(i%2?30:0)]);F0([...up,[W+40,1240],[-20,1240]],'#4a1c15');for(const [dy,col,w] of [[0,GOLD,7],[11,'#f3e2bb',4],[20,RED,9]])line2(up,dy,col,w)}
 const line2=(p,dy,col,w)=>add(c=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]+dy):c.moveTo(q[0],q[1]+dy));c.stroke()});
 const tufts=(n,x0,x1,y0,y1,col)=>{for(let i=0;i<n;i++){const x=rnd(x0,x1),y=rnd(y0,y1);for(let k=-3;k<=3;k++)leafShape(x,y,rnd(16,28),3,-Math.PI/2+k*.3,col);if(i%4==0){for(let j=0;j<5;j++)dot(x+Math.cos(j*1.257)*7,y-24+Math.sin(j*1.257)*7,4.5,'#f7ecd6');dot(x,y-24,3.5,'#e0982a')}}};
 return{
  morning(){plaster('#d9a564','#f0d29a','#b5763c');
   tree(880,620,330,230);tree(1080,640,250,180);tree(1700,640,380,270);tree(300,560,230,180);
   ridge([[-40,640],[180,520],[330,600],[470,500],[640,620],[880,560],[1150,660],[1400,540],[1620,600],[1800,520],[2040,600]],'#c98d52','#5b3b4e');
   temple(1500,612,.75);
   ridge([[-40,720],[300,690],[600,745],[950,690],[1300,740],[1650,690],[2040,730]],'#d8ae6a','#8a4a30');
   mud(520,780,.9);mum(505,790,.82);
   ridge([[-40,935],[260,880],[520,950],[860,905],[1150,975],[1500,920],[1760,960],[2040,900]],'#9c6f4a','#3d2a3c');
   tufts(40,240,1760,850,900,'#4f6a34');
   arch(1045,672,150);calf(1200,975,1.5,{f:-1});
   jungle(270,1100,1.2);jungle(1740,1080,1.25);tufts(36,520,1500,1020,1080,'#31502e');
   sinthao(1110);age();grain(.6)},
  duck(){plaster('#d9a564','#f0d29a','#b5763c');
   tree(1680,640,400,280);tree(960,560,260,190);tree(1180,590,200,150);
   ridge([[-40,560],[220,470],[420,560],[640,480],[900,590],[1180,520],[1420,600],[1680,540],[2040,600]],'#c98d52','#5b3b4e');
   temple(890,625,.55);
   ridge([[-40,650],[330,610],[700,690],[1050,650],[1400,700],[2040,660]],'#d8ae6a','#8a4a30');
   mud(520,680,.62);mum(505,687,.55);
   water([[-40,800],[300,735],[700,765],[1000,810],[1130,890],[1090,1000],[1180,1140]]);
   ridge([[960,1250],[1110,985],[1250,890],[1500,935],[1760,880],[2040,920]],'#9c6f4a','#3d2a3c');
   for(const [x,y,s] of [[320,960,1.3],[480,1060,1],[950,1010,1.1]]){F(ell(x,y+8,66*s,21*s),'#4d7a48',2.4);for(let i=0;i<8;i++)line([[x,y+8],[x+Math.cos(i*.785)*56*s,y+8+Math.sin(i*.785)*17*s]],{w:2,color:'#c9cf8c',alpha:.9});for(let i=-2;i<=2;i++)leafShape(x,y+4,46*s,13*s,-Math.PI/2+i*.45,i%2?'#f4c9bd':'#d9606f',INK)}
   const d=duckParts(660,935,1.45);arch(d.head[2][0]+8,d.head[2][1]+40,82);
   rimmed([d.body,d.head,d.bill]);F(d.body,'#f7eeda');F(d.head,'#f7eeda');hatch(d.body,40,'#b89a70');F(d.wing,RED);for(let i=0;i<4;i++)flame(d.wing[0][0]+22+i*28,d.wing[0][1]+14,26,.15,GOLD);F(d.bill,'#e58a2a');dot(d.eye[0],d.eye[1],8,INK);dot(d.eye[0]+3,d.eye[1]-3,3,'#fff');
   for(const r of [160,215])line([[660-r,935+r*.07],[660,935+r*.21],[660+r,935+r*.07]],{w:3,color:'#e9efe4',alpha:1});
   tufts(20,1200,1760,930,1080,'#31502e');
   calf(1420,960,1.4,{f:-1});
   jungle(1780,1090,1.15);jungle(210,1150,.9);
   sinthao(1110);age();grain(.6)},
  dusk(){plaster('#22314a','#4a6078','#131a2e');
   for(const [x,y,n] of [[650,330,26],[1180,260,30],[1420,420,22],[900,430,20]])clump(x,y,110,34,['#8fa0ae','#aab6bc','#6f8298'],n,62,{a:.34,op:'source-over',flat:.55});
   for(let i=0;i<60;i++){const x=rnd(0,W),y=rnd(30,420);for(let k=0;k<4;k++)leafShape(x,y,rnd(7,13),2.5,k*TAU/4,GOLD)}
   dab(1560,270,66,66,0,'#f6ecc4',1,'source-over');F(ell(1560,270,60,60,24),'#f6ecc4',3);
   const night=['#0f1d1c','#1c3530','#2f4b3c'];tree(880,620,320,230,night);tree(1720,650,390,270,night);tree(300,560,230,180,night);
   ridge([[-40,640],[180,520],[330,600],[470,500],[640,620],[880,560],[1150,660],[1400,540],[1620,600],[1800,520],[2040,600]],'#4a4262','#171226');
   temple(1500,612,.75);glow(1500,520,150,'#ffd27055');
   ridge([[-40,720],[300,690],[600,745],[950,690],[1300,740],[1650,690],[2040,730]],'#3d5450','#12211f');
   mud(560,790,.85);mum(545,800,.74);
   ridge([[-40,940],[260,890],[520,955],[860,915],[1150,985],[1500,930],[1760,965],[2040,905]],'#4a3540','#170f1a');
   arch(1090,815,140);calf(1230,1000,1.55,{sit:true,f:-1});
   jungle(270,1110,1.15);jungle(1750,1095,1.2);
   for(let i=0;i<26;i++){const x=rnd(260,1750),y=rnd(620,940);glow(x,y,22,'#ffd97088');dot(x,y,4,'#ffe9a0')}
   sinthao(1110);age();grain(.6)}}})();
