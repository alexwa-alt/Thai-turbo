/* ---------- the small pictures of places. Most arrive a few to a file (tools/thumb-packs.js), fetched when one is first wanted ---------- */
// Until the file is here a picture holds an empty one of the same shape, with its name after a #, and is filled in when it arrives
const TH_BLANK='data:image/webp;base64,UklGRiQAAABXRUJQVlA4TBgAAAAv3wFDEAcQEREAUKT//ymi/6n//e//hgE=';
self.TH_GOT={};const thJobs={};
function thumbSrc(id,look){const n=`t-${id}-${look}`,g=TH_GROUP[id];if(!g)return `art/${n}.webp`;if(TH_GOT[n])return TH_GOT[n];thumbPack(`art/th-${g}-${look}.js`);return TH_BLANK+'#'+n}
function thumbPack(u){return thJobs[u]??=(async()=>{for(let k=0;;k++){try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();no()};document.head.append(s)});break}catch{if(k===4){delete thJobs[u];return}await again(k)}}thumbFill()})()}
function thumbFill(){for(const [q,a] of [['img','src'],['image','href'],['[style]','style']])for(const el of document.querySelectorAll(`${q}[${a}*="#t-"]`)){
 const v=el.getAttribute(a),to=v.split(TH_BLANK+'#').map((p,i)=>{if(!i)return p;const n=/^t-[\w-]+/.exec(p)[0];return (TH_GOT[n]||TH_BLANK+'#'+n)+p.slice(n.length)}).join('');if(to!==v)el.setAttribute(a,to)}}
