/* ---------- no Thai voice: how to add one ---------- */
// Shown once, the first time nothing can say a line (src/05), and from Sound and voices while that's still so.
// It sits on top of whatever is open, so closing it puts you back where you were.
const VOICE_HOW=[
 ['apple','On an iPhone or iPad',['Open the <b>Settings</b> app, then <b>Accessibility</b>.','Tap <b>Read &amp; Speak</b>. Some iPhones call it <b>Spoken Content</b>.','Tap <b>Voices</b>, then <b>Thai</b>.','Choose a voice and download it. It’s free.'],
  'Silent mode may mute the voice. If you hear nothing, turn silent mode off and turn the volume up.'],
 ['android','On an Android phone',['Open <b>Settings</b> and search for <b>text-to-speech</b>. It’s usually under <b>Accessibility</b>.','Tap the cog beside the speech engine in use.','Tap <b>Install voice data</b>, then <b>Thai</b>, and download it.']],
 ['mac','On a Mac',['Open <b>System Settings</b>, then <b>Accessibility</b>, then <b>Read &amp; Speak</b> (or <b>Spoken Content</b>).','Press the <b>ⓘ</b> beside <b>System voice</b>.','Find <b>Thai</b>, download a voice, then press <b>Done</b>.']],
 ['windows','On a Windows computer',['Open <b>Settings</b>, then <b>Time &amp; language</b>, then <b>Language &amp; region</b>.','Press <b>Add a language</b> and choose <b>Thai</b>.','Tick <b>Text-to-speech</b>, then press <b>Install</b>.']]];
const deviceKind=()=>{const u=navigator.userAgent;return /iPhone|iPad|iPod/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'apple':/Android/.test(u)?'android':/Macintosh/.test(u)?'mac':/Windows/.test(u)?'windows':'apple'};
function voiceHelp(){let d=$('#voicehelp');if(d?.open)return;
 if(!d){d=document.createElement('dialog');d.id='voicehelp';d.setAttribute('aria-labelledby','vh-t');document.body.append(d);
  d.addEventListener('close',()=>{if($('#sheet').open&&screen==='sound')soundCheck()})}
 const mine=deviceKind(),steps=([,,l,note])=>`<ol>${l.map(x=>`<li>${x}</li>`).join('')}</ol>${note?`<p class="note">${note}</p>`:''}`,first=VOICE_HOW.find(x=>x[0]===mine);
 d.innerHTML=`<div class="top"><h2 id="vh-t">Add a Thai voice</h2><button data-act="voice-close" aria-label="Close">✕</button></div>
 <div class="vh-body" tabindex="-1"><p class="lead">No Thai voice is working here, so you can’t hear the lines yet. You can add one in your device’s settings. You don’t need a Thai keyboard.</p>
 <h3>${first[1]}</h3>${steps(first)}
 <p>Then ${wd('close your browser or the Claude app completely','close the app completely')} and open it again.</p>
 <button class="go" data-act="voice-try">Try the voice</button><p class="hint" id="vh-said" role="status"></p>
 <details><summary>Other phones and computers</summary>${VOICE_HOW.filter(x=>x!==first).map(x=>`<h3>${x[1]}</h3>${steps(x)}`).join('')}</details>
 <button class="soft wide" data-act="voice-close">Carry on without sound</button></div>`;
 d.showModal();d.querySelector('.vh-body').focus({preventScroll:true});d.querySelector('.vh-body').scrollTop=0}
Object.assign(EXTRA,{'voice-help':voiceHelp,'voice-close':()=>$('#voicehelp').close(),
 'voice-try':async()=>{loadVoices();await say(TEST());const p=$('#vh-said');if(p)p.textContent=audioFailed||!canSpeak()?'Still no Thai voice. Check that the download has finished, then open this again from the start.':'If you heard Thai, you’re all set.'}});
