/* Storybook effects kit: light, paint, water, particles and camera for 1280x600 canvas transitions.
   Load before the page script; the page needs <canvas id="c" width="1280" height="600">.
   How to use it well: .claude/skills/new-storybook/wonder.md
   'rgb' below means a string such as '255,200,100'. p is a list of [x,y] points. g is a canvas context; X is the screen.
   Time:    clamp(v,a,b) ease(v) lerp(a,b,t) span(T,from,to) = 0..1 eased; pulse(T,in0,in1,out0,out1) = up then down; rnd(seed) = repeatable random
   Canvas:  make(g=>{...},w,h) = picture painted once; path fill(g,p,colour) line(g,p,colour,width) rect(g,x,y,w,h,c) oval(g,x,y,rx,ry,c,angle)
            lin(g,x0,y0,x1,y1,...colours) rad(g,x,y,r0,r1,...colours) rgba(rgb,alpha)
   Light:   light(x,y,r,rgb,alpha,g,mode) sparkle(x,y,r,alpha,rgb) fireflies(T,n,seed,x0,y0,w,h,alpha,rgb) stars(T,n,seed,height,alpha) moon(x,y,r,alpha)
   Paint:   wash(g,p,style,seed,wobble,edge) dabs(g,x,y,rx,ry,colours,n,size,seed,alpha,angle) blob(x,y,rx,ry) ridge(x0,x1,y,amplitude,seed,base)
            leaf(g,x,y,length,width,angle,colour,vein) palm(g,x,y,height,c,c2,sway) (slow: cache it) chedi(g,x,y,height,colour)
   Screen:  cam(zoom,focusX,focusY) between X.save/restore; blurred(canvas) = small blurred copy; bloom(alpha,canvas); finish(vignette,rgb) last
   Water:   mirror(picture,waterlineInPicture,y,height,T,alpha,ripple) */
const W=1280,H=600,cv=document.getElementById('c'),X=cv.getContext('2d');
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>(v=clamp(v),v*v*v*(v*(v*6-15)+10)),lerp=(a,b,t)=>a+(b-a)*t,span=(T,a,b)=>ease((T-a)/(b-a)),pulse=(T,a,b,c,d)=>span(T,a,b)*(1-span(T,c,d));
const rnd=s=>{s=(s*7919+17)%2147483647||1;return()=>(s=(s*16807)%2147483647)/2147483647};
const make=(f,w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(f)f(g);return c};
/* ================= drawing kit ================= */
const path=(g,p,close=true)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(close)g.closePath()};
const fill=(g,p,c)=>{path(g,p);g.fillStyle=c;g.fill()};
const line=(g,p,c,w)=>{path(g,p,false);g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()};
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const oval=(g,x,y,rx,ry,c,a=0)=>{g.beginPath();g.ellipse(x,y,Math.abs(rx),Math.abs(ry),a,0,TAU);g.fillStyle=c;g.fill()};
const lin=(g,x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const rad=(g,x,y,r0,r1,...s)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const rgba=(c,a)=>`rgba(${c},${a})`;
/* a soft dot of light, cached */
const dots={};const dot=c=>dots[c]||(dots[c]=make(g=>{rect(g,0,0,128,128,rad(g,64,64,0,64,rgba(c,1),rgba(c,.45),rgba(c,.1),rgba(c,0)))},128,128));
function light(x,y,r,c,a=1,g=X,mode='lighter'){if(a<=0||r<=0)return;const o=g.globalAlpha,m=g.globalCompositeOperation;g.globalAlpha=clamp(a);g.globalCompositeOperation=mode;g.drawImage(dot(c),x-r,y-r,r*2,r*2);g.globalAlpha=o;g.globalCompositeOperation=m}
function sparkle(x,y,r,a,c='255,240,200',g=X){if(a<=0)return;light(x,y,r*2.4,c,a*.8,g);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a);for(const [dx,dy] of[[r*3,0],[0,r*3]])line(g,[[x-dx,y-dy],[x+dx,y+dy]],rgba(c,.8),Math.max(1,r*.22));g.restore()}
/* painterly dabs: many small translucent strokes */
function dabs(g,x,y,rx,ry,cols,n,s,seed,a=.55,ang=null){const r=rnd(seed);g.save();g.globalAlpha=a;for(let i=0;i<n;i++){const t=r()*TAU,d=Math.sqrt(r());oval(g,x+Math.cos(t)*d*rx,y+Math.sin(t)*d*ry,s*(.5+r()),s*(.25+r()*.4),cols[i%cols.length],ang==null?r()*TAU:ang+(r()-.5)*.7)}g.restore()}
/* a soft wash with a darker pooled edge */
function wash(g,p,style,seed=3,wob=6,edge='rgba(60,40,30,.28)'){const r=rnd(seed),d=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=Math.max(2,Math.hypot(b[0]-a[0],b[1]-a[1])/28|0);for(let k=0;k<n;k++)d.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])});
 const j=()=>d.map(([x,y])=>[x+(r()-.5)*wob*2,y+(r()-.5)*wob*2]);g.save();fill(g,j(),style);g.globalAlpha=.28;fill(g,j(),style);fill(g,j(),style);g.globalAlpha=1;if(edge){path(g,j());g.strokeStyle=edge;g.lineWidth=1.6;g.stroke()}g.restore()}
const blob=(x,y,rx,ry,n=18)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*rx,y+Math.sin(i/n*TAU)*ry]);
function ridge(x0,x1,y,amp,seed,base=H){const r=rnd(seed),a=r()*6,b=r()*6,p=[[x0,base]];for(let x=x0;x<=x1;x+=24)p.push([x,y+Math.sin(x*.0061+a)*amp+Math.sin(x*.017+b)*amp*.38+(r()-.5)*4]);p.push([x1,base]);return p}
function chedi(g,x,y,h,c){const w=h*.34;g.beginPath();g.moveTo(x-w,y);g.lineTo(x-w*.8,y-h*.14);g.lineTo(x-w*.62,y-h*.16);g.bezierCurveTo(x-w*.6,y-h*.46,x-w*.14,y-h*.42,x-w*.14,y-h*.56);g.lineTo(x-w*.05,y-h*.62);g.lineTo(x,y-h);g.lineTo(x+w*.05,y-h*.62);g.lineTo(x+w*.14,y-h*.56);g.bezierCurveTo(x+w*.14,y-h*.42,x+w*.6,y-h*.46,x+w*.62,y-h*.16);g.lineTo(x+w*.8,y-h*.14);g.lineTo(x+w,y);g.fillStyle=c;g.fill()}
/* paper and canvas grain, multiplied over the finished frame */
const noise=make(g=>{const d=g.createImageData(W,H),r=rnd(77);for(let i=0;i<d.data.length;i+=4){const v=232+r()*23;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);for(let i=0;i<900;i++)oval(g,r()*W,r()*H,8+r()*30,6+r()*20,`rgba(120,100,80,${.012+r()*.02})`)});
function finish(vig=.45,c='20,10,30'){X.save();X.globalCompositeOperation='multiply';X.globalAlpha=.75;X.drawImage(noise,0,0);X.restore();rect(X,0,0,W,H,rad(X,640,290,260,860,rgba(c,0),rgba(c,vig)))}
/* blur by shrinking and growing (works on every phone) */
const sm=[make(0,320,150),make(0,80,38)];
function blurred(src){const a=sm[0].getContext('2d'),b=sm[1].getContext('2d');a.clearRect(0,0,320,150);a.drawImage(src,0,0,320,150);b.clearRect(0,0,80,38);b.drawImage(sm[0],0,0,80,38);a.clearRect(0,0,320,150);a.drawImage(sm[1],0,0,320,150);return sm[0]}
function bloom(a,src=cv){if(a<=0)return;const b=blurred(src);X.save();X.globalCompositeOperation='lighter';X.globalAlpha=clamp(a);X.drawImage(b,0,0,W,H);X.restore()}
function cam(z,fx=640,fy=300){X.translate(fx,fy);X.scale(z,z);X.translate(-fx,-fy)}
function fireflies(T,n,seed,x0,y0,w,h,a=1,c='215,255,140'){const r=rnd(seed);for(let i=0;i<n;i++){const x=x0+r()*w+Math.sin(T*(.3+r()*.5)+r()*9)*40,y=y0+r()*h+Math.sin(T*(.5+r()*.6)+r()*9)*24,b=Math.pow(.5+.5*Math.sin(T*(1.5+r()*2)+r()*9),2);light(x,y,14,c,a*b);light(x,y,3.5,'255,255,235',a*b)}}
function stars(T,n,seed,h,a=1,g=X){const r=rnd(seed);for(let i=0;i<n;i++){const x=r()*W,y=r()*h,s=.6+r()*1.6,b=a*(.35+.65*Math.abs(Math.sin(T*(.6+r())+r()*9)));g.globalAlpha=b;oval(g,x,y,s,s,'#fdf6e3');g.globalAlpha=1;if(i%23==0)sparkle(x,y,s*2,b*.7,'220,230,255',g)}}
function moon(x,y,r,a=1){light(x,y,r*6,'150,170,255',.3*a);light(x,y,r*2.4,'255,240,200',.55*a);X.save();X.globalAlpha=a;oval(X,x,y,r,r,rad(X,x-r*.3,y-r*.3,0,r*1.4,'#fffdf0','#ffe9a8','#e9c67a'));X.globalAlpha=.16*a;for(const [dx,dy,s] of[[-.3,.2,.22],[.25,-.15,.16],[.1,.42,.12]])oval(X,x+dx*r,y+dy*r,s*r,s*r*.8,'#b08a50');X.restore()}
/* mirror a picture into water, with ripples */
function mirror(src,sy,y,h,T,a=.6,amp=7){X.save();X.globalAlpha=a;for(let d=0;d<h;d+=3){const s=sy-d-3;if(s<0)break;X.drawImage(src,0,s,W,3,-12+Math.sin(d*.11-T*2.1)*amp*.6*(d/h+.15)+Math.sin(d*.045+T*1.3)*amp*.35,y+d,W+24,3.4)}X.restore()}
function leaf(g,x,y,l,w,a,c,vein){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-w,l,0);g.quadraticCurveTo(l*.5,w,0,0);g.fillStyle=c;g.fill();if(vein)line(g,[[0,0],[l*.92,0]],vein,1.5);g.restore()}
function palm(g,x,y,h,c,c2,sway=0){const tx=x+sway,ty=y-h;g.beginPath();g.moveTo(x-h*.028,y);g.quadraticCurveTo(x+14,y-h*.55,tx-h*.012,ty);g.lineTo(tx+h*.012,ty);g.quadraticCurveTo(x+28,y-h*.5,x+h*.028,y);g.fillStyle=c;g.fill();
 for(let i=0;i<9;i++){const a=-Math.PI*(1.12-i*.155),l=h*(.36+(i%3)*.04),ex=tx+Math.cos(a)*l+sway*.4,ey=ty+Math.sin(a)*l*.7+l*.42,mx=tx+Math.cos(a)*l*.55,my=ty+Math.sin(a)*l*.8-h*.05;
  for(let k=1;k<15;k++){const t=k/15,px=(1-t)**2*tx+2*(1-t)*t*mx+t*t*ex,py=(1-t)**2*ty+2*(1-t)*t*my+t*t*ey,len=l*.26*Math.sin(t*Math.PI*.85+.25);for(const s of[-1,1])leaf(g,px,py,len,len*.1,Math.atan2(ey-ty,ex-tx)+s*.85+.25*Math.sign(Math.cos(a))*(t),i%2?c:c2)}
  g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(mx,my,ex,ey);g.strokeStyle=c;g.lineWidth=3;g.stroke()}}

