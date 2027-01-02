/* ---------- 4C1, Love letters on the ferry: a watercolour book with a player of its own ---------- */
/* Made from the trial in trials/storybook/4C1. build.sh joins head.js and book.js, inside this one function, into game/art/books/4c1/player.js,
   which is fetched with art.js when the book is opened. The words are not here: they come from data/tales.js.
   o: {root: the dialog, shell: its .tale-view, book, at: page to go on from, still, solo, above(), english(), zoom, thaiTitle, more() (the later pictures),
   onPage(page, info), onTap(), hush(), and from the app: parts(line), inThai(word), thaiPic(word), esc(text)} */
self.TaleFerry=function(o){
const {root,shell,book,at,parts,inThai,thaiPic,esc}=o,calm=o.still,{SRC,FX}=self.ART_4C1,quit=new AbortController,signal=quit.signal;
const host=document.createElement('div');host.className='ft'+(calm?' ft-still':'');
host.innerHTML=`<div class="ft-stage"><canvas class="ft-c" width="1400" height="600" role="img" aria-label="Story picture. Tap to go on."></canvas>
 <div class="ft-taps taps"><div class="ft-words off" aria-live="polite"><button class="ft-face" hidden></button><div class="ft-txt"><div class="ft-rom"></div><div class="ft-en" hidden></div></div></div>
 <div class="tale-words"><div class="tale-gl"><p class="gl" role="status" hidden></p></div></div></div>
 <div class="ft-sweets" hidden></div>
 <div class="ft-fin" hidden><div><button class="ft-again">Read again</button><button data-act="tale-close">Back to Tales</button></div></div></div>`;
shell.prepend(host);
const $=i=>host.querySelector('.ft-'+i),made=[];
