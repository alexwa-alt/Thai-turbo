/* ---------- a story's pictures, most of them packed on sheets so that the game holds fewer files (an artifact holds 512 at most) ----------
   tools/story-sheets.py packs them and writes TL_CUTS (src/76b-tale-cuts.js). Every story with a canvas player loads and draws its pictures with these. */
// Fills A[name] for every name: a picture with a file of its own is an Image, one on a sheet says where it is on it. Pictures are drawn
// straight from the sheet: cutting each one out first made the book much slower to open, and small ones jagged
const tlPictures=(art,names,A)=>{const cuts=TL_CUTS[art.split('/').at(-2).toUpperCase()]||{},sheets=[...new Set(names.flatMap(n=>cuts[n]?[cuts[n][0]]:[]))];
 const load=n=>new Promise((ok,no)=>{const i=new Image;i.onload=ok;i.onerror=()=>no(new Error(n));i.src=`${art}${n}.webp`;A[n]=i});
 // the cover's sheet is unpacked before the book opens; a bigger one is started on, and not waited for
 const sheet=f=>load(f).then(()=>{const done=A[f].decode?.().catch(()=>{});return f.endsWith('-cover')?done:undefined});
 return Promise.all([...names.filter(n=>!cuts[n]).map(load),...sheets.map(sheet)])
 .then(()=>{for(const n of names)if(cuts[n]){const [f,x,y,width,height]=cuts[n];A[n]={sheet:A[f],x,y,width,height}}})};
// draws a picture, whether it has a file of its own or a place on a sheet. Use it wherever a story picture may be on one
const tlDraw=(g,i,dx,dy,dw=i.width,dh=i.height)=>i.sheet?g.drawImage(i.sheet,i.x,i.y,i.width,i.height,dx,dy,dw,dh):g.drawImage(i,dx,dy,dw,dh);
