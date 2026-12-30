require("./hier.js");
// Older tests were written when the game opened on the farm: step from the home screen to the farm on every load.
const pw=require('playwright'),L=pw.chromium.launch.bind(pw.chromium);const go=()=>addEventListener('DOMContentLoaded',()=>{document.querySelector('#tabs [data-id=explore]')?.click();document.querySelector('#home [data-id=village]')?.click();document.querySelector('#home [data-id=farm]')?.click()});
pw.chromium.launch=async o=>{const b=await L(o),c=b.newContext.bind(b),n=b.newPage.bind(b);b.newContext=async o=>{const x=await c(o);await x.addInitScript(go);return x};b.newPage=async o=>{const x=await n(o);await x.addInitScript(go);return x};return b};
