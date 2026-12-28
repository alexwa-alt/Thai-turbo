// Finds the pitch of a short stretch of voice (the YIN method): slide the sound along itself and see at which delay it matches best.
// Returns the pitch in hertz, or 0 when there is no clear pitch (silence, breath, s or k sounds).
function pitchOf(x,rate,lo=65,hi=450){const T=Math.floor(rate/lo),t0=Math.floor(rate/hi),W=Math.min(x.length-T,Math.floor(rate*.025));let e=0;for(let i=0;i<x.length;i++)e+=x[i]*x[i];if(Math.sqrt(e/x.length)<.006||W<200)return 0;
 const d=new Float32Array(T+1);let run=0;for(let t=1;t<=T;t++){let s=0;for(let i=0;i<W;i++){const q=x[i]-x[i+t];s+=q*q}run+=s;d[t]=run?s*t/run:1}
 for(let t=t0;t<T;t++)if(d[t]<.15){while(t+1<T&&d[t+1]<d[t])t++;const a=d[t-1],b=d[t],c=d[t+1],k=a+c-2*b;return rate/(t+(k?(a-c)/(2*k):0))}return 0}
// Tidies a recording: keeps the longest voiced stretch, removes sudden octave jumps, and turns hertz into semitones (12 to an octave).
function tidyPitch(raw){const v=raw.filter(p=>p.f);if(v.length<8)return null;const s=[...v].map(p=>p.f).sort((a,b)=>a-b),mid=s[s.length>>1];
 for(const p of v){while(p.f>mid*1.75)p.f/=2;while(p.f<mid/1.75)p.f*=2}
 const runs=[[]];for(let i=0;i<v.length;i++){const r=runs.at(-1);if(r.length&&(v[i].t-r.at(-1).t>90||Math.abs(12*Math.log2(v[i].f/r.at(-1).f))>5))runs.push([v[i]]);else r.push(v[i])}
 const r=runs.sort((a,b)=>b.length-a.length)[0];if(r.length<8||r.at(-1).t-r[0].t<90)return null;const st=r.map(p=>12*Math.log2(p.f/100)),sm=st.map((_,i)=>{const w=st.slice(Math.max(0,i-2),i+3).sort((a,b)=>a-b);return w[w.length>>1]});
 return r.map((p,i)=>({x:(p.t-r[0].t)/(r.at(-1).t-r[0].t),y:sm[i]}))}
// One plain remark about the shape, or none when it is unclear. Never a mark.
function remark(c,tone){if(!c)return '';const at=x=>{const n=c.filter(p=>Math.abs(p.x-x)<.12);return n.reduce((a,p)=>a+p.y,0)/n.length},a=at(.12),b=at(.9),ys=c.filter(p=>p.x>.1&&p.x<.95).map(p=>p.y),top=Math.max(...ys),low=Math.min(...ys),move=b-a,span=top-low;
 const did=span<1.8?'level':move>1.8?'up':move<-1.8?'down':'mixed',want={m:'level',l:'level',f:'down',h:'up',r:'up'}[tone];
 const say={level:'stayed fairly level',up:'ended higher than it began',down:'ended lower than it began',mixed:'went up and down'}[did];
 return did===want||tone==='l'&&did==='down'?`Yours ${say}, which is the right general shape.`:`Yours ${say}. This tone ${TONES[tone][1]}.`}
