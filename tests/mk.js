const fs=require('fs');let s=fs.readFileSync(__dirname+'/story.js','utf8');s=s.slice(0,s.indexOf(" const p=await mk({viewport:{width:1100"));
s+=` const p=await mk({viewport:{width:600,height:700}},1);
 const out=await p.evaluate(async()=>{await document.fonts.load('300px "Noto Sans Thai Looped"','กี');const N=560,LS=LETTERS;
  const can=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
  const ref=l=>{const c=can(),x=c.getContext('2d');x.font='400 330px "Noto Sans Thai Looped"';if(!l.mark)x.fillText(l.c,130,400);else{x.fillText('อ'+l.c,130,400);x.globalCompositeOperation='destination-out';x.fillText('อ',130,400);x.lineWidth=10;x.strokeText('อ',130,400)}return c};
  // centre line by repeated erosion of a fine mask: keep points whose distance to the edge is a local maximum
  const spine=c=>{const d=c.getContext('2d').getImageData(0,0,N,N).data,D=new Float32Array(N*N);for(let i=0;i<N*N;i++)D[i]=d[i*4+3]>120?1e6:0;for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(D[i])D[i]=Math.min(D[i],D[i-1]+1,D[i-N]+1,D[i-N-1]+1.41,D[i-N+1]+1.41)}for(let y=N-2;y>0;y--)for(let x=N-2;x>0;x--){const i=y*N+x;if(D[i])D[i]=Math.min(D[i],D[i+1]+1,D[i+N]+1,D[i+N+1]+1.41,D[i+N-1]+1.41)}
   const o=[];for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const i=y*N+x,v=D[i];if(v>4&&((v>=D[i-1]&&v>=D[i+1]&&D[i-3]<v&&D[i+3]<v)||(v>=D[i-N]&&v>=D[i+N]&&D[i-3*N]<v&&D[i+3*N]<v)))o.push([x,y])}return o};
  const R=LS.map(ref),SP=R.map(spine),hand=(sp,amp)=>{const c=can(),x=c.getContext('2d'),r=()=>Math.random()*6.28,[a,b,e,f]=[r(),r(),r(),r()],xs=sp.map(q=>q[0]),ys=sp.map(q=>q[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,k=(200+Math.random()*180)/Math.max(w,h),sk=(Math.random()-.5)*.2,st=1+(Math.random()-.5)*.25;
   for(const [X,Y] of sp){let u=(X-x0)*k*st,v=(Y-y0)*k;u+=amp*Math.sin(v/45+a)+amp*.6*Math.sin(u/30+b)+sk*v;v+=amp*Math.sin(u/45+e)+amp*.6*Math.sin(v/30+f);x.beginPath();x.arc(70+u,70+v,14,0,7);x.fill()}return c};
  const TW=['บป','ดคตศ','ถภก','ขชซบ','ทหมน','วรธ','อฮ','ลส','งวจ','เแ','าว'],tw=l=>l.mark?[]:[...new Set(TW.filter(g=>g.includes(l.c)).join('').replaceAll(l.c,''))].map(c=>[c,ref({c})]),RT=LS.map(tw);const res={own:{},wrong:{}};let T=0,F=0;const t0=performance.now();
  LS.forEach((l,i)=>{for(const amp of [3,7,11]){let ok=0;for(let n=0;n<8;n++){T++;if(MARK(hand(SP[i],amp),R[i],RT[i]).ok)ok++}(res.own[l.c]??=[]).push(ok)}});
  const ms=(performance.now()-t0)/T;let W=0,P=0;LS.forEach((a,i)=>LS.forEach((b,j)=>{if(i===j)return;let ok=0;for(let n=0;n<3;n++){W++;if(MARK(hand(SP[i],5),R[j],RT[j]).ok){ok++;P++}}if(ok)res.wrong[a.c+' taken for '+b.c]=ok}));
  return {...res,ms,sum:[3,7,11].map((a,k)=>Object.values(res.own).reduce((s,v)=>s+v[k],0)+'/'+LS.length*8),P,W}});
 log(JSON.stringify(out,null,0));log('ERRORS',errs);await b.close();srv.close()})();`;fs.writeFileSync(__dirname+'/mkgen.js',s);require('./mkgen.js');
