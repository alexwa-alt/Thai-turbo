const fs=require('fs');let s=fs.readFileSync(__dirname+'/story.js','utf8');s=s.slice(0,s.indexOf(" const p=await mk({viewport:{width:1100"));
s=s.replace("if(typeof i==='string')return","if(typeof i!=='string'&&T.q?.length){const x=T.q.shift();if(x==='ERR')throw {code:'x'};return {en:'x',used:[],done:false,...x}}if(typeof i==='string')return");
s+=` const p=await mk({viewport:{width:900,height:900}},1);await p.evaluate(()=>goPlace('cafe'));await p.click('#visit [data-act=visit-talk]');await A(p,'talk-now');
 const L={th:'ยาว',rom:'ao à-rai dee? wan-née mee kég mài dûay ná khráb. ráb kég mái khráb?'},S={th:'สั้น',rom:'ráb kég mái khráb?'};
 for(const q of [[L,S],[S],[L,'ERR'],[L,L]]){const n=await p.evaluate(q=>{T.q=q;return T.prompts.length},q);await p.fill('#line','ชา');await A(p,'send');await p.waitForTimeout(300);log(await p.evaluate(n=>T.prompts.length-n,n),'calls ->',await p.locator('.them .sub').last().innerText())}
 log((await p.evaluate(()=>T.prompts[0][0].content)).match(/HOW TO TALK[\\s\\S]{0,700}/)[0]);log('ERRORS',errs);await b.close();srv.close()})();`;fs.writeFileSync(__dirname+'/shortgen.js',s);require('./shortgen.js');
