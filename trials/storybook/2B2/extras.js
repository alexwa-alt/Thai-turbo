/* Six moments of wonder on top of the book: clouds under her feet, the torn sky, the chase,
   the sliced sky, the first fat drops, and the curtain call. Only definitions here: book.js runs them. */
let puffs=[],puffK=0,tornAt=null,run=0,runSpeed=0,spot=0,spotFrom=0,leapT=-9,hops=0,night=0,cuts=[],wetAt=null,endT=0,panels=[];
function resetWonder(){puffs=[];tornAt=null;spot=spotFrom=hops=0;leapT=-9;night=0;cuts=[];wetAt=null;endT=0;panels=[]}
/* called when a line starts */
/* dusk falls once Ramasun is angry: early night for the chase, and still night when the lamp is blown out */
const nightFor=(p,l)=>p<3?0:p===3?(l>=2?.18:0):[.34,.52,.52,.3,.4,.52][p-4];
function nightfall(){if(night<.01)return;X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=Math.min(1,night*1.15);X.fillStyle='#333f78';X.fillRect(0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
/* the lamp by Grandma, once they are home again */
const brass=document.createElement('canvas');   // the lamp, in whatever light there is
function lampShade(im,dim){brass.width=im.width;brass.height=im.height;const g=brass.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(16,20,44,${dim})`;g.fillRect(0,0,im.width,im.height);return brass}
function lamp(f,lean=0){const im=img.lamp,lw=110,lh=lw*im.height/im.width,lx=690,ly=790,fx=lx,fy=ly-lh+6,fl=1+.12*Math.sin(T*17)+.07*Math.sin(T*29);X.drawImage(lampShade(im,.82*(1-clamp(f))),lx-lw/2,ly-lh,lw,lh);if(f<=.02)return;
 X.globalCompositeOperation='screen';const q=X.createRadialGradient(fx,fy-20,0,fx,fy-20,190);q.addColorStop(0,`rgba(255,200,110,${.75*f})`);q.addColorStop(1,'rgba(255,170,80,0)');X.fillStyle=q;X.fillRect(fx-190,fy-210,380,380);X.globalCompositeOperation='source-over';
 X.fillStyle='#ffd36a';X.beginPath();X.moveTo(fx-lean,fy-48*f*fl);X.quadraticCurveTo(fx+15*f,fy-12,fx,fy);X.quadraticCurveTo(fx-15*f,fy-12,fx-lean,fy-48*f*fl);X.fill();
 X.fillStyle='#fff6d0';X.beginPath();X.ellipse(fx-lean*.2,fy-10,5*f,11*f,0,0,7);X.fill()}
function wonderLine(){
 if(page!==4){spot=spotFrom=hops=0;leapT=-9}else if(leapT<0){leapT=T}
 if(still)night=nightFor(page,line);
 if(page<2)tornAt=null;else if(tornAt===null)tornAt=page===2?T:-9;
 if(page<6)cuts=[];
 if(page<7)wetAt=null;else if(wetAt===null)wetAt=page===7&&line===0?T:-9}
function wonderTick(dt){
 if(mode==='book')night+=(nightFor(page,walk?0:line)-night)*Math.min(1,dt*.8);
 if(page===4&&mode==='book'&&!walk&&!still&&T-leapT>1.4)leapNow();
 runSpeed+=((page===4&&mode==='book'&&!walk&&!still?1:0)-runSpeed)*Math.min(1,dt*2);run+=runSpeed*dt*620;
 if(mode==='end'){endT+=dt;if((endT>SHUT||still)&&$('end').hidden)$('end').hidden=false}}

/* S5: a little cloud pops open for each dance step */
function puff(){const im=img[mek.p.shinA.im],f=mek.point('shinA',im.width*.5,im.height*.95),k=puffK++;
 puffs.push({x:f.x+cam+[-330,270,-250,340][k%4],y:f.y+[-10,-90,50,-20][k%4],t:T});if(puffs.length>6)puffs.shift()}
function drawPuffs(){for(const p of puffs){const u=T-p.t;if(u>3.4)continue;
 const s=u<.25?u/.25*1.25:u<.45?1.25-.25*(u-.25)/.2:u>2.8?(3.4-u)/.6:1;layer(1);X.translate(0,bobY);if(s>.05)cloud(p.x,p.y,.52*s);
 if(u<.5){X.strokeStyle=`rgba(255,246,214,${1-u/.5})`;X.lineWidth=5;X.lineCap='round';for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6,r=60+u*150;X.beginPath();X.moveTo(p.x+r*Math.cos(a),p.y+r*.6*Math.sin(a));X.lineTo(p.x+(r+26)*Math.cos(a),p.y+(r+26)*.6*Math.sin(a));X.stroke()}}}}

/* S8: the sky rips open and he steps out; it stays torn. Returns how far out he is, 0 to 1 */
const RAM_AT=[.85,960],RAM_END=.735;
/* the blade comes through first, cuts downwards, the paper parts, and he climbs out through the gap */
function arrive(x0){if(tornAt===null)return;const u=still?9:T-tornAt,cx=x0+W*RAM_AT[0],top=240,h=590,n=15;
 const cut=ease(clamp((u-.45)/.7)),open=spring(clamp((u-1.05)/.6)),wide=390;
 const slash=Array.from({length:n},(_,j)=>{const t=j/(n-1);return [cx-40+80*Math.sin(Math.PI*t)+(rnd(j+5)-.5)*18,top+h*t]});
 const side=d=>slash.map(([sx,sy],j)=>{const t=j/(n-1),hx=cx+d*(wide/2*Math.pow(Math.sin(Math.PI*(.04+.92*t)),.55)+(rnd(j*2+d)-.5)*46);return [sx+(hx-sx)*open,sy]});
 const L=side(-1),R=side(1),m=Math.max(2,Math.ceil(cut*n)),path=()=>{X.beginPath();[...L.slice(0,m),...R.slice(0,m).reverse()].forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](x,y));X.closePath()};
 const wall=()=>{layer(1);X.translate(0,bobY)};
 if(cut>0){wall();X.save();path();X.fillStyle='#17131f';X.fill();X.clip();const g=X.createRadialGradient(cx,top+h*.55,10,cx,top+h*.55,h*.55);g.addColorStop(0,`rgba(255,180,80,${(.85-.45*clamp((u-3)/1.5))*clamp(open)})`);g.addColorStop(1,'rgba(255,180,80,0)');X.fillStyle=g;X.fillRect(cx-wide,top,2*wide,h);X.restore();
  X.save();path();X.strokeStyle='#efe4c4';X.lineWidth=11;X.lineJoin='bevel';X.shadowColor='rgba(41,37,30,.6)';X.shadowBlur=12*V.s;X.shadowOffsetY=6*V.s;X.stroke();X.restore()}
 /* flaps of torn paper curling outwards */
 wall();for(const [pts,d] of [[L,-1],[R,1]])for(const j of [2,6,10]){const [ax,ay]=pts[j],[bx,by]=pts[j+3],k=clamp((u-1.3-rnd(j+d)*.3)/.5);if(k<=0)continue;
  X.beginPath();X.moveTo(ax,ay);X.quadraticCurveTo(ax+d*(44+rnd(j)*36)*k,(ay+by)/2-24,ax+d*(30+rnd(j+5)*44)*k,by+4);X.lineTo(bx,by);X.closePath();X.fillStyle=j%4?'#d9c79d':'#c9b182';X.fill()}
 /* him: inside the gap first, then out over its edge */
 const up=ease(clamp((u-1.5)/.8)),out=ease(clamp((u-2.4)/.8));
 if(u>1.5){if(u<2.4){ram.pose({upperA:30,upperB:-30,head:8,torso:6})}else if(u<3.2){ram.pose({thighA:-55,shinA:60,torso:-12,head:-4,upperB:25})}else if(u<3.4)ram.pose({});
  const y=RAM_AT[1]+230*(1-up)-40*(1-out)-110*out-60*Math.sin(Math.PI*out)+(u<3.4?0:float(2)*.5),sc=.47+.08*out;
  X.save();if(out<.02){wall();path();X.clip()}actor(ram,W*(RAM_AT[0]+(RAM_END-RAM_AT[0])*out),y,sc);X.restore();
  if(out<1){ /* the lower lip of the torn paper, still in front of his legs */
   wall();X.save();X.globalAlpha=1-clamp((out-.5)/.5);const lip=[...L.slice(11),...R.slice(11).reverse()];X.beginPath();X.moveTo(L[11][0]-30,L[11][1]);lip.forEach(([x,y])=>X.lineTo(x,y));X.lineTo(R[11][0]+30,R[11][1]);X.quadraticCurveTo(cx,top+h+120,L[11][0]-30,L[11][1]);
    X.fillStyle='#d9c79d';X.shadowColor='rgba(41,37,30,.5)';X.shadowBlur=10*V.s;X.shadowOffsetY=-4*V.s;X.fill();X.restore()}}
 /* the blade: pokes through, then draws the cut, then goes back in to his hand */
 if(u<1.5){const poke=spring(clamp(u/.4)),j=cut*(n-1),k=Math.floor(j),[ax,ay]=slash[k],[bx,by]=slash[Math.min(n-1,k+1)],x=ax+(bx-ax)*(j-k),y=ay+(by-ay)*(j-k);wall();
  X.save();X.globalAlpha=1-clamp((u-1.15)/.35);const q=X.createRadialGradient(x,y,4,x,y,110);q.addColorStop(0,'rgba(255,240,190,.9)');q.addColorStop(1,'rgba(255,220,130,0)');X.fillStyle=q;X.fillRect(x-110,y-110,220,220);
  flyingAxe(x+70,y-40+(u<.45?Math.sin(u*40)*6:0),-1.25+cut*.5,270*poke,1);X.restore()}
 if(cut>0&&u<1.4){wall();X.save();X.globalAlpha=1-clamp((u-1.1)/.3);X.strokeStyle='#fff6d8';X.lineWidth=14;X.lineCap='round';X.shadowColor='#ffd45a';X.shadowBlur=24*V.s;X.beginPath();slash.slice(0,m).forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](x,y));X.stroke();X.restore()}}
const spring=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;

/* S11: the chase. The sea races (see scenery), scraps of wind stream past, the boat pitches, and a swipe makes her leap */
const SPOTS=[[.55,760],[.71,640],[.86,735]];
function leapNow(){if(page!==4||T-leapT<.55)return;spotFrom=spot;spot=[1,2,1,0][hops++%4];leapT=T;
 mek.pose({thighA:-40,shinA:45,thighB:34,shinB:30,upperA:40,upperB:-28,torso:10})}
function chase(x0,i){const live=i===page,k=live?clamp((T-leapT)/.55):1;
 layer(1);X.translate(x0,bobY);
 if(live&&runSpeed>.05){X.lineCap='round';for(let n=0;n<22;n++){const x=(((rnd(n)*2600-run*(1.2+rnd(n+1)*1.4))%2200)+2200)%2200-300,y=110+rnd(n+2)*620,len=90+rnd(n+3)*220;
   X.strokeStyle=`rgba(246,240,222,${(.25+rnd(n+4)*.4)*runSpeed})`;X.lineWidth=3+rnd(n+5)*7;X.beginPath();X.moveTo(x,y);X.bezierCurveTo(x+len*.3,y-14,x+len*.6,y+14,x+len,y-4);X.stroke()}}
  /* boats are left behind: swept off to the left, with new ones coming in from the right */
 const span=W+900;for(let n=0;n<2;n++){const u=run*1.05+n*span/2+W*.6,x=W+300-(u%span),size=[205,150][(n+Math.floor(u/span))&1],ph=still?0:T*3.1+n*2,by=826+Math.sin(ph*.75)*30;
  layer(1);X.translate(x0+x,bobY);X.save();X.beginPath();X.moveTo(-200,400);X.lineTo(200,400);for(let q=200;q>=-200;q-=8)X.lineTo(q,by+6+Math.sin(q*.045+ph*1.6)*11);X.clip();X.translate(0,by);X.rotate(Math.sin(ph)*.22);prop('boat',-size*.46,8,size);X.restore();
  X.strokeStyle='rgba(240,246,250,.8)';X.lineWidth=6;X.beginPath();for(let q=-size*.35;q<=size*.5;q+=8)X.lineTo(q,by+8+Math.sin(q*.045+ph*1.6)*11);X.stroke()}
 SPOTS.forEach(([f,y],n)=>{layer(1);X.translate(0,bobY);cloud(x0+W*f,y+62*.44/.6+(live&&n===spot&&k>=1?18*Math.max(0,1-(T-leapT-.55)/.3):0)+(still?0:Math.sin(T*2+n)*6),.85)});
 const [af,ay]=SPOTS[spotFrom],[bf,byy]=SPOTS[spot],e=ease(k),fx=W*(af+(bf-af)*e),fy=ay+(byy-ay)*e-230*Math.sin(Math.PI*k);
 actor(mek,fx,fy+(MEK_FEET-640)*0,.44);}

/* S15: each throw slices a strip out of the sky, which flutters down into the sea */
function slice(){if(cuts.length<3)cuts.push({t:T+(still?0:WIND+.45),k:cuts.length})}
function drawCuts(x0){for(const c of cuts){const u=still?9:T-c.t;if(u<0)continue;const cx=x0+W*[.5,.37,.63][c.k],cy=[300,410,250][c.k],turn=[-.06,.1,.03][c.k];
 const path=()=>{X.beginPath();for(let j=0;j<=10;j++)X.lineTo(-210+42*j,-34*Math.sin(Math.PI*j/10)+(rnd(j+c.k*20)-.5)*12);for(let j=10;j>=0;j--)X.lineTo(-210+42*j,26*Math.sin(Math.PI*j/10)+(rnd(j+c.k*20+40)-.5)*12);X.closePath()};
 layer(1);X.translate(cx,cy+bobY);X.rotate(turn);
 if(u<.25){X.strokeStyle='#fff6d8';X.lineWidth=7;X.shadowColor='#ffd45a';X.shadowBlur=18*V.s;X.beginPath();X.moveTo(-210,0);X.lineTo(-210+420*u/.25,0);X.stroke();continue}
 X.save();path();X.fillStyle='#24202b';X.fill();X.strokeStyle='#efe4c4';X.lineWidth=6;X.stroke();X.restore();
 const f=u-.25,fall=Math.min(770-cy,70*f+110*f*f),sunk=clamp((70*f+110*f*f-(770-cy))/160);if(sunk>=1)continue;
 layer(1);X.translate(cx+Math.sin(f*3.4)*90*Math.min(1,f),cy+bobY+fall+sunk*60);X.rotate(turn+Math.sin(f*2.8)*.5);X.globalAlpha=1-sunk;
 X.save();path();X.shadowColor='rgba(41,37,30,.6)';X.shadowBlur=10*V.s;X.shadowOffsetY=10*V.s;X.fillStyle='#dccda6';X.fill();X.shadowColor='transparent';X.clip();X.globalCompositeOperation='multiply';X.globalAlpha=.6*(1-sunk);X.drawImage(img.sky,300+c.k*500,200,420,70,-210,-36,420,72);X.restore();
 path();X.strokeStyle='#fffaf0';X.lineWidth=3;X.stroke();
 if(sunk>0){layer(1);X.strokeStyle=`rgba(240,246,250,${1-sunk})`;X.lineWidth=5;for(const r of [1,1.7]){X.beginPath();X.ellipse(cx,780+bobY,80*r*(.4+sunk),22*r*(.4+sunk),0,0,7);X.stroke()}}
 X.globalAlpha=1}}

/* S17: before the downpour, single fat drops that leave dark spots on the paper */
const rainRamp=()=>page!==7||still?1:wetAt===null?0:clamp((T-wetAt-2.4)/1.6);
function spots(){if(page!==7||still||wetAt===null||walk)return;const u=T-wetAt;if(u>7)return;X.setTransform(view());const fade=1-clamp((u-4.5)/2.5);
 for(let i=0;i<60;i++){const at=.35+2.5*Math.pow(rnd(i+200),.65),x=rnd(i+11)*W,y=rnd(i+31)*H*.93+30;if(u<at-.35)continue;
  if(u<at){const dy=(at-u)/.35*460;X.fillStyle='rgba(226,238,246,.9)';X.beginPath();X.moveTo(x,y-dy-34);X.quadraticCurveTo(x+14,y-dy,x,y-dy+4);X.quadraticCurveTo(x-14,y-dy,x,y-dy-34);X.fill();continue}
  const r=(13+rnd(i+30)*27)*Math.min(1,(u-at)/.18);X.globalCompositeOperation='multiply';X.fillStyle=`rgba(92,74,52,${.55*fade})`;X.beginPath();
  for(let j=0;j<=12;j++){const a=j/12*6.283,q=r*(.75+rnd(i*13+j%12)*.5);X[j?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*.8*Math.sin(a))}X.fill();X.globalCompositeOperation='source-over';
  if(u-at<.35){X.strokeStyle=`rgba(240,246,250,${1-(u-at)/.35})`;X.lineWidth=3;X.beginPath();X.ellipse(x,y,r+(u-at)*110,(r+(u-at)*110)*.5,0,0,7);X.stroke()}}}

/* S22: the camera pulls back to the whole wall, then the theatre returns for a curtain call */
function startEnd(){mode='end';endT=0;rainSound(0);calm();flash=0;lacqAt=-9;thrown=-1;
 const keep=[cam,page,line,night];panels=PAGES.map((p,i)=>{cam=p.cam;page=i;line=p.lines.length-1;night=nightFor(i,line);drawWall();const c=document.createElement('canvas');c.height=270;c.width=Math.round(270*W/H);
  c.getContext('2d').drawImage(cv,V.x,V.y,W*V.s,H*V.s,0,0,c.width,c.height);return c});[cam,page,line,night]=keep}
/* a puppet's size and foot, measured from the painted parts of its pieces */
const painted={};
function corners(n){if(painted[n])return painted[n];const im=img[n];let a=1e9,b=1e9,c=0,d=0;solid(n,0,0);const al=alpha[n];
 for(let y=0;y<al.height;y+=2)for(let x=0;x<al.width;x+=2)if(al.data[(y*al.width+x)*4+3]>120){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
 return painted[n]=[[a,b],[c,b],[a,d],[c,d]]}
function extent(pu){pu.base=new DOMMatrix();const M=pu.matrices();let a=1e9,b=1e9,c=-1e9,d=-1e9;
 for(const o of pu.order){const n=[].concat(o)[0];if(!n)continue;for(const [x,y] of corners(pu.p[n].im)){const q=M[n].transformPoint({x,y});a=Math.min(a,q.x);b=Math.min(b,q.y);c=Math.max(c,q.x);d=Math.max(d,q.y)}}
 return {cx:(a+c)/2,foot:d,h:d-b}}
function drawEnd(){const T0=still?40:endT;
 if(T0<NIGHT){X.save();drawNight(T0);X.restore();return}
 const t=T0-NIGHT;dark();X.save();X.beginPath();X.rect(0,0,W,H);X.clip();
 if(t<5){ /* the wall, as rows of panels in gold frames */
  const pw=(W-60-3*18)/4,ph=pw*H/W,rows=[4,3,3],y0=(H-3*ph-2*22)/2,R=[];
  rows.forEach((n,r)=>{for(let k=0;k<n;k++)R.push([(W-n*pw-(n-1)*18)/2+k*(pw+18),y0+r*(ph+22)])});
  const e=ease(clamp((t-.3)/2.4)),[lx,ly]=R[9],s0=W/pw,s=Math.pow(s0,1-e);
  X.translate(-lx*s0*(1-e)*(s/s0),-ly*s0*(1-e)*(s/s0));X.scale(s,s);
  R.forEach(([x,y],i)=>{X.drawImage(panels[i],x,y,pw,ph);if(i===9){X.fillStyle=`rgba(22,28,60,${.72*(1-e)})`;X.fillRect(x,y,pw,ph)}
   const lit=t>2.8?Math.max(0,1-Math.abs(t-2.9-i*.16)*4):0;X.strokeStyle=lit?'#fff0ae':'#c9972f';X.lineWidth=3+5*lit;X.strokeRect(x,y,pw,ph)})}
 /* the curtain call: first a flat page, then the opening run backwards. The view pulls back onto the book,
    the cast bow twice, the pieces lie down and the cover closes. */
 const a=clamp((t-4.4)/.5),u=t-5.2;
 if(a>0){X.setTransform(view());X.globalAlpha=a;X.fillStyle='#0d0a08';X.fillRect(0,0,W,H);Popup.flatCurtain();X.globalAlpha=1}
 if(u<0)Popup.show(null);
 else{const at=u<BACK?Popup.END-(Popup.END-STAND)*u/BACK:u<BACK+BOWS?STAND:Math.max(SHUTAT,STAND-(STAND-SHUTAT)*(u-BACK-BOWS)/FOLD),
   v=u-BACK,b=ease(bell(v,.2,.65,1,1.45))+ease(bell(v,1.75,2.2,2.55,3));
  Popup.show(at,{b:Math.round(b*30)/30,u:v>0&&at>5?v:-1})}
 X.restore()}
