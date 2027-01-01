# To-do list

Things we said we’d do and haven’t, as of 1 January 2027.

This list comes from five chats: the one that built most of the game, the one that built the Tales tab, one about a phone app (the section on voices and packaging), one that checked the game’s grammar against a reference book, and one that added the Check button to “Can it hear your Thai?”. Other chats have their own unfinished work, and the last section says where to find what’s already written down. Each item was checked against the code before it went in.

## At a glance

| | What | Where it stands | What it’s waiting for |
|---|---|---|---|
| 9 | [**High priority:** meeting words again](#9-meeting-words-again) | Agreed, not started | A look at what happens now, then a plan |
| 1 | [Visitors who notice your things, and presents](#1-visitors-who-notice-your-things-and-presents) | Agreed, not started | Nothing |
| 2 | [New-style lessons for the other stories](#2-new-style-lessons-for-the-other-stories) | Agreed, paused | You to say go. A beginner trial first would help |
| 3 | [13 more Grammar Quests](#3-13-more-grammar-quests) | Researched, paused | Four decisions |
| 4 | [Your own business](#4-your-own-business) | Agreed as an idea | A plan, and which business comes first |
| 5 | [A pet at home](#5-a-pet-at-home) | Pictures painted, lines drafted | Three decisions |
| 6 | [More objects at different distances](#6-more-objects-at-different-distances) | List written | You to pick from it |
| 7 | [More stories on the Tales tab](#7-more-stories-on-the-tales-tab) | One of 29 in the game | A story to be chosen |
| 8 | [Holiday events](#8-holiday-events) | Agreed, not started | The master list of holidays |

## High priority

### 9. Meeting words again

Think about how often a player meets each word again after the first time. The worry is that words are met once and hardly ever revisited, so they won’t be remembered for long.

- **Already there:** words you meet go into review rounds, timed by a spaced repetition scheduler (it brings each word back after a growing gap).
- **Measured so far:** the [recurrence report](learning/recurrence-report.md) finds that, for a level 1 player, 230 of the 301 everyday words taught are needed in fewer than 3 conversations. [word-plan.md](learning/word-plan.md) says where each should come back, as lessons are rewritten.
- **How to measure it again:** [`tools/recurrence.js`](../tools/recurrence.js) remakes the report. It counts conversations and their written lines, not review rounds or lines the AI makes up.
- **Found:** a pretend level 1 player ([`tools/level1.js`](../tools/level1.js): one conversation and one round of 20 reviews a day) soon has more reviews due than one round holds, and some words are never reviewed.
- **Related:** [item 2](#2-new-style-lessons-for-the-other-stories) includes an unbuilt plan for every word to come back in at least three conversations.

## Agreed, but not started

### 1. Visitors who notice your things, and presents

Someone you’ve met drops in and asks, in Thai, about something you own. Now and then a character gives you a present after a kind act in a story, and you can’t predict which.

- **Decided:** yes to both, and no to naming objects. The game always uses the Thai word.
- **Already there:** the shop, painting, the repainted rooms, and party guests who remember what you did.
- **Still to do:** the visits, the presents, and the Thai for both.
- **From the same plan, also not built:** your own painted version of an object showing up when its word comes round in reviews.

### 2. New-style lessons for the other stories

The main story’s 17 conversations now teach words by doing things, with a twist and a hand action. The rest still use the older lessons.

| Batch | Covers | Conversations |
|---|---|---|
| 4 | The village | 9 |
| 5 | The road trip, and meeting the family | 15 |
| 6 | The café | 11 |
| 7 | Conversations outside a story, in a shorter form: talk first, then learn what was missing | 28 |

- **The plan:** [new-lessons-plan.md](learning/new-lessons-plan.md) says how, and [new-lessons-research.md](learning/new-lessons-research.md) says why.
- **Decided:** the same style as batches 1 to 3, hand actions included.
- **Suggested first:** a 20-minute trial with someone who has almost no Thai. Nobody like that has tried the new lessons yet.
- **Part of the plan, not done:** making every word come back in at least three conversations, with an automatic check that lists the ones that don’t.

### 3. 13 more Grammar Quests

Nine are in the game. The numbers are places in the teaching order.

| No. | Quest | Learn how to… |
|---|---|---|
| 4 | Lost Property | describe things and say whose they are |
| 7 | The House Rules | ask if something is allowed |
| 10 | Three Invitations | talk about the future and ask when |
| 11 | The Wish List (new idea) | say what you want and like |
| 12 | Where Is Everybody? | say what’s happening now |
| 14 | Two Truths and a Lie (new idea) | ask if somebody has ever done something |
| 15 | The Worst Excuses | ask why and give a reason |
| 16 | Who Ate the Pizza? (new idea) | ask for more than one answer |
| 17 | Moving Day | ask people to do things |
| 18 | The Better Room | compare things |
| 20 | If the Van Comes | say what happens if… |
| 21 | The One in the Hat | say which one you mean |
| 22 | The Taste Test (new idea) | say if things are the same |

- **Already there:** research and draft Thai for all 13, in [grammar-quests-research.md](learning/grammar-quests-research.md). It was written before the new lesson style, so it needs updating first.
- **To decide:**
  - Do you like the four new story ideas?
  - Which come first? The suggestion is 4, 7, 10 and 11.
  - Is *koei* the spelling to keep? The game already uses it.
  - Can quests teach bag, hat and room, which don’t sound like English?
- These are named as the plan for 12 of the 184 unfinished topics in the [grammar checklist](learning/grammar-checklist.md). For the rest, see [Grammar to include eventually](#grammar-to-include-eventually).

### 4. Your own business

After the main story, you spend your savings on opening a farm, a café or a gift shop, and serve customers in Thai. You’d be the seller for once.

- **Decided:** it comes after the first main story, and farm purchases stay out of the shop until then.
- **Next step:** a plan of its own, before anything is built.
- **To decide:** which business comes first. The suggestion is the café.
- **Goes with it:** chapter 4 of the main story still says you’ve “just taken over” the farm. The suggestion was to make you a guest who helps out, so that owning it later feels earned. That hasn’t been changed.

### 5. A pet at home

A cat or a dog lives in your condo, and you talk to it in short, everyday Thai.

- **Already there:** both are painted in four moods (`art/pets.js`), and short lines are drafted in [pet-cat-or-dog.md](features/pet-cat-or-dog.md). Nothing is in the game. The cat that now wanders through some scenes is only scenery.
- **To decide:**
  - Are you happy with the pictures?
  - Should it ever be sad if you stay away? The suggestion is no.
  - One pet each, or can you save up for both?

### 6. More objects at different distances

More things near and far in the home page and the four area pictures, so they feel deeper as you move around.

- **Already there:** a list of ideas for each picture at five distances, such as a ferry on the far bank, a pier in the middle and a frangipani branch up close.
- **To decide:** which ones you want.
- **Limit:** not inside individual places. You tried movement in depth there and didn’t like it.

### 7. More stories on the Tales tab

The shelf shows 29 stories. Only “Little buffalo looks for Mum” can be opened; the rest say “Coming soon”.

- **Decided:** each new story gets tap-to-translate, faces for its speakers, how each word sounds, a warm-up that doesn’t give the story away, and tags for the filter. The [guide](stories/storybook-in-the-app.md) says how.
- **Do first:** before a second story, move the buffalo story’s page staging out of the shared player, so each story has its own.
- **Not built yet, for stories that need it:** overlapped faces for characters speaking together, a faded face for a thought, and narration and speech on the same row.

### 8. Holiday events

The game marks the holidays people in Thailand celebrate with a special event, and teaches the words that go with each one before it arrives.

- **First step:** a master list of every holiday that’s recognised in Thailand in some way, including ones that aren’t traditionally Thai, such as Christmas and Halloween.
- **Then:** a special event in the game for each one.
- **Teaching:** the event’s vocabulary starts to appear about one or two weeks beforehand.
- **Perhaps:** a story about the history of the holiday to go with it.
- **Related:** the “Festival items” idea under [Suggested, but never decided](#suggested-but-never-decided), which hasn’t been agreed.

## Grammar to include eventually

The [grammar checklist](learning/grammar-checklist.md) is a separate list, and its items aren’t copied here. It takes every topic in the contents of *Thai Reference Grammar* and says whether the game teaches it, where, and what’s missing. Anything marked “partly” or “not yet” there is something to include eventually.

- **Where it stands (1 January 2027):** 61 topics covered, 160 partly and 24 not yet. Of the 184 unfinished, 172 have no quest planned.
- **How to use it:** look there when choosing what a new quest, pattern or lesson should teach. The chapters follow the book, so the order isn’t a teaching order.
- **Good places to start (suggested, not decided):** things players already meet but never have explained.
  - *yàa* (“don’t”), first of all, together with *mâi dtông* (“don’t have to”)
  - *dee gwàa* (“I’d rather”, “I’d better”)
  - *koei* as “used to”
  - *yang … yùu* (“still”)

## Suggested, but never decided

You haven’t said yes or no to these.

| Idea | What it would do | Size |
|---|---|---|
| More wonder in the Mekhala and Ramasun tale | Small finds on tapping, birds and fish between scenes, and a child who covers their ears. The fuller list is in a private page from the chat that built the tale | Medium to large |
| Half-price story art | Tries Google’s Batch service (results within a day) for making story pictures | Small |
| “Not checked yet” for beginners | At the two easiest levels, the mark is hidden on the game’s own Thai. Beginners are told once that it’s a draft. This would show it beside each line | Tiny |
| “Make this easier” | Paste in a Thai message and get a simpler version. It needs a warning about private messages | Large |
| Your own situation, part two | Adds surprises, a “Take it with you” list of your best lines, and a “How did it go?” question afterwards | Medium |
| Your things in the big picture of the building | What you’ve bought shows in the cutaway view, in your colours | Medium |
| Festival items | A few things sold only around Songkran or Loy Krathong, back every year | Medium |
| Rearrange a room | Move your things around, using in, on, under and next to | Large |
| Show a friend your room | Friends can see your painted home | Medium |
| Paint by learning | A scene fills with colour as you learn. You asked for care here, so nobody starts with an ugly game | Large |
| Story feedback that listens to your voice | Would judge accent and tones, which today’s feedback can’t, because it only reads a transcript. Needs an AI service that accepts sound. Text feedback was chosen for now | Large |

## For version 2, and the phone app

- **A paid Claude key:** friends could have conversations without their own Claude account. It needs a small server in between, so the key stays private, and access codes for friends.
- **Progress that follows friends between devices,** using the same server.
- **The iPhone test app:** the game has an app version, but nothing has been packaged for a phone with Expo (the tool that turns a web game into a phone app).
- **Sign-in with Google or Apple,** with progress kept in Supabase (an online database service).
- **Extras only an app can do:** tilt to look around, a small vibration on a tap, and sharper stored paintings.

## Voices and packaging the app

Suggested in a chat about the phone app, and not agreed unless it says so.

- **Thai voice listening test:** one page to open on an iPhone and an Android phone, covering tones (ใหม่, ไม้, ไม่, ไหม), vowel length, numbers and tricky word breaks, for a Thai speaker to mark. Neither phone’s built-in voice has been listened to.
- **Checked audio for fixed lines:** make the lessons’ and phrases’ audio once with a good cloud voice, have a Thai speaker check it, and ship the files. Check that the provider’s licence allows it.
- **Help when there’s no Thai voice:** a short screen showing how to download one. No Thai keyboard is needed. On iPhone, say that silent mode may mute the voice.
- **The app’s own server (agreed):** needed for the AI in the packaged app. The placeholder is in `src/01a-services.js`. It keeps the key private, limits use per person and receives reported replies.
- **Speech input in the app:** it’s left out of the app version. Try speech recognition on real phones before adding it.
- **Android, when packaging:** handle the Back button, and supply a voice from outside the web page (the app’s built-in browser may have none).

## Small loose ends

- **Real voices:** the game can record and use them, but there are no recordings yet. It needs three to five Thai speakers, about 30 lines each. Recordings stay out of this public repository.
- **The trial lesson’s computer voice:** its tones are often wrong. The [feature handover](handovers/handover-features.md) compares replacements.
- **Faces that react:** 23 people have them. Everyone else keeps one expression.
- **The sun in outdoor places:** on a phone it slides sideways with the picture in places like the farm and market, because it’s painted in. Fixing it means repainting those pictures.
- **English in the pictures:** a few signs still have English on them, such as “Tickets” at the BTS station.
- **The clickable grammar checklist:** a private page with the same topics was made before the file. It isn’t linked to the file, so its marks are already slightly out of date. Either retire it or update it from the file. The file is the master.
- **One test that stalls on GitHub** (suggested, not agreed): `node areas.js rest` has timed out while loading a page on GitHub’s machines, which turns a good run red. It passes on its own elsewhere. Finding the cause would save the reruns.
- **Slow tests** (suggested, not agreed): many tests pause for fixed lengths of time, which is most of the time in the slowest ones. Replacing those pauses with waiting for the thing itself would speed up every run. It has to be done test by test: shortening them all at once broke 9 of the 79 tried.

## Waiting for a person

These can’t be done by Claude.

- [ ] Someone with almost no Thai tries the new lessons for about 20 minutes
- [ ] A Thai speaker checks the lines marked “Not checked yet”, starting with the ones you’ll meet soonest
- [ ] A Thai speaker tries “Hearing tones” and says whether the voice gets the tones right
- [ ] In “Can it hear your Thai?”, say *gài dee mâag* properly, then with a wrong tone on purpose, and press Check each time. How often does it notice? It has only been tested with made-up microphone results
- [ ] A Thai speaker checks the Check button’s pronunciation tips (`src/71-check-heard.js`)
- [ ] On your iPhone: is it smooth, do the painting brushes feel right, and do the hand actions work (stamp, scissors, clothes rail, trolley)?
- [ ] On your iPhone: does lesson 1 keep playing when the phone is locked?
- [ ] Try the same chat at levels 3, 4 and 5. Does it feel different?
- [ ] A Thai speaker checks the buffalo story, and the English sound-alikes given for its words
- [ ] On your iPhone, in Tales: is the Thai above the words big enough, and do recording, AI feedback and saving the MP3 work?
- [ ] Look over the tags on the 29 stories, especially which folk tales are marked for children
- [ ] In GitHub’s settings, make `main` the default branch. It’s still `claude/busy-euler-zp2zat`, which is 90 commits behind, so visitors see an old version first
- [ ] On the taller cards under “Every day”, have the thin lines gone?

## From other chats

Not checked in detail here.

- **Read-aloud storybooks:** for what’s left, see [item 7](#7-more-stories-on-the-tales-tab), the [plan](stories/read-aloud-plan.md), the [story briefs](stories/story-briefs.md) and the [register of finished stories](stories/story-register.md).

## Keeping this list useful

- When something is finished, delete it from here in the same commit.
- Any idea that isn’t acted on promptly is added here automatically, in any chat. Nobody needs to ask. Being on the list doesn’t mean it’s approved.
- The repository is public, so leave out names, private links and anything personal.
