// Turns everything you can buy for your home into an outline to paint: node outlines.js [id ...] && python3 outlines.py
// Each one becomes a picture where red says which part a dot belongs to and green how much ink is on it. It has the same frame as the painted sprite (PIC), so one can stand in for the other.
const {chromium}=require('playwright'),fs=require('fs'),vm=require('vm');const O=__dirname+'/work/outlines/',G=__dirname+'/../game/';fs.mkdirSync(O,{recursive:true});const only=process.argv.slice(2);
const PIC=JSON.parse(fs.readFileSync(G+'scene.js','utf8').match(/const PIC=(\{.*?\})[;\n]/s)[1]);
const c={NUM:[]};vm.createContext(c);vm.runInContext(fs.readFileSync(G+'shop.js','utf8')+';globalThis.H=HOMEWARE',c);const D=require('./designs.js');
const framed=([sky,art])=>`<rect x="-78" y="-102" width="156" height="102" rx="3" fill="#e0ae4a"/><rect x="-68" y="-92" width="136" height="82" fill="${sky}"/><g transform="translate(-68 -92)">${art}</g>`;
const jobs=[...c.H.filter(h=>h.id!=='ruubwaad').map(h=>({id:h.id,sheet:h.room,box:PIC[h.id],big:560})),{id:'pic-sail',sheet:'pictures',from:'ruubwaad',box:PIC.ruubwaad,big:900},...Object.keys(D).map(k=>({id:'pic-'+k,sheet:'pictures',art:framed(D[k]),box:PIC.ruubwaad,big:900}))].filter(j=>!only.length||only.includes(j.id));
(async()=>{const b=await chromium.launch(),meta={},left=[...jobs];await Promise.all([1,2,3,4].map(async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.setContent('<div id=o></div>');for(const f of ['parts','paint','items','items2','items3','items4','items5','items6','items7','paint2','paint3','paint4','paint6'])await p.addScriptTag({path:`${__dirname}/${f}.js`});
 let j;while(j=left.shift()){const r=await p.evaluate(async({id,from,art,box:[pw,ph,ax,ay],big})=>{
  const x0=-ax/2,y0=-ay/2,w=pw/2,h=ph/2,k=big/Math.max(w,h),W=Math.round(w*k),H=Math.round(h*k);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.innerHTML='<g>'+(art||ART[from||id])+'</g>';document.body.append(svg);
  const shapes=[],walk=(e,t,inh)=>{const a={...inh};for(const k of ['fill','stroke','stroke-width'])if(e.hasAttribute(k))a[k]=e.getAttribute(k);if(e.hasAttribute('transform'))t+=' '+e.getAttribute('transform');if(e.tagName==='g'){for(const c of e.children)walk(c,t,a);return}shapes.push([e,t,a])};walk(svg.firstChild,'',{});
  const wob=`<filter id="w" filterUnits="userSpaceOnUse" x="${x0}" y="${y0}" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d',{willReadFrequently:true});
  const shot=async s=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x0} ${y0} ${w} ${h}"><defs>${wob}</defs><g filter="url(#w)">${s}</g></svg>`);await i.decode();g.clearRect(0,0,W,H);g.drawImage(i,0,0);return g.getImageData(0,0,W,H).data};
  const ids=new Uint8Array(W*H),parts=[],ink=[],where=[];let last='';
  for(const [e,t,a] of shapes){const geo=[...e.attributes].filter(x=>!/^(fill|stroke|transform)/.test(x.name)).map(x=>`${x.name}="${x.value}"`).join(' '),bx=e.getBBox(),fill=a.fill||'none',st=a.stroke,sw=+(a['stroke-width']||0),cap='stroke-linecap="round" stroke-linejoin="round"',tag=s=>`<${e.tagName} ${geo} transform="${t}" ${s}/>`;
   const small=bx.width<8&&bx.width*bx.height<40;
   if(fill!=='none'&&/^#3/.test(fill)&&small&&e.tagName==='circle'){ink.push(tag('fill="#000"'));continue}
   let mark='';const petal=e.tagName==='ellipse'&&/rotate/.test(t)?`${e.getAttribute('cx')},${e.getAttribute('cy')},${fill}`:'';
   if(fill!=='none'){if(!petal||petal!==last)parts.push(fill);ink.push(tag('fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"'));mark=tag('fill="#000"')}
   else if(sw>=3&&st!=='#000'){parts.push(st);ink.push(tag(`fill="none" stroke="#000" stroke-width="${sw+1.4}" ${cap}`)+tag(`fill="none" stroke="#fff" stroke-width="${sw-1}" ${cap}`));mark=tag(`fill="none" stroke="#000" stroke-width="${sw}" ${cap}`)}
   else ink.push(tag(`fill="none" stroke="#000" stroke-width="${Math.min(sw,1.8)}" ${cap}`));
   last=petal;if(!mark)continue;const d=await shot(mark),n=parts.length;for(let i=0;i<ids.length;i++)if(d[i*4+3]>127)ids[i]=n}
  svg.remove();const d=await shot(`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#fff"/>`+ink.join('')),out=g.createImageData(W,H),size=parts.map(()=>0);
  for(let i=0;i<ids.length;i++){if(ids[i])size[ids[i]-1]++;const x=i%W,y=i/W|0,rim=x<3||y<3||x>=W-3||y>=H-3,v=255-(d[i*4]*d[i*4+3]/255+255-d[i*4+3]);out.data[i*4]=rim?0:ids[i]*5;out.data[i*4+1]=rim||v<13?0:Math.round(v/8)*8>255?255:Math.round(v/8)*8;out.data[i*4+3]=255}
  g.putImageData(out,0,0);return {W,H,parts,size,url:cv.toDataURL()}},j);
  fs.writeFileSync(O+j.id+'.png',Buffer.from(r.url.split(',')[1],'base64'));meta[j.id]={sheet:j.sheet,w:r.W,h:r.H,parts:r.parts};console.log(j.id,r.W+'x'+r.H,r.parts.length,'parts, smallest',Math.min(...r.size))}}));
 const old=only.length&&fs.existsSync(O+'meta.json')?JSON.parse(fs.readFileSync(O+'meta.json')):{};fs.writeFileSync(O+'meta.json',JSON.stringify({...old,...meta}));await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
