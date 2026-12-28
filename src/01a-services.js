/* ---------- where Claude, the voices, speech-to-text and online saving come from ---------- */
// The only place that asks the page's host for anything. To run the game elsewhere (with a server of its own), change this file:
//   service('sample') -> {json(prompt or turns, options) -> the reply as an object}      service('tts') -> {speak(text,{language,rate}), stop()}
//   service('dictation') -> {start({language}), stop(), onPartial, onFinal, onState}     service('db') and service('user') -> online saving, see 02-saving.js
const hosted=()=>!!self.claude?.use;
const service=n=>hosted()?claude.use(n):Promise.resolve(null);
