/* ---------- which version this is, and where the AI, the voices, speech-to-text, online saving and reports come from ---------- */
// THE SWITCH. false: the page on claude.ai. true: the version for the App Store and Google Play.
// Leave it false here. `./build.sh app` makes a copy of the game with it on, in build/app/. Everything that differs asks APP_VERSION, or uses wd() below for words.
const APP_VERSION=false;
// The version shown in the Menu and sent with a fault report: the date, and a short code for what's in the game. build.sh fills it in.
const BUILT='';self.BUILT=BUILT;
const wd=(page,app)=>APP_VERSION?app:page; // words that differ: on claude.ai, then in the app
document.documentElement.toggleAttribute('data-app',APP_VERSION);
// Who runs the app. Shown in the privacy policy and when somebody reports a reply. Don't fill these in here: this file is public.
// Copy store/details.example.json to store/details.json (git leaves that one out) and fill it in there; ./build.sh app puts it in the app.
const OWNER={name:'[YOUR NAME OR COMPANY]',contact:'[CONTACT EMAIL ADDRESS]',host:'[SERVER HOST, SUCH AS api.example.com]',where:'[COUNTRY WHERE THE SERVER IS]',keepServer:'[HOW LONG YOUR SERVER KEEPS REQUESTS]',keepAI:'[HOW LONG ANTHROPIC KEEPS REQUESTS UNDER YOUR AGREEMENT]',keepReports:'[HOW LONG YOU KEEP REPORTS]',date:'[DATE THIS POLICY STARTS]'};

// This is the only file that asks anything outside the game for anything. To run the game elsewhere, change this file.
//   service('sample') -> {json(prompt or turns, options) -> the reply as an object}      service('tts') -> {speak(text,{language,rate}), stop()}
//   service('dictation') -> {start({language}), stop(), onPartial, onFinal, onState}     service('db') and service('user') -> online saving, see 02-saving.js. permissions -> {state(name)}, only on claude.ai
//
// PLACEHOLDER: THE APP'S OWN SERVER. It doesn't exist yet, so nothing here calls one. In the app version, services come from self.YAK_APP, an object
// that the app has to put in place before app.js runs. Whatever is missing from it is treated as not there, and its buttons are hidden or say so.
//   YAK_APP.sample = {json: async (prompt, options) => object}
//      prompt is a piece of text, or turns [{role:'user'|'assistant', content}]. options may hold {effort:'low', cache:false}.
//      It should send them to your server over HTTPS. The server holds the Anthropic key (never the app), asks Claude, reads its JSON, and answers with that.
//      When it fails, throw {code}: 'rate_limited' for too many requests, anything else for the rest.
//   YAK_APP.report = async ({what, text, reason, note, at}) => true      true only once the report has really been stored
//   YAK_APP.tts    = {speak: async (text,{language,rate}) => {}, stop: async () => {}}    only needed where the web view has no voices of its own (Android)
// There is no dictation and no online saving in the app version.
const hosted=()=>!APP_VERSION&&!!self.claude?.use;
const outside=async n=>APP_VERSION?(/^(sample|tts)$/.test(n)&&self.YAK_APP?.[n]||null):hosted()?claude.use(n):null;
// Every question to the AI passes through here, so none can leave before the player has agreed (askAI is in src/74-safety.js).
const service=async n=>{const x=await outside(n);return n==='sample'&&x?{json:async(...a)=>{await askAI();return x.json(...a)}}:x};
// Listening by the browser itself. It sends what you say to the browser's maker, and most apps' web views can't do it, so the app version leaves it out:
// a phone's keyboard has a microphone of its own. Turn this on only after trying it in the finished app, and change the privacy policy to match.
const APP_LISTENS=false;
const SR=APP_VERSION&&!APP_LISTENS?null:self.SpeechRecognition||self.webkitSpeechRecognition;
// Reports about something the AI said. Answers true only if the report has arrived somewhere. There is nowhere to send one from claude.ai.
const canReport=()=>APP_VERSION&&typeof self.YAK_APP?.report==='function';
const sendReport=async r=>{if(!canReport())return false;try{return await self.YAK_APP.report(r)===true}catch{return false}};
