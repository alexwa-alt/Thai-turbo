/* ---------- text size: Apple asks that writing can grow to twice its size. It is kept on this device, not with your progress, since a phone and a laptop need different sizes ---------- */
// tools/text-size.js makes the style sheets follow --ts. index.html sets it before anything is drawn.
const TSKEY='naa-dee-text',TEXTSIZES=[[1,'Standard'],[1.25,'Larger'],[1.5,'Large'],[1.75,'Very large'],[2,'Largest']];
let textSize=1;try{textSize=+localStorage.getItem(TSKEY)||1}catch{}
function setTextSize(v){textSize=v;const r=document.documentElement;r.style.setProperty('--ts',v);r.toggleAttribute('data-big',v>=1.5);try{v===1?localStorage.removeItem(TSKEY):localStorage.setItem(TSKEY,v)}catch{}}
const textSizeName=()=>(TEXTSIZES.find(s=>s[0]===textSize)||TEXTSIZES[0])[1];
function textSizeSheet(){sheet('textsize','Text size',`<p class="lead">Choose how big the writing is. Writing painted into the pictures stays as it is.</p><div class="opts one">${TEXTSIZES.map(([v,n])=>`<button data-act="text-size" data-v="${v}" aria-pressed="${textSize===v}" class="${textSize===v?'yes':''}"><b>${n}</b><small>${v*100}%</small></button>`).join('')}</div><button class="go" data-act="menu">Back to the Menu</button>`)}
Object.assign(EXTRA,{'text-size-open':()=>textSizeSheet(),'text-size':b=>{setTextSize(+b.dataset.v);textSizeSheet();$(`#body [data-v="${textSize}"]`).focus({preventScroll:true})}});
