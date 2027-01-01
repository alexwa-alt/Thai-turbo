/* The way in and the way out. A folding manuscript lies closed; it opens, the theatre stands up from its fold,
   and lightning writes the title in gold on black lacquer. At the end: night falls and the lamp is blown out,
   the wall is seen whole, everyone bows on the boards, and the theatre folds back into the book. */
const OPEN=3.4,NIGHT=4.6,FOLD=10.2,SHUT=NIGHT+FOLD+2;   // seconds: the book's opening, the night, when the theatre folds, when the book is shut
const card=document.createElement('canvas');
/* the empty theatre on its own, to stand up from the book or fold back into it */
function stageCard(){const w=1224,h=689;if(card.width===w)return card;card.width=w;card.height=h;const g=card.getContext('2d');
 g.drawImage(img.sky,img.sky.width*.52,0,img.sky.width*.3,img.sky.height,w*.17,h*.28,w*.66,h*.62);g.fillStyle='rgba(30,20,14,.45)';g.fillRect(w*.17,h*.28,w*.66,h*.62);g.drawImage(img.theatre,0,0,w,h);return card}
/* the manuscript: open is 0 shut to 1 open; drop moves it down off the picture */
function book(open,drop){const a=img.mbOpen,c=img.mbCover,bw=Math.min(W*.86,1400),bh=bw*a.height/a.width,cy=H*.74+drop,cw=bw*.9,ch=cw*c.height/c.width;
 X.save();X.shadowColor='#000c';X.shadowBlur=26*V.s;X.shadowOffsetY=16*V.s;
 if(open>0)X.drawImage(a,(W-bw)/2,cy-bh/2,bw,bh);
 if(open<1){const k=1-open,shut=Math.max(bh*.9,ch*k);  /* the cover lifts away over its top edge */
  X.translate(W/2,cy-ch/2);X.scale(1,Math.max(.02,k));X.globalAlpha=Math.min(1,k*4);X.drawImage(c,-cw/2,0,cw,ch)}
 X.restore();return {cy,ch,cw}}
/* the theatre standing on the book's fold; up is 0 flat to 1 standing, near is 0 on the book to 1 filling the view */
function standing(up,near){if(up<=.005)return;const o=opening(),w=W*.56+(o.w-W*.56)*near,h=w*o.h/o.w,foot=H*.76+(o.y+o.h-H*.76)*near;
 X.save();X.translate(W/2,foot);X.scale(1,up);X.shadowColor='#000a';X.shadowBlur=20*V.s;X.filter=up<.999?`brightness(${.35+.65*Math.min(1,up)})`:'none';X.drawImage(stageCard(),-w/2,-h,w,h);X.restore()}
function dark(){X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);X.setTransform(view())}
function drawOpening(t){if(t>=OPEN||still){drawTitle(still?t:t-OPEN);return}
 X.save();dark();X.beginPath();X.rect(0,0,W,H);X.clip();
 const near=ease(clamp((t-2.5)/.9)),up=t<1.6?0:spring(clamp((t-1.6)/1));
 const land=ease(clamp(t/.6));X.globalAlpha=land;book(ease(clamp((t-.9)/.8)),(1-land)*-60+near*H*.55);X.globalAlpha=1;
 standing(up,near);X.restore()}
/* O5: the Thai title, written left to right by a fork of lightning on a black lacquer board */
function boltTitle(cx,cy,w,h,u){if(u<0)return;const p=still?1:clamp(u/1.2),x=cx-w/2,y=cy-h/2;
 X.save();X.globalAlpha=still?1:clamp(u/.25);X.shadowColor='#000c';X.shadowBlur=14*V.s;X.shadowOffsetY=8*V.s;X.fillStyle='#16100c';X.fillRect(x,y,w,h);X.shadowColor='transparent';
 X.strokeStyle='#c9972f';X.lineWidth=5;X.strokeRect(x+7,y+7,w-14,h-14);X.lineWidth=2;X.strokeRect(x+15,y+15,w-30,h-30);
 const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(.2,'#fff4b8');g.addColorStop(.55,'#e4ab35');g.addColorStop(.85,'#ffd873');
 X.save();X.beginPath();X.rect(x,y,w*p,h);X.clip();X.fillStyle=g;X.textAlign='center';X.textBaseline='middle';X.font='700 66px Charm,Mali,serif';
 X.shadowColor='#ffcc55';X.shadowBlur=(p<1?26:12+5*Math.sin(T*2))*V.s;X.fillText('เมขลากับรามสูร',cx,cy+2,w-50);X.restore();
 if(p>0&&p<1){const bx=x+w*p,step=Math.floor(T*18);X.strokeStyle='#fffbe6';X.lineJoin='round';X.shadowColor='#ffd45a';X.shadowBlur=30*V.s;
  for(const [wd,off] of [[7,0],[3,5]]){X.lineWidth=wd;X.beginPath();for(let j=0;j<=7;j++){const q=j/7;X[j?'lineTo':'moveTo'](bx+(rnd(step+j+off)-.5)*46*(1-q*.4)+(off?30*q:0),y-190+(h/2+190)*q+(off?q*h*.4:0))}X.stroke()}
  const s=X.createRadialGradient(bx,cy,0,bx,cy,90);s.addColorStop(0,'rgba(255,240,180,.75)');s.addColorStop(1,'rgba(255,220,120,0)');X.fillStyle=s;X.fillRect(bx-90,cy-90,180,180)}
 X.restore()}
/* E2: night comes to the house, Grandma blows out the lamp, and one far flash shows the two still at it */
function drawNight(t){cam=PAGES[9].cam;page=9;drawWall();
 const n=ease(clamp(t/1.2)),lit=1-clamp((t-2.15)/.18),blow=bell(t,1.6,2,2.5,3);
 gran.pose2=blow;for(const [pu,k] of [[gran,-1],[child,.4]]){pu.p.head.goal=k*14*blow*Math.PI/180;pu.p.body.goal=k*7*blow*Math.PI/180}
 X.save();X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=n;const g=X.createRadialGradient(700,720,30,700,720,900);
 g.addColorStop(0,lit?'#ffd9a0':'#4a5478');g.addColorStop(.25,lit?'#8a6a5c':'#3c456a');g.addColorStop(1,'#1e2546');X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 const im=img.lamp,lw=110,lh=lw*im.height/im.width,lx=690,ly=790;X.drawImage(im,lx-lw/2,ly-lh,lw,lh);
 const fx=lx,fy=ly-lh+6,f=lit*clamp((t-.2)/.4),lean=blow*26,fl=1+.12*Math.sin(T*17)+.07*Math.sin(T*29);
 if(f>.02){X.globalCompositeOperation='screen';const q=X.createRadialGradient(fx,fy-20,0,fx,fy-20,150);q.addColorStop(0,`rgba(255,200,110,${.7*f})`);q.addColorStop(1,'rgba(255,170,80,0)');X.fillStyle=q;X.fillRect(fx-150,fy-170,300,300);X.globalCompositeOperation='source-over';
  X.fillStyle='#ffd36a';X.beginPath();X.moveTo(fx-lean,fy-48*f*fl);X.quadraticCurveTo(fx+15*f,fy-12,fx,fy);X.quadraticCurveTo(fx-15*f,fy-12,fx-lean,fy-48*f*fl);X.fill();
  X.fillStyle='#fff6d0';X.beginPath();X.ellipse(fx-lean*.2,fy-10,5*f,11*f,0,0,7);X.fill()}
 const u=t-2.25;if(u>0&&u<2.2){const s=img.smoke,sh=90+u*90,sw=sh*s.width/s.height;X.globalAlpha=Math.min(1,u*4)*(1-clamp((u-1)/1.2));X.drawImage(s,fx-sw/2+Math.sin(u*3)*14,fy-sh-u*50,sw,sh);X.globalAlpha=1}
 /* the far flash: one only */
 const a=bell(t,3.2,3.3,3.7,4.5);if(a>0){const sx=W*.72,sy=230;X.globalCompositeOperation='screen';const q=X.createRadialGradient(sx,sy,10,sx,sy,330);q.addColorStop(0,`rgba(255,238,180,${.9*a})`);q.addColorStop(1,'rgba(255,238,180,0)');X.fillStyle=q;X.fillRect(sx-330,sy-330,660,660);X.globalCompositeOperation='source-over';X.restore();X.save();
  const keep=[mek.base,ram.base,cam];cam=0;shapes(sx,sy-40,a);[mek.base,ram.base,cam]=keep}
 X.restore();return n}
