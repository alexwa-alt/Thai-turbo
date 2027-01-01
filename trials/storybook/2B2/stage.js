/* Under the pop-up (popup.js): the page it opens on, and the night the ending starts from. */
const NIGHT=4.6;
const SHUT=NIGHT+16.6;   // popup.js's ending is 16.4 seconds long
/* under the pop-up: nothing, until page one is due to show through it */
function drawOpening(t){if(t<Popup.REVEAL){X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height)}else drawWall()}
function dark(){X.setTransform(1,0,0,1,0,0);X.fillStyle='#0d0a08';X.fillRect(0,0,cv.width,cv.height);X.setTransform(view())}
/* E2: night comes to the house, Grandma blows out the lamp, and one far flash shows the two still at it */
function drawNight(t){cam=PAGES[9].cam;page=9;drawWall();
 const n=ease(clamp(t/1.2)),lit=1-clamp((t-2.15)/.18),blow=bell(t,1.6,2,2.5,3);
 gran.pose2=blow;for(const [pu,k] of [[gran,-1],[child,.4]]){pu.p.head.goal=k*14*blow*Math.PI/180;pu.p.body.goal=k*7*blow*Math.PI/180}
 X.save();X.setTransform(view());X.globalCompositeOperation='multiply';X.globalAlpha=n;const g=X.createRadialGradient(700+homeX(),720,30,700+homeX(),720,900);
 g.addColorStop(0,lit?'#ffd9a0':'#4a5478');g.addColorStop(.25,lit?'#8a6a5c':'#3c456a');g.addColorStop(1,'#1e2546');X.fillStyle=g;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 X.translate(homeX(),0);lamp(lit,blow*26);const fx=690,fy=790-110*img.lamp.height/img.lamp.width+6;
 const u=t-2.25;if(u>0&&u<2.2){const s=img.smoke,sh=90+u*90,sw=sh*s.width/s.height;X.globalAlpha=Math.min(1,u*4)*(1-clamp((u-1)/1.2));X.drawImage(s,fx-sw/2+Math.sin(u*3)*14,fy-sh-u*50,sw,sh);X.globalAlpha=1}
 X.translate(-homeX(),0);
 /* her breath takes the last of the light: down to black, where only the far flash shows */
 X.globalAlpha=ease(clamp((t-2.25)/.9));X.fillStyle='#0d0a08';X.fillRect(0,0,W,H);X.globalAlpha=1;
 /* the far flash: one only */
 const a=bell(t,3.2,3.3,3.7,4.5);if(a>0){const sx=W*.72,sy=230;X.globalCompositeOperation='screen';const q=X.createRadialGradient(sx,sy,10,sx,sy,330);q.addColorStop(0,`rgba(255,238,180,${.9*a})`);q.addColorStop(1,'rgba(255,238,180,0)');X.fillStyle=q;X.fillRect(sx-330,sy-330,660,660);X.globalCompositeOperation='source-over';X.restore();X.save();
  const keep=[mek.base,ram.base,cam];cam=0;shapes(sx,sy-40,a);[mek.base,ram.base,cam]=keep}
 X.restore();return n}
