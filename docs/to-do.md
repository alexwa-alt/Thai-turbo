# To-do list

Things we said we’d do and haven’t, as of 1 January 2027.

This list comes from five chats: the one that built most of the game, the one that built the Tales tab, one about a phone app (the section on voices and packaging), one that checked the game’s grammar against a reference book, and one that added the Check button to “Can it hear your Thai?”. Other chats have their own unfinished work, and the last section says where to find what’s already written down. Each item was checked against the code before it went in.

## How much supervision each item needs

Every item is tagged with how much of a person’s time and judgement it takes.

| Tag | What it means |
|---|---|
| **Low** | Claude can do it alone. You approve it when it’s done |
| **Medium** | A few decisions, a plan to agree or one round of checking |
| **High** | Many rounds of feedback, or a person has to do much of it: judging art, testing on a phone, listening to or speaking Thai |

These ratings are Claude’s estimates, so change any that feel wrong.

## At a glance

| | What | Supervision | Where it stands | What it’s waiting for |
|---|---|---|---|---|
| 9 | [**High priority:** meeting words again](#9-meeting-words-again) | Medium | Partly done | The rest of the [word plan](learning/word-plan.md) |
| 1 | [Visitors who notice your things, and presents](#1-visitors-who-notice-your-things-and-presents) | Medium | Agreed, not started | Nothing |
| 2 | [New-style lessons for the other stories](#2-new-style-lessons-for-the-other-stories) | Medium | Lessons built | A read-through and a beginner trial |
| 3 | [Check the Thai in Grammar Quests 10 to 22](#3-check-the-thai-in-grammar-quests-10-to-22) | Medium | All 13 built | A Thai speaker |
| 4 | [Your own business](#4-your-own-business) | High | Agreed as an idea | A plan, and which business comes first |
| 5 | [A pet at home](#5-a-pet-at-home) | Medium | Pictures painted, lines drafted | Three decisions |
| 6 | [More objects at different distances](#6-more-objects-at-different-distances) | High | List written | You to pick from it |
| 7 | [More stories on the Tales tab](#7-more-stories-on-the-tales-tab) | High | Three of 29 in the game | A story to be chosen |
| 8 | [Holiday events](#8-holiday-events) | High | Agreed, not started | The master list of holidays |

## High priority

### 9. Meeting words again

**Supervision: Medium.** The work is mostly under the hood, but the choices need agreeing.

Think about how often a player meets each word again after the first time. The worry is that words are met once and hardly ever revisited, so they won’t be remembered for long.

- **Already there:** words you meet go into review rounds, timed by a spaced repetition scheduler (it brings each word back after a growing gap).
- **Measured so far:** the [recurrence report](learning/recurrence-report.md) finds that, for a level 1 player, 230 of the 301 everyday words taught are needed in fewer than 3 conversations. [word-plan.md](learning/word-plan.md) says where each should come back, as lessons are rewritten.
- **How to measure it again:** [`tools/recurrence.js`](../tools/recurrence.js) remakes the report. It counts conversations and their written lines, not review rounds or lines the AI makes up.
- **Found:** a pretend level 1 player ([`tools/level1.js`](../tools/level1.js): one conversation and one round of 20 reviews a day) soon has more reviews due than one round holds, and some words are never reviewed.
- **Related:** [item 2](#2-new-style-lessons-for-the-other-stories) includes an unbuilt plan for every word to come back in at least three conversations.

## Agreed, but not started

### Easier to read, tap and hear

Agreed on 2 January 2027, from Apple’s and Google’s accessibility guidance.

- `Medium` **Bigger tap areas for words in the two stories:** words in ordinary lines of text are now 48 pixels tall on a touch screen. Words painted into “Little buffalo” and “Mekhala and Ramasun” are about 23 to 28 pixels on a phone held sideways, because their lines would have to be laid out again. That is an art decision, so it stays here for now (2 January 2027).
- `Low` **Follow the iPhone’s own text size:** start the Text size setting from the phone’s, so nobody has to set it twice. Only suggested.

### 1. Visitors who notice your things, and presents

**Supervision: Medium.** The visits, presents and their Thai need a round of checking.

Someone you’ve met drops in and asks, in Thai, about something you own. Now and then a character gives you a present after a kind act in a story, and you can’t predict which.

- **Decided:** yes to both, and no to naming objects. The game always uses the Thai word.
- **Already there:** the shop, painting, the repainted rooms, and party guests who remember what you did.
- **Still to do:** the visits, the presents, and the Thai for both.
- **From the same plan, also not built:** your own painted version of an object showing up when its word comes round in reviews.

### 2. New-style lessons for the other stories

**Supervision: Medium.** The lessons are built, but they need reading through.

All 80 conversations now have a new-style lesson. The newest have not been read through by a person, and no Thai speaker has checked them. The [plan](learning/new-lessons-plan.md) and [research](learning/new-lessons-research.md) say how and why.

- **Still to do:** a 20-minute trial with someone who has almost no Thai.
- **Part of the plan, not done:** making every word come back in at least three conversations, with an automatic check that lists the ones that don’t.

### 3. Check the Thai in Grammar Quests 10 to 22

**Supervision: Medium.** The quests are built, so what’s left is one round of Thai checking.

All 22 quests in the plan are in the game. No Thai speaker has read the newest 13 yet, and every line in them says “Not checked yet”. Where the [research](learning/grammar-quests-research.md) had a doubt, the quest uses a safer line and leaves the doubtful point out. Answers to these could improve them:

- **The House Rules:** is *wâai-náam mâi dâai* natural for “swimming isn’t allowed”? The guard says *hâam wâai-náam* for now.
- **Three Invitations:** does *mûea-rài* at the front sound impatient? The quest keeps it at the end and doesn’t mention the other way.
- **The Wish List:** when does *yàag dâai* sound better than *ao*? It only says that *ao* is for choosing in a shop or a café.
- **Two Truths and a Lie:** is *yang mâi koei* right for “not yet, but I’d like to”?
- **Who Ate the Pizza?:** does a question without *bâang* really suggest one answer? It only says that people may stop at one.
- **Moving Day:** is *chûay … nòi* politer than *… hâi nòi*, or the same? It calls both fine.
- **The Taste Test:** can prices be *mǔean-gan*, or tastes *tâo-gan*? It uses neither.

### 4. Your own business

**Supervision: High.** A new part of the game, to be planned and tried together.

After the main story, you spend your savings on opening a farm, a café or a gift shop, and serve customers in Thai. You’d be the seller for once.

- **Decided:** it comes after the first main story, and farm purchases stay out of the shop until then.
- **Next step:** a plan of its own, before anything is built.
- **To decide:** which business comes first. The suggestion is the café.
- **Goes with it:** chapter 4 of the main story still says you’ve “just taken over” the farm. The suggestion was to make you a guest who helps out, so that owning it later feels earned. That hasn’t been changed.

### 5. A pet at home

**Supervision: Medium.** Three decisions and a look at the pet in the game.

A cat or a dog lives in your condo, and you talk to it in short, everyday Thai.

- **Already there:** both are painted in four moods (`art/pets.js`), and short lines are drafted in [pet-cat-or-dog.md](features/pet-cat-or-dog.md). Nothing is in the game. The cat that now wanders through some scenes is only scenery.
- **To decide:**
  - Are you happy with the pictures?
  - Should it ever be sad if you stay away? The suggestion is no.
  - One pet each, or can you save up for both?

### 6. More objects at different distances

**Supervision: High.** You choose the objects and judge how each picture looks.

More things near and far in the home page and the four area pictures, so they feel deeper as you move around.

- **Already there:** a list of ideas for each picture at five distances, such as a ferry on the far bank, a pier in the middle and a frangipani branch up close.
- **To decide:** which ones you want.
- **Limit:** not inside individual places. You tried movement in depth there and didn’t like it.

### 7. More stories on the Tales tab

**Supervision: High.** Story, art and movement take many rounds.

The shelf shows 29 stories. “Little buffalo looks for Mum”, “Mekhala and Ramasun” and “Love letters on the ferry” can be opened; the rest say “Coming soon”.

- **Decided:** each new story gets tap-to-translate, faces for its speakers, how each word sounds, a warm-up that doesn’t give the story away, and tags for the filter. The [guide](stories/storybook-in-the-app.md) says how.
- **Not built yet, for stories that need it:** overlapped faces for characters speaking together, a faded face for a thought, and narration and speech on the same row.

### 8. Holiday events

**Supervision: High.** Art and an event for each holiday. The master list alone is Low.

The game marks the holidays people in Thailand celebrate with a special event, and teaches the words that go with each one before it arrives.

- **First step:** a master list of every holiday that’s recognised in Thailand in some way, including ones that aren’t traditionally Thai, such as Christmas and Halloween.
- **Then:** a special event in the game for each one.
- **Teaching:** the event’s vocabulary starts to appear about one or two weeks beforehand.
- **Perhaps:** a story about the history of the holiday to go with it.
- **Related:** the “Festival items” idea under [Suggested, but never decided](#suggested-but-never-decided), which hasn’t been agreed.

### Revisit quizzes for Grammar Quests

A two-minute quiz on each finished quest, made from the quest’s own lines, which restores the petals of its krathong on the Learn path. [The proposal](https://claude.ai/artifact/ALa3QJhtzF5VFGvQmGHHJE) has the structure and three decisions still open.

- `Medium` **Agreed:** krathongs lose petals at widening gaps until a short quiz restores them (2 January 2027).
- `Medium` **Only suggested:** how the quiz is put together, which quests mix, and fresh sentences made by swapping words.

## Grammar to include eventually

**Supervision: Medium** for each topic. You choose which, and the Thai needs checking.

The [grammar checklist](learning/grammar-checklist.md) is a separate list, and its items aren’t copied here. It takes every topic in the contents of *Thai Reference Grammar* and says whether the game teaches it, where, and what’s missing. Anything marked “partly” or “not yet” there is something to include eventually.

- **Where it stands (2 January 2027):** 70 topics covered, 151 partly and 24 not yet. Of the 175 unfinished, 175 have no quest planned.
- **How to use it:** look there when choosing what a new quest, pattern or lesson should teach. The chapters follow the book, so the order isn’t a teaching order.
- **Good places to start (suggested, not decided):** things players already meet but never have explained.
  - *yàa* (“don’t”), first of all, together with *mâi dtông* (“don’t have to”)
  - *dee gwàa* (“I’d rather”, “I’d better”)
  - *koei* as “used to”
  - *yang … yùu* (“still”)

## To review later, as their own steps

Raised on 2 January 2027 from the accessibility guidance. Each needs a thorough review, with a lot of your time, before anything is built.

- `High` **One clear next step on Today:** show one main thing to do, with the rest folded away. With 10 symbols and no words met, the page is about three phone screens long.
- `High` **Section ribbon at the bottom on phones:** Today, Learn, Explore and the rest would sit within reach of a thumb, as Apple places tab bars. Anything at the bottom of the screen has to allow for Apple’s system swipe up to go home, so that the two don’t clash.

To revisit later, noted on 2 January 2027 while building the ferry story:

- `High` **Sound throughout the stories:** river, paper, wrappers, lamps and the like, with a way to mute. Agreed to look at it again; nothing about it is decided yet. It needs listening on a phone.

## Suggested, but never decided

You haven’t said yes or no to these.

| Idea | What it would do | Size | Supervision |
|---|---|---|---|
| More wonder in the Mekhala and Ramasun tale | Small finds on tapping, birds and fish between scenes, and a child who covers their ears. The fuller list is in a private page from the chat that built the tale | Medium to large | High |
| More wonder and livelier dialogue boxes in the ferry story | Boxes made of the story’s own paper things, and small effects page by page. The recommended ideas are built into the trial book. The rest of the numbered list, in a private page from the chat that built the tale, is only suggested | Medium to large | High |
| A grammar guide for each story level | Says which sentence patterns a reader at each level can manage. Today the levels only set words and line length, so each story’s grammar is a judgement call | Medium | Medium |
| “Make this easier” | Paste in a Thai message and get a simpler version. It needs a warning about private messages | Large | Medium |
| Your own situation, part two | Adds surprises, a “Take it with you” list of your best lines, and a “How did it go?” question afterwards | Medium | Medium |
| Your things in the big picture of the building | What you’ve bought shows in the cutaway view, in your colours | Medium | Medium |
| Festival items | A few things sold only around Songkran or Loy Krathong, back every year | Medium | Medium |
| Rearrange a room | Move your things around, using in, on, under and next to | Large | High |
| Show a friend your room | Friends can see your painted home | Medium | Medium |
| Paint by learning | A scene fills with colour as you learn. You asked for care here, so nobody starts with an ugly game | Large | High |
| Story feedback that listens to your voice | Would judge accent and tones, which today’s feedback can’t, because it only reads a transcript. Needs an AI service that accepts sound. Text feedback was chosen for now | Large | High |
| Protect the main copy of the code | Sets GitHub to refuse overwriting or deleting `main`. A settings change that only you can make | Tiny | Medium |

Decided against: showing “Not checked yet” beside each of the game’s own lines for beginners (2 January 2027). It isn’t worth the clutter.

## For version 2, and the phone app

- `Medium` **A paid Claude key:** friends could have conversations without their own Claude account. It needs a small server in between, so the key stays private, and access codes for friends.
- `Medium` **Progress that follows friends between devices,** using the same server.
- `Medium` **The iPhone test app:** the game has an app version, but nothing has been packaged for a phone with Expo (the tool that turns a web game into a phone app).
- `Medium` **Sign-in with Google or Apple,** with progress kept in Supabase (an online database service).
- `Medium` **Extras only an app can do:** tilt to look around, a small vibration on a tap, and sharper stored paintings.

## Voices and packaging the app

Suggested in a chat about the phone app, and not agreed unless it says so.

- `High` **Thai voice listening test:** one page to open on an iPhone and an Android phone, covering tones (ใหม่, ไม้, ไม่, ไหม), vowel length, numbers and tricky word breaks, for a Thai speaker to mark. Neither phone’s built-in voice has been listened to.
- `High` **Checked audio for fixed lines:** make the lessons’ and phrases’ audio once with a good cloud voice, have a Thai speaker check it, and ship the files. Check that the provider’s licence allows it.
- `Medium` **The app’s own server (agreed):** needed for the AI in the packaged app. The placeholder is in `src/01a-services.js`. It keeps the key private, limits use per person and receives reported replies.
- `High` **Speech input in the app:** it’s left out of the app version. Try speech recognition on real phones before adding it.
- `Medium` **Android, when packaging:** handle the Back button, and supply a voice from outside the web page (the app’s built-in browser may have none).

## Small loose ends

- `Low` **Keep the game’s file count down** (suggested, not agreed): the game is 443 files, and a test on 2 January 2027 found that an artifact holds at most 512. Pack each new story’s pictures into a few files, and the small place pictures (`game/art/t-*`) into a few sheets or data files.
- `Medium` **Make the game’s pictures smaller** (suggested, not agreed): pack pictures as large ordinary image files rather than as text, which is a third bigger (an artifact refused a binary pack in a test), and make the larger pictures again from their originals at a slightly lower WebP quality (80 saved about a fifth on a test). Compare by eye on a phone first.
- `High` **Real voices:** the game can record and use them, but there are no recordings yet. It needs three to five Thai speakers, about 30 lines each. Recordings stay out of this public repository.
- `High` **The trial lesson’s computer voice:** its tones are often wrong. The [feature handover](handovers/handover-features.md) compares replacements.
- `Medium` **Faces that react:** 23 people have them. Everyone else keeps one expression.
- `Medium` **The sun in outdoor places:** on a phone it slides sideways with the picture in places like the farm and market, because it’s painted in. Fixing it means repainting those pictures.
- `Medium` **English in the lesson pictures** (suggested, not agreed): the signs painted into the places are now in romanised Thai, but many close-up pictures in the lessons still have English on signs, forms, labels and menus, mostly in the café story (“CLOSED”, “SUGAR”, “FORM 7”). Some of those words help the player follow the picture, so decide which to change.
- `Low` **Slow tests** (partly done): the play-through tests no longer sit through the pause after each turn, which was most of their time. Others still pause for fixed lengths of time (`friends.js`, `welcome.js` and `bgkinds.js` have many). Replacing those with waiting for the thing itself has to be done test by test: shortening them all at once broke 9 of the 79 tried.

## Waiting for a person

These can’t be done by Claude.

- [ ] `High` Someone with almost no Thai tries the new lessons for about 20 minutes
- [ ] `High` A Thai speaker checks the lines marked “Not checked yet”, starting with the ones you’ll meet soonest
- [ ] `Medium` A Thai speaker tries “Hearing tones” and says whether the voice gets the tones right
- [ ] `Medium` In “Can it hear your Thai?”, say *gài dee mâag* properly, then with a wrong tone on purpose, and press Check each time. How often does it notice? It has only been tested with made-up microphone results
- [ ] `Medium` A Thai speaker checks the Check button’s pronunciation tips (`src/71-check-heard.js`)
- [ ] `Medium` On your iPhone: is it smooth, do the painting brushes feel right, and do the hand actions work (stamp, scissors, clothes rail, trolley)?
- [ ] `Low` On your iPhone: does lesson 1 keep playing when the phone is locked?
- [ ] `Medium` Try the same chat at levels 3, 4 and 5. Does it feel different?
- [ ] `Medium` A Thai speaker checks the buffalo story, and the English sound-alikes given for its words
- [ ] `Medium` On your iPhone, in Tales: is the Thai above the words big enough, and do recording, AI feedback and saving the MP3 work?
- [ ] `Medium` Look over the tags on the 29 stories, especially which folk tales are marked for children
- [ ] `Low` On the taller cards under “Every day”, have the thin lines gone?

## Getting the structure ready for a phone app

Suggested on 2 January 2027 after a look over the project. Not yet agreed.

- `Medium` **Keep progress safe in the phone app:** it is saved only in the web view’s own storage, which a phone can clear, and the app version has no online saving. Move it to the phone’s storage, with a backup.
- `Low` **Make room for more stories in the artifact:** 424 of 512 files are used. A story on sheets takes about 16, so about five more fit. The 84 `game/art/t-*` pictures could go on sheets, and a story could be cut to fewer files.
- `Medium` **Separate source from built files:** `game/` mixes hand-written code, pictures and files made by `build.sh`, and story source art sits in `trials/`. Give sources their own folders and stop committing what can be rebuilt.
- `Medium` **Try the game inside a phone’s web view early:** it fetches some of its own files while running, which may fail when they are opened straight from the app bundle.
- `Low` **Ship the MP3 maker with the game:** it is fetched from a public code host when first used, so it needs a connection.
- `Low` **Protect `main` on GitHub:** require the tests to pass before a merge.

## From other chats

Not checked in detail here.

- `High` **Read-aloud storybooks:** for what’s left, see [item 7](#7-more-stories-on-the-tales-tab), the [plan](stories/read-aloud-plan.md), the [story briefs](stories/story-briefs.md) and the [register of finished stories](stories/story-register.md).

## Keeping this list useful

- When something is finished, delete it from here in the same commit.
- Any idea that isn’t acted on promptly is added here automatically, in any chat. Nobody needs to ask. Being on the list doesn’t mean it’s approved.
- Give every new item a supervision tag (Low, Medium or High, as explained at the top).
- The repository is public, so leave out names, private links and anything personal.
