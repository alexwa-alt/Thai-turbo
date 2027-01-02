/* ---------- 2B2, Mekhala and Ramasun: the paper theatre, as a player of its own ---------- */
/* Made from the trial in trials/storybook/2B2 (see docs/stories/paper-theatre-guide.md). build.sh joins head.js, boxes.js, extras.js, stage.js,
   popup.js and book.js, in that order, inside this one function, into game/art/books/2b2/player.js, which is fetched with art.js when the book is opened.
   o: {root: the dialog, shell: its .tale-view, book, at: page to go on from, still, solo, above(), english(), onPage(i,info), onEnd(on), onTap(), and from the app: parts(line), inThai(word), thaiPic(word), esc(text)} */
/* The app's own functions can't be seen from a file loaded later, so the ones needed come in through o. */
self.TalePaper=function(o){
const {root,shell,parts,inThai,thaiPic,esc}=o,still=o.still,{ART,PIECES,SHEET_W}=self.ART_2B2,quit=new AbortController,signal=quit.signal;
const host=document.createElement('div');host.className='pt';
host.innerHTML='<canvas id="pt-c" role="img" aria-label="Paper theatre pictures"></canvas><div class="tale-words"><div class="taps" id="pt-taps"><div id="pt-words" hidden aria-live="polite"><canvas id="pt-face" width="128" height="128" role="img" hidden></canvas><div id="pt-rom"></div><div id="pt-en" hidden></div></div><div class="tale-gl"><p class="gl" role="status" hidden></p></div></div></div><button class="go" id="pt-start">Tap to begin</button>';
shell.prepend(host);
const $=id=>host.querySelector('#pt-'+id);
