/* ---------- lessons understood by ear: somebody on the phone, whose words stay hidden until you ask for them ---------- */
// A lesson with ear:1 (data/new-lessons-*.js) is a phone call until its last part, where you meet the person. Before that there's no face, and what they say is only heard.
// "Show the words" is always there, for a word you can't catch or somewhere noisy. With no sound on the device the words are shown from the start. Once you've answered, they're shown too.
// Nothing is saved: a line you've opened stays open until the page is loaded again.
const earOpen=new Set();
const loopEar=b=>{const L=lp&&loopOf(lp.id);return L?.ear&&lp.part!=='twist'&&!b.second?L:null};
const LPPHONE=`<svg viewBox="0 0 100 100" class="face" aria-hidden="true"><rect width="100" height="100" fill="#23684f"/><path d="M28 20Q20 26 24 42Q34 68 58 78Q72 82 80 72Q82 68 78 65L66 57Q62 55 59 58L55 63Q43 57 37 45L42 41Q45 38 43 34L37 22Q33 16 28 20Z" fill="#fff8e6" ${lpInk}/><path d="M58 22Q76 26 80 44M56 34Q66 37 68 47" fill="none" stroke="#f3c34a" stroke-width="5" stroke-linecap="round"/></svg>`;
// Use this in place of lineBox for anything they say. L: the lesson, or nothing. o.shown: 1 once the words can be seen
function earBox(L,who,l,o={}){if(!L?.ear)return lineBox(who,l,o);if(o.shown||silent()||earOpen.has(l.th))return `${lineBox(who,l,{...o,mood:''}).replace(FACE(who,''),LPPHONE)}${silent()&&!o.shown?'<p class="hint">There’s no sound here, so read this one instead.</p>':''}`;
 return `<div class="them lp-ear">${LPPHONE}<div><div class="lines">${spk(l.th,1)}<span>Listen. Play it as often as you like.</span></div><button class="soft" data-act="ear-words" data-who="${who}" data-th="${esc(l.th)}" data-rom="${esc(l.rom)}" data-en="${esc(l.en)}">Show the words</button></div></div>`}
EXTRA['ear-words']=b=>{const {who,th,rom,en}=b.dataset,box=b.closest('.lp-ear'),t=document.createElement('div');earOpen.add(th);t.innerHTML=earBox({ear:1},who,{th,rom,en});const n=t.firstElementChild;box.replaceWith(n);n.querySelector('.spk')?.focus({preventScroll:true});if(screen==='loop'&&lp?.at!=='shown')loopFit()};
// At the top of the conversation there's your phone, not the person
const callPic=()=>`<svg class="talkpic" viewBox="-50 20 520 200" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${LOOPPIC.call.say}"><rect x="-400" y="-200" width="1220" height="700" fill="#eadfc4"/>${LOOPPIC.call.draw({})}</svg>`;
