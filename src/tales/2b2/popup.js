/* The way in and the way out: a folding manuscript on a table, its spine across the screen. The title writes itself on the
   cover, the cover swings over to become the far page, and page one stands up out of the book in torn-edged
   pieces, each glued inside the pages. The view pushes in until the pieces settle into page one, and the
   real page (the canvas underneath) spreads out over the book from the middle.
   At the end the house goes black and the lights come up on the open book. Mekhala stands up alone, her crystal turns
   everything to blinding gold, and when it fades the whole cast are on the book. They bow and it folds shut.
   It is drawn with CSS 3D in its own layer, from the same art and drawing code as the page. */
const Popup=(()=>{
const P=480,BOOK_W=1640,F=800,PW=1950,C=1500/PW,Y0=450-450*C,END=15.4,Z=[-290,-160,-30,130,300];
const slow=t=>t*t*t*(t*(t*6-15)+10),spr=t=>1+2.2*(t-1)**3+1.2*(t-1)**2,mix=(a,b,k)=>a+(b-a)*k;
let root,under,view2,floor,world,pages,cover,lining,cards=[],stormW=0,endCards=[],endW=0,light,mark,gem,bow=-1,titled=-1,U=1,R=1,S=1,sized='';
const LIGHTS=2.4,RISE=2.5,GOLD=4,PEAK=6,BOW=8.4,FOLDAT=11.8,LENGTH=16.4;
const div=(id,into)=>{const e=document.createElement('div');e.id='pt-'+id;into.append(e);return e};
/* a phone runs out of memory easily, so everything is made no bigger than the screen can show:
   U is CSS pixels per stage unit, R the pieces' resolution per page pixel, S the book's per stage unit */
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const put=(e,w,h,into=world)=>{e.style.width=w*U+'px';e.style.height=h*U+'px';into.append(e);return e};
const at3=(e,x,y,z,rest='')=>e.style.transform=`translate3d(${x*U}px,${y*U}px,${z*U}px) ${rest}`;

/* ---- the pieces, cut from page one ---- */
/* paint into a card the way the book paints its page, no camera; (x0,y0) is the page point at its corner */
function onCard(c,x0,y0,paint){const now={X,V,W,cam,farAt,popM};X=c.getContext('2d');V={s:R,x:-x0*R,y:-y0*R};X.setTransform(R,0,0,R,V.x,V.y);W=PW;cam=0;popM=null;farAt=-99;X.save();paint();X.restore();({X,V,W,cam,farAt,popM}=now)}
/* a ragged, torn-paper outline through the given corners */
const torn=(pts,step,rough)=>{X.beginPath();let k=0;pts.forEach(([x,y],i)=>{const [a,b]=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(a-x,b-y)/step));
  for(let j=0;j<n;j++){const q=j/n;k++;X[k>1?'lineTo':'moveTo'](x+(a-x)*q+(rnd(k*7+3)-.5)*rough*2,y+(b-y)*q+(rnd(k*11+5)-.5)*rough*2)}});X.closePath()};
const SKYLINE=[[90,700],[60,520],[100,400],[190,345],[260,250],[380,240],[450,150],[590,140],[690,75],[830,95],[930,40],[1080,60],[1180,30],[1330,75],[1430,70],[1650,60],[1780,110],[1890,250],[1860,400],[1900,560],[1830,700]];
const skyline=()=>torn(SKYLINE,30,13);
/* paint a piece full size once, trim it to its art, and note where it starts and how wide its foot is */
function card(foot,depth,paint,clip){
 const draw=()=>{if(clip){clip();X.save();X.shadowColor='rgba(20,12,6,.6)';X.shadowBlur=16*R;X.shadowOffsetY=6*R;X.fillStyle='#d9c79d';X.fill();X.restore();X.save();X.clip();paint();X.restore();
    clip();X.strokeStyle='#f1e6c6';X.lineWidth=7;X.lineJoin='round';X.stroke()}else paint()};
 const full=canvas(PW*R,foot*R);onCard(full,0,0,draw);
 const w=full.width,h=full.height,d=full.getContext('2d').getImageData(0,0,w,h).data,al=(x,y)=>d[(y*w+x)*4+3];
 let a=w,b=h,z=0,top=h,l=w,r=0,low=h-1;
 for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const v=al(x,y);if(v<9)continue;a=Math.min(a,x);z=Math.max(z,x);b=Math.min(b,y);if(v>120)top=Math.min(top,y)}
 for(;low>0;low--){let n=0;for(let x=0;x<w;x+=2)if(al(x,low)>120)n++;if(n>18*R)break}
 for(let y=Math.max(0,low-Math.round(14*R));y<=low;y++)for(let x=0;x<w;x+=2)if(al(x,y)>120){l=Math.min(l,x);r=Math.max(r,x)}
 const x0=Math.max(0,a/R-24),y0=Math.max(0,b/R-24),cw=Math.min(PW,z/R+24)-x0,ch=foot-y0,c=canvas(cw*R,ch*R);
 c.getContext('2d').drawImage(full,x0*R,y0*R,cw*R,ch*R,0,0,cw*R,ch*R);full.width=full.height=0;
 return {c,foot,depth,x0,y0,w:cw,h:ch,top:top/R,l:l/R,r:r/R,low:low/R,draw}}
const seaCard=()=>card(770,1,()=>{prop('rockTall',1260,668,190);prop('spire',1310,505,150);
  X.save();torn([[20,470],[600,470],[1200,470],[1930,470],[1895,650],[1830,760],[975,770],[110,760],[45,650]],36,9);X.clip();X.drawImage(img.sea,-60,528,390*img.sea.width/img.sea.height,390);X.restore();prop('boat',1390,626,190)});
const bankCard=(pts,depth,paint)=>card(840,depth,()=>{const bank=()=>torn(pts,28,7);
  bank();X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14*R;X.fillStyle='#8b6a43';X.fill();X.restore();X.save();X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100,660,2150,300);X.restore();paint()});
function cutPieces(){
 stormW=W;
 /* the far storm hangs where this screen's page one has it */
 const storm=()=>{X.drawImage(img.sky,0,0,3600,900);const w=W;W=stormW;farStorm();W=w};
 const sky=card(700,0,storm,skyline);
 /* each plant on its own, so that each stands on the page at its own foot */
 const plants=[['banana',-30,710,400],['bamboo',430,700,350],['house',60,722,440],['palm',1010,760,470]].map(a=>card(a[2],2,()=>prop(...a)));
 const family=bankCard([[40,840],[20,760],[90,705],[250,690],[430,682],[610,702],[780,712],[950,704],[1100,728],[1230,775],[1290,840]],3,
   ()=>{prop('jar',65,800,120);prop('shrub',1040,800,105);for(const pu of [gran,child]){pu.base=new DOMMatrix();pu.draw()}});
 const front=[()=>{prop('riceShort',-40,915,130);prop('fence',130,915,110)},()=>prop('riceTall',1110,915,230)].map(f=>card(915,4,f));
 return [sky,seaCard(),...plants,family,...front]}

/* ---- the curtain call, cut the same way ---- */
const CURTAIN=()=>[[man,.11,315,760,3],[woman,.24,300,760,3],[child,.76,210,760,3],[gran,.89,255,760,3],[mek,.4,515,870,4],[ram,.61,545,870,4]];
const HOLD={upperB:-22,foreB:-8,head:-6};
function stand([pu,f,h,floor],fold){pu.fold=0;if(pu===mek)for(const n in pu.p){const p=pu.p[n];p.goal=(HOLD[n]||0)*Math.PI/180;p.a=p.v=0;if(pu.to)pu.to[n]=HOLD[n]||0}const m=extent(pu),s=h/m.h,x=Math.min(stormW,PW)*f;pu.base=new DOMMatrix().translate(x,floor).scale(s).translate(-m.cx,-m.foot);pu.fold=fold;
 X.fillStyle='rgba(20,10,4,.38)';X.beginPath();X.ellipse(x,floor,h*.22,h*.04,0,0,7);X.fill();pu.draw();if(pu===mek)gem=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y);pu.fold=0}
const dusk=()=>{X.drawImage(img.sky,0,0,3600,900);X.globalCompositeOperation='multiply';X.globalAlpha=.5;X.fillStyle='#333f78';X.fillRect(0,0,PW,900);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 cloud(Math.min(stormW,PW)*.2,230,.9);cloud(Math.min(stormW,PW)*.8,200,1.1)};
function cutCurtain(){stormW=endW=W;gran.pose2=0;for(const pu of [gran,child])pu.p.head.goal=pu.p.body.goal=0;
 const bank=bankCard([[10,840],[20,745],[160,700],[430,682],[780,712],[1100,690],[1450,712],[1750,690],[1925,740],[1935,840]],2,()=>{});
 return [card(700,0,dusk,skyline),seaCard(),bank,...CURTAIN().map(a=>Object.assign(card(a[3],a[4],()=>stand(a,0)),{cast:a}))]}
/* two bows; b is 0 upright to 1 bent */
function bowTo(b){if(b===bow)return;bow=b;for(const c of endCards)if(c.cast){c.c.getContext('2d').clearRect(0,0,c.c.width,c.c.height);onCard(c.c,c.x0,c.y0,()=>stand(c.cast,b))}}
/* everything drawn over the book: the crystal's rays, the blinding gold, and gold paper over the bows */
function fx(e){const c=light,g=c.getContext('2d');if(c.width!==VW||c.height!==VH){c.width=VW;c.height=VH}g.clearRect(0,0,c.width,c.height);if(e<GOLD)return;
 const w=c.width,h=c.height,k=h/900,m=rect(mark),x=m.left,y=m.top,far=Math.hypot(w,h),
   grow=slow(clamp((e-GOLD)/1.6)),white=e<PEAK?slow(clamp((e-PEAK+1)/1)):1-slow(clamp((e-PEAK-.2)/1.7)),rays=grow*(1-clamp((e-PEAK)/1.6));
 if(rays>0){g.save();g.globalCompositeOperation='lighter';
  const q=g.createRadialGradient(x,y,4*k,x,y,far*(.2+.6*grow));q.addColorStop(0,`rgba(255,248,210,${.95*rays})`);q.addColorStop(.25,`rgba(255,200,80,${.5*rays})`);q.addColorStop(1,'rgba(240,170,40,0)');g.fillStyle=q;
  for(let i=0;i<22;i++){const an=i/22*6.283+e*.25,half=.025+.05*rnd(i+11);g.beginPath();g.moveTo(x,y);g.lineTo(x+far*Math.cos(an-half),y+far*Math.sin(an-half));g.lineTo(x+far*Math.cos(an+half),y+far*Math.sin(an+half));g.fill()}
  const ring=clamp((e-GOLD-.3)/1.3);g.strokeStyle=`rgba(255,232,150,${(1-ring)*rays})`;g.lineWidth=(30*(1-ring)+3)*k;g.beginPath();g.arc(x,y,(40+1100*ring)*k,0,7);g.stroke();
  g.fillStyle='#ffe9a0';for(let i=0;i<220;i++){g.globalAlpha=rays*(.15+.7*rnd(i+3)*(.5+.5*Math.sin(e*7+i)));const r=(1+rnd(i+7)*3)*k;g.fillRect(rnd(i)*w,rnd(i+500)*h,r,r)}
  g.restore();g.save();g.globalAlpha=rays;g.strokeStyle='#e8b444';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20);g.lineWidth=1.5;g.strokeRect(21,21,w-42,h-42);g.restore()}
 if(white>0){const q=g.createRadialGradient(x,y,0,x,y,far);q.addColorStop(0,`rgba(255,255,244,${white})`);q.addColorStop(.35,`rgba(255,238,170,${white})`);q.addColorStop(1,`rgba(240,190,70,${white*white})`);g.fillStyle=q;g.fillRect(0,0,w,h)}
 /* through the bows her crystal keeps glowing, and soft rings of gold drift out across the cast */
 const glow=slow(clamp((e-PEAK-.4)/1.6))*(1-slow(clamp((e-FOLDAT)/1.8)));if(glow<=0)return;
 g.save();g.globalCompositeOperation='lighter';const breath=.85+.15*Math.sin(e*1.9);
 const halo=(r,stops)=>{const q=g.createRadialGradient(x,y,0,x,y,r);for(const [at,col,a] of stops)q.addColorStop(at,`rgba(${col},${a*glow})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
 halo(far*.65,[[0,'255,214,110',.34*breath],[.35,'255,196,80',.15*breath],[1,'240,170,40',0]]);
 halo(70*k,[[0,'255,252,225',.85*breath],[.4,'255,220,120',.35],[1,'255,200,80',0]]);
 for(let i=0;i<3;i++){const f=(e/3.2+i/3)%1,r=(60+900*f)*k;halo(r,[[0,'255,220,120',0],[.62,'255,220,120',0],[.84,'255,222,130',.2*(1-f)*Math.min(1,f*5)],[1,'255,220,120',0]])}
 /* and every so often it surges: a quick bright beat, with a wave that runs out to the edges */
 const since=e-PEAK-1.4;if(since>0){const p=(since%1.5)/1.5,beat=p<.1?p/.1:Math.exp(-(p-.1)*5.5),wave=(80+far*.85*slow(p))*1;
  halo(far*.8,[[0,'255,232,150',.7*beat],[.3,'255,205,90',.38*beat],[1,'240,170,40',0]]);
  halo(150*k,[[0,'255,255,240',beat],[.35,'255,226,130',.6*beat],[1,'255,200,80',0]]);
  halo(wave,[[0,'255,225,130',0],[.7,'255,225,130',0],[.88,'255,236,170',.5*(1-p)],[1,'255,225,130',0]])}
 g.restore()}

/* one page, with the crease along its top edge; the far page is its mirror image */
function page(c){const g=c.getContext('2d');g.setTransform(S,0,0,S,0,0);const w=BOOK_W,h=P,box=(i,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(i,0,w-2*i,h-i,[0,0,14,14]);g.fill()},paper=img.mbOpen;
 box(0,'#1b1310');[[20,'#b39a6e'],[25,'#ead9b4'],[30,'#a88f66'],[35,'#e6d3ac'],[41,'#9c845e']].forEach(([i,col])=>box(i,col));
 g.save();g.beginPath();g.roundRect(44,0,w-88,h-44,[0,0,10,10]);g.clip();
 g.drawImage(paper,paper.naturalWidth*.56,paper.naturalHeight*.12,paper.naturalWidth*.36,paper.naturalHeight*.72,44,0,w-88,h-44);
 const q=g.createLinearGradient(0,0,0,90);q.addColorStop(0,'#5a3c1ecc');q.addColorStop(.25,'#7a5a3455');q.addColorStop(1,'#7a5a3400');g.fillStyle=q;g.fillRect(0,0,w,90);g.restore();
 g.fillStyle='#4a321c';g.fillRect(44,0,w-88,3);return c}

function mount(list){return list.map((l,n)=>{
  /* the shadow is a small blurred silhouette, made once (drawn far off, so that only its shadow lands) */
  const q=.25*R,shade=canvas(l.w*q,l.h*q),sg=shade.getContext('2d');sg.shadowColor='#000';sg.shadowBlur=6*R;sg.shadowOffsetX=4000;sg.drawImage(l.c,-4000,0,l.w*q,l.h*q);
  put(shade,l.w*C,l.h*C);put(l.c,l.w*C,l.h*C);l.c.style.transformOrigin=shade.style.transformOrigin=`${(PW/2-l.x0)*C*U}px ${(l.low-l.y0)*C*U}px`;
  const tab=put(document.createElement('div'),(l.r-l.l)*C,18);tab.className='tab';return Object.assign(l,{n,card:l.c,shade,tab})})}
const drop=list=>{for(const c of list){c.card.width=c.card.height=c.shade.width=c.shade.height=0;c.card.remove();c.shade.remove();c.tab.remove()}list.length=0};
function buildEnd(){drop(endCards);bow=-1;endCards=mount(cutCurtain())}
/* how far the pop-up slides to line up with the page it turns into (nothing, on a screen wider than the book) */
const across=()=>homeX()+PW/2-W/2;
const stageUnit=()=>Math.min(VW/1600,VH/800);
/* size the stage and the book for this screen; the pieces are cut again when next wanted */
function layout(){const key=VW+'x'+VH;if(key===sized)return;sized=key;
 const d=Math.min(2,devicePixelRatio||1);U=stageUnit();S=Math.min(1,U*d);R=Math.max(.4,Math.min(1,Math.min(VW/W,VH/900)*d));
 for(const e of [under,view2])Object.assign(e.style,{width:1600*U+'px',height:900*U+'px',margin:`${-450*U}px 0 0 ${-800*U}px`,perspective:2400*U+'px',perspectiveOrigin:`${800*U}px ${450*U}px`});
 for(const e of [floor,world])e.style.transformOrigin=`${800*U}px ${800*U}px 0`;
 for(const c of [pages,cover,lining]){c.width=Math.ceil(BOOK_W*S);c.height=Math.ceil(P*S);put(c,BOOK_W,P,floor)}
 page(pages);page(lining);titled=-1;drop(cards);drop(endCards)}
function build(){
 root=document.createElement('div');root.id='pt-popup';root.hidden=true;cv.after(root);
 under=div('pu',root);floor=div('pf',under);view2=div('pv',root);world=div('pw',view2);
 light=document.createElement('canvas');light.id='pt-pc';root.append(light);
 mark=document.createElement('div');mark.style.width=mark.style.height='1px';world.append(mark);
 pages=canvas(1,1);cover=canvas(1,1);lining=canvas(1,1);
 layout();cards=mount(cutPieces())}

/* the title writes itself on the lacquer, drawn by a fork of lightning */
function title(t){const g=cover.getContext('2d'),w=BOOK_W,h=P;g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,w,h);g.drawImage(img.mbCover,0,0,w,h);
 const u=t-.7,p=still?1:clamp(u/1.6);if(u<0&&!still)return;const cx=w/2,cy=h*.4,gold=(y,s)=>{const q=g.createLinearGradient(0,y-s/2,0,y+s/2);q.addColorStop(.15,'#fff4b8');q.addColorStop(.55,'#e4ab35');q.addColorStop(.9,'#ffd873');return q};
 g.save();g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ffcc55';
 g.save();g.beginPath();g.rect(cx-w*.33,0,w*.66*p,h);g.clip();g.fillStyle=gold(cy-50,112);g.font='700 96px Charm,Mali,serif';g.shadowBlur=p<1?30:12;g.fillText('เมขลากับรามสูร',cx,cy-50,w*.62);g.restore();
 g.shadowBlur=6;[['Mêek-kà-lǎa gàb Raam-má-sǔun','700 52px Charm,Mali,serif',34,1.6],['Mekhala and Ramasun','400 42px Mali,cursive',84,2]].forEach(([s,f,dy,at])=>{const a=still?1:clamp((u-at)/.4);if(a<=0)return;g.globalAlpha=a;g.fillStyle=gold(cy+dy,52);g.font=f;g.fillText(s,cx,cy+dy,w*.62);g.globalAlpha=1});
 if(p>0&&p<1){const x=cx-w*.33+w*.66*p,y=cy-50,step=Math.floor(t*18);g.strokeStyle='#fffbe6';g.lineJoin='round';g.lineWidth=7;g.shadowColor='#ffd45a';g.shadowBlur=30;g.beginPath();for(let j=0;j<=7;j++){const q=j/7;g[j?'lineTo':'moveTo'](x+(rnd(step+j)-.5)*55*(1-q*.4),y*q)}g.stroke()}
 g.restore()}

/* the opening at t seconds; null takes it away */
/* set the book and its pieces as they are at time t of the opening; rise says how far each piece is up */
function pose(t,list,end,rise){
 const land=ease(clamp(t/.6)),open=ease(clamp((t-3.6)/1.3)),settle=ease(clamp((t-4.2)/3.6)),flat=slow(clamp((t-8.6)/3.6)),push=slow(clamp((t-9)/4.6)),g=1-flat;
 /* the eye starts high over the closed book and sinks as the scene stands up; the pieces end level, the book stays a little tilted */
 const pitch=mix(mix(52,25,settle),0,flat),lift=mix(mix(-250,-120,settle),0,flat),away=mix(mix(-330,-440,settle),0,flat)-(1-land)*300;
 const place=p=>`translate3d(0,${lift*U}px,${away*U}px) rotateX(${-p}deg) translateZ(${-P/2*(1-open)*U}px)`;   // shut, the book is only the near page
 world.style.transform=place(pitch);floor.style.transform=place(mix(mix(52,25,settle),18,flat));
 const fit=stageUnit(),fill=Math.min(VW/W,VH/900),zoom=mix(.9,1,push)*mix(1,fill/fit/C,push);
 const ty=-Math.max(0,27*fit-(VH-900*fit)/2)*(1-push);
 under.style.transform=view2.style.transform=`translate(${push*across()*fill}px,${ty}px) scale(${zoom})`;
 at3(pages,800-BOOK_W/2,F+4-P,P,'rotateX(90deg)');
 /* the cover lies on the near page and swings up and over the spine to become the far page */
 const a=mix(90,270,open);for(const [e,turn] of [[cover,''],[lining,' rotateY(180deg)']])at3(e,800-BOOK_W/2,F-6+6*open,0,`rotateX(${a}deg)${turn}`);
 if(open<1){const at=end?10:t;if(at!==titled){titled=at;title(at)}}   // on the way out the title is simply there
 /* nothing rises until the cover is flat; lying down, a piece is foreshortened so it never reaches past the page */
 for(const c of list){const d=c.depth,u=rise(c),up=still?1:u<=0?0:spr(u),lie=90*(1-up),y=mix(Y0,F-c.low*C,g),z=Z[d]*g,
   tall=(c.low-c.top)*C,room=c.cast?Z[d]-Z[d-1]-12:Z[d]+P-50,   // a bowing figure folds down without passing through the piece behind
   sy=Math.min(1,room/Math.max(1,tall*Math.sin(lie*Math.PI/180)));
  c.card.style.display=c.shade.style.display=c.tab.style.display=u>0||still?'':'none';
  at3(c.card,800-PW*C/2+c.x0*C,y+c.y0*C,z+c.n*.4,`rotateX(${lie}deg) scaleY(${sy})`);
  at3(c.tab,800-PW*C/2+c.l*C,y+c.low*C-1,z,'rotateX(90deg)');c.tab.style.opacity=clamp(u*3)*clamp(1-(flat-.6)*2.5);
  at3(c.shade,800-PW*C/2+c.x0*C,y+c.y0*C+2*g,z,`rotateX(90deg) skewX(-14deg) scaleY(${Math.min(mix(.6,.22,clamp(up)),room/Math.max(1,tall))})`);c.shade.style.opacity=.42*g*clamp(u*2)}
 return {push,fit,fill,zoom,ty}}
/* leaving the pop-up: let the pieces' memory go while the book is being read */
function clear(){if(root.hidden&&!cv.style.transform)return;cv.style.transform='';root.style.transform=root.style.opacity='';dim('');drop(cards);drop(endCards);light.width=light.height=0}
const dim=f=>{for(const e of [pages,cover,lining])if(e.style.filter!==f)e.style.filter=f};
/* the way in */
function show(t){if(!root)return;if(t===null){clear();root.hidden=true;return}
 root.hidden=false;root.style.transform='';dim('');drop(endCards);
 layout();if(W!==stormW)drop(cards);if(!cards.length)cards=mount(cutPieces());   // new screen shape, or back for another reading
 fx(-1);
 const {push,fit,fill,zoom,ty}=pose(t,cards,false,c=>clamp(t-5-c.depth*.34));
 /* the page underneath is held to the same framing while it shows through, so the two never slip */
 const ratio=fit*zoom*C/fill;cv.style.transform=push<1?`translate(${across()*fill*(push-ratio)}px,${ty}px) scale(${ratio})`:'';
 /* then the real page, underneath, shows through (a plain fade: a shaped mask over 3D costs a phone too much) */
 root.style.opacity=1-slow(clamp((t-13.2)/2))}
/* the way out, e seconds after the lamp is out */
function showEnd(e){if(!root)return;layout();drop(cards);if(W!==endW||!endCards.length)buildEnd();root.hidden=false;cv.style.transform=root.style.transform='';
 root.style.opacity=slow(clamp((e-.3)/(LIGHTS-.3)));   // out of the black, the lights come up on the book
 const all=e>=PEAK,t=e<FOLDAT?8.4:Math.max(3.6,8.4-(e-FOLDAT)*4.8/(LENGTH-FOLDAT));
 const v=e-BOW;bowTo(Math.round((ease(bell(v,.2,.65,1,1.45))+ease(bell(v,1.7,2.15,2.5,2.95)))*30)/30);
 pose(t,endCards,true,c=>all?clamp(t-5-c.depth*.34):c.cast&&c.cast[0]===mek?clamp((e-RISE)/1.1):0);
 /* dim until the crystal wakes; then black lacquer and gold; then, out of the blaze, full light */
 const gold=all?0:slow(clamp((e-GOLD)/1));
 dim(all?'':`brightness(${mix(.34,.16,gold)}) sepia(${.35+.65*gold}) saturate(${1+2*gold})`);
 for(const c of endCards)if(all&&c.card.style.filter)c.card.style.filter='';
 for(const c of endCards)if(c.cast&&c.cast[0]===mek&&!all){c.card.style.filter=gold>0?`brightness(${mix(.5,1.15,gold)}) sepia(${gold}) saturate(${1+2.5*gold}) drop-shadow(0 0 ${14*gold*U}px #ffc040)`:'brightness(.5)';}
 for(const c of endCards)if(c.cast&&c.cast[0]===mek)at3(mark,800-PW*C/2+gem.x*C,mix(Y0,F-c.low*C,1)+gem.y*C,Z[c.depth]+2);   // the light comes from her crystal
 fx(e)}
return {build,show,showEnd,END,LENGTH,REVEAL:13}})();
