/* The way in and the way out, with no theatre: a folding manuscript opens and the first scene stands up
   out of it as a pop-up, lightning writes the title, and the picture grows into page one. At the end night
   deepens, the lamp is blown out, the wall is seen whole, everyone bows in a pop-up, and it folds shut. */
const NIGHT=4.6,FOLD=10.2,SHUT=NIGHT+FOLD+2.3,ZOOM=8,ENTER=9.4,LIFT=4.1;   // LIFT: when the cover opens
/* the manuscript: open is 0 shut to 1 open; drop moves it down the picture */
function book(open,drop,title=99){const a=img.mbOpen,c=img.mbCover,bw=Math.min(W*.94,1700),bh=bw*a.height/a.width,cy=H*.76+drop,cw=bw*.86,ch=cw*c.height/c.width;
 X.save();X.setTransform(view());X.shadowColor='#000c';X.shadowBlur=26*V.s;X.shadowOffsetY=16*V.s;
 if(open>0)X.drawImage(a,(W-bw)/2,cy-bh/2,bw,bh);
 if(open<1){const k=1-open;X.translate(W/2,cy-ch/2);X.scale(1,Math.max(.02,k));X.globalAlpha=Math.min(1,k*4);X.drawImage(c,-cw/2,0,cw,ch);inscribe(0,ch*.42,cw*.66,title)}   // the cover lifts away over its top edge
 X.restore()}
/* one piece of the pop-up stands up from its foot; n is its turn */
function popUp(p,n,foot,draw){const k=p===null?1:clamp((p-n*.17)/.6);if(k<=0)return;popM=k>=1?null:new DOMMatrix().translate(0,foot).scale(1,Math.max(.02,spring(k))).translate(0,-foot);
 layer(1);X.save();draw();X.restore();popM=null;layer(1)}
/* the sky is a card with a torn top edge that stands at the back */
function skyCard(bottom,z){X.save();X.beginPath();X.moveTo(0,bottom);for(let i=0;i<=40;i++)X.lineTo(W*i/40,(1-z)*(30+rnd(i+3)*34)-2);X.lineTo(W,bottom);X.closePath();X.shadowColor='#000b';X.shadowBlur=18*V.s;X.fillStyle='#b9a582';X.fill();X.shadowColor='transparent';X.clip();X.drawImage(img.sky,0,0,3600,H);X.restore()}
/* page one, piece by piece; at p=null and z=1 it is the page itself */
function popVillage(p,z){
 X.save();if(z<1){X.setTransform(view());X.beginPath();X.rect(0,-H,W,3*H);X.clip()}
 popUp(p,0,700,()=>skyCard(700+(H-700)*z,z));
 popUp(p,2,690,()=>{farStorm()});
 popUp(p,3,H,()=>scenery(0));
 popUp(p,6,760,()=>{prop('palm',1010,760,470,still?0:Math.sin(T*.6)*.018)});
 popUp(p,7,710,()=>{prop('banana',-30,710,400);prop('bamboo',430,700,350)});
 popUp(p,5,H,()=>ground());
 popUp(p,8,722,()=>prop('house',60,722,440));
 popUp(p,9,800,()=>{prop('jar',65,800,120);prop('shrub',1040,800,105)});
 for(const [pu,n] of [[gran,10],[child,11]])popUp(p,n,800,()=>{pu.base=new DOMMatrix();pu.draw()});
 popUp(p,12,915,()=>{prop('riceShort',-40,915,130);prop('riceTall',1110,915,230);prop('fence',130,915,110)});X.restore()}
/* draw with the scene shrunk onto the book; z=1 is full size */
function shrunk(s,drop,draw){const keep=V;V={s:keep.s*s,x:keep.x+keep.s*W/2*(1-s),y:keep.y+keep.s*drop};draw();V=keep}
function drawOpening(t){
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);
 X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 const land=ease(clamp(t/.6)),open=ease(clamp((t-LIFT)/.8)),z=ease(clamp((t-ZOOM)/1.3)),keepCam=cam;cam=0;
 X.globalAlpha=land;book(open,(1-open)*-H*.24+(1-land)*-50+z*H*.6,t-.9);X.globalAlpha=1;
 if(t>LIFT+.7)shrunk(.7+.3*z,88*(1-z),()=>popVillage((t-LIFT-.7)*1.25,z));
 cam=keepCam;
 X.restore()}
function dark(){X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);X.setTransform(view())}
/* the title inscribes itself in gold on the lacquer cover, drawn by a fork of lightning; cx,cy is the middle of the plain panel */
function inscribe(cx,cy,w,u){if(u<0)return;const p=still?1:clamp(u/1.5),x=cx-w/2;
 const gold=(y,h)=>{const g=X.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(.15,'#fff4b8');g.addColorStop(.55,'#e4ab35');g.addColorStop(.9,'#ffd873');return g};
 X.save();X.textAlign='center';X.textBaseline='middle';X.shadowColor='#ffcc55';X.shadowOffsetX=X.shadowOffsetY=0;
 X.save();X.beginPath();X.rect(x,cy-200,w*p,300);X.clip();X.fillStyle=gold(cy-50,124);X.font='700 110px Charm,Mali,serif';X.shadowBlur=(p<1?26:10+4*Math.sin(T*2))*V.s;X.fillText('เมขลากับรามสูร',cx,cy-50,w-60);X.restore();
 X.shadowBlur=6*V.s;[['Mêek-kà-lǎa gàb Raam-má-sǔun','700 42px Charm,Mali,serif',42,1.5],['Mekhala and Ramasun','400 32px Mali,cursive',101,1.9]].forEach(([text,font,dy,at])=>{const a=still?1:clamp((u-at)/.4);if(a<=0)return;X.globalAlpha=a;X.fillStyle=gold(cy+dy,44);X.font=font;X.fillText(text,cx,cy+dy,w-80);X.globalAlpha=1});
 if(p>0&&p<1){const bx=x+w*p,by=cy-50,step=Math.floor(T*18);X.strokeStyle='#fffbe6';X.lineJoin='round';X.shadowColor='#ffd45a';X.shadowBlur=30*V.s;
  for(const [wd,off] of [[7,0],[3,5]]){X.lineWidth=wd;X.beginPath();for(let j=0;j<=7;j++){const q=j/7;X[j?'lineTo':'moveTo'](bx+(rnd(step+j+off)-.5)*46*(1-q*.4)+(off?30*q:0),by-420+420*q+(off?q*60:0))}X.stroke()}
  const r=X.createRadialGradient(bx,by,0,bx,by,130);r.addColorStop(0,'rgba(255,240,180,.75)');r.addColorStop(1,'rgba(255,220,120,0)');X.fillStyle=r;X.fillRect(bx-130,by-130,260,260)}
 X.restore()}
/* E2: night comes to the house, Grandma blows out the lamp, and one far flash shows the two still at it */
function drawNight(t){cam=PAGES[9].cam;page=9;drawWall();
 const n=ease(clamp(t/1.2)),lit=1-clamp((t-2.15)/.18),blow=bell(t,1.6,2,2.5,3);
 gran.pose2=blow;for(const [pu,k] of [[gran,-1],[child,.4]]){pu.p.head.goal=k*14*blow*Math.PI/180;pu.p.body.goal=k*7*blow*Math.PI/180}
 X.save();X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=n;const g=X.createRadialGradient(700,720,30,700,720,900);
 g.addColorStop(0,lit?'#ffd9a0':'#4a5478');g.addColorStop(.25,lit?'#8a6a5c':'#3c456a');g.addColorStop(1,'#1e2546');X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 lamp(lit,blow*26);const fx=690,fy=790-110*img.lamp.height/img.lamp.width+6;
 const u=t-2.25;if(u>0&&u<2.2){const s=img.smoke,sh=90+u*90,sw=sh*s.width/s.height;X.globalAlpha=Math.min(1,u*4)*(1-clamp((u-1)/1.2));X.drawImage(s,fx-sw/2+Math.sin(u*3)*14,fy-sh-u*50,sw,sh);X.globalAlpha=1}
 /* the far flash: one only */
 const a=bell(t,3.2,3.3,3.7,4.5);if(a>0){const sx=W*.72,sy=230;X.globalCompositeOperation='screen';const q=X.createRadialGradient(sx,sy,10,sx,sy,330);q.addColorStop(0,`rgba(255,238,180,${.9*a})`);q.addColorStop(1,'rgba(255,238,180,0)');X.fillStyle=q;X.fillRect(sx-330,sy-330,660,660);X.globalCompositeOperation='source-over';X.restore();X.save();
  const keep=[mek.base,ram.base,cam];cam=0;shapes(sx,sy-40,a);[mek.base,ram.base,cam]=keep}
 X.restore();return n}
/* the cast take their bows on a pop-up shore, the two from the sky out in front */
function curtainCall(t,folding){
 const shut=ease(clamp((folding-1.2)/.8)),z=0,keepCam=cam;cam=0;
 book(1-shut,shut*-H*.24,99);
 let p=folding<0?t-4.6:Math.max(0,3.4*(1-folding/1.2));
 if(folding<1.2)shrunk(.9,40,()=>{X.save();X.setTransform(view());X.beginPath();X.rect(0,-H,W,3*H);X.clip();
  popUp(p,0,720,()=>{skyCard(720,0);X.globalCompositeOperation='multiply';X.globalAlpha=.5;X.fillStyle='#333f78';X.fillRect(0,40,W,680)});
  popUp(p,2,300,()=>{cloud(W*.2,230,.9);cloud(W*.8,200,1.1)});
  popUp(p,3,H,()=>scenery(0));
  popUp(p,5,H,()=>{X.scale(W/1220,1);ground()});
  [[man,.11,315,760,7],[woman,.24,300,760,8],[child,.76,210,760,9],[gran,.89,255,760,10],[mek,.4,515,870,11],[ram,.61,545,870,12]].forEach(([pu,f,h,floor,n])=>{
   popUp(p,n,floor,()=>{pu.fold=0;const m=extent(pu),s=h/m.h;pu.base=new DOMMatrix().translate(W*f,floor).scale(s).translate(-m.cx,-m.foot);
    pu.fold=ease(bell(t,7,7.45,7.8,8.25))+ease(bell(t,8.45,8.9,9.25,9.7));
    X.fillStyle='rgba(20,10,4,.38)';X.beginPath();X.ellipse(W*f,floor,h*.22,h*.04,0,0,7);X.fill();pu.draw();pu.fold=0})});X.restore()});
 cam=keepCam;
 if(t>7.2&&folding<1.2){X.setTransform(view());X.globalAlpha=1-clamp((folding-.4)/.8);for(let i=0;i<90;i++){const u=(t-7.2)*(.18+rnd(i)*.16)+rnd(i+1)*.9-.9;if(u<0||u>1)continue;const x=rnd(i+2)*W+Math.sin(t*2+i)*30,y=u*H*.9;
   X.save();X.translate(x,y);X.rotate(t*3+i);X.scale(1,Math.cos(t*5+i));X.fillStyle=i%3?'#e8b444':'#fff0ae';X.fillRect(-9,-5,18,10);X.restore()}X.globalAlpha=1}}
