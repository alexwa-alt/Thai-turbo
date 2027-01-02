# The new-storybook skill, in one document

A skill is a set of saved instructions that Claude follows for one kind of job. This one: Make a new illustrated, animated Thai read-aloud storybook for Yak Rian, from story brief to a finished artifact, including its page transitions and animations. Use when the owner asks for a new story or storybook, the next story, a transition or animation effect, or changes to how stories are made.

**This is a copy for reading.** The working version is the folder [`.claude/skills/new-storybook/`](../../.claude/skills/new-storybook/). Change that, not this page, then remake the page with `python3 tools/export-skill.py`.

## Contents

- [Make a new storybook](#make-a-new-storybook) (`SKILL.md`)
- [Lessons from building tales](#lessons-from-building-tales) (`lessons.md`)
- [Making the pictures](#making-the-pictures) (`pictures.md`)
- [Movement and transitions](#movement-and-transitions) (`motion.md`)
- [Motion catalogue](#motion-catalogue) (`motion-catalogue.md`)
- [Making a transition wondrous](#making-a-transition-wondrous) (`wonder.md`)
- [The style script](#the-style-script) (`style.py`)

---

## Make a new storybook

For paper theatre, read [docs/stories/paper-theatre-guide.md](paper-theatre-guide.md) as well, and for watercolour or ink wash [watercolour-ink-guide.md](watercolour-ink-guide.md). Every tale: start with "How to make an effective tale" in [lessons.md](#lessons-from-building-tales).

The standard to match is story 1A2, "Little buffalo looks for Mum" (`trials/storybook/play.html`), which the owner called perfect. Match its **quality**, not its look: every story should feel like its own book.

### Read first

1. `docs/stories/story-briefs.md`: the story and the writing rules. Its META section binds.
2. `docs/stories/story-register.md`: the styles, transitions and devices already used.
3. `story-assets/README.md`: the shared picture library and its rules.
4. [lessons.md](#lessons-from-building-tales): what has worked and what has failed with this owner and these tools.
5. [pictures.md](#making-the-pictures) before making any picture; [motion.md](#movement-and-transitions) and [wonder.md](#making-a-transition-wondrous) before writing any animation.
6. `docs/stories/storybook-in-the-app.md` when the story is going into the game: who is speaking, the warm-up and where each part lives.
7. The art document, fresh each time because the owner keeps improving it: https://claude.ai/artifact/Hw1ENWq9jAJUhJ3TCd7599 (ask for the link if it will not open).

### Talking to the owner

The owner is new to web development: explain each technical term the first time. Report what was not tested (real phone, sound, Thai) in plain words.

### Always declare reuse

The owner judges whether a reused picture suits the story, so never slip one in. Whenever any picture is not newly generated for this story (from the library or another story's folder):

- **Before using it:** show it on a contact sheet beside this story's approved anchor, and list each one with its id, the story it came from, the pages it would appear on, and any change (flip, resize, recolour). Ask for a yes or no on each; a no means generate a new one.
- **In every delivery** (first page and whole book): repeat the list of reused pictures, or say that everything is new.

A swap or a new reuse made later, to fix something, needs declaring too.

### Stages

Asked only for a transition or animation demo? These stages do not apply: see the top of [wonder.md](#making-a-transition-wondrous), and `docs/guides/making-demos.md` for where every file is.

Each stage ends with the owner's yes before the next starts. Small, visible steps are what worked.

1. **Ask.** Which story (or propose one from the register), and anything the brief leaves open: page count, sound, anything special. Ask which phone and app it will be read in.
2. **Design.** Propose, in a short table: the look as feature codes (`W -W6 TK2`), a palette, the signature transition, how pages and characters arrive, and one device that belongs to this story's plot. Run `python3 story-assets/assets.py find <family>` and say which library pictures could be reused. Include a short storyboard of the opening and ending. Check each against the register: the look differs from every story sharing its family (W, M, P, N, T) in at least the sub-style, palette and composition; the signature transition and arrival are new. Say what you are borrowing and from where, and open the reference pictures before claiming a likeness.
3. **Words.** First agree the [before ordering list](watercolour-ink-guide.md#before-ordering) (people, places, objects, clues, moving things, time of day on each page); it applies to every look. Page by page: romanised Thai (SPELLING in `game/words.js`), Thai script, English, who says it (one speaker a line; the narrator is blank), and what the picture shows. Write to [the level](#language-for-the-level) from the first draft, never simplify afterwards, and send the warm-up words and the level check with the lines. Check each speaker’s gender and particles. Flag every line as unchecked until a Thai speaker has read it.
4. **Anchors.** Generate only the main characters (each needs a clear face, for the portrait beside its lines) and then, with them attached, one full scene, with the models in [pictures.md](#which-model). Offer two options if the style is unproven. Once approved, do not restyle it.
5. **Cost.** Order through the Batch API ([pictures.md](#order-through-the-batch-api-the-default)) and quote batch prices. List every picture. **Search the library first** (`assets.py find <family> <word> --sheet …`), compare candidates side by side with the approved anchor, and never cross families. Mark reused and new, and give a price for the new ones before generating. **Ask before spending:** every paid request needs the owner’s yes first, retries included ([pictures.md](#when-a-picture-underwhelms)). Quote about a quarter extra for retries so one yes can cover them.
6. **One page.** Build page 1 with its arrival, idle movement and signature transition, to the standard in wonder.md. Publish it. Tune until the owner is happy: this is the standard for the rest.
7. **The book.** Generate the rest, check each on a contact sheet, build all pages and transitions.
8. **Check.** Screenshot every page, line and the middle of every transition, at 844×390 **and** at the reader’s own screen shape (inside the Claude iPhone app, 734×315), and with an upright phone, and the last page with the card that ends the story (see The ending). Look at them all.
9. **Deliver.** A private artifact, the cost, what to judge, what is untested.
10. **Record.** Add new reusable pictures to the library (`assets.py add`), note reuses (`assets.py used`), run `assets.py check`. Update `docs/stories/story-register.md`, add to lessons.md whatever surprised you, run `python3 tools/export-skill.py` (it remakes the readable copy of this skill in `docs/`), commit and push.

If stories ever change what the game itself teaches, update `docs/learning/grammar-checklist.md` (see CLAUDE.md).

### A standalone tale first

The owner iterates a tale as its own one-file artifact, not inside the game, because it is much faster to rebuild (`trials/storybook/4C1/` is the latest example). It goes into the game once they are happy. Say “created” or “updated the artifact”, never “published”, and leave the live game alone.

### Putting a story into the game

Only when the owner asks. Read [storybook-in-the-app.md](storybook-in-the-app.md) first, and work through its [import checklist](storybook-in-the-app.md#importing-a-standalone-tale-the-checklist), adding to it whatever surprises you. **Cut-outs go in on sheets, never one file each** (`tools/story-sheets.py`, [how](storybook-in-the-app.md#pictures-go-in-on-sheets)): an artifact holds 512 files at most. Keep the source pictures one to a file in the story’s own folder, and have the player load and draw them with `tlPictures` and `tlDraw`.

### Language for the level

The owner’s rule for every new story (2 January 2027): dialogue **and** narration fit the intended reader from the first draft.

1. **Fix the level first** (1 to 5, the speaking levels in `src/05b-levels.js`; the brief gives each story one), before writing a line.
2. **Keep new words few.** Pick 5 to 10 words the reader at that level is likely not to know. These are the warm-up. Every other word should be an everyday one that the level can be expected to know. A rare or specialist word that doesn’t fit the warm-up is replaced, or the plot is told without it. Check doubtful words against the lists in `docs/learning/word-frequency.md`.
3. **Teach them before the story opens**, in the warm-up ([how it works](storybook-in-the-app.md#the-warm-up)), in a standalone trial too. It must not give the story away.
4. **Keep lines short.** At most 5, 6, 7, 9 and 14 words a line for levels 1 to 5 (`GETS.words` in `src/05b-levels.js`). Split a longer thought into two lines.
5. **Keep sentences and grammar simple for the level.** One idea a line, patterns used again and again, narration as plain as speech. No document yet says which grammar each level can manage, so name any clause inside a clause, unfamiliar connector or literary phrasing for the owner to judge.
6. **Report the check** with the draft: the warm-up words, the longest line against the limit, and anything left above the level, with why.

### The ending

Every story ends the same way in the app: a card comes up on the last page with **The End in Thai** (จบแล้ว, `Jòb láew`), the English, and a **Back to Tales** button that closes the book onto the Tales tab. The player does this by itself, so a new story gets it without any code. It comes up a couple of seconds after the last line has appeared, or at once if the reader taps or swipes to go on.

When planning and building a story:

- **Write no “The End” page and no ending line.** The last page is the story’s last moment. Don’t paint the words into a picture.
- **Leave the right-hand side of the last page calm.** The card sits there, near the top. Keep faces, words and the thing the reader should look at out of it, and keep the last page’s words on the left.
- **Let the last page settle.** Its words and action should arrive in the first few seconds, so the card doesn’t come up over something still happening.
- **Same words in every story**, unless the owner asks for others. A book can set its own with `end:{th,rom,en}` in `data/tales.js`.
- **Check it** by screenshot at 844×390, on a laptop and on an upright phone, a few seconds after the last page settles. Do this for a trial page too: outside the app there is no player to add the card, so show it in the trial the same way.

### Code to start from (`trials/storybook/`)

| File | Does |
|---|---|
| `gem.py` | one Gemini picture; logs model, tokens and result to `api-usage.csv`. Prefix output names with the story id (`2A2-elephant`) |
| `gen.py`, `cheap.py`, `prompts/` | the 1A2 requests, as worked examples |
| `cut.py`, `cut_page1.py` | cut the magenta away, make outlines and painting order |
| `play.js`, `play.html`, `story.js` | the player |
| `transitions/fx.js` | light, paint, water, particle and camera tools for transitions |
| `transitions/index.html` | six worked transitions the owner called stunningly beautiful |
| `transitions/shots.js` | contact sheets at chosen moments, errors and draw time |

`play.js` is written around 1A2. **Before the second story**, split it into a shared player (painting, drawing, words, taps, rotation) and a per-story file (pages, positions, transitions), and check 1A2 still looks the same. Put each new story in its own folder.

### Not yet tested

The cheap models on styles other than watercolour, and walking frames made by editing. Say so when a story depends on one of them.

---

## Lessons from building tales

### How to make an effective tale (start here)

From 1A2 and 2B2.

**Do**

1. Ask all open questions before any work, numbered, with a suggestion for each, so one reply settles them.
2. Approve in small steps on one link: anchors, one moving character, one page, then the book.
3. Before building, agree the **screen** (which phone and app), the **level**, and a short storyboard of the **opening and ending**. Write every line, narration included, to [that level](#language-for-the-level) from the first draft, with 5 to 10 warm-up words for what the reader won’t know.
4. Make the story clear without pictures moving: introduce each character, say what happens and whether it worked, and say why it ends that way.
5. Give each story one or two moments of wonder that come from its plot and its material. Use sound and effects where the story asks, not everywhere.
6. Use code for movement and light, and generated pictures for art. Keep the source pictures in the repository.
7. Look at every page yourself at the reader’s screen shape, close up, before saying it is done. Then say what was not tested.

**What went wrong on 2B2, and what to do instead**

| What happened | Do instead |
|---|---|
| Built for a browser-shaped screen. In the Claude iPhone app the page is far wider and sits under the app’s bar; centring took several rounds | Ask for a screenshot from the reader’s phone with page one, and test that shape ([paper theatre guide](paper-theatre-guide.md#scenes-and-screens)) |
| Said a screen fix was done from a simulated screen, and it did not look done | Say what was simulated. Measure the reader’s screenshot against the page |
| The dialogue was written first and simplified at the end (18 of 33 lines changed) | Write to the level from the start: a small set of words used again and again, one pattern at a time |
| A male giant spoke as ฉัน | Check each speaker’s gender and particles before writing |
| Heads sat on top of bodies and the axe floated in the fingers; the owner saw it first | Check joints and grips on enlarged screenshots |
| Opening and ending were rebuilt several times (flat pop-up, wall of scenes, pan, confetti) | Storyboard them and get a yes; prefer one calm idea that belongs to the story |
| The pop-up crashed a phone | Budget picture memory before adding layers or 3D |
| Thunder on nearly every page; rain drowned everything | Sound is sparing and quiet by default, and unheard until someone listens |
| Movement that a desktop browser drew well failed on iPhone | Draw clipped or folding things on a canvas; ask the owner to try animations early |

### From 4C1 (watercolour and ink, ordered by batch)

The pictures, prompt by prompt: [watercolour-ink-guide.md](watercolour-ink-guide.md).

#### Went well

- The owner called the story and art great on the first full build. Anchors, then pages 1 to 3 as a demo, then the rest.
- Iterating the tale as a standalone artifact, one piece of feedback at a time.
- Building with stand-ins drawn in code while a batch job ran (`placeholders()` in `4C1/build.py`).
- A small separate demo artifact of numbered effects (W1, W3…) to choose from before any went in the book; a document of ideas with codes, struck through as they were used.
- Giving an honest view of the owner’s ideas (what improves, what costs) before building. They asked for it and used it.
- A mystery told with one object (a red sweet, the only colour in the past).

#### Went poorly

- **Money spent before asking.** Ask before every paid request, retries included.
- Plot holes found late: how she identifies the old man, why he never asked about the tin, why nothing happens at the old pier, a line that made a side character sound like one of the lovers. Before ordering art, read the story as a stranger and ask of each page “how does she know that?” and “why would they say that?”.
- Rare words in a level 4 story, replaced after it was written.
- The narrator’s lines did not show she was the one speaking until her face was put on them.
- A clumsy line stating the twist (“I’ve only just learned it’s two men”). The pictures had already shown it.
- Word boxes that overlapped each other and hid some.
- Effects that looked like faults: a freeze, a flood to white before a picture, sweets fading where everything else washed, a letter that grew sideways.
- A last page that appeared before the one before had gone, on a slow transition.
- Wide lines of cut-out art that looked too thin or too photographic beside the paintings.

#### Tips

- One change, one screenshot of the moment itself (set the time with `window.seek`), then send. Check the script parses first (`node --check`): one duplicated name blanks the page.
- Audit gender words (ผม, ครับ, ค่ะ, คะ, ฉัน) across the whole story before calling it done.
- When the owner asks “can you check X”, look first and say what you see before changing it.
- Brush lettering that writes itself needs pen paths traced over the finished art (`cut_title.py`). A wipe across the word did not look like writing.

#### Earlier notes

- Attach a picture of every recurring **place** as well as every person. Two ferry scenes ordered without one came back as a different boat.
- An ink "memory" version of a finished watercolour, made by editing it, lines up with the original, so one can bloom over the other.
- "Flat magenta" is often darker than `#FF00FF`: measure the background before cutting (`4C1/build.py`).
- A 16:9 picture shown 21:9 loses about a quarter of its height. Order 21:9 when the page is wide.
- Keep the bottom left calm in the prompt, or the words cover the thing that matters.

### From 1A2

### Worked

- Asking before starting, then one exemplar story rather than a general system.
- Offering art styles to choose between before writing the whole story.
- The owner trying a detailed prompt in the Gemini app first: it showed the quality gap at once.
- Splitting every scene into separate pictures, cut out in code.
- One page first, tuned with the owner, then the rest. "Feel free to take creative licence" after that produced transitions the owner called perfect.
- Character references cropped tight: all 15 later pictures were right first time (the first batch needed 6 redos).
- Contact sheets and screenshots at every step: they caught the frown on a happy page, the straight edges, the tiles.
- Logging every request with its model and cost.

### Transitions, two passes

- The first pass of six ideas moved correctly but was judged flat and crude. The second added light, depth, texture, particles, a camera, the subject's reaction and a wonder moment felt by the viewer: "stunningly beautiful". Go straight to that standard ([wonder.md](#making-a-transition-wondrous)).
- The owner's one example ("eyes adjusting to the light") was a model for all six, not a fix for one.
- A fresh agent, given only these files, built a good lightning transition (2B2). It was slowed by figures, a clash between flat mural style and painted lighting, and hidden slow moments; wonder.md now covers these.
- Code drawing lost to Gemini for still illustration, but with light and atmosphere it carries transitions well.

### Did not work

- **Code-drawn art**: charming but simple. Generated art was "clearly better". Use code for movement, Gemini for pictures.
- **Redrawing a look the owner liked.** A repaint of the watercolour was rejected in favour of the earlier version. Change only what was asked.
- **Claiming influence from a document's text alone.** The first mock-ups had not looked at its pictures, and the owner asked which artists they referenced.
- A first set of flat pictures could not be animated. Plan the layers before prompting.
- The first paint-in (a plain brush wipe).
- Ways of holding the key: a network secret accepted the key but could not return pictures; the free tier allows no pictures; prepaid credit ran out mid-trial. Test the key with one request before planning a session round it.
- Words like "hear it again" with no sound installed led the owner to ask where the sounds were.
- Work kept only in the temporary folder. Scripts and prompts now go in the repository. Keep source sheets too, as WebP in `story-assets/<set>/_sheets/`, because the cutting scripts need them.

### Paper theatre puppets (2B2)

- One parts sheet (pieces on flat magenta, no pins drawn) cuts cleanly; draw the pins in code. Say that every bare skin piece is the same colour, or a torso can come out a different colour.
- Put the head behind the body and cut off the body's bare neck stub, so the neck tucks into the collar. The owner saw heads laid on top straight away.
- Heads drawn for a parts sheet come out large: scale them to about 0.9.
- A bent arm swung from the shoulder looks unnatural; give it an elbow. Check which way the body faces, not only the face.
- A flat card shape (a cloud) reads as backing card until a second, different layer is glued on it.
- Title card: silhouettes only during lightning; no plain black anywhere, or it looks unloaded. Clear the whole canvas each frame, or pieces leave copies outside the picture on tall screens.

- After a first read-through the owner could not tell what happened. Write narrator lines that introduce each character before saying what they do, say whether a throw hits, and say why the ending matters. A book with only dialogue and actions is not enough.
- Anything thrown should travel back to the hand that threw it, from the hand on the side facing the target.
- Finish with an end card that links back to Tales.
- Show who is speaking with a small round portrait, as in 1A2, not a name.
- Put the portrait inside the text box and let the box fit its words. With two characters, give each speaker the top corner on their own side.
- Weather that explains a line (distant thunder) is several small layered clouds with fine, fast, scattered rain, and it shrinks away as the reader walks on. Never cut it off at a scene change.
- Use the app's own fonts from `game/fonts/`, put inside the one-file book (`trials/storybook/2B2/build.py`): Mali for romanised Thai, English and buttons, Charm for titles, Noto Sans Thai Looped for story lines.
- Dialogue boxes are objects, one per speaker, with their own way in and out (`trials/storybook/2B2/boxes.js`): the text stays real text and copies of the box do the moving. Give a fan or other odd shape its own layout.
- A 2 by 3 sheet of blank paper objects on magenta made all the box art in one first-try request. Rice ages and frogs came first try on a 4 by 2 sheet.
- A lightning moment in the medium's own materials (gold leaf on black lacquer) is drawn by rendering the scene without its sky to a spare canvas and tinting it.
- Size each dialogue box from its words and the clear middle of its art (`SAFE` in `boxes.js`), and keep ornaments off that middle. Check all the boxes on one contact sheet.
- A lightning moment wants one bright rise: gold outlines from a difference of the picture with a shifted copy, a bloom, rays, then moving bands of shine. Keep the resting gold darker than you think.
- Give the ending an event, then the end card. The wall of scenes first tried was replaced by the pop-up curtain call below.
- Any gesture the reader would not guess, such as a swipe, needs a small hint on screen until they first use it.
- Preload every font weight the text boxes use before measuring them.
- Text boxes must keep off every face: work out where the faces will be once the pose lands, and check every line at several window shapes.
- A card that bends or folds while it arrives should be painted to a bitmap with its words first, or some browsers show it blank until it stops.
- Curtain calls: measure feet from the painted pixels, stand the cast on the floor boards, and put the main characters in front.
- A character who breaks the picture (a tear, a slash) should be seen doing it.
- A layer that scrolls must be tiled from where the camera is, not from zero, or it runs out after other motion has slid it.
- A pop-up should be built from the story's own paper pieces standing up one by one. A single picture of a stage rising out of a book reads as a flat image, and the owner rejected it.
- A character breaking in through the page must be hidden until the cut exists, then visibly climb out.
- Scenery left behind in a chase must move faster than the characters and leave the picture, with new pieces arriving.
- Let chases play themselves; the owner preferred that to a swipe control.
- Darkening the story gradually makes a later light effect and a lamp at bedtime make sense.
- Leave out scenery that does no narrative work, such as a moon that appears for one scene only.
- A held object lies across the fist at a right angle to the forearm, drawn behind the hand, with its butt showing below.
- Check each character's gender before writing their lines (a male speaker says ผม phǒm), and check romanisation against SPELLING in `game/words.js`.

### Cost of 1A2

29 pictures, about US$3.90, plus a few early requests that may have been billed. 22 are in the book. See `trials/storybook/api-usage.md`.

### Not yet verified

The Thai (native speaker); sound (the owner has heard 2B2 on a phone and asked for less; the changes are unheard); reading aloud and recording (the original aim of the feature, not built).

### Pop-up openings (2B2)

A flat picture dropped onto a book drawn in perspective was rejected. What was approved (`trials/storybook/2B2/popup.js`):

- Real 3D (CSS): the book is a tilted floor and the scene is cut into torn-edged pieces at different depths.
- The spine must match the way the cover opens. A cover that swings away from the reader needs a crease that runs across.
- Every piece stays inside the pages, stands on its own foot with a glued strip, and rises only after the cover is flat.
- Keep the book visible, and paper under every base, until the real page covers it. Fading to black or lifting pieces off breaks the illusion.
- The push-in is slow, with no side-to-side wobble.
- The ending was changed from a wall of all the scenes (it fought the folding) to a fade to black and the lights coming up on the open book (a pan across showed the flat cut edge of the pop-up scenery), one lead's blaze of light that reveals the cast, bows, and the book folding shut. In software browsers it draws only a few frames a second, so check it by setting the time, not by waiting.
- The first pop-up crashed a phone. Draw pieces no bigger than the screen can show and trim them to their art, size the 3D stage in screen pixels rather than scaling a large one down, free the pieces while the book is read, and avoid masks and per-frame filters over 3D.
- The owner wants thunder only where the story calls for it. Do not put a sound on every page turn or flash.
- The Claude iPhone app keeps its own bar above an artifact when the phone rotates, which pushes a landscape story off-centre. With rotation lock on, a page that turns itself a quarter in portrait fills the screen better: turn `body` with CSS and measure with the helpers at the top of `trials/storybook/2B2/boxes.js`.

---

## Making the pictures

### Style text

Download the art document's `index.html` (read_file with `paths`), then:

    python3 .claude/skills/new-storybook/style.py <that index.html> "W -W6 TK2"

It prints the STYLE and DO NOT INCLUDE blocks from the owner's feature codes. A leading `-` removes a feature. `TK-a` borrows one reference picture's treatment. Never send an artist, film or character name to Gemini.

### Order through the Batch API (the default)

**Send every Gemini art request through Google's Batch API**, including poses, edits, blinks and retries. It costs about half as much as an on-demand request (US$0.0168 for a 1K picture from `gemini-nano-banana-2.1`, US$0.0252 for a 2K one from `gemini-nano-banana-3`, Google's price page, 2 January 2027). The owner's standing rule, 2 January 2027. Use an on-demand request (`gem.py`) only if the owner asks for one.

    python3 trials/storybook/batch.py submit REQUESTS.json JOBS.json         # one job per model
    python3 trials/storybook/batch.py collect REQUESTS.json JOBS.json OUTDIR # run again until none are pending

`REQUESTS.json` is a list of `{key, model, aspect, size, prompt, refs?}`, where `refs` are reference picture paths from the top of the repository. `trials/storybook/4C1/pages2.py` is a worked example.

- Google's target is within 24 hours and a job expires at 48. The 4C1 jobs came back in about half an hour or less.
- Order in rounds: anchors first, then everything that can be made from them in one job, then the edits that need a finished picture. Build the pages while a job runs.
- An edit that changes one thing (closed eyes, a lifted board) came back lined up with its original, so the two can be faded into each other.
- The script adds each result to `api-usage.csv`. It does not use `SIZE` or `GEMINI_IMAGE_MODEL`: the model and size are in each request.

### The key

- Batch needs a key with billing. On 2 January 2027 only `GEMINI_API_KEY3` was accepted; `batch.py` tries them in order by itself.
- The keys are the environment variables `GEMINI_API_KEY1`, `GEMINI_API_KEY2` and `GEMINI_API_KEY3`. Try them in that order. Never print or commit a value.
- `gem.py` takes the variable's **name**: `GEMINI_KEY_VAR=GEMINI_API_KEY1`.
- A changed variable loads only after the session has been left idle for about 10 minutes. A network secret does not work for pictures.
- Errors: 402 means prepaid credit has run out; 429 means the key is over its limit or has no picture allowance. Move to the next key.

### Which model

Use the cheap recipe. The prices in this table are on-demand ones, so a batch order costs about half. It was tested on watercolour only ([tales-art-costs.md](tales-art-costs.md)). Set the model and size every time, because `gem.py` on its own uses the expensive model.

| Piece | `GEMINI_IMAGE_MODEL` and `SIZE` | About, each |
|---|---|---|
| Sun, moon, ripples, fireflies, splashes, shadows, time-of-day tint, movement | none: draw in code | free |
| Plants, jars, mud and other props | `gemini-nano-banana-3`, 2K, as a prop sheet | US$0.065 a sheet |
| Backgrounds | `gemini-nano-banana-3`, 2K | US$0.07 |
| Characters and their poses | `gemini-nano-banana-2.1`, 1K | US$0.043 |
| Last resort (below) | `gemini-3-pro-image` | US$0.14 |

Do not use `gemini-3.1-flash-lite-image`: it saves about 1 cent a picture and did noticeably worse. Check prices are current before quoting them.

A **prop sheet** is one picture holding eight separate items, two rows of four, on flat magenta, widely spaced and not touching. `trials/storybook/cost-tests/run.py` has the prompt (`SHEET`), and `compose.py` beside it cuts the sheet up (`sheet`) and shaves any pink rim (`trim`).

### When a picture underwhelms

**Ask the owner before spending money**, retries included (2 January 2027; this replaces the standing permission to retry of 1 January). Say which piece, what was wrong, what the new prompt changes and what it costs. One yes may cover a stated number of attempts.

1. **Redo only the piece that falls short**, never the whole set. From a prop sheet, remake just that item on its own.
2. **Refine the prompt on every attempt.** Say what was wrong with the last picture and change the wording or the reference to fix it (see the prompt rules below). Never resend the same prompt unchanged.
3. Stay on the cheap model for up to **three attempts** in all, within what the owner has agreed.
4. **Last resort:** if the cheap model still consistently underwhelms on that piece, make it with `gemini-3-pro-image`, starting from the best refined prompt. Keep refining if that needs another go.

Tell the owner in the delivery which pieces were retried, how many times, and which needed the expensive model. Put what fixed a prompt in [lessons.md](#lessons-from-building-tales).

### Look in the library before generating

`story-assets/` holds reusable pictures tagged by style (see its README). Reuse costs nothing. Never take one from another family, and check even a same-family picture against the story's anchor. When a set is reused, use its `_reference.jpg` as the style reference for new props, so they match it. A new look gets a new set folder and catalogue entry.

### Jointed puppets (paper theatre)

One character per parts sheet: each limb, head and body separate on flat magenta, on a grid, no pins drawn, all bare skin the same colour. Test one puppet moving before ordering the rest. Details are in the [paper theatre guide](paper-theatre-guide.md#pictures). The cheap models did this well: 2B2 needed 19 pictures, about US$1.30, with one sheet redone.

### Keep what you pay for

Save every source picture as WebP in `story-assets/<set>/_sheets/` and add the cut pieces to the catalogue. `T-papercard` is the example.

### One picture per moving thing

Gemini returns flat pictures, never layers.

- **Backgrounds** (16:9, 2K): landscape only, on cream paper with a ragged margin. Make other times of day and settings by editing the first one, so hills and horizon stay put.
- **Characters**, and any prop made on its own (1:1, 1K is enough): one subject, "completely uncropped", on "perfectly flat solid magenta #FF00FF, edge to edge; no ground, shadow or scenery". Pick another key colour if the subject is pink or purple.
- **Poses**: each is a new picture from the same anchor. A blink or second walking step is an EDIT of one picture: "change ONLY …, everything else identical".
- Draw sun, moon, ripples, fireflies, splashes and rings in code.

### Prompt rules that made the difference

- Attach a **crop of the character alone** as reference, and say: "a completely NEW picture; the attached image is only a style and character reference". Attaching a whole scene leaves bits of it behind.
- State identity colours and age in words, and what they must not be ("slate grey-violet, NOT beige; a very young calf").
- Attach no reference at all for a shapeless simple thing (the mud pool only worked this way). A prop that must look painted like the pages needs a finished page attached: 4C1’s sweet and basket, ordered without one, came back glossy.
- Attach the approved picture of every recurring person, place and object on the page, and say its shape.
- Say who looks at whom, for every person in the scene.
- Give every scene its time of day.
- Order anything that will move on its own, and its background without it.
- Order scenes only after the characters are approved, with them attached.
- To make something smaller or move it, do it in code. Asking Gemini to shrink or shift an object was ignored.
- Check which way each character faces; direction requests are often ignored. Flip in code.
- Do not ask for a transparency checkerboard.

### After generating

Check each picture against the list of people, places and objects: face, hair, clothes, the place, the shape of each object, where everyone is looking. Looking for a nice picture misses these.

Look at every picture on one contact sheet before cutting, then the cut-outs on a dark ground. Faults to fix in code rather than pay to redo: leftovers at an edge (crop), a straight cut side or foot (fade it out), a stray strip (crop), brown or clashing grass (recolour).

---

## Movement and transitions

How to make them beautiful, with worked examples: [wonder.md](#making-a-transition-wondrous).

Canvas, landscape, phones first. All of this is free: it is code, not pictures.

### The bar (what the owner rejected and approved)

- Rejected: one wipe that reveals the finished page ("a bit rubbish", like a PowerPoint transition).
- Approved: **stages**. Background washes quickly; things that grow come up from the ground; characters arrive separately and slowly, as an outline then colour spreading from the face; then they come alive (breathe, blink); then the words.
- **Depth**: a slow camera push where nearer layers grow more.
- Transitions belong to the story: in 1A2 the calf travels, the day ends, the mud flies.

### May repeat in any story (the house manner)

Tap to go on; a tap while arriving finishes the page; tap a character to replay its action; words appear line by line on a soft paper halo; English on request; idle breathing, blinking and swaying; crossfade when going back; buttons that fade; portrait phones turn the page sideways; reduced-motion setting respected.

### Must be fresh in each story

The signature page-to-page transition, the way characters arrive, and the plot device. Check the register.

### Ideas

Choose from [motion-catalogue.md](#motion-catalogue), then check the register so nothing repeats.

### Traps already met

- A straight seam between two sliding pages: overlap them with a soft edge.
- A repeated texture looks like bathroom tiles: paint one large texture.
- Pieces look pasted on: give them shadow, ripples, grass in front, and tint them to the time of day.
- A walk cycle of two pictures reads, but may look jerky; try three or four if walking matters.
- Outlines for the sketch-in are derived from the finished picture (`cut.py`), so they line up exactly.
- Draw animals' sounds as movement; say plainly that there is no audio unless there is.
- Screenshots show layout, not smoothness. Say the owner is the first to judge movement.
- Test the shape the reader really has. The Claude iPhone app gives 734×315 with rotation unlocked, and an upright page when locked: turn the page in code (see `boxes.js` in 2B2).
- A desktop browser does not show iPhone faults: clipped or folding elements can paint late or not at all. Draw them on a canvas.

---

## Motion catalogue

Ideas to choose from at the Design stage. Nothing here is built unless the story register says so. Code = drawn by the player, free. Art = needs extra pictures. Effort: S, M, L.

### Page to page

| Idea | What the reader sees | Suits | Needs |
|---|---|---|---|
| Ink bloom | the next page spreads from a tapped spot like a drop in water | ink wash, 1B1 | code S |
| Lamp out, lamp on | each light goes out; the dark opens on the next room | 1A3, 1C3 | code S, art: lit and unlit |
| Tilt down the ladder | the view travels down or up one tall painting | 1A3, 3B2 dive | art: tall picture, code S |
| Lifted lid | the small world's ceiling rises and a huge sky floods in | 1B1 | code M |
| Long scroll | pages are one painting; the reader slides along it, figures repeat as time passes | murals: 3A1, 4A1 | art: wide pictures, code M |
| Zigzag band | a gold sinthao band sweeps the old scene away | M stories | code S |
| Through the rooftops | a mural panel's roof lifts to show the next room | 2C3, 5B1 | art M, code M |
| Rising water | water climbs the page; what is under it is the next scene, seen rippling | 4A3, 2A2 | code M |
| River sweep | the current carries the scene away like floating paint | 2B1, 4B1 | code M |
| Lightning | a white flash; the next scene is there as the after-image fades | 2B2 | code S |
| Curtain of rain | rain thickens until it hides the page, then thins on the next | 2B3, 5C1 | code M |
| Passing shape | a trunk, bus or elephant crosses close to the lens and wipes the page | 2A2, 2C2, 5C2 | art S, code S |
| Window of the bus | scenery streaks past the glass and settles somewhere new | 2C2 | art S, code S |
| Turning letter | the sheet folds up; the next scene is on its back | 4C1 | code M |
| Notebook page lifts | a real page curl, with writing that becomes the picture | 5C1 | code M |
| Screen change | puppets leave the lamp-lit screen; new ones arrive, huge then sharp | P stories | code M |
| Map line | a drawn line travels a map and the place opens from its end | 5C2, 3C3 | art S, code M |
| Colour drains, colour returns | the page fades to line, the next fills with colour | 3A3, 2B3 | code S |

### Arrivals (how a page builds)

| Idea | Suits |
|---|---|
| Staged paint: washes, plants grow, outline then colour (**used: 1A2**) | do not reuse as the signature |
| Ink strokes land one at a time, a creature per stroke | ink wash |
| Gold first: gold leaf presses on, colour follows | M |
| Silhouettes slide up on rods from below the screen, joints swinging | P |
| Lantern or torch: only what the light touches exists | 2A3, 3A3, 1C3 |
| Pop-up book: flat pieces stand up from the fold | 3C1, 4C3 |
| Paper cut-outs dropped and settling, with shadows | 5A3, 3C1 |
| Pattern first: curls of cloud and water grow, the scene fills the gaps | N |
| Memory: faint pencil, then only the remembered thing takes colour | 3C3, 5C1 |
| Card puppets pinned together: pieces are laid down one by one, then joined at their brads | T (paper theatre) |

### Life on the page

Wind crossing grass, washing and hair; rain and rings on water; reflections that wobble; fireflies; smoke and steam curling; lamp flicker with swinging shadows; clouds drifting; birds crossing; fish shadows; a gecko that turns up everywhere; breathing and blinking; hair-thin "boiling line" shimmer; parallax as the phone tilts (needs permission on iPhone).

For the T (paper theatre) look: limbs and heads swing round visible pins in small, stiff stop-motion steps, and the front, middle and back layers shift by different amounts. The rules are under “How it moves” in `docs/stories/story-style-guide.md`. Built in 2B2: see `docs/stories/paper-theatre-guide.md`.

### Taps and reading

- Tap a thing: it answers (moves, glows, grows its word).
- Tap a word: the thing it names lights up.
- Drag to lift, pour, wipe fog off a window, or hold to blow out a lamp.
- Read a line aloud: the picture answers when the line is done (needs the recording feature).

### Devices tied to a plot

| Story | Device |
|---|---|
| 1A3 | one lamp goes out per goodnight; the gecko to find |
| 1B1 | the world is a small circle that widens each time the frog peeks |
| 1C3 | the reader flips the switch at the end |
| 2A2 | splashes get bigger until one wets the screen |
| 2C2 | clues collect in the bag and can be re-opened |
| 2C3 | gold leaves pile in a tin; the shrine brightens with cleaning |
| 3A3 | each colour found returns to the whole picture |
| 3C1 | a painted line splits the stall, and fades as they join |
| 4C3 | each fib stays on screen, piling up until the confession |
| 5A1 | the child's changes redraw the puppets as they watch |
| 5C1 | the notebook's words appear just before they happen |
| 5C2 | today's street fades to show the canal underneath |

### Where to look for more

GL Transitions (npm `gl-transitions`, about 500 ready-made picture-to-picture effects, nearly all MIT licence): for example InkBleed, WatercolorDissolve, FoldedInk, PaperTear, InvertedPageCurl, RainPuddle, ShadowPlay, SkyLanterns, PetalGust, LeafWipe. Check the licence of each before use.

Six of these are built as full demos in `trials/storybook/transitions/` and approved by the owner (lamps out, lifted lid, lantern light, rising water, turning letter, the old canal). None is in a story yet. See [wonder.md](#making-a-transition-wondrous).

---

## Making a transition wondrous

Read this before writing any transition or animation. The owner's verdicts on the same six ideas: first pass "all fall a bit flat... a bit crude"; second pass "stunningly beautiful". The ideas did not change. This is what did.

See it: `trials/storybook/transitions/index.html` (published privately as "Storybook transition demos"). Its drawing tools are in `trials/storybook/transitions/fx.js`; use them, do not rewrite them.

### The bar

A transition is a short scene with a feeling in it, not a change of picture. Aim for the reader to *experience* what the character does: dazzled, underwater, remembering. The owner asked for "that storybook sense of wonder" and "a bit more sparkle". Do not show a first pass that only moves shapes correctly.

### Just a transition demo?

If asked only for a transition or animation demo, not a story: skip the story stages and owner approvals in SKILL.md, spend nothing on pictures, and follow this file. Read the brief and check `docs/stories/story-register.md` so the idea is new. Build a page beside a copy of `fx.js`, look at it, then deliver it privately.

### When the art style says "flat"

The story's art style decides **how things are drawn**; this file decides **what happens**. A mural, shadow puppet or woodcut keeps its flat shapes, its outlines and its lack of shading. Do not add side lighting, soft shadows or depth blur to it. Get the wonder from events that suit the medium: the lightning turns the whole mural into gold-on-black lacquer for a few seconds; a shadow theatre's lamp moves. The reader's own experience (dazzle, blink), particles, camera and the subject's reaction work in any style. The table below is for painted looks.

### Method, in order

1. **Name the feeling and the one wonder moment** in a sentence. "He has never seen daylight: we are blinded, then the world comes into focus."
2. **Storyboard in beats** with times, 10–16 s: quiet life → a small warning → anticipation → the change → the peak (the wonder moment) → an after-life that keeps moving. The peak never comes before a warning (two knocks and cracks of light before the shell lifts).
3. **Make both pictures good while still.** Screenshot the start and end before animating. If a frozen frame looks flat, motion will not save it.
4. **Light it.** Decide where light comes from and let the change be a change of light where possible.
5. **Add three speeds of life**: slow (camera, clouds), medium (subject, water), fast and tiny (sparks, fireflies, ripples).
6. **Put the subject's reaction in**: eyes follow, widen or blink; a creature wakes; a head turns to look at the reader.
7. **Finish every frame** with `finish()` (grain and soft dark edges).
8. **Look at contact sheets** at the start, the middle of each beat and the end (`shots.js`). Fix, look again. Expect two rounds after the first full build.

### What turned flat into beautiful

| Flat (first pass) | Beautiful (second pass) | Tool |
|---|---|---|
| One flat colour per shape | gradients lit from one side, a highlight, a contact shadow | `lin`, `rad`, soft oval under feet |
| Smooth shapes | hundreds of small translucent strokes, leaves drawn blade by blade | `dabs`, `wash`, `leaf`, `palm` |
| Background and subject | 3–6 layers: sky, far (pale, hazy), middle, near (dark), foreground, moving at different rates | prerender with `make`, then `cam` |
| Fade or wipe | the world's own light or matter makes the change: lamps die, water climbs, light spreads | |
| Darkness as a see-through black layer | a light map multiplied over the scene, or a dark veil with soft holes; then warm glows added on top | `light(..., 'destination-out')`, `'multiply'`, `'lighter'` |
| Lamps as yellow ovals | layered flame shapes, halo, flicker; smoke and embers when it dies | `light`, `bezierCurveTo` |
| Empty air | dust, fireflies, stars that twinkle, petals, bubbles, sparks | `fireflies`, `stars`, `sparkle` |
| Water as a coloured band | mirror image with ripples, bright crest line, things bobbing, shafts and nets of light below | `mirror` |
| Camera still | slow push or pull the whole time, a bigger move at the peak | `cam` |
| Linear motion | eased, arcing, with overshoot or bob; nothing starts or stops dead | `ease`, `span`, `pulse` |
| Effect happens to the picture | effect happens to the **viewer**: eyes adjusting, blinking, droplets on the lens | `blurred`, `bloom` |

### The six, beat by beat

Function names are in `transitions/index.html`. Copy the technique, not the scene: the owner wants each story to feel its own.

**Lamps out** (`goodnight`, 1A3). Each lamp flares down, smoke curls, embers fall, the gecko scurries, the cat falls asleep. Light map: a multiplied layer whose base colour slides from warm to deep blue, with a warm pool per burning lamp. As lamps die, moonbeams (`'lighter'` gradient quadrilaterals) and dust appear: **darkness brings something new**. Then `view()` grows the window to fill the screen. It is **one picture**, drawn in screen coordinates and clipped to a rectangle that interpolates from window to full screen. Crossfading a small window scene into a big one gave two moons.

**Lifted shell** (`shellT`, 1B1). Knocks shake the shell, dust falls, jagged cracks glow and throw shafts of light. The shell swings up with light flooding under the rim. Then the eyes adjust: copy the frame to `snap`, lay its blurred copy (plus two offset ghosts) over it, add `bloom`, a cream white-out that fades with a power curve, lens flares, and **two blinks** drawn as curved eyelids. Focus returns over about 3 s while the camera pulls back from 2.15× to 1×. Peak white is meant to be almost total.

**Lantern light** (`lanternT`, 2A3). Shadow theatre: woven screen, black cut-outs with punched holes showing the glow, jointed parts. A near-black veil has soft holes punched round the lantern. Each creature **wakes** when lit (head rises, ears, eyes open), sparks burst, and it keeps a little light. The lantern travels on arcs and leaves a spark trail. Finale: darkness lifts and 64 lanterns of three sizes rise. A payoff bigger than anything before it.

**Rising flood** (`floodT`, 4A3). Lit shopfronts, rain, ripple rings, wet-road reflections. The waterline is three added sine waves; above it the dry street, below it an underwater world drawn separately (tint, light shafts, caustic lines, weed, coral, fish, bubbles, motes). A band under the surface mirrors the street; things float on the crest. When the water passes the top, droplets run down the "lens". Then the naga turns, looks at the reader, blinks, and its jewel lights.

**Folding letter** (`letterT`, 4C1). The page shrinks onto a dark table with a shadow and fireflies, so it reads as an object. Each third folds in **50 strips that widen as they come forward** (false perspective), with shading that follows the angle, a lit edge and a cast shadow. The paper back has grain. A wax seal pops on, the packet lifts, tilts and turns over, the seal breaks in a burst of sparks. The memory **draws itself in ink**, then colour spreads from the important places, then it comes alive: reflections, petals, birds.

**Canal underneath** (`canalT`, 5C2). Both cities are full of life before they meet (neon, headlights, wet reflections). The pointing hand sends rings; an irregular, breathing circle opens on the old canal, edged by three widths of additive light, outer echo rings and sparks. The old window lights **lift off as fireflies**, so the new world is made from the old one.

### People, faces and patterns

Most of the time goes here, and the library has little help. What has worked:

- A limb is one smooth tapered outline through shoulder, elbow and wrist points, not separate ovals.
- A hand is a single closed shape with the fingers drawn into its edge; turn and mirror it as needed.
- Patterned cloth: clip to the garment's outline, then repeat a small motif.
- A face needs eyes that can widen, shut and look. One highlight dot in each eye.
- Draw each figure as a function with options (`dazzled`, `smile`), so reactions are a number that changes.
- Check figures on a full-size picture, not the thumbnails.

### Flashing and reduced motion

- **Never more than three flashes in any one second**, and prefer one. Ramp a white-out up over at least 0.1 s and fade it slowly. Flashing can trigger seizures; tell the owner when a story has a bright flash.
- If the device asks for reduced motion (`matchMedia('(prefers-reduced-motion:reduce)')`), show a still of the finished scene and play only when tapped.

### The kit (`fx.js`)

The page needs `<canvas id="c" width="1280" height="600">` before `<script src="fx.js">`. Colours for light are `'r,g,b'` strings; other colours are ordinary CSS. `X` is the screen; `g` is any canvas. Each function is listed at the top of the file. When you publish the page as an artifact, publish `fx.js` with it.

### Speed

Aim for under 25 ms a frame on the build machine, **including the worst moment**. Costly: hundreds of `dabs`, `leaf` or `palm` calls, full-screen gradients, several full-screen blends, redrawing figures' patterns. Paint anything that holds still once with `make()` (palms included; to sway one, draw its picture tilted). Cheap: `light()`, `drawImage` of a prepared layer.

### Traps

- `ctx.filter` (built-in blur) is not reliable on iPhones. Use `blurred()`.
- Reflections cut in tall slices with large waves look like broken pixels. `mirror()` uses 3 px slices and small waves; keep it so.
- Stacked triangles for a temple read as Christmas trees. Use `chedi()`.
- `light()` adds light; on a pale picture it washes out. Pass `'source-over'` for mist and cloud.
- Effects drawn in the wrong order leak across the change (lamp smoke over the night sky). Fade each old effect out before the peak.
- Make every frame depend only on the time `T` (seeded `rnd`, never `Math.random`). Then replay, screenshots and `seek` all work.
- Paint still layers once with `make()`; per frame only move and add. Real phones are untested: say so.

### Skeleton

```js
const back=make(g=>{ /* still painting, once */ });
function scene(T){                       // T = seconds since the start
  const change=span(T,4,7), wonder=pulse(T,6,7,9,10);
  X.save(); cam(1.05-.05*span(T,0,12));  // slow camera
  X.drawImage(back,0,0); /* subject, reaction, the change, particles */
  X.restore(); finish(.45);
}
window.seek=(i,t)=>...; window.render=t=>...;   // needed by shots.js; copy the player from index.html
```

Check with (`full` as a fourth word saves each moment at full size too):

    NODE_PATH=$(npm root -g) node trials/storybook/transitions/shots.js page.html '[[0,[1,4,5.5,7,11]]]' /tmp/shots

### With painted artwork

These demos are drawn entirely in code, to prove movement and atmosphere. For a finished book, the plan is Gemini pictures (see pictures.md) with this light, water and particle work over them, each moving part a separate picture. That combination has not been tried yet: build one page and get the owner's verdict first.

### What worked in 2B2 (paper theatre)

- Darken the story page by page, so that lightning, a lamp and gold light have something to stand against.
- Let the character’s own object carry the wonder: her crystal makes the lightning, ends the night and lights the curtain call. This replaced generic confetti.
- A held glow with an occasional strong pulse reads better than constant sparkle.
- Go through black between two places built differently, rather than sliding one across to the other.

### What worked and failed in 4C1 (watercolour and ink)

The working book is `trials/storybook/4C1/book.src.html`; the function names below are in it.

#### Liked or approved

- **Offer effects as a numbered demo first.** A small separate page (`demo.py`) let the owner try each one and choose. Only the chosen ones went into the book (the opening, the sunset and the tear).
- **One page turn for the whole book:** a wash of the next painting spreading over the last (`washBlooms`). When something left the screen by a plain fade instead, the owner asked for the wash. A milder wash served a small change within one scene (the old man sitting down).
- **Writing that writes itself,** stroke by stroke along traced pen paths (`cut_title.py`), brisk, with an inky brush edge. A wipe across the words did not look like writing.
- **Evening falling across the later pages** (`sunset`, `dusk`), drawn over daylight paintings for free. It was asked to be bold.
- **A tear on a letter:** small, two drops, after about 2.5 seconds’ pause.
- **A story that ends where it began:** the last picture goes back into the opening envelope, and the brush writes “The End” on it.
- **A camera flash at the peak:** light gathers in the object, one flash, the moment is held, then the view pulls back.
- **Words as objects from the story** (ferry tickets), scattered at angles and slightly overlapping, rather than a tidy grid.

#### Failed, and what fixed it

| Tried | Verdict | Fix |
|---|---|---|
| A freeze-frame on the tin | Looked like a glitch | Replaced with movement that has a beginning and end |
| A letter folding with flat strips | Hinge seemed to spring out; folded strip too thin | One side fold, true perspective, shading and a cast shadow (`card`) |
| Paper widening as it opened | Seemed to grow by magic | Keep its size and move the camera in until it fills the screen |
| Flood to white, then a picture appears | Did not read | The flash holds the picture that is already there |
| A gold glow that paused most of the way until the next tap | Looked stuck | Let an effect finish within the line that starts it |
| A sun drawn over the sky | It passed in front of the houses | Cut a mask of the skyline (`landMask`) |
| Small points of light on a painting | The owner could not tell what they were | Anything added must read as a thing in the scene, or go |
| A code-drawn sweet wrapper that moved | Stood out and seemed to vibrate | Smaller, still, blended into the paint (multiply, no shadow). Better: put it in the painting |
| Code-drawn or photo-like props beside paintings | Did not match | Cut the object out of a finished painting (`make_sweet.py`) |
| The next page’s items appearing during the page turn | Read as a bug | Show them only once the wash has finished |

#### Building animation in code

- Nothing that belongs to a line moves before the reader taps for it (`HOLD` and `span` in the book).
- Make every frame depend on the time alone, then use `window.seek(page,T)` to screenshot the start, middle and end of each effect. Clear `window.still` before testing a page turn, or the turn never shows.
- Run `node --check` on the page’s script after every edit.
- Clipping page elements with a CSS `path()` (used to wash away the word tickets) has not been tried on an iPhone.

---

## The style script

`style.py` turns style codes into wording for Gemini.

```python
"""python3 style.py <art document index.html> "W -W6 TK2"  -> the style text to put in a Gemini prompt.
Reads the owner's art document each time, so nothing is copied into the repository."""
import sys,re
from html.parser import HTMLParser
class P(HTMLParser):
    feats={}
    def handle_starttag(self,t,a):
        a=dict(a)
        if 'data-code' in a: self.feats[a['data-code']]=a
p=P();p.feed(open(sys.argv[1],encoding='utf-8').read());F=p.feats
want,bad={},[]
for raw in re.split(r'[\s,;]+',sys.argv[2].strip()):
    neg,c=raw.startswith('-'),raw.lstrip('+-')
    hit=[k for k in F if k.lower()==c.lower()] or [k for k in F if re.fullmatch(re.escape(c)+r'(\d+|-HEX|-X\d+)',k,re.I)]
    if not hit: bad.append(raw)
    for k in hit:
        if neg: want.pop(k,None);F[k]['off']=True
        elif not F[k].get('off'): want[k]=F[k]
if bad: sys.exit('No such code: '+', '.join(bad))
avoid=lambda k:'-X' in k
groups={}
for k,f in want.items():
    if not avoid(k): groups.setdefault(f['data-group'],[]).append(f['data-send'])
print('ART STYLE (follow closely):')
for g,l in groups.items(): print(f'\n{g}:');print('\n'.join('- '+x for x in l))
no=[f['data-send'] for k,f in want.items() if avoid(k)]+[f['data-name'].lower() for k,f in F.items() if f.get('off') and not avoid(k)]
if no: print('\nDO NOT INCLUDE:');print('\n'.join('- '+x for x in dict.fromkeys(no)))
```
