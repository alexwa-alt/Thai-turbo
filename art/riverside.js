// Paints the home page's river (paint19.js) straight into game/art: node riverside.js [morning|jade|sunset], which also does the night. Then hubthumbs.sh for the still pictures.
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),DAY=process.argv[2]||'morning',O=__dirname+'/work/river/'+DAY+'/';require('fs').mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),jobs=['day','night'].flatMap(m=>['sky','city','city-a','bank','bank-a','near-a'].map(k=>[m,k])).concat([['day','float-a']]);
 await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:2000,height:1120}});await p.addInitScript(d=>{globalThis.DAY=d},DAY);await p.goto('about:blank');p.on('pageerror',e=>console.log(e.message));await p.setContent('<style>*{margin:0}svg{display:block}</style><div id=o></div>');
  for(const f of ['parts','paint','items','items2','items3','items4','items5','items6','items7','paint2','paint3','paint4','paint5','paint19'])await p.addScriptTag({path:`${__dirname}/${f}.js`});
  let j;while(j=jobs.shift()){const [m,k]=j;await p.evaluate(({n,k})=>{globalThis.LV={clouds:[],palms:[],orb:[]};CITY=1;const R=RIVERSIDE,a=k==='float-a'?R.krathong():k==='near-a'?R.near(n):k==='city-a'?R.city(n):k==='bank-a'?R.bank(n):R.sky(n)+(k==='sky'?'':R.city(n))+(k==='bank'?R.bank(n):'')+paperOn(n);CITY=0;
   document.querySelector('#o').innerHTML=`<svg width=2000 height=1120 viewBox="0 0 2000 1120"><defs>${DEFS}</defs>${a}</svg>`},{n:+(m==='night'),k});await p.screenshot({path:`${O}${k}-${m}.png`,omitBackground:true})}}));await b.close();
 // colour comes from the finished picture, so every layer has the same paper; the shape comes from the layer painted alone
 console.log(String(execFileSync('python3',['-c',`from PIL import Image,ImageFilter,ImageChops
import random,math,os
O,W='${O}','${__dirname}/../game/art/'
name={'day':'${DAY==='morning'?'day':DAY}','night':'night'}
for m in('day','night'):
    Image.open(O+'sky-'+m+'.png').convert('RGB').save(W+'l-home-'+name[m]+'.webp',quality=84,method=5)
    for k,n in(('city','-1'),('bank','-2')):
        c=Image.open(O+k+'-'+m+'.png').convert('RGB');a=Image.open(O+k+'-a-'+m+'.png').convert('RGBA').getchannel('A');c.putalpha(a);z=Image.new('RGBA',c.size);z.paste(c,(0,0),a.point(lambda v:255 if v else 0));z.save(W+'l-home-'+name[m]+n+'.webp',quality=84,method=5)
    q=Image.open(O+'near-a-'+m+'.png').convert('RGBA')
    q.crop((0,0,500,262)).save(W+'v-branch'+m[0]+'.webp',quality=86,method=6);q.crop((0,264,250,560)).save(W+'v-reeds'+m[0]+'.webp',quality=86,method=6)
# lanterns that rise, a candle float and a soft light, cut from the festival paintings
l=Image.open(W+'lanterns.webp').convert('RGBA');
for i,b in enumerate(((152,122,228,204),(281,118,357,200))):
    c=l.crop(b);c.paste((0,0,0,0),(0,0,23,20));c.paste((0,0,0,0),(52,0,76,20));c.paste((0,0,0,0),(0,0,76,4));c.save(W+f'v-lant{i+1}.webp',quality=88,method=6)
Image.open(O+'float-a-day.png').convert('RGBA').crop((0,0,120,110)).save(W+'v-float.webp',quality=88,method=6)
h=Image.new('RGBA',(128,128));h.putdata([(255,170,74,int(190*max(0,1-math.hypot(x-63.5,y-63.5)/63.5)**2)) for y in range(128) for x in range(128)]);h.save(W+'v-halo.webp',quality=80,method=6)
# the shape in which night runs down the paper: solid above, clear below, with a wet edge between
random.seed(4);w,H=500,840
def noise(g):
    return Image.frombytes('L',(g,g*2),bytes(random.randrange(256) for _ in range(g*g*2))).resize((w,H),Image.BICUBIC)
a,b=noise(7),noise(22);pa,pb=a.load(),b.load();e=Image.new('L',(w,H));pe=e.load()
for y in range(H):
    for x in range(w):
        d=y-H*.5+(pa[x,y]-128)*.85+(pb[x,y]-128)*.22;pe[x,y]=max(0,min(255,int(128-d*3.4)))
k=Image.new('RGBA',(w,H),(0,0,0,0));k.putalpha(e);k.save(W+'v-wash.webp',quality=70,method=6)
print({f:os.path.getsize(W+f)//1024 for f in sorted(os.listdir(W)) if f.startswith('l-home') or f[:4] in('v-br','v-re','v-fl','v-la','v-ha','v-wa')})`])))})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
