/* Six moments of wonder on top of the book: clouds under her feet, the torn sky, the chase,
   the sliced sky, the first fat drops, and the curtain call. Only definitions here: book.js runs them. */
let puffs=[],puffK=0,tornAt=null,run=0,runSpeed=0,spot=2,spotFrom=2,leapT=-9,leapt=false,cuts=[],wetAt=null,endT=0,panels=[];
function resetWonder(){puffs=[];tornAt=null;spot=spotFrom=2;leapT=-9;leapt=false;cuts=[];wetAt=null;endT=0;panels=[]}
/* called when a line starts */
function wonderLine(){
 if(page<2)tornAt=null;else if(tornAt===null)tornAt=page===2?T:-9;
 if(page<6)cuts=[];
 if(page<7)wetAt=null;else if(wetAt===null)wetAt=page===7&&line===0?T:-9}
function wonderTick(dt){
 runSpeed+=((page===4&&mode==='book'&&!walk&&!still?1:0)-runSpeed)*Math.min(1,dt*2);run+=runSpeed*dt*620;
 if(mode==='end'){endT+=dt;if((endT>SHUT||still)&&$('end').hidden)$('end').hidden=false}}

/* S5: a little cloud pops open for each dance step */
function puff(){const im=img[mek.p.shinA.im],f=mek.point('shinA',im.width*.5,im.height*.95),k=puffK++;
 puffs.push({x:f.x+cam+[-330,270,-250,340][k%4],y:f.y+[-10,-90,50,-20][k%4],t:T});if(puffs.length>6)puffs.shift()}
function drawPuffs(){for(const p of puffs){const u=T-p.t;if(u>3.4)continue;
 const s=u<.25?u/.25*1.25:u<.45?1.25-.25*(u-.25)/.2:u>2.8?(3.4-u)/.6:1;layer(1);X.translate(0,bobY);if(s>.05)cloud(p.x,p.y,.52*s);
 if(u<.5){X.strokeStyle=`rgba(255,246,214,${1-u/.5})`;X.lineWidth=5;X.lineCap='round';for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6,r=60+u*150;X.beginPath();X.moveTo(p.x+r*Math.cos(a),p.y+r*.6*Math.sin(a));X.lineTo(p.x+(r+26)*Math.cos(a),p.y+(r+26)*.6*Math.sin(a));X.stroke()}}}}

/* S8: the sky rips open and he steps out; it stays torn. Returns how far out he is, 0 to 1 */
const RAM_AT=[.82,990];
function swingPose(u){const up=ease(clamp(u/.45)),cut=clamp((u-.6)/.25)**2,home=ease(clamp((u-1.7)/.6)),d=Math.PI/180;
 return {upperA:(45*up-120*cut)*(1-home)*d,foreA:-40*cut*(1-home)*d,torso:(6*up-14*cut)*(1-home)*d}}
const setGoals=p=>{for(const n in p){const q=ram.p[n];q.goal=p[n];q.a=q.v=0}};
/* where the blade goes, on the wall */
function bladePath(x0){const keep=ram.base,was=['upperA','foreA','torso'].map(n=>[ram.p[n],{...ram.p[n]}]);   // its swing must survive being measured
 put(ram,x0+W*RAM_AT[0]-cam,RAM_AT[1],.55,false,RAM_FEET);const g=onSheet('r_axe',1697,505);
 const pts=Array.from({length:15},(_,j)=>{setGoals(swingPose(.6+.25*Math.sqrt(j/14)));const q=ram.point('axe',g[0],g[1]-200);return [q.x+cam,q.y]});
 for(const [p,{goal,a,v}] of was)Object.assign(p,{goal,a,v});ram.base=keep;return pts}
/* seconds since he arrived; draws the cut sky behind him */
function tear(x0){if(tornAt===null)return -1;const u=still?9:T-tornAt;if(u<2.3)setGoals(swingPose(u));
 const cut=clamp((u-.6)/.25)**2;if(cut<=0)return u;
 const slash=bladePath(x0),open=spring(clamp((u-.9)/.7)),cx=x0+W*RAM_AT[0],top=250,h=560,wide=360;layer(1);X.translate(0,bobY);
 const side=d=>slash.map(([sx,sy],j)=>{const t=j/14,hx=cx+d*(wide/2*Math.pow(Math.sin(Math.PI*(.04+.92*t)),.6)+(rnd(j*2+d)-.5)*46),hy=top+h*t;return [sx+(hx-sx)*open,sy+(hy-sy)*open+(rnd(j+d*7)-.5)*14]});
 const L=side(-1),R=side(1),n=Math.max(2,Math.ceil(cut*15)),path=()=>{X.beginPath();[...L.slice(0,n),...R.slice(0,n).reverse()].forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](x,y));X.closePath()};
 X.save();path();X.fillStyle='#231f2b';X.fill();X.clip();X.globalCompositeOperation='screen';X.globalAlpha=.35;X.drawImage(img.sky,img.sky.width*.6,0,img.sky.width*.2,img.sky.height,cx-wide/2,top,wide,h);X.globalAlpha=1;
 const g=X.createRadialGradient(cx,top+h*.55,10,cx,top+h*.55,h*.55);g.addColorStop(0,`rgba(255,190,90,${(.75-.4*clamp((u-1.9)/1.5))*clamp(open)})`);g.addColorStop(1,'rgba(255,190,90,0)');X.fillStyle=g;X.fillRect(cx-wide,top,2*wide,h);X.restore();
 X.save();path();X.strokeStyle='#efe4c4';X.lineWidth=10;X.lineJoin='bevel';X.shadowColor='rgba(41,37,30,.6)';X.shadowBlur=12*V.s;X.shadowOffsetY=6*V.s;X.stroke();
 if(u<1.15){ /* the blade's bright wake */
  X.globalAlpha=1-clamp((u-.85)/.3);X.strokeStyle='#fff6d8';X.lineWidth=16;X.lineCap='round';X.shadowColor='#ffd45a';X.shadowBlur=24*V.s;X.beginPath();slash.slice(0,n).forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](x,y));X.stroke();X.globalAlpha=1;X.shadowColor='rgba(41,37,30,.6)';X.shadowBlur=12*V.s}
 /* flaps of torn paper curling outwards */
 for(const [pts,d] of [[L,-1],[R,1]])for(const j of [2,6,10]){const [ax,ay]=pts[j],[bx,by]=pts[j+3],k=clamp((u-1.1-rnd(j+d)*.3)/.5);if(k<=0)continue;
  X.beginPath();X.moveTo(ax,ay);X.quadraticCurveTo(ax+d*(44+rnd(j)*36)*k,(ay+by)/2-24,ax+d*(30+rnd(j+5)*44)*k,by+4);X.lineTo(bx,by);X.closePath();X.fillStyle=j%4?'#d9c79d':'#c9b182';X.fill()}
 X.restore();
 return u}
const spring=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;

/* S11: the chase. The sea races (see scenery), scraps of wind stream past, the boat pitches, and a swipe makes her leap */
const SPOTS=[[.55,760],[.71,640],[.86,735]];
function leapNow(){if(page!==4||T-leapT<.55)return;spotFrom=spot;spot=(spot+1)%3;leapT=T;if(mode==='book')leapt=true;
 mek.pose({thighA:-40,shinA:45,thighB:34,shinB:30,upperA:40,upperB:-28,torso:10})}
function chase(x0,i){const live=i===page,k=live?clamp((T-leapT)/.55):1;
 layer(1);X.translate(x0,bobY);
 if(live&&runSpeed>.05){X.lineCap='round';for(let n=0;n<22;n++){const x=(((rnd(n)*2600-run*(1.2+rnd(n+1)*1.4))%2200)+2200)%2200-300,y=110+rnd(n+2)*620,len=90+rnd(n+3)*220;
   X.strokeStyle=`rgba(246,240,222,${(.25+rnd(n+4)*.4)*runSpeed})`;X.lineWidth=3+rnd(n+5)*7;X.beginPath();X.moveTo(x,y);X.bezierCurveTo(x+len*.3,y-14,x+len*.6,y+14,x+len,y-4);X.stroke()}}
 /* her boat, thrown about: a wavy waterline hides the hull as it rises and falls */
 const pitch=still?0:Math.sin(T*3.1),by=812+(still?0:Math.sin(T*2.3)*34);X.save();X.beginPath();X.moveTo(W*.2,500);X.lineTo(W*.52,500);
 for(let x=W*.52;x>=W*.2;x-=8)X.lineTo(x,826+Math.sin(x*.045+(still?0:T*5))*11);X.clip();X.translate(W*.36,by);X.rotate(pitch*.22);prop('boat',-95,8,205);X.restore();
 X.strokeStyle='rgba(240,246,250,.8)';X.lineWidth=6;X.beginPath();for(let x=W*.3;x<=W*.43;x+=8)X.lineTo(x,828+Math.sin(x*.045+(still?0:T*5))*11);X.stroke();
 SPOTS.forEach(([f,y],n)=>{layer(1);X.translate(0,bobY);cloud(x0+W*f,y+62*.44/.6+(live&&n===spot&&k>=1?18*Math.max(0,1-(T-leapT-.55)/.3):0)+(still?0:Math.sin(T*2+n)*6),.85)});
 const [af,ay]=SPOTS[spotFrom],[bf,byy]=SPOTS[spot],e=ease(k),fx=W*(af+(bf-af)*e),fy=ay+(byy-ay)*e-230*Math.sin(Math.PI*k);
 actor(mek,fx,fy+(MEK_FEET-640)*0,.44);
 if(live&&!leapt&&!still&&mode==='book'){layer(1);X.translate(x0+W*.71,852+Math.sin(T*4)*5);X.fillStyle='#e9dcb6';X.shadowColor='#0007';X.shadowBlur=8*V.s;X.beginPath();X.roundRect(-150,-30,300,54,27);X.fill();X.shadowColor='transparent';
  X.fillStyle='#3a2b1c';X.font='700 28px Mali,cursive';X.textAlign='center';X.textBaseline='middle';X.fillText('Swipe to leap  ➝',0,-2);X.textAlign='start';X.textBaseline='alphabetic'}}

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
 const keep=[cam,page,line];panels=PAGES.map((p,i)=>{cam=p.cam;page=i;line=p.lines.length-1;drawWall();const c=document.createElement('canvas');c.height=270;c.width=Math.round(270*W/H);
  c.getContext('2d').drawImage(cv,V.x,V.y,W*V.s,H*V.s,0,0,c.width,c.height);return c});[cam,page,line]=keep}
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
 const a=clamp((t-4.4)/.6),folding=t-FOLD;
 if(a>0){X.setTransform(view());X.globalAlpha=a;X.fillStyle='#0d0a08';X.fillRect(0,0,W,H);
  if(folding<0){const o=opening();X.drawImage(stageCard(),o.x,o.y,o.w,o.h);
   /* humans at the back of the boards, then the two from the sky out in front */
   const back=o.y+o.h*.89,front=o.y+o.h*.958;
   [[man,.22,.31,back,0],[woman,.31,.30,back,1],[child,.705,.20,back,4],[gran,.79,.24,back,5],[mek,.42,.52,front,2],[ram,.575,.53,front,3]].forEach(([pu,f,h,floor,i])=>{
    const p=clamp((t-5-i*.22)/.6);if(p<=0)return;pu.fold=0;const m=extent(pu),s=h*o.h/m.h,x=o.x+o.w*f;
    pu.base=new DOMMatrix().translate(x,floor+(1-spring(p))*o.h*.5).scale(s).translate(-m.cx,-m.foot);
    pu.fold=ease(bell(t,7,7.45,7.8,8.25))+ease(bell(t,8.45,8.9,9.25,9.7));
    X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,floor+14);X.clip();
    if(p>=1){X.fillStyle='rgba(20,10,4,.38)';X.beginPath();X.ellipse(x,floor,h*o.h*.2,h*o.h*.035,0,0,7);X.fill()}
    pu.draw();X.restore();pu.fold=0})}
  else{ /* E3: back down into the book, which shuts */
   const near=1-ease(clamp(folding/.6)),up=1-ease(clamp((folding-.55)/.6));
   book(1-ease(clamp((folding-1.15)/.8)),near*H*.55-ease(clamp((folding-1.15)/.8))*H*.24);standing(up,near)}
  /* gold paper falls */
  if(t>7.2&&folding<1.2){X.setTransform(view());X.globalAlpha=1-clamp((folding-.4)/.8);for(let i=0;i<90;i++){const u=(t-7.2)*(.18+rnd(i)*.16)+rnd(i+1)*.9-.9;if(u<0||u>1)continue;const x=rnd(i+2)*W+Math.sin(t*2+i)*30,y=u*H*.9;
    X.save();X.translate(x,y);X.rotate(t*3+i);X.scale(1,Math.cos(t*5+i));X.fillStyle=i%3?'#e8b444':'#fff0ae';X.fillRect(-9,-5,18,10);X.restore()}}
  X.globalAlpha=1}
 X.restore()}
