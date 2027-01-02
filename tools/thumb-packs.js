// The small pictures of places. Most are packed a few to a file, so the game holds fewer files (an artifact holds 512 at most).
// Run by ./build.sh. Their sources are art/thumbs/t-<place>-<look>.webp (art/thumbs.py makes them).
//   game/art/th-<group>-<day|night>.js   the packed ones, as they are, byte for byte (src/07c-thumbs.js fetches one when it is first needed)
//   game/art/t-*.webp                    the rest: the four-look pictures, and the ones a new player is shown first
//   src/06z-thumb-packs.js               which places are in which group
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
// A place left out of here keeps files of its own.
const GROUPS={town:'bank bts cafeopen clinic family gym hospital immig mall massage newcafe pharm salon super taxi',
 home:'hbath hbed hdoor hkitchen hlaundry hliving',out:'farm garage guest kitchen market roadside temple vans'};
const packed=new Set();
for(const [g,ids] of Object.entries(GROUPS))for(const look of ['day','night']){
 const o={};for(const id of ids.split(' ')){const n=`t-${id}-${look}`;o[n]='data:image/webp;base64,'+fs.readFileSync(`art/thumbs/${n}.webp`).toString('base64');packed.add(n+'.webp');fs.rmSync(`game/art/${n}.webp`,{force:true})}
 fs.writeFileSync(`game/art/th-${g}-${look}.js`,`// MADE BY tools/thumb-packs.js from art/thumbs/: change them there.\nObject.assign(TH_GOT,${JSON.stringify(o)});\n`)}
for(const f of fs.readdirSync('art/thumbs'))if(!packed.has(f))fs.copyFileSync('art/thumbs/'+f,'game/art/'+f);
const group={};for(const [g,ids] of Object.entries(GROUPS))for(const id of ids.split(' '))group[id]=g;
fs.writeFileSync('src/06z-thumb-packs.js',`// MADE BY tools/thumb-packs.js: change it there. Which file each place's small pictures are in\nconst TH_GROUP=${JSON.stringify(group)};\n`);
