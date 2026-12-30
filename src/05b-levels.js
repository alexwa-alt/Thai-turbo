/* ---------- levels: what each speaking level gets. Every other file asks here instead of checking the level itself ---------- */
// S.set.sp is the speaking level, 1 to 5. S.set.rd is the reading level, 1 to 5. They are separate: someone can speak at 5 and read at 1.
// S.set.lvl (new, some or good) is what older copies of the game read, so it is still written. If one of those has changed it since, it no longer agrees with sp, and it wins.
const OLDLVL=['','new','new','some','good','good'], FROMOLD={new:1,some:3,good:4};
const spLevel=()=>S.set.sp&&OLDLVL[S.set.sp]===S.set.lvl?S.set.sp:FROMOLD[S.set.lvl]||4;
// Nobody who played before there were reading levels was asked, so theirs comes from the symbols they know.
const rdLevel=()=>S.set.rd||(n=>n>=LETTERS.length?4:n>=24?3:2)(LETTERS.filter(l=>knows(l.c)).length);
const GETS={ //    1 2 3 4 5
 whole:           [1,0,0,0,0], // the whole line in English is offered at once. Otherwise it comes after a word has been tapped
 means:           [1,1,0,0,0], // what the replies mean is offered under them
 listen:          [0,1,1,1,1], // hear a line before seeing it
 hand:            [1,1,0,0,0], // a character may hand over the word when you're stuck
 starters:        [0,0,1,1,1], // knows the common words kept for reading practice
 sorts:           [0,1,1,1,1], // is asked which starter words are known already
 meet:            [3,4,9,9,9], // new words at a time, at most
 taught:          [1,0,0,0,0], // conversations ask only for words taught just before, and nothing joins your reviews without being taught (src/52, src/08, src/09)
 picture:         [1,1,0,0,0], // a picture beside a new word, where there is one
 hearFirst:       [1,0,0,0,0], // may hear a word before saying it from memory
 hunt:            [3,4,5,5,5], // things to find in a daily challenge or on a visit
 meaning:         [1,0,0,0,0], // the English beside what you are looking for
 kinds:           [1,2,3,3,3], // different things in one order, at most
 upTo:            [5,5,9,9,9], // how many of each, at most
 numbers:         [1,1,0,0,0], // the numbers written out under an order
 choices:         [2,3,3,3,3], // replies to choose from in a scene
 first:           [0,0,0,0,1], // says the reply aloud before the choices appear in a scene
 once:            [0,0,0,0,1], // hears a hunt or an order once. Asking for it again counts as help
 least:           [1,1,1,1,3], // different things in one order, at least
 words:           [5,6,7,9,14], // words in one line from a character, at most
 known:           [1,1,1,0,0], // characters are given the words you know, to build their lines from
 cue:             [1,1,1,0,0], // an idea in English of what to say next, under every line
 remind:          [1,1,1,0,1], // Claude is told the level again beside your newest line
 polish:          [0,0,0,0,1], // feedback looks at manners and at sounding natural, even when nothing is wrong
 sentence:        [0,0,0,0,1], // reviews ask for the word inside a whole sentence
 rare:            [0,0,0,0,1], // longer words and set phrases come first among new ones
 check:           [0,0,1,1,1], // three quick questions before a sentence pattern, to skip it if you know it
 tell:            [0,0,1,1,2], // Tell it again: two sentences, the usual length, or longer with questions from the listener
 folk:            [0,0,1,1,1], // says a reply before seeing it, when talking to somebody in the background (src/57)
 tiles:           [2,1,0,0,0], // word tiles in a Grammar Quest: from the start, on request, or only after a miss (src/58)
 extra:           [0,1,2,2,2], // tiles that don't belong in the sentence
 easy:            [1,2,0,0,0], // which easy chat stands in for a free conversation (src/52), where there is one
 rate:            [.75,.75,0,0,1]}; // how fast the voice starts out, unless you've chosen
// The same for reading. Nothing at reading level 1 has to be read, and nothing learnt before is lost by going there.
const RGETS={ //  1 2 3 4 5
 script:          [0,1,1,1,1], // symbols and Thai words come up in reviews, quests and suggestions
 lessons:         [0,1,1,0,0], // the next symbol is offered every day
 fresh:           [0,0,1,0,0], // the list of symbols shows only the ones still to learn
 signs:           ['hear','spot','read','bare','clock'],
 story:           ['hear','pick','tap','tap','only']};
const reads=k=>RGETS[k][rdLevel()-1];
// bend: levels up or down for the turn you are on, after Easier or Harder (src/53)
let bend=0;const playLevel=()=>Math.max(1,Math.min(5,spLevel()+bend)), gets=k=>GETS[k][playLevel()-1];
// How fast the voice starts out at a level. The speed you chose yourself wins; the usual one follows you when a turn is made easier or harder.
const usual=n=>GETS.rate[n-1]||.85, voiceRate=()=>bend&&S.set.rate===usual(spLevel())?usual(playLevel()):S.set.rate;
const COUNT=['','one','two','three','four','five'];
// Extras that are hard going for somebody with no Thai yet. They stay open to everyone, with a word of warning, and aren't suggested.
const FROM2=new Set(['fast','small','formal','tell','mission','walk','lessons','who','cafe','inlaws','together','gaps','read','friends']);
// A beginner's page suggests only what fits, whatever the turn in hand is set to.
const gentle=()=>!!GETS.taught[spLevel()-1], wordsMet=()=>WORDS.filter(w=>known(w.id)).length;
const tooSoon=id=>spLevel()<2&&FROM2.has(id);
// Each level: its name, what you would say about yourself, a line you could say at that level, and what Claude is told.
const SPEAKS=[
 {n:'Just starting',say:'I know a few words, or none',who:'The learner is a complete beginner who knows only a handful of Thai words and cannot read Thai script.',rule:'- BEGINNER: use only the very commonest words, 2 to 5 of them in a line. Prefer questions answered with one word, or a choice of two things. Accept one-word answers warmly. If they answer in English, say the Thai for it and carry on.\n'},
 {n:'First phrases',say:'I can order food and say hello',th:'เอาอันนี้ครับ',rom:'ao an-née khráb',en:'I’ll take this one.',who:'The learner is a beginner who can say hello, order food and use a few set phrases, and cannot read Thai script.',rule:'- BEGINNER: use very common words, 2 to 6 of them in a line. Prefer simple questions with short answers. Accept short answers warmly. If they answer in English, say the Thai for it and carry on.\n'},
 {n:'Getting by',say:'I can sort out everyday problems, slowly',th:'คีย์การ์ดใช้ไม่ได้',rom:'kee-gáad chái mâi dâai',en:'The key card doesn’t work.',who:'The learner speaks some everyday Thai, slowly and with gaps, and cannot read Thai script.',rule:'- Use only common everyday words, 3 to 6 of them in a line, and rephrase more simply if they seem lost.\n'},
 {n:'Comfortable',say:'I can chat easily, but I run out of words',th:'มาช้าเพราะรถเสีย',rom:'maa cháa próh ród-sǐa',en:'I’m late because my car broke down.',who:'The learner’s spoken fluency is quite good but their vocabulary is limited, and they can barely read Thai script.',rule:'- Use a wide range of everyday words, 4 to 8 of them in a line. A less common word is welcome when it fits what you mean.\n'},
 {n:'Advanced',say:'I can talk about most things and want to sound natural',th:'ถ้าหาไม่เจอ โทรมานะ',rom:'tâa hǎa-mâi-joe, toh maa ná',en:'If you can’t find it, give me a call.',who:'The learner speaks Thai fluently and wants to sound more natural.',rule:'- ADVANCED: speak as you would to another Thai person: natural wording, everyday idioms and set phrases, particles, 6 to 12 words in a line. Two short sentences are fine. Do not simplify your words, and do not explain them.\n'}];
const READS5=[['Not yet','I don’t want script at the moment'],['Learning symbols','I’m learning the letters'],['Sounding out','I can read words slowly'],['Reading sentences','I can read a short message'],['Reading freely','I read without thinking about it']];
const LEVEL=()=>SPEAKS[playLevel()-1];
// What Claude is told about the learner. Someone who has said they read Thai isn't described as unable to.
const learnerIs=()=>S.set.rd>3?LEVEL().who.replace(/,? (and they|but they|and|but) (cannot|can barely) read Thai script/,'')+' They can read Thai script.':LEVEL().who;
