# New-style lessons: the roll-out plan

> A copy, saved on 1 January 2027, of the plan written on 30 December 2026 as “Bai Nai: rolling out the new learning loop” (Bai Nai is the game’s old name, now Yak Rian). The numbers are from that date, so check them against the code. The reasons behind the design are in [new-lessons-research.md](new-lessons-research.md).
>
> **Where it stands:** batches 1 to 3 are built. Batches 4 to 7 are agreed but paused: see [to-do item 2](../to-do.md#2-new-style-lessons-for-the-other-stories).
>
> **In the code:** the lesson steps are in `src/61-loop.js`, the words and story for each lesson in `data/loops.js` and `data/loops3.js`, pictures in `src/61b-loop-pictures.js`, hand actions in `src/61d-loop-hands.js` and `src/61e-hands-party.js`, and tests in `tests/loop.js` and `tests/loops.js`. Lessons written since have a file for each batch: see [how to write one](../handovers/handover-lesson-writing.md).

**Every conversation gets the loop built for “The wrong key”, in seven batches, main story first. In the same sweep, English comes out from under the Thai at every level, and words become tap-to-translate.** The research backs that second change, with one condition: the meaning has to stay easy to reach, especially for beginners.

**Batches 1 and 2 are in the live game.** That’s ten conversations, plus the change to English everywhere. Four independent reviewers played them, and most of the faults they found are fixed. Their six bigger ideas are live too, since 31 December. Batch 3 (“The party”, seven conversations) is live as well, with a hand action in every lesson. That finishes the main story. I still suggest a trial with a real beginner.

## What the reviewers found in batches 1 and 2

One played as a complete beginner, one judged the teaching, one judged the fun and one checked the Thai. Their marks are out of 10, and were given **before** the fixes. I haven’t had it marked again since.

| Part | Teaching | Fun |
| --- | --- | --- |
| The wrong key | – | 6 |
| The wrong parcel | 7 | 5 |
| The wrong train | 7 | 8 |
| Rain in the bathroom | 6 | 7 |
| The white shirt | 4 (at level 4) | 4 |
| The machine ate my card | 5 | 3 |
| The only chair | 6 | 6 |
| Ill in bed | – | 5 |
| The wrong medicine | 6 | 4 |
| Rice porridge | 4 (at level 4) | 4 |

A dash means I have no mark for that part.

**What I changed because of them**

- The fun starts sooner. The activity now begins after two or three new words, instead of after all of them.
- “I know these” skips only the words, and keeps the activity.
- Nothing is asked for before it’s taught. Small words like *mái* and *rǔe* are explained where they first appear, three at a time at most. An automatic test checks this at levels 1 and 2.
- Short notes explain what confused the beginner: polite endings, how Thai says yes, *mài*, *mâi* and *mái* side by side, and the two jobs of *mâi dâai*.
- Every wrong answer has a result of its own, and some come back later in the story.
- Where a question asks your opinion, either answer is now right.
- Levels 3 and up have harder questions of their own, using the words those levels teach.
- Details that contradicted each other are fixed, such as the broken key working again a minute later.

**The reviewers’ six bigger ideas are now built.** The reviewers haven’t played them.

1. **A different action for your hands in each lesson.** You turn a key, rub a label clean, pour a glass of water and so on, and you have to understand the Thai to get it right.
2. **The porridge scene.** Auntie Jíab brings it round and tells you what’s in it. You miss one word, and it turns out to matter.
3. **Faces that react, and a picture at the top of each conversation.** 23 people have new expressions so far. The rest keep their usual face.
4. **What people remember about you.** At the party, three to five guests mention things you really did.
5. **A second go.** Up to two questions you missed come back in a later part or lesson.
6. **Hear yourself.** Record your answer and play it back beside the Thai. It’s never saved or sent.

## What the first part taught us

The pattern is: see the problem, learn each word by doing something, say it from memory, put the reply together, have the conversation, then use the same words again somewhere new.

Building it once showed four things to get right every time:

- **Words before the reply, whichever way you arrive.** Somebody who had swapped a step could be asked for a reply made of words they’d never met.
- **Every word in the reply has to be taught.** Level 2 asked for *mâi dâai* (it doesn’t work) without ever teaching *mâi* (not).
- **Skipping has to count.** If you say you know the words, the story mustn’t bring the lesson back.
- **The next button has to be on screen.** A picture, a line of Thai and an answer fill a phone quickly.

Each is now fixed and has its own automatic test, which later parts will use too.

## What the research says about English under Thai

**Your instinct is right: when English is on screen, people read it instead.** I found nothing on romanised Thai, so this comes from studies of video subtitles and of reading with word translations.

| Finding | Who was studied | What it means here |
| --- | --- | --- |
| With both languages on screen, learners skipped 48% of the unknown foreign words. With only the foreign language, they skipped 15%. More time on the foreign word, not on its translation, went with more learning ([Wang and Pellicer-Sánchez, 2022](https://doi.org/10.1111/lang.12495)) | 112 intermediate to advanced Chinese learners of English | This is what you noticed. It isn’t a lack of willpower |
| People read subtitles in their own language even when they don’t need them ([d’Ydewalle and others, 1991](https://doi.org/10.1177/009365091018005005)) | American and Dutch viewers | “Just ignore the English” won’t work |
| Subtitles in your own language made it harder to tune in to an unfamiliar accent. Subtitles in the spoken language helped ([Mitterer and McQueen, 2009](https://doi.org/10.1371/journal.pone.0007785)) | Dutch listeners hearing Scottish and Australian English | Romanised Thai helps the ear. English gets in its way |
| Subtitles with key words you can look up gave the best word learning, and looking a word up went with learning it ([Montero Perez and others, 2018](https://doi.org/10.1080/09588221.2017.1375960)) | 227 Dutch-speaking students of French | Closest match to tap-to-translate |

Three findings pull the other way, and they shape the design:

- **Meaning still has to be there.** In the first study above, having both languages beat the foreign language alone for recognising what words meant. A [review of many studies](https://doi.org/10.1017/S0272263119000688) found that translations into your own language teach more than definitions in the new one, with no sign that this depends on level.
- **Beginners follow the story better with English.** [Teenage beginners](https://doi.org/10.1017/s0272263120000042) watching 24 TV episodes understood more with subtitles in their own language.
- **People often don’t bother to look words up.** [Students given a dictionary](https://doi.org/10.1111/j.1540-4781.1996.tb01614.x) often ignored unknown words or guessed them wrongly. So tapping has to be quick, and important words can’t rely on it.

Making people guess before showing a meaning isn’t the answer either. In [one set of experiments](https://pmc.ncbi.nlm.nih.gov/articles/PMC8673917), guessing first mostly left people worse at recalling the translation.

This was a quick survey. I read the results of the first study in the paper itself, and the authors’ own summaries for the rest. None of them compares always-on English with tap-to-translate in a language game.

## How the game will use English

**One rule at every level: Thai first, a word’s meaning one tap away, and the whole line one step further.** English stays where it sets the scene or tells you what to say.

| Where | Now | After the change |
| --- | --- | --- |
| Somebody speaks to you | Levels 1 and 2: English under every line. Level 3 up: an “English” button | Tap any word at every level. “Whole line” shows from the start at level 1, and after your first tapped word from level 2 up |
| Replies to choose from | Levels 1 and 2 show the English in some places | Never before you answer. Afterwards, tap |
| Your own lines in the conversation | English shown at every level | Tap, like any other line |
| Meeting a new word | Meaning shown | No change. A first meeting needs the meaning |
| “Say this in Thai” | English prompt, which stays beside the answer | English prompt, replaced by the Thai when you check |
| What has happened in the story | English | No change. It gives you the situation, so you can work out the Thai |
| A wrong answer | A short note | The note, and the meaning of the whole line |
| No sound on the device | English shown | No change |

**Beginners are covered in three ways.** The loop teaches the important words before the conversation, the picture shows the situation, and a wrong answer always brings up the English.

**Tapping already works.** Every word in the game’s own lines has a meaning behind it, checked automatically. The job is mostly to stop showing English, and to make the first tap obvious to somebody new.

**There’s a way back.** A setting in the Menu, “Show English under every line”, is off unless you turn it on.

## Keeping it fun

**The learning steps stay the same, but what you do in them changes from part to part.** Every part gets one main activity that belongs to its story, and no two parts in a row share one. It replaces most of the “say it out loud, did you have it?” turns in the middle of the loop, so parts get livelier without getting longer.

The Thai has to be what makes things happen. In [one study of a maths game](https://doi.org/10.1080/10508406.2010.508029), children learned more when the maths was part of the play than when it came as a quiz afterwards, and chose to play that version seven times longer. The free-choice test had only 16 children, so treat the size of that with care. Boredom does go with [slightly worse language results](https://doi.org/10.1017/s0272263125000142), across 33 studies. I read these as the authors’ summaries.

### Eight activities to share around

| Activity | What you do |
| --- | --- |
| **You’re in charge** | You say it, and the character does exactly that, even when it’s the wrong thing |
| **Detective** | Ask or answer questions until only one possibility is left |
| **True or not?** | Somebody claims something about what’s in front of you. You agree or put them right |
| **The ride** | You’re moving. Listen, and decide whether to stay on or get off |
| **Act it out** | You see what’s wrong with you and have to get it across |
| **Retrace your day** | Put pictures in order as you hear, or tell, what happened |
| **The dash** | You’re asked for things one after another, and the list changes halfway |
| **Who’s there?** | Voices only. Work out who it is and what they want |

### How they fit the main story

| Part | Activity | What happens |
| --- | --- | --- |
| The wrong key | True or not? | Khun Naen has a whole ring of keys and is sure about every one. You tell her which work |
| The wrong parcel | Detective | Your neighbours each hold up a box. “Not mine” until one is |
| The wrong train | The ride | Stations go past. Get off too late and you see somewhere new, then ride back |
| Rain in the bathroom | You’re in charge | Tell Châang Èg to open or close each tap. Say the wrong one and the plumber gets soaked |
| It used to be white | True or not? | The laundry holds up your clothes, each a new shade of pink, and hopes you like them |
| The hungry cash machine | Retrace your day | Yesterday and today, in order, to find when you last had the card |
| Somewhere to sit | True or not? | Dtây tests chairs and declares each one new. Some creak |
| Not feeling well | Act it out | You’re in bed. Auntie Jíab guesses, wrongly, and keeps bringing soup |
| Read the label | Detective | Four boxes, one cough. Rule them out |
| Auntie’s porridge | Retrace your day | Everything you ate, until the shrimp turns up |
| Runs out today | The dash | The officer asks for one more paper, very politely, each time you think you’ve finished |
| Just a trim | You’re in charge | Pêe Nóg cuts exactly what you say. You keep the haircut |
| Nothing fits | True or not? | “It suits you!” Does it? |
| Everything has sold out | The dash | The limes go just as you reach them. Ask for something else |
| Who was watching the rice? | You’re in charge | Bee does exactly what you say, and nothing else |
| The housewarming: the door | Who’s there? | Guess each guest by voice before you open |
| The housewarming: the toast | All of them | Thank each person with a word from their part of the story |

The details may change once I check what each part’s words can carry.

### Four smaller touches

- **A choice.** Before the reply, pick between two ways to practise, such as this part’s activity or the plain version.
- **Funny mistakes.** Where it makes sense, a wrong word makes something happen instead of a red cross. Nothing is lost, and you see what the word really means.
- **Things that last.** The haircut shows up later. So does the pink shirt.
- **A surprise now and then.** A cat walks in, or a neighbour interrupts. Short, in Thai you know, and never needed to carry on.

There are still no timers, lives or streaks. Anything decorative stays out of the way while somebody is working out a sentence.

**Levels.** The activity is the same for everyone. Beginners get short answers to choose from. From level 3 you say the whole thing, and people talk faster and change their minds.

## What each part needs

The machinery is built once and shared, so a new part is mostly writing plus a few small drawings. Each one needs:

1. **The problem.** One line on what has happened, and the question somebody asks you about it.
2. **A way to show each word.** Something to tap in the picture, or something to do that shows the meaning, like turning the key.
3. **Two possible replies.** The picture decides which is right.
4. **The reply you’ll need,** with the word to leave out for the half-finished version.
5. **A twist.** The same words with a different person or object, and less help on screen.

The pictures are the slow part. Only 4 of the 17 main story conversations have one of their words already standing in the picture. The rest need a close-up, such as a tap running and then turned off for “Rain in the bathroom”.

Some words can’t be drawn, such as *mûea-waan* (yesterday) or *mâi-bpen-rai* (never mind). Those have to be shown by what happens: a calendar page turning back, or somebody waving away an apology.

## The order

I suggest seven batches, each one a separate update to the live game. The main story comes first because everybody starts there.

| Batch | What it covers | Conversations | What’s different about it |
| --- | --- | --- | --- |
| Done | The wrong key | 1 | Built and used as the pattern |
| 1 | The rest of “Moving in”, and “Rain in the bathroom” | 3 | Starts with the change to English, everywhere at once. Builds the first four activities, one of them for “The wrong key”. Then a real beginner tries it |
| 2 | The rest of “Making it home”, and “A bad week” | 6 | Many words that can’t be drawn |
| 3 | “The party” | 7 | Six or more words each, so they need trimming first |
| 4 | The village | 9 | Quests with a different step list. Many words are already in the pictures |
| 5 | The road trip, and meeting the family | 15 | The trip has only five word steps now, so it gains the most |
| 6 | The café | 11 | It already mixes words and scenes. The loop replaces its first word step only |
| 7 | Conversations outside a story | 28 | A short version: talk first, then learn what was missing |

Batch 7 is different on purpose. Somebody who walks up to a person in Explore Thailand wants to talk, so a long lesson there would get in the way.

**The English change goes first, in one go.** Lines of Thai are drawn by about ten separate pieces of code. I’d bring them down to one, so the rule is the same everywhere and later batches get it for free. If it came batch by batch, English would appear in one conversation and vanish in the next.

Each batch then checks its own conversations for two things: that every word’s tapped meaning is short and fits the line, and that the English setting the scene doesn’t give away what somebody is about to say.

## Making words come back

A better loop teaches a word well once. It won’t last unless the story needs the word again, and mostly it doesn’t.

The beginner version of the main story teaches 59 words across 17 conversations. **48 of them are taught for one conversation only, and just 5 of those 48 turn up in a later one.** Reviews bring the rest back, but only as cards.

Three changes would fix most of it, and each fits inside the batches above:

- **Open each part with a word from the part before.** The courier in “The wrong parcel” could ask whether your key works now.
- **Use the twist to bring back old words.** *dâai* (can, it works) suits a lift, a washing machine, a bank card and a van.
- **Swap words where nothing is lost.** When two words would do in a line, use the one the player has already met.

The target is that every word is needed in at least three conversations, or is something you can point at. An automatic check can list the words that miss it.

## Levels, saved progress and checks

**Levels.** Every part gets three versions from one set of notes, as “The wrong key” has:

| Speaking level | What happens |
| --- | --- |
| 1 | One word at a time, “Whole line” always offered, nothing skipped |
| 2 | Two words at a time, “Whole line” after a tapped word, the half-finished reply only after a slip |
| 3 and up | Talk first. Afterwards, only the words you were missing. Or “Show me the words first” |

**Saved progress.** Nobody loses their place. Somebody part-way through a part when it changes carries on from the matching step, and finished parts stay finished.

**Checks before each update:**

- a second reader goes over the new Thai, and new lines are marked “Not checked yet” until a Thai speaker has seen them
- every new part is played through at levels 1, 2 and 4, on a phone screen and a laptop screen
- the full set of tests passes on GitHub
- you say yes to the update

## Risks

- **Every part could feel the same.** Eighty copies of one pattern would be dull. The eight activities are there to prevent that. If one falls flat in batch 1, it gets changed or dropped before it spreads.
- **It’s longer for beginners.** Level 1 of “The wrong key” has 20 short turns before the conversation. If a real beginner gets bored, the second and third recalls are the first to go.
- **We haven’t tested it on a beginner.** The research supports the pattern, but the people who have tried it so far aren’t beginners. That is why I’d like a trial before batch 3.
- **Drawn close-ups can look cruder than the painted scenes.** Each one reuses the painted objects where it can, and you see pictures of them before anything goes live.
- **Beginners could feel lost without English.** This is the biggest risk in the English change. The real-beginner trial should watch for it, and level 1 can go back to showing the whole line after the first listen if needed.
- **Activities cost more to build than lesson steps.** Each one is new code and new drawings the first time, then cheaper each time it’s reused. That’s why there are eight, not seventeen.

## Decisions that were open on 30 December

The first has since been settled: batches 3 to 7 have hand actions too.

1. **Should batches 3 to 7 have hand actions too?** I’d say yes, but only after you’ve tried the first ten and told me which are fun and which are a chore.
2. **Should “Whole line” be one step away at level 1, or hidden until a word is tapped, as at the other levels?** I’d keep it one step away at level 1, because beginners have the least to work with.
3. **Who could be the real beginner?** One person with almost no Thai, for about 20 minutes, before batch 3. What matters is where they hesitate and what they can still say the next day.
4. **Is it all right to change which words a conversation uses?** It’s the only way to make words come back often enough. The stories themselves stay as they are.
5. **Which activities sound fun to you, and which don’t?** You’re the best judge we have, and it’s cheap to change them now.
