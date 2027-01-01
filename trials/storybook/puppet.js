/* Style C: shadow puppet. Black cut leather, punched holes, jointed legs on rods, lamp-lit cloth. After nang yai and Lotte Reiniger. */
const PU=(()=>{const K='#140b0a';
 let LIT='#ffd98a';
 const B=(p,c=K,o={})=>fill(p,c,o);
 /* rows of punched holes following the inside of a shape */
 function punch(p,inset,r,every,col=LIT){const q=spline(p,true,4),cx=q.reduce((a,v)=>a+v[0],0)/q.length,cy=q.reduce((a,v)=>a+v[1],0)/q.length,pts=[];let acc=0;
  for(let i=1;i<q.length;i++){acc+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);if(acc>=every){acc=0;const dx=cx-q[i][0],dy=cy-q[i][1],d=Math.hypot(dx,dy)||1,m=Math.min(inset,d*.5);pts.push([q[i][0]+dx/d*m,q[i][1]+dy/d*m])}}
  add(c=>{c.fillStyle=col;for(const v of pts){c.beginPath();c.arc(v[0],v[1],r,0,TAU);c.fill()}})}
 /* flame curl, a small kranok-like cut-out */
 function curl(x,y,s,f=1,col=LIT){for(let j=0;j<3;j++){const q=[];for(let a=0;a<4.6;a+=.35){const r=(30-a*5.4)*s*(1-j*.18);q.push([x+f*(j*20*s+Math.cos(a+2.6)*r),y-j*9*s+Math.sin(a+2.6)*r])}line(q,{w:6*s*(1-j*.2),color:col,alpha:1,jit:0})}}
 const rivet=(x,y,s)=>{dot(x,y,9*s,LIT);dot(x,y,4*s,K)};
 const rod=(x,y0)=>line([[x,y0],[x+14,1210]],{w:7,color:K,alpha:.9,taper:false,jit:0});
 function calf(x,y,s,o){const k=calfParts(x,y,s,o);
  if(!o.sit){rod(x-60*s*k.f,y-90*s);rod(x+60*s*k.f,y-110*s)}
  line(k.tail,{w:8*s,color:K,alpha:1,jit:0});B(k.tuft);k.far.forEach(p=>B(p,'#3a1d16'));B(k.neck);B(k.body);
  punch(k.body,14*s,3.6*s,19*s);curl(x-82*s*k.f,y-(o.sit?76:128)*s,s*1.05,k.f);curl(x-10*s*k.f,y-(o.sit?66:112)*s,s*.8,k.f);
  k.near.forEach(p=>{B(p);punch(p,9*s,2.6*s,16*s)});if(!o.sit){rivet(x-98*s*k.f,y-104*s,s);rivet(x+20*s*k.f,y-104*s,s)}
  k.ears.forEach(e=>{B(e);punch(e,11*s,2.8*s,14*s)});k.horns.forEach(h=>{B(h);punch(h,7*s,2.2*s,13*s)});B(k.head);punch(k.head,11*s,3*s,16*s);
  B(k.muzzle);punch(k.muzzle,8*s,2.6*s,12*s);k.nostrils.forEach(n=>dot(n[0],n[1],5*s,LIT));line(k.mouth,{w:4*s,color:LIT,alpha:1,jit:0});
  for(const e of k.eyes){if(o.sit)line([[e[0]-14*s,e[1]-4*s],[e[0],e[1]+7*s],[e[0]+14*s,e[1]-4*s]],{w:6*s,color:LIT,alpha:1,jit:0});else{leafShape(e[0]-17*s,e[1],34*s,14*s,0,LIT);dot(e[0],e[1],6.5*s,K)}}
  line(k.tufts,{w:4*s,color:K,alpha:1,jit:0});line(k.chevron,{w:8*s,color:LIT,alpha:1,taper:false,jit:0})}
 function mum(x,y,s,c){const m=mumParts(x,y,s);[m.hump,m.head,...m.ears,...m.horns].forEach(p=>B(p,c));punch(m.head,10*s,3*s,15*s);punch(m.hump,10*s,3*s,18*s);m.eyes.forEach(e=>{leafShape(e[0]-11*s,e[1],22*s,8*s,0,LIT);dot(e[0],e[1],4*s,c)})}
 function mud(x,y,s,c){B(ell(x+30*s,y+16*s,260*s,40*s),c);for(let i=0;i<3;i++)line([[x+(-150+i*110)*s,y+22*s],[x+(-110+i*110)*s,y+32*s],[x+(-70+i*110)*s,y+22*s]],{w:4,color:LIT,alpha:.8,jit:0})}
 function grass(x,y,spread,n,h,col=K){for(let i=0;i<n;i++)blade(x+gauss()*spread,y+rnd(0,30),rnd(h*.4,h),gauss()*h*.55,rnd(9,17),col,1)}
 function palm(x,y,h,s,c){line([[x,y],[x+10*s,y-h*.5],[x+34*s,y-h]],{w:17*s,color:c,alpha:1});const tx=x+34*s,ty=y-h;
  for(let i=0;i<8;i++){const a=-Math.PI-0.25+i/7*(Math.PI+.5),l=rnd(100,150)*s,mid=[tx+Math.cos(a)*l*.55,ty+Math.sin(a)*l*.6-20*s],end=[tx+Math.cos(a)*l,ty+Math.sin(a)*l*.45+36*s];
   line([[tx,ty],mid,end],{w:7*s,color:c,alpha:1,jit:0});for(const q of spline([[tx,ty],mid,end],false,13*s).slice(1)){leafShape(q[0],q[1],38*s,4*s,a+1.05,c);leafShape(q[0],q[1],38*s,4*s,a-1.05,c)}}}
 /* scalloped cloth border, like the edge of a performance screen */
 function border(){const p=[[-20,-20]];for(let x=0;x<=W;x+=100){p.push([x,70],[x+50,108])}p.push([W+20,70],[W+20,-20]);B(p,K,{smooth:false});for(let x=50;x<W;x+=100){dot(x,62,13,LIT);for(const [dx,dy] of [[-22,40],[22,40],[0,26]])dot(x+dx,dy,6,LIT)}}
 /* a twisting trunk with lacy leaves, used in the distance and as a frame */
 function trunk(x,y,h,w,col,lean=0){const l=[[x-w,y],[x-w*.45+lean*.3,y-h*.4],[x-w*.75+lean*.7,y-h*.72],[x-w*.3+lean,y-h]],r=[[x+w*.3+lean,y-h],[x-w*.1+lean*.7,y-h*.7],[x+w*.5+lean*.3,y-h*.4],[x+w*1.3,y]];
  B([...spline(l,false,12),...spline(r,false,12)],col,{smooth:false});
  for(const [t,side] of [[.5,-1],[.68,1],[.86,-1]]){const bx=x+lean*t,by=y-h*t;line([[bx,by],[bx+side*w*1.3,by-h*.1],[bx+side*w*2.6,by-h*.08]],{w:w*.3,color:col,alpha:1,jit:0})}}
 function canopy(cx,cy,rx,ry,n,col,size=46){const l=Array.from({length:n},()=>[cx+gauss()*rx,cy+gauss()*ry,rnd(0,TAU),rnd(.6,1.3)*size]);for(const v of l)leafShape(v[0],v[1],v[3],v[3]*.34,v[2],col)}
 function mist(y,h,col){add(c=>{const g=c.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,col+'00');g.addColorStop(.6,col+'88');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(0,y-h,W,h*2)})}
 function banana(x,y,l,ang,col){const c0=Math.cos(ang),s0=Math.sin(ang),P=(u,v)=>[x+u*c0-v*s0,y+u*s0+v*c0],up=[],dn=[];
  for(let i=0;i<=14;i++){const t=i/14,wd=Math.sin(Math.PI*Math.pow(t,.8))*l*.2*(i%4==3?.45:1);up.push(P(t*l,-wd+t*t*l*.18));dn.unshift(P(t*l,wd+t*t*l*.18))}
  B([...up,...dn],col,{smooth:false});line([P(0,0),P(l*.5,l*.045),P(l,l*.18)],{w:4,color:LIT,alpha:.55,jit:0})}
 /* the near frame: dark trunks, leaves and curls round a glowing middle */
 function frame(col,far){trunk(150,1210,1150,75,col,90);trunk(1885,1210,1180,85,col,-100);canopy(250,90,190,70,150,col,70);canopy(1760,80,210,80,170,col,70);canopy(1000,20,420,34,120,col,54);
  for(const [x,y,l,a] of [[120,1120,330,-1.25],[200,1150,260,-.5],[1890,1100,340,-1.9],[1800,1160,250,-2.65]])banana(x,y,l,a,col);}
 const cloth=(stops,sx,sy,col)=>{gradient(stops);glow(sx,sy,900,col)};
 return{
  morning(){LIT='#ffe2a0';cloth([[0,'#c9566a'],[.35,'#ef9060'],[.62,'#f8c063'],[1,'#e08a45']],1450,560,'#fff0b0cc');
   B(ell(1450,400,96,96,24),'#fff3c4');for(let i=0;i<28;i++){const a=i/28*TAU;leafShape(1450+Math.cos(a)*116,400+Math.sin(a)*116,i%2?52:30,8,a,'#fff3c4')}
   for(const [x,h] of [[380,330],[700,240],[930,300],[1180,220],[1680,340]]){trunk(x,720,h,20,'#c8705a',30);canopy(x+30,720-h,70,40,60,'#c8705a',30)}mist(640,130,'#ffdca0');
   B([[-40,700],[300,590],[560,660],[800,560],[1100,665],[1400,610],[1700,680],[2040,620],[2040,1240],[-40,1240]],'#b4503f');
   B([[-40,740],[420,700],[900,760],[1500,710],[2040,750],[2040,1240],[-40,1240]],'#6f2a2c');
   palm(1660,780,300,1,'#3a1718');palm(1560,750,200,.8,'#3a1718');palm(280,740,210,.75,'#3a1718');
   mud(520,790,.9,'#32100f');glow(505,745,190,'#ffd08a99');mum(505,800,.82,'#32100f');
   B([[-40,930],[500,890],[1100,950],[1600,905],[2040,945],[2040,1240],[-40,1240]],K);
   calf(1240,950,1.55,{f:-1});
   grass(1240,985,220,90,170);grass(360,940,150,70,200);grass(1760,940,110,60,250);grass(800,960,200,50,90);
   frame(K);grain(.5);},
  duck(){LIT='#ffe6ae';cloth([[0,'#2f8a8c'],[.4,'#8fc0a2'],[.6,'#f3d58c'],[1,'#d99a55']],1000,520,'#fff6c8cc');
   for(const [x,h] of [[360,300],[800,230],[1100,290],[1350,220],[1650,330]]){trunk(x,620,h,19,'#69a48e',-25);canopy(x-25,620-h,75,42,65,'#69a48e',30)}mist(560,130,'#f6e2a0');
   B([[-40,600],[400,520],[800,590],[1200,530],[1600,600],[2040,540],[2040,1240],[-40,1240]],'#4f8270');
   B([[-40,660],[700,640],[1300,690],[2040,650],[2040,1240],[-40,1240]],'#2c5248');
   palm(1720,720,300,1,'#173029');palm(1610,690,200,.75,'#173029');
   mud(520,670,.62,'#142620');glow(505,645,130,'#fff0b0aa');mum(505,678,.55,'#142620');
   B([[1000,830],[1350,790],[2040,850],[2040,1240],[1040,1240],[1130,970]],K);
   B([[-40,840],[500,790],[950,820],[1130,900],[1060,1240],[-40,1240]],'#173f4a',{smooth:false});
   for(let i=0;i<26;i++){const x=rnd(120,1000),y=rnd(850,1150);line([[x,y],[x+30,y+12],[x+60,y],[x+90,y+12],[x+120,y]],{w:4,color:'#e9d8a0',alpha:rnd(.35,.8),jit:0})}
   const d=duckParts(640,930,1.55);rod(600,880);
   B(d.body);B(d.head);B(d.bill);punch(d.body,13,3.8,20);punch(d.head,11,3,17);punch(d.wing,2,4,19);curl(610,865,.8,1);
   leafShape(d.eye[0]-16,d.eye[1],32,13,0,LIT);dot(d.eye[0],d.eye[1],6,K);
   for(const [x,y] of [[300,960],[950,1010]]){B(ell(x,y,66,20),K);for(let i=-3;i<=3;i++)leafShape(x,y-4,70-Math.abs(i)*5,13,-Math.PI/2+i*.36,K);punch(ell(x,y-28,30,24),2,3,13)}
   calf(1400,930,1.45,{f:-1});
   grass(1420,960,200,80,110);grass(1140,1000,60,30,230);grass(1770,950,100,55,270);grass(180,930,60,30,280);
   frame(K);grain(.5);},
  dusk(){LIT='#ffd27a';cloth([[0,'#1a1640'],[.35,'#4a2f66'],[.62,'#c25a5c'],[1,'#7a3548']],900,720,'#ffb06070');
   for(let i=0;i<60;i++)dot(rnd(0,W),rnd(110,450),rnd(2,4.5),'#ffe9b8',rnd(.5,1));
   B(ell(1540,310,66,66,24),'#fff0c8');glow(1540,310,210,'#ffe6b066');
   for(const [x,h] of [[400,300],[760,230],[1020,290],[1380,220],[1700,320]]){trunk(x,720,h,19,'#7d4a72',25);canopy(x+25,720-h,75,42,65,'#7d4a72',30)}mist(650,140,'#f09a80');
   B([[-40,720],[300,610],[560,680],[800,580],[1100,685],[1400,630],[1700,700],[2040,640],[2040,1240],[-40,1240]],'#48264d');
   B([[-40,750],[420,715],[900,775],[1500,725],[2040,765],[2040,1240],[-40,1240]],'#2a1430');
   palm(300,770,270,.95,'#1a0b1c');palm(410,740,190,.7,'#1a0b1c');
   mud(580,800,.85,'#170a14');glow(565,755,180,'#ffb47088');mum(565,808,.74,'#170a14');
   B([[-40,975],[500,940],[1100,990],[1600,950],[2040,985],[2040,1240],[-40,1240]],K);
   calf(1250,995,1.6,{sit:true,f:-1});
   grass(1250,1035,260,80,90);grass(330,985,140,60,190);grass(1750,975,110,60,270);
   for(let i=0;i<26;i++){const x=rnd(260,1750),y=rnd(620,940);glow(x,y,26,'#ffd97099');dot(x,y,4,'#fff0b0')}
   frame(K);grain(.55);}}})();
