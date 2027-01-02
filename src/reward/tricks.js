/* ---------- each thing's own trick: what it is for, then one touch of wonder ---------- */
// behind() is drawn under the thing and front() over it; pose() moves it (dx and dy are in heights of the thing); sound(i) is called on each of the four beats.
// h is the height of the thing's picture on screen and cx, cy its middle. Everything depends only on T. The shared show (show.js) hands over K.
self.rewardTricks=K=>{
const {X,star,glow,clamp,span,ease,lerp,rnd,BEATS}=K;
const TAU=Math.PI*2, INK='#3b231d';
const grow=(T,a,d=.5)=>ease(span(T,a,a+d)), loop=(T,i,speed)=>(T*speed*(.8+rnd(i)*.4)+rnd(i+1))%1;
const paint=(fill,line=INK,w=2)=>{X.fillStyle=fill;X.fill();if(line){X.strokeStyle=line;X.lineWidth=w;X.stroke()}};
const dot=(x,y,r,fill,line,w)=>{X.beginPath();X.arc(x,y,Math.max(0,r),0,TAU);paint(fill,line,w)};
const oval=(x,y,rx,ry,rot,fill,line,w)=>{X.beginPath();X.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);paint(fill,line,w)};
const at=(x,y,rot,s,draw)=>{X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);draw();X.restore()};
const fade=(a,draw)=>{if(a<=0)return;X.save();X.globalAlpha*=clamp(a);draw();X.restore()};
const leaf=(x,y,len,rot,fill='#4f9a48')=>at(x,y,rot,1,()=>{X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(len*.5,-len*.38,len,0);X.quadraticCurveTo(len*.5,len*.38,0,0);paint(fill)});
const flower=(x,y,r,col,rot=0,petals=5,eye='#ffd76a')=>at(x,y,rot,1,()=>{for(let i=0;i<petals;i++){X.rotate(TAU/petals);oval(r*.55,0,r*.6,r*.36,0,col,INK,1.5)}dot(0,0,r*.25,eye,INK,1.5)});
const heart=(x,y,r,col='#e2556f')=>at(x,y,0,r,()=>{X.beginPath();X.moveTo(0,.9);X.bezierCurveTo(-1.5,0,-.9,-1.2,0,-.4);X.bezierCurveTo(.9,-1.2,1.5,0,0,.9);paint(col,INK,2/Math.max(1,r))});
const bubble=(x,y,r)=>{if(r<=0)return;dot(x,y,r,'rgba(215,245,255,.3)','#eaffff',1.8);dot(x-r*.35,y-r*.35,r*.2,'#ffffff',null)};
const word=(t,x,y,size,fill)=>{X.font=`${size}px "Noto Sans Thai Looped",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=fill;X.fillText(t,x,y)};
// a ribbon drawn from its start to k of the way along it
const path=(pt,k,col,w,n=40)=>{if(k<=0)return;X.beginPath();for(let i=0;i<=n;i++){const [x,y]=pt(i/n*k);i?X.lineTo(x,y):X.moveTo(x,y)}X.lineCap='round';X.strokeStyle=col;X.lineWidth=w;X.stroke()};
const night=(k,col='12,16,44')=>{X.fillStyle=`rgba(${col},${.82*k})`;X.fillRect(0,0,K.W,K.H)};
const chime=(f,tone,d=.8,v=.08)=>tone(f,0,d,'triangle',v);

return {
/* kitchen */
gaewgaafae:{ // steam curls up into a golden cloud shaped like a lotus
 front(T,cx,cy,h){const s=K.S1,top=cy-h*.36;for(let i=0;i<3;i++){const k=grow(T,1.4+i*.18,1);path(t=>[cx+(i-1)*h*.17*(1-t)+Math.sin(t*9-T*3+i*2)*h*.07,top-t*h*.52],k,'rgba(255,250,235,.85)',7*s)}
  const k=grow(T,2.2,.9);if(!k)return;const by=cy-h*.9+Math.sin(T*2)*3;glow(cx,by,h*.8*k,'255,214,120',.8*k);
  for(const [q,len] of [[-1.35,.34],[1.35,.34],[-.85,.43],[.85,.43],[-.4,.5],[.4,.5],[0,.56]])at(cx,by+h*.2,q-Math.PI/2,k,()=>{const L=h*len;X.beginPath();X.moveTo(0,0);X.bezierCurveTo(L*.25,-L*.4,L*.8,-L*.25,L,0);X.bezierCurveTo(L*.8,L*.25,L*.25,L*.4,0,0);paint('#ffe6a0','#b9822a',2.5)})},
 sound(i,tone){if(i<2){tone(900-i*100,0,.5,'sine',.07,300);tone(700,.1,.4,'sine',.05,260)}else{tone(2093,0,.4,'triangle',.08);tone(2637,.07,.5,'triangle',.06)}}},
maigrataang:{ // new leaves unfurl and it flowers, as a butterfly lands
 front(T,cx,cy,h){const s=K.S1,top=cy-h*.2;
  for(let i=0;i<9;i++){const k=back(grow(T,1.4+i*.13,.6)),q=-Math.PI/2+(i-4)*.36,d=h*(.2+rnd(i)*.16);if(k>0)leaf(cx+Math.cos(q)*d*.5,top+Math.sin(q)*d,h*.3*k,q,i%2?'#4f9a48':'#6cbb5a')}
  for(let i=0;i<5;i++){const k=back(grow(T,2.2+i*.17,.5)),q=-Math.PI/2+(i-2)*.55;if(k>0)flower(cx+Math.cos(q)*h*.5,top+Math.sin(q)*h*.46,h*.11*k,['#e58aa9','#fff3c4','#ff9f68'][i%3],T*.4+i)}
  const k=grow(T,2.3,1.5),x=lerp(K.W+30,cx+h*.28,k)+Math.sin(T*5)*18*(1-k),y=lerp(cy-h,top-h*.52,k)+Math.sin(T*7)*12*(1-k),flap=.35+.65*Math.abs(Math.sin(T*(k<1?13:4)));
  at(x,y,-.2,s,()=>{for(const d of [-1,1]){oval(d*13*flap,-7,14*flap,13,d*.5,'#ff9f43');oval(d*9*flap,9,9*flap,9,-d*.5,'#ffd76a')}oval(0,0,3,15,0,INK)})},
 sound(i,tone){chime([659,880,988,1319][i],tone,.9)}},
krueangbpan:{ // the fruit whirls into a rainbow that spills out of the jug
 front(T,cx,cy,h){const s=K.S1,top=cy-h*.34,cols=['#e2556f','#ff9f43','#ffd76a','#6cbb5a','#4fb0d8','#8a6ad0'];
  cols.forEach((c,i)=>{const k=grow(T,1.6+i*.07,1.3),side=i%2?-1:1;path(t=>[cx+side*(Math.sin(t*5+i)*h*.1+t*t*h*(.9+i*.07)),top-Math.sin(t*Math.PI*.85)*h*(.75-i*.05)+t*t*h*.5],k,c,11*s)});
  for(let i=0;i<14;i++){const k=grow(T,1.4+i*.06,.6),q=i/14*TAU+T*4,x=cx+Math.cos(q)*h*(.18+.45*k)*(1+rnd(i)*.4),y=top-h*.1+Math.sin(q)*h*.2*k-k*h*.25*rnd(i+3);
   if(k>0)at(x,y,q,s*(.8+rnd(i+2)*.6),()=>{if(i%3===0){dot(0,0,9,'#e2556f',INK);leaf(0,-8,9,-1)}else if(i%3===1){X.beginPath();X.arc(0,0,12,0,Math.PI);X.closePath();paint('#ffb02e')}else{dot(0,0,8,'#a7d66a',INK);dot(0,0,3,'#fff8e6')}})}},
 pose(T,p){if(T>1.4&&T<3.6){p.rot+=Math.sin(T*55)*.035;p.dx+=Math.sin(T*47)*.012}},
 sound(i,tone){tone(140+i*40,0,.6,'sawtooth',.05,420+i*80)}},
mohtohd:{ // the drawer glows, then spring rolls leap out and circle
 behind(T,cx,cy,h){const k=grow(T,1.4,.5);glow(cx,cy+h*.18,h*1.1*k,'255,130,30',.85*k)},
 front(T,cx,cy,h){const s=K.S1;glow(cx,cy+h*.18,h*.3,'255,220,120',.7*grow(T,1.4,.3)*(.8+.2*Math.sin(T*14)));
  for(let i=0;i<8;i++){const k=grow(T,1.65+i*.12,.8),q=i/8*TAU+(T-1.6)*1.9,ex=cx+Math.cos(q)*h*.85,ey=cy+Math.sin(q)*h*.42-h*.05;if(!k)continue;
   const x=lerp(cx,ex,k),y=lerp(cy+h*.18,ey,k)-Math.sin(k*Math.PI)*h*.55;
   at(x,y,q*1.4,s,()=>{X.beginPath();X.roundRect(-20,-8,40,16,8);paint('#e0a23a',INK,2);X.beginPath();for(const d of [-9,0,9]){X.moveTo(d-3,-7);X.lineTo(d+3,7)}X.strokeStyle='#a8671c';X.lineWidth=2;X.stroke()});
   if(k===1)star(x-22*s,y-14*s,(4+3*Math.sin(T*9+i))*s,.9)}},
 pose(T,p){for(const b of BEATS){const q=span(T,b,b+.25);if(q>0&&q<1){p.sx+=Math.sin(q*Math.PI)*.08;p.dy-=Math.sin(q*Math.PI)*.04}}},
 sound(i,tone){if(!i)tone(1568,0,.7,'sine',.2);for(let n=0;n<9;n++)tone(2400+rnd(i*9+n)*2600,.05+n*.045,.035,'square',.018)}},
krueangchong:{ // coffee arcs into a tiny cup, and the steam draws a heart
 front(T,cx,cy,h){const s=K.S1,gx=cx+h*.95,gy=cy+h*.3,k=back(grow(T,1.4,.4)),pour=grow(T,1.7,.5),stop=grow(T,3,.4);
  if(pour>0&&stop<1)path(t=>{const q=lerp(stop,pour,t);return [lerp(cx+h*.04,gx,q),lerp(cy,gy-h*.12,q*q)-Math.sin(q*Math.PI)*h*.75]},1,'#7a4a28',8*s);
  if(k>0)at(gx,gy,0,k*h/150,()=>{X.beginPath();X.arc(22,-2,12,-1.4,1.4);X.strokeStyle=INK;X.lineWidth=6;X.stroke();X.beginPath();X.moveTo(-24,-18);X.lineTo(24,-18);X.quadraticCurveTo(22,20,0,20);X.quadraticCurveTo(-22,20,-24,-18);paint('#fff8e6',INK,3);oval(0,-18,24,6,0,'#7a4a28',INK,2.5)});
  const d=grow(T,2.6,.9),r=h*.27,mx=gx,my=gy-h*.62;for(const side of [-1,1])path(t=>{const q=Math.PI*t;return [mx+side*r*Math.pow(Math.sin(q),3),my-r*(13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q))/15]},d,'rgba(255,250,235,.95)',8*s);
  if(d===1){glow(mx,my,r*2,'255,170,190',.35);star(mx+r,my-r,(8+5*Math.sin(T*8))*s,1)}},
 sound(i,tone){tone(220+i*30,0,.5,'sawtooth',.03,150);for(let n=0;n<4;n++)tone(180+rnd(i*4+n)*240,n*.11,.09,'sine',.09,500)}},

/* living room (the speaker and fish tank are in show.js) */
giitaa:{ // it strums itself, and ribbons of notes sway across the screen
 behind(T,cx,cy,h){const s=K.S1,W=K.W;['#ffd76a','#e58aa9','#5fd0e0'].forEach((c,i)=>{const k=grow(T,1.55+i*.3,1.2),y=t=>cy+(i-1)*h*.55+Math.sin(t*7-T*3+i*2)*h*.2;
   path(t=>[t*W,y(t)],k,c,6*s,60);for(let n=0;n<5;n++){const t=(n+.5)/5;if(t<k)word(n%2?'♫':'♪',t*W,y(t)-18*s,30*s,c)}})},
 front(T,cx,cy,h){for(const b of BEATS){const q=span(T,b,b+.55);if(!q||q===1)continue;for(let i=-1;i<=1;i++){path(t=>[cx+i*h*.022+Math.sin(t*Math.PI)*Math.sin(t*3+T*70+i)*h*.03*(1-q)+t*h*.05,cy+h*.2-t*h*.52],1,`rgba(255,250,235,${1-q})`,1.6*K.S1,24)}
   X.beginPath();X.arc(cx,cy+h*.12,h*(.2+q*.5),0,TAU);X.strokeStyle=`rgba(255,240,190,${(1-q)*.7})`;X.lineWidth=3*K.S1;X.stroke()}},
 pose(T,p){for(const [i,b] of BEATS.entries()){const q=span(T,b,b+.4);if(q>0&&q<1)p.rot+=Math.sin(q*Math.PI*3)*.07*(1-q)*(i%2?-1:1)}},
 sound(i,tone){[[196,247,294],[220,277,330],[247,294,370],[262,330,392]][i].forEach((f,n)=>tone(f,n*.05,.9,'triangle',.1))}},
ruubwaad:{ // the painted scene comes alive: the sun rises and the water moves past the frame
 behind(T,cx,cy,h){const s=K.S1,k=grow(T,1.4,1.6),sy=cy+h*.1-k*h*.75,sx=cx+h*.22;
  glow(sx,sy,h*1.3*k,'255,170,80',.75*k);for(let i=0;i<14;i++){const q=i/14*TAU+T*.4;path(t=>[sx+Math.cos(q)*h*lerp(.24,.55*k+.24,t),sy+Math.sin(q)*h*lerp(.24,.55*k+.24,t)],1,'rgba(255,214,120,.8)',5*s,2)}dot(sx,sy,h*.18,'#ffd76a','#e8792b',4*s)},
 front(T,cx,cy,h){const s=K.S1,W=K.W,H=K.H,rise=grow(T,1.8,1.3);
  ['#5fb4c4','#3f8ea6','#2a6a86'].forEach((c,i)=>{const base=lerp(H+30,cy+h*.36+i*h*.18,rise);X.beginPath();X.moveTo(0,H);for(let x=0;x<=W+20;x+=20)X.lineTo(x,base+Math.sin(x*.025-T*(2.4-i*.5)+i*2)*11*s);X.lineTo(W+20,H);X.closePath();fade(.88,()=>paint(c,'#eaffff',2.5*s))});
  const bx=lerp(-60,cx+h*.75,grow(T,2,1.8)),by=cy+h*.4+Math.sin(T*3)*6*s;if(rise>.6)at(bx,by,Math.sin(T*2.4)*.07,s,()=>{X.beginPath();X.moveTo(-26,-6);X.lineTo(26,-6);X.lineTo(15,10);X.lineTo(-16,10);X.closePath();paint('#c98a4a');X.beginPath();X.moveTo(0,-8);X.lineTo(0,-48);X.lineTo(24,-12);X.closePath();paint('#fff8e6')});
  for(let i=0;i<4;i++){const q=grow(T,1.9+i*.15,2),x=lerp(-40,W*(.75+i*.07),q),y=cy-h*.8-i*14*s+Math.sin(T*2+i)*8,f=Math.sin(T*10+i)*9*s;if(q>0)path(t=>[x+(t-.5)*30*s,y-Math.abs(t-.5)*2*f+Math.sin(t*TAU*2)*2],1,INK,3*s,12)}},
 sound(i,tone){tone(240,0,.6,'sine',.05,420);if(i>1){tone(2200,.1,.1,'sine',.07,3000);tone(2400,.28,.1,'sine',.06,3100)}}},
hunyon:{ // it zooms a loop, sweeping dust into a trail of stars
 behind(T,cx,cy,h){const s=K.S1;for(let i=0;i<70;i++){const t=1.5+i*.032,[dx,dy]=hoover(t),x=cx+dx*h+(rnd(i)-.5)*30*s,y=cy+dy*h+h*.14+(rnd(i+1)-.5)*30*s;
   if(T<t)dot(x,y,(3+rnd(i+2)*4)*s,'rgba(190,176,150,.8)');else star(x,y,(6+rnd(i+3)*9)*s*(1-span(T,t+1.2,t+2.4)),1)}},
 pose(T,p){const [dx,dy]=hoover(T);p.dx+=dx;p.dy+=dy;p.rot+=Math.sin(T*13)*.05*span(T,1.5,1.8)},
 sound(i,tone){tone(120,0,.55,'sawtooth',.035,150);tone([880,988,880,1319][i],.2,.1,'square',.04);tone([1175,1319,1175,1760][i],.34,.1,'square',.04)}},

/* bedroom */
kohmhua:{ // the screen goes to night, it clicks on, and moths dance in warm light
 behind(T,cx,cy,h){night(grow(T,1.4,.35));const on=grow(T,2.1,.25),lx=cx+h*.08,ly=cy-h*.12;if(!on)return;glow(lx,ly,h*1.7,'255,200,90',.8*on);
  X.beginPath();X.moveTo(lx-h*.28,ly+h*.06);X.lineTo(lx+h*.28,ly+h*.06);X.lineTo(lx+h*.85,ly+h*1.1);X.lineTo(lx-h*.85,ly+h*1.1);X.fillStyle=`rgba(255,226,150,${.28*on})`;X.fill();
  for(let i=0;i<24;i++)star(rnd(i)*K.W,rnd(i+30)*K.H*.4,(3+2*Math.sin(T*4+i))*K.S1,.8)},
 front(T,cx,cy,h){const s=K.S1,on=grow(T,2.1,.25);glow(cx+h*.08,cy,h*.35,'255,240,190',.55*on);
  for(let i=0;i<5;i++){const k=grow(T,2.2+i*.12,.7),q=T*(1.6+rnd(i))*(i%2?-1:1)+i*1.4,R=h*(.48+rnd(i+2)*.3),x=lerp(i%2?K.W+20:-20,cx+Math.cos(q)*R,k),y=lerp(cy-h,cy+Math.sin(q*1.7)*R*.55,k),f=.3+.7*Math.abs(Math.sin(T*18+i));
   if(k>0)at(x,y,Math.sin(q)*.4,s,()=>{for(const d of [-1,1])oval(d*9*f,0,10*f,7,d*.5,'#e9ddc4');oval(0,0,3,8,0,'#8a6f52')})}},
 sound(i,tone){if(i===1){tone(1800,.5,.04,'square',.12);return}for(let n=0;n<3;n++)tone(4300,n*.07+(i%2)*.1,.03,'square',.015)}},
dtuggadtaa:{ // it bounces and hugs the air as hearts float up
 front(T,cx,cy,h){const s=K.S1;for(let i=0;i<22;i++){const t0=1.5+i*.1,k=span(T,t0,t0+1.7);if(k>0&&k<1)fade(Math.min(1,(1-k)*2),()=>heart(cx+(rnd(i)-.5)*h*1.9+Math.sin(T*3+i)*10*s,cy+h*.2-k*h*(1.1+rnd(i+4)*.5),(8+rnd(i+2)*11)*s,['#e2556f','#ff8fa3','#ffd76a'][i%3]))}},
 pose(T,p){for(const b of BEATS){const q=span(T,b,b+.5);if(q>0&&q<1){const up=Math.sin(q*Math.PI);p.dy-=up*.2;const sq=Math.sin(q*TAU)*.1;p.sx+=up*.06-sq*.4;p.sy+=sq}}},
 sound(i,tone){tone(700,0,.12,'square',.05,1300);tone(1300,.13,.14,'square',.04,800)}},
mohnkaang:{ // it flops down and feathers burst, drifting like snow
 front(T,cx,cy,h){const s=K.S1,t=T-1.9;if(t<0)return;glow(cx,cy+h*.2,h*.9,'255,250,235',.6*(1-span(t,0,.5)));
  for(let i=0;i<54;i++){const q=rnd(i)*TAU,d=ease(span(t,0,.7))*h*(.25+rnd(i+1)*1.25),fall=Math.max(0,t-.3)*h*(.16+rnd(i+2)*.18),x=cx+Math.cos(q)*d*1.15+Math.sin(T*2.2+i)*14*s,y=cy+Math.sin(q)*d*.8+fall;
   at(x,y,Math.sin(T*2.2+i)*.9+q,s*(.7+rnd(i+3)*.7),()=>{oval(0,0,13,4.5,0,'#fffaf0','#9c8f7a',1.2);X.beginPath();X.moveTo(-17,1);X.lineTo(10,0);X.strokeStyle='#9c8f7a';X.lineWidth=1.2;X.stroke()})}},
 pose(T,p){const up=ease(span(T,1.35,1.7))*(1-span(T,1.75,1.9)**2);p.dy-=up*.45;p.rot+=up*-.35;const q=span(T,1.9,2.4);if(q>0&&q<1){const b=Math.sin(q*Math.PI*2)*.22*(1-q);p.sx+=b;p.sy-=b}},
 sound(i,tone){if(i===1){tone(130,.3,.3,'sine',.45,50)}else chime([1760,0,1568,1319][i]||880,tone,.7,.04)}},
krueangfohg:{ // grey haze is sucked in and the scene turns clear and bright, with petals
 behind(T,cx,cy,h){const clear=grow(T,2.5,.8);X.fillStyle=`rgba(112,108,100,${.7*grow(T,1.4,.25)*(1-clear)})`;X.fillRect(0,0,K.W,K.H);glow(cx,cy,h*2.4*clear,'190,245,255',.7*clear)},
 front(T,cx,cy,h){const s=K.S1,inx=cx,iny=cy-h*.2;for(let i=0;i<44;i++){const k=ease(span(T,1.55+rnd(i)*.5,2.4+rnd(i)*.5)),q=rnd(i+1)*TAU,d=h*(.7+rnd(i+2)*1.1);if(k<1)fade(grow(T,1.4,.2),()=>dot(inx+Math.cos(q+k*2)*d*(1-k),iny+Math.sin(q+k*2)*d*(1-k),(9+rnd(i+3)*15)*s*(1-k*.8),'rgba(150,140,125,.75)',null))}
  for(let i=0;i<24;i++){const k=span(T,2.6+rnd(i)*.5,4.2+rnd(i)*.5);if(k>0&&k<1)at(inx+Math.cos(rnd(i+5)*TAU)*k*h*1.5,iny-h*.15+Math.sin(rnd(i+5)*TAU)*k*h+k*k*h*.35,k*7+i,s,()=>oval(0,0,10,6,0,i%2?'#ffb7c9':'#fff3c4',INK,1.2))}
  for(let i=0;i<3;i++){const k=span(T,2.5+i*.25,3.5+i*.25);if(k>0&&k<1){X.beginPath();X.arc(inx,iny,h*(.2+k*1.3),0,TAU);X.strokeStyle=`rgba(220,250,255,${1-k})`;X.lineWidth=6*s*(1-k);X.stroke()}}},
 sound(i,tone){if(i<2)tone(900,0,.6,'sine',.07,180);else chime([0,0,1047,1568][i],tone,1,.09)}},

/* front door (the lucky cat is in show.js) */
puangmaalai:{ // it swings as jasmine petals rain down
 behind(T,cx,cy,h){glow(cx,cy,h*1.2,'255,244,210',.6*grow(T,1.4))},
 front(T,cx,cy,h){const s=K.S1,a=grow(T,1.4,.4);for(let i=0;i<46;i++){const p=loop(T,i,.34),x=rnd(i+2)*K.W+Math.sin(T*1.6+i)*18*s,y=p*(K.H+60)-30;
   fade(a,()=>{if(i%4)at(x,y,T*(rnd(i+3)-.5)*3+i,s*(.8+rnd(i+4)*.6),()=>oval(0,0,9,5.5,0,'#fffdf4','#a99a78',1.2));else flower(x,y,11*s,'#fffdf4',T+i)})}},
 pose(T,p){const k=grow(T,1.4,.4)*(1-span(T,3.8,4.3)*.6),q=Math.sin((T-1.4)*4.2)*.24*k;p.rot+=q;p.dx+=q*.35},
 sound(i,tone){tone(i%2?784:659,0,1.6,'sine',.14);tone(i%2?1580:1328,0,1,'sine',.04)}},
dtuujodmaai:{ // the flap opens and letters fly out like birds
 front(T,cx,cy,h){const s=K.S1,sy=cy-h*.12,open=grow(T,1.4,.3);at(cx,sy-h*.04,0,1,()=>{X.beginPath();X.moveTo(-h*.17,0);X.lineTo(h*.17,0);X.lineTo(h*.15,lerp(h*.07,-h*.14,open));X.lineTo(-h*.15,lerp(h*.07,-h*.14,open));X.closePath();paint('#6e1f18',INK,2.5)});
  for(let i=0;i<11;i++){const k=span(T,1.65+i*.14,3.2+i*.14);if(!k)continue;const e=ease(Math.min(1,k)),side=i%2?1:-1,x=cx+side*e*h*(.35+rnd(i)*1.1)+Math.sin(k*9+i)*14*s,y=sy-e*h*(.4+rnd(i+1)*.9)-Math.sin(e*Math.PI)*h*.25+Math.sin(T*5+i)*5*s,f=Math.sin(T*15+i*2);
   at(x,y,side*.18*Math.sin(T*4+i),s*(.4+.75*e),()=>{for(const d of [-1,1]){X.beginPath();X.moveTo(d*16,-4);X.quadraticCurveTo(d*34,-18-f*14,d*44,-6-f*18);X.quadraticCurveTo(d*30,2,d*16,6);paint('#fffdf4',INK,1.5)}X.beginPath();X.rect(-18,-12,36,24);paint('#fff3d6');X.beginPath();X.moveTo(-18,-12);X.lineTo(0,2);X.lineTo(18,-12);X.strokeStyle=INK;X.lineWidth=2;X.stroke();dot(0,2,4,'#c8321f')})}},
 sound(i,tone){for(let n=0;n<6;n++)tone(520+rnd(i*6+n)*300,n*.055,.04,'triangle',.07,240);if(i===3)chime(1319,tone)}},
grabpaodoentaang:{ // it spins, and stickers of Thai places slap onto it
 front(T,cx,cy,h){const s=K.S1;[['กรุงเทพ','#c8321f',-.17,-.14],['ภูเก็ต','#2a6a86',.16,.04],['เชียงใหม่','#4f7a3a',-.11,.18],['อยุธยา','#a8671c',.1,-.23]].forEach(([name,col,x,y],i)=>{const t=BEATS[i]+.15,k=span(T,t,t+.22);if(!k)return;
   at(cx+x*h,cy+y*h,(i%2?.2:-.18),s*lerp(2.6,1,ease(k)),()=>{X.font='17px "Noto Sans Thai Looped",sans-serif';const w=X.measureText(name).width+18;X.beginPath();X.roundRect(-w/2,-15,w,30,8);paint('#fff8e6',col,4);word(name,0,1,17,col)});
   const q=span(T,t+.2,t+.6);if(q>0&&q<1)for(let n=0;n<8;n++){const a=n/8*TAU;star(cx+x*h+Math.cos(a)*(30+q*40)*s,cy+y*h+Math.sin(a)*(20+q*28)*s,7*s,1-q)}})},
 pose(T,p){const q=ease(span(T,1.35,1.65));if(q>0&&q<1)p.sx*=Math.cos(q*TAU)||.05;for(const b of BEATS){const k=span(T,b+.35,b+.55);if(k>0&&k<1)p.rot+=Math.sin(k*TAU)*.06}},
 sound(i,tone){tone(200,.15,.09,'square',.14,70);tone(900,.24,.12,'triangle',.05)}},

/* bathroom */
tianhohm:{ // the flame catches and its scent draws gold swirls in the dark
 behind(T,cx,cy,h){night(grow(T,1.4,.4),'24,12,30');const k=grow(T,1.9,.5);glow(cx,cy-h*.34,h*1.5*k,'255,170,60',.75*k)},
 front(T,cx,cy,h){const s=K.S1,fx=cx,fy=cy-h*.36,k=grow(T,1.75,.25),w=Math.sin(T*13)*h*.015;if(k){glow(fx,fy,h*.42*k,'255,230,150',.95);at(fx,fy+h*.06,0,k,()=>{X.beginPath();X.moveTo(0,0);X.bezierCurveTo(-h*.09,-h*.05,-h*.03,-h*.13,w,-h*.2);X.bezierCurveTo(h*.04,-h*.12,h*.09,-h*.05,0,0);paint('#ffd76a','#e8792b',2.5)})}
  [[-1,0],[1,.25],[-1,.5],[1,.75]].forEach(([d,wait],i)=>{const q=grow(T,2.1+wait,1.3);path(t=>{const turn=t*t*9,r=h*.2*Math.max(0,t-.4);return [fx+d*(t*h*(.75+i*.12)+Math.sin(turn)*r),fy-h*.1-t*h*(.35+(i>1?.55:0))-(1-Math.cos(turn))*r+Math.sin(T*2+i)*3]},q,'rgba(255,214,110,.9)',4.5*s,70);if(q>.9)star(fx+d*h*(.75+i*.12),fy-h*(.45+(i>1?.55:0)),(6+4*Math.sin(T*7+i))*s,1)})},
 sound(i,tone){if(!i){tone(3000,.25,.18,'sawtooth',.04,500)}else chime([0,392,494,587][i],tone,1.4,.07)}},
promched:{ // wet footprints pad across it and burst into soap bubbles
 front(T,cx,cy,h){const s=K.S1;for(let i=0;i<6;i++){const t=1.45+i*.24,x=cx+(i-2.5)*h*.36,y=cy-h*.04+(i%2?-1:1)*h*.09,gone=span(T,t+.8,t+1.05);
   if(T>t&&gone<1)fade((1-gone)*Math.min(1,(T-t)*6),()=>at(x,y,Math.PI/2+(i%2?-.12:.12),s,()=>{oval(0,6,10,15,0,'#7fd0e0','#1d5f74',2);for(let n=0;n<4;n++)dot(-10+n*7,-15-(n===1||n===2?4:0),3.6,'#7fd0e0','#1d5f74',1.5)}));
   for(let n=0;n<9;n++){const k=T-(t+.85)-n*.03;if(k>0&&k<2)fade(1-span(k,1.4,2),()=>bubble(x+(rnd(i*9+n)-.5)*h*.6*Math.min(1,k*2)+Math.sin(k*5+n)*8*s,y-k*h*(.25+rnd(i+n*3)*.55),(5+rnd(n+i)*11)*s*Math.min(1,k*4)))}}},
 sound(i,tone){tone(500,0,.1,'sine',.15,140);for(let n=0;n<3;n++)tone(600+rnd(i*3+n)*600,.3+n*.09,.05,'sine',.12,1500)}},
gluaymai:{ // blooms open one by one and petals float up
 front(T,cx,cy,h){const s=K.S1,a=ringOf(9,h);a.forEach(([x,y],i)=>{const k=back(grow(T,1.45+i*.17,.5));if(k>0){glow(cx+x,cy+y,h*.2*k,'255,190,225',.5);flower(cx+x,cy+y,h*(.11+rnd(i)*.05)*k,['#c65b9a','#e58ac0','#f7b8da'][i%3],Math.sin(T+i)*.2,5,'#fff3c4')}});
  for(let i=0;i<28;i++){const t0=2+rnd(i)*1.4,k=span(T,t0,t0+1.8);if(k>0&&k<1)at(cx+(rnd(i+1)-.5)*h*2+Math.sin(k*8+i)*14*s,cy+h*.3-k*h*1.5,k*5+i,s,()=>fade((1-k)*2,()=>oval(0,0,9,5,0,'#e58ac0',INK,1)))}},
 sound(i,tone){[523,659,784].forEach((f,n)=>tone(f*[1,1.25,1.5,2][i],n*.08,.7,'triangle',.07))}},

/* laundry balcony */
gaprao:{ // it shoots up leaves, and chillies and garlic spin around it in a hot-wok flare
 behind(T,cx,cy,h){const s=K.S1,k=grow(T,2.1,.4);glow(cx,cy+h*.3,h*1.3*k,'255,120,30',.7*k);
  for(let i=0;i<11;i++){const x=cx+(i-5)*h*.17,L=h*(.35+.3*rnd(i)+.12*Math.sin(T*9+i*2))*k;if(L>0){X.beginPath();X.moveTo(x-h*.11,cy+h*.52);X.quadraticCurveTo(x-h*.07,cy+h*.52-L*.6,x+Math.sin(T*7+i)*h*.06,cy+h*.52-L);X.quadraticCurveTo(x+h*.09,cy+h*.52-L*.5,x+h*.11,cy+h*.52);paint(i%2?'#ff9f2e':'#ffd76a','#c8321f',2*s)}}},
 front(T,cx,cy,h){const s=K.S1;for(let i=0;i<12;i++){const k=back(grow(T,1.4+i*.06,.5)),q=-Math.PI/2+(i-5.5)*.27;if(k>0)leaf(cx+Math.cos(q)*h*.2,cy-h*.12+Math.sin(q)*h*.2,h*(.22+rnd(i)*.14)*k,q,i%2?'#3f8a3c':'#62ad4e')}
  for(let i=0;i<9;i++){const k=grow(T,2.1+i*.06,.6),q=i/9*TAU+(T-2)*2.8,x=cx+Math.cos(q)*h*.82*k,y=cy+Math.sin(q)*h*.42*k;if(k>0)at(x,y,q*1.5,s,()=>{if(i%3){X.beginPath();X.moveTo(-18,-4);X.quadraticCurveTo(0,14,22,6);X.quadraticCurveTo(4,-2,-14,-10);X.closePath();paint('#d42f1e');path(t=>[-16-t*8,-7-t*7],1,'#3f8a3c',4,4)}else{X.beginPath();X.moveTo(0,-15);X.bezierCurveTo(22,-2,14,14,0,13);X.bezierCurveTo(-14,14,-22,-2,0,-15);paint('#f6efe0')}})}},
 pose(T,p){const q=back(span(T,1.4,2));p.sy+=.12*q;p.dy-=.06*q},
 sound(i,tone){for(let n=0;n<12;n++)tone(2000+rnd(i*12+n)*3000,n*.035,.03,'square',.016);if(i===1)tone(90,.4,.7,'sawtooth',.08,220)}},
buarodnaam:{ // it tips, rain falls, a rainbow forms and sprouts pop up
 behind(T,cx,cy,h){['#e2556f','#ff9f43','#ffd76a','#6cbb5a','#4fb0d8','#8a6ad0'].forEach((c,i)=>{const k=grow(T,2.2+i*.04,1),R=h*(1.25-i*.075);path(t=>[cx+Math.cos(Math.PI*(1+t))*R,cy+h*.3+Math.sin(Math.PI*(1+t))*R],k,c,h*.07)})},
 front(T,cx,cy,h){const s=K.S1,a=grow(T,1.65,.3),sx=cx-h*.55,ground=cy+h*.78;
  if(a)for(let i=0;i<48;i++){const k=loop(T,i,1.1),x=sx-k*h*.35*(.4+rnd(i+2))+(rnd(i+3)-.5)*26*s,y=cy-h*.12+k*k*(ground-cy+h*.12);fade(a,()=>oval(x,y,3*s,7*s,.25,'#9fe0f5','#1d6f8a',1))}
  for(let i=0;i<7;i++){const k=back(grow(T,2.1+i*.16,.45)),x=cx-h*1.05+i*h*.22;if(k>0){path(t=>[x,ground-t*h*.17*k],1,'#3f8a3c',4*s,2);for(const d of [-1,1])leaf(x,ground-h*.17*k,h*.12*k,-Math.PI/2+d*1.1,'#6cbb5a');if(i%3===1)flower(x,ground-h*.24*k,h*.07*k,'#ff8fa3',T)}}},
 pose(T,p){const q=grow(T,1.4,.4);p.rot-=.42*q;p.dy-=.08*q;p.dx+=.1*q},
 sound(i,tone){for(let n=0;n<14;n++)tone(1400+rnd(i*14+n)*1800,n*.038,.03,'sine',.05,700);if(i===2)chime(784,tone,1.2)}},
maidtiiyung:{ // mosquitoes buzz in, and it swats them into sparks
 front(T,cx,cy,h){const s=K.S1;BEATS.forEach((b,i)=>{const [dx,dy]=SWATS[i],mx=cx+dx*h,my=cy+dy*h,hit=b+.4;
   if(T<hit){const k=ease(span(T,b-.35,hit-.05));if(k>0){const x=lerp(mx+Math.sign(dx)*K.W*.6,mx,k)+Math.sin(T*23+i*4)*9*s*(1.2-k),y=my+Math.sin(T*31+i)*9*s*(1.2-k),f=Math.sin(T*60);
     at(x,y,0,s*1.5,()=>{for(const d of [-1,1])oval(d*7,-7,8,4+f*2,d*.7,'rgba(230,245,255,.8)',INK,1);oval(0,0,5,9,.5,'#4a4048');dot(-3,-9,4,'#4a4048');path(t=>[-5-t*9,-12-t*5],1,INK,1.4,2)})}}
   else{const k=span(T,hit,hit+.7);if(k<1){glow(mx,my,h*.4*(1-k),'190,235,255',.9*(1-k));for(let n=0;n<14;n++){const q=n/14*TAU+i,d=ease(k)*h*(.25+rnd(i*14+n)*.35);star(mx+Math.cos(q)*d,my+Math.sin(q)*d+k*k*30*s,(6+rnd(n+i)*8)*s,1-k);if(n%4===0)path(t=>[mx+Math.cos(q)*d*t+(t>0&&t<1?(rnd(n+t*9)-.5)*16*s:0),my+Math.sin(q)*d*t+(t>0&&t<1?(rnd(n+t*7)-.5)*16*s:0)],1,`rgba(180,230,255,${1-k})`,2.5*s,4)}}}})},
 pose(T,p){BEATS.forEach((b,i)=>{const q=span(T,b+.18,b+.62);if(q>0&&q<1){const [dx,dy]=SWATS[i],e=Math.sin(q*Math.PI);p.dx+=dx*.75*e;p.dy+=(dy+.25)*.75*e;p.rot+=Math.sign(dx)*.7*e}})},
 sound(i,tone){tone(620,0,.35,'sawtooth',.035,700);tone(1600,.4,.1,'square',.1,120);tone(3200,.4,.06,'square',.05)}},
dtagraapaa:{ // clothes jump out, fold themselves in the air and drop back
 front(T,cx,cy,h){const s=K.S1;[['#5fb4dc','shirt',-.82,-.5],['#e58aa9','sock',-.42,-.92],['#fff3c4','shorts',.02,-1.05],['#8ecf7a','shirt',.46,-.9],['#c8321f','sock',.85,-.48]].forEach(([col,kind,dx,dy],i)=>{
   const up=ease(span(T,1.4+i*.14,2.1+i*.14)),down=ease(span(T,3.1+i*.1,3.65+i*.1)),fold=ease(span(T,2.25+i*.14,2.75+i*.14));if(!up||down===1)return;
   const x=cx+dx*h*up*(1-down),y=cy-h*.3+dy*h*up*(1-down)*.75-Math.sin(down*Math.PI)*h*.25;
   at(x,y,(1-fold)*Math.sin(T*6+i)*.5,s*lerp(.5,1.15,up)*lerp(1,.6,down),()=>{
    if(fold<.5){X.scale(1-fold,1);X.beginPath();if(kind==='shirt')[[-10,-22],[-30,-12],[-22,2],[-14,-3],[-14,22],[14,22],[14,-3],[22,2],[30,-12],[10,-22],[0,-16]].forEach(([a,b],n)=>n?X.lineTo(a,b):X.moveTo(a,b));else if(kind==='sock')[[-9,-22],[7,-22],[7,6],[22,14],[16,24],[-9,16]].forEach(([a,b],n)=>n?X.lineTo(a,b):X.moveTo(a,b));else [[-20,-16],[20,-16],[24,20],[5,20],[0,2],[-5,20],[-24,20]].forEach(([a,b],n)=>n?X.lineTo(a,b):X.moveTo(a,b));X.closePath();paint(col,INK,2.5)}
    else{for(let n=0;n<3;n++){X.beginPath();X.roundRect(-18,8-n*10*fold,36,11,4);paint(col,INK,2)}}});
   if(fold>.9&&down<.2)star(x+24*s,y-18*s,(7+4*Math.sin(T*9+i))*s,1)})},
 pose(T,p){for(const t of [1.4,3.5]){const q=span(T,t,t+.45);if(q>0&&q<1){const b=Math.sin(q*TAU)*.1*(1-q*.5);p.sx+=b;p.sy-=b;p.dy-=Math.max(0,b)*.4}}},
 sound(i,tone){for(let n=0;n<3;n++)tone(260+i*40,n*.13,.07,'triangle',.09,110)}},
gradinglom:{ // a breeze swings its tubes, and each rings a ripple of colour
 behind(T,cx,cy,h){const s=K.S1;for(let i=0;i<5;i++){const k=span(T,1.4+i*.28,2.8+i*.28);if(k>0&&k<1){const y=cy-h*.5+i*h*.25,x=lerp(-h,K.W+h,k);path(t=>[x-h*t,y+Math.sin(t*6+i)*10*s-(t<.14?Math.sin(t/.14*Math.PI)*16*s:0)],1,`rgba(235,250,255,${.8*Math.sin(k*Math.PI)})`,3.5*s,30)}}},
 front(T,cx,cy,h){const s=K.S1;['#ffd76a','#5fd0e0','#e58aa9','#a7e07a','#c7a8ff'].forEach((c,i)=>{const t=1.7+i*.34,k=span(T,t,t+1.2);if(!k||k===1)return;const x=cx+(i-2)*h*.13,y=cy+h*.04;
   for(const d of [0,.18]){const q=clamp(k-d);if(q>0){X.beginPath();X.ellipse(x,y,h*(.08+q*.9),h*(.06+q*.62),0,0,TAU);X.strokeStyle=c;X.globalAlpha=1-q;X.lineWidth=7*s*(1-q)+1;X.stroke();X.globalAlpha=1}}star(x,y,12*s*(1-k),1)})},
 pose(T,p){p.rot+=Math.sin((T-1.4)*5)*.13*grow(T,1.4,.5)},
 sound(i,tone){[[1047,1319],[1568,1175],[1319,1760],[2093,1568]][i].forEach((f,n)=>tone(f,n*.17,1.3,'sine',.09))}},
};
function hoover(t){const k=ease(span(t,1.5,3.9)),a=k*TAU;return [Math.sin(a)*1.05,(1-Math.cos(a))*-.34]}
function ringOf(n,h){return Array.from({length:n},(_,i)=>{const q=-Math.PI/2+(i%2?1:-1)*Math.ceil(i/2)*TAU/n;return [Math.cos(q)*h*.72,Math.sin(q)*h*.6]})}
function back(k){return k<=0?0:1+2.7*(k-1)**3+1.7*(k-1)**2}
};
const SWATS=[[-.75,-.35],[.78,-.55],[-.6,.25],[.7,.15]];
