/* A small painting engine. A picture is a list of "strokes" (tiny drawing jobs) run in order, so it can be shown at once or painted bit by bit. Canvas is 2000 x 1200; the safe area (never cropped) is x 200-1800, y 138-1062. */
const W=2000,H=1200,TAU=Math.PI*2;
function rng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=rng(1),S=[];
const rnd=(a,b)=>a+R()*(b-a), gauss=()=>(R()+R()+R()-1.5)/1.5;
const add=f=>S.push(f);
/* smooth curve through control points */
function spline(p,closed,step=9){const o=[],n=p.length,m=closed?n:n-1,at=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
 for(let i=0;i<m;i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),len=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.max(2,Math.ceil(len/step));
  for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}
 if(!closed)o.push(p[n-1]);return o}
function path(c,p,close=true){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);if(close)c.closePath()}
function ell(cx,cy,rx,ry,n=14){return Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*TAU)*rx,cy+Math.sin(i/n*TAU)*ry])}
function deform(p,amt,depth){for(let d=0;d<depth;d++){const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);o.push(a,[(a[0]+b[0])/2+gauss()*len*amt,(a[1]+b[1])/2+gauss()*len*amt])}p=o}return p}
/* flat opaque shape, optional outline */
function fill(p,color,{line,lw=3,alpha=1,smooth=true}={}){const q=smooth?spline(p,true):p;add(c=>{c.globalAlpha=alpha;c.fillStyle=color;path(c,q);c.fill();if(line){c.strokeStyle=line;c.lineWidth=lw;c.lineJoin='round';c.stroke()}c.globalAlpha=1})}
/* watercolour wash: many faint, ragged copies of one shape, then pigment pooling and pale blooms inside it */
function wash(p,color,{a=.6,layers=14,j=.16,edge=.14,op='multiply',smooth=true,soft=1,mottle=1}={}){const base=deform(smooth?spline(p,true,60):p,j*.6,2),n=Math.round(layers*1.5),one=1-Math.pow(1-a,1/(n*.72));
 const xs=base.map(v=>v[0]),ys=base.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),size=Math.min(x1-x0,y1-y0);
 for(let i=0;i<n;i++){const q=deform(i%3?base:deform(base,j*1.1*soft,2),j*(.7+.8*soft*(i/n)),3);add(c=>{c.globalCompositeOperation=op;c.globalAlpha=one;c.fillStyle=color;path(c,q);c.fill();if(i%7==3){c.globalAlpha=edge;c.strokeStyle=color;c.lineWidth=2.5;c.stroke()}c.globalAlpha=1;c.globalCompositeOperation='source-over'})}
 if(!mottle||size<24)return;const clip=deform(base,j*.5,2),spots=Array.from({length:Math.min(28,6+((x1-x0)*(y1-y0)/9000|0))},(_,i)=>({x:rnd(x0,x1),y:rnd(y0,y1),r:rnd(.18,.6)*size+8,pale:i%3==0}));
 for(let k=0;k<spots.length;k+=4){const part=spots.slice(k,k+4);add(c=>{c.save();path(c,clip);c.clip();for(const s of part){const g=c.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r),col=s.pale?'#fbf6e8':color;g.addColorStop(0,col+(s.pale?'38':'00'));g.addColorStop(.78,col+(s.pale?'14':'2e'));g.addColorStop(1,col+'00');c.globalCompositeOperation=s.pale?'source-over':op;c.fillStyle=g;c.fillRect(s.x-s.r,s.y-s.r,s.r*2,s.r*2)}c.restore()})}}
/* brush line that swells, thins and sometimes breaks */
function line(p,{w=8,color='#3b2c23',gap=0,alpha=.9,closed=false,taper=true,jit=1}={}){const q=spline(p,closed,6),n=q.length,ph=rnd(0,9),segs=[];
 for(let i=1;i<n;i++){const t=i/n,br=Math.sin(i*.11+ph*3)+Math.sin(i*.047+ph)*.8;if(gap&&br>1.75-gap*2)continue;
  const wd=w*(taper?.35+.65*Math.sin(Math.PI*Math.min(.97,Math.max(.03,t))):1)*(1+Math.sin(i*.21+ph)*.22*jit);
  segs.push([q[i-1][0]+gauss()*jit*.7,q[i-1][1]+gauss()*jit*.7,q[i][0],q[i][1],wd])}
 for(let k=0;k<segs.length;k+=14){const part=segs.slice(k,k+14);add(c=>{c.strokeStyle=color;c.globalAlpha=alpha;c.lineCap='round';for(const s of part){c.lineWidth=s[4];c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(s[2],s[3]);c.stroke()}c.globalAlpha=1})}}
/* a single tapered blade or leaf: from (x,y), length l, leaning by lean */
function blade(x,y,l,lean,wd,color,alpha=.85){const tx=x+lean,ty=y-l,mx=x+lean*.25,my=y-l*.6;add(c=>{c.globalAlpha=alpha;c.fillStyle=color;c.beginPath();c.moveTo(x-wd/2,y);c.quadraticCurveTo(mx-wd*.45,my,tx,ty);c.quadraticCurveTo(mx+wd*.45,my,x+wd/2,y);c.fill();c.globalAlpha=1})}
function dot(x,y,r,color,alpha=1){add(c=>{c.globalAlpha=alpha;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1})}
function leafShape(x,y,l,w,ang,color,edge){add(c=>{c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=color;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.45,-w,l,0);c.quadraticCurveTo(l*.45,w,0,0);c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.stroke()}c.restore()})}
function gradient(stops,x0=0,y0=0,x1=0,y1=H){add(c=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));c.fillStyle=g;c.fillRect(0,0,W,H)})}
function glow(x,y,r,color,op='source-over'){add(c=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.globalCompositeOperation=op;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalCompositeOperation='source-over'})}
/* paper grain, laid over the finished picture */
let GRAIN;
function grain(strength){if(!GRAIN){const g=rng(7);GRAIN=document.createElement('canvas');GRAIN.width=GRAIN.height=512;const x=GRAIN.getContext('2d'),im=x.createImageData(512,512);for(let i=0;i<im.data.length;i+=4){const v=255-Math.pow(g(),2)*90;im.data[i]=v;im.data[i+1]=v-2;im.data[i+2]=v-8;im.data[i+3]=255}x.putImageData(im,0,0);for(let k=0;k<900;k++){x.strokeStyle='rgba(120,100,70,.10)';x.beginPath();const px=g()*512,py=g()*512;x.moveTo(px,py);x.lineTo(px+g()*14-7,py+g()*14-7);x.stroke()}}
 add(c=>{c.globalCompositeOperation='multiply';c.globalAlpha=strength;c.fillStyle=c.createPattern(GRAIN,'repeat');c.fillRect(0,0,W,H);c.globalAlpha=1;c.globalCompositeOperation='source-over'})}
/* one touch of a loaded brush: ragged, see-through, darker at the rim */
function dab(x,y,rx,ry,ang,color,a=.4,op='multiply'){const c0=Math.cos(ang),s0=Math.sin(ang),p=deform(ell(0,0,rx,ry,9).map(q=>[x+q[0]*c0-q[1]*s0,y+q[0]*s0+q[1]*c0]),.16,3);
 add(c=>{c.globalCompositeOperation=op;c.globalAlpha=a;c.fillStyle=color;path(c,p);c.fill();c.globalAlpha=a*.45;c.strokeStyle=color;c.lineWidth=1.5;c.stroke();c.globalAlpha=1;c.globalCompositeOperation='source-over'})}
/* many dabs gathered into a clump: leaves, bushes, water, sky */
function clump(cx,cy,rx,ry,cols,n,size,{a=.32,ang=0,spin=1,flat=.55,op,even=false}={}){for(let i=0;i<n;i++){const r=size*rnd(.5,1.3);dab(cx+(even?R()*1.6-.8:gauss())*rx,cy+(even?R()*1.6-.8:gauss())*ry,r,r*flat*rnd(.7,1.2),ang+gauss()*spin,cols[R()*cols.length|0],a*rnd(.6,1.3),op)}}
