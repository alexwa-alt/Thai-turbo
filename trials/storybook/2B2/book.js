const cv=document.getElementById('c'),X=cv.getContext('2d'),$=id=>document.getElementById(id);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img={};
const load=(n,src)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{img[n]=i;ok()};i.onerror=no;i.src=src});
const H=900;let W=1600,V={s:1,x:0,y:0};
function size(){const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;
 W=Math.max(1600,Math.min(1950,H*cv.width/cv.height));V.s=Math.min(cv.width/W,cv.height/H);V.x=(cv.width-W*V.s)/2;V.y=(cv.height-H*V.s)/2}
const view=()=>new DOMMatrix().translate(V.x,V.y).scale(V.s);

/* ---------- puppets: card pieces on split pins ---------- */
class Puppet{
 /* rig rows: [name, parent, image, pivot in the piece, where that pin sits, scale, turn, swing limit] */
 constructor(rig,order,opt={}){this.p={};this.order=order;this.opt=opt;this.base=new DOMMatrix();
  for(const [n,parent,im,pivot,at,s,rot,lim] of rig)this.p[n]={n,parent,im,pivot,at,s,rot,lim,a:0,v:0,goal:0};
  const m=(q)=>new DOMMatrix().translate(...q.at).rotate(q.rot*180/Math.PI).scale(q.s).translate(-q.pivot[0],-q.pivot[1]);
  for(const p of Object.values(this.p))if(p.parent){const q=this.p[p.parent],l=m(q).inverse().transformPoint({x:p.at[0],y:p.at[1]});p.joint=[l.x,l.y];p.rel=p.rot-q.rot;p.srel=p.s/q.s}}
 matrices(){const M={};for(const p of Object.values(this.p)){const turn=(p.goal+p.a)*180/Math.PI;
   M[p.n]=p.parent?M[p.parent].translate(...p.joint).rotate(p.rel*180/Math.PI+turn).scale(p.srel).translate(-p.pivot[0],-p.pivot[1])
    :this.base.translate(...p.at).rotate(p.rot*180/Math.PI+turn).scale(p.s).translate(-p.pivot[0],-p.pivot[1])}return M}
 tick(dt){for(const p of Object.values(this.p)){if(drag&&drag.p===p)continue;p.v+=(-70*p.a-4.2*p.v)*dt;p.a=Math.max(-3,Math.min(3,p.a+p.v*dt))}}
 /* a posed step: four small jumps to the new angles, then a loose swing on the pin */
 pose(to){if(still){for(const n in this.p)this.p[n].goal=(to[n]||0)*Math.PI/180;return}
  const from={};for(const n in this.p)from[n]=this.p[n].goal;const id=this.step=(this.step||0)+1;
  [1,2,3,4].forEach(s=>setTimeout(()=>{if(this.step!==id)return;for(const n in this.p){const t=(to[n]||0)*Math.PI/180;this.p[n].goal=from[n]+(t-from[n])*s/4;if(s===4)this.p[n].v+=(t-from[n])*(this.opt.kick??1.9)}},s*110))}
 draw(shadow=true,C=X,withPins=true){const M=this.matrices(),V0=view();
  const piece=(n,clip)=>{C.save();C.setTransform(V0.multiply(M[n]));if(clip instanceof Path2D)C.clip(clip);else if(clip){C.beginPath();clip.forEach(([x,y],i)=>C[i?'lineTo':'moveTo'](x,y));C.clip()}
   if(shadow){C.shadowColor='rgba(41,37,30,.42)';C.shadowBlur=7*V.s;C.shadowOffsetX=6*V.s;C.shadowOffsetY=8*V.s}C.drawImage(img[this.p[n].im],0,0);C.restore()};
  for(const o of this.order){const [n,clip,pins]=[].concat(o);if(n)piece(n,clip);
   for(const k of (withPins&&pins)||[]){const q=M[k].transformPoint({x:this.p[k].pivot[0],y:this.p[k].pivot[1]}),r=15*Math.hypot(M[k].a,M[k].b)*(this.opt.pin||1);
    C.save();C.setTransform(V0);C.shadowColor='rgba(41,37,30,.6)';C.shadowBlur=3*V.s;C.shadowOffsetX=2*V.s;C.shadowOffsetY=3*V.s;C.drawImage(img.pin,q.x-r,q.y-r,2*r,2*r);C.restore()}}}
 point(n,x,y){return this.matrices()[n].transformPoint({x,y})}
}
const probe=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),alpha={};
function solid(im,u,v){let a=alpha[im];if(!a){const i=img[im];probe.canvas.width=i.width;probe.canvas.height=i.height;probe.drawImage(i,0,0);a=alpha[im]=probe.getImageData(0,0,i.width,i.height)}
 u=Math.round(u);v=Math.round(v);return u>=0&&v>=0&&u<a.width&&v<a.height&&a.data[(v*a.width+u)*4+3]>80}

/* Mekhala: pivots and tips measured on her parts sheet (shown 2000 wide) */
function mekhala(){
 const K=SHEET_W/2000;
 const R=[['hips',null,[1210,200],[455,600],.74,0,.25],['torso','hips',[775,470],[450,592],.72,0,.35],['head','torso',[356,472],[447,372],.72,.02,.5],
  ['upperA','torso',[342,665],[352,437],.72,[[342,862],[305,567]],2.6],['foreA','upperA',[780,630],[305,567],.68,[[740,905],[132,645]],2.2],
  ['upperB','torso',[1222,668],[516,431],.72,[[1222,862],[623,503]],2.6],['foreB','upperB',[1648,598],[623,503],.68,[[1655,885],[728,340]],2.2],
  ['thighA','hips',[342,1085],[398,668],.74,[[342,1320],[415,865]],1.1],['shinA','thighA',[762,1090],[415,865],.74,[[762,1330],[345,1060]],1.4],
  ['thighB','hips',[1220,1085],[478,668],.74,[[1220,1320],[535,852]],1.1],['shinB','thighB',[1645,1090],[535,852],.74,[[1645,1330],[552,1060]],1.4]];
 const local=(n,x,y)=>[x*K-PIECES[n].x,y*K-PIECES[n].y];
 const rig=R.map(([n,par,pv,at,s,turn,lim])=>{const rot=Array.isArray(turn)?Math.atan2(turn[1][1]-at[1],turn[1][0]-at[0])-Math.atan2(turn[0][1]-pv[1],turn[0][0]-pv[0]):turn;
  return [n,par,'m_'+n,local(n,...pv),at,s,rot,lim]});
 const poly=(n,a)=>a.map(([x,y])=>local(n,x,y));
 return new Puppet(rig,[['hips'],['thighB'],['shinB',null,['thighB','shinB']],['thighA'],['shinA',null,['thighA','shinA']],
  ['hips',poly('hips',[[1095,150],[1330,150],[1310,235],[1300,300],[1300,495],[1195,495],[1200,300],[1180,235],[1095,230]]),['hips']],
  ['head'],['torso',poly('torso',[[600,225],[735,225],[745,208],[810,208],[820,225],[950,225],[950,520],[600,520]]),['head']],
  ['upperA'],['foreA',null,['upperA','foreA']],['upperB'],['foreB',null,['upperB','foreB']]]);
}
/* The head goes behind the body, and the body's bare neck stub is cut off, so the head's neck tucks into the collar.
   The arm is one picture drawn twice, cut at the elbow, with a round overlap for the pin. */
function seated(who,x,y,s,o){
 const at=(from,to,origin)=>[origin[0]+(to[0]-from[0])*s,origin[1]+(to[1]-from[1])*s];
 const sh=at(o.neck,o.sh,[x,y]),el=at(o.arm,o.elbow,sh);
 const pu=new Puppet([['body',null,who+'Body',o.neck,[x,y],s,0,.08],['head','body',who+'Head',o.headPin,at(o.neck,o.seat,[x,y]),s*.9,0,.3],
   ['upper','body',who+'Arm',o.arm,sh,s,(o.rest||[0])[0]*Math.PI/180,1.6],['fore','upper',who+'Arm',o.elbow,el,s,(o.rest||[0,0])[1]*Math.PI/180,2]],[],{pin:1,kick:.35});
 const ey=o.elbow[1],half=up=>{const p=new Path2D();p.rect(-20,up?-20:ey,260,up?ey+20:420);p.moveTo(o.elbow[0]+o.r,ey);p.arc(o.elbow[0],ey,o.r,0,7);return p};
 const collar=new Path2D();o.collar.forEach(([a,b],i)=>collar[i?'lineTo':'moveTo'](a,b));
 pu.order=[['head'],['body',collar],['upper',half(true)],['fore',half(false),['upper','fore']]];return pu}
let child,gran,mek;
const MEK_POSES=[{},{head:-6,torso:-4,upperB:-28,foreB:-22,upperA:24,foreA:30,thighB:-14,shinB:22},{head:5,torso:5,upperB:14,foreB:10,upperA:-22,foreA:-30,thighA:12,shinA:-10},
 {head:8,torso:8,upperB:38,foreB:34,upperA:40,foreA:-12,thighA:-10,shinA:24,thighB:-6,shinB:8},{head:-4,torso:-7,upperB:-14,foreB:18,upperA:-36,foreA:18,thighB:10}];

/* ---------- the words ---------- */
const PAGES=[
 {cam:0,lines:[['Child','ยาย เสียงอะไร','Yaai, sǐang à-rai','Grandma, what’s that noise?','child'],['Grandma','ฟังนะ ยายจะเล่า','Fang ná, yaai jà lâo','Listen. I’ll tell you.','gran']]},
 {cam:1700,lines:[['','เมขลาเต้นรำบนเมฆ','Mêek-kà-lǎa dtên-ram bon mêek','Mekhala dances on the clouds.',''],['Mekhala','ลูกแก้วของฉันสวยไหม','Lûug-gâew kǒhng chǎn sǔai mái','Is my crystal pretty?','mek']]}];

/* ---------- sound: thunder made in code ---------- */
let AC,muted=false;
function thunder(vol=1,len=2.4){if(muted||!AC)return;const n=AC.sampleRate*len|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;
 for(let i=0;i<n;i++){const t=i/AC.sampleRate;l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5*Math.min(1,t*12)*Math.exp(-t*1.7)*(.7+.3*Math.sin(t*23)*Math.sin(t*7.3))}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=420;g.gain.value=vol;s.connect(f).connect(g).connect(AC.destination);s.start()}

/* ---------- state ---------- */
let mode='wait',T=0,title=0,page=0,line=0,cam=0,walk=null,flash=0,lastFlash=-9,veil=0,danceT=0,dance=0,drag=null,heard={};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,clamp=t=>Math.max(0,Math.min(1,t));
const bell=(t,a,b,c,d)=>t<a||t>d?0:t<b?(t-a)/(b-a):t<c?1:1-(t-c)/(d-c);   // fade in, hold, fade out

function words(){const l=PAGES[page].lines[line];$('words').hidden=mode!=='book'||!!walk;$('words').className=page?'side':'';
 $('who').textContent=l[0];$('th').textContent=l[1];$('rom').textContent=l[2];$('en').textContent=l[3];
 $('back').hidden=mode!=='book'||!!walk||(!page&&!line);$('next').hidden=mode!=='book'||!!walk;
 const end=page===PAGES.length-1&&line===PAGES[page].lines.length-1;$('next').textContent=end?'Start again':'Next ▸'}
function speak(){const who=PAGES[page].lines[line][4];
 if(who==='child'){child.pose({upper:-36,fore:-22,head:-6});gran.pose({head:-3})}
 else if(who==='gran'){child.pose({head:4});gran.pose({upper:14,fore:68,head:5})}
 else if(who==='mek'){mek.pose(MEK_POSES[1]);danceT=-1.2}
 words()}
function go(to){const dir=Math.sign(to.page-page);page=to.page;line=to.line;
 if(dir&&!still){walk={from:cam,to:PAGES[page].cam,t:0};words()}else{cam=PAGES[page].cam;speak()}}
function next(){if(mode!=='book'||walk)return;const p=PAGES[page];
 if(line<p.lines.length-1)go({page,line:line+1});else if(page<PAGES.length-1){thunder(.5,1.8);go({page:page+1,line:0})}else begin()}
function back(){if(mode!=='book'||walk)return;if(line)go({page,line:line-1});else if(page)go({page:page-1,line:PAGES[page-1].lines.length-1})}
function begin(){mode='title';title=still?6.9:0;page=line=0;cam=0;walk=null;heard={};child.pose({});gran.pose({});mek.pose({});dance=0;danceT=0;words();$('start').hidden=true}
function enter(){mode='book';veil=still?0:1;speak()}

/* ---------- the title card: a dark toy theatre ---------- */
function opening(){ /* the theatre fills the view; S is the opening of its stage */
 const s=Math.min(W/1632,H/918),w=1632*s,h=918*s,x=(W-w)/2,y=(H-h)/2;return {x,y,w,h,S:{x:x+w*.19,y:y+h*.3,w:w*.62,h:h*.57}}}
function plaque(cx,cy,w,h,turn,lines){X.save();X.translate(cx,cy-h/2-34);X.rotate(turn);
 X.strokeStyle='#3a3025';X.lineWidth=3;for(const dx of [-w*.38,w*.38]){X.beginPath();X.moveTo(dx,0);X.lineTo(dx,44);X.stroke()}
 X.shadowColor='#000a';X.shadowBlur=12*V.s;X.shadowOffsetY=8*V.s;X.fillStyle='#dcc795';X.beginPath();
 const n=18;for(let i=0;i<=n;i++)X.lineTo(-w/2+w*i/n,34+(i%2?4:0));for(let i=n;i>=0;i--)X.lineTo(-w/2+w*i/n,34+h-(i%3?0:5));X.fill();X.shadowColor='transparent';
 X.strokeStyle='#704b32';X.lineWidth=4;X.strokeRect(-w/2+9,34+10,w-18,h-20);X.fillStyle='#29251e';X.textAlign='center';X.textBaseline='middle';
 lines.forEach(([t,f,dy])=>{X.font=f;X.fillText(t,0,34+h/2+dy)});
 for(const dx of [-w*.38,w*.38]){X.drawImage(img.pin,dx-9,35,18,18);X.drawImage(img.pin,dx-7,-7,14,14)}X.restore()}
const off=document.createElement('canvas');
function drawTitle(t){const o=opening(),S=o.S,cx=S.x+S.w/2;
 const f1=still?0:bell(t,1,1.5,2.1,2.9),f2=still?0:bell(t,3,3.5,4,4.7),lit=still?1:clamp((t-4.6)/.8);
 const mx=S.x+S.w*.76,my=S.y+S.h*.2,ms=.22;mek.base=new DOMMatrix().translate(mx-450*ms,my-300*ms).scale(ms);
 const cr=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y);
 const z=still?0:ease(clamp((t-7.2)/1.5)),zoom=1+z*z*14;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);X.globalAlpha=.2;X.drawImage(img.sky,img.sky.width*.55,0,img.sky.width*.45,img.sky.height,0,0,cv.width,cv.height);X.globalAlpha=1;
 X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 const V0={...V};V={s:V.s*zoom,x:V.x+V.s*cr.x*(1-zoom),y:V.y+V.s*cr.y*(1-zoom)};
 X.setTransform(view());
 const B=[S.x-40,S.y-60,S.w+80,S.h+100],sw=img.sky.width,sh=img.sky.height;
 X.drawImage(img.sky,sw*.52,0,sh*B[2]/B[3],sh,...B);
 X.globalCompositeOperation='multiply';const g=X.createRadialGradient(cx,S.y+S.h*.25,40,cx,S.y+S.h*.5,S.w*.72);g.addColorStop(0,'#77767c');g.addColorStop(1,'#2e2924');X.fillStyle=g;X.fillRect(...B);
 /* a flash lights the painted clouds from behind, so their torn edges show */
 const glow=(a,c,mode)=>{if(a<=0)return;X.globalCompositeOperation=mode;X.globalAlpha=a;X.fillStyle=c;X.fillRect(...B);X.globalAlpha=1};
 glow(f1,'#b9a878','screen');glow(f2*.75,'#8d9aa6','screen');X.globalCompositeOperation='source-over';
 const shadowA=Math.max(f1,lit*.5);if(shadowA>0){X.globalAlpha=shadowA;const h=S.h*.98,w=h*img.shadow.width/img.shadow.height;X.drawImage(img.shadow,S.x+S.w*.1,S.y+S.h-h+8,w,h);X.globalAlpha=1}
 const mekA=still?1:Math.max(f2,lit);
 if(mekA>0){ /* a moonlit patch behind her, then her shape in one dark colour */
  X.setTransform(view());const hy=my+30,m=X.createRadialGradient(mx,hy,10,mx,hy,150);m.addColorStop(0,`rgba(205,196,160,${.6*mekA})`);m.addColorStop(1,'rgba(205,196,160,0)');X.fillStyle=m;X.fillRect(mx-150,hy-150,300,300);
  off.width=cv.width;off.height=cv.height;const o2=off.getContext('2d');mek.draw(false,o2,false);
  o2.setTransform(1,0,0,1,0,0);o2.globalCompositeOperation='source-in';o2.fillStyle='#18120e';o2.fillRect(0,0,off.width,off.height);
  X.setTransform(1,0,0,1,0,0);X.globalAlpha=mekA;X.drawImage(off,0,0);X.globalAlpha=1}
 const gem=Math.max(lit,f2);if(gem>0){X.setTransform(view());X.globalCompositeOperation='screen';const r=52+12*Math.sin(t*3)*(still?0:1)+z*40,q=X.createRadialGradient(cr.x,cr.y,0,cr.x,cr.y,r*2);q.addColorStop(0,`rgba(255,250,220,${gem})`);q.addColorStop(1,'rgba(255,230,150,0)');X.fillStyle=q;X.fillRect(cr.x-r*2,cr.y-r*2,r*4,r*4);X.globalCompositeOperation='source-over'}
 X.setTransform(view());X.drawImage(img.theatre,o.x,o.y,o.w,o.h);
 [[0,[['เมขลากับรามสูร','600 66px system-ui,sans-serif',2]],500,112,.3,4.8],[1,[['Mêek-kà-lǎa gàb Raam-má-sǔun','600 34px system-ui,sans-serif',1]],580,76,.58,5.5],[2,[['Mekhala and Ramasun','italic 34px Georgia,serif',1]],430,70,.83,6.2]].forEach(([i,ls,w,h,fy,at])=>{
  const u=still?9:t-at;if(u<0)return;const drop=still?1:ease(clamp(u/.45)),turn=still?0:.22*Math.exp(-u*1.8)*Math.sin(u*7+i*2.1)*(i%2?-1:1);
  X.setTransform(view());plaque(cx,S.y+S.h*fy-(1-drop)*S.h,w,h,turn,ls)});
 X.restore();V=V0;
 if(z>0){X.setTransform(1,0,0,1,0,0);X.globalAlpha=clamp((z-.45)/.55);X.fillStyle='#f3e4b4';X.fillRect(0,0,cv.width,cv.height);X.globalAlpha=1}
}

/* ---------- the wall ---------- */
let groundFill;
function prop(n,x,bottom,h,turn=0){const i=img[n],w=h*i.width/i.height;X.save();X.translate(x+w/2,bottom);X.rotate(turn);
 X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=9*V.s;X.shadowOffsetX=7*V.s;X.shadowOffsetY=7*V.s;X.drawImage(i,-w/2,-h,w,h);X.restore();return w}
const layer=p=>{X.setTransform(view());X.translate(-cam*p,0)};
function cloud(x,y,s){ /* tan backing card, with a pale layer glued on top and curls drawn on it */
 const shape=(k,dy0)=>{X.beginPath();for(const [dx,dy,r] of [[-105,8,48],[-42,-18,70],[38,-8,62],[108,12,44]]){X.moveTo(x+(dx*k+r*k)*s,y+(dy*k+dy0)*s);X.arc(x+dx*k*s,y+(dy*k+dy0)*s,r*k*s,0,7)}X.rect(x-115*k*s,y+(6*k+dy0)*s,230*k*s,50*k*s)};
 const card=(k,dy0,fill,blur,off)=>{X.save();X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=blur*V.s;X.shadowOffsetX=off*.7*V.s;X.shadowOffsetY=off*V.s;shape(k,dy0);X.fillStyle=fill;X.fill();
  X.shadowColor='transparent';X.clip();X.globalCompositeOperation='multiply';X.globalAlpha=.45;X.drawImage(img.sky,0,0,700,500,x-170*s,y-100*s,340*s,170*s);X.restore()};
 card(1,0,'#c9ac74',14,12);card(.8,4,'#e9e3cc',6,6);
 X.save();X.strokeStyle='#6f8290';X.lineWidth=4*s;X.lineCap='round';
 for(const [cx,cy,r,d] of [[-40,-6,30,1],[34,2,25,-1],[-84,18,18,1],[82,20,17,-1]]){X.beginPath();for(let i=0;i<=40;i++){const t=i/40,a=Math.PI+d*t*9,q=r*(1-t*.75);X[i?'lineTo':'moveTo'](x+(cx+q*Math.cos(a))*s,y+(cy+q*Math.sin(a))*s)}X.stroke()}
 X.restore()}
function ground(){ /* a bank of torn card under the house */
 X.beginPath();X.moveTo(-100,H);const top=[[-100,700],[80,682],[230,694],[420,678],[600,700],[780,712],[950,704],[1100,728],[1220,770],[1300,840],[1350,H]];
 top.forEach(([x,y],i)=>{X.lineTo(x,y);if(i<top.length-1){const [a,b]=top[i+1];for(let k=1;k<6;k++)X.lineTo(x+(a-x)*k/6,y+(b-y)*k/6+((k*37+i*11)%9-4))}});
 X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14*V.s;X.shadowOffsetY=-4*V.s;X.fillStyle='#8b6a43';X.fill();X.shadowColor='transparent';
 X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100,660,1450,300);X.restore()}
function drawWall(){
 const bob=walk?Math.sin(walk.t*22)*4:0,wob=k=>still?0:Math.sin(T*1.1+k)*6;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);X.globalAlpha=.2;X.drawImage(img.sky,img.sky.width*.55,0,img.sky.width*.45,img.sky.height,0,0,cv.width,cv.height);X.globalAlpha=1;
 X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 layer(.25);X.drawImage(img.sky,0,0,3600,H);
 layer(.45);prop('rockTall',1260,668,190);prop('spire',1310,505,150);prop('rockTall',2120,668,120);
 layer(.6);X.translate(0,bob); const sw=390*img.sea.width/img.sea.height;X.drawImage(img.sea,-60+wob(0),H-372+wob(2),sw,390);
 /* the boat rides on the sea: a wavy waterline cuts off the bottom of its hull */
 {const by=626+wob(1);X.save();X.beginPath();X.moveTo(1300,300);X.lineTo(1740,300);for(let x=1740;x>=1300;x-=10)X.lineTo(x,by-16+Math.sin(x*.07+(still?0:T*2))*5);X.clip();
  prop('boat',1390,by,190,still?0:Math.sin(T*.8)*.04);X.restore()}
 layer(1);X.translate(0,bob);
 if(cam<1500){prop('banana',-30,710,400,still?0:Math.sin(T*.7)*.012);prop('bamboo',430,700,350,still?0:Math.sin(T*.9+1)*.014);prop('house',60,722,440);
  prop('palm',1010,760,470,still?0:Math.sin(T*.6)*.018);ground();prop('jar',65,800,120);prop('shrub',1040,800,105);
  for(const p of [child,gran]){p.base=new DOMMatrix().translate(-cam,bob);p.draw()}
  layer(1);X.translate(0,bob);prop('riceShort',-40,915,130);prop('riceTall',1110,915,230);prop('fence',130,915,110)}
 const mx=PAGES[1].cam+W*.58,my=425+(still?0:Math.sin(T*1.3)*10),ms=.6;
 if(mx-cam<W+400){layer(1);cloud(mx-470,190,.7);cloud(mx+420,380,.9);
  mek.base=new DOMMatrix().translate(-cam,bob).translate(mx-450*ms,my-640*ms).scale(ms);mek.draw();layer(1);X.translate(0,bob);cloud(mx-20,my+(1115-640)*ms+62,1.2)}
 if(flash>0){const a=Math.min(1,flash),q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y);X.setTransform(view());X.globalCompositeOperation='screen';
  const g=X.createRadialGradient(q.x,q.y,0,q.x,q.y,800);g.addColorStop(0,`rgba(255,252,225,${a})`);g.addColorStop(.15,`rgba(255,236,170,${.7*a})`);g.addColorStop(1,'rgba(255,236,170,0)');X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over'}
 if(veil>0){X.setTransform(view());X.globalAlpha=veil;X.fillStyle='#f3e4b4';X.fillRect(0,0,W,H);X.globalAlpha=1}
 X.restore()}

/* ---------- time ---------- */
function tick(dt){T+=dt;flash=Math.max(0,flash-dt*1.6);veil=Math.max(0,veil-dt*1.1);
 for(const p of [child,gran,mek])p.tick(dt);
 if(mode==='title'){title+=dt;for(const [at,v,len] of [[.3,.8,2.6],[1.3,1,2.4],[3.3,.7,2]])if(!still&&title>=at&&!heard[at]){heard[at]=1;thunder(v,len)}
  if(!still&&title>=8.7)enter()}
 if(walk){walk.t+=dt/3.2;cam=walk.from+(walk.to-walk.from)*ease(clamp(walk.t));if(walk.t>=1){walk=null;speak()}}
 if(mode==='book'&&page===1&&!still&&!drag){danceT+=dt;if(danceT>2.1){danceT=0;dance=(dance+1)%MEK_POSES.length;mek.pose(MEK_POSES[dance])}}}
function draw(){if(mode==='title')drawTitle(title);else if(mode==='book')drawWall();else{X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height)}}

/* ---------- touch: flick a piece on its pin, or tap elsewhere to go on ---------- */
const world=e=>{const d=cv.width/cv.getBoundingClientRect().width;return [(e.clientX*d-V.x)/V.s,(e.clientY*d-V.y)/V.s]};
function hit(x,y){for(const pu of page?[mek]:[gran,child]){const M=pu.matrices();
  for(let i=pu.order.length-1;i>=0;i--){const n=[].concat(pu.order[i])[0];if(!n||n==='hips'||n==='body')continue;const l=M[n].inverse().transformPoint({x,y});
   for(const [dx,dy] of [[0,0],[24,0],[-24,0],[0,24],[0,-24]])if(solid(pu.p[n].im,l.x+dx,l.y+dy))return {pu,p:pu.p[n],M}}}return null}
const ang=(h,x,y)=>{const q=h.M[h.p.n].transformPoint({x:h.p.pivot[0],y:h.p.pivot[1]});return Math.atan2(y-q.y,x-q.x)};
let down=null;
cv.addEventListener('pointerdown',e=>{if(mode==='title'){if(still||title>.5)enter();return}if(mode!=='book'||walk)return;const [x,y]=world(e),h=hit(x,y);down={x:e.clientX,y:e.clientY};
 if(h){cv.setPointerCapture(e.pointerId);drag={...h,last:ang(h,x,y),t:performance.now()};h.p.v=0}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=world(e),p=drag.p,a=ang(drag,x,y),now=performance.now();let d=a-drag.last;d=Math.atan2(Math.sin(d),Math.cos(d));
 const na=Math.max(-p.lim,Math.min(p.lim,p.a+d)),dt=Math.max(.008,(now-drag.t)/1000);p.v=p.v*.4+.6*(na-p.a)/dt;p.a=na;drag.last=a;drag.t=now;
 if(drag.pu===mek&&(p.n==='foreB'||p.n==='upperB')&&Math.abs(p.v)>7&&T-lastFlash>1.5){flash=still?0:1.1;lastFlash=T;thunder(.9,2)}});
cv.addEventListener('pointerup',e=>{if(drag){if(performance.now()-drag.t>90)drag.p.v=0;drag.p.v=Math.max(-18,Math.min(18,drag.p.v));drag=null}else if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<12)next();down=null});
cv.addEventListener('pointercancel',()=>{drag=null;down=null});
$('next').onclick=next;$('back').onclick=back;
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'Sound off':'Sound on';$('mute').setAttribute('aria-pressed',muted);if(AC)muted?AC.suspend():AC.resume()};
$('start').onclick=()=>{try{AC=AC||new AudioContext();AC.resume()}catch(e){}begin()};
addEventListener('keydown',e=>{if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')back()});

Promise.all([...Object.entries(ART).map(([n,a])=>load(n,a.src)),...Object.entries(PIECES).map(([n,a])=>load(n==='pin'?'pin':'m_'+n,a.src))]).then(()=>{
 child=seated('child',520,590,.52,{neck:[137,40],seat:[122,92],headPin:[130,305],sh:[108,108],arm:[75,35],elbow:[100,168],r:34,rest:[-14,-66],
  collar:[[372,70],[167,58],[147,70],[130,84],[106,66],[84,48],[-28,40],[-28,420],[372,420]]});
 gran=seated('gran',870,545,.56,{neck:[238,40],seat:[251,68],headPin:[142,305],sh:[335,95],arm:[85,40],elbow:[118,190],r:42,
  collar:[[-20,60],[205,48],[228,66],[255,76],[278,52],[295,38],[420,30],[420,460],[-20,460]]});
 mek=mekhala();size();addEventListener('resize',size);
 let last=performance.now();const loop=now=>{tick(Math.min(.033,(now-last)/1000));last=now;draw();requestAnimationFrame(loop)};requestAnimationFrame(loop);window.ready=true});
/* for screenshots */
window.at={title:t=>{begin();title=t},page:(p,l)=>{mode='book';page=p;line=l;cam=PAGES[p].cam;veil=0;walk=null;$('start').hidden=true;speak()},walk:t=>{at.page(0,1);next();walk.t=t},get mode(){return mode}};
