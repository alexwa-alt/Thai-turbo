/* Style A: watercolour. Bare paper, loose washes, broken brush line. After Takahata, Oga and Renner. */
const WC=(()=>{const INK='#4a372b';
 function calf(x,y,s,o){const k=calfParts(x,y,s,o),L=(p,extra)=>line(p,{w:6.5*s,closed:true,taper:false,gap:.16,...extra});
  const pale=(p,c='#f6f1e4')=>fill(p,c);
  line(k.tail,{w:7*s}); wash(k.tuft,'#4b4750',{a:.8,j:.14});
  for(const p of k.far){pale(p);wash(p,'#6f6a78',{a:.75,j:.05,layers:8});L(p,{w:4*s})}
  pale(k.neck);pale(k.body);for(const p of [k.body,k.neck])wash(p,'#8d8793',{a:.6,j:.06,soft:.5});
  wash(k.body.map(q=>[q[0],q[1]+10*s]),'#6c6478',{a:.22,j:.12,layers:8});
  line(k.body,{w:6.5*s,closed:true,taper:false,gap:.34});
  for(const p of k.near){pale(p);wash(p,'#87818f',{a:.72,j:.05,layers:8});L(p,{w:5*s,gap:.25})}
  for(const e of k.ears){pale(e);wash(e,'#857e8b',{a:.7,j:.07,layers:8});L(e)}
  for(const e of k.earIn)wash(e,'#d9938a',{a:.6,j:.1,layers:6});
  for(const h of k.horns){pale(h);wash(h,'#8a7355',{a:.75,j:.05,layers:7});L(h,{w:4.5*s})}
  pale(k.head);wash(k.head,'#8d8793',{a:.66,j:.05});L(k.head,{gap:.22});
  pale(k.muzzle,'#efe3d3');wash(k.muzzle,'#c9a99b',{a:.55,j:.07,layers:8});L(k.muzzle,{w:4.5*s,gap:.25});
  for(const n of k.nostrils)dot(n[0],n[1],5*s,INK);line(o&&o.happy?k.mouth.map((q,i)=>i===1?[q[0],k.mouth[0][1]+13*s]:q):k.mouth,{w:4.5*s});
  for(const e of k.eyes){if(o&&o.happy)line([[e[0]-12*s,e[1]+5*s],[e[0],e[1]-6*s],[e[0]+12*s,e[1]+5*s]],{w:5*s});else if(o&&o.sit)line([[e[0]-11*s,e[1]-2*s],[e[0],e[1]+6*s],[e[0]+11*s,e[1]-2*s]],{w:5*s});else{dot(e[0],e[1],9*s,'#241a14');dot(e[0]+3*s,e[1]-3.5*s,3*s,'#fdfaf2')}
   wash(ell(e[0],e[1]+24*s,15*s,9*s),'#e08f7c',{a:.3,j:.2,layers:5,edge:0})}
  line(k.tufts,{w:3.5*s});}
 function mum(x,y,s,shut){const m=mumParts(x,y,s);
  for(const p of [m.hump,m.head,...m.ears]){fill(p,'#c3ae92');wash(p,'#6e5a4e',{a:.68,j:.07,layers:9});line(p,{w:4*s,gap:.4,closed:false,taper:false})}
  for(const h of m.horns){fill(h,'#e7dcc4');wash(h,'#80684a',{a:.55,j:.04,layers:7});line(h,{w:3.5*s,closed:true,taper:false,gap:.2})}
  for(const e of shut?[]:m.eyes){dot(e[0],e[1],6*s,'#2b1f17');dot(e[0]+2*s,e[1]-2*s,2*s,'#f6f1e4')}}
 function mud(x,y,s){wash(ell(x+30*s,y+14*s,250*s,46*s),'#96714c',{a:.72,j:.14});wash(ell(x+10*s,y+20*s,170*s,26*s),'#6f5036',{a:.4,j:.18,layers:8});
  for(let i=0;i<5;i++){const lx=x+rnd(-200,190)*s,ly=y+rnd(6,44)*s;line([[lx,ly],[lx+rnd(30,90)*s,ly+rnd(-4,4)]],{w:3.5*s,color:'#5d432f',alpha:.7})}}
 function grass(x,y,spread,n,h,cols){for(let i=0;i<n;i++){const bx=x+gauss()*spread;blade(bx,y+rnd(-12,22),rnd(h*.35,h),gauss()*h*.45,rnd(6,13),cols[i%cols.length],rnd(.5,.9))}}
 function palm(x,y,h,s){line([[x,y],[x+8*s,y-h*.5],[x+26*s,y-h]],{w:9*s,color:'#6b5848',alpha:.7});const tx=x+26*s,ty=y-h;
  for(let i=0;i<9;i++){const a=-Math.PI+i/8*Math.PI+rnd(-.2,.2),l=rnd(65,105)*s;wash([[tx,ty],[tx+Math.cos(a)*l*.6,ty+Math.sin(a)*l*.7-18*s],[tx+Math.cos(a)*l,ty+Math.sin(a)*l*.5+24*s],[tx+Math.cos(a)*l*.5,ty+Math.sin(a)*l*.35+2*s]],'#5f7f55',{a:.6,layers:6,j:.1,edge:0})}}
 const hills=(c,y,a)=>wash([[170,y+40],[360,y-70],[560,y-10],[800,y-110],[1060,y],[1280,y-60],[1520,y-5],[1800,y+30],[1500,y+60],[800,y+70],[300,y+80]],c,{a,j:.11,layers:16});
 function paper(){add(c=>{c.fillStyle='#f7f2e5';c.fillRect(0,0,W,H)})}
 const sweep=(y,c,a,x0=250,x1=1760,t=50)=>wash([[x0,y],[x0+(x1-x0)*.3,y-t*.5],[x0+(x1-x0)*.7,y-t*.2],[x1,y+t*.2],[x1-200,y+t],[x0+(x1-x0)*.5,y+t*.8],[x0+160,y+t]],c,{a,j:.2});
 return{
  kit:{calf,mum,mud,grass,palm,hills,paper,sweep},
  morning(){paper();
   wash(ell(1430,400,270,220),'#f7c96b',{a:.32,j:.34,edge:0});wash(ell(1440,390,92,92,18),'#ee9a45',{a:.62,j:.04});
   wash([[380,190],[900,230],[1300,190],[1700,270],[1400,330],[900,300],[450,340]],'#a9cbd8',{a:.3,j:.2});
   hills('#93b3bd',590,.42);
   for(let i=0;i<4;i++)sweep(625+i*52,['#b6c97a','#d9cd74','#9fbd72','#c4c56c'][i],.38,230+rnd(-30,90),1790+rnd(-110,30),56);
   palm(1650,690,250,1);palm(1560,670,180,.8);palm(330,655,160,.7);
   sweep(880,'#a7bd63',.55,240,1780,190);
   mud(520,762,.9);mum(505,772,.82);
   grass(430,825,70,26,80,['#7d9447','#96a552']);grass(690,815,60,22,75,['#7d9447','#b0ab52']);
   grass(1230,900,190,90,230,['#8ea04a','#b8ad4e','#6f8a44']);
   calf(1230,955,1.5,{f:-1});
   grass(1230,985,190,120,150,['#7a9342','#a5a84a','#5f7d3d']);grass(330,1040,110,60,200,['#6f8a44','#8ea04a']);grass(1760,1000,90,55,240,['#6f8a44','#a5a84a']);
   for(let i=0;i<22;i++)dot(rnd(280,1760),rnd(900,1060),rnd(3,7),i%2?'#d9705a':'#e8b23f',.75);
   grain(.45);},
  duck(){paper();
   wash([[350,180],[900,240],[1500,180],[1750,300],[1100,350],[500,320]],'#a9cbd8',{a:.34,j:.2});
   hills('#9dbab9',520,.34);sweep(560,'#b6c97a',.4,250,1760,70);sweep(625,'#d6cb72',.34,330,1780,60);
   palm(1710,640,250,1);palm(1610,620,180,.75);
   wash(ell(1540,800,430,230),'#b2bd66',{a:.55,j:.12});
   mud(470,635,.62);mum(455,642,.55);grass(330,672,60,30,70,['#7d9447','#96a552']);
   wash([[180,830],[330,720],[680,710],[1000,770],[1120,890],[1010,1060],[560,1100],[210,1010]],'#7fb2bd',{a:.55,j:.08,layers:18});
   wash([[300,860],[620,780],[980,860],[860,1010],[460,1040]],'#4f8c9c',{a:.3,j:.18});
   for(let i=0;i<14;i++){const x=rnd(300,960),y=rnd(760,1040);line([[x,y],[x+rnd(30,70),y-4],[x+rnd(90,160),y]],{w:4,color:'#fbf8ee',alpha:.85})}
   for(const [x,y,r] of [[330,955,62],[455,1015,46],[930,1000,54]]){wash(ell(x,y,r,r*.34),'#6f9a52',{a:.8,j:.06,layers:8});line([[x,y],[x+r*.8,y-6]],{w:3,color:'#41602f'})}
   dot(455,1006,13,'#e59ab0');dot(455,1002,7,'#f4d26a');
   const d=duckParts(640,915,1.45);
   for(const r of [150,205,265])line([[640-r,915+r*.08],[640,915+r*.2],[640+r,915+r*.08]],{w:4,color:'#3f7482',alpha:.55,gap:.2});
   fill(d.body,'#fbf8ee');wash(d.body,'#e9dcb8',{a:.45,j:.06,layers:8});line(d.body,{w:6,closed:true,taper:false,gap:.25});
   fill(d.head,'#fbf8ee');wash(d.head,'#e9dcb8',{a:.3,j:.05,layers:6});line(d.head,{w:6,gap:.15,taper:false});
   wash(d.wing,'#c9a873',{a:.55,j:.08,layers:8});line(d.wing,{w:5,gap:.3});
   fill(d.bill,'#e88d34',{line:INK,lw:4});dot(d.eye[0],d.eye[1],8,'#241a14');dot(d.eye[0]+3,d.eye[1]-3,3,'#fdfaf2');
   calf(1360,925,1.4,{f:-1});
   grass(1360,945,170,75,95,['#7a9342','#a5a84a','#5f7d3d']);grass(1090,985,55,30,190,['#6f8a44','#8ea04a']);grass(1760,1010,90,50,230,['#6f8a44','#a5a84a']);grass(230,900,55,30,250,['#5f7d3d','#8ea04a']);
   grain(.45);},
  dusk(){paper();
   wash([[220,170],[800,140],[1500,160],[1830,260],[1700,470],[1100,430],[500,480],[190,380]],'#6f6aa8',{a:.7,j:.24,layers:22});
   wash([[200,390],[700,340],[1300,420],[1820,360],[1780,590],[900,620],[240,580]],'#e9896b',{a:.55,j:.26,layers:20});
   wash([[380,500],[900,470],[1500,520],[1300,600],[600,610]],'#f5bd5e',{a:.55,j:.28});
   fill(ell(1560,270,48,48,20),'#fbf3d6');glow(1560,270,150,'#fff2c066');
   hills('#59588c',630,.65);
   sweep(660,'#6f8d92',.42,220,1800,90);sweep(730,'#9a9560',.42,260,1780,120);sweep(850,'#66805a',.48,230,1790,220);
   palm(330,690,230,.9);palm(430,668,170,.7);
   mud(560,765,.8);mum(548,773,.68);grass(420,810,60,22,70,['#5d6247','#75704a']);grass(730,808,60,20,66,['#5d6247','#75704a']);
   wash(ell(1270,985,310,58),'#4d4668',{a:.4,j:.15});
   calf(1250,985,1.55,{sit:true,f:-1});
   grass(1250,1035,230,100,95,['#6d7044','#8a7a46','#4f5c3c']);grass(1740,1010,100,60,260,['#4f5c3c','#6d7044']);grass(300,1045,110,55,210,['#4f5c3c','#6d7044']);
   for(let i=0;i<26;i++){const x=rnd(260,1750),y=rnd(640,960);glow(x,y,24,'#ffe58a88');dot(x,y,3.5,'#fff6c2')}
   grain(.5);}}})();
