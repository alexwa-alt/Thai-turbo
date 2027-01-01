/* The way in: a folding manuscript on a table, its spine across the screen. The title writes itself on the
   cover, the cover swings over to become the far page, and page one stands up out of the book in torn-edged
   pieces, each glued inside the pages. The view pushes in until the pieces settle into page one, and the
   real page (the canvas underneath) spreads out over the book from the middle.
   It is drawn with CSS 3D in its own layer, from the same art and drawing code as the page. */
const Popup=(()=>{
const P=480,BOOK_W=1640,F=800,PW=1950,C=1500/PW,Y0=450-450*C,END=15.4,Z=[-290,-160,-30,130,300];
const slow=t=>t*t*t*(t*(t*6-15)+10),spr=t=>1+2.2*(t-1)**3+1.2*(t-1)**2,mix=(a,b,k)=>a+(b-a)*k;
let root,under,view2,floor,world,pages,cover,lining,cards=[],stormW=0,paintSky;
const div=(id,into)=>{const e=document.createElement('div');e.id=id;into.append(e);return e};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const put=(e,w,h,into=world)=>{e.style.width=w+'px';e.style.height=h+'px';into.append(e);return e};
const at3=(e,x,y,z,rest='')=>e.style.transform=`translate3d(${x}px,${y}px,${z}px) ${rest}`;

/* ---- the pieces, cut from page one ---- */
function cutPieces(){
 const keep={X,V,W,cam,farAt,popM};stormW=W;V={s:1,x:0,y:0};W=PW;cam=0;popM=null;farAt=-99;
 /* a ragged, torn-paper outline through the given corners */
 const torn=(pts,step,rough)=>{X.beginPath();let k=0;pts.forEach(([x,y],i)=>{const [a,b]=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(a-x,b-y)/step));
   for(let j=0;j<n;j++){const q=j/n;k++;X[k>1?'lineTo':'moveTo'](x+(a-x)*q+(rnd(k*7+3)-.5)*rough*2,y+(b-y)*q+(rnd(k*11+5)-.5)*rough*2)}});X.closePath()};
 /* where a piece's art starts, and how wide its foot is, so it can be glued down */
 const measure=(c,foot)=>{const d=c.getContext('2d').getImageData(0,0,PW,foot).data,on=(x,y)=>d[(y*PW+x)*4+3]>120;let top=0,l=PW,r=0,low=foot-1;
   find:for(;top<foot;top++)for(let x=0;x<PW;x+=3)if(on(x,top))break find;
   for(;low>0;low--){let n=0;for(let x=0;x<PW;x+=3)if(on(x,low))n++;if(n>12)break}
   for(let y=low-14;y<=low;y++)for(let x=0;x<PW;x+=2)if(on(x,y)){l=Math.min(l,x);r=Math.max(r,x)}
   return {top,l,r,low}};
 const card=(foot,depth,paint,clip,c=canvas(PW,foot))=>{X=c.getContext('2d');X.setTransform(1,0,0,1,0,0);
   if(clip){clip();X.save();X.shadowColor='rgba(20,12,6,.6)';X.shadowBlur=16;X.shadowOffsetY=6;X.fillStyle='#d9c79d';X.fill();X.restore();X.save();X.clip();paint();X.restore();
     clip();X.strokeStyle='#f1e6c6';X.lineWidth=7;X.lineJoin='round';X.stroke()}else{X.save();paint();X.restore()}
   return {c,foot,depth,...measure(c,foot)}};
 const skyline=()=>torn([[90,700],[60,520],[100,400],[190,345],[260,250],[380,240],[450,150],[590,140],[690,75],[830,95],[930,40],[1080,60],[1180,30],[1330,75],[1430,70],[1650,60],[1780,110],[1890,250],[1860,400],[1900,560],[1830,700]],30,13);
 /* the far storm hangs where this screen's page one has it */
 const storm=()=>{X.drawImage(img.sky,0,0,3600,900);const w=W;W=stormW;farStorm();W=w};
 const sky=card(700,0,storm,
   skyline);
 const sea=card(770,1,()=>{prop('rockTall',1260,668,190);prop('spire',1310,505,150);
   X.save();torn([[20,470],[600,470],[1200,470],[1930,470],[1895,650],[1830,760],[975,770],[110,760],[45,650]],36,9);X.clip();X.drawImage(img.sea,-60,528,390*img.sea.width/img.sea.height,390);X.restore();prop('boat',1390,626,190)});
 /* each on its own, so that each stands on the page at its own foot */
 const plants=[['banana',-30,710,400],['bamboo',430,700,350],['house',60,722,440],['palm',1010,760,470]].map(a=>card(a[2],2,()=>prop(...a)));
 const family=card(840,3,()=>{const bank=()=>torn([[40,840],[20,760],[90,705],[250,690],[430,682],[610,702],[780,712],[950,704],[1100,728],[1230,775],[1290,840]],28,7);
   bank();X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14;X.fillStyle='#8b6a43';X.fill();X.restore();X.save();X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100,660,1450,300);X.restore();
   prop('jar',65,800,120);prop('shrub',1040,800,105);for(const pu of [gran,child]){pu.base=new DOMMatrix();pu.draw()}});
 const front=[()=>{prop('riceShort',-40,915,130);prop('fence',130,915,110)},()=>prop('riceTall',1110,915,230)].map(f=>card(915,4,f));
 ({X,V,W,cam,farAt,popM}=keep);
 paintSky=()=>{const now={X,V,W,cam,farAt,popM};stormW=W;V={s:1,x:0,y:0};W=PW;cam=0;popM=null;farAt=-99;sky.c.getContext('2d').clearRect(0,0,PW,700);card(700,0,storm,skyline,sky.c);({X,V,W,cam,farAt,popM}=now)};
 return [sky,sea,...plants,family,...front]}

/* one page, with the crease along its top edge; the far page is its mirror image */
function page(c){const g=c.getContext('2d'),w=BOOK_W,h=P,box=(i,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(i,0,w-2*i,h-i,[0,0,14,14]);g.fill()},paper=img.mbOpen;
 box(0,'#1b1310');[[20,'#b39a6e'],[25,'#ead9b4'],[30,'#a88f66'],[35,'#e6d3ac'],[41,'#9c845e']].forEach(([i,col])=>box(i,col));
 g.save();g.beginPath();g.roundRect(44,0,w-88,h-44,[0,0,10,10]);g.clip();
 g.drawImage(paper,paper.naturalWidth*.56,paper.naturalHeight*.12,paper.naturalWidth*.36,paper.naturalHeight*.72,44,0,w-88,h-44);
 const q=g.createLinearGradient(0,0,0,90);q.addColorStop(0,'#5a3c1ecc');q.addColorStop(.25,'#7a5a3455');q.addColorStop(1,'#7a5a3400');g.fillStyle=q;g.fillRect(0,0,w,90);g.restore();
 g.fillStyle='#4a321c';g.fillRect(44,0,w-88,3);return c}

function build(){
 root=document.createElement('div');root.id='popup';root.hidden=true;cv.after(root);
 under=div('pu',root);floor=div('pf',under);view2=div('pv',root);world=div('pw',view2);
 pages=put(page(canvas(BOOK_W,P)),BOOK_W,P,floor);cover=put(canvas(BOOK_W,P),BOOK_W,P,floor);lining=put(page(canvas(BOOK_W,P)),BOOK_W,P,floor);
 cards=cutPieces().map((l,n)=>{const shade=canvas(PW/4,Math.ceil(l.foot/4));shade.getContext('2d').drawImage(l.c,0,0,PW/4,l.foot/4);put(shade,PW*C,l.foot*C);put(l.c,PW*C,l.foot*C);
  l.c.style.transformOrigin=shade.style.transformOrigin=`50% ${l.low*C}px`;const tab=put(document.createElement('div'),(l.r-l.l)*C,18);tab.className='tab';return {...l,n,card:l.c,shade,tab}})}

/* the title writes itself on the lacquer, drawn by a fork of lightning */
function title(t){const g=cover.getContext('2d'),w=cover.width,h=cover.height;g.clearRect(0,0,w,h);g.drawImage(img.mbCover,0,0,w,h);
 const u=t-.7,p=still?1:clamp(u/1.6);if(u<0&&!still)return;const cx=w/2,cy=h*.4,gold=(y,s)=>{const q=g.createLinearGradient(0,y-s/2,0,y+s/2);q.addColorStop(.15,'#fff4b8');q.addColorStop(.55,'#e4ab35');q.addColorStop(.9,'#ffd873');return q};
 g.save();g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ffcc55';
 g.save();g.beginPath();g.rect(cx-w*.33,0,w*.66*p,h);g.clip();g.fillStyle=gold(cy-50,112);g.font='700 96px Charm,Mali,serif';g.shadowBlur=p<1?30:12;g.fillText('เมขลากับรามสูร',cx,cy-50,w*.62);g.restore();
 g.shadowBlur=6;[['Mêek-kà-lǎa gàb Raam-má-sǔun','700 52px Charm,Mali,serif',34,1.6],['Mekhala and Ramasun','400 42px Mali,cursive',84,2]].forEach(([s,f,dy,at])=>{const a=still?1:clamp((u-at)/.4);if(a<=0)return;g.globalAlpha=a;g.fillStyle=gold(cy+dy,52);g.font=f;g.fillText(s,cx,cy+dy,w*.62);g.globalAlpha=1});
 if(p>0&&p<1){const x=cx-w*.33+w*.66*p,y=cy-50,step=Math.floor(t*18);g.strokeStyle='#fffbe6';g.lineJoin='round';g.lineWidth=7;g.shadowColor='#ffd45a';g.shadowBlur=30;g.beginPath();for(let j=0;j<=7;j++){const q=j/7;g[j?'lineTo':'moveTo'](x+(rnd(step+j)-.5)*55*(1-q*.4),y*q)}g.stroke()}
 g.restore()}

/* the opening at t seconds; null takes it away */
function show(t){if(!root)return;root.hidden=t===null;if(t===null){if(cv.style.transform)cv.style.transform='';return}
 if(W!==stormW)paintSky();   // the screen changed shape
 const land=ease(clamp(t/.6)),open=ease(clamp((t-3.6)/1.3)),settle=ease(clamp((t-4.2)/3.6)),flat=slow(clamp((t-8.6)/3.6)),push=slow(clamp((t-9)/6.2)),g=1-flat;
 /* the eye starts high over the closed book and sinks as the scene stands up; the pieces end level, the book stays a little tilted */
 const pitch=mix(mix(52,25,settle),0,flat),lift=mix(mix(-250,-120,settle),0,flat),away=mix(mix(-330,-440,settle),0,flat)-(1-land)*300;
 const place=p=>`translate3d(0,${lift}px,${away}px) rotateX(${-p}deg) translateZ(${-P/2*(1-open)}px)`;   // shut, the book is only the near page
 world.style.transform=place(pitch);floor.style.transform=place(mix(mix(52,25,settle),18,flat));
 /* one long push in that ends framed exactly as the canvas frames page one */
 const fit=Math.min(innerWidth/1600,innerHeight/900),fill=Math.min(innerWidth/W,innerHeight/900),zoom=mix(.9,1,push)*mix(1,fill/fit/C,push);
 under.style.transform=view2.style.transform=`translateX(${push*(PW/2-W/2)*fill}px) scale(${fit*zoom})`;
 /* the page underneath is held to the same framing while it shows through, so the two never slip */
 const ratio=fit*zoom*C/fill;cv.style.transform=push<1?`translateX(${(PW/2-W/2)*fill*(push-ratio)}px) scale(${ratio})`:'';
 at3(pages,800-BOOK_W/2,F+4-P,P,'rotateX(90deg)');
 /* the cover lies on the near page and swings up and over the spine to become the far page */
 const a=mix(90,270,open);for(const [e,turn] of [[cover,''],[lining,' rotateY(180deg)']])at3(e,800-BOOK_W/2,F-6+6*open,0,`rotateX(${a}deg)${turn}`);
 title(t);
 /* nothing rises until the cover is flat; lying down, a piece is foreshortened so it never reaches past the page */
 for(const c of cards){const d=c.depth,u=clamp(t-5-d*.34),up=still?1:u<=0?0:spr(u),lie=90*(1-up),y=mix(Y0,F-c.low*C,g),z=Z[d]*g,
   tall=(c.low-c.top)*C,room=Z[d]+P-50,sy=Math.min(1,room/Math.max(1,tall*Math.sin(lie*Math.PI/180)));
  c.card.style.display=c.shade.style.display=c.tab.style.display=u>0||still?'':'none';
  at3(c.card,800-PW*C/2,y,z+c.n*.4,`rotateX(${lie}deg) scaleY(${sy})`);
  at3(c.tab,800-PW*C/2+c.l*C,y+c.low*C-1,z,'rotateX(90deg)');c.tab.style.opacity=clamp(u*3)*clamp(1-(flat-.6)*2.5);
  /* pieces further back are dimmer and cooler */
  const far=(2-Math.min(2,d))*g;c.card.style.filter=`brightness(${(1-.09*far)*(.55+.45*clamp(u*1.4))}) saturate(${1-.08*far})`;
  at3(c.shade,800-PW*C/2,y+2*g,z,`rotateX(90deg) skewX(-14deg) scaleY(${Math.min(mix(.6,.22,clamp(up)),room/Math.max(1,tall))})`);c.shade.style.opacity=.42*g*clamp(u*2)}
 /* then the real page, underneath, shows through from the middle out */
 const op=slow(clamp((t-11.6)/3)),r=mix(35,131,slow(clamp((t-12)/3.4))),m=op<=0?'':`radial-gradient(ellipse farthest-corner at 50% 55%,rgba(0,0,0,${1-op}) ${r-30}%,#000 ${r}%)`;
 root.style.maskImage=m;root.style.webkitMaskImage=m}
return {build,show,END,REVEAL:11.6}})();
