/* node make.js : cuts the book's own opening scene into torn-edged cards and writes the 3D pop-up test page.
   Run `python3 ../build.py` first. */
const {chromium}=require('playwright'),fs=require('fs');
const BOOK='/mnt/project-files/tale-2b2/book-page1.html',OUT='/mnt/project-files/tale-2b2/popup-test.html';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
await p.goto('file://'+BOOK);await p.waitForFunction('window.ready');
const art=await p.evaluate(()=>{
 const keepX=X,make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 V={s:1,x:0,y:0};W=1950;cv.width=1950;cv.height=900;cam=0;page=0;mode='title';
 /* a ragged, torn-paper outline through the given corners */
 const torn=(pts,step=34,rough=11)=>{X.beginPath();let k=0;pts.forEach(([x,y],i)=>{const [a,b]=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(a-x,b-y)/step));
   for(let j=0;j<n;j++){const q=j/n;k++;X[k>1?'lineTo':'moveTo'](x+(a-x)*q+(rnd(k*7+3)-.5)*rough*2,y+(b-y)*q+(rnd(k*11+5)-.5)*rough*2)}});X.closePath()};
 const edge=()=>{X.save();X.strokeStyle='#f1e6c6';X.lineWidth=7;X.lineJoin='round';X.stroke();X.restore()};
 /* where a card's art starts, and how wide its foot is, so the page can glue it down */
 const measure=(c,foot)=>{const d=c.getContext('2d').getImageData(0,0,1950,foot).data,on=(x,y)=>d[(y*1950+x)*4+3]>120;let top=0,l=1950,r=0;
   find:for(;top<foot;top++)for(let x=0;x<1950;x+=3)if(on(x,top))break find;
   let low=foot-1;for(;low>0;low--){let n=0;for(let x=0;x<1950;x+=3)if(on(x,low))n++;if(n>12)break}
   for(let y=low-14;y<=low;y++)for(let x=0;x<1950;x+=2)if(on(x,y)){l=Math.min(l,x);r=Math.max(r,x)}
   return {top,l,r,low}};
 const card=(foot,clip,paint,depth)=>{const c=make(1950,foot);X=c.getContext('2d');X.save();if(clip){clip();X.save();X.shadowColor='rgba(20,12,6,.6)';X.shadowBlur=16;X.shadowOffsetY=6;X.fillStyle='#d9c79d';X.fill();X.restore();X.save();X.clip();paint();X.restore();clip();edge()}else paint();X.restore();return {foot,depth,...measure(c,foot),src:c.toDataURL('image/webp',.9)}};
 /* the sky is cut round the clouds: high bumps, curved sides, no straight top */
 const skyline=()=>torn([[90,700],[60,520],[100,400],[190,345],[260,250],[380,240],[450,150],[590,140],[690,75],[830,95],[930,40],[1080,60],[1180,30],[1330,75],[1430,70],[1650,60],[1780,110],[1890,250],[1860,400],[1900,560],[1830,700]],30,13);
 farAt=-99;
 const sky=card(700,skyline,()=>{X.drawImage(img.sky,0,0,3600,900);farStorm()},0);
 const sw=390*img.sea.width/img.sea.height;
 const sea=card(770,null,()=>{prop('rockTall',1260,668,190);prop('spire',1310,505,150);
   X.save();torn([[20,470],[600,470],[1200,470],[1930,470],[1895,650],[1830,760],[975,770],[110,760],[45,650]],36,9);X.clip();X.drawImage(img.sea,-60,528,sw,390);X.restore();prop('boat',1390,626,190)},1);
 /* each on its own, so that each stands on the page at its own foot */
 const house=[['banana',-30,710,400],['bamboo',430,700,350],['house',60,722,440],['palm',1010,760,470]].map(a=>card(a[2],null,()=>prop(...a),2));
 const bank=()=>torn([[40,840],[20,760],[90,705],[250,690],[430,682],[610,702],[780,712],[950,704],[1100,728],[1230,775],[1290,840]],28,7);
 const family=card(840,null,()=>{bank();X.save();X.shadowColor='rgba(41,37,30,.55)';X.shadowBlur=14;X.fillStyle='#8b6a43';X.fill();X.restore();X.save();X.clip();X.globalAlpha=.55;X.globalCompositeOperation='multiply';X.drawImage(img.sky,1700,0,1300,700,-100,660,1450,300);X.restore();
   prop('jar',65,800,120);prop('shrub',1040,800,105);for(const pu of [gran,child]){pu.base=new DOMMatrix();pu.draw()}},3);
 const front=[()=>{prop('riceShort',-40,915,130);prop('fence',130,915,110)},()=>prop('riceTall',1110,915,230)].map(f=>card(915,null,f,4));
 X=keepX;
 /* page one itself, as the book draws it */
 W=1950;cv.width=1950;cv.height=900;V={s:1,x:0,y:0};mode='book';page=0;line=0;cam=0;walk=null;veil=0;night=0;draw();const one=cv.toDataURL('image/webp',.9);mode='title';
 return {one,cards:[sky,sea,...house,family,...front],cover:ART.mbCover,pages:ART.mbOpen,faces:[...document.styleSheets[0].cssRules].filter(r=>r.cssText.startsWith('@font-face')).map(r=>r.cssText).join('\n')}});
await b.close();
fs.writeFileSync(OUT,fs.readFileSync(__dirname+'/page.html','utf8').replace('/*FONTS*/',()=>art.faces).replace('/*ART*/',()=>'const LAYERS='+JSON.stringify(art.cards)+',COVER='+JSON.stringify(art.cover)+',PAGES='+JSON.stringify(art.pages)+',ONE='+JSON.stringify(art.one)+';'));
console.log(OUT,(fs.statSync(OUT).size/1e6).toFixed(1)+' MB')})();
