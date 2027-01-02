// Painting the things you buy: choosing, painting, saving, coming back to it, and the picture's outlines.   node paint.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{await Promise.all([true,false].map(async phone=>{
 const n=phone?'phone':'desk',g=await open({phone,dark:!phone,state:seed({earn:900,spent:0,own:{}})}),{p}=g;
 const wait=f=>p.waitForFunction(f,null,{timeout:9000}),scr=()=>g.ev(()=>screen),inkOn=()=>p.waitForFunction(()=>__ev('ptOn&&ptOn.E')&&true);
 const buy=id=>g.ev(id=>{const h=HOMEWARE.find(h=>h.id===id);travel(h.shop);askPrice(id);buyYes();buy.cash=[buy.price];payUp()},id);
 const fits=async s=>ok(`${n}: ${s} fits across`,await g.ev(()=>$('#body').scrollWidth<=$('#body').clientWidth+1));
 const noShow=async()=>{await p.waitForFunction(()=>document.querySelector('#reward')?.open,null,{timeout:9000}).catch(()=>{});await g.ev(()=>self.rewardEnd?.())};
 const box=()=>p.locator('.ptstage').boundingBox(), at=async(fx,fy)=>{const r=await p.locator('.ptview').boundingBox();return [r.x+r.width*fx,r.y+r.height*fy]};
 const row=k=>g.ev(k=>S.x['paint.'+k]||null,k), shown=id=>g.ev(id=>document.querySelector(`#scene [data-id=${id}] image`)?.getAttribute('href').slice(0,22),id);
 // the quick way
 await buy('gaewgaafae');ok(n+': after paying you choose',await scr()==='yours'&&await p.locator('.ptways button').count()===2);await p.waitForTimeout(500);await fits('the choice');await g.shot('paint-yours-'+n);
 await g.act('pt-plain');await noShow();ok(n+': default colouring puts it in the kitchen',await scr()==='yours-in'&&!(await row('gaewgaafae')));await g.shot('paint-in-'+n);
 // painting something already owned, from the shop
 await g.act('shop');ok(n+': the shop offers to paint it',/^Paint$/.test(await p.innerText('#body [data-id=gaewgaafae][data-act=pt-open]')));await g.shot('paint-shop-'+n);await g.act('pt-open','[data-id=gaewgaafae]');await inkOn();
 ok(n+': it opens in the colours it comes in',await g.ev(()=>ptOn.E.ops.length===1&&ptOn.E.ops[0][0]==='o'));
 await g.act('pt-clear');ok(n+': all white, the main button is default colouring',/Use default/.test(await p.innerText('[data-act=pt-finish]')));
 await g.act('pt-colour','[data-c="#1f7f7a"]');ok(n+': the colour is named',/sěe-kǐaw kêm.*dark green/.test(await p.innerText('.ptsay'))&&(await g.ev(()=>T.said.at(-1)))==='สีเขียวเข้ม');
 await p.mouse.click(...await at(.35,.8));ok(n+': a tap fills one part',await g.ev(()=>ptOn.E.ops.at(-1)[0]==='f'&&ptOn.E.ops.length===3||ptOn.E.ops));
 await g.act('pt-tool','[data-t=broad]');await g.act('pt-colour','[data-c="#f2bd2c"]');const [x,y]=await at(.22,.5);await p.mouse.move(x,y);await p.mouse.down();for(let i=1;i<=24;i++)await p.mouse.move(x+i*4,y+Math.sin(i/3)*6);await p.mouse.up();
 const o=await g.ev(()=>ptOn.E.ops.at(-1));ok(n+': a brush stroke, with few dots',o[0]==='b'&&o[5].length/3>=3&&o[5].length/3<24,o[5]?.length/3);
 ok(n+': what is saved reads back the same',await g.ev(()=>{const t=ptText(ptOn.E.ops);return ptText(ptRead(t))===t}));
 await p.waitForTimeout(150);await fits('painting');await g.shot('paint-easel-'+n);
 const small=await g.ev(()=>[...document.querySelectorAll('.ptbox button,.ptbox label')].filter(b=>b.getClientRects().length).map(b=>[b.textContent.trim().slice(0,12)||b.ariaLabel,b.getBoundingClientRect()]).filter(([,r])=>r.height<40||r.width<38).map(x=>x[0]));ok(n+': everything is big enough to tap',!small.length,small.join());
 await g.act('pt-undo');ok(n+': undo',await g.ev(()=>ptOn.E.ops.length===3));await g.act('pt-home');ok(n+': seen at home',await p.locator('.pthome svg').isVisible());await p.waitForTimeout(400);await g.shot('paint-home-'+n);await g.act('pt-home');
 await p.focus('.ptview');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');ok(n+': by keyboard',await g.ev(()=>ptOn.E.ops.length===4));
 await g.act('pt-finish');await noShow();ok(n+': finished',await scr()==='yours-in'&&/^f/.test((await row('gaewgaafae')).p),JSON.stringify(await row('gaewgaafae')));await g.act('see-it');await noShow();await p.waitForTimeout(300);ok(n+': the painted one is in the kitchen',/^data:image\/webp/.test(await shown('gaewgaafae'))&&await g.ev(()=>ptKept.gaewgaafae.url===document.querySelector('#scene [data-id=gaewgaafae] image').getAttribute('href')));await g.shot('paint-room-'+n);
 // back another day, and on another device where nothing has been drawn yet
 await p.evaluate(()=>localStorage.removeItem('naa-dee-painted'));await p.reload();await wait(()=>self.MORE);await g.ev(()=>goPlace('hkitchen'));await p.waitForFunction(()=>__ev('!!ptKept.gaewgaafae&&ptKept.gaewgaafae.url===document.querySelector("#scene [data-id=gaewgaafae] image").getAttribute("href")'));ok(n+': drawn again from what was saved',true);
 await g.ev(()=>shop());ok(n+': the shop says Repaint',/Repaint/.test(await p.innerText('#body [data-id=gaewgaafae][data-act=pt-open]')));await g.act('pt-open','[data-id=gaewgaafae]');await inkOn();ok(n+': repainting starts from yours',await g.ev(()=>ptOn.E.ops[0][0]==='f'));
 await p.mouse.click(...await at(.35,.8));await g.ev(()=>closeSheet());await p.waitForTimeout(100);ok(n+': closing keeps it',(await row('gaewgaafae')).p.length>5&&await g.ev(()=>!ptOn));
 await g.ev(()=>{shop();ptOpen('gaewgaafae')});await inkOn();await g.act('pt-default');await g.act('pt-finish');await noShow();ok(n+': default colouring brings back the usual one',(await row('gaewgaafae')).p===''&&await g.ev(()=>ownArt('gaewgaafae')===''));
 // the picture
 await g.ev(()=>closeSheet());await buy('ruubwaad');ok(n+': a picture has outlines to choose from',await p.locator('.ptpics button').count()===7);await g.act('pt-pic','[data-id=pic-lotus]');await p.waitForSelector('.ptplain img');await p.waitForTimeout(300);await fits('choosing a picture');await g.shot('paint-pics-'+n);
 await g.act('pt-plain');await noShow();await p.waitForFunction(()=>__ev('ptKept.ruubwaad?.key==="pic-lotus 0"'));ok(n+': the lotus is on the wall in its own colours',await g.ev(()=>ownArt('ruubwaad').startsWith('data:'))&&/dòhg-bua/.test(await g.text()));
 await g.ev(()=>ptOpen('ruubwaad'));await inkOn();await g.act('pt-colour','[data-c="#c8321f"]');await g.act('pt-tool','[data-t=fill]');await p.mouse.click(...await at(.5,.35));await g.act('pt-pic','[data-id=pic-elephant]');await p.waitForFunction(()=>__ev('ptOn&&ptOn.E&&ptOn.o')==='pic-elephant');ok(n+': each outline keeps its own painting',/f\d/.test((await row('pic-lotus')).p)&&(await row('ruubwaad')).d==='pic-elephant');
 await p.waitForTimeout(300);await g.shot('paint-elephant-'+n);await g.act('pt-finish');await noShow();ok(n+': never blank',await g.ev(()=>ownArt('ruubwaad').startsWith('data:')));
 // two devices, and a save too big to go online
 ok(n+': the newer painting wins whole',await g.ev(()=>{const a=blank(),b=blank();a.x['paint.mug']={t:2,p:'f1,111111,80'};b.x['paint.mug']={t:5,p:''};return merge(a,b).x['paint.mug'].p===''&&merge(b,a).x['paint.mug'].t===5}));
 ok(n+': the biggest paintings stay behind when there is no room',await g.ev(async()=>{let r=1;const mess=n=>Array.from({length:n},()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[(r=r*16807%2147483647)&63]).join(''),s=blank();for(let i=0;i<20;i++)s.x['paint.t'+i]={t:1,p:mess(10000+i*1000)};const w=await fitting(wire(s)),d=w.z?await unsqueeze(w.z):w;return JSON.stringify(w).length<=24e4&&!!d.x['paint.t0']&&!d.x['paint.t19']}));
 ok(n+': drawings leave room for your progress',await g.ev(()=>{const was=ptKept;ptKept={};for(let i=0;i<9;i++)ptKept['t'+i]={key:'k',url:'x'.repeat(4e5)};ptStore();const o=JSON.parse(localStorage.getItem(PTKEY));ptKept=was;ptStore();return Object.keys(o).length===3&&!!o.t8}));
 await p.close()}))});
