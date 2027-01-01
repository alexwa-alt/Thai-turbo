const cv=document.getElementById('c');let X=cv.getContext('2d');const $=id=>document.getElementById(id);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img={};
const load=(n,src)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{img[n]=i;ok()};i.onerror=no;i.src=src});
const H=900;let W=1600,V={s:1,x:0,y:0};
function size(){const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;
 W=Math.max(1600,Math.min(1950,H*cv.width/cv.height));V.s=Math.min(cv.width/W,cv.height/H);V.x=(cv.width-W*V.s)/2;V.y=(cv.height-H*V.s)/2}
let drawn=0;   // counts frames, to know which puppets are on the picture now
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
    :this.base.translate(...p.at).rotate(p.rot*180/Math.PI+turn).scale(p.s).translate(-p.pivot[0],-p.pivot[1])}
  if(this.fold)this.bend(M);return M}
 /* a bow towards the reader: the top half shortens from the waist, and the head and arms come down with it */
 waist(){const b=this.p.body,i=img[b.im],y=b.pivot[1];return y+(i.height-y)*(this.opt.waist??.45)}
 bend(M){const c=1-.45*this.fold,root=this.p.torso?'torso':'body',piece=this.p[root];
  const w=root==='torso'?M.torso.transformPoint({x:piece.pivot[0],y:piece.pivot[1]}):M.body.transformPoint({x:piece.pivot[0],y:this.waist()});
  const F=new DOMMatrix().translate(w.x,w.y).scale(1,c).translate(-w.x,-w.y);
  for(const n in this.p){const p=this.p[n];if(n===root||n==='hips'||/thigh|shin/.test(n))continue;
   let q=p;while(q.parent&&q.parent!==root)q=this.p[q.parent];   // the limb this piece hangs from
   const j=M[q.n].transformPoint({x:q.pivot[0],y:q.pivot[1]}),dy=F.transformPoint(j).y-j.y;
   let m=new DOMMatrix().translate(0,dy).multiply(M[n]);
   if(n==='head'){const h=M[n].transformPoint({x:p.pivot[0],y:p.pivot[1]}),g=1+.1*this.fold;m=new DOMMatrix().translate(h.x,h.y+dy+14*this.fold*Math.hypot(M[n].a,M[n].b)).scale(g,g*(1-.14*this.fold)).translate(-h.x,-h.y).multiply(M[n])}
   M[n]=m}
  if(root==='torso')M.torso=F.multiply(M.torso);else this.folded=F}
 tick(dt){for(const p of Object.values(this.p)){if(drag&&drag.p===p)continue;p.v+=(-70*p.a-4.2*p.v)*dt;p.a=Math.max(-3,Math.min(3,p.a+p.v*dt))}}
 /* a posed step: four small jumps to the new angles, then a loose swing on the pin */
 pose(to){this.to=to;if(still){for(const n in this.p)this.p[n].goal=(to[n]||0)*Math.PI/180;return}
  const from={};for(const n in this.p)from[n]=this.p[n].goal;const id=this.step=(this.step||0)+1;
  [1,2,3,4].forEach(s=>setTimeout(()=>{if(this.step!==id)return;for(const n in this.p){const t=(to[n]||0)*Math.PI/180;this.p[n].goal=from[n]+(t-from[n])*s/4;if(s===4)this.p[n].v+=(t-from[n])*(this.opt.kick??1.9)}},s*110))}
 draw(shadow=true,C=X,withPins=true){const M=this.matrices(),V0=view();if(C===X)this.seen=drawn;
  const piece=(n,clip)=>{C.save();C.setTransform(V0.multiply(M[n]));if(clip instanceof Path2D)C.clip(clip);else if(clip){C.beginPath();clip.forEach(([x,y],i)=>C[i?'lineTo':'moveTo'](x,y));C.clip()}
   if(shadow){C.shadowColor='rgba(41,37,30,.42)';C.shadowBlur=7*V.s;C.shadowOffsetX=6*V.s;C.shadowOffsetY=8*V.s}
   const i=img[this.p[n].im];if(!(this.fold&&n==='body')){C.drawImage(i,0,0);C.restore();return}
   const y=this.waist();C.save();C.beginPath();C.rect(-50,y,i.width+100,i.height);C.clip();C.drawImage(i,0,0);C.restore();
   C.setTransform(V0.multiply(this.folded.multiply(M[n])));C.beginPath();C.rect(-50,-50,i.width+100,y+52);C.clip();C.drawImage(i,0,0);C.restore()};
  let order=this.order;if(this.fold>.15){const h=order.find(o=>[].concat(o)[0]==='head'),rest=order.filter(o=>o!==h),at=rest.findLastIndex(o=>/^(body|torso)$/.test([].concat(o)[0]));order=[...rest.slice(0,at+1),h,...rest.slice(at+1)]}
  for(const o of order){const [n,clip,pins]=[].concat(o);if(n)piece(n,clip);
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

/* Ramasun and the farmers: pins measured on their sheets shown 2000 wide */
const onSheet=(n,x,y)=>[x*ART[n].f-ART[n].ox,y*ART[n].f-ART[n].oy];
function ramasun(){
 const R=[['hips',null,[1250,270],[450,730],0,.2],['torso','hips',[765,540],[450,750],0,.3],['head','torso',[370,560],[450,452],0,.4],
  ['upperA','torso',[547,703],[345,505],[[545,912],[195,455]],2.4],['foreA','upperA',[847,697],[195,455],[[825,945],[72,318]],2.2],
  ['axe','foreA',[1697,505],[72,318],.74,1.2],
  ['upperB','torso',[1140,709],[560,505],[[1148,912],[690,640]],2.4],['foreB','upperB',[1455,697],[690,640],[[1435,945],[790,795]],2.2],
  ['thighA','hips',[533,1100],[360,880],[[518,1350],[300,1085]],1],['shinA','thighA',[836,1105],[300,1085],[[840,1360],[290,1300]],1.3],
  ['thighB','hips',[1153,1105],[540,880],[[1138,1355],[610,1085]],1],['shinB','thighB',[1446,1105],[610,1085],[[1450,1365],[615,1300]],1.3]];
 const rig=R.map(([n,par,pv,at,turn,lim])=>{const rot=Array.isArray(turn)?Math.atan2(turn[1][1]-at[1],turn[1][0]-at[0])-Math.atan2(turn[0][1]-pv[1],turn[0][0]-pv[0]):turn;
  return [n,par,'r_'+n,onSheet('r_'+n,...pv),at,.78,rot,lim]});
 return new Puppet(rig,[['upperB'],['foreB',null,['upperB','foreB']],['thighB'],['shinB',null,['thighB','shinB']],['thighA'],['shinA',null,['thighA','shinA']],
  ['hips',null,['hips']],['head'],['torso',null,['head']],['upperA'],['axe'],['foreA',null,['upperA','foreA']]],{pin:1,kick:1.2});
}
/* a standing farmer: head behind the body, one arm; the card tab on the arm is cut off */
function farmer(who,x,y,s,neck,headPin,sh,armSh,stubY,tabX){
 const k=ART[who+'Body'].f,at=p=>[x+(p[0]-neck[0])*k*s,y+(p[1]-neck[1])*k*s];
 const clip=(n,pts)=>{const c=new Path2D();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...onSheet(n,...p)));return c};
 return new Puppet([['body',null,who+'Body',onSheet(who+'Body',...neck),[x,y],s,0,.08],['head','body',who+'Head',onSheet(who+'Head',...headPin),at([neck[0],neck[1]+12]),s*.42,0,.3],
   ['arm','body',who+'Arm',onSheet(who+'Arm',...armSh),at(sh),s*.46,0,2.6]],
  [['head'],['body',clip(who+'Body',[[800,stubY-70],[968,stubY-70],[975,stubY],[1040,stubY],[1045,stubY-70],[1200,stubY-70],[1200,1400],[800,1400]])],
   ['arm',clip(who+'Arm',[[tabX,0],[1900,0],[1900,1400],[1450,1400],[1450,stubY+110],[tabX,stubY+110]]),['arm']]],{pin:1,kick:.5});
}
let ram,man,woman;

/* ---------- the words ---------- */
const STEP=2000;
/* each stop on the wall: where the words sit, how dark the storm is, and each line with what the puppets do */
const L=(who,th,rom,en,act)=>({who,th,rom,en,act});
const calm=()=>{for(const p of [child,gran,mek,ram,man,woman])p.pose({})};
const N=(th,rom,en,act)=>L('',th,rom,en,act);
const PAGES=[
 {at:'side',dark:0,lines:[N('ยายกับหลานอยู่บ้านริมทะเล','Yaai gàb lǎan yùu bâan rim tá-lee','Grandma and her grandchild are at their house by the sea.'),
   L('Child','ยาย เสียงอะไร','Yaai, sǐang à-rai','Grandma, what’s that noise?',()=>{child.pose({upper:-36,fore:-22,head:-6});gran.pose({head:-3})}),
   L('Grandma','ฟังนะ ยายจะเล่า','Fang ná, yaai jà lâo','Listen. I’ll tell you.',()=>{child.pose({head:4});gran.pose({upper:14,fore:68,head:5})})]},
 {at:'side',dark:0,lines:[N('นี่คือเมขลา นางฟ้าแห่งทะเล','Nêe kue Mêek-kà-lǎa, naang-fáa hàeng tá-lee','This is Mekhala, goddess of the sea.'),
   N('เมขลามีลูกแก้ววิเศษ','Mêek-kà-lǎa mee lûug-gâew wí-sèed','Mekhala has a magic crystal.',()=>mek.pose(MEK_POSES[1])),
   N('เมขลาเต้นรำบนเมฆ','Mêek-kà-lǎa dtên-ram bon mêek','She dances on the clouds.'),
   L('Mekhala','ลูกแก้วของฉันสวยไหม','Lûug-gâew kǒhng chǎn sǔai mái','Is my crystal pretty?',()=>mek.pose(MEK_POSES[1]))]},
 {at:'mid',dark:.18,lines:[N('นี่คือรามสูร ยักษ์ที่มีขวาน','Nêe kue Raam-má-sǔun, yág têe mee kwǎan','This is Ramasun, a giant with an axe.',()=>{ram.pose({head:-6});mek.pose(MEK_POSES[2])}),
   N('รามสูรเห็นลูกแก้ว','Raam-má-sǔun hěn lûug-gâew','Ramasun sees the crystal.',()=>ram.pose({head:-10,torso:-4})),
   L('Ramasun','สวยจัง ผมอยากได้','Sǔai jang. Phǒm yàag dâai','So pretty! I want it.',()=>ram.pose({head:8,upperA:-14,upperB:-40}))]},
 {at:'mid',dark:.28,lines:[L('Ramasun','ให้ผมได้ไหม','Hâi phǒm dâai mái','Will you give it to me?',()=>{ram.pose({head:6,torso:-6,upperB:25,foreB:30});mek.pose({})}),
   L('Mekhala','ไม่ให้ นี่ของฉัน','Mâi hâi. Nêe kǒhng chǎn','No. It’s mine.',()=>{mek.pose({head:12,torso:-7,upperB:26,foreB:-40,upperA:-18});ram.pose({head:-5})}),
   N('รามสูรโกรธมาก','Raam-má-sǔun gròod mâag','Ramasun is very angry.',()=>ram.pose({head:14,torso:-10,upperA:18,foreA:14,upperB:-30}))]},
 {at:'mid',dark:.4,lines:[N('เมขลาหนี รามสูรวิ่งตาม','Mêek-kà-lǎa něe. Raam-má-sǔun wîng dtaam','Mekhala flies away. Ramasun runs after her.'),
   L('Ramasun','รอด้วย','Roh dûai','Wait for me!'),L('Mekhala','จับฉันสิ','Jàb chǎn sì','Catch me!',()=>leapNow())]},
 {at:'mid',dark:.48,lines:[N('เมขลายกลูกแก้วขึ้น','Mêek-kà-lǎa yóg lûug-gâew kûen','Mekhala lifts the crystal up.',()=>{mek.pose({upperB:-22,foreB:-8,head:-6});ram.pose({head:-6})}),
   L('Mekhala','ดูสิ สว่างไหม','Duu sì. Sà-wàang mái','Look! Is it bright?',()=>{mek.pose({upperB:-22,foreB:-8,head:-6});strike(1.1);lacqAt=T}),
   L('Ramasun','โอ๊ย ผมมองไม่เห็น','Óhi, phǒm mohng mâi hěn','Ow! I can’t see.',()=>ram.pose({upperB:-100,foreB:-105,head:14,torso:10})),
   L('Grandma','แสงของลูกแก้วคือฟ้าแลบ','Sǎeng kǒhng lûug-gâew kue fáa-lâeb','The light from the crystal is lightning.',()=>strike(.9))]},
 {at:'mid',dark:.55,lines:[N('รามสูรขว้างขวาน','Raam-má-sǔun kwâang kwǎan','Ramasun throws his axe.',()=>throwAxe()),
   N('ขวานไม่โดนเมขลา','Kwǎan mâi dohn Mêek-kà-lǎa','The axe misses Mekhala.',()=>throwAxe()),
   N('ขวานบินกลับมาหารามสูร','Kwǎan bin glàb maa hǎa Raam-má-sǔun','The axe flies back to Ramasun.',()=>throwAxe()),
   L('Child','ดังมาก','Dang mâag','So loud!',()=>throwAxe()),
   L('Grandma','ฟ้าร้องคือเสียงขวานผ่าฟ้า','Fáa-róhng kue sǐang kwǎan pàa fáa','Thunder is the sound of the axe splitting the sky.',()=>thunder(1,2.6))]},
 {at:'mid',dark:.45,rain:1,lines:[N('ฟ้าแลบและฟ้าร้องพาฝนมา','Fáa-lâeb láe fáa-róhng paa fǒn maa','Lightning and thunder bring the rain.',()=>{man.pose({head:-6});woman.pose({head:-6})}),
   N('ชาวนาต้องการฝนเพื่อปลูกข้าว','Chaao-naa dtôhng-gaan fǒn pûea bplùug kâao','Farmers need rain to grow rice.',()=>{man.pose({head:10});woman.pose({head:12})}),
   N('ชาวนาดีใจ','Chaao-naa dee-jai','The farmers are happy.',()=>{man.pose({arm:125,head:8});woman.pose({arm:105,head:6})})]},
 {at:'mid',dark:.14,lines:[N('ฝนหยุดแล้ว รามสูรยังไม่ได้ลูกแก้ว','Fǒn yùd láew. Raam-má-sǔun yang mâi dâai lûug-gâew','The rain stops. Ramasun still hasn’t got the crystal.',()=>{ram.pose({head:12});mek.pose({})}),
   L('Ramasun','ครั้งหน้าผมจะจับได้','Kráng nâa phǒm jà jàb dâai','Next time I’ll catch you.',()=>ram.pose({head:8,upperA:-20,torso:-4})),
   L('Mekhala','ลองดูสิ','Lohng duu sì','Just try!',()=>{mek.pose(MEK_POSES[3]);ram.pose({head:-6})})]},
 {at:'',dark:0,lines:[L('Child','พรุ่งนี้มาอีกไหม','Prûng-née maa èeg mái','Will they come again tomorrow?',()=>{child.pose({upper:-36,fore:-22,head:-8});gran.pose({head:-3})}),
   L('Grandma','ฝนมา เขาก็มา','Fǒn maa, káo gôh maa','When the rain comes, they come.',()=>{child.pose({head:4});gran.pose({upper:14,fore:68,head:6})})]}];
PAGES.forEach((p,i)=>p.cam=i*STEP);
let thrown=-1;
function strike(a){if(!still){flash=a;lastFlash=T}thunder(.9,2.2)}
const FLIGHT=2.1,WIND=.6;
function throwAxe(){thrown=T;if(page===6)slice();ram.pose({upperA:24,foreA:18,torso:8});setTimeout(()=>{if(page===6)ram.pose({upperA:-42,foreA:-20,torso:-8,upperB:30})},still?0:WIND*1000-150);
 setTimeout(()=>{if(page===6&&T-thrown>=WIND+FLIGHT-.2)ram.pose({upperA:-6})},still?0:(WIND+FLIGHT)*1000);thunder(1,2.6)}
/* 0 to 1 while the axe is in the air, otherwise -1 */
const flight=()=>{if(thrown<0||page!==6)return -1;if(still)return .5;const u=(T-thrown-WIND)/FLIGHT;return u>=0&&u<1?u:-1}

/* ---------- sound: thunder made in code ---------- */
let AC,muted=false;
function thunder(vol=1,len=2.4){if(muted||!AC)return;const n=AC.sampleRate*len|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;
 for(let i=0;i<n;i++){const t=i/AC.sampleRate;l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5*Math.min(1,t*12)*Math.exp(-t*1.7)*(.7+.3*Math.sin(t*23)*Math.sin(t*7.3))}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=420;g.gain.value=vol;s.connect(f).connect(g).connect(AC.destination);s.start()}

let rain;
function rainSound(v){if(!AC)return;if(!rain){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(Math.random()<.004?1:.25);
  const s=AC.createBufferSource(),f=AC.createBiquadFilter();rain=AC.createGain();rain.gain.value=0;s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.5;s.connect(f).connect(rain).connect(AC.destination);s.start()}
 rain.gain.setTargetAtTime(v*.16,AC.currentTime,.5)}

/* ---------- state ---------- */
let mode='wait',T=0,title=0,page=0,line=0,cam=0,walk=null,flash=0,lastFlash=-9,veil=0,danceT=0,dance=0,drag=null,heard={};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,clamp=t=>Math.max(0,Math.min(1,t));
const bell=(t,a,b,c,d)=>t<a||t>d?0:t<b?(t-a)/(b-a):t<c?1:1-(t-c)/(d-c);   // fade in, hold, fade out

/* piece, middle of the face and half-width of the circle (as parts of the picture), ring colour */
const FACES={Child:['childHead',.55,.55,.5,'#55563a'],Grandma:['granHead',.42,.55,.52,'#5b6f7c'],Mekhala:['m_head',.66,.64,.5,'#874d38'],Ramasun:['r_head',.34,.66,.5,'#3f5a33']};
function face(who){const c=$('face'),f=FACES[who];c.hidden=!f;$('words').classList.toggle('said',!!f);$('th').style.color=f?f[4]:'';if(!f)return;
 const [n,fx,fy,fr,ink]=f,i=img[n],r=fr*i.width,g=c.getContext('2d');c.setAttribute('aria-label',who);g.clearRect(0,0,128,128);g.save();g.beginPath();g.arc(64,64,60,0,7);g.fillStyle='#fffaf0';g.fill();g.clip();
 g.drawImage(i,fx*i.width-r,fy*i.height-r,2*r,2*r,4,4,120,120);g.restore();g.beginPath();g.arc(64,64,60,0,7);g.lineWidth=7;g.strokeStyle=ink;g.stroke()}
/* each speaker gets the top corner on their own side of the picture; the narrator stays where the page puts it.
   Ramasun stands on the left on the chase and axe pages, and Mekhala on the right */
function corner(who){if(!who||page===1)return '';const swapped=page===4||page===6;
 return who==='Grandma'||(who==='Ramasun'&&!swapped)||(who==='Mekhala'&&swapped)?'right':'left'}
const BOX={Child:'paper',Grandma:'fan',Mekhala:'scroll',Ramasun:'slab'};   // the narrator's is a folding manuscript
function words(){const l=PAGES[page].lines[line];const fresh=Boxes.leave(mode!=='book'||walk?'':page+'.'+line);$('words').hidden=mode!=='book'||!!walk;$('words').className=corner(l.who)||PAGES[page].at;$('words').dataset.k=BOX[l.who]||'ms';
 face(l.who);$('th').textContent=l.th;$('rom').textContent=l.rom;$('en').textContent=l.en;
 $('back').hidden=mode!=='book'||!!walk||(!page&&!line);$('next').hidden=mode!=='book'||!!walk;
 const end=page===PAGES.length-1&&line===PAGES[page].lines.length-1;$('next').textContent=end?'The end ▸':'Next ▸';
 if(!$('words').hidden)draw();   // so the faces are where this line will find them
 Boxes.fit();if(fresh)Boxes.enter()}
function speak(){const l=PAGES[page].lines[line];grownAt=T;wonderLine();(l.act||(()=>{}))();rainSound(mode==='book'?PAGES[page].rain||0:0);words()}
function go(to){const dir=Math.sign(to.page-page);page=to.page;line=to.line;
 if(dir)calm();if(dir&&!still){walk={from:cam,to:PAGES[page].cam,t:0};words();rainSound(PAGES[page].rain||0)}else{cam=PAGES[page].cam;speak()}}
function next(){if(mode!=='book'||walk)return;const p=PAGES[page];
 if(line<p.lines.length-1)go({page,line:line+1});else if(page<PAGES.length-1){thunder(.5,1.8);go({page:page+1,line:0})}else{startEnd();words()}}
function back(){if(mode!=='book'||walk)return;if(line)go({page,line:line-1});else if(page)go({page:page-1,line:PAGES[page-1].lines.length-1})}
function begin(){resetWonder();$('end').hidden=true;mode='title';title=still?6.9+OPEN:0;page=line=0;cam=0;walk=null;heard={};calm();rainSound(0);thrown=-1;dance=0;danceT=0;words();$('start').hidden=true}
function enter(){mode='book';veil=still?0:1;farNext=T+.8;speak()}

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
 [[0,[['เมขลากับรามสูร','700 66px Charm,Mali,serif',2]],500,112,.3,4.8],[1,[['Mêek-kà-lǎa gàb Raam-má-sǔun','700 38px Charm,Mali,serif',1]],580,76,.58,5.5],[2,[['Mekhala and Ramasun','400 32px Mali,cursive',1]],430,70,.83,6.2]].forEach(([i,ls,w,h,fy,at])=>{
  const u=still?9:t-at;if(u<0)return;
  if(i===0){X.setTransform(view());boltTitle(cx,S.y+S.h*fy+4,w+40,h+24,u);return}const drop=still?1:ease(clamp(u/.45)),turn=still?0:.22*Math.exp(-u*1.8)*Math.sin(u*7+i*2.1)*(i%2?-1:1);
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
function ground(slope){ /* a bank of torn card under the house */
 X.beginPath();X.moveTo(slope?-45:-100,H);const top=[...(slope?[[-30,870],[5,790],[75,722],[140,700]]:[[-100,700],[80,682]]),[230,694],[420,678],[600,700],[780,712],[950,704],[1100,728],[1220,770],[1300,840],[1350,H]];
 top.forEach(([x,y],i)=>{X.lineTo(x,y);if(i<top.length-1){const [a,b]=top[i+1];for(let k=1;k<6;k++)X.lineTo(x+(a-x)*k/6,y+(b-y)*k/6+((k*37+i*11)%9-4))}});
 X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14*V.s;X.shadowOffsetY=-4*V.s;X.fillStyle='#8b6a43';X.fill();X.shadowColor='transparent';
 X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100,660,1450,300);X.restore()}
const put=(pu,x,y,sc,flip,anchor)=>{pu.base=new DOMMatrix().translate(x,y).scale(flip?-sc:sc,sc).translate(-450,-(anchor||640))};
const MEK_FEET=1115,RAM_FEET=1330;
/* sc is the screen position inside a stop; the camera and walking bob are added here */
let camX=0,bobY=0,stopX=0;
function actor(pu,x,y,sc,{flip=false,hide}={}){put(pu,stopX+x-camX,y+bobY,sc,flip,pu===ram?RAM_FEET:MEK_FEET);
 const order=pu.order;if(hide)pu.order=order.filter(o=>o[0]!==hide);pu.draw();pu.order=order}
function onCloud(pu,x,feet,sc,o){actor(pu,x,feet,sc,o);layer(1);X.translate(0,bobY);cloud(PAGES[o.i].cam+x,feet+62*sc/.6,2*sc)}
function flyingAxe(x,y,turn,h,side=1){ /* turned about the grip, so it leaves the hand and lands in it without a jump */const n='r_axe',i=img[n],w=h*i.width/i.height;X.save();X.translate(x,y);X.rotate(turn);X.scale(side,1);X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=8*V.s;X.shadowOffsetX=8*V.s;X.shadowOffsetY=10*V.s;const g=onSheet(n,1697,505);X.drawImage(i,-g[0]*w/i.width,-g[1]*h/i.height,w,h);X.restore()}
const bank=(x0)=>{layer(1);X.translate(x0,bobY);X.scale(W/1220,1);ground(true)};
function village(x0,slope){layer(1);X.translate(x0,bobY);prop('banana',-30,710,400,still?0:Math.sin(T*.7)*.012);prop('bamboo',430,700,350,still?0:Math.sin(T*.9+1)*.014);prop('house',60,722,440);
  prop('palm',1010,760,470,still?0:Math.sin(T*.6)*.018);ground(slope);prop('jar',65,800,120);prop('shrub',1040,800,105);
  for(const p of [child,gran]){p.base=new DOMMatrix().translate(x0-camX,bobY);p.draw()}
  layer(1);X.translate(x0,bobY);prop('riceShort',-40,915,130);prop('riceTall',1110,915,230);prop('fence',130,915,110)}
/* the paddy: each line of the rain page unfolds the rice one age further */
let grownAt=0;
const PADDY=[[60,792],[250,762],[445,806],[640,750],[990,772],[1150,828],[1345,896],[1520,876]],FRONT=[[-10,935],[320,925],[1210,935],[1430,940]];
const riceStage=()=>page>7?2:page<7?-1:walk?(walk.from<walk.to?-1:2):line;   // -1 bare, 0 sprouts, 1 green, 2 golden
const AGES=[['rice0',92],['rice2',190],['rice3',225]];
function clump(st,x,y,k){if(st<0)return;
 const u=still||page!==7?9:T-grownAt-.25-rnd(k+60)*1.1-(st?0:2.2),p=clamp(u/.8),sway=still?0:Math.sin(T*1.5+k)*.028,big=.72+(y-750)/500;
 const draw=(s,q)=>{const [n,h]=AGES[s],im=img[n],hh=h*big,w=hh*im.width/im.height,cut=.48;
  X.save();X.translate(x+w/2,y);X.rotate(sway*(s?1:.3));X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=8*V.s;X.shadowOffsetX=X.shadowOffsetY=6*V.s;
  if(q>=1)X.drawImage(im,-w/2,-hh,w,hh);
  else{ /* folded card: the foot stands up first, then the top half flips over the crease */
   const a=ease(clamp(q/.55)),b=clamp((q-.4)/.6),c=b<.75?-.7+1.82*ease(b/.75):1.12-.12*(b-.75)/.25,hinge=-hh*(1-cut)*a;
   X.drawImage(im,0,im.height*cut,im.width,im.height*(1-cut),-w/2,hinge,w,hh*(1-cut)*a);
   if(q>.4){X.translate(0,hinge);X.scale(1,c);X.drawImage(im,0,0,im.width,im.height*cut,-w/2,-hh*cut,w,hh*cut)}}
  X.restore()};
 if(u<=0){if(st>0)draw(st-1,1)}else draw(st,p)}
function water(st){if(st<0)return;const p=still||page!==7?1:clamp(((st>0?9:T-grownAt-2.2)-.3)/2.4);if(p<=0)return;
 X.save();X.globalAlpha=.55*p;X.fillStyle='#7d93a0';
 for(const [x,y,rx] of [[170,800,230],[520,848,300],[1000,812,250],[1390,890,260],[760,900,330],[120,900,240]]){X.beginPath();X.ellipse(x,y,rx*(.3+.7*p),rx*.11*p,0,0,7);X.fill()}
 X.strokeStyle='#dbe8ee';X.lineWidth=2;for(let k=0;k<26;k++){const t=(still?0:T*.6)+rnd(k),f=t-Math.floor(t);X.globalAlpha=p*.5*(1-f);X.beginPath();X.ellipse(rnd(k+4)*1500,790+rnd(k+9)*110,6+f*24,2+f*6,0,0,7);X.stroke()}
 X.restore()}
function frog(t,n,x,y,h,at,turn=0,flip=1){const p=clamp((t-at)/.35);if(p<=0)return;const im=img[n],w=h*im.width/im.height,pop=p<.7?p/.7*1.18:1.18-.18*(p-.7)/.3;
 X.save();X.translate(x,y);X.rotate(turn);X.scale(flip*pop,pop*(1+(still?0:.03*Math.sin(T*5+x))));X.shadowColor='rgba(41,37,30,.45)';X.shadowBlur=6*V.s;X.shadowOffsetX=X.shadowOffsetY=4*V.s;X.drawImage(im,-w/2,-h,w,h);X.restore()}
const frogTime=()=>still||page!==7?9:T-grownAt;
/* one frog jumps there and back, turning round between jumps. Drawn before the farmers, so it passes behind them */
function leaper(st){if(st<2)return;const t=frogTime(),A=740,B=1110,y=900,c=still?0:Math.max(0,t-2.6)%4,half=c<2?0:1,u=(c-half*2)/1.1,dir=half?-1:1;
 if(t>2.6&&!still&&u<1)frog(t,'frogLeap',(half?B:A)+dir*(B-A)*u,y-200*Math.sin(Math.PI*u),100,0,dir*(u-.5)*.9,dir);
 else{const turned=c-half*2>1.65;frog(t,'frogSit',(half?A:B)-(still||t<=2.6?B-A:0),y,88,2,0,still||t<=2.6?1:turned?-dir:dir)}}
function frogs(st){if(st<2)return;const t=frogTime();
 frog(t,'lily',400,898,120,.4);frog(t,'frogSit',345,892,96,.9);frog(t,'frogFront',1300,884,104,1.5);frog(t,'frogSit',1500,900,84,2.1,0,-1)}
const float=k=>still?0:Math.sin(T*1.3+k)*10;
const STOPS=[
 (x0)=>village(x0),
 (x0,i)=>{const mx=W*.58,y=425+float(0);layer(1);cloud(x0+mx-470,190,.7);cloud(x0+mx+420,380,.9);if(i===page)drawPuffs();onCloud(mek,mx,y+(MEK_FEET-640)*.6,.6,{i})},
 (x0,i)=>{layer(1);cloud(x0+W*.5,300,.6);const u=tear(x0),out=u<0?0:clamp(u/.35);if(i===page)drawPuffs();onCloud(mek,W*.13,660+float(0),.42,{i});
   if(out>0){X.save();X.globalAlpha=out;actor(ram,W*RAM_AT[0],RAM_AT[1]+(u<2.3?0:float(2)*.5)+70*(1-ease(out)),.55);X.restore()}layer(1);X.translate(0,bobY);cloud(x0+W*.8,905,1.7);cloud(x0+W*.92,930,1.3)},
 (x0,i)=>{layer(1);onCloud(mek,W*.17,700+float(0),.48,{i});onCloud(ram,W*.82,790+float(2),.46,{i})},
 (x0,i)=>{layer(1);cloud(x0+W*.08,800,1);
   onCloud(ram,W*.17,780+float(2),.45,{i,flip:true});chase(x0,i)},
 (x0,i)=>{onCloud(mek,W*.16,710+float(0),.5,{i});onCloud(ram,W*.83,790+float(2),.46,{i})},
 (x0,i)=>{const u=i===page?flight():-1;drawCuts(x0);onCloud(ram,W*.16,785+float(2),.46,{i,flip:true,hide:u>=0?'axe':undefined});
   onCloud(mek,W*.85,690+float(0),.42,{i});
   if(u>=0){const g=onSheet('r_axe',1697,505),h=ram.point('axe',...g),up=ram.point('axe',g[0],g[1]-200),M=ram.matrices().axe,side=M.a*M.d-M.b*M.c<0?-1:1,ang=Math.atan2(up.x-h.x,h.y-up.y),hx=h.x+cam,hy=h.y,
       tx=x0+W*.9,ty=250,k=Math.sin(Math.PI*u),size=img.r_axe.height*.78*.46;
     layer(1);flyingAxe(hx+(tx-hx)*k,hy+(ty-hy)*k-150*Math.sin(2*Math.PI*u),ang+side*u*Math.PI*8,size,side)}},
 (x0,i)=>{actor(mek,W*.88,390+float(0),.26,{});layer(1);cloud(x0+W*.88,405,.6);bank(x0);layer(1);X.translate(x0,bobY);
   const st=riceStage();water(st);
   PADDY.forEach(([x,y],k)=>clump(st,x,y,k));leaper(st);
   for(const p of [man,woman]){p.base=new DOMMatrix().translate(x0-camX,bobY);p.draw()}
   layer(1);X.translate(x0,bobY);FRONT.forEach(([x,y],k)=>clump(st,x,y,k+20));frogs(st)},
 (x0,i)=>{onCloud(mek,W*.14,600+float(0),.4,{i});layer(1);X.translate(x0+W-1350,bobY);ground(true);prop('rockTall',330,790,300);prop('rockSmall',520,815,120);prop('shrub',760,795,110);actor(ram,W*.83,825,.44);layer(1);X.translate(x0,bobY);prop('riceShort',W*.5,930,130)},
 (x0)=>village(x0,true)];
/* page 1: a storm far out to sea: small clouds layered high up, fine fast rain and a soft flicker */
let farAt=-9,farNext=1.5;
const rnd=k=>{const v=Math.sin(k*127.1+31.7)*43758.5453;return v-Math.floor(v)};   // the same scatter every frame
function farStorm(){
 const x=W-330,y=255,q=Math.max(0,1-Math.max(0,cam)/(STEP*.8)),   // shrinks away as the reader walks on
      u=T-farAt,a=still||u<0||u>1.5?0:Math.sin(Math.PI*u/1.5);
 layer(.45);
 /* each drop has its own speed, slant, length and start, and takes a new place across every time it falls */
 X.save();X.lineCap='round';
 for(let k=0;k<170;k++){const top=y+25+rnd(k)*55,drop=190+rnd(k+9)*80,t=(still?0:T*(1.5+rnd(k+3)*1.1))+rnd(k+5),n=Math.floor(t),f=t-n,
   px=x-250+rnd(k+n*13.7)*520-f*(14+rnd(k+7)*22),py=top+f*drop,len=6+rnd(k+2)*8;
  X.strokeStyle=`rgba(58,72,98,${(.35+rnd(k+4)*.45)*Math.min(1,(1-f)*3)*q*q})`;X.lineWidth=1+rnd(k+6)*.9;X.beginPath();X.moveTo(px,py);X.lineTo(px-len*.22,py+len);X.stroke()}
 X.restore();
 const cloudlet=(cx,cy,s,fill,tex,lit)=>{s*=q;const path=()=>{X.beginPath();for(const [dx,dy,q] of [[-92,20,34],[-48,-4,48],[8,-18,58],[62,2,44],[104,22,30],[-40,28,34],[22,30,36],[70,30,28]]){X.moveTo(cx+(dx+q)*s,cy+dy*s);X.arc(cx+dx*s,cy+dy*s,q*s,0,7)}};
  X.save();X.shadowColor='rgba(41,37,30,.38)';X.shadowBlur=8*V.s;X.shadowOffsetX=4*V.s;X.shadowOffsetY=7*V.s;path();X.fillStyle=fill;X.fill();X.shadowColor='transparent';X.clip();
  X.globalCompositeOperation='multiply';X.globalAlpha=.55;X.drawImage(img.sky,img.sky.width*tex,0,img.sky.width*.2,img.sky.height,cx-140*s,cy-90*s,290*s,165*s);
  if(lit>0){X.globalCompositeOperation='screen';X.globalAlpha=lit*.85;const g=X.createRadialGradient(cx,cy,4,cx,cy,140*s);g.addColorStop(0,'#fff3c4');g.addColorStop(1,'rgba(255,243,196,0)');X.fillStyle=g;X.fillRect(cx-140*s,cy-90*s,290*s,165*s)}
  X.restore()};
 const sway=k=>still?0:Math.sin(T*.35+k)*7;
 /* back row pale, front row dark */
 cloudlet(x-175+sway(0),y-28,.72,'#a3a4a8',.55,a*.3); cloudlet(x+50+sway(1),y-55,.8,'#999ba2',.7,a*.4); cloudlet(x+235+sway(2),y-20,.68,'#a3a4a8',.62,0);
 cloudlet(x-80+sway(3),y+2,.9,'#7b7f8c',.66,a*.7); cloudlet(x+145+sway(4),y+6,.86,'#747887',.75,a*.5);
 cloudlet(x-200+sway(5),y+38,.6,'#636879',.6,0); cloudlet(x+35+sway(6),y+34,.94,'#575c6d',.8,a); cloudlet(x+230+sway(7),y+40,.62,'#636879',.72,0);
 if(a>0&&cam<STEP*.25)shapes(x,y,a*q);
 if(a>.25){X.save();X.globalAlpha=a*q*q;X.strokeStyle='#fff6cf';X.shadowColor='#fff0a8';X.shadowBlur=14*V.s;X.lineWidth=4;X.lineJoin='round';X.beginPath();
  [[38,66],[18,104],[38,108],[12,152],[26,154],[8,190]].forEach(([dx,dy],i)=>X[i?'lineTo':'moveTo'](x+dx,y+dy));X.stroke();X.restore()}}
/* in the far flash, two tiny figures can be seen fighting inside the cloud */
const dim=document.createElement('canvas');
function shapes(x,y,a){const g=dim.getContext('2d');if(dim.width!==cv.width||dim.height!==cv.height){dim.width=cv.width;dim.height=cv.height}
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,dim.width,dim.height);
 put(mek,x-105-cam*.45,y+88,.17,false,MEK_FEET);mek.draw(false,g,false);put(ram,x+110-cam*.45,y+96,.14,false,RAM_FEET);ram.draw(false,g,false);
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#17131a';g.fillRect(0,0,dim.width,dim.height);
 X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=Math.min(1,a*1.3);X.drawImage(dim,0,0);X.restore()}

/* lightning: for a moment the whole wall is gold leaf on black lacquer */
let lacqAt=-9;
const lay1=document.createElement('canvas'),lay2=document.createElement('canvas'),lay3=document.createElement('canvas'),lay4=document.createElement('canvas'),lay5=document.createElement('canvas');
/* the black ground: comes in behind the white flash, holds, and fades */
function gilded(){const u=T-lacqAt;return still||u<.1||u>4.8?0:u<.3?(u-.1)/.2:u<3.9?1:(4.8-u)/.9}
function lacquer(k,seen){
 const u=T-lacqAt,w=cv.width,hh=cv.height;
 for(const c of [lay1,lay2,lay3,lay5])if(c.width!==w||c.height!==hh){c.width=w;c.height=hh}
 if(lay4.width!==w>>3){lay4.width=w>>3;lay4.height=hh>>3}
 /* the scene without its sky */
 const main=X,g=lay1.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,hh);
 X=g;X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 scenery(0);for(const i of seen){stopX=PAGES[i].cam;STOPS[i](stopX,i)}X.restore();X=main;
 const ctx=c=>{const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);return q};
 const paint=(q,mode,fill)=>{q.globalCompositeOperation=mode;q.fillStyle=fill;q.fillRect(0,0,w,hh)};
 /* the same scene in gold */
 const h=ctx(lay2);h.drawImage(lay1,0,0);paint(h,'saturation','#777');
 const m=h.createLinearGradient(0,0,w,hh);[[0,'#96661a'],[.3,'#f2cf6a'],[.5,'#8a5c14'],[.72,'#e9bd52'],[1,'#704a10']].forEach(([a,c])=>m.addColorStop(a,c));
 paint(h,'multiply',m);h.globalCompositeOperation='destination-in';h.drawImage(lay1,0,0);
 /* every edge in it: what is left when the picture is taken from a copy of itself moved a little */
 const e=ctx(lay3),d=Math.max(2,Math.round(2.4*V.s));paint(e,'source-over','#000');e.drawImage(lay1,0,0);e.globalCompositeOperation='difference';e.drawImage(lay1,d,d);
 paint(e,'saturation','#777');e.globalCompositeOperation='lighter';e.drawImage(lay3,0,0);e.drawImage(lay3,0,0);paint(e,'multiply','#ffd66b');
 const glow=ctx(lay4);glow.drawImage(lay3,0,0,lay4.width,lay4.height);
 const blaze=u<.2?0:u<.55?(u-.2)/.35:u<1.7?1-.65*(u-.55)/1.15:.35,fill=clamp((u-.75)/.8);
 const add=(img2,a,...box)=>{if(a<=0)return;X.globalCompositeOperation='lighter';X.globalAlpha=Math.min(1,a);X.drawImage(img2,...(box.length?box:[0,0]));X.globalCompositeOperation='source-over';X.globalAlpha=1};
 X.save();X.setTransform(view());X.globalAlpha=k*.98;X.fillStyle='#0c0805';X.fillRect(0,0,W,H);
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=k*fill;X.drawImage(lay2,0,0);X.globalAlpha=1;
 /* light bursts from the crystal: turning rays and one spreading ring */
 const q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y),burst=k*bell(u,.2,.5,1.1,2.4);
 if(burst>0){X.setTransform(view());X.globalCompositeOperation='lighter';const rg=X.createRadialGradient(q.x,q.y,10,q.x,q.y,1100);rg.addColorStop(0,`rgba(255,240,180,${.75*burst})`);rg.addColorStop(.4,`rgba(240,180,60,${.25*burst})`);rg.addColorStop(1,'rgba(240,180,60,0)');X.fillStyle=rg;
  for(let i=0;i<22;i++){const an=i/22*6.283+u*.25,half=.025+.05*rnd(i+11);X.beginPath();X.moveTo(q.x,q.y);X.lineTo(q.x+1500*Math.cos(an-half),q.y+1500*Math.sin(an-half));X.lineTo(q.x+1500*Math.cos(an+half),q.y+1500*Math.sin(an+half));X.fill()}
  const ring=clamp((u-.25)/1.1);X.strokeStyle=`rgba(255,232,150,${(1-ring)*burst})`;X.lineWidth=30*(1-ring)+3;X.beginPath();X.arc(q.x,q.y,40+1100*ring,0,7);X.stroke();X.globalCompositeOperation='source-over'}
 /* the gold outlines: they blaze first, then stay as bright edges on the leaf */
 X.setTransform(1,0,0,1,0,0);add(lay3,k*(blaze*.75+.1));add(lay3,k*(blaze-.4)*1.5);const halo=.08+Math.max(0,blaze-.35)*1.5;add(lay4,k*halo,0,0,w,hh);add(lay4,k*halo*.8,-w*.004,-hh*.004,w*1.008,hh*1.008);
 /* metal catching the light: two bright bands sweep across the gold and its edges */
 const band=ctx(lay5);band.drawImage(lay2,0,0);band.globalAlpha=.8;band.drawImage(lay3,0,0);band.globalAlpha=1;band.globalCompositeOperation='source-in';
 const at=((u*.55)%1.5)-.25,sg=band.createLinearGradient(0,0,w,hh*.9),stop=(p,c)=>sg.addColorStop(clamp(p),c);
 stop(at-.09,'rgba(255,250,220,0)');stop(at,'rgba(255,250,220,1)');stop(at+.09,'rgba(255,250,220,0)');stop(at+.22,'rgba(255,240,190,0)');stop(at+.25,'rgba(255,240,190,.8)');stop(at+.28,'rgba(255,240,190,0)');
 band.fillStyle=sg;band.fillRect(0,0,w,hh);add(lay5,k*fill*.65);
 /* flecks of gold leaf in the black, star glints on crown, crystal, axe and spire, and the painter's double border */
 X.setTransform(view());X.fillStyle='#ffd978';for(let i=0;i<340;i++){X.globalAlpha=k*(.12+.7*rnd(i+3)*(.5+.5*Math.sin(T*6+i)));const r=1+rnd(i+7)*2.8;X.fillRect(rnd(i)*W,rnd(i+500)*H*.65,r,r)}
 const star=(x,y,r,i)=>{const a=k*Math.max(0,Math.sin(u*4.2+i*2.3))**3;if(a<=0||u<.5)return;X.save();X.globalCompositeOperation='lighter';X.globalAlpha=a;X.translate(x,y);X.fillStyle='#fff6cf';X.shadowColor='#ffd45a';X.shadowBlur=14*V.s;
  X.beginPath();for(let j=0;j<8;j++){const an=j*Math.PI/4,q2=j%2?r*.14:r*(j%4?.62:1);X.lineTo(q2*Math.cos(an),q2*Math.sin(an))}X.fill();X.restore()};
 const pt=(pu,n,fx,fy)=>{const im=img[pu.p[n].im];return pu.point(n,im.width*fx,im.height*fy)};
 [[q,46],[pt(mek,'head',.5,.08),34],[pt(ram,'head',.5,.08),34],[pt(ram,'axe',.25,.15),40],[pt(mek,'torso',.5,.2),22],[pt(ram,'torso',.5,.25),24]].forEach(([p,r],i)=>star(p.x,p.y,r,i));
 for(let i=0;i<9;i++)star(rnd(i+70)*W,H*(.66+.3*rnd(i+80)),14+rnd(i+90)*16,i+6);
 X.globalAlpha=k;X.strokeStyle='#e8b444';X.lineWidth=5;X.strokeRect(14,14,W-28,H-28);X.lineWidth=1.5;X.strokeRect(27,27,W-54,H-54);
 X.restore()}
function scenery(bob){
 const wob=k=>still?0:Math.sin(T*1.1+k)*6;
 layer(.45);for(let x=0;x<9300;x+=2000){prop('rockTall',x+1260,668,190);prop('spire',x+1310,505,150);prop('rockTall',x+2120,668,120)}
 layer(.6);X.translate(0,bob);const sw=390*img.sea.width/img.sea.height,sx=-60+wob(0)-(run%(2*sw));
 for(let k=Math.floor((cam*.6-sx)/sw)-1;sx+k*sw<cam*.6+W;k++){const odd=((k%2)+2)%2;X.save();X.translate(sx+k*sw+(odd?sw:0),H-372+wob(2));if(odd)X.scale(-1,1);X.drawImage(img.sea,0,0,sw+1,390);X.restore()}
 {const by=626+wob(1);X.save();X.beginPath();X.moveTo(1300,300);X.lineTo(1740,300);for(let x=1740;x>=1300;x-=10)X.lineTo(x,by-16+Math.sin(x*.07+(still?0:T*2))*5);X.clip();
  prop('boat',1390,by,190,still?0:Math.sin(T*.8)*.04);X.restore()}}
function weather(){ /* the storm darkens the wall as the chase goes on */
 const f=Math.max(0,Math.min(PAGES.length-1,cam/STEP)),i=Math.floor(f),j=Math.min(PAGES.length-1,i+1),mix=k=>(PAGES[i][k]||0)*(1-(f-i))+(PAGES[j][k]||0)*(f-i);
 return {dark:mix('dark'),rain:mix('rain')}}
/* rain in three depths. Every drop has its own place, speed, length and strength, and a new place each time it falls;
   gusts lean it more and less, and it splashes where it lands */
function drawRain(a){if(a<=0)return;X.setTransform(view());const t=still?0:T;
 const gust=.2+.07*Math.sin(t*.7)+.04*Math.sin(t*1.9+1);
 X.save();X.lineCap='round';
 /* count, speed (falls a second), shortest and longest, width, strength */
 [[240,.9,8,20,1.1,.4],[120,1.25,16,36,1.9,.6],[38,1.7,34,70,3,.5]].forEach(([count,speed,lo,hi,w,al],d)=>{
  for(let i=0;i<count*a;i++){const k=i+d*1000,u=t*speed*(.8+rnd(k)*.45)+rnd(k+.5),n=Math.floor(u),f=u-n,
    len=lo+rnd(k+n*3.3)*(hi-lo),lean=gust+(rnd(k+n*1.7)-.5)*.09,y=-80+f*(H+140),x=rnd(k+n*7.1)*(W+320)-80-lean*(y+80);
   const op=al*(.45+rnd(k+n*5.9)*.55)*Math.min(1,a*1.4);
   X.strokeStyle=`rgba(236,243,248,${op})`;X.lineWidth=w*(.7+rnd(k+2.2)*.6);X.beginPath();X.moveTo(x,y);X.lineTo(x-lean*len,y+len);X.stroke()}});
 /* splashes: a ring that opens and two drops thrown up */
 for(let i=0;i<70*a;i++){const u=t*(1.6+rnd(i+40)*1.4)+rnd(i+41),n=Math.floor(u),f=u-n;if(f>.55)continue;
  const x=rnd(i+n*9.3)*W,y=H*.72+rnd(i+n*4.9)*H*.27,s=(.5+rnd(i+n*2.3)*.8)*(y/H),p=f/.55;
  X.strokeStyle=X.fillStyle=`rgba(240,246,250,${(1-p)*.6*a})`;X.lineWidth=1.6;X.beginPath();X.ellipse(x,y,(3+p*15)*s,(1+p*4)*s,0,0,7);X.stroke();
  for(const dir of [-1,1]){X.beginPath();X.arc(x+dir*p*13*s,y-Math.sin(Math.PI*p)*14*s,1.8*s,0,7);X.fill()}}
 X.restore()}
function drawWall(){
 const bob=walk?Math.sin(walk.t*22)*4:0,wob=k=>still?0:Math.sin(T*1.1+k)*6,wx=weather();camX=cam;bobY=bob;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);
 X.save();X.setTransform(view());X.beginPath();X.rect(0,0,W,H);X.clip();
 layer(.08);X.drawImage(img.sky,0,0,3600,H);
 if(cam<STEP*.8)farStorm();
 scenery(bob);
 if(wx.dark>0){X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=wx.dark;X.fillStyle='#4a5266';X.fillRect(0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
 /* draw the stops in view, the one being read last so touches find its puppets */
 const seen=PAGES.map((p,i)=>i).filter(i=>Math.abs(PAGES[i].cam-cam)<W+400).sort((a,b)=>(a===page)-(b===page));
 for(const i of seen){stopX=PAGES[i].cam;STOPS[i](stopX,i)}
 const gold=gilded();if(gold>0)lacquer(gold,seen);
 drawRain(wx.rain*(1-gold)*rainRamp());spots();
 if(flash>0){const a=Math.min(1,flash),q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y);X.setTransform(view());X.globalCompositeOperation='screen';
  const g=X.createRadialGradient(q.x,q.y,0,q.x,q.y,1000);g.addColorStop(0,`rgba(255,252,225,${a})`);g.addColorStop(.15,`rgba(255,236,170,${.7*a})`);g.addColorStop(1,`rgba(255,236,170,${.1*a})`);X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over'}
 if(veil>0){X.setTransform(view());X.globalAlpha=veil;X.fillStyle='#f3e4b4';X.fillRect(0,0,W,H);X.globalAlpha=1}
 X.restore()}

/* ---------- time ---------- */
function tick(dt){T+=dt;
 if(mode==='book'&&page===0&&!still&&!walk&&T>farNext){farAt=T;farNext=T+5.5;thunder(.3,2.2)}flash=Math.max(0,flash-dt*1.6);veil=Math.max(0,veil-dt*1.1);
 for(const p of [child,gran,mek,ram,man,woman])p.tick(dt);
 Boxes.tick(dt);wonderTick(dt);
 if(mode==='title'){title+=dt;for(const [at,v,len] of [[OPEN+.3,.8,2.6],[OPEN+1.3,1,2.4],[OPEN+3.3,.7,2],[OPEN+4.8,.6,1.6]])if(!still&&title>=at&&!heard[at]){heard[at]=1;thunder(v,len)}
  if(!still&&title>=8.7+OPEN)enter()}
 if(walk){walk.t+=dt/3.2;cam=walk.from+(walk.to-walk.from)*ease(clamp(walk.t));if(walk.t>=1){walk=null;speak()}}
 if(mode==='book'&&!still&&!drag&&!walk){danceT+=dt;
  if((page===1||page===2)&&danceT>2.1){danceT=0;dance=(dance+1)%MEK_POSES.length;mek.pose(MEK_POSES[dance]);puff()}
  if(page===4&&danceT>.55){danceT=0;dance^=1;mek.pose(dance?{thighA:-34,shinA:28,thighB:26,shinB:12,torso:7,upperA:30,foreA:10}:{thighA:24,shinA:8,thighB:-30,shinB:30,torso:4,upperA:-15,upperB:-12});
    ram.pose(dance?{thighA:34,shinA:-12,thighB:-28,shinB:-25,torso:-9,upperA:-16,upperB:-24}:{thighA:-24,shinA:-22,thighB:30,shinB:-10,torso:-6,upperA:8,upperB:22})}}}
function draw(){if(mode==='title')drawOpening(title);else if(mode==='book')drawWall();else if(mode==='end')drawEnd();else{X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height)}}

/* ---------- touch: flick a piece on its pin, or tap elsewhere to go on ---------- */
const world=e=>{const d=cv.width/cv.getBoundingClientRect().width;return [(e.clientX*d-V.x)/V.s,(e.clientY*d-V.y)/V.s]};
const CAST=[['gran','child'],['mek'],['ram','mek'],['ram','mek'],['mek','ram'],['ram','mek'],['mek','ram'],['woman','man','mek'],['ram','mek'],['gran','child']];
function hit(x,y){const who={child,gran,mek,ram,man,woman};for(const pu of CAST[page].map(n=>who[n])){const M=pu.matrices();
  for(let i=pu.order.length-1;i>=0;i--){const n=[].concat(pu.order[i])[0];if(!n||n==='hips'||n==='body'||n==='torso'||!(n in pu.p))continue;const l=M[n].inverse().transformPoint({x,y});
   for(const [dx,dy] of [[0,0],[24,0],[-24,0],[0,24],[0,-24]])if(solid(pu.p[n].im,l.x+dx,l.y+dy))return {pu,p:pu.p[n],M,flip:M[n].a*M[n].d-M[n].b*M[n].c<0?-1:1}}}return null}
const ang=(h,x,y)=>{const q=h.M[h.p.n].transformPoint({x:h.p.pivot[0],y:h.p.pivot[1]});return Math.atan2(y-q.y,x-q.x)};
let down=null;
cv.addEventListener('pointerdown',e=>{if(mode==='end'){endT=Math.max(endT,SHUT);return}if(mode==='title'){if(still||title>.5)enter();return}if(mode!=='book'||walk)return;const [x,y]=world(e),h=hit(x,y);down={x:e.clientX,y:e.clientY};
 if(h){cv.setPointerCapture(e.pointerId);drag={...h,last:ang(h,x,y),t:performance.now()};h.p.v=0}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=world(e),p=drag.p,a=ang(drag,x,y),now=performance.now();let d=a-drag.last;d=Math.atan2(Math.sin(d),Math.cos(d))*drag.flip;
 const na=Math.max(-p.lim,Math.min(p.lim,p.a+d)),dt=Math.max(.008,(now-drag.t)/1000);p.v=p.v*.4+.6*(na-p.a)/dt;p.a=na;drag.last=a;drag.t=now;
 if(drag.pu===mek&&(p.n==='foreB'||p.n==='upperB')&&Math.abs(p.v)>7&&T-lastFlash>1.5){flash=still?0:1.1;lastFlash=T;thunder(.9,2)}});
cv.addEventListener('pointerup',e=>{if(page===4&&mode==='book'&&down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>40){drag=null;down=null;leapNow();return}if(drag){if(performance.now()-drag.t>90)drag.p.v=0;drag.p.v=Math.max(-18,Math.min(18,drag.p.v));drag=null}else if(down&&!Boxes.finish()&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<12)next();down=null});
cv.addEventListener('pointercancel',()=>{drag=null;down=null});
$('next').onclick=next;$('back').onclick=back;
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'Sound off':'Sound on';$('mute').setAttribute('aria-pressed',muted);if(AC)muted?AC.suspend():AC.resume()};
$('again').onclick=$('tales').onclick=()=>begin();
$('start').onclick=()=>{try{AC=AC||new AudioContext();AC.resume()}catch(e){}begin()};
addEventListener('keydown',e=>{if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')back();if(e.key==='ArrowUp')leapNow()});

Promise.all([...Object.entries(ART).map(([n,a])=>load(n,a.src)),...Object.entries(PIECES).map(([n,a])=>load(n==='pin'?'pin':'m_'+n,a.src)),
  ...['700 20px Charm','400 20px Mali','600 20px Mali','700 20px Mali','400 20px "Noto Sans Thai Looped"','600 20px "Noto Sans Thai Looped"'].map(f=>document.fonts.load(f,'aเ'))]).then(()=>{
 child=seated('child',520,590,.52,{neck:[137,40],seat:[122,92],headPin:[130,305],sh:[108,108],arm:[75,35],elbow:[100,168],r:34,rest:[-14,-66],
  collar:[[372,70],[167,58],[147,70],[130,84],[106,66],[84,48],[-28,40],[-28,420],[372,420]]});
 gran=seated('gran',870,545,.56,{neck:[238,40],seat:[251,68],headPin:[142,305],sh:[335,95],arm:[85,40],elbow:[118,190],r:42,
  collar:[[-20,60],[205,48],[228,66],[255,76],[278,52],[295,38],[420,30],[420,460],[-20,460]]});
 mek=mekhala();ram=ramasun();
 man=farmer('man',600,600,1,[1005,115],[470,505],[1070,170],[1580,165],112,1540);woman=farmer('woman',900,630,1,[1008,745],[465,1135],[1072,795],[1590,785],740,1550);
 size();addEventListener('resize',size);
 let last=performance.now();const loop=now=>{tick(Math.min(.033,(now-last)/1000));last=now;draw();requestAnimationFrame(loop)};requestAnimationFrame(loop);window.ready=true});
/* for screenshots */
/* where Mekhala's crystal is on the screen, for her scroll to fly out of */
/* every face on the picture, in screen pixels, so the words can keep off them */
const HEADS={manHead:[.5,.62,.42],womanHead:[.5,.62,.42],childHead:[.55,.55,.46],granHead:[.45,.55,.46],m_head:[.62,.62,.46],r_head:[.4,.62,.5]};
Boxes.faces(()=>{const d=cv.width/cv.getBoundingClientRect().width,out=[];
 for(const pu of [child,gran,mek,ram,man,woman]){const h=pu&&pu.p.head;if(!h||pu.seen!==drawn)continue;
  const was={};for(const n in pu.p){was[n]=pu.p[n].goal;if(pu.to)pu.p[n].goal=(pu.to[n]||0)*Math.PI/180}   // where the pose will leave it
  const i=img[h.im],[fx,fy,fr]=HEADS[h.im]||[.5,.6,.45],M=pu.matrices().head,c=M.transformPoint({x:fx*i.width,y:fy*i.height}),r=fr*i.width*Math.hypot(M.a,M.b);
  for(const n in pu.p)pu.p[n].goal=was[n];
  const x=(V.x+V.s*c.x)/d,y=(V.y+V.s*c.y)/d,R=V.s*r/d;
  if(pu===mek&&page===4){const a=pu.base.transformPoint({x:450,y:MEK_FEET});for(const [f,sy] of SPOTS){const sx=(V.x+V.s*(W*f+c.x-a.x))/d,yy=(V.y+V.s*(sy+c.y-a.y))/d;out.push({l:sx-R,r:sx+R,t:yy-R-V.s*90/d,b:yy+R})}continue}
  if(x+R>0&&x-R<innerWidth)out.push({l:x-R,r:x+R,t:y-R,b:y+R})}
 return out});
Boxes.from(()=>{if(page===1||page===2||page===3||page===4||page===5||page===8){const q=mek.point('foreB',1655*SHEET_W/2000-PIECES.foreB.x,885*SHEET_W/2000-PIECES.foreB.y),d=cv.width/cv.getBoundingClientRect().width;return [(V.x+V.s*q.x)/d,(V.y+V.s*q.y)/d]}return null});
window.at={end:t=>{at.page(9,1);startEnd();words();endT=t},leap:()=>leapNow(),far:()=>{farAt=T-.45},throwAt:u=>{thrown=T-.65-u*1.5},title:t=>{begin();title=t},page:(p,l)=>{mode='book';page=p;line=l;cam=PAGES[p].cam;veil=0;walk=null;$('start').hidden=true;speak()},walk:t=>{at.page(0,1);next();walk.t=t},get mode(){return mode}};
