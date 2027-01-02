// Makes every text size in a style sheet follow the player's Text size setting (src/15c-text-size.js). Run by build.sh.
// A size becomes max(size, min(size × setting, 48px)): ordinary writing doubles at 200%, headings stop at 48px, and nothing ever shrinks.
// At 100% the result is the size as written. Left alone: em (it follows its parent), and writing painted in a picture (a rule with fill:).
// For a size that must never change, put --fixed-text:1 in its rule. Running it twice changes nothing more.
const fs=require('fs');
const big=v=>/var\(--ts|^inherit$/.test(v)||/[\d.]em\b/.test(v)?v:`max(${v},min(${v} * var(--ts,1),48px))`;
// font:600 15px/1.2 Mali  — the size is the part before the line height or the family, and may be clamp(…)
const shorthand=v=>v.replace(/(^|\s)((?:clamp|calc|min|max)\((?:[^()]|\([^()]*\))*\)|[\d.]+(?:px|rem|vw))(?=\/|\s|$)/,(m,s,size)=>s+big(size));
const sizes=css=>css.replace(/\{[^{}]*\}/g,rule=>/[{;]\s*(fill|--fixed-text)\s*:/.test(rule)?rule:
 rule.replace(/([{;]\s*)(font-size|font)(\s*:\s*)([^;}!]+)/g,(m,a,prop,c,v)=>/var\(--ts/.test(v)?m:a+prop+c+(prop==='font'?shorthand:big)(v.trim())));
for(const f of process.argv.slice(2))fs.writeFileSync(f,sizes(fs.readFileSync(f,'utf8')));
