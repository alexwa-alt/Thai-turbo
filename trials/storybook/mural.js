/* Style B: temple mural. Flat colour, firm fine outline, land seen from above, gold leaf, sinthao zigzag. After Thai mural painting and Hem Vejakorn. */
const MU=(()=>{const INK='#2a1712',GOLD=['#c9962e','#dcae45','#b98421','#eccb6c'];
 const F=(p,c,lw=3)=>fill(p,c,{line:INK,lw});
 function gold(p,box){const q=spline(p,true);const tiles=[];const [x0,y0,x1,y1]=box,t=26;for(let y=y0;y<y1;y+=t)for(let x=x0;x<x1;x+=t)tiles.push([x+rnd(-4,4),y+rnd(-4,4),t+rnd(2,8),GOLD[R()*4|0]]);
  add(c=>{c.save();path(c,q);c.fillStyle=GOLD[0];c.fill();c.clip();for(const s of tiles){c.fillStyle=s[3];c.globalAlpha=.85;c.fillRect(s[0],s[1],s[2],s[2])}c.globalAlpha=1;c.restore();path(c,q);c.strokeStyle='#6e4310';c.lineWidth=3;c.stroke()})}
 function sinthao(y,h,dark){const up=[];for(let x=-20,i=0;x<=W+40;x+=58,i++)up.push([x,y+(i%2?h:0)]);
  fill([...up,...up.slice().reverse().map(q=>[q[0],q[1]+34])],dark,{smooth:false});
  add(c=>{c.lineJoin='miter';for(const [dy,col,lw] of [[0,GOLD[1],10],[14,'#9c2f22',9],[25,'#f1e2bf',4],[34,GOLD[0],6]]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();up.forEach((q,i)=>i?c.lineTo(q[0],q[1]+dy):c.moveTo(q[0],q[1]+dy));c.stroke()}})}
 /* trees as domes of single leaves, the mural painter's way */
 function tree(x,y,r,h,cols){line([[x,y],[x-14,y-h*.4],[x+6,y-h*.75],[x,y-h]],{w:r*.2,color:'#5a3420',alpha:1,taper:false});
  for(const [dx,dy,rr] of [[-r*.8,-h+r*.35,r*.7],[r*.8,-h+r*.3,r*.72],[0,-h-r*.3,r]]){const cx=x+dx,cy=y+dy;fill(ell(cx,cy,rr,rr*.72),cols[0]);
   for(let ring=3;ring>=1;ring--){const n=ring*9;for(let i=0;i<n;i++){const a=i/n*TAU+ring*.3,px=cx+Math.cos(a)*rr*ring/3.4,py=cy+Math.sin(a)*rr*.72*ring/3.4;leafShape(px,py,rr*.34,rr*.1,a,cols[1+(i+ring)%2],INK)}}
   dot(cx,cy,rr*.09,'#e9c45f')}}
 /* stacked rocks used to frame a scene */
 function rock(x,y,s,cols){const shapes=[[[-130,0],[-110,-90],[-66,-130],[-40,-90],[-10,-190],[36,-168],[52,-96],[92,-120],[126,-40],[132,0]],[[-80,0],[-60,-64],[-24,-46],[8,-110],[40,-60],[76,-66],[96,0]],[[-46,0],[-22,-44],[10,-30],[36,-58],[60,0]]];
  shapes.forEach((p,i)=>{F(at(p,x+i*8,y,s),cols[i],3);for(let k=0;k<5;k++){const bx=x+rnd(-60,60)*s,by=y-rnd(12,70)*s;line([[bx,by],[bx+12*s,by-22*s],[bx+32*s,by-20*s]],{w:4,color:'#4b3552',alpha:.55})}})}
 function water(p,base,arc){F(p,base,4);const q=spline(p,true);const xs=q.map(v=>v[0]),ys=q.map(v=>v[1]);const rows=[];for(let y=Math.min(...ys)+20,j=0;y<Math.max(...ys);y+=24,j++)rows.push([y,j]);
  for(const [y,j] of rows)add(c=>{c.save();path(c,q);c.clip();c.strokeStyle=arc;c.lineWidth=2.4;for(let x=Math.min(...xs)+(j%2)*24;x<Math.max(...xs);x+=48)for(const r of [22,14,7]){c.beginPath();c.arc(x,y+14,r,Math.PI*1.08,Math.PI*1.92);c.stroke()}c.restore()})}
 function tuft(x,y,s,col){for(let i=-4;i<=4;i++)leafShape(x,y,rnd(34,56)*s,5*s,-Math.PI/2+i*.22,col,INK)}
 function lotus(x,y,s){F(ell(x,y+8*s,42*s,15*s),'#3f7254',2);for(let i=-2;i<=2;i++)leafShape(x,y+4*s,34*s,9*s,-Math.PI/2+i*.45,i%2?'#f0c3b8':'#d9707a',INK)}
 function scatter(n,x0,x1,y0,y1,cols){for(let i=0;i<n;i++){const x=rnd(x0,x1),y=rnd(y0,y1);if(i%3)tuft(x,y,.45,cols[0]);else for(let k=0;k<5;k++)dot(x+Math.cos(k*1.257)*8,y+Math.sin(k*1.257)*8,5,cols[1]);if(!(i%3))dot(x,y,4,'#f3d36b')}}
 function calf(x,y,s,o){const k=calfParts(x,y,s,o),g='#b9aeb6',d='#8f8290';
  line(k.tail,{w:7*s,color:INK,alpha:1});F(k.tuft,'#3d2a33');
  k.far.forEach(p=>F(p,d));F(k.neck,g);F(k.body,g);
  line(k.body.slice(Math.floor(k.body.length*.45),Math.floor(k.body.length*.82)),{w:13*s,color:d,alpha:.7});
  k.near.forEach(p=>F(p,g));
  if(!o.sit)k.near.concat(k.far).forEach(p=>{const ys=p.map(q=>q[1]),low=Math.max(...ys),pts=p.filter(q=>q[1]>low-12*s),xs=pts.map(q=>q[0]);F([[Math.min(...xs),low-14*s],[Math.max(...xs),low-14*s],[Math.max(...xs),low],[Math.min(...xs),low]],'#3d2a33',2)});
  k.ears.forEach(e=>F(e,g));k.earIn.forEach(e=>F(e,'#d98a86',2));k.horns.forEach((h,i)=>gold(h,[Math.min(...h.map(q=>q[0])),Math.min(...h.map(q=>q[1])),Math.max(...h.map(q=>q[0])),Math.max(...h.map(q=>q[1]))]));
  F(k.head,g);F(k.muzzle,'#f0dccd');k.nostrils.forEach(n=>dot(n[0],n[1],5*s,INK));line(k.mouth,{w:3.5*s,color:INK,alpha:1});
  for(const e of k.eyes){if(o.sit){line([[e[0]-13*s,e[1]-4*s],[e[0],e[1]+6*s],[e[0]+13*s,e[1]-4*s]],{w:4.5*s,color:INK,alpha:1})}else{F(ell(e[0],e[1],13*s,10*s),'#fffaf0',2.5);dot(e[0],e[1]+1*s,7.5*s,INK);dot(e[0]+2.5*s,e[1]-2*s,2.4*s,'#fff')}}
  line(k.tufts,{w:3*s,color:INK,alpha:1});
  const c=k.chevron;line(c,{w:9*s,color:GOLD[1],alpha:1,taper:false});line(c.map(q=>[q[0],q[1]+9*s]),{w:4*s,color:'#9c2f22',alpha:1,taper:false})}
 function mum(x,y,s){const m=mumParts(x,y,s);F(m.hump,'#8d6b55');F(m.head,'#8d6b55');m.ears.forEach(e=>F(e,'#8d6b55'));m.horns.forEach(h=>F(h,'#e8d4a4'));
  m.eyes.forEach(e=>{F(ell(e[0],e[1],10*s,8*s),'#fffaf0',2);dot(e[0],e[1],5*s,INK)})}
 function mud(x,y,s){F(ell(x+30*s,y+14*s,250*s,48*s),'#7a4a2c',4);for(const [dx,dy,rx] of [[-120,20,70],[120,30,90],[20,40,60]])line([[x+(dx-rx/2)*s,y+dy*s],[x+dx*s,y+(dy+10)*s],[x+(dx+rx/2)*s,y+dy*s]],{w:3,color:'#c89a6c',alpha:1})}
 function disc(x,y,r){for(let i=0;i<24;i++){const a=i/24*TAU;leafShape(x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6),r*.5,r*.11,a,i%2?'#e9c45f':'#b4452c')}gold(ell(x,y,r,r,24),[x-r,y-r,x+r,y+r])}
 function cloud(x,y,s,col){const p=[[-120,0],[-108,-34],[-70,-30],[-52,-66],[-6,-58],[18,-82],[60,-58],[58,-34],[108,-38],[128,0]];F(at(p,x,y,s),col,3);for(const [dx,dy] of [[-52,-22],[14,-36],[70,-16]]){const q=[];for(let a=0;a<11;a+=.6){const r=(24-a*2)*s;q.push([x+dx*s+Math.cos(a)*r,y+dy*s+Math.sin(a)*r])}line(q,{w:3,color:'#9c2f22',alpha:.8})}}
 return{
  morning(){gradient([[0,'#e9c98f'],[.45,'#f0dcae']]);
   disc(1530,300,82);cloud(1240,330,.9,'#f7ecd2');cloud(1760,420,.8,'#f7ecd2');cloud(880,270,.7,'#f7ecd2');
   sinthao(470,52,'#3f4a63');
   F([[-40,580],[500,540],[1000,600],[1500,545],[2040,590],[2040,1240],[-40,1240]],'#c8733f',4);
   F([[-40,700],[380,660],[900,720],[1500,680],[2040,720],[2040,1240],[-40,1240]],'#8f9a54',4);
   rock(300,700,1.25,['#8aa3a0','#c7a6b0','#e3c9a0']);rock(1760,660,1,['#c7a6b0','#8aa3a0','#e3c9a0']);
   tree(880,720,88,150,['#2f4a37','#4f7a4a','#7a9a4e']);tree(1660,790,112,230,['#2f4a37','#4f7a4a','#8aa256']);
   mud(520,780,.9);mum(505,790,.82);
   F([[-40,960],[500,915],[1100,975],[1600,930],[2040,965],[2040,1240],[-40,1240]],'#a9763f',4);
   scatter(70,230,1780,850,1150,['#4f6b38','#f3e6cf']);
   calf(1250,975,1.55,{f:-1});
   for(const x of [1030,1100,1430,1490])tuft(x,1000,1.6,'#5f7f3f');for(let x=240;x<520;x+=60)tuft(x,1050,1.5,'#3f6038');
   sinthao(1120,40,'#5a2218');grain(.55);},
  duck(){gradient([[0,'#e9c98f'],[.4,'#f0dcae']]);
   cloud(1500,330,1,'#f7ecd2');cloud(1010,270,.7,'#f7ecd2');disc(1680,260,54);
   sinthao(415,48,'#3f4a63');
   F([[-40,520],[520,490],[1100,545],[2040,500],[2040,1240],[-40,1240]],'#8f9a54',4);
   tree(1700,720,110,230,['#2f4a37','#4f7a4a','#8aa256']);tree(930,620,66,110,['#2f4a37','#4f7a4a','#7a9a4e']);
   rock(290,660,.8,['#c7a6b0','#8aa3a0','#e3c9a0']);
   mud(520,665,.62);mum(505,672,.55);
   F([[900,740],[1350,700],[2040,760],[2040,1240],[960,1240],[1110,950]],'#c8733f',4);
   water([[-40,760],[420,710],[880,740],[1110,850],[1040,1000],[900,1240],[-40,1240]],'#2f5560','#9fc3bd');
   for(const [x,y,s] of [[330,940,1.3],[470,1030,1],[930,990,1.1],[260,830,.8]])lotus(x,y,s);
   const d=duckParts(650,920,1.45);
   F(d.body,'#f4ead4');F(d.head,'#f4ead4');F(d.wing,'#b4452c');for(let i=0;i<3;i++)line([[d.wing[0][0]+20+i*22,d.wing[0][1]+4],[d.wing[0][0]+52+i*22,d.wing[0][1]+14]],{w:5,color:GOLD[1],alpha:1});
   F(d.bill,'#e2902f');dot(d.eye[0],d.eye[1],8,INK);dot(d.eye[0]+3,d.eye[1]-3,3,'#fff');
   for(const r of [140,190])line([[650-r,920+r*.08],[650,920+r*.22],[650+r,920+r*.08]],{w:3,color:'#cfe2d8',alpha:1});
   scatter(36,1150,1780,790,1130,['#4f6b38','#f3e6cf']);
   calf(1400,945,1.45,{f:-1});
   for(const x of [1150,1240,1590,1660])tuft(x,985,1.5,'#4f6b38');
   sinthao(1120,40,'#5a2218');grain(.55);},
  dusk(){gradient([[0,'#161a3a'],[.45,'#35315a'],[.55,'#8a4a52']]);
   for(let i=0;i<70;i++){const x=rnd(0,W),y=rnd(20,420);if(i%5){dot(x,y,3,'#e9c45f')}else{for(let k=0;k<4;k++)leafShape(x,y,13,3,k*TAU/4,'#e9c45f')}}
   disc(1560,280,62);cloud(1310,330,.9,'#8f86a8');cloud(760,300,.7,'#8f86a8');
   sinthao(470,52,'#1c1a30');
   F([[-40,580],[500,540],[1000,600],[1500,545],[2040,590],[2040,1240],[-40,1240]],'#7d3b33',4);
   F([[-40,700],[380,660],[900,720],[1500,680],[2040,720],[2040,1240],[-40,1240]],'#2f4742',4);
   rock(300,700,1.2,['#4d5878','#7a5a78','#a08480']);rock(1770,690,1,['#7a5a78','#4d5878','#a08480']);
   tree(880,720,88,150,['#142a26','#2b4f43','#43674a']);tree(1690,830,112,240,['#142a26','#2b4f43','#43674a']);
   mud(560,790,.85);mum(545,800,.74);
   scatter(48,230,1780,850,1150,['#557a4a','#c9bfa6']);
   F(ell(1260,1000,330,48),'#1d312f',3);
   calf(1250,995,1.6,{sit:true,f:-1});
   for(const x of [950,1020,1530,1590])tuft(x,1030,1.5,'#46663f');
   for(let i=0;i<24;i++){const x=rnd(260,1750),y=rnd(640,960);glow(x,y,22,'#ffd97088');dot(x,y,4,'#ffe9a0')}
   sinthao(1120,40,'#5a2218');grain(.6);}}})();
